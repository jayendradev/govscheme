import json

from django.conf import settings
from django.core.management.base import BaseCommand

from api.models import Exam, Scheme


class Command(BaseCommand):
    help = "frontend/src/data/catalog.json से योजनाएँ और परीक्षाएँ भरें।"

    def handle(self, *args, **options):
        payload = json.loads(settings.CATALOG_PATH.read_text(encoding="utf-8"))
        scheme_count = 0
        for item in payload["schemes"]:
            Scheme.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "title": item["title"],
                    "level": item["level"],
                    "state_slug": item.get("stateSlug") or "",
                    "state_name": item.get("stateName") or "",
                    "ministry": item["ministry"],
                    "category": item["category"],
                    "category_label": item["categoryLabel"],
                    "summary": item["summary"],
                    "benefits": item["benefits"],
                    "eligibility": item["eligibility"],
                    "documents": item["documents"],
                    "steps": item["steps"],
                    "official_name": item["officialName"],
                    "official_url": item["officialUrl"],
                    "reviewed": item["reviewed"],
                    "featured": item.get("featured", False),
                },
            )
            scheme_count += 1

        exam_count = 0
        for item in payload.get("exams", []):
            Exam.objects.update_or_create(
                slug=item["slug"],
                defaults={
                    "title": item["title"],
                    "body": item["body"],
                    "category": item["category"],
                    "category_label": item["categoryLabel"],
                    "summary": item["summary"],
                    "education": item["education"],
                    "eligibility": item["eligibility"],
                    "pattern": item["pattern"],
                    "official_name": item["officialName"],
                    "official_url": item["officialUrl"],
                    "reviewed": item["reviewed"],
                    "featured": item.get("featured", False),
                },
            )
            exam_count += 1

        self.stdout.write(self.style.SUCCESS(f"{scheme_count} योजनाएँ, {exam_count} परीक्षाएँ।"))
