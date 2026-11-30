const response = require('../utils/response');

const getAllUsers = (req,res) => {
    res.send(`Fetching all users`);
};

const addUser = (req,res) => {
    res.send(`Adding a new user`);
};

const getUserById = (req,res) => {
    try{
        
        const id = req.params.id;
        if (id === '0') {
            let err = new Error('user not found');
            err.statusCode = 404;
            throw err;
        }
        res.send(`Fetching user with ID: ${id}`);
    }
    catch(err)
    {
        return response.errorHandler(res, err);
    }
};

module.exports = {
    getAllUsers,
    addUser,
    getUserById
}