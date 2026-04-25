import mongoose, { Schema, Document, Model } from 'mongoose';

export interface activation extends Document {
    user: mongoose.Schema.Types.ObjectId;
    activationId: string;
    cost: number;
    status: 'pending' | 'completed' | 'cancelled';
    code?: string;
    number: string;
    name: string;
    country: string;
    balB4: number;
    balAF: number;
}
const activationSchema = new Schema<activation>({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    activationId: {
        type: String,
        required: true
    },
    cost: {
        type: Number,
        required: true,
        default: 0
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'cancelled'],
        default: 'pending'
    },
    code: {
        type: String,
        default: null
    },
    number: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    balB4: {
        type: Number,
    },
    balAF: {
        type: Number,
    }
}, { timestamps: true });


const activationModel: Model<activation> = mongoose.models.activation || mongoose.model<activation>('activation', activationSchema);

export default activationModel;

