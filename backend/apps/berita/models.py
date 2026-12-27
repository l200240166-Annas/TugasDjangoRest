from django.db import models
from django.conf import settings


class Berita(models.Model):
    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    ringkasan = models.TextField(max_length=500)
    konten = models.TextField()

    thumbnail = models.ImageField(
        upload_to="berita/thumbnail/",
        blank=True,
        null=True
    )

    kategori = models.CharField(max_length=100, blank=True)

    penulis = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="berita"
    )

    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Berita"
        verbose_name_plural = "Data Berita"

    def __str__(self):
        return self.judul