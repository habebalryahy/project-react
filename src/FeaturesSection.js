import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

// FeaturesSection.jsx
// ملاحظة: هذا المكون يفترض أن Bootstrap (CSS) مُحمَّل في التطبيق (مثلاً عبر index.html أو import 'bootstrap/dist/css/bootstrap.min.css').
// يمكن تمرير مصفوفة العناصر عبر prop `features`، أو الاعتماد على القيم الافتراضية في الأسفل.

export default function FeaturesSection({
  id = "features",
  className = "",
  title = "مزايا المنتج",
  subtitle = "لماذا يختارنا العملاء",
  features = DEFAULT_FEATURES,
}) {
  return (
    <section id={id} className={`py-5 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto text-center">
            <h2 id={`${id}-title`} className="h3 mb-2">
              {title}
            </h2>
            <p className="text-muted mb-0">{subtitle}</p>
          </div>
        </div>

        <div className="row gx-4 gy-4">
          {features.map((f, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <article className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex">
                  <div className="me-3 flex-shrink-0">
                    {/* أيقونة داخل دائرة */}
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 56,
                        height: 56,
                        backgroundColor: f.bg || "#f1f3f5",
                      }}
                      aria-hidden="true"
                    >
                      {/* المستخدم يمكنه تمرير SVG أو اسم أيقونة (string). إذا كانت string مفترضة كـ 'emoji' أو اسم 'bi-*' فنعرضها كنص */}
                      {f.icon ? (
                        typeof f.icon === "string" ? (
                          <span className="fs-4" aria-hidden="true">{f.icon}</span>
                        ) : (
                          // إذا أُعطي عنصر React (SVG) نعرضه مباشرة
                          f.icon
                        )
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="28"
                          height="28"
                          fill="currentColor"
                          className="bi bi-star"
                          viewBox="0 0 16 16"
                        >
                          <path d="M2.866 14.85c-.078.444.36.791.746.593l3.39-1.88 3.389 1.88c.386.198.824-.149.746-.592l-.647-3.766 2.737-2.668c.329-.321.158-.888-.283-.95l-3.78-.55L8.465.792a.513.513 0 0 0-.927 0L5.354 6.365l-3.78.55c-.441.062-.612.63-.283.95l2.737 2.668-.647 3.766z" />
                        </svg>
                      )}
                    </div>
                  </div>

                  <div>
                    <h5 className="card-title mb-1">{f.title}</h5>
                    <p className="card-text text-muted mb-0">{f.description}</p>
                  </div>
                </div>

                {/* Footer صغير يحتوي زر أو رابط (اختياري) */}
                {f.cta && (
                  <div className="card-footer bg-transparent border-0">
                    <a href={f.cta.href || "#"} className="btn btn-sm btn-outline-primary">
                      {f.cta.label || "المزيد"}
                    </a>
                  </div>
                )}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// مثال بيانات افتراضية
<ul>
<li className="nav-item">
              <Link to="/WeatherApp" className="nav-link text-white px-3 py-2">
                
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/CalculatorApp" className="nav-link text-white px-3 py-2">
                
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/brazil-gallery" className="nav-link text-white px-3 py-2">
                
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/RandomQuote" className="nav-link text-white px-3 py-2">
              
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/DigitalClock" className="nav-link text-white px-3 py-2">
              
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/TodoApp" className="nav-link text-white px-3 py-2">
              
              </Link>
            </li>
</ul>
const DEFAULT_FEATURES = [
  
  {
    icon: "🇧🇷",
    title: "BrazilPlayersGallery",
    description: 
    " قائمة أسماء مبدئية لاعبي منتخب البرازيل. يمكنك تعديلها كما تريد.",
    bg: "#fff3cd",
    "cta": { "label": "تعرف على القائمة الان", "href": "/brazil-gallery" }
    
    
  },
  {
    icon: "🧮",
    title: "آلة حاسبة",
    description: "أداة حسابية فعّالة تساعدك على إجراء العمليات الحسابية بسرعة وسهولة.",
    bg: "#d1e7dd",
    
    "cta": { "label": "ابدأ الحساب الآن", "href": "/CalculatorApp" }
},

{
  icon: "☀️",
  title: "حالة الطقس",
  description: "تابع حالة الطقس بدقة في مدينتك مع تحديثات لحظية وتوقعات يومية.",
  bg: "#cfe9ff",
  "cta": { "label": "اعرف الطقس الآن", "href": "/WeatherApp" }
},

 {
  icon: "⏰",
  title: "الساعة الذكية",
  description: "اعرف الوقت بدقة مع عرض مميز وسهل القراءة.",
  bg: "#e0f7fa",
  "cta": { label: "اعرف الوقت الآن", href: "/DigitalClock" }
},

{
  icon: "📜",
  title: "اقتباسات ملهمة",
  description: "اكتشف أجمل الاقتباسات التي تمنحك الإلهام كل يوم.",
  bg: "#fff7e6",
  "cta": { label: "استكشف الاقتباسات", href: "/RandomQuote" }
},

{
  icon: "📝",
  title: "قائمة مهامي",
  description: "قم بتنظيم أعمالك اليومية وتتبّع إنجازاتك بسهولة وفعالية.",
  bg: "#f0f9ff",
  "cta": { label: "ابدأ بإدارة مهامك", href: "/TodoApp" }
}

];

FeaturesSection.propTypes = {
  id: PropTypes.string,
  className: PropTypes.string,
  title: PropTypes.node,
  subtitle: PropTypes.node,
  features: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      bg: PropTypes.string,
      cta: PropTypes.shape({ label: PropTypes.string, href: PropTypes.string }),
    })
  ),
};

// ----- مثال استخدام -----
// في ملف آخر:
// import FeaturesSection from './FeaturesSection';
//
// <FeaturesSection
//   title="لماذا نحن"
//   subtitle="مجموعة من الميزات المصممة لخدمتك"
//   features={[
//     { icon: <svg>...</svg>, title: 'قابلية التخصيص', description: '...'},
//     { icon: '🚀', title: 'انطلاقة سريعة', description: '...'},
//   ]}
// />
