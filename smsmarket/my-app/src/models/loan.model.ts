import mongoose, { Document, Schema, Model, } from 'mongoose';
export interface loanType extends Document {
    user: Schema.Types.ObjectId;
    amount: number;
    purpose: string;
    duration: number;
    status?: 'pending' | 'approved' | 'rejected' | 'repaid' | 'not-applied';
    
}
const LoanSchema = new Schema<loanType>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    purpose: { type: String, required: true },
    duration: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'repaid', 'not-applied'], default: 'not-applied'},
},
    { timestamps: true }
);

const loanModel: Model<loanType> = mongoose.models.Loan || mongoose.model<loanType>('Loan', LoanSchema);
export default loanModel;
