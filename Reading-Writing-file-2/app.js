const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res) =>{

    const url = req.url;

    if(url === '/')
    {
        fs.readFile('formValues.txt', (err,data) =>{

            const message = err ? " " : data;

            res.setHeader("Content-Type", "text/html");
            res.end(
                `<div>${message}</div>
                <form method="POST" action="/message">
                <label>Name:</label>
                <input type="text" name="username"></input>
                <button type="submit">ADD</button>
                </form>`
            )
        });
    }
    else if(req.url === '/message')
        {
            res.setHeader("Content-Type", "text/html");
            let dataChunks = [];
            req.on('data',(chunks) =>{
                console.log(chunks);
                dataChunks.push(chunks);
            });

            req.on('end',() =>{
                let cb = Buffer.concat(dataChunks);

                let formData = cb.toString();

                let value = formData.split("=")[1];

                fs.writeFile('formValues.txt',value,(err) => {
                    res.statusCode = 302;
                    res.setHeader('Location','/');
                    res.end();
                });
            })
    }
});

server.listen(3000, () => {});