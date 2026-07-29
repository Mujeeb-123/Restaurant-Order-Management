from django.urls import path
from .views import (
    FoodListCreateAPIView,
    FoodRetrieveUpdateDestroyAPIView,
)

urlpatterns = [
    path("foods/", FoodListCreateAPIView.as_view(), name="food-list-create"),
    path("foods/<int:pk>/", FoodRetrieveUpdateDestroyAPIView.as_view(), name="food-detail"),
]