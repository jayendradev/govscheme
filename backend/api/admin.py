import urllib.request
from pathlib import Path

from django.conf import settings
from django.contrib import admin, messages
from django.utils.html import format_html

from .home_slots import apply_hero_card, clear_headlines_cache, normalize_href
from .models import Headline, Scheme

COVERS = Path(settings.BASE_DIR).parent / "frontend" / "public" / "covers"

SEO_HI = ("meta_title", "meta_description", "primary_keyword", "secondary_keywords", "og_title", "og_description", "seo_index")
SEO_EN = ("meta_title_en", "meta_description_en", "primary_keyword_en", "secondary_keywords_en", "og_title_en", "og_description_en")
SEO_MR = ("meta_title_mr", "meta_description_mr", "primary_keyword_mr", "secondary_keywords_mr", "og_title_mr", "og_description_mr")
SEO_FIELDSETS = (
    ("SEO — हिन्दी", {"description": "खाली मेटा शीर्षक और मेटा विवरण पर लेख का शीर्षक और संक्षेप लगते हैं। कैनोनिकल पता और हिन्दी / English / मराठी लिंक अपने आप बनते हैं।", "fields": SEO_HI}),
    ("SEO — English", {"description": "Used on the /en/ page. Blank meta title and description fall back to the English article title and summary.", "fields": SEO_EN, "classes": ("collapse",)}),
    ("SEO — मराठी", {"description": "/mr/ पानावर. रिकामे मेटा शीर्षक आणि वर्णन मराठी शीर्षक व संक्षेप वापरते.", "fields": SEO_MR, "classes": ("collapse",)}),
)


def picture_info(obj, kind: str):
    """Return the picture address, a short source label, and where the file lives."""
    if obj.image:
        return obj.image.url, "अपलोड की गई फ़ाइल", str(Path(obj.image.path))
    if obj.image_url:
        return obj.image_url, "चिपकाया गया URL", obj.image_url
    specific = COVERS / f"{kind}-{obj.slug}.jpg"
    if specific.exists():
        return f"/covers/{kind}-{obj.slug}.jpg", "साइट का बना चित्र", str(specific)
    topic = COVERS / f"cover-{obj.category}.jpg"
    if topic.exists():
        return f"/covers/cover-{obj.category}.jpg", "विषय का बना चित्र", str(topic)
    return "", "", ""


def image_bytes(location: str) -> bytes:
    if location.startswith(("http://", "https://")):
        request = urllib.request.Request(location, headers={"User-Agent": "GovSchemeAdmin/1.0"})
        with urllib.request.urlopen(request, timeout=4) as response:
            return response.read(1_000_000)
    return Path(location).read_bytes()


def image_resolution(location: str) -> str:
    """Width × height from the file header. Empty when the picture cannot be read."""
    try:
        data = image_bytes(location)
    except (OSError, ValueError, urllib.error.URLError):
        return ""
    size = _image_size(data)
    if not size:
        return ""
    width, height = size
    return f"{width} × {height}"


def _image_size(data: bytes):
    if data.startswith(b"\x89PNG\r\n\x1a\n") and len(data) >= 24:
        return int.from_bytes(data[16:20], "big"), int.from_bytes(data[20:24], "big")
    if data.startswith((b"GIF87a", b"GIF89a")) and len(data) >= 10:
        return int.from_bytes(data[6:8], "little"), int.from_bytes(data[8:10], "little")
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return _webp_size(data)
    if data.startswith(b"\xff\xd8"):
        return _jpeg_size(data)
    return None


def _jpeg_size(data: bytes):
    index = 2
    while index + 8 < len(data):
        if data[index] != 0xFF:
            index += 1
            continue
        marker = data[index + 1]
        if marker in (0xC0, 0xC1, 0xC2):
            height = int.from_bytes(data[index + 5 : index + 7], "big")
            width = int.from_bytes(data[index + 7 : index + 9], "big")
            return width, height
        if marker in (0xD8, 0xD9) or marker == 0x01 or 0xD0 <= marker <= 0xD7:
            index += 2
            continue
        if index + 4 > len(data):
            break
        length = int.from_bytes(data[index + 2 : index + 4], "big")
        if length < 2:
            break
        index += 2 + length
    return None


