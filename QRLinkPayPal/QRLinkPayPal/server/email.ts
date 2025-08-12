import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await sgMail.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendSupportEmail(name: string, email: string, message: string): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    console.error('ADMIN_EMAIL not configured');
    return false;
  }

  const htmlContent = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1976D2;">رسالة دعم جديدة من موقع QR Generator</h2>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>البريد الإلكتروني:</strong> ${email}</p>
        <p><strong>الرسالة:</strong></p>
        <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px;">${message}</p>
      </div>
      <p style="color: #666; font-size: 12px;">
        تم إرسال هذه الرسالة من نموذج الدعم في موقع QR Generator
      </p>
    </div>
  `;

  return await sendEmail({
    to: adminEmail,
    from: adminEmail, // Use admin email as sender for SendGrid
    subject: `رسالة دعم جديدة من ${name}`,
    text: `الاسم: ${name}\nالبريد: ${email}\nالرسالة: ${message}`,
    html: htmlContent
  });
}

export async function sendContactEmail(name: string, email: string, message: string): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    console.error('ADMIN_EMAIL not configured');
    return false;
  }

  const htmlContent = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1976D2;">رسالة تواصل جديدة من موقع QR Generator</h2>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>البريد الإلكتروني:</strong> ${email}</p>
        <p><strong>الرسالة:</strong></p>
        <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px;">${message}</p>
      </div>
      <p style="color: #666; font-size: 12px;">
        تم إرسال هذه الرسالة من نموذج التواصل في موقع QR Generator
      </p>
    </div>
  `;

  return await sendEmail({
    to: adminEmail,
    from: adminEmail, // Use admin email as sender for SendGrid
    subject: `رسالة تواصل جديدة من ${name}`,
    text: `الاسم: ${name}\nالبريد: ${email}\nالرسالة: ${message}`,
    html: htmlContent
  });
}