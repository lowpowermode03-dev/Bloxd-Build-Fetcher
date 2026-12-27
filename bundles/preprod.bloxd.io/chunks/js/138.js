/*! For license information please see vulf6.138.2a52c186.chunk.js.LICENSE.txt */
export const id = 138;
export const ids = [138];
export const modules = {
  8455: (ZZ, fZ, QZ) => {
    var aZ;
    ! function() {
      var sZ = function() {
        this.init()
      };
      sZ.prototype = {
        init: function() {
          var ZZ = this || GZ;
          return ZZ._counter = 1e3, ZZ._html5AudioPool = [], ZZ.html5PoolSize = 10, ZZ._codecs = {}, ZZ._howls = [], ZZ._muted = !1, ZZ._volume = 1, ZZ._canPlayEvent = "canplaythrough", ZZ._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ZZ.masterGain = null, ZZ.noAudio = !1, ZZ.usingWebAudio = !0, ZZ.autoSuspend = !0, ZZ.ctx = null, ZZ.autoUnlock = !0, ZZ._setup(), ZZ
        },
        volume: function(ZZ) {
          var fZ = this || GZ;
          if (ZZ = parseFloat(ZZ), fZ.ctx || KZ(), "undefined" !== typeof ZZ && ZZ >= 0 && ZZ <= 1) {
            if (fZ._volume = ZZ, fZ._muted) return fZ;
            fZ.usingWebAudio && fZ.masterGain.gain.setValueAtTime(ZZ, GZ.ctx.currentTime);
            for (var QZ = 0; QZ < fZ._howls.length; QZ++)
              if (!fZ._howls[QZ]._webAudio)
                for (var aZ = fZ._howls[QZ]._getSoundIds(), sZ = 0; sZ < aZ.length; sZ++) {
                  var pZ = fZ._howls[QZ]._soundById(aZ[sZ]);
                  pZ && pZ._node && (pZ._node.volume = pZ._volume * ZZ)
                }
            return fZ
          }
          return fZ._volume
        },
        mute: function(ZZ) {
          var fZ = this || GZ;
          fZ.ctx || KZ(), fZ._muted = ZZ, fZ.usingWebAudio && fZ.masterGain.gain.setValueAtTime(ZZ ? 0 : fZ._volume, GZ.ctx.currentTime);
          for (var QZ = 0; QZ < fZ._howls.length; QZ++)
            if (!fZ._howls[QZ]._webAudio)
              for (var aZ = fZ._howls[QZ]._getSoundIds(), sZ = 0; sZ < aZ.length; sZ++) {
                var pZ = fZ._howls[QZ]._soundById(aZ[sZ]);
                pZ && pZ._node && (pZ._node.muted = !!ZZ || pZ._muted)
              }
          return fZ
        },
        stop: function() {
          for (var ZZ = this || GZ, fZ = 0; fZ < ZZ._howls.length; fZ++) ZZ._howls[fZ].stop();
          return ZZ
        },
        unload: function() {
          for (var ZZ = this || GZ, fZ = ZZ._howls.length - 1; fZ >= 0; fZ--) ZZ._howls[fZ].unload();
          return ZZ.usingWebAudio && ZZ.ctx && "undefined" !== typeof ZZ.ctx.close && (ZZ.ctx.close(), ZZ.ctx = null, KZ()), ZZ
        },
        codecs: function(ZZ) {
          return (this || GZ)._codecs[ZZ.replace(/^x-/, "")]
        },
        _setup: function() {
          var ZZ = this || GZ;
          if (ZZ.state = ZZ.ctx && ZZ.ctx.state || "suspended", ZZ._autoSuspend(), !ZZ.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ZZ._canPlayEvent = "canplay")
            } catch (fZ) {
              ZZ.noAudio = !0
            } else ZZ.noAudio = !0;
          try {
            (new Audio).muted && (ZZ.noAudio = !0)
          } catch (fZ) {}
          return ZZ.noAudio || ZZ._setupCodecs(), ZZ
        },
        _setupCodecs: function() {
          var ZZ = this || GZ,
            fZ = null;
          try {
            fZ = "undefined" !== typeof Audio ? new Audio : null
          } catch (gZ) {
            return ZZ
          }
          if (!fZ || "function" !== typeof fZ.canPlayType) return ZZ;
          var QZ = fZ.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            aZ = ZZ._navigator ? ZZ._navigator.userAgent : "",
            sZ = aZ.match(/OPR\/([0-6].)/g),
            pZ = sZ && parseInt(sZ[0].split("/")[1], 10) < 33,
            yZ = -1 !== aZ.indexOf("Safari") && -1 === aZ.indexOf("Chrome"),
            rZ = aZ.match(/Version\/(.*?) /),
            NZ = yZ && rZ && parseInt(rZ[1], 10) < 15;
          return ZZ._codecs = {
            mp3: !(pZ || !QZ && !fZ.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!QZ,
            opus: !!fZ.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!fZ.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!fZ.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(fZ.canPlayType('audio/wav; codecs="1"') || fZ.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!fZ.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!fZ.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(fZ.canPlayType("audio/x-m4a;") || fZ.canPlayType("audio/m4a;") || fZ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(fZ.canPlayType("audio/x-m4b;") || fZ.canPlayType("audio/m4b;") || fZ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(fZ.canPlayType("audio/x-mp4;") || fZ.canPlayType("audio/mp4;") || fZ.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(NZ || !fZ.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(NZ || !fZ.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!fZ.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(fZ.canPlayType("audio/x-flac;") || fZ.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ZZ
        },
        _unlockAudio: function() {
          var ZZ = this || GZ;
          if (!ZZ._audioUnlocked && ZZ.ctx) {
            ZZ._audioUnlocked = !1, ZZ.autoUnlock = !1, ZZ._mobileUnloaded || 44100 === ZZ.ctx.sampleRate || (ZZ._mobileUnloaded = !0, ZZ.unload()), ZZ._scratchBuffer = ZZ.ctx.createBuffer(1, 1, 22050);
            var fZ = function(QZ) {
              for (; ZZ._html5AudioPool.length < ZZ.html5PoolSize;) try {
                var aZ = new Audio;
                aZ._unlocked = !0, ZZ._releaseHtml5Audio(aZ)
              } catch (QZ) {
                ZZ.noAudio = !0;
                break
              }
              for (var sZ = 0; sZ < ZZ._howls.length; sZ++)
                if (!ZZ._howls[sZ]._webAudio)
                  for (var GZ = ZZ._howls[sZ]._getSoundIds(), pZ = 0; pZ < GZ.length; pZ++) {
                    var yZ = ZZ._howls[sZ]._soundById(GZ[pZ]);
                    yZ && yZ._node && !yZ._node._unlocked && (yZ._node._unlocked = !0, yZ._node.load())
                  }
              ZZ._autoResume();
              var rZ = ZZ.ctx.createBufferSource();
              rZ.buffer = ZZ._scratchBuffer, rZ.connect(ZZ.ctx.destination), "undefined" === typeof rZ.start ? rZ.noteOn(0) : rZ.start(0), "function" === typeof ZZ.ctx.resume && ZZ.ctx.resume(), rZ.onended = function() {
                rZ.disconnect(0), ZZ._audioUnlocked = !0, document.removeEventListener("touchstart", fZ, !0), document.removeEventListener("touchend", fZ, !0), document.removeEventListener("click", fZ, !0), document.removeEventListener("keydown", fZ, !0);
                for (var QZ = 0; QZ < ZZ._howls.length; QZ++) ZZ._howls[QZ]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", fZ, !0), document.addEventListener("touchend", fZ, !0), document.addEventListener("click", fZ, !0), document.addEventListener("keydown", fZ, !0), ZZ
          }
        },
        _obtainHtml5Audio: function() {
          var ZZ = this || GZ;
          if (ZZ._html5AudioPool.length) return ZZ._html5AudioPool.pop();
          var fZ = (new Audio).play();
          return fZ && "undefined" !== typeof Promise && (fZ instanceof Promise || "function" === typeof fZ.then) && fZ.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ZZ) {
          var fZ = this || GZ;
          return ZZ._unlocked && fZ._html5AudioPool.push(ZZ), fZ
        },
        _autoSuspend: function() {
          var ZZ = this;
          if (ZZ.autoSuspend && ZZ.ctx && "undefined" !== typeof ZZ.ctx.suspend && GZ.usingWebAudio) {
            for (var fZ = 0; fZ < ZZ._howls.length; fZ++)
              if (ZZ._howls[fZ]._webAudio)
                for (var QZ = 0; QZ < ZZ._howls[fZ]._sounds.length; QZ++)
                  if (!ZZ._howls[fZ]._sounds[QZ]._paused) return ZZ;
            return ZZ._suspendTimer && clearTimeout(ZZ._suspendTimer), ZZ._suspendTimer = setTimeout((function() {
              if (ZZ.autoSuspend) {
                ZZ._suspendTimer = null, ZZ.state = "suspending";
                var fZ = function() {
                  ZZ.state = "suspended", ZZ._resumeAfterSuspend && (delete ZZ._resumeAfterSuspend, ZZ._autoResume())
                };
                ZZ.ctx.suspend().then(fZ, fZ)
              }
            }), 3e4), ZZ
          }
        },
        _autoResume: function() {
          var ZZ = this;
          if (ZZ.ctx && "undefined" !== typeof ZZ.ctx.resume && GZ.usingWebAudio) return "running" === ZZ.state && "interrupted" !== ZZ.ctx.state && ZZ._suspendTimer ? (clearTimeout(ZZ._suspendTimer), ZZ._suspendTimer = null) : "suspended" === ZZ.state || "running" === ZZ.state && "interrupted" === ZZ.ctx.state ? (ZZ.ctx.resume().then((function() {
            ZZ.state = "running";
            for (var fZ = 0; fZ < ZZ._howls.length; fZ++) ZZ._howls[fZ]._emit("resume")
          })), ZZ._suspendTimer && (clearTimeout(ZZ._suspendTimer), ZZ._suspendTimer = null)) : "suspending" === ZZ.state && (ZZ._resumeAfterSuspend = !0), ZZ
        }
      };
      var GZ = new sZ,
        pZ = function(ZZ) {
          ZZ.src && 0 !== ZZ.src.length ? this.init(ZZ) : console.error("An array of source files must be passed with any new Howl.")
        };
      pZ.prototype = {
        init: function(ZZ) {
          var fZ = this;
          return GZ.ctx || KZ(), fZ._autoplay = ZZ.autoplay || !1, fZ._format = "string" !== typeof ZZ.format ? ZZ.format : [ZZ.format], fZ._html5 = ZZ.html5 || !1, fZ._muted = ZZ.mute || !1, fZ._loop = ZZ.loop || !1, fZ._pool = ZZ.pool || 5, fZ._preload = "boolean" !== typeof ZZ.preload && "metadata" !== ZZ.preload || ZZ.preload, fZ._rate = ZZ.rate || 1, fZ._sprite = ZZ.sprite || {}, fZ._src = "string" !== typeof ZZ.src ? ZZ.src : [ZZ.src], fZ._volume = void 0 !== ZZ.volume ? ZZ.volume : 1, fZ._xhr = {
            method: ZZ.xhr && ZZ.xhr.method ? ZZ.xhr.method : "GET",
            headers: ZZ.xhr && ZZ.xhr.headers ? ZZ.xhr.headers : null,
            withCredentials: !(!ZZ.xhr || !ZZ.xhr.withCredentials) && ZZ.xhr.withCredentials
          }, fZ._duration = 0, fZ._state = "unloaded", fZ._sounds = [], fZ._endTimers = {}, fZ._queue = [], fZ._playLock = !1, fZ._onend = ZZ.onend ? [{
            fn: ZZ.onend
          }] : [], fZ._onfade = ZZ.onfade ? [{
            fn: ZZ.onfade
          }] : [], fZ._onload = ZZ.onload ? [{
            fn: ZZ.onload
          }] : [], fZ._onloaderror = ZZ.onloaderror ? [{
            fn: ZZ.onloaderror
          }] : [], fZ._onplayerror = ZZ.onplayerror ? [{
            fn: ZZ.onplayerror
          }] : [], fZ._onpause = ZZ.onpause ? [{
            fn: ZZ.onpause
          }] : [], fZ._onplay = ZZ.onplay ? [{
            fn: ZZ.onplay
          }] : [], fZ._onstop = ZZ.onstop ? [{
            fn: ZZ.onstop
          }] : [], fZ._onmute = ZZ.onmute ? [{
            fn: ZZ.onmute
          }] : [], fZ._onvolume = ZZ.onvolume ? [{
            fn: ZZ.onvolume
          }] : [], fZ._onrate = ZZ.onrate ? [{
            fn: ZZ.onrate
          }] : [], fZ._onseek = ZZ.onseek ? [{
            fn: ZZ.onseek
          }] : [], fZ._onunlock = ZZ.onunlock ? [{
            fn: ZZ.onunlock
          }] : [], fZ._onresume = [], fZ._webAudio = GZ.usingWebAudio && !fZ._html5, "undefined" !== typeof GZ.ctx && GZ.ctx && GZ.autoUnlock && GZ._unlockAudio(), GZ._howls.push(fZ), fZ._autoplay && fZ._queue.push({
            event: "play",
            action: function() {
              fZ.play()
            }
          }), fZ._preload && "none" !== fZ._preload && fZ.load(), fZ
        },
        load: function() {
          var ZZ = this,
            fZ = null;
          if (GZ.noAudio) ZZ._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ZZ._src && (ZZ._src = [ZZ._src]);
            for (var QZ = 0; QZ < ZZ._src.length; QZ++) {
              var aZ, sZ;
              if (ZZ._format && ZZ._format[QZ]) aZ = ZZ._format[QZ];
              else {
                if ("string" !== typeof(sZ = ZZ._src[QZ])) {
                  ZZ._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(aZ = /^data:audio\/([^;,]+);/i.exec(sZ)) || (aZ = /\.([^.]+)$/.exec(sZ.split("?", 1)[0])), aZ && (aZ = aZ[1].toLowerCase())
              }
              if (aZ || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), aZ && GZ.codecs(aZ)) {
                fZ = ZZ._src[QZ];
                break
              }
            }
            if (fZ) return ZZ._src = fZ, ZZ._state = "loading", "https:" === window.location.protocol && "http:" === fZ.slice(0, 5) && (ZZ._html5 = !0, ZZ._webAudio = !1), new yZ(ZZ), ZZ._webAudio && NZ(ZZ), ZZ;
            ZZ._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ZZ, fZ) {
          var QZ = this,
            aZ = null;
          if ("number" === typeof ZZ) aZ = ZZ, ZZ = null;
          else {
            if ("string" === typeof ZZ && "loaded" === QZ._state && !QZ._sprite[ZZ]) return null;
            if ("undefined" === typeof ZZ && (ZZ = "__default", !QZ._playLock)) {
              for (var sZ = 0, pZ = 0; pZ < QZ._sounds.length; pZ++) QZ._sounds[pZ]._paused && !QZ._sounds[pZ]._ended && (sZ++, aZ = QZ._sounds[pZ]._id);
              1 === sZ ? ZZ = null : aZ = null
            }
          }
          var yZ = aZ ? QZ._soundById(aZ) : QZ._inactiveSound();
          if (!yZ) return null;
          if (aZ && !ZZ && (ZZ = yZ._sprite || "__default"), "loaded" !== QZ._state) {
            yZ._sprite = ZZ, yZ._ended = !1;
            var rZ = yZ._id;
            return QZ._queue.push({
              event: "play",
              action: function() {
                QZ.play(rZ)
              }
            }), rZ
          }
          if (aZ && !yZ._paused) return fZ || QZ._loadQueue("play"), yZ._id;
          QZ._webAudio && GZ._autoResume();
          var NZ = Math.max(0, yZ._seek > 0 ? yZ._seek : QZ._sprite[ZZ][0] / 1e3),
            gZ = Math.max(0, (QZ._sprite[ZZ][0] + QZ._sprite[ZZ][1]) / 1e3 - NZ),
            IZ = 1e3 * gZ / Math.abs(yZ._rate),
            CZ = QZ._sprite[ZZ][0] / 1e3,
            KZ = (QZ._sprite[ZZ][0] + QZ._sprite[ZZ][1]) / 1e3;
          yZ._sprite = ZZ, yZ._ended = !1;
          var vZ = function() {
            yZ._paused = !1, yZ._seek = NZ, yZ._start = CZ, yZ._stop = KZ, yZ._loop = !(!yZ._loop && !QZ._sprite[ZZ][2])
          };
          if (!(NZ >= KZ)) {
            var uZ = yZ._node;
            if (QZ._webAudio) {
              var qZ = function() {
                QZ._playLock = !1, vZ(), QZ._refreshBuffer(yZ);
                var ZZ = yZ._muted || QZ._muted ? 0 : yZ._volume;
                uZ.gain.setValueAtTime(ZZ, GZ.ctx.currentTime), yZ._playStart = GZ.ctx.currentTime, "undefined" === typeof uZ.bufferSource.start ? yZ._loop ? uZ.bufferSource.noteGrainOn(0, NZ, 86400) : uZ.bufferSource.noteGrainOn(0, NZ, gZ) : yZ._loop ? uZ.bufferSource.start(0, NZ, 86400) : uZ.bufferSource.start(0, NZ, gZ), IZ !== 1 / 0 && (QZ._endTimers[yZ._id] = setTimeout(QZ._ended.bind(QZ, yZ), IZ)), fZ || setTimeout((function() {
                  QZ._emit("play", yZ._id), QZ._loadQueue()
                }), 0)
              };
              "running" === GZ.state && "interrupted" !== GZ.ctx.state ? qZ() : (QZ._playLock = !0, QZ.once("resume", qZ), QZ._clearTimer(yZ._id))
            } else {
              var zZ = function() {
                uZ.currentTime = NZ, uZ.muted = yZ._muted || QZ._muted || GZ._muted || uZ.muted, uZ.volume = yZ._volume * GZ.volume(), uZ.playbackRate = yZ._rate;
                try {
                  var aZ = uZ.play();
                  if (aZ && "undefined" !== typeof Promise && (aZ instanceof Promise || "function" === typeof aZ.then) ? (QZ._playLock = !0, vZ(), aZ.then((function() {
                      QZ._playLock = !1, uZ._unlocked = !0, fZ ? QZ._loadQueue() : QZ._emit("play", yZ._id)
                    })).catch((function() {
                      QZ._playLock = !1, QZ._emit("playerror", yZ._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), yZ._ended = !0, yZ._paused = !0
                    }))) : fZ || (QZ._playLock = !1, vZ(), QZ._emit("play", yZ._id)), uZ.playbackRate = yZ._rate, uZ.paused) return void QZ._emit("playerror", yZ._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ZZ || yZ._loop ? QZ._endTimers[yZ._id] = setTimeout(QZ._ended.bind(QZ, yZ), IZ) : (QZ._endTimers[yZ._id] = function() {
                    QZ._ended(yZ), uZ.removeEventListener("ended", QZ._endTimers[yZ._id], !1)
                  }, uZ.addEventListener("ended", QZ._endTimers[yZ._id], !1))
                } catch (sZ) {
                  QZ._emit("playerror", yZ._id, sZ)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === uZ.src && (uZ.src = QZ._src, uZ.load());
              var hZ = window && window.ejecta || !uZ.readyState && GZ._navigator.isCocoonJS;
              if (uZ.readyState >= 3 || hZ) zZ();
              else {
                QZ._playLock = !0, QZ._state = "loading";
                var oZ = function() {
                  QZ._state = "loaded", zZ(), uZ.removeEventListener(GZ._canPlayEvent, oZ, !1)
                };
                uZ.addEventListener(GZ._canPlayEvent, oZ, !1), QZ._clearTimer(yZ._id)
              }
            }
            return yZ._id
          }
          QZ._ended(yZ)
        },
        pause: function(ZZ) {
          var fZ = this;
          if ("loaded" !== fZ._state || fZ._playLock) return fZ._queue.push({
            event: "pause",
            action: function() {
              fZ.pause(ZZ)
            }
          }), fZ;
          for (var QZ = fZ._getSoundIds(ZZ), aZ = 0; aZ < QZ.length; aZ++) {
            fZ._clearTimer(QZ[aZ]);
            var sZ = fZ._soundById(QZ[aZ]);
            if (sZ && !sZ._paused && (sZ._seek = fZ.seek(QZ[aZ]), sZ._rateSeek = 0, sZ._paused = !0, fZ._stopFade(QZ[aZ]), sZ._node))
              if (fZ._webAudio) {
                if (!sZ._node.bufferSource) continue;
                "undefined" === typeof sZ._node.bufferSource.stop ? sZ._node.bufferSource.noteOff(0) : sZ._node.bufferSource.stop(0), fZ._cleanBuffer(sZ._node)
              } else isNaN(sZ._node.duration) && sZ._node.duration !== 1 / 0 || sZ._node.pause();
            arguments[1] || fZ._emit("pause", sZ ? sZ._id : null)
          }
          return fZ
        },
        stop: function(ZZ, fZ) {
          var QZ = this;
          if ("loaded" !== QZ._state || QZ._playLock) return QZ._queue.push({
            event: "stop",
            action: function() {
              QZ.stop(ZZ)
            }
          }), QZ;
          for (var aZ = QZ._getSoundIds(ZZ), sZ = 0; sZ < aZ.length; sZ++) {
            QZ._clearTimer(aZ[sZ]);
            var GZ = QZ._soundById(aZ[sZ]);
            GZ && (GZ._seek = GZ._start || 0, GZ._rateSeek = 0, GZ._paused = !0, GZ._ended = !0, QZ._stopFade(aZ[sZ]), GZ._node && (QZ._webAudio ? GZ._node.bufferSource && ("undefined" === typeof GZ._node.bufferSource.stop ? GZ._node.bufferSource.noteOff(0) : GZ._node.bufferSource.stop(0), QZ._cleanBuffer(GZ._node)) : isNaN(GZ._node.duration) && GZ._node.duration !== 1 / 0 || (GZ._node.currentTime = GZ._start || 0, GZ._node.pause(), GZ._node.duration === 1 / 0 && QZ._clearSound(GZ._node))), fZ || QZ._emit("stop", GZ._id))
          }
          return QZ
        },
        mute: function(ZZ, fZ) {
          var QZ = this;
          if ("loaded" !== QZ._state || QZ._playLock) return QZ._queue.push({
            event: "mute",
            action: function() {
              QZ.mute(ZZ, fZ)
            }
          }), QZ;
          if ("undefined" === typeof fZ) {
            if ("boolean" !== typeof ZZ) return QZ._muted;
            QZ._muted = ZZ
          }
          for (var aZ = QZ._getSoundIds(fZ), sZ = 0; sZ < aZ.length; sZ++) {
            var pZ = QZ._soundById(aZ[sZ]);
            pZ && (pZ._muted = ZZ, pZ._interval && QZ._stopFade(pZ._id), QZ._webAudio && pZ._node ? pZ._node.gain.setValueAtTime(ZZ ? 0 : pZ._volume, GZ.ctx.currentTime) : pZ._node && (pZ._node.muted = !!GZ._muted || ZZ), QZ._emit("mute", pZ._id))
          }
          return QZ
        },
        volume: function() {
          var ZZ, fZ, QZ, aZ = this,
            sZ = arguments;
          if (0 === sZ.length) return aZ._volume;
          if (1 === sZ.length || 2 === sZ.length && "undefined" === typeof sZ[1] ? aZ._getSoundIds().indexOf(sZ[0]) >= 0 ? fZ = parseInt(sZ[0], 10) : ZZ = parseFloat(sZ[0]) : sZ.length >= 2 && (ZZ = parseFloat(sZ[0]), fZ = parseInt(sZ[1], 10)), !("undefined" !== typeof ZZ && ZZ >= 0 && ZZ <= 1)) return (QZ = fZ ? aZ._soundById(fZ) : aZ._sounds[0]) ? QZ._volume : 0;
          if ("loaded" !== aZ._state || aZ._playLock) return aZ._queue.push({
            event: "volume",
            action: function() {
              aZ.volume.apply(aZ, sZ)
            }
          }), aZ;
          "undefined" === typeof fZ && (aZ._volume = ZZ), fZ = aZ._getSoundIds(fZ);
          for (var pZ = 0; pZ < fZ.length; pZ++)(QZ = aZ._soundById(fZ[pZ])) && (QZ._volume = ZZ, sZ[2] || aZ._stopFade(fZ[pZ]), aZ._webAudio && QZ._node && !QZ._muted ? QZ._node.gain.setValueAtTime(ZZ, GZ.ctx.currentTime) : QZ._node && !QZ._muted && (QZ._node.volume = ZZ * GZ.volume()), aZ._emit("volume", QZ._id));
          return aZ
        },
        fade: function(ZZ, fZ, QZ, aZ) {
          var sZ = this;
          if ("loaded" !== sZ._state || sZ._playLock) return sZ._queue.push({
            event: "fade",
            action: function() {
              sZ.fade(ZZ, fZ, QZ, aZ)
            }
          }), sZ;
          ZZ = Math.min(Math.max(0, parseFloat(ZZ)), 1), fZ = Math.min(Math.max(0, parseFloat(fZ)), 1), QZ = parseFloat(QZ), sZ.volume(ZZ, aZ);
          for (var pZ = sZ._getSoundIds(aZ), yZ = 0; yZ < pZ.length; yZ++) {
            var rZ = sZ._soundById(pZ[yZ]);
            if (rZ) {
              if (aZ || sZ._stopFade(pZ[yZ]), sZ._webAudio && !rZ._muted) {
                var NZ = GZ.ctx.currentTime,
                  gZ = NZ + QZ / 1e3;
                rZ._volume = ZZ, rZ._node.gain.setValueAtTime(ZZ, NZ), rZ._node.gain.linearRampToValueAtTime(fZ, gZ)
              }
              sZ._startFadeInterval(rZ, ZZ, fZ, QZ, pZ[yZ], "undefined" === typeof aZ)
            }
          }
          return sZ
        },
        _startFadeInterval: function(ZZ, fZ, QZ, aZ, sZ, GZ) {
          var pZ = this,
            yZ = fZ,
            rZ = QZ - fZ,
            NZ = Math.abs(rZ / .01),
            gZ = Math.max(4, NZ > 0 ? aZ / NZ : aZ),
            IZ = Date.now();
          ZZ._fadeTo = QZ, ZZ._interval = setInterval((function() {
            var sZ = (Date.now() - IZ) / aZ;
            IZ = Date.now(), yZ += rZ * sZ, yZ = Math.round(100 * yZ) / 100, yZ = rZ < 0 ? Math.max(QZ, yZ) : Math.min(QZ, yZ), pZ._webAudio ? ZZ._volume = yZ : pZ.volume(yZ, ZZ._id, !0), GZ && (pZ._volume = yZ), (QZ < fZ && yZ <= QZ || QZ > fZ && yZ >= QZ) && (clearInterval(ZZ._interval), ZZ._interval = null, ZZ._fadeTo = null, pZ.volume(QZ, ZZ._id), pZ._emit("fade", ZZ._id))
          }), gZ)
        },
        _stopFade: function(ZZ) {
          var fZ = this,
            QZ = fZ._soundById(ZZ);
          return QZ && QZ._interval && (fZ._webAudio && QZ._node.gain.cancelScheduledValues(GZ.ctx.currentTime), clearInterval(QZ._interval), QZ._interval = null, fZ.volume(QZ._fadeTo, ZZ), QZ._fadeTo = null, fZ._emit("fade", ZZ)), fZ
        },
        loop: function() {
          var ZZ, fZ, QZ, aZ = this,
            sZ = arguments;
          if (0 === sZ.length) return aZ._loop;
          if (1 === sZ.length) {
            if ("boolean" !== typeof sZ[0]) return !!(QZ = aZ._soundById(parseInt(sZ[0], 10))) && QZ._loop;
            ZZ = sZ[0], aZ._loop = ZZ
          } else 2 === sZ.length && (ZZ = sZ[0], fZ = parseInt(sZ[1], 10));
          for (var GZ = aZ._getSoundIds(fZ), pZ = 0; pZ < GZ.length; pZ++)(QZ = aZ._soundById(GZ[pZ])) && (QZ._loop = ZZ, aZ._webAudio && QZ._node && QZ._node.bufferSource && (QZ._node.bufferSource.loop = ZZ, ZZ && (QZ._node.bufferSource.loopStart = QZ._start || 0, QZ._node.bufferSource.loopEnd = QZ._stop, aZ.playing(GZ[pZ]) && (aZ.pause(GZ[pZ], !0), aZ.play(GZ[pZ], !0)))));
          return aZ
        },
        rate: function() {
          var ZZ, fZ, QZ, aZ = this,
            sZ = arguments;
          if (0 === sZ.length) fZ = aZ._sounds[0]._id;
          else if (1 === sZ.length) {
            aZ._getSoundIds().indexOf(sZ[0]) >= 0 ? fZ = parseInt(sZ[0], 10) : ZZ = parseFloat(sZ[0])
          } else 2 === sZ.length && (ZZ = parseFloat(sZ[0]), fZ = parseInt(sZ[1], 10));
          if ("number" !== typeof ZZ) return (QZ = aZ._soundById(fZ)) ? QZ._rate : aZ._rate;
          if ("loaded" !== aZ._state || aZ._playLock) return aZ._queue.push({
            event: "rate",
            action: function() {
              aZ.rate.apply(aZ, sZ)
            }
          }), aZ;
          "undefined" === typeof fZ && (aZ._rate = ZZ), fZ = aZ._getSoundIds(fZ);
          for (var pZ = 0; pZ < fZ.length; pZ++)
            if (QZ = aZ._soundById(fZ[pZ])) {
              aZ.playing(fZ[pZ]) && (QZ._rateSeek = aZ.seek(fZ[pZ]), QZ._playStart = aZ._webAudio ? GZ.ctx.currentTime : QZ._playStart), QZ._rate = ZZ, aZ._webAudio && QZ._node && QZ._node.bufferSource ? QZ._node.bufferSource.playbackRate.setValueAtTime(ZZ, GZ.ctx.currentTime) : QZ._node && (QZ._node.playbackRate = ZZ);
              var yZ = aZ.seek(fZ[pZ]),
                rZ = 1e3 * ((aZ._sprite[QZ._sprite][0] + aZ._sprite[QZ._sprite][1]) / 1e3 - yZ) / Math.abs(QZ._rate);
              !aZ._endTimers[fZ[pZ]] && QZ._paused || (aZ._clearTimer(fZ[pZ]), aZ._endTimers[fZ[pZ]] = setTimeout(aZ._ended.bind(aZ, QZ), rZ)), aZ._emit("rate", QZ._id)
            } return aZ
        },
        seek: function() {
          var ZZ, fZ, QZ = this,
            aZ = arguments;
          if (0 === aZ.length) QZ._sounds.length && (fZ = QZ._sounds[0]._id);
          else if (1 === aZ.length) {
            QZ._getSoundIds().indexOf(aZ[0]) >= 0 ? fZ = parseInt(aZ[0], 10) : QZ._sounds.length && (fZ = QZ._sounds[0]._id, ZZ = parseFloat(aZ[0]))
          } else 2 === aZ.length && (ZZ = parseFloat(aZ[0]), fZ = parseInt(aZ[1], 10));
          if ("undefined" === typeof fZ) return 0;
          if ("number" === typeof ZZ && ("loaded" !== QZ._state || QZ._playLock)) return QZ._queue.push({
            event: "seek",
            action: function() {
              QZ.seek.apply(QZ, aZ)
            }
          }), QZ;
          var sZ = QZ._soundById(fZ);
          if (sZ) {
            if (!("number" === typeof ZZ && ZZ >= 0)) {
              if (QZ._webAudio) {
                var pZ = QZ.playing(fZ) ? GZ.ctx.currentTime - sZ._playStart : 0,
                  yZ = sZ._rateSeek ? sZ._rateSeek - sZ._seek : 0;
                return sZ._seek + (yZ + pZ * Math.abs(sZ._rate))
              }
              return sZ._node.currentTime
            }
            var rZ = QZ.playing(fZ);
            rZ && QZ.pause(fZ, !0), sZ._seek = ZZ, sZ._ended = !1, QZ._clearTimer(fZ), QZ._webAudio || !sZ._node || isNaN(sZ._node.duration) || (sZ._node.currentTime = ZZ);
            var NZ = function() {
              rZ && QZ.play(fZ, !0), QZ._emit("seek", fZ)
            };
            if (rZ && !QZ._webAudio) {
              var gZ = function() {
                QZ._playLock ? setTimeout(gZ, 0) : NZ()
              };
              setTimeout(gZ, 0)
            } else NZ()
          }
          return QZ
        },
        playing: function(ZZ) {
          var fZ = this;
          if ("number" === typeof ZZ) {
            var QZ = fZ._soundById(ZZ);
            return !!QZ && !QZ._paused
          }
          for (var aZ = 0; aZ < fZ._sounds.length; aZ++)
            if (!fZ._sounds[aZ]._paused) return !0;
          return !1
        },
        duration: function(ZZ) {
          var fZ = this,
            QZ = fZ._duration,
            aZ = fZ._soundById(ZZ);
          return aZ && (QZ = fZ._sprite[aZ._sprite][1] / 1e3), QZ
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ZZ = this, fZ = ZZ._sounds, QZ = 0; QZ < fZ.length; QZ++) fZ[QZ]._paused || ZZ.stop(fZ[QZ]._id), ZZ._webAudio || (ZZ._clearSound(fZ[QZ]._node), fZ[QZ]._node.removeEventListener("error", fZ[QZ]._errorFn, !1), fZ[QZ]._node.removeEventListener(GZ._canPlayEvent, fZ[QZ]._loadFn, !1), fZ[QZ]._node.removeEventListener("ended", fZ[QZ]._endFn, !1), GZ._releaseHtml5Audio(fZ[QZ]._node)), delete fZ[QZ]._node, ZZ._clearTimer(fZ[QZ]._id);
          var aZ = GZ._howls.indexOf(ZZ);
          aZ >= 0 && GZ._howls.splice(aZ, 1);
          var sZ = !0;
          for (QZ = 0; QZ < GZ._howls.length; QZ++)
            if (GZ._howls[QZ]._src === ZZ._src || ZZ._src.indexOf(GZ._howls[QZ]._src) >= 0) {
              sZ = !1;
              break
            } return rZ && sZ && delete rZ[ZZ._src], GZ.noAudio = !1, ZZ._state = "unloaded", ZZ._sounds = [], ZZ = null, null
        },
        on: function(ZZ, fZ, QZ, aZ) {
          var sZ = this["_on" + ZZ];
          return "function" === typeof fZ && sZ.push(aZ ? {
            id: QZ,
            fn: fZ,
            once: aZ
          } : {
            id: QZ,
            fn: fZ
          }), this
        },
        off: function(ZZ, fZ, QZ) {
          var aZ = this,
            sZ = aZ["_on" + ZZ],
            GZ = 0;
          if ("number" === typeof fZ && (QZ = fZ, fZ = null), fZ || QZ)
            for (GZ = 0; GZ < sZ.length; GZ++) {
              var pZ = QZ === sZ[GZ].id;
              if (fZ === sZ[GZ].fn && pZ || !fZ && pZ) {
                sZ.splice(GZ, 1);
                break
              }
            } else if (ZZ) aZ["_on" + ZZ] = [];
            else {
              var yZ = Object.keys(aZ);
              for (GZ = 0; GZ < yZ.length; GZ++) 0 === yZ[GZ].indexOf("_on") && Array.isArray(aZ[yZ[GZ]]) && (aZ[yZ[GZ]] = [])
            } return aZ
        },
        once: function(ZZ, fZ, QZ) {
          return this.on(ZZ, fZ, QZ, 1), this
        },
        _emit: function(ZZ, fZ, QZ) {
          for (var aZ = this, sZ = aZ["_on" + ZZ], GZ = sZ.length - 1; GZ >= 0; GZ--) sZ[GZ].id && sZ[GZ].id !== fZ && "load" !== ZZ || (setTimeout(function(ZZ) {
            ZZ.call(this, fZ, QZ)
          }.bind(aZ, sZ[GZ].fn), 0), sZ[GZ].once && aZ.off(ZZ, sZ[GZ].fn, sZ[GZ].id));
          return aZ._loadQueue(ZZ), aZ
        },
        _loadQueue: function(ZZ) {
          var fZ = this;
          if (fZ._queue.length > 0) {
            var QZ = fZ._queue[0];
            QZ.event === ZZ && (fZ._queue.shift(), fZ._loadQueue()), ZZ || QZ.action()
          }
          return fZ
        },
        _ended: function(ZZ) {
          var fZ = this,
            QZ = ZZ._sprite;
          if (!fZ._webAudio && ZZ._node && !ZZ._node.paused && !ZZ._node.ended && ZZ._node.currentTime < ZZ._stop) return setTimeout(fZ._ended.bind(fZ, ZZ), 100), fZ;
          var aZ = !(!ZZ._loop && !fZ._sprite[QZ][2]);
          if (fZ._emit("end", ZZ._id), !fZ._webAudio && aZ && fZ.stop(ZZ._id, !0).play(ZZ._id), fZ._webAudio && aZ) {
            fZ._emit("play", ZZ._id), ZZ._seek = ZZ._start || 0, ZZ._rateSeek = 0, ZZ._playStart = GZ.ctx.currentTime;
            var sZ = 1e3 * (ZZ._stop - ZZ._start) / Math.abs(ZZ._rate);
            fZ._endTimers[ZZ._id] = setTimeout(fZ._ended.bind(fZ, ZZ), sZ)
          }
          return fZ._webAudio && !aZ && (ZZ._paused = !0, ZZ._ended = !0, ZZ._seek = ZZ._start || 0, ZZ._rateSeek = 0, fZ._clearTimer(ZZ._id), fZ._cleanBuffer(ZZ._node), GZ._autoSuspend()), fZ._webAudio || aZ || fZ.stop(ZZ._id, !0), fZ
        },
        _clearTimer: function(ZZ) {
          var fZ = this;
          if (fZ._endTimers[ZZ]) {
            if ("function" !== typeof fZ._endTimers[ZZ]) clearTimeout(fZ._endTimers[ZZ]);
            else {
              var QZ = fZ._soundById(ZZ);
              QZ && QZ._node && QZ._node.removeEventListener("ended", fZ._endTimers[ZZ], !1)
            }
            delete fZ._endTimers[ZZ]
          }
          return fZ
        },
        _soundById: function(ZZ) {
          for (var fZ = this, QZ = 0; QZ < fZ._sounds.length; QZ++)
            if (ZZ === fZ._sounds[QZ]._id) return fZ._sounds[QZ];
          return null
        },
        _inactiveSound: function() {
          var ZZ = this;
          ZZ._drain();
          for (var fZ = 0; fZ < ZZ._sounds.length; fZ++)
            if (ZZ._sounds[fZ]._ended) return ZZ._sounds[fZ].reset();
          return new yZ(ZZ)
        },
        _drain: function() {
          var ZZ = this,
            fZ = ZZ._pool,
            QZ = 0,
            aZ = 0;
          if (!(ZZ._sounds.length < fZ)) {
            for (aZ = 0; aZ < ZZ._sounds.length; aZ++) ZZ._sounds[aZ]._ended && QZ++;
            for (aZ = ZZ._sounds.length - 1; aZ >= 0; aZ--) {
              if (QZ <= fZ) return;
              ZZ._sounds[aZ]._ended && (ZZ._webAudio && ZZ._sounds[aZ]._node && ZZ._sounds[aZ]._node.disconnect(0), ZZ._sounds.splice(aZ, 1), QZ--)
            }
          }
        },
        _getSoundIds: function(ZZ) {
          if ("undefined" === typeof ZZ) {
            for (var fZ = [], QZ = 0; QZ < this._sounds.length; QZ++) fZ.push(this._sounds[QZ]._id);
            return fZ
          }
          return [ZZ]
        },
        _refreshBuffer: function(ZZ) {
          return ZZ._node.bufferSource = GZ.ctx.createBufferSource(), ZZ._node.bufferSource.buffer = rZ[this._src], ZZ._panner ? ZZ._node.bufferSource.connect(ZZ._panner) : ZZ._node.bufferSource.connect(ZZ._node), ZZ._node.bufferSource.loop = ZZ._loop, ZZ._loop && (ZZ._node.bufferSource.loopStart = ZZ._start || 0, ZZ._node.bufferSource.loopEnd = ZZ._stop || 0), ZZ._node.bufferSource.playbackRate.setValueAtTime(ZZ._rate, GZ.ctx.currentTime), this
        },
        _cleanBuffer: function(ZZ) {
          var fZ = GZ._navigator && GZ._navigator.vendor.indexOf("Apple") >= 0;
          if (GZ._scratchBuffer && ZZ.bufferSource && (ZZ.bufferSource.onended = null, ZZ.bufferSource.disconnect(0), fZ)) try {
            ZZ.bufferSource.buffer = GZ._scratchBuffer
          } catch (QZ) {}
          return ZZ.bufferSource = null, this
        },
        _clearSound: function(ZZ) {
          /MSIE |Trident\//.test(GZ._navigator && GZ._navigator.userAgent) || (ZZ.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var yZ = function(ZZ) {
        this._parent = ZZ, this.init()
      };
      yZ.prototype = {
        init: function() {
          var ZZ = this,
            fZ = ZZ._parent;
          return ZZ._muted = fZ._muted, ZZ._loop = fZ._loop, ZZ._volume = fZ._volume, ZZ._rate = fZ._rate, ZZ._seek = 0, ZZ._paused = !0, ZZ._ended = !0, ZZ._sprite = "__default", ZZ._id = ++GZ._counter, fZ._sounds.push(ZZ), ZZ.create(), ZZ
        },
        create: function() {
          var ZZ = this,
            fZ = ZZ._parent,
            QZ = GZ._muted || ZZ._muted || ZZ._parent._muted ? 0 : ZZ._volume;
          return fZ._webAudio ? (ZZ._node = "undefined" === typeof GZ.ctx.createGain ? GZ.ctx.createGainNode() : GZ.ctx.createGain(), ZZ._node.gain.setValueAtTime(QZ, GZ.ctx.currentTime), ZZ._node.paused = !0, ZZ._node.connect(GZ.masterGain)) : GZ.noAudio || (ZZ._node = GZ._obtainHtml5Audio(), ZZ._errorFn = ZZ._errorListener.bind(ZZ), ZZ._node.addEventListener("error", ZZ._errorFn, !1), ZZ._loadFn = ZZ._loadListener.bind(ZZ), ZZ._node.addEventListener(GZ._canPlayEvent, ZZ._loadFn, !1), ZZ._endFn = ZZ._endListener.bind(ZZ), ZZ._node.addEventListener("ended", ZZ._endFn, !1), ZZ._node.src = fZ._src, ZZ._node.preload = !0 === fZ._preload ? "auto" : fZ._preload, ZZ._node.volume = QZ * GZ.volume(), ZZ._node.load()), ZZ
        },
        reset: function() {
          var ZZ = this,
            fZ = ZZ._parent;
          return ZZ._muted = fZ._muted, ZZ._loop = fZ._loop, ZZ._volume = fZ._volume, ZZ._rate = fZ._rate, ZZ._seek = 0, ZZ._rateSeek = 0, ZZ._paused = !0, ZZ._ended = !0, ZZ._sprite = "__default", ZZ._id = ++GZ._counter, ZZ
        },
        _errorListener: function() {
          var ZZ = this;
          ZZ._parent._emit("loaderror", ZZ._id, ZZ._node.error ? ZZ._node.error.code : 0), ZZ._node.removeEventListener("error", ZZ._errorFn, !1)
        },
        _loadListener: function() {
          var ZZ = this,
            fZ = ZZ._parent;
          fZ._duration = Math.ceil(10 * ZZ._node.duration) / 10, 0 === Object.keys(fZ._sprite).length && (fZ._sprite = {
            __default: [0, 1e3 * fZ._duration]
          }), "loaded" !== fZ._state && (fZ._state = "loaded", fZ._emit("load"), fZ._loadQueue()), ZZ._node.removeEventListener(GZ._canPlayEvent, ZZ._loadFn, !1)
        },
        _endListener: function() {
          var ZZ = this,
            fZ = ZZ._parent;
          fZ._duration === 1 / 0 && (fZ._duration = Math.ceil(10 * ZZ._node.duration) / 10, fZ._sprite.__default[1] === 1 / 0 && (fZ._sprite.__default[1] = 1e3 * fZ._duration), fZ._ended(ZZ)), ZZ._node.removeEventListener("ended", ZZ._endFn, !1)
        }
      };
      var rZ = {},
        NZ = function(ZZ) {
          var fZ = ZZ._src;
          if (rZ[fZ]) return ZZ._duration = rZ[fZ].duration, void CZ(ZZ);
          if (/^data:[^;]+;base64,/.test(fZ)) {
            for (var QZ = atob(fZ.split(",")[1]), aZ = new Uint8Array(QZ.length), sZ = 0; sZ < QZ.length; ++sZ) aZ[sZ] = QZ.charCodeAt(sZ);
            IZ(aZ.buffer, ZZ)
          } else {
            var GZ = new XMLHttpRequest;
            GZ.open(ZZ._xhr.method, fZ, !0), GZ.withCredentials = ZZ._xhr.withCredentials, GZ.responseType = "arraybuffer", ZZ._xhr.headers && Object.keys(ZZ._xhr.headers).forEach((function(fZ) {
              GZ.setRequestHeader(fZ, ZZ._xhr.headers[fZ])
            })), GZ.onload = function() {
              var fZ = (GZ.status + "")[0];
              "0" === fZ || "2" === fZ || "3" === fZ ? IZ(GZ.response, ZZ) : ZZ._emit("loaderror", null, "Failed loading audio file with status: " + GZ.status + ".")
            }, GZ.onerror = function() {
              ZZ._webAudio && (ZZ._html5 = !0, ZZ._webAudio = !1, ZZ._sounds = [], delete rZ[fZ], ZZ.load())
            }, gZ(GZ)
          }
        },
        gZ = function(ZZ) {
          try {
            ZZ.send()
          } catch (fZ) {
            ZZ.onerror()
          }
        },
        IZ = function(ZZ, fZ) {
          var QZ = function() {
              fZ._emit("loaderror", null, "Decoding audio data failed.")
            },
            aZ = function(ZZ) {
              ZZ && fZ._sounds.length > 0 ? (rZ[fZ._src] = ZZ, CZ(fZ, ZZ)) : QZ()
            };
          "undefined" !== typeof Promise && 1 === GZ.ctx.decodeAudioData.length ? GZ.ctx.decodeAudioData(ZZ).then(aZ).catch(QZ) : GZ.ctx.decodeAudioData(ZZ, aZ, QZ)
        },
        CZ = function(ZZ, fZ) {
          fZ && !ZZ._duration && (ZZ._duration = fZ.duration), 0 === Object.keys(ZZ._sprite).length && (ZZ._sprite = {
            __default: [0, 1e3 * ZZ._duration]
          }), "loaded" !== ZZ._state && (ZZ._state = "loaded", ZZ._emit("load"), ZZ._loadQueue())
        },
        KZ = function() {
          if (GZ.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? GZ.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? GZ.ctx = new webkitAudioContext : GZ.usingWebAudio = !1
            } catch (sZ) {
              GZ.usingWebAudio = !1
            }
            GZ.ctx || (GZ.usingWebAudio = !1);
            var ZZ = /iP(hone|od|ad)/.test(GZ._navigator && GZ._navigator.platform),
              fZ = GZ._navigator && GZ._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              QZ = fZ ? parseInt(fZ[1], 10) : null;
            if (ZZ && QZ && QZ < 9) {
              var aZ = /safari/.test(GZ._navigator && GZ._navigator.userAgent.toLowerCase());
              GZ._navigator && !aZ && (GZ.usingWebAudio = !1)
            }
            GZ.usingWebAudio && (GZ.masterGain = "undefined" === typeof GZ.ctx.createGain ? GZ.ctx.createGainNode() : GZ.ctx.createGain(), GZ.masterGain.gain.setValueAtTime(GZ._muted ? 0 : GZ._volume, GZ.ctx.currentTime), GZ.masterGain.connect(GZ.ctx.destination)), GZ._setup()
          }
        };
      void 0 === (aZ = function() {
        return {
          Howler: GZ,
          Howl: pZ
        }
      }.apply(fZ, [])) || (ZZ.exports = aZ), fZ.Howler = GZ, fZ.Howl = pZ, "undefined" !== typeof QZ.g ? (QZ.g.HowlerGlobal = sZ, QZ.g.Howler = GZ, QZ.g.Howl = pZ, QZ.g.Sound = yZ) : "undefined" !== typeof window && (window.HowlerGlobal = sZ, window.Howler = GZ, window.Howl = pZ, window.Sound = yZ)
    }(),
    function() {
      var ZZ;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ZZ) {
        var fZ = this;
        if (!fZ.ctx || !fZ.ctx.listener) return fZ;
        for (var QZ = fZ._howls.length - 1; QZ >= 0; QZ--) fZ._howls[QZ].stereo(ZZ);
        return fZ
      }, HowlerGlobal.prototype.pos = function(ZZ, fZ, QZ) {
        var aZ = this;
        return aZ.ctx && aZ.ctx.listener ? (fZ = "number" !== typeof fZ ? aZ._pos[1] : fZ, QZ = "number" !== typeof QZ ? aZ._pos[2] : QZ, "number" !== typeof ZZ ? aZ._pos : (aZ._pos = [ZZ, fZ, QZ], "undefined" !== typeof aZ.ctx.listener.positionX ? (aZ.ctx.listener.positionX.setTargetAtTime(aZ._pos[0], Howler.ctx.currentTime, .1), aZ.ctx.listener.positionY.setTargetAtTime(aZ._pos[1], Howler.ctx.currentTime, .1), aZ.ctx.listener.positionZ.setTargetAtTime(aZ._pos[2], Howler.ctx.currentTime, .1)) : aZ.ctx.listener.setPosition(aZ._pos[0], aZ._pos[1], aZ._pos[2]), aZ)) : aZ
      }, HowlerGlobal.prototype.orientation = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
        var pZ = this;
        if (!pZ.ctx || !pZ.ctx.listener) return pZ;
        var yZ = pZ._orientation;
        return fZ = "number" !== typeof fZ ? yZ[1] : fZ, QZ = "number" !== typeof QZ ? yZ[2] : QZ, aZ = "number" !== typeof aZ ? yZ[3] : aZ, sZ = "number" !== typeof sZ ? yZ[4] : sZ, GZ = "number" !== typeof GZ ? yZ[5] : GZ, "number" !== typeof ZZ ? yZ : (pZ._orientation = [ZZ, fZ, QZ, aZ, sZ, GZ], "undefined" !== typeof pZ.ctx.listener.forwardX ? (pZ.ctx.listener.forwardX.setTargetAtTime(ZZ, Howler.ctx.currentTime, .1), pZ.ctx.listener.forwardY.setTargetAtTime(fZ, Howler.ctx.currentTime, .1), pZ.ctx.listener.forwardZ.setTargetAtTime(QZ, Howler.ctx.currentTime, .1), pZ.ctx.listener.upX.setTargetAtTime(aZ, Howler.ctx.currentTime, .1), pZ.ctx.listener.upY.setTargetAtTime(sZ, Howler.ctx.currentTime, .1), pZ.ctx.listener.upZ.setTargetAtTime(GZ, Howler.ctx.currentTime, .1)) : pZ.ctx.listener.setOrientation(ZZ, fZ, QZ, aZ, sZ, GZ), pZ)
      }, Howl.prototype.init = (ZZ = Howl.prototype.init, function(fZ) {
        var QZ = this;
        return QZ._orientation = fZ.orientation || [1, 0, 0], QZ._stereo = fZ.stereo || null, QZ._pos = fZ.pos || null, QZ._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof fZ.coneInnerAngle ? fZ.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof fZ.coneOuterAngle ? fZ.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof fZ.coneOuterGain ? fZ.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof fZ.distanceModel ? fZ.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof fZ.maxDistance ? fZ.maxDistance : 1e4,
          panningModel: "undefined" !== typeof fZ.panningModel ? fZ.panningModel : "HRTF",
          refDistance: "undefined" !== typeof fZ.refDistance ? fZ.refDistance : 1,
          rolloffFactor: "undefined" !== typeof fZ.rolloffFactor ? fZ.rolloffFactor : 1
        }, QZ._onstereo = fZ.onstereo ? [{
          fn: fZ.onstereo
        }] : [], QZ._onpos = fZ.onpos ? [{
          fn: fZ.onpos
        }] : [], QZ._onorientation = fZ.onorientation ? [{
          fn: fZ.onorientation
        }] : [], ZZ.call(this, fZ)
      }), Howl.prototype.stereo = function(ZZ, QZ) {
        var aZ = this;
        if (!aZ._webAudio) return aZ;
        if ("loaded" !== aZ._state) return aZ._queue.push({
          event: "stereo",
          action: function() {
            aZ.stereo(ZZ, QZ)
          }
        }), aZ;
        var sZ = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof QZ) {
          if ("number" !== typeof ZZ) return aZ._stereo;
          aZ._stereo = ZZ, aZ._pos = [ZZ, 0, 0]
        }
        for (var GZ = aZ._getSoundIds(QZ), pZ = 0; pZ < GZ.length; pZ++) {
          var yZ = aZ._soundById(GZ[pZ]);
          if (yZ) {
            if ("number" !== typeof ZZ) return yZ._stereo;
            yZ._stereo = ZZ, yZ._pos = [ZZ, 0, 0], yZ._node && (yZ._pannerAttr.panningModel = "equalpower", yZ._panner && yZ._panner.pan || fZ(yZ, sZ), "spatial" === sZ ? "undefined" !== typeof yZ._panner.positionX ? (yZ._panner.positionX.setValueAtTime(ZZ, Howler.ctx.currentTime), yZ._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), yZ._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : yZ._panner.setPosition(ZZ, 0, 0) : yZ._panner.pan.setValueAtTime(ZZ, Howler.ctx.currentTime)), aZ._emit("stereo", yZ._id)
          }
        }
        return aZ
      }, Howl.prototype.pos = function(ZZ, QZ, aZ, sZ) {
        var GZ = this;
        if (!GZ._webAudio) return GZ;
        if ("loaded" !== GZ._state) return GZ._queue.push({
          event: "pos",
          action: function() {
            GZ.pos(ZZ, QZ, aZ, sZ)
          }
        }), GZ;
        if (QZ = "number" !== typeof QZ ? 0 : QZ, aZ = "number" !== typeof aZ ? -.5 : aZ, "undefined" === typeof sZ) {
          if ("number" !== typeof ZZ) return GZ._pos;
          GZ._pos = [ZZ, QZ, aZ]
        }
        for (var pZ = GZ._getSoundIds(sZ), yZ = 0; yZ < pZ.length; yZ++) {
          var rZ = GZ._soundById(pZ[yZ]);
          if (rZ) {
            if ("number" !== typeof ZZ) return rZ._pos;
            rZ._pos = [ZZ, QZ, aZ], rZ._node && (rZ._panner && !rZ._panner.pan || fZ(rZ, "spatial"), "undefined" !== typeof rZ._panner.positionX ? (rZ._panner.positionX.setValueAtTime(ZZ, Howler.ctx.currentTime), rZ._panner.positionY.setValueAtTime(QZ, Howler.ctx.currentTime), rZ._panner.positionZ.setValueAtTime(aZ, Howler.ctx.currentTime)) : rZ._panner.setPosition(ZZ, QZ, aZ)), GZ._emit("pos", rZ._id)
          }
        }
        return GZ
      }, Howl.prototype.orientation = function(ZZ, QZ, aZ, sZ) {
        var GZ = this;
        if (!GZ._webAudio) return GZ;
        if ("loaded" !== GZ._state) return GZ._queue.push({
          event: "orientation",
          action: function() {
            GZ.orientation(ZZ, QZ, aZ, sZ)
          }
        }), GZ;
        if (QZ = "number" !== typeof QZ ? GZ._orientation[1] : QZ, aZ = "number" !== typeof aZ ? GZ._orientation[2] : aZ, "undefined" === typeof sZ) {
          if ("number" !== typeof ZZ) return GZ._orientation;
          GZ._orientation = [ZZ, QZ, aZ]
        }
        for (var pZ = GZ._getSoundIds(sZ), yZ = 0; yZ < pZ.length; yZ++) {
          var rZ = GZ._soundById(pZ[yZ]);
          if (rZ) {
            if ("number" !== typeof ZZ) return rZ._orientation;
            rZ._orientation = [ZZ, QZ, aZ], rZ._node && (rZ._panner || (rZ._pos || (rZ._pos = GZ._pos || [0, 0, -.5]), fZ(rZ, "spatial")), "undefined" !== typeof rZ._panner.orientationX ? (rZ._panner.orientationX.setValueAtTime(ZZ, Howler.ctx.currentTime), rZ._panner.orientationY.setValueAtTime(QZ, Howler.ctx.currentTime), rZ._panner.orientationZ.setValueAtTime(aZ, Howler.ctx.currentTime)) : rZ._panner.setOrientation(ZZ, QZ, aZ)), GZ._emit("orientation", rZ._id)
          }
        }
        return GZ
      }, Howl.prototype.pannerAttr = function() {
        var ZZ, QZ, aZ, sZ = this,
          GZ = arguments;
        if (!sZ._webAudio) return sZ;
        if (0 === GZ.length) return sZ._pannerAttr;
        if (1 === GZ.length) {
          if ("object" !== typeof GZ[0]) return (aZ = sZ._soundById(parseInt(GZ[0], 10))) ? aZ._pannerAttr : sZ._pannerAttr;
          ZZ = GZ[0], "undefined" === typeof QZ && (ZZ.pannerAttr || (ZZ.pannerAttr = {
            coneInnerAngle: ZZ.coneInnerAngle,
            coneOuterAngle: ZZ.coneOuterAngle,
            coneOuterGain: ZZ.coneOuterGain,
            distanceModel: ZZ.distanceModel,
            maxDistance: ZZ.maxDistance,
            refDistance: ZZ.refDistance,
            rolloffFactor: ZZ.rolloffFactor,
            panningModel: ZZ.panningModel
          }), sZ._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ZZ.pannerAttr.coneInnerAngle ? ZZ.pannerAttr.coneInnerAngle : sZ._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ZZ.pannerAttr.coneOuterAngle ? ZZ.pannerAttr.coneOuterAngle : sZ._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ZZ.pannerAttr.coneOuterGain ? ZZ.pannerAttr.coneOuterGain : sZ._coneOuterGain,
            distanceModel: "undefined" !== typeof ZZ.pannerAttr.distanceModel ? ZZ.pannerAttr.distanceModel : sZ._distanceModel,
            maxDistance: "undefined" !== typeof ZZ.pannerAttr.maxDistance ? ZZ.pannerAttr.maxDistance : sZ._maxDistance,
            refDistance: "undefined" !== typeof ZZ.pannerAttr.refDistance ? ZZ.pannerAttr.refDistance : sZ._refDistance,
            rolloffFactor: "undefined" !== typeof ZZ.pannerAttr.rolloffFactor ? ZZ.pannerAttr.rolloffFactor : sZ._rolloffFactor,
            panningModel: "undefined" !== typeof ZZ.pannerAttr.panningModel ? ZZ.pannerAttr.panningModel : sZ._panningModel
          })
        } else 2 === GZ.length && (ZZ = GZ[0], QZ = parseInt(GZ[1], 10));
        for (var pZ = sZ._getSoundIds(QZ), yZ = 0; yZ < pZ.length; yZ++)
          if (aZ = sZ._soundById(pZ[yZ])) {
            var rZ = aZ._pannerAttr;
            rZ = {
              coneInnerAngle: "undefined" !== typeof ZZ.coneInnerAngle ? ZZ.coneInnerAngle : rZ.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ZZ.coneOuterAngle ? ZZ.coneOuterAngle : rZ.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ZZ.coneOuterGain ? ZZ.coneOuterGain : rZ.coneOuterGain,
              distanceModel: "undefined" !== typeof ZZ.distanceModel ? ZZ.distanceModel : rZ.distanceModel,
              maxDistance: "undefined" !== typeof ZZ.maxDistance ? ZZ.maxDistance : rZ.maxDistance,
              refDistance: "undefined" !== typeof ZZ.refDistance ? ZZ.refDistance : rZ.refDistance,
              rolloffFactor: "undefined" !== typeof ZZ.rolloffFactor ? ZZ.rolloffFactor : rZ.rolloffFactor,
              panningModel: "undefined" !== typeof ZZ.panningModel ? ZZ.panningModel : rZ.panningModel
            };
            var NZ = aZ._panner;
            NZ ? (NZ.coneInnerAngle = rZ.coneInnerAngle, NZ.coneOuterAngle = rZ.coneOuterAngle, NZ.coneOuterGain = rZ.coneOuterGain, NZ.distanceModel = rZ.distanceModel, NZ.maxDistance = rZ.maxDistance, NZ.refDistance = rZ.refDistance, NZ.rolloffFactor = rZ.rolloffFactor, NZ.panningModel = rZ.panningModel) : (aZ._pos || (aZ._pos = sZ._pos || [0, 0, -.5]), fZ(aZ, "spatial"))
          } return sZ
      }, Sound.prototype.init = function(ZZ) {
        return function() {
          var fZ = this,
            QZ = fZ._parent;
          fZ._orientation = QZ._orientation, fZ._stereo = QZ._stereo, fZ._pos = QZ._pos, fZ._pannerAttr = QZ._pannerAttr, ZZ.call(this), fZ._stereo ? QZ.stereo(fZ._stereo) : fZ._pos && QZ.pos(fZ._pos[0], fZ._pos[1], fZ._pos[2], fZ._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ZZ) {
        return function() {
          var fZ = this,
            QZ = fZ._parent;
          return fZ._orientation = QZ._orientation, fZ._stereo = QZ._stereo, fZ._pos = QZ._pos, fZ._pannerAttr = QZ._pannerAttr, fZ._stereo ? QZ.stereo(fZ._stereo) : fZ._pos ? QZ.pos(fZ._pos[0], fZ._pos[1], fZ._pos[2], fZ._id) : fZ._panner && (fZ._panner.disconnect(0), fZ._panner = void 0, QZ._refreshBuffer(fZ)), ZZ.call(this)
        }
      }(Sound.prototype.reset);
      var fZ = function(ZZ, fZ) {
        "spatial" === (fZ = fZ || "spatial") ? (ZZ._panner = Howler.ctx.createPanner(), ZZ._panner.coneInnerAngle = ZZ._pannerAttr.coneInnerAngle, ZZ._panner.coneOuterAngle = ZZ._pannerAttr.coneOuterAngle, ZZ._panner.coneOuterGain = ZZ._pannerAttr.coneOuterGain, ZZ._panner.distanceModel = ZZ._pannerAttr.distanceModel, ZZ._panner.maxDistance = ZZ._pannerAttr.maxDistance, ZZ._panner.refDistance = ZZ._pannerAttr.refDistance, ZZ._panner.rolloffFactor = ZZ._pannerAttr.rolloffFactor, ZZ._panner.panningModel = ZZ._pannerAttr.panningModel, "undefined" !== typeof ZZ._panner.positionX ? (ZZ._panner.positionX.setValueAtTime(ZZ._pos[0], Howler.ctx.currentTime), ZZ._panner.positionY.setValueAtTime(ZZ._pos[1], Howler.ctx.currentTime), ZZ._panner.positionZ.setValueAtTime(ZZ._pos[2], Howler.ctx.currentTime)) : ZZ._panner.setPosition(ZZ._pos[0], ZZ._pos[1], ZZ._pos[2]), "undefined" !== typeof ZZ._panner.orientationX ? (ZZ._panner.orientationX.setValueAtTime(ZZ._orientation[0], Howler.ctx.currentTime), ZZ._panner.orientationY.setValueAtTime(ZZ._orientation[1], Howler.ctx.currentTime), ZZ._panner.orientationZ.setValueAtTime(ZZ._orientation[2], Howler.ctx.currentTime)) : ZZ._panner.setOrientation(ZZ._orientation[0], ZZ._orientation[1], ZZ._orientation[2])) : (ZZ._panner = Howler.ctx.createStereoPanner(), ZZ._panner.pan.setValueAtTime(ZZ._stereo, Howler.ctx.currentTime)), ZZ._panner.connect(ZZ._node), ZZ._paused || ZZ._parent.pause(ZZ._id, !0).play(ZZ._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);