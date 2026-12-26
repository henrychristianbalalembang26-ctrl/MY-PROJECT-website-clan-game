// Klik foto di galeri untuk memperbesar, klik lagi untuk menutup
const viewer = document.getElementById('viewer');
const big = viewer.querySelector('img');

document.querySelectorAll('.gallery img').forEach((img) => {
  img.addEventListener('click', () => {
    big.src = img.src;
    big.alt = img.alt;
    viewer.showModal();
  });
});

viewer.addEventListener('click', () => viewer.close());
