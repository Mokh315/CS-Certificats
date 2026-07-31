منصة إصدار الشهادات — وحدة العلاقات العامة، كلية العلوم، جامعة القصيم
Certificate Issuing Platform — Public Relations Unit, College of Science, Qassim University
==========================================================================================

التطبيق ثنائي اللغة: واجهة عربية/إنجليزية، وشهادات تصدر بالعربية أو الإنجليزية.
Bilingual app: Arabic/English interface, and certificates issued in either language.

محتويات هذا المجلد جاهزة للنشر كما هي. لا تعدّل أسماء الملفات.
The contents of this folder are ready to publish as-is. Do not rename the files.

  index.html            التطبيق (المكتبات + 13 خطًا + نموذج الكلية مضمّنة)
  manifest.webmanifest  بيانات التثبيت على الجوال
  sw.js                 العمل بدون إنترنت
  icons/                أيقونات التطبيق
  fonts/                8 خطوط عربية + 5 خطوط لاتينية
  _headers              إعدادات الاستضافة (Netlify)

نموذج الكلية المعتمد مُضمَّن داخل التطبيق ويظهر كأول تصميم في تبويب «النموذج».
لتغيير النموذج مستقبلًا دون تعديل التطبيق، ضع بجانب index.html:

  template.png    نموذج بديل
  logo.png        شعار
  signature.png   توقيع

  الصيغ المقبولة: png / jpg / jpeg / webp

عند تحديث أي ملف: افتح sw.js وغيّر رقم النسخة
    const VERSION = 'qu-cert-v2';
إلى v3 ثم v4 وهكذا، ثم أعد الرفع.

النشر السريع:  https://app.netlify.com/drop  ← اسحب هذا المجلد ← انسخ الرابط.
Quick deploy:  https://app.netlify.com/drop  ← drag this folder ← copy the link.
