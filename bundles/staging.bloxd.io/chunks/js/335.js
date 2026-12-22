export const id = 335;
export const ids = [335];
export const modules = {
  43796: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => Qe
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI);
    const KI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      SI = 3e3;

    function fI(II) {
      return II.down && II.inPlay && !II.bound
    }

    function GI(II, LI) {
      let eI = 0,
        AI = II.length;
      for (; eI < AI;) {
        const XI = eI + AI >> 1;
        II[XI].atMs <= LI ? eI = XI + 1 : AI = XI
      }
      return eI - 1
    }

    function uI(II) {
      let {
        code: LI,
        unbound: eI
      } = II;
      return `${LI}:${eI}`
    }

    function yI(II, LI) {
      return LI[1] - II[1] || (II[0] < LI[0] ? -1 : 1)
    }
    const TI = {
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

    function HI(II) {
      var LI;
      const eI = TI[II];
      if (void 0 !== eI) return eI;
      const AI = null !== (LI = /^(?:Key|Digit)(.)$/.exec(II)) && void 0 !== LI ? LI : /^Numpad(.+)$/.exec(II);
      return null !== AI ? II.startsWith("Numpad") ? `Num ${AI[1]}` : AI[1] : II
    }
    const vI = 250,
      cI = 60;
    var JI = eI(1336);
    const BI = 6;

    function hI(II) {
      const LI = Math.max(0, Math.floor(II / 1e3)),
        eI = Math.floor(LI / 3600),
        AI = Math.floor(LI % 3600 / 60),
        XI = String(LI % 60).padStart(2, "0");
      return eI > 0 ? `${eI}:${String(AI).padStart(2,"0")}:${XI}` : `${AI}:${XI}`
    }

    function pI(II, LI) {
      return getComputedStyle(II).getPropertyValue(LI).trim()
    }

    function zI(II, LI) {
      switch (II.kind) {
        case "note":
          return II.label;
        case "hidden":
          return LI.tabHidden;
        default:
          return LI[II.kind]
      }
    }

    function dI(II) {
      let {
        draw: LI,
        className: eI
      } = II;
      const XI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        const II = XI.current,
          eI = II.getContext("2d");
        if (null === LI || null === eI) return;
        const {
          clientWidth: AI,
          clientHeight: aI
        } = II, KI = window.devicePixelRatio;
        II.width = Math.round(AI * KI), II.height = Math.round(aI * KI), eI.setTransform(KI, 0, 0, KI, 0, 0), LI(eI, AI, aI, II)
      }), [LI]), (0, JI.jsx)("canvas", {
        ref: XI,
        className: eI
      })
    }

    function CI(II) {
      let {
        controller: LI,
        frames: eI,
        input: XI,
        markers: aI,
        inactiveRanges: KI,
        videoGaps: GI,
        labels: uI
      } = II;
      const {
        timeline: TI
      } = LI, CI = (0, AI.useRef)(null), [wI, mI] = (0, AI.useState)(0), [UI, sI] = (0, AI.useState)(null), WI = (0, AI.useRef)(null), FI = Math.max(1, TI.durationMs);
      ! function(II, LI, eI) {
        (0, AI.useEffect)((() => {
          let AI = 0,
            XI = NaN;
          const aI = () => {
            var KI;
            AI = requestAnimationFrame(aI);
            const SI = (null !== (KI = LI.current) && void 0 !== KI ? KI : II.getPositionMs()) / Math.max(1, II.timeline.durationMs) * 100;
            SI !== XI && (XI = SI, eI.current.style.setProperty("--brv-position", `${SI}%`))
          };
          return aI(), () => {
            cancelAnimationFrame(AI)
          }
        }), [II])
      }(LI, WI, CI), (0, AI.useEffect)((() => {
        const II = CI.current,
          LI = new ResizeObserver((() => {
            mI(II.clientWidth)
          }));
        return LI.observe(II), () => {
          LI.disconnect()
        }
      }), []);
      const lI = (0, AI.useMemo)((() => 0 === wI ? null : function(II, LI, eI) {
          const AI = Math.max(1, Math.min(eI, Math.floor(LI.durationMs / vI))),
            XI = LI.durationMs / AI,
            aI = new Array(AI).fill(0);
          for (const KI of II) LI.contains(KI.atMs) && aI[Math.min(AI - 1, Math.floor(LI.toPosition(KI.atMs) / XI))]++;
          return {
            bucketMs: XI,
            fps: aI.map((II => 0 === II ? null : 1e3 * II / XI))
          }
        }(eI, TI, Math.round(wI))), [eI, TI, wI]),
        nI = LI.lowFps,
        DI = (0, AI.useMemo)((() => null === lI ? null : (II, LI, eI, AI) => {
          ! function(II, LI, eI, AI, XI, aI) {
            II.clearRect(0, 0, eI, AI);
            const KI = eI / LI.fps.length;
            LI.fps.forEach(((LI, eI) => {
              if (null === LI) return;
              const SI = Math.max(1, Math.min(LI, cI) / cI * AI);
              II.fillStyle = LI < XI ? aI.lowFps : aI.fps, II.fillRect(eI * KI, AI - SI, Math.max(1, KI), SI)
            }))
          }(II, lI, LI, eI, nI, {
            fps: pI(AI, "--brv-fps"),
            lowFps: pI(AI, "--brv-low-fps")
          })
        }), [lI, nI]),
        OI = (0, AI.useMemo)((() => {
          if (0 === wI || !XI.inputRecorded) return null;
          const II = function(II, LI, eI) {
            const AI = Math.max(1, LI.durationMs) / eI,
              XI = new Array(eI).fill(0),
              aI = new Array(eI).fill(0);
            for (const KI of II) {
              if (!KI.down || !LI.contains(KI.atMs)) continue;
              const II = Math.min(eI - 1, Math.floor(LI.toPosition(KI.atMs) / AI));
              XI[II]++, fI(KI) && aI[II]++
            }
            return {
              presses: XI,
              unbound: aI
            }
          }(XI.keys, TI, Math.max(1, Math.round(wI)));
          return (LI, eI, AI, XI) => {
            ! function(II, LI, eI, AI, XI) {
              II.clearRect(0, 0, eI, AI);
              const aI = eI / LI.presses.length;
              LI.presses.forEach(((eI, KI) => {
                if (0 === eI) return;
                const SI = LI.unbound[KI] > 0;
                II.globalAlpha = SI ? 1 : Math.min(1, .35 + .15 * eI), II.fillStyle = SI ? XI.unbound : XI.presses, II.fillRect(KI * aI, 0, Math.max(SI ? 2 : 1, aI), AI)
              })), II.globalAlpha = 1
            }(LI, II, eI, AI, {
              presses: pI(XI, "--brv-key-press"),
              unbound: pI(XI, "--brv-key-unbound")
            })
          }
        }), [XI, TI, wI]),
        MI = (0, AI.useMemo)((() => function(II) {
          const LI = [];
          for (const AI of II) {
            var eI;
            if (!fI(AI)) continue;
            let II = LI.at(-1);
            (void 0 === II || AI.atMs - II.endMs > SI) && (II = {
              startMs: AI.atMs,
              endMs: AI.atMs,
              counts: new Map
            }, LI.push(II)), II.endMs = AI.atMs, II.counts.set(AI.code, (null !== (eI = II.counts.get(AI.code)) && void 0 !== eI ? eI : 0) + 1)
          }
          return LI.map((II => {
            let {
              startMs: LI,
              endMs: eI,
              counts: AI
            } = II;
            return {
              startMs: LI,
              endMs: eI,
              keys: [...AI].sort(yI)
            }
          }))
        }(XI.keys.filter((II => TI.contains(II.atMs))))), [XI.keys, TI]),
        NI = II => TI.toPosition(II) / FI * 100,
        ZI = II => NI(II) / 100 * wI,
        jI = II => {
          const LI = CI.current.getBoundingClientRect();
          return {
            px: II - LI.left,
            positionMs: Math.max(0, Math.min(LI.width, II - LI.left)) / LI.width * FI
          }
        },
        QI = null === UI || 0 === wI ? null : {
          px: UI,
          positionMs: Math.max(0, Math.min(wI, UI)) / wI * FI
        },
        iI = null === QI || null === lI ? null : function(II, LI) {
          const eI = Math.max(0, Math.min(II.fps.length - 1, Math.floor(LI / II.bucketMs))),
            AI = II.fps[eI];
          return null === AI ? null : Math.round(AI)
        }(lI, QI.positionMs),
        VI = null !== QI && GI.some((II => QI.px >= ZI(II.startMs) && QI.px < ZI(II.endMs))),
        EI = null === QI ? void 0 : aI.find((II => {
          var LI;
          return QI.px >= ZI(II.atMs) - BI && QI.px <= ZI(null !== (LI = II.endMs) && void 0 !== LI ? LI : II.atMs) + BI
        })),
        xI = null === QI ? void 0 : MI.find((II => QI.px >= ZI(II.startMs) - BI && QI.px <= ZI(II.endMs) + BI));
      return (0, JI.jsxs)("div", {
        ref: CI,
        className: XI.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: II => {
          II.currentTarget.setPointerCapture(II.pointerId);
          const LI = jI(II.clientX);
          sI(LI.px), WI.current = LI.positionMs
        },
        onPointerMove: II => {
          const LI = jI(II.clientX);
          sI(LI.px), null !== WI.current && (WI.current = LI.positionMs)
        },
        onPointerUp: II => {
          null !== WI.current && (LI.seekToPosition(jI(II.clientX).positionMs), WI.current = null)
        },
        onPointerCancel: () => {
          WI.current = null, sI(null)
        },
        onPointerLeave: () => {
          sI(null)
        },
        children: [(0, JI.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, JI.jsx)(dI, {
            draw: DI,
            className: "brv-seekbar-canvas"
          }), KI.map((II => {
            const LI = NI(II.startMs);
            return (0, JI.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${LI}%`,
                width: NI(II.endMs) - LI + "%"
              }
            }, II.startMs)
          })), GI.map((II => {
            const LI = NI(II.startMs);
            return (0, JI.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${LI}%`,
                width: NI(II.endMs) - LI + "%"
              }
            }, II.startMs)
          })), (0, JI.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== QI && (0, JI.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: QI.px
            }
          })]
        }), XI.inputRecorded && (0, JI.jsx)(dI, {
          draw: OI,
          className: "brv-seekbar-input"
        }), (0, JI.jsx)("div", {
          className: "brv-seekbar-markers",
          children: aI.map(((II, LI) => {
            var eI;
            const AI = NI(II.atMs),
              XI = void 0 !== II.endMs;
            return (0, JI.jsx)("div", {
              className: `brv-marker brv-marker-${II.kind}${XI?" brv-marker-range":""}`,
              style: {
                left: `${AI}%`,
                width: XI ? NI(null !== (eI = II.endMs) && void 0 !== eI ? eI : II.atMs) - AI + "%" : void 0
              }
            }, LI)
          }))
        }), (0, JI.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== QI && (0, JI.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: QI.px
          },
          children: [hI(QI.positionMs), null !== iI && ` \xb7 ${uI.fps(iI)}`, void 0 !== EI && ` \xb7 ${zI(EI,uI)}`, VI && ` \xb7 ${uI.videoGap}`, void 0 !== xI && ` \xb7 ${uI.unboundKeys((YI=xI.keys,YI.map((II=>{let[LI,eI]=II;return eI>1?`${HI(LI)} \xd7${eI}`:HI(LI)})).join(", ")))}`]
        })]
      });
      var YI
    }
    var wI = eI(7100),
      mI = eI(1438),
      UI = eI(6863),
      sI = eI(1864),
      WI = eI(1853),
      FI = eI(1771),
      lI = eI(9434),
      nI = eI(7957),
      DI = eI(7951);
    const OI = [.5, 1, 2, 4, 8, 16];
    var MI = eI(43799);

    function NI(II) {
      const LI = II.filter((II => II.endMs > II.startMs)).sort(((II, LI) => II.startMs - LI.startMs)),
        eI = [];
      for (const AI of LI) {
        const II = eI.at(-1);
        void 0 !== II && AI.startMs <= II.endMs ? II.endMs = Math.max(II.endMs, AI.endMs) : eI.push({
          ...AI
        })
      }
      return eI
    }
    class ZI {
      constructor(II) {
        this.cT = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.cT = NI(II), this.positionStarts = [];
        let LI = 0;
        for (const eI of this.cT) this.positionStarts.push(LI), LI += eI.endMs - eI.startMs;
        this.durationMs = LI
      }
      get startMs() {
        var II, LI;
        return null !== (II = null === (LI = this.cT[0]) || void 0 === LI ? void 0 : LI.startMs) && void 0 !== II ? II : 0
      }
      get endMs() {
        var II, LI;
        return null !== (II = null === (LI = this.cT.at(-1)) || void 0 === LI ? void 0 : LI.endMs) && void 0 !== II ? II : 0
      }
      toPosition(II) {
        for (let LI = 0; LI < this.cT.length; LI++) {
          const eI = this.cT[LI];
          if (II < eI.endMs) return this.positionStarts[LI] + Math.max(0, II - eI.startMs)
        }
        return this.durationMs
      }
      toTime(II) {
        const LI = Math.max(0, Math.min(this.durationMs, II));
        for (let eI = this.cT.length - 1; eI >= 0; eI--)
          if (LI >= this.positionStarts[eI]) return this.cT[eI].startMs + (LI - this.positionStarts[eI]);
        return this.startMs
      }
      contains(II) {
        return this.cT.some((LI => II >= LI.startMs && II < LI.endMs))
      }
      nextPlayableTime(II) {
        for (const LI of this.cT) {
          if (II < LI.startMs) return LI.startMs;
          if (II < LI.endMs) return II
        }
        return null
      }
    }

    function jI(II) {
      return [...II].sort(((II, LI) => II.startMs - LI.startMs))
    }

    function QI(II, LI) {
      let eI = 1 / 0,
        AI = -1 / 0;
      const XI = II => {
        eI = Math.min(eI, II), AI = Math.max(AI, II)
      };
      for (const aI of [...II.videoSegments, ...II.telemetryChunks]) XI(aI.startMs), XI(aI.endMs);
      for (const aI of II.domEvents) XI(LI.toEpoch(aI.timestamp));
      return eI < AI ? {
        startMs: eI,
        endMs: AI
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class iI {
      constructor(II, LI) {
        this.wallNowMs = LI, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = II, this.anchorWallMs = LI()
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
      timeAtWall(II) {
        return this.playingState ? this.anchorTimeMs + (II - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(II) {
        this.anchorTimeMs = II, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(II) {
        this.reanchor(), this.speedState = II
      }
      reanchor() {
        const II = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(II), this.anchorWallMs = II
      }
    }
    const VI = "bloxd-clock";
    class EI {
      constructor(II) {
        this.samples = void 0, this.samples = [];
        for (const eI of II) {
          var LI;
          const II = eI.data;
          eI.type === MI.b.Custom && (null === II || void 0 === II ? void 0 : II.tag) === VI && "number" === typeof(null === (LI = II.payload) || void 0 === LI ? void 0 : LI.epochMs) && this.samples.push({
            domMs: eI.timestamp,
            offsetMs: II.payload.epochMs - eI.timestamp
          })
        }
        this.samples.sort(((II, LI) => II.domMs - LI.domMs))
      }
      toEpoch(II) {
        return II + this.offsetAtDom(II)
      }
      toDom(II) {
        return II - this.offsetAtDom(II)
      }
      offsetAtDom(II) {
        var LI, eI;
        let AI = 0,
          XI = this.samples.length - 1;
        for (; AI < XI;) {
          const LI = Math.ceil((AI + XI) / 2);
          this.samples[LI].domMs <= II ? AI = LI : XI = LI - 1
        }
        return null !== (LI = null === (eI = this.samples[AI]) || void 0 === eI ? void 0 : eI.offsetMs) && void 0 !== LI ? LI : 0
      }
    }
    const xI = new Set([MI.f.MouseMove, MI.f.MouseInteraction, MI.f.Scroll, MI.f.Input, MI.f.TouchMove, MI.f.Drag]),
      YI = "bloxd-active",
      rI = "player_death",
      RI = "error",
      qI = {
        $exception: "error",
        [RI]: "error",
        death: "death",
        [rI]: "death"
      };

    function tI(II, LI, eI) {
      return function(II, LI) {
        const eI = [];
        for (const AI of II) {
          let II = AI.startMs;
          for (const XI of LI) XI.endMs <= II || XI.startMs >= AI.endMs || (XI.startMs > II && eI.push({
            startMs: II,
            endMs: XI.startMs
          }), II = Math.max(II, XI.endMs));
          II < AI.endMs && eI.push({
            startMs: II,
            endMs: AI.endMs
          })
        }
        return eI
      }(function(II) {
        const LI = [];
        for (const eI of II) {
          const II = LI.at(-1);
          void 0 !== II && eI.atMs - II.endMs <= 5e3 ? II.endMs = eI.atMs : LI.push({
            startMs: eI.atMs,
            endMs: eI.atMs
          })
        }
        return LI
      }(II), NI([...LI, ...eI])).filter((II => II.endMs - II.startMs >= 1e3))
    }

    function gI(II) {
      var LI, eI, AI;
      return II.type === MI.b.IncrementalSnapshot ? xI.has(null !== (eI = null === (AI = II.data) || void 0 === AI ? void 0 : AI.source) && void 0 !== eI ? eI : -1) : II.type === MI.b.Custom && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.tag) === YI
    }
    const PI = {
        [MI.i.MouseDown]: "mouse",
        [MI.i.TouchStart]: "touch"
      },
      bI = {
        [MI.i.MouseUp]: "mouse",
        [MI.i.TouchEnd]: "touch",
        [MI.i.TouchCancel]: "touch"
      };

    function kI(II) {
      var LI, eI;
      const AI = II.data;
      if (II.type !== MI.b.IncrementalSnapshot || (null === AI || void 0 === AI ? void 0 : AI.source) !== MI.f.MouseInteraction) return null;
      const XI = PI[null !== (LI = AI.type) && void 0 !== LI ? LI : -1],
        aI = null !== XI && void 0 !== XI ? XI : bI[null !== (eI = AI.type) && void 0 !== eI ? eI : -1];
      return void 0 === aI ? null : {
        kind: 1 === AI.pointerType ? "touch" : aI,
        change: void 0 === XI ? -1 : 1
      }
    }

    function oI(II) {
      var LI;
      return II.type === MI.b.IncrementalSnapshot && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.source) === MI.f.Scroll
    }

    function IL(II, LI, eI) {
      const AI = [],
        XI = {},
        aI = (II, LI) => {
          const eI = XI[II];
          void 0 !== eI && (AI.push({
            startMs: eI.sinceMs,
            endMs: Math.min(LI, eI.sinceMs + 6e4)
          }), delete XI[II])
        };
      let KI = 0;
      const SI = II => {
        for (; KI < eI.length && eI[KI].startMs <= II; KI++) aI("mouse", eI[KI].startMs), aI("touch", eI[KI].startMs)
      };
      for (const fI of II) {
        const II = LI.toEpoch(fI.timestamp);
        SI(II);
        for (const LI of ["mouse", "touch"]) void 0 !== XI[LI] && II - XI[LI].sinceMs > 6e4 && aI(LI, II);
        if (oI(fI)) aI("touch", II);
        else {
          const LI = kI(fI),
            eI = null === LI ? void 0 : XI[LI.kind];
          1 === (null === LI || void 0 === LI ? void 0 : LI.change) && void 0 === eI ? XI[LI.kind] = {
            count: 1,
            sinceMs: II
          } : null !== LI && void 0 !== eI && (eI.count += LI.change, 0 === eI.count && aI(LI.kind, II))
        }
        gI(fI) && AI.push({
          startMs: II,
          endMs: II
        })
      }
      return SI(1 / 0), aI("mouse", 1 / 0), aI("touch", 1 / 0), AI.sort(((II, LI) => II.startMs - LI.startMs))
    }

    function LL(II, LI) {
      const eI = [];
      for (const KI of II)
        if (KI.type === MI.b.Custom) {
          var AI;
          const II = null === (AI = KI.data) || void 0 === AI ? void 0 : AI.tag,
            XI = void 0 === II ? void 0 : qI[II];
          void 0 !== XI && eI.push({
            kind: XI,
            atMs: LI.toEpoch(KI.timestamp)
          })
        } else if (KI.type === MI.b.Plugin) {
        var XI, aI;
        const II = KI.data;
        "rrweb/console@1" !== (null === II || void 0 === II ? void 0 : II.plugin) || "error" !== (null === (XI = II.payload) || void 0 === XI ? void 0 : XI.level) && "assert" !== (null === (aI = II.payload) || void 0 === aI ? void 0 : aI.level) || eI.push({
          kind: "error",
          atMs: LI.toEpoch(KI.timestamp)
        })
      }
      return eI
    }
    const eL = 3e6;
    class AL {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eL;
        this.fetchUrls = II, this.onUrls = LI, this.wallNowMs = eI, this.refreshableAfterMs = AI, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = eI()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const II = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        II > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), II) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(II) {
        this.inFlight = !0;
        const LI = this.wallNowMs();
        this.lastRefreshWallMs = LI;
        let eI = !1;
        II().then((II => {
          this.destroyed || (this.urlsFetchedAtWallMs = LI, this.onUrls(II))
        })).catch((II => {
          console.error("Failed to refresh the replay's URLs.", II), eI = !0
        })).finally((() => {
          this.inFlight = !1, eI && this.request()
        }))
      }
    }
    class XL {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eL;
        this.source = II, this.description = LI, this.wallNowMs = eI, this.refreshableAfterMs = AI, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(II) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const LI = this.wallNowMs();
        for (const eI of II) this.entries.set(eI.sequence, {
          urls: eI,
          fetchedAtWallMs: LI
        })
      }
      get(II) {
        const LI = this.getFresh(II);
        return null !== LI ? LI : null === this.source || this.unavailable.has(II) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(II) {
        return null === this.getFresh(II) && !this.unavailable.has(II)
      }
      request(II) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const LI = II.filter((II => this.needs(II)));
        LI.length > 0 && this.fetch(this.source, LI.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(II) {
        const LI = this.entries.get(II);
        return void 0 === LI ? null : null === this.source || this.wallNowMs() - LI.fetchedAtWallMs < this.refreshableAfterMs ? LI.urls : null
      }
      fetch(II, LI) {
        this.inFlight = !0;
        const eI = this.wallNowMs();
        II.load(LI).then((II => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const AI = new Set;
          for (const LI of II) this.entries.set(LI.sequence, {
            urls: LI,
            fetchedAtWallMs: eI
          }), AI.add(LI.sequence);
          for (const eI of LI) AI.has(eI) || (console.warn(`Replay sequence ${eI} has no ${this.description}.`), this.unavailable.add(eI))
        })).catch((II => {
          console.error(`Failed to fetch the replay's ${this.description}.`, II), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class aL {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          KI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : eL;
        this.load = LI, this.onLoaded = eI, this.onFailed = AI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = KL([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, LI) => II.startMs - LI.startMs)).map((II => ({
          chunk: II,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new XL(XI, "telemetry URLs", aI, KI), this.urls.reset(GL(II))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((II => "loaded" === II.status)).length
      }
      update(II, LI, eI) {
        if (null === this.load || this.destroyed) return;
        const AI = LI.toPosition(II),
          XI = LI.toTime(AI - 1e4),
          aI = LI.toTime(AI + 6e4 * Math.max(1, eI)),
          KI = LI.toTime(AI + 12e4 * Math.max(1, eI)),
          SI = this.chunks.filter((II => "idle" === II.status && II.chunk.endMs >= XI && II.chunk.startMs <= KI)).sort(((LI, eI) => uL(II, LI.chunk) - uL(II, eI.chunk)));
        this.urls.request(SI.flatMap((II => {
          var LI;
          let {
            chunk: eI
          } = II;
          return null !== (LI = eI.sequence) && void 0 !== LI ? LI : []
        })));
        for (const fI of SI) {
          if (this.loading >= 3) return;
          const II = fI.chunk.startMs <= aI ? this.getUrl(fI.chunk) : null;
          null !== II && this.startLoad(fI, II, this.load)
        }
      }
      replaceUrls(II) {
        this.urls.reset(GL(II));
        for (const LI of this.chunks) {
          const eI = II.find((II => II.startMs === LI.chunk.startMs && II.endMs === LI.chunk.endMs));
          void 0 !== eI && (LI.chunk = eI, "failed" === LI.status && (LI.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(II) {
        var LI;
        if (void 0 === II.sequence) return null !== (LI = II.url) && void 0 !== LI ? LI : null;
        const eI = this.urls.get(II.sequence);
        return "string" === typeof eI ? null : eI.url
      }
      startLoad(II, LI, eI) {
        II.status = "loading", II.attempts++, this.loading++, eI(LI).then((LI => {
          this.destroyed || (II.status = "loaded", II.telemetry = LI, this.merge(), this.onLoaded())
        })).catch((LI => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${II.chunk.startMs}-${II.chunk.endMs}.`, LI), II.status = II.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const II = function(II) {
          const LI = [];
          let eI = !1;
          for (const AI of II) {
            const II = LI.at(-1);
            if (null === AI.telemetry) {
              eI = !1;
              continue
            }
            const XI = SL(AI.telemetry, AI.chunk);
            void 0 !== II && eI && AI.chunk.startMs <= II.endMs + 1e3 ? (II.telemetry.push(XI), II.endMs = AI.chunk.endMs) : (LI.push({
              telemetry: [XI],
              endMs: AI.chunk.endMs
            }), eI = !0)
          }
          return LI.map((II => ({
            telemetry: fL(KL(II.telemetry), II.endMs),
            endMs: II.endMs
          })))
        }(this.chunks);
        this.merged = KL(II.map((II => II.telemetry))), this.hidden = II.flatMap((II => function(II, LI) {
          const eI = [];
          let AI = null;
          for (const {
              atMs: XI,
              event: aI
            }
            of II.events) "hidden" === aI && null === AI ? AI = XI : "visible" === aI && null !== AI && (eI.push({
            startMs: AI,
            endMs: XI
          }), AI = null);
          return null !== AI && eI.push({
            startMs: AI,
            endMs: LI
          }), NI(eI)
        }(II.telemetry, II.endMs)))
      }
    }

    function KL(II) {
      return {
        inputRecorded: II.some((II => II.keys.length > 0)),
        frames: II.flatMap((II => II.frames)),
        states: II.flatMap((II => II.states)),
        events: II.flatMap((II => II.events)),
        actions: II.flatMap((II => II.actions)),
        keys: II.flatMap((II => II.keys))
      }
    }

    function SL(II, LI) {
      const {
        actions: eI
      } = II;
      return !II.inputRecorded || eI.length > 0 && eI[0].atMs <= LI.startMs + 1 ? II : {
        ...II,
        actions: [{
          atMs: LI.startMs,
          bits: 0
        }, ...eI]
      }
    }

    function fL(II, LI) {
      const eI = II.actions.at(-1);
      return void 0 === eI || 0 === eI.bits ? II : {
        ...II,
        actions: [...II.actions, {
          atMs: LI,
          bits: 0
        }]
      }
    }

    function GL(II) {
      return II.flatMap((II => {
        let {
          sequence: LI,
          url: eI
        } = II;
        return void 0 === LI || void 0 === eI ? [] : [{
          sequence: LI,
          url: eI
        }]
      }))
    }

    function uL(II, LI) {
      return II < LI.startMs ? LI.startMs - II : II > LI.endMs ? 2 * (II - LI.endMs) : 0
    }
    class yL {
      constructor(II, LI, eI, AI) {
        this.data = II, this.domClock = LI, this.timeline = eI, this.options = AI, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new aL(II.telemetryChunks, AI.loadTelemetryChunk, (() => {
          this.rebuild()
        }), AI.onTelemetryFailed, AI.telemetryUrls), this.rebuild()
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
      update(II, LI) {
        this.telemetry.update(II, this.timeline, LI)
      }
      replaceTelemetryUrls(II) {
        this.telemetry.replaceUrls(II)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(II) {
        return this.telemetry.hiddenRanges.some(TL(II))
      }
      isVideoGapAt(II) {
        return this.videoGapRanges.some(TL(II))
      }
      rebuild() {
        const II = this.telemetry.telemetry,
          LI = this.telemetry.hiddenRanges;
        var eI, AI;
        this.videoGapRanges = tI(II.frames, this.data.videoSegments, LI), null !== this.activity && (eI = this.activity.hidden, AI = LI, eI.length === AI.length && eI.every(((II, LI) => II.startMs === AI[LI].startMs && II.endMs === AI[LI].endMs))) || (this.activity = {
          hidden: LI,
          cT: IL(this.data.domEvents, this.domClock, LI)
        }), this.inactiveRangeList = function(II, LI, eI, AI) {
          const XI = [...LI];
          if (II.length > 0) {
            let LI = eI.startMs;
            for (const aI of [...II, {
                startMs: eI.endMs,
                endMs: eI.endMs
              }]) {
              const II = aI.startMs - 1e3;
              II - LI >= AI && XI.push({
                startMs: LI,
                endMs: II
              }), LI = Math.max(LI, aI.endMs)
            }
          }
          return NI(XI).filter((II => II.endMs - II.startMs >= AI))
        }(this.activity.cT, LI, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(II) {
          const {
            timeline: LI
          } = II;
          return [...LL(II.domEvents, II.domClock), ...II.telemetry.events.filter((II => {
            let {
              event: LI
            } = II;
            return "contextLost" === LI
          })).map((II => {
            let {
              atMs: LI
            } = II;
            return {
              kind: "graphicsCrash",
              atMs: LI
            }
          })), ...II.hidden.map((II => ({
            kind: "hidden",
            atMs: II.startMs,
            endMs: II.endMs
          }))), ...II.extraMarkers].filter((II => II.atMs >= LI.startMs && II.atMs <= LI.endMs && (LI.contains(II.atMs) || LI.contains(II.atMs - 1)))).sort(((II, LI) => II.atMs - LI.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: II,
          extraMarkers: this.data.markers,
          hidden: LI,
          timeline: this.timeline
        })
      }
    }

    function TL(II) {
      return LI => II >= LI.startMs && II < LI.endMs
    }
    class HL {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (II, LI, eI) => {
            let {
              replayer: AI
            } = eI;
            this.record(II), LI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(AI)
            })))
          }
        }
      }
      settle(II) {
        const LI = II.iframe.contentDocument;
        if (null === LI || void 0 === LI || !LI.documentElement.classList.contains("rrweb-paused")) return;
        const eI = II.getMetaData().startTime + II.getCurrentTime();
        ! function(II, LI, eI, AI) {
          for (const XI of II) {
            const II = XI.effect,
              aI = eI.get(LI.getId(II.target)),
              KI = void 0 === aI ? 1 / 0 : AI - aI,
              SI = Math.min(Math.max(KI, Number(XI.currentTime)), Number(II.getComputedTiming().endTime));
            Number.isFinite(SI) && (XI.currentTime = SI)
          }
        }(LI.getAnimations(), II.getMirror(), this.addedAt, eI)
      }
      record(II) {
        if (II.type === MI.b.FullSnapshot) this.addedAt.clear();
        else if (II.type === MI.b.IncrementalSnapshot && II.data.source === MI.f.Mutation) {
          for (const {
              id: LI
            }
            of II.data.removes) this.addedAt.delete(LI);
          for (const {
              node: LI
            }
            of II.data.adds) this.addedAt.set(LI.id, II.timestamp)
        }
      }
    }
    const vL = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      cL = new Set(["srcset", "imagesrcset"]),
      JL = new Set(["to", "from", "by", "values"]),
      BL = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      hL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      pL = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      zL = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      dL = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      CL = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      wL = /^data:image\/(?!svg)/i,
      mL = "about:invalid";

    function UL(II, LI) {
      let {
        hosts: eI
      } = LI, AI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const XI = II.trim();
      if (/[\\\u0000-\u001f]/.test(XI)) return !1;
      if (!CL.test(XI)) return !0;
      let aI;
      try {
        aI = new URL(XI.startsWith("//") ? `https:${XI}` : XI)
      } catch {
        return !1
      }
      return "data:" === aI.protocol ? AI ? "text/css" !== XI.slice(5).split(/[,;]/)[0].trim().toLowerCase() : wL.test(XI) : "blob:" === aI.protocol || ("http:" === aI.protocol || "https:" === aI.protocol) && eI.some((II => aI.hostname === II || aI.hostname.endsWith(`.${II}`)))
    }

    function sL(II, LI) {
      return II.replace(hL, (function(II) {
        for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
        if (UL(AI.slice(0, 7).find((II => "string" === typeof II)), LI, !0)) return II;
        const aI = II.slice(0, 4).toLowerCase();
        return "url(" === aI ? `url("${mL}")` : "@imp" === aI ? `@import "${mL}"` : `"${mL}"`
      }))
    }

    function WL(II) {
      return dL.test(II.replace(hL, '""'))
    }

    function FL(II) {
      let LI = "between";
      for (let eI = 0; eI < II.length; eI++) {
        const AI = II[eI];
        if ("/" === AI && "*" === II[eI + 1]) {
          if (eI = II.indexOf("*/", eI + 2), -1 === eI) return "open";
          eI++, LI = "between"
        } else if ('"' === AI || "'" === AI) {
          for (eI++; eI < II.length && II[eI] !== AI && !/[\n\r\f]/.test(II[eI]); eI++) "\\" === II[eI] && eI++;
          if (eI >= II.length) return "open";
          LI = "token"
        } else "\\" === AI ? (eI++, LI = "token") : ";" === AI || "{" === AI || "}" === AI ? LI = "between" : /\s/.test(AI) || (LI = "token")
      }
      return LI
    }

    function lL(II, LI) {
      const eI = sL(II, LI);
      if (WL(eI) || "open" === FL(eI)) return "";
      if (!eI.includes("\\")) return eI;
      const AI = function(II) {
        return II.replace(zL, ((II, LI, eI) => void 0 !== LI ? String.fromCodePoint(Math.min(parseInt(LI, 16), 1114111)) : null !== eI && void 0 !== eI ? eI : ""))
      }(eI);
      return sL(AI, LI) !== AI || WL(AI) ? "" : eI
    }

    function nL(II, LI) {
      const eI = pL.test(II) ? lL(II, LI) : II;
      return eI.split("/* rr_split */").every((II => "between" === FL(II))) ? eI : ""
    }

    function DL(II, LI, eI) {
      if ("string" === typeof LI) {
        const AI = II.toLowerCase();
        if (BL.has(AI)) return null;
        if (cL.has(AI)) return function(II, LI) {
          return II.split(",").every((II => {
            const eI = II.trim().split(/\s+/)[0];
            return void 0 === eI || "" === eI || UL(eI, LI)
          }))
        }(LI, eI) ? LI : null;
        if (JL.has(AI)) {
          return LI.split(";").every((II => UL(II, eI))) ? DL("", LI, eI) : null
        }
        return vL.has(AI) ? UL(LI, eI) ? LI : null : "_csstext" === AI ? nL(LI, eI) : pL.test(LI) ? lL(LI, eI) : LI
      }
      if (Array.isArray(LI)) return LI.map((II => DL("", II, eI)));
      if (null !== LI && "object" === typeof LI) {
        const AI = "style" === II.toLowerCase(),
          XI = {};
        for (const [II, KI] of Object.entries(LI)) XI[II] = DL(AI ? "" : II, KI, eI);
        const {
          id: aI
        } = XI;
        if ("number" === typeof aI && eI.styleTextIds.has(aI))
          for (const II of ["textContent", "value"]) {
            const LI = XI[II];
            "string" === typeof LI && (XI[II] = nL(LI, eI))
          }
        return XI
      }
      return LI
    }

    function OL(II, LI) {
      const eI = (II, AI) => {
        if (null === II || "object" !== typeof II) return;
        const XI = II;
        if (LI(XI, AI), Array.isArray(XI.childNodes))
          for (const LI of XI.childNodes) eI(LI, XI.id)
      };
      for (const AI of II) {
        const II = AI.data;
        if (AI.type === MI.b.FullSnapshot) eI(null === II || void 0 === II ? void 0 : II.node, null);
        else if (AI.type === MI.b.IncrementalSnapshot && Array.isArray(null === II || void 0 === II ? void 0 : II.adds))
          for (const LI of II.adds) eI(null === LI || void 0 === LI ? void 0 : LI.node, null === LI || void 0 === LI ? void 0 : LI.parentId)
      }
    }

    function ML(II) {
      const LI = new Set,
        eI = [];
      OL(II, ((II, AI) => {
        let {
          id: XI,
          tagName: aI
        } = II;
        "number" === typeof XI && ("string" === typeof aI && "style" === aI.toLowerCase() && LI.add(XI), eI.push({
          id: XI,
          parentId: AI
        }))
      }));
      const AI = new Set;
      for (const {
          id: XI,
          parentId: aI
        }
        of eI) "number" === typeof aI && LI.has(aI) && AI.add(XI);
      return AI
    }
    const NL = {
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
      ZL = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      jL = "(min-width: 0px)",
      QL = "(not (min-width: 0px))",
      iL = /@media\b[^{;]*/gi,
      VL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      EL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      xL = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function YL(II) {
      const LI = II.attributes,
        eI = null === LI || void 0 === LI ? void 0 : LI.rel,
        AI = null === LI || void 0 === LI ? void 0 : LI.href;
      return "link" === II.tagName && "string" === typeof eI && eI.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof AI ? AI : null
    }

    function rL(II) {
      const LI = new Map;
      OL(II, (II => {
        const eI = YL(II);
        null !== eI && LI.set(II.id, eI)
      }));
      const eI = new Map;
      for (const XI of II) {
        const II = XI.data;
        if (XI.type === MI.b.IncrementalSnapshot && (null === II || void 0 === II ? void 0 : II.source) === MI.f.Mutation)
          for (const XI of null !== (AI = II.attributes) && void 0 !== AI ? AI : []) {
            var AI;
            const II = XI.attributes._cssText,
              aI = LI.get(XI.id);
            "string" !== typeof II || void 0 === aI || eI.has(aI) || eI.set(aI, II)
          }
      }
      return eI
    }

    function RL(II, LI, eI) {
      var AI;
      if ("string" === typeof II) {
        if (!LI) return II;
        const AI = function(II) {
          return II.replace(EL, "$1-webkit-mask-clip: $3; $2")
        }(II);
        return null === eI.pointer ? AI : function(II, LI) {
          return II.replace(iL, (II => II.replace(VL, ((II, eI, AI) => {
            const XI = eI.toLowerCase(),
              aI = NL[LI][XI];
            if (void 0 === AI) return "none" === aI ? QL : jL;
            const KI = AI.toLowerCase();
            return ZL[XI].includes(KI) ? KI === aI ? jL : QL : II
          }))))
        }(AI, eI.pointer)
      }
      if (Array.isArray(II)) {
        let LI = !1;
        const AI = II.map((II => {
          const AI = RL(II, !1, eI);
          return LI ||= AI !== II, AI
        }));
        return LI ? AI : II
      }
      if (null === II || "object" !== typeof II) return II;
      const XI = function(II, LI) {
          const eI = II.attributes,
            AI = YL(II),
            XI = null !== AI && void 0 === (null === eI || void 0 === eI ? void 0 : eI._cssText) ? LI.sheets.get(AI) : void 0;
          return void 0 === XI ? II : {
            ...II,
            attributes: {
              ...eI,
              _cssText: XI
            }
          }
        }(II, eI),
        {
          id: aI
        } = XI,
        KI = "number" === typeof aI && eI.styleTextIds.has(aI);
      let SI = null;
      for (const [fI, GI] of Object.entries(XI)) {
        const II = RL(GI, xL.has(fI) || KI && ("textContent" === fI || "value" === fI), eI);
        II !== GI && (SI ??= {
          ...XI
        }, SI[fI] = II)
      }
      return null !== (AI = SI) && void 0 !== AI ? AI : XI
    }
    const qL = "brv-styles",
      tL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      gL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${tL.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class PL {
      static create(II, LI, eI, AI, XI, aI, KI, SI) {
        if (!LI.some((II => II.type === MI.b.FullSnapshot))) return null;
        const fI = function(II, LI) {
          const eI = {
            sheets: rL(II),
            styleTextIds: ML(II),
            pointer: LI
          };
          return II.map((II => {
            if (II.type !== MI.b.FullSnapshot && II.type !== MI.b.IncrementalSnapshot) return II;
            const LI = RL(II.data, !1, eI);
            return LI === II.data ? II : {
              ...II,
              data: LI
            }
          }))
        }(function(II, LI) {
          const eI = {
            hosts: LI,
            styleTextIds: ML(II)
          };
          return II.map((II => II.type === MI.b.Meta ? II : {
            ...II,
            data: DL("data", II.data, eI)
          }))
        }(LI, aI), eI);
        return new PL(II, fI, AI, XI, KI, SI)
      }
      constructor(II, LI, eI, AI, XI, aI) {
        var KI, SI, fI, GI;
        this.domClock = eI, this.canvasSelectors = AI, this.videoLayer = XI, this.replayer = void 0, this.pausedAnimations = new HL, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (KI = null === (SI = LI[0]) || void 0 === SI ? void 0 : SI.timestamp) && void 0 !== KI ? KI : 0, this.lastDomMs = null !== (fI = null === (GI = LI.at(-1)) || void 0 === GI ? void 0 : GI.timestamp) && void 0 !== fI ? fI : 0, this.replayer = new MI.j(LI, {
          root: II,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: tL
        }), this.replayer.on("resize", (II => {
          const {
            width: LI,
            height: eI
          } = II;
          aI({
            width: LI,
            height: eI
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(II, LI) {
        const eI = this.domOffsetAt(II);
        LI ? this.replayer.play(eI) : this.replayer.pause(eI), this.lastDomCheckMs = performance.now()
      }
      update(II, LI, eI) {
        eI - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = eI, this.placeVideoOverCanvas()), LI && eI - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = eI, this.checkDrift(II))
      }
      setSpeed(II) {
        this.replayer.setConfig({
          speed: II
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(II) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(II)) - this.firstDomMs)
      }
      checkDrift(II) {
        const LI = this.domOffsetAt(II);
        LI >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - LI) > 400 && this.replayer.play(LI)
      }
      placeVideoOverCanvas() {
        const II = this.replayer.iframe.contentDocument,
          LI = null === II ? null : function(II, LI) {
            for (const eI of LI) {
              const LI = II.querySelector(eI);
              if (null !== LI) return LI
            }
            return null
          }(II, this.canvasSelectors),
          eI = this.videoLayer.element;
        null !== LI ? (eI.previousSibling !== LI && LI.after(eI), eI.style.display = "", eI.style.left = `${LI.offsetLeft}px`, eI.style.top = `${LI.offsetTop}px`, eI.style.width = `${LI.offsetWidth}px`, eI.style.height = `${LI.offsetHeight}px`) : eI.style.display = "none"
      }
    }
    const bL = {
      width: 1280,
      height: 720
    };
    class kL {
      constructor(II, LI) {
        this.root = II, this.onViewportChanged = LI, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", II.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(II)
      }
      setViewport(II) {
        var LI;
        null === II || II.width <= 0 || II.height <= 0 || II.width === (null === (LI = this.viewport) || void 0 === LI ? void 0 : LI.width) && II.height === this.viewport.height || (this.viewport = II, this.element.style.width = `${II.width}px`, this.element.style.height = `${II.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var II;
        const LI = null !== (II = this.viewport) && void 0 !== II ? II : bL,
          eI = this.root.getBoundingClientRect(),
          AI = Math.min(eI.width / LI.width, eI.height / LI.height),
          XI = (eI.width - LI.width * AI) / 2,
          aI = (eI.height - LI.height * AI) / 2;
        this.element.style.transform = `translate(${XI}px, ${aI}px) scale(${AI})`
      }
    }
    class oL {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eL;
        this.urls = void 0, this.urls = new XL(II, "video URLs", LI, eI)
      }
      reset(II) {
        this.urls.reset(II.flatMap((II => {
          var LI;
          return null !== (LI = function(II) {
            return "url" in II ? null === II.url ? null : {
              sequence: II.sequence,
              url: II.url
            } : void 0 === II.partUrls ? null : {
              sequence: II.sequence,
              partUrls: II.partUrls
            }
          }(II)) && void 0 !== LI ? LI : []
        })))
      }
      get(II) {
        return this.urls.get(II)
      }
      update(II, LI, eI) {
        this.urls.request(function(II, LI, eI, AI) {
          return II.filter((II => II.endMs > LI && II.startMs < LI + eI && AI(II.sequence))).map((II => II.sequence))
        }(II, LI, 12e4 * Math.max(1, eI), (II => this.urls.needs(II))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Ie(II, LI, eI) {
      const AI = [];
      let XI = II.length,
        aI = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, II.length)
      }, (() => (async () => {
        for (; aI < XI;) {
          const SI = aI++;
          try {
            AI[SI] = await LI(II[SI], eI)
          } catch (KI) {
            if (eI.aborted) throw KI;
            console.warn(`Replay video part ${SI} failed to load; playing the parts before it.`, KI), XI = Math.min(XI, SI)
          }
        }
      })()))), AI.slice(0, XI)
    }

    function Le(II) {
      const LI = [];
      let eI = 0;
      for (const uI of II) LI.push(eI), eI += uI.byteLength;
      let AI = 0;
      const XI = eI => {
          for (; LI[AI] > eI;) AI--;
          for (; AI + 1 < LI.length && LI[AI + 1] <= eI;) AI++;
          return II[AI][eI - LI[AI]]
        },
        aI = II => XI(II) * 2 ** 24 + 65536 * XI(II + 1) + 256 * XI(II + 2) + XI(II + 3);
      let KI = 0,
        SI = !1,
        fI = !1,
        GI = 0;
      for (; KI + 8 <= eI;) {
        const II = String.fromCharCode(XI(KI + 4), XI(KI + 5), XI(KI + 6), XI(KI + 7));
        let LI = aI(KI);
        if (1 === LI) {
          if (KI + 16 > eI) break;
          LI = aI(KI + 8) * 2 ** 32 + aI(KI + 12)
        } else 0 === LI && (LI = eI - KI);
        if (LI < 8 || KI + LI > eI) break;
        KI += LI, "moov" === II ? SI = !0 : "moof" === II ? fI = !0 : "mdat" === II && fI ? (fI = !1, GI = KI) : !fI && GI > 0 && (GI = KI)
      }
      return SI && GI > 0 ? GI : null
    }
    async function ee(II, LI) {
      const eI = await fetch(II, {
        signal: LI
      });
      if (!eI.ok) throw new Error(`HTTP ${eI.status}`);
      return eI.arrayBuffer()
    }
    class Ae {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = II, this.capacity = LI, this.blobs = new Map
      }
      get(II, LI) {
        const eI = Xe(II, LI),
          AI = this.blobs.get(eI);
        return void 0 === AI ? null : (this.remember(eI, AI), AI)
      }
      async load(II, LI, eI) {
        const AI = await Ie(LI, this.fetchPart, eI),
          XI = function(II) {
            const LI = II.map((II => new Uint8Array(II))),
              eI = Le(LI);
            return null === eI ? null : new Blob(function(II, LI) {
              const eI = [];
              let AI = LI;
              for (const XI of II) {
                if (AI <= 0) break;
                eI.push(XI.byteLength <= AI ? XI : XI.subarray(0, AI)), AI -= XI.byteLength
              }
              return eI
            }(LI, eI), {
              type: "video/mp4"
            })
          }(AI);
        return null !== XI && AI.length === LI.length && this.remember(Xe(II, LI.length), XI), XI
      }
      remember(II, LI) {
        this.blobs.delete(II), this.blobs.set(II, LI), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Xe(II, LI) {
      return `${II}/${LI}`
    }

    function ae(II) {
      const LI = function(II) {
        return II.map(((LI, eI) => {
          const AI = II[eI + 1];
          return void 0 === AI ? LI.endMs : Math.min(LI.endMs, AI.startMs)
        }))
      }(II);
      return II.map(((II, eI) => ({
        ...II,
        endMs: LI[eI]
      }))).filter((II => II.endMs > II.startMs))
    }

    function Ke(II, LI) {
      let eI = 0,
        AI = II.length - 1;
      for (; eI <= AI;) {
        const XI = eI + AI >> 1,
          aI = II[XI];
        if (LI < aI.startMs) AI = XI - 1;
        else {
          if (!(LI >= aI.endMs)) return aI;
          eI = XI + 1
        }
      }
      return null
    }

    function Se(II, LI) {
      return (LI - II.startMs) / 1e3
    }

    function fe(II) {
      return Math.max(.4, .1 * II)
    }

    function Ge(II) {
      return Math.max(.0625, Math.min(16, II))
    }
    class ue {
      constructor(II, LI, eI, AI, XI, aI, KI) {
        this.still = LI, this.clock = eI, this.frameDurationS = AI, this.wallNowMs = XI, this.onLoadFailed = KI, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ae, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ae(II), this.segmentUrls = new oL(aI), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(II) {
        var LI, eI;
        const AI = null !== (LI = null !== (eI = Ke(this.segments, II)) && void 0 !== eI ? eI : this.segments.find((LI => LI.startMs > II))) && void 0 !== LI ? LI : this.segments.at(-1);
        return void 0 === AI ? null : {
          width: AI.width,
          height: AI.height
        }
      }
      failedAt(II) {
        const LI = Ke(this.segments, II);
        return null !== LI && this.failed.has(LI.sequence)
      }
      replaceSegments(II, LI) {
        for (const eI of this.slots.values()) this.release(eI);
        this.slots.clear(), this.failed.clear(), this.segments = ae(II), this.segmentUrls.reset(this.segments), this.still = LI
      }
      update(II) {
        var LI, eI;
        this.segmentUrls.update(this.segments, II, this.clock.speed);
        const AI = Ke(this.segments, II),
          XI = function(II, LI) {
            const eI = II.find((II => II.startMs > LI));
            return void 0 === eI ? null : eI.startMs - LI <= ("parts" in eI ? 15e3 : 8e3) ? eI : null
          }(this.segments, II);
        this.evictExcept([AI, XI, null !== (LI = null === (eI = this.shown) || void 0 === eI ? void 0 : eI.segment) && void 0 !== LI ? LI : null]), null !== XI && this.getSlot(XI), this.showStill(null === AI ? function(II, LI, eI) {
          if (null === LI) return null;
          const AI = II.at(-1);
          return void 0 === AI ? eI >= LI.atMs - 1e4 ? LI : null : eI >= AI.endMs && Math.abs(LI.atMs - AI.endMs) <= 1e4 ? LI : null
        }(this.segments, this.still, II) : null);
        const aI = null === AI ? null : this.getSlot(AI);
        if (null !== aI) {
          this.sync(aI, Se(aI.segment, II)), aI.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !aI.video.seeking && this.show(aI);
          for (const II of this.slots.values()) II === aI || II.video.paused || II.video.pause()
        } else {
          null === AI && this.show(null);
          for (const II of this.slots.values()) II.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: II,
          sumAbsDriftMs: LI,
          maxAbsDriftMs: eI,
          withinOneFrame: AI,
          seeks: XI
        } = this.stats;
        return {
          frames: II,
          meanAbsDriftMs: 0 === II ? 0 : LI / II,
          maxAbsDriftMs: eI,
          withinOneFrame: 0 === II ? 1 : AI / II,
          seeks: XI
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
        for (const II of this.slots.values()) this.release(II);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(II, LI) {
        const {
          video: eI
        } = II;
        if (eI.seeking) return;
        const {
          playing: AI,
          speed: XI
        } = this.clock, aI = AI && XI < 16, KI = function(II) {
          let {
            targetS: LI,
            currentS: eI,
            playing: AI,
            speed: XI,
            frameDurationS: aI
          } = II;
          const KI = eI - LI;
          if (!AI) return Math.abs(KI) > aI / 2 ? {
            kind: "seek",
            mediaTimeS: LI
          } : {
            kind: "none"
          };
          if (Math.abs(KI) > fe(XI)) return {
            kind: "seek",
            mediaTimeS: LI
          };
          if (Math.abs(KI) < aI / 4) return {
            kind: "rate",
            playbackRate: Ge(XI)
          };
          const SI = XI - KI / .5;
          return {
            kind: "rate",
            playbackRate: Ge(Math.max(.5 * XI, Math.min(1.5 * XI, SI)))
          }
        }({
          targetS: LI,
          currentS: eI.currentTime,
          playing: aI,
          speed: XI,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === KI.kind) {
          const LI = this.seekLatencyS * XI,
            SI = AI ? aI ? Math.min(LI, fe(XI) / 2) : LI : 0;
          II.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, aI && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), eI.currentTime = Math.max(0, KI.mediaTimeS + SI)
        } else "rate" === KI.kind && Math.abs(eI.playbackRate - KI.playbackRate) > .001 && (eI.playbackRate = KI.playbackRate);
        aI && eI.paused && eI.currentTime < eI.duration ? (eI.playbackRate = Ge(XI), eI.play().catch((II => {
          console.warn("Replay video refused to play.", II)
        }))) : aI || eI.paused || eI.pause()
      }
      getSlot(II) {
        const LI = this.slots.get(II.sequence);
        if (void 0 !== LI) return LI;
        const eI = "parts" in II ? this.blobs.get(II.sequence, II.parts) : null,
          AI = null === eI ? this.segmentUrls.get(II.sequence) : null;
        if ("pending" === AI) return null;
        if ("failed" === AI) return this.failed.has(II.sequence) || (console.error(`Replay video segment ${II.sequence} has no URLs to load.`), this.markFailed(II)), null;
        const XI = document.createElement("video");
        XI.className = "brv-video", XI.muted = !0, XI.playsInline = !0, XI.preload = "auto", XI.disablePictureInPicture = !0;
        const aI = {
          segment: II,
          video: XI,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== eI ? this.playBlob(aI, eI) : null !== AI && ("url" in AI ? XI.src = AI.url : this.loadParts(aI, AI.partUrls)), XI.addEventListener("seeked", (() => {
          if (null !== aI.seekStartedWallMs) {
            const II = (this.wallNowMs() - aI.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, II), aI.seekStartedWallMs = null
          }
        })), XI.addEventListener("loadeddata", (() => {
          this.slots.get(II.sequence) === aI && this.failed.delete(II.sequence)
        })), XI.addEventListener("error", (() => {
          this.slots.get(II.sequence) === aI && (console.error(`Replay video segment ${II.sequence} failed to load.`, XI.error), this.markFailed(II))
        })), this.watchFrames(aI), this.element.appendChild(XI), this.slots.set(II.sequence, aI), aI
      }
      loadParts(II, LI) {
        this.blobs.load(II.segment.sequence, LI, II.abort.signal).then((LI => {
          if (this.slots.get(II.segment.sequence) === II) return null === LI ? (console.error(`Replay video segment ${II.segment.sequence} has no playable parts.`), void this.markFailed(II.segment)) : void this.playBlob(II, LI)
        }), (LI => {
          this.slots.get(II.segment.sequence) === II && (console.error(`Replay video segment ${II.segment.sequence} failed to load.`, LI), this.markFailed(II.segment))
        }))
      }
      playBlob(II, LI) {
        II.objectUrl = URL.createObjectURL(LI), II.video.src = II.objectUrl
      }
      markFailed(II) {
        this.failed.add(II.sequence), this.onLoadFailed()
      }
      showStill(II) {
        const LI = null !== II && II.url !== this.failedStillUrl ? II : null;
        null !== LI && this.stillImage.getAttribute("src") !== LI.url && (this.stillImage.src = LI.url);
        const eI = null !== LI && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        eI !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", eI), this.stillShown = eI)
      }
      show(II) {
        var LI;
        this.shown !== II && (null === (LI = this.shown) || void 0 === LI || LI.video.classList.remove("brv-video-shown"), null === II || void 0 === II || II.video.classList.add("brv-video-shown"), this.shown = II)
      }
      evictExcept(II) {
        for (const [LI, eI] of this.slots) II.includes(eI.segment) || (this.release(eI), this.slots.delete(LI))
      }
      release(II) {
        this.shown === II && (this.shown = null), II.abort.abort(), II.video.pause(), II.video.removeAttribute("src"), II.video.load(), II.video.remove(), null !== II.objectUrl && URL.revokeObjectURL(II.objectUrl)
      }
      watchFrames(II) {
        const {
          video: LI
        } = II;
        if ("function" !== typeof LI.requestVideoFrameCallback) return;
        const eI = (AI, XI) => {
          if (!this.slots.has(II.segment.sequence)) return;
          const aI = LI.ownerDocument.defaultView,
            KI = null === aI ? 0 : aI.performance.timeOrigin - performance.timeOrigin,
            SI = Se(II.segment, this.clock.timeAtWall(XI.expectedDisplayTime + KI)),
            fI = this.lastPresented,
            GI = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== fI && fI.slot === II && GI && this.clock.playing && XI.mediaTime > fI.mediaTimeS) {
            const II = Math.abs(function(II, LI, eI) {
              return eI < II ? 1e3 * (eI - II) : 1e3 * Math.max(0, eI - LI)
            }(fI.mediaTimeS, XI.mediaTime, fI.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += II, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, II), II <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: II,
            mediaTimeS: XI.mediaTime,
            clockMediaTimeS: SI
          }, LI.requestVideoFrameCallback(eI)
        };
        LI.requestVideoFrameCallback(eI)
      }
    }
    const ye = 1 / 30,
      Te = ["#noa-canvas", "#noa-container"];
    class He {
      constructor(II, LI) {
        var eI, AI, XI, aI, KI, SI, fI, GI;
        let uI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.gy = () => {
          this.frame = requestAnimationFrame(this.gy);
          const II = performance.now();
          this.applySkips();
          const LI = this.clock.timeMs();
          this.annotations.update(LI, this.clock.speed), this.videoLayer.update(LI), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(LI)) : this.domLayer.update(LI, this.clock.playing, II);
          const eI = this.getState();
          (null === this.lastState || function(II, LI) {
            return Object.keys(II).some((eI => "positionMs" === eI ? Math.floor(II.positionMs / 1e3) !== Math.floor(LI.positionMs / 1e3) : II[eI] !== LI[eI]))
          }(eI, this.lastState)) && this.emitState(eI)
        };
        const yI = () => performance.now();
        this.lowFps = null !== (eI = uI.lowFps) && void 0 !== eI ? eI : 25;
        const TI = new EI(LI.domEvents);
        this.timeline = new ZI(LI.windows.length > 0 ? LI.windows : [QI(LI, TI)]), this.chapters = [...LI.chapters].sort(((II, LI) => II.startMs - LI.startMs)), this.annotations = new yL(LI, TI, this.timeline, {
          inactivityThresholdMs: null !== (AI = uI.inactivityThresholdMs) && void 0 !== AI ? AI : 1e4,
          loadTelemetryChunk: null !== (XI = uI.loadTelemetryChunk) && void 0 !== XI ? XI : null,
          telemetryUrls: null !== (aI = uI.telemetryUrls) && void 0 !== aI ? aI : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new AL(null !== (KI = uI.refreshUrls) && void 0 !== KI ? KI : null, (II => {
          this.videoLayer.replaceSegments(jI(II.videoSegments), II.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(II.telemetryChunks)
        })), this.clock = new iI(this.timeline.startMs, yI), this.stage = new kL(II, (() => {
          var II;
          null === (II = this.domLayer) || void 0 === II || II.invalidateCanvasRect()
        })), this.videoLayer = new ue(jI(LI.videoSegments), LI.still, this.clock, ye, yI, null !== (SI = uI.segmentUrls) && void 0 !== SI ? SI : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = PL.create(this.stage.element, LI.domEvents, LI.recordedPointer, TI, null !== (fI = uI.canvasSelectors) && void 0 !== fI ? fI : Te, null !== (GI = uI.resourceHosts) && void 0 !== GI ? GI : [], this.videoLayer, (II => {
          this.stage.setViewport(II)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.gy()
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
      subscribe(II) {
        return this.listeners.add(II), II(this.getState()), () => {
          this.listeners.delete(II)
        }
      }
      getState() {
        const II = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(II),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(II),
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
      seekToPosition(II) {
        this.seekToTime(this.timeline.toTime(II))
      }
      seekBy(II) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + II)
      }
      stepFrame(II) {
        this.clock.pause(), this.seekBy(II * ye * 1e3)
      }
      setSpeed(II) {
        var LI;
        this.clock.setSpeed(II), null === (LI = this.domLayer) || void 0 === LI || LI.setSpeed(II), this.emit()
      }
      setSkipInactive(II) {
        this.skipInactive = II, this.emit()
      }
      goToChapter(II) {
        const LI = this.clock.timeMs(),
          eI = 1 === II ? this.chapters.find((II => II.startMs > LI + 500)) : this.chapters.findLast((II => II.startMs < LI - 2e3));
        void 0 !== eI && this.seekToTime(eI.startMs)
      }
      destroy() {
        var II;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (II = this.domLayer) || void 0 === II || II.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(II) {
        return this.annotations.isHiddenAt(II) ? "tabHidden" : this.videoLayer.failedAt(II) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(II) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var II;
        if (!this.clock.playing) return;
        const LI = this.clock.timeMs(),
          eI = this.timeline.nextPlayableTime(LI);
        if (null === eI) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const AI = this.skipInactive ? this.annotations.inactiveRanges.find((II => eI >= II.startMs && eI < II.endMs - 500)) : void 0,
          XI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.endMs) && void 0 !== II ? II : eI;
        XI !== LI && this.seekToTime(XI)
      }
      seekToTime(II) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, II))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var II;
        null === (II = this.domLayer) || void 0 === II || II.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(II) {
        this.lastState = II;
        for (const LI of this.listeners) LI(II)
      }
    }
    const ve = 2500,
      ce = 5;

    function Je(II) {
      let {
        label: LI,
        held: eI,
        wide: AI = !1
      } = II;
      return (0, JI.jsx)("span", {
        className: `brv-key${eI?" brv-key-held":""}${AI?" brv-key-wide":""}`,
        children: LI
      })
    }
    const Be = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function he(II) {
      const [LI, eI] = (0, AI.useState)({
        bits: 0,
        presses: []
      });
      return (0, AI.useEffect)((() => {
        let LI = 0,
          AI = "";
        const XI = () => {
          LI = requestAnimationFrame(XI);
          const aI = II.timeline.toTime(II.getPositionMs()),
            {
              actions: KI,
              keys: SI
            } = II.input,
            TI = function(II, LI) {
              const eI = GI(II, LI);
              return eI < 0 ? 0 : II[eI].bits
            }(KI, aI),
            HI = function(II, LI, eI, AI) {
              const XI = Math.floor(LI / eI) * eI,
                aI = new Map;
              for (let KI = GI(II, XI + eI); KI >= 0 && II[KI].atMs >= XI; KI--) {
                const LI = II[KI];
                if (!LI.down || !LI.inPlay || LI.atMs === XI + eI) continue;
                const AI = {
                    code: LI.code,
                    unbound: fI(LI)
                  },
                  SI = uI(AI),
                  GI = aI.get(SI);
                void 0 === GI ? aI.set(SI, {
                  key: AI,
                  presses: 1
                }) : GI.presses++
              }
              return [...aI].sort(((II, LI) => yI([II[0], II[1].presses], [LI[0], LI[1].presses]))).slice(0, AI).map((II => {
                let [, {
                  key: LI
                }] = II;
                return LI
              }))
            }(SI, aI, ve, ce),
            vI = `${TI};${HI.map((II=>uI(II))).join(",")}`;
          vI !== AI && (AI = vI, eI({
            bits: TI,
            presses: HI
          }))
        };
        return XI(), () => {
          cancelAnimationFrame(LI)
        }
      }), [II]), LI
    }

    function pe(II) {
      let {
        controller: LI,
        labels: eI
      } = II;
      const {
        bits: AI,
        presses: XI
      } = he(LI), aI = II => function(II, LI) {
        return 0 !== (II & 1 << KI.indexOf(LI))
      }(AI, II);
      return (0, JI.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, JI.jsx)("div", {
          className: "brv-input-slot",
          children: XI.map((II => {
            const LI = HI(II.code);
            return (0, JI.jsx)("span", {
              className: II.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: II.unbound ? eI.unboundKey(LI) : LI
            }, uI(II))
          }))
        }), (0, JI.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, JI.jsxs)("div", {
            className: "brv-keys",
            children: [(0, JI.jsx)("div", {
              className: "brv-keys-row",
              children: (0, JI.jsx)(Je, {
                label: "W",
                held: aI("forward")
              })
            }), (0, JI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, JI.jsx)(Je, {
                label: "A",
                held: aI("left")
              }), (0, JI.jsx)(Je, {
                label: "S",
                held: aI("backward")
              }), (0, JI.jsx)(Je, {
                label: "D",
                held: aI("right")
              })]
            }), (0, JI.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, JI.jsx)(Je, {
                label: "Shift",
                held: aI("sprint")
              }), (0, JI.jsx)(Je, {
                label: "Ctrl",
                held: aI("crouch")
              }), (0, JI.jsx)(Je, {
                label: "Space",
                held: aI("jump"),
                wide: !0
              })]
            })]
          }), (0, JI.jsx)("div", {
            className: "brv-mouse",
            children: Be.map((II => {
              let {
                action: LI,
                className: eI
              } = II;
              return (0, JI.jsx)("span", {
                className: `${eI}${aI(LI)?" brv-key-held":""}`
              }, LI)
            }))
          })]
        })]
      })
    }
    const ze = {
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
      fps: II => `${II} FPS`,
      keys: "Keys",
      unboundKey: II => `${II} does nothing here`,
      unboundKeys: II => `${II} did nothing`
    };

    function de(II) {
      let {
        path: LI
      } = II;
      return (0, JI.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, JI.jsx)("path", {
          d: LI
        })
      })
    }
    const Ce = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function we(II) {
      let {
        label: LI,
        onClick: eI,
        children: AI
      } = II;
      return (0, JI.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: LI,
        "aria-label": LI,
        onClick: eI,
        children: AI
      })
    }

    function me(II) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === II ? document.exitFullscreen() : II.requestFullscreen()).catch((II => {
        console.warn("Couldn't toggle fullscreen.", II)
      }))
    }

    function Ue(II) {
      let {
        data: LI,
        className: eI,
        autoPlay: XI = !1,
        options: aI,
        labels: KI = ze,
        onController: SI
      } = II;
      const fI = (0, AI.useRef)(null),
        GI = (0, AI.useRef)(null),
        uI = (0, AI.useRef)(aI);
      uI.current = aI;
      const yI = (0, AI.useRef)(XI);
      yI.current = XI;
      const TI = (0, AI.useRef)(SI);
      TI.current = SI;
      const [HI, vI] = (0, AI.useState)(null), [cI, BI] = (0, AI.useState)(null), [pI, zI] = (0, AI.useState)(!0), dI = () => {
        zI((II => !II))
      };
      (0, AI.useEffect)((() => {
        var II;
        ! function(II) {
          if (null !== II.getElementById(qL)) return;
          const LI = II.createElement("style");
          LI.id = qL, LI.textContent = gL, II.head.appendChild(LI)
        }(document);
        const eI = new He(fI.current, LI, uI.current),
          AI = eI.subscribe(BI);
        return vI(eI), null === (II = TI.current) || void 0 === II || II.call(TI, eI), yI.current && eI.play(), GI.current.focus({
          preventScroll: !0
        }), () => {
          var II;
          AI(), eI.destroy(), null === (II = TI.current) || void 0 === II || II.call(TI, null)
        }
      }), [LI]);
      const wI = null !== HI && HI.input.inputRecorded,
        mI = null === HI || null === cI ? void 0 : HI.chapters.findLast((II => HI.timeline.toPosition(II.startMs) <= cI.positionMs));
      return (0, JI.jsxs)("div", {
        ref: GI,
        className: void 0 === eI ? "brv-player" : `brv-player ${eI}`,
        tabIndex: 0,
        onKeyDown: II => {
          if (II.target instanceof HTMLSelectElement) return;
          if (" " === II.key && II.target !== II.currentTarget && II.target instanceof HTMLButtonElement) return;
          const LI = function(II) {
            let {
              key: LI,
              shiftKey: eI,
              ctrlKey: AI,
              metaKey: XI,
              altKey: aI
            } = II;
            if (AI || XI || aI) return null;
            const KI = Number(LI) - 1;
            if (/^[1-9]$/.test(LI) && KI < OI.length) return {
              type: "setSpeed",
              speed: OI[KI]
            };
            switch (LI.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: eI ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: eI ? 1e3 : 5e3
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
                  type: "chapter", direction: eI ? -1 : 1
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
          }(II);
          null !== LI && null !== HI && null !== cI && (II.preventDefault(), function(II, LI, eI, AI) {
            switch (LI.type) {
              case "togglePlay":
                II.togglePlay();
                break;
              case "seekBy":
                II.seekBy(LI.deltaMs);
                break;
              case "stepFrame":
                II.stepFrame(LI.direction);
                break;
              case "setSpeed":
                II.setSpeed(LI.speed);
                break;
              case "chapter":
                II.goToChapter(LI.direction);
                break;
              case "toggleSkipInactive":
                II.setSkipInactive(!eI.skipInactive);
                break;
              case "toggleFullscreen":
                me(AI.root);
                break;
              case "toggleKeys":
                AI.toggleKeys()
            }
          }(HI, LI, cI, {
            root: II.currentTarget,
            toggleKeys: dI
          }))
        },
        children: [(0, JI.jsxs)("div", {
          ref: fI,
          className: "brv-viewport",
          onClick: () => {
            null === HI || void 0 === HI || HI.togglePlay()
          },
          children: [null !== cI && null !== cI.notice && (0, JI.jsx)("div", {
            className: "brv-overlay",
            children: KI[cI.notice]
          }), null !== HI && pI && wI && (0, JI.jsx)(pe, {
            controller: HI,
            labels: KI
          })]
        }), null !== HI && null !== cI && (0, JI.jsxs)(JI.Fragment, {
          children: [(0, JI.jsx)(CI, {
            controller: HI,
            frames: HI.frames,
            input: HI.input,
            markers: HI.markers,
            inactiveRanges: HI.inactiveRanges,
            videoGaps: HI.videoGaps,
            labels: KI
          }), HI.chapters.length > 1 && (0, JI.jsx)("div", {
            className: "brv-chapters",
            children: HI.chapters.map((II => (0, JI.jsxs)("button", {
              type: "button",
              className: II === mI ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                HI.seekToPosition(HI.timeline.toPosition(II.startMs))
              },
              children: [II.label, " \xb7 ", hI(II.endMs - II.startMs)]
            }, II.startMs)))
          }), (0, JI.jsxs)("div", {
            className: "brv-controls",
            children: [(0, JI.jsx)(we, {
              label: cI.playing ? KI.pause : KI.play,
              onClick: () => {
                HI.togglePlay()
              },
              children: (0, JI.jsx)(de, {
                path: cI.playing ? Ce.pause : Ce.play
              })
            }), (0, JI.jsxs)("span", {
              className: "brv-time",
              children: [hI(cI.positionMs), " / ", hI(cI.durationMs)]
            }), (0, JI.jsx)("select", {
              className: "brv-speed",
              value: cI.speed,
              title: `${KI.speed} (1-${OI.length})`,
              "aria-label": KI.speed,
              onChange: II => {
                HI.setSpeed(Number(II.target.value))
              },
              children: OI.map((II => (0, JI.jsxs)("option", {
                value: II,
                children: [II, "x"]
              }, II)))
            }), (0, JI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": cI.skipInactive,
              title: `${KI.skipInactive} (S)`,
              onClick: () => {
                HI.setSkipInactive(!cI.skipInactive)
              },
              children: [(0, JI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), KI.skipInactive]
            }), wI && (0, JI.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": pI,
              title: `${KI.keys} (I)`,
              onClick: dI,
              children: [(0, JI.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), KI.keys]
            }), document.fullscreenEnabled && (0, JI.jsx)(we, {
              label: KI.fullscreen,
              onClick: () => {
                me(GI.current)
              },
              children: (0, JI.jsx)(de, {
                path: Ce.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var se = eI(7949);
    const We = ["bloxd.io", window.location.hostname];

    function Fe(II) {
      let {
        gameAnalyticsId: LI,
        recordingId: eI,
        userContext: XI,
        autoPlay: aI
      } = II;
      const {
        t: KI
      } = (0, mI.C)(), [SI, fI] = (0, AI.useState)({
        status: "loading"
      }), [GI, uI] = (0, AI.useState)(0), yI = (0, AI.useMemo)((() => function(II) {
        return {
          play: II("studio:replayPlay"),
          pause: II("studio:replayPause"),
          speed: II("studio:replaySpeed"),
          skipInactive: II("studio:replaySkipIdle"),
          fullscreen: II("studio:replayFullscreen"),
          tabHidden: II("studio:replayTabHidden"),
          videoFailed: II("studio:replayVideoFailed"),
          nothingToShow: II("studio:replayNothingToShow"),
          videoGap: II("studio:replayVideoGap"),
          error: II("general:error"),
          graphicsCrash: II("studio:replayMarkerGraphicsCrash"),
          death: II("studio:replayMarkerDeath"),
          fps: LI => II("studio:replayFps", {
            fps: LI
          }),
          keys: II("studio:replayKeys"),
          unboundKey: LI => II("studio:replayUnboundKey", {
            key: LI
          }),
          unboundKeys: LI => II("studio:replayUnboundKeys", {
            keys: LI
          })
        }
      }(KI)), [KI]), TI = (0, AI.useMemo)((() => ({
        resourceHosts: We,
        loadTelemetryChunk: lI.C,
        refreshUrls: async () => (0, lI.t)(await se.d.getReplay(XI, LI, eI)),
        segmentUrls: {
          load: async II => (await se.d.getReplaySegmentUrls(XI, LI, eI, II, [])).videoSegments,
          maxSequences: DI.e
        },
        telemetryUrls: {
          load: async II => (await se.d.getReplaySegmentUrls(XI, LI, eI, [], II)).telemetrySegments,
          maxSequences: DI.j
        }
      })), [LI, eI]);
      return (0, AI.useEffect)((() => {
        let II = !1;
        return fI({
          status: "loading"
        }), (0, lI.G)({
          getReplay: () => se.d.getReplay(XI, LI, eI),
          loadDomEvents: lI.A,
          onPreparing: () => {
            fI({
              status: "preparing"
            })
          },
          wait: II => new Promise((LI => {
            setTimeout(LI, II)
          })),
          isCancelled: () => II
        }).then((LI => {
          if (!II && null !== LI) {
            const II = (0, lI.x)(LI.replay, LI.domEvents, (II => KI("studio:replayVisit", {
              number: II
            })));
            fI({
              status: "loaded",
              value: II
            })
          }
        })).catch((LI => {
          console.error("Failed to load studio replay", LI), II || fI({
            status: "error",
            message: (0, lI.p)(LI, KI("studio:replayLoadFailed"))
          })
        })), () => {
          II = !0
        }
      }), [LI, eI, GI]), "loading" === SI.status ? (0, JI.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, JI.jsx)(sI.e, {})
      }) : "preparing" === SI.status ? (0, JI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, JI.jsx)(sI.e, {}), KI("studio:replayPreparing")]
      }) : "error" === SI.status ? (0, JI.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [SI.message, (0, JI.jsx)(WI.W, {
          onClick: () => {
            uI((II => II + 1))
          },
          children: KI("general:tryAgain")
        })]
      }) : (0, JI.jsx)(Ue, {
        className: "StudioReplayPlayer",
        data: SI.value,
        labels: yI,
        options: TI,
        autoPlay: aI || GI > 0
      })
    }

    function le(II) {
      let {
        onPlay: LI
      } = II;
      const {
        t: eI
      } = (0, mI.C)();
      return (0, JI.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": eI("general:play"),
        onClick: LI,
        children: (0, JI.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, JI.jsx)(FI.d, {
            name: "play"
          })
        })
      })
    }
    var ne = eI(1533);
    const De = lI.S.replay,
      Oe = lI.S.filters,
      Me = lI.S.endedAt,
      Ne = {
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
      Ze = {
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

    function je(II) {
      let {
        item: LI,
        selected: eI,
        onSelect: AI
      } = II;
      const {
        t: XI
      } = (0, mI.C)(), KI = (0, lI.q)(LI);
      return (0, JI.jsxs)("button", {
        type: "button",
        className: aI()("StudioReplayListItem", {
          StudioReplayListItemSelected: eI
        }),
        onClick: AI,
        children: [(0, JI.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, JI.jsx)("span", {
            children: (0, lI.m)(LI.startedAtMs)
          }), (0, JI.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: hI(LI.inGameDurationMs)
          })]
        }), KI.length > 0 && (0, JI.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: KI.map((II => (0, JI.jsx)("span", {
            className: aI()("StudioReplayTag", `StudioReplayTag-${II}`),
            children: XI(Ze[II])
          }, II)))
        })]
      })
    }

    function Qe(II) {
      let {
        gameAnalyticsId: LI,
        userContext: eI,
        availability: AI
      } = II;
      const {
        t: XI
      } = (0, mI.C)();
      return "on" === AI ? (0, JI.jsx)(ie, {
        gameAnalyticsId: LI,
        userContext: eI
      }) : "failed" === AI ? (0, JI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, JI.jsx)(FI.d, {
          name: "face-dizzy"
        }), XI("studio:replaysStartFailed"), (0, JI.jsx)(WI.W, {
          onClick: () => {
            wI.c.startNow()
          },
          children: XI("general:tryAgain")
        })]
      }) : (0, JI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, JI.jsx)(sI.e, {})
      })
    }

    function ie(II) {
      var LI, eI;
      let {
        gameAnalyticsId: XI,
        userContext: KI
      } = II;
      const {
        t: SI
      } = (0, mI.C)(), fI = function(II, LI) {
        const {
          t: eI
        } = (0, mI.C)(), [XI, aI] = (0, AI.useState)({
          status: "loading"
        });
        return (0, AI.useEffect)((() => {
          let AI = !1;
          return aI({
            status: "loading"
          }), se.d.listReplays(LI, II).then((II => {
            AI || aI({
              status: "loaded",
              value: II
            })
          })).catch((II => {
            console.error("Failed to list studio replays", II), AI || aI({
              status: "error",
              message: (0, lI.p)(II, eI("studio:replaysLoadFailed"))
            })
          })), () => {
            AI = !0
          }
        }), [II]), XI
      }(XI, KI), [GI, uI] = (0, UI.o)(), yI = (0, lI.M)(GI.get(Oe)), TI = (0, lI.I)(GI.get(Me)), HI = GI.get(De), vI = "loaded" === fI.status ? (0, lI.b)(fI.value.recordings, yI, TI) : [], cI = "loaded" === fI.status ? (0, lI.T)(fI.value.recordings, vI, HI) : [], BI = null !== (LI = null !== HI && void 0 !== HI ? HI : null === (eI = cI[0]) || void 0 === eI ? void 0 : eI.recordingId) && void 0 !== LI ? LI : null, [hI, pI] = (0, AI.useState)(HI), [zI, dI] = (0, AI.useState)(!1), CI = (0, AI.useRef)(null), wI = (0, AI.useRef)(null !== HI), DI = (0, AI.useRef)(null);

      function OI(II) {
        II === hI && II === BI || (DI.current = null, wI.current = !0, dI(!0), pI(II), uI((LI => {
          (0, UI.j)(LI, De, II)
        }), {
          push: !0
        }))
      }

      function MI(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        BI !== hI && (DI.current = BI), uI((eI => {
          (0, UI.j)(eI, De, BI), (0, UI.j)(eI, Oe, (0, lI.i)(II)), LI && (0, UI.j)(eI, Me, null)
        }))
      }
      if ((0, AI.useEffect)((() => {
          null !== HI && HI !== DI.current && pI(HI)
        }), [HI]), (0, AI.useEffect)((() => {
          wI.current && null !== CI.current && (wI.current = !1, CI.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [hI, fI.status]), "loading" === fI.status) return (0, JI.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, JI.jsx)(sI.e, {})
      });
      if ("error" === fI.status) return (0, JI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, JI.jsx)(FI.d, {
          name: "face-dizzy"
        }), fI.message]
      });
      const {
        recordings: NI,
        dailyQuota: ZI
      } = fI.value;
      if (0 === NI.length) return (0, JI.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, JI.jsx)(FI.d, {
          name: "video"
        }), SI(0 === ZI ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const jI = lI.Q.filter((II => NI.some((LI => (0, lI.H)(LI, II))))),
        QI = BI !== hI;
      return (0, JI.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, JI.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== TI && (0, JI.jsxs)(WI.W, {
            active: !0,
            onClick: () => {
              MI(yI, !0)
            },
            children: [SI("studio:replaysFilterEndedAt", {
              minutes: (0, nI.s)(TI.minute, TI.orLonger ? TI.minute : 1 / 0)
            }), (0, JI.jsx)(FI.d, {
              name: "xmark"
            })]
          }), jI.map((II => (0, JI.jsx)(WI.W, {
            active: yI.includes(II),
            onClick: () => {
              ! function(II) {
                MI(yI.includes(II) ? yI.filter((LI => LI !== II)) : [...yI, II])
              }(II)
            },
            children: SI(Ne[II])
          }, II))), ZI > 0 && (0, JI.jsx)("span", {
            className: "StudioReplaysQuota",
            children: SI("studio:replaysQuota", {
              count: ZI
            })
          })]
        }), (0, JI.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, JI.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === vI.length && (0, JI.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [SI("studio:replaysNoMatch"), (0, JI.jsx)(WI.W, {
                onClick: () => {
                  MI([], !0)
                },
                children: SI("studio:replaysClearFilters")
              })]
            }), cI.map((II => (0, JI.jsx)(je, {
              item: II,
              selected: II.recordingId === BI,
              onSelect: () => {
                OI(II.recordingId)
              }
            }, II.recordingId)))]
          }), null !== BI && (0, JI.jsxs)(ne.b, {
            level: 2,
            surface: "page",
            ref: CI,
            className: aI()("StudioReplayViewer", {
              StudioReplayViewerWaiting: QI
            }),
            children: [!QI && (0, JI.jsx)(Fe, {
              gameAnalyticsId: XI,
              recordingId: BI,
              userContext: KI,
              autoPlay: zI
            }, BI), QI && (0, JI.jsx)(le, {
              onPlay: () => {
                OI(BI)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);