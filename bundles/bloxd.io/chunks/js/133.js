/*! For license information please see 72s1ex.133.1669f9e2.chunk.js.LICENSE.txt */
export const id = 133;
export const ids = [133];
export const modules = {
  7740: (II, LI, eI) => {
    var AI;
    ! function() {
      var XI = function() {
        this.init()
      };
      XI.prototype = {
        init: function() {
          var II = this || aI;
          return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, II.masterGain = null, II.noAudio = !1, II.usingWebAudio = !0, II.autoSuspend = !0, II.ctx = null, II.autoUnlock = !0, II._setup(), II
        },
        volume: function(II) {
          var LI = this || aI;
          if (II = parseFloat(II), LI.ctx || HI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
            if (LI._volume = II, LI._muted) return LI;
            LI.usingWebAudio && LI.masterGain.gain.setValueAtTime(II, aI.ctx.currentTime);
            for (var eI = 0; eI < LI._howls.length; eI++)
              if (!LI._howls[eI]._webAudio)
                for (var AI = LI._howls[eI]._getSoundIds(), XI = 0; XI < AI.length; XI++) {
                  var KI = LI._howls[eI]._soundById(AI[XI]);
                  KI && KI._node && (KI._node.volume = KI._volume * II)
                }
            return LI
          }
          return LI._volume
        },
        mute: function(II) {
          var LI = this || aI;
          LI.ctx || HI(), LI._muted = II, LI.usingWebAudio && LI.masterGain.gain.setValueAtTime(II ? 0 : LI._volume, aI.ctx.currentTime);
          for (var eI = 0; eI < LI._howls.length; eI++)
            if (!LI._howls[eI]._webAudio)
              for (var AI = LI._howls[eI]._getSoundIds(), XI = 0; XI < AI.length; XI++) {
                var KI = LI._howls[eI]._soundById(AI[XI]);
                KI && KI._node && (KI._node.muted = !!II || KI._muted)
              }
          return LI
        },
        stop: function() {
          for (var II = this || aI, LI = 0; LI < II._howls.length; LI++) II._howls[LI].stop();
          return II
        },
        unload: function() {
          for (var II = this || aI, LI = II._howls.length - 1; LI >= 0; LI--) II._howls[LI].unload();
          return II.usingWebAudio && II.ctx && "undefined" !== typeof II.ctx.close && (II.ctx.close(), II.ctx = null, HI()), II
        },
        codecs: function(II) {
          return (this || aI)._codecs[II.replace(/^x-/, "")]
        },
        _setup: function() {
          var II = this || aI;
          if (II.state = II.ctx && II.ctx.state || "suspended", II._autoSuspend(), !II.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (II._canPlayEvent = "canplay")
            } catch (LI) {
              II.noAudio = !0
            } else II.noAudio = !0;
          try {
            (new Audio).muted && (II.noAudio = !0)
          } catch (LI) {}
          return II.noAudio || II._setupCodecs(), II
        },
        _setupCodecs: function() {
          var II = this || aI,
            LI = null;
          try {
            LI = "undefined" !== typeof Audio ? new Audio : null
          } catch (uI) {
            return II
          }
          if (!LI || "function" !== typeof LI.canPlayType) return II;
          var eI = LI.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            AI = II._navigator ? II._navigator.userAgent : "",
            XI = AI.match(/OPR\/([0-6].)/g),
            KI = XI && parseInt(XI[0].split("/")[1], 10) < 33,
            SI = -1 !== AI.indexOf("Safari") && -1 === AI.indexOf("Chrome"),
            fI = AI.match(/Version\/(.*?) /),
            GI = SI && fI && parseInt(fI[1], 10) < 15;
          return II._codecs = {
            mp3: !(KI || !eI && !LI.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!eI,
            opus: !!LI.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!LI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!LI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(LI.canPlayType('audio/wav; codecs="1"') || LI.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!LI.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!LI.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(LI.canPlayType("audio/x-m4a;") || LI.canPlayType("audio/m4a;") || LI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(LI.canPlayType("audio/x-m4b;") || LI.canPlayType("audio/m4b;") || LI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(LI.canPlayType("audio/x-mp4;") || LI.canPlayType("audio/mp4;") || LI.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(GI || !LI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(GI || !LI.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!LI.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(LI.canPlayType("audio/x-flac;") || LI.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, II
        },
        _unlockAudio: function() {
          var II = this || aI;
          if (!II._audioUnlocked && II.ctx) {
            II._audioUnlocked = !1, II.autoUnlock = !1, II._mobileUnloaded || 44100 === II.ctx.sampleRate || (II._mobileUnloaded = !0, II.unload()), II._scratchBuffer = II.ctx.createBuffer(1, 1, 22050);
            var LI = function(eI) {
              for (; II._html5AudioPool.length < II.html5PoolSize;) try {
                var AI = new Audio;
                AI._unlocked = !0, II._releaseHtml5Audio(AI)
              } catch (eI) {
                II.noAudio = !0;
                break
              }
              for (var XI = 0; XI < II._howls.length; XI++)
                if (!II._howls[XI]._webAudio)
                  for (var aI = II._howls[XI]._getSoundIds(), KI = 0; KI < aI.length; KI++) {
                    var SI = II._howls[XI]._soundById(aI[KI]);
                    SI && SI._node && !SI._node._unlocked && (SI._node._unlocked = !0, SI._node.load())
                  }
              II._autoResume();
              var fI = II.ctx.createBufferSource();
              fI.buffer = II._scratchBuffer, fI.connect(II.ctx.destination), "undefined" === typeof fI.start ? fI.noteOn(0) : fI.start(0), "function" === typeof II.ctx.resume && II.ctx.resume(), fI.onended = function() {
                fI.disconnect(0), II._audioUnlocked = !0, document.removeEventListener("touchstart", LI, !0), document.removeEventListener("touchend", LI, !0), document.removeEventListener("click", LI, !0), document.removeEventListener("keydown", LI, !0);
                for (var eI = 0; eI < II._howls.length; eI++) II._howls[eI]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", LI, !0), document.addEventListener("touchend", LI, !0), document.addEventListener("click", LI, !0), document.addEventListener("keydown", LI, !0), II
          }
        },
        _obtainHtml5Audio: function() {
          var II = this || aI;
          if (II._html5AudioPool.length) return II._html5AudioPool.pop();
          var LI = (new Audio).play();
          return LI && "undefined" !== typeof Promise && (LI instanceof Promise || "function" === typeof LI.then) && LI.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(II) {
          var LI = this || aI;
          return II._unlocked && LI._html5AudioPool.push(II), LI
        },
        _autoSuspend: function() {
          var II = this;
          if (II.autoSuspend && II.ctx && "undefined" !== typeof II.ctx.suspend && aI.usingWebAudio) {
            for (var LI = 0; LI < II._howls.length; LI++)
              if (II._howls[LI]._webAudio)
                for (var eI = 0; eI < II._howls[LI]._sounds.length; eI++)
                  if (!II._howls[LI]._sounds[eI].ty) return II;
            return II._suspendTimer && clearTimeout(II._suspendTimer), II._suspendTimer = setTimeout((function() {
              if (II.autoSuspend) {
                II._suspendTimer = null, II.state = "suspending";
                var LI = function() {
                  II.state = "suspended", II._resumeAfterSuspend && (delete II._resumeAfterSuspend, II._autoResume())
                };
                II.ctx.suspend().then(LI, LI)
              }
            }), 3e4), II
          }
        },
        _autoResume: function() {
          var II = this;
          if (II.ctx && "undefined" !== typeof II.ctx.resume && aI.usingWebAudio) return "running" === II.state && "interrupted" !== II.ctx.state && II._suspendTimer ? (clearTimeout(II._suspendTimer), II._suspendTimer = null) : "suspended" === II.state || "running" === II.state && "interrupted" === II.ctx.state ? (II.ctx.resume().then((function() {
            II.state = "running";
            for (var LI = 0; LI < II._howls.length; LI++) II._howls[LI]._emit("resume")
          })), II._suspendTimer && (clearTimeout(II._suspendTimer), II._suspendTimer = null)) : "suspending" === II.state && (II._resumeAfterSuspend = !0), II
        }
      };
      var aI = new XI,
        KI = function(II) {
          II.src && 0 !== II.src.length ? this.init(II) : console.error("An array of source files must be passed with any new Howl.")
        };
      KI.prototype = {
        init: function(II) {
          var LI = this;
          return aI.ctx || HI(), LI._autoplay = II.autoplay || !1, LI._format = "string" !== typeof II.format ? II.format : [II.format], LI._html5 = II.html5 || !1, LI._muted = II.mute || !1, LI._loop = II.loop || !1, LI._pool = II.pool || 5, LI._preload = "boolean" !== typeof II.preload && "metadata" !== II.preload || II.preload, LI._rate = II.rate || 1, LI._sprite = II.sprite || {}, LI._src = "string" !== typeof II.src ? II.src : [II.src], LI._volume = void 0 !== II.volume ? II.volume : 1, LI._xhr = {
            method: II.xhr && II.xhr.method ? II.xhr.method : "GET",
            headers: II.xhr && II.xhr.headers ? II.xhr.headers : null,
            withCredentials: !(!II.xhr || !II.xhr.withCredentials) && II.xhr.withCredentials
          }, LI._duration = 0, LI._state = "unloaded", LI._sounds = [], LI._endTimers = {}, LI._queue = [], LI._playLock = !1, LI._onend = II.onend ? [{
            ly: II.onend
          }] : [], LI._onfade = II.onfade ? [{
            ly: II.onfade
          }] : [], LI._onload = II.onload ? [{
            ly: II.onload
          }] : [], LI._onloaderror = II.onloaderror ? [{
            ly: II.onloaderror
          }] : [], LI._onplayerror = II.onplayerror ? [{
            ly: II.onplayerror
          }] : [], LI._onpause = II.onpause ? [{
            ly: II.onpause
          }] : [], LI._onplay = II.onplay ? [{
            ly: II.onplay
          }] : [], LI._onstop = II.onstop ? [{
            ly: II.onstop
          }] : [], LI._onmute = II.onmute ? [{
            ly: II.onmute
          }] : [], LI._onvolume = II.onvolume ? [{
            ly: II.onvolume
          }] : [], LI._onrate = II.onrate ? [{
            ly: II.onrate
          }] : [], LI._onseek = II.onseek ? [{
            ly: II.onseek
          }] : [], LI._onunlock = II.onunlock ? [{
            ly: II.onunlock
          }] : [], LI._onresume = [], LI._webAudio = aI.usingWebAudio && !LI._html5, "undefined" !== typeof aI.ctx && aI.ctx && aI.autoUnlock && aI._unlockAudio(), aI._howls.push(LI), LI._autoplay && LI._queue.push({
            event: "play",
            action: function() {
              LI.play()
            }
          }), LI._preload && "none" !== LI._preload && LI.load(), LI
        },
        load: function() {
          var II = this,
            LI = null;
          if (aI.noAudio) II._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof II._src && (II._src = [II._src]);
            for (var eI = 0; eI < II._src.length; eI++) {
              var AI, XI;
              if (II._format && II._format[eI]) AI = II._format[eI];
              else {
                if ("string" !== typeof(XI = II._src[eI])) {
                  II._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(AI = /^data:audio\/([^;,]+);/i.exec(XI)) || (AI = /\.([^.]+)$/.exec(XI.split("?", 1)[0])), AI && (AI = AI[1].toLowerCase())
              }
              if (AI || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), AI && aI.codecs(AI)) {
                LI = II._src[eI];
                break
              }
            }
            if (LI) return II._src = LI, II._state = "loading", "https:" === window.location.protocol && "http:" === LI.slice(0, 5) && (II._html5 = !0, II._webAudio = !1), new SI(II), II._webAudio && GI(II), II;
            II._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(II, LI) {
          var eI = this,
            AI = null;
          if ("number" === typeof II) AI = II, II = null;
          else {
            if ("string" === typeof II && "loaded" === eI._state && !eI._sprite[II]) return null;
            if ("undefined" === typeof II && (II = "__default", !eI._playLock)) {
              for (var XI = 0, KI = 0; KI < eI._sounds.length; KI++) eI._sounds[KI].ty && !eI._sounds[KI]._ended && (XI++, AI = eI._sounds[KI]._id);
              1 === XI ? II = null : AI = null
            }
          }
          var SI = AI ? eI._soundById(AI) : eI._inactiveSound();
          if (!SI) return null;
          if (AI && !II && (II = SI._sprite || "__default"), "loaded" !== eI._state) {
            SI._sprite = II, SI._ended = !1;
            var fI = SI._id;
            return eI._queue.push({
              event: "play",
              action: function() {
                eI.play(fI)
              }
            }), fI
          }
          if (AI && !SI.ty) return LI || eI._loadQueue("play"), SI._id;
          eI._webAudio && aI._autoResume();
          var GI = Math.max(0, SI._seek > 0 ? SI._seek : eI._sprite[II][0] / 1e3),
            uI = Math.max(0, (eI._sprite[II][0] + eI._sprite[II][1]) / 1e3 - GI),
            yI = 1e3 * uI / Math.abs(SI._rate),
            TI = eI._sprite[II][0] / 1e3,
            HI = (eI._sprite[II][0] + eI._sprite[II][1]) / 1e3;
          SI._sprite = II, SI._ended = !1;
          var vI = function() {
            SI.ty = !1, SI._seek = GI, SI._start = TI, SI._stop = HI, SI._loop = !(!SI._loop && !eI._sprite[II][2])
          };
          if (!(GI >= HI)) {
            var cI = SI._node;
            if (eI._webAudio) {
              var JI = function() {
                eI._playLock = !1, vI(), eI._refreshBuffer(SI);
                var II = SI._muted || eI._muted ? 0 : SI._volume;
                cI.gain.setValueAtTime(II, aI.ctx.currentTime), SI._playStart = aI.ctx.currentTime, "undefined" === typeof cI.bufferSource.start ? SI._loop ? cI.bufferSource.noteGrainOn(0, GI, 86400) : cI.bufferSource.noteGrainOn(0, GI, uI) : SI._loop ? cI.bufferSource.start(0, GI, 86400) : cI.bufferSource.start(0, GI, uI), yI !== 1 / 0 && (eI._endTimers[SI._id] = setTimeout(eI._ended.bind(eI, SI), yI)), LI || setTimeout((function() {
                  eI._emit("play", SI._id), eI._loadQueue()
                }), 0)
              };
              "running" === aI.state && "interrupted" !== aI.ctx.state ? JI() : (eI._playLock = !0, eI.once("resume", JI), eI._clearTimer(SI._id))
            } else {
              var BI = function() {
                cI.currentTime = GI, cI.muted = SI._muted || eI._muted || aI._muted || cI.muted, cI.volume = SI._volume * aI.volume(), cI.playbackRate = SI._rate;
                try {
                  var AI = cI.play();
                  if (AI && "undefined" !== typeof Promise && (AI instanceof Promise || "function" === typeof AI.then) ? (eI._playLock = !0, vI(), AI.then((function() {
                      eI._playLock = !1, cI._unlocked = !0, LI ? eI._loadQueue() : eI._emit("play", SI._id)
                    })).catch((function() {
                      eI._playLock = !1, eI._emit("playerror", SI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), SI._ended = !0, SI.ty = !0
                    }))) : LI || (eI._playLock = !1, vI(), eI._emit("play", SI._id)), cI.playbackRate = SI._rate, cI.paused) return void eI._emit("playerror", SI._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== II || SI._loop ? eI._endTimers[SI._id] = setTimeout(eI._ended.bind(eI, SI), yI) : (eI._endTimers[SI._id] = function() {
                    eI._ended(SI), cI.removeEventListener("ended", eI._endTimers[SI._id], !1)
                  }, cI.addEventListener("ended", eI._endTimers[SI._id], !1))
                } catch (XI) {
                  eI._emit("playerror", SI._id, XI)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === cI.src && (cI.src = eI._src, cI.load());
              var hI = window && window.ejecta || !cI.readyState && aI._navigator.isCocoonJS;
              if (cI.readyState >= 3 || hI) BI();
              else {
                eI._playLock = !0, eI._state = "loading";
                var pI = function() {
                  eI._state = "loaded", BI(), cI.removeEventListener(aI._canPlayEvent, pI, !1)
                };
                cI.addEventListener(aI._canPlayEvent, pI, !1), eI._clearTimer(SI._id)
              }
            }
            return SI._id
          }
          eI._ended(SI)
        },
        pause: function(II) {
          var LI = this;
          if ("loaded" !== LI._state || LI._playLock) return LI._queue.push({
            event: "pause",
            action: function() {
              LI.pause(II)
            }
          }), LI;
          for (var eI = LI._getSoundIds(II), AI = 0; AI < eI.length; AI++) {
            LI._clearTimer(eI[AI]);
            var XI = LI._soundById(eI[AI]);
            if (XI && !XI.ty && (XI._seek = LI.seek(eI[AI]), XI._rateSeek = 0, XI.ty = !0, LI._stopFade(eI[AI]), XI._node))
              if (LI._webAudio) {
                if (!XI._node.bufferSource) continue;
                "undefined" === typeof XI._node.bufferSource.stop ? XI._node.bufferSource.noteOff(0) : XI._node.bufferSource.stop(0), LI._cleanBuffer(XI._node)
              } else isNaN(XI._node.duration) && XI._node.duration !== 1 / 0 || XI._node.pause();
            arguments[1] || LI._emit("pause", XI ? XI._id : null)
          }
          return LI
        },
        stop: function(II, LI) {
          var eI = this;
          if ("loaded" !== eI._state || eI._playLock) return eI._queue.push({
            event: "stop",
            action: function() {
              eI.stop(II)
            }
          }), eI;
          for (var AI = eI._getSoundIds(II), XI = 0; XI < AI.length; XI++) {
            eI._clearTimer(AI[XI]);
            var aI = eI._soundById(AI[XI]);
            aI && (aI._seek = aI._start || 0, aI._rateSeek = 0, aI.ty = !0, aI._ended = !0, eI._stopFade(AI[XI]), aI._node && (eI._webAudio ? aI._node.bufferSource && ("undefined" === typeof aI._node.bufferSource.stop ? aI._node.bufferSource.noteOff(0) : aI._node.bufferSource.stop(0), eI._cleanBuffer(aI._node)) : isNaN(aI._node.duration) && aI._node.duration !== 1 / 0 || (aI._node.currentTime = aI._start || 0, aI._node.pause(), aI._node.duration === 1 / 0 && eI._clearSound(aI._node))), LI || eI._emit("stop", aI._id))
          }
          return eI
        },
        mute: function(II, LI) {
          var eI = this;
          if ("loaded" !== eI._state || eI._playLock) return eI._queue.push({
            event: "mute",
            action: function() {
              eI.mute(II, LI)
            }
          }), eI;
          if ("undefined" === typeof LI) {
            if ("boolean" !== typeof II) return eI._muted;
            eI._muted = II
          }
          for (var AI = eI._getSoundIds(LI), XI = 0; XI < AI.length; XI++) {
            var KI = eI._soundById(AI[XI]);
            KI && (KI._muted = II, KI._interval && eI._stopFade(KI._id), eI._webAudio && KI._node ? KI._node.gain.setValueAtTime(II ? 0 : KI._volume, aI.ctx.currentTime) : KI._node && (KI._node.muted = !!aI._muted || II), eI._emit("mute", KI._id))
          }
          return eI
        },
        volume: function() {
          var II, LI, eI, AI = this,
            XI = arguments;
          if (0 === XI.length) return AI._volume;
          if (1 === XI.length || 2 === XI.length && "undefined" === typeof XI[1] ? AI._getSoundIds().indexOf(XI[0]) >= 0 ? LI = parseInt(XI[0], 10) : II = parseFloat(XI[0]) : XI.length >= 2 && (II = parseFloat(XI[0]), LI = parseInt(XI[1], 10)), !("undefined" !== typeof II && II >= 0 && II <= 1)) return (eI = LI ? AI._soundById(LI) : AI._sounds[0]) ? eI._volume : 0;
          if ("loaded" !== AI._state || AI._playLock) return AI._queue.push({
            event: "volume",
            action: function() {
              AI.volume.apply(AI, XI)
            }
          }), AI;
          "undefined" === typeof LI && (AI._volume = II), LI = AI._getSoundIds(LI);
          for (var KI = 0; KI < LI.length; KI++)(eI = AI._soundById(LI[KI])) && (eI._volume = II, XI[2] || AI._stopFade(LI[KI]), AI._webAudio && eI._node && !eI._muted ? eI._node.gain.setValueAtTime(II, aI.ctx.currentTime) : eI._node && !eI._muted && (eI._node.volume = II * aI.volume()), AI._emit("volume", eI._id));
          return AI
        },
        fade: function(II, LI, eI, AI) {
          var XI = this;
          if ("loaded" !== XI._state || XI._playLock) return XI._queue.push({
            event: "fade",
            action: function() {
              XI.fade(II, LI, eI, AI)
            }
          }), XI;
          II = Math.min(Math.max(0, parseFloat(II)), 1), LI = Math.min(Math.max(0, parseFloat(LI)), 1), eI = parseFloat(eI), XI.volume(II, AI);
          for (var KI = XI._getSoundIds(AI), SI = 0; SI < KI.length; SI++) {
            var fI = XI._soundById(KI[SI]);
            if (fI) {
              if (AI || XI._stopFade(KI[SI]), XI._webAudio && !fI._muted) {
                var GI = aI.ctx.currentTime,
                  uI = GI + eI / 1e3;
                fI._volume = II, fI._node.gain.setValueAtTime(II, GI), fI._node.gain.linearRampToValueAtTime(LI, uI)
              }
              XI._startFadeInterval(fI, II, LI, eI, KI[SI], "undefined" === typeof AI)
            }
          }
          return XI
        },
        _startFadeInterval: function(II, LI, eI, AI, XI, aI) {
          var KI = this,
            SI = LI,
            fI = eI - LI,
            GI = Math.abs(fI / .01),
            uI = Math.max(4, GI > 0 ? AI / GI : AI),
            yI = Date.now();
          II._fadeTo = eI, II._interval = setInterval((function() {
            var XI = (Date.now() - yI) / AI;
            yI = Date.now(), SI += fI * XI, SI = Math.round(100 * SI) / 100, SI = fI < 0 ? Math.max(eI, SI) : Math.min(eI, SI), KI._webAudio ? II._volume = SI : KI.volume(SI, II._id, !0), aI && (KI._volume = SI), (eI < LI && SI <= eI || eI > LI && SI >= eI) && (clearInterval(II._interval), II._interval = null, II._fadeTo = null, KI.volume(eI, II._id), KI._emit("fade", II._id))
          }), uI)
        },
        _stopFade: function(II) {
          var LI = this,
            eI = LI._soundById(II);
          return eI && eI._interval && (LI._webAudio && eI._node.gain.cancelScheduledValues(aI.ctx.currentTime), clearInterval(eI._interval), eI._interval = null, LI.volume(eI._fadeTo, II), eI._fadeTo = null, LI._emit("fade", II)), LI
        },
        loop: function() {
          var II, LI, eI, AI = this,
            XI = arguments;
          if (0 === XI.length) return AI._loop;
          if (1 === XI.length) {
            if ("boolean" !== typeof XI[0]) return !!(eI = AI._soundById(parseInt(XI[0], 10))) && eI._loop;
            II = XI[0], AI._loop = II
          } else 2 === XI.length && (II = XI[0], LI = parseInt(XI[1], 10));
          for (var aI = AI._getSoundIds(LI), KI = 0; KI < aI.length; KI++)(eI = AI._soundById(aI[KI])) && (eI._loop = II, AI._webAudio && eI._node && eI._node.bufferSource && (eI._node.bufferSource.loop = II, II && (eI._node.bufferSource.loopStart = eI._start || 0, eI._node.bufferSource.loopEnd = eI._stop, AI.playing(aI[KI]) && (AI.pause(aI[KI], !0), AI.play(aI[KI], !0)))));
          return AI
        },
        rate: function() {
          var II, LI, eI, AI = this,
            XI = arguments;
          if (0 === XI.length) LI = AI._sounds[0]._id;
          else if (1 === XI.length) {
            AI._getSoundIds().indexOf(XI[0]) >= 0 ? LI = parseInt(XI[0], 10) : II = parseFloat(XI[0])
          } else 2 === XI.length && (II = parseFloat(XI[0]), LI = parseInt(XI[1], 10));
          if ("number" !== typeof II) return (eI = AI._soundById(LI)) ? eI._rate : AI._rate;
          if ("loaded" !== AI._state || AI._playLock) return AI._queue.push({
            event: "rate",
            action: function() {
              AI.rate.apply(AI, XI)
            }
          }), AI;
          "undefined" === typeof LI && (AI._rate = II), LI = AI._getSoundIds(LI);
          for (var KI = 0; KI < LI.length; KI++)
            if (eI = AI._soundById(LI[KI])) {
              AI.playing(LI[KI]) && (eI._rateSeek = AI.seek(LI[KI]), eI._playStart = AI._webAudio ? aI.ctx.currentTime : eI._playStart), eI._rate = II, AI._webAudio && eI._node && eI._node.bufferSource ? eI._node.bufferSource.playbackRate.setValueAtTime(II, aI.ctx.currentTime) : eI._node && (eI._node.playbackRate = II);
              var SI = AI.seek(LI[KI]),
                fI = 1e3 * ((AI._sprite[eI._sprite][0] + AI._sprite[eI._sprite][1]) / 1e3 - SI) / Math.abs(eI._rate);
              !AI._endTimers[LI[KI]] && eI.ty || (AI._clearTimer(LI[KI]), AI._endTimers[LI[KI]] = setTimeout(AI._ended.bind(AI, eI), fI)), AI._emit("rate", eI._id)
            } return AI
        },
        seek: function() {
          var II, LI, eI = this,
            AI = arguments;
          if (0 === AI.length) eI._sounds.length && (LI = eI._sounds[0]._id);
          else if (1 === AI.length) {
            eI._getSoundIds().indexOf(AI[0]) >= 0 ? LI = parseInt(AI[0], 10) : eI._sounds.length && (LI = eI._sounds[0]._id, II = parseFloat(AI[0]))
          } else 2 === AI.length && (II = parseFloat(AI[0]), LI = parseInt(AI[1], 10));
          if ("undefined" === typeof LI) return 0;
          if ("number" === typeof II && ("loaded" !== eI._state || eI._playLock)) return eI._queue.push({
            event: "seek",
            action: function() {
              eI.seek.apply(eI, AI)
            }
          }), eI;
          var XI = eI._soundById(LI);
          if (XI) {
            if (!("number" === typeof II && II >= 0)) {
              if (eI._webAudio) {
                var KI = eI.playing(LI) ? aI.ctx.currentTime - XI._playStart : 0,
                  SI = XI._rateSeek ? XI._rateSeek - XI._seek : 0;
                return XI._seek + (SI + KI * Math.abs(XI._rate))
              }
              return XI._node.currentTime
            }
            var fI = eI.playing(LI);
            fI && eI.pause(LI, !0), XI._seek = II, XI._ended = !1, eI._clearTimer(LI), eI._webAudio || !XI._node || isNaN(XI._node.duration) || (XI._node.currentTime = II);
            var GI = function() {
              fI && eI.play(LI, !0), eI._emit("seek", LI)
            };
            if (fI && !eI._webAudio) {
              var uI = function() {
                eI._playLock ? setTimeout(uI, 0) : GI()
              };
              setTimeout(uI, 0)
            } else GI()
          }
          return eI
        },
        playing: function(II) {
          var LI = this;
          if ("number" === typeof II) {
            var eI = LI._soundById(II);
            return !!eI && !eI.ty
          }
          for (var AI = 0; AI < LI._sounds.length; AI++)
            if (!LI._sounds[AI].ty) return !0;
          return !1
        },
        duration: function(II) {
          var LI = this,
            eI = LI._duration,
            AI = LI._soundById(II);
          return AI && (eI = LI._sprite[AI._sprite][1] / 1e3), eI
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var II = this, LI = II._sounds, eI = 0; eI < LI.length; eI++) LI[eI].ty || II.stop(LI[eI]._id), II._webAudio || (II._clearSound(LI[eI]._node), LI[eI]._node.removeEventListener("error", LI[eI]._errorFn, !1), LI[eI]._node.removeEventListener(aI._canPlayEvent, LI[eI]._loadFn, !1), LI[eI]._node.removeEventListener("ended", LI[eI]._endFn, !1), aI._releaseHtml5Audio(LI[eI]._node)), delete LI[eI]._node, II._clearTimer(LI[eI]._id);
          var AI = aI._howls.indexOf(II);
          AI >= 0 && aI._howls.splice(AI, 1);
          var XI = !0;
          for (eI = 0; eI < aI._howls.length; eI++)
            if (aI._howls[eI]._src === II._src || II._src.indexOf(aI._howls[eI]._src) >= 0) {
              XI = !1;
              break
            } return fI && XI && delete fI[II._src], aI.noAudio = !1, II._state = "unloaded", II._sounds = [], II = null, null
        },
        on: function(II, LI, eI, AI) {
          var XI = this["_on" + II];
          return "function" === typeof LI && XI.push(AI ? {
            id: eI,
            ly: LI,
            once: AI
          } : {
            id: eI,
            ly: LI
          }), this
        },
        off: function(II, LI, eI) {
          var AI = this,
            XI = AI["_on" + II],
            aI = 0;
          if ("number" === typeof LI && (eI = LI, LI = null), LI || eI)
            for (aI = 0; aI < XI.length; aI++) {
              var KI = eI === XI[aI].id;
              if (LI === XI[aI].ly && KI || !LI && KI) {
                XI.splice(aI, 1);
                break
              }
            } else if (II) AI["_on" + II] = [];
            else {
              var SI = Object.keys(AI);
              for (aI = 0; aI < SI.length; aI++) 0 === SI[aI].indexOf("_on") && Array.isArray(AI[SI[aI]]) && (AI[SI[aI]] = [])
            } return AI
        },
        once: function(II, LI, eI) {
          return this.on(II, LI, eI, 1), this
        },
        _emit: function(II, LI, eI) {
          for (var AI = this, XI = AI["_on" + II], aI = XI.length - 1; aI >= 0; aI--) XI[aI].id && XI[aI].id !== LI && "load" !== II || (setTimeout(function(II) {
            II.call(this, LI, eI)
          }.bind(AI, XI[aI].ly), 0), XI[aI].once && AI.off(II, XI[aI].ly, XI[aI].id));
          return AI._loadQueue(II), AI
        },
        _loadQueue: function(II) {
          var LI = this;
          if (LI._queue.length > 0) {
            var eI = LI._queue[0];
            eI.event === II && (LI._queue.shift(), LI._loadQueue()), II || eI.action()
          }
          return LI
        },
        _ended: function(II) {
          var LI = this,
            eI = II._sprite;
          if (!LI._webAudio && II._node && !II._node.paused && !II._node.ended && II._node.currentTime < II._stop) return setTimeout(LI._ended.bind(LI, II), 100), LI;
          var AI = !(!II._loop && !LI._sprite[eI][2]);
          if (LI._emit("end", II._id), !LI._webAudio && AI && LI.stop(II._id, !0).play(II._id), LI._webAudio && AI) {
            LI._emit("play", II._id), II._seek = II._start || 0, II._rateSeek = 0, II._playStart = aI.ctx.currentTime;
            var XI = 1e3 * (II._stop - II._start) / Math.abs(II._rate);
            LI._endTimers[II._id] = setTimeout(LI._ended.bind(LI, II), XI)
          }
          return LI._webAudio && !AI && (II.ty = !0, II._ended = !0, II._seek = II._start || 0, II._rateSeek = 0, LI._clearTimer(II._id), LI._cleanBuffer(II._node), aI._autoSuspend()), LI._webAudio || AI || LI.stop(II._id, !0), LI
        },
        _clearTimer: function(II) {
          var LI = this;
          if (LI._endTimers[II]) {
            if ("function" !== typeof LI._endTimers[II]) clearTimeout(LI._endTimers[II]);
            else {
              var eI = LI._soundById(II);
              eI && eI._node && eI._node.removeEventListener("ended", LI._endTimers[II], !1)
            }
            delete LI._endTimers[II]
          }
          return LI
        },
        _soundById: function(II) {
          for (var LI = this, eI = 0; eI < LI._sounds.length; eI++)
            if (II === LI._sounds[eI]._id) return LI._sounds[eI];
          return null
        },
        _inactiveSound: function() {
          var II = this;
          II._drain();
          for (var LI = 0; LI < II._sounds.length; LI++)
            if (II._sounds[LI]._ended) return II._sounds[LI].reset();
          return new SI(II)
        },
        _drain: function() {
          var II = this,
            LI = II._pool,
            eI = 0,
            AI = 0;
          if (!(II._sounds.length < LI)) {
            for (AI = 0; AI < II._sounds.length; AI++) II._sounds[AI]._ended && eI++;
            for (AI = II._sounds.length - 1; AI >= 0; AI--) {
              if (eI <= LI) return;
              II._sounds[AI]._ended && (II._webAudio && II._sounds[AI]._node && II._sounds[AI]._node.disconnect(0), II._sounds.splice(AI, 1), eI--)
            }
          }
        },
        _getSoundIds: function(II) {
          if ("undefined" === typeof II) {
            for (var LI = [], eI = 0; eI < this._sounds.length; eI++) LI.push(this._sounds[eI]._id);
            return LI
          }
          return [II]
        },
        _refreshBuffer: function(II) {
          return II._node.bufferSource = aI.ctx.createBufferSource(), II._node.bufferSource.buffer = fI[this._src], II._panner ? II._node.bufferSource.connect(II._panner) : II._node.bufferSource.connect(II._node), II._node.bufferSource.loop = II._loop, II._loop && (II._node.bufferSource.loopStart = II._start || 0, II._node.bufferSource.loopEnd = II._stop || 0), II._node.bufferSource.playbackRate.setValueAtTime(II._rate, aI.ctx.currentTime), this
        },
        _cleanBuffer: function(II) {
          var LI = aI._navigator && aI._navigator.vendor.indexOf("Apple") >= 0;
          if (aI._scratchBuffer && II.bufferSource && (II.bufferSource.onended = null, II.bufferSource.disconnect(0), LI)) try {
            II.bufferSource.buffer = aI._scratchBuffer
          } catch (eI) {}
          return II.bufferSource = null, this
        },
        _clearSound: function(II) {
          /MSIE |Trident\//.test(aI._navigator && aI._navigator.userAgent) || (II.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var SI = function(II) {
        this._parent = II, this.init()
      };
      SI.prototype = {
        init: function() {
          var II = this,
            LI = II._parent;
          return II._muted = LI._muted, II._loop = LI._loop, II._volume = LI._volume, II._rate = LI._rate, II._seek = 0, II.ty = !0, II._ended = !0, II._sprite = "__default", II._id = ++aI._counter, LI._sounds.push(II), II.create(), II
        },
        create: function() {
          var II = this,
            LI = II._parent,
            eI = aI._muted || II._muted || II._parent._muted ? 0 : II._volume;
          return LI._webAudio ? (II._node = "undefined" === typeof aI.ctx.createGain ? aI.ctx.createGainNode() : aI.ctx.createGain(), II._node.gain.setValueAtTime(eI, aI.ctx.currentTime), II._node.paused = !0, II._node.connect(aI.masterGain)) : aI.noAudio || (II._node = aI._obtainHtml5Audio(), II._errorFn = II._errorListener.bind(II), II._node.addEventListener("error", II._errorFn, !1), II._loadFn = II._loadListener.bind(II), II._node.addEventListener(aI._canPlayEvent, II._loadFn, !1), II._endFn = II._endListener.bind(II), II._node.addEventListener("ended", II._endFn, !1), II._node.src = LI._src, II._node.preload = !0 === LI._preload ? "auto" : LI._preload, II._node.volume = eI * aI.volume(), II._node.load()), II
        },
        reset: function() {
          var II = this,
            LI = II._parent;
          return II._muted = LI._muted, II._loop = LI._loop, II._volume = LI._volume, II._rate = LI._rate, II._seek = 0, II._rateSeek = 0, II.ty = !0, II._ended = !0, II._sprite = "__default", II._id = ++aI._counter, II
        },
        _errorListener: function() {
          var II = this;
          II._parent._emit("loaderror", II._id, II._node.error ? II._node.error.code : 0), II._node.removeEventListener("error", II._errorFn, !1)
        },
        _loadListener: function() {
          var II = this,
            LI = II._parent;
          LI._duration = Math.ceil(10 * II._node.duration) / 10, 0 === Object.keys(LI._sprite).length && (LI._sprite = {
            __default: [0, 1e3 * LI._duration]
          }), "loaded" !== LI._state && (LI._state = "loaded", LI._emit("load"), LI._loadQueue()), II._node.removeEventListener(aI._canPlayEvent, II._loadFn, !1)
        },
        _endListener: function() {
          var II = this,
            LI = II._parent;
          LI._duration === 1 / 0 && (LI._duration = Math.ceil(10 * II._node.duration) / 10, LI._sprite.__default[1] === 1 / 0 && (LI._sprite.__default[1] = 1e3 * LI._duration), LI._ended(II)), II._node.removeEventListener("ended", II._endFn, !1)
        }
      };
      var fI = {},
        GI = function(II) {
          var LI = II._src;
          if (fI[LI]) return II._duration = fI[LI].duration, void TI(II);
          if (/^data:[^;]+;base64,/.test(LI)) {
            for (var eI = atob(LI.split(",")[1]), AI = new Uint8Array(eI.length), XI = 0; XI < eI.length; ++XI) AI[XI] = eI.charCodeAt(XI);
            yI(AI.buffer, II)
          } else {
            var aI = new XMLHttpRequest;
            aI.open(II._xhr.method, LI, !0), aI.withCredentials = II._xhr.withCredentials, aI.responseType = "arraybuffer", II._xhr.headers && Object.keys(II._xhr.headers).forEach((function(LI) {
              aI.setRequestHeader(LI, II._xhr.headers[LI])
            })), aI.onload = function() {
              var LI = (aI.status + "")[0];
              "0" === LI || "2" === LI || "3" === LI ? yI(aI.response, II) : II._emit("loaderror", null, "Failed loading audio file with status: " + aI.status + ".")
            }, aI.onerror = function() {
              II._webAudio && (II._html5 = !0, II._webAudio = !1, II._sounds = [], delete fI[LI], II.load())
            }, uI(aI)
          }
        },
        uI = function(II) {
          try {
            II.send()
          } catch (LI) {
            II.onerror()
          }
        },
        yI = function(II, LI) {
          var eI = function() {
              LI._emit("loaderror", null, "Decoding audio data failed.")
            },
            AI = function(II) {
              II && LI._sounds.length > 0 ? (fI[LI._src] = II, TI(LI, II)) : eI()
            };
          "undefined" !== typeof Promise && 1 === aI.ctx.decodeAudioData.length ? aI.ctx.decodeAudioData(II).then(AI).catch(eI) : aI.ctx.decodeAudioData(II, AI, eI)
        },
        TI = function(II, LI) {
          LI && !II._duration && (II._duration = LI.duration), 0 === Object.keys(II._sprite).length && (II._sprite = {
            __default: [0, 1e3 * II._duration]
          }), "loaded" !== II._state && (II._state = "loaded", II._emit("load"), II._loadQueue())
        },
        HI = function() {
          if (aI.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? aI.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? aI.ctx = new webkitAudioContext : aI.usingWebAudio = !1
            } catch (XI) {
              aI.usingWebAudio = !1
            }
            aI.ctx || (aI.usingWebAudio = !1);
            var II = /iP(hone|od|ad)/.test(aI._navigator && aI._navigator.platform),
              LI = aI._navigator && aI._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              eI = LI ? parseInt(LI[1], 10) : null;
            if (II && eI && eI < 9) {
              var AI = /safari/.test(aI._navigator && aI._navigator.userAgent.toLowerCase());
              aI._navigator && !AI && (aI.usingWebAudio = !1)
            }
            aI.usingWebAudio && (aI.masterGain = "undefined" === typeof aI.ctx.createGain ? aI.ctx.createGainNode() : aI.ctx.createGain(), aI.masterGain.gain.setValueAtTime(aI._muted ? 0 : aI._volume, aI.ctx.currentTime), aI.masterGain.connect(aI.ctx.destination)), aI._setup()
          }
        };
      void 0 === (AI = function() {
        return {
          Howler: aI,
          Howl: KI
        }
      }.apply(LI, [])) || (II.exports = AI), LI.Howler = aI, LI.Howl = KI, "undefined" !== typeof eI.g ? (eI.g.HowlerGlobal = XI, eI.g.Howler = aI, eI.g.Howl = KI, eI.g.Sound = SI) : "undefined" !== typeof window && (window.HowlerGlobal = XI, window.Howler = aI, window.Howl = KI, window.Sound = SI)
    }(),
    function() {
      var II;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(II) {
        var LI = this;
        if (!LI.ctx || !LI.ctx.listener) return LI;
        for (var eI = LI._howls.length - 1; eI >= 0; eI--) LI._howls[eI].stereo(II);
        return LI
      }, HowlerGlobal.prototype.pos = function(II, LI, eI) {
        var AI = this;
        return AI.ctx && AI.ctx.listener ? (LI = "number" !== typeof LI ? AI._pos[1] : LI, eI = "number" !== typeof eI ? AI._pos[2] : eI, "number" !== typeof II ? AI._pos : (AI._pos = [II, LI, eI], "undefined" !== typeof AI.ctx.listener.positionX ? (AI.ctx.listener.positionX.setTargetAtTime(AI._pos[0], Howler.ctx.currentTime, .1), AI.ctx.listener.positionY.setTargetAtTime(AI._pos[1], Howler.ctx.currentTime, .1), AI.ctx.listener.positionZ.setTargetAtTime(AI._pos[2], Howler.ctx.currentTime, .1)) : AI.ctx.listener.setPosition(AI._pos[0], AI._pos[1], AI._pos[2]), AI)) : AI
      }, HowlerGlobal.prototype.orientation = function(II, LI, eI, AI, XI, aI) {
        var KI = this;
        if (!KI.ctx || !KI.ctx.listener) return KI;
        var SI = KI._orientation;
        return LI = "number" !== typeof LI ? SI[1] : LI, eI = "number" !== typeof eI ? SI[2] : eI, AI = "number" !== typeof AI ? SI[3] : AI, XI = "number" !== typeof XI ? SI[4] : XI, aI = "number" !== typeof aI ? SI[5] : aI, "number" !== typeof II ? SI : (KI._orientation = [II, LI, eI, AI, XI, aI], "undefined" !== typeof KI.ctx.listener.forwardX ? (KI.ctx.listener.forwardX.setTargetAtTime(II, Howler.ctx.currentTime, .1), KI.ctx.listener.forwardY.setTargetAtTime(LI, Howler.ctx.currentTime, .1), KI.ctx.listener.forwardZ.setTargetAtTime(eI, Howler.ctx.currentTime, .1), KI.ctx.listener.upX.setTargetAtTime(AI, Howler.ctx.currentTime, .1), KI.ctx.listener.upY.setTargetAtTime(XI, Howler.ctx.currentTime, .1), KI.ctx.listener.upZ.setTargetAtTime(aI, Howler.ctx.currentTime, .1)) : KI.ctx.listener.setOrientation(II, LI, eI, AI, XI, aI), KI)
      }, Howl.prototype.init = (II = Howl.prototype.init, function(LI) {
        var eI = this;
        return eI._orientation = LI.orientation || [1, 0, 0], eI._stereo = LI.stereo || null, eI._pos = LI.pos || null, eI._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof LI.coneInnerAngle ? LI.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof LI.coneOuterAngle ? LI.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof LI.coneOuterGain ? LI.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof LI.distanceModel ? LI.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof LI.maxDistance ? LI.maxDistance : 1e4,
          panningModel: "undefined" !== typeof LI.panningModel ? LI.panningModel : "HRTF",
          refDistance: "undefined" !== typeof LI.refDistance ? LI.refDistance : 1,
          rolloffFactor: "undefined" !== typeof LI.rolloffFactor ? LI.rolloffFactor : 1
        }, eI._onstereo = LI.onstereo ? [{
          ly: LI.onstereo
        }] : [], eI._onpos = LI.onpos ? [{
          ly: LI.onpos
        }] : [], eI._onorientation = LI.onorientation ? [{
          ly: LI.onorientation
        }] : [], II.call(this, LI)
      }), Howl.prototype.stereo = function(II, eI) {
        var AI = this;
        if (!AI._webAudio) return AI;
        if ("loaded" !== AI._state) return AI._queue.push({
          event: "stereo",
          action: function() {
            AI.stereo(II, eI)
          }
        }), AI;
        var XI = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof eI) {
          if ("number" !== typeof II) return AI._stereo;
          AI._stereo = II, AI._pos = [II, 0, 0]
        }
        for (var aI = AI._getSoundIds(eI), KI = 0; KI < aI.length; KI++) {
          var SI = AI._soundById(aI[KI]);
          if (SI) {
            if ("number" !== typeof II) return SI._stereo;
            SI._stereo = II, SI._pos = [II, 0, 0], SI._node && (SI._pannerAttr.panningModel = "equalpower", SI._panner && SI._panner.pan || LI(SI, XI), "spatial" === XI ? "undefined" !== typeof SI._panner.positionX ? (SI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), SI._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), SI._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : SI._panner.setPosition(II, 0, 0) : SI._panner.pan.setValueAtTime(II, Howler.ctx.currentTime)), AI._emit("stereo", SI._id)
          }
        }
        return AI
      }, Howl.prototype.pos = function(II, eI, AI, XI) {
        var aI = this;
        if (!aI._webAudio) return aI;
        if ("loaded" !== aI._state) return aI._queue.push({
          event: "pos",
          action: function() {
            aI.pos(II, eI, AI, XI)
          }
        }), aI;
        if (eI = "number" !== typeof eI ? 0 : eI, AI = "number" !== typeof AI ? -.5 : AI, "undefined" === typeof XI) {
          if ("number" !== typeof II) return aI._pos;
          aI._pos = [II, eI, AI]
        }
        for (var KI = aI._getSoundIds(XI), SI = 0; SI < KI.length; SI++) {
          var fI = aI._soundById(KI[SI]);
          if (fI) {
            if ("number" !== typeof II) return fI._pos;
            fI._pos = [II, eI, AI], fI._node && (fI._panner && !fI._panner.pan || LI(fI, "spatial"), "undefined" !== typeof fI._panner.positionX ? (fI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime), fI._panner.positionY.setValueAtTime(eI, Howler.ctx.currentTime), fI._panner.positionZ.setValueAtTime(AI, Howler.ctx.currentTime)) : fI._panner.setPosition(II, eI, AI)), aI._emit("pos", fI._id)
          }
        }
        return aI
      }, Howl.prototype.orientation = function(II, eI, AI, XI) {
        var aI = this;
        if (!aI._webAudio) return aI;
        if ("loaded" !== aI._state) return aI._queue.push({
          event: "orientation",
          action: function() {
            aI.orientation(II, eI, AI, XI)
          }
        }), aI;
        if (eI = "number" !== typeof eI ? aI._orientation[1] : eI, AI = "number" !== typeof AI ? aI._orientation[2] : AI, "undefined" === typeof XI) {
          if ("number" !== typeof II) return aI._orientation;
          aI._orientation = [II, eI, AI]
        }
        for (var KI = aI._getSoundIds(XI), SI = 0; SI < KI.length; SI++) {
          var fI = aI._soundById(KI[SI]);
          if (fI) {
            if ("number" !== typeof II) return fI._orientation;
            fI._orientation = [II, eI, AI], fI._node && (fI._panner || (fI._pos || (fI._pos = aI._pos || [0, 0, -.5]), LI(fI, "spatial")), "undefined" !== typeof fI._panner.orientationX ? (fI._panner.orientationX.setValueAtTime(II, Howler.ctx.currentTime), fI._panner.orientationY.setValueAtTime(eI, Howler.ctx.currentTime), fI._panner.orientationZ.setValueAtTime(AI, Howler.ctx.currentTime)) : fI._panner.setOrientation(II, eI, AI)), aI._emit("orientation", fI._id)
          }
        }
        return aI
      }, Howl.prototype.pannerAttr = function() {
        var II, eI, AI, XI = this,
          aI = arguments;
        if (!XI._webAudio) return XI;
        if (0 === aI.length) return XI._pannerAttr;
        if (1 === aI.length) {
          if ("object" !== typeof aI[0]) return (AI = XI._soundById(parseInt(aI[0], 10))) ? AI._pannerAttr : XI._pannerAttr;
          II = aI[0], "undefined" === typeof eI && (II.pannerAttr || (II.pannerAttr = {
            coneInnerAngle: II.coneInnerAngle,
            coneOuterAngle: II.coneOuterAngle,
            coneOuterGain: II.coneOuterGain,
            distanceModel: II.distanceModel,
            maxDistance: II.maxDistance,
            refDistance: II.refDistance,
            rolloffFactor: II.rolloffFactor,
            panningModel: II.panningModel
          }), XI._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof II.pannerAttr.coneInnerAngle ? II.pannerAttr.coneInnerAngle : XI._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof II.pannerAttr.coneOuterAngle ? II.pannerAttr.coneOuterAngle : XI._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof II.pannerAttr.coneOuterGain ? II.pannerAttr.coneOuterGain : XI._coneOuterGain,
            distanceModel: "undefined" !== typeof II.pannerAttr.distanceModel ? II.pannerAttr.distanceModel : XI._distanceModel,
            maxDistance: "undefined" !== typeof II.pannerAttr.maxDistance ? II.pannerAttr.maxDistance : XI._maxDistance,
            refDistance: "undefined" !== typeof II.pannerAttr.refDistance ? II.pannerAttr.refDistance : XI._refDistance,
            rolloffFactor: "undefined" !== typeof II.pannerAttr.rolloffFactor ? II.pannerAttr.rolloffFactor : XI._rolloffFactor,
            panningModel: "undefined" !== typeof II.pannerAttr.panningModel ? II.pannerAttr.panningModel : XI._panningModel
          })
        } else 2 === aI.length && (II = aI[0], eI = parseInt(aI[1], 10));
        for (var KI = XI._getSoundIds(eI), SI = 0; SI < KI.length; SI++)
          if (AI = XI._soundById(KI[SI])) {
            var fI = AI._pannerAttr;
            fI = {
              coneInnerAngle: "undefined" !== typeof II.coneInnerAngle ? II.coneInnerAngle : fI.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof II.coneOuterAngle ? II.coneOuterAngle : fI.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof II.coneOuterGain ? II.coneOuterGain : fI.coneOuterGain,
              distanceModel: "undefined" !== typeof II.distanceModel ? II.distanceModel : fI.distanceModel,
              maxDistance: "undefined" !== typeof II.maxDistance ? II.maxDistance : fI.maxDistance,
              refDistance: "undefined" !== typeof II.refDistance ? II.refDistance : fI.refDistance,
              rolloffFactor: "undefined" !== typeof II.rolloffFactor ? II.rolloffFactor : fI.rolloffFactor,
              panningModel: "undefined" !== typeof II.panningModel ? II.panningModel : fI.panningModel
            };
            var GI = AI._panner;
            GI ? (GI.coneInnerAngle = fI.coneInnerAngle, GI.coneOuterAngle = fI.coneOuterAngle, GI.coneOuterGain = fI.coneOuterGain, GI.distanceModel = fI.distanceModel, GI.maxDistance = fI.maxDistance, GI.refDistance = fI.refDistance, GI.rolloffFactor = fI.rolloffFactor, GI.panningModel = fI.panningModel) : (AI._pos || (AI._pos = XI._pos || [0, 0, -.5]), LI(AI, "spatial"))
          } return XI
      }, Sound.prototype.init = function(II) {
        return function() {
          var LI = this,
            eI = LI._parent;
          LI._orientation = eI._orientation, LI._stereo = eI._stereo, LI._pos = eI._pos, LI._pannerAttr = eI._pannerAttr, II.call(this), LI._stereo ? eI.stereo(LI._stereo) : LI._pos && eI.pos(LI._pos[0], LI._pos[1], LI._pos[2], LI._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(II) {
        return function() {
          var LI = this,
            eI = LI._parent;
          return LI._orientation = eI._orientation, LI._stereo = eI._stereo, LI._pos = eI._pos, LI._pannerAttr = eI._pannerAttr, LI._stereo ? eI.stereo(LI._stereo) : LI._pos ? eI.pos(LI._pos[0], LI._pos[1], LI._pos[2], LI._id) : LI._panner && (LI._panner.disconnect(0), LI._panner = void 0, eI._refreshBuffer(LI)), II.call(this)
        }
      }(Sound.prototype.reset);
      var LI = function(II, LI) {
        "spatial" === (LI = LI || "spatial") ? (II._panner = Howler.ctx.createPanner(), II._panner.coneInnerAngle = II._pannerAttr.coneInnerAngle, II._panner.coneOuterAngle = II._pannerAttr.coneOuterAngle, II._panner.coneOuterGain = II._pannerAttr.coneOuterGain, II._panner.distanceModel = II._pannerAttr.distanceModel, II._panner.maxDistance = II._pannerAttr.maxDistance, II._panner.refDistance = II._pannerAttr.refDistance, II._panner.rolloffFactor = II._pannerAttr.rolloffFactor, II._panner.panningModel = II._pannerAttr.panningModel, "undefined" !== typeof II._panner.positionX ? (II._panner.positionX.setValueAtTime(II._pos[0], Howler.ctx.currentTime), II._panner.positionY.setValueAtTime(II._pos[1], Howler.ctx.currentTime), II._panner.positionZ.setValueAtTime(II._pos[2], Howler.ctx.currentTime)) : II._panner.setPosition(II._pos[0], II._pos[1], II._pos[2]), "undefined" !== typeof II._panner.orientationX ? (II._panner.orientationX.setValueAtTime(II._orientation[0], Howler.ctx.currentTime), II._panner.orientationY.setValueAtTime(II._orientation[1], Howler.ctx.currentTime), II._panner.orientationZ.setValueAtTime(II._orientation[2], Howler.ctx.currentTime)) : II._panner.setOrientation(II._orientation[0], II._orientation[1], II._orientation[2])) : (II._panner = Howler.ctx.createStereoPanner(), II._panner.pan.setValueAtTime(II._stereo, Howler.ctx.currentTime)), II._panner.connect(II._node), II.ty || II._parent.pause(II._id, !0).play(II._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);