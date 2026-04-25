import mongoose, { Schema, Document, Model } from 'mongoose';
interface withdrawalType extends Document {
  bankName: string;
  accountName: string;
  accountNumber: string;
  amount: number;
  identification: string;
  selfie?: string;
}
const WithdrawalSchema = new Schema<withdrawalType>({
  bankName: {
    type: String,
    required: true,
    trim: true,
  },
  accountName: {
    type: String,
    required: true,
    trim: true,
  },
  accountNumber: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function (v) {
        return /^[0-9]{10,}$/.test(v);
      },
      message: 'Account number must be at least 10 digits long',
    },
  },
  amount: {
    type: Number,
    required: true,
    min: [5000, 'Minimum withdrawal amount is $5000'],
  },

  identification: {
    type: String,
    required: true,
  },
  selfie: {
    type: String,
    required: false,
    default: '',
  },
}, { timestamps: true });

const withdrawalModel:Model<withdrawalType> = mongoose.models.Withdrawal || mongoose.model<withdrawalType>('Withdrawal', WithdrawalSchema);
export default withdrawalModel;