// Contact Form Email Service for VK Furniture
// Handles contact form submissions and sends emails to the business

// EmailJS Configuration for Contact Form
const CONTACT_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    templateId: 'template_welcome', // We'll use the existing template for now
    businessEmail: 'dhaya5961@gmail.com' // Your business email
};

// Initialize EmailJS when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeContactEmailJS();
    setupContactForm();
});

// Initialize EmailJS
function initializeContactEmailJS() {
    try {
        if (typeof emailjs === 'undefined') {
            console.error('❌ EmailJS library not loaded');
            return false;
        }
        
        emailjs.init(CONTACT_EMAIL_CONFIG.publicKey);
        console.log('✅ Contact EmailJS initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization failed:', error);
        return false;
    }
}

// Setup contact form event listeners
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    const sendBtn = document.getElementById('sendMessageBtn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
        console.log('✅ Contact form event listeners setup');
    }
    
    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Handle contact form submission
async function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = getContactFormData();
    
    // Validate form
    if (!validateContactForm(formData)) {
        showContactStatus('Please fill in all required fields correctly.', 'error');
        return;
    }
    
    // Show sending indicator
    showSendingIndicator(true);
    
    try {
        // Send email to business
        const businessEmailResult = await sendContactEmailToBusiness(formData);
        
        // Send confirmation email to customer
        const customerEmailResult = await sendContactConfirmationToCustomer(formData);
        
        if (businessEmailResult.success) {
            showContactStatus(
                '✅ Thank you! Your message has been sent successfully. We will get back to you within 24 hours.',
                'success'
            );
            form.reset();
            console.log('📧 Contact form email sent successfully');
        } else {
            throw new Error('Failed to send contact email');
        }
        
    } catch (error) {
        console.error('❌ Contact form submission error:', error);
        showContactStatus(
            '❌ Sorry, there was an error sending your message. Please try again or contact us directly.',
            'error'
        );
    } finally {
        showSendingIndicator(false);
    }
}

// Get form data
function getContactFormData() {
    return {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        phone: document.getElementById('contactPhone').value.trim(),
        subject: document.getElementById('contactSubject').value.trim(),
        category: document.getElementById('contactCategory').value,
        message: document.getElementById('contactMessage').value.trim()
    };
}

// Send email to business
async function sendContactEmailToBusiness(formData) {
    try {
        const emailParams = {
            to_name: 'VK Furniture Team',
            to_email: CONTACT_EMAIL_CONFIG.businessEmail,
            from_name: formData.name,
            from_email: formData.email,
            subject: `New Contact Form: ${formData.subject}`,
            message: `
New Contact Form Submission from VK Furniture Website

Customer Details:
- Name: ${formData.name}
- Email: ${formData.email}
- Phone: ${formData.phone || 'Not provided'}
- Inquiry Type: ${formData.category}

Subject: ${formData.subject}

Message:
${formData.message}

---
This message was sent from the VK Furniture contact form.
Please respond to the customer at: ${formData.email}
            `.trim(),
            reply_to: formData.email
        };
        
        console.log('📧 Sending contact email to business...');
        const response = await emailjs.send(
            CONTACT_EMAIL_CONFIG.serviceId,
            CONTACT_EMAIL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ Business email sent successfully:', response);
        return { success: true, response };
        
    } catch (error) {
        console.error('❌ Failed to send business email:', error);
        return { success: false, error };
    }
}

// Send confirmation email to customer
async function sendContactConfirmationToCustomer(formData) {
    try {
        const emailParams = {
            to_name: formData.name,
            to_email: formData.email,
            from_name: 'VK Furniture Team',
            subject: 'Thank you for contacting VK Furniture',
            message: `
Dear ${formData.name},

Thank you for contacting VK Furniture! We have received your message regarding "${formData.subject}".

Your Message Details:
- Inquiry Type: ${formData.category}
- Subject: ${formData.subject}
- Message: ${formData.message}

Our team will review your inquiry and get back to you within 24 hours. If you have any urgent questions, please feel free to call us at +91 9442288185.

Best regards,
VK Furniture Team

Visit our showroom:
Dharmapuri, Tamil Nadu - 636704
Phone: +91 9442288185
Email: dhaya5961@gmail.com
            `.trim(),
            reply_to: CONTACT_EMAIL_CONFIG.businessEmail
        };
        
        console.log('📧 Sending confirmation email to customer...');
        const response = await emailjs.send(
            CONTACT_EMAIL_CONFIG.serviceId,
            CONTACT_EMAIL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ Customer confirmation email sent:', response);
        return { success: true, response };
        
    } catch (error) {
        console.error('⚠️ Customer confirmation email failed (non-critical):', error);
        return { success: false, error };
    }
}

// Validate contact form
function validateContactForm(data) {
    let isValid = true;
    
    // Required fields validation
    if (!data.name) {
        showFieldError('contactName', 'Name is required');
        isValid = false;
    }
    
    if (!data.email) {
        showFieldError('contactEmail', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(data.email)) {
        showFieldError('contactEmail', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!data.subject) {
        showFieldError('contactSubject', 'Subject is required');
        isValid = false;
    }
    
    if (!data.category) {
        showFieldError('contactCategory', 'Please select an inquiry type');
        isValid = false;
    }
    
    if (!data.message) {
        showFieldError('contactMessage', 'Message is required');
        isValid = false;
    }
    
    // Phone validation (optional but if provided, should be valid)
    if (data.phone && !isValidPhone(data.phone)) {
        showFieldError('contactPhone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    return isValid;
}

// Individual field validation
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    clearFieldError(field.id);
    
    switch (field.id) {
        case 'contactEmail':
            if (value && !isValidEmail(value)) {
                showFieldError(field.id, 'Please enter a valid email address');
            }
            break;
        case 'contactPhone':
            if (value && !isValidPhone(value)) {
                showFieldError(field.id, 'Please enter a valid phone number');
            }
            break;
    }
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone);
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const feedback = field.nextElementSibling;
    
    field.classList.add('is-invalid');
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = message;
    }
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.remove('is-invalid');
}

function showContactStatus(message, type) {
    const statusDiv = document.getElementById('contactFormStatus');
    const messageDiv = document.getElementById('statusMessage');
    
    statusDiv.style.display = 'block';
    messageDiv.className = `alert alert-${type === 'success' ? 'success' : 'danger'}`;
    messageDiv.innerHTML = message;
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 5000);
    }
}

function showSendingIndicator(show) {
    const btn = document.getElementById('sendMessageBtn');
    const indicator = document.getElementById('sendingIndicator');
    
    if (show) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        indicator.style.display = 'block';
    } else {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        indicator.style.display = 'none';
    }
}

// Export for testing
window.ContactEmailService = {
    sendContactEmailToBusiness,
    sendContactConfirmationToCustomer,
    validateContactForm,
    getContactFormData
};
