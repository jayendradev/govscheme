from rest_framework import viewsets

from .models import Exam, Scheme
from .serializers import ExamSerializer, SchemeSerializer


class SchemeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Scheme.objects.all()
    serializer_class = SchemeSerializer
    lookup_field = "slug"


class ExamViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Exam.objects.all()
    serializer_class = ExamSerializer
    lookup_field = "slug"
