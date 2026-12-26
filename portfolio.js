const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Update active pill state
    filterButtons.forEach((button) => button.classList.remove('active'));
    btn.classList.add('active');

    const selectedFilter = btn.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const categories = card.getAttribute('data-category');
      if (selectedFilter === 'all' || categories.includes(selectedFilter)) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});