export const id = 334;
export const ids = [334];
export const modules = {
  43845: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => rF
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV);
    const fV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      KV = 3e3;

    function yV(VV) {
      return VV.down && VV.inPlay && !VV.bound
    }

    function IV(VV, GV) {
      let FV = 0,
        kV = VV.length;
      for (; FV < kV;) {
        const iV = FV + kV >> 1;
        VV[iV].atMs <= GV ? FV = iV + 1 : kV = iV
      }
      return FV - 1
    }

    function dV(VV) {
      let {
        code: GV,
        unbound: FV
      } = VV;
      return `${GV}:${FV}`
    }

    function XV(VV, GV) {
      return GV[1] - VV[1] || (VV[0] < GV[0] ? -1 : 1)
    }
    const MV = {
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

    function LV(VV) {
      var GV;
      const FV = MV[VV];
      if (void 0 !== FV) return FV;
      const kV = null !== (GV = /^(?:Key|Digit)(.)$/.exec(VV)) && void 0 !== GV ? GV : /^Numpad(.+)$/.exec(VV);
      return null !== kV ? VV.startsWith("Numpad") ? `Num ${kV[1]}` : kV[1] : VV
    }
    const jV = 250,
      RV = 60;
    var eV = FV(1444);
    const gV = 6;

    function YV(VV) {
      const GV = Math.max(0, Math.floor(VV / 1e3)),
        FV = Math.floor(GV / 3600),
        kV = Math.floor(GV % 3600 / 60),
        iV = String(GV % 60).padStart(2, "0");
      return FV > 0 ? `${FV}:${String(kV).padStart(2,"0")}:${iV}` : `${kV}:${iV}`
    }

    function wV(VV, GV) {
      return getComputedStyle(VV).getPropertyValue(GV).trim()
    }

    function oV(VV, GV) {
      switch (VV.kind) {
        case "note":
          return VV.label;
        case "hidden":
          return GV.tabHidden;
        default:
          return GV[VV.kind]
      }
    }

    function OV(VV) {
      let {
        draw: GV,
        className: FV
      } = VV;
      const iV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        const VV = iV.current,
          FV = VV.getContext("2d");
        if (null === GV || null === FV) return;
        const {
          clientWidth: kV,
          clientHeight: lV
        } = VV, fV = window.devicePixelRatio;
        VV.width = Math.round(kV * fV), VV.height = Math.round(lV * fV), FV.setTransform(fV, 0, 0, fV, 0, 0), GV(FV, kV, lV, VV)
      }), [GV]), (0, eV.jsx)("canvas", {
        ref: iV,
        className: FV
      })
    }

    function tV(VV) {
      let {
        controller: GV,
        frames: FV,
        input: iV,
        markers: lV,
        inactiveRanges: fV,
        videoGaps: IV,
        labels: dV
      } = VV;
      const {
        timeline: MV
      } = GV, tV = (0, kV.useRef)(null), [qV, AV] = (0, kV.useState)(0), [TV, cV] = (0, kV.useState)(null), pV = (0, kV.useRef)(null), aV = Math.max(1, MV.durationMs);
      ! function(VV, GV, FV) {
        (0, kV.useEffect)((() => {
          let kV = 0,
            iV = NaN;
          const lV = () => {
            var fV;
            kV = requestAnimationFrame(lV);
            const KV = (null !== (fV = GV.current) && void 0 !== fV ? fV : VV.getPositionMs()) / Math.max(1, VV.timeline.durationMs) * 100;
            KV !== iV && (iV = KV, FV.current.style.setProperty("--brv-position", `${KV}%`))
          };
          return lV(), () => {
            cancelAnimationFrame(kV)
          }
        }), [VV])
      }(GV, pV, tV), (0, kV.useEffect)((() => {
        const VV = tV.current,
          GV = new ResizeObserver((() => {
            AV(VV.clientWidth)
          }));
        return GV.observe(VV), () => {
          GV.disconnect()
        }
      }), []);
      const BV = (0, kV.useMemo)((() => 0 === qV ? null : function(VV, GV, FV) {
          const kV = Math.max(1, Math.min(FV, Math.floor(GV.durationMs / jV))),
            iV = GV.durationMs / kV,
            lV = new Array(kV).fill(0);
          for (const fV of VV) GV.contains(fV.atMs) && lV[Math.min(kV - 1, Math.floor(GV.toPosition(fV.atMs) / iV))]++;
          return {
            bucketMs: iV,
            fps: lV.map((VV => 0 === VV ? null : 1e3 * VV / iV))
          }
        }(FV, MV, Math.round(qV))), [FV, MV, qV]),
        mV = GV.lowFps,
        DV = (0, kV.useMemo)((() => null === BV ? null : (VV, GV, FV, kV) => {
          ! function(VV, GV, FV, kV, iV, lV) {
            VV.clearRect(0, 0, FV, kV);
            const fV = FV / GV.fps.length;
            GV.fps.forEach(((GV, FV) => {
              if (null === GV) return;
              const KV = Math.max(1, Math.min(GV, RV) / RV * kV);
              VV.fillStyle = GV < iV ? lV.lowFps : lV.fps, VV.fillRect(FV * fV, kV - KV, Math.max(1, fV), KV)
            }))
          }(VV, BV, GV, FV, mV, {
            fps: wV(kV, "--brv-fps"),
            lowFps: wV(kV, "--brv-low-fps")
          })
        }), [BV, mV]),
        CV = (0, kV.useMemo)((() => {
          if (0 === qV || !iV.inputRecorded) return null;
          const VV = function(VV, GV, FV) {
            const kV = Math.max(1, GV.durationMs) / FV,
              iV = new Array(FV).fill(0),
              lV = new Array(FV).fill(0);
            for (const fV of VV) {
              if (!fV.down || !GV.contains(fV.atMs)) continue;
              const VV = Math.min(FV - 1, Math.floor(GV.toPosition(fV.atMs) / kV));
              iV[VV]++, yV(fV) && lV[VV]++
            }
            return {
              presses: iV,
              unbound: lV
            }
          }(iV.keys, MV, Math.max(1, Math.round(qV)));
          return (GV, FV, kV, iV) => {
            ! function(VV, GV, FV, kV, iV) {
              VV.clearRect(0, 0, FV, kV);
              const lV = FV / GV.presses.length;
              GV.presses.forEach(((FV, fV) => {
                if (0 === FV) return;
                const KV = GV.unbound[fV] > 0;
                VV.globalAlpha = KV ? 1 : Math.min(1, .35 + .15 * FV), VV.fillStyle = KV ? iV.unbound : iV.presses, VV.fillRect(fV * lV, 0, Math.max(KV ? 2 : 1, lV), kV)
              })), VV.globalAlpha = 1
            }(GV, VV, FV, kV, {
              presses: wV(iV, "--brv-key-press"),
              unbound: wV(iV, "--brv-key-unbound")
            })
          }
        }), [iV, MV, qV]),
        UV = (0, kV.useMemo)((() => function(VV) {
          const GV = [];
          for (const kV of VV) {
            var FV;
            if (!yV(kV)) continue;
            let VV = GV.at(-1);
            (void 0 === VV || kV.atMs - VV.endMs > KV) && (VV = {
              startMs: kV.atMs,
              endMs: kV.atMs,
              counts: new Map
            }, GV.push(VV)), VV.endMs = kV.atMs, VV.counts.set(kV.code, (null !== (FV = VV.counts.get(kV.code)) && void 0 !== FV ? FV : 0) + 1)
          }
          return GV.map((VV => {
            let {
              startMs: GV,
              endMs: FV,
              counts: kV
            } = VV;
            return {
              startMs: GV,
              endMs: FV,
              keys: [...kV].sort(XV)
            }
          }))
        }(iV.keys.filter((VV => MV.contains(VV.atMs))))), [iV.keys, MV]),
        JV = VV => MV.toPosition(VV) / aV * 100,
        EV = VV => JV(VV) / 100 * qV,
        uV = VV => {
          const GV = tV.current.getBoundingClientRect();
          return {
            px: VV - GV.left,
            positionMs: Math.max(0, Math.min(GV.width, VV - GV.left)) / GV.width * aV
          }
        },
        rV = null === TV || 0 === qV ? null : {
          px: TV,
          positionMs: Math.max(0, Math.min(qV, TV)) / qV * aV
        },
        ZV = null === rV || null === BV ? null : function(VV, GV) {
          const FV = Math.max(0, Math.min(VV.fps.length - 1, Math.floor(GV / VV.bucketMs))),
            kV = VV.fps[FV];
          return null === kV ? null : Math.round(kV)
        }(BV, rV.positionMs),
        WV = null !== rV && IV.some((VV => rV.px >= EV(VV.startMs) && rV.px < EV(VV.endMs))),
        vV = null === rV ? void 0 : lV.find((VV => {
          var GV;
          return rV.px >= EV(VV.atMs) - gV && rV.px <= EV(null !== (GV = VV.endMs) && void 0 !== GV ? GV : VV.atMs) + gV
        })),
        SV = null === rV ? void 0 : UV.find((VV => rV.px >= EV(VV.startMs) - gV && rV.px <= EV(VV.endMs) + gV));
      return (0, eV.jsxs)("div", {
        ref: tV,
        className: iV.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: VV => {
          VV.currentTarget.setPointerCapture(VV.pointerId);
          const GV = uV(VV.clientX);
          cV(GV.px), pV.current = GV.positionMs
        },
        onPointerMove: VV => {
          const GV = uV(VV.clientX);
          cV(GV.px), null !== pV.current && (pV.current = GV.positionMs)
        },
        onPointerUp: VV => {
          null !== pV.current && (GV.seekToPosition(uV(VV.clientX).positionMs), pV.current = null)
        },
        onPointerCancel: () => {
          pV.current = null, cV(null)
        },
        onPointerLeave: () => {
          cV(null)
        },
        children: [(0, eV.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, eV.jsx)(OV, {
            draw: DV,
            className: "brv-seekbar-canvas"
          }), fV.map((VV => {
            const GV = JV(VV.startMs);
            return (0, eV.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${GV}%`,
                width: JV(VV.endMs) - GV + "%"
              }
            }, VV.startMs)
          })), IV.map((VV => {
            const GV = JV(VV.startMs);
            return (0, eV.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${GV}%`,
                width: JV(VV.endMs) - GV + "%"
              }
            }, VV.startMs)
          })), (0, eV.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== rV && (0, eV.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: rV.px
            }
          })]
        }), iV.inputRecorded && (0, eV.jsx)(OV, {
          draw: CV,
          className: "brv-seekbar-input"
        }), (0, eV.jsx)("div", {
          className: "brv-seekbar-markers",
          children: lV.map(((VV, GV) => {
            var FV;
            const kV = JV(VV.atMs),
              iV = void 0 !== VV.endMs;
            return (0, eV.jsx)("div", {
              className: `brv-marker brv-marker-${VV.kind}${iV?" brv-marker-range":""}`,
              style: {
                left: `${kV}%`,
                width: iV ? JV(null !== (FV = VV.endMs) && void 0 !== FV ? FV : VV.atMs) - kV + "%" : void 0
              }
            }, GV)
          }))
        }), (0, eV.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== rV && (0, eV.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: rV.px
          },
          children: [YV(rV.positionMs), null !== ZV && ` \xb7 ${dV.fps(ZV)}`, void 0 !== vV && ` \xb7 ${oV(vV,dV)}`, WV && ` \xb7 ${dV.videoGap}`, void 0 !== SV && ` \xb7 ${dV.unboundKeys((PV=SV.keys,PV.map((VV=>{let[GV,FV]=VV;return FV>1?`${LV(GV)} \xd7${FV}`:LV(GV)})).join(", ")))}`]
        })]
      });
      var PV
    }
    var qV = FV(7295),
      AV = FV(1565),
      TV = FV(7061),
      cV = FV(1988),
      pV = FV(1979),
      aV = FV(1897),
      BV = FV(9683),
      mV = FV(8157),
      DV = FV(8152);
    const CV = [.5, 1, 2, 4, 8, 16];
    var UV = FV(43854);

    function JV(VV) {
      const GV = VV.filter((VV => VV.endMs > VV.startMs)).sort(((VV, GV) => VV.startMs - GV.startMs)),
        FV = [];
      for (const kV of GV) {
        const VV = FV.at(-1);
        void 0 !== VV && kV.startMs <= VV.endMs ? VV.endMs = Math.max(VV.endMs, kV.endMs) : FV.push({
          ...kV
        })
      }
      return FV
    }
    class EV {
      constructor(VV) {
        this.ranges = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.ranges = JV(VV), this.positionStarts = [];
        let GV = 0;
        for (const FV of this.ranges) this.positionStarts.push(GV), GV += FV.endMs - FV.startMs;
        this.durationMs = GV
      }
      get startMs() {
        var VV, GV;
        return null !== (VV = null === (GV = this.ranges[0]) || void 0 === GV ? void 0 : GV.startMs) && void 0 !== VV ? VV : 0
      }
      get endMs() {
        var VV, GV;
        return null !== (VV = null === (GV = this.ranges.at(-1)) || void 0 === GV ? void 0 : GV.endMs) && void 0 !== VV ? VV : 0
      }
      toPosition(VV) {
        for (let GV = 0; GV < this.ranges.length; GV++) {
          const FV = this.ranges[GV];
          if (VV < FV.endMs) return this.positionStarts[GV] + Math.max(0, VV - FV.startMs)
        }
        return this.durationMs
      }
      toTime(VV) {
        const GV = Math.max(0, Math.min(this.durationMs, VV));
        for (let FV = this.ranges.length - 1; FV >= 0; FV--)
          if (GV >= this.positionStarts[FV]) return this.ranges[FV].startMs + (GV - this.positionStarts[FV]);
        return this.startMs
      }
      contains(VV) {
        return this.ranges.some((GV => VV >= GV.startMs && VV < GV.endMs))
      }
      nextPlayableTime(VV) {
        for (const GV of this.ranges) {
          if (VV < GV.startMs) return GV.startMs;
          if (VV < GV.endMs) return VV
        }
        return null
      }
    }

    function uV(VV) {
      return [...VV].sort(((VV, GV) => VV.startMs - GV.startMs))
    }

    function rV(VV, GV) {
      let FV = 1 / 0,
        kV = -1 / 0;
      const iV = VV => {
        FV = Math.min(FV, VV), kV = Math.max(kV, VV)
      };
      for (const lV of [...VV.videoSegments, ...VV.telemetryChunks]) iV(lV.startMs), iV(lV.endMs);
      for (const lV of VV.domEvents) iV(GV.toEpoch(lV.timestamp));
      return FV < kV ? {
        startMs: FV,
        endMs: kV
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class ZV {
      constructor(VV, GV) {
        this.wallNowMs = GV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = GV()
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
      timeAtWall(VV) {
        return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(VV) {
        this.anchorTimeMs = VV, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(VV) {
        this.reanchor(), this.speedState = VV
      }
      reanchor() {
        const VV = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(VV), this.anchorWallMs = VV
      }
    }
    const WV = "bloxd-clock";
    class vV {
      constructor(VV) {
        this.samples = void 0, this.samples = [];
        for (const FV of VV) {
          var GV;
          const VV = FV.data;
          FV.type === UV.e.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === WV && "number" === typeof(null === (GV = VV.payload) || void 0 === GV ? void 0 : GV.epochMs) && this.samples.push({
            domMs: FV.timestamp,
            offsetMs: VV.payload.epochMs - FV.timestamp
          })
        }
        this.samples.sort(((VV, GV) => VV.domMs - GV.domMs))
      }
      toEpoch(VV) {
        return VV + this.offsetAtDom(VV)
      }
      toDom(VV) {
        return VV - this.offsetAtDom(VV)
      }
      offsetAtDom(VV) {
        var GV, FV;
        let kV = 0,
          iV = this.samples.length - 1;
        for (; kV < iV;) {
          const GV = Math.ceil((kV + iV) / 2);
          this.samples[GV].domMs <= VV ? kV = GV : iV = GV - 1
        }
        return null !== (GV = null === (FV = this.samples[kV]) || void 0 === FV ? void 0 : FV.offsetMs) && void 0 !== GV ? GV : 0
      }
    }
    const SV = new Set([UV.g.MouseMove, UV.g.MouseInteraction, UV.g.Scroll, UV.g.Input, UV.g.TouchMove, UV.g.Drag]),
      PV = "bloxd-active",
      HV = "player_death",
      nV = "error",
      xV = {
        $exception: "error",
        [nV]: "error",
        death: "death",
        [HV]: "death"
      };

    function sV(VV, GV, FV) {
      return function(VV, GV) {
        const FV = [];
        for (const kV of VV) {
          let VV = kV.startMs;
          for (const iV of GV) iV.endMs <= VV || iV.startMs >= kV.endMs || (iV.startMs > VV && FV.push({
            startMs: VV,
            endMs: iV.startMs
          }), VV = Math.max(VV, iV.endMs));
          VV < kV.endMs && FV.push({
            startMs: VV,
            endMs: kV.endMs
          })
        }
        return FV
      }(function(VV) {
        const GV = [];
        for (const FV of VV) {
          const VV = GV.at(-1);
          void 0 !== VV && FV.atMs - VV.endMs <= 5e3 ? VV.endMs = FV.atMs : GV.push({
            startMs: FV.atMs,
            endMs: FV.atMs
          })
        }
        return GV
      }(VV), JV([...GV, ...FV])).filter((VV => VV.endMs - VV.startMs >= 1e3))
    }

    function NV(VV) {
      var GV, FV, kV;
      return VV.type === UV.e.IncrementalSnapshot ? SV.has(null !== (FV = null === (kV = VV.data) || void 0 === kV ? void 0 : kV.source) && void 0 !== FV ? FV : -1) : VV.type === UV.e.Custom && (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.tag) === PV
    }
    const zV = {
        [UV.i.MouseDown]: "mouse",
        [UV.i.TouchStart]: "touch"
      },
      bV = {
        [UV.i.MouseUp]: "mouse",
        [UV.i.TouchEnd]: "touch",
        [UV.i.TouchCancel]: "touch"
      };

    function hV(VV) {
      var GV, FV;
      const kV = VV.data;
      if (VV.type !== UV.e.IncrementalSnapshot || (null === kV || void 0 === kV ? void 0 : kV.source) !== UV.g.MouseInteraction) return null;
      const iV = zV[null !== (GV = kV.type) && void 0 !== GV ? GV : -1],
        lV = null !== iV && void 0 !== iV ? iV : bV[null !== (FV = kV.type) && void 0 !== FV ? FV : -1];
      return void 0 === lV ? null : {
        kind: 1 === kV.pointerType ? "touch" : lV,
        change: void 0 === iV ? -1 : 1
      }
    }

    function QV(VV) {
      var GV;
      return VV.type === UV.e.IncrementalSnapshot && (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.source) === UV.g.Scroll
    }

    function VG(VV, GV, FV) {
      const kV = [],
        iV = {},
        lV = (VV, GV) => {
          const FV = iV[VV];
          void 0 !== FV && (kV.push({
            startMs: FV.sinceMs,
            endMs: Math.min(GV, FV.sinceMs + 6e4)
          }), delete iV[VV])
        };
      let fV = 0;
      const KV = VV => {
        for (; fV < FV.length && FV[fV].startMs <= VV; fV++) lV("mouse", FV[fV].startMs), lV("touch", FV[fV].startMs)
      };
      for (const yV of VV) {
        const VV = GV.toEpoch(yV.timestamp);
        KV(VV);
        for (const GV of ["mouse", "touch"]) void 0 !== iV[GV] && VV - iV[GV].sinceMs > 6e4 && lV(GV, VV);
        if (QV(yV)) lV("touch", VV);
        else {
          const GV = hV(yV),
            FV = null === GV ? void 0 : iV[GV.kind];
          1 === (null === GV || void 0 === GV ? void 0 : GV.change) && void 0 === FV ? iV[GV.kind] = {
            count: 1,
            sinceMs: VV
          } : null !== GV && void 0 !== FV && (FV.count += GV.change, 0 === FV.count && lV(GV.kind, VV))
        }
        NV(yV) && kV.push({
          startMs: VV,
          endMs: VV
        })
      }
      return KV(1 / 0), lV("mouse", 1 / 0), lV("touch", 1 / 0), kV.sort(((VV, GV) => VV.startMs - GV.startMs))
    }

    function GG(VV, GV) {
      const FV = [];
      for (const fV of VV)
        if (fV.type === UV.e.Custom) {
          var kV;
          const VV = null === (kV = fV.data) || void 0 === kV ? void 0 : kV.tag,
            iV = void 0 === VV ? void 0 : xV[VV];
          void 0 !== iV && FV.push({
            kind: iV,
            atMs: GV.toEpoch(fV.timestamp)
          })
        } else if (fV.type === UV.e.Plugin) {
        var iV, lV;
        const VV = fV.data;
        "rrweb/console@1" !== (null === VV || void 0 === VV ? void 0 : VV.plugin) || "error" !== (null === (iV = VV.payload) || void 0 === iV ? void 0 : iV.level) && "assert" !== (null === (lV = VV.payload) || void 0 === lV ? void 0 : lV.level) || FV.push({
          kind: "error",
          atMs: GV.toEpoch(fV.timestamp)
        })
      }
      return FV
    }
    const FG = 3e6;
    class kG {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
        this.fetchUrls = VV, this.onUrls = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FV()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const VV = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        VV > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), VV) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(VV) {
        this.inFlight = !0;
        const GV = this.wallNowMs();
        this.lastRefreshWallMs = GV;
        let FV = !1;
        VV().then((VV => {
          this.destroyed || (this.urlsFetchedAtWallMs = GV, this.onUrls(VV))
        })).catch((VV => {
          console.error("Failed to refresh the replay's URLs.", VV), FV = !0
        })).finally((() => {
          this.inFlight = !1, FV && this.request()
        }))
      }
    }
    class iG {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
        this.source = VV, this.description = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(VV) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const GV = this.wallNowMs();
        for (const FV of VV) this.entries.set(FV.sequence, {
          urls: FV,
          fetchedAtWallMs: GV
        })
      }
      get(VV) {
        const GV = this.getFresh(VV);
        return null !== GV ? GV : null === this.source || this.unavailable.has(VV) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(VV) {
        return null === this.getFresh(VV) && !this.unavailable.has(VV)
      }
      request(VV) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const GV = VV.filter((VV => this.needs(VV)));
        GV.length > 0 && this.fetch(this.source, GV.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(VV) {
        const GV = this.entries.get(VV);
        return void 0 === GV ? null : null === this.source || this.wallNowMs() - GV.fetchedAtWallMs < this.refreshableAfterMs ? GV.urls : null
      }
      fetch(VV, GV) {
        this.inFlight = !0;
        const FV = this.wallNowMs();
        VV.load(GV).then((VV => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const kV = new Set;
          for (const GV of VV) this.entries.set(GV.sequence, {
            urls: GV,
            fetchedAtWallMs: FV
          }), kV.add(GV.sequence);
          for (const FV of GV) kV.has(FV) || (console.warn(`Replay sequence ${FV} has no ${this.description}.`), this.unavailable.add(FV))
        })).catch((VV => {
          console.error(`Failed to fetch the replay's ${this.description}.`, VV), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class lG {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FG;
        this.load = GV, this.onLoaded = FV, this.onFailed = kV, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = fG([]), this.hidden = [], this.destroyed = !1, this.chunks = [...VV].sort(((VV, GV) => VV.startMs - GV.startMs)).map((VV => ({
          chunk: VV,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new iG(iV, "telemetry URLs", lV, fV), this.urls.reset(IG(VV))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((VV => "loaded" === VV.status)).length
      }
      update(VV, GV, FV) {
        if (null === this.load || this.destroyed) return;
        const kV = GV.toPosition(VV),
          iV = GV.toTime(kV - 1e4),
          lV = GV.toTime(kV + 6e4 * Math.max(1, FV)),
          fV = GV.toTime(kV + 12e4 * Math.max(1, FV)),
          KV = this.chunks.filter((VV => "idle" === VV.status && VV.chunk.endMs >= iV && VV.chunk.startMs <= fV)).sort(((GV, FV) => dG(VV, GV.chunk) - dG(VV, FV.chunk)));
        this.urls.request(KV.flatMap((VV => {
          var GV;
          let {
            chunk: FV
          } = VV;
          return null !== (GV = FV.sequence) && void 0 !== GV ? GV : []
        })));
        for (const yV of KV) {
          if (this.loading >= 3) return;
          const VV = yV.chunk.startMs <= lV ? this.getUrl(yV.chunk) : null;
          null !== VV && this.startLoad(yV, VV, this.load)
        }
      }
      replaceUrls(VV) {
        this.urls.reset(IG(VV));
        for (const GV of this.chunks) {
          const FV = VV.find((VV => VV.startMs === GV.chunk.startMs && VV.endMs === GV.chunk.endMs));
          void 0 !== FV && (GV.chunk = FV, "failed" === GV.status && (GV.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(VV) {
        var GV;
        if (void 0 === VV.sequence) return null !== (GV = VV.url) && void 0 !== GV ? GV : null;
        const FV = this.urls.get(VV.sequence);
        return "string" === typeof FV ? null : FV.url
      }
      startLoad(VV, GV, FV) {
        VV.status = "loading", VV.attempts++, this.loading++, FV(GV).then((GV => {
          this.destroyed || (VV.status = "loaded", VV.telemetry = GV, this.merge(), this.onLoaded())
        })).catch((GV => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, GV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const VV = function(VV) {
          const GV = [];
          let FV = !1;
          for (const kV of VV) {
            const VV = GV.at(-1);
            if (null === kV.telemetry) {
              FV = !1;
              continue
            }
            const iV = KG(kV.telemetry, kV.chunk);
            void 0 !== VV && FV && kV.chunk.startMs <= VV.endMs + 1e3 ? (VV.telemetry.push(iV), VV.endMs = kV.chunk.endMs) : (GV.push({
              telemetry: [iV],
              endMs: kV.chunk.endMs
            }), FV = !0)
          }
          return GV.map((VV => ({
            telemetry: yG(fG(VV.telemetry), VV.endMs),
            endMs: VV.endMs
          })))
        }(this.chunks);
        this.merged = fG(VV.map((VV => VV.telemetry))), this.hidden = VV.flatMap((VV => function(VV, GV) {
          const FV = [];
          let kV = null;
          for (const {
              atMs: iV,
              event: lV
            }
            of VV.events) "hidden" === lV && null === kV ? kV = iV : "visible" === lV && null !== kV && (FV.push({
            startMs: kV,
            endMs: iV
          }), kV = null);
          return null !== kV && FV.push({
            startMs: kV,
            endMs: GV
          }), JV(FV)
        }(VV.telemetry, VV.endMs)))
      }
    }

    function fG(VV) {
      return {
        inputRecorded: VV.some((VV => VV.keys.length > 0)),
        frames: VV.flatMap((VV => VV.frames)),
        states: VV.flatMap((VV => VV.states)),
        events: VV.flatMap((VV => VV.events)),
        actions: VV.flatMap((VV => VV.actions)),
        keys: VV.flatMap((VV => VV.keys))
      }
    }

    function KG(VV, GV) {
      const {
        actions: FV
      } = VV;
      return !VV.inputRecorded || FV.length > 0 && FV[0].atMs <= GV.startMs + 1 ? VV : {
        ...VV,
        actions: [{
          atMs: GV.startMs,
          bits: 0
        }, ...FV]
      }
    }

    function yG(VV, GV) {
      const FV = VV.actions.at(-1);
      return void 0 === FV || 0 === FV.bits ? VV : {
        ...VV,
        actions: [...VV.actions, {
          atMs: GV,
          bits: 0
        }]
      }
    }

    function IG(VV) {
      return VV.flatMap((VV => {
        let {
          sequence: GV,
          url: FV
        } = VV;
        return void 0 === GV || void 0 === FV ? [] : [{
          sequence: GV,
          url: FV
        }]
      }))
    }

    function dG(VV, GV) {
      return VV < GV.startMs ? GV.startMs - VV : VV > GV.endMs ? 2 * (VV - GV.endMs) : 0
    }
    class XG {
      constructor(VV, GV, FV, kV) {
        this.data = VV, this.domClock = GV, this.timeline = FV, this.options = kV, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new lG(VV.telemetryChunks, kV.loadTelemetryChunk, (() => {
          this.rebuild()
        }), kV.onTelemetryFailed, kV.telemetryUrls), this.rebuild()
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
      update(VV, GV) {
        this.telemetry.update(VV, this.timeline, GV)
      }
      replaceTelemetryUrls(VV) {
        this.telemetry.replaceUrls(VV)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(VV) {
        return this.telemetry.hiddenRanges.some(MG(VV))
      }
      isVideoGapAt(VV) {
        return this.videoGapRanges.some(MG(VV))
      }
      rebuild() {
        const VV = this.telemetry.telemetry,
          GV = this.telemetry.hiddenRanges;
        var FV, kV;
        this.videoGapRanges = sV(VV.frames, this.data.videoSegments, GV), null !== this.activity && (FV = this.activity.hidden, kV = GV, FV.length === kV.length && FV.every(((VV, GV) => VV.startMs === kV[GV].startMs && VV.endMs === kV[GV].endMs))) || (this.activity = {
          hidden: GV,
          ranges: VG(this.data.domEvents, this.domClock, GV)
        }), this.inactiveRangeList = function(VV, GV, FV, kV) {
          const iV = [...GV];
          if (VV.length > 0) {
            let GV = FV.startMs;
            for (const lV of [...VV, {
                startMs: FV.endMs,
                endMs: FV.endMs
              }]) {
              const VV = lV.startMs - 1e3;
              VV - GV >= kV && iV.push({
                startMs: GV,
                endMs: VV
              }), GV = Math.max(GV, lV.endMs)
            }
          }
          return JV(iV).filter((VV => VV.endMs - VV.startMs >= kV))
        }(this.activity.ranges, GV, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(VV) {
          const {
            timeline: GV
          } = VV;
          return [...GG(VV.domEvents, VV.domClock), ...VV.telemetry.events.filter((VV => {
            let {
              event: GV
            } = VV;
            return "contextLost" === GV
          })).map((VV => {
            let {
              atMs: GV
            } = VV;
            return {
              kind: "graphicsCrash",
              atMs: GV
            }
          })), ...VV.hidden.map((VV => ({
            kind: "hidden",
            atMs: VV.startMs,
            endMs: VV.endMs
          }))), ...VV.extraMarkers].filter((VV => VV.atMs >= GV.startMs && VV.atMs <= GV.endMs && (GV.contains(VV.atMs) || GV.contains(VV.atMs - 1)))).sort(((VV, GV) => VV.atMs - GV.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: VV,
          extraMarkers: this.data.markers,
          hidden: GV,
          timeline: this.timeline
        })
      }
    }

    function MG(VV) {
      return GV => VV >= GV.startMs && VV < GV.endMs
    }
    class LG {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (VV, GV, FV) => {
            let {
              replayer: kV
            } = FV;
            this.record(VV), GV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(kV)
            })))
          }
        }
      }
      settle(VV) {
        const GV = VV.iframe.contentDocument;
        if (null === GV || void 0 === GV || !GV.documentElement.classList.contains("rrweb-paused")) return;
        const FV = VV.getMetaData().startTime + VV.getCurrentTime();
        ! function(VV, GV, FV, kV) {
          for (const iV of VV) {
            const VV = iV.effect,
              lV = FV.get(GV.getId(VV.target)),
              fV = void 0 === lV ? 1 / 0 : kV - lV,
              KV = Math.min(Math.max(fV, Number(iV.currentTime)), Number(VV.getComputedTiming().endTime));
            Number.isFinite(KV) && (iV.currentTime = KV)
          }
        }(GV.getAnimations(), VV.getMirror(), this.addedAt, FV)
      }
      record(VV) {
        if (VV.type === UV.e.FullSnapshot) this.addedAt.clear();
        else if (VV.type === UV.e.IncrementalSnapshot && VV.data.source === UV.g.Mutation) {
          for (const {
              id: GV
            }
            of VV.data.removes) this.addedAt.delete(GV);
          for (const {
              node: GV
            }
            of VV.data.adds) this.addedAt.set(GV.id, VV.timestamp)
        }
      }
    }
    const jG = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      RG = new Set(["srcset", "imagesrcset"]),
      eG = new Set(["to", "from", "by", "values"]),
      gG = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      YG = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      wG = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      oG = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      OG = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      tG = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      qG = /^data:image\/(?!svg)/i,
      AG = "about:invalid";

    function TG(VV, GV) {
      let {
        hosts: FV
      } = GV, kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const iV = VV.trim();
      if (/[\\\u0000-\u001f]/.test(iV)) return !1;
      if (!tG.test(iV)) return !0;
      let lV;
      try {
        lV = new URL(iV.startsWith("//") ? `https:${iV}` : iV)
      } catch {
        return !1
      }
      return "data:" === lV.protocol ? kV ? "text/css" !== iV.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qG.test(iV) : "blob:" === lV.protocol || ("http:" === lV.protocol || "https:" === lV.protocol) && FV.some((VV => lV.hostname === VV || lV.hostname.endsWith(`.${VV}`)))
    }

    function cG(VV, GV) {
      return VV.replace(YG, (function(VV) {
        for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
        if (TG(kV.slice(0, 7).find((VV => "string" === typeof VV)), GV, !0)) return VV;
        const lV = VV.slice(0, 4).toLowerCase();
        return "url(" === lV ? `url("${AG}")` : "@imp" === lV ? `@import "${AG}"` : `"${AG}"`
      }))
    }

    function pG(VV) {
      return OG.test(VV.replace(YG, '""'))
    }

    function aG(VV) {
      let GV = "between";
      for (let FV = 0; FV < VV.length; FV++) {
        const kV = VV[FV];
        if ("/" === kV && "*" === VV[FV + 1]) {
          if (FV = VV.indexOf("*/", FV + 2), -1 === FV) return "open";
          FV++, GV = "between"
        } else if ('"' === kV || "'" === kV) {
          for (FV++; FV < VV.length && VV[FV] !== kV && !/[\n\r\f]/.test(VV[FV]); FV++) "\\" === VV[FV] && FV++;
          if (FV >= VV.length) return "open";
          GV = "token"
        } else "\\" === kV ? (FV++, GV = "token") : ";" === kV || "{" === kV || "}" === kV ? GV = "between" : /\s/.test(kV) || (GV = "token")
      }
      return GV
    }

    function BG(VV, GV) {
      const FV = cG(VV, GV);
      if (pG(FV) || "open" === aG(FV)) return "";
      if (!FV.includes("\\")) return FV;
      const kV = function(VV) {
        return VV.replace(oG, ((VV, GV, FV) => void 0 !== GV ? String.fromCodePoint(Math.min(parseInt(GV, 16), 1114111)) : null !== FV && void 0 !== FV ? FV : ""))
      }(FV);
      return cG(kV, GV) !== kV || pG(kV) ? "" : FV
    }

    function mG(VV, GV) {
      const FV = wG.test(VV) ? BG(VV, GV) : VV;
      return FV.split("/* rr_split */").every((VV => "between" === aG(VV))) ? FV : ""
    }

    function DG(VV, GV, FV) {
      if ("string" === typeof GV) {
        const kV = VV.toLowerCase();
        if (gG.has(kV)) return null;
        if (RG.has(kV)) return function(VV, GV) {
          return VV.split(",").every((VV => {
            const FV = VV.trim().split(/\s+/)[0];
            return void 0 === FV || "" === FV || TG(FV, GV)
          }))
        }(GV, FV) ? GV : null;
        if (eG.has(kV)) {
          return GV.split(";").every((VV => TG(VV, FV))) ? DG("", GV, FV) : null
        }
        return jG.has(kV) ? TG(GV, FV) ? GV : null : "_csstext" === kV ? mG(GV, FV) : wG.test(GV) ? BG(GV, FV) : GV
      }
      if (Array.isArray(GV)) return GV.map((VV => DG("", VV, FV)));
      if (null !== GV && "object" === typeof GV) {
        const kV = "style" === VV.toLowerCase(),
          iV = {};
        for (const [VV, fV] of Object.entries(GV)) iV[VV] = DG(kV ? "" : VV, fV, FV);
        const {
          id: lV
        } = iV;
        if ("number" === typeof lV && FV.styleTextIds.has(lV))
          for (const VV of ["textContent", "value"]) {
            const GV = iV[VV];
            "string" === typeof GV && (iV[VV] = mG(GV, FV))
          }
        return iV
      }
      return GV
    }

    function CG(VV, GV) {
      const FV = (VV, kV) => {
        if (null === VV || "object" !== typeof VV) return;
        const iV = VV;
        if (GV(iV, kV), Array.isArray(iV.childNodes))
          for (const GV of iV.childNodes) FV(GV, iV.id)
      };
      for (const kV of VV) {
        const VV = kV.data;
        if (kV.type === UV.e.FullSnapshot) FV(null === VV || void 0 === VV ? void 0 : VV.node, null);
        else if (kV.type === UV.e.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
          for (const GV of VV.adds) FV(null === GV || void 0 === GV ? void 0 : GV.node, null === GV || void 0 === GV ? void 0 : GV.parentId)
      }
    }

    function UG(VV) {
      const GV = new Set,
        FV = [];
      CG(VV, ((VV, kV) => {
        let {
          id: iV,
          tagName: lV
        } = VV;
        "number" === typeof iV && ("string" === typeof lV && "style" === lV.toLowerCase() && GV.add(iV), FV.push({
          id: iV,
          parentId: kV
        }))
      }));
      const kV = new Set;
      for (const {
          id: iV,
          parentId: lV
        }
        of FV) "number" === typeof lV && GV.has(lV) && kV.add(iV);
      return kV
    }
    const JG = {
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
      EG = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      uG = "(min-width: 0px)",
      rG = "(not (min-width: 0px))",
      ZG = /@media\b[^{;]*/gi,
      WG = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      vG = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      SG = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function PG(VV) {
      const GV = VV.attributes,
        FV = null === GV || void 0 === GV ? void 0 : GV.rel,
        kV = null === GV || void 0 === GV ? void 0 : GV.href;
      return "link" === VV.tagName && "string" === typeof FV && FV.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kV ? kV : null
    }

    function HG(VV) {
      const GV = new Map;
      CG(VV, (VV => {
        const FV = PG(VV);
        null !== FV && GV.set(VV.id, FV)
      }));
      const FV = new Map;
      for (const iV of VV) {
        const VV = iV.data;
        if (iV.type === UV.e.IncrementalSnapshot && (null === VV || void 0 === VV ? void 0 : VV.source) === UV.g.Mutation)
          for (const iV of null !== (kV = VV.attributes) && void 0 !== kV ? kV : []) {
            var kV;
            const VV = iV.attributes._cssText,
              lV = GV.get(iV.id);
            "string" !== typeof VV || void 0 === lV || FV.has(lV) || FV.set(lV, VV)
          }
      }
      return FV
    }

    function nG(VV, GV, FV) {
      var kV;
      if ("string" === typeof VV) {
        if (!GV) return VV;
        const kV = function(VV) {
          return VV.replace(vG, "$1-webkit-mask-clip: $3; $2")
        }(VV);
        return null === FV.pointer ? kV : function(VV, GV) {
          return VV.replace(ZG, (VV => VV.replace(WG, ((VV, FV, kV) => {
            const iV = FV.toLowerCase(),
              lV = JG[GV][iV];
            if (void 0 === kV) return "none" === lV ? rG : uG;
            const fV = kV.toLowerCase();
            return EG[iV].includes(fV) ? fV === lV ? uG : rG : VV
          }))))
        }(kV, FV.pointer)
      }
      if (Array.isArray(VV)) {
        let GV = !1;
        const kV = VV.map((VV => {
          const kV = nG(VV, !1, FV);
          return GV ||= kV !== VV, kV
        }));
        return GV ? kV : VV
      }
      if (null === VV || "object" !== typeof VV) return VV;
      const iV = function(VV, GV) {
          const FV = VV.attributes,
            kV = PG(VV),
            iV = null !== kV && void 0 === (null === FV || void 0 === FV ? void 0 : FV._cssText) ? GV.sheets.get(kV) : void 0;
          return void 0 === iV ? VV : {
            ...VV,
            attributes: {
              ...FV,
              _cssText: iV
            }
          }
        }(VV, FV),
        {
          id: lV
        } = iV,
        fV = "number" === typeof lV && FV.styleTextIds.has(lV);
      let KV = null;
      for (const [yV, IV] of Object.entries(iV)) {
        const VV = nG(IV, SG.has(yV) || fV && ("textContent" === yV || "value" === yV), FV);
        VV !== IV && (KV ??= {
          ...iV
        }, KV[yV] = VV)
      }
      return null !== (kV = KV) && void 0 !== kV ? kV : iV
    }
    const xG = "brv-styles",
      sG = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      NG = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${sG.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class zG {
      static create(VV, GV, FV, kV, iV, lV, fV, KV) {
        if (!GV.some((VV => VV.type === UV.e.FullSnapshot))) return null;
        const yV = function(VV, GV) {
          const FV = {
            sheets: HG(VV),
            styleTextIds: UG(VV),
            pointer: GV
          };
          return VV.map((VV => {
            if (VV.type !== UV.e.FullSnapshot && VV.type !== UV.e.IncrementalSnapshot) return VV;
            const GV = nG(VV.data, !1, FV);
            return GV === VV.data ? VV : {
              ...VV,
              data: GV
            }
          }))
        }(function(VV, GV) {
          const FV = {
            hosts: GV,
            styleTextIds: UG(VV)
          };
          return VV.map((VV => VV.type === UV.e.Meta ? VV : {
            ...VV,
            data: DG("data", VV.data, FV)
          }))
        }(GV, lV), FV);
        return new zG(VV, yV, kV, iV, fV, KV)
      }
      constructor(VV, GV, FV, kV, iV, lV) {
        var fV, KV, yV, IV;
        this.domClock = FV, this.canvasSelectors = kV, this.videoLayer = iV, this.replayer = void 0, this.pausedAnimations = new LG, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (fV = null === (KV = GV[0]) || void 0 === KV ? void 0 : KV.timestamp) && void 0 !== fV ? fV : 0, this.lastDomMs = null !== (yV = null === (IV = GV.at(-1)) || void 0 === IV ? void 0 : IV.timestamp) && void 0 !== yV ? yV : 0, this.replayer = new UV.m(GV, {
          root: VV,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: sG
        }), this.replayer.on("resize", (VV => {
          const {
            width: GV,
            height: FV
          } = VV;
          lV({
            width: GV,
            height: FV
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(VV, GV) {
        const FV = this.domOffsetAt(VV);
        GV ? this.replayer.play(FV) : this.replayer.pause(FV), this.lastDomCheckMs = performance.now()
      }
      update(VV, GV, FV) {
        FV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FV, this.placeVideoOverCanvas()), GV && FV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FV, this.checkDrift(VV))
      }
      setSpeed(VV) {
        this.replayer.setConfig({
          speed: VV
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(VV) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
      }
      checkDrift(VV) {
        const GV = this.domOffsetAt(VV);
        GV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - GV) > 400 && this.replayer.play(GV)
      }
      placeVideoOverCanvas() {
        const VV = this.replayer.iframe.contentDocument,
          GV = null === VV ? null : function(VV, GV) {
            for (const FV of GV) {
              const GV = VV.querySelector(FV);
              if (null !== GV) return GV
            }
            return null
          }(VV, this.canvasSelectors),
          FV = this.videoLayer.element;
        null !== GV ? (FV.previousSibling !== GV && GV.after(FV), FV.style.display = "", FV.style.left = `${GV.offsetLeft}px`, FV.style.top = `${GV.offsetTop}px`, FV.style.width = `${GV.offsetWidth}px`, FV.style.height = `${GV.offsetHeight}px`) : FV.style.display = "none"
      }
    }
    const bG = {
      width: 1280,
      height: 720
    };
    class hG {
      constructor(VV, GV) {
        this.root = VV, this.onViewportChanged = GV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(VV)
      }
      setViewport(VV) {
        var GV;
        null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (GV = this.viewport) || void 0 === GV ? void 0 : GV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var VV;
        const GV = null !== (VV = this.viewport) && void 0 !== VV ? VV : bG,
          FV = this.root.getBoundingClientRect(),
          kV = Math.min(FV.width / GV.width, FV.height / GV.height),
          iV = (FV.width - GV.width * kV) / 2,
          lV = (FV.height - GV.height * kV) / 2;
        this.element.style.transform = `translate(${iV}px, ${lV}px) scale(${kV})`
      }
    }
    class QG {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FG;
        this.urls = void 0, this.urls = new iG(VV, "video URLs", GV, FV)
      }
      reset(VV) {
        this.urls.reset(VV.flatMap((VV => {
          var GV;
          return null !== (GV = function(VV) {
            return "url" in VV ? null === VV.url ? null : {
              sequence: VV.sequence,
              url: VV.url
            } : void 0 === VV.partUrls ? null : {
              sequence: VV.sequence,
              partUrls: VV.partUrls
            }
          }(VV)) && void 0 !== GV ? GV : []
        })))
      }
      get(VV) {
        return this.urls.get(VV)
      }
      update(VV, GV, FV) {
        this.urls.request(function(VV, GV, FV, kV) {
          return VV.filter((VV => VV.endMs > GV && VV.startMs < GV + FV && kV(VV.sequence))).map((VV => VV.sequence))
        }(VV, GV, 12e4 * Math.max(1, FV), (VV => this.urls.needs(VV))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function VF(VV, GV, FV) {
      const kV = [];
      let iV = VV.length,
        lV = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, VV.length)
      }, (() => (async () => {
        for (; lV < iV;) {
          const KV = lV++;
          try {
            kV[KV] = await GV(VV[KV], FV)
          } catch (fV) {
            if (FV.aborted) throw fV;
            console.warn(`Replay video part ${KV} failed to load; playing the parts before it.`, fV), iV = Math.min(iV, KV)
          }
        }
      })()))), kV.slice(0, iV)
    }

    function GF(VV) {
      const GV = [];
      let FV = 0;
      for (const dV of VV) GV.push(FV), FV += dV.byteLength;
      let kV = 0;
      const iV = FV => {
          for (; GV[kV] > FV;) kV--;
          for (; kV + 1 < GV.length && GV[kV + 1] <= FV;) kV++;
          return VV[kV][FV - GV[kV]]
        },
        lV = VV => iV(VV) * 2 ** 24 + 65536 * iV(VV + 1) + 256 * iV(VV + 2) + iV(VV + 3);
      let fV = 0,
        KV = !1,
        yV = !1,
        IV = 0;
      for (; fV + 8 <= FV;) {
        const VV = String.fromCharCode(iV(fV + 4), iV(fV + 5), iV(fV + 6), iV(fV + 7));
        let GV = lV(fV);
        if (1 === GV) {
          if (fV + 16 > FV) break;
          GV = lV(fV + 8) * 2 ** 32 + lV(fV + 12)
        } else 0 === GV && (GV = FV - fV);
        if (GV < 8 || fV + GV > FV) break;
        fV += GV, "moov" === VV ? KV = !0 : "moof" === VV ? yV = !0 : "mdat" === VV && yV ? (yV = !1, IV = fV) : !yV && IV > 0 && (IV = fV)
      }
      return KV && IV > 0 ? IV : null
    }
    async function FF(VV, GV) {
      const FV = await fetch(VV, {
        signal: GV
      });
      if (!FV.ok) throw new Error(`HTTP ${FV.status}`);
      return FV.arrayBuffer()
    }
    class kF {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FF,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = VV, this.capacity = GV, this.blobs = new Map
      }
      get(VV, GV) {
        const FV = iF(VV, GV),
          kV = this.blobs.get(FV);
        return void 0 === kV ? null : (this.remember(FV, kV), kV)
      }
      async load(VV, GV, FV) {
        const kV = await VF(GV, this.fetchPart, FV),
          iV = function(VV) {
            const GV = VV.map((VV => new Uint8Array(VV))),
              FV = GF(GV);
            return null === FV ? null : new Blob(function(VV, GV) {
              const FV = [];
              let kV = GV;
              for (const iV of VV) {
                if (kV <= 0) break;
                FV.push(iV.byteLength <= kV ? iV : iV.subarray(0, kV)), kV -= iV.byteLength
              }
              return FV
            }(GV, FV), {
              type: "video/mp4"
            })
          }(kV);
        return null !== iV && kV.length === GV.length && this.remember(iF(VV, GV.length), iV), iV
      }
      remember(VV, GV) {
        this.blobs.delete(VV), this.blobs.set(VV, GV), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function iF(VV, GV) {
      return `${VV}/${GV}`
    }

    function lF(VV) {
      const GV = function(VV) {
        return VV.map(((GV, FV) => {
          const kV = VV[FV + 1];
          return void 0 === kV ? GV.endMs : Math.min(GV.endMs, kV.startMs)
        }))
      }(VV);
      return VV.map(((VV, FV) => ({
        ...VV,
        endMs: GV[FV]
      }))).filter((VV => VV.endMs > VV.startMs))
    }

    function fF(VV, GV) {
      let FV = 0,
        kV = VV.length - 1;
      for (; FV <= kV;) {
        const iV = FV + kV >> 1,
          lV = VV[iV];
        if (GV < lV.startMs) kV = iV - 1;
        else {
          if (!(GV >= lV.endMs)) return lV;
          FV = iV + 1
        }
      }
      return null
    }

    function KF(VV, GV) {
      return (GV - VV.startMs) / 1e3
    }

    function yF(VV) {
      return Math.max(.4, .1 * VV)
    }

    function IF(VV) {
      return Math.max(.0625, Math.min(16, VV))
    }
    class dF {
      constructor(VV, GV, FV, kV, iV, lV, fV) {
        this.still = GV, this.clock = FV, this.frameDurationS = kV, this.wallNowMs = iV, this.onLoadFailed = fV, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kF, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = lF(VV), this.segmentUrls = new QG(lV), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(VV) {
        var GV, FV;
        const kV = null !== (GV = null !== (FV = fF(this.segments, VV)) && void 0 !== FV ? FV : this.segments.find((GV => GV.startMs > VV))) && void 0 !== GV ? GV : this.segments.at(-1);
        return void 0 === kV ? null : {
          width: kV.width,
          height: kV.height
        }
      }
      failedAt(VV) {
        const GV = fF(this.segments, VV);
        return null !== GV && this.failed.has(GV.sequence)
      }
      replaceSegments(VV, GV) {
        for (const FV of this.slots.values()) this.release(FV);
        this.slots.clear(), this.failed.clear(), this.segments = lF(VV), this.segmentUrls.reset(this.segments), this.still = GV
      }
      update(VV) {
        var GV, FV;
        this.segmentUrls.update(this.segments, VV, this.clock.speed);
        const kV = fF(this.segments, VV),
          iV = function(VV, GV) {
            const FV = VV.find((VV => VV.startMs > GV));
            return void 0 === FV ? null : FV.startMs - GV <= ("parts" in FV ? 15e3 : 8e3) ? FV : null
          }(this.segments, VV);
        this.evictExcept([kV, iV, null !== (GV = null === (FV = this.shown) || void 0 === FV ? void 0 : FV.segment) && void 0 !== GV ? GV : null]), null !== iV && this.getSlot(iV), this.showStill(null === kV ? function(VV, GV, FV) {
          if (null === GV) return null;
          const kV = VV.at(-1);
          return void 0 === kV ? FV >= GV.atMs - 1e4 ? GV : null : FV >= kV.endMs && Math.abs(GV.atMs - kV.endMs) <= 1e4 ? GV : null
        }(this.segments, this.still, VV) : null);
        const lV = null === kV ? null : this.getSlot(kV);
        if (null !== lV) {
          this.sync(lV, KF(lV.segment, VV)), lV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !lV.video.seeking && this.show(lV);
          for (const VV of this.slots.values()) VV === lV || VV.video.paused || VV.video.pause()
        } else {
          null === kV && this.show(null);
          for (const VV of this.slots.values()) VV.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: VV,
          sumAbsDriftMs: GV,
          maxAbsDriftMs: FV,
          withinOneFrame: kV,
          seeks: iV
        } = this.stats;
        return {
          frames: VV,
          meanAbsDriftMs: 0 === VV ? 0 : GV / VV,
          maxAbsDriftMs: FV,
          withinOneFrame: 0 === VV ? 1 : kV / VV,
          seeks: iV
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
        for (const VV of this.slots.values()) this.release(VV);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(VV, GV) {
        const {
          video: FV
        } = VV;
        if (FV.seeking) return;
        const {
          playing: kV,
          speed: iV
        } = this.clock, lV = kV && iV < 16, fV = function(VV) {
          let {
            targetS: GV,
            currentS: FV,
            playing: kV,
            speed: iV,
            frameDurationS: lV
          } = VV;
          const fV = FV - GV;
          if (!kV) return Math.abs(fV) > lV / 2 ? {
            kind: "seek",
            mediaTimeS: GV
          } : {
            kind: "none"
          };
          if (Math.abs(fV) > yF(iV)) return {
            kind: "seek",
            mediaTimeS: GV
          };
          if (Math.abs(fV) < lV / 4) return {
            kind: "rate",
            playbackRate: IF(iV)
          };
          const KV = iV - fV / .5;
          return {
            kind: "rate",
            playbackRate: IF(Math.max(.5 * iV, Math.min(1.5 * iV, KV)))
          }
        }({
          targetS: GV,
          currentS: FV.currentTime,
          playing: lV,
          speed: iV,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === fV.kind) {
          const GV = this.seekLatencyS * iV,
            KV = kV ? lV ? Math.min(GV, yF(iV) / 2) : GV : 0;
          VV.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, lV && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), FV.currentTime = Math.max(0, fV.mediaTimeS + KV)
        } else "rate" === fV.kind && Math.abs(FV.playbackRate - fV.playbackRate) > .001 && (FV.playbackRate = fV.playbackRate);
        lV && FV.paused && FV.currentTime < FV.duration ? (FV.playbackRate = IF(iV), FV.play().catch((VV => {
          console.warn("Replay video refused to play.", VV)
        }))) : lV || FV.paused || FV.pause()
      }
      getSlot(VV) {
        const GV = this.slots.get(VV.sequence);
        if (void 0 !== GV) return GV;
        const FV = "parts" in VV ? this.blobs.get(VV.sequence, VV.parts) : null,
          kV = null === FV ? this.segmentUrls.get(VV.sequence) : null;
        if ("pending" === kV) return null;
        if ("failed" === kV) return this.failed.has(VV.sequence) || (console.error(`Replay video segment ${VV.sequence} has no URLs to load.`), this.markFailed(VV)), null;
        const iV = document.createElement("video");
        iV.className = "brv-video", iV.muted = !0, iV.playsInline = !0, iV.preload = "auto", iV.disablePictureInPicture = !0;
        const lV = {
          segment: VV,
          video: iV,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== FV ? this.playBlob(lV, FV) : null !== kV && ("url" in kV ? iV.src = kV.url : this.loadParts(lV, kV.partUrls)), iV.addEventListener("seeked", (() => {
          if (null !== lV.seekStartedWallMs) {
            const VV = (this.wallNowMs() - lV.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, VV), lV.seekStartedWallMs = null
          }
        })), iV.addEventListener("loadeddata", (() => {
          this.slots.get(VV.sequence) === lV && this.failed.delete(VV.sequence)
        })), iV.addEventListener("error", (() => {
          this.slots.get(VV.sequence) === lV && (console.error(`Replay video segment ${VV.sequence} failed to load.`, iV.error), this.markFailed(VV))
        })), this.watchFrames(lV), this.element.appendChild(iV), this.slots.set(VV.sequence, lV), lV
      }
      loadParts(VV, GV) {
        this.blobs.load(VV.segment.sequence, GV, VV.abort.signal).then((GV => {
          if (this.slots.get(VV.segment.sequence) === VV) return null === GV ? (console.error(`Replay video segment ${VV.segment.sequence} has no playable parts.`), void this.markFailed(VV.segment)) : void this.playBlob(VV, GV)
        }), (GV => {
          this.slots.get(VV.segment.sequence) === VV && (console.error(`Replay video segment ${VV.segment.sequence} failed to load.`, GV), this.markFailed(VV.segment))
        }))
      }
      playBlob(VV, GV) {
        VV.objectUrl = URL.createObjectURL(GV), VV.video.src = VV.objectUrl
      }
      markFailed(VV) {
        this.failed.add(VV.sequence), this.onLoadFailed()
      }
      showStill(VV) {
        const GV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
        null !== GV && this.stillImage.getAttribute("src") !== GV.url && (this.stillImage.src = GV.url);
        const FV = null !== GV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        FV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FV), this.stillShown = FV)
      }
      show(VV) {
        var GV;
        this.shown !== VV && (null === (GV = this.shown) || void 0 === GV || GV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
      }
      evictExcept(VV) {
        for (const [GV, FV] of this.slots) VV.includes(FV.segment) || (this.release(FV), this.slots.delete(GV))
      }
      release(VV) {
        this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
      }
      watchFrames(VV) {
        const {
          video: GV
        } = VV;
        if ("function" !== typeof GV.requestVideoFrameCallback) return;
        const FV = (kV, iV) => {
          if (!this.slots.has(VV.segment.sequence)) return;
          const lV = GV.ownerDocument.defaultView,
            fV = null === lV ? 0 : lV.performance.timeOrigin - performance.timeOrigin,
            KV = KF(VV.segment, this.clock.timeAtWall(iV.expectedDisplayTime + fV)),
            yV = this.lastPresented,
            IV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== yV && yV.slot === VV && IV && this.clock.playing && iV.mediaTime > yV.mediaTimeS) {
            const VV = Math.abs(function(VV, GV, FV) {
              return FV < VV ? 1e3 * (FV - VV) : 1e3 * Math.max(0, FV - GV)
            }(yV.mediaTimeS, iV.mediaTime, yV.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += VV, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, VV), VV <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: VV,
            mediaTimeS: iV.mediaTime,
            clockMediaTimeS: KV
          }, GV.requestVideoFrameCallback(FV)
        };
        GV.requestVideoFrameCallback(FV)
      }
    }
    const XF = 1 / 30,
      MF = ["#noa-canvas", "#noa-container"];
    class LF {
      constructor(VV, GV) {
        var FV, kV, iV, lV, fV, KV, yV, IV;
        let dV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.PX = () => {
          this.frame = requestAnimationFrame(this.PX);
          const VV = performance.now();
          this.applySkips();
          const GV = this.clock.timeMs();
          this.annotations.update(GV, this.clock.speed), this.videoLayer.update(GV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(GV)) : this.domLayer.update(GV, this.clock.playing, VV);
          const FV = this.getState();
          (null === this.lastState || function(VV, GV) {
            return Object.keys(VV).some((FV => "positionMs" === FV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(GV.positionMs / 1e3) : VV[FV] !== GV[FV]))
          }(FV, this.lastState)) && this.emitState(FV)
        };
        const XV = () => performance.now();
        this.lowFps = null !== (FV = dV.lowFps) && void 0 !== FV ? FV : 25;
        const MV = new vV(GV.domEvents);
        this.timeline = new EV(GV.windows.length > 0 ? GV.windows : [rV(GV, MV)]), this.chapters = [...GV.chapters].sort(((VV, GV) => VV.startMs - GV.startMs)), this.annotations = new XG(GV, MV, this.timeline, {
          inactivityThresholdMs: null !== (kV = dV.inactivityThresholdMs) && void 0 !== kV ? kV : 1e4,
          loadTelemetryChunk: null !== (iV = dV.loadTelemetryChunk) && void 0 !== iV ? iV : null,
          telemetryUrls: null !== (lV = dV.telemetryUrls) && void 0 !== lV ? lV : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new kG(null !== (fV = dV.refreshUrls) && void 0 !== fV ? fV : null, (VV => {
          this.videoLayer.replaceSegments(uV(VV.videoSegments), VV.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(VV.telemetryChunks)
        })), this.clock = new ZV(this.timeline.startMs, XV), this.stage = new hG(VV, (() => {
          var VV;
          null === (VV = this.domLayer) || void 0 === VV || VV.invalidateCanvasRect()
        })), this.videoLayer = new dF(uV(GV.videoSegments), GV.still, this.clock, XF, XV, null !== (KV = dV.segmentUrls) && void 0 !== KV ? KV : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = zG.create(this.stage.element, GV.domEvents, GV.recordedPointer, MV, null !== (yV = dV.canvasSelectors) && void 0 !== yV ? yV : MF, null !== (IV = dV.resourceHosts) && void 0 !== IV ? IV : [], this.videoLayer, (VV => {
          this.stage.setViewport(VV)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.PX()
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
      subscribe(VV) {
        return this.listeners.add(VV), VV(this.getState()), () => {
          this.listeners.delete(VV)
        }
      }
      getState() {
        const VV = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(VV),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(VV),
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
      seekToPosition(VV) {
        this.seekToTime(this.timeline.toTime(VV))
      }
      seekBy(VV) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
      }
      stepFrame(VV) {
        this.clock.pause(), this.seekBy(VV * XF * 1e3)
      }
      setSpeed(VV) {
        var GV;
        this.clock.setSpeed(VV), null === (GV = this.domLayer) || void 0 === GV || GV.setSpeed(VV), this.emit()
      }
      setSkipInactive(VV) {
        this.skipInactive = VV, this.emit()
      }
      goToChapter(VV) {
        const GV = this.clock.timeMs(),
          FV = 1 === VV ? this.chapters.find((VV => VV.startMs > GV + 500)) : this.chapters.findLast((VV => VV.startMs < GV - 2e3));
        void 0 !== FV && this.seekToTime(FV.startMs)
      }
      destroy() {
        var VV;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(VV) {
        return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var VV;
        if (!this.clock.playing) return;
        const GV = this.clock.timeMs(),
          FV = this.timeline.nextPlayableTime(GV);
        if (null === FV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const kV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => FV >= VV.startMs && FV < VV.endMs - 500)) : void 0,
          iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.endMs) && void 0 !== VV ? VV : FV;
        iV !== GV && this.seekToTime(iV)
      }
      seekToTime(VV) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var VV;
        null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(VV) {
        this.lastState = VV;
        for (const GV of this.listeners) GV(VV)
      }
    }
    const jF = 2500,
      RF = 5;

    function eF(VV) {
      let {
        label: GV,
        held: FV,
        wide: kV = !1
      } = VV;
      return (0, eV.jsx)("span", {
        className: `brv-key${FV?" brv-key-held":""}${kV?" brv-key-wide":""}`,
        children: GV
      })
    }
    const gF = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function YF(VV) {
      const [GV, FV] = (0, kV.useState)({
        bits: 0,
        presses: []
      });
      return (0, kV.useEffect)((() => {
        let GV = 0,
          kV = "";
        const iV = () => {
          GV = requestAnimationFrame(iV);
          const lV = VV.timeline.toTime(VV.getPositionMs()),
            {
              actions: fV,
              keys: KV
            } = VV.input,
            MV = function(VV, GV) {
              const FV = IV(VV, GV);
              return FV < 0 ? 0 : VV[FV].bits
            }(fV, lV),
            LV = function(VV, GV, FV, kV) {
              const iV = Math.floor(GV / FV) * FV,
                lV = new Map;
              for (let fV = IV(VV, iV + FV); fV >= 0 && VV[fV].atMs >= iV; fV--) {
                const GV = VV[fV];
                if (!GV.down || !GV.inPlay || GV.atMs === iV + FV) continue;
                const kV = {
                    code: GV.code,
                    unbound: yV(GV)
                  },
                  KV = dV(kV),
                  IV = lV.get(KV);
                void 0 === IV ? lV.set(KV, {
                  key: kV,
                  presses: 1
                }) : IV.presses++
              }
              return [...lV].sort(((VV, GV) => XV([VV[0], VV[1].presses], [GV[0], GV[1].presses]))).slice(0, kV).map((VV => {
                let [, {
                  key: GV
                }] = VV;
                return GV
              }))
            }(KV, lV, jF, RF),
            jV = `${MV};${LV.map((VV=>dV(VV))).join(",")}`;
          jV !== kV && (kV = jV, FV({
            bits: MV,
            presses: LV
          }))
        };
        return iV(), () => {
          cancelAnimationFrame(GV)
        }
      }), [VV]), GV
    }

    function wF(VV) {
      let {
        controller: GV,
        labels: FV
      } = VV;
      const {
        bits: kV,
        presses: iV
      } = YF(GV), lV = VV => function(VV, GV) {
        return 0 !== (VV & 1 << fV.indexOf(GV))
      }(kV, VV);
      return (0, eV.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, eV.jsx)("div", {
          className: "brv-input-slot",
          children: iV.map((VV => {
            const GV = LV(VV.code);
            return (0, eV.jsx)("span", {
              className: VV.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: VV.unbound ? FV.unboundKey(GV) : GV
            }, dV(VV))
          }))
        }), (0, eV.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, eV.jsxs)("div", {
            className: "brv-keys",
            children: [(0, eV.jsx)("div", {
              className: "brv-keys-row",
              children: (0, eV.jsx)(eF, {
                label: "W",
                held: lV("forward")
              })
            }), (0, eV.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eV.jsx)(eF, {
                label: "A",
                held: lV("left")
              }), (0, eV.jsx)(eF, {
                label: "S",
                held: lV("backward")
              }), (0, eV.jsx)(eF, {
                label: "D",
                held: lV("right")
              })]
            }), (0, eV.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, eV.jsx)(eF, {
                label: "Shift",
                held: lV("sprint")
              }), (0, eV.jsx)(eF, {
                label: "Ctrl",
                held: lV("crouch")
              }), (0, eV.jsx)(eF, {
                label: "Space",
                held: lV("jump"),
                wide: !0
              })]
            })]
          }), (0, eV.jsx)("div", {
            className: "brv-mouse",
            children: gF.map((VV => {
              let {
                action: GV,
                className: FV
              } = VV;
              return (0, eV.jsx)("span", {
                className: `${FV}${lV(GV)?" brv-key-held":""}`
              }, GV)
            }))
          })]
        })]
      })
    }
    const oF = {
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
      fps: VV => `${VV} FPS`,
      keys: "Keys",
      unboundKey: VV => `${VV} does nothing here`,
      unboundKeys: VV => `${VV} did nothing`
    };

    function OF(VV) {
      let {
        path: GV
      } = VV;
      return (0, eV.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, eV.jsx)("path", {
          d: GV
        })
      })
    }
    const tF = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function qF(VV) {
      let {
        label: GV,
        onClick: FV,
        children: kV
      } = VV;
      return (0, eV.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: GV,
        "aria-label": GV,
        onClick: FV,
        children: kV
      })
    }

    function AF(VV) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
        console.warn("Couldn't toggle fullscreen.", VV)
      }))
    }

    function TF(VV) {
      let {
        data: GV,
        className: FV,
        autoPlay: iV = !1,
        options: lV,
        labels: fV = oF,
        onController: KV
      } = VV;
      const yV = (0, kV.useRef)(null),
        IV = (0, kV.useRef)(null),
        dV = (0, kV.useRef)(lV);
      dV.current = lV;
      const XV = (0, kV.useRef)(iV);
      XV.current = iV;
      const MV = (0, kV.useRef)(KV);
      MV.current = KV;
      const [LV, jV] = (0, kV.useState)(null), [RV, gV] = (0, kV.useState)(null), [wV, oV] = (0, kV.useState)(!0), OV = () => {
        oV((VV => !VV))
      };
      (0, kV.useEffect)((() => {
        var VV;
        ! function(VV) {
          if (null !== VV.getElementById(xG)) return;
          const GV = VV.createElement("style");
          GV.id = xG, GV.textContent = NG, VV.head.appendChild(GV)
        }(document);
        const FV = new LF(yV.current, GV, dV.current),
          kV = FV.subscribe(gV);
        return jV(FV), null === (VV = MV.current) || void 0 === VV || VV.call(MV, FV), XV.current && FV.play(), IV.current.focus({
          preventScroll: !0
        }), () => {
          var VV;
          kV(), FV.destroy(), null === (VV = MV.current) || void 0 === VV || VV.call(MV, null)
        }
      }), [GV]);
      const qV = null !== LV && LV.input.inputRecorded,
        AV = null === LV || null === RV ? void 0 : LV.chapters.findLast((VV => LV.timeline.toPosition(VV.startMs) <= RV.positionMs));
      return (0, eV.jsxs)("div", {
        ref: IV,
        className: void 0 === FV ? "brv-player" : `brv-player ${FV}`,
        tabIndex: 0,
        onKeyDown: VV => {
          if (VV.target instanceof HTMLSelectElement) return;
          if (" " === VV.key && VV.target !== VV.currentTarget && VV.target instanceof HTMLButtonElement) return;
          const GV = function(VV) {
            let {
              key: GV,
              shiftKey: FV,
              ctrlKey: kV,
              metaKey: iV,
              altKey: lV
            } = VV;
            if (kV || iV || lV) return null;
            const fV = Number(GV) - 1;
            if (/^[1-9]$/.test(GV) && fV < CV.length) return {
              type: "setSpeed",
              speed: CV[fV]
            };
            switch (GV.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: FV ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: FV ? 1e3 : 5e3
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
                  type: "chapter", direction: FV ? -1 : 1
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
          }(VV);
          null !== GV && null !== LV && null !== RV && (VV.preventDefault(), function(VV, GV, FV, kV) {
            switch (GV.type) {
              case "togglePlay":
                VV.togglePlay();
                break;
              case "seekBy":
                VV.seekBy(GV.deltaMs);
                break;
              case "stepFrame":
                VV.stepFrame(GV.direction);
                break;
              case "setSpeed":
                VV.setSpeed(GV.speed);
                break;
              case "chapter":
                VV.goToChapter(GV.direction);
                break;
              case "toggleSkipInactive":
                VV.setSkipInactive(!FV.skipInactive);
                break;
              case "toggleFullscreen":
                AF(kV.root);
                break;
              case "toggleKeys":
                kV.toggleKeys()
            }
          }(LV, GV, RV, {
            root: VV.currentTarget,
            toggleKeys: OV
          }))
        },
        children: [(0, eV.jsxs)("div", {
          ref: yV,
          className: "brv-viewport",
          onClick: () => {
            null === LV || void 0 === LV || LV.togglePlay()
          },
          children: [null !== RV && null !== RV.notice && (0, eV.jsx)("div", {
            className: "brv-overlay",
            children: fV[RV.notice]
          }), null !== LV && wV && qV && (0, eV.jsx)(wF, {
            controller: LV,
            labels: fV
          })]
        }), null !== LV && null !== RV && (0, eV.jsxs)(eV.Fragment, {
          children: [(0, eV.jsx)(tV, {
            controller: LV,
            frames: LV.frames,
            input: LV.input,
            markers: LV.markers,
            inactiveRanges: LV.inactiveRanges,
            videoGaps: LV.videoGaps,
            labels: fV
          }), LV.chapters.length > 1 && (0, eV.jsx)("div", {
            className: "brv-chapters",
            children: LV.chapters.map((VV => (0, eV.jsxs)("button", {
              type: "button",
              className: VV === AV ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                LV.seekToPosition(LV.timeline.toPosition(VV.startMs))
              },
              children: [VV.label, " \xb7 ", YV(VV.endMs - VV.startMs)]
            }, VV.startMs)))
          }), (0, eV.jsxs)("div", {
            className: "brv-controls",
            children: [(0, eV.jsx)(qF, {
              label: RV.playing ? fV.pause : fV.play,
              onClick: () => {
                LV.togglePlay()
              },
              children: (0, eV.jsx)(OF, {
                path: RV.playing ? tF.pause : tF.play
              })
            }), (0, eV.jsxs)("span", {
              className: "brv-time",
              children: [YV(RV.positionMs), " / ", YV(RV.durationMs)]
            }), (0, eV.jsx)("select", {
              className: "brv-speed",
              value: RV.speed,
              title: `${fV.speed} (1-${CV.length})`,
              "aria-label": fV.speed,
              onChange: VV => {
                LV.setSpeed(Number(VV.target.value))
              },
              children: CV.map((VV => (0, eV.jsxs)("option", {
                value: VV,
                children: [VV, "x"]
              }, VV)))
            }), (0, eV.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": RV.skipInactive,
              title: `${fV.skipInactive} (S)`,
              onClick: () => {
                LV.setSkipInactive(!RV.skipInactive)
              },
              children: [(0, eV.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), fV.skipInactive]
            }), qV && (0, eV.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": wV,
              title: `${fV.keys} (I)`,
              onClick: OV,
              children: [(0, eV.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), fV.keys]
            }), document.fullscreenEnabled && (0, eV.jsx)(qF, {
              label: fV.fullscreen,
              onClick: () => {
                AF(IV.current)
              },
              children: (0, eV.jsx)(OF, {
                path: tF.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var cF = FV(8148);
    const pF = ["bloxd.io", window.location.hostname];

    function aF(VV) {
      let {
        gameAnalyticsId: GV,
        recordingId: FV,
        userContext: iV,
        autoPlay: lV
      } = VV;
      const {
        t: fV
      } = (0, AV.D)(), [KV, yV] = (0, kV.useState)({
        status: "loading"
      }), [IV, dV] = (0, kV.useState)(0), XV = (0, kV.useMemo)((() => function(VV) {
        return {
          play: VV("studio:replayPlay"),
          pause: VV("studio:replayPause"),
          speed: VV("studio:replaySpeed"),
          skipInactive: VV("studio:replaySkipIdle"),
          fullscreen: VV("studio:replayFullscreen"),
          tabHidden: VV("studio:replayTabHidden"),
          videoFailed: VV("studio:replayVideoFailed"),
          nothingToShow: VV("studio:replayNothingToShow"),
          videoGap: VV("studio:replayVideoGap"),
          error: VV("general:error"),
          graphicsCrash: VV("studio:replayMarkerGraphicsCrash"),
          death: VV("studio:replayMarkerDeath"),
          fps: GV => VV("studio:replayFps", {
            fps: GV
          }),
          keys: VV("studio:replayKeys"),
          unboundKey: GV => VV("studio:replayUnboundKey", {
            key: GV
          }),
          unboundKeys: GV => VV("studio:replayUnboundKeys", {
            keys: GV
          })
        }
      }(fV)), [fV]), MV = (0, kV.useMemo)((() => ({
        resourceHosts: pF,
        loadTelemetryChunk: BV.y,
        refreshUrls: async () => (0, BV.s)(await cF.b.getReplay(iV, GV, FV)),
        segmentUrls: {
          load: async VV => (await cF.b.getReplaySegmentUrls(iV, GV, FV, VV, [])).videoSegments,
          maxSequences: DV.b
        },
        telemetryUrls: {
          load: async VV => (await cF.b.getReplaySegmentUrls(iV, GV, FV, [], VV)).telemetrySegments,
          maxSequences: DV.j
        }
      })), [GV, FV]);
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return yV({
          status: "loading"
        }), (0, BV.z)({
          getReplay: () => cF.b.getReplay(iV, GV, FV),
          loadDomEvents: BV.u,
          onPreparing: () => {
            yV({
              status: "preparing"
            })
          },
          wait: VV => new Promise((GV => {
            setTimeout(GV, VV)
          })),
          isCancelled: () => VV
        }).then((GV => {
          if (!VV && null !== GV) {
            const VV = (0, BV.t)(GV.replay, GV.domEvents, (VV => fV("studio:replayVisit", {
              number: VV
            })));
            yV({
              status: "loaded",
              value: VV
            })
          }
        })).catch((GV => {
          console.error("Failed to load studio replay", GV), VV || yV({
            status: "error",
            message: (0, BV.n)(GV, fV("studio:replayLoadFailed"))
          })
        })), () => {
          VV = !0
        }
      }), [GV, FV, IV]), "loading" === KV.status ? (0, eV.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, eV.jsx)(cV.c, {})
      }) : "preparing" === KV.status ? (0, eV.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, eV.jsx)(cV.c, {}), fV("studio:replayPreparing")]
      }) : "error" === KV.status ? (0, eV.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [KV.message, (0, eV.jsx)(pV.W, {
          onClick: () => {
            dV((VV => VV + 1))
          },
          children: fV("general:tryAgain")
        })]
      }) : (0, eV.jsx)(TF, {
        className: "StudioReplayPlayer",
        data: KV.value,
        labels: XV,
        options: MV,
        autoPlay: lV || IV > 0
      })
    }

    function BF(VV) {
      let {
        onPlay: GV
      } = VV;
      const {
        t: FV
      } = (0, AV.D)();
      return (0, eV.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": FV("general:play"),
        onClick: GV,
        children: (0, eV.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, eV.jsx)(aV.e, {
            name: "play"
          })
        })
      })
    }
    var mF = FV(1649);
    const DF = BV.M.replay,
      CF = BV.M.filters,
      UF = BV.M.endedAt,
      JF = {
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
      EF = {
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

    function uF(VV) {
      let {
        item: GV,
        selected: FV,
        onSelect: kV
      } = VV;
      const {
        t: iV
      } = (0, AV.D)(), fV = (0, BV.q)(GV);
      return (0, eV.jsxs)("button", {
        type: "button",
        className: lV()("StudioReplayListItem", {
          StudioReplayListItemSelected: FV
        }),
        onClick: kV,
        children: [(0, eV.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, eV.jsx)("span", {
            children: (0, BV.m)(GV.startedAtMs)
          }), (0, eV.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: YV(GV.inGameDurationMs)
          })]
        }), fV.length > 0 && (0, eV.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: fV.map((VV => (0, eV.jsx)("span", {
            className: lV()("StudioReplayTag", `StudioReplayTag-${VV}`),
            children: iV(EF[VV])
          }, VV)))
        })]
      })
    }

    function rF(VV) {
      let {
        gameAnalyticsId: GV,
        userContext: FV,
        availability: kV
      } = VV;
      const {
        t: iV
      } = (0, AV.D)();
      return "on" === kV ? (0, eV.jsx)(ZF, {
        gameAnalyticsId: GV,
        userContext: FV
      }) : "failed" === kV ? (0, eV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eV.jsx)(aV.e, {
          name: "face-dizzy"
        }), iV("studio:replaysStartFailed"), (0, eV.jsx)(pV.W, {
          onClick: () => {
            qV.e.startNow()
          },
          children: iV("general:tryAgain")
        })]
      }) : (0, eV.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eV.jsx)(cV.c, {})
      })
    }

    function ZF(VV) {
      var GV, FV;
      let {
        gameAnalyticsId: iV,
        userContext: fV
      } = VV;
      const {
        t: KV
      } = (0, AV.D)(), yV = function(VV, GV) {
        const {
          t: FV
        } = (0, AV.D)(), [iV, lV] = (0, kV.useState)({
          status: "loading"
        });
        return (0, kV.useEffect)((() => {
          let kV = !1;
          return lV({
            status: "loading"
          }), cF.b.listReplays(GV, VV).then((VV => {
            kV || lV({
              status: "loaded",
              value: VV
            })
          })).catch((VV => {
            console.error("Failed to list studio replays", VV), kV || lV({
              status: "error",
              message: (0, BV.n)(VV, FV("studio:replaysLoadFailed"))
            })
          })), () => {
            kV = !0
          }
        }), [VV]), iV
      }(iV, fV), [IV, dV] = (0, TV.n)(), XV = (0, BV.H)(IV.get(CF)), MV = (0, BV.D)(IV.get(UF)), LV = IV.get(DF), jV = "loaded" === yV.status ? (0, BV.d)(yV.value.recordings, XV, MV) : [], RV = "loaded" === yV.status ? (0, BV.O)(yV.value.recordings, jV, LV) : [], gV = null !== (GV = null !== LV && void 0 !== LV ? LV : null === (FV = RV[0]) || void 0 === FV ? void 0 : FV.recordingId) && void 0 !== GV ? GV : null, [YV, wV] = (0, kV.useState)(LV), [oV, OV] = (0, kV.useState)(!1), tV = (0, kV.useRef)(null), qV = (0, kV.useRef)(null !== LV), DV = (0, kV.useRef)(null);

      function CV(VV) {
        VV === YV && VV === gV || (DV.current = null, qV.current = !0, OV(!0), wV(VV), dV((GV => {
          (0, TV.h)(GV, DF, VV)
        }), {
          push: !0
        }))
      }

      function UV(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        gV !== YV && (DV.current = gV), dV((FV => {
          (0, TV.h)(FV, DF, gV), (0, TV.h)(FV, CF, (0, BV.k)(VV)), GV && (0, TV.h)(FV, UF, null)
        }))
      }
      if ((0, kV.useEffect)((() => {
          null !== LV && LV !== DV.current && wV(LV)
        }), [LV]), (0, kV.useEffect)((() => {
          qV.current && null !== tV.current && (qV.current = !1, tV.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [YV, yV.status]), "loading" === yV.status) return (0, eV.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, eV.jsx)(cV.c, {})
      });
      if ("error" === yV.status) return (0, eV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eV.jsx)(aV.e, {
          name: "face-dizzy"
        }), yV.message]
      });
      const {
        recordings: JV,
        dailyQuota: EV
      } = yV.value;
      if (0 === JV.length) return (0, eV.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, eV.jsx)(aV.e, {
          name: "video"
        }), KV(0 === EV ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const uV = BV.L.filter((VV => JV.some((GV => (0, BV.B)(GV, VV))))),
        rV = gV !== YV;
      return (0, eV.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, eV.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== MV && (0, eV.jsxs)(pV.W, {
            active: !0,
            onClick: () => {
              UV(XV, !0)
            },
            children: [KV("studio:replaysFilterEndedAt", {
              minutes: (0, mV.w)(MV.minute, MV.orLonger ? MV.minute : 1 / 0)
            }), (0, eV.jsx)(aV.e, {
              name: "xmark"
            })]
          }), uV.map((VV => (0, eV.jsx)(pV.W, {
            active: XV.includes(VV),
            onClick: () => {
              ! function(VV) {
                UV(XV.includes(VV) ? XV.filter((GV => GV !== VV)) : [...XV, VV])
              }(VV)
            },
            children: KV(JF[VV])
          }, VV))), EV > 0 && (0, eV.jsx)("span", {
            className: "StudioReplaysQuota",
            children: KV("studio:replaysQuota", {
              count: EV
            })
          })]
        }), (0, eV.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, eV.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === jV.length && (0, eV.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [KV("studio:replaysNoMatch"), (0, eV.jsx)(pV.W, {
                onClick: () => {
                  UV([], !0)
                },
                children: KV("studio:replaysClearFilters")
              })]
            }), RV.map((VV => (0, eV.jsx)(uF, {
              item: VV,
              selected: VV.recordingId === gV,
              onSelect: () => {
                CV(VV.recordingId)
              }
            }, VV.recordingId)))]
          }), null !== gV && (0, eV.jsxs)(mF.e, {
            level: 2,
            surface: "page",
            ref: tV,
            className: lV()("StudioReplayViewer", {
              StudioReplayViewerWaiting: rV
            }),
            children: [!rV && (0, eV.jsx)(aF, {
              gameAnalyticsId: iV,
              recordingId: gV,
              userContext: fV,
              autoPlay: oV
            }, gV), rV && (0, eV.jsx)(BF, {
              onPlay: () => {
                CV(gV)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);