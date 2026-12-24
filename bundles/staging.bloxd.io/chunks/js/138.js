/*! For license information please see 4rici8.138.6f366808.chunk.js.LICENSE.txt */
export const id = 138;
export const ids = [138];
export const modules = {
  8198: (ii, ui, Ui) => {
    var ei;
    ! function() {
      var Ri = function() {
        this.init()
      };
      Ri.prototype = {
        init: function() {
          var ii = this || Wi;
          return ii._counter = 1e3, ii._html5AudioPool = [], ii.html5PoolSize = 10, ii._codecs = {}, ii._howls = [], ii._muted = !1, ii._volume = 1, ii._canPlayEvent = "canplaythrough", ii._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, ii.masterGain = null, ii.noAudio = !1, ii.usingWebAudio = !0, ii.autoSuspend = !0, ii.ctx = null, ii.autoUnlock = !0, ii._setup(), ii
        },
        volume: function(ii) {
          var ui = this || Wi;
          if (ii = parseFloat(ii), ui.ctx || Di(), "undefined" !== typeof ii && ii >= 0 && ii <= 1) {
            if (ui._volume = ii, ui._muted) return ui;
            ui.usingWebAudio && ui.masterGain.gain.setValueAtTime(ii, Wi.ctx.currentTime);
            for (var Ui = 0; Ui < ui._howls.length; Ui++)
              if (!ui._howls[Ui]._webAudio)
                for (var ei = ui._howls[Ui]._getSoundIds(), Ri = 0; Ri < ei.length; Ri++) {
                  var mi = ui._howls[Ui]._soundById(ei[Ri]);
                  mi && mi._node && (mi._node.volume = mi._volume * ii)
                }
            return ui
          }
          return ui._volume
        },
        mute: function(ii) {
          var ui = this || Wi;
          ui.ctx || Di(), ui._muted = ii, ui.usingWebAudio && ui.masterGain.gain.setValueAtTime(ii ? 0 : ui._volume, Wi.ctx.currentTime);
          for (var Ui = 0; Ui < ui._howls.length; Ui++)
            if (!ui._howls[Ui]._webAudio)
              for (var ei = ui._howls[Ui]._getSoundIds(), Ri = 0; Ri < ei.length; Ri++) {
                var mi = ui._howls[Ui]._soundById(ei[Ri]);
                mi && mi._node && (mi._node.muted = !!ii || mi._muted)
              }
          return ui
        },
        stop: function() {
          for (var ii = this || Wi, ui = 0; ui < ii._howls.length; ui++) ii._howls[ui].stop();
          return ii
        },
        unload: function() {
          for (var ii = this || Wi, ui = ii._howls.length - 1; ui >= 0; ui--) ii._howls[ui].unload();
          return ii.usingWebAudio && ii.ctx && "undefined" !== typeof ii.ctx.close && (ii.ctx.close(), ii.ctx = null, Di()), ii
        },
        codecs: function(ii) {
          return (this || Wi)._codecs[ii.replace(/^x-/, "")]
        },
        _setup: function() {
          var ii = this || Wi;
          if (ii.state = ii.ctx && ii.ctx.state || "suspended", ii._autoSuspend(), !ii.usingWebAudio)
            if ("undefined" !== typeof Audio) try {
              "undefined" === typeof(new Audio).oncanplaythrough && (ii._canPlayEvent = "canplay")
            } catch (ui) {
              ii.noAudio = !0
            } else ii.noAudio = !0;
          try {
            (new Audio).muted && (ii.noAudio = !0)
          } catch (ui) {}
          return ii.noAudio || ii._setupCodecs(), ii
        },
        _setupCodecs: function() {
          var ii = this || Wi,
            ui = null;
          try {
            ui = "undefined" !== typeof Audio ? new Audio : null
          } catch (vi) {
            return ii
          }
          if (!ui || "function" !== typeof ui.canPlayType) return ii;
          var Ui = ui.canPlayType("audio/mpeg;").replace(/^no$/, ""),
            ei = ii._navigator ? ii._navigator.userAgent : "",
            Ri = ei.match(/OPR\/([0-6].)/g),
            mi = Ri && parseInt(Ri[0].split("/")[1], 10) < 33,
            li = -1 !== ei.indexOf("Safari") && -1 === ei.indexOf("Chrome"),
            Gi = ei.match(/Version\/(.*?) /),
            Ii = li && Gi && parseInt(Gi[1], 10) < 15;
          return ii._codecs = {
            mp3: !(mi || !Ui && !ui.canPlayType("audio/mp3;").replace(/^no$/, "")),
            mpeg: !!Ui,
            opus: !!ui.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!ui.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!ui.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(ui.canPlayType('audio/wav; codecs="1"') || ui.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!ui.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!ui.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(ui.canPlayType("audio/x-m4a;") || ui.canPlayType("audio/m4a;") || ui.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(ui.canPlayType("audio/x-m4b;") || ui.canPlayType("audio/m4b;") || ui.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(ui.canPlayType("audio/x-mp4;") || ui.canPlayType("audio/mp4;") || ui.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !(Ii || !ui.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !(Ii || !ui.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!ui.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(ui.canPlayType("audio/x-flac;") || ui.canPlayType("audio/flac;")).replace(/^no$/, "")
          }, ii
        },
        _unlockAudio: function() {
          var ii = this || Wi;
          if (!ii._audioUnlocked && ii.ctx) {
            ii._audioUnlocked = !1, ii.autoUnlock = !1, ii._mobileUnloaded || 44100 === ii.ctx.sampleRate || (ii._mobileUnloaded = !0, ii.unload()), ii._scratchBuffer = ii.ctx.createBuffer(1, 1, 22050);
            var ui = function(Ui) {
              for (; ii._html5AudioPool.length < ii.html5PoolSize;) try {
                var ei = new Audio;
                ei._unlocked = !0, ii._releaseHtml5Audio(ei)
              } catch (Ui) {
                ii.noAudio = !0;
                break
              }
              for (var Ri = 0; Ri < ii._howls.length; Ri++)
                if (!ii._howls[Ri]._webAudio)
                  for (var Wi = ii._howls[Ri]._getSoundIds(), mi = 0; mi < Wi.length; mi++) {
                    var li = ii._howls[Ri]._soundById(Wi[mi]);
                    li && li._node && !li._node._unlocked && (li._node._unlocked = !0, li._node.load())
                  }
              ii._autoResume();
              var Gi = ii.ctx.createBufferSource();
              Gi.buffer = ii._scratchBuffer, Gi.connect(ii.ctx.destination), "undefined" === typeof Gi.start ? Gi.noteOn(0) : Gi.start(0), "function" === typeof ii.ctx.resume && ii.ctx.resume(), Gi.onended = function() {
                Gi.disconnect(0), ii._audioUnlocked = !0, document.removeEventListener("touchstart", ui, !0), document.removeEventListener("touchend", ui, !0), document.removeEventListener("click", ui, !0), document.removeEventListener("keydown", ui, !0);
                for (var Ui = 0; Ui < ii._howls.length; Ui++) ii._howls[Ui]._emit("unlock")
              }
            };
            return document.addEventListener("touchstart", ui, !0), document.addEventListener("touchend", ui, !0), document.addEventListener("click", ui, !0), document.addEventListener("keydown", ui, !0), ii
          }
        },
        _obtainHtml5Audio: function() {
          var ii = this || Wi;
          if (ii._html5AudioPool.length) return ii._html5AudioPool.pop();
          var ui = (new Audio).play();
          return ui && "undefined" !== typeof Promise && (ui instanceof Promise || "function" === typeof ui.then) && ui.catch((function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
          })), new Audio
        },
        _releaseHtml5Audio: function(ii) {
          var ui = this || Wi;
          return ii._unlocked && ui._html5AudioPool.push(ii), ui
        },
        _autoSuspend: function() {
          var ii = this;
          if (ii.autoSuspend && ii.ctx && "undefined" !== typeof ii.ctx.suspend && Wi.usingWebAudio) {
            for (var ui = 0; ui < ii._howls.length; ui++)
              if (ii._howls[ui]._webAudio)
                for (var Ui = 0; Ui < ii._howls[ui]._sounds.length; Ui++)
                  if (!ii._howls[ui]._sounds[Ui]._paused) return ii;
            return ii._suspendTimer && clearTimeout(ii._suspendTimer), ii._suspendTimer = setTimeout((function() {
              if (ii.autoSuspend) {
                ii._suspendTimer = null, ii.state = "suspending";
                var ui = function() {
                  ii.state = "suspended", ii._resumeAfterSuspend && (delete ii._resumeAfterSuspend, ii._autoResume())
                };
                ii.ctx.suspend().then(ui, ui)
              }
            }), 3e4), ii
          }
        },
        _autoResume: function() {
          var ii = this;
          if (ii.ctx && "undefined" !== typeof ii.ctx.resume && Wi.usingWebAudio) return "running" === ii.state && "interrupted" !== ii.ctx.state && ii._suspendTimer ? (clearTimeout(ii._suspendTimer), ii._suspendTimer = null) : "suspended" === ii.state || "running" === ii.state && "interrupted" === ii.ctx.state ? (ii.ctx.resume().then((function() {
            ii.state = "running";
            for (var ui = 0; ui < ii._howls.length; ui++) ii._howls[ui]._emit("resume")
          })), ii._suspendTimer && (clearTimeout(ii._suspendTimer), ii._suspendTimer = null)) : "suspending" === ii.state && (ii._resumeAfterSuspend = !0), ii
        }
      };
      var Wi = new Ri,
        mi = function(ii) {
          ii.src && 0 !== ii.src.length ? this.init(ii) : console.error("An array of source files must be passed with any new Howl.")
        };
      mi.prototype = {
        init: function(ii) {
          var ui = this;
          return Wi.ctx || Di(), ui._autoplay = ii.autoplay || !1, ui._format = "string" !== typeof ii.format ? ii.format : [ii.format], ui._html5 = ii.html5 || !1, ui._muted = ii.mute || !1, ui._loop = ii.loop || !1, ui._pool = ii.pool || 5, ui._preload = "boolean" !== typeof ii.preload && "metadata" !== ii.preload || ii.preload, ui._rate = ii.rate || 1, ui._sprite = ii.sprite || {}, ui._src = "string" !== typeof ii.src ? ii.src : [ii.src], ui._volume = void 0 !== ii.volume ? ii.volume : 1, ui._xhr = {
            method: ii.xhr && ii.xhr.method ? ii.xhr.method : "GET",
            headers: ii.xhr && ii.xhr.headers ? ii.xhr.headers : null,
            withCredentials: !(!ii.xhr || !ii.xhr.withCredentials) && ii.xhr.withCredentials
          }, ui._duration = 0, ui._state = "unloaded", ui._sounds = [], ui._endTimers = {}, ui._queue = [], ui._playLock = !1, ui._onend = ii.onend ? [{
            fn: ii.onend
          }] : [], ui._onfade = ii.onfade ? [{
            fn: ii.onfade
          }] : [], ui._onload = ii.onload ? [{
            fn: ii.onload
          }] : [], ui._onloaderror = ii.onloaderror ? [{
            fn: ii.onloaderror
          }] : [], ui._onplayerror = ii.onplayerror ? [{
            fn: ii.onplayerror
          }] : [], ui._onpause = ii.onpause ? [{
            fn: ii.onpause
          }] : [], ui._onplay = ii.onplay ? [{
            fn: ii.onplay
          }] : [], ui._onstop = ii.onstop ? [{
            fn: ii.onstop
          }] : [], ui._onmute = ii.onmute ? [{
            fn: ii.onmute
          }] : [], ui._onvolume = ii.onvolume ? [{
            fn: ii.onvolume
          }] : [], ui._onrate = ii.onrate ? [{
            fn: ii.onrate
          }] : [], ui._onseek = ii.onseek ? [{
            fn: ii.onseek
          }] : [], ui._onunlock = ii.onunlock ? [{
            fn: ii.onunlock
          }] : [], ui._onresume = [], ui._webAudio = Wi.usingWebAudio && !ui._html5, "undefined" !== typeof Wi.ctx && Wi.ctx && Wi.autoUnlock && Wi._unlockAudio(), Wi._howls.push(ui), ui._autoplay && ui._queue.push({
            event: "play",
            action: function() {
              ui.play()
            }
          }), ui._preload && "none" !== ui._preload && ui.load(), ui
        },
        load: function() {
          var ii = this,
            ui = null;
          if (Wi.noAudio) ii._emit("loaderror", null, "No audio support.");
          else {
            "string" === typeof ii._src && (ii._src = [ii._src]);
            for (var Ui = 0; Ui < ii._src.length; Ui++) {
              var ei, Ri;
              if (ii._format && ii._format[Ui]) ei = ii._format[Ui];
              else {
                if ("string" !== typeof(Ri = ii._src[Ui])) {
                  ii._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                  continue
                }(ei = /^data:audio\/([^;,]+);/i.exec(Ri)) || (ei = /\.([^.]+)$/.exec(Ri.split("?", 1)[0])), ei && (ei = ei[1].toLowerCase())
              }
              if (ei || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), ei && Wi.codecs(ei)) {
                ui = ii._src[Ui];
                break
              }
            }
            if (ui) return ii._src = ui, ii._state = "loading", "https:" === window.location.protocol && "http:" === ui.slice(0, 5) && (ii._html5 = !0, ii._webAudio = !1), new li(ii), ii._webAudio && Ii(ii), ii;
            ii._emit("loaderror", null, "No codec support for selected audio sources.")
          }
        },
        play: function(ii, ui) {
          var Ui = this,
            ei = null;
          if ("number" === typeof ii) ei = ii, ii = null;
          else {
            if ("string" === typeof ii && "loaded" === Ui._state && !Ui._sprite[ii]) return null;
            if ("undefined" === typeof ii && (ii = "__default", !Ui._playLock)) {
              for (var Ri = 0, mi = 0; mi < Ui._sounds.length; mi++) Ui._sounds[mi]._paused && !Ui._sounds[mi]._ended && (Ri++, ei = Ui._sounds[mi]._id);
              1 === Ri ? ii = null : ei = null
            }
          }
          var li = ei ? Ui._soundById(ei) : Ui._inactiveSound();
          if (!li) return null;
          if (ei && !ii && (ii = li._sprite || "__default"), "loaded" !== Ui._state) {
            li._sprite = ii, li._ended = !1;
            var Gi = li._id;
            return Ui._queue.push({
              event: "play",
              action: function() {
                Ui.play(Gi)
              }
            }), Gi
          }
          if (ei && !li._paused) return ui || Ui._loadQueue("play"), li._id;
          Ui._webAudio && Wi._autoResume();
          var Ii = Math.max(0, li._seek > 0 ? li._seek : Ui._sprite[ii][0] / 1e3),
            vi = Math.max(0, (Ui._sprite[ii][0] + Ui._sprite[ii][1]) / 1e3 - Ii),
            Si = 1e3 * vi / Math.abs(li._rate),
            Pi = Ui._sprite[ii][0] / 1e3,
            Di = (Ui._sprite[ii][0] + Ui._sprite[ii][1]) / 1e3;
          li._sprite = ii, li._ended = !1;
          var Zi = function() {
            li._paused = !1, li._seek = Ii, li._start = Pi, li._stop = Di, li._loop = !(!li._loop && !Ui._sprite[ii][2])
          };
          if (!(Ii >= Di)) {
            var Xi = li._node;
            if (Ui._webAudio) {
              var Qi = function() {
                Ui._playLock = !1, Zi(), Ui._refreshBuffer(li);
                var ii = li._muted || Ui._muted ? 0 : li._volume;
                Xi.gain.setValueAtTime(ii, Wi.ctx.currentTime), li._playStart = Wi.ctx.currentTime, "undefined" === typeof Xi.bufferSource.start ? li._loop ? Xi.bufferSource.noteGrainOn(0, Ii, 86400) : Xi.bufferSource.noteGrainOn(0, Ii, vi) : li._loop ? Xi.bufferSource.start(0, Ii, 86400) : Xi.bufferSource.start(0, Ii, vi), Si !== 1 / 0 && (Ui._endTimers[li._id] = setTimeout(Ui._ended.bind(Ui, li), Si)), ui || setTimeout((function() {
                  Ui._emit("play", li._id), Ui._loadQueue()
                }), 0)
              };
              "running" === Wi.state && "interrupted" !== Wi.ctx.state ? Qi() : (Ui._playLock = !0, Ui.once("resume", Qi), Ui._clearTimer(li._id))
            } else {
              var zi = function() {
                Xi.currentTime = Ii, Xi.muted = li._muted || Ui._muted || Wi._muted || Xi.muted, Xi.volume = li._volume * Wi.volume(), Xi.playbackRate = li._rate;
                try {
                  var ei = Xi.play();
                  if (ei && "undefined" !== typeof Promise && (ei instanceof Promise || "function" === typeof ei.then) ? (Ui._playLock = !0, Zi(), ei.then((function() {
                      Ui._playLock = !1, Xi._unlocked = !0, ui ? Ui._loadQueue() : Ui._emit("play", li._id)
                    })).catch((function() {
                      Ui._playLock = !1, Ui._emit("playerror", li._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), li._ended = !0, li._paused = !0
                    }))) : ui || (Ui._playLock = !1, Zi(), Ui._emit("play", li._id)), Xi.playbackRate = li._rate, Xi.paused) return void Ui._emit("playerror", li._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  "__default" !== ii || li._loop ? Ui._endTimers[li._id] = setTimeout(Ui._ended.bind(Ui, li), Si) : (Ui._endTimers[li._id] = function() {
                    Ui._ended(li), Xi.removeEventListener("ended", Ui._endTimers[li._id], !1)
                  }, Xi.addEventListener("ended", Ui._endTimers[li._id], !1))
                } catch (Ri) {
                  Ui._emit("playerror", li._id, Ri)
                }
              };
              "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Xi.src && (Xi.src = Ui._src, Xi.load());
              var Yi = window && window.ejecta || !Xi.readyState && Wi._navigator.isCocoonJS;
              if (Xi.readyState >= 3 || Yi) zi();
              else {
                Ui._playLock = !0, Ui._state = "loading";
                var di = function() {
                  Ui._state = "loaded", zi(), Xi.removeEventListener(Wi._canPlayEvent, di, !1)
                };
                Xi.addEventListener(Wi._canPlayEvent, di, !1), Ui._clearTimer(li._id)
              }
            }
            return li._id
          }
          Ui._ended(li)
        },
        pause: function(ii) {
          var ui = this;
          if ("loaded" !== ui._state || ui._playLock) return ui._queue.push({
            event: "pause",
            action: function() {
              ui.pause(ii)
            }
          }), ui;
          for (var Ui = ui._getSoundIds(ii), ei = 0; ei < Ui.length; ei++) {
            ui._clearTimer(Ui[ei]);
            var Ri = ui._soundById(Ui[ei]);
            if (Ri && !Ri._paused && (Ri._seek = ui.seek(Ui[ei]), Ri._rateSeek = 0, Ri._paused = !0, ui._stopFade(Ui[ei]), Ri._node))
              if (ui._webAudio) {
                if (!Ri._node.bufferSource) continue;
                "undefined" === typeof Ri._node.bufferSource.stop ? Ri._node.bufferSource.noteOff(0) : Ri._node.bufferSource.stop(0), ui._cleanBuffer(Ri._node)
              } else isNaN(Ri._node.duration) && Ri._node.duration !== 1 / 0 || Ri._node.pause();
            arguments[1] || ui._emit("pause", Ri ? Ri._id : null)
          }
          return ui
        },
        stop: function(ii, ui) {
          var Ui = this;
          if ("loaded" !== Ui._state || Ui._playLock) return Ui._queue.push({
            event: "stop",
            action: function() {
              Ui.stop(ii)
            }
          }), Ui;
          for (var ei = Ui._getSoundIds(ii), Ri = 0; Ri < ei.length; Ri++) {
            Ui._clearTimer(ei[Ri]);
            var Wi = Ui._soundById(ei[Ri]);
            Wi && (Wi._seek = Wi._start || 0, Wi._rateSeek = 0, Wi._paused = !0, Wi._ended = !0, Ui._stopFade(ei[Ri]), Wi._node && (Ui._webAudio ? Wi._node.bufferSource && ("undefined" === typeof Wi._node.bufferSource.stop ? Wi._node.bufferSource.noteOff(0) : Wi._node.bufferSource.stop(0), Ui._cleanBuffer(Wi._node)) : isNaN(Wi._node.duration) && Wi._node.duration !== 1 / 0 || (Wi._node.currentTime = Wi._start || 0, Wi._node.pause(), Wi._node.duration === 1 / 0 && Ui._clearSound(Wi._node))), ui || Ui._emit("stop", Wi._id))
          }
          return Ui
        },
        mute: function(ii, ui) {
          var Ui = this;
          if ("loaded" !== Ui._state || Ui._playLock) return Ui._queue.push({
            event: "mute",
            action: function() {
              Ui.mute(ii, ui)
            }
          }), Ui;
          if ("undefined" === typeof ui) {
            if ("boolean" !== typeof ii) return Ui._muted;
            Ui._muted = ii
          }
          for (var ei = Ui._getSoundIds(ui), Ri = 0; Ri < ei.length; Ri++) {
            var mi = Ui._soundById(ei[Ri]);
            mi && (mi._muted = ii, mi._interval && Ui._stopFade(mi._id), Ui._webAudio && mi._node ? mi._node.gain.setValueAtTime(ii ? 0 : mi._volume, Wi.ctx.currentTime) : mi._node && (mi._node.muted = !!Wi._muted || ii), Ui._emit("mute", mi._id))
          }
          return Ui
        },
        volume: function() {
          var ii, ui, Ui, ei = this,
            Ri = arguments;
          if (0 === Ri.length) return ei._volume;
          if (1 === Ri.length || 2 === Ri.length && "undefined" === typeof Ri[1] ? ei._getSoundIds().indexOf(Ri[0]) >= 0 ? ui = parseInt(Ri[0], 10) : ii = parseFloat(Ri[0]) : Ri.length >= 2 && (ii = parseFloat(Ri[0]), ui = parseInt(Ri[1], 10)), !("undefined" !== typeof ii && ii >= 0 && ii <= 1)) return (Ui = ui ? ei._soundById(ui) : ei._sounds[0]) ? Ui._volume : 0;
          if ("loaded" !== ei._state || ei._playLock) return ei._queue.push({
            event: "volume",
            action: function() {
              ei.volume.apply(ei, Ri)
            }
          }), ei;
          "undefined" === typeof ui && (ei._volume = ii), ui = ei._getSoundIds(ui);
          for (var mi = 0; mi < ui.length; mi++)(Ui = ei._soundById(ui[mi])) && (Ui._volume = ii, Ri[2] || ei._stopFade(ui[mi]), ei._webAudio && Ui._node && !Ui._muted ? Ui._node.gain.setValueAtTime(ii, Wi.ctx.currentTime) : Ui._node && !Ui._muted && (Ui._node.volume = ii * Wi.volume()), ei._emit("volume", Ui._id));
          return ei
        },
        fade: function(ii, ui, Ui, ei) {
          var Ri = this;
          if ("loaded" !== Ri._state || Ri._playLock) return Ri._queue.push({
            event: "fade",
            action: function() {
              Ri.fade(ii, ui, Ui, ei)
            }
          }), Ri;
          ii = Math.min(Math.max(0, parseFloat(ii)), 1), ui = Math.min(Math.max(0, parseFloat(ui)), 1), Ui = parseFloat(Ui), Ri.volume(ii, ei);
          for (var mi = Ri._getSoundIds(ei), li = 0; li < mi.length; li++) {
            var Gi = Ri._soundById(mi[li]);
            if (Gi) {
              if (ei || Ri._stopFade(mi[li]), Ri._webAudio && !Gi._muted) {
                var Ii = Wi.ctx.currentTime,
                  vi = Ii + Ui / 1e3;
                Gi._volume = ii, Gi._node.gain.setValueAtTime(ii, Ii), Gi._node.gain.linearRampToValueAtTime(ui, vi)
              }
              Ri._startFadeInterval(Gi, ii, ui, Ui, mi[li], "undefined" === typeof ei)
            }
          }
          return Ri
        },
        _startFadeInterval: function(ii, ui, Ui, ei, Ri, Wi) {
          var mi = this,
            li = ui,
            Gi = Ui - ui,
            Ii = Math.abs(Gi / .01),
            vi = Math.max(4, Ii > 0 ? ei / Ii : ei),
            Si = Date.now();
          ii._fadeTo = Ui, ii._interval = setInterval((function() {
            var Ri = (Date.now() - Si) / ei;
            Si = Date.now(), li += Gi * Ri, li = Math.round(100 * li) / 100, li = Gi < 0 ? Math.max(Ui, li) : Math.min(Ui, li), mi._webAudio ? ii._volume = li : mi.volume(li, ii._id, !0), Wi && (mi._volume = li), (Ui < ui && li <= Ui || Ui > ui && li >= Ui) && (clearInterval(ii._interval), ii._interval = null, ii._fadeTo = null, mi.volume(Ui, ii._id), mi._emit("fade", ii._id))
          }), vi)
        },
        _stopFade: function(ii) {
          var ui = this,
            Ui = ui._soundById(ii);
          return Ui && Ui._interval && (ui._webAudio && Ui._node.gain.cancelScheduledValues(Wi.ctx.currentTime), clearInterval(Ui._interval), Ui._interval = null, ui.volume(Ui._fadeTo, ii), Ui._fadeTo = null, ui._emit("fade", ii)), ui
        },
        loop: function() {
          var ii, ui, Ui, ei = this,
            Ri = arguments;
          if (0 === Ri.length) return ei._loop;
          if (1 === Ri.length) {
            if ("boolean" !== typeof Ri[0]) return !!(Ui = ei._soundById(parseInt(Ri[0], 10))) && Ui._loop;
            ii = Ri[0], ei._loop = ii
          } else 2 === Ri.length && (ii = Ri[0], ui = parseInt(Ri[1], 10));
          for (var Wi = ei._getSoundIds(ui), mi = 0; mi < Wi.length; mi++)(Ui = ei._soundById(Wi[mi])) && (Ui._loop = ii, ei._webAudio && Ui._node && Ui._node.bufferSource && (Ui._node.bufferSource.loop = ii, ii && (Ui._node.bufferSource.loopStart = Ui._start || 0, Ui._node.bufferSource.loopEnd = Ui._stop, ei.playing(Wi[mi]) && (ei.pause(Wi[mi], !0), ei.play(Wi[mi], !0)))));
          return ei
        },
        rate: function() {
          var ii, ui, Ui, ei = this,
            Ri = arguments;
          if (0 === Ri.length) ui = ei._sounds[0]._id;
          else if (1 === Ri.length) {
            ei._getSoundIds().indexOf(Ri[0]) >= 0 ? ui = parseInt(Ri[0], 10) : ii = parseFloat(Ri[0])
          } else 2 === Ri.length && (ii = parseFloat(Ri[0]), ui = parseInt(Ri[1], 10));
          if ("number" !== typeof ii) return (Ui = ei._soundById(ui)) ? Ui._rate : ei._rate;
          if ("loaded" !== ei._state || ei._playLock) return ei._queue.push({
            event: "rate",
            action: function() {
              ei.rate.apply(ei, Ri)
            }
          }), ei;
          "undefined" === typeof ui && (ei._rate = ii), ui = ei._getSoundIds(ui);
          for (var mi = 0; mi < ui.length; mi++)
            if (Ui = ei._soundById(ui[mi])) {
              ei.playing(ui[mi]) && (Ui._rateSeek = ei.seek(ui[mi]), Ui._playStart = ei._webAudio ? Wi.ctx.currentTime : Ui._playStart), Ui._rate = ii, ei._webAudio && Ui._node && Ui._node.bufferSource ? Ui._node.bufferSource.playbackRate.setValueAtTime(ii, Wi.ctx.currentTime) : Ui._node && (Ui._node.playbackRate = ii);
              var li = ei.seek(ui[mi]),
                Gi = 1e3 * ((ei._sprite[Ui._sprite][0] + ei._sprite[Ui._sprite][1]) / 1e3 - li) / Math.abs(Ui._rate);
              !ei._endTimers[ui[mi]] && Ui._paused || (ei._clearTimer(ui[mi]), ei._endTimers[ui[mi]] = setTimeout(ei._ended.bind(ei, Ui), Gi)), ei._emit("rate", Ui._id)
            } return ei
        },
        seek: function() {
          var ii, ui, Ui = this,
            ei = arguments;
          if (0 === ei.length) Ui._sounds.length && (ui = Ui._sounds[0]._id);
          else if (1 === ei.length) {
            Ui._getSoundIds().indexOf(ei[0]) >= 0 ? ui = parseInt(ei[0], 10) : Ui._sounds.length && (ui = Ui._sounds[0]._id, ii = parseFloat(ei[0]))
          } else 2 === ei.length && (ii = parseFloat(ei[0]), ui = parseInt(ei[1], 10));
          if ("undefined" === typeof ui) return 0;
          if ("number" === typeof ii && ("loaded" !== Ui._state || Ui._playLock)) return Ui._queue.push({
            event: "seek",
            action: function() {
              Ui.seek.apply(Ui, ei)
            }
          }), Ui;
          var Ri = Ui._soundById(ui);
          if (Ri) {
            if (!("number" === typeof ii && ii >= 0)) {
              if (Ui._webAudio) {
                var mi = Ui.playing(ui) ? Wi.ctx.currentTime - Ri._playStart : 0,
                  li = Ri._rateSeek ? Ri._rateSeek - Ri._seek : 0;
                return Ri._seek + (li + mi * Math.abs(Ri._rate))
              }
              return Ri._node.currentTime
            }
            var Gi = Ui.playing(ui);
            Gi && Ui.pause(ui, !0), Ri._seek = ii, Ri._ended = !1, Ui._clearTimer(ui), Ui._webAudio || !Ri._node || isNaN(Ri._node.duration) || (Ri._node.currentTime = ii);
            var Ii = function() {
              Gi && Ui.play(ui, !0), Ui._emit("seek", ui)
            };
            if (Gi && !Ui._webAudio) {
              var vi = function() {
                Ui._playLock ? setTimeout(vi, 0) : Ii()
              };
              setTimeout(vi, 0)
            } else Ii()
          }
          return Ui
        },
        playing: function(ii) {
          var ui = this;
          if ("number" === typeof ii) {
            var Ui = ui._soundById(ii);
            return !!Ui && !Ui._paused
          }
          for (var ei = 0; ei < ui._sounds.length; ei++)
            if (!ui._sounds[ei]._paused) return !0;
          return !1
        },
        duration: function(ii) {
          var ui = this,
            Ui = ui._duration,
            ei = ui._soundById(ii);
          return ei && (Ui = ui._sprite[ei._sprite][1] / 1e3), Ui
        },
        state: function() {
          return this._state
        },
        unload: function() {
          for (var ii = this, ui = ii._sounds, Ui = 0; Ui < ui.length; Ui++) ui[Ui]._paused || ii.stop(ui[Ui]._id), ii._webAudio || (ii._clearSound(ui[Ui]._node), ui[Ui]._node.removeEventListener("error", ui[Ui]._errorFn, !1), ui[Ui]._node.removeEventListener(Wi._canPlayEvent, ui[Ui]._loadFn, !1), ui[Ui]._node.removeEventListener("ended", ui[Ui]._endFn, !1), Wi._releaseHtml5Audio(ui[Ui]._node)), delete ui[Ui]._node, ii._clearTimer(ui[Ui]._id);
          var ei = Wi._howls.indexOf(ii);
          ei >= 0 && Wi._howls.splice(ei, 1);
          var Ri = !0;
          for (Ui = 0; Ui < Wi._howls.length; Ui++)
            if (Wi._howls[Ui]._src === ii._src || ii._src.indexOf(Wi._howls[Ui]._src) >= 0) {
              Ri = !1;
              break
            } return Gi && Ri && delete Gi[ii._src], Wi.noAudio = !1, ii._state = "unloaded", ii._sounds = [], ii = null, null
        },
        on: function(ii, ui, Ui, ei) {
          var Ri = this["_on" + ii];
          return "function" === typeof ui && Ri.push(ei ? {
            id: Ui,
            fn: ui,
            once: ei
          } : {
            id: Ui,
            fn: ui
          }), this
        },
        off: function(ii, ui, Ui) {
          var ei = this,
            Ri = ei["_on" + ii],
            Wi = 0;
          if ("number" === typeof ui && (Ui = ui, ui = null), ui || Ui)
            for (Wi = 0; Wi < Ri.length; Wi++) {
              var mi = Ui === Ri[Wi].id;
              if (ui === Ri[Wi].fn && mi || !ui && mi) {
                Ri.splice(Wi, 1);
                break
              }
            } else if (ii) ei["_on" + ii] = [];
            else {
              var li = Object.keys(ei);
              for (Wi = 0; Wi < li.length; Wi++) 0 === li[Wi].indexOf("_on") && Array.isArray(ei[li[Wi]]) && (ei[li[Wi]] = [])
            } return ei
        },
        once: function(ii, ui, Ui) {
          return this.on(ii, ui, Ui, 1), this
        },
        _emit: function(ii, ui, Ui) {
          for (var ei = this, Ri = ei["_on" + ii], Wi = Ri.length - 1; Wi >= 0; Wi--) Ri[Wi].id && Ri[Wi].id !== ui && "load" !== ii || (setTimeout(function(ii) {
            ii.call(this, ui, Ui)
          }.bind(ei, Ri[Wi].fn), 0), Ri[Wi].once && ei.off(ii, Ri[Wi].fn, Ri[Wi].id));
          return ei._loadQueue(ii), ei
        },
        _loadQueue: function(ii) {
          var ui = this;
          if (ui._queue.length > 0) {
            var Ui = ui._queue[0];
            Ui.event === ii && (ui._queue.shift(), ui._loadQueue()), ii || Ui.action()
          }
          return ui
        },
        _ended: function(ii) {
          var ui = this,
            Ui = ii._sprite;
          if (!ui._webAudio && ii._node && !ii._node.paused && !ii._node.ended && ii._node.currentTime < ii._stop) return setTimeout(ui._ended.bind(ui, ii), 100), ui;
          var ei = !(!ii._loop && !ui._sprite[Ui][2]);
          if (ui._emit("end", ii._id), !ui._webAudio && ei && ui.stop(ii._id, !0).play(ii._id), ui._webAudio && ei) {
            ui._emit("play", ii._id), ii._seek = ii._start || 0, ii._rateSeek = 0, ii._playStart = Wi.ctx.currentTime;
            var Ri = 1e3 * (ii._stop - ii._start) / Math.abs(ii._rate);
            ui._endTimers[ii._id] = setTimeout(ui._ended.bind(ui, ii), Ri)
          }
          return ui._webAudio && !ei && (ii._paused = !0, ii._ended = !0, ii._seek = ii._start || 0, ii._rateSeek = 0, ui._clearTimer(ii._id), ui._cleanBuffer(ii._node), Wi._autoSuspend()), ui._webAudio || ei || ui.stop(ii._id, !0), ui
        },
        _clearTimer: function(ii) {
          var ui = this;
          if (ui._endTimers[ii]) {
            if ("function" !== typeof ui._endTimers[ii]) clearTimeout(ui._endTimers[ii]);
            else {
              var Ui = ui._soundById(ii);
              Ui && Ui._node && Ui._node.removeEventListener("ended", ui._endTimers[ii], !1)
            }
            delete ui._endTimers[ii]
          }
          return ui
        },
        _soundById: function(ii) {
          for (var ui = this, Ui = 0; Ui < ui._sounds.length; Ui++)
            if (ii === ui._sounds[Ui]._id) return ui._sounds[Ui];
          return null
        },
        _inactiveSound: function() {
          var ii = this;
          ii._drain();
          for (var ui = 0; ui < ii._sounds.length; ui++)
            if (ii._sounds[ui]._ended) return ii._sounds[ui].reset();
          return new li(ii)
        },
        _drain: function() {
          var ii = this,
            ui = ii._pool,
            Ui = 0,
            ei = 0;
          if (!(ii._sounds.length < ui)) {
            for (ei = 0; ei < ii._sounds.length; ei++) ii._sounds[ei]._ended && Ui++;
            for (ei = ii._sounds.length - 1; ei >= 0; ei--) {
              if (Ui <= ui) return;
              ii._sounds[ei]._ended && (ii._webAudio && ii._sounds[ei]._node && ii._sounds[ei]._node.disconnect(0), ii._sounds.splice(ei, 1), Ui--)
            }
          }
        },
        _getSoundIds: function(ii) {
          if ("undefined" === typeof ii) {
            for (var ui = [], Ui = 0; Ui < this._sounds.length; Ui++) ui.push(this._sounds[Ui]._id);
            return ui
          }
          return [ii]
        },
        _refreshBuffer: function(ii) {
          return ii._node.bufferSource = Wi.ctx.createBufferSource(), ii._node.bufferSource.buffer = Gi[this._src], ii._panner ? ii._node.bufferSource.connect(ii._panner) : ii._node.bufferSource.connect(ii._node), ii._node.bufferSource.loop = ii._loop, ii._loop && (ii._node.bufferSource.loopStart = ii._start || 0, ii._node.bufferSource.loopEnd = ii._stop || 0), ii._node.bufferSource.playbackRate.setValueAtTime(ii._rate, Wi.ctx.currentTime), this
        },
        _cleanBuffer: function(ii) {
          var ui = Wi._navigator && Wi._navigator.vendor.indexOf("Apple") >= 0;
          if (Wi._scratchBuffer && ii.bufferSource && (ii.bufferSource.onended = null, ii.bufferSource.disconnect(0), ui)) try {
            ii.bufferSource.buffer = Wi._scratchBuffer
          } catch (Ui) {}
          return ii.bufferSource = null, this
        },
        _clearSound: function(ii) {
          /MSIE |Trident\//.test(Wi._navigator && Wi._navigator.userAgent) || (ii.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
        }
      };
      var li = function(ii) {
        this._parent = ii, this.init()
      };
      li.prototype = {
        init: function() {
          var ii = this,
            ui = ii._parent;
          return ii._muted = ui._muted, ii._loop = ui._loop, ii._volume = ui._volume, ii._rate = ui._rate, ii._seek = 0, ii._paused = !0, ii._ended = !0, ii._sprite = "__default", ii._id = ++Wi._counter, ui._sounds.push(ii), ii.create(), ii
        },
        create: function() {
          var ii = this,
            ui = ii._parent,
            Ui = Wi._muted || ii._muted || ii._parent._muted ? 0 : ii._volume;
          return ui._webAudio ? (ii._node = "undefined" === typeof Wi.ctx.createGain ? Wi.ctx.createGainNode() : Wi.ctx.createGain(), ii._node.gain.setValueAtTime(Ui, Wi.ctx.currentTime), ii._node.paused = !0, ii._node.connect(Wi.masterGain)) : Wi.noAudio || (ii._node = Wi._obtainHtml5Audio(), ii._errorFn = ii._errorListener.bind(ii), ii._node.addEventListener("error", ii._errorFn, !1), ii._loadFn = ii._loadListener.bind(ii), ii._node.addEventListener(Wi._canPlayEvent, ii._loadFn, !1), ii._endFn = ii._endListener.bind(ii), ii._node.addEventListener("ended", ii._endFn, !1), ii._node.src = ui._src, ii._node.preload = !0 === ui._preload ? "auto" : ui._preload, ii._node.volume = Ui * Wi.volume(), ii._node.load()), ii
        },
        reset: function() {
          var ii = this,
            ui = ii._parent;
          return ii._muted = ui._muted, ii._loop = ui._loop, ii._volume = ui._volume, ii._rate = ui._rate, ii._seek = 0, ii._rateSeek = 0, ii._paused = !0, ii._ended = !0, ii._sprite = "__default", ii._id = ++Wi._counter, ii
        },
        _errorListener: function() {
          var ii = this;
          ii._parent._emit("loaderror", ii._id, ii._node.error ? ii._node.error.code : 0), ii._node.removeEventListener("error", ii._errorFn, !1)
        },
        _loadListener: function() {
          var ii = this,
            ui = ii._parent;
          ui._duration = Math.ceil(10 * ii._node.duration) / 10, 0 === Object.keys(ui._sprite).length && (ui._sprite = {
            __default: [0, 1e3 * ui._duration]
          }), "loaded" !== ui._state && (ui._state = "loaded", ui._emit("load"), ui._loadQueue()), ii._node.removeEventListener(Wi._canPlayEvent, ii._loadFn, !1)
        },
        _endListener: function() {
          var ii = this,
            ui = ii._parent;
          ui._duration === 1 / 0 && (ui._duration = Math.ceil(10 * ii._node.duration) / 10, ui._sprite.__default[1] === 1 / 0 && (ui._sprite.__default[1] = 1e3 * ui._duration), ui._ended(ii)), ii._node.removeEventListener("ended", ii._endFn, !1)
        }
      };
      var Gi = {},
        Ii = function(ii) {
          var ui = ii._src;
          if (Gi[ui]) return ii._duration = Gi[ui].duration, void Pi(ii);
          if (/^data:[^;]+;base64,/.test(ui)) {
            for (var Ui = atob(ui.split(",")[1]), ei = new Uint8Array(Ui.length), Ri = 0; Ri < Ui.length; ++Ri) ei[Ri] = Ui.charCodeAt(Ri);
            Si(ei.buffer, ii)
          } else {
            var Wi = new XMLHttpRequest;
            Wi.open(ii._xhr.method, ui, !0), Wi.withCredentials = ii._xhr.withCredentials, Wi.responseType = "arraybuffer", ii._xhr.headers && Object.keys(ii._xhr.headers).forEach((function(ui) {
              Wi.setRequestHeader(ui, ii._xhr.headers[ui])
            })), Wi.onload = function() {
              var ui = (Wi.status + "")[0];
              "0" === ui || "2" === ui || "3" === ui ? Si(Wi.response, ii) : ii._emit("loaderror", null, "Failed loading audio file with status: " + Wi.status + ".")
            }, Wi.onerror = function() {
              ii._webAudio && (ii._html5 = !0, ii._webAudio = !1, ii._sounds = [], delete Gi[ui], ii.load())
            }, vi(Wi)
          }
        },
        vi = function(ii) {
          try {
            ii.send()
          } catch (ui) {
            ii.onerror()
          }
        },
        Si = function(ii, ui) {
          var Ui = function() {
              ui._emit("loaderror", null, "Decoding audio data failed.")
            },
            ei = function(ii) {
              ii && ui._sounds.length > 0 ? (Gi[ui._src] = ii, Pi(ui, ii)) : Ui()
            };
          "undefined" !== typeof Promise && 1 === Wi.ctx.decodeAudioData.length ? Wi.ctx.decodeAudioData(ii).then(ei).catch(Ui) : Wi.ctx.decodeAudioData(ii, ei, Ui)
        },
        Pi = function(ii, ui) {
          ui && !ii._duration && (ii._duration = ui.duration), 0 === Object.keys(ii._sprite).length && (ii._sprite = {
            __default: [0, 1e3 * ii._duration]
          }), "loaded" !== ii._state && (ii._state = "loaded", ii._emit("load"), ii._loadQueue())
        },
        Di = function() {
          if (Wi.usingWebAudio) {
            try {
              "undefined" !== typeof AudioContext ? Wi.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Wi.ctx = new webkitAudioContext : Wi.usingWebAudio = !1
            } catch (Ri) {
              Wi.usingWebAudio = !1
            }
            Wi.ctx || (Wi.usingWebAudio = !1);
            var ii = /iP(hone|od|ad)/.test(Wi._navigator && Wi._navigator.platform),
              ui = Wi._navigator && Wi._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
              Ui = ui ? parseInt(ui[1], 10) : null;
            if (ii && Ui && Ui < 9) {
              var ei = /safari/.test(Wi._navigator && Wi._navigator.userAgent.toLowerCase());
              Wi._navigator && !ei && (Wi.usingWebAudio = !1)
            }
            Wi.usingWebAudio && (Wi.masterGain = "undefined" === typeof Wi.ctx.createGain ? Wi.ctx.createGainNode() : Wi.ctx.createGain(), Wi.masterGain.gain.setValueAtTime(Wi._muted ? 0 : Wi._volume, Wi.ctx.currentTime), Wi.masterGain.connect(Wi.ctx.destination)), Wi._setup()
          }
        };
      void 0 === (ei = function() {
        return {
          Howler: Wi,
          Howl: mi
        }
      }.apply(ui, [])) || (ii.exports = ei), ui.Howler = Wi, ui.Howl = mi, "undefined" !== typeof Ui.g ? (Ui.g.HowlerGlobal = Ri, Ui.g.Howler = Wi, Ui.g.Howl = mi, Ui.g.Sound = li) : "undefined" !== typeof window && (window.HowlerGlobal = Ri, window.Howler = Wi, window.Howl = mi, window.Sound = li)
    }(),
    function() {
      var ii;
      HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ii) {
        var ui = this;
        if (!ui.ctx || !ui.ctx.listener) return ui;
        for (var Ui = ui._howls.length - 1; Ui >= 0; Ui--) ui._howls[Ui].stereo(ii);
        return ui
      }, HowlerGlobal.prototype.pos = function(ii, ui, Ui) {
        var ei = this;
        return ei.ctx && ei.ctx.listener ? (ui = "number" !== typeof ui ? ei._pos[1] : ui, Ui = "number" !== typeof Ui ? ei._pos[2] : Ui, "number" !== typeof ii ? ei._pos : (ei._pos = [ii, ui, Ui], "undefined" !== typeof ei.ctx.listener.positionX ? (ei.ctx.listener.positionX.setTargetAtTime(ei._pos[0], Howler.ctx.currentTime, .1), ei.ctx.listener.positionY.setTargetAtTime(ei._pos[1], Howler.ctx.currentTime, .1), ei.ctx.listener.positionZ.setTargetAtTime(ei._pos[2], Howler.ctx.currentTime, .1)) : ei.ctx.listener.setPosition(ei._pos[0], ei._pos[1], ei._pos[2]), ei)) : ei
      }, HowlerGlobal.prototype.orientation = function(ii, ui, Ui, ei, Ri, Wi) {
        var mi = this;
        if (!mi.ctx || !mi.ctx.listener) return mi;
        var li = mi._orientation;
        return ui = "number" !== typeof ui ? li[1] : ui, Ui = "number" !== typeof Ui ? li[2] : Ui, ei = "number" !== typeof ei ? li[3] : ei, Ri = "number" !== typeof Ri ? li[4] : Ri, Wi = "number" !== typeof Wi ? li[5] : Wi, "number" !== typeof ii ? li : (mi._orientation = [ii, ui, Ui, ei, Ri, Wi], "undefined" !== typeof mi.ctx.listener.forwardX ? (mi.ctx.listener.forwardX.setTargetAtTime(ii, Howler.ctx.currentTime, .1), mi.ctx.listener.forwardY.setTargetAtTime(ui, Howler.ctx.currentTime, .1), mi.ctx.listener.forwardZ.setTargetAtTime(Ui, Howler.ctx.currentTime, .1), mi.ctx.listener.upX.setTargetAtTime(ei, Howler.ctx.currentTime, .1), mi.ctx.listener.upY.setTargetAtTime(Ri, Howler.ctx.currentTime, .1), mi.ctx.listener.upZ.setTargetAtTime(Wi, Howler.ctx.currentTime, .1)) : mi.ctx.listener.setOrientation(ii, ui, Ui, ei, Ri, Wi), mi)
      }, Howl.prototype.init = (ii = Howl.prototype.init, function(ui) {
        var Ui = this;
        return Ui._orientation = ui.orientation || [1, 0, 0], Ui._stereo = ui.stereo || null, Ui._pos = ui.pos || null, Ui._pannerAttr = {
          coneInnerAngle: "undefined" !== typeof ui.coneInnerAngle ? ui.coneInnerAngle : 360,
          coneOuterAngle: "undefined" !== typeof ui.coneOuterAngle ? ui.coneOuterAngle : 360,
          coneOuterGain: "undefined" !== typeof ui.coneOuterGain ? ui.coneOuterGain : 0,
          distanceModel: "undefined" !== typeof ui.distanceModel ? ui.distanceModel : "inverse",
          maxDistance: "undefined" !== typeof ui.maxDistance ? ui.maxDistance : 1e4,
          panningModel: "undefined" !== typeof ui.panningModel ? ui.panningModel : "HRTF",
          refDistance: "undefined" !== typeof ui.refDistance ? ui.refDistance : 1,
          rolloffFactor: "undefined" !== typeof ui.rolloffFactor ? ui.rolloffFactor : 1
        }, Ui._onstereo = ui.onstereo ? [{
          fn: ui.onstereo
        }] : [], Ui._onpos = ui.onpos ? [{
          fn: ui.onpos
        }] : [], Ui._onorientation = ui.onorientation ? [{
          fn: ui.onorientation
        }] : [], ii.call(this, ui)
      }), Howl.prototype.stereo = function(ii, Ui) {
        var ei = this;
        if (!ei._webAudio) return ei;
        if ("loaded" !== ei._state) return ei._queue.push({
          event: "stereo",
          action: function() {
            ei.stereo(ii, Ui)
          }
        }), ei;
        var Ri = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
        if ("undefined" === typeof Ui) {
          if ("number" !== typeof ii) return ei._stereo;
          ei._stereo = ii, ei._pos = [ii, 0, 0]
        }
        for (var Wi = ei._getSoundIds(Ui), mi = 0; mi < Wi.length; mi++) {
          var li = ei._soundById(Wi[mi]);
          if (li) {
            if ("number" !== typeof ii) return li._stereo;
            li._stereo = ii, li._pos = [ii, 0, 0], li._node && (li._pannerAttr.panningModel = "equalpower", li._panner && li._panner.pan || ui(li, Ri), "spatial" === Ri ? "undefined" !== typeof li._panner.positionX ? (li._panner.positionX.setValueAtTime(ii, Howler.ctx.currentTime), li._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime), li._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime)) : li._panner.setPosition(ii, 0, 0) : li._panner.pan.setValueAtTime(ii, Howler.ctx.currentTime)), ei._emit("stereo", li._id)
          }
        }
        return ei
      }, Howl.prototype.pos = function(ii, Ui, ei, Ri) {
        var Wi = this;
        if (!Wi._webAudio) return Wi;
        if ("loaded" !== Wi._state) return Wi._queue.push({
          event: "pos",
          action: function() {
            Wi.pos(ii, Ui, ei, Ri)
          }
        }), Wi;
        if (Ui = "number" !== typeof Ui ? 0 : Ui, ei = "number" !== typeof ei ? -.5 : ei, "undefined" === typeof Ri) {
          if ("number" !== typeof ii) return Wi._pos;
          Wi._pos = [ii, Ui, ei]
        }
        for (var mi = Wi._getSoundIds(Ri), li = 0; li < mi.length; li++) {
          var Gi = Wi._soundById(mi[li]);
          if (Gi) {
            if ("number" !== typeof ii) return Gi._pos;
            Gi._pos = [ii, Ui, ei], Gi._node && (Gi._panner && !Gi._panner.pan || ui(Gi, "spatial"), "undefined" !== typeof Gi._panner.positionX ? (Gi._panner.positionX.setValueAtTime(ii, Howler.ctx.currentTime), Gi._panner.positionY.setValueAtTime(Ui, Howler.ctx.currentTime), Gi._panner.positionZ.setValueAtTime(ei, Howler.ctx.currentTime)) : Gi._panner.setPosition(ii, Ui, ei)), Wi._emit("pos", Gi._id)
          }
        }
        return Wi
      }, Howl.prototype.orientation = function(ii, Ui, ei, Ri) {
        var Wi = this;
        if (!Wi._webAudio) return Wi;
        if ("loaded" !== Wi._state) return Wi._queue.push({
          event: "orientation",
          action: function() {
            Wi.orientation(ii, Ui, ei, Ri)
          }
        }), Wi;
        if (Ui = "number" !== typeof Ui ? Wi._orientation[1] : Ui, ei = "number" !== typeof ei ? Wi._orientation[2] : ei, "undefined" === typeof Ri) {
          if ("number" !== typeof ii) return Wi._orientation;
          Wi._orientation = [ii, Ui, ei]
        }
        for (var mi = Wi._getSoundIds(Ri), li = 0; li < mi.length; li++) {
          var Gi = Wi._soundById(mi[li]);
          if (Gi) {
            if ("number" !== typeof ii) return Gi._orientation;
            Gi._orientation = [ii, Ui, ei], Gi._node && (Gi._panner || (Gi._pos || (Gi._pos = Wi._pos || [0, 0, -.5]), ui(Gi, "spatial")), "undefined" !== typeof Gi._panner.orientationX ? (Gi._panner.orientationX.setValueAtTime(ii, Howler.ctx.currentTime), Gi._panner.orientationY.setValueAtTime(Ui, Howler.ctx.currentTime), Gi._panner.orientationZ.setValueAtTime(ei, Howler.ctx.currentTime)) : Gi._panner.setOrientation(ii, Ui, ei)), Wi._emit("orientation", Gi._id)
          }
        }
        return Wi
      }, Howl.prototype.pannerAttr = function() {
        var ii, Ui, ei, Ri = this,
          Wi = arguments;
        if (!Ri._webAudio) return Ri;
        if (0 === Wi.length) return Ri._pannerAttr;
        if (1 === Wi.length) {
          if ("object" !== typeof Wi[0]) return (ei = Ri._soundById(parseInt(Wi[0], 10))) ? ei._pannerAttr : Ri._pannerAttr;
          ii = Wi[0], "undefined" === typeof Ui && (ii.pannerAttr || (ii.pannerAttr = {
            coneInnerAngle: ii.coneInnerAngle,
            coneOuterAngle: ii.coneOuterAngle,
            coneOuterGain: ii.coneOuterGain,
            distanceModel: ii.distanceModel,
            maxDistance: ii.maxDistance,
            refDistance: ii.refDistance,
            rolloffFactor: ii.rolloffFactor,
            panningModel: ii.panningModel
          }), Ri._pannerAttr = {
            coneInnerAngle: "undefined" !== typeof ii.pannerAttr.coneInnerAngle ? ii.pannerAttr.coneInnerAngle : Ri._coneInnerAngle,
            coneOuterAngle: "undefined" !== typeof ii.pannerAttr.coneOuterAngle ? ii.pannerAttr.coneOuterAngle : Ri._coneOuterAngle,
            coneOuterGain: "undefined" !== typeof ii.pannerAttr.coneOuterGain ? ii.pannerAttr.coneOuterGain : Ri._coneOuterGain,
            distanceModel: "undefined" !== typeof ii.pannerAttr.distanceModel ? ii.pannerAttr.distanceModel : Ri._distanceModel,
            maxDistance: "undefined" !== typeof ii.pannerAttr.maxDistance ? ii.pannerAttr.maxDistance : Ri._maxDistance,
            refDistance: "undefined" !== typeof ii.pannerAttr.refDistance ? ii.pannerAttr.refDistance : Ri._refDistance,
            rolloffFactor: "undefined" !== typeof ii.pannerAttr.rolloffFactor ? ii.pannerAttr.rolloffFactor : Ri._rolloffFactor,
            panningModel: "undefined" !== typeof ii.pannerAttr.panningModel ? ii.pannerAttr.panningModel : Ri._panningModel
          })
        } else 2 === Wi.length && (ii = Wi[0], Ui = parseInt(Wi[1], 10));
        for (var mi = Ri._getSoundIds(Ui), li = 0; li < mi.length; li++)
          if (ei = Ri._soundById(mi[li])) {
            var Gi = ei._pannerAttr;
            Gi = {
              coneInnerAngle: "undefined" !== typeof ii.coneInnerAngle ? ii.coneInnerAngle : Gi.coneInnerAngle,
              coneOuterAngle: "undefined" !== typeof ii.coneOuterAngle ? ii.coneOuterAngle : Gi.coneOuterAngle,
              coneOuterGain: "undefined" !== typeof ii.coneOuterGain ? ii.coneOuterGain : Gi.coneOuterGain,
              distanceModel: "undefined" !== typeof ii.distanceModel ? ii.distanceModel : Gi.distanceModel,
              maxDistance: "undefined" !== typeof ii.maxDistance ? ii.maxDistance : Gi.maxDistance,
              refDistance: "undefined" !== typeof ii.refDistance ? ii.refDistance : Gi.refDistance,
              rolloffFactor: "undefined" !== typeof ii.rolloffFactor ? ii.rolloffFactor : Gi.rolloffFactor,
              panningModel: "undefined" !== typeof ii.panningModel ? ii.panningModel : Gi.panningModel
            };
            var Ii = ei._panner;
            Ii ? (Ii.coneInnerAngle = Gi.coneInnerAngle, Ii.coneOuterAngle = Gi.coneOuterAngle, Ii.coneOuterGain = Gi.coneOuterGain, Ii.distanceModel = Gi.distanceModel, Ii.maxDistance = Gi.maxDistance, Ii.refDistance = Gi.refDistance, Ii.rolloffFactor = Gi.rolloffFactor, Ii.panningModel = Gi.panningModel) : (ei._pos || (ei._pos = Ri._pos || [0, 0, -.5]), ui(ei, "spatial"))
          } return Ri
      }, Sound.prototype.init = function(ii) {
        return function() {
          var ui = this,
            Ui = ui._parent;
          ui._orientation = Ui._orientation, ui._stereo = Ui._stereo, ui._pos = Ui._pos, ui._pannerAttr = Ui._pannerAttr, ii.call(this), ui._stereo ? Ui.stereo(ui._stereo) : ui._pos && Ui.pos(ui._pos[0], ui._pos[1], ui._pos[2], ui._id)
        }
      }(Sound.prototype.init), Sound.prototype.reset = function(ii) {
        return function() {
          var ui = this,
            Ui = ui._parent;
          return ui._orientation = Ui._orientation, ui._stereo = Ui._stereo, ui._pos = Ui._pos, ui._pannerAttr = Ui._pannerAttr, ui._stereo ? Ui.stereo(ui._stereo) : ui._pos ? Ui.pos(ui._pos[0], ui._pos[1], ui._pos[2], ui._id) : ui._panner && (ui._panner.disconnect(0), ui._panner = void 0, Ui._refreshBuffer(ui)), ii.call(this)
        }
      }(Sound.prototype.reset);
      var ui = function(ii, ui) {
        "spatial" === (ui = ui || "spatial") ? (ii._panner = Howler.ctx.createPanner(), ii._panner.coneInnerAngle = ii._pannerAttr.coneInnerAngle, ii._panner.coneOuterAngle = ii._pannerAttr.coneOuterAngle, ii._panner.coneOuterGain = ii._pannerAttr.coneOuterGain, ii._panner.distanceModel = ii._pannerAttr.distanceModel, ii._panner.maxDistance = ii._pannerAttr.maxDistance, ii._panner.refDistance = ii._pannerAttr.refDistance, ii._panner.rolloffFactor = ii._pannerAttr.rolloffFactor, ii._panner.panningModel = ii._pannerAttr.panningModel, "undefined" !== typeof ii._panner.positionX ? (ii._panner.positionX.setValueAtTime(ii._pos[0], Howler.ctx.currentTime), ii._panner.positionY.setValueAtTime(ii._pos[1], Howler.ctx.currentTime), ii._panner.positionZ.setValueAtTime(ii._pos[2], Howler.ctx.currentTime)) : ii._panner.setPosition(ii._pos[0], ii._pos[1], ii._pos[2]), "undefined" !== typeof ii._panner.orientationX ? (ii._panner.orientationX.setValueAtTime(ii._orientation[0], Howler.ctx.currentTime), ii._panner.orientationY.setValueAtTime(ii._orientation[1], Howler.ctx.currentTime), ii._panner.orientationZ.setValueAtTime(ii._orientation[2], Howler.ctx.currentTime)) : ii._panner.setOrientation(ii._orientation[0], ii._orientation[1], ii._orientation[2])) : (ii._panner = Howler.ctx.createStereoPanner(), ii._panner.pan.setValueAtTime(ii._stereo, Howler.ctx.currentTime)), ii._panner.connect(ii._node), ii._paused || ii._parent.pause(ii._id, !0).play(ii._id, !0)
      }
    }()
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);