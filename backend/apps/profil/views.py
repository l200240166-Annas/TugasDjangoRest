from rest_framework.viewsets import ModelViewSet

from .models import ProfilSekolah
from .serializers import ProfilSekolahSerializer
from apps.accounts.permissions import IsAdminOrEditorOrReadOnly


class ProfilSekolahViewSet(ModelViewSet):
    queryset = ProfilSekolah.objects.all()
    serializer_class = ProfilSekolahSerializer
    permission_classes = [IsAdminOrEditorOrReadOnly]