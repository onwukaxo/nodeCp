let nodemailer = require ('nodemailer');
import dotenv from 'dotenv';

dotenv.config();

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'onwuka.xo@gmail.com',
    pass: process.env.EMAIL_PASSWORD,
  }
});

let mailOptions = {
  from: 'onwuka.xo@gmail.com',
  to: 'Okekedavid1333@gmail.com',
  subject: 'Sending Email using Node.js',
  text: `Good morning boss.

Thank you for your support in the opening of RATIONS, it means the world to me. 
I don’t take it for granted.

God bless you.

You can reach us anytime on any platform to make your requests and orders.
Call or WhatsApp: +2349122058888
on social media @rations.food
website: https://www.rationsfood.com/menu 
Email: rations.ng@gmail.com`
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});