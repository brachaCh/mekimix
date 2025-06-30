import nodemailer from 'nodemailer';
import emailConfig from '../config/mail';

const transporter= nodemailer.createTransport({
host: emailConfig.smtp?.host ?? '',
port: emailConfig.smtp?.port ?? 0,
secure: (emailConfig.smtp?.port ?? 0) === 465, 
auth: {
user: emailConfig.smtp?.user ?? '',
pass: emailConfig.smtp?.pass ?? '',
},
});

export async function sendEmail(to:string,subject:string,text:string){
    const info=await transporter.sendMail({
        from:emailConfig.smtp?.user ?? '',
        to,
        subject,
        text,
    })
    console.log('Email sent:', info.messageId);
}