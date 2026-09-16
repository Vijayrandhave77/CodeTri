import mongoose, { Document } from "mongoose";

export interface ILeadAnalysis extends Document {
  lead: mongoose.Types.ObjectId;
  websiteExists: boolean;
  mobileResponsive: boolean;
  loadingSpeed: string;
  sslCertificate: boolean;
  seoScore: number;
  accessibilityScore: number;
  performanceScore: number;
  brokenLinksCount: number;
  uiDesignQuality: string;
  contactFormExists: boolean;
  bookingSystemExists: boolean;
  socialLinksExists: boolean;
  googleMapsLinked: boolean;
  technologyUsed: string[];
  websiteAge: string;
  opportunityScore: number;
  reasons: string[];
  screenshotUrl: string;
  suggestions?: string;
  analyzedAt: Date;
}

const LeadAnalysisSchema = new mongoose.Schema<ILeadAnalysis>({
  lead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
    unique: true,
  },
  websiteExists: { type: Boolean, default: false },
  mobileResponsive: { type: Boolean, default: false },
  loadingSpeed: { type: String, default: 'N/A' },
  sslCertificate: { type: Boolean, default: false },
  seoScore: { type: Number, default: 0 },
  accessibilityScore: { type: Number, default: 0 },
  performanceScore: { type: Number, default: 0 },
  brokenLinksCount: { type: Number, default: 0 },
  uiDesignQuality: { type: String, default: 'Average' },
  contactFormExists: { type: Boolean, default: false },
  bookingSystemExists: { type: Boolean, default: false },
  socialLinksExists: { type: Boolean, default: false },
  googleMapsLinked: { type: Boolean, default: false },
  technologyUsed: [{ type: String }],
  websiteAge: { type: String, default: 'Unknown' },
  opportunityScore: { type: Number, required: true, min: 0, max: 100, default: 0 },
  reasons: [{ type: String }],
  screenshotUrl: { type: String, default: '' },
  suggestions: { type: String },
  analyzedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.models.LeadAnalysis || mongoose.model<ILeadAnalysis>("LeadAnalysis", LeadAnalysisSchema);
