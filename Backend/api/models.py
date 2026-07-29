from django.db import models

class Food(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    price = models.DecimalField(max_digits=10,decimal_places=2)
    category = models.CharField(max_length=50)
    image = models.ImageField(upload_to="foods/", blank=True, null=True)
    available = models.BooleanField(default=True)

    def __str__(self):
        return self.name