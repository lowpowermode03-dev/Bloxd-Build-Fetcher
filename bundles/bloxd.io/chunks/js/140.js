/*! For license information please see uvb2m.140.c519918e.chunk.js.LICENSE.txt */
export const id = 140;
export const ids = [140];
export const modules = {
  8792: (CC, FC, zC) => {
    var IC;
    ! function() {
      var wC = function() {
        this.init()
      };
      wC.prototype = {
        init: function() {
          var CC = this || cC;
          return CC._counter = 1e3, CC._html5AudioPool = [], CC.html5PoolSize = 10, CC._codecs = {}, CC._howls = [], CC._muted = !1, CC._volume = 1, CC._canPlayEvent = "canplaythrough", CC._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, CC.masterGain = null, CC.noAudio = !1, CC.usingWebAudio = !0, CC.autoSuspend = !0, CC.ctx = null, CC.autoUnlock = !0, CC._setup(), CC
        },
        volume: function(CC) {
          var FC = this || cC;
          if (CC = parseFloat(CC), FC.ctx || MC(), "undefined" !== typeof CC && CC >= 0 && CC <= 1) {
            if (FC._volume = CC, FC._muted) return FC;
            FC.usingWebAudio && FC.masterGain.gain.setValueAtTime(CC, cC.ctx.currentTime);
            for (var zC = 0; zC < FC._howls.length; zC++)
              if (!FC._howls[zC]._webAudio)
                for (var IC = FC._howls[zC]._getSoundIds(), wC = 0; wC < IC.length; wC++) {
                  var gC = FC._howls[zC]._soundById(IC[wC]);
                  gC && gC._node && (gC._node.volume = gC._volume * CC)
                }
            return FC
          }
          return FC._volume
        },
        mute: function(CC) {
          var FC = this || cC;
          FC.ctx || MC(), FC._muted = CC, FC.usingWebAudio && FC.masterGain.gain.setValueAtTime(CC ? 0 : FC._volume, cC.ctx.currentTime);
          for (var zC = 0; zC < FC._howls.length; zC++)
            if (!FC._howls[zC]._webAudio)
              for (var IC = FC._howls[zC]._getSoundIds(), wC = 0; wC < IC.length; wC++) {
                var gC = FC._howls[zC]._soundById(IC[wC]);
                gC && gC._node && (gC._node.muted = !!CC || gC._muted)
              }
          return FC
        },
        stop: function() {
          for (var CC = this || cC, FC = 0; FC < CC._howls.length; FC++) CC._howls[FC].stop();
          return CC
        },
        unload: function() {
          for (var CC = this || cC, FC = CC._howls.length - 1; FC >= 0; FC--) CC._howls[FC].unload();
          return CC.usingWebAudio && CC.ctx && "undefined" !== typeof CC.ctx.close && (CC.ctx.close(), CC.ctx = null, MC()), CC
        },
        codecs: function(CC) {
          return (this || cC)._codecs[CC.replace(/^x-/, "")]
        },
        _setup: function() {
          var CC = this || cC;
          if (CC.state = CC.ctx && CC.ctx.state || "suspended", CC._autoSuspend(), !CC.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (CC._canPlayEvent = "canplay")
            } catch (FC) {
              CC.noAudio = !0
            } else CC.noAudio = !0;
          try {
            (new Audio).muted && (CC.noAudio = !0)
          } catch (FC) {}
          return CC.noAudio || CC._setupCodecs(), CC
        },
        _setupCodecs: function() {
          var CC = this || cC,
            FC = null;
          try {
            FC = "undefined" !== typeof Audio ? new Audio : null
          } catch (vC) {
            return CC
          }
          if (!FC || "function" !== typeof FC.canPlayType) return CC;
          var zC = FC.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            IC = CC._navigator ? CC._navigator.userAgent : "",
            wC = IC.match(/OPR\/([0-6].)/g),
            gC = wC && parseInt(wC[0].split("/")[1], 10) < 33,
            yC = -1 !== IC.indexOf("Safari") && -1 === IC.indexOf("Chrome"),
            kC = IC.match(/Version\/(.*?) /),
            GC = yC && kC && parseInt(kC[1], 10) < 15;
          return CC._codecs = {
            mp3: !(gC || !zC && !FC.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!zC,
            opus: !!FC.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!FC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!FC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(FC.canPlayType('audio/wav; codecs="1"') || FC.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!FC.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!FC.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(FC.canPlayType("audio/x-m4a;") || FC.canPlayType("audio/m4a;") || FC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(FC.canPlayType("audio/x-m4b;") || FC.canPlayType("audio/m4b;") || FC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(FC.canPlayType("audio/x-mp4;") || FC.canPlayType("audio/mp4;") || FC.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(GC || !FC.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(GC || !FC.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!FC.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(FC.canPlayType("audio/x-flac;") || FC.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, CC
        },
        _unlockAudio: function() {
          var CC = this || cC;
          if (!CC._audioUnlocked && CC.ctx) {
            CC._audioUnlocked = !1, CC.autoUnlock = !1, CC._mobileUnloaded || 44100 === CC.ctx.sampleRate || (CC._mobileUnloaded = !0, CC.unload()), CC._scratchBuffer = CC.ctx.createBuffer(1, 1, 22050);
            var FC = function(zC) {
              for (; CC._html5AudioPool.length < CC.html5PoolSize;) try {
                var IC = new Audio;
                IC._unlocked = !0, CC._releaseHtml5Audio(IC)
              } catch (zC) {
                CC.noAudio = !0;
                break
              }
              for (var wC = 0; wC < CC._howls.length; wC++)
                if (!CC._howls[wC]._webAudio)
                  for (var cC = CC._howls[wC]._getSoundIds(), gC = 0; gC < cC.length; gC++) {
                    var yC = CC._howls[wC]._soundById(cC[gC]);
                    yC && yC._node && !yC._node._unlocked && (yC._node._unlocked = !0, yC._node.load())
                  }
              CC._autoResume();
              var kC = CC.ctx.createBufferSource();
              kC.buffer = CC._scratchBuffer, kC.connect(CC.ctx.destination), "undefined" === typeof kC.start ? kC.noteOn(0) : kC.start(0), "function" === typeof CC.ctx.resume && CC.ctx.resume(), kC.onended = function() {
                kC.disconnect(0), CC._audioUnlocked = !0, document.removeEventListener("touchstart", FC, !0), document.removeEventListener("touchend", FC, !0), document.removeEventListener("click", FC, !0), document.removeEventListener("keydown", FC, !0);
                for (var zC = 0; zC < CC._howls.length; zC++) CC._howls[zC]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", FC, !0), document.addEventListener("touchend", FC, !0), document.addEventListener("click", FC, !0), document.addEventListener("keydown", FC, !0), CC
          }
        },
        _obtainHtml5Audio: function() {
          var CC = this || cC;
          if (CC._html5AudioPool.length) return CC._html5AudioPool.pop();
          var FC = (new Audio).play();
          return FC && "undefined" !== typeof Promise && (FC instanceof Promise || "function" === typeof FC.then) && FC.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(CC) {
          var FC = this || cC;
          return CC._unlocked && FC._html5AudioPool.push(CC), FC
        },
        _autoSuspend: function() {
          var CC = this;
          if (CC.autoSuspend && CC.ctx && "undefined" !== typeof CC.ctx.suspend && cC.usingWebAudio) {
            for (var FC = 0; FC < CC._howls.length; FC++)
              if (CC._howls[FC]._webAudio)
                for (var zC = 0; zC < CC._howls[FC]._sounds.length; zC++)
                  if (!CC._howls[FC]._sounds[zC]._paused) return CC;
            return CC._suspendTimer && clearTimeout(CC._suspendTimer), CC._suspendTimer = setTimeout((function() {
              if (CC.autoSuspend) {
                CC._suspendTimer = null, CC.state = "suspending";
                var FC = function() {
                  CC.state = "suspended", CC._resumeAfterSuspend && (delete CC._resumeAfterSuspend, CC._autoResume())
                };
                CC.ctx.suspend().then(FC, FC)
              }
            }), 3e4), CC
          }
        },
        _autoResume: function() {
          var CC = this;
          if (CC.ctx && "undefined" !== typeof CC.ctx.resume && cC.usingWebAudio) return "running" === CC.state && "interrupted" !== CC.ctx.state && CC._suspendTimer ? (clearTimeout(CC._suspendTimer), CC._suspendTimer = null) : "suspended" === CC.state || "running" === CC.state && "interrupted" === CC.ctx.state ? (CC.ctx.resume().then((function() {
            CC.state = "running";
            for (var FC = 0; FC < CC._howls.length; FC++) CC._howls[FC]._emit("resume")
          })), CC._suspendTimer && (clearTimeout(CC._suspendTimer), CC._suspendTimer = null)) : "suspending" === CC.state && (CC._resumeAfterSuspend = !0), CC
        }
      };
      var cC = new wC,
        gC = function(CC) {
          CC.src && 0 !== CC.src.length ? this.init(CC) : console.error("An array of source files must be passed with any new Howl.")
        };
      gC.prototype = {
        init: function(CC) {
          var FC = this;
          return cC.ctx || MC(), FC._autoplay = CC.autoplay || !1, FC._format = "string" !== typeof CC.format ? CC.format : [CC.format], FC._html5 = CC.html5 || !1, FC._muted = CC.mute || !1, FC._loop = CC.loop || !1, FC._pool = CC.pool || 5, FC._preload = "boolean" !== typeof CC.preload && "metadata" !== CC.preload || CC.preload, FC._rate = CC.rate || 1, FC._sprite = CC.sprite || {}, FC._src = "string" !== typeof CC.src ? CC.src : [CC.src], FC._volume = void 0 !== CC.volume ? CC.volume : 1, FC._xhr = {
            method: CC.xhr && CC.xhr.method ? CC.xhr.method : "GET",
            headers: CC.xhr && CC.xhr.headers ? CC.xhr.headers : null,
            withCredentials: !(!CC.xhr || !CC.xhr.withCredentials) && CC.xhr.withCredentials
          }, FC._duration = 0, FC._state = "unloaded", FC._sounds = [], FC._endTimers = {}, FC._queue = [], FC._playLock = !1, FC._onend = CC.onend ? [{
            fn: CC.onend
          }] : [], FC._onfade = CC.onfade ? [{
            fn: CC.onfade
          }] : [], FC._onload = CC.onload ? [{
            fn: CC.onload
          }] : [], FC._onloaderror = CC.onloaderror ? [{
            fn: CC.onloaderror
          }] : [], FC._onplayerror = CC.onplayerror ? [{
            fn: CC.onplayerror
          }] : [], FC._onpause = CC.onpause ? [{
            fn: CC.onpause
          }] : [], FC._onplay = CC.onplay ? [{
            fn: CC.onplay
          }] : [], FC._onstop = CC.onstop ? [{
            fn: CC.onstop
          }] : [], FC._onmute = CC.onmute ? [{
            fn: CC.onmute
          }] : [], FC._onvolume = CC.onvolume ? [{
            fn: CC.onvolume
          }] : [], FC._onrate = CC.onrate ? [{
            fn: CC.onrate
          }] : [], FC._onseek = CC.onseek ? [{
            fn: CC.onseek
          }] : [], FC._onunlock = CC.onunlock ? [{
            fn: CC.onunlock
          }] : [], FC._onresume = [], FC._webAudio = cC.usingWebAudio && !FC._html5, "undefined" !== typeof cC.ctx && cC.ctx && cC.autoUnlock && cC._unlockAudio(), cC._howls.push(FC), FC._autoplay && FC._queue.push({
            event: "play",
            action: function() {
              FC.play()
            }
          }), FC._preload && "none" !== FC._preload && FC.load(), FC
        },
        load: function() {
          var CC = this,
            FC = null;
          if (cC.noAudio) CC._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof CC._src && (CC._src = [CC._src]);
            for (var zC = 0; zC < CC._src.length; zC++) {
              var IC, wC;
              if (CC._format && CC._format[zC]) IC = CC._format[zC];
              else {
                if ("string" !== typeof(wC = CC._src[zC])) {
                  CC._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(IC = /^data:audio\/([^;,]+);/i.exec(wC)) || (IC = /\.([^.]+)$/.exec(wC.split("?", 1)[0])), IC && (IC = IC[1].toLowerCase())
              }
              if (IC || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), IC && cC.codecs(IC)) {
                FC = CC._src[zC];
                break
              }
            }
            if (FC) return CC._src = FC, CC._state = "loading", "https:" === window.location.protocol && "http:" === FC.slice(0, 5) && (CC._html5 = !0, CC._webAudio = !1), new yC(CC), CC._webAudio && GC(CC), CC;
            CC._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(CC, FC) {
          var zC = this,
            IC = null;
          if ("number" === typeof CC) IC = CC, CC = null;
          else {
            if ("string" === typeof CC && "loaded" === zC._state && !zC._sprite[CC]) return null;
            if ("undefined" === typeof CC && (CC = "__default", !zC._playLock)) {
              for (var wC = 0, gC = 0; gC < zC._sounds.length; gC++) zC._sounds[gC]._paused && !zC._sounds[gC]._ended && (wC++, IC = zC._sounds[gC]._id);
              1 === wC ? CC = null : IC = null
            }
          }
          var yC = IC ? zC._soundById(IC) : zC._inactiveSound();
          if (!yC) return null;
          if (IC && !CC && (CC = yC._sprite || "__default"), "loaded" !== zC._state) {
            yC._sprite = CC, yC._ended = !1;
            var kC = yC._id;
            return zC._queue.push({
              event: "play",
              action: function() {
                zC.play(kC)
              }
            }), kC
          }
          if (IC && !yC._paused) return FC || zC._loadQueue("play"), yC._id;
          zC._webAudio && cC._autoResume();
          var GC = Math.max(0, yC._seek > 0 ? yC._seek : zC._sprite[CC][0] / 1e3),
            vC = Math.max(0, (zC._sprite[CC][0] + zC._sprite[CC][1]) / 1e3 - GC),
            pC = 1e3 * vC / Math.abs(yC._rate),
            nC = zC._sprite[CC][0] / 1e3,
            MC = (zC._sprite[CC][0] + zC._sprite[CC][1]) / 1e3;
          yC._sprite = CC, yC._ended = !1;
          var NC = function() {
            yC._paused = !1, yC._seek = GC, yC._start = nC, yC._stop = MC, yC._loop = !(!yC._loop && !zC._sprite[CC][2])
          };
          if (!(GC >= MC)) {
            var iC = yC._node;
            if (zC._webAudio) {
              var tC = function() {
                zC._playLock = !1, NC(), zC._refreshBuffer(yC);
                var CC = yC._muted || zC._muted ? 0 : yC._volume;
                iC.gain.setValueAtTime(CC, cC.ctx.currentTime), yC._playStart = cC.ctx.currentTime, "undefined" === typeof iC.bufferSource.start ? yC._loop ? iC.bufferSource.noteGrainOn(0, GC, 86400) : iC.bufferSource.noteGrainOn(0, GC, vC) : yC._loop ? iC.bufferSource.start(0, GC, 86400) : iC.bufferSource.start(0, GC, vC), pC !== 1 / 0 && (zC._endTimers[yC._id] = setTimeout(zC._ended.bind(zC, yC), pC)), FC || setTimeout((function() {
                  zC._emit("play", yC._id), zC._loadQueue()
                }), 0)
              };
              "running" === cC.state && "interrupted" !== cC.ctx.state ? tC() : (zC._playLock = !0, zC.once("resume", tC), zC._clearTimer(yC._id))
            } else {
              var JC = function() {
                iC.currentTime = GC, iC.muted = yC._muted || zC._muted || cC._muted || iC.muted, iC.volume = yC._volume * cC.volume(), iC.playbackRate = yC._rate;
                try {
                  var IC = iC.play();
                  if (IC && "undefined" !== typeof Promise && (IC instanceof Promise || "function" === typeof IC.then) ? (zC._playLock = !0, NC(), IC.then((function() {
                      zC._playLock = !1, iC._unlocked = !0, FC ? zC._loadQueue() : zC._emit("play", yC._id)
                    })).catch((function() {
                      zC._playLock = !1, zC._emit("playerror", yC._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), yC._ended = !0, yC._paused = !0
                    }))) : FC || (zC._playLock = !1, NC(), zC._emit("play", yC._id)), iC.playbackRate = yC._rate, iC.paused) return void zC._emit("playerror", yC._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== CC || yC._loop ? zC._endTimers[yC._id] = setTimeout(zC._ended.bind(zC, yC), pC) : (zC._endTimers[yC._id] = function() {
                    zC._ended(yC), iC.removeEventListener("ended", zC._endTimers[yC._id], !1)
                  }, iC.addEventListener("ended", zC._endTimers[yC._id], !1))
                } catch (wC) {
                  zC._emit("playerror", yC._id, wC)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === iC.src && (iC.src = zC._src, iC.load());
              var fC = window && window.ejecta || !iC.readyState && cC._navigator.isCocoonJS;
              if (iC.readyState >= 3 || fC) JC();
              else {
                zC._playLock = !0, zC._state = "loading";
                var UC = function() {
                  zC._state = "loaded", JC(), iC.removeEventListener(cC._canPlayEvent, UC, !1)
                };
                iC.addEventListener(cC._canPlayEvent, UC, !1), zC._clearTimer(yC._id)
              }
            }
            return yC._id
          }
          zC._ended(yC)
        },
        pause: function(CC) {
          var FC = this;
          if ("loaded" !== FC._state || FC._playLock) return FC._queue.push({
            event: "pause",
            action: function() {
              FC.pause(CC)
            }
          }), FC;
          for (var zC = FC._getSoundIds(CC), IC = 0; IC < zC.length; IC++) {
            FC._clearTimer(zC[IC]);
            var wC = FC._soundById(zC[IC]);
            if (wC && !wC._paused && (wC._seek = FC.seek(zC[IC]), wC._rateSeek = 0, wC._paused = !0, FC._stopFade(zC[IC]), wC._node))
              if (FC._webAudio) {
                if (!wC._node.bufferSource) continue;
                "undefined" === typeof wC._node.bufferSource.stop ? wC._node.bufferSource.noteOff(0) : wC._node.bufferSource.stop(0), FC._cleanBuffer(wC._node)
              } else isNaN(wC._node.duration) && wC._node.duration !== 1 / 0 || wC._node.pause();
            arguments[1] || FC._emit("pause", wC ? wC._id : null)
          }
          return FC
        },
        stop: function(CC, FC) {
          var zC = this;
          if ("loaded" !== zC._state || zC._playLock) return zC._queue.push({
            event: "stop",
            action: function() {
              zC.stop(CC)
            }
          }), zC;
          for (var IC = zC._getSoundIds(CC), wC = 0; wC < IC.length; wC++) {
            zC._clearTimer(IC[wC]);
            var cC = zC._soundById(IC[wC]);
            cC && (cC._seek = cC._start || 0, cC._rateSeek = 0, cC._paused = !0, cC._ended = !0, zC._stopFade(IC[wC]), cC._node && (zC._webAudio ? cC._node.bufferSource && ("undefined" === typeof cC._node.bufferSource.stop ? cC._node.bufferSource.noteOff(0) : cC._node.bufferSource.stop(0), zC._cleanBuffer(cC._node)) : isNaN(cC._node.duration) && cC._node.duration !== 1 / 0 || (cC._node.currentTime = cC._start || 0, cC._node.pause(), cC._node.duration === 1 / 0 && zC._clearSound(cC._node))), FC || zC._emit("stop", cC._id))
          }
          return zC
        },
        mute: function(CC, FC) {
          var zC = this;
          if ("loaded" !== zC._state || zC._playLock) return zC._queue.push({
            event: "mute",
            action: function() {
              zC.mute(CC, FC)
            }
          }), zC;
          if ("undefined" === typeof FC) {
            if ("boolean" !== typeof CC) return zC._muted;
            zC._muted = CC
          }
          for (var IC = zC._getSoundIds(FC), wC = 0; wC < IC.length; wC++) {
            var gC = zC._soundById(IC[wC]);
            gC && (gC._muted = CC, gC._interval && zC._stopFade(gC._id), zC._webAudio && gC._node ? gC._node.gain.setValueAtTime(CC ? 0 : gC._volume, cC.ctx.currentTime) : gC._node && (gC._node.muted = !!cC._muted || CC), zC._emit("mute", gC._id))
          }
          return zC
        },
        volume: function() {
          var CC, FC, zC, IC = this,
            wC = arguments;
          if (0 === wC.length) return IC._volume;
          if (1 === wC.length || 2 === wC.length && "undefined" === typeof wC[1] ? IC._getSoundIds().indexOf(wC[0]) >= 0 ? FC = parseInt(wC[0], 10) : CC = parseFloat(wC[0]) : wC.length >= 2 && (CC = parseFloat(wC[0]), FC = parseInt(wC[1], 10)), !("undefined" !== typeof CC && CC >= 0 && CC <= 1)) return (zC = FC ? IC._soundById(FC) : IC._sounds[0]) ? zC._volume : 0;
          if ("loaded" !== IC._state || IC._playLock) return IC._queue.push({
            event: "volume",
            action: function() {
              IC.volume.apply(IC, wC)
            }
          }), IC;
          "undefined" === typeof FC && (IC._volume = CC), FC = IC._getSoundIds(FC);
          for (var gC = 0; gC < FC.length; gC++)(zC = IC._soundById(FC[gC])) && (zC._volume = CC, wC[2] || IC._stopFade(FC[gC]), IC._webAudio && zC._node && !zC._muted ? zC._node.gain.setValueAtTime(CC, cC.ctx.currentTime) : zC._node && !zC._muted && (zC._node.volume = CC * cC.volume()), IC._emit("volume", zC._id));
          return IC
        },
        fade: function(CC, FC, zC, IC) {
          var wC = this;
          if ("loaded" !== wC._state || wC._playLock) return wC._queue.push({
            event: "fade",
            action: function() {
              wC.fade(CC, FC, zC, IC)
            }
          }), wC;
          CC = Math.min(Math.max(0, parseFloat(CC)), 1), FC = Math.min(Math.max(0, parseFloat(FC)), 1), zC = parseFloat(zC), wC.volume(CC, IC);
          for (var gC = wC._getSoundIds(IC), yC = 0; yC < gC.length; yC++) {
            var kC = wC._soundById(gC[yC]);
            if (kC) {
              if (IC || wC._stopFade(gC[yC]), wC._webAudio && !kC._muted) {
                var GC = cC.ctx.currentTime,
                  vC = GC + zC / 1e3;
                kC._volume = CC, kC._node.gain.setValueAtTime(CC, GC), kC._node.gain.linearRampToValueAtTime(FC, vC)
              }
              wC._startFadeInterval(kC, CC, FC, zC, gC[yC], "undefined" === typeof IC)
            }
          }
          return wC
        },
        _startFadeInterval: function(CC, FC, zC, IC, wC, cC) {
          var gC = this,
            yC = FC,
            kC = zC - FC,
            GC = Math.abs(kC / .01),
            vC = Math.max(4, GC > 0 ? IC / GC : IC),
            pC = Date.now();
          CC._fadeTo = zC, CC._interval = setInterval((function() {
            var wC = (Date.now() - pC) / IC;
            pC = Date.now(), yC += kC * wC, yC = Math.round(100 * yC) / 100, yC = kC < 0 ? Math.max(zC, yC) : Math.min(zC, yC), gC._webAudio ? CC._volume = yC : gC.volume(yC, CC._id, !0), cC && (gC._volume = yC), (zC < FC && yC <= zC || zC > FC && yC >= zC) && (clearInterval(CC._interval), CC._interval = null, CC._fadeTo = null, gC.volume(zC, CC._id), gC._emit("fade", CC._id))
          }), vC)
        },
        _stopFade: function(CC) {
          var FC = this,
            zC = FC._soundById(CC);
          return zC && zC._interval && (FC._webAudio && zC._node.gain.cancelScheduledValues(cC.ctx.currentTime), clearInterval(zC._interval), zC._interval = null, FC.volume(zC._fadeTo, CC), zC._fadeTo = null, FC._emit("fade", CC)), FC
        },
        loop: function() {
          var CC, FC, zC, IC = this,
            wC = arguments;
          if (0 === wC.length) return IC._loop;
          if (1 === wC.length) {
            if ("boolean" !== typeof wC[0]) return !!(zC = IC._soundById(parseInt(wC[0], 10))) && zC._loop;
            CC = wC[0], IC._loop = CC
          } else 2 === wC.length && (CC = wC[0], FC = parseInt(wC[1], 10));
          for (var cC = IC._getSoundIds(FC), gC = 0; gC < cC.length; gC++)(zC = IC._soundById(cC[gC])) && (zC._loop = CC, IC._webAudio && zC._node && zC._node.bufferSource && (zC._node.bufferSource.loop = CC, CC && (zC._node.bufferSource.loopStart = zC._start || 0, zC._node.bufferSource.loopEnd = zC._stop, IC.playing(cC[gC]) && (IC.pause(cC[gC], !0), IC.play(cC[gC], !0)))));
          return IC
        },
        rate: function() {
          var CC, FC, zC, IC = this,
            wC = arguments;
          if (0 === wC.length) FC = IC._sounds[0]._id;
          else if (1 === wC.length) {
            IC._getSoundIds().indexOf(wC[0]) >= 0 ? FC = parseInt(wC[0], 10) : CC = parseFloat(wC[0])
          } else 2 === wC.length && (CC = parseFloat(wC[0]), FC = parseInt(wC[1], 10));
          if ("number" !== typeof CC) return (zC = IC._soundById(FC)) ? zC._rate : IC._rate;
          if ("loaded" !== IC._state || IC._playLock) return IC._queue.push({
            event: "rate",
            action: function() {
              IC.rate.apply(IC, wC)
            }
          }), IC;
          "undefined" === typeof FC && (IC._rate = CC), FC = IC._getSoundIds(FC);
          for (var gC = 0; gC < FC.length; gC++)
            if (zC = IC._soundById(FC[gC])) {
              IC.playing(FC[gC]) && (zC._rateSeek = IC.seek(FC[gC]), zC._playStart = IC._webAudio ? cC.ctx.currentTime : zC._playStart), zC._rate = CC, IC._webAudio && zC._node && zC._node.bufferSource ? zC._node.bufferSource.playbackRate.setValueAtTime(CC, cC.ctx.currentTime) : zC._node && (zC._node.playbackRate = CC);
              var yC = IC.seek(FC[gC]),
                kC = 1e3 * ((IC._sprite[zC._sprite][0] + IC._sprite[zC._sprite][1]) / 1e3 - yC) / Math.abs(zC._rate);
              !IC._endTimers[FC[gC]] && zC._paused || (IC._clearTimer(FC[gC]), IC._endTimers[FC[gC]] = setTimeout(IC._ended.bind(IC, zC), kC)), IC._emit("rate", zC._id)
            } return IC
        },
        seek: function() {
          var CC, FC, zC = this,
            IC = arguments;
          if (0 === IC.length) zC._sounds.length && (FC = zC._sounds[0]._id);
          else if (1 === IC.length) {
            zC._getSoundIds().indexOf(IC[0]) >= 0 ? FC = parseInt(IC[0], 10) : zC._sounds.length && (FC = zC._sounds[0]._id, CC = parseFloat(IC[0]))
          } else 2 === IC.length && (CC = parseFloat(IC[0]), FC = parseInt(IC[1], 10));
          if ("undefined" === typeof FC) return 0;
          if ("number" === typeof CC && ("loaded" !== zC._state || zC._playLock)) return zC._queue.push({
            event: "seek",
            action: function() {
              zC.seek.apply(zC, IC)
            }
          }), zC;
          var wC = zC._soundById(FC);
          if (wC) {
            if (!("number" === typeof CC && CC >= 0)) {
              if (zC._webAudio) {
                var gC = zC.playing(FC) ? cC.ctx.currentTime - wC._playStart : 0,
                  yC = wC._rateSeek ? wC._rateSeek - wC._seek : 0;
                return wC._seek + (yC + gC * Math.abs(wC._rate))
              }
              return wC._node.currentTime
            }
            var kC = zC.playing(FC);
            kC && zC.pause(FC, !0), wC._seek = CC, wC._ended = !1, zC._clearTimer(FC), zC._webAudio || !wC._node || isNaN(wC._node.duration) || (wC._node.currentTime = CC);
            var GC = function() {
              kC && zC.play(FC, !0), zC._emit("seek", FC)
            };
            if (kC && !zC._webAudio) {
              var vC = function() {
                zC._playLock ? setTimeout(vC, 0) : GC()
              };
              setTimeout(vC, 0)
            } else GC()
          }
          return zC
        },
        playing: function(CC) {
          var FC = this;
          if ("number" === typeof CC) {
            var zC = FC._soundById(CC);
            return !!zC && !zC._paused
          }
          for (var IC = 0; IC < FC._sounds.length; IC++)
            if (!FC._sounds[IC]._paused) return !0;
          return !1
        },
        duration: function(CC) {
          var FC = this,
            zC = FC._duration,
            IC = FC._soundById(CC);
          return IC && (zC = FC._sprite[IC._sprite][1] / 1e3), zC
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var CC = this, FC = CC._sounds, zC = 0; zC < FC.length; zC++) FC[zC]._paused || CC.stop(FC[zC]._id), CC._webAudio || (CC._clearSound(FC[zC]._node), FC[zC]._node.removeEventListener("error", FC[zC]._errorFn, !1), FC[zC]._node.removeEventListener(cC._canPlayEvent, FC[zC]._loadFn, !1), FC[zC]._node.removeEventListener("ended", FC[zC]._endFn, !1), cC._releaseHtml5Audio(FC[zC]._node)), delete FC[zC]._node, CC._clearTimer(FC[zC]._id);
          var IC = cC._howls.indexOf(CC);
          IC >= 0 && cC._howls.splice(IC, 1);
          var wC = !0;
          for (zC = 0; zC < cC._howls.length; zC++)
            if (cC._howls[zC]._src === CC._src || CC._src.indexOf(cC._howls[zC]._src) >= 0) {
              wC = !1;
              break
            } return kC && wC && delete kC[CC._src], cC.noAudio = !1, CC._state = "unloaded", CC._sounds = [], CC = null, null
        },
        on: function(CC, FC, zC, IC) {
          var wC = this["_on" + CC];
          return "function" === typeof FC && wC.push(IC ? {
            id: zC,
            fn: FC,
            once: IC
          } : {
            id: zC,
            fn: FC
          }), this
        },
        off: function(CC, FC, zC) {
          var IC = this,
            wC = IC["_on" + CC],
            cC = 0;
          if ("number" === typeof FC && (zC = FC, FC = null), FC || zC)
            for (cC = 0; cC < wC.length; cC++) {
              var gC = zC === wC[cC].id;
              if (FC === wC[cC].fn && gC || !FC && gC) {
                wC.splice(cC, 1);
                break
              }
            } else if (CC) IC["_on" + CC] = [];
            else {
              var yC = Object.keys(IC);
              for (cC = 0; cC < yC.length; cC++) 0 === yC[cC].indexOf("_on") && Array.isArray(IC[yC[cC]]) && (IC[yC[cC]] = [])
            } return IC
        },
        once: function(CC, FC, zC) {
          return this.on(CC, FC, zC, 1), this
        },
        _emit: function(CC, FC, zC) {
          for (var IC = this, wC = IC["_on" + CC], cC = wC.length - 1; cC >= 0; cC--) wC[cC].id && wC[cC].id !== FC && "load" !== CC || (setTimeout(function(CC) {
            CC.call(this, FC, zC)
          }.bind(IC, wC[cC].fn), 0), wC[cC].once && IC.off(CC, wC[cC].fn, wC[cC].id));
          return IC._loadQueue(CC), IC
        },
        _loadQueue: function(CC) {
          var FC = this;
          if (FC._queue.length > 0) {
            var zC = FC._queue[0];
            zC.event === CC && (FC._queue.shift(), FC._loadQueue()), CC || zC.action()
          }
          return FC
        },
        _ended: function(CC) {
          var FC = this,
            zC = CC._sprite;
          if (!FC._webAudio && CC._node && !CC._node.paused && !CC._node.ended && CC._node.currentTime < CC._stop) return setTimeout(FC._ended.bind(FC, CC), 100), FC;
          var IC = !(!CC._loop && !FC._sprite[zC][2]);
          if (FC._emit("end", CC._id), !FC._webAudio && IC && FC.stop(CC._id, !0).play(CC._id), FC._webAudio && IC) {
            FC._emit("play", CC._id), CC._seek = CC._start || 0, CC._rateSeek = 0, CC._playStart = cC.ctx.currentTime;
            var wC = 1e3 * (CC._stop - CC._start) / Math.abs(CC._rate);
            FC._endTimers[CC._id] = setTimeout(FC._ended.bind(FC, CC), wC)
          }
          return FC._webAudio && !IC && (CC._paused = !0, CC._ended = !0, CC._seek = CC._start || 0, CC._rateSeek = 0, FC._clearTimer(CC._id), FC._cleanBuffer(CC._node), cC._autoSuspend()), FC._webAudio || IC || FC.stop(CC._id, !0), FC
        },
        _clearTimer: function(CC) {
          var FC = this;
          if (FC._endTimers[CC]) {
            if ("function" !== typeof FC._endTimers[CC]) clearTimeout(FC._endTimers[CC]);
            else {
              var zC = FC._soundById(CC);
              zC && zC._node && zC._node.removeEventListener("ended", FC._endTimers[CC], !1)
            }
            delete FC._endTimers[CC]
          }
          return FC
        },
        _soundById: function(CC) {
          for (var FC = this, zC = 0; zC < FC._sounds.length; zC++)
            if (CC === FC._sounds[zC]._id) return FC._sounds[zC];
          return null
        },
        _inactiveSound: function() {
          var CC = this;
          CC._drain();
          for (var FC = 0; FC < CC._sounds.length; FC++)
            if (CC._sounds[FC]._ended) return CC._sounds[FC].reset();
          return new yC(CC)
        },
        _drain: function() {
          var CC = this,
            FC = CC._pool,
            zC = 0,
            IC = 0;
          if (!(CC._sounds.length < FC)) {
            for (IC = 0; IC < CC._sounds.length; IC++) CC._sounds[IC]._ended && zC++;
            for (IC = CC._sounds.length - 1; IC >= 0; IC--) {
              if (zC <= FC) return;
              CC._sounds[IC]._ended && (CC._webAudio && CC._sounds[IC]._node && CC._sounds[IC]._node.disconnect(0), CC._sounds.splice(IC, 1), zC--)
            }
          }
        },
        _getSoundIds: function(CC) {
          if ("undefined" === typeof CC) {
            for (var FC = [], zC = 0; zC < this._sounds.length; zC++) FC.push(this._sounds[zC]._id);
            return FC
          }
          return [CC]
        },
        _refreshBuffer: function(CC) {
          return CC._node.bufferSource = cC.ctx.createBufferSource(), CC._node.bufferSource.buffer = kC[this._src], CC._panner ? CC._node.bufferSource.connect(CC._panner) : CC._node.bufferSource.connect(CC._node), CC._node.bufferSource.loop = CC._loop, CC._loop && (CC._node.bufferSource.loopStart = CC._start || 0, CC._node.bufferSource.loopEnd = CC._stop || 0), CC._node.bufferSource.playbackRate.setValueAtTime(CC._rate, cC.ctx.currentTime), this
        },
        _cleanBuffer: function(CC) {
          var FC = cC._navigator && cC._navigator.vendor.indexOf("Apple") >= 0;
          if (cC._scratchBuffer && CC.bufferSource && (CC.bufferSource.onended = null, CC.bufferSource.disconnect(0), FC)) try {
            CC.bufferSource.buffer = cC._scratchBuffer
          } catch (zC) {}
          return CC.bufferSource = null, this
        },
        _clearSound: function(CC) {
          /MSIE |Trident\//.test(cC._navigator && cC._navigator.userAgent) || (CC.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var yC = function(CC) {
        this._parent = CC, this.init()
      };
      yC.prototype = {
        init: function() {
          var CC = this,
            FC = CC._parent;
          return CC._muted = FC._muted, CC._loop = FC._loop, CC._volume = FC._volume, CC._rate = FC._rate, CC._seek = 0, CC._paused = !0, CC._ended = !0, CC._sprite = "__default", CC._id = ++cC._counter, FC._sounds.push(CC), CC.create(), CC
        },
        create: function() {
          var CC = this,
            FC = CC._parent,
            zC = cC._muted || CC._muted || CC._parent._muted ? 0 : CC._volume;
          return FC._webAudio ? (CC._node = "undefined" === typeof cC.ctx.createGain ? cC.ctx.createGainNode() : cC.ctx.createGain(), CC._node.gain.setValueAtTime(zC, cC.ctx.currentTime), CC._node.paused = !0, CC._node.connect(cC.masterGain)) : cC.noAudio || (CC._node = cC._obtainHtml5Audio(), CC._errorFn = CC._errorListener.bind(CC), CC._node.addEventListener("error", CC._errorFn, !1), CC._loadFn = CC._loadListener.bind(CC), CC._node.addEventListener(cC._canPlayEvent, CC._loadFn, !1), CC._endFn = CC._endListener.bind(CC), CC._node.addEventListener("ended", CC._endFn, !1), CC._node.src = FC._src, CC._node.preload = !0 === FC._preload ? "auto" : FC._preload, CC._node.volume = zC * cC.volume(), CC._node.load()), CC
        },
        reset: function() {
          var CC = this,
            FC = CC._parent;
          return CC._muted = FC._muted, CC._loop = FC._loop, CC._volume = FC._volume, CC._rate = FC._rate, CC._seek = 0, CC._rateSeek = 0, CC._paused = !0, CC._ended = !0, CC._sprite = "__default", CC._id = ++cC._counter, CC
        },
        _errorListener: function() {
          var CC = this;
          CC._parent._emit("loaderror", CC._id, CC._node.error ? CC._node.error.code : 0), CC._node.removeEventListener("error", CC._errorFn, !1)
        },
        _loadListener: function() {
          var CC = this,
            FC = CC._parent;
          FC._duration = Math.ceil(10 * CC._node.duration) / 10, 0 === Object.keys(FC._sprite).length && (FC._sprite = {
            __default: [0, 1e3 * FC._duration]
          }), "loaded" !== FC._state && (FC._state = "loaded", FC._emit("load"), FC._loadQueue()), CC._node.removeEventListener(cC._canPlayEvent, CC._loadFn, !1)
        },
        _endListener: function() {
          var CC = this,
            FC = CC._parent;
          FC._duration === 1 / 0 && (FC._duration = Math.ceil(10 * CC._node.duration) / 10, FC._sprite.__default[1] === 1 / 0 && (FC._sprite.__default[1] = 1e3 * FC._duration), FC._ended(CC)), CC._node.removeEventListener("ended", CC._endFn, !1)
        }
      };
      var kC = {},
        GC = function(CC) {
          var FC = CC._src;
          if (kC[FC]) return CC._duration = kC[FC].duration, void nC(CC);
          if (/^data:[^;]+;base64,/.test(FC)) {
            for (var zC = atob(FC.split(",")[1]), IC = new Uint8Array(zC.length), wC = 0; wC < zC.length; ++wC) IC[wC] = zC.charCodeAt(wC);
            pC(IC.buffer, CC)
          } else {
            var cC = new XMLHttpRequest;
            cC.open(CC._xhr.method, FC, !0), cC.withCredentials = CC._xhr.withCredentials, cC.responseType = "arraybuffer", CC._xhr.headers && Object.keys(CC._xhr.headers).forEach((function(FC) {
              cC.setRequestHeader(FC, CC._xhr.headers[FC])
            })), cC.onload = function() {
              var FC = (cC.status + "")[0];
              "0" === FC || "2" === FC || "3" === FC ? pC(cC.response, CC) : CC._emit("loaderror", null, "Failed loading audio file with status: " + cC.status + ".")
            }, cC.onerror = function() {
              CC._webAudio && (CC._html5 = !0, CC._webAudio = !1, CC._sounds = [], delete kC[FC], CC.load())
            }, vC(cC)
          }
        },
        vC = function(CC) {
          try {
            CC.send()
          } catch (FC) {
            CC.onerror()
          }
        },
        pC = function(CC, FC) {
          var zC = function() {
              FC._emit("loaderror", null, "Decoding audio data failed.")
            },
            IC = function(CC) {
              CC && FC._sounds.length > 0 ? (kC[FC._src] = CC, nC(FC, CC)) : zC()
            };
          "undefined" !== typeof Promise && 1 === cC.ctx.decodeAudioData.length ? cC.ctx.decodeAudioData(CC).then(IC).catch(zC) : cC.ctx.decodeAudioData(CC, IC, zC)
        },
        nC = function(CC, FC) {
          FC && !CC._duration && (CC._duration = FC.duration), 0 === Object.keys(CC._sprite).length && (CC._sprite = {
            __default: [0, 1e3 * CC._duration]
          }), "loaded" !== CC._state && (CC._state = "loaded", CC._emit("load"), CC._loadQueue())
        },
        MC = function() {
          if (cC.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? cC.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? cC.ctx = new webkitAudioContext : cC.usingWebAudio = !1
            } catch (wC) {
              cC.usingWebAudio = !1
            }
            cC.ctx || (cC.usingWebAudio = !1);
            var CC = /iP(hone|od|ad)/.test(cC._navigator && cC._navigator.platform),
              FC = cC._navigator && cC._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              zC = FC ? parseInt(FC[1], 10) : null;
            if (CC && zC && zC < 9) {
              var IC = /safari/.test(cC._navigator && cC._navigator.userAgent.toLowerCase());
              cC._navigator && !IC && (cC.usingWebAudio = !1)
            }
            cC.usingWebAudio && (cC.masterGain = "undefined" === typeof cC.ctx.createGain ? cC.ctx.createGainNode() : cC.ctx.createGain(), cC.masterGain.gain.setValueAtTime(cC._muted ? 0 : cC._volume, cC.ctx.currentTime), cC.masterGain.connect(cC.ctx.destination)), cC._setup()
          }
        };
      void 0 === (IC = function() {
        return {
          Howler: cC,
          Howl: gC
        }
      }.apply(FC, [])) || (CC.exports = IC), FC.Howler = cC, FC.Howl = gC, "undefined" !== typeof zC.g ? (zC.g.HowlerGlobal = wC, zC.g.Howler = cC, zC.g.Howl = gC, zC.g.Sound = yC) : "undefined" !== typeof window && (window.HowlerGlobal = wC, window.Howler = cC, window.Howl = gC, window.Sound = yC)
    }(),
    function() {
      var CC;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(CC) {
        var FC = this;
        if (!FC.ctx || !FC.ctx.listener) return FC;
        for (var zC = FC._howls.length - 1; zC >= 0; zC--) FC._howls[zC].stereo(CC);
        return FC
      }, HowlerGlobal.prototype.pos = function(CC, FC, zC) {
        var IC = this;
        return IC.ctx && IC.ctx.listener ? (FC = "number" !== typeof FC ? IC._pos[1] : FC, zC = "number" !== typeof zC ? IC._pos[2] : zC, "number" !== typeof CC ? IC._pos : (IC._pos = [CC, FC, zC], "undefined" !== typeof IC.ctx.listener.positionX ? (IC.ctx.listener.positionX.setTargetAtTime(IC._pos[0], Howler.ctx.currentTime, .1), IC.ctx.listener.positionY.setTargetAtTime(IC._pos[1], Howler.ctx.currentTime, .1), IC.ctx.listener.positionZ.setTargetAtTime(IC._pos[2], Howler.ctx.currentTime, .1)) : IC.ctx.listener.setPosition(IC._pos[0], IC._pos[1], IC._pos[2]), IC)) : IC
      }, HowlerGlobal.prototype.orientation = function(CC, FC, zC, IC, wC, cC) {
        var gC = this;
        if (!gC.ctx || !gC.ctx.listener) return gC;
        var yC = gC._orientation;
        return FC = "number" !== typeof FC ? yC[1] : FC, zC = "number" !== typeof zC ? yC[2] : zC, IC = "number" !== typeof IC ? yC[3] : IC, wC = "number" !== typeof wC ? yC[4] : wC, cC = "number" !== typeof cC ? yC[5] : cC, "number" !== typeof CC ? yC : (gC._orientation = [CC, FC, zC, IC, wC, cC], "undefined" !== typeof gC.ctx.listener.forwardX ? (gC.ctx.listener.forwardX.setTargetAtTime(CC, Howler.ctx.currentTime, .1), gC.ctx.listener.forwardY.setTargetAtTime(FC, Howler.ctx.currentTime, .1), gC.ctx.listener.forwardZ.setTargetAtTime(zC, Howler.ctx.currentTime, .1), gC.ctx.listener.upX.setTargetAtTime(IC, Howler.ctx.currentTime, .1), gC.ctx.listener.upY.setTargetAtTime(wC, Howler.ctx.currentTime, .1), gC.ctx.listener.upZ.setTargetAtTime(cC, Howler.ctx.currentTime, .1)) : gC.ctx.listener.setOrientation(CC, FC, zC, IC, wC, cC), gC)
      }, Howl.prototype.init = (CC = Howl.prototype.init, function(FC) {
        var zC = this;
        return zC._orientation = FC.orientation || [1, 0, 0], zC._stereo = FC.stereo || null, zC._pos = FC.pos || null, zC._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof FC.coneInnerAngle ? FC.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof FC.coneOuterAngle ? FC.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof FC.coneOuterGain ? FC.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof FC.distanceModel ? FC.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof FC.maxDistance ? FC.maxDistance : 1e4,
          panningModel: "undefined" !== typeof FC.panningModel ? FC.panningModel : "HRTF",
          refDistance: "undefined" !== typeof FC.refDistance ? FC.refDistance : 1,
          rolloffFactor: "undefined" !== typeof FC.rolloffFactor ? FC.rolloffFactor : 1
        }, zC._onstereo = FC.onstereo ? [{
          fn: FC.onstereo
        }] : [], zC._onpos = FC.onpos ? [{
          fn: FC.onpos
        }] : [], zC._onorientation = FC.onorientation ? [{
          fn: FC.onorientation
        }] : [], CC.call(this, FC)
      }), Howl.prototype.stereo = function(CC, zC) {
        var IC = this;
        if (!IC._webAudio) return IC;
        if ("loaded" !== IC._state) return IC._queue.push({
          event: "stereo",
          action: function() {
            IC.stereo(CC, zC)
          }
        }), IC;
        var wC = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof zC) {
          if ("number" !== typeof CC) return IC._stereo;
          IC._stereo = CC, IC._pos = [CC, 0, 0]
        }
        for (var cC = IC._getSoundIds(zC), gC = 0; gC < cC.length; gC++) {
          var yC = IC._soundById(cC[gC]);
          if (yC) {
            if ("number" !== typeof CC) return yC._stereo;
            yC._stereo = CC, yC._pos = [CC, 0, 0], yC._node && (yC._pannerAttr.panningModel = "equalpower", yC._panner && yC._panner.pan || FC(yC, wC), "spatial" === wC ? "undefined" !== typeof yC._panner.positionX ? (yC._panner.positionX.setValueAtTime(CC, Howler.ctx.currentTime), yC._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), yC._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : yC._panner.setPosition(CC, 0, 0) : yC._panner.pan.setValueAtTime(CC, Howler.ctx.currentTime)), IC._emit("stereo", yC._id)
          }
        }
        return IC
      }, Howl.prototype.pos = function(CC, zC, IC, wC) {
        var cC = this;
        if (!cC._webAudio) return cC;
        if ("loaded" !== cC._state) return cC._queue.push({
          event: "pos",
          action: function() {
            cC.pos(CC, zC, IC, wC)
          }
        }), cC;
        if (zC = "number" !== typeof zC ? 0 : zC, IC = "number" !== typeof IC ? -.5 : IC, "undefined" === typeof wC) {
          if ("number" !== typeof CC) return cC._pos;
          cC._pos = [CC, zC, IC]
        }
        for (var gC = cC._getSoundIds(wC), yC = 0; yC < gC.length; yC++) {
          var kC = cC._soundById(gC[yC]);
          if (kC) {
            if ("number" !== typeof CC) return kC._pos;
            kC._pos = [CC, zC, IC], kC._node && (kC._panner && !kC._panner.pan || FC(kC, "spatial"), "undefined" !== typeof kC._panner.positionX ? (kC._panner.positionX.setValueAtTime(CC, Howler.ctx.currentTime), kC._panner.positionY.setValueAtTime(zC, Howler.ctx.currentTime), kC._panner.positionZ.setValueAtTime(IC, Howler.ctx.currentTime)) : kC._panner.setPosition(CC, zC, IC)), cC._emit("pos", kC._id)
          }
        }
        return cC
      }, Howl.prototype.orientation = function(CC, zC, IC, wC) {
        var cC = this;
        if (!cC._webAudio) return cC;
        if ("loaded" !== cC._state) return cC._queue.push({
          event: "orientation",
          action: function() {
            cC.orientation(CC, zC, IC, wC)
          }
        }), cC;
        if (zC = "number" !== typeof zC ? cC._orientation[1] : zC, IC = "number" !== typeof IC ? cC._orientation[2] : IC, "undefined" === typeof wC) {
          if ("number" !== typeof CC) return cC._orientation;
          cC._orientation = [CC, zC, IC]
        }
        for (var gC = cC._getSoundIds(wC), yC = 0; yC < gC.length; yC++) {
          var kC = cC._soundById(gC[yC]);
          if (kC) {
            if ("number" !== typeof CC) return kC._orientation;
            kC._orientation = [CC, zC, IC], kC._node && (kC._panner || (kC._pos || (kC._pos = cC._pos || [0, 0, -.5]), FC(kC, "spatial")), "undefined" !== typeof kC._panner.orientationX ? (kC._panner.orientationX.setValueAtTime(CC, Howler.ctx.currentTime), kC._panner.orientationY.setValueAtTime(zC, Howler.ctx.currentTime), kC._panner.orientationZ.setValueAtTime(IC, Howler.ctx.currentTime)) : kC._panner.setOrientation(CC, zC, IC)), cC._emit("orientation", kC._id)
          }
        }
        return cC
      }, Howl.prototype.pannerAttr = function() {
        var CC, zC, IC, wC = this,
          cC = arguments;
        if (!wC._webAudio) return wC;
        if (0 === cC.length) return wC._pannerAttr;
        if (1 === cC.length) {
          if ("object" !== typeof cC[0]) return (IC = wC._soundById(parseInt(cC[0], 10))) ? IC._pannerAttr : wC._pannerAttr;
          CC = cC[0], "undefined" === typeof zC && (CC.pannerAttr || (CC.pannerAttr = {
            coneInnerAngle: CC.coneInnerAngle,
            coneOuterAngle: CC.coneOuterAngle,
            coneOuterGain: CC.coneOuterGain,
            distanceModel: CC.distanceModel,
            maxDistance: CC.maxDistance,
            refDistance: CC.refDistance,
            rolloffFactor: CC.rolloffFactor,
            panningModel: CC.panningModel
          }), wC._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof CC.pannerAttr.coneInnerAngle ? CC.pannerAttr.coneInnerAngle : wC._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof CC.pannerAttr.coneOuterAngle ? CC.pannerAttr.coneOuterAngle : wC._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof CC.pannerAttr.coneOuterGain ? CC.pannerAttr.coneOuterGain : wC._coneOuterGain,
            distanceModel: "undefined" !== typeof CC.pannerAttr.distanceModel ? CC.pannerAttr.distanceModel : wC._distanceModel,
            maxDistance: "undefined" !== typeof CC.pannerAttr.maxDistance ? CC.pannerAttr.maxDistance : wC._maxDistance,
            refDistance: "undefined" !== typeof CC.pannerAttr.refDistance ? CC.pannerAttr.refDistance : wC._refDistance,
            rolloffFactor: "undefined" !== typeof CC.pannerAttr.rolloffFactor ? CC.pannerAttr.rolloffFactor : wC._rolloffFactor,
            panningModel: "undefined" !== typeof CC.pannerAttr.panningModel ? CC.pannerAttr.panningModel : wC._panningModel
          })
        } else 2 === cC.length && (CC = cC[0], zC = parseInt(cC[1], 10));
        for (var gC = wC._getSoundIds(zC), yC = 0; yC < gC.length; yC++)
          if (IC = wC._soundById(gC[yC])) {
            var kC = IC._pannerAttr;
            kC = {
              coneInnerAngle: "undefined" !== typeof CC.coneInnerAngle ? CC.coneInnerAngle : kC.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof CC.coneOuterAngle ? CC.coneOuterAngle : kC.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof CC.coneOuterGain ? CC.coneOuterGain : kC.coneOuterGain,
              distanceModel: "undefined" !== typeof CC.distanceModel ? CC.distanceModel : kC.distanceModel,
              maxDistance: "undefined" !== typeof CC.maxDistance ? CC.maxDistance : kC.maxDistance,
              refDistance: "undefined" !== typeof CC.refDistance ? CC.refDistance : kC.refDistance,
              rolloffFactor: "undefined" !== typeof CC.rolloffFactor ? CC.rolloffFactor : kC.rolloffFactor,
              panningModel: "undefined" !== typeof CC.panningModel ? CC.panningModel : kC.panningModel
            };
            var GC = IC._panner;
            GC ? (GC.coneInnerAngle = kC.coneInnerAngle, GC.coneOuterAngle = kC.coneOuterAngle, GC.coneOuterGain = kC.coneOuterGain, GC.distanceModel = kC.distanceModel, GC.maxDistance = kC.maxDistance, GC.refDistance = kC.refDistance, GC.rolloffFactor = kC.rolloffFactor, GC.panningModel = kC.panningModel) : (IC._pos || (IC._pos = wC._pos || [0, 0, -.5]), FC(IC, "spatial"))
          } return wC
      }, Sound.prototype.init = function(CC) {
        return function() {
          var FC = this,
            zC = FC._parent;
          FC._orientation = zC._orientation, FC._stereo = zC._stereo, FC._pos = zC._pos, FC._pannerAttr = zC._pannerAttr, CC.call(this), FC._stereo ? zC.stereo(FC._stereo) : FC._pos && zC.pos(FC._pos[0], FC._pos[1], FC._pos[2], FC._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(CC) {
        return function() {
          var FC = this,
            zC = FC._parent;
          return FC._orientation = zC._orientation, FC._stereo = zC._stereo, FC._pos = zC._pos, FC._pannerAttr = zC._pannerAttr, FC._stereo ? zC.stereo(FC._stereo) : FC._pos ? zC.pos(FC._pos[0], FC._pos[1], FC._pos[2], FC._id) : FC._panner && (FC._panner.disconnect(0), FC._panner = void 0, zC._refreshBuffer(FC)), CC.call(this)
        }
      }(Sound.prototype.reset);
      var FC = function(CC, FC) {
        "spatial" === (FC = FC || "spatial") ? (CC._panner = Howler.ctx.createPanner(), CC._panner.coneInnerAngle = CC._pannerAttr.coneInnerAngle, CC._panner.coneOuterAngle = CC._pannerAttr.coneOuterAngle, CC._panner.coneOuterGain = CC._pannerAttr.coneOuterGain, CC._panner.distanceModel = CC._pannerAttr.distanceModel, CC._panner.maxDistance = CC._pannerAttr.maxDistance, CC._panner.refDistance = CC._pannerAttr.refDistance, CC._panner.rolloffFactor = CC._pannerAttr.rolloffFactor, CC._panner.panningModel = CC._pannerAttr.panningModel, "undefined" !== typeof CC._panner.positionX ? (CC._panner.positionX.setValueAtTime(CC._pos[0], Howler.ctx.currentTime), CC._panner.positionY.setValueAtTime(CC._pos[1], Howler.ctx.currentTime), CC._panner.positionZ.setValueAtTime(CC._pos[2], Howler.ctx.currentTime)) : CC._panner.setPosition(CC._pos[0], CC._pos[1], CC._pos[2]), "undefined" !== typeof CC._panner.orientationX ? (CC._panner.orientationX.setValueAtTime(CC._orientation[0], Howler.ctx.currentTime), CC._panner.orientationY.setValueAtTime(CC._orientation[1], Howler.ctx.currentTime), CC._panner.orientationZ.setValueAtTime(CC._orientation[2], Howler.ctx.currentTime)) : CC._panner.setOrientation(CC._orientation[0], CC._orientation[1], CC._orientation[2])) : (CC._panner = Howler.ctx.createStereoPanner(), CC._panner.pan.setValueAtTime(CC._stereo, Howler.ctx.currentTime)), CC._panner.connect(CC._node), CC._paused || CC._parent.pause(CC._id, !0).play(CC._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);