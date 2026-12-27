function StudentForm() {
  return (
    <div
      style={{
        padding: "20px",
        marginBottom: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        background: "#f9f9f9",
      }}
    >
      <h3>Add Student</h3>

      <input
        type="text"
        placeholder="First Name"
        style={{ marginRight: "10px", padding: "8px" }}
      />

      <input
        type="text"
        placeholder="Last Name"
        style={{ marginRight: "10px", padding: "8px" }}
      />

      <input
        type="text"
        placeholder="Phone"
        style={{ marginRight: "10px", padding: "8px" }}
      />

      <button>Save</button>
    </div>
  );
}

export default StudentForm;