from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    quantity = models.PositiveIntegerField(default=1)
    available_count = models.PositiveIntegerField(default=1)
    
    def __str__(self):
        return self.title

    def is_available(self):
        return self.available_count > 0

    def save(self, *args, **kwargs):
        if not self.pk:  # Only on creation
            self.available_count = self.quantity
        super().save(*args, **kwargs)
