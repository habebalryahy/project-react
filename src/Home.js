import React from "react";
import Apc from "./Apc";

function Home() {
  return (
    <>
      {/* قسم الهيرو */}
      <section className="bg-light py-5 text-center">
        <div className="container">
          <h1 className="display-4 fw-bold">مرحباً بك في موقعنا</h1>
          <p className="lead mt-3">
            هذه هي الصفحة الرئيسية ويمكنك تعديل النصوص والعناصر كما ترغب.
          </p>
          <button className="btn btn-primary btn-lg mt-3">
            ابدأ الآن
          </button>
        </div>
      </section>

      {/* المحتوى الرئيسي */}
      <main className="container my-5">
        <div className="row">
          <div className="col-12">
            <Apc />
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
