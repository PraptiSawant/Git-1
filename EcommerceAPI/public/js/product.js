function onFormSubmit(e)
{
    e.preventDefault();
    const data = e.target.productName.value;

    const obj = {
        name : data
    }

    axios.post('http://localhost:3000/'+ 'api/products', obj).then((res) =>{
        console.log("Value Returned:"+ res.data.value);
    })
    .catch((err) => {
        console.log(err);
    })
}