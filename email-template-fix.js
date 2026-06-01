// EMAIL TEMPLATE FIX
// This will test different parameter combinations to find what works with your template

// Test different parameter combinations
async function testParameterCombinations(email) {
    console.log('🧪 Testing different parameter combinations for:', email);
    
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS library not loaded');
        return;
    }
    
    emailjs.init('e4xxCrdSD3xJ1ZTPA');
    
    // Different parameter combinations to test
    const parameterTests = [
        {
            name: 'Standard EmailJS',
            params: {
                to_name: 'Test User',
                to_email: email,
                message: 'Test message 1'
            }
        },
        {
            name: 'Alternative email field',
            params: {
                to_name: 'Test User',
                user_email: email,
                message: 'Test message 2'
            }
        },
        {
            name: 'Simple email field',
            params: {
                to_name: 'Test User',
                email: email,
                message: 'Test message 3'
            }
        },
        {
            name: 'Multiple email fields',
            params: {
                to_name: 'Test User',
                to_email: email,
                user_email: email,
                email: email,
                message: 'Test message 4'
            }
        },
        {
            name: 'Gmail template format',
            params: {
                name: 'Test User',
                email: email,
                message: 'Test message 5'
            }
        },
        {
            name: 'Contact form format',
            params: {
                from_name: 'Test User',
                from_email: email,
                message: 'Test message 6'
            }
        }
    ];
    
    console.log('🔍 Testing', parameterTests.length, 'parameter combinations...');
    
    for (let i = 0; i < parameterTests.length; i++) {
        const test = parameterTests[i];
        console.log(`\n📧 Test ${i + 1}: ${test.name}`);
        console.log('Parameters:', test.params);
        
        try {
            const response = await emailjs.send('service_2ta486j', 'template_welcome', test.params);
            console.log('✅ SUCCESS with', test.name);
            console.log('Response:', response);
            
            // If successful, save this combination
            window.workingEmailParams = test.params;
            window.workingEmailFormat = test.name;
            
            console.log('🎉 FOUND WORKING COMBINATION!');
            console.log('Format:', test.name);
            console.log('Parameters:', test.params);
            
            return {
                success: true,
                format: test.name,
                params: test.params,
                response: response
            };
            
        } catch (error) {
            console.log('❌ Failed with', test.name);
            console.log('Error:', error.status, error.text);
        }
        
        // Wait a bit between tests
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log('❌ No working parameter combination found');
    return { success: false };
}

// Create working email function based on successful test
function createWorkingEmailFunction(workingFormat, workingParams) {
    console.log('🔧 Creating working email function based on:', workingFormat);
    
    window.sendWorkingEmail = async function(userEmail, userName = 'User') {
        console.log('📧 Sending email with working format:', workingFormat);
        
        try {
            emailjs.init('e4xxCrdSD3xJ1ZTPA');
            
            // Create parameters based on working format
            let params = {};
            
            if (workingFormat === 'Standard EmailJS') {
                params = {
                    to_name: userName,
                    to_email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            } else if (workingFormat === 'Alternative email field') {
                params = {
                    to_name: userName,
                    user_email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            } else if (workingFormat === 'Simple email field') {
                params = {
                    to_name: userName,
                    email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            } else if (workingFormat === 'Multiple email fields') {
                params = {
                    to_name: userName,
                    to_email: userEmail,
                    user_email: userEmail,
                    email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            } else if (workingFormat === 'Gmail template format') {
                params = {
                    name: userName,
                    email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            } else if (workingFormat === 'Contact form format') {
                params = {
                    from_name: userName,
                    from_email: userEmail,
                    message: `Dear ${userName}, Welcome to VK Furniture! Thank you for joining us.`
                };
            }
            
            console.log('📧 Sending with working parameters:', params);
            
            const response = await emailjs.send('service_2ta486j', 'template_welcome', params);
            
            console.log('✅ Working email sent successfully!');
            console.log('📬 Email sent to:', userEmail);
            
            return {
                success: true,
                message: 'Email sent successfully!',
                response: response
            };
            
        } catch (error) {
            console.error('❌ Working email failed:', error);
            return {
                success: false,
                message: error.message || 'Email sending failed',
                error: error
            };
        }
    };
    
    // Override all email systems with working function
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = (user) => window.sendWorkingEmail(user.email, user.username);
    }
    
    if (window.sendSignupEmail) {
        window.sendSignupEmail = (user) => window.sendWorkingEmail(user.email, user.username);
    }
    
    console.log('✅ Working email function created and enabled');
}

// Auto-test and fix
async function autoFixEmailTemplate(testEmail) {
    console.log('🔧 Auto-fixing email template for:', testEmail);
    
    const result = await testParameterCombinations(testEmail);
    
    if (result.success) {
        console.log('🎉 Found working email format!');
        createWorkingEmailFunction(result.format, result.params);
        
        // Test the working function
        console.log('🧪 Testing working function...');
        const testResult = await window.sendWorkingEmail(testEmail, 'Auto Fix Test');
        
        if (testResult.success) {
            console.log('✅ AUTO-FIX SUCCESSFUL!');
            console.log('📧 Email system is now working');
            console.log('📬 Check your inbox:', testEmail);
            return true;
        } else {
            console.log('❌ Auto-fix test failed:', testResult.message);
            return false;
        }
    } else {
        console.log('❌ Could not find working parameter combination');
        console.log('💡 Your EmailJS template might need manual configuration');
        return false;
    }
}

// Quick fix command
window.fixEmailTemplate = function(email) {
    if (!email) {
        console.log('❌ Usage: fixEmailTemplate("your-email@gmail.com")');
        return;
    }
    
    console.log('🚀 Starting email template fix...');
    return autoFixEmailTemplate(email);
};

// Make functions available
window.testParameterCombinations = testParameterCombinations;
window.autoFixEmailTemplate = autoFixEmailTemplate;

// Auto-run fix
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔧 Email Template Fix loaded');
        console.log('💡 Run: fixEmailTemplate("your-email@gmail.com") to auto-fix');
    }, 1000);
});
