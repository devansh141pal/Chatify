const { resendClient, sender } = require("../services/resend.service.js");
const { createWelcomeEmailTemplate } = require('../emails/emailTemplate.js')

const sendWelcomeEmail = async (email, name, clientURL) => {

    const { data, error } = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject: "Welcome to Chatify",
        html: createWelcomeEmailTemplate(name, clientURL)
    });

    if (error) {
        console.log("Error sending welcome email", error);
        throw new Error("Failed to send welcome email");
    }

    console.log("Welcome email sent successfully", data);
};

module.exports = { sendWelcomeEmail };