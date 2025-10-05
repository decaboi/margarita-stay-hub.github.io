document.addEventListener('DOMContentLoaded', function() {

    // Simulación de resultados de búsqueda
    const resultsContainer = document.getElementById('results');
    const searchForm = document.getElementById('sim-search');

    const mockProperties = [
        {
            title: "Casa Caribeña con Vista al Mar",
            location: "Playa El Agua",
            price: 45,
            rating: 4.9,
            image: "assets/img/property-1.jpg",
            wifi: true,
            workspace: true
        },
        {
            title: "Hotel Boutique Las Palmas",
            location: "Pampatar",
            price: 85,
            rating: 4.7,
            image: "assets/img/property-2.jpg",
            wifi: true,
            workspace: false
        },
        {
            title: "Hostal Surf & Sun",
            location: "Playa El Yaque",
            price: 25,
            rating: 4.8,
            image: "assets/img/property-3.jpg",
            wifi: true,
            workspace: true
        }
    ];

    function renderResults(properties) {
        resultsContainer.innerHTML = '';
        properties.forEach(prop => {
            const col = document.createElement('div');
            col.className = 'col';
            col.innerHTML = `
                <div class="card h-100 hover-shadow">
                    <img src="${prop.image}" class="card-img-top" alt="${prop.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h5 class="card-title mb-0">${prop.title}</h5>
                            <span class="badge bg-success">★ ${prop.rating}</span>
                        </div>
                        <p class="text-muted small">📍 ${prop.location}</p>
                        <div class="d-flex align-items-center mb-2">
                            <span class="fw-bold text-primary h5 mb-0">$${prop.price}</span>
                            <span class="text-muted ms-1">/noche</span>
                        </div>
                        <div class="d-flex flex-wrap gap-1 mb-3">
                            ${prop.wifi ? '<span class="badge bg-info">WiFi Premium</span>' : ''}
                            ${prop.workspace ? '<span class="badge bg-warning text-dark">Escritorio</span>' : ''}
                        </div>
                        <a href="#" class="btn btn-outline-primary mt-auto">Ver Detalles</a>
                    </div>
                </div>
            `;
            resultsContainer.appendChild(col);
        });
    }

    // Renderizar resultados al cargar
    renderResults(mockProperties);

    // Simular búsqueda (solo cambia resultados si hay ubicación)
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const location = document.getElementById('location').value;
        if (location) {
            // Simulamos que filtramos por ubicación (solo ejemplo visual)
            alert(`Simulando búsqueda en: ${location}`);
        }
        renderResults(mockProperties); // siempre muestra los mismos (simulación)
    });

    // Validación de formulario
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        if (!contactForm.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        }
        contactForm.classList.add('was-validated');
    });

});