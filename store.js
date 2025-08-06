// Farm Store Data and Functionality
class FarmStore {
  constructor() {
    this.products = [
      // Vegetables
      {
        id: 101,
        name: "Organic Tomatoes",
        category: "vegetables",
        price: 4.99,
        unit: "lb",
        image: "/placeholder.svg?height=300&width=300&text=Organic+Tomatoes",
        description: "Vine-ripened organic tomatoes, perfect for salads and cooking.",
        inStock: true,
        featured: true,
        nutrition: "Rich in vitamin C and lycopene",
        origin: "Grown in our greenhouse",
      },
      {
        id: 102,
        name: "Fresh Lettuce Mix",
        category: "vegetables",
        price: 3.49,
        unit: "bunch",
        image: "/placeholder.svg?height=300&width=300&text=Fresh+Lettuce",
        description: "Crisp mixed lettuce varieties including romaine, butter, and red leaf.",
        inStock: true,
        featured: false,
        nutrition: "High in folate and vitamin K",
        origin: "Field grown organically",
      },
      {
        id: 103,
        name: "Rainbow Carrots",
        category: "vegetables",
        price: 2.99,
        unit: "lb",
        image: "/placeholder.svg?height=300&width=300&text=Rainbow+Carrots",
        description: "Colorful heirloom carrots in purple, orange, and yellow varieties.",
        inStock: true,
        featured: true,
        nutrition: "Packed with beta-carotene",
        origin: "Heritage seed varieties",
      },
      {
        id: 104,
        name: "Organic Spinach",
        category: "vegetables",
        price: 3.99,
        unit: "bunch",
        image: "/placeholder.svg?height=300&width=300&text=Organic+Spinach",
        description: "Fresh baby spinach leaves, perfect for salads and smoothies.",
        inStock: true,
        featured: false,
        nutrition: "Iron and vitamin A powerhouse",
        origin: "Hydroponic grown",
      },
      {
        id: 105,
        name: "Bell Pepper Trio",
        category: "vegetables",
        price: 5.49,
        unit: "3-pack",
        image: "/placeholder.svg?height=300&width=300&text=Bell+Peppers",
        description: "Red, yellow, and green bell peppers grown without pesticides.",
        inStock: true,
        featured: false,
        nutrition: "High in vitamin C",
        origin: "Greenhouse grown",
      },

      // Fruits
      {
        id: 201,
        name: "Honeycrisp Apples",
        category: "fruits",
        price: 4.49,
        unit: "lb",
        image: "/placeholder.svg?height=300&width=300&text=Honeycrisp+Apples",
        description: "Sweet and crispy apples, perfect for snacking or baking.",
        inStock: true,
        featured: true,
        nutrition: "Fiber and natural sugars",
        origin: "Our heritage orchard",
      },
      {
        id: 202,
        name: "Fresh Strawberries",
        category: "fruits",
        price: 6.99,
        unit: "pint",
        image: "/placeholder.svg?height=300&width=300&text=Fresh+Strawberries",
        description: "Sweet, juicy strawberries picked at peak ripeness.",
        inStock: true,
        featured: true,
        nutrition: "Vitamin C and antioxidants",
        origin: "Field grown organically",
      },
      {
        id: 203,
        name: "Organic Blueberries",
        category: "fruits",
        price: 7.99,
        unit: "pint",
        image: "/placeholder.svg?height=300&width=300&text=Organic+Blueberries",
        description: "Plump, sweet blueberries bursting with flavor and nutrients.",
        inStock: true,
        featured: false,
        nutrition: "Antioxidant superfood",
        origin: "Wild cultivated bushes",
      },
      {
        id: 204,
        name: "Seasonal Peaches",
        category: "fruits",
        price: 5.99,
        unit: "lb",
        image: "/placeholder.svg?height=300&width=300&text=Fresh+Peaches",
        description: "Juicy, tree-ripened peaches with incredible sweetness.",
        inStock: false,
        featured: false,
        nutrition: "Vitamin A and potassium",
        origin: "Local orchard partnership",
      },

      // Herbs
      {
        id: 301,
        name: "Fresh Basil",
        category: "herbs",
        price: 2.49,
        unit: "bunch",
        image: "/placeholder.svg?height=300&width=300&text=Fresh+Basil",
        description: "Aromatic sweet basil, perfect for pasta, pizza, and pesto.",
        inStock: true,
        featured: true,
        nutrition: "Anti-inflammatory properties",
        origin: "Greenhouse grown",
      },
      {
        id: 302,
        name: "Organic Cilantro",
        category: "herbs",
        price: 1.99,
        unit: "bunch",
        image: "/placeholder.svg?height=300&width=300&text=Organic+Cilantro",
        description: "Fresh cilantro with bright, citrusy flavor for Mexican and Asian dishes.",
        inStock: true,
        featured: false,
        nutrition: "Detoxifying herbs",
        origin: "Hydroponic system",
      },
      {
        id: 303,
        name: "Rosemary Sprigs",
        category: "herbs",
        price: 3.49,
        unit: "bunch",
        image: "/placeholder.svg?height=300&width=300&text=Fresh+Rosemary",
        description: "Fragrant rosemary perfect for roasting and Mediterranean cooking.",
        inStock: true,
        featured: false,
        nutrition: "Memory-boosting properties",
        origin: "Perennial herb garden",
      },

      // Dairy
      {
        id: 401,
        name: "Farm Fresh Eggs",
        category: "dairy",
        price: 5.99,
        unit: "dozen",
        image: "/placeholder.svg?height=300&width=300&text=Farm+Fresh+Eggs",
        description: "Free-range eggs from our happy hens, rich in nutrients.",
        inStock: true,
        featured: true,
        nutrition: "Complete protein source",
        origin: "Our free-range chickens",
      },
      {
        id: 402,
        name: "Artisan Goat Cheese",
        category: "dairy",
        price: 8.99,
        unit: "8oz",
        image: "/placeholder.svg?height=300&width=300&text=Goat+Cheese",
        description: "Creamy, tangy goat cheese made from our goat milk.",
        inStock: true,
        featured: false,
        nutrition: "Easier to digest than cow milk",
        origin: "Our on-site creamery",
      },
      {
        id: 403,
        name: "Raw Honey",
        category: "pantry",
        price: 12.99,
        unit: "16oz jar",
        image: "/placeholder.svg?height=300&width=300&text=Raw+Honey",
        description: "Pure, unfiltered honey from our beehives with wildflower notes.",
        inStock: true,
        featured: true,
        nutrition: "Natural enzymes and antioxidants",
        origin: "Our bee colonies",
      },

      // Pantry
      {
        id: 501,
        name: "Organic Flour",
        category: "pantry",
        price: 6.49,
        unit: "5lb bag",
        image: "/placeholder.svg?height=300&width=300&text=Organic+Flour",
        description: "Stone-ground organic wheat flour, perfect for baking.",
        inStock: true,
        featured: false,
        nutrition: "Whole grain nutrition",
        origin: "Local grain mill",
      },
      {
        id: 502,
        name: "Maple Syrup",
        category: "pantry",
        price: 15.99,
        unit: "16oz bottle",
        image: "/placeholder.svg?height=300&width=300&text=Maple+Syrup",
        description: "Pure maple syrup tapped from our sugar maple trees.",
        inStock: true,
        featured: true,
        nutrition: "Natural minerals",
        origin: "Our maple grove",
      },
      {
        id: 503,
        name: "Pickled Vegetables",
        category: "pantry",
        price: 7.99,
        unit: "16oz jar",
        image: "/placeholder.svg?height=300&width=300&text=Pickled+Vegetables",
        description: "House-made pickled vegetables using our farm produce.",
        inStock: true,
        featured: false,
        nutrition: "Probiotic benefits",
        origin: "Made in our kitchen",
      },
    ]

    this.currentFilter = "all"
    this.currentSearch = ""
    this.displayedProducts = 8
    this.productsPerLoad = 4

    this.init()
  }

