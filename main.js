document.addEventListener('DOMContentLoaded', () => {
    // ===== MENU BURGER =====
    const menu = document.querySelector('.menu');
    const navbar = document.querySelector('.navbar');

    console.log('menu =', menu);
    console.log('navbar =', navbar);

    if (!menu || !navbar) {
        console.error('Menu ou navbar introuvable');
    } else {
        menu.addEventListener('click', () => {
            console.log('click menu');
            navbar.classList.toggle('active');
        });
    }

    // ===== SWIPER SERVICES =====
    const servicesSwiper = new Swiper('.services-swiper', {
        loop: true,
        speed: 800,
        effect: 'flip',          // effet page de livre
        grabCursor: true,
        flipEffect: {
            slideShadows: true,
            limitRotation: true,
        },
        pagination: {
            el: '.services-swiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.services-swiper .swiper-button-next',
            prevEl: '.services-swiper .swiper-button-prev',
        },
        slidesPerView: 1,
        centeredSlides: true,
    });

    // ===== POPUP DÉTAIL SERVICE =====
    const modal      = document.getElementById('serviceModal');
    const modalImg   = document.getElementById('serviceModalImage');
    const modalTitle = document.getElementById('serviceModalTitle');
    const modalDesc  = document.getElementById('serviceModalDesc');
    const closeBtn   = document.querySelector('.service-modal-close');
    const backdrop   = document.querySelector('.service-modal-backdrop');

    if (!modal || !modalImg || !modalTitle || !modalDesc || !closeBtn || !backdrop) {
        console.error('Éléments du modal manquants');
        return;
    }

    const descriptions = {
        'Événement d’entreprise': "Organisation complète de vos séminaires, conférences, lancements de produits et soirées d’entreprise.",
        'Anniversaire': "Décoration, animation et coordination pour créer une fête d’anniversaire mémorable.",
        'Réception de mariage': "Mise en scène élégante de votre réception, de l’accueil des invités jusqu’à la dernière danse.",
        'Événement de mode': "Défilés, shootings et soirées dédiées à l’univers de la mode, avec une mise en scène raffinée.",
        'Décoration d’anniversaire': "Décor personnalisé, ballons, fleurs et mise en lumière pour sublimer votre événement.",
        'Décoration de mariage': "Ambiance romantique et scénographie florale pour un mariage à votre image."
    };

    document.querySelectorAll('.service-slide').forEach(slide => {
        slide.addEventListener('click', () => {
            const img     = slide.querySelector('img');
            const titleEl = slide.querySelector('.service-caption h4');

            if (!img || !titleEl) return;

            let enTitle = titleEl.textContent.trim();
            let frTitle = enTitle;

            // Traduction rapide
            if (enTitle === 'Corporate event') frTitle = "Événement d’entreprise";
            if (enTitle === 'Birthday party') frTitle = "Anniversaire";
            if (enTitle === 'Mariage reception') frTitle = "Réception de mariage";
            if (enTitle === 'Fashion event') frTitle = "Événement de mode";
            if (enTitle === 'Birthday decoration') frTitle = "Décoration d’anniversaire";
            if (enTitle === 'Mariage decoration') frTitle = "Décoration de mariage";

            modalImg.src = img.src;
            modalImg.alt = frTitle;
            modalTitle.textContent = frTitle;
            modalDesc.textContent = descriptions[frTitle] || "Un service sur mesure, adapté à vos besoins et à votre style.";

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal(){
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });



        // ===== MODAL GALERIE =====
    const gModal      = document.getElementById('galleryModal');
    const gModalImg   = document.getElementById('galleryModalImage');
    const gModalTitle = document.getElementById('galleryModalTitle');
    const gModalDesc  = document.getElementById('galleryModalDesc');
    const gCloseBtn   = document.querySelector('.gallery-modal-close');
    const gBackdrop   = document.querySelector('.gallery-modal-backdrop');

    if (gModal && gModalImg && gModalTitle && gModalDesc && gCloseBtn && gBackdrop) {
        document.querySelectorAll('.gallery-box').forEach(box => {
            box.addEventListener('click', () => {
                const img   = box.querySelector('img');
                const title = box.getAttribute('data-title') || box.querySelector('h3')?.textContent || '';
                const desc  = box.getAttribute('data-desc') || box.querySelector('p')?.textContent || '';

                if (!img) return;

                gModalImg.src = img.src;
                gModalImg.alt = title;
                gModalTitle.textContent = title;
                gModalDesc.textContent  = desc;

                gModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        function closeGalleryModal(){
            gModal.classList.remove('active');
            document.body.style.overflow = '';
        }

        gCloseBtn.addEventListener('click', closeGalleryModal);
        gBackdrop.addEventListener('click', closeGalleryModal);
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeGalleryModal();
        });
    }


// ===== RÉSERVATION PACK -> FORMULAIRE CONTACT + TOAST =====
(function(){
    const packButtons    = document.querySelectorAll('.pack-book-btn');
    const contactSection = document.getElementById('contact');
    const inputPack      = document.getElementById('selectedPack');
    const inputPrice     = document.getElementById('selectedPrice');
    const toast          = document.getElementById('packToast');
    const toastMessage   = document.getElementById('toastMessage');

    if (!packButtons.length || !contactSection || !inputPack || !inputPrice || !toast || !toastMessage) return;

    let toastTimeout;

    function showToast(text){
        toastMessage.textContent = text || 'Votre pack a été ajouté au formulaire de contact.';

        // reset éventuel
        toast.classList.remove('show');
        if (toastTimeout) clearTimeout(toastTimeout);

        // petit délai pour forcer la transition
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    packButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const box = btn.closest('.price-box');
            if (!box) return;

            const packName  = box.getAttribute('data-pack')  || '';
            const packPrice = box.getAttribute('data-price') || '';

            // remplir les champs du formulaire contact
            inputPack.value  = packName;
            inputPrice.value = packPrice;

            // toast
            showToast(`Vous avez sélectionné ${packName} (${packPrice}).`);

            // scroll doux vers la section contact
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
})();

});
