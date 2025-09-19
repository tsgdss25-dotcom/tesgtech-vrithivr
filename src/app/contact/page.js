'use client';
import { useState } from 'react';

// --- Reusable Components for the New Design ---

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ContactInfoItem = ({ icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center">{icon}</div>
    <div>
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <div className="text-gray-600">{children}</div>
    </div>
  </div>
);

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // Track loading state
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset error message and set submission status to false
    setErrorMessage('');
    setIsSubmitted(false);
    setIsSubmitting(true); // Set loading state to true

    try {
      // Send data to your API endpoint
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message. Please try again later.');
      }

      // Set isSubmitted to true when the email is sent successfully
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' }); // Clear the form
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false); // Reset loading state
    }
  };

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Get in Touch</h1>
          <p className="mt-4 text-lg text-gray-500 max-w-3xl mx-auto">
            We&#39;d love to hear from you! Whether you have a question about our programs, admissions, or anything else, our team is ready to answer all your questions.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 md:gap-16">
          {/* Left Column: Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            {isSubmitted && (
              <div className="mb-6 p-4 text-center text-green-800 bg-green-100 rounded-lg">
                <p>Thank you for reaching out! We will get back to you soon.</p>
              </div>
            )}
            {errorMessage && (
              <div className="mb-6 p-4 text-center text-red-800 bg-red-100 rounded-lg">
                <p>{errorMessage}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="text-md font-semibold text-gray-700">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} id="name" className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition-shadow" required />
              </div>
              <div>
                <label htmlFor="email" className="text-md font-semibold text-gray-700">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} id="email" className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition-shadow" required />
              </div>
              <div>
                <label htmlFor="message" className="text-md font-semibold text-gray-700">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} id="message" rows="5" className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition-shadow" required />
              </div>
              <button type="submit" className="w-full py-3 px-6 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors duration-300 shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="flex justify-center items-center">
                    <svg className="w-5 h-5 mr-2 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Right Column: Info & Map */}
          <div className="mt-12 md:mt-0">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
            <div className="space-y-8">
              <ContactInfoItem icon={<EmailIcon />} title="Email Us">
                <a href="mailto:vrithi@vrithivr.com" className="hover:text-red-600 transition-colors">vrithi@vrithivr.com</a> / <a href="mailto:vrithivr@gmail.com" className="hover:text-red-600 transition-colors">vrithivr@gmail.com</a>
              </ContactInfoItem>
              <ContactInfoItem icon={<PhoneIcon />} title="Call Us">
                +91 (73583 88120) / (73583 88124)
              </ContactInfoItem>
              <ContactInfoItem icon={<LocationIcon />} title="Visit Us">
                No. 2/451, Kamalam Salai, Manikandan Nagar, <br />
                Nanmangalam, Chennai 600 117.
              </ContactInfoItem>
            </div>

            {/* Map */}
            <div className="mt-12">
              <div className="relative h-0 pb-[56.25%] rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  className="absolute top-0 left-0 w-full h-full border-0"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7776.9738749714925!2d80.2120963!3d12.9406631!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c4cf320e35b%3A0x6b84bf5d0fcb9dac!2sVrithi%20Montessori%20School!5e0!3m2!1sen!2spt!4v1567768258508!5m2!1sen!2spt"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