  init() {
    this.renderProducts()
    this.setupEventListeners()
  }

  setupEventListeners() {
    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.handleFilterChange(e.target.dataset.category)
      })
    })

    // Search functionality
    const searchInput = document.getElementById("storeSearch")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.handleSearch(e.target.value)
      })
    }

    // Load more button
    const loadMoreBtn = document.getElementById("loadMoreBtn")
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        this.loadMoreProducts()
      })
    }
  }

  handleFilterChange(category) {
    this.currentFilter = category
    this.displayedProducts = 8

    // Update active filter button
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active")
    })
    document.querySelector(`[data-category="${category}"]`).classList.add("active")

    this.renderProducts()
  }

  handleSearch(searchTerm) {
    this.currentSearch = searchTerm.toLowerCase()
    this.displayedProducts = 8
    this.renderProducts()
  }

  getFilteredProducts() {
    let filtered = this.products

    // Apply category filter
    if (this.currentFilter !== "all") {
      filtered = filtered.filter((product) => product.category === this.currentFilter)
    }

    // Apply search filter
    if (this.currentSearch) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(this.currentSearch) ||
          product.description.toLowerCase().includes(this.currentSearch),
      )
    }

    return filtered
  }

  renderProducts() {
    const storeGrid = document.getElementById("storeGrid")
    const loadMoreBtn = document.getElementById("loadMoreBtn")

    if (!storeGrid) return

    const filteredProducts = this.getFilteredProducts()
    const productsToShow = filteredProducts.slice(0, this.displayedProducts)

    storeGrid.innerHTML = productsToShow.map((product) => this.createProductCard(product)).join("")

    // Show/hide load more button
    if (loadMoreBtn) {
      loadMoreBtn.style.display = filteredProducts.length > this.displayedProducts ? "block" : "none"
    }

    // Add animation classes
    setTimeout(() => {
      document.querySelectorAll(".store-product-card").forEach((card, index) => {
        card.classList.add("fade-up", `stagger-${(index % 4) + 1}`)
        card.classList.add("animate-in")
      })
    }, 100)
  }

  createProductCard(product) {
    const stockStatus = product.inStock ? "in-stock" : "out-of-stock"
    const stockText = product.inStock ? "In Stock" : "Out of Stock"
    const featuredBadge = product.featured ? '<div class="featured-badge">Featured</div>' : ""

    return `
      <div class="store-product-card ${stockStatus}" data-id="${product.id}">
        ${featuredBadge}
        <div class="product-image-container">
          <img src="${product.image}" alt="${product.name}" class="product-image">
          <div class="product-overlay">
            <button class="btn btn-primary quick-view-btn" onclick="farmStore.showProductModal(${product.id})">
              <i class="fas fa-eye"></i> Quick View
            </button>
          </div>
        </div>
        <div class="store-product-info">
          <div class="product-category">${this.formatCategory(product.category)}</div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-details">
            <div class="product-origin">
              <i class="fas fa-map-marker-alt"></i>
              ${product.origin}
            </div>
            <div class="product-nutrition">
              <i class="fas fa-leaf"></i>
              ${product.nutrition}
            </div>
          </div>
          <div class="product-footer">
            <div class="product-price">
              <span class="price">$${product.price.toFixed(2)}</span>
              <span class="unit">/${product.unit}</span>
            </div>
            <div class="product-actions">
              <div class="stock-status ${stockStatus}">
                <i class="fas ${product.inStock ? "fa-check-circle" : "fa-times-circle"}"></i>
                ${stockText}
              </div>
              ${
                product.inStock
                  ? `<button class="btn btn-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">
                       <i class="fas fa-cart-plus"></i> Add to Cart
                     </button>`
                  : `<button class="btn btn-disabled" disabled>
                       <i class="fas fa-ban"></i> Unavailable
                     </button>`
              }
            </div>
          </div>
        </div>
      </div>
    `
  }

  formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1)
  }

  loadMoreProducts() {
    this.displayedProducts += this.productsPerLoad
    this.renderProducts()
  }

  showProductModal(productId) {
    const product = this.products.find((p) => p.id === productId)
    if (!product) return

    const modal = this.createProductModal(product)
    document.body.appendChild(modal)

    setTimeout(() => {
      modal.classList.add("active")
    }, 10)
  }

  createProductModal(product) {
    const modal = document.createElement("div")
    modal.className = "product-modal"
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${product.name}</h3>
          <button class="close-modal" onclick="this.closest('.product-modal').remove()">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="product-modal-grid">
            <div class="product-modal-image">
              <img src="${product.image}" alt="${product.name}">
              ${product.featured ? '<div class="featured-badge">Featured</div>' : ""}
            </div>
            <div class="product-modal-details">
              <div class="product-category">${this.formatCategory(product.category)}</div>
              <div class="product-price-large">
                <span class="price">$${product.price.toFixed(2)}</span>
                <span class="unit">/${product.unit}</span>
              </div>
              <p class="product-description-full">${product.description}</p>
              
              <div class="product-info-grid">
                <div class="info-item">
                  <i class="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Origin</strong>
                    <p>${product.origin}</p>
                  </div>
                </div>
                <div class="info-item">
                  <i class="fas fa-leaf"></i>
                  <div>
                    <strong>Nutrition</strong>
                    <p>${product.nutrition}</p>
                  </div>
                </div>
                <div class="info-item">
                  <i class="fas ${product.inStock ? "fa-check-circle" : "fa-times-circle"}"></i>
                  <div>
                    <strong>Availability</strong>
                    <p class="${product.inStock ? "in-stock" : "out-of-stock"}">
                      ${product.inStock ? "In Stock" : "Out of Stock"}
                    </p>
                  </div>
                </div>
              </div>

              <div class="modal-actions">
                ${
                  product.inStock
                    ? `<button class="btn btn-primary btn-large" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}'); this.closest('.product-modal').remove();">
                         <i class="fas fa-cart-plus"></i> Add to Cart
                       </button>`
                    : `<button class="btn btn-disabled btn-large" disabled>
                         <i class="fas fa-ban"></i> Currently Unavailable
                       </button>`
                }
                <button class="btn btn-secondary btn-large" onclick="this.closest('.product-modal').remove()">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `

    // Close modal when clicking outside
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove()
      }
    })

    return modal
  }

  getProductById(id) {
    return this.products.find((product) => product.id === id)
  }
}

// Initialize farm store
let farmStore
document.addEventListener("DOMContentLoaded", () => {
  farmStore = new FarmStore()
})
