import express from 'express'
import cors from 'cors'
import {prisma} from './lib/prisma.ts'

const app = express()
app.use (cors())
app.use (express.json())
const port = 3000
