import express, { Request, Response } from 'express'
const bookingControlroutes = express.Router()
import { createBooking,checkOut} from '../controller/bookingControl'
import { authCheck } from '../autcheck/authCheck';

bookingControlroutes.post('/api/booking/',authCheck ,createBooking)
bookingControlroutes.post('/api/checkout/',authCheck ,checkOut)


export { bookingControlroutes }