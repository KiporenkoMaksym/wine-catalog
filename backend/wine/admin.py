from django.contrib import admin

from wine.forms import WineAdminForm
from wine.models import (
    Wine,
    FlavorProfile,
    FoodPairing,
    Occasion,
    Mood,
    WineType,
    PriceTier,
    Sweetness,
)


class WineAdmin(admin.ModelAdmin):
    form = WineAdminForm

admin.site.register(Wine, WineAdmin)
admin.site.register(FlavorProfile)
admin.site.register(FoodPairing)
admin.site.register(Occasion)
admin.site.register(Mood)
admin.site.register(Sweetness)
admin.site.register(WineType)
admin.site.register(PriceTier)
