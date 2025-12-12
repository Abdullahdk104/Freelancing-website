 const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));





//    let slides = document.querySelectorAll(".clientCarousel");
//   let current = 0;

//   document.getElementById("nextBtn").addEventListener("click", function () {
//     // remove current slide
//     slides[current].classList.add("hidden");

//     // move to next slide
//     current = (current + 1) % slides.length;

//     // show next slide
//     slides[current].classList.remove("hidden");
//   });




  let slides = document.querySelectorAll(".clientCarousel");
  let current = 0;

  const showSlide = (index) => {
    slides.forEach((slide) => slide.classList.add("hidden"));
    slides[index].classList.remove("hidden");
  };

  document.getElementById("nextBtn").addEventListener("click", () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });







let form = document.getElementById("loginForm");
let email = document.getElementById("email");
let password = document.getElementById("password");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (email.value === "") {
    alert("Please enter email");
    return;
  }

  if (password.value === "") {
    alert("Please enter password");
    return;
  }

  alert("Login Successful!");
});





let passwordInput = document.getElementById("password");


function checkStrength(password) {
      const strength = document.getElementById("strength");
      if (password.length < 6) {
        strength.textContent = "Weak password";
        strength.className = "text-red-500";
      } else if (password.length < 10) {
        strength.textContent = "Moderate password";
        strength.className = "text-yellow-500";
      } else {
        strength.textContent = "Strong password";
        strength.className = "text-green-500";
      }
    }