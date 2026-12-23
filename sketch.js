/* Video sketches: nothing is requested from YouTube until a poster is clicked.
   On click the poster is replaced by the official privacy-enhanced player.
   Without this script the poster stays a plain link to the video on YouTube. */
document.addEventListener("click", function (e) {
  var a = e.target.closest ? e.target.closest("a[data-yt]") : null;
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  var f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(a.getAttribute("data-yt")) + "?autoplay=1&rel=0";
  f.title = a.getAttribute("data-title") || "Video";
  f.loading = "lazy";
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  var box = document.createElement("div");
  box.className = "frame playing";
  box.appendChild(f);
  a.parentNode.replaceChild(box, a);
  f.focus();
});
