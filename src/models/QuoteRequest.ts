import mongoose, { Schema, Document } from 'mongoose';

export type QuoteStatus = 'pending' | 'in_review' | 'contacted' | 'completed' | 'cancelled';

export interface IQuoteRequest extends Document {
  userId?: mongoose.Types.ObjectId | string;
  productName: string;
  productId?: string;
  fullName: string;
  institution: string;
  companyName: string;
  jobTitle?: string;
  businessEmail: string;
  email?: string;
  phoneNumber: string;
  phone?: string;
  city?: string;
  quantity: number;
  message?: string;
  additionalRequirements?: string;
  licenceNumber?: string;
  isPharmaceutical?: boolean;
  status: QuoteStatus;
  adminNotes?: string;
  source?: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuoteRequestSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
      default: 'General Inquiry',
    },
    productId: {
      type: String,
      trim: true,
      default: '',
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    institution: {
      type: String,
      trim: true,
      default: '',
    },
    companyName: {
      type: String,
      required: [true, 'Institution / company name is required'],
      trim: true,
    },
    jobTitle: {
      type: String,
      trim: true,
      default: '',
    },
    businessEmail: {
      type: String,
      required: [true, 'Business email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    city: {
      type: String,
      trim: true,
      default: '',
    },
    quantity: {
      type: Number,
      required: [true, 'Required quantity is required'],
      min: [1, 'Quantity must be at least 1'],
      default: 1,
    },
    message: {
      type: String,
      trim: true,
      default: '',
    },
    additionalRequirements: {
      type: String,
      trim: true,
      default: '',
    },
    licenceNumber: {
      type: String,
      trim: true,
      default: '',
    },
    isPharmaceutical: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['pending', 'in_review', 'contacted', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    adminNotes: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      default: 'website',
    },
  },
  {
    timestamps: true,
    collection: 'quoterequests',
  }
);

// Indexes for fast searching and sorting
QuoteRequestSchema.index({ createdAt: -1 });
QuoteRequestSchema.index({ businessEmail: 1 });
QuoteRequestSchema.index({ productName: 1 });

export const QuoteRequest = mongoose.model<IQuoteRequest>('QuoteRequest', QuoteRequestSchema);
export default QuoteRequest;

