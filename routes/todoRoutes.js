import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()
//get all
router.get('/' , (req,res)=>{
    const getTodos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`)
    const todos = getTodos.all(req.userId)

    res.json(todos)
})
//create todo
router.post('/' , (req ,res)=>{
    const { task } = req.body
    const insertTodo = db.prepare(`INSERT INTO todos (user_id , task) VALUES (? , ?) `)

   const result = insertTodo.run(req.userId , task)

    res.json({id: result.lastInsertRowid , task , completed: 0})

})
//update todo
router.put('/:id' ,(req,res)=>{
    const {completed} = req.body
    const {id} = req.params

    const updateTodo = db.prepare(`UPDATE todos SET completed = ? WHERE id = ?`)
    const result = updateTodo.run(completed , id)

    res.json({message: "todo completed !!!"})
})
//delete todo
router.delete('/:id',(req,res)=>{
    const {id} = req.params
    const deleteTodo = db.prepare(`DELETE FROM todos WHERE id = ? and user_id = ?`)

    const result = deleteTodo.run(id , req.userId)

    res.json({message:"DELETED !!!!"})
})

export default router