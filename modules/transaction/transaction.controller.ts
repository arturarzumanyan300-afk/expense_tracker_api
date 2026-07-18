import {Request,Response, NextFunction } from "express"
import { AuthRequest } from "../types/authTypes"
import * as transactionService from "./transaction.service"
import { TransactionType } from "@prisma/client"

export const createTransaction=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await transactionService.createTransaction(req.user!.id,req.body)
        return res.status(201).json(result)
    }catch(err){
        next(err)
    }
}
export const getAllTransaction=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const filter={
            page:Number(req.query.page)||1,
            limit:Number(req.query.limit)||10,
            type:req.query.type as TransactionType|undefined,
            category:req.query.category as string|undefined

        }
        const result=await transactionService.getAllTransaction(req.user!.id,filter)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const getTransactionById=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await transactionService.getTransactionById(Number(req.params.id),req.user!.id)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const updateTransaction=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await transactionService.updateTransaction(Number(req.params.id),req.user!.id,req.body)
        return res.json(result)
    }catch(err){
        next(err)
    }
}
export const deleteTransaction=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const result=await transactionService.deleteTransaction(Number(req.params.id),req.user!.id)
        return res.json({message:"Deleted"})
    }catch(err){
        next(err)
    }
}
export const getTransactionStats = async(req:AuthRequest, res:Response, next:NextFunction)=>{
    try{
const result = await transactionService.getTransactionStats(req.user!.id)
return res.json(result)
 }catch(err){
        next(err)
    }
}
