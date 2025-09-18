from django.contrib import admin
from .models import EventMaster, GalleryMaster

@admin.register(EventMaster)
class EventMasterAdmin(admin.ModelAdmin):
    list_display = ("event_id", "heading", "event_time", "status", "company_id")
    list_filter = ("status", "company_id")
    search_fields = ("heading", "caption", "event_location")
    ordering = ("-event_time",)

@admin.register(GalleryMaster)
class GalleryMasterAdmin(admin.ModelAdmin):
    list_display = ("gallery_id", "heading", "category", "status", "created_date")
    list_filter = ("status", "category")
    search_fields = ("heading", "caption", "category")
    ordering = ("-created_date",)
