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

class WinePagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = "limit"
    max_page_size = 100

    def get_paginated_response(self, data):
        return Response({
            "items": data,
            "total": self.page.paginator.count,
            "page": self.page.number,
            "totalPages": self.page.paginator.num_pages,
        })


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
    pagination_class = WinePagination

    @staticmethod
    def _params_to_ints(qs):
        return [int(str_id) for str_id in qs.split(",")]

    def get_queryset(self):
        params = self.request.query_params

        occasion_tags = (
                params.get("occasion_tags")
                or params.get("occasion")
        )

        mood_tags = (
                params.get("mood_tags")
                or params.get("mood")
        )

        price_tier = (
                params.get("price_tier")
                or params.get("priceTier")
        )

        wine_type = params.get("type")
        sweetness = params.get("sweetness")
        sort = params.get("sort")
        search = params.get("search")

        queryset = self.queryset

        if occasion_tags:
            queryset = queryset.filter(
                occasion_tags__slug__in=occasion_tags.split(",")
            ).distinct()

        if mood_tags:
            queryset = queryset.filter(
                mood_tags__slug__in=mood_tags.split(",")
            ).distinct()

        if price_tier:
            price_list = price_tier.split(",")

            if "below_average" in price_list:
                queryset = queryset.filter(price__lte=600)
            else:
                queryset = queryset.filter(
                    price_tier__slug__in=price_list
                ).distinct()

        if wine_type:
            queryset = queryset.filter(
                type__slug__in=wine_type.split(",")
            ).distinct()

        if sweetness:
            queryset = queryset.filter(
                sweetness__slug__in=sweetness.split(",")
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
