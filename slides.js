document.querySelectorAll(".slide-viewer").forEach((viewer) => {
  const count = Number(viewer.dataset.count);
  const title = viewer.getAttribute("aria-label");

  for (let page = 1; page <= count; page += 1) {
    const slide = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");

    image.src = `assets/slides/${viewer.dataset.slides}/${page}.jpg`;
    image.alt = `${title}, slide ${page} of ${count}`;
    image.width = 1200;
    image.height = 675;
    image.loading = "lazy";
    caption.textContent = `Slide ${page} of ${count}`;
    slide.append(image, caption);
    viewer.append(slide);
  }
});
