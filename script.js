// Data Mock Kos Kosan (Yogyakarta)
const kosData = [
    {
        id: 1,
        nama: "Kos Alumni UGM",
        tipe: "putra",
        harga: 900000,
        lokasi: "Jl. Kaliurang KM 12, Yogyakarta",
        latitude: -7.7157,
        longitude: 110.3563,
        rating: 4.8,
        review: 156,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Kasur", "Lemari"],
        deskripsi: "Kos strategis dekat kampus UGM dengan akses mudah ke transportasi umum.",
        kontak: "081234567890"
    },
    {
        id: 2,
        nama: "Kos Melati Garden",
        tipe: "putri",
        harga: 1300000,
        lokasi: "Jl. Affandi No. 45, Yogyakarta",
        latitude: -7.7578,
        longitude: 110.4095,
        rating: 4.9,
        review: 98,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Spring Bed", "Lemari", "Meja"],
        deskripsi: "Kos eksklusif untuk mahasiswi dengan fasilitas lengkap dan lingkungan aman.",
        kontak: "081234567891"
    },
    {
        id: 3,
        nama: "Kos Barokah Jongkang",
        tipe: "campur",
        harga: 650000,
        lokasi: "Jl. Jongkang No. 23, Sleman, Yogyakarta",
        latitude: -7.7791,
        longitude: 110.3685,
        rating: 4.5,
        review: 78,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1571508601891-ca5e7a713859?w=400&h=300&fit=crop",
        fasilitas: ["WiFi", "Kamar Mandi Luar", "Kasur", "Stop Kontak"],
        deskripsi: "Kos murah meriah dengan harga terjangkau untuk mahasiswa.",
        kontak: "081234567892"
    },
    {
        id: 4,
        nama: "Kos Nusantara Gejayan",
        tipe: "putra",
        harga: 1000000,
        lokasi: "Jl. Gejayan No. 15, Yogyakarta",
        latitude: -7.7823,
        longitude: 110.4087,
        rating: 4.7,
        review: 167,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "TV", "Kulkas", "Mesin Cuci"],
        deskripsi: "Kos premium dengan fasilitas lengkap di kawasan Gejayan.",
        kontak: "081234567893"
    },
    {
        id: 5,
        nama: "Kos Cantik Prawirotaman",
        tipe: "putri",
        harga: 1600000,
        lokasi: "Jl. Prawirotaman No. 33, Yogyakarta",
        latitude: -7.8156,
        longitude: 110.3967,
        rating: 4.9,
        review: 234,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Spring Bed", "Lemari", "Meja", "Balkon"],
        deskripsi: "Kos elegan dengan view taman dan fasilitas bintang lima.",
        kontak: "081234567894"
    },
    {
        id: 6,
        nama: "Kos Asrama Bintaran",
        tipe: "putra",
        harga: 800000,
        lokasi: "Jl. Bintaran Kidul No. 8, Yogyakarta",
        latitude: -7.8012,
        longitude: 110.3645,
        rating: 4.6,
        review: 112,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=400&h=300&fit=crop",
        fasilitas: ["WiFi", "Kamar Mandi Dalam", "Kasur", "Lemari", "Ruang Tamu"],
        deskripsi: "Asrama nyaman dengan suasana kekeluargaan.",
        kontak: "081234567895"
    },
    {
        id: 7,
        nama: "Kos Mbak Yanti",
        tipe: "putri",
        harga: 600000,
        lokasi: "Jl. Sagan No. 12, Yogyakarta",
        latitude: -7.7756,
        longitude: 110.3923,
        rating: 4.4,
        review: 56,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1594623930572-300a3011d9ae?w=400&h=300&fit=crop",
        fasilitas: ["WiFi", "Kamar Mandi Luar", "Kasur"],
        deskripsi: "Kos tradisional dengan harga sangat terjangkau.",
        kontak: "081234567896"
    },
    {
        id: 8,
        nama: "Kos Emerald Suite",
        tipe: "campur",
        harga: 1900000,
        lokasi: "Jl. Magelang KM 5, Sleman, Yogyakarta",
        latitude: -7.7456,
        longitude: 110.3545,
        rating: 5.0,
        review: 189,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Spring Bed", "TV", "Kulkas", "Mesin Cuci", "Parkir"],
        deskripsi: "Kos luxury dengan fasilitas lengkap dan keamanan 24 jam.",
        kontak: "081234567897"
    },
    {
        id: 9,
        nama: "Kos Mantap Kotabaru",
        tipe: "putra",
        harga: 750000,
        lokasi: "Jl. Kotabaru No. 45, Yogyakarta",
        latitude: -7.7956,
        longitude: 110.3656,
        rating: 4.3,
        review: 89,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop",
        fasilitas: ["WiFi", "Kamar Mandi Dalam", "Kasur", "Stop Kontak"],
        deskripsi: "Kos sederhana tapi memadai untuk mahasiswa.",
        kontak: "081234567898"
    },
    {
        id: 10,
        nama: "Kos Silver Moon Malioboro",
        tipe: "putri",
        harga: 1200000,
        lokasi: "Jl. Malioboro No. 28, Yogyakarta",
        latitude: -7.8006,
        longitude: 110.3623,
        rating: 4.7,
        review: 145,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Spring Bed", "Lemari", "Meja", "Cermin"],
        deskripsi: "Kos modern dengan desain interior yang aesthetic.",
        kontak: "081234567899"
    },
    {
        id: 11,
        nama: "Kos Borneo Sosro",
        tipe: "campur",
        harga: 850000,
        lokasi: "Jl. Sosrowijayan No. 18, Yogyakarta",
        latitude: -7.7989,
        longitude: 110.3598,
        rating: 4.5,
        review: 67,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
        fasilitas: ["AC", "WiFi", "Kamar Mandi Dalam", "Kasur", "Lemari"],
        deskripsi: "Kos nyaman dengan lokasi strategis di tengah kota.",
        kontak: "081234567800"
    },
    {
        id: 12,
        nama: "Kos Graha Mahasiswa",
        tipe: "putra",
        harga: 700000,
        lokasi: "Jl. Faridan M. Noto No. 7, Yogyakarta",
        latitude: -7.7834,
        longitude: 110.3897,
        rating: 4.2,
        review: 94,
        jarak: null,
        foto: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=400&h=300&fit=crop",
        fasilitas: ["WiFi", "Kamar Mandi Luar", "Kasur", "Ruang Komunal"],
        deskripsi: "Kos deket kampus dengan suasana tenang.",
        kontak: "081234567801"
    }
];

