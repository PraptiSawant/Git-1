const express = require('express');

const router = express.Router();

const courses = [

{ id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },

{ id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }

];

router.get('/',(req,res) => {
    const c = courses.map((s) => s.name).join(", ");
    res.send(`Courses: ${c}`);
});

router.get('/:id',(req,res) => {
    const c = courses.find((c) => c.id == req.params.id);
    if(!c)
        res.status(404).send("Course not found");

    res.send(`Course: ${c.name} Description: ${c.description}`);
});

module.exports = router;
