// data.js - Datos completos para la tienda TechStyle
// Incluye productos, categorías, clientes, pedidos y funcionalidades de persistencia

// ==================== DATOS PRINCIPALES ====================

const TechStyleData = {
    // Configuración de la tienda
    store: {
        name: 'TechStyle',
        currency: 'USD',
        taxRate: 0.16, // 16% IVA
        shippingCost: 5.99,
        freeShippingThreshold: 99,
        email: 'info@techstyle.com',
        phone: '123 4567 890',
        address: '1234 Street, Suite 500, New York, NY'
    },

    // ==================== CATEGORÍAS ====================
    categories: [
        {
            id: 'cat1',
            name: 'Cases',
            slug: 'cases',
            icon: 'fa-mobile-alt',
            iconColor: '#1a2b4c',
            iconBg: '#e6e9f0',
            image: 'https://images.pexels.com/photos/6311390/pexels-photo-6311390.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 11,
            featured: true
        },
        {
            id: 'cat2',
            name: 'Screen Protectors',
            slug: 'screen-protectors',
            image: 'https://images.pexels.com/photos/1630976/pexels-photo-1630976.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 4,
            featured: true
        },
        {
            id: 'cat3',
            name: 'MagSafe',
            slug: 'magsafe',
            image: 'https://images.pexels.com/photos/1630971/pexels-photo-1630971.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 2,
            featured: true
        },
        {
            id: 'cat4',
            name: 'Cables',
            slug: 'cables',
            image: 'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 5,
            featured: true
        },
        {
            id: 'cat5',
            name: 'Chargers',
            slug: 'chargers',
            image: 'https://images.pexels.com/photos/1631001/pexels-photo-1631001.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 4,
            featured: true
        },
        {
            id: 'cat6',
            name: 'Power Banks',
            slug: 'power-banks',
            image: 'https://images.pexels.com/photos/1631003/pexels-photo-1631003.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 3,
            featured: true
        },
        {
            id: 'cat7',
            name: 'Headphones',
            slug: 'headphones',
            image: 'https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
            productCount: 3,
            featured: true
        }
    ],

    // ==================== MARCAS ====================
    brands: [
        {
            id: 'brand1',
            name: 'Apple',
            slug: 'apple',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'
        },
        {
            id: 'brand2',
            name: 'Samsung',
            slug: 'samsung',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg'
        },
        {
            id: 'brand4',
            name: 'Anker',
            slug: 'anker',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Anker_logo.svg'
        },
        {
            id: 'brand5',
            name: 'JBL',
            slug: 'jbl',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/JBL_logo.svg'
        },
        {
            id: 'brand6',
            name: 'Belkin',
            slug: 'belkin',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Belkin_logo.svg'
        }
    ],

    // ==================== PRODUCTOS ====================
    products: [
        {
            id: 'prod1',
            name: 'Apple iPhone 15 Pro Leather Case',
            slug: 'apple-iphone-15-pro-leather-case',
            price: 49.99,
            comparePrice: 59.99,
            category: 'cat1',
            brand: 'brand1',
            images: [
                'https://images.pexels.com/photos/6311390/pexels-photo-6311390.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
                'https://images.pexels.com/photos/1630972/pexels-photo-1630972.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
                'https://images.pexels.com/photos/1630973/pexels-photo-1630973.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop'
            ],
            description: 'Premium leather case with MagSafe compatibility for iPhone 15 Pro.',
            shortDescription: 'Premium leather case with MagSafe',
            rating: 4.5,
            reviewCount: 128,
            inStock: true,
            featured: true,
            onSale: true,
            isNew: false,
            tags: ['premium', 'leather', 'magsafe'],
            variants: {
                colors: ['Negro', 'Marrón', 'Azul Marino'],
                sizes: ['iPhone 15 Pro', 'iPhone 15 Pro Max']
            },
            stock: { 'Negro-iPhone 15 Pro': 15 },
            specifications: { 'Material': 'Cuero genuino', 'Compatibilidad': 'MagSafe' }
        },
        {
            id: 'prod14',
            name: 'JBL Tune 720BT Wireless Headphones',
            slug: 'jbl-tune-720bt-wireless-headphones',
            price: 79.99,
            comparePrice: 99.99,
            category: 'cat7',
            brand: 'brand5',
            images: [
                'https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
                'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop'
            ],
            description: 'Wireless over-ear headphones with 40h battery life and JBL Pure Bass sound.',
            shortDescription: 'Wireless headphones with 40h battery',
            rating: 4.5,
            reviewCount: 156,
            inStock: true,
            featured: true,
            onSale: true,
            isNew: false,
            tags: ['wireless', 'over-ear', 'bass'],
            variants: {
                colors: ['Negro', 'Azul', 'Blanco'],
                sizes: ['Estándar']
            },
            stock: { 'Negro-Estándar': 35 },
            specifications: { 'Batería': '40h', 'Conectividad': 'Bluetooth 5.3' }
        },
        {
            id: 'prod15',
            name: 'Apple AirPods Pro (2nd Gen)',
            slug: 'apple-airpods-pro-2nd-gen',
            price: 249.99,
            comparePrice: 279.99,
            category: 'cat7',
            brand: 'brand1',
            images: [
                'https://images.pexels.com/photos/1630977/pexels-photo-1630977.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
                'https://images.pexels.com/photos/1630978/pexels-photo-1630978.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop'
            ],
            description: 'Active Noise Cancellation, Adaptive Audio, and Personalized Spatial Audio.',
            shortDescription: 'Premium wireless earbuds with ANC',
            rating: 4.8,
            reviewCount: 892,
            inStock: true,
            featured: true,
            onSale: true,
            isNew: true,
            tags: ['airpods', 'anc', 'wireless'],
            variants: { colors: ['Blanco'], sizes: ['Estándar'] },
            stock: { 'Blanco-Estándar': 40 },
            specifications: { 'Cancelación ruido': 'Sí', 'Chip': 'H2' }
        },
        {
            id: 'prod8',
            name: 'Anker 322 USB-C to USB-C Cable',
            slug: 'anker-322-usb-c-to-usb-c-cable',
            price: 14.99,
            comparePrice: 19.99,
            category: 'cat4',
            brand: 'brand4',
            images: [
                'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
                'https://images.pexels.com/photos/1631001/pexels-photo-1631001.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop'
            ],
            description: 'Durable braided nylon cable with 60W fast charging support.',
            shortDescription: 'Durable braided USB-C cable',
            rating: 4.6,
            reviewCount: 156,
            inStock: true,
            featured: true,
            onSale: true,
            isNew: false,
            tags: ['usb-c', 'braided', 'fast charging'],
            variants: { colors: ['Negro'], sizes: ['1.8m'] },
            stock: { 'Negro-1.8m': 55 },
            specifications: { 'Potencia': '60W', 'Material': 'Nailon trenzado' }
        }
    ],
    // ==================== CLIENTES ====================
    customers: [
        {
            id: 'cust1',
            name: 'Juan Pérez',
            email: 'juan.perez@email.com',
            phone: '555-0101',
            address: 'Av. Principal 123, Ciudad de México',
            registrationDate: '2024-01-15',
            totalSpent: 459.94,
            ordersCount: 3,
            wishlist: ['prod1', 'prod8', 'prod14']
        },
        {
            id: 'cust2',
            name: 'María García',
            email: 'maria.garcia@email.com',
            phone: '555-0102',
            address: 'Calle Secundaria 456, Monterrey',
            registrationDate: '2024-01-20',
            totalSpent: 589.96,
            ordersCount: 4,
            wishlist: ['prod6', 'prod10', 'prod15']
        },
        {
            id: 'cust3',
            name: 'Carlos López',
            email: 'carlos.lopez@email.com',
            phone: '555-0103',
            address: 'Plaza Mayor 789, Guadalajara',
            registrationDate: '2024-01-25',
            totalSpent: 309.96,
            ordersCount: 2,
            wishlist: ['prod2', 'prod5', 'prod12']
        },
        {
            id: 'cust4',
            name: 'Ana Martínez',
            email: 'ana.martinez@email.com',
            phone: '555-0104',
            address: 'Boulevard Central 321, Puebla',
            registrationDate: '2024-02-01',
            totalSpent: 134.98,
            ordersCount: 1,
            wishlist: ['prod4', 'prod9']
        },
        {
            id: 'cust5',
            name: 'Roberto Sánchez',
            email: 'roberto.sanchez@email.com',
            phone: '555-0105',
            address: 'Avenida Reforma 654, Querétaro',
            registrationDate: '2024-02-05',
            totalSpent: 279.98,
            ordersCount: 2,
            wishlist: ['prod7', 'prod13', 'prod16']
        }
    ],

    // ==================== PEDIDOS ====================
    orders: [
        {
            id: 'ORD-2024-001',
            customerId: 'cust1',
            date: '2024-01-15',
            status: 'entregado',
            paymentMethod: 'tarjeta',
            shippingMethod: 'express',
            items: [
                {
                    productId: 'prod1',
                    variant: 'Negro-iPhone 15 Pro',
                    quantity: 1,
                    price: 49.99
                },
                {
                    productId: 'prod8',
                    variant: 'Negro-1.8m',
                    quantity: 2,
                    price: 14.99
                },
                {
                    productId: 'prod14',
                    variant: 'Negro-Estándar',
                    quantity: 1,
                    price: 79.99
                }
            ],
            subtotal: 159.96,
            tax: 25.59,
            shipping: 0,
            total: 185.55,
            notes: 'Entregar en horario laboral'
        },
        {
            id: 'ORD-2024-002',
            customerId: 'cust2',
            date: '2024-01-20',
            status: 'entregado',
            paymentMethod: 'paypal',
            shippingMethod: 'estándar',
            items: [
                {
                    productId: 'prod6',
                    variant: 'Blanco-1m',
                    quantity: 1,
                    price: 39.99
                },
                {
                    productId: 'prod10',
                    variant: 'Blanco-20W',
                    quantity: 2,
                    price: 18.99
                },
                {
                    productId: 'prod15',
                    variant: 'Blanco-Estándar',
                    quantity: 1,
                    price: 249.99
                }
            ],
            subtotal: 327.96,
            tax: 52.47,
            shipping: 5.99,
            total: 386.42,
            notes: ''
        },
        {
            id: 'ORD-2024-003',
            customerId: 'cust3',
            date: '2024-01-25',
            status: 'enviado',
            paymentMethod: 'tarjeta',
            shippingMethod: 'express',
            items: [
                {
                    productId: 'prod2',
                    variant: 'Negro-Galaxy S24 Ultra',
                    quantity: 1,
                    price: 29.99
                },
                {
                    productId: 'prod5',
                    variant: 'Transparente-Galaxy S24 Ultra',
                    quantity: 1,
                    price: 24.99
                },
                {
                    productId: 'prod12',
                    variant: 'Negro-10000mAh',
                    quantity: 1,
                    price: 29.99
                }
            ],
            subtotal: 84.97,
            tax: 13.60,
            shipping: 0,
            total: 98.57,
            notes: 'Incluir factura'
        },
        {
            id: 'ORD-2024-004',
            customerId: 'cust4',
            date: '2024-02-01',
            status: 'entregado',
            paymentMethod: 'transferencia',
            shippingMethod: 'estándar',
            items: [
                {
                    productId: 'prod4',
                    variant: 'Negro-iPhone 15 Pro Max',
                    quantity: 1,
                    price: 34.99
                },
                {
                    productId: 'prod9',
                    variant: 'Blanco-2m',
                    quantity: 2,
                    price: 19.99
                }
            ],
            subtotal: 74.97,
            tax: 12.00,
            shipping: 5.99,
            total: 92.96,
            notes: ''
        },
        {
            id: 'ORD-2024-005',
            customerId: 'cust5',
            date: '2024-02-05',
            status: 'procesando',
            paymentMethod: 'tarjeta',
            shippingMethod: 'express',
            items: [
                {
                    productId: 'prod7',
                    variant: 'Negro-Universal',
                    quantity: 1,
                    price: 29.99
                },
                {
                    productId: 'prod13',
                    variant: 'Negro-10000mAh',
                    quantity: 1,
                    price: 49.99
                },
                {
                    productId: 'prod16',
                    variant: 'Negro-44mm',
                    quantity: 1,
                    price: 49.99
                }
            ],
            subtotal: 129.97,
            tax: 20.80,
            shipping: 0,
            total: 150.77,
            notes: 'Urgente'
        },
        {
            id: 'ORD-2024-006',
            customerId: 'cust2',
            date: '2024-02-10',
            status: 'pendiente',
            paymentMethod: 'paypal',
            shippingMethod: 'estándar',
            items: [
                {
                    productId: 'prod11',
                    variant: 'Blanco-Estándar',
                    quantity: 1,
                    price: 99.99
                },
                {
                    productId: 'prod3',
                    variant: 'Transparente-P60 Pro',
                    quantity: 1,
                    price: 19.99
                }
            ],
            subtotal: 119.98,
            tax: 19.20,
            shipping: 5.99,
            total: 145.17,
            notes: ''
        }
    ],

    // ==================== RESEÑAS ====================
    reviews: [
        {
            id: 'rev1',
            productId: 'prod1',
            customerId: 'cust1',
            rating: 5,
            title: 'Excelente calidad',
            comment: 'El cuero se siente premium y el imán MagSafe es muy fuerte.',
            date: '2024-01-20',
            verified: true
        },
        {
            id: 'rev2',
            productId: 'prod1',
            customerId: 'cust3',
            rating: 4,
            title: 'Muy buen producto',
            comment: 'Buen material, pero un poco caro.',
            date: '2024-01-28',
            verified: true
        },
        {
            id: 'rev3',
            productId: 'prod8',
            customerId: 'cust2',
            rating: 5,
            title: 'Cable resistente',
            comment: 'El trenzado se ve muy duradero y carga rápido.',
            date: '2024-01-22',
            verified: true
        },
        {
            id: 'rev4',
            productId: 'prod14',
            customerId: 'cust1',
            rating: 4,
            title: 'Buen sonido',
            comment: 'Buena calidad de sonido, la batería dura mucho.',
            date: '2024-01-25',
            verified: true
        },
        {
            id: 'rev5',
            productId: 'prod15',
            customerId: 'cust2',
            rating: 5,
            title: 'Mejores audífonos',
            comment: 'La cancelación de ruido es increíble.',
            date: '2024-01-30',
            verified: true
        }
    ],

    // ==================== PROMOCIONES ====================
    promotions: [
        {
            id: 'promo1',
            code: 'BIENVENIDO10',
            description: '10% de descuento en primera compra',
            discountType: 'percentage',
            discountValue: 10,
            minPurchase: 0,
            validFrom: '2024-01-01',
            validTo: '2024-12-31',
            usageLimit: 1000,
            usedCount: 156
        },
        {
            id: 'promo2',
            code: 'ENVIOGRATIS',
            description: 'Envío gratis en compras mayores a $50',
            discountType: 'free_shipping',
            minPurchase: 50,
            validFrom: '2024-01-01',
            validTo: '2024-12-31',
            usageLimit: null,
            usedCount: 342
        },
        {
            id: 'promo3',
            code: 'VERANO20',
            description: '20% de descuento en accesorios',
            discountType: 'percentage',
            discountValue: 20,
            minPurchase: 30,
            validFrom: '2024-06-01',
            validTo: '2024-08-31',
            usageLimit: 500,
            usedCount: 89,
            applicableCategories: ['cat2', 'cat4', 'cat5']
        }
    ],

    // ==================== BLOG POSTS ====================
    blogPosts: [
        {
            id: 'blog1',
            title: 'Must-Have Accessories for Your New Phone',
            slug: 'must-have-accessories',
            excerpt: 'Discover essential smartphone accessories that elevate your device, from stylish cases to powerful chargers and more!',
            content: '...',
            author: 'Joe Doe',
            authorAvatar: 'https://via.placeholder.com/96x96',
            category: 'Guides',
            image: 'https://via.placeholder.com/600x362',
            date: '2024-07-25',
            comments: 1,
            featured: true
        },
        {
            id: 'blog2',
            title: 'Power Banks for Every Device',
            slug: 'power-banks-for-every-device',
            excerpt: 'Your essential smartphone accessory for reliable, on-the-go charging. Keep your devices powered anytime, anywhere.',
            content: '...',
            author: 'Joe Doe',
            authorAvatar: 'https://via.placeholder.com/96x96',
            category: 'Guides, Trends',
            image: 'https://via.placeholder.com/600x362',
            date: '2024-08-06',
            comments: 0,
            featured: true
        },
        {
            id: 'blog3',
            title: 'Choose the Perfect Phone Case',
            slug: 'choose-perfect-phone-case',
            excerpt: 'Discover stylish, protective phone cases that safeguard your smartphone while showcasing your personal style.',
            content: '...',
            author: 'Joe Doe',
            authorAvatar: 'https://via.placeholder.com/96x96',
            category: 'Deals, Guides',
            image: 'https://via.placeholder.com/600x362',
            date: '2024-08-06',
            comments: 0,
            featured: true
        },
        {
            id: 'blog4',
            title: 'Boost Your Battery Life',
            slug: 'boost-battery-life',
            excerpt: 'Enhance your smartphone\'s battery life with top-notch accessories. Stay powered all day, every day.',
            content: '...',
            author: 'Joe Doe',
            authorAvatar: 'https://via.placeholder.com/96x96',
            category: 'Guides',
            image: 'https://via.placeholder.com/600x362',
            date: '2024-07-31',
            comments: 0,
            featured: true
        }
    ],

    // ==================== TESTIMONIALES ====================
    testimonials: [
        {
            id: 'test1',
            customerName: 'John Doe',
            customerAvatar: 'https://via.placeholder.com/65x65',
            rating: 4.5,
            comment: 'Love my new case—stylish and sturdy! Perfect fit for my phone. Highly recommend!',
            date: '2023-11-15'
        },
        {
            id: 'test2',
            customerName: 'Jessica Doe',
            customerAvatar: 'https://via.placeholder.com/65x65',
            rating: 5,
            comment: 'The screen protector saved my phone! Great quality and easy to apply. Very satisfied.',
            date: '2023-11-15'
        },
        {
            id: 'test3',
            customerName: 'Michael Smith',
            customerAvatar: 'https://via.placeholder.com/65x65',
            rating: 5,
            comment: 'Fast shipping and excellent customer service. Will definitely buy again.',
            date: '2023-11-20'
        },
        {
            id: 'test4',
            customerName: 'Sarah Johnson',
            customerAvatar: 'https://via.placeholder.com/65x65',
            rating: 4.5,
            comment: 'The wireless charger works perfectly with my iPhone. Very convenient!',
            date: '2023-11-25'
        }
    ],

    // ==================== MÉTODOS DE PAGO ====================
    paymentMethods: [
        {
            id: 'pm1',
            name: 'Tarjeta de crédito/débito',
            icon: 'fa-credit-card',
            enabled: true
        },
        {
            id: 'pm2',
            name: 'PayPal',
            icon: 'fa-paypal',
            enabled: true
        },
        {
            id: 'pm3',
            name: 'Transferencia bancaria',
            icon: 'fa-university',
            enabled: true
        },
        {
            id: 'pm4',
            name: 'Apple Pay',
            icon: 'fa-apple-pay',
            enabled: true
        },
        {
            id: 'pm5',
            name: 'Google Pay',
            icon: 'fa-google-pay',
            enabled: true
        }
    ],

    // ==================== MÉTODOS DE ENVÍO ====================
    shippingMethods: [
        {
            id: 'ship1',
            name: 'Estándar',
            description: 'Entrega en 5-7 días hábiles',
            cost: 5.99,
            estimatedDays: '5-7'
        },
        {
            id: 'ship2',
            name: 'Express',
            description: 'Entrega en 2-3 días hábiles',
            cost: 12.99,
            estimatedDays: '2-3'
        },
        {
            id: 'ship3',
            name: 'Gratis',
            description: 'En compras mayores a $99',
            cost: 0,
            minPurchase: 99,
            estimatedDays: '5-7'
        }
    ]
};

