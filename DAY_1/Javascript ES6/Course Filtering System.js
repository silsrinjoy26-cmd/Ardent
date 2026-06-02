const courses = [
    "React Basics",
    "Advanced Node.js",
    "Python Fundamentals",
    "JavaScript Guide"
];

function filterCourses(keyword) {
    return courses.filter(course => course.includes(keyword));
}
console.log(filterCourses("React"));