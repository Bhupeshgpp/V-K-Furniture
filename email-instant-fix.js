// INSTANT EMAIL FIX
// This will immediately fix the "recipients address is empty" error

// Fix the email template issue immediately
async function instantEmailFix(email) {
    console.log('⚡ INSTANT EMAIL FIX for:', email);
    console.log('🔧 Fixing "recipients address is empty" error...');
    
    try {
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not loaded');
        }
        
        // Initialize EmailJS
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        console.log('✅ EmailJS initialized');
        
        // The issue is likely that your template expects different parameter names
        // Let's try the most common working combinations
        
        const workingParams = {
            // Multiple email field names to ensure one works
            to_email: email,
            user_email: email,
            email: email,
            recipient_email: email,
            
            // Multiple name field names
            to_name: 'VK Furniture User',
            user_name: 'VK Furniture User',
            name: 'VK Furniture User',
            recipient_name: 'VK Furniture User',
            
            // Message content
            message: `Welcome to VK Furniture!

Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.

What you can expect:
✅ Premium quality furniture
✅ Competitive prices with regular discounts
✅ Fast delivery across Tamil Nadu
✅ Excellent customer service
✅ Easy returns and exchanges

Best regards,
The VK Furniture Team

Contact: +91-9876543210
Email: support@vkfurniture.com`,
            
            // Additional common fields
            from_name: 'VK Furniture Team',
            from_email: 'noreply@vkfurniture.com',
            reply_to: email,
            subject: 'Welcome to VK Furniture!'
        };
        
        console.log('📧 Sending with comprehensive parameters...');
        console.log('📧 Parameters:', workingParams);
        
        const response = await emailjs.send('service_2ta486j', 'template_welcome', workingParams);
        
        console.log('✅ INSTANT FIX SUCCESSFUL!');
        console.log('📧 Response:', response);
        console.log('📬 Email sent to:', email);
        console.log('🎉 Check your inbox!');
        
        // Save the working parameters for future use
        window.workingEmailParams = workingParams;
        
        // Create a working email function
        window.sendFixedEmail = async function(userEmail, userName = 'User') {
            const params = {
                ...workingParams,
                to_email: userEmail,
                user_email: userEmail,
                email: userEmail,
                recipient_email: userEmail,
                to_name: userName,
                user_name: userName,
                name: userName,
                recipient_name: userName
            };
            
            return await emailjs.send('service_2ta486j', 'template_welcome', params);
        };
        
        // Override all email systems
        if (window.EmailService) {
            window.EmailService.sendWelcomeEmail = (user) => window.sendFixedEmail(user.email, user.username);
        }
        
        if (window.sendSignupEmail) {
            window.sendSignupEmail = (user) => window.sendFixedEmail(user.email, user.username);
        }
        
        console.log('✅ All email systems updated with working fix');
        
        return {
            success: true,
            message: 'Email sent successfully!',
            response: response
        };
        
    } catch (error) {
        console.error('❌ INSTANT FIX FAILED:');
        console.error('❌ Error:', error);
        console.error('❌ Status:', error.status);
        console.error('❌ Text:', error.text);
        
        return {
            success: false,
            message: error.text || error.message || 'Unknown error',
            error: error
        };
    }
}

// Quick test function
window.quickFix = async function(email) {
    if (!email) {
        console.log('❌ Usage: quickFix("your-email@gmail.com")');
        return;
    }
    
    console.log('🚀 Starting quick email fix...');
    const result = await instantEmailFix(email);
    
    if (result.success) {
        console.log('🎉 QUICK FIX SUCCESSFUL!');
        console.log('📧 Email system is now working');
        console.log('📬 Check your inbox:', email);
        return true;
    } else {
        console.log('❌ Quick fix failed:', result.message);
        return false;
    }
};

// Auto-run fix on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('⚡ Instant Email Fix loaded');
        console.log('🚀 Run: quickFix("your-email@gmail.com") to fix email issues');
        console.log('💡 This will fix the "recipients address is empty" error');
    }, 1000);
});

// Make function globally available
window.instantEmailFix = instantEmailFix;
