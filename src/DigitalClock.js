import React, { useState, useEffect } from "react";

// DigitalClock - React component (Bootstrap)
// الاستخدام: استورد هذا المكون في تطبيق React الخاص بك ثم أدرجه <DigitalClock />
// ملاحظة: تحتاج إلى تضمين CSS الخاص بـ Bootstrap (انظر التعليمات في الرسالة المصاحبة).
<br/> 

export default function DigitalClock({ showDate = true, locale }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id); // تنظيف عند إلغاء التركيب
  }, []);

  const usedLocale = locale || (typeof navigator !== "undefined" ? navigator.language : "en-US");

  const timeStr = now.toLocaleTimeString(usedLocale, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const dateStr = now.toLocaleDateString(usedLocale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg text-center p-4" style={{ minWidth: 280 }}>
        <div className="mb-2 text-muted">الوقت الحالي</div>

        {/* aria-live يسهّل قراءة الوقت بواسطة قارئ الشاشة */}
        <div className="display-4 fw-bold" aria-live="polite" aria-atomic="true">
          {timeStr}
        </div>

        {showDate && <div className="mt-2 text-secondary">{dateStr}</div>}

        <div className="mt-3">
          {/* زر اختياري لتحديث الوقت فورياً (ليس ضرورياً لأن الساعة تحدث كل ثانية) */}
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setNow(new Date())}
            aria-label="تحديث الوقت الآن"
          >
            تحديث الآن
          </button>
        </div>
      </div>
    </div>
  );
}
