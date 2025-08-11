import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import db from "./prisma";

export async function getUserFromCookies(){
    try{
        const cookieStore = await cookies()
        const token = cookieStore.get('token')?.value
        if(!token) return null;
        const data = await verifyToken(token)
        if(!data?.id) return null

        const user = await db.user.findUnique({
            where:{
                id:data?.id
            }
        })
        if(!user) return null
        return user
    }
    catch(error){
        console.log(error);
        return null
        
    }
}