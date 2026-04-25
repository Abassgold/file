import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcryptjs';
interface bankAccounts  {
      accountName: string;
      accountNumber: string;
      bankName: string;
      bankCode: string;
      reservedAccountId: string;
    }
export interface IUser extends Document {
  fullName: string;
  email: string;
  password: string;
  telephone: string;
  role: 'user' | 'admin';
  createdAt?: string;
  updatedAt?: string;
  walletBalance: number;
  bankAccounts: bankAccounts[];
  comparePassword(candidatePassword: string): Promise<boolean>;
}
const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    telephone: {type: String, required: true},
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    walletBalance: { type: Number, default: 0 },
     bankAccounts: [
    {
      accountName: String,
      accountNumber: String,
      bankName: String,
      bankCode: String,
      reservedAccountId: String,
    },
  ]
  },
  { timestamps: true }
);
 
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);
    this.password = this.password.replace(/\s+/g, "");
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    console.log(err)
    throw new Error('error')
  }
});

userSchema.methods.comparePassword = async function (plainPassword: string) {
  if (!this.password) {
    throw new Error('Password not found in the user document');
  }
  return bcrypt.compare(plainPassword, this.password);
};

const userModel: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default userModel;
