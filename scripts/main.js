document.addEventListener('DOMContentLoaded', () => {
  // ============================================
  // CONFIGURACIÓN GENERAL Y ESTADO
  // ============================================

  const state = {
    isProcessing: false,
    activeFilter: 'todos'
  };

  // ============================================
  // INTERSECTION OBSERVER PARA ANIMACIONES
  // ============================================

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

  // ============================================
  // UTILIDADES
  // ============================================

  // Mostrar notificación toast
  function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-2xl z-50 transform transition-all duration-300 translate-y-full opacity-0 ${
      type === 'success'
        ? 'bg-emerald-500 text-white'
        : type === 'error'
        ? 'bg-red-500 text-white'
        : 'bg-blue-500 text-white'
    }`;
    toast.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="material-symbols-outlined">${type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'}</span>
        <span class="font-label text-sm font-medium">${message}</span>
      </div>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-full', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-y-full', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Validar email
  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // ============================================
  // BOTONES DE NAVEGACIÓN (NAVBAR)
  // ============================================

  // Logo - Ir al inicio
  const logo = document.querySelector('.nav-logo');
  if (logo) {
    logo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Enlaces de navegación - Scroll suave
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');

      if (targetId === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      // Para otros enlaces con ID (#contacto, #catalogo), el CSS scroll-behavior: smooth se encarga
    });
  });

  // Botón de búsqueda - Enfocar input
  const searchIcon = document.querySelector('nav .material-symbols-outlined');
  const searchInput = document.querySelector('nav input[type="text"]');
  if (searchIcon && searchInput) {
    searchIcon.addEventListener('click', () => {
      searchInput.focus();
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
          showToast(`Buscando: ${searchTerm}`, 'info');
        }
      }
    });
  }

  // ============================================
  // BOTONES DEL HERO SECTION
  // ============================================

  // Botón "EXPLORAR COSECHA" - Scroll al catálogo
  const exploreButton = document.getElementById('btn-explorar');
  if (exploreButton) {
    exploreButton.addEventListener('click', () => {
      const catalogo = document.getElementById('catalogo');
      if (catalogo) {
        catalogo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Nota: El botón "SABER MÁS" ahora es un enlace <a> que apunta a #nosotros
  // El scroll suave lo maneja nativamente el CSS (scroll-behavior: smooth)

  // ============================================
  // BANNERS PROMOCIONALES
  // ============================================

  const promoSection = document.querySelector('section:has(.grid-cols-3)');
  if (promoSection) {
    const banners = promoSection.querySelectorAll('.group.cursor-pointer');

    banners.forEach((banner, index) => {
      banner.addEventListener('click', function() {
        const promoTitle = this.querySelector('h4')?.textContent || 'Promoción';

        if (promoTitle.includes('OFERTA')) {
          showToast('Usa el código EDEN30 para 30% de descuento', 'success');
        } else if (promoTitle.includes('COMBO')) {
          showToast('Explorando combos familiares', 'info');
        }

        const catalogo = document.getElementById('catalogo');
        if (catalogo) {
          catalogo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ============================================
  // FILTRO DE PRODUCTOS
  // ============================================

  // Inicializar estado de tarjetas (todas visibles al cargar)
  function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      card.classList.add('filter-visible');
    });
  }

  // Llamar al iniciar
  initProductCards();

  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');

      // Actualizar estado
      state.activeFilter = filter;

      // Actualizar estilo de botones
      filterButtons.forEach(btn => {
        btn.classList.remove('text-primary', 'border-b-2', 'border-primary');
        btn.classList.add('hover:text-primary');
      });

      this.classList.remove('hover:text-primary');
      this.classList.add('text-primary', 'border-b-2', 'border-primary');

      // Aplicar filtro
      filterProducts(filter);
    });
  });

  function filterProducts(filter) {
    const productCards = document.querySelectorAll('.product-card');
    let visibleIndex = 0;

    // Paso 1: Iniciar animación de salida en tarjetas que se ocultarán
    productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const shouldShow = filter === 'todos' || category === filter;

      // Limpiar clases de animación previas
      card.classList.remove('animate-in', 'animate-out');
      card.classList.remove('stagger-1', 'stagger-2', 'stagger-3', 'stagger-4', 'stagger-5', 'stagger-6');

      // Solo animar si el estado actual es diferente al deseado
      const isCurrentlyHidden = card.classList.contains('filter-hidden');

      if (!shouldShow && !isCurrentlyHidden) {
        // Iniciar fade out
        card.classList.add('animate-out');
      } else if (shouldShow && isCurrentlyHidden) {
        // Mostrar inmediatamente si estaba oculto y ahora debe verse
        card.style.display = 'block';
        card.classList.remove('filter-hidden');
        card.classList.add('filter-visible');
      }
    });

    // Paso 2: Esperar a que termine fade out, luego reorganizar
    setTimeout(() => {
      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const shouldShow = filter === 'todos' || category === filter;

        // Limpiar animación de salida
        card.classList.remove('animate-out');

        if (!shouldShow) {
          // Ocultar completamente después del fade out
          card.classList.add('filter-hidden');
          card.style.display = 'none';
        } else if (!card.classList.contains('filter-visible')) {
          // Preparar para entrada con stagger
          card.style.display = 'block';
          card.classList.remove('filter-hidden');

          const staggerClass = `stagger-${(visibleIndex % 6) + 1}`;
          card.classList.add(staggerClass, 'animate-in');
          visibleIndex++;
        }
      });

      // Paso 3: Limpiar clases después de completar la animación de entrada
      setTimeout(() => {
        productCards.forEach(card => {
          card.classList.remove('animate-in');
          card.classList.remove('stagger-1', 'stagger-2', 'stagger-3', 'stagger-4', 'stagger-5', 'stagger-6');
          card.classList.add('filter-visible');
        });
      }, 350);
    }, 300); // Coincide con duración de animate-out (300ms)
  }

  // ============================================
  // FORMULARIO DE CONTACTO
  // ============================================

  const contactForm = document.querySelector('form[aria-label="Formulario de contacto"]');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      if (state.isProcessing) return;

      const nameInput = this.querySelector('input[type="text"]');
      const emailInput = this.querySelector('input[type="email"]');
      const messageInput = this.querySelector('textarea');

      if (!nameInput.value.trim()) {
        showToast('Por favor ingresa tu nombre', 'error');
        nameInput.focus();
        return;
      }

      if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
        showToast('Por favor ingresa un email válido', 'error');
        emailInput.focus();
        return;
      }

      if (!messageInput.value.trim()) {
        showToast('Por favor escribe un mensaje', 'error');
        messageInput.focus();
        return;
      }

      state.isProcessing = true;
      const submitButton = this.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.innerHTML = `
        <span class="material-symbols-outlined animate-spin">progress_activity</span>
        ENVIANDO...
      `;

      setTimeout(() => {
        state.isProcessing = false;
        submitButton.disabled = false;
        submitButton.innerHTML = `
          <span class="material-symbols-outlined">check</span>
          ¡ENVIADO!
        `;
        submitButton.classList.add('bg-emerald-600');

        showToast('Mensaje enviado correctamente', 'success');
        this.reset();

        setTimeout(() => {
          submitButton.innerHTML = originalContent;
          submitButton.classList.remove('bg-emerald-600');
        }, 3000);
      }, 1500);
    });

    // Validación en tiempo real de email
    const emailInput = contactForm.querySelector('input[type="email"]');
    if (emailInput) {
      emailInput.addEventListener('blur', function() {
        if (this.value && !isValidEmail(this.value)) {
          this.classList.add('border-red-500');
        } else {
          this.classList.remove('border-red-500');
        }
      });
    }
  }

  // ============================================
  // ENLACES DE TELÉFONO
  // ============================================

  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const phoneNumber = this.getAttribute('href').replace('tel:', '');
      console.log('Llamando al número:', phoneNumber);
    });
  });

  // ============================================
  // ENLACES DEL FOOTER
  // ============================================

  const footerLinks = document.querySelectorAll('footer a');
  footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const linkText = this.textContent.trim();

      // Contacto y enlaces con ancla usan scroll nativo suave (CSS)
      if (linkText === 'Contacto' && this.getAttribute('href') === '#contacto') {
        return; // Dejar que el navegador maneje el scroll
      } else if (linkText === 'Domicilios' || linkText === 'Promociones') {
        e.preventDefault();
        const catalogo = document.getElementById('catalogo');
        if (catalogo) {
          catalogo.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`Explorando ${linkText.toLowerCase()}`, 'info');
        }
      } else {
        e.preventDefault();
        showToast(`${linkText} - Próximamente`, 'info');
      }
    });
  });

  // ============================================
  // EFECTO DE PRESIÓN EN BOTONES (Solo habilitados)
  // ============================================

  function applyPressEffect(btn) {
    btn.addEventListener('mousedown', function() {
      if (!this.disabled && !this.classList.contains('pointer-events-none')) {
        this.style.transform = 'scale(0.97)';
        this.style.transition = 'transform 0.1s ease';
      }
    });

    btn.addEventListener('mouseup', function() {
      this.style.transform = '';
    });

    btn.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  }

  // Aplicar efecto a botones y elementos clickeables
  document.querySelectorAll('button:not(:disabled), a, .cursor-pointer').forEach(btn => {
    applyPressEffect(btn);
  });

  // ============================================
  // ACCESIBILIDAD - NAVEGACIÓN POR TECLADO
  // ============================================

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.tagName === 'BUTTON' || e.target.getAttribute('role') === 'button') {
        e.preventDefault();
        e.target.click();
      }
    }

    if (e.key === 'Escape') {
      const toast = document.querySelector('.toast-notification');
      if (toast) toast.remove();
      closeModal();
    }
  });

  // ============================================
  // MODAL COMBO FAMILIAR
  // ============================================

  const modal = document.getElementById('modal-combo-familiar');
  const modalOverlay = modal?.querySelector('.modal-overlay');
  const modalContent = modal?.querySelector('.modal-content');
  const modalCloseBtn = modal?.querySelector('.modal-close');
  const modalCta = modal?.querySelector('.modal-cta');
  const productCards = modal?.querySelectorAll('.product-flyer-card');
  let modalAnimationTimeout = null;

  function openModal() {
    if (!modal) {
      console.error('Modal no encontrado');
      return;
    }

    // Mostrar modal
    modal.classList.remove('hidden');

    // Forzar reflow para que las transiciones funcionen
    requestAnimationFrame(() => {
      modalOverlay?.classList.remove('opacity-0');
      modalContent?.classList.remove('scale-95', 'opacity-0');
      modalContent?.classList.add('scale-100', 'opacity-100');

      // Animación stagger para las tarjetas de productos
      if (productCards) {
        productCards.forEach((card, index) => {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9) translateY(10px)';

          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          }, 200 + (index * 80));
        });
      }
    });

    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';

    // Focus trap para accesibilidad
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modal || modal.classList.contains('hidden')) return;

    // Animación de salida
    modalOverlay?.classList.add('opacity-0');
    modalContent?.classList.remove('scale-100', 'opacity-100');
    modalContent?.classList.add('scale-95', 'opacity-0');

    // Ocultar después de la animación
    modalAnimationTimeout = setTimeout(() => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  // Buscar el banner COMBO FAMILIAR por ID y agregar evento click
  const comboFamiliarBanner = document.getElementById('banner-combo-familiar');

  if (comboFamiliarBanner) {
    comboFamiliarBanner.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal();
    });
  } else {
    console.warn('Banner COMBO FAMILIAR no encontrado');
  }

  // Cerrar modal con el botón X
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Cerrar modal al hacer clic en el overlay
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  // Cerrar modal al hacer clic en el CTA (después de un pequeño delay)
  if (modalCta) {
    modalCta.addEventListener('click', () => {
      setTimeout(closeModal, 500);
    });
  }

  // ============================================
  // MENÚ MÓVIL
  // ============================================

  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileMenuClose = mobileMenuOverlay?.querySelector('.mobile-menu-close');
  const mobileMenuSidebar = mobileMenuOverlay?.querySelector('.absolute.top-0.right-0');
  const mobileMenuLinks = mobileMenuOverlay?.querySelectorAll('.mobile-menu-link');
  let mobileMenuAnimationTimeout = null;

  function openMobileMenu() {
    if (!mobileMenuOverlay) return;

    // Mostrar menú
    mobileMenuOverlay.classList.remove('hidden');

    // Forzar reflow para animaciones
    requestAnimationFrame(() => {
      mobileMenuOverlay.querySelector('.absolute.inset-0').classList.remove('opacity-0');
      mobileMenuSidebar.classList.remove('translate-x-full');
    });

    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenuOverlay || mobileMenuOverlay.classList.contains('hidden')) return;

    // Animación de salida
    mobileMenuOverlay.querySelector('.absolute.inset-0').classList.add('opacity-0');
    mobileMenuSidebar.classList.add('translate-x-full');

    // Ocultar después de la animación
    mobileMenuAnimationTimeout = setTimeout(() => {
      mobileMenuOverlay.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  // Abrir menú con botón hamburguesa
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }

  // Cerrar menú con botón X
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  // Cerrar menú al hacer clic en el overlay
  if (mobileMenuOverlay) {
    mobileMenuOverlay.querySelector('.absolute.inset-0').addEventListener('click', closeMobileMenu);
  }

  // Cerrar menú al hacer clic en un enlace y hacer scroll suave
  if (mobileMenuLinks) {
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        setTimeout(closeMobileMenu, 300);
      });
    });
  }

  // Cerrar menú con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuOverlay && !mobileMenuOverlay.classList.contains('hidden')) {
      closeMobileMenu();
    }
  });

  // ============================================
  // INICIALIZACIÓN COMPLETADA
  // ============================================

  console.log('✅ Fruver El Edén - Todos los botones inicializados correctamente');
});
