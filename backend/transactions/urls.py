from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TransactionViewSet, IssueBookView, ReturnBookView

router = DefaultRouter()
router.register(r'', TransactionViewSet)

urlpatterns = [
    path('issue/', IssueBookView.as_view(), name='issue-book'),
    path('return/', ReturnBookView.as_view(), name='return-book'),
    path('', include(router.urls)),
]
