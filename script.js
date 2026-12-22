
// ======================================
// NAVIGATION MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});


// ======================================
// COMPANY PHOTO ALBUMS
// EDIT YOUR PHOTOS HERE
// ======================================

const albums = [

    {
        name: "ActiveSystems",
        number: "01",
        description: "Active System Software is a technology company that develops software solutions designed to help businesses improve their daily operations.",
        cover: "assets/images/activesystems-1.jpeg",

        photos: [
            "assets/images/activesystems-1.jpeg",
            "assets/images/activesystems-2.jpeg",
            "assets/images/activesystems-3.jpeg"
        ]
    },

    {
        name: "Jairosoft",
        number: "02",
        description: "Jairosoft is a technology company specializing in software and web development solutions. It provides digital platforms and systems, including e-learning solutions, while applying modern technologies and programming practices to meet the needs of its clients.",
        cover: "assets/images/jairosoft-1.jpeg",

        photos: [
            "assets/images/jairosoft-1.jpeg",
            "assets/images/jairosoft-2.jpeg",
            "assets/images/jairosoft-3.jpeg"
        ]
    },

    {
        name: "Central 911",
        number: "03",
        description: "The CDRRMC plays an important role in preparing for, responding to, and managing disasters and emergencies in the community. Through emergency hotlines, coordinated communication, and collaboration with different agencies, it helps protect lives and minimize the impact of disasters.",
        cover: "assets/images/central911-1.jpeg",

        photos: [
            "assets/images/central911-1.jpeg",
            "assets/images/central911-2.jpeg",
            "assets/images/central911-3.jpeg"
        ]
    },

    {
        name: "Public Safety and Security Office",
        number: "04",
        description: "The Public Safety and Security Office of Davao City is responsible for helping maintain peace, safety, and order in the community. It works with different units and uses technologies such as CCTV monitoring systems to support public security and emergency response.",
        cover: "assets/images/public-safety-1.jpeg",

        photos: [
            "assets/images/public-safety-1.jpeg",
            "assets/images/public-safety-2.jpeg",
            "assets/images/public-safety-3.jpeg"
        ]
    }

];


// ======================================
// DISPLAY COMPANY ALBUMS
// ======================================

const tourGrid = document.getElementById("tourGrid");

albums.forEach((album, albumIndex) => {

    const card = document.createElement("div");

    card.className = "tour-card";

    const thumbnails = album.photos.slice(0, 3).map((photo, photoIndex) => {

        return `
            <button class="thumbnail"
                onclick="openAlbum(${albumIndex}, ${photoIndex})">

                <img src="${photo}" alt="${album.name} photo ${photoIndex + 1}">

            </button>
        `;

    }).join("");

    card.innerHTML = `

        <div class="tour-cover"
            onclick="openAlbum(${albumIndex}, 0)">

            <img src="${album.cover}" alt="${album.name}"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">

            <div class="image-placeholder">
                ADD YOUR PHOTO
            </div>

            <span class="cover-number">${album.number}</span>

            <span class="view-album">VIEW ALBUM ↗</span>

        </div>

        <div class="tour-info">

            <p class="eyebrow">COMPANY VISIT ${album.number}</p>

            <h3>${album.name}</h3>

            <p>${album.description}</p>

            <div class="thumbnail-row">
                ${thumbnails}
            </div>

            <button class="album-button"
                onclick="openAlbum(${albumIndex}, 0)">

                Explore ${album.photos.length} Photos →

            </button>

        </div>
    `;

    tourGrid.appendChild(card);

});


// ======================================
// PHOTO LIGHTBOX / ALBUM VIEWER
// ======================================

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCounter = document.getElementById("lightboxCounter");

let currentAlbum = 0;
let currentPhoto = 0;


// Open selected album and photo

function openAlbum(albumIndex, photoIndex) {

    currentAlbum = albumIndex;
    currentPhoto = photoIndex;

    showPhoto();

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

}


// Display current photo

function showPhoto() {

    const album = albums[currentAlbum];

    lightboxImage.src = album.photos[currentPhoto];

    lightboxTitle.textContent = album.name;

    lightboxCounter.textContent =
        `PHOTO ${currentPhoto + 1} OF ${album.photos.length}`;

}


// Next photo

function nextPhoto() {

    const album = albums[currentAlbum];

    currentPhoto++;

    if (currentPhoto >= album.photos.length) {
        currentPhoto = 0;
    }

    showPhoto();

}


// Previous photo

function previousPhoto() {

    const album = albums[currentAlbum];

    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = album.photos.length - 1;
    }

    showPhoto();

}


// ======================================
// LIGHTBOX BUTTONS
// ======================================

document.getElementById("nextPhoto").addEventListener("click", nextPhoto);

document.getElementById("prevPhoto").addEventListener("click", previousPhoto);

document.getElementById("closeLightbox").addEventListener("click", closeLightbox);


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}


// Close when clicking outside the image

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard controls

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") nextPhoto();

    if (event.key === "ArrowLeft") previousPhoto();

    if (event.key === "Escape") closeLightbox();

});


// ======================================
// CERTIFICATE VIEWER
// ======================================

function openCertificate(imageSource) {

    lightboxImage.src = imageSource;

    lightboxTitle.textContent = "Educational Tour Certificate";

    lightboxCounter.textContent = "CERTIFICATE VIEWER";

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(
    ".tour-card, .journal-card, .certificate-card, .about-content"
).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});
