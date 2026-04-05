from rest_framework import generics
from .models import Product
from .serializers import ProductListSerializer, ProductDetailSerializer


class ProductListView(generics.ListAPIView):
    """GET /api/products/ — List all available products."""
    serializer_class = ProductListSerializer

    def get_queryset(self):
        qs = Product.objects.filter(is_available=True)
        form = self.request.query_params.get('form')
        if form:
            qs = qs.filter(form=form)
        return qs


class ProductDetailView(generics.RetrieveAPIView):
    """GET /api/products/<slug>/ — Retrieve a single product."""
    queryset = Product.objects.filter(is_available=True)
    serializer_class = ProductDetailSerializer
    lookup_field = 'slug'
