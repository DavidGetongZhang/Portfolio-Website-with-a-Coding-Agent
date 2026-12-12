const photoDialog = document.querySelector(".photo-dialog");
const enlargedPhoto = photoDialog.querySelector("img");

document.querySelectorAll(".photo-grid a").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    enlargedPhoto.src = link.href;
    enlargedPhoto.alt = link.querySelector("img").alt;
    photoDialog.showModal();
  });
});
