import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.log(
      "Gmail services is not ready to send the email, PLease check email configuration",
    );
  } else {
    console.log("Gmail services is redy to send email");
  }
});

const sendEmail = async (to: string, subject: string, body: string) => {
  await transporter.sendMail({
    from: `"Reelio"<${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: body,
  });
};

export const sendVerificationEmail = async (to: string, token: string) => {
  const verificationURL = `${process.env.FRONTEND_URL}/verify-email/${token}`;
  console.log(process.env.FRONTEND_URL);

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f4f6; font-family:Inter, Arial, sans-serif;">
    
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
      <tr>
        <td align="center">
          
          <!-- Card Container -->
          <table width="100%" max-width="520" cellpadding="0" cellspacing="0"
            style="max-width:520px; background:#ffffff; border-radius:16px; padding:40px 32px; box-shadow:0 20px 40px rgba(0,0,0,0.06);">
            
            <!-- Logo / Brand -->
            <tr>
              <td align="center" style="padding-bottom:24px;">
                <h2 style="margin:0; font-size:22px; font-weight:700; color:#111827;">
                  Reelio
                </h2>
              </td>
            </tr>

            <!-- Heading -->
            <tr>
              <td align="center" style="padding-bottom:12px;">
                <h1 style="margin:0; font-size:24px; font-weight:600; color:#111827;">
                  Verify your email
                </h1>
              </td>
            </tr>

            <!-- Message -->
            <tr>
              <td align="center" style="padding-bottom:32px;">
                <p style="margin:0; font-size:15px; line-height:1.6; color:#6b7280;">
                  Thanks for signing up to <strong>Reelio</strong>.
                  Please confirm your email address to activate your account.
                </p>
              </td>
            </tr>

            <!-- CTA Button -->
            <tr>
              <td align="center">
                <a href="${verificationURL}"
                  style="
                    display:inline-block;
                    padding:14px 32px;
                    font-size:14px;
                    font-weight:600;
                    color:#ffffff;
                    background-color:#4f46e5;
                    border-radius:10px;
                    text-decoration:none;
                  ">
                  Verify Email
                </a>
              </td>
            </tr>

            <!-- Spacer -->
            <tr>
              <td style="padding-top:28px;">
                <p style="font-size:13px; color:#9ca3af; text-align:center; line-height:1.5;">
                  If you did not create an account, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding-top:24px; text-align:center;">
                <p style="font-size:12px; color:#d1d5db; margin:0;">
                  © ${new Date().getFullYear()} Reelio. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>

  </body>
  </html>
  `;

  await sendEmail(to, "Verify your email to access Reelio", html);
};

export const resetPasswordLinkToEmail = async (to: string, token: string) => {
  const resetURL = `${process.env.FRONTEND_URL}/reset-password/${token}`;

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  </head>
  <body style="margin:0; padding:0; background-color:#f3f4f6; font-family:Inter, Arial, sans-serif;">
    
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
      <tr>
        <td align="center">
          
          <!-- Card -->
          <table width="100%" style="max-width:520px; background:#ffffff; border-radius:16px; padding:40px 32px; box-shadow:0 20px 40px rgba(0,0,0,0.06);">
            
            <!-- Brand -->
            <tr>
              <td align="center" style="padding-bottom:24px;">
                <h2 style="margin:0; font-size:22px; font-weight:700; color:#111827;">
                  Reelio
                </h2>
              </td>
            </tr>

            <!-- Title -->
            <tr>
              <td align="center" style="padding-bottom:12px;">
                <h1 style="margin:0; font-size:24px; font-weight:600; color:#111827;">
                  Reset your password
                </h1>
              </td>
            </tr>

            <!-- Message -->
            <tr>
              <td align="center" style="padding-bottom:28px;">
                <p style="margin:0; font-size:15px; line-height:1.6; color:#6b7280;">
                  We received a request to reset your password. 
                  Click the button below to choose a new one.
                </p>
              </td>
            </tr>

            <!-- Button -->
            <tr>
              <td align="center">
                <a href="${resetURL}"
                  style="
                    display:inline-block;
                    padding:14px 32px;
                    font-size:14px;
                    font-weight:600;
                    color:#ffffff;
                    background-color:#dc2626;
                    border-radius:10px;
                    text-decoration:none;
                  ">
                  Reset Password
                </a>
              </td>
            </tr>

            <!-- Expiry Notice -->
            <tr>
              <td style="padding-top:24px;">
                <p style="font-size:13px; color:#9ca3af; text-align:center; line-height:1.5;">
                  This link will expire in 15 minutes for security reasons.
                </p>
              </td>
            </tr>

            <!-- Divider -->
            <tr>
              <td style="padding:24px 0 0 0;">
                <hr style="border:none; border-top:1px solid #e5e7eb;" />
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding-top:20px; text-align:center;">
                <p style="font-size:12px; color:#9ca3af; margin:0;">
                  If you didn’t request a password reset, you can safely ignore this email.
                </p>
                <p style="font-size:12px; color:#d1d5db; margin-top:8px;">
                  © ${new Date().getFullYear()} Reelio. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>

  </body>
  </html>
  `;

  await sendEmail(to, "Reset your Reelio password", html);
};
