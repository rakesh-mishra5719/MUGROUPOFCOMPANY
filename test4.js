const cards = document.querySelectorAll('.project-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('left')) {
                entry.target.classList.add('animate-left');
            } else {
                entry.target.classList.add('animate-right');
            }
            observer.unobserve(entry.target); // animate only once
        }
    });
}, {
    threshold: 0.3
});

cards.forEach(card => observer.observe(card));
