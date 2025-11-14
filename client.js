// Function to format the date nicely
function formatTime(date) {
    var options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    return date.toLocaleString('en-US', options);
}

// Function to run when the page loads
window.onload = function() {
    
    // -----------------------------------------------------------------
    // NEW FEATURE: Last Logged In Time (For dashboard.html)
    // -----------------------------------------------------------------
    var lastLoginDisplay = document.getElementById("lastLoginDisplay");
    if (lastLoginDisplay) {
        // 1. Check if a last login time exists
        var lastLogin = localStorage.getItem('lastLoginTime');
        
        if (lastLogin) {
            lastLoginDisplay.innerHTML = 'Your last visit was: <strong>' + lastLogin + '</strong>';
        } else {
            lastLoginDisplay.innerHTML = 'Welcome to MediReport! This is your first visit.';
        }
        
        // 2. Save the new current login time
        var currentTime = new Date();
        var formattedTime = formatTime(currentTime);
        localStorage.setItem('lastLoginTime', formattedTime);
    }
    // -----------------------------------------------------------------


    // 1. index.html: Simple Login Validation
    var loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.onsubmit = function(event) {
            event.preventDefault(); 
            var emailInput = document.getElementById("email");
            var passwordInput = document.getElementById("password");
            
            var email = emailInput.value;
            var password = passwordInput.value;
            
            // Password validation now requires a minimum of 8 characters
            if (email.length > 5 && password.length >= 8) {
                alert("Login successful! Redirecting to dashboard.");
            } else {
                // Updated alert message
                alert("Please check email (min 6 characters) and password (min 8 characters).");
            }
        };
    }

    // 2. dashboard.html: Basic Welcome Message Check
    var welcomeHeader = document.getElementById("welcomeHeader");
    if (welcomeHeader) {
        welcomeHeader.innerHTML += " (JS Active)";
    }
    
    // 3. reports.html: Download Confirmation
    var downloadButtons = document.querySelectorAll('.download-btn');
    downloadButtons.forEach(function(button) {
        button.onclick = function(event) {
            event.preventDefault();
            var reportType = button.getAttribute('data-report-type');
            
            if (button.classList.contains('disabled')) {
                alert("Cannot download. " + reportType + " is still pending.");
            } else {
                alert("Starting download for " + reportType + " report.");
            }
        };
    });

    // 4. appointments.html: Status Update Alert
    var appointmentItems = document.querySelectorAll('.appointment-item');
    appointmentItems.forEach(function(item) {
        item.onclick = function(event) {
            alert("Viewing appointment details. Clicked on a confirmed/pending appointment.");
        };
    });

    // 5. profile.html: Edit Button Alert
    var editProfileBtn = document.getElementById('editProfileBtn');
    if (editProfileBtn) {
        editProfileBtn.onclick = function(event) {
            event.preventDefault();
            alert('Simulated: Edit Profile form is ready to load.');
        };
    }
    
    // 6. contact.html: Contact Form Submission Alert
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.onsubmit = function(event) {
            event.preventDefault();
            alert('Thank you! Your message has been sent successfully.');
            contactForm.reset();
        };
    }
};