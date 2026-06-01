# VK Furniture Admin System Guide

## 🔐 Admin System Overview

The VK Furniture e-commerce website now includes a comprehensive admin dashboard system for managing users, orders, products, and analytics. The admin system is completely hidden from regular users and only accessible to authorized administrators.

## 👤 Admin Credentials

### Super Admin
- **Username:** `vkadmin`
- **Email:** `admin@vkfurniture.com`
- **Password:** `VKAdmin@2024!`
- **Role:** Super Admin

### Admin
- **Username:** `DHAYAJAYA1`
- **Email:** `dhayajaya001@gmail.com`
- **Password:** `Dhayanithi`
- **Role:** Admin

## 🚀 How to Access Admin System

### Method 1: Direct URL Access
1. Navigate to: `admin-login.html`
2. Enter admin credentials
3. Click "ADMIN LOGIN"
4. Redirects to admin dashboard

### Method 2: Hidden Access Link
1. Go to the main website (`index.html`)
2. Look for a tiny gear icon (⚙️) in the bottom-right corner
3. Hover over it to make it visible
4. Click to access admin login

### Method 3: Console Commands
Open browser console (F12) and use:
```javascript
// Show admin credentials
showAdminCredentials()

// Quick login as vkadmin
adminQuickLogin()

// Quick login as DHAYAJAYA1
adminLoginDhaya()

// Go to admin dashboard
goToAdminDashboard()

// Check admin status
adminStatus()
```

## 📊 Admin Dashboard Features

### Dashboard Overview
- **Total Users:** Count of registered users
- **Total Orders:** Count of all orders
- **Total Products:** Count of available products
- **Total Revenue:** Sum of all order values
- **Recent Users:** Last 5 registered users
- **Recent Orders:** Last 5 orders placed

### User Management
- View all registered users
- See user details (ID, username, email, signup date)
- Delete users (removes from database and email registry)
- User status tracking

### Order Management
- View all customer orders
- See order details (ID, customer, items, total, date)
- Order status management
- Customer order history

### Product Management
- View all products
- Add new products (placeholder)
- Edit existing products (placeholder)
- Product inventory overview

### Analytics & Reports
- User growth statistics
- Sales performance metrics
- Revenue tracking
- Activity reports

### System Settings
- Admin session information
- Database status
- Export data functionality
- Clear data options (with confirmation)

## 🔒 Security Features

### Authentication
- Secure admin login with username/email and password
- Session-based authentication with 30-minute timeout
- Failed login attempt tracking (max 3 attempts)
- Account lockout for 15 minutes after failed attempts

### Access Control
- Admin-only pages redirect to login if not authenticated
- Session validation on every admin action
- Auto-logout on session expiration
- Admin features hidden from regular users

### Session Management
- Automatic session extension on activity
- Session expiration warnings
- Secure session storage
- Multiple admin user support

## 🧪 Testing the Admin System

### Quick Test Commands
```javascript
// Test admin configuration
testAdminConfig()

// Test admin login functionality
testAdminLogin()

// Test admin access control
testAdminAccess()

// Create test data for dashboard
createAdminTestData()

// Clear admin session
clearAdminSession()
```

### Test Pages
1. **Admin Test Page:** `admin-test.html` - Complete system testing
2. **Admin Login Page:** `admin-login.html` - Login interface
3. **Admin Dashboard:** `admin-dashboard.html` - Main admin interface

## 📁 Admin System Files

### Core Files
- `admin-config.js` - Admin configuration and authentication
- `admin-dashboard.html` - Main admin dashboard interface
- `admin-dashboard.js` - Dashboard functionality and data management
- `admin-login.html` - Admin login page

### Testing & Utilities
- `admin-test.html` - Admin system testing page
- `admin-commands.js` - Console commands for testing
- `ADMIN_SYSTEM_GUIDE.md` - This documentation

## 🔧 Admin Functions

### Authentication Functions
- `adminLogin(username, password)` - Authenticate admin user
- `adminLogout()` - End admin session
- `isAdmin()` - Check if current user is admin
- `getAdminSession()` - Get current admin session

### Dashboard Functions
- `showSection(sectionName)` - Switch dashboard sections
- `refreshUsers()` - Reload user data
- `refreshOrders()` - Reload order data
- `viewUser(userId)` - View user details
- `deleteUser(userId)` - Delete user account
- `viewOrder(orderId)` - View order details

### Data Management
- `exportData()` - Export all system data
- `clearData()` - Clear all system data (with confirmation)
- `createTestData()` - Generate test data for testing

## 🎯 Admin Permissions

Both admin users have full permissions:
- ✅ Manage Users
- ✅ Manage Orders
- ✅ View Analytics
- ✅ Manage Products
- ✅ System Settings

## 🚨 Important Security Notes

1. **Admin credentials are stored in JavaScript** - In production, move to server-side
2. **Session data in localStorage** - Consider more secure storage in production
3. **No HTTPS enforcement** - Enable HTTPS in production
4. **Client-side validation only** - Add server-side validation in production

## 🔄 Admin Workflow

1. **Login:** Use admin credentials to access system
2. **Dashboard:** View overview of users, orders, and analytics
3. **Manage Users:** View, edit, or delete user accounts
4. **Manage Orders:** Track and update order status
5. **Analytics:** Monitor business performance
6. **Settings:** Configure system and export data
7. **Logout:** Secure session termination

## 💡 Tips for Admins

- Use console commands for quick testing and debugging
- Regularly export data for backup purposes
- Monitor session expiration warnings
- Check analytics regularly for business insights
- Use test data creation for development and testing

## 🆘 Troubleshooting

### Can't Access Admin Dashboard
- Check if logged in: `adminStatus()`
- Try logging in: `adminQuickLogin()` or `adminLoginDhaya()`
- Clear session and retry: `adminQuickLogout()`

### Dashboard Not Loading Data
- Refresh the page
- Check browser console for errors
- Create test data: `createAdminTestData()`

### Session Expired
- Login again with admin credentials
- Session timeout is 30 minutes of inactivity

---

**🎉 The VK Furniture Admin System is now fully operational with dual admin access!**

**Admin Users:**
- **vkadmin** (Super Admin)
- **DHAYAJAYA1** (Admin)

Both users have full access to manage the e-commerce platform efficiently and securely.
