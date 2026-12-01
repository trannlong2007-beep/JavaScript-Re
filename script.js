const DEFAULT_TEXT = "Hover over an image below to display here.";

// Hover-in: show the hovered thumbnail in the preview
function upDate(previewPic) {
  console.log("upDate event fired (hover in / focus)");
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  const preview = document.getElementById("image");
  preview.innerHTML = previewPic.alt;
  preview.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Hover-out: reset the preview
function unDo() {
  console.log("unDo event fired (hover out / blur)");

  const preview = document.getElementById("image");
  preview.style.backgroundImage = "url('')";
  preview.innerHTML = DEFAULT_TEXT;
}

// Keyboard accessibility: make thumbnails focusable and reuse the same handlers
function addTabFocus() {
  console.log("page loaded: adding tabindex + focus handlers");
  const thumbs = document.querySelectorAll(".thumbnails img");
  thumbs.forEach(function (img) {
    img.setAttribute("tabindex", "0");
    img.onfocus = function () { upDate(img); };
    img.onblur = unDo;
  });
}

window.onload = addTabFocus;
