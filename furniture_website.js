

/*document.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', function(e){

        if(this.hash !== ""){

            e.preventDefault();

            const hash = this.hash;

            document.querySelector(hash).scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
*/


/*
window.addEventListener("scroll", () => {

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        const screenPosition = window.innerHeight / 1.2;

        if(position < screenPosition){
            card.style.transform = "translateY(0)";
            card.style.opacity = "1";
        }

    });

});*/
 const hero_images =document.querySelector(".hero_image");
const images = [
    "ca9280f2c63cbacc48248302bbdb35c6.jpg",
    "4ccd5767ca875c8e33cea30f7b42677b.jpg",
    "99db09014f7d79cfe0d16484594384af.jpg",
    "391d3ea36e7dc03a5cac911d75598885.jpg",
    "Maximize Your Space_ Creative Small Home Offices with Wall-Mounted Shelves.jpg",
    "90d8b0fa64f4a2ee7e10351319ab734f.jpg"
];

let index = 0;



setInterval(() => {

    index++;

    // Restart from first image
    if(index >= images.length){
        index = 0;
    }

    hero_images.src = images[index];

}, 3000);