// Variabel Global
let userLocation = null;
let filteredKos = [...kosData];
let bookmarkedKos = JSON.parse(localStorage.getItem('bookmarkedKos') || '[]');

// DOM Elements
const kosGrid = document.getElementById('kosGrid');
const kosCount = document.getElementById('kosCount');
const kosTitle = document.getElementById('kosTitle');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('kosModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const locationToast = document.getElementById('locationToast');
const toastMessage = document.getElementById('toastMessage');

// Filter Elements
const typeFilter = document.getElementById('typeFilter');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const sortFilter = document.getElementById('sortFilter');

// Button Elements
const findNearestBtn = document.getElementById('findNearestBtn');
const showAllBtn = document.getElementById('showAllBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Interactive Elements (parallax / sticky / ripple)
const heroCard3d = document.querySelector('.hero-card-3d');
const filterCard = document.getElementById('filterCard');

// Toast stack
let toastStack = [];
const TOAST_DURATION = 3500;

// Utility: Debounce
function debounce(fn, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Utility: Smooth scroll to element
function smoothScrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    const top = element.offsetTop - offset;
    window.scrollTo({
        top,
        behavior: 'smooth'
    });
}

// ========================================
// Parallax 3D Tilt on Hero Card
// Only tilts while the cursor is over the card,
// throttled to a single rAF tick for a smooth float.
// ========================================
function setupParallax() {
    if (!heroCard3d) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = null;

    const tilt = (e) => {
        if (prefersReduced.matches) return;
        const rect = heroCard3d.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        // Subtle tilt — rotateX/Y max ±5deg, eased by distance from center
        const rotX = (y / rect.height) * -10;
        const rotY = (x / rect.width) * 10;
        heroCard3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };

    heroCard3d.addEventListener('mousemove', (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => tilt(e));
    });

    heroCard3d.addEventListener('mouseleave', () => {
        cancelAnimationFrame(frame);
        heroCard3d.style.transform = 'rotateX(0) rotateY(0)';
    });
}

// ========================================
// Ripple Effect on Buttons
// ========================================
function setupRippleEffect() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn, .pill-btn, .social-link');
        if (!btn) return;

        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const size = Math.max(rect.width, rect.height);

        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x - size / 2}px`;
        ripple.style.top = `${y - size / 2}px`;

        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
}

// ========================================
// Sticky Filter Elevation (deepen shadow while on-screen)
// ========================================
function setupStickyFilter() {
    const filtersContainer = document.querySelector('.filters-container');
    
    if (!filtersContainer) return;

    const observer = new IntersectionObserver(([entry]) => {
        // Deepen the shadow while the filter card is actually in view
        if (entry.isIntersecting) {
            filtersContainer.classList.add('elevated');
        } else {
            filtersContainer.classList.remove('elevated');
        }
    }, { threshold: 0.2 });

    observer.observe(filtersContainer);
}

// Utility: Format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(angka);
}

// Utility: Haversine distance
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius Earth dalam km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(deg) {
    return deg * (Math.PI / 180);
}

// Utility: Format jarak
function formatJarak(km) {
    if (km < 1) {
        return `${Math.round(km * 1000)} m`;
    }
    return `${km.toFixed(1)} km`;
}

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderKos(kosData);
    setupEventListeners();
    setupSmoothScroll();
    setupToastStack();
    setupScrollProgressBar();
    setupParallax();
    setupRippleEffect();
    setupStickyFilter();
});

// Setup Event Listeners
function setupEventListeners() {
    // Tombol cari kos terdekat
    findNearestBtn.addEventListener('click', findNearestKos);

    // Tombol tampilkan semua
    showAllBtn.addEventListener('click', showAllKos);

    // Filter events — debounced untuk input (minPrice, maxPrice), langsung untuk select
    typeFilter.addEventListener('change', applyFilters);
    minPrice.addEventListener('input', debounce(applyFilters, 400));
    maxPrice.addEventListener('input', debounce(applyFilters, 400));
    sortFilter.addEventListener('change', applyFilters);

    // Modal events
    modalOverlay.addEventListener('click', closeModal);
    modalClose.addEventListener('click', closeModal);

    // Close modal via ESC
    modalClose.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            closeModal();
        }
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('show');
        });
    });

    // --- Pill filter buttons for type ---
    const pillButtons = document.querySelectorAll('.pill-btn[data-filter="type"]');
    if (pillButtons.length) {
        pillButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                pillButtons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                typeFilter.value = btn.dataset.value;
                applyFilters();
            });
        });
    }

    // --- Pill sort buttons ---
    const sortButtons = document.querySelectorAll('.pill-btn.sort-btn');
    if (sortButtons.length) {
        sortButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                sortButtons.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                sortFilter.value = btn.dataset.value;
                applyFilters();
            });
        });
    }

    // --- Reset filter button ---
    const resetFilterBtn = document.getElementById('resetFilters');
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            typeFilter.value = '';
            minPrice.value = '';
            maxPrice.value = '';
            sortFilter.value = 'distance';
            pillButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            // Reset "Semua" pill as active by default
            const allBtn = document.querySelector('.pill-btn[data-filter="type"][data-value=""]');
            if (allBtn) {
                allBtn.classList.add('active');
                allBtn.setAttribute('aria-pressed', 'true');
            }
            // Reset sort pills to "Dekat" active
            sortButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            const firstSort = document.querySelector('.pill-btn.sort-btn[data-value="distance"]');
            if (firstSort) {
                firstSort.classList.add('active');
                firstSort.setAttribute('aria-pressed', 'true');
            }
            applyFilters();
            showToast('Filter direset', 'info');
        });
    }

    // --- Apply Filters button ---
    const applyFiltersBtn = document.getElementById('applyFiltersBtn');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', () => {
            applyFilters();
            showToast('Filter diterapkan', 'info');
        });
    }

    // --- Clear empty search button ---
    const clearSearchBtn = document.getElementById('clearEmptySearch');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            typeFilter.value = '';
            minPrice.value = '';
            maxPrice.value = '';
            sortFilter.value = 'distance';
            pillButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            const allBtn = document.querySelector('.pill-btn[data-filter="type"][data-value=""]');
            if (allBtn) {
                allBtn.classList.add('active');
                allBtn.setAttribute('aria-pressed', 'true');
            }
            sortButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            const firstSort = document.querySelector('.pill-btn.sort-btn[data-value="distance"]');
            if (firstSort) {
                firstSort.classList.add('active');
                firstSort.setAttribute('aria-pressed', 'true');
            }
            applyFilters();
        });
    }

    // --- Theme Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = document.body.classList.contains('light-mode');
            if (isLight) {
                document.body.classList.remove('light-mode');
                themeToggle.setAttribute('aria-pressed', 'false');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.add('light-mode');
                themeToggle.setAttribute('aria-pressed', 'true');
                localStorage.setItem('theme', 'light');
            }
            lucide.createIcons();
        });
    }

    // --- Load saved theme on init ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
    }
    if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', savedTheme !== 'dark');
    }
}

// Setup smooth scroll for anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                smoothScrollTo(target, 80);
            }
        });
    });
}

// Setup toast stacking — replace single toast with a managed stack
function setupToastStack() {
    // Remove existing single toast container and create a stack container
    if (locationToast) {
        locationToast.remove();
    }
    const stackContainer = document.createElement('div');
    stackContainer.id = 'toastStack';
    stackContainer.className = 'toast-stack';
    document.body.appendChild(stackContainer);
}

// Setup scroll progress bar
function setupScrollProgressBar() {
    // The visual bar is the body::after pseudo-element (see style.css).
    // We just drive its width via a CSS custom property on <body>.
    updateScrollProgress();

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
}

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) : 0;
    document.body.style.setProperty('--scroll-progress', scrollPercent);
}

// Toggle bookmark
function toggleBookmark(kosId) {
    const index = bookmarkedKos.indexOf(kosId);
    if (index > -1) {
        bookmarkedKos.splice(index, 1);
    } else {
        bookmarkedKos.push(kosId);
    }
    localStorage.setItem('bookmarkedKos', JSON.stringify(bookmarkedKos));
    lucide.createIcons();
    showToast(index > -1 ? 'Bookmark dihapus' : 'Ditambahkan ke bookmark', 'success');
}

// Find nearest kos with improved GPS loading state
function findNearestKos() {
    if (!navigator.geolocation) {
        showToast('Geolocation tidak didukung oleh browser ini', 'error');
        return;
    }

    // Show loading toast with spinner
    const loadingToastId = showToast('Mencari lokasi Anda...', 'loading', 0);

    findNearestBtn.disabled = true;
    findNearestBtn.classList.add('loading-state');

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            };

            // Hitung jarak untuk setiap kos dengan efek berjenjang
            kosData.forEach((kos, index) => {
                kos.jarak = calculateDistance(
                    userLocation.latitude,
                    userLocation.longitude,
                    kos.latitude,
                    kos.longitude
                );
            });

            // Urutkan berdasarkan jarak terdekat
            filteredKos = [...kosData].sort((a, b) => a.jarak - b.jarak);

            // Terapkan filter
            applyFilters();

            kosTitle.textContent = 'Kos Terdekat dari Lokasi Anda';

            // Dismiss loading toast and show success
            dismissToast(loadingToastId);
            showToast('Lokasi ditemukan! Menampilkan kos terdekat.', 'success');
        },
        (error) => {
            let message = 'Gagal mendapatkan lokasi';
            let type = 'error';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = 'Akses lokasi ditolak. Aktifkan izin lokasi di pengaturan browser.';
                    type = 'warning';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message = 'Lokasi tidak tersedia. Coba lagi nanti.';
                    break;
                case error.TIMEOUT:
                    message = 'Waktu habis. Pastikan GPS aktif.';
                    type = 'warning';
                    break;
            }
            dismissToast(loadingToastId);
            showToast(message, type);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );

    // Reset button state
    setTimeout(() => {
        findNearestBtn.disabled = false;
        findNearestBtn.classList.remove('loading-state');
    }, 1000);
}

// Tampilkan semua kos
function showAllKos() {
    userLocation = null;
    kosData.forEach(kos => {
        kos.jarak = null;
    });
    filteredKos = [...kosData];
    applyFilters();
    kosTitle.textContent = 'Semua Kosan';
    showToast('Menampilkan semua kosan', 'info');
}

// Terapkan filter
function applyFilters() {
    const tipe = typeFilter.value;
    let min = minPrice.value ? parseInt(minPrice.value) : 0;
    let max = maxPrice.value ? parseInt(maxPrice.value) : Infinity;
    const sort = sortFilter.value;

    // Filter data
    filteredKos = kosData.filter(kos => {
        const matchTipe = !tipe || kos.tipe === tipe;
        const matchMin = kos.harga >= min;
        const matchMax = kos.harga <= max;
        return matchTipe && matchMin && matchMax;
    });

    // Urutkan data
    filteredKos.sort((a, b) => {
        switch (sort) {
            case 'distance':
                return (a.jarak || Infinity) - (b.jarak || Infinity);
            case 'price-asc':
                return a.harga - b.harga;
            case 'price-desc':
                return b.harga - a.harga;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });

    renderKos(filteredKos);
}

// Render kartu kos dengan skeleton loading
function renderKos(kosList) {
    kosGrid.innerHTML = '';

    // Update count
    kosCount.textContent = `${kosList.length} kos ditemukan`;

    if (kosList.length === 0) {
        loading.classList.remove('show');
        emptyState.classList.add('show');
        kosGrid.style.display = 'none';
        return;
    }

    emptyState.classList.remove('show');
    kosGrid.style.display = 'grid';

    // Render skeleton loading cards
    const skeletonCount = Math.min(kosList.length, 12);
    for (let i = 0; i < skeletonCount; i++) {
        kosGrid.appendChild(createSkeletonCard(i));
    }
    kosGrid.style.opacity = '0';
    kosGrid.style.transition = 'opacity 0.3s ease';

    setTimeout(() => {
        kosGrid.innerHTML = '';
        kosGrid.style.opacity = '1';

        kosList.forEach((kos, index) => {
            const card = createKosCard(kos, index);
            kosGrid.appendChild(card);
        });

        lucide.createIcons();
    }, 500);
}

// Buat elemen skeleton card untuk loading
function createSkeletonCard(index) {
    const card = document.createElement('div');
    card.className = 'kos-card-skeleton';
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
        <div class="skeleton-image"></div>
        <div class="skeleton-body">
            <div class="skeleton-line skeleton-title"></div>
            <div class="skeleton-line skeleton-price"></div>
            <div class="skeleton-line skeleton-location"></div>
            <div class="skeleton-meta">
                <div class="skeleton-line skeleton-rating"></div>
                <div class="skeleton-line skeleton-distance"></div>
            </div>
        </div>
    `;

    return card;
}

