export const id = 343;
export const ids = [343];
export const modules = {
  44820: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => FE
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU);
    const dU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      HU = 3e3;

    function sU(UU, pU) {
      return 0 !== (UU & 1 << dU.indexOf(pU))
    }

    function hU(UU) {
      return UU.down && UU.inPlay && !UU.bound
    }

    function DU(UU, pU) {
      let aU = 0,
        EU = UU.length;
      for (; aU < EU;) {
        const cU = aU + EU >> 1;
        UU[cU].atMs <= pU ? aU = cU + 1 : EU = cU
      }
      return aU - 1
    }

    function vU(UU, pU) {
      const aU = DU(UU, pU);
      return aU < 0 ? 0 : UU[aU].bits
    }

    function AU(UU, pU, aU, EU) {
      const cU = Math.floor(pU / aU) * aU,
        XU = new Map;
      for (let dU = DU(UU, cU + aU); dU >= 0 && UU[dU].atMs >= cU; dU--) {
        const pU = UU[dU];
        if (!pU.down || !pU.inPlay || pU.atMs === cU + aU) continue;
        const EU = {
            code: pU.code,
            unbound: hU(pU)
          },
          HU = nU(EU),
          sU = XU.get(HU);
        void 0 === sU ? XU.set(HU, {
          key: EU,
          presses: 1
        }) : sU.presses++
      }
      return [...XU].sort(((UU, pU) => MU([UU[0], UU[1].presses], [pU[0], pU[1].presses]))).slice(0, EU).map((UU => {
        let [, {
          key: pU
        }] = UU;
        return pU
      }))
    }

    function nU(UU) {
      let {
        code: pU,
        unbound: aU
      } = UU;
      return `${pU}:${aU}`
    }

    function MU(UU, pU) {
      return pU[1] - UU[1] || (UU[0] < pU[0] ? -1 : 1)
    }

    function KU(UU) {
      const pU = [];
      for (const EU of UU) {
        var aU;
        if (!hU(EU)) continue;
        let UU = pU.at(-1);
        (void 0 === UU || EU.atMs - UU.endMs > HU) && (UU = {
          startMs: EU.atMs,
          endMs: EU.atMs,
          counts: new Map
        }, pU.push(UU)), UU.endMs = EU.atMs, UU.counts.set(EU.code, (null !== (aU = UU.counts.get(EU.code)) && void 0 !== aU ? aU : 0) + 1)
      }
      return pU.map((UU => {
        let {
          startMs: pU,
          endMs: aU,
          counts: EU
        } = UU;
        return {
          startMs: pU,
          endMs: aU,
          keys: [...EU].sort(MU)
        }
      }))
    }
    const VU = {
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

    function bU(UU) {
      var pU;
      const aU = VU[UU];
      if (void 0 !== aU) return aU;
      const EU = null !== (pU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== pU ? pU : /^Numpad(.+)$/.exec(UU);
      return null !== EU ? UU.startsWith("Numpad") ? `Num ${EU[1]}` : EU[1] : UU
    }
    const CU = 250,
      rU = 60;

    function TU(UU, pU, aU) {
      const EU = Math.max(1, Math.min(aU, Math.floor(pU.durationMs / CU))),
        cU = pU.durationMs / EU,
        XU = new Array(EU).fill(0);
      for (const dU of UU) pU.contains(dU.atMs) && XU[Math.min(EU - 1, Math.floor(pU.toPosition(dU.atMs) / cU))]++;
      return {
        bucketMs: cU,
        fps: XU.map((UU => 0 === UU ? null : 1e3 * UU / cU))
      }
    }

    function fU(UU, pU) {
      const aU = Math.max(0, Math.min(UU.fps.length - 1, Math.floor(pU / UU.bucketMs))),
        EU = UU.fps[aU];
      return null === EU ? null : Math.round(EU)
    }

    function WU(UU, pU, aU, EU, cU, XU) {
      UU.clearRect(0, 0, aU, EU);
      const dU = aU / pU.fps.length;
      pU.fps.forEach(((pU, aU) => {
        if (null === pU) return;
        const HU = Math.max(1, Math.min(pU, rU) / rU * EU);
        UU.fillStyle = pU < cU ? XU.lowFps : XU.fps, UU.fillRect(aU * dU, EU - HU, Math.max(1, dU), HU)
      }))
    }

    function qU(UU, pU, aU) {
      const EU = Math.max(1, pU.durationMs) / aU,
        cU = new Array(aU).fill(0),
        XU = new Array(aU).fill(0);
      for (const dU of UU) {
        if (!dU.down || !pU.contains(dU.atMs)) continue;
        const UU = Math.min(aU - 1, Math.floor(pU.toPosition(dU.atMs) / EU));
        cU[UU]++, hU(dU) && XU[UU]++
      }
      return {
        presses: cU,
        unbound: XU
      }
    }

    function lU(UU, pU, aU, EU, cU) {
      UU.clearRect(0, 0, aU, EU);
      const XU = aU / pU.presses.length;
      pU.presses.forEach(((aU, dU) => {
        if (0 === aU) return;
        const HU = pU.unbound[dU] > 0;
        UU.globalAlpha = HU ? 1 : Math.min(1, .35 + .15 * aU), UU.fillStyle = HU ? cU.unbound : cU.presses, UU.fillRect(dU * XU, 0, Math.max(HU ? 2 : 1, XU), EU)
      })), UU.globalAlpha = 1
    }
    var RU = aU(1455);
    const FU = 6;

    function PU(UU) {
      const pU = Math.max(0, Math.floor(UU / 1e3)),
        aU = Math.floor(pU / 3600),
        EU = Math.floor(pU % 3600 / 60),
        cU = String(pU % 60).padStart(2, "0");
      return aU > 0 ? `${aU}:${String(EU).padStart(2,"0")}:${cU}` : `${EU}:${cU}`
    }

    function IU(UU, pU) {
      return getComputedStyle(UU).getPropertyValue(pU).trim()
    }

    function ZU(UU, pU) {
      switch (UU.kind) {
        case "note":
          return UU.label;
        case "hidden":
          return pU.tabHidden;
        default:
          return pU[UU.kind]
      }
    }

    function xU(UU) {
      let {
        draw: pU,
        className: aU
      } = UU;
      const cU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        const UU = cU.current,
          aU = UU.getContext("2d");
        if (null === pU || null === aU) return;
        const {
          clientWidth: EU,
          clientHeight: XU
        } = UU, dU = window.devicePixelRatio;
        UU.width = Math.round(EU * dU), UU.height = Math.round(XU * dU), aU.setTransform(dU, 0, 0, dU, 0, 0), pU(aU, EU, XU, UU)
      }), [pU]), (0, RU.jsx)("canvas", {
        ref: cU,
        className: aU
      })
    }

    function zU(UU, pU, aU) {
      (0, EU.useEffect)((() => {
        let EU = 0,
          cU = NaN;
        const XU = () => {
          var dU;
          EU = requestAnimationFrame(XU);
          const HU = (null !== (dU = pU.current) && void 0 !== dU ? dU : UU.getPositionMs()) / Math.max(1, UU.timeline.durationMs) * 100;
          HU !== cU && (cU = HU, aU.current.style.setProperty("--brv-position", `${HU}%`))
        };
        return XU(), () => {
          cancelAnimationFrame(EU)
        }
      }), [UU])
    }

    function BU(UU) {
      let {
        controller: pU,
        frames: aU,
        input: cU,
        markers: XU,
        inactiveRanges: dU,
        videoGaps: HU,
        labels: sU
      } = UU;
      const {
        timeline: hU
      } = pU, DU = (0, EU.useRef)(null), [vU, AU] = (0, EU.useState)(0), [nU, MU] = (0, EU.useState)(null), VU = (0, EU.useRef)(null), CU = Math.max(1, hU.durationMs);
      zU(pU, VU, DU), (0, EU.useEffect)((() => {
        const UU = DU.current,
          pU = new ResizeObserver((() => {
            AU(UU.clientWidth)
          }));
        return pU.observe(UU), () => {
          pU.disconnect()
        }
      }), []);
      const rU = (0, EU.useMemo)((() => 0 === vU ? null : TU(aU, hU, Math.round(vU))), [aU, hU, vU]),
        BU = pU.lowFps,
        uU = (0, EU.useMemo)((() => null === rU ? null : (UU, pU, aU, EU) => {
          WU(UU, rU, pU, aU, BU, {
            fps: IU(EU, "--brv-fps"),
            lowFps: IU(EU, "--brv-low-fps")
          })
        }), [rU, BU]),
        YU = (0, EU.useMemo)((() => {
          if (0 === vU || !cU.inputRecorded) return null;
          const UU = qU(cU.keys, hU, Math.max(1, Math.round(vU)));
          return (pU, aU, EU, cU) => {
            lU(pU, UU, aU, EU, {
              presses: IU(cU, "--brv-key-press"),
              unbound: IU(cU, "--brv-key-unbound")
            })
          }
        }), [cU, hU, vU]),
        NU = (0, EU.useMemo)((() => KU(cU.keys.filter((UU => hU.contains(UU.atMs))))), [cU.keys, hU]),
        LU = UU => hU.toPosition(UU) / CU * 100,
        GU = UU => LU(UU) / 100 * vU,
        SU = UU => {
          const pU = DU.current.getBoundingClientRect();
          return {
            px: UU - pU.left,
            positionMs: Math.max(0, Math.min(pU.width, UU - pU.left)) / pU.width * CU
          }
        },
        iU = null === nU || 0 === vU ? null : {
          px: nU,
          positionMs: Math.max(0, Math.min(vU, nU)) / vU * CU
        },
        jU = null === iU || null === rU ? null : fU(rU, iU.positionMs),
        eU = null !== iU && HU.some((UU => iU.px >= GU(UU.startMs) && iU.px < GU(UU.endMs))),
        QU = null === iU ? void 0 : XU.find((UU => {
          var pU;
          return iU.px >= GU(UU.atMs) - FU && iU.px <= GU(null !== (pU = UU.endMs) && void 0 !== pU ? pU : UU.atMs) + FU
        })),
        tU = null === iU ? void 0 : NU.find((UU => iU.px >= GU(UU.startMs) - FU && iU.px <= GU(UU.endMs) + FU));
      return (0, RU.jsxs)("div", {
        ref: DU,
        className: cU.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: UU => {
          UU.currentTarget.setPointerCapture(UU.pointerId);
          const pU = SU(UU.clientX);
          MU(pU.px), VU.current = pU.positionMs
        },
        onPointerMove: UU => {
          const pU = SU(UU.clientX);
          MU(pU.px), null !== VU.current && (VU.current = pU.positionMs)
        },
        onPointerUp: UU => {
          null !== VU.current && (pU.seekToPosition(SU(UU.clientX).positionMs), VU.current = null)
        },
        onPointerCancel: () => {
          VU.current = null, MU(null)
        },
        onPointerLeave: () => {
          MU(null)
        },
        children: [(0, RU.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, RU.jsx)(xU, {
            draw: uU,
            className: "brv-seekbar-canvas"
          }), dU.map((UU => {
            const pU = LU(UU.startMs);
            return (0, RU.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${pU}%`,
                width: LU(UU.endMs) - pU + "%"
              }
            }, UU.startMs)
          })), HU.map((UU => {
            const pU = LU(UU.startMs);
            return (0, RU.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${pU}%`,
                width: LU(UU.endMs) - pU + "%"
              }
            }, UU.startMs)
          })), (0, RU.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== iU && (0, RU.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: iU.px
            }
          })]
        }), cU.inputRecorded && (0, RU.jsx)(xU, {
          draw: YU,
          className: "brv-seekbar-input"
        }), (0, RU.jsx)("div", {
          className: "brv-seekbar-markers",
          children: XU.map(((UU, pU) => {
            var aU;
            const EU = LU(UU.atMs),
              cU = void 0 !== UU.endMs;
            return (0, RU.jsx)("div", {
              className: `brv-marker brv-marker-${UU.kind}${cU?" brv-marker-range":""}`,
              style: {
                left: `${EU}%`,
                width: cU ? LU(null !== (aU = UU.endMs) && void 0 !== aU ? aU : UU.atMs) - EU + "%" : void 0
              }
            }, pU)
          }))
        }), (0, RU.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== iU && (0, RU.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: iU.px
          },
          children: [PU(iU.positionMs), null !== jU && ` \xb7 ${sU.fps(jU)}`, void 0 !== QU && ` \xb7 ${ZU(QU,sU)}`, eU && ` \xb7 ${sU.videoGap}`, void 0 !== tU && ` \xb7 ${sU.unboundKeys((JU=tU.keys,JU.map((UU=>{let[pU,aU]=UU;return aU>1?`${bU(pU)} \xd7${aU}`:bU(pU)})).join(", ")))}`]
        })]
      });
      var JU
    }
    var uU = aU(8070),
      YU = aU(1609),
      NU = aU(7848),
      LU = aU(2027),
      GU = aU(2018),
      SU = aU(1932),
      iU = aU(10469),
      jU = aU(8947),
      eU = aU(8939);
    const QU = [.5, 1, 2, 4, 8, 16];

    function tU(UU) {
      let {
        key: pU,
        shiftKey: aU,
        ctrlKey: EU,
        metaKey: cU,
        altKey: XU
      } = UU;
      if (EU || cU || XU) return null;
      const dU = Number(pU) - 1;
      if (/^[1-9]$/.test(pU) && dU < QU.length) return {
        type: "setSpeed",
        speed: QU[dU]
      };
      switch (pU.toLowerCase()) {
        case " ":
        case "k":
          return {
            type: "togglePlay"
          };
        case "arrowleft":
          return {
            type: "seekBy", deltaMs: aU ? -1e3 : -5e3
          };
        case "arrowright":
          return {
            type: "seekBy", deltaMs: aU ? 1e3 : 5e3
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
            type: "chapter", direction: aU ? -1 : 1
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
    }
    var JU = aU(44824);

    function yU(UU) {
      const pU = UU.filter((UU => UU.endMs > UU.startMs)).sort(((UU, pU) => UU.startMs - pU.startMs)),
        aU = [];
      for (const EU of pU) {
        const UU = aU.at(-1);
        void 0 !== UU && EU.startMs <= UU.endMs ? UU.endMs = Math.max(UU.endMs, EU.endMs) : aU.push({
          ...EU
        })
      }
      return aU
    }

    function kU(UU, pU) {
      const aU = [];
      for (const EU of UU) {
        let UU = EU.startMs;
        for (const cU of pU) cU.endMs <= UU || cU.startMs >= EU.endMs || (cU.startMs > UU && aU.push({
          startMs: UU,
          endMs: cU.startMs
        }), UU = Math.max(UU, cU.endMs));
        UU < EU.endMs && aU.push({
          startMs: UU,
          endMs: EU.endMs
        })
      }
      return aU
    }
    class oU {
      constructor(UU) {
        this.LA = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.LA = yU(UU), this.positionStarts = [];
        let pU = 0;
        for (const aU of this.LA) this.positionStarts.push(pU), pU += aU.endMs - aU.startMs;
        this.durationMs = pU
      }
      get startMs() {
        var UU, pU;
        return null !== (UU = null === (pU = this.LA[0]) || void 0 === pU ? void 0 : pU.startMs) && void 0 !== UU ? UU : 0
      }
      get endMs() {
        var UU, pU;
        return null !== (UU = null === (pU = this.LA.at(-1)) || void 0 === pU ? void 0 : pU.endMs) && void 0 !== UU ? UU : 0
      }
      toPosition(UU) {
        for (let pU = 0; pU < this.LA.length; pU++) {
          const aU = this.LA[pU];
          if (UU < aU.endMs) return this.positionStarts[pU] + Math.max(0, UU - aU.startMs)
        }
        return this.durationMs
      }
      toTime(UU) {
        const pU = Math.max(0, Math.min(this.durationMs, UU));
        for (let aU = this.LA.length - 1; aU >= 0; aU--)
          if (pU >= this.positionStarts[aU]) return this.LA[aU].startMs + (pU - this.positionStarts[aU]);
        return this.startMs
      }
      contains(UU) {
        return this.LA.some((pU => UU >= pU.startMs && UU < pU.endMs))
      }
      nextPlayableTime(UU) {
        for (const pU of this.LA) {
          if (UU < pU.startMs) return pU.startMs;
          if (UU < pU.endMs) return UU
        }
        return null
      }
    }

    function gU(UU) {
      return [...UU].sort(((UU, pU) => UU.startMs - pU.startMs))
    }

    function mU(UU, pU) {
      let aU = 1 / 0,
        EU = -1 / 0;
      const cU = UU => {
        aU = Math.min(aU, UU), EU = Math.max(EU, UU)
      };
      for (const XU of [...UU.videoSegments, ...UU.telemetryChunks]) cU(XU.startMs), cU(XU.endMs);
      for (const XU of UU.domEvents) cU(pU.toEpoch(XU.timestamp));
      return aU < EU ? {
        startMs: aU,
        endMs: EU
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class wU {
      constructor(UU, pU) {
        this.wallNowMs = pU, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = UU, this.anchorWallMs = pU()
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
      timeAtWall(UU) {
        return this.playingState ? this.anchorTimeMs + (UU - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(UU) {
        this.anchorTimeMs = UU, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(UU) {
        this.reanchor(), this.speedState = UU
      }
      reanchor() {
        const UU = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(UU), this.anchorWallMs = UU
      }
    }
    const OU = "bloxd-clock";
    class Up {
      constructor(UU) {
        this.samples = void 0, this.samples = [];
        for (const aU of UU) {
          var pU;
          const UU = aU.data;
          aU.type === JU.b.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === OU && "number" === typeof(null === (pU = UU.payload) || void 0 === pU ? void 0 : pU.epochMs) && this.samples.push({
            domMs: aU.timestamp,
            offsetMs: UU.payload.epochMs - aU.timestamp
          })
        }
        this.samples.sort(((UU, pU) => UU.domMs - pU.domMs))
      }
      toEpoch(UU) {
        return UU + this.offsetAtDom(UU)
      }
      toDom(UU) {
        return UU - this.offsetAtDom(UU)
      }
      offsetAtDom(UU) {
        var pU, aU;
        let EU = 0,
          cU = this.samples.length - 1;
        for (; EU < cU;) {
          const pU = Math.ceil((EU + cU) / 2);
          this.samples[pU].domMs <= UU ? EU = pU : cU = pU - 1
        }
        return null !== (pU = null === (aU = this.samples[EU]) || void 0 === aU ? void 0 : aU.offsetMs) && void 0 !== pU ? pU : 0
      }
    }
    const pp = new Set([JU.f.MouseMove, JU.f.MouseInteraction, JU.f.Scroll, JU.f.Input, JU.f.TouchMove, JU.f.Drag]),
      ap = "bloxd-active",
      Ep = "player_death",
      cp = "error",
      Xp = {
        $exception: "error",
        [cp]: "error",
        death: "death",
        [Ep]: "death"
      };

    function dp(UU, pU) {
      const aU = [];
      let EU = null;
      for (const {
          atMs: cU,
          event: XU
        }
        of UU.events) "hidden" === XU && null === EU ? EU = cU : "visible" === XU && null !== EU && (aU.push({
        startMs: EU,
        endMs: cU
      }), EU = null);
      return null !== EU && aU.push({
        startMs: EU,
        endMs: pU
      }), yU(aU)
    }

    function Hp(UU) {
      const pU = [];
      for (const aU of UU) {
        const UU = pU.at(-1);
        void 0 !== UU && aU.atMs - UU.endMs <= 5e3 ? UU.endMs = aU.atMs : pU.push({
          startMs: aU.atMs,
          endMs: aU.atMs
        })
      }
      return pU
    }

    function sp(UU, pU, aU) {
      return kU(Hp(UU), yU([...pU, ...aU])).filter((UU => UU.endMs - UU.startMs >= 1e3))
    }

    function hp(UU) {
      var pU, aU, EU;
      return UU.type === JU.b.IncrementalSnapshot ? pp.has(null !== (aU = null === (EU = UU.data) || void 0 === EU ? void 0 : EU.source) && void 0 !== aU ? aU : -1) : UU.type === JU.b.Custom && (null === (pU = UU.data) || void 0 === pU ? void 0 : pU.tag) === ap
    }
    const Dp = {
        [JU.j.MouseDown]: "mouse",
        [JU.j.TouchStart]: "touch"
      },
      vp = {
        [JU.j.MouseUp]: "mouse",
        [JU.j.TouchEnd]: "touch",
        [JU.j.TouchCancel]: "touch"
      };

    function Ap(UU) {
      var pU, aU;
      const EU = UU.data;
      if (UU.type !== JU.b.IncrementalSnapshot || (null === EU || void 0 === EU ? void 0 : EU.source) !== JU.f.MouseInteraction) return null;
      const cU = Dp[null !== (pU = EU.type) && void 0 !== pU ? pU : -1],
        XU = null !== cU && void 0 !== cU ? cU : vp[null !== (aU = EU.type) && void 0 !== aU ? aU : -1];
      return void 0 === XU ? null : {
        kind: 1 === EU.pointerType ? "touch" : XU,
        change: void 0 === cU ? -1 : 1
      }
    }

    function np(UU) {
      var pU;
      return UU.type === JU.b.IncrementalSnapshot && (null === (pU = UU.data) || void 0 === pU ? void 0 : pU.source) === JU.f.Scroll
    }

    function Mp(UU, pU, aU) {
      const EU = [],
        cU = {},
        XU = (UU, pU) => {
          const aU = cU[UU];
          void 0 !== aU && (EU.push({
            startMs: aU.sinceMs,
            endMs: Math.min(pU, aU.sinceMs + 6e4)
          }), delete cU[UU])
        };
      let dU = 0;
      const HU = UU => {
        for (; dU < aU.length && aU[dU].startMs <= UU; dU++) XU("mouse", aU[dU].startMs), XU("touch", aU[dU].startMs)
      };
      for (const sU of UU) {
        const UU = pU.toEpoch(sU.timestamp);
        HU(UU);
        for (const pU of ["mouse", "touch"]) void 0 !== cU[pU] && UU - cU[pU].sinceMs > 6e4 && XU(pU, UU);
        if (np(sU)) XU("touch", UU);
        else {
          const pU = Ap(sU),
            aU = null === pU ? void 0 : cU[pU.kind];
          1 === (null === pU || void 0 === pU ? void 0 : pU.change) && void 0 === aU ? cU[pU.kind] = {
            count: 1,
            sinceMs: UU
          } : null !== pU && void 0 !== aU && (aU.count += pU.change, 0 === aU.count && XU(pU.kind, UU))
        }
        hp(sU) && EU.push({
          startMs: UU,
          endMs: UU
        })
      }
      return HU(1 / 0), XU("mouse", 1 / 0), XU("touch", 1 / 0), EU.sort(((UU, pU) => UU.startMs - pU.startMs))
    }

    function Kp(UU, pU, aU, EU) {
      const cU = [...pU];
      if (UU.length > 0) {
        let pU = aU.startMs;
        for (const XU of [...UU, {
            startMs: aU.endMs,
            endMs: aU.endMs
          }]) {
          const UU = XU.startMs - 1e3;
          UU - pU >= EU && cU.push({
            startMs: pU,
            endMs: UU
          }), pU = Math.max(pU, XU.endMs)
        }
      }
      return yU(cU).filter((UU => UU.endMs - UU.startMs >= EU))
    }

    function Vp(UU, pU) {
      const aU = [];
      for (const dU of UU)
        if (dU.type === JU.b.Custom) {
          var EU;
          const UU = null === (EU = dU.data) || void 0 === EU ? void 0 : EU.tag,
            cU = void 0 === UU ? void 0 : Xp[UU];
          void 0 !== cU && aU.push({
            kind: cU,
            atMs: pU.toEpoch(dU.timestamp)
          })
        } else if (dU.type === JU.b.Plugin) {
        var cU, XU;
        const UU = dU.data;
        "rrweb/console@1" !== (null === UU || void 0 === UU ? void 0 : UU.plugin) || "error" !== (null === (cU = UU.payload) || void 0 === cU ? void 0 : cU.level) && "assert" !== (null === (XU = UU.payload) || void 0 === XU ? void 0 : XU.level) || aU.push({
          kind: "error",
          atMs: pU.toEpoch(dU.timestamp)
        })
      }
      return aU
    }

    function bp(UU) {
      const {
        timeline: pU
      } = UU;
      return [...Vp(UU.domEvents, UU.domClock), ...UU.telemetry.events.filter((UU => {
        let {
          event: pU
        } = UU;
        return "contextLost" === pU
      })).map((UU => {
        let {
          atMs: pU
        } = UU;
        return {
          kind: "graphicsCrash",
          atMs: pU
        }
      })), ...UU.hidden.map((UU => ({
        kind: "hidden",
        atMs: UU.startMs,
        endMs: UU.endMs
      }))), ...UU.extraMarkers].filter((UU => UU.atMs >= pU.startMs && UU.atMs <= pU.endMs && (pU.contains(UU.atMs) || pU.contains(UU.atMs - 1)))).sort(((UU, pU) => UU.atMs - pU.atMs))
    }
    const Cp = 3e6;
    class rp {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cp;
        this.fetchUrls = UU, this.onUrls = pU, this.wallNowMs = aU, this.refreshableAfterMs = EU, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = aU()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const UU = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        UU > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), UU) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(UU) {
        this.inFlight = !0;
        const pU = this.wallNowMs();
        this.lastRefreshWallMs = pU;
        let aU = !1;
        UU().then((UU => {
          this.destroyed || (this.urlsFetchedAtWallMs = pU, this.onUrls(UU))
        })).catch((UU => {
          console.error("Failed to refresh the replay's URLs.", UU), aU = !0
        })).finally((() => {
          this.inFlight = !1, aU && this.request()
        }))
      }
    }
    class Tp {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cp;
        this.source = UU, this.description = pU, this.wallNowMs = aU, this.refreshableAfterMs = EU, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(UU) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const pU = this.wallNowMs();
        for (const aU of UU) this.entries.set(aU.sequence, {
          urls: aU,
          fetchedAtWallMs: pU
        })
      }
      get(UU) {
        const pU = this.getFresh(UU);
        return null !== pU ? pU : null === this.source || this.unavailable.has(UU) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(UU) {
        return null === this.getFresh(UU) && !this.unavailable.has(UU)
      }
      request(UU) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const pU = UU.filter((UU => this.needs(UU)));
        pU.length > 0 && this.fetch(this.source, pU.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(UU) {
        const pU = this.entries.get(UU);
        return void 0 === pU ? null : null === this.source || this.wallNowMs() - pU.fetchedAtWallMs < this.refreshableAfterMs ? pU.urls : null
      }
      fetch(UU, pU) {
        this.inFlight = !0;
        const aU = this.wallNowMs();
        UU.load(pU).then((UU => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const EU = new Set;
          for (const pU of UU) this.entries.set(pU.sequence, {
            urls: pU,
            fetchedAtWallMs: aU
          }), EU.add(pU.sequence);
          for (const aU of pU) EU.has(aU) || (console.warn(`Replay sequence ${aU} has no ${this.description}.`), this.unavailable.add(aU))
        })).catch((UU => {
          console.error(`Failed to fetch the replay's ${this.description}.`, UU), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class fp {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          dU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Cp;
        this.load = pU, this.onLoaded = aU, this.onFailed = EU, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = qp([]), this.hidden = [], this.destroyed = !1, this.chunks = [...UU].sort(((UU, pU) => UU.startMs - pU.startMs)).map((UU => ({
          chunk: UU,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Tp(cU, "telemetry URLs", XU, dU), this.urls.reset(Fp(UU))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((UU => "loaded" === UU.status)).length
      }
      update(UU, pU, aU) {
        if (null === this.load || this.destroyed) return;
        const EU = pU.toPosition(UU),
          cU = pU.toTime(EU - 1e4),
          XU = pU.toTime(EU + 6e4 * Math.max(1, aU)),
          dU = pU.toTime(EU + 12e4 * Math.max(1, aU)),
          HU = this.chunks.filter((UU => "idle" === UU.status && UU.chunk.endMs >= cU && UU.chunk.startMs <= dU)).sort(((pU, aU) => Pp(UU, pU.chunk) - Pp(UU, aU.chunk)));
        this.urls.request(HU.flatMap((UU => {
          var pU;
          let {
            chunk: aU
          } = UU;
          return null !== (pU = aU.sequence) && void 0 !== pU ? pU : []
        })));
        for (const sU of HU) {
          if (this.loading >= 3) return;
          const UU = sU.chunk.startMs <= XU ? this.getUrl(sU.chunk) : null;
          null !== UU && this.startLoad(sU, UU, this.load)
        }
      }
      replaceUrls(UU) {
        this.urls.reset(Fp(UU));
        for (const pU of this.chunks) {
          const aU = UU.find((UU => UU.startMs === pU.chunk.startMs && UU.endMs === pU.chunk.endMs));
          void 0 !== aU && (pU.chunk = aU, "failed" === pU.status && (pU.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(UU) {
        var pU;
        if (void 0 === UU.sequence) return null !== (pU = UU.url) && void 0 !== pU ? pU : null;
        const aU = this.urls.get(UU.sequence);
        return "string" === typeof aU ? null : aU.url
      }
      startLoad(UU, pU, aU) {
        UU.status = "loading", UU.attempts++, this.loading++, aU(pU).then((pU => {
          this.destroyed || (UU.status = "loaded", UU.telemetry = pU, this.merge(), this.onLoaded())
        })).catch((pU => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${UU.chunk.startMs}-${UU.chunk.endMs}.`, pU), UU.status = UU.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const UU = Wp(this.chunks);
        this.merged = qp(UU.map((UU => UU.telemetry))), this.hidden = UU.flatMap((UU => dp(UU.telemetry, UU.endMs)))
      }
    }

    function Wp(UU) {
      const pU = [];
      let aU = !1;
      for (const EU of UU) {
        const UU = pU.at(-1);
        if (null === EU.telemetry) {
          aU = !1;
          continue
        }
        const cU = lp(EU.telemetry, EU.chunk);
        void 0 !== UU && aU && EU.chunk.startMs <= UU.endMs + 1e3 ? (UU.telemetry.push(cU), UU.endMs = EU.chunk.endMs) : (pU.push({
          telemetry: [cU],
          endMs: EU.chunk.endMs
        }), aU = !0)
      }
      return pU.map((UU => ({
        telemetry: Rp(qp(UU.telemetry), UU.endMs),
        endMs: UU.endMs
      })))
    }

    function qp(UU) {
      return {
        inputRecorded: UU.some((UU => UU.keys.length > 0)),
        frames: UU.flatMap((UU => UU.frames)),
        states: UU.flatMap((UU => UU.states)),
        events: UU.flatMap((UU => UU.events)),
        actions: UU.flatMap((UU => UU.actions)),
        keys: UU.flatMap((UU => UU.keys))
      }
    }

    function lp(UU, pU) {
      const {
        actions: aU
      } = UU;
      return !UU.inputRecorded || aU.length > 0 && aU[0].atMs <= pU.startMs + 1 ? UU : {
        ...UU,
        actions: [{
          atMs: pU.startMs,
          bits: 0
        }, ...aU]
      }
    }

    function Rp(UU, pU) {
      const aU = UU.actions.at(-1);
      return void 0 === aU || 0 === aU.bits ? UU : {
        ...UU,
        actions: [...UU.actions, {
          atMs: pU,
          bits: 0
        }]
      }
    }

    function Fp(UU) {
      return UU.flatMap((UU => {
        let {
          sequence: pU,
          url: aU
        } = UU;
        return void 0 === pU || void 0 === aU ? [] : [{
          sequence: pU,
          url: aU
        }]
      }))
    }

    function Pp(UU, pU) {
      return UU < pU.startMs ? pU.startMs - UU : UU > pU.endMs ? 2 * (UU - pU.endMs) : 0
    }
    class Ip {
      constructor(UU, pU, aU, EU) {
        this.data = UU, this.domClock = pU, this.timeline = aU, this.options = EU, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new fp(UU.telemetryChunks, EU.loadTelemetryChunk, (() => {
          this.rebuild()
        }), EU.onTelemetryFailed, EU.telemetryUrls), this.rebuild()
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
      update(UU, pU) {
        this.telemetry.update(UU, this.timeline, pU)
      }
      replaceTelemetryUrls(UU) {
        this.telemetry.replaceUrls(UU)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(UU) {
        return this.telemetry.hiddenRanges.some(Zp(UU))
      }
      isVideoGapAt(UU) {
        return this.videoGapRanges.some(Zp(UU))
      }
      rebuild() {
        const UU = this.telemetry.telemetry,
          pU = this.telemetry.hiddenRanges;
        var aU, EU;
        this.videoGapRanges = sp(UU.frames, this.data.videoSegments, pU), null !== this.activity && (aU = this.activity.hidden, EU = pU, aU.length === EU.length && aU.every(((UU, pU) => UU.startMs === EU[pU].startMs && UU.endMs === EU[pU].endMs))) || (this.activity = {
          hidden: pU,
          LA: Mp(this.data.domEvents, this.domClock, pU)
        }), this.inactiveRangeList = Kp(this.activity.LA, pU, this.timeline, this.options.inactivityThresholdMs), this.markerList = bp({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: UU,
          extraMarkers: this.data.markers,
          hidden: pU,
          timeline: this.timeline
        })
      }
    }

    function Zp(UU) {
      return pU => UU >= pU.startMs && UU < pU.endMs
    }

    function xp(UU, pU, aU, EU) {
      for (const cU of UU) {
        const UU = cU.effect,
          XU = aU.get(pU.getId(UU.target)),
          dU = void 0 === XU ? 1 / 0 : EU - XU,
          HU = Math.min(Math.max(dU, Number(cU.currentTime)), Number(UU.getComputedTiming().endTime));
        Number.isFinite(HU) && (cU.currentTime = HU)
      }
    }
    class zp {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (UU, pU, aU) => {
            let {
              replayer: EU
            } = aU;
            this.record(UU), pU && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(EU)
            })))
          }
        }
      }
      settle(UU) {
        const pU = UU.iframe.contentDocument;
        if (null === pU || void 0 === pU || !pU.documentElement.classList.contains("rrweb-paused")) return;
        const aU = UU.getMetaData().startTime + UU.getCurrentTime();
        xp(pU.getAnimations(), UU.getMirror(), this.addedAt, aU)
      }
      record(UU) {
        if (UU.type === JU.b.FullSnapshot) this.addedAt.clear();
        else if (UU.type === JU.b.IncrementalSnapshot && UU.data.source === JU.f.Mutation) {
          for (const {
              id: pU
            }
            of UU.data.removes) this.addedAt.delete(pU);
          for (const {
              node: pU
            }
            of UU.data.adds) this.addedAt.set(pU.id, UU.timestamp)
        }
      }
    }
    const Bp = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Yp = new Set(["srcset", "imagesrcset"]),
      Np = new Set(["to", "from", "by", "values"]),
      Lp = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Gp = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Sp = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      ip = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      jp = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      ep = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Qp = /^data:image\/(?!svg)/i,
      tp = "about:invalid";

    function Jp(UU, pU) {
      let {
        hosts: aU
      } = pU, EU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const cU = UU.trim();
      if (/[\\\u0000-\u001f]/.test(cU)) return !1;
      if (!ep.test(cU)) return !0;
      let XU;
      try {
        XU = new URL(cU.startsWith("//") ? `https:${cU}` : cU)
      } catch {
        return !1
      }
      return "data:" === XU.protocol ? EU ? "text/css" !== cU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Qp.test(cU) : "blob:" === XU.protocol || ("http:" === XU.protocol || "https:" === XU.protocol) && aU.some((UU => XU.hostname === UU || XU.hostname.endsWith(`.${UU}`)))
    }

    function yp(UU, pU) {
      return UU.split(",").every((UU => {
        const aU = UU.trim().split(/\s+/)[0];
        return void 0 === aU || "" === aU || Jp(aU, pU)
      }))
    }

    function kp(UU, pU) {
      return UU.replace(Gp, (function(UU) {
        for (var aU = arguments.length, EU = new Array(aU > 1 ? aU - 1 : 0), cU = 1; cU < aU; cU++) EU[cU - 1] = arguments[cU];
        if (Jp(EU.slice(0, 7).find((UU => "string" === typeof UU)), pU, !0)) return UU;
        const XU = UU.slice(0, 4).toLowerCase();
        return "url(" === XU ? `url("${tp}")` : "@imp" === XU ? `@import "${tp}"` : `"${tp}"`
      }))
    }

    function op(UU) {
      return UU.replace(ip, ((UU, pU, aU) => void 0 !== pU ? String.fromCodePoint(Math.min(parseInt(pU, 16), 1114111)) : null !== aU && void 0 !== aU ? aU : ""))
    }

    function gp(UU) {
      return jp.test(UU.replace(Gp, '""'))
    }

    function mp(UU) {
      let pU = "between";
      for (let aU = 0; aU < UU.length; aU++) {
        const EU = UU[aU];
        if ("/" === EU && "*" === UU[aU + 1]) {
          if (aU = UU.indexOf("*/", aU + 2), -1 === aU) return "open";
          aU++, pU = "between"
        } else if ('"' === EU || "'" === EU) {
          for (aU++; aU < UU.length && UU[aU] !== EU && !/[\n\r\f]/.test(UU[aU]); aU++) "\\" === UU[aU] && aU++;
          if (aU >= UU.length) return "open";
          pU = "token"
        } else "\\" === EU ? (aU++, pU = "token") : ";" === EU || "{" === EU || "}" === EU ? pU = "between" : /\s/.test(EU) || (pU = "token")
      }
      return pU
    }

    function wp(UU, pU) {
      const aU = kp(UU, pU);
      if (gp(aU) || "open" === mp(aU)) return "";
      if (!aU.includes("\\")) return aU;
      const EU = op(aU);
      return kp(EU, pU) !== EU || gp(EU) ? "" : aU
    }

    function Op(UU, pU) {
      const aU = Sp.test(UU) ? wp(UU, pU) : UU;
      return aU.split("/* rr_split */").every((UU => "between" === mp(UU))) ? aU : ""
    }

    function Ua(UU, pU, aU) {
      if ("string" === typeof pU) {
        const EU = UU.toLowerCase();
        if (Lp.has(EU)) return null;
        if (Yp.has(EU)) return yp(pU, aU) ? pU : null;
        if (Np.has(EU)) {
          return pU.split(";").every((UU => Jp(UU, aU))) ? Ua("", pU, aU) : null
        }
        return Bp.has(EU) ? Jp(pU, aU) ? pU : null : "_csstext" === EU ? Op(pU, aU) : Sp.test(pU) ? wp(pU, aU) : pU
      }
      if (Array.isArray(pU)) return pU.map((UU => Ua("", UU, aU)));
      if (null !== pU && "object" === typeof pU) {
        const EU = "style" === UU.toLowerCase(),
          cU = {};
        for (const [UU, dU] of Object.entries(pU)) cU[UU] = Ua(EU ? "" : UU, dU, aU);
        const {
          id: XU
        } = cU;
        if ("number" === typeof XU && aU.styleTextIds.has(XU))
          for (const UU of ["textContent", "value"]) {
            const pU = cU[UU];
            "string" === typeof pU && (cU[UU] = Op(pU, aU))
          }
        return cU
      }
      return pU
    }

    function pa(UU, pU) {
      const aU = (UU, EU) => {
        if (null === UU || "object" !== typeof UU) return;
        const cU = UU;
        if (pU(cU, EU), Array.isArray(cU.childNodes))
          for (const pU of cU.childNodes) aU(pU, cU.id)
      };
      for (const EU of UU) {
        const UU = EU.data;
        if (EU.type === JU.b.FullSnapshot) aU(null === UU || void 0 === UU ? void 0 : UU.node, null);
        else if (EU.type === JU.b.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
          for (const pU of UU.adds) aU(null === pU || void 0 === pU ? void 0 : pU.node, null === pU || void 0 === pU ? void 0 : pU.parentId)
      }
    }

    function aa(UU) {
      const pU = new Set,
        aU = [];
      pa(UU, ((UU, EU) => {
        let {
          id: cU,
          tagName: XU
        } = UU;
        "number" === typeof cU && ("string" === typeof XU && "style" === XU.toLowerCase() && pU.add(cU), aU.push({
          id: cU,
          parentId: EU
        }))
      }));
      const EU = new Set;
      for (const {
          id: cU,
          parentId: XU
        }
        of aU) "number" === typeof XU && pU.has(XU) && EU.add(cU);
      return EU
    }

    function Ea(UU, pU) {
      const aU = {
        hosts: pU,
        styleTextIds: aa(UU)
      };
      return UU.map((UU => UU.type === JU.b.Meta ? UU : {
        ...UU,
        data: Ua("data", UU.data, aU)
      }))
    }
    const ca = {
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
      Xa = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      da = "(min-width: 0px)",
      Ha = "(not (min-width: 0px))",
      sa = /@media\b[^{;]*/gi,
      ha = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Da = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      va = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Aa(UU, pU) {
      return UU.replace(sa, (UU => UU.replace(ha, ((UU, aU, EU) => {
        const cU = aU.toLowerCase(),
          XU = ca[pU][cU];
        if (void 0 === EU) return "none" === XU ? Ha : da;
        const dU = EU.toLowerCase();
        return Xa[cU].includes(dU) ? dU === XU ? da : Ha : UU
      }))))
    }

    function na(UU) {
      return UU.replace(Da, "$1-webkit-mask-clip: $3; $2")
    }

    function Ma(UU) {
      const pU = UU.attributes,
        aU = null === pU || void 0 === pU ? void 0 : pU.rel,
        EU = null === pU || void 0 === pU ? void 0 : pU.href;
      return "link" === UU.tagName && "string" === typeof aU && aU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof EU ? EU : null
    }

    function Ka(UU) {
      const pU = new Map;
      pa(UU, (UU => {
        const aU = Ma(UU);
        null !== aU && pU.set(UU.id, aU)
      }));
      const aU = new Map;
      for (const cU of UU) {
        const UU = cU.data;
        if (cU.type === JU.b.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === JU.f.Mutation)
          for (const cU of null !== (EU = UU.attributes) && void 0 !== EU ? EU : []) {
            var EU;
            const UU = cU.attributes._cssText,
              XU = pU.get(cU.id);
            "string" !== typeof UU || void 0 === XU || aU.has(XU) || aU.set(XU, UU)
          }
      }
      return aU
    }

    function Va(UU, pU) {
      const aU = UU.attributes,
        EU = Ma(UU),
        cU = null !== EU && void 0 === (null === aU || void 0 === aU ? void 0 : aU._cssText) ? pU.sheets.get(EU) : void 0;
      return void 0 === cU ? UU : {
        ...UU,
        attributes: {
          ...aU,
          _cssText: cU
        }
      }
    }

    function ba(UU, pU, aU) {
      var EU;
      if ("string" === typeof UU) {
        if (!pU) return UU;
        const EU = na(UU);
        return null === aU.pointer ? EU : Aa(EU, aU.pointer)
      }
      if (Array.isArray(UU)) {
        let pU = !1;
        const EU = UU.map((UU => {
          const EU = ba(UU, !1, aU);
          return pU ||= EU !== UU, EU
        }));
        return pU ? EU : UU
      }
      if (null === UU || "object" !== typeof UU) return UU;
      const cU = Va(UU, aU),
        {
          id: XU
        } = cU,
        dU = "number" === typeof XU && aU.styleTextIds.has(XU);
      let HU = null;
      for (const [sU, hU] of Object.entries(cU)) {
        const UU = ba(hU, va.has(sU) || dU && ("textContent" === sU || "value" === sU), aU);
        UU !== hU && (HU ??= {
          ...cU
        }, HU[sU] = UU)
      }
      return null !== (EU = HU) && void 0 !== EU ? EU : cU
    }

    function Ca(UU, pU) {
      const aU = {
        sheets: Ka(UU),
        styleTextIds: aa(UU),
        pointer: pU
      };
      return UU.map((UU => {
        if (UU.type !== JU.b.FullSnapshot && UU.type !== JU.b.IncrementalSnapshot) return UU;
        const pU = ba(UU.data, !1, aU);
        return pU === UU.data ? UU : {
          ...UU,
          data: pU
        }
      }))
    }
    const ra = "brv-styles",
      Ta = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      fa = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Ta.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;

    function Wa(UU) {
      if (null !== UU.getElementById(ra)) return;
      const pU = UU.createElement("style");
      pU.id = ra, pU.textContent = fa, UU.head.appendChild(pU)
    }
    class qa {
      static create(UU, pU, aU, EU, cU, XU, dU, HU) {
        if (!pU.some((UU => UU.type === JU.b.FullSnapshot))) return null;
        const sU = Ca(Ea(pU, XU), aU);
        return new qa(UU, sU, EU, cU, dU, HU)
      }
      constructor(UU, pU, aU, EU, cU, XU) {
        var dU, HU, sU, hU;
        this.domClock = aU, this.canvasSelectors = EU, this.videoLayer = cU, this.replayer = void 0, this.pausedAnimations = new zp, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (dU = null === (HU = pU[0]) || void 0 === HU ? void 0 : HU.timestamp) && void 0 !== dU ? dU : 0, this.lastDomMs = null !== (sU = null === (hU = pU.at(-1)) || void 0 === hU ? void 0 : hU.timestamp) && void 0 !== sU ? sU : 0, this.replayer = new JU.k(pU, {
          root: UU,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Ta
        }), this.replayer.on("resize", (UU => {
          const {
            width: pU,
            height: aU
          } = UU;
          XU({
            width: pU,
            height: aU
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(UU, pU) {
        const aU = this.domOffsetAt(UU);
        pU ? this.replayer.play(aU) : this.replayer.pause(aU), this.lastDomCheckMs = performance.now()
      }
      update(UU, pU, aU) {
        aU - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = aU, this.placeVideoOverCanvas()), pU && aU - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = aU, this.checkDrift(UU))
      }
      setSpeed(UU) {
        this.replayer.setConfig({
          speed: UU
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(UU) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(UU)) - this.firstDomMs)
      }
      checkDrift(UU) {
        const pU = this.domOffsetAt(UU);
        pU >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - pU) > 400 && this.replayer.play(pU)
      }
      placeVideoOverCanvas() {
        const UU = this.replayer.iframe.contentDocument,
          pU = null === UU ? null : la(UU, this.canvasSelectors),
          aU = this.videoLayer.element;
        null !== pU ? (aU.previousSibling !== pU && pU.after(aU), aU.style.display = "", aU.style.left = `${pU.offsetLeft}px`, aU.style.top = `${pU.offsetTop}px`, aU.style.width = `${pU.offsetWidth}px`, aU.style.height = `${pU.offsetHeight}px`) : aU.style.display = "none"
      }
    }

    function la(UU, pU) {
      for (const aU of pU) {
        const pU = UU.querySelector(aU);
        if (null !== pU) return pU
      }
      return null
    }
    const Ra = {
      width: 1280,
      height: 720
    };
    class Fa {
      constructor(UU, pU) {
        this.root = UU, this.onViewportChanged = pU, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", UU.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(UU)
      }
      setViewport(UU) {
        var pU;
        null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (pU = this.viewport) || void 0 === pU ? void 0 : pU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var UU;
        const pU = null !== (UU = this.viewport) && void 0 !== UU ? UU : Ra,
          aU = this.root.getBoundingClientRect(),
          EU = Math.min(aU.width / pU.width, aU.height / pU.height),
          cU = (aU.width - pU.width * EU) / 2,
          XU = (aU.height - pU.height * EU) / 2;
        this.element.style.transform = `translate(${cU}px, ${XU}px) scale(${EU})`
      }
    }

    function Pa(UU, pU, aU, EU) {
      return UU.filter((UU => UU.endMs > pU && UU.startMs < pU + aU && EU(UU.sequence))).map((UU => UU.sequence))
    }

    function Ia(UU) {
      return "url" in UU ? null === UU.url ? null : {
        sequence: UU.sequence,
        url: UU.url
      } : void 0 === UU.partUrls ? null : {
        sequence: UU.sequence,
        partUrls: UU.partUrls
      }
    }
    class Za {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cp;
        this.urls = void 0, this.urls = new Tp(UU, "video URLs", pU, aU)
      }
      reset(UU) {
        this.urls.reset(UU.flatMap((UU => {
          var pU;
          return null !== (pU = Ia(UU)) && void 0 !== pU ? pU : []
        })))
      }
      get(UU) {
        return this.urls.get(UU)
      }
      update(UU, pU, aU) {
        this.urls.request(Pa(UU, pU, 12e4 * Math.max(1, aU), (UU => this.urls.needs(UU))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function xa(UU, pU, aU) {
      const EU = [];
      let cU = UU.length,
        XU = 0;
      const dU = async () => {
        for (; XU < cU;) {
          const HU = XU++;
          try {
            EU[HU] = await pU(UU[HU], aU)
          } catch (dU) {
            if (aU.aborted) throw dU;
            console.warn(`Replay video part ${HU} failed to load; playing the parts before it.`, dU), cU = Math.min(cU, HU)
          }
        }
      };
      return await Promise.all(Array.from({
        length: Math.min(3, UU.length)
      }, (() => dU()))), EU.slice(0, cU)
    }

    function za(UU) {
      const pU = [];
      let aU = 0;
      for (const DU of UU) pU.push(aU), aU += DU.byteLength;
      let EU = 0;
      const cU = aU => {
          for (; pU[EU] > aU;) EU--;
          for (; EU + 1 < pU.length && pU[EU + 1] <= aU;) EU++;
          return UU[EU][aU - pU[EU]]
        },
        XU = UU => cU(UU) * 2 ** 24 + 65536 * cU(UU + 1) + 256 * cU(UU + 2) + cU(UU + 3);
      let dU = 0,
        HU = !1,
        sU = !1,
        hU = 0;
      for (; dU + 8 <= aU;) {
        const UU = String.fromCharCode(cU(dU + 4), cU(dU + 5), cU(dU + 6), cU(dU + 7));
        let pU = XU(dU);
        if (1 === pU) {
          if (dU + 16 > aU) break;
          pU = XU(dU + 8) * 2 ** 32 + XU(dU + 12)
        } else 0 === pU && (pU = aU - dU);
        if (pU < 8 || dU + pU > aU) break;
        dU += pU, "moov" === UU ? HU = !0 : "moof" === UU ? sU = !0 : "mdat" === UU && sU ? (sU = !1, hU = dU) : !sU && hU > 0 && (hU = dU)
      }
      return HU && hU > 0 ? hU : null
    }

    function Ba(UU, pU) {
      const aU = [];
      let EU = pU;
      for (const cU of UU) {
        if (EU <= 0) break;
        aU.push(cU.byteLength <= EU ? cU : cU.subarray(0, EU)), EU -= cU.byteLength
      }
      return aU
    }

    function ua(UU) {
      const pU = UU.map((UU => new Uint8Array(UU))),
        aU = za(pU);
      return null === aU ? null : new Blob(Ba(pU, aU), {
        type: "video/mp4"
      })
    }
    async function Ya(UU, pU) {
      const aU = await fetch(UU, {
        signal: pU
      });
      if (!aU.ok) throw new Error(`HTTP ${aU.status}`);
      return aU.arrayBuffer()
    }
    class Na {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ya,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = UU, this.capacity = pU, this.blobs = new Map
      }
      get(UU, pU) {
        const aU = La(UU, pU),
          EU = this.blobs.get(aU);
        return void 0 === EU ? null : (this.remember(aU, EU), EU)
      }
      async load(UU, pU, aU) {
        const EU = await xa(pU, this.fetchPart, aU),
          cU = ua(EU);
        return null !== cU && EU.length === pU.length && this.remember(La(UU, pU.length), cU), cU
      }
      remember(UU, pU) {
        this.blobs.delete(UU), this.blobs.set(UU, pU), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function La(UU, pU) {
      return `${UU}/${pU}`
    }

    function Ga(UU) {
      return UU.map(((pU, aU) => {
        const EU = UU[aU + 1];
        return void 0 === EU ? pU.endMs : Math.min(pU.endMs, EU.startMs)
      }))
    }

    function Sa(UU) {
      const pU = Ga(UU);
      return UU.map(((UU, aU) => ({
        ...UU,
        endMs: pU[aU]
      }))).filter((UU => UU.endMs > UU.startMs))
    }

    function ia(UU, pU) {
      let aU = 0,
        EU = UU.length - 1;
      for (; aU <= EU;) {
        const cU = aU + EU >> 1,
          XU = UU[cU];
        if (pU < XU.startMs) EU = cU - 1;
        else {
          if (!(pU >= XU.endMs)) return XU;
          aU = cU + 1
        }
      }
      return null
    }

    function ja(UU, pU) {
      const aU = UU.find((UU => UU.startMs > pU));
      return void 0 === aU ? null : aU.startMs - pU <= ("parts" in aU ? 15e3 : 8e3) ? aU : null
    }

    function ea(UU, pU, aU) {
      if (null === pU) return null;
      const EU = UU.at(-1);
      return void 0 === EU ? aU >= pU.atMs - 1e4 ? pU : null : aU >= EU.endMs && Math.abs(pU.atMs - EU.endMs) <= 1e4 ? pU : null
    }

    function Qa(UU, pU) {
      return (pU - UU.startMs) / 1e3
    }

    function ta(UU) {
      return Math.max(.4, .1 * UU)
    }

    function Ja(UU) {
      let {
        targetS: pU,
        currentS: aU,
        playing: EU,
        speed: cU,
        frameDurationS: XU
      } = UU;
      const dU = aU - pU;
      if (!EU) return Math.abs(dU) > XU / 2 ? {
        kind: "seek",
        mediaTimeS: pU
      } : {
        kind: "none"
      };
      if (Math.abs(dU) > ta(cU)) return {
        kind: "seek",
        mediaTimeS: pU
      };
      if (Math.abs(dU) < XU / 4) return {
        kind: "rate",
        playbackRate: ya(cU)
      };
      const HU = cU - dU / .5;
      return {
        kind: "rate",
        playbackRate: ya(Math.max(.5 * cU, Math.min(1.5 * cU, HU)))
      }
    }

    function ya(UU) {
      return Math.max(.0625, Math.min(16, UU))
    }

    function ka(UU, pU, aU) {
      return aU < UU ? 1e3 * (aU - UU) : 1e3 * Math.max(0, aU - pU)
    }
    class oa {
      constructor(UU, pU, aU, EU, cU, XU, dU) {
        this.still = pU, this.clock = aU, this.frameDurationS = EU, this.wallNowMs = cU, this.onLoadFailed = dU, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Na, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Sa(UU), this.segmentUrls = new Za(XU), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(UU) {
        var pU, aU;
        const EU = null !== (pU = null !== (aU = ia(this.segments, UU)) && void 0 !== aU ? aU : this.segments.find((pU => pU.startMs > UU))) && void 0 !== pU ? pU : this.segments.at(-1);
        return void 0 === EU ? null : {
          width: EU.width,
          height: EU.height
        }
      }
      failedAt(UU) {
        const pU = ia(this.segments, UU);
        return null !== pU && this.failed.has(pU.sequence)
      }
      replaceSegments(UU, pU) {
        for (const aU of this.slots.values()) this.release(aU);
        this.slots.clear(), this.failed.clear(), this.segments = Sa(UU), this.segmentUrls.reset(this.segments), this.still = pU
      }
      update(UU) {
        var pU, aU;
        this.segmentUrls.update(this.segments, UU, this.clock.speed);
        const EU = ia(this.segments, UU),
          cU = ja(this.segments, UU);
        this.evictExcept([EU, cU, null !== (pU = null === (aU = this.shown) || void 0 === aU ? void 0 : aU.segment) && void 0 !== pU ? pU : null]), null !== cU && this.getSlot(cU), this.showStill(null === EU ? ea(this.segments, this.still, UU) : null);
        const XU = null === EU ? null : this.getSlot(EU);
        if (null !== XU) {
          this.sync(XU, Qa(XU.segment, UU)), XU.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !XU.video.seeking && this.show(XU);
          for (const UU of this.slots.values()) UU === XU || UU.video.paused || UU.video.pause()
        } else {
          null === EU && this.show(null);
          for (const UU of this.slots.values()) UU.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: UU,
          sumAbsDriftMs: pU,
          maxAbsDriftMs: aU,
          withinOneFrame: EU,
          seeks: cU
        } = this.stats;
        return {
          frames: UU,
          meanAbsDriftMs: 0 === UU ? 0 : pU / UU,
          maxAbsDriftMs: aU,
          withinOneFrame: 0 === UU ? 1 : EU / UU,
          seeks: cU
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
        for (const UU of this.slots.values()) this.release(UU);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(UU, pU) {
        const {
          video: aU
        } = UU;
        if (aU.seeking) return;
        const {
          playing: EU,
          speed: cU
        } = this.clock, XU = EU && cU < 16, dU = Ja({
          targetS: pU,
          currentS: aU.currentTime,
          playing: XU,
          speed: cU,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === dU.kind) {
          const pU = this.seekLatencyS * cU,
            HU = EU ? XU ? Math.min(pU, ta(cU) / 2) : pU : 0;
          UU.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, XU && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), aU.currentTime = Math.max(0, dU.mediaTimeS + HU)
        } else "rate" === dU.kind && Math.abs(aU.playbackRate - dU.playbackRate) > .001 && (aU.playbackRate = dU.playbackRate);
        XU && aU.paused && aU.currentTime < aU.duration ? (aU.playbackRate = ya(cU), aU.play().catch((UU => {
          console.warn("Replay video refused to play.", UU)
        }))) : XU || aU.paused || aU.pause()
      }
      getSlot(UU) {
        const pU = this.slots.get(UU.sequence);
        if (void 0 !== pU) return pU;
        const aU = "parts" in UU ? this.blobs.get(UU.sequence, UU.parts) : null,
          EU = null === aU ? this.segmentUrls.get(UU.sequence) : null;
        if ("pending" === EU) return null;
        if ("failed" === EU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
        const cU = document.createElement("video");
        cU.className = "brv-video", cU.muted = !0, cU.playsInline = !0, cU.preload = "auto", cU.disablePictureInPicture = !0;
        const XU = {
          segment: UU,
          video: cU,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== aU ? this.playBlob(XU, aU) : null !== EU && ("url" in EU ? cU.src = EU.url : this.loadParts(XU, EU.partUrls)), cU.addEventListener("seeked", (() => {
          if (null !== XU.seekStartedWallMs) {
            const UU = (this.wallNowMs() - XU.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, UU), XU.seekStartedWallMs = null
          }
        })), cU.addEventListener("loadeddata", (() => {
          this.slots.get(UU.sequence) === XU && this.failed.delete(UU.sequence)
        })), cU.addEventListener("error", (() => {
          this.slots.get(UU.sequence) === XU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, cU.error), this.markFailed(UU))
        })), this.watchFrames(XU), this.element.appendChild(cU), this.slots.set(UU.sequence, XU), XU
      }
      loadParts(UU, pU) {
        this.blobs.load(UU.segment.sequence, pU, UU.abort.signal).then((pU => {
          if (this.slots.get(UU.segment.sequence) === UU) return null === pU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, pU)
        }), (pU => {
          this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, pU), this.markFailed(UU.segment))
        }))
      }
      playBlob(UU, pU) {
        UU.objectUrl = URL.createObjectURL(pU), UU.video.src = UU.objectUrl
      }
      markFailed(UU) {
        this.failed.add(UU.sequence), this.onLoadFailed()
      }
      showStill(UU) {
        const pU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
        null !== pU && this.stillImage.getAttribute("src") !== pU.url && (this.stillImage.src = pU.url);
        const aU = null !== pU && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        aU !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", aU), this.stillShown = aU)
      }
      show(UU) {
        var pU;
        this.shown !== UU && (null === (pU = this.shown) || void 0 === pU || pU.video.classList.remove("brv-video-shown"), null === UU || void 0 === UU || UU.video.classList.add("brv-video-shown"), this.shown = UU)
      }
      evictExcept(UU) {
        for (const [pU, aU] of this.slots) UU.includes(aU.segment) || (this.release(aU), this.slots.delete(pU))
      }
      release(UU) {
        this.shown === UU && (this.shown = null), UU.abort.abort(), UU.video.pause(), UU.video.removeAttribute("src"), UU.video.load(), UU.video.remove(), null !== UU.objectUrl && URL.revokeObjectURL(UU.objectUrl)
      }
      watchFrames(UU) {
        const {
          video: pU
        } = UU;
        if ("function" !== typeof pU.requestVideoFrameCallback) return;
        const aU = (EU, cU) => {
          if (!this.slots.has(UU.segment.sequence)) return;
          const XU = pU.ownerDocument.defaultView,
            dU = null === XU ? 0 : XU.performance.timeOrigin - performance.timeOrigin,
            HU = Qa(UU.segment, this.clock.timeAtWall(cU.expectedDisplayTime + dU)),
            sU = this.lastPresented,
            hU = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== sU && sU.slot === UU && hU && this.clock.playing && cU.mediaTime > sU.mediaTimeS) {
            const UU = Math.abs(ka(sU.mediaTimeS, cU.mediaTime, sU.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += UU, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, UU), UU <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: UU,
            mediaTimeS: cU.mediaTime,
            clockMediaTimeS: HU
          }, pU.requestVideoFrameCallback(aU)
        };
        pU.requestVideoFrameCallback(aU)
      }
    }
    const ga = 1 / 30,
      ma = ["#noa-canvas", "#noa-container"];
    class wa {
      constructor(UU, pU) {
        var aU, EU, cU, XU, dU, HU, sU, hU;
        let DU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.rA = () => {
          this.frame = requestAnimationFrame(this.rA);
          const UU = performance.now();
          this.applySkips();
          const pU = this.clock.timeMs();
          this.annotations.update(pU, this.clock.speed), this.videoLayer.update(pU), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(pU)) : this.domLayer.update(pU, this.clock.playing, UU);
          const aU = this.getState();
          (null === this.lastState || Oa(aU, this.lastState)) && this.emitState(aU)
        };
        const vU = () => performance.now();
        this.lowFps = null !== (aU = DU.lowFps) && void 0 !== aU ? aU : 25;
        const AU = new Up(pU.domEvents);
        this.timeline = new oU(pU.windows.length > 0 ? pU.windows : [mU(pU, AU)]), this.chapters = [...pU.chapters].sort(((UU, pU) => UU.startMs - pU.startMs)), this.annotations = new Ip(pU, AU, this.timeline, {
          inactivityThresholdMs: null !== (EU = DU.inactivityThresholdMs) && void 0 !== EU ? EU : 1e4,
          loadTelemetryChunk: null !== (cU = DU.loadTelemetryChunk) && void 0 !== cU ? cU : null,
          telemetryUrls: null !== (XU = DU.telemetryUrls) && void 0 !== XU ? XU : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new rp(null !== (dU = DU.refreshUrls) && void 0 !== dU ? dU : null, (UU => {
          this.videoLayer.replaceSegments(gU(UU.videoSegments), UU.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(UU.telemetryChunks)
        })), this.clock = new wU(this.timeline.startMs, vU), this.stage = new Fa(UU, (() => {
          var UU;
          null === (UU = this.domLayer) || void 0 === UU || UU.invalidateCanvasRect()
        })), this.videoLayer = new oa(gU(pU.videoSegments), pU.still, this.clock, ga, vU, null !== (HU = DU.segmentUrls) && void 0 !== HU ? HU : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = qa.create(this.stage.element, pU.domEvents, pU.recordedPointer, AU, null !== (sU = DU.canvasSelectors) && void 0 !== sU ? sU : ma, null !== (hU = DU.resourceHosts) && void 0 !== hU ? hU : [], this.videoLayer, (UU => {
          this.stage.setViewport(UU)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.rA()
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
      subscribe(UU) {
        return this.listeners.add(UU), UU(this.getState()), () => {
          this.listeners.delete(UU)
        }
      }
      getState() {
        const UU = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(UU),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(UU),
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
      seekToPosition(UU) {
        this.seekToTime(this.timeline.toTime(UU))
      }
      seekBy(UU) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + UU)
      }
      stepFrame(UU) {
        this.clock.pause(), this.seekBy(UU * ga * 1e3)
      }
      setSpeed(UU) {
        var pU;
        this.clock.setSpeed(UU), null === (pU = this.domLayer) || void 0 === pU || pU.setSpeed(UU), this.emit()
      }
      setSkipInactive(UU) {
        this.skipInactive = UU, this.emit()
      }
      goToChapter(UU) {
        const pU = this.clock.timeMs(),
          aU = 1 === UU ? this.chapters.find((UU => UU.startMs > pU + 500)) : this.chapters.findLast((UU => UU.startMs < pU - 2e3));
        void 0 !== aU && this.seekToTime(aU.startMs)
      }
      destroy() {
        var UU;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (UU = this.domLayer) || void 0 === UU || UU.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(UU) {
        return this.annotations.isHiddenAt(UU) ? "tabHidden" : this.videoLayer.failedAt(UU) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(UU) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var UU;
        if (!this.clock.playing) return;
        const pU = this.clock.timeMs(),
          aU = this.timeline.nextPlayableTime(pU);
        if (null === aU) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const EU = this.skipInactive ? this.annotations.inactiveRanges.find((UU => aU >= UU.startMs && aU < UU.endMs - 500)) : void 0,
          cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.endMs) && void 0 !== UU ? UU : aU;
        cU !== pU && this.seekToTime(cU)
      }
      seekToTime(UU) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, UU))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var UU;
        null === (UU = this.domLayer) || void 0 === UU || UU.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(UU) {
        this.lastState = UU;
        for (const pU of this.listeners) pU(UU)
      }
    }

    function Oa(UU, pU) {
      return Object.keys(UU).some((aU => "positionMs" === aU ? Math.floor(UU.positionMs / 1e3) !== Math.floor(pU.positionMs / 1e3) : UU[aU] !== pU[aU]))
    }
    const UE = 2500,
      pE = 5;

    function aE(UU) {
      let {
        label: pU,
        held: aU,
        wide: EU = !1
      } = UU;
      return (0, RU.jsx)("span", {
        className: `brv-key${aU?" brv-key-held":""}${EU?" brv-key-wide":""}`,
        children: pU
      })
    }
    const EE = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function cE(UU) {
      const [pU, aU] = (0, EU.useState)({
        bits: 0,
        presses: []
      });
      return (0, EU.useEffect)((() => {
        let pU = 0,
          EU = "";
        const cU = () => {
          pU = requestAnimationFrame(cU);
          const XU = UU.timeline.toTime(UU.getPositionMs()),
            {
              actions: dU,
              keys: HU
            } = UU.input,
            sU = vU(dU, XU),
            hU = AU(HU, XU, UE, pE),
            DU = `${sU};${hU.map((UU=>nU(UU))).join(",")}`;
          DU !== EU && (EU = DU, aU({
            bits: sU,
            presses: hU
          }))
        };
        return cU(), () => {
          cancelAnimationFrame(pU)
        }
      }), [UU]), pU
    }

    function XE(UU) {
      let {
        controller: pU,
        labels: aU
      } = UU;
      const {
        bits: EU,
        presses: cU
      } = cE(pU), XU = UU => sU(EU, UU);
      return (0, RU.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, RU.jsx)("div", {
          className: "brv-input-slot",
          children: cU.map((UU => {
            const pU = bU(UU.code);
            return (0, RU.jsx)("span", {
              className: UU.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: UU.unbound ? aU.unboundKey(pU) : pU
            }, nU(UU))
          }))
        }), (0, RU.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, RU.jsxs)("div", {
            className: "brv-keys",
            children: [(0, RU.jsx)("div", {
              className: "brv-keys-row",
              children: (0, RU.jsx)(aE, {
                label: "W",
                held: XU("forward")
              })
            }), (0, RU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RU.jsx)(aE, {
                label: "A",
                held: XU("left")
              }), (0, RU.jsx)(aE, {
                label: "S",
                held: XU("backward")
              }), (0, RU.jsx)(aE, {
                label: "D",
                held: XU("right")
              })]
            }), (0, RU.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RU.jsx)(aE, {
                label: "Shift",
                held: XU("sprint")
              }), (0, RU.jsx)(aE, {
                label: "Ctrl",
                held: XU("crouch")
              }), (0, RU.jsx)(aE, {
                label: "Space",
                held: XU("jump"),
                wide: !0
              })]
            })]
          }), (0, RU.jsx)("div", {
            className: "brv-mouse",
            children: EE.map((UU => {
              let {
                action: pU,
                className: aU
              } = UU;
              return (0, RU.jsx)("span", {
                className: `${aU}${XU(pU)?" brv-key-held":""}`
              }, pU)
            }))
          })]
        })]
      })
    }
    const dE = {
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
      fps: UU => `${UU} FPS`,
      keys: "Keys",
      unboundKey: UU => `${UU} does nothing here`,
      unboundKeys: UU => `${UU} did nothing`
    };

    function HE(UU) {
      let {
        path: pU
      } = UU;
      return (0, RU.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, RU.jsx)("path", {
          d: pU
        })
      })
    }
    const sE = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function hE(UU) {
      let {
        label: pU,
        onClick: aU,
        children: EU
      } = UU;
      return (0, RU.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: pU,
        "aria-label": pU,
        onClick: aU,
        children: EU
      })
    }

    function DE(UU) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === UU ? document.exitFullscreen() : UU.requestFullscreen()).catch((UU => {
        console.warn("Couldn't toggle fullscreen.", UU)
      }))
    }

    function vE(UU, pU, aU, EU) {
      switch (pU.type) {
        case "togglePlay":
          UU.togglePlay();
          break;
        case "seekBy":
          UU.seekBy(pU.deltaMs);
          break;
        case "stepFrame":
          UU.stepFrame(pU.direction);
          break;
        case "setSpeed":
          UU.setSpeed(pU.speed);
          break;
        case "chapter":
          UU.goToChapter(pU.direction);
          break;
        case "toggleSkipInactive":
          UU.setSkipInactive(!aU.skipInactive);
          break;
        case "toggleFullscreen":
          DE(EU.root);
          break;
        case "toggleKeys":
          EU.toggleKeys()
      }
    }

    function AE(UU) {
      let {
        data: pU,
        className: aU,
        autoPlay: cU = !1,
        options: XU,
        labels: dU = dE,
        onController: HU
      } = UU;
      const sU = (0, EU.useRef)(null),
        hU = (0, EU.useRef)(null),
        DU = (0, EU.useRef)(XU);
      DU.current = XU;
      const vU = (0, EU.useRef)(cU);
      vU.current = cU;
      const AU = (0, EU.useRef)(HU);
      AU.current = HU;
      const [nU, MU] = (0, EU.useState)(null), [KU, VU] = (0, EU.useState)(null), [bU, CU] = (0, EU.useState)(!0), rU = () => {
        CU((UU => !UU))
      };
      (0, EU.useEffect)((() => {
        var UU;
        Wa(document);
        const aU = new wa(sU.current, pU, DU.current),
          EU = aU.subscribe(VU);
        return MU(aU), null === (UU = AU.current) || void 0 === UU || UU.call(AU, aU), vU.current && aU.play(), hU.current.focus({
          preventScroll: !0
        }), () => {
          var UU;
          EU(), aU.destroy(), null === (UU = AU.current) || void 0 === UU || UU.call(AU, null)
        }
      }), [pU]);
      const TU = null !== nU && nU.input.inputRecorded,
        fU = null === nU || null === KU ? void 0 : nU.chapters.findLast((UU => nU.timeline.toPosition(UU.startMs) <= KU.positionMs));
      return (0, RU.jsxs)("div", {
        ref: hU,
        className: void 0 === aU ? "brv-player" : `brv-player ${aU}`,
        tabIndex: 0,
        onKeyDown: UU => {
          if (UU.target instanceof HTMLSelectElement) return;
          if (" " === UU.key && UU.target !== UU.currentTarget && UU.target instanceof HTMLButtonElement) return;
          const pU = tU(UU);
          null !== pU && null !== nU && null !== KU && (UU.preventDefault(), vE(nU, pU, KU, {
            root: UU.currentTarget,
            toggleKeys: rU
          }))
        },
        children: [(0, RU.jsxs)("div", {
          ref: sU,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === nU || void 0 === nU || nU.togglePlay()
          },
          children: [null !== KU && null !== KU.notice && (0, RU.jsx)("div", {
            className: "brv-overlay",
            children: dU[KU.notice]
          }), null !== nU && bU && TU && (0, RU.jsx)(XE, {
            controller: nU,
            labels: dU
          })]
        }), null !== nU && null !== KU && (0, RU.jsxs)(RU.Fragment, {
          children: [(0, RU.jsx)(BU, {
            controller: nU,
            frames: nU.frames,
            input: nU.input,
            markers: nU.markers,
            inactiveRanges: nU.inactiveRanges,
            videoGaps: nU.videoGaps,
            labels: dU
          }), nU.chapters.length > 1 && (0, RU.jsx)("div", {
            className: "brv-chapters",
            children: nU.chapters.map((UU => (0, RU.jsxs)("button", {
              type: "button",
              className: UU === fU ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                nU.seekToPosition(nU.timeline.toPosition(UU.startMs))
              },
              children: [UU.label, " \xb7 ", PU(UU.endMs - UU.startMs)]
            }, UU.startMs)))
          }), (0, RU.jsxs)("div", {
            className: "brv-controls",
            children: [(0, RU.jsx)(hE, {
              label: KU.playing ? dU.pause : dU.play,
              onClick: () => {
                nU.togglePlay()
              },
              children: (0, RU.jsx)(HE, {
                path: KU.playing ? sE.pause : sE.play
              })
            }), (0, RU.jsxs)("span", {
              className: "brv-time",
              children: [PU(KU.positionMs), " / ", PU(KU.durationMs)]
            }), (0, RU.jsx)("select", {
              className: "brv-speed",
              value: KU.speed,
              title: `${dU.speed} (1-${QU.length})`,
              "aria-label": dU.speed,
              onChange: UU => {
                nU.setSpeed(Number(UU.target.value))
              },
              children: QU.map((UU => (0, RU.jsxs)("option", {
                value: UU,
                children: [UU, "x"]
              }, UU)))
            }), (0, RU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": KU.skipInactive,
              title: `${dU.skipInactive} (S)`,
              onClick: () => {
                nU.setSkipInactive(!KU.skipInactive)
              },
              children: [(0, RU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), dU.skipInactive]
            }), TU && (0, RU.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": bU,
              title: `${dU.keys} (I)`,
              onClick: rU,
              children: [(0, RU.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), dU.keys]
            }), document.fullscreenEnabled && (0, RU.jsx)(hE, {
              label: dU.fullscreen,
              onClick: () => {
                DE(hU.current)
              },
              children: (0, RU.jsx)(HE, {
                path: sE.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var nE = aU(8933);
    const ME = ["bloxd.io", window.location.hostname];

    function KE(UU) {
      return {
        play: UU("studio:replayPlay"),
        pause: UU("studio:replayPause"),
        speed: UU("studio:replaySpeed"),
        skipInactive: UU("studio:replaySkipIdle"),
        fullscreen: UU("studio:replayFullscreen"),
        tabHidden: UU("studio:replayTabHidden"),
        videoFailed: UU("studio:replayVideoFailed"),
        nothingToShow: UU("studio:replayNothingToShow"),
        videoGap: UU("studio:replayVideoGap"),
        error: UU("general:error"),
        graphicsCrash: UU("studio:replayMarkerGraphicsCrash"),
        death: UU("studio:replayMarkerDeath"),
        fps: pU => UU("studio:replayFps", {
          fps: pU
        }),
        keys: UU("studio:replayKeys"),
        unboundKey: pU => UU("studio:replayUnboundKey", {
          key: pU
        }),
        unboundKeys: pU => UU("studio:replayUnboundKeys", {
          keys: pU
        })
      }
    }

    function VE(UU) {
      let {
        gameAnalyticsId: pU,
        recordingId: aU,
        userContext: cU,
        autoPlay: XU
      } = UU;
      const {
        t: dU
      } = (0, YU.J)(), [HU, sU] = (0, EU.useState)({
        status: "loading"
      }), [hU, DU] = (0, EU.useState)(0), vU = (0, EU.useMemo)((() => KE(dU)), [dU]), AU = (0, EU.useMemo)((() => ({
        resourceHosts: ME,
        loadTelemetryChunk: iU.t,
        refreshUrls: async () => (0, iU.o)(await nE.d.getReplay(cU, pU, aU)),
        segmentUrls: {
          load: async UU => (await nE.d.getReplaySegmentUrls(cU, pU, aU, UU, [])).videoSegments,
          maxSequences: eU.b
        },
        telemetryUrls: {
          load: async UU => (await nE.d.getReplaySegmentUrls(cU, pU, aU, [], UU)).telemetrySegments,
          maxSequences: eU.g
        }
      })), [pU, aU]);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return sU({
          status: "loading"
        }), (0, iU.v)({
          getReplay: () => nE.d.getReplay(cU, pU, aU),
          loadDomEvents: iU.r,
          onPreparing: () => {
            sU({
              status: "preparing"
            })
          },
          wait: UU => new Promise((pU => {
            setTimeout(pU, UU)
          })),
          isCancelled: () => UU
        }).then((pU => {
          if (!UU && null !== pU) {
            const UU = (0, iU.q)(pU.replay, pU.domEvents, (UU => dU("studio:replayVisit", {
              number: UU
            })));
            sU({
              status: "loaded",
              value: UU
            })
          }
        })).catch((pU => {
          console.error("Failed to load studio replay", pU), UU || sU({
            status: "error",
            message: (0, iU.j)(pU, dU("studio:replayLoadFailed"))
          })
        })), () => {
          UU = !0
        }
      }), [pU, aU, hU]), "loading" === HU.status ? (0, RU.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, RU.jsx)(LU.c, {})
      }) : "preparing" === HU.status ? (0, RU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, RU.jsx)(LU.c, {}), dU("studio:replayPreparing")]
      }) : "error" === HU.status ? (0, RU.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [HU.message, (0, RU.jsx)(GU.V, {
          onClick: () => {
            DU((UU => UU + 1))
          },
          children: dU("general:tryAgain")
        })]
      }) : (0, RU.jsx)(AE, {
        className: "StudioReplayPlayer",
        data: HU.value,
        labels: vU,
        options: AU,
        autoPlay: XU || hU > 0
      })
    }

    function bE(UU) {
      let {
        onPlay: pU
      } = UU;
      const {
        t: aU
      } = (0, YU.J)();
      return (0, RU.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": aU("general:play"),
        onClick: pU,
        children: (0, RU.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, RU.jsx)(SU.d, {
            name: "play"
          })
        })
      })
    }

    function CE(UU, pU) {
      const {
        t: aU
      } = (0, YU.J)(), [cU, XU] = (0, EU.useState)({
        status: "loading"
      });
      return (0, EU.useEffect)((() => {
        let EU = !1;
        return XU({
          status: "loading"
        }), nE.d.listReplays(pU, UU).then((UU => {
          EU || XU({
            status: "loaded",
            value: UU
          })
        })).catch((UU => {
          console.error("Failed to list studio replays", UU), EU || XU({
            status: "error",
            message: (0, iU.j)(UU, aU("studio:replaysLoadFailed"))
          })
        })), () => {
          EU = !0
        }
      }), [UU]), cU
    }
    var rE = aU(1651);
    const TE = iU.H.replay,
      fE = iU.H.filters,
      WE = iU.H.endedAt,
      qE = {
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
      lE = {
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

    function RE(UU) {
      let {
        item: pU,
        selected: aU,
        onSelect: EU
      } = UU;
      const {
        t: cU
      } = (0, YU.J)(), dU = (0, iU.m)(pU);
      return (0, RU.jsxs)("button", {
        type: "button",
        className: XU()("StudioReplayListItem", {
          StudioReplayListItemSelected: aU
        }),
        onClick: EU,
        children: [(0, RU.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, RU.jsx)("span", {
            children: (0, iU.h)(pU.startedAtMs)
          }), (0, RU.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: PU(pU.inGameDurationMs)
          })]
        }), dU.length > 0 && (0, RU.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: dU.map((UU => (0, RU.jsx)("span", {
            className: XU()("StudioReplayTag", `StudioReplayTag-${UU}`),
            children: cU(lE[UU])
          }, UU)))
        })]
      })
    }

    function FE(UU) {
      let {
        gameAnalyticsId: pU,
        userContext: aU,
        availability: EU
      } = UU;
      const {
        t: cU
      } = (0, YU.J)();
      return "on" === EU ? (0, RU.jsx)(PE, {
        gameAnalyticsId: pU,
        userContext: aU
      }) : "failed" === EU ? (0, RU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RU.jsx)(SU.d, {
          name: "face-dizzy"
        }), cU("studio:replaysStartFailed"), (0, RU.jsx)(GU.V, {
          onClick: () => {
            uU.c.startNow()
          },
          children: cU("general:tryAgain")
        })]
      }) : (0, RU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RU.jsx)(LU.c, {})
      })
    }

    function PE(UU) {
      var pU, aU;
      let {
        gameAnalyticsId: cU,
        userContext: dU
      } = UU;
      const {
        t: HU
      } = (0, YU.J)(), sU = CE(cU, dU), [hU, DU] = (0, NU.l)(), vU = (0, iU.B)(hU.get(fE)), AU = (0, iU.y)(hU.get(WE)), nU = hU.get(TE), MU = "loaded" === sU.status ? (0, iU.b)(sU.value.recordings, vU, AU) : [], KU = "loaded" === sU.status ? (0, iU.I)(sU.value.recordings, MU, nU) : [], VU = null !== (pU = null !== nU && void 0 !== nU ? nU : null === (aU = KU[0]) || void 0 === aU ? void 0 : aU.recordingId) && void 0 !== pU ? pU : null, [bU, CU] = (0, EU.useState)(nU), [rU, TU] = (0, EU.useState)(!1), fU = (0, EU.useRef)(null), WU = (0, EU.useRef)(null !== nU), qU = (0, EU.useRef)(null);

      function lU(UU) {
        UU === bU && UU === VU || (qU.current = null, WU.current = !0, TU(!0), CU(UU), DU((pU => {
          (0, NU.h)(pU, TE, UU)
        }), {
          push: !0
        }))
      }

      function FU(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        VU !== bU && (qU.current = VU), DU((aU => {
          (0, NU.h)(aU, TE, VU), (0, NU.h)(aU, fE, (0, iU.f)(UU)), pU && (0, NU.h)(aU, WE, null)
        }))
      }

      function PU(UU) {
        FU(vU.includes(UU) ? vU.filter((pU => pU !== UU)) : [...vU, UU])
      }
      if ((0, EU.useEffect)((() => {
          null !== nU && nU !== qU.current && CU(nU)
        }), [nU]), (0, EU.useEffect)((() => {
          WU.current && null !== fU.current && (WU.current = !1, fU.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [bU, sU.status]), "loading" === sU.status) return (0, RU.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RU.jsx)(LU.c, {})
      });
      if ("error" === sU.status) return (0, RU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RU.jsx)(SU.d, {
          name: "face-dizzy"
        }), sU.message]
      });
      const {
        recordings: IU,
        dailyQuota: ZU
      } = sU.value;
      if (0 === IU.length) return (0, RU.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RU.jsx)(SU.d, {
          name: "video"
        }), HU(0 === ZU ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const xU = iU.D.filter((UU => IU.some((pU => (0, iU.w)(pU, UU))))),
        zU = VU !== bU;
      return (0, RU.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, RU.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== AU && (0, RU.jsxs)(GU.V, {
            active: !0,
            onClick: () => {
              FU(vU, !0)
            },
            children: [HU("studio:replaysFilterEndedAt", {
              minutes: (0, jU.F)(AU.minute, AU.orLonger ? AU.minute : 1 / 0)
            }), (0, RU.jsx)(SU.d, {
              name: "xmark"
            })]
          }), xU.map((UU => (0, RU.jsx)(GU.V, {
            active: vU.includes(UU),
            onClick: () => {
              PU(UU)
            },
            children: HU(qE[UU])
          }, UU))), ZU > 0 && (0, RU.jsx)("span", {
            className: "StudioReplaysQuota",
            children: HU("studio:replaysQuota", {
              count: ZU
            })
          })]
        }), (0, RU.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, RU.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === MU.length && (0, RU.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [HU("studio:replaysNoMatch"), (0, RU.jsx)(GU.V, {
                onClick: () => {
                  FU([], !0)
                },
                children: HU("studio:replaysClearFilters")
              })]
            }), KU.map((UU => (0, RU.jsx)(RE, {
              item: UU,
              selected: UU.recordingId === VU,
              onSelect: () => {
                lU(UU.recordingId)
              }
            }, UU.recordingId)))]
          }), null !== VU && (0, RU.jsxs)(rE.e, {
            level: 2,
            surface: "page",
            ref: fU,
            className: XU()("StudioReplayViewer", {
              StudioReplayViewerWaiting: zU
            }),
            children: [!zU && (0, RU.jsx)(VE, {
              gameAnalyticsId: cU,
              recordingId: VU,
              userContext: dU,
              autoPlay: rU
            }, VU), zU && (0, RU.jsx)(bE, {
              onPlay: () => {
                lU(VU)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);