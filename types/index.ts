export interface CaseStudyMetaPill {
  label: string;
}

export interface ProjectSpecRow {
  label: string;
  value: string;
  variant?: "default" | "bad" | "good";
}

export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  services: string;
  message: string;
  consentAccepted?: boolean;
  consentTimestamp?: string;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  code?: "MAIL_NOT_CONFIGURED" | "VALIDATION_ERROR" | "SERVER_ERROR";
  dbSaved?: boolean;
  emailSent?: boolean;
}
