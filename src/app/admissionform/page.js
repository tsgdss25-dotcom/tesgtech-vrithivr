'use client';
import { useState } from 'react';

const AdmissionForm = () => {
    const [formData, setFormData] = useState({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        address: '',
        academicYear: '',
        grade: '',
        dateOfBirth: '',
        gender: '',
        previousSchool: '',
        additionalInfo: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reset error message and submission status
        setErrorMessage('');
        setIsSubmitted(false);

        try {
            // Send data to your API endpoint
            const response = await fetch('/api/admission', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Failed to submit form. Please try again later.');
            }

            // Set submission status to true when the form is successfully submitted
            setIsSubmitted(true);
            setFormData({
                studentName: '',
                parentName: '',
                email: '',
                phone: '',
                address: '',
                academicYear: '',
                grade: '',
                dateOfBirth: '',
                gender: '',
                previousSchool: '',
                additionalInfo: ''
            }); // Clear the form after submission
        } catch (error) {
            setErrorMessage(error.message);
        }
    };

    return (
        <div>
            <div className="bg-gray-100 py-12">

                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-semibold text-[#8B4513]">School Admission Form</h1> {/* Light brown color */}
                    <p className="text-xl text-gray-700 mt-4">Please fill out the form to apply for admission.</p>
                </div>

                {/* Admission Form */}
                <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg mb-16">
                    <h2 className="text-3xl font-semibold text-[#8B4513] text-center mb-8">Admission Details</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex space-x-4">
                            {/* Student Name */}
                            <div className="flex-1">
                                <label htmlFor="studentName" className="text-lg text-[#8B4513] font-semibold">Student Name</label>
                                <input
                                    type="text"
                                    name="studentName"
                                    value={formData.studentName}
                                    onChange={handleChange}
                                    id="studentName"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>

                            {/* Parent Name */}
                            <div className="flex-1">
                                <label htmlFor="parentName" className="text-lg text-[#8B4513] font-semibold">Parent/Guardian Name</label>
                                <input
                                    type="text"
                                    name="parentName"
                                    value={formData.parentName}
                                    onChange={handleChange}
                                    id="parentName"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email and Phone */}
                        <div className="flex space-x-4">
                            {/* Email */}
                            <div className="flex-1">
                                <label htmlFor="email" className="text-lg text-[#8B4513] font-semibold">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    id="email"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>

                            {/* Phone */}
                            <div className="flex-1">
                                <label htmlFor="phone" className="text-lg text-[#8B4513] font-semibold">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    id="phone"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Address and Academic Year */}
                        <div className="flex space-x-4">
                            {/* Address */}
                            <div className="flex-1">
                                <label htmlFor="address" className="text-lg text-[#8B4513] font-semibold">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    id="address"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>

                            {/* Academic Year */}
                            <div className="flex-1">
                                <label htmlFor="academicYear" className="text-lg text-[#8B4513] font-semibold">Academic Year</label>
                                <input
                                    type="text"
                                    name="academicYear"
                                    value={formData.academicYear}
                                    onChange={handleChange}
                                    id="academicYear"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Grade and Date of Birth */}
                        <div className="flex space-x-4">
                            {/* Grade */}
                            <div className="flex-1">
                                <label htmlFor="grade" className="text-lg text-[#8B4513] font-semibold">Grade</label>
                                <input
                                    type="text"
                                    name="grade"
                                    value={formData.grade}
                                    onChange={handleChange}
                                    id="grade"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>

                            {/* Date of Birth */}
                            <div className="flex-1">
                                <label htmlFor="dateOfBirth" className="text-lg text-[#8B4513] font-semibold">Date of Birth</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    id="dateOfBirth"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Gender and Previous School */}
                        <div className="flex space-x-4">
                            {/* Gender */}
                            <div className="flex-1">
                                <label htmlFor="gender" className="text-lg text-[#8B4513] font-semibold">Gender</label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    id="gender"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Previous School */}
                            <div className="flex-1">
                                <label htmlFor="previousSchool" className="text-lg text-[#8B4513] font-semibold">Previous School</label>
                                <input
                                    type="text"
                                    name="previousSchool"
                                    value={formData.previousSchool}
                                    onChange={handleChange}
                                    id="previousSchool"
                                    className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                                    required
                                />
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div>
                            <label htmlFor="additionalInfo" className="text-lg text-[#8B4513] font-semibold">Additional Information</label>
                            <textarea
                                name="additionalInfo"
                                value={formData.additionalInfo}
                                onChange={handleChange}
                                id="additionalInfo"
                                rows="4"
                                className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B4513] outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 px-6 bg-[#8B4513] text-white rounded-lg hover:bg-[#6B2E1F] transition-all duration-300"
                        >
                            Submit Admission
                        </button>
                    </form>

                    {/* Form Submission Confirmation */}
                    {isSubmitted && (
                        <div className="mt-6 text-center text-green-600">
                            <p>Thank you for applying! Your admission details have been received.</p>
                        </div>
                    )}

                    {/* Error Handling */}
                    {errorMessage && (
                        <div className="mt-6 text-center text-red-600">
                            <p>{errorMessage}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdmissionForm;
