import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope, FaPhone, FaAddressCard } from 'react-icons/fa';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import "./login.css"

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.phone) {
            newErrors.phone = 'Phone number is required';
        } else if (!phoneRegex.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }
        if (!formData.address) newErrors.address = 'Address is required';
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!passwordRegex.test(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters with at least one letter and one number';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            alert('Registration successful!');
            navigate('/login');
        }
    };

    return (
        <>
            <div className="auth-container">
                <div className="auth-card">
                    <h2>Register</h2>
                    <form onSubmit={handleSubmit}>
                        <div className={`input-group ${errors.name ? 'error' : ''}`}>
                            <FaUser className="input-icon" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>

                        <div className={`input-group ${errors.email ? 'error' : ''}`}>
                            <FaEnvelope className="input-icon" />
                            <input
                                type="text"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className={`input-group ${errors.phone ? 'error' : ''}`}>
                            <FaPhone className="input-icon" />
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            {errors.phone && <span className="error-message">{errors.phone}</span>}
                        </div >

                        <div className={`input-group ${errors.address ? 'error' : ''}`}>
                            <FaAddressCard className="input-icon" />
                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleChange}
                            />
                            {errors.address && <span className="error-message">{errors.address}</span>}
                        </div >

                        <div className={`input-group ${errors.password ? 'error' : ''}`}>
                            <FaLock className="input-icon" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>

                        <div className={`input-group ${errors.confirmPassword ? 'error' : ''}`}>
                        <FaLock className="input-icon" />
                        <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password"
                            value={formData.confirmPassword} onChange={handleChange}/>
                        <span
                            className="toggle-password"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                        {errors.confirmPassword && (
                            <span className="error-message">{errors.confirmPassword}</span>
                        )}
                </div>

                <button type="submit" className="auth-button">
                    Register
                </button>

                <p className="auth-link">
                    Already have an account? <span onClick={() => navigate('/login')}>Login</span>
                </p>
            </form >
        </div >
            </div >

        </>
    );
}

export default Register;