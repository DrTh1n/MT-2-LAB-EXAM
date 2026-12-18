// NAME: HARSHIT KUMAR
// enrollmentno: 2025B02310022
// univ no: 2300320230035
// BRANCH & SECTION: ELCE-2

db.students.insertOne({
  id: 7,
  name: "Kabir Anand",
  department: "IT",
  city: "Delhi",
  marks: 72,
  attendance: 80,
});

db.students.find({ department: "IT" });


db.students.find(
  { marks: { $gte: 60, $lte: 90 } },
  { _id: 0, name: 1, marks: 1 }
);


db.students.find(
  {
    department: { $in: ["CSE", "ECE"] },
    attendance: { $gte: 70 },
  },
  { _id: 0 }
).sort({ marks: -1 });


db.students.updateMany(
  { department: "IT" },
  { $inc: { marks: 5 } }
);

db.students.updateOne(
  { id: 2 },
  { $addToSet: { skills: "topper" } }
);


db.students.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Tanya Arora",
        department: "IT",
        city: "Delhi",
        marks: 73,
        attendance: 81,
      },
    },
  },
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { marks: 10 } },
    },
  },
  {
    updateOne: {
      filter: { id: 15 },
      update: { $set: { marks: 60 } },
      upsert: true,
    },
  },
  {
    deleteMany: {
      attendance: { $lt: 60 },
    },
  },
]);
