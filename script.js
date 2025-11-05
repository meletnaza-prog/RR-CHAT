// AI Chat Application JavaScript
class AIChatApp {
    constructor() {
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatMessages = document.getElementById('chatMessages');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.isTyping = false;
        
        this.initializeEventListeners();
        this.setupAutoResize();
        this.loadChatHistory();
    }

    initializeEventListeners() {
        // Send message on button click
        this.sendButton.addEventListener('click', () => this.sendMessage());
        
        // Send message on Enter key (Shift+Enter for new line)
        this.messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Auto-resize textarea
        this.messageInput.addEventListener('input', () => {
            this.autoResizeTextarea();
            this.updateSendButtonState();
        });
        
        // Chat item selection
        document.querySelectorAll('.chat-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectChatItem(e.currentTarget);
            });
        });
        
        // Voice input button
        document.querySelector('.voice-btn').addEventListener('click', () => {
            this.toggleVoiceInput();
        });
        
        // Attachment button
        document.querySelector('.attachment-btn').addEventListener('click', () => {
            this.handleAttachment();
        });
        
        // New chat button
        document.querySelector('.btn-primary').addEventListener('click', () => {
            this.startNewChat();
        });
        
        // Clear history button
        document.querySelector('.btn-outline').addEventListener('click', () => {
            this.clearChatHistory();
        });
    }

    setupAutoResize() {
        this.messageInput.style.height = 'auto';
        this.messageInput.style.height = this.messageInput.scrollHeight + 'px';
    }

    autoResizeTextarea() {
        this.messageInput.style.height = 'auto';
        this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
    }

    updateSendButtonState() {
        const hasText = this.messageInput.value.trim().length > 0;
        this.sendButton.disabled = !hasText || this.isTyping;
        
        if (hasText && !this.isTyping) {
            this.sendButton.style.opacity = '1';
        } else {
            this.sendButton.style.opacity = '0.5';
        }
    }

    async sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message || this.isTyping) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input
        this.messageInput.value = '';
        this.autoResizeTextarea();
        this.updateSendButtonState();
        
        // Show loading
        this.showLoading();
        
        // Simulate AI response
        setTimeout(() => {
            this.hideLoading();
            this.generateAIResponse(message);
        }, 1500 + Math.random() * 1000);
    }

    addMessage(content, sender, timestamp = null) {
        const messageGroup = document.createElement('div');
        messageGroup.className = 'message-group';
        
        const message = document.createElement('div');
        message.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.innerHTML = this.formatMessage(content);
        
        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = timestamp || this.getCurrentTime();
        
        messageContent.appendChild(messageText);
        messageContent.appendChild(messageTime);
        
        if (sender === 'ai') {
            message.appendChild(avatar);
            message.appendChild(messageContent);
        } else {
            message.appendChild(messageContent);
            message.appendChild(avatar);
        }
        
        messageGroup.appendChild(message);
        this.chatMessages.appendChild(messageGroup);
        
        // Scroll to bottom
        this.scrollToBottom();
        
        // Save to chat history
        this.saveToHistory(content, sender, messageTime.textContent);
    }

    formatMessage(content) {
        // Convert URLs to links
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        content = content.replace(urlRegex, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
        
        // Convert line breaks to <br>
        content = content.replace(/\n/g, '<br>');
        
        return content;
    }

    generateAIResponse(userMessage) {
        const responses = this.getAIResponses(userMessage);
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        this.addMessage(response, 'ai');
    }

    getAIResponses(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('hello') || message.includes('hi')) {
            return [
                "Hello! How can I assist you today?",
                "Hi there! What would you like to know?",
                "Hello! I'm here to help with any questions you might have."
            ];
        }
        
        if (message.includes('help')) {
            return [
                "I'm here to help! I can assist with various topics including technology, coding, creative writing, problem-solving, and much more. What specific area would you like to explore?",
                "I'd be happy to help! I can provide information on a wide range of topics, help with coding problems, brainstorm creative ideas, or answer questions. What do you need assistance with?",
                "I'm your AI assistant and I'm here to help! Whether you need technical support, creative inspiration, or just want to chat, I'm ready to assist. What can I do for you?"
            ];
        }
        
        if (message.includes('code') || message.includes('programming')) {
            return [
                "I'd be happy to help with coding! I can assist with various programming languages, debug code, explain concepts, or help you write new code. What programming language or problem are you working on?",
                "Programming is one of my specialties! I can help with syntax, algorithms, debugging, best practices, and more. What specific coding challenge are you facing?",
                "I love helping with code! Whether it's JavaScript, Python, React, or any other technology, I can provide guidance, examples, and solutions. What would you like to work on?"
            ];
        }
        
        if (message.includes('machine learning') || message.includes('ai') || message.includes('artificial intelligence')) {
            return [
                "Machine learning is fascinating! I can explain concepts like supervised learning, unsupervised learning, neural networks, and various algorithms. What aspect of ML would you like to explore?",
                "AI and machine learning are exciting fields! I can help you understand different types of learning, popular algorithms, data preprocessing, model evaluation, and more. What specific topic interests you?",
                "I'd love to discuss AI and machine learning! From basic concepts to advanced techniques, I can provide explanations, examples, and practical insights. What would you like to learn about?"
            ];
        }
        
        if (message.includes('thank')) {
            return [
                "You're very welcome! I'm glad I could help. Is there anything else you'd like to know?",
                "My pleasure! I'm here whenever you need assistance. Feel free to ask me anything!",
                "You're welcome! I enjoy helping and learning from our conversations. What else can I assist you with?"
            ];
        }
        
        // Default responses
        return [
            "That's an interesting question! I'd be happy to help you explore this topic further. Could you provide a bit more detail about what specifically you'd like to know?",
            "I understand you're asking about that topic. Let me provide some insights and see if I can help clarify things for you. What aspect would you like me to focus on?",
            "That's a great point! I can definitely help you with that. To give you the most useful response, could you tell me more about your specific situation or what you're trying to achieve?",
            "I'd be glad to help with that! This is a topic I can definitely assist with. What specific information or guidance are you looking for?",
            "That's a thoughtful question! I can provide information and insights on this topic. What particular aspect would you like me to address?"
        ];
    }

    showLoading() {
        this.isTyping = true;
        this.loadingOverlay.classList.add('show');
        this.updateSendButtonState();
    }

    hideLoading() {
        this.isTyping = false;
        this.loadingOverlay.classList.remove('show');
        this.updateSendButtonState();
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }

    selectChatItem(item) {
        // Remove active class from all items
        document.querySelectorAll('.chat-item').forEach(i => i.classList.remove('active'));
        
        // Add active class to selected item
        item.classList.add('active');
        
        // Update chat title
        const chatTitle = item.querySelector('h4').textContent;
        document.querySelector('.chat-title h2').textContent = chatTitle;
        
        // Load chat history for this conversation
        this.loadChatForItem(item);
    }

    loadChatForItem(item) {
        // Clear current messages
        this.chatMessages.innerHTML = '';
        
        // Load messages for this chat (simplified - in real app, this would load from storage/API)
        const chatTitle = item.querySelector('h4').textContent;
        
        if (chatTitle === 'AI Assistant Chat') {
            // Load default conversation
            this.addMessage("Hello! I'm your AI assistant. How can I help you today? I can assist with various tasks including answering questions, helping with code, creative writing, and much more.", 'ai', '2:30 PM');
        } else {
            // Load conversation for other chats
            this.addMessage(`Welcome to ${chatTitle}! How can I help you with this topic?`, 'ai', this.getCurrentTime());
        }
    }

    startNewChat() {
        // Create new chat item
        const chatList = document.querySelector('.chat-list');
        const newChatItem = document.createElement('div');
        newChatItem.className = 'chat-item';
        
        const timestamp = this.getCurrentTime();
        newChatItem.innerHTML = `
            <div class="chat-icon">
                <i class="fas fa-comments"></i>
            </div>
            <div class="chat-info">
                <h4>New Chat</h4>
                <p>Start a new conversation</p>
            </div>
            <div class="chat-time">${timestamp}</div>
        `;
        
        // Add click listener
        newChatItem.addEventListener('click', () => this.selectChatItem(newChatItem));
        
        // Insert at top
        chatList.insertBefore(newChatItem, chatList.firstChild);
        
        // Select the new chat
        this.selectChatItem(newChatItem);
        
        // Clear input
        this.messageInput.value = '';
        this.autoResizeTextarea();
        this.updateSendButtonState();
    }

    clearChatHistory() {
        if (confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
            // Clear chat list
            const chatList = document.querySelector('.chat-list');
            chatList.innerHTML = '';
            
            // Clear current messages
            this.chatMessages.innerHTML = '';
            
            // Reset to default chat
            this.startNewChat();
            
            // Clear localStorage
            localStorage.removeItem('aiChatHistory');
        }
    }

    toggleVoiceInput() {
        // Voice input functionality (simplified)
        const voiceBtn = document.querySelector('.voice-btn');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';
            
            voiceBtn.addEventListener('click', () => {
                if (voiceBtn.classList.contains('recording')) {
                    recognition.stop();
                    voiceBtn.classList.remove('recording');
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                } else {
                    recognition.start();
                    voiceBtn.classList.add('recording');
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                }
            });
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.messageInput.value = transcript;
                this.autoResizeTextarea();
                this.updateSendButtonState();
            };
            
            recognition.onend = () => {
                voiceBtn.classList.remove('recording');
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            };
        } else {
            alert('Voice input is not supported in your browser.');
        }
    }

    handleAttachment() {
        // File attachment functionality (simplified)
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,.pdf,.txt,.doc,.docx';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                // In a real app, you would upload the file and get a URL
                this.addMessage(`📎 Attached: ${file.name}`, 'user');
                this.addMessage(`I can see you've attached "${file.name}". I can help analyze text files, images, or documents. What would you like me to do with this file?`, 'ai');
            }
        };
        
        input.click();
    }

    saveToHistory(content, sender, timestamp) {
        const history = this.getChatHistory();
        const currentChat = this.getCurrentChatId();
        
        if (!history[currentChat]) {
            history[currentChat] = [];
        }
        
        history[currentChat].push({
            content,
            sender,
            timestamp,
            id: Date.now()
        });
        
        localStorage.setItem('aiChatHistory', JSON.stringify(history));
    }

    loadChatHistory() {
        const history = this.getChatHistory();
        // In a real app, you would load and display chat history
        console.log('Chat history loaded:', history);
    }

    getChatHistory() {
        const history = localStorage.getItem('aiChatHistory');
        return history ? JSON.parse(history) : {};
    }

    getCurrentChatId() {
        const activeChat = document.querySelector('.chat-item.active');
        return activeChat ? activeChat.querySelector('h4').textContent : 'default';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AIChatApp();
});

// Add some utility functions
window.AIChatUtils = {
    // Export chat history
    exportChat: () => {
        const history = JSON.parse(localStorage.getItem('aiChatHistory') || '{}');
        const dataStr = JSON.stringify(history, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'ai-chat-history.json';
        link.click();
        URL.revokeObjectURL(url);
    },
    
    // Import chat history
    importChat: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const history = JSON.parse(e.target.result);
                        localStorage.setItem('aiChatHistory', JSON.stringify(history));
                        location.reload();
                    } catch (error) {
                        alert('Invalid chat history file.');
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }
};
