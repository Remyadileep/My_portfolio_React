import './Contact.css';

function Contact() {
  return (
    <div className="page-container">
      <h2>CONTACT</h2>
      <div className="contact-flex">
        <div className="contact-details">
          <p><strong>Name:</strong> Remya Ramdas</p>
          <p><strong>Email:</strong> remyaramdas65@gmail.com</p>
          <p><strong>Phone:</strong> +123-456-7890</p>
          <p><strong>Location:</strong> Ernakulam</p>
        </div>
        <div className="map-container">
          <iframe
            title="Ernakulam Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31436.07396447913!2d76.2673046!3d9.9816356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514b6b7b2b%3A0x7e3b2e8c8e8e8e8e!2sErnakulam%2C%20Kerala!5e0!3m2!1sen!2sin!4v1716460000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: '10px', marginTop: '0' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact; 