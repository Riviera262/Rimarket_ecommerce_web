import { Router } from 'express'
import { UserController } from './user.controller.ts'

const router = Router()
const userController = new UserController()

router.post('/register', (req, res) => userController.register(req, res))
router.get('/verifyEmail', (req, res) => userController.verifyEmail(req, res))
router.post('/login', (req, res) => userController.login(req, res))
router.post('/logout', (req, res) => userController.logout(req, res))
router.get('/me', (req, res) => userController.me(req, res))
router.post('/forgot-password', (req, res) =>
  userController.forgotPassword(req, res)
)
router.post('/reset-password', (req, res) =>
  userController.resetPassword(req, res)
)
router.post('/resend-verification', (req, res) =>
  userController.resendVerificationEmail(req, res)
)
router.get('/', (req, res) => userController.getAllUsers(req, res))
export default router
