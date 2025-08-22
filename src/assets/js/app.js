$(document).ready(function () {
  // Navbar Scroll Effect
  $(window).on('scroll', function () {
    $('.navbar').toggleClass('scrolled', $(this).scrollTop() > 50);
  });

  // Typewriter Animation for Hero Title
  const titles = [
    "Uncover Global Treasures",
    "Wander Through Wonders",
    "Experience Epic Adventures",
    "Discover Your Next Journey",
    "Explore the World's Beauty"
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 80;
  const deletingSpeed = 40;
  const pauseDelay = 1500;
  const transitionDelay = 300;

  function type() {
    const currentTitle = titles[titleIndex];
    const $heroTitle = $('#hero-title');

    if (isDeleting && charIndex === 0) {
      $heroTitle.addClass('fade-out');
      setTimeout(() => {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        $heroTitle.removeClass('fade-out');
        type();
      }, transitionDelay);
      return;
    }

    if (isDeleting) {
      $heroTitle.text(currentTitle.substring(0, charIndex--));
    } else {
      $heroTitle.text(currentTitle.substring(0, charIndex++));
    }

    if (!isDeleting && charIndex === currentTitle.length + 1) {
      isDeleting = true;
      setTimeout(type, pauseDelay);
    } else if (isDeleting && charIndex < 0) {
      setTimeout(type, transitionDelay);
    } else {
      setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    }
  }
  type();

  // Smooth scrolling for navigation links
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top - 80
      }, 800);
    }
  });

  // Carousel Navigation
  let currentIndex = 0;
  const cards = $('.destination-card');
  const totalCards = cards.length;

  function updateCarousel() {
    cards.removeClass('center-card');
    cards.eq(currentIndex).addClass('center-card');
    
    // Scroll to center card
    const centerCard = cards.eq(currentIndex);
    const container = $('.cards-container');
    const cardWidth = centerCard.outerWidth();
    const scrollPosition = centerCard.position().left - (container.width() / 2) + (cardWidth / 2);
    
    container.animate({
      scrollLeft: scrollPosition
    }, 500);
  }

  $('.carousel-nav.next').on('click', function() {
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel();
  });

  $('.carousel-nav.prev').on('click', function() {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateCarousel();
  });

  // Initialize carousel
  updateCarousel();

  // Scroll Animation
  function animateOnScroll() {
    $('.animate-on-scroll').each(function() {
      const elementTop = $(this).offset().top;
      const elementBottom = elementTop + $(this).outerHeight();
      const viewportTop = $(window).scrollTop();
      const viewportBottom = viewportTop + $(window).height();

      if (elementBottom > viewportTop && elementTop < viewportBottom) {
        $(this).addClass('animated');
      }
    });
  }

  // Initial check for elements in viewport
  animateOnScroll();

  // Check on scroll
  $(window).on('scroll', animateOnScroll);

  // Contact Form Handling
  $('.contact-form').on('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: $('#name').val(),
      email: $('#email').val(),
      subject: $('#subject').val(),
      message: $('#message').val()
    };

    // Simple validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showNotification('Please fill in all fields.', 'error');
      return;
    }

    // Simulate form submission
    const submitBtn = $(this).find('button[type="submit"]');
    const originalText = submitBtn.text();
    
    submitBtn.prop('disabled', true).text('Sending...');
    
    setTimeout(() => {
      showNotification('Thank you! Your message has been sent successfully.', 'success');
      $(this)[0].reset();
      submitBtn.prop('disabled', false).text(originalText);
    }, 2000);
  });

  // Newsletter Form
  $('.newsletter-form button').on('click', function() {
    const email = $(this).siblings('input').val();
    
    if (!email || !isValidEmail(email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }

    const btn = $(this);
    const originalText = btn.text();
    
    btn.prop('disabled', true).text('Subscribing...');
    
    setTimeout(() => {
      showNotification('Thank you for subscribing!', 'success');
      btn.siblings('input').val('');
      btn.prop('disabled', false).text(originalText);
    }, 1500);
  });

  // Email validation helper
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Notification system
  function showNotification(message, type) {
    const notification = $(`
      <div class="notification notification-${type}">
        <div class="notification-content">
          <span class="notification-message">${message}</span>
          <button class="notification-close">&times;</button>
        </div>
      </div>
    `);

    $('body').append(notification);
    
    // Animate in
    setTimeout(() => {
      notification.addClass('show');
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.removeClass('show');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);

    // Manual close
    notification.find('.notification-close').on('click', function() {
      notification.removeClass('show');
      setTimeout(() => {
        notification.remove();
      }, 300);
    });
  }

  // Destination card hover effects
  $('.destination-card').on('mouseenter', function() {
    $(this).addClass('hovered');
  }).on('mouseleave', function() {
    $(this).removeClass('hovered');
  });

  // Feature items animation
  $('.feature-item').on('mouseenter', function() {
    $(this).addClass('feature-hover');
  }).on('mouseleave', function() {
    $(this).removeClass('feature-hover');
  });

  // Social links hover effect
  $('.social-links a').on('mouseenter', function() {
    $(this).addClass('social-hover');
  }).on('mouseleave', function() {
    $(this).removeClass('social-hover');
  });

  // Parallax effect for hero section
  $(window).on('scroll', function() {
    const scrolled = $(window).scrollTop();
    const hero = $('.hero');
    const heroHeight = hero.height();
    
    if (scrolled < heroHeight) {
      const parallax = scrolled * 0.5;
      hero.css('transform', `translateY(${parallax}px)`);
    }
  });

  // Initialize tooltips
  $('[data-bs-toggle="tooltip"]').tooltip();

  // Add loading animation
  $(window).on('load', function() {
    $('body').addClass('loaded');
  });
});
