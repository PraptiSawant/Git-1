const db = require('../utils/db-connection');

const addStudent = (req,res) => {
    const {name, email, age} = req.body;
    
    const insertQry = 'INSERT INTO students (name,email,age) VALUES (?,?,?)';

    db.execute(insertQry, [name,email,age], (err) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log('Value has been inserted');
        res.status(200).send('Value has been inserted');
    });
}

const updateStudent = (req,res) =>{
    const id = req.params.id;
    const {name, email} = req.body;

    const updateQry = 'UPDATE students Set name = ? , email = ? where id = ?';

    db.execute(updateQry, [name,email,id], (err,result) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        if(result.affectedRows == 0)
        {
            res.status(404).send('user not found');
        }

        console.log('Value has been updated');
        res.status(200).send('Value has been updated');
    });

}

const delStudent = (req,res) =>{
    const id = req.params.id;

    const delQry = 'DELETE FROM students where id = ?';

    db.execute(delQry, [id], (err) => {
        if(err)
        {
            console.log(err.message);
            res.send(err.message);
            db.end();
            return;
        }

        console.log('Value has been delted');
        res.status(200).send('Value has been delted');
    });

}


const getAll = (req,res) =>{
    
    const getQry = 'SELECT * FROM students';

     db.execute(getQry, (err,result) => {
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