// Scroll suave
    function scrollToSection(id) {
      const el = document.getElementById(id);
      if (!el) return;
      window.scrollTo({
        top: el.offsetTop - 72,
        behavior: "smooth"
      });
    }

    // Reveal on scroll
    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));

    // Parallax hover nas fotos
    (function () {
      const strength = 10;

      function handleMove(e) {
        const target = e.currentTarget;
        const rect = target.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const moveX = -relX * strength;
        const moveY = -relY * strength;
        const img = target.tagName === 'IMG' ? target : target.querySelector('img');
        if (!img) return;
        img.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.03)`;
      }

      function resetMove(e) {
        const target = e.currentTarget;
        const img = target.tagName === 'IMG' ? target : target.querySelector('img');
        if (!img) return;
        img.style.transform = 'translate3d(0,0,0) scale(1.02)';
      }

      document.querySelectorAll('.parallax-hover').forEach(el => {
        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', resetMove);
      });
    })();