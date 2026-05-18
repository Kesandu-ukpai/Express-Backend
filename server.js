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


//create a new user username, email, password
/**STEPS
 * 1 collect the informations from the body and save them in a variable
 * 2 then write an sql query that creates a new user and saves the variable to the user table
 */
app.post('/users', (req, res) => {
    const { email, username, password } = req.body;
    db.run(`INSERT INTO user (email, username, password) VALUES (?,?,?)`, [email, username, password], err => {
        if (err) {
            res.status(500).json({ error: err.message })
            return;
        }
        res.status(201).json({
            message: 'User Create Successfully'
        })
    });
});

//create a post 
/**STEPS
 * 1 collect the information from the body
 * (for some reson i don't need the to get the id from the params i can get that stuff from the body wondey why)
 * then write sql query that save the post on the post table
 */
app.post('/post', (req, res) => {
    const { user_id, content, media_url } = req.body;
    db.run(
        `INSERT INTO post (user_id, content, media_url) VALUES (?,?,?)`, [user_id, content, media_url], err => {
            if (err) {
                res.status(500).json({ error: err.message })
                return;
            }
            res.status(200).json({ message: "Post Created Succesfully" })
        }
    );

});

//get a user by the id
/**STEPS
 * 1 collect the params.id from the url
 * write and sql query to retrive data for all post from the post table 
 */
app.get(`/users/:id/posts`, (req, res) => {
    const userId = req.params.id;
    db.all(
        `SELECT * FROM post WHERE user_id = ?`, [userId], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message })
                return;
            }
            res.status(200).json({ message: "Post Retrived Successfully", posts: rows })
        }
    )
});










// //get all todos

// /**when you hit get it changes the objest that it gets from the todos to json and sends
//  * it over the internet to the client side
//  */
// app.get('/todos', (req, res) => {
//     db.all(
//         'SELECT * FROM todos', (err, rows) => {
//             if (err) {
//                 res.status(500).json({ error: err.message })
//                 return;
//             }
//             res.json(rows)

//         }
//     )
// })

// //create a todo
// /**also similar to the one in get that is teh response */
// app.post('/todos', (req, res) => {
//     const { title } = req.body;
//     db.run(
//         'INSERT INTO todos (title) VALUES (?)', [title], err => {
//             if (err) {
//                 res.status(500).json({ error: err.message })
//                 return;
//             }
//             res.status(201).json({ message: 'Todo created successfully' })

//         }
//     )
// })

// app.delete('/todos/:id',(req, res)=>{
//     //first we get the id
//     const id = req.params.id;
//     //then select it in the db and delete
//     db.run(
//         'DELETE FROM todos WHERE id = ?', [id], err =>{
//             if(err){
//                 res.status(500).json({error: err.message})
//                 return;
//             }
//             res.status(200).json({message: 'Todo deleted successfully'})
//         }
//     )
// })


// app.put('/todos/:id', (req, res)=>{
//     const id = req.params.id;
//     const {title} = req.body;

//     db.run('UPDATE todos SET title = ? WHERE id = ?', [title, id], err => {
//         if(err){
//             res.status(500).json({error: err.message})
//             return;
//         }
//         res.status(200).json({message: 'Todo updated successfully'})
//     })
// })


app.listen(3000, () => {
    console.log('server running on port http://localhost:3000')
})