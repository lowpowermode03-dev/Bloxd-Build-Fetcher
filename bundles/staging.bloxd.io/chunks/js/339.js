export const id = 339;
export const ids = [339];
export const modules = {
  44338: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => kx
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw);
    const vw = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Ow = 3e3;

    function Ww(ww) {
      return ww.down && ww.inPlay && !ww.bound
    }

    function Sw(ww, dw) {
      let xw = 0,
        sw = ww.length;
      for (; xw < sw;) {
        const Kw = xw + sw >> 1;
        ww[Kw].atMs <= dw ? xw = Kw + 1 : sw = Kw
      }
      return xw - 1
    }

    function Cw(ww) {
      let {
        code: dw,
        unbound: xw
      } = ww;
      return `${dw}:${xw}`
    }

    function Hw(ww, dw) {
      return dw[1] - ww[1] || (ww[0] < dw[0] ? -1 : 1)
    }
    const bw = {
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

    function mw(ww) {
      var dw;
      const xw = bw[ww];
      if (void 0 !== xw) return xw;
      const sw = null !== (dw = /^(?:Key|Digit)(.)$/.exec(ww)) && void 0 !== dw ? dw : /^Numpad(.+)$/.exec(ww);
      return null !== sw ? ww.startsWith("Numpad") ? `Num ${sw[1]}` : sw[1] : ww
    }
    const Dw = 250,
      Yw = 60;
    var tw = xw(1446);
    const Mw = 6;

    function nw(ww) {
      const dw = Math.max(0, Math.floor(ww / 1e3)),
        xw = Math.floor(dw / 3600),
        sw = Math.floor(dw % 3600 / 60),
        Kw = String(dw % 60).padStart(2, "0");
      return xw > 0 ? `${xw}:${String(sw).padStart(2,"0")}:${Kw}` : `${sw}:${Kw}`
    }

    function Vw(ww, dw) {
      return getComputedStyle(ww).getPropertyValue(dw).trim()
    }

    function Iw(ww, dw) {
      switch (ww.kind) {
        case "note":
          return ww.label;
        case "hidden":
          return dw.tabHidden;
        default:
          return dw[ww.kind]
      }
    }

    function Nw(ww) {
      let {
        draw: dw,
        className: xw
      } = ww;
      const Kw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        const ww = Kw.current,
          xw = ww.getContext("2d");
        if (null === dw || null === xw) return;
        const {
          clientWidth: sw,
          clientHeight: ow
        } = ww, vw = window.devicePixelRatio;
        ww.width = Math.round(sw * vw), ww.height = Math.round(ow * vw), xw.setTransform(vw, 0, 0, vw, 0, 0), dw(xw, sw, ow, ww)
      }), [dw]), (0, tw.jsx)("canvas", {
        ref: Kw,
        className: xw
      })
    }

    function Pw(ww) {
      let {
        controller: dw,
        frames: xw,
        input: Kw,
        markers: ow,
        inactiveRanges: vw,
        videoGaps: Sw,
        labels: Cw
      } = ww;
      const {
        timeline: bw
      } = dw, Pw = (0, sw.useRef)(null), [yw, Ew] = (0, sw.useState)(0), [fw, Jw] = (0, sw.useState)(null), pw = (0, sw.useRef)(null), Tw = Math.max(1, bw.durationMs);
      ! function(ww, dw, xw) {
        (0, sw.useEffect)((() => {
          let sw = 0,
            Kw = NaN;
          const ow = () => {
            var vw;
            sw = requestAnimationFrame(ow);
            const Ow = (null !== (vw = dw.current) && void 0 !== vw ? vw : ww.getPositionMs()) / Math.max(1, ww.timeline.durationMs) * 100;
            Ow !== Kw && (Kw = Ow, xw.current.style.setProperty("--brv-position", `${Ow}%`))
          };
          return ow(), () => {
            cancelAnimationFrame(sw)
          }
        }), [ww])
      }(dw, pw, Pw), (0, sw.useEffect)((() => {
        const ww = Pw.current,
          dw = new ResizeObserver((() => {
            Ew(ww.clientWidth)
          }));
        return dw.observe(ww), () => {
          dw.disconnect()
        }
      }), []);
      const Uw = (0, sw.useMemo)((() => 0 === yw ? null : function(ww, dw, xw) {
          const sw = Math.max(1, Math.min(xw, Math.floor(dw.durationMs / Dw))),
            Kw = dw.durationMs / sw,
            ow = new Array(sw).fill(0);
          for (const vw of ww) dw.contains(vw.atMs) && ow[Math.min(sw - 1, Math.floor(dw.toPosition(vw.atMs) / Kw))]++;
          return {
            bucketMs: Kw,
            fps: ow.map((ww => 0 === ww ? null : 1e3 * ww / Kw))
          }
        }(xw, bw, Math.round(yw))), [xw, bw, yw]),
        iw = dw.lowFps,
        aw = (0, sw.useMemo)((() => null === Uw ? null : (ww, dw, xw, sw) => {
          ! function(ww, dw, xw, sw, Kw, ow) {
            ww.clearRect(0, 0, xw, sw);
            const vw = xw / dw.fps.length;
            dw.fps.forEach(((dw, xw) => {
              if (null === dw) return;
              const Ow = Math.max(1, Math.min(dw, Yw) / Yw * sw);
              ww.fillStyle = dw < Kw ? ow.lowFps : ow.fps, ww.fillRect(xw * vw, sw - Ow, Math.max(1, vw), Ow)
            }))
          }(ww, Uw, dw, xw, iw, {
            fps: Vw(sw, "--brv-fps"),
            lowFps: Vw(sw, "--brv-low-fps")
          })
        }), [Uw, iw]),
        Aw = (0, sw.useMemo)((() => {
          if (0 === yw || !Kw.inputRecorded) return null;
          const ww = function(ww, dw, xw) {
            const sw = Math.max(1, dw.durationMs) / xw,
              Kw = new Array(xw).fill(0),
              ow = new Array(xw).fill(0);
            for (const vw of ww) {
              if (!vw.down || !dw.contains(vw.atMs)) continue;
              const ww = Math.min(xw - 1, Math.floor(dw.toPosition(vw.atMs) / sw));
              Kw[ww]++, Ww(vw) && ow[ww]++
            }
            return {
              presses: Kw,
              unbound: ow
            }
          }(Kw.keys, bw, Math.max(1, Math.round(yw)));
          return (dw, xw, sw, Kw) => {
            ! function(ww, dw, xw, sw, Kw) {
              ww.clearRect(0, 0, xw, sw);
              const ow = xw / dw.presses.length;
              dw.presses.forEach(((xw, vw) => {
                if (0 === xw) return;
                const Ow = dw.unbound[vw] > 0;
                ww.globalAlpha = Ow ? 1 : Math.min(1, .35 + .15 * xw), ww.fillStyle = Ow ? Kw.unbound : Kw.presses, ww.fillRect(vw * ow, 0, Math.max(Ow ? 2 : 1, ow), sw)
              })), ww.globalAlpha = 1
            }(dw, ww, xw, sw, {
              presses: Vw(Kw, "--brv-key-press"),
              unbound: Vw(Kw, "--brv-key-unbound")
            })
          }
        }), [Kw, bw, yw]),
        jw = (0, sw.useMemo)((() => function(ww) {
          const dw = [];
          for (const sw of ww) {
            var xw;
            if (!Ww(sw)) continue;
            let ww = dw.at(-1);
            (void 0 === ww || sw.atMs - ww.endMs > Ow) && (ww = {
              startMs: sw.atMs,
              endMs: sw.atMs,
              counts: new Map
            }, dw.push(ww)), ww.endMs = sw.atMs, ww.counts.set(sw.code, (null !== (xw = ww.counts.get(sw.code)) && void 0 !== xw ? xw : 0) + 1)
          }
          return dw.map((ww => {
            let {
              startMs: dw,
              endMs: xw,
              counts: sw
            } = ww;
            return {
              startMs: dw,
              endMs: xw,
              keys: [...sw].sort(Hw)
            }
          }))
        }(Kw.keys.filter((ww => bw.contains(ww.atMs))))), [Kw.keys, bw]),
        hw = ww => bw.toPosition(ww) / Tw * 100,
        qw = ww => hw(ww) / 100 * yw,
        uw = ww => {
          const dw = Pw.current.getBoundingClientRect();
          return {
            px: ww - dw.left,
            positionMs: Math.max(0, Math.min(dw.width, ww - dw.left)) / dw.width * Tw
          }
        },
        rw = null === fw || 0 === yw ? null : {
          px: fw,
          positionMs: Math.max(0, Math.min(yw, fw)) / yw * Tw
        },
        lw = null === rw || null === Uw ? null : function(ww, dw) {
          const xw = Math.max(0, Math.min(ww.fps.length - 1, Math.floor(dw / ww.bucketMs))),
            sw = ww.fps[xw];
          return null === sw ? null : Math.round(sw)
        }(Uw, rw.positionMs),
        kw = null !== rw && Sw.some((ww => rw.px >= qw(ww.startMs) && rw.px < qw(ww.endMs))),
        Qw = null === rw ? void 0 : ow.find((ww => {
          var dw;
          return rw.px >= qw(ww.atMs) - Mw && rw.px <= qw(null !== (dw = ww.endMs) && void 0 !== dw ? dw : ww.atMs) + Mw
        })),
        Rw = null === rw ? void 0 : jw.find((ww => rw.px >= qw(ww.startMs) - Mw && rw.px <= qw(ww.endMs) + Mw));
      return (0, tw.jsxs)("div", {
        ref: Pw,
        className: Kw.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ww => {
          ww.currentTarget.setPointerCapture(ww.pointerId);
          const dw = uw(ww.clientX);
          Jw(dw.px), pw.current = dw.positionMs
        },
        onPointerMove: ww => {
          const dw = uw(ww.clientX);
          Jw(dw.px), null !== pw.current && (pw.current = dw.positionMs)
        },
        onPointerUp: ww => {
          null !== pw.current && (dw.seekToPosition(uw(ww.clientX).positionMs), pw.current = null)
        },
        onPointerCancel: () => {
          pw.current = null, Jw(null)
        },
        onPointerLeave: () => {
          Jw(null)
        },
        children: [(0, tw.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, tw.jsx)(Nw, {
            draw: aw,
            className: "brv-seekbar-canvas"
          }), vw.map((ww => {
            const dw = hw(ww.startMs);
            return (0, tw.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${dw}%`,
                width: hw(ww.endMs) - dw + "%"
              }
            }, ww.startMs)
          })), Sw.map((ww => {
            const dw = hw(ww.startMs);
            return (0, tw.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${dw}%`,
                width: hw(ww.endMs) - dw + "%"
              }
            }, ww.startMs)
          })), (0, tw.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== rw && (0, tw.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: rw.px
            }
          })]
        }), Kw.inputRecorded && (0, tw.jsx)(Nw, {
          draw: Aw,
          className: "brv-seekbar-input"
        }), (0, tw.jsx)("div", {
          className: "brv-seekbar-markers",
          children: ow.map(((ww, dw) => {
            var xw;
            const sw = hw(ww.atMs),
              Kw = void 0 !== ww.endMs;
            return (0, tw.jsx)("div", {
              className: `brv-marker brv-marker-${ww.kind}${Kw?" brv-marker-range":""}`,
              style: {
                left: `${sw}%`,
                width: Kw ? hw(null !== (xw = ww.endMs) && void 0 !== xw ? xw : ww.atMs) - sw + "%" : void 0
              }
            }, dw)
          }))
        }), (0, tw.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== rw && (0, tw.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: rw.px
          },
          children: [nw(rw.positionMs), null !== lw && ` \xb7 ${Cw.fps(lw)}`, void 0 !== Qw && ` \xb7 ${Iw(Qw,Cw)}`, kw && ` \xb7 ${Cw.videoGap}`, void 0 !== Rw && ` \xb7 ${Cw.unboundKeys((zw=Rw.keys,zw.map((ww=>{let[dw,xw]=ww;return xw>1?`${mw(dw)} \xd7${xw}`:mw(dw)})).join(", ")))}`]
        })]
      });
      var zw
    }
    var yw = xw(7888),
      Ew = xw(1567),
      fw = xw(7659),
      Jw = xw(2059),
      pw = xw(2053),
      Tw = xw(1943),
      Uw = xw(10260),
      iw = xw(8779),
      aw = xw(8771);
    const Aw = [.5, 1, 2, 4, 8, 16];
    var jw = xw(44347);

    function hw(ww) {
      const dw = ww.filter((ww => ww.endMs > ww.startMs)).sort(((ww, dw) => ww.startMs - dw.startMs)),
        xw = [];
      for (const sw of dw) {
        const ww = xw.at(-1);
        void 0 !== ww && sw.startMs <= ww.endMs ? ww.endMs = Math.max(ww.endMs, sw.endMs) : xw.push({
          ...sw
        })
      }
      return xw
    }
    class qw {
      constructor(ww) {
        this.Fb = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Fb = hw(ww), this.positionStarts = [];
        let dw = 0;
        for (const xw of this.Fb) this.positionStarts.push(dw), dw += xw.endMs - xw.startMs;
        this.durationMs = dw
      }
      get startMs() {
        var ww, dw;
        return null !== (ww = null === (dw = this.Fb[0]) || void 0 === dw ? void 0 : dw.startMs) && void 0 !== ww ? ww : 0
      }
      get endMs() {
        var ww, dw;
        return null !== (ww = null === (dw = this.Fb.at(-1)) || void 0 === dw ? void 0 : dw.endMs) && void 0 !== ww ? ww : 0
      }
      toPosition(ww) {
        for (let dw = 0; dw < this.Fb.length; dw++) {
          const xw = this.Fb[dw];
          if (ww < xw.endMs) return this.positionStarts[dw] + Math.max(0, ww - xw.startMs)
        }
        return this.durationMs
      }
      toTime(ww) {
        const dw = Math.max(0, Math.min(this.durationMs, ww));
        for (let xw = this.Fb.length - 1; xw >= 0; xw--)
          if (dw >= this.positionStarts[xw]) return this.Fb[xw].startMs + (dw - this.positionStarts[xw]);
        return this.startMs
      }
      contains(ww) {
        return this.Fb.some((dw => ww >= dw.startMs && ww < dw.endMs))
      }
      nextPlayableTime(ww) {
        for (const dw of this.Fb) {
          if (ww < dw.startMs) return dw.startMs;
          if (ww < dw.endMs) return ww
        }
        return null
      }
    }

    function uw(ww) {
      return [...ww].sort(((ww, dw) => ww.startMs - dw.startMs))
    }

    function rw(ww, dw) {
      let xw = 1 / 0,
        sw = -1 / 0;
      const Kw = ww => {
        xw = Math.min(xw, ww), sw = Math.max(sw, ww)
      };
      for (const ow of [...ww.videoSegments, ...ww.telemetryChunks]) Kw(ow.startMs), Kw(ow.endMs);
      for (const ow of ww.domEvents) Kw(dw.toEpoch(ow.timestamp));
      return xw < sw ? {
        startMs: xw,
        endMs: sw
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class lw {
      constructor(ww, dw) {
        this.wallNowMs = dw, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ww, this.anchorWallMs = dw()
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
      timeAtWall(ww) {
        return this.playingState ? this.anchorTimeMs + (ww - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ww) {
        this.anchorTimeMs = ww, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ww) {
        this.reanchor(), this.speedState = ww
      }
      reanchor() {
        const ww = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ww), this.anchorWallMs = ww
      }
    }
    const kw = "bloxd-clock";
    class Qw {
      constructor(ww) {
        this.samples = void 0, this.samples = [];
        for (const xw of ww) {
          var dw;
          const ww = xw.data;
          xw.type === jw.c.Custom && (null === ww || void 0 === ww ? void 0 : ww.tag) === kw && "number" === typeof(null === (dw = ww.payload) || void 0 === dw ? void 0 : dw.epochMs) && this.samples.push({
            domMs: xw.timestamp,
            offsetMs: ww.payload.epochMs - xw.timestamp
          })
        }
        this.samples.sort(((ww, dw) => ww.domMs - dw.domMs))
      }
      toEpoch(ww) {
        return ww + this.offsetAtDom(ww)
      }
      toDom(ww) {
        return ww - this.offsetAtDom(ww)
      }
      offsetAtDom(ww) {
        var dw, xw;
        let sw = 0,
          Kw = this.samples.length - 1;
        for (; sw < Kw;) {
          const dw = Math.ceil((sw + Kw) / 2);
          this.samples[dw].domMs <= ww ? sw = dw : Kw = dw - 1
        }
        return null !== (dw = null === (xw = this.samples[sw]) || void 0 === xw ? void 0 : xw.offsetMs) && void 0 !== dw ? dw : 0
      }
    }
    const Rw = new Set([jw.d.MouseMove, jw.d.MouseInteraction, jw.d.Scroll, jw.d.Input, jw.d.TouchMove, jw.d.Drag]),
      zw = "bloxd-active",
      ew = "player_death",
      Gw = "error",
      Fw = {
        $exception: "error",
        [Gw]: "error",
        death: "death",
        [ew]: "death"
      };

    function Zw(ww, dw, xw) {
      return function(ww, dw) {
        const xw = [];
        for (const sw of ww) {
          let ww = sw.startMs;
          for (const Kw of dw) Kw.endMs <= ww || Kw.startMs >= sw.endMs || (Kw.startMs > ww && xw.push({
            startMs: ww,
            endMs: Kw.startMs
          }), ww = Math.max(ww, Kw.endMs));
          ww < sw.endMs && xw.push({
            startMs: ww,
            endMs: sw.endMs
          })
        }
        return xw
      }(function(ww) {
        const dw = [];
        for (const xw of ww) {
          const ww = dw.at(-1);
          void 0 !== ww && xw.atMs - ww.endMs <= 5e3 ? ww.endMs = xw.atMs : dw.push({
            startMs: xw.atMs,
            endMs: xw.atMs
          })
        }
        return dw
      }(ww), hw([...dw, ...xw])).filter((ww => ww.endMs - ww.startMs >= 1e3))
    }

    function Xw(ww) {
      var dw, xw, sw;
      return ww.type === jw.c.IncrementalSnapshot ? Rw.has(null !== (xw = null === (sw = ww.data) || void 0 === sw ? void 0 : sw.source) && void 0 !== xw ? xw : -1) : ww.type === jw.c.Custom && (null === (dw = ww.data) || void 0 === dw ? void 0 : dw.tag) === zw
    }
    const Bw = {
        [jw.h.MouseDown]: "mouse",
        [jw.h.TouchStart]: "touch"
      },
      Lw = {
        [jw.h.MouseUp]: "mouse",
        [jw.h.TouchEnd]: "touch",
        [jw.h.TouchCancel]: "touch"
      };

    function gw(ww) {
      var dw, xw;
      const sw = ww.data;
      if (ww.type !== jw.c.IncrementalSnapshot || (null === sw || void 0 === sw ? void 0 : sw.source) !== jw.d.MouseInteraction) return null;
      const Kw = Bw[null !== (dw = sw.type) && void 0 !== dw ? dw : -1],
        ow = null !== Kw && void 0 !== Kw ? Kw : Lw[null !== (xw = sw.type) && void 0 !== xw ? xw : -1];
      return void 0 === ow ? null : {
        kind: 1 === sw.pointerType ? "touch" : ow,
        change: void 0 === Kw ? -1 : 1
      }
    }

    function wd(ww) {
      var dw;
      return ww.type === jw.c.IncrementalSnapshot && (null === (dw = ww.data) || void 0 === dw ? void 0 : dw.source) === jw.d.Scroll
    }

    function dd(ww, dw, xw) {
      const sw = [],
        Kw = {},
        ow = (ww, dw) => {
          const xw = Kw[ww];
          void 0 !== xw && (sw.push({
            startMs: xw.sinceMs,
            endMs: Math.min(dw, xw.sinceMs + 6e4)
          }), delete Kw[ww])
        };
      let vw = 0;
      const Ow = ww => {
        for (; vw < xw.length && xw[vw].startMs <= ww; vw++) ow("mouse", xw[vw].startMs), ow("touch", xw[vw].startMs)
      };
      for (const Ww of ww) {
        const ww = dw.toEpoch(Ww.timestamp);
        Ow(ww);
        for (const dw of ["mouse", "touch"]) void 0 !== Kw[dw] && ww - Kw[dw].sinceMs > 6e4 && ow(dw, ww);
        if (wd(Ww)) ow("touch", ww);
        else {
          const dw = gw(Ww),
            xw = null === dw ? void 0 : Kw[dw.kind];
          1 === (null === dw || void 0 === dw ? void 0 : dw.change) && void 0 === xw ? Kw[dw.kind] = {
            count: 1,
            sinceMs: ww
          } : null !== dw && void 0 !== xw && (xw.count += dw.change, 0 === xw.count && ow(dw.kind, ww))
        }
        Xw(Ww) && sw.push({
          startMs: ww,
          endMs: ww
        })
      }
      return Ow(1 / 0), ow("mouse", 1 / 0), ow("touch", 1 / 0), sw.sort(((ww, dw) => ww.startMs - dw.startMs))
    }

    function xd(ww, dw) {
      const xw = [];
      for (const vw of ww)
        if (vw.type === jw.c.Custom) {
          var sw;
          const ww = null === (sw = vw.data) || void 0 === sw ? void 0 : sw.tag,
            Kw = void 0 === ww ? void 0 : Fw[ww];
          void 0 !== Kw && xw.push({
            kind: Kw,
            atMs: dw.toEpoch(vw.timestamp)
          })
        } else if (vw.type === jw.c.Plugin) {
        var Kw, ow;
        const ww = vw.data;
        "rrweb/console@1" !== (null === ww || void 0 === ww ? void 0 : ww.plugin) || "error" !== (null === (Kw = ww.payload) || void 0 === Kw ? void 0 : Kw.level) && "assert" !== (null === (ow = ww.payload) || void 0 === ow ? void 0 : ow.level) || xw.push({
          kind: "error",
          atMs: dw.toEpoch(vw.timestamp)
        })
      }
      return xw
    }
    const sd = 3e6;
    class Kd {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sd;
        this.fetchUrls = ww, this.onUrls = dw, this.wallNowMs = xw, this.refreshableAfterMs = sw, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = xw()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ww = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ww > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ww) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ww) {
        this.inFlight = !0;
        const dw = this.wallNowMs();
        this.lastRefreshWallMs = dw;
        let xw = !1;
        ww().then((ww => {
          this.destroyed || (this.urlsFetchedAtWallMs = dw, this.onUrls(ww))
        })).catch((ww => {
          console.error("Failed to refresh the replay's URLs.", ww), xw = !0
        })).finally((() => {
          this.inFlight = !1, xw && this.request()
        }))
      }
    }
    class od {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sd;
        this.source = ww, this.description = dw, this.wallNowMs = xw, this.refreshableAfterMs = sw, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ww) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const dw = this.wallNowMs();
        for (const xw of ww) this.entries.set(xw.sequence, {
          urls: xw,
          fetchedAtWallMs: dw
        })
      }
      get(ww) {
        const dw = this.getFresh(ww);
        return null !== dw ? dw : null === this.source || this.unavailable.has(ww) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ww) {
        return null === this.getFresh(ww) && !this.unavailable.has(ww)
      }
      request(ww) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const dw = ww.filter((ww => this.needs(ww)));
        dw.length > 0 && this.fetch(this.source, dw.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ww) {
        const dw = this.entries.get(ww);
        return void 0 === dw ? null : null === this.source || this.wallNowMs() - dw.fetchedAtWallMs < this.refreshableAfterMs ? dw.urls : null
      }
      fetch(ww, dw) {
        this.inFlight = !0;
        const xw = this.wallNowMs();
        ww.load(dw).then((ww => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const sw = new Set;
          for (const dw of ww) this.entries.set(dw.sequence, {
            urls: dw,
            fetchedAtWallMs: xw
          }), sw.add(dw.sequence);
          for (const xw of dw) sw.has(xw) || (console.warn(`Replay sequence ${xw} has no ${this.description}.`), this.unavailable.add(xw))
        })).catch((ww => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ww), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class vd {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          vw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : sd;
        this.load = dw, this.onLoaded = xw, this.onFailed = sw, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Od([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ww].sort(((ww, dw) => ww.startMs - dw.startMs)).map((ww => ({
          chunk: ww,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new od(Kw, "telemetry URLs", ow, vw), this.urls.reset(Cd(ww))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ww => "loaded" === ww.status)).length
      }
      update(ww, dw, xw) {
        if (null === this.load || this.destroyed) return;
        const sw = dw.toPosition(ww),
          Kw = dw.toTime(sw - 1e4),
          ow = dw.toTime(sw + 6e4 * Math.max(1, xw)),
          vw = dw.toTime(sw + 12e4 * Math.max(1, xw)),
          Ow = this.chunks.filter((ww => "idle" === ww.status && ww.chunk.endMs >= Kw && ww.chunk.startMs <= vw)).sort(((dw, xw) => Hd(ww, dw.chunk) - Hd(ww, xw.chunk)));
        this.urls.request(Ow.flatMap((ww => {
          var dw;
          let {
            chunk: xw
          } = ww;
          return null !== (dw = xw.sequence) && void 0 !== dw ? dw : []
        })));
        for (const Ww of Ow) {
          if (this.loading >= 3) return;
          const ww = Ww.chunk.startMs <= ow ? this.getUrl(Ww.chunk) : null;
          null !== ww && this.startLoad(Ww, ww, this.load)
        }
      }
      replaceUrls(ww) {
        this.urls.reset(Cd(ww));
        for (const dw of this.chunks) {
          const xw = ww.find((ww => ww.startMs === dw.chunk.startMs && ww.endMs === dw.chunk.endMs));
          void 0 !== xw && (dw.chunk = xw, "failed" === dw.status && (dw.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ww) {
        var dw;
        if (void 0 === ww.sequence) return null !== (dw = ww.url) && void 0 !== dw ? dw : null;
        const xw = this.urls.get(ww.sequence);
        return "string" === typeof xw ? null : xw.url
      }
      startLoad(ww, dw, xw) {
        ww.status = "loading", ww.attempts++, this.loading++, xw(dw).then((dw => {
          this.destroyed || (ww.status = "loaded", ww.telemetry = dw, this.merge(), this.onLoaded())
        })).catch((dw => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ww.chunk.startMs}-${ww.chunk.endMs}.`, dw), ww.status = ww.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ww = function(ww) {
          const dw = [];
          let xw = !1;
          for (const sw of ww) {
            const ww = dw.at(-1);
            if (null === sw.telemetry) {
              xw = !1;
              continue
            }
            const Kw = Wd(sw.telemetry, sw.chunk);
            void 0 !== ww && xw && sw.chunk.startMs <= ww.endMs + 1e3 ? (ww.telemetry.push(Kw), ww.endMs = sw.chunk.endMs) : (dw.push({
              telemetry: [Kw],
              endMs: sw.chunk.endMs
            }), xw = !0)
          }
          return dw.map((ww => ({
            telemetry: Sd(Od(ww.telemetry), ww.endMs),
            endMs: ww.endMs
          })))
        }(this.chunks);
        this.merged = Od(ww.map((ww => ww.telemetry))), this.hidden = ww.flatMap((ww => function(ww, dw) {
          const xw = [];
          let sw = null;
          for (const {
              atMs: Kw,
              event: ow
            }
            of ww.events) "hidden" === ow && null === sw ? sw = Kw : "visible" === ow && null !== sw && (xw.push({
            startMs: sw,
            endMs: Kw
          }), sw = null);
          return null !== sw && xw.push({
            startMs: sw,
            endMs: dw
          }), hw(xw)
        }(ww.telemetry, ww.endMs)))
      }
    }

    function Od(ww) {
      return {
        inputRecorded: ww.some((ww => ww.keys.length > 0)),
        frames: ww.flatMap((ww => ww.frames)),
        states: ww.flatMap((ww => ww.states)),
        events: ww.flatMap((ww => ww.events)),
        actions: ww.flatMap((ww => ww.actions)),
        keys: ww.flatMap((ww => ww.keys))
      }
    }

    function Wd(ww, dw) {
      const {
        actions: xw
      } = ww;
      return !ww.inputRecorded || xw.length > 0 && xw[0].atMs <= dw.startMs + 1 ? ww : {
        ...ww,
        actions: [{
          atMs: dw.startMs,
          bits: 0
        }, ...xw]
      }
    }

    function Sd(ww, dw) {
      const xw = ww.actions.at(-1);
      return void 0 === xw || 0 === xw.bits ? ww : {
        ...ww,
        actions: [...ww.actions, {
          atMs: dw,
          bits: 0
        }]
      }
    }

    function Cd(ww) {
      return ww.flatMap((ww => {
        let {
          sequence: dw,
          url: xw
        } = ww;
        return void 0 === dw || void 0 === xw ? [] : [{
          sequence: dw,
          url: xw
        }]
      }))
    }

    function Hd(ww, dw) {
      return ww < dw.startMs ? dw.startMs - ww : ww > dw.endMs ? 2 * (ww - dw.endMs) : 0
    }
    class bd {
      constructor(ww, dw, xw, sw) {
        this.data = ww, this.domClock = dw, this.timeline = xw, this.options = sw, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new vd(ww.telemetryChunks, sw.loadTelemetryChunk, (() => {
          this.rebuild()
        }), sw.onTelemetryFailed, sw.telemetryUrls), this.rebuild()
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
      update(ww, dw) {
        this.telemetry.update(ww, this.timeline, dw)
      }
      replaceTelemetryUrls(ww) {
        this.telemetry.replaceUrls(ww)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ww) {
        return this.telemetry.hiddenRanges.some(md(ww))
      }
      isVideoGapAt(ww) {
        return this.videoGapRanges.some(md(ww))
      }
      rebuild() {
        const ww = this.telemetry.telemetry,
          dw = this.telemetry.hiddenRanges;
        var xw, sw;
        this.videoGapRanges = Zw(ww.frames, this.data.videoSegments, dw), null !== this.activity && (xw = this.activity.hidden, sw = dw, xw.length === sw.length && xw.every(((ww, dw) => ww.startMs === sw[dw].startMs && ww.endMs === sw[dw].endMs))) || (this.activity = {
          hidden: dw,
          Fb: dd(this.data.domEvents, this.domClock, dw)
        }), this.inactiveRangeList = function(ww, dw, xw, sw) {
          const Kw = [...dw];
          if (ww.length > 0) {
            let dw = xw.startMs;
            for (const ow of [...ww, {
                startMs: xw.endMs,
                endMs: xw.endMs
              }]) {
              const ww = ow.startMs - 1e3;
              ww - dw >= sw && Kw.push({
                startMs: dw,
                endMs: ww
              }), dw = Math.max(dw, ow.endMs)
            }
          }
          return hw(Kw).filter((ww => ww.endMs - ww.startMs >= sw))
        }(this.activity.Fb, dw, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ww) {
          const {
            timeline: dw
          } = ww;
          return [...xd(ww.domEvents, ww.domClock), ...ww.telemetry.events.filter((ww => {
            let {
              event: dw
            } = ww;
            return "contextLost" === dw
          })).map((ww => {
            let {
              atMs: dw
            } = ww;
            return {
              kind: "graphicsCrash",
              atMs: dw
            }
          })), ...ww.hidden.map((ww => ({
            kind: "hidden",
            atMs: ww.startMs,
            endMs: ww.endMs
          }))), ...ww.extraMarkers].filter((ww => ww.atMs >= dw.startMs && ww.atMs <= dw.endMs && (dw.contains(ww.atMs) || dw.contains(ww.atMs - 1)))).sort(((ww, dw) => ww.atMs - dw.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ww,
          extraMarkers: this.data.markers,
          hidden: dw,
          timeline: this.timeline
        })
      }
    }

    function md(ww) {
      return dw => ww >= dw.startMs && ww < dw.endMs
    }
    class Dd {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ww, dw, xw) => {
            let {
              replayer: sw
            } = xw;
            this.record(ww), dw && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(sw)
            })))
          }
        }
      }
      settle(ww) {
        const dw = ww.iframe.contentDocument;
        if (null === dw || void 0 === dw || !dw.documentElement.classList.contains("rrweb-paused")) return;
        const xw = ww.getMetaData().startTime + ww.getCurrentTime();
        ! function(ww, dw, xw, sw) {
          for (const Kw of ww) {
            const ww = Kw.effect,
              ow = xw.get(dw.getId(ww.target)),
              vw = void 0 === ow ? 1 / 0 : sw - ow,
              Ow = Math.min(Math.max(vw, Number(Kw.currentTime)), Number(ww.getComputedTiming().endTime));
            Number.isFinite(Ow) && (Kw.currentTime = Ow)
          }
        }(dw.getAnimations(), ww.getMirror(), this.addedAt, xw)
      }
      record(ww) {
        if (ww.type === jw.c.FullSnapshot) this.addedAt.clear();
        else if (ww.type === jw.c.IncrementalSnapshot && ww.data.source === jw.d.Mutation) {
          for (const {
              id: dw
            }
            of ww.data.removes) this.addedAt.delete(dw);
          for (const {
              node: dw
            }
            of ww.data.adds) this.addedAt.set(dw.id, ww.timestamp)
        }
      }
    }
    const Yd = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      td = new Set(["srcset", "imagesrcset"]),
      cd = new Set(["to", "from", "by", "values"]),
      Md = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      nd = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Vd = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Id = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Nd = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Pd = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      yd = /^data:image\/(?!svg)/i,
      Ed = "about:invalid";

    function fd(ww, dw) {
      let {
        hosts: xw
      } = dw, sw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kw = ww.trim();
      if (/[\\\u0000-\u001f]/.test(Kw)) return !1;
      if (!Pd.test(Kw)) return !0;
      let ow;
      try {
        ow = new URL(Kw.startsWith("//") ? `https:${Kw}` : Kw)
      } catch {
        return !1
      }
      return "data:" === ow.protocol ? sw ? "text/css" !== Kw.slice(5).split(/[,;]/)[0].trim().toLowerCase() : yd.test(Kw) : "blob:" === ow.protocol || ("http:" === ow.protocol || "https:" === ow.protocol) && xw.some((ww => ow.hostname === ww || ow.hostname.endsWith(`.${ww}`)))
    }

    function Jd(ww, dw) {
      return ww.replace(nd, (function(ww) {
        for (var xw = arguments.length, sw = new Array(xw > 1 ? xw - 1 : 0), Kw = 1; Kw < xw; Kw++) sw[Kw - 1] = arguments[Kw];
        if (fd(sw.slice(0, 7).find((ww => "string" === typeof ww)), dw, !0)) return ww;
        const ow = ww.slice(0, 4).toLowerCase();
        return "url(" === ow ? `url("${Ed}")` : "@imp" === ow ? `@import "${Ed}"` : `"${Ed}"`
      }))
    }

    function pd(ww) {
      return Nd.test(ww.replace(nd, '""'))
    }

    function Td(ww) {
      let dw = "between";
      for (let xw = 0; xw < ww.length; xw++) {
        const sw = ww[xw];
        if ("/" === sw && "*" === ww[xw + 1]) {
          if (xw = ww.indexOf("*/", xw + 2), -1 === xw) return "open";
          xw++, dw = "between"
        } else if ('"' === sw || "'" === sw) {
          for (xw++; xw < ww.length && ww[xw] !== sw && !/[\n\r\f]/.test(ww[xw]); xw++) "\\" === ww[xw] && xw++;
          if (xw >= ww.length) return "open";
          dw = "token"
        } else "\\" === sw ? (xw++, dw = "token") : ";" === sw || "{" === sw || "}" === sw ? dw = "between" : /\s/.test(sw) || (dw = "token")
      }
      return dw
    }

    function Ud(ww, dw) {
      const xw = Jd(ww, dw);
      if (pd(xw) || "open" === Td(xw)) return "";
      if (!xw.includes("\\")) return xw;
      const sw = function(ww) {
        return ww.replace(Id, ((ww, dw, xw) => void 0 !== dw ? String.fromCodePoint(Math.min(parseInt(dw, 16), 1114111)) : null !== xw && void 0 !== xw ? xw : ""))
      }(xw);
      return Jd(sw, dw) !== sw || pd(sw) ? "" : xw
    }

    function Ad(ww, dw) {
      const xw = Vd.test(ww) ? Ud(ww, dw) : ww;
      return xw.split("/* rr_split */").every((ww => "between" === Td(ww))) ? xw : ""
    }

    function jd(ww, dw, xw) {
      if ("string" === typeof dw) {
        const sw = ww.toLowerCase();
        if (Md.has(sw)) return null;
        if (td.has(sw)) return function(ww, dw) {
          return ww.split(",").every((ww => {
            const xw = ww.trim().split(/\s+/)[0];
            return void 0 === xw || "" === xw || fd(xw, dw)
          }))
        }(dw, xw) ? dw : null;
        if (cd.has(sw)) {
          return dw.split(";").every((ww => fd(ww, xw))) ? jd("", dw, xw) : null
        }
        return Yd.has(sw) ? fd(dw, xw) ? dw : null : "_csstext" === sw ? Ad(dw, xw) : Vd.test(dw) ? Ud(dw, xw) : dw
      }
      if (Array.isArray(dw)) return dw.map((ww => jd("", ww, xw)));
      if (null !== dw && "object" === typeof dw) {
        const sw = "style" === ww.toLowerCase(),
          Kw = {};
        for (const [ww, vw] of Object.entries(dw)) Kw[ww] = jd(sw ? "" : ww, vw, xw);
        const {
          id: ow
        } = Kw;
        if ("number" === typeof ow && xw.styleTextIds.has(ow))
          for (const ww of ["textContent", "value"]) {
            const dw = Kw[ww];
            "string" === typeof dw && (Kw[ww] = Ad(dw, xw))
          }
        return Kw
      }
      return dw
    }

    function hd(ww, dw) {
      const xw = (ww, sw) => {
        if (null === ww || "object" !== typeof ww) return;
        const Kw = ww;
        if (dw(Kw, sw), Array.isArray(Kw.childNodes))
          for (const dw of Kw.childNodes) xw(dw, Kw.id)
      };
      for (const sw of ww) {
        const ww = sw.data;
        if (sw.type === jw.c.FullSnapshot) xw(null === ww || void 0 === ww ? void 0 : ww.node, null);
        else if (sw.type === jw.c.IncrementalSnapshot && Array.isArray(null === ww || void 0 === ww ? void 0 : ww.adds))
          for (const dw of ww.adds) xw(null === dw || void 0 === dw ? void 0 : dw.node, null === dw || void 0 === dw ? void 0 : dw.parentId)
      }
    }

    function qd(ww) {
      const dw = new Set,
        xw = [];
      hd(ww, ((ww, sw) => {
        let {
          id: Kw,
          tagName: ow
        } = ww;
        "number" === typeof Kw && ("string" === typeof ow && "style" === ow.toLowerCase() && dw.add(Kw), xw.push({
          id: Kw,
          parentId: sw
        }))
      }));
      const sw = new Set;
      for (const {
          id: Kw,
          parentId: ow
        }
        of xw) "number" === typeof ow && dw.has(ow) && sw.add(Kw);
      return sw
    }
    const ud = {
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
      rd = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      ld = "(min-width: 0px)",
      kd = "(not (min-width: 0px))",
      Qd = /@media\b[^{;]*/gi,
      Rd = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      zd = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      ed = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Gd(ww) {
      const dw = ww.attributes,
        xw = null === dw || void 0 === dw ? void 0 : dw.rel,
        sw = null === dw || void 0 === dw ? void 0 : dw.href;
      return "link" === ww.tagName && "string" === typeof xw && xw.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof sw ? sw : null
    }

    function Fd(ww) {
      const dw = new Map;
      hd(ww, (ww => {
        const xw = Gd(ww);
        null !== xw && dw.set(ww.id, xw)
      }));
      const xw = new Map;
      for (const Kw of ww) {
        const ww = Kw.data;
        if (Kw.type === jw.c.IncrementalSnapshot && (null === ww || void 0 === ww ? void 0 : ww.source) === jw.d.Mutation)
          for (const Kw of null !== (sw = ww.attributes) && void 0 !== sw ? sw : []) {
            var sw;
            const ww = Kw.attributes._cssText,
              ow = dw.get(Kw.id);
            "string" !== typeof ww || void 0 === ow || xw.has(ow) || xw.set(ow, ww)
          }
      }
      return xw
    }

    function Zd(ww, dw, xw) {
      var sw;
      if ("string" === typeof ww) {
        if (!dw) return ww;
        const sw = function(ww) {
          return ww.replace(zd, "$1-webkit-mask-clip: $3; $2")
        }(ww);
        return null === xw.pointer ? sw : function(ww, dw) {
          return ww.replace(Qd, (ww => ww.replace(Rd, ((ww, xw, sw) => {
            const Kw = xw.toLowerCase(),
              ow = ud[dw][Kw];
            if (void 0 === sw) return "none" === ow ? kd : ld;
            const vw = sw.toLowerCase();
            return rd[Kw].includes(vw) ? vw === ow ? ld : kd : ww
          }))))
        }(sw, xw.pointer)
      }
      if (Array.isArray(ww)) {
        let dw = !1;
        const sw = ww.map((ww => {
          const sw = Zd(ww, !1, xw);
          return dw ||= sw !== ww, sw
        }));
        return dw ? sw : ww
      }
      if (null === ww || "object" !== typeof ww) return ww;
      const Kw = function(ww, dw) {
          const xw = ww.attributes,
            sw = Gd(ww),
            Kw = null !== sw && void 0 === (null === xw || void 0 === xw ? void 0 : xw._cssText) ? dw.sheets.get(sw) : void 0;
          return void 0 === Kw ? ww : {
            ...ww,
            attributes: {
              ...xw,
              _cssText: Kw
            }
          }
        }(ww, xw),
        {
          id: ow
        } = Kw,
        vw = "number" === typeof ow && xw.styleTextIds.has(ow);
      let Ow = null;
      for (const [Ww, Sw] of Object.entries(Kw)) {
        const ww = Zd(Sw, ed.has(Ww) || vw && ("textContent" === Ww || "value" === Ww), xw);
        ww !== Sw && (Ow ??= {
          ...Kw
        }, Ow[Ww] = ww)
      }
      return null !== (sw = Ow) && void 0 !== sw ? sw : Kw
    }
    const Xd = "brv-styles",
      Bd = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ld = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Bd.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class gd {
      static create(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        if (!dw.some((ww => ww.type === jw.c.FullSnapshot))) return null;
        const Ww = function(ww, dw) {
          const xw = {
            sheets: Fd(ww),
            styleTextIds: qd(ww),
            pointer: dw
          };
          return ww.map((ww => {
            if (ww.type !== jw.c.FullSnapshot && ww.type !== jw.c.IncrementalSnapshot) return ww;
            const dw = Zd(ww.data, !1, xw);
            return dw === ww.data ? ww : {
              ...ww,
              data: dw
            }
          }))
        }(function(ww, dw) {
          const xw = {
            hosts: dw,
            styleTextIds: qd(ww)
          };
          return ww.map((ww => ww.type === jw.c.Meta ? ww : {
            ...ww,
            data: jd("data", ww.data, xw)
          }))
        }(dw, ow), xw);
        return new gd(ww, Ww, sw, Kw, vw, Ow)
      }
      constructor(ww, dw, xw, sw, Kw, ow) {
        var vw, Ow, Ww, Sw;
        this.domClock = xw, this.canvasSelectors = sw, this.videoLayer = Kw, this.replayer = void 0, this.pausedAnimations = new Dd, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (vw = null === (Ow = dw[0]) || void 0 === Ow ? void 0 : Ow.timestamp) && void 0 !== vw ? vw : 0, this.lastDomMs = null !== (Ww = null === (Sw = dw.at(-1)) || void 0 === Sw ? void 0 : Sw.timestamp) && void 0 !== Ww ? Ww : 0, this.replayer = new jw.i(dw, {
          root: ww,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Bd
        }), this.replayer.on("resize", (ww => {
          const {
            width: dw,
            height: xw
          } = ww;
          ow({
            width: dw,
            height: xw
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ww, dw) {
        const xw = this.domOffsetAt(ww);
        dw ? this.replayer.play(xw) : this.replayer.pause(xw), this.lastDomCheckMs = performance.now()
      }
      update(ww, dw, xw) {
        xw - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = xw, this.placeVideoOverCanvas()), dw && xw - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = xw, this.checkDrift(ww))
      }
      setSpeed(ww) {
        this.replayer.setConfig({
          speed: ww
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ww) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ww)) - this.firstDomMs)
      }
      checkDrift(ww) {
        const dw = this.domOffsetAt(ww);
        dw >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - dw) > 400 && this.replayer.play(dw)
      }
      placeVideoOverCanvas() {
        const ww = this.replayer.iframe.contentDocument,
          dw = null === ww ? null : function(ww, dw) {
            for (const xw of dw) {
              const dw = ww.querySelector(xw);
              if (null !== dw) return dw
            }
            return null
          }(ww, this.canvasSelectors),
          xw = this.videoLayer.element;
        null !== dw ? (xw.previousSibling !== dw && dw.after(xw), xw.style.display = "", xw.style.left = `${dw.offsetLeft}px`, xw.style.top = `${dw.offsetTop}px`, xw.style.width = `${dw.offsetWidth}px`, xw.style.height = `${dw.offsetHeight}px`) : xw.style.display = "none"
      }
    }
    const wx = {
      width: 1280,
      height: 720
    };
    class dx {
      constructor(ww, dw) {
        this.root = ww, this.onViewportChanged = dw, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ww.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ww)
      }
      setViewport(ww) {
        var dw;
        null === ww || ww.width <= 0 || ww.height <= 0 || ww.width === (null === (dw = this.viewport) || void 0 === dw ? void 0 : dw.width) && ww.height === this.viewport.height || (this.viewport = ww, this.element.style.width = `${ww.width}px`, this.element.style.height = `${ww.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ww;
        const dw = null !== (ww = this.viewport) && void 0 !== ww ? ww : wx,
          xw = this.root.getBoundingClientRect(),
          sw = Math.min(xw.width / dw.width, xw.height / dw.height),
          Kw = (xw.width - dw.width * sw) / 2,
          ow = (xw.height - dw.height * sw) / 2;
        this.element.style.transform = `translate(${Kw}px, ${ow}px) scale(${sw})`
      }
    }
    class xx {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sd;
        this.urls = void 0, this.urls = new od(ww, "video URLs", dw, xw)
      }
      reset(ww) {
        this.urls.reset(ww.flatMap((ww => {
          var dw;
          return null !== (dw = function(ww) {
            return "url" in ww ? null === ww.url ? null : {
              sequence: ww.sequence,
              url: ww.url
            } : void 0 === ww.partUrls ? null : {
              sequence: ww.sequence,
              partUrls: ww.partUrls
            }
          }(ww)) && void 0 !== dw ? dw : []
        })))
      }
      get(ww) {
        return this.urls.get(ww)
      }
      update(ww, dw, xw) {
        this.urls.request(function(ww, dw, xw, sw) {
          return ww.filter((ww => ww.endMs > dw && ww.startMs < dw + xw && sw(ww.sequence))).map((ww => ww.sequence))
        }(ww, dw, 12e4 * Math.max(1, xw), (ww => this.urls.needs(ww))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function sx(ww, dw, xw) {
      const sw = [];
      let Kw = ww.length,
        ow = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ww.length)
      }, (() => (async () => {
        for (; ow < Kw;) {
          const Ow = ow++;
          try {
            sw[Ow] = await dw(ww[Ow], xw)
          } catch (vw) {
            if (xw.aborted) throw vw;
            console.warn(`Replay video part ${Ow} failed to load; playing the parts before it.`, vw), Kw = Math.min(Kw, Ow)
          }
        }
      })()))), sw.slice(0, Kw)
    }

    function Kx(ww) {
      const dw = [];
      let xw = 0;
      for (const Cw of ww) dw.push(xw), xw += Cw.byteLength;
      let sw = 0;
      const Kw = xw => {
          for (; dw[sw] > xw;) sw--;
          for (; sw + 1 < dw.length && dw[sw + 1] <= xw;) sw++;
          return ww[sw][xw - dw[sw]]
        },
        ow = ww => Kw(ww) * 2 ** 24 + 65536 * Kw(ww + 1) + 256 * Kw(ww + 2) + Kw(ww + 3);
      let vw = 0,
        Ow = !1,
        Ww = !1,
        Sw = 0;
      for (; vw + 8 <= xw;) {
        const ww = String.fromCharCode(Kw(vw + 4), Kw(vw + 5), Kw(vw + 6), Kw(vw + 7));
        let dw = ow(vw);
        if (1 === dw) {
          if (vw + 16 > xw) break;
          dw = ow(vw + 8) * 2 ** 32 + ow(vw + 12)
        } else 0 === dw && (dw = xw - vw);
        if (dw < 8 || vw + dw > xw) break;
        vw += dw, "moov" === ww ? Ow = !0 : "moof" === ww ? Ww = !0 : "mdat" === ww && Ww ? (Ww = !1, Sw = vw) : !Ww && Sw > 0 && (Sw = vw)
      }
      return Ow && Sw > 0 ? Sw : null
    }
    async function ox(ww, dw) {
      const xw = await fetch(ww, {
        signal: dw
      });
      if (!xw.ok) throw new Error(`HTTP ${xw.status}`);
      return xw.arrayBuffer()
    }
    class vx {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ox,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ww, this.capacity = dw, this.blobs = new Map
      }
      get(ww, dw) {
        const xw = Ox(ww, dw),
          sw = this.blobs.get(xw);
        return void 0 === sw ? null : (this.remember(xw, sw), sw)
      }
      async load(ww, dw, xw) {
        const sw = await sx(dw, this.fetchPart, xw),
          Kw = function(ww) {
            const dw = ww.map((ww => new Uint8Array(ww))),
              xw = Kx(dw);
            return null === xw ? null : new Blob(function(ww, dw) {
              const xw = [];
              let sw = dw;
              for (const Kw of ww) {
                if (sw <= 0) break;
                xw.push(Kw.byteLength <= sw ? Kw : Kw.subarray(0, sw)), sw -= Kw.byteLength
              }
              return xw
            }(dw, xw), {
              type: "video/mp4"
            })
          }(sw);
        return null !== Kw && sw.length === dw.length && this.remember(Ox(ww, dw.length), Kw), Kw
      }
      remember(ww, dw) {
        this.blobs.delete(ww), this.blobs.set(ww, dw), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Ox(ww, dw) {
      return `${ww}/${dw}`
    }

    function Wx(ww) {
      const dw = function(ww) {
        return ww.map(((dw, xw) => {
          const sw = ww[xw + 1];
          return void 0 === sw ? dw.endMs : Math.min(dw.endMs, sw.startMs)
        }))
      }(ww);
      return ww.map(((ww, xw) => ({
        ...ww,
        endMs: dw[xw]
      }))).filter((ww => ww.endMs > ww.startMs))
    }

    function Sx(ww, dw) {
      let xw = 0,
        sw = ww.length - 1;
      for (; xw <= sw;) {
        const Kw = xw + sw >> 1,
          ow = ww[Kw];
        if (dw < ow.startMs) sw = Kw - 1;
        else {
          if (!(dw >= ow.endMs)) return ow;
          xw = Kw + 1
        }
      }
      return null
    }

    function Cx(ww, dw) {
      return (dw - ww.startMs) / 1e3
    }

    function Hx(ww) {
      return Math.max(.4, .1 * ww)
    }

    function bx(ww) {
      return Math.max(.0625, Math.min(16, ww))
    }
    class mx {
      constructor(ww, dw, xw, sw, Kw, ow, vw) {
        this.still = dw, this.clock = xw, this.frameDurationS = sw, this.wallNowMs = Kw, this.onLoadFailed = vw, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new vx, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Wx(ww), this.segmentUrls = new xx(ow), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ww) {
        var dw, xw;
        const sw = null !== (dw = null !== (xw = Sx(this.segments, ww)) && void 0 !== xw ? xw : this.segments.find((dw => dw.startMs > ww))) && void 0 !== dw ? dw : this.segments.at(-1);
        return void 0 === sw ? null : {
          width: sw.width,
          height: sw.height
        }
      }
      failedAt(ww) {
        const dw = Sx(this.segments, ww);
        return null !== dw && this.failed.has(dw.sequence)
      }
      replaceSegments(ww, dw) {
        for (const xw of this.slots.values()) this.release(xw);
        this.slots.clear(), this.failed.clear(), this.segments = Wx(ww), this.segmentUrls.reset(this.segments), this.still = dw
      }
      update(ww) {
        var dw, xw;
        this.segmentUrls.update(this.segments, ww, this.clock.speed);
        const sw = Sx(this.segments, ww),
          Kw = function(ww, dw) {
            const xw = ww.find((ww => ww.startMs > dw));
            return void 0 === xw ? null : xw.startMs - dw <= ("parts" in xw ? 15e3 : 8e3) ? xw : null
          }(this.segments, ww);
        this.evictExcept([sw, Kw, null !== (dw = null === (xw = this.shown) || void 0 === xw ? void 0 : xw.segment) && void 0 !== dw ? dw : null]), null !== Kw && this.getSlot(Kw), this.showStill(null === sw ? function(ww, dw, xw) {
          if (null === dw) return null;
          const sw = ww.at(-1);
          return void 0 === sw ? xw >= dw.atMs - 1e4 ? dw : null : xw >= sw.endMs && Math.abs(dw.atMs - sw.endMs) <= 1e4 ? dw : null
        }(this.segments, this.still, ww) : null);
        const ow = null === sw ? null : this.getSlot(sw);
        if (null !== ow) {
          this.sync(ow, Cx(ow.segment, ww)), ow.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !ow.video.seeking && this.show(ow);
          for (const ww of this.slots.values()) ww === ow || ww.video.paused || ww.video.pause()
        } else {
          null === sw && this.show(null);
          for (const ww of this.slots.values()) ww.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ww,
          sumAbsDriftMs: dw,
          maxAbsDriftMs: xw,
          withinOneFrame: sw,
          seeks: Kw
        } = this.stats;
        return {
          frames: ww,
          meanAbsDriftMs: 0 === ww ? 0 : dw / ww,
          maxAbsDriftMs: xw,
          withinOneFrame: 0 === ww ? 1 : sw / ww,
          seeks: Kw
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
        for (const ww of this.slots.values()) this.release(ww);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ww, dw) {
        const {
          video: xw
        } = ww;
        if (xw.seeking) return;
        const {
          playing: sw,
          speed: Kw
        } = this.clock, ow = sw && Kw < 16, vw = function(ww) {
          let {
            targetS: dw,
            currentS: xw,
            playing: sw,
            speed: Kw,
            frameDurationS: ow
          } = ww;
          const vw = xw - dw;
          if (!sw) return Math.abs(vw) > ow / 2 ? {
            kind: "seek",
            mediaTimeS: dw
          } : {
            kind: "none"
          };
          if (Math.abs(vw) > Hx(Kw)) return {
            kind: "seek",
            mediaTimeS: dw
          };
          if (Math.abs(vw) < ow / 4) return {
            kind: "rate",
            playbackRate: bx(Kw)
          };
          const Ow = Kw - vw / .5;
          return {
            kind: "rate",
            playbackRate: bx(Math.max(.5 * Kw, Math.min(1.5 * Kw, Ow)))
          }
        }({
          targetS: dw,
          currentS: xw.currentTime,
          playing: ow,
          speed: Kw,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === vw.kind) {
          const dw = this.seekLatencyS * Kw,
            Ow = sw ? ow ? Math.min(dw, Hx(Kw) / 2) : dw : 0;
          ww.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ow && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), xw.currentTime = Math.max(0, vw.mediaTimeS + Ow)
        } else "rate" === vw.kind && Math.abs(xw.playbackRate - vw.playbackRate) > .001 && (xw.playbackRate = vw.playbackRate);
        ow && xw.paused && xw.currentTime < xw.duration ? (xw.playbackRate = bx(Kw), xw.play().catch((ww => {
          console.warn("Replay video refused to play.", ww)
        }))) : ow || xw.paused || xw.pause()
      }
      getSlot(ww) {
        const dw = this.slots.get(ww.sequence);
        if (void 0 !== dw) return dw;
        const xw = "parts" in ww ? this.blobs.get(ww.sequence, ww.parts) : null,
          sw = null === xw ? this.segmentUrls.get(ww.sequence) : null;
        if ("pending" === sw) return null;
        if ("failed" === sw) return this.failed.has(ww.sequence) || (console.error(`Replay video segment ${ww.sequence} has no URLs to load.`), this.markFailed(ww)), null;
        const Kw = document.createElement("video");
        Kw.className = "brv-video", Kw.muted = !0, Kw.playsInline = !0, Kw.preload = "auto", Kw.disablePictureInPicture = !0;
        const ow = {
          segment: ww,
          video: Kw,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== xw ? this.playBlob(ow, xw) : null !== sw && ("url" in sw ? Kw.src = sw.url : this.loadParts(ow, sw.partUrls)), Kw.addEventListener("seeked", (() => {
          if (null !== ow.seekStartedWallMs) {
            const ww = (this.wallNowMs() - ow.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ww), ow.seekStartedWallMs = null
          }
        })), Kw.addEventListener("loadeddata", (() => {
          this.slots.get(ww.sequence) === ow && this.failed.delete(ww.sequence)
        })), Kw.addEventListener("error", (() => {
          this.slots.get(ww.sequence) === ow && (console.error(`Replay video segment ${ww.sequence} failed to load.`, Kw.error), this.markFailed(ww))
        })), this.watchFrames(ow), this.element.appendChild(Kw), this.slots.set(ww.sequence, ow), ow
      }
      loadParts(ww, dw) {
        this.blobs.load(ww.segment.sequence, dw, ww.abort.signal).then((dw => {
          if (this.slots.get(ww.segment.sequence) === ww) return null === dw ? (console.error(`Replay video segment ${ww.segment.sequence} has no playable parts.`), void this.markFailed(ww.segment)) : void this.playBlob(ww, dw)
        }), (dw => {
          this.slots.get(ww.segment.sequence) === ww && (console.error(`Replay video segment ${ww.segment.sequence} failed to load.`, dw), this.markFailed(ww.segment))
        }))
      }
      playBlob(ww, dw) {
        ww.objectUrl = URL.createObjectURL(dw), ww.video.src = ww.objectUrl
      }
      markFailed(ww) {
        this.failed.add(ww.sequence), this.onLoadFailed()
      }
      showStill(ww) {
        const dw = null !== ww && ww.url !== this.failedStillUrl ? ww : null;
        null !== dw && this.stillImage.getAttribute("src") !== dw.url && (this.stillImage.src = dw.url);
        const xw = null !== dw && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        xw !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", xw), this.stillShown = xw)
      }
      show(ww) {
        var dw;
        this.shown !== ww && (null === (dw = this.shown) || void 0 === dw || dw.video.classList.remove("brv-video-shown"), null === ww || void 0 === ww || ww.video.classList.add("brv-video-shown"), this.shown = ww)
      }
      evictExcept(ww) {
        for (const [dw, xw] of this.slots) ww.includes(xw.segment) || (this.release(xw), this.slots.delete(dw))
      }
      release(ww) {
        this.shown === ww && (this.shown = null), ww.abort.abort(), ww.video.pause(), ww.video.removeAttribute("src"), ww.video.load(), ww.video.remove(), null !== ww.objectUrl && URL.revokeObjectURL(ww.objectUrl)
      }
      watchFrames(ww) {
        const {
          video: dw
        } = ww;
        if ("function" !== typeof dw.requestVideoFrameCallback) return;
        const xw = (sw, Kw) => {
          if (!this.slots.has(ww.segment.sequence)) return;
          const ow = dw.ownerDocument.defaultView,
            vw = null === ow ? 0 : ow.performance.timeOrigin - performance.timeOrigin,
            Ow = Cx(ww.segment, this.clock.timeAtWall(Kw.expectedDisplayTime + vw)),
            Ww = this.lastPresented,
            Sw = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Ww && Ww.slot === ww && Sw && this.clock.playing && Kw.mediaTime > Ww.mediaTimeS) {
            const ww = Math.abs(function(ww, dw, xw) {
              return xw < ww ? 1e3 * (xw - ww) : 1e3 * Math.max(0, xw - dw)
            }(Ww.mediaTimeS, Kw.mediaTime, Ww.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ww, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ww), ww <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ww,
            mediaTimeS: Kw.mediaTime,
            clockMediaTimeS: Ow
          }, dw.requestVideoFrameCallback(xw)
        };
        dw.requestVideoFrameCallback(xw)
      }
    }
    const Dx = 1 / 30,
      Yx = ["#noa-canvas", "#noa-container"];
    class tx {
      constructor(ww, dw) {
        var xw, sw, Kw, ow, vw, Ow, Ww, Sw;
        let Cw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.rb = () => {
          this.frame = requestAnimationFrame(this.rb);
          const ww = performance.now();
          this.applySkips();
          const dw = this.clock.timeMs();
          this.annotations.update(dw, this.clock.speed), this.videoLayer.update(dw), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(dw)) : this.domLayer.update(dw, this.clock.playing, ww);
          const xw = this.getState();
          (null === this.lastState || function(ww, dw) {
            return Object.keys(ww).some((xw => "positionMs" === xw ? Math.floor(ww.positionMs / 1e3) !== Math.floor(dw.positionMs / 1e3) : ww[xw] !== dw[xw]))
          }(xw, this.lastState)) && this.emitState(xw)
        };
        const Hw = () => performance.now();
        this.lowFps = null !== (xw = Cw.lowFps) && void 0 !== xw ? xw : 25;
        const bw = new Qw(dw.domEvents);
        this.timeline = new qw(dw.windows.length > 0 ? dw.windows : [rw(dw, bw)]), this.chapters = [...dw.chapters].sort(((ww, dw) => ww.startMs - dw.startMs)), this.annotations = new bd(dw, bw, this.timeline, {
          inactivityThresholdMs: null !== (sw = Cw.inactivityThresholdMs) && void 0 !== sw ? sw : 1e4,
          loadTelemetryChunk: null !== (Kw = Cw.loadTelemetryChunk) && void 0 !== Kw ? Kw : null,
          telemetryUrls: null !== (ow = Cw.telemetryUrls) && void 0 !== ow ? ow : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Kd(null !== (vw = Cw.refreshUrls) && void 0 !== vw ? vw : null, (ww => {
          this.videoLayer.replaceSegments(uw(ww.videoSegments), ww.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ww.telemetryChunks)
        })), this.clock = new lw(this.timeline.startMs, Hw), this.stage = new dx(ww, (() => {
          var ww;
          null === (ww = this.domLayer) || void 0 === ww || ww.invalidateCanvasRect()
        })), this.videoLayer = new mx(uw(dw.videoSegments), dw.still, this.clock, Dx, Hw, null !== (Ow = Cw.segmentUrls) && void 0 !== Ow ? Ow : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = gd.create(this.stage.element, dw.domEvents, dw.recordedPointer, bw, null !== (Ww = Cw.canvasSelectors) && void 0 !== Ww ? Ww : Yx, null !== (Sw = Cw.resourceHosts) && void 0 !== Sw ? Sw : [], this.videoLayer, (ww => {
          this.stage.setViewport(ww)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rb()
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
      subscribe(ww) {
        return this.listeners.add(ww), ww(this.getState()), () => {
          this.listeners.delete(ww)
        }
      }
      getState() {
        const ww = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ww),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ww),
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
      seekToPosition(ww) {
        this.seekToTime(this.timeline.toTime(ww))
      }
      seekBy(ww) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ww)
      }
      stepFrame(ww) {
        this.clock.pause(), this.seekBy(ww * Dx * 1e3)
      }
      setSpeed(ww) {
        var dw;
        this.clock.setSpeed(ww), null === (dw = this.domLayer) || void 0 === dw || dw.setSpeed(ww), this.emit()
      }
      setSkipInactive(ww) {
        this.skipInactive = ww, this.emit()
      }
      goToChapter(ww) {
        const dw = this.clock.timeMs(),
          xw = 1 === ww ? this.chapters.find((ww => ww.startMs > dw + 500)) : this.chapters.findLast((ww => ww.startMs < dw - 2e3));
        void 0 !== xw && this.seekToTime(xw.startMs)
      }
      destroy() {
        var ww;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ww = this.domLayer) || void 0 === ww || ww.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ww) {
        return this.annotations.isHiddenAt(ww) ? "tabHidden" : this.videoLayer.failedAt(ww) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ww) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ww;
        if (!this.clock.playing) return;
        const dw = this.clock.timeMs(),
          xw = this.timeline.nextPlayableTime(dw);
        if (null === xw) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const sw = this.skipInactive ? this.annotations.inactiveRanges.find((ww => xw >= ww.startMs && xw < ww.endMs - 500)) : void 0,
          Kw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.endMs) && void 0 !== ww ? ww : xw;
        Kw !== dw && this.seekToTime(Kw)
      }
      seekToTime(ww) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ww))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ww;
        null === (ww = this.domLayer) || void 0 === ww || ww.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ww) {
        this.lastState = ww;
        for (const dw of this.listeners) dw(ww)
      }
    }
    const cx = 2500,
      Mx = 5;

    function nx(ww) {
      let {
        label: dw,
        held: xw,
        wide: sw = !1
      } = ww;
      return (0, tw.jsx)("span", {
        className: `brv-key${xw?" brv-key-held":""}${sw?" brv-key-wide":""}`,
        children: dw
      })
    }
    const Vx = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Ix(ww) {
      const [dw, xw] = (0, sw.useState)({
        bits: 0,
        presses: []
      });
      return (0, sw.useEffect)((() => {
        let dw = 0,
          sw = "";
        const Kw = () => {
          dw = requestAnimationFrame(Kw);
          const ow = ww.timeline.toTime(ww.getPositionMs()),
            {
              actions: vw,
              keys: Ow
            } = ww.input,
            bw = function(ww, dw) {
              const xw = Sw(ww, dw);
              return xw < 0 ? 0 : ww[xw].bits
            }(vw, ow),
            mw = function(ww, dw, xw, sw) {
              const Kw = Math.floor(dw / xw) * xw,
                ow = new Map;
              for (let vw = Sw(ww, Kw + xw); vw >= 0 && ww[vw].atMs >= Kw; vw--) {
                const dw = ww[vw];
                if (!dw.down || !dw.inPlay || dw.atMs === Kw + xw) continue;
                const sw = {
                    code: dw.code,
                    unbound: Ww(dw)
                  },
                  Ow = Cw(sw),
                  Sw = ow.get(Ow);
                void 0 === Sw ? ow.set(Ow, {
                  key: sw,
                  presses: 1
                }) : Sw.presses++
              }
              return [...ow].sort(((ww, dw) => Hw([ww[0], ww[1].presses], [dw[0], dw[1].presses]))).slice(0, sw).map((ww => {
                let [, {
                  key: dw
                }] = ww;
                return dw
              }))
            }(Ow, ow, cx, Mx),
            Dw = `${bw};${mw.map((ww=>Cw(ww))).join(",")}`;
          Dw !== sw && (sw = Dw, xw({
            bits: bw,
            presses: mw
          }))
        };
        return Kw(), () => {
          cancelAnimationFrame(dw)
        }
      }), [ww]), dw
    }

    function Nx(ww) {
      let {
        controller: dw,
        labels: xw
      } = ww;
      const {
        bits: sw,
        presses: Kw
      } = Ix(dw), ow = ww => function(ww, dw) {
        return 0 !== (ww & 1 << vw.indexOf(dw))
      }(sw, ww);
      return (0, tw.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, tw.jsx)("div", {
          className: "brv-input-slot",
          children: Kw.map((ww => {
            const dw = mw(ww.code);
            return (0, tw.jsx)("span", {
              className: ww.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ww.unbound ? xw.unboundKey(dw) : dw
            }, Cw(ww))
          }))
        }), (0, tw.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, tw.jsxs)("div", {
            className: "brv-keys",
            children: [(0, tw.jsx)("div", {
              className: "brv-keys-row",
              children: (0, tw.jsx)(nx, {
                label: "W",
                held: ow("forward")
              })
            }), (0, tw.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, tw.jsx)(nx, {
                label: "A",
                held: ow("left")
              }), (0, tw.jsx)(nx, {
                label: "S",
                held: ow("backward")
              }), (0, tw.jsx)(nx, {
                label: "D",
                held: ow("right")
              })]
            }), (0, tw.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, tw.jsx)(nx, {
                label: "Shift",
                held: ow("sprint")
              }), (0, tw.jsx)(nx, {
                label: "Ctrl",
                held: ow("crouch")
              }), (0, tw.jsx)(nx, {
                label: "Space",
                held: ow("jump"),
                wide: !0
              })]
            })]
          }), (0, tw.jsx)("div", {
            className: "brv-mouse",
            children: Vx.map((ww => {
              let {
                action: dw,
                className: xw
              } = ww;
              return (0, tw.jsx)("span", {
                className: `${xw}${ow(dw)?" brv-key-held":""}`
              }, dw)
            }))
          })]
        })]
      })
    }
    const Px = {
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
      fps: ww => `${ww} FPS`,
      keys: "Keys",
      unboundKey: ww => `${ww} does nothing here`,
      unboundKeys: ww => `${ww} did nothing`
    };

    function yx(ww) {
      let {
        path: dw
      } = ww;
      return (0, tw.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, tw.jsx)("path", {
          d: dw
        })
      })
    }
    const Ex = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function fx(ww) {
      let {
        label: dw,
        onClick: xw,
        children: sw
      } = ww;
      return (0, tw.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: dw,
        "aria-label": dw,
        onClick: xw,
        children: sw
      })
    }

    function Jx(ww) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ww ? document.exitFullscreen() : ww.requestFullscreen()).catch((ww => {
        console.warn("Couldn't toggle fullscreen.", ww)
      }))
    }

    function px(ww) {
      let {
        data: dw,
        className: xw,
        autoPlay: Kw = !1,
        options: ow,
        labels: vw = Px,
        onController: Ow
      } = ww;
      const Ww = (0, sw.useRef)(null),
        Sw = (0, sw.useRef)(null),
        Cw = (0, sw.useRef)(ow);
      Cw.current = ow;
      const Hw = (0, sw.useRef)(Kw);
      Hw.current = Kw;
      const bw = (0, sw.useRef)(Ow);
      bw.current = Ow;
      const [mw, Dw] = (0, sw.useState)(null), [Yw, Mw] = (0, sw.useState)(null), [Vw, Iw] = (0, sw.useState)(!0), Nw = () => {
        Iw((ww => !ww))
      };
      (0, sw.useEffect)((() => {
        var ww;
        ! function(ww) {
          if (null !== ww.getElementById(Xd)) return;
          const dw = ww.createElement("style");
          dw.id = Xd, dw.textContent = Ld, ww.head.appendChild(dw)
        }(document);
        const xw = new tx(Ww.current, dw, Cw.current),
          sw = xw.subscribe(Mw);
        return Dw(xw), null === (ww = bw.current) || void 0 === ww || ww.call(bw, xw), Hw.current && xw.play(), Sw.current.focus({
          preventScroll: !0
        }), () => {
          var ww;
          sw(), xw.destroy(), null === (ww = bw.current) || void 0 === ww || ww.call(bw, null)
        }
      }), [dw]);
      const yw = null !== mw && mw.input.inputRecorded,
        Ew = null === mw || null === Yw ? void 0 : mw.chapters.findLast((ww => mw.timeline.toPosition(ww.startMs) <= Yw.positionMs));
      return (0, tw.jsxs)("div", {
        ref: Sw,
        className: void 0 === xw ? "brv-player" : `brv-player ${xw}`,
        tabIndex: 0,
        onKeyDown: ww => {
          if (ww.target instanceof HTMLSelectElement) return;
          if (" " === ww.key && ww.target !== ww.currentTarget && ww.target instanceof HTMLButtonElement) return;
          const dw = function(ww) {
            let {
              key: dw,
              shiftKey: xw,
              ctrlKey: sw,
              metaKey: Kw,
              altKey: ow
            } = ww;
            if (sw || Kw || ow) return null;
            const vw = Number(dw) - 1;
            if (/^[1-9]$/.test(dw) && vw < Aw.length) return {
              type: "setSpeed",
              speed: Aw[vw]
            };
            switch (dw.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: xw ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: xw ? 1e3 : 5e3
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
                  type: "chapter", direction: xw ? -1 : 1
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
          }(ww);
          null !== dw && null !== mw && null !== Yw && (ww.preventDefault(), function(ww, dw, xw, sw) {
            switch (dw.type) {
              case "togglePlay":
                ww.togglePlay();
                break;
              case "seekBy":
                ww.seekBy(dw.deltaMs);
                break;
              case "stepFrame":
                ww.stepFrame(dw.direction);
                break;
              case "setSpeed":
                ww.setSpeed(dw.speed);
                break;
              case "chapter":
                ww.goToChapter(dw.direction);
                break;
              case "toggleSkipInactive":
                ww.setSkipInactive(!xw.skipInactive);
                break;
              case "toggleFullscreen":
                Jx(sw.root);
                break;
              case "toggleKeys":
                sw.toggleKeys()
            }
          }(mw, dw, Yw, {
            root: ww.currentTarget,
            toggleKeys: Nw
          }))
        },
        children: [(0, tw.jsxs)("div", {
          ref: Ww,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === mw || void 0 === mw || mw.togglePlay()
          },
          children: [null !== Yw && null !== Yw.notice && (0, tw.jsx)("div", {
            className: "brv-overlay",
            children: vw[Yw.notice]
          }), null !== mw && Vw && yw && (0, tw.jsx)(Nx, {
            controller: mw,
            labels: vw
          })]
        }), null !== mw && null !== Yw && (0, tw.jsxs)(tw.Fragment, {
          children: [(0, tw.jsx)(Pw, {
            controller: mw,
            frames: mw.frames,
            input: mw.input,
            markers: mw.markers,
            inactiveRanges: mw.inactiveRanges,
            videoGaps: mw.videoGaps,
            labels: vw
          }), mw.chapters.length > 1 && (0, tw.jsx)("div", {
            className: "brv-chapters",
            children: mw.chapters.map((ww => (0, tw.jsxs)("button", {
              type: "button",
              className: ww === Ew ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                mw.seekToPosition(mw.timeline.toPosition(ww.startMs))
              },
              children: [ww.label, " \xb7 ", nw(ww.endMs - ww.startMs)]
            }, ww.startMs)))
          }), (0, tw.jsxs)("div", {
            className: "brv-controls",
            children: [(0, tw.jsx)(fx, {
              label: Yw.playing ? vw.pause : vw.play,
              onClick: () => {
                mw.togglePlay()
              },
              children: (0, tw.jsx)(yx, {
                path: Yw.playing ? Ex.pause : Ex.play
              })
            }), (0, tw.jsxs)("span", {
              className: "brv-time",
              children: [nw(Yw.positionMs), " / ", nw(Yw.durationMs)]
            }), (0, tw.jsx)("select", {
              className: "brv-speed",
              value: Yw.speed,
              title: `${vw.speed} (1-${Aw.length})`,
              "aria-label": vw.speed,
              onChange: ww => {
                mw.setSpeed(Number(ww.target.value))
              },
              children: Aw.map((ww => (0, tw.jsxs)("option", {
                value: ww,
                children: [ww, "x"]
              }, ww)))
            }), (0, tw.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Yw.skipInactive,
              title: `${vw.skipInactive} (S)`,
              onClick: () => {
                mw.setSkipInactive(!Yw.skipInactive)
              },
              children: [(0, tw.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), vw.skipInactive]
            }), yw && (0, tw.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Vw,
              title: `${vw.keys} (I)`,
              onClick: Nw,
              children: [(0, tw.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), vw.keys]
            }), document.fullscreenEnabled && (0, tw.jsx)(fx, {
              label: vw.fullscreen,
              onClick: () => {
                Jx(Sw.current)
              },
              children: (0, tw.jsx)(yx, {
                path: Ex.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Tx = xw(8767);
    const Ux = ["bloxd.io", window.location.hostname];

    function ix(ww) {
      let {
        gameAnalyticsId: dw,
        recordingId: xw,
        userContext: Kw,
        autoPlay: ow
      } = ww;
      const {
        t: vw
      } = (0, Ew.I)(), [Ow, Ww] = (0, sw.useState)({
        status: "loading"
      }), [Sw, Cw] = (0, sw.useState)(0), Hw = (0, sw.useMemo)((() => function(ww) {
        return {
          play: ww("studio:replayPlay"),
          pause: ww("studio:replayPause"),
          speed: ww("studio:replaySpeed"),
          skipInactive: ww("studio:replaySkipIdle"),
          fullscreen: ww("studio:replayFullscreen"),
          tabHidden: ww("studio:replayTabHidden"),
          videoFailed: ww("studio:replayVideoFailed"),
          nothingToShow: ww("studio:replayNothingToShow"),
          videoGap: ww("studio:replayVideoGap"),
          error: ww("general:error"),
          graphicsCrash: ww("studio:replayMarkerGraphicsCrash"),
          death: ww("studio:replayMarkerDeath"),
          fps: dw => ww("studio:replayFps", {
            fps: dw
          }),
          keys: ww("studio:replayKeys"),
          unboundKey: dw => ww("studio:replayUnboundKey", {
            key: dw
          }),
          unboundKeys: dw => ww("studio:replayUnboundKeys", {
            keys: dw
          })
        }
      }(vw)), [vw]), bw = (0, sw.useMemo)((() => ({
        resourceHosts: Ux,
        loadTelemetryChunk: Uw.B,
        refreshUrls: async () => (0, Uw.s)(await Tx.e.getReplay(Kw, dw, xw)),
        segmentUrls: {
          load: async ww => (await Tx.e.getReplaySegmentUrls(Kw, dw, xw, ww, [])).videoSegments,
          maxSequences: aw.e
        },
        telemetryUrls: {
          load: async ww => (await Tx.e.getReplaySegmentUrls(Kw, dw, xw, [], ww)).telemetrySegments,
          maxSequences: aw.k
        }
      })), [dw, xw]);
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return Ww({
          status: "loading"
        }), (0, Uw.C)({
          getReplay: () => Tx.e.getReplay(Kw, dw, xw),
          loadDomEvents: Uw.z,
          onPreparing: () => {
            Ww({
              status: "preparing"
            })
          },
          wait: ww => new Promise((dw => {
            setTimeout(dw, ww)
          })),
          isCancelled: () => ww
        }).then((dw => {
          if (!ww && null !== dw) {
            const ww = (0, Uw.v)(dw.replay, dw.domEvents, (ww => vw("studio:replayVisit", {
              number: ww
            })));
            Ww({
              status: "loaded",
              value: ww
            })
          }
        })).catch((dw => {
          console.error("Failed to load studio replay", dw), ww || Ww({
            status: "error",
            message: (0, Uw.o)(dw, vw("studio:replayLoadFailed"))
          })
        })), () => {
          ww = !0
        }
      }), [dw, xw, Sw]), "loading" === Ow.status ? (0, tw.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, tw.jsx)(Jw.b, {})
      }) : "preparing" === Ow.status ? (0, tw.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, tw.jsx)(Jw.b, {}), vw("studio:replayPreparing")]
      }) : "error" === Ow.status ? (0, tw.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Ow.message, (0, tw.jsx)(pw.Y, {
          onClick: () => {
            Cw((ww => ww + 1))
          },
          children: vw("general:tryAgain")
        })]
      }) : (0, tw.jsx)(px, {
        className: "StudioReplayPlayer",
        data: Ow.value,
        labels: Hw,
        options: bw,
        autoPlay: ow || Sw > 0
      })
    }

    function ax(ww) {
      let {
        onPlay: dw
      } = ww;
      const {
        t: xw
      } = (0, Ew.I)();
      return (0, tw.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": xw("general:play"),
        onClick: dw,
        children: (0, tw.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, tw.jsx)(Tw.b, {
            name: "play"
          })
        })
      })
    }
    var Ax = xw(1649);
    const jx = Uw.M.replay,
      hx = Uw.M.filters,
      qx = Uw.M.endedAt,
      ux = {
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
      rx = {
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

    function lx(ww) {
      let {
        item: dw,
        selected: xw,
        onSelect: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ew.I)(), vw = (0, Uw.q)(dw);
      return (0, tw.jsxs)("button", {
        type: "button",
        className: ow()("StudioReplayListItem", {
          StudioReplayListItemSelected: xw
        }),
        onClick: sw,
        children: [(0, tw.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, tw.jsx)("span", {
            children: (0, Uw.m)(dw.startedAtMs)
          }), (0, tw.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: nw(dw.inGameDurationMs)
          })]
        }), vw.length > 0 && (0, tw.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: vw.map((ww => (0, tw.jsx)("span", {
            className: ow()("StudioReplayTag", `StudioReplayTag-${ww}`),
            children: Kw(rx[ww])
          }, ww)))
        })]
      })
    }

    function kx(ww) {
      let {
        gameAnalyticsId: dw,
        userContext: xw,
        availability: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ew.I)();
      return "on" === sw ? (0, tw.jsx)(Qx, {
        gameAnalyticsId: dw,
        userContext: xw
      }) : "failed" === sw ? (0, tw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, tw.jsx)(Tw.b, {
          name: "face-dizzy"
        }), Kw("studio:replaysStartFailed"), (0, tw.jsx)(pw.Y, {
          onClick: () => {
            yw.c.startNow()
          },
          children: Kw("general:tryAgain")
        })]
      }) : (0, tw.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, tw.jsx)(Jw.b, {})
      })
    }

    function Qx(ww) {
      var dw, xw;
      let {
        gameAnalyticsId: Kw,
        userContext: vw
      } = ww;
      const {
        t: Ow
      } = (0, Ew.I)(), Ww = function(ww, dw) {
        const {
          t: xw
        } = (0, Ew.I)(), [Kw, ow] = (0, sw.useState)({
          status: "loading"
        });
        return (0, sw.useEffect)((() => {
          let sw = !1;
          return ow({
            status: "loading"
          }), Tx.e.listReplays(dw, ww).then((ww => {
            sw || ow({
              status: "loaded",
              value: ww
            })
          })).catch((ww => {
            console.error("Failed to list studio replays", ww), sw || ow({
              status: "error",
              message: (0, Uw.o)(ww, xw("studio:replaysLoadFailed"))
            })
          })), () => {
            sw = !0
          }
        }), [ww]), Kw
      }(Kw, vw), [Sw, Cw] = (0, fw.o)(), Hw = (0, Uw.H)(Sw.get(hx)), bw = (0, Uw.F)(Sw.get(qx)), mw = Sw.get(jx), Dw = "loaded" === Ww.status ? (0, Uw.e)(Ww.value.recordings, Hw, bw) : [], Yw = "loaded" === Ww.status ? (0, Uw.O)(Ww.value.recordings, Dw, mw) : [], Mw = null !== (dw = null !== mw && void 0 !== mw ? mw : null === (xw = Yw[0]) || void 0 === xw ? void 0 : xw.recordingId) && void 0 !== dw ? dw : null, [nw, Vw] = (0, sw.useState)(mw), [Iw, Nw] = (0, sw.useState)(!1), Pw = (0, sw.useRef)(null), yw = (0, sw.useRef)(null !== mw), aw = (0, sw.useRef)(null);

      function Aw(ww) {
        ww === nw && ww === Mw || (aw.current = null, yw.current = !0, Nw(!0), Vw(ww), Cw((dw => {
          (0, fw.k)(dw, jx, ww)
        }), {
          push: !0
        }))
      }

      function jw(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Mw !== nw && (aw.current = Mw), Cw((xw => {
          (0, fw.k)(xw, jx, Mw), (0, fw.k)(xw, hx, (0, Uw.i)(ww)), dw && (0, fw.k)(xw, qx, null)
        }))
      }
      if ((0, sw.useEffect)((() => {
          null !== mw && mw !== aw.current && Vw(mw)
        }), [mw]), (0, sw.useEffect)((() => {
          yw.current && null !== Pw.current && (yw.current = !1, Pw.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [nw, Ww.status]), "loading" === Ww.status) return (0, tw.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, tw.jsx)(Jw.b, {})
      });
      if ("error" === Ww.status) return (0, tw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, tw.jsx)(Tw.b, {
          name: "face-dizzy"
        }), Ww.message]
      });
      const {
        recordings: hw,
        dailyQuota: qw
      } = Ww.value;
      if (0 === hw.length) return (0, tw.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, tw.jsx)(Tw.b, {
          name: "video"
        }), Ow(0 === qw ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const uw = Uw.J.filter((ww => hw.some((dw => (0, Uw.D)(dw, ww))))),
        rw = Mw !== nw;
      return (0, tw.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, tw.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== bw && (0, tw.jsxs)(pw.Y, {
            active: !0,
            onClick: () => {
              jw(Hw, !0)
            },
            children: [Ow("studio:replaysFilterEndedAt", {
              minutes: (0, iw.x)(bw.minute, bw.orLonger ? bw.minute : 1 / 0)
            }), (0, tw.jsx)(Tw.b, {
              name: "xmark"
            })]
          }), uw.map((ww => (0, tw.jsx)(pw.Y, {
            active: Hw.includes(ww),
            onClick: () => {
              ! function(ww) {
                jw(Hw.includes(ww) ? Hw.filter((dw => dw !== ww)) : [...Hw, ww])
              }(ww)
            },
            children: Ow(ux[ww])
          }, ww))), qw > 0 && (0, tw.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Ow("studio:replaysQuota", {
              count: qw
            })
          })]
        }), (0, tw.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, tw.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Dw.length && (0, tw.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Ow("studio:replaysNoMatch"), (0, tw.jsx)(pw.Y, {
                onClick: () => {
                  jw([], !0)
                },
                children: Ow("studio:replaysClearFilters")
              })]
            }), Yw.map((ww => (0, tw.jsx)(lx, {
              item: ww,
              selected: ww.recordingId === Mw,
              onSelect: () => {
                Aw(ww.recordingId)
              }
            }, ww.recordingId)))]
          }), null !== Mw && (0, tw.jsxs)(Ax.e, {
            level: 2,
            surface: "page",
            ref: Pw,
            className: ow()("StudioReplayViewer", {
              StudioReplayViewerWaiting: rw
            }),
            children: [!rw && (0, tw.jsx)(ix, {
              gameAnalyticsId: Kw,
              recordingId: Mw,
              userContext: vw,
              autoPlay: Iw
            }, Mw), rw && (0, tw.jsx)(ax, {
              onPlay: () => {
                Aw(Mw)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);