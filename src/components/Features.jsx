import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>امکانات سامانه</h2>

      <div className="cards">

        <div className="card">
          <h3>📝 ثبت‌نام آنلاین</h3>
          <p>ثبت‌نام دانش‌آموزان بدون مراجعه حضوری</p>
        </div>

        <div className="card">
          <h3>💳 پرداخت شهریه</h3>
          <p>پرداخت اینترنتی و مشاهده سوابق پرداخت</p>
        </div>

        <div className="card">
          <h3>📅 حضور و غیاب</h3>
          <p>ثبت حضور توسط استاد و مشاهده توسط منشی</p>
        </div>

        <div className="card">
          <h3>📊 گزارش‌ها</h3>
          <p>گزارش کلاس‌ها، دانش‌آموزان و امور مالی</p>
        </div>

      </div>

    </section>
  );
}

export default Features;