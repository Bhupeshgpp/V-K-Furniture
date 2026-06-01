# 🔧 Email Troubleshooting Guide - VK Furniture

## 🚨 Email Not Being Sent? Here's How to Fix It

### ✅ **Quick Diagnosis Steps**

#### **1. Check Browser Console**
1. **Open Developer Tools**: Press `F12` or right-click → "Inspect"
2. **Go to Console Tab**: Look for error messages
3. **Look for Email Logs**: Should see messages like:
   - `✅ Direct EmailJS initialized`
   - `📧 Sending direct welcome email to: [email]`
   - `✅ Direct welcome email sent successfully`

#### **2. Verify EmailJS Library**
- **Check Network Tab**: Look for EmailJS library loading
- **Console Check**: Type `typeof emailjs` - should return `"object"`
- **If undefined**: EmailJS library not loaded properly

#### **3. Test Email System**
- **Visit**: `email-test.html` page
- **Enter your email**: Use a real email address
- **Send test email**: Click "Send Welcome Email"
- **Check notifications**: Look for success/error messages

### 🔍 **Common Issues & Solutions**

#### **Issue 1: EmailJS Library Not Loading**
**Symptoms**: Console shows `emailjs is not defined`
**Solution**:
```html
<!-- Make sure this line is in your HTML -->
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
```

#### **Issue 2: Invalid EmailJS Configuration**
**Symptoms**: Error messages about service ID or template ID
**Solution**: Update the configuration in `email-direct.js`:
```javascript
const DIRECT_EMAIL_CONFIG = {
    serviceId: 'your_service_id',        // Replace with your service ID
    publicKey: 'your_public_key',        // Replace with your public key
    templateIds: {
        welcome: 'your_welcome_template', // Replace with your template ID
        login: 'your_login_template'      // Replace with your template ID
    }
};
```

