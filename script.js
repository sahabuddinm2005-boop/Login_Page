
 // Demo login data
    const users = [
      {
        role: "admin",
        email: "admin@gmail.com",
        password: "admin123"
      },
      {
        role: "user",
        email: "user@gmail.com",
        password: "user123"
      },
      {
        role: "worker",
        email: "worker@gmail.com",
        password: "worker123"
      }
    ];

    function hideAll() {
      document.getElementById("loginForm").classList.add("hidden");
      document.getElementById("forgotForm").classList.add("hidden");
      document.getElementById("registerForm").classList.add("hidden");
      document.getElementById("adminPanel").classList.add("hidden");
      document.getElementById("userPanel").classList.add("hidden");
      document.getElementById("workerPanel").classList.add("hidden");
    }

    function showLogin() {
      hideAll();
      document.getElementById("loginForm").classList.remove("hidden");
    }

    function showForgot() {
      hideAll();
      document.getElementById("forgotForm").classList.remove("hidden");
    }

    function showRegister() {
      hideAll();
      document.getElementById("registerForm").classList.remove("hidden");
    }

    function login() {
      const role = document.getElementById("role").value;
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      const msg = document.getElementById("loginMsg");

      if (role === "" || email === "" || password === "") {
        msg.innerText = "Please fill all fields.";
        return;
      }

      const validUser = users.find(user =>
        user.role === role &&
        user.email === email &&
        user.password === password
      );

      if (validUser) {
        hideAll();

        if (role === "admin") {
          document.getElementById("adminPanel").classList.remove("hidden");
        } 
        else if (role === "user") {
          document.getElementById("userPanel").classList.remove("hidden");
        } 
        else if (role === "worker") {
          document.getElementById("workerPanel").classList.remove("hidden");
        }
      } else {
        msg.innerText = "Invalid role, email or password.";
      }
    }

    function forgotPassword() {
      const email = document.getElementById("forgotEmail").value;
      const msg = document.getElementById("forgotMsg");

      if (email === "") {
        msg.style.color = "red";
        msg.innerText = "Please enter your email.";
        return;
      }

      const checkEmail = users.find(user => user.email === email);

      if (checkEmail) {
        msg.style.color = "green";
        msg.innerText = "Password reset link sent to your email.";
      } else {
        msg.style.color = "red";
        msg.innerText = "Email not found.";
      }
    }

    function register() {
      const role = document.getElementById("registerRole").value;
      const name = document.getElementById("registerName").value;
      const email = document.getElementById("registerEmail").value;
      const password = document.getElementById("registerPassword").value;
      const msg = document.getElementById("registerMsg");

      if (role === "" || name === "" || email === "" || password === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields.";
        return;
      }

      if (password.length < 6) {
        msg.style.color = "red";
        msg.innerText = "Password must be at least 6 characters.";
        return;
      }

      users.push({
        role: role,
        email: email,
        password: password
      });

      msg.style.color = "green";
      msg.innerText = "Account created successfully. Now login.";
    }

    function logout() {
      alert("Logout successful");
      showLogin();
    }

    // Admin panel buttons
    function manageUsers() {
      alert("Admin can manage users here.");
    }

    function viewReports() {
      alert("Admin can view reports here.");
    }

    function settings() {
      alert("Admin settings page open.");
    }

    // User panel buttons
    function viewProfile() {
      alert("User profile opened.");
    }

    function placeRequest() {
      alert("User request placed.");
    }

    function trackStatus() {
      alert("Tracking status opened.");
    }

    // Worker panel buttons
    function viewTasks() {
      alert("Worker tasks opened.");
    }

    function updateWork() {
      alert("Work status updated.");
    }

    function workerProfile() {
      alert("Worker profile opened.");
    }
