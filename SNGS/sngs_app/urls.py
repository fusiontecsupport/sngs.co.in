from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('sree-narayana-events/', views.events_view, name='events'),
    path('sree-narayana-gallery/', views.gallery_view, name='gallery'),
    path('about/', views.about_view, name='about'),
    path('sree-narayana-membership/', views.membership_view, name='membership'),
    path('contact/', views.contact_view, name='contact'),
]
