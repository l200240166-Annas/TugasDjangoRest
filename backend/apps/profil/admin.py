from django.contrib import admin
from .models import ProfilSekolah


@admin.register(ProfilSekolah)
class ProfilSekolahAdmin(admin.ModelAdmin):
    list_display = ("nama_sekolah", "email", "telepon", "updated_at")
    search_fields = ("nama_sekolah", "alamat")