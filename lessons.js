(function () {
  const DEFAULT_STAGE = "المرحلة الابتدائية";
  const DEFAULT_GRADE = "الصف الخامس الابتدائي";

  const rawLessons = [
    // ================= اللغة العربية =================
    {
      id: "01-arabic-u1-l1",
      file: "arabic/01-Arabic-U1-L1.html",
      title: "الدرس الأول (الاستماع): سِرُّ الحياة",
      description: "اختبار شامل على الوحدة الأولى (نيلُنا أمانةٌ) والدرس الأول (الاستماع: سِرُّ الحياة) وتدريباته.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الأول",
      questionsCount: 16,
      badge: "الوحدة الأولى"
    },
    {
      id: "02-arabic-u1-l2",
      file: "arabic/02-Arabic-U1-L2.html",
      title: "الدرس الثاني (القراءة): لم ألوّث ماء النهر",
      description: "اختبار شامل للنص القرائي والمفردات والجذور اللغوية، والمفعول به، وهمزة القطع وألف الوصل، والرسالة الرسمية.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الثاني",
      questionsCount: 22,
      badge: "الوحدة الأولى"
    },
    {
      id: "03-arabic-u1-l3",
      file: "arabic/03-Arabic-U1-L3.html",
      title: "الدرس الثالث (القراءة): بطل حل المشكلات",
      description: "اختبار شامل لخطوات حل المشكلات والمفردات والجذور اللغوية، وعلامة نصب المفعول به المفرد وجمع التكسير، وهمزة القطع وألف الوصل، والرسالة الرسمية.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الثالث",
      questionsCount: 22,
      badge: "الوحدة الأولى"
    },
    {
      id: "04-arabic-u1-l4",
      file: "arabic/04-Arabic-U1-L4.html",
      title: "الدرس الرابع (النص الشعري) - الوحدة الأولى",
      description: "اختبار شامل للنص الشعري ومفرداته والجماليات والتعبيرات المجازية والترادف.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الرابع",
      questionsCount: 12,
      badge: "الوحدة الأولى"
    },
    {
      id: "05-arabic-u1-review",
      file: "arabic/05-Arabic-U1-Review.html",
      title: "تقييم الوحدة الأولى - اللغة العربية",
      description: "تقييم شامل لمهارات الوحدة الأولى: الاستماع، والتعبير الكتابي، والقراءة المتحررة، والنص الشعري، والقواعد النحوية، والخط، والإملاء.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "تقييم الوحدة",
      questionsCount: 14,
      badge: "الوحدة الأولى"
    },
    {
      id: "06-arabic-u1-stories",
      file: "arabic/06-Arabic-U1-Stories.html",
      title: "قصص الوحدة الأولى - اللغة العربية",
      description: "اختبار شامل لقصة التوعية وقصة القراءة مع الأسرة في الوحدة الأولى.",
      subject: "اللغة العربية",
      unit: "الوحدة الأولى",
      lesson: "قصص الوحدة",
      questionsCount: 12,
      badge: "الوحدة الأولى"
    },

    // الوحدة الثانية: فن التواصل
    {
      id: "07-arabic-u2-l1",
      file: "arabic/07-Arabic-U2-L1.html",
      title: "الدرس الأول (الاستماع): حوار مع المجتمع",
      description: "اختبار نص الاستماع «حوار مع المجتمع» وأهمية التواصل الإيجابي واحترام الآخرين.",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "الدرس الأول",
      questionsCount: 10,
      badge: "الوحدة الثانية"
    },
    {
      id: "08-arabic-u2-l2",
      file: "arabic/08-Arabic-U2-L2.html",
      title: "الدرس الثاني (القراءة): كيف نتواصل؟",
      description: "اختبار درس «كيف نتواصل؟» والمفردات والجذور، والمثنى، والهمزة المتطرفة على السطر، والرسالة الرسمية.",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "الدرس الثاني",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "09-arabic-u2-l3",
      file: "arabic/09-Arabic-U2-L3.html",
      title: "الدرس الثالث (القراءة): رسالة عبر الأثير",
      description: "اختبار درس «رسالة عبر الأثير» والمفردات والجذور، وجمع المذكر السالم وجمع المؤنث السالم، والهمزة المتطرفة، وكتابة اليوميات.",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "الدرس الثالث",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "10-arabic-u2-l4",
      file: "arabic/10-Arabic-U2-L4.html",
      title: "الدرس الرابع (النص الشعري): أَغْلَى هَدِيَّةٍ",
      description: "اختبار النص الشعري «أَغْلَى هَدِيَّةٍ» ومفرداته والترادف والتضاد والتعبيرات المجازية.",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "الدرس الرابع",
      questionsCount: 12,
      badge: "الوحدة الثانية"
    },
    {
      id: "11-arabic-u2-review",
      file: "arabic/11-Arabic-U2-Review.html",
      title: "تقييم الوحدة الثانية: فن التواصل",
      description: "تقييم شامل لمهارات الوحدة الثانية: الاستماع، والتعبير الكتابي، والقراءة المتحررة، والنص الشعري، والقواعد النحوية، والخط، والإملاء.",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "تقييم الوحدة",
      questionsCount: 14,
      badge: "الوحدة الثانية"
    },
    {
      id: "12-arabic-u2-stories",
      file: "arabic/12-Arabic-U2-Stories.html",
      title: "قصص الوحدة الثانية: ثقتي أقوى من السخرية والسر أمانة",
      description: "اختبار شامل لقصة التوعية «ثقتي أقوى من السخرية» وقصة القراءة مع الأسرة «السر أمانة».",
      subject: "اللغة العربية",
      unit: "الوحدة الثانية: فن التواصل",
      lesson: "قصص الوحدة",
      questionsCount: 14,
      badge: "الوحدة الثانية"
    },

    // الوحدة الثالثة: جمال الاختلاف
    {
      id: "13-arabic-u3-l1",
      file: "arabic/13-Arabic-U3-L1.html",
      title: "الدرس الأول (الاستماع): التَّنَوُّعُ حَيَاةٌ",
      description: "اختبار نص الاستماع «التَّنَوُّعُ حَيَاةٌ» وأهمية التنوع والاختلاف واحترام الآراء لتحقيق التعايش بسلام.",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "الدرس الأول",
      questionsCount: 10,
      badge: "الوحدة الثالثة"
    },
    {
      id: "14-arabic-u3-l2",
      file: "arabic/14-Arabic-U3-L2.html",
      title: "الدرس الثاني (القراءة): كَيْفَ يُصْبِحُ الْعَالَمُ أَجْمَلَ؟",
      description: "اختبار درس «كَيْفَ يُصْبِحُ الْعَالَمُ أَجْمَلَ؟» ومقارنة الأجنحة، والمفعول لأجله، والهمزة المتطرفة على الألف، والرسالة الرسمية.",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "الدرس الثاني",
      questionsCount: 20,
      badge: "الوحدة الثالثة"
    },
    {
      id: "15-arabic-u3-l3",
      file: "arabic/15-Arabic-U3-L3.html",
      title: "الدرس الثالث (القراءة): حَائِرٌ أَمَامَ مَحَلِّ الزُّهُورِ",
      description: "اختبار درس «حَائِرٌ أَمَامَ مَحَلِّ الزُّهُورِ» والحقيقة والرأي، وإعراب ظرفي الزمان والمكان، والهمزة المتطرفة على الألف، وكتابة اليوميات.",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "الدرس الثالث",
      questionsCount: 20,
      badge: "الوحدة الثالثة"
    },
    {
      id: "16-arabic-u3-l4",
      file: "arabic/16-Arabic-U3-L4.html",
      title: "الدرس الرابع (النص الشعري): جَمَالُ التَّنَوُّعِ",
      description: "اختبار النص الشعري «جَمَالُ التَّنَوُّعِ» للشاعر محمد عرب صالح ومفرداته وجمالياته والموازنة بين الأبيات.",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "الدرس الرابع",
      questionsCount: 12,
      badge: "الوحدة الثالثة"
    },
    {
      id: "17-arabic-u3-review",
      file: "arabic/17-Arabic-U3-Review.html",
      title: "تقييم الوحدة الثالثة: جمال الاختلاف",
      description: "تقييم شامل لمهارات الوحدة الثالثة: الاستماع، والتعبير الكتابي، والقراءة المتحررة، والنص الشعري، والقواعد النحوية، والخط، والإملاء.",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "تقييم الوحدة",
      questionsCount: 14,
      badge: "الوحدة الثالثة"
    },
    {
      id: "18-arabic-u3-stories",
      file: "arabic/18-Arabic-U3-Stories.html",
      title: "قصص الوحدة الثالثة: الاختيار الصعب وأصدقاء رغم الاختلاف",
      description: "اختبار شامل لقصة التوعية «الاختيار الصعب» وقصة القراءة مع الأسرة «أصدقاء رغم الاختلاف».",
      subject: "اللغة العربية",
      unit: "الوحدة الثالثة: جمال الاختلاف",
      lesson: "قصص الوحدة",
      questionsCount: 12,
      badge: "الوحدة الثالثة"
    },

    // ================= الدراسات الاجتماعية =================
    {
      id: "01-social-u1-l1",
      file: "social/01-Social-U1-L1.html",
      title: "الدرس الأول: موقع مصر الفلكي",
      description: "شبكة الإحداثيات، خطوط الطول وفروق التوقيت، دوائر العرض، وموقع مصر الفلكي.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الأول",
      questionsCount: 20,
      badge: "الوحدة الأولى"
    },
    {
      id: "02-social-u1-l2",
      file: "social/02-Social-U1-L2.html",
      title: "الدرس الثاني: مظاهر سطح مصر",
      description: "وادي النيل والدلتا ومنخفض الفيوم، الصحراء الغربية والشرقية، سيناء، وعوامل تشكيل السطح.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الثاني",
      questionsCount: 20,
      badge: "الوحدة الأولى"
    },
    {
      id: "03-social-u1-l3",
      file: "social/03-Social-U1-L3.html",
      title: "الدرس الثالث: مناخ مصر",
      description: "الطقس والمناخ، العوامل المؤثرة، الفصول المناخية الأربعة، والأقاليم المناخية.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الثالث",
      questionsCount: 20,
      badge: "الوحدة الأولى"
    },
    {
      id: "04-social-u1-l4",
      file: "social/04-Social-U1-L4.html",
      title: "الدرس الرابع: النباتات الطبيعية والحيوانات البرية",
      description: "الحياة النباتية والحيوانية في بيئات مصر، أهميتها، الأخطار المهددة، وجهود الدولة.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الأولى",
      lesson: "الدرس الرابع",
      questionsCount: 20,
      badge: "الوحدة الأولى"
    },
    {
      id: "05-social-u1-assessment",
      file: "social/05-Unit1-Assessment.html",
      title: "تقييم الوحدة الأولى: مصر موقع متميز وطبيعة متنوعة",
      description: "تقييم شامل لكل دروس الوحدة الأولى الأربعة مع أسئلة اختيار متعدد وصواب وخطأ.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الأولى",
      lesson: "تقييم الوحدة",
      questionsCount: 25,
      badge: "الوحدة الأولى"
    },
    {
      id: "06-social-u2-l1",
      file: "social/06-Social-U2-L1.html",
      title: "الدرس الأول: عوامل قيام الحضارة المصرية القديمة",
      description: "العوامل الطبيعية والبشرية لقيام الحضارة المصرية القديمة، مجالاتها، ومقياس النيل.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثانية",
      lesson: "الدرس الأول",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "07-social-u2-l2",
      file: "social/07-Social-U2-L2.html",
      title: "الدرس الثاني: حياة المصري القديم «عصور ما قبل التاريخ»",
      description: "عصور ما قبل التاريخ، العصور الحجرية وعصر المعادن، عصر ما قبل الأسرات، ومملكتا الشمال والجنوب.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثانية",
      lesson: "الدرس الثاني",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "08-social-u2-l3",
      file: "social/08-Social-U2-L3.html",
      title: "الدرس الثالث: حياة المصري القديم «العصور التاريخية»",
      description: "العصر العتيق، عصر الدولة القديمة، عصر الدولة الوسطى والهكسوس، وعصر الدولة الحديثة.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثانية",
      lesson: "الدرس الثالث",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "09-social-u2-l4",
      file: "social/09-Social-U2-L4.html",
      title: "الدرس الرابع: مصر في عصري البطالمة والرومان",
      description: "الإسكندر الأكبر، دولة البطالمة، دولة الرومان، أسباب سقوطهما، والفتح الإسلامي.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثانية",
      lesson: "الدرس الرابع",
      questionsCount: 20,
      badge: "الوحدة الثانية"
    },
    {
      id: "10-social-u2-assessment",
      file: "social/10-Unit2-Assessment.html",
      title: "تقييم الوحدة الثانية: الحضارة المصرية القديمة",
      description: "تقييم شامل لكل دروس الوحدة الثانية الأربعة مع أسئلة اختيار متعدد وصواب وخطأ.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثانية",
      lesson: "تقييم الوحدة",
      questionsCount: 25,
      badge: "الوحدة الثانية"
    },
    {
      id: "11-social-u3-l1",
      file: "social/11-Social-U3-L1.html",
      title: "الدرس الأول: الثروة المعدنية ومصادر الطاقة",
      description: "مناطق استخراج المعادن واستخداماتها، ومصادر الطاقة المتجددة وغير المتجددة، ودور الدولة والمواطنين.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثالثة",
      lesson: "الدرس الأول",
      questionsCount: 20,
      badge: "الوحدة الثالثة"
    },
    {
      id: "12-social-u3-l2",
      file: "social/12-Social-U3-L2.html",
      title: "الدرس الثاني: موارد المياه",
      description: "موارد المياه العذبة والمالحة، استخداماتها، مشكلات المياه، ودور الدولة والمواطنين.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثالثة",
      lesson: "الدرس الثاني",
      questionsCount: 20,
      badge: "الوحدة الثالثة"
    },
    {
      id: "13-social-u3-l3",
      file: "social/13-Social-U3-L3.html",
      title: "الدرس الثالث: المشروعات القومية (رؤية مصر للمستقبل)",
      description: "رؤية مصر 2030 والتنمية المستدامة، المشروعات الزراعية والسمكية والمدن الجديدة، النقل وقناة السويس الجديدة، ومشروعات الطاقة والمبادرات.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثالثة",
      lesson: "الدرس الثالث",
      questionsCount: 20,
      badge: "الوحدة الثالثة"
    },
    {
      id: "14-social-u3-assessment",
      file: "social/14-Unit3-Assessment.html",
      title: "تقييم الوحدة الثالثة: كنوز مصر",
      description: "تقييم شامل لكل دروس الوحدة الثالثة الثلاثة مع أسئلة اختيار متعدد وصواب وخطأ.",
      subject: "الدراسات الاجتماعية",
      unit: "الوحدة الثالثة",
      lesson: "تقييم الوحدة",
      questionsCount: 25,
      badge: "الوحدة الثالثة"
    },
    {
      id: "15-social-first-term-review",
      file: "social/15-First-Term-General-Review.html",
      title: "مراجعة عامة على الفصل الدراسي الأول",
      description: "مراجعة شاملة لكل وحدات الفصل الدراسي الأول مع أسئلة اختيار متعدد وصواب وخطأ.",
      subject: "الدراسات الاجتماعية",
      unit: "مراجعة عامة",
      lesson: "الفصل الدراسي الأول",
      questionsCount: 30,
      badge: "مراجعة عامة"
    },

    // ================= (Science) - Chapter 1 =================
    {
      id: "01-science-ch1-l1",
      file: "science/01-science-ch1-l1.html",
      title: "1-1 Bones and Muscles",
      description: "اختبار تفاعلي حول انقباض وانبساط عضلات الذراع والمفاصل وحركة الجسم.",
      subject: "Science",
      unit: "Chapter 1: Bones and Muscles",
      lesson: "1-1",
      questionsCount: 7,
      badge: "Chapter 1"
    },
    {
      id: "02-science-ch1-l2",
      file: "science/02-science-ch1-l2.html",
      title: "1-2 Structure of Bones",
      description: "اختبار تفاعلي حول وظائف العظام والمفاصل والغضروف وحركة المفاصل وتدريبات الدرس.",
      subject: "Science",
      unit: "Chapter 1: Bones and Muscles",
      lesson: "1-2",
      questionsCount: 10,
      badge: "Chapter 1"
    },
    {
      id: "03-science-ch1-l3",
      file: "science/03-science-ch1-l3.html",
      title: "1-3 Whole Body Skeleton",
      description: "اختبار تفاعلي حول الهيكل العظمي والجمجمة والقفص الصدري والعمود الفقري وحماية الأعضاء.",
      subject: "Science",
      unit: "Chapter 1: Bones and Muscles",
      lesson: "1-3",
      questionsCount: 7,
      badge: "Chapter 1"
    },
    {
      id: "04-science-ch1-l4",
      file: "science/04-science-ch1-l4.html",
      title: "1-4 Animal Bodies",
      description: "اختبار تفاعلي حول تشابه واختلاف عظام وعضلات الحيوانات مع الإنسان وتدريبات الدرس.",
      subject: "Science",
      unit: "Chapter 1: Bones and Muscles",
      lesson: "1-4",
      questionsCount: 10,
      badge: "Chapter 1"
    },
    {
      id: "05-science-ch1-enrichment",
      file: "science/05-science-ch1-enrichment.html",
      title: "Enrichment Corner: Biomechanics of \"The Camel\"",
      description: "اختبار إثرائي حول تكيفات الجمل الحركية والوسائد والسنام في الصحراء.",
      subject: "Science",
      unit: "Chapter 1: Bones and Muscles",
      lesson: "Enrichment",
      questionsCount: 7,
      badge: "Chapter 1"
    },

    // ================= (Science) - Chapter 2 =================
    {
      id: "07-science-ch2-l1",
      file: "science/07-science-ch2-l1.html",
      title: "2-1 Changes over a Year",
      description: "اختبار تفاعلي حول دورة النبات السنوية وتغير نموه حسب درجات الحرارة الموسمية وإنتاج البذور.",
      subject: "Science",
      unit: "Chapter 2: Changes in the Seasons",
      lesson: "2-1",
      questionsCount: 7,
      badge: "Chapter 2"
    },
    {
      id: "08-science-ch2-l2",
      file: "science/08-science-ch2-l2.html",
      title: "2-2 Animals and Temperature",
      description: "اختبار تفاعلي حول تأثير الحرارة على نشاط الحيوانات والبيات الشتوي والطيور المهاجرة شتاءً.",
      subject: "Science",
      unit: "Chapter 2: Changes in the Seasons",
      lesson: "2-2",
      questionsCount: 7,
      badge: "Chapter 2"
    },
    {
      id: "09-science-ch2-review",
      file: "science/09-science-ch2-review.html",
      title: "Chapter 2 Review: Changes in the Seasons",
      description: "اختبار مراجعة شامل على الشابتر الثاني بالكامل يشمل درسي الفصل وتدريبات Try وExercise.",
      subject: "Science",
      unit: "Chapter 2: Changes in the Seasons",
      lesson: "Chapter Review",
      questionsCount: 10,
      badge: "Chapter 2"
    },
    {
      id: "10-science-ch2-enrichment",
      file: "science/10-science-ch2-enrichment.html",
      title: "Enrichment Corner: Desert Wisdom, Fennec Fox & Traditional Clothes",
      description: "اختبار إثرائي حول تكيف ثعلب الفنك مع الحرارة وتصميم الجلابية التقليدية لتدوير الهواء.",
      subject: "Science",
      unit: "Chapter 2: Changes in the Seasons",
      lesson: "Enrichment",
      questionsCount: 7,
      badge: "Chapter 2"
    },

    // ================= (Science) - Chapter 3 =================
    {
      id: "11-science-ch3-l1",
      file: "science/11-science-ch3-l1.html",
      title: "3-1 Inside the Seed",
      description: "اختبار تفاعلي حول إنبات البذور والفلقة وتخزين النشا والجنين واختبار اليود.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "3-1",
      questionsCount: 7,
      badge: "Chapter 3"
    },
    {
      id: "12-science-ch3-l2",
      file: "science/12-science-ch3-l2.html",
      title: "3-2 Water and Germination",
      description: "اختبار تفاعلي حول مقارنة الظروف وتثبيت المتغيرات ودور الماء في إنبات البذور.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "3-2",
      questionsCount: 7,
      badge: "Chapter 3"
    },
    {
      id: "13-science-ch3-l3",
      file: "science/13-science-ch3-l3.html",
      title: "3-3 Air and Germination",
      description: "اختبار تفاعلي حول حاجة البذور للهواء للإنبات وتجربة غمر البذور بالماء.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "3-3",
      questionsCount: 7,
      badge: "Chapter 3"
    },
    {
      id: "14-science-ch3-l4",
      file: "science/14-science-ch3-l4.html",
      title: "3-4 Temperature and Germination",
      description: "اختبار تفاعلي حول أثر درجة الحرارة المناسبة والدفء ومقارنة المكان الدافئ بالثلاجة.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "3-4",
      questionsCount: 7,
      badge: "Chapter 3"
    },
    {
      id: "15-science-ch3-l5",
      file: "science/15-science-ch3-l5.html",
      title: "3-5 Summary of Germination",
      description: "اختبار تفاعلي حول شروط الإنبات الثلاثة وعوامل النمو بعد الإنبات ونتائج التجارب.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "3-5",
      questionsCount: 7,
      badge: "Chapter 3"
    },
    {
      id: "16-science-ch3-review",
      file: "science/16-science-ch3-review.html",
      title: "Chapter 3 Review: Conditions for Germination",
      description: "اختبار مراجعة شامل على الشابتر الثالث بالكامل يشمل جميع الدروس وتدريبات Try وExercise والبذور المألوفة.",
      subject: "Science",
      unit: "Chapter 3: Conditions for Germination",
      lesson: "Chapter Review",
      questionsCount: 12,
      badge: "Chapter 3"
    },

    // ================= (Science) - Chapter 4 =================
    {
      id: "17-science-ch4-l1",
      file: "science/17-science-ch4-l1.html",
      title: "4-1 Sunlight and Growth",
      description: "اختبار تفاعلي حول دور ضوء الشمس في صنع الغذاء ونمو النبات وتثبيت العوامل في التجارب.",
      subject: "Science",
      unit: "Chapter 4: Conditions for Growth",
      lesson: "4-1",
      questionsCount: 7,
      badge: "Chapter 4"
    },
    {
      id: "18-science-ch4-l2",
      file: "science/18-science-ch4-l2.html",
      title: "4-2 Fertilizer and Growth",
      description: "اختبار تفاعلي حول أثر السماد والعناصر الغذائية في التربة على نمو النبات وزيادة طوله وحجمه.",
      subject: "Science",
      unit: "Chapter 4: Conditions for Growth",
      lesson: "4-2",
      questionsCount: 7,
      badge: "Chapter 4"
    },
    {
      id: "19-science-ch4-review",
      file: "science/19-science-ch4-review.html",
      title: "Chapter 4 Review: Conditions for Growth",
      description: "اختبار مراجعة شامل على الشابتر الرابع بالكامل يشمل درسي الفصل وتدريبات Try وExercise.",
      subject: "Science",
      unit: "Chapter 4: Conditions for Growth",
      lesson: "Chapter Review",
      questionsCount: 9,
      badge: "Chapter 4"
    },
    {
      id: "20-science-ch3-ch4-enrichment",
      file: "science/20-science-ch3-ch4-enrichment.html",
      title: "Enrichment Corner (Ch 3 & 4): The \"Magic Seeds\"",
      description: "اختبار إثرائي مدمج للشابتر 3 و4 حول البذور القديمة وسكونها وطمي النيل الغني بالعناصر الغذائية.",
      subject: "Science",
      unit: "Chapter 4: Conditions for Growth",
      lesson: "Enrichment",
      questionsCount: 7,
      badge: "Chapter 4"
    },

    // ================= (Science) - Chapter 5 =================
    {
      id: "21-science-ch5-l1",
      file: "science/21-science-ch5-l1.html",
      title: "5-1 Structure of a Luffa Flower",
      description: "اختبار تفاعلي حول الفرق بين الأزهار المذكرة والمؤنثة في اللوف والقرع والسداة والمدقة وحبوب اللقاح.",
      subject: "Science",
      unit: "Chapter 5: From Flower to Fruit",
      lesson: "5-1",
      questionsCount: 7,
      badge: "Chapter 5"
    },
    {
      id: "22-science-ch5-l2",
      file: "science/22-science-ch5-l2.html",
      title: "5-2 How to Use a Microscope",
      description: "اختبار تفاعلي حول أجزاء المجهر وتحضير الشرائح وخطوات التركيز وحساب التكبير ومجال الرؤية.",
      subject: "Science",
      unit: "Chapter 5: From Flower to Fruit",
      lesson: "5-2",
      questionsCount: 8,
      badge: "Chapter 5"
    },
    {
      id: "23-science-ch5-l3",
      file: "science/23-science-ch5-l3.html",
      title: "5-3 Pollination and How Fruits Grow",
      description: "اختبار تفاعلي حول عملية التلقيح ودور الحشرات ونمو الثمار والبذور ومصير الأزهار غير الملقحة.",
      subject: "Science",
      unit: "Chapter 5: From Flower to Fruit",
      lesson: "5-3",
      questionsCount: 7,
      badge: "Chapter 5"
    },
    {
      id: "24-science-ch5-review",
      file: "science/24-science-ch5-review.html",
      title: "Chapter 5 Review: From Flower to Fruit",
      description: "اختبار مراجعة شامل على الشابتر الخامس بالكامل ويشمل تدريبات Try وExercise وReview & Practice.",
      subject: "Science",
      unit: "Chapter 5: From Flower to Fruit",
      lesson: "Chapter Review",
      questionsCount: 12,
      badge: "Chapter 5"
    },

    // ================= (Science) - Chapter 6 =================
    {
      id: "25-science-ch6-l1",
      file: "science/25-science-ch6-l1.html",
      title: "6-1 Lesson 1",
      description: "اختبار تفاعلي على الدرس الأول من الشابتر السادس لمادة العلوم.",
      subject: "Science",
      unit: "Chapter 6: Human Growth and Reproduction",
      lesson: "6-1",
      questionsCount: 7,
      badge: "Chapter 6"
    },
    {
      id: "26-science-ch6-l2",
      file: "science/26-science-ch6-l2.html",
      title: "6-2 Lesson 2",
      description: "اختبار تفاعلي على الدرس الثاني من الشابتر السادس لمادة العلوم.",
      subject: "Science",
      unit: "Chapter 6: Human Growth and Reproduction",
      lesson: "6-2",
      questionsCount: 7,
      badge: "Chapter 6"
    },
    {
      id: "27-science-ch6-l3",
      file: "science/27-science-ch6-l3.html",
      title: "6-3 Lesson 3",
      description: "اختبار تفاعلي على الدرس الثالث من الشابتر السادس لمادة العلوم.",
      subject: "Science",
      unit: "Chapter 6: Human Growth and Reproduction",
      lesson: "6-3",
      questionsCount: 7,
      badge: "Chapter 6"
    },
    {
      id: "28-science-ch6-review",
      file: "science/28-science-ch6-review.html",
      title: "Chapter 6 Review",
      description: "اختبار مراجعة شامل على الشابتر السادس لمادة العلوم.",
      subject: "Science",
      unit: "Chapter 6: Human Growth and Reproduction",
      lesson: "Chapter Review",
      questionsCount: 10,
      badge: "Chapter 6"
    },

    // ================= (Science) - Chapter 7 =================
    {
      id: "29-science-ch7-l1",
      file: "science/29-science-ch7-l1.html",
      title: "7-1 Animals that Give Birth to Babies",
      description: "اختبار تفاعلي حول الحيوانات التي تلد وتطعم صغارها الحليب ونمو القطط وأهمية التكاثر.",
      subject: "Science",
      unit: "Chapter 7: Animal Growth and Reproduction",
      lesson: "7-1",
      questionsCount: 7,
      badge: "Chapter 7"
    },
    {
      id: "30-science-ch7-l2",
      file: "science/30-science-ch7-l2.html",
      title: "7-2 Animals that Lay Eggs",
      description: "اختبار تفاعلي حول تكاثر الأسماك بالبيض والفقس وسبب وضع أعداد كبيرة من البيض في الماء.",
      subject: "Science",
      unit: "Chapter 7: Animal Growth and Reproduction",
      lesson: "7-2",
      questionsCount: 6,
      badge: "Chapter 7"
    },
    {
      id: "31-science-ch7-l3",
      file: "science/31-science-ch7-l3.html",
      title: "7-3 Comparing Animals and Preserving the Species",
      description: "اختبار تفاعلي حول مقارنة الحيوانات والمحميات الطبيعية وأمثلتها في مصر مثل رأس محمد والصحراء البيضاء.",
      subject: "Science",
      unit: "Chapter 7: Animal Growth and Reproduction",
      lesson: "7-3",
      questionsCount: 7,
      badge: "Chapter 7"
    },
    {
      id: "32-science-ch7-review",
      file: "science/32-science-ch7-review.html",
      title: "Chapter 7 Review: Animal Growth and Reproduction",
      description: "اختبار مراجعة شامل على الشابتر السابع بالكامل ويشمل تدريبات Try وExercise.",
      subject: "Science",
      unit: "Chapter 7: Animal Growth and Reproduction",
      lesson: "Chapter Review",
      questionsCount: 11,
      badge: "Chapter 7"
    },

    // ================= (Science) - Chapter 8 =================
    {
      id: "33-science-ch8-l1",
      file: "science/33-science-ch8-l1.html",
      title: "8-1 Clouds and Weather",
      description: "اختبار تفاعلي حول مقياس الغطاء السحابي من 0 إلى 8 وتحديد الطقس المشمس أو الغائم أو الممطر/الثلجي.",
      subject: "Science",
      unit: "Chapter 8: Changes in Weather",
      lesson: "8-1",
      questionsCount: 7,
      badge: "Chapter 8"
    },
    {
      id: "34-science-ch8-l2",
      file: "science/34-science-ch8-l2.html",
      title: "8-2 Cloud Movement",
      description: "اختبار تفاعلي حول اتجاه حركة الغيوم من الغرب إلى الشرق واستخدام النقاط المرجعية والبوصلة للتنبؤ بالطقس.",
      subject: "Science",
      unit: "Chapter 8: Changes in Weather",
      lesson: "8-2",
      questionsCount: 7,
      badge: "Chapter 8"
    },
    {
      id: "35-science-ch8-l3",
      file: "science/35-science-ch8-l3.html",
      title: "8-3 Weather Forecast",
      description: "اختبار تفاعلي حول صور الأقمار الاصطناعية والرادار الجوي وقراءة طقس مصر والخماسين وبخار الماء قرب النيل.",
      subject: "Science",
      unit: "Chapter 8: Changes in Weather",
      lesson: "8-3",
      questionsCount: 8,
      badge: "Chapter 8"
    },
    {
      id: "36-science-ch8-review",
      file: "science/36-science-ch8-review.html",
      title: "Chapter 8 Review: Changes in Weather",
      description: "اختبار مراجعة شامل على الشابتر الثامن بالكامل ويشمل تدريبات Try وExercise.",
      subject: "Science",
      unit: "Chapter 8: Changes in Weather",
      lesson: "Chapter Review",
      questionsCount: 10,
      badge: "Chapter 8"
    },

    // ================= (Science) - Chapter 9 =================
    {
      id: "37-science-ch9-l1",
      file: "science/37-science-ch9-l1.html",
      title: "9-1 Water Evaporation",
      description: "اختبار تفاعلي حول تبخر الماء إلى بخار غير مرئي والعوامل التي تزيد سرعة التبخر وجفاف الغسيل والبرك.",
      subject: "Science",
      unit: "Chapter 9: Water Cycle",
      lesson: "9-1",
      questionsCount: 7,
      badge: "Chapter 9"
    },
    {
      id: "38-science-ch9-l2",
      file: "science/38-science-ch9-l2.html",
      title: "9-2 Water in the Air",
      description: "اختبار تفاعلي حول تكثف بخار الماء عند التبريد وتكون قطرات الماء على الأسطح الباردة في الهواء.",
      subject: "Science",
      unit: "Chapter 9: Water Cycle",
      lesson: "9-2",
      questionsCount: 7,
      badge: "Chapter 9"
    },
    {
      id: "39-science-ch9-l3",
      file: "science/39-science-ch9-l3.html",
      title: "9-3 Where Does Water Go?",
      description: "اختبار تفاعلي حول دورة الماء المستمرة وحرارة الشمس وتكون الغيوم والأمطار وجريان الأنهار.",
      subject: "Science",
      unit: "Chapter 9: Water Cycle",
      lesson: "9-3",
      questionsCount: 6,
      badge: "Chapter 9"
    },
    {
      id: "40-science-ch9-review",
      file: "science/40-science-ch9-review.html",
      title: "Chapter 9 Review: Water Cycle",
      description: "اختبار مراجعة شامل على الشابتر التاسع بالكامل ويشمل تدريبات Try وExercise.",
      subject: "Science",
      unit: "Chapter 9: Water Cycle",
      lesson: "Chapter Review",
      questionsCount: 10,
      badge: "Chapter 9"
    },
    {
      id: "41-science-ch9-enrichment",
      file: "science/41-science-ch9-enrichment.html",
      title: "Chapter 9 Enrichment Corner: The Nile's Water Cycle",
      description: "اختبار ركن الإثراء حول التبخر في مصر وتكثف الندى ليلاً ورحلة المياه إلى النيل والسد العالي.",
      subject: "Science",
      unit: "Chapter 9: Water Cycle",
      lesson: "Enrichment Corner",
      questionsCount: 6,
      badge: "Chapter 9"
    },

    // ================= (Science) - Inquiry Skills =================
    {
      id: "42-science-inquiry-fair-tests",
      file: "science/42-science-inquiry-fair-tests.html",
      title: "How to Do Science: Fair Tests",
      description: "اختبار تفاعلي حول إجراء الاختبار العادل بتغيير متغير واحد فقط وتثبيت باقي العوامل.",
      subject: "Science",
      unit: "Scientific Inquiry Skills",
      lesson: "Fair Tests",
      questionsCount: 6,
      badge: "Inquiry Skills"
    },
    {
      id: "43-science-inquiry-microscope",
      file: "science/43-science-inquiry-microscope.html",
      title: "How to Use Observation Tools: The Microscope (Review)",
      description: "اختبار تفاعلي حول أجزاء المجهر وخطوات تشغيله الصحيحة وحماية الشريحة والعدسة.",
      subject: "Science",
      unit: "Scientific Inquiry Skills",
      lesson: "The Microscope",
      questionsCount: 7,
      badge: "Inquiry Skills"
    },
    {
      id: "44-science-inquiry-tracking-changes",
      file: "science/44-science-inquiry-tracking-changes.html",
      title: "Recording Observations and Experiments: Tracking Changes",
      description: "اختبار تفاعلي حول تتبع التغيرات بالرسوم البيانية ومراقبة نمو النبات واختبار النشا باليود.",
      subject: "Science",
      unit: "Scientific Inquiry Skills",
      lesson: "Tracking Changes",
      questionsCount: 6,
      badge: "Inquiry Skills"
    },
    {
      id: "45-science-inquiry-cycle",
      file: "science/45-science-inquiry-cycle.html",
      title: "How to Do Science (Scientific Inquiry Cycle)",
      description: "اختبار تفاعلي حول الخطوات الست لدورة الاستقصاء العلمي ونصائح الاختبار العادل.",
      subject: "Science",
      unit: "Scientific Inquiry Skills",
      lesson: "Inquiry Cycle",
      questionsCount: 7,
      badge: "Inquiry Skills"
    }
  ];

  window.QUIZ_LESSONS = rawLessons.map((item) => ({
    ...item,
    stage: String(item.stage || DEFAULT_STAGE).trim(),
    grade: String(item.grade || DEFAULT_GRADE).trim()
  }));
})();
