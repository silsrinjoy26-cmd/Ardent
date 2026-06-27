const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

//Data
let students = [
    { id: 1, name: "Alice Smith", course: "Computer Science", city: "New York", fees: 5000 },
    { id: 2, name: "Bob Jones", course: "Data Science", city: "Chicago", fees: 6000 },
    { id: 3, name: "Charlie Brown", course: "Computer Science", city: "New York", fees: 4500 },
    { id: 4, name: "Diana Prince", course: "Web Development", city: "Los Angeles", fees: 5500 }
];

// ==========================================
// 1. Create an Express.js server and display a welcome message. 
// ==========================================
app.get('/', (req, res) => {
    res.status(200).send("Welcome to the Student Management API Dashboard!");
});

// ==========================================
// 2. Create an API to fetch all students data. 
// ==========================================
app.get('/api/students', (req, res) => {
    res.status(200).json(students);
});

// ==========================================
// 3. Create an API to fetch a single student by ID. 
// ==========================================
app.get('/api/students/find/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
});

// ==========================================
// 4. Create an API to add a new student. 
// ==========================================
app.post('/api/students', (req, res) => {
    const { name, course, city, fees } = req.body;
    if (!name || !course || !city || fees === undefined) {
        return res.status(400).json({ message: "Missing required student fields" });
    }
    
    const newStudent = {
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        course,
        city,
        fees: Number(fees)
    };
    
    students.push(newStudent);
    res.status(201).json({ message: "Student added successfully", student: newStudent });
});

// ==========================================
// 5. Create an API to delete a student by ID. 
// ==========================================
app.delete('/api/students/delete/:id', (req, res) => {
    const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
    if (studentIndex === -1) return res.status(404).json({ message: "Student not found" });
    
    const deletedStudent = students.splice(studentIndex, 1);
    res.status(200).json({ message: "Student deleted successfully", student: deletedStudent[0] });
});

// ==========================================
// 6. Create an API to update student information. 
// ==========================================
app.put('/api/students/update/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: "Student not found" });
    
    const { name, course, city, fees } = req.body;
    if (name) student.name = name;
    if (course) student.course = course;
    if (city) student.city = city;
    if (fees !== undefined) student.fees = Number(fees);
    
    res.status(200).json({ message: "Student updated successfully", student });
});

// ==========================================
// 7. Create an API to search students by name. 
// ==========================================
// Example URL: /api/students/search/name?q=Alice
app.get('/api/students/search/name', (req, res) => {
    const query = req.query.q;
    if (!query) return res.status(400).json({ message: "Search query parameter 'q' is required" });
    if (!query.q) return res.status(400).json({ message: `The search name '${query}' was not found in our student records.` });
    
    const results = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
    res.status(200).json(results);
});

// ==========================================
// 8. Create an API to search students by course. 
// ==========================================
// Example URL: /api/students/search/course?q=Computer Science
app.get('/api/students/search/course', (req, res) => {
    const query = req.query.q;
    if (!query) return res.status(400).json({ message: "Search query parameter 'q' is required" });
    if (!query.q) return res.status(400).json({ message: `The search course '${query}' was not found in our student records.` });
    
    const results = students.filter(s => s.course.toLowerCase().includes(query.toLowerCase()));
    res.status(200).json(results);
});

// ==========================================
// 9. Create an API to filter students by city. 
// ==========================================
// Example URL: /api/students/filter/city?name=New York
app.get('/api/students/filter/city', (req, res) => {
    const cityName = req.query.name;
    if (!cityName) return res.status(400).json({ message: "City name parameter is required" });
    if (!cityName.name) return res.status(400).json({ message: `The search city '${cityName}' was not found in our student records.` });
    
    const results = students.filter(s => s.city.toLowerCase() === cityName.toLowerCase());
    res.status(200).json(results);
});

// ==========================================
// 10. Create an API to count total students. 
// ==========================================
app.get('/api/students/count', (req, res) => {
    res.status(200).json({ totalStudents: students.length });
});

// ==========================================
// 11. Create an API to find students whose fees are greater than a given amount. 
// ==========================================
// Example URL: /api/students/fees/greater?amount=5000
app.get('/api/students/fees/greater', (req, res) => {
    const amount = Number(req.query.amount);
    if (isNaN(amount)) return res.status(400).json({ message: "Valid amount parameter is required" });
    
    const results = students.filter(s => s.fees > amount);
    res.status(200).json(results);
});

// ==========================================
// 12. Create an API to find students whose fees are less than a given amount. 
// ==========================================
// Example URL: /api/students/fees/less?amount=5000
app.get('/api/students/fees/less', (req, res) => {
    const amount = Number(req.query.amount);
    if (isNaN(amount)) return res.status(400).json({ message: "Valid amount parameter is required" });
    
    const results = students.filter(s => s.fees < amount);
    res.status(200).json(results);
});

