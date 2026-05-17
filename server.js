const express = require('express')
const app = express()
const db = require('./database')
/**parse incoming request from json to object, cause the we uses json to send message or request
 * across to each other
*/
app.use(express.json())



app.get('/hello', (req, res) => {
    res.send('Hello World!')
})

//get all todos

/**when you hit get it changes the objest that it gets from the todos to json and sends
 * it over the internet to the client side
 */
app.get('/todos', (req, res) => {
    db.all(
        'SELECT * FROM todos', (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message })
                return;
            }
            res.json(rows)
            
        }
    )
})

//create a todo
/**also similar to the one in get that is teh response */
app.post('/todos', (req, res) => {
    const { title } = req.body;
    db.run(
        'INSERT INTO todos (title) VALUES (?)', [title], err => {
            if (err) {
                res.status(500).json({ error: err.message })
                return;
            }
            res.status(201).json({ message: 'Todo created successfully' })
            
        }
    )
})

app.delete('/todos/:id',(req, res)=>{
    //first we get the id
    const id = req.params.id;
    //then select it in the db and delete
    db.run(
        'DELETE FROM todos WHERE id = ?', [id], err =>{
            if(err){
                res.status(500).json({error: err.message})
                return;
            }
            res.status(200).json({message: 'Todo deleted successfully'})
        }
    )
})


app.put('/todos/:id', (req, res)=>{
    const id = req.params.id;
    const {title} = req.body;
    
    db.run('UPDATE todos SET title = ? WHERE id = ?', [title, id], err => {
        if(err){
            res.status(500).json({error: err.message})
            return;
        }
        res.status(200).json({message: 'Todo updated successfully'})
    })
})


app.listen(3000, () => {
    console.log('server running on port http://localhost:3000')
})