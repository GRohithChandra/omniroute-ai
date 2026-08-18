export type SupportedLanguage = 'English' | 'Hindi' | 'Spanish' | 'Unsupported';

export type ComplaintCategory = 
  | 'Payments & Refunds' 
  | 'Shipping & Delivery' 
  | 'Returns & Defective Goods' 
  | 'Account Security & Fraud' 
  | 'Shopping & Product Inquiry';

export type DepartmentQueue = 
  | 'Payments & Refunds Desk' 
  | 'Logistics & Delivery Cell' 
  | 'Returns & Quality Assurance' 
  | 'Trust, Safety & Security' 
  | 'Customer Care & Shopping Assist' 
  | 'Escalation Cell & Manual Review';

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type ExecutionSource = 'gemini' | 'mock' | 'fallback';

export type ActiveTab = 'home' | 'triage' | 'departments' | 'analytics';

export interface RoutedTicket {
  id: string;
  detected_language: SupportedLanguage;
  translated_text: string;
  complaint_category: ComplaintCategory;
  routed_department: DepartmentQueue;
  priority: PriorityLevel;
  priority_reason: string;
  sla_target: string;
  confidence: number;
  timestamp: string;
  source: ExecutionSource;
  original_complaint?: string;
}

export interface SamplePreset {
  id: string;
  text: string;
  label: string;
  category: string;
  language: string;
  flag: string;
  expectedDept: DepartmentQueue;
  expectedPriority: PriorityLevel;
  sla?: string;
}

export interface DepartmentDetail {
  id: string;
  name: DepartmentQueue;
  title: string;
  category: ComplaintCategory | 'Ambiguous / Unsupported';
  team: string;
  sla: string;
  color: string;
  borderClass: string;
  bgGlowClass: string;
  badgeBg: string;
  badgeText: string;
  description: string;
  issuesHandled: string[];
  protocols: string[];
  sampleText: string;
  sampleLang: string;
  sampleFlag: string;
}

export interface BackendHealthResponse {
  status: string;
  service: string;
  version: string;
  gemini_configured: boolean;
  supported_languages: string[];
  departments: string[];
}