// ==========================================
// 13. Create an API to sort students by name. 
// ==========================================
app.get('/api/students/sort/name', (req, res) => {
    const sorted = [...students].sort((a, b) => a.name.localeCompare(b.name));
    res.status(200).json(sorted);
});

// ==========================================
// 14. Create an API to sort students by fees (low to high). 
// ==========================================
app.get('/api/students/sort/fees-asc', (req, res) => {
    const sorted = [...students].sort((a, b) => a.fees - b.fees);
    res.status(200).json(sorted);
});

// ==========================================
// 15. Create an API to sort students by fees (high to low). 
// ==========================================
app.get('/api/students/sort/fees-desc', (req, res) => {
    const sorted = [...students].sort((a, b) => b.fees - a.fees);
    res.status(200).json(sorted);
});

// ==========================================
// 16. Create an API to check whether a student exists or not. 
// ==========================================
// Example URL: /api/students/exists/:id
app.get('/api/students/exists/:id', (req, res) => {
    const exists = students.some(s => s.id === parseInt(req.params.id));
    res.status(200).json({ id: parseInt(req.params.id), exists });
});

// ==========================================
// 17. Create an API to calculate total fees collected from all students. 
// ==========================================
app.get('/api/students/fees/total', (req, res) => {
    const totalFees = students.reduce((sum, s) => sum + s.fees, 0);
    res.status(200).json({ TotalFeesCollected: totalFees });
});

// ==========================================
// 18. Create an API to get course-wise student lists. 
// ==========================================
app.get('/api/students/course-wise', (req, res) => {
    const courseWise = students.reduce((acc, student) => {
        if (!acc[student.course]) {
            acc[student.course] = [];
        }
        acc[student.course].push(student);
        return acc;
    }, {});
    res.status(200).json(courseWise);
});

// ==========================================
// 19. Create an API to add multiple students at once. 
// ==========================================
app.post('/api/students/bulk', (req, res) => {
    const newStudentsArray = req.body; // Expects an array of student objects
    
    if (!Array.isArray(newStudentsArray)) {
        return res.status(400).json({ message: "Request body must be an array of students" });
    }

    let currentMaxId = students.length > 0 ? Math.max(...students.map(s => s.id)) : 0;
    const addedStudents = [];

    for (const s of newStudentsArray) {
        if (!s.name || !s.course || !s.city || s.fees === undefined) {
            return res.status(400).json({ message: "One or more student entries have missing fields" });
        }
        currentMaxId++;
        const formattedStudent = {
            id: currentMaxId,
            name: s.name,
            course: s.course,
            city: s.city,
            fees: Number(s.fees)
        };
        students.push(formattedStudent);
        addedStudents.push(formattedStudent);
    }

    res.status(201).json({ message: "Bulk students added successfully", addedStudents });
});
app.get('/api/students/bulk', (req, res) => {
    // We assume any student with an ID greater than the original 4 mock students was added via bulk
    const bulkAddedStudents = students.filter(s => s.id > 4);

    if (bulkAddedStudents.length > 0) {
        // IF PART: If bulk data has been sent, show the added students here
        return res.status(200).json({
            message: "Bulk student records found in current server memory session",
            totalBulkRecords: bulkAddedStudents.length,
            addedStudents: bulkAddedStudents
        });
    } else {
        // ELSE PART: If no bulk data exists yet
        return res.status(200).json({
            message: "No bulk student data has been sent to the server yet.",
            instruction: "Please send a POST request with a JSON array using Postman to populate this list.",
            currentDatabaseStatus: "Only original data is present."
        });
    }
});

// ==========================================
// 20. Create an API to generate a simple student report dashboard. 
// ==========================================
app.get('/api/students/dashboard/report', (req, res) => {
    const totalStudents = students.length;
    const totalFees = students.reduce((sum, s) => sum + s.fees, 0);
    const averageFees = totalStudents > 0 ? (totalFees / totalStudents).toFixed(2) : 0;
    
    // Unique Cities and Courses metrics
    const citiesCount = [...new Set(students.map(s => s.city))].length;
    const coursesCount = [...new Set(students.map(s => s.course))].length;

    res.status(200).json({
        summary: {
            totalRegisteredStudents: totalStudents,
            totalRevenueCollected: totalFees,
            averageFeePerStudent: Number(averageFees),
            uniqueCitiesCovered: citiesCount,
            totalActiveCourses: coursesCount
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running successfully on http://localhost:${PORT}`);
});