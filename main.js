document.querySelectorAll('.floating').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

document.getElementById("priceToggle").addEventListener("change", function () {
  
});
