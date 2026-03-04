// app.js - Funcionalidades interactivas mejoradas

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    console.log('TechStyle - Aplicación iniciada correctamente');

    // Verificar que los datos estén disponibles
    if (typeof TechStyleAPI === 'undefined') {
        console.error('Error: TechStyleAPI no está definido. Asegúrate de que data.js se cargue antes que app.js');
        return;
    }

    // ==================== CARGAR PRODUCTOS DINÁMICAMENTE ====================
    class ProductLoader {
        constructor() {
            this.productsGrid = document.querySelector('.deals .products-grid');
            this.categoriesGrid = document.querySelector('.categories .categories-grid');
            this.init();
        }

        init() {
            console.log('Inicializando ProductLoader...');
            this.loadProducts();
            this.loadCategories();
        }

        loadProducts() {
            if (!this.productsGrid) {
                console.warn('No se encontró el contenedor de productos');
                return;
            }

            try {
                // Obtener productos de TechStyleAPI
                const products = TechStyleAPI.getProducts();
                console.log('Productos cargados:', products);

                if (!products || products.length === 0) {
                    console.warn('No hay productos disponibles');
                    return;
                }

                // Tomar solo los primeros 4 productos para la sección de ofertas
                const featuredProducts = products.filter(p => p.featured).slice(0, 4);
                
                // Limpiar el grid manteniendo un producto de ejemplo como fallback
                const originalContent = this.productsGrid.innerHTML;
                
                if (featuredProducts.length > 0) {
                    this.productsGrid.innerHTML = featuredProducts.map(product => this.renderProductCard(product)).join('');
                    console.log('Productos renderizados correctamente');
                } else {
                    console.log('Usando productos de respaldo');
                    this.productsGrid.innerHTML = originalContent;
                }

            } catch (error) {
                console.error('Error al cargar productos:', error);
            }
        }

        renderProductCard(product) {
            // Determinar el badge
            let badge = '';
            if (product.onSale) {
                badge = '<div class="product-badge sale">Sale</div>';
            } else if (product.isNew) {
                badge = '<div class="product-badge new">New</div>';
            } else if (product.featured) {
                badge = '<div class="product-badge hot">Hot</div>';
            }

            // Obtener la primera imagen o placeholder
            const imageUrl = product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/300x300';

            // Renderizar estrellas según rating
            const stars = this.renderStars(product.rating || 4.5);

            // Formatear precio
            const priceHtml = this.formatPrice(product);

            return `
                <div class="product-card" data-product-id="${product.id}">
                    ${badge}
                    <div class="product-image">
                        <img src="${imageUrl}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                        <h3>${product.name}</h3>
                        <div class="product-rating">
                            ${stars}
                            <span class="rating-count">(${product.reviewCount || 0})</span>
                        </div>
                        <div class="product-price">
                            ${priceHtml}
                        </div>
                        <button class="add-to-cart-btn" onclick="window.cart && window.cart.addItem({
                            id: '${product.id}',
                            name: '${product.name.replace(/'/g, "\\'")}',
                            price: ${product.price},
                            image: '${imageUrl}'
                        })">Add to Cart</button>
                    </div>
                </div>
            `;
        }

        renderStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            
            let starsHtml = '';
            
            for (let i = 0; i < fullStars; i++) {
                starsHtml += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                starsHtml += '<i class="fas fa-star-half-alt"></i>';
            }
            
            for (let i = 0; i < emptyStars; i++) {
                starsHtml += '<i class="far fa-star"></i>';
            }
            
            return starsHtml;
        }

        formatPrice(product) {
            if (product.onSale && product.comparePrice) {
                return `
                    <span class="old-price">$${product.comparePrice.toFixed(2)}</span>
                    <span class="new-price">$${product.price.toFixed(2)}</span>
                `;
            } else if (product.variants && Object.keys(product.variants.colors || {}).length > 0) {
                // Si tiene variantes, mostrar rango de precios (simulado)
                return `<span class="price">Desde $${product.price.toFixed(2)}</span>`;
            } else {
                return `<span class="price">$${product.price.toFixed(2)}</span>`;
            }
        }

        getCategoryName(categoryId) {
            try {
                const categories = TechStyleAPI.getCategories();
                const category = categories.find(c => c.id === categoryId);
                return category ? category.name : 'Accesorios';
            } catch (error) {
                return 'Accesorios';
            }
        }

        loadCategories() {
            if (!this.categoriesGrid) return;

            try {
                const categories = TechStyleAPI.getCategories();
                const featuredCategories = categories.filter(c => c.featured).slice(0, 6);

                if (featuredCategories.length > 0) {
                    this.categoriesGrid.innerHTML = featuredCategories.map(cat => `
                        <div class="category-card" data-category-id="${cat.id}">
                            <img src="${cat.image}" alt="${cat.name}" loading="lazy">
                            <h3>${cat.name}</h3>
                            <p>${cat.productCount} products</p>
                        </div>
                    `).join('');
                }
            } catch (error) {
                console.error('Error al cargar categorías:', error);
            }
        }
    }

    // ==================== NEWSLETTER POPUP ====================
    class NewsletterPopup {
        constructor() {
            this.popup = document.getElementById('newsletterPopup');
            this.closeBtn = document.querySelector('.close-popup');
            this.dontShowCheckbox = document.querySelector('.checkbox-label input');
            this.form = document.querySelector('.newsletter-form');
            
            this.init();
        }

        init() {
            if (!this.popup) return;

            // Mostrar popup después de 4 segundos (si no se ha marcado "no mostrar")
            setTimeout(() => {
                if (!localStorage.getItem('dontShowNewsletter')) {
                    this.popup.classList.add('show');
                }
            }, 4000);

            // Cerrar popup
            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => {
                    this.popup.classList.remove('show');
                });
            }

            // Recordar preferencia "No mostrar más"
            if (this.dontShowCheckbox) {
                this.dontShowCheckbox.addEventListener('change', (e) => {
                    if (e.target.checked) {
                        localStorage.setItem('dontShowNewsletter', 'true');
                        this.popup.classList.remove('show');
                    } else {
                        localStorage.removeItem('dontShowNewsletter');
                    }
                });
            }

            // Procesar formulario
            if (this.form) {
                this.form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const email = this.form.querySelector('input[type="email"]').value;
                    
                    if (email && this.isValidEmail(email)) {
                        this.showNotification('¡Gracias por suscribirte!', 'success');
                        this.form.reset();
                        this.popup.classList.remove('show');
                        
                        // Guardar email en localStorage
                        let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
                        subscribers.push({ email, date: new Date().toISOString() });
                        localStorage.setItem('subscribers', JSON.stringify(subscribers));
                    } else {
                        this.showNotification('Por favor ingresa un email válido', 'error');
                    }
                });
            }

            // Cerrar popup haciendo clic fuera
            this.popup.addEventListener('click', (e) => {
                if (e.target === this.popup) {
                    this.popup.classList.remove('show');
                }
            });
        }

        isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        showNotification(message, type) {
            const notification = document.createElement('div');
            notification.className = `cart-notification ${type}`;
            notification.innerHTML = `
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => notification.classList.add('show'), 10);
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }
    }

    // ==================== HERO SLIDER ====================
    class HeroSlider {
        constructor() {
            this.slides = document.querySelectorAll('.slide');
            this.prevBtn = document.querySelector('.slider-nav.prev');
            this.nextBtn = document.querySelector('.slider-nav.next');
            this.currentSlide = 0;
            this.autoSlideInterval = null;
            
            if (this.slides.length > 0) {
                this.init();
            }
        }

        init() {
            this.createIndicators();
            
            if (this.prevBtn) {
                this.prevBtn.addEventListener('click', () => this.prevSlide());
            }
            if (this.nextBtn) {
                this.nextBtn.addEventListener('click', () => this.nextSlide());
            }
            
            this.startAutoSlide();
            
            const sliderContainer = document.querySelector('.hero-slider');
            if (sliderContainer) {
                sliderContainer.addEventListener('mouseenter', () => this.stopAutoSlide());
                sliderContainer.addEventListener('mouseleave', () => this.startAutoSlide());
            }
        }

        createIndicators() {
            const indicatorsContainer = document.createElement('div');
            indicatorsContainer.className = 'slider-indicators';
            
            for (let i = 0; i < this.slides.length; i++) {
                const indicator = document.createElement('button');
                indicator.className = `slider-indicator ${i === 0 ? 'active' : ''}`;
                indicator.setAttribute('data-slide', i);
                indicator.addEventListener('click', () => this.goToSlide(i));
                indicatorsContainer.appendChild(indicator);
            }
            
            document.querySelector('.hero-slider').appendChild(indicatorsContainer);
        }

        updateIndicators() {
            document.querySelectorAll('.slider-indicator').forEach((indicator, index) => {
                indicator.classList.toggle('active', index === this.currentSlide);
            });
        }

        showSlide(index) {
            if (index < 0) index = this.slides.length - 1;
            if (index >= this.slides.length) index = 0;
            
            this.slides.forEach(slide => slide.classList.remove('active'));
            this.slides[index].classList.add('active');
            this.currentSlide = index;
            this.updateIndicators();
        }

        nextSlide() { this.showSlide(this.currentSlide + 1); }
        prevSlide() { this.showSlide(this.currentSlide - 1); }
        goToSlide(index) { this.showSlide(index); }
        
        startAutoSlide() {
            this.stopAutoSlide();
            this.autoSlideInterval = setInterval(() => this.nextSlide(), 5000);
        }
        
        stopAutoSlide() {
            if (this.autoSlideInterval) {
                clearInterval(this.autoSlideInterval);
                this.autoSlideInterval = null;
            }
        }
    }

    // ==================== COUNTDOWN TIMER ====================
    class CountdownTimer {
        constructor() {
            this.daysSpan = document.querySelector('.days');
            this.hoursSpan = document.querySelector('.hours');
            this.minutesSpan = document.querySelector('.minutes');
            this.secondsSpan = document.querySelector('.seconds');
            
            if (this.daysSpan && this.hoursSpan && this.minutesSpan && this.secondsSpan) {
                // Fecha objetivo: 14 de agosto de 2026
                this.targetDate = new Date('2026-08-14T15:36:24').getTime();
                this.update();
                setInterval(() => this.update(), 1000);
            }
        }

        update() {
            const now = new Date().getTime();
            const distance = this.targetDate - now;
            
            if (distance < 0) {
                this.daysSpan.textContent = '0';
                this.hoursSpan.textContent = '00';
                this.minutesSpan.textContent = '00';
                this.secondsSpan.textContent = '00';
                
                const countdownContainer = document.querySelector('.countdown');
                if (countdownContainer) {
                    countdownContainer.innerHTML = '<span class="expired">¡Oferta expirada!</span>';
                }
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            this.daysSpan.textContent = days;
            this.hoursSpan.textContent = hours.toString().padStart(2, '0');
            this.minutesSpan.textContent = minutes.toString().padStart(2, '0');
            this.secondsSpan.textContent = seconds.toString().padStart(2, '0');
        }
    }

    // ==================== SISTEMA DE CARRITO ====================
    class ShoppingCart {
        constructor() {
            this.cartItems = [];
            this.cartCount = document.querySelector('.cart-count');
            this.cartIcon = document.querySelector('.cart-icon');
            this.loadCart();
            this.init();
        }

        init() {
            this.createCartPanel();
            this.updateUI();
            
            if (this.cartIcon) {
                this.cartIcon.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleCart();
                });
            }
        }

        createCartPanel() {
            if (document.querySelector('.cart-panel')) return;
            
            const panel = document.createElement('div');
            panel.className = 'cart-panel';
            panel.innerHTML = `
                <div class="cart-panel-header">
                    <h3>Tu Carrito</h3>
                    <button class="close-cart"><i class="fas fa-times"></i></button>
                </div>
                <div class="cart-panel-items"></div>
                <div class="cart-panel-footer">
                    <div class="cart-total">
                        <span>Total:</span>
                        <span class="total-amount">$0.00</span>
                    </div>
                    <button class="btn-checkout">Proceder al Pago</button>
                </div>
            `;
            document.body.appendChild(panel);
            
            this.panel = panel;
            this.closeCartBtn = panel.querySelector('.close-cart');
            this.cartItemsContainer = panel.querySelector('.cart-panel-items');
            this.totalAmount = panel.querySelector('.total-amount');
            
            this.closeCartBtn.addEventListener('click', () => this.toggleCart());
            
            panel.addEventListener('click', (e) => {
                if (e.target === panel) {
                    this.toggleCart();
                }
            });
        }

        addItem(product) {
            const existingItem = this.cartItems.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cartItems.push({ ...product, quantity: 1 });
            }
            
            this.saveCart();
            this.updateUI();
            this.showNotification('Producto añadido al carrito', 'success');
        }

        removeItem(productId) {
            this.cartItems = this.cartItems.filter(item => item.id !== productId);
            this.saveCart();
            this.updateUI();
        }

        updateQuantity(productId, change) {
            const item = this.cartItems.find(item => item.id === productId);
            if (item) {
                item.quantity = Math.max(1, item.quantity + change);
                this.saveCart();
                this.updateUI();
            }
        }

        loadCart() {
            const savedCart = localStorage.getItem('techstyle_cart');
            if (savedCart) {
                try {
                    this.cartItems = JSON.parse(savedCart);
                } catch (e) {
                    this.cartItems = [];
                }
            }
        }

        saveCart() {
            localStorage.setItem('techstyle_cart', JSON.stringify(this.cartItems));
        }

        updateUI() {
            const totalItems = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
            if (this.cartCount) {
                this.cartCount.textContent = totalItems;
            }
            
            if (this.cartItemsContainer) {
                if (this.cartItems.length === 0) {
                    this.cartItemsContainer.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
                    this.totalAmount.textContent = '$0.00';
                } else {
                    this.cartItemsContainer.innerHTML = this.cartItems.map(item => `
                        <div class="cart-item" data-id="${item.id}">
                            <img src="${item.image || 'https://via.placeholder.com/60x60'}" alt="${item.name}" class="cart-item-image">
                            <div class="cart-item-details">
                                <h4>${item.name}</h4>
                                <div class="cart-item-price">$${(item.price || 0).toFixed(2)}</div>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn minus">-</button>
                                    <span>${item.quantity}</span>
                                    <button class="quantity-btn plus">+</button>
                                </div>
                            </div>
                            <button class="remove-item"><i class="fas fa-trash"></i></button>
                        </div>
                    `).join('');
                    
                    const total = this.cartItems.reduce((sum, item) => sum + ((item.price || 0) * item.quantity), 0);
                    this.totalAmount.textContent = `$${total.toFixed(2)}`;
                    
                    this.cartItemsContainer.querySelectorAll('.cart-item').forEach(itemEl => {
                        const id = itemEl.dataset.id;
                        const minusBtn = itemEl.querySelector('.minus');
                        const plusBtn = itemEl.querySelector('.plus');
                        const removeBtn = itemEl.querySelector('.remove-item');
                        
                        minusBtn.addEventListener('click', () => this.updateQuantity(id, -1));
                        plusBtn.addEventListener('click', () => this.updateQuantity(id, 1));
                        removeBtn.addEventListener('click', () => this.removeItem(id));
                    });
                }
            }
        }

        toggleCart() {
            if (this.panel) {
                this.panel.classList.toggle('active');
            }
        }

        showNotification(message, type) {
            const notification = document.createElement('div');
            notification.className = `cart-notification ${type}`;
            notification.innerHTML = `
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => notification.classList.add('show'), 10);
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }
    }

    // ==================== MÓDULO DE BÚSQUEDA ====================
    class SearchModule {
        constructor() {
            this.searchInput = document.querySelector('.search-input');
            this.searchBtn = document.querySelector('.search-btn');
            this.init();
        }

        init() {
            if (this.searchInput) {
                this.searchInput.addEventListener('input', () => this.handleSearch());
                this.searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.performSearch();
                });
            }
            
            if (this.searchBtn) {
                this.searchBtn.addEventListener('click', () => this.performSearch());
            }
        }

        handleSearch() {
            const term = this.searchInput.value.trim().toLowerCase();
            if (term.length > 2) {
                this.showSuggestions(term);
            } else {
                this.hideSuggestions();
            }
        }

        showSuggestions(term) {
            try {
                const products = TechStyleAPI.getProducts();
                const suggestions = products
                    .filter(p => p.name.toLowerCase().includes(term))
                    .slice(0, 5)
                    .map(p => p.name);
                
                let suggestionsBox = document.querySelector('.search-suggestions');
                
                if (!suggestionsBox) {
                    suggestionsBox = document.createElement('div');
                    suggestionsBox.className = 'search-suggestions';
                    this.searchInput.parentElement.appendChild(suggestionsBox);
                }
                
                if (suggestions.length > 0) {
                    suggestionsBox.innerHTML = suggestions.map(s => `
                        <div class="suggestion-item">${s}</div>
                    `).join('');
                    suggestionsBox.style.display = 'block';
                    
                    suggestionsBox.querySelectorAll('.suggestion-item').forEach(item => {
                        item.addEventListener('click', () => {
                            this.searchInput.value = item.textContent;
                            this.performSearch();
                            this.hideSuggestions();
                        });
                    });
                } else {
                    this.hideSuggestions();
                }
            } catch (error) {
                console.error('Error en sugerencias:', error);
            }
        }

        hideSuggestions() {
            const suggestionsBox = document.querySelector('.search-suggestions');
            if (suggestionsBox) {
                suggestionsBox.style.display = 'none';
            }
        }

        performSearch() {
            const term = this.searchInput.value.trim();
            if (term) {
                console.log('Buscando:', term);
                this.showNotification(`Buscando "${term}"...`);
            }
        }

        showNotification(message) {
            const notification = document.createElement('div');
            notification.className = 'cart-notification info';
            notification.innerHTML = `<span>${message}</span>`;
            document.body.appendChild(notification);
            
            setTimeout(() => notification.classList.add('show'), 10);
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        }
    }

    // ==================== MEGAMENU ====================
    class MegaMenu {
        constructor() {
            this.menuItems = document.querySelectorAll('.has-megamenu');
            this.init();
        }

        init() {
            this.menuItems.forEach(item => {
                const megamenu = item.querySelector('.megamenu');
                
                if (megamenu) {
                    if (window.innerWidth > 992) {
                        this.setupDesktop(item, megamenu);
                    } else {
                        this.setupMobile(item, megamenu);
                    }
                }
            });
        }

        setupDesktop(item, megamenu) {
            item.addEventListener('mouseenter', () => {
                megamenu.style.display = 'block';
            });
            
            item.addEventListener('mouseleave', () => {
                megamenu.style.display = 'none';
            });
        }

        setupMobile(item, megamenu) {
            const link = item.querySelector('a');
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                this.menuItems.forEach(i => {
                    const m = i.querySelector('.megamenu');
                    if (m && m !== megamenu) {
                        m.style.display = 'none';
                    }
                });
                
                megamenu.style.display = megamenu.style.display === 'block' ? 'none' : 'block';
            });
        }
    }

    // ==================== MOBILE MENU ====================
    class MobileMenu {
        constructor() {
            this.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            this.mainNav = document.querySelector('.main-nav');
            this.init();
        }

        init() {
            if (this.mobileMenuBtn && this.mainNav) {
                this.mobileMenuBtn.addEventListener('click', () => {
                    this.mainNav.style.display = this.mainNav.style.display === 'block' ? 'none' : 'block';
                });
            }
        }
    }

    // ==================== ANIMACIONES SCROLL ====================
    class ScrollAnimations {
        constructor() {
            this.animatedElements = document.querySelectorAll('.feature-item, .category-card, .product-card, .section-title');
            this.init();
        }

        init() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            this.animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                observer.observe(el);
            });
        }
    }

    // ==================== INICIALIZAR TODOS LOS MÓDULOS ====================
    
    // Inicializar productos y categorías
    const productLoader = new ProductLoader();
    
    // Inicializar otros componentes
    const newsletter = new NewsletterPopup();
    const slider = new HeroSlider();
    const countdown = new CountdownTimer();
    const cart = new ShoppingCart();
    const search = new SearchModule();
    const megamenu = new MegaMenu();
    const mobileMenu = new MobileMenu();
    const scrollAnimations = new ScrollAnimations();

    // Hacer el carrito accesible globalmente
    window.cart = cart;
    
    console.log('Todos los módulos inicializados correctamente');
});