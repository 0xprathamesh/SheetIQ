export interface EmailConfig {
  provider: "nodemailer" | "resend";
  from: string;
  replyTo?: string;
}

export interface NodemailerConfig extends EmailConfig {
  provider: "nodemailer";
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export interface ResendConfig extends EmailConfig {
  provider: "resend";
  apiKey: string;
}

export interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

export interface EmailData {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
  attachments?: Array<{
    filename: string;
    content: string | Buffer;
    contentType?: string;
  }>;
}

export interface EmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

// Template types
export interface PasswordResetTemplate {
  userName: string;
  resetUrl: string;
  expiresIn: string;
}

export interface WelcomeTemplate {
  userName: string;
  loginUrl: string;
}

export interface BillingUpdateTemplate {
  userName: string;
  planName: string;
  amount: string;
  nextBillingDate: string;
  billingUrl: string;
}

export interface UsageAlertTemplate {
  userName: string;
  currentUsage: number;
  limit: number;
  planName: string;
  upgradeUrl: string;
}

export interface AccountUpdateTemplate {
  userName: string;
  updateType: "email" | "password" | "plan";
  timestamp: string;
}
