import express from 'express';

const app = express();
const PORT = 3002;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/home', (req, res) => {
    console.log({
        method: req.method,
        url: req.url,
        query: req.query,
        params: req.params,
        body: req.body,
    });
    
    res
    .status(200)
    .type('text/html')
    .send(`
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {
                    font-family: Arial;
                    padding: 40px;
                    background-color: #f0f0f0;
                }
                h1 {
                    color: green;
                    font-size: 2.5em;
                }
                p {
                    color: darkgreen;
                }
            </style>
        </head>
        <body>
            <h1> Welcome to Express ES6 App!</h1>
        </body>
        </html>
    `);
});

app.get('/about', (req, res) => {
    console.log({
        method: req.method,
        url: req.url,
        query: req.query,
        params: req.params,
        body: req.body,
    });
    
    res
    .status(200)
    .type('text/plain')
    .send(`ABOUT PAGE

This is a simple about page.
Homework Requirements:
1. /home - HTML in green 
2. /about - Plain text 
3. /students/:id - JSON response `);
});

app.get('/students/:studentId', (req, res) => {
    console.log({
        method: req.method,
        url: req.url,
        query: req.query,
        params: req.params,
        body: req.body,
    });
    
    const studentData = {
        studentId: req.params.studentId,
        name: `Student ${req.params.studentId}`,
        department: req.query.department || 'software',
        age: 20 + parseInt(req.params.studentId) % 5,
        email: `student${req.params.studentId}@university.edu`,
        courses: ['css', 'html', 'javascript'],
        enrolled: true
    };
    
    res
    .status(200)
    .type('application/json')
    .json(studentData);
});

app.get('/', (req, res) => {
    res.redirect('/home');
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
    
});