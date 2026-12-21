from django import forms
from .models import Wine


class WineAdminForm(forms.ModelForm):

    class Meta:
        model = Wine
        fields = "__all__"

        widgets = {
            "type": forms.CheckboxSelectMultiple,
            "sweetness": forms.CheckboxSelectMultiple,
            "price_tier": forms.CheckboxSelectMultiple,
            "occasion_tags": forms.CheckboxSelectMultiple,
            "mood_tags": forms.CheckboxSelectMultiple,
            "flavor_profile": forms.CheckboxSelectMultiple,
            "food_pairing": forms.CheckboxSelectMultiple,
        }
