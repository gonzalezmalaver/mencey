// ==========================================
// MENCEY CAPITAL MANAGEMENT - main.js v1.6
// Adaptado para Tarjetas Anchas (450px)
// ==========================================

(function() {
    'use strict';

    // ===========================
    // SELECTORES PRINCIPALES
    // ===========================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const hotspots = document.querySelectorAll('.hotspot-wrapper');

    // ===========================
    // MENÚ MÓVIL
    // ===========================
    function toggleMenu() {
        if (!menuToggle || !navLinks) return;
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
        menuToggle.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });
    }

    // =========================================
    // POSICIONAMIENTO INTELIGENTE DE TARJETAS
    // =========================================
    function checkPositions() {
        hotspots.forEach(wrapper => {
            const card = wrapper.querySelector('.info-card');
            const box = wrapper.querySelector('.area-box');
            if (!card || !box) return;

            // 1. Resetear para medir el estado natural
            card.classList.remove('show-below');
            
            // 2. Coordenadas del botón respecto al viewport
            const boxRect = box.getBoundingClientRect();
            
            // 3. Parámetros de medición
            // Con tarjetas de 450px, la altura suele rondar los 350px-400px con imagen
            const cardHeight = card.offsetHeight > 0 ? card.offsetHeight : 380;
            const navbarHeight = 85; 
            const safetyMargin = 20;

            // 4. Lógica de colisión superior
            // Si el espacio arriba es insuficiente, la mandamos abajo
            if (boxRect.top < (cardHeight + navbarHeight + safetyMargin)) {
                card.classList.add('show-below');
            }
        });
    }

    // Optimización de eventos de ventana
    let timeout;
    window.addEventListener('resize', () => {
        clearTimeout(timeout);
        timeout = setTimeout(checkPositions, 100);
    });

    window.addEventListener('scroll', () => {
        if (!timeout) {
            timeout = setTimeout(() => {
                timeout = null;
                checkPositions();
            }, 100);
        }
    }, { passive: true });

    window.addEventListener('load', checkPositions);

    // Recalcular al interactuar
    hotspots.forEach(wrapper => {
        wrapper.addEventListener('mouseenter', checkPositions);
        wrapper.addEventListener('touchstart', checkPositions, { passive: true });
    });

    // =========================================
    // NAVEGACIÓN Y CIERRE DE ELEMENTOS
    // =========================================
    
    // Cerrar todo con la tecla ESC (Para UX Premium)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (navLinks) navLinks.classList.remove('active');
            if (menuToggle) menuToggle.classList.remove('active');
        }
    });

    // Cierre de menú al hacer click en item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768 && menuToggle && navLinks) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            if (navLinks && navLinks.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        }
    });

    // Navegación suave (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === "#") {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 95;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===========================
    // ACCESIBILIDAD Y RENDIMIENTO
    // ===========================
    document.querySelectorAll('.area-box').forEach(box => {
        box.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                box.click(); 
            }
        });
    });

    // Lazy Loading Fallback
    if (!('loading' in HTMLImageElement.prototype)) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        imageObserver.unobserve(img);
                    }
                });
            });
            images.forEach(img => imageObserver.observe(img));
        }
    }

    console.log('%cMencey Capital Management - UI v1.6 Active', 'font-size: 12px; color: #f1c40f; font-weight: bold;');

})();