#### **Issue 3: EmailJS Account Not Set Up**
**Symptoms**: 401 Unauthorized errors
**Solution**:
1. **Create EmailJS Account**: Go to [emailjs.com](https://www.emailjs.com/)
2. **Add Email Service**: Connect Gmail, Outlook, etc.
3. **Create Templates**: Set up welcome and login templates
4. **Get Credentials**: Copy service ID and public key

#### **Issue 4: Email Templates Missing**
**Symptoms**: Template not found errors
**Solution**:
1. **Login to EmailJS Dashboard**
2. **Create Email Templates**:
   - **Welcome Template ID**: `template_welcome_vk`
   - **Login Template ID**: `template_login_vk`
3. **Use Template Variables**: Include `{{to_name}}`, `{{to_email}}`, `{{message}}`

#### **Issue 5: Emails Going to Spam**
**Symptoms**: Emails sent but not in inbox
**Solution**:
1. **Check Spam Folder**: Look in junk/spam folder
2. **Verify Sender**: Use proper from email address
3. **Email Content**: Avoid spam trigger words
4. **Domain Reputation**: Use established email service

### 🛠 **Step-by-Step Email Setup**

#### **Step 1: Create EmailJS Account**
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Sign up for free account
3. Verify your email address
4. Login to dashboard

#### **Step 2: Add Email Service**
1. Click "Email Services" in dashboard
2. Click "Add New Service"
3. Choose "Gmail" (recommended)
4. Follow authentication steps
5. Note your **Service ID**

#### **Step 3: Create Email Templates**
1. Click "Email Templates" in dashboard
2. Click "Create New Template"
3. **For Welcome Email**:
   - Template ID: `template_welcome_vk`
   - Subject: `Welcome to VK Furniture, {{to_name}}!`
   - Content: Use variables like `{{to_name}}`, `{{message}}`
4. **For Login Notification**:
   - Template ID: `template_login_vk`
   - Subject: `Login Alert - VK Furniture Account`
   - Content: Use variables like `{{to_name}}`, `{{login_time}}`

#### **Step 4: Get Public Key**
1. Go to "Account" in EmailJS dashboard
2. Copy your **Public Key**
3. Update in `email-direct.js`

#### **Step 5: Update Configuration**
```javascript
// In email-direct.js, update these values:
const DIRECT_EMAIL_CONFIG = {
    serviceId: 'service_YOUR_ID',           // Your service ID
    publicKey: 'YOUR_PUBLIC_KEY',           // Your public key
    templateIds: {
        welcome: 'template_welcome_vk',     // Your welcome template ID
        login: 'template_login_vk'          // Your login template ID
    }
};
```

#### **Step 6: Test Configuration**
1. Open `email-test.html`
2. Enter your email address
3. Send test email
4. Check your inbox (and spam folder)

### 🧪 **Testing & Debugging**

#### **Console Commands for Testing**
```javascript
// Test if EmailJS is loaded
console.log(typeof emailjs);

// Test direct email system
window.DirectEmailSystem.testDirectEmailSystem('your-email@gmail.com');

// Send test welcome email
window.DirectEmailSystem.sendDirectWelcomeEmail({
    username: 'Test User',
    email: 'your-email@gmail.com',
    id: Date.now()
});
```

#### **Network Tab Debugging**
1. **Open Developer Tools** → **Network Tab**
2. **Send test email**
3. **Look for EmailJS requests**:
   - Should see POST request to `api.emailjs.com`
   - Status should be `200 OK`
   - Response should contain success message

#### **Error Code Meanings**
- **401 Unauthorized**: Invalid public key or service ID
- **404 Not Found**: Template ID doesn't exist
- **400 Bad Request**: Invalid template parameters
- **429 Too Many Requests**: Rate limit exceeded

### 🔧 **Advanced Troubleshooting**

#### **Check Email Service Status**
```javascript
// Check current email configuration
console.log(window.DirectEmailSystem);

// Verify EmailJS initialization
emailjs.init('YOUR_PUBLIC_KEY');
console.log('EmailJS initialized');
```

#### **Manual Email Sending**
```javascript
// Send email manually for testing
emailjs.send(
    'service_YOUR_ID',
    'template_welcome_vk',
    {
        to_name: 'Test User',
        to_email: 'your-email@gmail.com',
        message: 'This is a test email'
    }
).then(function(response) {
    console.log('SUCCESS!', response.status, response.text);
}, function(error) {
    console.log('FAILED...', error);
});
```

#### **Template Variable Testing**
Make sure your EmailJS templates include these variables:
- `{{to_name}}` - Recipient's name
- `{{to_email}}` - Recipient's email
- `{{message}}` - Email message content
- `{{from_name}}` - Sender's name
- `{{subject}}` - Email subject

### 📞 **Getting Help**

#### **If Emails Still Not Working**
1. **Check EmailJS Dashboard**: Look for error logs
2. **Verify Account Limits**: Free tier has 200 emails/month
3. **Test with Different Email**: Try Gmail, Yahoo, Outlook
4. **Check Internet Connection**: Ensure stable connection
5. **Browser Issues**: Try different browser or incognito mode

#### **Contact Support**
- **EmailJS Support**: [emailjs.com/docs](https://www.emailjs.com/docs/)
- **VK Furniture Email Issues**: Check console logs and error messages

### ✅ **Success Indicators**

#### **When Emails Are Working Correctly**
- ✅ Console shows: `✅ Direct EmailJS initialized`
- ✅ Console shows: `✅ Direct welcome email sent successfully`
- ✅ Green notification: `🎉 Welcome email sent to [email]! Check your inbox.`
- ✅ Email appears in recipient's inbox within 1-2 minutes
- ✅ No error messages in browser console

#### **Email Content Should Include**
- ✅ Personalized greeting with user's name
- ✅ VK Furniture branding and information
- ✅ Professional formatting and styling
- ✅ Contact information and support details
- ✅ Proper from/reply-to addresses

---

## 🎯 **Quick Fix Checklist**

- [ ] EmailJS library loaded (`typeof emailjs !== 'undefined'`)
- [ ] Valid service ID in configuration
- [ ] Valid public key in configuration
- [ ] Email templates exist in EmailJS dashboard
- [ ] Template IDs match configuration
- [ ] Internet connection working
- [ ] No console errors
- [ ] Test email sent successfully
- [ ] Email received in inbox (check spam folder)

**If all items are checked and emails still not working, the issue is likely with EmailJS account setup or template configuration.**
