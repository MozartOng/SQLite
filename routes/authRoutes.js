import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'
import { error } from 'console'

const router = express.Router()

router.post('/register' , (req,res)=>{
    const {username , password} = req.body

    const hashpassword = bcrypt.hashSync(password,8)

    try{
        const insertUser = db.prepare(`INSERT INTO user (username , password) VALUES (? , ?)`)
        const result = insertUser.run(username , hashpassword)

        //default ToDo
        const defaultToDo = 'wsg dwg , how about you enter ur first todo or ill send the cartel on yo ass.'
        const insertToDo = db.prepare(`INSERT INTO todos (user_id , task) VALUES (? ,  ?)`)
        insertToDo.run(result.lastInsertRowid , defaultToDo)

        //token
        const token = jwt.sign({id: result.lastInsertRowid} , process.env.JWT_SECRET , {expiresIn: '24h'})

        res.json({ token })
    }catch(err){
        console.log(err.message)
    }

})

router.post('/login' , (req,res)=>{
    const {username , password} = req.body

    try {
        const getUser = db.prepare(`SELECT * FROM user WHERE username = ?`)
        const user = getUser.get(username)

        if(!user){
            return res.status(404).json({message:"User not found !!!"})
        }

        const passwordIsValid = bcrypt.compareSync(password , user.password)
        if(!passwordIsValid){
            return res.status(401).json({message:"Invalid password :( "})
        }

        const token = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'24h'})
        res.json({token})
        
    } catch (err) {
        console.log(err.message)
    }
})

export default router