import express, { Request, Response,NextFunction } from 'express';
// import { PrismaClient } from '@prisma/client'
import {renderError} from '../utills/renderError'
// const prisma = new PrismaClient()
import { prisma } from '../prisma/lib/prisma';
import { calTolal } from '../utills/bookingSever';
import Stripe from 'stripe'
import dotenv from 'dotenv'
import path from 'path'
dotenv.config()
const stripe = new Stripe(process.env.STRIPE_KEY as string)

export const createBooking = async (req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
           const {campingId ,checkOut ,checkIn } = req.body
           const {id} = req.user
           
           await prisma.booking.deleteMany({
              where:{
                 profileId:id,
                 paymentStatus:false,
              }
           })
           const camping = await prisma.landMark.findFirst({
              where:{
                id:campingId,
              },
              select:{
                 price:true,
              }
           })
           if(!camping){
               return renderError(404,"Camping Not Found")
           }
           const result = calTolal(checkIn,checkOut,camping.price)

           if(!result){
               return renderError(400,"Invalid booking dates")
           }
           const {total,totalNights}= result

  
            const booking = await prisma.booking.create({
                data:{
                    profileId:id ,
                    landMarkId: campingId,
                    checkIn : checkIn,
                    checkOut : checkOut,
                    total : total,
                    totalNights: totalNights,

                }
            })
            console.log(booking)
           res.json({message:"Booking created successfully",result:booking})

        } catch (error) {
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
        
}




export const checkOut = async (req:express.Request,res:express.Response,next:NextFunction)=>{
        try{
           const {bookingId } = req.body
           const booking = await prisma.booking.findFirst({
               where:{
                  id : bookingId
               },
               include:{
                  landMark:{
                     select:{
                        id:true,
                        secure_url:true,
                        title:true
                     }
                  }
               }
           })
           if(!booking){
               return renderError(404,"Booking Not Found")
           }
          const {total,landMark,totalNights,checkIn,checkOut,id} = booking

          if(!landMark){
               return renderError(404,"Landmark Not Found")
           }
          const {title,secure_url} = landMark

 
          const session = await stripe.checkout.sessions.create({
            ui_mode: 'embedded',
            
            line_items: [
             {
                 quantity: 1,
                 price_data: {
                     currency: 'thb',
                     unit_amount: Math.round(total * 100), // ✅ ต้องเป็น number
                     product_data: {
                             name: String(title),          // ✅ string
                             images: [String(secure_url)], // ✅ string
                             description: 'Thank you for your booking',
                            },
                      },
            },
      ],
           mode: 'payment',
           return_url: 'http://localhost:5000',
});
       res.json({message:"Checkout session created successfully", session})



        } catch (error) {
           console.log(error)
           renderError(500,"Sever Error")
           next(error)
        }
        
}