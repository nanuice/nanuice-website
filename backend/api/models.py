from django.db import models


class Inquiry(models.Model):
    """Contact/inquiry form submissions from the website."""

    INQUIRY_TYPES = [
        ('hotel_restaurant', 'Hotel / Restaurant'),
        ('events', 'Events & Catering'),
        ('private', 'Private Client'),
        ('corporate', 'Corporate Gifting'),
        ('wholesale', 'Wholesale / Trade'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    inquiry_type = models.CharField(max_length=30, choices=INQUIRY_TYPES, default='other')
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_responded = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Inquiry'
        verbose_name_plural = 'Inquiries'

    def __str__(self):
        return f'{self.name} — {self.get_inquiry_type_display()} ({self.created_at.date()})'
