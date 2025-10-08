from django.shortcuts import render
from django.utils import timezone
from django.db.models import Q
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from .models import EventMaster, GalleryMaster

def events_view(request):
    """Display future events and last 2 past events"""
    now = timezone.now()
    
    # Upcoming events (EventTime in the future), ascending
    future_qs = EventMaster.objects.filter(event_time__gte=now).order_by('event_time')

    # Paginate upcoming events: 6 per page
    paginator = Paginator(future_qs, 6)
    page = request.GET.get('page', 1)
    try:
        page_obj = paginator.page(page)
    except PageNotAnInteger:
        page_obj = paginator.page(1)
    except EmptyPage:
        page_obj = paginator.page(paginator.num_pages)

    # Recent past events (latest 6), descending
    past_events = EventMaster.objects.filter(event_time__lt=now).order_by('-event_time')[:6]

    # Prepare additional images list for templates (no method calls allowed in templates)
    def attach_additional_images_list(events):
        for e in events:
            try:
                if e.additional_images:
                    e.additional_images_list = [s.strip() for s in str(e.additional_images).split(',') if s.strip()]
                else:
                    e.additional_images_list = []
                # coerce status to boolean helper
                try:
                    e.status_active = (int(e.status) == 1)
                except Exception:
                    e.status_active = False
            except Exception:
                e.additional_images_list = []
                e.status_active = False
        return events

    future_list = attach_additional_images_list(list(page_obj.object_list))
    past_events = attach_additional_images_list(list(past_events))
    past_events_count = len(past_events)

    # Fallback: latest 10 events (any time) to help diagnose empty lists
    all_events = EventMaster.objects.all().order_by('-event_time')[:10]

    context = {
        'page_obj': page_obj,
        'future_events': future_list,
        'paginator': paginator,
        'past_events': past_events,
        'all_events': all_events,
        'now': now,
        'future_count': future_qs.count(),
        'past_count': past_events_count,
    }
    return render(request, 'sngs_app/events.html', context)

def gallery_view(request):
    """Display gallery like Events but by CreatedDate.
    - Show ALL items with CreatedDate today or future
    - From previous dates, show ONLY latest 2
    """
    now = timezone.now()
    today = timezone.localdate()

    # Items dated today or future (newest first)
    present_future_qs = GalleryMaster.objects.filter(
        created_date__date__gte=today
    ).order_by('-created_date')

    # Only two most recent from previous dates
    past_qs = GalleryMaster.objects.filter(
        created_date__date__lt=today
    ).order_by('-created_date')[:2]

    combined = list(present_future_qs) + list(past_qs)

    # Helper to attach additional images list and status flag
    def prepare(items):
        out = []
        for g in items:
            try:
                if g.additional_images:
                    g.additional_images_list = [s.strip() for s in str(g.additional_images).split(',') if s.strip()]
                else:
                    g.additional_images_list = []
            except Exception:
                g.additional_images_list = []
            try:
                g.status_active = (int(g.status) == 1)
            except Exception:
                g.status_active = False
            out.append(g)
        return out

    # Paginate present/future items similar to events (6 per page)
    paginator = Paginator(present_future_qs, 6)
    page = request.GET.get('page', 1)
    try:
        page_obj = paginator.page(page)
    except PageNotAnInteger:
        page_obj = paginator.page(1)
    except EmptyPage:
        page_obj = paginator.page(paginator.num_pages)

    present_future_items = prepare(list(page_obj.object_list))
    past_items = prepare(list(past_qs))
    # Combined list for any legacy usage: current page's present/future + limited past
    gallery_items = present_future_items + past_items

    context = {
        'gallery_items': gallery_items,  # combined for any existing usage
        'present_future_items': present_future_items,
        'past_items': past_items,
        'present_future_count': present_future_qs.count(),
        'past_limited_count': past_qs.count() if hasattr(past_qs, 'count') else len(past_qs),
        'now': now,
        'paginator': paginator,
        'page_obj': page_obj,
    }
    return render(request, 'sngs_app/gallery.html', context)

def home_view(request):
    """Home page with both events and gallery preview"""
    now = timezone.now()
    
    # Get next 3 upcoming events
    upcoming_events = EventMaster.objects.filter(
        event_time__gt=now,
    ).order_by('event_time')[:3]
    
    # Get latest 6 gallery items
    latest_gallery = GalleryMaster.objects.all().order_by('-created_date')[:6]
    
    context = {
        'upcoming_events': upcoming_events,
        'latest_gallery': latest_gallery,
    }
    return render(request, 'sngs_app/home.html', context)


def about_view(request):
    """About Us page"""
    return render(request, 'sngs_app/about.html')


def membership_view(request):
    """Membership page"""
    return render(request, 'sngs_app/membership.html')


def contact_view(request):
    """Contact Us page"""
    return render(request, 'sngs_app/contact.html')


# Policy Views
def terms_conditions_view(request):
    """Terms and Conditions page"""
    return render(request, 'sngs_app/terms_conditions.html')


def privacy_policy_view(request):
    """Privacy Policy page"""
    return render(request, 'sngs_app/privacy_policy.html')


def cancellation_refund_view(request):
    """Cancellation and Refund Policy page"""
    return render(request, 'sngs_app/cancellation_refund.html')


def shipping_delivery_view(request):
    """Shipping and Delivery Policy page"""
    return render(request, 'sngs_app/shipping_delivery.html')


def disclaimer_view(request):
    """Disclaimer Policy page"""
    return render(request, 'sngs_app/disclaimer.html')
