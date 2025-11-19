import nodemailer from "nodemailer";

export async function sendQRCodeEmail({ to, indexNo, qrBuffer }) {

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail", 
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
      },
    });

    const mailOptions = {
      from: `"QR System" <${process.env.EMAIL_USER}>`,
      to:to,
      subject: `Your QR Code - Index No: ${indexNo}`,
      text: `Dear attendee,\n\nAttached is your QR code for index number ${indexNo}.\n\nBest regards,\nCSA, USJP`,
      attachments: [
        {
          filename: `QR_${indexNo}.jpeg`,
          content: qrBuffer,
          contentType: "image/jpeg",
        },
      ],
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
    return true;
  } catch (err) {
    console.error("Email sending failed:", err);
    return false;
  }
}
