import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, Mail, Phone, MapPin, Award, BookOpen, Users, BarChart3, Briefcase, Heart } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("overview");

  const performanceData = {
    name: "أحمد محمد علي",
    position: "معلم اللغة العربية",
    school: "مدرسة النور الابتدائية",
    email: "ahmed.ali@school.edu.sa",
    phone: "+966 50 123 4567",
    location: "الرياض، المملكة العربية السعودية",
    yearsExperience: 8,
    sections: [
      {
        id: "overview",
        title: "نظرة عامة",
        icon: "📋",
        content: "معلم متمرس في تدريس اللغة العربية بخبرة 8 سنوات في التعليم. متخصص في تطوير مهارات الكتابة والقراءة والتحدث. حاصل على عدة شهادات تدريبية في مجال التعليم الحديث والتكنولوجيا التعليمية."
      },
      {
        id: "qualifications",
        title: "المؤهلات العلمية",
        icon: "🎓",
        content: "درجة البكالوريوس في اللغة العربية من جامعة الملك سعود (2016)\nدبلوم التربية والتدريس من معهد الدراسات التربوية (2017)\nشهادة في التعليم الإلكتروني من أكاديمية التدريب المهني (2020)"
      },
      {
        id: "experience",
        title: "الخبرات الوظيفية",
        icon: "💼",
        content: "معلم اللغة العربية - مدرسة النور الابتدائية (2016 - الحالي)\nمعلم اللغة العربية - مدرسة الفرقان المتوسطة (2015 - 2016)\nمدرب لغة عربية - مركز التدريب التعليمي (2014 - 2015)"
      },
      {
        id: "achievements",
        title: "الإنجازات والجوائز",
        icon: "🏆",
        content: "جائزة أفضل معلم للعام الدراسي 2022-2023\nشهادة تقدير من إدارة التعليم بالرياض\nتطوير منهج تفاعلي لتعليم اللغة العربية\nقيادة برنامج محو الأمية بالمدرسة (2021-2022)"
      },
      {
        id: "skills",
        title: "المهارات والكفاءات",
        icon: "⭐",
        content: "إتقان اللغة العربية (فصحى وعامية)\nتصميم المناهج التعليمية\nاستخدام التكنولوجيا التعليمية\nإدارة الفصل الدراسي\nتقييم الطلاب وتطويرهم\nالتواصل الفعال مع الطلاب والأولياء"
      },
      {
        id: "training",
        title: "البرامج التدريبية",
        icon: "📚",
        content: "برنامج التعليم الإلكتروني المتقدم (2022)\nورشة عمل في تطوير مهارات التفكير الناقد (2021)\nدورة تدريبية في استراتيجيات التدريس الحديثة (2020)\nبرنامج تطوير القيادة التعليمية (2019)"
      },
      {
        id: "publications",
        title: "المنشورات والأبحاث",
        icon: "📖",
        content: "بحث بعنوان: تأثير التعليم الإلكتروني على تحصيل الطلاب (2022)\nمقالة في مجلة التعليم: استراتيجيات تدريس اللغة العربية (2021)\nدليل عملي: تطبيقات الذكاء الاصطناعي في التعليم (2023)"
      },
      {
        id: "performance",
        title: "مؤشرات الأداء",
        icon: "📊",
        content: "معدل نجاح الطلاب: 95%\nرضا الطلاب عن التدريس: 4.8/5\nمشاركة الطلاب في الأنشطة: 90%\nتحسن التحصيل الدراسي: 25% سنويًا"
      },
      {
        id: "community",
        title: "المشاركة المجتمعية",
        icon: "🤝",
        content: "عضو في جمعية معلمي اللغة العربية\nمتطوع في برامج محو الأمية\nمشارك في المؤتمرات التعليمية الإقليمية\nقيادة برامج التوعية الثقافية بالمدرسة"
      },
      {
        id: "references",
        title: "المراجع والتوصيات",
        icon: "✍️",
        content: "مدير المدرسة: د. فاطمة محمد - fatemah@school.edu.sa\nمشرف المادة: أ. محمود حسن - mahmoud@school.edu.sa\nمدير إدارة التعليم: أ. علي الدعيع - ali.alduaie@education.gov.sa"
      },
      {
        id: "contact",
        title: "معلومات التواصل",
        icon: "📞",
        content: "البريد الإلكتروني: ahmed.ali@school.edu.sa\nالهاتف: +966 50 123 4567\nالموقع: الرياض، المملكة العربية السعودية\nالمدرسة: مدرسة النور الابتدائية"
      }
    ]
  };

  const currentSection = performanceData.sections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Users className="w-16 h-16" />
            </div>
            <div className="flex-1 text-center md:text-right">
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{performanceData.name}</h1>
              <p className="text-xl text-blue-100 mb-4">{performanceData.position}</p>
              <p className="text-lg text-blue-100">{performanceData.school}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-end mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>{performanceData.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{performanceData.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{performanceData.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Navigation Tabs */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-2 pb-4 min-w-max md:min-w-0 md:flex-wrap justify-center md:justify-start">
            {performanceData.sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeSection === section.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <span className="mr-2">{section.icon}</span>
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Card */}
        {currentSection && (
          <Card className="mb-12 shadow-xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl flex items-center gap-3">
                <span className="text-3xl">{currentSection.icon}</span>
                {currentSection.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="prose prose-lg max-w-none text-right">
                {currentSection.content.split('\n').map((line, idx) => (
                  <p key={idx} className="text-gray-700 mb-3 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">سنوات الخبرة</p>
              <p className="text-3xl font-bold text-blue-600">{performanceData.yearsExperience}</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">الجوائز</p>
              <p className="text-3xl font-bold text-green-600">5+</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <BookOpen className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">البرامج التدريبية</p>
              <p className="text-3xl font-bold text-purple-600">12+</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-gray-600 text-sm mb-1">معدل النجاح</p>
              <p className="text-3xl font-bold text-orange-600">95%</p>
            </CardContent>
          </Card>
        </div>

        {/* Download Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center mb-12">
          <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">تحميل الملف الكامل</h3>
          <p className="text-gray-600 mb-6">قم بتحميل نسخة PDF من ملف الأداء الوظيفي الكامل</p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 mx-auto">
            <Download className="w-5 h-5" />
            تحميل ملف PDF
          </Button>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-600 py-8 border-t border-gray-200">
          <p className="mb-2">© 2024 ملف الأداء الوظيفي للمعلم</p>
          <p className="text-sm">آخر تحديث: {new Date().toLocaleDateString('ar-SA')}</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Heart className="w-4 h-4 text-red-500" />
            <span>تم إنشاء هذا الملف بعناية واهتمام</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
