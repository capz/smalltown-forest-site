const thumbnails = [...document.querySelectorAll(".gallery-thumbnails a")];
const featured = document.querySelector("#featured-capture");
const title = document.querySelector("#capture-title");
const caption = document.querySelector("#capture-caption");
const fullSize = document.querySelector("#capture-full-size");
const controls = document.querySelector(".gallery-controls");
let current = thumbnails.findIndex(link => link.hasAttribute("aria-current"));

function showCapture(index) {
  thumbnails[current].removeAttribute("aria-current");
  current = (index + thumbnails.length) % thumbnails.length;
  const link = thumbnails[current];
  link.setAttribute("aria-current", "true");
  featured.src = link.href;
  featured.alt = link.dataset.caption;
  title.textContent = link.dataset.title;
  caption.textContent = link.dataset.caption;
  fullSize.href = link.href;
}

thumbnails.forEach((link, index) => {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showCapture(index);
  });
});

document.querySelector("#capture-previous").addEventListener("click", () => showCapture(current - 1));
document.querySelector("#capture-next").addEventListener("click", () => showCapture(current + 1));
controls.hidden = false;
