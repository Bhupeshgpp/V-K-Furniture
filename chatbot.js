// VK Furniture AI Chatbot System
// Advanced customer support with ML-powered responses

class VKFurnitureChatbot {
    constructor() {
        this.isOpen = false;
        this.conversationHistory = [];
        this.userContext = {
            name: null,
            email: null,
            currentCategory: null,
            cartItems: [],
            lastVisitedProduct: null
        };
        
        // AI Knowledge Base for Furniture Store
        this.knowledgeBase = {
            greetings: [
                "Hello! Welcome to VK Furniture! 🪑 How can I help you today?",
                "Hi there! I'm your VK Furniture assistant. What can I help you find?",
                "Welcome to VK Furniture! 🏠 I'm here to help you find the perfect furniture!"
            ],
            
            products: {
                bed: {
                    info: "We have a wide range of beds including teak wooden beds, modern double beds, queen size beds, and storage beds. Prices range from ₹22,000 to ₹75,000.",
                    popular: ["Teak Wooden Bed (₹38,600)", "Queen Size Bed (₹48,000)", "Storage Bed (₹45,000)"],
                    features: "Our beds feature premium wood, comfortable designs, and various sizes."
                },
                chair: {
                    info: "Our chair collection includes dining chairs, office chairs, recliners, and accent chairs. Prices range from ₹2,200 to ₹8,500.",
                    popular: ["Cushion Chair (₹3,100)", "Executive Chair (₹4,500)", "Recliner Chair (₹8,500)"],
                    features: "Ergonomic designs, premium materials, and comfortable seating."
                },
                sofa: {
                    info: "We offer 3-seater sofas, L-shaped sofas, sectional sofas, and luxury sofa sets. Prices range from ₹11,700 to ₹85,000.",
                    popular: ["Modern Sofa (₹11,700)", "L-Shaped Sofa (₹52,000)", "Leather Sofa (₹85,000)"],
                    features: "Premium fabrics, comfortable cushioning, and modern designs."
                },
                table: {
                    info: "Our table collection includes dining tables, computer tables, study tables, and tea tables. Prices range from ₹2,600 to ₹55,000.",
                    popular: ["Computer Table (₹4,800)", "6-Seater Dining Table (₹28,000)", "Marble Dining Table (₹55,000)"],
                    features: "Durable materials, functional designs, and various sizes."
                },
                cupboard: {
                    info: "We have wardrobes, cupboards, and storage solutions. Prices range from ₹18,000 to ₹85,000.",
                    popular: ["4 Door Cupboard (₹32,000)", "Sliding Door Wardrobe (₹38,000)", "Walk-in Wardrobe (₹85,000)"],
                    features: "Spacious storage, modern designs, and quality materials."
                },
                mattress: {
                    info: "Our mattress collection includes memory foam, spring, orthopedic, and luxury mattresses. Prices range from ₹18,000 to ₹52,000.",
                    popular: ["Memory Foam Mattress (₹32,000)", "Orthopedic Mattress (₹28,000)", "Luxury Mattress (₹45,000)"],
                    features: "Comfortable sleep, health benefits, and premium materials."
                }
            },
            
            services: {
                delivery: "We offer free delivery for orders above ₹10,000 across Tamil Nadu. Standard delivery takes 3-7 business days.",
                installation: "Free installation service is provided for all furniture items. Our expert team ensures proper setup.",
                warranty: "All our furniture comes with 1-2 years warranty depending on the product category.",
                returns: "30-day return policy for unused items in original condition.",
                payment: "We accept cash, card, UPI, and EMI options. Secure payment processing guaranteed."
            },
            
            location: {
                address: "VK Furniture Showroom, Dharmapuri, Tamil Nadu, PIN: 636704",
                hours: "Monday-Saturday: 9:00 AM - 8:00 PM, Sunday: 10:00 AM - 6:00 PM",
                contact: "Phone: +91 9442288185, Email: dhaya5961@gmail.com"
            }
        };
        
        // ML-like intent recognition patterns
        this.intentPatterns = {
            greeting: /^(hi|hello|hey|good morning|good afternoon|good evening)/i,
            product_inquiry: /(bed|chair|sofa|table|cupboard|mattress|furniture|price|cost)/i,
            delivery: /(delivery|shipping|transport|when will|how long)/i,
            payment: /(payment|pay|cost|price|emi|installment|card|cash)/i,
            location: /(address|location|where|visit|showroom|store)/i,
            warranty: /(warranty|guarantee|return|exchange|policy)/i,
            contact: /(contact|phone|email|call|reach)/i,
            help: /(help|support|assist|problem|issue)/i,
            goodbye: /(bye|goodbye|thank you|thanks|exit|close)/i
        };
        
        this.init();
    }
    
    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.loadUserContext();
        console.log('🤖 VK Furniture AI Chatbot initialized successfully!');
    }
    
    createChatbotUI() {
        // Create chatbot container
        const chatbotHTML = `
            <div id="vk-chatbot" class="vk-chatbot-container">
                <!-- Chatbot Toggle Button -->
                <div id="chatbot-toggle" class="chatbot-toggle">
                    <i class="fas fa-comments"></i>
                    <span class="notification-badge" id="chat-notification">1</span>
                </div>
                
                <!-- Chatbot Window -->
                <div id="chatbot-window" class="chatbot-window">
                    <!-- Header -->
                    <div class="chatbot-header">
                        <div class="chatbot-avatar">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="chatbot-info">
                            <h4>VK Assistant</h4>
                            <span class="status">Online • Ready to help</span>
                        </div>
                        <div class="chatbot-controls">
                            <button id="chatbot-minimize" class="control-btn">
                                <i class="fas fa-minus"></i>
                            </button>
                            <button id="chatbot-close" class="control-btn">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Messages Area -->
                    <div id="chatbot-messages" class="chatbot-messages">
                        <div class="welcome-message">
                            <div class="bot-message">
                                <div class="message-avatar">
                                    <i class="fas fa-robot"></i>
                                </div>
                                <div class="message-content">
                                    <p>Welcome to VK Furniture! 🪑</p>
                                    <p>I'm your AI assistant. I can help you with:</p>
                                    <ul>
                                        <li>🛏️ Product information & recommendations</li>
                                        <li>💰 Pricing & payment options</li>
                                        <li>🚚 Delivery & installation services</li>
                                        <li>📍 Store location & contact details</li>
                                        <li>❓ Any questions about our furniture</li>
                                    </ul>
                                    <p>How can I assist you today?</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Quick Actions -->
                    <div class="chatbot-quick-actions">
                        <button class="quick-action-btn" data-action="products">
                            <i class="fas fa-couch"></i> View Products
                        </button>
                        <button class="quick-action-btn" data-action="delivery">
                            <i class="fas fa-truck"></i> Delivery Info
                        </button>
                        <button class="quick-action-btn" data-action="contact">
                            <i class="fas fa-phone"></i> Contact Us
                        </button>
                    </div>
                    
                    <!-- Input Area -->
                    <div class="chatbot-input-area">
                        <div class="input-container">
                            <input type="text" id="chatbot-input" placeholder="Type your message..." autocomplete="off">
                            <button id="chatbot-send" class="send-btn">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </div>
                        <div class="typing-indicator" id="typing-indicator" style="display: none;">
                            <span></span>
                            <span></span>
                            <span></span>
                            VK Assistant is typing...
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }
    
    attachEventListeners() {
        // Toggle chatbot
        document.getElementById('chatbot-toggle').addEventListener('click', () => {
            this.toggleChatbot();
        });
        
        // Close chatbot
        document.getElementById('chatbot-close').addEventListener('click', () => {
            this.closeChatbot();
        });
        
        // Minimize chatbot
        document.getElementById('chatbot-minimize').addEventListener('click', () => {
            this.minimizeChatbot();
        });
        
        // Send message
        document.getElementById('chatbot-send').addEventListener('click', () => {
            this.sendMessage();
        });
        
        // Enter key to send
        document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Quick actions
        document.querySelectorAll('.quick-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.getAttribute('data-action');
                this.handleQuickAction(action);
            });
        });
    }
    
    toggleChatbot() {
        const window = document.getElementById('chatbot-window');
        const notification = document.getElementById('chat-notification');
        
        if (this.isOpen) {
            window.style.display = 'none';
            this.isOpen = false;
        } else {
            window.style.display = 'flex';
            this.isOpen = true;
            notification.style.display = 'none';
            document.getElementById('chatbot-input').focus();
        }
    }
    
    closeChatbot() {
        document.getElementById('chatbot-window').style.display = 'none';
        this.isOpen = false;
    }
    
    minimizeChatbot() {
        this.closeChatbot();
    }
    
    sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (message) {
            this.addUserMessage(message);
            input.value = '';
            this.processMessage(message);
        }
    }
    
    addUserMessage(message) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageHTML = `
            <div class="user-message">
                <div class="message-content">
                    <p>${message}</p>
                </div>
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        this.scrollToBottom();
    }
    
    addBotMessage(message, isHTML = false) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const content = isHTML ? message : `<p>${message}</p>`;
        const messageHTML = `
            <div class="bot-message">
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    ${content}
                </div>
            </div>
        `;
        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        this.scrollToBottom();
    }
    
    showTypingIndicator() {
        document.getElementById('typing-indicator').style.display = 'flex';
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        document.getElementById('typing-indicator').style.display = 'none';
    }
    
    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbot-messages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // AI-like message processing
    async processMessage(message) {
        this.showTypingIndicator();
        
        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        
        this.hideTypingIndicator();
        
        const intent = this.recognizeIntent(message);
        const response = this.generateResponse(intent, message);
        
        this.addBotMessage(response.text, response.isHTML);
        
        // Store conversation
        this.conversationHistory.push({
            user: message,
            bot: response.text,
            intent: intent,
            timestamp: new Date()
        });
    }
    
    recognizeIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const [intent, pattern] of Object.entries(this.intentPatterns)) {
            if (pattern.test(lowerMessage)) {
                return intent;
            }
        }
        
        // Check for specific product mentions
        for (const product of Object.keys(this.knowledgeBase.products)) {
            if (lowerMessage.includes(product)) {
                return 'product_inquiry';
            }
        }
        
        return 'general';
    }
    
    generateResponse(intent, message) {
        switch (intent) {
            case 'greeting':
                return {
                    text: this.getRandomResponse(this.knowledgeBase.greetings),
                    isHTML: false
                };
                
            case 'product_inquiry':
                return this.handleProductInquiry(message);
                
            case 'delivery':
                return {
                    text: `🚚 **Delivery Information:**\n\n${this.knowledgeBase.services.delivery}\n\n${this.knowledgeBase.services.installation}`,
                    isHTML: false
                };
                
            case 'payment':
                return {
                    text: `💳 **Payment Options:**\n\n${this.knowledgeBase.services.payment}\n\nWe also offer EMI options for purchases above ₹20,000!`,
                    isHTML: false
                };
                
            case 'location':
                return {
                    text: `📍 **Visit Our Showroom:**\n\n**Address:** ${this.knowledgeBase.location.address}\n\n**Hours:** ${this.knowledgeBase.location.hours}\n\n**Contact:** ${this.knowledgeBase.location.contact}`,
                    isHTML: false
                };
                
            case 'warranty':
                return {
                    text: `🛡️ **Warranty & Returns:**\n\n**Warranty:** ${this.knowledgeBase.services.warranty}\n\n**Returns:** ${this.knowledgeBase.services.returns}`,
                    isHTML: false
                };
                
            case 'contact':
                return {
                    text: `📞 **Contact Information:**\n\n${this.knowledgeBase.location.contact}\n\nYou can also visit our showroom or use the contact form on our website!`,
                    isHTML: false
                };
                
            case 'goodbye':
                return {
                    text: "Thank you for visiting VK Furniture! 😊 Feel free to ask if you need any help. Have a great day!",
                    isHTML: false
                };
                
            default:
                return this.handleGeneralQuery(message);
        }
    }
    
    handleProductInquiry(message) {
        const lowerMessage = message.toLowerCase();
        
        // Find mentioned product
        for (const [productType, productInfo] of Object.entries(this.knowledgeBase.products)) {
            if (lowerMessage.includes(productType)) {
                const html = `
                    <div class="product-info">
                        <h4>🛋️ ${productType.charAt(0).toUpperCase() + productType.slice(1)} Collection</h4>
                        <p>${productInfo.info}</p>
                        
                        <div class="popular-products">
                            <strong>Popular Items:</strong>
                            <ul>
                                ${productInfo.popular.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <p><strong>Features:</strong> ${productInfo.features}</p>
                        
                        <div class="action-buttons">
                            <button onclick="window.location.href='product.html?category=${productType}'" class="view-products-btn">
                                View All ${productType.charAt(0).toUpperCase() + productType.slice(1)}s
                            </button>
                        </div>
                    </div>
                `;
                
                return { text: html, isHTML: true };
            }
        }
        
        // General product inquiry
        const html = `
            <div class="product-categories">
                <h4>🏠 Our Furniture Categories</h4>
                <div class="category-grid">
                    ${Object.keys(this.knowledgeBase.products).map(category => `
                        <button onclick="window.location.href='product.html?category=${category}'" class="category-btn">
                            ${category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    `).join('')}
                </div>
                <p>Click any category to explore our collection!</p>
            </div>
        `;
        
        return { text: html, isHTML: true };
    }
    
    handleGeneralQuery(message) {
        const responses = [
            "I'd be happy to help! Could you please be more specific about what you're looking for?",
            "I'm here to assist you with furniture-related questions. What would you like to know?",
            "Let me help you find what you need! Are you looking for specific furniture or have questions about our services?",
            "I can help you with product information, pricing, delivery, or any other questions about VK Furniture!"
        ];
        
        return {
            text: this.getRandomResponse(responses),
            isHTML: false
        };
    }
    
    handleQuickAction(action) {
        switch (action) {
            case 'products':
                this.addBotMessage(this.handleProductInquiry('furniture').text, true);
                break;
            case 'delivery':
                this.addBotMessage(`🚚 **Delivery Information:**\n\n${this.knowledgeBase.services.delivery}\n\n${this.knowledgeBase.services.installation}`);
                break;
            case 'contact':
                this.addBotMessage(`📞 **Contact Information:**\n\n${this.knowledgeBase.location.contact}\n\nYou can also visit our showroom or use the contact form on our website!`);
                break;
        }
    }
    
    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    loadUserContext() {
        // Load user context from localStorage or current page
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            this.userContext.name = currentUser.username;
            this.userContext.email = currentUser.email;
        }
        
        // Detect current page context
        const currentPage = window.location.pathname;
        if (currentPage.includes('product.html')) {
            const urlParams = new URLSearchParams(window.location.search);
            this.userContext.currentCategory = urlParams.get('category');
        }
        
        // Load cart items
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.userContext.cartItems = cart;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Small delay to ensure all other scripts are loaded
    setTimeout(() => {
        window.vkChatbot = new VKFurnitureChatbot();
    }, 1000);
});

// Export for use in other scripts
window.VKFurnitureChatbot = VKFurnitureChatbot;
