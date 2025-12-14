// Check authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'admin.html';
    }
}

// Get properties from localStorage
function getProperties() {
    const properties = localStorage.getItem('realEstateProperties');
    return properties ? JSON.parse(properties) : [];
}

// Save properties to localStorage
function saveProperties(properties) {
    localStorage.setItem('realEstateProperties', JSON.stringify(properties));
    // Dispatch custom event to update main page if open
    window.dispatchEvent(new Event('propertiesUpdated'));
}

// Add new property
function addProperty(propertyData) {
    const properties = getProperties();
    const newId = properties.length > 0 ? Math.max(...properties.map(p => p.id)) + 1 : 1;
    
    const newProperty = {
        id: newId,
        title: propertyData.title,
        type: propertyData.type,
        location: propertyData.location,
        price: parseFloat(propertyData.price),
        bedrooms: parseInt(propertyData.bedrooms),
        bathrooms: parseFloat(propertyData.bathrooms),
        area: parseInt(propertyData.area),
        description: propertyData.description,
        image: propertyData.image || '🏠'
    };

    properties.push(newProperty);
    saveProperties(properties);
    return newProperty;
}

// Delete property
function deleteProperty(id) {
    const properties = getProperties();
    const filtered = properties.filter(p => p.id !== id);
    saveProperties(filtered);
}

// Display properties list
function displayPropertiesList() {
    const properties = getProperties();
    const container = document.getElementById('properties-list');

    if (properties.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No properties added yet. Add your first property above!</p></div>';
        return;
    }

    container.innerHTML = properties.map(property => `
        <div class="property-item">
            <div class="property-item-info">
                <h3>${property.title}</h3>
                <p><strong>Type:</strong> ${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</p>
                <p><strong>Location:</strong> ${property.location}</p>
                <p><strong>Price:</strong> $${property.price.toLocaleString()}</p>
            </div>
            <div class="property-item-actions">
                <button class="btn-delete" onclick="handleDelete(${property.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Handle delete
function handleDelete(id) {
    if (confirm('Are you sure you want to delete this property?')) {
        deleteProperty(id);
        displayPropertiesList();
    }
}

// Make handleDelete available globally
window.handleDelete = handleDelete;

// Get testimonials from localStorage
function getTestimonials() {
    const testimonials = localStorage.getItem('realEstateTestimonials');
    return testimonials ? JSON.parse(testimonials) : [];
}

// Save testimonials to localStorage
function saveTestimonials(testimonials) {
    localStorage.setItem('realEstateTestimonials', JSON.stringify(testimonials));
    // Dispatch custom event to update main page if open
    window.dispatchEvent(new Event('testimonialsUpdated'));
}

// Generate initials from name
function generateInitials(name) {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

// Add new testimonial
function addTestimonial(testimonialData) {
    const testimonials = getTestimonials();
    const newId = testimonials.length > 0 ? Math.max(...testimonials.map(t => t.id)) + 1 : 1;
    
    const initials = testimonialData.initials || generateInitials(testimonialData.name);
    
    const newTestimonial = {
        id: newId,
        name: testimonialData.name,
        role: testimonialData.role,
        rating: parseInt(testimonialData.rating),
        text: testimonialData.text,
        initials: initials
    };

    testimonials.push(newTestimonial);
    saveTestimonials(testimonials);
    return newTestimonial;
}

// Delete testimonial
function deleteTestimonial(id) {
    const testimonials = getTestimonials();
    const filtered = testimonials.filter(t => t.id !== id);
    saveTestimonials(filtered);
}

// Get star rating display
function getStarRating(rating) {
    const fullStars = '★'.repeat(rating);
    const emptyStars = '☆'.repeat(5 - rating);
    return fullStars + emptyStars;
}

// Display testimonials list
function displayTestimonialsList() {
    const testimonials = getTestimonials();
    const container = document.getElementById('testimonials-list');

    if (testimonials.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No testimonials added yet. Add your first testimonial above!</p></div>';
        return;
    }

    container.innerHTML = testimonials.map(testimonial => `
        <div class="property-item">
            <div class="property-item-info">
                <h3>${testimonial.name}</h3>
                <p><strong>Role:</strong> ${testimonial.role}</p>
                <p><strong>Rating:</strong> ${getStarRating(testimonial.rating)}</p>
                <p><strong>Testimonial:</strong> "${testimonial.text.substring(0, 100)}${testimonial.text.length > 100 ? '...' : ''}"</p>
            </div>
            <div class="property-item-actions">
                <button class="btn-delete" onclick="handleDeleteTestimonial(${testimonial.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Handle delete testimonial
function handleDeleteTestimonial(id) {
    if (confirm('Are you sure you want to delete this testimonial?')) {
        deleteTestimonial(id);
        displayTestimonialsList();
    }
}

// Make handleDeleteTestimonial available globally
window.handleDeleteTestimonial = handleDeleteTestimonial;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    displayPropertiesList();
    displayTestimonialsList();

    // Handle property form submission
    const propertyForm = document.getElementById('propertyForm');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('error-message');

    propertyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        errorMessage.textContent = '';
        successMessage.textContent = '';

        const formData = {
            title: document.getElementById('title').value,
            type: document.getElementById('type').value,
            location: document.getElementById('location').value,
            price: document.getElementById('price').value,
            bedrooms: document.getElementById('bedrooms').value,
            bathrooms: document.getElementById('bathrooms').value,
            area: document.getElementById('area').value,
            description: document.getElementById('description').value,
            image: document.getElementById('image').value
        };

        try {
            addProperty(formData);
            successMessage.textContent = 'Property added successfully!';
            propertyForm.reset();
            displayPropertiesList();
            
            setTimeout(() => {
                successMessage.textContent = '';
            }, 3000);
        } catch (error) {
            errorMessage.textContent = 'Error adding property. Please try again.';
            setTimeout(() => {
                errorMessage.textContent = '';
            }, 3000);
        }
    });

    // Handle testimonial form submission
    const testimonialForm = document.getElementById('testimonialForm');
    const testimonialSuccessMessage = document.getElementById('testimonial-success-message');
    const testimonialErrorMessage = document.getElementById('testimonial-error-message');

    if (testimonialForm) {
        testimonialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            testimonialErrorMessage.textContent = '';
            testimonialSuccessMessage.textContent = '';

            const formData = {
                name: document.getElementById('testimonial-name').value,
                role: document.getElementById('testimonial-role').value,
                rating: document.getElementById('testimonial-rating').value,
                text: document.getElementById('testimonial-text').value,
                initials: document.getElementById('testimonial-initials').value
            };

            try {
                addTestimonial(formData);
                testimonialSuccessMessage.textContent = 'Testimonial added successfully!';
                testimonialForm.reset();
                displayTestimonialsList();
                
                setTimeout(() => {
                    testimonialSuccessMessage.textContent = '';
                }, 3000);
            } catch (error) {
                testimonialErrorMessage.textContent = 'Error adding testimonial. Please try again.';
                setTimeout(() => {
                    testimonialErrorMessage.textContent = '';
                }, 3000);
            }
        });
    }

    // Handle logout
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'admin.html';
    });
});

