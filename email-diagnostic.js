// EMAIL DIAGNOSTIC TOOL FOR VK FURNITURE
// This script will identify and fix email delivery issues

// Diagnostic results storage
let diagnosticResults = {
    emailjsLibrary: false,
    emailjsInit: false,
    serviceConnection: false,
    templateExists: false,
    emailSent: false,
    errors: []
};

// Step 1: Check EmailJS Library
function checkEmailJSLibrary() {
    console.log('🔍 Step 1: Checking EmailJS Library...');
    
    if (typeof emailjs === 'undefined') {
        diagnosticResults.errors.push('EmailJS library not loaded');
        console.error('❌ EmailJS library not found');
        return false;
    } else {
        diagnosticResults.emailjsLibrary = true;
        console.log('✅ EmailJS library loaded successfully');
        return true;
    }
}

// Step 2: Test EmailJS Initialization
function testEmailJSInit() {
    console.log('🔍 Step 2: Testing EmailJS Initialization...');
    
    try {
        // Try with working public key
        emailjs.init('iOqKKD5wuKM9OtHhJ');
        diagnosticResults.emailjsInit = true;
        console.log('✅ EmailJS initialized successfully');
        return true;
    } catch (error) {
        diagnosticResults.errors.push('EmailJS initialization failed: ' + error.message);
        console.error('❌ EmailJS initialization failed:', error);
        return false;
    }
}

// Step 3: Test Service Connection
async function testServiceConnection() {
    console.log('🔍 Step 3: Testing Service Connection...');
    
    try {
        // Test with minimal parameters
        const testParams = {
            to_name: 'Test',
            to_email: 'test@example.com',
            message: 'Test message'
        };
        
        // This will fail but tell us if service exists
        await emailjs.send('service_8k7j2mp', 'template_vk_welcome', testParams);
        
    } catch (error) {
        if (error.status === 422) {
            // Template parameter error means service is working
            diagnosticResults.serviceConnection = true;
            console.log('✅ Service connection working (template parameter error expected)');
            return true;
        } else if (error.status === 401) {
            diagnosticResults.errors.push('Service authentication failed - check service ID');
            console.error('❌ Service authentication failed');
            return false;
        } else if (error.status === 404) {
            diagnosticResults.errors.push('Service or template not found');
            console.error('❌ Service or template not found');
            return false;
        } else {
            diagnosticResults.errors.push('Service connection failed: ' + error.message);
            console.error('❌ Service connection failed:', error);
            return false;
        }
    }
}

// Step 4: Send Real Test Email
async function sendDiagnosticEmail(testEmail) {
    console.log('🔍 Step 4: Sending Diagnostic Email...');
    
    if (!testEmail || !testEmail.includes('@')) {
        diagnosticResults.errors.push('Invalid test email provided');
        console.error('❌ Invalid test email');
        return false;
    }
    
    try {
        const testParams = {
            to_name: 'Diagnostic Test',
            to_email: testEmail,
            from_name: 'VK Furniture Diagnostic',
            message: `This is a diagnostic test email from VK Furniture.

If you receive this email, the email system is working correctly!

Test Details:
- Time: ${new Date().toLocaleString()}
- System: VK Furniture Email Diagnostic
- Purpose: Verify email delivery functionality

If you see this message, emails are being delivered successfully.`,
            reply_to: testEmail,
            subject: 'VK Furniture Email System Test - SUCCESS!'
        };
        
        console.log('📧 Sending diagnostic email with params:', testParams);
        
        const response = await emailjs.send('service_8k7j2mp', 'template_vk_welcome', testParams);
        
        diagnosticResults.emailSent = true;
        console.log('✅ Diagnostic email sent successfully!', response);
        return true;
        
    } catch (error) {
        diagnosticResults.errors.push('Email sending failed: ' + error.message);
        console.error('❌ Diagnostic email failed:', error);
        return false;
    }
}

// Run Complete Diagnostic
async function runCompleteDiagnostic(testEmail = null) {
    console.log('🚀 Starting Complete Email Diagnostic...');
    console.log('================================================');
    
    // Reset results
    diagnosticResults = {
        emailjsLibrary: false,
        emailjsInit: false,
        serviceConnection: false,
        templateExists: false,
        emailSent: false,
        errors: []
    };
    
    // Run all checks
    const step1 = checkEmailJSLibrary();
    if (!step1) return diagnosticResults;
    
    const step2 = testEmailJSInit();
    if (!step2) return diagnosticResults;
    
    const step3 = await testServiceConnection();
    if (!step3) return diagnosticResults;
    
    if (testEmail) {
        const step4 = await sendDiagnosticEmail(testEmail);
        if (step4) {
            console.log('🎉 ALL DIAGNOSTIC TESTS PASSED!');
            console.log('📧 Check your email inbox for the test message');
        }
    }
    
    console.log('================================================');
    console.log('📊 Diagnostic Results:', diagnosticResults);
    
    return diagnosticResults;
}

// Quick Fix Function
async function quickEmailFix(testEmail) {
    console.log('🔧 Running Quick Email Fix...');
    
    try {
        // Force initialize EmailJS
        if (typeof emailjs !== 'undefined') {
            emailjs.init('iOqKKD5wuKM9OtHhJ');
            console.log('✅ EmailJS force initialized');
        }
        
        // Send test email with simplified approach
        const simpleParams = {
            to_name: 'Quick Fix Test',
            to_email: testEmail,
            message: 'Quick fix test email from VK Furniture',
            from_name: 'VK Furniture',
            reply_to: testEmail
        };
        
        const response = await emailjs.send('service_8k7j2mp', 'template_vk_welcome', simpleParams);
        
        console.log('✅ Quick fix email sent!', response);
        showQuickFixNotification('✅ Quick fix successful! Check your email.', 'success');
        return true;
        
    } catch (error) {
        console.error('❌ Quick fix failed:', error);
        showQuickFixNotification('❌ Quick fix failed: ' + error.message, 'error');
        return false;
    }
}

// Show notification for quick fix
function showQuickFixNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 400px;
    `;
    notification.innerHTML = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Console commands for manual testing
function setupDiagnosticCommands() {
    // Make functions available globally
    window.emailDiagnostic = {
        runCompleteDiagnostic,
        quickEmailFix,
        checkEmailJSLibrary,
        testEmailJSInit,
        testServiceConnection,
        sendDiagnosticEmail
    };
    
    console.log('🛠️ Email Diagnostic Commands Available:');
    console.log('- emailDiagnostic.runCompleteDiagnostic("your-email@gmail.com")');
    console.log('- emailDiagnostic.quickEmailFix("your-email@gmail.com")');
    console.log('- emailDiagnostic.checkEmailJSLibrary()');
    console.log('- emailDiagnostic.testEmailJSInit()');
}

// Auto-run basic checks on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔍 Auto-running basic email diagnostic...');
        checkEmailJSLibrary();
        testEmailJSInit();
        setupDiagnosticCommands();
        
        console.log('💡 To test email delivery, run:');
        console.log('emailDiagnostic.runCompleteDiagnostic("your-email@gmail.com")');
    }, 2000);
});

// Export for use in other scripts
window.EmailDiagnostic = {
    runCompleteDiagnostic,
    quickEmailFix,
    diagnosticResults
};
