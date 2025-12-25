import { sendEmail } from './email.sender.ts'
import {
  getOrderConfirmationEmailTemplate,
  getPasswordResetEmailTemplate,
  getVerificationEmailTemplate,
} from './email.templates.ts'

/**
 * Send verification email to new user
 * @param email - User's email
 * @param username - User's username
 * @param token - Verification token
 */
export async function sendVerificationEmail(
  email: string,
  username: string,
  token: string
): Promise<void> {
  const verificationURL = `${
    process.env.FRONTEND_URL || 'http://localhost:4000'
  }/api/user/verifyEmail?token=${token}`

  //Get template content
  const template = getVerificationEmailTemplate(username, verificationURL)

  await sendEmail({
    to: email,
    subject: template.subject,
    text: template.text,
    html: template.html,
  })
}

/**
 * Send password reset email
 *
 * @param email - User's email
 * @param username - User's username
 * @param token - Reset token
 */
export async function sendPasswordResetEmail(
  email: string,
  username: string,
  token: string
): Promise<void> {
  //Build reset URL
  const resetURL = `${
    process.env.FRONTEND_URL || 'http://localhost:4000'
  }/api/user/reset-Password?token=${token}`

  const template = getPasswordResetEmailTemplate(username, resetURL)

  await sendEmail({
    to: email,
    subject: template.subject,
    text: template.text,
    html: template.html,
  })
}

/**
 * Send order confirmation email
 *
 * @param email - User's email
 * @param username - User's username
 * @param orderNumber - Order ID
 * @param orderTotal - Total price
 * @param orderURL - URL to view order details
 */
export async function sendOrderConfirmationEmail(
  email: string,
  username: string,
  orderNumber: string,
  orderTotal: string,
  orderURL: string
): Promise<void> {
  const template = getOrderConfirmationEmailTemplate(
    username,
    orderNumber,
    orderTotal,
    orderURL
  )

  await sendEmail({
    to: email,
    subject: template.subject,
    text: template.text,
    html: template.html,
  })
}
