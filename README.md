# ملف الأداء الوظيفي للمعلم
## Teacher Performance File

---

## 🇸🇦 النسخة العربية

### نبذة عن المشروع

**ملف الأداء الوظيفي للمعلم** هو صفحة إلكترونية متجاوبة وحديثة مصممة لعرض مؤهلات وإنجازات المعلم بطريقة احترافية. يتضمن المشروع 11 قسمًا شاملاً يغطي جميع جوانب الملف الوظيفي للمعلم.

### الميزات الرئيسية

✅ **دعم كامل للغة العربية** - واجهة مستخدم بالعربية مع دعم النصوص من اليمين إلى اليسار (RTL)

✅ **تصميم متجاوب** - يعمل بشكل مثالي على جميع الأجهزة (الهواتف الذكية، الأجهزة اللوحية، أجهزة الكمبيوتر)

✅ **11 قسم متكامل:**
1. نظرة عامة
2. المؤهلات العلمية
3. الخبرات الوظيفية
4. الإنجازات والجوائز
5. المهارات والكفاءات
6. البرامج التدريبية
7. المنشورات والأبحاث
8. مؤشرات الأداء
9. المشاركة المجتمعية
10. المراجع والتوصيات
11. معلومات التواصل

✅ **تنقل سريع** - أزرار سهلة للتنقل بين الأقسام المختلفة

✅ **إحصائيات الأداء** - عرض بصري لمؤشرات الأداء الرئيسية

✅ **تحميل ملف PDF** - إمكانية تحميل نسخة PDF من الملف الكامل

✅ **تصميم احترافي** - واجهة مستخدم جميلة مع تدرجات لونية وظلال حديثة

### كيفية التعديل محليًا

#### 1. استنساخ المستودع
```bash
git clone https://github.com/your-username/teacher-performance-file.git
cd teacher-performance-file
```

#### 2. تثبيت المتطلبات
```bash
npm install
# أو
pnpm install
```

#### 3. تشغيل خادم التطوير
```bash
npm run dev
# أو
pnpm dev
```

سيفتح المتصفح تلقائيًا على `http://localhost:3000`

#### 4. تعديل المحتوى

لتعديل محتوى الملف الوظيفي، قم بتحرير ملف `client/src/pages/Home.tsx`:

```tsx
const performanceData = {
  name: "اسم المعلم",
  position: "المسمى الوظيفي",
  school: "اسم المدرسة",
  email: "البريد الإلكتروني",
  phone: "رقم الهاتف",
  location: "الموقع الجغرافي",
  yearsExperience: 8,
  sections: [
    // أضف أقسامك هنا
  ]
};
```

#### 5. إضافة الصور والملفات

ضع الصور والملفات في مجلد `client/public/assets/` ثم أضف مسارها في الكود.

#### 6. حفظ التغييرات
```bash
git add .
git commit -m "تحديث محتوى الملف الوظيفي"
git push origin main
```

### الهيكل الأساسي للمشروع

```
teacher-performance-file/
├── client/
│   ├── public/
│   │   ├── assets/          # الصور والملفات
│   │   └── index.html       # الملف الرئيسي
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx     # صفحة الملف الوظيفي
│   │   ├── components/      # المكونات المعاد استخدامها
│   │   ├── App.tsx          # التطبيق الرئيسي
│   │   └── index.css        # الأنماط العامة
│   └── package.json
├── .github/
│   └── workflows/
│       └── deploy-pages.yml # سير العمل التلقائي
├── README.md                # هذا الملف
├── LICENSE                  # رخصة MIT
└── .gitignore              # الملفات المستثناة من Git
```

### النشر التلقائي

المشروع مُعد للنشر التلقائي عبر GitHub Pages. عند دفع أي تغييرات إلى الفرع الرئيسي (`main`)، سيتم نشر الموقع تلقائيًا على:

```
https://your-username.github.io/teacher-performance-file/
```

### الأمان والخصوصية

⚠️ **تنبيه أمني مهم:**
- لا تقم بحفظ كلمات المرور أو الرموز السرية في الملفات العامة
- تأكد من حذف أي معلومات حساسة قبل النشر
- استخدم ملف `.gitignore` لاستثناء الملفات الحساسة

### الترخيص

هذا المشروع مرخص تحت رخصة MIT. انظر ملف `LICENSE` للتفاصيل.

### التواصل والدعم

للمزيد من المعلومات أو الإبلاغ عن مشاكل، يرجى فتح issue في المستودع.

---

## 🇬🇧 English Version

### About the Project

**Teacher Performance File** is a modern and responsive web page designed to showcase a teacher's qualifications and achievements in a professional manner. The project includes 11 comprehensive sections covering all aspects of a teacher's professional portfolio.

### Key Features

✅ **Full Arabic Support** - User interface in Arabic with right-to-left (RTL) text support

✅ **Responsive Design** - Works perfectly on all devices (smartphones, tablets, computers)

✅ **11 Integrated Sections:**
1. Overview
2. Educational Qualifications
3. Professional Experience
4. Achievements and Awards
5. Skills and Competencies
6. Training Programs
7. Publications and Research
8. Performance Indicators
9. Community Participation
10. References and Recommendations
11. Contact Information

✅ **Quick Navigation** - Easy buttons to navigate between different sections

✅ **Performance Statistics** - Visual display of key performance indicators

✅ **PDF Download** - Ability to download a PDF version of the complete file

✅ **Professional Design** - Beautiful user interface with modern gradients and shadows

### How to Edit Locally

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/teacher-performance-file.git
cd teacher-performance-file
```

#### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

#### 3. Run Development Server
```bash
npm run dev
# or
pnpm dev
```

The browser will automatically open to `http://localhost:3000`

#### 4. Edit Content

To modify the professional file content, edit `client/src/pages/Home.tsx`:

```tsx
const performanceData = {
  name: "Teacher Name",
  position: "Job Title",
  school: "School Name",
  email: "Email Address",
  phone: "Phone Number",
  location: "Geographic Location",
  yearsExperience: 8,
  sections: [
    // Add your sections here
  ]
};
```

#### 5. Add Images and Files

Place images and files in the `client/public/assets/` folder and add their path in the code.

#### 6. Save Changes
```bash
git add .
git commit -m "Update professional file content"
git push origin main
```

### Project Structure

```
teacher-performance-file/
├── client/
│   ├── public/
│   │   ├── assets/          # Images and files
│   │   └── index.html       # Main file
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx     # Professional file page
│   │   ├── components/      # Reusable components
│   │   ├── App.tsx          # Main application
│   │   └── index.css        # Global styles
│   └── package.json
├── .github/
│   └── workflows/
│       └── deploy-pages.yml # Automatic deployment workflow
├── README.md                # This file
├── LICENSE                  # MIT License
└── .gitignore              # Excluded files from Git
```

### Automatic Deployment

The project is configured for automatic deployment via GitHub Pages. When you push changes to the main branch (`main`), the site will be automatically published to:

```
https://your-username.github.io/teacher-performance-file/
```

### Security and Privacy

⚠️ **Important Security Notice:**
- Do not save passwords or secret tokens in public files
- Make sure to remove any sensitive information before publishing
- Use `.gitignore` to exclude sensitive files

### License

This project is licensed under the MIT License. See the `LICENSE` file for details.

### Contact and Support

For more information or to report issues, please open an issue in the repository.

---

**آخر تحديث | Last Updated:** November 17, 2024
