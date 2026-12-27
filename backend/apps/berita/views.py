from django.utils import timezone
from rest_framework.viewsets import ModelViewSet

from .models import Berita
from .serializers import BeritaSerializer
from apps.accounts.permissions import IsAdminOrEditorOrReadOnly


class BeritaViewSet(ModelViewSet):
    serializer_class = BeritaSerializer
    permission_classes = [IsAdminOrEditorOrReadOnly]

    def get_queryset(self):
        user = self.request.user

        if user.is_authenticated and user.role in ["ADMIN", "EDITOR"]:
            return Berita.objects.all()

        return Berita.objects.filter(is_published=True)

    def perform_create(self, serializer):
        serializer.save(penulis=self.request.user)