// Navigation functions
function goToHome() {
    window.location.href = 'home.html';
}

function goToCreateReport() {
    window.location.href = 'create-report.html';
}

function goToReportHistory() {
    window.location.href = 'report-history.html';
}

function goToReportDetail() {
    window.location.href = 'report-detail.html';
}

function goToCamera() {
    window.location.href = 'camera.html';
}

function goToReportForm() {
    window.location.href = 'report-form.html';
}

function goToPreview() {
    window.location.href = 'preview-photo.html';
}

function goBack() {
    window.history.back();
}

// Camera functionality
let stream = null;
let capturedImage = null;

async function initCamera() {
    const video = document.getElementById('camera');
    
    if (!video) return;
    
    try {
        stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'environment',
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            } 
        });
        video.srcObject = stream;
    } catch (err) {
        console.error('Error accessing camera:', err);
        alert('Tidak dapat mengakses kamera. Pastikan izin kamera telah diberikan.');
    }
}

function capturePhoto() {
    const video = document.getElementById('camera');
    const canvas = document.getElementById('canvas');
    
    if (!video || !canvas) return;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    
    capturedImage = canvas.toDataURL('image/jpeg');
    localStorage.setItem('capturedPhoto', capturedImage);
    
    // Stop camera
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    
    // Go to report form
    window.location.href = 'report-form.html';
}

// Initialize camera on camera page
if (window.location.pathname.includes('camera.html')) {
    window.addEventListener('load', initCamera);
}

// Load captured photo on form page
if (window.location.pathname.includes('report-form.html')) {
    window.addEventListener('load', () => {
        const img = document.getElementById('thumbnailImage');
        const savedPhoto = localStorage.getItem('capturedPhoto');
        
        if (img && savedPhoto) {
            img.src = savedPhoto;
        }
    });
}

// Load photo on preview page
if (window.location.pathname.includes('preview-photo.html')) {
    window.addEventListener('load', () => {
        const img = document.getElementById('previewImage');
        const savedPhoto = localStorage.getItem('capturedPhoto');
        
        if (img && savedPhoto) {
            img.src = savedPhoto;
        }
    });
}

// Load photo on detail page
if (window.location.pathname.includes('report-detail.html')) {
    window.addEventListener('load', () => {
        const img = document.getElementById('detailPhoto');
        const savedPhoto = localStorage.getItem('capturedPhoto');
        
        if (img && savedPhoto) {
            img.src = savedPhoto;
        } else if (img) {
            // Use placeholder
            img.style.background = '#e0e0e0';
        }
    });
}

// Submit report
function submitReport() {
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;
    
    if (!description.trim()) {
        alert('Mohon isi deskripsi laporan');
        return;
    }
    
    // Save report data
    const report = {
        category: category,
        description: description,
        photo: localStorage.getItem('capturedPhoto'),
        timestamp: new Date().toISOString(),
        location: 'Jalan Mawar, Bandung'
    };
    
    // Save to localStorage
    let reports = JSON.parse(localStorage.getItem('reports') || '[]');
    reports.push(report);
    localStorage.setItem('reports', JSON.stringify(reports));
    
    // Go to success page
    window.location.href = 'success.html';
}

// Open camera from create report page
function openCamera() {
    const input = document.getElementById('photoInput');
    if (input) {
        input.click();
    }
}

// Handle file input change
if (document.getElementById('photoInput')) {
    document.getElementById('photoInput').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const preview = document.getElementById('photoPreview');
                if (preview) {
                    preview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
                    localStorage.setItem('capturedPhoto', event.target.result);
                }
            };
            reader.readAsDataURL(file);
        }
    });
}

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Sample data for demo
function loadSampleData() {
    if (!localStorage.getItem('reports')) {
        const sampleReports = [
            {
                category: 'Sampah Liar',
                description: 'Tumpukan sampah di bawah jembatan',
                timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
                location: 'Jalan Mawar, Bandung',
                status: 'Belum Proses'
            },
            {
                category: 'Jalan Rusak',
                description: 'Jalan berlubang di area perumahan',
                timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
                location: 'Jalan Melati, Bandung',
                status: 'Dalam Proses'
            }
        ];
        localStorage.setItem('reports', JSON.stringify(sampleReports));
    }
}

// Initialize sample data
loadSampleData();

// Format time ago
function timeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffHrs < 1) return 'Baru saja';
    if (diffHrs < 24) return `${diffHrs} hr lalu`;
    if (diffDays === 1) return 'Kemarin';
    return `${diffDays} hari lalu`;
}

// Prevent default form submission
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
    });
});
