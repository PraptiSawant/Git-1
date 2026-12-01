const user = require('../models/user');

const addUser = async (req,res) =>{
    try{
            const {userName, phone, email} = req.body;
            const newUser = await user.create({username : userName, phno:phone, email:email});
            res.status(201).json({ newUserDetail: newUser });
    }
    catch(err){
        res.send(err);
    }
};

const getUsers = async (req,res) =>{
    try{
        const usersList = await user.findAll();
        res.status(201).json({users: usersList});
    }
    catch(err){
        res.send(err);
    }
};

const delUser = async (req,res) =>{
    try{
        
        const deletedCount = await user.destroy({
            where: {
                id: req.params.id
            }
        });
        if (deletedCount === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    }
    catch(err){
        res.send(err);
    }
};


module.exports = {
    addUser,
    getUsers,
    delUser
}