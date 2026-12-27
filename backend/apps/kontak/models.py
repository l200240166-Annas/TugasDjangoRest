from django.db import models


class PesanKontak(models.Model):

    class Status(models.TextChoices):
        BARU = "BARU", "Baru"
        DIBACA = "DIBACA", "Dibaca"
        DIBALAS = "DIBALAS", "Dibalas"

    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.BARU
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Pesan Kontak"
        verbose_name_plural = "Pesan Kontak"

    def __str__(self):
        return f"{self.nama} - {self.subjek}"