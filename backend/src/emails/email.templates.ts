/**
 * Email templates
 * All HTML and text content separated from logic
 */

/**
 * Email template structure
 */
interface EmailTemplate {
  subject: string
  text: string // Plain text version
  html: string // HTML version
}

/**
 * Email verification template
 * Sent when user registers
 *
 * @param username - User's username
 * @param verificationUrl - URL to verify email
 * @returns Complete email template
 */
export function getVerificationEmailTemplate(
  username: string,
  verificationUrl: string
): EmailTemplate {
  return {
    subject: 'Verify your RiMarket account',

    // Plain text version (for email clients that don't support HTML)
    text: `
Hello ${username},

Welcome to RiMarket! Please verify your email address by clicking the link below:

${verificationUrl}

This link will expire in 24 hours.

If you didn't create this account, please ignore this email.

---
RiMarket Team
    `.trim(),

    // HTML version (styled, looks better)
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Header -->
    <div style="background-color: #4CAF50; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 24px;">RiMarket</h1>
    </div>
    
    <!-- Content -->
    <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <h2 style="color: #333; margin-top: 0;">Hello ${username},</h2>
      <p style="color: #666; line-height: 1.6; font-size: 16px;">
        Welcome to RiMarket! Please verify your email address by clicking the button below:
      </p>
      
      <!-- Button -->
      <div style="text-align: center; margin: 30px 0;">
        <a href="${verificationUrl}" style="display: inline-block; padding: 14px 28px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 16px;">
          Verify Email Address
        </a>
      </div>
      
      <!-- Alternative link -->
      <p style="color: #999; font-size: 14px;">
        Or copy and paste this link in your browser:<br>
        <a href="${verificationUrl}" style="color: #4CAF50; word-break: break-all;">${verificationUrl}</a>
      </p>
      
      <!-- Footer -->
      <p style="color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
        This link will expire in 24 hours.<br>
        If you didn't create this account, please ignore this email.
      </p>
    </div>
  </div>
</body>
</html>
    `.trim(),
  }
}

/**
 * Password reset template
 * Sent when user requests password reset
 *
 * @param username - User's username
 * @param resetUrl - URL to reset password
 * @returns Complete email template
 */
export function getPasswordResetEmailTemplate(
  username: string,
  resetUrl: string
): EmailTemplate {
  return {
    subject: 'Reset your RiMarket password',

    text: `
Hello ${username},

We received a request to reset your password. Click the link below to reset it:

${resetUrl}

This link will expire in 1 hour.

If you didn't request this, please ignore this email. Your password will remain unchanged.

---
RiMarket Team
    `.trim(),

    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Header -->
    <div style="background-color: #2196F3; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 24px;">RiMarket</h1>
    </div>
    
    <!-- Content -->
    <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <h2 style="color: #333; margin-top: 0;">Password Reset Request</h2>
      <p style="color: #666; line-height: 1.6; font-size: 16px;">
        Hello ${username},
      </p>
      <p style="color: #666; line-height: 1.6; font-size: 16px;">
        We received a request to reset your password. Click the button below to reset it:
      </p>
      
      <!-- Button -->
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="display: inline-block; padding: 14px 28px; background-color: #2196F3; color: white; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 16px;">
          Reset Password
        </a>
      </div>
      
      <!-- Alternative link -->
      <p style="color: #999; font-size: 14px;">
        Or copy and paste this link in your browser:<br>
        <a href="${resetUrl}" style="color: #2196F3; word-break: break-all;">${resetUrl}</a>
      </p>
      
      <!-- Footer -->
      <p style="color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
        This link will expire in 1 hour.<br>
        If you didn't request this, please ignore this email. Your password will remain unchanged.
      </p>
    </div>
  </div>
</body>
</html>
    `.trim(),
  }
}

/**
 * Order confirmation template (for Phase 6 - Orders)
 * Sent when user places an order
 *
 * @param username - User's username
 * @param orderNumber - Order ID
 * @param orderTotal - Total price
 * @param orderUrl - URL to view order
 * @returns Complete email template
 */
export function getOrderConfirmationEmailTemplate(
  username: string,
  orderNumber: string,
  orderTotal: string,
  orderUrl: string
): EmailTemplate {
  return {
    subject: `Order Confirmation #${orderNumber}`,

    text: `
Hello ${username},

Thank you for your order! Your order #${orderNumber} has been confirmed.

Order Total: ${orderTotal}

You can view your order details here:
${orderUrl}

We'll send you another email when your order ships.

---
RiMarket Team
    `.trim(),

    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <!-- Header -->
    <div style="background-color: #4CAF50; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 24px;">RiMarket</h1>
    </div>
    
    <!-- Content -->
    <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <h2 style="color: #333; margin-top: 0;">Order Confirmed!</h2>
      <p style="color: #666; font-size: 16px;">Hello ${username},</p>
      <p style="color: #666; font-size: 16px;">Thank you for your order! Your order has been confirmed and is being processed.</p>
      
      <!-- Order Details Box -->
      <div style="background-color: #f9f9f9; padding: 20px; margin: 20px 0; border-radius: 4px; border-left: 4px solid #4CAF50;">
        <p style="margin: 0; color: #999; font-size: 14px;">Order Number</p>
        <p style="margin: 5px 0 15px 0; font-size: 20px; font-weight: bold; color: #333;">#${orderNumber}</p>
        
        <p style="margin: 0; color: #999; font-size: 14px;">Total</p>
        <p style="margin: 5px 0 0 0; font-size: 24px; font-weight: bold; color: #4CAF50;">${orderTotal}</p>
      </div>
      
      <!-- Button -->
      <div style="text-align: center; margin: 30px 0;">
        <a href="${orderUrl}" style="display: inline-block; padding: 14px 28px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 16px;">
          View Order Details
        </a>
      </div>
      
      <!-- Footer -->
      <p style="color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
        We'll send you another email when your order ships.<br>
        Thank you for shopping with RiMarket!
      </p>
    </div>
  </div>
</body>
</html>
    `.trim(),
  }
}
