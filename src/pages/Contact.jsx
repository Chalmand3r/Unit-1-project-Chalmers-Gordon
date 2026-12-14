import "../css/contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact</h1>
      <p>Have any questions for us regarding insurance coverage? Please feel free to reach us below.</p>
      <h2>Contact Information</h2>
      <ul className="contact-list">
        <li className="contact-address"><strong>Address:</strong> 123 Main Street, St.Louis, MO 63101</li>
        <li className="contact-phone"><strong>Phone:</strong> (314) 123-5555</li>
        <li className="contact-email"><strong>Email:</strong> support@insurancebuddy.com</li>
        <li className="contact-hours"><strong>Hours of Operation:</strong> 24/7 Customer Support</li>
      </ul>
    </div>
  );
}

export default Contact;