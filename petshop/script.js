document.addEventListener('DOMContentLoaded', () => {
    const pets = [
        { name: 'Buddy', type: 'Dog', image: 'https://via.placeholder.com/150?text=Dog' },
        { name: 'Mittens', type: 'Cat', image: 'https://via.placeholder.com/150?text=Cat' },
        { name: 'Goldie', type: 'Fish', image: 'https://via.placeholder.com/150?text=Fish' }
    ];

    const petListEl = document.getElementById('petList');

    pets.forEach(pet => {
        const petEl = document.createElement('div');
        petEl.className = 'pet-item';
        petEl.innerHTML = `
            <img src="${pet.image}" alt="${pet.name}">
            <h3>${pet.name}</h3>
            <p>Type: ${pet.type}</p>
        `;
        petListEl.appendChild(petEl);
    });

    const form = document.getElementById('contactForm');
    form.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // In a real project we'd send this to a server
        document.getElementById('formMessage').textContent =
            `Thanks, ${name}! Your message has been sent.`;

        form.reset();
    });
});