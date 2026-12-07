from django.db import models


class SeoFields(models.Model):
    meta_title = models.CharField(
        "मेटा शीर्षक",
        max_length=180,
        blank=True,
        help_text="गूगल परिणाम और ब्राउज़र टैब का शीर्षक। खाली हो तो लेख का शीर्षक। 50–60 अक्षर ठीक रहते हैं।",
    )
    meta_description = models.TextField(
        "मेटा विवरण",
        blank=True,
        help_text="गूगल परिणाम में शीर्षक के नीचे की पंक्ति। खाली हो तो संक्षेप। 150–160 अक्षर ठीक रहते हैं।",
    )
    primary_keyword = models.CharField(
        "मुख्य कीवर्ड",
        max_length=200,
        blank=True,
        help_text="इस पेज का एक मुख्य शब्द। उदाहरण: अटल पेंशन योजना।",
    )
    secondary_keywords = models.TextField(
        "अन्य कीवर्ड",
        blank=True,
        help_text="और शब्द, अल्पविराम से अलग। उदाहरण: पेंशन, APY, वृद्धावस्था पेंशन।",
    )
    og_title = models.CharField(
        "सोशल शीर्षक",
        max_length=180,
        blank=True,
        help_text="व्हाट्सऐप या फ़ेसबुक पर साझा करने का शीर्षक। खाली हो तो मेटा शीर्षक।",
    )
    og_description = models.TextField(
        "सोशल विवरण",
        blank=True,
        help_text="साझा करते समय का विवरण। खाली हो तो मेटा विवरण।",
    )

    meta_title_en = models.CharField("Meta title", max_length=180, blank=True, help_text="English Google title. Blank uses the English article title. About 50–60 characters.")
    meta_description_en = models.TextField("Meta description", blank=True, help_text="English snippet under the title. Blank uses the English summary. About 150–160 characters.")
    primary_keyword_en = models.CharField("Primary keyword", max_length=200, blank=True, help_text="One main English phrase for this page.")
    secondary_keywords_en = models.TextField("Secondary keywords", blank=True, help_text="More English phrases, separated by commas.")
    og_title_en = models.CharField("Social title", max_length=180, blank=True, help_text="Title when the English page is shared. Blank uses the meta title.")
    og_description_en = models.TextField("Social description", blank=True, help_text="Description when the English page is shared. Blank uses the meta description.")

    meta_title_mr = models.CharField("मेटा शीर्षक", max_length=180, blank=True, help_text="मराठी शोधाचा शीर्षक. रिकामे असेल तर लेखाचे मराठी शीर्षक.")
    meta_description_mr = models.TextField("मेटा वर्णन", blank=True, help_text="शोधात शीर्षकाखालील ओळ. रिकामे असेल तर मराठी संक्षेप.")
    primary_keyword_mr = models.CharField("मुख्य कीवर्ड", max_length=200, blank=True, help_text="या पानासाठी एक मुख्य मराठी शब्द.")
    secondary_keywords_mr = models.TextField("इतर कीवर्ड", blank=True, help_text="अधिक शब्द, स्वल्पविरामाने वेगळे.")
    og_title_mr = models.CharField("सोशल शीर्षक", max_length=180, blank=True, help_text="शेअर करताना शीर्षक. रिकामे असेल तर मेटा शीर्षक.")
    og_description_mr = models.TextField("सोशल वर्णन", blank=True, help_text="शेअर करताना वर्णन. रिकामे असेल तर मेटा वर्णन.")

    seo_index = models.BooleanField(
        "खोज में दिखाएँ",
        default=True,
        help_text="बंद करें तो हिन्दी, अंग्रेज़ी और मराठी तीनों पते खोज इंजन में noindex हो जाएँगे।",
    )

    class Meta:
        abstract = True


class Scheme(SeoFields, models.Model):
    slug = models.SlugField(max_length=80, unique=True)
    title = models.CharField("शीर्षक", max_length=300)
    level = models.CharField("स्तर", max_length=20)
    state_slug = models.CharField(max_length=80, blank=True)
    state_name = models.CharField("राज्य", max_length=80, blank=True)
    ministry = models.CharField("विभाग", max_length=200)
    category = models.CharField(max_length=40)
    category_label = models.CharField("विषय", max_length=80)
    summary = models.TextField("संक्षेप")
    benefits = models.JSONField(default=list)
    eligibility = models.JSONField(default=list)
    documents = models.JSONField(default=list)
    steps = models.JSONField(default=list)
    official_name = models.CharField(max_length=200)
    official_url = models.URLField()
    image = models.FileField("चित्र फ़ाइल", upload_to="schemes/", blank=True, help_text="डिस्क से नई फ़ाइल चुनें।")
    image_url = models.URLField("चित्र URL", blank=True, help_text="या चित्र का पता चिपकाएँ। फ़ाइल चुनी हो तो वही दिखेगी।")
    reviewed = models.DateField()
    featured = models.BooleanField(
        "हीरो कार्ड",
        default=False,
        help_text="होम के बड़े कार्ड पर यही योजना दिखे। एक समय एक योजना पर ही टिक रखें।",
    )

    class Meta:
        verbose_name = "योजना"
        verbose_name_plural = "योजनाएँ"
        ordering = ["level", "title"]

    def __str__(self):
        return self.title


