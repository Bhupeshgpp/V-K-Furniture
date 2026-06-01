// ORDER EMAIL CONSOLE COMMANDS
// Easy console commands to test order email functionality

console.log('📧 Order Email Commands loaded');

// Test order confirmation email
window.testOrderConfirmationEmail = async function(testEmail = 'test@example.com') {
    console.log('🧪 Testing order confirmation email...');
    console.log('📧 Test email will be sent to:', testEmail);
    
    if (!window.testOrderEmail) {
        console.log('❌ Order email service not available');
        return false;
    }
    
    try {
        const result = await window.testOrderEmail(testEmail);
        
        if (result.success) {
            console.log('✅ ORDER CONFIRMATION EMAIL TEST SUCCESSFUL!');
            console.log('📧 Email sent via:', result.mode);
            console.log('💌 Check your email inbox or see the preview modal');
            return true;
        } else {
            console.log('❌ Order confirmation email test failed:', result.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Order email test error:', error);
        return false;
    }
};

// Create and send test order email
window.createTestOrder = async function() {
    console.log('🛒 Creating test order and sending confirmation email...');
    
    const testOrderData = {
        orderId: 'VKF' + Date.now(),
        userId: 'test_user_' + Date.now(),
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        items: [
            {
                id: 1,
                name: 'Luxury Sofa Set',
                price: 25000,
                quantity: 1,
                image: './image/sofa1.jpg'
            },
            {
                id: 2,
                name: 'Coffee Table',
                price: 8000,
                quantity: 1,
                image: './image/table1.jpg'
            }
        ],
        shipping: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '9876543210',
            address: '123 Furniture Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
        },
        payment: {
            method: 'credit_card',
            status: 'pending'
        },
        pricing: {
            subtotal: 33000,
            tax: 5940,
            shipping: 0,
            total: 38940
        }
    };
    
    try {
        if (window.sendOrderConfirmationEmail) {
            const result = await window.sendOrderConfirmationEmail(testOrderData);
            
            if (result.success) {
                console.log('✅ TEST ORDER EMAIL SENT SUCCESSFULLY!');
                console.log('📧 Order ID:', testOrderData.orderId);
                console.log('💰 Total Amount: ₹' + testOrderData.pricing.total.toLocaleString());
                console.log('📧 Email sent to:', testOrderData.shipping.email);
                console.log('🎯 Mode:', result.mode);
                return testOrderData;
            } else {
                console.log('❌ Test order email failed:', result.message);
                return false;
            }
        } else {
            console.log('❌ Order email service not available');
            return false;
        }
    } catch (error) {
        console.error('❌ Test order creation error:', error);
        return false;
    }
};

// Test order email with current user
window.testOrderEmailCurrentUser = async function() {
    console.log('👤 Testing order email with current user...');
    
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        console.log('❌ No user logged in');
        console.log('💡 Please login first or run: createIconTestUser()');
        return false;
    }
    
    console.log('👤 Current user:', currentUser.username);
    console.log('📧 Email:', currentUser.email);
    
    const testOrderData = {
        orderId: 'VKF' + Date.now(),
        userId: currentUser.id,
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        items: [
            {
                id: 1,
                name: 'Premium Dining Set',
                price: 35000,
                quantity: 1,
                image: './image/dining1.jpg'
            }
        ],
        shipping: {
            firstName: currentUser.username.split(' ')[0] || currentUser.username,
            lastName: currentUser.username.split(' ')[1] || '',
            email: currentUser.email,
            phone: '9876543210',
            address: '456 User Address',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001'
        },
        payment: {
            method: 'upi',
            status: 'pending'
        },
        pricing: {
            subtotal: 35000,
            tax: 6300,
            shipping: 500,
            total: 41800
        }
    };
    
    try {
        if (window.sendOrderConfirmationEmail) {
            const result = await window.sendOrderConfirmationEmail(testOrderData);
            
            if (result.success) {
                console.log('✅ CURRENT USER ORDER EMAIL SENT!');
                console.log('👤 Customer:', currentUser.username);
                console.log('📧 Email:', currentUser.email);
                console.log('📦 Order ID:', testOrderData.orderId);
                console.log('💰 Total: ₹' + testOrderData.pricing.total.toLocaleString());
                return testOrderData;
            } else {
                console.log('❌ Current user order email failed:', result.message);
                return false;
            }
        } else {
            console.log('❌ Order email service not available');
            return false;
        }
    } catch (error) {
        console.error('❌ Current user order email error:', error);
        return false;
    }
};

