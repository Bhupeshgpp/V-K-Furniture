// Email Configuration Manager for VK Furniture
// This file manages email service configuration and provides easy setup

class EmailConfigManager {
    constructor() {
        this.config = this.loadConfig();
        this.isConfigured = this.validateConfig();
    }

    // Default configuration (demo mode)
    getDefaultConfig() {
        return {
            serviceId: 'service_vk_furniture',  // Updated service ID
            templateId: {
                welcome: 'template_welcome_vk',
                login: 'template_login_vk',
                order: 'template_order_confirmation'
            },
            publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',  // Will be replaced with real key
            isDemo: true,
            provider: 'emailjs'
        };
    }

    // Load configuration from localStorage or use defaults
    loadConfig() {
        const savedConfig = localStorage.getItem('vk_furniture_email_config');
        if (savedConfig) {
            try {
                return JSON.parse(savedConfig);
            } catch (error) {
                console.warn('Invalid saved email config, using defaults');
            }
        }
        return this.getDefaultConfig();
    }

    // Save configuration to localStorage
    saveConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        localStorage.setItem('vk_furniture_email_config', JSON.stringify(this.config));
        this.isConfigured = this.validateConfig();
        console.log('Email configuration saved:', this.config);
    }

    // Validate if configuration is properly set up
    validateConfig() {
        const { serviceId, publicKey, templateId } = this.config;
        
        // Check if it's not demo configuration
        if (serviceId === 'demo_service' || publicKey === 'demo_key' || serviceId === 'service_vk_furniture') {
            return false;
        }

        // Check if all required fields are present
        return !!(serviceId && publicKey && templateId.welcome && templateId.login);
    }

    // Get current configuration
    getConfig() {
        return this.config;
    }

    // Check if EmailJS is properly configured
    isEmailJSConfigured() {
        return this.isConfigured && typeof emailjs !== 'undefined';
    }

    // Initialize EmailJS with current configuration
    initializeEmailJS() {
        if (typeof emailjs !== 'undefined' && this.isConfigured) {
            emailjs.init(this.config.publicKey);
            console.log('EmailJS initialized with service:', this.config.serviceId);
            return true;
        }
        console.log('EmailJS not configured, running in demo mode');
        return false;
    }

    // Setup wizard for easy configuration
    async setupWizard() {
        const setupData = await this.showSetupDialog();
        if (setupData) {
            this.saveConfig(setupData);
            this.initializeEmailJS();
            return true;
        }
        return false;
    }

    // Show setup dialog (can be customized)
    showSetupDialog() {
        return new Promise((resolve) => {
            const modal = this.createSetupModal(resolve);
            document.body.appendChild(modal);
            
            // Show modal using Bootstrap
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
        });
    }

    // Create setup modal HTML
    createSetupModal(callback) {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.id = 'emailSetupModal';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header" style="background-color: #1c1c50; color: white;">
                        <h5 class="modal-title">📧 Email Setup</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Configure EmailJS for real email delivery:</p>
                        
                        <div class="mb-3">
                            <label class="form-label">EmailJS Service ID:</label>
                            <input type="text" class="form-control" id="setupServiceId" placeholder="service_xxxxxxx">
                            <small class="text-muted">Get this from your EmailJS dashboard</small>
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label">EmailJS Public Key:</label>
                            <input type="text" class="form-control" id="setupPublicKey" placeholder="Your public key">
                            <small class="text-muted">Found in EmailJS Account settings</small>
                        </div>
                        
                        <div class="row">
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Welcome Template ID:</label>
                                    <input type="text" class="form-control" id="setupWelcomeTemplate" value="template_welcome">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Login Template ID:</label>
                                    <input type="text" class="form-control" id="setupLoginTemplate" value="template_login">
                                </div>
                            </div>
                        </div>
                        
                        <div class="alert alert-info">
                            <i class="fa-solid fa-info-circle"></i>
                            <strong>Need help?</strong> Visit the <a href="email-setup.html" target="_blank">Email Setup Guide</a> for detailed instructions.
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="saveEmailSetup()">Save Configuration</button>
                    </div>
                </div>
            </div>
        `;

        // Add save function to window
        window.saveEmailSetup = () => {
            const serviceId = document.getElementById('setupServiceId').value;
            const publicKey = document.getElementById('setupPublicKey').value;
            const welcomeTemplate = document.getElementById('setupWelcomeTemplate').value;
            const loginTemplate = document.getElementById('setupLoginTemplate').value;

            if (!serviceId || !publicKey) {
                alert('Please fill in Service ID and Public Key');
                return;
            }

            const config = {
                serviceId,
                publicKey,
                templateId: {
                    welcome: welcomeTemplate,
                    login: loginTemplate
                },
                isDemo: false,
                provider: 'emailjs',
                setupDate: new Date().toISOString()
            };

            callback(config);
            bootstrap.Modal.getInstance(modal).hide();
            modal.remove();
        };

        return modal;
    }

    // Test email configuration
    async testConfiguration(testEmail) {
        if (!this.isEmailJSConfigured()) {
            throw new Error('EmailJS not configured. Please run setup first.');
        }

        const testParams = {
            to_name: 'Test User',
            to_email: testEmail,
            from_name: 'VK Furniture Team',
            company_name: 'VK Furniture',
            message: 'This is a test email to verify your EmailJS configuration.',
            website_url: window.location.origin,
            signup_date: new Date().toLocaleDateString(),
            reply_to: testEmail
        };

        try {
            const response = await emailjs.send(
                this.config.serviceId,
                this.config.templateId.welcome,
                testParams
            );
            
            console.log('Test email sent successfully:', response);
            return { success: true, response };
        } catch (error) {
            console.error('Test email failed:', error);
            throw error;
        }
    }

    // Get configuration status for display
    getStatus() {
        return {
            configured: this.isConfigured,
            emailJSLoaded: typeof emailjs !== 'undefined',
            serviceId: this.config.serviceId,
            provider: this.config.provider || 'demo',
            setupDate: this.config.setupDate || null
        };
    }

    // Reset to demo mode
    resetToDemo() {
        this.saveConfig(this.getDefaultConfig());
        console.log('Email configuration reset to demo mode');
    }

    // Export configuration for backup
    exportConfig() {
        return JSON.stringify(this.config, null, 2);
    }

    // Import configuration from backup
    importConfig(configJson) {
        try {
            const config = JSON.parse(configJson);
            this.saveConfig(config);
            this.initializeEmailJS();
            return true;
        } catch (error) {
            console.error('Invalid configuration format:', error);
            return false;
        }
    }
}

// Create global email config manager
window.EmailConfigManager = new EmailConfigManager();

// Initialize EmailJS on page load
document.addEventListener('DOMContentLoaded', function() {
    window.EmailConfigManager.initializeEmailJS();
    
    // Show setup notification if not configured
    if (!window.EmailConfigManager.isConfigured) {
        setTimeout(() => {
            showEmailSetupNotification();
        }, 2000);
    }
});

// Show setup notification
function showEmailSetupNotification() {
    const notification = document.createElement('div');
    notification.className = 'email-setup-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 350px;
            animation: slideInUp 0.5s ease-out;
        ">
            <div style="display: flex; align-items: center; margin-bottom: 10px;">
                <i class="fa-solid fa-envelope-circle-check" style="font-size: 24px; margin-right: 10px;"></i>
                <strong>Email Setup Required</strong>
            </div>
            <p style="margin: 0 0 15px 0; font-size: 14px;">
                Configure EmailJS to enable real email delivery for welcome and login notifications.
            </p>
            <div>
                <button onclick="window.EmailConfigManager.setupWizard()" style="
                    background: white;
                    color: #ee5a24;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 5px;
                    font-weight: bold;
                    margin-right: 10px;
                    cursor: pointer;
                ">Setup Now</button>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" style="
                    background: transparent;
                    color: white;
                    border: 1px solid white;
                    padding: 8px 16px;
                    border-radius: 5px;
                    cursor: pointer;
                ">Later</button>
            </div>
        </div>
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                transform: translateY(100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Auto remove after 10 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 10000);
}
