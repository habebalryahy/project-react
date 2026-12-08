
import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const DEFAULT_FEATURES = [
  {
    icon: "🇧🇷",
    title: "BrazilPlayersGallery",
    description: "قائمة أسماء مبدئية لاعبي منتخب البرازيل.",
    bg: "#fff3cd",
    cta: {
      label: "تعرف على القائمة الآن",
      path: "/brazil-gallery",
    },
  },
  {
    icon: "🧮",
    title: "آلة حاسبة",
    description: "أداة حسابية فعّالة لإجراء العمليات الحسابية.",
    bg: "#d1e7dd",
    cta: {
      label: "ابدأ الحساب الآن",
      path: "/CalculatorApp",
    },
  },
  {
    icon: "☀️",
    title: "حالة الطقس",
    description: "تابع حالة الطقس في مدينتك.",
    bg: "#cfe9ff",
    cta: {
      label: "اعرف الطقس الآن",
      path: "/WeatherApp",
    },
  },
  {
    icon: "⏰",
    title: "الساعة الذكية",
    description: "اعرف الوقت بدقة مع عرض مميز.",
    bg: "#e0f7fa",
    cta: {
      label: "اعرف الوقت الآن",
      path: "/DigitalClock",
    },
  },
  {
    icon: "📜",
    title: "اقتباسات ملهمة",
    description: "اكتشف أجمل الاقتباسات.",
    bg: "#fff7e6",
    cta: {
      label: "استكشف الاقتباسات",
      path: "/RandomQuote",
    },
  },
  {
    icon: "📝",
    title: "قائمة مهامي",
    description: "نظم أعمالك اليومية بسهولة.",
    bg: "#f0f9ff",
    cta: {
      label: "ابدأ بإدارة مهامي",
      path: "/TodoApp",
    },
  },
];

export default function FeaturesSection({
  id = "features",
  className = "",
  title = "مزايا المنتج",
  subtitle = "لماذا يختارنا العملاء",
  features = DEFAULT_FEATURES,
}) {
  return (
    <section
      id={id}
      className={`py-5 ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="container">

        {/* عنوان القسم */}
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto text-center">
            <h2 id={`${id}-title`} className="h3 mb-2">
              {title}
            </h2>

            <p className="text-muted mb-0">
              {subtitle}
            </p>
          </div>
        </div>

        {/* بطاقات التطبيقات */}
        <div className="row gx-4 gy-4">
          {features.map((f, idx) => (
            <div
              key={f.cta?.path || idx}
              className="col-12 col-md-6 col-lg-4"
            >
              <article className="card h-100 border-0 shadow-sm">

                <div className="card-body d-flex align-items-start">

                  {/* الأيقونة */}
                  <div className="me-3 flex-shrink-0">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 60,
                        height: 60,
                        backgroundColor: f.bg || "#f1f3f5",
                      }}
                      aria-hidden="true"
                    >
                      <span className="fs-4">
                        {f.icon || "⭐"}
                      </span>
                    </div>
                  </div>

                  {/* محتوى البطاقة */}
                  <div>
                    <h5 className="card-title fw-bold mb-2">
                      {f.title}
                    </h5>

                    <p className="card-text text-muted mb-0">
                      {f.description}
                    </p>
                  </div>

                </div>

                {/* الانتقال باستخدام Link */}
                {f.cta?.path && (
                  <div className="card-footer bg-transparent border-0 pb-3">
                    <Link
                      to={f.cta.path}
                      className="btn btn-sm btn-outline-primary rounded-pill px-4"
                    >
                      {f.cta.label || "المزيد"} ←
                    </Link>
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

FeaturesSection.propTypes = {
  id: PropTypes.string,
  className: PropTypes.string,
  title: PropTypes.node,
  subtitle: PropTypes.node,
  features: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.node,
      ]),
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      bg: PropTypes.string,
      cta: PropTypes.shape({
        label: PropTypes.string,
        path: PropTypes.string,
      }),
    })
  ),
};
