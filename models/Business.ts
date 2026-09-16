import mongoose, { Document } from "mongoose";

export interface IBusiness extends Document {
  name: string;
  website?: string;
  email?: string;
  phone?: string;
  address?: string;
  city: string;
  state?: string;
  country?: string;
  industry: string;
  rating?: number;
  userRatingsTotal?: number;
  googlePlaceId?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  googleMapsUrl?: string;
  businessSize?: 'small' | 'medium' | 'large';
}

const BusinessSchema = new mongoose.Schema<IBusiness>(
  {
    name: { type: String, required: true, trim: true },
    website: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    address: { type: String, trim: true },
    city: { type: String, required: true, index: true },
    state: { type: String, index: true },
    country: { type: String, default: 'India', index: true },
    industry: { type: String, required: true, index: true },
    rating: { type: Number, default: 0 },
    userRatingsTotal: { type: Number, default: 0 },
    googlePlaceId: { type: String, unique: true, sparse: true },
    socialLinks: {
      facebook: String,
      instagram: String,
      twitter: String,
      linkedin: String,
    },
    googleMapsUrl: String,
    businessSize: {
      type: String,
      enum: ['small', 'medium', 'large'],
      default: 'small',
    }
  },
  { timestamps: true }
);

BusinessSchema.index({ name: 'text', industry: 'text', city: 'text' });

BusinessSchema.pre<IBusiness>('save', async function () {
  if (!this.googleMapsUrl) {
    this.googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.name + ' ' + (this.address || '') + ' ' + this.city)}`;
  }
});

export default mongoose.models.Business || mongoose.model<IBusiness>("Business", BusinessSchema);
