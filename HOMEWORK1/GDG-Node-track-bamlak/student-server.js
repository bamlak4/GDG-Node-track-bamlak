// COMPLETE STUDENT API - ALL ROUTES
const http = require('http');

let students = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    
    console.log(`📡 Request: ${req.method} ${req.url}`);
    
    // ROUTE 1: Root
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        return res.end(JSON.stringify({
            message: 'Student API is running',
            routes: [
                'GET    /students     - Get all students',
                'POST   /students     - Create new student',
                'PUT    /students/:id - Update student',
                'DELETE /students/:id - Delete student'
            ]
        }));
    }
    
    // ROUTE 2: GET /students
    if (req.url === '/students' && req.method === 'GET') {
        res.writeHead(200);
        return res.end(JSON.stringify({
            success: true,
            count: students.length,
            students: students
        }));
    }
    
    // ROUTE 3: POST /students
    if (req.url === '/students' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                
                if (!data.name) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ error: 'Name is required' }));
                }
                
                const newId = students.length > 0 
                    ? Math.max(...students.map(s => s.id)) + 1 
                    : 1;
                
                const newStudent = {
                    id: newId,
                    name: data.name
                };
                
                students.push(newStudent);
                
                res.writeHead(201);
                res.end(JSON.stringify(newStudent));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
        return;
    }
    
    // ROUTE 4: PUT /students/:id
    if (req.url.startsWith('/students/') && req.method === 'PUT') {
        const id = parseInt(req.url.split('/')[2]);
        
        if (isNaN(id)) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'Invalid student ID' }));
        }
        
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                
                if (!data.name) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ error: 'Name is required' }));
                }
                
                // Find student
                const student = students.find(s => s.id === id);
                
                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ 
                        error: `Student with ID ${id} not found` 
                    }));
                }
                
                // Update student
                student.name = data.name;
                
                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
        return;
    }
    
    // ROUTE 5: DELETE /students/:id
    if (req.url.startsWith('/students/') && req.method === 'DELETE') {
        const id = parseInt(req.url.split('/')[2]);
        
        if (isNaN(id)) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'Invalid student ID' }));
        }
        
        // Find student index
        const index = students.findIndex(s => s.id === id);
        
        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({ 
                error: `Student with ID ${id} not found` 
            }));
        }
        
        // Remove student
        const deletedStudent = students.splice(index, 1)[0];
        
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Student deleted successfully',
            student: deletedStudent
        }));
        return;
    }
    
    // ROUTE 6: 404 - Not Found
    res.writeHead(404);
    res.end(JSON.stringify({ 
        error: 'Route not found',
        hint: 'Try GET /students or POST /students'
    }));
});

server.listen(4000, () => {
    console.log('✅ Student API running on http://localhost:4000');
    console.log('📡 Available routes:');
    console.log('   GET    /students     - Get all students');
    console.log('   POST   /students     - Create new student');
    console.log('   PUT    /students/:id - Update student');
    console.log('   DELETE /students/:id - Delete student');
});