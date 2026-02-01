function login() {
  let user =
 document.getElementById("username").value;
 let pass = 
 document.getElementById("password").value;
 
  if (user === "student" && pass === "1234") {
     localStorage.setItem("role", "student");
     window.location.href = 
     "dashboard.html";
  }
  else if (user === "teacher" && pass === "3333") { 
     localStorage.setItem("role", "teacher");
     window.location.href = 
     "dashboard.html";
  }
  else  { 
    alert("wrong username or password");
  }
}