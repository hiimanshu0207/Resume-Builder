// Initialize Particles
particlesJS('particles-js', {
  "particles": {
    "number": {"value": 80},
    "color": {"value": "#ffffff"},
    "shape": {"type": "circle"},
    "opacity": {"value": 0.5},
    "size": {"value": 3},
    "line_linked": {"enable": true, "distance": 150, "color": "#ffffff", "opacity":0.4, "width":1},
    "move": {"enable": true, "speed": 2}
  },
  "interactivity": {
    "events": {"onhover": {"enable": true, "mode": "repulse"}},
    "modes": {"repulse": {"distance": 100}}
  }
});

// Generate Resume Preview
function generateResume() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const linkedin = document.getElementById("linkedin").value || "linkedin.com/in/username";
  const skills = document.getElementById("skills").value.split(",");
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;

  const preview = document.getElementById("resume-preview");
  preview.style.opacity = 0;

  setTimeout(() => {
    document.getElementById("preview-name").innerText = name || "Your Name";
    document.getElementById("preview-email").innerText = email || "example@mail.com";
    document.getElementById("preview-phone").innerText = phone || "1234567890";
    document.getElementById("preview-linkedin").innerText = linkedin;

    const skillsList = document.getElementById("preview-skills");
    skillsList.innerHTML = "";
    skills.forEach(skill => {
      if (skill.trim() !== "") {
        const li = document.createElement("li");
        li.innerText = skill.trim();
        skillsList.appendChild(li);
      }
    });

    document.getElementById("preview-education").innerText = education;
    document.getElementById("preview-experience").innerText = experience;

    preview.style.opacity = 1;
  }, 200);
}

// Change Theme
