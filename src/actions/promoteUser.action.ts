'use server'

import { promote } from "@/repositories/Invitation.repository";
import { getCurrentUser } from "@/services/auth.service";
import { UserRole } from "@prisma/client";

export async function promoteUserAction(email:string) {
    const user = await getCurrentUser();
  
    if (!user || user.role !== UserRole.ADMIN) {
      return {
        success:false,
        message:"Unauthorized"
      };
    }
  
  
    await promote(email);
  
  
    return {
      success:true,
      message:"User promoted successfully."
    };
  }