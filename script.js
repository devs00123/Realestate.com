// Initialize properties from localStorage or use default properties
function initializeProperties() {
    const savedProperties = localStorage.getItem('realEstateProperties');
    if (savedProperties) {
        return JSON.parse(savedProperties);
    } else {
        // Default properties
        const defaultProperties = [
            {
                id: 1,
                title: "Modern Luxury Villa",
                type: "villa",
                location: "Beverly Hills, CA",
                price: 2500000,
                bedrooms: 5,
                bathrooms: 4,
                area: 4500,
                description: "Stunning modern villa with panoramic views, private pool, and state-of-the-art amenities.",
                image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop"
            },
            {
                id: 2,
                title: "Downtown Apartment",
                type: "apartment",
                location: "New York, NY",
                price: 850000,
                bedrooms: 2,
                bathrooms: 2,
                area: 1200,
                description: "Spacious apartment in the heart of the city with modern finishes and great amenities.",
                image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
            },
            {
                id: 3,
                title: "Family Home",
                type: "house",
                location: "Austin, TX",
                price: 650000,
                bedrooms: 4,
                bathrooms: 3,
                area: 2800,
                description: "Perfect family home with large backyard, updated kitchen, and excellent school district.",
                image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop"
            }
        ];
        localStorage.setItem('realEstateProperties', JSON.stringify(defaultProperties));
        return defaultProperties;
    }
}

// Display properties
function displayProperties(properties) {
    const container = document.getElementById('properties-container');
    container.innerHTML = '';

    if (properties.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem; color: #7f8c8d;">No properties found.</p>';
        return;
    }

    properties.forEach(property => {
        const card = createPropertyCard(property);
        container.appendChild(card);
    });
}

// Create property card element
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.dataset.type = property.type;

    // Check if image is a URL or emoji
    let imageContent = '';
    if (property.image) {
        // Check if it's a URL (starts with http:// or https://)
        if (property.image.startsWith('http://') || property.image.startsWith('https://')) {
            const imageUrl = property.image;
            const fallbackEmoji = '🏠';
            imageContent = `<img src="${imageUrl}" alt="${property.title}" onerror="this.parentElement.innerHTML='<div class=\\'image-placeholder\\'>${fallbackEmoji}</div>'">`;
        } else {
            // It's an emoji or placeholder
            imageContent = `<div class="image-placeholder">${property.image}</div>`;
        }
    } else {
        imageContent = `<div class="image-placeholder">🏠</div>`;
    }

    card.innerHTML = `
        <div class="property-image">${imageContent}</div>
        <div class="property-info">
            <span class="property-type">${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</span>
            <h3 class="property-title">${property.title}</h3>
            <p class="property-location">📍 ${property.location}</p>
            <div class="property-details">
                <span>🛏️ ${property.bedrooms} Beds</span>
                <span>🚿 ${property.bathrooms} Baths</span>
                <span>📐 ${property.area} sqft</span>
            </div>
            <p class="property-description">${property.description}</p>
            <div class="property-price">$${property.price.toLocaleString()}</div>
        </div>
    `;

    return card;
}

// Filter properties
function filterProperties(type) {
    const allProperties = initializeProperties();
    if (type === 'all') {
        displayProperties(allProperties);
    } else {
        const filtered = allProperties.filter(property => property.type === type);
        displayProperties(filtered);
    }
}

// Animate stats counter
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    const properties = initializeProperties();
    displayProperties(properties);

    // Filter button event listeners
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            // Filter properties
            filterProperties(this.dataset.filter);
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate stats
    animateStats();

    // Load testimonials
    const testimonials = initializeTestimonials();
    displayTestimonials(testimonials);
});

// Listen for storage changes (when admin adds new property)
window.addEventListener('storage', function(e) {
    if (e.key === 'realEstateProperties') {
        const properties = JSON.parse(e.newValue);
        displayProperties(properties);
    }
    if (e.key === 'realEstateTestimonials') {
        const testimonials = JSON.parse(e.newValue);
        displayTestimonials(testimonials);
    }
});

// Also listen for custom event (for same-window updates)
window.addEventListener('propertiesUpdated', function() {
    const properties = initializeProperties();
    displayProperties(properties);
});

// Initialize testimonials from localStorage or use default testimonials
function initializeTestimonials() {
    const savedTestimonials = localStorage.getItem('realEstateTestimonials');
    if (savedTestimonials) {
        return JSON.parse(savedTestimonials);
    } else {
        // Default testimonials
        const defaultTestimonials = [
            {
                id: 1,
                name: "John Davis",
                role: "Home Buyer",
                rating: 5,
                text: "Outstanding service! They helped us find our dream home in just two weeks. The team was professional, responsive, and truly cared about our needs.",
                initials: "JD"
            },
            {
                id: 2,
                name: "Sarah Martinez",
                role: "Property Seller",
                rating: 5,
                text: "I couldn't be happier with the sale of my property. They got me an excellent price and handled everything smoothly. Highly recommended!",
                initials: "SM"
            },
            {
                id: 3,
                name: "Robert Wilson",
                role: "Investor",
                rating: 5,
                text: "The best real estate experience I've ever had. Their expertise and attention to detail made the entire process stress-free and enjoyable.",
                initials: "RW"
            }
        ];
        localStorage.setItem('realEstateTestimonials', JSON.stringify(defaultTestimonials));
        return defaultTestimonials;
    }
}

// Generate initials from name
function generateInitials(name) {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

// Get star rating display
function getStarRating(rating) {
    const fullStars = '★'.repeat(rating);
    const emptyStars = '☆'.repeat(5 - rating);
    return fullStars + emptyStars;
}

// Display testimonials
function displayTestimonials(testimonials) {
    const container = document.getElementById('testimonials-container');
    if (!container) return;
    
    container.innerHTML = '';

    if (testimonials.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem; color: #7f8c8d;">No testimonials yet.</p>';
        return;
    }

    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        
        const initials = testimonial.initials || generateInitials(testimonial.name);
        
        card.innerHTML = `
            <div class="testimonial-rating">${getStarRating(testimonial.rating)}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${initials}</div>
                <div class="author-info">
                    <div class="author-name">${testimonial.name}</div>
                    <div class="author-role">${testimonial.role}</div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Listen for testimonial updates
window.addEventListener('testimonialsUpdated', function() {
    const testimonials = initializeTestimonials();
    displayTestimonials(testimonials);
});

