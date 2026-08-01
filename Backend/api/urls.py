from django.urls import path
from .views import (
    FoodListCreateAPIView,
    FoodRetrieveUpdateDestroyAPIView,
    OrderListCreateAPIView,
    OrderRetrieveUpdateDestroyAPIView,
    ReservationListCreateAPIView,
    ReservationRetrieveUpdateDestroyAPIView
)

urlpatterns = [
    path("foods/", FoodListCreateAPIView.as_view(), name="food-list-create"),
    path("foods/<int:pk>/", FoodRetrieveUpdateDestroyAPIView.as_view(), name="food-detail"),
    path("orders/", OrderListCreateAPIView.as_view(), name="orders"),
    path("orders/<int:pk>/",OrderRetrieveUpdateDestroyAPIView.as_view(),name="order-detail",),
    path("reservations/",ReservationListCreateAPIView.as_view(),),
    path("reservations/<int:pk>/",ReservationRetrieveUpdateDestroyAPIView.as_view(),),
]