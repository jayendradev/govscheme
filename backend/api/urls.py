from rest_framework.routers import DefaultRouter

from .views import ExamViewSet, SchemeViewSet

router = DefaultRouter()
router.register("schemes", SchemeViewSet, basename="scheme")
router.register("exams", ExamViewSet, basename="exam")

urlpatterns = router.urls
