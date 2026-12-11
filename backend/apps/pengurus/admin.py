from django.contrib import admin
from .models import Guru, Fasilitas, Ekstrakurikuler


@admin.register(Guru)
class GuruAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "mata_pelajaran", "is_active")
    search_fields = ("nama", "jabatan", "mata_pelajaran")
    list_filter = ("is_active",)


@admin.register(Fasilitas)
class FasilitasAdmin(admin.ModelAdmin):
    list_display = ("nama", "is_active")
    search_fields = ("nama",)
    list_filter = ("is_active",)


@admin.register(Ekstrakurikuler)
class EkstrakurikulerAdmin(admin.ModelAdmin):
    list_display = ("nama", "pembina", "jadwal", "is_active")
    search_fields = ("nama", "pembina")
    list_filter = ("is_active",)