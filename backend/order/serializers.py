from django.db import transaction
from rest_framework import serializers

from order.models import OrderItem, Order
from wine.models import Wine


class OrderItemSerializer(serializers.ModelSerializer):
    wine = serializers.PrimaryKeyRelatedField(
        queryset=Wine.objects.all(),
        write_only=True
    )

    wine_name = serializers.CharField(
        source="wine.name",
        read_only=True,
    )

    country = serializers.CharField(
        source="wine.country",
        read_only=True,
    )

    year = serializers.IntegerField(
        source="wine.year",
        read_only=True,
    )

    type = serializers.SerializerMethodField()

    barcode = serializers.CharField(
        source="wine.barcode",
        read_only=True,
    )

    def get_type(self, obj):
        return list(
            obj.wine.type.values_list("name", flat=True)
        )

    class Meta:
        model = OrderItem
        fields = (
            "id",
            "wine",
            "wine_name",
            "country",
            "year",
            "type",
            "barcode",
            "quantity",
        )


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    created_at = serializers.DateTimeField(
        format="%Y-%m-%d %H:%M",
        read_only=True,
    )
    class Meta:
        model = Order
        fields = (
            "id",
            "full_name",
            "phone",
            "city",
            "nova_poshta_branch",
            "items",
            "comment",
            "total_amount",
            "status",
            "payment_status",
            "created_at",
        )
        read_only_fields = (
            "id",
            "total_amount",
            "status",
            "payment_status",
            "created_at",
        )

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError(
                "The order must contain at least one wine."
            )

        wine_ids = [item["wine"].id for item in items]

        if len(wine_ids) != len(set(wine_ids)):
            raise serializers.ValidationError(
                "You cannot add the same wine twice; increase its quantity."
            )

        for item in items:
            if item["quantity"] < 1:
                raise serializers.ValidationError(
                    "The number of bottles must be greater than zero."
                )

        return items

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop("items")

        order = Order.objects.create(**validated_data)

        total_amount = 0

        for item_data in items_data:
            wine = item_data["wine"]
            quantity = item_data["quantity"]

            item = OrderItem.objects.create(
                order=order,
                wine=wine,
                quantity=quantity,
                price=wine.price,
            )

            total_amount += item.subtotal

        order.total_amount = total_amount
        order.save(update_fields=["total_amount"])

        return order
