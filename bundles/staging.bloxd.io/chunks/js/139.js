/*! For license information please see sc9uua.139.cd71a82d.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8656: (mm, Hm, Um) => {
    var dm;
    ! function() {
      var xm = function() {
        this.init()
      };
      xm.prototype = {
        init: function() {
          var mm = this || Am;
          return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, mm.masterGain = null, mm.noAudio = !1, mm.usingWebAudio = !0, mm.autoSuspend = !0, mm.ctx = null, mm.autoUnlock = !0, mm._setup(), mm
        },
        volume: function(mm) {
          var Hm = this || Am;
          if (mm = parseFloat(mm), Hm.ctx || am(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
            if (Hm._volume = mm, Hm._muted) return Hm;
            Hm.usingWebAudio && Hm.masterGain.gain.setValueAtTime(mm, Am.ctx.currentTime);
            for (var Um = 0; Um < Hm._howls.length; Um++)
              if (!Hm._howls[Um]._webAudio)
                for (var dm = Hm._howls[Um]._getSoundIds(), xm = 0; xm < dm.length; xm++) {
                  var Dm = Hm._howls[Um]._soundById(dm[xm]);
                  Dm && Dm._node && (Dm._node.volume = Dm._volume * mm)
                }
            return Hm
          }
          return Hm._volume
        },
        mute: function(mm) {
          var Hm = this || Am;
          Hm.ctx || am(), Hm._muted = mm, Hm.usingWebAudio && Hm.masterGain.gain.setValueAtTime(mm ? 0 : Hm._volume, Am.ctx.currentTime);
          for (var Um = 0; Um < Hm._howls.length; Um++)
            if (!Hm._howls[Um]._webAudio)
              for (var dm = Hm._howls[Um]._getSoundIds(), xm = 0; xm < dm.length; xm++) {
                var Dm = Hm._howls[Um]._soundById(dm[xm]);
                Dm && Dm._node && (Dm._node.muted = !!mm || Dm._muted)
              }
          return Hm
        },
        stop: function() {
          for (var mm = this || Am, Hm = 0; Hm < mm._howls.length; Hm++) mm._howls[Hm].stop();
          return mm
        },
        unload: function() {
          for (var mm = this || Am, Hm = mm._howls.length - 1; Hm >= 0; Hm--) mm._howls[Hm].unload();
          return mm.usingWebAudio && mm.ctx && "undefined" !== typeof mm.ctx.close && (mm.ctx.close(), mm.ctx = null, am()), mm
        },
        codecs: function(mm) {
          return (this || Am)._codecs[mm.replace(/^x-/, "")]
        },
        _setup: function() {
          var mm = this || Am;
          if (mm.state = mm.ctx && mm.ctx.state || "suspended", mm._autoSuspend(), !mm.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (mm._canPlayEvent = "canplay")
            } catch (Hm) {
              mm.noAudio = !0
            } else mm.noAudio = !0;
          try {
            (new Audio).muted && (mm.noAudio = !0)
          } catch (Hm) {}
          return mm.noAudio || mm._setupCodecs(), mm
        },
        _setupCodecs: function() {
          var mm = this || Am,
            Hm = null;
          try {
            Hm = "undefined" !== typeof Audio ? new Audio : null
          } catch (Fm) {
            return mm
          }
          if (!Hm || "function" !== typeof Hm.canPlayType) return mm;
          var Um = Hm.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            dm = mm._navigator ? mm._navigator.userAgent : "",
            xm = dm.match(/OPR\/([0-6].)/g),
            Dm = xm && parseInt(xm[0].split("/")[1], 10) < 33,
            Bm = -1 !== dm.indexOf("Safari") && -1 === dm.indexOf("Chrome"),
            Pm = dm.match(/Version\/(.*?) /),
            Lm = Bm && Pm && parseInt(Pm[1], 10) < 15;
          return mm._codecs = {
            mp3: !(Dm || !Um && !Hm.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Um,
            opus: !!Hm.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!Hm.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!Hm.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(Hm.canPlayType('audio/wav; codecs="1"') || Hm.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!Hm.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!Hm.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(Hm.canPlayType("audio/x-m4a;") || Hm.canPlayType("audio/m4a;") || Hm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(Hm.canPlayType("audio/x-m4b;") || Hm.canPlayType("audio/m4b;") || Hm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(Hm.canPlayType("audio/x-mp4;") || Hm.canPlayType("audio/mp4;") || Hm.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Lm || !Hm.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Lm || !Hm.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!Hm.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(Hm.canPlayType("audio/x-flac;") || Hm.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, mm
        },
        _unlockAudio: function() {
          var mm = this || Am;
          if (!mm._audioUnlocked && mm.ctx) {
            mm._audioUnlocked = !1, mm.autoUnlock = !1, mm._mobileUnloaded || 44100 === mm.ctx.sampleRate || (mm._mobileUnloaded = !0, mm.unload()), mm._scratchBuffer = mm.ctx.createBuffer(1, 1, 22050);
            var Hm = function(Um) {
              for (; mm._html5AudioPool.length < mm.html5PoolSize;) try {
                var dm = new Audio;
                dm._unlocked = !0, mm._releaseHtml5Audio(dm)
              } catch (Um) {
                mm.noAudio = !0;
                break
              }
              for (var xm = 0; xm < mm._howls.length; xm++)
                if (!mm._howls[xm]._webAudio)
                  for (var Am = mm._howls[xm]._getSoundIds(), Dm = 0; Dm < Am.length; Dm++) {
                    var Bm = mm._howls[xm]._soundById(Am[Dm]);
                    Bm && Bm._node && !Bm._node._unlocked && (Bm._node._unlocked = !0, Bm._node.load())
                  }
              mm._autoResume();
              var Pm = mm.ctx.createBufferSource();
              Pm.buffer = mm._scratchBuffer, Pm.connect(mm.ctx.destination), "undefined" === typeof Pm.start ? Pm.noteOn(0) : Pm.start(0), "function" === typeof mm.ctx.resume && mm.ctx.resume(), Pm.onended = function() {
                Pm.disconnect(0), mm._audioUnlocked = !0, document.removeEventListener("touchstart", Hm, !0), document.removeEventListener("touchend", Hm, !0), document.removeEventListener("click", Hm, !0), document.removeEventListener("keydown", Hm, !0);
                for (var Um = 0; Um < mm._howls.length; Um++) mm._howls[Um]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", Hm, !0), document.addEventListener("touchend", Hm, !0), document.addEventListener("click", Hm, !0), document.addEventListener("keydown", Hm, !0), mm
          }
        },
        _obtainHtml5Audio: function() {
          var mm = this || Am;
          if (mm._html5AudioPool.length) return mm._html5AudioPool.pop();
          var Hm = (new Audio).play();
          return Hm && "undefined" !== typeof Promise && (Hm instanceof Promise || "function" === typeof Hm.then) && Hm.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(mm) {
          var Hm = this || Am;
          return mm._unlocked && Hm._html5AudioPool.push(mm), Hm
        },
        _autoSuspend: function() {
          var mm = this;
          if (mm.autoSuspend && mm.ctx && "undefined" !== typeof mm.ctx.suspend && Am.usingWebAudio) {
            for (var Hm = 0; Hm < mm._howls.length; Hm++)
              if (mm._howls[Hm]._webAudio)
                for (var Um = 0; Um < mm._howls[Hm]._sounds.length; Um++)
                  if (!mm._howls[Hm]._sounds[Um]._paused) return mm;
            return mm._suspendTimer && clearTimeout(mm._suspendTimer), mm._suspendTimer = setTimeout((function() {
              if (mm.autoSuspend) {
                mm._suspendTimer = null, mm.state = "suspending";
                var Hm = function() {
                  mm.state = "suspended", mm._resumeAfterSuspend && (delete mm._resumeAfterSuspend, mm._autoResume())
                };
                mm.ctx.suspend().then(Hm, Hm)
              }
            }), 3e4), mm
          }
        },
        _autoResume: function() {
          var mm = this;
          if (mm.ctx && "undefined" !== typeof mm.ctx.resume && Am.usingWebAudio) return "running" === mm.state && "interrupted" !== mm.ctx.state && mm._suspendTimer ? (clearTimeout(mm._suspendTimer), mm._suspendTimer = null) : "suspended" === mm.state || "running" === mm.state && "interrupted" === mm.ctx.state ? (mm.ctx.resume().then((function() {
            mm.state = "running";
            for (var Hm = 0; Hm < mm._howls.length; Hm++) mm._howls[Hm]._emit("resume")
          })), mm._suspendTimer && (clearTimeout(mm._suspendTimer), mm._suspendTimer = null)) : "suspending" === mm.state && (mm._resumeAfterSuspend = !0), mm
        }
      };
      var Am = new xm,
        Dm = function(mm) {
          mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
        };
      Dm.prototype = {
        init: function(mm) {
          var Hm = this;
          return Am.ctx || am(), Hm._autoplay = mm.autoplay || !1, Hm._format = "string" !== typeof mm.format ? mm.format : [mm.format], Hm._html5 = mm.html5 || !1, Hm._muted = mm.mute || !1, Hm._loop = mm.loop || !1, Hm._pool = mm.pool || 5, Hm._preload = "boolean" !== typeof mm.preload && "metadata" !== mm.preload || mm.preload, Hm._rate = mm.rate || 1, Hm._sprite = mm.sprite || {}, Hm._src = "string" !== typeof mm.src ? mm.src : [mm.src], Hm._volume = void 0 !== mm.volume ? mm.volume : 1, Hm._xhr = {
            method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
            headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
            withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
          }, Hm._duration = 0, Hm._state = "unloaded", Hm._sounds = [], Hm._endTimers = {}, Hm._queue = [], Hm._playLock = !1, Hm._onend = mm.onend ? [{
            fn: mm.onend
          }] : [], Hm._onfade = mm.onfade ? [{
            fn: mm.onfade
          }] : [], Hm._onload = mm.onload ? [{
            fn: mm.onload
          }] : [], Hm._onloaderror = mm.onloaderror ? [{
            fn: mm.onloaderror
          }] : [], Hm._onplayerror = mm.onplayerror ? [{
            fn: mm.onplayerror
          }] : [], Hm._onpause = mm.onpause ? [{
            fn: mm.onpause
          }] : [], Hm._onplay = mm.onplay ? [{
            fn: mm.onplay
          }] : [], Hm._onstop = mm.onstop ? [{
            fn: mm.onstop
          }] : [], Hm._onmute = mm.onmute ? [{
            fn: mm.onmute
          }] : [], Hm._onvolume = mm.onvolume ? [{
            fn: mm.onvolume
          }] : [], Hm._onrate = mm.onrate ? [{
            fn: mm.onrate
          }] : [], Hm._onseek = mm.onseek ? [{
            fn: mm.onseek
          }] : [], Hm._onunlock = mm.onunlock ? [{
            fn: mm.onunlock
          }] : [], Hm._onresume = [], Hm._webAudio = Am.usingWebAudio && !Hm._html5, "undefined" !== typeof Am.ctx && Am.ctx && Am.autoUnlock && Am._unlockAudio(), Am._howls.push(Hm), Hm._autoplay && Hm._queue.push({
            event: "play",
            action: function() {
              Hm.play()
            }
          }), Hm._preload && "none" !== Hm._preload && Hm.load(), Hm
        },
        load: function() {
          var mm = this,
            Hm = null;
          if (Am.noAudio) mm._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof mm._src && (mm._src = [mm._src]);
            for (var Um = 0; Um < mm._src.length; Um++) {
              var dm, xm;
              if (mm._format && mm._format[Um]) dm = mm._format[Um];
              else {
                if ("string" !== typeof(xm = mm._src[Um])) {
                  mm._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(dm = /^data:audio\/([^;,]+);/i.exec(xm)) || (dm = /\.([^.]+)$/.exec(xm.split("?", 1)[0])), dm && (dm = dm[1].toLowerCase())
              }
              if (dm || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), dm && Am.codecs(dm)) {
                Hm = mm._src[Um];
                break
              }
            }
            if (Hm) return mm._src = Hm, mm._state = "loading", "https:" === window.location.protocol && "http:" === Hm.slice(0, 5) && (mm._html5 = !0, mm._webAudio = !1), new Bm(mm), mm._webAudio && Lm(mm), mm;
            mm._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(mm, Hm) {
          var Um = this,
            dm = null;
          if ("number" === typeof mm) dm = mm, mm = null;
          else {
            if ("string" === typeof mm && "loaded" === Um._state && !Um._sprite[mm]) return null;
            if ("undefined" === typeof mm && (mm = "__default", !Um._playLock)) {
              for (var xm = 0, Dm = 0; Dm < Um._sounds.length; Dm++) Um._sounds[Dm]._paused && !Um._sounds[Dm]._ended && (xm++, dm = Um._sounds[Dm]._id);
              1 === xm ? mm = null : dm = null
            }
          }
          var Bm = dm ? Um._soundById(dm) : Um._inactiveSound();
          if (!Bm) return null;
          if (dm && !mm && (mm = Bm._sprite || "__default"), "loaded" !== Um._state) {
            Bm._sprite = mm, Bm._ended = !1;
            var Pm = Bm._id;
            return Um._queue.push({
              event: "play",
              action: function() {
                Um.play(Pm)
              }
            }), Pm
          }
          if (dm && !Bm._paused) return Hm || Um._loadQueue("play"), Bm._id;
          Um._webAudio && Am._autoResume();
          var Lm = Math.max(0, Bm._seek > 0 ? Bm._seek : Um._sprite[mm][0] / 1e3),
            Fm = Math.max(0, (Um._sprite[mm][0] + Um._sprite[mm][1]) / 1e3 - Lm),
            hm = 1e3 * Fm / Math.abs(Bm._rate),
            bm = Um._sprite[mm][0] / 1e3,
            am = (Um._sprite[mm][0] + Um._sprite[mm][1]) / 1e3;
          Bm._sprite = mm, Bm._ended = !1;
          var km = function() {
            Bm._paused = !1, Bm._seek = Lm, Bm._start = bm, Bm._stop = am, Bm._loop = !(!Bm._loop && !Um._sprite[mm][2])
          };
          if (!(Lm >= am)) {
            var Rm = Bm._node;
            if (Um._webAudio) {
              var lm = function() {
                Um._playLock = !1, km(), Um._refreshBuffer(Bm);
                var mm = Bm._muted || Um._muted ? 0 : Bm._volume;
                Rm.gain.setValueAtTime(mm, Am.ctx.currentTime), Bm._playStart = Am.ctx.currentTime, "undefined" === typeof Rm.bufferSource.start ? Bm._loop ? Rm.bufferSource.noteGrainOn(0, Lm, 86400) : Rm.bufferSource.noteGrainOn(0, Lm, Fm) : Bm._loop ? Rm.bufferSource.start(0, Lm, 86400) : Rm.bufferSource.start(0, Lm, Fm), hm !== 1 / 0 && (Um._endTimers[Bm._id] = setTimeout(Um._ended.bind(Um, Bm), hm)), Hm || setTimeout((function() {
                  Um._emit("play", Bm._id), Um._loadQueue()
                }), 0)
              };
              "running" === Am.state && "interrupted" !== Am.ctx.state ? lm() : (Um._playLock = !0, Um.once("resume", lm), Um._clearTimer(Bm._id))
            } else {
              var Im = function() {
                Rm.currentTime = Lm, Rm.muted = Bm._muted || Um._muted || Am._muted || Rm.muted, Rm.volume = Bm._volume * Am.volume(), Rm.playbackRate = Bm._rate;
                try {
                  var dm = Rm.play();
                  if (dm && "undefined" !== typeof Promise && (dm instanceof Promise || "function" === typeof dm.then) ? (Um._playLock = !0, km(), dm.then((function() {
                      Um._playLock = !1, Rm._unlocked = !0, Hm ? Um._loadQueue() : Um._emit("play", Bm._id)
                    })).catch((function() {
                      Um._playLock = !1, Um._emit("playerror", Bm._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Bm._ended = !0, Bm._paused = !0
                    }))) : Hm || (Um._playLock = !1, km(), Um._emit("play", Bm._id)), Rm.playbackRate = Bm._rate, Rm.paused) return void Um._emit("playerror", Bm._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== mm || Bm._loop ? Um._endTimers[Bm._id] = setTimeout(Um._ended.bind(Um, Bm), hm) : (Um._endTimers[Bm._id] = function() {
                    Um._ended(Bm), Rm.removeEventListener("ended", Um._endTimers[Bm._id], !1)
                  }, Rm.addEventListener("ended", Um._endTimers[Bm._id], !1))
                } catch (xm) {
                  Um._emit("playerror", Bm._id, xm)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Rm.src && (Rm.src = Um._src, Rm.load());
              var Nm = window && window.ejecta || !Rm.readyState && Am._navigator.isCocoonJS;
              if (Rm.readyState >= 3 || Nm) Im();
              else {
                Um._playLock = !0, Um._state = "loading";
                var sm = function() {
                  Um._state = "loaded", Im(), Rm.removeEventListener(Am._canPlayEvent, sm, !1)
                };
                Rm.addEventListener(Am._canPlayEvent, sm, !1), Um._clearTimer(Bm._id)
              }
            }
            return Bm._id
          }
          Um._ended(Bm)
        },
        pause: function(mm) {
          var Hm = this;
          if ("loaded" !== Hm._state || Hm._playLock) return Hm._queue.push({
            event: "pause",
            action: function() {
              Hm.pause(mm)
            }
          }), Hm;
          for (var Um = Hm._getSoundIds(mm), dm = 0; dm < Um.length; dm++) {
            Hm._clearTimer(Um[dm]);
            var xm = Hm._soundById(Um[dm]);
            if (xm && !xm._paused && (xm._seek = Hm.seek(Um[dm]), xm._rateSeek = 0, xm._paused = !0, Hm._stopFade(Um[dm]), xm._node))
              if (Hm._webAudio) {
                if (!xm._node.bufferSource) continue;
                "undefined" === typeof xm._node.bufferSource.stop ? xm._node.bufferSource.noteOff(0) : xm._node.bufferSource.stop(0), Hm._cleanBuffer(xm._node)
              } else isNaN(xm._node.duration) && xm._node.duration !== 1 / 0 || xm._node.pause();
            arguments[1] || Hm._emit("pause", xm ? xm._id : null)
          }
          return Hm
        },
        stop: function(mm, Hm) {
          var Um = this;
          if ("loaded" !== Um._state || Um._playLock) return Um._queue.push({
            event: "stop",
            action: function() {
              Um.stop(mm)
            }
          }), Um;
          for (var dm = Um._getSoundIds(mm), xm = 0; xm < dm.length; xm++) {
            Um._clearTimer(dm[xm]);
            var Am = Um._soundById(dm[xm]);
            Am && (Am._seek = Am._start || 0, Am._rateSeek = 0, Am._paused = !0, Am._ended = !0, Um._stopFade(dm[xm]), Am._node && (Um._webAudio ? Am._node.bufferSource && ("undefined" === typeof Am._node.bufferSource.stop ? Am._node.bufferSource.noteOff(0) : Am._node.bufferSource.stop(0), Um._cleanBuffer(Am._node)) : isNaN(Am._node.duration) && Am._node.duration !== 1 / 0 || (Am._node.currentTime = Am._start || 0, Am._node.pause(), Am._node.duration === 1 / 0 && Um._clearSound(Am._node))), Hm || Um._emit("stop", Am._id))
          }
          return Um
        },
        mute: function(mm, Hm) {
          var Um = this;
          if ("loaded" !== Um._state || Um._playLock) return Um._queue.push({
            event: "mute",
            action: function() {
              Um.mute(mm, Hm)
            }
          }), Um;
          if ("undefined" === typeof Hm) {
            if ("boolean" !== typeof mm) return Um._muted;
            Um._muted = mm
          }
          for (var dm = Um._getSoundIds(Hm), xm = 0; xm < dm.length; xm++) {
            var Dm = Um._soundById(dm[xm]);
            Dm && (Dm._muted = mm, Dm._interval && Um._stopFade(Dm._id), Um._webAudio && Dm._node ? Dm._node.gain.setValueAtTime(mm ? 0 : Dm._volume, Am.ctx.currentTime) : Dm._node && (Dm._node.muted = !!Am._muted || mm), Um._emit("mute", Dm._id))
          }
          return Um
        },
        volume: function() {
          var mm, Hm, Um, dm = this,
            xm = arguments;
          if (0 === xm.length) return dm._volume;
          if (1 === xm.length || 2 === xm.length && "undefined" === typeof xm[1] ? dm._getSoundIds().indexOf(xm[0]) >= 0 ? Hm = parseInt(xm[0], 10) : mm = parseFloat(xm[0]) : xm.length >= 2 && (mm = parseFloat(xm[0]), Hm = parseInt(xm[1], 10)), !("undefined" !== typeof mm && mm >= 0 && mm <= 1)) return (Um = Hm ? dm._soundById(Hm) : dm._sounds[0]) ? Um._volume : 0;
          if ("loaded" !== dm._state || dm._playLock) return dm._queue.push({
            event: "volume",
            action: function() {
              dm.volume.apply(dm, xm)
            }
          }), dm;
          "undefined" === typeof Hm && (dm._volume = mm), Hm = dm._getSoundIds(Hm);
          for (var Dm = 0; Dm < Hm.length; Dm++)(Um = dm._soundById(Hm[Dm])) && (Um._volume = mm, xm[2] || dm._stopFade(Hm[Dm]), dm._webAudio && Um._node && !Um._muted ? Um._node.gain.setValueAtTime(mm, Am.ctx.currentTime) : Um._node && !Um._muted && (Um._node.volume = mm * Am.volume()), dm._emit("volume", Um._id));
          return dm
        },
        fade: function(mm, Hm, Um, dm) {
          var xm = this;
          if ("loaded" !== xm._state || xm._playLock) return xm._queue.push({
            event: "fade",
            action: function() {
              xm.fade(mm, Hm, Um, dm)
            }
          }), xm;
          mm = Math.min(Math.max(0, parseFloat(mm)), 1), Hm = Math.min(Math.max(0, parseFloat(Hm)), 1), Um = parseFloat(Um), xm.volume(mm, dm);
          for (var Dm = xm._getSoundIds(dm), Bm = 0; Bm < Dm.length; Bm++) {
            var Pm = xm._soundById(Dm[Bm]);
            if (Pm) {
              if (dm || xm._stopFade(Dm[Bm]), xm._webAudio && !Pm._muted) {
                var Lm = Am.ctx.currentTime,
                  Fm = Lm + Um / 1e3;
                Pm._volume = mm, Pm._node.gain.setValueAtTime(mm, Lm), Pm._node.gain.linearRampToValueAtTime(Hm, Fm)
              }
              xm._startFadeInterval(Pm, mm, Hm, Um, Dm[Bm], "undefined" === typeof dm)
            }
          }
          return xm
        },
        _startFadeInterval: function(mm, Hm, Um, dm, xm, Am) {
          var Dm = this,
            Bm = Hm,
            Pm = Um - Hm,
            Lm = Math.abs(Pm / .01),
            Fm = Math.max(4, Lm > 0 ? dm / Lm : dm),
            hm = Date.now();
          mm._fadeTo = Um, mm._interval = setInterval((function() {
            var xm = (Date.now() - hm) / dm;
            hm = Date.now(), Bm += Pm * xm, Bm = Math.round(100 * Bm) / 100, Bm = Pm < 0 ? Math.max(Um, Bm) : Math.min(Um, Bm), Dm._webAudio ? mm._volume = Bm : Dm.volume(Bm, mm._id, !0), Am && (Dm._volume = Bm), (Um < Hm && Bm <= Um || Um > Hm && Bm >= Um) && (clearInterval(mm._interval), mm._interval = null, mm._fadeTo = null, Dm.volume(Um, mm._id), Dm._emit("fade", mm._id))
          }), Fm)
        },
        _stopFade: function(mm) {
          var Hm = this,
            Um = Hm._soundById(mm);
          return Um && Um._interval && (Hm._webAudio && Um._node.gain.cancelScheduledValues(Am.ctx.currentTime), clearInterval(Um._interval), Um._interval = null, Hm.volume(Um._fadeTo, mm), Um._fadeTo = null, Hm._emit("fade", mm)), Hm
        },
        loop: function() {
          var mm, Hm, Um, dm = this,
            xm = arguments;
          if (0 === xm.length) return dm._loop;
          if (1 === xm.length) {
            if ("boolean" !== typeof xm[0]) return !!(Um = dm._soundById(parseInt(xm[0], 10))) && Um._loop;
            mm = xm[0], dm._loop = mm
          } else 2 === xm.length && (mm = xm[0], Hm = parseInt(xm[1], 10));
          for (var Am = dm._getSoundIds(Hm), Dm = 0; Dm < Am.length; Dm++)(Um = dm._soundById(Am[Dm])) && (Um._loop = mm, dm._webAudio && Um._node && Um._node.bufferSource && (Um._node.bufferSource.loop = mm, mm && (Um._node.bufferSource.loopStart = Um._start || 0, Um._node.bufferSource.loopEnd = Um._stop, dm.playing(Am[Dm]) && (dm.pause(Am[Dm], !0), dm.play(Am[Dm], !0)))));
          return dm
        },
        rate: function() {
          var mm, Hm, Um, dm = this,
            xm = arguments;
          if (0 === xm.length) Hm = dm._sounds[0]._id;
          else if (1 === xm.length) {
            dm._getSoundIds().indexOf(xm[0]) >= 0 ? Hm = parseInt(xm[0], 10) : mm = parseFloat(xm[0])
          } else 2 === xm.length && (mm = parseFloat(xm[0]), Hm = parseInt(xm[1], 10));
          if ("number" !== typeof mm) return (Um = dm._soundById(Hm)) ? Um._rate : dm._rate;
          if ("loaded" !== dm._state || dm._playLock) return dm._queue.push({
            event: "rate",
            action: function() {
              dm.rate.apply(dm, xm)
            }
          }), dm;
          "undefined" === typeof Hm && (dm._rate = mm), Hm = dm._getSoundIds(Hm);
          for (var Dm = 0; Dm < Hm.length; Dm++)
            if (Um = dm._soundById(Hm[Dm])) {
              dm.playing(Hm[Dm]) && (Um._rateSeek = dm.seek(Hm[Dm]), Um._playStart = dm._webAudio ? Am.ctx.currentTime : Um._playStart), Um._rate = mm, dm._webAudio && Um._node && Um._node.bufferSource ? Um._node.bufferSource.playbackRate.setValueAtTime(mm, Am.ctx.currentTime) : Um._node && (Um._node.playbackRate = mm);
              var Bm = dm.seek(Hm[Dm]),
                Pm = 1e3 * ((dm._sprite[Um._sprite][0] + dm._sprite[Um._sprite][1]) / 1e3 - Bm) / Math.abs(Um._rate);
              !dm._endTimers[Hm[Dm]] && Um._paused || (dm._clearTimer(Hm[Dm]), dm._endTimers[Hm[Dm]] = setTimeout(dm._ended.bind(dm, Um), Pm)), dm._emit("rate", Um._id)
            } return dm
        },
        seek: function() {
          var mm, Hm, Um = this,
            dm = arguments;
          if (0 === dm.length) Um._sounds.length && (Hm = Um._sounds[0]._id);
          else if (1 === dm.length) {
            Um._getSoundIds().indexOf(dm[0]) >= 0 ? Hm = parseInt(dm[0], 10) : Um._sounds.length && (Hm = Um._sounds[0]._id, mm = parseFloat(dm[0]))
          } else 2 === dm.length && (mm = parseFloat(dm[0]), Hm = parseInt(dm[1], 10));
          if ("undefined" === typeof Hm) return 0;
          if ("number" === typeof mm && ("loaded" !== Um._state || Um._playLock)) return Um._queue.push({
            event: "seek",
            action: function() {
              Um.seek.apply(Um, dm)
            }
          }), Um;
          var xm = Um._soundById(Hm);
          if (xm) {
            if (!("number" === typeof mm && mm >= 0)) {
              if (Um._webAudio) {
                var Dm = Um.playing(Hm) ? Am.ctx.currentTime - xm._playStart : 0,
                  Bm = xm._rateSeek ? xm._rateSeek - xm._seek : 0;
                return xm._seek + (Bm + Dm * Math.abs(xm._rate))
              }
              return xm._node.currentTime
            }
            var Pm = Um.playing(Hm);
            Pm && Um.pause(Hm, !0), xm._seek = mm, xm._ended = !1, Um._clearTimer(Hm), Um._webAudio || !xm._node || isNaN(xm._node.duration) || (xm._node.currentTime = mm);
            var Lm = function() {
              Pm && Um.play(Hm, !0), Um._emit("seek", Hm)
            };
            if (Pm && !Um._webAudio) {
              var Fm = function() {
                Um._playLock ? setTimeout(Fm, 0) : Lm()
              };
              setTimeout(Fm, 0)
            } else Lm()
          }
          return Um
        },
        playing: function(mm) {
          var Hm = this;
          if ("number" === typeof mm) {
            var Um = Hm._soundById(mm);
            return !!Um && !Um._paused
          }
          for (var dm = 0; dm < Hm._sounds.length; dm++)
            if (!Hm._sounds[dm]._paused) return !0;
          return !1
        },
        duration: function(mm) {
          var Hm = this,
            Um = Hm._duration,
            dm = Hm._soundById(mm);
          return dm && (Um = Hm._sprite[dm._sprite][1] / 1e3), Um
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var mm = this, Hm = mm._sounds, Um = 0; Um < Hm.length; Um++) Hm[Um]._paused || mm.stop(Hm[Um]._id), mm._webAudio || (mm._clearSound(Hm[Um]._node), Hm[Um]._node.removeEventListener("error", Hm[Um]._errorFn, !1), Hm[Um]._node.removeEventListener(Am._canPlayEvent, Hm[Um]._loadFn, !1), Hm[Um]._node.removeEventListener("ended", Hm[Um]._endFn, !1), Am._releaseHtml5Audio(Hm[Um]._node)), delete Hm[Um]._node, mm._clearTimer(Hm[Um]._id);
          var dm = Am._howls.indexOf(mm);
          dm >= 0 && Am._howls.splice(dm, 1);
          var xm = !0;
          for (Um = 0; Um < Am._howls.length; Um++)
            if (Am._howls[Um]._src === mm._src || mm._src.indexOf(Am._howls[Um]._src) >= 0) {
              xm = !1;
              break
            } return Pm && xm && delete Pm[mm._src], Am.noAudio = !1, mm._state = "unloaded", mm._sounds = [], mm = null, null
        },
        on: function(mm, Hm, Um, dm) {
          var xm = this["_on" + mm];
          return "function" === typeof Hm && xm.push(dm ? {
            id: Um,
            fn: Hm,
            once: dm
          } : {
            id: Um,
            fn: Hm
          }), this
        },
        off: function(mm, Hm, Um) {
          var dm = this,
            xm = dm["_on" + mm],
            Am = 0;
          if ("number" === typeof Hm && (Um = Hm, Hm = null), Hm || Um)
            for (Am = 0; Am < xm.length; Am++) {
              var Dm = Um === xm[Am].id;
              if (Hm === xm[Am].fn && Dm || !Hm && Dm) {
                xm.splice(Am, 1);
                break
              }
            } else if (mm) dm["_on" + mm] = [];
            else {
              var Bm = Object.keys(dm);
              for (Am = 0; Am < Bm.length; Am++) 0 === Bm[Am].indexOf("_on") && Array.isArray(dm[Bm[Am]]) && (dm[Bm[Am]] = [])
            } return dm
        },
        once: function(mm, Hm, Um) {
          return this.on(mm, Hm, Um, 1), this
        },
        _emit: function(mm, Hm, Um) {
          for (var dm = this, xm = dm["_on" + mm], Am = xm.length - 1; Am >= 0; Am--) xm[Am].id && xm[Am].id !== Hm && "load" !== mm || (setTimeout(function(mm) {
            mm.call(this, Hm, Um)
          }.bind(dm, xm[Am].fn), 0), xm[Am].once && dm.off(mm, xm[Am].fn, xm[Am].id));
          return dm._loadQueue(mm), dm
        },
        _loadQueue: function(mm) {
          var Hm = this;
          if (Hm._queue.length > 0) {
            var Um = Hm._queue[0];
            Um.event === mm && (Hm._queue.shift(), Hm._loadQueue()), mm || Um.action()
          }
          return Hm
        },
        _ended: function(mm) {
          var Hm = this,
            Um = mm._sprite;
          if (!Hm._webAudio && mm._node && !mm._node.paused && !mm._node.ended && mm._node.currentTime < mm._stop) return setTimeout(Hm._ended.bind(Hm, mm), 100), Hm;
          var dm = !(!mm._loop && !Hm._sprite[Um][2]);
          if (Hm._emit("end", mm._id), !Hm._webAudio && dm && Hm.stop(mm._id, !0).play(mm._id), Hm._webAudio && dm) {
            Hm._emit("play", mm._id), mm._seek = mm._start || 0, mm._rateSeek = 0, mm._playStart = Am.ctx.currentTime;
            var xm = 1e3 * (mm._stop - mm._start) / Math.abs(mm._rate);
            Hm._endTimers[mm._id] = setTimeout(Hm._ended.bind(Hm, mm), xm)
          }
          return Hm._webAudio && !dm && (mm._paused = !0, mm._ended = !0, mm._seek = mm._start || 0, mm._rateSeek = 0, Hm._clearTimer(mm._id), Hm._cleanBuffer(mm._node), Am._autoSuspend()), Hm._webAudio || dm || Hm.stop(mm._id, !0), Hm
        },
        _clearTimer: function(mm) {
          var Hm = this;
          if (Hm._endTimers[mm]) {
            if ("function" !== typeof Hm._endTimers[mm]) clearTimeout(Hm._endTimers[mm]);
            else {
              var Um = Hm._soundById(mm);
              Um && Um._node && Um._node.removeEventListener("ended", Hm._endTimers[mm], !1)
            }
            delete Hm._endTimers[mm]
          }
          return Hm
        },
        _soundById: function(mm) {
          for (var Hm = this, Um = 0; Um < Hm._sounds.length; Um++)
            if (mm === Hm._sounds[Um]._id) return Hm._sounds[Um];
          return null
        },
        _inactiveSound: function() {
          var mm = this;
          mm._drain();
          for (var Hm = 0; Hm < mm._sounds.length; Hm++)
            if (mm._sounds[Hm]._ended) return mm._sounds[Hm].reset();
          return new Bm(mm)
        },
        _drain: function() {
          var mm = this,
            Hm = mm._pool,
            Um = 0,
            dm = 0;
          if (!(mm._sounds.length < Hm)) {
            for (dm = 0; dm < mm._sounds.length; dm++) mm._sounds[dm]._ended && Um++;
            for (dm = mm._sounds.length - 1; dm >= 0; dm--) {
              if (Um <= Hm) return;
              mm._sounds[dm]._ended && (mm._webAudio && mm._sounds[dm]._node && mm._sounds[dm]._node.disconnect(0), mm._sounds.splice(dm, 1), Um--)
            }
          }
        },
        _getSoundIds: function(mm) {
          if ("undefined" === typeof mm) {
            for (var Hm = [], Um = 0; Um < this._sounds.length; Um++) Hm.push(this._sounds[Um]._id);
            return Hm
          }
          return [mm]
        },
        _refreshBuffer: function(mm) {
          return mm._node.bufferSource = Am.ctx.createBufferSource(), mm._node.bufferSource.buffer = Pm[this._src], mm._panner ? mm._node.bufferSource.connect(mm._panner) : mm._node.bufferSource.connect(mm._node), mm._node.bufferSource.loop = mm._loop, mm._loop && (mm._node.bufferSource.loopStart = mm._start || 0, mm._node.bufferSource.loopEnd = mm._stop || 0), mm._node.bufferSource.playbackRate.setValueAtTime(mm._rate, Am.ctx.currentTime), this
        },
        _cleanBuffer: function(mm) {
          var Hm = Am._navigator && Am._navigator.vendor.indexOf("Apple") >= 0;
          if (Am._scratchBuffer && mm.bufferSource && (mm.bufferSource.onended = null, mm.bufferSource.disconnect(0), Hm)) try {
            mm.bufferSource.buffer = Am._scratchBuffer
          } catch (Um) {}
          return mm.bufferSource = null, this
        },
        _clearSound: function(mm) {
          /MSIE |Trident\//.test(Am._navigator && Am._navigator.userAgent) || (mm.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Bm = function(mm) {
        this._parent = mm, this.init()
      };
      Bm.prototype = {
        init: function() {
          var mm = this,
            Hm = mm._parent;
          return mm._muted = Hm._muted, mm._loop = Hm._loop, mm._volume = Hm._volume, mm._rate = Hm._rate, mm._seek = 0, mm._paused = !0, mm._ended = !0, mm._sprite = "__default", mm._id = ++Am._counter, Hm._sounds.push(mm), mm.create(), mm
        },
        create: function() {
          var mm = this,
            Hm = mm._parent,
            Um = Am._muted || mm._muted || mm._parent._muted ? 0 : mm._volume;
          return Hm._webAudio ? (mm._node = "undefined" === typeof Am.ctx.createGain ? Am.ctx.createGainNode() : Am.ctx.createGain(), mm._node.gain.setValueAtTime(Um, Am.ctx.currentTime), mm._node.paused = !0, mm._node.connect(Am.masterGain)) : Am.noAudio || (mm._node = Am._obtainHtml5Audio(), mm._errorFn = mm._errorListener.bind(mm), mm._node.addEventListener("error", mm._errorFn, !1), mm._loadFn = mm._loadListener.bind(mm), mm._node.addEventListener(Am._canPlayEvent, mm._loadFn, !1), mm._endFn = mm._endListener.bind(mm), mm._node.addEventListener("ended", mm._endFn, !1), mm._node.src = Hm._src, mm._node.preload = !0 === Hm._preload ? "auto" : Hm._preload, mm._node.volume = Um * Am.volume(), mm._node.load()), mm
        },
        reset: function() {
          var mm = this,
            Hm = mm._parent;
          return mm._muted = Hm._muted, mm._loop = Hm._loop, mm._volume = Hm._volume, mm._rate = Hm._rate, mm._seek = 0, mm._rateSeek = 0, mm._paused = !0, mm._ended = !0, mm._sprite = "__default", mm._id = ++Am._counter, mm
        },
        _errorListener: function() {
          var mm = this;
          mm._parent._emit("loaderror", mm._id, mm._node.error ? mm._node.error.code : 0), mm._node.removeEventListener("error", mm._errorFn, !1)
        },
        _loadListener: function() {
          var mm = this,
            Hm = mm._parent;
          Hm._duration = Math.ceil(10 * mm._node.duration) / 10, 0 === Object.keys(Hm._sprite).length && (Hm._sprite = {
            __default: [0, 1e3 * Hm._duration]
          }), "loaded" !== Hm._state && (Hm._state = "loaded", Hm._emit("load"), Hm._loadQueue()), mm._node.removeEventListener(Am._canPlayEvent, mm._loadFn, !1)
        },
        _endListener: function() {
          var mm = this,
            Hm = mm._parent;
          Hm._duration === 1 / 0 && (Hm._duration = Math.ceil(10 * mm._node.duration) / 10, Hm._sprite.__default[1] === 1 / 0 && (Hm._sprite.__default[1] = 1e3 * Hm._duration), Hm._ended(mm)), mm._node.removeEventListener("ended", mm._endFn, !1)
        }
      };
      var Pm = {},
        Lm = function(mm) {
          var Hm = mm._src;
          if (Pm[Hm]) return mm._duration = Pm[Hm].duration, void bm(mm);
          if (/^data:[^;]+;base64,/.test(Hm)) {
            for (var Um = atob(Hm.split(",")[1]), dm = new Uint8Array(Um.length), xm = 0; xm < Um.length; ++xm) dm[xm] = Um.charCodeAt(xm);
            hm(dm.buffer, mm)
          } else {
            var Am = new XMLHttpRequest;
            Am.open(mm._xhr.method, Hm, !0), Am.withCredentials = mm._xhr.withCredentials, Am.responseType = "arraybuffer", mm._xhr.headers && Object.keys(mm._xhr.headers).forEach((function(Hm) {
              Am.setRequestHeader(Hm, mm._xhr.headers[Hm])
            })), Am.onload = function() {
              var Hm = (Am.status + "")[0];
              "0" === Hm || "2" === Hm || "3" === Hm ? hm(Am.response, mm) : mm._emit("loaderror", null, "Failed loading audio file with status: " + Am.status + ".")
            }, Am.onerror = function() {
              mm._webAudio && (mm._html5 = !0, mm._webAudio = !1, mm._sounds = [], delete Pm[Hm], mm.load())
            }, Fm(Am)
          }
        },
        Fm = function(mm) {
          try {
            mm.send()
          } catch (Hm) {
            mm.onerror()
          }
        },
        hm = function(mm, Hm) {
          var Um = function() {
              Hm._emit("loaderror", null, "Decoding audio data failed.")
            },
            dm = function(mm) {
              mm && Hm._sounds.length > 0 ? (Pm[Hm._src] = mm, bm(Hm, mm)) : Um()
            };
          "undefined" !== typeof Promise && 1 === Am.ctx.decodeAudioData.length ? Am.ctx.decodeAudioData(mm).then(dm).catch(Um) : Am.ctx.decodeAudioData(mm, dm, Um)
        },
        bm = function(mm, Hm) {
          Hm && !mm._duration && (mm._duration = Hm.duration), 0 === Object.keys(mm._sprite).length && (mm._sprite = {
            __default: [0, 1e3 * mm._duration]
          }), "loaded" !== mm._state && (mm._state = "loaded", mm._emit("load"), mm._loadQueue())
        },
        am = function() {
          if (Am.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Am.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Am.ctx = new webkitAudioContext : Am.usingWebAudio = !1
            } catch (xm) {
              Am.usingWebAudio = !1
            }
            Am.ctx || (Am.usingWebAudio = !1);
            var mm = /iP(hone|od|ad)/.test(Am._navigator && Am._navigator.platform),
              Hm = Am._navigator && Am._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Um = Hm ? parseInt(Hm[1], 10) : null;
            if (mm && Um && Um < 9) {
              var dm = /safari/.test(Am._navigator && Am._navigator.userAgent.toLowerCase());
              Am._navigator && !dm && (Am.usingWebAudio = !1)
            }
            Am.usingWebAudio && (Am.masterGain = "undefined" === typeof Am.ctx.createGain ? Am.ctx.createGainNode() : Am.ctx.createGain(), Am.masterGain.gain.setValueAtTime(Am._muted ? 0 : Am._volume, Am.ctx.currentTime), Am.masterGain.connect(Am.ctx.destination)), Am._setup()
          }
        };
      void 0 === (dm = function() {
        return {
          Howler: Am,
          Howl: Dm
        }
      }.apply(Hm, [])) || (mm.exports = dm), Hm.Howler = Am, Hm.Howl = Dm, "undefined" !== typeof Um.g ? (Um.g.HowlerGlobal = xm, Um.g.Howler = Am, Um.g.Howl = Dm, Um.g.Sound = Bm) : "undefined" !== typeof window && (window.HowlerGlobal = xm, window.Howler = Am, window.Howl = Dm, window.Sound = Bm)
    }(),
    function() {
      var mm;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(mm) {
        var Hm = this;
        if (!Hm.ctx || !Hm.ctx.listener) return Hm;
        for (var Um = Hm._howls.length - 1; Um >= 0; Um--) Hm._howls[Um].stereo(mm);
        return Hm
      }, HowlerGlobal.prototype.pos = function(mm, Hm, Um) {
        var dm = this;
        return dm.ctx && dm.ctx.listener ? (Hm = "number" !== typeof Hm ? dm._pos[1] : Hm, Um = "number" !== typeof Um ? dm._pos[2] : Um, "number" !== typeof mm ? dm._pos : (dm._pos = [mm, Hm, Um], "undefined" !== typeof dm.ctx.listener.positionX ? (dm.ctx.listener.positionX.setTargetAtTime(dm._pos[0], Howler.ctx.currentTime, .1), dm.ctx.listener.positionY.setTargetAtTime(dm._pos[1], Howler.ctx.currentTime, .1), dm.ctx.listener.positionZ.setTargetAtTime(dm._pos[2], Howler.ctx.currentTime, .1)) : dm.ctx.listener.setPosition(dm._pos[0], dm._pos[1], dm._pos[2]), dm)) : dm
      }, HowlerGlobal.prototype.orientation = function(mm, Hm, Um, dm, xm, Am) {
        var Dm = this;
        if (!Dm.ctx || !Dm.ctx.listener) return Dm;
        var Bm = Dm._orientation;
        return Hm = "number" !== typeof Hm ? Bm[1] : Hm, Um = "number" !== typeof Um ? Bm[2] : Um, dm = "number" !== typeof dm ? Bm[3] : dm, xm = "number" !== typeof xm ? Bm[4] : xm, Am = "number" !== typeof Am ? Bm[5] : Am, "number" !== typeof mm ? Bm : (Dm._orientation = [mm, Hm, Um, dm, xm, Am], "undefined" !== typeof Dm.ctx.listener.forwardX ? (Dm.ctx.listener.forwardX.setTargetAtTime(mm, Howler.ctx.currentTime, .1), Dm.ctx.listener.forwardY.setTargetAtTime(Hm, Howler.ctx.currentTime, .1), Dm.ctx.listener.forwardZ.setTargetAtTime(Um, Howler.ctx.currentTime, .1), Dm.ctx.listener.upX.setTargetAtTime(dm, Howler.ctx.currentTime, .1), Dm.ctx.listener.upY.setTargetAtTime(xm, Howler.ctx.currentTime, .1), Dm.ctx.listener.upZ.setTargetAtTime(Am, Howler.ctx.currentTime, .1)) : Dm.ctx.listener.setOrientation(mm, Hm, Um, dm, xm, Am), Dm)
      }, Howl.prototype.init = (mm = Howl.prototype.init, function(Hm) {
        var Um = this;
        return Um._orientation = Hm.orientation || [1, 0, 0], Um._stereo = Hm.stereo || null, Um._pos = Hm.pos || null, Um._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof Hm.coneInnerAngle ? Hm.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof Hm.coneOuterAngle ? Hm.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof Hm.coneOuterGain ? Hm.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof Hm.distanceModel ? Hm.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof Hm.maxDistance ? Hm.maxDistance : 1e4,
          panningModel: "undefined" !== typeof Hm.panningModel ? Hm.panningModel : "HRTF",
          refDistance: "undefined" !== typeof Hm.refDistance ? Hm.refDistance : 1,
          rolloffFactor: "undefined" !== typeof Hm.rolloffFactor ? Hm.rolloffFactor : 1
        }, Um._onstereo = Hm.onstereo ? [{
          fn: Hm.onstereo
        }] : [], Um._onpos = Hm.onpos ? [{
          fn: Hm.onpos
        }] : [], Um._onorientation = Hm.onorientation ? [{
          fn: Hm.onorientation
        }] : [], mm.call(this, Hm)
      }), Howl.prototype.stereo = function(mm, Um) {
        var dm = this;
        if (!dm._webAudio) return dm;
        if ("loaded" !== dm._state) return dm._queue.push({
          event: "stereo",
          action: function() {
            dm.stereo(mm, Um)
          }
        }), dm;
        var xm = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Um) {
          if ("number" !== typeof mm) return dm._stereo;
          dm._stereo = mm, dm._pos = [mm, 0, 0]
        }
        for (var Am = dm._getSoundIds(Um), Dm = 0; Dm < Am.length; Dm++) {
          var Bm = dm._soundById(Am[Dm]);
          if (Bm) {
            if ("number" !== typeof mm) return Bm._stereo;
            Bm._stereo = mm, Bm._pos = [mm, 0, 0], Bm._node && (Bm._pannerAttr.panningModel = "equalpower", Bm._panner && Bm._panner.pan || Hm(Bm, xm), "spatial" === xm ? "undefined" !== typeof Bm._panner.positionX ? (Bm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime), Bm._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Bm._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Bm._panner.setPosition(mm, 0, 0) : Bm._panner.pan.setValueAtTime(mm, Howler.ctx.currentTime)), dm._emit("stereo", Bm._id)
          }
        }
        return dm
      }, Howl.prototype.pos = function(mm, Um, dm, xm) {
        var Am = this;
        if (!Am._webAudio) return Am;
        if ("loaded" !== Am._state) return Am._queue.push({
          event: "pos",
          action: function() {
            Am.pos(mm, Um, dm, xm)
          }
        }), Am;
        if (Um = "number" !== typeof Um ? 0 : Um, dm = "number" !== typeof dm ? -.5 : dm, "undefined" === typeof xm) {
          if ("number" !== typeof mm) return Am._pos;
          Am._pos = [mm, Um, dm]
        }
        for (var Dm = Am._getSoundIds(xm), Bm = 0; Bm < Dm.length; Bm++) {
          var Pm = Am._soundById(Dm[Bm]);
          if (Pm) {
            if ("number" !== typeof mm) return Pm._pos;
            Pm._pos = [mm, Um, dm], Pm._node && (Pm._panner && !Pm._panner.pan || Hm(Pm, "spatial"), "undefined" !== typeof Pm._panner.positionX ? (Pm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime), Pm._panner.positionY.setValueAtTime(Um, Howler.ctx.currentTime), Pm._panner.positionZ.setValueAtTime(dm, Howler.ctx.currentTime)) : Pm._panner.setPosition(mm, Um, dm)), Am._emit("pos", Pm._id)
          }
        }
        return Am
      }, Howl.prototype.orientation = function(mm, Um, dm, xm) {
        var Am = this;
        if (!Am._webAudio) return Am;
        if ("loaded" !== Am._state) return Am._queue.push({
          event: "orientation",
          action: function() {
            Am.orientation(mm, Um, dm, xm)
          }
        }), Am;
        if (Um = "number" !== typeof Um ? Am._orientation[1] : Um, dm = "number" !== typeof dm ? Am._orientation[2] : dm, "undefined" === typeof xm) {
          if ("number" !== typeof mm) return Am._orientation;
          Am._orientation = [mm, Um, dm]
        }
        for (var Dm = Am._getSoundIds(xm), Bm = 0; Bm < Dm.length; Bm++) {
          var Pm = Am._soundById(Dm[Bm]);
          if (Pm) {
            if ("number" !== typeof mm) return Pm._orientation;
            Pm._orientation = [mm, Um, dm], Pm._node && (Pm._panner || (Pm._pos || (Pm._pos = Am._pos || [0, 0, -.5]), Hm(Pm, "spatial")), "undefined" !== typeof Pm._panner.orientationX ? (Pm._panner.orientationX.setValueAtTime(mm, Howler.ctx.currentTime), Pm._panner.orientationY.setValueAtTime(Um, Howler.ctx.currentTime), Pm._panner.orientationZ.setValueAtTime(dm, Howler.ctx.currentTime)) : Pm._panner.setOrientation(mm, Um, dm)), Am._emit("orientation", Pm._id)
          }
        }
        return Am
      }, Howl.prototype.pannerAttr = function() {
        var mm, Um, dm, xm = this,
          Am = arguments;
        if (!xm._webAudio) return xm;
        if (0 === Am.length) return xm._pannerAttr;
        if (1 === Am.length) {
          if ("object" !== typeof Am[0]) return (dm = xm._soundById(parseInt(Am[0], 10))) ? dm._pannerAttr : xm._pannerAttr;
          mm = Am[0], "undefined" === typeof Um && (mm.pannerAttr || (mm.pannerAttr = {
            coneInnerAngle: mm.coneInnerAngle,
            coneOuterAngle: mm.coneOuterAngle,
            coneOuterGain: mm.coneOuterGain,
            distanceModel: mm.distanceModel,
            maxDistance: mm.maxDistance,
            refDistance: mm.refDistance,
            rolloffFactor: mm.rolloffFactor,
            panningModel: mm.panningModel
          }), xm._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof mm.pannerAttr.coneInnerAngle ? mm.pannerAttr.coneInnerAngle : xm._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof mm.pannerAttr.coneOuterAngle ? mm.pannerAttr.coneOuterAngle : xm._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof mm.pannerAttr.coneOuterGain ? mm.pannerAttr.coneOuterGain : xm._coneOuterGain,
            distanceModel: "undefined" !== typeof mm.pannerAttr.distanceModel ? mm.pannerAttr.distanceModel : xm._distanceModel,
            maxDistance: "undefined" !== typeof mm.pannerAttr.maxDistance ? mm.pannerAttr.maxDistance : xm._maxDistance,
            refDistance: "undefined" !== typeof mm.pannerAttr.refDistance ? mm.pannerAttr.refDistance : xm._refDistance,
            rolloffFactor: "undefined" !== typeof mm.pannerAttr.rolloffFactor ? mm.pannerAttr.rolloffFactor : xm._rolloffFactor,
            panningModel: "undefined" !== typeof mm.pannerAttr.panningModel ? mm.pannerAttr.panningModel : xm._panningModel
          })
        } else 2 === Am.length && (mm = Am[0], Um = parseInt(Am[1], 10));
        for (var Dm = xm._getSoundIds(Um), Bm = 0; Bm < Dm.length; Bm++)
          if (dm = xm._soundById(Dm[Bm])) {
            var Pm = dm._pannerAttr;
            Pm = {
              coneInnerAngle: "undefined" !== typeof mm.coneInnerAngle ? mm.coneInnerAngle : Pm.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof mm.coneOuterAngle ? mm.coneOuterAngle : Pm.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof mm.coneOuterGain ? mm.coneOuterGain : Pm.coneOuterGain,
              distanceModel: "undefined" !== typeof mm.distanceModel ? mm.distanceModel : Pm.distanceModel,
              maxDistance: "undefined" !== typeof mm.maxDistance ? mm.maxDistance : Pm.maxDistance,
              refDistance: "undefined" !== typeof mm.refDistance ? mm.refDistance : Pm.refDistance,
              rolloffFactor: "undefined" !== typeof mm.rolloffFactor ? mm.rolloffFactor : Pm.rolloffFactor,
              panningModel: "undefined" !== typeof mm.panningModel ? mm.panningModel : Pm.panningModel
            };
            var Lm = dm._panner;
            Lm ? (Lm.coneInnerAngle = Pm.coneInnerAngle, Lm.coneOuterAngle = Pm.coneOuterAngle, Lm.coneOuterGain = Pm.coneOuterGain, Lm.distanceModel = Pm.distanceModel, Lm.maxDistance = Pm.maxDistance, Lm.refDistance = Pm.refDistance, Lm.rolloffFactor = Pm.rolloffFactor, Lm.panningModel = Pm.panningModel) : (dm._pos || (dm._pos = xm._pos || [0, 0, -.5]), Hm(dm, "spatial"))
          } return xm
      }, Sound.prototype.init = function(mm) {
        return function() {
          var Hm = this,
            Um = Hm._parent;
          Hm._orientation = Um._orientation, Hm._stereo = Um._stereo, Hm._pos = Um._pos, Hm._pannerAttr = Um._pannerAttr, mm.call(this), Hm._stereo ? Um.stereo(Hm._stereo) : Hm._pos && Um.pos(Hm._pos[0], Hm._pos[1], Hm._pos[2], Hm._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(mm) {
        return function() {
          var Hm = this,
            Um = Hm._parent;
          return Hm._orientation = Um._orientation, Hm._stereo = Um._stereo, Hm._pos = Um._pos, Hm._pannerAttr = Um._pannerAttr, Hm._stereo ? Um.stereo(Hm._stereo) : Hm._pos ? Um.pos(Hm._pos[0], Hm._pos[1], Hm._pos[2], Hm._id) : Hm._panner && (Hm._panner.disconnect(0), Hm._panner = void 0, Um._refreshBuffer(Hm)), mm.call(this)
        }
      }(Sound.prototype.reset);
      var Hm = function(mm, Hm) {
        "spatial" === (Hm = Hm || "spatial") ? (mm._panner = Howler.ctx.createPanner(), mm._panner.coneInnerAngle = mm._pannerAttr.coneInnerAngle, mm._panner.coneOuterAngle = mm._pannerAttr.coneOuterAngle, mm._panner.coneOuterGain = mm._pannerAttr.coneOuterGain, mm._panner.distanceModel = mm._pannerAttr.distanceModel, mm._panner.maxDistance = mm._pannerAttr.maxDistance, mm._panner.refDistance = mm._pannerAttr.refDistance, mm._panner.rolloffFactor = mm._pannerAttr.rolloffFactor, mm._panner.panningModel = mm._pannerAttr.panningModel, "undefined" !== typeof mm._panner.positionX ? (mm._panner.positionX.setValueAtTime(mm._pos[0], Howler.ctx.currentTime), mm._panner.positionY.setValueAtTime(mm._pos[1], Howler.ctx.currentTime), mm._panner.positionZ.setValueAtTime(mm._pos[2], Howler.ctx.currentTime)) : mm._panner.setPosition(mm._pos[0], mm._pos[1], mm._pos[2]), "undefined" !== typeof mm._panner.orientationX ? (mm._panner.orientationX.setValueAtTime(mm._orientation[0], Howler.ctx.currentTime), mm._panner.orientationY.setValueAtTime(mm._orientation[1], Howler.ctx.currentTime), mm._panner.orientationZ.setValueAtTime(mm._orientation[2], Howler.ctx.currentTime)) : mm._panner.setOrientation(mm._orientation[0], mm._orientation[1], mm._orientation[2])) : (mm._panner = Howler.ctx.createStereoPanner(), mm._panner.pan.setValueAtTime(mm._stereo, Howler.ctx.currentTime)), mm._panner.connect(mm._node), mm._paused || mm._parent.pause(mm._id, !0).play(mm._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);