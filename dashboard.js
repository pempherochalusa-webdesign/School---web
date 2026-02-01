function showSection(sectionId) {
  
  const sections = ['home', 'subjects', 'homework', 'notices', 'profile', 'results', 'timetable'];
  sections.forEach(id => {
   
  document.getElementById(id).style.display = 'none';
  });
  
  document.getElementById(sectionId).style.display = 'block';

if (sectionId === "results") { 
  const role = 
  localStorage.getItem("role");
  if (role === "teacher") { 
 document.getElementById("teacherPanel").style.display = "block";
 
 document.getElementById("studentPanel").style.display = "none";
  } else {
 
 document.getElementById("teacherPanel").style.display = "none";
 
 document.getElementById("studentPanel").style.display = "block";
      loadResults();
    }
  }
}
function loadPhoto(event) {
  const image =
 document.getElementById("profilePic");
   const file = event.target.files[0];
   
   const reader = new FileReader();
   reader.onload = function() {
     image.src = reader.result;
     localStorage.setItem("profilePhoto",reader.result);
   };
   if (file) {
     reader.readAsDataURL(file);
     }
}

window.onload = function() {
  const savedPhoto = 
  localStorage.getItem("profilePhoto");
   if (savedPhoto) {
     
  document.getElementById("profilePic").
  src = savedPhoto;
      }
   
   const savedName = 
   localStorage.getItem("studentName");
      if (savedName) {
   document.getElementById("studentName").value = savedName;
   }
   
   const savedClass = 
   localStorage.getItem("studentClass");
   if (savedClass) {
   
   document.getElementById("studentClass").value = savedClass;
   }
   };
   
   function saveProfile() {
     const name = 
   document.getElementById("studentName").value;
     const studentClass = 
   document.getElementById("studentClass").value;
    localStorage.setItem("studentName", name);
    localStorage.setItem("studentClass", studentClass);
    
    document.getElementById("saveMsg").innerText = "Profile saved successfully!";
   }
   
   function saveResults() {
     localStorage.setItem("math",
     document.getElementById("math").value);
     localStorage.setItem("english",
     document.getElementById("english").value);
     localStorage.setItem("science",
     document.getElementById("science").value);
     localStorage.setItem("agriculture",
     document.getElementById("agriculture").value);
     
     document.getElementById("resultMsg").innerText ="Results saved successfully!";
   }
   
  window.onload = function() {
    if (localStorage.getItem("math")) {
  
  document.getElementById("math").value = localStorage.getItem("math");
  
  document.getElementById("english").value = localStorage.getItem("english");
  
  document.getElementById("science").value = localStorage.getItem("science");
  
  document.getElementById("agriculture").value = localStorage.getItem("agriculture");
    }
  };
  
  function saveResults() {
    localStorage.setItem("math", document.getElementById("math").value);
    localStorage.setItem("english", document.getElementById("english").value);
    localStorage.setItem("science", document.getElementById("science").value);
    localStorage.getItem("agriculture", document.getElementById("agriculture").value);
    
    document.getElementById("resultmsg").innerText = "Results saved!";
  }
  
  function loadResults() {
    document.getElementById("showMath").innerText = localStorage.getItem("math") || "Not available";
    document.getElementById("showEnglish").innerText = localStorage.getItem("english") || "Not available";
    document.getElementById("showScience").innerText = localStorage.getItem("science") || "Not available";
    document.getElementById("showAgriculture").innerText = localStorage.getItem("agriculture") || "Not available";
  }
  
  function autoGrade() { 
    const marks = 
    document.getElementById("marks").value;
    
    document.getElementById("grade").innerText = "Grade" + grade;
  }
  
    