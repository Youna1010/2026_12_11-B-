let photos = ['0.jpg', '1.jpg', '2.jpg', '3.jpg'];
const main = document.querySelector(".main");
document.querySelectorAll(".thumb > div").forEach((box,i) => {
    box.style.cssText = `
        background-image: url(images/${photos[i]});
        background-size: cover;`;
    box.addEventListener("click", (e) => {
        const bg = e.currentTarget.style.backgroundImage;
        main.style.backgroundImage = bg;
        main.style.backgroundSize = "cover";
    });
});