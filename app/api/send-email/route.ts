import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// إعداد البريد الإلكتروني
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(req: NextRequest) {
  try {
    const { to, subject, content, adminEmail } = await req.json();

    // التحقق من Admin
    if (adminEmail !== 'xbotrix@gmail.com') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 401 }
      );
    }

    // إنشاء محتوى البريد
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; direction: rtl; padding: 20px;">
        <h2 style="color: #06b6d4;">محتوى تسويقي من BotRix</h2>
        <div style="background-color: #f0f0f0; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <pre style="white-space: pre-wrap; word-wrap: break-word; color: #333;">
${content}
          </pre>
        </div>
        <p style="color: #666; margin-top: 20px;">
          تم الإرسال من <strong>BotRix Admin Panel</strong><br>
          <small>${new Date().toLocaleString('ar-SA')}</small>
        </p>
      </div>
    `;

    // إرسال البريد
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'تم الإرسال بنجاح!',
    });
  } catch (error: any) {
    console.error('Email Error:', error);
    return NextResponse.json(
      { error: error.message || 'خطأ في إرسال البريد' },
      { status: 500 }
    );
  }
}
