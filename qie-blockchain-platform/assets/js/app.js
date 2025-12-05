// QIE Blockchain Platform - Main Application JavaScript

// Global variables
let currentUser = null;
let currentPage = 'home';
let isDarkMode = false;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadDummyData();
});

// Initialize the application
function initializeApp() {
    showPage('home');
    updateUI();
}

// Setup event listeners
function setupEventListeners() {
    // Form submissions
    document.getElementById('registerForm').addEventListener('submit', handleRegistration);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Theme toggle (placeholder)
    // document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        updateNavigation();
        updatePageContent(pageId);
    }
}

// Update navigation active state
function updateNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    const activeLink = document.querySelector(`[onclick="showPage('${currentPage}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Update page-specific content
function updatePageContent(pageId) {
    switch(pageId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'wallet':
            loadWalletData();
            break;
        case 'transactions':
            loadTransactionHistory();
            break;
        case 'explorer':
            loadBlockchainData();
            break;
        case 'admin':
            loadAdminData();
            break;
    }
}

// Update UI based on user state
function updateUI() {
    const loginNav = document.querySelector('[onclick="showPage(\'login\')"]');
    const registerNav = document.querySelector('[onclick="showPage(\'register\')"]');

    if (currentUser) {
        if (loginNav) loginNav.style.display = 'none';
        if (registerNav) registerNav.style.display = 'none';
        // Add dashboard navigation
        addDashboardNavigation();
    } else {
        if (loginNav) loginNav.style.display = 'block';
        if (registerNav) registerNav.style.display = 'block';
        removeDashboardNavigation();
    }
}

// Add dashboard navigation for logged-in users
function addDashboardNavigation() {
    const navbarNav = document.querySelector('.navbar-nav');
    if (!document.querySelector('.dashboard-nav')) {
        const dashboardNav = document.createElement('div');
        dashboardNav.className = 'dashboard-nav';
        dashboardNav.innerHTML = `
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="showPage('dashboard')">Dashboard</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="showPage('wallet')">Wallet</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="showPage('transactions')">Transactions</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="showPage('explorer')">Explorer</a>
            </li>
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                    <i class="fas fa-user me-1"></i>${currentUser ? currentUser.name : 'User'}
                </a>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#" onclick="showPage('profile')">Profile</a></li>
                    <li><a class="dropdown-item" href="#" onclick="showPage('settings')">Settings</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#" onclick="logout()">Logout</a></li>
                </ul>
            </li>
        `;
        navbarNav.insertBefore(dashboardNav, navbarNav.lastElementChild);
    }
}

// Remove dashboard navigation
function removeDashboardNavigation() {
    const dashboardNav = document.querySelector('.dashboard-nav');
    if (dashboardNav) {
        dashboardNav.remove();
    }
}

// Handle user registration
function handleRegistration(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const userData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        mobile: formData.get('mobile'),
        password: formData.get('password')
    };

    // Basic validation
    if (!validateRegistration(userData)) {
        return;
    }

    // Simulate registration
    currentUser = {
        id: Date.now(),
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        mobile: userData.mobile,
        wallet: generateWalletAddress(),
        balance: 0,
        createdAt: new Date()
    };

    showSuccessMessage('Registration successful! Welcome to QIE Blockchain Platform.');
    updateUI();
    showPage('dashboard');
}

// Handle user login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simulate login (in real app, this would be API call)
    if (email && password) {
        currentUser = {
            id: 1,
            name: 'John Doe',
            email: email,
            wallet: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
            balance: 1250.50
        };

        showSuccessMessage('Login successful!');
        updateUI();
        showPage('dashboard');
    } else {
        showErrorMessage('Please enter valid credentials.');
    }
}

// Logout function
function logout() {
    currentUser = null;
    updateUI();
    showPage('home');
    showSuccessMessage('Logged out successfully.');
}

// Form validation functions
function validateRegistration(data) {
    if (!data.firstName || !data.lastName || !data.email || !data.mobile || !data.password) {
        showErrorMessage('Please fill in all required fields.');
        return false;
    }

    if (data.password.length < 8) {
        showErrorMessage('Password must be at least 8 characters long.');
        return false;
    }

    const confirmPassword = document.getElementById('confirmPassword').value;
    if (data.password !== confirmPassword) {
        showErrorMessage('Passwords do not match.');
        return false;
    }

    if (!validateEmail(data.email)) {
        showErrorMessage('Please enter a valid email address.');
        return false;
    }

    return true;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Utility functions
function generateWalletAddress() {
    return '0x' + Math.random().toString(16).substr(2, 40);
}

function showSuccessMessage(message) {
    showMessage(message, 'success');
}

function showErrorMessage(message) {
    showMessage(message, 'danger');
}

function showMessage(message, type) {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Load dummy data for development
function loadDummyData() {
    // This would normally load from API
    console.log('Dummy data loaded');
}

// Wallet functions
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        navigator.clipboard.writeText(element.value).then(() => {
            showSuccessMessage('Copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            showErrorMessage('Failed to copy to clipboard');
        });
    }
}

function togglePrivateKeyVisibility() {
    const privateKeyInput = document.getElementById('privateKey');
    const icon = document.getElementById('privateKeyIcon');

    if (privateKeyInput.type === 'password') {
        privateKeyInput.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        privateKeyInput.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function generateMnemonic() {
    // Dummy mnemonic generation - in real app, use proper crypto library
    const words = [
        'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract',
        'absurd', 'abuse', 'access', 'accident', 'account', 'accuse', 'achieve', 'acid',
        'acoustic', 'acquire', 'across', 'act', 'action', 'actor', 'actress', 'actual'
    ];

    let mnemonic = '';
    for (let i = 0; i < 12; i++) {
        mnemonic += words[Math.floor(Math.random() * words.length)] + ' ';
    }

    return mnemonic.trim();
}

function showModal(modalId) {
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
}

// Form validation enhancements
function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
}

function validateMobile(mobile) {
    // Basic mobile validation - adjust regex based on requirements
    const regex = /^[\+]?[1-9][\d]{0,15}$/;
    return regex.test(mobile);
}

// Enhanced form handlers
document.addEventListener('DOMContentLoaded', function() {
    // OTP input handling
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            if (this.value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    // Backup confirmation checkbox
    const backupConfirm = document.getElementById('backupConfirm');
    if (backupConfirm) {
        backupConfirm.addEventListener('change', function() {
            document.getElementById('createWalletBtn').disabled = !this.checked;
        });
    }

    // Generate mnemonic when create wallet modal opens
    const createWalletModal = document.getElementById('createWalletModal');
    if (createWalletModal) {
        createWalletModal.addEventListener('show.bs.modal', function() {
            const mnemonicPhrase = document.getElementById('mnemonicPhrase');
            if (mnemonicPhrase && !mnemonicPhrase.textContent.trim()) {
                mnemonicPhrase.textContent = generateMnemonic();
            }
        });
    }

    // Enhanced registration validation
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (!validatePassword(password)) {
                showErrorMessage('Password must be at least 8 characters with uppercase, lowercase, number, and special character.');
                return;
            }

            if (password !== confirmPassword) {
                showErrorMessage('Passwords do not match.');
                return;
            }

            const mobile = document.getElementById('mobile').value;
            if (!validateMobile(mobile)) {
                showErrorMessage('Please enter a valid mobile number.');
                return;
            }

            // If all validations pass, proceed with registration
            handleRegistration(e);
        });
    }

    // Enhanced login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin(e);
        });
    }

    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('resetEmail').value;
            if (email) {
                showSuccessMessage('Password reset code sent to your email.');
                showPage('otpVerification');
            } else {
                showErrorMessage('Please enter your email address.');
            }
        });
    }

    // OTP form
    const otpForm = document.getElementById('otpForm');
    if (otpForm) {
        otpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const otpInputs = document.querySelectorAll('.otp-input');
            let otp = '';
            otpInputs.forEach(input => otp += input.value);

            if (otp.length === 6) {
                showSuccessMessage('Account verified successfully!');
                showPage('dashboard');
            } else {
                showErrorMessage('Please enter complete OTP code.');
            }
        });
    }

    // Resend OTP
    const resendOtp = document.getElementById('resendOtp');
    if (resendOtp) {
        resendOtp.addEventListener('click', function(e) {
            e.preventDefault();
            showSuccessMessage('OTP code resent to your mobile/email.');
        });
    }

    // Wallet creation
    const createWalletBtn = document.getElementById('createWalletBtn');
    if (createWalletBtn) {
        createWalletBtn.addEventListener('click', function() {
            const walletName = document.getElementById('walletName').value || 'My QIE Wallet';
            showSuccessMessage(`Wallet "${walletName}" created successfully!`);
            bootstrap.Modal.getInstance(document.getElementById('createWalletModal')).hide();
            showPage('wallet');
        });
    }

    // Wallet import
    const importWalletBtn = document.getElementById('importWalletBtn');
    if (importWalletBtn) {
        importWalletBtn.addEventListener('click', function() {
            const importMnemonic = document.getElementById('importMnemonic').value;
            const importPrivateKey = document.getElementById('importPrivateKey').value;
            const importWalletName = document.getElementById('importWalletName').value || 'Imported Wallet';

            if (importMnemonic || importPrivateKey) {
                showSuccessMessage(`Wallet "${importWalletName}" imported successfully!`);
                bootstrap.Modal.getInstance(document.getElementById('importWalletModal')).hide();
                showPage('wallet');
            } else {
                showErrorMessage('Please provide either mnemonic phrase or private key.');
            }
        });
    }
});

// Additional utility functions
function downloadMnemonic() {
    const mnemonic = document.getElementById('backupMnemonic').textContent;
    const blob = new Blob([mnemonic], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qie-wallet-mnemonic.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSuccessMessage('Mnemonic downloaded successfully!');
}

function copyMnemonic() {
    const mnemonic = document.getElementById('backupMnemonic').textContent;
    navigator.clipboard.writeText(mnemonic).then(() => {
        showSuccessMessage('Mnemonic copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy mnemonic: ', err);
        showErrorMessage('Failed to copy mnemonic');
    });
}

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');

    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode');
        if (themeIcon) themeIcon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-mode');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// Load theme preference
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const themeIcon = document.getElementById('themeIcon');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
}

// Initialize theme on load
loadTheme();

// Notification system
let notifications = [];

function addNotification(message, type = 'info') {
    const notification = {
        id: Date.now(),
        message,
        type,
        timestamp: new Date()
    };
    notifications.unshift(notification);
    updateNotificationBadge();
    showNotificationDropdown();
}

function updateNotificationBadge() {
    const badge = document.getElementById('notificationBadge');
    if (badge) {
        const unreadCount = notifications.filter(n => !n.read).length;
        badge.textContent = unreadCount > 0 ? unreadCount : '';
        badge.style.display = unreadCount > 0 ? 'inline' : 'none';
    }
}

function showNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    if (dropdown) {
        dropdown.innerHTML = '';
        notifications.slice(0, 5).forEach(notification => {
            const item = document.createElement('div');
            item.className = `notification-item ${notification.read ? '' : 'unread'}`;
            item.innerHTML = `
                <div class="d-flex">
                    <div class="flex-grow-1">
                        <small class="text-muted">${notification.timestamp.toLocaleTimeString()}</small>
                        <p class="mb-0">${notification.message}</p>
                    </div>
                    <button class="btn btn-sm btn-close" onclick="markAsRead(${notification.id})"></button>
                </div>
            `;
            dropdown.appendChild(item);
        });

        if (notifications.length > 5) {
            const showMore = document.createElement('div');
            showMore.className = 'text-center p-2';
            showMore.innerHTML = `<a href="#" onclick="showAllNotifications()">Show all notifications</a>`;
            dropdown.appendChild(showMore);
        }
    }
}

function markAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification) {
        notification.read = true;
        updateNotificationBadge();
        showNotificationDropdown();
    }
}

function showAllNotifications() {
    // Implement full notification view
    console.log('Show all notifications');
}

// Initialize notifications
addNotification('Welcome to QIE Blockchain Platform!', 'success');
addNotification('Your wallet has been successfully created.', 'info');
addNotification('New transaction received: +50 QIE', 'success');

// Placeholder functions for page content loading
function loadDashboardData() {
    console.log('Loading dashboard data...');
}

function loadWalletData() {
    console.log('Loading wallet data...');
}

function loadTransactionHistory() {
    console.log('Loading transaction history...');
}

function loadBlockchainData() {
    console.log('Loading blockchain data...');
}

function loadAdminData() {
    console.log('Loading admin data...');
}

// Theme toggle (placeholder)
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('darkMode', isDarkMode);
}

// Load theme preference
function loadThemePreference() {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
    }
}

// Initialize theme on load
loadThemePreference();
