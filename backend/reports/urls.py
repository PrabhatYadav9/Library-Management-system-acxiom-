from django.urls import path
from .views import DataReportView

urlpatterns = [
    path('', DataReportView.as_view(), name='dashboard-report'),
]
