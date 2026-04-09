from django.urls import path
from .views import get_categories, get_products, search_products

urlpatterns = [
    path("categories/", get_categories),
    path("products/", get_products),
    path("search/", search_products),
]
