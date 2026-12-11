from django.db import models


class Guru(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=100, blank=True)
    mata_pelajaran = models.CharField(max_length=100, blank=True)
    deskripsi = models.TextField(blank=True)
    foto = models.ImageField(upload_to="pengurus/guru/", blank=True, null=True)
    urutan = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "Guru"
        verbose_name_plural = "Data Guru"

    def __str__(self):
        return self.nama


class Fasilitas(models.Model):
    nama = models.CharField(max_length=150)
    deskripsi = models.TextField(blank=True)
    foto = models.ImageField(upload_to="pengurus/fasilitas/", blank=True, null=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["nama"]
        verbose_name_plural = "Data Fasilitas"

    def __str__(self):
        return self.nama


class Ekstrakurikuler(models.Model):
    nama = models.CharField(max_length=150)
    deskripsi = models.TextField(blank=True)
    pembina = models.CharField(max_length=150, blank=True)
    jadwal = models.CharField(max_length=100, blank=True)
    foto = models.ImageField(upload_to="pengurus/ekstrakurikuler/", blank=True, null=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["nama"]
        verbose_name_plural = "Data Ekstrakurikuler"

    def __str__(self):
        return self.nama