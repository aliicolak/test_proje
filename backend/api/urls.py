from django.urls import path
from . import views

urlpatterns = [
    path('profile/', views.get_profile, name='profile'),
    path('projects/', views.get_projects, name='projects'),
    path('health/', views.health_check, name='health'),
]
