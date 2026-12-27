from rest_framework.viewsets import ModelViewSet

from .models import PesanKontak
from .serializers import PesanKontakSerializer
from .permissions import KontakPermission


class PesanKontakViewSet(ModelViewSet):
    queryset = PesanKontak.objects.all()
    serializer_class = PesanKontakSerializer
    permission_classes = [KontakPermission]

    http_method_names = ["get", "post", "patch", "head", "options"]