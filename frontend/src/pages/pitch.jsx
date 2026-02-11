import React, { useState, useEffect } from 'react';
import { generatePitch, getPitchHistory } from '../services/pitchService';
import './pitch.css';

const PitchPage = () => {
    // Form state
    const [formData, setFormData] = useState({
        productName: '',
        productDescription: '',
        customerPersona: '',
        industry: '',
        customerType: '',
        budgetPreference: ''
    });

    // UI state
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [generatedPitch, setGeneratedPitch] = useState(null);
    const [pitchHistory, setPitchHistory] = useState([]);
    const [expandedPitch, setExpandedPitch] = useState(null);

    // Load pitch history on component mount
    useEffect(() => {
        fetchPitchHistory();
    }, []);

    /**
     * Fetch user's pitch history
     */
    const fetchPitchHistory = async () => {
        try {
            const response = await getPitchHistory();
            if (response.success) {
                setPitchHistory(response.data);
            }
        } catch (err) {
            console.error('Error fetching pitch history:', err);
        }
    };

    /**
     * Handle form input changes
     */
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    /**
     * Handle form submission
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setGeneratedPitch(null);

        try {
            const response = await generatePitch(formData);

            if (response.success) {
                setGeneratedPitch(response.data);
                // Refresh pitch history
                await fetchPitchHistory();
                // Reset form
                setFormData({
                    productName: '',
                    productDescription: '',
                    customerPersona: '',
                    industry: '',
                    customerType: '',
                    budgetPreference: ''
                });
            }
        } catch (err) {
            setError(err.message || 'Failed to generate pitch. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Toggle pitch expansion in history
     */
    const togglePitchExpansion = (pitchId) => {
        setExpandedPitch(expandedPitch === pitchId ? null : pitchId);
    };

    return (
        <div className="pitch-container">
            <div className="pitch-header">
                <h1>AI Sales Pitch Generator</h1>
                <p>Generate compelling, personalized sales pitches powered by AI</p>
            </div>

            {/* Pitch Generation Form */}
            <div className="pitch-form-section">
                <h2>Generate New Pitch</h2>
                <form onSubmit={handleSubmit} className="pitch-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="productName">Product Name *</label>
                            <input
                                type="text"
                                id="productName"
                                name="productName"
                                value={formData.productName}
                                onChange={handleInputChange}
                                placeholder="Enter product name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="industry">Industry *</label>
                            <input
                                type="text"
                                id="industry"
                                name="industry"
                                value={formData.industry}
                                onChange={handleInputChange}
                                placeholder="e.g., Healthcare, Finance, Technology"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="productDescription">Product Description *</label>
                        <textarea
                            id="productDescription"
                            name="productDescription"
                            value={formData.productDescription}
                            onChange={handleInputChange}
                            placeholder="Describe your product and its key features"
                            rows="4"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customerPersona">Customer Persona *</label>
                        <input
                            type="text"
                            id="customerPersona"
                            name="customerPersona"
                            value={formData.customerPersona}
                            onChange={handleInputChange}
                            placeholder="e.g., CTO of mid-sized tech company, Marketing Director"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="customerType">Who are you selling to? *</label>
                            <select
                                id="customerType"
                                name="customerType"
                                value={formData.customerType}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="">Select customer type</option>
                                <option value="Individual Customer">Individual Customer</option>
                                <option value="Small Business / Coaching Institute">Small Business / Coaching Institute</option>
                                <option value="Educational Institute / College">Educational Institute / College</option>
                                <option value="Medium Company">Medium Company</option>
                                <option value="Large Enterprise">Large Enterprise</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="budgetPreference">Customer Budget Preference *</label>
                            <select
                                id="budgetPreference"
                                name="budgetPreference"
                                value={formData.budgetPreference}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="">Select budget preference</option>
                                <option value="Budget Friendly (Below ₹30,000 per unit)">Budget Friendly (Below ₹30,000 per unit)</option>
                                <option value="Mid Range (₹30,000 – ₹70,000)">Mid Range (₹30,000 – ₹70,000)</option>
                                <option value="Premium (Above ₹70,000)">Premium (Above ₹70,000)</option>
                                <option value="Not Sure">Not Sure</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="generate-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Generating Pitch...
                            </>
                        ) : (
                            'Generate Pitch'
                        )}
                    </button>
                </form>

                {/* Error Display */}
                {error && (
                    <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {error}
                    </div>
                )}
            </div>

            {/* Generated Pitch Display */}
            {generatedPitch && (
                <div className="generated-pitch-section">
                    <h2>Generated Sales Pitch</h2>
                    <div className="pitch-output">
                        <div className="pitch-section">
                            <h3>🎯 30-Second Elevator Pitch</h3>
                            <p>{generatedPitch.elevatorPitch}</p>
                        </div>

                        <div className="pitch-section">
                            <h3>💎 Value Proposition</h3>
                            <p>{generatedPitch.valueProposition}</p>
                        </div>

                        <div className="pitch-section">
                            <h3>⭐ Key Differentiators</h3>
                            <ul>
                                {generatedPitch.differentiators.map((diff, index) => (
                                    <li key={index}>{diff}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="pitch-section">
                            <h3>📢 Call to Action</h3>
                            <p>{generatedPitch.callToAction}</p>
                        </div>

                        <div className="pitch-section explanation">
                            <h3>💡 Why This Pitch Works</h3>
                            <p>{generatedPitch.explanation}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Pitch History */}
            <div className="pitch-history-section">
                <h2>Pitch History</h2>
                {pitchHistory.length === 0 ? (
                    <p className="no-history">No pitch history yet. Generate your first pitch above!</p>
                ) : (
                    <div className="history-list">
                        {pitchHistory.map((pitch) => (
                            <div key={pitch._id} className="history-card">
                                <div
                                    className="history-card-header"
                                    onClick={() => togglePitchExpansion(pitch._id)}
                                >
                                    <div className="history-card-title">
                                        <h4>{pitch.productName}</h4>
                                        <span className="history-card-date">
                                            {new Date(pitch.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                    <div className="history-card-meta">
                                        <span className="meta-tag">{pitch.industry}</span>
                                        <span className="meta-tag">{pitch.customerType}</span>
                                        <span className="expand-icon">
                                            {expandedPitch === pitch._id ? '▼' : '▶'}
                                        </span>
                                    </div>
                                </div>

                                {expandedPitch === pitch._id && (
                                    <div className="history-card-content">
                                        <div className="history-detail">
                                            <strong>Customer Persona:</strong> {pitch.customerPersona}
                                        </div>
                                        <div className="history-detail">
                                            <strong>Customer Type:</strong> {pitch.customerType}
                                        </div>
                                        <div className="history-detail">
                                            <strong>Budget Preference:</strong> {pitch.budgetPreference}
                                        </div>

                                        <div className="pitch-section-small">
                                            <strong>Elevator Pitch:</strong>
                                            <p>{pitch.generatedPitch}</p>
                                        </div>

                                        <div className="pitch-section-small">
                                            <strong>Value Proposition:</strong>
                                            <p>{pitch.valueProposition}</p>
                                        </div>

                                        <div className="pitch-section-small">
                                            <strong>Key Differentiators:</strong>
                                            <ul>
                                                {pitch.differentiators.map((diff, index) => (
                                                    <li key={index}>{diff}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="pitch-section-small">
                                            <strong>Call to Action:</strong>
                                            <p>{pitch.callToAction}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PitchPage;
