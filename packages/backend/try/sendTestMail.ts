import dotenv from 'dotenv';
dotenv.config();
import { sendEmail } from '../src/services/emailService';

(async () => {
  try {
    await sendEmail(
      'yaelinathan@gmail.com',             // הנמען
      'בדיקת מערכת שליחת מיילים 📩',      // נושא
      'היי יעלי, זהו מייל בדיקה ממיילטרפ!' // גוף המייל
    );
    console.log('✅ מייל נשלח בהצלחה');
  } catch (err) {
    console.error('❌ שגיאה בשליחת המייל:', err);
  }
})();
