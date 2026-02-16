import express, { Request, Response } from 'express'
const Cloundinary = express.Router()
import { authCheck } from '../autcheck/authCheck'

import { createImage } from '../controller/cloudinaryControl'

Cloundinary.post('/api/createimage/',authCheck,createImage)

export { Cloundinary}