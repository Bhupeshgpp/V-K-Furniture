// ORDER EMAIL SERVICE - VK FURNITURE
// Handles order confirmation emails for customers

console.log('📧 Loading Order Email Service...');

// Order Email Configuration
const ORDER_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    templateId: 'template_order',
    fallbackTemplateId: 'template_welcome', // Use welcome template as fallback
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    enabled: true,
    autoSend: true
};

// Order Email Service Class
class OrderEmailService {
    constructor() {
        this.config = this.getEmailConfig();
        this.isConfigured = this.checkConfiguration();
    }

    // Get email configuration
    getEmailConfig() {
        if (window.EmailConfigManager) {
            const config = window.EmailConfigManager.getConfig();
            // Override with correct order template
            config.templateId.order = 'template_order';
            return config;
        }

        // Fallback configuration with correct credentials
        return {
            serviceId: 'service_2ta486j',
            templateId: {
                welcome: 'template_welcome',
                order: 'template_order'
            },
            publicKey: 'e4xxCrdSD3xJ1ZTPA',
            isDemo: false
        };
    }

    // Check if email service is configured
    checkConfiguration() {
        // Always return true since we have hardcoded working credentials
        return true;
    }

    // Send order confirmation email
    async sendOrderConfirmation(orderData) {
        console.log('📧 Sending order confirmation email...');
        
        try {
            // Initialize EmailJS with correct credentials
            if (typeof emailjs !== 'undefined') {
                emailjs.init(ORDER_EMAIL_CONFIG.publicKey);
                console.log('✅ EmailJS initialized with order email credentials');
            } else {
                console.warn('⚠️ EmailJS library not loaded, using demo mode');
                return await this.simulateOrderEmail(orderData);
            }

            // Prepare email template parameters
            const templateParams = this.prepareOrderEmailParams(orderData);

            // Use the correct order template
            let templateId = ORDER_EMAIL_CONFIG.templateId;
            
            try {
                const response = await emailjs.send(
                    ORDER_EMAIL_CONFIG.serviceId,
                    templateId,
                    templateParams
                );
                
                console.log('✅ Order confirmation email sent successfully:', response);
                
                this.showOrderEmailNotification(
                    `📧 Order confirmation sent to ${orderData.shipping.email}`,
                    'success'
                );
                
                return {
                    success: true,
                    message: 'Order confirmation email sent successfully',
                    response: response,
                    mode: 'real'
                };
                
            } catch (templateError) {
                console.warn('⚠️ Order template failed, trying fallback template...');
                
                // Fallback to welcome template with order info
                const fallbackResponse = await emailjs.send(
                    ORDER_EMAIL_CONFIG.serviceId,
                    ORDER_EMAIL_CONFIG.fallbackTemplateId,
                    {
                        ...templateParams,
                        message: this.createOrderSummaryText(orderData)
                    }
                );
                
                console.log('✅ Order confirmation sent via fallback template:', fallbackResponse);
                
                this.showOrderEmailNotification(
                    `📧 Order confirmation sent to ${orderData.shipping.email} (fallback)`,
                    'success'
                );
                
                return {
                    success: true,
                    message: 'Order confirmation sent via fallback template',
                    response: fallbackResponse,
                    mode: 'fallback'
                };
            }
            
        } catch (error) {
            console.error('❌ Failed to send order confirmation email:', error);
            
            // Fallback to demo mode
            await this.simulateOrderEmail(orderData);
            
            this.showOrderEmailNotification(
                `⚠️ Order confirmation email error. Demo mode activated.`,
                'warning'
            );
            
            return {
                success: false,
                message: 'Email service temporarily unavailable',
                error: error,
                mode: 'demo'
            };
        }
    }

    // Prepare email template parameters
    prepareOrderEmailParams(orderData) {
        const itemsList = orderData.items.map(item => 
            `${item.name} (Qty: ${item.quantity}) - ₹${(item.price * item.quantity).toLocaleString()}`
        ).join('\n');
        
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 7);
        
