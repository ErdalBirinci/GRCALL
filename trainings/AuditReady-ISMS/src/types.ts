export type DocumentType = 
  | 'Information Security Policy'
  | 'Risk Assessment Methodology'
  | 'Statement of Applicability (SoA)'
  | 'Access Control Policy'
  | 'Incident Management Policy'
  | 'Acceptable Use of Assets Policy'
  | 'Business Continuity Policy';

export interface CompanyContext {
  companyName: string;
  industry: string;
  scope: string;
  additionalContext: string;
  documentType: DocumentType;
}

export interface OnboardingData {
  companyName: string;
  cisoName: string;
  companyAddress: string;
  ismsYear: string;
  isWizardCompleted: boolean;
}

export interface BrandingContext {
  logoBase64: string | null;
  headerText: string;
  footerText: string;
  primaryColor: string;
}

export interface GenerationResponse {
  document?: string;
  error?: string;
}

export interface TrainingRecord {
  id: string;
  employeeName: string;
  department: string;
  topic: string;
  dateCompleted: string;
  status: 'Completed' | 'Pending';
}
