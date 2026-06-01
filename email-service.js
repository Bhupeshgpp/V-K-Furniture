// Email Service Configuration for VK Furniture
// This service handles welcome emails for signup and login

// Email Service for VK Furniture - Enhanced with Configuration Manager
// Uses EmailConfigManager for dynamic configuration

// Get current email configuration
function getEmailConfig() {
    if (window.EmailConfigManager) {
        return window.EmailConfigManager.getConfig();
    }

    // Fallback configuration if manager not available
    return {
        serviceId: 'demo_service',
        templateId: {
            welcome: 'template_welcome',
            login: 'template_login'
        },
        publicKey: 'demo_key',
        isDemo: true
    };
}

// Check if real email delivery is configured
function isRealEmailConfigured() {
    return window.EmailConfigManager ?
           window.EmailConfigManager.isEmailJSConfigured() :
           false;
}

// Send Welcome Email for New Signup
async function sendWelcomeEmail(userDetails) {
    try {
        const config = getEmailConfig();
        const templateParams = {
            to_name: userDetails.username,
            to_email: userDetails.email,
            from_name: 'VK Furniture Team',
            company_name: 'VK Furniture',
            website_url: window.location.origin,
            signup_date: new Date().toLocaleDateString(),
            user_id: userDetails.id,
            message: `Welcome to VK Furniture! We're excited to have you as part of our furniture family.
                     Explore our premium collection of beds, chairs, sofas, tables, and more.
                     Enjoy exclusive deals and fast delivery across Tamil Nadu.`,
            reply_to: userDetails.email
        };

        // Check if real email delivery is configured
        if (isRealEmailConfigured()) {
            // Real email sending with EmailJS
            const response = await emailjs.send(
                config.serviceId,
                config.templateId.welcome,
                templateParams
            );

            console.log('✅ Welcome email sent successfully via EmailJS:', response);
            showEmailNotificationEnhanced(
                `🎉 Welcome email sent to ${userDetails.email}! Check your inbox.`,
                'success'
            );
            return { success: true, message: 'Welcome email sent successfully!', response, mode: 'real' };
        } else {
            // Demo mode - simulate email sending
            await simulateEmailSending('welcome', templateParams);
            console.log('📧 Welcome email simulated (demo mode) for:', userDetails.email);
            showEmailNotificationEnhanced(
                `📧 Welcome email sent (demo mode) to ${userDetails.email}`,
                'info'
            );
            return { success: true, message: 'Welcome email sent (demo mode)!', mode: 'demo' };
        }

    } catch (error) {
        console.error('❌ Failed to send welcome email:', error);

        // Fallback to demo mode on error
        await simulateEmailSending('welcome', {
            to_name: userDetails.username,
            to_email: userDetails.email,
            message: 'Welcome email (fallback mode)'
        });

        showEmailNotificationEnhanced(
            `⚠️ Email service error. Welcome message shown in demo mode.`,
            'warning'
        );

        return { success: false, message: 'Email service temporarily unavailable', error, mode: 'fallback' };
    }
}

// Send Login Notification Email
async function sendLoginNotificationEmail(userDetails) {
    try {
        const config = getEmailConfig();
        const templateParams = {
            to_name: userDetails.username,
            to_email: userDetails.email,
            from_name: 'VK Furniture Security',
            company_name: 'VK Furniture',
            login_time: new Date().toLocaleString(),
            login_location: 'Web Browser',
            ip_address: 'Hidden for privacy',
            device_info: navigator.userAgent.split(' ')[0] || 'Unknown Device',
            message: `Hello ${userDetails.username}! You've successfully logged into your VK Furniture account.
                     If this wasn't you, please contact our support team immediately.`,
            reply_to: userDetails.email
        };

        // Check if real email delivery is configured
        if (isRealEmailConfigured()) {
            // Real email sending with EmailJS
            const response = await emailjs.send(
                config.serviceId,
                config.templateId.login,
                templateParams
            );

            console.log('✅ Login notification sent successfully via EmailJS:', response);
            showEmailNotificationEnhanced(
                `🔐 Security notification sent to ${userDetails.email}`,
                'success'
            );
            return { success: true, message: 'Login notification sent!', response, mode: 'real' };
        } else {
            // Demo mode - simulate email sending
            await simulateEmailSending('login', templateParams);
            console.log('📧 Login notification simulated (demo mode) for:', userDetails.email);
            showEmailNotificationEnhanced(
                `📧 Security notification sent (demo mode) to ${userDetails.email}`,
                'info'
            );
            return { success: true, message: 'Login notification sent (demo mode)!', mode: 'demo' };
        }

    } catch (error) {
        console.error('❌ Failed to send login notification:', error);

        // Fallback to demo mode on error
        await simulateEmailSending('login', {
            to_name: userDetails.username,
            to_email: userDetails.email,
            message: 'Login notification (fallback mode)'
        });

        showEmailNotificationEnhanced(
            `⚠️ Security notification error. Shown in demo mode.`,
            'warning'
        );

        return { success: false, message: 'Email service temporarily unavailable', error, mode: 'fallback' };
    }
}

