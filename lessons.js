// lessons.js — HeroQuizzes
// يضم جميع الصفوف من KG1 وKG2، ومن الأول إلى السادس الابتدائي، ومن الأول إلى الثالث الإعدادي

const ALL_GRADES = [
  // المرحلة التمهيدية (KG1 & KG2)
  { stage: "kg1", stageLabel: "KG1", stageGroup: "kg" },
  { stage: "kg2", stageLabel: "KG2", stageGroup: "kg" },

  // المرحلة الابتدائية (من الأول إلى السادس)
  { stage: "grade1", stageLabel: "الصف الأول الابتدائي", stageGroup: "primary" },
  { stage: "grade2", stageLabel: "الصف الثاني الابتدائي", stageGroup: "primary" },
  { stage: "grade3", stageLabel: "الصف الثالث الابتدائي", stageGroup: "primary" },
  { stage: "grade4", stageLabel: "الصف الرابع الابتدائي", stageGroup: "primary" },
  { stage: "grade5", stageLabel: "الصف الخامس الابتدائي", stageGroup: "primary" },
  { stage: "grade6", stageLabel: "الصف السادس الابتدائي", stageGroup: "primary" },

  // المرحلة الإعدادية (من الأول إلى الثالث)
  { stage: "prep1", stageLabel: "الصف الأول الإعدادي", stageGroup: "prep" },
  { stage: "prep2", stageLabel: "الصف الثاني الإعدادي", stageGroup: "prep" },
  { stage: "prep3", stageLabel: "الصف الثالث الإعدادي", stageGroup: "prep" }
];

