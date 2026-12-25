
// Configuration for the Email Transmission
// Note: This project uses a frontend-only approach for portfolio presentation.
// To make the "Send Transmission" button functionable, you need a backend service
// or an email API like EmailJS, Formspree, or a custom Node.js/Serverless function.

function handleContactForm(event) {
    event.preventDefault();

    // Get form data
    const formData = new FormData(event.target);
    const name = formData.get('name') || event.target[0].value;
    const email = formData.get('email') || event.target[1].value;
    const projectType = formData.get('project') || event.target[2].value;
    const message = formData.get('message') || event.target[3].value;

    // Structured Email Content
    const emailBody = `
    New Transmission Received:

    Name: ${name}
    Email: ${email}
    Project Type: ${projectType}

    Message:
    ${message}
    `;

    // Option 1: Using Formspree (Easiest for Static Sites)
    // Change your <form> tag to: <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">

    // Option 2: EmailJS (No backend required)
    // Requires including the EmailJS library in your <head>
    /*
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        from_name: name,
        from_email: email,
        project_type: projectType,
        message: message,
        to_email: "chaitanya.ac3143@gmail.com"
    }).then(() => {
        alert("Transmission Sent Successfully!");
    });
    */

    console.log("Transmission Data:", emailBody);
    alert("Transmission simulated. To enable real email delivery, connect a service like Formspree or EmailJS.");
}
