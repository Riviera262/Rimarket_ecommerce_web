//Register user request body
export interface RegisterRequest {
  username: string
  email: string
  phone?: string
  password: string
  fullName?: string
  avatar?: string
  dateOfBirth?: string
}

//Login user request body
export interface LoginRequest {
  email: string
  password: string
}

//Verify email
export interface VerifyEmailRequest {
  token: string
}

//Forgot password request body
export interface ForgotPasswordRequest {
  email: string
}

//Reset password
export interface ResetPasswordRequest {
  token: string
  newPassword: string
}

//Resend verification email request
export interface ResendVerificationEmailRequest {
  email: string
}

//Get user by ID
export interface GetUserByIdRequest {
  id: number
}

//User response(All of the user's information except passwordHash)
export interface UserResponse {
  id: number
  username: string
  email: string
  phone: string | null
  role: string
  fullName: string | null
  avatar: string | null
  dateOfBirth: Date | null
  emailVerified: boolean
  createdAt: Date
}

//Standard API response format
export interface AuthResponse {
  success: boolean
  message: string
  user?: UserResponse
}
