import stripe

from django.conf import settings


def create_checkout_session(order):
    stripe.api_key = settings.STRIPE_SECRET_KEY

    if not stripe.api_key:
        raise ValueError("Stripe secret key is not configured.")

    line_items = []

    for item in order.items.select_related("wine").all():
        line_items.append({
            "price_data": {
                "currency": "uah",
                "product_data": {
                    "name": item.wine.name,
                },
                "unit_amount": item.price * 100,
            },
            "quantity": item.quantity,
        })

    if order.packaging_price > 0:
        line_items.append({
            "price_data": {
                "currency": "uah",
                "product_data": {
                    "name": order.get_packaging_display(),
                },
                "unit_amount": order.packaging_price * 100,
            },
            "quantity": 1,
        })

    if not line_items:
        raise ValueError("Cannot create payment for an empty order.")

    session = stripe.checkout.Session.create(
        mode="payment",
        line_items=line_items,
        success_url=(
            f"{settings.FRONTEND_URL}/success"
            "?session_id={CHECKOUT_SESSION_ID}"
        ),
        cancel_url=f"{settings.FRONTEND_URL}/cancel",
        client_reference_id=str(order.id),
        metadata={
            "order_id": str(order.id),
        },
    )

    order.stripe_session_id = session.id
    order.save(update_fields=["stripe_session_id"])

    return session