// Buat elemen kartu kos
function createKosCard(kos, index) {
    const card = document.createElement('div');
    card.className = 'kos-card';
    card.style.animationDelay = `${index * 0.05}s`;

    const badgeClass = kos.tipe;
    const badgeText = kos.tipe === 'putra' ? 'Putra' : kos.tipe === 'putri' ? 'Putri' : 'Campur';
    const isBookmarked = bookmarkedKos.includes(kos.id);

    card.innerHTML = `
        <div class="kos-card-image">
            <img src="${kos.foto}" alt="${kos.nama}" loading="lazy" />
            <span class="kos-card-badge ${badgeClass}">${badgeText}</span>
            <button class="kos-card-bookmark ${isBookmarked ? 'bookmarked' : ''}" 
                    aria-label="${isBookmarked ? 'Hapus bookmark' : 'Tambah bookmark'}"
                    data-kos-id="${kos.id}">
                <i data-lucide="${isBookmarked ? 'bookmark' : 'bookmark'}"></i>
            </button>
        </div>
        <div class="kos-card-body">
            <div class="kos-card-header">
                <h4 class="kos-card-title">${kos.nama}</h4>
                <div class="kos-card-price">
                    ${formatRupiah(kos.harga)}<span>/bln</span>
                </div>
            </div>
            <div class="kos-card-location">
                <i data-lucide="map-pin"></i>
                <span>${kos.lokasi}</span>
            </div>
            <div class="kos-card-meta">
                <div class="kos-card-rating">
                    <i data-lucide="star"></i>
                    <span>${kos.rating} (${kos.review})</span>
                </div>
                ${kos.jarak !== null && kos.jarak !== undefined && kos.jarak !== Infinity ? `
                <div class="kos-card-distance">
                    <i data-lucide="navigation"></i>
                    <span>${formatJarak(kos.jarak)}</span>
                </div>
                ` : ''}
            </div>
        </div>
    `;

    card.addEventListener('click', () => openModal(kos));
    
    // Add bookmark button event listener
    const bookmarkBtn = card.querySelector('.kos-card-bookmark');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(kos.id);
            bookmarkBtn.classList.toggle('bookmarked');
            const isNowBookmarked = bookmarkBtn.classList.contains('bookmarked');
            bookmarkBtn.setAttribute('aria-label', isNowBookmarked ? 'Hapus bookmark' : 'Tambah bookmark');
        });
    }

    return card;
}

