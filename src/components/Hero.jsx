import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <h2>مدیریت هوشمند آموزشگاه زبان</h2>

      <p>
        ثبت‌نام آنلاین، مدیریت کلاس‌ها، پرداخت شهریه،
        حضور و غیاب و ارتباط آسان بین دانش‌آموز، استاد و منشی
      </p>

      <div className="hero-buttons">


        <button className="login-btn">
          ورود
        </button>
        
        <button className="register-btn">
          ثبت‌نام
        </button>

      </div>

    </section>
  );
}

export default Hero;