from django.contrib import admin
from .models import Product, Order, OrderItem

# Order ke items ko Order page ke andar hi dikhane ke liye
class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0 # Extra khali rows nahi dikhayega
    readonly_fields = ('product', 'quantity', 'size', 'price')
    can_delete = False

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    # Admin list view mein kya dikhega
    list_display = ('id', 'user', 'total_price', 'status', 'created_at')
    # Filter karne ke options
    list_filter = ('status', 'created_at')
    # Search bar ke liye
    search_fields = ('user__username', 'id')
    # OrderItems ko integrate karna
    inlines = [OrderItemInline]

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('title', 'price', 'category', 'is_sale')
    list_filter = ('category', 'is_sale')
    search_fields = ('title',)

# Note: OrderItem ko alag se register karne ki zaroorat nahi hai 
# kyunki wo Order ke andar inline dikh raha hai.