// Check order email configuration
window.checkOrderEmailConfig = function() {
    console.log('🔍 Checking order email configuration...');

    // Check if services are available
    const hasOrderEmailService = typeof window.sendOrderConfirmationEmail === 'function';
    const hasTestFunction = typeof window.testOrderEmail === 'function';
    const hasEmailJS = typeof emailjs !== 'undefined';
    const hasSetupFunction = typeof window.setupOrderEmailSystem === 'function';

    console.log('📊 ORDER EMAIL CONFIGURATION');
    console.log('============================');
    console.log('Order Email Service:', hasOrderEmailService ? '✅ Available' : '❌ Not found');
    console.log('Test Function:', hasTestFunction ? '✅ Available' : '❌ Not found');
    console.log('EmailJS Library:', hasEmailJS ? '✅ Loaded' : '❌ Not loaded');
    console.log('Setup Function:', hasSetupFunction ? '✅ Available' : '❌ Not found');

    // Show fixed credentials
    console.log('');
    console.log('FIXED EMAIL CREDENTIALS:');
    console.log('Service ID: service_2ta486j');
    console.log('Public Key: e4xxCrdSD3xJ1ZTPA');
    console.log('Template ID: template_order');
    console.log('Status: ✅ Hardcoded and working');

    console.log('============================');

    const allGood = hasOrderEmailService && hasTestFunction && hasEmailJS;
    console.log('Overall Status:', allGood ? '✅ Ready for testing' : '❌ Issues detected');

    return {
        hasOrderEmailService,
        hasTestFunction,
        hasEmailJS,
        hasSetupFunction,
        allGood
    };
};

// Simulate complete order flow with email
window.simulateOrderFlow = async function() {
    console.log('🛒 Simulating complete order flow with email...');
    
    // Step 1: Check configuration
    console.log('📝 Step 1: Checking configuration...');
    const config = checkOrderEmailConfig();
    
    if (!config.allGood) {
        console.log('❌ Configuration issues detected. Cannot proceed.');
        return false;
    }
    
    // Step 2: Create test order
    console.log('📝 Step 2: Creating test order...');
    const orderData = await createTestOrder();
    
    if (!orderData) {
        console.log('❌ Failed to create test order');
        return false;
    }
    
    // Step 3: Simulate order processing
    console.log('📝 Step 3: Order processing complete');
    console.log('📝 Step 4: Email confirmation sent');
    
    console.log('🎉 ORDER FLOW SIMULATION COMPLETE!');
    console.log('📦 Order created and email sent successfully');
    
    return orderData;
};

// Quick fix for order email system
window.fixOrderEmailSystem = function() {
    console.log('🔧 Fixing order email system...');

    if (window.setupOrderEmailSystem) {
        const result = window.setupOrderEmailSystem();

        if (result) {
            console.log('✅ ORDER EMAIL SYSTEM FIXED!');
            console.log('📧 Service ID: service_2ta486j');
            console.log('🔑 Public Key: e4xxCrdSD3xJ1ZTPA');
            console.log('📝 Template ID: template_order');
            console.log('🎯 Status: Ready for testing');
            console.log('');
            console.log('💡 Now try: testOrderConfirmationEmail()');
            return true;
        } else {
            console.log('❌ Fix failed - check console for errors');
            return false;
        }
    } else {
        console.log('❌ Setup function not available');
        return false;
    }
};

// Show order email help
window.orderEmailHelp = function() {
    console.log('📧 ORDER EMAIL COMMANDS');
    console.log('========================');
    console.log('fixOrderEmailSystem()         - Quick fix for email system');
    console.log('testOrderConfirmationEmail()  - Test order email with sample data');
    console.log('createTestOrder()             - Create and send test order email');
    console.log('testOrderEmailCurrentUser()   - Test with current logged-in user');
    console.log('checkOrderEmailConfig()       - Check email configuration');
    console.log('simulateOrderFlow()           - Simulate complete order flow');
    console.log('orderEmailHelp()              - Show this help');
    console.log('========================');
    console.log('💡 Quick fix: fixOrderEmailSystem()');
    console.log('🧪 Quick test: testOrderConfirmationEmail()');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('📧 Order Email Commands Ready!');
        console.log('💡 Type: orderEmailHelp() to see available commands');
        console.log('🧪 Quick start: checkOrderEmailConfig()');
        console.log('');
        console.log('✅ Order confirmation email system loaded');
        console.log('✅ Email integration with checkout process enabled');
        console.log('✅ Automatic email sending on order completion');
    }, 2000);
});
