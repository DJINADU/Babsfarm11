// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  }),
)

// Enhanced Scroll Animations
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")

          // Special handling for stats counter
          if (entry.target.classList.contains("stats")) {
            this.animateStats(entry.target)
          }
        }
      })
    }, this.observerOptions)

    this.init()
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.setupAnimations())
    } else {
      this.setupAnimations()
    }
  }

  setupAnimations() {
    // Add animation classes to elements
    this.addAnimationClasses()

    // Setup scroll progress indicator
    this.setupScrollIndicator()

    // Setup scroll to top button
    this.setupScrollToTop()

    // Setup parallax effect
    this.setupParallax()

    // Start observing elements
    this.observeElements()
  }

  addAnimationClasses() {
    // Section headers
    document.querySelectorAll(".section-header").forEach((header) => {
      header.classList.add("scroll-animate")
    })

    // Product cards with stagger effect
    document.querySelectorAll(".product-card").forEach((card, index) => {
      card.classList.add("fade-up", `stagger-${(index % 4) + 1}`)
    })

    // Service cards with stagger effect
    document.querySelectorAll(".service-card").forEach((card, index) => {
      card.classList.add("scale-in", `stagger-${(index % 4) + 1}`)
    })

    // About content
    const aboutText = document.querySelector(".about-text")
    const aboutImage = document.querySelector(".about-image")
    if (aboutText) aboutText.classList.add("fade-right")
    if (aboutImage) aboutImage.classList.add("fade-left")

    // Stats
    document.querySelectorAll(".stat").forEach((stat) => {
      stat.classList.add("scroll-animate")
    })

    // Contact items
    document.querySelectorAll(".contact-item").forEach((item) => {
      item.classList.add("scroll-animate")
    })

    // Contact form
    const contactForm = document.querySelector(".contact-form")
    if (contactForm) contactForm.classList.add("fade-left")

    // Footer sections
    document.querySelectorAll(".footer-section").forEach((section) => {
      section.classList.add("scroll-animate")
    })
  }

  observeElements() {
    const elementsToObserve = document.querySelectorAll(`
      .scroll-animate,
      .fade-up,
      .fade-left,
      .fade-right,
      .scale-in,
      .rotate-in,
      .stats
    `)

    elementsToObserve.forEach((el) => {
      this.observer.observe(el)
    })
  }

  animateStats(statsContainer) {
    const counters = statsContainer.querySelectorAll(".stat h4")
    counters.forEach((counter, index) => {
      setTimeout(() => {
        const target = Number.parseInt(counter.textContent)
        this.animateCounter(counter, target)
      }, index * 200)
    })
  }

  animateCounter(element, target, duration = 2000) {
    let start = 0
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        element.textContent = target + "+"
        clearInterval(timer)
      } else {
        element.textContent = Math.floor(start) + "+"
      }
    }, 16)
  }

  setupScrollIndicator() {
    const indicator = document.createElement("div")
    indicator.className = "scroll-indicator"
    document.body.appendChild(indicator)

    window.addEventListener("scroll", () => {
      const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      indicator.style.width = scrolled + "%"
    })
  }

  setupScrollToTop() {
    const scrollBtn = document.createElement("button")
    scrollBtn.className = "scroll-to-top"
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>'
    scrollBtn.setAttribute("aria-label", "Scroll to top")
    document.body.appendChild(scrollBtn)

    // Show/hide button based on scroll position
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        scrollBtn.classList.add("visible")
      } else {
        scrollBtn.classList.remove("visible")
      }
    })

    // Smooth scroll to top
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  setupParallax() {
    const hero = document.querySelector(".hero")
    if (!hero) return

    window.addEventListener("scroll", () => {
      const scrolled = window.scrollY
      const parallax = hero.querySelector("::before")
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    })
  }
}

// Initialize scroll animations
const scrollAnimations = new ScrollAnimations()

// Enhanced page load animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Trigger hero animations
  setTimeout(() => {
    const heroElements = document.querySelectorAll(".hero-title, .hero-subtitle, .hero-buttons, .hero-image img")
    heroElements.forEach((el) => el.classList.add("animate-in"))
  }, 100)
})

// Smooth scrolling enhancement for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 80 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Add scroll-based navbar styling
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Intersection Observer for fade-in animations (keeping existing functionality)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Contact form handling
const contactForm = document.querySelector(".contact-form")
contactForm.addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(this)
  const name = formData.get("name")
  const email = formData.get("email")
  const phone = formData.get("phone")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !message) {
    alert("Please fill in all required fields.")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.")
    return
  }

  // Simulate form submission
  alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`)
  this.reset()
})

// Product card hover effects
document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Service card hover effects
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    const icon = this.querySelector(".service-icon")
    icon.style.transform = "rotate(360deg) scale(1.1)"
    icon.style.transition = "transform 0.5s ease"
  })

  card.addEventListener("mouseleave", function () {
    const icon = this.querySelector(".service-icon")
    icon.style.transform = "rotate(0deg) scale(1)"
  })
})

// Button click effects
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    // Create ripple effect
    const ripple = document.createElement("span")
    const rect = this.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.classList.add("ripple")

    this.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  })
})

// Add ripple CSS
const style = document.createElement("style")
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Add loading animation
const loadingStyle = document.createElement("style")
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`
document.head.appendChild(loadingStyle)

// Load cart functionality
document.addEventListener("DOMContentLoaded", () => {
  // Create script element for cart.js
  const cartScript = document.createElement("script")
  cartScript.src = "cart.js"
  document.head.appendChild(cartScript)

  // Load store functionality
  const storeScript = document.createElement("script")
  storeScript.src = "store.js"
  document.head.appendChild(storeScript)
})
