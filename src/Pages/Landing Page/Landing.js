import React, { useState, useRef, useCallback, useEffect } from 'react';
// import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom'; // React Router DOM imports for future routing
import './Landing.css'; 

// Importing page components is not strictly needed for this single-page setup.
// These would be used if you re-introduce React Router DOM later:
/*
import LoginPage from './Auth/Login Page/Login';
import SignupPage from './Auth/Signup Page/Signup';
import UserDashboard from './Pages/Dashboard Page/User/UserDashboard';
import InstitutionDashboard from './Pages/Dashboard Page/Institution/InstitutionDashboard';
import VerifierDashboard from './Pages/Dashboard Page/Verifier/VerifierDashboard';
*/


const AuthContext = React.createContext(null);

const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null); // Will be 'User', 'Verifier', 'Institution', or null for Guest

    const login = (role) => {
        setIsAuthenticated(true);
        setUserRole(role);
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUserRole(null);
    };

    useEffect(() => {
        // This is where you'd check for a persistent login (e.g., from a stored Principal ID or session token)
        // For now, it defaults to not authenticated on load.
        setIsAuthenticated(false);
        setUserRole(null); // Ensure userRole is null on initial load
    }, []);

    return { isAuthenticated, userRole, login, logout };
};


// This is the main component for your Landing.js file
function Landing() { // Renamed from App to Landing
    const { isAuthenticated, userRole, login, logout } = useAuth(); // Call useAuth hook here

    // State and handlers for the main content area (formerly DynamicWelcomeAndUploadSection)
    const [hoveredCard, setHoveredCard] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    const [uploadError, setUploadError] = useState('');
    const fileInputRef = useRef(null);

    const [totalEntries, setTotalEntries] = useState(0);
    const [totalVerified, setTotalVerified] = useState(0);

    const [institutionUsername, setInstitutionUsername] = useState('');
    const [recipientUsername, setRecipientUsername] = useState('');
    const [sendingFile, setSendingFile] = useState(false);
    const [sendError, setSendError] = useState(null);
    const [sendSuccessMessage, setSendSuccessMessage] = useState(null);

    const faqs = [
        {
            question: "What is CertiFi?",
            answer: "CertiFi is a platform designed to help individuals and employers easily check and verify the authenticity of certificates issued by various institutions."
        },
        {
            question: "How does CertiFi ensure authenticity?",
            answer: "CertiFi uses blockchain technology, recording each document's unique hash to provide an immutable and verifiable record, ensuring authenticity."
        },
        {
            question: "Who can use CertiFi?",
            answer: "CertiFi can be used by students to verify their own certificates or those of others, and by employers to confirm the authenticity of academic and professional documents."
        },
        {
            question: "What type of Document does CertiFi accepts?",
            answer: "CertiFi is designed to verify official documents exclusively in PDF format, including academic degrees, professional certifications, diplomas, transcripts, and other official records issued by registered institutions."
        }
    ];

    useEffect(() => {
        if (userRole === 'User') {
            setTotalEntries(1234);
            setTotalVerified(567);
        } else if (userRole === 'Verifier') {
            setTotalEntries(850);
            setTotalVerified(720);
        } else if (userRole === 'Institution') {
            setTotalEntries(5000);
            setTotalVerified(4800);
        } else { 
            setTotalEntries(1234);
            setTotalVerified(567);
        }
    }, [userRole]);

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const getWelcomeSubText = (type) => {
        switch (type) {
            case 'User': return 'Valued User!';
            case 'Verifier': return 'Dedicated Verifier!';
            case 'Institution': return 'Esteemed Institution!';
            case null: return 'Guest!'; // Handles null for unauthenticated
            default: return 'Guest!';
        }
    };

    const processFile = useCallback(async (file) => {
        if (!isAuthenticated) {
            alert('Please log in to proceed with file operations.');
            return;
        }

        if (!file) {
            setUploadError('No file selected.');
            setSelectedFile(null);
            setPreviewUrl(null);
            setUploadMessage('');
            setSendError(null);
            setSendSuccessMessage(null);
            setInstitutionUsername('');
            setRecipientUsername('');
            return;
        }

        if (file.type !== 'application/pdf') {
            setUploadError('Only PDF files are accepted.');
            setSelectedFile(null);
            setPreviewUrl(null);
            setUploadMessage('');
            setSendError(null);
            setSendSuccessMessage(null);
            setInstitutionUsername('');
            setRecipientUsername('');
            return;
        }

        setUploadMessage('');
        setUploadError('');
        setSendError(null);
        setSendSuccessMessage(null);
        setInstitutionUsername('');
        setRecipientUsername('');
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));

        if (userRole === 'Institution') {
            setSendingFile(true);
            await new Promise(resolve => setTimeout(resolve, 2000));
            setSendSuccessMessage(`PDF "${file.name}" uploaded to database for reference!`);
            setSendingFile(false);
        } else {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setUploadMessage(`PDF "${file.name}" loaded.`);
        }
    }, [isAuthenticated, userRole]);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (!isAuthenticated) {
            alert('Please log in to proceed with file operations.');
            return;
        }

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    }, [isAuthenticated, processFile]);

    const handleFileSelect = useCallback((e) => {
        if (!isAuthenticated) {
            alert('Please log in to proceed with file operations.');
            return;
        }
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
        e.target.value = null;
    }, [isAuthenticated, processFile]);

    const handleButtonClick = () => {
        if (!isAuthenticated) {
            alert('Please log in to proceed with file operations.');
            return;
        }
        fileInputRef.current.click();
    };

    const handleInstitutionUsernameChange = (e) => {
        setInstitutionUsername(e.target.value);
    };

    const handleRecipientUsernameChange = (e) => {
        setRecipientUsername(e.target.value);
    };

    const handleSendFile = async () => {
        if (!isAuthenticated) {
            alert('Please log in to proceed with file operations.');
            return;
        }
        if (userRole === 'User' && !institutionUsername.trim()) {
            setSendError('Please enter an institution username.');
            return;
        }
        if (!recipientUsername.trim()) {
            setSendError('Please enter a recipient username.');
            return;
        }
        if (!selectedFile) {
            setSendError('No file selected to send.');
            return;
        }

        setSendingFile(true);
        setSendError(null);
        setSendSuccessMessage(null);

        await new Promise(resolve => setTimeout(resolve, 2000));
        if (recipientUsername.toLowerCase() === 'fail' || (userRole === 'User' && institutionUsername.toLowerCase() === 'fail')) {
            setSendError('Simulated error: Recipient or Institution not found.');
        } else {
            let message = `File sent to ${recipientUsername} successfully!`;
            if (userRole === 'User') {
                message = `File from ${institutionUsername} sent to ${recipientUsername} successfully!`;
            }
            setSendSuccessMessage(message);
            setSelectedFile(null);
            setPreviewUrl(null);
            setInstitutionUsername('');
            setRecipientUsername('');
            setUploadMessage('');
        }
        setSendingFile(false);
    };

    const handleInsertAnotherDocument = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setUploadMessage('');
        setUploadError('');
        setSendError(null);
        setSendSuccessMessage(null);
        setInstitutionUsername('');
        setRecipientUsername('');
    };


    const getNavLinks = () => {
        if (isAuthenticated) {
            return (
                <>
                    <a href="#" className="nav-link">Dashboard</a>
                    <a href="#how-it-works-section" className="nav-link">How it works</a>
                    <a href="#faq-section" className="nav-link">FAQ</a>
                    <a href="#contact-us-section" className="nav-link">Contact Us</a>
                    <button onClick={logout} className="nav-link logout-link">Logout</button>
                </>
            );
        } else {
            return (
                <>
                    <a href="#" className="nav-link">Home</a>
                    <a href="#how-it-works-section" className="nav-link">How it works</a>
                    <a href="#faq-section" className="nav-link">FAQ</a>
                    <a href="#contact-us-section" className="nav-link">Contact Us</a>
                    <a href="#" onClick={() => alert('Simulating login page. You would navigate to a login route here.')} className="nav-link logout-link">Login</a>
                </>
            );
        }
    };

    const getInstitutionIcon = (type) => {
        switch (type) {
            case 'User': return 'fas fa-user';
            case 'Verifier': return 'fas fa-check-circle';
            case 'Institution': return 'fas fa-building';
            case null: return 'fas fa-globe';
            default: return 'fas fa-globe';
        }
    };

    const getInstitutionHeaderText = (type) => {
        switch (type) {
            case 'User': return 'User';
            case 'Verifier': return 'Verifier';
            case 'Institution': return 'Institution';
            case null: return 'Guest';
            default: return 'Guest';
        }
    };


    return (
        // The AuthContext.Provider must wrap all components that need to consume the context
        <AuthContext.Provider value={{ isAuthenticated, userRole, login, logout }}>
            <div className="app-container">
                <nav className="main-nav-bar">
                    <div className="logo-container">
                        <a href="#" className="logo-link">
                            <img src="/CertiFi_Logo.png" alt="CertiFi Logo" className="logo-image" />
                            <p className="logo-text">CertiFi</p>
                        </a>
                    </div>
                    <div className="nav-links">
                        {getNavLinks()}
                    </div>
                </nav>

                <div className="institution-header-container">
                    <div className="institution-header">
                        <i className={getInstitutionIcon(userRole) + " institution-icon"}></i>
                        <span className="institution-text">{getInstitutionHeaderText(userRole)}</span>
                    </div>
                </div>

                {/* All content of the Landing page is directly rendered here */}
                <>
                    <main className="main-content-area">
                        <div className="content-wrapper">
                            <div className="left-section">
                                <h1 className="welcome-heading">
                                    <span className="welcome-main-text">Welcome,</span> <br />
                                    <span className="welcome-sub-text">{getWelcomeSubText(userRole)}</span>
                                </h1>
                                <p className="welcome-paragraph">
                                    Manage and issue your academic certificates with ease. <br /> Oversee all verification requests in one place.
                                </p>
                                <div className="action-buttons-container">
                                    <button className="action-button primary-button" onClick={() => {
                                        if (!isAuthenticated) {
                                            alert('Please log in to view all certificates.');
                                        } else {
                                            alert('Simulating showing all certificates in a logged-in state.');
                                        }
                                    }}>
                                        View All Certificates
                                    </button>
                                </div>
                                <div className="stats-grid">
                                    <div className="stat-card">
                                        <p className="stat-label">Total Certificate Entries</p>
                                        <span className="stat-value gradient-text">{totalEntries.toLocaleString()}</span>
                                    </div>
                                    <div className="stat-card">
                                        <p className="stat-label">Total Certificates Verified</p>
                                        <span className="stat-value gradient-text">{totalVerified.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`right-section ${isDragging ? 'dragging-over' : ''}`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => {
                                    if (!isAuthenticated) {
                                        alert('Please log in to upload files.');
                                    }
                                }}
                            >
                                {!selectedFile ? (
                                    <div key="initial-upload-ui" className="right-content-block initial-state-content">
                                        <div className="drop-zone-icon-container">
                                            <i className="fas fa-cloud-upload-alt drop-zone-icon"></i>
                                        </div>
                                        <p className="drop-zone-text-primary">
                                            Drag and drop your PDF certificate
                                        </p>
                                        <p className="drop-zone-text-secondary">
                                            to view its contents

                                        </p>
                                        <div className="separator-container">
                                            <div className="separator-line"></div>
                                            <span className="separator-text">or</span>
                                            <div className="separator-line"></div>
                                        </div>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            style={{ display: 'none' }}
                                            onChange={handleFileSelect}
                                            accept=".pdf"
                                        />
                                        <div className="select-file">
                                            <button className="action-button primary-button" onClick={handleButtonClick}>
                                                Select PDF File
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div key="file-preview-send-ui" className="right-content-block file-selected-content">
                                        <div className="file-preview-container">
                                            <object data={previewUrl} type="application/pdf" className="pdf-preview-object">
                                                <p className="pdf-viewer-fallback-text">
                                                    Your browser does not support inline PDFs. <a href={previewUrl} target="_blank" rel="noopener noreferrer">Download PDF</a>
                                                </p>
                                            </object>
                                            <p className="file-name-display">{selectedFile.name}</p>
                                            <p className="file-size-display">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                                        </div>

                                        {userRole !== 'Institution' ? (
                                            <div className="send-section">
                                                <h3 className="send-section-title">Send Certificate</h3>
                                                {userRole === 'User' && (
                                                    <div className="form-group send-input-group">
                                                        <label htmlFor="institutionUsername">Institution Username</label>
                                                        <input
                                                            type="text"
                                                            id="institutionUsername"
                                                            className="send-recipient-input"
                                                            placeholder="Enter institution username"
                                                            value={institutionUsername}
                                                            onChange={handleInstitutionUsernameChange}
                                                            disabled={sendingFile}
                                                        />
                                                    </div>
                                                )}
                                                <div className="form-group send-input-group">
                                                    <label htmlFor="recipientUsername">Verifier Username</label>
                                                    <input
                                                        type="text"
                                                        id="recipientUsername"
                                                        className="send-recipient-input"
                                                        placeholder="Enter verifier username"
                                                        value={recipientUsername}
                                                        onChange={handleRecipientUsernameChange}
                                                        disabled={sendingFile}
                                                    />
                                                </div>
                                                <button
                                                    className="action-button primary-button send-button"
                                                    onClick={handleSendFile}
                                                    disabled={sendingFile}
                                                >
                                                    {sendingFile ? 'Sending...' : 'Send File'}
                                                </button>
                                                {sendError && <p className="send-message error">{sendError}</p>}
                                                {sendSuccessMessage && <p className="send-message success">{sendSuccessMessage}</p>}
                                            </div>
                                        ) : (
                                            <div className="upload-to-db-section">
                                                <h3 className="upload-section-title">Reference to Database</h3>
                                                {sendingFile ? (
                                                    <p className="upload-message">Uploading to database...</p>
                                                ) : (
                                                    <>
                                                        {sendSuccessMessage && <p className="upload-message success">{sendSuccessMessage}</p>}
                                                        {sendError && <p className="upload-message error">{sendError}</p>}
                                                    </>
                                                )}
                                            </div>
                                        )}


                                        <div className="separator-container">
                                            <div className="separator-line"></div>
                                            <span className="separator-text">or</span>
                                            <div className="separator-line"></div>
                                        </div>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            style={{ display: 'none' }}
                                            onChange={handleFileSelect}
                                            accept=".pdf"
                                        />
                                        {userRole === 'Institution' ? (
                                            <button className="action-button primary-button" onClick={handleInsertAnotherDocument}>
                                                Insert Another Document
                                            </button>
                                        ) : (
                                            <button className="action-button primary-button" onClick={handleButtonClick}>
                                                Change File
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>

                    {/* How it works section */}
                    <div className="container" id="how-it-works-section">
                        <h2 className="section-title">How it works</h2>
                        <div className="how-it-works-grid">
                            <div className="how-it-works-step">
                                <div className="how-it-works-icon blue-background">
                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                </div>
                                <h3 className="step-title">1. Insert</h3>
                                <p className="step-description">
                                    Drag and drop your certificate file into the add file section.
                                </p>
                            </div>
                            <div className="how-it-works-step">
                                <div className="how-it-works-icon purple-background">
                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <h3 className="step-title">2. Verify</h3>
                                <p className="step-description">
                                    Verify document legitimacy against institutional databases using a hashcode.
                                </p>
                            </div>
                            <div className="how-it-works-step">
                                <div className="how-it-works-icon green-background">
                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4-4m4 4l-4-4m4 4H9"></path></svg>
                                </div>
                                <h3 className="step-title">3. Check</h3>
                                <p className="step-description">
                                    Validate submitted data to confirm it's an authentic institutional document.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* FAQ section */}
                    <div className="container" id="faq-section">
                        <h2 className="section-title">Frequently Asked Questions</h2>
                        <div className="faq-grid">
                            {faqs.map((faq, index) => (
                                <div key={index} className="faq-item">
                                    <h3 className="faq-question">{faq.question}</h3>
                                    <p className="faq-answer">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Us section */}
                    <div className="container" id="contact-us-section">
                        <h2 className="section-title">Contact Us</h2>
                        <div className="contact-grid">
                            <div
                                className="contact-card"
                                onMouseEnter={() => setHoveredCard('employer')}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div className="contact-icon blue-text">
                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                </div>
                                <h3 className="contact-card-title">Are you a Verifier?</h3>
                                <div className={`contact-details ${hoveredCard === 'employer' ? 'visible' : ''}`}>
                                    <p>Email: support@certifi.com</p>
                                    <p>Phone: +1 (800) 123-4567</p>
                                    <p>For inquiries regarding bulk verification, institutional partnerships, or API access.</p>
                                </div>
                            </div>
                            <div
                                className="contact-card"
                                onMouseEnter={() => setHoveredCard('institution')}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <div className="contact-icon green-text">
                                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M5 12h.01M5 15h.01M5 18h.01M9 7h1m-1 4h1m-1 4h1m4-10h1m-1 4h1m-1 4h1"></path></svg>
                                </div>
                                <h3 className="contact-card-title">Are you an Institution?</h3>
                                <div className={`contact-details ${hoveredCard === 'institution' ? 'visible' : ''}`}>
                                    <p>Email: institutions@certifi.com</p>
                                    <p>Phone: +1 (800) 765-4321</p>
                                    <p>For inquiries regarding certificate issuance, database integration, or partnership opportunities.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthContext.Provider>
    );
}

/*
// This component is for multi-page routing and should be in a separate file (e.g., DashboardRouter.js)
function DashboardRouter({ userRole }) {
    switch (userRole) {
        case 'User':
            return <UserDashboard />;
        case 'Institution':
            return <InstitutionDashboard />;
        case 'Verifier':
            return <VerifierDashboard />;
        default:
            return <Navigate to="/login" replace />;
    }
}
*/

export default Landing; // Changed default export from App to Landing