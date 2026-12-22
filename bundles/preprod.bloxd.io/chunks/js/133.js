/*! For license information please see n07lhx.133.f38525b7.chunk.js.LICENSE.txt */
export const id = 133;
export const ids = [133];
export const modules = {
  7852: (kk, mk, Gk) => {
    var Qk;
    ! function() {
      var hk = function() {
        this.init()
      };
      hk.prototype = {
        init: function() {
          var kk = this || ck;
          return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, kk.masterGain = null, kk.noAudio = !1, kk.usingWebAudio = !0, kk.autoSuspend = !0, kk.ctx = null, kk.autoUnlock = !0, kk._setup(), kk
        },
        volume: function(kk) {
          var mk = this || ck;
          if (kk = parseFloat(kk), mk.ctx || nk(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
            if (mk._volume = kk, mk._muted) return mk;
            mk.usingWebAudio && mk.masterGain.gain.setValueAtTime(kk, ck.ctx.currentTime);
            for (var Gk = 0; Gk < mk._howls.length; Gk++)
              if (!mk._howls[Gk]._webAudio)
                for (var Qk = mk._howls[Gk]._getSoundIds(), hk = 0; hk < Qk.length; hk++) {
                  var xk = mk._howls[Gk]._soundById(Qk[hk]);
                  xk && xk._node && (xk._node.volume = xk._volume * kk)
                }
            return mk
          }
          return mk._volume
        },
        mute: function(kk) {
          var mk = this || ck;
          mk.ctx || nk(), mk._muted = kk, mk.usingWebAudio && mk.masterGain.gain.setValueAtTime(kk ? 0 : mk._volume, ck.ctx.currentTime);
          for (var Gk = 0; Gk < mk._howls.length; Gk++)
            if (!mk._howls[Gk]._webAudio)
              for (var Qk = mk._howls[Gk]._getSoundIds(), hk = 0; hk < Qk.length; hk++) {
                var xk = mk._howls[Gk]._soundById(Qk[hk]);
                xk && xk._node && (xk._node.muted = !!kk || xk._muted)
              }
          return mk
        },
        stop: function() {
          for (var kk = this || ck, mk = 0; mk < kk._howls.length; mk++) kk._howls[mk].stop();
          return kk
        },
        unload: function() {
          for (var kk = this || ck, mk = kk._howls.length - 1; mk >= 0; mk--) kk._howls[mk].unload();
          return kk.usingWebAudio && kk.ctx && "undefined" !== typeof kk.ctx.close && (kk.ctx.close(), kk.ctx = null, nk()), kk
        },
        codecs: function(kk) {
          return (this || ck)._codecs[kk.replace(/^x-/, "")]
        },
        _setup: function() {
          var kk = this || ck;
          if (kk.state = kk.ctx && kk.ctx.state || "suspended", kk._autoSuspend(), !kk.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (kk._canPlayEvent = "canplay")
            } catch (mk) {
              kk.noAudio = !0
            } else kk.noAudio = !0;
          try {
            (new Audio).muted && (kk.noAudio = !0)
          } catch (mk) {}
          return kk.noAudio || kk._setupCodecs(), kk
        },
        _setupCodecs: function() {
          var kk = this || ck,
            mk = null;
          try {
            mk = "undefined" !== typeof Audio ? new Audio : null
          } catch (Zk) {
            return kk
          }
          if (!mk || "function" !== typeof mk.canPlayType) return kk;
          var Gk = mk.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            Qk = kk._navigator ? kk._navigator.userAgent : "",
            hk = Qk.match(/OPR\/([0-6].)/g),
            xk = hk && parseInt(hk[0].split("/")[1], 10) < 33,
            Hk = -1 !== Qk.indexOf("Safari") && -1 === Qk.indexOf("Chrome"),
            Jk = Qk.match(/Version\/(.*?) /),
            dk = Hk && Jk && parseInt(Jk[1], 10) < 15;
          return kk._codecs = {
            mp3: !(xk || !Gk && !mk.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Gk,
            opus: !!mk.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!mk.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!mk.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(mk.canPlayType('audio/wav; codecs="1"') || mk.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!mk.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!mk.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(mk.canPlayType("audio/x-m4a;") || mk.canPlayType("audio/m4a;") || mk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(mk.canPlayType("audio/x-m4b;") || mk.canPlayType("audio/m4b;") || mk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(mk.canPlayType("audio/x-mp4;") || mk.canPlayType("audio/mp4;") || mk.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(dk || !mk.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(dk || !mk.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!mk.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(mk.canPlayType("audio/x-flac;") || mk.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, kk
        },
        _unlockAudio: function() {
          var kk = this || ck;
          if (!kk._audioUnlocked && kk.ctx) {
            kk._audioUnlocked = !1, kk.autoUnlock = !1, kk._mobileUnloaded || 44100 === kk.ctx.sampleRate || (kk._mobileUnloaded = !0, kk.unload()), kk._scratchBuffer = kk.ctx.createBuffer(1, 1, 22050);
            var mk = function(Gk) {
              for (; kk._html5AudioPool.length < kk.html5PoolSize;) try {
                var Qk = new Audio;
                Qk._unlocked = !0, kk._releaseHtml5Audio(Qk)
              } catch (Gk) {
                kk.noAudio = !0;
                break
              }
              for (var hk = 0; hk < kk._howls.length; hk++)
                if (!kk._howls[hk]._webAudio)
                  for (var ck = kk._howls[hk]._getSoundIds(), xk = 0; xk < ck.length; xk++) {
                    var Hk = kk._howls[hk]._soundById(ck[xk]);
                    Hk && Hk._node && !Hk._node._unlocked && (Hk._node._unlocked = !0, Hk._node.load())
                  }
              kk._autoResume();
              var Jk = kk.ctx.createBufferSource();
              Jk.buffer = kk._scratchBuffer, Jk.connect(kk.ctx.destination), "undefined" === typeof Jk.start ? Jk.noteOn(0) : Jk.start(0), "function" === typeof kk.ctx.resume && kk.ctx.resume(), Jk.onended = function() {
                Jk.disconnect(0), kk._audioUnlocked = !0, document.removeEventListener("touchstart", mk, !0), document.removeEventListener("touchend", mk, !0), document.removeEventListener("click", mk, !0), document.removeEventListener("keydown", mk, !0);
                for (var Gk = 0; Gk < kk._howls.length; Gk++) kk._howls[Gk]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", mk, !0), document.addEventListener("touchend", mk, !0), document.addEventListener("click", mk, !0), document.addEventListener("keydown", mk, !0), kk
          }
        },
        _obtainHtml5Audio: function() {
          var kk = this || ck;
          if (kk._html5AudioPool.length) return kk._html5AudioPool.pop();
          var mk = (new Audio).play();
          return mk && "undefined" !== typeof Promise && (mk instanceof Promise || "function" === typeof mk.then) && mk.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(kk) {
          var mk = this || ck;
          return kk._unlocked && mk._html5AudioPool.push(kk), mk
        },
        _autoSuspend: function() {
          var kk = this;
          if (kk.autoSuspend && kk.ctx && "undefined" !== typeof kk.ctx.suspend && ck.usingWebAudio) {
            for (var mk = 0; mk < kk._howls.length; mk++)
              if (kk._howls[mk]._webAudio)
                for (var Gk = 0; Gk < kk._howls[mk]._sounds.length; Gk++)
                  if (!kk._howls[mk]._sounds[Gk].sj) return kk;
            return kk._suspendTimer && clearTimeout(kk._suspendTimer), kk._suspendTimer = setTimeout((function() {
              if (kk.autoSuspend) {
                kk._suspendTimer = null, kk.state = "suspending";
                var mk = function() {
                  kk.state = "suspended", kk._resumeAfterSuspend && (delete kk._resumeAfterSuspend, kk._autoResume())
                };
                kk.ctx.suspend().then(mk, mk)
              }
            }), 3e4), kk
          }
        },
        _autoResume: function() {
          var kk = this;
          if (kk.ctx && "undefined" !== typeof kk.ctx.resume && ck.usingWebAudio) return "running" === kk.state && "interrupted" !== kk.ctx.state && kk._suspendTimer ? (clearTimeout(kk._suspendTimer), kk._suspendTimer = null) : "suspended" === kk.state || "running" === kk.state && "interrupted" === kk.ctx.state ? (kk.ctx.resume().then((function() {
            kk.state = "running";
            for (var mk = 0; mk < kk._howls.length; mk++) kk._howls[mk]._emit("resume")
          })), kk._suspendTimer && (clearTimeout(kk._suspendTimer), kk._suspendTimer = null)) : "suspending" === kk.state && (kk._resumeAfterSuspend = !0), kk
        }
      };
      var ck = new hk,
        xk = function(kk) {
          kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
        };
      xk.prototype = {
        init: function(kk) {
          var mk = this;
          return ck.ctx || nk(), mk._autoplay = kk.autoplay || !1, mk._format = "string" !== typeof kk.format ? kk.format : [kk.format], mk._html5 = kk.html5 || !1, mk._muted = kk.mute || !1, mk._loop = kk.loop || !1, mk._pool = kk.pool || 5, mk._preload = "boolean" !== typeof kk.preload && "metadata" !== kk.preload || kk.preload, mk._rate = kk.rate || 1, mk._sprite = kk.sprite || {}, mk._src = "string" !== typeof kk.src ? kk.src : [kk.src], mk._volume = void 0 !== kk.volume ? kk.volume : 1, mk._xhr = {
            method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
            headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
            withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
          }, mk._duration = 0, mk._state = "unloaded", mk._sounds = [], mk._endTimers = {}, mk._queue = [], mk._playLock = !1, mk._onend = kk.onend ? [{
            wj: kk.onend
          }] : [], mk._onfade = kk.onfade ? [{
            wj: kk.onfade
          }] : [], mk._onload = kk.onload ? [{
            wj: kk.onload
          }] : [], mk._onloaderror = kk.onloaderror ? [{
            wj: kk.onloaderror
          }] : [], mk._onplayerror = kk.onplayerror ? [{
            wj: kk.onplayerror
          }] : [], mk._onpause = kk.onpause ? [{
            wj: kk.onpause
          }] : [], mk._onplay = kk.onplay ? [{
            wj: kk.onplay
          }] : [], mk._onstop = kk.onstop ? [{
            wj: kk.onstop
          }] : [], mk._onmute = kk.onmute ? [{
            wj: kk.onmute
          }] : [], mk._onvolume = kk.onvolume ? [{
            wj: kk.onvolume
          }] : [], mk._onrate = kk.onrate ? [{
            wj: kk.onrate
          }] : [], mk._onseek = kk.onseek ? [{
            wj: kk.onseek
          }] : [], mk._onunlock = kk.onunlock ? [{
            wj: kk.onunlock
          }] : [], mk._onresume = [], mk._webAudio = ck.usingWebAudio && !mk._html5, "undefined" !== typeof ck.ctx && ck.ctx && ck.autoUnlock && ck._unlockAudio(), ck._howls.push(mk), mk._autoplay && mk._queue.push({
            event: "play",
            action: function() {
              mk.play()
            }
          }), mk._preload && "none" !== mk._preload && mk.load(), mk
        },
        load: function() {
          var kk = this,
            mk = null;
          if (ck.noAudio) kk._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof kk._src && (kk._src = [kk._src]);
            for (var Gk = 0; Gk < kk._src.length; Gk++) {
              var Qk, hk;
              if (kk._format && kk._format[Gk]) Qk = kk._format[Gk];
              else {
                if ("string" !== typeof(hk = kk._src[Gk])) {
                  kk._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(Qk = /^data:audio\/([^;,]+);/i.exec(hk)) || (Qk = /\.([^.]+)$/.exec(hk.split("?", 1)[0])), Qk && (Qk = Qk[1].toLowerCase())
              }
              if (Qk || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), Qk && ck.codecs(Qk)) {
                mk = kk._src[Gk];
                break
              }
            }
            if (mk) return kk._src = mk, kk._state = "loading", "https:" === window.location.protocol && "http:" === mk.slice(0, 5) && (kk._html5 = !0, kk._webAudio = !1), new Hk(kk), kk._webAudio && dk(kk), kk;
            kk._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(kk, mk) {
          var Gk = this,
            Qk = null;
          if ("number" === typeof kk) Qk = kk, kk = null;
          else {
            if ("string" === typeof kk && "loaded" === Gk._state && !Gk._sprite[kk]) return null;
            if ("undefined" === typeof kk && (kk = "__default", !Gk._playLock)) {
              for (var hk = 0, xk = 0; xk < Gk._sounds.length; xk++) Gk._sounds[xk].sj && !Gk._sounds[xk]._ended && (hk++, Qk = Gk._sounds[xk]._id);
              1 === hk ? kk = null : Qk = null
            }
          }
          var Hk = Qk ? Gk._soundById(Qk) : Gk._inactiveSound();
          if (!Hk) return null;
          if (Qk && !kk && (kk = Hk._sprite || "__default"), "loaded" !== Gk._state) {
            Hk._sprite = kk, Hk._ended = !1;
            var Jk = Hk._id;
            return Gk._queue.push({
              event: "play",
              action: function() {
                Gk.play(Jk)
              }
            }), Jk
          }
          if (Qk && !Hk.sj) return mk || Gk._loadQueue("play"), Hk._id;
          Gk._webAudio && ck._autoResume();
          var dk = Math.max(0, Hk._seek > 0 ? Hk._seek : Gk._sprite[kk][0] / 1e3),
            Zk = Math.max(0, (Gk._sprite[kk][0] + Gk._sprite[kk][1]) / 1e3 - dk),
            jk = 1e3 * Zk / Math.abs(Hk._rate),
            Mk = Gk._sprite[kk][0] / 1e3,
            nk = (Gk._sprite[kk][0] + Gk._sprite[kk][1]) / 1e3;
          Hk._sprite = kk, Hk._ended = !1;
          var ek = function() {
            Hk.sj = !1, Hk._seek = dk, Hk._start = Mk, Hk._stop = nk, Hk._loop = !(!Hk._loop && !Gk._sprite[kk][2])
          };
          if (!(dk >= nk)) {
            var Xk = Hk._node;
            if (Gk._webAudio) {
              var Uk = function() {
                Gk._playLock = !1, ek(), Gk._refreshBuffer(Hk);
                var kk = Hk._muted || Gk._muted ? 0 : Hk._volume;
                Xk.gain.setValueAtTime(kk, ck.ctx.currentTime), Hk._playStart = ck.ctx.currentTime, "undefined" === typeof Xk.bufferSource.start ? Hk._loop ? Xk.bufferSource.noteGrainOn(0, dk, 86400) : Xk.bufferSource.noteGrainOn(0, dk, Zk) : Hk._loop ? Xk.bufferSource.start(0, dk, 86400) : Xk.bufferSource.start(0, dk, Zk), jk !== 1 / 0 && (Gk._endTimers[Hk._id] = setTimeout(Gk._ended.bind(Gk, Hk), jk)), mk || setTimeout((function() {
                  Gk._emit("play", Hk._id), Gk._loadQueue()
                }), 0)
              };
              "running" === ck.state && "interrupted" !== ck.ctx.state ? Uk() : (Gk._playLock = !0, Gk.once("resume", Uk), Gk._clearTimer(Hk._id))
            } else {
              var gk = function() {
                Xk.currentTime = dk, Xk.muted = Hk._muted || Gk._muted || ck._muted || Xk.muted, Xk.volume = Hk._volume * ck.volume(), Xk.playbackRate = Hk._rate;
                try {
                  var Qk = Xk.play();
                  if (Qk && "undefined" !== typeof Promise && (Qk instanceof Promise || "function" === typeof Qk.then) ? (Gk._playLock = !0, ek(), Qk.then((function() {
                      Gk._playLock = !1, Xk._unlocked = !0, mk ? Gk._loadQueue() : Gk._emit("play", Hk._id)
                    })).catch((function() {
                      Gk._playLock = !1, Gk._emit("playerror", Hk._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Hk._ended = !0, Hk.sj = !0
                    }))) : mk || (Gk._playLock = !1, ek(), Gk._emit("play", Hk._id)), Xk.playbackRate = Hk._rate, Xk.paused) return void Gk._emit("playerror", Hk._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== kk || Hk._loop ? Gk._endTimers[Hk._id] = setTimeout(Gk._ended.bind(Gk, Hk), jk) : (Gk._endTimers[Hk._id] = function() {
                    Gk._ended(Hk), Xk.removeEventListener("ended", Gk._endTimers[Hk._id], !1)
                  }, Xk.addEventListener("ended", Gk._endTimers[Hk._id], !1))
                } catch (hk) {
                  Gk._emit("playerror", Hk._id, hk)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Xk.src && (Xk.src = Gk._src, Xk.load());
              var lk = window && window.ejecta || !Xk.readyState && ck._navigator.isCocoonJS;
              if (Xk.readyState >= 3 || lk) gk();
              else {
                Gk._playLock = !0, Gk._state = "loading";
                var pk = function() {
                  Gk._state = "loaded", gk(), Xk.removeEventListener(ck._canPlayEvent, pk, !1)
                };
                Xk.addEventListener(ck._canPlayEvent, pk, !1), Gk._clearTimer(Hk._id)
              }
            }
            return Hk._id
          }
          Gk._ended(Hk)
        },
        pause: function(kk) {
          var mk = this;
          if ("loaded" !== mk._state || mk._playLock) return mk._queue.push({
            event: "pause",
            action: function() {
              mk.pause(kk)
            }
          }), mk;
          for (var Gk = mk._getSoundIds(kk), Qk = 0; Qk < Gk.length; Qk++) {
            mk._clearTimer(Gk[Qk]);
            var hk = mk._soundById(Gk[Qk]);
            if (hk && !hk.sj && (hk._seek = mk.seek(Gk[Qk]), hk._rateSeek = 0, hk.sj = !0, mk._stopFade(Gk[Qk]), hk._node))
              if (mk._webAudio) {
                if (!hk._node.bufferSource) continue;
                "undefined" === typeof hk._node.bufferSource.stop ? hk._node.bufferSource.noteOff(0) : hk._node.bufferSource.stop(0), mk._cleanBuffer(hk._node)
              } else isNaN(hk._node.duration) && hk._node.duration !== 1 / 0 || hk._node.pause();
            arguments[1] || mk._emit("pause", hk ? hk._id : null)
          }
          return mk
        },
        stop: function(kk, mk) {
          var Gk = this;
          if ("loaded" !== Gk._state || Gk._playLock) return Gk._queue.push({
            event: "stop",
            action: function() {
              Gk.stop(kk)
            }
          }), Gk;
          for (var Qk = Gk._getSoundIds(kk), hk = 0; hk < Qk.length; hk++) {
            Gk._clearTimer(Qk[hk]);
            var ck = Gk._soundById(Qk[hk]);
            ck && (ck._seek = ck._start || 0, ck._rateSeek = 0, ck.sj = !0, ck._ended = !0, Gk._stopFade(Qk[hk]), ck._node && (Gk._webAudio ? ck._node.bufferSource && ("undefined" === typeof ck._node.bufferSource.stop ? ck._node.bufferSource.noteOff(0) : ck._node.bufferSource.stop(0), Gk._cleanBuffer(ck._node)) : isNaN(ck._node.duration) && ck._node.duration !== 1 / 0 || (ck._node.currentTime = ck._start || 0, ck._node.pause(), ck._node.duration === 1 / 0 && Gk._clearSound(ck._node))), mk || Gk._emit("stop", ck._id))
          }
          return Gk
        },
        mute: function(kk, mk) {
          var Gk = this;
          if ("loaded" !== Gk._state || Gk._playLock) return Gk._queue.push({
            event: "mute",
            action: function() {
              Gk.mute(kk, mk)
            }
          }), Gk;
          if ("undefined" === typeof mk) {
            if ("boolean" !== typeof kk) return Gk._muted;
            Gk._muted = kk
          }
          for (var Qk = Gk._getSoundIds(mk), hk = 0; hk < Qk.length; hk++) {
            var xk = Gk._soundById(Qk[hk]);
            xk && (xk._muted = kk, xk._interval && Gk._stopFade(xk._id), Gk._webAudio && xk._node ? xk._node.gain.setValueAtTime(kk ? 0 : xk._volume, ck.ctx.currentTime) : xk._node && (xk._node.muted = !!ck._muted || kk), Gk._emit("mute", xk._id))
          }
          return Gk
        },
        volume: function() {
          var kk, mk, Gk, Qk = this,
            hk = arguments;
          if (0 === hk.length) return Qk._volume;
          if (1 === hk.length || 2 === hk.length && "undefined" === typeof hk[1] ? Qk._getSoundIds().indexOf(hk[0]) >= 0 ? mk = parseInt(hk[0], 10) : kk = parseFloat(hk[0]) : hk.length >= 2 && (kk = parseFloat(hk[0]), mk = parseInt(hk[1], 10)), !("undefined" !== typeof kk && kk >= 0 && kk <= 1)) return (Gk = mk ? Qk._soundById(mk) : Qk._sounds[0]) ? Gk._volume : 0;
          if ("loaded" !== Qk._state || Qk._playLock) return Qk._queue.push({
            event: "volume",
            action: function() {
              Qk.volume.apply(Qk, hk)
            }
          }), Qk;
          "undefined" === typeof mk && (Qk._volume = kk), mk = Qk._getSoundIds(mk);
          for (var xk = 0; xk < mk.length; xk++)(Gk = Qk._soundById(mk[xk])) && (Gk._volume = kk, hk[2] || Qk._stopFade(mk[xk]), Qk._webAudio && Gk._node && !Gk._muted ? Gk._node.gain.setValueAtTime(kk, ck.ctx.currentTime) : Gk._node && !Gk._muted && (Gk._node.volume = kk * ck.volume()), Qk._emit("volume", Gk._id));
          return Qk
        },
        fade: function(kk, mk, Gk, Qk) {
          var hk = this;
          if ("loaded" !== hk._state || hk._playLock) return hk._queue.push({
            event: "fade",
            action: function() {
              hk.fade(kk, mk, Gk, Qk)
            }
          }), hk;
          kk = Math.min(Math.max(0, parseFloat(kk)), 1), mk = Math.min(Math.max(0, parseFloat(mk)), 1), Gk = parseFloat(Gk), hk.volume(kk, Qk);
          for (var xk = hk._getSoundIds(Qk), Hk = 0; Hk < xk.length; Hk++) {
            var Jk = hk._soundById(xk[Hk]);
            if (Jk) {
              if (Qk || hk._stopFade(xk[Hk]), hk._webAudio && !Jk._muted) {
                var dk = ck.ctx.currentTime,
                  Zk = dk + Gk / 1e3;
                Jk._volume = kk, Jk._node.gain.setValueAtTime(kk, dk), Jk._node.gain.linearRampToValueAtTime(mk, Zk)
              }
              hk._startFadeInterval(Jk, kk, mk, Gk, xk[Hk], "undefined" === typeof Qk)
            }
          }
          return hk
        },
        _startFadeInterval: function(kk, mk, Gk, Qk, hk, ck) {
          var xk = this,
            Hk = mk,
            Jk = Gk - mk,
            dk = Math.abs(Jk / .01),
            Zk = Math.max(4, dk > 0 ? Qk / dk : Qk),
            jk = Date.now();
          kk._fadeTo = Gk, kk._interval = setInterval((function() {
            var hk = (Date.now() - jk) / Qk;
            jk = Date.now(), Hk += Jk * hk, Hk = Math.round(100 * Hk) / 100, Hk = Jk < 0 ? Math.max(Gk, Hk) : Math.min(Gk, Hk), xk._webAudio ? kk._volume = Hk : xk.volume(Hk, kk._id, !0), ck && (xk._volume = Hk), (Gk < mk && Hk <= Gk || Gk > mk && Hk >= Gk) && (clearInterval(kk._interval), kk._interval = null, kk._fadeTo = null, xk.volume(Gk, kk._id), xk._emit("fade", kk._id))
          }), Zk)
        },
        _stopFade: function(kk) {
          var mk = this,
            Gk = mk._soundById(kk);
          return Gk && Gk._interval && (mk._webAudio && Gk._node.gain.cancelScheduledValues(ck.ctx.currentTime), clearInterval(Gk._interval), Gk._interval = null, mk.volume(Gk._fadeTo, kk), Gk._fadeTo = null, mk._emit("fade", kk)), mk
        },
        loop: function() {
          var kk, mk, Gk, Qk = this,
            hk = arguments;
          if (0 === hk.length) return Qk._loop;
          if (1 === hk.length) {
            if ("boolean" !== typeof hk[0]) return !!(Gk = Qk._soundById(parseInt(hk[0], 10))) && Gk._loop;
            kk = hk[0], Qk._loop = kk
          } else 2 === hk.length && (kk = hk[0], mk = parseInt(hk[1], 10));
          for (var ck = Qk._getSoundIds(mk), xk = 0; xk < ck.length; xk++)(Gk = Qk._soundById(ck[xk])) && (Gk._loop = kk, Qk._webAudio && Gk._node && Gk._node.bufferSource && (Gk._node.bufferSource.loop = kk, kk && (Gk._node.bufferSource.loopStart = Gk._start || 0, Gk._node.bufferSource.loopEnd = Gk._stop, Qk.playing(ck[xk]) && (Qk.pause(ck[xk], !0), Qk.play(ck[xk], !0)))));
          return Qk
        },
        rate: function() {
          var kk, mk, Gk, Qk = this,
            hk = arguments;
          if (0 === hk.length) mk = Qk._sounds[0]._id;
          else if (1 === hk.length) {
            Qk._getSoundIds().indexOf(hk[0]) >= 0 ? mk = parseInt(hk[0], 10) : kk = parseFloat(hk[0])
          } else 2 === hk.length && (kk = parseFloat(hk[0]), mk = parseInt(hk[1], 10));
          if ("number" !== typeof kk) return (Gk = Qk._soundById(mk)) ? Gk._rate : Qk._rate;
          if ("loaded" !== Qk._state || Qk._playLock) return Qk._queue.push({
            event: "rate",
            action: function() {
              Qk.rate.apply(Qk, hk)
            }
          }), Qk;
          "undefined" === typeof mk && (Qk._rate = kk), mk = Qk._getSoundIds(mk);
          for (var xk = 0; xk < mk.length; xk++)
            if (Gk = Qk._soundById(mk[xk])) {
              Qk.playing(mk[xk]) && (Gk._rateSeek = Qk.seek(mk[xk]), Gk._playStart = Qk._webAudio ? ck.ctx.currentTime : Gk._playStart), Gk._rate = kk, Qk._webAudio && Gk._node && Gk._node.bufferSource ? Gk._node.bufferSource.playbackRate.setValueAtTime(kk, ck.ctx.currentTime) : Gk._node && (Gk._node.playbackRate = kk);
              var Hk = Qk.seek(mk[xk]),
                Jk = 1e3 * ((Qk._sprite[Gk._sprite][0] + Qk._sprite[Gk._sprite][1]) / 1e3 - Hk) / Math.abs(Gk._rate);
              !Qk._endTimers[mk[xk]] && Gk.sj || (Qk._clearTimer(mk[xk]), Qk._endTimers[mk[xk]] = setTimeout(Qk._ended.bind(Qk, Gk), Jk)), Qk._emit("rate", Gk._id)
            } return Qk
        },
        seek: function() {
          var kk, mk, Gk = this,
            Qk = arguments;
          if (0 === Qk.length) Gk._sounds.length && (mk = Gk._sounds[0]._id);
          else if (1 === Qk.length) {
            Gk._getSoundIds().indexOf(Qk[0]) >= 0 ? mk = parseInt(Qk[0], 10) : Gk._sounds.length && (mk = Gk._sounds[0]._id, kk = parseFloat(Qk[0]))
          } else 2 === Qk.length && (kk = parseFloat(Qk[0]), mk = parseInt(Qk[1], 10));
          if ("undefined" === typeof mk) return 0;
          if ("number" === typeof kk && ("loaded" !== Gk._state || Gk._playLock)) return Gk._queue.push({
            event: "seek",
            action: function() {
              Gk.seek.apply(Gk, Qk)
            }
          }), Gk;
          var hk = Gk._soundById(mk);
          if (hk) {
            if (!("number" === typeof kk && kk >= 0)) {
              if (Gk._webAudio) {
                var xk = Gk.playing(mk) ? ck.ctx.currentTime - hk._playStart : 0,
                  Hk = hk._rateSeek ? hk._rateSeek - hk._seek : 0;
                return hk._seek + (Hk + xk * Math.abs(hk._rate))
              }
              return hk._node.currentTime
            }
            var Jk = Gk.playing(mk);
            Jk && Gk.pause(mk, !0), hk._seek = kk, hk._ended = !1, Gk._clearTimer(mk), Gk._webAudio || !hk._node || isNaN(hk._node.duration) || (hk._node.currentTime = kk);
            var dk = function() {
              Jk && Gk.play(mk, !0), Gk._emit("seek", mk)
            };
            if (Jk && !Gk._webAudio) {
              var Zk = function() {
                Gk._playLock ? setTimeout(Zk, 0) : dk()
              };
              setTimeout(Zk, 0)
            } else dk()
          }
          return Gk
        },
        playing: function(kk) {
          var mk = this;
          if ("number" === typeof kk) {
            var Gk = mk._soundById(kk);
            return !!Gk && !Gk.sj
          }
          for (var Qk = 0; Qk < mk._sounds.length; Qk++)
            if (!mk._sounds[Qk].sj) return !0;
          return !1
        },
        duration: function(kk) {
          var mk = this,
            Gk = mk._duration,
            Qk = mk._soundById(kk);
          return Qk && (Gk = mk._sprite[Qk._sprite][1] / 1e3), Gk
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var kk = this, mk = kk._sounds, Gk = 0; Gk < mk.length; Gk++) mk[Gk].sj || kk.stop(mk[Gk]._id), kk._webAudio || (kk._clearSound(mk[Gk]._node), mk[Gk]._node.removeEventListener("error", mk[Gk]._errorFn, !1), mk[Gk]._node.removeEventListener(ck._canPlayEvent, mk[Gk]._loadFn, !1), mk[Gk]._node.removeEventListener("ended", mk[Gk]._endFn, !1), ck._releaseHtml5Audio(mk[Gk]._node)), delete mk[Gk]._node, kk._clearTimer(mk[Gk]._id);
          var Qk = ck._howls.indexOf(kk);
          Qk >= 0 && ck._howls.splice(Qk, 1);
          var hk = !0;
          for (Gk = 0; Gk < ck._howls.length; Gk++)
            if (ck._howls[Gk]._src === kk._src || kk._src.indexOf(ck._howls[Gk]._src) >= 0) {
              hk = !1;
              break
            } return Jk && hk && delete Jk[kk._src], ck.noAudio = !1, kk._state = "unloaded", kk._sounds = [], kk = null, null
        },
        on: function(kk, mk, Gk, Qk) {
          var hk = this["_on" + kk];
          return "function" === typeof mk && hk.push(Qk ? {
            id: Gk,
            wj: mk,
            once: Qk
          } : {
            id: Gk,
            wj: mk
          }), this
        },
        off: function(kk, mk, Gk) {
          var Qk = this,
            hk = Qk["_on" + kk],
            ck = 0;
          if ("number" === typeof mk && (Gk = mk, mk = null), mk || Gk)
            for (ck = 0; ck < hk.length; ck++) {
              var xk = Gk === hk[ck].id;
              if (mk === hk[ck].wj && xk || !mk && xk) {
                hk.splice(ck, 1);
                break
              }
            } else if (kk) Qk["_on" + kk] = [];
            else {
              var Hk = Object.keys(Qk);
              for (ck = 0; ck < Hk.length; ck++) 0 === Hk[ck].indexOf("_on") && Array.isArray(Qk[Hk[ck]]) && (Qk[Hk[ck]] = [])
            } return Qk
        },
        once: function(kk, mk, Gk) {
          return this.on(kk, mk, Gk, 1), this
        },
        _emit: function(kk, mk, Gk) {
          for (var Qk = this, hk = Qk["_on" + kk], ck = hk.length - 1; ck >= 0; ck--) hk[ck].id && hk[ck].id !== mk && "load" !== kk || (setTimeout(function(kk) {
            kk.call(this, mk, Gk)
          }.bind(Qk, hk[ck].wj), 0), hk[ck].once && Qk.off(kk, hk[ck].wj, hk[ck].id));
          return Qk._loadQueue(kk), Qk
        },
        _loadQueue: function(kk) {
          var mk = this;
          if (mk._queue.length > 0) {
            var Gk = mk._queue[0];
            Gk.event === kk && (mk._queue.shift(), mk._loadQueue()), kk || Gk.action()
          }
          return mk
        },
        _ended: function(kk) {
          var mk = this,
            Gk = kk._sprite;
          if (!mk._webAudio && kk._node && !kk._node.paused && !kk._node.ended && kk._node.currentTime < kk._stop) return setTimeout(mk._ended.bind(mk, kk), 100), mk;
          var Qk = !(!kk._loop && !mk._sprite[Gk][2]);
          if (mk._emit("end", kk._id), !mk._webAudio && Qk && mk.stop(kk._id, !0).play(kk._id), mk._webAudio && Qk) {
            mk._emit("play", kk._id), kk._seek = kk._start || 0, kk._rateSeek = 0, kk._playStart = ck.ctx.currentTime;
            var hk = 1e3 * (kk._stop - kk._start) / Math.abs(kk._rate);
            mk._endTimers[kk._id] = setTimeout(mk._ended.bind(mk, kk), hk)
          }
          return mk._webAudio && !Qk && (kk.sj = !0, kk._ended = !0, kk._seek = kk._start || 0, kk._rateSeek = 0, mk._clearTimer(kk._id), mk._cleanBuffer(kk._node), ck._autoSuspend()), mk._webAudio || Qk || mk.stop(kk._id, !0), mk
        },
        _clearTimer: function(kk) {
          var mk = this;
          if (mk._endTimers[kk]) {
            if ("function" !== typeof mk._endTimers[kk]) clearTimeout(mk._endTimers[kk]);
            else {
              var Gk = mk._soundById(kk);
              Gk && Gk._node && Gk._node.removeEventListener("ended", mk._endTimers[kk], !1)
            }
            delete mk._endTimers[kk]
          }
          return mk
        },
        _soundById: function(kk) {
          for (var mk = this, Gk = 0; Gk < mk._sounds.length; Gk++)
            if (kk === mk._sounds[Gk]._id) return mk._sounds[Gk];
          return null
        },
        _inactiveSound: function() {
          var kk = this;
          kk._drain();
          for (var mk = 0; mk < kk._sounds.length; mk++)
            if (kk._sounds[mk]._ended) return kk._sounds[mk].reset();
          return new Hk(kk)
        },
        _drain: function() {
          var kk = this,
            mk = kk._pool,
            Gk = 0,
            Qk = 0;
          if (!(kk._sounds.length < mk)) {
            for (Qk = 0; Qk < kk._sounds.length; Qk++) kk._sounds[Qk]._ended && Gk++;
            for (Qk = kk._sounds.length - 1; Qk >= 0; Qk--) {
              if (Gk <= mk) return;
              kk._sounds[Qk]._ended && (kk._webAudio && kk._sounds[Qk]._node && kk._sounds[Qk]._node.disconnect(0), kk._sounds.splice(Qk, 1), Gk--)
            }
          }
        },
        _getSoundIds: function(kk) {
          if ("undefined" === typeof kk) {
            for (var mk = [], Gk = 0; Gk < this._sounds.length; Gk++) mk.push(this._sounds[Gk]._id);
            return mk
          }
          return [kk]
        },
        _refreshBuffer: function(kk) {
          return kk._node.bufferSource = ck.ctx.createBufferSource(), kk._node.bufferSource.buffer = Jk[this._src], kk._panner ? kk._node.bufferSource.connect(kk._panner) : kk._node.bufferSource.connect(kk._node), kk._node.bufferSource.loop = kk._loop, kk._loop && (kk._node.bufferSource.loopStart = kk._start || 0, kk._node.bufferSource.loopEnd = kk._stop || 0), kk._node.bufferSource.playbackRate.setValueAtTime(kk._rate, ck.ctx.currentTime), this
        },
        _cleanBuffer: function(kk) {
          var mk = ck._navigator && ck._navigator.vendor.indexOf("Apple") >= 0;
          if (ck._scratchBuffer && kk.bufferSource && (kk.bufferSource.onended = null, kk.bufferSource.disconnect(0), mk)) try {
            kk.bufferSource.buffer = ck._scratchBuffer
          } catch (Gk) {}
          return kk.bufferSource = null, this
        },
        _clearSound: function(kk) {
          /MSIE |Trident\//.test(ck._navigator && ck._navigator.userAgent) || (kk.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Hk = function(kk) {
        this._parent = kk, this.init()
      };
      Hk.prototype = {
        init: function() {
          var kk = this,
            mk = kk._parent;
          return kk._muted = mk._muted, kk._loop = mk._loop, kk._volume = mk._volume, kk._rate = mk._rate, kk._seek = 0, kk.sj = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++ck._counter, mk._sounds.push(kk), kk.create(), kk
        },
        create: function() {
          var kk = this,
            mk = kk._parent,
            Gk = ck._muted || kk._muted || kk._parent._muted ? 0 : kk._volume;
          return mk._webAudio ? (kk._node = "undefined" === typeof ck.ctx.createGain ? ck.ctx.createGainNode() : ck.ctx.createGain(), kk._node.gain.setValueAtTime(Gk, ck.ctx.currentTime), kk._node.paused = !0, kk._node.connect(ck.masterGain)) : ck.noAudio || (kk._node = ck._obtainHtml5Audio(), kk._errorFn = kk._errorListener.bind(kk), kk._node.addEventListener("error", kk._errorFn, !1), kk._loadFn = kk._loadListener.bind(kk), kk._node.addEventListener(ck._canPlayEvent, kk._loadFn, !1), kk._endFn = kk._endListener.bind(kk), kk._node.addEventListener("ended", kk._endFn, !1), kk._node.src = mk._src, kk._node.preload = !0 === mk._preload ? "auto" : mk._preload, kk._node.volume = Gk * ck.volume(), kk._node.load()), kk
        },
        reset: function() {
          var kk = this,
            mk = kk._parent;
          return kk._muted = mk._muted, kk._loop = mk._loop, kk._volume = mk._volume, kk._rate = mk._rate, kk._seek = 0, kk._rateSeek = 0, kk.sj = !0, kk._ended = !0, kk._sprite = "__default", kk._id = ++ck._counter, kk
        },
        _errorListener: function() {
          var kk = this;
          kk._parent._emit("loaderror", kk._id, kk._node.error ? kk._node.error.code : 0), kk._node.removeEventListener("error", kk._errorFn, !1)
        },
        _loadListener: function() {
          var kk = this,
            mk = kk._parent;
          mk._duration = Math.ceil(10 * kk._node.duration) / 10, 0 === Object.keys(mk._sprite).length && (mk._sprite = {
            __default: [0, 1e3 * mk._duration]
          }), "loaded" !== mk._state && (mk._state = "loaded", mk._emit("load"), mk._loadQueue()), kk._node.removeEventListener(ck._canPlayEvent, kk._loadFn, !1)
        },
        _endListener: function() {
          var kk = this,
            mk = kk._parent;
          mk._duration === 1 / 0 && (mk._duration = Math.ceil(10 * kk._node.duration) / 10, mk._sprite.__default[1] === 1 / 0 && (mk._sprite.__default[1] = 1e3 * mk._duration), mk._ended(kk)), kk._node.removeEventListener("ended", kk._endFn, !1)
        }
      };
      var Jk = {},
        dk = function(kk) {
          var mk = kk._src;
          if (Jk[mk]) return kk._duration = Jk[mk].duration, void Mk(kk);
          if (/^data:[^;]+;base64,/.test(mk)) {
            for (var Gk = atob(mk.split(",")[1]), Qk = new Uint8Array(Gk.length), hk = 0; hk < Gk.length; ++hk) Qk[hk] = Gk.charCodeAt(hk);
            jk(Qk.buffer, kk)
          } else {
            var ck = new XMLHttpRequest;
            ck.open(kk._xhr.method, mk, !0), ck.withCredentials = kk._xhr.withCredentials, ck.responseType = "arraybuffer", kk._xhr.headers && Object.keys(kk._xhr.headers).forEach((function(mk) {
              ck.setRequestHeader(mk, kk._xhr.headers[mk])
            })), ck.onload = function() {
              var mk = (ck.status + "")[0];
              "0" === mk || "2" === mk || "3" === mk ? jk(ck.response, kk) : kk._emit("loaderror", null, "Failed loading audio file with status: " + ck.status + ".")
            }, ck.onerror = function() {
              kk._webAudio && (kk._html5 = !0, kk._webAudio = !1, kk._sounds = [], delete Jk[mk], kk.load())
            }, Zk(ck)
          }
        },
        Zk = function(kk) {
          try {
            kk.send()
          } catch (mk) {
            kk.onerror()
          }
        },
        jk = function(kk, mk) {
          var Gk = function() {
              mk._emit("loaderror", null, "Decoding audio data failed.")
            },
            Qk = function(kk) {
              kk && mk._sounds.length > 0 ? (Jk[mk._src] = kk, Mk(mk, kk)) : Gk()
            };
          "undefined" !== typeof Promise && 1 === ck.ctx.decodeAudioData.length ? ck.ctx.decodeAudioData(kk).then(Qk).catch(Gk) : ck.ctx.decodeAudioData(kk, Qk, Gk)
        },
        Mk = function(kk, mk) {
          mk && !kk._duration && (kk._duration = mk.duration), 0 === Object.keys(kk._sprite).length && (kk._sprite = {
            __default: [0, 1e3 * kk._duration]
          }), "loaded" !== kk._state && (kk._state = "loaded", kk._emit("load"), kk._loadQueue())
        },
        nk = function() {
          if (ck.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? ck.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? ck.ctx = new webkitAudioContext : ck.usingWebAudio = !1
            } catch (hk) {
              ck.usingWebAudio = !1
            }
            ck.ctx || (ck.usingWebAudio = !1);
            var kk = /iP(hone|od|ad)/.test(ck._navigator && ck._navigator.platform),
              mk = ck._navigator && ck._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Gk = mk ? parseInt(mk[1], 10) : null;
            if (kk && Gk && Gk < 9) {
              var Qk = /safari/.test(ck._navigator && ck._navigator.userAgent.toLowerCase());
              ck._navigator && !Qk && (ck.usingWebAudio = !1)
            }
            ck.usingWebAudio && (ck.masterGain = "undefined" === typeof ck.ctx.createGain ? ck.ctx.createGainNode() : ck.ctx.createGain(), ck.masterGain.gain.setValueAtTime(ck._muted ? 0 : ck._volume, ck.ctx.currentTime), ck.masterGain.connect(ck.ctx.destination)), ck._setup()
          }
        };
      void 0 === (Qk = function() {
        return {
          Howler: ck,
          Howl: xk
        }
      }.apply(mk, [])) || (kk.exports = Qk), mk.Howler = ck, mk.Howl = xk, "undefined" !== typeof Gk.g ? (Gk.g.HowlerGlobal = hk, Gk.g.Howler = ck, Gk.g.Howl = xk, Gk.g.Sound = Hk) : "undefined" !== typeof window && (window.HowlerGlobal = hk, window.Howler = ck, window.Howl = xk, window.Sound = Hk)
    }(),
    function() {
      var kk;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(kk) {
        var mk = this;
        if (!mk.ctx || !mk.ctx.listener) return mk;
        for (var Gk = mk._howls.length - 1; Gk >= 0; Gk--) mk._howls[Gk].stereo(kk);
        return mk
      }, HowlerGlobal.prototype.pos = function(kk, mk, Gk) {
        var Qk = this;
        return Qk.ctx && Qk.ctx.listener ? (mk = "number" !== typeof mk ? Qk._pos[1] : mk, Gk = "number" !== typeof Gk ? Qk._pos[2] : Gk, "number" !== typeof kk ? Qk._pos : (Qk._pos = [kk, mk, Gk], "undefined" !== typeof Qk.ctx.listener.positionX ? (Qk.ctx.listener.positionX.setTargetAtTime(Qk._pos[0], Howler.ctx.currentTime, .1), Qk.ctx.listener.positionY.setTargetAtTime(Qk._pos[1], Howler.ctx.currentTime, .1), Qk.ctx.listener.positionZ.setTargetAtTime(Qk._pos[2], Howler.ctx.currentTime, .1)) : Qk.ctx.listener.setPosition(Qk._pos[0], Qk._pos[1], Qk._pos[2]), Qk)) : Qk
      }, HowlerGlobal.prototype.orientation = function(kk, mk, Gk, Qk, hk, ck) {
        var xk = this;
        if (!xk.ctx || !xk.ctx.listener) return xk;
        var Hk = xk._orientation;
        return mk = "number" !== typeof mk ? Hk[1] : mk, Gk = "number" !== typeof Gk ? Hk[2] : Gk, Qk = "number" !== typeof Qk ? Hk[3] : Qk, hk = "number" !== typeof hk ? Hk[4] : hk, ck = "number" !== typeof ck ? Hk[5] : ck, "number" !== typeof kk ? Hk : (xk._orientation = [kk, mk, Gk, Qk, hk, ck], "undefined" !== typeof xk.ctx.listener.forwardX ? (xk.ctx.listener.forwardX.setTargetAtTime(kk, Howler.ctx.currentTime, .1), xk.ctx.listener.forwardY.setTargetAtTime(mk, Howler.ctx.currentTime, .1), xk.ctx.listener.forwardZ.setTargetAtTime(Gk, Howler.ctx.currentTime, .1), xk.ctx.listener.upX.setTargetAtTime(Qk, Howler.ctx.currentTime, .1), xk.ctx.listener.upY.setTargetAtTime(hk, Howler.ctx.currentTime, .1), xk.ctx.listener.upZ.setTargetAtTime(ck, Howler.ctx.currentTime, .1)) : xk.ctx.listener.setOrientation(kk, mk, Gk, Qk, hk, ck), xk)
      }, Howl.prototype.init = (kk = Howl.prototype.init, function(mk) {
        var Gk = this;
        return Gk._orientation = mk.orientation || [1, 0, 0], Gk._stereo = mk.stereo || null, Gk._pos = mk.pos || null, Gk._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof mk.coneInnerAngle ? mk.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof mk.coneOuterAngle ? mk.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof mk.coneOuterGain ? mk.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof mk.distanceModel ? mk.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof mk.maxDistance ? mk.maxDistance : 1e4,
          panningModel: "undefined" !== typeof mk.panningModel ? mk.panningModel : "HRTF",
          refDistance: "undefined" !== typeof mk.refDistance ? mk.refDistance : 1,
          rolloffFactor: "undefined" !== typeof mk.rolloffFactor ? mk.rolloffFactor : 1
        }, Gk._onstereo = mk.onstereo ? [{
          wj: mk.onstereo
        }] : [], Gk._onpos = mk.onpos ? [{
          wj: mk.onpos
        }] : [], Gk._onorientation = mk.onorientation ? [{
          wj: mk.onorientation
        }] : [], kk.call(this, mk)
      }), Howl.prototype.stereo = function(kk, Gk) {
        var Qk = this;
        if (!Qk._webAudio) return Qk;
        if ("loaded" !== Qk._state) return Qk._queue.push({
          event: "stereo",
          action: function() {
            Qk.stereo(kk, Gk)
          }
        }), Qk;
        var hk = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Gk) {
          if ("number" !== typeof kk) return Qk._stereo;
          Qk._stereo = kk, Qk._pos = [kk, 0, 0]
        }
        for (var ck = Qk._getSoundIds(Gk), xk = 0; xk < ck.length; xk++) {
          var Hk = Qk._soundById(ck[xk]);
          if (Hk) {
            if ("number" !== typeof kk) return Hk._stereo;
            Hk._stereo = kk, Hk._pos = [kk, 0, 0], Hk._node && (Hk._pannerAttr.panningModel = "equalpower", Hk._panner && Hk._panner.pan || mk(Hk, hk), "spatial" === hk ? "undefined" !== typeof Hk._panner.positionX ? (Hk._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), Hk._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Hk._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Hk._panner.setPosition(kk, 0, 0) : Hk._panner.pan.setValueAtTime(kk, Howler.ctx.currentTime)), Qk._emit("stereo", Hk._id)
          }
        }
        return Qk
      }, Howl.prototype.pos = function(kk, Gk, Qk, hk) {
        var ck = this;
        if (!ck._webAudio) return ck;
        if ("loaded" !== ck._state) return ck._queue.push({
          event: "pos",
          action: function() {
            ck.pos(kk, Gk, Qk, hk)
          }
        }), ck;
        if (Gk = "number" !== typeof Gk ? 0 : Gk, Qk = "number" !== typeof Qk ? -.5 : Qk, "undefined" === typeof hk) {
          if ("number" !== typeof kk) return ck._pos;
          ck._pos = [kk, Gk, Qk]
        }
        for (var xk = ck._getSoundIds(hk), Hk = 0; Hk < xk.length; Hk++) {
          var Jk = ck._soundById(xk[Hk]);
          if (Jk) {
            if ("number" !== typeof kk) return Jk._pos;
            Jk._pos = [kk, Gk, Qk], Jk._node && (Jk._panner && !Jk._panner.pan || mk(Jk, "spatial"), "undefined" !== typeof Jk._panner.positionX ? (Jk._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime), Jk._panner.positionY.setValueAtTime(Gk, Howler.ctx.currentTime), Jk._panner.positionZ.setValueAtTime(Qk, Howler.ctx.currentTime)) : Jk._panner.setPosition(kk, Gk, Qk)), ck._emit("pos", Jk._id)
          }
        }
        return ck
      }, Howl.prototype.orientation = function(kk, Gk, Qk, hk) {
        var ck = this;
        if (!ck._webAudio) return ck;
        if ("loaded" !== ck._state) return ck._queue.push({
          event: "orientation",
          action: function() {
            ck.orientation(kk, Gk, Qk, hk)
          }
        }), ck;
        if (Gk = "number" !== typeof Gk ? ck._orientation[1] : Gk, Qk = "number" !== typeof Qk ? ck._orientation[2] : Qk, "undefined" === typeof hk) {
          if ("number" !== typeof kk) return ck._orientation;
          ck._orientation = [kk, Gk, Qk]
        }
        for (var xk = ck._getSoundIds(hk), Hk = 0; Hk < xk.length; Hk++) {
          var Jk = ck._soundById(xk[Hk]);
          if (Jk) {
            if ("number" !== typeof kk) return Jk._orientation;
            Jk._orientation = [kk, Gk, Qk], Jk._node && (Jk._panner || (Jk._pos || (Jk._pos = ck._pos || [0, 0, -.5]), mk(Jk, "spatial")), "undefined" !== typeof Jk._panner.orientationX ? (Jk._panner.orientationX.setValueAtTime(kk, Howler.ctx.currentTime), Jk._panner.orientationY.setValueAtTime(Gk, Howler.ctx.currentTime), Jk._panner.orientationZ.setValueAtTime(Qk, Howler.ctx.currentTime)) : Jk._panner.setOrientation(kk, Gk, Qk)), ck._emit("orientation", Jk._id)
          }
        }
        return ck
      }, Howl.prototype.pannerAttr = function() {
        var kk, Gk, Qk, hk = this,
          ck = arguments;
        if (!hk._webAudio) return hk;
        if (0 === ck.length) return hk._pannerAttr;
        if (1 === ck.length) {
          if ("object" !== typeof ck[0]) return (Qk = hk._soundById(parseInt(ck[0], 10))) ? Qk._pannerAttr : hk._pannerAttr;
          kk = ck[0], "undefined" === typeof Gk && (kk.pannerAttr || (kk.pannerAttr = {
            coneInnerAngle: kk.coneInnerAngle,
            coneOuterAngle: kk.coneOuterAngle,
            coneOuterGain: kk.coneOuterGain,
            distanceModel: kk.distanceModel,
            maxDistance: kk.maxDistance,
            refDistance: kk.refDistance,
            rolloffFactor: kk.rolloffFactor,
            panningModel: kk.panningModel
          }), hk._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof kk.pannerAttr.coneInnerAngle ? kk.pannerAttr.coneInnerAngle : hk._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof kk.pannerAttr.coneOuterAngle ? kk.pannerAttr.coneOuterAngle : hk._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof kk.pannerAttr.coneOuterGain ? kk.pannerAttr.coneOuterGain : hk._coneOuterGain,
            distanceModel: "undefined" !== typeof kk.pannerAttr.distanceModel ? kk.pannerAttr.distanceModel : hk._distanceModel,
            maxDistance: "undefined" !== typeof kk.pannerAttr.maxDistance ? kk.pannerAttr.maxDistance : hk._maxDistance,
            refDistance: "undefined" !== typeof kk.pannerAttr.refDistance ? kk.pannerAttr.refDistance : hk._refDistance,
            rolloffFactor: "undefined" !== typeof kk.pannerAttr.rolloffFactor ? kk.pannerAttr.rolloffFactor : hk._rolloffFactor,
            panningModel: "undefined" !== typeof kk.pannerAttr.panningModel ? kk.pannerAttr.panningModel : hk._panningModel
          })
        } else 2 === ck.length && (kk = ck[0], Gk = parseInt(ck[1], 10));
        for (var xk = hk._getSoundIds(Gk), Hk = 0; Hk < xk.length; Hk++)
          if (Qk = hk._soundById(xk[Hk])) {
            var Jk = Qk._pannerAttr;
            Jk = {
              coneInnerAngle: "undefined" !== typeof kk.coneInnerAngle ? kk.coneInnerAngle : Jk.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof kk.coneOuterAngle ? kk.coneOuterAngle : Jk.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof kk.coneOuterGain ? kk.coneOuterGain : Jk.coneOuterGain,
              distanceModel: "undefined" !== typeof kk.distanceModel ? kk.distanceModel : Jk.distanceModel,
              maxDistance: "undefined" !== typeof kk.maxDistance ? kk.maxDistance : Jk.maxDistance,
              refDistance: "undefined" !== typeof kk.refDistance ? kk.refDistance : Jk.refDistance,
              rolloffFactor: "undefined" !== typeof kk.rolloffFactor ? kk.rolloffFactor : Jk.rolloffFactor,
              panningModel: "undefined" !== typeof kk.panningModel ? kk.panningModel : Jk.panningModel
            };
            var dk = Qk._panner;
            dk ? (dk.coneInnerAngle = Jk.coneInnerAngle, dk.coneOuterAngle = Jk.coneOuterAngle, dk.coneOuterGain = Jk.coneOuterGain, dk.distanceModel = Jk.distanceModel, dk.maxDistance = Jk.maxDistance, dk.refDistance = Jk.refDistance, dk.rolloffFactor = Jk.rolloffFactor, dk.panningModel = Jk.panningModel) : (Qk._pos || (Qk._pos = hk._pos || [0, 0, -.5]), mk(Qk, "spatial"))
          } return hk
      }, Sound.prototype.init = function(kk) {
        return function() {
          var mk = this,
            Gk = mk._parent;
          mk._orientation = Gk._orientation, mk._stereo = Gk._stereo, mk._pos = Gk._pos, mk._pannerAttr = Gk._pannerAttr, kk.call(this), mk._stereo ? Gk.stereo(mk._stereo) : mk._pos && Gk.pos(mk._pos[0], mk._pos[1], mk._pos[2], mk._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(kk) {
        return function() {
          var mk = this,
            Gk = mk._parent;
          return mk._orientation = Gk._orientation, mk._stereo = Gk._stereo, mk._pos = Gk._pos, mk._pannerAttr = Gk._pannerAttr, mk._stereo ? Gk.stereo(mk._stereo) : mk._pos ? Gk.pos(mk._pos[0], mk._pos[1], mk._pos[2], mk._id) : mk._panner && (mk._panner.disconnect(0), mk._panner = void 0, Gk._refreshBuffer(mk)), kk.call(this)
        }
      }(Sound.prototype.reset);
      var mk = function(kk, mk) {
        "spatial" === (mk = mk || "spatial") ? (kk._panner = Howler.ctx.createPanner(), kk._panner.coneInnerAngle = kk._pannerAttr.coneInnerAngle, kk._panner.coneOuterAngle = kk._pannerAttr.coneOuterAngle, kk._panner.coneOuterGain = kk._pannerAttr.coneOuterGain, kk._panner.distanceModel = kk._pannerAttr.distanceModel, kk._panner.maxDistance = kk._pannerAttr.maxDistance, kk._panner.refDistance = kk._pannerAttr.refDistance, kk._panner.rolloffFactor = kk._pannerAttr.rolloffFactor, kk._panner.panningModel = kk._pannerAttr.panningModel, "undefined" !== typeof kk._panner.positionX ? (kk._panner.positionX.setValueAtTime(kk._pos[0], Howler.ctx.currentTime), kk._panner.positionY.setValueAtTime(kk._pos[1], Howler.ctx.currentTime), kk._panner.positionZ.setValueAtTime(kk._pos[2], Howler.ctx.currentTime)) : kk._panner.setPosition(kk._pos[0], kk._pos[1], kk._pos[2]), "undefined" !== typeof kk._panner.orientationX ? (kk._panner.orientationX.setValueAtTime(kk._orientation[0], Howler.ctx.currentTime), kk._panner.orientationY.setValueAtTime(kk._orientation[1], Howler.ctx.currentTime), kk._panner.orientationZ.setValueAtTime(kk._orientation[2], Howler.ctx.currentTime)) : kk._panner.setOrientation(kk._orientation[0], kk._orientation[1], kk._orientation[2])) : (kk._panner = Howler.ctx.createStereoPanner(), kk._panner.pan.setValueAtTime(kk._stereo, Howler.ctx.currentTime)), kk._panner.connect(kk._node), kk.sj || kk._parent.pause(kk._id, !0).play(kk._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);