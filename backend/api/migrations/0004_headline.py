from django.db import migrations, models


def seed_headlines(apps, schema_editor):
    Headline = apps.get_model("api", "Headline")
    if Headline.objects.exists():
        return
    Headline.objects.bulk_create(
        [
            Headline(
                position=1,
                title="परिसीमन एवं महिला आरक्षण विधेयक, 2026",
                note="1 दिसंबर 2026 को परिसीमन (द्वितीय) विधेयक लोकसभा से 363 पक्ष और 166 विरोध में पारित हुआ। अभी कानून नहीं बना है।",
                href="/yojana/delimitation-women-reservation-amendment-bill-2026/",
                title_en="Delimitation and Women’s Reservation Bills, 2026",
                note_en="The Delimitation (Second) Bill passed the Lok Sabha on 1 December 2026, 363 for and 166 against. It is not law yet.",
                title_mr="परिसीमन आणि महिला आरक्षण विधेयक, 2026",
                note_mr="1 डिसेंबर 2026 रोजी परिसीमन (द्वितीय) विधेयक लोकसभेतून 363 बाजूने आणि 166 विरोधात पारित झाले. अद्याप कायदा नाही.",
            ),
            Headline(
                position=2,
                title="विशेष गहन पुनरीक्षण (SIR)",
                note="आंध्र प्रदेश, हरियाणा, झारखंड, महाराष्ट्र, नागालैंड, तेलंगाना और दिल्ली में अंतिम सूची 22 दिसंबर 2026 की है। नाम मतदाता पोर्टल पर देखें।",
                href="/yojana/vishesh-gahan-punarikshan/",
                title_en="Special Intensive Revision (SIR)",
                note_en="In Andhra Pradesh, Haryana, Jharkhand, Maharashtra, Nagaland, Telangana and Delhi the final roll is dated 22 December 2026. Check your name on the voter portal.",
                title_mr="विशेष सघन पुनरीक्षण (SIR)",
                note_mr="आंध्र प्रदेश, हरियाणा, झारखंड, महाराष्ट्र, नागालँड, तेलंगणा आणि दिल्लीत अंतिम यादी 22 डिसेंबर 2026 ची आहे. नाव मतदार पोर्टलवर पाहा.",
            ),
            Headline(
                position=3,
                title="जनगणना 2027",
                note="गोवा, पंजाब, उत्तर प्रदेश और उत्तराखंड के गैर-बर्फीले इलाकों में घर-घर गणना 1 दिसंबर 2026 से 4 जनवरी 2027 तक है। अन्य राज्यों में स्व-गणना 10 से 24 जनवरी 2027 है।",
                href="/yojana/janganna-2027/",
                title_en="Census 2027",
                note_en="In Goa, Punjab, Uttar Pradesh and the non-snowbound areas of Uttarakhand the house-to-house count runs from 1 December 2026 to 4 January 2027. Elsewhere, self-enumeration is from 10 to 24 January 2027.",
                title_mr="जनगणना 2027",
                note_mr="गोवा, पंजाब, उत्तर प्रदेश आणि उत्तराखंडच्या बिगर-बर्फाच्छादित भागांत घरोघरी गणना 1 डिसेंबर 2026 ते 4 जानेवारी 2027 आहे. इतर राज्यांत स्व-गणना 10 ते 24 जानेवारी 2027 आहे.",
            ),
            Headline(
                position=4,
                title="पीएम-किसान, 24वीं किस्त",
                note="30 अक्टूबर 2026 को ₹2,000 की किस्त जारी हुई। ई-केवाईसी जरूरी है। स्थिति योजना पृष्ठ पर दिए पोर्टल से देखें।",
                href="/yojana/pm-kisan/",
                title_en="PM-KISAN, 24th instalment",
                note_en="The ₹2,000 instalment was released on 30 October 2026. e-KYC is required. Check the status on the portal linked from the scheme page.",
                title_mr="पीएम-किसान, 24 वा हप्ता",
                note_mr="30 ऑक्टोबर 2026 रोजी ₹2,000 चा हप्ता जारी झाला. ई-केवायसी आवश्यक आहे. स्थिती योजनेच्या पृष्ठावरील पोर्टलवर पाहा.",
            ),
        ]
    )


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0003_exam_meta_description_exam_meta_description_en_and_more"),
    ]

    operations = [
        migrations.CreateModel(
            name="Headline",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=300, verbose_name="शीर्षक")),
                ("note", models.TextField(verbose_name="एक पंक्ति")),
                (
                    "href",
                    models.CharField(
                        help_text="साइट का पता लिखें, जैसे /yojana/pm-kisan/। बाहर की साइट के लिए पूरा https पता।",
                        max_length=300,
                        verbose_name="लिंक",
                    ),
                ),
                ("title_en", models.CharField(blank=True, max_length=300, verbose_name="शीर्षक (English)")),
                ("note_en", models.TextField(blank=True, verbose_name="एक पंक्ति (English)")),
                ("title_mr", models.CharField(blank=True, max_length=300, verbose_name="शीर्षक (मराठी)")),
                ("note_mr", models.TextField(blank=True, verbose_name="एक पंक्ति (मराठी)")),
                (
                    "position",
                    models.PositiveIntegerField(
                        default=0,
                        help_text="छोटा नंबर सूची में ऊपर दिखता है।",
                        verbose_name="क्रम",
                    ),
                ),
                ("visible", models.BooleanField(default=True, verbose_name="दिखाएँ")),
            ],
            options={
                "verbose_name": "सुर्खी",
                "verbose_name_plural": "सुर्खियों में",
                "ordering": ["position", "id"],
            },
        ),
        migrations.RunPython(seed_headlines, migrations.RunPython.noop),
    ]
