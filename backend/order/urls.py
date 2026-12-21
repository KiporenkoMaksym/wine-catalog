from django.urls import path

from order.views import OrderCreateView, OrderListView

urlpatterns = [
   path(
       "",
       OrderCreateView.as_view(),
       name="order_create"
   ),
    path("admin/", OrderListView.as_view(), name="order-list"),
]

app_name = "order"
