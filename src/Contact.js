import React, { useState, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const formRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((s) => ({ ...s, [name]: value }));
  }

  function validateEmail(email) {
    return /^\S+@\S+\.\S+$/.test(email);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formEl = formRef.current;

    formEl.classList.add("was-validated");

    if (
      !formState.name.trim() ||
      !validateEmail(formState.email) ||
      !formState.subject.trim() ||
      !formState.message.trim()
    ) {
      setSuccess(false);
      return;
    }

    setSubmitting(true);
    setSuccess(null);

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
      formEl.classList.remove("was-validated");
    }, 1200);
  }

  return (
    <div className="container my-5">

      {/* العنوان */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">تواصل معنا</h2>
        <p className="text-muted w-75 mx-auto">
          يسعدنا دائمًا الاستماع إليك. أرسل لنا رسالتك وسنرد عليك في أقرب وقت ممكن.
        </p>
      </div>

      <div className="row gy-4">

        {/* نموذج التواصل */}
        <div className="col-12 col-lg-6">
          <div className="card shadow-lg rounded-4 border-0">
            <div className="card-body p-4">

              <form ref={formRef} className="needs-validation" noValidate onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">الاسم</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control rounded-3"
                    placeholder="أدخل اسمك"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                  <div className="invalid-feedback">من فضلك أدخل اسمك.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">البريد الإلكتروني</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control rounded-3"
                    placeholder="example@mail.com"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                  <div className="invalid-feedback">أدخل بريدًا إلكترونيًا صحيحًا.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label fw-semibold">الموضوع</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-control rounded-3"
                    placeholder="موضوع الرسالة"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                  />
                  <div className="invalid-feedback">من فضلك أدخل موضوعًا.</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label fw-semibold">الرسالة</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control rounded-3"
                    rows="6"
                    placeholder="اكتب رسالتك هنا..."
                    value={formState.message}
                    onChange={handleChange}
                    required
                  />
                  <div className="invalid-feedback">لا تترك الرسالة فارغة.</div>
                </div>

                <div className="d-flex gap-3">
                  <button type="submit" className="btn btn-primary px-4 rounded-3" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        جاري الإرسال...
                      </>
                    ) : (
                      "إرسال"
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4 rounded-3"
                    onClick={() => {
                      setFormState({ name: "", email: "", subject: "", message: "" });
                      formRef.current.classList.remove("was-validated");
                      setSuccess(null);
                    }}
                  >
                    مسح
                  </button>
                </div>

                {success === true && (
                  <div className="alert alert-success mt-3 rounded-3">
                    تم إرسال الرسالة بنجاح!
                  </div>
                )}

                {success === false && (
                  <div className="alert alert-danger mt-3 rounded-3">
                    تأكد من تعبئة جميع الحقول بشكل صحيح.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* معلومات الاتصال السريعة */}
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-sm btn-outline-primary rounded-3 px-3">
              البريد: info@example.com
            </button>

            <button className="btn btn-sm btn-outline-success rounded-3 px-3">
              الهاتف: +1 234 567 89
            </button>
          </div>
        </div>

        {/* الخريطة والمعلومات */}
        <div className="col-12 col-lg-6">
          <div className="card h-100 shadow-lg rounded-4 border-0 overflow-hidden">
            <div className="ratio ratio-16x9">
              <iframe
                title="office-map"
                src="https://www.google.com/maps?q=Eiffel+Tower&output=embed"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <div className="p-4">
              <h5 className="fw-bold text-primary mb-2">معلومات المكتب</h5>
              <p><strong>العنوان:</strong> شارع المثال 123، المدينة، البلد</p>
              <p><strong>ساعات العمل:</strong> الإثنين - الجمعة: 9 ص - 5 م</p>
              <p className="mb-1"><strong>تابعنا:</strong></p>

              <div className="d-flex gap-2 mt-2">
                <button className="btn btn-outline-primary btn-sm rounded-3 px-3">فيسبوك</button>
                <button className="btn btn-outline-info btn-sm rounded-3 px-3">تويتر</button>
                <button className="btn btn-outline-dark btn-sm rounded-3 px-3">لينكدإن</button>
              </div>
            </div>
          </div>

          {/* حسابات الدعم */}
          <div className="row g-3 mt-3">
            <div className="col-md-6">
              <div className="card text-center p-3 shadow-sm rounded-4">
                <h6 className="fw-bold">الدعم</h6>
                <p className="text-muted small mb-0">support@example.com</p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card text-center p-3 shadow-sm rounded-4">
                <h6 className="fw-bold">المبيعات</h6>
                <p className="text-muted small mb-0">sales@example.com</p>
              </div>
            </div>
          
          </div>
        </div>
      </div>

      {/* الفوتر */}
      <footer className="text-center text-muted small mt-5 pt-4">
      <br/>
<br/>
<br/>
<br/>
<br/>
<br/>
        © {new Date().getFullYear()} حبيب  كل الحقوق محفوظة
      </footer>
    </div>
  );
}
