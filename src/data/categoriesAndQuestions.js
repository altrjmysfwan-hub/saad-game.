export const CATEGORIES = [
  { id: 'geography', name: 'الجغرافيا', icon: '🌍' },
  { id: 'capitals', name: 'عواصم الدول', icon: '🏛️' },
  { id: 'flags', name: 'أعلام الدول', icon: '🚩' },
  { id: 'history', name: 'التاريخ', icon: '📜' },
  { id: 'islamic_history', name: 'التاريخ الإسلامي', icon: '🕌' },
  { id: 'famous_people', name: 'الشخصيات المشهورة', icon: '👑' },
  { id: 'prophets', name: 'الأنبياء والرسل', icon: '✨' },
  { id: 'science', name: 'العلوم', icon: '🔬' },
  { id: 'physics', name: 'الفيزياء', icon: '⚡' },
  { id: 'chemistry', name: 'الكيمياء', icon: '🧪' },
  { id: 'math', name: 'الرياضيات', icon: '📐' },
  { id: 'biology', name: 'الأحياء', icon: '🧬' },
  { id: 'animals', name: 'الحيوانات', icon: '🦁' },
  { id: 'plants', name: 'النباتات', icon: '🌿' },
  { id: 'cars', name: 'السيارات', icon: '🚗' },
  { id: 'car_brands', name: 'ماركات السيارات', icon: '🏎️' },
  { id: 'sports', name: 'الرياضة', icon: '🏅' },
  { id: 'football', name: 'كرة القدم', icon: '⚽' },
  { id: 'clubs_teams', name: 'الأندية والمنتخبات', icon: '🏆' },
  { id: 'tech', name: 'التقنية', icon: '💻' },
  { id: 'inventions', name: 'الاختراعات', icon: '💡' },
  { id: 'space', name: 'الفضاء والكواكب', icon: '🪐' },
  { id: 'general_culture', name: 'الثقافة العامة', icon: '📚' },
  { id: 'arabic_lang', name: 'اللغة العربية', icon: '🖋️' },
  { id: 'proverbs', name: 'الأمثال والحكم', icon: '💬' },
  { id: 'riddles', name: 'الألغاز', icon: '🧩' },
  { id: 'food', name: 'الأطعمة والمأكولات', icon: '🍲' },
  { id: 'countries_cities', name: 'الدول والمدن', icon: '🗺️' },
  { id: 'currencies', name: 'العملات', icon: '💰' },
  { id: 'landmarks', name: 'المعالم السياحية', icon: '🗼' },
  { id: 'saudi_heritage', name: 'التراث السعودي', icon: '🌴' },
  { id: 'seas_rivers', name: 'البحار والأنهار', icon: '🌊' },
  { id: 'professions', name: 'المهن والحرف', icon: '🛠️' },
  { id: 'colors_shapes', name: 'الألوان والأشكال', icon: '🎨' },
  { id: 'literature', name: 'الأدب والشعر', icon: '📖' }
];

