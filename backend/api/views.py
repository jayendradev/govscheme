from rest_framework import viewsets

from .models import Headline, Scheme
from .serializers import HeadlineSerializer, SchemeSerializer


class SchemeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Scheme.objects.all()
    serializer_class = SchemeSerializer
    lookup_field = "slug"


class HeadlineViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Headline.objects.filter(visible=True)
    serializer_class = HeadlineSerializer

