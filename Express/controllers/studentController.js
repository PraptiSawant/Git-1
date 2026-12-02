const db = require('../utils/db-connection');
const Student = require('../models/students');
const Department = require('../models/departments');


const addStudent = async (req,res) => {
    try{
        
        const { departmentId, ...studentData } = req.body;

        const department = await Department.findByPk(departmentId);
        if (!department) {
            return res.status(404).json({ message: 'Department not found' });
        }

        const stu = await department.createStudent(studentData);
        console.log("Entry added:", stu.id);
        
        res.status(200).send('Value has been inserted');

    }
    catch (err)
    {
        console.log(err.message);
    }

    // const {name, email, age} = req.body;
    // const insertQry = 'INSERT INTO students (name,email,age) VALUES (?,?,?)';

    // db.execute(insertQry, [name,email,age], (err) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     console.log('Value has been inserted');
    //     res.status(200).send('Value has been inserted');
    // });
}

const updateStudent = async (req,res) =>{
    const id = req.params.id;
    const {name, email} = req.body;

    try{
        const st = await Student.findByPk(id);
        if (st === null) 
            {
        console.log('Not found!');
        } 
        else {

            st.name = name;
            st.email = email;
            await st.save();
            res.status(200).send('Value has been updated');
        }   
    }
    catch (err)
    {
        console.log(err.message);
    }

    // const updateQry = 'UPDATE students Set name = ? , email = ? where id = ?';

    // db.execute(updateQry, [name,email,id], (err,result) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     if(result.affectedRows == 0)
    //     {
    //         res.status(404).send('user not found');
    //     }

    //     console.log('Value has been updated');
    //     res.status(200).send('Value has been updated');
    // });

}

const delStudent = async (req,res) =>{
    try{
        const id = req.params.id;
        const st = await Student.destroy({
            where :{
                id:id
            }
        });

        if(!st)
            res.send("not found");
        
        res.status(200).send('Value has been delted');
    }
   catch (err)
    {
        console.log(err.message);
    }
    // const delQry = 'DELETE FROM students where id = ?';

    // db.execute(delQry, [id], (err) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     console.log('Value has been delted');
    //     res.status(200).send('Value has been delted');
    // });

}


const getAll = async (req,res) =>{

    try{

        const students = await Student.findAll({
            include : [{model: Department, attributes : ['name']}]
        });

        res.json(students);
    }
    catch(err)
    {
        console.log(err.message);
    }
    
    // const getQry = 'SELECT * FROM students';

    //  db.execute(getQry, (err,result) => {
    //     if(err)
    //     {
    //         console.log(err.message);
    //         res.send(err.message);
    //         db.end();
    //         return;
    //     }

    //     console.log(result);
    //     res.status(200).send(result);
    // });
}

const getStudentById = (req,res) =>{
    
    const getQry = 'SELECT * FROM Students where id = ?';

     db.execute(getQry, [req.params.id], (err,result) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log(result);
        res.status(200).send(result);
    });
}



module.exports = {
    addStudent,
    getAll,
    getStudentById,
    updateStudent,
    delStudent
}