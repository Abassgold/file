import mongoose from "mongoose";

export interface authResultType{
    id: mongoose.Types.ObjectId,
    email: string;
    role: 'user' | 'admin'
}