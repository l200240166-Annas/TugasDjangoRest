from rest_framework import serializers
from .models import PesanKontak


class PesanKontakSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanKontak
        fields = "__all__"
        read_only_fields = ["id", "status", "created_at"]