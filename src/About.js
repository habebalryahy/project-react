import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function About() {
  return (
    <div className="container py-5">

      {/* العنوان */}
      <div className="row mb-5 text-center">
        <div className="col">
          <h1 className="display-5 fw-bold text-primary">About Our Applications</h1>
          <p className="lead text-muted mt-3 w-75 mx-auto">
            يقدم موقعنا مجموعة من التطبيقات المصممة لتسهيل حياتك اليومية، وتمكينك من
            الوصول إلى الأدوات التي تحتاجها بسرعة وسهولة.
          </p>
        </div>
      </div>

      {/* بطاقات التطبيقات */}
      <div className="row g-4">

        {/* بطاقة */}
        {[
          {
            title: "آلة حاسبة",
            text: "قم بإجراء العمليات الحسابية بسرعة وسهولة باستخدام واجهة بسيطة وواضحة.",
            color: "primary"
          },
          {
            title: "ساعة رقمية",
            text: "اعرض الوقت الحالي بشكل رقمي مع تحديث لحظي ودقة عالية.",
            color: "success"
          },
          {
            title: "تطبيق الطقس",
            text: "اعرف حالة الطقس المتوقعة في موقعك مع تحديثات فورية ودقيقة.",
            color: "info"
          },
          {
            title: "قائمة لاعبي منتخب البرازيل",
            text: "استعرض قائمة اللاعبين مع معلومات تفصيلية عن كل لاعب في المنتخب البرازيلي.",
            color: "warning"
          }
        ].map((card, index) => (
          <div className="col-md-3" key={index}>
            <div className={`card h-100 border-${card.color} border-2 shadow-sm rounded-4 card-hover`}>
              <div className="card-body">
                <h5 className={`card-title text-${card.color} fw-bold`}>{card.title}</h5>
                <p className="card-text text-muted">{card.text}</p>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* صف إضافي */}
      <div className="row g-4 mt-4">

        {[
          {
            title: "تطبيق إدارة المهام",
            text: "نظم مهامك اليومية، أنشئ قوائم، وتتبع مدى إنجازك بسهولة وفعالية.",
            color: "danger"
          },
          {
            title: "تطبيق الملاحظات",
            text: "دوّن أفكارك بسرعة واحتفظ بملاحظاتك في مكان واحد مع إمكانية البحث.",
            color: "secondary"
          },
          {
            title: "تطبيق المؤقت والتنبيه",
            text: "استخدم المؤقتات وأدوات التذكير لإدارة وقتك بكفاءة أعلى.",
            color: "dark"
          }
        ].map((card, index) => (
          <div className="col-md-4" key={index}>
            <div className={`card h-100 border-${card.color} border-2 shadow-sm rounded-4 card-hover`}>
              <div className="card-body">
                <h5 className={`card-title text-${card.color} fw-bold`}>{card.title}</h5>
                <p className="card-text text-muted">{card.text}</p>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* الختام */}
      <div className="row mt-5">
        <div className="col text-center">
          <p className="text-muted fs-5">
            نعمل باستمرار على إضافة المزيد من التطبيقات لتلبية احتياجاتكم اليومية.
          </p>
        </div>
      </div>

      {/* تنسيقات إضافية */}
      <style>{`
        .card-hover {
          transition: transform 0.2s ease, box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-7px);
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15);
        }
      `}</style>

    </div>
  );
}
