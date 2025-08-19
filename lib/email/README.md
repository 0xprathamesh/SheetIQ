# Email Service for SheetIQ

A comprehensive email service that supports multiple providers and templates for various use cases.

## Features

- **Multiple Providers**: Support for Nodemailer (SMTP) and Resend
- **Beautiful Templates**: Professional HTML email templates with fallback text versions
- **Multiple Use Cases**: Welcome emails, password reset, billing updates, usage alerts, and more
- **Error Handling**: Robust error handling and logging
- **Health Checks**: Service health monitoring
- **Easy Integration**: Simple API for sending emails

## Email Templates

### 1. Welcome Email

- Sent to new users after registration
- Includes product features and getting started guide

### 2. Password Reset

- Secure password reset with expiring tokens
- Professional design with clear call-to-action

### 3. Billing Updates

- Subscription and payment notifications
- Plan details and billing information

### 4. Usage Alerts

- Notifications when approaching usage limits
- Upgrade prompts and plan recommendations

### 5. Account Updates

- Security notifications for account changes
- Audit trail for user actions

## Setup

### Environment Variables

Add these to your `.env` file:

```bash
# Email Service Configuration
EMAIL_PROVIDER="nodemailer"  # or "resend"

# For Nodemailer (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# For Resend
RESEND_API_KEY="your-resend-api-key"

# Email sender configuration
EMAIL_FROM="noreply@sheetiq.com"
NEXTAUTH_URL="http://localhost:3000"
```

### Provider Setup

#### Nodemailer (SMTP)

1. **Gmail**: Use App Passwords for 2FA accounts
2. **Outlook**: Use App Passwords
3. **Custom SMTP**: Configure your own mail server

#### Resend

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Set `EMAIL_PROVIDER="resend"`

## Usage

### Basic Email Sending

```typescript
import { sendCustomEmail } from "@/lib/email";

// Send custom email
await sendCustomEmail(
  "user@example.com",
  "Subject",
  "<h1>Hello World</h1>",
  "Hello World"
);
```

### Template Emails

```typescript
import {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendBillingUpdateEmail,
  sendUsageAlertEmail,
  sendAccountUpdateEmail,
} from "@/lib/email";

// Send welcome email
await sendWelcomeEmail(userId);

// Send password reset
await sendPasswordResetEmail(email, resetToken, "24 hours");

// Send billing update
await sendBillingUpdateEmail(userId, "Pro Plan", "$29.99", "2024-02-01");

// Send usage alert
await sendUsageAlertEmail(userId, 450, 500, "Professional");

// Send account update notification
await sendAccountUpdateEmail(userId, "password", new Date().toISOString());
```

### Service Health Check

```typescript
import { checkEmailHealth, getEmailServiceInfo } from "@/lib/email";

// Check if email service is healthy
const isHealthy = await checkEmailHealth();

// Get service information
const serviceInfo = getEmailServiceInfo();
```

## API Endpoints

### Forgot Password

- **POST** `/api/forgot-password`
- Sends password reset email
- Generates secure reset tokens
- 24-hour expiration

### Registration

- **POST** `/api/register`
- Automatically sends welcome email
- Non-blocking email sending

## Database Schema

The email service requires these fields in the User model:

```prisma
model User {
  // ... existing fields
  resetToken     String?
  resetTokenExpiry DateTime?
  // ... other fields
}
```

## Error Handling

The service includes comprehensive error handling:

- Connection failures
- Email sending failures
- Invalid configurations
- Rate limiting (provider-dependent)

## Monitoring

- Console logging for all operations
- Success/failure tracking
- Health check endpoints
- Service status information

## Security Features

- Secure token generation
- Token expiration
- Rate limiting ready
- No sensitive data in logs

## Future Enhancements

- Email queue system
- Retry mechanisms
- Analytics and tracking
- A/B testing support
- Template customization
- Multi-language support

## Troubleshooting

### Common Issues

1. **SMTP Connection Failed**

   - Check SMTP credentials
   - Verify port and security settings
   - Check firewall settings

2. **Resend API Errors**

   - Verify API key
   - Check domain verification
   - Review rate limits

3. **Email Not Received**
   - Check spam folder
   - Verify sender address
   - Check provider status

### Debug Mode

Enable debug logging by setting:

```bash
DEBUG_EMAIL=true
```

## Support

For issues or questions:

1. Check the logs for error details
2. Verify environment variables
3. Test with a simple email first
4. Check provider status pages
