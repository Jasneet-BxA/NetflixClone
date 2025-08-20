
const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.carousel-nav.prev');
  const nextBtn = document.querySelector('.carousel-nav.next');
  let current = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  function startAutoplay() {
    slideInterval = setInterval(nextSlide, 3000);
  }

  function resetAutoplay() {
    clearInterval(slideInterval);
    startAutoplay();
  }

  startAutoplay();
  const faqs = document.querySelectorAll('.faq');

    faqs.forEach(faq => {
      faq.querySelector('.faq-question').addEventListener('click', () => {
        faqs.forEach(f => f !== faq && f.classList.remove('active')); 
        faq.classList.toggle('active');
      });
    });
     const apiKey = '26eb389b';
  const searchTerm = 'marvel'; 
  const moviesGrid = document.getElementById('movies-grid');
async function fetchMovies() {
  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}&type=movie`);
    const data = await response.json();

    moviesGrid.innerHTML = '';

    if (data.Response === "True") {
      const movies = data.Search.slice(0, 8); 

      movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');

        const img = document.createElement('img');
        img.src = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300?text=No+Image';
        img.alt = movie.Title;
        const title = document.createElement('h3');
        title.textContent = movie.Title;
        const year = document.createElement('p');
        year.textContent = `Year: ${movie.Year}`;
        movieCard.appendChild(img);
        movieCard.appendChild(title);
        movieCard.appendChild(year);
        moviesGrid.appendChild(movieCard);
      });
    } else {
      const message = document.createElement('p');
      message.textContent = 'No movies found.';
      moviesGrid.appendChild(message);
    }
  } catch (error) {
    const errorMsg = document.createElement('p');
    errorMsg.textContent = 'Error fetching movies.';
    moviesGrid.appendChild(errorMsg);
    console.error('Fetch error:', error);
  }
}

fetchMovies();

const form = document.getElementById('subscribe-form');
const emailInput = document.getElementById('email');
const message = document.getElementById('subscribe-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  if (!email) {
    message.textContent = 'Please enter a valid email address.';
    return;
  }

  try {
    const response = await fetch('https://email-subscribe-app.vercel.app/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    });

    if (response.ok) {
      message.textContent = 'Thank you for subscribing!';
      form.reset();
    } else {
      message.textContent = 'Subscription failed. Please try again.';
    }
  } catch (error) {
    console.error('Error:', error);
    message.textContent = 'An error occurred. Please try again later.';
  }
});
