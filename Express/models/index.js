const Student = require('./students');
const Department = require('./departments');
const Courses = require('./courses');
const StudentCourses = require('./studentCourses');


Department.hasMany(Student);
Student.belongsTo(Department);


//Mamny: mnay
Student.belongsToMany(Courses, {through: StudentCourses});
Courses.belongsToMany(Student, {through: StudentCourses});


module.exports = {
    Student,
    Department,
    Courses,
    StudentCourses
}