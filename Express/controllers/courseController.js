const Course = require('../models/courses');
const Student = require('../models/students');


const addCourse = async (req,res) => {
    try{
        const {name} = req.body;
        const course = await Course.create({name:name});        
        res.status(200).send('Value has been inserted');
    }
    catch(err)
    {
        res.send(err);
    }
}

const addStudentToCouses = async (req,res) => {
    try{
        const {studentId, courseIds} = req.body;
        
        const st = await Student.findByPk(studentId);
        if(!st)
            res.status(404).send('Not found');

        const courses = await Course.findAll({where:{
            id:courseIds
        }});

        await st.addCourses(courses);
        res.status(200).send('Value has been inserted');
    }
    catch(err)
    {
        res.send(err);
    }
}

module.exports = {
    addCourse,
    addStudentToCouses
}