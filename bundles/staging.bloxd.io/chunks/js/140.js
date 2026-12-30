/*! For license information please see 1snwdh.140.b7d5d68c.chunk.js.LICENSE.txt */
export const id = 140;
export const ids = [140];
export const modules = {
  8660: (DD, ED, aD) => {
    var cD;
    ! function() {
      var mD = function() {
        this.init()
      };
      mD.prototype = {
        init: function() {
          var DD = this || kD;
          return DD._counter = 1e3, DD._html5AudioPool = [], DD.html5PoolSize = 10, DD._codecs = {}, DD._howls = [], DD._muted = !1, DD._volume = 1, DD._canPlayEvent = "canplaythrough", DD._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, DD.masterGain = null, DD.noAudio = !1, DD.usingWebAudio = !0, DD.autoSuspend = !0, DD.ctx = null, DD.autoUnlock = !0, DD._setup(), DD
        },
        volume: function(DD) {
          var ED = this || kD;
          if (DD = parseFloat(DD), ED.ctx || SD(), "undefined" !== typeof DD && DD >= 0 && DD <= 1) {
            if (ED._volume = DD, ED._muted) return ED;
            ED.usingWebAudio && ED.masterGain.gain.setValueAtTime(DD, kD.ctx.currentTime);
            for (var aD = 0; aD < ED._howls.length; aD++)
              if (!ED._howls[aD]._webAudio)
                for (var cD = ED._howls[aD]._getSoundIds(), mD = 0; mD < cD.length; mD++) {
                  var TD = ED._howls[aD]._soundById(cD[mD]);
                  TD && TD._node && (TD._node.volume = TD._volume * DD)
                }
            return ED
          }
          return ED._volume
        },
        mute: function(DD) {
          var ED = this || kD;
          ED.ctx || SD(), ED._muted = DD, ED.usingWebAudio && ED.masterGain.gain.setValueAtTime(DD ? 0 : ED._volume, kD.ctx.currentTime);
          for (var aD = 0; aD < ED._howls.length; aD++)
            if (!ED._howls[aD]._webAudio)
              for (var cD = ED._howls[aD]._getSoundIds(), mD = 0; mD < cD.length; mD++) {
                var TD = ED._howls[aD]._soundById(cD[mD]);
                TD && TD._node && (TD._node.muted = !!DD || TD._muted)
              }
          return ED
        },
        stop: function() {
          for (var DD = this || kD, ED = 0; ED < DD._howls.length; ED++) DD._howls[ED].stop();
          return DD
        },
        unload: function() {
          for (var DD = this || kD, ED = DD._howls.length - 1; ED >= 0; ED--) DD._howls[ED].unload();
          return DD.usingWebAudio && DD.ctx && "undefined" !== typeof DD.ctx.close && (DD.ctx.close(), DD.ctx = null, SD()), DD
        },
        codecs: function(DD) {
          return (this || kD)._codecs[DD.replace(/^x-/, "")]
        },
        _setup: function() {
          var DD = this || kD;
          if (DD.state = DD.ctx && DD.ctx.state || "suspended", DD._autoSuspend(), !DD.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (DD._canPlayEvent = "canplay")
            } catch (ED) {
              DD.noAudio = !0
            } else DD.noAudio = !0;
          try {
            (new Audio).muted && (DD.noAudio = !0)
          } catch (ED) {}
          return DD.noAudio || DD._setupCodecs(), DD
        },
        _setupCodecs: function() {
          var DD = this || kD,
            ED = null;
          try {
            ED = "undefined" !== typeof Audio ? new Audio : null
          } catch (ID) {
            return DD
          }
          if (!ED || "function" !== typeof ED.canPlayType) return DD;
          var aD = ED.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            cD = DD._navigator ? DD._navigator.userAgent : "",
            mD = cD.match(/OPR\/([0-6].)/g),
            TD = mD && parseInt(mD[0].split("/")[1], 10) < 33,
            vD = -1 !== cD.indexOf("Safari") && -1 === cD.indexOf("Chrome"),
            nD = cD.match(/Version\/(.*?) /),
            sD = vD && nD && parseInt(nD[1], 10) < 15;
          return DD._codecs = {
            mp3: !(TD || !aD && !ED.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!aD,
            opus: !!ED.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ED.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ED.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ED.canPlayType('audio/wav; codecs="1"') || ED.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ED.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ED.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ED.canPlayType("audio/x-m4a;") || ED.canPlayType("audio/m4a;") || ED.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ED.canPlayType("audio/x-m4b;") || ED.canPlayType("audio/m4b;") || ED.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ED.canPlayType("audio/x-mp4;") || ED.canPlayType("audio/mp4;") || ED.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(sD || !ED.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(sD || !ED.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ED.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ED.canPlayType("audio/x-flac;") || ED.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, DD
        },
        _unlockAudio: function() {
          var DD = this || kD;
          if (!DD._audioUnlocked && DD.ctx) {
            DD._audioUnlocked = !1, DD.autoUnlock = !1, DD._mobileUnloaded || 44100 === DD.ctx.sampleRate || (DD._mobileUnloaded = !0, DD.unload()), DD._scratchBuffer = DD.ctx.createBuffer(1, 1, 22050);
            var ED = function(aD) {
              for (; DD._html5AudioPool.length < DD.html5PoolSize;) try {
                var cD = new Audio;
                cD._unlocked = !0, DD._releaseHtml5Audio(cD)
              } catch (aD) {
                DD.noAudio = !0;
                break
              }
              for (var mD = 0; mD < DD._howls.length; mD++)
                if (!DD._howls[mD]._webAudio)
                  for (var kD = DD._howls[mD]._getSoundIds(), TD = 0; TD < kD.length; TD++) {
                    var vD = DD._howls[mD]._soundById(kD[TD]);
                    vD && vD._node && !vD._node._unlocked && (vD._node._unlocked = !0, vD._node.load())
                  }
              DD._autoResume();
              var nD = DD.ctx.createBufferSource();
              nD.buffer = DD._scratchBuffer, nD.connect(DD.ctx.destination), "undefined" === typeof nD.start ? nD.noteOn(0) : nD.start(0), "function" === typeof DD.ctx.resume && DD.ctx.resume(), nD.onended = function() {
                nD.disconnect(0), DD._audioUnlocked = !0, document.removeEventListener("touchstart", ED, !0), document.removeEventListener("touchend", ED, !0), document.removeEventListener("click", ED, !0), document.removeEventListener("keydown", ED, !0);
                for (var aD = 0; aD < DD._howls.length; aD++) DD._howls[aD]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ED, !0), document.addEventListener("touchend", ED, !0), document.addEventListener("click", ED, !0), document.addEventListener("keydown", ED, !0), DD
          }
        },
        _obtainHtml5Audio: function() {
          var DD = this || kD;
          if (DD._html5AudioPool.length) return DD._html5AudioPool.pop();
          var ED = (new Audio).play();
          return ED && "undefined" !== typeof Promise && (ED instanceof Promise || "function" === typeof ED.then) && ED.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(DD) {
          var ED = this || kD;
          return DD._unlocked && ED._html5AudioPool.push(DD), ED
        },
        _autoSuspend: function() {
          var DD = this;
          if (DD.autoSuspend && DD.ctx && "undefined" !== typeof DD.ctx.suspend && kD.usingWebAudio) {
            for (var ED = 0; ED < DD._howls.length; ED++)
              if (DD._howls[ED]._webAudio)
                for (var aD = 0; aD < DD._howls[ED]._sounds.length; aD++)
                  if (!DD._howls[ED]._sounds[aD]._paused) return DD;
            return DD._suspendTimer && clearTimeout(DD._suspendTimer), DD._suspendTimer = setTimeout((function() {
              if (DD.autoSuspend) {
                DD._suspendTimer = null, DD.state = "suspending";
                var ED = function() {
                  DD.state = "suspended", DD._resumeAfterSuspend && (delete DD._resumeAfterSuspend, DD._autoResume())
                };
                DD.ctx.suspend().then(ED, ED)
              }
            }), 3e4), DD
          }
        },
        _autoResume: function() {
          var DD = this;
          if (DD.ctx && "undefined" !== typeof DD.ctx.resume && kD.usingWebAudio) return "running" === DD.state && "interrupted" !== DD.ctx.state && DD._suspendTimer ? (clearTimeout(DD._suspendTimer), DD._suspendTimer = null) : "suspended" === DD.state || "running" === DD.state && "interrupted" === DD.ctx.state ? (DD.ctx.resume().then((function() {
            DD.state = "running";
            for (var ED = 0; ED < DD._howls.length; ED++) DD._howls[ED]._emit("resume")
          })), DD._suspendTimer && (clearTimeout(DD._suspendTimer), DD._suspendTimer = null)) : "suspending" === DD.state && (DD._resumeAfterSuspend = !0), DD
        }
      };
      var kD = new mD,
        TD = function(DD) {
          DD.src && 0 !== DD.src.length ? this.init(DD) : console.error("An array of source files must be passed with any new Howl.")
        };
      TD.prototype = {
        init: function(DD) {
          var ED = this;
          return kD.ctx || SD(), ED._autoplay = DD.autoplay || !1, ED._format = "string" !== typeof DD.format ? DD.format : [DD.format], ED._html5 = DD.html5 || !1, ED._muted = DD.mute || !1, ED._loop = DD.loop || !1, ED._pool = DD.pool || 5, ED._preload = "boolean" !== typeof DD.preload && "metadata" !== DD.preload || DD.preload, ED._rate = DD.rate || 1, ED._sprite = DD.sprite || {}, ED._src = "string" !== typeof DD.src ? DD.src : [DD.src], ED._volume = void 0 !== DD.volume ? DD.volume : 1, ED._xhr = {
            method: DD.xhr && DD.xhr.method ? DD.xhr.method : "GET",
            headers: DD.xhr && DD.xhr.headers ? DD.xhr.headers : null,
            withCredentials: !(!DD.xhr || !DD.xhr.withCredentials) && DD.xhr.withCredentials
          }, ED._duration = 0, ED._state = "unloaded", ED._sounds = [], ED._endTimers = {}, ED._queue = [], ED._playLock = !1, ED._onend = DD.onend ? [{
            fn: DD.onend
          }] : [], ED._onfade = DD.onfade ? [{
            fn: DD.onfade
          }] : [], ED._onload = DD.onload ? [{
            fn: DD.onload
          }] : [], ED._onloaderror = DD.onloaderror ? [{
            fn: DD.onloaderror
          }] : [], ED._onplayerror = DD.onplayerror ? [{
            fn: DD.onplayerror
          }] : [], ED._onpause = DD.onpause ? [{
            fn: DD.onpause
          }] : [], ED._onplay = DD.onplay ? [{
            fn: DD.onplay
          }] : [], ED._onstop = DD.onstop ? [{
            fn: DD.onstop
          }] : [], ED._onmute = DD.onmute ? [{
            fn: DD.onmute
          }] : [], ED._onvolume = DD.onvolume ? [{
            fn: DD.onvolume
          }] : [], ED._onrate = DD.onrate ? [{
            fn: DD.onrate
          }] : [], ED._onseek = DD.onseek ? [{
            fn: DD.onseek
          }] : [], ED._onunlock = DD.onunlock ? [{
            fn: DD.onunlock
          }] : [], ED._onresume = [], ED._webAudio = kD.usingWebAudio && !ED._html5, "undefined" !== typeof kD.ctx && kD.ctx && kD.autoUnlock && kD._unlockAudio(), kD._howls.push(ED), ED._autoplay && ED._queue.push({
            event: "play",
            action: function() {
              ED.play()
            }
          }), ED._preload && "none" !== ED._preload && ED.load(), ED
        },
        load: function() {
          var DD = this,
            ED = null;
          if (kD.noAudio) DD._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof DD._src && (DD._src = [DD._src]);
            for (var aD = 0; aD < DD._src.length; aD++) {
              var cD, mD;
              if (DD._format && DD._format[aD]) cD = DD._format[aD];
              else {
                if ("string" !== typeof(mD = DD._src[aD])) {
                  DD._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(cD = /^data:audio\/([^;,]+);/i.exec(mD)) || (cD = /\.([^.]+)$/.exec(mD.split("?", 1)[0])), cD && (cD = cD[1].toLowerCase())
              }
              if (cD || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), cD && kD.codecs(cD)) {
                ED = DD._src[aD];
                break
              }
            }
            if (ED) return DD._src = ED, DD._state = "loading", "https:" === window.location.protocol && "http:" === ED.slice(0, 5) && (DD._html5 = !0, DD._webAudio = !1), new vD(DD), DD._webAudio && sD(DD), DD;
            DD._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(DD, ED) {
          var aD = this,
            cD = null;
          if ("number" === typeof DD) cD = DD, DD = null;
          else {
            if ("string" === typeof DD && "loaded" === aD._state && !aD._sprite[DD]) return null;
            if ("undefined" === typeof DD && (DD = "__default", !aD._playLock)) {
              for (var mD = 0, TD = 0; TD < aD._sounds.length; TD++) aD._sounds[TD]._paused && !aD._sounds[TD]._ended && (mD++, cD = aD._sounds[TD]._id);
              1 === mD ? DD = null : cD = null
            }
          }
          var vD = cD ? aD._soundById(cD) : aD._inactiveSound();
          if (!vD) return null;
          if (cD && !DD && (DD = vD._sprite || "__default"), "loaded" !== aD._state) {
            vD._sprite = DD, vD._ended = !1;
            var nD = vD._id;
            return aD._queue.push({
              event: "play",
              action: function() {
                aD.play(nD)
              }
            }), nD
          }
          if (cD && !vD._paused) return ED || aD._loadQueue("play"), vD._id;
          aD._webAudio && kD._autoResume();
          var sD = Math.max(0, vD._seek > 0 ? vD._seek : aD._sprite[DD][0] / 1e3),
            ID = Math.max(0, (aD._sprite[DD][0] + aD._sprite[DD][1]) / 1e3 - sD),
            uD = 1e3 * ID / Math.abs(vD._rate),
            yD = aD._sprite[DD][0] / 1e3,
            SD = (aD._sprite[DD][0] + aD._sprite[DD][1]) / 1e3;
          vD._sprite = DD, vD._ended = !1;
          var CD = function() {
            vD._paused = !1, vD._seek = sD, vD._start = yD, vD._stop = SD, vD._loop = !(!vD._loop && !aD._sprite[DD][2])
          };
          if (!(sD >= SD)) {
            var FD = vD._node;
            if (aD._webAudio) {
              var jD = function() {
                aD._playLock = !1, CD(), aD._refreshBuffer(vD);
                var DD = vD._muted || aD._muted ? 0 : vD._volume;
                FD.gain.setValueAtTime(DD, kD.ctx.currentTime), vD._playStart = kD.ctx.currentTime, "undefined" === typeof FD.bufferSource.start ? vD._loop ? FD.bufferSource.noteGrainOn(0, sD, 86400) : FD.bufferSource.noteGrainOn(0, sD, ID) : vD._loop ? FD.bufferSource.start(0, sD, 86400) : FD.bufferSource.start(0, sD, ID), uD !== 1 / 0 && (aD._endTimers[vD._id] = setTimeout(aD._ended.bind(aD, vD), uD)), ED || setTimeout((function() {
                  aD._emit("play", vD._id), aD._loadQueue()
                }), 0)
              };
              "running" === kD.state && "interrupted" !== kD.ctx.state ? jD() : (aD._playLock = !0, aD.once("resume", jD), aD._clearTimer(vD._id))
            } else {
              var VD = function() {
                FD.currentTime = sD, FD.muted = vD._muted || aD._muted || kD._muted || FD.muted, FD.volume = vD._volume * kD.volume(), FD.playbackRate = vD._rate;
                try {
                  var cD = FD.play();
                  if (cD && "undefined" !== typeof Promise && (cD instanceof Promise || "function" === typeof cD.then) ? (aD._playLock = !0, CD(), cD.then((function() {
                      aD._playLock = !1, FD._unlocked = !0, ED ? aD._loadQueue() : aD._emit("play", vD._id)
                    })).catch((function() {
                      aD._playLock = !1, aD._emit("playerror", vD._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), vD._ended = !0, vD._paused = !0
                    }))) : ED || (aD._playLock = !1, CD(), aD._emit("play", vD._id)), FD.playbackRate = vD._rate, FD.paused) return void aD._emit("playerror", vD._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== DD || vD._loop ? aD._endTimers[vD._id] = setTimeout(aD._ended.bind(aD, vD), uD) : (aD._endTimers[vD._id] = function() {
                    aD._ended(vD), FD.removeEventListener("ended", aD._endTimers[vD._id], !1)
                  }, FD.addEventListener("ended", aD._endTimers[vD._id], !1))
                } catch (mD) {
                  aD._emit("playerror", vD._id, mD)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === FD.src && (FD.src = aD._src, FD.load());
              var eD = window && window.ejecta || !FD.readyState && kD._navigator.isCocoonJS;
              if (FD.readyState >= 3 || eD) VD();
              else {
                aD._playLock = !0, aD._state = "loading";
                var bD = function() {
                  aD._state = "loaded", VD(), FD.removeEventListener(kD._canPlayEvent, bD, !1)
                };
                FD.addEventListener(kD._canPlayEvent, bD, !1), aD._clearTimer(vD._id)
              }
            }
            return vD._id
          }
          aD._ended(vD)
        },
        pause: function(DD) {
          var ED = this;
          if ("loaded" !== ED._state || ED._playLock) return ED._queue.push({
            event: "pause",
            action: function() {
              ED.pause(DD)
            }
          }), ED;
          for (var aD = ED._getSoundIds(DD), cD = 0; cD < aD.length; cD++) {
            ED._clearTimer(aD[cD]);
            var mD = ED._soundById(aD[cD]);
            if (mD && !mD._paused && (mD._seek = ED.seek(aD[cD]), mD._rateSeek = 0, mD._paused = !0, ED._stopFade(aD[cD]), mD._node))
              if (ED._webAudio) {
                if (!mD._node.bufferSource) continue;
                "undefined" === typeof mD._node.bufferSource.stop ? mD._node.bufferSource.noteOff(0) : mD._node.bufferSource.stop(0), ED._cleanBuffer(mD._node)
              } else isNaN(mD._node.duration) && mD._node.duration !== 1 / 0 || mD._node.pause();
            arguments[1] || ED._emit("pause", mD ? mD._id : null)
          }
          return ED
        },
        stop: function(DD, ED) {
          var aD = this;
          if ("loaded" !== aD._state || aD._playLock) return aD._queue.push({
            event: "stop",
            action: function() {
              aD.stop(DD)
            }
          }), aD;
          for (var cD = aD._getSoundIds(DD), mD = 0; mD < cD.length; mD++) {
            aD._clearTimer(cD[mD]);
            var kD = aD._soundById(cD[mD]);
            kD && (kD._seek = kD._start || 0, kD._rateSeek = 0, kD._paused = !0, kD._ended = !0, aD._stopFade(cD[mD]), kD._node && (aD._webAudio ? kD._node.bufferSource && ("undefined" === typeof kD._node.bufferSource.stop ? kD._node.bufferSource.noteOff(0) : kD._node.bufferSource.stop(0), aD._cleanBuffer(kD._node)) : isNaN(kD._node.duration) && kD._node.duration !== 1 / 0 || (kD._node.currentTime = kD._start || 0, kD._node.pause(), kD._node.duration === 1 / 0 && aD._clearSound(kD._node))), ED || aD._emit("stop", kD._id))
          }
          return aD
        },
        mute: function(DD, ED) {
          var aD = this;
          if ("loaded" !== aD._state || aD._playLock) return aD._queue.push({
            event: "mute",
            action: function() {
              aD.mute(DD, ED)
            }
          }), aD;
          if ("undefined" === typeof ED) {
            if ("boolean" !== typeof DD) return aD._muted;
            aD._muted = DD
          }
          for (var cD = aD._getSoundIds(ED), mD = 0; mD < cD.length; mD++) {
            var TD = aD._soundById(cD[mD]);
            TD && (TD._muted = DD, TD._interval && aD._stopFade(TD._id), aD._webAudio && TD._node ? TD._node.gain.setValueAtTime(DD ? 0 : TD._volume, kD.ctx.currentTime) : TD._node && (TD._node.muted = !!kD._muted || DD), aD._emit("mute", TD._id))
          }
          return aD
        },
        volume: function() {
          var DD, ED, aD, cD = this,
            mD = arguments;
          if (0 === mD.length) return cD._volume;
          if (1 === mD.length || 2 === mD.length && "undefined" === typeof mD[1] ? cD._getSoundIds().indexOf(mD[0]) >= 0 ? ED = parseInt(mD[0], 10) : DD = parseFloat(mD[0]) : mD.length >= 2 && (DD = parseFloat(mD[0]), ED = parseInt(mD[1], 10)), !("undefined" !== typeof DD && DD >= 0 && DD <= 1)) return (aD = ED ? cD._soundById(ED) : cD._sounds[0]) ? aD._volume : 0;
          if ("loaded" !== cD._state || cD._playLock) return cD._queue.push({
            event: "volume",
            action: function() {
              cD.volume.apply(cD, mD)
            }
          }), cD;
          "undefined" === typeof ED && (cD._volume = DD), ED = cD._getSoundIds(ED);
          for (var TD = 0; TD < ED.length; TD++)(aD = cD._soundById(ED[TD])) && (aD._volume = DD, mD[2] || cD._stopFade(ED[TD]), cD._webAudio && aD._node && !aD._muted ? aD._node.gain.setValueAtTime(DD, kD.ctx.currentTime) : aD._node && !aD._muted && (aD._node.volume = DD * kD.volume()), cD._emit("volume", aD._id));
          return cD
        },
        fade: function(DD, ED, aD, cD) {
          var mD = this;
          if ("loaded" !== mD._state || mD._playLock) return mD._queue.push({
            event: "fade",
            action: function() {
              mD.fade(DD, ED, aD, cD)
            }
          }), mD;
          DD = Math.min(Math.max(0, parseFloat(DD)), 1), ED = Math.min(Math.max(0, parseFloat(ED)), 1), aD = parseFloat(aD), mD.volume(DD, cD);
          for (var TD = mD._getSoundIds(cD), vD = 0; vD < TD.length; vD++) {
            var nD = mD._soundById(TD[vD]);
            if (nD) {
              if (cD || mD._stopFade(TD[vD]), mD._webAudio && !nD._muted) {
                var sD = kD.ctx.currentTime,
                  ID = sD + aD / 1e3;
                nD._volume = DD, nD._node.gain.setValueAtTime(DD, sD), nD._node.gain.linearRampToValueAtTime(ED, ID)
              }
              mD._startFadeInterval(nD, DD, ED, aD, TD[vD], "undefined" === typeof cD)
            }
          }
          return mD
        },
        _startFadeInterval: function(DD, ED, aD, cD, mD, kD) {
          var TD = this,
            vD = ED,
            nD = aD - ED,
            sD = Math.abs(nD / .01),
            ID = Math.max(4, sD > 0 ? cD / sD : cD),
            uD = Date.now();
          DD._fadeTo = aD, DD._interval = setInterval((function() {
            var mD = (Date.now() - uD) / cD;
            uD = Date.now(), vD += nD * mD, vD = Math.round(100 * vD) / 100, vD = nD < 0 ? Math.max(aD, vD) : Math.min(aD, vD), TD._webAudio ? DD._volume = vD : TD.volume(vD, DD._id, !0), kD && (TD._volume = vD), (aD < ED && vD <= aD || aD > ED && vD >= aD) && (clearInterval(DD._interval), DD._interval = null, DD._fadeTo = null, TD.volume(aD, DD._id), TD._emit("fade", DD._id))
          }), ID)
        },
        _stopFade: function(DD) {
          var ED = this,
            aD = ED._soundById(DD);
          return aD && aD._interval && (ED._webAudio && aD._node.gain.cancelScheduledValues(kD.ctx.currentTime), clearInterval(aD._interval), aD._interval = null, ED.volume(aD._fadeTo, DD), aD._fadeTo = null, ED._emit("fade", DD)), ED
        },
        loop: function() {
          var DD, ED, aD, cD = this,
            mD = arguments;
          if (0 === mD.length) return cD._loop;
          if (1 === mD.length) {
            if ("boolean" !== typeof mD[0]) return !!(aD = cD._soundById(parseInt(mD[0], 10))) && aD._loop;
            DD = mD[0], cD._loop = DD
          } else 2 === mD.length && (DD = mD[0], ED = parseInt(mD[1], 10));
          for (var kD = cD._getSoundIds(ED), TD = 0; TD < kD.length; TD++)(aD = cD._soundById(kD[TD])) && (aD._loop = DD, cD._webAudio && aD._node && aD._node.bufferSource && (aD._node.bufferSource.loop = DD, DD && (aD._node.bufferSource.loopStart = aD._start || 0, aD._node.bufferSource.loopEnd = aD._stop, cD.playing(kD[TD]) && (cD.pause(kD[TD], !0), cD.play(kD[TD], !0)))));
          return cD
        },
        rate: function() {
          var DD, ED, aD, cD = this,
            mD = arguments;
          if (0 === mD.length) ED = cD._sounds[0]._id;
          else if (1 === mD.length) {
            cD._getSoundIds().indexOf(mD[0]) >= 0 ? ED = parseInt(mD[0], 10) : DD = parseFloat(mD[0])
          } else 2 === mD.length && (DD = parseFloat(mD[0]), ED = parseInt(mD[1], 10));
          if ("number" !== typeof DD) return (aD = cD._soundById(ED)) ? aD._rate : cD._rate;
          if ("loaded" !== cD._state || cD._playLock) return cD._queue.push({
            event: "rate",
            action: function() {
              cD.rate.apply(cD, mD)
            }
          }), cD;
          "undefined" === typeof ED && (cD._rate = DD), ED = cD._getSoundIds(ED);
          for (var TD = 0; TD < ED.length; TD++)
            if (aD = cD._soundById(ED[TD])) {
              cD.playing(ED[TD]) && (aD._rateSeek = cD.seek(ED[TD]), aD._playStart = cD._webAudio ? kD.ctx.currentTime : aD._playStart), aD._rate = DD, cD._webAudio && aD._node && aD._node.bufferSource ? aD._node.bufferSource.playbackRate.setValueAtTime(DD, kD.ctx.currentTime) : aD._node && (aD._node.playbackRate = DD);
              var vD = cD.seek(ED[TD]),
                nD = 1e3 * ((cD._sprite[aD._sprite][0] + cD._sprite[aD._sprite][1]) / 1e3 - vD) / Math.abs(aD._rate);
              !cD._endTimers[ED[TD]] && aD._paused || (cD._clearTimer(ED[TD]), cD._endTimers[ED[TD]] = setTimeout(cD._ended.bind(cD, aD), nD)), cD._emit("rate", aD._id)
            } return cD
        },
        seek: function() {
          var DD, ED, aD = this,
            cD = arguments;
          if (0 === cD.length) aD._sounds.length && (ED = aD._sounds[0]._id);
          else if (1 === cD.length) {
            aD._getSoundIds().indexOf(cD[0]) >= 0 ? ED = parseInt(cD[0], 10) : aD._sounds.length && (ED = aD._sounds[0]._id, DD = parseFloat(cD[0]))
          } else 2 === cD.length && (DD = parseFloat(cD[0]), ED = parseInt(cD[1], 10));
          if ("undefined" === typeof ED) return 0;
          if ("number" === typeof DD && ("loaded" !== aD._state || aD._playLock)) return aD._queue.push({
            event: "seek",
            action: function() {
              aD.seek.apply(aD, cD)
            }
          }), aD;
          var mD = aD._soundById(ED);
          if (mD) {
            if (!("number" === typeof DD && DD >= 0)) {
              if (aD._webAudio) {
                var TD = aD.playing(ED) ? kD.ctx.currentTime - mD._playStart : 0,
                  vD = mD._rateSeek ? mD._rateSeek - mD._seek : 0;
                return mD._seek + (vD + TD * Math.abs(mD._rate))
              }
              return mD._node.currentTime
            }
            var nD = aD.playing(ED);
            nD && aD.pause(ED, !0), mD._seek = DD, mD._ended = !1, aD._clearTimer(ED), aD._webAudio || !mD._node || isNaN(mD._node.duration) || (mD._node.currentTime = DD);
            var sD = function() {
              nD && aD.play(ED, !0), aD._emit("seek", ED)
            };
            if (nD && !aD._webAudio) {
              var ID = function() {
                aD._playLock ? setTimeout(ID, 0) : sD()
              };
              setTimeout(ID, 0)
            } else sD()
          }
          return aD
        },
        playing: function(DD) {
          var ED = this;
          if ("number" === typeof DD) {
            var aD = ED._soundById(DD);
            return !!aD && !aD._paused
          }
          for (var cD = 0; cD < ED._sounds.length; cD++)
            if (!ED._sounds[cD]._paused) return !0;
          return !1
        },
        duration: function(DD) {
          var ED = this,
            aD = ED._duration,
            cD = ED._soundById(DD);
          return cD && (aD = ED._sprite[cD._sprite][1] / 1e3), aD
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var DD = this, ED = DD._sounds, aD = 0; aD < ED.length; aD++) ED[aD]._paused || DD.stop(ED[aD]._id), DD._webAudio || (DD._clearSound(ED[aD]._node), ED[aD]._node.removeEventListener("error", ED[aD]._errorFn, !1), ED[aD]._node.removeEventListener(kD._canPlayEvent, ED[aD]._loadFn, !1), ED[aD]._node.removeEventListener("ended", ED[aD]._endFn, !1), kD._releaseHtml5Audio(ED[aD]._node)), delete ED[aD]._node, DD._clearTimer(ED[aD]._id);
          var cD = kD._howls.indexOf(DD);
          cD >= 0 && kD._howls.splice(cD, 1);
          var mD = !0;
          for (aD = 0; aD < kD._howls.length; aD++)
            if (kD._howls[aD]._src === DD._src || DD._src.indexOf(kD._howls[aD]._src) >= 0) {
              mD = !1;
              break
            } return nD && mD && delete nD[DD._src], kD.noAudio = !1, DD._state = "unloaded", DD._sounds = [], DD = null, null
        },
        on: function(DD, ED, aD, cD) {
          var mD = this["_on" + DD];
          return "function" === typeof ED && mD.push(cD ? {
            id: aD,
            fn: ED,
            once: cD
          } : {
            id: aD,
            fn: ED
          }), this
        },
        off: function(DD, ED, aD) {
          var cD = this,
            mD = cD["_on" + DD],
            kD = 0;
          if ("number" === typeof ED && (aD = ED, ED = null), ED || aD)
            for (kD = 0; kD < mD.length; kD++) {
              var TD = aD === mD[kD].id;
              if (ED === mD[kD].fn && TD || !ED && TD) {
                mD.splice(kD, 1);
                break
              }
            } else if (DD) cD["_on" + DD] = [];
            else {
              var vD = Object.keys(cD);
              for (kD = 0; kD < vD.length; kD++) 0 === vD[kD].indexOf("_on") && Array.isArray(cD[vD[kD]]) && (cD[vD[kD]] = [])
            } return cD
        },
        once: function(DD, ED, aD) {
          return this.on(DD, ED, aD, 1), this
        },
        _emit: function(DD, ED, aD) {
          for (var cD = this, mD = cD["_on" + DD], kD = mD.length - 1; kD >= 0; kD--) mD[kD].id && mD[kD].id !== ED && "load" !== DD || (setTimeout(function(DD) {
            DD.call(this, ED, aD)
          }.bind(cD, mD[kD].fn), 0), mD[kD].once && cD.off(DD, mD[kD].fn, mD[kD].id));
          return cD._loadQueue(DD), cD
        },
        _loadQueue: function(DD) {
          var ED = this;
          if (ED._queue.length > 0) {
            var aD = ED._queue[0];
            aD.event === DD && (ED._queue.shift(), ED._loadQueue()), DD || aD.action()
          }
          return ED
        },
        _ended: function(DD) {
          var ED = this,
            aD = DD._sprite;
          if (!ED._webAudio && DD._node && !DD._node.paused && !DD._node.ended && DD._node.currentTime < DD._stop) return setTimeout(ED._ended.bind(ED, DD), 100), ED;
          var cD = !(!DD._loop && !ED._sprite[aD][2]);
          if (ED._emit("end", DD._id), !ED._webAudio && cD && ED.stop(DD._id, !0).play(DD._id), ED._webAudio && cD) {
            ED._emit("play", DD._id), DD._seek = DD._start || 0, DD._rateSeek = 0, DD._playStart = kD.ctx.currentTime;
            var mD = 1e3 * (DD._stop - DD._start) / Math.abs(DD._rate);
            ED._endTimers[DD._id] = setTimeout(ED._ended.bind(ED, DD), mD)
          }
          return ED._webAudio && !cD && (DD._paused = !0, DD._ended = !0, DD._seek = DD._start || 0, DD._rateSeek = 0, ED._clearTimer(DD._id), ED._cleanBuffer(DD._node), kD._autoSuspend()), ED._webAudio || cD || ED.stop(DD._id, !0), ED
        },
        _clearTimer: function(DD) {
          var ED = this;
          if (ED._endTimers[DD]) {
            if ("function" !== typeof ED._endTimers[DD]) clearTimeout(ED._endTimers[DD]);
            else {
              var aD = ED._soundById(DD);
              aD && aD._node && aD._node.removeEventListener("ended", ED._endTimers[DD], !1)
            }
            delete ED._endTimers[DD]
          }
          return ED
        },
        _soundById: function(DD) {
          for (var ED = this, aD = 0; aD < ED._sounds.length; aD++)
            if (DD === ED._sounds[aD]._id) return ED._sounds[aD];
          return null
        },
        _inactiveSound: function() {
          var DD = this;
          DD._drain();
          for (var ED = 0; ED < DD._sounds.length; ED++)
            if (DD._sounds[ED]._ended) return DD._sounds[ED].reset();
          return new vD(DD)
        },
        _drain: function() {
          var DD = this,
            ED = DD._pool,
            aD = 0,
            cD = 0;
          if (!(DD._sounds.length < ED)) {
            for (cD = 0; cD < DD._sounds.length; cD++) DD._sounds[cD]._ended && aD++;
            for (cD = DD._sounds.length - 1; cD >= 0; cD--) {
              if (aD <= ED) return;
              DD._sounds[cD]._ended && (DD._webAudio && DD._sounds[cD]._node && DD._sounds[cD]._node.disconnect(0), DD._sounds.splice(cD, 1), aD--)
            }
          }
        },
        _getSoundIds: function(DD) {
          if ("undefined" === typeof DD) {
            for (var ED = [], aD = 0; aD < this._sounds.length; aD++) ED.push(this._sounds[aD]._id);
            return ED
          }
          return [DD]
        },
        _refreshBuffer: function(DD) {
          return DD._node.bufferSource = kD.ctx.createBufferSource(), DD._node.bufferSource.buffer = nD[this._src], DD._panner ? DD._node.bufferSource.connect(DD._panner) : DD._node.bufferSource.connect(DD._node), DD._node.bufferSource.loop = DD._loop, DD._loop && (DD._node.bufferSource.loopStart = DD._start || 0, DD._node.bufferSource.loopEnd = DD._stop || 0), DD._node.bufferSource.playbackRate.setValueAtTime(DD._rate, kD.ctx.currentTime), this
        },
        _cleanBuffer: function(DD) {
          var ED = kD._navigator && kD._navigator.vendor.indexOf("Apple") >= 0;
          if (kD._scratchBuffer && DD.bufferSource && (DD.bufferSource.onended = null, DD.bufferSource.disconnect(0), ED)) try {
            DD.bufferSource.buffer = kD._scratchBuffer
          } catch (aD) {}
          return DD.bufferSource = null, this
        },
        _clearSound: function(DD) {
          /MSIE |Trident\//.test(kD._navigator && kD._navigator.userAgent) || (DD.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var vD = function(DD) {
        this._parent = DD, this.init()
      };
      vD.prototype = {
        init: function() {
          var DD = this,
            ED = DD._parent;
          return DD._muted = ED._muted, DD._loop = ED._loop, DD._volume = ED._volume, DD._rate = ED._rate, DD._seek = 0, DD._paused = !0, DD._ended = !0, DD._sprite = "__default", DD._id = ++kD._counter, ED._sounds.push(DD), DD.create(), DD
        },
        create: function() {
          var DD = this,
            ED = DD._parent,
            aD = kD._muted || DD._muted || DD._parent._muted ? 0 : DD._volume;
          return ED._webAudio ? (DD._node = "undefined" === typeof kD.ctx.createGain ? kD.ctx.createGainNode() : kD.ctx.createGain(), DD._node.gain.setValueAtTime(aD, kD.ctx.currentTime), DD._node.paused = !0, DD._node.connect(kD.masterGain)) : kD.noAudio || (DD._node = kD._obtainHtml5Audio(), DD._errorFn = DD._errorListener.bind(DD), DD._node.addEventListener("error", DD._errorFn, !1), DD._loadFn = DD._loadListener.bind(DD), DD._node.addEventListener(kD._canPlayEvent, DD._loadFn, !1), DD._endFn = DD._endListener.bind(DD), DD._node.addEventListener("ended", DD._endFn, !1), DD._node.src = ED._src, DD._node.preload = !0 === ED._preload ? "auto" : ED._preload, DD._node.volume = aD * kD.volume(), DD._node.load()), DD
        },
        reset: function() {
          var DD = this,
            ED = DD._parent;
          return DD._muted = ED._muted, DD._loop = ED._loop, DD._volume = ED._volume, DD._rate = ED._rate, DD._seek = 0, DD._rateSeek = 0, DD._paused = !0, DD._ended = !0, DD._sprite = "__default", DD._id = ++kD._counter, DD
        },
        _errorListener: function() {
          var DD = this;
          DD._parent._emit("loaderror", DD._id, DD._node.error ? DD._node.error.code : 0), DD._node.removeEventListener("error", DD._errorFn, !1)
        },
        _loadListener: function() {
          var DD = this,
            ED = DD._parent;
          ED._duration = Math.ceil(10 * DD._node.duration) / 10, 0 === Object.keys(ED._sprite).length && (ED._sprite = {
            __default: [0, 1e3 * ED._duration]
          }), "loaded" !== ED._state && (ED._state = "loaded", ED._emit("load"), ED._loadQueue()), DD._node.removeEventListener(kD._canPlayEvent, DD._loadFn, !1)
        },
        _endListener: function() {
          var DD = this,
            ED = DD._parent;
          ED._duration === 1 / 0 && (ED._duration = Math.ceil(10 * DD._node.duration) / 10, ED._sprite.__default[1] === 1 / 0 && (ED._sprite.__default[1] = 1e3 * ED._duration), ED._ended(DD)), DD._node.removeEventListener("ended", DD._endFn, !1)
        }
      };
      var nD = {},
        sD = function(DD) {
          var ED = DD._src;
          if (nD[ED]) return DD._duration = nD[ED].duration, void yD(DD);
          if (/^data:[^;]+;base64,/.test(ED)) {
            for (var aD = atob(ED.split(",")[1]), cD = new Uint8Array(aD.length), mD = 0; mD < aD.length; ++mD) cD[mD] = aD.charCodeAt(mD);
            uD(cD.buffer, DD)
          } else {
            var kD = new XMLHttpRequest;
            kD.open(DD._xhr.method, ED, !0), kD.withCredentials = DD._xhr.withCredentials, kD.responseType = "arraybuffer", DD._xhr.headers && Object.keys(DD._xhr.headers).forEach((function(ED) {
              kD.setRequestHeader(ED, DD._xhr.headers[ED])
            })), kD.onload = function() {
              var ED = (kD.status + "")[0];
              "0" === ED || "2" === ED || "3" === ED ? uD(kD.response, DD) : DD._emit("loaderror", null, "Failed loading audio file with status: " + kD.status + ".")
            }, kD.onerror = function() {
              DD._webAudio && (DD._html5 = !0, DD._webAudio = !1, DD._sounds = [], delete nD[ED], DD.load())
            }, ID(kD)
          }
        },
        ID = function(DD) {
          try {
            DD.send()
          } catch (ED) {
            DD.onerror()
          }
        },
        uD = function(DD, ED) {
          var aD = function() {
              ED._emit("loaderror", null, "Decoding audio data failed.")
            },
            cD = function(DD) {
              DD && ED._sounds.length > 0 ? (nD[ED._src] = DD, yD(ED, DD)) : aD()
            };
          "undefined" !== typeof Promise && 1 === kD.ctx.decodeAudioData.length ? kD.ctx.decodeAudioData(DD).then(cD).catch(aD) : kD.ctx.decodeAudioData(DD, cD, aD)
        },
        yD = function(DD, ED) {
          ED && !DD._duration && (DD._duration = ED.duration), 0 === Object.keys(DD._sprite).length && (DD._sprite = {
            __default: [0, 1e3 * DD._duration]
          }), "loaded" !== DD._state && (DD._state = "loaded", DD._emit("load"), DD._loadQueue())
        },
        SD = function() {
          if (kD.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? kD.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? kD.ctx = new webkitAudioContext : kD.usingWebAudio = !1
            } catch (mD) {
              kD.usingWebAudio = !1
            }
            kD.ctx || (kD.usingWebAudio = !1);
            var DD = /iP(hone|od|ad)/.test(kD._navigator && kD._navigator.platform),
              ED = kD._navigator && kD._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              aD = ED ? parseInt(ED[1], 10) : null;
            if (DD && aD && aD < 9) {
              var cD = /safari/.test(kD._navigator && kD._navigator.userAgent.toLowerCase());
              kD._navigator && !cD && (kD.usingWebAudio = !1)
            }
            kD.usingWebAudio && (kD.masterGain = "undefined" === typeof kD.ctx.createGain ? kD.ctx.createGainNode() : kD.ctx.createGain(), kD.masterGain.gain.setValueAtTime(kD._muted ? 0 : kD._volume, kD.ctx.currentTime), kD.masterGain.connect(kD.ctx.destination)), kD._setup()
          }
        };
      void 0 === (cD = function() {
        return {
          Howler: kD,
          Howl: TD
        }
      }.apply(ED, [])) || (DD.exports = cD), ED.Howler = kD, ED.Howl = TD, "undefined" !== typeof aD.g ? (aD.g.HowlerGlobal = mD, aD.g.Howler = kD, aD.g.Howl = TD, aD.g.Sound = vD) : "undefined" !== typeof window && (window.HowlerGlobal = mD, window.Howler = kD, window.Howl = TD, window.Sound = vD)
    }(),
    function() {
      var DD;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(DD) {
        var ED = this;
        if (!ED.ctx || !ED.ctx.listener) return ED;
        for (var aD = ED._howls.length - 1; aD >= 0; aD--) ED._howls[aD].stereo(DD);
        return ED
      }, HowlerGlobal.prototype.pos = function(DD, ED, aD) {
        var cD = this;
        return cD.ctx && cD.ctx.listener ? (ED = "number" !== typeof ED ? cD._pos[1] : ED, aD = "number" !== typeof aD ? cD._pos[2] : aD, "number" !== typeof DD ? cD._pos : (cD._pos = [DD, ED, aD], "undefined" !== typeof cD.ctx.listener.positionX ? (cD.ctx.listener.positionX.setTargetAtTime(cD._pos[0], Howler.ctx.currentTime, .1), cD.ctx.listener.positionY.setTargetAtTime(cD._pos[1], Howler.ctx.currentTime, .1), cD.ctx.listener.positionZ.setTargetAtTime(cD._pos[2], Howler.ctx.currentTime, .1)) : cD.ctx.listener.setPosition(cD._pos[0], cD._pos[1], cD._pos[2]), cD)) : cD
      }, HowlerGlobal.prototype.orientation = function(DD, ED, aD, cD, mD, kD) {
        var TD = this;
        if (!TD.ctx || !TD.ctx.listener) return TD;
        var vD = TD._orientation;
        return ED = "number" !== typeof ED ? vD[1] : ED, aD = "number" !== typeof aD ? vD[2] : aD, cD = "number" !== typeof cD ? vD[3] : cD, mD = "number" !== typeof mD ? vD[4] : mD, kD = "number" !== typeof kD ? vD[5] : kD, "number" !== typeof DD ? vD : (TD._orientation = [DD, ED, aD, cD, mD, kD], "undefined" !== typeof TD.ctx.listener.forwardX ? (TD.ctx.listener.forwardX.setTargetAtTime(DD, Howler.ctx.currentTime, .1), TD.ctx.listener.forwardY.setTargetAtTime(ED, Howler.ctx.currentTime, .1), TD.ctx.listener.forwardZ.setTargetAtTime(aD, Howler.ctx.currentTime, .1), TD.ctx.listener.upX.setTargetAtTime(cD, Howler.ctx.currentTime, .1), TD.ctx.listener.upY.setTargetAtTime(mD, Howler.ctx.currentTime, .1), TD.ctx.listener.upZ.setTargetAtTime(kD, Howler.ctx.currentTime, .1)) : TD.ctx.listener.setOrientation(DD, ED, aD, cD, mD, kD), TD)
      }, Howl.prototype.init = (DD = Howl.prototype.init, function(ED) {
        var aD = this;
        return aD._orientation = ED.orientation || [1, 0, 0], aD._stereo = ED.stereo || null, aD._pos = ED.pos || null, aD._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ED.coneInnerAngle ? ED.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ED.coneOuterAngle ? ED.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ED.coneOuterGain ? ED.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ED.distanceModel ? ED.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ED.maxDistance ? ED.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ED.panningModel ? ED.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ED.refDistance ? ED.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ED.rolloffFactor ? ED.rolloffFactor : 1
        }, aD._onstereo = ED.onstereo ? [{
          fn: ED.onstereo
        }] : [], aD._onpos = ED.onpos ? [{
          fn: ED.onpos
        }] : [], aD._onorientation = ED.onorientation ? [{
          fn: ED.onorientation
        }] : [], DD.call(this, ED)
      }), Howl.prototype.stereo = function(DD, aD) {
        var cD = this;
        if (!cD._webAudio) return cD;
        if ("loaded" !== cD._state) return cD._queue.push({
          event: "stereo",
          action: function() {
            cD.stereo(DD, aD)
          }
        }), cD;
        var mD = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof aD) {
          if ("number" !== typeof DD) return cD._stereo;
          cD._stereo = DD, cD._pos = [DD, 0, 0]
        }
        for (var kD = cD._getSoundIds(aD), TD = 0; TD < kD.length; TD++) {
          var vD = cD._soundById(kD[TD]);
          if (vD) {
            if ("number" !== typeof DD) return vD._stereo;
            vD._stereo = DD, vD._pos = [DD, 0, 0], vD._node && (vD._pannerAttr.panningModel = "equalpower", vD._panner && vD._panner.pan || ED(vD, mD), "spatial" === mD ? "undefined" !== typeof vD._panner.positionX ? (vD._panner.positionX.setValueAtTime(DD, Howler.ctx.currentTime), vD._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), vD._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : vD._panner.setPosition(DD, 0, 0) : vD._panner.pan.setValueAtTime(DD, Howler.ctx.currentTime)), cD._emit("stereo", vD._id)
          }
        }
        return cD
      }, Howl.prototype.pos = function(DD, aD, cD, mD) {
        var kD = this;
        if (!kD._webAudio) return kD;
        if ("loaded" !== kD._state) return kD._queue.push({
          event: "pos",
          action: function() {
            kD.pos(DD, aD, cD, mD)
          }
        }), kD;
        if (aD = "number" !== typeof aD ? 0 : aD, cD = "number" !== typeof cD ? -.5 : cD, "undefined" === typeof mD) {
          if ("number" !== typeof DD) return kD._pos;
          kD._pos = [DD, aD, cD]
        }
        for (var TD = kD._getSoundIds(mD), vD = 0; vD < TD.length; vD++) {
          var nD = kD._soundById(TD[vD]);
          if (nD) {
            if ("number" !== typeof DD) return nD._pos;
            nD._pos = [DD, aD, cD], nD._node && (nD._panner && !nD._panner.pan || ED(nD, "spatial"), "undefined" !== typeof nD._panner.positionX ? (nD._panner.positionX.setValueAtTime(DD, Howler.ctx.currentTime), nD._panner.positionY.setValueAtTime(aD, Howler.ctx.currentTime), nD._panner.positionZ.setValueAtTime(cD, Howler.ctx.currentTime)) : nD._panner.setPosition(DD, aD, cD)), kD._emit("pos", nD._id)
          }
        }
        return kD
      }, Howl.prototype.orientation = function(DD, aD, cD, mD) {
        var kD = this;
        if (!kD._webAudio) return kD;
        if ("loaded" !== kD._state) return kD._queue.push({
          event: "orientation",
          action: function() {
            kD.orientation(DD, aD, cD, mD)
          }
        }), kD;
        if (aD = "number" !== typeof aD ? kD._orientation[1] : aD, cD = "number" !== typeof cD ? kD._orientation[2] : cD, "undefined" === typeof mD) {
          if ("number" !== typeof DD) return kD._orientation;
          kD._orientation = [DD, aD, cD]
        }
        for (var TD = kD._getSoundIds(mD), vD = 0; vD < TD.length; vD++) {
          var nD = kD._soundById(TD[vD]);
          if (nD) {
            if ("number" !== typeof DD) return nD._orientation;
            nD._orientation = [DD, aD, cD], nD._node && (nD._panner || (nD._pos || (nD._pos = kD._pos || [0, 0, -.5]), ED(nD, "spatial")), "undefined" !== typeof nD._panner.orientationX ? (nD._panner.orientationX.setValueAtTime(DD, Howler.ctx.currentTime), nD._panner.orientationY.setValueAtTime(aD, Howler.ctx.currentTime), nD._panner.orientationZ.setValueAtTime(cD, Howler.ctx.currentTime)) : nD._panner.setOrientation(DD, aD, cD)), kD._emit("orientation", nD._id)
          }
        }
        return kD
      }, Howl.prototype.pannerAttr = function() {
        var DD, aD, cD, mD = this,
          kD = arguments;
        if (!mD._webAudio) return mD;
        if (0 === kD.length) return mD._pannerAttr;
        if (1 === kD.length) {
          if ("object" !== typeof kD[0]) return (cD = mD._soundById(parseInt(kD[0], 10))) ? cD._pannerAttr : mD._pannerAttr;
          DD = kD[0], "undefined" === typeof aD && (DD.pannerAttr || (DD.pannerAttr = {
            coneInnerAngle: DD.coneInnerAngle,
            coneOuterAngle: DD.coneOuterAngle,
            coneOuterGain: DD.coneOuterGain,
            distanceModel: DD.distanceModel,
            maxDistance: DD.maxDistance,
            refDistance: DD.refDistance,
            rolloffFactor: DD.rolloffFactor,
            panningModel: DD.panningModel
          }), mD._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof DD.pannerAttr.coneInnerAngle ? DD.pannerAttr.coneInnerAngle : mD._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof DD.pannerAttr.coneOuterAngle ? DD.pannerAttr.coneOuterAngle : mD._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof DD.pannerAttr.coneOuterGain ? DD.pannerAttr.coneOuterGain : mD._coneOuterGain,
            distanceModel: "undefined" !== typeof DD.pannerAttr.distanceModel ? DD.pannerAttr.distanceModel : mD._distanceModel,
            maxDistance: "undefined" !== typeof DD.pannerAttr.maxDistance ? DD.pannerAttr.maxDistance : mD._maxDistance,
            refDistance: "undefined" !== typeof DD.pannerAttr.refDistance ? DD.pannerAttr.refDistance : mD._refDistance,
            rolloffFactor: "undefined" !== typeof DD.pannerAttr.rolloffFactor ? DD.pannerAttr.rolloffFactor : mD._rolloffFactor,
            panningModel: "undefined" !== typeof DD.pannerAttr.panningModel ? DD.pannerAttr.panningModel : mD._panningModel
          })
        } else 2 === kD.length && (DD = kD[0], aD = parseInt(kD[1], 10));
        for (var TD = mD._getSoundIds(aD), vD = 0; vD < TD.length; vD++)
          if (cD = mD._soundById(TD[vD])) {
            var nD = cD._pannerAttr;
            nD = {
              coneInnerAngle: "undefined" !== typeof DD.coneInnerAngle ? DD.coneInnerAngle : nD.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof DD.coneOuterAngle ? DD.coneOuterAngle : nD.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof DD.coneOuterGain ? DD.coneOuterGain : nD.coneOuterGain,
              distanceModel: "undefined" !== typeof DD.distanceModel ? DD.distanceModel : nD.distanceModel,
              maxDistance: "undefined" !== typeof DD.maxDistance ? DD.maxDistance : nD.maxDistance,
              refDistance: "undefined" !== typeof DD.refDistance ? DD.refDistance : nD.refDistance,
              rolloffFactor: "undefined" !== typeof DD.rolloffFactor ? DD.rolloffFactor : nD.rolloffFactor,
              panningModel: "undefined" !== typeof DD.panningModel ? DD.panningModel : nD.panningModel
            };
            var sD = cD._panner;
            sD ? (sD.coneInnerAngle = nD.coneInnerAngle, sD.coneOuterAngle = nD.coneOuterAngle, sD.coneOuterGain = nD.coneOuterGain, sD.distanceModel = nD.distanceModel, sD.maxDistance = nD.maxDistance, sD.refDistance = nD.refDistance, sD.rolloffFactor = nD.rolloffFactor, sD.panningModel = nD.panningModel) : (cD._pos || (cD._pos = mD._pos || [0, 0, -.5]), ED(cD, "spatial"))
          } return mD
      }, Sound.prototype.init = function(DD) {
        return function() {
          var ED = this,
            aD = ED._parent;
          ED._orientation = aD._orientation, ED._stereo = aD._stereo, ED._pos = aD._pos, ED._pannerAttr = aD._pannerAttr, DD.call(this), ED._stereo ? aD.stereo(ED._stereo) : ED._pos && aD.pos(ED._pos[0], ED._pos[1], ED._pos[2], ED._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(DD) {
        return function() {
          var ED = this,
            aD = ED._parent;
          return ED._orientation = aD._orientation, ED._stereo = aD._stereo, ED._pos = aD._pos, ED._pannerAttr = aD._pannerAttr, ED._stereo ? aD.stereo(ED._stereo) : ED._pos ? aD.pos(ED._pos[0], ED._pos[1], ED._pos[2], ED._id) : ED._panner && (ED._panner.disconnect(0), ED._panner = void 0, aD._refreshBuffer(ED)), DD.call(this)
        }
      }(Sound.prototype.reset);
      var ED = function(DD, ED) {
        "spatial" === (ED = ED || "spatial") ? (DD._panner = Howler.ctx.createPanner(), DD._panner.coneInnerAngle = DD._pannerAttr.coneInnerAngle, DD._panner.coneOuterAngle = DD._pannerAttr.coneOuterAngle, DD._panner.coneOuterGain = DD._pannerAttr.coneOuterGain, DD._panner.distanceModel = DD._pannerAttr.distanceModel, DD._panner.maxDistance = DD._pannerAttr.maxDistance, DD._panner.refDistance = DD._pannerAttr.refDistance, DD._panner.rolloffFactor = DD._pannerAttr.rolloffFactor, DD._panner.panningModel = DD._pannerAttr.panningModel, "undefined" !== typeof DD._panner.positionX ? (DD._panner.positionX.setValueAtTime(DD._pos[0], Howler.ctx.currentTime), DD._panner.positionY.setValueAtTime(DD._pos[1], Howler.ctx.currentTime), DD._panner.positionZ.setValueAtTime(DD._pos[2], Howler.ctx.currentTime)) : DD._panner.setPosition(DD._pos[0], DD._pos[1], DD._pos[2]), "undefined" !== typeof DD._panner.orientationX ? (DD._panner.orientationX.setValueAtTime(DD._orientation[0], Howler.ctx.currentTime), DD._panner.orientationY.setValueAtTime(DD._orientation[1], Howler.ctx.currentTime), DD._panner.orientationZ.setValueAtTime(DD._orientation[2], Howler.ctx.currentTime)) : DD._panner.setOrientation(DD._orientation[0], DD._orientation[1], DD._orientation[2])) : (DD._panner = Howler.ctx.createStereoPanner(), DD._panner.pan.setValueAtTime(DD._stereo, Howler.ctx.currentTime)), DD._panner.connect(DD._node), DD._paused || DD._parent.pause(DD._id, !0).play(DD._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);