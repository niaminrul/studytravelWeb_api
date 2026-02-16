import express, { Request, Response,NextFunction } from 'express';
// import { PrismaClient } from '@prisma/client'
import {renderError} from '../utills/renderError'

import { prisma } from '../prisma/lib/prisma';

export const listCamping= async (req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
           const camping = await prisma.landMark.findMany()
           res.json({result:camping})

        } catch (error) {
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
        
}

export const readCamping= async(req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
          const {id}= req.params
          const camping = await prisma.landMark.findFirst({
            where:{
               id: Number(id)
            }
          })


          res.json({result:camping})
        } catch(error){
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
         
}

export const craeteCamping= async (req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
           const {title,price, description,categegories,lat,lng,secure_url,public_id} = req.body
           const {id} = req.user
           console.log(`id : ${id}` )
           console.log()
         
        
           const camping = await prisma.landMark.create({
             data: {
                  title: title,
                  description: description,
                  lat:  Number(lat)  ,
                  lng:  Number(lng)  ,
                  price: price,
                  categegories: categegories,
                  profileId :id ,
                  secure_url :secure_url,
                  public_id : public_id,
             }
           }) 
            res.json({message:"Camping created successfully"})
        } catch(error){
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
         
}

export const updateCamping=(req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
          const {id}= req.params
          res.send(`id=${id}`)
        } catch(error){
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
         
}

export const deleteCamping=(req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
          const {id}= req.params
          res.send(`id=${id}`)
        } catch(error){
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
         
}