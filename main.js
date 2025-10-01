const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function() {
    let current = "";

    sections.forEach(section => {
        const sectionTop =section.offsetTop;
        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop - sectionHeight /3) {
            current =section.getAttribute("id")
        }
    })

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current) {
            link.classList.add("active")
        }
    })
})

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // stop the default jump

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    // scroll smoothly to the section
    targetSection.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// ---------------------------------------------HAMBURGER MENU------------------------------------------------
document.querySelector('.hamburger').addEventListener('click', () => document.querySelector('#nav-links').classList.toggle('show'));


// ----------------------------------------------TYPING EFFECT----------------------------------------------
const typed = new Typed('#typed', {
  strings: ["Modern", "Responsive", "Website"],
//   strings: ["Create", "Modern", "and" "Responsive", "Website"]
  typeSpeed: 100,        // speed of typing
  backSpeed: 50,         // speed of backspacing
  backDelay: 1500,       // how long to wait before backspacing
  loop: true,            // keeps looping through strings
  showCursor: true,      // show blinking cursor
  cursorChar: '|',       // character for the cursor
});

// --------------------------------------------------CONTACT FORM-------------------------------------------
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: formData
    });

    if(response.ok) {
      showMsg ("✅ Thank you! Your message has been sent.", "success");
      form.reset();
    } else {
      showMsg ("❌ Oops! Something went wrong. Please try again.", "error")
    }
});

function showMsg(message, type) {
  msg.textContent = message;

  console.log("showMsg called with:", message, type);


  msg.className = "";
  void msg.offsetWidth
  msg.classList.add(type, "show")
  
  msg.addEventListener("animationend", (e) => {
    if (e.animationName === "fadeOut") {
      msg.classList.remove("show", "success", "error");
      msg.style.display = "none";
    }
  }, {once: true})
}



// ---------------------------------------------------BABCK TO TOP ICON-----------------------------------
const backToTop = document.getElementById("backToTop");

window.onscroll = function() {
  if(document.body.scrollTop > 200 || this.document.documentElement.scrollTop > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none"
  }
};

backToTop.onclick = function() {
  window.scrollTo({top: 0, behavior:"smooth"});
};

