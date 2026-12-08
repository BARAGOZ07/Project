// Горизонтальное перелистывание карточек направлений.
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("destinationTrack");
  document.getElementById("slidePrev").addEventListener("click", function () {
    track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
  });
  document.getElementById("slideNext").addEventListener("click", function () {
    track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
  });
});
