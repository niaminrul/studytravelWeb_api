import express, { NextFunction, Request, Response } from 'express';
import {renderError} from '../utills/renderError'
// import { PrismaClient } from '@prisma/client'
// const prisma = new PrismaClient()
import { prisma } from '../prisma/lib/prisma';


export  const listProfile=(req:express.Request,res:express.Response,next:NextFunction)=>{
       try{
          res.send('profile')

      }catch(error){
         console.log(error)
         renderError(500,"Sever Error")
         next(error)
    }
}

export  const createProfile= async (req:express.Request,res:express.Response,next:NextFunction)=>{
       try{
          const {firstName, lastName} = req.body
          const {id } =  req.user
          const email = req.user.emailAddresses[0].emailAddress
          console.log(`id :${id} , firstname : ${firstName} , lastname : ${lastName} ,email:${email}`) 
         
          const profile = await prisma.profile.upsert({
            where: {clerkId: id},
            create:{
                firstName: firstName,
                lastName: lastName,
                clerkId: id,
                email: email,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            update:{
                firstName: firstName,
                lastName: lastName,
                email: email,
                updatedAt: new Date(),
            }
          })
          
           
          

          res.json({message:"Profile created successfully"})
            

      }catch(error){
        //  console.log(error)
        //  res.status(500).json({message : 'Sever Error'})
        renderError(400,"Pass word invalid")
        next(error)
    }
}
