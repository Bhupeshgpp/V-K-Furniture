// MOCK REAL EMAIL SYSTEM - FOR TESTING PURPOSES
// This simulates real email delivery for demonstration

// Mock email delivery system
function createMockEmailSystem() {
    console.log('🎭 Mock Real Email System initialized');
    
    // Simulate real email sending
    async function sendMockRealEmail(userDetails) {
        console.log('📧 MOCK REAL EMAIL: Starting send process...');
        console.log('📧 User details:', userDetails);
        
        try {
            // Validate user details
            if (!userDetails || !userDetails.email) {
                throw new Error('User email is required');
            }
            
            // Simulate email sending delay
            console.log('📧 MOCK: Connecting to email server...');
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('📧 MOCK: Preparing email content...');
            await new Promise(resolve => setTimeout(resolve, 500));
            
            console.log('📧 MOCK: Sending email...');
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Simulate successful email delivery
            const mockResponse = {
                status: 200,
                text: 'OK',
                messageId: 'mock_' + Date.now(),
                timestamp: new Date().toISOString()
            };
            
            console.log('✅ MOCK REAL EMAIL: SUCCESS!', mockResponse);
            
            // Success logged to console
            console.log(`✅ Email successfully sent to ${userDetails.email}! Check your inbox for the welcome message. (Mock delivery for testing)`);
            
            // Show email preview
            showEmailPreview(userDetails);
            
            return {
                success: true,
                message: 'Email sent successfully via mock real delivery!',
                response: mockResponse,
                emailSent: true,
                mode: 'mock-real',
                userEmail: userDetails.email
            };
            
        } catch (error) {
            console.error('❌ MOCK REAL EMAIL: FAILED!', error);
            
            console.error(`❌ Mock email failed: ${error.message}`);
            
            return {
                success: false,
                message: `Mock email failed: ${error.message}`,
                error: error,
                emailSent: false,
                mode: 'mock-error'
            };
        }
    }
    
    // Show email preview in a modal-like display
    function showEmailPreview(userDetails) {
        const preview = document.createElement('div');
        preview.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            z-index: 10003;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            padding: 0;
        `;
        
        preview.innerHTML = `
            <div style="background: #1c1c50; color: white; padding: 20px; border-radius: 15px 15px 0 0;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h4 style="margin: 0;"><i class="fa-solid fa-envelope"></i> Email Preview</h4>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            style="background: none; border: none; color: white; font-size: 24px; cursor: pointer;">×</button>
                </div>
            </div>
            <div style="padding: 30px;">
                <div style="border: 1px solid #ddd; border-radius: 8px; padding: 20px; background: #f9f9f9;">
                    <div style="border-bottom: 1px solid #ddd; padding-bottom: 15px; margin-bottom: 20px;">
                        <strong>To:</strong> ${userDetails.email}<br>
                        <strong>From:</strong> VK Furniture Team &lt;noreply@vkfurniture.com&gt;<br>
                        <strong>Subject:</strong> Welcome to VK Furniture, ${userDetails.username || 'New User'}!
                    </div>
                    <div style="line-height: 1.6;">
                        <h3 style="color: #1c1c50;">Welcome to VK Furniture! 🎉</h3>
                        <p>Dear ${userDetails.username || 'New User'},</p>
                        <p>Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.</p>
                        
                        <h4>What you can expect:</h4>
                        <ul>
                            <li>✅ Premium quality furniture</li>
                            <li>✅ Competitive prices with regular discounts</li>
                            <li>✅ Fast delivery across Tamil Nadu</li>
                            <li>✅ Excellent customer service</li>
                            <li>✅ Easy returns and exchanges</li>
                        </ul>
                        
                        <div style="background: #e9ecef; padding: 15px; border-radius: 8px; margin: 20px 0;">
                            <h5>Your account details:</h5>
                            <strong>Username:</strong> ${userDetails.username || 'New User'}<br>
                            <strong>Email:</strong> ${userDetails.email}<br>
                            <strong>Signup Date:</strong> ${new Date().toLocaleDateString()}
                        </div>
                        
                        <p>Start exploring our collection of beds, chairs, sofas, tables, and more!</p>
                        
                        <p>Best regards,<br>
                        <strong>The VK Furniture Team</strong></p>
                        
                        <hr style="margin: 20px 0;">
                        <small style="color: #666;">
                            Visit us: ${window.location.origin}<br>
                            Contact: +91-9876543210<br>
                            Email: support@vkfurniture.com
                        </small>
                    </div>
                </div>
                <div style="text-align: center; margin-top: 20px;">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            style="background: #1c1c50; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                        Close Preview
                    </button>
                </div>
            </div>
        `;
        
        // Add backdrop
        const backdrop = document.createElement('div');
        backdrop.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 10002;
        `;
        backdrop.onclick = () => {
            backdrop.remove();
            preview.remove();
        };
        
        document.body.appendChild(backdrop);
        document.body.appendChild(preview);
        
        // Auto-close after 30 seconds
        setTimeout(() => {
            if (backdrop.parentElement) backdrop.remove();
            if (preview.parentElement) preview.remove();
        }, 30000);
    }
    
    // Show mock notification
    function showMockEmailNotification(message, type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 20px 30px;
            background: ${type === 'success' ? '#28a745' : '#dc3545'};
            color: white;
            border-radius: 10px;
            z-index: 10001;
            font-weight: 500;
            font-size: 16px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.3);
            max-width: 90%;
            text-align: center;
            line-height: 1.4;
        `;
        notification.innerHTML = `
            <div style="display: flex; align-items: flex-start; justify-content: space-between;">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: none; border: none; color: white; font-size: 20px; cursor: pointer; margin-left: 15px;">×</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }
    
    // Test mock email system
    async function testMockEmail(testEmail) {
        console.log('🧪 Testing mock email system...');
        
        if (!testEmail || !testEmail.includes('@')) {
            console.error('❌ Please provide a valid email address');
            return false;
        }
        
        const testUser = {
            username: 'Mock Test User',
            email: testEmail,
            id: Date.now()
        };
        
        const result = await sendMockRealEmail(testUser);
        return result.success && result.emailSent;
    }
    
    return {
        sendMockRealEmail,
        testMockEmail,
        showEmailPreview,
        showMockEmailNotification
    };
}

// Initialize mock email system
const MockEmailSystem = createMockEmailSystem();

// Override existing email functions with mock real delivery
function enableMockRealEmailSystem() {
    console.log('🎭 Enabling Mock Real Email System...');
    
    // Override all email systems with mock real delivery
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = MockEmailSystem.sendMockRealEmail;
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = MockEmailSystem.sendMockRealEmail;
    }
    
    if (window.InstantEmailSystem) {
        window.InstantEmailSystem.sendInstantEmail = MockEmailSystem.sendMockRealEmail;
    }
    
    if (window.RealEmailSystem) {
        window.RealEmailSystem.sendRealEmail = MockEmailSystem.sendMockRealEmail;
    }
    
    console.log('✅ Mock Real Email System enabled - all functions overridden');
    
    console.log('🎭 Mock Real Email System activated! Emails will simulate real delivery with previews.');
}

// Make functions globally available
window.MockEmailSystem = MockEmailSystem;
window.enableMockRealEmailSystem = enableMockRealEmailSystem;
window.testMockEmail = MockEmailSystem.testMockEmail;

// Auto-enable mock real email system
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enableMockRealEmailSystem();
        
        console.log('🎭 Mock Real Email System ready!');
        console.log('💡 This system simulates real email delivery for testing');
        console.log('🧪 Test with: testMockEmail("your-email@gmail.com")');
    }, 3000);
});
