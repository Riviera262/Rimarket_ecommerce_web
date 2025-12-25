import crypto from 'crypto'

//Generate cryptographically secure random token
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

//Get expiry time for email verification token (24 hours)
export function getVerificationTokenExpiry(): Date {
  const hours24 = 24 * 60 * 60 * 1000 //24 hours in milliseconds
  return new Date(Date.now() + hours24)
}

//Get expiry time for password reset token (1 hour)
//Better security
export function getResetTokenExpiry(): Date {
  const hour1 = 60 * 60 * 1000 //1 hour in milliseconds
  return new Date(Date.now() + hour1)
}
