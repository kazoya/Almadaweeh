import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من المضاوي للصناعات الغذائية؟",
  "ما مجال المضاوي للصناعات الغذائية؟",
  "كيف يعمل محرّك موزّعون وجودة؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من المضاوي للصناعات الغذائية؟",
    answer: "المضاوي للصناعات الغذائية — المضاوي للصناعات الغذائية. المجال المعلن: صناعات غذائية حسب البطاقة. المصدر: https://almadaweeh-food.com",
    citations: [{ title: "almadaweeh-food.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال المضاوي للصناعات الغذائية؟",
    answer: "صناعات غذائية حسب البطاقة — عينة وجودة قبل الصفقة — السعر لا يُرسل إلا بعدك",
    citations: [{ title: "almadaweeh-food.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك موزّعون وجودة؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. عينة وجودة قبل الصفقة — السعر لا يُرسل إلا بعدك",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "النطاق من البريد qc@ وinfo@. الموقع لم يستجب. لا نختلق أصنافاً من أسماء قريبة. أرقام اللوح تجريبية.",
    citations: [{ title: "almadaweeh-food.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
