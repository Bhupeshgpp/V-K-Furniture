// DIRECT FIX FOR "recipients address is empty" ERROR
// This fixes the specific EmailJS template configuration issue

console.log('🔧 Loading direct fix for EmailJS template...');

// The fix: Your EmailJS template needs the recipient email in the "To" field
// Most EmailJS templates expect the email in a specific format

async function sendEmailWithCorrectFormat(email, name = 'User') {
    console.log('📧 DIRECT FIX: Sending email with correct format...');
    console.log('📧 Email:', email);
    console.log('📧 Name:', name);
    
    try {
        // Initialize EmailJS
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not loaded');
        }
        
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        console.log('✅ EmailJS initialized');
        
        // SOLUTION: Use the correct parameter format for EmailJS templates
        // The key is that EmailJS templates often expect specific field names
        const correctParams = {
            // This is the correct format for most EmailJS templates
            to_name: name,
            to_email: email,
            message: `Dear ${name},

Welcome to VK Furniture! 🎉

Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.

What you can expect:
✅ Premium quality furniture  
✅ Competitive prices with regular discounts
✅ Fast delivery across Tamil Nadu
✅ Excellent customer service
✅ Easy returns and exchanges

Your account details:
Username: ${name}
Email: ${email}
Signup Date: ${new Date().toLocaleDateString()}

Start exploring our collection of beds, chairs, sofas, tables, and more!

Best regards,
The VK Furniture Team

Visit us: https://vkfurniture.com
Contact: +91-9876543210
Email: support@vkfurniture.com`,
            from_name: 'VK Furniture Team',
            reply_to: 'support@vkfurniture.com'
        };
        
        console.log('📧 Using correct EmailJS format...');
        console.log('📧 Parameters:', correctParams);
        
        // Send with correct format
        const response = await emailjs.send('service_2ta486j', 'template_welcome', correctParams);
        
        console.log('✅ DIRECT FIX SUCCESSFUL!');
        console.log('📧 Response:', response);
        console.log('📬 Email sent to:', email);
        console.log('🎉 Check your inbox!');
        
        return {
            success: true,
            message: 'Email sent successfully with direct fix!',
            response: response,
            emailSent: true
        };
        
    } catch (error) {
        console.error('❌ DIRECT FIX FAILED:');
        console.error('❌ Error status:', error.status);
        console.error('❌ Error text:', error.text);
        console.error('❌ Error message:', error.message);
        console.error('❌ Full error:', error);
        
        // If still getting the same error, the template configuration needs to be checked
        if (error.status === 422 && error.text.includes('recipients address is empty')) {
            console.error('💡 SOLUTION NEEDED: Your EmailJS template configuration needs to be updated');
            console.error('💡 Go to your EmailJS dashboard and check the template settings');
            console.error('💡 Make sure the "To" field in your template is set to: {{to_email}}');
        }
        
        return {
            success: false,
            message: error.text || error.message || 'Email sending failed',
            error: error,
            emailSent: false
        };
    }
}

// Override all email systems with the direct fix
function enableDirectFix() {
    console.log('🔧 Enabling direct fix for all email systems...');
    
    // Create the fixed email function
    window.sendDirectFixEmail = async function(user) {
        if (!user || !user.email) {
            console.error('❌ Invalid user data');
            return { success: false, message: 'Invalid user data' };
        }
        
        return await sendEmailWithCorrectFormat(user.email, user.username || 'New User');
    };
    
    // Override all email systems
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = window.sendDirectFixEmail;
        console.log('✅ EmailService overridden with direct fix');
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = window.sendDirectFixEmail;
        console.log('✅ DirectEmailSystem overridden with direct fix');
    }
    
    if (window.InstantEmailSystem) {
        window.InstantEmailSystem.sendInstantEmail = window.sendDirectFixEmail;
        console.log('✅ InstantEmailSystem overridden with direct fix');
    }
    
    if (window.FixedEmailSystem) {
        window.FixedEmailSystem.sendFixedEmail = window.sendDirectFixEmail;
        console.log('✅ FixedEmailSystem overridden with direct fix');
    }
    
    if (window.sendSignupEmail) {
        window.sendSignupEmail = window.sendDirectFixEmail;
        console.log('✅ sendSignupEmail overridden with direct fix');
    }
    
    console.log('✅ All email systems now use direct fix');
}

// Test function
window.testDirectFix = async function(email) {
    if (!email) {
        console.log('❌ Usage: testDirectFix("your-email@gmail.com")');
        return;
    }
    
    console.log('🧪 Testing direct fix...');
    const result = await sendEmailWithCorrectFormat(email, 'Direct Fix Test');
    
    if (result.success) {
        console.log('🎉 DIRECT FIX TEST SUCCESSFUL!');
        console.log('📬 Check your inbox:', email);
        return true;
    } else {
        console.log('❌ Direct fix test failed:', result.message);
        
        // Provide specific guidance
        if (result.error && result.error.status === 422) {
            console.log('');
            console.log('🔧 TEMPLATE CONFIGURATION NEEDED:');
            console.log('1. Go to https://dashboard.emailjs.com/');
            console.log('2. Click on "Email Templates"');
            console.log('3. Find your "template_welcome" template');
            console.log('4. Edit the template');
            console.log('5. In the "To" field, make sure it says: {{to_email}}');
            console.log('6. In the "Subject" field, you can use: Welcome {{to_name}}!');
            console.log('7. In the message body, you can use: {{message}}');
            console.log('8. Save the template');
            console.log('9. Try the test again');
            console.log('');
        }
        
        return false;
    }
};

// Auto-enable direct fix
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔧 Direct Email Fix loaded');
        enableDirectFix();
        console.log('🚀 Run: testDirectFix("your-email@gmail.com") to test the fix');
        console.log('💡 This should fix the "recipients address is empty" error');
    }, 500);
});

// Make functions globally available
window.sendEmailWithCorrectFormat = sendEmailWithCorrectFormat;
window.enableDirectFix = enableDirectFix;
