function ManagerDashboard() {
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>پنل مدیریت</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        <div style={cardStyle}>
          <h3>👨‍🎓 دانش‌آموزان</h3>
          <h2>1200</h2>
        </div>

        <div style={cardStyle}>
          <h3>👨‍🏫 اساتید</h3>
          <h2>45</h2>
        </div>

        <div style={cardStyle}>
          <h3>🏫 کلاس‌ها</h3>
          <h2>60</h2>
        </div>

        <div style={cardStyle}>
          <h3>💳 پرداخت‌ها</h3>
          <h2>18</h2>
        </div>
      </div>
    </div>

  );
}

const cardStyle = {
  width: "220px",
  padding: "20px",
  borderRadius: "12px",
  background: "#ffffff",
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  textAlign: "center",
};

export default ManagerDashboard;