def _webp_size(data: bytes):
    if len(data) >= 30 and data[12:16] == b"VP8 " and data[23:26] == b"\x9d\x01\x2a":
        width = int.from_bytes(data[26:28], "little") & 0x3FFF
        height = int.from_bytes(data[28:30], "little") & 0x3FFF
        return width, height
    if len(data) >= 25 and data[12:16] == b"VP8L":
        bits = int.from_bytes(data[21:25], "little")
        return (bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1
    if len(data) >= 30 and data[12:16] == b"VP8X":
        width = 1 + int.from_bytes(data[24:27], "little")
        height = 1 + int.from_bytes(data[27:30], "little")
        return width, height
    return None


def preview(obj, kind: str):
    url, source, location = picture_info(obj, kind)
    if not url:
        return "कोई चित्र नहीं। नीचे फ़ाइल चुनें, या चित्र URL भरें।"
    name = Path(location).name if location and not location.startswith(("http://", "https://")) else url
    resolution = image_resolution(location) or "पता नहीं चल सका"
    return format_html(
        '<img src="{}" alt="" style="display:block;width:360px;max-width:100%;height:auto;border-radius:12px;background:#243024" />'
        '<p style="margin:8px 0 0;line-height:1.5">'
        "कौन सा चित्र: <code>{}</code><br>"
        "स्रोत: {}<br>"
        "जगह: <code>{}</code><br>"
        "माप: {}"
        "</p>",
        url,
        name,
        source,
        location,
        resolution,
    )


@admin.register(Scheme)
class SchemeAdmin(admin.ModelAdmin):
    list_display = ("title", "level", "state_name", "category_label", "reviewed", "hero_label")
    list_filter = ("level", "category", "featured")
    actions = ("make_hero",)
    search_fields = ("title", "summary", "ministry", "state_name", "primary_keyword", "primary_keyword_en", "primary_keyword_mr")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("image_preview",)
    fieldsets = (
        (None, {"fields": ("title", "slug", "image_preview", "image", "image_url")}),
        ("विवरण", {"fields": ("level", "state_slug", "state_name", "ministry", "category", "category_label", "summary", "benefits", "eligibility", "documents", "steps")}),
        ("आधिकारिक", {"description": "हीरो कार्ड होम के बड़े कार्ड पर यह योजना दिखाता है। एक समय एक ही योजना पर टिक रखें।", "fields": ("official_name", "official_url", "reviewed", "featured")}),
        *SEO_FIELDSETS,
    )

    @admin.display(description="हीरो कार्ड")
    def hero_label(self, obj):
        if obj.featured:
            return format_html('<strong style="color:#1b7a34">हाँ</strong>')
        return "नहीं"

    @admin.action(description="चुनी हुई योजना को हीरो कार्ड बनाएँ")
    def make_hero(self, request, queryset):
        scheme = queryset.first()
        if queryset.count() != 1 or scheme is None:
            self.message_user(request, "हीरो कार्ड के लिए सूची में से एक ही योजना चुनें।", level=messages.WARNING)
            return
        Scheme.objects.exclude(pk=scheme.pk).update(featured=False)
        Scheme.objects.filter(pk=scheme.pk).update(featured=True)
        self.message_user(request, f"«{scheme.title}» अब होम का हीरो कार्ड है। होम लगभग एक मिनट में बदलेगा।")

    @admin.display(description="वर्तमान चित्र")
    def image_preview(self, obj):
        if not obj.pk:
            return "सहेजने के बाद चित्र यहाँ दिखेगा।"
        return preview(obj, "scheme")


@admin.register(Headline)
class HeadlineAdmin(admin.ModelAdmin):
    list_display = ("title", "slot", "href", "position", "visible")
    list_editable = ("position", "visible")
    list_display_links = ("title",)
    list_filter = ("slot", "visible")
    radio_fields = {"slot": admin.VERTICAL}
    search_fields = ("title", "note", "title_en", "title_mr", "href")
    change_list_template = "admin/api/headline_change_list.html"
    fieldsets = (
        (
            None,
            {
                "description": "हीरो 1 और हीरो 2 पर एक-एक कार्ड ही चलता है। हीरो पर रखी योजना सुर्खियों में दोबारा नहीं दिखेगी। आसान सेटअप: होम पेज सेटअप।",
                "fields": ("slot", "title", "note", "href", "position", "visible"),
            },
        ),
        ("English", {"fields": ("title_en", "note_en"), "classes": ("collapse",)}),
        ("मराठी", {"fields": ("title_mr", "note_mr"), "classes": ("collapse",)}),
    )

    def save_model(self, request, obj, form, change):
        obj.href = normalize_href(obj.href)
        super().save_model(request, obj, form, change)
        apply_hero_card(obj)
        if obj.slot in (Headline.HERO1, Headline.HERO2):
            self.message_user(
                request,
                f"«{obj.title}» अब {obj.get_slot_display()} है। उसी लिंक की सुर्खी/अन्य पंक्तियाँ हटा दी गईं। होम कैश साफ़ — ~1 मिनट में दिखे।",
            )

    def delete_model(self, request, obj):
        super().delete_model(request, obj)
        clear_headlines_cache()

    def delete_queryset(self, request, queryset):
        super().delete_queryset(request, queryset)
        clear_headlines_cache()

    def get_urls(self):
        from django.urls import path

        from .admin_home import home_setup_view

        urls = super().get_urls()
        custom = [
            path(
                "home-setup/",
                self.admin_site.admin_view(home_setup_view),
                name="api_headline_home_setup",
            ),
        ]
        return custom + urls
