// ambil semua elemen nav-link
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function () {
        // hapus 'active' dari semua link
        navLinks.forEach(l => l.classList.remove('active'));
        // tambahkan 'active' ke link yang diklik
        this.classList.add('active');
    });
});