from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from rest_framework import viewsets

from .models import Headline, Scheme
from .serializers import HeadlineSerializer, SchemeListSerializer, SchemeSerializer


@method_decorator(cache_page(60 * 2), name="dispatch")
class SchemeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Scheme.objects.all()
    serializer_class = SchemeSerializer
    lookup_field = "slug"

    def get_serializer_class(self):
        if self.action == "list":
            return SchemeListSerializer
        return SchemeSerializer


@method_decorator(cache_page(60), name="dispatch")
class HeadlineViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Headline.objects.filter(visible=True).order_by("position", "id")
    serializer_class = HeadlineSerializer

