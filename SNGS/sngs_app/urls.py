from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('sree-narayana-events/', views.events_view, name='events'),
    path('sree-narayana-gallery/', views.gallery_view, name='gallery'),
    path('about/', views.about_view, name='about'),
    path('sree-narayana-membership/', views.membership_view, name='membership'),
    path('contact/', views.contact_view, name='contact'),
    
    # Policy URLs
    path('policies/terms-and-conditions/', views.terms_conditions_view, name='terms_conditions'),
    path('policies/privacy-policy/', views.privacy_policy_view, name='privacy_policy'),
    path('policies/cancellation-and-refund/', views.cancellation_refund_view, name='cancellation_refund'),
    path('policies/shipping-and-delivery/', views.shipping_delivery_view, name='shipping_delivery'),
    path('policies/disclaimer/', views.disclaimer_view, name='disclaimer'),
]
