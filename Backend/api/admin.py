from django.contrib import admin
from .models import Food, Order, OrderItem

admin.site.register(Food)
admin.site.register(Order)
admin.site.register(OrderItem)


class FoodAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "price",
        "category",
        "available",
    )

    list_filter = (
        "category",
        "available",
    )

    search_fields = (
        "name",
        "category",
    )

    ordering = (
        "id",
    )