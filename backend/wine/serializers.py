from rest_framework import serializers

from wine.models import Wine


class WineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wine
        fields = "__all__"


class WineListSerializer(WineSerializer):
    type = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    sweetness = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    flavor_profile = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    class Meta:
        model = Wine
        fields = (
            "id",
            "name",
            "image",
            "sweetness",
            "country",
            "type",
            "year",
            "volume",
            "abv",
            "price",
            "flavor_profile",
        )


class WineDetailSerializer(WineSerializer):
    type = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    occasion_tags = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    sweetness = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    mood_tags = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    flavor_profile = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )
    food_pairing = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name"
    )

    class Meta:
        model = Wine
        fields = (
            "id",
            "name",
            "image",
            "winery",
            "sweetness",
            "year",
            "country",
            "region",
            "type",
            "sweetness",
            "volume",
            "abv",
            "price",
            "description",
            "sommelier_notes",
            "occasion_tags",
            "mood_tags",
            "flavor_profile",
            "food_pairing",
        )


class WineImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wine
        fields = ("id", "image")
