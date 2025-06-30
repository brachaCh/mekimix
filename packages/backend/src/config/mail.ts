import dotenv from 'dotenv';
dotenv.config();

console.log('SMTP Host:', process.env.REACT_APP_SMTP_HOST);
console.log('SMTP Port:', process.env.REACT_APP_SMTP_PORT);
console.log('SMTP User:', process.env.REACT_APP_SMTP_USER);
console.log('SMTP Pass:', process.env.REACT_APP_SMTP_PASS ? '****' : '(empty)');


// dotenv.config({ path: path.resolve(__dirname, '../.env') }); // או לפי הנתיב שלך

console.log('[env test] SMTP HOST:', process.env.REACT_APP_SMTP_HOST);


interface EmailConfig {
    service: 'smtp' | 'sendgrid';
  smtp?: {
    host: string;
    port: number;
    user: string;
    pass: string;
  };
  sendgridApiKey?: string;
}

const emailConfig: EmailConfig = {
 service: process.env.REACT_APP_EMAIL_SERVICE === 'sendgrid' ? 'sendgrid' : 'smtp',
 smtp:{
    host: process.env.REACT_APP_SMTP_HOST || '',
    port: Number(process.env.REACT_APP_SMTP_PORT) || 587,
    user: process.env.REACT_APP_SMTP_USER || '',
    pass: process.env.REACT_APP_SMTP_PASS || '',
 },
    sendgridApiKey: process.env.REACT_APP_SENDGRID_API_KEY ,
}

export default emailConfig;
