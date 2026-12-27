from rest_framework.routers import DefaultRouter
from .views import PesanKontakViewSet

router = DefaultRouter()

router.register(
    "kontak",
    PesanKontakViewSet,
    basename="kontak"
)

urlpatterns = router.urls