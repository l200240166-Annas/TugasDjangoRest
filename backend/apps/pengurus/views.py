from rest_framework.viewsets import ModelViewSet

from .models import Guru, Fasilitas, Ekstrakurikuler
from .serializers import (
    GuruSerializer,
    FasilitasSerializer,
    EkstrakurikulerSerializer,
)
from apps.accounts.permissions import IsAdminOrEditorOrReadOnly


class GuruViewSet(ModelViewSet):
    queryset = Guru.objects.filter(is_active=True)
    serializer_class = GuruSerializer
    permission_classes = [IsAdminOrEditorOrReadOnly]


class FasilitasViewSet(ModelViewSet):
    queryset = Fasilitas.objects.filter(is_active=True)
    serializer_class = FasilitasSerializer
    permission_classes = [IsAdminOrEditorOrReadOnly]


class EkstrakurikulerViewSet(ModelViewSet):
    queryset = Ekstrakurikuler.objects.filter(is_active=True)
    serializer_class = EkstrakurikulerSerializer
    permission_classes = [IsAdminOrEditorOrReadOnly]