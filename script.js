const galleryImages = document.querySelectorAll(".imagecard img");

const lightbox = document.querySelector(".lightbox");

const lightboxImage = document.querySelector(".lightbox-image");

const closeBtn = document.querySelector(".close");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

const filterButtons = document.querySelectorAll(".buttons button");

const imageCards = document.querySelectorAll(".imagecard")

let currentIndex = 0;



galleryImages.forEach(function (img, index) {

    img.addEventListener("click", function () {

        currentIndex = index;

        lightboxImage.src = img.src;

        lightbox.classList.add("show");


    });

});

closeBtn.addEventListener("click", function () {
    lightbox.classList.remove("show");

})

function showImage() {

    lightboxImage.src = galleryImages[currentIndex].src;

}

nextBtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {

        currentIndex = 0;

    }

    showImage();

});
prevBtn.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = galleryImages.length - 1;

    }

    showImage();

});
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.textContent.toLowerCase();

        imageCards.forEach(function (card) {

            if (category === "all" || card.dataset.category === category) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
