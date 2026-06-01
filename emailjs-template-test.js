// EMAILJS TEMPLATE TEST
// This will test your EmailJS template with minimal parameters

// Test with minimal parameters to check template
async function testEmailJSTemplate() {
    console.log('🧪 Testing EmailJS template with minimal parameters...');
    
    try {
        // Initialize EmailJS
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not loaded');
        }
        
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        console.log('✅ EmailJS initialized');
        
        // Test with minimal parameters first
        const minimalParams = {
            to_name: 'Test User',
            to_email: 'test@example.com',
            message: 'This is a test message'
        };
        
        console.log('📧 Testing with minimal parameters:', minimalParams);
        
        const response = await emailjs.send('service_2ta486j', 'template_welcome', minimalParams);
        
        console.log('✅ Template test successful:', response);
        return { success: true, response: response };
        
    } catch (error) {
        console.error('❌ Template test failed:');
        console.error('❌ Error status:', error.status);
        console.error('❌ Error text:', error.text);
        console.error('❌ Error message:', error.message);
        console.error('❌ Full error:', error);
        
        return { success: false, error: error };
    }
}

// Test with your actual email
async function testWithRealEmail(email) {
    console.log('🧪 Testing with real email:', email);
    
    try {
        // Initialize EmailJS
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        
        // Simple parameters
        const params = {
            to_name: 'Real Test User',
            to_email: email,
            message: 'This is a real test email from VK Furniture. If you receive this, the email system is working!'
        };
        
        console.log('📧 Sending to real email with params:', params);
        
        const response = await emailjs.send('service_2ta486j', 'template_welcome', params);
        
        console.log('✅ Real email test successful:', response);
        console.log('📬 Check your inbox at:', email);
        
        return { success: true, response: response };
        
    } catch (error) {
        console.error('❌ Real email test failed:');
        console.error('❌ Error details:', error);
        
        return { success: false, error: error };
    }
}

// Check EmailJS service status
async function checkEmailJSService() {
    console.log('🔍 Checking EmailJS service status...');
    
    try {
        // Try to send with invalid template to check service
        await emailjs.send('service_2ta486j', 'invalid_template', {});
    } catch (error) {
        if (error.status === 404 && error.text.includes('template')) {
            console.log('✅ Service exists but template not found (expected)');
            return { serviceExists: true, templateExists: false };
        } else if (error.status === 401) {
            console.log('❌ Service authentication failed');
            return { serviceExists: false, authFailed: true };
        } else {
            console.log('❌ Service check failed:', error);
            return { serviceExists: false, error: error };
        }
    }
}

// Diagnose EmailJS configuration
async function diagnoseEmailJS() {
    console.log('🔍 EMAILJS DIAGNOSIS');
    console.log('===================');
    
    // Check library
    if (typeof emailjs === 'undefined') {
        console.log('❌ EmailJS library not loaded');
        return;
    } else {
        console.log('✅ EmailJS library loaded');
    }
    
    // Check service
    console.log('📧 Checking service: service_2ta486j');
    const serviceCheck = await checkEmailJSService();
    
    if (serviceCheck.serviceExists) {
        console.log('✅ EmailJS service exists');
    } else {
        console.log('❌ EmailJS service issue:', serviceCheck);
        return;
    }
    
    // Check template with minimal params
    console.log('📝 Testing template: template_welcome');
    const templateTest = await testEmailJSTemplate();
    
    if (templateTest.success) {
        console.log('✅ Template test successful');
        console.log('🎉 EmailJS configuration is working!');
        return true;
    } else {
        console.log('❌ Template test failed');
        
        // Analyze the error
        const error = templateTest.error;
        
        if (error.status === 422) {
            console.log('💡 Template parameter error - your template might need different variables');
            console.log('💡 Check your EmailJS template and ensure it uses: {{to_name}}, {{to_email}}, {{message}}');
        } else if (error.status === 404) {
            console.log('💡 Template not found - check template ID: template_welcome');
        } else {
            console.log('💡 Unknown error:', error);
        }
        
        return false;
    }
}

// Create a working template suggestion
function suggestTemplateContent() {
    console.log('📝 SUGGESTED EMAILJS TEMPLATE CONTENT');
    console.log('====================================');
    console.log('');
    console.log('Subject: Welcome to VK Furniture, {{to_name}}!');
    console.log('');
    console.log('Content:');
    console.log('Dear {{to_name}},');
    console.log('');
    console.log('{{message}}');
    console.log('');
    console.log('Best regards,');
    console.log('VK Furniture Team');
    console.log('');
    console.log('====================================');
    console.log('💡 Make sure your EmailJS template uses exactly these variables:');
    console.log('   - {{to_name}}');
    console.log('   - {{to_email}}');
    console.log('   - {{message}}');
}

// Make functions globally available
window.testEmailJSTemplate = testEmailJSTemplate;
window.testWithRealEmail = testWithRealEmail;
window.diagnoseEmailJS = diagnoseEmailJS;
window.suggestTemplateContent = suggestTemplateContent;

// Auto-run diagnosis
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔍 EmailJS Template Test loaded');
        console.log('💡 Run: diagnoseEmailJS() to check your configuration');
        console.log('💡 Run: testWithRealEmail("your-email@gmail.com") to test');
    }, 3000);
});
