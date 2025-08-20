// Export all email service components
export * from "./types";
export * from "./service";
export * from "./templates";
export * from "./utils";

// Re-export commonly used functions
export {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendBillingUpdateEmail,
  sendUsageAlertEmail,
  sendAccountUpdateEmail,
  sendCustomEmail,
  checkEmailHealth,
  getEmailServiceInfo,
} from "./utils";
