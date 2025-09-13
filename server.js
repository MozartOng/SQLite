import express from 'express'
import path , {dirname} from 'path'
import {fileURLToPath} from 'url'
import authRouter from './routes/authRoutes.js'
import todoRouter from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT



const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

//middlewares
app.use(express.json())
app.use(express.static(path.join(__dirname , './public')))
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname , 'public' , 'index.html'))
})

//routes
app.use('/auth' , authRouter)
app.use('/todos' ,authMiddleware, todoRouter)

app.listen(PORT, ()=>{
    console.log(`server online on port ${PORT} ...`)
})