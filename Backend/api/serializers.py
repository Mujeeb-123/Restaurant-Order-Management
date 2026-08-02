from rest_framework import serializers
from .models import Food, Order, OrderItem, Reservation


class FoodSerializer(serializers.ModelSerializer):
    class Meta:
        model = Food
        fields = "__all__"


class OrderItemSerializer(serializers.ModelSerializer):

    food_name = serializers.CharField(
        source="food.name",
        read_only=True
    )

    class Meta:
        model = OrderItem
        fields = "__all__"

        extra_kwargs = {
            "order": {"read_only": True}
        }


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = "__all__"

    def create(self, validated_data):

        items_data = validated_data.pop("items")

        order = Order.objects.create(**validated_data)

        for item in items_data:
            OrderItem.objects.create(
                order=order,
                **item
            )

        return order

class ReservationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Reservation
        fields = "__all__"