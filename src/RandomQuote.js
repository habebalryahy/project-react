// Random Quote Component (React + Bootstrap)
// Usage:
// 1) If you're using Create React App or similar, install Bootstrap: `npm install bootstrap`
// 2) Import Bootstrap once (e.g. in index.js or App.js):
//    import 'bootstrap/dist/css/bootstrap.min.css';
// 3) Copy this file into your project (e.g. src/components/RandomQuote.jsx) and import it:
//    import RandomQuote from './components/RandomQuote';
//    <RandomQuote />

import React, { useState, useEffect } from 'react';

export default function RandomQuote() {
  // تعديل مصفوفة الاقتباسات كما تشاء
  const quotes = [
    { text: 'النجاح هو الانتقال من فشل إلى فشل دون فقدان الحماس.', author: 'ونستون تشرشل' },
    { text: 'كن التغيير الذي تريد رؤيته في العالم.', author: 'المهاتما غاندي' },
    { text: 'الحياة إما مغامرة جريئة أو لا شيء على الإطلاق.', author: 'هيلين كيلر' },
    { text: 'العقل مثل المظلة. يعمل فقط عندما يكون مفتوحًا.', author: 'ألبرت أينشتاين' },
    { text: 'لا تحلم بحياة أفضل — ابنها.', author: 'نابليون هيل' }
  ];

  const [index, setIndex] = useState(() => Math.floor(Math.random() * quotes.length));
  const [fade, setFade] = useState(false);

  // لبدء مع تأثير دخول لطيف
  useEffect(() => {
    setFade(true);
    const id = setTimeout(() => setFade(false), 350);
    return () => clearTimeout(id);
  }, [index]);

  function nextQuote() {
    if (quotes.length <= 1) return;
    let i = index;
    while (i === index) {
      i = Math.floor(Math.random() * quotes.length);
    }
    setIndex(i);
  }

  function copyQuote() {
    const full = `"${quotes[index].text}" — ${quotes[index].author}`;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(full).catch(() => {});
    } else {
      // fallback
      const el = document.createElement('textarea');
      el.value = full;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
  }

  function shareTwitter() {
    const params = new URLSearchParams({ text: `"${quotes[index].text}" — ${quotes[index].author}` });
    const url = `https://twitter.com/intent/tweet?${params.toString()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="d-flex justify-content-center my-4">
      <div className="card shadow-sm" style={{ maxWidth: 680, width: '100%' }}>
        <div className="card-body">
          <div className={`mb-3 ${fade ? 'animate-fade' : ''}`} style={{ transition: 'opacity 300ms' }}>
            <blockquote className="blockquote mb-0">
              <p style={{ fontSize: '1.25rem', lineHeight: 1.4 }}>
                “{quotes[index].text}”
              </p>
              <footer className="blockquote-footer mt-2">{quotes[index].author}</footer>
            </blockquote>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-primary btn-sm" onClick={nextQuote} aria-label="اقتباس جديد">اقتباس جديد</button>
            <button className="btn btn-outline-secondary btn-sm" onClick={copyQuote} aria-label="نسخ الاقتباس">نسخ</button>
            <button className="btn btn-outline-info btn-sm" onClick={shareTwitter} aria-label="مشاركة تويتر">تويتر</button>
            <div className="ms-auto text-muted align-self-center small">{index + 1} / {quotes.length}</div>
          </div>
        </div>
      </div>

      {/* مزيج بسيط لتأثير التلاشي: نضيف CSS داخليًا هنا لتجنب الحاجة لملف منفصل */}
      <style>{`
        .animate-fade { opacity: 0; }
        .card .animate-fade { opacity: 1; }
      `}</style>
    </div>
  );
}
