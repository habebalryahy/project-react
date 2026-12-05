// React component: Brazil Players Gallery
// منسَّق بالكامل باستخدام Bootstrap + تحسينات إضافية

import React, { useEffect, useState } from 'react';

const DEFAULT_PLAYERS = [
  'Neymar',
  'Vinícius Júnior',
  'Alisson Becker',
  'Casemiro',
  'Marquinhos',
  'João Pedro',
  'Raphinha',
  'Rodrygo'
];

async function fetchImageForName(name) {
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(name)}&origin=*`;
    const searchRes = await fetch(searchUrl);
    const searchJson = await searchRes.json();
    const first = searchJson?.query?.search?.[0];
    if (!first) return { name, image: null, title: null, pageUrl: null };

    const title = first.title;

    const imageUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&titles=${encodeURIComponent(title)}&pithumbsize=640&origin=*`;
    const imgRes = await fetch(imageUrl);
    const imgJson = await imgRes.json();
    const pages = imgJson?.query?.pages || {};
    const page = Object.values(pages)[0];
    const thumb = page?.thumbnail?.source || null;

    const pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

    return { name, image: thumb, title, pageUrl };
  } catch (err) {
    console.error('fetchImageForName error', name, err);
    return { name, image: null, title: null, pageUrl: null };
  }
}

export default function BrazilPlayersGallery({ players = DEFAULT_PLAYERS }) {
  const [playersData, setPlayersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    async function load() {
      try {
        const promises = players.map((p) => fetchImageForName(p));
        const results = await Promise.all(promises);
        if (mounted) setPlayersData(results);
      } catch (e) {
        console.error(e);
        if (mounted) setError('حدث خطأ أثناء جلب الصور.');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [players]);

  return (
    <div className="container my-5">
      
      {/* عنوان جذاب */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-success">
          🇧🇷 معرض لاعبي منتخب البرازيل</h1>
        <p className="text-muted mt-2">
          يتم جلب الصور تلقائيًا من ويكيبيديا — إن كانت متوفرة.
        </p>
        <hr className="w-25 mx-auto text-success" />
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-3">جاري تحميل الصور...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center">{error}</div>
      )}

      {/* شبكة الكاردات */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {playersData.map((p, idx) => (
          <div className="col" key={idx}>
            
            <div className="card shadow-sm border-0 rounded-4 h-100 card-hover">
              
              {p.image ? (
                <img
                  src={p.image}
                  className="card-img-top rounded-top-4"
                  alt={p.name}
                  style={{ objectFit: 'cover', height: 240 }}
                />
              ) : (
                <div
                  className="d-flex align-items-center justify-content-center bg-light rounded-top-4"
                  style={{ height: 240 }}
                >
                  <span className="text-secondary">لا توجد صورة</span>
                </div>
              )}

              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold text-success">{p.name}</h5>

                {p.title && (
                  <p className="card-text small text-muted mb-2">
                    {p.title}
                  </p>
                )}

                {/* أزرار أسفل البطاقة */}
                <div className="mt-auto d-flex justify-content-between">
                  <a
                    href={p.pageUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-success"
                  >
                    ويكيبيديا
                  </a>

                  {p.image ? (
                    <a
                      href={p.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-success"
                    >
                      الصورة
                    </a>
                  ) : (
                    <button className="btn btn-sm btn-outline-secondary" disabled>
                      لا يوجد
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      <p className="text-muted small text-center mt-4">
        جودة الصور تعتمد على توفرها في ويكيبيديا.
      </p>

      {/* CSS لتحسين الـ hover */}
      <style>{`
        .card-hover {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.15);
        }
      `}</style>

    </div>
  );
}
