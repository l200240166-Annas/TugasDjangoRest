from rest_framework import serializers
from .models import Guru, Fasilitas, Ekstrakurikuler


class GuruSerializer(serializers.ModelSerializer):
    class Meta:
        model = Guru
        fields = "__all__"
        read_only_fields = ["id"]


class FasilitasSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fasilitas
        fields = "__all__"
        read_only_fields = ["id"]


class EkstrakurikulerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ekstrakurikuler
        fields = "__all__"
        read_only_fields = ["id"]