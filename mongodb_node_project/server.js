
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
async function main() {
    try {
        // Establish connection
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Connected Successfully");

        // Create Student Schema
        const studentSchema = new mongoose.Schema({
            name: String,
            age: Number,
            city: String,
            course: String,
            marks: Number
        });

        console.log("Student Schema Created");

        // Create Model
        const Student = mongoose.model("Student", studentSchema);

        console.log("Student Model Created");

        // Insert Data
        await Student.insertMany([
            {
                name: "Amandeep",
                age: 22,
                city: "Haridwar",
                course: "Data Science",
                marks: 90
            },
            {
                name: "Ranveer",
                age: 19,
                city: "Jalandhar",
                course: "BBA",
                marks: 85
            },
            {
                name: "Kunal Gupta",
                age: 21,
                city: "Shimla",
                course: "AI and ML",
                marks: 89
            },
            {
                name: "Yash Rawat",
                age: 21,
                city: "Chamoli",
                course: "Cyber Security",
                marks: 89
            }
        ]);

        console.log("Student Data Inserted Successfully");

        // Display Records
        const data = await Student.find();

        console.log("Student Records:");
        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        // Close Database Connection
        await mongoose.connection.close();
        console.log("MongoDB Connection Closed");
    }
}

main();
