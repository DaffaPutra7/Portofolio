document.addEventListener('DOMContentLoaded', () => {

    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: "repulse",
                },
                resize: true,
            },
            modes: {
                repulse: {
                    distance: 100,
                    duration: 0.4,
                },
            },
        },
        particles: {
            color: { value: "#ffffff" },
            links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.2, width: 1 },
            move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 2,
                straight: false,
            },
            number: {
                density: { enable: true, area: 800 },
                value: 80,
            },
            opacity: { value: 0.2 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
        },
        detectRetina: true,
    });


    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');
    });

    const typingElement = document.querySelector('.typing-effect');
    const words = ["Mahasiswa IT.", "Web Developer.", "Mobile Developer."];
    let wordIndex = 0,
        charIndex = 0,
        isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const currentChar = isDeleting ? currentWord.substring(0, charIndex--) : currentWord.substring(0, charIndex++);
        typingElement.textContent = currentChar;
        if (!isDeleting && charIndex === currentWord.length) {
            setTimeout(() => isDeleting = true, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
        const typeSpeed = isDeleting ? 100 : 200;
        setTimeout(type, typeSpeed);
    }
    type();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else {
                entry.target.classList.remove('show');
            }
        });
    });
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.onscroll = function() {
        scrollTopBtn.style.display = (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) ? "block" : "none";
    };
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    const projectDetails = {
        mangmindo: {
            title: "Aplikasi Pemesanan Warmindo (MangMindo)",
            images: ["images/mangmindo/1.png", "images/mangmindo/2.png", "images/mangmindo/3.png"],
            description: "MangMindo adalah aplikasi mobile full-stack yang dirancang untuk merevolusi cara pemesanan di Warmindo. Aplikasi ini memiliki dua antarmuka utama: satu untuk pembeli agar dapat memesan secara online, dan satu lagi untuk admin (penjual) untuk mengelola pesanan, dan menu. Dibangun dengan arsitektur yang bersih, aplikasi ini menggunakan Flutter Bloc untuk state management yang efisien dan REST API untuk komunikasi dengan server back-end.",
            tags: ["Flutter", "Dart", "flutter_bloc", "REST API", "MySQL"]
        },
        mangoos: {
            title: "Web Manajemen Pemesanan Kue (Mangoos)",
            images: ["images/mangoos/1.png", "images/mangoos/2.png", "images/mangoos/3.png"],
            description: "Mangoos adalah aplikasi web yang dikembangkan menggunakan framework Laravel untuk memudahkan proses pemesanan dan manajemen order pada sebuah toko kue. Dalam proyek ini, saya bertanggung jawab sebagai Back-End Developer, dengan tugas utama berfokus pada pembuatan alur logika untuk proses pemesanan, validasi data, hingga rekapitulasi pendapatan bulanan secara otomatis. Sistem ini memastikan setiap pesanan tercatat dengan akurat dan efisien.",
            tags: ["Laravel", "PHP", "MySQL", "Blade", "Back-End"]
        }
    };

    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMainImage = document.getElementById('modalMainImage');
    const modalThumbnails = document.getElementById('modalThumbnails');
    const modalDescription = document.getElementById('modalDescription');
    const modalTags = document.getElementById('modalTags');
    const closeButton = document.querySelector('.close-button');

    let slideInterval;
    let currentImageIndex = 0;

    function startSlideshow(images) {
        clearInterval(slideInterval);

        slideInterval = setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            modalMainImage.src = images[currentImageIndex];

            document.querySelectorAll('.modal-thumbnails img').forEach((thumb, index) => {
                if (index === currentImageIndex) {
                    thumb.classList.add('active');
                } else {
                    thumb.classList.remove('active');
                }
            });
        }, 3000);
    }

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.dataset.project;
            const project = projectDetails[projectId];

            modalTitle.textContent = project.title;
            modalDescription.textContent = project.description;

            modalMainImage.src = project.images[0];
            currentImageIndex = 0;

            modalThumbnails.innerHTML = '';
            project.images.forEach((imgSrc, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgSrc;
                if (index === 0) thumb.classList.add('active');

                thumb.addEventListener('click', () => {
                    clearInterval(slideInterval);
                    modalMainImage.src = imgSrc;
                    currentImageIndex = index;
                    document.querySelectorAll('.modal-thumbnails img').forEach(i => i.classList.remove('active'));
                    thumb.classList.add('active');
                    startSlideshow(project.images);
                });
                modalThumbnails.appendChild(thumb);
            });

            modalTags.innerHTML = '';
            project.tags.forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag;
                modalTags.appendChild(span);
            });

            modal.style.display = "block";
            document.body.classList.add('modal-open');

            startSlideshow(project.images);
        });
    });

    function closeModal() {
        modal.style.display = "none";
        document.body.classList.remove('modal-open');
        clearInterval(slideInterval);
    }

    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
});