// Buka modal detail dengan animasi yang ditingkatkan
function openModal(kos) {
    const badgeClass = kos.tipe;
    const badgeText = kos.tipe === 'putra' ? 'Putra' : kos.tipe === 'putri' ? 'Putri' : 'Campur';

    modalBody.innerHTML = `
        <img src="${kos.foto}" alt="${kos.nama}" class="modal-image" />
        <div class="modal-content-inner">
            <span class="modal-badge ${badgeClass}">${badgeText}</span>
            <div class="modal-header">
                <h3 class="modal-title">${kos.nama}</h3>
                <div class="modal-price">
                    ${formatRupiah(kos.harga)}<span>/bulan</span>
                </div>
            </div>
            <div class="modal-location">
                <i data-lucide="map-pin"></i>
                <span>${kos.lokasi}</span>
            </div>

            <div class="modal-section">
                <h4>Fasilitas</h4>
                <div class="modal-facilities">
                    ${kos.fasilitas.map(f => `
                        <span class="facility-tag">
                            <i data-lucide="check"></i>
                            ${f}
                        </span>
                    `).join('')}
                </div>
            </div>

            <div class="modal-section">
                <h4>Deskripsi</h4>
                <p class="modal-description">
                    ${kos.deskripsi}
                </p>
            </div>

            <div class="modal-meta">
                <div class="modal-meta-item">
                    <i data-lucide="star"></i>
                    <span>${kos.rating} / 5</span>
                </div>
                <div class="modal-meta-item">
                    <i data-lucide="message-circle"></i>
                    <span>${kos.review} Review</span>
                </div>
                ${kos.jarak !== null && kos.jarak !== undefined && kos.jarak !== Infinity ? `
                <div class="modal-meta-item">
                    <i data-lucide="navigation"></i>
                    <span>${formatJarak(kos.jarak)}</span>
                </div>
                ` : ''}
            </div>

            <div class="modal-contact">
                <button class="btn-contact" onclick="hubungiKos('${kos.kontak}')">
                    <i data-lucide="phone"></i>
                    Hubungi Pemilik
                </button>
            </div>
        </div>
    `;

    // Focus trap
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Trigger reflow for animation
    void modal.offsetWidth;
    modal.classList.add('show');

    lucide.createIcons();
}

