import express, { Request, Response } from 'express'
const Campinroutes = express.Router()
import {listCamping,
        readCamping,
        craeteCamping,
        updateCamping,
        deleteCamping
} from "../controller/campingControl"
import{authCheck} from "../autcheck/authCheck"

Campinroutes.post('/api/camping',authCheck,craeteCamping)
Campinroutes.get('/api/camping',listCamping)
Campinroutes.get('/api/camping/:id',readCamping)
Campinroutes.put('/api/camping/:id',updateCamping)
Campinroutes.delete('/api/camping/:id',deleteCamping)




export { Campinroutes }