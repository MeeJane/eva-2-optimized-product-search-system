from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer


@api_view(["GET"])
def get_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def get_products(request):
    products = Product.objects.all()[:6]  # limit for performance
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


from django.db.models import Q


@api_view(["GET"])
def search_products(request):
    query = request.GET.get("q", "")

    if not query:
        return Response([])

    products = Product.objects.filter(
        Q(name__icontains=query)
        | Q(description__icontains=query)
        | Q(category__name__icontains=query)
    )[
        :10
    ]  # limit results

    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)
