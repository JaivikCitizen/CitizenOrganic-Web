import mongoose, { Document, Schema, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  mobile?: string;
  address?: string;
  pincode?: string;
  password?: string;
  profileImage?: string;
  role: 'user' | 'admin';
  authProvider: 'credentials' | 'google';
  googleId?: string;
  createdAt: Date;
  updatedAt: Date;
  
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    pincode: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      select: false,
    },
    profileImage: {
      type: String,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    authProvider: {
      type: String,
      enum: ['credentials', 'google'],
      default: 'credentials',
    },
    googleId: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Pre-save middleware for password hashing
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Instance methods
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

// Transform JSON output
userSchema.set('toJSON', {
  transform: function (_doc, ret: any) {
  ret.id = ret._id?.toString();
  delete ret._id;
  delete ret.password;
  return ret;
}

});

// Create model
function createUserModel(): Model<IUser> {
  if (mongoose.models && mongoose.models.Users) {
    return mongoose.models.Users as Model<IUser>;
  }
  return mongoose.model<IUser>('Users', userSchema);
}

const Users = createUserModel();

export default Users;