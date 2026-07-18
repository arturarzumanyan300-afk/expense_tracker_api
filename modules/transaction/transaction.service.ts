import { prisma } from "../config/prisma"
import { CreateTransactionDTO, TransactionFilter, UpdateTransactionDTO } from "../types/transaction.types"
import { AppError } from "../utils/error"

export const createTransaction=async(userId:number,data:CreateTransactionDTO)=>{
    const result=await prisma.transaction.create({data:
        {type:data.type,amount:data.amount,category:data.category,description:data.description||"",userId}})
        return result
}
export const getAllTransaction=async(userId:number,filter:TransactionFilter)=>{
    const skip=(filter.page-1)*filter.limit
    const result=await prisma.transaction.findMany({
        where:{userId,type:filter.type,category:filter.category},
        skip,
        take:filter.limit,
        orderBy:{createdAt:"desc"}

    })
    return result
    }


export const getTransactionById=async(id:number,userId:number)=>{
    const result=await prisma.transaction.findFirst({where:{id,userId}})
    return result
}
export const updateTransaction=async(id:number,userId:number,data:UpdateTransactionDTO)=>{
    const find=await prisma.transaction.findFirst({where:{id,userId}})
    if(!find){throw new AppError("Not found transaction",404)}
    const result=await prisma.transaction.update({where:{id},data:
        {type:data.type,amount:data.amount,category:data.category,description:data.description,}})
        return result
}

export const deleteTransaction=async(id:number,userId:number)=>{
    const find=await prisma.transaction.findFirst({where:{id,userId}})
    if(!find){throw new AppError("Not found transaction",404)}
    const result=await prisma.transaction.delete({where:{id}})
    return result
}
export const getTransactionStats = async(userId:number)=>{
const transactions = await prisma.transaction.findMany({
        where:{userId} })
let income = 0
let expense = 0
transactions.forEach(item=>{
if(item.type === "INCOME"){income += item.amount}
if(item.type === "EXPENSE"){expense += item.amount }
 })
return {income,expense,balance: income - expense}
}