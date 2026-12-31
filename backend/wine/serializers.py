from rest_framework import serializers

from wine.models import Wine


class WineSerializer(serializers.ModelSerializer):
    imageUrl = serializers.ImageField(
        source="image",
        read_only=True
    )

    sommelierNote = serializers.CharField(
        source="sommelier_notes",
        read_only=True
    )

    occasionTags = serializers.SlugRelatedField(
        source="occasion_tags",
        many=True,
        read_only=True,
        slug_field="slug"
    )

    moodTags = serializers.SlugRelatedField(
        source="mood_tags",
        many=True,
        read_only=True,
        slug_field="slug"
    )

    flavorProfile = serializers.SlugRelatedField(
        source="flavor_profile",
        many=True,
        read_only=True,
        slug_field="name"
    )

    foodPairing = serializers.SlugRelatedField(
        source="food_pairing",
        many=True,
        read_only=True,
        slug_field="name"
    )

    class Meta:
        model = Wine
        fields = "__all__"


class WineListSerializer(WineSerializer):

    type = serializers.SerializerMethodField()
    def get_type(self, obj):
        wine_type = obj.type.first()
        return wine_type.slug if wine_type else None

    sweetness = serializers.SerializerMethodField()
    def get_sweetness(self, obj):
        sweetness = obj.sweetness.first()
        return sweetness.slug if sweetness else None

    class Meta:
        model = Wine
        fields = (
            "id",
            "name",
            "imageUrl",
            "sweetness",
            "country",
            "type",
            "year",
            "volume",
            "abv",
            "price",
            "flavorProfile",
        )


class WineDetailSerializer(WineSerializer):

    type = serializers.SerializerMethodField()
    def get_type(self, obj):
        wine_type = obj.type.first()
        return wine_type.slug if wine_type else None

    sweetness = serializers.SerializerMethodField()
    def get_sweetness(self, obj):
        sweetness = obj.sweetness.first()
        return sweetness.slug if sweetness else None


    class Meta:
        model = Wine
        fields = (
            "id",
            "name",
            "imageUrl",
            "winery",
            "sweetness",
            "year",
            "country",
            "region",
            "type",
            "volume",
            "abv",
            "price",
            "description",
            "sommelierNote",
            "occasionTags",
            "moodTags",
            "flavorProfile",
            "foodPairing",
        )


class WineImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wine
        fields = ("id", "image")
