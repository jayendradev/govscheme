from rest_framework.routers import DefaultRouter

from .views import HeadlineViewSet, SchemeViewSet

router = DefaultRouter()
router.register("schemes", SchemeViewSet, basename="scheme")
router.register("headlines", HeadlineViewSet, basename="headline")

urlpatterns = router.urls
