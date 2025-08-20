import nodemailer from "nodemailer";
import { Resend } from "resend";
import {
  EmailConfig,
  NodemailerConfig,
  ResendConfig,
  EmailData,
  EmailResult,
  EmailTemplate,
} from "./types";

export class EmailService {
  private config: EmailConfig;
  private transporter?: nodemailer.Transporter;
  private resend?: Resend;
  private initialized = false;

  constructor(config: NodemailerConfig | ResendConfig) {
    this.config = config;
 
  }

  private async initialize() {
    if (this.initialized) return;

    try {
      if (this.config.provider === "nodemailer") {
        const nodemailerConfig = this.config as NodemailerConfig;
        this.transporter = nodemailer.createTransport({
          host: nodemailerConfig.host,
          port: nodemailerConfig.port,
          secure: nodemailerConfig.secure,
          auth: {
            user: nodemailerConfig.auth.user,
            pass: nodemailerConfig.auth.pass,
          },
        });

    
        await this.transporter.verify();
        console.log("✅ Nodemailer connection established");
      } else if (this.config.provider === "resend") {
        const resendConfig = this.config as ResendConfig;

 
        if (!resendConfig.apiKey) {
          throw new Error("Resend API key is required");
        }

        if (!this.config.from || this.config.from === "noreply@sheetiq.com") {
          console.warn(
            "⚠️ Resend requires a verified domain. Using default from address may cause issues."
          );
        }

        this.resend = new Resend(resendConfig.apiKey);
        console.log("✅ Resend client initialized");
        console.log(`📧 From address: ${this.config.from}`);
      }

      this.initialized = true;
    } catch (error) {
      console.error("❌ Email service initialization failed:", error);
      throw new Error(`Email service initialization failed: ${error}`);
    }
  }

  async sendEmail(emailData: EmailData): Promise<EmailResult> {
    try {

      if (
        !emailData.to ||
        (Array.isArray(emailData.to) && emailData.to.length === 0)
      ) {
        throw new Error("Recipient email is required");
      }

      if (!emailData.subject || !emailData.html) {
        throw new Error("Subject and HTML content are required");
      }

      await this.initialize();

      if (this.config.provider === "nodemailer" && this.transporter) {
        return await this.sendWithNodemailer(emailData);
      } else if (this.config.provider === "resend" && this.resend) {
        return await this.sendWithResend(emailData);
      } else {
        throw new Error("No email provider configured");
      }
    } catch (error) {
      console.error("❌ Email sending failed:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  private async sendWithNodemailer(emailData: EmailData): Promise<EmailResult> {
    if (!this.transporter) {
      throw new Error("Nodemailer transporter not initialized");
    }

    const mailOptions = {
      from: emailData.from || this.config.from,
      to: emailData.to,
      subject: emailData.subject,
      html: emailData.html,
      text: emailData.text,
      replyTo: emailData.replyTo || this.config.replyTo,
      attachments: emailData.attachments,
    };

    const info = await this.transporter.sendMail(mailOptions);

    return {
      success: true,
      messageId: info.messageId,
    };
  }

  private async sendWithResend(emailData: EmailData): Promise<EmailResult> {
    if (!this.resend) {
      throw new Error("Resend client not initialized");
    }

    try {
      const { data, error } = await this.resend.emails.send({
        from: emailData.from || this.config.from,
        to: Array.isArray(emailData.to) ? emailData.to : [emailData.to],
        subject: emailData.subject,
        html: emailData.html,
        text: emailData.text,
        replyTo: emailData.replyTo || this.config.replyTo,
      });

      if (error) {
        console.error("Resend API error details:", {
          error,
          emailData: {
            to: emailData.to,
            subject: emailData.subject,
            from: emailData.from || this.config.from,
          },
        });

    
        let errorMessage = "Unknown Resend error";
        if (typeof error === "object" && error !== null) {
          
          const errorObj = error as {
            error?: string;
            message?: string;
            name?: string;
          };
          if (errorObj.error) {
            errorMessage = errorObj.error;
          } else if (errorObj.message) {
            errorMessage = errorObj.message;
          } else if (errorObj.name) {
            errorMessage = errorObj.name;
          }
        } else if (typeof error === "string") {
          errorMessage = error;
        }

        throw new Error(`Resend error: ${errorMessage}`);
      }

      if (!data) {
        throw new Error("Resend API returned no data");
      }

      return {
        success: true,
        messageId: data.id,
      };
    } catch (error) {
      console.error("Resend email sending error:", error);
      throw error;
    }
  }

  async sendTemplate(
    to: string | string[],
    template: EmailTemplate,
    from?: string
  ): Promise<EmailResult> {
    return this.sendEmail({
      to,
      subject: template.subject,
      html: template.html,
      text: template.text,
      from,
    });
  }

 
  async healthCheck(): Promise<boolean> {
    try {
      if (!this.initialized) {
        await this.initialize();
      }

      if (this.config.provider === "nodemailer" && this.transporter) {
        await this.transporter.verify();
        return true;
      } else if (this.config.provider === "resend" && this.resend) {
       
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }


  getProviderInfo(): string {
    return `${this.config.provider} - ${this.config.from}`;
  }
}


export function createEmailService(
  config: NodemailerConfig | ResendConfig
): EmailService {
  return new EmailService(config);
}


export function getDefaultEmailService(): EmailService {
  const provider = process.env.EMAIL_PROVIDER || "nodemailer";

  if (provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error(
        "RESEND_API_KEY environment variable is required for Resend provider"
      );
    }

    return createEmailService({
      provider: "resend",
      apiKey,
      from: process.env.EMAIL_FROM || "noreply@sheetiq.com",
    });
  } else {
    
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "587");
    const secure = process.env.SMTP_SECURE === "true";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!user || !pass) {
      throw new Error(
        "SMTP_USER and SMTP_PASS environment variables are required for Nodemailer provider"
      );
    }

    return createEmailService({
      provider: "nodemailer",
      host,
      port,
      secure,
      auth: { user, pass },
      from: process.env.EMAIL_FROM || user,
    });
  }
}
