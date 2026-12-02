// --- BAGIAN 0: SISTEM PASSWORD & LOADING ---
const passScreen = document.getElementById('password-screen');
const loadScreen = document.getElementById('loading-screen');
const matrixCanvas = document.getElementById('matrix');
const textDiv = document.getElementById('text-container');
const memBtn = document.getElementById('memories-btn');
const memModal = document.getElementById('memories-modal');
const bgMusic = document.getElementById('bg-music'); // Ambil elemen musik

document.getElementById('password-btn').addEventListener('click', () => {
    const pass = document.getElementById('password-input').value;
    
    // GANTI "1234" DENGAN PASSWORD YANG ANDA INGINKAN
    if(pass === "021295") { 
        passScreen.style.display = 'none';
        loadScreen.style.display = 'flex';
        
        // Simulasi Loading System selama 3 detik
        setTimeout(() => {
            loadScreen.style.display = 'none';
            matrixCanvas.style.display = 'block';
            textDiv.style.display = 'block';
            mulaiProgram(); // Jalankan efek matrix, teks, dan musik
        }, 3000); 
    } else {
        alert("Password Salah! Silakan coba lagi.");
    }
});

function mulaiProgram() {
    // --- PUTAR MUSIK SECARA OTOMATIS ---
    bgMusic.play().catch(error => {
        console.log("Pemutaran musik otomatis tertahan kebijakan browser: ", error);
    });

    // --- BAGIAN 1: EFEK HUJAN MATRIX ---
    const canvas = document.getElementById('matrix');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight;

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789♥♡'.split('');
    const fontSize = 16; 
    const columns = canvas.width / fontSize;
    const drops = Array.from({length: columns}).fill(1);

    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#9700bd'; 
        ctx.font = fontSize + 'px arial';

        for (let i = 0; i < drops.length; i++) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    const matrixInterval = setInterval(drawMatrix, 50);

    // --- BAGIAN 2: URUTAN TEKS DI TENGAH ---
    const sequence = ["3", "2", "1", "HAPPY", "BIRTHDAY", "ADINDA" , "TALHA", "INDAYANTI", "WISH U ALL THE BEST"];
    let step = 0;

    const textInterval = setInterval(() => {
        if (step < sequence.length) {
            textDiv.style.opacity = 0;
            
            setTimeout(() => {
                textDiv.innerText = sequence[step];
                if (sequence[step] === "WISH U ALL THE BEST") {
                    textDiv.style.fontSize = "3.5rem";
                }
                textDiv.style.opacity = 1;
                step++;
            }, 200); 

        } else {
            clearInterval(textInterval); 
            setTimeout(() => {
                memBtn.style.display = 'block';
            }, 500);
        }
    }, 1200); 

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// --- AMBIL DAN GANTI BAGIAN 3 (PALING BAWAH) DENGAN KODE INI ---

let slideInterval; // Variabel untuk menyimpan timer loop
let currentSlide = 0; // Index foto yang sedang aktif

function jalankanSlideshow() {
    const slides = document.querySelectorAll('.gallery img');
    
    // Jika tidak ada gambar di dalam galeri, hentikan fungsi
    if (slides.length === 0) return;

    // Sembunyikan semua gambar terlebih dahulu
    slides.forEach(img => img.classList.remove('active'));
    
    // Tampilkan gambar yang sesuai dengan index saat ini
    slides[currentSlide].classList.add('active');
    
    // Hitung index untuk foto berikutnya. 
    // Rumus % (modulus) memastikan setelah foto terakhir, index otomatis balik ke 0 (Looping Terus)
    currentSlide = (currentSlide + 1) % slides.length;
}

// Interaksi saat tombol Memories diklik
memBtn.addEventListener('click', () => {
    memModal.style.display = 'flex';
    
    currentSlide = 0; // Reset ke foto pertama setiap kali modal dibuka
    jalankanSlideshow(); // Jalankan langsung foto pertama tanpa menunggu delay
    
    // Ganti foto otomatis setiap 4000ms (4 detik) secara terus-menerus
    slideInterval = setInterval(jalankanSlideshow, 3000); 
});

// Interaksi saat tombol Tutup diklik
document.getElementById('close-btn').addEventListener('click', () => {
    memModal.style.display = 'none';
    
    clearInterval(slideInterval); // PENTING: Hentikan loop agar tidak memakan memori browser saat ditutup
    
    // Bersihkan sisa class active pada gambar
    const slides = document.querySelectorAll('.gallery img');
    slides.forEach(img => img.classList.remove('active'));
});