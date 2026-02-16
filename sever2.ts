import express ,{ Request, Response, NextFunction } from 'express';
import cors from 'cors'
const app = express()
import morgan from 'morgan'
import { clerkMiddleware } from '@clerk/express'
import {Campinroutes} from './routes/camping';
import {Profileroutes} from './routes/profile';
import { Cloundinary } from './routes/cloundinary';
import { bookingControlroutes } from './routes/booking';
import  'dotenv/config';


app.use(cors())
app.use(express.json({limit:'10mb'}))
app.use(morgan('dev'))
app.use(clerkMiddleware())
app.use(Campinroutes)
app.use(Profileroutes)
app.use(Cloundinary)
app.use(bookingControlroutes)

app.get("/",(req: express.Request, res: express.Response)=>{
    res.send('servers start')
})

interface ErrorWithStack extends Error {
    stack?: string;
    statusCode?: number;
}


app.use((err: ErrorWithStack, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status( err.statusCode || 500).send(  err.message ||'Something broke!');
});

app.listen(5000,()=>{
     console.log('sever runing on port 5000')
})