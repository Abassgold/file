import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IKycDocument extends Document {
  user: mongoose.Schema.Types.ObjectId;
  idType: 'passport' | 'driver_license' | 'national_id' | 'residence_permit' | 'bank_statements';
  idImageUrl: string;
  selfieImageUrl?: string;
  status: 'not-verified' | 'pending' | 'approved' | 'rejected';
  reviewedAt?: string;
}

const KycDocumentSchema = new Schema<IKycDocument>({
  user: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
  idType: { type: String, required: true },
  idImageUrl: { type: String, required: true },
  selfieImageUrl: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['not-verified', 'pending', 'approved', 'rejected'], 
    default: 'not-verified' 
  },
  reviewedAt: { type: String },
}, { timestamps: true });

const kycModel: Model<IKycDocument> = mongoose.models.kyc || mongoose.model<IKycDocument>('kyc', KycDocumentSchema);

export default kycModel;
