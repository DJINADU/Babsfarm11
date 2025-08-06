// Shopping Cart Functionality
class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("farmCart")) || []
    this.updateCartDisplay()
  }

  addItem(id, name, price, image, quantity = 1) {
    const existingItem = this.items.find((item) => item.id === id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.items.push({
        id,
        name,
        price,
        image,
        quantity,
      })
    }

    this.saveCart()
    this.updateCartDisplay()
    this.showNotification(`${name} added to cart!`)
  }

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id)
    this.saveCart()
    this.updateCartDisplay()
  }

  updateQuantity(id, quantity) {
    const item = this.items.find((item) => item.id === id)
    if (item) {
      if (quantity <= 0) {
        this.removeItem(id)
      } else {
        item.quantity = quantity
        this.saveCart()
        this.updateCartDisplay()
      }
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0)
  }

  saveCart() {
    localStorage.setItem("farmCart", JSON.stringify(this.items))
  }

  clearCart() {
    this.items = []
    this.saveCart()
    this.updateCartDisplay()
  }

  updateCartDisplay() {
    const cartCount = document.getElementById("cartCount")
    const cartItems = document.getElementById("cartItems")
    const cartTotal = document.getElementById("cartTotal")
    const checkoutBtn = document.querySelector(".btn-checkout")

    // Update cart count
    const itemCount = this.getItemCount()
    cartCount.textContent = itemCount
    cartCount.classList.toggle("hidden", itemCount === 0)

    // Update cart items display
    if (this.items.length === 0) {
      cartItems.innerHTML = `
        <div class="empty-cart">
          <i class="fas fa-shopping-cart"></i>
          <p>Your cart is empty</p>
        </div>
      `
      checkoutBtn.disabled = true
    } else {
      cartItems.innerHTML = this.items
        .map(
          (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-controls">
              <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">
                <i class="fas fa-minus"></i>
              </button>
              <span class="quantity-display">${item.quantity}</span>
              <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">
                <i class="fas fa-plus"></i>
              </button>
              <button class="remove-item" onclick="cart.removeItem(${item.id})">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `,
        )
        .join("")
      checkoutBtn.disabled = false
    }

    // Update total
    cartTotal.textContent = this.getTotal().toFixed(2)
  }

  showNotification(message) {
    const notification = document.createElement("div")
    notification.className = "notification"
    notification.innerHTML = `<i class="fas fa-check-circle"></i>${message}`

    document.body.appendChild(notification)

    setTimeout(() => notification.classList.add("show"), 100)
    setTimeout(() => {
      notification.classList.remove("show")
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }
}

// Initialize cart
const cart = new ShoppingCart()

// Cart functions
function addToCart(id, name, price, image) {
  cart.addItem(id, name, price, image)
}

function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  const cartOverlay = document.getElementById("cartOverlay")

  cartSidebar.classList.toggle("active")
  cartOverlay.classList.toggle("active")

  // Prevent body scroll when cart is open
  document.body.style.overflow = cartSidebar.classList.contains("active") ? "hidden" : ""
}

function checkout() {
  if (cart.items.length === 0) return

  const checkoutModal = document.getElementById("checkoutModal")
  const orderSummary = document.getElementById("orderSummary")
  const checkoutTotal = document.getElementById("checkoutTotal")

  // Update order summary
  orderSummary.innerHTML = cart.items
    .map(
      (item) => `
    <div class="summary-item">
      <span>${item.name} x ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `,
    )
    .join("")

  checkoutTotal.textContent = cart.getTotal().toFixed(2)

  checkoutModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeCheckout() {
  const checkoutModal = document.getElementById("checkoutModal")
  checkoutModal.classList.remove("active")
  document.body.style.overflow = ""
}

// Checkout form handling
document.addEventListener("DOMContentLoaded", () => {
  const checkoutForm = document.getElementById("checkoutForm")

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const orderData = {
        customer: {
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
        },
        address: {
          street: formData.get("address"),
          city: formData.get("city"),
          state: formData.get("state"),
          zipCode: formData.get("zipCode"),
        },
        items: cart.items,
        total: cart.getTotal(),
        orderDate: new Date().toISOString(),
      }

      // Simulate order processing
      processOrder(orderData)
    })
  }
})

function processOrder(orderData) {
  const modalBody = document.querySelector(".modal-body")

  // Show loading state
  modalBody.innerHTML = `
    <div class="success-message">
      <i class="fas fa-spinner fa-spin"></i>
      <h3>Processing your order...</h3>
      <p>Please wait while we process your order.</p>
    </div>
  `

  // Simulate API call
  setTimeout(() => {
    // Generate order number
    const orderNumber = "GVF" + Date.now().toString().slice(-6)

    // Show success message
    modalBody.innerHTML = `
      <div class="success-message">
        <i class="fas fa-check-circle"></i>
        <h3>Order Placed Successfully!</h3>
        <p>Thank you for your order, ${orderData.customer.firstName}!</p>
        <p><strong>Order Number:</strong> ${orderNumber}</p>
        <p>We'll send you a confirmation email shortly and will contact you to arrange delivery.</p>
        <button class="btn btn-primary" onclick="completeOrder()">Continue Shopping</button>
      </div>
    `

    // Save order to localStorage (in real app, this would go to a server)
    const orders = JSON.parse(localStorage.getItem("farmOrders")) || []
    orders.push({ ...orderData, orderNumber })
    localStorage.setItem("farmOrders", JSON.stringify(orders))
  }, 2000)
}

function completeOrder() {
  cart.clearCart()
  closeCheckout()
  toggleCart()
  cart.showNotification("Thank you for your order!")
}

// Close modals when clicking outside
document.addEventListener("click", (e) => {
  const checkoutModal = document.getElementById("checkoutModal")
  if (e.target === checkoutModal) {
    closeCheckout()
  }
})

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const cartSidebar = document.getElementById("cartSidebar")
    const checkoutModal = document.getElementById("checkoutModal")

    if (checkoutModal.classList.contains("active")) {
      closeCheckout()
    } else if (cartSidebar.classList.contains("active")) {
      toggleCart()
    }
  }
})
