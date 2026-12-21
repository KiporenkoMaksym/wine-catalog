import os
import secrets
import uuid

from django.db import models
from django.utils.text import slugify


class WineType(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class PriceTier(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Occasion(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Sweetness(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Mood(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(
        max_length=255,
        unique=True,
        blank=True,
        null=True
    )

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class FlavorProfile(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class FoodPairing(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name


def wine_image_file_path(instance, filename):
    _, extension = os.path.splitext(filename)
    filename = f"{slugify(instance.name)}-{uuid.uuid4()}{extension}"

    return os.path.join("uploads/wines", filename)


class Wine(models.Model):

    name = models.CharField(max_length=255)
    barcode = models.CharField(
        max_length=13,
        unique=True,
        null=True,
        blank=True,
    )
    image = models.ImageField(upload_to=wine_image_file_path, blank=True)
    winery = models.CharField(max_length=255)
    year = models.PositiveSmallIntegerField()
    country = models.CharField(max_length=255)
    region = models.CharField(max_length=255)
    type = models.ManyToManyField(WineType, blank=True)
    sweetness = models.ManyToManyField(Sweetness, blank=True)
    price_tier = models.ManyToManyField(PriceTier, blank=True)
    abv = models.DecimalField("Abv, %", max_digits=3, decimal_places=1)
    volume = models.PositiveSmallIntegerField("Volume, ml")
    price = models.IntegerField("Price, ₴", default=0)
    description = models.TextField(blank=True)
    sommelier_notes = models.TextField(blank=True)
    occasion_tags = models.ManyToManyField(Occasion, blank=True)
    mood_tags = models.ManyToManyField(Mood, blank=True)
    flavor_profile = models.ManyToManyField(FlavorProfile, blank=True)
    food_pairing = models.ManyToManyField(FoodPairing, blank=True)
    stock_quantity = models.PositiveIntegerField(
        "Number of bottles in stock",
        default=0,
    )

    def generate_barcode(self):
        while True:
            digits = f"{secrets.randbelow(10 ** 12):012d}"

            checksum = sum(
                int(digit) * (1 if index % 2 == 0 else 3)
                for index, digit in enumerate(digits)
            )

            check_digit = (10 - checksum % 10) % 10
            barcode = digits + str(check_digit)

            if not Wine.objects.filter(barcode=barcode).exists():
                return barcode

    def save(self, *args, **kwargs):
        if not self.barcode:
            self.barcode = self.generate_barcode()

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.year})"
