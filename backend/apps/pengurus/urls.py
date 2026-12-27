from rest_framework.routers import DefaultRouter
from .views import (
    GuruViewSet,
    FasilitasViewSet,
    EkstrakurikulerViewSet,
)

router = DefaultRouter()

router.register(r"guru", GuruViewSet, basename="guru")
router.register(r"fasilitas", FasilitasViewSet, basename="fasilitas")
router.register(
    r"ekstrakurikuler",
    EkstrakurikulerViewSet,
    basename="ekstrakurikuler",
)

urlpatterns = router.urls