from django.db import models
from django.contrib.auth.models import User

class Product(models.Model):
    title = models.CharField(max_length=200)
    price = models.IntegerField()
    old_price = models.IntegerField(blank=True, null=True)
    category = models.CharField(max_length=100)
    image = models.ImageField(upload_to='products/') 
    is_sale = models.BooleanField(default=False)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.title

class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    total_price = models.IntegerField()
    status = models.CharField(max_length=20, default='Pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} - {self.user.username}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    quantity = models.PositiveIntegerField(default=1)
    size = models.CharField(max_length=10)
    price = models.IntegerField()

    def __str__(self):
        return f"{self.quantity} x {self.product.title if self.product else 'Deleted Product'}"