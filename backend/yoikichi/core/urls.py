from django.urls import path
from .views import ProductList, RegisterUser, create_order

urlpatterns = [
    path('products/', ProductList.as_view(), name='product-list'),
    path('signup/', RegisterUser.as_view(), name='signup'),
    path('checkout/', create_order, name='checkout'),
    
]