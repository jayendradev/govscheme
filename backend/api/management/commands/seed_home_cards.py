import json

from django.core.management.base import BaseCommand

from api.models import Headline, Scheme

HIDDEN = {"garib-kalyan-rojgar", "rsby", "janani-suraksha", "pmssy", "national-health-mission"}

# वेबसाइट पर अब तक दिख रही "हाल की बड़ी योजनाएँ" की सात पंक्तियाँ।
MAJOR = json.loads(r'''
[
  {
    "href": "/yojana/pm-viksit-bharat-rozgar/",
    "title": "पीएम विकसित भारत रोजगार योजना",
    "note": "₹99,446 करोड़ के परिव्यय से दो साल में 3.5 करोड़ से अधिक नौकरियों को प्रोत्साहन। नई नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच बनी हो।",
    "title_en": "PM Viksit Bharat Rozgar Yojana",
    "note_en": "An outlay of ₹99,446 crore to incentivise more than 3.5 crore jobs over two years. The job must be created between 1 August 2025 and 31 July 2027.",
    "title_mr": "पीएम विकसित भारत रोजगार योजना",
    "note_mr": "₹99,446 कोटींच्या तरतुदीतून दोन वर्षांत 3.5 कोटींहून अधिक नोकऱ्यांना प्रोत्साहन. नवीन नोकरी 1 ऑगस्ट 2025 ते 31 जुलै 2027 दरम्यान निर्माण झालेली असावी."
  },
  {
    "href": "/yojana/pm-setu/",
    "title": "पीएम-सेतु योजना",
    "note": "पाँच वर्षों में 1,000 सरकारी आईटीआई के उन्नयन के लिए ₹60,000 करोड़। 200 हब और 800 स्पोक। यह नकद सहायता नहीं है।",
    "title_en": "PM-SETU",
    "note_en": "₹60,000 crore over five years to upgrade 1,000 government ITIs: 200 hubs and 800 spokes. This is not a cash transfer.",
    "title_mr": "पीएम-सेतू योजना",
    "note_mr": "पाच वर्षांत 1,000 सरकारी आयटीआयच्या उन्नतीसाठी ₹60,000 कोटी. 200 हब आणि 800 स्पोक. ही रोख मदत नाही."
  },
  {
    "href": "/yojana/pmay-urban/",
    "title": "पीएमएवाई-शहरी 2.0",
    "note": "पाँच साल में 1 करोड़ शहरी परिवारों को मकान बनाने, खरीदने या किराए पर लेने की सहायता।",
    "title_en": "PMAY-Urban 2.0",
    "note_en": "Help for 1 crore urban families to build, buy or rent a house over five years.",
    "title_mr": "पीएमएवाय-शहरी 2.0",
    "note_mr": "पाच वर्षांत 1 कोटी शहरी कुटुंबांना घर बांधण्यासाठी, खरेदीसाठी किंवा भाड्याने घेण्यासाठी मदत."
  },
  {
    "href": "/yojana/pm-surya-ghar/",
    "title": "पीएम सूर्य घर: मुफ्त बिजली योजना",
    "note": "1 करोड़ घरों की छत पर सोलर। योजना का परिव्यय ₹75,021 करोड़ है।",
    "title_en": "PM Surya Ghar: Muft Bijli Yojana",
    "note_en": "Rooftop solar for 1 crore households. The outlay is ₹75,021 crore.",
    "title_mr": "पीएम सूर्य घर: मोफत वीज योजना",
    "note_mr": "1 कोटी घरांच्या छतावर सौर ऊर्जा. योजनेची तरतूद ₹75,021 कोटी आहे."
  },
  {
    "href": "/yojana/tdip/",
    "title": "टीडीआईपी",
    "note": "2026-27 से 2030-31 तक ₹203 करोड़। दूरसंचार मानक, 5G एडवांस्ड और 6G। यह नकद सहायता नहीं है।",
    "title_en": "TDIP",
    "note_en": "₹203 crore from 2026-27 to 2030-31 for telecom standards, 5G Advanced and 6G. This is not a cash transfer.",
    "title_mr": "टीडीआयपी",
    "note_mr": "2026-27 ते 2030-31 पर्यंत ₹203 कोटी. दूरसंचार मानके, 5G Advanced आणि 6G. ही रोख मदत नाही."
  },
  {
    "href": "/yojana/it-hardware-pli/",
    "title": "आईटी हार्डवेयर पीएलआई 2.0 और कंपोनेंट निर्माण",
    "note": "पीएलआई 2.0 का परिव्यय ₹17,000 करोड़ और कंपोनेंट योजना का ₹40,000 करोड़। दोनों का जोड़ ₹57,000 करोड़। यह नकद योजना नहीं है।",
    "title_en": "IT hardware PLI 2.0 and component manufacturing",
    "note_en": "PLI 2.0 has an outlay of ₹17,000 crore and the component scheme ₹40,000 crore. Together that is ₹57,000 crore. This is not a cash scheme.",
    "title_mr": "आयटी हार्डवेअर पीएलआय 2.0 आणि घटक निर्मिती",
    "note_mr": "पीएलआय 2.0 ची तरतूद ₹17,000 कोटी आणि घटक योजनेची ₹40,000 कोटी. दोन्हीची बेरीज ₹57,000 कोटी. ही रोख योजना नाही."
  },
  {
    "href": "/yojana/pm-vishwakarma/",
    "title": "पीएम विश्वकर्मा",
    "note": "पारंपरिक कारीगरों के लिए कौशल प्रशिक्षण, टूलकिट और सहायता।",
    "title_en": "PM Vishwakarma",
    "note_en": "Skill training, a toolkit and support for traditional artisans.",
    "title_mr": "पीएम विश्वकर्मा",
    "note_mr": "पारंपरिक कारागिरांसाठी कौशल्य प्रशिक्षण, टूलकिट आणि मदत."
  }
]
''')


