import nodemailer from 'nodemailer'

export const emailTransporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smpt.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false, //true for port 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, //Your email address
    pass: process.env.EMAIL_PASS, //Gmail app password(Not the regular password)
  },
})

//Test email connection on start up
//Help debug email conclusion early
emailTransporter.verify((error) => {
  if (error) {
    console.log('Email service not configured: ', error.message)
    console.log(
      'Please check your .env, set EMAIL_USER adn EMAIL_PASS in .env file'
    )
    console.log('In GMAIL_USER, use app password not regular password')
  } else {
    console.log('Email service ready')
  }
})
