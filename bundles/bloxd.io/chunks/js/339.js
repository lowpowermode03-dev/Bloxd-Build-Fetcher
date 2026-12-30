export const id = 339;
export const ids = [339];
export const modules = {
  44314: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => xi
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK);
    const XK = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      VK = 3e3;

    function rK(KK) {
      return KK.down && KK.inPlay && !KK.bound
    }

    function QK(KK, wK) {
      let iK = 0,
        pK = KK.length;
      for (; iK < pK;) {
        const aK = iK + pK >> 1;
        KK[aK].atMs <= wK ? iK = aK + 1 : pK = aK
      }
      return iK - 1
    }

    function WK(KK) {
      let {
        code: wK,
        unbound: iK
      } = KK;
      return `${wK}:${iK}`
    }

    function UK(KK, wK) {
      return wK[1] - KK[1] || (KK[0] < wK[0] ? -1 : 1)
    }
    const vK = {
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

    function sK(KK) {
      var wK;
      const iK = vK[KK];
      if (void 0 !== iK) return iK;
      const pK = null !== (wK = /^(?:Key|Digit)(.)$/.exec(KK)) && void 0 !== wK ? wK : /^Numpad(.+)$/.exec(KK);
      return null !== pK ? KK.startsWith("Numpad") ? `Num ${pK[1]}` : pK[1] : KK
    }
    const jK = 250,
      tK = 60;
    var RK = iK(1368);
    const cK = 6;

    function PK(KK) {
      const wK = Math.max(0, Math.floor(KK / 1e3)),
        iK = Math.floor(wK / 3600),
        pK = Math.floor(wK % 3600 / 60),
        aK = String(wK % 60).padStart(2, "0");
      return iK > 0 ? `${iK}:${String(pK).padStart(2,"0")}:${aK}` : `${pK}:${aK}`
    }

    function uK(KK, wK) {
      return getComputedStyle(KK).getPropertyValue(wK).trim()
    }

    function YK(KK, wK) {
      switch (KK.kind) {
        case "note":
          return KK.label;
        case "hidden":
          return wK.tabHidden;
        default:
          return wK[KK.kind]
      }
    }

    function qK(KK) {
      let {
        draw: wK,
        className: iK
      } = KK;
      const aK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        const KK = aK.current,
          iK = KK.getContext("2d");
        if (null === wK || null === iK) return;
        const {
          clientWidth: pK,
          clientHeight: AK
        } = KK, XK = window.devicePixelRatio;
        KK.width = Math.round(pK * XK), KK.height = Math.round(AK * XK), iK.setTransform(XK, 0, 0, XK, 0, 0), wK(iK, pK, AK, KK)
      }), [wK]), (0, RK.jsx)("canvas", {
        ref: aK,
        className: iK
      })
    }

    function gK(KK) {
      let {
        controller: wK,
        frames: iK,
        input: aK,
        markers: AK,
        inactiveRanges: XK,
        videoGaps: QK,
        labels: WK
      } = KK;
      const {
        timeline: vK
      } = wK, gK = (0, pK.useRef)(null), [IK, LK] = (0, pK.useState)(0), [HK, hK] = (0, pK.useState)(null), NK = (0, pK.useRef)(null), bK = Math.max(1, vK.durationMs);
      ! function(KK, wK, iK) {
        (0, pK.useEffect)((() => {
          let pK = 0,
            aK = NaN;
          const AK = () => {
            var XK;
            pK = requestAnimationFrame(AK);
            const VK = (null !== (XK = wK.current) && void 0 !== XK ? XK : KK.getPositionMs()) / Math.max(1, KK.timeline.durationMs) * 100;
            VK !== aK && (aK = VK, iK.current.style.setProperty("--brv-position", `${VK}%`))
          };
          return AK(), () => {
            cancelAnimationFrame(pK)
          }
        }), [KK])
      }(wK, NK, gK), (0, pK.useEffect)((() => {
        const KK = gK.current,
          wK = new ResizeObserver((() => {
            LK(KK.clientWidth)
          }));
        return wK.observe(KK), () => {
          wK.disconnect()
        }
      }), []);
      const CK = (0, pK.useMemo)((() => 0 === IK ? null : function(KK, wK, iK) {
          const pK = Math.max(1, Math.min(iK, Math.floor(wK.durationMs / jK))),
            aK = wK.durationMs / pK,
            AK = new Array(pK).fill(0);
          for (const XK of KK) wK.contains(XK.atMs) && AK[Math.min(pK - 1, Math.floor(wK.toPosition(XK.atMs) / aK))]++;
          return {
            bucketMs: aK,
            fps: AK.map((KK => 0 === KK ? null : 1e3 * KK / aK))
          }
        }(iK, vK, Math.round(IK))), [iK, vK, IK]),
        DK = wK.lowFps,
        JK = (0, pK.useMemo)((() => null === CK ? null : (KK, wK, iK, pK) => {
          ! function(KK, wK, iK, pK, aK, AK) {
            KK.clearRect(0, 0, iK, pK);
            const XK = iK / wK.fps.length;
            wK.fps.forEach(((wK, iK) => {
              if (null === wK) return;
              const VK = Math.max(1, Math.min(wK, tK) / tK * pK);
              KK.fillStyle = wK < aK ? AK.lowFps : AK.fps, KK.fillRect(iK * XK, pK - VK, Math.max(1, XK), VK)
            }))
          }(KK, CK, wK, iK, DK, {
            fps: uK(pK, "--brv-fps"),
            lowFps: uK(pK, "--brv-low-fps")
          })
        }), [CK, DK]),
        MK = (0, pK.useMemo)((() => {
          if (0 === IK || !aK.inputRecorded) return null;
          const KK = function(KK, wK, iK) {
            const pK = Math.max(1, wK.durationMs) / iK,
              aK = new Array(iK).fill(0),
              AK = new Array(iK).fill(0);
            for (const XK of KK) {
              if (!XK.down || !wK.contains(XK.atMs)) continue;
              const KK = Math.min(iK - 1, Math.floor(wK.toPosition(XK.atMs) / pK));
              aK[KK]++, rK(XK) && AK[KK]++
            }
            return {
              presses: aK,
              unbound: AK
            }
          }(aK.keys, vK, Math.max(1, Math.round(IK)));
          return (wK, iK, pK, aK) => {
            ! function(KK, wK, iK, pK, aK) {
              KK.clearRect(0, 0, iK, pK);
              const AK = iK / wK.presses.length;
              wK.presses.forEach(((iK, XK) => {
                if (0 === iK) return;
                const VK = wK.unbound[XK] > 0;
                KK.globalAlpha = VK ? 1 : Math.min(1, .35 + .15 * iK), KK.fillStyle = VK ? aK.unbound : aK.presses, KK.fillRect(XK * AK, 0, Math.max(VK ? 2 : 1, AK), pK)
              })), KK.globalAlpha = 1
            }(wK, KK, iK, pK, {
              presses: uK(aK, "--brv-key-press"),
              unbound: uK(aK, "--brv-key-unbound")
            })
          }
        }), [aK, vK, IK]),
        OK = (0, pK.useMemo)((() => function(KK) {
          const wK = [];
          for (const pK of KK) {
            var iK;
            if (!rK(pK)) continue;
            let KK = wK.at(-1);
            (void 0 === KK || pK.atMs - KK.endMs > VK) && (KK = {
              startMs: pK.atMs,
              endMs: pK.atMs,
              counts: new Map
            }, wK.push(KK)), KK.endMs = pK.atMs, KK.counts.set(pK.code, (null !== (iK = KK.counts.get(pK.code)) && void 0 !== iK ? iK : 0) + 1)
          }
          return wK.map((KK => {
            let {
              startMs: wK,
              endMs: iK,
              counts: pK
            } = KK;
            return {
              startMs: wK,
              endMs: iK,
              keys: [...pK].sort(UK)
            }
          }))
        }(aK.keys.filter((KK => vK.contains(KK.atMs))))), [aK.keys, vK]),
        dK = KK => vK.toPosition(KK) / bK * 100,
        fK = KK => dK(KK) / 100 * IK,
        eK = KK => {
          const wK = gK.current.getBoundingClientRect();
          return {
            px: KK - wK.left,
            positionMs: Math.max(0, Math.min(wK.width, KK - wK.left)) / wK.width * bK
          }
        },
        oK = null === HK || 0 === IK ? null : {
          px: HK,
          positionMs: Math.max(0, Math.min(IK, HK)) / IK * bK
        },
        FK = null === oK || null === CK ? null : function(KK, wK) {
          const iK = Math.max(0, Math.min(KK.fps.length - 1, Math.floor(wK / KK.bucketMs))),
            pK = KK.fps[iK];
          return null === pK ? null : Math.round(pK)
        }(CK, oK.positionMs),
        ZK = null !== oK && QK.some((KK => oK.px >= fK(KK.startMs) && oK.px < fK(KK.endMs))),
        xK = null === oK ? void 0 : AK.find((KK => {
          var wK;
          return oK.px >= fK(KK.atMs) - cK && oK.px <= fK(null !== (wK = KK.endMs) && void 0 !== wK ? wK : KK.atMs) + cK
        })),
        yK = null === oK ? void 0 : OK.find((KK => oK.px >= fK(KK.startMs) - cK && oK.px <= fK(KK.endMs) + cK));
      return (0, RK.jsxs)("div", {
        ref: gK,
        className: aK.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: KK => {
          KK.currentTarget.setPointerCapture(KK.pointerId);
          const wK = eK(KK.clientX);
          hK(wK.px), NK.current = wK.positionMs
        },
        onPointerMove: KK => {
          const wK = eK(KK.clientX);
          hK(wK.px), null !== NK.current && (NK.current = wK.positionMs)
        },
        onPointerUp: KK => {
          null !== NK.current && (wK.seekToPosition(eK(KK.clientX).positionMs), NK.current = null)
        },
        onPointerCancel: () => {
          NK.current = null, hK(null)
        },
        onPointerLeave: () => {
          hK(null)
        },
        children: [(0, RK.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, RK.jsx)(qK, {
            draw: JK,
            className: "brv-seekbar-canvas"
          }), XK.map((KK => {
            const wK = dK(KK.startMs);
            return (0, RK.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${wK}%`,
                width: dK(KK.endMs) - wK + "%"
              }
            }, KK.startMs)
          })), QK.map((KK => {
            const wK = dK(KK.startMs);
            return (0, RK.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${wK}%`,
                width: dK(KK.endMs) - wK + "%"
              }
            }, KK.startMs)
          })), (0, RK.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== oK && (0, RK.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: oK.px
            }
          })]
        }), aK.inputRecorded && (0, RK.jsx)(qK, {
          draw: MK,
          className: "brv-seekbar-input"
        }), (0, RK.jsx)("div", {
          className: "brv-seekbar-markers",
          children: AK.map(((KK, wK) => {
            var iK;
            const pK = dK(KK.atMs),
              aK = void 0 !== KK.endMs;
            return (0, RK.jsx)("div", {
              className: `brv-marker brv-marker-${KK.kind}${aK?" brv-marker-range":""}`,
              style: {
                left: `${pK}%`,
                width: aK ? dK(null !== (iK = KK.endMs) && void 0 !== iK ? iK : KK.atMs) - pK + "%" : void 0
              }
            }, wK)
          }))
        }), (0, RK.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== oK && (0, RK.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: oK.px
          },
          children: [PK(oK.positionMs), null !== FK && ` \xb7 ${WK.fps(FK)}`, void 0 !== xK && ` \xb7 ${YK(xK,WK)}`, ZK && ` \xb7 ${WK.videoGap}`, void 0 !== yK && ` \xb7 ${WK.unboundKeys((zK=yK.keys,zK.map((KK=>{let[wK,iK]=KK;return iK>1?`${sK(wK)} \xd7${iK}`:sK(wK)})).join(", ")))}`]
        })]
      });
      var zK
    }
    var IK = iK(7967),
      LK = iK(1496),
      HK = iK(7734),
      hK = iK(1988),
      NK = iK(1974),
      bK = iK(1884),
      CK = iK(10449),
      DK = iK(8914),
      JK = iK(8910);
    const MK = [.5, 1, 2, 4, 8, 16];
    var OK = iK(44317);

    function dK(KK) {
      const wK = KK.filter((KK => KK.endMs > KK.startMs)).sort(((KK, wK) => KK.startMs - wK.startMs)),
        iK = [];
      for (const pK of wK) {
        const KK = iK.at(-1);
        void 0 !== KK && pK.startMs <= KK.endMs ? KK.endMs = Math.max(KK.endMs, pK.endMs) : iK.push({
          ...pK
        })
      }
      return iK
    }
    class fK {
      constructor(KK) {
        this.bv = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.bv = dK(KK), this.positionStarts = [];
        let wK = 0;
        for (const iK of this.bv) this.positionStarts.push(wK), wK += iK.endMs - iK.startMs;
        this.durationMs = wK
      }
      get startMs() {
        var KK, wK;
        return null !== (KK = null === (wK = this.bv[0]) || void 0 === wK ? void 0 : wK.startMs) && void 0 !== KK ? KK : 0
      }
      get endMs() {
        var KK, wK;
        return null !== (KK = null === (wK = this.bv.at(-1)) || void 0 === wK ? void 0 : wK.endMs) && void 0 !== KK ? KK : 0
      }
      toPosition(KK) {
        for (let wK = 0; wK < this.bv.length; wK++) {
          const iK = this.bv[wK];
          if (KK < iK.endMs) return this.positionStarts[wK] + Math.max(0, KK - iK.startMs)
        }
        return this.durationMs
      }
      toTime(KK) {
        const wK = Math.max(0, Math.min(this.durationMs, KK));
        for (let iK = this.bv.length - 1; iK >= 0; iK--)
          if (wK >= this.positionStarts[iK]) return this.bv[iK].startMs + (wK - this.positionStarts[iK]);
        return this.startMs
      }
      contains(KK) {
        return this.bv.some((wK => KK >= wK.startMs && KK < wK.endMs))
      }
      nextPlayableTime(KK) {
        for (const wK of this.bv) {
          if (KK < wK.startMs) return wK.startMs;
          if (KK < wK.endMs) return KK
        }
        return null
      }
    }

    function eK(KK) {
      return [...KK].sort(((KK, wK) => KK.startMs - wK.startMs))
    }

    function oK(KK, wK) {
      let iK = 1 / 0,
        pK = -1 / 0;
      const aK = KK => {
        iK = Math.min(iK, KK), pK = Math.max(pK, KK)
      };
      for (const AK of [...KK.videoSegments, ...KK.telemetryChunks]) aK(AK.startMs), aK(AK.endMs);
      for (const AK of KK.domEvents) aK(wK.toEpoch(AK.timestamp));
      return iK < pK ? {
        startMs: iK,
        endMs: pK
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class FK {
      constructor(KK, wK) {
        this.wallNowMs = wK, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = KK, this.anchorWallMs = wK()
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
      timeAtWall(KK) {
        return this.playingState ? this.anchorTimeMs + (KK - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(KK) {
        this.anchorTimeMs = KK, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(KK) {
        this.reanchor(), this.speedState = KK
      }
      reanchor() {
        const KK = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(KK), this.anchorWallMs = KK
      }
    }
    const ZK = "bloxd-clock";
    class xK {
      constructor(KK) {
        this.samples = void 0, this.samples = [];
        for (const iK of KK) {
          var wK;
          const KK = iK.data;
          iK.type === OK.e.Custom && (null === KK || void 0 === KK ? void 0 : KK.tag) === ZK && "number" === typeof(null === (wK = KK.payload) || void 0 === wK ? void 0 : wK.epochMs) && this.samples.push({
            domMs: iK.timestamp,
            offsetMs: KK.payload.epochMs - iK.timestamp
          })
        }
        this.samples.sort(((KK, wK) => KK.domMs - wK.domMs))
      }
      toEpoch(KK) {
        return KK + this.offsetAtDom(KK)
      }
      toDom(KK) {
        return KK - this.offsetAtDom(KK)
      }
      offsetAtDom(KK) {
        var wK, iK;
        let pK = 0,
          aK = this.samples.length - 1;
        for (; pK < aK;) {
          const wK = Math.ceil((pK + aK) / 2);
          this.samples[wK].domMs <= KK ? pK = wK : aK = wK - 1
        }
        return null !== (wK = null === (iK = this.samples[pK]) || void 0 === iK ? void 0 : iK.offsetMs) && void 0 !== wK ? wK : 0
      }
    }
    const yK = new Set([OK.g.MouseMove, OK.g.MouseInteraction, OK.g.Scroll, OK.g.Input, OK.g.TouchMove, OK.g.Drag]),
      zK = "bloxd-active",
      SK = "player_death",
      mK = "error",
      TK = {
        $exception: "error",
        [mK]: "error",
        death: "death",
        [SK]: "death"
      };

    function GK(KK, wK, iK) {
      return function(KK, wK) {
        const iK = [];
        for (const pK of KK) {
          let KK = pK.startMs;
          for (const aK of wK) aK.endMs <= KK || aK.startMs >= pK.endMs || (aK.startMs > KK && iK.push({
            startMs: KK,
            endMs: aK.startMs
          }), KK = Math.max(KK, aK.endMs));
          KK < pK.endMs && iK.push({
            startMs: KK,
            endMs: pK.endMs
          })
        }
        return iK
      }(function(KK) {
        const wK = [];
        for (const iK of KK) {
          const KK = wK.at(-1);
          void 0 !== KK && iK.atMs - KK.endMs <= 5e3 ? KK.endMs = iK.atMs : wK.push({
            startMs: iK.atMs,
            endMs: iK.atMs
          })
        }
        return wK
      }(KK), dK([...wK, ...iK])).filter((KK => KK.endMs - KK.startMs >= 1e3))
    }

    function EK(KK) {
      var wK, iK, pK;
      return KK.type === OK.e.IncrementalSnapshot ? yK.has(null !== (iK = null === (pK = KK.data) || void 0 === pK ? void 0 : pK.source) && void 0 !== iK ? iK : -1) : KK.type === OK.e.Custom && (null === (wK = KK.data) || void 0 === wK ? void 0 : wK.tag) === zK
    }
    const kK = {
        [OK.i.MouseDown]: "mouse",
        [OK.i.TouchStart]: "touch"
      },
      lK = {
        [OK.i.MouseUp]: "mouse",
        [OK.i.TouchEnd]: "touch",
        [OK.i.TouchCancel]: "touch"
      };

    function nK(KK) {
      var wK, iK;
      const pK = KK.data;
      if (KK.type !== OK.e.IncrementalSnapshot || (null === pK || void 0 === pK ? void 0 : pK.source) !== OK.g.MouseInteraction) return null;
      const aK = kK[null !== (wK = pK.type) && void 0 !== wK ? wK : -1],
        AK = null !== aK && void 0 !== aK ? aK : lK[null !== (iK = pK.type) && void 0 !== iK ? iK : -1];
      return void 0 === AK ? null : {
        kind: 1 === pK.pointerType ? "touch" : AK,
        change: void 0 === aK ? -1 : 1
      }
    }

    function BK(KK) {
      var wK;
      return KK.type === OK.e.IncrementalSnapshot && (null === (wK = KK.data) || void 0 === wK ? void 0 : wK.source) === OK.g.Scroll
    }

    function Kw(KK, wK, iK) {
      const pK = [],
        aK = {},
        AK = (KK, wK) => {
          const iK = aK[KK];
          void 0 !== iK && (pK.push({
            startMs: iK.sinceMs,
            endMs: Math.min(wK, iK.sinceMs + 6e4)
          }), delete aK[KK])
        };
      let XK = 0;
      const VK = KK => {
        for (; XK < iK.length && iK[XK].startMs <= KK; XK++) AK("mouse", iK[XK].startMs), AK("touch", iK[XK].startMs)
      };
      for (const rK of KK) {
        const KK = wK.toEpoch(rK.timestamp);
        VK(KK);
        for (const wK of ["mouse", "touch"]) void 0 !== aK[wK] && KK - aK[wK].sinceMs > 6e4 && AK(wK, KK);
        if (BK(rK)) AK("touch", KK);
        else {
          const wK = nK(rK),
            iK = null === wK ? void 0 : aK[wK.kind];
          1 === (null === wK || void 0 === wK ? void 0 : wK.change) && void 0 === iK ? aK[wK.kind] = {
            count: 1,
            sinceMs: KK
          } : null !== wK && void 0 !== iK && (iK.count += wK.change, 0 === iK.count && AK(wK.kind, KK))
        }
        EK(rK) && pK.push({
          startMs: KK,
          endMs: KK
        })
      }
      return VK(1 / 0), AK("mouse", 1 / 0), AK("touch", 1 / 0), pK.sort(((KK, wK) => KK.startMs - wK.startMs))
    }

    function ww(KK, wK) {
      const iK = [];
      for (const XK of KK)
        if (XK.type === OK.e.Custom) {
          var pK;
          const KK = null === (pK = XK.data) || void 0 === pK ? void 0 : pK.tag,
            aK = void 0 === KK ? void 0 : TK[KK];
          void 0 !== aK && iK.push({
            kind: aK,
            atMs: wK.toEpoch(XK.timestamp)
          })
        } else if (XK.type === OK.e.Plugin) {
        var aK, AK;
        const KK = XK.data;
        "rrweb/console@1" !== (null === KK || void 0 === KK ? void 0 : KK.plugin) || "error" !== (null === (aK = KK.payload) || void 0 === aK ? void 0 : aK.level) && "assert" !== (null === (AK = KK.payload) || void 0 === AK ? void 0 : AK.level) || iK.push({
          kind: "error",
          atMs: wK.toEpoch(XK.timestamp)
        })
      }
      return iK
    }
    const iw = 3e6;
    class pw {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iw;
        this.fetchUrls = KK, this.onUrls = wK, this.wallNowMs = iK, this.refreshableAfterMs = pK, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = iK()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const KK = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        KK > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), KK) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(KK) {
        this.inFlight = !0;
        const wK = this.wallNowMs();
        this.lastRefreshWallMs = wK;
        let iK = !1;
        KK().then((KK => {
          this.destroyed || (this.urlsFetchedAtWallMs = wK, this.onUrls(KK))
        })).catch((KK => {
          console.error("Failed to refresh the replay's URLs.", KK), iK = !0
        })).finally((() => {
          this.inFlight = !1, iK && this.request()
        }))
      }
    }
    class aw {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iw;
        this.source = KK, this.description = wK, this.wallNowMs = iK, this.refreshableAfterMs = pK, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(KK) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const wK = this.wallNowMs();
        for (const iK of KK) this.entries.set(iK.sequence, {
          urls: iK,
          fetchedAtWallMs: wK
        })
      }
      get(KK) {
        const wK = this.getFresh(KK);
        return null !== wK ? wK : null === this.source || this.unavailable.has(KK) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(KK) {
        return null === this.getFresh(KK) && !this.unavailable.has(KK)
      }
      request(KK) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const wK = KK.filter((KK => this.needs(KK)));
        wK.length > 0 && this.fetch(this.source, wK.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(KK) {
        const wK = this.entries.get(KK);
        return void 0 === wK ? null : null === this.source || this.wallNowMs() - wK.fetchedAtWallMs < this.refreshableAfterMs ? wK.urls : null
      }
      fetch(KK, wK) {
        this.inFlight = !0;
        const iK = this.wallNowMs();
        KK.load(wK).then((KK => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const pK = new Set;
          for (const wK of KK) this.entries.set(wK.sequence, {
            urls: wK,
            fetchedAtWallMs: iK
          }), pK.add(wK.sequence);
          for (const iK of wK) pK.has(iK) || (console.warn(`Replay sequence ${iK} has no ${this.description}.`), this.unavailable.add(iK))
        })).catch((KK => {
          console.error(`Failed to fetch the replay's ${this.description}.`, KK), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Aw {
      constructor(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          XK = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : iw;
        this.load = wK, this.onLoaded = iK, this.onFailed = pK, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Xw([]), this.hidden = [], this.destroyed = !1, this.chunks = [...KK].sort(((KK, wK) => KK.startMs - wK.startMs)).map((KK => ({
          chunk: KK,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new aw(aK, "telemetry URLs", AK, XK), this.urls.reset(Qw(KK))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((KK => "loaded" === KK.status)).length
      }
      update(KK, wK, iK) {
        if (null === this.load || this.destroyed) return;
        const pK = wK.toPosition(KK),
          aK = wK.toTime(pK - 1e4),
          AK = wK.toTime(pK + 6e4 * Math.max(1, iK)),
          XK = wK.toTime(pK + 12e4 * Math.max(1, iK)),
          VK = this.chunks.filter((KK => "idle" === KK.status && KK.chunk.endMs >= aK && KK.chunk.startMs <= XK)).sort(((wK, iK) => Ww(KK, wK.chunk) - Ww(KK, iK.chunk)));
        this.urls.request(VK.flatMap((KK => {
          var wK;
          let {
            chunk: iK
          } = KK;
          return null !== (wK = iK.sequence) && void 0 !== wK ? wK : []
        })));
        for (const rK of VK) {
          if (this.loading >= 3) return;
          const KK = rK.chunk.startMs <= AK ? this.getUrl(rK.chunk) : null;
          null !== KK && this.startLoad(rK, KK, this.load)
        }
      }
      replaceUrls(KK) {
        this.urls.reset(Qw(KK));
        for (const wK of this.chunks) {
          const iK = KK.find((KK => KK.startMs === wK.chunk.startMs && KK.endMs === wK.chunk.endMs));
          void 0 !== iK && (wK.chunk = iK, "failed" === wK.status && (wK.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(KK) {
        var wK;
        if (void 0 === KK.sequence) return null !== (wK = KK.url) && void 0 !== wK ? wK : null;
        const iK = this.urls.get(KK.sequence);
        return "string" === typeof iK ? null : iK.url
      }
      startLoad(KK, wK, iK) {
        KK.status = "loading", KK.attempts++, this.loading++, iK(wK).then((wK => {
          this.destroyed || (KK.status = "loaded", KK.telemetry = wK, this.merge(), this.onLoaded())
        })).catch((wK => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${KK.chunk.startMs}-${KK.chunk.endMs}.`, wK), KK.status = KK.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const KK = function(KK) {
          const wK = [];
          let iK = !1;
          for (const pK of KK) {
            const KK = wK.at(-1);
            if (null === pK.telemetry) {
              iK = !1;
              continue
            }
            const aK = Vw(pK.telemetry, pK.chunk);
            void 0 !== KK && iK && pK.chunk.startMs <= KK.endMs + 1e3 ? (KK.telemetry.push(aK), KK.endMs = pK.chunk.endMs) : (wK.push({
              telemetry: [aK],
              endMs: pK.chunk.endMs
            }), iK = !0)
          }
          return wK.map((KK => ({
            telemetry: rw(Xw(KK.telemetry), KK.endMs),
            endMs: KK.endMs
          })))
        }(this.chunks);
        this.merged = Xw(KK.map((KK => KK.telemetry))), this.hidden = KK.flatMap((KK => function(KK, wK) {
          const iK = [];
          let pK = null;
          for (const {
              atMs: aK,
              event: AK
            }
            of KK.events) "hidden" === AK && null === pK ? pK = aK : "visible" === AK && null !== pK && (iK.push({
            startMs: pK,
            endMs: aK
          }), pK = null);
          return null !== pK && iK.push({
            startMs: pK,
            endMs: wK
          }), dK(iK)
        }(KK.telemetry, KK.endMs)))
      }
    }

    function Xw(KK) {
      return {
        inputRecorded: KK.some((KK => KK.keys.length > 0)),
        frames: KK.flatMap((KK => KK.frames)),
        states: KK.flatMap((KK => KK.states)),
        events: KK.flatMap((KK => KK.events)),
        actions: KK.flatMap((KK => KK.actions)),
        keys: KK.flatMap((KK => KK.keys))
      }
    }

    function Vw(KK, wK) {
      const {
        actions: iK
      } = KK;
      return !KK.inputRecorded || iK.length > 0 && iK[0].atMs <= wK.startMs + 1 ? KK : {
        ...KK,
        actions: [{
          atMs: wK.startMs,
          bits: 0
        }, ...iK]
      }
    }

    function rw(KK, wK) {
      const iK = KK.actions.at(-1);
      return void 0 === iK || 0 === iK.bits ? KK : {
        ...KK,
        actions: [...KK.actions, {
          atMs: wK,
          bits: 0
        }]
      }
    }

    function Qw(KK) {
      return KK.flatMap((KK => {
        let {
          sequence: wK,
          url: iK
        } = KK;
        return void 0 === wK || void 0 === iK ? [] : [{
          sequence: wK,
          url: iK
        }]
      }))
    }

    function Ww(KK, wK) {
      return KK < wK.startMs ? wK.startMs - KK : KK > wK.endMs ? 2 * (KK - wK.endMs) : 0
    }
    class Uw {
      constructor(KK, wK, iK, pK) {
        this.data = KK, this.domClock = wK, this.timeline = iK, this.options = pK, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Aw(KK.telemetryChunks, pK.loadTelemetryChunk, (() => {
          this.rebuild()
        }), pK.onTelemetryFailed, pK.telemetryUrls), this.rebuild()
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
      update(KK, wK) {
        this.telemetry.update(KK, this.timeline, wK)
      }
      replaceTelemetryUrls(KK) {
        this.telemetry.replaceUrls(KK)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(KK) {
        return this.telemetry.hiddenRanges.some(vw(KK))
      }
      isVideoGapAt(KK) {
        return this.videoGapRanges.some(vw(KK))
      }
      rebuild() {
        const KK = this.telemetry.telemetry,
          wK = this.telemetry.hiddenRanges;
        var iK, pK;
        this.videoGapRanges = GK(KK.frames, this.data.videoSegments, wK), null !== this.activity && (iK = this.activity.hidden, pK = wK, iK.length === pK.length && iK.every(((KK, wK) => KK.startMs === pK[wK].startMs && KK.endMs === pK[wK].endMs))) || (this.activity = {
          hidden: wK,
          bv: Kw(this.data.domEvents, this.domClock, wK)
        }), this.inactiveRangeList = function(KK, wK, iK, pK) {
          const aK = [...wK];
          if (KK.length > 0) {
            let wK = iK.startMs;
            for (const AK of [...KK, {
                startMs: iK.endMs,
                endMs: iK.endMs
              }]) {
              const KK = AK.startMs - 1e3;
              KK - wK >= pK && aK.push({
                startMs: wK,
                endMs: KK
              }), wK = Math.max(wK, AK.endMs)
            }
          }
          return dK(aK).filter((KK => KK.endMs - KK.startMs >= pK))
        }(this.activity.bv, wK, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(KK) {
          const {
            timeline: wK
          } = KK;
          return [...ww(KK.domEvents, KK.domClock), ...KK.telemetry.events.filter((KK => {
            let {
              event: wK
            } = KK;
            return "contextLost" === wK
          })).map((KK => {
            let {
              atMs: wK
            } = KK;
            return {
              kind: "graphicsCrash",
              atMs: wK
            }
          })), ...KK.hidden.map((KK => ({
            kind: "hidden",
            atMs: KK.startMs,
            endMs: KK.endMs
          }))), ...KK.extraMarkers].filter((KK => KK.atMs >= wK.startMs && KK.atMs <= wK.endMs && (wK.contains(KK.atMs) || wK.contains(KK.atMs - 1)))).sort(((KK, wK) => KK.atMs - wK.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: KK,
          extraMarkers: this.data.markers,
          hidden: wK,
          timeline: this.timeline
        })
      }
    }

    function vw(KK) {
      return wK => KK >= wK.startMs && KK < wK.endMs
    }
    class sw {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (KK, wK, iK) => {
            let {
              replayer: pK
            } = iK;
            this.record(KK), wK && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(pK)
            })))
          }
        }
      }
      settle(KK) {
        const wK = KK.iframe.contentDocument;
        if (null === wK || void 0 === wK || !wK.documentElement.classList.contains("rrweb-paused")) return;
        const iK = KK.getMetaData().startTime + KK.getCurrentTime();
        ! function(KK, wK, iK, pK) {
          for (const aK of KK) {
            const KK = aK.effect,
              AK = iK.get(wK.getId(KK.target)),
              XK = void 0 === AK ? 1 / 0 : pK - AK,
              VK = Math.min(Math.max(XK, Number(aK.currentTime)), Number(KK.getComputedTiming().endTime));
            Number.isFinite(VK) && (aK.currentTime = VK)
          }
        }(wK.getAnimations(), KK.getMirror(), this.addedAt, iK)
      }
      record(KK) {
        if (KK.type === OK.e.FullSnapshot) this.addedAt.clear();
        else if (KK.type === OK.e.IncrementalSnapshot && KK.data.source === OK.g.Mutation) {
          for (const {
              id: wK
            }
            of KK.data.removes) this.addedAt.delete(wK);
          for (const {
              node: wK
            }
            of KK.data.adds) this.addedAt.set(wK.id, KK.timestamp)
        }
      }
    }
    const jw = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      tw = new Set(["srcset", "imagesrcset"]),
      Rw = new Set(["to", "from", "by", "values"]),
      Pw = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      uw = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Yw = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      qw = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      gw = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Iw = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Lw = /^data:image\/(?!svg)/i,
      Hw = "about:invalid";

    function hw(KK, wK) {
      let {
        hosts: iK
      } = wK, pK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aK = KK.trim();
      if (/[\\\u0000-\u001f]/.test(aK)) return !1;
      if (!Iw.test(aK)) return !0;
      let AK;
      try {
        AK = new URL(aK.startsWith("//") ? `https:${aK}` : aK)
      } catch {
        return !1
      }
      return "data:" === AK.protocol ? pK ? "text/css" !== aK.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Lw.test(aK) : "blob:" === AK.protocol || ("http:" === AK.protocol || "https:" === AK.protocol) && iK.some((KK => AK.hostname === KK || AK.hostname.endsWith(`.${KK}`)))
    }

    function Nw(KK, wK) {
      return KK.replace(uw, (function(KK) {
        for (var iK = arguments.length, pK = new Array(iK > 1 ? iK - 1 : 0), aK = 1; aK < iK; aK++) pK[aK - 1] = arguments[aK];
        if (hw(pK.slice(0, 7).find((KK => "string" === typeof KK)), wK, !0)) return KK;
        const AK = KK.slice(0, 4).toLowerCase();
        return "url(" === AK ? `url("${Hw}")` : "@imp" === AK ? `@import "${Hw}"` : `"${Hw}"`
      }))
    }

    function bw(KK) {
      return gw.test(KK.replace(uw, '""'))
    }

    function Cw(KK) {
      let wK = "between";
      for (let iK = 0; iK < KK.length; iK++) {
        const pK = KK[iK];
        if ("/" === pK && "*" === KK[iK + 1]) {
          if (iK = KK.indexOf("*/", iK + 2), -1 === iK) return "open";
          iK++, wK = "between"
        } else if ('"' === pK || "'" === pK) {
          for (iK++; iK < KK.length && KK[iK] !== pK && !/[\n\r\f]/.test(KK[iK]); iK++) "\\" === KK[iK] && iK++;
          if (iK >= KK.length) return "open";
          wK = "token"
        } else "\\" === pK ? (iK++, wK = "token") : ";" === pK || "{" === pK || "}" === pK ? wK = "between" : /\s/.test(pK) || (wK = "token")
      }
      return wK
    }

    function Dw(KK, wK) {
      const iK = Nw(KK, wK);
      if (bw(iK) || "open" === Cw(iK)) return "";
      if (!iK.includes("\\")) return iK;
      const pK = function(KK) {
        return KK.replace(qw, ((KK, wK, iK) => void 0 !== wK ? String.fromCodePoint(Math.min(parseInt(wK, 16), 1114111)) : null !== iK && void 0 !== iK ? iK : ""))
      }(iK);
      return Nw(pK, wK) !== pK || bw(pK) ? "" : iK
    }

    function Jw(KK, wK) {
      const iK = Yw.test(KK) ? Dw(KK, wK) : KK;
      return iK.split("/* rr_split */").every((KK => "between" === Cw(KK))) ? iK : ""
    }

    function Mw(KK, wK, iK) {
      if ("string" === typeof wK) {
        const pK = KK.toLowerCase();
        if (Pw.has(pK)) return null;
        if (tw.has(pK)) return function(KK, wK) {
          return KK.split(",").every((KK => {
            const iK = KK.trim().split(/\s+/)[0];
            return void 0 === iK || "" === iK || hw(iK, wK)
          }))
        }(wK, iK) ? wK : null;
        if (Rw.has(pK)) {
          return wK.split(";").every((KK => hw(KK, iK))) ? Mw("", wK, iK) : null
        }
        return jw.has(pK) ? hw(wK, iK) ? wK : null : "_csstext" === pK ? Jw(wK, iK) : Yw.test(wK) ? Dw(wK, iK) : wK
      }
      if (Array.isArray(wK)) return wK.map((KK => Mw("", KK, iK)));
      if (null !== wK && "object" === typeof wK) {
        const pK = "style" === KK.toLowerCase(),
          aK = {};
        for (const [KK, XK] of Object.entries(wK)) aK[KK] = Mw(pK ? "" : KK, XK, iK);
        const {
          id: AK
        } = aK;
        if ("number" === typeof AK && iK.styleTextIds.has(AK))
          for (const KK of ["textContent", "value"]) {
            const wK = aK[KK];
            "string" === typeof wK && (aK[KK] = Jw(wK, iK))
          }
        return aK
      }
      return wK
    }

    function Ow(KK, wK) {
      const iK = (KK, pK) => {
        if (null === KK || "object" !== typeof KK) return;
        const aK = KK;
        if (wK(aK, pK), Array.isArray(aK.childNodes))
          for (const wK of aK.childNodes) iK(wK, aK.id)
      };
      for (const pK of KK) {
        const KK = pK.data;
        if (pK.type === OK.e.FullSnapshot) iK(null === KK || void 0 === KK ? void 0 : KK.node, null);
        else if (pK.type === OK.e.IncrementalSnapshot && Array.isArray(null === KK || void 0 === KK ? void 0 : KK.adds))
          for (const wK of KK.adds) iK(null === wK || void 0 === wK ? void 0 : wK.node, null === wK || void 0 === wK ? void 0 : wK.parentId)
      }
    }

    function dw(KK) {
      const wK = new Set,
        iK = [];
      Ow(KK, ((KK, pK) => {
        let {
          id: aK,
          tagName: AK
        } = KK;
        "number" === typeof aK && ("string" === typeof AK && "style" === AK.toLowerCase() && wK.add(aK), iK.push({
          id: aK,
          parentId: pK
        }))
      }));
      const pK = new Set;
      for (const {
          id: aK,
          parentId: AK
        }
        of iK) "number" === typeof AK && wK.has(AK) && pK.add(aK);
      return pK
    }
    const fw = {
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
      ew = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      ow = "(min-width: 0px)",
      Fw = "(not (min-width: 0px))",
      Zw = /@media\b[^{;]*/gi,
      xw = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      yw = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      zw = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Sw(KK) {
      const wK = KK.attributes,
        iK = null === wK || void 0 === wK ? void 0 : wK.rel,
        pK = null === wK || void 0 === wK ? void 0 : wK.href;
      return "link" === KK.tagName && "string" === typeof iK && iK.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof pK ? pK : null
    }

    function mw(KK) {
      const wK = new Map;
      Ow(KK, (KK => {
        const iK = Sw(KK);
        null !== iK && wK.set(KK.id, iK)
      }));
      const iK = new Map;
      for (const aK of KK) {
        const KK = aK.data;
        if (aK.type === OK.e.IncrementalSnapshot && (null === KK || void 0 === KK ? void 0 : KK.source) === OK.g.Mutation)
          for (const aK of null !== (pK = KK.attributes) && void 0 !== pK ? pK : []) {
            var pK;
            const KK = aK.attributes._cssText,
              AK = wK.get(aK.id);
            "string" !== typeof KK || void 0 === AK || iK.has(AK) || iK.set(AK, KK)
          }
      }
      return iK
    }

    function Tw(KK, wK, iK) {
      var pK;
      if ("string" === typeof KK) {
        if (!wK) return KK;
        const pK = function(KK) {
          return KK.replace(yw, "$1-webkit-mask-clip: $3; $2")
        }(KK);
        return null === iK.pointer ? pK : function(KK, wK) {
          return KK.replace(Zw, (KK => KK.replace(xw, ((KK, iK, pK) => {
            const aK = iK.toLowerCase(),
              AK = fw[wK][aK];
            if (void 0 === pK) return "none" === AK ? Fw : ow;
            const XK = pK.toLowerCase();
            return ew[aK].includes(XK) ? XK === AK ? ow : Fw : KK
          }))))
        }(pK, iK.pointer)
      }
      if (Array.isArray(KK)) {
        let wK = !1;
        const pK = KK.map((KK => {
          const pK = Tw(KK, !1, iK);
          return wK ||= pK !== KK, pK
        }));
        return wK ? pK : KK
      }
      if (null === KK || "object" !== typeof KK) return KK;
      const aK = function(KK, wK) {
          const iK = KK.attributes,
            pK = Sw(KK),
            aK = null !== pK && void 0 === (null === iK || void 0 === iK ? void 0 : iK._cssText) ? wK.sheets.get(pK) : void 0;
          return void 0 === aK ? KK : {
            ...KK,
            attributes: {
              ...iK,
              _cssText: aK
            }
          }
        }(KK, iK),
        {
          id: AK
        } = aK,
        XK = "number" === typeof AK && iK.styleTextIds.has(AK);
      let VK = null;
      for (const [rK, QK] of Object.entries(aK)) {
        const KK = Tw(QK, zw.has(rK) || XK && ("textContent" === rK || "value" === rK), iK);
        KK !== QK && (VK ??= {
          ...aK
        }, VK[rK] = KK)
      }
      return null !== (pK = VK) && void 0 !== pK ? pK : aK
    }
    const Gw = "brv-styles",
      Ew = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      kw = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Ew.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class lw {
      static create(KK, wK, iK, pK, aK, AK, XK, VK) {
        if (!wK.some((KK => KK.type === OK.e.FullSnapshot))) return null;
        const rK = function(KK, wK) {
          const iK = {
            sheets: mw(KK),
            styleTextIds: dw(KK),
            pointer: wK
          };
          return KK.map((KK => {
            if (KK.type !== OK.e.FullSnapshot && KK.type !== OK.e.IncrementalSnapshot) return KK;
            const wK = Tw(KK.data, !1, iK);
            return wK === KK.data ? KK : {
              ...KK,
              data: wK
            }
          }))
        }(function(KK, wK) {
          const iK = {
            hosts: wK,
            styleTextIds: dw(KK)
          };
          return KK.map((KK => KK.type === OK.e.Meta ? KK : {
            ...KK,
            data: Mw("data", KK.data, iK)
          }))
        }(wK, AK), iK);
        return new lw(KK, rK, pK, aK, XK, VK)
      }
      constructor(KK, wK, iK, pK, aK, AK) {
        var XK, VK, rK, QK;
        this.domClock = iK, this.canvasSelectors = pK, this.videoLayer = aK, this.replayer = void 0, this.pausedAnimations = new sw, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (XK = null === (VK = wK[0]) || void 0 === VK ? void 0 : VK.timestamp) && void 0 !== XK ? XK : 0, this.lastDomMs = null !== (rK = null === (QK = wK.at(-1)) || void 0 === QK ? void 0 : QK.timestamp) && void 0 !== rK ? rK : 0, this.replayer = new OK.j(wK, {
          root: KK,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Ew
        }), this.replayer.on("resize", (KK => {
          const {
            width: wK,
            height: iK
          } = KK;
          AK({
            width: wK,
            height: iK
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(KK, wK) {
        const iK = this.domOffsetAt(KK);
        wK ? this.replayer.play(iK) : this.replayer.pause(iK), this.lastDomCheckMs = performance.now()
      }
      update(KK, wK, iK) {
        iK - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = iK, this.placeVideoOverCanvas()), wK && iK - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = iK, this.checkDrift(KK))
      }
      setSpeed(KK) {
        this.replayer.setConfig({
          speed: KK
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(KK) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(KK)) - this.firstDomMs)
      }
      checkDrift(KK) {
        const wK = this.domOffsetAt(KK);
        wK >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - wK) > 400 && this.replayer.play(wK)
      }
      placeVideoOverCanvas() {
        const KK = this.replayer.iframe.contentDocument,
          wK = null === KK ? null : function(KK, wK) {
            for (const iK of wK) {
              const wK = KK.querySelector(iK);
              if (null !== wK) return wK
            }
            return null
          }(KK, this.canvasSelectors),
          iK = this.videoLayer.element;
        null !== wK ? (iK.previousSibling !== wK && wK.after(iK), iK.style.display = "", iK.style.left = `${wK.offsetLeft}px`, iK.style.top = `${wK.offsetTop}px`, iK.style.width = `${wK.offsetWidth}px`, iK.style.height = `${wK.offsetHeight}px`) : iK.style.display = "none"
      }
    }
    const nw = {
      width: 1280,
      height: 720
    };
    class Bw {
      constructor(KK, wK) {
        this.root = KK, this.onViewportChanged = wK, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", KK.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(KK)
      }
      setViewport(KK) {
        var wK;
        null === KK || KK.width <= 0 || KK.height <= 0 || KK.width === (null === (wK = this.viewport) || void 0 === wK ? void 0 : wK.width) && KK.height === this.viewport.height || (this.viewport = KK, this.element.style.width = `${KK.width}px`, this.element.style.height = `${KK.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var KK;
        const wK = null !== (KK = this.viewport) && void 0 !== KK ? KK : nw,
          iK = this.root.getBoundingClientRect(),
          pK = Math.min(iK.width / wK.width, iK.height / wK.height),
          aK = (iK.width - wK.width * pK) / 2,
          AK = (iK.height - wK.height * pK) / 2;
        this.element.style.transform = `translate(${aK}px, ${AK}px) scale(${pK})`
      }
    }
    class Ki {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iw;
        this.urls = void 0, this.urls = new aw(KK, "video URLs", wK, iK)
      }
      reset(KK) {
        this.urls.reset(KK.flatMap((KK => {
          var wK;
          return null !== (wK = function(KK) {
            return "url" in KK ? null === KK.url ? null : {
              sequence: KK.sequence,
              url: KK.url
            } : void 0 === KK.partUrls ? null : {
              sequence: KK.sequence,
              partUrls: KK.partUrls
            }
          }(KK)) && void 0 !== wK ? wK : []
        })))
      }
      get(KK) {
        return this.urls.get(KK)
      }
      update(KK, wK, iK) {
        this.urls.request(function(KK, wK, iK, pK) {
          return KK.filter((KK => KK.endMs > wK && KK.startMs < wK + iK && pK(KK.sequence))).map((KK => KK.sequence))
        }(KK, wK, 12e4 * Math.max(1, iK), (KK => this.urls.needs(KK))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function wi(KK, wK, iK) {
      const pK = [];
      let aK = KK.length,
        AK = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, KK.length)
      }, (() => (async () => {
        for (; AK < aK;) {
          const VK = AK++;
          try {
            pK[VK] = await wK(KK[VK], iK)
          } catch (XK) {
            if (iK.aborted) throw XK;
            console.warn(`Replay video part ${VK} failed to load; playing the parts before it.`, XK), aK = Math.min(aK, VK)
          }
        }
      })()))), pK.slice(0, aK)
    }

    function ii(KK) {
      const wK = [];
      let iK = 0;
      for (const WK of KK) wK.push(iK), iK += WK.byteLength;
      let pK = 0;
      const aK = iK => {
          for (; wK[pK] > iK;) pK--;
          for (; pK + 1 < wK.length && wK[pK + 1] <= iK;) pK++;
          return KK[pK][iK - wK[pK]]
        },
        AK = KK => aK(KK) * 2 ** 24 + 65536 * aK(KK + 1) + 256 * aK(KK + 2) + aK(KK + 3);
      let XK = 0,
        VK = !1,
        rK = !1,
        QK = 0;
      for (; XK + 8 <= iK;) {
        const KK = String.fromCharCode(aK(XK + 4), aK(XK + 5), aK(XK + 6), aK(XK + 7));
        let wK = AK(XK);
        if (1 === wK) {
          if (XK + 16 > iK) break;
          wK = AK(XK + 8) * 2 ** 32 + AK(XK + 12)
        } else 0 === wK && (wK = iK - XK);
        if (wK < 8 || XK + wK > iK) break;
        XK += wK, "moov" === KK ? VK = !0 : "moof" === KK ? rK = !0 : "mdat" === KK && rK ? (rK = !1, QK = XK) : !rK && QK > 0 && (QK = XK)
      }
      return VK && QK > 0 ? QK : null
    }
    async function ai(KK, wK) {
      const iK = await fetch(KK, {
        signal: wK
      });
      if (!iK.ok) throw new Error(`HTTP ${iK.status}`);
      return iK.arrayBuffer()
    }
    class Ai {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ai,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = KK, this.capacity = wK, this.blobs = new Map
      }
      get(KK, wK) {
        const iK = Xi(KK, wK),
          pK = this.blobs.get(iK);
        return void 0 === pK ? null : (this.remember(iK, pK), pK)
      }
      async load(KK, wK, iK) {
        const pK = await wi(wK, this.fetchPart, iK),
          aK = function(KK) {
            const wK = KK.map((KK => new Uint8Array(KK))),
              iK = ii(wK);
            return null === iK ? null : new Blob(function(KK, wK) {
              const iK = [];
              let pK = wK;
              for (const aK of KK) {
                if (pK <= 0) break;
                iK.push(aK.byteLength <= pK ? aK : aK.subarray(0, pK)), pK -= aK.byteLength
              }
              return iK
            }(wK, iK), {
              type: "video/mp4"
            })
          }(pK);
        return null !== aK && pK.length === wK.length && this.remember(Xi(KK, wK.length), aK), aK
      }
      remember(KK, wK) {
        this.blobs.delete(KK), this.blobs.set(KK, wK), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Xi(KK, wK) {
      return `${KK}/${wK}`
    }

    function Vi(KK) {
      const wK = function(KK) {
        return KK.map(((wK, iK) => {
          const pK = KK[iK + 1];
          return void 0 === pK ? wK.endMs : Math.min(wK.endMs, pK.startMs)
        }))
      }(KK);
      return KK.map(((KK, iK) => ({
        ...KK,
        endMs: wK[iK]
      }))).filter((KK => KK.endMs > KK.startMs))
    }

    function ri(KK, wK) {
      let iK = 0,
        pK = KK.length - 1;
      for (; iK <= pK;) {
        const aK = iK + pK >> 1,
          AK = KK[aK];
        if (wK < AK.startMs) pK = aK - 1;
        else {
          if (!(wK >= AK.endMs)) return AK;
          iK = aK + 1
        }
      }
      return null
    }

    function Qi(KK, wK) {
      return (wK - KK.startMs) / 1e3
    }

    function Wi(KK) {
      return Math.max(.4, .1 * KK)
    }

    function Ui(KK) {
      return Math.max(.0625, Math.min(16, KK))
    }
    class vi {
      constructor(KK, wK, iK, pK, aK, AK, XK) {
        this.still = wK, this.clock = iK, this.frameDurationS = pK, this.wallNowMs = aK, this.onLoadFailed = XK, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ai, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Vi(KK), this.segmentUrls = new Ki(AK), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(KK) {
        var wK, iK;
        const pK = null !== (wK = null !== (iK = ri(this.segments, KK)) && void 0 !== iK ? iK : this.segments.find((wK => wK.startMs > KK))) && void 0 !== wK ? wK : this.segments.at(-1);
        return void 0 === pK ? null : {
          width: pK.width,
          height: pK.height
        }
      }
      failedAt(KK) {
        const wK = ri(this.segments, KK);
        return null !== wK && this.failed.has(wK.sequence)
      }
      replaceSegments(KK, wK) {
        for (const iK of this.slots.values()) this.release(iK);
        this.slots.clear(), this.failed.clear(), this.segments = Vi(KK), this.segmentUrls.reset(this.segments), this.still = wK
      }
      update(KK) {
        var wK, iK;
        this.segmentUrls.update(this.segments, KK, this.clock.speed);
        const pK = ri(this.segments, KK),
          aK = function(KK, wK) {
            const iK = KK.find((KK => KK.startMs > wK));
            return void 0 === iK ? null : iK.startMs - wK <= ("parts" in iK ? 15e3 : 8e3) ? iK : null
          }(this.segments, KK);
        this.evictExcept([pK, aK, null !== (wK = null === (iK = this.shown) || void 0 === iK ? void 0 : iK.segment) && void 0 !== wK ? wK : null]), null !== aK && this.getSlot(aK), this.showStill(null === pK ? function(KK, wK, iK) {
          if (null === wK) return null;
          const pK = KK.at(-1);
          return void 0 === pK ? iK >= wK.atMs - 1e4 ? wK : null : iK >= pK.endMs && Math.abs(wK.atMs - pK.endMs) <= 1e4 ? wK : null
        }(this.segments, this.still, KK) : null);
        const AK = null === pK ? null : this.getSlot(pK);
        if (null !== AK) {
          this.sync(AK, Qi(AK.segment, KK)), AK.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !AK.video.seeking && this.show(AK);
          for (const KK of this.slots.values()) KK === AK || KK.video.paused || KK.video.pause()
        } else {
          null === pK && this.show(null);
          for (const KK of this.slots.values()) KK.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: KK,
          sumAbsDriftMs: wK,
          maxAbsDriftMs: iK,
          withinOneFrame: pK,
          seeks: aK
        } = this.stats;
        return {
          frames: KK,
          meanAbsDriftMs: 0 === KK ? 0 : wK / KK,
          maxAbsDriftMs: iK,
          withinOneFrame: 0 === KK ? 1 : pK / KK,
          seeks: aK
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
        for (const KK of this.slots.values()) this.release(KK);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(KK, wK) {
        const {
          video: iK
        } = KK;
        if (iK.seeking) return;
        const {
          playing: pK,
          speed: aK
        } = this.clock, AK = pK && aK < 16, XK = function(KK) {
          let {
            targetS: wK,
            currentS: iK,
            playing: pK,
            speed: aK,
            frameDurationS: AK
          } = KK;
          const XK = iK - wK;
          if (!pK) return Math.abs(XK) > AK / 2 ? {
            kind: "seek",
            mediaTimeS: wK
          } : {
            kind: "none"
          };
          if (Math.abs(XK) > Wi(aK)) return {
            kind: "seek",
            mediaTimeS: wK
          };
          if (Math.abs(XK) < AK / 4) return {
            kind: "rate",
            playbackRate: Ui(aK)
          };
          const VK = aK - XK / .5;
          return {
            kind: "rate",
            playbackRate: Ui(Math.max(.5 * aK, Math.min(1.5 * aK, VK)))
          }
        }({
          targetS: wK,
          currentS: iK.currentTime,
          playing: AK,
          speed: aK,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === XK.kind) {
          const wK = this.seekLatencyS * aK,
            VK = pK ? AK ? Math.min(wK, Wi(aK) / 2) : wK : 0;
          KK.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, AK && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), iK.currentTime = Math.max(0, XK.mediaTimeS + VK)
        } else "rate" === XK.kind && Math.abs(iK.playbackRate - XK.playbackRate) > .001 && (iK.playbackRate = XK.playbackRate);
        AK && iK.paused && iK.currentTime < iK.duration ? (iK.playbackRate = Ui(aK), iK.play().catch((KK => {
          console.warn("Replay video refused to play.", KK)
        }))) : AK || iK.paused || iK.pause()
      }
      getSlot(KK) {
        const wK = this.slots.get(KK.sequence);
        if (void 0 !== wK) return wK;
        const iK = "parts" in KK ? this.blobs.get(KK.sequence, KK.parts) : null,
          pK = null === iK ? this.segmentUrls.get(KK.sequence) : null;
        if ("pending" === pK) return null;
        if ("failed" === pK) return this.failed.has(KK.sequence) || (console.error(`Replay video segment ${KK.sequence} has no URLs to load.`), this.markFailed(KK)), null;
        const aK = document.createElement("video");
        aK.className = "brv-video", aK.muted = !0, aK.playsInline = !0, aK.preload = "auto", aK.disablePictureInPicture = !0;
        const AK = {
          segment: KK,
          video: aK,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== iK ? this.playBlob(AK, iK) : null !== pK && ("url" in pK ? aK.src = pK.url : this.loadParts(AK, pK.partUrls)), aK.addEventListener("seeked", (() => {
          if (null !== AK.seekStartedWallMs) {
            const KK = (this.wallNowMs() - AK.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, KK), AK.seekStartedWallMs = null
          }
        })), aK.addEventListener("loadeddata", (() => {
          this.slots.get(KK.sequence) === AK && this.failed.delete(KK.sequence)
        })), aK.addEventListener("error", (() => {
          this.slots.get(KK.sequence) === AK && (console.error(`Replay video segment ${KK.sequence} failed to load.`, aK.error), this.markFailed(KK))
        })), this.watchFrames(AK), this.element.appendChild(aK), this.slots.set(KK.sequence, AK), AK
      }
      loadParts(KK, wK) {
        this.blobs.load(KK.segment.sequence, wK, KK.abort.signal).then((wK => {
          if (this.slots.get(KK.segment.sequence) === KK) return null === wK ? (console.error(`Replay video segment ${KK.segment.sequence} has no playable parts.`), void this.markFailed(KK.segment)) : void this.playBlob(KK, wK)
        }), (wK => {
          this.slots.get(KK.segment.sequence) === KK && (console.error(`Replay video segment ${KK.segment.sequence} failed to load.`, wK), this.markFailed(KK.segment))
        }))
      }
      playBlob(KK, wK) {
        KK.objectUrl = URL.createObjectURL(wK), KK.video.src = KK.objectUrl
      }
      markFailed(KK) {
        this.failed.add(KK.sequence), this.onLoadFailed()
      }
      showStill(KK) {
        const wK = null !== KK && KK.url !== this.failedStillUrl ? KK : null;
        null !== wK && this.stillImage.getAttribute("src") !== wK.url && (this.stillImage.src = wK.url);
        const iK = null !== wK && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        iK !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", iK), this.stillShown = iK)
      }
      show(KK) {
        var wK;
        this.shown !== KK && (null === (wK = this.shown) || void 0 === wK || wK.video.classList.remove("brv-video-shown"), null === KK || void 0 === KK || KK.video.classList.add("brv-video-shown"), this.shown = KK)
      }
      evictExcept(KK) {
        for (const [wK, iK] of this.slots) KK.includes(iK.segment) || (this.release(iK), this.slots.delete(wK))
      }
      release(KK) {
        this.shown === KK && (this.shown = null), KK.abort.abort(), KK.video.pause(), KK.video.removeAttribute("src"), KK.video.load(), KK.video.remove(), null !== KK.objectUrl && URL.revokeObjectURL(KK.objectUrl)
      }
      watchFrames(KK) {
        const {
          video: wK
        } = KK;
        if ("function" !== typeof wK.requestVideoFrameCallback) return;
        const iK = (pK, aK) => {
          if (!this.slots.has(KK.segment.sequence)) return;
          const AK = wK.ownerDocument.defaultView,
            XK = null === AK ? 0 : AK.performance.timeOrigin - performance.timeOrigin,
            VK = Qi(KK.segment, this.clock.timeAtWall(aK.expectedDisplayTime + XK)),
            rK = this.lastPresented,
            QK = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== rK && rK.slot === KK && QK && this.clock.playing && aK.mediaTime > rK.mediaTimeS) {
            const KK = Math.abs(function(KK, wK, iK) {
              return iK < KK ? 1e3 * (iK - KK) : 1e3 * Math.max(0, iK - wK)
            }(rK.mediaTimeS, aK.mediaTime, rK.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += KK, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, KK), KK <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: KK,
            mediaTimeS: aK.mediaTime,
            clockMediaTimeS: VK
          }, wK.requestVideoFrameCallback(iK)
        };
        wK.requestVideoFrameCallback(iK)
      }
    }
    const si = 1 / 30,
      ji = ["#noa-canvas", "#noa-container"];
    class ti {
      constructor(KK, wK) {
        var iK, pK, aK, AK, XK, VK, rK, QK;
        let WK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.wv = () => {
          this.frame = requestAnimationFrame(this.wv);
          const KK = performance.now();
          this.applySkips();
          const wK = this.clock.timeMs();
          this.annotations.update(wK, this.clock.speed), this.videoLayer.update(wK), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(wK)) : this.domLayer.update(wK, this.clock.playing, KK);
          const iK = this.getState();
          (null === this.lastState || function(KK, wK) {
            return Object.keys(KK).some((iK => "positionMs" === iK ? Math.floor(KK.positionMs / 1e3) !== Math.floor(wK.positionMs / 1e3) : KK[iK] !== wK[iK]))
          }(iK, this.lastState)) && this.emitState(iK)
        };
        const UK = () => performance.now();
        this.lowFps = null !== (iK = WK.lowFps) && void 0 !== iK ? iK : 25;
        const vK = new xK(wK.domEvents);
        this.timeline = new fK(wK.windows.length > 0 ? wK.windows : [oK(wK, vK)]), this.chapters = [...wK.chapters].sort(((KK, wK) => KK.startMs - wK.startMs)), this.annotations = new Uw(wK, vK, this.timeline, {
          inactivityThresholdMs: null !== (pK = WK.inactivityThresholdMs) && void 0 !== pK ? pK : 1e4,
          loadTelemetryChunk: null !== (aK = WK.loadTelemetryChunk) && void 0 !== aK ? aK : null,
          telemetryUrls: null !== (AK = WK.telemetryUrls) && void 0 !== AK ? AK : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new pw(null !== (XK = WK.refreshUrls) && void 0 !== XK ? XK : null, (KK => {
          this.videoLayer.replaceSegments(eK(KK.videoSegments), KK.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(KK.telemetryChunks)
        })), this.clock = new FK(this.timeline.startMs, UK), this.stage = new Bw(KK, (() => {
          var KK;
          null === (KK = this.domLayer) || void 0 === KK || KK.invalidateCanvasRect()
        })), this.videoLayer = new vi(eK(wK.videoSegments), wK.still, this.clock, si, UK, null !== (VK = WK.segmentUrls) && void 0 !== VK ? VK : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = lw.create(this.stage.element, wK.domEvents, wK.recordedPointer, vK, null !== (rK = WK.canvasSelectors) && void 0 !== rK ? rK : ji, null !== (QK = WK.resourceHosts) && void 0 !== QK ? QK : [], this.videoLayer, (KK => {
          this.stage.setViewport(KK)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.wv()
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
      subscribe(KK) {
        return this.listeners.add(KK), KK(this.getState()), () => {
          this.listeners.delete(KK)
        }
      }
      getState() {
        const KK = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(KK),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(KK),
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
      seekToPosition(KK) {
        this.seekToTime(this.timeline.toTime(KK))
      }
      seekBy(KK) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + KK)
      }
      stepFrame(KK) {
        this.clock.pause(), this.seekBy(KK * si * 1e3)
      }
      setSpeed(KK) {
        var wK;
        this.clock.setSpeed(KK), null === (wK = this.domLayer) || void 0 === wK || wK.setSpeed(KK), this.emit()
      }
      setSkipInactive(KK) {
        this.skipInactive = KK, this.emit()
      }
      goToChapter(KK) {
        const wK = this.clock.timeMs(),
          iK = 1 === KK ? this.chapters.find((KK => KK.startMs > wK + 500)) : this.chapters.findLast((KK => KK.startMs < wK - 2e3));
        void 0 !== iK && this.seekToTime(iK.startMs)
      }
      destroy() {
        var KK;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (KK = this.domLayer) || void 0 === KK || KK.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(KK) {
        return this.annotations.isHiddenAt(KK) ? "tabHidden" : this.videoLayer.failedAt(KK) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(KK) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var KK;
        if (!this.clock.playing) return;
        const wK = this.clock.timeMs(),
          iK = this.timeline.nextPlayableTime(wK);
        if (null === iK) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const pK = this.skipInactive ? this.annotations.inactiveRanges.find((KK => iK >= KK.startMs && iK < KK.endMs - 500)) : void 0,
          aK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.endMs) && void 0 !== KK ? KK : iK;
        aK !== wK && this.seekToTime(aK)
      }
      seekToTime(KK) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, KK))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var KK;
        null === (KK = this.domLayer) || void 0 === KK || KK.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(KK) {
        this.lastState = KK;
        for (const wK of this.listeners) wK(KK)
      }
    }
    const Ri = 2500,
      ci = 5;

    function Pi(KK) {
      let {
        label: wK,
        held: iK,
        wide: pK = !1
      } = KK;
      return (0, RK.jsx)("span", {
        className: `brv-key${iK?" brv-key-held":""}${pK?" brv-key-wide":""}`,
        children: wK
      })
    }
    const ui = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Yi(KK) {
      const [wK, iK] = (0, pK.useState)({
        bits: 0,
        presses: []
      });
      return (0, pK.useEffect)((() => {
        let wK = 0,
          pK = "";
        const aK = () => {
          wK = requestAnimationFrame(aK);
          const AK = KK.timeline.toTime(KK.getPositionMs()),
            {
              actions: XK,
              keys: VK
            } = KK.input,
            vK = function(KK, wK) {
              const iK = QK(KK, wK);
              return iK < 0 ? 0 : KK[iK].bits
            }(XK, AK),
            sK = function(KK, wK, iK, pK) {
              const aK = Math.floor(wK / iK) * iK,
                AK = new Map;
              for (let XK = QK(KK, aK + iK); XK >= 0 && KK[XK].atMs >= aK; XK--) {
                const wK = KK[XK];
                if (!wK.down || !wK.inPlay || wK.atMs === aK + iK) continue;
                const pK = {
                    code: wK.code,
                    unbound: rK(wK)
                  },
                  VK = WK(pK),
                  QK = AK.get(VK);
                void 0 === QK ? AK.set(VK, {
                  key: pK,
                  presses: 1
                }) : QK.presses++
              }
              return [...AK].sort(((KK, wK) => UK([KK[0], KK[1].presses], [wK[0], wK[1].presses]))).slice(0, pK).map((KK => {
                let [, {
                  key: wK
                }] = KK;
                return wK
              }))
            }(VK, AK, Ri, ci),
            jK = `${vK};${sK.map((KK=>WK(KK))).join(",")}`;
          jK !== pK && (pK = jK, iK({
            bits: vK,
            presses: sK
          }))
        };
        return aK(), () => {
          cancelAnimationFrame(wK)
        }
      }), [KK]), wK
    }

    function qi(KK) {
      let {
        controller: wK,
        labels: iK
      } = KK;
      const {
        bits: pK,
        presses: aK
      } = Yi(wK), AK = KK => function(KK, wK) {
        return 0 !== (KK & 1 << XK.indexOf(wK))
      }(pK, KK);
      return (0, RK.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, RK.jsx)("div", {
          className: "brv-input-slot",
          children: aK.map((KK => {
            const wK = sK(KK.code);
            return (0, RK.jsx)("span", {
              className: KK.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: KK.unbound ? iK.unboundKey(wK) : wK
            }, WK(KK))
          }))
        }), (0, RK.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, RK.jsxs)("div", {
            className: "brv-keys",
            children: [(0, RK.jsx)("div", {
              className: "brv-keys-row",
              children: (0, RK.jsx)(Pi, {
                label: "W",
                held: AK("forward")
              })
            }), (0, RK.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RK.jsx)(Pi, {
                label: "A",
                held: AK("left")
              }), (0, RK.jsx)(Pi, {
                label: "S",
                held: AK("backward")
              }), (0, RK.jsx)(Pi, {
                label: "D",
                held: AK("right")
              })]
            }), (0, RK.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, RK.jsx)(Pi, {
                label: "Shift",
                held: AK("sprint")
              }), (0, RK.jsx)(Pi, {
                label: "Ctrl",
                held: AK("crouch")
              }), (0, RK.jsx)(Pi, {
                label: "Space",
                held: AK("jump"),
                wide: !0
              })]
            })]
          }), (0, RK.jsx)("div", {
            className: "brv-mouse",
            children: ui.map((KK => {
              let {
                action: wK,
                className: iK
              } = KK;
              return (0, RK.jsx)("span", {
                className: `${iK}${AK(wK)?" brv-key-held":""}`
              }, wK)
            }))
          })]
        })]
      })
    }
    const gi = {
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
      fps: KK => `${KK} FPS`,
      keys: "Keys",
      unboundKey: KK => `${KK} does nothing here`,
      unboundKeys: KK => `${KK} did nothing`
    };

    function Ii(KK) {
      let {
        path: wK
      } = KK;
      return (0, RK.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, RK.jsx)("path", {
          d: wK
        })
      })
    }
    const Li = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Hi(KK) {
      let {
        label: wK,
        onClick: iK,
        children: pK
      } = KK;
      return (0, RK.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: wK,
        "aria-label": wK,
        onClick: iK,
        children: pK
      })
    }

    function Ni(KK) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === KK ? document.exitFullscreen() : KK.requestFullscreen()).catch((KK => {
        console.warn("Couldn't toggle fullscreen.", KK)
      }))
    }

    function bi(KK) {
      let {
        data: wK,
        className: iK,
        autoPlay: aK = !1,
        options: AK,
        labels: XK = gi,
        onController: VK
      } = KK;
      const rK = (0, pK.useRef)(null),
        QK = (0, pK.useRef)(null),
        WK = (0, pK.useRef)(AK);
      WK.current = AK;
      const UK = (0, pK.useRef)(aK);
      UK.current = aK;
      const vK = (0, pK.useRef)(VK);
      vK.current = VK;
      const [sK, jK] = (0, pK.useState)(null), [tK, cK] = (0, pK.useState)(null), [uK, YK] = (0, pK.useState)(!0), qK = () => {
        YK((KK => !KK))
      };
      (0, pK.useEffect)((() => {
        var KK;
        ! function(KK) {
          if (null !== KK.getElementById(Gw)) return;
          const wK = KK.createElement("style");
          wK.id = Gw, wK.textContent = kw, KK.head.appendChild(wK)
        }(document);
        const iK = new ti(rK.current, wK, WK.current),
          pK = iK.subscribe(cK);
        return jK(iK), null === (KK = vK.current) || void 0 === KK || KK.call(vK, iK), UK.current && iK.play(), QK.current.focus({
          preventScroll: !0
        }), () => {
          var KK;
          pK(), iK.destroy(), null === (KK = vK.current) || void 0 === KK || KK.call(vK, null)
        }
      }), [wK]);
      const IK = null !== sK && sK.input.inputRecorded,
        LK = null === sK || null === tK ? void 0 : sK.chapters.findLast((KK => sK.timeline.toPosition(KK.startMs) <= tK.positionMs));
      return (0, RK.jsxs)("div", {
        ref: QK,
        className: void 0 === iK ? "brv-player" : `brv-player ${iK}`,
        tabIndex: 0,
        onKeyDown: KK => {
          if (KK.target instanceof HTMLSelectElement) return;
          if (" " === KK.key && KK.target !== KK.currentTarget && KK.target instanceof HTMLButtonElement) return;
          const wK = function(KK) {
            let {
              key: wK,
              shiftKey: iK,
              ctrlKey: pK,
              metaKey: aK,
              altKey: AK
            } = KK;
            if (pK || aK || AK) return null;
            const XK = Number(wK) - 1;
            if (/^[1-9]$/.test(wK) && XK < MK.length) return {
              type: "setSpeed",
              speed: MK[XK]
            };
            switch (wK.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: iK ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: iK ? 1e3 : 5e3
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
                  type: "chapter", direction: iK ? -1 : 1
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
          }(KK);
          null !== wK && null !== sK && null !== tK && (KK.preventDefault(), function(KK, wK, iK, pK) {
            switch (wK.type) {
              case "togglePlay":
                KK.togglePlay();
                break;
              case "seekBy":
                KK.seekBy(wK.deltaMs);
                break;
              case "stepFrame":
                KK.stepFrame(wK.direction);
                break;
              case "setSpeed":
                KK.setSpeed(wK.speed);
                break;
              case "chapter":
                KK.goToChapter(wK.direction);
                break;
              case "toggleSkipInactive":
                KK.setSkipInactive(!iK.skipInactive);
                break;
              case "toggleFullscreen":
                Ni(pK.root);
                break;
              case "toggleKeys":
                pK.toggleKeys()
            }
          }(sK, wK, tK, {
            root: KK.currentTarget,
            toggleKeys: qK
          }))
        },
        children: [(0, RK.jsxs)("div", {
          ref: rK,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === sK || void 0 === sK || sK.togglePlay()
          },
          children: [null !== tK && null !== tK.notice && (0, RK.jsx)("div", {
            className: "brv-overlay",
            children: XK[tK.notice]
          }), null !== sK && uK && IK && (0, RK.jsx)(qi, {
            controller: sK,
            labels: XK
          })]
        }), null !== sK && null !== tK && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)(gK, {
            controller: sK,
            frames: sK.frames,
            input: sK.input,
            markers: sK.markers,
            inactiveRanges: sK.inactiveRanges,
            videoGaps: sK.videoGaps,
            labels: XK
          }), sK.chapters.length > 1 && (0, RK.jsx)("div", {
            className: "brv-chapters",
            children: sK.chapters.map((KK => (0, RK.jsxs)("button", {
              type: "button",
              className: KK === LK ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                sK.seekToPosition(sK.timeline.toPosition(KK.startMs))
              },
              children: [KK.label, " \xb7 ", PK(KK.endMs - KK.startMs)]
            }, KK.startMs)))
          }), (0, RK.jsxs)("div", {
            className: "brv-controls",
            children: [(0, RK.jsx)(Hi, {
              label: tK.playing ? XK.pause : XK.play,
              onClick: () => {
                sK.togglePlay()
              },
              children: (0, RK.jsx)(Ii, {
                path: tK.playing ? Li.pause : Li.play
              })
            }), (0, RK.jsxs)("span", {
              className: "brv-time",
              children: [PK(tK.positionMs), " / ", PK(tK.durationMs)]
            }), (0, RK.jsx)("select", {
              className: "brv-speed",
              value: tK.speed,
              title: `${XK.speed} (1-${MK.length})`,
              "aria-label": XK.speed,
              onChange: KK => {
                sK.setSpeed(Number(KK.target.value))
              },
              children: MK.map((KK => (0, RK.jsxs)("option", {
                value: KK,
                children: [KK, "x"]
              }, KK)))
            }), (0, RK.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": tK.skipInactive,
              title: `${XK.skipInactive} (S)`,
              onClick: () => {
                sK.setSkipInactive(!tK.skipInactive)
              },
              children: [(0, RK.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), XK.skipInactive]
            }), IK && (0, RK.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": uK,
              title: `${XK.keys} (I)`,
              onClick: qK,
              children: [(0, RK.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), XK.keys]
            }), document.fullscreenEnabled && (0, RK.jsx)(Hi, {
              label: XK.fullscreen,
              onClick: () => {
                Ni(QK.current)
              },
              children: (0, RK.jsx)(Ii, {
                path: Li.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ci = iK(8907);
    const Di = ["bloxd.io", window.location.hostname];

    function Ji(KK) {
      let {
        gameAnalyticsId: wK,
        recordingId: iK,
        userContext: aK,
        autoPlay: AK
      } = KK;
      const {
        t: XK
      } = (0, LK.C)(), [VK, rK] = (0, pK.useState)({
        status: "loading"
      }), [QK, WK] = (0, pK.useState)(0), UK = (0, pK.useMemo)((() => function(KK) {
        return {
          play: KK("studio:replayPlay"),
          pause: KK("studio:replayPause"),
          speed: KK("studio:replaySpeed"),
          skipInactive: KK("studio:replaySkipIdle"),
          fullscreen: KK("studio:replayFullscreen"),
          tabHidden: KK("studio:replayTabHidden"),
          videoFailed: KK("studio:replayVideoFailed"),
          nothingToShow: KK("studio:replayNothingToShow"),
          videoGap: KK("studio:replayVideoGap"),
          error: KK("general:error"),
          graphicsCrash: KK("studio:replayMarkerGraphicsCrash"),
          death: KK("studio:replayMarkerDeath"),
          fps: wK => KK("studio:replayFps", {
            fps: wK
          }),
          keys: KK("studio:replayKeys"),
          unboundKey: wK => KK("studio:replayUnboundKey", {
            key: wK
          }),
          unboundKeys: wK => KK("studio:replayUnboundKeys", {
            keys: wK
          })
        }
      }(XK)), [XK]), vK = (0, pK.useMemo)((() => ({
        resourceHosts: Di,
        loadTelemetryChunk: CK.G,
        refreshUrls: async () => (0, CK.w)(await Ci.c.getReplay(aK, wK, iK)),
        segmentUrls: {
          load: async KK => (await Ci.c.getReplaySegmentUrls(aK, wK, iK, KK, [])).videoSegments,
          maxSequences: JK.c
        },
        telemetryUrls: {
          load: async KK => (await Ci.c.getReplaySegmentUrls(aK, wK, iK, [], KK)).telemetrySegments,
          maxSequences: JK.g
        }
      })), [wK, iK]);
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return rK({
          status: "loading"
        }), (0, CK.H)({
          getReplay: () => Ci.c.getReplay(aK, wK, iK),
          loadDomEvents: CK.E,
          onPreparing: () => {
            rK({
              status: "preparing"
            })
          },
          wait: KK => new Promise((wK => {
            setTimeout(wK, KK)
          })),
          isCancelled: () => KK
        }).then((wK => {
          if (!KK && null !== wK) {
            const KK = (0, CK.A)(wK.replay, wK.domEvents, (KK => XK("studio:replayVisit", {
              number: KK
            })));
            rK({
              status: "loaded",
              value: KK
            })
          }
        })).catch((wK => {
          console.error("Failed to load studio replay", wK), KK || rK({
            status: "error",
            message: (0, CK.p)(wK, XK("studio:replayLoadFailed"))
          })
        })), () => {
          KK = !0
        }
      }), [wK, iK, QK]), "loading" === VK.status ? (0, RK.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, RK.jsx)(hK.e, {})
      }) : "preparing" === VK.status ? (0, RK.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, RK.jsx)(hK.e, {}), XK("studio:replayPreparing")]
      }) : "error" === VK.status ? (0, RK.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [VK.message, (0, RK.jsx)(NK._, {
          onClick: () => {
            WK((KK => KK + 1))
          },
          children: XK("general:tryAgain")
        })]
      }) : (0, RK.jsx)(bi, {
        className: "StudioReplayPlayer",
        data: VK.value,
        labels: UK,
        options: vK,
        autoPlay: AK || QK > 0
      })
    }

    function Mi(KK) {
      let {
        onPlay: wK
      } = KK;
      const {
        t: iK
      } = (0, LK.C)();
      return (0, RK.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": iK("general:play"),
        onClick: wK,
        children: (0, RK.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, RK.jsx)(bK.b, {
            name: "play"
          })
        })
      })
    }
    var Oi = iK(1574);
    const di = CK.W.replay,
      fi = CK.W.filters,
      ei = CK.W.endedAt,
      oi = {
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
      Fi = {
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

    function Zi(KK) {
      let {
        item: wK,
        selected: iK,
        onSelect: pK
      } = KK;
      const {
        t: aK
      } = (0, LK.C)(), XK = (0, CK.t)(wK);
      return (0, RK.jsxs)("button", {
        type: "button",
        className: AK()("StudioReplayListItem", {
          StudioReplayListItemSelected: iK
        }),
        onClick: pK,
        children: [(0, RK.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, RK.jsx)("span", {
            children: (0, CK.l)(wK.startedAtMs)
          }), (0, RK.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: PK(wK.inGameDurationMs)
          })]
        }), XK.length > 0 && (0, RK.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: XK.map((KK => (0, RK.jsx)("span", {
            className: AK()("StudioReplayTag", `StudioReplayTag-${KK}`),
            children: aK(Fi[KK])
          }, KK)))
        })]
      })
    }

    function xi(KK) {
      let {
        gameAnalyticsId: wK,
        userContext: iK,
        availability: pK
      } = KK;
      const {
        t: aK
      } = (0, LK.C)();
      return "on" === pK ? (0, RK.jsx)(yi, {
        gameAnalyticsId: wK,
        userContext: iK
      }) : "failed" === pK ? (0, RK.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RK.jsx)(bK.b, {
          name: "face-dizzy"
        }), aK("studio:replaysStartFailed"), (0, RK.jsx)(NK._, {
          onClick: () => {
            IK.e.startNow()
          },
          children: aK("general:tryAgain")
        })]
      }) : (0, RK.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RK.jsx)(hK.e, {})
      })
    }

    function yi(KK) {
      var wK, iK;
      let {
        gameAnalyticsId: aK,
        userContext: XK
      } = KK;
      const {
        t: VK
      } = (0, LK.C)(), rK = function(KK, wK) {
        const {
          t: iK
        } = (0, LK.C)(), [aK, AK] = (0, pK.useState)({
          status: "loading"
        });
        return (0, pK.useEffect)((() => {
          let pK = !1;
          return AK({
            status: "loading"
          }), Ci.c.listReplays(wK, KK).then((KK => {
            pK || AK({
              status: "loaded",
              value: KK
            })
          })).catch((KK => {
            console.error("Failed to list studio replays", KK), pK || AK({
              status: "error",
              message: (0, CK.p)(KK, iK("studio:replaysLoadFailed"))
            })
          })), () => {
            pK = !0
          }
        }), [KK]), aK
      }(aK, XK), [QK, WK] = (0, HK.o)(), UK = (0, CK.R)(QK.get(fi)), vK = (0, CK.O)(QK.get(ei)), sK = QK.get(di), jK = "loaded" === rK.status ? (0, CK.e)(rK.value.recordings, UK, vK) : [], tK = "loaded" === rK.status ? (0, CK.Z)(rK.value.recordings, jK, sK) : [], cK = null !== (wK = null !== sK && void 0 !== sK ? sK : null === (iK = tK[0]) || void 0 === iK ? void 0 : iK.recordingId) && void 0 !== wK ? wK : null, [PK, uK] = (0, pK.useState)(sK), [YK, qK] = (0, pK.useState)(!1), gK = (0, pK.useRef)(null), IK = (0, pK.useRef)(null !== sK), JK = (0, pK.useRef)(null);

      function MK(KK) {
        KK === PK && KK === cK || (JK.current = null, IK.current = !0, qK(!0), uK(KK), WK((wK => {
          (0, HK.k)(wK, di, KK)
        }), {
          push: !0
        }))
      }

      function OK(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        cK !== PK && (JK.current = cK), WK((iK => {
          (0, HK.k)(iK, di, cK), (0, HK.k)(iK, fi, (0, CK.j)(KK)), wK && (0, HK.k)(iK, ei, null)
        }))
      }
      if ((0, pK.useEffect)((() => {
          null !== sK && sK !== JK.current && uK(sK)
        }), [sK]), (0, pK.useEffect)((() => {
          IK.current && null !== gK.current && (IK.current = !1, gK.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [PK, rK.status]), "loading" === rK.status) return (0, RK.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, RK.jsx)(hK.e, {})
      });
      if ("error" === rK.status) return (0, RK.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RK.jsx)(bK.b, {
          name: "face-dizzy"
        }), rK.message]
      });
      const {
        recordings: dK,
        dailyQuota: fK
      } = rK.value;
      if (0 === dK.length) return (0, RK.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, RK.jsx)(bK.b, {
          name: "video"
        }), VK(0 === fK ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const eK = CK.V.filter((KK => dK.some((wK => (0, CK.L)(wK, KK))))),
        oK = cK !== PK;
      return (0, RK.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, RK.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== vK && (0, RK.jsxs)(NK._, {
            active: !0,
            onClick: () => {
              OK(UK, !0)
            },
            children: [VK("studio:replaysFilterEndedAt", {
              minutes: (0, DK.D)(vK.minute, vK.orLonger ? vK.minute : 1 / 0)
            }), (0, RK.jsx)(bK.b, {
              name: "xmark"
            })]
          }), eK.map((KK => (0, RK.jsx)(NK._, {
            active: UK.includes(KK),
            onClick: () => {
              ! function(KK) {
                OK(UK.includes(KK) ? UK.filter((wK => wK !== KK)) : [...UK, KK])
              }(KK)
            },
            children: VK(oi[KK])
          }, KK))), fK > 0 && (0, RK.jsx)("span", {
            className: "StudioReplaysQuota",
            children: VK("studio:replaysQuota", {
              count: fK
            })
          })]
        }), (0, RK.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, RK.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === jK.length && (0, RK.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [VK("studio:replaysNoMatch"), (0, RK.jsx)(NK._, {
                onClick: () => {
                  OK([], !0)
                },
                children: VK("studio:replaysClearFilters")
              })]
            }), tK.map((KK => (0, RK.jsx)(Zi, {
              item: KK,
              selected: KK.recordingId === cK,
              onSelect: () => {
                MK(KK.recordingId)
              }
            }, KK.recordingId)))]
          }), null !== cK && (0, RK.jsxs)(Oi.d, {
            level: 2,
            surface: "page",
            ref: gK,
            className: AK()("StudioReplayViewer", {
              StudioReplayViewerWaiting: oK
            }),
            children: [!oK && (0, RK.jsx)(Ji, {
              gameAnalyticsId: aK,
              recordingId: cK,
              userContext: XK,
              autoPlay: YK
            }, cK), oK && (0, RK.jsx)(Mi, {
              onPlay: () => {
                MK(cK)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);