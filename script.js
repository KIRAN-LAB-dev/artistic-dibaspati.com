'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav');

// Mobile navigation menu.
if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navigation.classList.contains('open')) {
            navigation.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.focus();
        }
    });
}

// Artwork gallery filters.
const filterButtons = document.querySelectorAll('.filter');
const artworkCards = document.querySelectorAll('.art-card');

function showArtworkFilter(filterName) {
    filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === filterName;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    artworkCards.forEach((card) => {
        card.hidden = !(
            filterName === 'all' ||
            card.dataset.status === filterName
        );
    });
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        showArtworkFilter(button.dataset.filter);
    });
});

// Fill the enquiry form with the selected artwork title.
document.querySelectorAll('.enquire').forEach((link) => {
    link.addEventListener('click', () => {
        const artworkField = document.querySelector('#artwork-field');

        if (artworkField) {
            artworkField.value = link.dataset.title || '';
        }
    });
});

// The display gallery button selects display-only artwork.
const displayButton = document.querySelector('[data-show-display]');

if (displayButton) {
    displayButton.addEventListener('click', () => {
        showArtworkFilter('display');
    });
}

// Prepare an email using the visitor's enquiry details.
const enquiryForm = document.querySelector('#enquiry-form');

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!enquiryForm.reportValidity()) {
            return;
        }

        const formData = new FormData(enquiryForm);

        const subject = encodeURIComponent(
            `Artwork enquiry - ${
                formData.get('artwork') || 'Artistic Dibaspati'
            }`
        );

        const body = encodeURIComponent(
            `Name: ${formData.get('name')}\n` +
            `Email: ${formData.get('email')}\n` +
            `Artwork: ${formData.get('artwork') || 'Not specified'}\n\n` +
            `Message:\n${formData.get('message')}`
        );

        window.location.href =
            `mailto:kumardibaspatidibaspati@gmail.com?subject=${subject}&body=${body}`;
    });
}

// Automatically update the copyright year.
const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}