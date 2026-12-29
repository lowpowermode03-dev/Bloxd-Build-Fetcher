/*! For license information please see vzkonn.139.1fb6f5ce.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8467: (hh, bh, Bh) => {
    var xh;
    ! function() {
      var Vh = function() {
        this.init()
      };
      Vh.prototype = {
        init: function() {
          var hh = this || kh;
          return hh._counter = 1e3, hh._html5AudioPool = [], hh.html5PoolSize = 10, hh._codecs = {}, hh._howls = [], hh._muted = !1, hh._volume = 1, hh._canPlayEvent = "canplaythrough", hh._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, hh.masterGain = null, hh.noAudio = !1, hh.usingWebAudio = !0, hh.autoSuspend = !0, hh.ctx = null, hh.autoUnlock = !0, hh._setup(), hh
        },
        volume: function(hh) {
          var bh = this || kh;
          if (hh = parseFloat(hh), bh.ctx || Th(), "undefined" !== typeof hh && hh >= 0 && hh <= 1) {
            if (bh._volume = hh, bh._muted) return bh;
            bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh, kh.ctx.currentTime);
            for (var Bh = 0; Bh < bh._howls.length; Bh++)
              if (!bh._howls[Bh]._webAudio)
                for (var xh = bh._howls[Bh]._getSoundIds(), Vh = 0; Vh < xh.length; Vh++) {
                  var Oh = bh._howls[Bh]._soundById(xh[Vh]);
                  Oh && Oh._node && (Oh._node.volume = Oh._volume * hh)
                }
            return bh
          }
          return bh._volume
        },
        mute: function(hh) {
          var bh = this || kh;
          bh.ctx || Th(), bh._muted = hh, bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh ? 0 : bh._volume, kh.ctx.currentTime);
          for (var Bh = 0; Bh < bh._howls.length; Bh++)
            if (!bh._howls[Bh]._webAudio)
              for (var xh = bh._howls[Bh]._getSoundIds(), Vh = 0; Vh < xh.length; Vh++) {
                var Oh = bh._howls[Bh]._soundById(xh[Vh]);
                Oh && Oh._node && (Oh._node.muted = !!hh || Oh._muted)
              }
          return bh
        },
        stop: function() {
          for (var hh = this || kh, bh = 0; bh < hh._howls.length; bh++) hh._howls[bh].stop();
          return hh
        },
        unload: function() {
          for (var hh = this || kh, bh = hh._howls.length - 1; bh >= 0; bh--) hh._howls[bh].unload();
          return hh.usingWebAudio && hh.ctx && "undefined" !== typeof hh.ctx.close && (hh.ctx.close(), hh.ctx = null, Th()), hh
        },
        codecs: function(hh) {
          return (this || kh)._codecs[hh.replace(/^x-/, "")]
        },
        _setup: function() {
          var hh = this || kh;
          if (hh.state = hh.ctx && hh.ctx.state || "suspended", hh._autoSuspend(), !hh.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (hh._canPlayEvent = "canplay")
            } catch (bh) {
              hh.noAudio = !0
            } else hh.noAudio = !0;
          try {
            (new Audio).muted && (hh.noAudio = !0)
          } catch (bh) {}
          return hh.noAudio || hh._setupCodecs(), hh
        },
        _setupCodecs: function() {
          var hh = this || kh,
            bh = null;
          try {
            bh = "undefined" !== typeof Audio ? new Audio : null
          } catch (nh) {
            return hh
          }
          if (!bh || "function" !== typeof bh.canPlayType) return hh;
          var Bh = bh.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            xh = hh._navigator ? hh._navigator.userAgent : "",
            Vh = xh.match(/OPR\/([0-6].)/g),
            Oh = Vh && parseInt(Vh[0].split("/")[1], 10) < 33,
            vh = -1 !== xh.indexOf("Safari") && -1 === xh.indexOf("Chrome"),
            Zh = xh.match(/Version\/(.*?) /),
            Rh = vh && Zh && parseInt(Zh[1], 10) < 15;
          return hh._codecs = {
            mp3: !(Oh || !Bh && !bh.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Bh,
            opus: !!bh.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!bh.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!bh.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(bh.canPlayType('audio/wav; codecs="1"') || bh.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!bh.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!bh.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(bh.canPlayType("audio/x-m4a;") || bh.canPlayType("audio/m4a;") || bh.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(bh.canPlayType("audio/x-m4b;") || bh.canPlayType("audio/m4b;") || bh.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(bh.canPlayType("audio/x-mp4;") || bh.canPlayType("audio/mp4;") || bh.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Rh || !bh.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Rh || !bh.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!bh.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(bh.canPlayType("audio/x-flac;") || bh.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, hh
        },
        _unlockAudio: function() {
          var hh = this || kh;
          if (!hh._audioUnlocked && hh.ctx) {
            hh._audioUnlocked = !1, hh.autoUnlock = !1, hh._mobileUnloaded || 44100 === hh.ctx.sampleRate || (hh._mobileUnloaded = !0, hh.unload()), hh._scratchBuffer = hh.ctx.createBuffer(1, 1, 22050);
            var bh = function(Bh) {
              for (; hh._html5AudioPool.length < hh.html5PoolSize;) try {
                var xh = new Audio;
                xh._unlocked = !0, hh._releaseHtml5Audio(xh)
              } catch (Bh) {
                hh.noAudio = !0;
                break
              }
              for (var Vh = 0; Vh < hh._howls.length; Vh++)
                if (!hh._howls[Vh]._webAudio)
                  for (var kh = hh._howls[Vh]._getSoundIds(), Oh = 0; Oh < kh.length; Oh++) {
                    var vh = hh._howls[Vh]._soundById(kh[Oh]);
                    vh && vh._node && !vh._node._unlocked && (vh._node._unlocked = !0, vh._node.load())
                  }
              hh._autoResume();
              var Zh = hh.ctx.createBufferSource();
              Zh.buffer = hh._scratchBuffer, Zh.connect(hh.ctx.destination), "undefined" === typeof Zh.start ? Zh.noteOn(0) : Zh.start(0), "function" === typeof hh.ctx.resume && hh.ctx.resume(), Zh.onended = function() {
                Zh.disconnect(0), hh._audioUnlocked = !0, document.removeEventListener("touchstart", bh, !0), document.removeEventListener("touchend", bh, !0), document.removeEventListener("click", bh, !0), document.removeEventListener("keydown", bh, !0);
                for (var Bh = 0; Bh < hh._howls.length; Bh++) hh._howls[Bh]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", bh, !0), document.addEventListener("touchend", bh, !0), document.addEventListener("click", bh, !0), document.addEventListener("keydown", bh, !0), hh
          }
        },
        _obtainHtml5Audio: function() {
          var hh = this || kh;
          if (hh._html5AudioPool.length) return hh._html5AudioPool.pop();
          var bh = (new Audio).play();
          return bh && "undefined" !== typeof Promise && (bh instanceof Promise || "function" === typeof bh.then) && bh.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(hh) {
          var bh = this || kh;
          return hh._unlocked && bh._html5AudioPool.push(hh), bh
        },
        _autoSuspend: function() {
          var hh = this;
          if (hh.autoSuspend && hh.ctx && "undefined" !== typeof hh.ctx.suspend && kh.usingWebAudio) {
            for (var bh = 0; bh < hh._howls.length; bh++)
              if (hh._howls[bh]._webAudio)
                for (var Bh = 0; Bh < hh._howls[bh]._sounds.length; Bh++)
                  if (!hh._howls[bh]._sounds[Bh]._paused) return hh;
            return hh._suspendTimer && clearTimeout(hh._suspendTimer), hh._suspendTimer = setTimeout((function() {
              if (hh.autoSuspend) {
                hh._suspendTimer = null, hh.state = "suspending";
                var bh = function() {
                  hh.state = "suspended", hh._resumeAfterSuspend && (delete hh._resumeAfterSuspend, hh._autoResume())
                };
                hh.ctx.suspend().then(bh, bh)
              }
            }), 3e4), hh
          }
        },
        _autoResume: function() {
          var hh = this;
          if (hh.ctx && "undefined" !== typeof hh.ctx.resume && kh.usingWebAudio) return "running" === hh.state && "interrupted" !== hh.ctx.state && hh._suspendTimer ? (clearTimeout(hh._suspendTimer), hh._suspendTimer = null) : "suspended" === hh.state || "running" === hh.state && "interrupted" === hh.ctx.state ? (hh.ctx.resume().then((function() {
            hh.state = "running";
            for (var bh = 0; bh < hh._howls.length; bh++) hh._howls[bh]._emit("resume")
          })), hh._suspendTimer && (clearTimeout(hh._suspendTimer), hh._suspendTimer = null)) : "suspending" === hh.state && (hh._resumeAfterSuspend = !0), hh
        }
      };
      var kh = new Vh,
        Oh = function(hh) {
          hh.src && 0 !== hh.src.length ? this.init(hh) : console.error("An array of source files must be passed with any new Howl.")
        };
      Oh.prototype = {
        init: function(hh) {
          var bh = this;
          return kh.ctx || Th(), bh._autoplay = hh.autoplay || !1, bh._format = "string" !== typeof hh.format ? hh.format : [hh.format], bh._html5 = hh.html5 || !1, bh._muted = hh.mute || !1, bh._loop = hh.loop || !1, bh._pool = hh.pool || 5, bh._preload = "boolean" !== typeof hh.preload && "metadata" !== hh.preload || hh.preload, bh._rate = hh.rate || 1, bh._sprite = hh.sprite || {}, bh._src = "string" !== typeof hh.src ? hh.src : [hh.src], bh._volume = void 0 !== hh.volume ? hh.volume : 1, bh._xhr = {
            method: hh.xhr && hh.xhr.method ? hh.xhr.method : "GET",
            headers: hh.xhr && hh.xhr.headers ? hh.xhr.headers : null,
            withCredentials: !(!hh.xhr || !hh.xhr.withCredentials) && hh.xhr.withCredentials
          }, bh._duration = 0, bh._state = "unloaded", bh._sounds = [], bh._endTimers = {}, bh._queue = [], bh._playLock = !1, bh._onend = hh.onend ? [{
            fn: hh.onend
          }] : [], bh._onfade = hh.onfade ? [{
            fn: hh.onfade
          }] : [], bh._onload = hh.onload ? [{
            fn: hh.onload
          }] : [], bh._onloaderror = hh.onloaderror ? [{
            fn: hh.onloaderror
          }] : [], bh._onplayerror = hh.onplayerror ? [{
            fn: hh.onplayerror
          }] : [], bh._onpause = hh.onpause ? [{
            fn: hh.onpause
          }] : [], bh._onplay = hh.onplay ? [{
            fn: hh.onplay
          }] : [], bh._onstop = hh.onstop ? [{
            fn: hh.onstop
          }] : [], bh._onmute = hh.onmute ? [{
            fn: hh.onmute
          }] : [], bh._onvolume = hh.onvolume ? [{
            fn: hh.onvolume
          }] : [], bh._onrate = hh.onrate ? [{
            fn: hh.onrate
          }] : [], bh._onseek = hh.onseek ? [{
            fn: hh.onseek
          }] : [], bh._onunlock = hh.onunlock ? [{
            fn: hh.onunlock
          }] : [], bh._onresume = [], bh._webAudio = kh.usingWebAudio && !bh._html5, "undefined" !== typeof kh.ctx && kh.ctx && kh.autoUnlock && kh._unlockAudio(), kh._howls.push(bh), bh._autoplay && bh._queue.push({
            event: "play",
            action: function() {
              bh.play()
            }
          }), bh._preload && "none" !== bh._preload && bh.load(), bh
        },
        load: function() {
          var hh = this,
            bh = null;
          if (kh.noAudio) hh._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof hh._src && (hh._src = [hh._src]);
            for (var Bh = 0; Bh < hh._src.length; Bh++) {
              var xh, Vh;
              if (hh._format && hh._format[Bh]) xh = hh._format[Bh];
              else {
                if ("string" !== typeof(Vh = hh._src[Bh])) {
                  hh._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(xh = /^data:audio\/([^;,]+);/i.exec(Vh)) || (xh = /\.([^.]+)$/.exec(Vh.split("?", 1)[0])), xh && (xh = xh[1].toLowerCase())
              }
              if (xh || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), xh && kh.codecs(xh)) {
                bh = hh._src[Bh];
                break
              }
            }
            if (bh) return hh._src = bh, hh._state = "loading", "https:" === window.location.protocol && "http:" === bh.slice(0, 5) && (hh._html5 = !0, hh._webAudio = !1), new vh(hh), hh._webAudio && Rh(hh), hh;
            hh._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(hh, bh) {
          var Bh = this,
            xh = null;
          if ("number" === typeof hh) xh = hh, hh = null;
          else {
            if ("string" === typeof hh && "loaded" === Bh._state && !Bh._sprite[hh]) return null;
            if ("undefined" === typeof hh && (hh = "__default", !Bh._playLock)) {
              for (var Vh = 0, Oh = 0; Oh < Bh._sounds.length; Oh++) Bh._sounds[Oh]._paused && !Bh._sounds[Oh]._ended && (Vh++, xh = Bh._sounds[Oh]._id);
              1 === Vh ? hh = null : xh = null
            }
          }
          var vh = xh ? Bh._soundById(xh) : Bh._inactiveSound();
          if (!vh) return null;
          if (xh && !hh && (hh = vh._sprite || "__default"), "loaded" !== Bh._state) {
            vh._sprite = hh, vh._ended = !1;
            var Zh = vh._id;
            return Bh._queue.push({
              event: "play",
              action: function() {
                Bh.play(Zh)
              }
            }), Zh
          }
          if (xh && !vh._paused) return bh || Bh._loadQueue("play"), vh._id;
          Bh._webAudio && kh._autoResume();
          var Rh = Math.max(0, vh._seek > 0 ? vh._seek : Bh._sprite[hh][0] / 1e3),
            nh = Math.max(0, (Bh._sprite[hh][0] + Bh._sprite[hh][1]) / 1e3 - Rh),
            oh = 1e3 * nh / Math.abs(vh._rate),
            Wh = Bh._sprite[hh][0] / 1e3,
            Th = (Bh._sprite[hh][0] + Bh._sprite[hh][1]) / 1e3;
          vh._sprite = hh, vh._ended = !1;
          var Hh = function() {
            vh._paused = !1, vh._seek = Rh, vh._start = Wh, vh._stop = Th, vh._loop = !(!vh._loop && !Bh._sprite[hh][2])
          };
          if (!(Rh >= Th)) {
            var th = vh._node;
            if (Bh._webAudio) {
              var fh = function() {
                Bh._playLock = !1, Hh(), Bh._refreshBuffer(vh);
                var hh = vh._muted || Bh._muted ? 0 : vh._volume;
                th.gain.setValueAtTime(hh, kh.ctx.currentTime), vh._playStart = kh.ctx.currentTime, "undefined" === typeof th.bufferSource.start ? vh._loop ? th.bufferSource.noteGrainOn(0, Rh, 86400) : th.bufferSource.noteGrainOn(0, Rh, nh) : vh._loop ? th.bufferSource.start(0, Rh, 86400) : th.bufferSource.start(0, Rh, nh), oh !== 1 / 0 && (Bh._endTimers[vh._id] = setTimeout(Bh._ended.bind(Bh, vh), oh)), bh || setTimeout((function() {
                  Bh._emit("play", vh._id), Bh._loadQueue()
                }), 0)
              };
              "running" === kh.state && "interrupted" !== kh.ctx.state ? fh() : (Bh._playLock = !0, Bh.once("resume", fh), Bh._clearTimer(vh._id))
            } else {
              var Xh = function() {
                th.currentTime = Rh, th.muted = vh._muted || Bh._muted || kh._muted || th.muted, th.volume = vh._volume * kh.volume(), th.playbackRate = vh._rate;
                try {
                  var xh = th.play();
                  if (xh && "undefined" !== typeof Promise && (xh instanceof Promise || "function" === typeof xh.then) ? (Bh._playLock = !0, Hh(), xh.then((function() {
                      Bh._playLock = !1, th._unlocked = !0, bh ? Bh._loadQueue() : Bh._emit("play", vh._id)
                    })).catch((function() {
                      Bh._playLock = !1, Bh._emit("playerror", vh._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), vh._ended = !0, vh._paused = !0
                    }))) : bh || (Bh._playLock = !1, Hh(), Bh._emit("play", vh._id)), th.playbackRate = vh._rate, th.paused) return void Bh._emit("playerror", vh._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== hh || vh._loop ? Bh._endTimers[vh._id] = setTimeout(Bh._ended.bind(Bh, vh), oh) : (Bh._endTimers[vh._id] = function() {
                    Bh._ended(vh), th.removeEventListener("ended", Bh._endTimers[vh._id], !1)
                  }, th.addEventListener("ended", Bh._endTimers[vh._id], !1))
                } catch (Vh) {
                  Bh._emit("playerror", vh._id, Vh)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === th.src && (th.src = Bh._src, th.load());
              var Kh = window && window.ejecta || !th.readyState && kh._navigator.isCocoonJS;
              if (th.readyState >= 3 || Kh) Xh();
              else {
                Bh._playLock = !0, Bh._state = "loading";
                var mh = function() {
                  Bh._state = "loaded", Xh(), th.removeEventListener(kh._canPlayEvent, mh, !1)
                };
                th.addEventListener(kh._canPlayEvent, mh, !1), Bh._clearTimer(vh._id)
              }
            }
            return vh._id
          }
          Bh._ended(vh)
        },
        pause: function(hh) {
          var bh = this;
          if ("loaded" !== bh._state || bh._playLock) return bh._queue.push({
            event: "pause",
            action: function() {
              bh.pause(hh)
            }
          }), bh;
          for (var Bh = bh._getSoundIds(hh), xh = 0; xh < Bh.length; xh++) {
            bh._clearTimer(Bh[xh]);
            var Vh = bh._soundById(Bh[xh]);
            if (Vh && !Vh._paused && (Vh._seek = bh.seek(Bh[xh]), Vh._rateSeek = 0, Vh._paused = !0, bh._stopFade(Bh[xh]), Vh._node))
              if (bh._webAudio) {
                if (!Vh._node.bufferSource) continue;
                "undefined" === typeof Vh._node.bufferSource.stop ? Vh._node.bufferSource.noteOff(0) : Vh._node.bufferSource.stop(0), bh._cleanBuffer(Vh._node)
              } else isNaN(Vh._node.duration) && Vh._node.duration !== 1 / 0 || Vh._node.pause();
            arguments[1] || bh._emit("pause", Vh ? Vh._id : null)
          }
          return bh
        },
        stop: function(hh, bh) {
          var Bh = this;
          if ("loaded" !== Bh._state || Bh._playLock) return Bh._queue.push({
            event: "stop",
            action: function() {
              Bh.stop(hh)
            }
          }), Bh;
          for (var xh = Bh._getSoundIds(hh), Vh = 0; Vh < xh.length; Vh++) {
            Bh._clearTimer(xh[Vh]);
            var kh = Bh._soundById(xh[Vh]);
            kh && (kh._seek = kh._start || 0, kh._rateSeek = 0, kh._paused = !0, kh._ended = !0, Bh._stopFade(xh[Vh]), kh._node && (Bh._webAudio ? kh._node.bufferSource && ("undefined" === typeof kh._node.bufferSource.stop ? kh._node.bufferSource.noteOff(0) : kh._node.bufferSource.stop(0), Bh._cleanBuffer(kh._node)) : isNaN(kh._node.duration) && kh._node.duration !== 1 / 0 || (kh._node.currentTime = kh._start || 0, kh._node.pause(), kh._node.duration === 1 / 0 && Bh._clearSound(kh._node))), bh || Bh._emit("stop", kh._id))
          }
          return Bh
        },
        mute: function(hh, bh) {
          var Bh = this;
          if ("loaded" !== Bh._state || Bh._playLock) return Bh._queue.push({
            event: "mute",
            action: function() {
              Bh.mute(hh, bh)
            }
          }), Bh;
          if ("undefined" === typeof bh) {
            if ("boolean" !== typeof hh) return Bh._muted;
            Bh._muted = hh
          }
          for (var xh = Bh._getSoundIds(bh), Vh = 0; Vh < xh.length; Vh++) {
            var Oh = Bh._soundById(xh[Vh]);
            Oh && (Oh._muted = hh, Oh._interval && Bh._stopFade(Oh._id), Bh._webAudio && Oh._node ? Oh._node.gain.setValueAtTime(hh ? 0 : Oh._volume, kh.ctx.currentTime) : Oh._node && (Oh._node.muted = !!kh._muted || hh), Bh._emit("mute", Oh._id))
          }
          return Bh
        },
        volume: function() {
          var hh, bh, Bh, xh = this,
            Vh = arguments;
          if (0 === Vh.length) return xh._volume;
          if (1 === Vh.length || 2 === Vh.length && "undefined" === typeof Vh[1] ? xh._getSoundIds().indexOf(Vh[0]) >= 0 ? bh = parseInt(Vh[0], 10) : hh = parseFloat(Vh[0]) : Vh.length >= 2 && (hh = parseFloat(Vh[0]), bh = parseInt(Vh[1], 10)), !("undefined" !== typeof hh && hh >= 0 && hh <= 1)) return (Bh = bh ? xh._soundById(bh) : xh._sounds[0]) ? Bh._volume : 0;
          if ("loaded" !== xh._state || xh._playLock) return xh._queue.push({
            event: "volume",
            action: function() {
              xh.volume.apply(xh, Vh)
            }
          }), xh;
          "undefined" === typeof bh && (xh._volume = hh), bh = xh._getSoundIds(bh);
          for (var Oh = 0; Oh < bh.length; Oh++)(Bh = xh._soundById(bh[Oh])) && (Bh._volume = hh, Vh[2] || xh._stopFade(bh[Oh]), xh._webAudio && Bh._node && !Bh._muted ? Bh._node.gain.setValueAtTime(hh, kh.ctx.currentTime) : Bh._node && !Bh._muted && (Bh._node.volume = hh * kh.volume()), xh._emit("volume", Bh._id));
          return xh
        },
        fade: function(hh, bh, Bh, xh) {
          var Vh = this;
          if ("loaded" !== Vh._state || Vh._playLock) return Vh._queue.push({
            event: "fade",
            action: function() {
              Vh.fade(hh, bh, Bh, xh)
            }
          }), Vh;
          hh = Math.min(Math.max(0, parseFloat(hh)), 1), bh = Math.min(Math.max(0, parseFloat(bh)), 1), Bh = parseFloat(Bh), Vh.volume(hh, xh);
          for (var Oh = Vh._getSoundIds(xh), vh = 0; vh < Oh.length; vh++) {
            var Zh = Vh._soundById(Oh[vh]);
            if (Zh) {
              if (xh || Vh._stopFade(Oh[vh]), Vh._webAudio && !Zh._muted) {
                var Rh = kh.ctx.currentTime,
                  nh = Rh + Bh / 1e3;
                Zh._volume = hh, Zh._node.gain.setValueAtTime(hh, Rh), Zh._node.gain.linearRampToValueAtTime(bh, nh)
              }
              Vh._startFadeInterval(Zh, hh, bh, Bh, Oh[vh], "undefined" === typeof xh)
            }
          }
          return Vh
        },
        _startFadeInterval: function(hh, bh, Bh, xh, Vh, kh) {
          var Oh = this,
            vh = bh,
            Zh = Bh - bh,
            Rh = Math.abs(Zh / .01),
            nh = Math.max(4, Rh > 0 ? xh / Rh : xh),
            oh = Date.now();
          hh._fadeTo = Bh, hh._interval = setInterval((function() {
            var Vh = (Date.now() - oh) / xh;
            oh = Date.now(), vh += Zh * Vh, vh = Math.round(100 * vh) / 100, vh = Zh < 0 ? Math.max(Bh, vh) : Math.min(Bh, vh), Oh._webAudio ? hh._volume = vh : Oh.volume(vh, hh._id, !0), kh && (Oh._volume = vh), (Bh < bh && vh <= Bh || Bh > bh && vh >= Bh) && (clearInterval(hh._interval), hh._interval = null, hh._fadeTo = null, Oh.volume(Bh, hh._id), Oh._emit("fade", hh._id))
          }), nh)
        },
        _stopFade: function(hh) {
          var bh = this,
            Bh = bh._soundById(hh);
          return Bh && Bh._interval && (bh._webAudio && Bh._node.gain.cancelScheduledValues(kh.ctx.currentTime), clearInterval(Bh._interval), Bh._interval = null, bh.volume(Bh._fadeTo, hh), Bh._fadeTo = null, bh._emit("fade", hh)), bh
        },
        loop: function() {
          var hh, bh, Bh, xh = this,
            Vh = arguments;
          if (0 === Vh.length) return xh._loop;
          if (1 === Vh.length) {
            if ("boolean" !== typeof Vh[0]) return !!(Bh = xh._soundById(parseInt(Vh[0], 10))) && Bh._loop;
            hh = Vh[0], xh._loop = hh
          } else 2 === Vh.length && (hh = Vh[0], bh = parseInt(Vh[1], 10));
          for (var kh = xh._getSoundIds(bh), Oh = 0; Oh < kh.length; Oh++)(Bh = xh._soundById(kh[Oh])) && (Bh._loop = hh, xh._webAudio && Bh._node && Bh._node.bufferSource && (Bh._node.bufferSource.loop = hh, hh && (Bh._node.bufferSource.loopStart = Bh._start || 0, Bh._node.bufferSource.loopEnd = Bh._stop, xh.playing(kh[Oh]) && (xh.pause(kh[Oh], !0), xh.play(kh[Oh], !0)))));
          return xh
        },
        rate: function() {
          var hh, bh, Bh, xh = this,
            Vh = arguments;
          if (0 === Vh.length) bh = xh._sounds[0]._id;
          else if (1 === Vh.length) {
            xh._getSoundIds().indexOf(Vh[0]) >= 0 ? bh = parseInt(Vh[0], 10) : hh = parseFloat(Vh[0])
          } else 2 === Vh.length && (hh = parseFloat(Vh[0]), bh = parseInt(Vh[1], 10));
          if ("number" !== typeof hh) return (Bh = xh._soundById(bh)) ? Bh._rate : xh._rate;
          if ("loaded" !== xh._state || xh._playLock) return xh._queue.push({
            event: "rate",
            action: function() {
              xh.rate.apply(xh, Vh)
            }
          }), xh;
          "undefined" === typeof bh && (xh._rate = hh), bh = xh._getSoundIds(bh);
          for (var Oh = 0; Oh < bh.length; Oh++)
            if (Bh = xh._soundById(bh[Oh])) {
              xh.playing(bh[Oh]) && (Bh._rateSeek = xh.seek(bh[Oh]), Bh._playStart = xh._webAudio ? kh.ctx.currentTime : Bh._playStart), Bh._rate = hh, xh._webAudio && Bh._node && Bh._node.bufferSource ? Bh._node.bufferSource.playbackRate.setValueAtTime(hh, kh.ctx.currentTime) : Bh._node && (Bh._node.playbackRate = hh);
              var vh = xh.seek(bh[Oh]),
                Zh = 1e3 * ((xh._sprite[Bh._sprite][0] + xh._sprite[Bh._sprite][1]) / 1e3 - vh) / Math.abs(Bh._rate);
              !xh._endTimers[bh[Oh]] && Bh._paused || (xh._clearTimer(bh[Oh]), xh._endTimers[bh[Oh]] = setTimeout(xh._ended.bind(xh, Bh), Zh)), xh._emit("rate", Bh._id)
            } return xh
        },
        seek: function() {
          var hh, bh, Bh = this,
            xh = arguments;
          if (0 === xh.length) Bh._sounds.length && (bh = Bh._sounds[0]._id);
          else if (1 === xh.length) {
            Bh._getSoundIds().indexOf(xh[0]) >= 0 ? bh = parseInt(xh[0], 10) : Bh._sounds.length && (bh = Bh._sounds[0]._id, hh = parseFloat(xh[0]))
          } else 2 === xh.length && (hh = parseFloat(xh[0]), bh = parseInt(xh[1], 10));
          if ("undefined" === typeof bh) return 0;
          if ("number" === typeof hh && ("loaded" !== Bh._state || Bh._playLock)) return Bh._queue.push({
            event: "seek",
            action: function() {
              Bh.seek.apply(Bh, xh)
            }
          }), Bh;
          var Vh = Bh._soundById(bh);
          if (Vh) {
            if (!("number" === typeof hh && hh >= 0)) {
              if (Bh._webAudio) {
                var Oh = Bh.playing(bh) ? kh.ctx.currentTime - Vh._playStart : 0,
                  vh = Vh._rateSeek ? Vh._rateSeek - Vh._seek : 0;
                return Vh._seek + (vh + Oh * Math.abs(Vh._rate))
              }
              return Vh._node.currentTime
            }
            var Zh = Bh.playing(bh);
            Zh && Bh.pause(bh, !0), Vh._seek = hh, Vh._ended = !1, Bh._clearTimer(bh), Bh._webAudio || !Vh._node || isNaN(Vh._node.duration) || (Vh._node.currentTime = hh);
            var Rh = function() {
              Zh && Bh.play(bh, !0), Bh._emit("seek", bh)
            };
            if (Zh && !Bh._webAudio) {
              var nh = function() {
                Bh._playLock ? setTimeout(nh, 0) : Rh()
              };
              setTimeout(nh, 0)
            } else Rh()
          }
          return Bh
        },
        playing: function(hh) {
          var bh = this;
          if ("number" === typeof hh) {
            var Bh = bh._soundById(hh);
            return !!Bh && !Bh._paused
          }
          for (var xh = 0; xh < bh._sounds.length; xh++)
            if (!bh._sounds[xh]._paused) return !0;
          return !1
        },
        duration: function(hh) {
          var bh = this,
            Bh = bh._duration,
            xh = bh._soundById(hh);
          return xh && (Bh = bh._sprite[xh._sprite][1] / 1e3), Bh
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var hh = this, bh = hh._sounds, Bh = 0; Bh < bh.length; Bh++) bh[Bh]._paused || hh.stop(bh[Bh]._id), hh._webAudio || (hh._clearSound(bh[Bh]._node), bh[Bh]._node.removeEventListener("error", bh[Bh]._errorFn, !1), bh[Bh]._node.removeEventListener(kh._canPlayEvent, bh[Bh]._loadFn, !1), bh[Bh]._node.removeEventListener("ended", bh[Bh]._endFn, !1), kh._releaseHtml5Audio(bh[Bh]._node)), delete bh[Bh]._node, hh._clearTimer(bh[Bh]._id);
          var xh = kh._howls.indexOf(hh);
          xh >= 0 && kh._howls.splice(xh, 1);
          var Vh = !0;
          for (Bh = 0; Bh < kh._howls.length; Bh++)
            if (kh._howls[Bh]._src === hh._src || hh._src.indexOf(kh._howls[Bh]._src) >= 0) {
              Vh = !1;
              break
            } return Zh && Vh && delete Zh[hh._src], kh.noAudio = !1, hh._state = "unloaded", hh._sounds = [], hh = null, null
        },
        on: function(hh, bh, Bh, xh) {
          var Vh = this["_on" + hh];
          return "function" === typeof bh && Vh.push(xh ? {
            id: Bh,
            fn: bh,
            once: xh
          } : {
            id: Bh,
            fn: bh
          }), this
        },
        off: function(hh, bh, Bh) {
          var xh = this,
            Vh = xh["_on" + hh],
            kh = 0;
          if ("number" === typeof bh && (Bh = bh, bh = null), bh || Bh)
            for (kh = 0; kh < Vh.length; kh++) {
              var Oh = Bh === Vh[kh].id;
              if (bh === Vh[kh].fn && Oh || !bh && Oh) {
                Vh.splice(kh, 1);
                break
              }
            } else if (hh) xh["_on" + hh] = [];
            else {
              var vh = Object.keys(xh);
              for (kh = 0; kh < vh.length; kh++) 0 === vh[kh].indexOf("_on") && Array.isArray(xh[vh[kh]]) && (xh[vh[kh]] = [])
            } return xh
        },
        once: function(hh, bh, Bh) {
          return this.on(hh, bh, Bh, 1), this
        },
        _emit: function(hh, bh, Bh) {
          for (var xh = this, Vh = xh["_on" + hh], kh = Vh.length - 1; kh >= 0; kh--) Vh[kh].id && Vh[kh].id !== bh && "load" !== hh || (setTimeout(function(hh) {
            hh.call(this, bh, Bh)
          }.bind(xh, Vh[kh].fn), 0), Vh[kh].once && xh.off(hh, Vh[kh].fn, Vh[kh].id));
          return xh._loadQueue(hh), xh
        },
        _loadQueue: function(hh) {
          var bh = this;
          if (bh._queue.length > 0) {
            var Bh = bh._queue[0];
            Bh.event === hh && (bh._queue.shift(), bh._loadQueue()), hh || Bh.action()
          }
          return bh
        },
        _ended: function(hh) {
          var bh = this,
            Bh = hh._sprite;
          if (!bh._webAudio && hh._node && !hh._node.paused && !hh._node.ended && hh._node.currentTime < hh._stop) return setTimeout(bh._ended.bind(bh, hh), 100), bh;
          var xh = !(!hh._loop && !bh._sprite[Bh][2]);
          if (bh._emit("end", hh._id), !bh._webAudio && xh && bh.stop(hh._id, !0).play(hh._id), bh._webAudio && xh) {
            bh._emit("play", hh._id), hh._seek = hh._start || 0, hh._rateSeek = 0, hh._playStart = kh.ctx.currentTime;
            var Vh = 1e3 * (hh._stop - hh._start) / Math.abs(hh._rate);
            bh._endTimers[hh._id] = setTimeout(bh._ended.bind(bh, hh), Vh)
          }
          return bh._webAudio && !xh && (hh._paused = !0, hh._ended = !0, hh._seek = hh._start || 0, hh._rateSeek = 0, bh._clearTimer(hh._id), bh._cleanBuffer(hh._node), kh._autoSuspend()), bh._webAudio || xh || bh.stop(hh._id, !0), bh
        },
        _clearTimer: function(hh) {
          var bh = this;
          if (bh._endTimers[hh]) {
            if ("function" !== typeof bh._endTimers[hh]) clearTimeout(bh._endTimers[hh]);
            else {
              var Bh = bh._soundById(hh);
              Bh && Bh._node && Bh._node.removeEventListener("ended", bh._endTimers[hh], !1)
            }
            delete bh._endTimers[hh]
          }
          return bh
        },
        _soundById: function(hh) {
          for (var bh = this, Bh = 0; Bh < bh._sounds.length; Bh++)
            if (hh === bh._sounds[Bh]._id) return bh._sounds[Bh];
          return null
        },
        _inactiveSound: function() {
          var hh = this;
          hh._drain();
          for (var bh = 0; bh < hh._sounds.length; bh++)
            if (hh._sounds[bh]._ended) return hh._sounds[bh].reset();
          return new vh(hh)
        },
        _drain: function() {
          var hh = this,
            bh = hh._pool,
            Bh = 0,
            xh = 0;
          if (!(hh._sounds.length < bh)) {
            for (xh = 0; xh < hh._sounds.length; xh++) hh._sounds[xh]._ended && Bh++;
            for (xh = hh._sounds.length - 1; xh >= 0; xh--) {
              if (Bh <= bh) return;
              hh._sounds[xh]._ended && (hh._webAudio && hh._sounds[xh]._node && hh._sounds[xh]._node.disconnect(0), hh._sounds.splice(xh, 1), Bh--)
            }
          }
        },
        _getSoundIds: function(hh) {
          if ("undefined" === typeof hh) {
            for (var bh = [], Bh = 0; Bh < this._sounds.length; Bh++) bh.push(this._sounds[Bh]._id);
            return bh
          }
          return [hh]
        },
        _refreshBuffer: function(hh) {
          return hh._node.bufferSource = kh.ctx.createBufferSource(), hh._node.bufferSource.buffer = Zh[this._src], hh._panner ? hh._node.bufferSource.connect(hh._panner) : hh._node.bufferSource.connect(hh._node), hh._node.bufferSource.loop = hh._loop, hh._loop && (hh._node.bufferSource.loopStart = hh._start || 0, hh._node.bufferSource.loopEnd = hh._stop || 0), hh._node.bufferSource.playbackRate.setValueAtTime(hh._rate, kh.ctx.currentTime), this
        },
        _cleanBuffer: function(hh) {
          var bh = kh._navigator && kh._navigator.vendor.indexOf("Apple") >= 0;
          if (kh._scratchBuffer && hh.bufferSource && (hh.bufferSource.onended = null, hh.bufferSource.disconnect(0), bh)) try {
            hh.bufferSource.buffer = kh._scratchBuffer
          } catch (Bh) {}
          return hh.bufferSource = null, this
        },
        _clearSound: function(hh) {
          /MSIE |Trident\//.test(kh._navigator && kh._navigator.userAgent) || (hh.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var vh = function(hh) {
        this._parent = hh, this.init()
      };
      vh.prototype = {
        init: function() {
          var hh = this,
            bh = hh._parent;
          return hh._muted = bh._muted, hh._loop = bh._loop, hh._volume = bh._volume, hh._rate = bh._rate, hh._seek = 0, hh._paused = !0, hh._ended = !0, hh._sprite = "__default", hh._id = ++kh._counter, bh._sounds.push(hh), hh.create(), hh
        },
        create: function() {
          var hh = this,
            bh = hh._parent,
            Bh = kh._muted || hh._muted || hh._parent._muted ? 0 : hh._volume;
          return bh._webAudio ? (hh._node = "undefined" === typeof kh.ctx.createGain ? kh.ctx.createGainNode() : kh.ctx.createGain(), hh._node.gain.setValueAtTime(Bh, kh.ctx.currentTime), hh._node.paused = !0, hh._node.connect(kh.masterGain)) : kh.noAudio || (hh._node = kh._obtainHtml5Audio(), hh._errorFn = hh._errorListener.bind(hh), hh._node.addEventListener("error", hh._errorFn, !1), hh._loadFn = hh._loadListener.bind(hh), hh._node.addEventListener(kh._canPlayEvent, hh._loadFn, !1), hh._endFn = hh._endListener.bind(hh), hh._node.addEventListener("ended", hh._endFn, !1), hh._node.src = bh._src, hh._node.preload = !0 === bh._preload ? "auto" : bh._preload, hh._node.volume = Bh * kh.volume(), hh._node.load()), hh
        },
        reset: function() {
          var hh = this,
            bh = hh._parent;
          return hh._muted = bh._muted, hh._loop = bh._loop, hh._volume = bh._volume, hh._rate = bh._rate, hh._seek = 0, hh._rateSeek = 0, hh._paused = !0, hh._ended = !0, hh._sprite = "__default", hh._id = ++kh._counter, hh
        },
        _errorListener: function() {
          var hh = this;
          hh._parent._emit("loaderror", hh._id, hh._node.error ? hh._node.error.code : 0), hh._node.removeEventListener("error", hh._errorFn, !1)
        },
        _loadListener: function() {
          var hh = this,
            bh = hh._parent;
          bh._duration = Math.ceil(10 * hh._node.duration) / 10, 0 === Object.keys(bh._sprite).length && (bh._sprite = {
            __default: [0, 1e3 * bh._duration]
          }), "loaded" !== bh._state && (bh._state = "loaded", bh._emit("load"), bh._loadQueue()), hh._node.removeEventListener(kh._canPlayEvent, hh._loadFn, !1)
        },
        _endListener: function() {
          var hh = this,
            bh = hh._parent;
          bh._duration === 1 / 0 && (bh._duration = Math.ceil(10 * hh._node.duration) / 10, bh._sprite.__default[1] === 1 / 0 && (bh._sprite.__default[1] = 1e3 * bh._duration), bh._ended(hh)), hh._node.removeEventListener("ended", hh._endFn, !1)
        }
      };
      var Zh = {},
        Rh = function(hh) {
          var bh = hh._src;
          if (Zh[bh]) return hh._duration = Zh[bh].duration, void Wh(hh);
          if (/^data:[^;]+;base64,/.test(bh)) {
            for (var Bh = atob(bh.split(",")[1]), xh = new Uint8Array(Bh.length), Vh = 0; Vh < Bh.length; ++Vh) xh[Vh] = Bh.charCodeAt(Vh);
            oh(xh.buffer, hh)
          } else {
            var kh = new XMLHttpRequest;
            kh.open(hh._xhr.method, bh, !0), kh.withCredentials = hh._xhr.withCredentials, kh.responseType = "arraybuffer", hh._xhr.headers && Object.keys(hh._xhr.headers).forEach((function(bh) {
              kh.setRequestHeader(bh, hh._xhr.headers[bh])
            })), kh.onload = function() {
              var bh = (kh.status + "")[0];
              "0" === bh || "2" === bh || "3" === bh ? oh(kh.response, hh) : hh._emit("loaderror", null, "Failed loading audio file with status: " + kh.status + ".")
            }, kh.onerror = function() {
              hh._webAudio && (hh._html5 = !0, hh._webAudio = !1, hh._sounds = [], delete Zh[bh], hh.load())
            }, nh(kh)
          }
        },
        nh = function(hh) {
          try {
            hh.send()
          } catch (bh) {
            hh.onerror()
          }
        },
        oh = function(hh, bh) {
          var Bh = function() {
              bh._emit("loaderror", null, "Decoding audio data failed.")
            },
            xh = function(hh) {
              hh && bh._sounds.length > 0 ? (Zh[bh._src] = hh, Wh(bh, hh)) : Bh()
            };
          "undefined" !== typeof Promise && 1 === kh.ctx.decodeAudioData.length ? kh.ctx.decodeAudioData(hh).then(xh).catch(Bh) : kh.ctx.decodeAudioData(hh, xh, Bh)
        },
        Wh = function(hh, bh) {
          bh && !hh._duration && (hh._duration = bh.duration), 0 === Object.keys(hh._sprite).length && (hh._sprite = {
            __default: [0, 1e3 * hh._duration]
          }), "loaded" !== hh._state && (hh._state = "loaded", hh._emit("load"), hh._loadQueue())
        },
        Th = function() {
          if (kh.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? kh.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? kh.ctx = new webkitAudioContext : kh.usingWebAudio = !1
            } catch (Vh) {
              kh.usingWebAudio = !1
            }
            kh.ctx || (kh.usingWebAudio = !1);
            var hh = /iP(hone|od|ad)/.test(kh._navigator && kh._navigator.platform),
              bh = kh._navigator && kh._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Bh = bh ? parseInt(bh[1], 10) : null;
            if (hh && Bh && Bh < 9) {
              var xh = /safari/.test(kh._navigator && kh._navigator.userAgent.toLowerCase());
              kh._navigator && !xh && (kh.usingWebAudio = !1)
            }
            kh.usingWebAudio && (kh.masterGain = "undefined" === typeof kh.ctx.createGain ? kh.ctx.createGainNode() : kh.ctx.createGain(), kh.masterGain.gain.setValueAtTime(kh._muted ? 0 : kh._volume, kh.ctx.currentTime), kh.masterGain.connect(kh.ctx.destination)), kh._setup()
          }
        };
      void 0 === (xh = function() {
        return {
          Howler: kh,
          Howl: Oh
        }
      }.apply(bh, [])) || (hh.exports = xh), bh.Howler = kh, bh.Howl = Oh, "undefined" !== typeof Bh.g ? (Bh.g.HowlerGlobal = Vh, Bh.g.Howler = kh, Bh.g.Howl = Oh, Bh.g.Sound = vh) : "undefined" !== typeof window && (window.HowlerGlobal = Vh, window.Howler = kh, window.Howl = Oh, window.Sound = vh)
    }(),
    function() {
      var hh;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(hh) {
        var bh = this;
        if (!bh.ctx || !bh.ctx.listener) return bh;
        for (var Bh = bh._howls.length - 1; Bh >= 0; Bh--) bh._howls[Bh].stereo(hh);
        return bh
      }, HowlerGlobal.prototype.pos = function(hh, bh, Bh) {
        var xh = this;
        return xh.ctx && xh.ctx.listener ? (bh = "number" !== typeof bh ? xh._pos[1] : bh, Bh = "number" !== typeof Bh ? xh._pos[2] : Bh, "number" !== typeof hh ? xh._pos : (xh._pos = [hh, bh, Bh], "undefined" !== typeof xh.ctx.listener.positionX ? (xh.ctx.listener.positionX.setTargetAtTime(xh._pos[0], Howler.ctx.currentTime, .1), xh.ctx.listener.positionY.setTargetAtTime(xh._pos[1], Howler.ctx.currentTime, .1), xh.ctx.listener.positionZ.setTargetAtTime(xh._pos[2], Howler.ctx.currentTime, .1)) : xh.ctx.listener.setPosition(xh._pos[0], xh._pos[1], xh._pos[2]), xh)) : xh
      }, HowlerGlobal.prototype.orientation = function(hh, bh, Bh, xh, Vh, kh) {
        var Oh = this;
        if (!Oh.ctx || !Oh.ctx.listener) return Oh;
        var vh = Oh._orientation;
        return bh = "number" !== typeof bh ? vh[1] : bh, Bh = "number" !== typeof Bh ? vh[2] : Bh, xh = "number" !== typeof xh ? vh[3] : xh, Vh = "number" !== typeof Vh ? vh[4] : Vh, kh = "number" !== typeof kh ? vh[5] : kh, "number" !== typeof hh ? vh : (Oh._orientation = [hh, bh, Bh, xh, Vh, kh], "undefined" !== typeof Oh.ctx.listener.forwardX ? (Oh.ctx.listener.forwardX.setTargetAtTime(hh, Howler.ctx.currentTime, .1), Oh.ctx.listener.forwardY.setTargetAtTime(bh, Howler.ctx.currentTime, .1), Oh.ctx.listener.forwardZ.setTargetAtTime(Bh, Howler.ctx.currentTime, .1), Oh.ctx.listener.upX.setTargetAtTime(xh, Howler.ctx.currentTime, .1), Oh.ctx.listener.upY.setTargetAtTime(Vh, Howler.ctx.currentTime, .1), Oh.ctx.listener.upZ.setTargetAtTime(kh, Howler.ctx.currentTime, .1)) : Oh.ctx.listener.setOrientation(hh, bh, Bh, xh, Vh, kh), Oh)
      }, Howl.prototype.init = (hh = Howl.prototype.init, function(bh) {
        var Bh = this;
        return Bh._orientation = bh.orientation || [1, 0, 0], Bh._stereo = bh.stereo || null, Bh._pos = bh.pos || null, Bh._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof bh.coneInnerAngle ? bh.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof bh.coneOuterAngle ? bh.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof bh.coneOuterGain ? bh.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof bh.distanceModel ? bh.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof bh.maxDistance ? bh.maxDistance : 1e4,
          panningModel: "undefined" !== typeof bh.panningModel ? bh.panningModel : "HRTF",
          refDistance: "undefined" !== typeof bh.refDistance ? bh.refDistance : 1,
          rolloffFactor: "undefined" !== typeof bh.rolloffFactor ? bh.rolloffFactor : 1
        }, Bh._onstereo = bh.onstereo ? [{
          fn: bh.onstereo
        }] : [], Bh._onpos = bh.onpos ? [{
          fn: bh.onpos
        }] : [], Bh._onorientation = bh.onorientation ? [{
          fn: bh.onorientation
        }] : [], hh.call(this, bh)
      }), Howl.prototype.stereo = function(hh, Bh) {
        var xh = this;
        if (!xh._webAudio) return xh;
        if ("loaded" !== xh._state) return xh._queue.push({
          event: "stereo",
          action: function() {
            xh.stereo(hh, Bh)
          }
        }), xh;
        var Vh = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Bh) {
          if ("number" !== typeof hh) return xh._stereo;
          xh._stereo = hh, xh._pos = [hh, 0, 0]
        }
        for (var kh = xh._getSoundIds(Bh), Oh = 0; Oh < kh.length; Oh++) {
          var vh = xh._soundById(kh[Oh]);
          if (vh) {
            if ("number" !== typeof hh) return vh._stereo;
            vh._stereo = hh, vh._pos = [hh, 0, 0], vh._node && (vh._pannerAttr.panningModel = "equalpower", vh._panner && vh._panner.pan || bh(vh, Vh), "spatial" === Vh ? "undefined" !== typeof vh._panner.positionX ? (vh._panner.positionX.setValueAtTime(hh, Howler.ctx.currentTime), vh._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), vh._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : vh._panner.setPosition(hh, 0, 0) : vh._panner.pan.setValueAtTime(hh, Howler.ctx.currentTime)), xh._emit("stereo", vh._id)
          }
        }
        return xh
      }, Howl.prototype.pos = function(hh, Bh, xh, Vh) {
        var kh = this;
        if (!kh._webAudio) return kh;
        if ("loaded" !== kh._state) return kh._queue.push({
          event: "pos",
          action: function() {
            kh.pos(hh, Bh, xh, Vh)
          }
        }), kh;
        if (Bh = "number" !== typeof Bh ? 0 : Bh, xh = "number" !== typeof xh ? -.5 : xh, "undefined" === typeof Vh) {
          if ("number" !== typeof hh) return kh._pos;
          kh._pos = [hh, Bh, xh]
        }
        for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
          var Zh = kh._soundById(Oh[vh]);
          if (Zh) {
            if ("number" !== typeof hh) return Zh._pos;
            Zh._pos = [hh, Bh, xh], Zh._node && (Zh._panner && !Zh._panner.pan || bh(Zh, "spatial"), "undefined" !== typeof Zh._panner.positionX ? (Zh._panner.positionX.setValueAtTime(hh, Howler.ctx.currentTime), Zh._panner.positionY.setValueAtTime(Bh, Howler.ctx.currentTime), Zh._panner.positionZ.setValueAtTime(xh, Howler.ctx.currentTime)) : Zh._panner.setPosition(hh, Bh, xh)), kh._emit("pos", Zh._id)
          }
        }
        return kh
      }, Howl.prototype.orientation = function(hh, Bh, xh, Vh) {
        var kh = this;
        if (!kh._webAudio) return kh;
        if ("loaded" !== kh._state) return kh._queue.push({
          event: "orientation",
          action: function() {
            kh.orientation(hh, Bh, xh, Vh)
          }
        }), kh;
        if (Bh = "number" !== typeof Bh ? kh._orientation[1] : Bh, xh = "number" !== typeof xh ? kh._orientation[2] : xh, "undefined" === typeof Vh) {
          if ("number" !== typeof hh) return kh._orientation;
          kh._orientation = [hh, Bh, xh]
        }
        for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
          var Zh = kh._soundById(Oh[vh]);
          if (Zh) {
            if ("number" !== typeof hh) return Zh._orientation;
            Zh._orientation = [hh, Bh, xh], Zh._node && (Zh._panner || (Zh._pos || (Zh._pos = kh._pos || [0, 0, -.5]), bh(Zh, "spatial")), "undefined" !== typeof Zh._panner.orientationX ? (Zh._panner.orientationX.setValueAtTime(hh, Howler.ctx.currentTime), Zh._panner.orientationY.setValueAtTime(Bh, Howler.ctx.currentTime), Zh._panner.orientationZ.setValueAtTime(xh, Howler.ctx.currentTime)) : Zh._panner.setOrientation(hh, Bh, xh)), kh._emit("orientation", Zh._id)
          }
        }
        return kh
      }, Howl.prototype.pannerAttr = function() {
        var hh, Bh, xh, Vh = this,
          kh = arguments;
        if (!Vh._webAudio) return Vh;
        if (0 === kh.length) return Vh._pannerAttr;
        if (1 === kh.length) {
          if ("object" !== typeof kh[0]) return (xh = Vh._soundById(parseInt(kh[0], 10))) ? xh._pannerAttr : Vh._pannerAttr;
          hh = kh[0], "undefined" === typeof Bh && (hh.pannerAttr || (hh.pannerAttr = {
            coneInnerAngle: hh.coneInnerAngle,
            coneOuterAngle: hh.coneOuterAngle,
            coneOuterGain: hh.coneOuterGain,
            distanceModel: hh.distanceModel,
            maxDistance: hh.maxDistance,
            refDistance: hh.refDistance,
            rolloffFactor: hh.rolloffFactor,
            panningModel: hh.panningModel
          }), Vh._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof hh.pannerAttr.coneInnerAngle ? hh.pannerAttr.coneInnerAngle : Vh._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof hh.pannerAttr.coneOuterAngle ? hh.pannerAttr.coneOuterAngle : Vh._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof hh.pannerAttr.coneOuterGain ? hh.pannerAttr.coneOuterGain : Vh._coneOuterGain,
            distanceModel: "undefined" !== typeof hh.pannerAttr.distanceModel ? hh.pannerAttr.distanceModel : Vh._distanceModel,
            maxDistance: "undefined" !== typeof hh.pannerAttr.maxDistance ? hh.pannerAttr.maxDistance : Vh._maxDistance,
            refDistance: "undefined" !== typeof hh.pannerAttr.refDistance ? hh.pannerAttr.refDistance : Vh._refDistance,
            rolloffFactor: "undefined" !== typeof hh.pannerAttr.rolloffFactor ? hh.pannerAttr.rolloffFactor : Vh._rolloffFactor,
            panningModel: "undefined" !== typeof hh.pannerAttr.panningModel ? hh.pannerAttr.panningModel : Vh._panningModel
          })
        } else 2 === kh.length && (hh = kh[0], Bh = parseInt(kh[1], 10));
        for (var Oh = Vh._getSoundIds(Bh), vh = 0; vh < Oh.length; vh++)
          if (xh = Vh._soundById(Oh[vh])) {
            var Zh = xh._pannerAttr;
            Zh = {
              coneInnerAngle: "undefined" !== typeof hh.coneInnerAngle ? hh.coneInnerAngle : Zh.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof hh.coneOuterAngle ? hh.coneOuterAngle : Zh.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof hh.coneOuterGain ? hh.coneOuterGain : Zh.coneOuterGain,
              distanceModel: "undefined" !== typeof hh.distanceModel ? hh.distanceModel : Zh.distanceModel,
              maxDistance: "undefined" !== typeof hh.maxDistance ? hh.maxDistance : Zh.maxDistance,
              refDistance: "undefined" !== typeof hh.refDistance ? hh.refDistance : Zh.refDistance,
              rolloffFactor: "undefined" !== typeof hh.rolloffFactor ? hh.rolloffFactor : Zh.rolloffFactor,
              panningModel: "undefined" !== typeof hh.panningModel ? hh.panningModel : Zh.panningModel
            };
            var Rh = xh._panner;
            Rh ? (Rh.coneInnerAngle = Zh.coneInnerAngle, Rh.coneOuterAngle = Zh.coneOuterAngle, Rh.coneOuterGain = Zh.coneOuterGain, Rh.distanceModel = Zh.distanceModel, Rh.maxDistance = Zh.maxDistance, Rh.refDistance = Zh.refDistance, Rh.rolloffFactor = Zh.rolloffFactor, Rh.panningModel = Zh.panningModel) : (xh._pos || (xh._pos = Vh._pos || [0, 0, -.5]), bh(xh, "spatial"))
          } return Vh
      }, Sound.prototype.init = function(hh) {
        return function() {
          var bh = this,
            Bh = bh._parent;
          bh._orientation = Bh._orientation, bh._stereo = Bh._stereo, bh._pos = Bh._pos, bh._pannerAttr = Bh._pannerAttr, hh.call(this), bh._stereo ? Bh.stereo(bh._stereo) : bh._pos && Bh.pos(bh._pos[0], bh._pos[1], bh._pos[2], bh._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(hh) {
        return function() {
          var bh = this,
            Bh = bh._parent;
          return bh._orientation = Bh._orientation, bh._stereo = Bh._stereo, bh._pos = Bh._pos, bh._pannerAttr = Bh._pannerAttr, bh._stereo ? Bh.stereo(bh._stereo) : bh._pos ? Bh.pos(bh._pos[0], bh._pos[1], bh._pos[2], bh._id) : bh._panner && (bh._panner.disconnect(0), bh._panner = void 0, Bh._refreshBuffer(bh)), hh.call(this)
        }
      }(Sound.prototype.reset);
      var bh = function(hh, bh) {
        "spatial" === (bh = bh || "spatial") ? (hh._panner = Howler.ctx.createPanner(), hh._panner.coneInnerAngle = hh._pannerAttr.coneInnerAngle, hh._panner.coneOuterAngle = hh._pannerAttr.coneOuterAngle, hh._panner.coneOuterGain = hh._pannerAttr.coneOuterGain, hh._panner.distanceModel = hh._pannerAttr.distanceModel, hh._panner.maxDistance = hh._pannerAttr.maxDistance, hh._panner.refDistance = hh._pannerAttr.refDistance, hh._panner.rolloffFactor = hh._pannerAttr.rolloffFactor, hh._panner.panningModel = hh._pannerAttr.panningModel, "undefined" !== typeof hh._panner.positionX ? (hh._panner.positionX.setValueAtTime(hh._pos[0], Howler.ctx.currentTime), hh._panner.positionY.setValueAtTime(hh._pos[1], Howler.ctx.currentTime), hh._panner.positionZ.setValueAtTime(hh._pos[2], Howler.ctx.currentTime)) : hh._panner.setPosition(hh._pos[0], hh._pos[1], hh._pos[2]), "undefined" !== typeof hh._panner.orientationX ? (hh._panner.orientationX.setValueAtTime(hh._orientation[0], Howler.ctx.currentTime), hh._panner.orientationY.setValueAtTime(hh._orientation[1], Howler.ctx.currentTime), hh._panner.orientationZ.setValueAtTime(hh._orientation[2], Howler.ctx.currentTime)) : hh._panner.setOrientation(hh._orientation[0], hh._orientation[1], hh._orientation[2])) : (hh._panner = Howler.ctx.createStereoPanner(), hh._panner.pan.setValueAtTime(hh._stereo, Howler.ctx.currentTime)), hh._panner.connect(hh._node), hh._paused || hh._parent.pause(hh._id, !0).play(hh._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);