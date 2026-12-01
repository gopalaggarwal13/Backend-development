// Experiment 14: MongoDB document insertion and queries

db = db.getSiblingDB("studentmanagement");

db.students.insertMany([
    {
        name: "Gopal Aggarwal",
        branch: "CSE",
        email: "gopal@example.com",
        enrollment_date: ISODate("2024-08-01")
    },
    {
        name: "Aman Sharma",
        branch: "ECE",
        email: "aman@example.com",
        enrollment_date: ISODate("2023-08-10")
    },
    {
        name: "Rahul Verma",
        branch: "CSE",
        email: "rahul@example.com",
        enrollment_date: ISODate("2024-07-15")
    }
]);

// Display all student documents.
db.students.find();

// Display students from the CSE branch.
db.students.find({ branch: "CSE" });
