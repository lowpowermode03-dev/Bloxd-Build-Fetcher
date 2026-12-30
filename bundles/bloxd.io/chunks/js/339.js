export const id = 339;
export const ids = [339];
export const modules = {
  44631: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => eU
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm);
    const Dm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Bm = 3e3;

    function Pm(mm) {
      return mm.down && mm.inPlay && !mm.bound
    }

    function Lm(mm, Hm) {
      let Um = 0,
        dm = mm.length;
      for (; Um < dm;) {
        const xm = Um + dm >> 1;
        mm[xm].atMs <= Hm ? Um = xm + 1 : dm = xm
      }
      return Um - 1
    }

    function Fm(mm) {
      let {
        code: Hm,
        unbound: Um
      } = mm;
      return `${Hm}:${Um}`
    }

    function hm(mm, Hm) {
      return Hm[1] - mm[1] || (mm[0] < Hm[0] ? -1 : 1)
    }
    const bm = {
      Mouse1: "Left click",
      Mouse2: "Middle click",
      Mouse3: "Right click",
      Mouse4: "Back button",
      Mouse5: "Forward button",
      Space: "Space",
      Escape: "Esc",
      ShiftLeft: "Shift",
      ShiftRight: "Right Shift",
      ControlLeft: "Ctrl",
      ControlRight: "Right Ctrl",
      AltLeft: "Alt",
      AltRight: "Right Alt",
      MetaLeft: "Meta",
      MetaRight: "Right Meta",
      ArrowUp: "\u2191",
      ArrowDown: "\u2193",
      ArrowLeft: "\u2190",
      ArrowRight: "\u2192",
      Minus: "-",
      Equal: "=",
      BracketLeft: "[",
      BracketRight: "]",
      Backslash: "\\",
      IntlBackslash: "\\",
      Semicolon: ";",
      Quote: "'",
      Backquote: "`",
      Comma: ",",
      Period: ".",
      Slash: "/",
      Unidentified: "Another key"
    };

    function am(mm) {
      var Hm;
      const Um = bm[mm];
      if (void 0 !== Um) return Um;
      const dm = null !== (Hm = /^(?:Key|Digit)(.)$/.exec(mm)) && void 0 !== Hm ? Hm : /^Numpad(.+)$/.exec(mm);
      return null !== dm ? mm.startsWith("Numpad") ? `Num ${dm[1]}` : dm[1] : mm
    }
    const km = 250,
      Rm = 60;
    var lm = Um(1361);
    const Im = 6;

    function Nm(mm) {
      const Hm = Math.max(0, Math.floor(mm / 1e3)),
        Um = Math.floor(Hm / 3600),
        dm = Math.floor(Hm % 3600 / 60),
        xm = String(Hm % 60).padStart(2, "0");
      return Um > 0 ? `${Um}:${String(dm).padStart(2,"0")}:${xm}` : `${dm}:${xm}`
    }

    function sm(mm, Hm) {
      return getComputedStyle(mm).getPropertyValue(Hm).trim()
    }

    function pm(mm, Hm) {
      switch (mm.kind) {
        case "note":
          return mm.label;
        case "hidden":
          return Hm.tabHidden;
        default:
          return Hm[mm.kind]
      }
    }

    function Mm(mm) {
      let {
        draw: Hm,
        className: Um
      } = mm;
      const xm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        const mm = xm.current,
          Um = mm.getContext("2d");
        if (null === Hm || null === Um) return;
        const {
          clientWidth: dm,
          clientHeight: Am
        } = mm, Dm = window.devicePixelRatio;
        mm.width = Math.round(dm * Dm), mm.height = Math.round(Am * Dm), Um.setTransform(Dm, 0, 0, Dm, 0, 0), Hm(Um, dm, Am, mm)
      }), [Hm]), (0, lm.jsx)("canvas", {
        ref: xm,
        className: Um
      })
    }

    function Km(mm) {
      let {
        controller: Hm,
        frames: Um,
        input: xm,
        markers: Am,
        inactiveRanges: Dm,
        videoGaps: Lm,
        labels: Fm
      } = mm;
      const {
        timeline: bm
      } = Hm, Km = (0, dm.useRef)(null), [Qm, qm] = (0, dm.useState)(0), [cm, Xm] = (0, dm.useState)(null), tm = (0, dm.useRef)(null), jm = Math.max(1, bm.durationMs);
      ! function(mm, Hm, Um) {
        (0, dm.useEffect)((() => {
          let dm = 0,
            xm = NaN;
          const Am = () => {
            var Dm;
            dm = requestAnimationFrame(Am);
            const Bm = (null !== (Dm = Hm.current) && void 0 !== Dm ? Dm : mm.getPositionMs()) / Math.max(1, mm.timeline.durationMs) * 100;
            Bm !== xm && (xm = Bm, Um.current.style.setProperty("--brv-position", `${Bm}%`))
          };
          return Am(), () => {
            cancelAnimationFrame(dm)
          }
        }), [mm])
      }(Hm, tm, Km), (0, dm.useEffect)((() => {
        const mm = Km.current,
          Hm = new ResizeObserver((() => {
            qm(mm.clientWidth)
          }));
        return Hm.observe(mm), () => {
          Hm.disconnect()
        }
      }), []);
      const Zm = (0, dm.useMemo)((() => 0 === Qm ? null : function(mm, Hm, Um) {
          const dm = Math.max(1, Math.min(Um, Math.floor(Hm.durationMs / km))),
            xm = Hm.durationMs / dm,
            Am = new Array(dm).fill(0);
          for (const Dm of mm) Hm.contains(Dm.atMs) && Am[Math.min(dm - 1, Math.floor(Hm.toPosition(Dm.atMs) / xm))]++;
          return {
            bucketMs: xm,
            fps: Am.map((mm => 0 === mm ? null : 1e3 * mm / xm))
          }
        }(Um, bm, Math.round(Qm))), [Um, bm, Qm]),
        Cm = Hm.lowFps,
        nm = (0, dm.useMemo)((() => null === Zm ? null : (mm, Hm, Um, dm) => {
          ! function(mm, Hm, Um, dm, xm, Am) {
            mm.clearRect(0, 0, Um, dm);
            const Dm = Um / Hm.fps.length;
            Hm.fps.forEach(((Hm, Um) => {
              if (null === Hm) return;
              const Bm = Math.max(1, Math.min(Hm, Rm) / Rm * dm);
              mm.fillStyle = Hm < xm ? Am.lowFps : Am.fps, mm.fillRect(Um * Dm, dm - Bm, Math.max(1, Dm), Bm)
            }))
          }(mm, Zm, Hm, Um, Cm, {
            fps: sm(dm, "--brv-fps"),
            lowFps: sm(dm, "--brv-low-fps")
          })
        }), [Zm, Cm]),
        om = (0, dm.useMemo)((() => {
          if (0 === Qm || !xm.inputRecorded) return null;
          const mm = function(mm, Hm, Um) {
            const dm = Math.max(1, Hm.durationMs) / Um,
              xm = new Array(Um).fill(0),
              Am = new Array(Um).fill(0);
            for (const Dm of mm) {
              if (!Dm.down || !Hm.contains(Dm.atMs)) continue;
              const mm = Math.min(Um - 1, Math.floor(Hm.toPosition(Dm.atMs) / dm));
              xm[mm]++, Pm(Dm) && Am[mm]++
            }
            return {
              presses: xm,
              unbound: Am
            }
          }(xm.keys, bm, Math.max(1, Math.round(Qm)));
          return (Hm, Um, dm, xm) => {
            ! function(mm, Hm, Um, dm, xm) {
              mm.clearRect(0, 0, Um, dm);
              const Am = Um / Hm.presses.length;
              Hm.presses.forEach(((Um, Dm) => {
                if (0 === Um) return;
                const Bm = Hm.unbound[Dm] > 0;
                mm.globalAlpha = Bm ? 1 : Math.min(1, .35 + .15 * Um), mm.fillStyle = Bm ? xm.unbound : xm.presses, mm.fillRect(Dm * Am, 0, Math.max(Bm ? 2 : 1, Am), dm)
              })), mm.globalAlpha = 1
            }(Hm, mm, Um, dm, {
              presses: sm(xm, "--brv-key-press"),
              unbound: sm(xm, "--brv-key-unbound")
            })
          }
        }), [xm, bm, Qm]),
        zm = (0, dm.useMemo)((() => function(mm) {
          const Hm = [];
          for (const dm of mm) {
            var Um;
            if (!Pm(dm)) continue;
            let mm = Hm.at(-1);
            (void 0 === mm || dm.atMs - mm.endMs > Bm) && (mm = {
              startMs: dm.atMs,
              endMs: dm.atMs,
              counts: new Map
            }, Hm.push(mm)), mm.endMs = dm.atMs, mm.counts.set(dm.code, (null !== (Um = mm.counts.get(dm.code)) && void 0 !== Um ? Um : 0) + 1)
          }
          return Hm.map((mm => {
            let {
              startMs: Hm,
              endMs: Um,
              counts: dm
            } = mm;
            return {
              startMs: Hm,
              endMs: Um,
              keys: [...dm].sort(hm)
            }
          }))
        }(xm.keys.filter((mm => bm.contains(mm.atMs))))), [xm.keys, bm]),
        Jm = mm => bm.toPosition(mm) / jm * 100,
        um = mm => Jm(mm) / 100 * Qm,
        Tm = mm => {
          const Hm = Km.current.getBoundingClientRect();
          return {
            px: mm - Hm.left,
            positionMs: Math.max(0, Math.min(Hm.width, mm - Hm.left)) / Hm.width * jm
          }
        },
        em = null === cm || 0 === Qm ? null : {
          px: cm,
          positionMs: Math.max(0, Math.min(Qm, cm)) / Qm * jm
        },
        Sm = null === em || null === Zm ? null : function(mm, Hm) {
          const Um = Math.max(0, Math.min(mm.fps.length - 1, Math.floor(Hm / mm.bucketMs))),
            dm = mm.fps[Um];
          return null === dm ? null : Math.round(dm)
        }(Zm, em.positionMs),
        rm = null !== em && Lm.some((mm => em.px >= um(mm.startMs) && em.px < um(mm.endMs))),
        gm = null === em ? void 0 : Am.find((mm => {
          var Hm;
          return em.px >= um(mm.atMs) - Im && em.px <= um(null !== (Hm = mm.endMs) && void 0 !== Hm ? Hm : mm.atMs) + Im
        })),
        ym = null === em ? void 0 : zm.find((mm => em.px >= um(mm.startMs) - Im && em.px <= um(mm.endMs) + Im));
      return (0, lm.jsxs)("div", {
        ref: Km,
        className: xm.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: mm => {
          mm.currentTarget.setPointerCapture(mm.pointerId);
          const Hm = Tm(mm.clientX);
          Xm(Hm.px), tm.current = Hm.positionMs
        },
        onPointerMove: mm => {
          const Hm = Tm(mm.clientX);
          Xm(Hm.px), null !== tm.current && (tm.current = Hm.positionMs)
        },
        onPointerUp: mm => {
          null !== tm.current && (Hm.seekToPosition(Tm(mm.clientX).positionMs), tm.current = null)
        },
        onPointerCancel: () => {
          tm.current = null, Xm(null)
        },
        onPointerLeave: () => {
          Xm(null)
        },
        children: [(0, lm.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, lm.jsx)(Mm, {
            draw: nm,
            className: "brv-seekbar-canvas"
          }), Dm.map((mm => {
            const Hm = Jm(mm.startMs);
            return (0, lm.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Hm}%`,
                width: Jm(mm.endMs) - Hm + "%"
              }
            }, mm.startMs)
          })), Lm.map((mm => {
            const Hm = Jm(mm.startMs);
            return (0, lm.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Hm}%`,
                width: Jm(mm.endMs) - Hm + "%"
              }
            }, mm.startMs)
          })), (0, lm.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== em && (0, lm.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: em.px
            }
          })]
        }), xm.inputRecorded && (0, lm.jsx)(Mm, {
          draw: om,
          className: "brv-seekbar-input"
        }), (0, lm.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Am.map(((mm, Hm) => {
            var Um;
            const dm = Jm(mm.atMs),
              xm = void 0 !== mm.endMs;
            return (0, lm.jsx)("div", {
              className: `brv-marker brv-marker-${mm.kind}${xm?" brv-marker-range":""}`,
              style: {
                left: `${dm}%`,
                width: xm ? Jm(null !== (Um = mm.endMs) && void 0 !== Um ? Um : mm.atMs) - dm + "%" : void 0
              }
            }, Hm)
          }))
        }), (0, lm.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== em && (0, lm.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: em.px
          },
          children: [Nm(em.positionMs), null !== Sm && ` \xb7 ${Fm.fps(Sm)}`, void 0 !== gm && ` \xb7 ${pm(gm,Fm)}`, rm && ` \xb7 ${Fm.videoGap}`, void 0 !== ym && ` \xb7 ${Fm.unboundKeys((Em=ym.keys,Em.map((mm=>{let[Hm,Um]=mm;return Um>1?`${am(Hm)} \xd7${Um}`:am(Hm)})).join(", ")))}`]
        })]
      });
      var Em
    }
    var Qm = Um(7911),
      qm = Um(1471),
      cm = Um(7684),
      Xm = Um(1957),
      tm = Um(1946),
      jm = Um(1844),
      Zm = Um(10336),
      Cm = Um(8857),
      nm = Um(8853);
    const om = [.5, 1, 2, 4, 8, 16];
    var zm = Um(44638);

    function Jm(mm) {
      const Hm = mm.filter((mm => mm.endMs > mm.startMs)).sort(((mm, Hm) => mm.startMs - Hm.startMs)),
        Um = [];
      for (const dm of Hm) {
        const mm = Um.at(-1);
        void 0 !== mm && dm.startMs <= mm.endMs ? mm.endMs = Math.max(mm.endMs, dm.endMs) : Um.push({
          ...dm
        })
      }
      return Um
    }
    class um {
      constructor(mm) {
        this.ub = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.ub = Jm(mm), this.positionStarts = [];
        let Hm = 0;
        for (const Um of this.ub) this.positionStarts.push(Hm), Hm += Um.endMs - Um.startMs;
        this.durationMs = Hm
      }
      get startMs() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.ub[0]) || void 0 === Hm ? void 0 : Hm.startMs) && void 0 !== mm ? mm : 0
      }
      get endMs() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.ub.at(-1)) || void 0 === Hm ? void 0 : Hm.endMs) && void 0 !== mm ? mm : 0
      }
      toPosition(mm) {
        for (let Hm = 0; Hm < this.ub.length; Hm++) {
          const Um = this.ub[Hm];
          if (mm < Um.endMs) return this.positionStarts[Hm] + Math.max(0, mm - Um.startMs)
        }
        return this.durationMs
      }
      toTime(mm) {
        const Hm = Math.max(0, Math.min(this.durationMs, mm));
        for (let Um = this.ub.length - 1; Um >= 0; Um--)
          if (Hm >= this.positionStarts[Um]) return this.ub[Um].startMs + (Hm - this.positionStarts[Um]);
        return this.startMs
      }
      contains(mm) {
        return this.ub.some((Hm => mm >= Hm.startMs && mm < Hm.endMs))
      }
      nextPlayableTime(mm) {
        for (const Hm of this.ub) {
          if (mm < Hm.startMs) return Hm.startMs;
          if (mm < Hm.endMs) return mm
        }
        return null
      }
    }

    function Tm(mm) {
      return [...mm].sort(((mm, Hm) => mm.startMs - Hm.startMs))
    }

    function em(mm, Hm) {
      let Um = 1 / 0,
        dm = -1 / 0;
      const xm = mm => {
        Um = Math.min(Um, mm), dm = Math.max(dm, mm)
      };
      for (const Am of [...mm.videoSegments, ...mm.telemetryChunks]) xm(Am.startMs), xm(Am.endMs);
      for (const Am of mm.domEvents) xm(Hm.toEpoch(Am.timestamp));
      return Um < dm ? {
        startMs: Um,
        endMs: dm
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Sm {
      constructor(mm, Hm) {
        this.wallNowMs = Hm, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = mm, this.anchorWallMs = Hm()
      }
      get playing() {
        return this.playingState
      }
      get speed() {
        return this.speedState
      }
      timeMs() {
        return this.timeAtWall(this.wallNowMs())
      }
      timeAtWall(mm) {
        return this.playingState ? this.anchorTimeMs + (mm - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(mm) {
        this.anchorTimeMs = mm, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(mm) {
        this.reanchor(), this.speedState = mm
      }
      reanchor() {
        const mm = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(mm), this.anchorWallMs = mm
      }
    }
    const rm = "bloxd-clock";
    class gm {
      constructor(mm) {
        this.samples = void 0, this.samples = [];
        for (const Um of mm) {
          var Hm;
          const mm = Um.data;
          Um.type === zm.d.Custom && (null === mm || void 0 === mm ? void 0 : mm.tag) === rm && "number" === typeof(null === (Hm = mm.payload) || void 0 === Hm ? void 0 : Hm.epochMs) && this.samples.push({
            domMs: Um.timestamp,
            offsetMs: mm.payload.epochMs - Um.timestamp
          })
        }
        this.samples.sort(((mm, Hm) => mm.domMs - Hm.domMs))
      }
      toEpoch(mm) {
        return mm + this.offsetAtDom(mm)
      }
      toDom(mm) {
        return mm - this.offsetAtDom(mm)
      }
      offsetAtDom(mm) {
        var Hm, Um;
        let dm = 0,
          xm = this.samples.length - 1;
        for (; dm < xm;) {
          const Hm = Math.ceil((dm + xm) / 2);
          this.samples[Hm].domMs <= mm ? dm = Hm : xm = Hm - 1
        }
        return null !== (Hm = null === (Um = this.samples[dm]) || void 0 === Um ? void 0 : Um.offsetMs) && void 0 !== Hm ? Hm : 0
      }
    }
    const ym = new Set([zm.h.MouseMove, zm.h.MouseInteraction, zm.h.Scroll, zm.h.Input, zm.h.TouchMove, zm.h.Drag]),
      Em = "bloxd-active",
      Vm = "player_death",
      Wm = "error",
      Om = {
        $exception: "error",
        [Wm]: "error",
        death: "death",
        [Vm]: "death"
      };

    function fm(mm, Hm, Um) {
      return function(mm, Hm) {
        const Um = [];
        for (const dm of mm) {
          let mm = dm.startMs;
          for (const xm of Hm) xm.endMs <= mm || xm.startMs >= dm.endMs || (xm.startMs > mm && Um.push({
            startMs: mm,
            endMs: xm.startMs
          }), mm = Math.max(mm, xm.endMs));
          mm < dm.endMs && Um.push({
            startMs: mm,
            endMs: dm.endMs
          })
        }
        return Um
      }(function(mm) {
        const Hm = [];
        for (const Um of mm) {
          const mm = Hm.at(-1);
          void 0 !== mm && Um.atMs - mm.endMs <= 5e3 ? mm.endMs = Um.atMs : Hm.push({
            startMs: Um.atMs,
            endMs: Um.atMs
          })
        }
        return Hm
      }(mm), Jm([...Hm, ...Um])).filter((mm => mm.endMs - mm.startMs >= 1e3))
    }

    function Gm(mm) {
      var Hm, Um, dm;
      return mm.type === zm.d.IncrementalSnapshot ? ym.has(null !== (Um = null === (dm = mm.data) || void 0 === dm ? void 0 : dm.source) && void 0 !== Um ? Um : -1) : mm.type === zm.d.Custom && (null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.tag) === Em
    }
    const wm = {
        [zm.i.MouseDown]: "mouse",
        [zm.i.TouchStart]: "touch"
      },
      Ym = {
        [zm.i.MouseUp]: "mouse",
        [zm.i.TouchEnd]: "touch",
        [zm.i.TouchCancel]: "touch"
      };

    function im(mm) {
      var Hm, Um;
      const dm = mm.data;
      if (mm.type !== zm.d.IncrementalSnapshot || (null === dm || void 0 === dm ? void 0 : dm.source) !== zm.h.MouseInteraction) return null;
      const xm = wm[null !== (Hm = dm.type) && void 0 !== Hm ? Hm : -1],
        Am = null !== xm && void 0 !== xm ? xm : Ym[null !== (Um = dm.type) && void 0 !== Um ? Um : -1];
      return void 0 === Am ? null : {
        kind: 1 === dm.pointerType ? "touch" : Am,
        change: void 0 === xm ? -1 : 1
      }
    }

    function mH(mm) {
      var Hm;
      return mm.type === zm.d.IncrementalSnapshot && (null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.source) === zm.h.Scroll
    }

    function HH(mm, Hm, Um) {
      const dm = [],
        xm = {},
        Am = (mm, Hm) => {
          const Um = xm[mm];
          void 0 !== Um && (dm.push({
            startMs: Um.sinceMs,
            endMs: Math.min(Hm, Um.sinceMs + 6e4)
          }), delete xm[mm])
        };
      let Dm = 0;
      const Bm = mm => {
        for (; Dm < Um.length && Um[Dm].startMs <= mm; Dm++) Am("mouse", Um[Dm].startMs), Am("touch", Um[Dm].startMs)
      };
      for (const Pm of mm) {
        const mm = Hm.toEpoch(Pm.timestamp);
        Bm(mm);
        for (const Hm of ["mouse", "touch"]) void 0 !== xm[Hm] && mm - xm[Hm].sinceMs > 6e4 && Am(Hm, mm);
        if (mH(Pm)) Am("touch", mm);
        else {
          const Hm = im(Pm),
            Um = null === Hm ? void 0 : xm[Hm.kind];
          1 === (null === Hm || void 0 === Hm ? void 0 : Hm.change) && void 0 === Um ? xm[Hm.kind] = {
            count: 1,
            sinceMs: mm
          } : null !== Hm && void 0 !== Um && (Um.count += Hm.change, 0 === Um.count && Am(Hm.kind, mm))
        }
        Gm(Pm) && dm.push({
          startMs: mm,
          endMs: mm
        })
      }
      return Bm(1 / 0), Am("mouse", 1 / 0), Am("touch", 1 / 0), dm.sort(((mm, Hm) => mm.startMs - Hm.startMs))
    }

    function UH(mm, Hm) {
      const Um = [];
      for (const Dm of mm)
        if (Dm.type === zm.d.Custom) {
          var dm;
          const mm = null === (dm = Dm.data) || void 0 === dm ? void 0 : dm.tag,
            xm = void 0 === mm ? void 0 : Om[mm];
          void 0 !== xm && Um.push({
            kind: xm,
            atMs: Hm.toEpoch(Dm.timestamp)
          })
        } else if (Dm.type === zm.d.Plugin) {
        var xm, Am;
        const mm = Dm.data;
        "rrweb/console@1" !== (null === mm || void 0 === mm ? void 0 : mm.plugin) || "error" !== (null === (xm = mm.payload) || void 0 === xm ? void 0 : xm.level) && "assert" !== (null === (Am = mm.payload) || void 0 === Am ? void 0 : Am.level) || Um.push({
          kind: "error",
          atMs: Hm.toEpoch(Dm.timestamp)
        })
      }
      return Um
    }
    const dH = 3e6;
    class xH {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dH;
        this.fetchUrls = mm, this.onUrls = Hm, this.wallNowMs = Um, this.refreshableAfterMs = dm, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Um()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const mm = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        mm > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), mm) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(mm) {
        this.inFlight = !0;
        const Hm = this.wallNowMs();
        this.lastRefreshWallMs = Hm;
        let Um = !1;
        mm().then((mm => {
          this.destroyed || (this.urlsFetchedAtWallMs = Hm, this.onUrls(mm))
        })).catch((mm => {
          console.error("Failed to refresh the replay's URLs.", mm), Um = !0
        })).finally((() => {
          this.inFlight = !1, Um && this.request()
        }))
      }
    }
    class AH {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dH;
        this.source = mm, this.description = Hm, this.wallNowMs = Um, this.refreshableAfterMs = dm, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(mm) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Hm = this.wallNowMs();
        for (const Um of mm) this.entries.set(Um.sequence, {
          urls: Um,
          fetchedAtWallMs: Hm
        })
      }
      get(mm) {
        const Hm = this.getFresh(mm);
        return null !== Hm ? Hm : null === this.source || this.unavailable.has(mm) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(mm) {
        return null === this.getFresh(mm) && !this.unavailable.has(mm)
      }
      request(mm) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Hm = mm.filter((mm => this.needs(mm)));
        Hm.length > 0 && this.fetch(this.source, Hm.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(mm) {
        const Hm = this.entries.get(mm);
        return void 0 === Hm ? null : null === this.source || this.wallNowMs() - Hm.fetchedAtWallMs < this.refreshableAfterMs ? Hm.urls : null
      }
      fetch(mm, Hm) {
        this.inFlight = !0;
        const Um = this.wallNowMs();
        mm.load(Hm).then((mm => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const dm = new Set;
          for (const Hm of mm) this.entries.set(Hm.sequence, {
            urls: Hm,
            fetchedAtWallMs: Um
          }), dm.add(Hm.sequence);
          for (const Um of Hm) dm.has(Um) || (console.warn(`Replay sequence ${Um} has no ${this.description}.`), this.unavailable.add(Um))
        })).catch((mm => {
          console.error(`Failed to fetch the replay's ${this.description}.`, mm), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class DH {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Dm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dH;
        this.load = Hm, this.onLoaded = Um, this.onFailed = dm, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = BH([]), this.hidden = [], this.destroyed = !1, this.chunks = [...mm].sort(((mm, Hm) => mm.startMs - Hm.startMs)).map((mm => ({
          chunk: mm,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new AH(xm, "telemetry URLs", Am, Dm), this.urls.reset(FH(mm))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((mm => "loaded" === mm.status)).length
      }
      update(mm, Hm, Um) {
        if (null === this.load || this.destroyed) return;
        const dm = Hm.toPosition(mm),
          xm = Hm.toTime(dm - 1e4),
          Am = Hm.toTime(dm + 6e4 * Math.max(1, Um)),
          Dm = Hm.toTime(dm + 12e4 * Math.max(1, Um)),
          Bm = this.chunks.filter((mm => "idle" === mm.status && mm.chunk.endMs >= xm && mm.chunk.startMs <= Dm)).sort(((Hm, Um) => hH(mm, Hm.chunk) - hH(mm, Um.chunk)));
        this.urls.request(Bm.flatMap((mm => {
          var Hm;
          let {
            chunk: Um
          } = mm;
          return null !== (Hm = Um.sequence) && void 0 !== Hm ? Hm : []
        })));
        for (const Pm of Bm) {
          if (this.loading >= 3) return;
          const mm = Pm.chunk.startMs <= Am ? this.getUrl(Pm.chunk) : null;
          null !== mm && this.startLoad(Pm, mm, this.load)
        }
      }
      replaceUrls(mm) {
        this.urls.reset(FH(mm));
        for (const Hm of this.chunks) {
          const Um = mm.find((mm => mm.startMs === Hm.chunk.startMs && mm.endMs === Hm.chunk.endMs));
          void 0 !== Um && (Hm.chunk = Um, "failed" === Hm.status && (Hm.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(mm) {
        var Hm;
        if (void 0 === mm.sequence) return null !== (Hm = mm.url) && void 0 !== Hm ? Hm : null;
        const Um = this.urls.get(mm.sequence);
        return "string" === typeof Um ? null : Um.url
      }
      startLoad(mm, Hm, Um) {
        mm.status = "loading", mm.attempts++, this.loading++, Um(Hm).then((Hm => {
          this.destroyed || (mm.status = "loaded", mm.telemetry = Hm, this.merge(), this.onLoaded())
        })).catch((Hm => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${mm.chunk.startMs}-${mm.chunk.endMs}.`, Hm), mm.status = mm.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const mm = function(mm) {
          const Hm = [];
          let Um = !1;
          for (const dm of mm) {
            const mm = Hm.at(-1);
            if (null === dm.telemetry) {
              Um = !1;
              continue
            }
            const xm = PH(dm.telemetry, dm.chunk);
            void 0 !== mm && Um && dm.chunk.startMs <= mm.endMs + 1e3 ? (mm.telemetry.push(xm), mm.endMs = dm.chunk.endMs) : (Hm.push({
              telemetry: [xm],
              endMs: dm.chunk.endMs
            }), Um = !0)
          }
          return Hm.map((mm => ({
            telemetry: LH(BH(mm.telemetry), mm.endMs),
            endMs: mm.endMs
          })))
        }(this.chunks);
        this.merged = BH(mm.map((mm => mm.telemetry))), this.hidden = mm.flatMap((mm => function(mm, Hm) {
          const Um = [];
          let dm = null;
          for (const {
              atMs: xm,
              event: Am
            }
            of mm.events) "hidden" === Am && null === dm ? dm = xm : "visible" === Am && null !== dm && (Um.push({
            startMs: dm,
            endMs: xm
          }), dm = null);
          return null !== dm && Um.push({
            startMs: dm,
            endMs: Hm
          }), Jm(Um)
        }(mm.telemetry, mm.endMs)))
      }
    }

    function BH(mm) {
      return {
        inputRecorded: mm.some((mm => mm.keys.length > 0)),
        frames: mm.flatMap((mm => mm.frames)),
        states: mm.flatMap((mm => mm.states)),
        events: mm.flatMap((mm => mm.events)),
        actions: mm.flatMap((mm => mm.actions)),
        keys: mm.flatMap((mm => mm.keys))
      }
    }

    function PH(mm, Hm) {
      const {
        actions: Um
      } = mm;
      return !mm.inputRecorded || Um.length > 0 && Um[0].atMs <= Hm.startMs + 1 ? mm : {
        ...mm,
        actions: [{
          atMs: Hm.startMs,
          bits: 0
        }, ...Um]
      }
    }

    function LH(mm, Hm) {
      const Um = mm.actions.at(-1);
      return void 0 === Um || 0 === Um.bits ? mm : {
        ...mm,
        actions: [...mm.actions, {
          atMs: Hm,
          bits: 0
        }]
      }
    }

    function FH(mm) {
      return mm.flatMap((mm => {
        let {
          sequence: Hm,
          url: Um
        } = mm;
        return void 0 === Hm || void 0 === Um ? [] : [{
          sequence: Hm,
          url: Um
        }]
      }))
    }

    function hH(mm, Hm) {
      return mm < Hm.startMs ? Hm.startMs - mm : mm > Hm.endMs ? 2 * (mm - Hm.endMs) : 0
    }
    class bH {
      constructor(mm, Hm, Um, dm) {
        this.data = mm, this.domClock = Hm, this.timeline = Um, this.options = dm, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new DH(mm.telemetryChunks, dm.loadTelemetryChunk, (() => {
          this.rebuild()
        }), dm.onTelemetryFailed, dm.telemetryUrls), this.rebuild()
      }
      get markers() {
        return this.markerList
      }
      get inactiveRanges() {
        return this.inactiveRangeList
      }
      get videoGaps() {
        return this.videoGapRanges
      }
      get frames() {
        return this.telemetry.telemetry.frames
      }
      get input() {
        return this.telemetry.telemetry
      }
      get telemetryChunksLoaded() {
        return this.telemetry.loadedCount
      }
      update(mm, Hm) {
        this.telemetry.update(mm, this.timeline, Hm)
      }
      replaceTelemetryUrls(mm) {
        this.telemetry.replaceUrls(mm)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(mm) {
        return this.telemetry.hiddenRanges.some(aH(mm))
      }
      isVideoGapAt(mm) {
        return this.videoGapRanges.some(aH(mm))
      }
      rebuild() {
        const mm = this.telemetry.telemetry,
          Hm = this.telemetry.hiddenRanges;
        var Um, dm;
        this.videoGapRanges = fm(mm.frames, this.data.videoSegments, Hm), null !== this.activity && (Um = this.activity.hidden, dm = Hm, Um.length === dm.length && Um.every(((mm, Hm) => mm.startMs === dm[Hm].startMs && mm.endMs === dm[Hm].endMs))) || (this.activity = {
          hidden: Hm,
          ub: HH(this.data.domEvents, this.domClock, Hm)
        }), this.inactiveRangeList = function(mm, Hm, Um, dm) {
          const xm = [...Hm];
          if (mm.length > 0) {
            let Hm = Um.startMs;
            for (const Am of [...mm, {
                startMs: Um.endMs,
                endMs: Um.endMs
              }]) {
              const mm = Am.startMs - 1e3;
              mm - Hm >= dm && xm.push({
                startMs: Hm,
                endMs: mm
              }), Hm = Math.max(Hm, Am.endMs)
            }
          }
          return Jm(xm).filter((mm => mm.endMs - mm.startMs >= dm))
        }(this.activity.ub, Hm, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(mm) {
          const {
            timeline: Hm
          } = mm;
          return [...UH(mm.domEvents, mm.domClock), ...mm.telemetry.events.filter((mm => {
            let {
              event: Hm
            } = mm;
            return "contextLost" === Hm
          })).map((mm => {
            let {
              atMs: Hm
            } = mm;
            return {
              kind: "graphicsCrash",
              atMs: Hm
            }
          })), ...mm.hidden.map((mm => ({
            kind: "hidden",
            atMs: mm.startMs,
            endMs: mm.endMs
          }))), ...mm.extraMarkers].filter((mm => mm.atMs >= Hm.startMs && mm.atMs <= Hm.endMs && (Hm.contains(mm.atMs) || Hm.contains(mm.atMs - 1)))).sort(((mm, Hm) => mm.atMs - Hm.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: mm,
          extraMarkers: this.data.markers,
          hidden: Hm,
          timeline: this.timeline
        })
      }
    }

    function aH(mm) {
      return Hm => mm >= Hm.startMs && mm < Hm.endMs
    }
    class kH {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (mm, Hm, Um) => {
            let {
              replayer: dm
            } = Um;
            this.record(mm), Hm && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(dm)
            })))
          }
        }
      }
      settle(mm) {
        const Hm = mm.iframe.contentDocument;
        if (null === Hm || void 0 === Hm || !Hm.documentElement.classList.contains("rrweb-paused")) return;
        const Um = mm.getMetaData().startTime + mm.getCurrentTime();
        ! function(mm, Hm, Um, dm) {
          for (const xm of mm) {
            const mm = xm.effect,
              Am = Um.get(Hm.getId(mm.target)),
              Dm = void 0 === Am ? 1 / 0 : dm - Am,
              Bm = Math.min(Math.max(Dm, Number(xm.currentTime)), Number(mm.getComputedTiming().endTime));
            Number.isFinite(Bm) && (xm.currentTime = Bm)
          }
        }(Hm.getAnimations(), mm.getMirror(), this.addedAt, Um)
      }
      record(mm) {
        if (mm.type === zm.d.FullSnapshot) this.addedAt.clear();
        else if (mm.type === zm.d.IncrementalSnapshot && mm.data.source === zm.h.Mutation) {
          for (const {
              id: Hm
            }
            of mm.data.removes) this.addedAt.delete(Hm);
          for (const {
              node: Hm
            }
            of mm.data.adds) this.addedAt.set(Hm.id, mm.timestamp)
        }
      }
    }
    const RH = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      lH = new Set(["srcset", "imagesrcset"]),
      IH = new Set(["to", "from", "by", "values"]),
      NH = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      sH = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      pH = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      MH = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      KH = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      QH = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      qH = /^data:image\/(?!svg)/i,
      cH = "about:invalid";

    function vH(mm, Hm) {
      let {
        hosts: Um
      } = Hm, dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xm = mm.trim();
      if (/[\\\u0000-\u001f]/.test(xm)) return !1;
      if (!QH.test(xm)) return !0;
      let Am;
      try {
        Am = new URL(xm.startsWith("//") ? `https:${xm}` : xm)
      } catch {
        return !1
      }
      return "data:" === Am.protocol ? dm ? "text/css" !== xm.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qH.test(xm) : "blob:" === Am.protocol || ("http:" === Am.protocol || "https:" === Am.protocol) && Um.some((mm => Am.hostname === mm || Am.hostname.endsWith(`.${mm}`)))
    }

    function XH(mm, Hm) {
      return mm.replace(sH, (function(mm) {
        for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
        if (vH(dm.slice(0, 7).find((mm => "string" === typeof mm)), Hm, !0)) return mm;
        const Am = mm.slice(0, 4).toLowerCase();
        return "url(" === Am ? `url("${cH}")` : "@imp" === Am ? `@import "${cH}"` : `"${cH}"`
      }))
    }

    function tH(mm) {
      return KH.test(mm.replace(sH, '""'))
    }

    function jH(mm) {
      let Hm = "between";
      for (let Um = 0; Um < mm.length; Um++) {
        const dm = mm[Um];
        if ("/" === dm && "*" === mm[Um + 1]) {
          if (Um = mm.indexOf("*/", Um + 2), -1 === Um) return "open";
          Um++, Hm = "between"
        } else if ('"' === dm || "'" === dm) {
          for (Um++; Um < mm.length && mm[Um] !== dm && !/[\n\r\f]/.test(mm[Um]); Um++) "\\" === mm[Um] && Um++;
          if (Um >= mm.length) return "open";
          Hm = "token"
        } else "\\" === dm ? (Um++, Hm = "token") : ";" === dm || "{" === dm || "}" === dm ? Hm = "between" : /\s/.test(dm) || (Hm = "token")
      }
      return Hm
    }

    function ZH(mm, Hm) {
      const Um = XH(mm, Hm);
      if (tH(Um) || "open" === jH(Um)) return "";
      if (!Um.includes("\\")) return Um;
      const dm = function(mm) {
        return mm.replace(MH, ((mm, Hm, Um) => void 0 !== Hm ? String.fromCodePoint(Math.min(parseInt(Hm, 16), 1114111)) : null !== Um && void 0 !== Um ? Um : ""))
      }(Um);
      return XH(dm, Hm) !== dm || tH(dm) ? "" : Um
    }

    function CH(mm, Hm) {
      const Um = pH.test(mm) ? ZH(mm, Hm) : mm;
      return Um.split("/* rr_split */").every((mm => "between" === jH(mm))) ? Um : ""
    }

    function nH(mm, Hm, Um) {
      if ("string" === typeof Hm) {
        const dm = mm.toLowerCase();
        if (NH.has(dm)) return null;
        if (lH.has(dm)) return function(mm, Hm) {
          return mm.split(",").every((mm => {
            const Um = mm.trim().split(/\s+/)[0];
            return void 0 === Um || "" === Um || vH(Um, Hm)
          }))
        }(Hm, Um) ? Hm : null;
        if (IH.has(dm)) {
          return Hm.split(";").every((mm => vH(mm, Um))) ? nH("", Hm, Um) : null
        }
        return RH.has(dm) ? vH(Hm, Um) ? Hm : null : "_csstext" === dm ? CH(Hm, Um) : pH.test(Hm) ? ZH(Hm, Um) : Hm
      }
      if (Array.isArray(Hm)) return Hm.map((mm => nH("", mm, Um)));
      if (null !== Hm && "object" === typeof Hm) {
        const dm = "style" === mm.toLowerCase(),
          xm = {};
        for (const [mm, Dm] of Object.entries(Hm)) xm[mm] = nH(dm ? "" : mm, Dm, Um);
        const {
          id: Am
        } = xm;
        if ("number" === typeof Am && Um.styleTextIds.has(Am))
          for (const mm of ["textContent", "value"]) {
            const Hm = xm[mm];
            "string" === typeof Hm && (xm[mm] = CH(Hm, Um))
          }
        return xm
      }
      return Hm
    }

    function oH(mm, Hm) {
      const Um = (mm, dm) => {
        if (null === mm || "object" !== typeof mm) return;
        const xm = mm;
        if (Hm(xm, dm), Array.isArray(xm.childNodes))
          for (const Hm of xm.childNodes) Um(Hm, xm.id)
      };
      for (const dm of mm) {
        const mm = dm.data;
        if (dm.type === zm.d.FullSnapshot) Um(null === mm || void 0 === mm ? void 0 : mm.node, null);
        else if (dm.type === zm.d.IncrementalSnapshot && Array.isArray(null === mm || void 0 === mm ? void 0 : mm.adds))
          for (const Hm of mm.adds) Um(null === Hm || void 0 === Hm ? void 0 : Hm.node, null === Hm || void 0 === Hm ? void 0 : Hm.parentId)
      }
    }

    function zH(mm) {
      const Hm = new Set,
        Um = [];
      oH(mm, ((mm, dm) => {
        let {
          id: xm,
          tagName: Am
        } = mm;
        "number" === typeof xm && ("string" === typeof Am && "style" === Am.toLowerCase() && Hm.add(xm), Um.push({
          id: xm,
          parentId: dm
        }))
      }));
      const dm = new Set;
      for (const {
          id: xm,
          parentId: Am
        }
        of Um) "number" === typeof Am && Hm.has(Am) && dm.add(xm);
      return dm
    }
    const JH = {
        coarse: {
          pointer: "coarse",
          "any-pointer": "coarse",
          hover: "none",
          "any-hover": "none"
        },
        fine: {
          pointer: "fine",
          "any-pointer": "fine",
          hover: "hover",
          "any-hover": "hover"
        }
      },
      uH = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      TH = "(min-width: 0px)",
      eH = "(not (min-width: 0px))",
      SH = /@media\b[^{;]*/gi,
      rH = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      gH = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      yH = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function EH(mm) {
      const Hm = mm.attributes,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.rel,
        dm = null === Hm || void 0 === Hm ? void 0 : Hm.href;
      return "link" === mm.tagName && "string" === typeof Um && Um.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof dm ? dm : null
    }

    function VH(mm) {
      const Hm = new Map;
      oH(mm, (mm => {
        const Um = EH(mm);
        null !== Um && Hm.set(mm.id, Um)
      }));
      const Um = new Map;
      for (const xm of mm) {
        const mm = xm.data;
        if (xm.type === zm.d.IncrementalSnapshot && (null === mm || void 0 === mm ? void 0 : mm.source) === zm.h.Mutation)
          for (const xm of null !== (dm = mm.attributes) && void 0 !== dm ? dm : []) {
            var dm;
            const mm = xm.attributes._cssText,
              Am = Hm.get(xm.id);
            "string" !== typeof mm || void 0 === Am || Um.has(Am) || Um.set(Am, mm)
          }
      }
      return Um
    }

    function WH(mm, Hm, Um) {
      var dm;
      if ("string" === typeof mm) {
        if (!Hm) return mm;
        const dm = function(mm) {
          return mm.replace(gH, "$1-webkit-mask-clip: $3; $2")
        }(mm);
        return null === Um.pointer ? dm : function(mm, Hm) {
          return mm.replace(SH, (mm => mm.replace(rH, ((mm, Um, dm) => {
            const xm = Um.toLowerCase(),
              Am = JH[Hm][xm];
            if (void 0 === dm) return "none" === Am ? eH : TH;
            const Dm = dm.toLowerCase();
            return uH[xm].includes(Dm) ? Dm === Am ? TH : eH : mm
          }))))
        }(dm, Um.pointer)
      }
      if (Array.isArray(mm)) {
        let Hm = !1;
        const dm = mm.map((mm => {
          const dm = WH(mm, !1, Um);
          return Hm ||= dm !== mm, dm
        }));
        return Hm ? dm : mm
      }
      if (null === mm || "object" !== typeof mm) return mm;
      const xm = function(mm, Hm) {
          const Um = mm.attributes,
            dm = EH(mm),
            xm = null !== dm && void 0 === (null === Um || void 0 === Um ? void 0 : Um._cssText) ? Hm.sheets.get(dm) : void 0;
          return void 0 === xm ? mm : {
            ...mm,
            attributes: {
              ...Um,
              _cssText: xm
            }
          }
        }(mm, Um),
        {
          id: Am
        } = xm,
        Dm = "number" === typeof Am && Um.styleTextIds.has(Am);
      let Bm = null;
      for (const [Pm, Lm] of Object.entries(xm)) {
        const mm = WH(Lm, yH.has(Pm) || Dm && ("textContent" === Pm || "value" === Pm), Um);
        mm !== Lm && (Bm ??= {
          ...xm
        }, Bm[Pm] = mm)
      }
      return null !== (dm = Bm) && void 0 !== dm ? dm : xm
    }
    const OH = "brv-styles",
      fH = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      GH = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${fH.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class wH {
      static create(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        if (!Hm.some((mm => mm.type === zm.d.FullSnapshot))) return null;
        const Pm = function(mm, Hm) {
          const Um = {
            sheets: VH(mm),
            styleTextIds: zH(mm),
            pointer: Hm
          };
          return mm.map((mm => {
            if (mm.type !== zm.d.FullSnapshot && mm.type !== zm.d.IncrementalSnapshot) return mm;
            const Hm = WH(mm.data, !1, Um);
            return Hm === mm.data ? mm : {
              ...mm,
              data: Hm
            }
          }))
        }(function(mm, Hm) {
          const Um = {
            hosts: Hm,
            styleTextIds: zH(mm)
          };
          return mm.map((mm => mm.type === zm.d.Meta ? mm : {
            ...mm,
            data: nH("data", mm.data, Um)
          }))
        }(Hm, Am), Um);
        return new wH(mm, Pm, dm, xm, Dm, Bm)
      }
      constructor(mm, Hm, Um, dm, xm, Am) {
        var Dm, Bm, Pm, Lm;
        this.domClock = Um, this.canvasSelectors = dm, this.videoLayer = xm, this.replayer = void 0, this.pausedAnimations = new kH, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Dm = null === (Bm = Hm[0]) || void 0 === Bm ? void 0 : Bm.timestamp) && void 0 !== Dm ? Dm : 0, this.lastDomMs = null !== (Pm = null === (Lm = Hm.at(-1)) || void 0 === Lm ? void 0 : Lm.timestamp) && void 0 !== Pm ? Pm : 0, this.replayer = new zm.m(Hm, {
          root: mm,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: fH
        }), this.replayer.on("resize", (mm => {
          const {
            width: Hm,
            height: Um
          } = mm;
          Am({
            width: Hm,
            height: Um
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(mm, Hm) {
        const Um = this.domOffsetAt(mm);
        Hm ? this.replayer.play(Um) : this.replayer.pause(Um), this.lastDomCheckMs = performance.now()
      }
      update(mm, Hm, Um) {
        Um - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Um, this.placeVideoOverCanvas()), Hm && Um - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Um, this.checkDrift(mm))
      }
      setSpeed(mm) {
        this.replayer.setConfig({
          speed: mm
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(mm) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(mm)) - this.firstDomMs)
      }
      checkDrift(mm) {
        const Hm = this.domOffsetAt(mm);
        Hm >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Hm) > 400 && this.replayer.play(Hm)
      }
      placeVideoOverCanvas() {
        const mm = this.replayer.iframe.contentDocument,
          Hm = null === mm ? null : function(mm, Hm) {
            for (const Um of Hm) {
              const Hm = mm.querySelector(Um);
              if (null !== Hm) return Hm
            }
            return null
          }(mm, this.canvasSelectors),
          Um = this.videoLayer.element;
        null !== Hm ? (Um.previousSibling !== Hm && Hm.after(Um), Um.style.display = "", Um.style.left = `${Hm.offsetLeft}px`, Um.style.top = `${Hm.offsetTop}px`, Um.style.width = `${Hm.offsetWidth}px`, Um.style.height = `${Hm.offsetHeight}px`) : Um.style.display = "none"
      }
    }
    const YH = {
      width: 1280,
      height: 720
    };
    class iH {
      constructor(mm, Hm) {
        this.root = mm, this.onViewportChanged = Hm, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", mm.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(mm)
      }
      setViewport(mm) {
        var Hm;
        null === mm || mm.width <= 0 || mm.height <= 0 || mm.width === (null === (Hm = this.viewport) || void 0 === Hm ? void 0 : Hm.width) && mm.height === this.viewport.height || (this.viewport = mm, this.element.style.width = `${mm.width}px`, this.element.style.height = `${mm.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var mm;
        const Hm = null !== (mm = this.viewport) && void 0 !== mm ? mm : YH,
          Um = this.root.getBoundingClientRect(),
          dm = Math.min(Um.width / Hm.width, Um.height / Hm.height),
          xm = (Um.width - Hm.width * dm) / 2,
          Am = (Um.height - Hm.height * dm) / 2;
        this.element.style.transform = `translate(${xm}px, ${Am}px) scale(${dm})`
      }
    }
    class mU {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dH;
        this.urls = void 0, this.urls = new AH(mm, "video URLs", Hm, Um)
      }
      reset(mm) {
        this.urls.reset(mm.flatMap((mm => {
          var Hm;
          return null !== (Hm = function(mm) {
            return "url" in mm ? null === mm.url ? null : {
              sequence: mm.sequence,
              url: mm.url
            } : void 0 === mm.partUrls ? null : {
              sequence: mm.sequence,
              partUrls: mm.partUrls
            }
          }(mm)) && void 0 !== Hm ? Hm : []
        })))
      }
      get(mm) {
        return this.urls.get(mm)
      }
      update(mm, Hm, Um) {
        this.urls.request(function(mm, Hm, Um, dm) {
          return mm.filter((mm => mm.endMs > Hm && mm.startMs < Hm + Um && dm(mm.sequence))).map((mm => mm.sequence))
        }(mm, Hm, 12e4 * Math.max(1, Um), (mm => this.urls.needs(mm))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function HU(mm, Hm, Um) {
      const dm = [];
      let xm = mm.length,
        Am = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, mm.length)
      }, (() => (async () => {
        for (; Am < xm;) {
          const Bm = Am++;
          try {
            dm[Bm] = await Hm(mm[Bm], Um)
          } catch (Dm) {
            if (Um.aborted) throw Dm;
            console.warn(`Replay video part ${Bm} failed to load; playing the parts before it.`, Dm), xm = Math.min(xm, Bm)
          }
        }
      })()))), dm.slice(0, xm)
    }

    function UU(mm) {
      const Hm = [];
      let Um = 0;
      for (const Fm of mm) Hm.push(Um), Um += Fm.byteLength;
      let dm = 0;
      const xm = Um => {
          for (; Hm[dm] > Um;) dm--;
          for (; dm + 1 < Hm.length && Hm[dm + 1] <= Um;) dm++;
          return mm[dm][Um - Hm[dm]]
        },
        Am = mm => xm(mm) * 2 ** 24 + 65536 * xm(mm + 1) + 256 * xm(mm + 2) + xm(mm + 3);
      let Dm = 0,
        Bm = !1,
        Pm = !1,
        Lm = 0;
      for (; Dm + 8 <= Um;) {
        const mm = String.fromCharCode(xm(Dm + 4), xm(Dm + 5), xm(Dm + 6), xm(Dm + 7));
        let Hm = Am(Dm);
        if (1 === Hm) {
          if (Dm + 16 > Um) break;
          Hm = Am(Dm + 8) * 2 ** 32 + Am(Dm + 12)
        } else 0 === Hm && (Hm = Um - Dm);
        if (Hm < 8 || Dm + Hm > Um) break;
        Dm += Hm, "moov" === mm ? Bm = !0 : "moof" === mm ? Pm = !0 : "mdat" === mm && Pm ? (Pm = !1, Lm = Dm) : !Pm && Lm > 0 && (Lm = Dm)
      }
      return Bm && Lm > 0 ? Lm : null
    }
    async function dU(mm, Hm) {
      const Um = await fetch(mm, {
        signal: Hm
      });
      if (!Um.ok) throw new Error(`HTTP ${Um.status}`);
      return Um.arrayBuffer()
    }
    class xU {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = mm, this.capacity = Hm, this.blobs = new Map
      }
      get(mm, Hm) {
        const Um = AU(mm, Hm),
          dm = this.blobs.get(Um);
        return void 0 === dm ? null : (this.remember(Um, dm), dm)
      }
      async load(mm, Hm, Um) {
        const dm = await HU(Hm, this.fetchPart, Um),
          xm = function(mm) {
            const Hm = mm.map((mm => new Uint8Array(mm))),
              Um = UU(Hm);
            return null === Um ? null : new Blob(function(mm, Hm) {
              const Um = [];
              let dm = Hm;
              for (const xm of mm) {
                if (dm <= 0) break;
                Um.push(xm.byteLength <= dm ? xm : xm.subarray(0, dm)), dm -= xm.byteLength
              }
              return Um
            }(Hm, Um), {
              type: "video/mp4"
            })
          }(dm);
        return null !== xm && dm.length === Hm.length && this.remember(AU(mm, Hm.length), xm), xm
      }
      remember(mm, Hm) {
        this.blobs.delete(mm), this.blobs.set(mm, Hm), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function AU(mm, Hm) {
      return `${mm}/${Hm}`
    }

    function DU(mm) {
      const Hm = function(mm) {
        return mm.map(((Hm, Um) => {
          const dm = mm[Um + 1];
          return void 0 === dm ? Hm.endMs : Math.min(Hm.endMs, dm.startMs)
        }))
      }(mm);
      return mm.map(((mm, Um) => ({
        ...mm,
        endMs: Hm[Um]
      }))).filter((mm => mm.endMs > mm.startMs))
    }

    function BU(mm, Hm) {
      let Um = 0,
        dm = mm.length - 1;
      for (; Um <= dm;) {
        const xm = Um + dm >> 1,
          Am = mm[xm];
        if (Hm < Am.startMs) dm = xm - 1;
        else {
          if (!(Hm >= Am.endMs)) return Am;
          Um = xm + 1
        }
      }
      return null
    }

    function PU(mm, Hm) {
      return (Hm - mm.startMs) / 1e3
    }

    function LU(mm) {
      return Math.max(.4, .1 * mm)
    }

    function FU(mm) {
      return Math.max(.0625, Math.min(16, mm))
    }
    class hU {
      constructor(mm, Hm, Um, dm, xm, Am, Dm) {
        this.still = Hm, this.clock = Um, this.frameDurationS = dm, this.wallNowMs = xm, this.onLoadFailed = Dm, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new xU, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = DU(mm), this.segmentUrls = new mU(Am), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(mm) {
        var Hm, Um;
        const dm = null !== (Hm = null !== (Um = BU(this.segments, mm)) && void 0 !== Um ? Um : this.segments.find((Hm => Hm.startMs > mm))) && void 0 !== Hm ? Hm : this.segments.at(-1);
        return void 0 === dm ? null : {
          width: dm.width,
          height: dm.height
        }
      }
      failedAt(mm) {
        const Hm = BU(this.segments, mm);
        return null !== Hm && this.failed.has(Hm.sequence)
      }
      replaceSegments(mm, Hm) {
        for (const Um of this.slots.values()) this.release(Um);
        this.slots.clear(), this.failed.clear(), this.segments = DU(mm), this.segmentUrls.reset(this.segments), this.still = Hm
      }
      update(mm) {
        var Hm, Um;
        this.segmentUrls.update(this.segments, mm, this.clock.speed);
        const dm = BU(this.segments, mm),
          xm = function(mm, Hm) {
            const Um = mm.find((mm => mm.startMs > Hm));
            return void 0 === Um ? null : Um.startMs - Hm <= ("parts" in Um ? 15e3 : 8e3) ? Um : null
          }(this.segments, mm);
        this.evictExcept([dm, xm, null !== (Hm = null === (Um = this.shown) || void 0 === Um ? void 0 : Um.segment) && void 0 !== Hm ? Hm : null]), null !== xm && this.getSlot(xm), this.showStill(null === dm ? function(mm, Hm, Um) {
          if (null === Hm) return null;
          const dm = mm.at(-1);
          return void 0 === dm ? Um >= Hm.atMs - 1e4 ? Hm : null : Um >= dm.endMs && Math.abs(Hm.atMs - dm.endMs) <= 1e4 ? Hm : null
        }(this.segments, this.still, mm) : null);
        const Am = null === dm ? null : this.getSlot(dm);
        if (null !== Am) {
          this.sync(Am, PU(Am.segment, mm)), Am.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Am.video.seeking && this.show(Am);
          for (const mm of this.slots.values()) mm === Am || mm.video.paused || mm.video.pause()
        } else {
          null === dm && this.show(null);
          for (const mm of this.slots.values()) mm.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: mm,
          sumAbsDriftMs: Hm,
          maxAbsDriftMs: Um,
          withinOneFrame: dm,
          seeks: xm
        } = this.stats;
        return {
          frames: mm,
          meanAbsDriftMs: 0 === mm ? 0 : Hm / mm,
          maxAbsDriftMs: Um,
          withinOneFrame: 0 === mm ? 1 : dm / mm,
          seeks: xm
        }
      }
      resetSyncStats() {
        this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }
      }
      noteClockJump() {
        this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
      }
      destroy() {
        for (const mm of this.slots.values()) this.release(mm);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(mm, Hm) {
        const {
          video: Um
        } = mm;
        if (Um.seeking) return;
        const {
          playing: dm,
          speed: xm
        } = this.clock, Am = dm && xm < 16, Dm = function(mm) {
          let {
            targetS: Hm,
            currentS: Um,
            playing: dm,
            speed: xm,
            frameDurationS: Am
          } = mm;
          const Dm = Um - Hm;
          if (!dm) return Math.abs(Dm) > Am / 2 ? {
            kind: "seek",
            mediaTimeS: Hm
          } : {
            kind: "none"
          };
          if (Math.abs(Dm) > LU(xm)) return {
            kind: "seek",
            mediaTimeS: Hm
          };
          if (Math.abs(Dm) < Am / 4) return {
            kind: "rate",
            playbackRate: FU(xm)
          };
          const Bm = xm - Dm / .5;
          return {
            kind: "rate",
            playbackRate: FU(Math.max(.5 * xm, Math.min(1.5 * xm, Bm)))
          }
        }({
          targetS: Hm,
          currentS: Um.currentTime,
          playing: Am,
          speed: xm,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Dm.kind) {
          const Hm = this.seekLatencyS * xm,
            Bm = dm ? Am ? Math.min(Hm, LU(xm) / 2) : Hm : 0;
          mm.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Am && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Um.currentTime = Math.max(0, Dm.mediaTimeS + Bm)
        } else "rate" === Dm.kind && Math.abs(Um.playbackRate - Dm.playbackRate) > .001 && (Um.playbackRate = Dm.playbackRate);
        Am && Um.paused && Um.currentTime < Um.duration ? (Um.playbackRate = FU(xm), Um.play().catch((mm => {
          console.warn("Replay video refused to play.", mm)
        }))) : Am || Um.paused || Um.pause()
      }
      getSlot(mm) {
        const Hm = this.slots.get(mm.sequence);
        if (void 0 !== Hm) return Hm;
        const Um = "parts" in mm ? this.blobs.get(mm.sequence, mm.parts) : null,
          dm = null === Um ? this.segmentUrls.get(mm.sequence) : null;
        if ("pending" === dm) return null;
        if ("failed" === dm) return this.failed.has(mm.sequence) || (console.error(`Replay video segment ${mm.sequence} has no URLs to load.`), this.markFailed(mm)), null;
        const xm = document.createElement("video");
        xm.className = "brv-video", xm.muted = !0, xm.playsInline = !0, xm.preload = "auto", xm.disablePictureInPicture = !0;
        const Am = {
          segment: mm,
          video: xm,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Um ? this.playBlob(Am, Um) : null !== dm && ("url" in dm ? xm.src = dm.url : this.loadParts(Am, dm.partUrls)), xm.addEventListener("seeked", (() => {
          if (null !== Am.seekStartedWallMs) {
            const mm = (this.wallNowMs() - Am.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, mm), Am.seekStartedWallMs = null
          }
        })), xm.addEventListener("loadeddata", (() => {
          this.slots.get(mm.sequence) === Am && this.failed.delete(mm.sequence)
        })), xm.addEventListener("error", (() => {
          this.slots.get(mm.sequence) === Am && (console.error(`Replay video segment ${mm.sequence} failed to load.`, xm.error), this.markFailed(mm))
        })), this.watchFrames(Am), this.element.appendChild(xm), this.slots.set(mm.sequence, Am), Am
      }
      loadParts(mm, Hm) {
        this.blobs.load(mm.segment.sequence, Hm, mm.abort.signal).then((Hm => {
          if (this.slots.get(mm.segment.sequence) === mm) return null === Hm ? (console.error(`Replay video segment ${mm.segment.sequence} has no playable parts.`), void this.markFailed(mm.segment)) : void this.playBlob(mm, Hm)
        }), (Hm => {
          this.slots.get(mm.segment.sequence) === mm && (console.error(`Replay video segment ${mm.segment.sequence} failed to load.`, Hm), this.markFailed(mm.segment))
        }))
      }
      playBlob(mm, Hm) {
        mm.objectUrl = URL.createObjectURL(Hm), mm.video.src = mm.objectUrl
      }
      markFailed(mm) {
        this.failed.add(mm.sequence), this.onLoadFailed()
      }
      showStill(mm) {
        const Hm = null !== mm && mm.url !== this.failedStillUrl ? mm : null;
        null !== Hm && this.stillImage.getAttribute("src") !== Hm.url && (this.stillImage.src = Hm.url);
        const Um = null !== Hm && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Um !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Um), this.stillShown = Um)
      }
      show(mm) {
        var Hm;
        this.shown !== mm && (null === (Hm = this.shown) || void 0 === Hm || Hm.video.classList.remove("brv-video-shown"), null === mm || void 0 === mm || mm.video.classList.add("brv-video-shown"), this.shown = mm)
      }
      evictExcept(mm) {
        for (const [Hm, Um] of this.slots) mm.includes(Um.segment) || (this.release(Um), this.slots.delete(Hm))
      }
      release(mm) {
        this.shown === mm && (this.shown = null), mm.abort.abort(), mm.video.pause(), mm.video.removeAttribute("src"), mm.video.load(), mm.video.remove(), null !== mm.objectUrl && URL.revokeObjectURL(mm.objectUrl)
      }
      watchFrames(mm) {
        const {
          video: Hm
        } = mm;
        if ("function" !== typeof Hm.requestVideoFrameCallback) return;
        const Um = (dm, xm) => {
          if (!this.slots.has(mm.segment.sequence)) return;
          const Am = Hm.ownerDocument.defaultView,
            Dm = null === Am ? 0 : Am.performance.timeOrigin - performance.timeOrigin,
            Bm = PU(mm.segment, this.clock.timeAtWall(xm.expectedDisplayTime + Dm)),
            Pm = this.lastPresented,
            Lm = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Pm && Pm.slot === mm && Lm && this.clock.playing && xm.mediaTime > Pm.mediaTimeS) {
            const mm = Math.abs(function(mm, Hm, Um) {
              return Um < mm ? 1e3 * (Um - mm) : 1e3 * Math.max(0, Um - Hm)
            }(Pm.mediaTimeS, xm.mediaTime, Pm.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += mm, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, mm), mm <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: mm,
            mediaTimeS: xm.mediaTime,
            clockMediaTimeS: Bm
          }, Hm.requestVideoFrameCallback(Um)
        };
        Hm.requestVideoFrameCallback(Um)
      }
    }
    const bU = 1 / 30,
      aU = ["#noa-canvas", "#noa-container"];
    class kU {
      constructor(mm, Hm) {
        var Um, dm, xm, Am, Dm, Bm, Pm, Lm;
        let Fm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Rb = () => {
          this.frame = requestAnimationFrame(this.Rb);
          const mm = performance.now();
          this.applySkips();
          const Hm = this.clock.timeMs();
          this.annotations.update(Hm, this.clock.speed), this.videoLayer.update(Hm), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Hm)) : this.domLayer.update(Hm, this.clock.playing, mm);
          const Um = this.getState();
          (null === this.lastState || function(mm, Hm) {
            return Object.keys(mm).some((Um => "positionMs" === Um ? Math.floor(mm.positionMs / 1e3) !== Math.floor(Hm.positionMs / 1e3) : mm[Um] !== Hm[Um]))
          }(Um, this.lastState)) && this.emitState(Um)
        };
        const hm = () => performance.now();
        this.lowFps = null !== (Um = Fm.lowFps) && void 0 !== Um ? Um : 25;
        const bm = new gm(Hm.domEvents);
        this.timeline = new um(Hm.windows.length > 0 ? Hm.windows : [em(Hm, bm)]), this.chapters = [...Hm.chapters].sort(((mm, Hm) => mm.startMs - Hm.startMs)), this.annotations = new bH(Hm, bm, this.timeline, {
          inactivityThresholdMs: null !== (dm = Fm.inactivityThresholdMs) && void 0 !== dm ? dm : 1e4,
          loadTelemetryChunk: null !== (xm = Fm.loadTelemetryChunk) && void 0 !== xm ? xm : null,
          telemetryUrls: null !== (Am = Fm.telemetryUrls) && void 0 !== Am ? Am : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new xH(null !== (Dm = Fm.refreshUrls) && void 0 !== Dm ? Dm : null, (mm => {
          this.videoLayer.replaceSegments(Tm(mm.videoSegments), mm.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(mm.telemetryChunks)
        })), this.clock = new Sm(this.timeline.startMs, hm), this.stage = new iH(mm, (() => {
          var mm;
          null === (mm = this.domLayer) || void 0 === mm || mm.invalidateCanvasRect()
        })), this.videoLayer = new hU(Tm(Hm.videoSegments), Hm.still, this.clock, bU, hm, null !== (Bm = Fm.segmentUrls) && void 0 !== Bm ? Bm : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = wH.create(this.stage.element, Hm.domEvents, Hm.recordedPointer, bm, null !== (Pm = Fm.canvasSelectors) && void 0 !== Pm ? Pm : aU, null !== (Lm = Fm.resourceHosts) && void 0 !== Lm ? Lm : [], this.videoLayer, (mm => {
          this.stage.setViewport(mm)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Rb()
      }
      get markers() {
        return this.annotations.markers
      }
      get inactiveRanges() {
        return this.annotations.inactiveRanges
      }
      get videoGaps() {
        return this.annotations.videoGaps
      }
      get frames() {
        return this.annotations.frames
      }
      get input() {
        return this.annotations.input
      }
      subscribe(mm) {
        return this.listeners.add(mm), mm(this.getState()), () => {
          this.listeners.delete(mm)
        }
      }
      getState() {
        const mm = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(mm),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(mm),
          telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
        }
      }
      getPositionMs() {
        return this.timeline.toPosition(this.clock.timeMs())
      }
      getSyncStats() {
        return this.videoLayer.getSyncStats()
      }
      resetSyncStats() {
        this.videoLayer.resetSyncStats()
      }
      play() {
        this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
      }
      pause() {
        this.clock.pause(), this.syncDom(), this.emit()
      }
      togglePlay() {
        this.clock.playing ? this.pause() : this.play()
      }
      seekToPosition(mm) {
        this.seekToTime(this.timeline.toTime(mm))
      }
      seekBy(mm) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + mm)
      }
      stepFrame(mm) {
        this.clock.pause(), this.seekBy(mm * bU * 1e3)
      }
      setSpeed(mm) {
        var Hm;
        this.clock.setSpeed(mm), null === (Hm = this.domLayer) || void 0 === Hm || Hm.setSpeed(mm), this.emit()
      }
      setSkipInactive(mm) {
        this.skipInactive = mm, this.emit()
      }
      goToChapter(mm) {
        const Hm = this.clock.timeMs(),
          Um = 1 === mm ? this.chapters.find((mm => mm.startMs > Hm + 500)) : this.chapters.findLast((mm => mm.startMs < Hm - 2e3));
        void 0 !== Um && this.seekToTime(Um.startMs)
      }
      destroy() {
        var mm;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (mm = this.domLayer) || void 0 === mm || mm.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(mm) {
        return this.annotations.isHiddenAt(mm) ? "tabHidden" : this.videoLayer.failedAt(mm) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(mm) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var mm;
        if (!this.clock.playing) return;
        const Hm = this.clock.timeMs(),
          Um = this.timeline.nextPlayableTime(Hm);
        if (null === Um) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const dm = this.skipInactive ? this.annotations.inactiveRanges.find((mm => Um >= mm.startMs && Um < mm.endMs - 500)) : void 0,
          xm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.endMs) && void 0 !== mm ? mm : Um;
        xm !== Hm && this.seekToTime(xm)
      }
      seekToTime(mm) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, mm))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var mm;
        null === (mm = this.domLayer) || void 0 === mm || mm.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(mm) {
        this.lastState = mm;
        for (const Hm of this.listeners) Hm(mm)
      }
    }
    const RU = 2500,
      lU = 5;

    function IU(mm) {
      let {
        label: Hm,
        held: Um,
        wide: dm = !1
      } = mm;
      return (0, lm.jsx)("span", {
        className: `brv-key${Um?" brv-key-held":""}${dm?" brv-key-wide":""}`,
        children: Hm
      })
    }
    const NU = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function sU(mm) {
      const [Hm, Um] = (0, dm.useState)({
        bits: 0,
        presses: []
      });
      return (0, dm.useEffect)((() => {
        let Hm = 0,
          dm = "";
        const xm = () => {
          Hm = requestAnimationFrame(xm);
          const Am = mm.timeline.toTime(mm.getPositionMs()),
            {
              actions: Dm,
              keys: Bm
            } = mm.input,
            bm = function(mm, Hm) {
              const Um = Lm(mm, Hm);
              return Um < 0 ? 0 : mm[Um].bits
            }(Dm, Am),
            am = function(mm, Hm, Um, dm) {
              const xm = Math.floor(Hm / Um) * Um,
                Am = new Map;
              for (let Dm = Lm(mm, xm + Um); Dm >= 0 && mm[Dm].atMs >= xm; Dm--) {
                const Hm = mm[Dm];
                if (!Hm.down || !Hm.inPlay || Hm.atMs === xm + Um) continue;
                const dm = {
                    code: Hm.code,
                    unbound: Pm(Hm)
                  },
                  Bm = Fm(dm),
                  Lm = Am.get(Bm);
                void 0 === Lm ? Am.set(Bm, {
                  key: dm,
                  presses: 1
                }) : Lm.presses++
              }
              return [...Am].sort(((mm, Hm) => hm([mm[0], mm[1].presses], [Hm[0], Hm[1].presses]))).slice(0, dm).map((mm => {
                let [, {
                  key: Hm
                }] = mm;
                return Hm
              }))
            }(Bm, Am, RU, lU),
            km = `${bm};${am.map((mm=>Fm(mm))).join(",")}`;
          km !== dm && (dm = km, Um({
            bits: bm,
            presses: am
          }))
        };
        return xm(), () => {
          cancelAnimationFrame(Hm)
        }
      }), [mm]), Hm
    }

    function pU(mm) {
      let {
        controller: Hm,
        labels: Um
      } = mm;
      const {
        bits: dm,
        presses: xm
      } = sU(Hm), Am = mm => function(mm, Hm) {
        return 0 !== (mm & 1 << Dm.indexOf(Hm))
      }(dm, mm);
      return (0, lm.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, lm.jsx)("div", {
          className: "brv-input-slot",
          children: xm.map((mm => {
            const Hm = am(mm.code);
            return (0, lm.jsx)("span", {
              className: mm.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: mm.unbound ? Um.unboundKey(Hm) : Hm
            }, Fm(mm))
          }))
        }), (0, lm.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, lm.jsxs)("div", {
            className: "brv-keys",
            children: [(0, lm.jsx)("div", {
              className: "brv-keys-row",
              children: (0, lm.jsx)(IU, {
                label: "W",
                held: Am("forward")
              })
            }), (0, lm.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, lm.jsx)(IU, {
                label: "A",
                held: Am("left")
              }), (0, lm.jsx)(IU, {
                label: "S",
                held: Am("backward")
              }), (0, lm.jsx)(IU, {
                label: "D",
                held: Am("right")
              })]
            }), (0, lm.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, lm.jsx)(IU, {
                label: "Shift",
                held: Am("sprint")
              }), (0, lm.jsx)(IU, {
                label: "Ctrl",
                held: Am("crouch")
              }), (0, lm.jsx)(IU, {
                label: "Space",
                held: Am("jump"),
                wide: !0
              })]
            })]
          }), (0, lm.jsx)("div", {
            className: "brv-mouse",
            children: NU.map((mm => {
              let {
                action: Hm,
                className: Um
              } = mm;
              return (0, lm.jsx)("span", {
                className: `${Um}${Am(Hm)?" brv-key-held":""}`
              }, Hm)
            }))
          })]
        })]
      })
    }
    const MU = {
      play: "Play (space)",
      pause: "Pause (space)",
      speed: "Playback speed",
      skipInactive: "Skip idle",
      fullscreen: "Fullscreen (F)",
      tabHidden: "They switched to another tab.",
      videoFailed: "The video couldn't load.",
      nothingToShow: "Nothing was recorded here.",
      videoGap: "The game's video wasn't recorded here.",
      error: "Error",
      graphicsCrash: "The game's graphics crashed",
      death: "Died",
      fps: mm => `${mm} FPS`,
      keys: "Keys",
      unboundKey: mm => `${mm} does nothing here`,
      unboundKeys: mm => `${mm} did nothing`
    };

    function KU(mm) {
      let {
        path: Hm
      } = mm;
      return (0, lm.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, lm.jsx)("path", {
          d: Hm
        })
      })
    }
    const QU = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function qU(mm) {
      let {
        label: Hm,
        onClick: Um,
        children: dm
      } = mm;
      return (0, lm.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Hm,
        "aria-label": Hm,
        onClick: Um,
        children: dm
      })
    }

    function cU(mm) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === mm ? document.exitFullscreen() : mm.requestFullscreen()).catch((mm => {
        console.warn("Couldn't toggle fullscreen.", mm)
      }))
    }

    function vU(mm) {
      let {
        data: Hm,
        className: Um,
        autoPlay: xm = !1,
        options: Am,
        labels: Dm = MU,
        onController: Bm
      } = mm;
      const Pm = (0, dm.useRef)(null),
        Lm = (0, dm.useRef)(null),
        Fm = (0, dm.useRef)(Am);
      Fm.current = Am;
      const hm = (0, dm.useRef)(xm);
      hm.current = xm;
      const bm = (0, dm.useRef)(Bm);
      bm.current = Bm;
      const [am, km] = (0, dm.useState)(null), [Rm, Im] = (0, dm.useState)(null), [sm, pm] = (0, dm.useState)(!0), Mm = () => {
        pm((mm => !mm))
      };
      (0, dm.useEffect)((() => {
        var mm;
        ! function(mm) {
          if (null !== mm.getElementById(OH)) return;
          const Hm = mm.createElement("style");
          Hm.id = OH, Hm.textContent = GH, mm.head.appendChild(Hm)
        }(document);
        const Um = new kU(Pm.current, Hm, Fm.current),
          dm = Um.subscribe(Im);
        return km(Um), null === (mm = bm.current) || void 0 === mm || mm.call(bm, Um), hm.current && Um.play(), Lm.current.focus({
          preventScroll: !0
        }), () => {
          var mm;
          dm(), Um.destroy(), null === (mm = bm.current) || void 0 === mm || mm.call(bm, null)
        }
      }), [Hm]);
      const Qm = null !== am && am.input.inputRecorded,
        qm = null === am || null === Rm ? void 0 : am.chapters.findLast((mm => am.timeline.toPosition(mm.startMs) <= Rm.positionMs));
      return (0, lm.jsxs)("div", {
        ref: Lm,
        className: void 0 === Um ? "brv-player" : `brv-player ${Um}`,
        tabIndex: 0,
        onKeyDown: mm => {
          if (mm.target instanceof HTMLSelectElement) return;
          if (" " === mm.key && mm.target !== mm.currentTarget && mm.target instanceof HTMLButtonElement) return;
          const Hm = function(mm) {
            let {
              key: Hm,
              shiftKey: Um,
              ctrlKey: dm,
              metaKey: xm,
              altKey: Am
            } = mm;
            if (dm || xm || Am) return null;
            const Dm = Number(Hm) - 1;
            if (/^[1-9]$/.test(Hm) && Dm < om.length) return {
              type: "setSpeed",
              speed: om[Dm]
            };
            switch (Hm.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Um ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Um ? 1e3 : 5e3
                };
              case "j":
                return {
                  type: "seekBy", deltaMs: -1e4
                };
              case "l":
                return {
                  type: "seekBy", deltaMs: 1e4
                };
              case ",":
                return {
                  type: "stepFrame", direction: -1
                };
              case ".":
                return {
                  type: "stepFrame", direction: 1
                };
              case "n":
                return {
                  type: "chapter", direction: Um ? -1 : 1
                };
              case "s":
                return {
                  type: "toggleSkipInactive"
                };
              case "f":
                return {
                  type: "toggleFullscreen"
                };
              case "i":
                return {
                  type: "toggleKeys"
                };
              default:
                return null
            }
          }(mm);
          null !== Hm && null !== am && null !== Rm && (mm.preventDefault(), function(mm, Hm, Um, dm) {
            switch (Hm.type) {
              case "togglePlay":
                mm.togglePlay();
                break;
              case "seekBy":
                mm.seekBy(Hm.deltaMs);
                break;
              case "stepFrame":
                mm.stepFrame(Hm.direction);
                break;
              case "setSpeed":
                mm.setSpeed(Hm.speed);
                break;
              case "chapter":
                mm.goToChapter(Hm.direction);
                break;
              case "toggleSkipInactive":
                mm.setSkipInactive(!Um.skipInactive);
                break;
              case "toggleFullscreen":
                cU(dm.root);
                break;
              case "toggleKeys":
                dm.toggleKeys()
            }
          }(am, Hm, Rm, {
            root: mm.currentTarget,
            toggleKeys: Mm
          }))
        },
        children: [(0, lm.jsxs)("div", {
          ref: Pm,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === am || void 0 === am || am.togglePlay()
          },
          children: [null !== Rm && null !== Rm.notice && (0, lm.jsx)("div", {
            className: "brv-overlay",
            children: Dm[Rm.notice]
          }), null !== am && sm && Qm && (0, lm.jsx)(pU, {
            controller: am,
            labels: Dm
          })]
        }), null !== am && null !== Rm && (0, lm.jsxs)(lm.Fragment, {
          children: [(0, lm.jsx)(Km, {
            controller: am,
            frames: am.frames,
            input: am.input,
            markers: am.markers,
            inactiveRanges: am.inactiveRanges,
            videoGaps: am.videoGaps,
            labels: Dm
          }), am.chapters.length > 1 && (0, lm.jsx)("div", {
            className: "brv-chapters",
            children: am.chapters.map((mm => (0, lm.jsxs)("button", {
              type: "button",
              className: mm === qm ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                am.seekToPosition(am.timeline.toPosition(mm.startMs))
              },
              children: [mm.label, " \xb7 ", Nm(mm.endMs - mm.startMs)]
            }, mm.startMs)))
          }), (0, lm.jsxs)("div", {
            className: "brv-controls",
            children: [(0, lm.jsx)(qU, {
              label: Rm.playing ? Dm.pause : Dm.play,
              onClick: () => {
                am.togglePlay()
              },
              children: (0, lm.jsx)(KU, {
                path: Rm.playing ? QU.pause : QU.play
              })
            }), (0, lm.jsxs)("span", {
              className: "brv-time",
              children: [Nm(Rm.positionMs), " / ", Nm(Rm.durationMs)]
            }), (0, lm.jsx)("select", {
              className: "brv-speed",
              value: Rm.speed,
              title: `${Dm.speed} (1-${om.length})`,
              "aria-label": Dm.speed,
              onChange: mm => {
                am.setSpeed(Number(mm.target.value))
              },
              children: om.map((mm => (0, lm.jsxs)("option", {
                value: mm,
                children: [mm, "x"]
              }, mm)))
            }), (0, lm.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Rm.skipInactive,
              title: `${Dm.skipInactive} (S)`,
              onClick: () => {
                am.setSkipInactive(!Rm.skipInactive)
              },
              children: [(0, lm.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Dm.skipInactive]
            }), Qm && (0, lm.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": sm,
              title: `${Dm.keys} (I)`,
              onClick: Mm,
              children: [(0, lm.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Dm.keys]
            }), document.fullscreenEnabled && (0, lm.jsx)(qU, {
              label: Dm.fullscreen,
              onClick: () => {
                cU(Lm.current)
              },
              children: (0, lm.jsx)(KU, {
                path: QU.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var XU = Um(8844);
    const tU = ["bloxd.io", window.location.hostname];

    function jU(mm) {
      let {
        gameAnalyticsId: Hm,
        recordingId: Um,
        userContext: xm,
        autoPlay: Am
      } = mm;
      const {
        t: Dm
      } = (0, qm.I)(), [Bm, Pm] = (0, dm.useState)({
        status: "loading"
      }), [Lm, Fm] = (0, dm.useState)(0), hm = (0, dm.useMemo)((() => function(mm) {
        return {
          play: mm("studio:replayPlay"),
          pause: mm("studio:replayPause"),
          speed: mm("studio:replaySpeed"),
          skipInactive: mm("studio:replaySkipIdle"),
          fullscreen: mm("studio:replayFullscreen"),
          tabHidden: mm("studio:replayTabHidden"),
          videoFailed: mm("studio:replayVideoFailed"),
          nothingToShow: mm("studio:replayNothingToShow"),
          videoGap: mm("studio:replayVideoGap"),
          error: mm("general:error"),
          graphicsCrash: mm("studio:replayMarkerGraphicsCrash"),
          death: mm("studio:replayMarkerDeath"),
          fps: Hm => mm("studio:replayFps", {
            fps: Hm
          }),
          keys: mm("studio:replayKeys"),
          unboundKey: Hm => mm("studio:replayUnboundKey", {
            key: Hm
          }),
          unboundKeys: Hm => mm("studio:replayUnboundKeys", {
            keys: Hm
          })
        }
      }(Dm)), [Dm]), bm = (0, dm.useMemo)((() => ({
        resourceHosts: tU,
        loadTelemetryChunk: Zm.y,
        refreshUrls: async () => (0, Zm.v)(await XU.c.getReplay(xm, Hm, Um)),
        segmentUrls: {
          load: async mm => (await XU.c.getReplaySegmentUrls(xm, Hm, Um, mm, [])).videoSegments,
          maxSequences: nm.d
        },
        telemetryUrls: {
          load: async mm => (await XU.c.getReplaySegmentUrls(xm, Hm, Um, [], mm)).telemetrySegments,
          maxSequences: nm.k
        }
      })), [Hm, Um]);
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return Pm({
          status: "loading"
        }), (0, Zm.z)({
          getReplay: () => XU.c.getReplay(xm, Hm, Um),
          loadDomEvents: Zm.x,
          onPreparing: () => {
            Pm({
              status: "preparing"
            })
          },
          wait: mm => new Promise((Hm => {
            setTimeout(Hm, mm)
          })),
          isCancelled: () => mm
        }).then((Hm => {
          if (!mm && null !== Hm) {
            const mm = (0, Zm.w)(Hm.replay, Hm.domEvents, (mm => Dm("studio:replayVisit", {
              number: mm
            })));
            Pm({
              status: "loaded",
              value: mm
            })
          }
        })).catch((Hm => {
          console.error("Failed to load studio replay", Hm), mm || Pm({
            status: "error",
            message: (0, Zm.s)(Hm, Dm("studio:replayLoadFailed"))
          })
        })), () => {
          mm = !0
        }
      }), [Hm, Um, Lm]), "loading" === Bm.status ? (0, lm.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, lm.jsx)(Xm.e, {})
      }) : "preparing" === Bm.status ? (0, lm.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, lm.jsx)(Xm.e, {}), Dm("studio:replayPreparing")]
      }) : "error" === Bm.status ? (0, lm.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Bm.message, (0, lm.jsx)(tm.X, {
          onClick: () => {
            Fm((mm => mm + 1))
          },
          children: Dm("general:tryAgain")
        })]
      }) : (0, lm.jsx)(vU, {
        className: "StudioReplayPlayer",
        data: Bm.value,
        labels: hm,
        options: bm,
        autoPlay: Am || Lm > 0
      })
    }

    function ZU(mm) {
      let {
        onPlay: Hm
      } = mm;
      const {
        t: Um
      } = (0, qm.I)();
      return (0, lm.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Um("general:play"),
        onClick: Hm,
        children: (0, lm.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, lm.jsx)(jm.d, {
            name: "play"
          })
        })
      })
    }
    var CU = Um(1544);
    const nU = Zm.R.replay,
      oU = Zm.R.filters,
      zU = Zm.R.endedAt,
      JU = {
        newPlayers: "studio:replaysFilterNewPlayers",
        quickQuits: "studio:replaysFilterQuickQuits",
        neverMoved: "studio:replaysFilterNeverMoved",
        leftAfterDying: "studio:replaysFilterLeftAfterDying",
        unboundKeys: "studio:replaysFilterUnboundKeys",
        lowFps: "studio:replaysFilterLowFps",
        mobile: "studio:replaysFilterMobile",
        chromebooks: "studio:replaysFilterChromebooks",
        errors: "studio:replaysFilterErrors"
      },
      uU = {
        mobile: "studio:replayTagMobile",
        tablet: "studio:replayTagTablet",
        chromebook: "studio:replayTagChromebook",
        newPlayer: "studio:replayTagNewPlayer",
        quickQuit: "studio:replayTagQuickQuit",
        neverMoved: "studio:replayTagNeverMoved",
        leftAfterDying: "studio:replayTagLeftAfterDying",
        unboundKeys: "studio:replayTagUnboundKeys",
        lowFps: "studio:replayTagLowFps",
        error: "studio:replayTagError"
      };

    function TU(mm) {
      let {
        item: Hm,
        selected: Um,
        onSelect: dm
      } = mm;
      const {
        t: xm
      } = (0, qm.I)(), Dm = (0, Zm.u)(Hm);
      return (0, lm.jsxs)("button", {
        type: "button",
        className: Am()("StudioReplayListItem", {
          StudioReplayListItemSelected: Um
        }),
        onClick: dm,
        children: [(0, lm.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, lm.jsx)("span", {
            children: (0, Zm.o)(Hm.startedAtMs)
          }), (0, lm.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Nm(Hm.inGameDurationMs)
          })]
        }), Dm.length > 0 && (0, lm.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Dm.map((mm => (0, lm.jsx)("span", {
            className: Am()("StudioReplayTag", `StudioReplayTag-${mm}`),
            children: xm(uU[mm])
          }, mm)))
        })]
      })
    }

    function eU(mm) {
      let {
        gameAnalyticsId: Hm,
        userContext: Um,
        availability: dm
      } = mm;
      const {
        t: xm
      } = (0, qm.I)();
      return "on" === dm ? (0, lm.jsx)(SU, {
        gameAnalyticsId: Hm,
        userContext: Um
      }) : "failed" === dm ? (0, lm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, lm.jsx)(jm.d, {
          name: "face-dizzy"
        }), xm("studio:replaysStartFailed"), (0, lm.jsx)(tm.X, {
          onClick: () => {
            Qm.b.startNow()
          },
          children: xm("general:tryAgain")
        })]
      }) : (0, lm.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, lm.jsx)(Xm.e, {})
      })
    }

    function SU(mm) {
      var Hm, Um;
      let {
        gameAnalyticsId: xm,
        userContext: Dm
      } = mm;
      const {
        t: Bm
      } = (0, qm.I)(), Pm = function(mm, Hm) {
        const {
          t: Um
        } = (0, qm.I)(), [xm, Am] = (0, dm.useState)({
          status: "loading"
        });
        return (0, dm.useEffect)((() => {
          let dm = !1;
          return Am({
            status: "loading"
          }), XU.c.listReplays(Hm, mm).then((mm => {
            dm || Am({
              status: "loaded",
              value: mm
            })
          })).catch((mm => {
            console.error("Failed to list studio replays", mm), dm || Am({
              status: "error",
              message: (0, Zm.s)(mm, Um("studio:replaysLoadFailed"))
            })
          })), () => {
            dm = !0
          }
        }), [mm]), xm
      }(xm, Dm), [Lm, Fm] = (0, cm.n)(), hm = (0, Zm.J)(Lm.get(oU)), bm = (0, Zm.H)(Lm.get(zU)), am = Lm.get(nU), km = "loaded" === Pm.status ? (0, Zm.e)(Pm.value.recordings, hm, bm) : [], Rm = "loaded" === Pm.status ? (0, Zm.T)(Pm.value.recordings, km, am) : [], Im = null !== (Hm = null !== am && void 0 !== am ? am : null === (Um = Rm[0]) || void 0 === Um ? void 0 : Um.recordingId) && void 0 !== Hm ? Hm : null, [Nm, sm] = (0, dm.useState)(am), [pm, Mm] = (0, dm.useState)(!1), Km = (0, dm.useRef)(null), Qm = (0, dm.useRef)(null !== am), nm = (0, dm.useRef)(null);

      function om(mm) {
        mm === Nm && mm === Im || (nm.current = null, Qm.current = !0, Mm(!0), sm(mm), Fm((Hm => {
          (0, cm.j)(Hm, nU, mm)
        }), {
          push: !0
        }))
      }

      function zm(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Im !== Nm && (nm.current = Im), Fm((Um => {
          (0, cm.j)(Um, nU, Im), (0, cm.j)(Um, oU, (0, Zm.k)(mm)), Hm && (0, cm.j)(Um, zU, null)
        }))
      }
      if ((0, dm.useEffect)((() => {
          null !== am && am !== nm.current && sm(am)
        }), [am]), (0, dm.useEffect)((() => {
          Qm.current && null !== Km.current && (Qm.current = !1, Km.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Nm, Pm.status]), "loading" === Pm.status) return (0, lm.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, lm.jsx)(Xm.e, {})
      });
      if ("error" === Pm.status) return (0, lm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, lm.jsx)(jm.d, {
          name: "face-dizzy"
        }), Pm.message]
      });
      const {
        recordings: Jm,
        dailyQuota: um
      } = Pm.value;
      if (0 === Jm.length) return (0, lm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, lm.jsx)(jm.d, {
          name: "video"
        }), Bm(0 === um ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Tm = Zm.N.filter((mm => Jm.some((Hm => (0, Zm.D)(Hm, mm))))),
        em = Im !== Nm;
      return (0, lm.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, lm.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== bm && (0, lm.jsxs)(tm.X, {
            active: !0,
            onClick: () => {
              zm(hm, !0)
            },
            children: [Bm("studio:replaysFilterEndedAt", {
              minutes: (0, Cm.v)(bm.minute, bm.orLonger ? bm.minute : 1 / 0)
            }), (0, lm.jsx)(jm.d, {
              name: "xmark"
            })]
          }), Tm.map((mm => (0, lm.jsx)(tm.X, {
            active: hm.includes(mm),
            onClick: () => {
              ! function(mm) {
                zm(hm.includes(mm) ? hm.filter((Hm => Hm !== mm)) : [...hm, mm])
              }(mm)
            },
            children: Bm(JU[mm])
          }, mm))), um > 0 && (0, lm.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Bm("studio:replaysQuota", {
              count: um
            })
          })]
        }), (0, lm.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, lm.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === km.length && (0, lm.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Bm("studio:replaysNoMatch"), (0, lm.jsx)(tm.X, {
                onClick: () => {
                  zm([], !0)
                },
                children: Bm("studio:replaysClearFilters")
              })]
            }), Rm.map((mm => (0, lm.jsx)(TU, {
              item: mm,
              selected: mm.recordingId === Im,
              onSelect: () => {
                om(mm.recordingId)
              }
            }, mm.recordingId)))]
          }), null !== Im && (0, lm.jsxs)(CU.d, {
            level: 2,
            surface: "page",
            ref: Km,
            className: Am()("StudioReplayViewer", {
              StudioReplayViewerWaiting: em
            }),
            children: [!em && (0, lm.jsx)(jU, {
              gameAnalyticsId: xm,
              recordingId: Im,
              userContext: Dm,
              autoPlay: pm
            }, Im), em && (0, lm.jsx)(ZU, {
              onPlay: () => {
                om(Im)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);