class Command(BaseCommand):
    help = (
        "होम पेज के \"हाल की बड़ी योजनाएँ\", \"केंद्रीय योजनाएँ\" और \"राज्य योजनाएँ\" हिस्सों की मौजूदा पंक्तियाँ "
        "होम पेज के कार्ड में जोड़ें, ताकि वे एडमिन से बदली जा सकें। जिस हिस्से में पहले से पंक्तियाँ हों उसे नहीं छूता।"
    )

    def add_arguments(self, parser):
        parser.add_argument("--dry-run", action="store_true", help="कुछ सहेजे बिना सिर्फ़ दिखाएँ।")
        parser.add_argument("--grid-count", type=int, default=6, help="केंद्रीय और राज्य हिस्से में कितने कार्ड (मूल 6)।")

    def handle(self, *args, **options):
        dry = options["dry_run"]
        count = options["grid_count"]
        report = []

        if Headline.objects.filter(slot=Headline.MAJOR).exists():
            report.append("बड़ी योजनाएँ: पहले से हैं, छोड़ा")
        else:
            for index, row in enumerate(MAJOR, start=1):
                if not dry:
                    Headline.objects.create(slot=Headline.MAJOR, position=index, visible=True, **row)
            report.append(f"बड़ी योजनाएँ: {len(MAJOR)} जोड़ी")

        for slot, level, label in ((Headline.CENTRAL, "central", "केंद्रीय"), (Headline.STATE, "state", "राज्य")):
            if Headline.objects.filter(slot=slot).exists():
                report.append(f"{label} योजनाएँ: पहले से हैं, छोड़ा")
                continue
            schemes = [s for s in Scheme.objects.filter(level=level) if s.slug not in HIDDEN][:count]
            for index, scheme in enumerate(schemes, start=1):
                if not dry:
                    Headline.objects.create(
                        slot=slot,
                        position=index,
                        visible=True,
                        title=scheme.title,
                        href=f"/yojana/{scheme.slug}/",
                    )
            report.append(f"{label} योजनाएँ: {len(schemes)} जोड़ी")

        tag = "(dry-run) " if dry else ""
        self.stdout.write(self.style.SUCCESS(tag + "; ".join(report)))