// Tutup modal dengan animasi
function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Hubungi pemilik kos
function hubungiKos(nomor) {
    const whatsappRegex = /^(\+62|62|0)8[0-9]{8,11}$/;
    if (!whatsappRegex.test(nomor)) {
        showToast('Nomor WhatsApp tidak valid', 'error');
        return;
    }
    window.open(`https://wa.me/${nomor}?text=Halo, saya tertarik dengan kosan Anda`, '_blank');
    showToast('Membuka WhatsApp...', 'info');
}

// Toggle mobile menu
function toggleMobileMenu() {
    mobileMenu.classList.toggle('show');
    mobileMenuBtn.setAttribute('aria-expanded', mobileMenu.classList.contains('show'));
}

// Show toast notification (enhanced with stack, types, and animations)
function showToast(message, type = 'info', duration = TOAST_DURATION) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', type === 'loading' ? 'off' : 'polite');

    const toastId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    toast.dataset.toastId = toastId;

    const iconName = type === 'loading' ? 'loader' :
                     type === 'success' ? 'check-circle' :
                     type === 'error' ? 'x-circle' :
                     type === 'warning' ? 'alert-triangle' : 'info';

    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="${iconName}" class="${type === 'loading' ? 'toast-spinner' : ''}"></i>
        </div>
        <span class="toast-text">${message}</span>
        ${type === 'loading' ? '' : `<div class="toast-progress"><div class="toast-progress-bar"></div></div>`}
    `;

    const stack = document.getElementById('toastStack');
    if (stack) {
        stack.appendChild(toast);
    }

    lucide.createIcons();

    // Trigger enter animation
    setTimeout(() => {
        toast.classList.add('toast--visible');
    }, 10);

    // Auto-dismiss
    if (duration > 0) {
        toast._dismissTimeout = setTimeout(() => {
            dismissToast(toastId);
        }, duration);
    }

    toastStack.push(toast);
    return toastId;
}

// Dismiss a toast by id with exit animation
function dismissToast(toastId) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;

    const toast = stack.querySelector(`.toast[data-toast-id="${toastId}"]`);
    if (!toast) {
        toastStack = toastStack.filter(t => t.dataset.toastId !== toastId);
        return;
    }

    // Clear any pending auto-dismiss timeout
    if (toast._dismissTimeout) {
        clearTimeout(toast._dismissTimeout);
    }

    toast.classList.remove('toast--visible');
    toast.classList.add('toast--exiting');

    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
        toastStack = toastStack.filter(t => t.dataset.toastId !== toastId);
    }, 350);
}

// ESC key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.classList.contains('show')) {
            closeModal();
        }
        // Dismiss topmost toast on Escape
        if (toastStack.length > 0) {
            const lastToast = toastStack[toastStack.length - 1];
            if (lastToast && lastToast.dataset.toastId) {
                dismissToast(lastToast.dataset.toastId);
            }
        }
    }
});
