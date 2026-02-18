from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.utils import timezone
from books.models import Book
from authentication.models import User
from transactions.models import Transaction

class DataReportView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_books = Book.objects.count()
        books_issued = Transaction.objects.filter(status='issued').count()
        books_available = total_books - books_issued # Approximation if quantity implies total physical copies.
        # Actually Book model has 'quantity' and 'available_count'.
        # Let's sum them up.
        
        total_copies = sum([b.quantity for b in Book.objects.all()])
        available_copies = sum([b.available_count for b in Book.objects.all()])
        issued_copies = total_copies - available_copies
        
        total_members = User.objects.filter(role='user').count()
        
        overdue_transactions = Transaction.objects.filter(
            status='issued',
            due_date__lt=timezone.now()
        )
        overdue_count = overdue_transactions.count()
        
        return Response({
            'total_books': total_books, # Unique titles
            'total_copies': total_copies,
            'books_issued': issued_copies,
            'books_available': available_copies,
            'total_members': total_members,
            'overdue_count': overdue_count,
            'overdue_list': [
                {
                    'id': t.id,
                    'user': t.user.username,
                    'book': t.book.title,
                    'due_date': t.due_date
                } for t in overdue_transactions
            ]
        })
