import { emailTransporter } from './email.config.ts'

//Email sending option
interface SendEmailOptions {
  to: string
  subject: string
  text: string
  html: string
}

//Low lv email sender function
//Handle actual SMTP sending via nodemailer
//Option - Email detail(to, subject, text, html)
export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const mailOptions = {
    from: `"RiMarket" <${process.env.EMAIL_FROM || 'noreply@rimarket.com'}>`,
    to: options.to,
    subject: options.subject,
    text: options.text,
    html: options.html,
  }
  try {
    const info = await emailTransporter.sendMail(mailOptions)
    console.log(`Email sent to ${options.to} (MessageID: ${info.messageId})`)
  } catch (error) {
    console.log(`Failed to send email to ${options.to}: `, error)
    throw new Error('Failed to send email')
  }
}
