/*! For license information please see teh2lt.134.bd57876e.chunk.js.LICENSE.txt */
export const id = 134;
export const ids = [134];
export const modules = {
  7950: (VV, GV, FV) => {
    var kV;
    ! function() {
      var iV = function() {
        this.init()
      };
      iV.prototype = {
        init: function() {
          var VV = this || lV;
          return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, VV.masterGain = null, VV.noAudio = !1, VV.usingWebAudio = !0, VV.autoSuspend = !0, VV.ctx = null, VV.autoUnlock = !0, VV._setup(), VV
        },
        volume: function(VV) {
          var GV = this || lV;
          if (VV = parseFloat(VV), GV.ctx || LV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
            if (GV._volume = VV, GV._muted) return GV;
            GV.usingWebAudio && GV.masterGain.gain.setValueAtTime(VV, lV.ctx.currentTime);
            for (var FV = 0; FV < GV._howls.length; FV++)
              if (!GV._howls[FV]._webAudio)
                for (var kV = GV._howls[FV]._getSoundIds(), iV = 0; iV < kV.length; iV++) {
                  var fV = GV._howls[FV]._soundById(kV[iV]);
                  fV && fV._node && (fV._node.volume = fV._volume * VV)
                }
            return GV
          }
          return GV._volume
        },
        mute: function(VV) {
          var GV = this || lV;
          GV.ctx || LV(), GV._muted = VV, GV.usingWebAudio && GV.masterGain.gain.setValueAtTime(VV ? 0 : GV._volume, lV.ctx.currentTime);
          for (var FV = 0; FV < GV._howls.length; FV++)
            if (!GV._howls[FV]._webAudio)
              for (var kV = GV._howls[FV]._getSoundIds(), iV = 0; iV < kV.length; iV++) {
                var fV = GV._howls[FV]._soundById(kV[iV]);
                fV && fV._node && (fV._node.muted = !!VV || fV._muted)
              }
          return GV
        },
        stop: function() {
          for (var VV = this || lV, GV = 0; GV < VV._howls.length; GV++) VV._howls[GV].stop();
          return VV
        },
        unload: function() {
          for (var VV = this || lV, GV = VV._howls.length - 1; GV >= 0; GV--) VV._howls[GV].unload();
          return VV.usingWebAudio && VV.ctx && "undefined" !== typeof VV.ctx.close && (VV.ctx.close(), VV.ctx = null, LV()), VV
        },
        codecs: function(VV) {
          return (this || lV)._codecs[VV.replace(/^x-/, "")]
        },
        _setup: function() {
          var VV = this || lV;
          if (VV.state = VV.ctx && VV.ctx.state || "suspended", VV._autoSuspend(), !VV.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (VV._canPlayEvent = "canplay")
            } catch (GV) {
              VV.noAudio = !0
            } else VV.noAudio = !0;
          try {
            (new Audio).muted && (VV.noAudio = !0)
          } catch (GV) {}
          return VV.noAudio || VV._setupCodecs(), VV
        },
        _setupCodecs: function() {
          var VV = this || lV,
            GV = null;
          try {
            GV = "undefined" !== typeof Audio ? new Audio : null
          } catch (dV) {
            return VV
          }
          if (!GV || "function" !== typeof GV.canPlayType) return VV;
          var FV = GV.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            kV = VV._navigator ? VV._navigator.userAgent : "",
            iV = kV.match(/OPR\/([0-6].)/g),
            fV = iV && parseInt(iV[0].split("/")[1], 10) < 33,
            KV = -1 !== kV.indexOf("Safari") && -1 === kV.indexOf("Chrome"),
            yV = kV.match(/Version\/(.*?) /),
            IV = KV && yV && parseInt(yV[1], 10) < 15;
          return VV._codecs = {
            mp3: !(fV || !FV && !GV.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!FV,
            opus: !!GV.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!GV.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!GV.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(GV.canPlayType('audio/wav; codecs="1"') || GV.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!GV.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!GV.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(GV.canPlayType("audio/x-m4a;") || GV.canPlayType("audio/m4a;") || GV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(GV.canPlayType("audio/x-m4b;") || GV.canPlayType("audio/m4b;") || GV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(GV.canPlayType("audio/x-mp4;") || GV.canPlayType("audio/mp4;") || GV.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(IV || !GV.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(IV || !GV.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!GV.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(GV.canPlayType("audio/x-flac;") || GV.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, VV
        },
        _unlockAudio: function() {
          var VV = this || lV;
          if (!VV._audioUnlocked && VV.ctx) {
            VV._audioUnlocked = !1, VV.autoUnlock = !1, VV._mobileUnloaded || 44100 === VV.ctx.sampleRate || (VV._mobileUnloaded = !0, VV.unload()), VV._scratchBuffer = VV.ctx.createBuffer(1, 1, 22050);
            var GV = function(FV) {
              for (; VV._html5AudioPool.length < VV.html5PoolSize;) try {
                var kV = new Audio;
                kV._unlocked = !0, VV._releaseHtml5Audio(kV)
              } catch (FV) {
                VV.noAudio = !0;
                break
              }
              for (var iV = 0; iV < VV._howls.length; iV++)
                if (!VV._howls[iV]._webAudio)
                  for (var lV = VV._howls[iV]._getSoundIds(), fV = 0; fV < lV.length; fV++) {
                    var KV = VV._howls[iV]._soundById(lV[fV]);
                    KV && KV._node && !KV._node._unlocked && (KV._node._unlocked = !0, KV._node.load())
                  }
              VV._autoResume();
              var yV = VV.ctx.createBufferSource();
              yV.buffer = VV._scratchBuffer, yV.connect(VV.ctx.destination), "undefined" === typeof yV.start ? yV.noteOn(0) : yV.start(0), "function" === typeof VV.ctx.resume && VV.ctx.resume(), yV.onended = function() {
                yV.disconnect(0), VV._audioUnlocked = !0, document.removeEventListener("touchstart", GV, !0), document.removeEventListener("touchend", GV, !0), document.removeEventListener("click", GV, !0), document.removeEventListener("keydown", GV, !0);
                for (var FV = 0; FV < VV._howls.length; FV++) VV._howls[FV]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", GV, !0), document.addEventListener("touchend", GV, !0), document.addEventListener("click", GV, !0), document.addEventListener("keydown", GV, !0), VV
          }
        },
        _obtainHtml5Audio: function() {
          var VV = this || lV;
          if (VV._html5AudioPool.length) return VV._html5AudioPool.pop();
          var GV = (new Audio).play();
          return GV && "undefined" !== typeof Promise && (GV instanceof Promise || "function" === typeof GV.then) && GV.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(VV) {
          var GV = this || lV;
          return VV._unlocked && GV._html5AudioPool.push(VV), GV
        },
        _autoSuspend: function() {
          var VV = this;
          if (VV.autoSuspend && VV.ctx && "undefined" !== typeof VV.ctx.suspend && lV.usingWebAudio) {
            for (var GV = 0; GV < VV._howls.length; GV++)
              if (VV._howls[GV]._webAudio)
                for (var FV = 0; FV < VV._howls[GV]._sounds.length; FV++)
                  if (!VV._howls[GV]._sounds[FV].SX) return VV;
            return VV._suspendTimer && clearTimeout(VV._suspendTimer), VV._suspendTimer = setTimeout((function() {
              if (VV.autoSuspend) {
                VV._suspendTimer = null, VV.state = "suspending";
                var GV = function() {
                  VV.state = "suspended", VV._resumeAfterSuspend && (delete VV._resumeAfterSuspend, VV._autoResume())
                };
                VV.ctx.suspend().then(GV, GV)
              }
            }), 3e4), VV
          }
        },
        _autoResume: function() {
          var VV = this;
          if (VV.ctx && "undefined" !== typeof VV.ctx.resume && lV.usingWebAudio) return "running" === VV.state && "interrupted" !== VV.ctx.state && VV._suspendTimer ? (clearTimeout(VV._suspendTimer), VV._suspendTimer = null) : "suspended" === VV.state || "running" === VV.state && "interrupted" === VV.ctx.state ? (VV.ctx.resume().then((function() {
            VV.state = "running";
            for (var GV = 0; GV < VV._howls.length; GV++) VV._howls[GV]._emit("resume")
          })), VV._suspendTimer && (clearTimeout(VV._suspendTimer), VV._suspendTimer = null)) : "suspending" === VV.state && (VV._resumeAfterSuspend = !0), VV
        }
      };
      var lV = new iV,
        fV = function(VV) {
          VV.src && 0 !== VV.src.length ? this.init(VV) : console.error("An array of source files must be passed with any new Howl.")
        };
      fV.prototype = {
        init: function(VV) {
          var GV = this;
          return lV.ctx || LV(), GV._autoplay = VV.autoplay || !1, GV._format = "string" !== typeof VV.format ? VV.format : [VV.format], GV._html5 = VV.html5 || !1, GV._muted = VV.mute || !1, GV._loop = VV.loop || !1, GV._pool = VV.pool || 5, GV._preload = "boolean" !== typeof VV.preload && "metadata" !== VV.preload || VV.preload, GV._rate = VV.rate || 1, GV._sprite = VV.sprite || {}, GV._src = "string" !== typeof VV.src ? VV.src : [VV.src], GV._volume = void 0 !== VV.volume ? VV.volume : 1, GV._xhr = {
            method: VV.xhr && VV.xhr.method ? VV.xhr.method : "GET",
            headers: VV.xhr && VV.xhr.headers ? VV.xhr.headers : null,
            withCredentials: !(!VV.xhr || !VV.xhr.withCredentials) && VV.xhr.withCredentials
          }, GV._duration = 0, GV._state = "unloaded", GV._sounds = [], GV._endTimers = {}, GV._queue = [], GV._playLock = !1, GV._onend = VV.onend ? [{
            cX: VV.onend
          }] : [], GV._onfade = VV.onfade ? [{
            cX: VV.onfade
          }] : [], GV._onload = VV.onload ? [{
            cX: VV.onload
          }] : [], GV._onloaderror = VV.onloaderror ? [{
            cX: VV.onloaderror
          }] : [], GV._onplayerror = VV.onplayerror ? [{
            cX: VV.onplayerror
          }] : [], GV._onpause = VV.onpause ? [{
            cX: VV.onpause
          }] : [], GV._onplay = VV.onplay ? [{
            cX: VV.onplay
          }] : [], GV._onstop = VV.onstop ? [{
            cX: VV.onstop
          }] : [], GV._onmute = VV.onmute ? [{
            cX: VV.onmute
          }] : [], GV._onvolume = VV.onvolume ? [{
            cX: VV.onvolume
          }] : [], GV._onrate = VV.onrate ? [{
            cX: VV.onrate
          }] : [], GV._onseek = VV.onseek ? [{
            cX: VV.onseek
          }] : [], GV._onunlock = VV.onunlock ? [{
            cX: VV.onunlock
          }] : [], GV._onresume = [], GV._webAudio = lV.usingWebAudio && !GV._html5, "undefined" !== typeof lV.ctx && lV.ctx && lV.autoUnlock && lV._unlockAudio(), lV._howls.push(GV), GV._autoplay && GV._queue.push({
            event: "play",
            action: function() {
              GV.play()
            }
          }), GV._preload && "none" !== GV._preload && GV.load(), GV
        },
        load: function() {
          var VV = this,
            GV = null;
          if (lV.noAudio) VV._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof VV._src && (VV._src = [VV._src]);
            for (var FV = 0; FV < VV._src.length; FV++) {
              var kV, iV;
              if (VV._format && VV._format[FV]) kV = VV._format[FV];
              else {
                if ("string" !== typeof(iV = VV._src[FV])) {
                  VV._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(kV = /^data:audio\/([^;,]+);/i.exec(iV)) || (kV = /\.([^.]+)$/.exec(iV.split("?", 1)[0])), kV && (kV = kV[1].toLowerCase())
              }
              if (kV || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), kV && lV.codecs(kV)) {
                GV = VV._src[FV];
                break
              }
            }
            if (GV) return VV._src = GV, VV._state = "loading", "https:" === window.location.protocol && "http:" === GV.slice(0, 5) && (VV._html5 = !0, VV._webAudio = !1), new KV(VV), VV._webAudio && IV(VV), VV;
            VV._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(VV, GV) {
          var FV = this,
            kV = null;
          if ("number" === typeof VV) kV = VV, VV = null;
          else {
            if ("string" === typeof VV && "loaded" === FV._state && !FV._sprite[VV]) return null;
            if ("undefined" === typeof VV && (VV = "__default", !FV._playLock)) {
              for (var iV = 0, fV = 0; fV < FV._sounds.length; fV++) FV._sounds[fV].SX && !FV._sounds[fV]._ended && (iV++, kV = FV._sounds[fV]._id);
              1 === iV ? VV = null : kV = null
            }
          }
          var KV = kV ? FV._soundById(kV) : FV._inactiveSound();
          if (!KV) return null;
          if (kV && !VV && (VV = KV._sprite || "__default"), "loaded" !== FV._state) {
            KV._sprite = VV, KV._ended = !1;
            var yV = KV._id;
            return FV._queue.push({
              event: "play",
              action: function() {
                FV.play(yV)
              }
            }), yV
          }
          if (kV && !KV.SX) return GV || FV._loadQueue("play"), KV._id;
          FV._webAudio && lV._autoResume();
          var IV = Math.max(0, KV._seek > 0 ? KV._seek : FV._sprite[VV][0] / 1e3),
            dV = Math.max(0, (FV._sprite[VV][0] + FV._sprite[VV][1]) / 1e3 - IV),
            XV = 1e3 * dV / Math.abs(KV._rate),
            MV = FV._sprite[VV][0] / 1e3,
            LV = (FV._sprite[VV][0] + FV._sprite[VV][1]) / 1e3;
          KV._sprite = VV, KV._ended = !1;
          var jV = function() {
            KV.SX = !1, KV._seek = IV, KV._start = MV, KV._stop = LV, KV._loop = !(!KV._loop && !FV._sprite[VV][2])
          };
          if (!(IV >= LV)) {
            var RV = KV._node;
            if (FV._webAudio) {
              var eV = function() {
                FV._playLock = !1, jV(), FV._refreshBuffer(KV);
                var VV = KV._muted || FV._muted ? 0 : KV._volume;
                RV.gain.setValueAtTime(VV, lV.ctx.currentTime), KV._playStart = lV.ctx.currentTime, "undefined" === typeof RV.bufferSource.start ? KV._loop ? RV.bufferSource.noteGrainOn(0, IV, 86400) : RV.bufferSource.noteGrainOn(0, IV, dV) : KV._loop ? RV.bufferSource.start(0, IV, 86400) : RV.bufferSource.start(0, IV, dV), XV !== 1 / 0 && (FV._endTimers[KV._id] = setTimeout(FV._ended.bind(FV, KV), XV)), GV || setTimeout((function() {
                  FV._emit("play", KV._id), FV._loadQueue()
                }), 0)
              };
              "running" === lV.state && "interrupted" !== lV.ctx.state ? eV() : (FV._playLock = !0, FV.once("resume", eV), FV._clearTimer(KV._id))
            } else {
              var gV = function() {
                RV.currentTime = IV, RV.muted = KV._muted || FV._muted || lV._muted || RV.muted, RV.volume = KV._volume * lV.volume(), RV.playbackRate = KV._rate;
                try {
                  var kV = RV.play();
                  if (kV && "undefined" !== typeof Promise && (kV instanceof Promise || "function" === typeof kV.then) ? (FV._playLock = !0, jV(), kV.then((function() {
                      FV._playLock = !1, RV._unlocked = !0, GV ? FV._loadQueue() : FV._emit("play", KV._id)
                    })).catch((function() {
                      FV._playLock = !1, FV._emit("playerror", KV._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), KV._ended = !0, KV.SX = !0
                    }))) : GV || (FV._playLock = !1, jV(), FV._emit("play", KV._id)), RV.playbackRate = KV._rate, RV.paused) return void FV._emit("playerror", KV._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== VV || KV._loop ? FV._endTimers[KV._id] = setTimeout(FV._ended.bind(FV, KV), XV) : (FV._endTimers[KV._id] = function() {
                    FV._ended(KV), RV.removeEventListener("ended", FV._endTimers[KV._id], !1)
                  }, RV.addEventListener("ended", FV._endTimers[KV._id], !1))
                } catch (iV) {
                  FV._emit("playerror", KV._id, iV)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === RV.src && (RV.src = FV._src, RV.load());
              var YV = window && window.ejecta || !RV.readyState && lV._navigator.isCocoonJS;
              if (RV.readyState >= 3 || YV) gV();
              else {
                FV._playLock = !0, FV._state = "loading";
                var wV = function() {
                  FV._state = "loaded", gV(), RV.removeEventListener(lV._canPlayEvent, wV, !1)
                };
                RV.addEventListener(lV._canPlayEvent, wV, !1), FV._clearTimer(KV._id)
              }
            }
            return KV._id
          }
          FV._ended(KV)
        },
        pause: function(VV) {
          var GV = this;
          if ("loaded" !== GV._state || GV._playLock) return GV._queue.push({
            event: "pause",
            action: function() {
              GV.pause(VV)
            }
          }), GV;
          for (var FV = GV._getSoundIds(VV), kV = 0; kV < FV.length; kV++) {
            GV._clearTimer(FV[kV]);
            var iV = GV._soundById(FV[kV]);
            if (iV && !iV.SX && (iV._seek = GV.seek(FV[kV]), iV._rateSeek = 0, iV.SX = !0, GV._stopFade(FV[kV]), iV._node))
              if (GV._webAudio) {
                if (!iV._node.bufferSource) continue;
                "undefined" === typeof iV._node.bufferSource.stop ? iV._node.bufferSource.noteOff(0) : iV._node.bufferSource.stop(0), GV._cleanBuffer(iV._node)
              } else isNaN(iV._node.duration) && iV._node.duration !== 1 / 0 || iV._node.pause();
            arguments[1] || GV._emit("pause", iV ? iV._id : null)
          }
          return GV
        },
        stop: function(VV, GV) {
          var FV = this;
          if ("loaded" !== FV._state || FV._playLock) return FV._queue.push({
            event: "stop",
            action: function() {
              FV.stop(VV)
            }
          }), FV;
          for (var kV = FV._getSoundIds(VV), iV = 0; iV < kV.length; iV++) {
            FV._clearTimer(kV[iV]);
            var lV = FV._soundById(kV[iV]);
            lV && (lV._seek = lV._start || 0, lV._rateSeek = 0, lV.SX = !0, lV._ended = !0, FV._stopFade(kV[iV]), lV._node && (FV._webAudio ? lV._node.bufferSource && ("undefined" === typeof lV._node.bufferSource.stop ? lV._node.bufferSource.noteOff(0) : lV._node.bufferSource.stop(0), FV._cleanBuffer(lV._node)) : isNaN(lV._node.duration) && lV._node.duration !== 1 / 0 || (lV._node.currentTime = lV._start || 0, lV._node.pause(), lV._node.duration === 1 / 0 && FV._clearSound(lV._node))), GV || FV._emit("stop", lV._id))
          }
          return FV
        },
        mute: function(VV, GV) {
          var FV = this;
          if ("loaded" !== FV._state || FV._playLock) return FV._queue.push({
            event: "mute",
            action: function() {
              FV.mute(VV, GV)
            }
          }), FV;
          if ("undefined" === typeof GV) {
            if ("boolean" !== typeof VV) return FV._muted;
            FV._muted = VV
          }
          for (var kV = FV._getSoundIds(GV), iV = 0; iV < kV.length; iV++) {
            var fV = FV._soundById(kV[iV]);
            fV && (fV._muted = VV, fV._interval && FV._stopFade(fV._id), FV._webAudio && fV._node ? fV._node.gain.setValueAtTime(VV ? 0 : fV._volume, lV.ctx.currentTime) : fV._node && (fV._node.muted = !!lV._muted || VV), FV._emit("mute", fV._id))
          }
          return FV
        },
        volume: function() {
          var VV, GV, FV, kV = this,
            iV = arguments;
          if (0 === iV.length) return kV._volume;
          if (1 === iV.length || 2 === iV.length && "undefined" === typeof iV[1] ? kV._getSoundIds().indexOf(iV[0]) >= 0 ? GV = parseInt(iV[0], 10) : VV = parseFloat(iV[0]) : iV.length >= 2 && (VV = parseFloat(iV[0]), GV = parseInt(iV[1], 10)), !("undefined" !== typeof VV && VV >= 0 && VV <= 1)) return (FV = GV ? kV._soundById(GV) : kV._sounds[0]) ? FV._volume : 0;
          if ("loaded" !== kV._state || kV._playLock) return kV._queue.push({
            event: "volume",
            action: function() {
              kV.volume.apply(kV, iV)
            }
          }), kV;
          "undefined" === typeof GV && (kV._volume = VV), GV = kV._getSoundIds(GV);
          for (var fV = 0; fV < GV.length; fV++)(FV = kV._soundById(GV[fV])) && (FV._volume = VV, iV[2] || kV._stopFade(GV[fV]), kV._webAudio && FV._node && !FV._muted ? FV._node.gain.setValueAtTime(VV, lV.ctx.currentTime) : FV._node && !FV._muted && (FV._node.volume = VV * lV.volume()), kV._emit("volume", FV._id));
          return kV
        },
        fade: function(VV, GV, FV, kV) {
          var iV = this;
          if ("loaded" !== iV._state || iV._playLock) return iV._queue.push({
            event: "fade",
            action: function() {
              iV.fade(VV, GV, FV, kV)
            }
          }), iV;
          VV = Math.min(Math.max(0, parseFloat(VV)), 1), GV = Math.min(Math.max(0, parseFloat(GV)), 1), FV = parseFloat(FV), iV.volume(VV, kV);
          for (var fV = iV._getSoundIds(kV), KV = 0; KV < fV.length; KV++) {
            var yV = iV._soundById(fV[KV]);
            if (yV) {
              if (kV || iV._stopFade(fV[KV]), iV._webAudio && !yV._muted) {
                var IV = lV.ctx.currentTime,
                  dV = IV + FV / 1e3;
                yV._volume = VV, yV._node.gain.setValueAtTime(VV, IV), yV._node.gain.linearRampToValueAtTime(GV, dV)
              }
              iV._startFadeInterval(yV, VV, GV, FV, fV[KV], "undefined" === typeof kV)
            }
          }
          return iV
        },
        _startFadeInterval: function(VV, GV, FV, kV, iV, lV) {
          var fV = this,
            KV = GV,
            yV = FV - GV,
            IV = Math.abs(yV / .01),
            dV = Math.max(4, IV > 0 ? kV / IV : kV),
            XV = Date.now();
          VV._fadeTo = FV, VV._interval = setInterval((function() {
            var iV = (Date.now() - XV) / kV;
            XV = Date.now(), KV += yV * iV, KV = Math.round(100 * KV) / 100, KV = yV < 0 ? Math.max(FV, KV) : Math.min(FV, KV), fV._webAudio ? VV._volume = KV : fV.volume(KV, VV._id, !0), lV && (fV._volume = KV), (FV < GV && KV <= FV || FV > GV && KV >= FV) && (clearInterval(VV._interval), VV._interval = null, VV._fadeTo = null, fV.volume(FV, VV._id), fV._emit("fade", VV._id))
          }), dV)
        },
        _stopFade: function(VV) {
          var GV = this,
            FV = GV._soundById(VV);
          return FV && FV._interval && (GV._webAudio && FV._node.gain.cancelScheduledValues(lV.ctx.currentTime), clearInterval(FV._interval), FV._interval = null, GV.volume(FV._fadeTo, VV), FV._fadeTo = null, GV._emit("fade", VV)), GV
        },
        loop: function() {
          var VV, GV, FV, kV = this,
            iV = arguments;
          if (0 === iV.length) return kV._loop;
          if (1 === iV.length) {
            if ("boolean" !== typeof iV[0]) return !!(FV = kV._soundById(parseInt(iV[0], 10))) && FV._loop;
            VV = iV[0], kV._loop = VV
          } else 2 === iV.length && (VV = iV[0], GV = parseInt(iV[1], 10));
          for (var lV = kV._getSoundIds(GV), fV = 0; fV < lV.length; fV++)(FV = kV._soundById(lV[fV])) && (FV._loop = VV, kV._webAudio && FV._node && FV._node.bufferSource && (FV._node.bufferSource.loop = VV, VV && (FV._node.bufferSource.loopStart = FV._start || 0, FV._node.bufferSource.loopEnd = FV._stop, kV.playing(lV[fV]) && (kV.pause(lV[fV], !0), kV.play(lV[fV], !0)))));
          return kV
        },
        rate: function() {
          var VV, GV, FV, kV = this,
            iV = arguments;
          if (0 === iV.length) GV = kV._sounds[0]._id;
          else if (1 === iV.length) {
            kV._getSoundIds().indexOf(iV[0]) >= 0 ? GV = parseInt(iV[0], 10) : VV = parseFloat(iV[0])
          } else 2 === iV.length && (VV = parseFloat(iV[0]), GV = parseInt(iV[1], 10));
          if ("number" !== typeof VV) return (FV = kV._soundById(GV)) ? FV._rate : kV._rate;
          if ("loaded" !== kV._state || kV._playLock) return kV._queue.push({
            event: "rate",
            action: function() {
              kV.rate.apply(kV, iV)
            }
          }), kV;
          "undefined" === typeof GV && (kV._rate = VV), GV = kV._getSoundIds(GV);
          for (var fV = 0; fV < GV.length; fV++)
            if (FV = kV._soundById(GV[fV])) {
              kV.playing(GV[fV]) && (FV._rateSeek = kV.seek(GV[fV]), FV._playStart = kV._webAudio ? lV.ctx.currentTime : FV._playStart), FV._rate = VV, kV._webAudio && FV._node && FV._node.bufferSource ? FV._node.bufferSource.playbackRate.setValueAtTime(VV, lV.ctx.currentTime) : FV._node && (FV._node.playbackRate = VV);
              var KV = kV.seek(GV[fV]),
                yV = 1e3 * ((kV._sprite[FV._sprite][0] + kV._sprite[FV._sprite][1]) / 1e3 - KV) / Math.abs(FV._rate);
              !kV._endTimers[GV[fV]] && FV.SX || (kV._clearTimer(GV[fV]), kV._endTimers[GV[fV]] = setTimeout(kV._ended.bind(kV, FV), yV)), kV._emit("rate", FV._id)
            } return kV
        },
        seek: function() {
          var VV, GV, FV = this,
            kV = arguments;
          if (0 === kV.length) FV._sounds.length && (GV = FV._sounds[0]._id);
          else if (1 === kV.length) {
            FV._getSoundIds().indexOf(kV[0]) >= 0 ? GV = parseInt(kV[0], 10) : FV._sounds.length && (GV = FV._sounds[0]._id, VV = parseFloat(kV[0]))
          } else 2 === kV.length && (VV = parseFloat(kV[0]), GV = parseInt(kV[1], 10));
          if ("undefined" === typeof GV) return 0;
          if ("number" === typeof VV && ("loaded" !== FV._state || FV._playLock)) return FV._queue.push({
            event: "seek",
            action: function() {
              FV.seek.apply(FV, kV)
            }
          }), FV;
          var iV = FV._soundById(GV);
          if (iV) {
            if (!("number" === typeof VV && VV >= 0)) {
              if (FV._webAudio) {
                var fV = FV.playing(GV) ? lV.ctx.currentTime - iV._playStart : 0,
                  KV = iV._rateSeek ? iV._rateSeek - iV._seek : 0;
                return iV._seek + (KV + fV * Math.abs(iV._rate))
              }
              return iV._node.currentTime
            }
            var yV = FV.playing(GV);
            yV && FV.pause(GV, !0), iV._seek = VV, iV._ended = !1, FV._clearTimer(GV), FV._webAudio || !iV._node || isNaN(iV._node.duration) || (iV._node.currentTime = VV);
            var IV = function() {
              yV && FV.play(GV, !0), FV._emit("seek", GV)
            };
            if (yV && !FV._webAudio) {
              var dV = function() {
                FV._playLock ? setTimeout(dV, 0) : IV()
              };
              setTimeout(dV, 0)
            } else IV()
          }
          return FV
        },
        playing: function(VV) {
          var GV = this;
          if ("number" === typeof VV) {
            var FV = GV._soundById(VV);
            return !!FV && !FV.SX
          }
          for (var kV = 0; kV < GV._sounds.length; kV++)
            if (!GV._sounds[kV].SX) return !0;
          return !1
        },
        duration: function(VV) {
          var GV = this,
            FV = GV._duration,
            kV = GV._soundById(VV);
          return kV && (FV = GV._sprite[kV._sprite][1] / 1e3), FV
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var VV = this, GV = VV._sounds, FV = 0; FV < GV.length; FV++) GV[FV].SX || VV.stop(GV[FV]._id), VV._webAudio || (VV._clearSound(GV[FV]._node), GV[FV]._node.removeEventListener("error", GV[FV]._errorFn, !1), GV[FV]._node.removeEventListener(lV._canPlayEvent, GV[FV]._loadFn, !1), GV[FV]._node.removeEventListener("ended", GV[FV]._endFn, !1), lV._releaseHtml5Audio(GV[FV]._node)), delete GV[FV]._node, VV._clearTimer(GV[FV]._id);
          var kV = lV._howls.indexOf(VV);
          kV >= 0 && lV._howls.splice(kV, 1);
          var iV = !0;
          for (FV = 0; FV < lV._howls.length; FV++)
            if (lV._howls[FV]._src === VV._src || VV._src.indexOf(lV._howls[FV]._src) >= 0) {
              iV = !1;
              break
            } return yV && iV && delete yV[VV._src], lV.noAudio = !1, VV._state = "unloaded", VV._sounds = [], VV = null, null
        },
        on: function(VV, GV, FV, kV) {
          var iV = this["_on" + VV];
          return "function" === typeof GV && iV.push(kV ? {
            id: FV,
            cX: GV,
            once: kV
          } : {
            id: FV,
            cX: GV
          }), this
        },
        off: function(VV, GV, FV) {
          var kV = this,
            iV = kV["_on" + VV],
            lV = 0;
          if ("number" === typeof GV && (FV = GV, GV = null), GV || FV)
            for (lV = 0; lV < iV.length; lV++) {
              var fV = FV === iV[lV].id;
              if (GV === iV[lV].cX && fV || !GV && fV) {
                iV.splice(lV, 1);
                break
              }
            } else if (VV) kV["_on" + VV] = [];
            else {
              var KV = Object.keys(kV);
              for (lV = 0; lV < KV.length; lV++) 0 === KV[lV].indexOf("_on") && Array.isArray(kV[KV[lV]]) && (kV[KV[lV]] = [])
            } return kV
        },
        once: function(VV, GV, FV) {
          return this.on(VV, GV, FV, 1), this
        },
        _emit: function(VV, GV, FV) {
          for (var kV = this, iV = kV["_on" + VV], lV = iV.length - 1; lV >= 0; lV--) iV[lV].id && iV[lV].id !== GV && "load" !== VV || (setTimeout(function(VV) {
            VV.call(this, GV, FV)
          }.bind(kV, iV[lV].cX), 0), iV[lV].once && kV.off(VV, iV[lV].cX, iV[lV].id));
          return kV._loadQueue(VV), kV
        },
        _loadQueue: function(VV) {
          var GV = this;
          if (GV._queue.length > 0) {
            var FV = GV._queue[0];
            FV.event === VV && (GV._queue.shift(), GV._loadQueue()), VV || FV.action()
          }
          return GV
        },
        _ended: function(VV) {
          var GV = this,
            FV = VV._sprite;
          if (!GV._webAudio && VV._node && !VV._node.paused && !VV._node.ended && VV._node.currentTime < VV._stop) return setTimeout(GV._ended.bind(GV, VV), 100), GV;
          var kV = !(!VV._loop && !GV._sprite[FV][2]);
          if (GV._emit("end", VV._id), !GV._webAudio && kV && GV.stop(VV._id, !0).play(VV._id), GV._webAudio && kV) {
            GV._emit("play", VV._id), VV._seek = VV._start || 0, VV._rateSeek = 0, VV._playStart = lV.ctx.currentTime;
            var iV = 1e3 * (VV._stop - VV._start) / Math.abs(VV._rate);
            GV._endTimers[VV._id] = setTimeout(GV._ended.bind(GV, VV), iV)
          }
          return GV._webAudio && !kV && (VV.SX = !0, VV._ended = !0, VV._seek = VV._start || 0, VV._rateSeek = 0, GV._clearTimer(VV._id), GV._cleanBuffer(VV._node), lV._autoSuspend()), GV._webAudio || kV || GV.stop(VV._id, !0), GV
        },
        _clearTimer: function(VV) {
          var GV = this;
          if (GV._endTimers[VV]) {
            if ("function" !== typeof GV._endTimers[VV]) clearTimeout(GV._endTimers[VV]);
            else {
              var FV = GV._soundById(VV);
              FV && FV._node && FV._node.removeEventListener("ended", GV._endTimers[VV], !1)
            }
            delete GV._endTimers[VV]
          }
          return GV
        },
        _soundById: function(VV) {
          for (var GV = this, FV = 0; FV < GV._sounds.length; FV++)
            if (VV === GV._sounds[FV]._id) return GV._sounds[FV];
          return null
        },
        _inactiveSound: function() {
          var VV = this;
          VV._drain();
          for (var GV = 0; GV < VV._sounds.length; GV++)
            if (VV._sounds[GV]._ended) return VV._sounds[GV].reset();
          return new KV(VV)
        },
        _drain: function() {
          var VV = this,
            GV = VV._pool,
            FV = 0,
            kV = 0;
          if (!(VV._sounds.length < GV)) {
            for (kV = 0; kV < VV._sounds.length; kV++) VV._sounds[kV]._ended && FV++;
            for (kV = VV._sounds.length - 1; kV >= 0; kV--) {
              if (FV <= GV) return;
              VV._sounds[kV]._ended && (VV._webAudio && VV._sounds[kV]._node && VV._sounds[kV]._node.disconnect(0), VV._sounds.splice(kV, 1), FV--)
            }
          }
        },
        _getSoundIds: function(VV) {
          if ("undefined" === typeof VV) {
            for (var GV = [], FV = 0; FV < this._sounds.length; FV++) GV.push(this._sounds[FV]._id);
            return GV
          }
          return [VV]
        },
        _refreshBuffer: function(VV) {
          return VV._node.bufferSource = lV.ctx.createBufferSource(), VV._node.bufferSource.buffer = yV[this._src], VV._panner ? VV._node.bufferSource.connect(VV._panner) : VV._node.bufferSource.connect(VV._node), VV._node.bufferSource.loop = VV._loop, VV._loop && (VV._node.bufferSource.loopStart = VV._start || 0, VV._node.bufferSource.loopEnd = VV._stop || 0), VV._node.bufferSource.playbackRate.setValueAtTime(VV._rate, lV.ctx.currentTime), this
        },
        _cleanBuffer: function(VV) {
          var GV = lV._navigator && lV._navigator.vendor.indexOf("Apple") >= 0;
          if (lV._scratchBuffer && VV.bufferSource && (VV.bufferSource.onended = null, VV.bufferSource.disconnect(0), GV)) try {
            VV.bufferSource.buffer = lV._scratchBuffer
          } catch (FV) {}
          return VV.bufferSource = null, this
        },
        _clearSound: function(VV) {
          /MSIE |Trident\//.test(lV._navigator && lV._navigator.userAgent) || (VV.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var KV = function(VV) {
        this._parent = VV, this.init()
      };
      KV.prototype = {
        init: function() {
          var VV = this,
            GV = VV._parent;
          return VV._muted = GV._muted, VV._loop = GV._loop, VV._volume = GV._volume, VV._rate = GV._rate, VV._seek = 0, VV.SX = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++lV._counter, GV._sounds.push(VV), VV.create(), VV
        },
        create: function() {
          var VV = this,
            GV = VV._parent,
            FV = lV._muted || VV._muted || VV._parent._muted ? 0 : VV._volume;
          return GV._webAudio ? (VV._node = "undefined" === typeof lV.ctx.createGain ? lV.ctx.createGainNode() : lV.ctx.createGain(), VV._node.gain.setValueAtTime(FV, lV.ctx.currentTime), VV._node.paused = !0, VV._node.connect(lV.masterGain)) : lV.noAudio || (VV._node = lV._obtainHtml5Audio(), VV._errorFn = VV._errorListener.bind(VV), VV._node.addEventListener("error", VV._errorFn, !1), VV._loadFn = VV._loadListener.bind(VV), VV._node.addEventListener(lV._canPlayEvent, VV._loadFn, !1), VV._endFn = VV._endListener.bind(VV), VV._node.addEventListener("ended", VV._endFn, !1), VV._node.src = GV._src, VV._node.preload = !0 === GV._preload ? "auto" : GV._preload, VV._node.volume = FV * lV.volume(), VV._node.load()), VV
        },
        reset: function() {
          var VV = this,
            GV = VV._parent;
          return VV._muted = GV._muted, VV._loop = GV._loop, VV._volume = GV._volume, VV._rate = GV._rate, VV._seek = 0, VV._rateSeek = 0, VV.SX = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++lV._counter, VV
        },
        _errorListener: function() {
          var VV = this;
          VV._parent._emit("loaderror", VV._id, VV._node.error ? VV._node.error.code : 0), VV._node.removeEventListener("error", VV._errorFn, !1)
        },
        _loadListener: function() {
          var VV = this,
            GV = VV._parent;
          GV._duration = Math.ceil(10 * VV._node.duration) / 10, 0 === Object.keys(GV._sprite).length && (GV._sprite = {
            __default: [0, 1e3 * GV._duration]
          }), "loaded" !== GV._state && (GV._state = "loaded", GV._emit("load"), GV._loadQueue()), VV._node.removeEventListener(lV._canPlayEvent, VV._loadFn, !1)
        },
        _endListener: function() {
          var VV = this,
            GV = VV._parent;
          GV._duration === 1 / 0 && (GV._duration = Math.ceil(10 * VV._node.duration) / 10, GV._sprite.__default[1] === 1 / 0 && (GV._sprite.__default[1] = 1e3 * GV._duration), GV._ended(VV)), VV._node.removeEventListener("ended", VV._endFn, !1)
        }
      };
      var yV = {},
        IV = function(VV) {
          var GV = VV._src;
          if (yV[GV]) return VV._duration = yV[GV].duration, void MV(VV);
          if (/^data:[^;]+;base64,/.test(GV)) {
            for (var FV = atob(GV.split(",")[1]), kV = new Uint8Array(FV.length), iV = 0; iV < FV.length; ++iV) kV[iV] = FV.charCodeAt(iV);
            XV(kV.buffer, VV)
          } else {
            var lV = new XMLHttpRequest;
            lV.open(VV._xhr.method, GV, !0), lV.withCredentials = VV._xhr.withCredentials, lV.responseType = "arraybuffer", VV._xhr.headers && Object.keys(VV._xhr.headers).forEach((function(GV) {
              lV.setRequestHeader(GV, VV._xhr.headers[GV])
            })), lV.onload = function() {
              var GV = (lV.status + "")[0];
              "0" === GV || "2" === GV || "3" === GV ? XV(lV.response, VV) : VV._emit("loaderror", null, "Failed loading audio file with status: " + lV.status + ".")
            }, lV.onerror = function() {
              VV._webAudio && (VV._html5 = !0, VV._webAudio = !1, VV._sounds = [], delete yV[GV], VV.load())
            }, dV(lV)
          }
        },
        dV = function(VV) {
          try {
            VV.send()
          } catch (GV) {
            VV.onerror()
          }
        },
        XV = function(VV, GV) {
          var FV = function() {
              GV._emit("loaderror", null, "Decoding audio data failed.")
            },
            kV = function(VV) {
              VV && GV._sounds.length > 0 ? (yV[GV._src] = VV, MV(GV, VV)) : FV()
            };
          "undefined" !== typeof Promise && 1 === lV.ctx.decodeAudioData.length ? lV.ctx.decodeAudioData(VV).then(kV).catch(FV) : lV.ctx.decodeAudioData(VV, kV, FV)
        },
        MV = function(VV, GV) {
          GV && !VV._duration && (VV._duration = GV.duration), 0 === Object.keys(VV._sprite).length && (VV._sprite = {
            __default: [0, 1e3 * VV._duration]
          }), "loaded" !== VV._state && (VV._state = "loaded", VV._emit("load"), VV._loadQueue())
        },
        LV = function() {
          if (lV.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? lV.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? lV.ctx = new webkitAudioContext : lV.usingWebAudio = !1
            } catch (iV) {
              lV.usingWebAudio = !1
            }
            lV.ctx || (lV.usingWebAudio = !1);
            var VV = /iP(hone|od|ad)/.test(lV._navigator && lV._navigator.platform),
              GV = lV._navigator && lV._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              FV = GV ? parseInt(GV[1], 10) : null;
            if (VV && FV && FV < 9) {
              var kV = /safari/.test(lV._navigator && lV._navigator.userAgent.toLowerCase());
              lV._navigator && !kV && (lV.usingWebAudio = !1)
            }
            lV.usingWebAudio && (lV.masterGain = "undefined" === typeof lV.ctx.createGain ? lV.ctx.createGainNode() : lV.ctx.createGain(), lV.masterGain.gain.setValueAtTime(lV._muted ? 0 : lV._volume, lV.ctx.currentTime), lV.masterGain.connect(lV.ctx.destination)), lV._setup()
          }
        };
      void 0 === (kV = function() {
        return {
          Howler: lV,
          Howl: fV
        }
      }.apply(GV, [])) || (VV.exports = kV), GV.Howler = lV, GV.Howl = fV, "undefined" !== typeof FV.g ? (FV.g.HowlerGlobal = iV, FV.g.Howler = lV, FV.g.Howl = fV, FV.g.Sound = KV) : "undefined" !== typeof window && (window.HowlerGlobal = iV, window.Howler = lV, window.Howl = fV, window.Sound = KV)
    }(),
    function() {
      var VV;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(VV) {
        var GV = this;
        if (!GV.ctx || !GV.ctx.listener) return GV;
        for (var FV = GV._howls.length - 1; FV >= 0; FV--) GV._howls[FV].stereo(VV);
        return GV
      }, HowlerGlobal.prototype.pos = function(VV, GV, FV) {
        var kV = this;
        return kV.ctx && kV.ctx.listener ? (GV = "number" !== typeof GV ? kV._pos[1] : GV, FV = "number" !== typeof FV ? kV._pos[2] : FV, "number" !== typeof VV ? kV._pos : (kV._pos = [VV, GV, FV], "undefined" !== typeof kV.ctx.listener.positionX ? (kV.ctx.listener.positionX.setTargetAtTime(kV._pos[0], Howler.ctx.currentTime, .1), kV.ctx.listener.positionY.setTargetAtTime(kV._pos[1], Howler.ctx.currentTime, .1), kV.ctx.listener.positionZ.setTargetAtTime(kV._pos[2], Howler.ctx.currentTime, .1)) : kV.ctx.listener.setPosition(kV._pos[0], kV._pos[1], kV._pos[2]), kV)) : kV
      }, HowlerGlobal.prototype.orientation = function(VV, GV, FV, kV, iV, lV) {
        var fV = this;
        if (!fV.ctx || !fV.ctx.listener) return fV;
        var KV = fV._orientation;
        return GV = "number" !== typeof GV ? KV[1] : GV, FV = "number" !== typeof FV ? KV[2] : FV, kV = "number" !== typeof kV ? KV[3] : kV, iV = "number" !== typeof iV ? KV[4] : iV, lV = "number" !== typeof lV ? KV[5] : lV, "number" !== typeof VV ? KV : (fV._orientation = [VV, GV, FV, kV, iV, lV], "undefined" !== typeof fV.ctx.listener.forwardX ? (fV.ctx.listener.forwardX.setTargetAtTime(VV, Howler.ctx.currentTime, .1), fV.ctx.listener.forwardY.setTargetAtTime(GV, Howler.ctx.currentTime, .1), fV.ctx.listener.forwardZ.setTargetAtTime(FV, Howler.ctx.currentTime, .1), fV.ctx.listener.upX.setTargetAtTime(kV, Howler.ctx.currentTime, .1), fV.ctx.listener.upY.setTargetAtTime(iV, Howler.ctx.currentTime, .1), fV.ctx.listener.upZ.setTargetAtTime(lV, Howler.ctx.currentTime, .1)) : fV.ctx.listener.setOrientation(VV, GV, FV, kV, iV, lV), fV)
      }, Howl.prototype.init = (VV = Howl.prototype.init, function(GV) {
        var FV = this;
        return FV._orientation = GV.orientation || [1, 0, 0], FV._stereo = GV.stereo || null, FV._pos = GV.pos || null, FV._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof GV.coneInnerAngle ? GV.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof GV.coneOuterAngle ? GV.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof GV.coneOuterGain ? GV.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof GV.distanceModel ? GV.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof GV.maxDistance ? GV.maxDistance : 1e4,
          panningModel: "undefined" !== typeof GV.panningModel ? GV.panningModel : "HRTF",
          refDistance: "undefined" !== typeof GV.refDistance ? GV.refDistance : 1,
          rolloffFactor: "undefined" !== typeof GV.rolloffFactor ? GV.rolloffFactor : 1
        }, FV._onstereo = GV.onstereo ? [{
          cX: GV.onstereo
        }] : [], FV._onpos = GV.onpos ? [{
          cX: GV.onpos
        }] : [], FV._onorientation = GV.onorientation ? [{
          cX: GV.onorientation
        }] : [], VV.call(this, GV)
      }), Howl.prototype.stereo = function(VV, FV) {
        var kV = this;
        if (!kV._webAudio) return kV;
        if ("loaded" !== kV._state) return kV._queue.push({
          event: "stereo",
          action: function() {
            kV.stereo(VV, FV)
          }
        }), kV;
        var iV = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof FV) {
          if ("number" !== typeof VV) return kV._stereo;
          kV._stereo = VV, kV._pos = [VV, 0, 0]
        }
        for (var lV = kV._getSoundIds(FV), fV = 0; fV < lV.length; fV++) {
          var KV = kV._soundById(lV[fV]);
          if (KV) {
            if ("number" !== typeof VV) return KV._stereo;
            KV._stereo = VV, KV._pos = [VV, 0, 0], KV._node && (KV._pannerAttr.panningModel = "equalpower", KV._panner && KV._panner.pan || GV(KV, iV), "spatial" === iV ? "undefined" !== typeof KV._panner.positionX ? (KV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), KV._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), KV._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : KV._panner.setPosition(VV, 0, 0) : KV._panner.pan.setValueAtTime(VV, Howler.ctx.currentTime)), kV._emit("stereo", KV._id)
          }
        }
        return kV
      }, Howl.prototype.pos = function(VV, FV, kV, iV) {
        var lV = this;
        if (!lV._webAudio) return lV;
        if ("loaded" !== lV._state) return lV._queue.push({
          event: "pos",
          action: function() {
            lV.pos(VV, FV, kV, iV)
          }
        }), lV;
        if (FV = "number" !== typeof FV ? 0 : FV, kV = "number" !== typeof kV ? -.5 : kV, "undefined" === typeof iV) {
          if ("number" !== typeof VV) return lV._pos;
          lV._pos = [VV, FV, kV]
        }
        for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
          var yV = lV._soundById(fV[KV]);
          if (yV) {
            if ("number" !== typeof VV) return yV._pos;
            yV._pos = [VV, FV, kV], yV._node && (yV._panner && !yV._panner.pan || GV(yV, "spatial"), "undefined" !== typeof yV._panner.positionX ? (yV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), yV._panner.positionY.setValueAtTime(FV, Howler.ctx.currentTime), yV._panner.positionZ.setValueAtTime(kV, Howler.ctx.currentTime)) : yV._panner.setPosition(VV, FV, kV)), lV._emit("pos", yV._id)
          }
        }
        return lV
      }, Howl.prototype.orientation = function(VV, FV, kV, iV) {
        var lV = this;
        if (!lV._webAudio) return lV;
        if ("loaded" !== lV._state) return lV._queue.push({
          event: "orientation",
          action: function() {
            lV.orientation(VV, FV, kV, iV)
          }
        }), lV;
        if (FV = "number" !== typeof FV ? lV._orientation[1] : FV, kV = "number" !== typeof kV ? lV._orientation[2] : kV, "undefined" === typeof iV) {
          if ("number" !== typeof VV) return lV._orientation;
          lV._orientation = [VV, FV, kV]
        }
        for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
          var yV = lV._soundById(fV[KV]);
          if (yV) {
            if ("number" !== typeof VV) return yV._orientation;
            yV._orientation = [VV, FV, kV], yV._node && (yV._panner || (yV._pos || (yV._pos = lV._pos || [0, 0, -.5]), GV(yV, "spatial")), "undefined" !== typeof yV._panner.orientationX ? (yV._panner.orientationX.setValueAtTime(VV, Howler.ctx.currentTime), yV._panner.orientationY.setValueAtTime(FV, Howler.ctx.currentTime), yV._panner.orientationZ.setValueAtTime(kV, Howler.ctx.currentTime)) : yV._panner.setOrientation(VV, FV, kV)), lV._emit("orientation", yV._id)
          }
        }
        return lV
      }, Howl.prototype.pannerAttr = function() {
        var VV, FV, kV, iV = this,
          lV = arguments;
        if (!iV._webAudio) return iV;
        if (0 === lV.length) return iV._pannerAttr;
        if (1 === lV.length) {
          if ("object" !== typeof lV[0]) return (kV = iV._soundById(parseInt(lV[0], 10))) ? kV._pannerAttr : iV._pannerAttr;
          VV = lV[0], "undefined" === typeof FV && (VV.pannerAttr || (VV.pannerAttr = {
            coneInnerAngle: VV.coneInnerAngle,
            coneOuterAngle: VV.coneOuterAngle,
            coneOuterGain: VV.coneOuterGain,
            distanceModel: VV.distanceModel,
            maxDistance: VV.maxDistance,
            refDistance: VV.refDistance,
            rolloffFactor: VV.rolloffFactor,
            panningModel: VV.panningModel
          }), iV._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof VV.pannerAttr.coneInnerAngle ? VV.pannerAttr.coneInnerAngle : iV._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof VV.pannerAttr.coneOuterAngle ? VV.pannerAttr.coneOuterAngle : iV._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof VV.pannerAttr.coneOuterGain ? VV.pannerAttr.coneOuterGain : iV._coneOuterGain,
            distanceModel: "undefined" !== typeof VV.pannerAttr.distanceModel ? VV.pannerAttr.distanceModel : iV._distanceModel,
            maxDistance: "undefined" !== typeof VV.pannerAttr.maxDistance ? VV.pannerAttr.maxDistance : iV._maxDistance,
            refDistance: "undefined" !== typeof VV.pannerAttr.refDistance ? VV.pannerAttr.refDistance : iV._refDistance,
            rolloffFactor: "undefined" !== typeof VV.pannerAttr.rolloffFactor ? VV.pannerAttr.rolloffFactor : iV._rolloffFactor,
            panningModel: "undefined" !== typeof VV.pannerAttr.panningModel ? VV.pannerAttr.panningModel : iV._panningModel
          })
        } else 2 === lV.length && (VV = lV[0], FV = parseInt(lV[1], 10));
        for (var fV = iV._getSoundIds(FV), KV = 0; KV < fV.length; KV++)
          if (kV = iV._soundById(fV[KV])) {
            var yV = kV._pannerAttr;
            yV = {
              coneInnerAngle: "undefined" !== typeof VV.coneInnerAngle ? VV.coneInnerAngle : yV.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof VV.coneOuterAngle ? VV.coneOuterAngle : yV.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof VV.coneOuterGain ? VV.coneOuterGain : yV.coneOuterGain,
              distanceModel: "undefined" !== typeof VV.distanceModel ? VV.distanceModel : yV.distanceModel,
              maxDistance: "undefined" !== typeof VV.maxDistance ? VV.maxDistance : yV.maxDistance,
              refDistance: "undefined" !== typeof VV.refDistance ? VV.refDistance : yV.refDistance,
              rolloffFactor: "undefined" !== typeof VV.rolloffFactor ? VV.rolloffFactor : yV.rolloffFactor,
              panningModel: "undefined" !== typeof VV.panningModel ? VV.panningModel : yV.panningModel
            };
            var IV = kV._panner;
            IV ? (IV.coneInnerAngle = yV.coneInnerAngle, IV.coneOuterAngle = yV.coneOuterAngle, IV.coneOuterGain = yV.coneOuterGain, IV.distanceModel = yV.distanceModel, IV.maxDistance = yV.maxDistance, IV.refDistance = yV.refDistance, IV.rolloffFactor = yV.rolloffFactor, IV.panningModel = yV.panningModel) : (kV._pos || (kV._pos = iV._pos || [0, 0, -.5]), GV(kV, "spatial"))
          } return iV
      }, Sound.prototype.init = function(VV) {
        return function() {
          var GV = this,
            FV = GV._parent;
          GV._orientation = FV._orientation, GV._stereo = FV._stereo, GV._pos = FV._pos, GV._pannerAttr = FV._pannerAttr, VV.call(this), GV._stereo ? FV.stereo(GV._stereo) : GV._pos && FV.pos(GV._pos[0], GV._pos[1], GV._pos[2], GV._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(VV) {
        return function() {
          var GV = this,
            FV = GV._parent;
          return GV._orientation = FV._orientation, GV._stereo = FV._stereo, GV._pos = FV._pos, GV._pannerAttr = FV._pannerAttr, GV._stereo ? FV.stereo(GV._stereo) : GV._pos ? FV.pos(GV._pos[0], GV._pos[1], GV._pos[2], GV._id) : GV._panner && (GV._panner.disconnect(0), GV._panner = void 0, FV._refreshBuffer(GV)), VV.call(this)
        }
      }(Sound.prototype.reset);
      var GV = function(VV, GV) {
        "spatial" === (GV = GV || "spatial") ? (VV._panner = Howler.ctx.createPanner(), VV._panner.coneInnerAngle = VV._pannerAttr.coneInnerAngle, VV._panner.coneOuterAngle = VV._pannerAttr.coneOuterAngle, VV._panner.coneOuterGain = VV._pannerAttr.coneOuterGain, VV._panner.distanceModel = VV._pannerAttr.distanceModel, VV._panner.maxDistance = VV._pannerAttr.maxDistance, VV._panner.refDistance = VV._pannerAttr.refDistance, VV._panner.rolloffFactor = VV._pannerAttr.rolloffFactor, VV._panner.panningModel = VV._pannerAttr.panningModel, "undefined" !== typeof VV._panner.positionX ? (VV._panner.positionX.setValueAtTime(VV._pos[0], Howler.ctx.currentTime), VV._panner.positionY.setValueAtTime(VV._pos[1], Howler.ctx.currentTime), VV._panner.positionZ.setValueAtTime(VV._pos[2], Howler.ctx.currentTime)) : VV._panner.setPosition(VV._pos[0], VV._pos[1], VV._pos[2]), "undefined" !== typeof VV._panner.orientationX ? (VV._panner.orientationX.setValueAtTime(VV._orientation[0], Howler.ctx.currentTime), VV._panner.orientationY.setValueAtTime(VV._orientation[1], Howler.ctx.currentTime), VV._panner.orientationZ.setValueAtTime(VV._orientation[2], Howler.ctx.currentTime)) : VV._panner.setOrientation(VV._orientation[0], VV._orientation[1], VV._orientation[2])) : (VV._panner = Howler.ctx.createStereoPanner(), VV._panner.pan.setValueAtTime(VV._stereo, Howler.ctx.currentTime)), VV._panner.connect(VV._node), VV.SX || VV._parent.pause(VV._id, !0).play(VV._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);