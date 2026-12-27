import { useState } from "react";
import Table from "../components/ui/Table";


const students = [
  {
    id: 1001,
    firstName: "Ali",
    lastName: "Ahmadi",
    phone: "09121234567",
    status: "Active",
  },
  {
    id: 1002,
    firstName: "Sara",
    lastName: "Mohammadi",
    phone: "09351234567",
    status: "Active",
  },
  {
    id: 1003,
    firstName: "Reza",
    lastName: "Hosseini",
    phone: "09911234567",
    status: "Inactive",
  },
];

function Students() {
  const [search, setSearch] = useState("");
const [showForm, setShowForm] = useState(false);
const [studentList, setStudentList] = useState(students);
const [newStudent, setNewStudent] = useState({
  firstName: "",
  lastName: "",
  phone: "",
});


const filteredStudents = studentList.filter((student) => {
  const fullName =
    `${student.firstName} ${student.lastName}`.toLowerCase();

   const handleAddStudent = () => {
  if (
    !newStudent.firstName ||
    !newStudent.lastName ||
    !newStudent.phone
  ) {
    return;
  }

  const student = {
    id: Date.now(),
    firstName: newStudent.firstName,
    lastName: newStudent.lastName,
    phone: newStudent.phone,
    status: "Active",
  };

  setStudentList([...studentList, student]);

  setNewStudent({
    firstName: "",
    lastName: "",
    phone: "",
  });

  setShowForm(false);
};

  return (
    fullName.includes(search.toLowerCase()) ||
    student.phone.includes(search)
  );
});
  return (
    <div>
      <h1>Students</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "20px 0",
        }}
      >
        <input

          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <button
  onClick={() => setShowForm(!showForm)}

  style={{
    padding: "10px 20px",
    cursor: "pointer",
  }}
>
  {showForm ? "Close Form" : "+ Add Student"}
</button>
      </div>

{showForm && (
  <div
    style={{
      border: "1px solid #ddd",
      padding: "20px",
      borderRadius: "8px",
      marginBottom: "20px",
    }}
  >
    <h3>Add Student</h3>

    <input
    value={newStudent.lastName}
onChange={(e) =>
  setNewStudent({
    ...newStudent,
    lastName: e.target.value,
  })
}
      type="text"
      placeholder="First Name"
      style={{ padding: "8px", marginRight: "10px" }}
    />

    <input
    value={newStudent.phone}
onChange={(e) =>
  setNewStudent({
    ...newStudent,
    phone: e.target.value,
  })
}
      type="text"
      placeholder="Last Name"
      style={{ padding: "8px", marginRight: "10px" }}
    />

    <input
      type="text"
      placeholder="Phone"
      style={{ padding: "8px", marginRight: "10px" }}
    />

    <button>
Save
</button>
  </div>
)}


      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstName}</td>
              <td>{student.lastName}</td>
              <td>{student.phone}</td>
              <td>{student.status}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Students;