from rest_framework import serializers
from .models import Transaction
from books.serializers import BookSerializer
from authentication.serializers import UserSerializer

class TransactionSerializer(serializers.ModelSerializer):
    book_details = BookSerializer(source='book', read_only=True)
    user_details = UserSerializer(source='user', read_only=True)

    class Meta:
        model = Transaction
        fields = '__all__'
        read_only_fields = ('issue_date', 'return_date', 'fine', 'status')