// ==================== FUNCIONES DE PERSISTENCIA ====================

// Inicializar datos en localStorage
function initializeTechStyleData() {
    // Verificar si ya existen datos
    if (!localStorage.getItem('techstyle_products')) {
        localStorage.setItem('techstyle_products', JSON.stringify(TechStyleData.products));
    }

    if (!localStorage.getItem('techstyle_categories')) {
        localStorage.setItem('techstyle_categories', JSON.stringify(TechStyleData.categories));
    }

    if (!localStorage.getItem('techstyle_customers')) {
        localStorage.setItem('techstyle_customers', JSON.stringify(TechStyleData.customers));
    }

    if (!localStorage.getItem('techstyle_orders')) {
        localStorage.setItem('techstyle_orders', JSON.stringify(TechStyleData.orders));
    }

    if (!localStorage.getItem('techstyle_reviews')) {
        localStorage.setItem('techstyle_reviews', JSON.stringify(TechStyleData.reviews));
    }

    if (!localStorage.getItem('techstyle_promotions')) {
        localStorage.setItem('techstyle_promotions', JSON.stringify(TechStyleData.promotions));
    }

    if (!localStorage.getItem('techstyle_blog')) {
        localStorage.setItem('techstyle_blog', JSON.stringify(TechStyleData.blogPosts));
    }

    if (!localStorage.getItem('techstyle_testimonials')) {
        localStorage.setItem('techstyle_testimonials', JSON.stringify(TechStyleData.testimonials));
    }

    // Inicializar carrito vacío
    if (!localStorage.getItem('techstyle_cart')) {
        localStorage.setItem('techstyle_cart', JSON.stringify([]));
    }

    // Inicializar wishlist vacía
    if (!localStorage.getItem('techstyle_wishlist')) {
        localStorage.setItem('techstyle_wishlist', JSON.stringify([]));
    }
}

