/*! For license information please see f61kqq.140.7fc07e4e.chunk.js.LICENSE.txt */
export const id = 140;
export const ids = [140];
export const modules = {
  8603: (mm, xm, Qm) => {
    var am;
    ! function() {
      var Xm = function() {
        this.init()
      };
      Xm.prototype = {
        init: function() {
          var mm = this || Om;
          return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, mm.masterGain = null, mm.noAudio = !1, mm.usingWebAudio = !0, mm.autoSuspend = !0, mm.ctx = null, mm.autoUnlock = !0, mm._setup(), mm
        },
        volume: function(mm) {
          var xm = this || Om;
          if (mm = parseFloat(mm), xm.ctx || Fm(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
            if (xm._volume = mm, xm._muted) return xm;
            xm.usingWebAudio && xm.masterGain.gain.setValueAtTime(mm, Om.ctx.currentTime);
            for (var Qm = 0; Qm < xm._howls.length; Qm++)
              if (!xm._howls[Qm]._webAudio)
                for (var am = xm._howls[Qm]._getSoundIds(), Xm = 0; Xm < am.length; Xm++) {
                  var nm = xm._howls[Qm]._soundById(am[Xm]);
                  nm && nm._node && (nm._node.volume = nm._volume * mm)
                }
            return xm
          }
          return xm._volume
        },
        mute: function(mm) {
          var xm = this || Om;
          xm.ctx || Fm(), xm._muted = mm, xm.usingWebAudio && xm.masterGain.gain.setValueAtTime(mm ? 0 : xm._volume, Om.ctx.currentTime);
          for (var Qm = 0; Qm < xm._howls.length; Qm++)
            if (!xm._howls[Qm]._webAudio)
              for (var am = xm._howls[Qm]._getSoundIds(), Xm = 0; Xm < am.length; Xm++) {
                var nm = xm._howls[Qm]._soundById(am[Xm]);
                nm && nm._node && (nm._node.muted = !!mm || nm._muted)
              }
          return xm
        },
        stop: function() {
          for (var mm = this || Om, xm = 0; xm < mm._howls.length; xm++) mm._howls[xm].stop();
          return mm
        },
        unload: function() {
          for (var mm = this || Om, xm = mm._howls.length - 1; xm >= 0; xm--) mm._howls[xm].unload();
          return mm.usingWebAudio && mm.ctx && "undefined" !== typeof mm.ctx.close && (mm.ctx.close(), mm.ctx = null, Fm()), mm
        },
        codecs: function(mm) {
          return (this || Om)._codecs[mm.replace(/^x-/, "")]
        },
        _setup: function() {
          var mm = this || Om;
          if (mm.state = mm.ctx && mm.ctx.state || "suspended", mm._autoSuspend(), !mm.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (mm._canPlayEvent = "canplay")
            } catch (xm) {
              mm.noAudio = !0
            } else mm.noAudio = !0;
          try {
            (new Audio).muted && (mm.noAudio = !0)
          } catch (xm) {}
          return mm.noAudio || mm._setupCodecs(), mm
        },
        _setupCodecs: function() {
          var mm = this || Om,
            xm = null;
          try {
            xm = "undefined" !== typeof Audio ? new Audio : null
          } catch (Km) {
            return mm
          }
          if (!xm || "function" !== typeof xm.canPlayType) return mm;
          var Qm = xm.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            am = mm._navigator ? mm._navigator.userAgent : "",
            Xm = am.match(/OPR\/([0-6].)/g),
            nm = Xm && parseInt(Xm[0].split("/")[1], 10) < 33,
            gm = -1 !== am.indexOf("Safari") && -1 === am.indexOf("Chrome"),
            Ym = am.match(/Version\/(.*?) /),
            cm = gm && Ym && parseInt(Ym[1], 10) < 15;
          return mm._codecs = {
            mp3: !(nm || !Qm && !xm.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Qm,
            opus: !!xm.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!xm.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!xm.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(xm.canPlayType('audio/wav; codecs="1"') || xm.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!xm.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!xm.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(xm.canPlayType("audio/x-m4a;") || xm.canPlayType("audio/m4a;") || xm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(xm.canPlayType("audio/x-m4b;") || xm.canPlayType("audio/m4b;") || xm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(xm.canPlayType("audio/x-mp4;") || xm.canPlayType("audio/mp4;") || xm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(cm || !xm.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(cm || !xm.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!xm.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(xm.canPlayType("audio/x-flac;") || xm.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, mm
        },
        _unlockAudio: function() {
          var mm = this || Om;
          if (!mm._audioUnlocked && mm.ctx) {
            mm._audioUnlocked = !1, mm.autoUnlock = !1, mm._mobileUnloaded || 44100 === mm.ctx.sampleRate || (mm._mobileUnloaded = !0, mm.unload()), mm._scratchBuffer = mm.ctx.createBuffer(1, 1, 22050);
            var xm = function(Qm) {
              for (; mm._html5AudioPool.length < mm.html5PoolSize;) try {
                var am = new Audio;
                am._unlocked = !0, mm._releaseHtml5Audio(am)
              } catch (Qm) {
                mm.noAudio = !0;
                break
              }
              for (var Xm = 0; Xm < mm._howls.length; Xm++)
                if (!mm._howls[Xm]._webAudio)
                  for (var Om = mm._howls[Xm]._getSoundIds(), nm = 0; nm < Om.length; nm++) {
                    var gm = mm._howls[Xm]._soundById(Om[nm]);
                    gm && gm._node && !gm._node._unlocked && (gm._node._unlocked = !0, gm._node.load())
                  }
              mm._autoResume();
              var Ym = mm.ctx.createBufferSource();
              Ym.buffer = mm._scratchBuffer, Ym.connect(mm.ctx.destination), "undefined" === typeof Ym.start ? Ym.noteOn(0) : Ym.start(0), "function" === typeof mm.ctx.resume && mm.ctx.resume(), Ym.onended = function() {
                Ym.disconnect(0), mm._audioUnlocked = !0, document.removeEventListener("touchstart", xm, !0), document.removeEventListener("touchend", xm, !0), document.removeEventListener("click", xm, !0), document.removeEventListener("keydown", xm, !0);
                for (var Qm = 0; Qm < mm._howls.length; Qm++) mm._howls[Qm]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", xm, !0), document.addEventListener("touchend", xm, !0), document.addEventListener("click", xm, !0), document.addEventListener("keydown", xm, !0), mm
          }
        },
        _obtainHtml5Audio: function() {
          var mm = this || Om;
          if (mm._html5AudioPool.length) return mm._html5AudioPool.pop();
          var xm = (new Audio).play();
          return xm && "undefined" !== typeof Promise && (xm instanceof Promise || "function" === typeof xm.then) && xm.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(mm) {
          var xm = this || Om;
          return mm._unlocked && xm._html5AudioPool.push(mm), xm
        },
        _autoSuspend: function() {
          var mm = this;
          if (mm.autoSuspend && mm.ctx && "undefined" !== typeof mm.ctx.suspend && Om.usingWebAudio) {
            for (var xm = 0; xm < mm._howls.length; xm++)
              if (mm._howls[xm]._webAudio)
                for (var Qm = 0; Qm < mm._howls[xm]._sounds.length; Qm++)
                  if (!mm._howls[xm]._sounds[Qm]._paused) return mm;
            return mm._suspendTimer && clearTimeout(mm._suspendTimer), mm._suspendTimer = setTimeout((function() {
              if (mm.autoSuspend) {
                mm._suspendTimer = null, mm.state = "suspending";
                var xm = function() {
                  mm.state = "suspended", mm._resumeAfterSuspend && (delete mm._resumeAfterSuspend, mm._autoResume())
                };
                mm.ctx.suspend().then(xm, xm)
              }
            }), 3e4), mm
          }
        },
        _autoResume: function() {
          var mm = this;
          if (mm.ctx && "undefined" !== typeof mm.ctx.resume && Om.usingWebAudio) return "running" === mm.state && "interrupted" !== mm.ctx.state && mm._suspendTimer ? (clearTimeout(mm._suspendTimer), mm._suspendTimer = null) : "suspended" === mm.state || "running" === mm.state && "interrupted" === mm.ctx.state ? (mm.ctx.resume().then((function() {
            mm.state = "running";
            for (var xm = 0; xm < mm._howls.length; xm++) mm._howls[xm]._emit("resume")
          })), mm._suspendTimer && (clearTimeout(mm._suspendTimer), mm._suspendTimer = null)) : "suspending" === mm.state && (mm._resumeAfterSuspend = !0), mm
        }
      };
      var Om = new Xm,
        nm = function(mm) {
          mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
        };
      nm.prototype = {
        init: function(mm) {
          var xm = this;
          return Om.ctx || Fm(), xm._autoplay = mm.autoplay || !1, xm._format = "string" !== typeof mm.format ? mm.format : [mm.format], xm._html5 = mm.html5 || !1, xm._muted = mm.mute || !1, xm._loop = mm.loop || !1, xm._pool = mm.pool || 5, xm._preload = "boolean" !== typeof mm.preload && "metadata" !== mm.preload || mm.preload, xm._rate = mm.rate || 1, xm._sprite = mm.sprite || {}, xm._src = "string" !== typeof mm.src ? mm.src : [mm.src], xm._volume = void 0 !== mm.volume ? mm.volume : 1, xm._xhr = {
            method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
            headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
            withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
          }, xm._duration = 0, xm._state = "unloaded", xm._sounds = [], xm._endTimers = {}, xm._queue = [], xm._playLock = !1, xm._onend = mm.onend ? [{
            fn: mm.onend
          }] : [], xm._onfade = mm.onfade ? [{
            fn: mm.onfade
          }] : [], xm._onload = mm.onload ? [{
            fn: mm.onload
          }] : [], xm._onloaderror = mm.onloaderror ? [{
            fn: mm.onloaderror
          }] : [], xm._onplayerror = mm.onplayerror ? [{
            fn: mm.onplayerror
          }] : [], xm._onpause = mm.onpause ? [{
            fn: mm.onpause
          }] : [], xm._onplay = mm.onplay ? [{
            fn: mm.onplay
          }] : [], xm._onstop = mm.onstop ? [{
            fn: mm.onstop
          }] : [], xm._onmute = mm.onmute ? [{
            fn: mm.onmute
          }] : [], xm._onvolume = mm.onvolume ? [{
            fn: mm.onvolume
          }] : [], xm._onrate = mm.onrate ? [{
            fn: mm.onrate
          }] : [], xm._onseek = mm.onseek ? [{
            fn: mm.onseek
          }] : [], xm._onunlock = mm.onunlock ? [{
            fn: mm.onunlock
          }] : [], xm._onresume = [], xm._webAudio = Om.usingWebAudio && !xm._html5, "undefined" !== typeof Om.ctx && Om.ctx && Om.autoUnlock && Om._unlockAudio(), Om._howls.push(xm), xm._autoplay && xm._queue.push({
            event: "play",
            action: function() {
              xm.play()
            }
          }), xm._preload && "none" !== xm._preload && xm.load(), xm
        },
        load: function() {
          var mm = this,
            xm = null;
          if (Om.noAudio) mm._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof mm._src && (mm._src = [mm._src]);
            for (var Qm = 0; Qm < mm._src.length; Qm++) {
              var am, Xm;
              if (mm._format && mm._format[Qm]) am = mm._format[Qm];
              else {
                if ("string" !== typeof(Xm = mm._src[Qm])) {
                  mm._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(am = /^data:audio\/([^;,]+);/i.exec(Xm)) || (am = /\.([^.]+)$/.exec(Xm.split("?", 1)[0])), am && (am = am[1].toLowerCase())
              }
              if (am || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), am && Om.codecs(am)) {
                xm = mm._src[Qm];
                break
              }
            }
            if (xm) return mm._src = xm, mm._state = "loading", "https:" === window.location.protocol && "http:" === xm.slice(0, 5) && (mm._html5 = !0, mm._webAudio = !1), new gm(mm), mm._webAudio && cm(mm), mm;
            mm._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(mm, xm) {
          var Qm = this,
            am = null;
          if ("number" === typeof mm) am = mm, mm = null;
          else {
            if ("string" === typeof mm && "loaded" === Qm._state && !Qm._sprite[mm]) return null;
            if ("undefined" === typeof mm && (mm = "__default", !Qm._playLock)) {
              for (var Xm = 0, nm = 0; nm < Qm._sounds.length; nm++) Qm._sounds[nm]._paused && !Qm._sounds[nm]._ended && (Xm++, am = Qm._sounds[nm]._id);
              1 === Xm ? mm = null : am = null
            }
          }
          var gm = am ? Qm._soundById(am) : Qm._inactiveSound();
          if (!gm) return null;
          if (am && !mm && (mm = gm._sprite || "__default"), "loaded" !== Qm._state) {
            gm._sprite = mm, gm._ended = !1;
            var Ym = gm._id;
            return Qm._queue.push({
              event: "play",
              action: function() {
                Qm.play(Ym)
              }
            }), Ym
          }
          if (am && !gm._paused) return xm || Qm._loadQueue("play"), gm._id;
          Qm._webAudio && Om._autoResume();
          var cm = Math.max(0, gm._seek > 0 ? gm._seek : Qm._sprite[mm][0] / 1e3),
            Km = Math.max(0, (Qm._sprite[mm][0] + Qm._sprite[mm][1]) / 1e3 - cm),
            ym = 1e3 * Km / Math.abs(gm._rate),
            em = Qm._sprite[mm][0] / 1e3,
            Fm = (Qm._sprite[mm][0] + Qm._sprite[mm][1]) / 1e3;
          gm._sprite = mm, gm._ended = !1;
          var bm = function() {
            gm._paused = !1, gm._seek = cm, gm._start = em, gm._stop = Fm, gm._loop = !(!gm._loop && !Qm._sprite[mm][2])
          };
          if (!(cm >= Fm)) {
            var Vm = gm._node;
            if (Qm._webAudio) {
              var Dm = function() {
                Qm._playLock = !1, bm(), Qm._refreshBuffer(gm);
                var mm = gm._muted || Qm._muted ? 0 : gm._volume;
                Vm.gain.setValueAtTime(mm, Om.ctx.currentTime), gm._playStart = Om.ctx.currentTime, "undefined" === typeof Vm.bufferSource.start ? gm._loop ? Vm.bufferSource.noteGrainOn(0, cm, 86400) : Vm.bufferSource.noteGrainOn(0, cm, Km) : gm._loop ? Vm.bufferSource.start(0, cm, 86400) : Vm.bufferSource.start(0, cm, Km), ym !== 1 / 0 && (Qm._endTimers[gm._id] = setTimeout(Qm._ended.bind(Qm, gm), ym)), xm || setTimeout((function() {
                  Qm._emit("play", gm._id), Qm._loadQueue()
                }), 0)
              };
              "running" === Om.state && "interrupted" !== Om.ctx.state ? Dm() : (Qm._playLock = !0, Qm.once("resume", Dm), Qm._clearTimer(gm._id))
            } else {
              var um = function() {
                Vm.currentTime = cm, Vm.muted = gm._muted || Qm._muted || Om._muted || Vm.muted, Vm.volume = gm._volume * Om.volume(), Vm.playbackRate = gm._rate;
                try {
                  var am = Vm.play();
                  if (am && "undefined" !== typeof Promise && (am instanceof Promise || "function" === typeof am.then) ? (Qm._playLock = !0, bm(), am.then((function() {
                      Qm._playLock = !1, Vm._unlocked = !0, xm ? Qm._loadQueue() : Qm._emit("play", gm._id)
                    })).catch((function() {
                      Qm._playLock = !1, Qm._emit("playerror", gm._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), gm._ended = !0, gm._paused = !0
                    }))) : xm || (Qm._playLock = !1, bm(), Qm._emit("play", gm._id)), Vm.playbackRate = gm._rate, Vm.paused) return void Qm._emit("playerror", gm._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== mm || gm._loop ? Qm._endTimers[gm._id] = setTimeout(Qm._ended.bind(Qm, gm), ym) : (Qm._endTimers[gm._id] = function() {
                    Qm._ended(gm), Vm.removeEventListener("ended", Qm._endTimers[gm._id], !1)
                  }, Vm.addEventListener("ended", Qm._endTimers[gm._id], !1))
                } catch (Xm) {
                  Qm._emit("playerror", gm._id, Xm)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Vm.src && (Vm.src = Qm._src, Vm.load());
              var Pm = window && window.ejecta || !Vm.readyState && Om._navigator.isCocoonJS;
              if (Vm.readyState >= 3 || Pm) um();
              else {
                Qm._playLock = !0, Qm._state = "loading";
                var tm = function() {
                  Qm._state = "loaded", um(), Vm.removeEventListener(Om._canPlayEvent, tm, !1)
                };
                Vm.addEventListener(Om._canPlayEvent, tm, !1), Qm._clearTimer(gm._id)
              }
            }
            return gm._id
          }
          Qm._ended(gm)
        },
        pause: function(mm) {
          var xm = this;
          if ("loaded" !== xm._state || xm._playLock) return xm._queue.push({
            event: "pause",
            action: function() {
              xm.pause(mm)
            }
          }), xm;
          for (var Qm = xm._getSoundIds(mm), am = 0; am < Qm.length; am++) {
            xm._clearTimer(Qm[am]);
            var Xm = xm._soundById(Qm[am]);
            if (Xm && !Xm._paused && (Xm._seek = xm.seek(Qm[am]), Xm._rateSeek = 0, Xm._paused = !0, xm._stopFade(Qm[am]), Xm._node))
              if (xm._webAudio) {
                if (!Xm._node.bufferSource) continue;
                "undefined" === typeof Xm._node.bufferSource.stop ? Xm._node.bufferSource.noteOff(0) : Xm._node.bufferSource.stop(0), xm._cleanBuffer(Xm._node)
              } else isNaN(Xm._node.duration) && Xm._node.duration !== 1 / 0 || Xm._node.pause();
            arguments[1] || xm._emit("pause", Xm ? Xm._id : null)
          }
          return xm
        },
        stop: function(mm, xm) {
          var Qm = this;
          if ("loaded" !== Qm._state || Qm._playLock) return Qm._queue.push({
            event: "stop",
            action: function() {
              Qm.stop(mm)
            }
          }), Qm;
          for (var am = Qm._getSoundIds(mm), Xm = 0; Xm < am.length; Xm++) {
            Qm._clearTimer(am[Xm]);
            var Om = Qm._soundById(am[Xm]);
            Om && (Om._seek = Om._start || 0, Om._rateSeek = 0, Om._paused = !0, Om._ended = !0, Qm._stopFade(am[Xm]), Om._node && (Qm._webAudio ? Om._node.bufferSource && ("undefined" === typeof Om._node.bufferSource.stop ? Om._node.bufferSource.noteOff(0) : Om._node.bufferSource.stop(0), Qm._cleanBuffer(Om._node)) : isNaN(Om._node.duration) && Om._node.duration !== 1 / 0 || (Om._node.currentTime = Om._start || 0, Om._node.pause(), Om._node.duration === 1 / 0 && Qm._clearSound(Om._node))), xm || Qm._emit("stop", Om._id))
          }
          return Qm
        },
        mute: function(mm, xm) {
          var Qm = this;
          if ("loaded" !== Qm._state || Qm._playLock) return Qm._queue.push({
            event: "mute",
            action: function() {
              Qm.mute(mm, xm)
            }
          }), Qm;
          if ("undefined" === typeof xm) {
            if ("boolean" !== typeof mm) return Qm._muted;
            Qm._muted = mm
          }
          for (var am = Qm._getSoundIds(xm), Xm = 0; Xm < am.length; Xm++) {
            var nm = Qm._soundById(am[Xm]);
            nm && (nm._muted = mm, nm._interval && Qm._stopFade(nm._id), Qm._webAudio && nm._node ? nm._node.gain.setValueAtTime(mm ? 0 : nm._volume, Om.ctx.currentTime) : nm._node && (nm._node.muted = !!Om._muted || mm), Qm._emit("mute", nm._id))
          }
          return Qm
        },
        volume: function() {
          var mm, xm, Qm, am = this,
            Xm = arguments;
          if (0 === Xm.length) return am._volume;
          if (1 === Xm.length || 2 === Xm.length && "undefined" === typeof Xm[1] ? am._getSoundIds().indexOf(Xm[0]) >= 0 ? xm = parseInt(Xm[0], 10) : mm = parseFloat(Xm[0]) : Xm.length >= 2 && (mm = parseFloat(Xm[0]), xm = parseInt(Xm[1], 10)), !("undefined" !== typeof mm && mm >= 0 && mm <= 1)) return (Qm = xm ? am._soundById(xm) : am._sounds[0]) ? Qm._volume : 0;
          if ("loaded" !== am._state || am._playLock) return am._queue.push({
            event: "volume",
            action: function() {
              am.volume.apply(am, Xm)
            }
          }), am;
          "undefined" === typeof xm && (am._volume = mm), xm = am._getSoundIds(xm);
          for (var nm = 0; nm < xm.length; nm++)(Qm = am._soundById(xm[nm])) && (Qm._volume = mm, Xm[2] || am._stopFade(xm[nm]), am._webAudio && Qm._node && !Qm._muted ? Qm._node.gain.setValueAtTime(mm, Om.ctx.currentTime) : Qm._node && !Qm._muted && (Qm._node.volume = mm * Om.volume()), am._emit("volume", Qm._id));
          return am
        },
        fade: function(mm, xm, Qm, am) {
          var Xm = this;
          if ("loaded" !== Xm._state || Xm._playLock) return Xm._queue.push({
            event: "fade",
            action: function() {
              Xm.fade(mm, xm, Qm, am)
            }
          }), Xm;
          mm = Math.min(Math.max(0, parseFloat(mm)), 1), xm = Math.min(Math.max(0, parseFloat(xm)), 1), Qm = parseFloat(Qm), Xm.volume(mm, am);
          for (var nm = Xm._getSoundIds(am), gm = 0; gm < nm.length; gm++) {
            var Ym = Xm._soundById(nm[gm]);
            if (Ym) {
              if (am || Xm._stopFade(nm[gm]), Xm._webAudio && !Ym._muted) {
                var cm = Om.ctx.currentTime,
                  Km = cm + Qm / 1e3;
                Ym._volume = mm, Ym._node.gain.setValueAtTime(mm, cm), Ym._node.gain.linearRampToValueAtTime(xm, Km)
              }
              Xm._startFadeInterval(Ym, mm, xm, Qm, nm[gm], "undefined" === typeof am)
            }
          }
          return Xm
        },
        _startFadeInterval: function(mm, xm, Qm, am, Xm, Om) {
          var nm = this,
            gm = xm,
            Ym = Qm - xm,
            cm = Math.abs(Ym / .01),
            Km = Math.max(4, cm > 0 ? am / cm : am),
            ym = Date.now();
          mm._fadeTo = Qm, mm._interval = setInterval((function() {
            var Xm = (Date.now() - ym) / am;
            ym = Date.now(), gm += Ym * Xm, gm = Math.round(100 * gm) / 100, gm = Ym < 0 ? Math.max(Qm, gm) : Math.min(Qm, gm), nm._webAudio ? mm._volume = gm : nm.volume(gm, mm._id, !0), Om && (nm._volume = gm), (Qm < xm && gm <= Qm || Qm > xm && gm >= Qm) && (clearInterval(mm._interval), mm._interval = null, mm._fadeTo = null, nm.volume(Qm, mm._id), nm._emit("fade", mm._id))
          }), Km)
        },
        _stopFade: function(mm) {
          var xm = this,
            Qm = xm._soundById(mm);
          return Qm && Qm._interval && (xm._webAudio && Qm._node.gain.cancelScheduledValues(Om.ctx.currentTime), clearInterval(Qm._interval), Qm._interval = null, xm.volume(Qm._fadeTo, mm), Qm._fadeTo = null, xm._emit("fade", mm)), xm
        },
        loop: function() {
          var mm, xm, Qm, am = this,
            Xm = arguments;
          if (0 === Xm.length) return am._loop;
          if (1 === Xm.length) {
            if ("boolean" !== typeof Xm[0]) return !!(Qm = am._soundById(parseInt(Xm[0], 10))) && Qm._loop;
            mm = Xm[0], am._loop = mm
          } else 2 === Xm.length && (mm = Xm[0], xm = parseInt(Xm[1], 10));
          for (var Om = am._getSoundIds(xm), nm = 0; nm < Om.length; nm++)(Qm = am._soundById(Om[nm])) && (Qm._loop = mm, am._webAudio && Qm._node && Qm._node.bufferSource && (Qm._node.bufferSource.loop = mm, mm && (Qm._node.bufferSource.loopStart = Qm._start || 0, Qm._node.bufferSource.loopEnd = Qm._stop, am.playing(Om[nm]) && (am.pause(Om[nm], !0), am.play(Om[nm], !0)))));
          return am
        },
        rate: function() {
          var mm, xm, Qm, am = this,
            Xm = arguments;
          if (0 === Xm.length) xm = am._sounds[0]._id;
          else if (1 === Xm.length) {
            am._getSoundIds().indexOf(Xm[0]) >= 0 ? xm = parseInt(Xm[0], 10) : mm = parseFloat(Xm[0])
          } else 2 === Xm.length && (mm = parseFloat(Xm[0]), xm = parseInt(Xm[1], 10));
          if ("number" !== typeof mm) return (Qm = am._soundById(xm)) ? Qm._rate : am._rate;
          if ("loaded" !== am._state || am._playLock) return am._queue.push({
            event: "rate",
            action: function() {
              am.rate.apply(am, Xm)
            }
          }), am;
          "undefined" === typeof xm && (am._rate = mm), xm = am._getSoundIds(xm);
          for (var nm = 0; nm < xm.length; nm++)
            if (Qm = am._soundById(xm[nm])) {
              am.playing(xm[nm]) && (Qm._rateSeek = am.seek(xm[nm]), Qm._playStart = am._webAudio ? Om.ctx.currentTime : Qm._playStart), Qm._rate = mm, am._webAudio && Qm._node && Qm._node.bufferSource ? Qm._node.bufferSource.playbackRate.setValueAtTime(mm, Om.ctx.currentTime) : Qm._node && (Qm._node.playbackRate = mm);
              var gm = am.seek(xm[nm]),
                Ym = 1e3 * ((am._sprite[Qm._sprite][0] + am._sprite[Qm._sprite][1]) / 1e3 - gm) / Math.abs(Qm._rate);
              !am._endTimers[xm[nm]] && Qm._paused || (am._clearTimer(xm[nm]), am._endTimers[xm[nm]] = setTimeout(am._ended.bind(am, Qm), Ym)), am._emit("rate", Qm._id)
            } return am
        },
        seek: function() {
          var mm, xm, Qm = this,
            am = arguments;
          if (0 === am.length) Qm._sounds.length && (xm = Qm._sounds[0]._id);
          else if (1 === am.length) {
            Qm._getSoundIds().indexOf(am[0]) >= 0 ? xm = parseInt(am[0], 10) : Qm._sounds.length && (xm = Qm._sounds[0]._id, mm = parseFloat(am[0]))
          } else 2 === am.length && (mm = parseFloat(am[0]), xm = parseInt(am[1], 10));
          if ("undefined" === typeof xm) return 0;
          if ("number" === typeof mm && ("loaded" !== Qm._state || Qm._playLock)) return Qm._queue.push({
            event: "seek",
            action: function() {
              Qm.seek.apply(Qm, am)
            }
          }), Qm;
          var Xm = Qm._soundById(xm);
          if (Xm) {
            if (!("number" === typeof mm && mm >= 0)) {
              if (Qm._webAudio) {
                var nm = Qm.playing(xm) ? Om.ctx.currentTime - Xm._playStart : 0,
                  gm = Xm._rateSeek ? Xm._rateSeek - Xm._seek : 0;
                return Xm._seek + (gm + nm * Math.abs(Xm._rate))
              }
              return Xm._node.currentTime
            }
            var Ym = Qm.playing(xm);
            Ym && Qm.pause(xm, !0), Xm._seek = mm, Xm._ended = !1, Qm._clearTimer(xm), Qm._webAudio || !Xm._node || isNaN(Xm._node.duration) || (Xm._node.currentTime = mm);
            var cm = function() {
              Ym && Qm.play(xm, !0), Qm._emit("seek", xm)
            };
            if (Ym && !Qm._webAudio) {
              var Km = function() {
                Qm._playLock ? setTimeout(Km, 0) : cm()
              };
              setTimeout(Km, 0)
            } else cm()
          }
          return Qm
        },
        playing: function(mm) {
          var xm = this;
          if ("number" === typeof mm) {
            var Qm = xm._soundById(mm);
            return !!Qm && !Qm._paused
          }
          for (var am = 0; am < xm._sounds.length; am++)
            if (!xm._sounds[am]._paused) return !0;
          return !1
        },
        duration: function(mm) {
          var xm = this,
            Qm = xm._duration,
            am = xm._soundById(mm);
          return am && (Qm = xm._sprite[am._sprite][1] / 1e3), Qm
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var mm = this, xm = mm._sounds, Qm = 0; Qm < xm.length; Qm++) xm[Qm]._paused || mm.stop(xm[Qm]._id), mm._webAudio || (mm._clearSound(xm[Qm]._node), xm[Qm]._node.removeEventListener("error", xm[Qm]._errorFn, !1), xm[Qm]._node.removeEventListener(Om._canPlayEvent, xm[Qm]._loadFn, !1), xm[Qm]._node.removeEventListener("ended", xm[Qm]._endFn, !1), Om._releaseHtml5Audio(xm[Qm]._node)), delete xm[Qm]._node, mm._clearTimer(xm[Qm]._id);
          var am = Om._howls.indexOf(mm);
          am >= 0 && Om._howls.splice(am, 1);
          var Xm = !0;
          for (Qm = 0; Qm < Om._howls.length; Qm++)
            if (Om._howls[Qm]._src === mm._src || mm._src.indexOf(Om._howls[Qm]._src) >= 0) {
              Xm = !1;
              break
            } return Ym && Xm && delete Ym[mm._src], Om.noAudio = !1, mm._state = "unloaded", mm._sounds = [], mm = null, null
        },
        on: function(mm, xm, Qm, am) {
          var Xm = this["_on" + mm];
          return "function" === typeof xm && Xm.push(am ? {
            id: Qm,
            fn: xm,
            once: am
          } : {
            id: Qm,
            fn: xm
          }), this
        },
        off: function(mm, xm, Qm) {
          var am = this,
            Xm = am["_on" + mm],
            Om = 0;
          if ("number" === typeof xm && (Qm = xm, xm = null), xm || Qm)
            for (Om = 0; Om < Xm.length; Om++) {
              var nm = Qm === Xm[Om].id;
              if (xm === Xm[Om].fn && nm || !xm && nm) {
                Xm.splice(Om, 1);
                break
              }
            } else if (mm) am["_on" + mm] = [];
            else {
              var gm = Object.keys(am);
              for (Om = 0; Om < gm.length; Om++) 0 === gm[Om].indexOf("_on") && Array.isArray(am[gm[Om]]) && (am[gm[Om]] = [])
            } return am
        },
        once: function(mm, xm, Qm) {
          return this.on(mm, xm, Qm, 1), this
        },
        _emit: function(mm, xm, Qm) {
          for (var am = this, Xm = am["_on" + mm], Om = Xm.length - 1; Om >= 0; Om--) Xm[Om].id && Xm[Om].id !== xm && "load" !== mm || (setTimeout(function(mm) {
            mm.call(this, xm, Qm)
          }.bind(am, Xm[Om].fn), 0), Xm[Om].once && am.off(mm, Xm[Om].fn, Xm[Om].id));
          return am._loadQueue(mm), am
        },
        _loadQueue: function(mm) {
          var xm = this;
          if (xm._queue.length > 0) {
            var Qm = xm._queue[0];
            Qm.event === mm && (xm._queue.shift(), xm._loadQueue()), mm || Qm.action()
          }
          return xm
        },
        _ended: function(mm) {
          var xm = this,
            Qm = mm._sprite;
          if (!xm._webAudio && mm._node && !mm._node.paused && !mm._node.ended && mm._node.currentTime < mm._stop) return setTimeout(xm._ended.bind(xm, mm), 100), xm;
          var am = !(!mm._loop && !xm._sprite[Qm][2]);
          if (xm._emit("end", mm._id), !xm._webAudio && am && xm.stop(mm._id, !0).play(mm._id), xm._webAudio && am) {
            xm._emit("play", mm._id), mm._seek = mm._start || 0, mm._rateSeek = 0, mm._playStart = Om.ctx.currentTime;
            var Xm = 1e3 * (mm._stop - mm._start) / Math.abs(mm._rate);
            xm._endTimers[mm._id] = setTimeout(xm._ended.bind(xm, mm), Xm)
          }
          return xm._webAudio && !am && (mm._paused = !0, mm._ended = !0, mm._seek = mm._start || 0, mm._rateSeek = 0, xm._clearTimer(mm._id), xm._cleanBuffer(mm._node), Om._autoSuspend()), xm._webAudio || am || xm.stop(mm._id, !0), xm
        },
        _clearTimer: function(mm) {
          var xm = this;
          if (xm._endTimers[mm]) {
            if ("function" !== typeof xm._endTimers[mm]) clearTimeout(xm._endTimers[mm]);
            else {
              var Qm = xm._soundById(mm);
              Qm && Qm._node && Qm._node.removeEventListener("ended", xm._endTimers[mm], !1)
            }
            delete xm._endTimers[mm]
          }
          return xm
        },
        _soundById: function(mm) {
          for (var xm = this, Qm = 0; Qm < xm._sounds.length; Qm++)
            if (mm === xm._sounds[Qm]._id) return xm._sounds[Qm];
          return null
        },
        _inactiveSound: function() {
          var mm = this;
          mm._drain();
          for (var xm = 0; xm < mm._sounds.length; xm++)
            if (mm._sounds[xm]._ended) return mm._sounds[xm].reset();
          return new gm(mm)
        },
        _drain: function() {
          var mm = this,
            xm = mm._pool,
            Qm = 0,
            am = 0;
          if (!(mm._sounds.length < xm)) {
            for (am = 0; am < mm._sounds.length; am++) mm._sounds[am]._ended && Qm++;
            for (am = mm._sounds.length - 1; am >= 0; am--) {
              if (Qm <= xm) return;
              mm._sounds[am]._ended && (mm._webAudio && mm._sounds[am]._node && mm._sounds[am]._node.disconnect(0), mm._sounds.splice(am, 1), Qm--)
            }
          }
        },
        _getSoundIds: function(mm) {
          if ("undefined" === typeof mm) {
            for (var xm = [], Qm = 0; Qm < this._sounds.length; Qm++) xm.push(this._sounds[Qm]._id);
            return xm
          }
          return [mm]
        },
        _refreshBuffer: function(mm) {
          return mm._node.bufferSource = Om.ctx.createBufferSource(), mm._node.bufferSource.buffer = Ym[this._src], mm._panner ? mm._node.bufferSource.connect(mm._panner) : mm._node.bufferSource.connect(mm._node), mm._node.bufferSource.loop = mm._loop, mm._loop && (mm._node.bufferSource.loopStart = mm._start || 0, mm._node.bufferSource.loopEnd = mm._stop || 0), mm._node.bufferSource.playbackRate.setValueAtTime(mm._rate, Om.ctx.currentTime), this
        },
        _cleanBuffer: function(mm) {
          var xm = Om._navigator && Om._navigator.vendor.indexOf("Apple") >= 0;
          if (Om._scratchBuffer && mm.bufferSource && (mm.bufferSource.onended = null, mm.bufferSource.disconnect(0), xm)) try {
            mm.bufferSource.buffer = Om._scratchBuffer
          } catch (Qm) {}
          return mm.bufferSource = null, this
        },
        _clearSound: function(mm) {
          /MSIE |Trident\//.test(Om._navigator && Om._navigator.userAgent) || (mm.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var gm = function(mm) {
        this._parent = mm, this.init()
      };
      gm.prototype = {
        init: function() {
          var mm = this,
            xm = mm._parent;
          return mm._muted = xm._muted, mm._loop = xm._loop, mm._volume = xm._volume, mm._rate = xm._rate, mm._seek = 0, mm._paused = !0, mm._ended = !0, mm._sprite = "__default", mm._id = ++Om._counter, xm._sounds.push(mm), mm.create(), mm
        },
        create: function() {
          var mm = this,
            xm = mm._parent,
            Qm = Om._muted || mm._muted || mm._parent._muted ? 0 : mm._volume;
          return xm._webAudio ? (mm._node = "undefined" === typeof Om.ctx.createGain ? Om.ctx.createGainNode() : Om.ctx.createGain(), mm._node.gain.setValueAtTime(Qm, Om.ctx.currentTime), mm._node.paused = !0, mm._node.connect(Om.masterGain)) : Om.noAudio || (mm._node = Om._obtainHtml5Audio(), mm._errorFn = mm._errorListener.bind(mm), mm._node.addEventListener("error", mm._errorFn, !1), mm._loadFn = mm._loadListener.bind(mm), mm._node.addEventListener(Om._canPlayEvent, mm._loadFn, !1), mm._endFn = mm._endListener.bind(mm), mm._node.addEventListener("ended", mm._endFn, !1), mm._node.src = xm._src, mm._node.preload = !0 === xm._preload ? "auto" : xm._preload, mm._node.volume = Qm * Om.volume(), mm._node.load()), mm
        },
        reset: function() {
          var mm = this,
            xm = mm._parent;
          return mm._muted = xm._muted, mm._loop = xm._loop, mm._volume = xm._volume, mm._rate = xm._rate, mm._seek = 0, mm._rateSeek = 0, mm._paused = !0, mm._ended = !0, mm._sprite = "__default", mm._id = ++Om._counter, mm
        },
        _errorListener: function() {
          var mm = this;
          mm._parent._emit("loaderror", mm._id, mm._node.error ? mm._node.error.code : 0), mm._node.removeEventListener("error", mm._errorFn, !1)
        },
        _loadListener: function() {
          var mm = this,
            xm = mm._parent;
          xm._duration = Math.ceil(10 * mm._node.duration) / 10, 0 === Object.keys(xm._sprite).length && (xm._sprite = {
            __default: [0, 1e3 * xm._duration]
          }), "loaded" !== xm._state && (xm._state = "loaded", xm._emit("load"), xm._loadQueue()), mm._node.removeEventListener(Om._canPlayEvent, mm._loadFn, !1)
        },
        _endListener: function() {
          var mm = this,
            xm = mm._parent;
          xm._duration === 1 / 0 && (xm._duration = Math.ceil(10 * mm._node.duration) / 10, xm._sprite.__default[1] === 1 / 0 && (xm._sprite.__default[1] = 1e3 * xm._duration), xm._ended(mm)), mm._node.removeEventListener("ended", mm._endFn, !1)
        }
      };
      var Ym = {},
        cm = function(mm) {
          var xm = mm._src;
          if (Ym[xm]) return mm._duration = Ym[xm].duration, void em(mm);
          if (/^data:[^;]+;base64,/.test(xm)) {
            for (var Qm = atob(xm.split(",")[1]), am = new Uint8Array(Qm.length), Xm = 0; Xm < Qm.length; ++Xm) am[Xm] = Qm.charCodeAt(Xm);
            ym(am.buffer, mm)
          } else {
            var Om = new XMLHttpRequest;
            Om.open(mm._xhr.method, xm, !0), Om.withCredentials = mm._xhr.withCredentials, Om.responseType = "arraybuffer", mm._xhr.headers && Object.keys(mm._xhr.headers).forEach((function(xm) {
              Om.setRequestHeader(xm, mm._xhr.headers[xm])
            })), Om.onload = function() {
              var xm = (Om.status + "")[0];
              "0" === xm || "2" === xm || "3" === xm ? ym(Om.response, mm) : mm._emit("loaderror", null, "Failed loading audio file with status: " + Om.status + ".")
            }, Om.onerror = function() {
              mm._webAudio && (mm._html5 = !0, mm._webAudio = !1, mm._sounds = [], delete Ym[xm], mm.load())
            }, Km(Om)
          }
        },
        Km = function(mm) {
          try {
            mm.send()
          } catch (xm) {
            mm.onerror()
          }
        },
        ym = function(mm, xm) {
          var Qm = function() {
              xm._emit("loaderror", null, "Decoding audio data failed.")
            },
            am = function(mm) {
              mm && xm._sounds.length > 0 ? (Ym[xm._src] = mm, em(xm, mm)) : Qm()
            };
          "undefined" !== typeof Promise && 1 === Om.ctx.decodeAudioData.length ? Om.ctx.decodeAudioData(mm).then(am).catch(Qm) : Om.ctx.decodeAudioData(mm, am, Qm)
        },
        em = function(mm, xm) {
          xm && !mm._duration && (mm._duration = xm.duration), 0 === Object.keys(mm._sprite).length && (mm._sprite = {
            __default: [0, 1e3 * mm._duration]
          }), "loaded" !== mm._state && (mm._state = "loaded", mm._emit("load"), mm._loadQueue())
        },
        Fm = function() {
          if (Om.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Om.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Om.ctx = new webkitAudioContext : Om.usingWebAudio = !1
            } catch (Xm) {
              Om.usingWebAudio = !1
            }
            Om.ctx || (Om.usingWebAudio = !1);
            var mm = /iP(hone|od|ad)/.test(Om._navigator && Om._navigator.platform),
              xm = Om._navigator && Om._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Qm = xm ? parseInt(xm[1], 10) : null;
            if (mm && Qm && Qm < 9) {
              var am = /safari/.test(Om._navigator && Om._navigator.userAgent.toLowerCase());
              Om._navigator && !am && (Om.usingWebAudio = !1)
            }
            Om.usingWebAudio && (Om.masterGain = "undefined" === typeof Om.ctx.createGain ? Om.ctx.createGainNode() : Om.ctx.createGain(), Om.masterGain.gain.setValueAtTime(Om._muted ? 0 : Om._volume, Om.ctx.currentTime), Om.masterGain.connect(Om.ctx.destination)), Om._setup()
          }
        };
      void 0 === (am = function() {
        return {
          Howler: Om,
          Howl: nm
        }
      }.apply(xm, [])) || (mm.exports = am), xm.Howler = Om, xm.Howl = nm, "undefined" !== typeof Qm.g ? (Qm.g.HowlerGlobal = Xm, Qm.g.Howler = Om, Qm.g.Howl = nm, Qm.g.Sound = gm) : "undefined" !== typeof window && (window.HowlerGlobal = Xm, window.Howler = Om, window.Howl = nm, window.Sound = gm)
    }(),
    function() {
      var mm;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(mm) {
        var xm = this;
        if (!xm.ctx || !xm.ctx.listener) return xm;
        for (var Qm = xm._howls.length - 1; Qm >= 0; Qm--) xm._howls[Qm].stereo(mm);
        return xm
      }, HowlerGlobal.prototype.pos = function(mm, xm, Qm) {
        var am = this;
        return am.ctx && am.ctx.listener ? (xm = "number" !== typeof xm ? am._pos[1] : xm, Qm = "number" !== typeof Qm ? am._pos[2] : Qm, "number" !== typeof mm ? am._pos : (am._pos = [mm, xm, Qm], "undefined" !== typeof am.ctx.listener.positionX ? (am.ctx.listener.positionX.setTargetAtTime(am._pos[0], Howler.ctx.currentTime, .1), am.ctx.listener.positionY.setTargetAtTime(am._pos[1], Howler.ctx.currentTime, .1), am.ctx.listener.positionZ.setTargetAtTime(am._pos[2], Howler.ctx.currentTime, .1)) : am.ctx.listener.setPosition(am._pos[0], am._pos[1], am._pos[2]), am)) : am
      }, HowlerGlobal.prototype.orientation = function(mm, xm, Qm, am, Xm, Om) {
        var nm = this;
        if (!nm.ctx || !nm.ctx.listener) return nm;
        var gm = nm._orientation;
        return xm = "number" !== typeof xm ? gm[1] : xm, Qm = "number" !== typeof Qm ? gm[2] : Qm, am = "number" !== typeof am ? gm[3] : am, Xm = "number" !== typeof Xm ? gm[4] : Xm, Om = "number" !== typeof Om ? gm[5] : Om, "number" !== typeof mm ? gm : (nm._orientation = [mm, xm, Qm, am, Xm, Om], "undefined" !== typeof nm.ctx.listener.forwardX ? (nm.ctx.listener.forwardX.setTargetAtTime(mm, Howler.ctx.currentTime, .1), nm.ctx.listener.forwardY.setTargetAtTime(xm, Howler.ctx.currentTime, .1), nm.ctx.listener.forwardZ.setTargetAtTime(Qm, Howler.ctx.currentTime, .1), nm.ctx.listener.upX.setTargetAtTime(am, Howler.ctx.currentTime, .1), nm.ctx.listener.upY.setTargetAtTime(Xm, Howler.ctx.currentTime, .1), nm.ctx.listener.upZ.setTargetAtTime(Om, Howler.ctx.currentTime, .1)) : nm.ctx.listener.setOrientation(mm, xm, Qm, am, Xm, Om), nm)
      }, Howl.prototype.init = (mm = Howl.prototype.init, function(xm) {
        var Qm = this;
        return Qm._orientation = xm.orientation || [1, 0, 0], Qm._stereo = xm.stereo || null, Qm._pos = xm.pos || null, Qm._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof xm.coneInnerAngle ? xm.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof xm.coneOuterAngle ? xm.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof xm.coneOuterGain ? xm.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof xm.distanceModel ? xm.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof xm.maxDistance ? xm.maxDistance : 1e4,
          panningModel: "undefined" !== typeof xm.panningModel ? xm.panningModel : "HRTF",
          refDistance: "undefined" !== typeof xm.refDistance ? xm.refDistance : 1,
          rolloffFactor: "undefined" !== typeof xm.rolloffFactor ? xm.rolloffFactor : 1
        }, Qm._onstereo = xm.onstereo ? [{
          fn: xm.onstereo
        }] : [], Qm._onpos = xm.onpos ? [{
          fn: xm.onpos
        }] : [], Qm._onorientation = xm.onorientation ? [{
          fn: xm.onorientation
        }] : [], mm.call(this, xm)
      }), Howl.prototype.stereo = function(mm, Qm) {
        var am = this;
        if (!am._webAudio) return am;
        if ("loaded" !== am._state) return am._queue.push({
          event: "stereo",
          action: function() {
            am.stereo(mm, Qm)
          }
        }), am;
        var Xm = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Qm) {
          if ("number" !== typeof mm) return am._stereo;
          am._stereo = mm, am._pos = [mm, 0, 0]
        }
        for (var Om = am._getSoundIds(Qm), nm = 0; nm < Om.length; nm++) {
          var gm = am._soundById(Om[nm]);
          if (gm) {
            if ("number" !== typeof mm) return gm._stereo;
            gm._stereo = mm, gm._pos = [mm, 0, 0], gm._node && (gm._pannerAttr.panningModel = "equalpower", gm._panner && gm._panner.pan || xm(gm, Xm), "spatial" === Xm ? "undefined" !== typeof gm._panner.positionX ? (gm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime), gm._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), gm._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : gm._panner.setPosition(mm, 0, 0) : gm._panner.pan.setValueAtTime(mm, Howler.ctx.currentTime)), am._emit("stereo", gm._id)
          }
        }
        return am
      }, Howl.prototype.pos = function(mm, Qm, am, Xm) {
        var Om = this;
        if (!Om._webAudio) return Om;
        if ("loaded" !== Om._state) return Om._queue.push({
          event: "pos",
          action: function() {
            Om.pos(mm, Qm, am, Xm)
          }
        }), Om;
        if (Qm = "number" !== typeof Qm ? 0 : Qm, am = "number" !== typeof am ? -.5 : am, "undefined" === typeof Xm) {
          if ("number" !== typeof mm) return Om._pos;
          Om._pos = [mm, Qm, am]
        }
        for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
          var Ym = Om._soundById(nm[gm]);
          if (Ym) {
            if ("number" !== typeof mm) return Ym._pos;
            Ym._pos = [mm, Qm, am], Ym._node && (Ym._panner && !Ym._panner.pan || xm(Ym, "spatial"), "undefined" !== typeof Ym._panner.positionX ? (Ym._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime), Ym._panner.positionY.setValueAtTime(Qm, Howler.ctx.currentTime), Ym._panner.positionZ.setValueAtTime(am, Howler.ctx.currentTime)) : Ym._panner.setPosition(mm, Qm, am)), Om._emit("pos", Ym._id)
          }
        }
        return Om
      }, Howl.prototype.orientation = function(mm, Qm, am, Xm) {
        var Om = this;
        if (!Om._webAudio) return Om;
        if ("loaded" !== Om._state) return Om._queue.push({
          event: "orientation",
          action: function() {
            Om.orientation(mm, Qm, am, Xm)
          }
        }), Om;
        if (Qm = "number" !== typeof Qm ? Om._orientation[1] : Qm, am = "number" !== typeof am ? Om._orientation[2] : am, "undefined" === typeof Xm) {
          if ("number" !== typeof mm) return Om._orientation;
          Om._orientation = [mm, Qm, am]
        }
        for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
          var Ym = Om._soundById(nm[gm]);
          if (Ym) {
            if ("number" !== typeof mm) return Ym._orientation;
            Ym._orientation = [mm, Qm, am], Ym._node && (Ym._panner || (Ym._pos || (Ym._pos = Om._pos || [0, 0, -.5]), xm(Ym, "spatial")), "undefined" !== typeof Ym._panner.orientationX ? (Ym._panner.orientationX.setValueAtTime(mm, Howler.ctx.currentTime), Ym._panner.orientationY.setValueAtTime(Qm, Howler.ctx.currentTime), Ym._panner.orientationZ.setValueAtTime(am, Howler.ctx.currentTime)) : Ym._panner.setOrientation(mm, Qm, am)), Om._emit("orientation", Ym._id)
          }
        }
        return Om
      }, Howl.prototype.pannerAttr = function() {
        var mm, Qm, am, Xm = this,
          Om = arguments;
        if (!Xm._webAudio) return Xm;
        if (0 === Om.length) return Xm._pannerAttr;
        if (1 === Om.length) {
          if ("object" !== typeof Om[0]) return (am = Xm._soundById(parseInt(Om[0], 10))) ? am._pannerAttr : Xm._pannerAttr;
          mm = Om[0], "undefined" === typeof Qm && (mm.pannerAttr || (mm.pannerAttr = {
            coneInnerAngle: mm.coneInnerAngle,
            coneOuterAngle: mm.coneOuterAngle,
            coneOuterGain: mm.coneOuterGain,
            distanceModel: mm.distanceModel,
            maxDistance: mm.maxDistance,
            refDistance: mm.refDistance,
            rolloffFactor: mm.rolloffFactor,
            panningModel: mm.panningModel
          }), Xm._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof mm.pannerAttr.coneInnerAngle ? mm.pannerAttr.coneInnerAngle : Xm._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof mm.pannerAttr.coneOuterAngle ? mm.pannerAttr.coneOuterAngle : Xm._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof mm.pannerAttr.coneOuterGain ? mm.pannerAttr.coneOuterGain : Xm._coneOuterGain,
            distanceModel: "undefined" !== typeof mm.pannerAttr.distanceModel ? mm.pannerAttr.distanceModel : Xm._distanceModel,
            maxDistance: "undefined" !== typeof mm.pannerAttr.maxDistance ? mm.pannerAttr.maxDistance : Xm._maxDistance,
            refDistance: "undefined" !== typeof mm.pannerAttr.refDistance ? mm.pannerAttr.refDistance : Xm._refDistance,
            rolloffFactor: "undefined" !== typeof mm.pannerAttr.rolloffFactor ? mm.pannerAttr.rolloffFactor : Xm._rolloffFactor,
            panningModel: "undefined" !== typeof mm.pannerAttr.panningModel ? mm.pannerAttr.panningModel : Xm._panningModel
          })
        } else 2 === Om.length && (mm = Om[0], Qm = parseInt(Om[1], 10));
        for (var nm = Xm._getSoundIds(Qm), gm = 0; gm < nm.length; gm++)
          if (am = Xm._soundById(nm[gm])) {
            var Ym = am._pannerAttr;
            Ym = {
              coneInnerAngle: "undefined" !== typeof mm.coneInnerAngle ? mm.coneInnerAngle : Ym.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof mm.coneOuterAngle ? mm.coneOuterAngle : Ym.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof mm.coneOuterGain ? mm.coneOuterGain : Ym.coneOuterGain,
              distanceModel: "undefined" !== typeof mm.distanceModel ? mm.distanceModel : Ym.distanceModel,
              maxDistance: "undefined" !== typeof mm.maxDistance ? mm.maxDistance : Ym.maxDistance,
              refDistance: "undefined" !== typeof mm.refDistance ? mm.refDistance : Ym.refDistance,
              rolloffFactor: "undefined" !== typeof mm.rolloffFactor ? mm.rolloffFactor : Ym.rolloffFactor,
              panningModel: "undefined" !== typeof mm.panningModel ? mm.panningModel : Ym.panningModel
            };
            var cm = am._panner;
            cm ? (cm.coneInnerAngle = Ym.coneInnerAngle, cm.coneOuterAngle = Ym.coneOuterAngle, cm.coneOuterGain = Ym.coneOuterGain, cm.distanceModel = Ym.distanceModel, cm.maxDistance = Ym.maxDistance, cm.refDistance = Ym.refDistance, cm.rolloffFactor = Ym.rolloffFactor, cm.panningModel = Ym.panningModel) : (am._pos || (am._pos = Xm._pos || [0, 0, -.5]), xm(am, "spatial"))
          } return Xm
      }, Sound.prototype.init = function(mm) {
        return function() {
          var xm = this,
            Qm = xm._parent;
          xm._orientation = Qm._orientation, xm._stereo = Qm._stereo, xm._pos = Qm._pos, xm._pannerAttr = Qm._pannerAttr, mm.call(this), xm._stereo ? Qm.stereo(xm._stereo) : xm._pos && Qm.pos(xm._pos[0], xm._pos[1], xm._pos[2], xm._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(mm) {
        return function() {
          var xm = this,
            Qm = xm._parent;
          return xm._orientation = Qm._orientation, xm._stereo = Qm._stereo, xm._pos = Qm._pos, xm._pannerAttr = Qm._pannerAttr, xm._stereo ? Qm.stereo(xm._stereo) : xm._pos ? Qm.pos(xm._pos[0], xm._pos[1], xm._pos[2], xm._id) : xm._panner && (xm._panner.disconnect(0), xm._panner = void 0, Qm._refreshBuffer(xm)), mm.call(this)
        }
      }(Sound.prototype.reset);
      var xm = function(mm, xm) {
        "spatial" === (xm = xm || "spatial") ? (mm._panner = Howler.ctx.createPanner(), mm._panner.coneInnerAngle = mm._pannerAttr.coneInnerAngle, mm._panner.coneOuterAngle = mm._pannerAttr.coneOuterAngle, mm._panner.coneOuterGain = mm._pannerAttr.coneOuterGain, mm._panner.distanceModel = mm._pannerAttr.distanceModel, mm._panner.maxDistance = mm._pannerAttr.maxDistance, mm._panner.refDistance = mm._pannerAttr.refDistance, mm._panner.rolloffFactor = mm._pannerAttr.rolloffFactor, mm._panner.panningModel = mm._pannerAttr.panningModel, "undefined" !== typeof mm._panner.positionX ? (mm._panner.positionX.setValueAtTime(mm._pos[0], Howler.ctx.currentTime), mm._panner.positionY.setValueAtTime(mm._pos[1], Howler.ctx.currentTime), mm._panner.positionZ.setValueAtTime(mm._pos[2], Howler.ctx.currentTime)) : mm._panner.setPosition(mm._pos[0], mm._pos[1], mm._pos[2]), "undefined" !== typeof mm._panner.orientationX ? (mm._panner.orientationX.setValueAtTime(mm._orientation[0], Howler.ctx.currentTime), mm._panner.orientationY.setValueAtTime(mm._orientation[1], Howler.ctx.currentTime), mm._panner.orientationZ.setValueAtTime(mm._orientation[2], Howler.ctx.currentTime)) : mm._panner.setOrientation(mm._orientation[0], mm._orientation[1], mm._orientation[2])) : (mm._panner = Howler.ctx.createStereoPanner(), mm._panner.pan.setValueAtTime(mm._stereo, Howler.ctx.currentTime)), mm._panner.connect(mm._node), mm._paused || mm._parent.pause(mm._id, !0).play(mm._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);