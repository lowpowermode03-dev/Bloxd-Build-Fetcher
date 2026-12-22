export const id = 335;
export const ids = [335];
export const modules = {
  43959: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => my
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF);
    const ZF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      pF = 3e3;

    function uF(FF) {
      return FF.down && FF.inPlay && !FF.bound
    }

    function HF(FF, LF) {
      let yF = 0,
        EF = FF.length;
      for (; yF < EF;) {
        const VF = yF + EF >> 1;
        FF[VF].atMs <= LF ? yF = VF + 1 : EF = VF
      }
      return yF - 1
    }

    function NF(FF) {
      let {
        code: LF,
        unbound: yF
      } = FF;
      return `${LF}:${yF}`
    }

    function rF(FF, LF) {
      return LF[1] - FF[1] || (FF[0] < LF[0] ? -1 : 1)
    }
    const AF = {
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

    function CF(FF) {
      var LF;
      const yF = AF[FF];
      if (void 0 !== yF) return yF;
      const EF = null !== (LF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== LF ? LF : /^Numpad(.+)$/.exec(FF);
      return null !== EF ? FF.startsWith("Numpad") ? `Num ${EF[1]}` : EF[1] : FF
    }
    const JF = 250,
      GF = 60;
    var eF = yF(1343);
    const bF = 6;

    function vF(FF) {
      const LF = Math.max(0, Math.floor(FF / 1e3)),
        yF = Math.floor(LF / 3600),
        EF = Math.floor(LF % 3600 / 60),
        VF = String(LF % 60).padStart(2, "0");
      return yF > 0 ? `${yF}:${String(EF).padStart(2,"0")}:${VF}` : `${EF}:${VF}`
    }

    function QF(FF, LF) {
      return getComputedStyle(FF).getPropertyValue(LF).trim()
    }

    function MF(FF, LF) {
      switch (FF.kind) {
        case "note":
          return FF.label;
        case "hidden":
          return LF.tabHidden;
        default:
          return LF[FF.kind]
      }
    }

    function wF(FF) {
      let {
        draw: LF,
        className: yF
      } = FF;
      const VF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        const FF = VF.current,
          yF = FF.getContext("2d");
        if (null === LF || null === yF) return;
        const {
          clientWidth: EF,
          clientHeight: UF
        } = FF, ZF = window.devicePixelRatio;
        FF.width = Math.round(EF * ZF), FF.height = Math.round(UF * ZF), yF.setTransform(ZF, 0, 0, ZF, 0, 0), LF(yF, EF, UF, FF)
      }), [LF]), (0, eF.jsx)("canvas", {
        ref: VF,
        className: yF
      })
    }

    function aF(FF) {
      let {
        controller: LF,
        frames: yF,
        input: VF,
        markers: UF,
        inactiveRanges: ZF,
        videoGaps: HF,
        labels: NF
      } = FF;
      const {
        timeline: AF
      } = LF, aF = (0, EF.useRef)(null), [RF, qF] = (0, EF.useState)(0), [gF, fF] = (0, EF.useState)(null), tF = (0, EF.useRef)(null), XF = Math.max(1, AF.durationMs);
      ! function(FF, LF, yF) {
        (0, EF.useEffect)((() => {
          let EF = 0,
            VF = NaN;
          const UF = () => {
            var ZF;
            EF = requestAnimationFrame(UF);
            const pF = (null !== (ZF = LF.current) && void 0 !== ZF ? ZF : FF.getPositionMs()) / Math.max(1, FF.timeline.durationMs) * 100;
            pF !== VF && (VF = pF, yF.current.style.setProperty("--brv-position", `${pF}%`))
          };
          return UF(), () => {
            cancelAnimationFrame(EF)
          }
        }), [FF])
      }(LF, tF, aF), (0, EF.useEffect)((() => {
        const FF = aF.current,
          LF = new ResizeObserver((() => {
            qF(FF.clientWidth)
          }));
        return LF.observe(FF), () => {
          LF.disconnect()
        }
      }), []);
      const kF = (0, EF.useMemo)((() => 0 === RF ? null : function(FF, LF, yF) {
          const EF = Math.max(1, Math.min(yF, Math.floor(LF.durationMs / JF))),
            VF = LF.durationMs / EF,
            UF = new Array(EF).fill(0);
          for (const ZF of FF) LF.contains(ZF.atMs) && UF[Math.min(EF - 1, Math.floor(LF.toPosition(ZF.atMs) / VF))]++;
          return {
            bucketMs: VF,
            fps: UF.map((FF => 0 === FF ? null : 1e3 * FF / VF))
          }
        }(yF, AF, Math.round(RF))), [yF, AF, RF]),
        PF = LF.lowFps,
        nF = (0, EF.useMemo)((() => null === kF ? null : (FF, LF, yF, EF) => {
          ! function(FF, LF, yF, EF, VF, UF) {
            FF.clearRect(0, 0, yF, EF);
            const ZF = yF / LF.fps.length;
            LF.fps.forEach(((LF, yF) => {
              if (null === LF) return;
              const pF = Math.max(1, Math.min(LF, GF) / GF * EF);
              FF.fillStyle = LF < VF ? UF.lowFps : UF.fps, FF.fillRect(yF * ZF, EF - pF, Math.max(1, ZF), pF)
            }))
          }(FF, kF, LF, yF, PF, {
            fps: QF(EF, "--brv-fps"),
            lowFps: QF(EF, "--brv-low-fps")
          })
        }), [kF, PF]),
        IF = (0, EF.useMemo)((() => {
          if (0 === RF || !VF.inputRecorded) return null;
          const FF = function(FF, LF, yF) {
            const EF = Math.max(1, LF.durationMs) / yF,
              VF = new Array(yF).fill(0),
              UF = new Array(yF).fill(0);
            for (const ZF of FF) {
              if (!ZF.down || !LF.contains(ZF.atMs)) continue;
              const FF = Math.min(yF - 1, Math.floor(LF.toPosition(ZF.atMs) / EF));
              VF[FF]++, uF(ZF) && UF[FF]++
            }
            return {
              presses: VF,
              unbound: UF
            }
          }(VF.keys, AF, Math.max(1, Math.round(RF)));
          return (LF, yF, EF, VF) => {
            ! function(FF, LF, yF, EF, VF) {
              FF.clearRect(0, 0, yF, EF);
              const UF = yF / LF.presses.length;
              LF.presses.forEach(((yF, ZF) => {
                if (0 === yF) return;
                const pF = LF.unbound[ZF] > 0;
                FF.globalAlpha = pF ? 1 : Math.min(1, .35 + .15 * yF), FF.fillStyle = pF ? VF.unbound : VF.presses, FF.fillRect(ZF * UF, 0, Math.max(pF ? 2 : 1, UF), EF)
              })), FF.globalAlpha = 1
            }(LF, FF, yF, EF, {
              presses: QF(VF, "--brv-key-press"),
              unbound: QF(VF, "--brv-key-unbound")
            })
          }
        }), [VF, AF, RF]),
        DF = (0, EF.useMemo)((() => function(FF) {
          const LF = [];
          for (const EF of FF) {
            var yF;
            if (!uF(EF)) continue;
            let FF = LF.at(-1);
            (void 0 === FF || EF.atMs - FF.endMs > pF) && (FF = {
              startMs: EF.atMs,
              endMs: EF.atMs,
              counts: new Map
            }, LF.push(FF)), FF.endMs = EF.atMs, FF.counts.set(EF.code, (null !== (yF = FF.counts.get(EF.code)) && void 0 !== yF ? yF : 0) + 1)
          }
          return LF.map((FF => {
            let {
              startMs: LF,
              endMs: yF,
              counts: EF
            } = FF;
            return {
              startMs: LF,
              endMs: yF,
              keys: [...EF].sort(rF)
            }
          }))
        }(VF.keys.filter((FF => AF.contains(FF.atMs))))), [VF.keys, AF]),
        WF = FF => AF.toPosition(FF) / XF * 100,
        KF = FF => WF(FF) / 100 * RF,
        cF = FF => {
          const LF = aF.current.getBoundingClientRect();
          return {
            px: FF - LF.left,
            positionMs: Math.max(0, Math.min(LF.width, FF - LF.left)) / LF.width * XF
          }
        },
        mF = null === gF || 0 === RF ? null : {
          px: gF,
          positionMs: Math.max(0, Math.min(RF, gF)) / RF * XF
        },
        hF = null === mF || null === kF ? null : function(FF, LF) {
          const yF = Math.max(0, Math.min(FF.fps.length - 1, Math.floor(LF / FF.bucketMs))),
            EF = FF.fps[yF];
          return null === EF ? null : Math.round(EF)
        }(kF, mF.positionMs),
        zF = null !== mF && HF.some((FF => mF.px >= KF(FF.startMs) && mF.px < KF(FF.endMs))),
        BF = null === mF ? void 0 : UF.find((FF => {
          var LF;
          return mF.px >= KF(FF.atMs) - bF && mF.px <= KF(null !== (LF = FF.endMs) && void 0 !== LF ? LF : FF.atMs) + bF
        })),
        oF = null === mF ? void 0 : DF.find((FF => mF.px >= KF(FF.startMs) - bF && mF.px <= KF(FF.endMs) + bF));
      return (0, eF.jsxs)("div", {
        ref: aF,
        className: VF.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: FF => {
          FF.currentTarget.setPointerCapture(FF.pointerId);
          const LF = cF(FF.clientX);
          fF(LF.px), tF.current = LF.positionMs
        },
        onPointerMove: FF => {
          const LF = cF(FF.clientX);
          fF(LF.px), null !== tF.current && (tF.current = LF.positionMs)
        },
        onPointerUp: FF => {
          null !== tF.current && (LF.seekToPosition(cF(FF.clientX).positionMs), tF.current = null)
        },
        onPointerCancel: () => {
          tF.current = null, fF(null)
        },
        onPointerLeave: () => {
          fF(null)
        },
        children: [(0, eF.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, eF.jsx)(wF, {
            draw: nF,
            className: "brv-seekbar-canvas"
          }), ZF.map((FF => {
            const LF = WF(FF.startMs);
            return (0, eF.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${LF}%`,
                width: WF(FF.endMs) - LF + "%"
              }
            }, FF.startMs)
          })), HF.map((FF => {
            const LF = WF(FF.startMs);
            return (0, eF.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${LF}%`,
                width: WF(FF.endMs) - LF + "%"
              }
            }, FF.startMs)
          })), (0, eF.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== mF && (0, eF.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: mF.px
            }
          })]
        }), VF.inputRecorded && (0, eF.jsx)(wF, {
          draw: IF,
          className: "brv-seekbar-input"
        }), (0, eF.jsx)("div", {
          className: "brv-seekbar-markers",
          children: UF.map(((FF, LF) => {
            var yF;
            const EF = WF(FF.atMs),
              VF = void 0 !== FF.endMs;
            return (0, eF.jsx)("div", {
              className: `brv-marker brv-marker-${FF.kind}${VF?" brv-marker-range":""}`,
              style: {
                left: `${EF}%`,
                width: VF ? WF(null !== (yF = FF.endMs) && void 0 !== yF ? yF : FF.atMs) - EF + "%" : void 0
              }
            }, LF)
          }))
        }), (0, eF.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== mF && (0, eF.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: mF.px
          },
          children: [vF(mF.positionMs), null !== hF && ` \xb7 ${NF.fps(hF)}`, void 0 !== BF && ` \xb7 ${MF(BF,NF)}`, zF && ` \xb7 ${NF.videoGap}`, void 0 !== oF && ` \xb7 ${NF.unboundKeys((sF=oF.keys,sF.map((FF=>{let[LF,yF]=FF;return yF>1?`${CF(LF)} \xd7${yF}`:CF(LF)})).join(", ")))}`]
        })]
      });
      var sF
    }
    var RF = yF(7233),
      qF = yF(1469),
      gF = yF(7029),
      fF = yF(1945),
      tF = yF(1936),
      XF = yF(1824),
      kF = yF(9566),
      PF = yF(8063),
      nF = yF(8060);
    const IF = [.5, 1, 2, 4, 8, 16];
    var DF = yF(43963);

    function WF(FF) {
      const LF = FF.filter((FF => FF.endMs > FF.startMs)).sort(((FF, LF) => FF.startMs - LF.startMs)),
        yF = [];
      for (const EF of LF) {
        const FF = yF.at(-1);
        void 0 !== FF && EF.startMs <= FF.endMs ? FF.endMs = Math.max(FF.endMs, EF.endMs) : yF.push({
          ...EF
        })
      }
      return yF
    }
    class KF {
      constructor(FF) {
        this.AA = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.AA = WF(FF), this.positionStarts = [];
        let LF = 0;
        for (const yF of this.AA) this.positionStarts.push(LF), LF += yF.endMs - yF.startMs;
        this.durationMs = LF
      }
      get startMs() {
        var FF, LF;
        return null !== (FF = null === (LF = this.AA[0]) || void 0 === LF ? void 0 : LF.startMs) && void 0 !== FF ? FF : 0
      }
      get endMs() {
        var FF, LF;
        return null !== (FF = null === (LF = this.AA.at(-1)) || void 0 === LF ? void 0 : LF.endMs) && void 0 !== FF ? FF : 0
      }
      toPosition(FF) {
        for (let LF = 0; LF < this.AA.length; LF++) {
          const yF = this.AA[LF];
          if (FF < yF.endMs) return this.positionStarts[LF] + Math.max(0, FF - yF.startMs)
        }
        return this.durationMs
      }
      toTime(FF) {
        const LF = Math.max(0, Math.min(this.durationMs, FF));
        for (let yF = this.AA.length - 1; yF >= 0; yF--)
          if (LF >= this.positionStarts[yF]) return this.AA[yF].startMs + (LF - this.positionStarts[yF]);
        return this.startMs
      }
      contains(FF) {
        return this.AA.some((LF => FF >= LF.startMs && FF < LF.endMs))
      }
      nextPlayableTime(FF) {
        for (const LF of this.AA) {
          if (FF < LF.startMs) return LF.startMs;
          if (FF < LF.endMs) return FF
        }
        return null
      }
    }

    function cF(FF) {
      return [...FF].sort(((FF, LF) => FF.startMs - LF.startMs))
    }

    function mF(FF, LF) {
      let yF = 1 / 0,
        EF = -1 / 0;
      const VF = FF => {
        yF = Math.min(yF, FF), EF = Math.max(EF, FF)
      };
      for (const UF of [...FF.videoSegments, ...FF.telemetryChunks]) VF(UF.startMs), VF(UF.endMs);
      for (const UF of FF.domEvents) VF(LF.toEpoch(UF.timestamp));
      return yF < EF ? {
        startMs: yF,
        endMs: EF
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class hF {
      constructor(FF, LF) {
        this.wallNowMs = LF, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = FF, this.anchorWallMs = LF()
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
      timeAtWall(FF) {
        return this.playingState ? this.anchorTimeMs + (FF - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(FF) {
        this.anchorTimeMs = FF, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(FF) {
        this.reanchor(), this.speedState = FF
      }
      reanchor() {
        const FF = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(FF), this.anchorWallMs = FF
      }
    }
    const zF = "bloxd-clock";
    class BF {
      constructor(FF) {
        this.samples = void 0, this.samples = [];
        for (const yF of FF) {
          var LF;
          const FF = yF.data;
          yF.type === DF.d.Custom && (null === FF || void 0 === FF ? void 0 : FF.tag) === zF && "number" === typeof(null === (LF = FF.payload) || void 0 === LF ? void 0 : LF.epochMs) && this.samples.push({
            domMs: yF.timestamp,
            offsetMs: FF.payload.epochMs - yF.timestamp
          })
        }
        this.samples.sort(((FF, LF) => FF.domMs - LF.domMs))
      }
      toEpoch(FF) {
        return FF + this.offsetAtDom(FF)
      }
      toDom(FF) {
        return FF - this.offsetAtDom(FF)
      }
      offsetAtDom(FF) {
        var LF, yF;
        let EF = 0,
          VF = this.samples.length - 1;
        for (; EF < VF;) {
          const LF = Math.ceil((EF + VF) / 2);
          this.samples[LF].domMs <= FF ? EF = LF : VF = LF - 1
        }
        return null !== (LF = null === (yF = this.samples[EF]) || void 0 === yF ? void 0 : yF.offsetMs) && void 0 !== LF ? LF : 0
      }
    }
    const oF = new Set([DF.e.MouseMove, DF.e.MouseInteraction, DF.e.Scroll, DF.e.Input, DF.e.TouchMove, DF.e.Drag]),
      sF = "bloxd-active",
      SF = "player_death",
      lF = "error",
      OF = {
        $exception: "error",
        [lF]: "error",
        death: "death",
        [SF]: "death"
      };

    function jF(FF, LF, yF) {
      return function(FF, LF) {
        const yF = [];
        for (const EF of FF) {
          let FF = EF.startMs;
          for (const VF of LF) VF.endMs <= FF || VF.startMs >= EF.endMs || (VF.startMs > FF && yF.push({
            startMs: FF,
            endMs: VF.startMs
          }), FF = Math.max(FF, VF.endMs));
          FF < EF.endMs && yF.push({
            startMs: FF,
            endMs: EF.endMs
          })
        }
        return yF
      }(function(FF) {
        const LF = [];
        for (const yF of FF) {
          const FF = LF.at(-1);
          void 0 !== FF && yF.atMs - FF.endMs <= 5e3 ? FF.endMs = yF.atMs : LF.push({
            startMs: yF.atMs,
            endMs: yF.atMs
          })
        }
        return LF
      }(FF), WF([...LF, ...yF])).filter((FF => FF.endMs - FF.startMs >= 1e3))
    }

    function YF(FF) {
      var LF, yF, EF;
      return FF.type === DF.d.IncrementalSnapshot ? oF.has(null !== (yF = null === (EF = FF.data) || void 0 === EF ? void 0 : EF.source) && void 0 !== yF ? yF : -1) : FF.type === DF.d.Custom && (null === (LF = FF.data) || void 0 === LF ? void 0 : LF.tag) === sF
    }
    const xF = {
        [DF.h.MouseDown]: "mouse",
        [DF.h.TouchStart]: "touch"
      },
      TF = {
        [DF.h.MouseUp]: "mouse",
        [DF.h.TouchEnd]: "touch",
        [DF.h.TouchCancel]: "touch"
      };

    function iF(FF) {
      var LF, yF;
      const EF = FF.data;
      if (FF.type !== DF.d.IncrementalSnapshot || (null === EF || void 0 === EF ? void 0 : EF.source) !== DF.e.MouseInteraction) return null;
      const VF = xF[null !== (LF = EF.type) && void 0 !== LF ? LF : -1],
        UF = null !== VF && void 0 !== VF ? VF : TF[null !== (yF = EF.type) && void 0 !== yF ? yF : -1];
      return void 0 === UF ? null : {
        kind: 1 === EF.pointerType ? "touch" : UF,
        change: void 0 === VF ? -1 : 1
      }
    }

    function dF(FF) {
      var LF;
      return FF.type === DF.d.IncrementalSnapshot && (null === (LF = FF.data) || void 0 === LF ? void 0 : LF.source) === DF.e.Scroll
    }

    function FL(FF, LF, yF) {
      const EF = [],
        VF = {},
        UF = (FF, LF) => {
          const yF = VF[FF];
          void 0 !== yF && (EF.push({
            startMs: yF.sinceMs,
            endMs: Math.min(LF, yF.sinceMs + 6e4)
          }), delete VF[FF])
        };
      let ZF = 0;
      const pF = FF => {
        for (; ZF < yF.length && yF[ZF].startMs <= FF; ZF++) UF("mouse", yF[ZF].startMs), UF("touch", yF[ZF].startMs)
      };
      for (const uF of FF) {
        const FF = LF.toEpoch(uF.timestamp);
        pF(FF);
        for (const LF of ["mouse", "touch"]) void 0 !== VF[LF] && FF - VF[LF].sinceMs > 6e4 && UF(LF, FF);
        if (dF(uF)) UF("touch", FF);
        else {
          const LF = iF(uF),
            yF = null === LF ? void 0 : VF[LF.kind];
          1 === (null === LF || void 0 === LF ? void 0 : LF.change) && void 0 === yF ? VF[LF.kind] = {
            count: 1,
            sinceMs: FF
          } : null !== LF && void 0 !== yF && (yF.count += LF.change, 0 === yF.count && UF(LF.kind, FF))
        }
        YF(uF) && EF.push({
          startMs: FF,
          endMs: FF
        })
      }
      return pF(1 / 0), UF("mouse", 1 / 0), UF("touch", 1 / 0), EF.sort(((FF, LF) => FF.startMs - LF.startMs))
    }

    function LL(FF, LF) {
      const yF = [];
      for (const ZF of FF)
        if (ZF.type === DF.d.Custom) {
          var EF;
          const FF = null === (EF = ZF.data) || void 0 === EF ? void 0 : EF.tag,
            VF = void 0 === FF ? void 0 : OF[FF];
          void 0 !== VF && yF.push({
            kind: VF,
            atMs: LF.toEpoch(ZF.timestamp)
          })
        } else if (ZF.type === DF.d.Plugin) {
        var VF, UF;
        const FF = ZF.data;
        "rrweb/console@1" !== (null === FF || void 0 === FF ? void 0 : FF.plugin) || "error" !== (null === (VF = FF.payload) || void 0 === VF ? void 0 : VF.level) && "assert" !== (null === (UF = FF.payload) || void 0 === UF ? void 0 : UF.level) || yF.push({
          kind: "error",
          atMs: LF.toEpoch(ZF.timestamp)
        })
      }
      return yF
    }
    const yL = 3e6;
    class EL {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yL;
        this.fetchUrls = FF, this.onUrls = LF, this.wallNowMs = yF, this.refreshableAfterMs = EF, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = yF()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const FF = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        FF > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), FF) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(FF) {
        this.inFlight = !0;
        const LF = this.wallNowMs();
        this.lastRefreshWallMs = LF;
        let yF = !1;
        FF().then((FF => {
          this.destroyed || (this.urlsFetchedAtWallMs = LF, this.onUrls(FF))
        })).catch((FF => {
          console.error("Failed to refresh the replay's URLs.", FF), yF = !0
        })).finally((() => {
          this.inFlight = !1, yF && this.request()
        }))
      }
    }
    class VL {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yL;
        this.source = FF, this.description = LF, this.wallNowMs = yF, this.refreshableAfterMs = EF, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(FF) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const LF = this.wallNowMs();
        for (const yF of FF) this.entries.set(yF.sequence, {
          urls: yF,
          fetchedAtWallMs: LF
        })
      }
      get(FF) {
        const LF = this.getFresh(FF);
        return null !== LF ? LF : null === this.source || this.unavailable.has(FF) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(FF) {
        return null === this.getFresh(FF) && !this.unavailable.has(FF)
      }
      request(FF) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const LF = FF.filter((FF => this.needs(FF)));
        LF.length > 0 && this.fetch(this.source, LF.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(FF) {
        const LF = this.entries.get(FF);
        return void 0 === LF ? null : null === this.source || this.wallNowMs() - LF.fetchedAtWallMs < this.refreshableAfterMs ? LF.urls : null
      }
      fetch(FF, LF) {
        this.inFlight = !0;
        const yF = this.wallNowMs();
        FF.load(LF).then((FF => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const EF = new Set;
          for (const LF of FF) this.entries.set(LF.sequence, {
            urls: LF,
            fetchedAtWallMs: yF
          }), EF.add(LF.sequence);
          for (const yF of LF) EF.has(yF) || (console.warn(`Replay sequence ${yF} has no ${this.description}.`), this.unavailable.add(yF))
        })).catch((FF => {
          console.error(`Failed to fetch the replay's ${this.description}.`, FF), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class UL {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          ZF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : yL;
        this.load = LF, this.onLoaded = yF, this.onFailed = EF, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = ZL([]), this.hidden = [], this.destroyed = !1, this.chunks = [...FF].sort(((FF, LF) => FF.startMs - LF.startMs)).map((FF => ({
          chunk: FF,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new VL(VF, "telemetry URLs", UF, ZF), this.urls.reset(HL(FF))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((FF => "loaded" === FF.status)).length
      }
      update(FF, LF, yF) {
        if (null === this.load || this.destroyed) return;
        const EF = LF.toPosition(FF),
          VF = LF.toTime(EF - 1e4),
          UF = LF.toTime(EF + 6e4 * Math.max(1, yF)),
          ZF = LF.toTime(EF + 12e4 * Math.max(1, yF)),
          pF = this.chunks.filter((FF => "idle" === FF.status && FF.chunk.endMs >= VF && FF.chunk.startMs <= ZF)).sort(((LF, yF) => NL(FF, LF.chunk) - NL(FF, yF.chunk)));
        this.urls.request(pF.flatMap((FF => {
          var LF;
          let {
            chunk: yF
          } = FF;
          return null !== (LF = yF.sequence) && void 0 !== LF ? LF : []
        })));
        for (const uF of pF) {
          if (this.loading >= 3) return;
          const FF = uF.chunk.startMs <= UF ? this.getUrl(uF.chunk) : null;
          null !== FF && this.startLoad(uF, FF, this.load)
        }
      }
      replaceUrls(FF) {
        this.urls.reset(HL(FF));
        for (const LF of this.chunks) {
          const yF = FF.find((FF => FF.startMs === LF.chunk.startMs && FF.endMs === LF.chunk.endMs));
          void 0 !== yF && (LF.chunk = yF, "failed" === LF.status && (LF.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(FF) {
        var LF;
        if (void 0 === FF.sequence) return null !== (LF = FF.url) && void 0 !== LF ? LF : null;
        const yF = this.urls.get(FF.sequence);
        return "string" === typeof yF ? null : yF.url
      }
      startLoad(FF, LF, yF) {
        FF.status = "loading", FF.attempts++, this.loading++, yF(LF).then((LF => {
          this.destroyed || (FF.status = "loaded", FF.telemetry = LF, this.merge(), this.onLoaded())
        })).catch((LF => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${FF.chunk.startMs}-${FF.chunk.endMs}.`, LF), FF.status = FF.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const FF = function(FF) {
          const LF = [];
          let yF = !1;
          for (const EF of FF) {
            const FF = LF.at(-1);
            if (null === EF.telemetry) {
              yF = !1;
              continue
            }
            const VF = pL(EF.telemetry, EF.chunk);
            void 0 !== FF && yF && EF.chunk.startMs <= FF.endMs + 1e3 ? (FF.telemetry.push(VF), FF.endMs = EF.chunk.endMs) : (LF.push({
              telemetry: [VF],
              endMs: EF.chunk.endMs
            }), yF = !0)
          }
          return LF.map((FF => ({
            telemetry: uL(ZL(FF.telemetry), FF.endMs),
            endMs: FF.endMs
          })))
        }(this.chunks);
        this.merged = ZL(FF.map((FF => FF.telemetry))), this.hidden = FF.flatMap((FF => function(FF, LF) {
          const yF = [];
          let EF = null;
          for (const {
              atMs: VF,
              event: UF
            }
            of FF.events) "hidden" === UF && null === EF ? EF = VF : "visible" === UF && null !== EF && (yF.push({
            startMs: EF,
            endMs: VF
          }), EF = null);
          return null !== EF && yF.push({
            startMs: EF,
            endMs: LF
          }), WF(yF)
        }(FF.telemetry, FF.endMs)))
      }
    }

    function ZL(FF) {
      return {
        inputRecorded: FF.some((FF => FF.keys.length > 0)),
        frames: FF.flatMap((FF => FF.frames)),
        states: FF.flatMap((FF => FF.states)),
        events: FF.flatMap((FF => FF.events)),
        actions: FF.flatMap((FF => FF.actions)),
        keys: FF.flatMap((FF => FF.keys))
      }
    }

    function pL(FF, LF) {
      const {
        actions: yF
      } = FF;
      return !FF.inputRecorded || yF.length > 0 && yF[0].atMs <= LF.startMs + 1 ? FF : {
        ...FF,
        actions: [{
          atMs: LF.startMs,
          bits: 0
        }, ...yF]
      }
    }

    function uL(FF, LF) {
      const yF = FF.actions.at(-1);
      return void 0 === yF || 0 === yF.bits ? FF : {
        ...FF,
        actions: [...FF.actions, {
          atMs: LF,
          bits: 0
        }]
      }
    }

    function HL(FF) {
      return FF.flatMap((FF => {
        let {
          sequence: LF,
          url: yF
        } = FF;
        return void 0 === LF || void 0 === yF ? [] : [{
          sequence: LF,
          url: yF
        }]
      }))
    }

    function NL(FF, LF) {
      return FF < LF.startMs ? LF.startMs - FF : FF > LF.endMs ? 2 * (FF - LF.endMs) : 0
    }
    class rL {
      constructor(FF, LF, yF, EF) {
        this.data = FF, this.domClock = LF, this.timeline = yF, this.options = EF, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new UL(FF.telemetryChunks, EF.loadTelemetryChunk, (() => {
          this.rebuild()
        }), EF.onTelemetryFailed, EF.telemetryUrls), this.rebuild()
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
      update(FF, LF) {
        this.telemetry.update(FF, this.timeline, LF)
      }
      replaceTelemetryUrls(FF) {
        this.telemetry.replaceUrls(FF)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(FF) {
        return this.telemetry.hiddenRanges.some(AL(FF))
      }
      isVideoGapAt(FF) {
        return this.videoGapRanges.some(AL(FF))
      }
      rebuild() {
        const FF = this.telemetry.telemetry,
          LF = this.telemetry.hiddenRanges;
        var yF, EF;
        this.videoGapRanges = jF(FF.frames, this.data.videoSegments, LF), null !== this.activity && (yF = this.activity.hidden, EF = LF, yF.length === EF.length && yF.every(((FF, LF) => FF.startMs === EF[LF].startMs && FF.endMs === EF[LF].endMs))) || (this.activity = {
          hidden: LF,
          AA: FL(this.data.domEvents, this.domClock, LF)
        }), this.inactiveRangeList = function(FF, LF, yF, EF) {
          const VF = [...LF];
          if (FF.length > 0) {
            let LF = yF.startMs;
            for (const UF of [...FF, {
                startMs: yF.endMs,
                endMs: yF.endMs
              }]) {
              const FF = UF.startMs - 1e3;
              FF - LF >= EF && VF.push({
                startMs: LF,
                endMs: FF
              }), LF = Math.max(LF, UF.endMs)
            }
          }
          return WF(VF).filter((FF => FF.endMs - FF.startMs >= EF))
        }(this.activity.AA, LF, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(FF) {
          const {
            timeline: LF
          } = FF;
          return [...LL(FF.domEvents, FF.domClock), ...FF.telemetry.events.filter((FF => {
            let {
              event: LF
            } = FF;
            return "contextLost" === LF
          })).map((FF => {
            let {
              atMs: LF
            } = FF;
            return {
              kind: "graphicsCrash",
              atMs: LF
            }
          })), ...FF.hidden.map((FF => ({
            kind: "hidden",
            atMs: FF.startMs,
            endMs: FF.endMs
          }))), ...FF.extraMarkers].filter((FF => FF.atMs >= LF.startMs && FF.atMs <= LF.endMs && (LF.contains(FF.atMs) || LF.contains(FF.atMs - 1)))).sort(((FF, LF) => FF.atMs - LF.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: FF,
          extraMarkers: this.data.markers,
          hidden: LF,
          timeline: this.timeline
        })
      }
    }

    function AL(FF) {
      return LF => FF >= LF.startMs && FF < LF.endMs
    }
    class CL {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (FF, LF, yF) => {
            let {
              replayer: EF
            } = yF;
            this.record(FF), LF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(EF)
            })))
          }
        }
      }
      settle(FF) {
        const LF = FF.iframe.contentDocument;
        if (null === LF || void 0 === LF || !LF.documentElement.classList.contains("rrweb-paused")) return;
        const yF = FF.getMetaData().startTime + FF.getCurrentTime();
        ! function(FF, LF, yF, EF) {
          for (const VF of FF) {
            const FF = VF.effect,
              UF = yF.get(LF.getId(FF.target)),
              ZF = void 0 === UF ? 1 / 0 : EF - UF,
              pF = Math.min(Math.max(ZF, Number(VF.currentTime)), Number(FF.getComputedTiming().endTime));
            Number.isFinite(pF) && (VF.currentTime = pF)
          }
        }(LF.getAnimations(), FF.getMirror(), this.addedAt, yF)
      }
      record(FF) {
        if (FF.type === DF.d.FullSnapshot) this.addedAt.clear();
        else if (FF.type === DF.d.IncrementalSnapshot && FF.data.source === DF.e.Mutation) {
          for (const {
              id: LF
            }
            of FF.data.removes) this.addedAt.delete(LF);
          for (const {
              node: LF
            }
            of FF.data.adds) this.addedAt.set(LF.id, FF.timestamp)
        }
      }
    }
    const JL = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      GL = new Set(["srcset", "imagesrcset"]),
      eL = new Set(["to", "from", "by", "values"]),
      bL = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      vL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      QL = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      ML = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      wL = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      aL = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      RL = /^data:image\/(?!svg)/i,
      qL = "about:invalid";

    function gL(FF, LF) {
      let {
        hosts: yF
      } = LF, EF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const VF = FF.trim();
      if (/[\\\u0000-\u001f]/.test(VF)) return !1;
      if (!aL.test(VF)) return !0;
      let UF;
      try {
        UF = new URL(VF.startsWith("//") ? `https:${VF}` : VF)
      } catch {
        return !1
      }
      return "data:" === UF.protocol ? EF ? "text/css" !== VF.slice(5).split(/[,;]/)[0].trim().toLowerCase() : RL.test(VF) : "blob:" === UF.protocol || ("http:" === UF.protocol || "https:" === UF.protocol) && yF.some((FF => UF.hostname === FF || UF.hostname.endsWith(`.${FF}`)))
    }

    function fL(FF, LF) {
      return FF.replace(vL, (function(FF) {
        for (var yF = arguments.length, EF = new Array(yF > 1 ? yF - 1 : 0), VF = 1; VF < yF; VF++) EF[VF - 1] = arguments[VF];
        if (gL(EF.slice(0, 7).find((FF => "string" === typeof FF)), LF, !0)) return FF;
        const UF = FF.slice(0, 4).toLowerCase();
        return "url(" === UF ? `url("${qL}")` : "@imp" === UF ? `@import "${qL}"` : `"${qL}"`
      }))
    }

    function tL(FF) {
      return wL.test(FF.replace(vL, '""'))
    }

    function XL(FF) {
      let LF = "between";
      for (let yF = 0; yF < FF.length; yF++) {
        const EF = FF[yF];
        if ("/" === EF && "*" === FF[yF + 1]) {
          if (yF = FF.indexOf("*/", yF + 2), -1 === yF) return "open";
          yF++, LF = "between"
        } else if ('"' === EF || "'" === EF) {
          for (yF++; yF < FF.length && FF[yF] !== EF && !/[\n\r\f]/.test(FF[yF]); yF++) "\\" === FF[yF] && yF++;
          if (yF >= FF.length) return "open";
          LF = "token"
        } else "\\" === EF ? (yF++, LF = "token") : ";" === EF || "{" === EF || "}" === EF ? LF = "between" : /\s/.test(EF) || (LF = "token")
      }
      return LF
    }

    function kL(FF, LF) {
      const yF = fL(FF, LF);
      if (tL(yF) || "open" === XL(yF)) return "";
      if (!yF.includes("\\")) return yF;
      const EF = function(FF) {
        return FF.replace(ML, ((FF, LF, yF) => void 0 !== LF ? String.fromCodePoint(Math.min(parseInt(LF, 16), 1114111)) : null !== yF && void 0 !== yF ? yF : ""))
      }(yF);
      return fL(EF, LF) !== EF || tL(EF) ? "" : yF
    }

    function PL(FF, LF) {
      const yF = QL.test(FF) ? kL(FF, LF) : FF;
      return yF.split("/* rr_split */").every((FF => "between" === XL(FF))) ? yF : ""
    }

    function nL(FF, LF, yF) {
      if ("string" === typeof LF) {
        const EF = FF.toLowerCase();
        if (bL.has(EF)) return null;
        if (GL.has(EF)) return function(FF, LF) {
          return FF.split(",").every((FF => {
            const yF = FF.trim().split(/\s+/)[0];
            return void 0 === yF || "" === yF || gL(yF, LF)
          }))
        }(LF, yF) ? LF : null;
        if (eL.has(EF)) {
          return LF.split(";").every((FF => gL(FF, yF))) ? nL("", LF, yF) : null
        }
        return JL.has(EF) ? gL(LF, yF) ? LF : null : "_csstext" === EF ? PL(LF, yF) : QL.test(LF) ? kL(LF, yF) : LF
      }
      if (Array.isArray(LF)) return LF.map((FF => nL("", FF, yF)));
      if (null !== LF && "object" === typeof LF) {
        const EF = "style" === FF.toLowerCase(),
          VF = {};
        for (const [FF, ZF] of Object.entries(LF)) VF[FF] = nL(EF ? "" : FF, ZF, yF);
        const {
          id: UF
        } = VF;
        if ("number" === typeof UF && yF.styleTextIds.has(UF))
          for (const FF of ["textContent", "value"]) {
            const LF = VF[FF];
            "string" === typeof LF && (VF[FF] = PL(LF, yF))
          }
        return VF
      }
      return LF
    }

    function IL(FF, LF) {
      const yF = (FF, EF) => {
        if (null === FF || "object" !== typeof FF) return;
        const VF = FF;
        if (LF(VF, EF), Array.isArray(VF.childNodes))
          for (const LF of VF.childNodes) yF(LF, VF.id)
      };
      for (const EF of FF) {
        const FF = EF.data;
        if (EF.type === DF.d.FullSnapshot) yF(null === FF || void 0 === FF ? void 0 : FF.node, null);
        else if (EF.type === DF.d.IncrementalSnapshot && Array.isArray(null === FF || void 0 === FF ? void 0 : FF.adds))
          for (const LF of FF.adds) yF(null === LF || void 0 === LF ? void 0 : LF.node, null === LF || void 0 === LF ? void 0 : LF.parentId)
      }
    }

    function DL(FF) {
      const LF = new Set,
        yF = [];
      IL(FF, ((FF, EF) => {
        let {
          id: VF,
          tagName: UF
        } = FF;
        "number" === typeof VF && ("string" === typeof UF && "style" === UF.toLowerCase() && LF.add(VF), yF.push({
          id: VF,
          parentId: EF
        }))
      }));
      const EF = new Set;
      for (const {
          id: VF,
          parentId: UF
        }
        of yF) "number" === typeof UF && LF.has(UF) && EF.add(VF);
      return EF
    }
    const WL = {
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
      KL = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      cL = "(min-width: 0px)",
      mL = "(not (min-width: 0px))",
      hL = /@media\b[^{;]*/gi,
      zL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      BL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      oL = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function sL(FF) {
      const LF = FF.attributes,
        yF = null === LF || void 0 === LF ? void 0 : LF.rel,
        EF = null === LF || void 0 === LF ? void 0 : LF.href;
      return "link" === FF.tagName && "string" === typeof yF && yF.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof EF ? EF : null
    }

    function SL(FF) {
      const LF = new Map;
      IL(FF, (FF => {
        const yF = sL(FF);
        null !== yF && LF.set(FF.id, yF)
      }));
      const yF = new Map;
      for (const VF of FF) {
        const FF = VF.data;
        if (VF.type === DF.d.IncrementalSnapshot && (null === FF || void 0 === FF ? void 0 : FF.source) === DF.e.Mutation)
          for (const VF of null !== (EF = FF.attributes) && void 0 !== EF ? EF : []) {
            var EF;
            const FF = VF.attributes._cssText,
              UF = LF.get(VF.id);
            "string" !== typeof FF || void 0 === UF || yF.has(UF) || yF.set(UF, FF)
          }
      }
      return yF
    }

    function lL(FF, LF, yF) {
      var EF;
      if ("string" === typeof FF) {
        if (!LF) return FF;
        const EF = function(FF) {
          return FF.replace(BL, "$1-webkit-mask-clip: $3; $2")
        }(FF);
        return null === yF.pointer ? EF : function(FF, LF) {
          return FF.replace(hL, (FF => FF.replace(zL, ((FF, yF, EF) => {
            const VF = yF.toLowerCase(),
              UF = WL[LF][VF];
            if (void 0 === EF) return "none" === UF ? mL : cL;
            const ZF = EF.toLowerCase();
            return KL[VF].includes(ZF) ? ZF === UF ? cL : mL : FF
          }))))
        }(EF, yF.pointer)
      }
      if (Array.isArray(FF)) {
        let LF = !1;
        const EF = FF.map((FF => {
          const EF = lL(FF, !1, yF);
          return LF ||= EF !== FF, EF
        }));
        return LF ? EF : FF
      }
      if (null === FF || "object" !== typeof FF) return FF;
      const VF = function(FF, LF) {
          const yF = FF.attributes,
            EF = sL(FF),
            VF = null !== EF && void 0 === (null === yF || void 0 === yF ? void 0 : yF._cssText) ? LF.sheets.get(EF) : void 0;
          return void 0 === VF ? FF : {
            ...FF,
            attributes: {
              ...yF,
              _cssText: VF
            }
          }
        }(FF, yF),
        {
          id: UF
        } = VF,
        ZF = "number" === typeof UF && yF.styleTextIds.has(UF);
      let pF = null;
      for (const [uF, HF] of Object.entries(VF)) {
        const FF = lL(HF, oL.has(uF) || ZF && ("textContent" === uF || "value" === uF), yF);
        FF !== HF && (pF ??= {
          ...VF
        }, pF[uF] = FF)
      }
      return null !== (EF = pF) && void 0 !== EF ? EF : VF
    }
    const OL = "brv-styles",
      jL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      YL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${jL.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class xL {
      static create(FF, LF, yF, EF, VF, UF, ZF, pF) {
        if (!LF.some((FF => FF.type === DF.d.FullSnapshot))) return null;
        const uF = function(FF, LF) {
          const yF = {
            sheets: SL(FF),
            styleTextIds: DL(FF),
            pointer: LF
          };
          return FF.map((FF => {
            if (FF.type !== DF.d.FullSnapshot && FF.type !== DF.d.IncrementalSnapshot) return FF;
            const LF = lL(FF.data, !1, yF);
            return LF === FF.data ? FF : {
              ...FF,
              data: LF
            }
          }))
        }(function(FF, LF) {
          const yF = {
            hosts: LF,
            styleTextIds: DL(FF)
          };
          return FF.map((FF => FF.type === DF.d.Meta ? FF : {
            ...FF,
            data: nL("data", FF.data, yF)
          }))
        }(LF, UF), yF);
        return new xL(FF, uF, EF, VF, ZF, pF)
      }
      constructor(FF, LF, yF, EF, VF, UF) {
        var ZF, pF, uF, HF;
        this.domClock = yF, this.canvasSelectors = EF, this.videoLayer = VF, this.replayer = void 0, this.pausedAnimations = new CL, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (ZF = null === (pF = LF[0]) || void 0 === pF ? void 0 : pF.timestamp) && void 0 !== ZF ? ZF : 0, this.lastDomMs = null !== (uF = null === (HF = LF.at(-1)) || void 0 === HF ? void 0 : HF.timestamp) && void 0 !== uF ? uF : 0, this.replayer = new DF.i(LF, {
          root: FF,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: jL
        }), this.replayer.on("resize", (FF => {
          const {
            width: LF,
            height: yF
          } = FF;
          UF({
            width: LF,
            height: yF
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(FF, LF) {
        const yF = this.domOffsetAt(FF);
        LF ? this.replayer.play(yF) : this.replayer.pause(yF), this.lastDomCheckMs = performance.now()
      }
      update(FF, LF, yF) {
        yF - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = yF, this.placeVideoOverCanvas()), LF && yF - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = yF, this.checkDrift(FF))
      }
      setSpeed(FF) {
        this.replayer.setConfig({
          speed: FF
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(FF) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(FF)) - this.firstDomMs)
      }
      checkDrift(FF) {
        const LF = this.domOffsetAt(FF);
        LF >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - LF) > 400 && this.replayer.play(LF)
      }
      placeVideoOverCanvas() {
        const FF = this.replayer.iframe.contentDocument,
          LF = null === FF ? null : function(FF, LF) {
            for (const yF of LF) {
              const LF = FF.querySelector(yF);
              if (null !== LF) return LF
            }
            return null
          }(FF, this.canvasSelectors),
          yF = this.videoLayer.element;
        null !== LF ? (yF.previousSibling !== LF && LF.after(yF), yF.style.display = "", yF.style.left = `${LF.offsetLeft}px`, yF.style.top = `${LF.offsetTop}px`, yF.style.width = `${LF.offsetWidth}px`, yF.style.height = `${LF.offsetHeight}px`) : yF.style.display = "none"
      }
    }
    const TL = {
      width: 1280,
      height: 720
    };
    class iL {
      constructor(FF, LF) {
        this.root = FF, this.onViewportChanged = LF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(FF)
      }
      setViewport(FF) {
        var LF;
        null === FF || FF.width <= 0 || FF.height <= 0 || FF.width === (null === (LF = this.viewport) || void 0 === LF ? void 0 : LF.width) && FF.height === this.viewport.height || (this.viewport = FF, this.element.style.width = `${FF.width}px`, this.element.style.height = `${FF.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var FF;
        const LF = null !== (FF = this.viewport) && void 0 !== FF ? FF : TL,
          yF = this.root.getBoundingClientRect(),
          EF = Math.min(yF.width / LF.width, yF.height / LF.height),
          VF = (yF.width - LF.width * EF) / 2,
          UF = (yF.height - LF.height * EF) / 2;
        this.element.style.transform = `translate(${VF}px, ${UF}px) scale(${EF})`
      }
    }
    class dL {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yL;
        this.urls = void 0, this.urls = new VL(FF, "video URLs", LF, yF)
      }
      reset(FF) {
        this.urls.reset(FF.flatMap((FF => {
          var LF;
          return null !== (LF = function(FF) {
            return "url" in FF ? null === FF.url ? null : {
              sequence: FF.sequence,
              url: FF.url
            } : void 0 === FF.partUrls ? null : {
              sequence: FF.sequence,
              partUrls: FF.partUrls
            }
          }(FF)) && void 0 !== LF ? LF : []
        })))
      }
      get(FF) {
        return this.urls.get(FF)
      }
      update(FF, LF, yF) {
        this.urls.request(function(FF, LF, yF, EF) {
          return FF.filter((FF => FF.endMs > LF && FF.startMs < LF + yF && EF(FF.sequence))).map((FF => FF.sequence))
        }(FF, LF, 12e4 * Math.max(1, yF), (FF => this.urls.needs(FF))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Fy(FF, LF, yF) {
      const EF = [];
      let VF = FF.length,
        UF = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, FF.length)
      }, (() => (async () => {
        for (; UF < VF;) {
          const pF = UF++;
          try {
            EF[pF] = await LF(FF[pF], yF)
          } catch (ZF) {
            if (yF.aborted) throw ZF;
            console.warn(`Replay video part ${pF} failed to load; playing the parts before it.`, ZF), VF = Math.min(VF, pF)
          }
        }
      })()))), EF.slice(0, VF)
    }

    function Ly(FF) {
      const LF = [];
      let yF = 0;
      for (const NF of FF) LF.push(yF), yF += NF.byteLength;
      let EF = 0;
      const VF = yF => {
          for (; LF[EF] > yF;) EF--;
          for (; EF + 1 < LF.length && LF[EF + 1] <= yF;) EF++;
          return FF[EF][yF - LF[EF]]
        },
        UF = FF => VF(FF) * 2 ** 24 + 65536 * VF(FF + 1) + 256 * VF(FF + 2) + VF(FF + 3);
      let ZF = 0,
        pF = !1,
        uF = !1,
        HF = 0;
      for (; ZF + 8 <= yF;) {
        const FF = String.fromCharCode(VF(ZF + 4), VF(ZF + 5), VF(ZF + 6), VF(ZF + 7));
        let LF = UF(ZF);
        if (1 === LF) {
          if (ZF + 16 > yF) break;
          LF = UF(ZF + 8) * 2 ** 32 + UF(ZF + 12)
        } else 0 === LF && (LF = yF - ZF);
        if (LF < 8 || ZF + LF > yF) break;
        ZF += LF, "moov" === FF ? pF = !0 : "moof" === FF ? uF = !0 : "mdat" === FF && uF ? (uF = !1, HF = ZF) : !uF && HF > 0 && (HF = ZF)
      }
      return pF && HF > 0 ? HF : null
    }
    async function yy(FF, LF) {
      const yF = await fetch(FF, {
        signal: LF
      });
      if (!yF.ok) throw new Error(`HTTP ${yF.status}`);
      return yF.arrayBuffer()
    }
    class Ey {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yy,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = FF, this.capacity = LF, this.blobs = new Map
      }
      get(FF, LF) {
        const yF = Vy(FF, LF),
          EF = this.blobs.get(yF);
        return void 0 === EF ? null : (this.remember(yF, EF), EF)
      }
      async load(FF, LF, yF) {
        const EF = await Fy(LF, this.fetchPart, yF),
          VF = function(FF) {
            const LF = FF.map((FF => new Uint8Array(FF))),
              yF = Ly(LF);
            return null === yF ? null : new Blob(function(FF, LF) {
              const yF = [];
              let EF = LF;
              for (const VF of FF) {
                if (EF <= 0) break;
                yF.push(VF.byteLength <= EF ? VF : VF.subarray(0, EF)), EF -= VF.byteLength
              }
              return yF
            }(LF, yF), {
              type: "video/mp4"
            })
          }(EF);
        return null !== VF && EF.length === LF.length && this.remember(Vy(FF, LF.length), VF), VF
      }
      remember(FF, LF) {
        this.blobs.delete(FF), this.blobs.set(FF, LF), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Vy(FF, LF) {
      return `${FF}/${LF}`
    }

    function Uy(FF) {
      const LF = function(FF) {
        return FF.map(((LF, yF) => {
          const EF = FF[yF + 1];
          return void 0 === EF ? LF.endMs : Math.min(LF.endMs, EF.startMs)
        }))
      }(FF);
      return FF.map(((FF, yF) => ({
        ...FF,
        endMs: LF[yF]
      }))).filter((FF => FF.endMs > FF.startMs))
    }

    function Zy(FF, LF) {
      let yF = 0,
        EF = FF.length - 1;
      for (; yF <= EF;) {
        const VF = yF + EF >> 1,
          UF = FF[VF];
        if (LF < UF.startMs) EF = VF - 1;
        else {
          if (!(LF >= UF.endMs)) return UF;
          yF = VF + 1
        }
      }
      return null
    }

    function py(FF, LF) {
      return (LF - FF.startMs) / 1e3
    }

    function uy(FF) {
      return Math.max(.4, .1 * FF)
    }

    function Hy(FF) {
      return Math.max(.0625, Math.min(16, FF))
    }
    class Ny {
      constructor(FF, LF, yF, EF, VF, UF, ZF) {
        this.still = LF, this.clock = yF, this.frameDurationS = EF, this.wallNowMs = VF, this.onLoadFailed = ZF, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ey, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Uy(FF), this.segmentUrls = new dL(UF), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(FF) {
        var LF, yF;
        const EF = null !== (LF = null !== (yF = Zy(this.segments, FF)) && void 0 !== yF ? yF : this.segments.find((LF => LF.startMs > FF))) && void 0 !== LF ? LF : this.segments.at(-1);
        return void 0 === EF ? null : {
          width: EF.width,
          height: EF.height
        }
      }
      failedAt(FF) {
        const LF = Zy(this.segments, FF);
        return null !== LF && this.failed.has(LF.sequence)
      }
      replaceSegments(FF, LF) {
        for (const yF of this.slots.values()) this.release(yF);
        this.slots.clear(), this.failed.clear(), this.segments = Uy(FF), this.segmentUrls.reset(this.segments), this.still = LF
      }
      update(FF) {
        var LF, yF;
        this.segmentUrls.update(this.segments, FF, this.clock.speed);
        const EF = Zy(this.segments, FF),
          VF = function(FF, LF) {
            const yF = FF.find((FF => FF.startMs > LF));
            return void 0 === yF ? null : yF.startMs - LF <= ("parts" in yF ? 15e3 : 8e3) ? yF : null
          }(this.segments, FF);
        this.evictExcept([EF, VF, null !== (LF = null === (yF = this.shown) || void 0 === yF ? void 0 : yF.segment) && void 0 !== LF ? LF : null]), null !== VF && this.getSlot(VF), this.showStill(null === EF ? function(FF, LF, yF) {
          if (null === LF) return null;
          const EF = FF.at(-1);
          return void 0 === EF ? yF >= LF.atMs - 1e4 ? LF : null : yF >= EF.endMs && Math.abs(LF.atMs - EF.endMs) <= 1e4 ? LF : null
        }(this.segments, this.still, FF) : null);
        const UF = null === EF ? null : this.getSlot(EF);
        if (null !== UF) {
          this.sync(UF, py(UF.segment, FF)), UF.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !UF.video.seeking && this.show(UF);
          for (const FF of this.slots.values()) FF === UF || FF.video.paused || FF.video.pause()
        } else {
          null === EF && this.show(null);
          for (const FF of this.slots.values()) FF.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: FF,
          sumAbsDriftMs: LF,
          maxAbsDriftMs: yF,
          withinOneFrame: EF,
          seeks: VF
        } = this.stats;
        return {
          frames: FF,
          meanAbsDriftMs: 0 === FF ? 0 : LF / FF,
          maxAbsDriftMs: yF,
          withinOneFrame: 0 === FF ? 1 : EF / FF,
          seeks: VF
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
        for (const FF of this.slots.values()) this.release(FF);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(FF, LF) {
        const {
          video: yF
        } = FF;
        if (yF.seeking) return;
        const {
          playing: EF,
          speed: VF
        } = this.clock, UF = EF && VF < 16, ZF = function(FF) {
          let {
            targetS: LF,
            currentS: yF,
            playing: EF,
            speed: VF,
            frameDurationS: UF
          } = FF;
          const ZF = yF - LF;
          if (!EF) return Math.abs(ZF) > UF / 2 ? {
            kind: "seek",
            mediaTimeS: LF
          } : {
            kind: "none"
          };
          if (Math.abs(ZF) > uy(VF)) return {
            kind: "seek",
            mediaTimeS: LF
          };
          if (Math.abs(ZF) < UF / 4) return {
            kind: "rate",
            playbackRate: Hy(VF)
          };
          const pF = VF - ZF / .5;
          return {
            kind: "rate",
            playbackRate: Hy(Math.max(.5 * VF, Math.min(1.5 * VF, pF)))
          }
        }({
          targetS: LF,
          currentS: yF.currentTime,
          playing: UF,
          speed: VF,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === ZF.kind) {
          const LF = this.seekLatencyS * VF,
            pF = EF ? UF ? Math.min(LF, uy(VF) / 2) : LF : 0;
          FF.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, UF && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), yF.currentTime = Math.max(0, ZF.mediaTimeS + pF)
        } else "rate" === ZF.kind && Math.abs(yF.playbackRate - ZF.playbackRate) > .001 && (yF.playbackRate = ZF.playbackRate);
        UF && yF.paused && yF.currentTime < yF.duration ? (yF.playbackRate = Hy(VF), yF.play().catch((FF => {
          console.warn("Replay video refused to play.", FF)
        }))) : UF || yF.paused || yF.pause()
      }
      getSlot(FF) {
        const LF = this.slots.get(FF.sequence);
        if (void 0 !== LF) return LF;
        const yF = "parts" in FF ? this.blobs.get(FF.sequence, FF.parts) : null,
          EF = null === yF ? this.segmentUrls.get(FF.sequence) : null;
        if ("pending" === EF) return null;
        if ("failed" === EF) return this.failed.has(FF.sequence) || (console.error(`Replay video segment ${FF.sequence} has no URLs to load.`), this.markFailed(FF)), null;
        const VF = document.createElement("video");
        VF.className = "brv-video", VF.muted = !0, VF.playsInline = !0, VF.preload = "auto", VF.disablePictureInPicture = !0;
        const UF = {
          segment: FF,
          video: VF,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== yF ? this.playBlob(UF, yF) : null !== EF && ("url" in EF ? VF.src = EF.url : this.loadParts(UF, EF.partUrls)), VF.addEventListener("seeked", (() => {
          if (null !== UF.seekStartedWallMs) {
            const FF = (this.wallNowMs() - UF.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, FF), UF.seekStartedWallMs = null
          }
        })), VF.addEventListener("loadeddata", (() => {
          this.slots.get(FF.sequence) === UF && this.failed.delete(FF.sequence)
        })), VF.addEventListener("error", (() => {
          this.slots.get(FF.sequence) === UF && (console.error(`Replay video segment ${FF.sequence} failed to load.`, VF.error), this.markFailed(FF))
        })), this.watchFrames(UF), this.element.appendChild(VF), this.slots.set(FF.sequence, UF), UF
      }
      loadParts(FF, LF) {
        this.blobs.load(FF.segment.sequence, LF, FF.abort.signal).then((LF => {
          if (this.slots.get(FF.segment.sequence) === FF) return null === LF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, LF)
        }), (LF => {
          this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, LF), this.markFailed(FF.segment))
        }))
      }
      playBlob(FF, LF) {
        FF.objectUrl = URL.createObjectURL(LF), FF.video.src = FF.objectUrl
      }
      markFailed(FF) {
        this.failed.add(FF.sequence), this.onLoadFailed()
      }
      showStill(FF) {
        const LF = null !== FF && FF.url !== this.failedStillUrl ? FF : null;
        null !== LF && this.stillImage.getAttribute("src") !== LF.url && (this.stillImage.src = LF.url);
        const yF = null !== LF && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        yF !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", yF), this.stillShown = yF)
      }
      show(FF) {
        var LF;
        this.shown !== FF && (null === (LF = this.shown) || void 0 === LF || LF.video.classList.remove("brv-video-shown"), null === FF || void 0 === FF || FF.video.classList.add("brv-video-shown"), this.shown = FF)
      }
      evictExcept(FF) {
        for (const [LF, yF] of this.slots) FF.includes(yF.segment) || (this.release(yF), this.slots.delete(LF))
      }
      release(FF) {
        this.shown === FF && (this.shown = null), FF.abort.abort(), FF.video.pause(), FF.video.removeAttribute("src"), FF.video.load(), FF.video.remove(), null !== FF.objectUrl && URL.revokeObjectURL(FF.objectUrl)
      }
      watchFrames(FF) {
        const {
          video: LF
        } = FF;
        if ("function" !== typeof LF.requestVideoFrameCallback) return;
        const yF = (EF, VF) => {
          if (!this.slots.has(FF.segment.sequence)) return;
          const UF = LF.ownerDocument.defaultView,
            ZF = null === UF ? 0 : UF.performance.timeOrigin - performance.timeOrigin,
            pF = py(FF.segment, this.clock.timeAtWall(VF.expectedDisplayTime + ZF)),
            uF = this.lastPresented,
            HF = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== uF && uF.slot === FF && HF && this.clock.playing && VF.mediaTime > uF.mediaTimeS) {
            const FF = Math.abs(function(FF, LF, yF) {
              return yF < FF ? 1e3 * (yF - FF) : 1e3 * Math.max(0, yF - LF)
            }(uF.mediaTimeS, VF.mediaTime, uF.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += FF, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, FF), FF <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: FF,
            mediaTimeS: VF.mediaTime,
            clockMediaTimeS: pF
          }, LF.requestVideoFrameCallback(yF)
        };
        LF.requestVideoFrameCallback(yF)
      }
    }
    const ry = 1 / 30,
      Ay = ["#noa-canvas", "#noa-container"];
    class Cy {
      constructor(FF, LF) {
        var yF, EF, VF, UF, ZF, pF, uF, HF;
        let NF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.Kr = () => {
          this.frame = requestAnimationFrame(this.Kr);
          const FF = performance.now();
          this.applySkips();
          const LF = this.clock.timeMs();
          this.annotations.update(LF, this.clock.speed), this.videoLayer.update(LF), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(LF)) : this.domLayer.update(LF, this.clock.playing, FF);
          const yF = this.getState();
          (null === this.lastState || function(FF, LF) {
            return Object.keys(FF).some((yF => "positionMs" === yF ? Math.floor(FF.positionMs / 1e3) !== Math.floor(LF.positionMs / 1e3) : FF[yF] !== LF[yF]))
          }(yF, this.lastState)) && this.emitState(yF)
        };
        const rF = () => performance.now();
        this.lowFps = null !== (yF = NF.lowFps) && void 0 !== yF ? yF : 25;
        const AF = new BF(LF.domEvents);
        this.timeline = new KF(LF.windows.length > 0 ? LF.windows : [mF(LF, AF)]), this.chapters = [...LF.chapters].sort(((FF, LF) => FF.startMs - LF.startMs)), this.annotations = new rL(LF, AF, this.timeline, {
          inactivityThresholdMs: null !== (EF = NF.inactivityThresholdMs) && void 0 !== EF ? EF : 1e4,
          loadTelemetryChunk: null !== (VF = NF.loadTelemetryChunk) && void 0 !== VF ? VF : null,
          telemetryUrls: null !== (UF = NF.telemetryUrls) && void 0 !== UF ? UF : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new EL(null !== (ZF = NF.refreshUrls) && void 0 !== ZF ? ZF : null, (FF => {
          this.videoLayer.replaceSegments(cF(FF.videoSegments), FF.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(FF.telemetryChunks)
        })), this.clock = new hF(this.timeline.startMs, rF), this.stage = new iL(FF, (() => {
          var FF;
          null === (FF = this.domLayer) || void 0 === FF || FF.invalidateCanvasRect()
        })), this.videoLayer = new Ny(cF(LF.videoSegments), LF.still, this.clock, ry, rF, null !== (pF = NF.segmentUrls) && void 0 !== pF ? pF : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = xL.create(this.stage.element, LF.domEvents, LF.recordedPointer, AF, null !== (uF = NF.canvasSelectors) && void 0 !== uF ? uF : Ay, null !== (HF = NF.resourceHosts) && void 0 !== HF ? HF : [], this.videoLayer, (FF => {
          this.stage.setViewport(FF)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.Kr()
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
      subscribe(FF) {
        return this.listeners.add(FF), FF(this.getState()), () => {
          this.listeners.delete(FF)
        }
      }
      getState() {
        const FF = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(FF),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(FF),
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
      seekToPosition(FF) {
        this.seekToTime(this.timeline.toTime(FF))
      }
      seekBy(FF) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + FF)
      }
      stepFrame(FF) {
        this.clock.pause(), this.seekBy(FF * ry * 1e3)
      }
      setSpeed(FF) {
        var LF;
        this.clock.setSpeed(FF), null === (LF = this.domLayer) || void 0 === LF || LF.setSpeed(FF), this.emit()
      }
      setSkipInactive(FF) {
        this.skipInactive = FF, this.emit()
      }
      goToChapter(FF) {
        const LF = this.clock.timeMs(),
          yF = 1 === FF ? this.chapters.find((FF => FF.startMs > LF + 500)) : this.chapters.findLast((FF => FF.startMs < LF - 2e3));
        void 0 !== yF && this.seekToTime(yF.startMs)
      }
      destroy() {
        var FF;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (FF = this.domLayer) || void 0 === FF || FF.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(FF) {
        return this.annotations.isHiddenAt(FF) ? "tabHidden" : this.videoLayer.failedAt(FF) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(FF) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var FF;
        if (!this.clock.playing) return;
        const LF = this.clock.timeMs(),
          yF = this.timeline.nextPlayableTime(LF);
        if (null === yF) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const EF = this.skipInactive ? this.annotations.inactiveRanges.find((FF => yF >= FF.startMs && yF < FF.endMs - 500)) : void 0,
          VF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.endMs) && void 0 !== FF ? FF : yF;
        VF !== LF && this.seekToTime(VF)
      }
      seekToTime(FF) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, FF))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var FF;
        null === (FF = this.domLayer) || void 0 === FF || FF.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(FF) {
        this.lastState = FF;
        for (const LF of this.listeners) LF(FF)
      }
    }
    const Jy = 2500,
      Gy = 5;

    function ey(FF) {
      let {
        label: LF,
        held: yF,
        wide: EF = !1
      } = FF;
      return (0, eF.jsx)("span", {
        className: `brv-key${yF?" brv-key-held":""}${EF?" brv-key-wide":""}`,
        children: LF
      })
    }
    const by = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function vy(FF) {
      const [LF, yF] = (0, EF.useState)({
        bits: 0,
        presses: []
      });
      return (0, EF.useEffect)((() => {
        let LF = 0,
          EF = "";
        const VF = () => {
          LF = requestAnimationFrame(VF);
          const UF = FF.timeline.toTime(FF.getPositionMs()),
            {
              actions: ZF,
              keys: pF
            } = FF.input,
            AF = function(FF, LF) {
              const yF = HF(FF, LF);
              return yF < 0 ? 0 : FF[yF].bits
            }(ZF, UF),
            CF = function(FF, LF, yF, EF) {
              const VF = Math.floor(LF / yF) * yF,
                UF = new Map;
              for (let ZF = HF(FF, VF + yF); ZF >= 0 && FF[ZF].atMs >= VF; ZF--) {
                const LF = FF[ZF];
                if (!LF.down || !LF.inPlay || LF.atMs === VF + yF) continue;
                const EF = {
                    code: LF.code,
                    unbound: uF(LF)
                  },
                  pF = NF(EF),
                  HF = UF.get(pF);
                void 0 === HF ? UF.set(pF, {
                  key: EF,
                  presses: 1
                }) : HF.presses++
              }
              return [...UF].sort(((FF, LF) => rF([FF[0], FF[1].presses], [LF[0], LF[1].presses]))).slice(0, EF).map((FF => {
                let [, {
                  key: LF
                }] = FF;
                return LF
              }))
            }(pF, UF, Jy, Gy),
            JF = `${AF};${CF.map((FF=>NF(FF))).join(",")}`;
          JF !== EF && (EF = JF, yF({
            bits: AF,
            presses: CF
          }))
        };
        return VF(), () => {
          cancelAnimationFrame(LF)
        }
      }), [FF]), LF
    }

    function Qy(FF) {
      let {
        controller: LF,
        labels: yF
      } = FF;
      const {
        bits: EF,
        presses: VF
      } = vy(LF), UF = FF => function(FF, LF) {
        return 0 !== (FF & 1 << ZF.indexOf(LF))
      }(EF, FF);
      return (0, eF.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, eF.jsx)("div", {
          className: "brv-input-slot",
          children: VF.map((FF => {
            const LF = CF(FF.code);
            return (0, eF.jsx)("span", {
              className: FF.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: FF.unbound ? yF.unboundKey(LF) : LF
            }, NF(FF))
          }))
        }), (0, eF.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, eF.jsxs)("div", {
            className: "brv-keys",
            children: [(0, eF.jsx)("div", {
              className: "brv-keys-row",
              children: (0, eF.jsx)(ey, {
                label: "W",
                held: UF("forward")
              })
            }), (0, eF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eF.jsx)(ey, {
                label: "A",
                held: UF("left")
              }), (0, eF.jsx)(ey, {
                label: "S",
                held: UF("backward")
              }), (0, eF.jsx)(ey, {
                label: "D",
                held: UF("right")
              })]
            }), (0, eF.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eF.jsx)(ey, {
                label: "Shift",
                held: UF("sprint")
              }), (0, eF.jsx)(ey, {
                label: "Ctrl",
                held: UF("crouch")
              }), (0, eF.jsx)(ey, {
                label: "Space",
                held: UF("jump"),
                wide: !0
              })]
            })]
          }), (0, eF.jsx)("div", {
            className: "brv-mouse",
            children: by.map((FF => {
              let {
                action: LF,
                className: yF
              } = FF;
              return (0, eF.jsx)("span", {
                className: `${yF}${UF(LF)?" brv-key-held":""}`
              }, LF)
            }))
          })]
        })]
      })
    }
    const My = {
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
      fps: FF => `${FF} FPS`,
      keys: "Keys",
      unboundKey: FF => `${FF} does nothing here`,
      unboundKeys: FF => `${FF} did nothing`
    };

    function wy(FF) {
      let {
        path: LF
      } = FF;
      return (0, eF.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, eF.jsx)("path", {
          d: LF
        })
      })
    }
    const ay = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Ry(FF) {
      let {
        label: LF,
        onClick: yF,
        children: EF
      } = FF;
      return (0, eF.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: LF,
        "aria-label": LF,
        onClick: yF,
        children: EF
      })
    }

    function qy(FF) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === FF ? document.exitFullscreen() : FF.requestFullscreen()).catch((FF => {
        console.warn("Couldn't toggle fullscreen.", FF)
      }))
    }

    function gy(FF) {
      let {
        data: LF,
        className: yF,
        autoPlay: VF = !1,
        options: UF,
        labels: ZF = My,
        onController: pF
      } = FF;
      const uF = (0, EF.useRef)(null),
        HF = (0, EF.useRef)(null),
        NF = (0, EF.useRef)(UF);
      NF.current = UF;
      const rF = (0, EF.useRef)(VF);
      rF.current = VF;
      const AF = (0, EF.useRef)(pF);
      AF.current = pF;
      const [CF, JF] = (0, EF.useState)(null), [GF, bF] = (0, EF.useState)(null), [QF, MF] = (0, EF.useState)(!0), wF = () => {
        MF((FF => !FF))
      };
      (0, EF.useEffect)((() => {
        var FF;
        ! function(FF) {
          if (null !== FF.getElementById(OL)) return;
          const LF = FF.createElement("style");
          LF.id = OL, LF.textContent = YL, FF.head.appendChild(LF)
        }(document);
        const yF = new Cy(uF.current, LF, NF.current),
          EF = yF.subscribe(bF);
        return JF(yF), null === (FF = AF.current) || void 0 === FF || FF.call(AF, yF), rF.current && yF.play(), HF.current.focus({
          preventScroll: !0
        }), () => {
          var FF;
          EF(), yF.destroy(), null === (FF = AF.current) || void 0 === FF || FF.call(AF, null)
        }
      }), [LF]);
      const RF = null !== CF && CF.input.inputRecorded,
        qF = null === CF || null === GF ? void 0 : CF.chapters.findLast((FF => CF.timeline.toPosition(FF.startMs) <= GF.positionMs));
      return (0, eF.jsxs)("div", {
        ref: HF,
        className: void 0 === yF ? "brv-player" : `brv-player ${yF}`,
        tabIndex: 0,
        onKeyDown: FF => {
          if (FF.target instanceof HTMLSelectElement) return;
          if (" " === FF.key && FF.target !== FF.currentTarget && FF.target instanceof HTMLButtonElement) return;
          const LF = function(FF) {
            let {
              key: LF,
              shiftKey: yF,
              ctrlKey: EF,
              metaKey: VF,
              altKey: UF
            } = FF;
            if (EF || VF || UF) return null;
            const ZF = Number(LF) - 1;
            if (/^[1-9]$/.test(LF) && ZF < IF.length) return {
              type: "setSpeed",
              speed: IF[ZF]
            };
            switch (LF.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: yF ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: yF ? 1e3 : 5e3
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
                  type: "chapter", direction: yF ? -1 : 1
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
          }(FF);
          null !== LF && null !== CF && null !== GF && (FF.preventDefault(), function(FF, LF, yF, EF) {
            switch (LF.type) {
              case "togglePlay":
                FF.togglePlay();
                break;
              case "seekBy":
                FF.seekBy(LF.deltaMs);
                break;
              case "stepFrame":
                FF.stepFrame(LF.direction);
                break;
              case "setSpeed":
                FF.setSpeed(LF.speed);
                break;
              case "chapter":
                FF.goToChapter(LF.direction);
                break;
              case "toggleSkipInactive":
                FF.setSkipInactive(!yF.skipInactive);
                break;
              case "toggleFullscreen":
                qy(EF.root);
                break;
              case "toggleKeys":
                EF.toggleKeys()
            }
          }(CF, LF, GF, {
            root: FF.currentTarget,
            toggleKeys: wF
          }))
        },
        children: [(0, eF.jsxs)("div", {
          ref: uF,
          className: "brv-viewport",
          onClick: () => {
            null === CF || void 0 === CF || CF.togglePlay()
          },
          children: [null !== GF && null !== GF.notice && (0, eF.jsx)("div", {
            className: "brv-overlay",
            children: ZF[GF.notice]
          }), null !== CF && QF && RF && (0, eF.jsx)(Qy, {
            controller: CF,
            labels: ZF
          })]
        }), null !== CF && null !== GF && (0, eF.jsxs)(eF.Fragment, {
          children: [(0, eF.jsx)(aF, {
            controller: CF,
            frames: CF.frames,
            input: CF.input,
            markers: CF.markers,
            inactiveRanges: CF.inactiveRanges,
            videoGaps: CF.videoGaps,
            labels: ZF
          }), CF.chapters.length > 1 && (0, eF.jsx)("div", {
            className: "brv-chapters",
            children: CF.chapters.map((FF => (0, eF.jsxs)("button", {
              type: "button",
              className: FF === qF ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                CF.seekToPosition(CF.timeline.toPosition(FF.startMs))
              },
              children: [FF.label, " \xb7 ", vF(FF.endMs - FF.startMs)]
            }, FF.startMs)))
          }), (0, eF.jsxs)("div", {
            className: "brv-controls",
            children: [(0, eF.jsx)(Ry, {
              label: GF.playing ? ZF.pause : ZF.play,
              onClick: () => {
                CF.togglePlay()
              },
              children: (0, eF.jsx)(wy, {
                path: GF.playing ? ay.pause : ay.play
              })
            }), (0, eF.jsxs)("span", {
              className: "brv-time",
              children: [vF(GF.positionMs), " / ", vF(GF.durationMs)]
            }), (0, eF.jsx)("select", {
              className: "brv-speed",
              value: GF.speed,
              title: `${ZF.speed} (1-${IF.length})`,
              "aria-label": ZF.speed,
              onChange: FF => {
                CF.setSpeed(Number(FF.target.value))
              },
              children: IF.map((FF => (0, eF.jsxs)("option", {
                value: FF,
                children: [FF, "x"]
              }, FF)))
            }), (0, eF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": GF.skipInactive,
              title: `${ZF.skipInactive} (S)`,
              onClick: () => {
                CF.setSkipInactive(!GF.skipInactive)
              },
              children: [(0, eF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), ZF.skipInactive]
            }), RF && (0, eF.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": QF,
              title: `${ZF.keys} (I)`,
              onClick: wF,
              children: [(0, eF.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), ZF.keys]
            }), document.fullscreenEnabled && (0, eF.jsx)(Ry, {
              label: ZF.fullscreen,
              onClick: () => {
                qy(HF.current)
              },
              children: (0, eF.jsx)(wy, {
                path: ay.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var fy = yF(8056);
    const ty = ["bloxd.io", window.location.hostname];

    function Xy(FF) {
      let {
        gameAnalyticsId: LF,
        recordingId: yF,
        userContext: VF,
        autoPlay: UF
      } = FF;
      const {
        t: ZF
      } = (0, qF.H)(), [pF, uF] = (0, EF.useState)({
        status: "loading"
      }), [HF, NF] = (0, EF.useState)(0), rF = (0, EF.useMemo)((() => function(FF) {
        return {
          play: FF("studio:replayPlay"),
          pause: FF("studio:replayPause"),
          speed: FF("studio:replaySpeed"),
          skipInactive: FF("studio:replaySkipIdle"),
          fullscreen: FF("studio:replayFullscreen"),
          tabHidden: FF("studio:replayTabHidden"),
          videoFailed: FF("studio:replayVideoFailed"),
          nothingToShow: FF("studio:replayNothingToShow"),
          videoGap: FF("studio:replayVideoGap"),
          error: FF("general:error"),
          graphicsCrash: FF("studio:replayMarkerGraphicsCrash"),
          death: FF("studio:replayMarkerDeath"),
          fps: LF => FF("studio:replayFps", {
            fps: LF
          }),
          keys: FF("studio:replayKeys"),
          unboundKey: LF => FF("studio:replayUnboundKey", {
            key: LF
          }),
          unboundKeys: LF => FF("studio:replayUnboundKeys", {
            keys: LF
          })
        }
      }(ZF)), [ZF]), AF = (0, EF.useMemo)((() => ({
        resourceHosts: ty,
        loadTelemetryChunk: kF.C,
        refreshUrls: async () => (0, kF.t)(await fy.b.getReplay(VF, LF, yF)),
        segmentUrls: {
          load: async FF => (await fy.b.getReplaySegmentUrls(VF, LF, yF, FF, [])).videoSegments,
          maxSequences: nF.b
        },
        telemetryUrls: {
          load: async FF => (await fy.b.getReplaySegmentUrls(VF, LF, yF, [], FF)).telemetrySegments,
          maxSequences: nF.h
        }
      })), [LF, yF]);
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return uF({
          status: "loading"
        }), (0, kF.G)({
          getReplay: () => fy.b.getReplay(VF, LF, yF),
          loadDomEvents: kF.y,
          onPreparing: () => {
            uF({
              status: "preparing"
            })
          },
          wait: FF => new Promise((LF => {
            setTimeout(LF, FF)
          })),
          isCancelled: () => FF
        }).then((LF => {
          if (!FF && null !== LF) {
            const FF = (0, kF.v)(LF.replay, LF.domEvents, (FF => ZF("studio:replayVisit", {
              number: FF
            })));
            uF({
              status: "loaded",
              value: FF
            })
          }
        })).catch((LF => {
          console.error("Failed to load studio replay", LF), FF || uF({
            status: "error",
            message: (0, kF.o)(LF, ZF("studio:replayLoadFailed"))
          })
        })), () => {
          FF = !0
        }
      }), [LF, yF, HF]), "loading" === pF.status ? (0, eF.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, eF.jsx)(fF.c, {})
      }) : "preparing" === pF.status ? (0, eF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, eF.jsx)(fF.c, {}), ZF("studio:replayPreparing")]
      }) : "error" === pF.status ? (0, eF.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [pF.message, (0, eF.jsx)(tF.R, {
          onClick: () => {
            NF((FF => FF + 1))
          },
          children: ZF("general:tryAgain")
        })]
      }) : (0, eF.jsx)(gy, {
        className: "StudioReplayPlayer",
        data: pF.value,
        labels: rF,
        options: AF,
        autoPlay: UF || HF > 0
      })
    }

    function ky(FF) {
      let {
        onPlay: LF
      } = FF;
      const {
        t: yF
      } = (0, qF.H)();
      return (0, eF.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": yF("general:play"),
        onClick: LF,
        children: (0, eF.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, eF.jsx)(XF.b, {
            name: "play"
          })
        })
      })
    }
    var Py = yF(1546);
    const ny = kF.S.replay,
      Iy = kF.S.filters,
      Dy = kF.S.endedAt,
      Wy = {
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
      Ky = {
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

    function cy(FF) {
      let {
        item: LF,
        selected: yF,
        onSelect: EF
      } = FF;
      const {
        t: VF
      } = (0, qF.H)(), ZF = (0, kF.p)(LF);
      return (0, eF.jsxs)("button", {
        type: "button",
        className: UF()("StudioReplayListItem", {
          StudioReplayListItemSelected: yF
        }),
        onClick: EF,
        children: [(0, eF.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, eF.jsx)("span", {
            children: (0, kF.l)(LF.startedAtMs)
          }), (0, eF.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: vF(LF.inGameDurationMs)
          })]
        }), ZF.length > 0 && (0, eF.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: ZF.map((FF => (0, eF.jsx)("span", {
            className: UF()("StudioReplayTag", `StudioReplayTag-${FF}`),
            children: VF(Ky[FF])
          }, FF)))
        })]
      })
    }

    function my(FF) {
      let {
        gameAnalyticsId: LF,
        userContext: yF,
        availability: EF
      } = FF;
      const {
        t: VF
      } = (0, qF.H)();
      return "on" === EF ? (0, eF.jsx)(hy, {
        gameAnalyticsId: LF,
        userContext: yF
      }) : "failed" === EF ? (0, eF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eF.jsx)(XF.b, {
          name: "face-dizzy"
        }), VF("studio:replaysStartFailed"), (0, eF.jsx)(tF.R, {
          onClick: () => {
            RF.e.startNow()
          },
          children: VF("general:tryAgain")
        })]
      }) : (0, eF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eF.jsx)(fF.c, {})
      })
    }

    function hy(FF) {
      var LF, yF;
      let {
        gameAnalyticsId: VF,
        userContext: ZF
      } = FF;
      const {
        t: pF
      } = (0, qF.H)(), uF = function(FF, LF) {
        const {
          t: yF
        } = (0, qF.H)(), [VF, UF] = (0, EF.useState)({
          status: "loading"
        });
        return (0, EF.useEffect)((() => {
          let EF = !1;
          return UF({
            status: "loading"
          }), fy.b.listReplays(LF, FF).then((FF => {
            EF || UF({
              status: "loaded",
              value: FF
            })
          })).catch((FF => {
            console.error("Failed to list studio replays", FF), EF || UF({
              status: "error",
              message: (0, kF.o)(FF, yF("studio:replaysLoadFailed"))
            })
          })), () => {
            EF = !0
          }
        }), [FF]), VF
      }(VF, ZF), [HF, NF] = (0, gF.n)(), rF = (0, kF.O)(HF.get(Iy)), AF = (0, kF.M)(HF.get(Dy)), CF = HF.get(ny), JF = "loaded" === uF.status ? (0, kF.c)(uF.value.recordings, rF, AF) : [], GF = "loaded" === uF.status ? (0, kF.V)(uF.value.recordings, JF, CF) : [], bF = null !== (LF = null !== CF && void 0 !== CF ? CF : null === (yF = GF[0]) || void 0 === yF ? void 0 : yF.recordingId) && void 0 !== LF ? LF : null, [vF, QF] = (0, EF.useState)(CF), [MF, wF] = (0, EF.useState)(!1), aF = (0, EF.useRef)(null), RF = (0, EF.useRef)(null !== CF), nF = (0, EF.useRef)(null);

      function IF(FF) {
        FF === vF && FF === bF || (nF.current = null, RF.current = !0, wF(!0), QF(FF), NF((LF => {
          (0, gF.g)(LF, ny, FF)
        }), {
          push: !0
        }))
      }

      function DF(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bF !== vF && (nF.current = bF), NF((yF => {
          (0, gF.g)(yF, ny, bF), (0, gF.g)(yF, Iy, (0, kF.j)(FF)), LF && (0, gF.g)(yF, Dy, null)
        }))
      }
      if ((0, EF.useEffect)((() => {
          null !== CF && CF !== nF.current && QF(CF)
        }), [CF]), (0, EF.useEffect)((() => {
          RF.current && null !== aF.current && (RF.current = !1, aF.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [vF, uF.status]), "loading" === uF.status) return (0, eF.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eF.jsx)(fF.c, {})
      });
      if ("error" === uF.status) return (0, eF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eF.jsx)(XF.b, {
          name: "face-dizzy"
        }), uF.message]
      });
      const {
        recordings: WF,
        dailyQuota: KF
      } = uF.value;
      if (0 === WF.length) return (0, eF.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eF.jsx)(XF.b, {
          name: "video"
        }), pF(0 === KF ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const cF = kF.R.filter((FF => WF.some((LF => (0, kF.J)(LF, FF))))),
        mF = bF !== vF;
      return (0, eF.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, eF.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== AF && (0, eF.jsxs)(tF.R, {
            active: !0,
            onClick: () => {
              DF(rF, !0)
            },
            children: [pF("studio:replaysFilterEndedAt", {
              minutes: (0, PF.w)(AF.minute, AF.orLonger ? AF.minute : 1 / 0)
            }), (0, eF.jsx)(XF.b, {
              name: "xmark"
            })]
          }), cF.map((FF => (0, eF.jsx)(tF.R, {
            active: rF.includes(FF),
            onClick: () => {
              ! function(FF) {
                DF(rF.includes(FF) ? rF.filter((LF => LF !== FF)) : [...rF, FF])
              }(FF)
            },
            children: pF(Wy[FF])
          }, FF))), KF > 0 && (0, eF.jsx)("span", {
            className: "StudioReplaysQuota",
            children: pF("studio:replaysQuota", {
              count: KF
            })
          })]
        }), (0, eF.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, eF.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === JF.length && (0, eF.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [pF("studio:replaysNoMatch"), (0, eF.jsx)(tF.R, {
                onClick: () => {
                  DF([], !0)
                },
                children: pF("studio:replaysClearFilters")
              })]
            }), GF.map((FF => (0, eF.jsx)(cy, {
              item: FF,
              selected: FF.recordingId === bF,
              onSelect: () => {
                IF(FF.recordingId)
              }
            }, FF.recordingId)))]
          }), null !== bF && (0, eF.jsxs)(Py.d, {
            level: 2,
            surface: "page",
            ref: aF,
            className: UF()("StudioReplayViewer", {
              StudioReplayViewerWaiting: mF
            }),
            children: [!mF && (0, eF.jsx)(Xy, {
              gameAnalyticsId: VF,
              recordingId: bF,
              userContext: ZF,
              autoPlay: MF
            }, bF), mF && (0, eF.jsx)(ky, {
              onPlay: () => {
                IF(bF)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);