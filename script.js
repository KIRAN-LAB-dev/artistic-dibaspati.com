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

        const gmailComposeUrl =
            `https://mail.google.com/mail/?view=cm&fs=1&to=kumardibaspati%40gmail.com&su=${subject}&body=${body}`;

        window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    });
}

// Automatically update the copyright year.
const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

// Open an enlarged artwork view with its description and enquiry action.
const artworkModal = document.querySelector('#artwork-modal');
const modalImage = document.querySelector('#modal-artwork-image');
const modalCategory = document.querySelector('#modal-artwork-category');
const modalTitle = document.querySelector('#modal-artwork-title');
const modalMeta = document.querySelector('#modal-artwork-meta');
const modalDescription = document.querySelector('#modal-artwork-description');
const modalEnquire = document.querySelector('#modal-enquire');
let lastFocusedArtwork = null;

const artworkDescriptions = {
    'Odisha Culture Through Folk Dances':
        'This painting depicts the divine Badasinghar Besha of Lord Jagannath, accompanied by a drape of Sambalpuri fabric, representing Odisha\'s rich handloom heritage.\n\nAt the centre bottom is Odisha\'s classical dance form, Odissi, while Sambalpuri and Ghoda Nach folk dances are depicted on either side. Together, these elements celebrate the diverse cultural traditions of Odisha.\n\nEvery detail in this painting has been carefully hand-painted by me, taking more than 120 hours of dedicated work to complete.',
    'Veenapani Pattachitra':
        'Pattachitra is a traditional, GI-tagged art form originating from Raghurajpur village in the Puri district of Odisha.\n\nInspired by the richness and intricacy of this traditional art form, I created this painting of Goddess Saraswati, also known as Veenapani. While drawing inspiration from the traditional Pattachitra style, I have expressed it through my own artistic interpretation, making this work a personal expression of creativity and originality.\n\nThe intricate details and finishing touches took me more than 80 hours to complete.',
    'Mahakali':
        'As a devotee of Shakti, I felt inspired to create this powerful depiction of Maa Kali.\n\nThrough this artwork, I have attempted to express my devotion and admiration for the divine feminine energy. The painting reflects my personal artistic interpretation of the fierce and powerful form of the Goddess.\n\nThis artwork took me more than 50 hours of dedicated effort to complete.',
    'Mobile Addiction in Teenagers':
        'This artwork explores the growing social issues associated with prolonged social media scrolling, digital dependency and self-isolation.\n\nThe child depicted in the painting represents the anxiety and fear that can develop when excessive social media use replaces meaningful real-world interactions. The child appears frightened of facing people, symbolising the impact of social isolation and social anxiety.\n\nThrough this painting, I aim to bring attention to the psychological and social consequences of excessive and unproductive social media use.\n\nThis artwork took me more than 60 hours to bring my vision to life.',
    'Indian Roots':
        'A visual reflection on Indian identity and cultural heritage, bringing together traditional imagery, architectural references and artistic expressions.'
};

function openArtworkDetails(card, trigger) {
    if (!artworkModal || !card) return;

    const image = card.querySelector(':scope > img');
    const title = card.querySelector('.art-info h3')?.textContent.trim() || 'Artwork';
    const category = card.querySelector('.art-category')?.textContent.trim() || '';
    const meta = card.querySelector('.art-info > p:not(.art-category)')?.textContent.trim() || '';
    const description = artworkDescriptions[title] || 'Explore this original artwork by Kumar Dibaspati.';

    lastFocusedArtwork = trigger || image;
    modalImage.src = image ? image.src : '';
    modalImage.alt = image ? image.alt : title;
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalDescription.textContent = description;

    const displayOnly = card.dataset.status === 'display';
    modalEnquire.textContent = displayOnly ? 'Enquire about this artwork' : 'Enquire about this artwork';
    modalEnquire.dataset.title = title;

    artworkModal.classList.add('is-open');
    artworkModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    artworkModal.querySelector('.artwork-modal-close')?.focus();
}

function closeArtworkDetails() {
    if (!artworkModal || !artworkModal.classList.contains('is-open')) return;
    artworkModal.classList.remove('is-open');
    artworkModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedArtwork) lastFocusedArtwork.focus?.();
}

document.querySelectorAll('.art-card > img').forEach((image) => {
    image.setAttribute('tabindex', '0');
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.setAttribute('aria-label', `View details for ${image.closest('.art-card')?.querySelector('.art-info h3')?.textContent.trim() || 'artwork'}`);

    image.addEventListener('click', () => openArtworkDetails(image.closest('.art-card'), image));
    image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openArtworkDetails(image.closest('.art-card'), image);
        }
    });
});

artworkModal?.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', closeArtworkDetails);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeArtworkDetails();
});

modalEnquire?.addEventListener('click', () => {
    const artworkField = document.querySelector('#artwork-field');
    if (artworkField) artworkField.value = modalEnquire.dataset.title || '';
    closeArtworkDetails();
});
