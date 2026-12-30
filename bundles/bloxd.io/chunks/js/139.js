/*! For license information please see damc28.139.e9f33656.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8597: (ww, dw, xw) => {
    var sw;
    ! function() {
      var Kw = function() {
        this.init()
      };
      Kw.prototype = {
        init: function() {
          var ww = this || ow;
          return ww._counter = 1e3, ww._html5AudioPool = [], ww.html5PoolSize = 10, ww._codecs = {}, ww._howls = [], ww._muted = !1, ww._volume = 1, ww._canPlayEvent = "canplaythrough", ww._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ww.masterGain = null, ww.noAudio = !1, ww.usingWebAudio = !0, ww.autoSuspend = !0, ww.ctx = null, ww.autoUnlock = !0, ww._setup(), ww
        },
        volume: function(ww) {
          var dw = this || ow;
          if (ww = parseFloat(ww), dw.ctx || mw(), "undefined" !== typeof ww && ww >= 0 && ww <= 1) {
            if (dw._volume = ww, dw._muted) return dw;
            dw.usingWebAudio && dw.masterGain.gain.setValueAtTime(ww, ow.ctx.currentTime);
            for (var xw = 0; xw < dw._howls.length; xw++)
              if (!dw._howls[xw]._webAudio)
                for (var sw = dw._howls[xw]._getSoundIds(), Kw = 0; Kw < sw.length; Kw++) {
                  var vw = dw._howls[xw]._soundById(sw[Kw]);
                  vw && vw._node && (vw._node.volume = vw._volume * ww)
                }
            return dw
          }
          return dw._volume
        },
        mute: function(ww) {
          var dw = this || ow;
          dw.ctx || mw(), dw._muted = ww, dw.usingWebAudio && dw.masterGain.gain.setValueAtTime(ww ? 0 : dw._volume, ow.ctx.currentTime);
          for (var xw = 0; xw < dw._howls.length; xw++)
            if (!dw._howls[xw]._webAudio)
              for (var sw = dw._howls[xw]._getSoundIds(), Kw = 0; Kw < sw.length; Kw++) {
                var vw = dw._howls[xw]._soundById(sw[Kw]);
                vw && vw._node && (vw._node.muted = !!ww || vw._muted)
              }
          return dw
        },
        stop: function() {
          for (var ww = this || ow, dw = 0; dw < ww._howls.length; dw++) ww._howls[dw].stop();
          return ww
        },
        unload: function() {
          for (var ww = this || ow, dw = ww._howls.length - 1; dw >= 0; dw--) ww._howls[dw].unload();
          return ww.usingWebAudio && ww.ctx && "undefined" !== typeof ww.ctx.close && (ww.ctx.close(), ww.ctx = null, mw()), ww
        },
        codecs: function(ww) {
          return (this || ow)._codecs[ww.replace(/^x-/, "")]
        },
        _setup: function() {
          var ww = this || ow;
          if (ww.state = ww.ctx && ww.ctx.state || "suspended", ww._autoSuspend(), !ww.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ww._canPlayEvent = "canplay")
            } catch (dw) {
              ww.noAudio = !0
            } else ww.noAudio = !0;
          try {
            (new Audio).muted && (ww.noAudio = !0)
          } catch (dw) {}
          return ww.noAudio || ww._setupCodecs(), ww
        },
        _setupCodecs: function() {
          var ww = this || ow,
            dw = null;
          try {
            dw = "undefined" !== typeof Audio ? new Audio : null
          } catch (Cw) {
            return ww
          }
          if (!dw || "function" !== typeof dw.canPlayType) return ww;
          var xw = dw.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            sw = ww._navigator ? ww._navigator.userAgent : "",
            Kw = sw.match(/OPR\/([0-6].)/g),
            vw = Kw && parseInt(Kw[0].split("/")[1], 10) < 33,
            Ow = -1 !== sw.indexOf("Safari") && -1 === sw.indexOf("Chrome"),
            Ww = sw.match(/Version\/(.*?) /),
            Sw = Ow && Ww && parseInt(Ww[1], 10) < 15;
          return ww._codecs = {
            mp3: !(vw || !xw && !dw.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!xw,
            opus: !!dw.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!dw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!dw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(dw.canPlayType('audio/wav; codecs="1"') || dw.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!dw.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!dw.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(dw.canPlayType("audio/x-m4a;") || dw.canPlayType("audio/m4a;") || dw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(dw.canPlayType("audio/x-m4b;") || dw.canPlayType("audio/m4b;") || dw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(dw.canPlayType("audio/x-mp4;") || dw.canPlayType("audio/mp4;") || dw.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Sw || !dw.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Sw || !dw.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!dw.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(dw.canPlayType("audio/x-flac;") || dw.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ww
        },
        _unlockAudio: function() {
          var ww = this || ow;
          if (!ww._audioUnlocked && ww.ctx) {
            ww._audioUnlocked = !1, ww.autoUnlock = !1, ww._mobileUnloaded || 44100 === ww.ctx.sampleRate || (ww._mobileUnloaded = !0, ww.unload()), ww._scratchBuffer = ww.ctx.createBuffer(1, 1, 22050);
            var dw = function(xw) {
              for (; ww._html5AudioPool.length < ww.html5PoolSize;) try {
                var sw = new Audio;
                sw._unlocked = !0, ww._releaseHtml5Audio(sw)
              } catch (xw) {
                ww.noAudio = !0;
                break
              }
              for (var Kw = 0; Kw < ww._howls.length; Kw++)
                if (!ww._howls[Kw]._webAudio)
                  for (var ow = ww._howls[Kw]._getSoundIds(), vw = 0; vw < ow.length; vw++) {
                    var Ow = ww._howls[Kw]._soundById(ow[vw]);
                    Ow && Ow._node && !Ow._node._unlocked && (Ow._node._unlocked = !0, Ow._node.load())
                  }
              ww._autoResume();
              var Ww = ww.ctx.createBufferSource();
              Ww.buffer = ww._scratchBuffer, Ww.connect(ww.ctx.destination), "undefined" === typeof Ww.start ? Ww.noteOn(0) : Ww.start(0), "function" === typeof ww.ctx.resume && ww.ctx.resume(), Ww.onended = function() {
                Ww.disconnect(0), ww._audioUnlocked = !0, document.removeEventListener("touchstart", dw, !0), document.removeEventListener("touchend", dw, !0), document.removeEventListener("click", dw, !0), document.removeEventListener("keydown", dw, !0);
                for (var xw = 0; xw < ww._howls.length; xw++) ww._howls[xw]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", dw, !0), document.addEventListener("touchend", dw, !0), document.addEventListener("click", dw, !0), document.addEventListener("keydown", dw, !0), ww
          }
        },
        _obtainHtml5Audio: function() {
          var ww = this || ow;
          if (ww._html5AudioPool.length) return ww._html5AudioPool.pop();
          var dw = (new Audio).play();
          return dw && "undefined" !== typeof Promise && (dw instanceof Promise || "function" === typeof dw.then) && dw.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ww) {
          var dw = this || ow;
          return ww._unlocked && dw._html5AudioPool.push(ww), dw
        },
        _autoSuspend: function() {
          var ww = this;
          if (ww.autoSuspend && ww.ctx && "undefined" !== typeof ww.ctx.suspend && ow.usingWebAudio) {
            for (var dw = 0; dw < ww._howls.length; dw++)
              if (ww._howls[dw]._webAudio)
                for (var xw = 0; xw < ww._howls[dw]._sounds.length; xw++)
                  if (!ww._howls[dw]._sounds[xw]._paused) return ww;
            return ww._suspendTimer && clearTimeout(ww._suspendTimer), ww._suspendTimer = setTimeout((function() {
              if (ww.autoSuspend) {
                ww._suspendTimer = null, ww.state = "suspending";
                var dw = function() {
                  ww.state = "suspended", ww._resumeAfterSuspend && (delete ww._resumeAfterSuspend, ww._autoResume())
                };
                ww.ctx.suspend().then(dw, dw)
              }
            }), 3e4), ww
          }
        },
        _autoResume: function() {
          var ww = this;
          if (ww.ctx && "undefined" !== typeof ww.ctx.resume && ow.usingWebAudio) return "running" === ww.state && "interrupted" !== ww.ctx.state && ww._suspendTimer ? (clearTimeout(ww._suspendTimer), ww._suspendTimer = null) : "suspended" === ww.state || "running" === ww.state && "interrupted" === ww.ctx.state ? (ww.ctx.resume().then((function() {
            ww.state = "running";
            for (var dw = 0; dw < ww._howls.length; dw++) ww._howls[dw]._emit("resume")
          })), ww._suspendTimer && (clearTimeout(ww._suspendTimer), ww._suspendTimer = null)) : "suspending" === ww.state && (ww._resumeAfterSuspend = !0), ww
        }
      };
      var ow = new Kw,
        vw = function(ww) {
          ww.src && 0 !== ww.src.length ? this.init(ww) : console.error("An array of source files must be passed with any new Howl.")
        };
      vw.prototype = {
        init: function(ww) {
          var dw = this;
          return ow.ctx || mw(), dw._autoplay = ww.autoplay || !1, dw._format = "string" !== typeof ww.format ? ww.format : [ww.format], dw._html5 = ww.html5 || !1, dw._muted = ww.mute || !1, dw._loop = ww.loop || !1, dw._pool = ww.pool || 5, dw._preload = "boolean" !== typeof ww.preload && "metadata" !== ww.preload || ww.preload, dw._rate = ww.rate || 1, dw._sprite = ww.sprite || {}, dw._src = "string" !== typeof ww.src ? ww.src : [ww.src], dw._volume = void 0 !== ww.volume ? ww.volume : 1, dw._xhr = {
            method: ww.xhr && ww.xhr.method ? ww.xhr.method : "GET",
            headers: ww.xhr && ww.xhr.headers ? ww.xhr.headers : null,
            withCredentials: !(!ww.xhr || !ww.xhr.withCredentials) && ww.xhr.withCredentials
          }, dw._duration = 0, dw._state = "unloaded", dw._sounds = [], dw._endTimers = {}, dw._queue = [], dw._playLock = !1, dw._onend = ww.onend ? [{
            fn: ww.onend
          }] : [], dw._onfade = ww.onfade ? [{
            fn: ww.onfade
          }] : [], dw._onload = ww.onload ? [{
            fn: ww.onload
          }] : [], dw._onloaderror = ww.onloaderror ? [{
            fn: ww.onloaderror
          }] : [], dw._onplayerror = ww.onplayerror ? [{
            fn: ww.onplayerror
          }] : [], dw._onpause = ww.onpause ? [{
            fn: ww.onpause
          }] : [], dw._onplay = ww.onplay ? [{
            fn: ww.onplay
          }] : [], dw._onstop = ww.onstop ? [{
            fn: ww.onstop
          }] : [], dw._onmute = ww.onmute ? [{
            fn: ww.onmute
          }] : [], dw._onvolume = ww.onvolume ? [{
            fn: ww.onvolume
          }] : [], dw._onrate = ww.onrate ? [{
            fn: ww.onrate
          }] : [], dw._onseek = ww.onseek ? [{
            fn: ww.onseek
          }] : [], dw._onunlock = ww.onunlock ? [{
            fn: ww.onunlock
          }] : [], dw._onresume = [], dw._webAudio = ow.usingWebAudio && !dw._html5, "undefined" !== typeof ow.ctx && ow.ctx && ow.autoUnlock && ow._unlockAudio(), ow._howls.push(dw), dw._autoplay && dw._queue.push({
            event: "play",
            action: function() {
              dw.play()
            }
          }), dw._preload && "none" !== dw._preload && dw.load(), dw
        },
        load: function() {
          var ww = this,
            dw = null;
          if (ow.noAudio) ww._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ww._src && (ww._src = [ww._src]);
            for (var xw = 0; xw < ww._src.length; xw++) {
              var sw, Kw;
              if (ww._format && ww._format[xw]) sw = ww._format[xw];
              else {
                if ("string" !== typeof(Kw = ww._src[xw])) {
                  ww._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(sw = /^data:audio\/([^;,]+);/i.exec(Kw)) || (sw = /\.([^.]+)$/.exec(Kw.split("?", 1)[0])), sw && (sw = sw[1].toLowerCase())
              }
              if (sw || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), sw && ow.codecs(sw)) {
                dw = ww._src[xw];
                break
              }
            }
            if (dw) return ww._src = dw, ww._state = "loading", "https:" === window.location.protocol && "http:" === dw.slice(0, 5) && (ww._html5 = !0, ww._webAudio = !1), new Ow(ww), ww._webAudio && Sw(ww), ww;
            ww._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ww, dw) {
          var xw = this,
            sw = null;
          if ("number" === typeof ww) sw = ww, ww = null;
          else {
            if ("string" === typeof ww && "loaded" === xw._state && !xw._sprite[ww]) return null;
            if ("undefined" === typeof ww && (ww = "__default", !xw._playLock)) {
              for (var Kw = 0, vw = 0; vw < xw._sounds.length; vw++) xw._sounds[vw]._paused && !xw._sounds[vw]._ended && (Kw++, sw = xw._sounds[vw]._id);
              1 === Kw ? ww = null : sw = null
            }
          }
          var Ow = sw ? xw._soundById(sw) : xw._inactiveSound();
          if (!Ow) return null;
          if (sw && !ww && (ww = Ow._sprite || "__default"), "loaded" !== xw._state) {
            Ow._sprite = ww, Ow._ended = !1;
            var Ww = Ow._id;
            return xw._queue.push({
              event: "play",
              action: function() {
                xw.play(Ww)
              }
            }), Ww
          }
          if (sw && !Ow._paused) return dw || xw._loadQueue("play"), Ow._id;
          xw._webAudio && ow._autoResume();
          var Sw = Math.max(0, Ow._seek > 0 ? Ow._seek : xw._sprite[ww][0] / 1e3),
            Cw = Math.max(0, (xw._sprite[ww][0] + xw._sprite[ww][1]) / 1e3 - Sw),
            Hw = 1e3 * Cw / Math.abs(Ow._rate),
            bw = xw._sprite[ww][0] / 1e3,
            mw = (xw._sprite[ww][0] + xw._sprite[ww][1]) / 1e3;
          Ow._sprite = ww, Ow._ended = !1;
          var Dw = function() {
            Ow._paused = !1, Ow._seek = Sw, Ow._start = bw, Ow._stop = mw, Ow._loop = !(!Ow._loop && !xw._sprite[ww][2])
          };
          if (!(Sw >= mw)) {
            var Yw = Ow._node;
            if (xw._webAudio) {
              var tw = function() {
                xw._playLock = !1, Dw(), xw._refreshBuffer(Ow);
                var ww = Ow._muted || xw._muted ? 0 : Ow._volume;
                Yw.gain.setValueAtTime(ww, ow.ctx.currentTime), Ow._playStart = ow.ctx.currentTime, "undefined" === typeof Yw.bufferSource.start ? Ow._loop ? Yw.bufferSource.noteGrainOn(0, Sw, 86400) : Yw.bufferSource.noteGrainOn(0, Sw, Cw) : Ow._loop ? Yw.bufferSource.start(0, Sw, 86400) : Yw.bufferSource.start(0, Sw, Cw), Hw !== 1 / 0 && (xw._endTimers[Ow._id] = setTimeout(xw._ended.bind(xw, Ow), Hw)), dw || setTimeout((function() {
                  xw._emit("play", Ow._id), xw._loadQueue()
                }), 0)
              };
              "running" === ow.state && "interrupted" !== ow.ctx.state ? tw() : (xw._playLock = !0, xw.once("resume", tw), xw._clearTimer(Ow._id))
            } else {
              var Mw = function() {
                Yw.currentTime = Sw, Yw.muted = Ow._muted || xw._muted || ow._muted || Yw.muted, Yw.volume = Ow._volume * ow.volume(), Yw.playbackRate = Ow._rate;
                try {
                  var sw = Yw.play();
                  if (sw && "undefined" !== typeof Promise && (sw instanceof Promise || "function" === typeof sw.then) ? (xw._playLock = !0, Dw(), sw.then((function() {
                      xw._playLock = !1, Yw._unlocked = !0, dw ? xw._loadQueue() : xw._emit("play", Ow._id)
                    })).catch((function() {
                      xw._playLock = !1, xw._emit("playerror", Ow._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Ow._ended = !0, Ow._paused = !0
                    }))) : dw || (xw._playLock = !1, Dw(), xw._emit("play", Ow._id)), Yw.playbackRate = Ow._rate, Yw.paused) return void xw._emit("playerror", Ow._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ww || Ow._loop ? xw._endTimers[Ow._id] = setTimeout(xw._ended.bind(xw, Ow), Hw) : (xw._endTimers[Ow._id] = function() {
                    xw._ended(Ow), Yw.removeEventListener("ended", xw._endTimers[Ow._id], !1)
                  }, Yw.addEventListener("ended", xw._endTimers[Ow._id], !1))
                } catch (Kw) {
                  xw._emit("playerror", Ow._id, Kw)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Yw.src && (Yw.src = xw._src, Yw.load());
              var nw = window && window.ejecta || !Yw.readyState && ow._navigator.isCocoonJS;
              if (Yw.readyState >= 3 || nw) Mw();
              else {
                xw._playLock = !0, xw._state = "loading";
                var Vw = function() {
                  xw._state = "loaded", Mw(), Yw.removeEventListener(ow._canPlayEvent, Vw, !1)
                };
                Yw.addEventListener(ow._canPlayEvent, Vw, !1), xw._clearTimer(Ow._id)
              }
            }
            return Ow._id
          }
          xw._ended(Ow)
        },
        pause: function(ww) {
          var dw = this;
          if ("loaded" !== dw._state || dw._playLock) return dw._queue.push({
            event: "pause",
            action: function() {
              dw.pause(ww)
            }
          }), dw;
          for (var xw = dw._getSoundIds(ww), sw = 0; sw < xw.length; sw++) {
            dw._clearTimer(xw[sw]);
            var Kw = dw._soundById(xw[sw]);
            if (Kw && !Kw._paused && (Kw._seek = dw.seek(xw[sw]), Kw._rateSeek = 0, Kw._paused = !0, dw._stopFade(xw[sw]), Kw._node))
              if (dw._webAudio) {
                if (!Kw._node.bufferSource) continue;
                "undefined" === typeof Kw._node.bufferSource.stop ? Kw._node.bufferSource.noteOff(0) : Kw._node.bufferSource.stop(0), dw._cleanBuffer(Kw._node)
              } else isNaN(Kw._node.duration) && Kw._node.duration !== 1 / 0 || Kw._node.pause();
            arguments[1] || dw._emit("pause", Kw ? Kw._id : null)
          }
          return dw
        },
        stop: function(ww, dw) {
          var xw = this;
          if ("loaded" !== xw._state || xw._playLock) return xw._queue.push({
            event: "stop",
            action: function() {
              xw.stop(ww)
            }
          }), xw;
          for (var sw = xw._getSoundIds(ww), Kw = 0; Kw < sw.length; Kw++) {
            xw._clearTimer(sw[Kw]);
            var ow = xw._soundById(sw[Kw]);
            ow && (ow._seek = ow._start || 0, ow._rateSeek = 0, ow._paused = !0, ow._ended = !0, xw._stopFade(sw[Kw]), ow._node && (xw._webAudio ? ow._node.bufferSource && ("undefined" === typeof ow._node.bufferSource.stop ? ow._node.bufferSource.noteOff(0) : ow._node.bufferSource.stop(0), xw._cleanBuffer(ow._node)) : isNaN(ow._node.duration) && ow._node.duration !== 1 / 0 || (ow._node.currentTime = ow._start || 0, ow._node.pause(), ow._node.duration === 1 / 0 && xw._clearSound(ow._node))), dw || xw._emit("stop", ow._id))
          }
          return xw
        },
        mute: function(ww, dw) {
          var xw = this;
          if ("loaded" !== xw._state || xw._playLock) return xw._queue.push({
            event: "mute",
            action: function() {
              xw.mute(ww, dw)
            }
          }), xw;
          if ("undefined" === typeof dw) {
            if ("boolean" !== typeof ww) return xw._muted;
            xw._muted = ww
          }
          for (var sw = xw._getSoundIds(dw), Kw = 0; Kw < sw.length; Kw++) {
            var vw = xw._soundById(sw[Kw]);
            vw && (vw._muted = ww, vw._interval && xw._stopFade(vw._id), xw._webAudio && vw._node ? vw._node.gain.setValueAtTime(ww ? 0 : vw._volume, ow.ctx.currentTime) : vw._node && (vw._node.muted = !!ow._muted || ww), xw._emit("mute", vw._id))
          }
          return xw
        },
        volume: function() {
          var ww, dw, xw, sw = this,
            Kw = arguments;
          if (0 === Kw.length) return sw._volume;
          if (1 === Kw.length || 2 === Kw.length && "undefined" === typeof Kw[1] ? sw._getSoundIds().indexOf(Kw[0]) >= 0 ? dw = parseInt(Kw[0], 10) : ww = parseFloat(Kw[0]) : Kw.length >= 2 && (ww = parseFloat(Kw[0]), dw = parseInt(Kw[1], 10)), !("undefined" !== typeof ww && ww >= 0 && ww <= 1)) return (xw = dw ? sw._soundById(dw) : sw._sounds[0]) ? xw._volume : 0;
          if ("loaded" !== sw._state || sw._playLock) return sw._queue.push({
            event: "volume",
            action: function() {
              sw.volume.apply(sw, Kw)
            }
          }), sw;
          "undefined" === typeof dw && (sw._volume = ww), dw = sw._getSoundIds(dw);
          for (var vw = 0; vw < dw.length; vw++)(xw = sw._soundById(dw[vw])) && (xw._volume = ww, Kw[2] || sw._stopFade(dw[vw]), sw._webAudio && xw._node && !xw._muted ? xw._node.gain.setValueAtTime(ww, ow.ctx.currentTime) : xw._node && !xw._muted && (xw._node.volume = ww * ow.volume()), sw._emit("volume", xw._id));
          return sw
        },
        fade: function(ww, dw, xw, sw) {
          var Kw = this;
          if ("loaded" !== Kw._state || Kw._playLock) return Kw._queue.push({
            event: "fade",
            action: function() {
              Kw.fade(ww, dw, xw, sw)
            }
          }), Kw;
          ww = Math.min(Math.max(0, parseFloat(ww)), 1), dw = Math.min(Math.max(0, parseFloat(dw)), 1), xw = parseFloat(xw), Kw.volume(ww, sw);
          for (var vw = Kw._getSoundIds(sw), Ow = 0; Ow < vw.length; Ow++) {
            var Ww = Kw._soundById(vw[Ow]);
            if (Ww) {
              if (sw || Kw._stopFade(vw[Ow]), Kw._webAudio && !Ww._muted) {
                var Sw = ow.ctx.currentTime,
                  Cw = Sw + xw / 1e3;
                Ww._volume = ww, Ww._node.gain.setValueAtTime(ww, Sw), Ww._node.gain.linearRampToValueAtTime(dw, Cw)
              }
              Kw._startFadeInterval(Ww, ww, dw, xw, vw[Ow], "undefined" === typeof sw)
            }
          }
          return Kw
        },
        _startFadeInterval: function(ww, dw, xw, sw, Kw, ow) {
          var vw = this,
            Ow = dw,
            Ww = xw - dw,
            Sw = Math.abs(Ww / .01),
            Cw = Math.max(4, Sw > 0 ? sw / Sw : sw),
            Hw = Date.now();
          ww._fadeTo = xw, ww._interval = setInterval((function() {
            var Kw = (Date.now() - Hw) / sw;
            Hw = Date.now(), Ow += Ww * Kw, Ow = Math.round(100 * Ow) / 100, Ow = Ww < 0 ? Math.max(xw, Ow) : Math.min(xw, Ow), vw._webAudio ? ww._volume = Ow : vw.volume(Ow, ww._id, !0), ow && (vw._volume = Ow), (xw < dw && Ow <= xw || xw > dw && Ow >= xw) && (clearInterval(ww._interval), ww._interval = null, ww._fadeTo = null, vw.volume(xw, ww._id), vw._emit("fade", ww._id))
          }), Cw)
        },
        _stopFade: function(ww) {
          var dw = this,
            xw = dw._soundById(ww);
          return xw && xw._interval && (dw._webAudio && xw._node.gain.cancelScheduledValues(ow.ctx.currentTime), clearInterval(xw._interval), xw._interval = null, dw.volume(xw._fadeTo, ww), xw._fadeTo = null, dw._emit("fade", ww)), dw
        },
        loop: function() {
          var ww, dw, xw, sw = this,
            Kw = arguments;
          if (0 === Kw.length) return sw._loop;
          if (1 === Kw.length) {
            if ("boolean" !== typeof Kw[0]) return !!(xw = sw._soundById(parseInt(Kw[0], 10))) && xw._loop;
            ww = Kw[0], sw._loop = ww
          } else 2 === Kw.length && (ww = Kw[0], dw = parseInt(Kw[1], 10));
          for (var ow = sw._getSoundIds(dw), vw = 0; vw < ow.length; vw++)(xw = sw._soundById(ow[vw])) && (xw._loop = ww, sw._webAudio && xw._node && xw._node.bufferSource && (xw._node.bufferSource.loop = ww, ww && (xw._node.bufferSource.loopStart = xw._start || 0, xw._node.bufferSource.loopEnd = xw._stop, sw.playing(ow[vw]) && (sw.pause(ow[vw], !0), sw.play(ow[vw], !0)))));
          return sw
        },
        rate: function() {
          var ww, dw, xw, sw = this,
            Kw = arguments;
          if (0 === Kw.length) dw = sw._sounds[0]._id;
          else if (1 === Kw.length) {
            sw._getSoundIds().indexOf(Kw[0]) >= 0 ? dw = parseInt(Kw[0], 10) : ww = parseFloat(Kw[0])
          } else 2 === Kw.length && (ww = parseFloat(Kw[0]), dw = parseInt(Kw[1], 10));
          if ("number" !== typeof ww) return (xw = sw._soundById(dw)) ? xw._rate : sw._rate;
          if ("loaded" !== sw._state || sw._playLock) return sw._queue.push({
            event: "rate",
            action: function() {
              sw.rate.apply(sw, Kw)
            }
          }), sw;
          "undefined" === typeof dw && (sw._rate = ww), dw = sw._getSoundIds(dw);
          for (var vw = 0; vw < dw.length; vw++)
            if (xw = sw._soundById(dw[vw])) {
              sw.playing(dw[vw]) && (xw._rateSeek = sw.seek(dw[vw]), xw._playStart = sw._webAudio ? ow.ctx.currentTime : xw._playStart), xw._rate = ww, sw._webAudio && xw._node && xw._node.bufferSource ? xw._node.bufferSource.playbackRate.setValueAtTime(ww, ow.ctx.currentTime) : xw._node && (xw._node.playbackRate = ww);
              var Ow = sw.seek(dw[vw]),
                Ww = 1e3 * ((sw._sprite[xw._sprite][0] + sw._sprite[xw._sprite][1]) / 1e3 - Ow) / Math.abs(xw._rate);
              !sw._endTimers[dw[vw]] && xw._paused || (sw._clearTimer(dw[vw]), sw._endTimers[dw[vw]] = setTimeout(sw._ended.bind(sw, xw), Ww)), sw._emit("rate", xw._id)
            } return sw
        },
        seek: function() {
          var ww, dw, xw = this,
            sw = arguments;
          if (0 === sw.length) xw._sounds.length && (dw = xw._sounds[0]._id);
          else if (1 === sw.length) {
            xw._getSoundIds().indexOf(sw[0]) >= 0 ? dw = parseInt(sw[0], 10) : xw._sounds.length && (dw = xw._sounds[0]._id, ww = parseFloat(sw[0]))
          } else 2 === sw.length && (ww = parseFloat(sw[0]), dw = parseInt(sw[1], 10));
          if ("undefined" === typeof dw) return 0;
          if ("number" === typeof ww && ("loaded" !== xw._state || xw._playLock)) return xw._queue.push({
            event: "seek",
            action: function() {
              xw.seek.apply(xw, sw)
            }
          }), xw;
          var Kw = xw._soundById(dw);
          if (Kw) {
            if (!("number" === typeof ww && ww >= 0)) {
              if (xw._webAudio) {
                var vw = xw.playing(dw) ? ow.ctx.currentTime - Kw._playStart : 0,
                  Ow = Kw._rateSeek ? Kw._rateSeek - Kw._seek : 0;
                return Kw._seek + (Ow + vw * Math.abs(Kw._rate))
              }
              return Kw._node.currentTime
            }
            var Ww = xw.playing(dw);
            Ww && xw.pause(dw, !0), Kw._seek = ww, Kw._ended = !1, xw._clearTimer(dw), xw._webAudio || !Kw._node || isNaN(Kw._node.duration) || (Kw._node.currentTime = ww);
            var Sw = function() {
              Ww && xw.play(dw, !0), xw._emit("seek", dw)
            };
            if (Ww && !xw._webAudio) {
              var Cw = function() {
                xw._playLock ? setTimeout(Cw, 0) : Sw()
              };
              setTimeout(Cw, 0)
            } else Sw()
          }
          return xw
        },
        playing: function(ww) {
          var dw = this;
          if ("number" === typeof ww) {
            var xw = dw._soundById(ww);
            return !!xw && !xw._paused
          }
          for (var sw = 0; sw < dw._sounds.length; sw++)
            if (!dw._sounds[sw]._paused) return !0;
          return !1
        },
        duration: function(ww) {
          var dw = this,
            xw = dw._duration,
            sw = dw._soundById(ww);
          return sw && (xw = dw._sprite[sw._sprite][1] / 1e3), xw
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ww = this, dw = ww._sounds, xw = 0; xw < dw.length; xw++) dw[xw]._paused || ww.stop(dw[xw]._id), ww._webAudio || (ww._clearSound(dw[xw]._node), dw[xw]._node.removeEventListener("error", dw[xw]._errorFn, !1), dw[xw]._node.removeEventListener(ow._canPlayEvent, dw[xw]._loadFn, !1), dw[xw]._node.removeEventListener("ended", dw[xw]._endFn, !1), ow._releaseHtml5Audio(dw[xw]._node)), delete dw[xw]._node, ww._clearTimer(dw[xw]._id);
          var sw = ow._howls.indexOf(ww);
          sw >= 0 && ow._howls.splice(sw, 1);
          var Kw = !0;
          for (xw = 0; xw < ow._howls.length; xw++)
            if (ow._howls[xw]._src === ww._src || ww._src.indexOf(ow._howls[xw]._src) >= 0) {
              Kw = !1;
              break
            } return Ww && Kw && delete Ww[ww._src], ow.noAudio = !1, ww._state = "unloaded", ww._sounds = [], ww = null, null
        },
        on: function(ww, dw, xw, sw) {
          var Kw = this["_on" + ww];
          return "function" === typeof dw && Kw.push(sw ? {
            id: xw,
            fn: dw,
            once: sw
          } : {
            id: xw,
            fn: dw
          }), this
        },
        off: function(ww, dw, xw) {
          var sw = this,
            Kw = sw["_on" + ww],
            ow = 0;
          if ("number" === typeof dw && (xw = dw, dw = null), dw || xw)
            for (ow = 0; ow < Kw.length; ow++) {
              var vw = xw === Kw[ow].id;
              if (dw === Kw[ow].fn && vw || !dw && vw) {
                Kw.splice(ow, 1);
                break
              }
            } else if (ww) sw["_on" + ww] = [];
            else {
              var Ow = Object.keys(sw);
              for (ow = 0; ow < Ow.length; ow++) 0 === Ow[ow].indexOf("_on") && Array.isArray(sw[Ow[ow]]) && (sw[Ow[ow]] = [])
            } return sw
        },
        once: function(ww, dw, xw) {
          return this.on(ww, dw, xw, 1), this
        },
        _emit: function(ww, dw, xw) {
          for (var sw = this, Kw = sw["_on" + ww], ow = Kw.length - 1; ow >= 0; ow--) Kw[ow].id && Kw[ow].id !== dw && "load" !== ww || (setTimeout(function(ww) {
            ww.call(this, dw, xw)
          }.bind(sw, Kw[ow].fn), 0), Kw[ow].once && sw.off(ww, Kw[ow].fn, Kw[ow].id));
          return sw._loadQueue(ww), sw
        },
        _loadQueue: function(ww) {
          var dw = this;
          if (dw._queue.length > 0) {
            var xw = dw._queue[0];
            xw.event === ww && (dw._queue.shift(), dw._loadQueue()), ww || xw.action()
          }
          return dw
        },
        _ended: function(ww) {
          var dw = this,
            xw = ww._sprite;
          if (!dw._webAudio && ww._node && !ww._node.paused && !ww._node.ended && ww._node.currentTime < ww._stop) return setTimeout(dw._ended.bind(dw, ww), 100), dw;
          var sw = !(!ww._loop && !dw._sprite[xw][2]);
          if (dw._emit("end", ww._id), !dw._webAudio && sw && dw.stop(ww._id, !0).play(ww._id), dw._webAudio && sw) {
            dw._emit("play", ww._id), ww._seek = ww._start || 0, ww._rateSeek = 0, ww._playStart = ow.ctx.currentTime;
            var Kw = 1e3 * (ww._stop - ww._start) / Math.abs(ww._rate);
            dw._endTimers[ww._id] = setTimeout(dw._ended.bind(dw, ww), Kw)
          }
          return dw._webAudio && !sw && (ww._paused = !0, ww._ended = !0, ww._seek = ww._start || 0, ww._rateSeek = 0, dw._clearTimer(ww._id), dw._cleanBuffer(ww._node), ow._autoSuspend()), dw._webAudio || sw || dw.stop(ww._id, !0), dw
        },
        _clearTimer: function(ww) {
          var dw = this;
          if (dw._endTimers[ww]) {
            if ("function" !== typeof dw._endTimers[ww]) clearTimeout(dw._endTimers[ww]);
            else {
              var xw = dw._soundById(ww);
              xw && xw._node && xw._node.removeEventListener("ended", dw._endTimers[ww], !1)
            }
            delete dw._endTimers[ww]
          }
          return dw
        },
        _soundById: function(ww) {
          for (var dw = this, xw = 0; xw < dw._sounds.length; xw++)
            if (ww === dw._sounds[xw]._id) return dw._sounds[xw];
          return null
        },
        _inactiveSound: function() {
          var ww = this;
          ww._drain();
          for (var dw = 0; dw < ww._sounds.length; dw++)
            if (ww._sounds[dw]._ended) return ww._sounds[dw].reset();
          return new Ow(ww)
        },
        _drain: function() {
          var ww = this,
            dw = ww._pool,
            xw = 0,
            sw = 0;
          if (!(ww._sounds.length < dw)) {
            for (sw = 0; sw < ww._sounds.length; sw++) ww._sounds[sw]._ended && xw++;
            for (sw = ww._sounds.length - 1; sw >= 0; sw--) {
              if (xw <= dw) return;
              ww._sounds[sw]._ended && (ww._webAudio && ww._sounds[sw]._node && ww._sounds[sw]._node.disconnect(0), ww._sounds.splice(sw, 1), xw--)
            }
          }
        },
        _getSoundIds: function(ww) {
          if ("undefined" === typeof ww) {
            for (var dw = [], xw = 0; xw < this._sounds.length; xw++) dw.push(this._sounds[xw]._id);
            return dw
          }
          return [ww]
        },
        _refreshBuffer: function(ww) {
          return ww._node.bufferSource = ow.ctx.createBufferSource(), ww._node.bufferSource.buffer = Ww[this._src], ww._panner ? ww._node.bufferSource.connect(ww._panner) : ww._node.bufferSource.connect(ww._node), ww._node.bufferSource.loop = ww._loop, ww._loop && (ww._node.bufferSource.loopStart = ww._start || 0, ww._node.bufferSource.loopEnd = ww._stop || 0), ww._node.bufferSource.playbackRate.setValueAtTime(ww._rate, ow.ctx.currentTime), this
        },
        _cleanBuffer: function(ww) {
          var dw = ow._navigator && ow._navigator.vendor.indexOf("Apple") >= 0;
          if (ow._scratchBuffer && ww.bufferSource && (ww.bufferSource.onended = null, ww.bufferSource.disconnect(0), dw)) try {
            ww.bufferSource.buffer = ow._scratchBuffer
          } catch (xw) {}
          return ww.bufferSource = null, this
        },
        _clearSound: function(ww) {
          /MSIE |Trident\//.test(ow._navigator && ow._navigator.userAgent) || (ww.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Ow = function(ww) {
        this._parent = ww, this.init()
      };
      Ow.prototype = {
        init: function() {
          var ww = this,
            dw = ww._parent;
          return ww._muted = dw._muted, ww._loop = dw._loop, ww._volume = dw._volume, ww._rate = dw._rate, ww._seek = 0, ww._paused = !0, ww._ended = !0, ww._sprite = "__default", ww._id = ++ow._counter, dw._sounds.push(ww), ww.create(), ww
        },
        create: function() {
          var ww = this,
            dw = ww._parent,
            xw = ow._muted || ww._muted || ww._parent._muted ? 0 : ww._volume;
          return dw._webAudio ? (ww._node = "undefined" === typeof ow.ctx.createGain ? ow.ctx.createGainNode() : ow.ctx.createGain(), ww._node.gain.setValueAtTime(xw, ow.ctx.currentTime), ww._node.paused = !0, ww._node.connect(ow.masterGain)) : ow.noAudio || (ww._node = ow._obtainHtml5Audio(), ww._errorFn = ww._errorListener.bind(ww), ww._node.addEventListener("error", ww._errorFn, !1), ww._loadFn = ww._loadListener.bind(ww), ww._node.addEventListener(ow._canPlayEvent, ww._loadFn, !1), ww._endFn = ww._endListener.bind(ww), ww._node.addEventListener("ended", ww._endFn, !1), ww._node.src = dw._src, ww._node.preload = !0 === dw._preload ? "auto" : dw._preload, ww._node.volume = xw * ow.volume(), ww._node.load()), ww
        },
        reset: function() {
          var ww = this,
            dw = ww._parent;
          return ww._muted = dw._muted, ww._loop = dw._loop, ww._volume = dw._volume, ww._rate = dw._rate, ww._seek = 0, ww._rateSeek = 0, ww._paused = !0, ww._ended = !0, ww._sprite = "__default", ww._id = ++ow._counter, ww
        },
        _errorListener: function() {
          var ww = this;
          ww._parent._emit("loaderror", ww._id, ww._node.error ? ww._node.error.code : 0), ww._node.removeEventListener("error", ww._errorFn, !1)
        },
        _loadListener: function() {
          var ww = this,
            dw = ww._parent;
          dw._duration = Math.ceil(10 * ww._node.duration) / 10, 0 === Object.keys(dw._sprite).length && (dw._sprite = {
            __default: [0, 1e3 * dw._duration]
          }), "loaded" !== dw._state && (dw._state = "loaded", dw._emit("load"), dw._loadQueue()), ww._node.removeEventListener(ow._canPlayEvent, ww._loadFn, !1)
        },
        _endListener: function() {
          var ww = this,
            dw = ww._parent;
          dw._duration === 1 / 0 && (dw._duration = Math.ceil(10 * ww._node.duration) / 10, dw._sprite.__default[1] === 1 / 0 && (dw._sprite.__default[1] = 1e3 * dw._duration), dw._ended(ww)), ww._node.removeEventListener("ended", ww._endFn, !1)
        }
      };
      var Ww = {},
        Sw = function(ww) {
          var dw = ww._src;
          if (Ww[dw]) return ww._duration = Ww[dw].duration, void bw(ww);
          if (/^data:[^;]+;base64,/.test(dw)) {
            for (var xw = atob(dw.split(",")[1]), sw = new Uint8Array(xw.length), Kw = 0; Kw < xw.length; ++Kw) sw[Kw] = xw.charCodeAt(Kw);
            Hw(sw.buffer, ww)
          } else {
            var ow = new XMLHttpRequest;
            ow.open(ww._xhr.method, dw, !0), ow.withCredentials = ww._xhr.withCredentials, ow.responseType = "arraybuffer", ww._xhr.headers && Object.keys(ww._xhr.headers).forEach((function(dw) {
              ow.setRequestHeader(dw, ww._xhr.headers[dw])
            })), ow.onload = function() {
              var dw = (ow.status + "")[0];
              "0" === dw || "2" === dw || "3" === dw ? Hw(ow.response, ww) : ww._emit("loaderror", null, "Failed loading audio file with status: " + ow.status + ".")
            }, ow.onerror = function() {
              ww._webAudio && (ww._html5 = !0, ww._webAudio = !1, ww._sounds = [], delete Ww[dw], ww.load())
            }, Cw(ow)
          }
        },
        Cw = function(ww) {
          try {
            ww.send()
          } catch (dw) {
            ww.onerror()
          }
        },
        Hw = function(ww, dw) {
          var xw = function() {
              dw._emit("loaderror", null, "Decoding audio data failed.")
            },
            sw = function(ww) {
              ww && dw._sounds.length > 0 ? (Ww[dw._src] = ww, bw(dw, ww)) : xw()
            };
          "undefined" !== typeof Promise && 1 === ow.ctx.decodeAudioData.length ? ow.ctx.decodeAudioData(ww).then(sw).catch(xw) : ow.ctx.decodeAudioData(ww, sw, xw)
        },
        bw = function(ww, dw) {
          dw && !ww._duration && (ww._duration = dw.duration), 0 === Object.keys(ww._sprite).length && (ww._sprite = {
            __default: [0, 1e3 * ww._duration]
          }), "loaded" !== ww._state && (ww._state = "loaded", ww._emit("load"), ww._loadQueue())
        },
        mw = function() {
          if (ow.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? ow.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? ow.ctx = new webkitAudioContext : ow.usingWebAudio = !1
            } catch (Kw) {
              ow.usingWebAudio = !1
            }
            ow.ctx || (ow.usingWebAudio = !1);
            var ww = /iP(hone|od|ad)/.test(ow._navigator && ow._navigator.platform),
              dw = ow._navigator && ow._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              xw = dw ? parseInt(dw[1], 10) : null;
            if (ww && xw && xw < 9) {
              var sw = /safari/.test(ow._navigator && ow._navigator.userAgent.toLowerCase());
              ow._navigator && !sw && (ow.usingWebAudio = !1)
            }
            ow.usingWebAudio && (ow.masterGain = "undefined" === typeof ow.ctx.createGain ? ow.ctx.createGainNode() : ow.ctx.createGain(), ow.masterGain.gain.setValueAtTime(ow._muted ? 0 : ow._volume, ow.ctx.currentTime), ow.masterGain.connect(ow.ctx.destination)), ow._setup()
          }
        };
      void 0 === (sw = function() {
        return {
          Howler: ow,
          Howl: vw
        }
      }.apply(dw, [])) || (ww.exports = sw), dw.Howler = ow, dw.Howl = vw, "undefined" !== typeof xw.g ? (xw.g.HowlerGlobal = Kw, xw.g.Howler = ow, xw.g.Howl = vw, xw.g.Sound = Ow) : "undefined" !== typeof window && (window.HowlerGlobal = Kw, window.Howler = ow, window.Howl = vw, window.Sound = Ow)
    }(),
    function() {
      var ww;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ww) {
        var dw = this;
        if (!dw.ctx || !dw.ctx.listener) return dw;
        for (var xw = dw._howls.length - 1; xw >= 0; xw--) dw._howls[xw].stereo(ww);
        return dw
      }, HowlerGlobal.prototype.pos = function(ww, dw, xw) {
        var sw = this;
        return sw.ctx && sw.ctx.listener ? (dw = "number" !== typeof dw ? sw._pos[1] : dw, xw = "number" !== typeof xw ? sw._pos[2] : xw, "number" !== typeof ww ? sw._pos : (sw._pos = [ww, dw, xw], "undefined" !== typeof sw.ctx.listener.positionX ? (sw.ctx.listener.positionX.setTargetAtTime(sw._pos[0], Howler.ctx.currentTime, .1), sw.ctx.listener.positionY.setTargetAtTime(sw._pos[1], Howler.ctx.currentTime, .1), sw.ctx.listener.positionZ.setTargetAtTime(sw._pos[2], Howler.ctx.currentTime, .1)) : sw.ctx.listener.setPosition(sw._pos[0], sw._pos[1], sw._pos[2]), sw)) : sw
      }, HowlerGlobal.prototype.orientation = function(ww, dw, xw, sw, Kw, ow) {
        var vw = this;
        if (!vw.ctx || !vw.ctx.listener) return vw;
        var Ow = vw._orientation;
        return dw = "number" !== typeof dw ? Ow[1] : dw, xw = "number" !== typeof xw ? Ow[2] : xw, sw = "number" !== typeof sw ? Ow[3] : sw, Kw = "number" !== typeof Kw ? Ow[4] : Kw, ow = "number" !== typeof ow ? Ow[5] : ow, "number" !== typeof ww ? Ow : (vw._orientation = [ww, dw, xw, sw, Kw, ow], "undefined" !== typeof vw.ctx.listener.forwardX ? (vw.ctx.listener.forwardX.setTargetAtTime(ww, Howler.ctx.currentTime, .1), vw.ctx.listener.forwardY.setTargetAtTime(dw, Howler.ctx.currentTime, .1), vw.ctx.listener.forwardZ.setTargetAtTime(xw, Howler.ctx.currentTime, .1), vw.ctx.listener.upX.setTargetAtTime(sw, Howler.ctx.currentTime, .1), vw.ctx.listener.upY.setTargetAtTime(Kw, Howler.ctx.currentTime, .1), vw.ctx.listener.upZ.setTargetAtTime(ow, Howler.ctx.currentTime, .1)) : vw.ctx.listener.setOrientation(ww, dw, xw, sw, Kw, ow), vw)
      }, Howl.prototype.init = (ww = Howl.prototype.init, function(dw) {
        var xw = this;
        return xw._orientation = dw.orientation || [1, 0, 0], xw._stereo = dw.stereo || null, xw._pos = dw.pos || null, xw._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof dw.coneInnerAngle ? dw.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof dw.coneOuterAngle ? dw.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof dw.coneOuterGain ? dw.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof dw.distanceModel ? dw.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof dw.maxDistance ? dw.maxDistance : 1e4,
          panningModel: "undefined" !== typeof dw.panningModel ? dw.panningModel : "HRTF",
          refDistance: "undefined" !== typeof dw.refDistance ? dw.refDistance : 1,
          rolloffFactor: "undefined" !== typeof dw.rolloffFactor ? dw.rolloffFactor : 1
        }, xw._onstereo = dw.onstereo ? [{
          fn: dw.onstereo
        }] : [], xw._onpos = dw.onpos ? [{
          fn: dw.onpos
        }] : [], xw._onorientation = dw.onorientation ? [{
          fn: dw.onorientation
        }] : [], ww.call(this, dw)
      }), Howl.prototype.stereo = function(ww, xw) {
        var sw = this;
        if (!sw._webAudio) return sw;
        if ("loaded" !== sw._state) return sw._queue.push({
          event: "stereo",
          action: function() {
            sw.stereo(ww, xw)
          }
        }), sw;
        var Kw = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof xw) {
          if ("number" !== typeof ww) return sw._stereo;
          sw._stereo = ww, sw._pos = [ww, 0, 0]
        }
        for (var ow = sw._getSoundIds(xw), vw = 0; vw < ow.length; vw++) {
          var Ow = sw._soundById(ow[vw]);
          if (Ow) {
            if ("number" !== typeof ww) return Ow._stereo;
            Ow._stereo = ww, Ow._pos = [ww, 0, 0], Ow._node && (Ow._pannerAttr.panningModel = "equalpower", Ow._panner && Ow._panner.pan || dw(Ow, Kw), "spatial" === Kw ? "undefined" !== typeof Ow._panner.positionX ? (Ow._panner.positionX.setValueAtTime(ww, Howler.ctx.currentTime), Ow._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Ow._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Ow._panner.setPosition(ww, 0, 0) : Ow._panner.pan.setValueAtTime(ww, Howler.ctx.currentTime)), sw._emit("stereo", Ow._id)
          }
        }
        return sw
      }, Howl.prototype.pos = function(ww, xw, sw, Kw) {
        var ow = this;
        if (!ow._webAudio) return ow;
        if ("loaded" !== ow._state) return ow._queue.push({
          event: "pos",
          action: function() {
            ow.pos(ww, xw, sw, Kw)
          }
        }), ow;
        if (xw = "number" !== typeof xw ? 0 : xw, sw = "number" !== typeof sw ? -.5 : sw, "undefined" === typeof Kw) {
          if ("number" !== typeof ww) return ow._pos;
          ow._pos = [ww, xw, sw]
        }
        for (var vw = ow._getSoundIds(Kw), Ow = 0; Ow < vw.length; Ow++) {
          var Ww = ow._soundById(vw[Ow]);
          if (Ww) {
            if ("number" !== typeof ww) return Ww._pos;
            Ww._pos = [ww, xw, sw], Ww._node && (Ww._panner && !Ww._panner.pan || dw(Ww, "spatial"), "undefined" !== typeof Ww._panner.positionX ? (Ww._panner.positionX.setValueAtTime(ww, Howler.ctx.currentTime), Ww._panner.positionY.setValueAtTime(xw, Howler.ctx.currentTime), Ww._panner.positionZ.setValueAtTime(sw, Howler.ctx.currentTime)) : Ww._panner.setPosition(ww, xw, sw)), ow._emit("pos", Ww._id)
          }
        }
        return ow
      }, Howl.prototype.orientation = function(ww, xw, sw, Kw) {
        var ow = this;
        if (!ow._webAudio) return ow;
        if ("loaded" !== ow._state) return ow._queue.push({
          event: "orientation",
          action: function() {
            ow.orientation(ww, xw, sw, Kw)
          }
        }), ow;
        if (xw = "number" !== typeof xw ? ow._orientation[1] : xw, sw = "number" !== typeof sw ? ow._orientation[2] : sw, "undefined" === typeof Kw) {
          if ("number" !== typeof ww) return ow._orientation;
          ow._orientation = [ww, xw, sw]
        }
        for (var vw = ow._getSoundIds(Kw), Ow = 0; Ow < vw.length; Ow++) {
          var Ww = ow._soundById(vw[Ow]);
          if (Ww) {
            if ("number" !== typeof ww) return Ww._orientation;
            Ww._orientation = [ww, xw, sw], Ww._node && (Ww._panner || (Ww._pos || (Ww._pos = ow._pos || [0, 0, -.5]), dw(Ww, "spatial")), "undefined" !== typeof Ww._panner.orientationX ? (Ww._panner.orientationX.setValueAtTime(ww, Howler.ctx.currentTime), Ww._panner.orientationY.setValueAtTime(xw, Howler.ctx.currentTime), Ww._panner.orientationZ.setValueAtTime(sw, Howler.ctx.currentTime)) : Ww._panner.setOrientation(ww, xw, sw)), ow._emit("orientation", Ww._id)
          }
        }
        return ow
      }, Howl.prototype.pannerAttr = function() {
        var ww, xw, sw, Kw = this,
          ow = arguments;
        if (!Kw._webAudio) return Kw;
        if (0 === ow.length) return Kw._pannerAttr;
        if (1 === ow.length) {
          if ("object" !== typeof ow[0]) return (sw = Kw._soundById(parseInt(ow[0], 10))) ? sw._pannerAttr : Kw._pannerAttr;
          ww = ow[0], "undefined" === typeof xw && (ww.pannerAttr || (ww.pannerAttr = {
            coneInnerAngle: ww.coneInnerAngle,
            coneOuterAngle: ww.coneOuterAngle,
            coneOuterGain: ww.coneOuterGain,
            distanceModel: ww.distanceModel,
            maxDistance: ww.maxDistance,
            refDistance: ww.refDistance,
            rolloffFactor: ww.rolloffFactor,
            panningModel: ww.panningModel
          }), Kw._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ww.pannerAttr.coneInnerAngle ? ww.pannerAttr.coneInnerAngle : Kw._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ww.pannerAttr.coneOuterAngle ? ww.pannerAttr.coneOuterAngle : Kw._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ww.pannerAttr.coneOuterGain ? ww.pannerAttr.coneOuterGain : Kw._coneOuterGain,
            distanceModel: "undefined" !== typeof ww.pannerAttr.distanceModel ? ww.pannerAttr.distanceModel : Kw._distanceModel,
            maxDistance: "undefined" !== typeof ww.pannerAttr.maxDistance ? ww.pannerAttr.maxDistance : Kw._maxDistance,
            refDistance: "undefined" !== typeof ww.pannerAttr.refDistance ? ww.pannerAttr.refDistance : Kw._refDistance,
            rolloffFactor: "undefined" !== typeof ww.pannerAttr.rolloffFactor ? ww.pannerAttr.rolloffFactor : Kw._rolloffFactor,
            panningModel: "undefined" !== typeof ww.pannerAttr.panningModel ? ww.pannerAttr.panningModel : Kw._panningModel
          })
        } else 2 === ow.length && (ww = ow[0], xw = parseInt(ow[1], 10));
        for (var vw = Kw._getSoundIds(xw), Ow = 0; Ow < vw.length; Ow++)
          if (sw = Kw._soundById(vw[Ow])) {
            var Ww = sw._pannerAttr;
            Ww = {
              coneInnerAngle: "undefined" !== typeof ww.coneInnerAngle ? ww.coneInnerAngle : Ww.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ww.coneOuterAngle ? ww.coneOuterAngle : Ww.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ww.coneOuterGain ? ww.coneOuterGain : Ww.coneOuterGain,
              distanceModel: "undefined" !== typeof ww.distanceModel ? ww.distanceModel : Ww.distanceModel,
              maxDistance: "undefined" !== typeof ww.maxDistance ? ww.maxDistance : Ww.maxDistance,
              refDistance: "undefined" !== typeof ww.refDistance ? ww.refDistance : Ww.refDistance,
              rolloffFactor: "undefined" !== typeof ww.rolloffFactor ? ww.rolloffFactor : Ww.rolloffFactor,
              panningModel: "undefined" !== typeof ww.panningModel ? ww.panningModel : Ww.panningModel
            };
            var Sw = sw._panner;
            Sw ? (Sw.coneInnerAngle = Ww.coneInnerAngle, Sw.coneOuterAngle = Ww.coneOuterAngle, Sw.coneOuterGain = Ww.coneOuterGain, Sw.distanceModel = Ww.distanceModel, Sw.maxDistance = Ww.maxDistance, Sw.refDistance = Ww.refDistance, Sw.rolloffFactor = Ww.rolloffFactor, Sw.panningModel = Ww.panningModel) : (sw._pos || (sw._pos = Kw._pos || [0, 0, -.5]), dw(sw, "spatial"))
          } return Kw
      }, Sound.prototype.init = function(ww) {
        return function() {
          var dw = this,
            xw = dw._parent;
          dw._orientation = xw._orientation, dw._stereo = xw._stereo, dw._pos = xw._pos, dw._pannerAttr = xw._pannerAttr, ww.call(this), dw._stereo ? xw.stereo(dw._stereo) : dw._pos && xw.pos(dw._pos[0], dw._pos[1], dw._pos[2], dw._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ww) {
        return function() {
          var dw = this,
            xw = dw._parent;
          return dw._orientation = xw._orientation, dw._stereo = xw._stereo, dw._pos = xw._pos, dw._pannerAttr = xw._pannerAttr, dw._stereo ? xw.stereo(dw._stereo) : dw._pos ? xw.pos(dw._pos[0], dw._pos[1], dw._pos[2], dw._id) : dw._panner && (dw._panner.disconnect(0), dw._panner = void 0, xw._refreshBuffer(dw)), ww.call(this)
        }
      }(Sound.prototype.reset);
      var dw = function(ww, dw) {
        "spatial" === (dw = dw || "spatial") ? (ww._panner = Howler.ctx.createPanner(), ww._panner.coneInnerAngle = ww._pannerAttr.coneInnerAngle, ww._panner.coneOuterAngle = ww._pannerAttr.coneOuterAngle, ww._panner.coneOuterGain = ww._pannerAttr.coneOuterGain, ww._panner.distanceModel = ww._pannerAttr.distanceModel, ww._panner.maxDistance = ww._pannerAttr.maxDistance, ww._panner.refDistance = ww._pannerAttr.refDistance, ww._panner.rolloffFactor = ww._pannerAttr.rolloffFactor, ww._panner.panningModel = ww._pannerAttr.panningModel, "undefined" !== typeof ww._panner.positionX ? (ww._panner.positionX.setValueAtTime(ww._pos[0], Howler.ctx.currentTime), ww._panner.positionY.setValueAtTime(ww._pos[1], Howler.ctx.currentTime), ww._panner.positionZ.setValueAtTime(ww._pos[2], Howler.ctx.currentTime)) : ww._panner.setPosition(ww._pos[0], ww._pos[1], ww._pos[2]), "undefined" !== typeof ww._panner.orientationX ? (ww._panner.orientationX.setValueAtTime(ww._orientation[0], Howler.ctx.currentTime), ww._panner.orientationY.setValueAtTime(ww._orientation[1], Howler.ctx.currentTime), ww._panner.orientationZ.setValueAtTime(ww._orientation[2], Howler.ctx.currentTime)) : ww._panner.setOrientation(ww._orientation[0], ww._orientation[1], ww._orientation[2])) : (ww._panner = Howler.ctx.createStereoPanner(), ww._panner.pan.setValueAtTime(ww._stereo, Howler.ctx.currentTime)), ww._panner.connect(ww._node), ww._paused || ww._parent.pause(ww._id, !0).play(ww._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);