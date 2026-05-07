import sgMail from '@sendgrid/mail'

export const sendEmail = async (to, subject, html) => {
    sgMail.setApiKey(process.env.SEND_GRID_API);
    const fromEmail = process.env.FROM_EMAIL;

    const msg = {
        to,
        from: `ProjectHub <${fromEmail}`,
        subject,
        html,
    }

    try {
        await sgMail.send(msg);
        console.log('Email sent successfully');

        return true;

    } catch(error) {
        console.log('Error sending email:', error);

        return false;
    }
}