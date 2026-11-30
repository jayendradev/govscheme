import type { LocalePack } from "@/lib/i18n-pack";

const en: LocalePack = {
  categories: {
    krishi: "Agriculture",
    swasthya: "Health",
    aawas: "Housing",
    mahila: "Women and children",
    shiksha: "Education",
    rozgar: "Employment",
    suraksha: "Social security",
    urja: "Energy",
    vitt: "Finance",
  },
  examCategories: {
    upsc: "Union public service",
    ssc: "Staff selection",
    bank: "Banking",
    rail: "Railways",
    shikshak: "Teacher eligibility",
    rajya: "State public service",
    pravesh: "Entrance exams",
  },
  states: {
    "andhra-pradesh": "Andhra Pradesh",
    "arunachal-pradesh": "Arunachal Pradesh",
    assam: "Assam",
    bihar: "Bihar",
    chhattisgarh: "Chhattisgarh",
    goa: "Goa",
    gujarat: "Gujarat",
    haryana: "Haryana",
    "himachal-pradesh": "Himachal Pradesh",
    jharkhand: "Jharkhand",
    karnataka: "Karnataka",
    kerala: "Kerala",
    "madhya-pradesh": "Madhya Pradesh",
    maharashtra: "Maharashtra",
    manipur: "Manipur",
    meghalaya: "Meghalaya",
    mizoram: "Mizoram",
    nagaland: "Nagaland",
    odisha: "Odisha",
    punjab: "Punjab",
    rajasthan: "Rajasthan",
    sikkim: "Sikkim",
    "tamil-nadu": "Tamil Nadu",
    telangana: "Telangana",
    tripura: "Tripura",
    "uttar-pradesh": "Uttar Pradesh",
    uttarakhand: "Uttarakhand",
    "west-bengal": "West Bengal",
    delhi: "Delhi",
    "jammu-kashmir": "Jammu and Kashmir",
    ladakh: "Ladakh",
    chandigarh: "Chandigarh",
    puducherry: "Puducherry",
    "andaman-nicobar": "Andaman and Nicobar",
    "dadra-nagar-haveli": "Dadra and Nagar Haveli and Daman and Diu",
    lakshadweep: "Lakshadweep",
  },
  schemes: {
    "pm-kisan": {
      title: "Pradhan Mantri Kisan Samman Nidhi",
      ministry: "Ministry of Agriculture and Farmers Welfare",
      summary:
        "Eligible landholding farmer families receive ₹6,000 a year as income support. The amount goes to the bank account in three equal instalments.",
      benefits: [
        "₹6,000 a year, in three instalments of ₹2,000.",
        "Payment is made by direct benefit transfer to an Aadhaar-linked bank account.",
        "Instalment status can be seen on pmkisan.gov.in.",
      ],
      eligibility: [
        "Eligible landholding farmer families in the country.",
        "Income-tax payers, holders of constitutional posts and institutional landholders are generally excluded.",
        "The state government verifies a family’s eligibility. The final list on the official portal is the one that counts.",
      ],
      documents: ["Aadhaar", "Land record", "A bank account that is linked to Aadhaar and active for DBT", "Mobile number"],
      steps: [
        "Open new farmer registration on pmkisan.gov.in, or go to a nearby Common Service Centre.",
        "Enter Aadhaar, land and bank details as they appear in the records.",
        "After state verification, check the instalment status on the portal.",
        "A problem with e-KYC or the bank account can stop an instalment. See the reason on the portal and correct it.",
      ],
      officialName: "PM-KISAN",
    },
    "ayushman-bharat": {
      title: "Ayushman Bharat — Pradhan Mantri Jan Arogya Yojana",
      ministry: "Ministry of Health and Family Welfare",
      summary:
        "Eligible families get health cover of up to ₹5 lakh a year for hospital admission. Treatment at empanelled hospitals can be cashless.",
      benefits: [
        "Cover of up to ₹5 lakh per family per year, for secondary and tertiary admission.",
        "Empanelled government and private hospitals.",
        "Check eligibility on pmjay.gov.in by looking up the family.",
      ],
      eligibility: [
        "Cover goes only to families that are on the scheme list.",
        "In some states a local health scheme is linked with this cover.",
        "Not being on the list does not turn into cover by filling an application. Check eligibility first.",
      ],
      documents: ["Aadhaar or an identity the scheme accepts", "Mobile number", "The result of the family eligibility check"],
      steps: [
        "Check the family’s eligibility on pmjay.gov.in or the Ayushman app.",
        "If eligible, ask about the card status at a nearby Ayushman centre or an empanelled hospital.",
        "Before admission, see on the portal whether the hospital is empanelled.",
      ],
      officialName: "PM-JAY",
    },
    "pmay-gramin": {
      title: "Pradhan Mantri Awas Yojana — Gramin",
      ministry: "Ministry of Rural Development",
      summary:
        "Eligible homeless families, or families with a kutcha house in a rural area, receive help to build a pucca house. The beneficiary’s name has to be on the list.",
      benefits: [
        "A fixed assistance amount for building a pucca house.",
        "The amount is paid in instalments, as construction progresses.",
        "Name and status can be seen on pmayg.nic.in.",
      ],
      eligibility: [
        "A rural family that is on the scheme’s permanent wait list or a later list.",
        "A family that already has a pucca house is generally not eligible.",
        "The list is prepared through the gram sabha and the district administration.",
      ],
      documents: ["Aadhaar", "Village and family identity", "A bank or post-office account", "A job card, if one already exists"],
      steps: [
        "Look up your name under beneficiary search on pmayg.nic.in.",
        "If the name is missing, ask the gram panchayat or the block development office about the listing process.",
        "After the name is listed, assistance reaches the account in instalments. Read the construction conditions on the portal.",
      ],
      officialName: "PMAY-G",
    },
    "pmay-urban": {
      title: "Pradhan Mantri Awas Yojana — Urban",
      ministry: "Ministry of Housing and Urban Affairs",
      summary:
        "A central housing scheme for eligible families living in a city. The kind of benefit and the amount depend on that phase’s notification.",
      benefits: [
        "Housing-related assistance for an eligible urban family.",
        "The state and the urban local body verify the beneficiary.",
        "Read the conditions of the current phase on the official portal.",
      ],
      eligibility: [
        "An urban family whose income category and housing situation match the notification.",
        "A family that has already taken the benefit may not be eligible again.",
        "An application is valid only while the window on the portal is open.",
      ],
      documents: ["Aadhaar", "Proof of income and residence", "Bank account", "Family details"],
      steps: [
        "See the current scheme phase and application status on pmay-urban.gov.in.",
        "Fill the form through the city’s municipal body or a centre named on the portal.",
        "After approval, track the amount or the house status on the portal.",
      ],
      officialName: "PMAY-Urban",
    },
    ujjwala: {
      title: "Pradhan Mantri Ujjwala Yojana",
      ministry: "Ministry of Petroleum and Natural Gas",
      summary:
        "An LPG connection in the name of a woman from an eligible family. The aim is to replace a smoky stove with LPG.",
      benefits: [
        "An LPG connection in the name of an eligible woman beneficiary.",
        "Assistance linked to the connection follows that phase’s guidelines.",
        "Status can be checked on pmuy.gov.in.",
      ],
      eligibility: [
        "An adult woman applicant, from a family that does not already have an LPG connection.",
        "Poverty or deprivation conditions are written in the current guidelines.",
        "A family generally receives one connection.",
      ],
      documents: ["Aadhaar", "Proof of address", "A Jan Dhan or other bank account", "A ration card or family identity, if asked for"],
      steps: [
        "Go to a nearby LPG distributor, or read the process on pmuy.gov.in.",
        "Complete KYC. The name must be the woman applicant’s.",
        "After the connection, see the current subsidy or refill arrangement on the oil company’s site.",
      ],
      officialName: "PMUY",
    },
    mgnrega: {
      title: "MGNREGA — rural employment guarantee",
      ministry: "Ministry of Rural Development",
      summary:
        "A rural household has a legal right to ask for at least 100 days of unskilled wage work in a financial year. If work is not given, an unemployment allowance can arise.",
      benefits: [
        "Unskilled manual work for adult members of the household.",
        "Wages at the rate notified by the state, paid straight into the account.",
        "The work record sits on the job card and the NREGA portal.",
      ],
      eligibility: [
        "A household in a rural area.",
        "The member asking for work must be an adult and a local resident.",
        "The gram panchayat issues the job card.",
      ],
      documents: ["Aadhaar", "Local verification of residence", "A bank or post-office account", "A family photograph, if the panchayat asks"],
      steps: [
        "Apply for a job card at the gram panchayat.",
        "Register a demand for work in writing.",
        "See the muster roll and wage status on nrega.nic.in.",
      ],
      officialName: "MGNREGA",
    },
    "jan-dhan": {
      title: "Pradhan Mantri Jan Dhan Yojana",
      ministry: "Ministry of Finance",
      summary:
        "A basic savings account for a person who does not have a bank account. Money from government schemes can come straight into the account.",
      benefits: [
        "A basic account that can be opened with a zero balance.",
        "A RuPay debit card.",
        "Accident insurance and an overdraft linked to the account, subject to conditions. See the current limit in the bank’s information.",
      ],
      eligibility: [
        "An Indian citizen who does not already have an account under this scheme.",
        "A person generally opens one Jan Dhan account.",
        "The bank branch states the separate conditions for a minor’s account.",
      ],
      documents: ["Aadhaar", "If there is no Aadhaar, an identity and address the bank accepts"],
      steps: [
        "Go to any bank branch or a banking correspondent.",
        "Open the account with Aadhaar and add a mobile number.",
        "To receive scheme money, keep the account linked to Aadhaar and DBT active.",
      ],
      officialName: "PMJDY",
    },
    "atal-pension": {
      title: "Atal Pension Yojana",
      ministry: "Ministry of Finance",
      summary:
        "A pension scheme for people working in the unorganised sector. Someone who joins between the ages of 18 and 40 receives the chosen pension after the age of 60.",
      benefits: [
        "A monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000, after the age of 60.",
        "The contribution depends on age and the pension chosen.",
        "On the subscriber’s death, the pension can continue for the spouse. The detail is in the scheme document.",
      ],
      eligibility: [
        "Age 18 to 40 years.",
        "A bank or post-office account.",
        "Income-tax payers generally do not join this scheme. Read the current rule on the Jansuraksha portal.",
      ],
      documents: ["Aadhaar", "Bank account", "Mobile number"],
      steps: [
        "Ask for the Atal Pension Yojana form at your bank branch.",
        "Choose the pension amount. The contribution will be deducted from the account automatically.",
        "See the rules and the contribution table on jansuraksha.gov.in.",
      ],
      officialName: "Atal Pension Yojana",
    },
    "pm-surya-ghar": {
      title: "PM Surya Ghar — free electricity scheme",
      ministry: "Ministry of New and Renewable Energy",
      summary:
        "Central assistance for putting solar panels on a house roof. Reducing the electricity bill, and selling extra power, is tied to the state’s electricity department.",
      benefits: [
        "A subsidy for a rooftop solar system, according to capacity.",
        "The application and the choice of vendor happen on the national portal.",
        "The current subsidy slab is the rate published on the portal. The amount there is final.",
      ],
      eligibility: [
        "An Indian citizen who can install the system on the roof of their own house.",
        "The home electricity connection must be active.",
        "The portal sets the conditions for one house.",
      ],
      documents: ["Electricity bill", "Aadhaar", "Bank account", "Proof of roof ownership or permission, if asked for"],
      steps: [
        "Register on pmsuryaghar.gov.in.",
        "Choose a vendor listed on the portal. Do not pay an advance to an outside agent.",
        "After installation and inspection, the subsidy comes into the account. See the status on the portal.",
      ],
      officialName: "PM Surya Ghar",
    },
    "jal-jeevan": {
      title: "Jal Jeevan Mission",
      ministry: "Ministry of Jal Shakti",
      summary:
        "A mission to bring drinking water by tap to rural homes. The connection is given through the gram panchayat and the water department’s plan. An individual form can differ from place to place.",
      benefits: [
        "A working household tap connection for an eligible rural home.",
        "Water quality is tested at the village and laboratory level.",
        "The status of your village can be seen on the Jal Jeevan Mission portal.",
      ],
      eligibility: [
        "A home in a rural settlement that does not yet have a household tap connection.",
        "Priority and order are set by the village action plan.",
        "Cities have separate water schemes.",
      ],
      documents: ["Family and address identity", "The form asked for by the gram panchayat"],
      steps: [
        "See your village’s progress on jaljeevanmission.gov.in.",
        "For a connection, ask the gram panchayat or the rural water supply department about the local application process.",
        "If water does not come after the connection, register a complaint at that same office. Match any demand for payment on an app with the portal.",
      ],
      officialName: "Jal Jeevan Mission",
    },
    "pm-vishwakarma": {
      title: "PM Vishwakarma",
      ministry: "Ministry of Micro, Small and Medium Enterprises",
      summary:
        "A scheme of skill training, a toolkit and concessional credit for traditional artisans and craftspeople. The trade has to be on the scheme list.",
      benefits: [
        "Basic skill training and a certificate.",
        "Assistance for a toolkit.",
        "A loan at a concessional interest rate, in stages. See the current amount and interest rate on the portal.",
      ],
      eligibility: [
        "An artisan working in a traditional trade included in the scheme.",
        "Active work at the time of registration.",
        "Generally one beneficiary from a family.",
      ],
      documents: ["Aadhaar", "Bank account", "Mobile number", "Local verification of the work"],
      steps: [
        "See on pmvishwakarma.gov.in whether your trade is on the list.",
        "Register through a Common Service Centre. The gram or urban body verifies it.",
        "Move ahead only after the training and loan stage opens on the portal.",
      ],
      officialName: "PM Vishwakarma",
    },
    "e-shram": {
      title: "e-Shram portal",
      ministry: "Ministry of Labour and Employment",
      summary:
        "A national database of unorganised workers. Registration gives a 12-digit Universal Account Number, so a worker can keep their details in one place.",
      benefits: [
        "Free registration and an e-Shram card.",
        "Any accident-insurance arrangement follows the portal’s current scheme.",
        "The card does not by itself open a monthly pension. Benefits that are open are written on the portal.",
      ],
      eligibility: [
        "An unorganised worker aged 16 to 59.",
        "A regular member of EPFO or ESIC generally stays outside this registration.",
        "A mobile number linked to Aadhaar is required.",
      ],
      documents: ["Aadhaar", "Bank account", "A mobile number linked to Aadhaar"],
      steps: [
        "Register yourself on eshram.gov.in, or go to a Common Service Centre. A centre should not charge more than the lawful fee.",
        "Fill the occupation and income details correctly.",
        "Download and keep the UAN and the card.",
      ],
      officialName: "e-Shram",
    },
    "national-scholarship": {
      title: "National Scholarship Portal",
      ministry: "Ministry of Education and other departments",
      summary:
        "Scholarships of the Centre and of many states come onto one portal. Which scheme is open depends on that academic year’s notification.",
      benefits: [
        "A scholarship paid into an eligible student’s account.",
        "Several schemes, including pre-matric and post-matric.",
        "Application, verification and payment status show in the same account.",
      ],
      eligibility: [
        "Each scholarship has its own income limit, class, category and institution conditions.",
        "Which schemes can be taken together in the same year depends on the scheme rule.",
        "Verification by the institution is compulsory.",
      ],
      documents: [
        "Aadhaar",
        "Income certificate",
        "Marksheet of the previous class",
        "A bank account in the student’s name",
        "A caste or disability certificate, if the scheme asks for it",
      ],
      steps: [
        "Register once on scholarships.gov.in.",
        "Fill the application in an open scheme and upload the documents.",
        "Keep watching the status until the institution and the district verify it. The last date is the portal’s notification.",
      ],
      officialName: "National Scholarship Portal",
    },
    mudra: {
      title: "Pradhan Mantri MUDRA Yojana",
      ministry: "Ministry of Finance",
      summary:
        "A loan from a bank or a microfinance institution for a small non-corporate business. The amount is split into three categories: Shishu, Kishore and Tarun.",
      benefits: [
        "Shishu: up to ₹50,000.",
        "Kishore: above ₹50,000 and up to ₹5 lakh.",
        "Tarun: above ₹5 lakh and up to ₹10 lakh.",
        "This is not a grant. The loan has to be repaid. The bank sets the interest.",
      ],
      eligibility: [
        "A small manufacturing, trading or service enterprise that is not a corporate body.",
        "The bank sanctions the loan after looking at income, experience and the ability to repay.",
        "Filling a form on the portal does not by itself sanction a loan.",
      ],
      documents: [
        "Proof of identity and address",
        "Proof or a plan of the business",
        "Bank details",
        "The bank will state any extra papers needed for that loan category",
      ],
      steps: [
        "See the category and the participating banks on mudra.org.in.",
        "Apply at your bank branch. Do not send a processing fee to an agent.",
        "Read the interest, tenure and security conditions in the sanction letter.",
      ],
      officialName: "PMMY — MUDRA",
    },
    "fasal-bima": {
      title: "Pradhan Mantri Fasal Bima Yojana",
      ministry: "Ministry of Agriculture and Farmers Welfare",
      summary:
        "Insurance for crop loss from sowing to harvest. The farmer’s share of the premium is kept limited. A claim depends on the area and the crop notification.",
      benefits: [
        "A sum insured for a notified loss from a natural disaster, pest or disease.",
        "The farmer’s premium on food grains and oilseeds is kept low. See the current rate on the portal.",
        "The claim is paid into the bank account.",
      ],
      eligibility: [
        "A farmer sowing a notified crop in a notified area.",
        "A bank often adds a loanee farmer automatically. A non-loanee farmer applies within a separate time limit.",
        "Only a state that has implemented the scheme for that season gives the cover.",
      ],
      documents: ["Proof of sowing or a land record", "Aadhaar and a bank account", "Details of the crop and the area"],
      steps: [
        "See your district’s notified crops and the last date on pmfby.gov.in.",
        "A non-loanee farmer applies through a bank, a Common Service Centre or the portal.",
        "Report the loss within the set time. Track the claim status on the portal.",
      ],
      officialName: "PMFBY",
    },
    "pm-poshan": {
      title: "PM POSHAN scheme",
      ministry: "Ministry of Education",
      summary:
        "A hot cooked meal for children in government and government-aided schools. This is not a cash scheme you apply for from home. The meal is given at school.",
      benefits: [
        "A meal with the set nutrition for primary and upper-primary classes.",
        "In some states, an extra arrangement of a menu item, an egg or fruit.",
        "If the meal is not given, tell the head of the school or the district education officer.",
      ],
      eligibility: [
        "A child studying in a school covered by the scheme.",
        "A separate family form generally does not have to be filled.",
        "The class and the type of school are set by the state’s list.",
      ],
      documents: ["The child’s enrolment at the school"],
      steps: [
        "Make sure the child is enrolled in a school under the scheme.",
        "Complain to the school management committee about quality, or about the meal stopping.",
        "The rules can be read on pmposhan.education.gov.in.",
      ],
      officialName: "PM POSHAN",
    },
    "ladki-bahin": {
      title: "Mukhyamantri Majhi Ladki Bahin Yojana",
      ministry: "Government of Maharashtra, Women and Child Development",
      summary:
        "Eligible women in Maharashtra receive ₹1,500 a month as financial assistance, paid straight into the bank account. The scheme was approved on 28 June 2024.",
      benefits: [
        "₹1,500 a month, by direct benefit transfer.",
        "The aim is to strengthen a woman’s economic position, health and role in the family.",
      ],
      eligibility: [
        "A resident of Maharashtra.",
        "Age of 21 completed, and up to 65 years.",
        "A married, widowed, divorced, abandoned or destitute woman, and only one unmarried woman in the family.",
        "The family’s annual income is not more than ₹2.50 lakh.",
        "The beneficiary has her own Aadhaar-linked bank account.",
      ],
      documents: [
        "Aadhaar",
        "A bank account linked to Aadhaar",
        "Proof linked to residence and income, as listed on the portal",
        "Mobile number",
      ],
      steps: [
        "See the current application window on ladakibahin.maharashtra.gov.in.",
        "Fill it online yourself, or take free help at an anganwadi, a Setu facility centre, or an Aaple Sarkar service centre.",
        "Fill the name, date of birth and bank details so they match Aadhaar.",
        "If an instalment has stopped, see the reason on the portal. Do not pay anyone to correct it.",
      ],
      officialName: "Ladki Bahin portal",
    },
    "ladli-behna": {
      title: "Mukhyamantri Ladli Behna Yojana",
      ministry: "Government of Madhya Pradesh, Women and Child Development",
      summary:
        "Monthly financial assistance for eligible women in Madhya Pradesh. By the government’s order, the amount was raised from ₹1,250 to ₹1,500 a month.",
      benefits: [
        "₹1,500 a month during the eligibility period, into the woman’s own DBT-enabled account.",
        "If a woman is receiving a social-security pension of less than ₹1,500, the order provides for the difference to be made up.",
      ],
      eligibility: [
        "A local resident of Madhya Pradesh.",
        "A married woman, including a widow, a divorced woman and an abandoned woman.",
        "On 1 January of the calendar year of the application, 21 years completed and under 60.",
        "A Samagra family or member ID, Aadhaar e-KYC, and her own Aadhaar-linked bank account. A joint account is not valid.",
      ],
      documents: ["Samagra ID", "Aadhaar", "Her own bank account, Aadhaar-linked and DBT-active", "Mobile number"],
      steps: [
        "Read the rules on cmladlibahna.mp.gov.in.",
        "Have the free application filled at a camp, gram panchayat, ward office or anganwadi. Be present yourself for the live photograph and e-KYC.",
        "Keep the receipt. See the status of an objection or a rejection on the portal.",
      ],
      officialName: "Ladli Behna portal",
    },
    "gruha-lakshmi": {
      title: "Gruha Lakshmi scheme",
      ministry: "Government of Karnataka, Women and Child Development",
      summary:
        "Assistance of ₹2,000 a month for the woman head of a family in Karnataka. Payment is made by direct benefit transfer.",
      benefits: [
        "₹2,000 a month, into the account of the eligible woman head of the family.",
        "Registration is stated to be free at Karnataka One, Bengaluru One, Grama One and Seva Sindhu centres.",
      ],
      eligibility: [
        "The woman named as head of the family on an Antyodaya, BPL or APL ration card.",
        "Eligibility does not arise if the head, or her husband, is an income-tax payer.",
        "Eligibility also does not arise if the head, or her husband, files a GST return.",
        "The scheme has also been extended to gender minorities. The detail is on the department’s page.",
      ],
      documents: ["Ration card", "Aadhaar", "Bank account", "Mobile number"],
      steps: [
        "See the department’s scheme page and the current registration arrangement on Seva Sindhu.",
        "Match the head of family’s name on the ration card before applying.",
        "If the amount does not arrive, see the reason on that same portal. Do not pay a middleman.",
      ],
      officialName: "Karnataka Women and Child Development Department",
    },
    subhadra: {
      title: "Subhadra scheme",
      ministry: "Government of Odisha",
      summary:
        "A direct-benefit scheme for women in Odisha. Treat the current limit on the amount, age and income as final only on the official portal.",
      benefits: ["Financial assistance into an eligible woman’s bank account.", "Application and status are on subhadra.odisha.gov.in."],
      eligibility: [
        "A woman resident of Odisha, whose age and income match the portal’s current notification.",
        "Read government employees, income-tax payers and other excluded categories on the portal’s list.",
        "This page does not promise an amount. The figure on the portal is the one that counts.",
      ],
      documents: ["Aadhaar", "Bank account", "Proof of residence", "Other documents written on the portal"],
      steps: [
        "Open subhadra.odisha.gov.in and read the eligibility criteria.",
        "Apply during an open window. The helpline is given on the portal.",
        "See the instalment status from the same account that was used to apply.",
      ],
      officialName: "Subhadra portal",
    },
    "kanya-sumangala": {
      title: "Mukhyamantri Kanya Sumangala Yojana",
      ministry: "Government of Uttar Pradesh, Women Welfare",
      summary:
        "Financial assistance in stages for a girl in Uttar Pradesh, from birth through graduation. See each stage’s amount and conditions on the official portal.",
      benefits: [
        "Assistance at set stages such as birth, immunisation, school admission and further study.",
        "The amount goes to the girl or the guardian’s account, after that stage is verified.",
      ],
      eligibility: [
        "A girl resident of Uttar Pradesh.",
        "The family income limit, and the study or health condition of the stage, are written on the portal.",
        "The benefit of one stage is not a guarantee of the next. Each stage is verified separately.",
      ],
      documents: [
        "Aadhaar of the girl and of the parents",
        "Proof of birth",
        "Bank account",
        "The marksheet or immunisation record for that stage",
      ],
      steps: [
        "See the open stage and the last date on mksy.up.gov.in.",
        "Fill the application through an anganwadi or the portal.",
        "See the reason for a rejection online and correct the documents.",
      ],
      officialName: "Kanya Sumangala portal",
    },
    chiranjeevi: {
      title: "Mukhyamantri Chiranjeevi Swasthya Yojana",
      ministry: "Government of Rajasthan, Medical and Health",
      summary:
        "A cashless treatment scheme for eligible families in Rajasthan. The insured amount and the package list change from time to time.",
      benefits: [
        "Cashless treatment for admission at an empanelled hospital.",
        "The current cover limit and the disease packages are published on the portal.",
      ],
      eligibility: [
        "An eligible family of Rajasthan, as the scheme defines it.",
        "An identity linked to a ration card or Jan Aadhaar is often asked for.",
        "Before an emergency admission, check whether the hospital is empanelled in the scheme.",
      ],
      documents: ["Jan Aadhaar or Aadhaar", "Family identity", "Papers asked for by the hospital"],
      steps: [
        "See the family’s status and the hospital list on chiranjeevi.rajasthan.gov.in.",
        "At the time of admission, show the identity document at the scheme desk.",
        "Ask the hospital in writing about any expense outside the package.",
      ],
      officialName: "Chiranjeevi portal",
    },
    "magalir-urimai": {
      title: "Magalir Urimai Thogai",
      ministry: "Government of Tamil Nadu",
      summary:
        "A monthly economic recognition for eligible women in Tamil Nadu. Match the amount and the excluded categories with the state’s current notification.",
      benefits: [
        "Monthly assistance into an eligible woman’s bank account.",
        "The application is made at a centre fixed by the state, or on the portal.",
      ],
      eligibility: [
        "A woman resident of Tamil Nadu, in the notified age group.",
        "Read government employees, income-tax payers and other excluded categories in the notification.",
        "The amount is not fixed on this page.",
      ],
      documents: ["Aadhaar", "Family card", "Bank account", "Proof of residence"],
      steps: [
        "Open the scheme’s current page on the official website of the Government of Tamil Nadu.",
        "Apply only on the form given on that page, or at a camp.",
        "Do not use a form link forwarded on WhatsApp.",
      ],
      officialName: "Government of Tamil Nadu",
    },
    "lakshmir-bhandar": {
      title: "Lakshmir Bhandar",
      ministry: "Government of West Bengal",
      summary:
        "Monthly financial assistance for eligible women in West Bengal. The amount for the general category and for a Scheduled Caste or Scheduled Tribe can differ. See the current rate on the state portal.",
      benefits: [
        "A monthly amount into an eligible woman’s account.",
        "If the rate differs by category, the official notification is the one that counts.",
      ],
      eligibility: [
        "A woman resident of West Bengal, of the notified age.",
        "Read the conditions linked to income and government service on Duare Sarkar or the state portal.",
        "A family’s eligibility is decided by local verification under the rule.",
      ],
      documents: [
        "Aadhaar",
        "Bank account",
        "Proof of age and residence",
        "A caste certificate, if the rate for that category is being claimed",
      ],
      steps: [
        "See the application process at a Duare Sarkar camp or on the state’s official website.",
        "Submit copies of the documents at the camp and take a receipt.",
        "If the amount stops, ask that same office for the reason.",
      ],
      officialName: "Government of West Bengal",
    },
    "rythu-bharosa": {
      title: "Rythu Bharosa",
      ministry: "Government of Telangana, Agriculture",
      summary:
        "State assistance for farmers in Telangana to invest in cultivation. The government can change the amount per acre and the season’s instalment.",
      benefits: [
        "Agriculture investment support into an eligible farmer’s account.",
        "The amount is tied to the land record and the season’s notification.",
      ],
      eligibility: [
        "An eligible holder of agricultural land in Telangana.",
        "The name should match the land record.",
        "See the current rate per acre on the state’s agriculture portal.",
      ],
      documents: ["A pattadar or digital land record", "Aadhaar", "Bank account"],
      steps: [
        "Open the current Rythu Bharosa page on the official website of the Government of Telangana.",
        "If there is an error in the land record, get it corrected at the revenue department first.",
        "Match the instalment status with your bank account and the department’s list.",
      ],
      officialName: "Government of Telangana",
    },
    orunodoi: {
      title: "Orunodoi",
      ministry: "Government of Assam",
      summary:
        "A monthly direct benefit for eligible families in Assam. The benefit generally goes to the account of a woman member of the family. The amount has changed according to the notification.",
      benefits: ["Monthly financial assistance for an eligible family.", "Payment by direct benefit transfer."],
      eligibility: [
        "An eligible family of Assam, under the current definition of income and deprivation.",
        "The beneficiary’s bank account is linked to Aadhaar.",
        "See the current monthly amount on the Government of Assam’s scheme page.",
      ],
      documents: ["Aadhaar", "Bank account", "Proof of income and residence", "A ration card, if asked for"],
      steps: [
        "Read the current Orunodoi guidelines on the Government of Assam’s scheme page.",
        "Apply only when the window for a new beneficiary is open.",
        "An instalment stops if the account becomes inactive. Correct the DBT status at the bank.",
      ],
      officialName: "Government of Assam — Orunodoi",
    },
    karunya: {
      title: "Karunya Arogya Suraksha Padhati",
      ministry: "Government of Kerala, Health",
      summary:
        "Kerala’s health insurance arrangement, through which an eligible family can get treatment at an empanelled hospital. The State Health Agency publishes the cover limit.",
      benefits: [
        "Cover for admission at an empanelled hospital.",
        "A family’s eligibility can be checked on the State Health Agency portal.",
      ],
      eligibility: [
        "A family of Kerala that is on the scheme list.",
        "Read on the portal the current position of the link with the central Ayushman scheme.",
        "The package list says what is included in OPD and in admission.",
      ],
      documents: ["Aadhaar or a ration card", "The slip asked for at the hospital counter"],
      steps: [
        "Search for the family and the hospital on sha.kerala.gov.in.",
        "Before treatment, ask whether the illness is included in the package.",
        "Take the reason for a rejected claim in writing.",
      ],
      officialName: "Kerala State Health Agency",
    },
    "baba-saheb-ambedkar-rojgar-protsahan": {
      title: "Baba Saheb Ambedkar Rozgar Protsahan Yojana",
      ministry: "Government of Uttar Pradesh, Rural Development",
      summary:
        "A person in rural Uttar Pradesh who is starting their own work can receive a government grant on a bank loan. For a Scheduled Caste, Scheduled Tribe or disabled beneficiary the grant is 35 percent of the loan disbursed, up to ₹70,000. For the general category it is 25 percent, up to ₹50,000.",
      benefits: [
        "Scheduled Caste, Scheduled Tribe and disabled beneficiaries: 35 percent of the loan disbursed, up to ₹70,000.",
        "General and other eligible categories: 25 percent of the loan disbursed, up to ₹50,000.",
        "The grant is not a cash prize. It is worked out after the bank disburses the loan and the project is checked.",
      ],
      eligibility: [
        "A resident of a rural area of Uttar Pradesh.",
        "Published accounts give an age of 18 to 65. Read the district’s current order.",
        "The applicant is unemployed and wants to start a business, a service or a small industry.",
        "Published accounts put the family’s annual income limit at ₹2 lakh. Confirm that limit in the district where you apply.",
      ],
      documents: [
        "Proof of identity and age",
        "Proof of rural residence",
        "An income certificate, if the office asks for one",
        "A caste or disability certificate when claiming that category’s rate",
        "Bank-account details, a photograph and a short note on the proposed work",
      ],
      steps: [
        "Ask your block development office for the form and this year’s target.",
        "Fill the form, attach the papers asked for, and take a receipt with the date, a name and a seal.",
        "After a check at the block and the district selection committee, the bank loan is a separate process.",
        "The grant moves ahead after the loan is disbursed and the unit has started work.",
      ],
      officialName: "Government of Uttar Pradesh",
      overview: [
        { label: "Scheme", value: "Baba Saheb Ambedkar Rozgar Protsahan Yojana" },
        { label: "State", value: "Uttar Pradesh" },
        { label: "Department", value: "Rural Development" },
        { label: "Purpose", value: "Self-employment in the village from local resources and skill" },
        { label: "General category", value: "25 percent of the loan disbursed, up to ₹50,000" },
        { label: "Scheduled Caste, Scheduled Tribe and disabled", value: "35 percent of the loan disbursed, up to ₹70,000" },
        { label: "Form of help", value: "A government grant linked to a bank loan" },
        { label: "Where to apply", value: "The block development office for your area" },
        { label: "Selection", value: "A check at the block, then the district selection and implementation committee" },
      ],
      estimate: [
        { id: "reserved", label: "Scheduled Caste, Scheduled Tribe or disabled — 35 percent, up to ₹70,000", rate: 0.35, cap: 70000 },
        { id: "general", label: "General and other eligible categories — 25 percent, up to ₹50,000", rate: 0.25, cap: 50000 },
      ],
      sections: [
        {
          heading: "What the scheme is",
          paragraphs: [
            "Baba Saheb Ambedkar Rozgar Protsahan Yojana is a self-employment scheme of the Rural Development Department of Uttar Pradesh. The aim is an activity that earns an income from resources in the village, local demand and the applicant’s skill.",
            "Published accounts say it began on 25 September 1991 as Deendayal Vikas Yojana. It was later called Ambedkar Vishesh Rozgar Yojana. In November 2019 the state cabinet approved the present name and a new set of guidelines.",
            "The whole sum is not given free. The applicant enters the process for a bank loan for the proposed work, and the grant is a set percentage of the loan that is disbursed.",
          ],
        },
        {
          heading: "How the grant is calculated",
          paragraphs: [
            "A ceiling of ₹70,000 or ₹50,000 does not mean every selected person receives the full ceiling. The sum is a percentage of the loan the bank disburses. The amount that is lower than the category ceiling is the one that applies.",
          ],
          table: [
            { label: "Scheduled Caste", value: "35 percent, up to ₹70,000" },
            { label: "Scheduled Tribe", value: "35 percent, up to ₹70,000" },
            { label: "Disabled beneficiary", value: "35 percent, up to ₹70,000" },
            { label: "General and other eligible categories", value: "25 percent, up to ₹50,000" },
          ],
        },
        {
          heading: "A worked example",
          paragraphs: [
            "Suppose the bank disburses ₹2,00,000 to an eligible Scheduled Caste, Scheduled Tribe or disabled applicant. Thirty-five percent is ₹70,000, which equals that category’s ceiling.",
            "On the same ₹2,00,000 loan, 25 percent for the general category is ₹50,000. On a loan of ₹1,00,000 the same rates come to ₹35,000 and ₹25,000, because the percentage is below the ceiling. The estimator above uses this arithmetic.",
          ],
        },
        {
          heading: "What work can be started",
          paragraphs: [
            "The choice of work depends on local resources, the applicant’s experience, the market and the department’s approval. The activities below are examples. None of them is approved automatically.",
          ],
          items: [
            "A small village shop or trade in daily goods.",
            "Milk production and animal husbandry.",
            "Local work connected with seed, fertiliser or farm tools.",
            "Tailoring, clothing repair or a small stitching centre.",
            "Repair of mobiles, pumps or farm machines.",
            "Photocopying, printing and computer services.",
            "Small production or processing for a local demand.",
          ],
        },
        {
          heading: "Project cost",
          paragraphs: [
            "Published scheme accounts give a different ceiling for trade and for services. Read the current ceiling at the block before you apply. The project cost and the loan the bank sanctions are not the same number. The bank sets the loan after its own check.",
          ],
          table: [
            { label: "Trade", value: "A maximum project cost of up to ₹2 lakh is stated" },
            { label: "Service and industry", value: "A maximum project cost of up to ₹5 lakh is stated" },
          ],
        },
        {
          heading: "Eligibility",
          paragraphs: [
            "When a district invites applications, and whom it selects, changes with that year’s target. The conditions below come from published accounts. Match them with that district’s latest order before you fill a form.",
          ],
          items: [
            "The applicant lives in a rural area of Uttar Pradesh.",
            "Published accounts give an age of 18 to 65.",
            "The applicant is unemployed and wants to start an activity that earns an income.",
            "Published accounts put the family’s annual income limit at ₹2 lakh.",
            "The scheme is not described as closed by caste, class or religion. The grant rate changes with the category.",
            "A disabled person, a widow and a deserted woman may be given priority in selection.",
            "An applicant trained under a state or central skill programme may also be given priority.",
            "The application is in an individual’s name. Check the rule that applies to a group application.",
            "Some published accounts say a person who has already taken a loan under MUDRA or another self-employment scheme may be ineligible. Confirm this in the district order.",
          ],
        },
        {
          heading: "Documents",
          paragraphs: [
            "One final list, the same for every district, was not found in a single public place. The list below is for preparation. Submit what the office asks for.",
          ],
          items: [
            "Aadhaar or another identity proof, and proof of age.",
            "Proof of rural residence in Uttar Pradesh.",
            "The family’s income certificate, if it is asked for.",
            "A caste certificate for the Scheduled Caste or Scheduled Tribe rate.",
            "A valid disability certificate for the disabled category.",
            "A bank passbook, a photograph and a note on the proposed work.",
            "A skill-training certificate, if you have one.",
          ],
        },
        {
          heading: "Steps to apply",
          paragraphs: [
            "It is not sound to assume one last date for the whole state. The date and the target belong to the district. Recent district notices describe an application in person at the block development office.",
          ],
          items: [
            "Go to your block development office. Ask for the form and this year’s target.",
            "Write the name, address, age, income, category and proposed work as they appear on the papers.",
            "Attach the copies that are asked for. Keep the originals for verification.",
            "Submit the form on time. Take a receipt that shows the officer’s name, post, date and seal.",
            "If applications exceed the target, there may be a screening at the block.",
            "An eligible applicant may have to appear for an interview or a set check before the district selection and implementation committee.",
            "After selection, the loan proposal goes to the bank. The bank decides the loan under its own policy and check.",
            "The grant moves ahead after the loan is disbursed, the asset is created and work has started in the unit.",
          ],
        },
        {
          heading: "An online form",
          paragraphs: [
            "Older guidelines mention an online application, but up to this review a single working, checked application link for the whole state was not found. Do not enter Aadhaar, bank details or other personal information on a private site. Ask your block office whether this round’s form is offline or a department address is open.",
          ],
        },
        {
          heading: "How selection works",
          paragraphs: [
            "Submitting a form is not a guarantee of a grant. Available accounts describe a check of applications at the block and a role for the selection and implementation committee chaired by the district magistrate. Whether the project will hold, the applicant’s skill and the local need can all be weighed. The final order is in that district’s notification.",
          ],
        },
        {
          heading: "Dates and the beneficiary list",
          items: [
            "Ask your block development office for the last date.",
            "Ask the District Development Officer’s office about the status of selection.",
            "Read the notices on the district administration’s official website.",
            "Keep the receipt or the application number.",
          ],
        },
        {
          heading: "In short",
          paragraphs: [
            "This is a scheme for setting up one’s own work in rural Uttar Pradesh. Published accounts provide 35 percent of the disbursed loan or a maximum of ₹70,000 for a Scheduled Caste, Scheduled Tribe or disabled beneficiary, and 25 percent or a maximum of ₹50,000 for the general category. The help is tied to a bank loan and to the district’s conditions. Before the form, confirm eligibility, papers, the target and the date at the block.",
          ],
        },
      ],
      cautions: [
        "₹70,000 is not a fixed sum for every applicant. It is the ceiling for the categories that are named.",
        "The grant is a percentage of the loan the bank disburses.",
        "The bank’s loan decision and the government’s grant are two separate processes.",
        "Learn the district’s target and time limit before you apply.",
        "Do not pay an agent who offers to arrange the grant.",
        "Confirm a selection only with the government office concerned.",
      ],
      faqs: [
        { q: "Which state and which department run this scheme?", a: "It is a scheme of the Rural Development Department of Uttar Pradesh. The aim is more self-employment in rural areas." },
        { q: "What is the maximum grant?", a: "A Scheduled Caste, Scheduled Tribe or disabled beneficiary can receive 35 percent of the loan disbursed, or up to ₹70,000. The general category can receive 25 percent, or up to ₹50,000." },
        { q: "Can a person in the general category apply?", a: "Published information does not describe eligible people as excluded by category. The grant rate differs by category." },
        { q: "What should the age be?", a: "Published accounts say 18 to 65. The district’s latest rule is what confirms that age." },
        { q: "Can a city resident apply?", a: "The scheme is written for employment in rural areas. Ask the block or the district office about an urban address." },
        { q: "Is a bank loan required?", a: "Yes. This is a grant linked to a loan. Filling a form alone does not put ₹70,000 in the account." },
        { q: "What size of work can be set up?", a: "Published accounts state a project cost of up to ₹2 lakh for trade and up to ₹5 lakh for a service or an industry. Match the current ceiling at the office." },
        { q: "Where is the form submitted?", a: "At the block development office for your area. Check the receipt for a name, a post, a date and a seal." },
        { q: "Is an online application open?", a: "Up to this review, one checked and working application link for the whole state was not found. Ask your block about the current arrangement." },
        { q: "Does ₹70,000 have to be repaid?", a: "It is described as a grant. A condition on recovery or adjustment can sit in the loan agreement and in the department’s order. Read the written condition before you sign." },
      ],
    },
  },
  exams: {
    "upsc-cse": {
      title: "Civil Services Examination",
      body: "Union Public Service Commission",
      summary:
        "A three-stage examination for recruitment to the Indian Administrative Service, the police service and other central services. Prelims, Mains and an interview.",
      education:
        "A bachelor’s degree from a recognised university. A final-year student should read that year’s notification for the prelims.",
      eligibility: [
        "For the general category, the age is generally 21 to 32 years, as on 1 August. Other categories receive a relaxation.",
        "The number of attempts depends on the category.",
        "Age, attempts and reservation are final only in that year’s examination notification.",
      ],
      pattern: [
        "Prelims: two objective papers. The second paper is qualifying.",
        "Mains: an essay, four General Studies papers, two papers of one optional subject, and qualifying language papers.",
        "The personality test is for candidates who cross the commission’s cut-off in the Mains.",
      ],
      officialName: "UPSC",
    },
    "upsc-nda": {
      title: "National Defence Academy and Naval Academy Examination",
      body: "Union Public Service Commission",
      summary:
        "The UPSC examination for admission to the Army, Navy and Air Force academies. An SSB interview follows the written examination.",
      education:
        "Class 12 for the Army wing. Physics and Mathematics in class 12 for the Navy and Air Force wings. Read the exact subjects in the notification.",
      eligibility: [
        "An unmarried candidate. Women and men can both apply, under the notification’s conditions.",
        "The age limit is generally between sixteen and a half and nineteen and a half years. The date in that notification is the one that counts.",
        "Physical and medical standards are checked separately after the SSB.",
      ],
      pattern: [
        "Mathematics and a General Ability Test, objective.",
        "After selection in the written exam, the SSB interview and a medical.",
      ],
      officialName: "UPSC",
    },
    "ssc-cgl": {
      title: "Combined Graduate Level Examination",
      body: "Staff Selection Commission",
      summary:
        "Graduate-level recruitment for many Group B and Group C posts of the central government. Income tax, accounts and assistant posts in ministries are included.",
      education:
        "A bachelor’s degree from a recognised university. Some posts ask for a subject such as statistics, economics or engineering.",
      eligibility: [
        "The age differs by post. The general range often stays around 18 to 32 years.",
        "Age relaxation by category is given as a table in the notification.",
        "Several posts can be chosen from one registration, if the education matches.",
      ],
      pattern: [
        "Tier 1: a computer-based objective examination.",
        "Tier 2: further papers according to the post.",
        "Document verification comes after selection. The commission’s calendar stays on ssc.gov.in.",
      ],
      officialName: "SSC",
    },
    "ssc-chsl": {
      title: "Combined Higher Secondary Level Examination",
      body: "Staff Selection Commission",
      summary:
        "Recruitment for posts such as Lower Division Clerk, Junior Secretariat Assistant and Data Entry Operator. The minimum study is class 12.",
      education: "Class 12 from a recognised board. Read the final-year rule in that notification.",
      eligibility: [
        "Age is generally 18 to 27 years, with relaxation.",
        "A typing or skill test is a separate stage for some posts.",
        "The state quota and the language condition depend on the post.",
      ],
      pattern: [
        "Tier 1 is a computer-based examination.",
        "The next stage is a typing or written paper, as the notification says.",
        "See dates only on the SSC calendar.",
      ],
      officialName: "SSC",
    },
    "ibps-po": {
      title: "IBPS Probationary Officer / Management Trainee",
      body: "Institute of Banking Personnel Selection",
      summary:
        "Officer-cadre recruitment in participating public-sector banks. There is a prelims, a mains and an interview.",
      education:
        "A bachelor’s degree in any subject, from a recognised university. If there is a percentage condition, see the notification.",
      eligibility: [
        "Age is generally 20 to 30 years, with category relaxation.",
        "The list of participating banks can change every year.",
        "The condition of being an Indian citizen is in the notification.",
      ],
      pattern: [
        "Prelims: English, quantitative aptitude and reasoning.",
        "Mains: an objective paper, descriptive English, and other sections according to the post.",
        "The interview comes after being shortlisted in the mains.",
      ],
      officialName: "IBPS",
    },
    "sbi-po": {
      title: "State Bank of India Probationary Officer",
      body: "State Bank of India",
      summary:
        "The State Bank’s own recruitment of probationary officers. This is a separate notification from IBPS PO. The application appears on the bank’s careers website.",
      education: "A bachelor’s degree. A final-year relaxation applies only when that year’s notification gives it.",
      eligibility: [
        "The age limit is in the notification, generally around 21 to 30 years, including relaxation.",
        "If there is a limit on the number of attempts, read that same notification.",
        "After selection, the bank sets the language and local-posting conditions.",
      ],
      pattern: [
        "A preliminary examination, objective.",
        "An objective paper and a descriptive paper in the main examination.",
        "A psychometric exercise, a group exercise and an interview can be later stages.",
      ],
      officialName: "SBI Careers",
    },
    "rrb-ntpc": {
      title: "RRB NTPC — graduate and class 12 level",
      body: "Railway Recruitment Board",
      summary:
        "Centralised recruitment for non-technical popular posts of Indian Railways. Station master, commercial and clerical posts ask for different levels of education.",
      education: "Class 12 or a bachelor’s degree, according to the post. Match the educational level of the post before taking the CBT.",
      eligibility: [
        "Age depends on the post group.",
        "An application to one regional railway board is tied to the region of that notification.",
        "The post sets the medical category.",
      ],
      pattern: [
        "A computer-based examination, often in two stages.",
        "A typing or skill test for some posts.",
        "Document verification and a medical are the final stage.",
      ],
      officialName: "Railway Recruitment Boards",
    },
    ctet: {
      title: "Central Teacher Eligibility Test",
      body: "Central Board of Secondary Education",
      summary:
        "An eligibility test for teaching classes 1 to 8. It is not an appointment letter. After eligibility, a separate recruitment has to be applied for.",
      education:
        "For Paper 1, a diploma for a primary teacher, or an equivalent. For Paper 2, teacher education for the upper primary level. The combination is in the notification’s table.",
      eligibility: [
        "Match nationality and education with the CTET information bulletin.",
        "The pass mark and the validity of the certificate follow the current rule.",
        "Kendriya Vidyalayas and many states ask for this certificate in recruitment.",
      ],
      pattern: [
        "Paper 1: classes 1 to 5.",
        "Paper 2: classes 6 to 8.",
        "Both papers can be taken in the same cycle, if the qualification allows it.",
      ],
      officialName: "CTET",
    },
    "neet-ug": {
      title: "NEET UG — medical admission",
      body: "National Testing Agency",
      summary:
        "The national examination for admission to MBBS and other undergraduate medical courses. A seat is allotted through counselling. Marks alone do not give a college.",
      education:
        "Physics, Chemistry and Biology or Biotechnology in class 12. The minimum percentage by category is in the information bulletin.",
      eligibility: [
        "Read the age and attempt limits in that year’s information bulletin.",
        "Foreign and non-resident quotas have separate conditions.",
        "Counselling for the state quota and the all-India quota can be on separate portals.",
      ],
      pattern: [
        "One pen-and-paper objective examination: Physics, Chemistry, Botany and Zoology.",
        "The NTA issues the marks and the rank.",
        "MCC and the state authority conduct the counselling.",
      ],
      officialName: "NEET UG — NTA",
    },
    "jee-main": {
      title: "JEE Main",
      body: "National Testing Agency",
      summary:
        "Admission to the National Institutes of Technology and many other engineering institutes, and eligibility for JEE Advanced. There can be more than one session in a year.",
      education: "Physics and Mathematics are compulsory in class 12. The third subject is from the list in the information bulletin.",
      eligibility: [
        "The limit on the year of birth and the year of passing class 12 is in the bulletin.",
        "The rank cut-off in Main for Advanced is announced separately.",
        "Match the state-board percentage and category relaxation with the bulletin.",
      ],
      pattern: [
        "The B.E. or B.Tech paper: Physics, Chemistry, Mathematics. Computer-based.",
        "Separate papers for B.Arch and B.Planning.",
        "Use of the best session follows that year’s rule.",
      ],
      officialName: "JEE Main — NTA",
    },
    "uppsc-pcs": {
      title: "Uttar Pradesh Combined State / Provincial Civil Service",
      body: "Uttar Pradesh Public Service Commission",
      summary:
        "The examination for the administrative and allied services of Uttar Pradesh. Prelims, Mains and an interview. The state’s syllabus is separate from the Union Public Service.",
      education: "A bachelor’s degree from a recognised university.",
      eligibility: [
        "The age and attempt limits are in that notification of the Government of Uttar Pradesh.",
        "Reservation in Uttar Pradesh and the relaxation for women follow the state’s rules.",
        "Preparing for the central civil services does not by itself fill the form for this examination.",
      ],
      pattern: [
        "Preliminary examination: General Studies and a second paper.",
        "Main examination: General Studies, a Hindi essay and an optional subject. See the notification for the number of papers.",
        "The interview is the last stage.",
      ],
      officialName: "UPPSC",
    },
    bpsc: {
      title: "Bihar Combined State Service Examination",
      body: "Bihar Public Service Commission",
      summary:
        "A combined examination for the Bihar Administrative Service and other state services. The notification, the date and the syllabus are final only on the commission’s website.",
      education: "A bachelor’s degree. Some posts can ask for an extra subject or experience.",
      eligibility: [
        "The age limit follows the rule of that cycle of the Government of Bihar.",
        "A Bihar reservation certificate should be in the state’s format.",
        "The notification says whether the prelims is qualifying or is added to the merit.",
      ],
      pattern: ["A preliminary objective examination.", "A main written examination.", "An interview."],
      officialName: "BPSC",
    },
  },
};

export default en;
