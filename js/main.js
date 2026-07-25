document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('btn-gold'));
      filterBtns.forEach(b => b.classList.add('btn-glass'));
      btn.classList.remove('btn-glass');
      btn.classList.add('btn-gold');

      const filter = btn.getAttribute('data-filter');

      galleryCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Lightbox Modal
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const closeModal = document.getElementById('closeModal');

  if (modal && modalImg) {
    galleryCards.forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        if (img) {
          modalImg.src = img.src;
          modal.style.display = 'flex';
        }
      });
    });

    if (closeModal) {
      closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }

  // Booking Form Submission
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const service = document.getElementById('service').value;
      const date = document.getElementById('date').value;
      const message = document.getElementById('message').value;

      if (formSuccess) {
        formSuccess.classList.remove('hidden');
        bookingForm.style.display = 'none';
      }

      const waText = `New Booking Request from Website:\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDate: ${date}\nMessage: ${message}`;
      const waUrl = `https://wa.me/919991922442?text=${encodeURIComponent(waText)}`;
      
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 1000);
    });
  }
});
