from django.db import models


class ProductCategory(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    class Meta:
        verbose_name_plural = 'Product Categories'

    def __str__(self):
        return self.name


class Product(models.Model):
    """Ice product listings — ready for future e-commerce expansion."""

    FORM_CHOICES = [
        ('cube', 'Cube'),
        ('sphere', 'Sphere'),
        ('custom', 'Custom'),
    ]

    category = models.ForeignKey(
        ProductCategory, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='products'
    )
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    form = models.CharField(max_length=20, choices=FORM_CHOICES, default='cube')
    tagline = models.CharField(max_length=300, blank=True)
    description = models.TextField()
    price_sar = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    is_available = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)

    # Specs
    dimensions = models.CharField(max_length=100, blank=True)
    clarity = models.CharField(max_length=100, blank=True, default='Optical Grade')
    melt_rate = models.CharField(max_length=100, blank=True)
    purity = models.CharField(max_length=100, blank=True, default='> 99.9%')

    image = models.ImageField(upload_to='products/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/gallery/')
    alt_text = models.CharField(max_length=200, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order']
