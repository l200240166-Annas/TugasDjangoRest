from django.contrib import admin
from .models import Berita


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = (
        "judul",
        "kategori",
        "penulis",
        "is_published",
        "created_at",
    )

    list_filter = ("is_published", "kategori")
    search_fields = ("judul", "ringkasan", "konten")
    prepopulated_fields = {"slug": ("judul",)}