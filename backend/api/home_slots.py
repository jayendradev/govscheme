"""Rules for homepage Headline slots: one hero each, no cross-slot duplicates."""

from __future__ import annotations

import re

from django.core.cache import cache

from .models import Headline, Scheme

YOJANA_RE = re.compile(r"^/yojana/([^/]+)/?$")


def normalize_href(href: str) -> str:
    value = (href or "").strip()
    if not value:
        return ""
    if value.startswith("http://") or value.startswith("https://"):
        return value
    if not value.startswith("/"):
        value = "/" + value
    match = YOJANA_RE.match(value if value.endswith("/") else value + "/")
    if match:
        return f"/yojana/{match.group(1)}/"
    return value if value.endswith("/") else value + "/"


def slug_from_href(href: str) -> str | None:
    match = YOJANA_RE.match(normalize_href(href))
    return match.group(1) if match else None


def clear_headlines_cache() -> None:
    """cache_page keys are opaque; clearing default cache is fine on this site."""
    try:
        cache.clear()
    except Exception:
        pass


def remove_href_from_slots(href: str, *slots: str, keep_pk: int | None = None) -> int:
    href = normalize_href(href)
    if not href or not slots:
        return 0
    qs = Headline.objects.filter(href=href, slot__in=slots)
    if keep_pk:
        qs = qs.exclude(pk=keep_pk)
    deleted, _ = qs.delete()
    return deleted


def enforce_single_hero(slot: str, keep_pk: int) -> None:
    if slot not in (Headline.HERO1, Headline.HERO2):
        return
    # Delete extras in this hero slot (do not demote into SIDE — that caused duplicates).
    Headline.objects.filter(slot=slot).exclude(pk=keep_pk).delete()


def sync_featured_from_hero1() -> None:
    hero = Headline.objects.filter(slot=Headline.HERO1, visible=True).order_by("position", "id").first()
    slug = slug_from_href(hero.href) if hero else None
    Scheme.objects.filter(featured=True).update(featured=False)
    if slug:
        Scheme.objects.filter(slug=slug).update(featured=True)


def apply_hero_card(obj: Headline) -> None:
    """Call after saving a Headline that may be a hero."""
    obj.href = normalize_href(obj.href)
    if obj.href != getattr(obj, "href", None):
        Headline.objects.filter(pk=obj.pk).update(href=obj.href)

    if obj.slot not in (Headline.HERO1, Headline.HERO2):
        clear_headlines_cache()
        return

    enforce_single_hero(obj.slot, obj.pk)
    # Same scheme cannot sit in the other hero or in side/major/grids.
    other_hero = Headline.HERO2 if obj.slot == Headline.HERO1 else Headline.HERO1
    remove_href_from_slots(
        obj.href,
        other_hero,
        Headline.SIDE,
        Headline.MAJOR,
        Headline.CENTRAL,
        Headline.STATE,
        keep_pk=obj.pk,
    )
    if obj.slot == Headline.HERO1:
        sync_featured_from_hero1()
    clear_headlines_cache()


def set_hero_scheme(slot: str, scheme: Scheme | None) -> Headline | None:
    """Replace hero1/hero2 with exactly one card from a Scheme (or clear if None)."""
    if slot not in (Headline.HERO1, Headline.HERO2):
        raise ValueError(slot)
    Headline.objects.filter(slot=slot).delete()
    if scheme is None:
        if slot == Headline.HERO1:
            Scheme.objects.filter(featured=True).update(featured=False)
        clear_headlines_cache()
        return None

    href = normalize_href(f"/yojana/{scheme.slug}/")
    remove_href_from_slots(
        href,
        Headline.HERO1,
        Headline.HERO2,
        Headline.SIDE,
        Headline.MAJOR,
        Headline.CENTRAL,
        Headline.STATE,
    )
    row = Headline.objects.create(
        slot=slot,
        position=1,
        visible=True,
        href=href,
        title=scheme.title[:300],
        note=(scheme.summary or "")[:280],
        title_en=(scheme.meta_title_en or "")[:300],
        note_en=(scheme.meta_description_en or "")[:280],
        title_mr=(scheme.meta_title_mr or "")[:300],
        note_mr=(scheme.meta_description_mr or "")[:280],
    )
    if slot == Headline.HERO1:
        Scheme.objects.filter(featured=True).update(featured=False)
        Scheme.objects.filter(pk=scheme.pk).update(featured=True)
    clear_headlines_cache()
    return row


def dedupe_slot_by_href(slot: str) -> int:
    """Keep the lowest-id row per href in a slot; delete the rest."""
    seen: set[str] = set()
    removed = 0
    for row in Headline.objects.filter(slot=slot).order_by("id"):
        key = normalize_href(row.href)
        if not key:
            continue
        if key in seen:
            row.delete()
            removed += 1
        else:
            seen.add(key)
            if row.href != key:
                Headline.objects.filter(pk=row.pk).update(href=key)
    return removed


def cleanup_home_duplicates() -> dict[str, int]:
    """One-shot: one hero each, no hero href in other slots, dedupe side/major."""
    stats = {"hero_extras": 0, "cross": 0, "side_dupes": 0, "major_dupes": 0}
    for slot in (Headline.HERO1, Headline.HERO2):
        rows = list(Headline.objects.filter(slot=slot).order_by("position", "id"))
        if not rows:
            continue
        keep = rows[0]
        extras = rows[1:]
        stats["hero_extras"] += len(extras)
        for row in extras:
            row.delete()
        href = normalize_href(keep.href)
        if keep.href != href:
            Headline.objects.filter(pk=keep.pk).update(href=href)
        stats["cross"] += remove_href_from_slots(
            href,
            Headline.SIDE,
            Headline.MAJOR,
            Headline.CENTRAL,
            Headline.STATE,
            keep_pk=keep.pk,
        )
        other = Headline.HERO2 if slot == Headline.HERO1 else Headline.HERO1
        stats["cross"] += remove_href_from_slots(href, other, keep_pk=keep.pk)

    stats["side_dupes"] = dedupe_slot_by_href(Headline.SIDE)
    stats["major_dupes"] = dedupe_slot_by_href(Headline.MAJOR)
    sync_featured_from_hero1()
    clear_headlines_cache()
    return stats
