import express, { Request, Response, NextFunction } from 'express';
import { renderError } from '../utills/renderError';
import { clerkClient } from '@clerk/express'


declare global {
  namespace Express {
    interface Request {
      auth:()=> {
        userId?: string;
        // add other properties if needed
      };
      user?: any; // Add this line to declare 'user' property
    }
  }
}

export const authCheck = async (req: Request, res: Response, next: NextFunction) => {

    try{
        const userId = req.auth().userId
       
    if(!userId){
        return renderError(400, "Unauthorized access");
    }

    const user = await clerkClient.users.getUser(userId);
    req.user = user
    
    next();

    }catch(error){
        console.log(error)
        
        next(error)
    }
    
}