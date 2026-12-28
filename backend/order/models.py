import uuid

from django.db import models


class Order(models.Model):

    class Status(models.TextChoices):
        PENDING = "pending", "Очікує оплати"
        PAID = "paid", "Оплачено"
        CANCELLED = "cancelled", "Скасовано"
        SHIPPED = "shipped", "Відправлено"
        COMPLETED = "completed", "Завершено"

    class PaymentStatus(models.TextChoices):
        PENDING = "pending", "Очікує оплати"
        PAID = "paid", "Оплачено"
        FAILED = "failed", "Помилка оплати"
        REFUNDED = "refunded", "Повернення коштів"

    class Packaging(models.TextChoices):
        NONE = "none", "Без додаткового пакування (0 ₴)"
        KRAFT = "kraft", "Крафтова коробка зі стрічкою (+120 ₴)"
        WOODEN = "wooden", "Дерев'яний пенал сомельє (+290 ₴)"

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    full_name = models.CharField("Full name", max_length=255)
    phone = models.CharField("Phone", max_length=255)
    city = models.CharField("City", max_length=255)
    nova_poshta_branch = models.CharField("Nova Poshta Branch", max_length=255)
    comment = models.TextField("Comment", blank=True)
    total_amount = models.IntegerField("Total amount", default=0)
    packaging = models.CharField(
        max_length=20,
        choices=Packaging.choices,
        default=Packaging.NONE,
    )
    packaging_price = models.IntegerField(
        "Packaging price",
        default=0,
    )

    PACKAGING_PRICES = {
        Packaging.NONE: 0,
        Packaging.KRAFT: 120,
        Packaging.WOODEN: 290,
    }

    def get_packaging_price(self):
        return self.PACKAGING_PRICES[self.packaging]

    status = models.CharField(
        "Status",
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )
    payment_status = models.CharField(
        "Payment status",
        max_length=20,
        choices=PaymentStatus.choices,
        default=PaymentStatus.PENDING,
    )
    stripe_session_id = models.CharField(
        max_length=255,
        blank=True,
    )
    stripe_payment_intent_id = models.CharField(
        max_length=255,
        blank=True,
    )
    created_at = models.DateTimeField(
        "Created at",
        auto_now_add=True,
    )
    updated_at = models.DateTimeField(
        "Updated at",
        auto_now=True,
    )

    def save(self, *args, **kwargs):
        self.packaging_price = self.get_packaging_price()
        super().save(*args, **kwargs)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Order"
        verbose_name_plural = "Order"

    def __str__(self):
        return f"Order {self.id}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    wine = models.ForeignKey("wine.Wine", on_delete=models.CASCADE, related_name="order_items")
    quantity = models.PositiveIntegerField("Number of bottles", default=1)
    price = models.IntegerField("Price per bottle", default=0)

    class Meta:
        verbose_name = "Order item"
        verbose_name_plural = "Orders item"
        constraints = [
            models.UniqueConstraint(
                fields=["order", "wine"],
                name="unique_wine_in_order",
            )
        ]

    def _update_order_total(self):
        self.order.total_amount = sum(
            item.price * item.quantity
            for item in self.order.items.all()
        ) + self.order.packaging_price
        self.order.save(update_fields=["total_amount"])

    def save(self, *args, **kwargs):
        if self._state.adding:
            self.price = self.wine.price

        super().save(*args, **kwargs)

        self._update_order_total()

    def delete(self, *args, **kwargs):
        order = self.order

        result = super().delete(*args, **kwargs)

        order.total_amount = sum(
            item.price * item.quantity
            for item in order.items.all()
        ) + order.packaging_price
        order.save(update_fields=["total_amount"])

        return result

    def __str__(self):
        return f"{self.wine.name} × {self.quantity}"

    @property
    def subtotal(self):
        return self.price * self.quantity
