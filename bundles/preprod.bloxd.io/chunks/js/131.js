/*! For license information please see 6mv4m.131.31cbf9ba.chunk.js.LICENSE.txt */
export const id = 131;
export const ids = [131];
export const modules = {
  7919: (EE, mE, XE) => {
    var uE;
    ! function() {
      var OE = function() {
        this.init()
      };
      OE.prototype = {
        init: function() {
          var EE = this || pE;
          return EE._counter = 1e3, EE._html5AudioPool = [], EE.html5PoolSize = 10, EE._codecs = {}, EE._howls = [], EE._muted = !1, EE._volume = 1, EE._canPlayEvent = "canplaythrough", EE._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, EE.masterGain = null, EE.noAudio = !1, EE.usingWebAudio = !0, EE.autoSuspend = !0, EE.ctx = null, EE.autoUnlock = !0, EE._setup(), EE
        },
        volume: function(EE) {
          var mE = this || pE;
          if (EE = parseFloat(EE), mE.ctx || LE(), "undefined" !== typeof EE && EE >= 0 && EE <= 1) {
            if (mE._volume = EE, mE._muted) return mE;
            mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE, pE.ctx.currentTime);
            for (var XE = 0; XE < mE._howls.length; XE++)
              if (!mE._howls[XE]._webAudio)
                for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
                  var lE = mE._howls[XE]._soundById(uE[OE]);
                  lE && lE._node && (lE._node.volume = lE._volume * EE)
                }
            return mE
          }
          return mE._volume
        },
        mute: function(EE) {
          var mE = this || pE;
          mE.ctx || LE(), mE._muted = EE, mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE ? 0 : mE._volume, pE.ctx.currentTime);
          for (var XE = 0; XE < mE._howls.length; XE++)
            if (!mE._howls[XE]._webAudio)
              for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
                var lE = mE._howls[XE]._soundById(uE[OE]);
                lE && lE._node && (lE._node.muted = !!EE || lE._muted)
              }
          return mE
        },
        stop: function() {
          for (var EE = this || pE, mE = 0; mE < EE._howls.length; mE++) EE._howls[mE].stop();
          return EE
        },
        unload: function() {
          for (var EE = this || pE, mE = EE._howls.length - 1; mE >= 0; mE--) EE._howls[mE].unload();
          return EE.usingWebAudio && EE.ctx && "undefined" !== typeof EE.ctx.close && (EE.ctx.close(), EE.ctx = null, LE()), EE
        },
        codecs: function(EE) {
          return (this || pE)._codecs[EE.replace(/^x-/, "")]
        },
        _setup: function() {
          var EE = this || pE;
          if (EE.state = EE.ctx && EE.ctx.state || "suspended", EE._autoSuspend(), !EE.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (EE._canPlayEvent = "canplay")
            } catch (mE) {
              EE.noAudio = !0
            } else EE.noAudio = !0;
          try {
            (new Audio).muted && (EE.noAudio = !0)
          } catch (mE) {}
          return EE.noAudio || EE._setupCodecs(), EE
        },
        _setupCodecs: function() {
          var EE = this || pE,
            mE = null;
          try {
            mE = "undefined" !== typeof Audio ? new Audio : null
          } catch (CE) {
            return EE
          }
          if (!mE || "function" !== typeof mE.canPlayType) return EE;
          var XE = mE.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            uE = EE._navigator ? EE._navigator.userAgent : "",
            OE = uE.match(/OPR\/([0-6].)/g),
            lE = OE && parseInt(OE[0].split("/")[1], 10) < 33,
            UE = -1 !== uE.indexOf("Safari") && -1 === uE.indexOf("Chrome"),
            DE = uE.match(/Version\/(.*?) /),
            qE = UE && DE && parseInt(DE[1], 10) < 15;
          return EE._codecs = {
            mp3: !(lE || !XE && !mE.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!XE,
            opus: !!mE.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!mE.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!mE.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(mE.canPlayType('audio/wav; codecs="1"') || mE.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!mE.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!mE.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(mE.canPlayType("audio/x-m4a;") || mE.canPlayType("audio/m4a;") || mE.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(mE.canPlayType("audio/x-m4b;") || mE.canPlayType("audio/m4b;") || mE.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(mE.canPlayType("audio/x-mp4;") || mE.canPlayType("audio/mp4;") || mE.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(qE || !mE.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(qE || !mE.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!mE.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(mE.canPlayType("audio/x-flac;") || mE.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, EE
        },
        _unlockAudio: function() {
          var EE = this || pE;
          if (!EE._audioUnlocked && EE.ctx) {
            EE._audioUnlocked = !1, EE.autoUnlock = !1, EE._mobileUnloaded || 44100 === EE.ctx.sampleRate || (EE._mobileUnloaded = !0, EE.unload()), EE._scratchBuffer = EE.ctx.createBuffer(1, 1, 22050);
            var mE = function(XE) {
              for (; EE._html5AudioPool.length < EE.html5PoolSize;) try {
                var uE = new Audio;
                uE._unlocked = !0, EE._releaseHtml5Audio(uE)
              } catch (XE) {
                EE.noAudio = !0;
                break
              }
              for (var OE = 0; OE < EE._howls.length; OE++)
                if (!EE._howls[OE]._webAudio)
                  for (var pE = EE._howls[OE]._getSoundIds(), lE = 0; lE < pE.length; lE++) {
                    var UE = EE._howls[OE]._soundById(pE[lE]);
                    UE && UE._node && !UE._node._unlocked && (UE._node._unlocked = !0, UE._node.load())
                  }
              EE._autoResume();
              var DE = EE.ctx.createBufferSource();
              DE.buffer = EE._scratchBuffer, DE.connect(EE.ctx.destination), "undefined" === typeof DE.start ? DE.noteOn(0) : DE.start(0), "function" === typeof EE.ctx.resume && EE.ctx.resume(), DE.onended = function() {
                DE.disconnect(0), EE._audioUnlocked = !0, document.removeEventListener("touchstart", mE, !0), document.removeEventListener("touchend", mE, !0), document.removeEventListener("click", mE, !0), document.removeEventListener("keydown", mE, !0);
                for (var XE = 0; XE < EE._howls.length; XE++) EE._howls[XE]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", mE, !0), document.addEventListener("touchend", mE, !0), document.addEventListener("click", mE, !0), document.addEventListener("keydown", mE, !0), EE
          }
        },
        _obtainHtml5Audio: function() {
          var EE = this || pE;
          if (EE._html5AudioPool.length) return EE._html5AudioPool.pop();
          var mE = (new Audio).play();
          return mE && "undefined" !== typeof Promise && (mE instanceof Promise || "function" === typeof mE.then) && mE.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(EE) {
          var mE = this || pE;
          return EE._unlocked && mE._html5AudioPool.push(EE), mE
        },
        _autoSuspend: function() {
          var EE = this;
          if (EE.autoSuspend && EE.ctx && "undefined" !== typeof EE.ctx.suspend && pE.usingWebAudio) {
            for (var mE = 0; mE < EE._howls.length; mE++)
              if (EE._howls[mE]._webAudio)
                for (var XE = 0; XE < EE._howls[mE]._sounds.length; XE++)
                  if (!EE._howls[mE]._sounds[XE].fI) return EE;
            return EE._suspendTimer && clearTimeout(EE._suspendTimer), EE._suspendTimer = setTimeout((function() {
              if (EE.autoSuspend) {
                EE._suspendTimer = null, EE.state = "suspending";
                var mE = function() {
                  EE.state = "suspended", EE._resumeAfterSuspend && (delete EE._resumeAfterSuspend, EE._autoResume())
                };
                EE.ctx.suspend().then(mE, mE)
              }
            }), 3e4), EE
          }
        },
        _autoResume: function() {
          var EE = this;
          if (EE.ctx && "undefined" !== typeof EE.ctx.resume && pE.usingWebAudio) return "running" === EE.state && "interrupted" !== EE.ctx.state && EE._suspendTimer ? (clearTimeout(EE._suspendTimer), EE._suspendTimer = null) : "suspended" === EE.state || "running" === EE.state && "interrupted" === EE.ctx.state ? (EE.ctx.resume().then((function() {
            EE.state = "running";
            for (var mE = 0; mE < EE._howls.length; mE++) EE._howls[mE]._emit("resume")
          })), EE._suspendTimer && (clearTimeout(EE._suspendTimer), EE._suspendTimer = null)) : "suspending" === EE.state && (EE._resumeAfterSuspend = !0), EE
        }
      };
      var pE = new OE,
        lE = function(EE) {
          EE.src && 0 !== EE.src.length ? this.init(EE) : console.error("An array of source files must be passed with any new Howl.")
        };
      lE.prototype = {
        init: function(EE) {
          var mE = this;
          return pE.ctx || LE(), mE._autoplay = EE.autoplay || !1, mE._format = "string" !== typeof EE.format ? EE.format : [EE.format], mE._html5 = EE.html5 || !1, mE._muted = EE.mute || !1, mE._loop = EE.loop || !1, mE._pool = EE.pool || 5, mE._preload = "boolean" !== typeof EE.preload && "metadata" !== EE.preload || EE.preload, mE._rate = EE.rate || 1, mE._sprite = EE.sprite || {}, mE._src = "string" !== typeof EE.src ? EE.src : [EE.src], mE._volume = void 0 !== EE.volume ? EE.volume : 1, mE._xhr = {
            method: EE.xhr && EE.xhr.method ? EE.xhr.method : "GET",
            headers: EE.xhr && EE.xhr.headers ? EE.xhr.headers : null,
            withCredentials: !(!EE.xhr || !EE.xhr.withCredentials) && EE.xhr.withCredentials
          }, mE._duration = 0, mE._state = "unloaded", mE._sounds = [], mE._endTimers = {}, mE._queue = [], mE._playLock = !1, mE._onend = EE.onend ? [{
            eI: EE.onend
          }] : [], mE._onfade = EE.onfade ? [{
            eI: EE.onfade
          }] : [], mE._onload = EE.onload ? [{
            eI: EE.onload
          }] : [], mE._onloaderror = EE.onloaderror ? [{
            eI: EE.onloaderror
          }] : [], mE._onplayerror = EE.onplayerror ? [{
            eI: EE.onplayerror
          }] : [], mE._onpause = EE.onpause ? [{
            eI: EE.onpause
          }] : [], mE._onplay = EE.onplay ? [{
            eI: EE.onplay
          }] : [], mE._onstop = EE.onstop ? [{
            eI: EE.onstop
          }] : [], mE._onmute = EE.onmute ? [{
            eI: EE.onmute
          }] : [], mE._onvolume = EE.onvolume ? [{
            eI: EE.onvolume
          }] : [], mE._onrate = EE.onrate ? [{
            eI: EE.onrate
          }] : [], mE._onseek = EE.onseek ? [{
            eI: EE.onseek
          }] : [], mE._onunlock = EE.onunlock ? [{
            eI: EE.onunlock
          }] : [], mE._onresume = [], mE._webAudio = pE.usingWebAudio && !mE._html5, "undefined" !== typeof pE.ctx && pE.ctx && pE.autoUnlock && pE._unlockAudio(), pE._howls.push(mE), mE._autoplay && mE._queue.push({
            event: "play",
            action: function() {
              mE.play()
            }
          }), mE._preload && "none" !== mE._preload && mE.load(), mE
        },
        load: function() {
          var EE = this,
            mE = null;
          if (pE.noAudio) EE._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof EE._src && (EE._src = [EE._src]);
            for (var XE = 0; XE < EE._src.length; XE++) {
              var uE, OE;
              if (EE._format && EE._format[XE]) uE = EE._format[XE];
              else {
                if ("string" !== typeof(OE = EE._src[XE])) {
                  EE._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(uE = /^data:audio\/([^;,]+);/i.exec(OE)) || (uE = /\.([^.]+)$/.exec(OE.split("?", 1)[0])), uE && (uE = uE[1].toLowerCase())
              }
              if (uE || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), uE && pE.codecs(uE)) {
                mE = EE._src[XE];
                break
              }
            }
            if (mE) return EE._src = mE, EE._state = "loading", "https:" === window.location.protocol && "http:" === mE.slice(0, 5) && (EE._html5 = !0, EE._webAudio = !1), new UE(EE), EE._webAudio && qE(EE), EE;
            EE._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(EE, mE) {
          var XE = this,
            uE = null;
          if ("number" === typeof EE) uE = EE, EE = null;
          else {
            if ("string" === typeof EE && "loaded" === XE._state && !XE._sprite[EE]) return null;
            if ("undefined" === typeof EE && (EE = "__default", !XE._playLock)) {
              for (var OE = 0, lE = 0; lE < XE._sounds.length; lE++) XE._sounds[lE].fI && !XE._sounds[lE]._ended && (OE++, uE = XE._sounds[lE]._id);
              1 === OE ? EE = null : uE = null
            }
          }
          var UE = uE ? XE._soundById(uE) : XE._inactiveSound();
          if (!UE) return null;
          if (uE && !EE && (EE = UE._sprite || "__default"), "loaded" !== XE._state) {
            UE._sprite = EE, UE._ended = !1;
            var DE = UE._id;
            return XE._queue.push({
              event: "play",
              action: function() {
                XE.play(DE)
              }
            }), DE
          }
          if (uE && !UE.fI) return mE || XE._loadQueue("play"), UE._id;
          XE._webAudio && pE._autoResume();
          var qE = Math.max(0, UE._seek > 0 ? UE._seek : XE._sprite[EE][0] / 1e3),
            CE = Math.max(0, (XE._sprite[EE][0] + XE._sprite[EE][1]) / 1e3 - qE),
            IE = 1e3 * CE / Math.abs(UE._rate),
            cE = XE._sprite[EE][0] / 1e3,
            LE = (XE._sprite[EE][0] + XE._sprite[EE][1]) / 1e3;
          UE._sprite = EE, UE._ended = !1;
          var ME = function() {
            UE.fI = !1, UE._seek = qE, UE._start = cE, UE._stop = LE, UE._loop = !(!UE._loop && !XE._sprite[EE][2])
          };
          if (!(qE >= LE)) {
            var eE = UE._node;
            if (XE._webAudio) {
              var AE = function() {
                XE._playLock = !1, ME(), XE._refreshBuffer(UE);
                var EE = UE._muted || XE._muted ? 0 : UE._volume;
                eE.gain.setValueAtTime(EE, pE.ctx.currentTime), UE._playStart = pE.ctx.currentTime, "undefined" === typeof eE.bufferSource.start ? UE._loop ? eE.bufferSource.noteGrainOn(0, qE, 86400) : eE.bufferSource.noteGrainOn(0, qE, CE) : UE._loop ? eE.bufferSource.start(0, qE, 86400) : eE.bufferSource.start(0, qE, CE), IE !== 1 / 0 && (XE._endTimers[UE._id] = setTimeout(XE._ended.bind(XE, UE), IE)), mE || setTimeout((function() {
                  XE._emit("play", UE._id), XE._loadQueue()
                }), 0)
              };
              "running" === pE.state && "interrupted" !== pE.ctx.state ? AE() : (XE._playLock = !0, XE.once("resume", AE), XE._clearTimer(UE._id))
            } else {
              var PE = function() {
                eE.currentTime = qE, eE.muted = UE._muted || XE._muted || pE._muted || eE.muted, eE.volume = UE._volume * pE.volume(), eE.playbackRate = UE._rate;
                try {
                  var uE = eE.play();
                  if (uE && "undefined" !== typeof Promise && (uE instanceof Promise || "function" === typeof uE.then) ? (XE._playLock = !0, ME(), uE.then((function() {
                      XE._playLock = !1, eE._unlocked = !0, mE ? XE._loadQueue() : XE._emit("play", UE._id)
                    })).catch((function() {
                      XE._playLock = !1, XE._emit("playerror", UE._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), UE._ended = !0, UE.fI = !0
                    }))) : mE || (XE._playLock = !1, ME(), XE._emit("play", UE._id)), eE.playbackRate = UE._rate, eE.paused) return void XE._emit("playerror", UE._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== EE || UE._loop ? XE._endTimers[UE._id] = setTimeout(XE._ended.bind(XE, UE), IE) : (XE._endTimers[UE._id] = function() {
                    XE._ended(UE), eE.removeEventListener("ended", XE._endTimers[UE._id], !1)
                  }, eE.addEventListener("ended", XE._endTimers[UE._id], !1))
                } catch (OE) {
                  XE._emit("playerror", UE._id, OE)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === eE.src && (eE.src = XE._src, eE.load());
              var oE = window && window.ejecta || !eE.readyState && pE._navigator.isCocoonJS;
              if (eE.readyState >= 3 || oE) PE();
              else {
                XE._playLock = !0, XE._state = "loading";
                var JE = function() {
                  XE._state = "loaded", PE(), eE.removeEventListener(pE._canPlayEvent, JE, !1)
                };
                eE.addEventListener(pE._canPlayEvent, JE, !1), XE._clearTimer(UE._id)
              }
            }
            return UE._id
          }
          XE._ended(UE)
        },
        pause: function(EE) {
          var mE = this;
          if ("loaded" !== mE._state || mE._playLock) return mE._queue.push({
            event: "pause",
            action: function() {
              mE.pause(EE)
            }
          }), mE;
          for (var XE = mE._getSoundIds(EE), uE = 0; uE < XE.length; uE++) {
            mE._clearTimer(XE[uE]);
            var OE = mE._soundById(XE[uE]);
            if (OE && !OE.fI && (OE._seek = mE.seek(XE[uE]), OE._rateSeek = 0, OE.fI = !0, mE._stopFade(XE[uE]), OE._node))
              if (mE._webAudio) {
                if (!OE._node.bufferSource) continue;
                "undefined" === typeof OE._node.bufferSource.stop ? OE._node.bufferSource.noteOff(0) : OE._node.bufferSource.stop(0), mE._cleanBuffer(OE._node)
              } else isNaN(OE._node.duration) && OE._node.duration !== 1 / 0 || OE._node.pause();
            arguments[1] || mE._emit("pause", OE ? OE._id : null)
          }
          return mE
        },
        stop: function(EE, mE) {
          var XE = this;
          if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
            event: "stop",
            action: function() {
              XE.stop(EE)
            }
          }), XE;
          for (var uE = XE._getSoundIds(EE), OE = 0; OE < uE.length; OE++) {
            XE._clearTimer(uE[OE]);
            var pE = XE._soundById(uE[OE]);
            pE && (pE._seek = pE._start || 0, pE._rateSeek = 0, pE.fI = !0, pE._ended = !0, XE._stopFade(uE[OE]), pE._node && (XE._webAudio ? pE._node.bufferSource && ("undefined" === typeof pE._node.bufferSource.stop ? pE._node.bufferSource.noteOff(0) : pE._node.bufferSource.stop(0), XE._cleanBuffer(pE._node)) : isNaN(pE._node.duration) && pE._node.duration !== 1 / 0 || (pE._node.currentTime = pE._start || 0, pE._node.pause(), pE._node.duration === 1 / 0 && XE._clearSound(pE._node))), mE || XE._emit("stop", pE._id))
          }
          return XE
        },
        mute: function(EE, mE) {
          var XE = this;
          if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
            event: "mute",
            action: function() {
              XE.mute(EE, mE)
            }
          }), XE;
          if ("undefined" === typeof mE) {
            if ("boolean" !== typeof EE) return XE._muted;
            XE._muted = EE
          }
          for (var uE = XE._getSoundIds(mE), OE = 0; OE < uE.length; OE++) {
            var lE = XE._soundById(uE[OE]);
            lE && (lE._muted = EE, lE._interval && XE._stopFade(lE._id), XE._webAudio && lE._node ? lE._node.gain.setValueAtTime(EE ? 0 : lE._volume, pE.ctx.currentTime) : lE._node && (lE._node.muted = !!pE._muted || EE), XE._emit("mute", lE._id))
          }
          return XE
        },
        volume: function() {
          var EE, mE, XE, uE = this,
            OE = arguments;
          if (0 === OE.length) return uE._volume;
          if (1 === OE.length || 2 === OE.length && "undefined" === typeof OE[1] ? uE._getSoundIds().indexOf(OE[0]) >= 0 ? mE = parseInt(OE[0], 10) : EE = parseFloat(OE[0]) : OE.length >= 2 && (EE = parseFloat(OE[0]), mE = parseInt(OE[1], 10)), !("undefined" !== typeof EE && EE >= 0 && EE <= 1)) return (XE = mE ? uE._soundById(mE) : uE._sounds[0]) ? XE._volume : 0;
          if ("loaded" !== uE._state || uE._playLock) return uE._queue.push({
            event: "volume",
            action: function() {
              uE.volume.apply(uE, OE)
            }
          }), uE;
          "undefined" === typeof mE && (uE._volume = EE), mE = uE._getSoundIds(mE);
          for (var lE = 0; lE < mE.length; lE++)(XE = uE._soundById(mE[lE])) && (XE._volume = EE, OE[2] || uE._stopFade(mE[lE]), uE._webAudio && XE._node && !XE._muted ? XE._node.gain.setValueAtTime(EE, pE.ctx.currentTime) : XE._node && !XE._muted && (XE._node.volume = EE * pE.volume()), uE._emit("volume", XE._id));
          return uE
        },
        fade: function(EE, mE, XE, uE) {
          var OE = this;
          if ("loaded" !== OE._state || OE._playLock) return OE._queue.push({
            event: "fade",
            action: function() {
              OE.fade(EE, mE, XE, uE)
            }
          }), OE;
          EE = Math.min(Math.max(0, parseFloat(EE)), 1), mE = Math.min(Math.max(0, parseFloat(mE)), 1), XE = parseFloat(XE), OE.volume(EE, uE);
          for (var lE = OE._getSoundIds(uE), UE = 0; UE < lE.length; UE++) {
            var DE = OE._soundById(lE[UE]);
            if (DE) {
              if (uE || OE._stopFade(lE[UE]), OE._webAudio && !DE._muted) {
                var qE = pE.ctx.currentTime,
                  CE = qE + XE / 1e3;
                DE._volume = EE, DE._node.gain.setValueAtTime(EE, qE), DE._node.gain.linearRampToValueAtTime(mE, CE)
              }
              OE._startFadeInterval(DE, EE, mE, XE, lE[UE], "undefined" === typeof uE)
            }
          }
          return OE
        },
        _startFadeInterval: function(EE, mE, XE, uE, OE, pE) {
          var lE = this,
            UE = mE,
            DE = XE - mE,
            qE = Math.abs(DE / .01),
            CE = Math.max(4, qE > 0 ? uE / qE : uE),
            IE = Date.now();
          EE._fadeTo = XE, EE._interval = setInterval((function() {
            var OE = (Date.now() - IE) / uE;
            IE = Date.now(), UE += DE * OE, UE = Math.round(100 * UE) / 100, UE = DE < 0 ? Math.max(XE, UE) : Math.min(XE, UE), lE._webAudio ? EE._volume = UE : lE.volume(UE, EE._id, !0), pE && (lE._volume = UE), (XE < mE && UE <= XE || XE > mE && UE >= XE) && (clearInterval(EE._interval), EE._interval = null, EE._fadeTo = null, lE.volume(XE, EE._id), lE._emit("fade", EE._id))
          }), CE)
        },
        _stopFade: function(EE) {
          var mE = this,
            XE = mE._soundById(EE);
          return XE && XE._interval && (mE._webAudio && XE._node.gain.cancelScheduledValues(pE.ctx.currentTime), clearInterval(XE._interval), XE._interval = null, mE.volume(XE._fadeTo, EE), XE._fadeTo = null, mE._emit("fade", EE)), mE
        },
        loop: function() {
          var EE, mE, XE, uE = this,
            OE = arguments;
          if (0 === OE.length) return uE._loop;
          if (1 === OE.length) {
            if ("boolean" !== typeof OE[0]) return !!(XE = uE._soundById(parseInt(OE[0], 10))) && XE._loop;
            EE = OE[0], uE._loop = EE
          } else 2 === OE.length && (EE = OE[0], mE = parseInt(OE[1], 10));
          for (var pE = uE._getSoundIds(mE), lE = 0; lE < pE.length; lE++)(XE = uE._soundById(pE[lE])) && (XE._loop = EE, uE._webAudio && XE._node && XE._node.bufferSource && (XE._node.bufferSource.loop = EE, EE && (XE._node.bufferSource.loopStart = XE._start || 0, XE._node.bufferSource.loopEnd = XE._stop, uE.playing(pE[lE]) && (uE.pause(pE[lE], !0), uE.play(pE[lE], !0)))));
          return uE
        },
        rate: function() {
          var EE, mE, XE, uE = this,
            OE = arguments;
          if (0 === OE.length) mE = uE._sounds[0]._id;
          else if (1 === OE.length) {
            uE._getSoundIds().indexOf(OE[0]) >= 0 ? mE = parseInt(OE[0], 10) : EE = parseFloat(OE[0])
          } else 2 === OE.length && (EE = parseFloat(OE[0]), mE = parseInt(OE[1], 10));
          if ("number" !== typeof EE) return (XE = uE._soundById(mE)) ? XE._rate : uE._rate;
          if ("loaded" !== uE._state || uE._playLock) return uE._queue.push({
            event: "rate",
            action: function() {
              uE.rate.apply(uE, OE)
            }
          }), uE;
          "undefined" === typeof mE && (uE._rate = EE), mE = uE._getSoundIds(mE);
          for (var lE = 0; lE < mE.length; lE++)
            if (XE = uE._soundById(mE[lE])) {
              uE.playing(mE[lE]) && (XE._rateSeek = uE.seek(mE[lE]), XE._playStart = uE._webAudio ? pE.ctx.currentTime : XE._playStart), XE._rate = EE, uE._webAudio && XE._node && XE._node.bufferSource ? XE._node.bufferSource.playbackRate.setValueAtTime(EE, pE.ctx.currentTime) : XE._node && (XE._node.playbackRate = EE);
              var UE = uE.seek(mE[lE]),
                DE = 1e3 * ((uE._sprite[XE._sprite][0] + uE._sprite[XE._sprite][1]) / 1e3 - UE) / Math.abs(XE._rate);
              !uE._endTimers[mE[lE]] && XE.fI || (uE._clearTimer(mE[lE]), uE._endTimers[mE[lE]] = setTimeout(uE._ended.bind(uE, XE), DE)), uE._emit("rate", XE._id)
            } return uE
        },
        seek: function() {
          var EE, mE, XE = this,
            uE = arguments;
          if (0 === uE.length) XE._sounds.length && (mE = XE._sounds[0]._id);
          else if (1 === uE.length) {
            XE._getSoundIds().indexOf(uE[0]) >= 0 ? mE = parseInt(uE[0], 10) : XE._sounds.length && (mE = XE._sounds[0]._id, EE = parseFloat(uE[0]))
          } else 2 === uE.length && (EE = parseFloat(uE[0]), mE = parseInt(uE[1], 10));
          if ("undefined" === typeof mE) return 0;
          if ("number" === typeof EE && ("loaded" !== XE._state || XE._playLock)) return XE._queue.push({
            event: "seek",
            action: function() {
              XE.seek.apply(XE, uE)
            }
          }), XE;
          var OE = XE._soundById(mE);
          if (OE) {
            if (!("number" === typeof EE && EE >= 0)) {
              if (XE._webAudio) {
                var lE = XE.playing(mE) ? pE.ctx.currentTime - OE._playStart : 0,
                  UE = OE._rateSeek ? OE._rateSeek - OE._seek : 0;
                return OE._seek + (UE + lE * Math.abs(OE._rate))
              }
              return OE._node.currentTime
            }
            var DE = XE.playing(mE);
            DE && XE.pause(mE, !0), OE._seek = EE, OE._ended = !1, XE._clearTimer(mE), XE._webAudio || !OE._node || isNaN(OE._node.duration) || (OE._node.currentTime = EE);
            var qE = function() {
              DE && XE.play(mE, !0), XE._emit("seek", mE)
            };
            if (DE && !XE._webAudio) {
              var CE = function() {
                XE._playLock ? setTimeout(CE, 0) : qE()
              };
              setTimeout(CE, 0)
            } else qE()
          }
          return XE
        },
        playing: function(EE) {
          var mE = this;
          if ("number" === typeof EE) {
            var XE = mE._soundById(EE);
            return !!XE && !XE.fI
          }
          for (var uE = 0; uE < mE._sounds.length; uE++)
            if (!mE._sounds[uE].fI) return !0;
          return !1
        },
        duration: function(EE) {
          var mE = this,
            XE = mE._duration,
            uE = mE._soundById(EE);
          return uE && (XE = mE._sprite[uE._sprite][1] / 1e3), XE
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var EE = this, mE = EE._sounds, XE = 0; XE < mE.length; XE++) mE[XE].fI || EE.stop(mE[XE]._id), EE._webAudio || (EE._clearSound(mE[XE]._node), mE[XE]._node.removeEventListener("error", mE[XE]._errorFn, !1), mE[XE]._node.removeEventListener(pE._canPlayEvent, mE[XE]._loadFn, !1), mE[XE]._node.removeEventListener("ended", mE[XE]._endFn, !1), pE._releaseHtml5Audio(mE[XE]._node)), delete mE[XE]._node, EE._clearTimer(mE[XE]._id);
          var uE = pE._howls.indexOf(EE);
          uE >= 0 && pE._howls.splice(uE, 1);
          var OE = !0;
          for (XE = 0; XE < pE._howls.length; XE++)
            if (pE._howls[XE]._src === EE._src || EE._src.indexOf(pE._howls[XE]._src) >= 0) {
              OE = !1;
              break
            } return DE && OE && delete DE[EE._src], pE.noAudio = !1, EE._state = "unloaded", EE._sounds = [], EE = null, null
        },
        on: function(EE, mE, XE, uE) {
          var OE = this["_on" + EE];
          return "function" === typeof mE && OE.push(uE ? {
            id: XE,
            eI: mE,
            once: uE
          } : {
            id: XE,
            eI: mE
          }), this
        },
        off: function(EE, mE, XE) {
          var uE = this,
            OE = uE["_on" + EE],
            pE = 0;
          if ("number" === typeof mE && (XE = mE, mE = null), mE || XE)
            for (pE = 0; pE < OE.length; pE++) {
              var lE = XE === OE[pE].id;
              if (mE === OE[pE].eI && lE || !mE && lE) {
                OE.splice(pE, 1);
                break
              }
            } else if (EE) uE["_on" + EE] = [];
            else {
              var UE = Object.keys(uE);
              for (pE = 0; pE < UE.length; pE++) 0 === UE[pE].indexOf("_on") && Array.isArray(uE[UE[pE]]) && (uE[UE[pE]] = [])
            } return uE
        },
        once: function(EE, mE, XE) {
          return this.on(EE, mE, XE, 1), this
        },
        _emit: function(EE, mE, XE) {
          for (var uE = this, OE = uE["_on" + EE], pE = OE.length - 1; pE >= 0; pE--) OE[pE].id && OE[pE].id !== mE && "load" !== EE || (setTimeout(function(EE) {
            EE.call(this, mE, XE)
          }.bind(uE, OE[pE].eI), 0), OE[pE].once && uE.off(EE, OE[pE].eI, OE[pE].id));
          return uE._loadQueue(EE), uE
        },
        _loadQueue: function(EE) {
          var mE = this;
          if (mE._queue.length > 0) {
            var XE = mE._queue[0];
            XE.event === EE && (mE._queue.shift(), mE._loadQueue()), EE || XE.action()
          }
          return mE
        },
        _ended: function(EE) {
          var mE = this,
            XE = EE._sprite;
          if (!mE._webAudio && EE._node && !EE._node.paused && !EE._node.ended && EE._node.currentTime < EE._stop) return setTimeout(mE._ended.bind(mE, EE), 100), mE;
          var uE = !(!EE._loop && !mE._sprite[XE][2]);
          if (mE._emit("end", EE._id), !mE._webAudio && uE && mE.stop(EE._id, !0).play(EE._id), mE._webAudio && uE) {
            mE._emit("play", EE._id), EE._seek = EE._start || 0, EE._rateSeek = 0, EE._playStart = pE.ctx.currentTime;
            var OE = 1e3 * (EE._stop - EE._start) / Math.abs(EE._rate);
            mE._endTimers[EE._id] = setTimeout(mE._ended.bind(mE, EE), OE)
          }
          return mE._webAudio && !uE && (EE.fI = !0, EE._ended = !0, EE._seek = EE._start || 0, EE._rateSeek = 0, mE._clearTimer(EE._id), mE._cleanBuffer(EE._node), pE._autoSuspend()), mE._webAudio || uE || mE.stop(EE._id, !0), mE
        },
        _clearTimer: function(EE) {
          var mE = this;
          if (mE._endTimers[EE]) {
            if ("function" !== typeof mE._endTimers[EE]) clearTimeout(mE._endTimers[EE]);
            else {
              var XE = mE._soundById(EE);
              XE && XE._node && XE._node.removeEventListener("ended", mE._endTimers[EE], !1)
            }
            delete mE._endTimers[EE]
          }
          return mE
        },
        _soundById: function(EE) {
          for (var mE = this, XE = 0; XE < mE._sounds.length; XE++)
            if (EE === mE._sounds[XE]._id) return mE._sounds[XE];
          return null
        },
        _inactiveSound: function() {
          var EE = this;
          EE._drain();
          for (var mE = 0; mE < EE._sounds.length; mE++)
            if (EE._sounds[mE]._ended) return EE._sounds[mE].reset();
          return new UE(EE)
        },
        _drain: function() {
          var EE = this,
            mE = EE._pool,
            XE = 0,
            uE = 0;
          if (!(EE._sounds.length < mE)) {
            for (uE = 0; uE < EE._sounds.length; uE++) EE._sounds[uE]._ended && XE++;
            for (uE = EE._sounds.length - 1; uE >= 0; uE--) {
              if (XE <= mE) return;
              EE._sounds[uE]._ended && (EE._webAudio && EE._sounds[uE]._node && EE._sounds[uE]._node.disconnect(0), EE._sounds.splice(uE, 1), XE--)
            }
          }
        },
        _getSoundIds: function(EE) {
          if ("undefined" === typeof EE) {
            for (var mE = [], XE = 0; XE < this._sounds.length; XE++) mE.push(this._sounds[XE]._id);
            return mE
          }
          return [EE]
        },
        _refreshBuffer: function(EE) {
          return EE._node.bufferSource = pE.ctx.createBufferSource(), EE._node.bufferSource.buffer = DE[this._src], EE._panner ? EE._node.bufferSource.connect(EE._panner) : EE._node.bufferSource.connect(EE._node), EE._node.bufferSource.loop = EE._loop, EE._loop && (EE._node.bufferSource.loopStart = EE._start || 0, EE._node.bufferSource.loopEnd = EE._stop || 0), EE._node.bufferSource.playbackRate.setValueAtTime(EE._rate, pE.ctx.currentTime), this
        },
        _cleanBuffer: function(EE) {
          var mE = pE._navigator && pE._navigator.vendor.indexOf("Apple") >= 0;
          if (pE._scratchBuffer && EE.bufferSource && (EE.bufferSource.onended = null, EE.bufferSource.disconnect(0), mE)) try {
            EE.bufferSource.buffer = pE._scratchBuffer
          } catch (XE) {}
          return EE.bufferSource = null, this
        },
        _clearSound: function(EE) {
          /MSIE |Trident\//.test(pE._navigator && pE._navigator.userAgent) || (EE.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var UE = function(EE) {
        this._parent = EE, this.init()
      };
      UE.prototype = {
        init: function() {
          var EE = this,
            mE = EE._parent;
          return EE._muted = mE._muted, EE._loop = mE._loop, EE._volume = mE._volume, EE._rate = mE._rate, EE._seek = 0, EE.fI = !0, EE._ended = !0, EE._sprite = "__default", EE._id = ++pE._counter, mE._sounds.push(EE), EE.create(), EE
        },
        create: function() {
          var EE = this,
            mE = EE._parent,
            XE = pE._muted || EE._muted || EE._parent._muted ? 0 : EE._volume;
          return mE._webAudio ? (EE._node = "undefined" === typeof pE.ctx.createGain ? pE.ctx.createGainNode() : pE.ctx.createGain(), EE._node.gain.setValueAtTime(XE, pE.ctx.currentTime), EE._node.paused = !0, EE._node.connect(pE.masterGain)) : pE.noAudio || (EE._node = pE._obtainHtml5Audio(), EE._errorFn = EE._errorListener.bind(EE), EE._node.addEventListener("error", EE._errorFn, !1), EE._loadFn = EE._loadListener.bind(EE), EE._node.addEventListener(pE._canPlayEvent, EE._loadFn, !1), EE._endFn = EE._endListener.bind(EE), EE._node.addEventListener("ended", EE._endFn, !1), EE._node.src = mE._src, EE._node.preload = !0 === mE._preload ? "auto" : mE._preload, EE._node.volume = XE * pE.volume(), EE._node.load()), EE
        },
        reset: function() {
          var EE = this,
            mE = EE._parent;
          return EE._muted = mE._muted, EE._loop = mE._loop, EE._volume = mE._volume, EE._rate = mE._rate, EE._seek = 0, EE._rateSeek = 0, EE.fI = !0, EE._ended = !0, EE._sprite = "__default", EE._id = ++pE._counter, EE
        },
        _errorListener: function() {
          var EE = this;
          EE._parent._emit("loaderror", EE._id, EE._node.error ? EE._node.error.code : 0), EE._node.removeEventListener("error", EE._errorFn, !1)
        },
        _loadListener: function() {
          var EE = this,
            mE = EE._parent;
          mE._duration = Math.ceil(10 * EE._node.duration) / 10, 0 === Object.keys(mE._sprite).length && (mE._sprite = {
            __default: [0, 1e3 * mE._duration]
          }), "loaded" !== mE._state && (mE._state = "loaded", mE._emit("load"), mE._loadQueue()), EE._node.removeEventListener(pE._canPlayEvent, EE._loadFn, !1)
        },
        _endListener: function() {
          var EE = this,
            mE = EE._parent;
          mE._duration === 1 / 0 && (mE._duration = Math.ceil(10 * EE._node.duration) / 10, mE._sprite.__default[1] === 1 / 0 && (mE._sprite.__default[1] = 1e3 * mE._duration), mE._ended(EE)), EE._node.removeEventListener("ended", EE._endFn, !1)
        }
      };
      var DE = {},
        qE = function(EE) {
          var mE = EE._src;
          if (DE[mE]) return EE._duration = DE[mE].duration, void cE(EE);
          if (/^data:[^;]+;base64,/.test(mE)) {
            for (var XE = atob(mE.split(",")[1]), uE = new Uint8Array(XE.length), OE = 0; OE < XE.length; ++OE) uE[OE] = XE.charCodeAt(OE);
            IE(uE.buffer, EE)
          } else {
            var pE = new XMLHttpRequest;
            pE.open(EE._xhr.method, mE, !0), pE.withCredentials = EE._xhr.withCredentials, pE.responseType = "arraybuffer", EE._xhr.headers && Object.keys(EE._xhr.headers).forEach((function(mE) {
              pE.setRequestHeader(mE, EE._xhr.headers[mE])
            })), pE.onload = function() {
              var mE = (pE.status + "")[0];
              "0" === mE || "2" === mE || "3" === mE ? IE(pE.response, EE) : EE._emit("loaderror", null, "Failed loading audio file with status: " + pE.status + ".")
            }, pE.onerror = function() {
              EE._webAudio && (EE._html5 = !0, EE._webAudio = !1, EE._sounds = [], delete DE[mE], EE.load())
            }, CE(pE)
          }
        },
        CE = function(EE) {
          try {
            EE.send()
          } catch (mE) {
            EE.onerror()
          }
        },
        IE = function(EE, mE) {
          var XE = function() {
              mE._emit("loaderror", null, "Decoding audio data failed.")
            },
            uE = function(EE) {
              EE && mE._sounds.length > 0 ? (DE[mE._src] = EE, cE(mE, EE)) : XE()
            };
          "undefined" !== typeof Promise && 1 === pE.ctx.decodeAudioData.length ? pE.ctx.decodeAudioData(EE).then(uE).catch(XE) : pE.ctx.decodeAudioData(EE, uE, XE)
        },
        cE = function(EE, mE) {
          mE && !EE._duration && (EE._duration = mE.duration), 0 === Object.keys(EE._sprite).length && (EE._sprite = {
            __default: [0, 1e3 * EE._duration]
          }), "loaded" !== EE._state && (EE._state = "loaded", EE._emit("load"), EE._loadQueue())
        },
        LE = function() {
          if (pE.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? pE.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? pE.ctx = new webkitAudioContext : pE.usingWebAudio = !1
            } catch (OE) {
              pE.usingWebAudio = !1
            }
            pE.ctx || (pE.usingWebAudio = !1);
            var EE = /iP(hone|od|ad)/.test(pE._navigator && pE._navigator.platform),
              mE = pE._navigator && pE._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              XE = mE ? parseInt(mE[1], 10) : null;
            if (EE && XE && XE < 9) {
              var uE = /safari/.test(pE._navigator && pE._navigator.userAgent.toLowerCase());
              pE._navigator && !uE && (pE.usingWebAudio = !1)
            }
            pE.usingWebAudio && (pE.masterGain = "undefined" === typeof pE.ctx.createGain ? pE.ctx.createGainNode() : pE.ctx.createGain(), pE.masterGain.gain.setValueAtTime(pE._muted ? 0 : pE._volume, pE.ctx.currentTime), pE.masterGain.connect(pE.ctx.destination)), pE._setup()
          }
        };
      void 0 === (uE = function() {
        return {
          Howler: pE,
          Howl: lE
        }
      }.apply(mE, [])) || (EE.exports = uE), mE.Howler = pE, mE.Howl = lE, "undefined" !== typeof XE.g ? (XE.g.HowlerGlobal = OE, XE.g.Howler = pE, XE.g.Howl = lE, XE.g.Sound = UE) : "undefined" !== typeof window && (window.HowlerGlobal = OE, window.Howler = pE, window.Howl = lE, window.Sound = UE)
    }(),
    function() {
      var EE;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(EE) {
        var mE = this;
        if (!mE.ctx || !mE.ctx.listener) return mE;
        for (var XE = mE._howls.length - 1; XE >= 0; XE--) mE._howls[XE].stereo(EE);
        return mE
      }, HowlerGlobal.prototype.pos = function(EE, mE, XE) {
        var uE = this;
        return uE.ctx && uE.ctx.listener ? (mE = "number" !== typeof mE ? uE._pos[1] : mE, XE = "number" !== typeof XE ? uE._pos[2] : XE, "number" !== typeof EE ? uE._pos : (uE._pos = [EE, mE, XE], "undefined" !== typeof uE.ctx.listener.positionX ? (uE.ctx.listener.positionX.setTargetAtTime(uE._pos[0], Howler.ctx.currentTime, .1), uE.ctx.listener.positionY.setTargetAtTime(uE._pos[1], Howler.ctx.currentTime, .1), uE.ctx.listener.positionZ.setTargetAtTime(uE._pos[2], Howler.ctx.currentTime, .1)) : uE.ctx.listener.setPosition(uE._pos[0], uE._pos[1], uE._pos[2]), uE)) : uE
      }, HowlerGlobal.prototype.orientation = function(EE, mE, XE, uE, OE, pE) {
        var lE = this;
        if (!lE.ctx || !lE.ctx.listener) return lE;
        var UE = lE._orientation;
        return mE = "number" !== typeof mE ? UE[1] : mE, XE = "number" !== typeof XE ? UE[2] : XE, uE = "number" !== typeof uE ? UE[3] : uE, OE = "number" !== typeof OE ? UE[4] : OE, pE = "number" !== typeof pE ? UE[5] : pE, "number" !== typeof EE ? UE : (lE._orientation = [EE, mE, XE, uE, OE, pE], "undefined" !== typeof lE.ctx.listener.forwardX ? (lE.ctx.listener.forwardX.setTargetAtTime(EE, Howler.ctx.currentTime, .1), lE.ctx.listener.forwardY.setTargetAtTime(mE, Howler.ctx.currentTime, .1), lE.ctx.listener.forwardZ.setTargetAtTime(XE, Howler.ctx.currentTime, .1), lE.ctx.listener.upX.setTargetAtTime(uE, Howler.ctx.currentTime, .1), lE.ctx.listener.upY.setTargetAtTime(OE, Howler.ctx.currentTime, .1), lE.ctx.listener.upZ.setTargetAtTime(pE, Howler.ctx.currentTime, .1)) : lE.ctx.listener.setOrientation(EE, mE, XE, uE, OE, pE), lE)
      }, Howl.prototype.init = (EE = Howl.prototype.init, function(mE) {
        var XE = this;
        return XE._orientation = mE.orientation || [1, 0, 0], XE._stereo = mE.stereo || null, XE._pos = mE.pos || null, XE._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof mE.coneInnerAngle ? mE.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof mE.coneOuterAngle ? mE.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof mE.coneOuterGain ? mE.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof mE.distanceModel ? mE.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof mE.maxDistance ? mE.maxDistance : 1e4,
          panningModel: "undefined" !== typeof mE.panningModel ? mE.panningModel : "HRTF",
          refDistance: "undefined" !== typeof mE.refDistance ? mE.refDistance : 1,
          rolloffFactor: "undefined" !== typeof mE.rolloffFactor ? mE.rolloffFactor : 1
        }, XE._onstereo = mE.onstereo ? [{
          eI: mE.onstereo
        }] : [], XE._onpos = mE.onpos ? [{
          eI: mE.onpos
        }] : [], XE._onorientation = mE.onorientation ? [{
          eI: mE.onorientation
        }] : [], EE.call(this, mE)
      }), Howl.prototype.stereo = function(EE, XE) {
        var uE = this;
        if (!uE._webAudio) return uE;
        if ("loaded" !== uE._state) return uE._queue.push({
          event: "stereo",
          action: function() {
            uE.stereo(EE, XE)
          }
        }), uE;
        var OE = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof XE) {
          if ("number" !== typeof EE) return uE._stereo;
          uE._stereo = EE, uE._pos = [EE, 0, 0]
        }
        for (var pE = uE._getSoundIds(XE), lE = 0; lE < pE.length; lE++) {
          var UE = uE._soundById(pE[lE]);
          if (UE) {
            if ("number" !== typeof EE) return UE._stereo;
            UE._stereo = EE, UE._pos = [EE, 0, 0], UE._node && (UE._pannerAttr.panningModel = "equalpower", UE._panner && UE._panner.pan || mE(UE, OE), "spatial" === OE ? "undefined" !== typeof UE._panner.positionX ? (UE._panner.positionX.setValueAtTime(EE, Howler.ctx.currentTime), UE._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), UE._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : UE._panner.setPosition(EE, 0, 0) : UE._panner.pan.setValueAtTime(EE, Howler.ctx.currentTime)), uE._emit("stereo", UE._id)
          }
        }
        return uE
      }, Howl.prototype.pos = function(EE, XE, uE, OE) {
        var pE = this;
        if (!pE._webAudio) return pE;
        if ("loaded" !== pE._state) return pE._queue.push({
          event: "pos",
          action: function() {
            pE.pos(EE, XE, uE, OE)
          }
        }), pE;
        if (XE = "number" !== typeof XE ? 0 : XE, uE = "number" !== typeof uE ? -.5 : uE, "undefined" === typeof OE) {
          if ("number" !== typeof EE) return pE._pos;
          pE._pos = [EE, XE, uE]
        }
        for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
          var DE = pE._soundById(lE[UE]);
          if (DE) {
            if ("number" !== typeof EE) return DE._pos;
            DE._pos = [EE, XE, uE], DE._node && (DE._panner && !DE._panner.pan || mE(DE, "spatial"), "undefined" !== typeof DE._panner.positionX ? (DE._panner.positionX.setValueAtTime(EE, Howler.ctx.currentTime), DE._panner.positionY.setValueAtTime(XE, Howler.ctx.currentTime), DE._panner.positionZ.setValueAtTime(uE, Howler.ctx.currentTime)) : DE._panner.setPosition(EE, XE, uE)), pE._emit("pos", DE._id)
          }
        }
        return pE
      }, Howl.prototype.orientation = function(EE, XE, uE, OE) {
        var pE = this;
        if (!pE._webAudio) return pE;
        if ("loaded" !== pE._state) return pE._queue.push({
          event: "orientation",
          action: function() {
            pE.orientation(EE, XE, uE, OE)
          }
        }), pE;
        if (XE = "number" !== typeof XE ? pE._orientation[1] : XE, uE = "number" !== typeof uE ? pE._orientation[2] : uE, "undefined" === typeof OE) {
          if ("number" !== typeof EE) return pE._orientation;
          pE._orientation = [EE, XE, uE]
        }
        for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
          var DE = pE._soundById(lE[UE]);
          if (DE) {
            if ("number" !== typeof EE) return DE._orientation;
            DE._orientation = [EE, XE, uE], DE._node && (DE._panner || (DE._pos || (DE._pos = pE._pos || [0, 0, -.5]), mE(DE, "spatial")), "undefined" !== typeof DE._panner.orientationX ? (DE._panner.orientationX.setValueAtTime(EE, Howler.ctx.currentTime), DE._panner.orientationY.setValueAtTime(XE, Howler.ctx.currentTime), DE._panner.orientationZ.setValueAtTime(uE, Howler.ctx.currentTime)) : DE._panner.setOrientation(EE, XE, uE)), pE._emit("orientation", DE._id)
          }
        }
        return pE
      }, Howl.prototype.pannerAttr = function() {
        var EE, XE, uE, OE = this,
          pE = arguments;
        if (!OE._webAudio) return OE;
        if (0 === pE.length) return OE._pannerAttr;
        if (1 === pE.length) {
          if ("object" !== typeof pE[0]) return (uE = OE._soundById(parseInt(pE[0], 10))) ? uE._pannerAttr : OE._pannerAttr;
          EE = pE[0], "undefined" === typeof XE && (EE.pannerAttr || (EE.pannerAttr = {
            coneInnerAngle: EE.coneInnerAngle,
            coneOuterAngle: EE.coneOuterAngle,
            coneOuterGain: EE.coneOuterGain,
            distanceModel: EE.distanceModel,
            maxDistance: EE.maxDistance,
            refDistance: EE.refDistance,
            rolloffFactor: EE.rolloffFactor,
            panningModel: EE.panningModel
          }), OE._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof EE.pannerAttr.coneInnerAngle ? EE.pannerAttr.coneInnerAngle : OE._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof EE.pannerAttr.coneOuterAngle ? EE.pannerAttr.coneOuterAngle : OE._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof EE.pannerAttr.coneOuterGain ? EE.pannerAttr.coneOuterGain : OE._coneOuterGain,
            distanceModel: "undefined" !== typeof EE.pannerAttr.distanceModel ? EE.pannerAttr.distanceModel : OE._distanceModel,
            maxDistance: "undefined" !== typeof EE.pannerAttr.maxDistance ? EE.pannerAttr.maxDistance : OE._maxDistance,
            refDistance: "undefined" !== typeof EE.pannerAttr.refDistance ? EE.pannerAttr.refDistance : OE._refDistance,
            rolloffFactor: "undefined" !== typeof EE.pannerAttr.rolloffFactor ? EE.pannerAttr.rolloffFactor : OE._rolloffFactor,
            panningModel: "undefined" !== typeof EE.pannerAttr.panningModel ? EE.pannerAttr.panningModel : OE._panningModel
          })
        } else 2 === pE.length && (EE = pE[0], XE = parseInt(pE[1], 10));
        for (var lE = OE._getSoundIds(XE), UE = 0; UE < lE.length; UE++)
          if (uE = OE._soundById(lE[UE])) {
            var DE = uE._pannerAttr;
            DE = {
              coneInnerAngle: "undefined" !== typeof EE.coneInnerAngle ? EE.coneInnerAngle : DE.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof EE.coneOuterAngle ? EE.coneOuterAngle : DE.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof EE.coneOuterGain ? EE.coneOuterGain : DE.coneOuterGain,
              distanceModel: "undefined" !== typeof EE.distanceModel ? EE.distanceModel : DE.distanceModel,
              maxDistance: "undefined" !== typeof EE.maxDistance ? EE.maxDistance : DE.maxDistance,
              refDistance: "undefined" !== typeof EE.refDistance ? EE.refDistance : DE.refDistance,
              rolloffFactor: "undefined" !== typeof EE.rolloffFactor ? EE.rolloffFactor : DE.rolloffFactor,
              panningModel: "undefined" !== typeof EE.panningModel ? EE.panningModel : DE.panningModel
            };
            var qE = uE._panner;
            qE ? (qE.coneInnerAngle = DE.coneInnerAngle, qE.coneOuterAngle = DE.coneOuterAngle, qE.coneOuterGain = DE.coneOuterGain, qE.distanceModel = DE.distanceModel, qE.maxDistance = DE.maxDistance, qE.refDistance = DE.refDistance, qE.rolloffFactor = DE.rolloffFactor, qE.panningModel = DE.panningModel) : (uE._pos || (uE._pos = OE._pos || [0, 0, -.5]), mE(uE, "spatial"))
          } return OE
      }, Sound.prototype.init = function(EE) {
        return function() {
          var mE = this,
            XE = mE._parent;
          mE._orientation = XE._orientation, mE._stereo = XE._stereo, mE._pos = XE._pos, mE._pannerAttr = XE._pannerAttr, EE.call(this), mE._stereo ? XE.stereo(mE._stereo) : mE._pos && XE.pos(mE._pos[0], mE._pos[1], mE._pos[2], mE._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(EE) {
        return function() {
          var mE = this,
            XE = mE._parent;
          return mE._orientation = XE._orientation, mE._stereo = XE._stereo, mE._pos = XE._pos, mE._pannerAttr = XE._pannerAttr, mE._stereo ? XE.stereo(mE._stereo) : mE._pos ? XE.pos(mE._pos[0], mE._pos[1], mE._pos[2], mE._id) : mE._panner && (mE._panner.disconnect(0), mE._panner = void 0, XE._refreshBuffer(mE)), EE.call(this)
        }
      }(Sound.prototype.reset);
      var mE = function(EE, mE) {
        "spatial" === (mE = mE || "spatial") ? (EE._panner = Howler.ctx.createPanner(), EE._panner.coneInnerAngle = EE._pannerAttr.coneInnerAngle, EE._panner.coneOuterAngle = EE._pannerAttr.coneOuterAngle, EE._panner.coneOuterGain = EE._pannerAttr.coneOuterGain, EE._panner.distanceModel = EE._pannerAttr.distanceModel, EE._panner.maxDistance = EE._pannerAttr.maxDistance, EE._panner.refDistance = EE._pannerAttr.refDistance, EE._panner.rolloffFactor = EE._pannerAttr.rolloffFactor, EE._panner.panningModel = EE._pannerAttr.panningModel, "undefined" !== typeof EE._panner.positionX ? (EE._panner.positionX.setValueAtTime(EE._pos[0], Howler.ctx.currentTime), EE._panner.positionY.setValueAtTime(EE._pos[1], Howler.ctx.currentTime), EE._panner.positionZ.setValueAtTime(EE._pos[2], Howler.ctx.currentTime)) : EE._panner.setPosition(EE._pos[0], EE._pos[1], EE._pos[2]), "undefined" !== typeof EE._panner.orientationX ? (EE._panner.orientationX.setValueAtTime(EE._orientation[0], Howler.ctx.currentTime), EE._panner.orientationY.setValueAtTime(EE._orientation[1], Howler.ctx.currentTime), EE._panner.orientationZ.setValueAtTime(EE._orientation[2], Howler.ctx.currentTime)) : EE._panner.setOrientation(EE._orientation[0], EE._orientation[1], EE._orientation[2])) : (EE._panner = Howler.ctx.createStereoPanner(), EE._panner.pan.setValueAtTime(EE._stereo, Howler.ctx.currentTime)), EE._panner.connect(EE._node), EE.fI || EE._parent.pause(EE._id, !0).play(EE._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);