from rest_framework import serializers
from .models import Berita


class BeritaSerializer(serializers.ModelSerializer):
    penulis_nama = serializers.CharField(
        source="penulis.username",
        read_only=True
    )

    class Meta:
        model = Berita
        fields = "__all__"
        read_only_fields = [
            "id",
            "penulis",
            "created_at",
            "updated_at",
        ]