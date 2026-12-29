export const id = 339;
export const ids = [339];
export const modules = {
  44289: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => qB
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh);
    const Oh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      vh = 3e3;

    function Zh(hh) {
      return hh.down && hh.inPlay && !hh.bound
    }

    function Rh(hh, bh) {
      let Bh = 0,
        xh = hh.length;
      for (; Bh < xh;) {
        const Vh = Bh + xh >> 1;
        hh[Vh].atMs <= bh ? Bh = Vh + 1 : xh = Vh
      }
      return Bh - 1
    }

    function nh(hh) {
      let {
        code: bh,
        unbound: Bh
      } = hh;
      return `${bh}:${Bh}`
    }

    function oh(hh, bh) {
      return bh[1] - hh[1] || (hh[0] < bh[0] ? -1 : 1)
    }
    const Wh = {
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

    function Th(hh) {
      var bh;
      const Bh = Wh[hh];
      if (void 0 !== Bh) return Bh;
      const xh = null !== (bh = /^(?:Key|Digit)(.)$/.exec(hh)) && void 0 !== bh ? bh : /^Numpad(.+)$/.exec(hh);
      return null !== xh ? hh.startsWith("Numpad") ? `Num ${xh[1]}` : xh[1] : hh
    }
    const Hh = 250,
      th = 60;
    var fh = Bh(1364);
    const Xh = 6;

    function Kh(hh) {
      const bh = Math.max(0, Math.floor(hh / 1e3)),
        Bh = Math.floor(bh / 3600),
        xh = Math.floor(bh % 3600 / 60),
        Vh = String(bh % 60).padStart(2, "0");
      return Bh > 0 ? `${Bh}:${String(xh).padStart(2,"0")}:${Vh}` : `${xh}:${Vh}`
    }

    function mh(hh, bh) {
      return getComputedStyle(hh).getPropertyValue(bh).trim()
    }

    function wh(hh, bh) {
      switch (hh.kind) {
        case "note":
          return hh.label;
        case "hidden":
          return bh.tabHidden;
        default:
          return bh[hh.kind]
      }
    }

    function lh(hh) {
      let {
        draw: bh,
        className: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        const hh = Vh.current,
          Bh = hh.getContext("2d");
        if (null === bh || null === Bh) return;
        const {
          clientWidth: xh,
          clientHeight: kh
        } = hh, Oh = window.devicePixelRatio;
        hh.width = Math.round(xh * Oh), hh.height = Math.round(kh * Oh), Bh.setTransform(Oh, 0, 0, Oh, 0, 0), bh(Bh, xh, kh, hh)
      }), [bh]), (0, fh.jsx)("canvas", {
        ref: Vh,
        className: Bh
      })
    }

    function Ch(hh) {
      let {
        controller: bh,
        frames: Bh,
        input: Vh,
        markers: kh,
        inactiveRanges: Oh,
        videoGaps: Rh,
        labels: nh
      } = hh;
      const {
        timeline: Wh
      } = bh, Ch = (0, xh.useRef)(null), [ih, Yh] = (0, xh.useState)(0), [Qh, Lh] = (0, xh.useState)(null), ph = (0, xh.useRef)(null), dh = Math.max(1, Wh.durationMs);
      ! function(hh, bh, Bh) {
        (0, xh.useEffect)((() => {
          let xh = 0,
            Vh = NaN;
          const kh = () => {
            var Oh;
            xh = requestAnimationFrame(kh);
            const vh = (null !== (Oh = bh.current) && void 0 !== Oh ? Oh : hh.getPositionMs()) / Math.max(1, hh.timeline.durationMs) * 100;
            vh !== Vh && (Vh = vh, Bh.current.style.setProperty("--brv-position", `${vh}%`))
          };
          return kh(), () => {
            cancelAnimationFrame(xh)
          }
        }), [hh])
      }(bh, ph, Ch), (0, xh.useEffect)((() => {
        const hh = Ch.current,
          bh = new ResizeObserver((() => {
            Yh(hh.clientWidth)
          }));
        return bh.observe(hh), () => {
          bh.disconnect()
        }
      }), []);
      const Ih = (0, xh.useMemo)((() => 0 === ih ? null : function(hh, bh, Bh) {
          const xh = Math.max(1, Math.min(Bh, Math.floor(bh.durationMs / Hh))),
            Vh = bh.durationMs / xh,
            kh = new Array(xh).fill(0);
          for (const Oh of hh) bh.contains(Oh.atMs) && kh[Math.min(xh - 1, Math.floor(bh.toPosition(Oh.atMs) / Vh))]++;
          return {
            bucketMs: Vh,
            fps: kh.map((hh => 0 === hh ? null : 1e3 * hh / Vh))
          }
        }(Bh, Wh, Math.round(ih))), [Bh, Wh, ih]),
        Jh = bh.lowFps,
        Sh = (0, xh.useMemo)((() => null === Ih ? null : (hh, bh, Bh, xh) => {
          ! function(hh, bh, Bh, xh, Vh, kh) {
            hh.clearRect(0, 0, Bh, xh);
            const Oh = Bh / bh.fps.length;
            bh.fps.forEach(((bh, Bh) => {
              if (null === bh) return;
              const vh = Math.max(1, Math.min(bh, th) / th * xh);
              hh.fillStyle = bh < Vh ? kh.lowFps : kh.fps, hh.fillRect(Bh * Oh, xh - vh, Math.max(1, Oh), vh)
            }))
          }(hh, Ih, bh, Bh, Jh, {
            fps: mh(xh, "--brv-fps"),
            lowFps: mh(xh, "--brv-low-fps")
          })
        }), [Ih, Jh]),
        ah = (0, xh.useMemo)((() => {
          if (0 === ih || !Vh.inputRecorded) return null;
          const hh = function(hh, bh, Bh) {
            const xh = Math.max(1, bh.durationMs) / Bh,
              Vh = new Array(Bh).fill(0),
              kh = new Array(Bh).fill(0);
            for (const Oh of hh) {
              if (!Oh.down || !bh.contains(Oh.atMs)) continue;
              const hh = Math.min(Bh - 1, Math.floor(bh.toPosition(Oh.atMs) / xh));
              Vh[hh]++, Zh(Oh) && kh[hh]++
            }
            return {
              presses: Vh,
              unbound: kh
            }
          }(Vh.keys, Wh, Math.max(1, Math.round(ih)));
          return (bh, Bh, xh, Vh) => {
            ! function(hh, bh, Bh, xh, Vh) {
              hh.clearRect(0, 0, Bh, xh);
              const kh = Bh / bh.presses.length;
              bh.presses.forEach(((Bh, Oh) => {
                if (0 === Bh) return;
                const vh = bh.unbound[Oh] > 0;
                hh.globalAlpha = vh ? 1 : Math.min(1, .35 + .15 * Bh), hh.fillStyle = vh ? Vh.unbound : Vh.presses, hh.fillRect(Oh * kh, 0, Math.max(vh ? 2 : 1, kh), xh)
              })), hh.globalAlpha = 1
            }(bh, hh, Bh, xh, {
              presses: mh(Vh, "--brv-key-press"),
              unbound: mh(Vh, "--brv-key-unbound")
            })
          }
        }), [Vh, Wh, ih]),
        Nh = (0, xh.useMemo)((() => function(hh) {
          const bh = [];
          for (const xh of hh) {
            var Bh;
            if (!Zh(xh)) continue;
            let hh = bh.at(-1);
            (void 0 === hh || xh.atMs - hh.endMs > vh) && (hh = {
              startMs: xh.atMs,
              endMs: xh.atMs,
              counts: new Map
            }, bh.push(hh)), hh.endMs = xh.atMs, hh.counts.set(xh.code, (null !== (Bh = hh.counts.get(xh.code)) && void 0 !== Bh ? Bh : 0) + 1)
          }
          return bh.map((hh => {
            let {
              startMs: bh,
              endMs: Bh,
              counts: xh
            } = hh;
            return {
              startMs: bh,
              endMs: Bh,
              keys: [...xh].sort(oh)
            }
          }))
        }(Vh.keys.filter((hh => Wh.contains(hh.atMs))))), [Vh.keys, Wh]),
        gh = hh => Wh.toPosition(hh) / dh * 100,
        Fh = hh => gh(hh) / 100 * ih,
        sh = hh => {
          const bh = Ch.current.getBoundingClientRect();
          return {
            px: hh - bh.left,
            positionMs: Math.max(0, Math.min(bh.width, hh - bh.left)) / bh.width * dh
          }
        },
        qh = null === Qh || 0 === ih ? null : {
          px: Qh,
          positionMs: Math.max(0, Math.min(ih, Qh)) / ih * dh
        },
        zh = null === qh || null === Ih ? null : function(hh, bh) {
          const Bh = Math.max(0, Math.min(hh.fps.length - 1, Math.floor(bh / hh.bucketMs))),
            xh = hh.fps[Bh];
          return null === xh ? null : Math.round(xh)
        }(Ih, qh.positionMs),
        ch = null !== qh && Rh.some((hh => qh.px >= Fh(hh.startMs) && qh.px < Fh(hh.endMs))),
        Dh = null === qh ? void 0 : kh.find((hh => {
          var bh;
          return qh.px >= Fh(hh.atMs) - Xh && qh.px <= Fh(null !== (bh = hh.endMs) && void 0 !== bh ? bh : hh.atMs) + Xh
        })),
        jh = null === qh ? void 0 : Nh.find((hh => qh.px >= Fh(hh.startMs) - Xh && qh.px <= Fh(hh.endMs) + Xh));
      return (0, fh.jsxs)("div", {
        ref: Ch,
        className: Vh.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: hh => {
          hh.currentTarget.setPointerCapture(hh.pointerId);
          const bh = sh(hh.clientX);
          Lh(bh.px), ph.current = bh.positionMs
        },
        onPointerMove: hh => {
          const bh = sh(hh.clientX);
          Lh(bh.px), null !== ph.current && (ph.current = bh.positionMs)
        },
        onPointerUp: hh => {
          null !== ph.current && (bh.seekToPosition(sh(hh.clientX).positionMs), ph.current = null)
        },
        onPointerCancel: () => {
          ph.current = null, Lh(null)
        },
        onPointerLeave: () => {
          Lh(null)
        },
        children: [(0, fh.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, fh.jsx)(lh, {
            draw: Sh,
            className: "brv-seekbar-canvas"
          }), Oh.map((hh => {
            const bh = gh(hh.startMs);
            return (0, fh.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${bh}%`,
                width: gh(hh.endMs) - bh + "%"
              }
            }, hh.startMs)
          })), Rh.map((hh => {
            const bh = gh(hh.startMs);
            return (0, fh.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${bh}%`,
                width: gh(hh.endMs) - bh + "%"
              }
            }, hh.startMs)
          })), (0, fh.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== qh && (0, fh.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: qh.px
            }
          })]
        }), Vh.inputRecorded && (0, fh.jsx)(lh, {
          draw: ah,
          className: "brv-seekbar-input"
        }), (0, fh.jsx)("div", {
          className: "brv-seekbar-markers",
          children: kh.map(((hh, bh) => {
            var Bh;
            const xh = gh(hh.atMs),
              Vh = void 0 !== hh.endMs;
            return (0, fh.jsx)("div", {
              className: `brv-marker brv-marker-${hh.kind}${Vh?" brv-marker-range":""}`,
              style: {
                left: `${xh}%`,
                width: Vh ? gh(null !== (Bh = hh.endMs) && void 0 !== Bh ? Bh : hh.atMs) - xh + "%" : void 0
              }
            }, bh)
          }))
        }), (0, fh.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== qh && (0, fh.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: qh.px
          },
          children: [Kh(qh.positionMs), null !== zh && ` \xb7 ${nh.fps(zh)}`, void 0 !== Dh && ` \xb7 ${wh(Dh,nh)}`, ch && ` \xb7 ${nh.videoGap}`, void 0 !== jh && ` \xb7 ${nh.unboundKeys((eh=jh.keys,eh.map((hh=>{let[bh,Bh]=hh;return Bh>1?`${Th(bh)} \xd7${Bh}`:Th(bh)})).join(", ")))}`]
        })]
      });
      var eh
    }
    var ih = Bh(7734),
      Yh = Bh(1467),
      Qh = Bh(7534),
      Lh = Bh(1937),
      ph = Bh(1924),
      dh = Bh(1835),
      Ih = Bh(10170),
      Jh = Bh(8657),
      Sh = Bh(8650);
    const ah = [.5, 1, 2, 4, 8, 16];
    var Nh = Bh(44297);

    function gh(hh) {
      const bh = hh.filter((hh => hh.endMs > hh.startMs)).sort(((hh, bh) => hh.startMs - bh.startMs)),
        Bh = [];
      for (const xh of bh) {
        const hh = Bh.at(-1);
        void 0 !== hh && xh.startMs <= hh.endMs ? hh.endMs = Math.max(hh.endMs, xh.endMs) : Bh.push({
          ...xh
        })
      }
      return Bh
    }
    class Fh {
      constructor(hh) {
        this.eW = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.eW = gh(hh), this.positionStarts = [];
        let bh = 0;
        for (const Bh of this.eW) this.positionStarts.push(bh), bh += Bh.endMs - Bh.startMs;
        this.durationMs = bh
      }
      get startMs() {
        var hh, bh;
        return null !== (hh = null === (bh = this.eW[0]) || void 0 === bh ? void 0 : bh.startMs) && void 0 !== hh ? hh : 0
      }
      get endMs() {
        var hh, bh;
        return null !== (hh = null === (bh = this.eW.at(-1)) || void 0 === bh ? void 0 : bh.endMs) && void 0 !== hh ? hh : 0
      }
      toPosition(hh) {
        for (let bh = 0; bh < this.eW.length; bh++) {
          const Bh = this.eW[bh];
          if (hh < Bh.endMs) return this.positionStarts[bh] + Math.max(0, hh - Bh.startMs)
        }
        return this.durationMs
      }
      toTime(hh) {
        const bh = Math.max(0, Math.min(this.durationMs, hh));
        for (let Bh = this.eW.length - 1; Bh >= 0; Bh--)
          if (bh >= this.positionStarts[Bh]) return this.eW[Bh].startMs + (bh - this.positionStarts[Bh]);
        return this.startMs
      }
      contains(hh) {
        return this.eW.some((bh => hh >= bh.startMs && hh < bh.endMs))
      }
      nextPlayableTime(hh) {
        for (const bh of this.eW) {
          if (hh < bh.startMs) return bh.startMs;
          if (hh < bh.endMs) return hh
        }
        return null
      }
    }

    function sh(hh) {
      return [...hh].sort(((hh, bh) => hh.startMs - bh.startMs))
    }

    function qh(hh, bh) {
      let Bh = 1 / 0,
        xh = -1 / 0;
      const Vh = hh => {
        Bh = Math.min(Bh, hh), xh = Math.max(xh, hh)
      };
      for (const kh of [...hh.videoSegments, ...hh.telemetryChunks]) Vh(kh.startMs), Vh(kh.endMs);
      for (const kh of hh.domEvents) Vh(bh.toEpoch(kh.timestamp));
      return Bh < xh ? {
        startMs: Bh,
        endMs: xh
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class zh {
      constructor(hh, bh) {
        this.wallNowMs = bh, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = hh, this.anchorWallMs = bh()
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
      timeAtWall(hh) {
        return this.playingState ? this.anchorTimeMs + (hh - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(hh) {
        this.anchorTimeMs = hh, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(hh) {
        this.reanchor(), this.speedState = hh
      }
      reanchor() {
        const hh = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(hh), this.anchorWallMs = hh
      }
    }
    const ch = "bloxd-clock";
    class Dh {
      constructor(hh) {
        this.samples = void 0, this.samples = [];
        for (const Bh of hh) {
          var bh;
          const hh = Bh.data;
          Bh.type === Nh.e.Custom && (null === hh || void 0 === hh ? void 0 : hh.tag) === ch && "number" === typeof(null === (bh = hh.payload) || void 0 === bh ? void 0 : bh.epochMs) && this.samples.push({
            domMs: Bh.timestamp,
            offsetMs: hh.payload.epochMs - Bh.timestamp
          })
        }
        this.samples.sort(((hh, bh) => hh.domMs - bh.domMs))
      }
      toEpoch(hh) {
        return hh + this.offsetAtDom(hh)
      }
      toDom(hh) {
        return hh - this.offsetAtDom(hh)
      }
      offsetAtDom(hh) {
        var bh, Bh;
        let xh = 0,
          Vh = this.samples.length - 1;
        for (; xh < Vh;) {
          const bh = Math.ceil((xh + Vh) / 2);
          this.samples[bh].domMs <= hh ? xh = bh : Vh = bh - 1
        }
        return null !== (bh = null === (Bh = this.samples[xh]) || void 0 === Bh ? void 0 : Bh.offsetMs) && void 0 !== bh ? bh : 0
      }
    }
    const jh = new Set([Nh.g.MouseMove, Nh.g.MouseInteraction, Nh.g.Scroll, Nh.g.Input, Nh.g.TouchMove, Nh.g.Drag]),
      eh = "bloxd-active",
      Gh = "player_death",
      yh = "error",
      Ph = {
        $exception: "error",
        [yh]: "error",
        death: "death",
        [Gh]: "death"
      };

    function rh(hh, bh, Bh) {
      return function(hh, bh) {
        const Bh = [];
        for (const xh of hh) {
          let hh = xh.startMs;
          for (const Vh of bh) Vh.endMs <= hh || Vh.startMs >= xh.endMs || (Vh.startMs > hh && Bh.push({
            startMs: hh,
            endMs: Vh.startMs
          }), hh = Math.max(hh, Vh.endMs));
          hh < xh.endMs && Bh.push({
            startMs: hh,
            endMs: xh.endMs
          })
        }
        return Bh
      }(function(hh) {
        const bh = [];
        for (const Bh of hh) {
          const hh = bh.at(-1);
          void 0 !== hh && Bh.atMs - hh.endMs <= 5e3 ? hh.endMs = Bh.atMs : bh.push({
            startMs: Bh.atMs,
            endMs: Bh.atMs
          })
        }
        return bh
      }(hh), gh([...bh, ...Bh])).filter((hh => hh.endMs - hh.startMs >= 1e3))
    }

    function Uh(hh) {
      var bh, Bh, xh;
      return hh.type === Nh.e.IncrementalSnapshot ? jh.has(null !== (Bh = null === (xh = hh.data) || void 0 === xh ? void 0 : xh.source) && void 0 !== Bh ? Bh : -1) : hh.type === Nh.e.Custom && (null === (bh = hh.data) || void 0 === bh ? void 0 : bh.tag) === eh
    }
    const Ah = {
        [Nh.h.MouseDown]: "mouse",
        [Nh.h.TouchStart]: "touch"
      },
      Mh = {
        [Nh.h.MouseUp]: "mouse",
        [Nh.h.TouchEnd]: "touch",
        [Nh.h.TouchCancel]: "touch"
      };

    function Eh(hh) {
      var bh, Bh;
      const xh = hh.data;
      if (hh.type !== Nh.e.IncrementalSnapshot || (null === xh || void 0 === xh ? void 0 : xh.source) !== Nh.g.MouseInteraction) return null;
      const Vh = Ah[null !== (bh = xh.type) && void 0 !== bh ? bh : -1],
        kh = null !== Vh && void 0 !== Vh ? Vh : Mh[null !== (Bh = xh.type) && void 0 !== Bh ? Bh : -1];
      return void 0 === kh ? null : {
        kind: 1 === xh.pointerType ? "touch" : kh,
        change: void 0 === Vh ? -1 : 1
      }
    }

    function uh(hh) {
      var bh;
      return hh.type === Nh.e.IncrementalSnapshot && (null === (bh = hh.data) || void 0 === bh ? void 0 : bh.source) === Nh.g.Scroll
    }

    function hb(hh, bh, Bh) {
      const xh = [],
        Vh = {},
        kh = (hh, bh) => {
          const Bh = Vh[hh];
          void 0 !== Bh && (xh.push({
            startMs: Bh.sinceMs,
            endMs: Math.min(bh, Bh.sinceMs + 6e4)
          }), delete Vh[hh])
        };
      let Oh = 0;
      const vh = hh => {
        for (; Oh < Bh.length && Bh[Oh].startMs <= hh; Oh++) kh("mouse", Bh[Oh].startMs), kh("touch", Bh[Oh].startMs)
      };
      for (const Zh of hh) {
        const hh = bh.toEpoch(Zh.timestamp);
        vh(hh);
        for (const bh of ["mouse", "touch"]) void 0 !== Vh[bh] && hh - Vh[bh].sinceMs > 6e4 && kh(bh, hh);
        if (uh(Zh)) kh("touch", hh);
        else {
          const bh = Eh(Zh),
            Bh = null === bh ? void 0 : Vh[bh.kind];
          1 === (null === bh || void 0 === bh ? void 0 : bh.change) && void 0 === Bh ? Vh[bh.kind] = {
            count: 1,
            sinceMs: hh
          } : null !== bh && void 0 !== Bh && (Bh.count += bh.change, 0 === Bh.count && kh(bh.kind, hh))
        }
        Uh(Zh) && xh.push({
          startMs: hh,
          endMs: hh
        })
      }
      return vh(1 / 0), kh("mouse", 1 / 0), kh("touch", 1 / 0), xh.sort(((hh, bh) => hh.startMs - bh.startMs))
    }

    function bb(hh, bh) {
      const Bh = [];
      for (const Oh of hh)
        if (Oh.type === Nh.e.Custom) {
          var xh;
          const hh = null === (xh = Oh.data) || void 0 === xh ? void 0 : xh.tag,
            Vh = void 0 === hh ? void 0 : Ph[hh];
          void 0 !== Vh && Bh.push({
            kind: Vh,
            atMs: bh.toEpoch(Oh.timestamp)
          })
        } else if (Oh.type === Nh.e.Plugin) {
        var Vh, kh;
        const hh = Oh.data;
        "rrweb/console@1" !== (null === hh || void 0 === hh ? void 0 : hh.plugin) || "error" !== (null === (Vh = hh.payload) || void 0 === Vh ? void 0 : Vh.level) && "assert" !== (null === (kh = hh.payload) || void 0 === kh ? void 0 : kh.level) || Bh.push({
          kind: "error",
          atMs: bh.toEpoch(Oh.timestamp)
        })
      }
      return Bh
    }
    const Bb = 3e6;
    class xb {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bb;
        this.fetchUrls = hh, this.onUrls = bh, this.wallNowMs = Bh, this.refreshableAfterMs = xh, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Bh()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const hh = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        hh > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), hh) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(hh) {
        this.inFlight = !0;
        const bh = this.wallNowMs();
        this.lastRefreshWallMs = bh;
        let Bh = !1;
        hh().then((hh => {
          this.destroyed || (this.urlsFetchedAtWallMs = bh, this.onUrls(hh))
        })).catch((hh => {
          console.error("Failed to refresh the replay's URLs.", hh), Bh = !0
        })).finally((() => {
          this.inFlight = !1, Bh && this.request()
        }))
      }
    }
    class Vb {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bb;
        this.source = hh, this.description = bh, this.wallNowMs = Bh, this.refreshableAfterMs = xh, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(hh) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const bh = this.wallNowMs();
        for (const Bh of hh) this.entries.set(Bh.sequence, {
          urls: Bh,
          fetchedAtWallMs: bh
        })
      }
      get(hh) {
        const bh = this.getFresh(hh);
        return null !== bh ? bh : null === this.source || this.unavailable.has(hh) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(hh) {
        return null === this.getFresh(hh) && !this.unavailable.has(hh)
      }
      request(hh) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const bh = hh.filter((hh => this.needs(hh)));
        bh.length > 0 && this.fetch(this.source, bh.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(hh) {
        const bh = this.entries.get(hh);
        return void 0 === bh ? null : null === this.source || this.wallNowMs() - bh.fetchedAtWallMs < this.refreshableAfterMs ? bh.urls : null
      }
      fetch(hh, bh) {
        this.inFlight = !0;
        const Bh = this.wallNowMs();
        hh.load(bh).then((hh => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const xh = new Set;
          for (const bh of hh) this.entries.set(bh.sequence, {
            urls: bh,
            fetchedAtWallMs: Bh
          }), xh.add(bh.sequence);
          for (const Bh of bh) xh.has(Bh) || (console.warn(`Replay sequence ${Bh} has no ${this.description}.`), this.unavailable.add(Bh))
        })).catch((hh => {
          console.error(`Failed to fetch the replay's ${this.description}.`, hh), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class kb {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Bb;
        this.load = bh, this.onLoaded = Bh, this.onFailed = xh, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Ob([]), this.hidden = [], this.destroyed = !1, this.chunks = [...hh].sort(((hh, bh) => hh.startMs - bh.startMs)).map((hh => ({
          chunk: hh,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Vb(Vh, "telemetry URLs", kh, Oh), this.urls.reset(Rb(hh))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((hh => "loaded" === hh.status)).length
      }
      update(hh, bh, Bh) {
        if (null === this.load || this.destroyed) return;
        const xh = bh.toPosition(hh),
          Vh = bh.toTime(xh - 1e4),
          kh = bh.toTime(xh + 6e4 * Math.max(1, Bh)),
          Oh = bh.toTime(xh + 12e4 * Math.max(1, Bh)),
          vh = this.chunks.filter((hh => "idle" === hh.status && hh.chunk.endMs >= Vh && hh.chunk.startMs <= Oh)).sort(((bh, Bh) => nb(hh, bh.chunk) - nb(hh, Bh.chunk)));
        this.urls.request(vh.flatMap((hh => {
          var bh;
          let {
            chunk: Bh
          } = hh;
          return null !== (bh = Bh.sequence) && void 0 !== bh ? bh : []
        })));
        for (const Zh of vh) {
          if (this.loading >= 3) return;
          const hh = Zh.chunk.startMs <= kh ? this.getUrl(Zh.chunk) : null;
          null !== hh && this.startLoad(Zh, hh, this.load)
        }
      }
      replaceUrls(hh) {
        this.urls.reset(Rb(hh));
        for (const bh of this.chunks) {
          const Bh = hh.find((hh => hh.startMs === bh.chunk.startMs && hh.endMs === bh.chunk.endMs));
          void 0 !== Bh && (bh.chunk = Bh, "failed" === bh.status && (bh.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(hh) {
        var bh;
        if (void 0 === hh.sequence) return null !== (bh = hh.url) && void 0 !== bh ? bh : null;
        const Bh = this.urls.get(hh.sequence);
        return "string" === typeof Bh ? null : Bh.url
      }
      startLoad(hh, bh, Bh) {
        hh.status = "loading", hh.attempts++, this.loading++, Bh(bh).then((bh => {
          this.destroyed || (hh.status = "loaded", hh.telemetry = bh, this.merge(), this.onLoaded())
        })).catch((bh => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${hh.chunk.startMs}-${hh.chunk.endMs}.`, bh), hh.status = hh.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const hh = function(hh) {
          const bh = [];
          let Bh = !1;
          for (const xh of hh) {
            const hh = bh.at(-1);
            if (null === xh.telemetry) {
              Bh = !1;
              continue
            }
            const Vh = vb(xh.telemetry, xh.chunk);
            void 0 !== hh && Bh && xh.chunk.startMs <= hh.endMs + 1e3 ? (hh.telemetry.push(Vh), hh.endMs = xh.chunk.endMs) : (bh.push({
              telemetry: [Vh],
              endMs: xh.chunk.endMs
            }), Bh = !0)
          }
          return bh.map((hh => ({
            telemetry: Zb(Ob(hh.telemetry), hh.endMs),
            endMs: hh.endMs
          })))
        }(this.chunks);
        this.merged = Ob(hh.map((hh => hh.telemetry))), this.hidden = hh.flatMap((hh => function(hh, bh) {
          const Bh = [];
          let xh = null;
          for (const {
              atMs: Vh,
              event: kh
            }
            of hh.events) "hidden" === kh && null === xh ? xh = Vh : "visible" === kh && null !== xh && (Bh.push({
            startMs: xh,
            endMs: Vh
          }), xh = null);
          return null !== xh && Bh.push({
            startMs: xh,
            endMs: bh
          }), gh(Bh)
        }(hh.telemetry, hh.endMs)))
      }
    }

    function Ob(hh) {
      return {
        inputRecorded: hh.some((hh => hh.keys.length > 0)),
        frames: hh.flatMap((hh => hh.frames)),
        states: hh.flatMap((hh => hh.states)),
        events: hh.flatMap((hh => hh.events)),
        actions: hh.flatMap((hh => hh.actions)),
        keys: hh.flatMap((hh => hh.keys))
      }
    }

    function vb(hh, bh) {
      const {
        actions: Bh
      } = hh;
      return !hh.inputRecorded || Bh.length > 0 && Bh[0].atMs <= bh.startMs + 1 ? hh : {
        ...hh,
        actions: [{
          atMs: bh.startMs,
          bits: 0
        }, ...Bh]
      }
    }

    function Zb(hh, bh) {
      const Bh = hh.actions.at(-1);
      return void 0 === Bh || 0 === Bh.bits ? hh : {
        ...hh,
        actions: [...hh.actions, {
          atMs: bh,
          bits: 0
        }]
      }
    }

    function Rb(hh) {
      return hh.flatMap((hh => {
        let {
          sequence: bh,
          url: Bh
        } = hh;
        return void 0 === bh || void 0 === Bh ? [] : [{
          sequence: bh,
          url: Bh
        }]
      }))
    }

    function nb(hh, bh) {
      return hh < bh.startMs ? bh.startMs - hh : hh > bh.endMs ? 2 * (hh - bh.endMs) : 0
    }
    class ob {
      constructor(hh, bh, Bh, xh) {
        this.data = hh, this.domClock = bh, this.timeline = Bh, this.options = xh, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new kb(hh.telemetryChunks, xh.loadTelemetryChunk, (() => {
          this.rebuild()
        }), xh.onTelemetryFailed, xh.telemetryUrls), this.rebuild()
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
      update(hh, bh) {
        this.telemetry.update(hh, this.timeline, bh)
      }
      replaceTelemetryUrls(hh) {
        this.telemetry.replaceUrls(hh)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(hh) {
        return this.telemetry.hiddenRanges.some(Wb(hh))
      }
      isVideoGapAt(hh) {
        return this.videoGapRanges.some(Wb(hh))
      }
      rebuild() {
        const hh = this.telemetry.telemetry,
          bh = this.telemetry.hiddenRanges;
        var Bh, xh;
        this.videoGapRanges = rh(hh.frames, this.data.videoSegments, bh), null !== this.activity && (Bh = this.activity.hidden, xh = bh, Bh.length === xh.length && Bh.every(((hh, bh) => hh.startMs === xh[bh].startMs && hh.endMs === xh[bh].endMs))) || (this.activity = {
          hidden: bh,
          eW: hb(this.data.domEvents, this.domClock, bh)
        }), this.inactiveRangeList = function(hh, bh, Bh, xh) {
          const Vh = [...bh];
          if (hh.length > 0) {
            let bh = Bh.startMs;
            for (const kh of [...hh, {
                startMs: Bh.endMs,
                endMs: Bh.endMs
              }]) {
              const hh = kh.startMs - 1e3;
              hh - bh >= xh && Vh.push({
                startMs: bh,
                endMs: hh
              }), bh = Math.max(bh, kh.endMs)
            }
          }
          return gh(Vh).filter((hh => hh.endMs - hh.startMs >= xh))
        }(this.activity.eW, bh, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(hh) {
          const {
            timeline: bh
          } = hh;
          return [...bb(hh.domEvents, hh.domClock), ...hh.telemetry.events.filter((hh => {
            let {
              event: bh
            } = hh;
            return "contextLost" === bh
          })).map((hh => {
            let {
              atMs: bh
            } = hh;
            return {
              kind: "graphicsCrash",
              atMs: bh
            }
          })), ...hh.hidden.map((hh => ({
            kind: "hidden",
            atMs: hh.startMs,
            endMs: hh.endMs
          }))), ...hh.extraMarkers].filter((hh => hh.atMs >= bh.startMs && hh.atMs <= bh.endMs && (bh.contains(hh.atMs) || bh.contains(hh.atMs - 1)))).sort(((hh, bh) => hh.atMs - bh.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: hh,
          extraMarkers: this.data.markers,
          hidden: bh,
          timeline: this.timeline
        })
      }
    }

    function Wb(hh) {
      return bh => hh >= bh.startMs && hh < bh.endMs
    }
    class Tb {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (hh, bh, Bh) => {
            let {
              replayer: xh
            } = Bh;
            this.record(hh), bh && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(xh)
            })))
          }
        }
      }
      settle(hh) {
        const bh = hh.iframe.contentDocument;
        if (null === bh || void 0 === bh || !bh.documentElement.classList.contains("rrweb-paused")) return;
        const Bh = hh.getMetaData().startTime + hh.getCurrentTime();
        ! function(hh, bh, Bh, xh) {
          for (const Vh of hh) {
            const hh = Vh.effect,
              kh = Bh.get(bh.getId(hh.target)),
              Oh = void 0 === kh ? 1 / 0 : xh - kh,
              vh = Math.min(Math.max(Oh, Number(Vh.currentTime)), Number(hh.getComputedTiming().endTime));
            Number.isFinite(vh) && (Vh.currentTime = vh)
          }
        }(bh.getAnimations(), hh.getMirror(), this.addedAt, Bh)
      }
      record(hh) {
        if (hh.type === Nh.e.FullSnapshot) this.addedAt.clear();
        else if (hh.type === Nh.e.IncrementalSnapshot && hh.data.source === Nh.g.Mutation) {
          for (const {
              id: bh
            }
            of hh.data.removes) this.addedAt.delete(bh);
          for (const {
              node: bh
            }
            of hh.data.adds) this.addedAt.set(bh.id, hh.timestamp)
        }
      }
    }
    const Hb = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      tb = new Set(["srcset", "imagesrcset"]),
      fb = new Set(["to", "from", "by", "values"]),
      Xb = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Kb = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      mb = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      wb = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      lb = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Cb = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      ib = /^data:image\/(?!svg)/i,
      Yb = "about:invalid";

    function Qb(hh, bh) {
      let {
        hosts: Bh
      } = bh, xh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Vh = hh.trim();
      if (/[\\\u0000-\u001f]/.test(Vh)) return !1;
      if (!Cb.test(Vh)) return !0;
      let kh;
      try {
        kh = new URL(Vh.startsWith("//") ? `https:${Vh}` : Vh)
      } catch {
        return !1
      }
      return "data:" === kh.protocol ? xh ? "text/css" !== Vh.slice(5).split(/[,;]/)[0].trim().toLowerCase() : ib.test(Vh) : "blob:" === kh.protocol || ("http:" === kh.protocol || "https:" === kh.protocol) && Bh.some((hh => kh.hostname === hh || kh.hostname.endsWith(`.${hh}`)))
    }

    function Lb(hh, bh) {
      return hh.replace(Kb, (function(hh) {
        for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
        if (Qb(xh.slice(0, 7).find((hh => "string" === typeof hh)), bh, !0)) return hh;
        const kh = hh.slice(0, 4).toLowerCase();
        return "url(" === kh ? `url("${Yb}")` : "@imp" === kh ? `@import "${Yb}"` : `"${Yb}"`
      }))
    }

    function pb(hh) {
      return lb.test(hh.replace(Kb, '""'))
    }

    function db(hh) {
      let bh = "between";
      for (let Bh = 0; Bh < hh.length; Bh++) {
        const xh = hh[Bh];
        if ("/" === xh && "*" === hh[Bh + 1]) {
          if (Bh = hh.indexOf("*/", Bh + 2), -1 === Bh) return "open";
          Bh++, bh = "between"
        } else if ('"' === xh || "'" === xh) {
          for (Bh++; Bh < hh.length && hh[Bh] !== xh && !/[\n\r\f]/.test(hh[Bh]); Bh++) "\\" === hh[Bh] && Bh++;
          if (Bh >= hh.length) return "open";
          bh = "token"
        } else "\\" === xh ? (Bh++, bh = "token") : ";" === xh || "{" === xh || "}" === xh ? bh = "between" : /\s/.test(xh) || (bh = "token")
      }
      return bh
    }

    function Ib(hh, bh) {
      const Bh = Lb(hh, bh);
      if (pb(Bh) || "open" === db(Bh)) return "";
      if (!Bh.includes("\\")) return Bh;
      const xh = function(hh) {
        return hh.replace(wb, ((hh, bh, Bh) => void 0 !== bh ? String.fromCodePoint(Math.min(parseInt(bh, 16), 1114111)) : null !== Bh && void 0 !== Bh ? Bh : ""))
      }(Bh);
      return Lb(xh, bh) !== xh || pb(xh) ? "" : Bh
    }

    function Jb(hh, bh) {
      const Bh = mb.test(hh) ? Ib(hh, bh) : hh;
      return Bh.split("/* rr_split */").every((hh => "between" === db(hh))) ? Bh : ""
    }

    function Sb(hh, bh, Bh) {
      if ("string" === typeof bh) {
        const xh = hh.toLowerCase();
        if (Xb.has(xh)) return null;
        if (tb.has(xh)) return function(hh, bh) {
          return hh.split(",").every((hh => {
            const Bh = hh.trim().split(/\s+/)[0];
            return void 0 === Bh || "" === Bh || Qb(Bh, bh)
          }))
        }(bh, Bh) ? bh : null;
        if (fb.has(xh)) {
          return bh.split(";").every((hh => Qb(hh, Bh))) ? Sb("", bh, Bh) : null
        }
        return Hb.has(xh) ? Qb(bh, Bh) ? bh : null : "_csstext" === xh ? Jb(bh, Bh) : mb.test(bh) ? Ib(bh, Bh) : bh
      }
      if (Array.isArray(bh)) return bh.map((hh => Sb("", hh, Bh)));
      if (null !== bh && "object" === typeof bh) {
        const xh = "style" === hh.toLowerCase(),
          Vh = {};
        for (const [hh, Oh] of Object.entries(bh)) Vh[hh] = Sb(xh ? "" : hh, Oh, Bh);
        const {
          id: kh
        } = Vh;
        if ("number" === typeof kh && Bh.styleTextIds.has(kh))
          for (const hh of ["textContent", "value"]) {
            const bh = Vh[hh];
            "string" === typeof bh && (Vh[hh] = Jb(bh, Bh))
          }
        return Vh
      }
      return bh
    }

    function ab(hh, bh) {
      const Bh = (hh, xh) => {
        if (null === hh || "object" !== typeof hh) return;
        const Vh = hh;
        if (bh(Vh, xh), Array.isArray(Vh.childNodes))
          for (const bh of Vh.childNodes) Bh(bh, Vh.id)
      };
      for (const xh of hh) {
        const hh = xh.data;
        if (xh.type === Nh.e.FullSnapshot) Bh(null === hh || void 0 === hh ? void 0 : hh.node, null);
        else if (xh.type === Nh.e.IncrementalSnapshot && Array.isArray(null === hh || void 0 === hh ? void 0 : hh.adds))
          for (const bh of hh.adds) Bh(null === bh || void 0 === bh ? void 0 : bh.node, null === bh || void 0 === bh ? void 0 : bh.parentId)
      }
    }

    function Nb(hh) {
      const bh = new Set,
        Bh = [];
      ab(hh, ((hh, xh) => {
        let {
          id: Vh,
          tagName: kh
        } = hh;
        "number" === typeof Vh && ("string" === typeof kh && "style" === kh.toLowerCase() && bh.add(Vh), Bh.push({
          id: Vh,
          parentId: xh
        }))
      }));
      const xh = new Set;
      for (const {
          id: Vh,
          parentId: kh
        }
        of Bh) "number" === typeof kh && bh.has(kh) && xh.add(Vh);
      return xh
    }
    const gb = {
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
      Fb = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      sb = "(min-width: 0px)",
      qb = "(not (min-width: 0px))",
      zb = /@media\b[^{;]*/gi,
      cb = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Db = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      jb = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function eb(hh) {
      const bh = hh.attributes,
        Bh = null === bh || void 0 === bh ? void 0 : bh.rel,
        xh = null === bh || void 0 === bh ? void 0 : bh.href;
      return "link" === hh.tagName && "string" === typeof Bh && Bh.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof xh ? xh : null
    }

    function Gb(hh) {
      const bh = new Map;
      ab(hh, (hh => {
        const Bh = eb(hh);
        null !== Bh && bh.set(hh.id, Bh)
      }));
      const Bh = new Map;
      for (const Vh of hh) {
        const hh = Vh.data;
        if (Vh.type === Nh.e.IncrementalSnapshot && (null === hh || void 0 === hh ? void 0 : hh.source) === Nh.g.Mutation)
          for (const Vh of null !== (xh = hh.attributes) && void 0 !== xh ? xh : []) {
            var xh;
            const hh = Vh.attributes._cssText,
              kh = bh.get(Vh.id);
            "string" !== typeof hh || void 0 === kh || Bh.has(kh) || Bh.set(kh, hh)
          }
      }
      return Bh
    }

    function yb(hh, bh, Bh) {
      var xh;
      if ("string" === typeof hh) {
        if (!bh) return hh;
        const xh = function(hh) {
          return hh.replace(Db, "$1-webkit-mask-clip: $3; $2")
        }(hh);
        return null === Bh.pointer ? xh : function(hh, bh) {
          return hh.replace(zb, (hh => hh.replace(cb, ((hh, Bh, xh) => {
            const Vh = Bh.toLowerCase(),
              kh = gb[bh][Vh];
            if (void 0 === xh) return "none" === kh ? qb : sb;
            const Oh = xh.toLowerCase();
            return Fb[Vh].includes(Oh) ? Oh === kh ? sb : qb : hh
          }))))
        }(xh, Bh.pointer)
      }
      if (Array.isArray(hh)) {
        let bh = !1;
        const xh = hh.map((hh => {
          const xh = yb(hh, !1, Bh);
          return bh ||= xh !== hh, xh
        }));
        return bh ? xh : hh
      }
      if (null === hh || "object" !== typeof hh) return hh;
      const Vh = function(hh, bh) {
          const Bh = hh.attributes,
            xh = eb(hh),
            Vh = null !== xh && void 0 === (null === Bh || void 0 === Bh ? void 0 : Bh._cssText) ? bh.sheets.get(xh) : void 0;
          return void 0 === Vh ? hh : {
            ...hh,
            attributes: {
              ...Bh,
              _cssText: Vh
            }
          }
        }(hh, Bh),
        {
          id: kh
        } = Vh,
        Oh = "number" === typeof kh && Bh.styleTextIds.has(kh);
      let vh = null;
      for (const [Zh, Rh] of Object.entries(Vh)) {
        const hh = yb(Rh, jb.has(Zh) || Oh && ("textContent" === Zh || "value" === Zh), Bh);
        hh !== Rh && (vh ??= {
          ...Vh
        }, vh[Zh] = hh)
      }
      return null !== (xh = vh) && void 0 !== xh ? xh : Vh
    }
    const Pb = "brv-styles",
      rb = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ub = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${rb.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Ab {
      static create(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        if (!bh.some((hh => hh.type === Nh.e.FullSnapshot))) return null;
        const Zh = function(hh, bh) {
          const Bh = {
            sheets: Gb(hh),
            styleTextIds: Nb(hh),
            pointer: bh
          };
          return hh.map((hh => {
            if (hh.type !== Nh.e.FullSnapshot && hh.type !== Nh.e.IncrementalSnapshot) return hh;
            const bh = yb(hh.data, !1, Bh);
            return bh === hh.data ? hh : {
              ...hh,
              data: bh
            }
          }))
        }(function(hh, bh) {
          const Bh = {
            hosts: bh,
            styleTextIds: Nb(hh)
          };
          return hh.map((hh => hh.type === Nh.e.Meta ? hh : {
            ...hh,
            data: Sb("data", hh.data, Bh)
          }))
        }(bh, kh), Bh);
        return new Ab(hh, Zh, xh, Vh, Oh, vh)
      }
      constructor(hh, bh, Bh, xh, Vh, kh) {
        var Oh, vh, Zh, Rh;
        this.domClock = Bh, this.canvasSelectors = xh, this.videoLayer = Vh, this.replayer = void 0, this.pausedAnimations = new Tb, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Oh = null === (vh = bh[0]) || void 0 === vh ? void 0 : vh.timestamp) && void 0 !== Oh ? Oh : 0, this.lastDomMs = null !== (Zh = null === (Rh = bh.at(-1)) || void 0 === Rh ? void 0 : Rh.timestamp) && void 0 !== Zh ? Zh : 0, this.replayer = new Nh.j(bh, {
          root: hh,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: rb
        }), this.replayer.on("resize", (hh => {
          const {
            width: bh,
            height: Bh
          } = hh;
          kh({
            width: bh,
            height: Bh
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(hh, bh) {
        const Bh = this.domOffsetAt(hh);
        bh ? this.replayer.play(Bh) : this.replayer.pause(Bh), this.lastDomCheckMs = performance.now()
      }
      update(hh, bh, Bh) {
        Bh - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Bh, this.placeVideoOverCanvas()), bh && Bh - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Bh, this.checkDrift(hh))
      }
      setSpeed(hh) {
        this.replayer.setConfig({
          speed: hh
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(hh) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(hh)) - this.firstDomMs)
      }
      checkDrift(hh) {
        const bh = this.domOffsetAt(hh);
        bh >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - bh) > 400 && this.replayer.play(bh)
      }
      placeVideoOverCanvas() {
        const hh = this.replayer.iframe.contentDocument,
          bh = null === hh ? null : function(hh, bh) {
            for (const Bh of bh) {
              const bh = hh.querySelector(Bh);
              if (null !== bh) return bh
            }
            return null
          }(hh, this.canvasSelectors),
          Bh = this.videoLayer.element;
        null !== bh ? (Bh.previousSibling !== bh && bh.after(Bh), Bh.style.display = "", Bh.style.left = `${bh.offsetLeft}px`, Bh.style.top = `${bh.offsetTop}px`, Bh.style.width = `${bh.offsetWidth}px`, Bh.style.height = `${bh.offsetHeight}px`) : Bh.style.display = "none"
      }
    }
    const Mb = {
      width: 1280,
      height: 720
    };
    class Eb {
      constructor(hh, bh) {
        this.root = hh, this.onViewportChanged = bh, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", hh.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(hh)
      }
      setViewport(hh) {
        var bh;
        null === hh || hh.width <= 0 || hh.height <= 0 || hh.width === (null === (bh = this.viewport) || void 0 === bh ? void 0 : bh.width) && hh.height === this.viewport.height || (this.viewport = hh, this.element.style.width = `${hh.width}px`, this.element.style.height = `${hh.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var hh;
        const bh = null !== (hh = this.viewport) && void 0 !== hh ? hh : Mb,
          Bh = this.root.getBoundingClientRect(),
          xh = Math.min(Bh.width / bh.width, Bh.height / bh.height),
          Vh = (Bh.width - bh.width * xh) / 2,
          kh = (Bh.height - bh.height * xh) / 2;
        this.element.style.transform = `translate(${Vh}px, ${kh}px) scale(${xh})`
      }
    }
    class ub {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bb;
        this.urls = void 0, this.urls = new Vb(hh, "video URLs", bh, Bh)
      }
      reset(hh) {
        this.urls.reset(hh.flatMap((hh => {
          var bh;
          return null !== (bh = function(hh) {
            return "url" in hh ? null === hh.url ? null : {
              sequence: hh.sequence,
              url: hh.url
            } : void 0 === hh.partUrls ? null : {
              sequence: hh.sequence,
              partUrls: hh.partUrls
            }
          }(hh)) && void 0 !== bh ? bh : []
        })))
      }
      get(hh) {
        return this.urls.get(hh)
      }
      update(hh, bh, Bh) {
        this.urls.request(function(hh, bh, Bh, xh) {
          return hh.filter((hh => hh.endMs > bh && hh.startMs < bh + Bh && xh(hh.sequence))).map((hh => hh.sequence))
        }(hh, bh, 12e4 * Math.max(1, Bh), (hh => this.urls.needs(hh))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function hB(hh, bh, Bh) {
      const xh = [];
      let Vh = hh.length,
        kh = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, hh.length)
      }, (() => (async () => {
        for (; kh < Vh;) {
          const vh = kh++;
          try {
            xh[vh] = await bh(hh[vh], Bh)
          } catch (Oh) {
            if (Bh.aborted) throw Oh;
            console.warn(`Replay video part ${vh} failed to load; playing the parts before it.`, Oh), Vh = Math.min(Vh, vh)
          }
        }
      })()))), xh.slice(0, Vh)
    }

    function bB(hh) {
      const bh = [];
      let Bh = 0;
      for (const nh of hh) bh.push(Bh), Bh += nh.byteLength;
      let xh = 0;
      const Vh = Bh => {
          for (; bh[xh] > Bh;) xh--;
          for (; xh + 1 < bh.length && bh[xh + 1] <= Bh;) xh++;
          return hh[xh][Bh - bh[xh]]
        },
        kh = hh => Vh(hh) * 2 ** 24 + 65536 * Vh(hh + 1) + 256 * Vh(hh + 2) + Vh(hh + 3);
      let Oh = 0,
        vh = !1,
        Zh = !1,
        Rh = 0;
      for (; Oh + 8 <= Bh;) {
        const hh = String.fromCharCode(Vh(Oh + 4), Vh(Oh + 5), Vh(Oh + 6), Vh(Oh + 7));
        let bh = kh(Oh);
        if (1 === bh) {
          if (Oh + 16 > Bh) break;
          bh = kh(Oh + 8) * 2 ** 32 + kh(Oh + 12)
        } else 0 === bh && (bh = Bh - Oh);
        if (bh < 8 || Oh + bh > Bh) break;
        Oh += bh, "moov" === hh ? vh = !0 : "moof" === hh ? Zh = !0 : "mdat" === hh && Zh ? (Zh = !1, Rh = Oh) : !Zh && Rh > 0 && (Rh = Oh)
      }
      return vh && Rh > 0 ? Rh : null
    }
    async function BB(hh, bh) {
      const Bh = await fetch(hh, {
        signal: bh
      });
      if (!Bh.ok) throw new Error(`HTTP ${Bh.status}`);
      return Bh.arrayBuffer()
    }
    class xB {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BB,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = hh, this.capacity = bh, this.blobs = new Map
      }
      get(hh, bh) {
        const Bh = VB(hh, bh),
          xh = this.blobs.get(Bh);
        return void 0 === xh ? null : (this.remember(Bh, xh), xh)
      }
      async load(hh, bh, Bh) {
        const xh = await hB(bh, this.fetchPart, Bh),
          Vh = function(hh) {
            const bh = hh.map((hh => new Uint8Array(hh))),
              Bh = bB(bh);
            return null === Bh ? null : new Blob(function(hh, bh) {
              const Bh = [];
              let xh = bh;
              for (const Vh of hh) {
                if (xh <= 0) break;
                Bh.push(Vh.byteLength <= xh ? Vh : Vh.subarray(0, xh)), xh -= Vh.byteLength
              }
              return Bh
            }(bh, Bh), {
              type: "video/mp4"
            })
          }(xh);
        return null !== Vh && xh.length === bh.length && this.remember(VB(hh, bh.length), Vh), Vh
      }
      remember(hh, bh) {
        this.blobs.delete(hh), this.blobs.set(hh, bh), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function VB(hh, bh) {
      return `${hh}/${bh}`
    }

    function kB(hh) {
      const bh = function(hh) {
        return hh.map(((bh, Bh) => {
          const xh = hh[Bh + 1];
          return void 0 === xh ? bh.endMs : Math.min(bh.endMs, xh.startMs)
        }))
      }(hh);
      return hh.map(((hh, Bh) => ({
        ...hh,
        endMs: bh[Bh]
      }))).filter((hh => hh.endMs > hh.startMs))
    }

    function OB(hh, bh) {
      let Bh = 0,
        xh = hh.length - 1;
      for (; Bh <= xh;) {
        const Vh = Bh + xh >> 1,
          kh = hh[Vh];
        if (bh < kh.startMs) xh = Vh - 1;
        else {
          if (!(bh >= kh.endMs)) return kh;
          Bh = Vh + 1
        }
      }
      return null
    }

    function vB(hh, bh) {
      return (bh - hh.startMs) / 1e3
    }

    function ZB(hh) {
      return Math.max(.4, .1 * hh)
    }

    function RB(hh) {
      return Math.max(.0625, Math.min(16, hh))
    }
    class nB {
      constructor(hh, bh, Bh, xh, Vh, kh, Oh) {
        this.still = bh, this.clock = Bh, this.frameDurationS = xh, this.wallNowMs = Vh, this.onLoadFailed = Oh, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new xB, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = kB(hh), this.segmentUrls = new ub(kh), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(hh) {
        var bh, Bh;
        const xh = null !== (bh = null !== (Bh = OB(this.segments, hh)) && void 0 !== Bh ? Bh : this.segments.find((bh => bh.startMs > hh))) && void 0 !== bh ? bh : this.segments.at(-1);
        return void 0 === xh ? null : {
          width: xh.width,
          height: xh.height
        }
      }
      failedAt(hh) {
        const bh = OB(this.segments, hh);
        return null !== bh && this.failed.has(bh.sequence)
      }
      replaceSegments(hh, bh) {
        for (const Bh of this.slots.values()) this.release(Bh);
        this.slots.clear(), this.failed.clear(), this.segments = kB(hh), this.segmentUrls.reset(this.segments), this.still = bh
      }
      update(hh) {
        var bh, Bh;
        this.segmentUrls.update(this.segments, hh, this.clock.speed);
        const xh = OB(this.segments, hh),
          Vh = function(hh, bh) {
            const Bh = hh.find((hh => hh.startMs > bh));
            return void 0 === Bh ? null : Bh.startMs - bh <= ("parts" in Bh ? 15e3 : 8e3) ? Bh : null
          }(this.segments, hh);
        this.evictExcept([xh, Vh, null !== (bh = null === (Bh = this.shown) || void 0 === Bh ? void 0 : Bh.segment) && void 0 !== bh ? bh : null]), null !== Vh && this.getSlot(Vh), this.showStill(null === xh ? function(hh, bh, Bh) {
          if (null === bh) return null;
          const xh = hh.at(-1);
          return void 0 === xh ? Bh >= bh.atMs - 1e4 ? bh : null : Bh >= xh.endMs && Math.abs(bh.atMs - xh.endMs) <= 1e4 ? bh : null
        }(this.segments, this.still, hh) : null);
        const kh = null === xh ? null : this.getSlot(xh);
        if (null !== kh) {
          this.sync(kh, vB(kh.segment, hh)), kh.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !kh.video.seeking && this.show(kh);
          for (const hh of this.slots.values()) hh === kh || hh.video.paused || hh.video.pause()
        } else {
          null === xh && this.show(null);
          for (const hh of this.slots.values()) hh.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: hh,
          sumAbsDriftMs: bh,
          maxAbsDriftMs: Bh,
          withinOneFrame: xh,
          seeks: Vh
        } = this.stats;
        return {
          frames: hh,
          meanAbsDriftMs: 0 === hh ? 0 : bh / hh,
          maxAbsDriftMs: Bh,
          withinOneFrame: 0 === hh ? 1 : xh / hh,
          seeks: Vh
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
        for (const hh of this.slots.values()) this.release(hh);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(hh, bh) {
        const {
          video: Bh
        } = hh;
        if (Bh.seeking) return;
        const {
          playing: xh,
          speed: Vh
        } = this.clock, kh = xh && Vh < 16, Oh = function(hh) {
          let {
            targetS: bh,
            currentS: Bh,
            playing: xh,
            speed: Vh,
            frameDurationS: kh
          } = hh;
          const Oh = Bh - bh;
          if (!xh) return Math.abs(Oh) > kh / 2 ? {
            kind: "seek",
            mediaTimeS: bh
          } : {
            kind: "none"
          };
          if (Math.abs(Oh) > ZB(Vh)) return {
            kind: "seek",
            mediaTimeS: bh
          };
          if (Math.abs(Oh) < kh / 4) return {
            kind: "rate",
            playbackRate: RB(Vh)
          };
          const vh = Vh - Oh / .5;
          return {
            kind: "rate",
            playbackRate: RB(Math.max(.5 * Vh, Math.min(1.5 * Vh, vh)))
          }
        }({
          targetS: bh,
          currentS: Bh.currentTime,
          playing: kh,
          speed: Vh,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Oh.kind) {
          const bh = this.seekLatencyS * Vh,
            vh = xh ? kh ? Math.min(bh, ZB(Vh) / 2) : bh : 0;
          hh.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, kh && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Bh.currentTime = Math.max(0, Oh.mediaTimeS + vh)
        } else "rate" === Oh.kind && Math.abs(Bh.playbackRate - Oh.playbackRate) > .001 && (Bh.playbackRate = Oh.playbackRate);
        kh && Bh.paused && Bh.currentTime < Bh.duration ? (Bh.playbackRate = RB(Vh), Bh.play().catch((hh => {
          console.warn("Replay video refused to play.", hh)
        }))) : kh || Bh.paused || Bh.pause()
      }
      getSlot(hh) {
        const bh = this.slots.get(hh.sequence);
        if (void 0 !== bh) return bh;
        const Bh = "parts" in hh ? this.blobs.get(hh.sequence, hh.parts) : null,
          xh = null === Bh ? this.segmentUrls.get(hh.sequence) : null;
        if ("pending" === xh) return null;
        if ("failed" === xh) return this.failed.has(hh.sequence) || (console.error(`Replay video segment ${hh.sequence} has no URLs to load.`), this.markFailed(hh)), null;
        const Vh = document.createElement("video");
        Vh.className = "brv-video", Vh.muted = !0, Vh.playsInline = !0, Vh.preload = "auto", Vh.disablePictureInPicture = !0;
        const kh = {
          segment: hh,
          video: Vh,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Bh ? this.playBlob(kh, Bh) : null !== xh && ("url" in xh ? Vh.src = xh.url : this.loadParts(kh, xh.partUrls)), Vh.addEventListener("seeked", (() => {
          if (null !== kh.seekStartedWallMs) {
            const hh = (this.wallNowMs() - kh.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, hh), kh.seekStartedWallMs = null
          }
        })), Vh.addEventListener("loadeddata", (() => {
          this.slots.get(hh.sequence) === kh && this.failed.delete(hh.sequence)
        })), Vh.addEventListener("error", (() => {
          this.slots.get(hh.sequence) === kh && (console.error(`Replay video segment ${hh.sequence} failed to load.`, Vh.error), this.markFailed(hh))
        })), this.watchFrames(kh), this.element.appendChild(Vh), this.slots.set(hh.sequence, kh), kh
      }
      loadParts(hh, bh) {
        this.blobs.load(hh.segment.sequence, bh, hh.abort.signal).then((bh => {
          if (this.slots.get(hh.segment.sequence) === hh) return null === bh ? (console.error(`Replay video segment ${hh.segment.sequence} has no playable parts.`), void this.markFailed(hh.segment)) : void this.playBlob(hh, bh)
        }), (bh => {
          this.slots.get(hh.segment.sequence) === hh && (console.error(`Replay video segment ${hh.segment.sequence} failed to load.`, bh), this.markFailed(hh.segment))
        }))
      }
      playBlob(hh, bh) {
        hh.objectUrl = URL.createObjectURL(bh), hh.video.src = hh.objectUrl
      }
      markFailed(hh) {
        this.failed.add(hh.sequence), this.onLoadFailed()
      }
      showStill(hh) {
        const bh = null !== hh && hh.url !== this.failedStillUrl ? hh : null;
        null !== bh && this.stillImage.getAttribute("src") !== bh.url && (this.stillImage.src = bh.url);
        const Bh = null !== bh && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Bh !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Bh), this.stillShown = Bh)
      }
      show(hh) {
        var bh;
        this.shown !== hh && (null === (bh = this.shown) || void 0 === bh || bh.video.classList.remove("brv-video-shown"), null === hh || void 0 === hh || hh.video.classList.add("brv-video-shown"), this.shown = hh)
      }
      evictExcept(hh) {
        for (const [bh, Bh] of this.slots) hh.includes(Bh.segment) || (this.release(Bh), this.slots.delete(bh))
      }
      release(hh) {
        this.shown === hh && (this.shown = null), hh.abort.abort(), hh.video.pause(), hh.video.removeAttribute("src"), hh.video.load(), hh.video.remove(), null !== hh.objectUrl && URL.revokeObjectURL(hh.objectUrl)
      }
      watchFrames(hh) {
        const {
          video: bh
        } = hh;
        if ("function" !== typeof bh.requestVideoFrameCallback) return;
        const Bh = (xh, Vh) => {
          if (!this.slots.has(hh.segment.sequence)) return;
          const kh = bh.ownerDocument.defaultView,
            Oh = null === kh ? 0 : kh.performance.timeOrigin - performance.timeOrigin,
            vh = vB(hh.segment, this.clock.timeAtWall(Vh.expectedDisplayTime + Oh)),
            Zh = this.lastPresented,
            Rh = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Zh && Zh.slot === hh && Rh && this.clock.playing && Vh.mediaTime > Zh.mediaTimeS) {
            const hh = Math.abs(function(hh, bh, Bh) {
              return Bh < hh ? 1e3 * (Bh - hh) : 1e3 * Math.max(0, Bh - bh)
            }(Zh.mediaTimeS, Vh.mediaTime, Zh.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += hh, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, hh), hh <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: hh,
            mediaTimeS: Vh.mediaTime,
            clockMediaTimeS: vh
          }, bh.requestVideoFrameCallback(Bh)
        };
        bh.requestVideoFrameCallback(Bh)
      }
    }
    const oB = 1 / 30,
      WB = ["#noa-canvas", "#noa-container"];
    class TB {
      constructor(hh, bh) {
        var Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
        let nh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.pW = () => {
          this.frame = requestAnimationFrame(this.pW);
          const hh = performance.now();
          this.applySkips();
          const bh = this.clock.timeMs();
          this.annotations.update(bh, this.clock.speed), this.videoLayer.update(bh), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(bh)) : this.domLayer.update(bh, this.clock.playing, hh);
          const Bh = this.getState();
          (null === this.lastState || function(hh, bh) {
            return Object.keys(hh).some((Bh => "positionMs" === Bh ? Math.floor(hh.positionMs / 1e3) !== Math.floor(bh.positionMs / 1e3) : hh[Bh] !== bh[Bh]))
          }(Bh, this.lastState)) && this.emitState(Bh)
        };
        const oh = () => performance.now();
        this.lowFps = null !== (Bh = nh.lowFps) && void 0 !== Bh ? Bh : 25;
        const Wh = new Dh(bh.domEvents);
        this.timeline = new Fh(bh.windows.length > 0 ? bh.windows : [qh(bh, Wh)]), this.chapters = [...bh.chapters].sort(((hh, bh) => hh.startMs - bh.startMs)), this.annotations = new ob(bh, Wh, this.timeline, {
          inactivityThresholdMs: null !== (xh = nh.inactivityThresholdMs) && void 0 !== xh ? xh : 1e4,
          loadTelemetryChunk: null !== (Vh = nh.loadTelemetryChunk) && void 0 !== Vh ? Vh : null,
          telemetryUrls: null !== (kh = nh.telemetryUrls) && void 0 !== kh ? kh : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new xb(null !== (Oh = nh.refreshUrls) && void 0 !== Oh ? Oh : null, (hh => {
          this.videoLayer.replaceSegments(sh(hh.videoSegments), hh.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(hh.telemetryChunks)
        })), this.clock = new zh(this.timeline.startMs, oh), this.stage = new Eb(hh, (() => {
          var hh;
          null === (hh = this.domLayer) || void 0 === hh || hh.invalidateCanvasRect()
        })), this.videoLayer = new nB(sh(bh.videoSegments), bh.still, this.clock, oB, oh, null !== (vh = nh.segmentUrls) && void 0 !== vh ? vh : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Ab.create(this.stage.element, bh.domEvents, bh.recordedPointer, Wh, null !== (Zh = nh.canvasSelectors) && void 0 !== Zh ? Zh : WB, null !== (Rh = nh.resourceHosts) && void 0 !== Rh ? Rh : [], this.videoLayer, (hh => {
          this.stage.setViewport(hh)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.pW()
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
      subscribe(hh) {
        return this.listeners.add(hh), hh(this.getState()), () => {
          this.listeners.delete(hh)
        }
      }
      getState() {
        const hh = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(hh),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(hh),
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
      seekToPosition(hh) {
        this.seekToTime(this.timeline.toTime(hh))
      }
      seekBy(hh) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + hh)
      }
      stepFrame(hh) {
        this.clock.pause(), this.seekBy(hh * oB * 1e3)
      }
      setSpeed(hh) {
        var bh;
        this.clock.setSpeed(hh), null === (bh = this.domLayer) || void 0 === bh || bh.setSpeed(hh), this.emit()
      }
      setSkipInactive(hh) {
        this.skipInactive = hh, this.emit()
      }
      goToChapter(hh) {
        const bh = this.clock.timeMs(),
          Bh = 1 === hh ? this.chapters.find((hh => hh.startMs > bh + 500)) : this.chapters.findLast((hh => hh.startMs < bh - 2e3));
        void 0 !== Bh && this.seekToTime(Bh.startMs)
      }
      destroy() {
        var hh;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (hh = this.domLayer) || void 0 === hh || hh.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(hh) {
        return this.annotations.isHiddenAt(hh) ? "tabHidden" : this.videoLayer.failedAt(hh) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(hh) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var hh;
        if (!this.clock.playing) return;
        const bh = this.clock.timeMs(),
          Bh = this.timeline.nextPlayableTime(bh);
        if (null === Bh) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const xh = this.skipInactive ? this.annotations.inactiveRanges.find((hh => Bh >= hh.startMs && Bh < hh.endMs - 500)) : void 0,
          Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.endMs) && void 0 !== hh ? hh : Bh;
        Vh !== bh && this.seekToTime(Vh)
      }
      seekToTime(hh) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, hh))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var hh;
        null === (hh = this.domLayer) || void 0 === hh || hh.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(hh) {
        this.lastState = hh;
        for (const bh of this.listeners) bh(hh)
      }
    }
    const HB = 2500,
      tB = 5;

    function fB(hh) {
      let {
        label: bh,
        held: Bh,
        wide: xh = !1
      } = hh;
      return (0, fh.jsx)("span", {
        className: `brv-key${Bh?" brv-key-held":""}${xh?" brv-key-wide":""}`,
        children: bh
      })
    }
    const XB = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function KB(hh) {
      const [bh, Bh] = (0, xh.useState)({
        bits: 0,
        presses: []
      });
      return (0, xh.useEffect)((() => {
        let bh = 0,
          xh = "";
        const Vh = () => {
          bh = requestAnimationFrame(Vh);
          const kh = hh.timeline.toTime(hh.getPositionMs()),
            {
              actions: Oh,
              keys: vh
            } = hh.input,
            Wh = function(hh, bh) {
              const Bh = Rh(hh, bh);
              return Bh < 0 ? 0 : hh[Bh].bits
            }(Oh, kh),
            Th = function(hh, bh, Bh, xh) {
              const Vh = Math.floor(bh / Bh) * Bh,
                kh = new Map;
              for (let Oh = Rh(hh, Vh + Bh); Oh >= 0 && hh[Oh].atMs >= Vh; Oh--) {
                const bh = hh[Oh];
                if (!bh.down || !bh.inPlay || bh.atMs === Vh + Bh) continue;
                const xh = {
                    code: bh.code,
                    unbound: Zh(bh)
                  },
                  vh = nh(xh),
                  Rh = kh.get(vh);
                void 0 === Rh ? kh.set(vh, {
                  key: xh,
                  presses: 1
                }) : Rh.presses++
              }
              return [...kh].sort(((hh, bh) => oh([hh[0], hh[1].presses], [bh[0], bh[1].presses]))).slice(0, xh).map((hh => {
                let [, {
                  key: bh
                }] = hh;
                return bh
              }))
            }(vh, kh, HB, tB),
            Hh = `${Wh};${Th.map((hh=>nh(hh))).join(",")}`;
          Hh !== xh && (xh = Hh, Bh({
            bits: Wh,
            presses: Th
          }))
        };
        return Vh(), () => {
          cancelAnimationFrame(bh)
        }
      }), [hh]), bh
    }

    function mB(hh) {
      let {
        controller: bh,
        labels: Bh
      } = hh;
      const {
        bits: xh,
        presses: Vh
      } = KB(bh), kh = hh => function(hh, bh) {
        return 0 !== (hh & 1 << Oh.indexOf(bh))
      }(xh, hh);
      return (0, fh.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, fh.jsx)("div", {
          className: "brv-input-slot",
          children: Vh.map((hh => {
            const bh = Th(hh.code);
            return (0, fh.jsx)("span", {
              className: hh.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: hh.unbound ? Bh.unboundKey(bh) : bh
            }, nh(hh))
          }))
        }), (0, fh.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, fh.jsxs)("div", {
            className: "brv-keys",
            children: [(0, fh.jsx)("div", {
              className: "brv-keys-row",
              children: (0, fh.jsx)(fB, {
                label: "W",
                held: kh("forward")
              })
            }), (0, fh.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, fh.jsx)(fB, {
                label: "A",
                held: kh("left")
              }), (0, fh.jsx)(fB, {
                label: "S",
                held: kh("backward")
              }), (0, fh.jsx)(fB, {
                label: "D",
                held: kh("right")
              })]
            }), (0, fh.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, fh.jsx)(fB, {
                label: "Shift",
                held: kh("sprint")
              }), (0, fh.jsx)(fB, {
                label: "Ctrl",
                held: kh("crouch")
              }), (0, fh.jsx)(fB, {
                label: "Space",
                held: kh("jump"),
                wide: !0
              })]
            })]
          }), (0, fh.jsx)("div", {
            className: "brv-mouse",
            children: XB.map((hh => {
              let {
                action: bh,
                className: Bh
              } = hh;
              return (0, fh.jsx)("span", {
                className: `${Bh}${kh(bh)?" brv-key-held":""}`
              }, bh)
            }))
          })]
        })]
      })
    }
    const wB = {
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
      fps: hh => `${hh} FPS`,
      keys: "Keys",
      unboundKey: hh => `${hh} does nothing here`,
      unboundKeys: hh => `${hh} did nothing`
    };

    function lB(hh) {
      let {
        path: bh
      } = hh;
      return (0, fh.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, fh.jsx)("path", {
          d: bh
        })
      })
    }
    const CB = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function iB(hh) {
      let {
        label: bh,
        onClick: Bh,
        children: xh
      } = hh;
      return (0, fh.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: bh,
        "aria-label": bh,
        onClick: Bh,
        children: xh
      })
    }

    function YB(hh) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === hh ? document.exitFullscreen() : hh.requestFullscreen()).catch((hh => {
        console.warn("Couldn't toggle fullscreen.", hh)
      }))
    }

    function QB(hh) {
      let {
        data: bh,
        className: Bh,
        autoPlay: Vh = !1,
        options: kh,
        labels: Oh = wB,
        onController: vh
      } = hh;
      const Zh = (0, xh.useRef)(null),
        Rh = (0, xh.useRef)(null),
        nh = (0, xh.useRef)(kh);
      nh.current = kh;
      const oh = (0, xh.useRef)(Vh);
      oh.current = Vh;
      const Wh = (0, xh.useRef)(vh);
      Wh.current = vh;
      const [Th, Hh] = (0, xh.useState)(null), [th, Xh] = (0, xh.useState)(null), [mh, wh] = (0, xh.useState)(!0), lh = () => {
        wh((hh => !hh))
      };
      (0, xh.useEffect)((() => {
        var hh;
        ! function(hh) {
          if (null !== hh.getElementById(Pb)) return;
          const bh = hh.createElement("style");
          bh.id = Pb, bh.textContent = Ub, hh.head.appendChild(bh)
        }(document);
        const Bh = new TB(Zh.current, bh, nh.current),
          xh = Bh.subscribe(Xh);
        return Hh(Bh), null === (hh = Wh.current) || void 0 === hh || hh.call(Wh, Bh), oh.current && Bh.play(), Rh.current.focus({
          preventScroll: !0
        }), () => {
          var hh;
          xh(), Bh.destroy(), null === (hh = Wh.current) || void 0 === hh || hh.call(Wh, null)
        }
      }), [bh]);
      const ih = null !== Th && Th.input.inputRecorded,
        Yh = null === Th || null === th ? void 0 : Th.chapters.findLast((hh => Th.timeline.toPosition(hh.startMs) <= th.positionMs));
      return (0, fh.jsxs)("div", {
        ref: Rh,
        className: void 0 === Bh ? "brv-player" : `brv-player ${Bh}`,
        tabIndex: 0,
        onKeyDown: hh => {
          if (hh.target instanceof HTMLSelectElement) return;
          if (" " === hh.key && hh.target !== hh.currentTarget && hh.target instanceof HTMLButtonElement) return;
          const bh = function(hh) {
            let {
              key: bh,
              shiftKey: Bh,
              ctrlKey: xh,
              metaKey: Vh,
              altKey: kh
            } = hh;
            if (xh || Vh || kh) return null;
            const Oh = Number(bh) - 1;
            if (/^[1-9]$/.test(bh) && Oh < ah.length) return {
              type: "setSpeed",
              speed: ah[Oh]
            };
            switch (bh.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Bh ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Bh ? 1e3 : 5e3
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
                  type: "chapter", direction: Bh ? -1 : 1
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
          }(hh);
          null !== bh && null !== Th && null !== th && (hh.preventDefault(), function(hh, bh, Bh, xh) {
            switch (bh.type) {
              case "togglePlay":
                hh.togglePlay();
                break;
              case "seekBy":
                hh.seekBy(bh.deltaMs);
                break;
              case "stepFrame":
                hh.stepFrame(bh.direction);
                break;
              case "setSpeed":
                hh.setSpeed(bh.speed);
                break;
              case "chapter":
                hh.goToChapter(bh.direction);
                break;
              case "toggleSkipInactive":
                hh.setSkipInactive(!Bh.skipInactive);
                break;
              case "toggleFullscreen":
                YB(xh.root);
                break;
              case "toggleKeys":
                xh.toggleKeys()
            }
          }(Th, bh, th, {
            root: hh.currentTarget,
            toggleKeys: lh
          }))
        },
        children: [(0, fh.jsxs)("div", {
          ref: Zh,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === Th || void 0 === Th || Th.togglePlay()
          },
          children: [null !== th && null !== th.notice && (0, fh.jsx)("div", {
            className: "brv-overlay",
            children: Oh[th.notice]
          }), null !== Th && mh && ih && (0, fh.jsx)(mB, {
            controller: Th,
            labels: Oh
          })]
        }), null !== Th && null !== th && (0, fh.jsxs)(fh.Fragment, {
          children: [(0, fh.jsx)(Ch, {
            controller: Th,
            frames: Th.frames,
            input: Th.input,
            markers: Th.markers,
            inactiveRanges: Th.inactiveRanges,
            videoGaps: Th.videoGaps,
            labels: Oh
          }), Th.chapters.length > 1 && (0, fh.jsx)("div", {
            className: "brv-chapters",
            children: Th.chapters.map((hh => (0, fh.jsxs)("button", {
              type: "button",
              className: hh === Yh ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Th.seekToPosition(Th.timeline.toPosition(hh.startMs))
              },
              children: [hh.label, " \xb7 ", Kh(hh.endMs - hh.startMs)]
            }, hh.startMs)))
          }), (0, fh.jsxs)("div", {
            className: "brv-controls",
            children: [(0, fh.jsx)(iB, {
              label: th.playing ? Oh.pause : Oh.play,
              onClick: () => {
                Th.togglePlay()
              },
              children: (0, fh.jsx)(lB, {
                path: th.playing ? CB.pause : CB.play
              })
            }), (0, fh.jsxs)("span", {
              className: "brv-time",
              children: [Kh(th.positionMs), " / ", Kh(th.durationMs)]
            }), (0, fh.jsx)("select", {
              className: "brv-speed",
              value: th.speed,
              title: `${Oh.speed} (1-${ah.length})`,
              "aria-label": Oh.speed,
              onChange: hh => {
                Th.setSpeed(Number(hh.target.value))
              },
              children: ah.map((hh => (0, fh.jsxs)("option", {
                value: hh,
                children: [hh, "x"]
              }, hh)))
            }), (0, fh.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": th.skipInactive,
              title: `${Oh.skipInactive} (S)`,
              onClick: () => {
                Th.setSkipInactive(!th.skipInactive)
              },
              children: [(0, fh.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Oh.skipInactive]
            }), ih && (0, fh.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": mh,
              title: `${Oh.keys} (I)`,
              onClick: lh,
              children: [(0, fh.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Oh.keys]
            }), document.fullscreenEnabled && (0, fh.jsx)(iB, {
              label: Oh.fullscreen,
              onClick: () => {
                YB(Rh.current)
              },
              children: (0, fh.jsx)(lB, {
                path: CB.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var LB = Bh(8645);
    const pB = ["bloxd.io", window.location.hostname];

    function dB(hh) {
      let {
        gameAnalyticsId: bh,
        recordingId: Bh,
        userContext: Vh,
        autoPlay: kh
      } = hh;
      const {
        t: Oh
      } = (0, Yh.D)(), [vh, Zh] = (0, xh.useState)({
        status: "loading"
      }), [Rh, nh] = (0, xh.useState)(0), oh = (0, xh.useMemo)((() => function(hh) {
        return {
          play: hh("studio:replayPlay"),
          pause: hh("studio:replayPause"),
          speed: hh("studio:replaySpeed"),
          skipInactive: hh("studio:replaySkipIdle"),
          fullscreen: hh("studio:replayFullscreen"),
          tabHidden: hh("studio:replayTabHidden"),
          videoFailed: hh("studio:replayVideoFailed"),
          nothingToShow: hh("studio:replayNothingToShow"),
          videoGap: hh("studio:replayVideoGap"),
          error: hh("general:error"),
          graphicsCrash: hh("studio:replayMarkerGraphicsCrash"),
          death: hh("studio:replayMarkerDeath"),
          fps: bh => hh("studio:replayFps", {
            fps: bh
          }),
          keys: hh("studio:replayKeys"),
          unboundKey: bh => hh("studio:replayUnboundKey", {
            key: bh
          }),
          unboundKeys: bh => hh("studio:replayUnboundKeys", {
            keys: bh
          })
        }
      }(Oh)), [Oh]), Wh = (0, xh.useMemo)((() => ({
        resourceHosts: pB,
        loadTelemetryChunk: Ih.A,
        refreshUrls: async () => (0, Ih.w)(await LB.e.getReplay(Vh, bh, Bh)),
        segmentUrls: {
          load: async hh => (await LB.e.getReplaySegmentUrls(Vh, bh, Bh, hh, [])).videoSegments,
          maxSequences: Sh.b
        },
        telemetryUrls: {
          load: async hh => (await LB.e.getReplaySegmentUrls(Vh, bh, Bh, [], hh)).telemetrySegments,
          maxSequences: Sh.f
        }
      })), [bh, Bh]);
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return Zh({
          status: "loading"
        }), (0, Ih.B)({
          getReplay: () => LB.e.getReplay(Vh, bh, Bh),
          loadDomEvents: Ih.z,
          onPreparing: () => {
            Zh({
              status: "preparing"
            })
          },
          wait: hh => new Promise((bh => {
            setTimeout(bh, hh)
          })),
          isCancelled: () => hh
        }).then((bh => {
          if (!hh && null !== bh) {
            const hh = (0, Ih.x)(bh.replay, bh.domEvents, (hh => Oh("studio:replayVisit", {
              number: hh
            })));
            Zh({
              status: "loaded",
              value: hh
            })
          }
        })).catch((bh => {
          console.error("Failed to load studio replay", bh), hh || Zh({
            status: "error",
            message: (0, Ih.q)(bh, Oh("studio:replayLoadFailed"))
          })
        })), () => {
          hh = !0
        }
      }), [bh, Bh, Rh]), "loading" === vh.status ? (0, fh.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, fh.jsx)(Lh.c, {})
      }) : "preparing" === vh.status ? (0, fh.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, fh.jsx)(Lh.c, {}), Oh("studio:replayPreparing")]
      }) : "error" === vh.status ? (0, fh.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [vh.message, (0, fh.jsx)(ph._, {
          onClick: () => {
            nh((hh => hh + 1))
          },
          children: Oh("general:tryAgain")
        })]
      }) : (0, fh.jsx)(QB, {
        className: "StudioReplayPlayer",
        data: vh.value,
        labels: oh,
        options: Wh,
        autoPlay: kh || Rh > 0
      })
    }

    function IB(hh) {
      let {
        onPlay: bh
      } = hh;
      const {
        t: Bh
      } = (0, Yh.D)();
      return (0, fh.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Bh("general:play"),
        onClick: bh,
        children: (0, fh.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, fh.jsx)(dh.b, {
            name: "play"
          })
        })
      })
    }
    var JB = Bh(1546);
    const SB = Ih.N.replay,
      aB = Ih.N.filters,
      NB = Ih.N.endedAt,
      gB = {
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
      FB = {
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

    function sB(hh) {
      let {
        item: bh,
        selected: Bh,
        onSelect: xh
      } = hh;
      const {
        t: Vh
      } = (0, Yh.D)(), Oh = (0, Ih.s)(bh);
      return (0, fh.jsxs)("button", {
        type: "button",
        className: kh()("StudioReplayListItem", {
          StudioReplayListItemSelected: Bh
        }),
        onClick: xh,
        children: [(0, fh.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, fh.jsx)("span", {
            children: (0, Ih.p)(bh.startedAtMs)
          }), (0, fh.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Kh(bh.inGameDurationMs)
          })]
        }), Oh.length > 0 && (0, fh.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Oh.map((hh => (0, fh.jsx)("span", {
            className: kh()("StudioReplayTag", `StudioReplayTag-${hh}`),
            children: Vh(FB[hh])
          }, hh)))
        })]
      })
    }

    function qB(hh) {
      let {
        gameAnalyticsId: bh,
        userContext: Bh,
        availability: xh
      } = hh;
      const {
        t: Vh
      } = (0, Yh.D)();
      return "on" === xh ? (0, fh.jsx)(zB, {
        gameAnalyticsId: bh,
        userContext: Bh
      }) : "failed" === xh ? (0, fh.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, fh.jsx)(dh.b, {
          name: "face-dizzy"
        }), Vh("studio:replaysStartFailed"), (0, fh.jsx)(ph._, {
          onClick: () => {
            ih.b.startNow()
          },
          children: Vh("general:tryAgain")
        })]
      }) : (0, fh.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, fh.jsx)(Lh.c, {})
      })
    }

    function zB(hh) {
      var bh, Bh;
      let {
        gameAnalyticsId: Vh,
        userContext: Oh
      } = hh;
      const {
        t: vh
      } = (0, Yh.D)(), Zh = function(hh, bh) {
        const {
          t: Bh
        } = (0, Yh.D)(), [Vh, kh] = (0, xh.useState)({
          status: "loading"
        });
        return (0, xh.useEffect)((() => {
          let xh = !1;
          return kh({
            status: "loading"
          }), LB.e.listReplays(bh, hh).then((hh => {
            xh || kh({
              status: "loaded",
              value: hh
            })
          })).catch((hh => {
            console.error("Failed to list studio replays", hh), xh || kh({
              status: "error",
              message: (0, Ih.q)(hh, Bh("studio:replaysLoadFailed"))
            })
          })), () => {
            xh = !0
          }
        }), [hh]), Vh
      }(Vh, Oh), [Rh, nh] = (0, Qh.l)(), oh = (0, Ih.I)(Rh.get(aB)), Wh = (0, Ih.E)(Rh.get(NB)), Th = Rh.get(SB), Hh = "loaded" === Zh.status ? (0, Ih.d)(Zh.value.recordings, oh, Wh) : [], th = "loaded" === Zh.status ? (0, Ih.O)(Zh.value.recordings, Hh, Th) : [], Xh = null !== (bh = null !== Th && void 0 !== Th ? Th : null === (Bh = th[0]) || void 0 === Bh ? void 0 : Bh.recordingId) && void 0 !== bh ? bh : null, [Kh, mh] = (0, xh.useState)(Th), [wh, lh] = (0, xh.useState)(!1), Ch = (0, xh.useRef)(null), ih = (0, xh.useRef)(null !== Th), Sh = (0, xh.useRef)(null);

      function ah(hh) {
        hh === Kh && hh === Xh || (Sh.current = null, ih.current = !0, lh(!0), mh(hh), nh((bh => {
          (0, Qh.j)(bh, SB, hh)
        }), {
          push: !0
        }))
      }

      function Nh(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Xh !== Kh && (Sh.current = Xh), nh((Bh => {
          (0, Qh.j)(Bh, SB, Xh), (0, Qh.j)(Bh, aB, (0, Ih.l)(hh)), bh && (0, Qh.j)(Bh, NB, null)
        }))
      }
      if ((0, xh.useEffect)((() => {
          null !== Th && Th !== Sh.current && mh(Th)
        }), [Th]), (0, xh.useEffect)((() => {
          ih.current && null !== Ch.current && (ih.current = !1, Ch.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Kh, Zh.status]), "loading" === Zh.status) return (0, fh.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, fh.jsx)(Lh.c, {})
      });
      if ("error" === Zh.status) return (0, fh.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, fh.jsx)(dh.b, {
          name: "face-dizzy"
        }), Zh.message]
      });
      const {
        recordings: gh,
        dailyQuota: Fh
      } = Zh.value;
      if (0 === gh.length) return (0, fh.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, fh.jsx)(dh.b, {
          name: "video"
        }), vh(0 === Fh ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const sh = Ih.M.filter((hh => gh.some((bh => (0, Ih.C)(bh, hh))))),
        qh = Xh !== Kh;
      return (0, fh.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, fh.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Wh && (0, fh.jsxs)(ph._, {
            active: !0,
            onClick: () => {
              Nh(oh, !0)
            },
            children: [vh("studio:replaysFilterEndedAt", {
              minutes: (0, Jh.z)(Wh.minute, Wh.orLonger ? Wh.minute : 1 / 0)
            }), (0, fh.jsx)(dh.b, {
              name: "xmark"
            })]
          }), sh.map((hh => (0, fh.jsx)(ph._, {
            active: oh.includes(hh),
            onClick: () => {
              ! function(hh) {
                Nh(oh.includes(hh) ? oh.filter((bh => bh !== hh)) : [...oh, hh])
              }(hh)
            },
            children: vh(gB[hh])
          }, hh))), Fh > 0 && (0, fh.jsx)("span", {
            className: "StudioReplaysQuota",
            children: vh("studio:replaysQuota", {
              count: Fh
            })
          })]
        }), (0, fh.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, fh.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Hh.length && (0, fh.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [vh("studio:replaysNoMatch"), (0, fh.jsx)(ph._, {
                onClick: () => {
                  Nh([], !0)
                },
                children: vh("studio:replaysClearFilters")
              })]
            }), th.map((hh => (0, fh.jsx)(sB, {
              item: hh,
              selected: hh.recordingId === Xh,
              onSelect: () => {
                ah(hh.recordingId)
              }
            }, hh.recordingId)))]
          }), null !== Xh && (0, fh.jsxs)(JB.c, {
            level: 2,
            surface: "page",
            ref: Ch,
            className: kh()("StudioReplayViewer", {
              StudioReplayViewerWaiting: qh
            }),
            children: [!qh && (0, fh.jsx)(dB, {
              gameAnalyticsId: Vh,
              recordingId: Xh,
              userContext: Oh,
              autoPlay: wh
            }, Xh), qh && (0, fh.jsx)(IB, {
              onPlay: () => {
                ah(Xh)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);