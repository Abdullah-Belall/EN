const WORD_DATA = [
  {
    "word": "obstruct",
    "meaning": "يعيق؛ يسد",
    "category": "Academic",
    "example": "The fallen trees obstruct the main road."
  },
  {
    "word": "aquatic",
    "meaning": "مائي؛ يعيش في الماء",
    "category": "Environment",
    "example": "Aquatic plants grow in lakes and rivers."
  },
  {
    "word": "weed",
    "meaning": "عشبة ضارة؛ حشيشة",
    "category": "Environment",
    "example": "Water hyacinth is an invasive weed."
  },
  {
    "word": "downstream",
    "meaning": "في اتجاه مجرى النهر",
    "category": "Environment",
    "example": "Pollution can affect communities downstream."
  },
  {
    "word": "predator",
    "meaning": "حيوان مفترس",
    "category": "Environment",
    "example": "The predator hunts smaller animals."
  },
  {
    "word": "habitat",
    "meaning": "موطن طبيعي",
    "category": "Environment",
    "example": "Deforestation destroys the habitat of many species."
  },
  {
    "word": "declining",
    "meaning": "متناقص؛ آخذ في الانخفاض",
    "category": "Academic",
    "example": "The number of wild animals is declining."
  },
  {
    "word": "navigate",
    "meaning": "يتنقل؛ يحدد طريقه",
    "category": "Academic",
    "example": "Boats must navigate carefully through narrow channels."
  },
  {
    "word": "mass of",
    "meaning": "كتلة من؛ كمية كبيرة من",
    "category": "Academic",
    "example": "A mass of floating plants covered the lake."
  },
  {
    "word": "quantity",
    "meaning": "كمية",
    "category": "Academic",
    "example": "The quantity of waste has increased."
  },
  {
    "word": "devote (time) to",
    "meaning": "يخصص (وقتًا) لـ",
    "category": "Academic",
    "example": "Students should devote more time to reading."
  },
  {
    "word": "solid fuel",
    "meaning": "وقود صلب",
    "category": "Environment",
    "example": "Some households still rely on solid fuel for cooking."
  },
  {
    "word": "annually",
    "meaning": "سنويًا",
    "category": "Academic",
    "example": "The survey is conducted annually."
  },
  {
    "word": "decaying",
    "meaning": "متحلل؛ آخذ في التعفن",
    "category": "Environment",
    "example": "Decaying plants release gases."
  },
  {
    "word": "foliage",
    "meaning": "أوراق النباتات؛ الغطاء الورقي",
    "category": "Environment",
    "example": "Dense foliage provides shelter for birds."
  },
  {
    "word": "cater for",
    "meaning": "يلبي احتياجات",
    "category": "Academic",
    "example": "The new facilities cater for local residents."
  },
  {
    "word": "yield",
    "meaning": "ينتج؛ محصول",
    "category": "Academic",
    "example": "The farm can yield enough food for the village."
  },
  {
    "word": "convert A into B",
    "meaning": "يحوّل A إلى B",
    "category": "Academic",
    "example": "The system converts organic waste into energy."
  },
  {
    "word": "digesters",
    "meaning": "أجهزة الهضم الحيوي",
    "category": "Environment",
    "example": "Anaerobic digesters turn waste into biogas."
  },
  {
    "word": "fermentation",
    "meaning": "التخمّر",
    "category": "Science",
    "example": "Fermentation is used to produce certain foods."
  },
  {
    "word": "break down",
    "meaning": "يحلل؛ يفكك",
    "category": "Academic",
    "example": "Microorganisms break down organic matter."
  },
  {
    "word": "purify",
    "meaning": "ينقّي",
    "category": "Environment",
    "example": "The equipment purifies drinking water."
  },
  {
    "word": "incubate",
    "meaning": "يحضن؛ يضع في ظروف مناسبة للنمو",
    "category": "Science",
    "example": "The eggs incubate for several weeks."
  },
  {
    "word": "alternative to",
    "meaning": "بديل لـ",
    "category": "Academic",
    "example": "Solar power is an alternative to fossil fuels."
  },
  {
    "word": "vulnerable",
    "meaning": "معرّض للخطر؛ ضعيف أمام",
    "category": "Academic",
    "example": "Young animals are particularly vulnerable."
  },
  {
    "word": "respiratory",
    "meaning": "تنفسي",
    "category": "Health",
    "example": "Air pollution can cause respiratory problems."
  },
  {
    "word": "affordability",
    "meaning": "القدرة على تحمّل التكلفة",
    "category": "Academic",
    "example": "Affordability is a major barrier to housing."
  },
  {
    "word": "pose a threat/danger",
    "meaning": "يشكّل تهديدًا/خطرًا",
    "category": "Academic",
    "example": "Plastic waste poses a threat to marine life."
  },
  {
    "word": "multitude of",
    "meaning": "عدد كبير من",
    "category": "Academic",
    "example": "The project created a multitude of opportunities."
  },
  {
    "word": "fluent",
    "meaning": "طليق؛ يجيد اللغة بطلاقة",
    "category": "Education",
    "example": "Graduates need to be fluent in English."
  },
  {
    "word": "overriding",
    "meaning": "أساسي؛ له الأولوية",
    "category": "Academic",
    "example": "Public safety should be the overriding concern."
  },
  {
    "word": "drop out (of school)",
    "meaning": "يترك الدراسة قبل إتمامها",
    "category": "Education",
    "example": "Some teenagers drop out of school to work."
  },
  {
    "word": "disproportionately",
    "meaning": "بشكل غير متناسب",
    "category": "Academic",
    "example": "Poor communities are disproportionately affected."
  },
  {
    "word": "outcome",
    "meaning": "نتيجة",
    "category": "Academic",
    "example": "The outcome depends on several factors."
  },
  {
    "word": "remote",
    "meaning": "نائٍ؛ بعيد",
    "category": "Education",
    "example": "Children in remote areas may lack access to schools."
  },
  {
    "word": "embark on",
    "meaning": "يبدأ (رحلة/مشروعًا)",
    "category": "Academic",
    "example": "Many graduates embark on a professional career."
  },
  {
    "word": "variable",
    "meaning": "متغير؛ عامل متغير",
    "category": "Academic",
    "example": "Income is an important variable in the study."
  },
  {
    "word": "pupil-centred",
    "meaning": "متمحور حول التلميذ",
    "category": "Education",
    "example": "A pupil-centred approach encourages participation."
  },
  {
    "word": "medium of instruction",
    "meaning": "لغة/وسيلة التدريس",
    "category": "Education",
    "example": "English is the medium of instruction at the university."
  },
  {
    "word": "familiarity with",
    "meaning": "إلمام بـ؛ معرفة بـ",
    "category": "Academic",
    "example": "Familiarity with technology is increasingly important."
  },
  {
    "word": "exposure to",
    "meaning": "التعرّض لـ؛ الاحتكاك بـ",
    "category": "Academic",
    "example": "Exposure to different cultures broadens students' views."
  },
  {
    "word": "tailor A to B",
    "meaning": "يكيّف A ليناسب B",
    "category": "Academic",
    "example": "Teachers should tailor lessons to students' needs."
  },
  {
    "word": "uniformity",
    "meaning": "التوحيد؛ التجانس",
    "category": "Academic",
    "example": "Excessive uniformity can limit creativity."
  },
  {
    "word": "lag behind",
    "meaning": "يتأخر عن",
    "category": "Academic",
    "example": "Rural schools may lag behind urban ones."
  },
  {
    "word": "be down to",
    "meaning": "يرجع إلى؛ سببه",
    "category": "Academic",
    "example": "The improvement is down to better training."
  },
  {
    "word": "deprivation",
    "meaning": "حرمان",
    "category": "Academic",
    "example": "Childhood deprivation can affect development."
  },
  {
    "word": "detriment",
    "meaning": "ضرر؛ أذى",
    "category": "Academic",
    "example": "The policy may operate to the detriment of small firms."
  },
  {
    "word": "bridge A with B",
    "meaning": "يربط A بـ B؛ يصل بينهما",
    "category": "Academic",
    "example": "The programme bridges classroom learning with practice."
  },
  {
    "word": "bespoke",
    "meaning": "مصمم حسب الطلب",
    "category": "Academic",
    "example": "The company offers bespoke training courses."
  },
  {
    "word": "trigger",
    "meaning": "يحفّز؛ يثير",
    "category": "Academic",
    "example": "Stress can trigger health problems."
  },
  {
    "word": "deter",
    "meaning": "يردع؛ يثني عن",
    "category": "Academic",
    "example": "High fines may deter people from breaking the law."
  },
  {
    "word": "contrary to",
    "meaning": "على عكس؛ خلافًا لـ",
    "category": "Academic",
    "example": "Contrary to expectations, costs fell."
  },
  {
    "word": "ancestor",
    "meaning": "سَلَف؛ جدّ من الأجداد",
    "category": "History",
    "example": "The modern horse evolved from an ancient ancestor."
  },
  {
    "word": "shoddy",
    "meaning": "رديء؛ سيئ الصنع",
    "category": "Academic",
    "example": "Shoddy construction can put residents at risk."
  },
  {
    "word": "thwart",
    "meaning": "يُحبط؛ يمنع",
    "category": "Academic",
    "example": "The measures helped thwart the attempted escape."
  },
  {
    "word": "cast a mould",
    "meaning": "يصنع قالبًا",
    "category": "Science",
    "example": "Workers cast a mould for the metal component."
  },
  {
    "word": "sufficient",
    "meaning": "كافٍ",
    "category": "Academic",
    "example": "There is sufficient evidence to support the claim."
  },
  {
    "word": "extract A from B",
    "meaning": "يستخرج A من B",
    "category": "Academic",
    "example": "Researchers extract useful compounds from plants."
  },
  {
    "word": "painstaking",
    "meaning": "شاق ودقيق ويتطلب عناية",
    "category": "Academic",
    "example": "The restoration required painstaking work."
  },
  {
    "word": "seep",
    "meaning": "يتسرّب",
    "category": "Environment",
    "example": "Chemicals can seep into the groundwater."
  },
  {
    "word": "overlap",
    "meaning": "يتداخل؛ يتقاطع",
    "category": "Academic",
    "example": "The two courses overlap in several areas."
  },
  {
    "word": "interlude",
    "meaning": "استراحة قصيرة؛ فترة فاصلة",
    "category": "Academic",
    "example": "The rain provided a brief interlude."
  },
  {
    "word": "kindred spirit",
    "meaning": "شخص يشاركه الروح أو الاهتمامات",
    "category": "General",
    "example": "She found a kindred spirit in her colleague."
  },
  {
    "word": "unflinching",
    "meaning": "ثابت لا يتراجع؛ لا يخشى",
    "category": "Academic",
    "example": "The report offers an unflinching account of poverty."
  },
  {
    "word": "lament",
    "meaning": "يأسف؛ يتحسر على",
    "category": "Academic",
    "example": "Residents lament the loss of green spaces."
  },
  {
    "word": "craftsmanship",
    "meaning": "حِرفية؛ مهارة الصنعة",
    "category": "Academic",
    "example": "The furniture is admired for its craftsmanship."
  },
  {
    "word": "confine",
    "meaning": "يحصر؛ يقيد",
    "category": "Academic",
    "example": "The study is confined to urban areas."
  },
  {
    "word": "adaptation",
    "meaning": "تكيّف؛ تعديل ليلائم",
    "category": "Academic",
    "example": "Adaptation to climate change is essential."
  },
  {
    "word": "bulbous",
    "meaning": "منتفخ ومستدير",
    "category": "Science",
    "example": "The plant has a bulbous root."
  },
  {
    "word": "nostril",
    "meaning": "فتحة الأنف",
    "category": "Science",
    "example": "Dust entered the animal's nostrils."
  },
  {
    "word": "shed (a coat)",
    "meaning": "يطرح/يبدّل (الفرو أو الجلد)",
    "category": "Science",
    "example": "Some animals shed their coat in spring."
  },
  {
    "word": "respite",
    "meaning": "راحة مؤقتة؛ هدنة",
    "category": "Academic",
    "example": "The rain offered a respite from the heat."
  },
  {
    "word": "poaching",
    "meaning": "الصيد غير القانوني",
    "category": "Environment",
    "example": "Poaching threatens endangered species."
  },
  {
    "word": "prized",
    "meaning": "ثمين؛ محل تقدير",
    "category": "Academic",
    "example": "The species is prized for its distinctive markings."
  },
  {
    "word": "relieve the pressure on",
    "meaning": "يخفف الضغط عن",
    "category": "Academic",
    "example": "More buses could relieve the pressure on roads."
  },
  {
    "word": "habitat loss",
    "meaning": "فقدان الموائل الطبيعية",
    "category": "Environment",
    "example": "Habitat loss is a major cause of extinction."
  },
  {
    "word": "migration route",
    "meaning": "مسار الهجرة",
    "category": "Environment",
    "example": "The dam disrupted the fish migration route."
  },
  {
    "word": "livestock",
    "meaning": "الماشية",
    "category": "Environment",
    "example": "Farmers depend on livestock for income."
  },
  {
    "word": "mass mortality",
    "meaning": "نفوق جماعي",
    "category": "Environment",
    "example": "The disease caused mass mortality among fish."
  },
  {
    "word": "arid",
    "meaning": "قاحل؛ جاف جدًا",
    "category": "Environment",
    "example": "Few plants can survive in arid regions."
  },
  {
    "word": "spearhead",
    "meaning": "يقود؛ يتصدر",
    "category": "Academic",
    "example": "The organisation will spearhead the campaign."
  },
  {
    "word": "accolade",
    "meaning": "تكريم؛ جائزة أو إشادة",
    "category": "Academic",
    "example": "The researcher received an accolade for her work."
  },
  {
    "word": "census",
    "meaning": "تعداد سكاني",
    "category": "Academic",
    "example": "The census provides data about the population."
  },
  {
    "word": "informal settlement",
    "meaning": "منطقة سكنية عشوائية",
    "category": "Society",
    "example": "Many families live in informal settlements."
  },
  {
    "word": "periphery",
    "meaning": "الأطراف؛ المحيط",
    "category": "Academic",
    "example": "Factories were moved to the periphery of the city."
  },
  {
    "word": "arterial road",
    "meaning": "طريق شرياني رئيسي",
    "category": "Transport",
    "example": "The arterial road connects several districts."
  },
  {
    "word": "legacy",
    "meaning": "إرث؛ أثر متروك",
    "category": "Academic",
    "example": "The project left a lasting legacy."
  },
  {
    "word": "pin one's hopes on",
    "meaning": "يعلّق آماله على",
    "category": "Academic",
    "example": "The government should not pin its hopes on one solution."
  },
  {
    "word": "rapid transit",
    "meaning": "نقل سريع جماعي",
    "category": "Transport",
    "example": "Rapid transit can reduce commuting times."
  },
  {
    "word": "step-free",
    "meaning": "خالٍ من الدرج؛ مناسب لذوي صعوبات الحركة",
    "category": "Transport",
    "example": "The station offers step-free access."
  },
  {
    "word": "capacity",
    "meaning": "سعة؛ قدرة",
    "category": "Academic",
    "example": "The hospital is operating at full capacity."
  },
  {
    "word": "imminently",
    "meaning": "في أي لحظة؛ وشيكًا",
    "category": "Academic",
    "example": "The results are expected imminently."
  },
  {
    "word": "preliminary",
    "meaning": "أولي؛ تمهيدي",
    "category": "Academic",
    "example": "Preliminary findings suggest an improvement."
  },
  {
    "word": "stakeholder",
    "meaning": "طرف معني؛ صاحب مصلحة",
    "category": "Academic",
    "example": "Every stakeholder should be consulted."
  },
  {
    "word": "truism",
    "meaning": "حقيقة بديهية",
    "category": "Academic",
    "example": "It is a truism that education matters."
  },
  {
    "word": "discern",
    "meaning": "يميّز؛ يلاحظ",
    "category": "Academic",
    "example": "It is difficult to discern a clear pattern."
  },
  {
    "word": "trace back to",
    "meaning": "يرجع أصله إلى",
    "category": "Academic",
    "example": "The tradition can be traced back to the 18th century."
  },
  {
    "word": "contentious",
    "meaning": "مثير للجدل",
    "category": "Academic",
    "example": "The proposal remains contentious."
  },
  {
    "word": "inadequate",
    "meaning": "غير كافٍ",
    "category": "Academic",
    "example": "The school has inadequate resources."
  },
  {
    "word": "preconception",
    "meaning": "فكرة مسبقة",
    "category": "Academic",
    "example": "The research challenges common preconceptions."
  },
  {
    "word": "fixate on",
    "meaning": "يركّز بشكل مفرط على",
    "category": "Academic",
    "example": "Students should not fixate on minor errors."
  },
  {
    "word": "distraction",
    "meaning": "مُشتّت؛ مصدر تشتيت",
    "category": "Academic",
    "example": "Mobile phones can be a distraction."
  },
  {
    "word": "incremental",
    "meaning": "تدريجي؛ على مراحل صغيرة",
    "category": "Academic",
    "example": "The policy produced incremental improvements."
  },
  {
    "word": "inherently",
    "meaning": "بطبيعته؛ بشكل جوهري",
    "category": "Academic",
    "example": "Technology is not inherently harmful."
  },
  {
    "word": "inevitable",
    "meaning": "حتمي؛ لا مفر منه",
    "category": "Academic",
    "example": "Some degree of change is inevitable."
  },
  {
    "word": "alternate",
    "meaning": "يتناوب؛ بديل",
    "category": "Academic",
    "example": "The students alternate between practical and written tasks."
  },
  {
    "word": "paralysed",
    "meaning": "مشلول؛ عاجز عن الحركة",
    "category": "General",
    "example": "The accident left him temporarily paralysed."
  },
  {
    "word": "intriguingly",
    "meaning": "على نحو مثير للاهتمام",
    "category": "Academic",
    "example": "Intriguingly, the results were similar."
  },
  {
    "word": "universal",
    "meaning": "عالمي؛ شامل",
    "category": "Academic",
    "example": "Access to clean water should be universal."
  },
  {
    "word": "vulnerable to",
    "meaning": "معرّض لـ",
    "category": "Academic",
    "example": "Older buildings are vulnerable to earthquakes."
  },
  {
    "word": "integrate",
    "meaning": "يدمج",
    "category": "Academic",
    "example": "Schools should integrate technology into lessons."
  },
  {
    "word": "outward behaviour",
    "meaning": "السلوك الظاهري",
    "category": "Academic",
    "example": "Outward behaviour does not always reveal feelings."
  },
  {
    "word": "shed light on",
    "meaning": "يلقي الضوء على؛ يوضّح",
    "category": "Academic",
    "example": "The study sheds light on the causes of migration."
  },
  {
    "word": "flourish",
    "meaning": "يزدهر",
    "category": "Academic",
    "example": "Small businesses flourish when demand is strong."
  },
  {
    "word": "surplus",
    "meaning": "فائض",
    "category": "Academic",
    "example": "The country exported its food surplus."
  },
  {
    "word": "domesticated",
    "meaning": "مستأنس؛ دجّنه الإنسان",
    "category": "History",
    "example": "Dogs were among the first domesticated animals."
  },
  {
    "word": "spindle whorl",
    "meaning": "ثُقْب/ثِقَل المغزل",
    "category": "Archaeology",
    "example": "A spindle whorl was found at the site."
  },
  {
    "word": "enclosure",
    "meaning": "حظيرة؛ مكان محاط بسياج",
    "category": "Archaeology",
    "example": "The animals were kept in an enclosure."
  },
  {
    "word": "palisade",
    "meaning": "سياج من أوتاد خشبية",
    "category": "History",
    "example": "A wooden palisade protected the settlement."
  },
  {
    "word": "dwell",
    "meaning": "يسكن؛ يقيم",
    "category": "Academic",
    "example": "Few people dwell in this isolated region."
  },
  {
    "word": "demarcated",
    "meaning": "محدد الحدود؛ مرسوم الحدود",
    "category": "Academic",
    "example": "The protected area is clearly demarcated."
  },
  {
    "word": "outskirts",
    "meaning": "ضواحي؛ أطراف المدينة",
    "category": "Society",
    "example": "The factory is located on the outskirts."
  },
  {
    "word": "accumulate",
    "meaning": "يتراكم؛ يجمع",
    "category": "Academic",
    "example": "Dust can accumulate over time."
  },
  {
    "word": "lucrative",
    "meaning": "مربح",
    "category": "Academic",
    "example": "Tourism can be a lucrative industry."
  },
  {
    "word": "monopolise",
    "meaning": "يحتكر",
    "category": "Academic",
    "example": "One company should not monopolise the market."
  },
  {
    "word": "artefact",
    "meaning": "قطعة أثرية؛ مصنوع بشري",
    "category": "Archaeology",
    "example": "The artefact dates back thousands of years."
  },
  {
    "word": "figurine",
    "meaning": "تمثال صغير",
    "category": "Archaeology",
    "example": "A clay figurine was discovered."
  },
  {
    "word": "intrinsic value",
    "meaning": "قيمة جوهرية/ذاتية",
    "category": "Academic",
    "example": "Wildlife has intrinsic value beyond tourism."
  },
  {
    "word": "overpopulation",
    "meaning": "زيادة سكانية مفرطة",
    "category": "Society",
    "example": "Overpopulation can strain public services."
  },
  {
    "word": "hysteria",
    "meaning": "هستيريا؛ انفعال جماعي مبالغ فيه",
    "category": "Academic",
    "example": "The announcement caused public hysteria."
  },
  {
    "word": "sensationalist",
    "meaning": "إثاري؛ يبالغ لجذب الانتباه",
    "category": "Media",
    "example": "Sensationalist headlines can mislead readers."
  },
  {
    "word": "infiltrate",
    "meaning": "يتسلل إلى؛ يخترق",
    "category": "Academic",
    "example": "Pollutants can infiltrate the soil."
  },
  {
    "word": "solutionism",
    "meaning": "الاعتقاد بأن لكل مشكلة حلًا تقنيًا بسيطًا",
    "category": "Academic",
    "example": "Solutionism can ignore social causes."
  },
  {
    "word": "jeopardise",
    "meaning": "يعرّض للخطر",
    "category": "Academic",
    "example": "Poor planning may jeopardise the project."
  },
  {
    "word": "disregard",
    "meaning": "يتجاهل؛ عدم اكتراث",
    "category": "Academic",
    "example": "The company disregarded safety rules."
  },
  {
    "word": "unrealistic expectations",
    "meaning": "توقعات غير واقعية",
    "category": "Academic",
    "example": "Unrealistic expectations can cause disappointment."
  },
  {
    "word": "burgeoning",
    "meaning": "متنامٍ بسرعة",
    "category": "Academic",
    "example": "The city has a burgeoning population."
  },
  {
    "word": "deploy",
    "meaning": "ينشر؛ يوظّف؛ يستخدم",
    "category": "Academic",
    "example": "The authorities deployed additional staff."
  },
  {
    "word": "inclusive",
    "meaning": "شامل؛ يضم الجميع",
    "category": "Academic",
    "example": "An inclusive education system supports every learner."
  },
  {
    "word": "infrastructure",
    "meaning": "البنية التحتية",
    "category": "Academic",
    "example": "Investment in infrastructure supports economic growth."
  },
  {
    "word": "reap the benefits",
    "meaning": "يجني الفوائد",
    "category": "Academic",
    "example": "Communities reap the benefits of better transport."
  },
  {
    "word": "susceptible to",
    "meaning": "عرضة لـ",
    "category": "Academic",
    "example": "Children are susceptible to infectious diseases."
  },
  {
    "word": "adversarial attack",
    "meaning": "هجوم تضليلي/خصومي على نظام",
    "category": "Technology",
    "example": "The model was tested against an adversarial attack."
  },
  {
    "word": "roll out",
    "meaning": "يطرح/يبدأ تطبيق",
    "category": "Academic",
    "example": "The government will roll out the scheme nationally."
  },
  {
    "word": "overlooked",
    "meaning": "مُهمَل؛ لم يُلحظ",
    "category": "Academic",
    "example": "The needs of rural families are often overlooked."
  },
  {
    "word": "drawback",
    "meaning": "عيب؛ جانب سلبي",
    "category": "Academic",
    "example": "The main drawback is the high cost."
  },
  {
    "word": "trial (a system)",
    "meaning": "يجرّب/يختبر (نظامًا)",
    "category": "Academic",
    "example": "The council will trial a new payment system."
  },
  {
    "word": "amplify",
    "meaning": "يضخّم؛ يزيد",
    "category": "Academic",
    "example": "Social media can amplify public concerns."
  },
  {
    "word": "structural",
    "meaning": "هيكلي؛ بنيوي",
    "category": "Academic",
    "example": "The country needs structural reform."
  },
  {
    "word": "for the sake of",
    "meaning": "من أجل؛ حرصًا على",
    "category": "Academic",
    "example": "Policies should be designed for the sake of public health."
  },
  {
    "word": "address an issue",
    "meaning": "يتعامل مع قضية؛ يعالج مشكلة",
    "category": "Academic",
    "example": "Governments must address the issue of poverty."
  },
  {
    "word": "abandon",
    "meaning": "يتخلى عن؛ يهجر",
    "category": "Academic",
    "example": "The company abandoned the project."
  },
  {
    "word": "abstract",
    "meaning": "مجرّد؛ نظري",
    "category": "Academic",
    "example": "The article discusses an abstract concept."
  },
  {
    "word": "adequate",
    "meaning": "كافٍ؛ ملائم",
    "category": "Academic",
    "example": "The school lacks adequate facilities."
  },
  {
    "word": "adjacent",
    "meaning": "مجاور",
    "category": "Academic",
    "example": "The library is adjacent to the university."
  },
  {
    "word": "advocate",
    "meaning": "يدافع عن؛ يؤيد",
    "category": "Academic",
    "example": "Many experts advocate stricter regulations."
  },
  {
    "word": "allocate",
    "meaning": "يخصص؛ يوزع",
    "category": "Academic",
    "example": "The council allocated funds to healthcare."
  },
  {
    "word": "alter",
    "meaning": "يغيّر",
    "category": "Academic",
    "example": "The policy may alter people's behaviour."
  },
  {
    "word": "ambiguous",
    "meaning": "غامض؛ يحتمل أكثر من معنى",
    "category": "Academic",
    "example": "The instructions were ambiguous."
  },
  {
    "word": "apparent",
    "meaning": "واضح؛ ظاهري",
    "category": "Academic",
    "example": "The benefits are apparent."
  },
  {
    "word": "appropriate",
    "meaning": "مناسب؛ ملائم",
    "category": "Academic",
    "example": "This method is appropriate for beginners."
  },
  {
    "word": "attain",
    "meaning": "يحقق؛ ينال",
    "category": "Academic",
    "example": "Students can attain better results through practice."
  },
  {
    "word": "attribute",
    "meaning": "يعزو؛ سمة/صفة",
    "category": "Academic",
    "example": "Researchers attribute the decline to pollution."
  },
  {
    "word": "bias",
    "meaning": "تحيز",
    "category": "Academic",
    "example": "The survey may contain sampling bias."
  },
  {
    "word": "cease",
    "meaning": "يتوقف عن",
    "category": "Academic",
    "example": "The factory ceased production."
  },
  {
    "word": "circumstance",
    "meaning": "ظرف؛ حالة",
    "category": "Academic",
    "example": "People act differently in difficult circumstances."
  },
  {
    "word": "cite",
    "meaning": "يستشهد بـ؛ يذكر مصدرًا",
    "category": "Academic",
    "example": "Writers should cite reliable sources."
  },
  {
    "word": "coincide",
    "meaning": "يتزامن؛ يتطابق",
    "category": "Academic",
    "example": "The two events coincide."
  },
  {
    "word": "collapse",
    "meaning": "ينهار؛ انهيار",
    "category": "Academic",
    "example": "The old bridge could collapse."
  },
  {
    "word": "commence",
    "meaning": "يبدأ",
    "category": "Academic",
    "example": "The course will commence in September."
  },
  {
    "word": "commission",
    "meaning": "يكلف رسميًا؛ لجنة",
    "category": "Academic",
    "example": "The government commissioned an independent report."
  },
  {
    "word": "commodity",
    "meaning": "سلعة؛ منتج تجاري",
    "category": "Academic",
    "example": "Oil is an important commodity."
  },
  {
    "word": "compile",
    "meaning": "يجمع ويُعدّ",
    "category": "Academic",
    "example": "The team compiled a list of findings."
  },
  {
    "word": "complement",
    "meaning": "يكمل؛ يضيف إلى",
    "category": "Academic",
    "example": "Practical lessons complement theoretical knowledge."
  },
  {
    "word": "comprehensive",
    "meaning": "شامل",
    "category": "Academic",
    "example": "The report provides a comprehensive analysis."
  },
  {
    "word": "comprise",
    "meaning": "يتكوّن من؛ يشمل",
    "category": "Academic",
    "example": "The course comprises six modules."
  },
  {
    "word": "consistent",
    "meaning": "متسق؛ ثابت",
    "category": "Academic",
    "example": "The results are consistent with earlier research."
  },
  {
    "word": "constitute",
    "meaning": "يشكّل؛ يُعدّ",
    "category": "Academic",
    "example": "These costs constitute a major problem."
  },
  {
    "word": "constrain",
    "meaning": "يقيّد؛ يحدّ من",
    "category": "Academic",
    "example": "A lack of funding can constrain development."
  },
  {
    "word": "contemporary",
    "meaning": "معاصر",
    "category": "Academic",
    "example": "Contemporary society relies heavily on technology."
  },
  {
    "word": "controversial",
    "meaning": "مثير للجدل",
    "category": "Academic",
    "example": "The law is highly controversial."
  },
  {
    "word": "controversy",
    "meaning": "جدل؛ خلاف",
    "category": "Academic",
    "example": "The decision caused considerable controversy."
  },
  {
    "word": "conventional",
    "meaning": "تقليدي؛ مألوف",
    "category": "Academic",
    "example": "Conventional methods may be expensive."
  },
  {
    "word": "convince",
    "meaning": "يقنع",
    "category": "Academic",
    "example": "The evidence failed to convince the committee."
  },
  {
    "word": "correspond",
    "meaning": "يتوافق؛ يتراسل",
    "category": "Academic",
    "example": "The figures correspond with the official data."
  },
  {
    "word": "crucial",
    "meaning": "حاسم؛ بالغ الأهمية",
    "category": "Academic",
    "example": "Early diagnosis is crucial."
  },
  {
    "word": "criteria",
    "meaning": "معايير",
    "category": "Academic",
    "example": "Applicants must meet the required criteria."
  },
  {
    "word": "deduce",
    "meaning": "يستنتج",
    "category": "Academic",
    "example": "We can deduce the cause from the evidence."
  },
  {
    "word": "denote",
    "meaning": "يدل على؛ يرمز إلى",
    "category": "Academic",
    "example": "The symbol denotes a chemical element."
  },
  {
    "word": "derive",
    "meaning": "يستمد؛ يشتق",
    "category": "Academic",
    "example": "The word derives from Latin."
  },
  {
    "word": "deviate",
    "meaning": "ينحرف عن",
    "category": "Academic",
    "example": "The results deviate from the expected pattern."
  },
  {
    "word": "diminish",
    "meaning": "يقلل؛ يتضاءل",
    "category": "Academic",
    "example": "The risk may diminish over time."
  },
  {
    "word": "discrete",
    "meaning": "منفصل؛ مستقل",
    "category": "Academic",
    "example": "The data were divided into discrete categories."
  },
  {
    "word": "discriminate",
    "meaning": "يميز؛ يميّز ضد",
    "category": "Academic",
    "example": "Employers must not discriminate against applicants."
  },
  {
    "word": "diverse",
    "meaning": "متنوع",
    "category": "Academic",
    "example": "The city has a diverse population."
  },
  {
    "word": "domestic",
    "meaning": "محلي؛ منزلي",
    "category": "Academic",
    "example": "Domestic demand increased."
  },
  {
    "word": "dominant",
    "meaning": "مهيمن؛ سائد",
    "category": "Academic",
    "example": "English is a dominant language in many fields."
  },
  {
    "word": "eliminate",
    "meaning": "يقضي على؛ يزيل",
    "category": "Academic",
    "example": "The policy aims to eliminate waste."
  },
  {
    "word": "emerge",
    "meaning": "يظهر؛ يبرز",
    "category": "Academic",
    "example": "New problems may emerge."
  },
  {
    "word": "emphasis",
    "meaning": "تركيز؛ تشديد",
    "category": "Academic",
    "example": "The course places emphasis on writing."
  },
  {
    "word": "empirical",
    "meaning": "تجريبي؛ قائم على الملاحظة",
    "category": "Academic",
    "example": "The claim needs empirical evidence."
  },
  {
    "word": "encounter",
    "meaning": "يواجه؛ يصادف",
    "category": "Academic",
    "example": "Students may encounter difficulties."
  },
  {
    "word": "equivalent",
    "meaning": "مكافئ؛ معادل",
    "category": "Academic",
    "example": "The qualification is equivalent to a degree."
  },
  {
    "word": "evident",
    "meaning": "واضح؛ جلي",
    "category": "Academic",
    "example": "It is evident that costs have risen."
  },
  {
    "word": "evolve",
    "meaning": "يتطور",
    "category": "Academic",
    "example": "Languages evolve over time."
  },
  {
    "word": "exclude",
    "meaning": "يستبعد",
    "category": "Academic",
    "example": "The survey excluded children under ten."
  },
  {
    "word": "hypothesis",
    "meaning": "فرضية",
    "category": "Academic",
    "example": "The experiment tested the hypothesis."
  },
  {
    "word": "implication",
    "meaning": "أثر/نتيجة ضمنية؛ دلالة",
    "category": "Academic",
    "example": "The findings have important implications."
  },
  {
    "word": "incentive",
    "meaning": "حافز",
    "category": "Academic",
    "example": "Tax reductions provide an incentive to invest."
  },
  {
    "word": "incidence",
    "meaning": "معدل حدوث؛ انتشار",
    "category": "Academic",
    "example": "The incidence of the disease has fallen."
  },
  {
    "word": "incline",
    "meaning": "يميل؛ منحدر",
    "category": "Academic",
    "example": "People may incline towards familiar choices."
  },
  {
    "word": "infer",
    "meaning": "يستنتج",
    "category": "Academic",
    "example": "We can infer that demand is rising."
  },
  {
    "word": "inherent",
    "meaning": "متأصل؛ ملازم",
    "category": "Academic",
    "example": "There are inherent risks in the process."
  },
  {
    "word": "innovate",
    "meaning": "يبتكر",
    "category": "Academic",
    "example": "Companies must innovate to remain competitive."
  },
  {
    "word": "insight",
    "meaning": "فهم عميق؛ رؤية",
    "category": "Academic",
    "example": "The study offers insight into consumer behaviour."
  },
  {
    "word": "inspect",
    "meaning": "يفحص؛ يعاين",
    "category": "Academic",
    "example": "Officials inspect the buildings regularly."
  },
  {
    "word": "institute",
    "meaning": "يؤسس؛ معهد",
    "category": "Academic",
    "example": "The university instituted new procedures."
  },
  {
    "word": "integral",
    "meaning": "أساسي؛ لا يتجزأ",
    "category": "Academic",
    "example": "Technology is an integral part of modern life."
  },
  {
    "word": "interpret",
    "meaning": "يفسر",
    "category": "Academic",
    "example": "It is difficult to interpret the results."
  },
  {
    "word": "intervene",
    "meaning": "يتدخل",
    "category": "Academic",
    "example": "The government may intervene in the market."
  },
  {
    "word": "justify",
    "meaning": "يبرر",
    "category": "Academic",
    "example": "The benefits do not justify the expense."
  },
  {
    "word": "labour",
    "meaning": "العمل؛ العمالة",
    "category": "Academic",
    "example": "The industry depends on skilled labour."
  },
  {
    "word": "majority",
    "meaning": "الأغلبية",
    "category": "Academic",
    "example": "The majority of respondents agreed."
  },
  {
    "word": "mediate",
    "meaning": "يتوسط؛ يساهم في نقل/تخفيف",
    "category": "Academic",
    "example": "Teachers can mediate conflicts between pupils."
  },
  {
    "word": "negate",
    "meaning": "يلغي؛ ينفي",
    "category": "Academic",
    "example": "One mistake does not negate the overall progress."
  },
  {
    "word": "neutral",
    "meaning": "محايد",
    "category": "Academic",
    "example": "The report should remain neutral."
  },
  {
    "word": "notion",
    "meaning": "فكرة؛ مفهوم",
    "category": "Academic",
    "example": "The notion of success varies between cultures."
  },
  {
    "word": "objective",
    "meaning": "هدف؛ موضوعي",
    "category": "Academic",
    "example": "The main objective is to reduce emissions."
  },
  {
    "word": "obtain",
    "meaning": "يحصل على",
    "category": "Academic",
    "example": "Students can obtain information online."
  },
  {
    "word": "occupy",
    "meaning": "يشغل؛ يحتل",
    "category": "Academic",
    "example": "The building occupies a large area."
  },
  {
    "word": "offset",
    "meaning": "يعوّض؛ يوازن أثر",
    "category": "Academic",
    "example": "Tree planting can offset some emissions."
  },
  {
    "word": "ongoing",
    "meaning": "مستمر",
    "category": "Academic",
    "example": "The investigation is ongoing."
  },
  {
    "word": "orient",
    "meaning": "يوجّه؛ يحدد اتجاه",
    "category": "Academic",
    "example": "The course is oriented towards practical skills."
  },
  {
    "word": "perceive",
    "meaning": "يدرك؛ ينظر إلى",
    "category": "Academic",
    "example": "People perceive risk differently."
  },
  {
    "word": "persist",
    "meaning": "يستمر؛ يصرّ",
    "category": "Academic",
    "example": "The problem may persist for years."
  },
  {
    "word": "phase",
    "meaning": "مرحلة؛ طور",
    "category": "Academic",
    "example": "The project entered its final phase."
  },
  {
    "word": "phenomenon",
    "meaning": "ظاهرة",
    "category": "Academic",
    "example": "Climate change is a global phenomenon."
  },
  {
    "word": "precise",
    "meaning": "دقيق",
    "category": "Academic",
    "example": "The report gives precise figures."
  },
  {
    "word": "predict",
    "meaning": "يتنبأ",
    "category": "Academic",
    "example": "Experts predict further growth."
  },
  {
    "word": "predominant",
    "meaning": "السائد؛ الغالب",
    "category": "Academic",
    "example": "The predominant view was positive."
  },
  {
    "word": "principle",
    "meaning": "مبدأ",
    "category": "Academic",
    "example": "The policy is based on a simple principle."
  },
  {
    "word": "proceed",
    "meaning": "يتابع؛ يمضي قدمًا",
    "category": "Academic",
    "example": "The work can proceed as planned."
  },
  {
    "word": "prohibit",
    "meaning": "يحظر",
    "category": "Academic",
    "example": "The law prohibits smoking indoors."
  },
  {
    "word": "prospect",
    "meaning": "احتمال؛ فرصة مستقبلية",
    "category": "Academic",
    "example": "The prospect of employment attracts graduates."
  },
  {
    "word": "protocol",
    "meaning": "بروتوكول؛ إجراءات رسمية",
    "category": "Academic",
    "example": "Researchers followed a strict protocol."
  },
  {
    "word": "psychological",
    "meaning": "نفسي",
    "category": "Academic",
    "example": "Unemployment can have psychological effects."
  },
  {
    "word": "pursue",
    "meaning": "يسعى إلى؛ يتابع",
    "category": "Academic",
    "example": "Many students pursue higher education."
  },
  {
    "word": "recover",
    "meaning": "يتعافى؛ يستعيد",
    "category": "Academic",
    "example": "The economy may recover slowly."
  },
  {
    "word": "regime",
    "meaning": "نظام؛ نهج حكم/إدارة",
    "category": "Academic",
    "example": "The country introduced a new tax regime."
  },
  {
    "word": "region",
    "meaning": "منطقة؛ إقليم",
    "category": "Academic",
    "example": "The region depends on agriculture."
  },
  {
    "word": "regulate",
    "meaning": "ينظّم؛ يضبط",
    "category": "Academic",
    "example": "Governments regulate food safety."
  },
  {
    "word": "reluctant",
    "meaning": "متردد؛ غير راغب",
    "category": "Academic",
    "example": "Some people are reluctant to change."
  },
  {
    "word": "reside",
    "meaning": "يقيم؛ يسكن",
    "category": "Academic",
    "example": "Most employees reside nearby."
  },
  {
    "word": "resolve",
    "meaning": "يحل؛ يعالج",
    "category": "Academic",
    "example": "The committee aims to resolve the dispute."
  },
  {
    "word": "restrict",
    "meaning": "يقيّد؛ يحدّ",
    "category": "Academic",
    "example": "The rules restrict access."
  },
  {
    "word": "retain",
    "meaning": "يحتفظ بـ",
    "category": "Academic",
    "example": "The company aims to retain skilled workers."
  },
  {
    "word": "scenario",
    "meaning": "سيناريو؛ احتمال",
    "category": "Academic",
    "example": "This scenario is unlikely."
  },
  {
    "word": "seek",
    "meaning": "يسعى إلى؛ يطلب",
    "category": "Academic",
    "example": "People seek better opportunities."
  },
  {
    "word": "statistic",
    "meaning": "إحصائية",
    "category": "Academic",
    "example": "This statistic highlights the problem."
  },
  {
    "word": "structure",
    "meaning": "هيكل؛ بنية",
    "category": "Academic",
    "example": "The essay has a clear structure."
  },
  {
    "word": "subsequent",
    "meaning": "لاحق",
    "category": "Academic",
    "example": "Subsequent studies confirmed the result."
  },
  {
    "word": "subsidy",
    "meaning": "إعانة؛ دعم مالي",
    "category": "Academic",
    "example": "The government provides a subsidy for farmers."
  },
  {
    "word": "substitute",
    "meaning": "يستبدل؛ بديل",
    "category": "Academic",
    "example": "Public transport can substitute for private cars."
  },
  {
    "word": "sum",
    "meaning": "مجموع؛ مبلغ",
    "category": "Academic",
    "example": "The figures sum to 100."
  },
  {
    "word": "supplement",
    "meaning": "يكمل؛ مكمّل",
    "category": "Academic",
    "example": "Online resources supplement classroom teaching."
  },
  {
    "word": "survey",
    "meaning": "استطلاع؛ مسح",
    "category": "Academic",
    "example": "The survey included 2,000 participants."
  },
  {
    "word": "technique",
    "meaning": "تقنية؛ أسلوب",
    "category": "Academic",
    "example": "The technique improves accuracy."
  },
  {
    "word": "undergo",
    "meaning": "يخضع لـ",
    "category": "Academic",
    "example": "The city will undergo major changes."
  },
  {
    "word": "underlie",
    "meaning": "يكمن وراء؛ يشكّل أساسًا",
    "category": "Academic",
    "example": "Several factors underlie the decision."
  },
  {
    "word": "undertake",
    "meaning": "يتولى؛ يشرع في",
    "category": "Academic",
    "example": "The university undertook a major study."
  },
  {
    "word": "vary",
    "meaning": "يختلف؛ يتغير",
    "category": "Academic",
    "example": "Prices vary between regions."
  },
  {
    "word": "via",
    "meaning": "عن طريق؛ عبر",
    "category": "Academic",
    "example": "The data were collected via interviews."
  },
  {
    "word": "violate",
    "meaning": "ينتهك؛ يخالف",
    "category": "Academic",
    "example": "The company violated safety regulations."
  },
  {
    "word": "volume",
    "meaning": "حجم؛ كمية؛ مجلد",
    "category": "Academic",
    "example": "The volume of traffic has increased."
  },
  {
    "word": "welfare",
    "meaning": "رفاه؛ رعاية اجتماعية",
    "category": "Academic",
    "example": "The policy aims to improve child welfare."
  },
  {
    "word": "assess",
    "meaning": "يقيّم",
    "category": "Academic",
    "example": "Teachers assess students' progress."
  },
  {
    "word": "climb",
    "meaning": "يرتفع؛ يتسلق",
    "category": "Academic",
    "example": "The cost of housing continued to climb."
  },
  {
    "word": "compensate",
    "meaning": "يعوّض",
    "category": "Academic",
    "example": "Higher wages may compensate for longer hours."
  },
  {
    "word": "compete",
    "meaning": "يتنافس",
    "category": "Academic",
    "example": "Local firms compete with global brands."
  },
  {
    "word": "conduct",
    "meaning": "يجري؛ ينفذ",
    "category": "Academic",
    "example": "Researchers conducted a survey."
  },
  {
    "word": "consist",
    "meaning": "يتكوّن",
    "category": "Academic",
    "example": "The committee consists of five members."
  },
  {
    "word": "cope",
    "meaning": "يتعامل مع؛ يتكيف مع",
    "category": "Academic",
    "example": "Families struggle to cope with rising costs."
  },
  {
    "word": "determine",
    "meaning": "يحدد؛ يقرر",
    "category": "Academic",
    "example": "Several factors determine success."
  },
  {
    "word": "differ",
    "meaning": "يختلف",
    "category": "Academic",
    "example": "The results differ significantly."
  },
  {
    "word": "discourage",
    "meaning": "يثبّط؛ يثني عن",
    "category": "Academic",
    "example": "High costs discourage students from applying."
  },
  {
    "word": "dominate",
    "meaning": "يهيمن على",
    "category": "Academic",
    "example": "Cars dominate urban transport."
  },
  {
    "word": "estimate",
    "meaning": "يقدّر",
    "category": "Academic",
    "example": "Experts estimate the population at two million."
  },
  {
    "word": "examine",
    "meaning": "يفحص؛ يدرس",
    "category": "Academic",
    "example": "The report examines the causes of poverty."
  },
  {
    "word": "exceed",
    "meaning": "يتجاوز",
    "category": "Academic",
    "example": "Demand may exceed supply."
  },
  {
    "word": "exploit",
    "meaning": "يستغل؛ يوظف",
    "category": "Academic",
    "example": "Some firms exploit cheap labour."
  },
  {
    "word": "expose",
    "meaning": "يعرّض؛ يكشف",
    "category": "Academic",
    "example": "Children should not be exposed to harmful content."
  },
  {
    "word": "extend",
    "meaning": "يمدّد؛ يوسّع",
    "category": "Academic",
    "example": "The council plans to extend the service."
  },
  {
    "word": "facilitate",
    "meaning": "يسهّل",
    "category": "Academic",
    "example": "Technology can facilitate communication."
  },
  {
    "word": "forecast",
    "meaning": "يتنبأ؛ توقع",
    "category": "Academic",
    "example": "Analysts forecast slower growth."
  },
  {
    "word": "form",
    "meaning": "يشكّل؛ شكل",
    "category": "Academic",
    "example": "These activities form part of the curriculum."
  },
  {
    "word": "govern",
    "meaning": "يحكم؛ ينظّم",
    "category": "Academic",
    "example": "The rules govern how data are stored."
  },
  {
    "word": "imply",
    "meaning": "يعني ضمنًا؛ يشير إلى",
    "category": "Academic",
    "example": "The results imply a strong link."
  },
  {
    "word": "implement",
    "meaning": "ينفّذ",
    "category": "Academic",
    "example": "The government implemented new policies."
  },
  {
    "word": "incorporate",
    "meaning": "يدمج؛ يضمّن",
    "category": "Academic",
    "example": "Schools should incorporate digital skills."
  },
  {
    "word": "indicate",
    "meaning": "يشير إلى؛ يدل على",
    "category": "Academic",
    "example": "The figures indicate a steady rise."
  },
  {
    "word": "initiate",
    "meaning": "يبدأ؛ يطلق",
    "category": "Academic",
    "example": "The council initiated a new programme."
  },
  {
    "word": "invest",
    "meaning": "يستثمر",
    "category": "Academic",
    "example": "The country must invest in education."
  },
  {
    "word": "measure",
    "meaning": "يقيس؛ إجراء",
    "category": "Academic",
    "example": "The study measures levels of satisfaction."
  },
  {
    "word": "minimise",
    "meaning": "يقلل إلى الحد الأدنى",
    "category": "Academic",
    "example": "The design minimises energy use."
  },
  {
    "word": "occur",
    "meaning": "يحدث",
    "category": "Academic",
    "example": "Most accidents occur at night."
  },
  {
    "word": "overcome",
    "meaning": "يتغلب على",
    "category": "Academic",
    "example": "Training can help people overcome barriers."
  },
  {
    "word": "perform",
    "meaning": "يؤدي؛ ينفذ",
    "category": "Academic",
    "example": "The device performs several functions."
  },
  {
    "word": "persuade",
    "meaning": "يقنع",
    "category": "Academic",
    "example": "The evidence persuaded voters."
  },
  {
    "word": "preserve",
    "meaning": "يحافظ على؛ يصون",
    "category": "Academic",
    "example": "The law helps preserve historic buildings."
  },
  {
    "word": "promote",
    "meaning": "يعزز؛ يروّج",
    "category": "Academic",
    "example": "Schools should promote healthy habits."
  },
  {
    "word": "reflect",
    "meaning": "يعكس؛ يتأمل",
    "category": "Academic",
    "example": "The figures reflect wider social changes."
  },
  {
    "word": "reinforce",
    "meaning": "يعزز؛ يدعم",
    "category": "Academic",
    "example": "Feedback can reinforce good learning habits."
  },
  {
    "word": "remain",
    "meaning": "يبقى",
    "category": "Academic",
    "example": "The issue remains unresolved."
  },
  {
    "word": "result",
    "meaning": "ينتج؛ نتيجة",
    "category": "Academic",
    "example": "The changes resulted in lower costs."
  },
  {
    "word": "shift",
    "meaning": "يتحول؛ تغيير",
    "category": "Academic",
    "example": "Consumer preferences have shifted."
  },
  {
    "word": "stabilise",
    "meaning": "يستقر؛ يثبت",
    "category": "Academic",
    "example": "Prices began to stabilise."
  },
  {
    "word": "stimulate",
    "meaning": "يحفّز",
    "category": "Academic",
    "example": "Competition can stimulate innovation."
  },
  {
    "word": "strengthen",
    "meaning": "يقوّي؛ يعزز",
    "category": "Academic",
    "example": "Exercise can strengthen the heart."
  },
  {
    "word": "surge",
    "meaning": "يرتفع/يزداد فجأة؛ طفرة",
    "category": "Academic",
    "example": "Demand surged during the summer."
  },
  {
    "word": "survive",
    "meaning": "ينجو؛ يبقى حيًا",
    "category": "Academic",
    "example": "Few species survive in extreme conditions."
  },
  {
    "word": "sustain",
    "meaning": "يحافظ على؛ يدعم",
    "category": "Academic",
    "example": "The economy must sustain long-term growth."
  },
  {
    "word": "tackle",
    "meaning": "يعالج؛ يتصدى لـ",
    "category": "Academic",
    "example": "Governments must tackle air pollution."
  },
  {
    "word": "tend",
    "meaning": "يميل إلى؛ عادةً ما",
    "category": "Academic",
    "example": "Prices tend to rise in winter."
  },
  {
    "word": "undermine",
    "meaning": "يقوّض؛ يضعف",
    "category": "Academic",
    "example": "Corruption can undermine public trust."
  },
  {
    "word": "worsen",
    "meaning": "يزداد سوءًا؛ يفاقم",
    "category": "Academic",
    "example": "Traffic congestion may worsen."
  },
  {
    "word": "debate",
    "meaning": "يناقش؛ جدل",
    "category": "Academic",
    "example": "Experts continue to debate the issue."
  },
  {
    "word": "commute",
    "meaning": "يتنقل يوميًا للعمل/الدراسة",
    "category": "Transport",
    "example": "Many workers commute by train."
  },
  {
    "word": "relocate",
    "meaning": "ينتقل إلى مكان آخر",
    "category": "Academic",
    "example": "The company plans to relocate its offices."
  }
];