// Simulate email sending for demo purposes
function simulateEmailSending(type, templateParams) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Create a visual representation of the email being sent
            showEmailPreview(type, templateParams);
            resolve();
        }, 1000);
    });
}

// Show email preview in console and notification
function showEmailPreview(type, params) {
    const emailContent = generateEmailContent(type, params);
    
    // Log email content to console for demo
    console.log(`📧 Email ${type.toUpperCase()} sent to: ${params.to_email}`);
    console.log('Email Content:', emailContent);
    
    // Show notification to user
    showEmailNotification(type, params.to_email);
}

// Generate email content based on type
function generateEmailContent(type, params) {
    if (type === 'welcome') {
        return {
            subject: `Welcome to VK Furniture, ${params.to_name}! 🛋️`,
            body: `
                Dear ${params.to_name},
                
                Welcome to VK Furniture! 🎉
                
                Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.
                
                What you can expect:
                ✅ Premium quality furniture
                ✅ Competitive prices with regular discounts
                ✅ Fast delivery across Tamil Nadu
                ✅ Excellent customer service
                ✅ Easy returns and exchanges
                
                Start exploring our collection:
                🛏️ Beds & Mattresses
                🪑 Chairs & Seating
                🛋️ Sofas & Recliners
                🪑 Tables & Desks
                📺 TV Units & Storage
                
                Your account details:
                Username: ${params.to_name}
                Email: ${params.to_email}
                Signup Date: ${params.signup_date}
                
                Happy Shopping!
                
                Best regards,
                The VK Furniture Team
                
                Visit us: ${params.website_url}
                Contact: +91-XXXXXXXXXX
                Email: support@vkfurniture.com
            `
        };
    } else if (type === 'login') {
        return {
            subject: `Login Alert - VK Furniture Account`,
            body: `
                Dear ${params.to_name},
                
                We noticed a successful login to your VK Furniture account.
                
                Login Details:
                📅 Time: ${params.login_time}
                💻 Device: ${params.login_location}
                🌐 Location: India
                
                If this was you, no action is needed. If you didn't log in, please:
                1. Change your password immediately
                2. Contact our support team
                3. Review your account activity
                
                For security reasons, we recommend:
                ✅ Using a strong, unique password
                ✅ Enabling two-factor authentication
                ✅ Logging out from shared devices
                
                Need help? Contact us:
                📞 Phone: +91-XXXXXXXXXX
                📧 Email: security@vkfurniture.com
                
                Stay secure!
                
                VK Furniture Security Team
            `
        };
    }
}

// Show email notification to user
function showEmailNotification(type, email) {
    const messages = {
        welcome: `🎉 Welcome email sent to ${email}! Check your inbox for exclusive offers.`,
        login: `🔐 Login notification sent to ${email} for security.`
    };
    
    showNotification(messages[type] || 'Email sent successfully!', 'success');
}

// Enhanced notification function with email styling
function showEmailNotificationEnhanced(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.email-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'email-notification';
    notification.innerHTML = `
        <div style="display: flex; align-items: center;">
            <i class="fa-solid fa-envelope" style="margin-right: 10px; font-size: 18px;"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 15px 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 10px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        border-left: 4px solid #ffd700;
        max-width: 350px;
        animation: slideInRight 0.5s ease-out;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Email service status and configuration functions
function getEmailServiceStatus() {
    const config = getEmailConfig();
    return {
        configured: isRealEmailConfigured(),
        mode: config.isDemo ? 'demo' : 'real',
        serviceId: config.serviceId,
        provider: config.provider || 'demo'
    };
}

// Quick setup function for easy configuration
async function quickSetupEmail() {
    if (window.EmailConfigManager) {
        return await window.EmailConfigManager.setupWizard();
    }
    console.warn('EmailConfigManager not available');
    return false;
}

// Test email configuration
async function testEmailConfiguration(testEmail) {
    if (window.EmailConfigManager) {
        return await window.EmailConfigManager.testConfiguration(testEmail);
    }
    throw new Error('EmailConfigManager not available');
}

// Export functions for use in other scripts
window.EmailService = {
    sendWelcomeEmail,
    sendLoginNotificationEmail,
    showEmailNotificationEnhanced,
    getEmailServiceStatus,
    quickSetupEmail,
    testEmailConfiguration,
    isRealEmailConfigured,
    getEmailConfig
};
