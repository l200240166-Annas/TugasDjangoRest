from rest_framework import serializers
from .models import ProfilSekolah


class ProfilSekolahSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfilSekolah
        fields = "__all__"
        read_only_fields = ["id", "updated_at"]