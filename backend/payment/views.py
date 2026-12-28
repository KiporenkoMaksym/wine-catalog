import logging

import stripe

from django.conf import settings
from django.db import transaction
from django.http import HttpResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from order.models import Order


logger = logging.getLogger(__name__)


@csrf_exempt
@require_POST
def stripe_webhook(request):
    payload = request.body
    signature = request.headers.get("Stripe-Signature")

    try:
        event = stripe.Webhook.construct_event(
            payload=payload,
            sig_header=signature,
            secret=settings.STRIPE_WEBHOOK_SECRET,
        )
    except (ValueError, stripe.SignatureVerificationError):
        return HttpResponseBadRequest("Invalid webhook signature or payload.")

    event_type = event["type"]
    session = event["data"]["object"]

    if event_type not in (
        "checkout.session.completed",
        "checkout.session.async_payment_succeeded",
        "checkout.session.async_payment_failed",
    ):
        return HttpResponse(status=200)

    try:
        with transaction.atomic():
            order = (
                Order.objects.select_for_update()
                .filter(stripe_session_id=session["id"])
                .first()
            )

            if order is None:
                logger.warning(
                    "Order not found for Stripe session %s",
                    session["id"],
                )
                return HttpResponse(status=404)

            if order.payment_status == Order.PaymentStatus.PAID:
                return HttpResponse(status=200)

            if event_type in (
                "checkout.session.completed",
                "checkout.session.async_payment_succeeded",
            ):
                if session.get("payment_status") == "paid":
                    order.payment_status = Order.PaymentStatus.PAID
                    order.status = Order.Status.PAID

                    payment_intent = session.get("payment_intent")
                    if payment_intent:
                        order.stripe_payment_intent_id = (
                            payment_intent
                        )

                    order.save(
                        update_fields=[
                            "payment_status",
                            "status",
                            "stripe_payment_intent_id",
                            "updated_at",
                        ]
                    )

            elif event_type == "checkout.session.async_payment_failed":
                order.payment_status = Order.PaymentStatus.FAILED
                order.save(
                    update_fields=[
                        "payment_status",
                        "updated_at",
                    ]
                )

    except Exception:
        logger.exception("Error processing Stripe webhook")
        return HttpResponse(status=500)

    return HttpResponse(status=200)
