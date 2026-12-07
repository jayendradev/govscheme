import json

from django.conf import settings
from django.core.management.base import BaseCommand

from api.models import Scheme

SEO_FIELDS = {
    "": "hi",
    "_en": "en",
    "_mr": "mr",
}
SEO_KEYS = {
    "meta_title": "title",
    "meta_description": "description",
    "primary_keyword": "primaryKeyword",
    "secondary_keywords": "secondaryKeywords",
    "og_title": "ogTitle",
    "og_description": "ogDescription",
}


def seo_values(item: dict) -> dict:
    seo = item.get("seo") or {}
    values = {}
    for suffix, lang in SEO_FIELDS.items():
        copy = seo.get(lang) or {}
        for field, key in SEO_KEYS.items():
            values[f"{field}{suffix}"] = copy.get(key) or ""
    return values


class Command(BaseCommand):
    help = (
        "catalog.json की जो योजनाएँ डेटाबेस में नहीं हैं, उन्हें जोड़ें। "
        "पहले से मौजूद योजना का कोई भरा हुआ खाना नहीं बदलता; सिर्फ़ खाली SEO खाने भरे जाते हैं।"
    )

    def add_arguments(self, parser):
        parser.add_argument("--dry-run", action="store_true", help="कुछ सहेजे बिना सिर्फ़ दिखाएँ।")

    def handle(self, *args, **options):
        dry = options["dry_run"]
        payload = json.loads(settings.CATALOG_PATH.read_text(encoding="utf-8"))
        created, filled = [], []

        for item in payload["schemes"]:
            seo = seo_values(item)
            row = Scheme.objects.filter(slug=item["slug"]).first()

            if row is None:
                created.append(item["slug"])
                if not dry:
                    Scheme.objects.create(
                        slug=item["slug"],
                        title=item["title"],
                        level=item["level"],
                        state_slug=item.get("stateSlug") or "",
                        state_name=item.get("stateName") or "",
                        ministry=item["ministry"],
                        category=item["category"],
                        category_label=item["categoryLabel"],
                        summary=item["summary"],
                        benefits=item["benefits"],
                        eligibility=item["eligibility"],
                        documents=item["documents"],
                        steps=item["steps"],
                        official_name=item["officialName"],
                        official_url=item["officialUrl"],
                        reviewed=item["reviewed"],
                        featured=False,
                        **seo,
                    )
                continue

            changed = [name for name, value in seo.items() if value and not getattr(row, name)]
            if changed:
                filled.append(item["slug"])
                if not dry:
                    for name in changed:
                        setattr(row, name, seo[name])
                    row.save(update_fields=changed)

        tag = "(dry-run) " if dry else ""
        self.stdout.write(self.style.SUCCESS(f"{tag}नई योजनाएँ: {len(created)}, खाली SEO भरी गईं: {len(filled)}"))
        if created:
            self.stdout.write("नई: " + ", ".join(created))
        if filled:
            self.stdout.write("SEO भरी: " + ", ".join(filled))
