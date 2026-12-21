export const id = 329;
export const ids = [329];
export const modules = {
  43460: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => NX
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE);
    const lE = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      UE = 3e3;

    function DE(EE) {
      return EE.down && EE.inPlay && !EE.bound
    }

    function qE(EE, mE) {
      let XE = 0,
        uE = EE.length;
      for (; XE < uE;) {
        const OE = XE + uE >> 1;
        EE[OE].atMs <= mE ? XE = OE + 1 : uE = OE
      }
      return XE - 1
    }

    function CE(EE) {
      let {
        code: mE,
        unbound: XE
      } = EE;
      return `${mE}:${XE}`
    }

    function IE(EE, mE) {
      return mE[1] - EE[1] || (EE[0] < mE[0] ? -1 : 1)
    }
    const cE = {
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

    function LE(EE) {
      var mE;
      const XE = cE[EE];
      if (void 0 !== XE) return XE;
      const uE = null !== (mE = /^(?:Key|Digit)(.)$/.exec(EE)) && void 0 !== mE ? mE : /^Numpad(.+)$/.exec(EE);
      return null !== uE ? EE.startsWith("Numpad") ? `Num ${uE[1]}` : uE[1] : EE
    }
    const ME = 250,
      eE = 60;
    var AE = XE(1412);
    const PE = 6;

    function oE(EE) {
      const mE = Math.max(0, Math.floor(EE / 1e3)),
        XE = Math.floor(mE / 3600),
        uE = Math.floor(mE % 3600 / 60),
        OE = String(mE % 60).padStart(2, "0");
      return XE > 0 ? `${XE}:${String(uE).padStart(2,"0")}:${OE}` : `${uE}:${OE}`
    }

    function JE(EE, mE) {
      return getComputedStyle(EE).getPropertyValue(mE).trim()
    }

    function TE(EE, mE) {
      switch (EE.kind) {
        case "note":
          return EE.label;
        case "hidden":
          return mE.tabHidden;
        default:
          return mE[EE.kind]
      }
    }

    function yE(EE) {
      let {
        draw: mE,
        className: XE
      } = EE;
      const OE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        const EE = OE.current,
          XE = EE.getContext("2d");
        if (null === mE || null === XE) return;
        const {
          clientWidth: uE,
          clientHeight: pE
        } = EE, lE = window.devicePixelRatio;
        EE.width = Math.round(uE * lE), EE.height = Math.round(pE * lE), XE.setTransform(lE, 0, 0, lE, 0, 0), mE(XE, uE, pE, EE)
      }), [mE]), (0, AE.jsx)("canvas", {
        ref: OE,
        className: XE
      })
    }

    function bE(EE) {
      let {
        controller: mE,
        frames: XE,
        input: OE,
        markers: pE,
        inactiveRanges: lE,
        videoGaps: qE,
        labels: CE
      } = EE;
      const {
        timeline: cE
      } = mE, bE = (0, uE.useRef)(null), [HE, hE] = (0, uE.useState)(0), [jE, zE] = (0, uE.useState)(null), QE = (0, uE.useRef)(null), SE = Math.max(1, cE.durationMs);
      ! function(EE, mE, XE) {
        (0, uE.useEffect)((() => {
          let uE = 0,
            OE = NaN;
          const pE = () => {
            var lE;
            uE = requestAnimationFrame(pE);
            const UE = (null !== (lE = mE.current) && void 0 !== lE ? lE : EE.getPositionMs()) / Math.max(1, EE.timeline.durationMs) * 100;
            UE !== OE && (OE = UE, XE.current.style.setProperty("--brv-position", `${UE}%`))
          };
          return pE(), () => {
            cancelAnimationFrame(uE)
          }
        }), [EE])
      }(mE, QE, bE), (0, uE.useEffect)((() => {
        const EE = bE.current,
          mE = new ResizeObserver((() => {
            hE(EE.clientWidth)
          }));
        return mE.observe(EE), () => {
          mE.disconnect()
        }
      }), []);
      const iE = (0, uE.useMemo)((() => 0 === HE ? null : function(EE, mE, XE) {
          const uE = Math.max(1, Math.min(XE, Math.floor(mE.durationMs / ME))),
            OE = mE.durationMs / uE,
            pE = new Array(uE).fill(0);
          for (const lE of EE) mE.contains(lE.atMs) && pE[Math.min(uE - 1, Math.floor(mE.toPosition(lE.atMs) / OE))]++;
          return {
            bucketMs: OE,
            fps: pE.map((EE => 0 === EE ? null : 1e3 * EE / OE))
          }
        }(XE, cE, Math.round(HE))), [XE, cE, HE]),
        sE = mE.lowFps,
        RE = (0, uE.useMemo)((() => null === iE ? null : (EE, mE, XE, uE) => {
          ! function(EE, mE, XE, uE, OE, pE) {
            EE.clearRect(0, 0, XE, uE);
            const lE = XE / mE.fps.length;
            mE.fps.forEach(((mE, XE) => {
              if (null === mE) return;
              const UE = Math.max(1, Math.min(mE, eE) / eE * uE);
              EE.fillStyle = mE < OE ? pE.lowFps : pE.fps, EE.fillRect(XE * lE, uE - UE, Math.max(1, lE), UE)
            }))
          }(EE, iE, mE, XE, sE, {
            fps: JE(uE, "--brv-fps"),
            lowFps: JE(uE, "--brv-low-fps")
          })
        }), [iE, sE]),
        BE = (0, uE.useMemo)((() => {
          if (0 === HE || !OE.inputRecorded) return null;
          const EE = function(EE, mE, XE) {
            const uE = Math.max(1, mE.durationMs) / XE,
              OE = new Array(XE).fill(0),
              pE = new Array(XE).fill(0);
            for (const lE of EE) {
              if (!lE.down || !mE.contains(lE.atMs)) continue;
              const EE = Math.min(XE - 1, Math.floor(mE.toPosition(lE.atMs) / uE));
              OE[EE]++, DE(lE) && pE[EE]++
            }
            return {
              presses: OE,
              unbound: pE
            }
          }(OE.keys, cE, Math.max(1, Math.round(HE)));
          return (mE, XE, uE, OE) => {
            ! function(EE, mE, XE, uE, OE) {
              EE.clearRect(0, 0, XE, uE);
              const pE = XE / mE.presses.length;
              mE.presses.forEach(((XE, lE) => {
                if (0 === XE) return;
                const UE = mE.unbound[lE] > 0;
                EE.globalAlpha = UE ? 1 : Math.min(1, .35 + .15 * XE), EE.fillStyle = UE ? OE.unbound : OE.presses, EE.fillRect(lE * pE, 0, Math.max(UE ? 2 : 1, pE), uE)
              })), EE.globalAlpha = 1
            }(mE, EE, XE, uE, {
              presses: JE(OE, "--brv-key-press"),
              unbound: JE(OE, "--brv-key-unbound")
            })
          }
        }), [OE, cE, HE]),
        fE = (0, uE.useMemo)((() => function(EE) {
          const mE = [];
          for (const uE of EE) {
            var XE;
            if (!DE(uE)) continue;
            let EE = mE.at(-1);
            (void 0 === EE || uE.atMs - EE.endMs > UE) && (EE = {
              startMs: uE.atMs,
              endMs: uE.atMs,
              counts: new Map
            }, mE.push(EE)), EE.endMs = uE.atMs, EE.counts.set(uE.code, (null !== (XE = EE.counts.get(uE.code)) && void 0 !== XE ? XE : 0) + 1)
          }
          return mE.map((EE => {
            let {
              startMs: mE,
              endMs: XE,
              counts: uE
            } = EE;
            return {
              startMs: mE,
              endMs: XE,
              keys: [...uE].sort(IE)
            }
          }))
        }(OE.keys.filter((EE => cE.contains(EE.atMs))))), [OE.keys, cE]),
        KE = EE => cE.toPosition(EE) / SE * 100,
        gE = EE => KE(EE) / 100 * HE,
        WE = EE => {
          const mE = bE.current.getBoundingClientRect();
          return {
            px: EE - mE.left,
            positionMs: Math.max(0, Math.min(mE.width, EE - mE.left)) / mE.width * SE
          }
        },
        xE = null === jE || 0 === HE ? null : {
          px: jE,
          positionMs: Math.max(0, Math.min(HE, jE)) / HE * SE
        },
        NE = null === xE || null === iE ? null : function(EE, mE) {
          const XE = Math.max(0, Math.min(EE.fps.length - 1, Math.floor(mE / EE.bucketMs))),
            uE = EE.fps[XE];
          return null === uE ? null : Math.round(uE)
        }(iE, xE.positionMs),
        FE = null !== xE && qE.some((EE => xE.px >= gE(EE.startMs) && xE.px < gE(EE.endMs))),
        wE = null === xE ? void 0 : pE.find((EE => {
          var mE;
          return xE.px >= gE(EE.atMs) - PE && xE.px <= gE(null !== (mE = EE.endMs) && void 0 !== mE ? mE : EE.atMs) + PE
        })),
        GE = null === xE ? void 0 : fE.find((EE => xE.px >= gE(EE.startMs) - PE && xE.px <= gE(EE.endMs) + PE));
      return (0, AE.jsxs)("div", {
        ref: bE,
        className: OE.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: EE => {
          EE.currentTarget.setPointerCapture(EE.pointerId);
          const mE = WE(EE.clientX);
          zE(mE.px), QE.current = mE.positionMs
        },
        onPointerMove: EE => {
          const mE = WE(EE.clientX);
          zE(mE.px), null !== QE.current && (QE.current = mE.positionMs)
        },
        onPointerUp: EE => {
          null !== QE.current && (mE.seekToPosition(WE(EE.clientX).positionMs), QE.current = null)
        },
        onPointerCancel: () => {
          QE.current = null, zE(null)
        },
        onPointerLeave: () => {
          zE(null)
        },
        children: [(0, AE.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, AE.jsx)(yE, {
            draw: RE,
            className: "brv-seekbar-canvas"
          }), lE.map((EE => {
            const mE = KE(EE.startMs);
            return (0, AE.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${mE}%`,
                width: KE(EE.endMs) - mE + "%"
              }
            }, EE.startMs)
          })), qE.map((EE => {
            const mE = KE(EE.startMs);
            return (0, AE.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${mE}%`,
                width: KE(EE.endMs) - mE + "%"
              }
            }, EE.startMs)
          })), (0, AE.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== xE && (0, AE.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: xE.px
            }
          })]
        }), OE.inputRecorded && (0, AE.jsx)(yE, {
          draw: BE,
          className: "brv-seekbar-input"
        }), (0, AE.jsx)("div", {
          className: "brv-seekbar-markers",
          children: pE.map(((EE, mE) => {
            var XE;
            const uE = KE(EE.atMs),
              OE = void 0 !== EE.endMs;
            return (0, AE.jsx)("div", {
              className: `brv-marker brv-marker-${EE.kind}${OE?" brv-marker-range":""}`,
              style: {
                left: `${uE}%`,
                width: OE ? KE(null !== (XE = EE.endMs) && void 0 !== XE ? XE : EE.atMs) - uE + "%" : void 0
              }
            }, mE)
          }))
        }), (0, AE.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== xE && (0, AE.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: xE.px
          },
          children: [oE(xE.positionMs), null !== NE && ` \xb7 ${CE.fps(NE)}`, void 0 !== wE && ` \xb7 ${TE(wE,CE)}`, FE && ` \xb7 ${CE.videoGap}`, void 0 !== GE && ` \xb7 ${CE.unboundKeys((vE=GE.keys,vE.map((EE=>{let[mE,XE]=EE;return XE>1?`${LE(mE)} \xd7${XE}`:LE(mE)})).join(", ")))}`]
        })]
      });
      var vE
    }
    var HE = XE(7280),
      hE = XE(1530),
      jE = XE(7054),
      zE = XE(2001),
      QE = XE(1991),
      SE = XE(1897),
      iE = XE(9622),
      sE = XE(8123),
      RE = XE(8118);
    const BE = [.5, 1, 2, 4, 8, 16];
    var fE = XE(43467);

    function KE(EE) {
      const mE = EE.filter((EE => EE.endMs > EE.startMs)).sort(((EE, mE) => EE.startMs - mE.startMs)),
        XE = [];
      for (const uE of mE) {
        const EE = XE.at(-1);
        void 0 !== EE && uE.startMs <= EE.endMs ? EE.endMs = Math.max(EE.endMs, uE.endMs) : XE.push({
          ...uE
        })
      }
      return XE
    }
    class gE {
      constructor(EE) {
        this.Dc = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Dc = KE(EE), this.positionStarts = [];
        let mE = 0;
        for (const XE of this.Dc) this.positionStarts.push(mE), mE += XE.endMs - XE.startMs;
        this.durationMs = mE
      }
      get startMs() {
        var EE, mE;
        return null !== (EE = null === (mE = this.Dc[0]) || void 0 === mE ? void 0 : mE.startMs) && void 0 !== EE ? EE : 0
      }
      get endMs() {
        var EE, mE;
        return null !== (EE = null === (mE = this.Dc.at(-1)) || void 0 === mE ? void 0 : mE.endMs) && void 0 !== EE ? EE : 0
      }
      toPosition(EE) {
        for (let mE = 0; mE < this.Dc.length; mE++) {
          const XE = this.Dc[mE];
          if (EE < XE.endMs) return this.positionStarts[mE] + Math.max(0, EE - XE.startMs)
        }
        return this.durationMs
      }
      toTime(EE) {
        const mE = Math.max(0, Math.min(this.durationMs, EE));
        for (let XE = this.Dc.length - 1; XE >= 0; XE--)
          if (mE >= this.positionStarts[XE]) return this.Dc[XE].startMs + (mE - this.positionStarts[XE]);
        return this.startMs
      }
      contains(EE) {
        return this.Dc.some((mE => EE >= mE.startMs && EE < mE.endMs))
      }
      nextPlayableTime(EE) {
        for (const mE of this.Dc) {
          if (EE < mE.startMs) return mE.startMs;
          if (EE < mE.endMs) return EE
        }
        return null
      }
    }

    function WE(EE) {
      return [...EE].sort(((EE, mE) => EE.startMs - mE.startMs))
    }

    function xE(EE, mE) {
      let XE = 1 / 0,
        uE = -1 / 0;
      const OE = EE => {
        XE = Math.min(XE, EE), uE = Math.max(uE, EE)
      };
      for (const pE of [...EE.videoSegments, ...EE.telemetryChunks]) OE(pE.startMs), OE(pE.endMs);
      for (const pE of EE.domEvents) OE(mE.toEpoch(pE.timestamp));
      return XE < uE ? {
        startMs: XE,
        endMs: uE
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class NE {
      constructor(EE, mE) {
        this.wallNowMs = mE, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = EE, this.anchorWallMs = mE()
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
      timeAtWall(EE) {
        return this.playingState ? this.anchorTimeMs + (EE - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(EE) {
        this.anchorTimeMs = EE, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(EE) {
        this.reanchor(), this.speedState = EE
      }
      reanchor() {
        const EE = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(EE), this.anchorWallMs = EE
      }
    }
    const FE = "bloxd-clock";
    class wE {
      constructor(EE) {
        this.samples = void 0, this.samples = [];
        for (const XE of EE) {
          var mE;
          const EE = XE.data;
          XE.type === fE.c.Custom && (null === EE || void 0 === EE ? void 0 : EE.tag) === FE && "number" === typeof(null === (mE = EE.payload) || void 0 === mE ? void 0 : mE.epochMs) && this.samples.push({
            domMs: XE.timestamp,
            offsetMs: EE.payload.epochMs - XE.timestamp
          })
        }
        this.samples.sort(((EE, mE) => EE.domMs - mE.domMs))
      }
      toEpoch(EE) {
        return EE + this.offsetAtDom(EE)
      }
      toDom(EE) {
        return EE - this.offsetAtDom(EE)
      }
      offsetAtDom(EE) {
        var mE, XE;
        let uE = 0,
          OE = this.samples.length - 1;
        for (; uE < OE;) {
          const mE = Math.ceil((uE + OE) / 2);
          this.samples[mE].domMs <= EE ? uE = mE : OE = mE - 1
        }
        return null !== (mE = null === (XE = this.samples[uE]) || void 0 === XE ? void 0 : XE.offsetMs) && void 0 !== mE ? mE : 0
      }
    }
    const GE = new Set([fE.d.MouseMove, fE.d.MouseInteraction, fE.d.Scroll, fE.d.Input, fE.d.TouchMove, fE.d.Drag]),
      vE = "bloxd-active",
      nE = "player_death",
      VE = "error",
      YE = {
        $exception: "error",
        [VE]: "error",
        death: "death",
        [nE]: "death"
      };

    function kE(EE, mE, XE) {
      return function(EE, mE) {
        const XE = [];
        for (const uE of EE) {
          let EE = uE.startMs;
          for (const OE of mE) OE.endMs <= EE || OE.startMs >= uE.endMs || (OE.startMs > EE && XE.push({
            startMs: EE,
            endMs: OE.startMs
          }), EE = Math.max(EE, OE.endMs));
          EE < uE.endMs && XE.push({
            startMs: EE,
            endMs: uE.endMs
          })
        }
        return XE
      }(function(EE) {
        const mE = [];
        for (const XE of EE) {
          const EE = mE.at(-1);
          void 0 !== EE && XE.atMs - EE.endMs <= 5e3 ? EE.endMs = XE.atMs : mE.push({
            startMs: XE.atMs,
            endMs: XE.atMs
          })
        }
        return mE
      }(EE), KE([...mE, ...XE])).filter((EE => EE.endMs - EE.startMs >= 1e3))
    }

    function rE(EE) {
      var mE, XE, uE;
      return EE.type === fE.c.IncrementalSnapshot ? GE.has(null !== (XE = null === (uE = EE.data) || void 0 === uE ? void 0 : uE.source) && void 0 !== XE ? XE : -1) : EE.type === fE.c.Custom && (null === (mE = EE.data) || void 0 === mE ? void 0 : mE.tag) === vE
    }
    const ZE = {
        [fE.f.MouseDown]: "mouse",
        [fE.f.TouchStart]: "touch"
      },
      dE = {
        [fE.f.MouseUp]: "mouse",
        [fE.f.TouchEnd]: "touch",
        [fE.f.TouchCancel]: "touch"
      };

    function aE(EE) {
      var mE, XE;
      const uE = EE.data;
      if (EE.type !== fE.c.IncrementalSnapshot || (null === uE || void 0 === uE ? void 0 : uE.source) !== fE.d.MouseInteraction) return null;
      const OE = ZE[null !== (mE = uE.type) && void 0 !== mE ? mE : -1],
        pE = null !== OE && void 0 !== OE ? OE : dE[null !== (XE = uE.type) && void 0 !== XE ? XE : -1];
      return void 0 === pE ? null : {
        kind: 1 === uE.pointerType ? "touch" : pE,
        change: void 0 === OE ? -1 : 1
      }
    }

    function tE(EE) {
      var mE;
      return EE.type === fE.c.IncrementalSnapshot && (null === (mE = EE.data) || void 0 === mE ? void 0 : mE.source) === fE.d.Scroll
    }

    function Em(EE, mE, XE) {
      const uE = [],
        OE = {},
        pE = (EE, mE) => {
          const XE = OE[EE];
          void 0 !== XE && (uE.push({
            startMs: XE.sinceMs,
            endMs: Math.min(mE, XE.sinceMs + 6e4)
          }), delete OE[EE])
        };
      let lE = 0;
      const UE = EE => {
        for (; lE < XE.length && XE[lE].startMs <= EE; lE++) pE("mouse", XE[lE].startMs), pE("touch", XE[lE].startMs)
      };
      for (const DE of EE) {
        const EE = mE.toEpoch(DE.timestamp);
        UE(EE);
        for (const mE of ["mouse", "touch"]) void 0 !== OE[mE] && EE - OE[mE].sinceMs > 6e4 && pE(mE, EE);
        if (tE(DE)) pE("touch", EE);
        else {
          const mE = aE(DE),
            XE = null === mE ? void 0 : OE[mE.kind];
          1 === (null === mE || void 0 === mE ? void 0 : mE.change) && void 0 === XE ? OE[mE.kind] = {
            count: 1,
            sinceMs: EE
          } : null !== mE && void 0 !== XE && (XE.count += mE.change, 0 === XE.count && pE(mE.kind, EE))
        }
        rE(DE) && uE.push({
          startMs: EE,
          endMs: EE
        })
      }
      return UE(1 / 0), pE("mouse", 1 / 0), pE("touch", 1 / 0), uE.sort(((EE, mE) => EE.startMs - mE.startMs))
    }

    function mm(EE, mE) {
      const XE = [];
      for (const lE of EE)
        if (lE.type === fE.c.Custom) {
          var uE;
          const EE = null === (uE = lE.data) || void 0 === uE ? void 0 : uE.tag,
            OE = void 0 === EE ? void 0 : YE[EE];
          void 0 !== OE && XE.push({
            kind: OE,
            atMs: mE.toEpoch(lE.timestamp)
          })
        } else if (lE.type === fE.c.Plugin) {
        var OE, pE;
        const EE = lE.data;
        "rrweb/console@1" !== (null === EE || void 0 === EE ? void 0 : EE.plugin) || "error" !== (null === (OE = EE.payload) || void 0 === OE ? void 0 : OE.level) && "assert" !== (null === (pE = EE.payload) || void 0 === pE ? void 0 : pE.level) || XE.push({
          kind: "error",
          atMs: mE.toEpoch(lE.timestamp)
        })
      }
      return XE
    }
    const Xm = 3e6;
    class um {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xm;
        this.fetchUrls = EE, this.onUrls = mE, this.wallNowMs = XE, this.refreshableAfterMs = uE, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = XE()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const EE = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        EE > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), EE) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(EE) {
        this.inFlight = !0;
        const mE = this.wallNowMs();
        this.lastRefreshWallMs = mE;
        let XE = !1;
        EE().then((EE => {
          this.destroyed || (this.urlsFetchedAtWallMs = mE, this.onUrls(EE))
        })).catch((EE => {
          console.error("Failed to refresh the replay's URLs.", EE), XE = !0
        })).finally((() => {
          this.inFlight = !1, XE && this.request()
        }))
      }
    }
    class Om {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xm;
        this.source = EE, this.description = mE, this.wallNowMs = XE, this.refreshableAfterMs = uE, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(EE) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const mE = this.wallNowMs();
        for (const XE of EE) this.entries.set(XE.sequence, {
          urls: XE,
          fetchedAtWallMs: mE
        })
      }
      get(EE) {
        const mE = this.getFresh(EE);
        return null !== mE ? mE : null === this.source || this.unavailable.has(EE) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(EE) {
        return null === this.getFresh(EE) && !this.unavailable.has(EE)
      }
      request(EE) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const mE = EE.filter((EE => this.needs(EE)));
        mE.length > 0 && this.fetch(this.source, mE.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(EE) {
        const mE = this.entries.get(EE);
        return void 0 === mE ? null : null === this.source || this.wallNowMs() - mE.fetchedAtWallMs < this.refreshableAfterMs ? mE.urls : null
      }
      fetch(EE, mE) {
        this.inFlight = !0;
        const XE = this.wallNowMs();
        EE.load(mE).then((EE => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const uE = new Set;
          for (const mE of EE) this.entries.set(mE.sequence, {
            urls: mE,
            fetchedAtWallMs: XE
          }), uE.add(mE.sequence);
          for (const XE of mE) uE.has(XE) || (console.warn(`Replay sequence ${XE} has no ${this.description}.`), this.unavailable.add(XE))
        })).catch((EE => {
          console.error(`Failed to fetch the replay's ${this.description}.`, EE), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class pm {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          lE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Xm;
        this.load = mE, this.onLoaded = XE, this.onFailed = uE, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = lm([]), this.hidden = [], this.destroyed = !1, this.chunks = [...EE].sort(((EE, mE) => EE.startMs - mE.startMs)).map((EE => ({
          chunk: EE,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Om(OE, "telemetry URLs", pE, lE), this.urls.reset(qm(EE))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((EE => "loaded" === EE.status)).length
      }
      update(EE, mE, XE) {
        if (null === this.load || this.destroyed) return;
        const uE = mE.toPosition(EE),
          OE = mE.toTime(uE - 1e4),
          pE = mE.toTime(uE + 6e4 * Math.max(1, XE)),
          lE = mE.toTime(uE + 12e4 * Math.max(1, XE)),
          UE = this.chunks.filter((EE => "idle" === EE.status && EE.chunk.endMs >= OE && EE.chunk.startMs <= lE)).sort(((mE, XE) => Cm(EE, mE.chunk) - Cm(EE, XE.chunk)));
        this.urls.request(UE.flatMap((EE => {
          var mE;
          let {
            chunk: XE
          } = EE;
          return null !== (mE = XE.sequence) && void 0 !== mE ? mE : []
        })));
        for (const DE of UE) {
          if (this.loading >= 3) return;
          const EE = DE.chunk.startMs <= pE ? this.getUrl(DE.chunk) : null;
          null !== EE && this.startLoad(DE, EE, this.load)
        }
      }
      replaceUrls(EE) {
        this.urls.reset(qm(EE));
        for (const mE of this.chunks) {
          const XE = EE.find((EE => EE.startMs === mE.chunk.startMs && EE.endMs === mE.chunk.endMs));
          void 0 !== XE && (mE.chunk = XE, "failed" === mE.status && (mE.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(EE) {
        var mE;
        if (void 0 === EE.sequence) return null !== (mE = EE.url) && void 0 !== mE ? mE : null;
        const XE = this.urls.get(EE.sequence);
        return "string" === typeof XE ? null : XE.url
      }
      startLoad(EE, mE, XE) {
        EE.status = "loading", EE.attempts++, this.loading++, XE(mE).then((mE => {
          this.destroyed || (EE.status = "loaded", EE.telemetry = mE, this.merge(), this.onLoaded())
        })).catch((mE => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${EE.chunk.startMs}-${EE.chunk.endMs}.`, mE), EE.status = EE.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const EE = function(EE) {
          const mE = [];
          let XE = !1;
          for (const uE of EE) {
            const EE = mE.at(-1);
            if (null === uE.telemetry) {
              XE = !1;
              continue
            }
            const OE = Um(uE.telemetry, uE.chunk);
            void 0 !== EE && XE && uE.chunk.startMs <= EE.endMs + 1e3 ? (EE.telemetry.push(OE), EE.endMs = uE.chunk.endMs) : (mE.push({
              telemetry: [OE],
              endMs: uE.chunk.endMs
            }), XE = !0)
          }
          return mE.map((EE => ({
            telemetry: Dm(lm(EE.telemetry), EE.endMs),
            endMs: EE.endMs
          })))
        }(this.chunks);
        this.merged = lm(EE.map((EE => EE.telemetry))), this.hidden = EE.flatMap((EE => function(EE, mE) {
          const XE = [];
          let uE = null;
          for (const {
              atMs: OE,
              event: pE
            }
            of EE.events) "hidden" === pE && null === uE ? uE = OE : "visible" === pE && null !== uE && (XE.push({
            startMs: uE,
            endMs: OE
          }), uE = null);
          return null !== uE && XE.push({
            startMs: uE,
            endMs: mE
          }), KE(XE)
        }(EE.telemetry, EE.endMs)))
      }
    }

    function lm(EE) {
      return {
        inputRecorded: EE.some((EE => EE.keys.length > 0)),
        frames: EE.flatMap((EE => EE.frames)),
        states: EE.flatMap((EE => EE.states)),
        events: EE.flatMap((EE => EE.events)),
        actions: EE.flatMap((EE => EE.actions)),
        keys: EE.flatMap((EE => EE.keys))
      }
    }

    function Um(EE, mE) {
      const {
        actions: XE
      } = EE;
      return !EE.inputRecorded || XE.length > 0 && XE[0].atMs <= mE.startMs + 1 ? EE : {
        ...EE,
        actions: [{
          atMs: mE.startMs,
          bits: 0
        }, ...XE]
      }
    }

    function Dm(EE, mE) {
      const XE = EE.actions.at(-1);
      return void 0 === XE || 0 === XE.bits ? EE : {
        ...EE,
        actions: [...EE.actions, {
          atMs: mE,
          bits: 0
        }]
      }
    }

    function qm(EE) {
      return EE.flatMap((EE => {
        let {
          sequence: mE,
          url: XE
        } = EE;
        return void 0 === mE || void 0 === XE ? [] : [{
          sequence: mE,
          url: XE
        }]
      }))
    }

    function Cm(EE, mE) {
      return EE < mE.startMs ? mE.startMs - EE : EE > mE.endMs ? 2 * (EE - mE.endMs) : 0
    }
    class Im {
      constructor(EE, mE, XE, uE) {
        this.data = EE, this.domClock = mE, this.timeline = XE, this.options = uE, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new pm(EE.telemetryChunks, uE.loadTelemetryChunk, (() => {
          this.rebuild()
        }), uE.onTelemetryFailed, uE.telemetryUrls), this.rebuild()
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
      update(EE, mE) {
        this.telemetry.update(EE, this.timeline, mE)
      }
      replaceTelemetryUrls(EE) {
        this.telemetry.replaceUrls(EE)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(EE) {
        return this.telemetry.hiddenRanges.some(cm(EE))
      }
      isVideoGapAt(EE) {
        return this.videoGapRanges.some(cm(EE))
      }
      rebuild() {
        const EE = this.telemetry.telemetry,
          mE = this.telemetry.hiddenRanges;
        var XE, uE;
        this.videoGapRanges = kE(EE.frames, this.data.videoSegments, mE), null !== this.activity && (XE = this.activity.hidden, uE = mE, XE.length === uE.length && XE.every(((EE, mE) => EE.startMs === uE[mE].startMs && EE.endMs === uE[mE].endMs))) || (this.activity = {
          hidden: mE,
          Dc: Em(this.data.domEvents, this.domClock, mE)
        }), this.inactiveRangeList = function(EE, mE, XE, uE) {
          const OE = [...mE];
          if (EE.length > 0) {
            let mE = XE.startMs;
            for (const pE of [...EE, {
                startMs: XE.endMs,
                endMs: XE.endMs
              }]) {
              const EE = pE.startMs - 1e3;
              EE - mE >= uE && OE.push({
                startMs: mE,
                endMs: EE
              }), mE = Math.max(mE, pE.endMs)
            }
          }
          return KE(OE).filter((EE => EE.endMs - EE.startMs >= uE))
        }(this.activity.Dc, mE, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(EE) {
          const {
            timeline: mE
          } = EE;
          return [...mm(EE.domEvents, EE.domClock), ...EE.telemetry.events.filter((EE => {
            let {
              event: mE
            } = EE;
            return "contextLost" === mE
          })).map((EE => {
            let {
              atMs: mE
            } = EE;
            return {
              kind: "graphicsCrash",
              atMs: mE
            }
          })), ...EE.hidden.map((EE => ({
            kind: "hidden",
            atMs: EE.startMs,
            endMs: EE.endMs
          }))), ...EE.extraMarkers].filter((EE => EE.atMs >= mE.startMs && EE.atMs <= mE.endMs && (mE.contains(EE.atMs) || mE.contains(EE.atMs - 1)))).sort(((EE, mE) => EE.atMs - mE.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: EE,
          extraMarkers: this.data.markers,
          hidden: mE,
          timeline: this.timeline
        })
      }
    }

    function cm(EE) {
      return mE => EE >= mE.startMs && EE < mE.endMs
    }
    class Lm {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (EE, mE, XE) => {
            let {
              replayer: uE
            } = XE;
            this.record(EE), mE && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(uE)
            })))
          }
        }
      }
      settle(EE) {
        const mE = EE.iframe.contentDocument;
        if (null === mE || void 0 === mE || !mE.documentElement.classList.contains("rrweb-paused")) return;
        const XE = EE.getMetaData().startTime + EE.getCurrentTime();
        ! function(EE, mE, XE, uE) {
          for (const OE of EE) {
            const EE = OE.effect,
              pE = XE.get(mE.getId(EE.target)),
              lE = void 0 === pE ? 1 / 0 : uE - pE,
              UE = Math.min(Math.max(lE, Number(OE.currentTime)), Number(EE.getComputedTiming().endTime));
            Number.isFinite(UE) && (OE.currentTime = UE)
          }
        }(mE.getAnimations(), EE.getMirror(), this.addedAt, XE)
      }
      record(EE) {
        if (EE.type === fE.c.FullSnapshot) this.addedAt.clear();
        else if (EE.type === fE.c.IncrementalSnapshot && EE.data.source === fE.d.Mutation) {
          for (const {
              id: mE
            }
            of EE.data.removes) this.addedAt.delete(mE);
          for (const {
              node: mE
            }
            of EE.data.adds) this.addedAt.set(mE.id, EE.timestamp)
        }
      }
    }
    const Mm = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      em = new Set(["srcset", "imagesrcset"]),
      Am = new Set(["to", "from", "by", "values"]),
      Pm = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      om = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Jm = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Tm = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      ym = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      bm = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Hm = /^data:image\/(?!svg)/i,
      hm = "about:invalid";

    function jm(EE, mE) {
      let {
        hosts: XE
      } = mE, uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const OE = EE.trim();
      if (/[\\\u0000-\u001f]/.test(OE)) return !1;
      if (!bm.test(OE)) return !0;
      let pE;
      try {
        pE = new URL(OE.startsWith("//") ? `https:${OE}` : OE)
      } catch {
        return !1
      }
      return "data:" === pE.protocol ? uE ? "text/css" !== OE.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Hm.test(OE) : "blob:" === pE.protocol || ("http:" === pE.protocol || "https:" === pE.protocol) && XE.some((EE => pE.hostname === EE || pE.hostname.endsWith(`.${EE}`)))
    }

    function zm(EE, mE) {
      return EE.replace(om, (function(EE) {
        for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
        if (jm(uE.slice(0, 7).find((EE => "string" === typeof EE)), mE, !0)) return EE;
        const pE = EE.slice(0, 4).toLowerCase();
        return "url(" === pE ? `url("${hm}")` : "@imp" === pE ? `@import "${hm}"` : `"${hm}"`
      }))
    }

    function Qm(EE) {
      return ym.test(EE.replace(om, '""'))
    }

    function Sm(EE) {
      let mE = "between";
      for (let XE = 0; XE < EE.length; XE++) {
        const uE = EE[XE];
        if ("/" === uE && "*" === EE[XE + 1]) {
          if (XE = EE.indexOf("*/", XE + 2), -1 === XE) return "open";
          XE++, mE = "between"
        } else if ('"' === uE || "'" === uE) {
          for (XE++; XE < EE.length && EE[XE] !== uE && !/[\n\r\f]/.test(EE[XE]); XE++) "\\" === EE[XE] && XE++;
          if (XE >= EE.length) return "open";
          mE = "token"
        } else "\\" === uE ? (XE++, mE = "token") : ";" === uE || "{" === uE || "}" === uE ? mE = "between" : /\s/.test(uE) || (mE = "token")
      }
      return mE
    }

    function im(EE, mE) {
      const XE = zm(EE, mE);
      if (Qm(XE) || "open" === Sm(XE)) return "";
      if (!XE.includes("\\")) return XE;
      const uE = function(EE) {
        return EE.replace(Tm, ((EE, mE, XE) => void 0 !== mE ? String.fromCodePoint(Math.min(parseInt(mE, 16), 1114111)) : null !== XE && void 0 !== XE ? XE : ""))
      }(XE);
      return zm(uE, mE) !== uE || Qm(uE) ? "" : XE
    }

    function sm(EE, mE) {
      const XE = Jm.test(EE) ? im(EE, mE) : EE;
      return XE.split("/* rr_split */").every((EE => "between" === Sm(EE))) ? XE : ""
    }

    function Rm(EE, mE, XE) {
      if ("string" === typeof mE) {
        const uE = EE.toLowerCase();
        if (Pm.has(uE)) return null;
        if (em.has(uE)) return function(EE, mE) {
          return EE.split(",").every((EE => {
            const XE = EE.trim().split(/\s+/)[0];
            return void 0 === XE || "" === XE || jm(XE, mE)
          }))
        }(mE, XE) ? mE : null;
        if (Am.has(uE)) {
          return mE.split(";").every((EE => jm(EE, XE))) ? Rm("", mE, XE) : null
        }
        return Mm.has(uE) ? jm(mE, XE) ? mE : null : "_csstext" === uE ? sm(mE, XE) : Jm.test(mE) ? im(mE, XE) : mE
      }
      if (Array.isArray(mE)) return mE.map((EE => Rm("", EE, XE)));
      if (null !== mE && "object" === typeof mE) {
        const uE = "style" === EE.toLowerCase(),
          OE = {};
        for (const [EE, lE] of Object.entries(mE)) OE[EE] = Rm(uE ? "" : EE, lE, XE);
        const {
          id: pE
        } = OE;
        if ("number" === typeof pE && XE.styleTextIds.has(pE))
          for (const EE of ["textContent", "value"]) {
            const mE = OE[EE];
            "string" === typeof mE && (OE[EE] = sm(mE, XE))
          }
        return OE
      }
      return mE
    }

    function Bm(EE, mE) {
      const XE = (EE, uE) => {
        if (null === EE || "object" !== typeof EE) return;
        const OE = EE;
        if (mE(OE, uE), Array.isArray(OE.childNodes))
          for (const mE of OE.childNodes) XE(mE, OE.id)
      };
      for (const uE of EE) {
        const EE = uE.data;
        if (uE.type === fE.c.FullSnapshot) XE(null === EE || void 0 === EE ? void 0 : EE.node, null);
        else if (uE.type === fE.c.IncrementalSnapshot && Array.isArray(null === EE || void 0 === EE ? void 0 : EE.adds))
          for (const mE of EE.adds) XE(null === mE || void 0 === mE ? void 0 : mE.node, null === mE || void 0 === mE ? void 0 : mE.parentId)
      }
    }

    function fm(EE) {
      const mE = new Set,
        XE = [];
      Bm(EE, ((EE, uE) => {
        let {
          id: OE,
          tagName: pE
        } = EE;
        "number" === typeof OE && ("string" === typeof pE && "style" === pE.toLowerCase() && mE.add(OE), XE.push({
          id: OE,
          parentId: uE
        }))
      }));
      const uE = new Set;
      for (const {
          id: OE,
          parentId: pE
        }
        of XE) "number" === typeof pE && mE.has(pE) && uE.add(OE);
      return uE
    }
    const Km = {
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
      gm = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Wm = "(min-width: 0px)",
      xm = "(not (min-width: 0px))",
      Nm = /@media\b[^{;]*/gi,
      Fm = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      wm = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Gm = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function nm(EE) {
      const mE = EE.attributes,
        XE = null === mE || void 0 === mE ? void 0 : mE.rel,
        uE = null === mE || void 0 === mE ? void 0 : mE.href;
      return "link" === EE.tagName && "string" === typeof XE && XE.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof uE ? uE : null
    }

    function Vm(EE) {
      const mE = new Map;
      Bm(EE, (EE => {
        const XE = nm(EE);
        null !== XE && mE.set(EE.id, XE)
      }));
      const XE = new Map;
      for (const OE of EE) {
        const EE = OE.data;
        if (OE.type === fE.c.IncrementalSnapshot && (null === EE || void 0 === EE ? void 0 : EE.source) === fE.d.Mutation)
          for (const OE of null !== (uE = EE.attributes) && void 0 !== uE ? uE : []) {
            var uE;
            const EE = OE.attributes._cssText,
              pE = mE.get(OE.id);
            "string" !== typeof EE || void 0 === pE || XE.has(pE) || XE.set(pE, EE)
          }
      }
      return XE
    }

    function Ym(EE, mE, XE) {
      var uE;
      if ("string" === typeof EE) {
        if (!mE) return EE;
        const uE = function(EE) {
          return EE.replace(wm, "$1-webkit-mask-clip: $3; $2")
        }(EE);
        return null === XE.pointer ? uE : function(EE, mE) {
          return EE.replace(Nm, (EE => EE.replace(Fm, ((EE, XE, uE) => {
            const OE = XE.toLowerCase(),
              pE = Km[mE][OE];
            if (void 0 === uE) return "none" === pE ? xm : Wm;
            const lE = uE.toLowerCase();
            return gm[OE].includes(lE) ? lE === pE ? Wm : xm : EE
          }))))
        }(uE, XE.pointer)
      }
      if (Array.isArray(EE)) {
        let mE = !1;
        const uE = EE.map((EE => {
          const uE = Ym(EE, !1, XE);
          return mE ||= uE !== EE, uE
        }));
        return mE ? uE : EE
      }
      if (null === EE || "object" !== typeof EE) return EE;
      const OE = function(EE, mE) {
          const XE = EE.attributes,
            uE = nm(EE),
            OE = null !== uE && void 0 === (null === XE || void 0 === XE ? void 0 : XE._cssText) ? mE.sheets.get(uE) : void 0;
          return void 0 === OE ? EE : {
            ...EE,
            attributes: {
              ...XE,
              _cssText: OE
            }
          }
        }(EE, XE),
        {
          id: pE
        } = OE,
        lE = "number" === typeof pE && XE.styleTextIds.has(pE);
      let UE = null;
      for (const [DE, qE] of Object.entries(OE)) {
        const EE = Ym(qE, Gm.has(DE) || lE && ("textContent" === DE || "value" === DE), XE);
        EE !== qE && (UE ??= {
          ...OE
        }, UE[DE] = EE)
      }
      return null !== (uE = UE) && void 0 !== uE ? uE : OE
    }
    const km = "brv-styles",
      rm = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Zm = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${rm.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class dm {
      static create(EE, mE, XE, uE, OE, pE, lE, UE) {
        if (!mE.some((EE => EE.type === fE.c.FullSnapshot))) return null;
        const DE = function(EE, mE) {
          const XE = {
            sheets: Vm(EE),
            styleTextIds: fm(EE),
            pointer: mE
          };
          return EE.map((EE => {
            if (EE.type !== fE.c.FullSnapshot && EE.type !== fE.c.IncrementalSnapshot) return EE;
            const mE = Ym(EE.data, !1, XE);
            return mE === EE.data ? EE : {
              ...EE,
              data: mE
            }
          }))
        }(function(EE, mE) {
          const XE = {
            hosts: mE,
            styleTextIds: fm(EE)
          };
          return EE.map((EE => EE.type === fE.c.Meta ? EE : {
            ...EE,
            data: Rm("data", EE.data, XE)
          }))
        }(mE, pE), XE);
        return new dm(EE, DE, uE, OE, lE, UE)
      }
      constructor(EE, mE, XE, uE, OE, pE) {
        var lE, UE, DE, qE;
        this.domClock = XE, this.canvasSelectors = uE, this.videoLayer = OE, this.replayer = void 0, this.pausedAnimations = new Lm, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (lE = null === (UE = mE[0]) || void 0 === UE ? void 0 : UE.timestamp) && void 0 !== lE ? lE : 0, this.lastDomMs = null !== (DE = null === (qE = mE.at(-1)) || void 0 === qE ? void 0 : qE.timestamp) && void 0 !== DE ? DE : 0, this.replayer = new fE.h(mE, {
          root: EE,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: rm
        }), this.replayer.on("resize", (EE => {
          const {
            width: mE,
            height: XE
          } = EE;
          pE({
            width: mE,
            height: XE
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(EE, mE) {
        const XE = this.domOffsetAt(EE);
        mE ? this.replayer.play(XE) : this.replayer.pause(XE), this.lastDomCheckMs = performance.now()
      }
      update(EE, mE, XE) {
        XE - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = XE, this.placeVideoOverCanvas()), mE && XE - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = XE, this.checkDrift(EE))
      }
      setSpeed(EE) {
        this.replayer.setConfig({
          speed: EE
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(EE) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(EE)) - this.firstDomMs)
      }
      checkDrift(EE) {
        const mE = this.domOffsetAt(EE);
        mE >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - mE) > 400 && this.replayer.play(mE)
      }
      placeVideoOverCanvas() {
        const EE = this.replayer.iframe.contentDocument,
          mE = null === EE ? null : function(EE, mE) {
            for (const XE of mE) {
              const mE = EE.querySelector(XE);
              if (null !== mE) return mE
            }
            return null
          }(EE, this.canvasSelectors),
          XE = this.videoLayer.element;
        null !== mE ? (XE.previousSibling !== mE && mE.after(XE), XE.style.display = "", XE.style.left = `${mE.offsetLeft}px`, XE.style.top = `${mE.offsetTop}px`, XE.style.width = `${mE.offsetWidth}px`, XE.style.height = `${mE.offsetHeight}px`) : XE.style.display = "none"
      }
    }
    const am = {
      width: 1280,
      height: 720
    };
    class tm {
      constructor(EE, mE) {
        this.root = EE, this.onViewportChanged = mE, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", EE.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(EE)
      }
      setViewport(EE) {
        var mE;
        null === EE || EE.width <= 0 || EE.height <= 0 || EE.width === (null === (mE = this.viewport) || void 0 === mE ? void 0 : mE.width) && EE.height === this.viewport.height || (this.viewport = EE, this.element.style.width = `${EE.width}px`, this.element.style.height = `${EE.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var EE;
        const mE = null !== (EE = this.viewport) && void 0 !== EE ? EE : am,
          XE = this.root.getBoundingClientRect(),
          uE = Math.min(XE.width / mE.width, XE.height / mE.height),
          OE = (XE.width - mE.width * uE) / 2,
          pE = (XE.height - mE.height * uE) / 2;
        this.element.style.transform = `translate(${OE}px, ${pE}px) scale(${uE})`
      }
    }
    class EX {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
        this.urls = void 0, this.urls = new Om(EE, "video URLs", mE, XE)
      }
      reset(EE) {
        this.urls.reset(EE.flatMap((EE => {
          var mE;
          return null !== (mE = function(EE) {
            return "url" in EE ? null === EE.url ? null : {
              sequence: EE.sequence,
              url: EE.url
            } : void 0 === EE.partUrls ? null : {
              sequence: EE.sequence,
              partUrls: EE.partUrls
            }
          }(EE)) && void 0 !== mE ? mE : []
        })))
      }
      get(EE) {
        return this.urls.get(EE)
      }
      update(EE, mE, XE) {
        this.urls.request(function(EE, mE, XE, uE) {
          return EE.filter((EE => EE.endMs > mE && EE.startMs < mE + XE && uE(EE.sequence))).map((EE => EE.sequence))
        }(EE, mE, 12e4 * Math.max(1, XE), (EE => this.urls.needs(EE))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function mX(EE, mE, XE) {
      const uE = [];
      let OE = EE.length,
        pE = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, EE.length)
      }, (() => (async () => {
        for (; pE < OE;) {
          const UE = pE++;
          try {
            uE[UE] = await mE(EE[UE], XE)
          } catch (lE) {
            if (XE.aborted) throw lE;
            console.warn(`Replay video part ${UE} failed to load; playing the parts before it.`, lE), OE = Math.min(OE, UE)
          }
        }
      })()))), uE.slice(0, OE)
    }

    function XX(EE) {
      const mE = [];
      let XE = 0;
      for (const CE of EE) mE.push(XE), XE += CE.byteLength;
      let uE = 0;
      const OE = XE => {
          for (; mE[uE] > XE;) uE--;
          for (; uE + 1 < mE.length && mE[uE + 1] <= XE;) uE++;
          return EE[uE][XE - mE[uE]]
        },
        pE = EE => OE(EE) * 2 ** 24 + 65536 * OE(EE + 1) + 256 * OE(EE + 2) + OE(EE + 3);
      let lE = 0,
        UE = !1,
        DE = !1,
        qE = 0;
      for (; lE + 8 <= XE;) {
        const EE = String.fromCharCode(OE(lE + 4), OE(lE + 5), OE(lE + 6), OE(lE + 7));
        let mE = pE(lE);
        if (1 === mE) {
          if (lE + 16 > XE) break;
          mE = pE(lE + 8) * 2 ** 32 + pE(lE + 12)
        } else 0 === mE && (mE = XE - lE);
        if (mE < 8 || lE + mE > XE) break;
        lE += mE, "moov" === EE ? UE = !0 : "moof" === EE ? DE = !0 : "mdat" === EE && DE ? (DE = !1, qE = lE) : !DE && qE > 0 && (qE = lE)
      }
      return UE && qE > 0 ? qE : null
    }
    async function uX(EE, mE) {
      const XE = await fetch(EE, {
        signal: mE
      });
      if (!XE.ok) throw new Error(`HTTP ${XE.status}`);
      return XE.arrayBuffer()
    }
    class OX {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uX,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = EE, this.capacity = mE, this.blobs = new Map
      }
      get(EE, mE) {
        const XE = pX(EE, mE),
          uE = this.blobs.get(XE);
        return void 0 === uE ? null : (this.remember(XE, uE), uE)
      }
      async load(EE, mE, XE) {
        const uE = await mX(mE, this.fetchPart, XE),
          OE = function(EE) {
            const mE = EE.map((EE => new Uint8Array(EE))),
              XE = XX(mE);
            return null === XE ? null : new Blob(function(EE, mE) {
              const XE = [];
              let uE = mE;
              for (const OE of EE) {
                if (uE <= 0) break;
                XE.push(OE.byteLength <= uE ? OE : OE.subarray(0, uE)), uE -= OE.byteLength
              }
              return XE
            }(mE, XE), {
              type: "video/mp4"
            })
          }(uE);
        return null !== OE && uE.length === mE.length && this.remember(pX(EE, mE.length), OE), OE
      }
      remember(EE, mE) {
        this.blobs.delete(EE), this.blobs.set(EE, mE), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function pX(EE, mE) {
      return `${EE}/${mE}`
    }

    function lX(EE) {
      const mE = function(EE) {
        return EE.map(((mE, XE) => {
          const uE = EE[XE + 1];
          return void 0 === uE ? mE.endMs : Math.min(mE.endMs, uE.startMs)
        }))
      }(EE);
      return EE.map(((EE, XE) => ({
        ...EE,
        endMs: mE[XE]
      }))).filter((EE => EE.endMs > EE.startMs))
    }

    function UX(EE, mE) {
      let XE = 0,
        uE = EE.length - 1;
      for (; XE <= uE;) {
        const OE = XE + uE >> 1,
          pE = EE[OE];
        if (mE < pE.startMs) uE = OE - 1;
        else {
          if (!(mE >= pE.endMs)) return pE;
          XE = OE + 1
        }
      }
      return null
    }

    function DX(EE, mE) {
      return (mE - EE.startMs) / 1e3
    }

    function qX(EE) {
      return Math.max(.4, .1 * EE)
    }

    function CX(EE) {
      return Math.max(.0625, Math.min(16, EE))
    }
    class IX {
      constructor(EE, mE, XE, uE, OE, pE, lE) {
        this.still = mE, this.clock = XE, this.frameDurationS = uE, this.wallNowMs = OE, this.onLoadFailed = lE, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new OX, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = lX(EE), this.segmentUrls = new EX(pE), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(EE) {
        var mE, XE;
        const uE = null !== (mE = null !== (XE = UX(this.segments, EE)) && void 0 !== XE ? XE : this.segments.find((mE => mE.startMs > EE))) && void 0 !== mE ? mE : this.segments.at(-1);
        return void 0 === uE ? null : {
          width: uE.width,
          height: uE.height
        }
      }
      failedAt(EE) {
        const mE = UX(this.segments, EE);
        return null !== mE && this.failed.has(mE.sequence)
      }
      replaceSegments(EE, mE) {
        for (const XE of this.slots.values()) this.release(XE);
        this.slots.clear(), this.failed.clear(), this.segments = lX(EE), this.segmentUrls.reset(this.segments), this.still = mE
      }
      update(EE) {
        var mE, XE;
        this.segmentUrls.update(this.segments, EE, this.clock.speed);
        const uE = UX(this.segments, EE),
          OE = function(EE, mE) {
            const XE = EE.find((EE => EE.startMs > mE));
            return void 0 === XE ? null : XE.startMs - mE <= ("parts" in XE ? 15e3 : 8e3) ? XE : null
          }(this.segments, EE);
        this.evictExcept([uE, OE, null !== (mE = null === (XE = this.shown) || void 0 === XE ? void 0 : XE.segment) && void 0 !== mE ? mE : null]), null !== OE && this.getSlot(OE), this.showStill(null === uE ? function(EE, mE, XE) {
          if (null === mE) return null;
          const uE = EE.at(-1);
          return void 0 === uE ? XE >= mE.atMs - 1e4 ? mE : null : XE >= uE.endMs && Math.abs(mE.atMs - uE.endMs) <= 1e4 ? mE : null
        }(this.segments, this.still, EE) : null);
        const pE = null === uE ? null : this.getSlot(uE);
        if (null !== pE) {
          this.sync(pE, DX(pE.segment, EE)), pE.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !pE.video.seeking && this.show(pE);
          for (const EE of this.slots.values()) EE === pE || EE.video.paused || EE.video.pause()
        } else {
          null === uE && this.show(null);
          for (const EE of this.slots.values()) EE.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: EE,
          sumAbsDriftMs: mE,
          maxAbsDriftMs: XE,
          withinOneFrame: uE,
          seeks: OE
        } = this.stats;
        return {
          frames: EE,
          meanAbsDriftMs: 0 === EE ? 0 : mE / EE,
          maxAbsDriftMs: XE,
          withinOneFrame: 0 === EE ? 1 : uE / EE,
          seeks: OE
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
        for (const EE of this.slots.values()) this.release(EE);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(EE, mE) {
        const {
          video: XE
        } = EE;
        if (XE.seeking) return;
        const {
          playing: uE,
          speed: OE
        } = this.clock, pE = uE && OE < 16, lE = function(EE) {
          let {
            targetS: mE,
            currentS: XE,
            playing: uE,
            speed: OE,
            frameDurationS: pE
          } = EE;
          const lE = XE - mE;
          if (!uE) return Math.abs(lE) > pE / 2 ? {
            kind: "seek",
            mediaTimeS: mE
          } : {
            kind: "none"
          };
          if (Math.abs(lE) > qX(OE)) return {
            kind: "seek",
            mediaTimeS: mE
          };
          if (Math.abs(lE) < pE / 4) return {
            kind: "rate",
            playbackRate: CX(OE)
          };
          const UE = OE - lE / .5;
          return {
            kind: "rate",
            playbackRate: CX(Math.max(.5 * OE, Math.min(1.5 * OE, UE)))
          }
        }({
          targetS: mE,
          currentS: XE.currentTime,
          playing: pE,
          speed: OE,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === lE.kind) {
          const mE = this.seekLatencyS * OE,
            UE = uE ? pE ? Math.min(mE, qX(OE) / 2) : mE : 0;
          EE.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, pE && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), XE.currentTime = Math.max(0, lE.mediaTimeS + UE)
        } else "rate" === lE.kind && Math.abs(XE.playbackRate - lE.playbackRate) > .001 && (XE.playbackRate = lE.playbackRate);
        pE && XE.paused && XE.currentTime < XE.duration ? (XE.playbackRate = CX(OE), XE.play().catch((EE => {
          console.warn("Replay video refused to play.", EE)
        }))) : pE || XE.paused || XE.pause()
      }
      getSlot(EE) {
        const mE = this.slots.get(EE.sequence);
        if (void 0 !== mE) return mE;
        const XE = "parts" in EE ? this.blobs.get(EE.sequence, EE.parts) : null,
          uE = null === XE ? this.segmentUrls.get(EE.sequence) : null;
        if ("pending" === uE) return null;
        if ("failed" === uE) return this.failed.has(EE.sequence) || (console.error(`Replay video segment ${EE.sequence} has no URLs to load.`), this.markFailed(EE)), null;
        const OE = document.createElement("video");
        OE.className = "brv-video", OE.muted = !0, OE.playsInline = !0, OE.preload = "auto", OE.disablePictureInPicture = !0;
        const pE = {
          segment: EE,
          video: OE,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== XE ? this.playBlob(pE, XE) : null !== uE && ("url" in uE ? OE.src = uE.url : this.loadParts(pE, uE.partUrls)), OE.addEventListener("seeked", (() => {
          if (null !== pE.seekStartedWallMs) {
            const EE = (this.wallNowMs() - pE.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, EE), pE.seekStartedWallMs = null
          }
        })), OE.addEventListener("loadeddata", (() => {
          this.slots.get(EE.sequence) === pE && this.failed.delete(EE.sequence)
        })), OE.addEventListener("error", (() => {
          this.slots.get(EE.sequence) === pE && (console.error(`Replay video segment ${EE.sequence} failed to load.`, OE.error), this.markFailed(EE))
        })), this.watchFrames(pE), this.element.appendChild(OE), this.slots.set(EE.sequence, pE), pE
      }
      loadParts(EE, mE) {
        this.blobs.load(EE.segment.sequence, mE, EE.abort.signal).then((mE => {
          if (this.slots.get(EE.segment.sequence) === EE) return null === mE ? (console.error(`Replay video segment ${EE.segment.sequence} has no playable parts.`), void this.markFailed(EE.segment)) : void this.playBlob(EE, mE)
        }), (mE => {
          this.slots.get(EE.segment.sequence) === EE && (console.error(`Replay video segment ${EE.segment.sequence} failed to load.`, mE), this.markFailed(EE.segment))
        }))
      }
      playBlob(EE, mE) {
        EE.objectUrl = URL.createObjectURL(mE), EE.video.src = EE.objectUrl
      }
      markFailed(EE) {
        this.failed.add(EE.sequence), this.onLoadFailed()
      }
      showStill(EE) {
        const mE = null !== EE && EE.url !== this.failedStillUrl ? EE : null;
        null !== mE && this.stillImage.getAttribute("src") !== mE.url && (this.stillImage.src = mE.url);
        const XE = null !== mE && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        XE !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", XE), this.stillShown = XE)
      }
      show(EE) {
        var mE;
        this.shown !== EE && (null === (mE = this.shown) || void 0 === mE || mE.video.classList.remove("brv-video-shown"), null === EE || void 0 === EE || EE.video.classList.add("brv-video-shown"), this.shown = EE)
      }
      evictExcept(EE) {
        for (const [mE, XE] of this.slots) EE.includes(XE.segment) || (this.release(XE), this.slots.delete(mE))
      }
      release(EE) {
        this.shown === EE && (this.shown = null), EE.abort.abort(), EE.video.pause(), EE.video.removeAttribute("src"), EE.video.load(), EE.video.remove(), null !== EE.objectUrl && URL.revokeObjectURL(EE.objectUrl)
      }
      watchFrames(EE) {
        const {
          video: mE
        } = EE;
        if ("function" !== typeof mE.requestVideoFrameCallback) return;
        const XE = (uE, OE) => {
          if (!this.slots.has(EE.segment.sequence)) return;
          const pE = mE.ownerDocument.defaultView,
            lE = null === pE ? 0 : pE.performance.timeOrigin - performance.timeOrigin,
            UE = DX(EE.segment, this.clock.timeAtWall(OE.expectedDisplayTime + lE)),
            DE = this.lastPresented,
            qE = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== DE && DE.slot === EE && qE && this.clock.playing && OE.mediaTime > DE.mediaTimeS) {
            const EE = Math.abs(function(EE, mE, XE) {
              return XE < EE ? 1e3 * (XE - EE) : 1e3 * Math.max(0, XE - mE)
            }(DE.mediaTimeS, OE.mediaTime, DE.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += EE, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, EE), EE <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: EE,
            mediaTimeS: OE.mediaTime,
            clockMediaTimeS: UE
          }, mE.requestVideoFrameCallback(XE)
        };
        mE.requestVideoFrameCallback(XE)
      }
    }
    const cX = 1 / 30,
      LX = ["#noa-canvas", "#noa-container"];
    class MX {
      constructor(EE, mE) {
        var XE, uE, OE, pE, lE, UE, DE, qE;
        let CE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.KI = () => {
          this.frame = requestAnimationFrame(this.KI);
          const EE = performance.now();
          this.applySkips();
          const mE = this.clock.timeMs();
          this.annotations.update(mE, this.clock.speed), this.videoLayer.update(mE), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(mE)) : this.domLayer.update(mE, this.clock.playing, EE);
          const XE = this.getState();
          (null === this.lastState || function(EE, mE) {
            return Object.keys(EE).some((XE => "positionMs" === XE ? Math.floor(EE.positionMs / 1e3) !== Math.floor(mE.positionMs / 1e3) : EE[XE] !== mE[XE]))
          }(XE, this.lastState)) && this.emitState(XE)
        };
        const IE = () => performance.now();
        this.lowFps = null !== (XE = CE.lowFps) && void 0 !== XE ? XE : 25;
        const cE = new wE(mE.domEvents);
        this.timeline = new gE(mE.windows.length > 0 ? mE.windows : [xE(mE, cE)]), this.chapters = [...mE.chapters].sort(((EE, mE) => EE.startMs - mE.startMs)), this.annotations = new Im(mE, cE, this.timeline, {
          inactivityThresholdMs: null !== (uE = CE.inactivityThresholdMs) && void 0 !== uE ? uE : 1e4,
          loadTelemetryChunk: null !== (OE = CE.loadTelemetryChunk) && void 0 !== OE ? OE : null,
          telemetryUrls: null !== (pE = CE.telemetryUrls) && void 0 !== pE ? pE : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new um(null !== (lE = CE.refreshUrls) && void 0 !== lE ? lE : null, (EE => {
          this.videoLayer.replaceSegments(WE(EE.videoSegments), EE.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(EE.telemetryChunks)
        })), this.clock = new NE(this.timeline.startMs, IE), this.stage = new tm(EE, (() => {
          var EE;
          null === (EE = this.domLayer) || void 0 === EE || EE.invalidateCanvasRect()
        })), this.videoLayer = new IX(WE(mE.videoSegments), mE.still, this.clock, cX, IE, null !== (UE = CE.segmentUrls) && void 0 !== UE ? UE : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = dm.create(this.stage.element, mE.domEvents, mE.recordedPointer, cE, null !== (DE = CE.canvasSelectors) && void 0 !== DE ? DE : LX, null !== (qE = CE.resourceHosts) && void 0 !== qE ? qE : [], this.videoLayer, (EE => {
          this.stage.setViewport(EE)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.KI()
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
      subscribe(EE) {
        return this.listeners.add(EE), EE(this.getState()), () => {
          this.listeners.delete(EE)
        }
      }
      getState() {
        const EE = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(EE),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(EE),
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
      seekToPosition(EE) {
        this.seekToTime(this.timeline.toTime(EE))
      }
      seekBy(EE) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + EE)
      }
      stepFrame(EE) {
        this.clock.pause(), this.seekBy(EE * cX * 1e3)
      }
      setSpeed(EE) {
        var mE;
        this.clock.setSpeed(EE), null === (mE = this.domLayer) || void 0 === mE || mE.setSpeed(EE), this.emit()
      }
      setSkipInactive(EE) {
        this.skipInactive = EE, this.emit()
      }
      goToChapter(EE) {
        const mE = this.clock.timeMs(),
          XE = 1 === EE ? this.chapters.find((EE => EE.startMs > mE + 500)) : this.chapters.findLast((EE => EE.startMs < mE - 2e3));
        void 0 !== XE && this.seekToTime(XE.startMs)
      }
      destroy() {
        var EE;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (EE = this.domLayer) || void 0 === EE || EE.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(EE) {
        return this.annotations.isHiddenAt(EE) ? "tabHidden" : this.videoLayer.failedAt(EE) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(EE) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var EE;
        if (!this.clock.playing) return;
        const mE = this.clock.timeMs(),
          XE = this.timeline.nextPlayableTime(mE);
        if (null === XE) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const uE = this.skipInactive ? this.annotations.inactiveRanges.find((EE => XE >= EE.startMs && XE < EE.endMs - 500)) : void 0,
          OE = null !== (EE = null === uE || void 0 === uE ? void 0 : uE.endMs) && void 0 !== EE ? EE : XE;
        OE !== mE && this.seekToTime(OE)
      }
      seekToTime(EE) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, EE))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var EE;
        null === (EE = this.domLayer) || void 0 === EE || EE.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(EE) {
        this.lastState = EE;
        for (const mE of this.listeners) mE(EE)
      }
    }
    const eX = 2500,
      AX = 5;

    function PX(EE) {
      let {
        label: mE,
        held: XE,
        wide: uE = !1
      } = EE;
      return (0, AE.jsx)("span", {
        className: `brv-key${XE?" brv-key-held":""}${uE?" brv-key-wide":""}`,
        children: mE
      })
    }
    const oX = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function JX(EE) {
      const [mE, XE] = (0, uE.useState)({
        bits: 0,
        presses: []
      });
      return (0, uE.useEffect)((() => {
        let mE = 0,
          uE = "";
        const OE = () => {
          mE = requestAnimationFrame(OE);
          const pE = EE.timeline.toTime(EE.getPositionMs()),
            {
              actions: lE,
              keys: UE
            } = EE.input,
            cE = function(EE, mE) {
              const XE = qE(EE, mE);
              return XE < 0 ? 0 : EE[XE].bits
            }(lE, pE),
            LE = function(EE, mE, XE, uE) {
              const OE = Math.floor(mE / XE) * XE,
                pE = new Map;
              for (let lE = qE(EE, OE + XE); lE >= 0 && EE[lE].atMs >= OE; lE--) {
                const mE = EE[lE];
                if (!mE.down || !mE.inPlay || mE.atMs === OE + XE) continue;
                const uE = {
                    code: mE.code,
                    unbound: DE(mE)
                  },
                  UE = CE(uE),
                  qE = pE.get(UE);
                void 0 === qE ? pE.set(UE, {
                  key: uE,
                  presses: 1
                }) : qE.presses++
              }
              return [...pE].sort(((EE, mE) => IE([EE[0], EE[1].presses], [mE[0], mE[1].presses]))).slice(0, uE).map((EE => {
                let [, {
                  key: mE
                }] = EE;
                return mE
              }))
            }(UE, pE, eX, AX),
            ME = `${cE};${LE.map((EE=>CE(EE))).join(",")}`;
          ME !== uE && (uE = ME, XE({
            bits: cE,
            presses: LE
          }))
        };
        return OE(), () => {
          cancelAnimationFrame(mE)
        }
      }), [EE]), mE
    }

    function TX(EE) {
      let {
        controller: mE,
        labels: XE
      } = EE;
      const {
        bits: uE,
        presses: OE
      } = JX(mE), pE = EE => function(EE, mE) {
        return 0 !== (EE & 1 << lE.indexOf(mE))
      }(uE, EE);
      return (0, AE.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, AE.jsx)("div", {
          className: "brv-input-slot",
          children: OE.map((EE => {
            const mE = LE(EE.code);
            return (0, AE.jsx)("span", {
              className: EE.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: EE.unbound ? XE.unboundKey(mE) : mE
            }, CE(EE))
          }))
        }), (0, AE.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, AE.jsxs)("div", {
            className: "brv-keys",
            children: [(0, AE.jsx)("div", {
              className: "brv-keys-row",
              children: (0, AE.jsx)(PX, {
                label: "W",
                held: pE("forward")
              })
            }), (0, AE.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, AE.jsx)(PX, {
                label: "A",
                held: pE("left")
              }), (0, AE.jsx)(PX, {
                label: "S",
                held: pE("backward")
              }), (0, AE.jsx)(PX, {
                label: "D",
                held: pE("right")
              })]
            }), (0, AE.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, AE.jsx)(PX, {
                label: "Shift",
                held: pE("sprint")
              }), (0, AE.jsx)(PX, {
                label: "Ctrl",
                held: pE("crouch")
              }), (0, AE.jsx)(PX, {
                label: "Space",
                held: pE("jump"),
                wide: !0
              })]
            })]
          }), (0, AE.jsx)("div", {
            className: "brv-mouse",
            children: oX.map((EE => {
              let {
                action: mE,
                className: XE
              } = EE;
              return (0, AE.jsx)("span", {
                className: `${XE}${pE(mE)?" brv-key-held":""}`
              }, mE)
            }))
          })]
        })]
      })
    }
    const yX = {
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
      fps: EE => `${EE} FPS`,
      keys: "Keys",
      unboundKey: EE => `${EE} does nothing here`,
      unboundKeys: EE => `${EE} did nothing`
    };

    function bX(EE) {
      let {
        path: mE
      } = EE;
      return (0, AE.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, AE.jsx)("path", {
          d: mE
        })
      })
    }
    const HX = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function hX(EE) {
      let {
        label: mE,
        onClick: XE,
        children: uE
      } = EE;
      return (0, AE.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: mE,
        "aria-label": mE,
        onClick: XE,
        children: uE
      })
    }

    function jX(EE) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === EE ? document.exitFullscreen() : EE.requestFullscreen()).catch((EE => {
        console.warn("Couldn't toggle fullscreen.", EE)
      }))
    }

    function zX(EE) {
      let {
        data: mE,
        className: XE,
        autoPlay: OE = !1,
        options: pE,
        labels: lE = yX,
        onController: UE
      } = EE;
      const DE = (0, uE.useRef)(null),
        qE = (0, uE.useRef)(null),
        CE = (0, uE.useRef)(pE);
      CE.current = pE;
      const IE = (0, uE.useRef)(OE);
      IE.current = OE;
      const cE = (0, uE.useRef)(UE);
      cE.current = UE;
      const [LE, ME] = (0, uE.useState)(null), [eE, PE] = (0, uE.useState)(null), [JE, TE] = (0, uE.useState)(!0), yE = () => {
        TE((EE => !EE))
      };
      (0, uE.useEffect)((() => {
        var EE;
        ! function(EE) {
          if (null !== EE.getElementById(km)) return;
          const mE = EE.createElement("style");
          mE.id = km, mE.textContent = Zm, EE.head.appendChild(mE)
        }(document);
        const XE = new MX(DE.current, mE, CE.current),
          uE = XE.subscribe(PE);
        return ME(XE), null === (EE = cE.current) || void 0 === EE || EE.call(cE, XE), IE.current && XE.play(), qE.current.focus({
          preventScroll: !0
        }), () => {
          var EE;
          uE(), XE.destroy(), null === (EE = cE.current) || void 0 === EE || EE.call(cE, null)
        }
      }), [mE]);
      const HE = null !== LE && LE.input.inputRecorded,
        hE = null === LE || null === eE ? void 0 : LE.chapters.findLast((EE => LE.timeline.toPosition(EE.startMs) <= eE.positionMs));
      return (0, AE.jsxs)("div", {
        ref: qE,
        className: void 0 === XE ? "brv-player" : `brv-player ${XE}`,
        tabIndex: 0,
        onKeyDown: EE => {
          if (EE.target instanceof HTMLSelectElement) return;
          if (" " === EE.key && EE.target !== EE.currentTarget && EE.target instanceof HTMLButtonElement) return;
          const mE = function(EE) {
            let {
              key: mE,
              shiftKey: XE,
              ctrlKey: uE,
              metaKey: OE,
              altKey: pE
            } = EE;
            if (uE || OE || pE) return null;
            const lE = Number(mE) - 1;
            if (/^[1-9]$/.test(mE) && lE < BE.length) return {
              type: "setSpeed",
              speed: BE[lE]
            };
            switch (mE.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: XE ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: XE ? 1e3 : 5e3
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
                  type: "chapter", direction: XE ? -1 : 1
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
          }(EE);
          null !== mE && null !== LE && null !== eE && (EE.preventDefault(), function(EE, mE, XE, uE) {
            switch (mE.type) {
              case "togglePlay":
                EE.togglePlay();
                break;
              case "seekBy":
                EE.seekBy(mE.deltaMs);
                break;
              case "stepFrame":
                EE.stepFrame(mE.direction);
                break;
              case "setSpeed":
                EE.setSpeed(mE.speed);
                break;
              case "chapter":
                EE.goToChapter(mE.direction);
                break;
              case "toggleSkipInactive":
                EE.setSkipInactive(!XE.skipInactive);
                break;
              case "toggleFullscreen":
                jX(uE.root);
                break;
              case "toggleKeys":
                uE.toggleKeys()
            }
          }(LE, mE, eE, {
            root: EE.currentTarget,
            toggleKeys: yE
          }))
        },
        children: [(0, AE.jsxs)("div", {
          ref: DE,
          className: "brv-viewport",
          onClick: () => {
            null === LE || void 0 === LE || LE.togglePlay()
          },
          children: [null !== eE && null !== eE.notice && (0, AE.jsx)("div", {
            className: "brv-overlay",
            children: lE[eE.notice]
          }), null !== LE && JE && HE && (0, AE.jsx)(TX, {
            controller: LE,
            labels: lE
          })]
        }), null !== LE && null !== eE && (0, AE.jsxs)(AE.Fragment, {
          children: [(0, AE.jsx)(bE, {
            controller: LE,
            frames: LE.frames,
            input: LE.input,
            markers: LE.markers,
            inactiveRanges: LE.inactiveRanges,
            videoGaps: LE.videoGaps,
            labels: lE
          }), LE.chapters.length > 1 && (0, AE.jsx)("div", {
            className: "brv-chapters",
            children: LE.chapters.map((EE => (0, AE.jsxs)("button", {
              type: "button",
              className: EE === hE ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                LE.seekToPosition(LE.timeline.toPosition(EE.startMs))
              },
              children: [EE.label, " \xb7 ", oE(EE.endMs - EE.startMs)]
            }, EE.startMs)))
          }), (0, AE.jsxs)("div", {
            className: "brv-controls",
            children: [(0, AE.jsx)(hX, {
              label: eE.playing ? lE.pause : lE.play,
              onClick: () => {
                LE.togglePlay()
              },
              children: (0, AE.jsx)(bX, {
                path: eE.playing ? HX.pause : HX.play
              })
            }), (0, AE.jsxs)("span", {
              className: "brv-time",
              children: [oE(eE.positionMs), " / ", oE(eE.durationMs)]
            }), (0, AE.jsx)("select", {
              className: "brv-speed",
              value: eE.speed,
              title: `${lE.speed} (1-${BE.length})`,
              "aria-label": lE.speed,
              onChange: EE => {
                LE.setSpeed(Number(EE.target.value))
              },
              children: BE.map((EE => (0, AE.jsxs)("option", {
                value: EE,
                children: [EE, "x"]
              }, EE)))
            }), (0, AE.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": eE.skipInactive,
              title: `${lE.skipInactive} (S)`,
              onClick: () => {
                LE.setSkipInactive(!eE.skipInactive)
              },
              children: [(0, AE.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), lE.skipInactive]
            }), HE && (0, AE.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": JE,
              title: `${lE.keys} (I)`,
              onClick: yE,
              children: [(0, AE.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), lE.keys]
            }), document.fullscreenEnabled && (0, AE.jsx)(hX, {
              label: lE.fullscreen,
              onClick: () => {
                jX(qE.current)
              },
              children: (0, AE.jsx)(bX, {
                path: HX.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var QX = XE(8110);
    const SX = ["bloxd.io", window.location.hostname];

    function iX(EE) {
      let {
        gameAnalyticsId: mE,
        recordingId: XE,
        userContext: OE,
        autoPlay: pE
      } = EE;
      const {
        t: lE
      } = (0, hE.F)(), [UE, DE] = (0, uE.useState)({
        status: "loading"
      }), [qE, CE] = (0, uE.useState)(0), IE = (0, uE.useMemo)((() => function(EE) {
        return {
          play: EE("studio:replayPlay"),
          pause: EE("studio:replayPause"),
          speed: EE("studio:replaySpeed"),
          skipInactive: EE("studio:replaySkipIdle"),
          fullscreen: EE("studio:replayFullscreen"),
          tabHidden: EE("studio:replayTabHidden"),
          videoFailed: EE("studio:replayVideoFailed"),
          nothingToShow: EE("studio:replayNothingToShow"),
          videoGap: EE("studio:replayVideoGap"),
          error: EE("general:error"),
          graphicsCrash: EE("studio:replayMarkerGraphicsCrash"),
          death: EE("studio:replayMarkerDeath"),
          fps: mE => EE("studio:replayFps", {
            fps: mE
          }),
          keys: EE("studio:replayKeys"),
          unboundKey: mE => EE("studio:replayUnboundKey", {
            key: mE
          }),
          unboundKeys: mE => EE("studio:replayUnboundKeys", {
            keys: mE
          })
        }
      }(lE)), [lE]), cE = (0, uE.useMemo)((() => ({
        resourceHosts: SX,
        loadTelemetryChunk: iE.C,
        refreshUrls: async () => (0, iE.v)(await QX.c.getReplay(OE, mE, XE)),
        segmentUrls: {
          load: async EE => (await QX.c.getReplaySegmentUrls(OE, mE, XE, EE, [])).videoSegments,
          maxSequences: RE.d
        },
        telemetryUrls: {
          load: async EE => (await QX.c.getReplaySegmentUrls(OE, mE, XE, [], EE)).telemetrySegments,
          maxSequences: RE.g
        }
      })), [mE, XE]);
      return (0, uE.useEffect)((() => {
        let EE = !1;
        return DE({
          status: "loading"
        }), (0, iE.E)({
          getReplay: () => QX.c.getReplay(OE, mE, XE),
          loadDomEvents: iE.A,
          onPreparing: () => {
            DE({
              status: "preparing"
            })
          },
          wait: EE => new Promise((mE => {
            setTimeout(mE, EE)
          })),
          isCancelled: () => EE
        }).then((mE => {
          if (!EE && null !== mE) {
            const EE = (0, iE.y)(mE.replay, mE.domEvents, (EE => lE("studio:replayVisit", {
              number: EE
            })));
            DE({
              status: "loaded",
              value: EE
            })
          }
        })).catch((mE => {
          console.error("Failed to load studio replay", mE), EE || DE({
            status: "error",
            message: (0, iE.q)(mE, lE("studio:replayLoadFailed"))
          })
        })), () => {
          EE = !0
        }
      }), [mE, XE, qE]), "loading" === UE.status ? (0, AE.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, AE.jsx)(zE.b, {})
      }) : "preparing" === UE.status ? (0, AE.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, AE.jsx)(zE.b, {}), lE("studio:replayPreparing")]
      }) : "error" === UE.status ? (0, AE.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [UE.message, (0, AE.jsx)(QE.V, {
          onClick: () => {
            CE((EE => EE + 1))
          },
          children: lE("general:tryAgain")
        })]
      }) : (0, AE.jsx)(zX, {
        className: "StudioReplayPlayer",
        data: UE.value,
        labels: IE,
        options: cE,
        autoPlay: pE || qE > 0
      })
    }

    function sX(EE) {
      let {
        onPlay: mE
      } = EE;
      const {
        t: XE
      } = (0, hE.F)();
      return (0, AE.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": XE("general:play"),
        onClick: mE,
        children: (0, AE.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, AE.jsx)(SE.d, {
            name: "play"
          })
        })
      })
    }
    var RX = XE(1607);
    const BX = iE.R.replay,
      fX = iE.R.filters,
      KX = iE.R.endedAt,
      gX = {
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
      WX = {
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

    function xX(EE) {
      let {
        item: mE,
        selected: XE,
        onSelect: uE
      } = EE;
      const {
        t: OE
      } = (0, hE.F)(), lE = (0, iE.r)(mE);
      return (0, AE.jsxs)("button", {
        type: "button",
        className: pE()("StudioReplayListItem", {
          StudioReplayListItemSelected: XE
        }),
        onClick: uE,
        children: [(0, AE.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, AE.jsx)("span", {
            children: (0, iE.n)(mE.startedAtMs)
          }), (0, AE.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: oE(mE.inGameDurationMs)
          })]
        }), lE.length > 0 && (0, AE.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: lE.map((EE => (0, AE.jsx)("span", {
            className: pE()("StudioReplayTag", `StudioReplayTag-${EE}`),
            children: OE(WX[EE])
          }, EE)))
        })]
      })
    }

    function NX(EE) {
      let {
        gameAnalyticsId: mE,
        userContext: XE,
        availability: uE
      } = EE;
      const {
        t: OE
      } = (0, hE.F)();
      return "on" === uE ? (0, AE.jsx)(FX, {
        gameAnalyticsId: mE,
        userContext: XE
      }) : "failed" === uE ? (0, AE.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, AE.jsx)(SE.d, {
          name: "face-dizzy"
        }), OE("studio:replaysStartFailed"), (0, AE.jsx)(QE.V, {
          onClick: () => {
            HE.e.startNow()
          },
          children: OE("general:tryAgain")
        })]
      }) : (0, AE.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, AE.jsx)(zE.b, {})
      })
    }

    function FX(EE) {
      var mE, XE;
      let {
        gameAnalyticsId: OE,
        userContext: lE
      } = EE;
      const {
        t: UE
      } = (0, hE.F)(), DE = function(EE, mE) {
        const {
          t: XE
        } = (0, hE.F)(), [OE, pE] = (0, uE.useState)({
          status: "loading"
        });
        return (0, uE.useEffect)((() => {
          let uE = !1;
          return pE({
            status: "loading"
          }), QX.c.listReplays(mE, EE).then((EE => {
            uE || pE({
              status: "loaded",
              value: EE
            })
          })).catch((EE => {
            console.error("Failed to list studio replays", EE), uE || pE({
              status: "error",
              message: (0, iE.q)(EE, XE("studio:replaysLoadFailed"))
            })
          })), () => {
            uE = !0
          }
        }), [EE]), OE
      }(OE, lE), [qE, CE] = (0, jE.l)(), IE = (0, iE.M)(qE.get(fX)), cE = (0, iE.J)(qE.get(KX)), LE = qE.get(BX), ME = "loaded" === DE.status ? (0, iE.e)(DE.value.recordings, IE, cE) : [], eE = "loaded" === DE.status ? (0, iE.T)(DE.value.recordings, ME, LE) : [], PE = null !== (mE = null !== LE && void 0 !== LE ? LE : null === (XE = eE[0]) || void 0 === XE ? void 0 : XE.recordingId) && void 0 !== mE ? mE : null, [oE, JE] = (0, uE.useState)(LE), [TE, yE] = (0, uE.useState)(!1), bE = (0, uE.useRef)(null), HE = (0, uE.useRef)(null !== LE), RE = (0, uE.useRef)(null);

      function BE(EE) {
        EE === oE && EE === PE || (RE.current = null, HE.current = !0, yE(!0), JE(EE), CE((mE => {
          (0, jE.f)(mE, BX, EE)
        }), {
          push: !0
        }))
      }

      function fE(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        PE !== oE && (RE.current = PE), CE((XE => {
          (0, jE.f)(XE, BX, PE), (0, jE.f)(XE, fX, (0, iE.k)(EE)), mE && (0, jE.f)(XE, KX, null)
        }))
      }
      if ((0, uE.useEffect)((() => {
          null !== LE && LE !== RE.current && JE(LE)
        }), [LE]), (0, uE.useEffect)((() => {
          HE.current && null !== bE.current && (HE.current = !1, bE.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [oE, DE.status]), "loading" === DE.status) return (0, AE.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, AE.jsx)(zE.b, {})
      });
      if ("error" === DE.status) return (0, AE.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, AE.jsx)(SE.d, {
          name: "face-dizzy"
        }), DE.message]
      });
      const {
        recordings: KE,
        dailyQuota: gE
      } = DE.value;
      if (0 === KE.length) return (0, AE.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, AE.jsx)(SE.d, {
          name: "video"
        }), UE(0 === gE ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const WE = iE.N.filter((EE => KE.some((mE => (0, iE.H)(mE, EE))))),
        xE = PE !== oE;
      return (0, AE.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, AE.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== cE && (0, AE.jsxs)(QE.V, {
            active: !0,
            onClick: () => {
              fE(IE, !0)
            },
            children: [UE("studio:replaysFilterEndedAt", {
              minutes: (0, sE.y)(cE.minute, cE.orLonger ? cE.minute : 1 / 0)
            }), (0, AE.jsx)(SE.d, {
              name: "xmark"
            })]
          }), WE.map((EE => (0, AE.jsx)(QE.V, {
            active: IE.includes(EE),
            onClick: () => {
              ! function(EE) {
                fE(IE.includes(EE) ? IE.filter((mE => mE !== EE)) : [...IE, EE])
              }(EE)
            },
            children: UE(gX[EE])
          }, EE))), gE > 0 && (0, AE.jsx)("span", {
            className: "StudioReplaysQuota",
            children: UE("studio:replaysQuota", {
              count: gE
            })
          })]
        }), (0, AE.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, AE.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === ME.length && (0, AE.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [UE("studio:replaysNoMatch"), (0, AE.jsx)(QE.V, {
                onClick: () => {
                  fE([], !0)
                },
                children: UE("studio:replaysClearFilters")
              })]
            }), eE.map((EE => (0, AE.jsx)(xX, {
              item: EE,
              selected: EE.recordingId === PE,
              onSelect: () => {
                BE(EE.recordingId)
              }
            }, EE.recordingId)))]
          }), null !== PE && (0, AE.jsxs)(RX.e, {
            level: 2,
            surface: "page",
            ref: bE,
            className: pE()("StudioReplayViewer", {
              StudioReplayViewerWaiting: xE
            }),
            children: [!xE && (0, AE.jsx)(iX, {
              gameAnalyticsId: OE,
              recordingId: PE,
              userContext: lE,
              autoPlay: TE
            }, PE), xE && (0, AE.jsx)(sX, {
              onPlay: () => {
                BE(PE)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);