from django.urls import path

from order.views import OrderCreateView, OrderListView
from payment.views import stripe_webhook

urlpatterns = [
   path(
       "",
       OrderCreateView.as_view(),
       name="order_create"
   ),
    path("admin/", OrderListView.as_view(), name="order-list"),
    path("webhook/", stripe_webhook, name="stripe-webhook"),
]

app_name = "order"
