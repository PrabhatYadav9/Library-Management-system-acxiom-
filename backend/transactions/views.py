from rest_framework import viewsets, permissions, status, views
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.utils import timezone
from datetime import timedelta
from .models import Transaction
from .serializers import TransactionSerializer
from books.models import Book

class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Transaction.objects.all()
        return Transaction.objects.filter(user=user)

class IssueBookView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        book_id = request.data.get('book_id')
        user_id = request.data.get('user_id')
        
        if request.user.role != 'admin':
            user_id = request.user.id
        
        book = get_object_or_404(Book, id=book_id)
        if not book.is_available():
            return Response({'error': 'Book not available'}, status=status.HTTP_400_BAD_REQUEST)
            
        due_date = timezone.now() + timedelta(days=15)
        
        transaction = Transaction.objects.create(
            user_id=user_id, 
            book=book,
            due_date=due_date
        )
        book.available_count -= 1
        book.save()
        
        return Response(TransactionSerializer(transaction).data, status=status.HTTP_201_CREATED)

class ReturnBookView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        transaction_id = request.data.get('transaction_id')
        transaction = get_object_or_404(Transaction, id=transaction_id)
        
        if transaction.status == 'returned':
            return Response({'error': 'Book already returned'}, status=status.HTTP_400_BAD_REQUEST)
            
        transaction.return_date = timezone.now()
        transaction.status = 'returned'
        
        # Calculate fine
        if transaction.return_date > transaction.due_date:
            days_overdue = (transaction.return_date - transaction.due_date).days
            transaction.fine = days_overdue * 1.0 # $1 per day
        
        transaction.save()
        
        book = transaction.book
        book.available_count += 1
        book.save()
        
        return Response(TransactionSerializer(transaction).data, status=status.HTTP_200_OK)
