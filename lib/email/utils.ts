import { getDefaultEmailService } from "./service";
import { emailTemplates } from "./templates";
import prisma from "@/lib/db";

export class EmailUtils {
  private static emailService = getDefaultEmailService();

  /**
   * Send welcome email to new users
   */
  static async sendWelcomeEmail(userId: string): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      });

      if (!user?.email) {
        console.error("User email not found for welcome email");
        return false;
      }

      const template = emailTemplates.welcome({
        userName: user.name || "User",
        loginUrl: `${
          process.env.NEXTAUTH_URL || "http://localhost:3000"
        }/login`,
      });

      const result = await this.emailService.sendTemplate(user.email, template);

      if (result.success) {
        console.log(`✅ Welcome email sent to ${user.email}`);
        return true;
      } else {
        console.error(
          `❌ Failed to send welcome email to ${user.email}:`,
          result.error
        );
        return false;
      }
    } catch (error) {
      console.error("Error sending welcome email:", error);
      return false;
    }
  }

  /**
   * Send password reset email
   */
  static async sendPasswordResetEmail(
    email: string,
    resetToken: string,
    expiresIn: string = "24 hours"
  ): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { email },
        select: { name: true, email: true },
      });

      // Do not send if the account does not exist
      if (!user?.email) {
        console.error(
          "Password reset requested for non-existent account:",
          email
        );
        return false;
      }

      const resetUrl = `${
        process.env.NEXTAUTH_URL || "http://localhost:3000"
      }/reset-password?token=${resetToken}`;

      const template = emailTemplates.passwordReset({
        userName: user.name || "User",
        resetUrl,
        expiresIn,
      });

      const result = await this.emailService.sendTemplate(user.email, template);

      if (result.success) {
        console.log(`✅ Password reset email sent to ${user.email}`);
        return true;
      } else {
        console.error(
          `❌ Failed to send password reset email to ${user.email}:`,
          result.error
        );
        return false;
      }
    } catch (error) {
      console.error("Error sending password reset email:", error);
      return false;
    }
  }

  /**
   * Send billing update notification
   */
  static async sendBillingUpdateEmail(
    userId: string,
    planName: string,
    amount: string,
    nextBillingDate: string
  ): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      });

      if (!user?.email) {
        console.error("User email not found for billing update email");
        return false;
      }

      const template = emailTemplates.billingUpdate({
        userName: user.name || "User",
        planName,
        amount,
        nextBillingDate,
        billingUrl: `${
          process.env.NEXTAUTH_URL || "http://localhost:3000"
        }/billing`,
      });

      const result = await this.emailService.sendTemplate(user.email, template);

      if (result.success) {
        console.log(`✅ Billing update email sent to ${user.email}`);
        return true;
      } else {
        console.error(
          `❌ Failed to send billing update email to ${user.email}:`,
          result.error
        );
        return false;
      }
    } catch (error) {
      console.error("Error sending billing update email:", error);
      return false;
    }
  }

  /**
   * Send usage alert when user approaches limit
   */
  static async sendUsageAlertEmail(
    userId: string,
    currentUsage: number,
    limit: number,
    planName: string
  ): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      });

      if (!user?.email) {
        console.error("User email not found for usage alert email");
        return false;
      }

      const template = emailTemplates.usageAlert({
        userName: user.name || "User",
        currentUsage,
        limit,
        planName,
        upgradeUrl: `${
          process.env.NEXTAUTH_URL || "http://localhost:3000"
        }/pricing`,
      });

      const result = await this.emailService.sendTemplate(user.email, template);

      if (result.success) {
        console.log(`✅ Usage alert email sent to ${user.email}`);
        return true;
      } else {
        console.error(
          `❌ Failed to send usage alert email to ${user.email}:`,
          result.error
        );
        return false;
      }
    } catch (error) {
      console.error("Error sending usage alert email:", error);
      return false;
    }
  }

  /**
   * Send account update notification
   */
  static async sendAccountUpdateEmail(
    userId: string,
    updateType: "email" | "password" | "plan",
    timestamp: string
  ): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      });

      if (!user?.email) {
        console.error("User email not found for account update email");
        return false;
      }

      const template = emailTemplates.accountUpdate({
        userName: user.name || "User",
        updateType,
        timestamp,
      });

      const result = await this.emailService.sendTemplate(user.email, template);

      if (result.success) {
        console.log(`✅ Account update email sent to ${user.email}`);
        return true;
      } else {
        console.error(
          `❌ Failed to send account update email to ${user.email}:`,
          result.error
        );
        return false;
      }
    } catch (error) {
      console.error("Error sending account update email:", error);
      return false;
    }
  }

  /**
   * Send custom email with template
   */
  static async sendCustomEmail(
    to: string | string[],
    subject: string,
    html: string,
    text?: string
  ): Promise<boolean> {
    try {
      const result = await this.emailService.sendEmail({
        to,
        subject,
        html,
        text,
      });

      if (result.success) {
        console.log(
          `✅ Custom email sent to ${Array.isArray(to) ? to.join(", ") : to}`
        );
        return true;
      } else {
        console.error(`❌ Failed to send custom email:`, result.error);
        return false;
      }
    } catch (error) {
      console.error("Error sending custom email:", error);
      return false;
    }
  }

  /**
   * Check email service health
   */
  static async checkHealth(): Promise<boolean> {
    try {
      return await this.emailService.healthCheck();
    } catch (error) {
      console.error("Email service health check failed:", error);
      return false;
    }
  }

  /**
   * Get email service info
   */
  static getServiceInfo(): string {
    return this.emailService.getProviderInfo();
  }
}

// Convenience functions for direct usage
export const sendWelcomeEmail = (userId: string) =>
  EmailUtils.sendWelcomeEmail(userId);
export const sendPasswordResetEmail = (
  email: string,
  resetToken: string,
  expiresIn?: string
) => EmailUtils.sendPasswordResetEmail(email, resetToken, expiresIn);
export const sendBillingUpdateEmail = (
  userId: string,
  planName: string,
  amount: string,
  nextBillingDate: string
) =>
  EmailUtils.sendBillingUpdateEmail(userId, planName, amount, nextBillingDate);
export const sendUsageAlertEmail = (
  userId: string,
  currentUsage: number,
  limit: number,
  planName: string
) => EmailUtils.sendUsageAlertEmail(userId, currentUsage, limit, planName);
export const sendAccountUpdateEmail = (
  userId: string,
  updateType: "email" | "password" | "plan",
  timestamp: string
) => EmailUtils.sendAccountUpdateEmail(userId, updateType, timestamp);
export const sendCustomEmail = (
  to: string | string[],
  subject: string,
  html: string,
  text?: string
) => EmailUtils.sendCustomEmail(to, subject, html, text);
export const checkEmailHealth = () => EmailUtils.checkHealth();
export const getEmailServiceInfo = () => EmailUtils.getServiceInfo();
