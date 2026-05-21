// Show / Hide Password

function togglePassword(id){

  const input = document.getElementById(id);

  if(input.type === "password"){
    input.type = "text";
  }
  else{
    input.type = "password";
  }

}


// Login Validation

const loginForm = document.getElementById("loginForm");

if(loginForm){

  loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const correctEmail = "admin@gmail.com";
    const correctPassword = "12345";

    if(email === "" || password === ""){
      alert("Please fill all fields");
    }

    else if(email === correctEmail && password === correctPassword){
      alert("Login Successful");
    }

    else{
      alert("Invalid Email or Password");
    }

  });

}


// Registration Validation

const registerForm = document.getElementById("registerForm");

if(registerForm){

  registerForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Empty Fields Check

    if(name === "" || email === "" || password === "" || confirmPassword === ""){

      alert("Please fill all fields");

    }

    // Password Length Check

    else if(password.length < 5){

      alert("Password must contain at least 5 characters");

    }

    // Password Match Check

    else if(password !== confirmPassword){

      alert("Passwords do not match");

    }

    // Success

    else{

      alert("Registration Successful");

      registerForm.reset();

    }

  });

}