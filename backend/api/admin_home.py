"""Easy homepage setup: one Hero 1, one Hero 2, no duplicates in सुर्खियाँ."""

from __future__ import annotations

from django.contrib import admin, messages
from django.contrib.admin.views.decorators import staff_member_required
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.http import require_http_methods

from .home_slots import (
    cleanup_home_duplicates,
    clear_headlines_cache,
    normalize_href,
    remove_href_from_slots,
    set_hero_scheme,
    slug_from_href,
)
from .models import Headline, Scheme


def _scheme_choices():
    return list(Scheme.objects.order_by("title").values_list("id", "title", "slug"))


def _current_hero_scheme_id(slot: str) -> int | None:
    row = Headline.objects.filter(slot=slot, visible=True).order_by("position", "id").first()
    if not row:
        return None
    slug = slug_from_href(row.href)
    if not slug:
        return None
    return Scheme.objects.filter(slug=slug).values_list("id", flat=True).first()


def _replace_list_slot(slot: str, scheme_ids: list[int], *, with_notes: bool) -> None:
    """Replace all rows in a multi slot with the given schemes (order preserved)."""
    hero_hrefs = {
        normalize_href(h)
        for h in Headline.objects.filter(slot__in=(Headline.HERO1, Headline.HERO2)).values_list("href", flat=True)
    }
    Headline.objects.filter(slot=slot).delete()
    position = 1
    for pk in scheme_ids:
        scheme = Scheme.objects.filter(pk=pk).first()
        if not scheme:
            continue
        href = normalize_href(f"/yojana/{scheme.slug}/")
        if href in hero_hrefs:
            continue  # never put heroes into side/major/grids
        Headline.objects.create(
            slot=slot,
            position=position,
            visible=True,
            href=href,
            title=scheme.title[:300],
            note=((scheme.summary or "")[:280] if with_notes else ""),
            title_en=(scheme.meta_title_en or "")[:300],
            note_en=(scheme.meta_description_en or "")[:280] if with_notes else "",
            title_mr=(scheme.meta_title_mr or "")[:300],
            note_mr=(scheme.meta_description_mr or "")[:280] if with_notes else "",
        )
        position += 1


@staff_member_required
@require_http_methods(["GET", "POST"])
def home_setup_view(request):
    schemes = _scheme_choices()
    if request.method == "POST":
        action = request.POST.get("action") or "save"
        if action == "cleanup":
            stats = cleanup_home_duplicates()
            messages.success(
                request,
                f"साफ़ किया: हीरो अतिरिक्त {stats['hero_extras']}, क्रॉस {stats['cross']}, "
                f"सुर्खी डुप्लिकेट {stats['side_dupes']}, बड़ी योजना डुप्लिकेट {stats['major_dupes']}।",
            )
            return redirect(reverse("admin:api_headline_home_setup"))

        def pick(name: str) -> Scheme | None:
            raw = (request.POST.get(name) or "").strip()
            if not raw:
                return None
            return Scheme.objects.filter(pk=raw).first()

        hero1 = pick("hero1")
        hero2 = pick("hero2")
        if hero1 and hero2 and hero1.pk == hero2.pk:
            messages.error(request, "हीरो 1 और हीरो 2 एक ही योजना नहीं हो सकती।")
            return redirect(reverse("admin:api_headline_home_setup"))

        set_hero_scheme(Headline.HERO1, hero1)
        set_hero_scheme(Headline.HERO2, hero2)

        def ids(field: str) -> list[int]:
            out: list[int] = []
            for raw in request.POST.getlist(field):
                try:
                    out.append(int(raw))
                except ValueError:
                    continue
            return out

        if request.POST.get("replace_side") == "1":
            _replace_list_slot(Headline.SIDE, ids("side"), with_notes=True)
        if request.POST.get("replace_major") == "1":
            _replace_list_slot(Headline.MAJOR, ids("major"), with_notes=True)
        if request.POST.get("replace_central") == "1":
            _replace_list_slot(Headline.CENTRAL, ids("central"), with_notes=False)
        if request.POST.get("replace_state") == "1":
            _replace_list_slot(Headline.STATE, ids("state"), with_notes=False)

        # Final pass: heroes never in other slots
        for slot in (Headline.HERO1, Headline.HERO2):
            row = Headline.objects.filter(slot=slot).first()
            if row:
                remove_href_from_slots(
                    row.href,
                    Headline.SIDE,
                    Headline.MAJOR,
                    Headline.CENTRAL,
                    Headline.STATE,
                    keep_pk=row.pk,
                )

        clear_headlines_cache()
        messages.success(
            request,
            "होम सेटअप सहेजा गया। हीरो 1/2 एक-एक कार्ड; सुर्खियों में हीरो दोबारा नहीं। "
            "साइट ~1–2 मिनट में अपडेट — ज़रूरत हो तो frontend पर .next/cache हटाकर build करें।",
        )
        return redirect(reverse("admin:api_headline_home_setup"))

    def slot_scheme_ids(slot: str) -> list[int]:
        ids: list[int] = []
        for href in Headline.objects.filter(slot=slot, visible=True).order_by("position", "id").values_list(
            "href", flat=True
        ):
            slug = slug_from_href(href)
            if not slug:
                continue
            pk = Scheme.objects.filter(slug=slug).values_list("id", flat=True).first()
            if pk:
                ids.append(pk)
        return ids

    context = {
        **admin.site.each_context(request),
        "title": "होम पेज सेटअप",
        "schemes": schemes,
        "hero1_id": _current_hero_scheme_id(Headline.HERO1),
        "hero2_id": _current_hero_scheme_id(Headline.HERO2),
        "side_ids": slot_scheme_ids(Headline.SIDE),
        "major_ids": slot_scheme_ids(Headline.MAJOR),
        "central_ids": slot_scheme_ids(Headline.CENTRAL),
        "state_ids": slot_scheme_ids(Headline.STATE),
        "opts": Headline._meta,
        "has_view_permission": True,
    }
    return render(request, "admin/api/home_setup.html", context)
