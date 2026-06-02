function getStudentGrade(score) {
    if (score < 0 || score > 100) {
        return "Invalid score. Must be between 0 and 100.";
    } else if (score >= 90) {
        return "Grade: A+";
    } else if (score >= 80) {
        return "Grade: A";
    } else if (score >= 70) {
        return "Grade: B";
    } else if (score >= 60) {
        return "Grade: C";
    } else if (score >= 50) {
        return "Grade: D";
    } else {
        return "Grade: F (Fail)";
    }
}

console.log(getStudentGrade(85)); 
console.log(getStudentGrade(55)); 
console.log(getStudentGrade(75));
console.log(getStudentGrade(45));
console.log(getStudentGrade(105));