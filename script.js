(function () {
  "use strict";

  /* -------------------------------------------------
     CONFIG — edit these two lines to change the date
  ------------------------------------------------- */
  var BIRTHDAY_MONTH = 11; // November (1-12)
  var BIRTHDAY_DAY = 30;

  /* -------------------------------------------------
     Countdown
  ------------------------------------------------- */
  function getNextBirthday() {
    var now = new Date();
    var year = now.getFullYear();
    // Month is 0-indexed in JS Date, so subtract 1
    var target = new Date(year, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY, 0, 0, 0, 0);

    if (target.getTime() <= now.getTime()) {
      target = new Date(year + 1, BIRTHDAY_MONTH - 1, BIRTHDAY_DAY, 0, 0, 0, 0);
    }
    return target;
  }

  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minutesEl = document.getElementById("cd-minutes");
  var secondsEl = document.getElementById("cd-seconds");
  var teaser = document.getElementById("teaser");

  var target = getNextBirthday();
  var celebrated = false;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    var now = new Date().getTime();
    var diff = target.getTime() - now;

    if (diff <= 0) {
      if (!celebrated) {
        celebrated = true;
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        if (teaser) {
          teaser.querySelector(".teaser__line1").textContent = "It's here — happy birthday, my love! \u2726";
          teaser.querySelector(".teaser__line2").textContent = "I hope today is as wonderful as you are. \u2665";
        }
        // roll the countdown over to next year automatically
        target = getNextBirthday();
        celebrated = false;
      }
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((diff / (1000 * 60)) % 60);
    var seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);

  /* -------------------------------------------------
     Modal helpers
  ------------------------------------------------- */
  var lastFocused = null;

  function openModal(modal) {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function onKeydown(e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay").forEach(function (m) {
        if (!m.hidden) closeModal(m);
      });
    }
  }

  document.querySelectorAll(".modal-overlay").forEach(function (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal(overlay);
    });
    overlay.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(overlay);
      });
    });
  });

  /* -------------------------------------------------
     Message button
  ------------------------------------------------- */
  var btnMessage = document.getElementById("btn-message");
  var modalMessage = document.getElementById("modal-message");
  if (btnMessage && modalMessage) {
    btnMessage.addEventListener("click", function () {
      openModal(modalMessage);
    });
  }

  /* -------------------------------------------------
     Photo button
  ------------------------------------------------- */
  var btnPhoto = document.getElementById("btn-photo");
  var modalPhoto = document.getElementById("modal-photo");
  if (btnPhoto && modalPhoto) {
    btnPhoto.addEventListener("click", function () {
      openModal(modalPhoto);
    });
  }

  /* -------------------------------------------------
     Song button — play / pause, no autoplay
  ------------------------------------------------- */
  var btnSong = document.getElementById("btn-song");
  var songIcon = document.getElementById("song-icon");
  var songLabel = document.getElementById("song-label");
  var audio = document.getElementById("our-song");

  function setPlayingUI(isPlaying) {
    btnSong.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    songIcon.textContent = isPlaying ? "⏸" : "🎵";
    songLabel.textContent = isPlaying ? "Pause Song" : "Our Song";
  }

  if (btnSong && audio) {
    btnSong.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().catch(function () {
          // If playback fails (e.g. missing file), reset UI quietly.
          setPlayingUI(false);
        });
        setPlayingUI(true);
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    audio.addEventListener("ended", function () {
      setPlayingUI(false);
    });
  }
})();
