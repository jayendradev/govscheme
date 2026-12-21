from django.core.management.base import BaseCommand
from django.db.models import F

from api.home_slots import clear_headlines_cache, normalize_href, remove_href_from_slots
from api.models import Headline

# Newest first. Re-run safe: updates existing href or inserts at top.
ROWS = [
    {
        "href": "/yojana/cm-kamal-yojana-pehli-kist-status/",
        "title": "CM कमल: पहली किस्त ₹10,000",
        "note": "22 दिसंबर 2026 को जारी हो सकती है — स्टेटस cmkamal.up.gov.in और SMS से चेक करें।",
        "title_en": "CM Kamal: first ₹10,000",
        "note_en": "May be released on 22 December 2026 — check status on cmkamal.up.gov.in and SMS.",
        "title_mr": "CM कमल: पहिली हप्ता ₹10,000",
        "note_mr": "२२ डिसेंबर २०२६ रोजी येऊ शकतो — स्टेटस cmkamal.up.gov.in आणि SMS वर तपासा.",
    },
    {
        "href": "/yojana/up-free-tablet-yojana-2026/",
        "title": "फ्री टैबलेट 2026",
        "note": "स्वामी विवेकानंद योजना — DigiShakti e-KYC; अलग फॉर्म नहीं, कॉलेज से डेटा।",
        "title_en": "Free Tablet 2026",
        "note_en": "Swami Vivekananda scheme — DigiShakti e-KYC; no separate form, via college.",
        "title_mr": "मोफत टॅब्लेट २०२६",
        "note_mr": "विवेकानंद योजना — DigiShakti e-KYC; वेगळा फॉर्म नाही, महाविद्यालयाद्वारे.",
    },
    {
        "href": "/yojana/up-tablet-scooty-yojana-2026/",
        "title": "टैबलेट + स्कूटी 2026",
        "note": "25 लाख अतिरिक्त टैबलेट; मेधावी छात्राओं को स्कूटी — टॉप 5%, बिना अलग फॉर्म।",
        "title_en": "Tablet + Scooty 2026",
        "note_en": "25 lakh more tablets; scooty for top 5% graduate girls — no separate form.",
        "title_mr": "टॅब्लेट + स्कूटी २०२६",
        "note_mr": "२५ लाख अतिरिक्त टॅब्लेट; टॉप ५% स्नातक विद्यार्थिनींना स्कूटी — वेगळा फॉर्म नाही.",
    },
    {
        "href": "/yojana/up-mukhyamantri-jan-arogya-abhiyan/",
        "title": "जन आरोग्य: ₹5 लाख",
        "note": "आयुष्मान सूची से छूटे पात्र परिवार — सालाना ₹5 लाख तक कैशलेस इलाज।",
        "title_en": "Jan Arogya: ₹5 lakh",
        "note_en": "Eligible families missed from Ayushman — up to ₹5 lakh cashless care a year.",
        "title_mr": "जन आरोग्य: ₹5 लाख",
        "note_mr": "आयुष्मान यादीतून सुटलेली पात्र कुटुंबे — वर्षाला ₹5 लाख कॅशलेस इलाज.",
    },
    {
        "href": "/yojana/up-school-dbt-1200/",
        "title": "स्कूल DBT: ₹1,200",
        "note": "कक्षा 1–8 — यूनिफॉर्म, जूते, बैग, स्टेशनरी; अभिभावक खाते में DBT।",
        "title_en": "School DBT: ₹1,200",
        "note_en": "Classes 1–8 — uniform, shoes, bag, stationery; DBT to parent account.",
        "title_mr": "शाळा DBT: ₹1,200",
        "note_mr": "इयत्ता १–८ — युनिफॉर्म, बुटं, बॅग, स्टेशनरी; पालक खात्यात DBT.",
    },
    {
        "href": "/yojana/up-mukhyamantri-abhyudaya-yojana/",
        "title": "अभ्युदय: मुफ्त कोचिंग",
        "note": "UPSC से NEET तक मुफ्त कोचिंग — 157 केंद्र; पंजीकरण abhyudayup.in पर।",
        "title_en": "Abhyudaya: free coaching",
        "note_en": "Free coaching from UPSC to NEET — 157 centres; register at abhyudayup.in.",
        "title_mr": "अभ्युदय: मोफत कोचिंग",
        "note_mr": "UPSC ते NEET मोफत कोचिंग — 157 केंद्रे; abhyudayup.in वर नोंदणी.",
    },
    {
        "href": "/yojana/up-mukhyamantri-yuva-swarojgar-yojana/",
        "title": "युवा स्वरोजगार: ₹25 लाख",
        "note": "यूपी युवाओं के लिए उद्योग ₹25 लाख / सेवा ₹10 लाख — 25% मार्जिन मनी (नकद अनुदान नहीं)।",
        "title_en": "Yuva Swarojgar: ₹25 lakh",
        "note_en": "UP youth — industry ₹25 lakh / services ₹10 lakh; 25% margin money (not a cash grant).",
        "title_mr": "युवा स्वरोजगार: ₹25 लाख",
        "note_mr": "UP युवा — उद्योग ₹25 लाख / सेवा ₹10 लाख; 25% मार्जिन मनी (रोख अनुदान नाही).",
    },
    {
        "href": "/yojana/up-cm-yuva/",
        "title": "CM-YUVA: ₹5 लाख लोन",
        "note": "यूपी युवा उद्यमी — 4 वर्ष 100% ब्याज सब्सिडी; विस्तार चरण और 10% मार्जिन मनी।",
        "title_en": "CM-YUVA: ₹5 lakh loan",
        "note_en": "UP youth entrepreneurs — 4 years 100% interest subsidy; expansion stage and 10% margin money.",
        "title_mr": "CM-YUVA: ₹5 लाख कर्ज",
        "note_mr": "UP युवा उद्यमी — 4 वर्ष 100% ब्याज सब्सिडी; विस्तार व 10% मार्जिन मनी.",
    },
    {
        "href": "/yojana/cm-kamal-yojana-yogi-up-women-10000/",
        "title": "CM कमल: ₹20,000 + लोन",
        "note": "दो किस्तों में ₹20,000; पहली ₹10,000 (~3 करोड़); आवेदन 14–15 व 21–22 दिसंबर।",
        "title_en": "CM Kamal: ₹20,000 + loan",
        "note_en": "₹20,000 in two instalments; first ₹10,000 (~3 crore); apply 14–15 & 21–22 Dec.",
        "title_mr": "CM कमल: ₹20,000 + कर्ज",
        "note_mr": "दोन हप्त्यांत ₹20,000; पहिली ₹10,000 (~३ कोटी); अर्ज १४–१५ व २१–२२ डिसेंबर.",
    },
    {
        "href": "/yojana/supreme-court-ews-reservation-10-percent-general-category/",
        "title": "SC: EWS 10% स्पष्टीकरण",
        "note": "10% EWS 50% अनारक्षित से — SC/ST/OBC को अतिरिक्त EWS लाभ नहीं।",
        "title_en": "SC clarifies EWS 10%",
        "note_en": "10% EWS from the 50% unreserved pool — no extra EWS for SC/ST/OBC.",
        "title_mr": "SC: EWS 10% स्पष्टीकरण",
        "note_mr": "10% EWS 50% अनारक्षितमधून — SC/ST/OBC ला अतिरिक्त EWS लाभ नाही.",
    },
    {
        "href": "/yojana/umang-app-kaise-use-kare/",
        "title": "UMANG App गाइड",
        "note": "एक ऐप में EPFO, पेंशन, बिल और कई सरकारी सेवाएँ — इस्तेमाल कैसे करें।",
        "title_en": "UMANG App guide",
        "note_en": "EPFO, pension, bills and many government services in one app — how to use it.",
        "title_mr": "UMANG App मार्गदर्शक",
        "note_mr": "एक अॅपमध्ये EPFO, पेन्शन, बिल आणि अनेक सरकारी सेवा — कसे वापरायचे.",
    },
    {
        "href": "/yojana/digilocker-kaise-use-kare/",
        "title": "DigiLocker गाइड",
        "note": "ड्राइविंग लाइसेंस, RC, मार्कशीट — मोबाइल में सरकारी दस्तावेज कैसे रखें।",
        "title_en": "DigiLocker guide",
        "note_en": "Driving licence, RC, marksheets — keep government documents on your phone.",
        "title_mr": "DigiLocker मार्गदर्शक",
        "note_mr": "ड्रायव्हिंग लायसन्स, RC, मार्कशीट — मोबाइलमध्ये सरकारी कागदपत्र कसे ठेवायचे.",
    },
    {
        "href": "/yojana/digital-life-certificate-jeevan-pramaan/",
        "title": "Jeevan Pramaan DLC",
        "note": "घर बैठे फेस ऑथेंटिकेशन से डिजिटल जीवन प्रमाण पत्र — प्रक्रिया और स्टेटस चेक।",
        "title_en": "Jeevan Pramaan DLC",
        "note_en": "Submit a Digital Life Certificate from home with face auth — steps and status check.",
        "title_mr": "Jeevan Pramaan DLC",
        "note_mr": "घरून फेस ऑथेंटिकेशनने डिजिटल जीवन प्रमाणपत्र — प्रक्रिया आणि स्टेटस तपासणी.",
    },
    {
        "href": "/yojana/india-semiconductor-mission-2/",
        "title": "Semiconductor Mission 2.0",
        "note": "₹1,27,500 करोड़ — चिप फैब्स, डिजाइन और ATMP का अगला चरण।",
        "title_en": "Semiconductor Mission 2.0",
        "note_en": "₹1,27,500 crore — the next phase for chip fabs, design and ATMP.",
        "title_mr": "Semiconductor Mission 2.0",
        "note_mr": "₹1,27,500 कोटी — चिप फॅब्स, डिझाइन आणि ATMP चा पुढचा टप्पा.",
    },
    {
        "href": "/yojana/energy-storage-scheme-india/",
        "title": "Energy Storage 2026",
        "note": "₹14,500 करोड़ VGF — 92 GWh बैटरी और पंप स्टोरेज का लक्ष्य।",
        "title_en": "Energy Storage 2026",
        "note_en": "₹14,500 crore VGF — a 92 GWh battery and pumped-storage target.",
        "title_mr": "Energy Storage 2026",
        "note_mr": "₹14,500 कोटी VGF — 92 GWh बॅटरी आणि पंप स्टोरेज उद्दिष्ट.",
    },
    {
        "href": "/yojana/pm-gati-shakti-infrastructure-india/",
        "title": "PM Gati Shakti 2026",
        "note": "सड़क, रेल, बंदरगाह और लॉजिस्टिक्स — एकीकृत इंफ्रास्ट्रक्चर योजना की प्रगति।",
        "title_en": "PM Gati Shakti 2026",
        "note_en": "Roads, rail, ports and logistics — progress on integrated infrastructure planning.",
        "title_mr": "PM Gati Shakti 2026",
        "note_mr": "रस्ते, रेल्वे, बंदर आणि लॉजिस्टिक्स — एकात्मिक पायाभूत सुविधा नियोजनाची प्रगती.",
    },
    {
        "href": "/yojana/digital-india-2047-digital-governance/",
        "title": "Digital India 2047",
        "note": "UPI, Aadhaar, DigiLocker और CSC — डिजिटल गवर्नेंस की दिशा और चुनौतियाँ।",
        "title_en": "Digital India 2047",
        "note_en": "UPI, Aadhaar, DigiLocker and CSC — the path and the gaps in digital governance.",
        "title_mr": "Digital India 2047",
        "note_mr": "UPI, Aadhaar, DigiLocker आणि CSC — डिजिटल गव्हर्नन्सची दिशा आणि आव्हाने.",
    },
]


