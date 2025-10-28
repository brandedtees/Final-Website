// ===== Initialize AOS Animation =====
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: true
});

// ===== Mobile Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

// ===== Portfolio Lightbox =====
function openLightbox(img) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  if (lightbox && lightboxImg) {
    lightboxImg.src = img.src;
    lightbox.style.display = 'flex';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.style.display = 'none';
  }
}

// ===== Design Preview Tool =====
document.addEventListener('DOMContentLoaded', function() {
  const logoUpload = document.getElementById('logoUpload');
  const uploadedLogo = document.getElementById('uploadedLogo');
  const logoOverlay = document.getElementById('logoOverlay');
  const logoSize = document.getElementById('logoSize');
  const positionBtns = document.querySelectorAll('.position-btn');
  const uploadArea = document.getElementById('uploadArea');

  // Handle logo upload
  if (logoUpload) {
    logoUpload.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(event) {
          uploadedLogo.src = event.target.result;
          uploadedLogo.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Drag and drop
  if (uploadArea) {
    uploadArea.addEventListener('dragover', function(e) {
      e.preventDefault();
      uploadArea.style.borderColor = '#fdd835';
    });

    uploadArea.addEventListener('dragleave', function() {
      uploadArea.style.borderColor = 'rgba(253, 216, 53, 0.3)';
    });

    uploadArea.addEventListener('drop', function(e) {
      e.preventDefault();
      uploadArea.style.borderColor = 'rgba(253, 216, 53, 0.3)';
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(event) {
          uploadedLogo.src = event.target.result;
          uploadedLogo.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Logo size control
  if (logoSize) {
    logoSize.addEventListener('input', function() {
      const size = this.value;
      uploadedLogo.style.width = size + 'px';
    });
  }

  // Position controls
  positionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      positionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const position = this.dataset.position;
      if (position === 'center') {
        logoOverlay.style.top = '50%';
        logoOverlay.style.left = '50%';
      } else if (position === 'left') {
        logoOverlay.style.top = '30%';
        logoOverlay.style.left = '25%';
      } else if (position === 'back') {
        logoOverlay.style.top = '40%';
        logoOverlay.style.left = '50%';
      }
    });
  });
});


// ===== Razorpay Payment Integration =====

document.addEventListener('DOMContentLoaded', function() {
  var rzpBtn = document.getElementById('rzp-btn');
  if (rzpBtn) {
    rzpBtn.onclick = function(e) {
      e.preventDefault();
      var options = {
        key: "rzp_test_RYW5v1ZHSHSOkj", // Put your real live or test key
        amount: 49900, // 49900 paise = ₹499
        currency: "INR",
        name: "Branded Tees",
        description: "Sample Order Payment",
        image: "images/logo.png",
        handler: function (response){
          alert("Payment Successful! Payment id: " + response.razorpay_payment_id);
        },
        prefill: {
          name: "",
          email: "",
          contact: ""
        },
        theme: {
          color: "#fdd835"
        },
        method: { upi: true, netbanking: true, card: true, wallet: true } // Make sure UPI is listed
      };
      var rzp = new Razorpay(options);
      rzp.open();
    }
  }
});

// ===== Testimonials Carousel =====
document.addEventListener('DOMContentLoaded', function() {
  let testimonialIndex = 0;
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let autoSlideTimer;

  if (slides.length === 0) return;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    if (slides[index]) slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
  }

  function nextSlide() {
    testimonialIndex = (testimonialIndex + 1) % slides.length;
    showSlide(testimonialIndex);
  }

  function prevSlide() {
    testimonialIndex = (testimonialIndex - 1 + slides.length) % slides.length;
    showSlide(testimonialIndex);
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 5000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideTimer);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      nextSlide();
      stopAutoSlide();
      startAutoSlide();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      prevSlide();
      stopAutoSlide();
      startAutoSlide();
    });
  }

  dots.forEach(function(dot, index) {
    dot.addEventListener('click', function() {
      testimonialIndex = index;
      showSlide(index);
      stopAutoSlide();
      startAutoSlide();
    });
  });

  const wrapper = document.querySelector('.testimonials-carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoSlide);
    wrapper.addEventListener('mouseleave', startAutoSlide);
  }

  showSlide(0);
  startAutoSlide();
});

// ===== Contact Form Submission =====
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('formMessage');
const submitButton = document.getElementById('submitButton');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        window.location.href = 'thankyou.html';
      } else {
        formMessage.textContent = 'Oops! Something went wrong. Please try again.';
        formMessage.style.color = '#ff5555';
        submitButton.disabled = false;
        submitButton.textContent = 'Submit Request';
      }
    } catch (error) {
      formMessage.textContent = 'Network error. Please check your connection.';
      formMessage.style.color = '#ff5555';
      submitButton.disabled = false;
      submitButton.textContent = 'Submit Request';
    }
  });
}

// ===== Trusted Logos Carousel Pause on Hover =====
const track = document.querySelector('.carousel-track');
if (track) {
  track.addEventListener('mouseover', () => {
    track.style.animationPlayState = 'paused';
  });
  track.addEventListener('mouseout', () => {
    track.style.animationPlayState = 'running';
  });
}

// Professional Floating Widgets JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Back to Top Button
  const backToTop = document.getElementById('backToTop');
  
  // Show/hide on scroll
  function toggleBackToTop() {
    if (window.pageYOffset > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }
  
  // Smooth scroll to top
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
  // Event listeners
  window.addEventListener('scroll', toggleBackToTop);
  backToTop.addEventListener('click', scrollToTop);
  
  // Initial check
  toggleBackToTop();
  
  // Optional: Dim widgets when Tawk.to is open
  if (typeof Tawk_API !== 'undefined') {
    Tawk_API.onChatMaximized = function() {
      document.querySelector('.widget-container').style.opacity = '0.4';
      backToTop.style.opacity = '0.4';
    };
    
    Tawk_API.onChatMinimized = function() {
      document.querySelector('.widget-container').style.opacity = '1';
      backToTop.style.opacity = '1';
    };
  }
});


// Tawk.to calls this function when status changes
window.Tawk_API = window.Tawk_API || {};
window.Tawk_API.onChatMaximized = function(){
  document.getElementById('backToTop').style.display = 'none';
}
window.Tawk_API.onChatMinimized = function(){
  document.getElementById('backToTop').style.display = '';
}

// PROFESSIONAL FLOATING WIDGETS JAVASCRIPT
document.addEventListener('DOMContentLoaded', function() {
  // Back to Top Button Functionality
  const backToTop = document.getElementById('backToTop');
  // Show/hide back to top button on scroll
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', function() {
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
});
  

  // Smooth scroll to top
  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  // Hide widgets when Tawk.to is maximized (optional)
  if (typeof Tawk_API !== 'undefined') {
    Tawk_API.onChatMaximized = function(){
      document.querySelector('.widget-container').style.opacity = '0.3';
    };
    Tawk_API.onChatMinimized = function(){
      document.querySelector('.widget-container').style.opacity = '1';
    };
  }
});

var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/68ff8c535d2b45194d82cc28';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();

// Position Tawk.to correctly
Tawk_API.onLoad = function(){
  var tawkContainer = document.getElementsByClassName('tawk-min-container')[0];
  if(tawkContainer) {
    tawkContainer.style.bottom = '20px';
    tawkContainer.style.right = '20px';
  }
};