class Exam(SeoFields, models.Model):
    slug = models.SlugField(max_length=80, unique=True)
    title = models.CharField("शीर्षक", max_length=300)
    body = models.CharField("आयोजक", max_length=200)
    category = models.CharField(max_length=40)
    category_label = models.CharField("श्रेणी", max_length=80)
    summary = models.TextField("संक्षेप")
    education = models.TextField("शैक्षणिक योग्यता")
    eligibility = models.JSONField(default=list)
    pattern = models.JSONField(default=list)
    official_name = models.CharField(max_length=200)
    official_url = models.URLField()
    image = models.FileField("चित्र फ़ाइल", upload_to="exams/", blank=True, help_text="डिस्क से नई फ़ाइल चुनें।")
    image_url = models.URLField("चित्र URL", blank=True, help_text="या चित्र का पता चिपकाएँ। फ़ाइल चुनी हो तो वही दिखेगी।")
    reviewed = models.DateField()
    featured = models.BooleanField(default=False)

    class Meta:
        verbose_name = "परीक्षा"
        verbose_name_plural = "परीक्षाएँ"
        ordering = ["title"]

    def __str__(self):
        return self.title


class Headline(models.Model):
    SIDE = "side"
    HERO1 = "hero1"
    HERO2 = "hero2"
    MAJOR = "major"
    CENTRAL = "central"
    STATE = "state"
    SLOT_CHOICES = [
        (HERO1, "1. हीरो कार्ड 1 (सबसे ऊपर का बड़ा कार्ड)"),
        (HERO2, "2. हीरो कार्ड 2 (हीरो के ठीक नीचे)"),
        (SIDE, "3. सुर्खियों में (दाईं तरफ़ पहला डिब्बा)"),
        (MAJOR, "4. हाल की बड़ी योजनाएँ (दाईं तरफ़ दूसरा डिब्बा)"),
        (CENTRAL, "5. केंद्रीय योजनाएँ (नीचे का कार्ड ग्रिड)"),
        (STATE, "6. राज्य योजनाएँ (नीचे का कार्ड ग्रिड)"),
    ]

    title = models.CharField("शीर्षक", max_length=300)
    note = models.TextField(
        "एक पंक्ति",
        blank=True,
        help_text="सुर्खियों में और बड़ी योजनाएँ में शीर्षक के नीचे की पंक्ति। हीरो, केंद्रीय और राज्य कार्ड योजना से अपने आप भरते हैं, यहाँ खाली छोड़ सकते हैं।",
    )
    href = models.CharField(
        "लिंक",
        max_length=300,
        help_text="साइट का पता लिखें, जैसे /yojana/pm-kisan/। बाहर की साइट के लिए पूरा https पता। हीरो, केंद्रीय और राज्य कार्ड के लिए योजना का /yojana/... पता ही चलेगा।",
    )
    title_en = models.CharField("शीर्षक (English)", max_length=300, blank=True)
    note_en = models.TextField("एक पंक्ति (English)", blank=True)
    title_mr = models.CharField("शीर्षक (मराठी)", max_length=300, blank=True)
    note_mr = models.TextField("एक पंक्ति (मराठी)", blank=True)
    position = models.PositiveIntegerField("क्रम", default=0, help_text="छोटा नंबर सूची में ऊपर दिखता है।")
    slot = models.CharField(
        "होम पेज पर कहाँ",
        max_length=12,
        choices=SLOT_CHOICES,
        default=SIDE,
        help_text="होम पेज का कौन सा हिस्सा। हीरो 1 और 2 पर एक समय एक ही कार्ड रहता है। बाकी हिस्सों में जितनी चाहें उतनी पंक्तियाँ जोड़ें; क्रम नंबर से ऊपर-नीचे तय होता है। किसी हिस्से में एक भी पंक्ति न हो तो वह हिस्सा पहले की तरह अपने आप भरता है (सुर्खियों में को छोड़कर)।",
    )
    visible = models.BooleanField("दिखाएँ", default=True)

    class Meta:
        verbose_name = "होम कार्ड"
        verbose_name_plural = "होम पेज के कार्ड"
        ordering = ["position", "id"]

    def __str__(self):
        return self.title
