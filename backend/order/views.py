from rest_framework import status
from rest_framework.generics import CreateAPIView, ListAPIView
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response

from order.models import Order
from order.serializers import OrderSerializer
from payment.services import create_checkout_session


class OrderCreateView(CreateAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        order = serializer.save()

        try:
            session = create_checkout_session(order)

            return Response(
                {
                    "order": self.get_serializer(order).data,
                    "checkout_url": session.url,
                    "message": "Замовлення створено. Перейдіть до оплати.",
                },
                status=status.HTTP_201_CREATED,
            )

        except Exception:
            return Response(
                {
                    "order": self.get_serializer(order).data,
                    "checkout_url": None,
                    "message": (
                        "Не вдалося створити онлайн-оплату. "
                        "Ваше замовлення прийняте. "
                        "Менеджер зв'яжеться з вами."
                    ),
                },
                status=status.HTTP_201_CREATED,
            )


class OrderListView(ListAPIView):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAdminUser]
