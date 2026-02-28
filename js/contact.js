// ========================================
// Contact Page Form Functionality
// ========================================

const contactForm = document.getElementById('contactForm');

// Form submission handler
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Validation
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        if (!name || !email || !subject || !message) {
            showMessage('すべての必須項目を入力してください。', 'error');
            return;
        }
        
        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showMessage('正しいメールアドレスを入力してください。', 'error');
            return;
        }
        
        // Disable submit button to prevent double submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = '<span>送信中...</span><i class="fas fa-spinner fa-spin"></i>';
        
        try {
            // Send to Formspree
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                showMessage('メッセージを送信しました！ありがとうございます。\n2-3営業日以内にご返信いたします。', 'success');
                
                // Reset form after successful submission
                setTimeout(() => {
                    contactForm.reset();
                    hideMessage();
                }, 5000);
            } else {
                // Show error message
                showMessage('送信に失敗しました。もう一度お試しください。', 'error');
            }
        } catch (error) {
            // Show error message
            showMessage('送信中にエラーが発生しました。もう一度お試しください。', 'error');
            console.error('Form submission error:', error);
        } finally {
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        }
    });
}

// Show message function
function showMessage(text, type) {
    // Remove existing message if any
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type} show`;
    messageDiv.textContent = text;
    
    // Insert message at the top of the form
    const form = document.querySelector('.contact-form-page');
    form.insertBefore(messageDiv, form.firstChild);
    
    // Scroll to message
    messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Hide message function
function hideMessage() {
    const message = document.querySelector('.form-message');
    if (message) {
        message.classList.remove('show');
        setTimeout(() => {
            message.remove();
        }, 300);
    }
}

// Real-time validation feedback
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value && !emailPattern.test(emailInput.value)) {
            emailInput.style.borderColor = '#ff6b6b';
        } else {
            emailInput.style.borderColor = '';
        }
    });
}

// Phone number formatting (optional)
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Remove non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Format phone number (Japanese style)
        if (value.length > 0) {
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 7) {
                value = value.slice(0, 3) + '-' + value.slice(3);
            } else {
                value = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7, 11);
            }
        }
        
        e.target.value = value;
    });
}

// Character counter for message textarea
const messageTextarea = document.getElementById('message');
if (messageTextarea) {
    const maxLength = 1000;
    
    // Create counter element
    const counterDiv = document.createElement('div');
    counterDiv.className = 'character-counter';
    counterDiv.style.cssText = 'text-align: right; font-size: 0.85rem; color: #666; margin-top: 0.5rem;';
    messageTextarea.parentElement.appendChild(counterDiv);
    
    // Update counter
    const updateCounter = () => {
        const length = messageTextarea.value.length;
        counterDiv.textContent = `${length} / ${maxLength}文字`;
        
        if (length > maxLength * 0.9) {
            counterDiv.style.color = '#ff6b6b';
        } else {
            counterDiv.style.color = '#666';
        }
    };
    
    messageTextarea.addEventListener('input', updateCounter);
    messageTextarea.setAttribute('maxlength', maxLength);
    updateCounter();
}

// Form field animation on focus
const formInputs = document.querySelectorAll('.contact-form-page input, .contact-form-page textarea, .contact-form-page select');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ========================================
// Privacy Policy Modal
// ========================================

const privacyLink = document.getElementById('privacyLink');
const privacyModal = document.getElementById('privacyModal');
const modalClose = document.getElementById('modalClose');

// Open modal
if (privacyLink) {
    privacyLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (privacyModal) {
            privacyModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
}

// Close modal when clicking close button
if (modalClose) {
    modalClose.addEventListener('click', () => {
        if (privacyModal) {
            privacyModal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
}

// Close modal when clicking outside the modal content
if (privacyModal) {
    privacyModal.addEventListener('click', (e) => {
        if (e.target === privacyModal) {
            privacyModal.classList.remove('show');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal && privacyModal.classList.contains('show')) {
        privacyModal.classList.remove('show');
        document.body.style.overflow = ''; // Re-enable scrolling
    }
});

console.log('Contact page initialized successfully!');