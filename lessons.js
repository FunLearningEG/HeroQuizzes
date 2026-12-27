// lessons.js — HeroQuizzes
// يضم جميع الصفوف من KG1 وKG2، ومن الأول إلى السادس الابتدائي، ومن الأول إلى الثالث الإعدادي

const ALL_GRADES = [
  {
    "stage": "kg1",
    "stageLabel": "KG1",
    "stageGroup": "kg"
  },
  {
    "stage": "kg2",
    "stageLabel": "KG2",
    "stageGroup": "kg"
  },
  {
    "stage": "grade1",
    "stageLabel": "الصف الأول الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "grade2",
    "stageLabel": "الصف الثاني الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "grade3",
    "stageLabel": "الصف الثالث الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "grade4",
    "stageLabel": "الصف الرابع الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "grade6",
    "stageLabel": "الصف السادس الابتدائي",
    "stageGroup": "primary"
  },
  {
    "stage": "prep1",
    "stageLabel": "الصف الأول الإعدادي",
    "stageGroup": "prep"
  },
  {
    "stage": "prep2",
    "stageLabel": "الصف الثاني الإعدادي",
    "stageGroup": "prep"
  },
  {
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "stageGroup": "prep"
  }
];

const LESSONS = [
  {
    "id": "g5-01-arabic-u1-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 1 - الوحدة الأولى",
    "path": "grade5/arabic/01-Arabic-U1-L1.html"
  },
  {
    "id": "g5-02-arabic-u1-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 2 - الوحدة الأولى",
    "path": "grade5/arabic/02-Arabic-U1-L2.html"
  },
  {
    "id": "g5-03-arabic-u1-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 3 - الوحدة الأولى",
    "path": "grade5/arabic/03-Arabic-U1-L3.html"
  },
  {
    "id": "g5-04-arabic-u1-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 4 - الوحدة الأولى",
    "path": "grade5/arabic/04-Arabic-U1-L4.html"
  },
  {
    "id": "g5-05-arabic-u1-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "مراجعة الوحدة الأولى",
    "path": "grade5/arabic/05-Arabic-U1-Review.html"
  },
  {
    "id": "g5-06-arabic-u1-stories",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى",
    "title": "قصص الوحدة الأولى",
    "path": "grade5/arabic/06-Arabic-U1-Stories.html"
  },
  {
    "id": "g5-07-arabic-u2-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 1 - الوحدة الثانية",
    "path": "grade5/arabic/07-Arabic-U2-L1.html"
  },
  {
    "id": "g5-08-arabic-u2-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 2 - الوحدة الثانية",
    "path": "grade5/arabic/08-Arabic-U2-L2.html"
  },
  {
    "id": "g5-09-arabic-u2-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 3 - الوحدة الثانية",
    "path": "grade5/arabic/09-Arabic-U2-L3.html"
  },
  {
    "id": "g5-10-arabic-u2-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 4 - الوحدة الثانية",
    "path": "grade5/arabic/10-Arabic-U2-L4.html"
  },
  {
    "id": "g5-11-arabic-u2-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "مراجعة الوحدة الثانية",
    "path": "grade5/arabic/11-Arabic-U2-Review.html"
  },
  {
    "id": "g5-12-arabic-u2-stories",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية",
    "title": "قصص الوحدة الثانية",
    "path": "grade5/arabic/12-Arabic-U2-Stories.html"
  },
  {
    "id": "g5-13-arabic-u3-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 1 - الوحدة الثالثة",
    "path": "grade5/arabic/13-Arabic-U3-L1.html"
  },
  {
    "id": "g5-14-arabic-u3-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 2 - الوحدة الثالثة",
    "path": "grade5/arabic/14-Arabic-U3-L2.html"
  },
  {
    "id": "g5-15-arabic-u3-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 3 - الوحدة الثالثة",
    "path": "grade5/arabic/15-Arabic-U3-L3.html"
  },
  {
    "id": "g5-16-arabic-u3-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 4 - الوحدة الثالثة",
    "path": "grade5/arabic/16-Arabic-U3-L4.html"
  },
  {
    "id": "g5-17-arabic-u3-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "مراجعة الوحدة الثالثة",
    "path": "grade5/arabic/17-Arabic-U3-Review.html"
  },
  {
    "id": "g5-18-arabic-u3-stories",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة",
    "title": "قصص الوحدة الثالثة",
    "path": "grade5/arabic/18-Arabic-U3-Stories.html"
  },
  {
    "id": "g5-01-01-science-ch1-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Lesson 1",
    "path": "grade5/science/01-science-ch1-l1.html"
  },
  {
    "id": "g5-02-02-science-ch1-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Lesson 2",
    "path": "grade5/science/02-science-ch1-l2.html"
  },
  {
    "id": "g5-03-03-science-ch1-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Lesson 3",
    "path": "grade5/science/03-science-ch1-l3.html"
  },
  {
    "id": "g5-04-04-science-ch1-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Lesson 4",
    "path": "grade5/science/04-science-ch1-l4.html"
  },
  {
    "id": "g5-05-05-science-ch1-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Review",
    "path": "grade5/science/05-science-ch1-review.html"
  },
  {
    "id": "g5-06-06-science-ch1-enrichment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-1",
    "title": "Chapter 1 - Enrichment",
    "path": "grade5/science/06-science-ch1-enrichment.html"
  },
  {
    "id": "g5-07-07-science-ch2-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-2",
    "title": "Chapter 2 - Lesson 1",
    "path": "grade5/science/07-science-ch2-l1.html"
  },
  {
    "id": "g5-08-08-science-ch2-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-2",
    "title": "Chapter 2 - Lesson 2",
    "path": "grade5/science/08-science-ch2-l2.html"
  },
  {
    "id": "g5-09-09-science-ch2-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-2",
    "title": "Chapter 2 - Review",
    "path": "grade5/science/09-science-ch2-review.html"
  },
  {
    "id": "g5-10-10-science-ch2-enrichment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-2",
    "title": "Chapter 2 - Enrichment",
    "path": "grade5/science/10-science-ch2-enrichment.html"
  },
  {
    "id": "g5-11-11-science-ch3-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Lesson 1",
    "path": "grade5/science/11-science-ch3-l1.html"
  },
  {
    "id": "g5-12-12-science-ch3-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Lesson 2",
    "path": "grade5/science/12-science-ch3-l2.html"
  },
  {
    "id": "g5-13-13-science-ch3-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Lesson 3",
    "path": "grade5/science/13-science-ch3-l3.html"
  },
  {
    "id": "g5-14-14-science-ch3-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Lesson 4",
    "path": "grade5/science/14-science-ch3-l4.html"
  },
  {
    "id": "g5-15-15-science-ch3-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Lesson 5",
    "path": "grade5/science/15-science-ch3-l5.html"
  },
  {
    "id": "g5-16-16-science-ch3-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3",
    "title": "Chapter 3 - Review",
    "path": "grade5/science/16-science-ch3-review.html"
  },
  {
    "id": "g5-17-17-science-ch4-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-4",
    "title": "Chapter 4 - Lesson 1",
    "path": "grade5/science/17-science-ch4-l1.html"
  },
  {
    "id": "g5-18-18-science-ch4-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-4",
    "title": "Chapter 4 - Lesson 2",
    "path": "grade5/science/18-science-ch4-l2.html"
  },
  {
    "id": "g5-19-19-science-ch4-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-4",
    "title": "Chapter 4 - Review",
    "path": "grade5/science/19-science-ch4-review.html"
  },
  {
    "id": "g5-20-20-science-ch3-4-enrichment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-3-4",
    "title": "Chapters 3 & 4 - Enrichment",
    "path": "grade5/science/20-science-ch3&4-enrichment.html"
  },
  {
    "id": "g5-21-21-science-ch5-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-5",
    "title": "Chapter 5 - Lesson 1",
    "path": "grade5/science/21-science-ch5-l1.html"
  },
  {
    "id": "g5-22-22-science-ch5-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-5",
    "title": "Chapter 5 - Lesson 2",
    "path": "grade5/science/22-science-ch5-l2.html"
  },
  {
    "id": "g5-23-23-science-ch5-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-5",
    "title": "Chapter 5 - Lesson 3",
    "path": "grade5/science/23-science-ch5-l3.html"
  },
  {
    "id": "g5-24-24-science-ch5-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-5",
    "title": "Chapter 5 - Review",
    "path": "grade5/science/24-science-ch5-review.html"
  },
  {
    "id": "g5-25-25-science-ch6-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-6",
    "title": "Chapter 6 - Lesson 1",
    "path": "grade5/science/25-science-ch6-l1.html"
  },
  {
    "id": "g5-26-26-science-ch6-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-6",
    "title": "Chapter 6 - Lesson 2",
    "path": "grade5/science/26-science-ch6-l2.html"
  },
  {
    "id": "g5-27-27-science-ch6-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-6",
    "title": "Chapter 6 - Lesson 3",
    "path": "grade5/science/27-science-ch6-l3.html"
  },
  {
    "id": "g5-28-28-science-ch6-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-6",
    "title": "Chapter 6 - Review",
    "path": "grade5/science/28-science-ch6-review.html"
  },
  {
    "id": "g5-29-29-science-ch7-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-7",
    "title": "Chapter 7 - Lesson 1",
    "path": "grade5/science/29-science-ch7-l1.html"
  },
  {
    "id": "g5-30-30-science-ch7-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-7",
    "title": "Chapter 7 - Lesson 2",
    "path": "grade5/science/30-science-ch7-l2.html"
  },
  {
    "id": "g5-31-31-science-ch7-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-7",
    "title": "Chapter 7 - Lesson 3",
    "path": "grade5/science/31-science-ch7-l3.html"
  },
  {
    "id": "g5-32-32-science-ch7-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-7",
    "title": "Chapter 7 - Review",
    "path": "grade5/science/32-science-ch7-review.html"
  },
  {
    "id": "g5-33-33-science-ch8-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-8",
    "title": "Chapter 8 - Lesson 1",
    "path": "grade5/science/33-science-ch8-l1.html"
  },
  {
    "id": "g5-34-34-science-ch8-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-8",
    "title": "Chapter 8 - Lesson 2",
    "path": "grade5/science/34-science-ch8-l2.html"
  },
  {
    "id": "g5-35-35-science-ch8-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-8",
    "title": "Chapter 8 - Lesson 3",
    "path": "grade5/science/35-science-ch8-l3.html"
  },
  {
    "id": "g5-36-36-science-ch8-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-8",
    "title": "Chapter 8 - Review",
    "path": "grade5/science/36-science-ch8-review.html"
  },
  {
    "id": "g5-37-37-science-ch9-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-9",
    "title": "Chapter 9 - Lesson 1",
    "path": "grade5/science/37-science-ch9-l1.html"
  },
  {
    "id": "g5-38-38-science-ch9-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-9",
    "title": "Chapter 9 - Lesson 2",
    "path": "grade5/science/38-science-ch9-l2.html"
  },
  {
    "id": "g5-39-39-science-ch9-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-9",
    "title": "Chapter 9 - Lesson 3",
    "path": "grade5/science/39-science-ch9-l3.html"
  },
  {
    "id": "g5-40-40-science-ch9-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-9",
    "title": "Chapter 9 - Review",
    "path": "grade5/science/40-science-ch9-review.html"
  },
  {
    "id": "g5-41-41-science-ch9-enrichment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "ch-9",
    "title": "Chapter 9 - Enrichment",
    "path": "grade5/science/41-science-ch9-enrichment.html"
  },
  {
    "id": "g5-42-42-science-inquiry-fair-tests",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "inquiry",
    "title": "Inquiry - Fair Tests",
    "path": "grade5/science/42-science-inquiry-fair-tests.html"
  },
  {
    "id": "g5-43-43-science-inquiry-microscope",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "inquiry",
    "title": "Inquiry - Microscope",
    "path": "grade5/science/43-science-inquiry-microscope.html"
  },
  {
    "id": "g5-44-44-science-inquiry-tracking-changes",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "inquiry",
    "title": "Inquiry - Tracking Changes",
    "path": "grade5/science/44-science-inquiry-tracking-changes.html"
  },
  {
    "id": "g5-45-45-science-inquiry-cycle",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "inquiry",
    "title": "Inquiry - Cycle",
    "path": "grade5/science/45-science-inquiry-cycle.html"
  },
  {
    "id": "g5-01-01-social-u1-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس الأول - الوحدة الأولى",
    "path": "grade5/social/01-Social-U1-L1.html"
  },
  {
    "id": "g5-02-02-social-u1-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس الثاني - الوحدة الأولى",
    "path": "grade5/social/02-Social-U1-L2.html"
  },
  {
    "id": "g5-03-03-social-u1-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس الثالث - الوحدة الأولى",
    "path": "grade5/social/03-Social-U1-L3.html"
  },
  {
    "id": "g5-04-04-social-u1-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس الرابع - الوحدة الأولى",
    "path": "grade5/social/04-Social-U1-L4.html"
  },
  {
    "id": "g5-05-05-unit1-assessment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "تقييم الوحدة الأولى",
    "path": "grade5/social/05-Unit1-Assessment.html"
  },
  {
    "id": "g5-06-06-social-u2-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس الأول - الوحدة الثانية",
    "path": "grade5/social/06-Social-U2-L1.html"
  },
  {
    "id": "g5-07-07-social-u2-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس الثاني - الوحدة الثانية",
    "path": "grade5/social/07-Social-U2-L2.html"
  },
  {
    "id": "g5-08-08-social-u2-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس الثالث - الوحدة الثانية",
    "path": "grade5/social/08-Social-U2-L3.html"
  },
  {
    "id": "g5-09-09-social-u2-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس الرابع - الوحدة الثانية",
    "path": "grade5/social/09-Social-U2-L4.html"
  },
  {
    "id": "g5-10-10-unit2-assessment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "تقييم الوحدة الثانية",
    "path": "grade5/social/10-Unit2-Assessment.html"
  },
  {
    "id": "g5-11-11-social-u3-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الأول - الوحدة الثالثة",
    "path": "grade5/social/11-Social-U3-L1.html"
  },
  {
    "id": "g5-12-12-social-u3-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الثاني - الوحدة الثالثة",
    "path": "grade5/social/12-Social-U3-L2.html"
  },
  {
    "id": "g5-13-13-social-u3-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الثالث - الوحدة الثالثة",
    "path": "grade5/social/13-Social-U3-L3.html"
  },
  {
    "id": "g5-14-14-unit3-assessment",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "تقييم الوحدة الثالثة",
    "path": "grade5/social/14-Unit3-Assessment.html"
  },
  {
    "id": "g5-15-15-first-term-general-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "المراجعة العامة",
    "title": "مراجعة عامة - الفصل الدراسي الأول",
    "path": "grade5/social/15-First-Term-General-Review.html"
  },
  {
    "id": "g5-01-islamic-u1-l1-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس الأول: الإيمان بالكتب السماوية",
    "path": "grade5/islamic/01-Islamic-U1-L1-test.html"
  },
  {
    "id": "g5-02-islamic-u1-l2-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس الثاني: سورة الإنسان",
    "path": "grade5/islamic/02-Islamic-U1-L2-test.html"
  },
  {
    "id": "g5-03-islamic-u1-l3-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس الثالث: أحكام النون الساكنة والتنوين",
    "path": "grade5/islamic/03-Islamic-U1-L3-test.html"
  },
  {
    "id": "g5-04-islamic-u1-l4-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس الرابع: رمضان شهر الصيام",
    "path": "grade5/islamic/04-Islamic-U1-L4-test.html"
  },
  {
    "id": "g5-05-islamic-u1-l5-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس الخامس: صلح الحديبية",
    "path": "grade5/islamic/05-Islamic-U1-L5-test.html"
  },
  {
    "id": "g5-06-islamic-u1-l6-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس السادس: أبو ذر الغفاري رضي الله عنه",
    "path": "grade5/islamic/06-Islamic-U1-L6-test.html"
  },
  {
    "id": "g5-07-islamic-u1-l7-test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "اختبار الدرس السابع: حق الجار",
    "path": "grade5/islamic/07-Islamic-U1-L7-test.html"
  },
  {
    "id": "g5-08-islamic-u1-exam",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الأولى: الإيمان والسلام",
    "title": "الاختبار الشامل على الوحدة الأولى: الإيمان والسلام",
    "path": "grade5/islamic/08-Islamic-U1-comp_test.html"
  },
  {
    "id": "g5-09-islamic-u2-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "العقيدة: القرآن الكريم آخر الكتب السماوية",
    "path": "grade5/islamic/09-Islamic-U2-L1.html"
  },
  {
    "id": "g5-10-islamic-u2-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "القرآن والتفسير: سورة القيامة",
    "path": "grade5/islamic/10-Islamic-U2-L2.html"
  },
  {
    "id": "g5-11-islamic-u2-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "القرآن والتفسير: مخارج الحروف",
    "path": "grade5/islamic/11-Islamic-U2-L3.html"
  },
  {
    "id": "g5-12-islamic-u2-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "العبادات: معنى الصوم",
    "path": "grade5/islamic/12-Islamic-U2-L4.html"
  },
  {
    "id": "g5-13-islamic-u2-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "السير والشخصيات: رسائل النبي ﷺ إلى الملوك",
    "path": "grade5/islamic/13-Islamic-U2-L5.html"
  },
  {
    "id": "g5-14-islamic-u2-l6",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "السير والشخصيات: زيد بن ثابت رضي الله عنه",
    "path": "grade5/islamic/14-Islamic-U2-L6.html"
  },
  {
    "id": "g5-15-islamic-u2-l7",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "القيم والأخلاق: طلب العلم",
    "path": "grade5/islamic/15-Islamic-U2-L7.html"
  },
  {
    "id": "g5-16-islamic-u2-exam",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثانية: طريق الإيمان",
    "title": "الاختبار الشامل للوحدة الثانية: طريق الإيمان",
    "path": "grade5/islamic/16-Islamic-U2-comp_test.html"
  },
  {
    "id": "g5-17-islamic-u3-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الأول - الوحدة الثالثة",
    "path": "grade5/islamic/17-Islamic-U3-L1.html"
  },
  {
    "id": "g5-18-islamic-u3-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الثاني - الوحدة الثالثة",
    "path": "grade5/islamic/18-Islamic-U3-L2.html"
  },
  {
    "id": "g5-19-islamic-u3-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الثالث - الوحدة الثالثة",
    "path": "grade5/islamic/19-Islamic-U3-L3.html"
  },
  {
    "id": "g5-20-islamic-u3-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الرابع - الوحدة الثالثة",
    "path": "grade5/islamic/20-Islamic-U3-L4.html"
  },
  {
    "id": "g5-21-islamic-u3-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس الخامس - الوحدة الثالثة",
    "path": "grade5/islamic/21-Islamic-U3-L5.html"
  },
  {
    "id": "g5-22-islamic-u3-exam",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "islamic",
    "subjectLabel": "التربية الدينية الإسلامية",
    "unit": "الوحدة الثالثة",
    "title": "الاختبار الشامل للوحدة الثالثة",
    "path": "grade5/islamic/22-Islamic-U3-comp_test.html"
  },
  {
    "id": "g5-01-english-u1-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 1 - Unit 1",
    "path": "grade5/english/01-English-U1-L1.html"
  },
  {
    "id": "g5-02-english-u1-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 2 - Unit 1",
    "path": "grade5/english/02-English-U1-L2.html"
  },
  {
    "id": "g5-03-english-u1-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 3 - Unit 1",
    "path": "grade5/english/03-English-U1-L3.html"
  },
  {
    "id": "g5-04-english-u1-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 4 - Unit 1",
    "path": "grade5/english/04-English-U1-L4.html"
  },
  {
    "id": "g5-05-english-u1-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 5 - Unit 1",
    "path": "grade5/english/05-English-U1-L5.html"
  },
  {
    "id": "g5-06-english-u1-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Unit 1 Comprehensive Exam",
    "path": "grade5/english/06-English-U1-comp_test.html"
  },
  {
    "id": "g5-07-english-u2-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 1 - Unit 2",
    "path": "grade5/english/07-English-U2-L1.html"
  },
  {
    "id": "g5-08-english-u2-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 2 - Unit 2",
    "path": "grade5/english/08-English-U2-L2.html"
  },
  {
    "id": "g5-09-english-u2-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 3 - Unit 2",
    "path": "grade5/english/09-English-U2-L3.html"
  },
  {
    "id": "g5-10-english-u2-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 4 - Unit 2",
    "path": "grade5/english/10-English-U2-L4.html"
  },
  {
    "id": "g5-11-english-u2-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 5 - Unit 2",
    "path": "grade5/english/11-English-U2-L5.html"
  },
  {
    "id": "g5-12-english-u2-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Unit 2 Comprehensive Exam",
    "path": "grade5/english/12-English-U2-comp_test.html"
  },
  {
    "id": "g5-13-english-u3-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 1 - Unit 3",
    "path": "grade5/english/13-English-U3-L1.html"
  },
  {
    "id": "g5-14-english-u3-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 2 - Unit 3",
    "path": "grade5/english/14-English-U3-L2.html"
  },
  {
    "id": "g5-15-english-u3-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 3 - Unit 3",
    "path": "grade5/english/15-English-U3-L3.html"
  },
  {
    "id": "g5-16-english-u3-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 4 - Unit 3",
    "path": "grade5/english/16-English-U3-L4.html"
  },
  {
    "id": "g5-17-english-u3-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 5 - Unit 3",
    "path": "grade5/english/17-English-U3-L5.html"
  },
  {
    "id": "g5-18-english-u3-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Unit 3 Comprehensive Exam",
    "path": "grade5/english/18-English-U3-comp_test.html"
  },
  {
    "id": "g5-19-english-u4-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Lesson 1: Places in Our Community",
    "path": "grade5/english/19-English-U4-L1.html"
  },
  {
    "id": "g5-20-english-u4-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Lesson 2: Egyptian Villages",
    "path": "grade5/english/20-English-U4-L2.html"
  },
  {
    "id": "g5-21-english-u4-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Lesson 3: Multiply It with Words!",
    "path": "grade5/english/21-English-U4-L3.html"
  },
  {
    "id": "g5-22-english-u4-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Lesson 4: The New Administrative Capital",
    "path": "grade5/english/22-English-U4-L4.html"
  },
  {
    "id": "g5-23-english-u4-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Lesson 5: Research & Quick Review",
    "path": "grade5/english/23-English-U4-L5.html"
  },
  {
    "id": "g5-24-english-u4-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4: My Community",
    "title": "Unit 4 Comprehensive Exam",
    "path": "grade5/english/24-English-U4-comp_test.html"
  },
  {
    "id": "g5-25-english-u5-l1",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Lesson 1: The Gifts of Nature",
    "path": "grade5/english/25-English-U5-L1.html"
  },
  {
    "id": "g5-26-english-u5-l2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Lesson 2: Metals and Minerals in Our World",
    "path": "grade5/english/26-English-U5-L2.html"
  },
  {
    "id": "g5-27-english-u5-l3",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Lesson 3: Story Time — Just Watch!",
    "path": "grade5/english/27-English-U5-L3.html"
  },
  {
    "id": "g5-28-english-u5-l4",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Lesson 4: Who Am I? (Object Narratives)",
    "path": "grade5/english/28-English-U5-L4.html"
  },
  {
    "id": "g5-29-english-u5-l5",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Lesson 5: Poster & Quick Review",
    "path": "grade5/english/29-English-U5-L5.html"
  },
  {
    "id": "g5-30-english-u5-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5: Our World, Our Resources",
    "title": "Unit 5 Comprehensive Exam",
    "path": "grade5/english/30-English-U5-comp_test.html"
  },
  {
    "id": "g5-31-english-u6-story",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6: The Talking Earth",
    "title": "Story Comprehension & Characters",
    "path": "grade5/english/31-English-U6-Story.html"
  },
  {
    "id": "g5-32-english-u6-vocab",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6: The Talking Earth",
    "title": "Story Vocabulary & Definitions",
    "path": "grade5/english/32-English-U6-Vocab.html"
  },
  {
    "id": "g5-33-english-u6-review2",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6 & Review 2",
    "title": "Review 2 Practice",
    "path": "grade5/english/33-English-U6-Review2.html"
  },
  {
    "id": "g5-34-english-u6-comp_test",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6 & Review 2",
    "title": "Unit 6 & Review 2 Comprehensive Exam",
    "path": "grade5/english/34-English-U6-comp_test.html"
  },
  {
    "id": "g5-35-english-final-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Final Review",
    "title": "Term 1 Final Review Quiz",
    "path": "grade5/english/35-English-Final-Review.html"
  },
  {
    "id": "g5-connect-plus-final-review",
    "stage": "grade5",
    "stageLabel": "الصف الخامس الابتدائي",
    "subject": "connect-plus",
    "subjectLabel": "Connect Plus",
    "unit": "Final Review",
    "title": "Term 1 Final Review Quiz (Connect Plus)",
    "path": "grade5/english - connect plus/English-Connect-Plus-Final-Review.html"
  },
  {
    "id": "prep3-science-u1-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 1: Chemical Reactions",
    "title": "Lesson 1: Types of Chemical Reactions",
    "path": "prep3/science/01-Science-U1-L1.html"
  },
  {
    "id": "prep3-science-u1-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 1: Chemical Reactions",
    "title": "Lesson 2: Combustion Reactions & Pollution",
    "path": "prep3/science/02-Science-U1-L2.html"
  },
  {
    "id": "prep3-science-u1-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 1: Chemical Reactions",
    "title": "Lesson 3: Smoking and Its Hazards",
    "path": "prep3/science/03-Science-U1-L3.html"
  },
  {
    "id": "prep3-science-u1-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 1: Chemical Reactions",
    "title": "Unit 1 Comprehensive Exam",
    "path": "prep3/science/04-Science-U1-comp_test.html"
  },
  {
    "id": "prep3-science-u2-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 2: Electricity and Magnetism",
    "title": "Lesson 1: Electric Current",
    "path": "prep3/science/05-Science-U2-L1.html"
  },
  {
    "id": "prep3-science-u2-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 2: Electricity and Magnetism",
    "title": "Lesson 2: Electric Circuits",
    "path": "prep3/science/06-Science-U2-L2.html"
  },
  {
    "id": "prep3-science-u2-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 2: Electricity and Magnetism",
    "title": "Lesson 3: Electric and Magnetic Forces",
    "path": "prep3/science/07-Science-U2-L3.html"
  },
  {
    "id": "prep3-science-u2-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 2: Electricity and Magnetism",
    "title": "Unit 2 Comprehensive Exam",
    "path": "prep3/science/08-Science-U2-comp_test.html"
  },
  {
    "id": "prep3-science-u3-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 3: Variation of Traits in Living Organisms",
    "title": "Lesson 1: Heredity and Variation of Traits",
    "path": "prep3/science/09-Science-U3-L1.html"
  },
  {
    "id": "prep3-science-u3-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 3: Variation of Traits in Living Organisms",
    "title": "Lesson 2: Natural Selection and Artificial Selection",
    "path": "prep3/science/10-Science-U3-L2.html"
  },
  {
    "id": "prep3-science-u3-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "science",
    "subjectLabel": "Science",
    "unit": "Unit 3: Variation of Traits in Living Organisms",
    "title": "Unit 3 Comprehensive Exam",
    "path": "prep3/science/11-Science-U3-comp_test.html"
  },
  {
    "id": "prep3-arabic-u1-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى: قيم تحمي شبابنا",
    "title": "الدرس الأول: آداب التعامل مع الوالدين (نص استماع)",
    "path": "prep3/arabic/01-Arabic-U1-L1.html"
  },
  {
    "id": "prep3-arabic-u1-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى: قيم تحمي شبابنا",
    "title": "الدرس الثاني: أغلى من الذهب + اسم الفاعل",
    "path": "prep3/arabic/02-Arabic-U1-L2.html"
  },
  {
    "id": "prep3-arabic-u1-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى: قيم تحمي شبابنا",
    "title": "الدرس الثالث: الصداقة + اسم المفعول",
    "path": "prep3/arabic/03-Arabic-U1-L3.html"
  },
  {
    "id": "prep3-arabic-u1-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى: قيم تحمي شبابنا",
    "title": "الدرس الرابع: تحية للشباب (نص شعري)",
    "path": "prep3/arabic/04-Arabic-U1-L4.html"
  },
  {
    "id": "prep3-arabic-u1-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الأولى: قيم تحمي شبابنا",
    "title": "اختبار شامل على الوحدة الأولى",
    "path": "prep3/arabic/05-Arabic-U1-comp_test.html"
  },
  {
    "id": "prep3-arabic-u2-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية: نحو تفكير سليم",
    "title": "الدرس الأول - الوحدة الثانية",
    "path": "prep3/arabic/06-Arabic-U2-L1.html"
  },
  {
    "id": "prep3-arabic-u2-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية: نحو تفكير سليم",
    "title": "الدرس الثاني - الوحدة الثانية",
    "path": "prep3/arabic/07-Arabic-U2-L2.html"
  },
  {
    "id": "prep3-arabic-u2-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية: نحو تفكير سليم",
    "title": "الدرس الثالث - الوحدة الثانية",
    "path": "prep3/arabic/08-Arabic-U2-L3.html"
  },
  {
    "id": "prep3-arabic-u2-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية: نحو تفكير سليم",
    "title": "الدرس الرابع - الوحدة الثانية",
    "path": "prep3/arabic/09-Arabic-U2-L4.html"
  },
  {
    "id": "prep3-arabic-u2-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثانية: نحو تفكير سليم",
    "title": "اختبار شامل على الوحدة الثانية",
    "path": "prep3/arabic/10-Arabic-U2-comp_test.html"
  },
  {
    "id": "prep3-arabic-u3-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة: أنا والمستقبل",
    "title": "الدرس الأول: بناء المستقبل في عصر الآلة",
    "path": "prep3/arabic/11-Arabic-U3-L1.html"
  },
  {
    "id": "prep3-arabic-u3-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة: أنا والمستقبل",
    "title": "الدرس الثاني: حرفتك بين يديك",
    "path": "prep3/arabic/12-Arabic-U3-L2.html"
  },
  {
    "id": "prep3-arabic-u3-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة: أنا والمستقبل",
    "title": "الدرس الثالث: مستقبل مصر في الزراعة",
    "path": "prep3/arabic/13-Arabic-U3-L3.html"
  },
  {
    "id": "prep3-arabic-u3-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة: أنا والمستقبل",
    "title": "الدرس الرابع: اصنع بيدك مجدك",
    "path": "prep3/arabic/14-Arabic-U3-L4.html"
  },
  {
    "id": "prep3-arabic-u3-exam",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "arabic",
    "subjectLabel": "اللغة العربية",
    "unit": "الوحدة الثالثة: أنا والمستقبل",
    "title": "اختبار شامل على الوحدة الثالثة",
    "path": "prep3/arabic/15-Arabic-U3-comp_test.html"
  },
  {
    "id": "prep3-english-u1-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 1 - Unit 1",
    "path": "prep3/english/01-English-U1-L1.html"
  },
  {
    "id": "prep3-english-u1-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 2 - Unit 1",
    "path": "prep3/english/02-English-U1-L2.html"
  },
  {
    "id": "prep3-english-u1-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 3 - Unit 1",
    "path": "prep3/english/03-English-U1-L3.html"
  },
  {
    "id": "prep3-english-u1-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 4 - Unit 1",
    "path": "prep3/english/04-English-U1-L4.html"
  },
  {
    "id": "prep3-english-u1-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 5 - Unit 1",
    "path": "prep3/english/05-English-U1-L5.html"
  },
  {
    "id": "prep3-english-u1-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Lesson 6 - Unit 1",
    "path": "prep3/english/06-English-U1-L6.html"
  },
  {
    "id": "prep3-english-u1-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 1",
    "title": "Unit 1 Comprehensive Exam",
    "path": "prep3/english/07-English-U1-comp_test.html"
  },
  {
    "id": "prep3-english-u2-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 1 - Unit 2",
    "path": "prep3/english/08-English-U2-L1.html"
  },
  {
    "id": "prep3-english-u2-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 2 - Unit 2",
    "path": "prep3/english/09-English-U2-L2.html"
  },
  {
    "id": "prep3-english-u2-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 3 - Unit 2",
    "path": "prep3/english/10-English-U2-L3.html"
  },
  {
    "id": "prep3-english-u2-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 4 - Unit 2",
    "path": "prep3/english/11-English-U2-L4.html"
  },
  {
    "id": "prep3-english-u2-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 5 - Unit 2",
    "path": "prep3/english/12-English-U2-L5.html"
  },
  {
    "id": "prep3-english-u2-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Lesson 6 - Unit 2",
    "path": "prep3/english/13-English-U2-L6.html"
  },
  {
    "id": "prep3-english-u2-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 2",
    "title": "Unit 2 Comprehensive Exam",
    "path": "prep3/english/14-English-U2-comp_test.html"
  },
  {
    "id": "prep3-english-u3-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 1 - Unit 3",
    "path": "prep3/english/15-English-U3-L1.html"
  },
  {
    "id": "prep3-english-u3-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 2 - Unit 3",
    "path": "prep3/english/16-English-U3-L2.html"
  },
  {
    "id": "prep3-english-u3-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 3 - Unit 3",
    "path": "prep3/english/17-English-U3-L3.html"
  },
  {
    "id": "prep3-english-u3-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 4 - Unit 3",
    "path": "prep3/english/18-English-U3-L4.html"
  },
  {
    "id": "prep3-english-u3-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 5 - Unit 3",
    "path": "prep3/english/19-English-U3-L5.html"
  },
  {
    "id": "prep3-english-u3-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Lesson 6 - Unit 3",
    "path": "prep3/english/20-English-U3-L6.html"
  },
  {
    "id": "prep3-english-u3-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 3",
    "title": "Unit 3 Comprehensive Exam",
    "path": "prep3/english/21-English-U3-comp_test.html"
  },
  {
    "id": "prep3-english-rev1-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Review 1",
    "title": "Review 1 - Lesson 1",
    "path": "prep3/english/22-English-Rev1-L1.html"
  },
  {
    "id": "prep3-english-rev1-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Review 1",
    "title": "Review 1 - Lesson 2",
    "path": "prep3/english/23-English-Rev1-L2.html"
  },
  {
    "id": "prep3-english-u4-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 1 - Unit 4",
    "path": "prep3/english/24-English-U4-L1.html"
  },
  {
    "id": "prep3-english-u4-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 2 - Unit 4",
    "path": "prep3/english/25-English-U4-L2.html"
  },
  {
    "id": "prep3-english-u4-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 3 - Unit 4",
    "path": "prep3/english/26-English-U4-L3.html"
  },
  {
    "id": "prep3-english-u4-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 4 - Unit 4",
    "path": "prep3/english/27-English-U4-L4.html"
  },
  {
    "id": "prep3-english-u4-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 5 - Unit 4",
    "path": "prep3/english/28-English-U4-L5.html"
  },
  {
    "id": "prep3-english-u4-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Lesson 6 - Unit 4",
    "path": "prep3/english/29-English-U4-L6.html"
  },
  {
    "id": "prep3-english-u4-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 4",
    "title": "Unit 4 Comprehensive Exam",
    "path": "prep3/english/30-English-U4-comp_test.html"
  },
  {
    "id": "prep3-english-u5-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 1 - Unit 5",
    "path": "prep3/english/31-English-U5-L1.html"
  },
  {
    "id": "prep3-english-u5-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 2 - Unit 5",
    "path": "prep3/english/32-English-U5-L2.html"
  },
  {
    "id": "prep3-english-u5-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 3 - Unit 5",
    "path": "prep3/english/33-English-U5-L3.html"
  },
  {
    "id": "prep3-english-u5-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 4 - Unit 5",
    "path": "prep3/english/34-English-U5-L4.html"
  },
  {
    "id": "prep3-english-u5-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 5 - Unit 5",
    "path": "prep3/english/35-English-U5-L5.html"
  },
  {
    "id": "prep3-english-u5-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Lesson 6 - Unit 5",
    "path": "prep3/english/36-English-U5-L6.html"
  },
  {
    "id": "prep3-english-u5-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 5",
    "title": "Unit 5 Comprehensive Exam",
    "path": "prep3/english/37-English-U5-comp_test.html"
  },
  {
    "id": "prep3-english-u6-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 1 - Unit 6",
    "path": "prep3/english/38-English-U6-L1.html"
  },
  {
    "id": "prep3-english-u6-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 2 - Unit 6",
    "path": "prep3/english/39-English-U6-L2.html"
  },
  {
    "id": "prep3-english-u6-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 3 - Unit 6",
    "path": "prep3/english/40-English-U6-L3.html"
  },
  {
    "id": "prep3-english-u6-l4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 4 - Unit 6",
    "path": "prep3/english/41-English-U6-L4.html"
  },
  {
    "id": "prep3-english-u6-l5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 5 - Unit 6",
    "path": "prep3/english/42-English-U6-L5.html"
  },
  {
    "id": "prep3-english-u6-l6",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Lesson 6 - Unit 6",
    "path": "prep3/english/43-English-U6-L6.html"
  },
  {
    "id": "prep3-english-u6-comp_test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Unit 6",
    "title": "Unit 6 Comprehensive Exam",
    "path": "prep3/english/44-English-U6-comp_test.html"
  },
  {
    "id": "prep3-english-rev2-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Review 2",
    "title": "Review 2 - Lesson 1",
    "path": "prep3/english/45-English-Rev2-L1.html"
  },
  {
    "id": "prep3-english-rev2-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Review 2",
    "title": "Review 2 - Lesson 2",
    "path": "prep3/english/46-English-Rev2-L2.html"
  },
  {
    "id": "prep3-english-model-1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Guidance Models",
    "title": "Guidance Model 1 - First Guidance Model",
    "path": "prep3/english/47-English-Model-1.html"
  },
  {
    "id": "prep3-english-model-2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Guidance Models",
    "title": "Guidance Model 2 - Second Guidance Model",
    "path": "prep3/english/48-English-Model-2.html"
  },
  {
    "id": "prep3-english-model-3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Guidance Models",
    "title": "Guidance Model 3 - Third Guidance Model",
    "path": "prep3/english/49-English-Model-3.html"
  },
  {
    "id": "prep3-english-model-4",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Guidance Models",
    "title": "Guidance Model 4 - Fourth Guidance Model",
    "path": "prep3/english/50-English-Model-4.html"
  },
  {
    "id": "prep3-english-model-5",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "english",
    "subjectLabel": "English",
    "unit": "Guidance Models",
    "title": "Guidance Model 5 - Fifth Guidance Model",
    "path": "prep3/english/51-English-Model-5.html"
  },
  {
    "id": "p3-01-social-u1-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 1 - الوحدة الأولى",
    "path": "prep3/social/01-Social-U1-L1.html"
  },
  {
    "id": "p3-02-social-u1-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 2 - الوحدة الأولى",
    "path": "prep3/social/02-Social-U1-L2.html"
  },
  {
    "id": "p3-03-social-u1-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "الدرس 3 - الوحدة الأولى",
    "path": "prep3/social/03-Social-U1-L3.html"
  },
  {
    "id": "p3-04-social-u1-comp-test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الأولى",
    "title": "اختبار شامل - الوحدة الأولى",
    "path": "prep3/social/04-Social-U1-comp_test.html"
  },
  {
    "id": "p3-05-social-u2-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 1 - الوحدة الثانية",
    "path": "prep3/social/05-Social-U2-L1.html"
  },
  {
    "id": "p3-06-social-u2-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 2 - الوحدة الثانية",
    "path": "prep3/social/06-Social-U2-L2.html"
  },
  {
    "id": "p3-07-social-u2-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "الدرس 3 - الوحدة الثانية",
    "path": "prep3/social/07-Social-U2-L3.html"
  },
  {
    "id": "p3-08-social-u2-comp-test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثانية",
    "title": "اختبار شامل - الوحدة الثانية",
    "path": "prep3/social/08-Social-U2-comp_test.html"
  },
  {
    "id": "p3-09-social-u3-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 1 - الوحدة الثالثة",
    "path": "prep3/social/09-Social-U3-L1.html"
  },
  {
    "id": "p3-10-social-u3-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 2 - الوحدة الثالثة",
    "path": "prep3/social/10-Social-U3-L2.html"
  },
  {
    "id": "p3-11-social-u3-l3",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "الدرس 3 - الوحدة الثالثة",
    "path": "prep3/social/11-Social-U3-L3.html"
  },
  {
    "id": "p3-12-social-u3-comp-test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الثالثة",
    "title": "اختبار شامل - الوحدة الثالثة",
    "path": "prep3/social/12-Social-U3-comp_test.html"
  },
  {
    "id": "p3-13-social-u4-l1",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الرابعة",
    "title": "الدرس 1 - الوحدة الرابعة",
    "path": "prep3/social/13-Social-U4-L1.html"
  },
  {
    "id": "p3-14-social-u4-l2",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الرابعة",
    "title": "الدرس 2 - الوحدة الرابعة",
    "path": "prep3/social/14-Social-U4-L2.html"
  },
  {
    "id": "p3-15-social-u4-comp-test",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "الوحدة الرابعة",
    "title": "اختبار شامل - الوحدة الرابعة",
    "path": "prep3/social/15-Social-U4-comp_test.html"
  },
  {
    "id": "p3-16-social-final-review",
    "stage": "prep3",
    "stageLabel": "الصف الثالث الإعدادي",
    "subject": "social",
    "subjectLabel": "الدراسات الاجتماعية",
    "unit": "المراجعة العامة",
    "title": "اختبار المراجعة العامة - الفصل الدراسي الأول",
    "path": "prep3/social/16-Social-Final-Review.html"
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
