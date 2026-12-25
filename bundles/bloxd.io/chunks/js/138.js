/*! For license information please see bh5xp.138.19dae323.chunk.js.LICENSE.txt */
export const id = 138;
export const ids = [138];
export const modules = {
  8166: (tt, rt, Bt) => {
    var kt;
    ! function() {
      var St = function() {
        this.init()
      };
      St.prototype = {
        init: function() {
          var tt = this || Nt;
          return tt._counter = 1e3, tt._html5AudioPool = [], tt.html5PoolSize = 10, tt._codecs = {}, tt._howls = [], tt._muted = !1, tt._volume = 1, tt._canPlayEvent = "canplaythrough", tt._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, tt.masterGain = null, tt.noAudio = !1, tt.usingWebAudio = !0, tt.autoSuspend = !0, tt.ctx = null, tt.autoUnlock = !0, tt._setup(), tt
        },
        volume: function(tt) {
          var rt = this || Nt;
          if (tt = parseFloat(tt), rt.ctx || Ut(), "undefined" !== typeof tt && tt >= 0 && tt <= 1) {
            if (rt._volume = tt, rt._muted) return rt;
            rt.usingWebAudio && rt.masterGain.gain.setValueAtTime(tt, Nt.ctx.currentTime);
            for (var Bt = 0; Bt < rt._howls.length; Bt++)
              if (!rt._howls[Bt]._webAudio)
                for (var kt = rt._howls[Bt]._getSoundIds(), St = 0; St < kt.length; St++) {
                  var gt = rt._howls[Bt]._soundById(kt[St]);
                  gt && gt._node && (gt._node.volume = gt._volume * tt)
                }
            return rt
          }
          return rt._volume
        },
        mute: function(tt) {
          var rt = this || Nt;
          rt.ctx || Ut(), rt._muted = tt, rt.usingWebAudio && rt.masterGain.gain.setValueAtTime(tt ? 0 : rt._volume, Nt.ctx.currentTime);
          for (var Bt = 0; Bt < rt._howls.length; Bt++)
            if (!rt._howls[Bt]._webAudio)
              for (var kt = rt._howls[Bt]._getSoundIds(), St = 0; St < kt.length; St++) {
                var gt = rt._howls[Bt]._soundById(kt[St]);
                gt && gt._node && (gt._node.muted = !!tt || gt._muted)
              }
          return rt
        },
        stop: function() {
          for (var tt = this || Nt, rt = 0; rt < tt._howls.length; rt++) tt._howls[rt].stop();
          return tt
        },
        unload: function() {
          for (var tt = this || Nt, rt = tt._howls.length - 1; rt >= 0; rt--) tt._howls[rt].unload();
          return tt.usingWebAudio && tt.ctx && "undefined" !== typeof tt.ctx.close && (tt.ctx.close(), tt.ctx = null, Ut()), tt
        },
        codecs: function(tt) {
          return (this || Nt)._codecs[tt.replace(/^x-/, "")]
        },
        _setup: function() {
          var tt = this || Nt;
          if (tt.state = tt.ctx && tt.ctx.state || "suspended", tt._autoSuspend(), !tt.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (tt._canPlayEvent = "canplay")
            } catch (rt) {
              tt.noAudio = !0
            } else tt.noAudio = !0;
          try {
            (new Audio).muted && (tt.noAudio = !0)
          } catch (rt) {}
          return tt.noAudio || tt._setupCodecs(), tt
        },
        _setupCodecs: function() {
          var tt = this || Nt,
            rt = null;
          try {
            rt = "undefined" !== typeof Audio ? new Audio : null
          } catch (dt) {
            return tt
          }
          if (!rt || "function" !== typeof rt.canPlayType) return tt;
          var Bt = rt.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            kt = tt._navigator ? tt._navigator.userAgent : "",
            St = kt.match(/OPR\/([0-6].)/g),
            gt = St && parseInt(St[0].split("/")[1], 10) < 33,
            Lt = -1 !== kt.indexOf("Safari") && -1 === kt.indexOf("Chrome"),
            Yt = kt.match(/Version\/(.*?) /),
            Dt = Lt && Yt && parseInt(Yt[1], 10) < 15;
          return tt._codecs = {
            mp3: !(gt || !Bt && !rt.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Bt,
            opus: !!rt.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!rt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!rt.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(rt.canPlayType('audio/wav; codecs="1"') || rt.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!rt.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!rt.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(rt.canPlayType("audio/x-m4a;") || rt.canPlayType("audio/m4a;") || rt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(rt.canPlayType("audio/x-m4b;") || rt.canPlayType("audio/m4b;") || rt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(rt.canPlayType("audio/x-mp4;") || rt.canPlayType("audio/mp4;") || rt.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Dt || !rt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Dt || !rt.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!rt.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(rt.canPlayType("audio/x-flac;") || rt.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, tt
        },
        _unlockAudio: function() {
          var tt = this || Nt;
          if (!tt._audioUnlocked && tt.ctx) {
            tt._audioUnlocked = !1, tt.autoUnlock = !1, tt._mobileUnloaded || 44100 === tt.ctx.sampleRate || (tt._mobileUnloaded = !0, tt.unload()), tt._scratchBuffer = tt.ctx.createBuffer(1, 1, 22050);
            var rt = function(Bt) {
              for (; tt._html5AudioPool.length < tt.html5PoolSize;) try {
                var kt = new Audio;
                kt._unlocked = !0, tt._releaseHtml5Audio(kt)
              } catch (Bt) {
                tt.noAudio = !0;
                break
              }
              for (var St = 0; St < tt._howls.length; St++)
                if (!tt._howls[St]._webAudio)
                  for (var Nt = tt._howls[St]._getSoundIds(), gt = 0; gt < Nt.length; gt++) {
                    var Lt = tt._howls[St]._soundById(Nt[gt]);
                    Lt && Lt._node && !Lt._node._unlocked && (Lt._node._unlocked = !0, Lt._node.load())
                  }
              tt._autoResume();
              var Yt = tt.ctx.createBufferSource();
              Yt.buffer = tt._scratchBuffer, Yt.connect(tt.ctx.destination), "undefined" === typeof Yt.start ? Yt.noteOn(0) : Yt.start(0), "function" === typeof tt.ctx.resume && tt.ctx.resume(), Yt.onended = function() {
                Yt.disconnect(0), tt._audioUnlocked = !0, document.removeEventListener("touchstart", rt, !0), document.removeEventListener("touchend", rt, !0), document.removeEventListener("click", rt, !0), document.removeEventListener("keydown", rt, !0);
                for (var Bt = 0; Bt < tt._howls.length; Bt++) tt._howls[Bt]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", rt, !0), document.addEventListener("touchend", rt, !0), document.addEventListener("click", rt, !0), document.addEventListener("keydown", rt, !0), tt
          }
        },
        _obtainHtml5Audio: function() {
          var tt = this || Nt;
          if (tt._html5AudioPool.length) return tt._html5AudioPool.pop();
          var rt = (new Audio).play();
          return rt && "undefined" !== typeof Promise && (rt instanceof Promise || "function" === typeof rt.then) && rt.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(tt) {
          var rt = this || Nt;
          return tt._unlocked && rt._html5AudioPool.push(tt), rt
        },
        _autoSuspend: function() {
          var tt = this;
          if (tt.autoSuspend && tt.ctx && "undefined" !== typeof tt.ctx.suspend && Nt.usingWebAudio) {
            for (var rt = 0; rt < tt._howls.length; rt++)
              if (tt._howls[rt]._webAudio)
                for (var Bt = 0; Bt < tt._howls[rt]._sounds.length; Bt++)
                  if (!tt._howls[rt]._sounds[Bt]._paused) return tt;
            return tt._suspendTimer && clearTimeout(tt._suspendTimer), tt._suspendTimer = setTimeout((function() {
              if (tt.autoSuspend) {
                tt._suspendTimer = null, tt.state = "suspending";
                var rt = function() {
                  tt.state = "suspended", tt._resumeAfterSuspend && (delete tt._resumeAfterSuspend, tt._autoResume())
                };
                tt.ctx.suspend().then(rt, rt)
              }
            }), 3e4), tt
          }
        },
        _autoResume: function() {
          var tt = this;
          if (tt.ctx && "undefined" !== typeof tt.ctx.resume && Nt.usingWebAudio) return "running" === tt.state && "interrupted" !== tt.ctx.state && tt._suspendTimer ? (clearTimeout(tt._suspendTimer), tt._suspendTimer = null) : "suspended" === tt.state || "running" === tt.state && "interrupted" === tt.ctx.state ? (tt.ctx.resume().then((function() {
            tt.state = "running";
            for (var rt = 0; rt < tt._howls.length; rt++) tt._howls[rt]._emit("resume")
          })), tt._suspendTimer && (clearTimeout(tt._suspendTimer), tt._suspendTimer = null)) : "suspending" === tt.state && (tt._resumeAfterSuspend = !0), tt
        }
      };
      var Nt = new St,
        gt = function(tt) {
          tt.src && 0 !== tt.src.length ? this.init(tt) : console.error("An array of source files must be passed with any new Howl.")
        };
      gt.prototype = {
        init: function(tt) {
          var rt = this;
          return Nt.ctx || Ut(), rt._autoplay = tt.autoplay || !1, rt._format = "string" !== typeof tt.format ? tt.format : [tt.format], rt._html5 = tt.html5 || !1, rt._muted = tt.mute || !1, rt._loop = tt.loop || !1, rt._pool = tt.pool || 5, rt._preload = "boolean" !== typeof tt.preload && "metadata" !== tt.preload || tt.preload, rt._rate = tt.rate || 1, rt._sprite = tt.sprite || {}, rt._src = "string" !== typeof tt.src ? tt.src : [tt.src], rt._volume = void 0 !== tt.volume ? tt.volume : 1, rt._xhr = {
            method: tt.xhr && tt.xhr.method ? tt.xhr.method : "GET",
            headers: tt.xhr && tt.xhr.headers ? tt.xhr.headers : null,
            withCredentials: !(!tt.xhr || !tt.xhr.withCredentials) && tt.xhr.withCredentials
          }, rt._duration = 0, rt._state = "unloaded", rt._sounds = [], rt._endTimers = {}, rt._queue = [], rt._playLock = !1, rt._onend = tt.onend ? [{
            fn: tt.onend
          }] : [], rt._onfade = tt.onfade ? [{
            fn: tt.onfade
          }] : [], rt._onload = tt.onload ? [{
            fn: tt.onload
          }] : [], rt._onloaderror = tt.onloaderror ? [{
            fn: tt.onloaderror
          }] : [], rt._onplayerror = tt.onplayerror ? [{
            fn: tt.onplayerror
          }] : [], rt._onpause = tt.onpause ? [{
            fn: tt.onpause
          }] : [], rt._onplay = tt.onplay ? [{
            fn: tt.onplay
          }] : [], rt._onstop = tt.onstop ? [{
            fn: tt.onstop
          }] : [], rt._onmute = tt.onmute ? [{
            fn: tt.onmute
          }] : [], rt._onvolume = tt.onvolume ? [{
            fn: tt.onvolume
          }] : [], rt._onrate = tt.onrate ? [{
            fn: tt.onrate
          }] : [], rt._onseek = tt.onseek ? [{
            fn: tt.onseek
          }] : [], rt._onunlock = tt.onunlock ? [{
            fn: tt.onunlock
          }] : [], rt._onresume = [], rt._webAudio = Nt.usingWebAudio && !rt._html5, "undefined" !== typeof Nt.ctx && Nt.ctx && Nt.autoUnlock && Nt._unlockAudio(), Nt._howls.push(rt), rt._autoplay && rt._queue.push({
            event: "play",
            action: function() {
              rt.play()
            }
          }), rt._preload && "none" !== rt._preload && rt.load(), rt
        },
        load: function() {
          var tt = this,
            rt = null;
          if (Nt.noAudio) tt._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof tt._src && (tt._src = [tt._src]);
            for (var Bt = 0; Bt < tt._src.length; Bt++) {
              var kt, St;
              if (tt._format && tt._format[Bt]) kt = tt._format[Bt];
              else {
                if ("string" !== typeof(St = tt._src[Bt])) {
                  tt._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(kt = /^data:audio\/([^;,]+);/i.exec(St)) || (kt = /\.([^.]+)$/.exec(St.split("?", 1)[0])), kt && (kt = kt[1].toLowerCase())
              }
              if (kt || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), kt && Nt.codecs(kt)) {
                rt = tt._src[Bt];
                break
              }
            }
            if (rt) return tt._src = rt, tt._state = "loading", "https:" === window.location.protocol && "http:" === rt.slice(0, 5) && (tt._html5 = !0, tt._webAudio = !1), new Lt(tt), tt._webAudio && Dt(tt), tt;
            tt._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(tt, rt) {
          var Bt = this,
            kt = null;
          if ("number" === typeof tt) kt = tt, tt = null;
          else {
            if ("string" === typeof tt && "loaded" === Bt._state && !Bt._sprite[tt]) return null;
            if ("undefined" === typeof tt && (tt = "__default", !Bt._playLock)) {
              for (var St = 0, gt = 0; gt < Bt._sounds.length; gt++) Bt._sounds[gt]._paused && !Bt._sounds[gt]._ended && (St++, kt = Bt._sounds[gt]._id);
              1 === St ? tt = null : kt = null
            }
          }
          var Lt = kt ? Bt._soundById(kt) : Bt._inactiveSound();
          if (!Lt) return null;
          if (kt && !tt && (tt = Lt._sprite || "__default"), "loaded" !== Bt._state) {
            Lt._sprite = tt, Lt._ended = !1;
            var Yt = Lt._id;
            return Bt._queue.push({
              event: "play",
              action: function() {
                Bt.play(Yt)
              }
            }), Yt
          }
          if (kt && !Lt._paused) return rt || Bt._loadQueue("play"), Lt._id;
          Bt._webAudio && Nt._autoResume();
          var Dt = Math.max(0, Lt._seek > 0 ? Lt._seek : Bt._sprite[tt][0] / 1e3),
            dt = Math.max(0, (Bt._sprite[tt][0] + Bt._sprite[tt][1]) / 1e3 - Dt),
            xt = 1e3 * dt / Math.abs(Lt._rate),
            nt = Bt._sprite[tt][0] / 1e3,
            Ut = (Bt._sprite[tt][0] + Bt._sprite[tt][1]) / 1e3;
          Lt._sprite = tt, Lt._ended = !1;
          var Mt = function() {
            Lt._paused = !1, Lt._seek = Dt, Lt._start = nt, Lt._stop = Ut, Lt._loop = !(!Lt._loop && !Bt._sprite[tt][2])
          };
          if (!(Dt >= Ut)) {
            var it = Lt._node;
            if (Bt._webAudio) {
              var Wt = function() {
                Bt._playLock = !1, Mt(), Bt._refreshBuffer(Lt);
                var tt = Lt._muted || Bt._muted ? 0 : Lt._volume;
                it.gain.setValueAtTime(tt, Nt.ctx.currentTime), Lt._playStart = Nt.ctx.currentTime, "undefined" === typeof it.bufferSource.start ? Lt._loop ? it.bufferSource.noteGrainOn(0, Dt, 86400) : it.bufferSource.noteGrainOn(0, Dt, dt) : Lt._loop ? it.bufferSource.start(0, Dt, 86400) : it.bufferSource.start(0, Dt, dt), xt !== 1 / 0 && (Bt._endTimers[Lt._id] = setTimeout(Bt._ended.bind(Bt, Lt), xt)), rt || setTimeout((function() {
                  Bt._emit("play", Lt._id), Bt._loadQueue()
                }), 0)
              };
              "running" === Nt.state && "interrupted" !== Nt.ctx.state ? Wt() : (Bt._playLock = !0, Bt.once("resume", Wt), Bt._clearTimer(Lt._id))
            } else {
              var ft = function() {
                it.currentTime = Dt, it.muted = Lt._muted || Bt._muted || Nt._muted || it.muted, it.volume = Lt._volume * Nt.volume(), it.playbackRate = Lt._rate;
                try {
                  var kt = it.play();
                  if (kt && "undefined" !== typeof Promise && (kt instanceof Promise || "function" === typeof kt.then) ? (Bt._playLock = !0, Mt(), kt.then((function() {
                      Bt._playLock = !1, it._unlocked = !0, rt ? Bt._loadQueue() : Bt._emit("play", Lt._id)
                    })).catch((function() {
                      Bt._playLock = !1, Bt._emit("playerror", Lt._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), Lt._ended = !0, Lt._paused = !0
                    }))) : rt || (Bt._playLock = !1, Mt(), Bt._emit("play", Lt._id)), it.playbackRate = Lt._rate, it.paused) return void Bt._emit("playerror", Lt._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== tt || Lt._loop ? Bt._endTimers[Lt._id] = setTimeout(Bt._ended.bind(Bt, Lt), xt) : (Bt._endTimers[Lt._id] = function() {
                    Bt._ended(Lt), it.removeEventListener("ended", Bt._endTimers[Lt._id], !1)
                  }, it.addEventListener("ended", Bt._endTimers[Lt._id], !1))
                } catch (St) {
                  Bt._emit("playerror", Lt._id, St)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === it.src && (it.src = Bt._src, it.load());
              var Kt = window && window.ejecta || !it.readyState && Nt._navigator.isCocoonJS;
              if (it.readyState >= 3 || Kt) ft();
              else {
                Bt._playLock = !0, Bt._state = "loading";
                var Zt = function() {
                  Bt._state = "loaded", ft(), it.removeEventListener(Nt._canPlayEvent, Zt, !1)
                };
                it.addEventListener(Nt._canPlayEvent, Zt, !1), Bt._clearTimer(Lt._id)
              }
            }
            return Lt._id
          }
          Bt._ended(Lt)
        },
        pause: function(tt) {
          var rt = this;
          if ("loaded" !== rt._state || rt._playLock) return rt._queue.push({
            event: "pause",
            action: function() {
              rt.pause(tt)
            }
          }), rt;
          for (var Bt = rt._getSoundIds(tt), kt = 0; kt < Bt.length; kt++) {
            rt._clearTimer(Bt[kt]);
            var St = rt._soundById(Bt[kt]);
            if (St && !St._paused && (St._seek = rt.seek(Bt[kt]), St._rateSeek = 0, St._paused = !0, rt._stopFade(Bt[kt]), St._node))
              if (rt._webAudio) {
                if (!St._node.bufferSource) continue;
                "undefined" === typeof St._node.bufferSource.stop ? St._node.bufferSource.noteOff(0) : St._node.bufferSource.stop(0), rt._cleanBuffer(St._node)
              } else isNaN(St._node.duration) && St._node.duration !== 1 / 0 || St._node.pause();
            arguments[1] || rt._emit("pause", St ? St._id : null)
          }
          return rt
        },
        stop: function(tt, rt) {
          var Bt = this;
          if ("loaded" !== Bt._state || Bt._playLock) return Bt._queue.push({
            event: "stop",
            action: function() {
              Bt.stop(tt)
            }
          }), Bt;
          for (var kt = Bt._getSoundIds(tt), St = 0; St < kt.length; St++) {
            Bt._clearTimer(kt[St]);
            var Nt = Bt._soundById(kt[St]);
            Nt && (Nt._seek = Nt._start || 0, Nt._rateSeek = 0, Nt._paused = !0, Nt._ended = !0, Bt._stopFade(kt[St]), Nt._node && (Bt._webAudio ? Nt._node.bufferSource && ("undefined" === typeof Nt._node.bufferSource.stop ? Nt._node.bufferSource.noteOff(0) : Nt._node.bufferSource.stop(0), Bt._cleanBuffer(Nt._node)) : isNaN(Nt._node.duration) && Nt._node.duration !== 1 / 0 || (Nt._node.currentTime = Nt._start || 0, Nt._node.pause(), Nt._node.duration === 1 / 0 && Bt._clearSound(Nt._node))), rt || Bt._emit("stop", Nt._id))
          }
          return Bt
        },
        mute: function(tt, rt) {
          var Bt = this;
          if ("loaded" !== Bt._state || Bt._playLock) return Bt._queue.push({
            event: "mute",
            action: function() {
              Bt.mute(tt, rt)
            }
          }), Bt;
          if ("undefined" === typeof rt) {
            if ("boolean" !== typeof tt) return Bt._muted;
            Bt._muted = tt
          }
          for (var kt = Bt._getSoundIds(rt), St = 0; St < kt.length; St++) {
            var gt = Bt._soundById(kt[St]);
            gt && (gt._muted = tt, gt._interval && Bt._stopFade(gt._id), Bt._webAudio && gt._node ? gt._node.gain.setValueAtTime(tt ? 0 : gt._volume, Nt.ctx.currentTime) : gt._node && (gt._node.muted = !!Nt._muted || tt), Bt._emit("mute", gt._id))
          }
          return Bt
        },
        volume: function() {
          var tt, rt, Bt, kt = this,
            St = arguments;
          if (0 === St.length) return kt._volume;
          if (1 === St.length || 2 === St.length && "undefined" === typeof St[1] ? kt._getSoundIds().indexOf(St[0]) >= 0 ? rt = parseInt(St[0], 10) : tt = parseFloat(St[0]) : St.length >= 2 && (tt = parseFloat(St[0]), rt = parseInt(St[1], 10)), !("undefined" !== typeof tt && tt >= 0 && tt <= 1)) return (Bt = rt ? kt._soundById(rt) : kt._sounds[0]) ? Bt._volume : 0;
          if ("loaded" !== kt._state || kt._playLock) return kt._queue.push({
            event: "volume",
            action: function() {
              kt.volume.apply(kt, St)
            }
          }), kt;
          "undefined" === typeof rt && (kt._volume = tt), rt = kt._getSoundIds(rt);
          for (var gt = 0; gt < rt.length; gt++)(Bt = kt._soundById(rt[gt])) && (Bt._volume = tt, St[2] || kt._stopFade(rt[gt]), kt._webAudio && Bt._node && !Bt._muted ? Bt._node.gain.setValueAtTime(tt, Nt.ctx.currentTime) : Bt._node && !Bt._muted && (Bt._node.volume = tt * Nt.volume()), kt._emit("volume", Bt._id));
          return kt
        },
        fade: function(tt, rt, Bt, kt) {
          var St = this;
          if ("loaded" !== St._state || St._playLock) return St._queue.push({
            event: "fade",
            action: function() {
              St.fade(tt, rt, Bt, kt)
            }
          }), St;
          tt = Math.min(Math.max(0, parseFloat(tt)), 1), rt = Math.min(Math.max(0, parseFloat(rt)), 1), Bt = parseFloat(Bt), St.volume(tt, kt);
          for (var gt = St._getSoundIds(kt), Lt = 0; Lt < gt.length; Lt++) {
            var Yt = St._soundById(gt[Lt]);
            if (Yt) {
              if (kt || St._stopFade(gt[Lt]), St._webAudio && !Yt._muted) {
                var Dt = Nt.ctx.currentTime,
                  dt = Dt + Bt / 1e3;
                Yt._volume = tt, Yt._node.gain.setValueAtTime(tt, Dt), Yt._node.gain.linearRampToValueAtTime(rt, dt)
              }
              St._startFadeInterval(Yt, tt, rt, Bt, gt[Lt], "undefined" === typeof kt)
            }
          }
          return St
        },
        _startFadeInterval: function(tt, rt, Bt, kt, St, Nt) {
          var gt = this,
            Lt = rt,
            Yt = Bt - rt,
            Dt = Math.abs(Yt / .01),
            dt = Math.max(4, Dt > 0 ? kt / Dt : kt),
            xt = Date.now();
          tt._fadeTo = Bt, tt._interval = setInterval((function() {
            var St = (Date.now() - xt) / kt;
            xt = Date.now(), Lt += Yt * St, Lt = Math.round(100 * Lt) / 100, Lt = Yt < 0 ? Math.max(Bt, Lt) : Math.min(Bt, Lt), gt._webAudio ? tt._volume = Lt : gt.volume(Lt, tt._id, !0), Nt && (gt._volume = Lt), (Bt < rt && Lt <= Bt || Bt > rt && Lt >= Bt) && (clearInterval(tt._interval), tt._interval = null, tt._fadeTo = null, gt.volume(Bt, tt._id), gt._emit("fade", tt._id))
          }), dt)
        },
        _stopFade: function(tt) {
          var rt = this,
            Bt = rt._soundById(tt);
          return Bt && Bt._interval && (rt._webAudio && Bt._node.gain.cancelScheduledValues(Nt.ctx.currentTime), clearInterval(Bt._interval), Bt._interval = null, rt.volume(Bt._fadeTo, tt), Bt._fadeTo = null, rt._emit("fade", tt)), rt
        },
        loop: function() {
          var tt, rt, Bt, kt = this,
            St = arguments;
          if (0 === St.length) return kt._loop;
          if (1 === St.length) {
            if ("boolean" !== typeof St[0]) return !!(Bt = kt._soundById(parseInt(St[0], 10))) && Bt._loop;
            tt = St[0], kt._loop = tt
          } else 2 === St.length && (tt = St[0], rt = parseInt(St[1], 10));
          for (var Nt = kt._getSoundIds(rt), gt = 0; gt < Nt.length; gt++)(Bt = kt._soundById(Nt[gt])) && (Bt._loop = tt, kt._webAudio && Bt._node && Bt._node.bufferSource && (Bt._node.bufferSource.loop = tt, tt && (Bt._node.bufferSource.loopStart = Bt._start || 0, Bt._node.bufferSource.loopEnd = Bt._stop, kt.playing(Nt[gt]) && (kt.pause(Nt[gt], !0), kt.play(Nt[gt], !0)))));
          return kt
        },
        rate: function() {
          var tt, rt, Bt, kt = this,
            St = arguments;
          if (0 === St.length) rt = kt._sounds[0]._id;
          else if (1 === St.length) {
            kt._getSoundIds().indexOf(St[0]) >= 0 ? rt = parseInt(St[0], 10) : tt = parseFloat(St[0])
          } else 2 === St.length && (tt = parseFloat(St[0]), rt = parseInt(St[1], 10));
          if ("number" !== typeof tt) return (Bt = kt._soundById(rt)) ? Bt._rate : kt._rate;
          if ("loaded" !== kt._state || kt._playLock) return kt._queue.push({
            event: "rate",
            action: function() {
              kt.rate.apply(kt, St)
            }
          }), kt;
          "undefined" === typeof rt && (kt._rate = tt), rt = kt._getSoundIds(rt);
          for (var gt = 0; gt < rt.length; gt++)
            if (Bt = kt._soundById(rt[gt])) {
              kt.playing(rt[gt]) && (Bt._rateSeek = kt.seek(rt[gt]), Bt._playStart = kt._webAudio ? Nt.ctx.currentTime : Bt._playStart), Bt._rate = tt, kt._webAudio && Bt._node && Bt._node.bufferSource ? Bt._node.bufferSource.playbackRate.setValueAtTime(tt, Nt.ctx.currentTime) : Bt._node && (Bt._node.playbackRate = tt);
              var Lt = kt.seek(rt[gt]),
                Yt = 1e3 * ((kt._sprite[Bt._sprite][0] + kt._sprite[Bt._sprite][1]) / 1e3 - Lt) / Math.abs(Bt._rate);
              !kt._endTimers[rt[gt]] && Bt._paused || (kt._clearTimer(rt[gt]), kt._endTimers[rt[gt]] = setTimeout(kt._ended.bind(kt, Bt), Yt)), kt._emit("rate", Bt._id)
            } return kt
        },
        seek: function() {
          var tt, rt, Bt = this,
            kt = arguments;
          if (0 === kt.length) Bt._sounds.length && (rt = Bt._sounds[0]._id);
          else if (1 === kt.length) {
            Bt._getSoundIds().indexOf(kt[0]) >= 0 ? rt = parseInt(kt[0], 10) : Bt._sounds.length && (rt = Bt._sounds[0]._id, tt = parseFloat(kt[0]))
          } else 2 === kt.length && (tt = parseFloat(kt[0]), rt = parseInt(kt[1], 10));
          if ("undefined" === typeof rt) return 0;
          if ("number" === typeof tt && ("loaded" !== Bt._state || Bt._playLock)) return Bt._queue.push({
            event: "seek",
            action: function() {
              Bt.seek.apply(Bt, kt)
            }
          }), Bt;
          var St = Bt._soundById(rt);
          if (St) {
            if (!("number" === typeof tt && tt >= 0)) {
              if (Bt._webAudio) {
                var gt = Bt.playing(rt) ? Nt.ctx.currentTime - St._playStart : 0,
                  Lt = St._rateSeek ? St._rateSeek - St._seek : 0;
                return St._seek + (Lt + gt * Math.abs(St._rate))
              }
              return St._node.currentTime
            }
            var Yt = Bt.playing(rt);
            Yt && Bt.pause(rt, !0), St._seek = tt, St._ended = !1, Bt._clearTimer(rt), Bt._webAudio || !St._node || isNaN(St._node.duration) || (St._node.currentTime = tt);
            var Dt = function() {
              Yt && Bt.play(rt, !0), Bt._emit("seek", rt)
            };
            if (Yt && !Bt._webAudio) {
              var dt = function() {
                Bt._playLock ? setTimeout(dt, 0) : Dt()
              };
              setTimeout(dt, 0)
            } else Dt()
          }
          return Bt
        },
        playing: function(tt) {
          var rt = this;
          if ("number" === typeof tt) {
            var Bt = rt._soundById(tt);
            return !!Bt && !Bt._paused
          }
          for (var kt = 0; kt < rt._sounds.length; kt++)
            if (!rt._sounds[kt]._paused) return !0;
          return !1
        },
        duration: function(tt) {
          var rt = this,
            Bt = rt._duration,
            kt = rt._soundById(tt);
          return kt && (Bt = rt._sprite[kt._sprite][1] / 1e3), Bt
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var tt = this, rt = tt._sounds, Bt = 0; Bt < rt.length; Bt++) rt[Bt]._paused || tt.stop(rt[Bt]._id), tt._webAudio || (tt._clearSound(rt[Bt]._node), rt[Bt]._node.removeEventListener("error", rt[Bt]._errorFn, !1), rt[Bt]._node.removeEventListener(Nt._canPlayEvent, rt[Bt]._loadFn, !1), rt[Bt]._node.removeEventListener("ended", rt[Bt]._endFn, !1), Nt._releaseHtml5Audio(rt[Bt]._node)), delete rt[Bt]._node, tt._clearTimer(rt[Bt]._id);
          var kt = Nt._howls.indexOf(tt);
          kt >= 0 && Nt._howls.splice(kt, 1);
          var St = !0;
          for (Bt = 0; Bt < Nt._howls.length; Bt++)
            if (Nt._howls[Bt]._src === tt._src || tt._src.indexOf(Nt._howls[Bt]._src) >= 0) {
              St = !1;
              break
            } return Yt && St && delete Yt[tt._src], Nt.noAudio = !1, tt._state = "unloaded", tt._sounds = [], tt = null, null
        },
        on: function(tt, rt, Bt, kt) {
          var St = this["_on" + tt];
          return "function" === typeof rt && St.push(kt ? {
            id: Bt,
            fn: rt,
            once: kt
          } : {
            id: Bt,
            fn: rt
          }), this
        },
        off: function(tt, rt, Bt) {
          var kt = this,
            St = kt["_on" + tt],
            Nt = 0;
          if ("number" === typeof rt && (Bt = rt, rt = null), rt || Bt)
            for (Nt = 0; Nt < St.length; Nt++) {
              var gt = Bt === St[Nt].id;
              if (rt === St[Nt].fn && gt || !rt && gt) {
                St.splice(Nt, 1);
                break
              }
            } else if (tt) kt["_on" + tt] = [];
            else {
              var Lt = Object.keys(kt);
              for (Nt = 0; Nt < Lt.length; Nt++) 0 === Lt[Nt].indexOf("_on") && Array.isArray(kt[Lt[Nt]]) && (kt[Lt[Nt]] = [])
            } return kt
        },
        once: function(tt, rt, Bt) {
          return this.on(tt, rt, Bt, 1), this
        },
        _emit: function(tt, rt, Bt) {
          for (var kt = this, St = kt["_on" + tt], Nt = St.length - 1; Nt >= 0; Nt--) St[Nt].id && St[Nt].id !== rt && "load" !== tt || (setTimeout(function(tt) {
            tt.call(this, rt, Bt)
          }.bind(kt, St[Nt].fn), 0), St[Nt].once && kt.off(tt, St[Nt].fn, St[Nt].id));
          return kt._loadQueue(tt), kt
        },
        _loadQueue: function(tt) {
          var rt = this;
          if (rt._queue.length > 0) {
            var Bt = rt._queue[0];
            Bt.event === tt && (rt._queue.shift(), rt._loadQueue()), tt || Bt.action()
          }
          return rt
        },
        _ended: function(tt) {
          var rt = this,
            Bt = tt._sprite;
          if (!rt._webAudio && tt._node && !tt._node.paused && !tt._node.ended && tt._node.currentTime < tt._stop) return setTimeout(rt._ended.bind(rt, tt), 100), rt;
          var kt = !(!tt._loop && !rt._sprite[Bt][2]);
          if (rt._emit("end", tt._id), !rt._webAudio && kt && rt.stop(tt._id, !0).play(tt._id), rt._webAudio && kt) {
            rt._emit("play", tt._id), tt._seek = tt._start || 0, tt._rateSeek = 0, tt._playStart = Nt.ctx.currentTime;
            var St = 1e3 * (tt._stop - tt._start) / Math.abs(tt._rate);
            rt._endTimers[tt._id] = setTimeout(rt._ended.bind(rt, tt), St)
          }
          return rt._webAudio && !kt && (tt._paused = !0, tt._ended = !0, tt._seek = tt._start || 0, tt._rateSeek = 0, rt._clearTimer(tt._id), rt._cleanBuffer(tt._node), Nt._autoSuspend()), rt._webAudio || kt || rt.stop(tt._id, !0), rt
        },
        _clearTimer: function(tt) {
          var rt = this;
          if (rt._endTimers[tt]) {
            if ("function" !== typeof rt._endTimers[tt]) clearTimeout(rt._endTimers[tt]);
            else {
              var Bt = rt._soundById(tt);
              Bt && Bt._node && Bt._node.removeEventListener("ended", rt._endTimers[tt], !1)
            }
            delete rt._endTimers[tt]
          }
          return rt
        },
        _soundById: function(tt) {
          for (var rt = this, Bt = 0; Bt < rt._sounds.length; Bt++)
            if (tt === rt._sounds[Bt]._id) return rt._sounds[Bt];
          return null
        },
        _inactiveSound: function() {
          var tt = this;
          tt._drain();
          for (var rt = 0; rt < tt._sounds.length; rt++)
            if (tt._sounds[rt]._ended) return tt._sounds[rt].reset();
          return new Lt(tt)
        },
        _drain: function() {
          var tt = this,
            rt = tt._pool,
            Bt = 0,
            kt = 0;
          if (!(tt._sounds.length < rt)) {
            for (kt = 0; kt < tt._sounds.length; kt++) tt._sounds[kt]._ended && Bt++;
            for (kt = tt._sounds.length - 1; kt >= 0; kt--) {
              if (Bt <= rt) return;
              tt._sounds[kt]._ended && (tt._webAudio && tt._sounds[kt]._node && tt._sounds[kt]._node.disconnect(0), tt._sounds.splice(kt, 1), Bt--)
            }
          }
        },
        _getSoundIds: function(tt) {
          if ("undefined" === typeof tt) {
            for (var rt = [], Bt = 0; Bt < this._sounds.length; Bt++) rt.push(this._sounds[Bt]._id);
            return rt
          }
          return [tt]
        },
        _refreshBuffer: function(tt) {
          return tt._node.bufferSource = Nt.ctx.createBufferSource(), tt._node.bufferSource.buffer = Yt[this._src], tt._panner ? tt._node.bufferSource.connect(tt._panner) : tt._node.bufferSource.connect(tt._node), tt._node.bufferSource.loop = tt._loop, tt._loop && (tt._node.bufferSource.loopStart = tt._start || 0, tt._node.bufferSource.loopEnd = tt._stop || 0), tt._node.bufferSource.playbackRate.setValueAtTime(tt._rate, Nt.ctx.currentTime), this
        },
        _cleanBuffer: function(tt) {
          var rt = Nt._navigator && Nt._navigator.vendor.indexOf("Apple") >= 0;
          if (Nt._scratchBuffer && tt.bufferSource && (tt.bufferSource.onended = null, tt.bufferSource.disconnect(0), rt)) try {
            tt.bufferSource.buffer = Nt._scratchBuffer
          } catch (Bt) {}
          return tt.bufferSource = null, this
        },
        _clearSound: function(tt) {
          /MSIE |Trident\//.test(Nt._navigator && Nt._navigator.userAgent) || (tt.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var Lt = function(tt) {
        this._parent = tt, this.init()
      };
      Lt.prototype = {
        init: function() {
          var tt = this,
            rt = tt._parent;
          return tt._muted = rt._muted, tt._loop = rt._loop, tt._volume = rt._volume, tt._rate = rt._rate, tt._seek = 0, tt._paused = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++Nt._counter, rt._sounds.push(tt), tt.create(), tt
        },
        create: function() {
          var tt = this,
            rt = tt._parent,
            Bt = Nt._muted || tt._muted || tt._parent._muted ? 0 : tt._volume;
          return rt._webAudio ? (tt._node = "undefined" === typeof Nt.ctx.createGain ? Nt.ctx.createGainNode() : Nt.ctx.createGain(), tt._node.gain.setValueAtTime(Bt, Nt.ctx.currentTime), tt._node.paused = !0, tt._node.connect(Nt.masterGain)) : Nt.noAudio || (tt._node = Nt._obtainHtml5Audio(), tt._errorFn = tt._errorListener.bind(tt), tt._node.addEventListener("error", tt._errorFn, !1), tt._loadFn = tt._loadListener.bind(tt), tt._node.addEventListener(Nt._canPlayEvent, tt._loadFn, !1), tt._endFn = tt._endListener.bind(tt), tt._node.addEventListener("ended", tt._endFn, !1), tt._node.src = rt._src, tt._node.preload = !0 === rt._preload ? "auto" : rt._preload, tt._node.volume = Bt * Nt.volume(), tt._node.load()), tt
        },
        reset: function() {
          var tt = this,
            rt = tt._parent;
          return tt._muted = rt._muted, tt._loop = rt._loop, tt._volume = rt._volume, tt._rate = rt._rate, tt._seek = 0, tt._rateSeek = 0, tt._paused = !0, tt._ended = !0, tt._sprite = "__default", tt._id = ++Nt._counter, tt
        },
        _errorListener: function() {
          var tt = this;
          tt._parent._emit("loaderror", tt._id, tt._node.error ? tt._node.error.code : 0), tt._node.removeEventListener("error", tt._errorFn, !1)
        },
        _loadListener: function() {
          var tt = this,
            rt = tt._parent;
          rt._duration = Math.ceil(10 * tt._node.duration) / 10, 0 === Object.keys(rt._sprite).length && (rt._sprite = {
            __default: [0, 1e3 * rt._duration]
          }), "loaded" !== rt._state && (rt._state = "loaded", rt._emit("load"), rt._loadQueue()), tt._node.removeEventListener(Nt._canPlayEvent, tt._loadFn, !1)
        },
        _endListener: function() {
          var tt = this,
            rt = tt._parent;
          rt._duration === 1 / 0 && (rt._duration = Math.ceil(10 * tt._node.duration) / 10, rt._sprite.__default[1] === 1 / 0 && (rt._sprite.__default[1] = 1e3 * rt._duration), rt._ended(tt)), tt._node.removeEventListener("ended", tt._endFn, !1)
        }
      };
      var Yt = {},
        Dt = function(tt) {
          var rt = tt._src;
          if (Yt[rt]) return tt._duration = Yt[rt].duration, void nt(tt);
          if (/^data:[^;]+;base64,/.test(rt)) {
            for (var Bt = atob(rt.split(",")[1]), kt = new Uint8Array(Bt.length), St = 0; St < Bt.length; ++St) kt[St] = Bt.charCodeAt(St);
            xt(kt.buffer, tt)
          } else {
            var Nt = new XMLHttpRequest;
            Nt.open(tt._xhr.method, rt, !0), Nt.withCredentials = tt._xhr.withCredentials, Nt.responseType = "arraybuffer", tt._xhr.headers && Object.keys(tt._xhr.headers).forEach((function(rt) {
              Nt.setRequestHeader(rt, tt._xhr.headers[rt])
            })), Nt.onload = function() {
              var rt = (Nt.status + "")[0];
              "0" === rt || "2" === rt || "3" === rt ? xt(Nt.response, tt) : tt._emit("loaderror", null, "Failed loading audio file with status: " + Nt.status + ".")
            }, Nt.onerror = function() {
              tt._webAudio && (tt._html5 = !0, tt._webAudio = !1, tt._sounds = [], delete Yt[rt], tt.load())
            }, dt(Nt)
          }
        },
        dt = function(tt) {
          try {
            tt.send()
          } catch (rt) {
            tt.onerror()
          }
        },
        xt = function(tt, rt) {
          var Bt = function() {
              rt._emit("loaderror", null, "Decoding audio data failed.")
            },
            kt = function(tt) {
              tt && rt._sounds.length > 0 ? (Yt[rt._src] = tt, nt(rt, tt)) : Bt()
            };
          "undefined" !== typeof Promise && 1 === Nt.ctx.decodeAudioData.length ? Nt.ctx.decodeAudioData(tt).then(kt).catch(Bt) : Nt.ctx.decodeAudioData(tt, kt, Bt)
        },
        nt = function(tt, rt) {
          rt && !tt._duration && (tt._duration = rt.duration), 0 === Object.keys(tt._sprite).length && (tt._sprite = {
            __default: [0, 1e3 * tt._duration]
          }), "loaded" !== tt._state && (tt._state = "loaded", tt._emit("load"), tt._loadQueue())
        },
        Ut = function() {
          if (Nt.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Nt.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Nt.ctx = new webkitAudioContext : Nt.usingWebAudio = !1
            } catch (St) {
              Nt.usingWebAudio = !1
            }
            Nt.ctx || (Nt.usingWebAudio = !1);
            var tt = /iP(hone|od|ad)/.test(Nt._navigator && Nt._navigator.platform),
              rt = Nt._navigator && Nt._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Bt = rt ? parseInt(rt[1], 10) : null;
            if (tt && Bt && Bt < 9) {
              var kt = /safari/.test(Nt._navigator && Nt._navigator.userAgent.toLowerCase());
              Nt._navigator && !kt && (Nt.usingWebAudio = !1)
            }
            Nt.usingWebAudio && (Nt.masterGain = "undefined" === typeof Nt.ctx.createGain ? Nt.ctx.createGainNode() : Nt.ctx.createGain(), Nt.masterGain.gain.setValueAtTime(Nt._muted ? 0 : Nt._volume, Nt.ctx.currentTime), Nt.masterGain.connect(Nt.ctx.destination)), Nt._setup()
          }
        };
      void 0 === (kt = function() {
        return {
          Howler: Nt,
          Howl: gt
        }
      }.apply(rt, [])) || (tt.exports = kt), rt.Howler = Nt, rt.Howl = gt, "undefined" !== typeof Bt.g ? (Bt.g.HowlerGlobal = St, Bt.g.Howler = Nt, Bt.g.Howl = gt, Bt.g.Sound = Lt) : "undefined" !== typeof window && (window.HowlerGlobal = St, window.Howler = Nt, window.Howl = gt, window.Sound = Lt)
    }(),
    function() {
      var tt;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(tt) {
        var rt = this;
        if (!rt.ctx || !rt.ctx.listener) return rt;
        for (var Bt = rt._howls.length - 1; Bt >= 0; Bt--) rt._howls[Bt].stereo(tt);
        return rt
      }, HowlerGlobal.prototype.pos = function(tt, rt, Bt) {
        var kt = this;
        return kt.ctx && kt.ctx.listener ? (rt = "number" !== typeof rt ? kt._pos[1] : rt, Bt = "number" !== typeof Bt ? kt._pos[2] : Bt, "number" !== typeof tt ? kt._pos : (kt._pos = [tt, rt, Bt], "undefined" !== typeof kt.ctx.listener.positionX ? (kt.ctx.listener.positionX.setTargetAtTime(kt._pos[0], Howler.ctx.currentTime, .1), kt.ctx.listener.positionY.setTargetAtTime(kt._pos[1], Howler.ctx.currentTime, .1), kt.ctx.listener.positionZ.setTargetAtTime(kt._pos[2], Howler.ctx.currentTime, .1)) : kt.ctx.listener.setPosition(kt._pos[0], kt._pos[1], kt._pos[2]), kt)) : kt
      }, HowlerGlobal.prototype.orientation = function(tt, rt, Bt, kt, St, Nt) {
        var gt = this;
        if (!gt.ctx || !gt.ctx.listener) return gt;
        var Lt = gt._orientation;
        return rt = "number" !== typeof rt ? Lt[1] : rt, Bt = "number" !== typeof Bt ? Lt[2] : Bt, kt = "number" !== typeof kt ? Lt[3] : kt, St = "number" !== typeof St ? Lt[4] : St, Nt = "number" !== typeof Nt ? Lt[5] : Nt, "number" !== typeof tt ? Lt : (gt._orientation = [tt, rt, Bt, kt, St, Nt], "undefined" !== typeof gt.ctx.listener.forwardX ? (gt.ctx.listener.forwardX.setTargetAtTime(tt, Howler.ctx.currentTime, .1), gt.ctx.listener.forwardY.setTargetAtTime(rt, Howler.ctx.currentTime, .1), gt.ctx.listener.forwardZ.setTargetAtTime(Bt, Howler.ctx.currentTime, .1), gt.ctx.listener.upX.setTargetAtTime(kt, Howler.ctx.currentTime, .1), gt.ctx.listener.upY.setTargetAtTime(St, Howler.ctx.currentTime, .1), gt.ctx.listener.upZ.setTargetAtTime(Nt, Howler.ctx.currentTime, .1)) : gt.ctx.listener.setOrientation(tt, rt, Bt, kt, St, Nt), gt)
      }, Howl.prototype.init = (tt = Howl.prototype.init, function(rt) {
        var Bt = this;
        return Bt._orientation = rt.orientation || [1, 0, 0], Bt._stereo = rt.stereo || null, Bt._pos = rt.pos || null, Bt._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof rt.coneInnerAngle ? rt.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof rt.coneOuterAngle ? rt.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof rt.coneOuterGain ? rt.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof rt.distanceModel ? rt.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof rt.maxDistance ? rt.maxDistance : 1e4,
          panningModel: "undefined" !== typeof rt.panningModel ? rt.panningModel : "HRTF",
          refDistance: "undefined" !== typeof rt.refDistance ? rt.refDistance : 1,
          rolloffFactor: "undefined" !== typeof rt.rolloffFactor ? rt.rolloffFactor : 1
        }, Bt._onstereo = rt.onstereo ? [{
          fn: rt.onstereo
        }] : [], Bt._onpos = rt.onpos ? [{
          fn: rt.onpos
        }] : [], Bt._onorientation = rt.onorientation ? [{
          fn: rt.onorientation
        }] : [], tt.call(this, rt)
      }), Howl.prototype.stereo = function(tt, Bt) {
        var kt = this;
        if (!kt._webAudio) return kt;
        if ("loaded" !== kt._state) return kt._queue.push({
          event: "stereo",
          action: function() {
            kt.stereo(tt, Bt)
          }
        }), kt;
        var St = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Bt) {
          if ("number" !== typeof tt) return kt._stereo;
          kt._stereo = tt, kt._pos = [tt, 0, 0]
        }
        for (var Nt = kt._getSoundIds(Bt), gt = 0; gt < Nt.length; gt++) {
          var Lt = kt._soundById(Nt[gt]);
          if (Lt) {
            if ("number" !== typeof tt) return Lt._stereo;
            Lt._stereo = tt, Lt._pos = [tt, 0, 0], Lt._node && (Lt._pannerAttr.panningModel = "equalpower", Lt._panner && Lt._panner.pan || rt(Lt, St), "spatial" === St ? "undefined" !== typeof Lt._panner.positionX ? (Lt._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Lt._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), Lt._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : Lt._panner.setPosition(tt, 0, 0) : Lt._panner.pan.setValueAtTime(tt, Howler.ctx.currentTime)), kt._emit("stereo", Lt._id)
          }
        }
        return kt
      }, Howl.prototype.pos = function(tt, Bt, kt, St) {
        var Nt = this;
        if (!Nt._webAudio) return Nt;
        if ("loaded" !== Nt._state) return Nt._queue.push({
          event: "pos",
          action: function() {
            Nt.pos(tt, Bt, kt, St)
          }
        }), Nt;
        if (Bt = "number" !== typeof Bt ? 0 : Bt, kt = "number" !== typeof kt ? -.5 : kt, "undefined" === typeof St) {
          if ("number" !== typeof tt) return Nt._pos;
          Nt._pos = [tt, Bt, kt]
        }
        for (var gt = Nt._getSoundIds(St), Lt = 0; Lt < gt.length; Lt++) {
          var Yt = Nt._soundById(gt[Lt]);
          if (Yt) {
            if ("number" !== typeof tt) return Yt._pos;
            Yt._pos = [tt, Bt, kt], Yt._node && (Yt._panner && !Yt._panner.pan || rt(Yt, "spatial"), "undefined" !== typeof Yt._panner.positionX ? (Yt._panner.positionX.setValueAtTime(tt, Howler.ctx.currentTime), Yt._panner.positionY.setValueAtTime(Bt, Howler.ctx.currentTime), Yt._panner.positionZ.setValueAtTime(kt, Howler.ctx.currentTime)) : Yt._panner.setPosition(tt, Bt, kt)), Nt._emit("pos", Yt._id)
          }
        }
        return Nt
      }, Howl.prototype.orientation = function(tt, Bt, kt, St) {
        var Nt = this;
        if (!Nt._webAudio) return Nt;
        if ("loaded" !== Nt._state) return Nt._queue.push({
          event: "orientation",
          action: function() {
            Nt.orientation(tt, Bt, kt, St)
          }
        }), Nt;
        if (Bt = "number" !== typeof Bt ? Nt._orientation[1] : Bt, kt = "number" !== typeof kt ? Nt._orientation[2] : kt, "undefined" === typeof St) {
          if ("number" !== typeof tt) return Nt._orientation;
          Nt._orientation = [tt, Bt, kt]
        }
        for (var gt = Nt._getSoundIds(St), Lt = 0; Lt < gt.length; Lt++) {
          var Yt = Nt._soundById(gt[Lt]);
          if (Yt) {
            if ("number" !== typeof tt) return Yt._orientation;
            Yt._orientation = [tt, Bt, kt], Yt._node && (Yt._panner || (Yt._pos || (Yt._pos = Nt._pos || [0, 0, -.5]), rt(Yt, "spatial")), "undefined" !== typeof Yt._panner.orientationX ? (Yt._panner.orientationX.setValueAtTime(tt, Howler.ctx.currentTime), Yt._panner.orientationY.setValueAtTime(Bt, Howler.ctx.currentTime), Yt._panner.orientationZ.setValueAtTime(kt, Howler.ctx.currentTime)) : Yt._panner.setOrientation(tt, Bt, kt)), Nt._emit("orientation", Yt._id)
          }
        }
        return Nt
      }, Howl.prototype.pannerAttr = function() {
        var tt, Bt, kt, St = this,
          Nt = arguments;
        if (!St._webAudio) return St;
        if (0 === Nt.length) return St._pannerAttr;
        if (1 === Nt.length) {
          if ("object" !== typeof Nt[0]) return (kt = St._soundById(parseInt(Nt[0], 10))) ? kt._pannerAttr : St._pannerAttr;
          tt = Nt[0], "undefined" === typeof Bt && (tt.pannerAttr || (tt.pannerAttr = {
            coneInnerAngle: tt.coneInnerAngle,
            coneOuterAngle: tt.coneOuterAngle,
            coneOuterGain: tt.coneOuterGain,
            distanceModel: tt.distanceModel,
            maxDistance: tt.maxDistance,
            refDistance: tt.refDistance,
            rolloffFactor: tt.rolloffFactor,
            panningModel: tt.panningModel
          }), St._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof tt.pannerAttr.coneInnerAngle ? tt.pannerAttr.coneInnerAngle : St._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof tt.pannerAttr.coneOuterAngle ? tt.pannerAttr.coneOuterAngle : St._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof tt.pannerAttr.coneOuterGain ? tt.pannerAttr.coneOuterGain : St._coneOuterGain,
            distanceModel: "undefined" !== typeof tt.pannerAttr.distanceModel ? tt.pannerAttr.distanceModel : St._distanceModel,
            maxDistance: "undefined" !== typeof tt.pannerAttr.maxDistance ? tt.pannerAttr.maxDistance : St._maxDistance,
            refDistance: "undefined" !== typeof tt.pannerAttr.refDistance ? tt.pannerAttr.refDistance : St._refDistance,
            rolloffFactor: "undefined" !== typeof tt.pannerAttr.rolloffFactor ? tt.pannerAttr.rolloffFactor : St._rolloffFactor,
            panningModel: "undefined" !== typeof tt.pannerAttr.panningModel ? tt.pannerAttr.panningModel : St._panningModel
          })
        } else 2 === Nt.length && (tt = Nt[0], Bt = parseInt(Nt[1], 10));
        for (var gt = St._getSoundIds(Bt), Lt = 0; Lt < gt.length; Lt++)
          if (kt = St._soundById(gt[Lt])) {
            var Yt = kt._pannerAttr;
            Yt = {
              coneInnerAngle: "undefined" !== typeof tt.coneInnerAngle ? tt.coneInnerAngle : Yt.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof tt.coneOuterAngle ? tt.coneOuterAngle : Yt.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof tt.coneOuterGain ? tt.coneOuterGain : Yt.coneOuterGain,
              distanceModel: "undefined" !== typeof tt.distanceModel ? tt.distanceModel : Yt.distanceModel,
              maxDistance: "undefined" !== typeof tt.maxDistance ? tt.maxDistance : Yt.maxDistance,
              refDistance: "undefined" !== typeof tt.refDistance ? tt.refDistance : Yt.refDistance,
              rolloffFactor: "undefined" !== typeof tt.rolloffFactor ? tt.rolloffFactor : Yt.rolloffFactor,
              panningModel: "undefined" !== typeof tt.panningModel ? tt.panningModel : Yt.panningModel
            };
            var Dt = kt._panner;
            Dt ? (Dt.coneInnerAngle = Yt.coneInnerAngle, Dt.coneOuterAngle = Yt.coneOuterAngle, Dt.coneOuterGain = Yt.coneOuterGain, Dt.distanceModel = Yt.distanceModel, Dt.maxDistance = Yt.maxDistance, Dt.refDistance = Yt.refDistance, Dt.rolloffFactor = Yt.rolloffFactor, Dt.panningModel = Yt.panningModel) : (kt._pos || (kt._pos = St._pos || [0, 0, -.5]), rt(kt, "spatial"))
          } return St
      }, Sound.prototype.init = function(tt) {
        return function() {
          var rt = this,
            Bt = rt._parent;
          rt._orientation = Bt._orientation, rt._stereo = Bt._stereo, rt._pos = Bt._pos, rt._pannerAttr = Bt._pannerAttr, tt.call(this), rt._stereo ? Bt.stereo(rt._stereo) : rt._pos && Bt.pos(rt._pos[0], rt._pos[1], rt._pos[2], rt._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(tt) {
        return function() {
          var rt = this,
            Bt = rt._parent;
          return rt._orientation = Bt._orientation, rt._stereo = Bt._stereo, rt._pos = Bt._pos, rt._pannerAttr = Bt._pannerAttr, rt._stereo ? Bt.stereo(rt._stereo) : rt._pos ? Bt.pos(rt._pos[0], rt._pos[1], rt._pos[2], rt._id) : rt._panner && (rt._panner.disconnect(0), rt._panner = void 0, Bt._refreshBuffer(rt)), tt.call(this)
        }
      }(Sound.prototype.reset);
      var rt = function(tt, rt) {
        "spatial" === (rt = rt || "spatial") ? (tt._panner = Howler.ctx.createPanner(), tt._panner.coneInnerAngle = tt._pannerAttr.coneInnerAngle, tt._panner.coneOuterAngle = tt._pannerAttr.coneOuterAngle, tt._panner.coneOuterGain = tt._pannerAttr.coneOuterGain, tt._panner.distanceModel = tt._pannerAttr.distanceModel, tt._panner.maxDistance = tt._pannerAttr.maxDistance, tt._panner.refDistance = tt._pannerAttr.refDistance, tt._panner.rolloffFactor = tt._pannerAttr.rolloffFactor, tt._panner.panningModel = tt._pannerAttr.panningModel, "undefined" !== typeof tt._panner.positionX ? (tt._panner.positionX.setValueAtTime(tt._pos[0], Howler.ctx.currentTime), tt._panner.positionY.setValueAtTime(tt._pos[1], Howler.ctx.currentTime), tt._panner.positionZ.setValueAtTime(tt._pos[2], Howler.ctx.currentTime)) : tt._panner.setPosition(tt._pos[0], tt._pos[1], tt._pos[2]), "undefined" !== typeof tt._panner.orientationX ? (tt._panner.orientationX.setValueAtTime(tt._orientation[0], Howler.ctx.currentTime), tt._panner.orientationY.setValueAtTime(tt._orientation[1], Howler.ctx.currentTime), tt._panner.orientationZ.setValueAtTime(tt._orientation[2], Howler.ctx.currentTime)) : tt._panner.setOrientation(tt._orientation[0], tt._orientation[1], tt._orientation[2])) : (tt._panner = Howler.ctx.createStereoPanner(), tt._panner.pan.setValueAtTime(tt._stereo, Howler.ctx.currentTime)), tt._panner.connect(tt._node), tt._paused || tt._parent.pause(tt._id, !0).play(tt._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);