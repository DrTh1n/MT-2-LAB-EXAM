// NAME: HARSHIT KUMAR
// enrollmentno: 2025B02310022
// univ no: 2300320230035
// BRANCH & SECTION: ELCE-2
import express from "express";

const app = express();


let students = [
  {
    id: 1,
    name: "Harshit Kumar",
    department: "ELCE",
    city: "NOIDA",
    marks: 78,
    attendance: 85,
  },
  {
    id: 2,
    name: "Harendra Tomar",
    department: "ELCE",
    city: "Noida",
    marks: 91,
    attendance: 92,
  },
  {
    id: 3,
    name: "Krish",
    department: "ELCE",
    city: "Delhi",
    marks: 54,
    attendance: 60,
  },
];


app.get("/", (req, res) => {
  res
    .status(200)
    .send(
      `<h1>Student Record Management Application</h1>
       <h2>ELCE-2</h2>
       <p>This program lets the office staff view, add, update and delete student records.</p>`
    );
});

app.get("/about", (req, res) => {
  res
    .status(200)
    .send(
      `<h1>About Us</h1>
       <p><strong>College Name:</strong> ABES ENGINEERING COLLEGE</p>`
    );
});

app.get("/students", (req, res) => {
  res.status(200).json({ students });
});

app.get("/students/count", (req, res) => {
  res.status(200).json({ total: students.length });
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }
  res.status(200).json(student);
});

app.post("/students", (req, res) => {
  const newStudent = req.body;

  if (!newStudent || !hasAllFields(newStudent)) {
    return res
      .status(400)
      .json({ message: "Bad request: one or more required fields are missing" });
  }

  if (!isValidMarks(newStudent.marks)) {
    return res
      .status(400)
      .json({ message: "Bad request: marks must be a number between 0 and 100" });
  }

  if (findStudentIndex(newStudent.id) !== -1) {
    return res
      .status(409)
      .json({ message: `Conflict: student with id ${newStudent.id} already exists` });
  }

  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findStudentIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }

  const updates = { ...req.body };
  delete updates.id; // the id can never be changed

  if (updates.marks !== undefined && !isValidMarks(updates.marks)) {
    return res
      .status(400)
      .json({ message: "Bad request: marks must be a number between 0 and 100" });
  }

  students[index] = { ...students[index], ...updates };
  res.status(200).json({
    message: "Student updated successfully",
    student: students[index],
  });
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = findStudentIndex(id);

  if (index === -1) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }

  const deletedStudent = students.splice(index, 1)[0];
  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent,
  });
});


app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.url} not found` });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Bad request: invalid JSON in request body" });
  }
  console.error("Unexpected server error:", err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(4000, () => {
  console.log(`Express Server running at http://localhost:4000`);
});
