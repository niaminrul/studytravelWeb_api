import express, { Request, Response } from 'express'
const Profileroutes = express.Router()
import {listProfile,createProfile} from '../controller/profileControl'
import { authCheck } from '../autcheck/authCheck';

Profileroutes.get('/api/profile',listProfile)
Profileroutes.post('/api/profile',authCheck,createProfile)


export { Profileroutes }