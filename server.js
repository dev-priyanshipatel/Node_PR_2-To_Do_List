const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
app.set('view engine', 'ejs');

let tasks = [];

app.get('/', (req, res) => {
    const activeTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter((task) => task.completed);

    res.render("index", { activeTasks, completedTasks });
})

app.post('/add-task', (req, res) => {

    let data = { ...req.body, id: Date.now(), completed: false };
    tasks.push(data);
    res.redirect('/');
})

app.get('/delete-task/:id', (req, res) => {
    tasks = tasks.filter(task => task.id != req.params.id );
    res.redirect('/');
})

app.get('/edit-task/:id', (req, res) => {
    const task = tasks.find(task => task.id == req.params.id);
    res.render('edit', { task })
})

app.post('/update-task/:id', (req, res) => {
    tasks = tasks.map((task) => {
        if(task.id == req.params.id){
            task.title = req.body.title;
            task.des = req.body.des;
        }
        return task;
    })
    res.redirect('/');
})

app.get('/complete-task/:id', (req, res) => {
    tasks = tasks.map((task) => {
        if(task.id == req.params.id){
            task.completed = !task.completed;
        }
        return task;
    })
    res.redirect('/');
})

app.listen(PORT, () => {
    console.log("server is running...");
    console.log(`http://localhost:${PORT}/`);
})