export const QUESTIONS_BANK = {
  geography: [
    {
      id: 'geo_1',
      prompt: 'اذكر دولة عربية تقع في قارة أفريقيا:',
      choices: ['مصر', 'السودان', 'المغرب', 'الجزائر', 'اليابان', 'البرازيل', 'تونس', 'فرنسا'],
      acceptedAnswers: [
        { canonical: 'مصر', aliases: ['جمهورية مصر العربية'] },
        { canonical: 'السودان', aliases: ['جمهورية السودان'] },
        { canonical: 'المغرب', aliases: ['المملكة المغربية'] },
        { canonical: 'الجزائر', aliases: ['الجمهورية الجزائرية'] },
        { canonical: 'تونس', aliases: ['الجمهورية التونسية'] },
        { canonical: 'ليبيا', aliases: ['دولة ليبيا'] },
        { canonical: 'موريتانيا', aliases: [] },
        { canonical: 'الصومال', aliases: [] },
        { canonical: 'جيبوتي', aliases: [] },
        { canonical: 'جزر القمر', aliases: [] }
      ]
    },
    {
      id: 'geo_2',
      prompt: 'اذكر إحدى قارات العالم السبع:',
      choices: ['آسيا', 'أفريقيا', 'أوروبا', 'أمريكا الشمالية', 'القطب الشمالي', 'أستراليا', 'أمريكا الجنوبية', 'جرينلاند'],
      acceptedAnswers: [
        { canonical: 'آسيا', aliases: ['اسيا', 'قارة آسيا'] },
        { canonical: 'أفريقيا', aliases: ['افريقيا', 'قارة أفريقيا'] },
        { canonical: 'أوروبا', aliases: ['اوروبا', 'قارة أوروبا'] },
        { canonical: 'أمريكا الشمالية', aliases: ['امريكا الشمالية'] },
        { canonical: 'أمريكا الجنوبية', aliases: ['امريكا الجنوبية'] },
        { canonical: 'أستراليا', aliases: ['استراليا', 'أوقيانوسيا'] },
        { canonical: 'القارة القطبية الجنوبية', aliases: ['أنتاركتيكا', 'انتاركتيكا'] }
      ]
    }
  ],
  capitals: [
    {
      id: 'cap_1',
      prompt: 'اذكر عاصمة دولة خليجية:',
      choices: ['الرياض', 'أبوظبي', 'الدوحة', 'الكويت', 'جدة', 'المنامة', 'مسقط', 'دبي'],
      acceptedAnswers: [
        { canonical: 'الرياض', aliases: ['رياض'] },
        { canonical: 'أبوظبي', aliases: ['ابوظبي', 'أبو ظبي', 'ابو ظبي'] },
        { canonical: 'الدوحة', aliases: ['دوحة'] },
        { canonical: 'الكويت', aliases: ['مدينة الكويت'] },
        { canonical: 'المنامة', aliases: ['منامة'] },
        { canonical: 'مسقط', aliases: [] }
      ]
    },
    {
      id: 'cap_2',
      prompt: 'اذكر عاصمة دولة أوروبية:',
      choices: ['باريس', 'لندن', 'مدريد', 'روما', 'برشلونة', 'برلين', 'ميونخ', 'إسطنبول'],
      acceptedAnswers: [
        { canonical: 'باريس', aliases: [] },
        { canonical: 'لندن', aliases: [] },
        { canonical: 'مدريد', aliases: [] },
        { canonical: 'روما', aliases: [] },
        { canonical: 'برلين', aliases: [] },
        { canonical: 'لشبونة', aliases: [] },
        { canonical: 'أمستردام', aliases: ['امستردام'] },
        { canonical: 'فيينا', aliases: [] },
        { canonical: 'أثينا', aliases: ['اثينا'] },
        { canonical: 'بروكسل', aliases: [] },
        { canonical: 'موسكو', aliases: [] }
      ]
    }
  ],
  flags: [
    {
      id: 'flg_1',
      prompt: 'اذكر دولة يحتوي علمها على اللون الأخضر بشكل واضح:',
      choices: ['السعودية', 'الجزائر', 'البرازيل', 'باكستان', 'اليابان', 'إيطاليا', 'الأرجنتين', 'كندا'],
      acceptedAnswers: [
        { canonical: 'السعودية', aliases: ['المملكة العربية السعودية'] },
        { canonical: 'الجزائر', aliases: [] },
        { canonical: 'البرازيل', aliases: [] },
        { canonical: 'باكستان', aliases: [] },
        { canonical: 'إيطاليا', aliases: ['ايطاليا'] },
        { canonical: 'المكسيك', aliases: [] },
        { canonical: 'الإمارات', aliases: ['الامارات'] },
        { canonical: 'الكويت', aliases: [] },
        { canonical: 'عمان', aliases: ['سلطنة عمان'] },
        { canonical: 'الأردن', aliases: ['الاردن'] },
        { canonical: 'المغرب', aliases: [] },
        { canonical: 'نيجيريا', aliases: [] }
      ]
    }
  ],
  history: [
    {
      id: 'his_1',
      prompt: 'اذكر حضارة إنسانية قديمة مشهورة:',
      choices: ['الحضارة الفرعونية', 'الحضارة البابلية', 'الحضارة الرومانية', 'الحضارة الأندلسية', 'الحضارة الفضائية', 'الحضارة الإغريقية', 'حضارة سبأ', 'الحضارة الفينيقية'],
      acceptedAnswers: [
        { canonical: 'الحضارة الفرعونية', aliases: ['الفرعونية', 'المصرية القديمة', 'الفراعنة'] },
        { canonical: 'الحضارة البابلية', aliases: ['بابل', 'بلاد الرافدين', 'السومرية', 'الآشورية'] },
        { canonical: 'الحضارة الرومانية', aliases: ['الرومان', 'روما القديمة'] },
        { canonical: 'الحضارة الإغريقية', aliases: ['اليونانية', 'الإغريق'] },
        { canonical: 'الحضارة الإسلامية', aliases: ['الأندلسية', 'العباسية', 'الأموية'] },
        { canonical: 'الحضارة الفينيقية', aliases: ['الفينيقيون'] },
        { canonical: 'حضارة سبأ', aliases: ['سبأ', 'حمير'] }
      ]
    }
  ],
  islamic_history: [
    {
      id: 'isl_1',
      prompt: 'اذكر أحد الخلفاء الراشدين أو الصحابة المبشرين بالجنة:',
      choices: ['أبو بكر الصديق', 'عمر بن الخطاب', 'عثمان بن عفان', 'علي بن أبي طالب', 'طارق بن زياد', 'طلحة بن عبيد الله', 'الزبير بن العوام', 'خالد بن الوليد'],
      acceptedAnswers: [
        { canonical: 'أبو بكر الصديق', aliases: ['ابو بكر', 'الصديق'] },
        { canonical: 'عمر بن الخطاب', aliases: ['عمر', 'الفاروق'] },
        { canonical: 'عثمان بن عفان', aliases: ['عثمان', 'ذو النورين'] },
        { canonical: 'علي بن أبي طالب', aliases: ['علي', 'علي بن ابي طالب'] },
        { canonical: 'طلحة بن عبيد الله', aliases: ['طلحة'] },
        { canonical: 'الزبير بن العوام', aliases: ['الزبير'] },
        { canonical: 'عبدالرحمن بن عوف', aliases: ['عبد الرحمن بن عوف'] },
        { canonical: 'سعد بن أبي وقاص', aliases: ['سعد بن ابي وقاص'] },
        { canonical: 'سعيد بن زيد', aliases: [] },
        { canonical: 'أبو عبيدة بن الجراح', aliases: ['ابو عبيدة'] }
      ]
    },
    {
      id: 'isl_2',
      prompt: 'اذكر غزوة أو معركة مشهورة في التاريخ الإسلامي:',
      choices: ['غزوة بدر', 'غزوة أحد', 'غزوة الخندق', 'معركة اليرموك', 'معركة القادسية', 'معركة حطين', 'حرب البسوس', 'معركة عين جالوت'],
      acceptedAnswers: [
        { canonical: 'غزوة بدر', aliases: ['بدر'] },
        { canonical: 'غزوة أحد', aliases: ['احد', 'أحد'] },
        { canonical: 'غزوة الخندق', aliases: ['الخندق', 'الأحزاب'] },
        { canonical: 'فتح مكة', aliases: [] },
        { canonical: 'غزوة تبوك', aliases: ['تبوك'] },
        { canonical: 'غزوة حنين', aliases: ['حنين'] },
        { canonical: 'معركة اليرموك', aliases: ['اليرموك'] },
        { canonical: 'معركة القادسية', aliases: ['القادسية'] },
        { canonical: 'معركة حطين', aliases: ['حطين'] },
        { canonical: 'معركة عين جالوت', aliases: ['عين جالوت'] }
      ]
    }
  ],
  famous_people: [
    {
      id: 'fam_1',
      prompt: 'اذكر عالماً مسلماً قديماً اشتهر في الطب أو الرياضيات أو الفلك:',
      choices: ['ابن سينا', 'الخوارزمي', 'ابن الهيثم', 'الرازي', 'نيوتن', 'جابر بن حيان', 'الإدريسي', 'أينشتاين'],
      acceptedAnswers: [
        { canonical: 'ابن سينا', aliases: [] },
        { canonical: 'الخوارزمي', aliases: ['محمد بن موسى الخوارزمي'] },
        { canonical: 'ابن الهيثم', aliases: ['الحسن بن الهيثم'] },
        { canonical: 'الرازي', aliases: ['أبو بكر الرازي'] },
        { canonical: 'جابر بن حيان', aliases: [] },
        { canonical: 'الإدريسي', aliases: ['الادريسي'] },
        { canonical: 'البيروني', aliases: [] },
        { canonical: 'ابن النفيس', aliases: [] },
        { canonical: 'الزهراوي', aliases: [] }
      ]
    }
  ],
  prophets: [
    {
      id: 'prp_1',
      prompt: 'اذكر نبياً من أنبياء أولي العزم من الرسل:',
      choices: ['نوح عليه السلام', 'إبراهيم عليه السلام', 'موسى عليه السلام', 'عيسى عليه السلام', 'يوسف عليه السلام', 'محمد صلى الله عليه وسلم', 'سليمان عليه السلام', 'يونس عليه السلام'],
      acceptedAnswers: [
        { canonical: 'محمد صلى الله عليه وسلم', aliases: ['محمد', 'نبينا محمد'] },
        { canonical: 'نوح عليه السلام', aliases: ['نوح'] },
        { canonical: 'إبراهيم عليه السلام', aliases: ['ابراهيم', 'إبراهيم'] },
        { canonical: 'موسى عليه السلام', aliases: ['موسى'] },
        { canonical: 'عيسى عليه السلام', aliases: ['عيسى'] }
      ]
    }
  ],
  science: [
    {
      id: 'sci_1',
      prompt: 'اذكر حالة من حالات المادة الفيزيائية:',
      choices: ['الصلبة', 'السائلة', 'الغازية', 'البلازما', 'المغناطيسية', 'الضوئية', 'الصوتية', 'الكهربائية'],
      acceptedAnswers: [
        { canonical: 'الصلبة', aliases: ['صلب', 'صلبة', 'الحالة الصلبة'] },
        { canonical: 'السائلة', aliases: ['سائل', 'سائلة', 'الحالة السائلة'] },
        { canonical: 'الغازية', aliases: ['غاز', 'غازية', 'الحالة الغازية'] },
        { canonical: 'البلازما', aliases: ['بلازما'] }
      ]
    }
  ],
  physics: [
    {
      id: 'phy_1',
      prompt: 'اذكر وحدة قياس فيزيائية معتمدة دولياً:',
      choices: ['المتر', 'الكيلوجرام', 'الثانية', 'الأمبير', 'اللتر', 'الكلفن', 'النيوتن', 'البوصة'],
      acceptedAnswers: [
        { canonical: 'المتر', aliases: ['متر'] },
        { canonical: 'الكيلوجرام', aliases: ['كيلوجرام', 'كيلوغرام'] },
        { canonical: 'الثانية', aliases: ['ثانية'] },
        { canonical: 'الأمبير', aliases: ['امبير'] },
        { canonical: 'الكلفن', aliases: ['كلفن'] },
        { canonical: 'النيوتن', aliases: ['نيوتن'] },
        { canonical: 'الجول', aliases: ['جول'] },
        { canonical: 'الواط', aliases: ['واط'] },
        { canonical: 'الفولت', aliases: ['فولت'] }
      ]
    }
  ],
  chemistry: [
    {
      id: 'chm_1',
      prompt: 'اذكر عنصراً كيميائياً من الجدول الدوري:',
      choices: ['الأكسجين', 'الهيدروجين', 'الذهب', 'الحديد', 'الماء', 'الكربون', 'الملح', 'النيتروجين'],
      acceptedAnswers: [
        { canonical: 'الأكسجين', aliases: ['اكسجين'] },
        { canonical: 'الهيدروجين', aliases: ['هيدروجين'] },
        { canonical: 'الذهب', aliases: ['ذهب'] },
        { canonical: 'الحديد', aliases: ['حديد'] },
        { canonical: 'الكربون', aliases: ['كربون'] },
        { canonical: 'النيتروجين', aliases: ['نيتروجين'] },
        { canonical: 'الفضة', aliases: ['فضة'] },
        { canonical: 'النحاس', aliases: ['نحاس'] },
        { canonical: 'الصوديوم', aliases: ['صوديوم'] },
        { canonical: 'الكالسيوم', aliases: ['كالسيوم'] }
      ]
    }
  ],
  math: [
    {
      id: 'mth_1',
      prompt: 'اذكر عدداً أولياً أقل من 20:',
      choices: ['2', '3', '5', '7', '9', '11', '15', '17'],
      acceptedAnswers: [
        { canonical: '2', aliases: ['اثنان', '٢'] },
        { canonical: '3', aliases: ['ثلاثة', '٣'] },
        { canonical: '5', aliases: ['خمسة', '٥'] },
        { canonical: '7', aliases: ['سبعة', '٧'] },
        { canonical: '11', aliases: ['احد عشر', '١١'] },
        { canonical: '13', aliases: ['ثلاثة عشر', '١٣'] },
        { canonical: '17', aliases: ['سبعة عشر', '١٧'] },
        { canonical: '19', aliases: ['تسعة عشر', '١٩'] }
      ]
    }
  ],
  biology: [
    {
      id: 'bio_1',
      prompt: 'اذكر عضواً رئيسياً في جسم الإنسان:',
      choices: ['القلب', 'الدماغ', 'الكبد', 'الرئتان', 'الشعر', 'الكلية', 'المعدة', 'الأظافر'],
      acceptedAnswers: [
        { canonical: 'القلب', aliases: ['قلب'] },
        { canonical: 'الدماغ', aliases: ['المخ', 'دماغ'] },
        { canonical: 'الكبد', aliases: ['كبد'] },
        { canonical: 'الرئتان', aliases: ['الرئة', 'رئة'] },
        { canonical: 'الكلية', aliases: ['الكلى', 'الكليتان'] },
        { canonical: 'المعدة', aliases: ['معدة'] },
        { canonical: 'البنكرياس', aliases: [] },
        { canonical: 'الطحال', aliases: [] }
      ]
    }
  ],
  animals: [
    {
      id: 'ani_1',
      prompt: 'اذكر حيواناً مفترساً من آكلات اللحوم:',
      choices: ['الأسد', 'النمر', 'الفهد', 'الذئب', 'الغزال', 'التمساح', 'الأرنب', 'الصقر'],
      acceptedAnswers: [
        { canonical: 'الأسد', aliases: ['اسد'] },
        { canonical: 'النمر', aliases: ['نمر'] },
        { canonical: 'الفهد', aliases: ['فهد'] },
        { canonical: 'الذئب', aliases: ['ذئب'] },
        { canonical: 'التمساح', aliases: ['تمساح'] },
        { canonical: 'الصقر', aliases: ['صقر'] },
        { canonical: 'النسر', aliases: ['نسر'] },
        { canonical: 'القرش', aliases: ['سمك القرش'] },
        { canonical: 'الدب', aliases: ['دب'] },
        { canonical: 'الضبع', aliases: ['ضبع'] }
      ]
    }
  ],
  plants: [
    {
      id: 'plt_1',
      prompt: 'اذكر شجرة مثمرة معروفة:',
      choices: ['النخيل', 'الزيتون', 'التفاح', 'البرتقال', 'الصبار', 'الرمان', 'التين', 'اللبان'],
      acceptedAnswers: [
        { canonical: 'النخيل', aliases: ['النخلة', 'نخل'] },
        { canonical: 'الزيتون', aliases: ['زيتون'] },
        { canonical: 'التفاح', aliases: ['تفاح'] },
        { canonical: 'البرتقال', aliases: ['برتقال'] },
        { canonical: 'الرمان', aliases: ['رمان'] },
        { canonical: 'التين', aliases: ['تين'] },
        { canonical: 'العنب', aliases: ['الكرمة'] },
        { canonical: 'الموز', aliases: ['موز'] },
        { canonical: 'المانجو', aliases: ['مانجو'] },
        { canonical: 'الليمون', aliases: ['ليمون'] }
      ]
    }
  ],
  cars: [
    {
      id: 'car_1',
      prompt: 'اذكر طراز سيارة سيدان مشهور:',
      choices: ['كامري', 'أكورد', 'سوناتا', 'ألتيما', 'لاندكروزر', 'تورس', 'باترول', 'كورولا'],
      acceptedAnswers: [
        { canonical: 'كامري', aliases: ['تويوتا كامري'] },
        { canonical: 'أكورد', aliases: ['اكورد', 'هوندا أكورد'] },
        { canonical: 'سوناتا', aliases: ['هيونداي سوناتا'] },
        { canonical: 'ألتيما', aliases: ['التيما', 'نيسان ألتيما'] },
        { canonical: 'تورس', aliases: ['فورد تورس'] },
        { canonical: 'كورولا', aliases: ['تويوتا كورولا'] },
        { canonical: 'ماكسيما', aliases: ['نيسان ماكسيما'] },
        { canonical: 'أزيرا', aliases: ['ازيرا'] },
        { canonical: 'إلنترا', aliases: ['النترا'] },
        { canonical: 'أفالون', aliases: ['افالون'] }
      ]
    }
  ],
  car_brands: [
    {
      id: 'cbr_1',
      prompt: 'اذكر شركة سيارات يابانية:',
      choices: ['تويوتا', 'نيسان', 'هوندا', 'مازدا', 'فورد', 'لكزس', 'هيونداي', 'ميتسوبيشي'],
      acceptedAnswers: [
        { canonical: 'تويوتا', aliases: [] },
        { canonical: 'نيسان', aliases: [] },
        { canonical: 'هوندا', aliases: [] },
        { canonical: 'مازدا', aliases: [] },
        { canonical: 'لكزس', aliases: [] },
        { canonical: 'ميتسوبيشي', aliases: [] },
        { canonical: 'سوبارو', aliases: [] },
        { canonical: 'سوزوكي', aliases: [] },
        { canonical: 'إنفينيتي', aliases: ['انفينيتي'] }
      ]
    }
  ],
  sports: [
    {
      id: 'spt_1',
      prompt: 'اذكر رياضة أولمبية جماعية أو فردية:',
      choices: ['السباحة', 'ألعاب القوى', 'كرة السلة', 'التنس', 'الشطرنج', 'الجمباز', 'الملاكمة', 'البلوت'],
      acceptedAnswers: [
        { canonical: 'السباحة', aliases: ['سباحة'] },
        { canonical: 'ألعاب القوى', aliases: ['الجري', 'العدو'] },
        { canonical: 'كرة السلة', aliases: ['السلة'] },
        { canonical: 'التنس', aliases: ['تنس'] },
        { canonical: 'الجمباز', aliases: ['جمباز'] },
        { canonical: 'الملاكمة', aliases: ['ملاكمة'] },
        { canonical: 'كرة القدم', aliases: [] },
        { canonical: 'كرة اليد', aliases: [] },
        { canonical: 'الكرة الطائرة', aliases: ['الطائرة'] },
        { canonical: 'الرماية', aliases: [] }
      ]
    }
  ],
  football: [
    {
      id: 'ftb_1',
      prompt: 'اذكر لاعباً فاز بجائزة الكرة الذهبية (البالون دور):',
      choices: ['ليونيل ميسي', 'كريستيانو رونالدو', 'كريم بنزيما', 'لوكا مودريتش', 'نيمار', 'زين الدين زيدان', 'كيليان مبابي', 'رونالدينيو'],
      acceptedAnswers: [
        { canonical: 'ليونيل ميسي', aliases: ['ميسي'] },
        { canonical: 'كريستيانو رونالدو', aliases: ['رونالدو', 'كريستيانو'] },
        { canonical: 'كريم بنزيما', aliases: ['بنزيما'] },
        { canonical: 'لوكا مودريتش', aliases: ['مودريتش'] },
        { canonical: 'زين الدين زيدان', aliases: ['زيدان'] },
        { canonical: 'رونالدينيو', aliases: [] },
        { canonical: 'كاكا', aliases: [] },
        { canonical: 'رودري', aliases: [] },
        { canonical: 'رونالدو الظاهرة', aliases: ['الظاهرة'] }
      ]
    }
  ],
  clubs_teams: [
    {
      id: 'clb_1',
      prompt: 'اذكر نادياً سعودياً يلعب في دوري روشن للمحترفين:',
      choices: ['الهلال', 'النصر', 'الأهلي', 'الاتحاد', 'ريال مدريد', 'الشباب', 'التعاون', 'برشلونة'],
      acceptedAnswers: [
        { canonical: 'الهلال', aliases: ['نادي الهلال'] },
        { canonical: 'النصر', aliases: ['نادي النصر'] },
        { canonical: 'الأهلي', aliases: ['الاهلي', 'نادي الأهلي'] },
        { canonical: 'الاتحاد', aliases: ['نادي الاتحاد'] },
        { canonical: 'الشباب', aliases: ['نادي الشباب'] },
        { canonical: 'التعاون', aliases: ['نادي التعاون'] },
        { canonical: 'الفتح', aliases: [] },
        { canonical: 'الاتفاق', aliases: [] },
        { canonical: 'القادسية', aliases: [] }
      ]
    }
  ],
  tech: [
    {
      id: 'tch_1',
      prompt: 'اذكر نظام تشغيل للهواتف الذكية أو الحواسيب:',
      choices: ['أندرويد', 'آي أو إس', 'ويندوز', 'ماك أو إس', 'فوتوشوب', 'لينكس', 'واتساب', 'كروم'],
      acceptedAnswers: [
        { canonical: 'أندرويد', aliases: ['اندرويد', 'android'] },
        { canonical: 'آي أو إس', aliases: ['ios', 'ايفون'] },
        { canonical: 'ويندوز', aliases: ['windows'] },
        { canonical: 'ماك أو إس', aliases: ['ماك', 'macos'] },
        { canonical: 'لينكس', aliases: ['linux', 'أوبونتو'] }
      ]
    }
  ],
  inventions: [
    {
      id: 'inv_1',
      prompt: 'اذكر اختراعاً غيّر تاريخ البشرية في الاتصالات أو النقل:',
      choices: ['الهاتف', 'الطائرة', 'السيارة', 'الإنترنت', 'الجبل', 'المصباح الكهربائي', 'القمر', 'الراديو'],
      acceptedAnswers: [
        { canonical: 'الهاتف', aliases: ['التلفون', 'الجوال'] },
        { canonical: 'الطائرة', aliases: ['الطيران'] },
        { canonical: 'السيارة', aliases: [] },
        { canonical: 'الإنترنت', aliases: ['الانترنت', 'الشبكة العنكبوتية'] },
        { canonical: 'المصباح الكهربائي', aliases: ['المصباح', 'الكهرباء'] },
        { canonical: 'الراديو', aliases: ['المذياع'] },
        { canonical: 'التلفاز', aliases: ['التلفزيون'] },
        { canonical: 'القطار', aliases: [] }
      ]
    }
  ],
  space: [
    {
      id: 'spc_1',
      prompt: 'اذكر كوكباً من كواكب المجموعة الشمسية:',
      choices: ['المريخ', 'المشتري', 'زحل', 'الأرض', 'القمر', 'الزهرة', 'الشمس', 'عطارد'],
      acceptedAnswers: [
        { canonical: 'عطارد', aliases: [] },
        { canonical: 'الزهرة', aliases: ['زهرة'] },
        { canonical: 'الأرض', aliases: ['الارض'] },
        { canonical: 'المريخ', aliases: ['مريخ'] },
        { canonical: 'المشتري', aliases: ['مشتري'] },
        { canonical: 'زحل', aliases: [] },
        { canonical: 'أورانوس', aliases: ['اورانوس'] },
        { canonical: 'نبتون', aliases: [] }
      ]
    }
  ],
  general_culture: [
    {
      id: 'gen_1',
      prompt: 'اذكر شهراً من الأشهر الهجرية:',
      choices: ['محرم', 'رمضان', 'شوال', 'ذو الحجة', 'يناير', 'رجب', 'شعبان', 'أكتوبر'],
      acceptedAnswers: [
        { canonical: 'محرم', aliases: ['المحرم'] },
        { canonical: 'صفر', aliases: [] },
        { canonical: 'ربيع الأول', aliases: ['ربيع الاول'] },
        { canonical: 'ربيع الآخر', aliases: ['ربيع الثاني'] },
        { canonical: 'جمادى الأولى', aliases: ['جمادى الاولى'] },
        { canonical: 'جمادى الآخرة', aliases: ['جمادى الثانية'] },
        { canonical: 'رجب', aliases: [] },
        { canonical: 'شعبان', aliases: [] },
        { canonical: 'رمضان', aliases: [] },
        { canonical: 'شوال', aliases: [] },
        { canonical: 'ذو القعدة', aliases: ['ذي القعدة'] },
        { canonical: 'ذو الحجة', aliases: ['ذي الحجة'] }
      ]
    }
  ],
  arabic_lang: [
    {
      id: 'arb_1',
      prompt: 'اذكر علامة من علامات الترقيم في اللغة العربية:',
      choices: ['الفاصلة', 'النقطة', 'علامة الاستفهام', 'علامة التعجب', 'الهمزة', 'النقطتان الرأسيتان', 'الشدة', 'القوسان'],
      acceptedAnswers: [
        { canonical: 'الفاصلة', aliases: ['فاصلة'] },
        { canonical: 'النقطة', aliases: ['نقطة'] },
        { canonical: 'علامة الاستفهام', aliases: ['الاستفهام'] },
        { canonical: 'علامة التعجب', aliases: ['التعجب'] },
        { canonical: 'النقطتان الرأسيتان', aliases: ['نقطتان'] },
        { canonical: 'الفاصلة المنقوطة', aliases: [] },
        { canonical: 'القوسان', aliases: ['الأقواس'] },
        { canonical: 'علامتا التنصيص', aliases: ['التنصيص'] }
      ]
    }
  ],
  proverbs: [
    {
      id: 'prv_1',
      prompt: 'اذكر حيواناً يُضرب به المثل في صفة مشهورة (مثل: أسرع من... أو أحذر من...):',
      choices: ['الأسد', 'الثعلب', 'النملة', 'الغراب', 'الطاولة', 'الجمل', 'الحصان', 'الكتاب'],
      acceptedAnswers: [
        { canonical: 'الأسد', aliases: ['اسد'] },
        { canonical: 'الثعلب', aliases: ['ثعلب'] },
        { canonical: 'النملة', aliases: ['نملة'] },
        { canonical: 'الغراب', aliases: ['غراب'] },
        { canonical: 'الجمل', aliases: ['جمل', 'الإبل'] },
        { canonical: 'الحصان', aliases: ['الخيل', 'الفرس'] },
        { canonical: 'الذئب', aliases: ['ذئب'] },
        { canonical: 'السلحفاة', aliases: ['سلحفاة'] },
        { canonical: 'النعامة', aliases: ['نعامة'] }
      ]
    }
  ],
  riddles: [
    {
      id: 'rdl_1',
      prompt: 'اذكر شيئاً له عقارب ولا يلدغ أو له أسنان ولا يعض:',
      choices: ['الساعة', 'المشط', 'المنشار', 'المفتاح', 'الوسادة', 'الشوكة', 'الكتاب', 'الكوب'],
      acceptedAnswers: [
        { canonical: 'الساعة', aliases: ['ساعة', 'ساعة الحائط', 'ساعة اليد'] },
        { canonical: 'المشط', aliases: ['مشط'] },
        { canonical: 'المنشار', aliases: ['منشار'] },
        { canonical: 'المفتاح', aliases: ['مفتاح'] },
        { canonical: 'الشوكة', aliases: ['شوكة'] }
      ]
    }
  ],
  food: [
    {
      id: 'fod_1',
      prompt: 'اذكر أكلة شعبية خليجية أو عربية مشهورة:',
      choices: ['الكبسة', 'المندي', 'الجريش', 'المنسف', 'البيتزا', 'الكشري', 'السوشي', 'الهريس'],
      acceptedAnswers: [
        { canonical: 'الكبسة', aliases: ['كبسة'] },
        { canonical: 'المندي', aliases: ['مندي'] },
        { canonical: 'الجريش', aliases: ['جريش'] },
        { canonical: 'المنسف', aliases: ['منسف'] },
        { canonical: 'الكشري', aliases: ['كشري'] },
        { canonical: 'الهريس', aliases: ['هريس'] },
        { canonical: 'المظبي', aliases: ['مظبي'] },
        { canonical: 'الحنيذ', aliases: ['حنيذ'] },
        { canonical: 'المقلوبة', aliases: ['مقلوبة'] },
        { canonical: 'المعصوب', aliases: ['معصوب'] }
      ]
    }
  ],
  countries_cities: [
    {
      id: 'cty_1',
      prompt: 'اذكر مدينة سعودية رئيسية:',
      choices: ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'دبي', 'الدمام', 'القاهرة', 'أبها'],
      acceptedAnswers: [
        { canonical: 'الرياض', aliases: [] },
        { canonical: 'جدة', aliases: [] },
        { canonical: 'مكة المكرمة', aliases: ['مكة'] },
        { canonical: 'المدينة المنورة', aliases: ['المدينة'] },
        { canonical: 'الدمام', aliases: [] },
        { canonical: 'أبها', aliases: ['ابها'] },
        { canonical: 'الطائف', aliases: ['الطايف'] },
        { canonical: 'تبوك', aliases: [] },
        { canonical: 'الخبر', aliases: [] },
        { canonical: 'حائل', aliases: ['حايل'] },
        { canonical: 'بريدة', aliases: [] },
        { canonical: 'ينبع', aliases: [] }
      ]
    }
  ],
  currencies: [
    {
      id: 'cur_1',
      prompt: 'اذكر عملة رسمية لدولة عربية أو عالمية:',
      choices: ['الريال السعودي', 'الدرهم الإماراتي', 'الدينار الكويتي', 'الدولار الأمريكي', 'الذهب', 'اليورو', 'الفضة', 'الجنيه المصري'],
      acceptedAnswers: [
        { canonical: 'الريال السعودي', aliases: ['الريال', 'ريال'] },
        { canonical: 'الدرهم الإماراتي', aliases: ['الدرهم', 'درهم'] },
        { canonical: 'الدينار الكويتي', aliases: ['الدينار', 'دينار'] },
        { canonical: 'الدولار الأمريكي', aliases: ['الدولار', 'دولار'] },
        { canonical: 'اليورو', aliases: ['يورو'] },
        { canonical: 'الجنيه المصري', aliases: ['الجنيه', 'جنيه'] },
        { canonical: 'الجنيه الإسترليني', aliases: ['الباوند'] },
        { canonical: 'الين الياباني', aliases: ['الين'] }
      ]
    }
  ],
  landmarks: [
    {
      id: 'lnd_1',
      prompt: 'اذكر معلماً سياحياً أو تاريخياً شهيراً في العالم:',
      choices: ['برج خليفة', 'أهرامات الجيزة', 'برج إيفل', 'تاج محل', 'سور الصين العظيم', 'مدائن صالح', 'بحر العرب', 'نهر الأمازون'],
      acceptedAnswers: [
        { canonical: 'برج خليفة', aliases: [] },
        { canonical: 'أهرامات الجيزة', aliases: ['الأهرامات', 'اهرامات مصر'] },
        { canonical: 'برج إيفل', aliases: ['برج ايفل'] },
        { canonical: 'تاج محل', aliases: [] },
        { canonical: 'سور الصين العظيم', aliases: ['سور الصين'] },
        { canonical: 'مدائن صالح', aliases: ['الحجر', 'العلا'] },
        { canonical: 'البتراء', aliases: [] },
        { canonical: 'الكولوسيوم', aliases: [] }
      ]
    }
  ],
  saudi_heritage: [
    {
      id: 'shg_1',
      prompt: 'اذكر عنصراً من عناصر التراث أو الضيافة السعودية الأصيلة:',
      choices: ['القهوة السعودية', 'العرضة السعودية', 'الدلة', 'البشت', 'السدو', 'المبخرة', 'البيتزا', 'الكيمونو'],
      acceptedAnswers: [
        { canonical: 'القهوة السعودية', aliases: ['القهوة العربية', 'القهوة'] },
        { canonical: 'العرضة السعودية', aliases: ['العرضة'] },
        { canonical: 'الدلة', aliases: ['دلة القهوة'] },
        { canonical: 'البشت', aliases: ['المشلح'] },
        { canonical: 'السدو', aliases: ['حياكة السدو'] },
        { canonical: 'المبخرة', aliases: ['العود', 'البخور'] },
        { canonical: 'التمر', aliases: ['التمور'] },
        { canonical: 'الشماغ', aliases: ['الغترة', 'العقال'] }
      ]
    }
  ],
  seas_rivers: [
    {
      id: 'sea_1',
      prompt: 'اذكر بحراً أو نهراً مشهوراً في الوطن العربي أو العالم:',
      choices: ['البحر الأحمر', 'نهر النيل', 'الخليج العربي', 'البحر الأبيض المتوسط', 'نهر دجلة', 'نهر الفرات', 'جبل طويق', 'صحراء الربع الخالي'],
      acceptedAnswers: [
        { canonical: 'البحر الأحمر', aliases: ['البحر الاحمر'] },
        { canonical: 'نهر النيل', aliases: ['النيل'] },
        { canonical: 'الخليج العربي', aliases: [] },
        { canonical: 'البحر الأبيض المتوسط', aliases: ['البحر المتوسط'] },
        { canonical: 'نهر دجلة', aliases: ['دجلة'] },
        { canonical: 'نهر الفرات', aliases: ['الفرات'] },
        { canonical: 'البحر الميت', aliases: [] },
        { canonical: 'نهر الأمازون', aliases: ['الامازون'] }
      ]
    }
  ],
  professions: [
    {
      id: 'prf_1',
      prompt: 'اذكر مهنة طبية أو هندسية أو تعليمية:',
      choices: ['طبيب', 'مهندس', 'معلم', 'صيدلي', 'ممرض', 'معماري', 'طالب', 'طفل'],
      acceptedAnswers: [
        { canonical: 'طبيب', aliases: ['دكتور', 'جراح'] },
        { canonical: 'مهندس', aliases: ['مهندس مدني', 'مهندس برمجيات'] },
        { canonical: 'معلم', aliases: ['مدرس', 'أستاذ'] },
        { canonical: 'صيدلي', aliases: [] },
        { canonical: 'ممرض', aliases: ['ممرضة'] },
        { canonical: 'معماري', aliases: ['مهندس معماري'] }
      ]
    }
  ],
  colors_shapes: [
    {
      id: 'clr_1',
      prompt: 'اذكر شكلاً هندسياً ثنائي الأبعاد:',
      choices: ['المربع', 'المثلث', 'الدائرة', 'المستطيل', 'المكعب', 'المعين', 'الكرة', 'السداسي'],
      acceptedAnswers: [
        { canonical: 'المربع', aliases: ['مربع'] },
        { canonical: 'المثلث', aliases: ['مثلث'] },
        { canonical: 'الدائرة', aliases: ['دائرة'] },
        { canonical: 'المستطيل', aliases: ['مستطيل'] },
        { canonical: 'المعين', aliases: ['معين'] },
        { canonical: 'السداسي', aliases: ['مسدس', 'شكل سداسي'] },
        { canonical: 'شبه المنحرف', aliases: [] }
      ]
    }
  ],
  literature: [
    {
      id: 'lit_1',
      prompt: 'اذكر شاعراً عربياً مشهوراً من العصر الجاهلي أو الإسلامي أو العباسي:',
      choices: ['المتنبي', 'امرؤ القيس', 'عنترة بن شداد', 'أبو تمام', 'البحتري', 'الأصمعي', 'ابن بطوطة', 'سيبويه'],
      acceptedAnswers: [
        { canonical: 'المتنبي', aliases: ['أبو الطيب المتنبي'] },
        { canonical: 'امرؤ القيس', aliases: ['امرئ القيس'] },
        { canonical: 'عنترة بن شداد', aliases: ['عنترة'] },
        { canonical: 'أبو تمام', aliases: ['ابو تمام'] },
        { canonical: 'البحتري', aliases: [] },
        { canonical: 'أبو العلاء المعري', aliases: ['المعري'] },
        { canonical: 'حسان بن ثابت', aliases: [] },
        { canonical: 'زهير بن أبي سلمى', aliases: [] }
      ]
    }
  ]
};

export function getQuestionForCategory(categoryId, usedIds = []) {
  const pool = QUESTIONS_BANK[categoryId] || QUESTIONS_BANK.general_culture;
  const unused = pool.filter((q) => !usedIds.includes(q.id));
  const candidates = unused.length > 0 ? unused : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
