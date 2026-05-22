import { Schema, model } from 'mongoose';
import { ILead } from '../interfaces/ILead';

const leadSchema = new Schema<ILead>(
  {
    name: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'lost'],
      default: 'new',
      required: true,
    },
    source: {
      type: String,
      enum: ['website', 'instagram', 'referral'],
      required: [true, 'Lead source is required'],
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      optional: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Created by is required'],
    } as any,
  },
  {
    timestamps: true,
  }
);

export const Lead = model<ILead>('Lead', leadSchema);
