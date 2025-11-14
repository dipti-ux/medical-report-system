window.onload = function() {
    
    // --- 1. Admin Login Validation (admin_login.html) ---
    var adminForm = document.getElementById("adminLoginForm");
    if (adminForm) {
        adminForm.onsubmit = function(event) {
            event.preventDefault(); 
            
            var email = document.getElementById("adminEmail").value;
            var password = document.getElementById("adminPassword").value;
            
            // --- DEFINED VALID CREDENTIALS ---
            var validAdminEmail = "piyaraj666@gmail.com";
            var validAdminPass = "123456789"; 
            
            if (email === validAdminEmail && password === validAdminPass) {
                // *** UPDATED ALERT MESSAGE HERE ***
                alert("You have logged in successfully!"); 
                
                // After the user clicks OK on the alert, redirect them to the dashboard
                window.location.href = "admin_dashboard.html"; 
            } else {
                alert("Invalid Admin Credentials. Use 'admin@hospital.com' and 'superadmin1'.");
            }
        };
    }
    
    // --- 2. Admin Dashboard Action Alerts (admin_dashboard.html) ---
    var manageUsersBtn = document.getElementById('manageUsersBtn');
    if (manageUsersBtn) {
        manageUsersBtn.onclick = function(event) {
            event.preventDefault();
            alert('Opening User Management System... (Simulated)');
        };
    }

    var manageApptsBtn = document.getElementById('manageApptsBtn');
    if (manageApptsBtn) {
        manageApptsBtn.onclick = function(event) {
            event.preventDefault();
            alert('Opening Appointment Scheduler... (Simulated)');
        };
    }

    // --- 3. Admin Reports Action Alerts (admin_reports.html) ---
    var adminActionButtons = document.querySelectorAll('.admin-action-btn');
    adminActionButtons.forEach(function(button) {
        button.onclick = function(event) {
            event.preventDefault();
            var action = button.getAttribute('data-action');
            var reportID = button.parentElement.parentElement.children[0].textContent; 
            
            alert(action + ' action performed on Report ' + reportID + '.');
        };
    });
};