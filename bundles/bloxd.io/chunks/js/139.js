/*! For license information please see 49qi7v.139.92d1b47c.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8711: (KK, wK, iK) => {
    var pK;
    ! function() {
      var aK = function() {
        this.init()
      };
      aK.prototype = {
        init: function() {
          var KK = this || AK;
          return KK._counter = 1e3, KK._html5AudioPool = [], KK.html5PoolSize = 10, KK._codecs = {}, KK._howls = [], KK._muted = !1, KK._volume = 1, KK._canPlayEvent = "canplaythrough", KK._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, KK.masterGain = null, KK.noAudio = !1, KK.usingWebAudio = !0, KK.autoSuspend = !0, KK.ctx = null, KK.autoUnlock = !0, KK._setup(), KK
        },
        volume: function(KK) {
          var wK = this || AK;
          if (KK = parseFloat(KK), wK.ctx || sK(), "undefined" !== typeof KK && KK >= 0 && KK <= 1) {
            if (wK._volume = KK, wK._muted) return wK;
            wK.usingWebAudio && wK.masterGain.gain.setValueAtTime(KK, AK.ctx.currentTime);
            for (var iK = 0; iK < wK._howls.length; iK++)
              if (!wK._howls[iK]._webAudio)
                for (var pK = wK._howls[iK]._getSoundIds(), aK = 0; aK < pK.length; aK++) {
                  var XK = wK._howls[iK]._soundById(pK[aK]);
                  XK && XK._node && (XK._node.volume = XK._volume * KK)
                }
            return wK
          }
          return wK._volume
        },
        mute: function(KK) {
          var wK = this || AK;
          wK.ctx || sK(), wK._muted = KK, wK.usingWebAudio && wK.masterGain.gain.setValueAtTime(KK ? 0 : wK._volume, AK.ctx.currentTime);
          for (var iK = 0; iK < wK._howls.length; iK++)
            if (!wK._howls[iK]._webAudio)
              for (var pK = wK._howls[iK]._getSoundIds(), aK = 0; aK < pK.length; aK++) {
                var XK = wK._howls[iK]._soundById(pK[aK]);
                XK && XK._node && (XK._node.muted = !!KK || XK._muted)
              }
          return wK
        },
        stop: function() {
          for (var KK = this || AK, wK = 0; wK < KK._howls.length; wK++) KK._howls[wK].stop();
          return KK
        },
        unload: function() {
          for (var KK = this || AK, wK = KK._howls.length - 1; wK >= 0; wK--) KK._howls[wK].unload();
          return KK.usingWebAudio && KK.ctx && "undefined" !== typeof KK.ctx.close && (KK.ctx.close(), KK.ctx = null, sK()), KK
        },
        codecs: function(KK) {
          return (this || AK)._codecs[KK.replace(/^x-/, "")]
        },
        _setup: function() {
          var KK = this || AK;
          if (KK.state = KK.ctx && KK.ctx.state || "suspended", KK._autoSuspend(), !KK.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (KK._canPlayEvent = "canplay")
            } catch (wK) {
              KK.noAudio = !0
            } else KK.noAudio = !0;
          try {
            (new Audio).muted && (KK.noAudio = !0)
          } catch (wK) {}
          return KK.noAudio || KK._setupCodecs(), KK
        },
        _setupCodecs: function() {
          var KK = this || AK,
            wK = null;
          try {
            wK = "undefined" !== typeof Audio ? new Audio : null
          } catch (WK) {
            return KK
          }
          if (!wK || "function" !== typeof wK.canPlayType) return KK;
          var iK = wK.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            pK = KK._navigator ? KK._navigator.userAgent : "",
            aK = pK.match(/OPR\/([0-6].)/g),
            XK = aK && parseInt(aK[0].split("/")[1], 10) < 33,
            VK = -1 !== pK.indexOf("Safari") && -1 === pK.indexOf("Chrome"),
            rK = pK.match(/Version\/(.*?) /),
            QK = VK && rK && parseInt(rK[1], 10) < 15;
          return KK._codecs = {
            mp3: !(XK || !iK && !wK.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!iK,
            opus: !!wK.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!wK.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!wK.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(wK.canPlayType('audio/wav; codecs="1"') || wK.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!wK.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!wK.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(wK.canPlayType("audio/x-m4a;") || wK.canPlayType("audio/m4a;") || wK.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(wK.canPlayType("audio/x-m4b;") || wK.canPlayType("audio/m4b;") || wK.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(wK.canPlayType("audio/x-mp4;") || wK.canPlayType("audio/mp4;") || wK.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(QK || !wK.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(QK || !wK.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!wK.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(wK.canPlayType("audio/x-flac;") || wK.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, KK
        },
        _unlockAudio: function() {
          var KK = this || AK;
          if (!KK._audioUnlocked && KK.ctx) {
            KK._audioUnlocked = !1, KK.autoUnlock = !1, KK._mobileUnloaded || 44100 === KK.ctx.sampleRate || (KK._mobileUnloaded = !0, KK.unload()), KK._scratchBuffer = KK.ctx.createBuffer(1, 1, 22050);
            var wK = function(iK) {
              for (; KK._html5AudioPool.length < KK.html5PoolSize;) try {
                var pK = new Audio;
                pK._unlocked = !0, KK._releaseHtml5Audio(pK)
              } catch (iK) {
                KK.noAudio = !0;
                break
              }
              for (var aK = 0; aK < KK._howls.length; aK++)
                if (!KK._howls[aK]._webAudio)
                  for (var AK = KK._howls[aK]._getSoundIds(), XK = 0; XK < AK.length; XK++) {
                    var VK = KK._howls[aK]._soundById(AK[XK]);
                    VK && VK._node && !VK._node._unlocked && (VK._node._unlocked = !0, VK._node.load())
                  }
              KK._autoResume();
              var rK = KK.ctx.createBufferSource();
              rK.buffer = KK._scratchBuffer, rK.connect(KK.ctx.destination), "undefined" === typeof rK.start ? rK.noteOn(0) : rK.start(0), "function" === typeof KK.ctx.resume && KK.ctx.resume(), rK.onended = function() {
                rK.disconnect(0), KK._audioUnlocked = !0, document.removeEventListener("touchstart", wK, !0), document.removeEventListener("touchend", wK, !0), document.removeEventListener("click", wK, !0), document.removeEventListener("keydown", wK, !0);
                for (var iK = 0; iK < KK._howls.length; iK++) KK._howls[iK]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", wK, !0), document.addEventListener("touchend", wK, !0), document.addEventListener("click", wK, !0), document.addEventListener("keydown", wK, !0), KK
          }
        },
        _obtainHtml5Audio: function() {
          var KK = this || AK;
          if (KK._html5AudioPool.length) return KK._html5AudioPool.pop();
          var wK = (new Audio).play();
          return wK && "undefined" !== typeof Promise && (wK instanceof Promise || "function" === typeof wK.then) && wK.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(KK) {
          var wK = this || AK;
          return KK._unlocked && wK._html5AudioPool.push(KK), wK
        },
        _autoSuspend: function() {
          var KK = this;
          if (KK.autoSuspend && KK.ctx && "undefined" !== typeof KK.ctx.suspend && AK.usingWebAudio) {
            for (var wK = 0; wK < KK._howls.length; wK++)
              if (KK._howls[wK]._webAudio)
                for (var iK = 0; iK < KK._howls[wK]._sounds.length; iK++)
                  if (!KK._howls[wK]._sounds[iK]._paused) return KK;
            return KK._suspendTimer && clearTimeout(KK._suspendTimer), KK._suspendTimer = setTimeout((function() {
              if (KK.autoSuspend) {
                KK._suspendTimer = null, KK.state = "suspending";
                var wK = function() {
                  KK.state = "suspended", KK._resumeAfterSuspend && (delete KK._resumeAfterSuspend, KK._autoResume())
                };
                KK.ctx.suspend().then(wK, wK)
              }
            }), 3e4), KK
          }
        },
        _autoResume: function() {
          var KK = this;
          if (KK.ctx && "undefined" !== typeof KK.ctx.resume && AK.usingWebAudio) return "running" === KK.state && "interrupted" !== KK.ctx.state && KK._suspendTimer ? (clearTimeout(KK._suspendTimer), KK._suspendTimer = null) : "suspended" === KK.state || "running" === KK.state && "interrupted" === KK.ctx.state ? (KK.ctx.resume().then((function() {
            KK.state = "running";
            for (var wK = 0; wK < KK._howls.length; wK++) KK._howls[wK]._emit("resume")
          })), KK._suspendTimer && (clearTimeout(KK._suspendTimer), KK._suspendTimer = null)) : "suspending" === KK.state && (KK._resumeAfterSuspend = !0), KK
        }
      };
      var AK = new aK,
        XK = function(KK) {
          KK.src && 0 !== KK.src.length ? this.init(KK) : console.error("An array of source files must be passed with any new Howl.")
        };
      XK.prototype = {
        init: function(KK) {
          var wK = this;
          return AK.ctx || sK(), wK._autoplay = KK.autoplay || !1, wK._format = "string" !== typeof KK.format ? KK.format : [KK.format], wK._html5 = KK.html5 || !1, wK._muted = KK.mute || !1, wK._loop = KK.loop || !1, wK._pool = KK.pool || 5, wK._preload = "boolean" !== typeof KK.preload && "metadata" !== KK.preload || KK.preload, wK._rate = KK.rate || 1, wK._sprite = KK.sprite || {}, wK._src = "string" !== typeof KK.src ? KK.src : [KK.src], wK._volume = void 0 !== KK.volume ? KK.volume : 1, wK._xhr = {
            method: KK.xhr && KK.xhr.method ? KK.xhr.method : "GET",
            headers: KK.xhr && KK.xhr.headers ? KK.xhr.headers : null,
            withCredentials: !(!KK.xhr || !KK.xhr.withCredentials) && KK.xhr.withCredentials
          }, wK._duration = 0, wK._state = "unloaded", wK._sounds = [], wK._endTimers = {}, wK._queue = [], wK._playLock = !1, wK._onend = KK.onend ? [{
            fn: KK.onend
          }] : [], wK._onfade = KK.onfade ? [{
            fn: KK.onfade
          }] : [], wK._onload = KK.onload ? [{
            fn: KK.onload
          }] : [], wK._onloaderror = KK.onloaderror ? [{
            fn: KK.onloaderror
          }] : [], wK._onplayerror = KK.onplayerror ? [{
            fn: KK.onplayerror
          }] : [], wK._onpause = KK.onpause ? [{
            fn: KK.onpause
          }] : [], wK._onplay = KK.onplay ? [{
            fn: KK.onplay
          }] : [], wK._onstop = KK.onstop ? [{
            fn: KK.onstop
          }] : [], wK._onmute = KK.onmute ? [{
            fn: KK.onmute
          }] : [], wK._onvolume = KK.onvolume ? [{
            fn: KK.onvolume
          }] : [], wK._onrate = KK.onrate ? [{
            fn: KK.onrate
          }] : [], wK._onseek = KK.onseek ? [{
            fn: KK.onseek
          }] : [], wK._onunlock = KK.onunlock ? [{
            fn: KK.onunlock
          }] : [], wK._onresume = [], wK._webAudio = AK.usingWebAudio && !wK._html5, "undefined" !== typeof AK.ctx && AK.ctx && AK.autoUnlock && AK._unlockAudio(), AK._howls.push(wK), wK._autoplay && wK._queue.push({
            event: "play",
            action: function() {
              wK.play()
            }
          }), wK._preload && "none" !== wK._preload && wK.load(), wK
        },
        load: function() {
          var KK = this,
            wK = null;
          if (AK.noAudio) KK._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof KK._src && (KK._src = [KK._src]);
            for (var iK = 0; iK < KK._src.length; iK++) {
              var pK, aK;
              if (KK._format && KK._format[iK]) pK = KK._format[iK];
              else {
                if ("string" !== typeof(aK = KK._src[iK])) {
                  KK._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(pK = /^data:audio\/([^;,]+);/i.exec(aK)) || (pK = /\.([^.]+)$/.exec(aK.split("?", 1)[0])), pK && (pK = pK[1].toLowerCase())
              }
              if (pK || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), pK && AK.codecs(pK)) {
                wK = KK._src[iK];
                break
              }
            }
            if (wK) return KK._src = wK, KK._state = "loading", "https:" === window.location.protocol && "http:" === wK.slice(0, 5) && (KK._html5 = !0, KK._webAudio = !1), new VK(KK), KK._webAudio && QK(KK), KK;
            KK._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(KK, wK) {
          var iK = this,
            pK = null;
          if ("number" === typeof KK) pK = KK, KK = null;
          else {
            if ("string" === typeof KK && "loaded" === iK._state && !iK._sprite[KK]) return null;
            if ("undefined" === typeof KK && (KK = "__default", !iK._playLock)) {
              for (var aK = 0, XK = 0; XK < iK._sounds.length; XK++) iK._sounds[XK]._paused && !iK._sounds[XK]._ended && (aK++, pK = iK._sounds[XK]._id);
              1 === aK ? KK = null : pK = null
            }
          }
          var VK = pK ? iK._soundById(pK) : iK._inactiveSound();
          if (!VK) return null;
          if (pK && !KK && (KK = VK._sprite || "__default"), "loaded" !== iK._state) {
            VK._sprite = KK, VK._ended = !1;
            var rK = VK._id;
            return iK._queue.push({
              event: "play",
              action: function() {
                iK.play(rK)
              }
            }), rK
          }
          if (pK && !VK._paused) return wK || iK._loadQueue("play"), VK._id;
          iK._webAudio && AK._autoResume();
          var QK = Math.max(0, VK._seek > 0 ? VK._seek : iK._sprite[KK][0] / 1e3),
            WK = Math.max(0, (iK._sprite[KK][0] + iK._sprite[KK][1]) / 1e3 - QK),
            UK = 1e3 * WK / Math.abs(VK._rate),
            vK = iK._sprite[KK][0] / 1e3,
            sK = (iK._sprite[KK][0] + iK._sprite[KK][1]) / 1e3;
          VK._sprite = KK, VK._ended = !1;
          var jK = function() {
            VK._paused = !1, VK._seek = QK, VK._start = vK, VK._stop = sK, VK._loop = !(!VK._loop && !iK._sprite[KK][2])
          };
          if (!(QK >= sK)) {
            var tK = VK._node;
            if (iK._webAudio) {
              var RK = function() {
                iK._playLock = !1, jK(), iK._refreshBuffer(VK);
                var KK = VK._muted || iK._muted ? 0 : VK._volume;
                tK.gain.setValueAtTime(KK, AK.ctx.currentTime), VK._playStart = AK.ctx.currentTime, "undefined" === typeof tK.bufferSource.start ? VK._loop ? tK.bufferSource.noteGrainOn(0, QK, 86400) : tK.bufferSource.noteGrainOn(0, QK, WK) : VK._loop ? tK.bufferSource.start(0, QK, 86400) : tK.bufferSource.start(0, QK, WK), UK !== 1 / 0 && (iK._endTimers[VK._id] = setTimeout(iK._ended.bind(iK, VK), UK)), wK || setTimeout((function() {
                  iK._emit("play", VK._id), iK._loadQueue()
                }), 0)
              };
              "running" === AK.state && "interrupted" !== AK.ctx.state ? RK() : (iK._playLock = !0, iK.once("resume", RK), iK._clearTimer(VK._id))
            } else {
              var cK = function() {
                tK.currentTime = QK, tK.muted = VK._muted || iK._muted || AK._muted || tK.muted, tK.volume = VK._volume * AK.volume(), tK.playbackRate = VK._rate;
                try {
                  var pK = tK.play();
                  if (pK && "undefined" !== typeof Promise && (pK instanceof Promise || "function" === typeof pK.then) ? (iK._playLock = !0, jK(), pK.then((function() {
                      iK._playLock = !1, tK._unlocked = !0, wK ? iK._loadQueue() : iK._emit("play", VK._id)
                    })).catch((function() {
                      iK._playLock = !1, iK._emit("playerror", VK._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), VK._ended = !0, VK._paused = !0
                    }))) : wK || (iK._playLock = !1, jK(), iK._emit("play", VK._id)), tK.playbackRate = VK._rate, tK.paused) return void iK._emit("playerror", VK._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== KK || VK._loop ? iK._endTimers[VK._id] = setTimeout(iK._ended.bind(iK, VK), UK) : (iK._endTimers[VK._id] = function() {
                    iK._ended(VK), tK.removeEventListener("ended", iK._endTimers[VK._id], !1)
                  }, tK.addEventListener("ended", iK._endTimers[VK._id], !1))
                } catch (aK) {
                  iK._emit("playerror", VK._id, aK)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === tK.src && (tK.src = iK._src, tK.load());
              var PK = window && window.ejecta || !tK.readyState && AK._navigator.isCocoonJS;
              if (tK.readyState >= 3 || PK) cK();
              else {
                iK._playLock = !0, iK._state = "loading";
                var uK = function() {
                  iK._state = "loaded", cK(), tK.removeEventListener(AK._canPlayEvent, uK, !1)
                };
                tK.addEventListener(AK._canPlayEvent, uK, !1), iK._clearTimer(VK._id)
              }
            }
            return VK._id
          }
          iK._ended(VK)
        },
        pause: function(KK) {
          var wK = this;
          if ("loaded" !== wK._state || wK._playLock) return wK._queue.push({
            event: "pause",
            action: function() {
              wK.pause(KK)
            }
          }), wK;
          for (var iK = wK._getSoundIds(KK), pK = 0; pK < iK.length; pK++) {
            wK._clearTimer(iK[pK]);
            var aK = wK._soundById(iK[pK]);
            if (aK && !aK._paused && (aK._seek = wK.seek(iK[pK]), aK._rateSeek = 0, aK._paused = !0, wK._stopFade(iK[pK]), aK._node))
              if (wK._webAudio) {
                if (!aK._node.bufferSource) continue;
                "undefined" === typeof aK._node.bufferSource.stop ? aK._node.bufferSource.noteOff(0) : aK._node.bufferSource.stop(0), wK._cleanBuffer(aK._node)
              } else isNaN(aK._node.duration) && aK._node.duration !== 1 / 0 || aK._node.pause();
            arguments[1] || wK._emit("pause", aK ? aK._id : null)
          }
          return wK
        },
        stop: function(KK, wK) {
          var iK = this;
          if ("loaded" !== iK._state || iK._playLock) return iK._queue.push({
            event: "stop",
            action: function() {
              iK.stop(KK)
            }
          }), iK;
          for (var pK = iK._getSoundIds(KK), aK = 0; aK < pK.length; aK++) {
            iK._clearTimer(pK[aK]);
            var AK = iK._soundById(pK[aK]);
            AK && (AK._seek = AK._start || 0, AK._rateSeek = 0, AK._paused = !0, AK._ended = !0, iK._stopFade(pK[aK]), AK._node && (iK._webAudio ? AK._node.bufferSource && ("undefined" === typeof AK._node.bufferSource.stop ? AK._node.bufferSource.noteOff(0) : AK._node.bufferSource.stop(0), iK._cleanBuffer(AK._node)) : isNaN(AK._node.duration) && AK._node.duration !== 1 / 0 || (AK._node.currentTime = AK._start || 0, AK._node.pause(), AK._node.duration === 1 / 0 && iK._clearSound(AK._node))), wK || iK._emit("stop", AK._id))
          }
          return iK
        },
        mute: function(KK, wK) {
          var iK = this;
          if ("loaded" !== iK._state || iK._playLock) return iK._queue.push({
            event: "mute",
            action: function() {
              iK.mute(KK, wK)
            }
          }), iK;
          if ("undefined" === typeof wK) {
            if ("boolean" !== typeof KK) return iK._muted;
            iK._muted = KK
          }
          for (var pK = iK._getSoundIds(wK), aK = 0; aK < pK.length; aK++) {
            var XK = iK._soundById(pK[aK]);
            XK && (XK._muted = KK, XK._interval && iK._stopFade(XK._id), iK._webAudio && XK._node ? XK._node.gain.setValueAtTime(KK ? 0 : XK._volume, AK.ctx.currentTime) : XK._node && (XK._node.muted = !!AK._muted || KK), iK._emit("mute", XK._id))
          }
          return iK
        },
        volume: function() {
          var KK, wK, iK, pK = this,
            aK = arguments;
          if (0 === aK.length) return pK._volume;
          if (1 === aK.length || 2 === aK.length && "undefined" === typeof aK[1] ? pK._getSoundIds().indexOf(aK[0]) >= 0 ? wK = parseInt(aK[0], 10) : KK = parseFloat(aK[0]) : aK.length >= 2 && (KK = parseFloat(aK[0]), wK = parseInt(aK[1], 10)), !("undefined" !== typeof KK && KK >= 0 && KK <= 1)) return (iK = wK ? pK._soundById(wK) : pK._sounds[0]) ? iK._volume : 0;
          if ("loaded" !== pK._state || pK._playLock) return pK._queue.push({
            event: "volume",
            action: function() {
              pK.volume.apply(pK, aK)
            }
          }), pK;
          "undefined" === typeof wK && (pK._volume = KK), wK = pK._getSoundIds(wK);
          for (var XK = 0; XK < wK.length; XK++)(iK = pK._soundById(wK[XK])) && (iK._volume = KK, aK[2] || pK._stopFade(wK[XK]), pK._webAudio && iK._node && !iK._muted ? iK._node.gain.setValueAtTime(KK, AK.ctx.currentTime) : iK._node && !iK._muted && (iK._node.volume = KK * AK.volume()), pK._emit("volume", iK._id));
          return pK
        },
        fade: function(KK, wK, iK, pK) {
          var aK = this;
          if ("loaded" !== aK._state || aK._playLock) return aK._queue.push({
            event: "fade",
            action: function() {
              aK.fade(KK, wK, iK, pK)
            }
          }), aK;
          KK = Math.min(Math.max(0, parseFloat(KK)), 1), wK = Math.min(Math.max(0, parseFloat(wK)), 1), iK = parseFloat(iK), aK.volume(KK, pK);
          for (var XK = aK._getSoundIds(pK), VK = 0; VK < XK.length; VK++) {
            var rK = aK._soundById(XK[VK]);
            if (rK) {
              if (pK || aK._stopFade(XK[VK]), aK._webAudio && !rK._muted) {
                var QK = AK.ctx.currentTime,
                  WK = QK + iK / 1e3;
                rK._volume = KK, rK._node.gain.setValueAtTime(KK, QK), rK._node.gain.linearRampToValueAtTime(wK, WK)
              }
              aK._startFadeInterval(rK, KK, wK, iK, XK[VK], "undefined" === typeof pK)
            }
          }
          return aK
        },
        _startFadeInterval: function(KK, wK, iK, pK, aK, AK) {
          var XK = this,
            VK = wK,
            rK = iK - wK,
            QK = Math.abs(rK / .01),
            WK = Math.max(4, QK > 0 ? pK / QK : pK),
            UK = Date.now();
          KK._fadeTo = iK, KK._interval = setInterval((function() {
            var aK = (Date.now() - UK) / pK;
            UK = Date.now(), VK += rK * aK, VK = Math.round(100 * VK) / 100, VK = rK < 0 ? Math.max(iK, VK) : Math.min(iK, VK), XK._webAudio ? KK._volume = VK : XK.volume(VK, KK._id, !0), AK && (XK._volume = VK), (iK < wK && VK <= iK || iK > wK && VK >= iK) && (clearInterval(KK._interval), KK._interval = null, KK._fadeTo = null, XK.volume(iK, KK._id), XK._emit("fade", KK._id))
          }), WK)
        },
        _stopFade: function(KK) {
          var wK = this,
            iK = wK._soundById(KK);
          return iK && iK._interval && (wK._webAudio && iK._node.gain.cancelScheduledValues(AK.ctx.currentTime), clearInterval(iK._interval), iK._interval = null, wK.volume(iK._fadeTo, KK), iK._fadeTo = null, wK._emit("fade", KK)), wK
        },
        loop: function() {
          var KK, wK, iK, pK = this,
            aK = arguments;
          if (0 === aK.length) return pK._loop;
          if (1 === aK.length) {
            if ("boolean" !== typeof aK[0]) return !!(iK = pK._soundById(parseInt(aK[0], 10))) && iK._loop;
            KK = aK[0], pK._loop = KK
          } else 2 === aK.length && (KK = aK[0], wK = parseInt(aK[1], 10));
          for (var AK = pK._getSoundIds(wK), XK = 0; XK < AK.length; XK++)(iK = pK._soundById(AK[XK])) && (iK._loop = KK, pK._webAudio && iK._node && iK._node.bufferSource && (iK._node.bufferSource.loop = KK, KK && (iK._node.bufferSource.loopStart = iK._start || 0, iK._node.bufferSource.loopEnd = iK._stop, pK.playing(AK[XK]) && (pK.pause(AK[XK], !0), pK.play(AK[XK], !0)))));
          return pK
        },
        rate: function() {
          var KK, wK, iK, pK = this,
            aK = arguments;
          if (0 === aK.length) wK = pK._sounds[0]._id;
          else if (1 === aK.length) {
            pK._getSoundIds().indexOf(aK[0]) >= 0 ? wK = parseInt(aK[0], 10) : KK = parseFloat(aK[0])
          } else 2 === aK.length && (KK = parseFloat(aK[0]), wK = parseInt(aK[1], 10));
          if ("number" !== typeof KK) return (iK = pK._soundById(wK)) ? iK._rate : pK._rate;
          if ("loaded" !== pK._state || pK._playLock) return pK._queue.push({
            event: "rate",
            action: function() {
              pK.rate.apply(pK, aK)
            }
          }), pK;
          "undefined" === typeof wK && (pK._rate = KK), wK = pK._getSoundIds(wK);
          for (var XK = 0; XK < wK.length; XK++)
            if (iK = pK._soundById(wK[XK])) {
              pK.playing(wK[XK]) && (iK._rateSeek = pK.seek(wK[XK]), iK._playStart = pK._webAudio ? AK.ctx.currentTime : iK._playStart), iK._rate = KK, pK._webAudio && iK._node && iK._node.bufferSource ? iK._node.bufferSource.playbackRate.setValueAtTime(KK, AK.ctx.currentTime) : iK._node && (iK._node.playbackRate = KK);
              var VK = pK.seek(wK[XK]),
                rK = 1e3 * ((pK._sprite[iK._sprite][0] + pK._sprite[iK._sprite][1]) / 1e3 - VK) / Math.abs(iK._rate);
              !pK._endTimers[wK[XK]] && iK._paused || (pK._clearTimer(wK[XK]), pK._endTimers[wK[XK]] = setTimeout(pK._ended.bind(pK, iK), rK)), pK._emit("rate", iK._id)
            } return pK
        },
        seek: function() {
          var KK, wK, iK = this,
            pK = arguments;
          if (0 === pK.length) iK._sounds.length && (wK = iK._sounds[0]._id);
          else if (1 === pK.length) {
            iK._getSoundIds().indexOf(pK[0]) >= 0 ? wK = parseInt(pK[0], 10) : iK._sounds.length && (wK = iK._sounds[0]._id, KK = parseFloat(pK[0]))
          } else 2 === pK.length && (KK = parseFloat(pK[0]), wK = parseInt(pK[1], 10));
          if ("undefined" === typeof wK) return 0;
          if ("number" === typeof KK && ("loaded" !== iK._state || iK._playLock)) return iK._queue.push({
            event: "seek",
            action: function() {
              iK.seek.apply(iK, pK)
            }
          }), iK;
          var aK = iK._soundById(wK);
          if (aK) {
            if (!("number" === typeof KK && KK >= 0)) {
              if (iK._webAudio) {
                var XK = iK.playing(wK) ? AK.ctx.currentTime - aK._playStart : 0,
                  VK = aK._rateSeek ? aK._rateSeek - aK._seek : 0;
                return aK._seek + (VK + XK * Math.abs(aK._rate))
              }
              return aK._node.currentTime
            }
            var rK = iK.playing(wK);
            rK && iK.pause(wK, !0), aK._seek = KK, aK._ended = !1, iK._clearTimer(wK), iK._webAudio || !aK._node || isNaN(aK._node.duration) || (aK._node.currentTime = KK);
            var QK = function() {
              rK && iK.play(wK, !0), iK._emit("seek", wK)
            };
            if (rK && !iK._webAudio) {
              var WK = function() {
                iK._playLock ? setTimeout(WK, 0) : QK()
              };
              setTimeout(WK, 0)
            } else QK()
          }
          return iK
        },
        playing: function(KK) {
          var wK = this;
          if ("number" === typeof KK) {
            var iK = wK._soundById(KK);
            return !!iK && !iK._paused
          }
          for (var pK = 0; pK < wK._sounds.length; pK++)
            if (!wK._sounds[pK]._paused) return !0;
          return !1
        },
        duration: function(KK) {
          var wK = this,
            iK = wK._duration,
            pK = wK._soundById(KK);
          return pK && (iK = wK._sprite[pK._sprite][1] / 1e3), iK
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var KK = this, wK = KK._sounds, iK = 0; iK < wK.length; iK++) wK[iK]._paused || KK.stop(wK[iK]._id), KK._webAudio || (KK._clearSound(wK[iK]._node), wK[iK]._node.removeEventListener("error", wK[iK]._errorFn, !1), wK[iK]._node.removeEventListener(AK._canPlayEvent, wK[iK]._loadFn, !1), wK[iK]._node.removeEventListener("ended", wK[iK]._endFn, !1), AK._releaseHtml5Audio(wK[iK]._node)), delete wK[iK]._node, KK._clearTimer(wK[iK]._id);
          var pK = AK._howls.indexOf(KK);
          pK >= 0 && AK._howls.splice(pK, 1);
          var aK = !0;
          for (iK = 0; iK < AK._howls.length; iK++)
            if (AK._howls[iK]._src === KK._src || KK._src.indexOf(AK._howls[iK]._src) >= 0) {
              aK = !1;
              break
            } return rK && aK && delete rK[KK._src], AK.noAudio = !1, KK._state = "unloaded", KK._sounds = [], KK = null, null
        },
        on: function(KK, wK, iK, pK) {
          var aK = this["_on" + KK];
          return "function" === typeof wK && aK.push(pK ? {
            id: iK,
            fn: wK,
            once: pK
          } : {
            id: iK,
            fn: wK
          }), this
        },
        off: function(KK, wK, iK) {
          var pK = this,
            aK = pK["_on" + KK],
            AK = 0;
          if ("number" === typeof wK && (iK = wK, wK = null), wK || iK)
            for (AK = 0; AK < aK.length; AK++) {
              var XK = iK === aK[AK].id;
              if (wK === aK[AK].fn && XK || !wK && XK) {
                aK.splice(AK, 1);
                break
              }
            } else if (KK) pK["_on" + KK] = [];
            else {
              var VK = Object.keys(pK);
              for (AK = 0; AK < VK.length; AK++) 0 === VK[AK].indexOf("_on") && Array.isArray(pK[VK[AK]]) && (pK[VK[AK]] = [])
            } return pK
        },
        once: function(KK, wK, iK) {
          return this.on(KK, wK, iK, 1), this
        },
        _emit: function(KK, wK, iK) {
          for (var pK = this, aK = pK["_on" + KK], AK = aK.length - 1; AK >= 0; AK--) aK[AK].id && aK[AK].id !== wK && "load" !== KK || (setTimeout(function(KK) {
            KK.call(this, wK, iK)
          }.bind(pK, aK[AK].fn), 0), aK[AK].once && pK.off(KK, aK[AK].fn, aK[AK].id));
          return pK._loadQueue(KK), pK
        },
        _loadQueue: function(KK) {
          var wK = this;
          if (wK._queue.length > 0) {
            var iK = wK._queue[0];
            iK.event === KK && (wK._queue.shift(), wK._loadQueue()), KK || iK.action()
          }
          return wK
        },
        _ended: function(KK) {
          var wK = this,
            iK = KK._sprite;
          if (!wK._webAudio && KK._node && !KK._node.paused && !KK._node.ended && KK._node.currentTime < KK._stop) return setTimeout(wK._ended.bind(wK, KK), 100), wK;
          var pK = !(!KK._loop && !wK._sprite[iK][2]);
          if (wK._emit("end", KK._id), !wK._webAudio && pK && wK.stop(KK._id, !0).play(KK._id), wK._webAudio && pK) {
            wK._emit("play", KK._id), KK._seek = KK._start || 0, KK._rateSeek = 0, KK._playStart = AK.ctx.currentTime;
            var aK = 1e3 * (KK._stop - KK._start) / Math.abs(KK._rate);
            wK._endTimers[KK._id] = setTimeout(wK._ended.bind(wK, KK), aK)
          }
          return wK._webAudio && !pK && (KK._paused = !0, KK._ended = !0, KK._seek = KK._start || 0, KK._rateSeek = 0, wK._clearTimer(KK._id), wK._cleanBuffer(KK._node), AK._autoSuspend()), wK._webAudio || pK || wK.stop(KK._id, !0), wK
        },
        _clearTimer: function(KK) {
          var wK = this;
          if (wK._endTimers[KK]) {
            if ("function" !== typeof wK._endTimers[KK]) clearTimeout(wK._endTimers[KK]);
            else {
              var iK = wK._soundById(KK);
              iK && iK._node && iK._node.removeEventListener("ended", wK._endTimers[KK], !1)
            }
            delete wK._endTimers[KK]
          }
          return wK
        },
        _soundById: function(KK) {
          for (var wK = this, iK = 0; iK < wK._sounds.length; iK++)
            if (KK === wK._sounds[iK]._id) return wK._sounds[iK];
          return null
        },
        _inactiveSound: function() {
          var KK = this;
          KK._drain();
          for (var wK = 0; wK < KK._sounds.length; wK++)
            if (KK._sounds[wK]._ended) return KK._sounds[wK].reset();
          return new VK(KK)
        },
        _drain: function() {
          var KK = this,
            wK = KK._pool,
            iK = 0,
            pK = 0;
          if (!(KK._sounds.length < wK)) {
            for (pK = 0; pK < KK._sounds.length; pK++) KK._sounds[pK]._ended && iK++;
            for (pK = KK._sounds.length - 1; pK >= 0; pK--) {
              if (iK <= wK) return;
              KK._sounds[pK]._ended && (KK._webAudio && KK._sounds[pK]._node && KK._sounds[pK]._node.disconnect(0), KK._sounds.splice(pK, 1), iK--)
            }
          }
        },
        _getSoundIds: function(KK) {
          if ("undefined" === typeof KK) {
            for (var wK = [], iK = 0; iK < this._sounds.length; iK++) wK.push(this._sounds[iK]._id);
            return wK
          }
          return [KK]
        },
        _refreshBuffer: function(KK) {
          return KK._node.bufferSource = AK.ctx.createBufferSource(), KK._node.bufferSource.buffer = rK[this._src], KK._panner ? KK._node.bufferSource.connect(KK._panner) : KK._node.bufferSource.connect(KK._node), KK._node.bufferSource.loop = KK._loop, KK._loop && (KK._node.bufferSource.loopStart = KK._start || 0, KK._node.bufferSource.loopEnd = KK._stop || 0), KK._node.bufferSource.playbackRate.setValueAtTime(KK._rate, AK.ctx.currentTime), this
        },
        _cleanBuffer: function(KK) {
          var wK = AK._navigator && AK._navigator.vendor.indexOf("Apple") >= 0;
          if (AK._scratchBuffer && KK.bufferSource && (KK.bufferSource.onended = null, KK.bufferSource.disconnect(0), wK)) try {
            KK.bufferSource.buffer = AK._scratchBuffer
          } catch (iK) {}
          return KK.bufferSource = null, this
        },
        _clearSound: function(KK) {
          /MSIE |Trident\//.test(AK._navigator && AK._navigator.userAgent) || (KK.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var VK = function(KK) {
        this._parent = KK, this.init()
      };
      VK.prototype = {
        init: function() {
          var KK = this,
            wK = KK._parent;
          return KK._muted = wK._muted, KK._loop = wK._loop, KK._volume = wK._volume, KK._rate = wK._rate, KK._seek = 0, KK._paused = !0, KK._ended = !0, KK._sprite = "__default", KK._id = ++AK._counter, wK._sounds.push(KK), KK.create(), KK
        },
        create: function() {
          var KK = this,
            wK = KK._parent,
            iK = AK._muted || KK._muted || KK._parent._muted ? 0 : KK._volume;
          return wK._webAudio ? (KK._node = "undefined" === typeof AK.ctx.createGain ? AK.ctx.createGainNode() : AK.ctx.createGain(), KK._node.gain.setValueAtTime(iK, AK.ctx.currentTime), KK._node.paused = !0, KK._node.connect(AK.masterGain)) : AK.noAudio || (KK._node = AK._obtainHtml5Audio(), KK._errorFn = KK._errorListener.bind(KK), KK._node.addEventListener("error", KK._errorFn, !1), KK._loadFn = KK._loadListener.bind(KK), KK._node.addEventListener(AK._canPlayEvent, KK._loadFn, !1), KK._endFn = KK._endListener.bind(KK), KK._node.addEventListener("ended", KK._endFn, !1), KK._node.src = wK._src, KK._node.preload = !0 === wK._preload ? "auto" : wK._preload, KK._node.volume = iK * AK.volume(), KK._node.load()), KK
        },
        reset: function() {
          var KK = this,
            wK = KK._parent;
          return KK._muted = wK._muted, KK._loop = wK._loop, KK._volume = wK._volume, KK._rate = wK._rate, KK._seek = 0, KK._rateSeek = 0, KK._paused = !0, KK._ended = !0, KK._sprite = "__default", KK._id = ++AK._counter, KK
        },
        _errorListener: function() {
          var KK = this;
          KK._parent._emit("loaderror", KK._id, KK._node.error ? KK._node.error.code : 0), KK._node.removeEventListener("error", KK._errorFn, !1)
        },
        _loadListener: function() {
          var KK = this,
            wK = KK._parent;
          wK._duration = Math.ceil(10 * KK._node.duration) / 10, 0 === Object.keys(wK._sprite).length && (wK._sprite = {
            __default: [0, 1e3 * wK._duration]
          }), "loaded" !== wK._state && (wK._state = "loaded", wK._emit("load"), wK._loadQueue()), KK._node.removeEventListener(AK._canPlayEvent, KK._loadFn, !1)
        },
        _endListener: function() {
          var KK = this,
            wK = KK._parent;
          wK._duration === 1 / 0 && (wK._duration = Math.ceil(10 * KK._node.duration) / 10, wK._sprite.__default[1] === 1 / 0 && (wK._sprite.__default[1] = 1e3 * wK._duration), wK._ended(KK)), KK._node.removeEventListener("ended", KK._endFn, !1)
        }
      };
      var rK = {},
        QK = function(KK) {
          var wK = KK._src;
          if (rK[wK]) return KK._duration = rK[wK].duration, void vK(KK);
          if (/^data:[^;]+;base64,/.test(wK)) {
            for (var iK = atob(wK.split(",")[1]), pK = new Uint8Array(iK.length), aK = 0; aK < iK.length; ++aK) pK[aK] = iK.charCodeAt(aK);
            UK(pK.buffer, KK)
          } else {
            var AK = new XMLHttpRequest;
            AK.open(KK._xhr.method, wK, !0), AK.withCredentials = KK._xhr.withCredentials, AK.responseType = "arraybuffer", KK._xhr.headers && Object.keys(KK._xhr.headers).forEach((function(wK) {
              AK.setRequestHeader(wK, KK._xhr.headers[wK])
            })), AK.onload = function() {
              var wK = (AK.status + "")[0];
              "0" === wK || "2" === wK || "3" === wK ? UK(AK.response, KK) : KK._emit("loaderror", null, "Failed loading audio file with status: " + AK.status + ".")
            }, AK.onerror = function() {
              KK._webAudio && (KK._html5 = !0, KK._webAudio = !1, KK._sounds = [], delete rK[wK], KK.load())
            }, WK(AK)
          }
        },
        WK = function(KK) {
          try {
            KK.send()
          } catch (wK) {
            KK.onerror()
          }
        },
        UK = function(KK, wK) {
          var iK = function() {
              wK._emit("loaderror", null, "Decoding audio data failed.")
            },
            pK = function(KK) {
              KK && wK._sounds.length > 0 ? (rK[wK._src] = KK, vK(wK, KK)) : iK()
            };
          "undefined" !== typeof Promise && 1 === AK.ctx.decodeAudioData.length ? AK.ctx.decodeAudioData(KK).then(pK).catch(iK) : AK.ctx.decodeAudioData(KK, pK, iK)
        },
        vK = function(KK, wK) {
          wK && !KK._duration && (KK._duration = wK.duration), 0 === Object.keys(KK._sprite).length && (KK._sprite = {
            __default: [0, 1e3 * KK._duration]
          }), "loaded" !== KK._state && (KK._state = "loaded", KK._emit("load"), KK._loadQueue())
        },
        sK = function() {
          if (AK.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? AK.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? AK.ctx = new webkitAudioContext : AK.usingWebAudio = !1
            } catch (aK) {
              AK.usingWebAudio = !1
            }
            AK.ctx || (AK.usingWebAudio = !1);
            var KK = /iP(hone|od|ad)/.test(AK._navigator && AK._navigator.platform),
              wK = AK._navigator && AK._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              iK = wK ? parseInt(wK[1], 10) : null;
            if (KK && iK && iK < 9) {
              var pK = /safari/.test(AK._navigator && AK._navigator.userAgent.toLowerCase());
              AK._navigator && !pK && (AK.usingWebAudio = !1)
            }
            AK.usingWebAudio && (AK.masterGain = "undefined" === typeof AK.ctx.createGain ? AK.ctx.createGainNode() : AK.ctx.createGain(), AK.masterGain.gain.setValueAtTime(AK._muted ? 0 : AK._volume, AK.ctx.currentTime), AK.masterGain.connect(AK.ctx.destination)), AK._setup()
          }
        };
      void 0 === (pK = function() {
        return {
          Howler: AK,
          Howl: XK
        }
      }.apply(wK, [])) || (KK.exports = pK), wK.Howler = AK, wK.Howl = XK, "undefined" !== typeof iK.g ? (iK.g.HowlerGlobal = aK, iK.g.Howler = AK, iK.g.Howl = XK, iK.g.Sound = VK) : "undefined" !== typeof window && (window.HowlerGlobal = aK, window.Howler = AK, window.Howl = XK, window.Sound = VK)
    }(),
    function() {
      var KK;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(KK) {
        var wK = this;
        if (!wK.ctx || !wK.ctx.listener) return wK;
        for (var iK = wK._howls.length - 1; iK >= 0; iK--) wK._howls[iK].stereo(KK);
        return wK
      }, HowlerGlobal.prototype.pos = function(KK, wK, iK) {
        var pK = this;
        return pK.ctx && pK.ctx.listener ? (wK = "number" !== typeof wK ? pK._pos[1] : wK, iK = "number" !== typeof iK ? pK._pos[2] : iK, "number" !== typeof KK ? pK._pos : (pK._pos = [KK, wK, iK], "undefined" !== typeof pK.ctx.listener.positionX ? (pK.ctx.listener.positionX.setTargetAtTime(pK._pos[0], Howler.ctx.currentTime, .1), pK.ctx.listener.positionY.setTargetAtTime(pK._pos[1], Howler.ctx.currentTime, .1), pK.ctx.listener.positionZ.setTargetAtTime(pK._pos[2], Howler.ctx.currentTime, .1)) : pK.ctx.listener.setPosition(pK._pos[0], pK._pos[1], pK._pos[2]), pK)) : pK
      }, HowlerGlobal.prototype.orientation = function(KK, wK, iK, pK, aK, AK) {
        var XK = this;
        if (!XK.ctx || !XK.ctx.listener) return XK;
        var VK = XK._orientation;
        return wK = "number" !== typeof wK ? VK[1] : wK, iK = "number" !== typeof iK ? VK[2] : iK, pK = "number" !== typeof pK ? VK[3] : pK, aK = "number" !== typeof aK ? VK[4] : aK, AK = "number" !== typeof AK ? VK[5] : AK, "number" !== typeof KK ? VK : (XK._orientation = [KK, wK, iK, pK, aK, AK], "undefined" !== typeof XK.ctx.listener.forwardX ? (XK.ctx.listener.forwardX.setTargetAtTime(KK, Howler.ctx.currentTime, .1), XK.ctx.listener.forwardY.setTargetAtTime(wK, Howler.ctx.currentTime, .1), XK.ctx.listener.forwardZ.setTargetAtTime(iK, Howler.ctx.currentTime, .1), XK.ctx.listener.upX.setTargetAtTime(pK, Howler.ctx.currentTime, .1), XK.ctx.listener.upY.setTargetAtTime(aK, Howler.ctx.currentTime, .1), XK.ctx.listener.upZ.setTargetAtTime(AK, Howler.ctx.currentTime, .1)) : XK.ctx.listener.setOrientation(KK, wK, iK, pK, aK, AK), XK)
      }, Howl.prototype.init = (KK = Howl.prototype.init, function(wK) {
        var iK = this;
        return iK._orientation = wK.orientation || [1, 0, 0], iK._stereo = wK.stereo || null, iK._pos = wK.pos || null, iK._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof wK.coneInnerAngle ? wK.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof wK.coneOuterAngle ? wK.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof wK.coneOuterGain ? wK.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof wK.distanceModel ? wK.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof wK.maxDistance ? wK.maxDistance : 1e4,
          panningModel: "undefined" !== typeof wK.panningModel ? wK.panningModel : "HRTF",
          refDistance: "undefined" !== typeof wK.refDistance ? wK.refDistance : 1,
          rolloffFactor: "undefined" !== typeof wK.rolloffFactor ? wK.rolloffFactor : 1
        }, iK._onstereo = wK.onstereo ? [{
          fn: wK.onstereo
        }] : [], iK._onpos = wK.onpos ? [{
          fn: wK.onpos
        }] : [], iK._onorientation = wK.onorientation ? [{
          fn: wK.onorientation
        }] : [], KK.call(this, wK)
      }), Howl.prototype.stereo = function(KK, iK) {
        var pK = this;
        if (!pK._webAudio) return pK;
        if ("loaded" !== pK._state) return pK._queue.push({
          event: "stereo",
          action: function() {
            pK.stereo(KK, iK)
          }
        }), pK;
        var aK = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof iK) {
          if ("number" !== typeof KK) return pK._stereo;
          pK._stereo = KK, pK._pos = [KK, 0, 0]
        }
        for (var AK = pK._getSoundIds(iK), XK = 0; XK < AK.length; XK++) {
          var VK = pK._soundById(AK[XK]);
          if (VK) {
            if ("number" !== typeof KK) return VK._stereo;
            VK._stereo = KK, VK._pos = [KK, 0, 0], VK._node && (VK._pannerAttr.panningModel = "equalpower", VK._panner && VK._panner.pan || wK(VK, aK), "spatial" === aK ? "undefined" !== typeof VK._panner.positionX ? (VK._panner.positionX.setValueAtTime(KK, Howler.ctx.currentTime), VK._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), VK._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : VK._panner.setPosition(KK, 0, 0) : VK._panner.pan.setValueAtTime(KK, Howler.ctx.currentTime)), pK._emit("stereo", VK._id)
          }
        }
        return pK
      }, Howl.prototype.pos = function(KK, iK, pK, aK) {
        var AK = this;
        if (!AK._webAudio) return AK;
        if ("loaded" !== AK._state) return AK._queue.push({
          event: "pos",
          action: function() {
            AK.pos(KK, iK, pK, aK)
          }
        }), AK;
        if (iK = "number" !== typeof iK ? 0 : iK, pK = "number" !== typeof pK ? -.5 : pK, "undefined" === typeof aK) {
          if ("number" !== typeof KK) return AK._pos;
          AK._pos = [KK, iK, pK]
        }
        for (var XK = AK._getSoundIds(aK), VK = 0; VK < XK.length; VK++) {
          var rK = AK._soundById(XK[VK]);
          if (rK) {
            if ("number" !== typeof KK) return rK._pos;
            rK._pos = [KK, iK, pK], rK._node && (rK._panner && !rK._panner.pan || wK(rK, "spatial"), "undefined" !== typeof rK._panner.positionX ? (rK._panner.positionX.setValueAtTime(KK, Howler.ctx.currentTime), rK._panner.positionY.setValueAtTime(iK, Howler.ctx.currentTime), rK._panner.positionZ.setValueAtTime(pK, Howler.ctx.currentTime)) : rK._panner.setPosition(KK, iK, pK)), AK._emit("pos", rK._id)
          }
        }
        return AK
      }, Howl.prototype.orientation = function(KK, iK, pK, aK) {
        var AK = this;
        if (!AK._webAudio) return AK;
        if ("loaded" !== AK._state) return AK._queue.push({
          event: "orientation",
          action: function() {
            AK.orientation(KK, iK, pK, aK)
          }
        }), AK;
        if (iK = "number" !== typeof iK ? AK._orientation[1] : iK, pK = "number" !== typeof pK ? AK._orientation[2] : pK, "undefined" === typeof aK) {
          if ("number" !== typeof KK) return AK._orientation;
          AK._orientation = [KK, iK, pK]
        }
        for (var XK = AK._getSoundIds(aK), VK = 0; VK < XK.length; VK++) {
          var rK = AK._soundById(XK[VK]);
          if (rK) {
            if ("number" !== typeof KK) return rK._orientation;
            rK._orientation = [KK, iK, pK], rK._node && (rK._panner || (rK._pos || (rK._pos = AK._pos || [0, 0, -.5]), wK(rK, "spatial")), "undefined" !== typeof rK._panner.orientationX ? (rK._panner.orientationX.setValueAtTime(KK, Howler.ctx.currentTime), rK._panner.orientationY.setValueAtTime(iK, Howler.ctx.currentTime), rK._panner.orientationZ.setValueAtTime(pK, Howler.ctx.currentTime)) : rK._panner.setOrientation(KK, iK, pK)), AK._emit("orientation", rK._id)
          }
        }
        return AK
      }, Howl.prototype.pannerAttr = function() {
        var KK, iK, pK, aK = this,
          AK = arguments;
        if (!aK._webAudio) return aK;
        if (0 === AK.length) return aK._pannerAttr;
        if (1 === AK.length) {
          if ("object" !== typeof AK[0]) return (pK = aK._soundById(parseInt(AK[0], 10))) ? pK._pannerAttr : aK._pannerAttr;
          KK = AK[0], "undefined" === typeof iK && (KK.pannerAttr || (KK.pannerAttr = {
            coneInnerAngle: KK.coneInnerAngle,
            coneOuterAngle: KK.coneOuterAngle,
            coneOuterGain: KK.coneOuterGain,
            distanceModel: KK.distanceModel,
            maxDistance: KK.maxDistance,
            refDistance: KK.refDistance,
            rolloffFactor: KK.rolloffFactor,
            panningModel: KK.panningModel
          }), aK._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof KK.pannerAttr.coneInnerAngle ? KK.pannerAttr.coneInnerAngle : aK._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof KK.pannerAttr.coneOuterAngle ? KK.pannerAttr.coneOuterAngle : aK._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof KK.pannerAttr.coneOuterGain ? KK.pannerAttr.coneOuterGain : aK._coneOuterGain,
            distanceModel: "undefined" !== typeof KK.pannerAttr.distanceModel ? KK.pannerAttr.distanceModel : aK._distanceModel,
            maxDistance: "undefined" !== typeof KK.pannerAttr.maxDistance ? KK.pannerAttr.maxDistance : aK._maxDistance,
            refDistance: "undefined" !== typeof KK.pannerAttr.refDistance ? KK.pannerAttr.refDistance : aK._refDistance,
            rolloffFactor: "undefined" !== typeof KK.pannerAttr.rolloffFactor ? KK.pannerAttr.rolloffFactor : aK._rolloffFactor,
            panningModel: "undefined" !== typeof KK.pannerAttr.panningModel ? KK.pannerAttr.panningModel : aK._panningModel
          })
        } else 2 === AK.length && (KK = AK[0], iK = parseInt(AK[1], 10));
        for (var XK = aK._getSoundIds(iK), VK = 0; VK < XK.length; VK++)
          if (pK = aK._soundById(XK[VK])) {
            var rK = pK._pannerAttr;
            rK = {
              coneInnerAngle: "undefined" !== typeof KK.coneInnerAngle ? KK.coneInnerAngle : rK.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof KK.coneOuterAngle ? KK.coneOuterAngle : rK.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof KK.coneOuterGain ? KK.coneOuterGain : rK.coneOuterGain,
              distanceModel: "undefined" !== typeof KK.distanceModel ? KK.distanceModel : rK.distanceModel,
              maxDistance: "undefined" !== typeof KK.maxDistance ? KK.maxDistance : rK.maxDistance,
              refDistance: "undefined" !== typeof KK.refDistance ? KK.refDistance : rK.refDistance,
              rolloffFactor: "undefined" !== typeof KK.rolloffFactor ? KK.rolloffFactor : rK.rolloffFactor,
              panningModel: "undefined" !== typeof KK.panningModel ? KK.panningModel : rK.panningModel
            };
            var QK = pK._panner;
            QK ? (QK.coneInnerAngle = rK.coneInnerAngle, QK.coneOuterAngle = rK.coneOuterAngle, QK.coneOuterGain = rK.coneOuterGain, QK.distanceModel = rK.distanceModel, QK.maxDistance = rK.maxDistance, QK.refDistance = rK.refDistance, QK.rolloffFactor = rK.rolloffFactor, QK.panningModel = rK.panningModel) : (pK._pos || (pK._pos = aK._pos || [0, 0, -.5]), wK(pK, "spatial"))
          } return aK
      }, Sound.prototype.init = function(KK) {
        return function() {
          var wK = this,
            iK = wK._parent;
          wK._orientation = iK._orientation, wK._stereo = iK._stereo, wK._pos = iK._pos, wK._pannerAttr = iK._pannerAttr, KK.call(this), wK._stereo ? iK.stereo(wK._stereo) : wK._pos && iK.pos(wK._pos[0], wK._pos[1], wK._pos[2], wK._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(KK) {
        return function() {
          var wK = this,
            iK = wK._parent;
          return wK._orientation = iK._orientation, wK._stereo = iK._stereo, wK._pos = iK._pos, wK._pannerAttr = iK._pannerAttr, wK._stereo ? iK.stereo(wK._stereo) : wK._pos ? iK.pos(wK._pos[0], wK._pos[1], wK._pos[2], wK._id) : wK._panner && (wK._panner.disconnect(0), wK._panner = void 0, iK._refreshBuffer(wK)), KK.call(this)
        }
      }(Sound.prototype.reset);
      var wK = function(KK, wK) {
        "spatial" === (wK = wK || "spatial") ? (KK._panner = Howler.ctx.createPanner(), KK._panner.coneInnerAngle = KK._pannerAttr.coneInnerAngle, KK._panner.coneOuterAngle = KK._pannerAttr.coneOuterAngle, KK._panner.coneOuterGain = KK._pannerAttr.coneOuterGain, KK._panner.distanceModel = KK._pannerAttr.distanceModel, KK._panner.maxDistance = KK._pannerAttr.maxDistance, KK._panner.refDistance = KK._pannerAttr.refDistance, KK._panner.rolloffFactor = KK._pannerAttr.rolloffFactor, KK._panner.panningModel = KK._pannerAttr.panningModel, "undefined" !== typeof KK._panner.positionX ? (KK._panner.positionX.setValueAtTime(KK._pos[0], Howler.ctx.currentTime), KK._panner.positionY.setValueAtTime(KK._pos[1], Howler.ctx.currentTime), KK._panner.positionZ.setValueAtTime(KK._pos[2], Howler.ctx.currentTime)) : KK._panner.setPosition(KK._pos[0], KK._pos[1], KK._pos[2]), "undefined" !== typeof KK._panner.orientationX ? (KK._panner.orientationX.setValueAtTime(KK._orientation[0], Howler.ctx.currentTime), KK._panner.orientationY.setValueAtTime(KK._orientation[1], Howler.ctx.currentTime), KK._panner.orientationZ.setValueAtTime(KK._orientation[2], Howler.ctx.currentTime)) : KK._panner.setOrientation(KK._orientation[0], KK._orientation[1], KK._orientation[2])) : (KK._panner = Howler.ctx.createStereoPanner(), KK._panner.pan.setValueAtTime(KK._stereo, Howler.ctx.currentTime)), KK._panner.connect(KK._node), KK._paused || KK._parent.pause(KK._id, !0).play(KK._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);