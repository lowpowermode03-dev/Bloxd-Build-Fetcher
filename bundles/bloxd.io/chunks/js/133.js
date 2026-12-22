/*! For license information please see txy4so.133.d78fcad8.chunk.js.LICENSE.txt */
export const id = 133;
export const ids = [133];
export const modules = {
  7840: (FF, LF, yF) => {
    var EF;
    ! function() {
      var VF = function() {
        this.init()
      };
      VF.prototype = {
        init: function() {
          var FF = this || UF;
          return FF._counter = 1e3, FF._html5AudioPool = [], FF.html5PoolSize = 10, FF._codecs = {}, FF._howls = [], FF._muted = !1, FF._volume = 1, FF._canPlayEvent = "canplaythrough", FF._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, FF.masterGain = null, FF.noAudio = !1, FF.usingWebAudio = !0, FF.autoSuspend = !0, FF.ctx = null, FF.autoUnlock = !0, FF._setup(), FF
        },
        volume: function(FF) {
          var LF = this || UF;
          if (FF = parseFloat(FF), LF.ctx || CF(), "undefined" !== typeof FF && FF >= 0 && FF <= 1) {
            if (LF._volume = FF, LF._muted) return LF;
            LF.usingWebAudio && LF.masterGain.gain.setValueAtTime(FF, UF.ctx.currentTime);
            for (var yF = 0; yF < LF._howls.length; yF++)
              if (!LF._howls[yF]._webAudio)
                for (var EF = LF._howls[yF]._getSoundIds(), VF = 0; VF < EF.length; VF++) {
                  var ZF = LF._howls[yF]._soundById(EF[VF]);
                  ZF && ZF._node && (ZF._node.volume = ZF._volume * FF)
                }
            return LF
          }
          return LF._volume
        },
        mute: function(FF) {
          var LF = this || UF;
          LF.ctx || CF(), LF._muted = FF, LF.usingWebAudio && LF.masterGain.gain.setValueAtTime(FF ? 0 : LF._volume, UF.ctx.currentTime);
          for (var yF = 0; yF < LF._howls.length; yF++)
            if (!LF._howls[yF]._webAudio)
              for (var EF = LF._howls[yF]._getSoundIds(), VF = 0; VF < EF.length; VF++) {
                var ZF = LF._howls[yF]._soundById(EF[VF]);
                ZF && ZF._node && (ZF._node.muted = !!FF || ZF._muted)
              }
          return LF
        },
        stop: function() {
          for (var FF = this || UF, LF = 0; LF < FF._howls.length; LF++) FF._howls[LF].stop();
          return FF
        },
        unload: function() {
          for (var FF = this || UF, LF = FF._howls.length - 1; LF >= 0; LF--) FF._howls[LF].unload();
          return FF.usingWebAudio && FF.ctx && "undefined" !== typeof FF.ctx.close && (FF.ctx.close(), FF.ctx = null, CF()), FF
        },
        codecs: function(FF) {
          return (this || UF)._codecs[FF.replace(/^x-/, "")]
        },
        _setup: function() {
          var FF = this || UF;
          if (FF.state = FF.ctx && FF.ctx.state || "suspended", FF._autoSuspend(), !FF.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (FF._canPlayEvent = "canplay")
            } catch (LF) {
              FF.noAudio = !0
            } else FF.noAudio = !0;
          try {
            (new Audio).muted && (FF.noAudio = !0)
          } catch (LF) {}
          return FF.noAudio || FF._setupCodecs(), FF
        },
        _setupCodecs: function() {
          var FF = this || UF,
            LF = null;
          try {
            LF = "undefined" !== typeof Audio ? new Audio : null
          } catch (NF) {
            return FF
          }
          if (!LF || "function" !== typeof LF.canPlayType) return FF;
          var yF = LF.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            EF = FF._navigator ? FF._navigator.userAgent : "",
            VF = EF.match(/OPR\/([0-6].)/g),
            ZF = VF && parseInt(VF[0].split("/")[1], 10) < 33,
            pF = -1 !== EF.indexOf("Safari") && -1 === EF.indexOf("Chrome"),
            uF = EF.match(/Version\/(.*?) /),
            HF = pF && uF && parseInt(uF[1], 10) < 15;
          return FF._codecs = {
            mp3: !(ZF || !yF && !LF.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!yF,
            opus: !!LF.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!LF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!LF.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(LF.canPlayType('audio/wav; codecs="1"') || LF.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!LF.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!LF.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(LF.canPlayType("audio/x-m4a;") || LF.canPlayType("audio/m4a;") || LF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(LF.canPlayType("audio/x-m4b;") || LF.canPlayType("audio/m4b;") || LF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(LF.canPlayType("audio/x-mp4;") || LF.canPlayType("audio/mp4;") || LF.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(HF || !LF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(HF || !LF.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!LF.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(LF.canPlayType("audio/x-flac;") || LF.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, FF
        },
        _unlockAudio: function() {
          var FF = this || UF;
          if (!FF._audioUnlocked && FF.ctx) {
            FF._audioUnlocked = !1, FF.autoUnlock = !1, FF._mobileUnloaded || 44100 === FF.ctx.sampleRate || (FF._mobileUnloaded = !0, FF.unload()), FF._scratchBuffer = FF.ctx.createBuffer(1, 1, 22050);
            var LF = function(yF) {
              for (; FF._html5AudioPool.length < FF.html5PoolSize;) try {
                var EF = new Audio;
                EF._unlocked = !0, FF._releaseHtml5Audio(EF)
              } catch (yF) {
                FF.noAudio = !0;
                break
              }
              for (var VF = 0; VF < FF._howls.length; VF++)
                if (!FF._howls[VF]._webAudio)
                  for (var UF = FF._howls[VF]._getSoundIds(), ZF = 0; ZF < UF.length; ZF++) {
                    var pF = FF._howls[VF]._soundById(UF[ZF]);
                    pF && pF._node && !pF._node._unlocked && (pF._node._unlocked = !0, pF._node.load())
                  }
              FF._autoResume();
              var uF = FF.ctx.createBufferSource();
              uF.buffer = FF._scratchBuffer, uF.connect(FF.ctx.destination), "undefined" === typeof uF.start ? uF.noteOn(0) : uF.start(0), "function" === typeof FF.ctx.resume && FF.ctx.resume(), uF.onended = function() {
                uF.disconnect(0), FF._audioUnlocked = !0, document.removeEventListener("touchstart", LF, !0), document.removeEventListener("touchend", LF, !0), document.removeEventListener("click", LF, !0), document.removeEventListener("keydown", LF, !0);
                for (var yF = 0; yF < FF._howls.length; yF++) FF._howls[yF]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", LF, !0), document.addEventListener("touchend", LF, !0), document.addEventListener("click", LF, !0), document.addEventListener("keydown", LF, !0), FF
          }
        },
        _obtainHtml5Audio: function() {
          var FF = this || UF;
          if (FF._html5AudioPool.length) return FF._html5AudioPool.pop();
          var LF = (new Audio).play();
          return LF && "undefined" !== typeof Promise && (LF instanceof Promise || "function" === typeof LF.then) && LF.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(FF) {
          var LF = this || UF;
          return FF._unlocked && LF._html5AudioPool.push(FF), LF
        },
        _autoSuspend: function() {
          var FF = this;
          if (FF.autoSuspend && FF.ctx && "undefined" !== typeof FF.ctx.suspend && UF.usingWebAudio) {
            for (var LF = 0; LF < FF._howls.length; LF++)
              if (FF._howls[LF]._webAudio)
                for (var yF = 0; yF < FF._howls[LF]._sounds.length; yF++)
                  if (!FF._howls[LF]._sounds[yF].Wr) return FF;
            return FF._suspendTimer && clearTimeout(FF._suspendTimer), FF._suspendTimer = setTimeout((function() {
              if (FF.autoSuspend) {
                FF._suspendTimer = null, FF.state = "suspending";
                var LF = function() {
                  FF.state = "suspended", FF._resumeAfterSuspend && (delete FF._resumeAfterSuspend, FF._autoResume())
                };
                FF.ctx.suspend().then(LF, LF)
              }
            }), 3e4), FF
          }
        },
        _autoResume: function() {
          var FF = this;
          if (FF.ctx && "undefined" !== typeof FF.ctx.resume && UF.usingWebAudio) return "running" === FF.state && "interrupted" !== FF.ctx.state && FF._suspendTimer ? (clearTimeout(FF._suspendTimer), FF._suspendTimer = null) : "suspended" === FF.state || "running" === FF.state && "interrupted" === FF.ctx.state ? (FF.ctx.resume().then((function() {
            FF.state = "running";
            for (var LF = 0; LF < FF._howls.length; LF++) FF._howls[LF]._emit("resume")
          })), FF._suspendTimer && (clearTimeout(FF._suspendTimer), FF._suspendTimer = null)) : "suspending" === FF.state && (FF._resumeAfterSuspend = !0), FF
        }
      };
      var UF = new VF,
        ZF = function(FF) {
          FF.src && 0 !== FF.src.length ? this.init(FF) : console.error("An array of source files must be passed with any new Howl.")
        };
      ZF.prototype = {
        init: function(FF) {
          var LF = this;
          return UF.ctx || CF(), LF._autoplay = FF.autoplay || !1, LF._format = "string" !== typeof FF.format ? FF.format : [FF.format], LF._html5 = FF.html5 || !1, LF._muted = FF.mute || !1, LF._loop = FF.loop || !1, LF._pool = FF.pool || 5, LF._preload = "boolean" !== typeof FF.preload && "metadata" !== FF.preload || FF.preload, LF._rate = FF.rate || 1, LF._sprite = FF.sprite || {}, LF._src = "string" !== typeof FF.src ? FF.src : [FF.src], LF._volume = void 0 !== FF.volume ? FF.volume : 1, LF._xhr = {
            method: FF.xhr && FF.xhr.method ? FF.xhr.method : "GET",
            headers: FF.xhr && FF.xhr.headers ? FF.xhr.headers : null,
            withCredentials: !(!FF.xhr || !FF.xhr.withCredentials) && FF.xhr.withCredentials
          }, LF._duration = 0, LF._state = "unloaded", LF._sounds = [], LF._endTimers = {}, LF._queue = [], LF._playLock = !1, LF._onend = FF.onend ? [{
            er: FF.onend
          }] : [], LF._onfade = FF.onfade ? [{
            er: FF.onfade
          }] : [], LF._onload = FF.onload ? [{
            er: FF.onload
          }] : [], LF._onloaderror = FF.onloaderror ? [{
            er: FF.onloaderror
          }] : [], LF._onplayerror = FF.onplayerror ? [{
            er: FF.onplayerror
          }] : [], LF._onpause = FF.onpause ? [{
            er: FF.onpause
          }] : [], LF._onplay = FF.onplay ? [{
            er: FF.onplay
          }] : [], LF._onstop = FF.onstop ? [{
            er: FF.onstop
          }] : [], LF._onmute = FF.onmute ? [{
            er: FF.onmute
          }] : [], LF._onvolume = FF.onvolume ? [{
            er: FF.onvolume
          }] : [], LF._onrate = FF.onrate ? [{
            er: FF.onrate
          }] : [], LF._onseek = FF.onseek ? [{
            er: FF.onseek
          }] : [], LF._onunlock = FF.onunlock ? [{
            er: FF.onunlock
          }] : [], LF._onresume = [], LF._webAudio = UF.usingWebAudio && !LF._html5, "undefined" !== typeof UF.ctx && UF.ctx && UF.autoUnlock && UF._unlockAudio(), UF._howls.push(LF), LF._autoplay && LF._queue.push({
            event: "play",
            action: function() {
              LF.play()
            }
          }), LF._preload && "none" !== LF._preload && LF.load(), LF
        },
        load: function() {
          var FF = this,
            LF = null;
          if (UF.noAudio) FF._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof FF._src && (FF._src = [FF._src]);
            for (var yF = 0; yF < FF._src.length; yF++) {
              var EF, VF;
              if (FF._format && FF._format[yF]) EF = FF._format[yF];
              else {
                if ("string" !== typeof(VF = FF._src[yF])) {
                  FF._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(EF = /^data:audio\/([^;,]+);/i.exec(VF)) || (EF = /\.([^.]+)$/.exec(VF.split("?", 1)[0])), EF && (EF = EF[1].toLowerCase())
              }
              if (EF || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), EF && UF.codecs(EF)) {
                LF = FF._src[yF];
                break
              }
            }
            if (LF) return FF._src = LF, FF._state = "loading", "https:" === window.location.protocol && "http:" === LF.slice(0, 5) && (FF._html5 = !0, FF._webAudio = !1), new pF(FF), FF._webAudio && HF(FF), FF;
            FF._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(FF, LF) {
          var yF = this,
            EF = null;
          if ("number" === typeof FF) EF = FF, FF = null;
          else {
            if ("string" === typeof FF && "loaded" === yF._state && !yF._sprite[FF]) return null;
            if ("undefined" === typeof FF && (FF = "__default", !yF._playLock)) {
              for (var VF = 0, ZF = 0; ZF < yF._sounds.length; ZF++) yF._sounds[ZF].Wr && !yF._sounds[ZF]._ended && (VF++, EF = yF._sounds[ZF]._id);
              1 === VF ? FF = null : EF = null
            }
          }
          var pF = EF ? yF._soundById(EF) : yF._inactiveSound();
          if (!pF) return null;
          if (EF && !FF && (FF = pF._sprite || "__default"), "loaded" !== yF._state) {
            pF._sprite = FF, pF._ended = !1;
            var uF = pF._id;
            return yF._queue.push({
              event: "play",
              action: function() {
                yF.play(uF)
              }
            }), uF
          }
          if (EF && !pF.Wr) return LF || yF._loadQueue("play"), pF._id;
          yF._webAudio && UF._autoResume();
          var HF = Math.max(0, pF._seek > 0 ? pF._seek : yF._sprite[FF][0] / 1e3),
            NF = Math.max(0, (yF._sprite[FF][0] + yF._sprite[FF][1]) / 1e3 - HF),
            rF = 1e3 * NF / Math.abs(pF._rate),
            AF = yF._sprite[FF][0] / 1e3,
            CF = (yF._sprite[FF][0] + yF._sprite[FF][1]) / 1e3;
          pF._sprite = FF, pF._ended = !1;
          var JF = function() {
            pF.Wr = !1, pF._seek = HF, pF._start = AF, pF._stop = CF, pF._loop = !(!pF._loop && !yF._sprite[FF][2])
          };
          if (!(HF >= CF)) {
            var GF = pF._node;
            if (yF._webAudio) {
              var eF = function() {
                yF._playLock = !1, JF(), yF._refreshBuffer(pF);
                var FF = pF._muted || yF._muted ? 0 : pF._volume;
                GF.gain.setValueAtTime(FF, UF.ctx.currentTime), pF._playStart = UF.ctx.currentTime, "undefined" === typeof GF.bufferSource.start ? pF._loop ? GF.bufferSource.noteGrainOn(0, HF, 86400) : GF.bufferSource.noteGrainOn(0, HF, NF) : pF._loop ? GF.bufferSource.start(0, HF, 86400) : GF.bufferSource.start(0, HF, NF), rF !== 1 / 0 && (yF._endTimers[pF._id] = setTimeout(yF._ended.bind(yF, pF), rF)), LF || setTimeout((function() {
                  yF._emit("play", pF._id), yF._loadQueue()
                }), 0)
              };
              "running" === UF.state && "interrupted" !== UF.ctx.state ? eF() : (yF._playLock = !0, yF.once("resume", eF), yF._clearTimer(pF._id))
            } else {
              var bF = function() {
                GF.currentTime = HF, GF.muted = pF._muted || yF._muted || UF._muted || GF.muted, GF.volume = pF._volume * UF.volume(), GF.playbackRate = pF._rate;
                try {
                  var EF = GF.play();
                  if (EF && "undefined" !== typeof Promise && (EF instanceof Promise || "function" === typeof EF.then) ? (yF._playLock = !0, JF(), EF.then((function() {
                      yF._playLock = !1, GF._unlocked = !0, LF ? yF._loadQueue() : yF._emit("play", pF._id)
                    })).catch((function() {
                      yF._playLock = !1, yF._emit("playerror", pF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), pF._ended = !0, pF.Wr = !0
                    }))) : LF || (yF._playLock = !1, JF(), yF._emit("play", pF._id)), GF.playbackRate = pF._rate, GF.paused) return void yF._emit("playerror", pF._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== FF || pF._loop ? yF._endTimers[pF._id] = setTimeout(yF._ended.bind(yF, pF), rF) : (yF._endTimers[pF._id] = function() {
                    yF._ended(pF), GF.removeEventListener("ended", yF._endTimers[pF._id], !1)
                  }, GF.addEventListener("ended", yF._endTimers[pF._id], !1))
                } catch (VF) {
                  yF._emit("playerror", pF._id, VF)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === GF.src && (GF.src = yF._src, GF.load());
              var vF = window && window.ejecta || !GF.readyState && UF._navigator.isCocoonJS;
              if (GF.readyState >= 3 || vF) bF();
              else {
                yF._playLock = !0, yF._state = "loading";
                var QF = function() {
                  yF._state = "loaded", bF(), GF.removeEventListener(UF._canPlayEvent, QF, !1)
                };
                GF.addEventListener(UF._canPlayEvent, QF, !1), yF._clearTimer(pF._id)
              }
            }
            return pF._id
          }
          yF._ended(pF)
        },
        pause: function(FF) {
          var LF = this;
          if ("loaded" !== LF._state || LF._playLock) return LF._queue.push({
            event: "pause",
            action: function() {
              LF.pause(FF)
            }
          }), LF;
          for (var yF = LF._getSoundIds(FF), EF = 0; EF < yF.length; EF++) {
            LF._clearTimer(yF[EF]);
            var VF = LF._soundById(yF[EF]);
            if (VF && !VF.Wr && (VF._seek = LF.seek(yF[EF]), VF._rateSeek = 0, VF.Wr = !0, LF._stopFade(yF[EF]), VF._node))
              if (LF._webAudio) {
                if (!VF._node.bufferSource) continue;
                "undefined" === typeof VF._node.bufferSource.stop ? VF._node.bufferSource.noteOff(0) : VF._node.bufferSource.stop(0), LF._cleanBuffer(VF._node)
              } else isNaN(VF._node.duration) && VF._node.duration !== 1 / 0 || VF._node.pause();
            arguments[1] || LF._emit("pause", VF ? VF._id : null)
          }
          return LF
        },
        stop: function(FF, LF) {
          var yF = this;
          if ("loaded" !== yF._state || yF._playLock) return yF._queue.push({
            event: "stop",
            action: function() {
              yF.stop(FF)
            }
          }), yF;
          for (var EF = yF._getSoundIds(FF), VF = 0; VF < EF.length; VF++) {
            yF._clearTimer(EF[VF]);
            var UF = yF._soundById(EF[VF]);
            UF && (UF._seek = UF._start || 0, UF._rateSeek = 0, UF.Wr = !0, UF._ended = !0, yF._stopFade(EF[VF]), UF._node && (yF._webAudio ? UF._node.bufferSource && ("undefined" === typeof UF._node.bufferSource.stop ? UF._node.bufferSource.noteOff(0) : UF._node.bufferSource.stop(0), yF._cleanBuffer(UF._node)) : isNaN(UF._node.duration) && UF._node.duration !== 1 / 0 || (UF._node.currentTime = UF._start || 0, UF._node.pause(), UF._node.duration === 1 / 0 && yF._clearSound(UF._node))), LF || yF._emit("stop", UF._id))
          }
          return yF
        },
        mute: function(FF, LF) {
          var yF = this;
          if ("loaded" !== yF._state || yF._playLock) return yF._queue.push({
            event: "mute",
            action: function() {
              yF.mute(FF, LF)
            }
          }), yF;
          if ("undefined" === typeof LF) {
            if ("boolean" !== typeof FF) return yF._muted;
            yF._muted = FF
          }
          for (var EF = yF._getSoundIds(LF), VF = 0; VF < EF.length; VF++) {
            var ZF = yF._soundById(EF[VF]);
            ZF && (ZF._muted = FF, ZF._interval && yF._stopFade(ZF._id), yF._webAudio && ZF._node ? ZF._node.gain.setValueAtTime(FF ? 0 : ZF._volume, UF.ctx.currentTime) : ZF._node && (ZF._node.muted = !!UF._muted || FF), yF._emit("mute", ZF._id))
          }
          return yF
        },
        volume: function() {
          var FF, LF, yF, EF = this,
            VF = arguments;
          if (0 === VF.length) return EF._volume;
          if (1 === VF.length || 2 === VF.length && "undefined" === typeof VF[1] ? EF._getSoundIds().indexOf(VF[0]) >= 0 ? LF = parseInt(VF[0], 10) : FF = parseFloat(VF[0]) : VF.length >= 2 && (FF = parseFloat(VF[0]), LF = parseInt(VF[1], 10)), !("undefined" !== typeof FF && FF >= 0 && FF <= 1)) return (yF = LF ? EF._soundById(LF) : EF._sounds[0]) ? yF._volume : 0;
          if ("loaded" !== EF._state || EF._playLock) return EF._queue.push({
            event: "volume",
            action: function() {
              EF.volume.apply(EF, VF)
            }
          }), EF;
          "undefined" === typeof LF && (EF._volume = FF), LF = EF._getSoundIds(LF);
          for (var ZF = 0; ZF < LF.length; ZF++)(yF = EF._soundById(LF[ZF])) && (yF._volume = FF, VF[2] || EF._stopFade(LF[ZF]), EF._webAudio && yF._node && !yF._muted ? yF._node.gain.setValueAtTime(FF, UF.ctx.currentTime) : yF._node && !yF._muted && (yF._node.volume = FF * UF.volume()), EF._emit("volume", yF._id));
          return EF
        },
        fade: function(FF, LF, yF, EF) {
          var VF = this;
          if ("loaded" !== VF._state || VF._playLock) return VF._queue.push({
            event: "fade",
            action: function() {
              VF.fade(FF, LF, yF, EF)
            }
          }), VF;
          FF = Math.min(Math.max(0, parseFloat(FF)), 1), LF = Math.min(Math.max(0, parseFloat(LF)), 1), yF = parseFloat(yF), VF.volume(FF, EF);
          for (var ZF = VF._getSoundIds(EF), pF = 0; pF < ZF.length; pF++) {
            var uF = VF._soundById(ZF[pF]);
            if (uF) {
              if (EF || VF._stopFade(ZF[pF]), VF._webAudio && !uF._muted) {
                var HF = UF.ctx.currentTime,
                  NF = HF + yF / 1e3;
                uF._volume = FF, uF._node.gain.setValueAtTime(FF, HF), uF._node.gain.linearRampToValueAtTime(LF, NF)
              }
              VF._startFadeInterval(uF, FF, LF, yF, ZF[pF], "undefined" === typeof EF)
            }
          }
          return VF
        },
        _startFadeInterval: function(FF, LF, yF, EF, VF, UF) {
          var ZF = this,
            pF = LF,
            uF = yF - LF,
            HF = Math.abs(uF / .01),
            NF = Math.max(4, HF > 0 ? EF / HF : EF),
            rF = Date.now();
          FF._fadeTo = yF, FF._interval = setInterval((function() {
            var VF = (Date.now() - rF) / EF;
            rF = Date.now(), pF += uF * VF, pF = Math.round(100 * pF) / 100, pF = uF < 0 ? Math.max(yF, pF) : Math.min(yF, pF), ZF._webAudio ? FF._volume = pF : ZF.volume(pF, FF._id, !0), UF && (ZF._volume = pF), (yF < LF && pF <= yF || yF > LF && pF >= yF) && (clearInterval(FF._interval), FF._interval = null, FF._fadeTo = null, ZF.volume(yF, FF._id), ZF._emit("fade", FF._id))
          }), NF)
        },
        _stopFade: function(FF) {
          var LF = this,
            yF = LF._soundById(FF);
          return yF && yF._interval && (LF._webAudio && yF._node.gain.cancelScheduledValues(UF.ctx.currentTime), clearInterval(yF._interval), yF._interval = null, LF.volume(yF._fadeTo, FF), yF._fadeTo = null, LF._emit("fade", FF)), LF
        },
        loop: function() {
          var FF, LF, yF, EF = this,
            VF = arguments;
          if (0 === VF.length) return EF._loop;
          if (1 === VF.length) {
            if ("boolean" !== typeof VF[0]) return !!(yF = EF._soundById(parseInt(VF[0], 10))) && yF._loop;
            FF = VF[0], EF._loop = FF
          } else 2 === VF.length && (FF = VF[0], LF = parseInt(VF[1], 10));
          for (var UF = EF._getSoundIds(LF), ZF = 0; ZF < UF.length; ZF++)(yF = EF._soundById(UF[ZF])) && (yF._loop = FF, EF._webAudio && yF._node && yF._node.bufferSource && (yF._node.bufferSource.loop = FF, FF && (yF._node.bufferSource.loopStart = yF._start || 0, yF._node.bufferSource.loopEnd = yF._stop, EF.playing(UF[ZF]) && (EF.pause(UF[ZF], !0), EF.play(UF[ZF], !0)))));
          return EF
        },
        rate: function() {
          var FF, LF, yF, EF = this,
            VF = arguments;
          if (0 === VF.length) LF = EF._sounds[0]._id;
          else if (1 === VF.length) {
            EF._getSoundIds().indexOf(VF[0]) >= 0 ? LF = parseInt(VF[0], 10) : FF = parseFloat(VF[0])
          } else 2 === VF.length && (FF = parseFloat(VF[0]), LF = parseInt(VF[1], 10));
          if ("number" !== typeof FF) return (yF = EF._soundById(LF)) ? yF._rate : EF._rate;
          if ("loaded" !== EF._state || EF._playLock) return EF._queue.push({
            event: "rate",
            action: function() {
              EF.rate.apply(EF, VF)
            }
          }), EF;
          "undefined" === typeof LF && (EF._rate = FF), LF = EF._getSoundIds(LF);
          for (var ZF = 0; ZF < LF.length; ZF++)
            if (yF = EF._soundById(LF[ZF])) {
              EF.playing(LF[ZF]) && (yF._rateSeek = EF.seek(LF[ZF]), yF._playStart = EF._webAudio ? UF.ctx.currentTime : yF._playStart), yF._rate = FF, EF._webAudio && yF._node && yF._node.bufferSource ? yF._node.bufferSource.playbackRate.setValueAtTime(FF, UF.ctx.currentTime) : yF._node && (yF._node.playbackRate = FF);
              var pF = EF.seek(LF[ZF]),
                uF = 1e3 * ((EF._sprite[yF._sprite][0] + EF._sprite[yF._sprite][1]) / 1e3 - pF) / Math.abs(yF._rate);
              !EF._endTimers[LF[ZF]] && yF.Wr || (EF._clearTimer(LF[ZF]), EF._endTimers[LF[ZF]] = setTimeout(EF._ended.bind(EF, yF), uF)), EF._emit("rate", yF._id)
            } return EF
        },
        seek: function() {
          var FF, LF, yF = this,
            EF = arguments;
          if (0 === EF.length) yF._sounds.length && (LF = yF._sounds[0]._id);
          else if (1 === EF.length) {
            yF._getSoundIds().indexOf(EF[0]) >= 0 ? LF = parseInt(EF[0], 10) : yF._sounds.length && (LF = yF._sounds[0]._id, FF = parseFloat(EF[0]))
          } else 2 === EF.length && (FF = parseFloat(EF[0]), LF = parseInt(EF[1], 10));
          if ("undefined" === typeof LF) return 0;
          if ("number" === typeof FF && ("loaded" !== yF._state || yF._playLock)) return yF._queue.push({
            event: "seek",
            action: function() {
              yF.seek.apply(yF, EF)
            }
          }), yF;
          var VF = yF._soundById(LF);
          if (VF) {
            if (!("number" === typeof FF && FF >= 0)) {
              if (yF._webAudio) {
                var ZF = yF.playing(LF) ? UF.ctx.currentTime - VF._playStart : 0,
                  pF = VF._rateSeek ? VF._rateSeek - VF._seek : 0;
                return VF._seek + (pF + ZF * Math.abs(VF._rate))
              }
              return VF._node.currentTime
            }
            var uF = yF.playing(LF);
            uF && yF.pause(LF, !0), VF._seek = FF, VF._ended = !1, yF._clearTimer(LF), yF._webAudio || !VF._node || isNaN(VF._node.duration) || (VF._node.currentTime = FF);
            var HF = function() {
              uF && yF.play(LF, !0), yF._emit("seek", LF)
            };
            if (uF && !yF._webAudio) {
              var NF = function() {
                yF._playLock ? setTimeout(NF, 0) : HF()
              };
              setTimeout(NF, 0)
            } else HF()
          }
          return yF
        },
        playing: function(FF) {
          var LF = this;
          if ("number" === typeof FF) {
            var yF = LF._soundById(FF);
            return !!yF && !yF.Wr
          }
          for (var EF = 0; EF < LF._sounds.length; EF++)
            if (!LF._sounds[EF].Wr) return !0;
          return !1
        },
        duration: function(FF) {
          var LF = this,
            yF = LF._duration,
            EF = LF._soundById(FF);
          return EF && (yF = LF._sprite[EF._sprite][1] / 1e3), yF
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var FF = this, LF = FF._sounds, yF = 0; yF < LF.length; yF++) LF[yF].Wr || FF.stop(LF[yF]._id), FF._webAudio || (FF._clearSound(LF[yF]._node), LF[yF]._node.removeEventListener("error", LF[yF]._errorFn, !1), LF[yF]._node.removeEventListener(UF._canPlayEvent, LF[yF]._loadFn, !1), LF[yF]._node.removeEventListener("ended", LF[yF]._endFn, !1), UF._releaseHtml5Audio(LF[yF]._node)), delete LF[yF]._node, FF._clearTimer(LF[yF]._id);
          var EF = UF._howls.indexOf(FF);
          EF >= 0 && UF._howls.splice(EF, 1);
          var VF = !0;
          for (yF = 0; yF < UF._howls.length; yF++)
            if (UF._howls[yF]._src === FF._src || FF._src.indexOf(UF._howls[yF]._src) >= 0) {
              VF = !1;
              break
            } return uF && VF && delete uF[FF._src], UF.noAudio = !1, FF._state = "unloaded", FF._sounds = [], FF = null, null
        },
        on: function(FF, LF, yF, EF) {
          var VF = this["_on" + FF];
          return "function" === typeof LF && VF.push(EF ? {
            id: yF,
            er: LF,
            once: EF
          } : {
            id: yF,
            er: LF
          }), this
        },
        off: function(FF, LF, yF) {
          var EF = this,
            VF = EF["_on" + FF],
            UF = 0;
          if ("number" === typeof LF && (yF = LF, LF = null), LF || yF)
            for (UF = 0; UF < VF.length; UF++) {
              var ZF = yF === VF[UF].id;
              if (LF === VF[UF].er && ZF || !LF && ZF) {
                VF.splice(UF, 1);
                break
              }
            } else if (FF) EF["_on" + FF] = [];
            else {
              var pF = Object.keys(EF);
              for (UF = 0; UF < pF.length; UF++) 0 === pF[UF].indexOf("_on") && Array.isArray(EF[pF[UF]]) && (EF[pF[UF]] = [])
            } return EF
        },
        once: function(FF, LF, yF) {
          return this.on(FF, LF, yF, 1), this
        },
        _emit: function(FF, LF, yF) {
          for (var EF = this, VF = EF["_on" + FF], UF = VF.length - 1; UF >= 0; UF--) VF[UF].id && VF[UF].id !== LF && "load" !== FF || (setTimeout(function(FF) {
            FF.call(this, LF, yF)
          }.bind(EF, VF[UF].er), 0), VF[UF].once && EF.off(FF, VF[UF].er, VF[UF].id));
          return EF._loadQueue(FF), EF
        },
        _loadQueue: function(FF) {
          var LF = this;
          if (LF._queue.length > 0) {
            var yF = LF._queue[0];
            yF.event === FF && (LF._queue.shift(), LF._loadQueue()), FF || yF.action()
          }
          return LF
        },
        _ended: function(FF) {
          var LF = this,
            yF = FF._sprite;
          if (!LF._webAudio && FF._node && !FF._node.paused && !FF._node.ended && FF._node.currentTime < FF._stop) return setTimeout(LF._ended.bind(LF, FF), 100), LF;
          var EF = !(!FF._loop && !LF._sprite[yF][2]);
          if (LF._emit("end", FF._id), !LF._webAudio && EF && LF.stop(FF._id, !0).play(FF._id), LF._webAudio && EF) {
            LF._emit("play", FF._id), FF._seek = FF._start || 0, FF._rateSeek = 0, FF._playStart = UF.ctx.currentTime;
            var VF = 1e3 * (FF._stop - FF._start) / Math.abs(FF._rate);
            LF._endTimers[FF._id] = setTimeout(LF._ended.bind(LF, FF), VF)
          }
          return LF._webAudio && !EF && (FF.Wr = !0, FF._ended = !0, FF._seek = FF._start || 0, FF._rateSeek = 0, LF._clearTimer(FF._id), LF._cleanBuffer(FF._node), UF._autoSuspend()), LF._webAudio || EF || LF.stop(FF._id, !0), LF
        },
        _clearTimer: function(FF) {
          var LF = this;
          if (LF._endTimers[FF]) {
            if ("function" !== typeof LF._endTimers[FF]) clearTimeout(LF._endTimers[FF]);
            else {
              var yF = LF._soundById(FF);
              yF && yF._node && yF._node.removeEventListener("ended", LF._endTimers[FF], !1)
            }
            delete LF._endTimers[FF]
          }
          return LF
        },
        _soundById: function(FF) {
          for (var LF = this, yF = 0; yF < LF._sounds.length; yF++)
            if (FF === LF._sounds[yF]._id) return LF._sounds[yF];
          return null
        },
        _inactiveSound: function() {
          var FF = this;
          FF._drain();
          for (var LF = 0; LF < FF._sounds.length; LF++)
            if (FF._sounds[LF]._ended) return FF._sounds[LF].reset();
          return new pF(FF)
        },
        _drain: function() {
          var FF = this,
            LF = FF._pool,
            yF = 0,
            EF = 0;
          if (!(FF._sounds.length < LF)) {
            for (EF = 0; EF < FF._sounds.length; EF++) FF._sounds[EF]._ended && yF++;
            for (EF = FF._sounds.length - 1; EF >= 0; EF--) {
              if (yF <= LF) return;
              FF._sounds[EF]._ended && (FF._webAudio && FF._sounds[EF]._node && FF._sounds[EF]._node.disconnect(0), FF._sounds.splice(EF, 1), yF--)
            }
          }
        },
        _getSoundIds: function(FF) {
          if ("undefined" === typeof FF) {
            for (var LF = [], yF = 0; yF < this._sounds.length; yF++) LF.push(this._sounds[yF]._id);
            return LF
          }
          return [FF]
        },
        _refreshBuffer: function(FF) {
          return FF._node.bufferSource = UF.ctx.createBufferSource(), FF._node.bufferSource.buffer = uF[this._src], FF._panner ? FF._node.bufferSource.connect(FF._panner) : FF._node.bufferSource.connect(FF._node), FF._node.bufferSource.loop = FF._loop, FF._loop && (FF._node.bufferSource.loopStart = FF._start || 0, FF._node.bufferSource.loopEnd = FF._stop || 0), FF._node.bufferSource.playbackRate.setValueAtTime(FF._rate, UF.ctx.currentTime), this
        },
        _cleanBuffer: function(FF) {
          var LF = UF._navigator && UF._navigator.vendor.indexOf("Apple") >= 0;
          if (UF._scratchBuffer && FF.bufferSource && (FF.bufferSource.onended = null, FF.bufferSource.disconnect(0), LF)) try {
            FF.bufferSource.buffer = UF._scratchBuffer
          } catch (yF) {}
          return FF.bufferSource = null, this
        },
        _clearSound: function(FF) {
          /MSIE |Trident\//.test(UF._navigator && UF._navigator.userAgent) || (FF.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var pF = function(FF) {
        this._parent = FF, this.init()
      };
      pF.prototype = {
        init: function() {
          var FF = this,
            LF = FF._parent;
          return FF._muted = LF._muted, FF._loop = LF._loop, FF._volume = LF._volume, FF._rate = LF._rate, FF._seek = 0, FF.Wr = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++UF._counter, LF._sounds.push(FF), FF.create(), FF
        },
        create: function() {
          var FF = this,
            LF = FF._parent,
            yF = UF._muted || FF._muted || FF._parent._muted ? 0 : FF._volume;
          return LF._webAudio ? (FF._node = "undefined" === typeof UF.ctx.createGain ? UF.ctx.createGainNode() : UF.ctx.createGain(), FF._node.gain.setValueAtTime(yF, UF.ctx.currentTime), FF._node.paused = !0, FF._node.connect(UF.masterGain)) : UF.noAudio || (FF._node = UF._obtainHtml5Audio(), FF._errorFn = FF._errorListener.bind(FF), FF._node.addEventListener("error", FF._errorFn, !1), FF._loadFn = FF._loadListener.bind(FF), FF._node.addEventListener(UF._canPlayEvent, FF._loadFn, !1), FF._endFn = FF._endListener.bind(FF), FF._node.addEventListener("ended", FF._endFn, !1), FF._node.src = LF._src, FF._node.preload = !0 === LF._preload ? "auto" : LF._preload, FF._node.volume = yF * UF.volume(), FF._node.load()), FF
        },
        reset: function() {
          var FF = this,
            LF = FF._parent;
          return FF._muted = LF._muted, FF._loop = LF._loop, FF._volume = LF._volume, FF._rate = LF._rate, FF._seek = 0, FF._rateSeek = 0, FF.Wr = !0, FF._ended = !0, FF._sprite = "__default", FF._id = ++UF._counter, FF
        },
        _errorListener: function() {
          var FF = this;
          FF._parent._emit("loaderror", FF._id, FF._node.error ? FF._node.error.code : 0), FF._node.removeEventListener("error", FF._errorFn, !1)
        },
        _loadListener: function() {
          var FF = this,
            LF = FF._parent;
          LF._duration = Math.ceil(10 * FF._node.duration) / 10, 0 === Object.keys(LF._sprite).length && (LF._sprite = {
            __default: [0, 1e3 * LF._duration]
          }), "loaded" !== LF._state && (LF._state = "loaded", LF._emit("load"), LF._loadQueue()), FF._node.removeEventListener(UF._canPlayEvent, FF._loadFn, !1)
        },
        _endListener: function() {
          var FF = this,
            LF = FF._parent;
          LF._duration === 1 / 0 && (LF._duration = Math.ceil(10 * FF._node.duration) / 10, LF._sprite.__default[1] === 1 / 0 && (LF._sprite.__default[1] = 1e3 * LF._duration), LF._ended(FF)), FF._node.removeEventListener("ended", FF._endFn, !1)
        }
      };
      var uF = {},
        HF = function(FF) {
          var LF = FF._src;
          if (uF[LF]) return FF._duration = uF[LF].duration, void AF(FF);
          if (/^data:[^;]+;base64,/.test(LF)) {
            for (var yF = atob(LF.split(",")[1]), EF = new Uint8Array(yF.length), VF = 0; VF < yF.length; ++VF) EF[VF] = yF.charCodeAt(VF);
            rF(EF.buffer, FF)
          } else {
            var UF = new XMLHttpRequest;
            UF.open(FF._xhr.method, LF, !0), UF.withCredentials = FF._xhr.withCredentials, UF.responseType = "arraybuffer", FF._xhr.headers && Object.keys(FF._xhr.headers).forEach((function(LF) {
              UF.setRequestHeader(LF, FF._xhr.headers[LF])
            })), UF.onload = function() {
              var LF = (UF.status + "")[0];
              "0" === LF || "2" === LF || "3" === LF ? rF(UF.response, FF) : FF._emit("loaderror", null, "Failed loading audio file with status: " + UF.status + ".")
            }, UF.onerror = function() {
              FF._webAudio && (FF._html5 = !0, FF._webAudio = !1, FF._sounds = [], delete uF[LF], FF.load())
            }, NF(UF)
          }
        },
        NF = function(FF) {
          try {
            FF.send()
          } catch (LF) {
            FF.onerror()
          }
        },
        rF = function(FF, LF) {
          var yF = function() {
              LF._emit("loaderror", null, "Decoding audio data failed.")
            },
            EF = function(FF) {
              FF && LF._sounds.length > 0 ? (uF[LF._src] = FF, AF(LF, FF)) : yF()
            };
          "undefined" !== typeof Promise && 1 === UF.ctx.decodeAudioData.length ? UF.ctx.decodeAudioData(FF).then(EF).catch(yF) : UF.ctx.decodeAudioData(FF, EF, yF)
        },
        AF = function(FF, LF) {
          LF && !FF._duration && (FF._duration = LF.duration), 0 === Object.keys(FF._sprite).length && (FF._sprite = {
            __default: [0, 1e3 * FF._duration]
          }), "loaded" !== FF._state && (FF._state = "loaded", FF._emit("load"), FF._loadQueue())
        },
        CF = function() {
          if (UF.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? UF.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? UF.ctx = new webkitAudioContext : UF.usingWebAudio = !1
            } catch (VF) {
              UF.usingWebAudio = !1
            }
            UF.ctx || (UF.usingWebAudio = !1);
            var FF = /iP(hone|od|ad)/.test(UF._navigator && UF._navigator.platform),
              LF = UF._navigator && UF._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              yF = LF ? parseInt(LF[1], 10) : null;
            if (FF && yF && yF < 9) {
              var EF = /safari/.test(UF._navigator && UF._navigator.userAgent.toLowerCase());
              UF._navigator && !EF && (UF.usingWebAudio = !1)
            }
            UF.usingWebAudio && (UF.masterGain = "undefined" === typeof UF.ctx.createGain ? UF.ctx.createGainNode() : UF.ctx.createGain(), UF.masterGain.gain.setValueAtTime(UF._muted ? 0 : UF._volume, UF.ctx.currentTime), UF.masterGain.connect(UF.ctx.destination)), UF._setup()
          }
        };
      void 0 === (EF = function() {
        return {
          Howler: UF,
          Howl: ZF
        }
      }.apply(LF, [])) || (FF.exports = EF), LF.Howler = UF, LF.Howl = ZF, "undefined" !== typeof yF.g ? (yF.g.HowlerGlobal = VF, yF.g.Howler = UF, yF.g.Howl = ZF, yF.g.Sound = pF) : "undefined" !== typeof window && (window.HowlerGlobal = VF, window.Howler = UF, window.Howl = ZF, window.Sound = pF)
    }(),
    function() {
      var FF;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(FF) {
        var LF = this;
        if (!LF.ctx || !LF.ctx.listener) return LF;
        for (var yF = LF._howls.length - 1; yF >= 0; yF--) LF._howls[yF].stereo(FF);
        return LF
      }, HowlerGlobal.prototype.pos = function(FF, LF, yF) {
        var EF = this;
        return EF.ctx && EF.ctx.listener ? (LF = "number" !== typeof LF ? EF._pos[1] : LF, yF = "number" !== typeof yF ? EF._pos[2] : yF, "number" !== typeof FF ? EF._pos : (EF._pos = [FF, LF, yF], "undefined" !== typeof EF.ctx.listener.positionX ? (EF.ctx.listener.positionX.setTargetAtTime(EF._pos[0], Howler.ctx.currentTime, .1), EF.ctx.listener.positionY.setTargetAtTime(EF._pos[1], Howler.ctx.currentTime, .1), EF.ctx.listener.positionZ.setTargetAtTime(EF._pos[2], Howler.ctx.currentTime, .1)) : EF.ctx.listener.setPosition(EF._pos[0], EF._pos[1], EF._pos[2]), EF)) : EF
      }, HowlerGlobal.prototype.orientation = function(FF, LF, yF, EF, VF, UF) {
        var ZF = this;
        if (!ZF.ctx || !ZF.ctx.listener) return ZF;
        var pF = ZF._orientation;
        return LF = "number" !== typeof LF ? pF[1] : LF, yF = "number" !== typeof yF ? pF[2] : yF, EF = "number" !== typeof EF ? pF[3] : EF, VF = "number" !== typeof VF ? pF[4] : VF, UF = "number" !== typeof UF ? pF[5] : UF, "number" !== typeof FF ? pF : (ZF._orientation = [FF, LF, yF, EF, VF, UF], "undefined" !== typeof ZF.ctx.listener.forwardX ? (ZF.ctx.listener.forwardX.setTargetAtTime(FF, Howler.ctx.currentTime, .1), ZF.ctx.listener.forwardY.setTargetAtTime(LF, Howler.ctx.currentTime, .1), ZF.ctx.listener.forwardZ.setTargetAtTime(yF, Howler.ctx.currentTime, .1), ZF.ctx.listener.upX.setTargetAtTime(EF, Howler.ctx.currentTime, .1), ZF.ctx.listener.upY.setTargetAtTime(VF, Howler.ctx.currentTime, .1), ZF.ctx.listener.upZ.setTargetAtTime(UF, Howler.ctx.currentTime, .1)) : ZF.ctx.listener.setOrientation(FF, LF, yF, EF, VF, UF), ZF)
      }, Howl.prototype.init = (FF = Howl.prototype.init, function(LF) {
        var yF = this;
        return yF._orientation = LF.orientation || [1, 0, 0], yF._stereo = LF.stereo || null, yF._pos = LF.pos || null, yF._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof LF.coneInnerAngle ? LF.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof LF.coneOuterAngle ? LF.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof LF.coneOuterGain ? LF.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof LF.distanceModel ? LF.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof LF.maxDistance ? LF.maxDistance : 1e4,
          panningModel: "undefined" !== typeof LF.panningModel ? LF.panningModel : "HRTF",
          refDistance: "undefined" !== typeof LF.refDistance ? LF.refDistance : 1,
          rolloffFactor: "undefined" !== typeof LF.rolloffFactor ? LF.rolloffFactor : 1
        }, yF._onstereo = LF.onstereo ? [{
          er: LF.onstereo
        }] : [], yF._onpos = LF.onpos ? [{
          er: LF.onpos
        }] : [], yF._onorientation = LF.onorientation ? [{
          er: LF.onorientation
        }] : [], FF.call(this, LF)
      }), Howl.prototype.stereo = function(FF, yF) {
        var EF = this;
        if (!EF._webAudio) return EF;
        if ("loaded" !== EF._state) return EF._queue.push({
          event: "stereo",
          action: function() {
            EF.stereo(FF, yF)
          }
        }), EF;
        var VF = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof yF) {
          if ("number" !== typeof FF) return EF._stereo;
          EF._stereo = FF, EF._pos = [FF, 0, 0]
        }
        for (var UF = EF._getSoundIds(yF), ZF = 0; ZF < UF.length; ZF++) {
          var pF = EF._soundById(UF[ZF]);
          if (pF) {
            if ("number" !== typeof FF) return pF._stereo;
            pF._stereo = FF, pF._pos = [FF, 0, 0], pF._node && (pF._pannerAttr.panningModel = "equalpower", pF._panner && pF._panner.pan || LF(pF, VF), "spatial" === VF ? "undefined" !== typeof pF._panner.positionX ? (pF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), pF._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), pF._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : pF._panner.setPosition(FF, 0, 0) : pF._panner.pan.setValueAtTime(FF, Howler.ctx.currentTime)), EF._emit("stereo", pF._id)
          }
        }
        return EF
      }, Howl.prototype.pos = function(FF, yF, EF, VF) {
        var UF = this;
        if (!UF._webAudio) return UF;
        if ("loaded" !== UF._state) return UF._queue.push({
          event: "pos",
          action: function() {
            UF.pos(FF, yF, EF, VF)
          }
        }), UF;
        if (yF = "number" !== typeof yF ? 0 : yF, EF = "number" !== typeof EF ? -.5 : EF, "undefined" === typeof VF) {
          if ("number" !== typeof FF) return UF._pos;
          UF._pos = [FF, yF, EF]
        }
        for (var ZF = UF._getSoundIds(VF), pF = 0; pF < ZF.length; pF++) {
          var uF = UF._soundById(ZF[pF]);
          if (uF) {
            if ("number" !== typeof FF) return uF._pos;
            uF._pos = [FF, yF, EF], uF._node && (uF._panner && !uF._panner.pan || LF(uF, "spatial"), "undefined" !== typeof uF._panner.positionX ? (uF._panner.positionX.setValueAtTime(FF, Howler.ctx.currentTime), uF._panner.positionY.setValueAtTime(yF, Howler.ctx.currentTime), uF._panner.positionZ.setValueAtTime(EF, Howler.ctx.currentTime)) : uF._panner.setPosition(FF, yF, EF)), UF._emit("pos", uF._id)
          }
        }
        return UF
      }, Howl.prototype.orientation = function(FF, yF, EF, VF) {
        var UF = this;
        if (!UF._webAudio) return UF;
        if ("loaded" !== UF._state) return UF._queue.push({
          event: "orientation",
          action: function() {
            UF.orientation(FF, yF, EF, VF)
          }
        }), UF;
        if (yF = "number" !== typeof yF ? UF._orientation[1] : yF, EF = "number" !== typeof EF ? UF._orientation[2] : EF, "undefined" === typeof VF) {
          if ("number" !== typeof FF) return UF._orientation;
          UF._orientation = [FF, yF, EF]
        }
        for (var ZF = UF._getSoundIds(VF), pF = 0; pF < ZF.length; pF++) {
          var uF = UF._soundById(ZF[pF]);
          if (uF) {
            if ("number" !== typeof FF) return uF._orientation;
            uF._orientation = [FF, yF, EF], uF._node && (uF._panner || (uF._pos || (uF._pos = UF._pos || [0, 0, -.5]), LF(uF, "spatial")), "undefined" !== typeof uF._panner.orientationX ? (uF._panner.orientationX.setValueAtTime(FF, Howler.ctx.currentTime), uF._panner.orientationY.setValueAtTime(yF, Howler.ctx.currentTime), uF._panner.orientationZ.setValueAtTime(EF, Howler.ctx.currentTime)) : uF._panner.setOrientation(FF, yF, EF)), UF._emit("orientation", uF._id)
          }
        }
        return UF
      }, Howl.prototype.pannerAttr = function() {
        var FF, yF, EF, VF = this,
          UF = arguments;
        if (!VF._webAudio) return VF;
        if (0 === UF.length) return VF._pannerAttr;
        if (1 === UF.length) {
          if ("object" !== typeof UF[0]) return (EF = VF._soundById(parseInt(UF[0], 10))) ? EF._pannerAttr : VF._pannerAttr;
          FF = UF[0], "undefined" === typeof yF && (FF.pannerAttr || (FF.pannerAttr = {
            coneInnerAngle: FF.coneInnerAngle,
            coneOuterAngle: FF.coneOuterAngle,
            coneOuterGain: FF.coneOuterGain,
            distanceModel: FF.distanceModel,
            maxDistance: FF.maxDistance,
            refDistance: FF.refDistance,
            rolloffFactor: FF.rolloffFactor,
            panningModel: FF.panningModel
          }), VF._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof FF.pannerAttr.coneInnerAngle ? FF.pannerAttr.coneInnerAngle : VF._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof FF.pannerAttr.coneOuterAngle ? FF.pannerAttr.coneOuterAngle : VF._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof FF.pannerAttr.coneOuterGain ? FF.pannerAttr.coneOuterGain : VF._coneOuterGain,
            distanceModel: "undefined" !== typeof FF.pannerAttr.distanceModel ? FF.pannerAttr.distanceModel : VF._distanceModel,
            maxDistance: "undefined" !== typeof FF.pannerAttr.maxDistance ? FF.pannerAttr.maxDistance : VF._maxDistance,
            refDistance: "undefined" !== typeof FF.pannerAttr.refDistance ? FF.pannerAttr.refDistance : VF._refDistance,
            rolloffFactor: "undefined" !== typeof FF.pannerAttr.rolloffFactor ? FF.pannerAttr.rolloffFactor : VF._rolloffFactor,
            panningModel: "undefined" !== typeof FF.pannerAttr.panningModel ? FF.pannerAttr.panningModel : VF._panningModel
          })
        } else 2 === UF.length && (FF = UF[0], yF = parseInt(UF[1], 10));
        for (var ZF = VF._getSoundIds(yF), pF = 0; pF < ZF.length; pF++)
          if (EF = VF._soundById(ZF[pF])) {
            var uF = EF._pannerAttr;
            uF = {
              coneInnerAngle: "undefined" !== typeof FF.coneInnerAngle ? FF.coneInnerAngle : uF.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof FF.coneOuterAngle ? FF.coneOuterAngle : uF.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof FF.coneOuterGain ? FF.coneOuterGain : uF.coneOuterGain,
              distanceModel: "undefined" !== typeof FF.distanceModel ? FF.distanceModel : uF.distanceModel,
              maxDistance: "undefined" !== typeof FF.maxDistance ? FF.maxDistance : uF.maxDistance,
              refDistance: "undefined" !== typeof FF.refDistance ? FF.refDistance : uF.refDistance,
              rolloffFactor: "undefined" !== typeof FF.rolloffFactor ? FF.rolloffFactor : uF.rolloffFactor,
              panningModel: "undefined" !== typeof FF.panningModel ? FF.panningModel : uF.panningModel
            };
            var HF = EF._panner;
            HF ? (HF.coneInnerAngle = uF.coneInnerAngle, HF.coneOuterAngle = uF.coneOuterAngle, HF.coneOuterGain = uF.coneOuterGain, HF.distanceModel = uF.distanceModel, HF.maxDistance = uF.maxDistance, HF.refDistance = uF.refDistance, HF.rolloffFactor = uF.rolloffFactor, HF.panningModel = uF.panningModel) : (EF._pos || (EF._pos = VF._pos || [0, 0, -.5]), LF(EF, "spatial"))
          } return VF
      }, Sound.prototype.init = function(FF) {
        return function() {
          var LF = this,
            yF = LF._parent;
          LF._orientation = yF._orientation, LF._stereo = yF._stereo, LF._pos = yF._pos, LF._pannerAttr = yF._pannerAttr, FF.call(this), LF._stereo ? yF.stereo(LF._stereo) : LF._pos && yF.pos(LF._pos[0], LF._pos[1], LF._pos[2], LF._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(FF) {
        return function() {
          var LF = this,
            yF = LF._parent;
          return LF._orientation = yF._orientation, LF._stereo = yF._stereo, LF._pos = yF._pos, LF._pannerAttr = yF._pannerAttr, LF._stereo ? yF.stereo(LF._stereo) : LF._pos ? yF.pos(LF._pos[0], LF._pos[1], LF._pos[2], LF._id) : LF._panner && (LF._panner.disconnect(0), LF._panner = void 0, yF._refreshBuffer(LF)), FF.call(this)
        }
      }(Sound.prototype.reset);
      var LF = function(FF, LF) {
        "spatial" === (LF = LF || "spatial") ? (FF._panner = Howler.ctx.createPanner(), FF._panner.coneInnerAngle = FF._pannerAttr.coneInnerAngle, FF._panner.coneOuterAngle = FF._pannerAttr.coneOuterAngle, FF._panner.coneOuterGain = FF._pannerAttr.coneOuterGain, FF._panner.distanceModel = FF._pannerAttr.distanceModel, FF._panner.maxDistance = FF._pannerAttr.maxDistance, FF._panner.refDistance = FF._pannerAttr.refDistance, FF._panner.rolloffFactor = FF._pannerAttr.rolloffFactor, FF._panner.panningModel = FF._pannerAttr.panningModel, "undefined" !== typeof FF._panner.positionX ? (FF._panner.positionX.setValueAtTime(FF._pos[0], Howler.ctx.currentTime), FF._panner.positionY.setValueAtTime(FF._pos[1], Howler.ctx.currentTime), FF._panner.positionZ.setValueAtTime(FF._pos[2], Howler.ctx.currentTime)) : FF._panner.setPosition(FF._pos[0], FF._pos[1], FF._pos[2]), "undefined" !== typeof FF._panner.orientationX ? (FF._panner.orientationX.setValueAtTime(FF._orientation[0], Howler.ctx.currentTime), FF._panner.orientationY.setValueAtTime(FF._orientation[1], Howler.ctx.currentTime), FF._panner.orientationZ.setValueAtTime(FF._orientation[2], Howler.ctx.currentTime)) : FF._panner.setOrientation(FF._orientation[0], FF._orientation[1], FF._orientation[2])) : (FF._panner = Howler.ctx.createStereoPanner(), FF._panner.pan.setValueAtTime(FF._stereo, Howler.ctx.currentTime)), FF._panner.connect(FF._node), FF.Wr || FF._parent.pause(FF._id, !0).play(FF._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);