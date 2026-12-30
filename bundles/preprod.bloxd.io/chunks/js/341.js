export const id = 341;
export const ids = [341];
export const modules = {
  44276: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => EQ
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm);
    const nm = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      gm = 3e3;

    function Ym(mm) {
      return mm.down && mm.inPlay && !mm.bound
    }

    function cm(mm, xm) {
      let Qm = 0,
        am = mm.length;
      for (; Qm < am;) {
        const Xm = Qm + am >> 1;
        mm[Xm].atMs <= xm ? Qm = Xm + 1 : am = Xm
      }
      return Qm - 1
    }

    function Km(mm) {
      let {
        code: xm,
        unbound: Qm
      } = mm;
      return `${xm}:${Qm}`
    }

    function ym(mm, xm) {
      return xm[1] - mm[1] || (mm[0] < xm[0] ? -1 : 1)
    }
    const em = {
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

    function Fm(mm) {
      var xm;
      const Qm = em[mm];
      if (void 0 !== Qm) return Qm;
      const am = null !== (xm = /^(?:Key|Digit)(.)$/.exec(mm)) && void 0 !== xm ? xm : /^Numpad(.+)$/.exec(mm);
      return null !== am ? mm.startsWith("Numpad") ? `Num ${am[1]}` : am[1] : mm
    }
    const bm = 250,
      Vm = 60;
    var Dm = Qm(1375);
    const um = 6;

    function Pm(mm) {
      const xm = Math.max(0, Math.floor(mm / 1e3)),
        Qm = Math.floor(xm / 3600),
        am = Math.floor(xm % 3600 / 60),
        Xm = String(xm % 60).padStart(2, "0");
      return Qm > 0 ? `${Qm}:${String(am).padStart(2,"0")}:${Xm}` : `${am}:${Xm}`
    }

    function tm(mm, xm) {
      return getComputedStyle(mm).getPropertyValue(xm).trim()
    }

    function Jm(mm, xm) {
      switch (mm.kind) {
        case "note":
          return mm.label;
        case "hidden":
          return xm.tabHidden;
        default:
          return xm[mm.kind]
      }
    }

    function Am(mm) {
      let {
        draw: xm,
        className: Qm
      } = mm;
      const Xm = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        const mm = Xm.current,
          Qm = mm.getContext("2d");
        if (null === xm || null === Qm) return;
        const {
          clientWidth: am,
          clientHeight: Om
        } = mm, nm = window.devicePixelRatio;
        mm.width = Math.round(am * nm), mm.height = Math.round(Om * nm), Qm.setTransform(nm, 0, 0, nm, 0, 0), xm(Qm, am, Om, mm)
      }), [xm]), (0, Dm.jsx)("canvas", {
        ref: Xm,
        className: Qm
      })
    }

    function Zm(mm) {
      let {
        controller: xm,
        frames: Qm,
        input: Xm,
        markers: Om,
        inactiveRanges: nm,
        videoGaps: cm,
        labels: Km
      } = mm;
      const {
        timeline: em
      } = xm, Zm = (0, am.useRef)(null), [km, om] = (0, am.useState)(0), [Sm, Tm] = (0, am.useState)(null), rm = (0, am.useRef)(null), dm = Math.max(1, em.durationMs);
      ! function(mm, xm, Qm) {
        (0, am.useEffect)((() => {
          let am = 0,
            Xm = NaN;
          const Om = () => {
            var nm;
            am = requestAnimationFrame(Om);
            const gm = (null !== (nm = xm.current) && void 0 !== nm ? nm : mm.getPositionMs()) / Math.max(1, mm.timeline.durationMs) * 100;
            gm !== Xm && (Xm = gm, Qm.current.style.setProperty("--brv-position", `${gm}%`))
          };
          return Om(), () => {
            cancelAnimationFrame(am)
          }
        }), [mm])
      }(xm, rm, Zm), (0, am.useEffect)((() => {
        const mm = Zm.current,
          xm = new ResizeObserver((() => {
            om(mm.clientWidth)
          }));
        return xm.observe(mm), () => {
          xm.disconnect()
        }
      }), []);
      const sm = (0, am.useMemo)((() => 0 === km ? null : function(mm, xm, Qm) {
          const am = Math.max(1, Math.min(Qm, Math.floor(xm.durationMs / bm))),
            Xm = xm.durationMs / am,
            Om = new Array(am).fill(0);
          for (const nm of mm) xm.contains(nm.atMs) && Om[Math.min(am - 1, Math.floor(xm.toPosition(nm.atMs) / Xm))]++;
          return {
            bucketMs: Xm,
            fps: Om.map((mm => 0 === mm ? null : 1e3 * mm / Xm))
          }
        }(Qm, em, Math.round(km))), [Qm, em, km]),
        Gm = xm.lowFps,
        fm = (0, am.useMemo)((() => null === sm ? null : (mm, xm, Qm, am) => {
          ! function(mm, xm, Qm, am, Xm, Om) {
            mm.clearRect(0, 0, Qm, am);
            const nm = Qm / xm.fps.length;
            xm.fps.forEach(((xm, Qm) => {
              if (null === xm) return;
              const gm = Math.max(1, Math.min(xm, Vm) / Vm * am);
              mm.fillStyle = xm < Xm ? Om.lowFps : Om.fps, mm.fillRect(Qm * nm, am - gm, Math.max(1, nm), gm)
            }))
          }(mm, sm, xm, Qm, Gm, {
            fps: tm(am, "--brv-fps"),
            lowFps: tm(am, "--brv-low-fps")
          })
        }), [sm, Gm]),
        hm = (0, am.useMemo)((() => {
          if (0 === km || !Xm.inputRecorded) return null;
          const mm = function(mm, xm, Qm) {
            const am = Math.max(1, xm.durationMs) / Qm,
              Xm = new Array(Qm).fill(0),
              Om = new Array(Qm).fill(0);
            for (const nm of mm) {
              if (!nm.down || !xm.contains(nm.atMs)) continue;
              const mm = Math.min(Qm - 1, Math.floor(xm.toPosition(nm.atMs) / am));
              Xm[mm]++, Ym(nm) && Om[mm]++
            }
            return {
              presses: Xm,
              unbound: Om
            }
          }(Xm.keys, em, Math.max(1, Math.round(km)));
          return (xm, Qm, am, Xm) => {
            ! function(mm, xm, Qm, am, Xm) {
              mm.clearRect(0, 0, Qm, am);
              const Om = Qm / xm.presses.length;
              xm.presses.forEach(((Qm, nm) => {
                if (0 === Qm) return;
                const gm = xm.unbound[nm] > 0;
                mm.globalAlpha = gm ? 1 : Math.min(1, .35 + .15 * Qm), mm.fillStyle = gm ? Xm.unbound : Xm.presses, mm.fillRect(nm * Om, 0, Math.max(gm ? 2 : 1, Om), am)
              })), mm.globalAlpha = 1
            }(xm, mm, Qm, am, {
              presses: tm(Xm, "--brv-key-press"),
              unbound: tm(Xm, "--brv-key-unbound")
            })
          }
        }), [Xm, em, km]),
        Um = (0, am.useMemo)((() => function(mm) {
          const xm = [];
          for (const am of mm) {
            var Qm;
            if (!Ym(am)) continue;
            let mm = xm.at(-1);
            (void 0 === mm || am.atMs - mm.endMs > gm) && (mm = {
              startMs: am.atMs,
              endMs: am.atMs,
              counts: new Map
            }, xm.push(mm)), mm.endMs = am.atMs, mm.counts.set(am.code, (null !== (Qm = mm.counts.get(am.code)) && void 0 !== Qm ? Qm : 0) + 1)
          }
          return xm.map((mm => {
            let {
              startMs: xm,
              endMs: Qm,
              counts: am
            } = mm;
            return {
              startMs: xm,
              endMs: Qm,
              keys: [...am].sort(ym)
            }
          }))
        }(Xm.keys.filter((mm => em.contains(mm.atMs))))), [Xm.keys, em]),
        Nm = mm => em.toPosition(mm) / dm * 100,
        wm = mm => Nm(mm) / 100 * km,
        Im = mm => {
          const xm = Zm.current.getBoundingClientRect();
          return {
            px: mm - xm.left,
            positionMs: Math.max(0, Math.min(xm.width, mm - xm.left)) / xm.width * dm
          }
        },
        Em = null === Sm || 0 === km ? null : {
          px: Sm,
          positionMs: Math.max(0, Math.min(km, Sm)) / km * dm
        },
        Bm = null === Em || null === sm ? null : function(mm, xm) {
          const Qm = Math.max(0, Math.min(mm.fps.length - 1, Math.floor(xm / mm.bucketMs))),
            am = mm.fps[Qm];
          return null === am ? null : Math.round(am)
        }(sm, Em.positionMs),
        pm = null !== Em && cm.some((mm => Em.px >= wm(mm.startMs) && Em.px < wm(mm.endMs))),
        lm = null === Em ? void 0 : Om.find((mm => {
          var xm;
          return Em.px >= wm(mm.atMs) - um && Em.px <= wm(null !== (xm = mm.endMs) && void 0 !== xm ? xm : mm.atMs) + um
        })),
        Mm = null === Em ? void 0 : Um.find((mm => Em.px >= wm(mm.startMs) - um && Em.px <= wm(mm.endMs) + um));
      return (0, Dm.jsxs)("div", {
        ref: Zm,
        className: Xm.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: mm => {
          mm.currentTarget.setPointerCapture(mm.pointerId);
          const xm = Im(mm.clientX);
          Tm(xm.px), rm.current = xm.positionMs
        },
        onPointerMove: mm => {
          const xm = Im(mm.clientX);
          Tm(xm.px), null !== rm.current && (rm.current = xm.positionMs)
        },
        onPointerUp: mm => {
          null !== rm.current && (xm.seekToPosition(Im(mm.clientX).positionMs), rm.current = null)
        },
        onPointerCancel: () => {
          rm.current = null, Tm(null)
        },
        onPointerLeave: () => {
          Tm(null)
        },
        children: [(0, Dm.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Dm.jsx)(Am, {
            draw: fm,
            className: "brv-seekbar-canvas"
          }), nm.map((mm => {
            const xm = Nm(mm.startMs);
            return (0, Dm.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${xm}%`,
                width: Nm(mm.endMs) - xm + "%"
              }
            }, mm.startMs)
          })), cm.map((mm => {
            const xm = Nm(mm.startMs);
            return (0, Dm.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${xm}%`,
                width: Nm(mm.endMs) - xm + "%"
              }
            }, mm.startMs)
          })), (0, Dm.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Em && (0, Dm.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Em.px
            }
          })]
        }), Xm.inputRecorded && (0, Dm.jsx)(Am, {
          draw: hm,
          className: "brv-seekbar-input"
        }), (0, Dm.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Om.map(((mm, xm) => {
            var Qm;
            const am = Nm(mm.atMs),
              Xm = void 0 !== mm.endMs;
            return (0, Dm.jsx)("div", {
              className: `brv-marker brv-marker-${mm.kind}${Xm?" brv-marker-range":""}`,
              style: {
                left: `${am}%`,
                width: Xm ? Nm(null !== (Qm = mm.endMs) && void 0 !== Qm ? Qm : mm.atMs) - am + "%" : void 0
              }
            }, xm)
          }))
        }), (0, Dm.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Em && (0, Dm.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Em.px
          },
          children: [Pm(Em.positionMs), null !== Bm && ` \xb7 ${Km.fps(Bm)}`, void 0 !== lm && ` \xb7 ${Jm(lm,Km)}`, pm && ` \xb7 ${Km.videoGap}`, void 0 !== Mm && ` \xb7 ${Km.unboundKeys((im=Mm.keys,im.map((mm=>{let[xm,Qm]=mm;return Qm>1?`${Fm(xm)} \xd7${Qm}`:Fm(xm)})).join(", ")))}`]
        })]
      });
      var im
    }
    var km = Qm(7914),
      om = Qm(1469),
      Sm = Qm(7712),
      Tm = Qm(1949),
      rm = Qm(1934),
      dm = Qm(1835),
      sm = Qm(10291),
      Gm = Qm(8809),
      fm = Qm(8800);
    const hm = [.5, 1, 2, 4, 8, 16];
    var Um = Qm(44278);

    function Nm(mm) {
      const xm = mm.filter((mm => mm.endMs > mm.startMs)).sort(((mm, xm) => mm.startMs - xm.startMs)),
        Qm = [];
      for (const am of xm) {
        const mm = Qm.at(-1);
        void 0 !== mm && am.startMs <= mm.endMs ? mm.endMs = Math.max(mm.endMs, am.endMs) : Qm.push({
          ...am
        })
      }
      return Qm
    }
    class wm {
      constructor(mm) {
        this.iy = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.iy = Nm(mm), this.positionStarts = [];
        let xm = 0;
        for (const Qm of this.iy) this.positionStarts.push(xm), xm += Qm.endMs - Qm.startMs;
        this.durationMs = xm
      }
      get startMs() {
        var mm, xm;
        return null !== (mm = null === (xm = this.iy[0]) || void 0 === xm ? void 0 : xm.startMs) && void 0 !== mm ? mm : 0
      }
      get endMs() {
        var mm, xm;
        return null !== (mm = null === (xm = this.iy.at(-1)) || void 0 === xm ? void 0 : xm.endMs) && void 0 !== mm ? mm : 0
      }
      toPosition(mm) {
        for (let xm = 0; xm < this.iy.length; xm++) {
          const Qm = this.iy[xm];
          if (mm < Qm.endMs) return this.positionStarts[xm] + Math.max(0, mm - Qm.startMs)
        }
        return this.durationMs
      }
      toTime(mm) {
        const xm = Math.max(0, Math.min(this.durationMs, mm));
        for (let Qm = this.iy.length - 1; Qm >= 0; Qm--)
          if (xm >= this.positionStarts[Qm]) return this.iy[Qm].startMs + (xm - this.positionStarts[Qm]);
        return this.startMs
      }
      contains(mm) {
        return this.iy.some((xm => mm >= xm.startMs && mm < xm.endMs))
      }
      nextPlayableTime(mm) {
        for (const xm of this.iy) {
          if (mm < xm.startMs) return xm.startMs;
          if (mm < xm.endMs) return mm
        }
        return null
      }
    }

    function Im(mm) {
      return [...mm].sort(((mm, xm) => mm.startMs - xm.startMs))
    }

    function Em(mm, xm) {
      let Qm = 1 / 0,
        am = -1 / 0;
      const Xm = mm => {
        Qm = Math.min(Qm, mm), am = Math.max(am, mm)
      };
      for (const Om of [...mm.videoSegments, ...mm.telemetryChunks]) Xm(Om.startMs), Xm(Om.endMs);
      for (const Om of mm.domEvents) Xm(xm.toEpoch(Om.timestamp));
      return Qm < am ? {
        startMs: Qm,
        endMs: am
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Bm {
      constructor(mm, xm) {
        this.wallNowMs = xm, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = mm, this.anchorWallMs = xm()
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
    const pm = "bloxd-clock";
    class lm {
      constructor(mm) {
        this.samples = void 0, this.samples = [];
        for (const Qm of mm) {
          var xm;
          const mm = Qm.data;
          Qm.type === Um.b.Custom && (null === mm || void 0 === mm ? void 0 : mm.tag) === pm && "number" === typeof(null === (xm = mm.payload) || void 0 === xm ? void 0 : xm.epochMs) && this.samples.push({
            domMs: Qm.timestamp,
            offsetMs: mm.payload.epochMs - Qm.timestamp
          })
        }
        this.samples.sort(((mm, xm) => mm.domMs - xm.domMs))
      }
      toEpoch(mm) {
        return mm + this.offsetAtDom(mm)
      }
      toDom(mm) {
        return mm - this.offsetAtDom(mm)
      }
      offsetAtDom(mm) {
        var xm, Qm;
        let am = 0,
          Xm = this.samples.length - 1;
        for (; am < Xm;) {
          const xm = Math.ceil((am + Xm) / 2);
          this.samples[xm].domMs <= mm ? am = xm : Xm = xm - 1
        }
        return null !== (xm = null === (Qm = this.samples[am]) || void 0 === Qm ? void 0 : Qm.offsetMs) && void 0 !== xm ? xm : 0
      }
    }
    const Mm = new Set([Um.e.MouseMove, Um.e.MouseInteraction, Um.e.Scroll, Um.e.Input, Um.e.TouchMove, Um.e.Drag]),
      im = "bloxd-active",
      Wm = "player_death",
      jm = "error",
      qm = {
        $exception: "error",
        [jm]: "error",
        death: "death",
        [Wm]: "death"
      };

    function zm(mm, xm, Qm) {
      return function(mm, xm) {
        const Qm = [];
        for (const am of mm) {
          let mm = am.startMs;
          for (const Xm of xm) Xm.endMs <= mm || Xm.startMs >= am.endMs || (Xm.startMs > mm && Qm.push({
            startMs: mm,
            endMs: Xm.startMs
          }), mm = Math.max(mm, Xm.endMs));
          mm < am.endMs && Qm.push({
            startMs: mm,
            endMs: am.endMs
          })
        }
        return Qm
      }(function(mm) {
        const xm = [];
        for (const Qm of mm) {
          const mm = xm.at(-1);
          void 0 !== mm && Qm.atMs - mm.endMs <= 5e3 ? mm.endMs = Qm.atMs : xm.push({
            startMs: Qm.atMs,
            endMs: Qm.atMs
          })
        }
        return xm
      }(mm), Nm([...xm, ...Qm])).filter((mm => mm.endMs - mm.startMs >= 1e3))
    }

    function Lm(mm) {
      var xm, Qm, am;
      return mm.type === Um.b.IncrementalSnapshot ? Mm.has(null !== (Qm = null === (am = mm.data) || void 0 === am ? void 0 : am.source) && void 0 !== Qm ? Qm : -1) : mm.type === Um.b.Custom && (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.tag) === im
    }
    const Cm = {
        [Um.g.MouseDown]: "mouse",
        [Um.g.TouchStart]: "touch"
      },
      Rm = {
        [Um.g.MouseUp]: "mouse",
        [Um.g.TouchEnd]: "touch",
        [Um.g.TouchCancel]: "touch"
      };

    function Hm(mm) {
      var xm, Qm;
      const am = mm.data;
      if (mm.type !== Um.b.IncrementalSnapshot || (null === am || void 0 === am ? void 0 : am.source) !== Um.e.MouseInteraction) return null;
      const Xm = Cm[null !== (xm = am.type) && void 0 !== xm ? xm : -1],
        Om = null !== Xm && void 0 !== Xm ? Xm : Rm[null !== (Qm = am.type) && void 0 !== Qm ? Qm : -1];
      return void 0 === Om ? null : {
        kind: 1 === am.pointerType ? "touch" : Om,
        change: void 0 === Xm ? -1 : 1
      }
    }

    function mx(mm) {
      var xm;
      return mm.type === Um.b.IncrementalSnapshot && (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.source) === Um.e.Scroll
    }

    function xx(mm, xm, Qm) {
      const am = [],
        Xm = {},
        Om = (mm, xm) => {
          const Qm = Xm[mm];
          void 0 !== Qm && (am.push({
            startMs: Qm.sinceMs,
            endMs: Math.min(xm, Qm.sinceMs + 6e4)
          }), delete Xm[mm])
        };
      let nm = 0;
      const gm = mm => {
        for (; nm < Qm.length && Qm[nm].startMs <= mm; nm++) Om("mouse", Qm[nm].startMs), Om("touch", Qm[nm].startMs)
      };
      for (const Ym of mm) {
        const mm = xm.toEpoch(Ym.timestamp);
        gm(mm);
        for (const xm of ["mouse", "touch"]) void 0 !== Xm[xm] && mm - Xm[xm].sinceMs > 6e4 && Om(xm, mm);
        if (mx(Ym)) Om("touch", mm);
        else {
          const xm = Hm(Ym),
            Qm = null === xm ? void 0 : Xm[xm.kind];
          1 === (null === xm || void 0 === xm ? void 0 : xm.change) && void 0 === Qm ? Xm[xm.kind] = {
            count: 1,
            sinceMs: mm
          } : null !== xm && void 0 !== Qm && (Qm.count += xm.change, 0 === Qm.count && Om(xm.kind, mm))
        }
        Lm(Ym) && am.push({
          startMs: mm,
          endMs: mm
        })
      }
      return gm(1 / 0), Om("mouse", 1 / 0), Om("touch", 1 / 0), am.sort(((mm, xm) => mm.startMs - xm.startMs))
    }

    function Qx(mm, xm) {
      const Qm = [];
      for (const nm of mm)
        if (nm.type === Um.b.Custom) {
          var am;
          const mm = null === (am = nm.data) || void 0 === am ? void 0 : am.tag,
            Xm = void 0 === mm ? void 0 : qm[mm];
          void 0 !== Xm && Qm.push({
            kind: Xm,
            atMs: xm.toEpoch(nm.timestamp)
          })
        } else if (nm.type === Um.b.Plugin) {
        var Xm, Om;
        const mm = nm.data;
        "rrweb/console@1" !== (null === mm || void 0 === mm ? void 0 : mm.plugin) || "error" !== (null === (Xm = mm.payload) || void 0 === Xm ? void 0 : Xm.level) && "assert" !== (null === (Om = mm.payload) || void 0 === Om ? void 0 : Om.level) || Qm.push({
          kind: "error",
          atMs: xm.toEpoch(nm.timestamp)
        })
      }
      return Qm
    }
    const ax = 3e6;
    class Xx {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ax;
        this.fetchUrls = mm, this.onUrls = xm, this.wallNowMs = Qm, this.refreshableAfterMs = am, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Qm()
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
        const xm = this.wallNowMs();
        this.lastRefreshWallMs = xm;
        let Qm = !1;
        mm().then((mm => {
          this.destroyed || (this.urlsFetchedAtWallMs = xm, this.onUrls(mm))
        })).catch((mm => {
          console.error("Failed to refresh the replay's URLs.", mm), Qm = !0
        })).finally((() => {
          this.inFlight = !1, Qm && this.request()
        }))
      }
    }
    class Ox {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ax;
        this.source = mm, this.description = xm, this.wallNowMs = Qm, this.refreshableAfterMs = am, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(mm) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const xm = this.wallNowMs();
        for (const Qm of mm) this.entries.set(Qm.sequence, {
          urls: Qm,
          fetchedAtWallMs: xm
        })
      }
      get(mm) {
        const xm = this.getFresh(mm);
        return null !== xm ? xm : null === this.source || this.unavailable.has(mm) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(mm) {
        return null === this.getFresh(mm) && !this.unavailable.has(mm)
      }
      request(mm) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const xm = mm.filter((mm => this.needs(mm)));
        xm.length > 0 && this.fetch(this.source, xm.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(mm) {
        const xm = this.entries.get(mm);
        return void 0 === xm ? null : null === this.source || this.wallNowMs() - xm.fetchedAtWallMs < this.refreshableAfterMs ? xm.urls : null
      }
      fetch(mm, xm) {
        this.inFlight = !0;
        const Qm = this.wallNowMs();
        mm.load(xm).then((mm => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const am = new Set;
          for (const xm of mm) this.entries.set(xm.sequence, {
            urls: xm,
            fetchedAtWallMs: Qm
          }), am.add(xm.sequence);
          for (const Qm of xm) am.has(Qm) || (console.warn(`Replay sequence ${Qm} has no ${this.description}.`), this.unavailable.add(Qm))
        })).catch((mm => {
          console.error(`Failed to fetch the replay's ${this.description}.`, mm), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class nx {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          nm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ax;
        this.load = xm, this.onLoaded = Qm, this.onFailed = am, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = gx([]), this.hidden = [], this.destroyed = !1, this.chunks = [...mm].sort(((mm, xm) => mm.startMs - xm.startMs)).map((mm => ({
          chunk: mm,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Ox(Xm, "telemetry URLs", Om, nm), this.urls.reset(cx(mm))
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
      update(mm, xm, Qm) {
        if (null === this.load || this.destroyed) return;
        const am = xm.toPosition(mm),
          Xm = xm.toTime(am - 1e4),
          Om = xm.toTime(am + 6e4 * Math.max(1, Qm)),
          nm = xm.toTime(am + 12e4 * Math.max(1, Qm)),
          gm = this.chunks.filter((mm => "idle" === mm.status && mm.chunk.endMs >= Xm && mm.chunk.startMs <= nm)).sort(((xm, Qm) => Kx(mm, xm.chunk) - Kx(mm, Qm.chunk)));
        this.urls.request(gm.flatMap((mm => {
          var xm;
          let {
            chunk: Qm
          } = mm;
          return null !== (xm = Qm.sequence) && void 0 !== xm ? xm : []
        })));
        for (const Ym of gm) {
          if (this.loading >= 3) return;
          const mm = Ym.chunk.startMs <= Om ? this.getUrl(Ym.chunk) : null;
          null !== mm && this.startLoad(Ym, mm, this.load)
        }
      }
      replaceUrls(mm) {
        this.urls.reset(cx(mm));
        for (const xm of this.chunks) {
          const Qm = mm.find((mm => mm.startMs === xm.chunk.startMs && mm.endMs === xm.chunk.endMs));
          void 0 !== Qm && (xm.chunk = Qm, "failed" === xm.status && (xm.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(mm) {
        var xm;
        if (void 0 === mm.sequence) return null !== (xm = mm.url) && void 0 !== xm ? xm : null;
        const Qm = this.urls.get(mm.sequence);
        return "string" === typeof Qm ? null : Qm.url
      }
      startLoad(mm, xm, Qm) {
        mm.status = "loading", mm.attempts++, this.loading++, Qm(xm).then((xm => {
          this.destroyed || (mm.status = "loaded", mm.telemetry = xm, this.merge(), this.onLoaded())
        })).catch((xm => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${mm.chunk.startMs}-${mm.chunk.endMs}.`, xm), mm.status = mm.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const mm = function(mm) {
          const xm = [];
          let Qm = !1;
          for (const am of mm) {
            const mm = xm.at(-1);
            if (null === am.telemetry) {
              Qm = !1;
              continue
            }
            const Xm = Yx(am.telemetry, am.chunk);
            void 0 !== mm && Qm && am.chunk.startMs <= mm.endMs + 1e3 ? (mm.telemetry.push(Xm), mm.endMs = am.chunk.endMs) : (xm.push({
              telemetry: [Xm],
              endMs: am.chunk.endMs
            }), Qm = !0)
          }
          return xm.map((mm => ({
            telemetry: vx(gx(mm.telemetry), mm.endMs),
            endMs: mm.endMs
          })))
        }(this.chunks);
        this.merged = gx(mm.map((mm => mm.telemetry))), this.hidden = mm.flatMap((mm => function(mm, xm) {
          const Qm = [];
          let am = null;
          for (const {
              atMs: Xm,
              event: Om
            }
            of mm.events) "hidden" === Om && null === am ? am = Xm : "visible" === Om && null !== am && (Qm.push({
            startMs: am,
            endMs: Xm
          }), am = null);
          return null !== am && Qm.push({
            startMs: am,
            endMs: xm
          }), Nm(Qm)
        }(mm.telemetry, mm.endMs)))
      }
    }

    function gx(mm) {
      return {
        inputRecorded: mm.some((mm => mm.keys.length > 0)),
        frames: mm.flatMap((mm => mm.frames)),
        states: mm.flatMap((mm => mm.states)),
        events: mm.flatMap((mm => mm.events)),
        actions: mm.flatMap((mm => mm.actions)),
        keys: mm.flatMap((mm => mm.keys))
      }
    }

    function Yx(mm, xm) {
      const {
        actions: Qm
      } = mm;
      return !mm.inputRecorded || Qm.length > 0 && Qm[0].atMs <= xm.startMs + 1 ? mm : {
        ...mm,
        actions: [{
          atMs: xm.startMs,
          bits: 0
        }, ...Qm]
      }
    }

    function vx(mm, xm) {
      const Qm = mm.actions.at(-1);
      return void 0 === Qm || 0 === Qm.bits ? mm : {
        ...mm,
        actions: [...mm.actions, {
          atMs: xm,
          bits: 0
        }]
      }
    }

    function cx(mm) {
      return mm.flatMap((mm => {
        let {
          sequence: xm,
          url: Qm
        } = mm;
        return void 0 === xm || void 0 === Qm ? [] : [{
          sequence: xm,
          url: Qm
        }]
      }))
    }

    function Kx(mm, xm) {
      return mm < xm.startMs ? xm.startMs - mm : mm > xm.endMs ? 2 * (mm - xm.endMs) : 0
    }
    class yx {
      constructor(mm, xm, Qm, am) {
        this.data = mm, this.domClock = xm, this.timeline = Qm, this.options = am, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new nx(mm.telemetryChunks, am.loadTelemetryChunk, (() => {
          this.rebuild()
        }), am.onTelemetryFailed, am.telemetryUrls), this.rebuild()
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
      update(mm, xm) {
        this.telemetry.update(mm, this.timeline, xm)
      }
      replaceTelemetryUrls(mm) {
        this.telemetry.replaceUrls(mm)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(mm) {
        return this.telemetry.hiddenRanges.some(ex(mm))
      }
      isVideoGapAt(mm) {
        return this.videoGapRanges.some(ex(mm))
      }
      rebuild() {
        const mm = this.telemetry.telemetry,
          xm = this.telemetry.hiddenRanges;
        var Qm, am;
        this.videoGapRanges = zm(mm.frames, this.data.videoSegments, xm), null !== this.activity && (Qm = this.activity.hidden, am = xm, Qm.length === am.length && Qm.every(((mm, xm) => mm.startMs === am[xm].startMs && mm.endMs === am[xm].endMs))) || (this.activity = {
          hidden: xm,
          iy: xx(this.data.domEvents, this.domClock, xm)
        }), this.inactiveRangeList = function(mm, xm, Qm, am) {
          const Xm = [...xm];
          if (mm.length > 0) {
            let xm = Qm.startMs;
            for (const Om of [...mm, {
                startMs: Qm.endMs,
                endMs: Qm.endMs
              }]) {
              const mm = Om.startMs - 1e3;
              mm - xm >= am && Xm.push({
                startMs: xm,
                endMs: mm
              }), xm = Math.max(xm, Om.endMs)
            }
          }
          return Nm(Xm).filter((mm => mm.endMs - mm.startMs >= am))
        }(this.activity.iy, xm, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(mm) {
          const {
            timeline: xm
          } = mm;
          return [...Qx(mm.domEvents, mm.domClock), ...mm.telemetry.events.filter((mm => {
            let {
              event: xm
            } = mm;
            return "contextLost" === xm
          })).map((mm => {
            let {
              atMs: xm
            } = mm;
            return {
              kind: "graphicsCrash",
              atMs: xm
            }
          })), ...mm.hidden.map((mm => ({
            kind: "hidden",
            atMs: mm.startMs,
            endMs: mm.endMs
          }))), ...mm.extraMarkers].filter((mm => mm.atMs >= xm.startMs && mm.atMs <= xm.endMs && (xm.contains(mm.atMs) || xm.contains(mm.atMs - 1)))).sort(((mm, xm) => mm.atMs - xm.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: mm,
          extraMarkers: this.data.markers,
          hidden: xm,
          timeline: this.timeline
        })
      }
    }

    function ex(mm) {
      return xm => mm >= xm.startMs && mm < xm.endMs
    }
    class Fx {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (mm, xm, Qm) => {
            let {
              replayer: am
            } = Qm;
            this.record(mm), xm && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(am)
            })))
          }
        }
      }
      settle(mm) {
        const xm = mm.iframe.contentDocument;
        if (null === xm || void 0 === xm || !xm.documentElement.classList.contains("rrweb-paused")) return;
        const Qm = mm.getMetaData().startTime + mm.getCurrentTime();
        ! function(mm, xm, Qm, am) {
          for (const Xm of mm) {
            const mm = Xm.effect,
              Om = Qm.get(xm.getId(mm.target)),
              nm = void 0 === Om ? 1 / 0 : am - Om,
              gm = Math.min(Math.max(nm, Number(Xm.currentTime)), Number(mm.getComputedTiming().endTime));
            Number.isFinite(gm) && (Xm.currentTime = gm)
          }
        }(xm.getAnimations(), mm.getMirror(), this.addedAt, Qm)
      }
      record(mm) {
        if (mm.type === Um.b.FullSnapshot) this.addedAt.clear();
        else if (mm.type === Um.b.IncrementalSnapshot && mm.data.source === Um.e.Mutation) {
          for (const {
              id: xm
            }
            of mm.data.removes) this.addedAt.delete(xm);
          for (const {
              node: xm
            }
            of mm.data.adds) this.addedAt.set(xm.id, mm.timestamp)
        }
      }
    }
    const bx = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Vx = new Set(["srcset", "imagesrcset"]),
      Dx = new Set(["to", "from", "by", "values"]),
      ux = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Px = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      tx = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Jx = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Ax = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Zx = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      kx = /^data:image\/(?!svg)/i,
      ox = "about:invalid";

    function Sx(mm, xm) {
      let {
        hosts: Qm
      } = xm, am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Xm = mm.trim();
      if (/[\\\u0000-\u001f]/.test(Xm)) return !1;
      if (!Zx.test(Xm)) return !0;
      let Om;
      try {
        Om = new URL(Xm.startsWith("//") ? `https:${Xm}` : Xm)
      } catch {
        return !1
      }
      return "data:" === Om.protocol ? am ? "text/css" !== Xm.slice(5).split(/[,;]/)[0].trim().toLowerCase() : kx.test(Xm) : "blob:" === Om.protocol || ("http:" === Om.protocol || "https:" === Om.protocol) && Qm.some((mm => Om.hostname === mm || Om.hostname.endsWith(`.${mm}`)))
    }

    function Tx(mm, xm) {
      return mm.replace(Px, (function(mm) {
        for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
        if (Sx(am.slice(0, 7).find((mm => "string" === typeof mm)), xm, !0)) return mm;
        const Om = mm.slice(0, 4).toLowerCase();
        return "url(" === Om ? `url("${ox}")` : "@imp" === Om ? `@import "${ox}"` : `"${ox}"`
      }))
    }

    function rx(mm) {
      return Ax.test(mm.replace(Px, '""'))
    }

    function dx(mm) {
      let xm = "between";
      for (let Qm = 0; Qm < mm.length; Qm++) {
        const am = mm[Qm];
        if ("/" === am && "*" === mm[Qm + 1]) {
          if (Qm = mm.indexOf("*/", Qm + 2), -1 === Qm) return "open";
          Qm++, xm = "between"
        } else if ('"' === am || "'" === am) {
          for (Qm++; Qm < mm.length && mm[Qm] !== am && !/[\n\r\f]/.test(mm[Qm]); Qm++) "\\" === mm[Qm] && Qm++;
          if (Qm >= mm.length) return "open";
          xm = "token"
        } else "\\" === am ? (Qm++, xm = "token") : ";" === am || "{" === am || "}" === am ? xm = "between" : /\s/.test(am) || (xm = "token")
      }
      return xm
    }

    function sx(mm, xm) {
      const Qm = Tx(mm, xm);
      if (rx(Qm) || "open" === dx(Qm)) return "";
      if (!Qm.includes("\\")) return Qm;
      const am = function(mm) {
        return mm.replace(Jx, ((mm, xm, Qm) => void 0 !== xm ? String.fromCodePoint(Math.min(parseInt(xm, 16), 1114111)) : null !== Qm && void 0 !== Qm ? Qm : ""))
      }(Qm);
      return Tx(am, xm) !== am || rx(am) ? "" : Qm
    }

    function Gx(mm, xm) {
      const Qm = tx.test(mm) ? sx(mm, xm) : mm;
      return Qm.split("/* rr_split */").every((mm => "between" === dx(mm))) ? Qm : ""
    }

    function fx(mm, xm, Qm) {
      if ("string" === typeof xm) {
        const am = mm.toLowerCase();
        if (ux.has(am)) return null;
        if (Vx.has(am)) return function(mm, xm) {
          return mm.split(",").every((mm => {
            const Qm = mm.trim().split(/\s+/)[0];
            return void 0 === Qm || "" === Qm || Sx(Qm, xm)
          }))
        }(xm, Qm) ? xm : null;
        if (Dx.has(am)) {
          return xm.split(";").every((mm => Sx(mm, Qm))) ? fx("", xm, Qm) : null
        }
        return bx.has(am) ? Sx(xm, Qm) ? xm : null : "_csstext" === am ? Gx(xm, Qm) : tx.test(xm) ? sx(xm, Qm) : xm
      }
      if (Array.isArray(xm)) return xm.map((mm => fx("", mm, Qm)));
      if (null !== xm && "object" === typeof xm) {
        const am = "style" === mm.toLowerCase(),
          Xm = {};
        for (const [mm, nm] of Object.entries(xm)) Xm[mm] = fx(am ? "" : mm, nm, Qm);
        const {
          id: Om
        } = Xm;
        if ("number" === typeof Om && Qm.styleTextIds.has(Om))
          for (const mm of ["textContent", "value"]) {
            const xm = Xm[mm];
            "string" === typeof xm && (Xm[mm] = Gx(xm, Qm))
          }
        return Xm
      }
      return xm
    }

    function hx(mm, xm) {
      const Qm = (mm, am) => {
        if (null === mm || "object" !== typeof mm) return;
        const Xm = mm;
        if (xm(Xm, am), Array.isArray(Xm.childNodes))
          for (const xm of Xm.childNodes) Qm(xm, Xm.id)
      };
      for (const am of mm) {
        const mm = am.data;
        if (am.type === Um.b.FullSnapshot) Qm(null === mm || void 0 === mm ? void 0 : mm.node, null);
        else if (am.type === Um.b.IncrementalSnapshot && Array.isArray(null === mm || void 0 === mm ? void 0 : mm.adds))
          for (const xm of mm.adds) Qm(null === xm || void 0 === xm ? void 0 : xm.node, null === xm || void 0 === xm ? void 0 : xm.parentId)
      }
    }

    function Ux(mm) {
      const xm = new Set,
        Qm = [];
      hx(mm, ((mm, am) => {
        let {
          id: Xm,
          tagName: Om
        } = mm;
        "number" === typeof Xm && ("string" === typeof Om && "style" === Om.toLowerCase() && xm.add(Xm), Qm.push({
          id: Xm,
          parentId: am
        }))
      }));
      const am = new Set;
      for (const {
          id: Xm,
          parentId: Om
        }
        of Qm) "number" === typeof Om && xm.has(Om) && am.add(Xm);
      return am
    }
    const Nx = {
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
      wx = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Ix = "(min-width: 0px)",
      Ex = "(not (min-width: 0px))",
      Bx = /@media\b[^{;]*/gi,
      px = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      lx = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Mx = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function ix(mm) {
      const xm = mm.attributes,
        Qm = null === xm || void 0 === xm ? void 0 : xm.rel,
        am = null === xm || void 0 === xm ? void 0 : xm.href;
      return "link" === mm.tagName && "string" === typeof Qm && Qm.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof am ? am : null
    }

    function Wx(mm) {
      const xm = new Map;
      hx(mm, (mm => {
        const Qm = ix(mm);
        null !== Qm && xm.set(mm.id, Qm)
      }));
      const Qm = new Map;
      for (const Xm of mm) {
        const mm = Xm.data;
        if (Xm.type === Um.b.IncrementalSnapshot && (null === mm || void 0 === mm ? void 0 : mm.source) === Um.e.Mutation)
          for (const Xm of null !== (am = mm.attributes) && void 0 !== am ? am : []) {
            var am;
            const mm = Xm.attributes._cssText,
              Om = xm.get(Xm.id);
            "string" !== typeof mm || void 0 === Om || Qm.has(Om) || Qm.set(Om, mm)
          }
      }
      return Qm
    }

    function jx(mm, xm, Qm) {
      var am;
      if ("string" === typeof mm) {
        if (!xm) return mm;
        const am = function(mm) {
          return mm.replace(lx, "$1-webkit-mask-clip: $3; $2")
        }(mm);
        return null === Qm.pointer ? am : function(mm, xm) {
          return mm.replace(Bx, (mm => mm.replace(px, ((mm, Qm, am) => {
            const Xm = Qm.toLowerCase(),
              Om = Nx[xm][Xm];
            if (void 0 === am) return "none" === Om ? Ex : Ix;
            const nm = am.toLowerCase();
            return wx[Xm].includes(nm) ? nm === Om ? Ix : Ex : mm
          }))))
        }(am, Qm.pointer)
      }
      if (Array.isArray(mm)) {
        let xm = !1;
        const am = mm.map((mm => {
          const am = jx(mm, !1, Qm);
          return xm ||= am !== mm, am
        }));
        return xm ? am : mm
      }
      if (null === mm || "object" !== typeof mm) return mm;
      const Xm = function(mm, xm) {
          const Qm = mm.attributes,
            am = ix(mm),
            Xm = null !== am && void 0 === (null === Qm || void 0 === Qm ? void 0 : Qm._cssText) ? xm.sheets.get(am) : void 0;
          return void 0 === Xm ? mm : {
            ...mm,
            attributes: {
              ...Qm,
              _cssText: Xm
            }
          }
        }(mm, Qm),
        {
          id: Om
        } = Xm,
        nm = "number" === typeof Om && Qm.styleTextIds.has(Om);
      let gm = null;
      for (const [Ym, cm] of Object.entries(Xm)) {
        const mm = jx(cm, Mx.has(Ym) || nm && ("textContent" === Ym || "value" === Ym), Qm);
        mm !== cm && (gm ??= {
          ...Xm
        }, gm[Ym] = mm)
      }
      return null !== (am = gm) && void 0 !== am ? am : Xm
    }
    const qx = "brv-styles",
      zx = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Lx = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${zx.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Cx {
      static create(mm, xm, Qm, am, Xm, Om, nm, gm) {
        if (!xm.some((mm => mm.type === Um.b.FullSnapshot))) return null;
        const Ym = function(mm, xm) {
          const Qm = {
            sheets: Wx(mm),
            styleTextIds: Ux(mm),
            pointer: xm
          };
          return mm.map((mm => {
            if (mm.type !== Um.b.FullSnapshot && mm.type !== Um.b.IncrementalSnapshot) return mm;
            const xm = jx(mm.data, !1, Qm);
            return xm === mm.data ? mm : {
              ...mm,
              data: xm
            }
          }))
        }(function(mm, xm) {
          const Qm = {
            hosts: xm,
            styleTextIds: Ux(mm)
          };
          return mm.map((mm => mm.type === Um.b.Meta ? mm : {
            ...mm,
            data: fx("data", mm.data, Qm)
          }))
        }(xm, Om), Qm);
        return new Cx(mm, Ym, am, Xm, nm, gm)
      }
      constructor(mm, xm, Qm, am, Xm, Om) {
        var nm, gm, Ym, cm;
        this.domClock = Qm, this.canvasSelectors = am, this.videoLayer = Xm, this.replayer = void 0, this.pausedAnimations = new Fx, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (nm = null === (gm = xm[0]) || void 0 === gm ? void 0 : gm.timestamp) && void 0 !== nm ? nm : 0, this.lastDomMs = null !== (Ym = null === (cm = xm.at(-1)) || void 0 === cm ? void 0 : cm.timestamp) && void 0 !== Ym ? Ym : 0, this.replayer = new Um.h(xm, {
          root: mm,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: zx
        }), this.replayer.on("resize", (mm => {
          const {
            width: xm,
            height: Qm
          } = mm;
          Om({
            width: xm,
            height: Qm
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(mm, xm) {
        const Qm = this.domOffsetAt(mm);
        xm ? this.replayer.play(Qm) : this.replayer.pause(Qm), this.lastDomCheckMs = performance.now()
      }
      update(mm, xm, Qm) {
        Qm - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Qm, this.placeVideoOverCanvas()), xm && Qm - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Qm, this.checkDrift(mm))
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
        const xm = this.domOffsetAt(mm);
        xm >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - xm) > 400 && this.replayer.play(xm)
      }
      placeVideoOverCanvas() {
        const mm = this.replayer.iframe.contentDocument,
          xm = null === mm ? null : function(mm, xm) {
            for (const Qm of xm) {
              const xm = mm.querySelector(Qm);
              if (null !== xm) return xm
            }
            return null
          }(mm, this.canvasSelectors),
          Qm = this.videoLayer.element;
        null !== xm ? (Qm.previousSibling !== xm && xm.after(Qm), Qm.style.display = "", Qm.style.left = `${xm.offsetLeft}px`, Qm.style.top = `${xm.offsetTop}px`, Qm.style.width = `${xm.offsetWidth}px`, Qm.style.height = `${xm.offsetHeight}px`) : Qm.style.display = "none"
      }
    }
    const Rx = {
      width: 1280,
      height: 720
    };
    class Hx {
      constructor(mm, xm) {
        this.root = mm, this.onViewportChanged = xm, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", mm.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(mm)
      }
      setViewport(mm) {
        var xm;
        null === mm || mm.width <= 0 || mm.height <= 0 || mm.width === (null === (xm = this.viewport) || void 0 === xm ? void 0 : xm.width) && mm.height === this.viewport.height || (this.viewport = mm, this.element.style.width = `${mm.width}px`, this.element.style.height = `${mm.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var mm;
        const xm = null !== (mm = this.viewport) && void 0 !== mm ? mm : Rx,
          Qm = this.root.getBoundingClientRect(),
          am = Math.min(Qm.width / xm.width, Qm.height / xm.height),
          Xm = (Qm.width - xm.width * am) / 2,
          Om = (Qm.height - xm.height * am) / 2;
        this.element.style.transform = `translate(${Xm}px, ${Om}px) scale(${am})`
      }
    }
    class mQ {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ax;
        this.urls = void 0, this.urls = new Ox(mm, "video URLs", xm, Qm)
      }
      reset(mm) {
        this.urls.reset(mm.flatMap((mm => {
          var xm;
          return null !== (xm = function(mm) {
            return "url" in mm ? null === mm.url ? null : {
              sequence: mm.sequence,
              url: mm.url
            } : void 0 === mm.partUrls ? null : {
              sequence: mm.sequence,
              partUrls: mm.partUrls
            }
          }(mm)) && void 0 !== xm ? xm : []
        })))
      }
      get(mm) {
        return this.urls.get(mm)
      }
      update(mm, xm, Qm) {
        this.urls.request(function(mm, xm, Qm, am) {
          return mm.filter((mm => mm.endMs > xm && mm.startMs < xm + Qm && am(mm.sequence))).map((mm => mm.sequence))
        }(mm, xm, 12e4 * Math.max(1, Qm), (mm => this.urls.needs(mm))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function xQ(mm, xm, Qm) {
      const am = [];
      let Xm = mm.length,
        Om = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, mm.length)
      }, (() => (async () => {
        for (; Om < Xm;) {
          const gm = Om++;
          try {
            am[gm] = await xm(mm[gm], Qm)
          } catch (nm) {
            if (Qm.aborted) throw nm;
            console.warn(`Replay video part ${gm} failed to load; playing the parts before it.`, nm), Xm = Math.min(Xm, gm)
          }
        }
      })()))), am.slice(0, Xm)
    }

    function QQ(mm) {
      const xm = [];
      let Qm = 0;
      for (const Km of mm) xm.push(Qm), Qm += Km.byteLength;
      let am = 0;
      const Xm = Qm => {
          for (; xm[am] > Qm;) am--;
          for (; am + 1 < xm.length && xm[am + 1] <= Qm;) am++;
          return mm[am][Qm - xm[am]]
        },
        Om = mm => Xm(mm) * 2 ** 24 + 65536 * Xm(mm + 1) + 256 * Xm(mm + 2) + Xm(mm + 3);
      let nm = 0,
        gm = !1,
        Ym = !1,
        cm = 0;
      for (; nm + 8 <= Qm;) {
        const mm = String.fromCharCode(Xm(nm + 4), Xm(nm + 5), Xm(nm + 6), Xm(nm + 7));
        let xm = Om(nm);
        if (1 === xm) {
          if (nm + 16 > Qm) break;
          xm = Om(nm + 8) * 2 ** 32 + Om(nm + 12)
        } else 0 === xm && (xm = Qm - nm);
        if (xm < 8 || nm + xm > Qm) break;
        nm += xm, "moov" === mm ? gm = !0 : "moof" === mm ? Ym = !0 : "mdat" === mm && Ym ? (Ym = !1, cm = nm) : !Ym && cm > 0 && (cm = nm)
      }
      return gm && cm > 0 ? cm : null
    }
    async function aQ(mm, xm) {
      const Qm = await fetch(mm, {
        signal: xm
      });
      if (!Qm.ok) throw new Error(`HTTP ${Qm.status}`);
      return Qm.arrayBuffer()
    }
    class XQ {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aQ,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = mm, this.capacity = xm, this.blobs = new Map
      }
      get(mm, xm) {
        const Qm = OQ(mm, xm),
          am = this.blobs.get(Qm);
        return void 0 === am ? null : (this.remember(Qm, am), am)
      }
      async load(mm, xm, Qm) {
        const am = await xQ(xm, this.fetchPart, Qm),
          Xm = function(mm) {
            const xm = mm.map((mm => new Uint8Array(mm))),
              Qm = QQ(xm);
            return null === Qm ? null : new Blob(function(mm, xm) {
              const Qm = [];
              let am = xm;
              for (const Xm of mm) {
                if (am <= 0) break;
                Qm.push(Xm.byteLength <= am ? Xm : Xm.subarray(0, am)), am -= Xm.byteLength
              }
              return Qm
            }(xm, Qm), {
              type: "video/mp4"
            })
          }(am);
        return null !== Xm && am.length === xm.length && this.remember(OQ(mm, xm.length), Xm), Xm
      }
      remember(mm, xm) {
        this.blobs.delete(mm), this.blobs.set(mm, xm), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function OQ(mm, xm) {
      return `${mm}/${xm}`
    }

    function nQ(mm) {
      const xm = function(mm) {
        return mm.map(((xm, Qm) => {
          const am = mm[Qm + 1];
          return void 0 === am ? xm.endMs : Math.min(xm.endMs, am.startMs)
        }))
      }(mm);
      return mm.map(((mm, Qm) => ({
        ...mm,
        endMs: xm[Qm]
      }))).filter((mm => mm.endMs > mm.startMs))
    }

    function gQ(mm, xm) {
      let Qm = 0,
        am = mm.length - 1;
      for (; Qm <= am;) {
        const Xm = Qm + am >> 1,
          Om = mm[Xm];
        if (xm < Om.startMs) am = Xm - 1;
        else {
          if (!(xm >= Om.endMs)) return Om;
          Qm = Xm + 1
        }
      }
      return null
    }

    function YQ(mm, xm) {
      return (xm - mm.startMs) / 1e3
    }

    function vQ(mm) {
      return Math.max(.4, .1 * mm)
    }

    function cQ(mm) {
      return Math.max(.0625, Math.min(16, mm))
    }
    class KQ {
      constructor(mm, xm, Qm, am, Xm, Om, nm) {
        this.still = xm, this.clock = Qm, this.frameDurationS = am, this.wallNowMs = Xm, this.onLoadFailed = nm, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new XQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = nQ(mm), this.segmentUrls = new mQ(Om), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(mm) {
        var xm, Qm;
        const am = null !== (xm = null !== (Qm = gQ(this.segments, mm)) && void 0 !== Qm ? Qm : this.segments.find((xm => xm.startMs > mm))) && void 0 !== xm ? xm : this.segments.at(-1);
        return void 0 === am ? null : {
          width: am.width,
          height: am.height
        }
      }
      failedAt(mm) {
        const xm = gQ(this.segments, mm);
        return null !== xm && this.failed.has(xm.sequence)
      }
      replaceSegments(mm, xm) {
        for (const Qm of this.slots.values()) this.release(Qm);
        this.slots.clear(), this.failed.clear(), this.segments = nQ(mm), this.segmentUrls.reset(this.segments), this.still = xm
      }
      update(mm) {
        var xm, Qm;
        this.segmentUrls.update(this.segments, mm, this.clock.speed);
        const am = gQ(this.segments, mm),
          Xm = function(mm, xm) {
            const Qm = mm.find((mm => mm.startMs > xm));
            return void 0 === Qm ? null : Qm.startMs - xm <= ("parts" in Qm ? 15e3 : 8e3) ? Qm : null
          }(this.segments, mm);
        this.evictExcept([am, Xm, null !== (xm = null === (Qm = this.shown) || void 0 === Qm ? void 0 : Qm.segment) && void 0 !== xm ? xm : null]), null !== Xm && this.getSlot(Xm), this.showStill(null === am ? function(mm, xm, Qm) {
          if (null === xm) return null;
          const am = mm.at(-1);
          return void 0 === am ? Qm >= xm.atMs - 1e4 ? xm : null : Qm >= am.endMs && Math.abs(xm.atMs - am.endMs) <= 1e4 ? xm : null
        }(this.segments, this.still, mm) : null);
        const Om = null === am ? null : this.getSlot(am);
        if (null !== Om) {
          this.sync(Om, YQ(Om.segment, mm)), Om.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Om.video.seeking && this.show(Om);
          for (const mm of this.slots.values()) mm === Om || mm.video.paused || mm.video.pause()
        } else {
          null === am && this.show(null);
          for (const mm of this.slots.values()) mm.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: mm,
          sumAbsDriftMs: xm,
          maxAbsDriftMs: Qm,
          withinOneFrame: am,
          seeks: Xm
        } = this.stats;
        return {
          frames: mm,
          meanAbsDriftMs: 0 === mm ? 0 : xm / mm,
          maxAbsDriftMs: Qm,
          withinOneFrame: 0 === mm ? 1 : am / mm,
          seeks: Xm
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
      sync(mm, xm) {
        const {
          video: Qm
        } = mm;
        if (Qm.seeking) return;
        const {
          playing: am,
          speed: Xm
        } = this.clock, Om = am && Xm < 16, nm = function(mm) {
          let {
            targetS: xm,
            currentS: Qm,
            playing: am,
            speed: Xm,
            frameDurationS: Om
          } = mm;
          const nm = Qm - xm;
          if (!am) return Math.abs(nm) > Om / 2 ? {
            kind: "seek",
            mediaTimeS: xm
          } : {
            kind: "none"
          };
          if (Math.abs(nm) > vQ(Xm)) return {
            kind: "seek",
            mediaTimeS: xm
          };
          if (Math.abs(nm) < Om / 4) return {
            kind: "rate",
            playbackRate: cQ(Xm)
          };
          const gm = Xm - nm / .5;
          return {
            kind: "rate",
            playbackRate: cQ(Math.max(.5 * Xm, Math.min(1.5 * Xm, gm)))
          }
        }({
          targetS: xm,
          currentS: Qm.currentTime,
          playing: Om,
          speed: Xm,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === nm.kind) {
          const xm = this.seekLatencyS * Xm,
            gm = am ? Om ? Math.min(xm, vQ(Xm) / 2) : xm : 0;
          mm.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Om && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Qm.currentTime = Math.max(0, nm.mediaTimeS + gm)
        } else "rate" === nm.kind && Math.abs(Qm.playbackRate - nm.playbackRate) > .001 && (Qm.playbackRate = nm.playbackRate);
        Om && Qm.paused && Qm.currentTime < Qm.duration ? (Qm.playbackRate = cQ(Xm), Qm.play().catch((mm => {
          console.warn("Replay video refused to play.", mm)
        }))) : Om || Qm.paused || Qm.pause()
      }
      getSlot(mm) {
        const xm = this.slots.get(mm.sequence);
        if (void 0 !== xm) return xm;
        const Qm = "parts" in mm ? this.blobs.get(mm.sequence, mm.parts) : null,
          am = null === Qm ? this.segmentUrls.get(mm.sequence) : null;
        if ("pending" === am) return null;
        if ("failed" === am) return this.failed.has(mm.sequence) || (console.error(`Replay video segment ${mm.sequence} has no URLs to load.`), this.markFailed(mm)), null;
        const Xm = document.createElement("video");
        Xm.className = "brv-video", Xm.muted = !0, Xm.playsInline = !0, Xm.preload = "auto", Xm.disablePictureInPicture = !0;
        const Om = {
          segment: mm,
          video: Xm,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Qm ? this.playBlob(Om, Qm) : null !== am && ("url" in am ? Xm.src = am.url : this.loadParts(Om, am.partUrls)), Xm.addEventListener("seeked", (() => {
          if (null !== Om.seekStartedWallMs) {
            const mm = (this.wallNowMs() - Om.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, mm), Om.seekStartedWallMs = null
          }
        })), Xm.addEventListener("loadeddata", (() => {
          this.slots.get(mm.sequence) === Om && this.failed.delete(mm.sequence)
        })), Xm.addEventListener("error", (() => {
          this.slots.get(mm.sequence) === Om && (console.error(`Replay video segment ${mm.sequence} failed to load.`, Xm.error), this.markFailed(mm))
        })), this.watchFrames(Om), this.element.appendChild(Xm), this.slots.set(mm.sequence, Om), Om
      }
      loadParts(mm, xm) {
        this.blobs.load(mm.segment.sequence, xm, mm.abort.signal).then((xm => {
          if (this.slots.get(mm.segment.sequence) === mm) return null === xm ? (console.error(`Replay video segment ${mm.segment.sequence} has no playable parts.`), void this.markFailed(mm.segment)) : void this.playBlob(mm, xm)
        }), (xm => {
          this.slots.get(mm.segment.sequence) === mm && (console.error(`Replay video segment ${mm.segment.sequence} failed to load.`, xm), this.markFailed(mm.segment))
        }))
      }
      playBlob(mm, xm) {
        mm.objectUrl = URL.createObjectURL(xm), mm.video.src = mm.objectUrl
      }
      markFailed(mm) {
        this.failed.add(mm.sequence), this.onLoadFailed()
      }
      showStill(mm) {
        const xm = null !== mm && mm.url !== this.failedStillUrl ? mm : null;
        null !== xm && this.stillImage.getAttribute("src") !== xm.url && (this.stillImage.src = xm.url);
        const Qm = null !== xm && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Qm !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Qm), this.stillShown = Qm)
      }
      show(mm) {
        var xm;
        this.shown !== mm && (null === (xm = this.shown) || void 0 === xm || xm.video.classList.remove("brv-video-shown"), null === mm || void 0 === mm || mm.video.classList.add("brv-video-shown"), this.shown = mm)
      }
      evictExcept(mm) {
        for (const [xm, Qm] of this.slots) mm.includes(Qm.segment) || (this.release(Qm), this.slots.delete(xm))
      }
      release(mm) {
        this.shown === mm && (this.shown = null), mm.abort.abort(), mm.video.pause(), mm.video.removeAttribute("src"), mm.video.load(), mm.video.remove(), null !== mm.objectUrl && URL.revokeObjectURL(mm.objectUrl)
      }
      watchFrames(mm) {
        const {
          video: xm
        } = mm;
        if ("function" !== typeof xm.requestVideoFrameCallback) return;
        const Qm = (am, Xm) => {
          if (!this.slots.has(mm.segment.sequence)) return;
          const Om = xm.ownerDocument.defaultView,
            nm = null === Om ? 0 : Om.performance.timeOrigin - performance.timeOrigin,
            gm = YQ(mm.segment, this.clock.timeAtWall(Xm.expectedDisplayTime + nm)),
            Ym = this.lastPresented,
            cm = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Ym && Ym.slot === mm && cm && this.clock.playing && Xm.mediaTime > Ym.mediaTimeS) {
            const mm = Math.abs(function(mm, xm, Qm) {
              return Qm < mm ? 1e3 * (Qm - mm) : 1e3 * Math.max(0, Qm - xm)
            }(Ym.mediaTimeS, Xm.mediaTime, Ym.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += mm, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, mm), mm <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: mm,
            mediaTimeS: Xm.mediaTime,
            clockMediaTimeS: gm
          }, xm.requestVideoFrameCallback(Qm)
        };
        xm.requestVideoFrameCallback(Qm)
      }
    }
    const yQ = 1 / 30,
      eQ = ["#noa-canvas", "#noa-container"];
    class FQ {
      constructor(mm, xm) {
        var Qm, am, Xm, Om, nm, gm, Ym, cm;
        let Km = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Py = () => {
          this.frame = requestAnimationFrame(this.Py);
          const mm = performance.now();
          this.applySkips();
          const xm = this.clock.timeMs();
          this.annotations.update(xm, this.clock.speed), this.videoLayer.update(xm), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(xm)) : this.domLayer.update(xm, this.clock.playing, mm);
          const Qm = this.getState();
          (null === this.lastState || function(mm, xm) {
            return Object.keys(mm).some((Qm => "positionMs" === Qm ? Math.floor(mm.positionMs / 1e3) !== Math.floor(xm.positionMs / 1e3) : mm[Qm] !== xm[Qm]))
          }(Qm, this.lastState)) && this.emitState(Qm)
        };
        const ym = () => performance.now();
        this.lowFps = null !== (Qm = Km.lowFps) && void 0 !== Qm ? Qm : 25;
        const em = new lm(xm.domEvents);
        this.timeline = new wm(xm.windows.length > 0 ? xm.windows : [Em(xm, em)]), this.chapters = [...xm.chapters].sort(((mm, xm) => mm.startMs - xm.startMs)), this.annotations = new yx(xm, em, this.timeline, {
          inactivityThresholdMs: null !== (am = Km.inactivityThresholdMs) && void 0 !== am ? am : 1e4,
          loadTelemetryChunk: null !== (Xm = Km.loadTelemetryChunk) && void 0 !== Xm ? Xm : null,
          telemetryUrls: null !== (Om = Km.telemetryUrls) && void 0 !== Om ? Om : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Xx(null !== (nm = Km.refreshUrls) && void 0 !== nm ? nm : null, (mm => {
          this.videoLayer.replaceSegments(Im(mm.videoSegments), mm.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(mm.telemetryChunks)
        })), this.clock = new Bm(this.timeline.startMs, ym), this.stage = new Hx(mm, (() => {
          var mm;
          null === (mm = this.domLayer) || void 0 === mm || mm.invalidateCanvasRect()
        })), this.videoLayer = new KQ(Im(xm.videoSegments), xm.still, this.clock, yQ, ym, null !== (gm = Km.segmentUrls) && void 0 !== gm ? gm : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Cx.create(this.stage.element, xm.domEvents, xm.recordedPointer, em, null !== (Ym = Km.canvasSelectors) && void 0 !== Ym ? Ym : eQ, null !== (cm = Km.resourceHosts) && void 0 !== cm ? cm : [], this.videoLayer, (mm => {
          this.stage.setViewport(mm)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Py()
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
        this.clock.pause(), this.seekBy(mm * yQ * 1e3)
      }
      setSpeed(mm) {
        var xm;
        this.clock.setSpeed(mm), null === (xm = this.domLayer) || void 0 === xm || xm.setSpeed(mm), this.emit()
      }
      setSkipInactive(mm) {
        this.skipInactive = mm, this.emit()
      }
      goToChapter(mm) {
        const xm = this.clock.timeMs(),
          Qm = 1 === mm ? this.chapters.find((mm => mm.startMs > xm + 500)) : this.chapters.findLast((mm => mm.startMs < xm - 2e3));
        void 0 !== Qm && this.seekToTime(Qm.startMs)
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
        const xm = this.clock.timeMs(),
          Qm = this.timeline.nextPlayableTime(xm);
        if (null === Qm) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const am = this.skipInactive ? this.annotations.inactiveRanges.find((mm => Qm >= mm.startMs && Qm < mm.endMs - 500)) : void 0,
          Xm = null !== (mm = null === am || void 0 === am ? void 0 : am.endMs) && void 0 !== mm ? mm : Qm;
        Xm !== xm && this.seekToTime(Xm)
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
        for (const xm of this.listeners) xm(mm)
      }
    }
    const bQ = 2500,
      VQ = 5;

    function DQ(mm) {
      let {
        label: xm,
        held: Qm,
        wide: am = !1
      } = mm;
      return (0, Dm.jsx)("span", {
        className: `brv-key${Qm?" brv-key-held":""}${am?" brv-key-wide":""}`,
        children: xm
      })
    }
    const uQ = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function PQ(mm) {
      const [xm, Qm] = (0, am.useState)({
        bits: 0,
        presses: []
      });
      return (0, am.useEffect)((() => {
        let xm = 0,
          am = "";
        const Xm = () => {
          xm = requestAnimationFrame(Xm);
          const Om = mm.timeline.toTime(mm.getPositionMs()),
            {
              actions: nm,
              keys: gm
            } = mm.input,
            em = function(mm, xm) {
              const Qm = cm(mm, xm);
              return Qm < 0 ? 0 : mm[Qm].bits
            }(nm, Om),
            Fm = function(mm, xm, Qm, am) {
              const Xm = Math.floor(xm / Qm) * Qm,
                Om = new Map;
              for (let nm = cm(mm, Xm + Qm); nm >= 0 && mm[nm].atMs >= Xm; nm--) {
                const xm = mm[nm];
                if (!xm.down || !xm.inPlay || xm.atMs === Xm + Qm) continue;
                const am = {
                    code: xm.code,
                    unbound: Ym(xm)
                  },
                  gm = Km(am),
                  cm = Om.get(gm);
                void 0 === cm ? Om.set(gm, {
                  key: am,
                  presses: 1
                }) : cm.presses++
              }
              return [...Om].sort(((mm, xm) => ym([mm[0], mm[1].presses], [xm[0], xm[1].presses]))).slice(0, am).map((mm => {
                let [, {
                  key: xm
                }] = mm;
                return xm
              }))
            }(gm, Om, bQ, VQ),
            bm = `${em};${Fm.map((mm=>Km(mm))).join(",")}`;
          bm !== am && (am = bm, Qm({
            bits: em,
            presses: Fm
          }))
        };
        return Xm(), () => {
          cancelAnimationFrame(xm)
        }
      }), [mm]), xm
    }

    function tQ(mm) {
      let {
        controller: xm,
        labels: Qm
      } = mm;
      const {
        bits: am,
        presses: Xm
      } = PQ(xm), Om = mm => function(mm, xm) {
        return 0 !== (mm & 1 << nm.indexOf(xm))
      }(am, mm);
      return (0, Dm.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Dm.jsx)("div", {
          className: "brv-input-slot",
          children: Xm.map((mm => {
            const xm = Fm(mm.code);
            return (0, Dm.jsx)("span", {
              className: mm.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: mm.unbound ? Qm.unboundKey(xm) : xm
            }, Km(mm))
          }))
        }), (0, Dm.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Dm.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Dm.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Dm.jsx)(DQ, {
                label: "W",
                held: Om("forward")
              })
            }), (0, Dm.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Dm.jsx)(DQ, {
                label: "A",
                held: Om("left")
              }), (0, Dm.jsx)(DQ, {
                label: "S",
                held: Om("backward")
              }), (0, Dm.jsx)(DQ, {
                label: "D",
                held: Om("right")
              })]
            }), (0, Dm.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Dm.jsx)(DQ, {
                label: "Shift",
                held: Om("sprint")
              }), (0, Dm.jsx)(DQ, {
                label: "Ctrl",
                held: Om("crouch")
              }), (0, Dm.jsx)(DQ, {
                label: "Space",
                held: Om("jump"),
                wide: !0
              })]
            })]
          }), (0, Dm.jsx)("div", {
            className: "brv-mouse",
            children: uQ.map((mm => {
              let {
                action: xm,
                className: Qm
              } = mm;
              return (0, Dm.jsx)("span", {
                className: `${Qm}${Om(xm)?" brv-key-held":""}`
              }, xm)
            }))
          })]
        })]
      })
    }
    const JQ = {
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

    function AQ(mm) {
      let {
        path: xm
      } = mm;
      return (0, Dm.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Dm.jsx)("path", {
          d: xm
        })
      })
    }
    const ZQ = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function kQ(mm) {
      let {
        label: xm,
        onClick: Qm,
        children: am
      } = mm;
      return (0, Dm.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: xm,
        "aria-label": xm,
        onClick: Qm,
        children: am
      })
    }

    function oQ(mm) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === mm ? document.exitFullscreen() : mm.requestFullscreen()).catch((mm => {
        console.warn("Couldn't toggle fullscreen.", mm)
      }))
    }

    function SQ(mm) {
      let {
        data: xm,
        className: Qm,
        autoPlay: Xm = !1,
        options: Om,
        labels: nm = JQ,
        onController: gm
      } = mm;
      const Ym = (0, am.useRef)(null),
        cm = (0, am.useRef)(null),
        Km = (0, am.useRef)(Om);
      Km.current = Om;
      const ym = (0, am.useRef)(Xm);
      ym.current = Xm;
      const em = (0, am.useRef)(gm);
      em.current = gm;
      const [Fm, bm] = (0, am.useState)(null), [Vm, um] = (0, am.useState)(null), [tm, Jm] = (0, am.useState)(!0), Am = () => {
        Jm((mm => !mm))
      };
      (0, am.useEffect)((() => {
        var mm;
        ! function(mm) {
          if (null !== mm.getElementById(qx)) return;
          const xm = mm.createElement("style");
          xm.id = qx, xm.textContent = Lx, mm.head.appendChild(xm)
        }(document);
        const Qm = new FQ(Ym.current, xm, Km.current),
          am = Qm.subscribe(um);
        return bm(Qm), null === (mm = em.current) || void 0 === mm || mm.call(em, Qm), ym.current && Qm.play(), cm.current.focus({
          preventScroll: !0
        }), () => {
          var mm;
          am(), Qm.destroy(), null === (mm = em.current) || void 0 === mm || mm.call(em, null)
        }
      }), [xm]);
      const km = null !== Fm && Fm.input.inputRecorded,
        om = null === Fm || null === Vm ? void 0 : Fm.chapters.findLast((mm => Fm.timeline.toPosition(mm.startMs) <= Vm.positionMs));
      return (0, Dm.jsxs)("div", {
        ref: cm,
        className: void 0 === Qm ? "brv-player" : `brv-player ${Qm}`,
        tabIndex: 0,
        onKeyDown: mm => {
          if (mm.target instanceof HTMLSelectElement) return;
          if (" " === mm.key && mm.target !== mm.currentTarget && mm.target instanceof HTMLButtonElement) return;
          const xm = function(mm) {
            let {
              key: xm,
              shiftKey: Qm,
              ctrlKey: am,
              metaKey: Xm,
              altKey: Om
            } = mm;
            if (am || Xm || Om) return null;
            const nm = Number(xm) - 1;
            if (/^[1-9]$/.test(xm) && nm < hm.length) return {
              type: "setSpeed",
              speed: hm[nm]
            };
            switch (xm.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Qm ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Qm ? 1e3 : 5e3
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
                  type: "chapter", direction: Qm ? -1 : 1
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
          null !== xm && null !== Fm && null !== Vm && (mm.preventDefault(), function(mm, xm, Qm, am) {
            switch (xm.type) {
              case "togglePlay":
                mm.togglePlay();
                break;
              case "seekBy":
                mm.seekBy(xm.deltaMs);
                break;
              case "stepFrame":
                mm.stepFrame(xm.direction);
                break;
              case "setSpeed":
                mm.setSpeed(xm.speed);
                break;
              case "chapter":
                mm.goToChapter(xm.direction);
                break;
              case "toggleSkipInactive":
                mm.setSkipInactive(!Qm.skipInactive);
                break;
              case "toggleFullscreen":
                oQ(am.root);
                break;
              case "toggleKeys":
                am.toggleKeys()
            }
          }(Fm, xm, Vm, {
            root: mm.currentTarget,
            toggleKeys: Am
          }))
        },
        children: [(0, Dm.jsxs)("div", {
          ref: Ym,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === Fm || void 0 === Fm || Fm.togglePlay()
          },
          children: [null !== Vm && null !== Vm.notice && (0, Dm.jsx)("div", {
            className: "brv-overlay",
            children: nm[Vm.notice]
          }), null !== Fm && tm && km && (0, Dm.jsx)(tQ, {
            controller: Fm,
            labels: nm
          })]
        }), null !== Fm && null !== Vm && (0, Dm.jsxs)(Dm.Fragment, {
          children: [(0, Dm.jsx)(Zm, {
            controller: Fm,
            frames: Fm.frames,
            input: Fm.input,
            markers: Fm.markers,
            inactiveRanges: Fm.inactiveRanges,
            videoGaps: Fm.videoGaps,
            labels: nm
          }), Fm.chapters.length > 1 && (0, Dm.jsx)("div", {
            className: "brv-chapters",
            children: Fm.chapters.map((mm => (0, Dm.jsxs)("button", {
              type: "button",
              className: mm === om ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Fm.seekToPosition(Fm.timeline.toPosition(mm.startMs))
              },
              children: [mm.label, " \xb7 ", Pm(mm.endMs - mm.startMs)]
            }, mm.startMs)))
          }), (0, Dm.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Dm.jsx)(kQ, {
              label: Vm.playing ? nm.pause : nm.play,
              onClick: () => {
                Fm.togglePlay()
              },
              children: (0, Dm.jsx)(AQ, {
                path: Vm.playing ? ZQ.pause : ZQ.play
              })
            }), (0, Dm.jsxs)("span", {
              className: "brv-time",
              children: [Pm(Vm.positionMs), " / ", Pm(Vm.durationMs)]
            }), (0, Dm.jsx)("select", {
              className: "brv-speed",
              value: Vm.speed,
              title: `${nm.speed} (1-${hm.length})`,
              "aria-label": nm.speed,
              onChange: mm => {
                Fm.setSpeed(Number(mm.target.value))
              },
              children: hm.map((mm => (0, Dm.jsxs)("option", {
                value: mm,
                children: [mm, "x"]
              }, mm)))
            }), (0, Dm.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Vm.skipInactive,
              title: `${nm.skipInactive} (S)`,
              onClick: () => {
                Fm.setSkipInactive(!Vm.skipInactive)
              },
              children: [(0, Dm.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nm.skipInactive]
            }), km && (0, Dm.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": tm,
              title: `${nm.keys} (I)`,
              onClick: Am,
              children: [(0, Dm.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nm.keys]
            }), document.fullscreenEnabled && (0, Dm.jsx)(kQ, {
              label: nm.fullscreen,
              onClick: () => {
                oQ(cm.current)
              },
              children: (0, Dm.jsx)(AQ, {
                path: ZQ.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var TQ = Qm(8793);
    const rQ = ["bloxd.io", window.location.hostname];

    function dQ(mm) {
      let {
        gameAnalyticsId: xm,
        recordingId: Qm,
        userContext: Xm,
        autoPlay: Om
      } = mm;
      const {
        t: nm
      } = (0, om.A)(), [gm, Ym] = (0, am.useState)({
        status: "loading"
      }), [cm, Km] = (0, am.useState)(0), ym = (0, am.useMemo)((() => function(mm) {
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
          fps: xm => mm("studio:replayFps", {
            fps: xm
          }),
          keys: mm("studio:replayKeys"),
          unboundKey: xm => mm("studio:replayUnboundKey", {
            key: xm
          }),
          unboundKeys: xm => mm("studio:replayUnboundKeys", {
            keys: xm
          })
        }
      }(nm)), [nm]), em = (0, am.useMemo)((() => ({
        resourceHosts: rQ,
        loadTelemetryChunk: sm.z,
        refreshUrls: async () => (0, sm.t)(await TQ.c.getReplay(Xm, xm, Qm)),
        segmentUrls: {
          load: async mm => (await TQ.c.getReplaySegmentUrls(Xm, xm, Qm, mm, [])).videoSegments,
          maxSequences: fm.b
        },
        telemetryUrls: {
          load: async mm => (await TQ.c.getReplaySegmentUrls(Xm, xm, Qm, [], mm)).telemetrySegments,
          maxSequences: fm.j
        }
      })), [xm, Qm]);
      return (0, am.useEffect)((() => {
        let mm = !1;
        return Ym({
          status: "loading"
        }), (0, sm.B)({
          getReplay: () => TQ.c.getReplay(Xm, xm, Qm),
          loadDomEvents: sm.v,
          onPreparing: () => {
            Ym({
              status: "preparing"
            })
          },
          wait: mm => new Promise((xm => {
            setTimeout(xm, mm)
          })),
          isCancelled: () => mm
        }).then((xm => {
          if (!mm && null !== xm) {
            const mm = (0, sm.u)(xm.replay, xm.domEvents, (mm => nm("studio:replayVisit", {
              number: mm
            })));
            Ym({
              status: "loaded",
              value: mm
            })
          }
        })).catch((xm => {
          console.error("Failed to load studio replay", xm), mm || Ym({
            status: "error",
            message: (0, sm.o)(xm, nm("studio:replayLoadFailed"))
          })
        })), () => {
          mm = !0
        }
      }), [xm, Qm, cm]), "loading" === gm.status ? (0, Dm.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Dm.jsx)(Tm.c, {})
      }) : "preparing" === gm.status ? (0, Dm.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Dm.jsx)(Tm.c, {}), nm("studio:replayPreparing")]
      }) : "error" === gm.status ? (0, Dm.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [gm.message, (0, Dm.jsx)(rm._, {
          onClick: () => {
            Km((mm => mm + 1))
          },
          children: nm("general:tryAgain")
        })]
      }) : (0, Dm.jsx)(SQ, {
        className: "StudioReplayPlayer",
        data: gm.value,
        labels: ym,
        options: em,
        autoPlay: Om || cm > 0
      })
    }

    function sQ(mm) {
      let {
        onPlay: xm
      } = mm;
      const {
        t: Qm
      } = (0, om.A)();
      return (0, Dm.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Qm("general:play"),
        onClick: xm,
        children: (0, Dm.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Dm.jsx)(dm.d, {
            name: "play"
          })
        })
      })
    }
    var GQ = Qm(1523);
    const fQ = sm.L.replay,
      hQ = sm.L.filters,
      UQ = sm.L.endedAt,
      NQ = {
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
      wQ = {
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

    function IQ(mm) {
      let {
        item: xm,
        selected: Qm,
        onSelect: am
      } = mm;
      const {
        t: Xm
      } = (0, om.A)(), nm = (0, sm.q)(xm);
      return (0, Dm.jsxs)("button", {
        type: "button",
        className: Om()("StudioReplayListItem", {
          StudioReplayListItemSelected: Qm
        }),
        onClick: am,
        children: [(0, Dm.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Dm.jsx)("span", {
            children: (0, sm.n)(xm.startedAtMs)
          }), (0, Dm.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Pm(xm.inGameDurationMs)
          })]
        }), nm.length > 0 && (0, Dm.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: nm.map((mm => (0, Dm.jsx)("span", {
            className: Om()("StudioReplayTag", `StudioReplayTag-${mm}`),
            children: Xm(wQ[mm])
          }, mm)))
        })]
      })
    }

    function EQ(mm) {
      let {
        gameAnalyticsId: xm,
        userContext: Qm,
        availability: am
      } = mm;
      const {
        t: Xm
      } = (0, om.A)();
      return "on" === am ? (0, Dm.jsx)(BQ, {
        gameAnalyticsId: xm,
        userContext: Qm
      }) : "failed" === am ? (0, Dm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dm.jsx)(dm.d, {
          name: "face-dizzy"
        }), Xm("studio:replaysStartFailed"), (0, Dm.jsx)(rm._, {
          onClick: () => {
            km.b.startNow()
          },
          children: Xm("general:tryAgain")
        })]
      }) : (0, Dm.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Dm.jsx)(Tm.c, {})
      })
    }

    function BQ(mm) {
      var xm, Qm;
      let {
        gameAnalyticsId: Xm,
        userContext: nm
      } = mm;
      const {
        t: gm
      } = (0, om.A)(), Ym = function(mm, xm) {
        const {
          t: Qm
        } = (0, om.A)(), [Xm, Om] = (0, am.useState)({
          status: "loading"
        });
        return (0, am.useEffect)((() => {
          let am = !1;
          return Om({
            status: "loading"
          }), TQ.c.listReplays(xm, mm).then((mm => {
            am || Om({
              status: "loaded",
              value: mm
            })
          })).catch((mm => {
            console.error("Failed to list studio replays", mm), am || Om({
              status: "error",
              message: (0, sm.o)(mm, Qm("studio:replaysLoadFailed"))
            })
          })), () => {
            am = !0
          }
        }), [mm]), Xm
      }(Xm, nm), [cm, Km] = (0, Sm.p)(), ym = (0, sm.G)(cm.get(hQ)), em = (0, sm.F)(cm.get(UQ)), Fm = cm.get(fQ), bm = "loaded" === Ym.status ? (0, sm.d)(Ym.value.recordings, ym, em) : [], Vm = "loaded" === Ym.status ? (0, sm.O)(Ym.value.recordings, bm, Fm) : [], um = null !== (xm = null !== Fm && void 0 !== Fm ? Fm : null === (Qm = Vm[0]) || void 0 === Qm ? void 0 : Qm.recordingId) && void 0 !== xm ? xm : null, [Pm, tm] = (0, am.useState)(Fm), [Jm, Am] = (0, am.useState)(!1), Zm = (0, am.useRef)(null), km = (0, am.useRef)(null !== Fm), fm = (0, am.useRef)(null);

      function hm(mm) {
        mm === Pm && mm === um || (fm.current = null, km.current = !0, Am(!0), tm(mm), Km((xm => {
          (0, Sm.j)(xm, fQ, mm)
        }), {
          push: !0
        }))
      }

      function Um(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        um !== Pm && (fm.current = um), Km((Qm => {
          (0, Sm.j)(Qm, fQ, um), (0, Sm.j)(Qm, hQ, (0, sm.l)(mm)), xm && (0, Sm.j)(Qm, UQ, null)
        }))
      }
      if ((0, am.useEffect)((() => {
          null !== Fm && Fm !== fm.current && tm(Fm)
        }), [Fm]), (0, am.useEffect)((() => {
          km.current && null !== Zm.current && (km.current = !1, Zm.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Pm, Ym.status]), "loading" === Ym.status) return (0, Dm.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Dm.jsx)(Tm.c, {})
      });
      if ("error" === Ym.status) return (0, Dm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dm.jsx)(dm.d, {
          name: "face-dizzy"
        }), Ym.message]
      });
      const {
        recordings: Nm,
        dailyQuota: wm
      } = Ym.value;
      if (0 === Nm.length) return (0, Dm.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dm.jsx)(dm.d, {
          name: "video"
        }), gm(0 === wm ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Im = sm.K.filter((mm => Nm.some((xm => (0, sm.E)(xm, mm))))),
        Em = um !== Pm;
      return (0, Dm.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Dm.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== em && (0, Dm.jsxs)(rm._, {
            active: !0,
            onClick: () => {
              Um(ym, !0)
            },
            children: [gm("studio:replaysFilterEndedAt", {
              minutes: (0, Gm.w)(em.minute, em.orLonger ? em.minute : 1 / 0)
            }), (0, Dm.jsx)(dm.d, {
              name: "xmark"
            })]
          }), Im.map((mm => (0, Dm.jsx)(rm._, {
            active: ym.includes(mm),
            onClick: () => {
              ! function(mm) {
                Um(ym.includes(mm) ? ym.filter((xm => xm !== mm)) : [...ym, mm])
              }(mm)
            },
            children: gm(NQ[mm])
          }, mm))), wm > 0 && (0, Dm.jsx)("span", {
            className: "StudioReplaysQuota",
            children: gm("studio:replaysQuota", {
              count: wm
            })
          })]
        }), (0, Dm.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Dm.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === bm.length && (0, Dm.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [gm("studio:replaysNoMatch"), (0, Dm.jsx)(rm._, {
                onClick: () => {
                  Um([], !0)
                },
                children: gm("studio:replaysClearFilters")
              })]
            }), Vm.map((mm => (0, Dm.jsx)(IQ, {
              item: mm,
              selected: mm.recordingId === um,
              onSelect: () => {
                hm(mm.recordingId)
              }
            }, mm.recordingId)))]
          }), null !== um && (0, Dm.jsxs)(GQ.e, {
            level: 2,
            surface: "page",
            ref: Zm,
            className: Om()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Em
            }),
            children: [!Em && (0, Dm.jsx)(dQ, {
              gameAnalyticsId: Xm,
              recordingId: um,
              userContext: nm,
              autoPlay: Jm
            }, um), Em && (0, Dm.jsx)(sQ, {
              onPlay: () => {
                hm(um)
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