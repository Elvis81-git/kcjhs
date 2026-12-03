(function () {
  var config = window.VIDEO_CONFIG || { siteTitle: "選手形象影片", videos: [] };
  var pageType = document.body.getAttribute("data-page");

  function getVideoMeta(id) {
    var list = config.videos || [];
    for (var i = 0; i < list.length; i++) {
      if (Number(list[i].id) === Number(id)) {
        return list[i];
      }
    }
    var padded = String(id).padStart(2, "0");
    return { id: id, title: "影片 " + padded, note: "約 10 秒" };
  }

  if (pageType === "home") {
    var titleEl = document.getElementById("site-title");
    var subEl = document.getElementById("site-subtitle");
    if (titleEl && config.siteTitle) titleEl.textContent = config.siteTitle;
    if (subEl && config.siteSubtitle) subEl.textContent = config.siteSubtitle;

    var cards = document.querySelectorAll("[data-card-id]");
    cards.forEach(function (card) {
      var id = Number(card.getAttribute("data-card-id"));
      var meta = getVideoMeta(id);
      var cardTitle = card.querySelector(".video-card__title");
      var cardMeta = card.querySelector(".video-card__meta");
      if (cardTitle) cardTitle.textContent = meta.title;
      if (cardMeta) cardMeta.textContent = meta.note;

      // 桌機滑鼠移入時靜音預覽影片
      var preview = card.querySelector("video");
      if (preview) {
        card.addEventListener("mouseenter", function () {
          preview.currentTime = 0;
          var p = preview.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        });
        card.addEventListener("mouseleave", function () {
          preview.pause();
          preview.currentTime = 0;
        });
      }
    });
  }

  if (pageType === "video") {
    var currentId = Number(document.body.getAttribute("data-video-id"));
    var meta = getVideoMeta(currentId);

    document.title = meta.title + "｜" + (config.siteTitle || "選手形象影片");

    var heading = document.getElementById("video-title");
    var note = document.getElementById("video-note");
    if (heading) heading.textContent = meta.title;
    if (note) note.textContent = meta.note;

    var prevName = document.getElementById("prev-video-name");
    if (prevName && currentId > 1) {
      prevName.textContent = getVideoMeta(currentId - 1).title;
    }
    var nextName = document.getElementById("next-video-name");
    if (nextName && currentId < 10) {
      nextName.textContent = getVideoMeta(currentId + 1).title;
    }

    var video = document.getElementById("main-video");
    var replayBtn = document.getElementById("btn-replay");
    var loopBtn = document.getElementById("btn-loop");
    var speedBtns = document.querySelectorAll("[data-speed]");

    if (video) {
      // 讀取循環播放偏好（預設開啟，方便反覆觀看 10 秒影片）
      var savedLoop = true;
      try {
        var raw = localStorage.getItem("video_loop_pref");
        if (raw === "false") savedLoop = false;
      } catch (e) {}

      function applyLoop(enabled) {
        video.loop = enabled;
        if (loopBtn) {
          loopBtn.classList.toggle("is-active", enabled);
          loopBtn.setAttribute("aria-pressed", String(enabled));
          loopBtn.textContent = enabled ? "循環播放：開" : "循環播放：關";
        }
        try {
          localStorage.setItem("video_loop_pref", String(enabled));
        } catch (e) {}
      }

      applyLoop(savedLoop);

      if (loopBtn) {
        loopBtn.addEventListener("click", function () {
          applyLoop(!video.loop);
        });
      }

      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          video.currentTime = 0;
          video.play();
        });
      }

      speedBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var rate = Number(btn.getAttribute("data-speed")) || 1;
          video.playbackRate = rate;
          speedBtns.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
          });
        });
      });

      // 開啟分頁自動播放（優先有聲播放；若瀏覽器阻擋則自動靜音播放並顯示開啟聲音按鈕）
      function showUnmuteHint() {
        var stage = video.parentElement;
        if (!stage || document.getElementById("unmute-hint")) return;
        var hint = document.createElement("button");
        hint.type = "button";
        hint.id = "unmute-hint";
        hint.className = "unmute-hint";
        hint.textContent = "🔊 點擊開啟聲音";
        hint.addEventListener("click", function () {
          video.muted = false;
          if (video.volume === 0) video.volume = 1;
          var p = video.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
          hint.remove();
        });
        stage.appendChild(hint);
      }

      video.addEventListener("volumechange", function () {
        if (!video.muted && video.volume > 0) {
          var hint = document.getElementById("unmute-hint");
          if (hint) hint.remove();
        }
      });

      function tryAutoplay() {
        video.playsInline = true;
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            video.muted = true;
            var mutedPromise = video.play();
            if (mutedPromise && typeof mutedPromise.then === "function") {
              mutedPromise.then(function () {
                showUnmuteHint();
              }).catch(function () {});
            } else {
              showUnmuteHint();
            }
          });
        }
      }

      tryAutoplay();
    }
  }
})();
