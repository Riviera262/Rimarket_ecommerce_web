import { prisma } from '../../config/prisma.ts'
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
} from '../../emails/email.service.ts'
import { hashPassword, comparePassword } from '../../utils/password.ts'
import {
  generateVerificationToken,
  getResetTokenExpiry,
  getVerificationTokenExpiry,
} from '../../utils/token.ts'
import {
  RegisterRequest,
  VerifyEmailRequest,
  LoginRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ResendVerificationEmailRequest,
  GetUserByIdRequest,
  UserResponse,
} from './user.types.ts'

/**
 * User services
 * Contain all business logic for user operator
 */
export class UserService {
  /**
   * Register new user
   */
  async register(data: RegisterRequest): Promise<UserResponse> {
    //Check username exist
    const existingUsername = await prisma.user.findUnique({
      where: { username: data.username },
    })
    if (existingUsername) {
      throw new Error('Username already taken')
    }

    //Check email exist
    const existingEmail = await prisma.user.findUnique({
      where: { email: data.email },
    })
    if (existingEmail) {
      throw new Error('Email already registered')
    }

    //Generate verification token
    const verificationToken = generateVerificationToken()
    const verificationTokenExpiry = getVerificationTokenExpiry()

    //Hash password before saving to DB
    const passwordHash = await hashPassword(data.password)

    //Create User
    const user = await prisma.user.create({
      data: {
        username: data.username,
        email: data.email,
        passwordHash,
        fullName: data.fullName,
        phone: data.phone,
        avatar: data.avatar,
        role: 'customer',
        emailVerified: false, //must verification email first then user can login later
        verificationToken,
        verificationTokenExpiry,
      },
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        phone: true,
        avatar: true,
        role: true,
        dateOfBirth: true,
        emailVerified: true,
        createdAt: true,
      },
    })

    //Create cart for user
    await prisma.cart.create({
      data: { userId: user.id },
    })

    //Send email Verification for user
    try {
      await sendVerificationEmail(user.email, user.username, verificationToken)
    } catch (error) {
      console.log('Failed to send verification ', error)
    }

    return user
  }

  /**
   * Verify user email with token
   */
  async VerifyEmail(data: VerifyEmailRequest): Promise<UserResponse> {
    const user = await prisma.user.findUnique({
      where: { verificationToken: data.token },
    })

    if (!user) {
      throw new Error('invalid or expired verification token')
    }

    //Check token not expired
    if (
      user.verificationTokenExpiry &&
      user.verificationTokenExpiry < new Date()
    ) {
      throw new Error('Verification token expired. Please request a new one')
    }

    //mark email as verified
    const updateUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        verificationToken: null, //clear token
        verificationTokenExpiry: null,
      },
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        phone: true,
        role: true,
        avatar: true,
        dateOfBirth: true,
        emailVerified: true,
        createdAt: true,
      },
    })
    return updateUser
  }

  /**
   * Login user
   */
  async login(data: LoginRequest): Promise<UserResponse> {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    })

    if (!user) {
      //Generic error - Do not reveal even if email exists
      throw new Error('Invalid email or password')
    }

    //Check email verified
    if (!user.emailVerified) {
      throw new Error(
        'Please verify your email before logging in. Check your inbox for verification link'
      )
    }

    //Check user password
    const isValidPassword = await comparePassword(
      data.password,
      user.passwordHash
    )

    //Generic error - If email exists but password input wrong will not reveal email exists
    if (!isValidPassword) {
      throw new Error('Invalid email or password ')
    }

    //return user data
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      fullName: user.fullName,
      phone: user.phone,
      avatar: user.avatar,
      role: user.role,
      dateOfBirth: user.dateOfBirth,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
    }
  }

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordRequest): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    })

    //Do not reveal even if email exists
    if (!user) {
      return
    }

    //Generate reset token
    const resetToken = generateVerificationToken()
    const resetTokenExpiry = getResetTokenExpiry()

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    })

    //send reset email
    try {
      await sendPasswordResetEmail(user.email, user.username, resetToken)
    } catch (error) {
      console.log('Failed to send password reset email: ', error)
      throw new Error('Failed to send password reset email')
    }
  }

  /**
   * Reset password with token
   */
  async resetPassword(data: ResetPasswordRequest): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { resetToken: data.token },
    })

    if (!user) {
      throw new Error('Invalid or expired token')
    }

    //Check token not expired
    if (user.resetTokenExpiry && user.resetTokenExpiry < new Date()) {
      throw new Error('Reset token expired. Please request a new one')
    }

    //Hash new password
    const passwordHash = await hashPassword(data.newPassword)

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        resetToken: null,
        resetTokenExpiry: null,
      },
    })
  }

  /**
   * Resend verification email
   */
  async resendVerificationEmail(
    data: ResendVerificationEmailRequest
  ): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    })

    if (!user) {
      throw new Error('User not found')
    }

    if (user.emailVerified) {
      throw new Error('User already registered')
    }

    //Generate new token
    const verificationToken = generateVerificationToken()
    const verificationTokenExpiry = getVerificationTokenExpiry()

    await prisma.user.update({
      where: { id: user.id },
      data: {
        verificationToken,
        verificationTokenExpiry,
      },
    })

    //Send email
    await sendVerificationEmail(user.email, user.username, verificationToken)
  }

  //Get user id (for session)
  async getUserById(data: GetUserByIdRequest): Promise<UserResponse | null> {
    const user = await prisma.user.findUnique({
      where: { id: data.id },
      select: {
        id: true,
        email: true,
        username: true,
        fullName: true,
        phone: true,
        avatar: true,
        dateOfBirth: true,
        role: true,
        emailVerified: true,
        createdAt: true,
      },
    })
    return user
  }

  async getAllUsers(
    page = 1,
    limit = 10
  ): Promise<{ users: UserResponse[]; total: number }> {
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          username: true,
          email: true,
          phone: true,
          role: true,
          fullName: true,
          avatar: true,
          dateOfBirth: true,
          emailVerified: true,
          createdAt: true,
        },
      }),
      prisma.user.count(),
    ])

    return { users, total }
  }
}
