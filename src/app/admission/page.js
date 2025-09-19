"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeCanvas } from "qrcode.react";
import { School2Icon } from 'lucide-react';

// --- Reusable Components for the New Design ---

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

// Reusable component for information cards (Primary/Elementary)
const InfoCard = ({ icon, title, children }) => (
  <motion.div variants={itemVariants} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">{title}</h3>
        <div className="text-gray-600 leading-relaxed space-y-3">{children}</div>
      </div>
    </div>
  </motion.div>
);

// Icons for InfoCards
const ChildIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const SchoolIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

// Reusable component for a single step in a procedure
const Step = ({ number, title, children }) => (
  <motion.div variants={itemVariants} className="relative pl-16 pb-12 last:pb-4">
    {/* Vertical line connecting steps */}
    <div className="absolute left-5 top-5 -bottom-5 w-px bg-red-200 last:hidden"></div>

    {/* Step Number Circle */}
    <div className="absolute left-0 top-0 flex items-center justify-center w-11 h-11 bg-red-600 text-white font-bold rounded-full ring-8 ring-white">
      {number}
    </div>

    {/* Step Content */}
    <div className="ml-4">
      <h4 className="text-xl font-semibold text-gray-900 mb-2 -mt-1">{title}</h4>
      <div className="text-gray-600 space-y-3 leading-relaxed">{children}</div>
    </div>
  </motion.div>
);

const UpiModal = ({ upiLink, registrationFee, onClose }) => (
  <motion.div
    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4  mt-12"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md text-center relative"
      initial={{ scale: 0.9, y: 20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      exit={{ scale: 0.9, y: 20, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors"
        aria-label="Close UPI modal"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <h3 className="text-2xl font-bold text-gray-800 mb-4">Pay via UPI</h3>

      <p className="text-gray-600 mb-6">Scan the QR code with your UPI app to pay the registration fee of <strong className="text-gray-800">₹{registrationFee}</strong>.</p>

      <div className="inline-block p-4 bg-gray-100 rounded-lg border border-gray-200">
        <QRCodeCanvas value={upiLink} size={200} bgColor="#f3f4f6" fgColor="#000000" level="M" includeMargin />
      </div>

      <div className="mt-8 p-4 bg-red-50 border-l-4 border-red-400 text-red-800 text-left rounded-r-lg">
        <p className="font-semibold">Important:</p>
        <p className="text-sm">After payment, please send a screenshot of the receipt to our email (vrithivr@gmail.com) or WhatsApp number (+9173583 88124) to complete your registration.</p>
      </div>
    </motion.div>
  </motion.div>
);

export default function AdmissionSteps() {
  const [showUpiModal, setShowUpiModal] = useState(false);
  // Fetch UPI details from environment variables
  const upiId = process.env.NEXT_PUBLIC_UPI_ID;
  const upiName = process.env.NEXT_PUBLIC_UPI_NAME || "Vrithi School";
  const registrationFee = process.env.NEXT_PUBLIC_REGISTRATION_FEE || "750";

  // Construct the UPI payment link
  const upiLink = upiId ? `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${registrationFee}.00&cu=INR&tn=Registration%20Fee` : null;

  return (
    <>
      <div className="bg-red-50/50 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <motion.div className="max-w-3xl mx-auto" initial="hidden" animate="visible" variants={containerVariants}>
          {/* --- Header --- */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Admission Process
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
              Follow our straightforward process to enroll your child at Vrithi.
            </p>
          </motion.div>

          {/* --- Program Requirements --- */}
          <motion.div className="space-y-8 mb-20" variants={containerVariants}>
            <InfoCard icon={<ChildIcon />} title="Primary Program Admission">
              <p>
                For admission to the Primary Program, children must have completed 2 ½ years on or before 31 May of that academic year.
              </p>
              <p>
                Younger children may be considered for the preparatory and settling environment depending on their readiness. Older children will also be considered based on their age and previous schooling.
              </p>
            </InfoCard>
            <InfoCard icon={<SchoolIcon />} title="Elementary Program Admission">
              <p>
                For the Elementary Program, the child must have completed 6 ½ years on or before 31 May of that academic year.
              </p>
            </InfoCard>
            <InfoCard icon={<School2Icon />} title="SAIL Program Admission">
              <p>
                For the SAIL Program, the child must have completed 10 ½ years on or before 31 May of that academic year.
              </p>
              <p>
                Older children will also be considered based on their age and previous schooling.
              </p>
            </InfoCard>
          </motion.div>

          {/* --- Admission Timeline --- */}
          <motion.div variants={containerVariants}>
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              How to Apply
            </h2>

            <Step number={1} title="Enquiry & Information">
              <p>Enquiries can be made by email, telephone, or directly in the school office.</p>
              <p>For children with special needs, please provide a recent assessment report with your enquiry to consider for admission.</p>
            </Step>

            <Step number={2} title="Application & Registration Fee">
              <p>Application forms along with fee details can be collected from the school office after payment of a non refundable registration fee of <strong>₹{registrationFee}</strong>.</p>
              <p>Application can also be requested via email after a payment of above mentioned amount using the option below.</p>
              <p>Upon successful payment, the application form along with fee details will be sent to you.</p>
              <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-start gap-4">
                {upiLink && (
                  <button onClick={() => setShowUpiModal(true)} className="w-full sm:w-auto bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300">
                    Pay via UPI QR Code
                  </button>
                )}
              </div>
            </Step>
            <Step number={3} title="Submit Application">
              <p>The filled in application along with the copies of the following has to be submitted in the school office/online to the school email id within 3 working days from the date of issue.</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Birth Certificate</li>
                <li>Academic Records (if applicable)</li>
                <li>Any assessment report (if applicable)</li>
                <li>Address proof of child / parent</li>
              </ul>
            </Step>

            <Step number={4} title="Interview & Evaluation">
              <p>On submission of the application form along with required documents, an admission interview will be scheduled. Both parents and child should attend the same. During the interview you will be given an environment tour.
                For children above 5 years a formal evaluation will be conducted.</p>
            </Step>
            <Step number={5} title="Admission Confirmation">
              <p>If admission is granted, an admission letter will be sent via email. To confirm the seat, the admission fee and Term 1 fee must be remitted within the stipulated time.</p>
            </Step>

            <Step number={6} title="Welcome Aboard!">
              <p>After the fee payment is confirmed, your child will be officially enrolled. Further details regarding uniforms and the school calendar will be shared well in advance of the school reopening.</p>
            </Step>
          </motion.div>
        </motion.div>
      </div>
      <AnimatePresence>
        {showUpiModal && upiLink && (
          <UpiModal
            upiLink={upiLink}
            registrationFee={registrationFee}
            onClose={() => setShowUpiModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
