import {
  PasswordResetTemplate,
  WelcomeTemplate,
  BillingUpdateTemplate,
  UsageAlertTemplate,
  AccountUpdateTemplate,
} from "./types";

// Shared layout and styling for all emails
const BRAND = {
  name: "SheetIQ",
  primary: "#0ea5e9", // sky-500
  primaryDark: "#0284c7", // sky-600
  text: "#0f172a", // slate-900
  muted: "#475569", // slate-600
  border: "#e2e8f0", // slate-200
  bg: "#f8fafc", // slate-50
};

function renderLayout({
  title,
  preheader,
  contentHTML,
}: {
  title: string;
  preheader?: string;
  contentHTML: string;
}): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${title}</title>
    <style>
      body { margin:0; padding:0; background:${
        BRAND.bg
      }; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color:${
    BRAND.text
  }; }
      .preheader { display:none !important; visibility:hidden; opacity:0; color:transparent; height:0; width:0; overflow:hidden; }
      .container { max-width:640px; margin:0 auto; padding:24px; }
      .card { background:#ffffff; border:1px solid ${
        BRAND.border
      }; border-radius:12px; overflow:hidden; }
      .header { background:${BRAND.primary}; color:#ffffff; padding:20px 24px; }
      .brand { font-weight:700; font-size:18px; letter-spacing:0.3px; }
      .title { margin:0; font-size:18px; font-weight:600; }
      .content { padding:24px; }
      .text { color:${
        BRAND.muted
      }; font-size:14px; line-height:1.7; margin:0 0 16px; }
      .btn { display:inline-block; background:${
        BRAND.primary
      }; color:#ffffff !important; text-decoration:none; padding:12px 20px; border-radius:8px; font-weight:600; }
      .btn:hover { background:${BRAND.primaryDark}; }
      .meta { margin-top:24px; padding-top:16px; border-top:1px solid ${
        BRAND.border
      }; color:${BRAND.muted}; font-size:12px; }
      .footer { text-align:center; color:${
        BRAND.muted
      }; font-size:12px; margin-top:16px; }
      .pill { display:inline-block; font-size:12px; color:${
        BRAND.primary
      }; background:rgba(14,165,233,0.08); border:1px solid rgba(14,165,233,0.2); padding:2px 8px; border-radius:999px; font-weight:600; }
      .spacer8 { height:8px; }
      .spacer16 { height:16px; }
    </style>
  </head>
  <body>
    ${preheader ? `<div class="preheader">${preheader}</div>` : ""}
    <div class="container">
      <div class="card">
        <div class="header">
          <div class="brand">${BRAND.name}</div>
        </div>
        <div class="content">
          ${contentHTML}
          <div class="meta">If you didn&#39;t request this or need help, please reply to this email.</div>
        </div>
      </div>
      <div class="footer">© ${new Date().getFullYear()} ${
    BRAND.name
  }. All rights reserved.</div>
    </div>
  </body>
  </html>
  `;
}

export const emailTemplates = {
  passwordReset: (
    data: PasswordResetTemplate
  ): { subject: string; html: string; text: string } => {
    const subject = "Reset Your Password";
    const html = renderLayout({
      title: subject,
      preheader: `Reset link expires in ${data.expiresIn}`,
      contentHTML: `
        <h1 class="title">Reset your password</h1>
        <p class="text">Hi ${data.userName},</p>
        <p class="text">We received a request to reset your password. Click the button below to choose a new password.</p>
        <div class="spacer8"></div>
        <a class="btn" href="${data.resetUrl}">Reset Password</a>
        <div class="spacer16"></div>
        <p class="text"><span class="pill">Expires in ${data.expiresIn}</span></p>
        <p class="text">If the button doesn&#39;t work, copy and paste this link:</p>
        <p class="text" style="word-break: break-all; color:${BRAND.primary}">${data.resetUrl}</p>
      `,
    });

    const text = `Reset your password\n\nHi ${data.userName},\n\nUse the link to reset your password (expires in ${data.expiresIn}):\n${data.resetUrl}`;

    return { subject: `${subject} - ${BRAND.name}`, html, text };
  },

  welcome: (
    data: WelcomeTemplate
  ): { subject: string; html: string; text: string } => {
    const subject = "Welcome to SheetIQ";
    const html = renderLayout({
      title: subject,
      preheader: "Your account has been created successfully",
      contentHTML: `
        <h1 class="title">Welcome aboard, ${data.userName}!</h1>
        <p class="text">We&#39;re excited to have you. Convert your bank statements to clean Excel in seconds.</p>
        <ul class="text" style="padding-left:18px; margin:0 0 16px;">
          <li>Accurate extraction built for statements</li>
          <li>Privacy‑first, bank‑grade security</li>
          <li>Fast conversions to XLSX/CSV</li>
        </ul>
        <a class="btn" href="${data.loginUrl}">Get Started</a>
      `,
    });

    const text = `Welcome to SheetIQ\n\nGet started: ${data.loginUrl}`;
    return { subject: `${subject} - ${BRAND.name}`, html, text };
  },

  billingUpdate: (
    data: BillingUpdateTemplate
  ): { subject: string; html: string; text: string } => {
    const subject = "Billing Update";
    const html = renderLayout({
      title: subject,
      preheader: `${data.planName} • Next billing: ${data.nextBillingDate}`,
      contentHTML: `
        <h1 class="title">Your billing details</h1>
        <p class="text"><strong>Plan:</strong> ${data.planName}</p>
        <p class="text"><strong>Amount:</strong> ${data.amount}</p>
        <p class="text"><strong>Next billing date:</strong> ${data.nextBillingDate}</p>
        <div class="spacer8"></div>
        <a class="btn" href="${data.billingUrl}">View Billing</a>
      `,
    });

    const text = `Billing Update\nPlan: ${data.planName}\nAmount: ${data.amount}\nNext: ${data.nextBillingDate}\nManage: ${data.billingUrl}`;
    return { subject: `${subject} - ${BRAND.name}`, html, text };
  },

  usageAlert: (
    data: UsageAlertTemplate
  ): { subject: string; html: string; text: string } => {
    const subject = "Usage Alert";
    const percent = Math.min(
      100,
      Math.round((data.currentUsage / data.limit) * 100)
    );
    const html = renderLayout({
      title: subject,
      preheader: `${percent}% of ${data.planName} limit used`,
      contentHTML: `
        <h1 class="title">You&#39;re at ${percent}% of your limit</h1>
        <p class="text">Used: ${data.currentUsage} • Limit: ${
        data.limit
      } • Remaining: ${data.limit - data.currentUsage}</p>
        <div style="background:#e2e8f0; border-radius:8px; overflow:hidden; height:10px; margin:8px 0 16px;">
          <div style="width:${percent}%; height:10px; background:${
        BRAND.primary
      };"></div>
        </div>
        <a class="btn" href="${data.upgradeUrl}">Explore Plans</a>
      `,
    });

    const text = `Usage Alert\n${percent}% used on ${data.planName}\nUsed: ${data.currentUsage} of ${data.limit}\nUpgrade: ${data.upgradeUrl}`;
    return { subject: `${subject} - ${BRAND.name}`, html, text };
  },

  accountUpdate: (
    data: AccountUpdateTemplate
  ): { subject: string; html: string; text: string } => {
    const subject = "Account Update";
    const html = renderLayout({
      title: subject,
      preheader: `${data.updateType} updated`,
      contentHTML: `
        <h1 class="title">Account change confirmed</h1>
        <p class="text"><strong>Update:</strong> ${data.updateType}</p>
        <p class="text"><strong>Time:</strong> ${data.timestamp}</p>
      `,
    });

    const text = `Account Update\nType: ${data.updateType}\nTime: ${data.timestamp}`;
    return { subject: `${subject} - ${BRAND.name}`, html, text };
  },
};