const LESSONS = [
  // ==========================================
  // الصف الخامس الابتدائي — اللغة العربية (grade5/arabic/)
  // ==========================================
  {
    id: "g5-01-arabic-u1-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "الدرس الأول - الوحدة الأولى",
    path: "grade5/arabic/01-Arabic-U1-L1.html"
  },
  {
    id: "g5-02-arabic-u1-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "الدرس الثاني - الوحدة الأولى",
    path: "grade5/arabic/02-Arabic-U1-L2.html"
  },
  {
    id: "g5-03-arabic-u1-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "الدرس الثالث - الوحدة الأولى",
    path: "grade5/arabic/03-Arabic-U1-L3.html"
  },
  {
    id: "g5-04-arabic-u1-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "الدرس الرابع - الوحدة الأولى",
    path: "grade5/arabic/04-Arabic-U1-L4.html"
  },
  {
    id: "g5-05-arabic-u1-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "مراجعة الوحدة الأولى",
    path: "grade5/arabic/05-Arabic-U1-Review.html"
  },
  {
    id: "g5-06-arabic-u1-stories",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى",
    title: "قصص الوحدة الأولى",
    path: "grade5/arabic/06-Arabic-U1-Stories.html"
  },
  {
    id: "g5-07-arabic-u2-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الأول - الوحدة الثانية",
    path: "grade5/arabic/07-Arabic-U2-L1.html"
  },
  {
    id: "g5-08-arabic-u2-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الثاني - الوحدة الثانية",
    path: "grade5/arabic/08-Arabic-U2-L2.html"
  },
  {
    id: "g5-09-arabic-u2-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الثالث - الوحدة الثانية",
    path: "grade5/arabic/09-Arabic-U2-L3.html"
  },
  {
    id: "g5-10-arabic-u2-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الرابع - الوحدة الثانية",
    path: "grade5/arabic/10-Arabic-U2-L4.html"
  },
  {
    id: "g5-11-arabic-u2-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "مراجعة الوحدة الثانية",
    path: "grade5/arabic/11-Arabic-U2-Review.html"
  },
  {
    id: "g5-12-arabic-u2-stories",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "قصص الوحدة الثانية",
    path: "grade5/arabic/12-Arabic-U2-Stories.html"
  },
  {
    id: "g5-13-arabic-u3-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الأول - الوحدة الثالثة",
    path: "grade5/arabic/13-Arabic-U3-L1.html"
  },
  {
    id: "g5-14-arabic-u3-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثاني - الوحدة الثالثة",
    path: "grade5/arabic/14-Arabic-U3-L2.html"
  },
  {
    id: "g5-15-arabic-u3-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثالث - الوحدة الثالثة",
    path: "grade5/arabic/15-Arabic-U3-L3.html"
  },
  {
    id: "g5-16-arabic-u3-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الرابع - الوحدة الثالثة",
    path: "grade5/arabic/16-Arabic-U3-L4.html"
  },
  {
    id: "g5-17-arabic-u3-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "مراجعة الوحدة الثالثة",
    path: "grade5/arabic/17-Arabic-U3-Review.html"
  },
  {
    id: "g5-18-arabic-u3-stories",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "قصص الوحدة الثالثة",
    path: "grade5/arabic/18-Arabic-U3-Stories.html"
  },

  // ==========================================
  // الصف الخامس الابتدائي — العلوم (grade5/science/)
  // ==========================================
  {
    id: "g5-01-science-ch1-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Lesson 1",
    path: "grade5/science/01-science-ch1-l1.html"
  },
  {
    id: "g5-02-science-ch1-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Lesson 2",
    path: "grade5/science/02-science-ch1-l2.html"
  },
  {
    id: "g5-03-science-ch1-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Lesson 3",
    path: "grade5/science/03-science-ch1-l3.html"
  },
  {
    id: "g5-04-science-ch1-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Lesson 4",
    path: "grade5/science/04-science-ch1-l4.html"
  },
  {
    id: "g5-05-science-ch1-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Review",
    path: "grade5/science/05-science-ch1-review.html"
  },
  {
    id: "g5-06-science-ch1-enrichment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-1",
    title: "Chapter 1 - Enrichment",
    path: "grade5/science/06-science-ch1-enrichment.html"
  },
  {
    id: "g5-07-science-ch2-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-2",
    title: "Chapter 2 - Lesson 1",
    path: "grade5/science/07-science-ch2-l1.html"
  },
  {
    id: "g5-08-science-ch2-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-2",
    title: "Chapter 2 - Lesson 2",
    path: "grade5/science/08-science-ch2-l2.html"
  },
  {
    id: "g5-09-science-ch2-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-2",
    title: "Chapter 2 - Review",
    path: "grade5/science/09-science-ch2-review.html"
  },
  {
    id: "g5-10-science-ch2-enrichment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-2",
    title: "Chapter 2 - Enrichment",
    path: "grade5/science/10-science-ch2-enrichment.html"
  },
  {
    id: "g5-11-science-ch3-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Lesson 1",
    path: "grade5/science/11-science-ch3-l1.html"
  },
  {
    id: "g5-12-science-ch3-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Lesson 2",
    path: "grade5/science/12-science-ch3-l2.html"
  },
  {
    id: "g5-13-science-ch3-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Lesson 3",
    path: "grade5/science/13-science-ch3-l3.html"
  },
  {
    id: "g5-14-science-ch3-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Lesson 4",
    path: "grade5/science/14-science-ch3-l4.html"
  },
  {
    id: "g5-15-science-ch3-l5",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Lesson 5",
    path: "grade5/science/15-science-ch3-l5.html"
  },
  {
    id: "g5-16-science-ch3-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3",
    title: "Chapter 3 - Review",
    path: "grade5/science/16-science-ch3-review.html"
  },
  {
    id: "g5-17-science-ch4-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-4",
    title: "Chapter 4 - Lesson 1",
    path: "grade5/science/17-science-ch4-l1.html"
  },
  {
    id: "g5-18-science-ch4-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-4",
    title: "Chapter 4 - Lesson 2",
    path: "grade5/science/18-science-ch4-l2.html"
  },
  {
    id: "g5-19-science-ch4-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-4",
    title: "Chapter 4 - Review",
    path: "grade5/science/19-science-ch4-review.html"
  },
  {
    id: "g5-20-science-ch3-4-enrichment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-3-4",
    title: "Chapters 3 & 4 - Enrichment",
    path: "grade5/science/20-science-ch3&4-enrichment.html"
  },
  {
    id: "g5-21-science-ch5-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-5",
    title: "Chapter 5 - Lesson 1",
    path: "grade5/science/21-science-ch5-l1.html"
  },
  {
    id: "g5-22-science-ch5-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-5",
    title: "Chapter 5 - Lesson 2",
    path: "grade5/science/22-science-ch5-l2.html"
  },
  {
    id: "g5-23-science-ch5-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-5",
    title: "Chapter 5 - Lesson 3",
    path: "grade5/science/23-science-ch5-l3.html"
  },
  {
    id: "g5-24-science-ch5-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-5",
    title: "Chapter 5 - Review",
    path: "grade5/science/24-science-ch5-review.html"
  },
  {
    id: "g5-25-science-ch6-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-6",
    title: "Chapter 6 - Lesson 1",
    path: "grade5/science/25-science-ch6-l1.html"
  },
  {
    id: "g5-26-science-ch6-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-6",
    title: "Chapter 6 - Lesson 2",
    path: "grade5/science/26-science-ch6-l2.html"
  },
  {
    id: "g5-27-science-ch6-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-6",
    title: "Chapter 6 - Lesson 3",
    path: "grade5/science/27-science-ch6-l3.html"
  },
  {
    id: "g5-28-science-ch6-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-6",
    title: "Chapter 6 - Review",
    path: "grade5/science/28-science-ch6-review.html"
  },
  {
    id: "g5-29-science-ch7-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-7",
    title: "Chapter 7 - Lesson 1",
    path: "grade5/science/29-science-ch7-l1.html"
  },
  {
    id: "g5-30-science-ch7-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-7",
    title: "Chapter 7 - Lesson 2",
    path: "grade5/science/30-science-ch7-l2.html"
  },
  {
    id: "g5-31-science-ch7-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-7",
    title: "Chapter 7 - Lesson 3",
    path: "grade5/science/31-science-ch7-l3.html"
  },
  {
    id: "g5-32-science-ch7-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-7",
    title: "Chapter 7 - Review",
    path: "grade5/science/32-science-ch7-review.html"
  },
  {
    id: "g5-33-science-ch8-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-8",
    title: "Chapter 8 - Lesson 1",
    path: "grade5/science/33-science-ch8-l1.html"
  },
  {
    id: "g5-34-science-ch8-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-8",
    title: "Chapter 8 - Lesson 2",
    path: "grade5/science/34-science-ch8-l2.html"
  },
  {
    id: "g5-35-science-ch8-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-8",
    title: "Chapter 8 - Lesson 3",
    path: "grade5/science/35-science-ch8-l3.html"
  },
  {
    id: "g5-36-science-ch8-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-8",
    title: "Chapter 8 - Review",
    path: "grade5/science/36-science-ch8-review.html"
  },
  {
    id: "g5-37-science-ch9-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-9",
    title: "Chapter 9 - Lesson 1",
    path: "grade5/science/37-science-ch9-l1.html"
  },
  {
    id: "g5-38-science-ch9-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-9",
    title: "Chapter 9 - Lesson 2",
    path: "grade5/science/38-science-ch9-l2.html"
  },
  {
    id: "g5-39-science-ch9-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-9",
    title: "Chapter 9 - Lesson 3",
    path: "grade5/science/39-science-ch9-l3.html"
  },
  {
    id: "g5-40-science-ch9-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-9",
    title: "Chapter 9 - Review",
    path: "grade5/science/40-science-ch9-review.html"
  },
  {
    id: "g5-41-science-ch9-enrichment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "ch-9",
    title: "Chapter 9 - Enrichment",
    path: "grade5/science/41-science-ch9-enrichment.html"
  },
  {
    id: "g5-42-science-inquiry-fair-tests",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "inquiry",
    title: "Inquiry - Fair Tests",
    path: "grade5/science/42-science-inquiry-fair-tests.html"
  },
  {
    id: "g5-43-science-inquiry-microscope",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "inquiry",
    title: "Inquiry - Microscope",
    path: "grade5/science/43-science-inquiry-microscope.html"
  },
  {
    id: "g5-44-science-inquiry-tracking-changes",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "inquiry",
    title: "Inquiry - Tracking Changes",
    path: "grade5/science/44-science-inquiry-tracking-changes.html"
  },
  {
    id: "g5-45-science-inquiry-cycle",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "science",
    subjectLabel: "Science",
    unit: "inquiry",
    title: "Inquiry - Cycle",
    path: "grade5/science/45-science-inquiry-cycle.html"
  },

  // ==========================================
  // الصف الخامس الابتدائي — الدراسات الاجتماعية (grade5/social/)
  // ==========================================
  {
    id: "g5-01-social-u1-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الأولى",
    title: "الدرس الأول - الوحدة الأولى",
    path: "grade5/social/01-Social-U1-L1.html"
  },
  {
    id: "g5-02-social-u1-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الأولى",
    title: "الدرس الثاني - الوحدة الأولى",
    path: "grade5/social/02-Social-U1-L2.html"
  },
  {
    id: "g5-03-social-u1-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الأولى",
    title: "الدرس الثالث - الوحدة الأولى",
    path: "grade5/social/03-Social-U1-L3.html"
  },
  {
    id: "g5-04-social-u1-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الأولى",
    title: "الدرس الرابع - الوحدة الأولى",
    path: "grade5/social/04-Social-U1-L4.html"
  },
  {
    id: "g5-05-unit1-assessment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الأولى",
    title: "تقييم الوحدة الأولى",
    path: "grade5/social/05-Unit1-Assessment.html"
  },
  {
    id: "g5-06-social-u2-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثانية",
    title: "الدرس الأول - الوحدة الثانية",
    path: "grade5/social/06-Social-U2-L1.html"
  },
  {
    id: "g5-07-social-u2-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثانية",
    title: "الدرس الثاني - الوحدة الثانية",
    path: "grade5/social/07-Social-U2-L2.html"
  },
  {
    id: "g5-08-social-u2-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثانية",
    title: "الدرس الثالث - الوحدة الثانية",
    path: "grade5/social/08-Social-U2-L3.html"
  },
  {
    id: "g5-09-social-u2-l4",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثانية",
    title: "الدرس الرابع - الوحدة الثانية",
    path: "grade5/social/09-Social-U2-L4.html"
  },
  {
    id: "g5-10-unit2-assessment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثانية",
    title: "تقييم الوحدة الثانية",
    path: "grade5/social/10-Unit2-Assessment.html"
  },
  {
    id: "g5-11-social-u3-l1",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثالثة",
    title: "الدرس الأول - الوحدة الثالثة",
    path: "grade5/social/11-Social-U3-L1.html"
  },
  {
    id: "g5-12-social-u3-l2",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثاني - الوحدة الثالثة",
    path: "grade5/social/12-Social-U3-L2.html"
  },
  {
    id: "g5-13-social-u3-l3",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثالث - الوحدة الثالثة",
    path: "grade5/social/13-Social-U3-L3.html"
  },
  {
    id: "g5-14-unit3-assessment",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "الوحدة الثالثة",
    title: "تقييم الوحدة الثالثة",
    path: "grade5/social/14-Unit3-Assessment.html"
  },
  {
    id: "g5-15-first-term-general-review",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "social",
    subjectLabel: "الدراسات الاجتماعية",
    unit: "المراجعة العامة",
    title: "مراجعة عامة - الفصل الدراسي الأول",
    path: "grade5/social/15-First-Term-General-Review.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — الوحدة الأولى (prep3/science/)
  // ==========================================
  {
    id: "prep3-science-u1-l1",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 1: Chemical Reactions",
    title: "Lesson 1: Types of Chemical Reactions",
    path: "prep3/science/01-Science-U1-L1.html"
  },
  {
    id: "prep3-science-u1-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 1: Chemical Reactions",
    title: "Lesson 2: Combustion Reactions & Pollution",
    path: "prep3/science/02-Science-U1-L2.html"
  },
  {
    id: "prep3-science-u1-l3",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 1: Chemical Reactions",
    title: "Lesson 3: Smoking and Its Hazards",
    path: "prep3/science/03-Science-U1-L3.html"
  },
  {
    id: "prep3-science-u1-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 1: Chemical Reactions",
    title: "Unit 1 Comprehensive Exam",
    path: "prep3/science/04-Science-U1-comp_test.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — الوحدة الثانية (prep3/science/)
  // ==========================================
  {
    id: "prep3-science-u2-l1",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 2: Electricity and Magnetism",
    title: "Lesson 1: Electric Current",
    path: "prep3/science/05-Science-U2-L1.html"
  },
  {
    id: "prep3-science-u2-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 2: Electricity and Magnetism",
    title: "Lesson 2: Electric Circuits",
    path: "prep3/science/06-Science-U2-L2.html"
  },
  {
    id: "prep3-science-u2-l3",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 2: Electricity and Magnetism",
    title: "Lesson 3: Electric and Magnetic Forces",
    path: "prep3/science/07-Science-U2-L3.html"
  },
  {
    id: "prep3-science-u2-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 2: Electricity and Magnetism",
    title: "Unit 2 Comprehensive Exam",
    path: "prep3/science/08-Science-U2-comp_test.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — الوحدة الثالثة (prep3/science/)
  // ==========================================
  {
    id: "prep3-science-u3-l1",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 3: Variation of Traits in Living Organisms",
    title: "Lesson 1: Heredity and Variation of Traits",
    path: "prep3/science/09-Science-U3-L1.html"
  },
  {
    id: "prep3-science-u3-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 3: Variation of Traits in Living Organisms",
    title: "Lesson 2: Natural Selection and Artificial Selection",
    path: "prep3/science/10-Science-U3-L2.html"
  },
  {
    id: "prep3-science-u3-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "science",
    subjectLabel: "Science",
    unit: "Unit 3: Variation of Traits in Living Organisms",
    title: "Unit 3 Comprehensive Exam",
    path: "prep3/science/11-Science-U3-comp_test.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — اللغة العربية — الوحدة الأولى (prep3/arabic/)
  // ==========================================
  {
    id: "prep3-arabic-u1-l1",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "الدرس الأول: آداب التعامل مع الوالدين (نص استماع)",
    path: "prep3/arabic/01-Arabic-U1-L1.html"
  },
  {
    id: "prep3-arabic-u1-l1-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "اختبار الدرس الأول: آداب التعامل مع الوالدين",
    path: "prep3/arabic/02-Arabic-U1-L1-test.html"
  },
  {
    id: "prep3-arabic-u1-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "الدرس الثاني: أغلى من الذهب + اسم الفاعل",
    path: "prep3/arabic/03-Arabic-U1-L2.html"
  },
  {
    id: "prep3-arabic-u1-l2-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "اختبار الدرس الثاني: أغلى من الذهب واسم الفاعل",
    path: "prep3/arabic/04-Arabic-U1-L2-test.html"
  },
  {
    id: "prep3-arabic-u1-l3",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "الدرس الثالث: الصداقة + اسم المفعول",
    path: "prep3/arabic/05-Arabic-U1-L3.html"
  },
  {
    id: "prep3-arabic-u1-l3-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "اختبار الدرس الثالث: الصداقة واسم المفعول",
    path: "prep3/arabic/06-Arabic-U1-L3-test.html"
  },
  {
    id: "prep3-arabic-u1-l4",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "الدرس الرابع: تحية للشباب (نص شعري)",
    path: "prep3/arabic/07-Arabic-U1-L4.html"
  },
  {
    id: "prep3-arabic-u1-l4-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "اختبار الدرس الرابع: تحية للشباب",
    path: "prep3/arabic/08-Arabic-U1-L4-test.html"
  },
  {
    id: "prep3-arabic-u1-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الأولى: قيم تحمي شبابنا",
    title: "اختبار شامل على الوحدة الأولى",
    path: "prep3/arabic/09-Arabic-U1-comp_test.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — اللغة العربية — الوحدة الثانية (prep3/arabic/)
  // ==========================================
  {
    id: "prep3-arabic-u2-l1-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "اختبار الدرس الأول - الوحدة الثانية",
    path: "prep3/arabic/11-Arabic-U2-L1-test.html"
  },
  {
    id: "prep3-arabic-u2-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الثاني - الوحدة الثانية",
    path: "prep3/arabic/12-Arabic-U2-L2.html"
  },
  {
    id: "prep3-arabic-u2-l2-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "اختبار الدرس الثاني - الوحدة الثانية",
    path: "prep3/arabic/13-Arabic-U2-L2-test.html"
  },
  {
    id: "prep3-arabic-u2-l3",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الثالث - الوحدة الثانية",
    path: "prep3/arabic/14-Arabic-U2-L3.html"
  },
  {
    id: "prep3-arabic-u2-l3-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "اختبار الدرس الثالث - الوحدة الثانية",
    path: "prep3/arabic/15-Arabic-U2-L3-test.html"
  },
  {
    id: "prep3-arabic-u2-l4",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "الدرس الرابع - الوحدة الثانية",
    path: "prep3/arabic/16-Arabic-U2-L4.html"
  },
  {
    id: "prep3-arabic-u2-l4-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "اختبار الدرس الرابع - الوحدة الثانية",
    path: "prep3/arabic/17-Arabic-U2-L4-test.html"
  },
  {
    id: "prep3-arabic-u2-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثانية",
    title: "اختبار شامل على الوحدة الثانية",
    path: "prep3/arabic/18-Arabic-U2-comp_test.html"
  },

  // ==========================================
  // الصف الثالث الإعدادي — اللغة العربية — الوحدة الثالثة (prep3/arabic/)
  // ==========================================
  {
    id: "prep3-arabic-u3-l1",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الأول - الوحدة الثالثة",
    path: "prep3/arabic/19-Arabic-U3-L1.html"
  },
  {
    id: "prep3-arabic-u3-l1-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "اختبار الدرس الأول - الوحدة الثالثة",
    path: "prep3/arabic/20-Arabic-U3-L1-test.html"
  },
  {
    id: "prep3-arabic-u3-l2",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثاني - الوحدة الثالثة",
    path: "prep3/arabic/21-Arabic-U3-L2.html"
  },
  {
    id: "prep3-arabic-u3-l2-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "اختبار الدرس الثاني - الوحدة الثالثة",
    path: "prep3/arabic/22-Arabic-U3-L2-test.html"
  },
  {
    id: "prep3-arabic-u3-l3",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الثالث - الوحدة الثالثة",
    path: "prep3/arabic/23-Arabic-U3-L3.html"
  },
  {
    id: "prep3-arabic-u3-l3-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "اختبار الدرس الثالث - الوحدة الثالثة",
    path: "prep3/arabic/24-Arabic-U3-L3-test.html"
  },
  {
    id: "prep3-arabic-u3-l4",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "الدرس الرابع - الوحدة الثالثة",
    path: "prep3/arabic/25-Arabic-U3-L4.html"
  },
  {
    id: "prep3-arabic-u3-l4-test",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "اختبار الدرس الرابع - الوحدة الثالثة",
    path: "prep3/arabic/26-Arabic-U3-L4-test.html"
  },
  {
    id: "prep3-arabic-u3-exam",
    stage: "prep3",
    stageLabel: "الصف الثالث الإعدادي",
    subject: "arabic",
    subjectLabel: "اللغة العربية",
    unit: "الوحدة الثالثة",
    title: "اختبار شامل على الوحدة الثالثة",
    path: "prep3/arabic/27-Arabic-U3-comp_test.html"
  },

  // ==========================================
  // الصف الخامس الابتدائي — التربية الدينية الإسلامية — الوحدة الأولى (grade5/islamic/)
  // ==========================================
  {
    id: "g5-01-islamic-u1-l1-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس الأول: الإيمان بالكتب السماوية",
    path: "grade5/islamic/01-Islamic-U1-L1-test.html"
  },
  {
    id: "g5-02-islamic-u1-l2-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس الثاني: سورة الإنسان",
    path: "grade5/islamic/02-Islamic-U1-L2-test.html"
  },
  {
    id: "g5-03-islamic-u1-l3-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس الثالث: أحكام النون الساكنة والتنوين",
    path: "grade5/islamic/03-Islamic-U1-L3-test.html"
  },
  {
    id: "g5-04-islamic-u1-l4-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس الرابع: رمضان شهر الصيام",
    path: "grade5/islamic/04-Islamic-U1-L4-test.html"
  },
  {
    id: "g5-05-islamic-u1-l5-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس الخامس: صلح الحديبية",
    path: "grade5/islamic/05-Islamic-U1-L5-test.html"
  },
  {
    id: "g5-06-islamic-u1-l6-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس السادس: أبو ذر الغفاري رضي الله عنه",
    path: "grade5/islamic/06-Islamic-U1-L6-test.html"
  },
  {
    id: "g5-07-islamic-u1-l7-test",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "اختبار الدرس السابع: حق الجار",
    path: "grade5/islamic/07-Islamic-U1-L7-test.html"
  },
  {
    id: "g5-08-islamic-u1-exam",
    stage: "grade5",
    stageLabel: "الصف الخامس الابتدائي",
    subject: "islamic",
    subjectLabel: "التربية الدينية الإسلامية",
    unit: "الوحدة الأولى: الإيمان والسلام",
    title: "الاختبار الشامل على الوحدة الأولى: الإيمان والسلام",
    path: "grade5/islamic/08-Islamic-U1-comp_test.html"
  }
];

function getGradesByStageGroup(stageGroup) {
  if (!stageGroup) return ALL_GRADES;
  return ALL_GRADES.filter((g) => g.stageGroup === stageGroup);
}

function getLessonsByStage(stage) {
  if (!stage) return LESSONS;
  return LESSONS.filter((item) => item.stage === stage);
}

function getLessonsByStageAndSubject(stage, subject) {
  return LESSONS.filter(
    (item) => (!stage || item.stage === stage) && (!subject || item.subject === subject)
  );
}

function getStages() {
  return ALL_GRADES.map(({ stage, stageLabel }) => ({ stage, stageLabel }));
}

function getSubjectsByStage(stage) {
  const map = new Map();
  LESSONS.filter((item) => !stage || item.stage === stage).forEach((item) => {
    if (!map.has(item.subject)) {
      map.set(item.subject, { subject: item.subject, subjectLabel: item.subjectLabel });
    }
  });
  return Array.from(map.values());
}