// Ejecutar inicialización
initializeTechStyleData();

// ==================== FUNCIONES DE UTILIDAD PARA ACCEDER A LOS DATOS ====================

window.TechStyleAPI = {
    // Obtener datos
    getProducts: () => JSON.parse(localStorage.getItem('techstyle_products')),
    getCategories: () => JSON.parse(localStorage.getItem('techstyle_categories')),
    getCustomers: () => JSON.parse(localStorage.getItem('techstyle_customers')),
    getOrders: () => JSON.parse(localStorage.getItem('techstyle_orders')),
    getReviews: () => JSON.parse(localStorage.getItem('techstyle_reviews')),
    getPromotions: () => JSON.parse(localStorage.getItem('techstyle_promotions')),
    getBlogPosts: () => JSON.parse(localStorage.getItem('techstyle_blog')),
    getTestimonials: () => JSON.parse(localStorage.getItem('techstyle_testimonials')),
    getCart: () => JSON.parse(localStorage.getItem('techstyle_cart')),
    getWishlist: () => JSON.parse(localStorage.getItem('techstyle_wishlist')),
    getStoreInfo: () => TechStyleData.store,
    getBrands: () => TechStyleData.brands,
    getPaymentMethods: () => TechStyleData.paymentMethods,
    getShippingMethods: () => TechStyleData.shippingMethods,

    // Guardar datos
    saveProducts: (products) => localStorage.setItem('techstyle_products', JSON.stringify(products)),
    saveCategories: (categories) => localStorage.setItem('techstyle_categories', JSON.stringify(categories)),
    saveCustomers: (customers) => localStorage.setItem('techstyle_customers', JSON.stringify(customers)),
    saveOrders: (orders) => localStorage.setItem('techstyle_orders', JSON.stringify(orders)),
    saveReviews: (reviews) => localStorage.setItem('techstyle_reviews', JSON.stringify(reviews)),
    savePromotions: (promotions) => localStorage.setItem('techstyle_promotions', JSON.stringify(promotions)),
    saveBlogPosts: (posts) => localStorage.setItem('techstyle_blog', JSON.stringify(posts)),
    saveTestimonials: (testimonials) => localStorage.setItem('techstyle_testimonials', JSON.stringify(testimonials)),
    saveCart: (cart) => localStorage.setItem('techstyle_cart', JSON.stringify(cart)),
    saveWishlist: (wishlist) => localStorage.setItem('techstyle_wishlist', JSON.stringify(wishlist)),

    // Obtener productos filtrados
    getFeaturedProducts: () => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.filter(p => p.featured === true);
    },

    getProductsByCategory: (categoryId) => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.filter(p => p.category === categoryId);
    },

    getProductsByBrand: (brandId) => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.filter(p => p.brand === brandId);
    },

    getProductById: (productId) => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.find(p => p.id === productId);
    },

    getProductsOnSale: () => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.filter(p => p.onSale === true);
    },

    getNewProducts: () => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        return products.filter(p => p.isNew === true);
    },

    searchProducts: (query) => {
        const products = JSON.parse(localStorage.getItem('techstyle_products'));
        const searchTerm = query.toLowerCase();
        return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            (p.tags && p.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
        );
    },

    // Obtener pedidos de un cliente
    getOrdersByCustomer: (customerId) => {
        const orders = JSON.parse(localStorage.getItem('techstyle_orders'));
        return orders.filter(o => o.customerId === customerId);
    },

    // Obtener reseñas de un producto
    getReviewsByProduct: (productId) => {
        const reviews = JSON.parse(localStorage.getItem('techstyle_reviews'));
        return reviews.filter(r => r.productId === productId);
    },

    // Calcular promedio de calificación de un producto
    getProductRating: (productId) => {
        const reviews = JSON.parse(localStorage.getItem('techstyle_reviews')).filter(r => r.productId === productId);
        if (reviews.length === 0) return 0;
        const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
        return sum / reviews.length;
    },

    // Validar cupón de descuento
    validatePromoCode: (code, subtotal) => {
        const promotions = JSON.parse(localStorage.getItem('techstyle_promotions'));
        const promo = promotions.find(p => p.code === code);

        if (!promo) return { valid: false, message: 'Código inválido' };

        const now = new Date();
        const validFrom = new Date(promo.validFrom);
        const validTo = new Date(promo.validTo);

        if (now < validFrom || now > validTo) {
            return { valid: false, message: 'Código expirado' };
        }

        if (subtotal < promo.minPurchase) {
            return { valid: false, message: `Compra mínima de $${promo.minPurchase}` };
        }

        if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
            return { valid: false, message: 'Código agotado' };
        }

        return { valid: true, promo };
    }
};

// Ejecutar inicialización
console.log('TechStyle Data cargado correctamente');