class Command(BaseCommand):
    help = "होम सुर्खियों में नई योजना पंक्तियाँ जोड़ें या अपडेट करें। मौजूदा दूसरी सुर्खियाँ मिटाता नहीं।"

    def add_arguments(self, parser):
        parser.add_argument("--dry-run", action="store_true")

    def handle(self, *args, **options):
        dry = options["dry_run"]
        created = updated = skipped = 0
        hero_hrefs = {
            normalize_href(h)
            for h in Headline.objects.filter(slot__in=(Headline.HERO1, Headline.HERO2)).values_list("href", flat=True)
        }
        for index, row in enumerate(ROWS, start=1):
            href = normalize_href(row["href"])
            row = {**row, "href": href}
            if href in hero_hrefs:
                skipped += 1
                if not dry:
                    remove_href_from_slots(href, Headline.SIDE)
                continue
            existing = Headline.objects.filter(href=href, slot=Headline.SIDE).first()
            if existing:
                updated += 1
                if not dry:
                    for key, value in row.items():
                        setattr(existing, key, value)
                    existing.slot = Headline.SIDE
                    existing.visible = True
                    existing.position = index
                    existing.save()
                continue
            created += 1
            if not dry:
                Headline.objects.filter(slot=Headline.SIDE).update(position=F("position") + 1)
                Headline.objects.create(slot=Headline.SIDE, position=1, visible=True, **row)
        if not dry:
            keep_hrefs = [normalize_href(r["href"]) for r in ROWS if normalize_href(r["href"]) not in hero_hrefs]
            for index, href in enumerate(keep_hrefs, start=1):
                Headline.objects.filter(href=href, slot=Headline.SIDE).update(position=index)
            others = list(
                Headline.objects.filter(slot=Headline.SIDE)
                .exclude(href__in=keep_hrefs)
                .order_by("position", "id")
            )
            for offset, item in enumerate(others, start=len(keep_hrefs) + 1):
                Headline.objects.filter(pk=item.pk).update(position=offset)
            clear_headlines_cache()

        tag = "(dry-run) " if dry else ""
        self.stdout.write(
            self.style.SUCCESS(f"{tag}नई: {created}, अपडेट: {updated}, हीरो पर होने से छोड़ा: {skipped}")
        )
