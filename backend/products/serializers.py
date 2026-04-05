from rest_framework import serializers
from .models import Product, ProductImage, ProductCategory


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'alt_text', 'order']


class ProductListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'form', 'tagline',
            'price_sar', 'is_available', 'is_featured',
            'dimensions', 'clarity', 'melt_rate', 'purity',
            'image',
        ]


class ProductDetailSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'form', 'tagline', 'description',
            'price_sar', 'is_available', 'is_featured',
            'dimensions', 'clarity', 'melt_rate', 'purity',
            'image', 'images',
        ]
