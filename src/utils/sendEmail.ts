import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
async function sendEmail(email: string, token: string) {
  await resend.emails.send({
    from: "RideLink <noreply@yourdomain.com>",
    to: email,
    subject: "You're invited to RideLink",
    html: `
          <h2>Welcome to RideLink</h2>
      
          <p>You have been invited to join the RideLink team.</p>
      
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/accept-invitation?token=${token}">
            Accept invitation
          </a>
        `,
  });
}
