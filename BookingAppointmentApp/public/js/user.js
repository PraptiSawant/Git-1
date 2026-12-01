

document.addEventListener('DOMContentLoaded', () => {
    displayUsers();
});


function handleSubmitForm(e)
{
    e.preventDefault();
    const userName = e.target.username.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;

    const obj = {
        userName : userName,
        phone: phone,
        email:email
    };

    console.log(obj);
    axios.post('http://localhost:3000/users', obj).then((res) =>{
        console.log("Value Returned:"+ res.data.newUserDetail);
        displayUser(res.data.newUserDetail);
    })
    .catch((err) => {
        console.log(err);
    });

    e.target.reset();
}


function displayUser(element)
{
    const ul = document.querySelector('ul');
    
    const li = document.createElement('li');
    li.id = element.id;
    
    li.innerHTML = `${element.username} - ${element.email} <button class="delete-btn">Delete</button>`;

    const del = li.querySelector('.delete-btn');

    del.addEventListener("click", () =>{
        deleteUser(li,element);
    });
    ul.append(li);
}

function displayUsers()
{
    axios.get('http://localhost:3000/users').then((res) =>{
        const users = res.data.users;

        const ul = document.querySelector('ul');
        
        users.forEach(element => {
            const li = document.createElement('li');
            li.id = element.id;
            
            li.innerHTML = `${element.username} - ${element.email} <button class="delete-btn">Delete</button>`;

            const del = li.querySelector('.delete-btn');

            del.addEventListener("click", () =>{
                deleteUser(li,element);
            });
            ul.append(li);
        });
    })
    .catch((err) => {
        console.log(err);
    });
}

function deleteUser(li,user)
{
    axios.delete(`http://localhost:3000/users/${user.id}`).then((res) => {
        if (res.status === 200 || res.status === 204) {
                console.log('User deleted:', res.data);
                li.remove(); 
        } 
    })
    .catch((err) => {
        console.log(err);
    });
}