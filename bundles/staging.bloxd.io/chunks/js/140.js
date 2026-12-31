/*! For license information please see emduab.140.c5d608fc.chunk.js.LICENSE.txt */
export const id = 140;
export const ids = [140];
export const modules = {
  8739: (UU, pU, aU) => {
    var EU;
    ! function() {
      var cU = function() {
        this.init()
      };
      cU.prototype = {
        init: function() {
          var UU = this || XU;
          return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, UU.masterGain = null, UU.noAudio = !1, UU.usingWebAudio = !0, UU.autoSuspend = !0, UU.ctx = null, UU.autoUnlock = !0, UU._setup(), UU
        },
        volume: function(UU) {
          var pU = this || XU;
          if (UU = parseFloat(UU), pU.ctx || nU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
            if (pU._volume = UU, pU._muted) return pU;
            pU.usingWebAudio && pU.masterGain.gain.setValueAtTime(UU, XU.ctx.currentTime);
            for (var aU = 0; aU < pU._howls.length; aU++)
              if (!pU._howls[aU]._webAudio)
                for (var EU = pU._howls[aU]._getSoundIds(), cU = 0; cU < EU.length; cU++) {
                  var dU = pU._howls[aU]._soundById(EU[cU]);
                  dU && dU._node && (dU._node.volume = dU._volume * UU)
                }
            return pU
          }
          return pU._volume
        },
        mute: function(UU) {
          var pU = this || XU;
          pU.ctx || nU(), pU._muted = UU, pU.usingWebAudio && pU.masterGain.gain.setValueAtTime(UU ? 0 : pU._volume, XU.ctx.currentTime);
          for (var aU = 0; aU < pU._howls.length; aU++)
            if (!pU._howls[aU]._webAudio)
              for (var EU = pU._howls[aU]._getSoundIds(), cU = 0; cU < EU.length; cU++) {
                var dU = pU._howls[aU]._soundById(EU[cU]);
                dU && dU._node && (dU._node.muted = !!UU || dU._muted)
              }
          return pU
        },
        stop: function() {
          for (var UU = this || XU, pU = 0; pU < UU._howls.length; pU++) UU._howls[pU].stop();
          return UU
        },
        unload: function() {
          for (var UU = this || XU, pU = UU._howls.length - 1; pU >= 0; pU--) UU._howls[pU].unload();
          return UU.usingWebAudio && UU.ctx && "undefined" !== typeof UU.ctx.close && (UU.ctx.close(), UU.ctx = null, nU()), UU
        },
        codecs: function(UU) {
          return (this || XU)._codecs[UU.replace(/^x-/, "")]
        },
        _setup: function() {
          var UU = this || XU;
          if (UU.state = UU.ctx && UU.ctx.state || "suspended", UU._autoSuspend(), !UU.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (UU._canPlayEvent = "canplay")
            } catch (pU) {
              UU.noAudio = !0
            } else UU.noAudio = !0;
          try {
            (new Audio).muted && (UU.noAudio = !0)
          } catch (pU) {}
          return UU.noAudio || UU._setupCodecs(), UU
        },
        _setupCodecs: function() {
          var UU = this || XU,
            pU = null;
          try {
            pU = "undefined" !== typeof Audio ? new Audio : null
          } catch (DU) {
            return UU
          }
          if (!pU || "function" !== typeof pU.canPlayType) return UU;
          var aU = pU.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            EU = UU._navigator ? UU._navigator.userAgent : "",
            cU = EU.match(/OPR\/([0-6].)/g),
            dU = cU && parseInt(cU[0].split("/")[1], 10) < 33,
            HU = -1 !== EU.indexOf("Safari") && -1 === EU.indexOf("Chrome"),
            sU = EU.match(/Version\/(.*?) /),
            hU = HU && sU && parseInt(sU[1], 10) < 15;
          return UU._codecs = {
            mp3: !(dU || !aU && !pU.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!aU,
            opus: !!pU.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!pU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!pU.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(pU.canPlayType('audio/wav; codecs="1"') || pU.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!pU.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!pU.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(pU.canPlayType("audio/x-m4a;") || pU.canPlayType("audio/m4a;") || pU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(pU.canPlayType("audio/x-m4b;") || pU.canPlayType("audio/m4b;") || pU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(pU.canPlayType("audio/x-mp4;") || pU.canPlayType("audio/mp4;") || pU.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(hU || !pU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(hU || !pU.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!pU.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(pU.canPlayType("audio/x-flac;") || pU.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, UU
        },
        _unlockAudio: function() {
          var UU = this || XU;
          if (!UU._audioUnlocked && UU.ctx) {
            UU._audioUnlocked = !1, UU.autoUnlock = !1, UU._mobileUnloaded || 44100 === UU.ctx.sampleRate || (UU._mobileUnloaded = !0, UU.unload()), UU._scratchBuffer = UU.ctx.createBuffer(1, 1, 22050);
            var pU = function(aU) {
              for (; UU._html5AudioPool.length < UU.html5PoolSize;) try {
                var EU = new Audio;
                EU._unlocked = !0, UU._releaseHtml5Audio(EU)
              } catch (aU) {
                UU.noAudio = !0;
                break
              }
              for (var cU = 0; cU < UU._howls.length; cU++)
                if (!UU._howls[cU]._webAudio)
                  for (var XU = UU._howls[cU]._getSoundIds(), dU = 0; dU < XU.length; dU++) {
                    var HU = UU._howls[cU]._soundById(XU[dU]);
                    HU && HU._node && !HU._node._unlocked && (HU._node._unlocked = !0, HU._node.load())
                  }
              UU._autoResume();
              var sU = UU.ctx.createBufferSource();
              sU.buffer = UU._scratchBuffer, sU.connect(UU.ctx.destination), "undefined" === typeof sU.start ? sU.noteOn(0) : sU.start(0), "function" === typeof UU.ctx.resume && UU.ctx.resume(), sU.onended = function() {
                sU.disconnect(0), UU._audioUnlocked = !0, document.removeEventListener("touchstart", pU, !0), document.removeEventListener("touchend", pU, !0), document.removeEventListener("click", pU, !0), document.removeEventListener("keydown", pU, !0);
                for (var aU = 0; aU < UU._howls.length; aU++) UU._howls[aU]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", pU, !0), document.addEventListener("touchend", pU, !0), document.addEventListener("click", pU, !0), document.addEventListener("keydown", pU, !0), UU
          }
        },
        _obtainHtml5Audio: function() {
          var UU = this || XU;
          if (UU._html5AudioPool.length) return UU._html5AudioPool.pop();
          var pU = (new Audio).play();
          return pU && "undefined" !== typeof Promise && (pU instanceof Promise || "function" === typeof pU.then) && pU.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(UU) {
          var pU = this || XU;
          return UU._unlocked && pU._html5AudioPool.push(UU), pU
        },
        _autoSuspend: function() {
          var UU = this;
          if (UU.autoSuspend && UU.ctx && "undefined" !== typeof UU.ctx.suspend && XU.usingWebAudio) {
            for (var pU = 0; pU < UU._howls.length; pU++)
              if (UU._howls[pU]._webAudio)
                for (var aU = 0; aU < UU._howls[pU]._sounds.length; aU++)
                  if (!UU._howls[pU]._sounds[aU]._paused) return UU;
            return UU._suspendTimer && clearTimeout(UU._suspendTimer), UU._suspendTimer = setTimeout((function() {
              if (UU.autoSuspend) {
                UU._suspendTimer = null, UU.state = "suspending";
                var pU = function() {
                  UU.state = "suspended", UU._resumeAfterSuspend && (delete UU._resumeAfterSuspend, UU._autoResume())
                };
                UU.ctx.suspend().then(pU, pU)
              }
            }), 3e4), UU
          }
        },
        _autoResume: function() {
          var UU = this;
          if (UU.ctx && "undefined" !== typeof UU.ctx.resume && XU.usingWebAudio) return "running" === UU.state && "interrupted" !== UU.ctx.state && UU._suspendTimer ? (clearTimeout(UU._suspendTimer), UU._suspendTimer = null) : "suspended" === UU.state || "running" === UU.state && "interrupted" === UU.ctx.state ? (UU.ctx.resume().then((function() {
            UU.state = "running";
            for (var pU = 0; pU < UU._howls.length; pU++) UU._howls[pU]._emit("resume")
          })), UU._suspendTimer && (clearTimeout(UU._suspendTimer), UU._suspendTimer = null)) : "suspending" === UU.state && (UU._resumeAfterSuspend = !0), UU
        }
      };
      var XU = new cU,
        dU = function(UU) {
          UU.src && 0 !== UU.src.length ? this.init(UU) : console.error("An array of source files must be passed with any new Howl.")
        };
      dU.prototype = {
        init: function(UU) {
          var pU = this;
          return XU.ctx || nU(), pU._autoplay = UU.autoplay || !1, pU._format = "string" !== typeof UU.format ? UU.format : [UU.format], pU._html5 = UU.html5 || !1, pU._muted = UU.mute || !1, pU._loop = UU.loop || !1, pU._pool = UU.pool || 5, pU._preload = "boolean" !== typeof UU.preload && "metadata" !== UU.preload || UU.preload, pU._rate = UU.rate || 1, pU._sprite = UU.sprite || {}, pU._src = "string" !== typeof UU.src ? UU.src : [UU.src], pU._volume = void 0 !== UU.volume ? UU.volume : 1, pU._xhr = {
            method: UU.xhr && UU.xhr.method ? UU.xhr.method : "GET",
            headers: UU.xhr && UU.xhr.headers ? UU.xhr.headers : null,
            withCredentials: !(!UU.xhr || !UU.xhr.withCredentials) && UU.xhr.withCredentials
          }, pU._duration = 0, pU._state = "unloaded", pU._sounds = [], pU._endTimers = {}, pU._queue = [], pU._playLock = !1, pU._onend = UU.onend ? [{
            fn: UU.onend
          }] : [], pU._onfade = UU.onfade ? [{
            fn: UU.onfade
          }] : [], pU._onload = UU.onload ? [{
            fn: UU.onload
          }] : [], pU._onloaderror = UU.onloaderror ? [{
            fn: UU.onloaderror
          }] : [], pU._onplayerror = UU.onplayerror ? [{
            fn: UU.onplayerror
          }] : [], pU._onpause = UU.onpause ? [{
            fn: UU.onpause
          }] : [], pU._onplay = UU.onplay ? [{
            fn: UU.onplay
          }] : [], pU._onstop = UU.onstop ? [{
            fn: UU.onstop
          }] : [], pU._onmute = UU.onmute ? [{
            fn: UU.onmute
          }] : [], pU._onvolume = UU.onvolume ? [{
            fn: UU.onvolume
          }] : [], pU._onrate = UU.onrate ? [{
            fn: UU.onrate
          }] : [], pU._onseek = UU.onseek ? [{
            fn: UU.onseek
          }] : [], pU._onunlock = UU.onunlock ? [{
            fn: UU.onunlock
          }] : [], pU._onresume = [], pU._webAudio = XU.usingWebAudio && !pU._html5, "undefined" !== typeof XU.ctx && XU.ctx && XU.autoUnlock && XU._unlockAudio(), XU._howls.push(pU), pU._autoplay && pU._queue.push({
            event: "play",
            action: function() {
              pU.play()
            }
          }), pU._preload && "none" !== pU._preload && pU.load(), pU
        },
        load: function() {
          var UU = this,
            pU = null;
          if (XU.noAudio) UU._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof UU._src && (UU._src = [UU._src]);
            for (var aU = 0; aU < UU._src.length; aU++) {
              var EU, cU;
              if (UU._format && UU._format[aU]) EU = UU._format[aU];
              else {
                if ("string" !== typeof(cU = UU._src[aU])) {
                  UU._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(EU = /^data:audio\/([^;,]+);/i.exec(cU)) || (EU = /\.([^.]+)$/.exec(cU.split("?", 1)[0])), EU && (EU = EU[1].toLowerCase())
              }
              if (EU || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), EU && XU.codecs(EU)) {
                pU = UU._src[aU];
                break
              }
            }
            if (pU) return UU._src = pU, UU._state = "loading", "https:" === window.location.protocol && "http:" === pU.slice(0, 5) && (UU._html5 = !0, UU._webAudio = !1), new HU(UU), UU._webAudio && hU(UU), UU;
            UU._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(UU, pU) {
          var aU = this,
            EU = null;
          if ("number" === typeof UU) EU = UU, UU = null;
          else {
            if ("string" === typeof UU && "loaded" === aU._state && !aU._sprite[UU]) return null;
            if ("undefined" === typeof UU && (UU = "__default", !aU._playLock)) {
              for (var cU = 0, dU = 0; dU < aU._sounds.length; dU++) aU._sounds[dU]._paused && !aU._sounds[dU]._ended && (cU++, EU = aU._sounds[dU]._id);
              1 === cU ? UU = null : EU = null
            }
          }
          var HU = EU ? aU._soundById(EU) : aU._inactiveSound();
          if (!HU) return null;
          if (EU && !UU && (UU = HU._sprite || "__default"), "loaded" !== aU._state) {
            HU._sprite = UU, HU._ended = !1;
            var sU = HU._id;
            return aU._queue.push({
              event: "play",
              action: function() {
                aU.play(sU)
              }
            }), sU
          }
          if (EU && !HU._paused) return pU || aU._loadQueue("play"), HU._id;
          aU._webAudio && XU._autoResume();
          var hU = Math.max(0, HU._seek > 0 ? HU._seek : aU._sprite[UU][0] / 1e3),
            DU = Math.max(0, (aU._sprite[UU][0] + aU._sprite[UU][1]) / 1e3 - hU),
            vU = 1e3 * DU / Math.abs(HU._rate),
            AU = aU._sprite[UU][0] / 1e3,
            nU = (aU._sprite[UU][0] + aU._sprite[UU][1]) / 1e3;
          HU._sprite = UU, HU._ended = !1;
          var MU = function() {
            HU._paused = !1, HU._seek = hU, HU._start = AU, HU._stop = nU, HU._loop = !(!HU._loop && !aU._sprite[UU][2])
          };
          if (!(hU >= nU)) {
            var KU = HU._node;
            if (aU._webAudio) {
              var VU = function() {
                aU._playLock = !1, MU(), aU._refreshBuffer(HU);
                var UU = HU._muted || aU._muted ? 0 : HU._volume;
                KU.gain.setValueAtTime(UU, XU.ctx.currentTime), HU._playStart = XU.ctx.currentTime, "undefined" === typeof KU.bufferSource.start ? HU._loop ? KU.bufferSource.noteGrainOn(0, hU, 86400) : KU.bufferSource.noteGrainOn(0, hU, DU) : HU._loop ? KU.bufferSource.start(0, hU, 86400) : KU.bufferSource.start(0, hU, DU), vU !== 1 / 0 && (aU._endTimers[HU._id] = setTimeout(aU._ended.bind(aU, HU), vU)), pU || setTimeout((function() {
                  aU._emit("play", HU._id), aU._loadQueue()
                }), 0)
              };
              "running" === XU.state && "interrupted" !== XU.ctx.state ? VU() : (aU._playLock = !0, aU.once("resume", VU), aU._clearTimer(HU._id))
            } else {
              var bU = function() {
                KU.currentTime = hU, KU.muted = HU._muted || aU._muted || XU._muted || KU.muted, KU.volume = HU._volume * XU.volume(), KU.playbackRate = HU._rate;
                try {
                  var EU = KU.play();
                  if (EU && "undefined" !== typeof Promise && (EU instanceof Promise || "function" === typeof EU.then) ? (aU._playLock = !0, MU(), EU.then((function() {
                      aU._playLock = !1, KU._unlocked = !0, pU ? aU._loadQueue() : aU._emit("play", HU._id)
                    })).catch((function() {
                      aU._playLock = !1, aU._emit("playerror", HU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), HU._ended = !0, HU._paused = !0
                    }))) : pU || (aU._playLock = !1, MU(), aU._emit("play", HU._id)), KU.playbackRate = HU._rate, KU.paused) return void aU._emit("playerror", HU._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== UU || HU._loop ? aU._endTimers[HU._id] = setTimeout(aU._ended.bind(aU, HU), vU) : (aU._endTimers[HU._id] = function() {
                    aU._ended(HU), KU.removeEventListener("ended", aU._endTimers[HU._id], !1)
                  }, KU.addEventListener("ended", aU._endTimers[HU._id], !1))
                } catch (cU) {
                  aU._emit("playerror", HU._id, cU)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === KU.src && (KU.src = aU._src, KU.load());
              var CU = window && window.ejecta || !KU.readyState && XU._navigator.isCocoonJS;
              if (KU.readyState >= 3 || CU) bU();
              else {
                aU._playLock = !0, aU._state = "loading";
                var rU = function() {
                  aU._state = "loaded", bU(), KU.removeEventListener(XU._canPlayEvent, rU, !1)
                };
                KU.addEventListener(XU._canPlayEvent, rU, !1), aU._clearTimer(HU._id)
              }
            }
            return HU._id
          }
          aU._ended(HU)
        },
        pause: function(UU) {
          var pU = this;
          if ("loaded" !== pU._state || pU._playLock) return pU._queue.push({
            event: "pause",
            action: function() {
              pU.pause(UU)
            }
          }), pU;
          for (var aU = pU._getSoundIds(UU), EU = 0; EU < aU.length; EU++) {
            pU._clearTimer(aU[EU]);
            var cU = pU._soundById(aU[EU]);
            if (cU && !cU._paused && (cU._seek = pU.seek(aU[EU]), cU._rateSeek = 0, cU._paused = !0, pU._stopFade(aU[EU]), cU._node))
              if (pU._webAudio) {
                if (!cU._node.bufferSource) continue;
                "undefined" === typeof cU._node.bufferSource.stop ? cU._node.bufferSource.noteOff(0) : cU._node.bufferSource.stop(0), pU._cleanBuffer(cU._node)
              } else isNaN(cU._node.duration) && cU._node.duration !== 1 / 0 || cU._node.pause();
            arguments[1] || pU._emit("pause", cU ? cU._id : null)
          }
          return pU
        },
        stop: function(UU, pU) {
          var aU = this;
          if ("loaded" !== aU._state || aU._playLock) return aU._queue.push({
            event: "stop",
            action: function() {
              aU.stop(UU)
            }
          }), aU;
          for (var EU = aU._getSoundIds(UU), cU = 0; cU < EU.length; cU++) {
            aU._clearTimer(EU[cU]);
            var XU = aU._soundById(EU[cU]);
            XU && (XU._seek = XU._start || 0, XU._rateSeek = 0, XU._paused = !0, XU._ended = !0, aU._stopFade(EU[cU]), XU._node && (aU._webAudio ? XU._node.bufferSource && ("undefined" === typeof XU._node.bufferSource.stop ? XU._node.bufferSource.noteOff(0) : XU._node.bufferSource.stop(0), aU._cleanBuffer(XU._node)) : isNaN(XU._node.duration) && XU._node.duration !== 1 / 0 || (XU._node.currentTime = XU._start || 0, XU._node.pause(), XU._node.duration === 1 / 0 && aU._clearSound(XU._node))), pU || aU._emit("stop", XU._id))
          }
          return aU
        },
        mute: function(UU, pU) {
          var aU = this;
          if ("loaded" !== aU._state || aU._playLock) return aU._queue.push({
            event: "mute",
            action: function() {
              aU.mute(UU, pU)
            }
          }), aU;
          if ("undefined" === typeof pU) {
            if ("boolean" !== typeof UU) return aU._muted;
            aU._muted = UU
          }
          for (var EU = aU._getSoundIds(pU), cU = 0; cU < EU.length; cU++) {
            var dU = aU._soundById(EU[cU]);
            dU && (dU._muted = UU, dU._interval && aU._stopFade(dU._id), aU._webAudio && dU._node ? dU._node.gain.setValueAtTime(UU ? 0 : dU._volume, XU.ctx.currentTime) : dU._node && (dU._node.muted = !!XU._muted || UU), aU._emit("mute", dU._id))
          }
          return aU
        },
        volume: function() {
          var UU, pU, aU, EU = this,
            cU = arguments;
          if (0 === cU.length) return EU._volume;
          if (1 === cU.length || 2 === cU.length && "undefined" === typeof cU[1] ? EU._getSoundIds().indexOf(cU[0]) >= 0 ? pU = parseInt(cU[0], 10) : UU = parseFloat(cU[0]) : cU.length >= 2 && (UU = parseFloat(cU[0]), pU = parseInt(cU[1], 10)), !("undefined" !== typeof UU && UU >= 0 && UU <= 1)) return (aU = pU ? EU._soundById(pU) : EU._sounds[0]) ? aU._volume : 0;
          if ("loaded" !== EU._state || EU._playLock) return EU._queue.push({
            event: "volume",
            action: function() {
              EU.volume.apply(EU, cU)
            }
          }), EU;
          "undefined" === typeof pU && (EU._volume = UU), pU = EU._getSoundIds(pU);
          for (var dU = 0; dU < pU.length; dU++)(aU = EU._soundById(pU[dU])) && (aU._volume = UU, cU[2] || EU._stopFade(pU[dU]), EU._webAudio && aU._node && !aU._muted ? aU._node.gain.setValueAtTime(UU, XU.ctx.currentTime) : aU._node && !aU._muted && (aU._node.volume = UU * XU.volume()), EU._emit("volume", aU._id));
          return EU
        },
        fade: function(UU, pU, aU, EU) {
          var cU = this;
          if ("loaded" !== cU._state || cU._playLock) return cU._queue.push({
            event: "fade",
            action: function() {
              cU.fade(UU, pU, aU, EU)
            }
          }), cU;
          UU = Math.min(Math.max(0, parseFloat(UU)), 1), pU = Math.min(Math.max(0, parseFloat(pU)), 1), aU = parseFloat(aU), cU.volume(UU, EU);
          for (var dU = cU._getSoundIds(EU), HU = 0; HU < dU.length; HU++) {
            var sU = cU._soundById(dU[HU]);
            if (sU) {
              if (EU || cU._stopFade(dU[HU]), cU._webAudio && !sU._muted) {
                var hU = XU.ctx.currentTime,
                  DU = hU + aU / 1e3;
                sU._volume = UU, sU._node.gain.setValueAtTime(UU, hU), sU._node.gain.linearRampToValueAtTime(pU, DU)
              }
              cU._startFadeInterval(sU, UU, pU, aU, dU[HU], "undefined" === typeof EU)
            }
          }
          return cU
        },
        _startFadeInterval: function(UU, pU, aU, EU, cU, XU) {
          var dU = this,
            HU = pU,
            sU = aU - pU,
            hU = Math.abs(sU / .01),
            DU = Math.max(4, hU > 0 ? EU / hU : EU),
            vU = Date.now();
          UU._fadeTo = aU, UU._interval = setInterval((function() {
            var cU = (Date.now() - vU) / EU;
            vU = Date.now(), HU += sU * cU, HU = Math.round(100 * HU) / 100, HU = sU < 0 ? Math.max(aU, HU) : Math.min(aU, HU), dU._webAudio ? UU._volume = HU : dU.volume(HU, UU._id, !0), XU && (dU._volume = HU), (aU < pU && HU <= aU || aU > pU && HU >= aU) && (clearInterval(UU._interval), UU._interval = null, UU._fadeTo = null, dU.volume(aU, UU._id), dU._emit("fade", UU._id))
          }), DU)
        },
        _stopFade: function(UU) {
          var pU = this,
            aU = pU._soundById(UU);
          return aU && aU._interval && (pU._webAudio && aU._node.gain.cancelScheduledValues(XU.ctx.currentTime), clearInterval(aU._interval), aU._interval = null, pU.volume(aU._fadeTo, UU), aU._fadeTo = null, pU._emit("fade", UU)), pU
        },
        loop: function() {
          var UU, pU, aU, EU = this,
            cU = arguments;
          if (0 === cU.length) return EU._loop;
          if (1 === cU.length) {
            if ("boolean" !== typeof cU[0]) return !!(aU = EU._soundById(parseInt(cU[0], 10))) && aU._loop;
            UU = cU[0], EU._loop = UU
          } else 2 === cU.length && (UU = cU[0], pU = parseInt(cU[1], 10));
          for (var XU = EU._getSoundIds(pU), dU = 0; dU < XU.length; dU++)(aU = EU._soundById(XU[dU])) && (aU._loop = UU, EU._webAudio && aU._node && aU._node.bufferSource && (aU._node.bufferSource.loop = UU, UU && (aU._node.bufferSource.loopStart = aU._start || 0, aU._node.bufferSource.loopEnd = aU._stop, EU.playing(XU[dU]) && (EU.pause(XU[dU], !0), EU.play(XU[dU], !0)))));
          return EU
        },
        rate: function() {
          var UU, pU, aU, EU = this,
            cU = arguments;
          if (0 === cU.length) pU = EU._sounds[0]._id;
          else if (1 === cU.length) {
            EU._getSoundIds().indexOf(cU[0]) >= 0 ? pU = parseInt(cU[0], 10) : UU = parseFloat(cU[0])
          } else 2 === cU.length && (UU = parseFloat(cU[0]), pU = parseInt(cU[1], 10));
          if ("number" !== typeof UU) return (aU = EU._soundById(pU)) ? aU._rate : EU._rate;
          if ("loaded" !== EU._state || EU._playLock) return EU._queue.push({
            event: "rate",
            action: function() {
              EU.rate.apply(EU, cU)
            }
          }), EU;
          "undefined" === typeof pU && (EU._rate = UU), pU = EU._getSoundIds(pU);
          for (var dU = 0; dU < pU.length; dU++)
            if (aU = EU._soundById(pU[dU])) {
              EU.playing(pU[dU]) && (aU._rateSeek = EU.seek(pU[dU]), aU._playStart = EU._webAudio ? XU.ctx.currentTime : aU._playStart), aU._rate = UU, EU._webAudio && aU._node && aU._node.bufferSource ? aU._node.bufferSource.playbackRate.setValueAtTime(UU, XU.ctx.currentTime) : aU._node && (aU._node.playbackRate = UU);
              var HU = EU.seek(pU[dU]),
                sU = 1e3 * ((EU._sprite[aU._sprite][0] + EU._sprite[aU._sprite][1]) / 1e3 - HU) / Math.abs(aU._rate);
              !EU._endTimers[pU[dU]] && aU._paused || (EU._clearTimer(pU[dU]), EU._endTimers[pU[dU]] = setTimeout(EU._ended.bind(EU, aU), sU)), EU._emit("rate", aU._id)
            } return EU
        },
        seek: function() {
          var UU, pU, aU = this,
            EU = arguments;
          if (0 === EU.length) aU._sounds.length && (pU = aU._sounds[0]._id);
          else if (1 === EU.length) {
            aU._getSoundIds().indexOf(EU[0]) >= 0 ? pU = parseInt(EU[0], 10) : aU._sounds.length && (pU = aU._sounds[0]._id, UU = parseFloat(EU[0]))
          } else 2 === EU.length && (UU = parseFloat(EU[0]), pU = parseInt(EU[1], 10));
          if ("undefined" === typeof pU) return 0;
          if ("number" === typeof UU && ("loaded" !== aU._state || aU._playLock)) return aU._queue.push({
            event: "seek",
            action: function() {
              aU.seek.apply(aU, EU)
            }
          }), aU;
          var cU = aU._soundById(pU);
          if (cU) {
            if (!("number" === typeof UU && UU >= 0)) {
              if (aU._webAudio) {
                var dU = aU.playing(pU) ? XU.ctx.currentTime - cU._playStart : 0,
                  HU = cU._rateSeek ? cU._rateSeek - cU._seek : 0;
                return cU._seek + (HU + dU * Math.abs(cU._rate))
              }
              return cU._node.currentTime
            }
            var sU = aU.playing(pU);
            sU && aU.pause(pU, !0), cU._seek = UU, cU._ended = !1, aU._clearTimer(pU), aU._webAudio || !cU._node || isNaN(cU._node.duration) || (cU._node.currentTime = UU);
            var hU = function() {
              sU && aU.play(pU, !0), aU._emit("seek", pU)
            };
            if (sU && !aU._webAudio) {
              var DU = function() {
                aU._playLock ? setTimeout(DU, 0) : hU()
              };
              setTimeout(DU, 0)
            } else hU()
          }
          return aU
        },
        playing: function(UU) {
          var pU = this;
          if ("number" === typeof UU) {
            var aU = pU._soundById(UU);
            return !!aU && !aU._paused
          }
          for (var EU = 0; EU < pU._sounds.length; EU++)
            if (!pU._sounds[EU]._paused) return !0;
          return !1
        },
        duration: function(UU) {
          var pU = this,
            aU = pU._duration,
            EU = pU._soundById(UU);
          return EU && (aU = pU._sprite[EU._sprite][1] / 1e3), aU
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var UU = this, pU = UU._sounds, aU = 0; aU < pU.length; aU++) pU[aU]._paused || UU.stop(pU[aU]._id), UU._webAudio || (UU._clearSound(pU[aU]._node), pU[aU]._node.removeEventListener("error", pU[aU]._errorFn, !1), pU[aU]._node.removeEventListener(XU._canPlayEvent, pU[aU]._loadFn, !1), pU[aU]._node.removeEventListener("ended", pU[aU]._endFn, !1), XU._releaseHtml5Audio(pU[aU]._node)), delete pU[aU]._node, UU._clearTimer(pU[aU]._id);
          var EU = XU._howls.indexOf(UU);
          EU >= 0 && XU._howls.splice(EU, 1);
          var cU = !0;
          for (aU = 0; aU < XU._howls.length; aU++)
            if (XU._howls[aU]._src === UU._src || UU._src.indexOf(XU._howls[aU]._src) >= 0) {
              cU = !1;
              break
            } return sU && cU && delete sU[UU._src], XU.noAudio = !1, UU._state = "unloaded", UU._sounds = [], UU = null, null
        },
        on: function(UU, pU, aU, EU) {
          var cU = this["_on" + UU];
          return "function" === typeof pU && cU.push(EU ? {
            id: aU,
            fn: pU,
            once: EU
          } : {
            id: aU,
            fn: pU
          }), this
        },
        off: function(UU, pU, aU) {
          var EU = this,
            cU = EU["_on" + UU],
            XU = 0;
          if ("number" === typeof pU && (aU = pU, pU = null), pU || aU)
            for (XU = 0; XU < cU.length; XU++) {
              var dU = aU === cU[XU].id;
              if (pU === cU[XU].fn && dU || !pU && dU) {
                cU.splice(XU, 1);
                break
              }
            } else if (UU) EU["_on" + UU] = [];
            else {
              var HU = Object.keys(EU);
              for (XU = 0; XU < HU.length; XU++) 0 === HU[XU].indexOf("_on") && Array.isArray(EU[HU[XU]]) && (EU[HU[XU]] = [])
            } return EU
        },
        once: function(UU, pU, aU) {
          return this.on(UU, pU, aU, 1), this
        },
        _emit: function(UU, pU, aU) {
          for (var EU = this, cU = EU["_on" + UU], XU = cU.length - 1; XU >= 0; XU--) cU[XU].id && cU[XU].id !== pU && "load" !== UU || (setTimeout(function(UU) {
            UU.call(this, pU, aU)
          }.bind(EU, cU[XU].fn), 0), cU[XU].once && EU.off(UU, cU[XU].fn, cU[XU].id));
          return EU._loadQueue(UU), EU
        },
        _loadQueue: function(UU) {
          var pU = this;
          if (pU._queue.length > 0) {
            var aU = pU._queue[0];
            aU.event === UU && (pU._queue.shift(), pU._loadQueue()), UU || aU.action()
          }
          return pU
        },
        _ended: function(UU) {
          var pU = this,
            aU = UU._sprite;
          if (!pU._webAudio && UU._node && !UU._node.paused && !UU._node.ended && UU._node.currentTime < UU._stop) return setTimeout(pU._ended.bind(pU, UU), 100), pU;
          var EU = !(!UU._loop && !pU._sprite[aU][2]);
          if (pU._emit("end", UU._id), !pU._webAudio && EU && pU.stop(UU._id, !0).play(UU._id), pU._webAudio && EU) {
            pU._emit("play", UU._id), UU._seek = UU._start || 0, UU._rateSeek = 0, UU._playStart = XU.ctx.currentTime;
            var cU = 1e3 * (UU._stop - UU._start) / Math.abs(UU._rate);
            pU._endTimers[UU._id] = setTimeout(pU._ended.bind(pU, UU), cU)
          }
          return pU._webAudio && !EU && (UU._paused = !0, UU._ended = !0, UU._seek = UU._start || 0, UU._rateSeek = 0, pU._clearTimer(UU._id), pU._cleanBuffer(UU._node), XU._autoSuspend()), pU._webAudio || EU || pU.stop(UU._id, !0), pU
        },
        _clearTimer: function(UU) {
          var pU = this;
          if (pU._endTimers[UU]) {
            if ("function" !== typeof pU._endTimers[UU]) clearTimeout(pU._endTimers[UU]);
            else {
              var aU = pU._soundById(UU);
              aU && aU._node && aU._node.removeEventListener("ended", pU._endTimers[UU], !1)
            }
            delete pU._endTimers[UU]
          }
          return pU
        },
        _soundById: function(UU) {
          for (var pU = this, aU = 0; aU < pU._sounds.length; aU++)
            if (UU === pU._sounds[aU]._id) return pU._sounds[aU];
          return null
        },
        _inactiveSound: function() {
          var UU = this;
          UU._drain();
          for (var pU = 0; pU < UU._sounds.length; pU++)
            if (UU._sounds[pU]._ended) return UU._sounds[pU].reset();
          return new HU(UU)
        },
        _drain: function() {
          var UU = this,
            pU = UU._pool,
            aU = 0,
            EU = 0;
          if (!(UU._sounds.length < pU)) {
            for (EU = 0; EU < UU._sounds.length; EU++) UU._sounds[EU]._ended && aU++;
            for (EU = UU._sounds.length - 1; EU >= 0; EU--) {
              if (aU <= pU) return;
              UU._sounds[EU]._ended && (UU._webAudio && UU._sounds[EU]._node && UU._sounds[EU]._node.disconnect(0), UU._sounds.splice(EU, 1), aU--)
            }
          }
        },
        _getSoundIds: function(UU) {
          if ("undefined" === typeof UU) {
            for (var pU = [], aU = 0; aU < this._sounds.length; aU++) pU.push(this._sounds[aU]._id);
            return pU
          }
          return [UU]
        },
        _refreshBuffer: function(UU) {
          return UU._node.bufferSource = XU.ctx.createBufferSource(), UU._node.bufferSource.buffer = sU[this._src], UU._panner ? UU._node.bufferSource.connect(UU._panner) : UU._node.bufferSource.connect(UU._node), UU._node.bufferSource.loop = UU._loop, UU._loop && (UU._node.bufferSource.loopStart = UU._start || 0, UU._node.bufferSource.loopEnd = UU._stop || 0), UU._node.bufferSource.playbackRate.setValueAtTime(UU._rate, XU.ctx.currentTime), this
        },
        _cleanBuffer: function(UU) {
          var pU = XU._navigator && XU._navigator.vendor.indexOf("Apple") >= 0;
          if (XU._scratchBuffer && UU.bufferSource && (UU.bufferSource.onended = null, UU.bufferSource.disconnect(0), pU)) try {
            UU.bufferSource.buffer = XU._scratchBuffer
          } catch (aU) {}
          return UU.bufferSource = null, this
        },
        _clearSound: function(UU) {
          /MSIE |Trident\//.test(XU._navigator && XU._navigator.userAgent) || (UU.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var HU = function(UU) {
        this._parent = UU, this.init()
      };
      HU.prototype = {
        init: function() {
          var UU = this,
            pU = UU._parent;
          return UU._muted = pU._muted, UU._loop = pU._loop, UU._volume = pU._volume, UU._rate = pU._rate, UU._seek = 0, UU._paused = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++XU._counter, pU._sounds.push(UU), UU.create(), UU
        },
        create: function() {
          var UU = this,
            pU = UU._parent,
            aU = XU._muted || UU._muted || UU._parent._muted ? 0 : UU._volume;
          return pU._webAudio ? (UU._node = "undefined" === typeof XU.ctx.createGain ? XU.ctx.createGainNode() : XU.ctx.createGain(), UU._node.gain.setValueAtTime(aU, XU.ctx.currentTime), UU._node.paused = !0, UU._node.connect(XU.masterGain)) : XU.noAudio || (UU._node = XU._obtainHtml5Audio(), UU._errorFn = UU._errorListener.bind(UU), UU._node.addEventListener("error", UU._errorFn, !1), UU._loadFn = UU._loadListener.bind(UU), UU._node.addEventListener(XU._canPlayEvent, UU._loadFn, !1), UU._endFn = UU._endListener.bind(UU), UU._node.addEventListener("ended", UU._endFn, !1), UU._node.src = pU._src, UU._node.preload = !0 === pU._preload ? "auto" : pU._preload, UU._node.volume = aU * XU.volume(), UU._node.load()), UU
        },
        reset: function() {
          var UU = this,
            pU = UU._parent;
          return UU._muted = pU._muted, UU._loop = pU._loop, UU._volume = pU._volume, UU._rate = pU._rate, UU._seek = 0, UU._rateSeek = 0, UU._paused = !0, UU._ended = !0, UU._sprite = "__default", UU._id = ++XU._counter, UU
        },
        _errorListener: function() {
          var UU = this;
          UU._parent._emit("loaderror", UU._id, UU._node.error ? UU._node.error.code : 0), UU._node.removeEventListener("error", UU._errorFn, !1)
        },
        _loadListener: function() {
          var UU = this,
            pU = UU._parent;
          pU._duration = Math.ceil(10 * UU._node.duration) / 10, 0 === Object.keys(pU._sprite).length && (pU._sprite = {
            __default: [0, 1e3 * pU._duration]
          }), "loaded" !== pU._state && (pU._state = "loaded", pU._emit("load"), pU._loadQueue()), UU._node.removeEventListener(XU._canPlayEvent, UU._loadFn, !1)
        },
        _endListener: function() {
          var UU = this,
            pU = UU._parent;
          pU._duration === 1 / 0 && (pU._duration = Math.ceil(10 * UU._node.duration) / 10, pU._sprite.__default[1] === 1 / 0 && (pU._sprite.__default[1] = 1e3 * pU._duration), pU._ended(UU)), UU._node.removeEventListener("ended", UU._endFn, !1)
        }
      };
      var sU = {},
        hU = function(UU) {
          var pU = UU._src;
          if (sU[pU]) return UU._duration = sU[pU].duration, void AU(UU);
          if (/^data:[^;]+;base64,/.test(pU)) {
            for (var aU = atob(pU.split(",")[1]), EU = new Uint8Array(aU.length), cU = 0; cU < aU.length; ++cU) EU[cU] = aU.charCodeAt(cU);
            vU(EU.buffer, UU)
          } else {
            var XU = new XMLHttpRequest;
            XU.open(UU._xhr.method, pU, !0), XU.withCredentials = UU._xhr.withCredentials, XU.responseType = "arraybuffer", UU._xhr.headers && Object.keys(UU._xhr.headers).forEach((function(pU) {
              XU.setRequestHeader(pU, UU._xhr.headers[pU])
            })), XU.onload = function() {
              var pU = (XU.status + "")[0];
              "0" === pU || "2" === pU || "3" === pU ? vU(XU.response, UU) : UU._emit("loaderror", null, "Failed loading audio file with status: " + XU.status + ".")
            }, XU.onerror = function() {
              UU._webAudio && (UU._html5 = !0, UU._webAudio = !1, UU._sounds = [], delete sU[pU], UU.load())
            }, DU(XU)
          }
        },
        DU = function(UU) {
          try {
            UU.send()
          } catch (pU) {
            UU.onerror()
          }
        },
        vU = function(UU, pU) {
          var aU = function() {
              pU._emit("loaderror", null, "Decoding audio data failed.")
            },
            EU = function(UU) {
              UU && pU._sounds.length > 0 ? (sU[pU._src] = UU, AU(pU, UU)) : aU()
            };
          "undefined" !== typeof Promise && 1 === XU.ctx.decodeAudioData.length ? XU.ctx.decodeAudioData(UU).then(EU).catch(aU) : XU.ctx.decodeAudioData(UU, EU, aU)
        },
        AU = function(UU, pU) {
          pU && !UU._duration && (UU._duration = pU.duration), 0 === Object.keys(UU._sprite).length && (UU._sprite = {
            __default: [0, 1e3 * UU._duration]
          }), "loaded" !== UU._state && (UU._state = "loaded", UU._emit("load"), UU._loadQueue())
        },
        nU = function() {
          if (XU.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? XU.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? XU.ctx = new webkitAudioContext : XU.usingWebAudio = !1
            } catch (cU) {
              XU.usingWebAudio = !1
            }
            XU.ctx || (XU.usingWebAudio = !1);
            var UU = /iP(hone|od|ad)/.test(XU._navigator && XU._navigator.platform),
              pU = XU._navigator && XU._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              aU = pU ? parseInt(pU[1], 10) : null;
            if (UU && aU && aU < 9) {
              var EU = /safari/.test(XU._navigator && XU._navigator.userAgent.toLowerCase());
              XU._navigator && !EU && (XU.usingWebAudio = !1)
            }
            XU.usingWebAudio && (XU.masterGain = "undefined" === typeof XU.ctx.createGain ? XU.ctx.createGainNode() : XU.ctx.createGain(), XU.masterGain.gain.setValueAtTime(XU._muted ? 0 : XU._volume, XU.ctx.currentTime), XU.masterGain.connect(XU.ctx.destination)), XU._setup()
          }
        };
      void 0 === (EU = function() {
        return {
          Howler: XU,
          Howl: dU
        }
      }.apply(pU, [])) || (UU.exports = EU), pU.Howler = XU, pU.Howl = dU, "undefined" !== typeof aU.g ? (aU.g.HowlerGlobal = cU, aU.g.Howler = XU, aU.g.Howl = dU, aU.g.Sound = HU) : "undefined" !== typeof window && (window.HowlerGlobal = cU, window.Howler = XU, window.Howl = dU, window.Sound = HU)
    }(),
    function() {
      var UU;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(UU) {
        var pU = this;
        if (!pU.ctx || !pU.ctx.listener) return pU;
        for (var aU = pU._howls.length - 1; aU >= 0; aU--) pU._howls[aU].stereo(UU);
        return pU
      }, HowlerGlobal.prototype.pos = function(UU, pU, aU) {
        var EU = this;
        return EU.ctx && EU.ctx.listener ? (pU = "number" !== typeof pU ? EU._pos[1] : pU, aU = "number" !== typeof aU ? EU._pos[2] : aU, "number" !== typeof UU ? EU._pos : (EU._pos = [UU, pU, aU], "undefined" !== typeof EU.ctx.listener.positionX ? (EU.ctx.listener.positionX.setTargetAtTime(EU._pos[0], Howler.ctx.currentTime, .1), EU.ctx.listener.positionY.setTargetAtTime(EU._pos[1], Howler.ctx.currentTime, .1), EU.ctx.listener.positionZ.setTargetAtTime(EU._pos[2], Howler.ctx.currentTime, .1)) : EU.ctx.listener.setPosition(EU._pos[0], EU._pos[1], EU._pos[2]), EU)) : EU
      }, HowlerGlobal.prototype.orientation = function(UU, pU, aU, EU, cU, XU) {
        var dU = this;
        if (!dU.ctx || !dU.ctx.listener) return dU;
        var HU = dU._orientation;
        return pU = "number" !== typeof pU ? HU[1] : pU, aU = "number" !== typeof aU ? HU[2] : aU, EU = "number" !== typeof EU ? HU[3] : EU, cU = "number" !== typeof cU ? HU[4] : cU, XU = "number" !== typeof XU ? HU[5] : XU, "number" !== typeof UU ? HU : (dU._orientation = [UU, pU, aU, EU, cU, XU], "undefined" !== typeof dU.ctx.listener.forwardX ? (dU.ctx.listener.forwardX.setTargetAtTime(UU, Howler.ctx.currentTime, .1), dU.ctx.listener.forwardY.setTargetAtTime(pU, Howler.ctx.currentTime, .1), dU.ctx.listener.forwardZ.setTargetAtTime(aU, Howler.ctx.currentTime, .1), dU.ctx.listener.upX.setTargetAtTime(EU, Howler.ctx.currentTime, .1), dU.ctx.listener.upY.setTargetAtTime(cU, Howler.ctx.currentTime, .1), dU.ctx.listener.upZ.setTargetAtTime(XU, Howler.ctx.currentTime, .1)) : dU.ctx.listener.setOrientation(UU, pU, aU, EU, cU, XU), dU)
      }, Howl.prototype.init = (UU = Howl.prototype.init, function(pU) {
        var aU = this;
        return aU._orientation = pU.orientation || [1, 0, 0], aU._stereo = pU.stereo || null, aU._pos = pU.pos || null, aU._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof pU.coneInnerAngle ? pU.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof pU.coneOuterAngle ? pU.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof pU.coneOuterGain ? pU.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof pU.distanceModel ? pU.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof pU.maxDistance ? pU.maxDistance : 1e4,
          panningModel: "undefined" !== typeof pU.panningModel ? pU.panningModel : "HRTF",
          refDistance: "undefined" !== typeof pU.refDistance ? pU.refDistance : 1,
          rolloffFactor: "undefined" !== typeof pU.rolloffFactor ? pU.rolloffFactor : 1
        }, aU._onstereo = pU.onstereo ? [{
          fn: pU.onstereo
        }] : [], aU._onpos = pU.onpos ? [{
          fn: pU.onpos
        }] : [], aU._onorientation = pU.onorientation ? [{
          fn: pU.onorientation
        }] : [], UU.call(this, pU)
      }), Howl.prototype.stereo = function(UU, aU) {
        var EU = this;
        if (!EU._webAudio) return EU;
        if ("loaded" !== EU._state) return EU._queue.push({
          event: "stereo",
          action: function() {
            EU.stereo(UU, aU)
          }
        }), EU;
        var cU = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof aU) {
          if ("number" !== typeof UU) return EU._stereo;
          EU._stereo = UU, EU._pos = [UU, 0, 0]
        }
        for (var XU = EU._getSoundIds(aU), dU = 0; dU < XU.length; dU++) {
          var HU = EU._soundById(XU[dU]);
          if (HU) {
            if ("number" !== typeof UU) return HU._stereo;
            HU._stereo = UU, HU._pos = [UU, 0, 0], HU._node && (HU._pannerAttr.panningModel = "equalpower", HU._panner && HU._panner.pan || pU(HU, cU), "spatial" === cU ? "undefined" !== typeof HU._panner.positionX ? (HU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), HU._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), HU._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : HU._panner.setPosition(UU, 0, 0) : HU._panner.pan.setValueAtTime(UU, Howler.ctx.currentTime)), EU._emit("stereo", HU._id)
          }
        }
        return EU
      }, Howl.prototype.pos = function(UU, aU, EU, cU) {
        var XU = this;
        if (!XU._webAudio) return XU;
        if ("loaded" !== XU._state) return XU._queue.push({
          event: "pos",
          action: function() {
            XU.pos(UU, aU, EU, cU)
          }
        }), XU;
        if (aU = "number" !== typeof aU ? 0 : aU, EU = "number" !== typeof EU ? -.5 : EU, "undefined" === typeof cU) {
          if ("number" !== typeof UU) return XU._pos;
          XU._pos = [UU, aU, EU]
        }
        for (var dU = XU._getSoundIds(cU), HU = 0; HU < dU.length; HU++) {
          var sU = XU._soundById(dU[HU]);
          if (sU) {
            if ("number" !== typeof UU) return sU._pos;
            sU._pos = [UU, aU, EU], sU._node && (sU._panner && !sU._panner.pan || pU(sU, "spatial"), "undefined" !== typeof sU._panner.positionX ? (sU._panner.positionX.setValueAtTime(UU, Howler.ctx.currentTime), sU._panner.positionY.setValueAtTime(aU, Howler.ctx.currentTime), sU._panner.positionZ.setValueAtTime(EU, Howler.ctx.currentTime)) : sU._panner.setPosition(UU, aU, EU)), XU._emit("pos", sU._id)
          }
        }
        return XU
      }, Howl.prototype.orientation = function(UU, aU, EU, cU) {
        var XU = this;
        if (!XU._webAudio) return XU;
        if ("loaded" !== XU._state) return XU._queue.push({
          event: "orientation",
          action: function() {
            XU.orientation(UU, aU, EU, cU)
          }
        }), XU;
        if (aU = "number" !== typeof aU ? XU._orientation[1] : aU, EU = "number" !== typeof EU ? XU._orientation[2] : EU, "undefined" === typeof cU) {
          if ("number" !== typeof UU) return XU._orientation;
          XU._orientation = [UU, aU, EU]
        }
        for (var dU = XU._getSoundIds(cU), HU = 0; HU < dU.length; HU++) {
          var sU = XU._soundById(dU[HU]);
          if (sU) {
            if ("number" !== typeof UU) return sU._orientation;
            sU._orientation = [UU, aU, EU], sU._node && (sU._panner || (sU._pos || (sU._pos = XU._pos || [0, 0, -.5]), pU(sU, "spatial")), "undefined" !== typeof sU._panner.orientationX ? (sU._panner.orientationX.setValueAtTime(UU, Howler.ctx.currentTime), sU._panner.orientationY.setValueAtTime(aU, Howler.ctx.currentTime), sU._panner.orientationZ.setValueAtTime(EU, Howler.ctx.currentTime)) : sU._panner.setOrientation(UU, aU, EU)), XU._emit("orientation", sU._id)
          }
        }
        return XU
      }, Howl.prototype.pannerAttr = function() {
        var UU, aU, EU, cU = this,
          XU = arguments;
        if (!cU._webAudio) return cU;
        if (0 === XU.length) return cU._pannerAttr;
        if (1 === XU.length) {
          if ("object" !== typeof XU[0]) return (EU = cU._soundById(parseInt(XU[0], 10))) ? EU._pannerAttr : cU._pannerAttr;
          UU = XU[0], "undefined" === typeof aU && (UU.pannerAttr || (UU.pannerAttr = {
            coneInnerAngle: UU.coneInnerAngle,
            coneOuterAngle: UU.coneOuterAngle,
            coneOuterGain: UU.coneOuterGain,
            distanceModel: UU.distanceModel,
            maxDistance: UU.maxDistance,
            refDistance: UU.refDistance,
            rolloffFactor: UU.rolloffFactor,
            panningModel: UU.panningModel
          }), cU._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof UU.pannerAttr.coneInnerAngle ? UU.pannerAttr.coneInnerAngle : cU._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof UU.pannerAttr.coneOuterAngle ? UU.pannerAttr.coneOuterAngle : cU._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof UU.pannerAttr.coneOuterGain ? UU.pannerAttr.coneOuterGain : cU._coneOuterGain,
            distanceModel: "undefined" !== typeof UU.pannerAttr.distanceModel ? UU.pannerAttr.distanceModel : cU._distanceModel,
            maxDistance: "undefined" !== typeof UU.pannerAttr.maxDistance ? UU.pannerAttr.maxDistance : cU._maxDistance,
            refDistance: "undefined" !== typeof UU.pannerAttr.refDistance ? UU.pannerAttr.refDistance : cU._refDistance,
            rolloffFactor: "undefined" !== typeof UU.pannerAttr.rolloffFactor ? UU.pannerAttr.rolloffFactor : cU._rolloffFactor,
            panningModel: "undefined" !== typeof UU.pannerAttr.panningModel ? UU.pannerAttr.panningModel : cU._panningModel
          })
        } else 2 === XU.length && (UU = XU[0], aU = parseInt(XU[1], 10));
        for (var dU = cU._getSoundIds(aU), HU = 0; HU < dU.length; HU++)
          if (EU = cU._soundById(dU[HU])) {
            var sU = EU._pannerAttr;
            sU = {
              coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : sU.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : sU.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : sU.coneOuterGain,
              distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : sU.distanceModel,
              maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : sU.maxDistance,
              refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : sU.refDistance,
              rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : sU.rolloffFactor,
              panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : sU.panningModel
            };
            var hU = EU._panner;
            hU ? (hU.coneInnerAngle = sU.coneInnerAngle, hU.coneOuterAngle = sU.coneOuterAngle, hU.coneOuterGain = sU.coneOuterGain, hU.distanceModel = sU.distanceModel, hU.maxDistance = sU.maxDistance, hU.refDistance = sU.refDistance, hU.rolloffFactor = sU.rolloffFactor, hU.panningModel = sU.panningModel) : (EU._pos || (EU._pos = cU._pos || [0, 0, -.5]), pU(EU, "spatial"))
          } return cU
      }, Sound.prototype.init = function(UU) {
        return function() {
          var pU = this,
            aU = pU._parent;
          pU._orientation = aU._orientation, pU._stereo = aU._stereo, pU._pos = aU._pos, pU._pannerAttr = aU._pannerAttr, UU.call(this), pU._stereo ? aU.stereo(pU._stereo) : pU._pos && aU.pos(pU._pos[0], pU._pos[1], pU._pos[2], pU._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(UU) {
        return function() {
          var pU = this,
            aU = pU._parent;
          return pU._orientation = aU._orientation, pU._stereo = aU._stereo, pU._pos = aU._pos, pU._pannerAttr = aU._pannerAttr, pU._stereo ? aU.stereo(pU._stereo) : pU._pos ? aU.pos(pU._pos[0], pU._pos[1], pU._pos[2], pU._id) : pU._panner && (pU._panner.disconnect(0), pU._panner = void 0, aU._refreshBuffer(pU)), UU.call(this)
        }
      }(Sound.prototype.reset);
      var pU = function(UU, pU) {
        "spatial" === (pU = pU || "spatial") ? (UU._panner = Howler.ctx.createPanner(), UU._panner.coneInnerAngle = UU._pannerAttr.coneInnerAngle, UU._panner.coneOuterAngle = UU._pannerAttr.coneOuterAngle, UU._panner.coneOuterGain = UU._pannerAttr.coneOuterGain, UU._panner.distanceModel = UU._pannerAttr.distanceModel, UU._panner.maxDistance = UU._pannerAttr.maxDistance, UU._panner.refDistance = UU._pannerAttr.refDistance, UU._panner.rolloffFactor = UU._pannerAttr.rolloffFactor, UU._panner.panningModel = UU._pannerAttr.panningModel, "undefined" !== typeof UU._panner.positionX ? (UU._panner.positionX.setValueAtTime(UU._pos[0], Howler.ctx.currentTime), UU._panner.positionY.setValueAtTime(UU._pos[1], Howler.ctx.currentTime), UU._panner.positionZ.setValueAtTime(UU._pos[2], Howler.ctx.currentTime)) : UU._panner.setPosition(UU._pos[0], UU._pos[1], UU._pos[2]), "undefined" !== typeof UU._panner.orientationX ? (UU._panner.orientationX.setValueAtTime(UU._orientation[0], Howler.ctx.currentTime), UU._panner.orientationY.setValueAtTime(UU._orientation[1], Howler.ctx.currentTime), UU._panner.orientationZ.setValueAtTime(UU._orientation[2], Howler.ctx.currentTime)) : UU._panner.setOrientation(UU._orientation[0], UU._orientation[1], UU._orientation[2])) : (UU._panner = Howler.ctx.createStereoPanner(), UU._panner.pan.setValueAtTime(UU._stereo, Howler.ctx.currentTime)), UU._panner.connect(UU._node), UU._paused || UU._parent.pause(UU._id, !0).play(UU._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);