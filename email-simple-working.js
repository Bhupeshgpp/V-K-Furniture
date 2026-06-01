// SIMPLE WORKING EMAIL SYSTEM
// This uses the most basic EmailJS approach to avoid any parameter issues

// Simple email sending function
async function sendSimpleEmail(email, name = 'User') {
    console.log('📧 SIMPLE EMAIL: Starting...');
    console.log('📧 Email:', email);
    console.log('📧 Name:', name);
    
    try {
        // Check EmailJS
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not loaded');
        }
        
        // Initialize
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        console.log('✅ EmailJS initialized');
        
        // Parameters that work with most EmailJS templates
        const params = {
            to_name: name,
            to_email: email,
            user_email: email,  // Alternative email field
            email: email,       // Another common email field
            message: `Welcome to VK Furniture, ${name}! Thank you for joining us.`,
            from_name: 'VK Furniture Team',
            reply_to: email
        };
        
        console.log('📧 Sending with simple params:', params);
        
        // Send email
        const result = await emailjs.send('service_2ta486j', 'template_welcome', params);
        
        console.log('✅ SIMPLE EMAIL SUCCESS!', result);
        console.log('📬 Email sent to:', email);
        
        return {
            success: true,
            message: 'Email sent successfully!',
            result: result
        };
        
    } catch (error) {
        console.error('❌ SIMPLE EMAIL FAILED:');
        console.error('❌ Error:', error);
        
        // Handle specific errors
        let message = 'Email sending failed';
        
        if (error.status === 422) {
            message = 'Template error - check EmailJS template variables';
            console.error('💡 Your template might not have the right variables');
            console.error('💡 Required: {{to_name}}, {{to_email}}, {{message}}');
        } else if (error.status === 404) {
            message = 'Template not found - check template ID';
            console.error('💡 Template "template_welcome" not found');
        } else if (error.status === 401) {
            message = 'Authentication failed - check credentials';
            console.error('💡 Check service ID and public key');
        }
        
        return {
            success: false,
            message: message,
            error: error
        };
    }
}

// Test function
async function testSimpleEmail(email) {
    console.log('🧪 Testing simple email system...');
    
    if (!email || !email.includes('@')) {
        console.error('❌ Please provide a valid email');
        return false;
    }
    
    const result = await sendSimpleEmail(email, 'Test User');
    
    if (result.success) {
        console.log('🎉 Simple email test successful!');
        console.log('📬 Check your inbox:', email);
        return true;
    } else {
        console.log('❌ Simple email test failed:', result.message);
        return false;
    }
}

// Override signup email function with simple version
function enableSimpleEmailForSignup() {
    console.log('🔧 Enabling simple email for signup...');
    
    // Override the signup email function
    window.sendSignupEmail = async function(user) {
        console.log('📧 Sending signup email with simple system...');
        
        if (!user || !user.email) {
            console.error('❌ Invalid user data');
            return { success: false, message: 'Invalid user data' };
        }
        
        const result = await sendSimpleEmail(user.email, user.username || 'New User');
        
        if (result.success) {
            console.log('✅ Signup email sent successfully!');
        } else {
            console.error('❌ Signup email failed:', result.message);
        }
        
        return result;
    };
    
    // Override all other email systems
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = window.sendSignupEmail;
    }
    
    if (window.FixedEmailSystem) {
        window.FixedEmailSystem.sendFixedEmail = window.sendSignupEmail;
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = window.sendSignupEmail;
    }
    
    console.log('✅ Simple email system enabled for signup');
}

// Check if template exists
async function checkTemplate() {
    console.log('🔍 Checking if template exists...');
    
    try {
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        
        // Try with minimal params
        await emailjs.send('service_2ta486j', 'template_welcome', {
            to_name: 'Test',
            to_email: 'test@test.com',
            message: 'Test'
        });
        
        console.log('✅ Template exists and works');
        return true;
        
    } catch (error) {
        console.error('❌ Template check failed:', error);
        
        if (error.status === 422) {
            console.log('⚠️ Template exists but has parameter issues');
            return 'parameter_error';
        } else if (error.status === 404) {
            console.log('❌ Template does not exist');
            return false;
        } else {
            console.log('❌ Other error:', error.status);
            return 'other_error';
        }
    }
}

// Auto-enable simple email system
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(async () => {
        console.log('🔧 Simple Email System Loading...');
        
        // Check template first
        const templateStatus = await checkTemplate();
        
        if (templateStatus === true) {
            console.log('✅ Template is working - enabling simple email system');
            enableSimpleEmailForSignup();
        } else if (templateStatus === 'parameter_error') {
            console.log('⚠️ Template has parameter issues - check your EmailJS template');
            console.log('💡 Your template should use: {{to_name}}, {{to_email}}, {{message}}');
        } else {
            console.log('❌ Template issues detected');
            console.log('💡 Check your EmailJS dashboard for template: template_welcome');
        }
        
        console.log('💡 Test with: testSimpleEmail("your-email@gmail.com")');
        
    }, 2000);
});

// Make functions available globally
window.sendSimpleEmail = sendSimpleEmail;
window.testSimpleEmail = testSimpleEmail;
window.checkTemplate = checkTemplate;
