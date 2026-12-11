from django.db import models


class ProfilSekolah(models.Model):
    nama_sekolah = models.CharField(max_length=200)
    deskripsi = models.TextField()
    visi = models.TextField()
    misi = models.TextField()
    alamat = models.TextField(blank=True)
    email = models.EmailField(blank=True)
    telepon = models.CharField(max_length=20, blank=True)

    logo = models.ImageField(
        upload_to="profil/logo/",
        blank=True,
        null=True
    )

    background_hero = models.ImageField(
        upload_to="profil/background-hero/",
        blank=True,
        null=True
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profil Sekolah"
        verbose_name_plural = "Profil Sekolah"

    def __str__(self):
        return self.nama_sekolah