from pathlib import Path

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from api.admin_home import home_setup_view

admin.site.site_header = "Govt. Schemes / सरकारी योजनाएँ"
admin.site.site_title = "Govt. Schemes"
admin.site.index_title = "होम पेज सेटअप: /admin/home-setup/"

urlpatterns = [
    path(
        "admin/home-setup/",
        admin.site.admin_view(home_setup_view),
        name="home_setup",
    ),
    path("admin/", admin.site.urls),
    path("api/", include("api.urls")),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(
        "/covers/",
        document_root=Path(settings.BASE_DIR).parent / "frontend" / "public" / "covers",
    )
