const expense = require('../models/Expenses');

const addExpense = async (req,res) =>{
    try{
        const { amount, description, category} = req.body;
        const exp = await expense.create({amount:amount,desc:description,category:category});
        res.status(201).json({ newExpense : exp });
    }
    catch(err){
        res.send(err);
    }
};

const getExpenses = async (req,res) =>{
    try{
        const expList = await expense.findAll();
        res.status(201).json({users: expList});
    }
    catch(err){
        res.send(err);
    }
};

const deleteExpense = async (req,res) =>{
    try{
        
        const deletedCount = await expense.destroy({
            where: {
                id: req.params.id
            }
        });
        if (deletedCount === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense deleted successfully' });
    }
    catch(err){
        res.send(err);
    }
};


module.exports = {
    addExpense,
    getExpenses,
    deleteExpense
}