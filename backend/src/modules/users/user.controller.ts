import { Request, Response } from 'express'
import { UserService } from './user.service.ts'

const userService = new UserService()

/**
 * User controller
 * Handle HTTP request/response for user operations
 */
export class UserController {
  /**
   * POST /api/user/register
   * Register new account
   */
  async register(req: Request, res: Response) {
    try {
      const user = await userService.register(req.body)

      res.status(201).json({
        success: true,
        message:
          'Registration success! Please check your email to verify your account',
        user,
      })
    } catch (error: any) {
      res.status(400).json({
        success: false,
        massage: error.message,
      })
    }
  }

  /**
   * GET /api/user/verify?Token=...
   * Verify email address
   */
  async verifyEmail(req: Request, res: Response) {
    try {
      const { token } = req.query

      if (!token || typeof token !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Verification token is required',
        })
      }

      const user = await userService.VerifyEmail({ token })

      res.status(200).json({
        success: true,
        message:
          'Email verified successfully! You now can logging to your account',
        user,
      })
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

  /**
   * POST /api/user/login
   * Login to existing account
   */
  async login(req: Request, res: Response) {
    try {
      const user = await userService.login(req.body)

      //Create session on successful login
      //Service already checks email verified
      req.session.userId = user.id
      req.session.role = user.role

      res.status(200).json({
        success: true,
        message: 'Login successfully',
        user,
      })
    } catch (error: any) {
      res.status(401).json({
        success: false,
        message: error.message,
      })
    }
  }

  /**
   * POST /api/user/logout
   * Log out current user
   */
  logout(req: Request, res: Response) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Logout failed',
        })
      }

      res.status(200).json({
        success: true,
        message: 'Logout successfully',
      })
    })
  }

  /**
   * GET /api/user/me
   * Get current logged-in user info
   */
  async me(req: Request, res: Response) {
    try {
      //Check if session exists
      if (!req.session.userId) {
        return res.status(401).json({
          success: false,
          message: 'Not authenticated',
        })
      }

      const user = await userService.getUserById({ id: req.session.userId })

      if (!user) {
        return res.status(404).json({
          success: false,
          mesage: 'User not found',
        })
      }

      //Check email verified
      if (!user?.emailVerified) {
        return res.status(403).json({
          success: false,
          message: 'Please verify your email before accessing this resource',
        })
      }

      res.status(200).json({
        success: true,
        message: 'Here your profile information: ',
        user,
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

  /**
   * POST /api/user/forgot-password
   * Request password reset email
   */
  async forgotPassword(req: Request, res: Response) {
    try {
      await userService.forgotPassword(req.body)

      res.status(200).json({
        success: true,
        message: 'A password reset link has been sent',
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

  /**
   * POST /api/user/reset-password
   */
  async resetPassword(req: Request, res: Response) {
    try {
      await userService.resetPassword(req.body)

      res.status(200).json({
        success: true,
        message:
          'Password reset successfully. Now you can login with new password',
      })
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

  /**
   * POST /api/user/resend-verification
   * Resend verification email
   */
  async resendVerificationEmail(req: Request, res: Response) {
    try {
      const { email } = req.body

      if (!email) {
        res.status(404).json({
          success: false,
          message: 'Email not required',
        })
      }

      await userService.resendVerificationEmail(email)

      res.status(200).json({
        success: true,
        message: 'Verification email have sent. Please check your inbox',
      })
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

  async getAllUsers(req: Request, res: Response) {
    try {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.limit) || 10

      const { users, total } = await userService.getAllUsers(page, limit)

      res.status(200).json({
        success: true,
        message: 'Get all users successfully',
        users,
        pagination: {
          page,
          limit,
          total,
        },
      })
    } catch (error) {
      console.error('Get all users error:', error)
      res.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }
}
