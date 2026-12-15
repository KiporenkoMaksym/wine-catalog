from rest_framework import viewsets, status
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import IsAdminUser
from rest_framework.decorators import action
from rest_framework.response import Response

from wine.models import Wine
from wine.permissions import IsAdminOrReadOnly
from wine.serializers import (
    WineSerializer,
    WineListSerializer,
    WineDetailSerializer
)


class WineViewSet(viewsets.ModelViewSet):
    queryset = Wine.objects.prefetch_related(
        "type",
        "sweetness",
        "occasion_tags",
        "mood_tags",
        "price_tier",
        "flavor_profile",
        "food_pairing")
    serializer_class = WineSerializer
    permission_classes = [IsAdminOrReadOnly]

    @staticmethod
    def _params_to_ints(qs):
        return [int(str_id) for str_id in qs.split(",")]

    def get_queryset(self):

        occasion_tags = self.request.query_params.get("occasion_tags")
        mood_tags = self.request.query_params.get("mood_tags")
        price_tier = self.request.query_params.get("price_tier")
        type = self.request.query_params.get("type")
        sweetness = self.request.query_params.get("sweetness")
        sort = self.request.query_params.get("sort")
        search = self.request.query_params.get("search")

        queryset = self.queryset

        if occasion_tags:
            occasion_list = occasion_tags.split(",")

            queryset = queryset.filter(
                occasion_tags__slug__in=occasion_list
            ).distinct()

        if mood_tags:
            mood_list = mood_tags.split(",")

            queryset = queryset.filter(
                mood_tags__slug__in=mood_list
            ).distinct()

        if sweetness:
            sweetness_list = sweetness.split(",")

            queryset = queryset.filter(
                sweetness__slug__in=sweetness_list
            ).distinct()

        if price_tier:
            price_list = price_tier.split(",")

            queryset = queryset.filter(
                price_tier__slug__in=price_list
            ).distinct()

        if type:
            type_list = type.split(",")

            queryset = queryset.filter(
                type__slug__in=type_list
            ).distinct()

        if search:
            queryset = queryset.filter(name__icontains=search.strip())

        if sort == "price_asc":
            queryset = queryset.order_by("price")
        elif sort == "price_desc":
            queryset = queryset.order_by("-price")

        return queryset.distinct()


    def get_serializer_class(self):

        if self.action == "list":
            return WineListSerializer

        if self.action == "retrieve":
            return WineDetailSerializer

        return WineSerializer

    @action(
        methods=["POST"],
        detail=True,
        url_path="upload-image",
        permission_classes=[IsAdminUser],
    )
    def upload_image(self, request, pk=None):
        wine = self.get_object()
        serializer = self.get_serializer(wine, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class OrderPagination(PageNumberPagination):
    page_size = 10
    max_page_size = 100