        return {
            to_name: `${orderData.shipping.firstName} ${orderData.shipping.lastName}`,
            to_email: orderData.shipping.email,
            from_name: 'VK Furniture Team',
            company_name: 'VK Furniture',
            order_id: orderData.orderId,
            order_date: new Date(orderData.orderDate).toLocaleDateString(),
            order_total: `₹${orderData.pricing.total.toLocaleString()}`,
            payment_method: orderData.payment.method.toUpperCase(),
            delivery_date: deliveryDate.toLocaleDateString(),
            shipping_address: `${orderData.shipping.address}, ${orderData.shipping.city}, ${orderData.shipping.state} - ${orderData.shipping.pincode}`,
            customer_phone: orderData.shipping.phone,
            items_list: itemsList,
            items_count: orderData.items.length,
            subtotal: `₹${orderData.pricing.subtotal.toLocaleString()}`,
            tax_amount: `₹${orderData.pricing.tax.toLocaleString()}`,
            shipping_cost: orderData.pricing.shipping === 0 ? 'Free' : `₹${orderData.pricing.shipping.toLocaleString()}`,
            website_url: window.location.origin,
            support_email: 'support@vkfurniture.com',
            reply_to: orderData.shipping.email,
            message: this.createOrderSummaryText(orderData)
        };
    }

    // Create order summary text
    createOrderSummaryText(orderData) {
        const itemsList = orderData.items.map(item => 
            `• ${item.name} (Qty: ${item.quantity}) - ₹${(item.price * item.quantity).toLocaleString()}`
        ).join('\n');
        
        return `Dear ${orderData.shipping.firstName},

Thank you for your order with VK Furniture!

ORDER DETAILS:
Order ID: ${orderData.orderId}
Order Date: ${new Date(orderData.orderDate).toLocaleDateString()}
Total Amount: ₹${orderData.pricing.total.toLocaleString()}

ITEMS ORDERED:
${itemsList}

SHIPPING ADDRESS:
${orderData.shipping.firstName} ${orderData.shipping.lastName}
${orderData.shipping.address}
${orderData.shipping.city}, ${orderData.shipping.state} - ${orderData.shipping.pincode}
Phone: ${orderData.shipping.phone}

PAYMENT METHOD: ${orderData.payment.method.toUpperCase()}

Your order will be delivered within 5-7 business days.

Thank you for choosing VK Furniture!

Best regards,
VK Furniture Team`;
    }

    // Simulate order email for demo mode
    async simulateOrderEmail(orderData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.showOrderEmailPreview(orderData);
                resolve({
                    success: true,
                    message: 'Order confirmation simulated',
                    mode: 'demo'
                });
            }, 1000);
        });
    }

    // Show order email notification
    showOrderEmailNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        notification.innerHTML = `
            <i class="fa-solid fa-envelope me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Show order email preview (demo mode)
    showOrderEmailPreview(orderData) {
        const emailContent = this.createOrderSummaryText(orderData);
        
        // Create modal for email preview
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">
                            <i class="fa-solid fa-envelope"></i> Order Confirmation Email Preview
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="alert alert-info">
                            <i class="fa-solid fa-info-circle"></i>
                            <strong>Demo Mode:</strong> This email would be sent to ${orderData.shipping.email}
                        </div>
                        <div class="email-preview" style="background: #f8f9fa; padding: 20px; border-radius: 8px; font-family: monospace; white-space: pre-line;">
${emailContent}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Show modal
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        // Remove modal after hiding
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }

    // Test order email
    async testOrderEmail(testEmail = 'test@example.com') {
        console.log('🧪 Testing order confirmation email...');
        
        const testOrderData = {
            orderId: 'VKF' + Date.now(),
            orderDate: new Date().toISOString(),
            shipping: {
                firstName: 'Test',
                lastName: 'Customer',
                email: testEmail,
                phone: '9876543210',
                address: '123 Test Street',
                city: 'Test City',
                state: 'Test State',
                pincode: '123456'
            },
            payment: {
                method: 'credit_card'
            },
            pricing: {
                subtotal: 15000,
                tax: 2700,
                shipping: 0,
                total: 17700
            },
            items: [
                {
                    name: 'Test Sofa Set',
                    quantity: 1,
                    price: 15000
                }
            ]
        };
        
        return await this.sendOrderConfirmation(testOrderData);
    }
}

// Global order email service instance
let orderEmailService = null;

// Initialize order email service
function initializeOrderEmailService() {
    if (!orderEmailService) {
        orderEmailService = new OrderEmailService();
        console.log('✅ Order Email Service initialized');
    }
    return orderEmailService;
}

// Global function to send order confirmation
window.sendOrderConfirmationEmail = async function(orderData) {
    const service = initializeOrderEmailService();
    return await service.sendOrderConfirmation(orderData);
};

// Global function to test order email
window.testOrderEmail = async function(testEmail) {
    const service = initializeOrderEmailService();
    return await service.testOrderEmail(testEmail);
};

// Global function to setup order email system
window.setupOrderEmailSystem = function() {
    console.log('🔧 Setting up order email system...');

    // Setup EmailJS
    const emailJSReady = setupOrderEmailJS();

    // Initialize service
    const service = initializeOrderEmailService();

    console.log('📊 Order Email System Status:');
    console.log('EmailJS Ready:', emailJSReady ? '✅' : '❌');
    console.log('Service Ready:', service ? '✅' : '❌');
    console.log('Service ID:', ORDER_EMAIL_CONFIG.serviceId);
    console.log('Template ID:', ORDER_EMAIL_CONFIG.templateId);
    console.log('Public Key:', ORDER_EMAIL_CONFIG.publicKey ? '✅ Set' : '❌ Missing');

    return emailJSReady && service;
};

// Setup EmailJS with correct credentials
function setupOrderEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(ORDER_EMAIL_CONFIG.publicKey);
        console.log('✅ EmailJS initialized for order emails');
        console.log('📧 Service ID:', ORDER_EMAIL_CONFIG.serviceId);
        console.log('📝 Template ID:', ORDER_EMAIL_CONFIG.templateId);
        return true;
    } else {
        console.warn('⚠️ EmailJS library not loaded');
        return false;
    }
}

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Setup EmailJS first
    setupOrderEmailJS();

    // Then initialize service
    initializeOrderEmailService();
    console.log('📧 Order Email Service ready');
});

console.log('✅ Order Email Service loaded successfully');
