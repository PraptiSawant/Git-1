

document.addEventListener('DOMContentLoaded', () => {
    displayExpenses();
});


function handleSubmitForm(e)
{
    e.preventDefault();
    const amount = document.getElementById('amt').value;
    const description = document.getElementById('desc').value;
    const category = document.getElementById('category').value;

    const expense = {  
        amount,
        description, 
        category
    };

    axios.post('http://localhost:3000/expenses', expense).then((res) =>{
        console.log("Value Returned:"+ res.data.newExpense);
        displayExpense(res.data.newExpense);
    })
    .catch((err) => {
        console.log(err);
    });

    e.target.reset();
}


function displayExpense(expense)
{
    const ul = document.querySelector('ul');
    
    const li = document.createElement('li');
    li.id = expense.id;
    
    const formattedAmount = Number(expense.amount).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
});
    li.innerHTML = `${formattedAmount} - ${expense.desc} - ${expense.category} <button class="delete-btn">Delete Expense</button> <button class="edit-btn">Edit Expense</button>`;

    const del = li.querySelector('.delete-btn');

    del.addEventListener("click", () =>{
        deleteExpense(li,element);
    });
    ul.append(li);
}

function displayExpenses()
{
    axios.get('http://localhost:3000/expenses').then((res) =>{
        const users = res.data.users;

        const ul = document.querySelector('ul');
        
        users.forEach(element => {
            const li = document.createElement('li');
            li.id = element.id;

            const formattedAmount = Number(element.amount).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
});
            
            li.innerHTML = `${formattedAmount} - ${element.desc} - ${element.category} <button class="delete-btn">Delete Expense</button> <button class="edit-btn">Edit Expense</button>`;

            const del = li.querySelector('.delete-btn');

            del.addEventListener("click", () =>{
                deleteExpense(li,element);
            });
            ul.append(li);
        });
    })
    .catch((err) => {
        console.log(err);
    });
}

function deleteExpense(li,expense)
{
    axios.delete(`http://localhost:3000/expenses/${expense.id}`).then((res) => {
        if (res.status === 200 || res.status === 204) {
                console.log('User deleted:', res.data);
                li.remove(); 
        } 
    })
    .catch((err) => {
        console.log(err);
    });
}