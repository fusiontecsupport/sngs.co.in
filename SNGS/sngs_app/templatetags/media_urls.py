from django import template
from django.conf import settings

register = template.Library()


def _normalize_media_path(p: str) -> str:
    if not p:
        return ""
    s = str(p).strip().replace("\\", "/")

    # Already absolute
    if s.startswith("http://") or s.startswith("https://"):
        return s

    base = getattr(settings, "MEDIA_BASE_URL", "").rstrip("/")
    if not base:
        return s

    # Remove common prefixes like "~/" or leading slashes
    if s.startswith("~/"):
        s = s[2:]
    elif s.startswith("~"):
        s = s[1:]
    s = s.lstrip("/")

    return f"{base}/{s}"


@register.filter(name="media_url")
def media_url(value):
    """Convert DB stored path like '~/Uploads/...' into absolute URL using MEDIA_BASE_URL."""
    return _normalize_media_path(value)
