var courseList = ["HTML", "CSS", "JavaScript"];

function addCourse(courseName) {
    if (courseList.indexOf(courseName) === -1) {
        courseList.push(courseName);
        return courseName + " added successfully. Current courses: " + courseList.join(", ");
    }
    return courseName + " already exists.";
}

function removeCourse(courseName) {
    var index = courseList.indexOf(courseName);
    if (index !== -1) {
        courseList.splice(index, 1);
        return courseName + " removed successfully. Current courses: " + courseList.join(", ");
    }
    return "Course not found.";
}

console.log(addCourse("Node.js"));
console.log(removeCourse("CSS"));