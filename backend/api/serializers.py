from rest_framework import serializers

from .models import Exam, Headline, Scheme


class SchemeSerializer(serializers.ModelSerializer):
    stateSlug = serializers.CharField(source="state_slug")
    stateName = serializers.CharField(source="state_name")
    categoryLabel = serializers.CharField(source="category_label")
    officialName = serializers.CharField(source="official_name")
    officialUrl = serializers.URLField(source="official_url")
    image = serializers.SerializerMethodField()
    seo = serializers.SerializerMethodField()

    class Meta:
        model = Scheme
        fields = [
            "slug",
            "title",
            "level",
            "stateSlug",
            "stateName",
            "ministry",
            "category",
            "categoryLabel",
            "summary",
            "benefits",
            "eligibility",
            "documents",
            "steps",
            "officialName",
            "officialUrl",
            "image",
            "reviewed",
            "featured",
            "seo",
        ]


class SchemeListSerializer(SchemeSerializer):
    """Homepage/catalog merge only needs listing fields — skip heavy JSON arrays."""

    class Meta(SchemeSerializer.Meta):
        fields = [
            "slug",
            "title",
            "level",
            "stateSlug",
            "stateName",
            "ministry",
            "category",
            "categoryLabel",
            "summary",
            "officialName",
            "officialUrl",
            "image",
            "reviewed",
            "featured",
            "seo",
        ]

    def get_image(self, obj: Scheme) -> str:
        return picture_url(obj)

    def get_seo(self, obj: Scheme) -> dict:
        return seo_payload(obj)


class HeadlineSerializer(serializers.ModelSerializer):
    titleEn = serializers.CharField(source="title_en")
    noteEn = serializers.CharField(source="note_en")
    titleMr = serializers.CharField(source="title_mr")
    noteMr = serializers.CharField(source="note_mr")

    class Meta:
        model = Headline
        fields = ["title", "note", "href", "titleEn", "noteEn", "titleMr", "noteMr", "position", "slot"]


class ExamSerializer(serializers.ModelSerializer):
    categoryLabel = serializers.CharField(source="category_label")
    officialName = serializers.CharField(source="official_name")
    officialUrl = serializers.URLField(source="official_url")
    image = serializers.SerializerMethodField()
    seo = serializers.SerializerMethodField()

    class Meta:
        model = Exam
        fields = [
            "slug",
            "title",
            "body",
            "category",
            "categoryLabel",
            "summary",
            "education",
            "eligibility",
            "pattern",
            "officialName",
            "officialUrl",
            "image",
            "reviewed",
            "featured",
            "seo",
        ]

    def get_image(self, obj: Exam) -> str:
        return picture_url(obj)

    def get_seo(self, obj: Exam) -> dict:
        return seo_payload(obj)


def picture_url(obj: Scheme | Exam) -> str:
    if obj.image:
        return obj.image.url
    return obj.image_url or ""


def seo_payload(obj: Scheme | Exam) -> dict:
    def pack(suffix: str) -> dict:
        return {
            "title": getattr(obj, f"meta_title{suffix}") or "",
            "description": getattr(obj, f"meta_description{suffix}") or "",
            "primaryKeyword": getattr(obj, f"primary_keyword{suffix}") or "",
            "secondaryKeywords": getattr(obj, f"secondary_keywords{suffix}") or "",
            "ogTitle": getattr(obj, f"og_title{suffix}") or "",
            "ogDescription": getattr(obj, f"og_description{suffix}") or "",
        }

    return {"index": obj.seo_index, "hi": pack(""), "en": pack("_en"), "mr": pack("_mr")}
