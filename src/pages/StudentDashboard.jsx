function StudentDashboard() {
  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    width: "250px",
    textAlign: "center",
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>پنل دانش‌آموز</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        <div style={cardStyle}>
          <h3>📚 کلاس‌های من</h3>
          <p>Summit 2B</p>
        </div>

        <div style={cardStyle}>
          <h3>💳 وضعیت شهریه</h3>
          <p>پرداخت شده ✅</p>
        </div>

        <div style={cardStyle}>
          <h3>📅 حضور و غیاب</h3>
          <p>۱۸ جلسه حاضر</p>
        </div>

        <div style={cardStyle}>
          <h3>⭐ میانگین نمرات</h3>
          <p>96.00</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;