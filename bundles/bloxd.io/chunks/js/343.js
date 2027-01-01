export const id = 343;
export const ids = [343];
export const modules = {
  44611: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => HI
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC);
    const gC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      yC = 3e3;

    function kC(CC, FC) {
      return 0 !== (CC & 1 << gC.indexOf(FC))
    }

    function GC(CC) {
      return CC.down && CC.inPlay && !CC.bound
    }

    function vC(CC, FC) {
      let zC = 0,
        IC = CC.length;
      for (; zC < IC;) {
        const wC = zC + IC >> 1;
        CC[wC].atMs <= FC ? zC = wC + 1 : IC = wC
      }
      return zC - 1
    }

    function pC(CC, FC) {
      const zC = vC(CC, FC);
      return zC < 0 ? 0 : CC[zC].bits
    }

    function nC(CC, FC, zC, IC) {
      const wC = Math.floor(FC / zC) * zC,
        cC = new Map;
      for (let gC = vC(CC, wC + zC); gC >= 0 && CC[gC].atMs >= wC; gC--) {
        const FC = CC[gC];
        if (!FC.down || !FC.inPlay || FC.atMs === wC + zC) continue;
        const IC = {
            code: FC.code,
            unbound: GC(FC)
          },
          yC = MC(IC),
          kC = cC.get(yC);
        void 0 === kC ? cC.set(yC, {
          key: IC,
          presses: 1
        }) : kC.presses++
      }
      return [...cC].sort(((CC, FC) => NC([CC[0], CC[1].presses], [FC[0], FC[1].presses]))).slice(0, IC).map((CC => {
        let [, {
          key: FC
        }] = CC;
        return FC
      }))
    }

    function MC(CC) {
      let {
        code: FC,
        unbound: zC
      } = CC;
      return `${FC}:${zC}`
    }

    function NC(CC, FC) {
      return FC[1] - CC[1] || (CC[0] < FC[0] ? -1 : 1)
    }

    function iC(CC) {
      const FC = [];
      for (const IC of CC) {
        var zC;
        if (!GC(IC)) continue;
        let CC = FC.at(-1);
        (void 0 === CC || IC.atMs - CC.endMs > yC) && (CC = {
          startMs: IC.atMs,
          endMs: IC.atMs,
          counts: new Map
        }, FC.push(CC)), CC.endMs = IC.atMs, CC.counts.set(IC.code, (null !== (zC = CC.counts.get(IC.code)) && void 0 !== zC ? zC : 0) + 1)
      }
      return FC.map((CC => {
        let {
          startMs: FC,
          endMs: zC,
          counts: IC
        } = CC;
        return {
          startMs: FC,
          endMs: zC,
          keys: [...IC].sort(NC)
        }
      }))
    }
    const tC = {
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

    function JC(CC) {
      var FC;
      const zC = tC[CC];
      if (void 0 !== zC) return zC;
      const IC = null !== (FC = /^(?:Key|Digit)(.)$/.exec(CC)) && void 0 !== FC ? FC : /^Numpad(.+)$/.exec(CC);
      return null !== IC ? CC.startsWith("Numpad") ? `Num ${IC[1]}` : IC[1] : CC
    }
    const fC = 250,
      UC = 60;

    function SC(CC, FC, zC) {
      const IC = Math.max(1, Math.min(zC, Math.floor(FC.durationMs / fC))),
        wC = FC.durationMs / IC,
        cC = new Array(IC).fill(0);
      for (const gC of CC) FC.contains(gC.atMs) && cC[Math.min(IC - 1, Math.floor(FC.toPosition(gC.atMs) / wC))]++;
      return {
        bucketMs: wC,
        fps: cC.map((CC => 0 === CC ? null : 1e3 * CC / wC))
      }
    }

    function PC(CC, FC) {
      const zC = Math.max(0, Math.min(CC.fps.length - 1, Math.floor(FC / CC.bucketMs))),
        IC = CC.fps[zC];
      return null === IC ? null : Math.round(IC)
    }

    function WC(CC, FC, zC, IC, wC, cC) {
      CC.clearRect(0, 0, zC, IC);
      const gC = zC / FC.fps.length;
      FC.fps.forEach(((FC, zC) => {
        if (null === FC) return;
        const yC = Math.max(1, Math.min(FC, UC) / UC * IC);
        CC.fillStyle = FC < wC ? cC.lowFps : cC.fps, CC.fillRect(zC * gC, IC - yC, Math.max(1, gC), yC)
      }))
    }

    function VC(CC, FC, zC) {
      const IC = Math.max(1, FC.durationMs) / zC,
        wC = new Array(zC).fill(0),
        cC = new Array(zC).fill(0);
      for (const gC of CC) {
        if (!gC.down || !FC.contains(gC.atMs)) continue;
        const CC = Math.min(zC - 1, Math.floor(FC.toPosition(gC.atMs) / IC));
        wC[CC]++, GC(gC) && cC[CC]++
      }
      return {
        presses: wC,
        unbound: cC
      }
    }

    function aC(CC, FC, zC, IC, wC) {
      CC.clearRect(0, 0, zC, IC);
      const cC = zC / FC.presses.length;
      FC.presses.forEach(((zC, gC) => {
        if (0 === zC) return;
        const yC = FC.unbound[gC] > 0;
        CC.globalAlpha = yC ? 1 : Math.min(1, .35 + .15 * zC), CC.fillStyle = yC ? wC.unbound : wC.presses, CC.fillRect(gC * cC, 0, Math.max(yC ? 2 : 1, cC), IC)
      })), CC.globalAlpha = 1
    }
    var HC = zC(1449);
    const RC = 6;

    function OC(CC) {
      const FC = Math.max(0, Math.floor(CC / 1e3)),
        zC = Math.floor(FC / 3600),
        IC = Math.floor(FC % 3600 / 60),
        wC = String(FC % 60).padStart(2, "0");
      return zC > 0 ? `${zC}:${String(IC).padStart(2,"0")}:${wC}` : `${IC}:${wC}`
    }

    function bC(CC, FC) {
      return getComputedStyle(CC).getPropertyValue(FC).trim()
    }

    function xC(CC, FC) {
      switch (CC.kind) {
        case "note":
          return CC.label;
        case "hidden":
          return FC.tabHidden;
        default:
          return FC[CC.kind]
      }
    }

    function ZC(CC) {
      let {
        draw: FC,
        className: zC
      } = CC;
      const wC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        const CC = wC.current,
          zC = CC.getContext("2d");
        if (null === FC || null === zC) return;
        const {
          clientWidth: IC,
          clientHeight: cC
        } = CC, gC = window.devicePixelRatio;
        CC.width = Math.round(IC * gC), CC.height = Math.round(cC * gC), zC.setTransform(gC, 0, 0, gC, 0, 0), FC(zC, IC, cC, CC)
      }), [FC]), (0, HC.jsx)("canvas", {
        ref: wC,
        className: zC
      })
    }

    function EC(CC, FC, zC) {
      (0, IC.useEffect)((() => {
        let IC = 0,
          wC = NaN;
        const cC = () => {
          var gC;
          IC = requestAnimationFrame(cC);
          const yC = (null !== (gC = FC.current) && void 0 !== gC ? gC : CC.getPositionMs()) / Math.max(1, CC.timeline.durationMs) * 100;
          yC !== wC && (wC = yC, zC.current.style.setProperty("--brv-position", `${yC}%`))
        };
        return cC(), () => {
          cancelAnimationFrame(IC)
        }
      }), [CC])
    }

    function QC(CC) {
      let {
        controller: FC,
        frames: zC,
        input: wC,
        markers: cC,
        inactiveRanges: gC,
        videoGaps: yC,
        labels: kC
      } = CC;
      const {
        timeline: GC
      } = FC, vC = (0, IC.useRef)(null), [pC, nC] = (0, IC.useState)(0), [MC, NC] = (0, IC.useState)(null), tC = (0, IC.useRef)(null), fC = Math.max(1, GC.durationMs);
      EC(FC, tC, vC), (0, IC.useEffect)((() => {
        const CC = vC.current,
          FC = new ResizeObserver((() => {
            nC(CC.clientWidth)
          }));
        return FC.observe(CC), () => {
          FC.disconnect()
        }
      }), []);
      const UC = (0, IC.useMemo)((() => 0 === pC ? null : SC(zC, GC, Math.round(pC))), [zC, GC, pC]),
        QC = FC.lowFps,
        DC = (0, IC.useMemo)((() => null === UC ? null : (CC, FC, zC, IC) => {
          WC(CC, UC, FC, zC, QC, {
            fps: bC(IC, "--brv-fps"),
            lowFps: bC(IC, "--brv-low-fps")
          })
        }), [UC, QC]),
        uC = (0, IC.useMemo)((() => {
          if (0 === pC || !wC.inputRecorded) return null;
          const CC = VC(wC.keys, GC, Math.max(1, Math.round(pC)));
          return (FC, zC, IC, wC) => {
            aC(FC, CC, zC, IC, {
              presses: bC(wC, "--brv-key-press"),
              unbound: bC(wC, "--brv-key-unbound")
            })
          }
        }), [wC, GC, pC]),
        qC = (0, IC.useMemo)((() => iC(wC.keys.filter((CC => GC.contains(CC.atMs))))), [wC.keys, GC]),
        dC = CC => GC.toPosition(CC) / fC * 100,
        hC = CC => dC(CC) / 100 * pC,
        TC = CC => {
          const FC = vC.current.getBoundingClientRect();
          return {
            px: CC - FC.left,
            positionMs: Math.max(0, Math.min(FC.width, CC - FC.left)) / FC.width * fC
          }
        },
        BC = null === MC || 0 === pC ? null : {
          px: MC,
          positionMs: Math.max(0, Math.min(pC, MC)) / pC * fC
        },
        XC = null === BC || null === UC ? null : PC(UC, BC.positionMs),
        mC = null !== BC && yC.some((CC => BC.px >= hC(CC.startMs) && BC.px < hC(CC.endMs))),
        LC = null === BC ? void 0 : cC.find((CC => {
          var FC;
          return BC.px >= hC(CC.atMs) - RC && BC.px <= hC(null !== (FC = CC.endMs) && void 0 !== FC ? FC : CC.atMs) + RC
        })),
        lC = null === BC ? void 0 : qC.find((CC => BC.px >= hC(CC.startMs) - RC && BC.px <= hC(CC.endMs) + RC));
      return (0, HC.jsxs)("div", {
        ref: vC,
        className: wC.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: CC => {
          CC.currentTarget.setPointerCapture(CC.pointerId);
          const FC = TC(CC.clientX);
          NC(FC.px), tC.current = FC.positionMs
        },
        onPointerMove: CC => {
          const FC = TC(CC.clientX);
          NC(FC.px), null !== tC.current && (tC.current = FC.positionMs)
        },
        onPointerUp: CC => {
          null !== tC.current && (FC.seekToPosition(TC(CC.clientX).positionMs), tC.current = null)
        },
        onPointerCancel: () => {
          tC.current = null, NC(null)
        },
        onPointerLeave: () => {
          NC(null)
        },
        children: [(0, HC.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, HC.jsx)(ZC, {
            draw: DC,
            className: "brv-seekbar-canvas"
          }), gC.map((CC => {
            const FC = dC(CC.startMs);
            return (0, HC.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${FC}%`,
                width: dC(CC.endMs) - FC + "%"
              }
            }, CC.startMs)
          })), yC.map((CC => {
            const FC = dC(CC.startMs);
            return (0, HC.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${FC}%`,
                width: dC(CC.endMs) - FC + "%"
              }
            }, CC.startMs)
          })), (0, HC.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== BC && (0, HC.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: BC.px
            }
          })]
        }), wC.inputRecorded && (0, HC.jsx)(ZC, {
          draw: uC,
          className: "brv-seekbar-input"
        }), (0, HC.jsx)("div", {
          className: "brv-seekbar-markers",
          children: cC.map(((CC, FC) => {
            var zC;
            const IC = dC(CC.atMs),
              wC = void 0 !== CC.endMs;
            return (0, HC.jsx)("div", {
              className: `brv-marker brv-marker-${CC.kind}${wC?" brv-marker-range":""}`,
              style: {
                left: `${IC}%`,
                width: wC ? dC(null !== (zC = CC.endMs) && void 0 !== zC ? zC : CC.atMs) - IC + "%" : void 0
              }
            }, FC)
          }))
        }), (0, HC.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== BC && (0, HC.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: BC.px
          },
          children: [OC(BC.positionMs), null !== XC && ` \xb7 ${kC.fps(XC)}`, void 0 !== LC && ` \xb7 ${xC(LC,kC)}`, mC && ` \xb7 ${kC.videoGap}`, void 0 !== lC && ` \xb7 ${kC.unboundKeys((eC=lC.keys,eC.map((CC=>{let[FC,zC]=CC;return zC>1?`${JC(FC)} \xd7${zC}`:JC(FC)})).join(", ")))}`]
        })]
      });
      var eC
    }
    var DC = zC(8077),
      uC = zC(1598),
      qC = zC(7874),
      dC = zC(2009),
      hC = zC(1992),
      TC = zC(1918),
      BC = zC(10541),
      XC = zC(8990),
      mC = zC(8983);
    const LC = [.5, 1, 2, 4, 8, 16];

    function lC(CC) {
      let {
        key: FC,
        shiftKey: zC,
        ctrlKey: IC,
        metaKey: wC,
        altKey: cC
      } = CC;
      if (IC || wC || cC) return null;
      const gC = Number(FC) - 1;
      if (/^[1-9]$/.test(FC) && gC < LC.length) return {
        type: "setSpeed",
        speed: LC[gC]
      };
      switch (FC.toLowerCase()) {
        case " ":
        case "k":
          return {
            type: "togglePlay"
          };
        case "arrowleft":
          return {
            type: "seekBy", deltaMs: zC ? -1e3 : -5e3
          };
        case "arrowright":
          return {
            type: "seekBy", deltaMs: zC ? 1e3 : 5e3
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
            type: "chapter", direction: zC ? -1 : 1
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
    var eC = zC(44620);

    function sC(CC) {
      const FC = CC.filter((CC => CC.endMs > CC.startMs)).sort(((CC, FC) => CC.startMs - FC.startMs)),
        zC = [];
      for (const IC of FC) {
        const CC = zC.at(-1);
        void 0 !== CC && IC.startMs <= CC.endMs ? CC.endMs = Math.max(CC.endMs, IC.endMs) : zC.push({
          ...IC
        })
      }
      return zC
    }

    function jC(CC, FC) {
      const zC = [];
      for (const IC of CC) {
        let CC = IC.startMs;
        for (const wC of FC) wC.endMs <= CC || wC.startMs >= IC.endMs || (wC.startMs > CC && zC.push({
          startMs: CC,
          endMs: wC.startMs
        }), CC = Math.max(CC, wC.endMs));
        CC < IC.endMs && zC.push({
          startMs: CC,
          endMs: IC.endMs
        })
      }
      return zC
    }
    class KC {
      constructor(CC) {
        this.Tn = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Tn = sC(CC), this.positionStarts = [];
        let FC = 0;
        for (const zC of this.Tn) this.positionStarts.push(FC), FC += zC.endMs - zC.startMs;
        this.durationMs = FC
      }
      get startMs() {
        var CC, FC;
        return null !== (CC = null === (FC = this.Tn[0]) || void 0 === FC ? void 0 : FC.startMs) && void 0 !== CC ? CC : 0
      }
      get endMs() {
        var CC, FC;
        return null !== (CC = null === (FC = this.Tn.at(-1)) || void 0 === FC ? void 0 : FC.endMs) && void 0 !== CC ? CC : 0
      }
      toPosition(CC) {
        for (let FC = 0; FC < this.Tn.length; FC++) {
          const zC = this.Tn[FC];
          if (CC < zC.endMs) return this.positionStarts[FC] + Math.max(0, CC - zC.startMs)
        }
        return this.durationMs
      }
      toTime(CC) {
        const FC = Math.max(0, Math.min(this.durationMs, CC));
        for (let zC = this.Tn.length - 1; zC >= 0; zC--)
          if (FC >= this.positionStarts[zC]) return this.Tn[zC].startMs + (FC - this.positionStarts[zC]);
        return this.startMs
      }
      contains(CC) {
        return this.Tn.some((FC => CC >= FC.startMs && CC < FC.endMs))
      }
      nextPlayableTime(CC) {
        for (const FC of this.Tn) {
          if (CC < FC.startMs) return FC.startMs;
          if (CC < FC.endMs) return CC
        }
        return null
      }
    }

    function YC(CC) {
      return [...CC].sort(((CC, FC) => CC.startMs - FC.startMs))
    }

    function rC(CC, FC) {
      let zC = 1 / 0,
        IC = -1 / 0;
      const wC = CC => {
        zC = Math.min(zC, CC), IC = Math.max(IC, CC)
      };
      for (const cC of [...CC.videoSegments, ...CC.telemetryChunks]) wC(cC.startMs), wC(cC.endMs);
      for (const cC of CC.domEvents) wC(FC.toEpoch(cC.timestamp));
      return zC < IC ? {
        startMs: zC,
        endMs: IC
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class AC {
      constructor(CC, FC) {
        this.wallNowMs = FC, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = CC, this.anchorWallMs = FC()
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
      timeAtWall(CC) {
        return this.playingState ? this.anchorTimeMs + (CC - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(CC) {
        this.anchorTimeMs = CC, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(CC) {
        this.reanchor(), this.speedState = CC
      }
      reanchor() {
        const CC = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(CC), this.anchorWallMs = CC
      }
    }
    const oC = "bloxd-clock";
    class CF {
      constructor(CC) {
        this.samples = void 0, this.samples = [];
        for (const zC of CC) {
          var FC;
          const CC = zC.data;
          zC.type === eC.c.Custom && (null === CC || void 0 === CC ? void 0 : CC.tag) === oC && "number" === typeof(null === (FC = CC.payload) || void 0 === FC ? void 0 : FC.epochMs) && this.samples.push({
            domMs: zC.timestamp,
            offsetMs: CC.payload.epochMs - zC.timestamp
          })
        }
        this.samples.sort(((CC, FC) => CC.domMs - FC.domMs))
      }
      toEpoch(CC) {
        return CC + this.offsetAtDom(CC)
      }
      toDom(CC) {
        return CC - this.offsetAtDom(CC)
      }
      offsetAtDom(CC) {
        var FC, zC;
        let IC = 0,
          wC = this.samples.length - 1;
        for (; IC < wC;) {
          const FC = Math.ceil((IC + wC) / 2);
          this.samples[FC].domMs <= CC ? IC = FC : wC = FC - 1
        }
        return null !== (FC = null === (zC = this.samples[IC]) || void 0 === zC ? void 0 : zC.offsetMs) && void 0 !== FC ? FC : 0
      }
    }
    const FF = new Set([eC.d.MouseMove, eC.d.MouseInteraction, eC.d.Scroll, eC.d.Input, eC.d.TouchMove, eC.d.Drag]),
      zF = "bloxd-active",
      IF = "player_death",
      wF = "error",
      cF = {
        $exception: "error",
        [wF]: "error",
        death: "death",
        [IF]: "death"
      };

    function gF(CC, FC) {
      const zC = [];
      let IC = null;
      for (const {
          atMs: wC,
          event: cC
        }
        of CC.events) "hidden" === cC && null === IC ? IC = wC : "visible" === cC && null !== IC && (zC.push({
        startMs: IC,
        endMs: wC
      }), IC = null);
      return null !== IC && zC.push({
        startMs: IC,
        endMs: FC
      }), sC(zC)
    }

    function yF(CC) {
      const FC = [];
      for (const zC of CC) {
        const CC = FC.at(-1);
        void 0 !== CC && zC.atMs - CC.endMs <= 5e3 ? CC.endMs = zC.atMs : FC.push({
          startMs: zC.atMs,
          endMs: zC.atMs
        })
      }
      return FC
    }

    function kF(CC, FC, zC) {
      return jC(yF(CC), sC([...FC, ...zC])).filter((CC => CC.endMs - CC.startMs >= 1e3))
    }

    function GF(CC) {
      var FC, zC, IC;
      return CC.type === eC.c.IncrementalSnapshot ? FF.has(null !== (zC = null === (IC = CC.data) || void 0 === IC ? void 0 : IC.source) && void 0 !== zC ? zC : -1) : CC.type === eC.c.Custom && (null === (FC = CC.data) || void 0 === FC ? void 0 : FC.tag) === zF
    }
    const vF = {
        [eC.f.MouseDown]: "mouse",
        [eC.f.TouchStart]: "touch"
      },
      pF = {
        [eC.f.MouseUp]: "mouse",
        [eC.f.TouchEnd]: "touch",
        [eC.f.TouchCancel]: "touch"
      };

    function nF(CC) {
      var FC, zC;
      const IC = CC.data;
      if (CC.type !== eC.c.IncrementalSnapshot || (null === IC || void 0 === IC ? void 0 : IC.source) !== eC.d.MouseInteraction) return null;
      const wC = vF[null !== (FC = IC.type) && void 0 !== FC ? FC : -1],
        cC = null !== wC && void 0 !== wC ? wC : pF[null !== (zC = IC.type) && void 0 !== zC ? zC : -1];
      return void 0 === cC ? null : {
        kind: 1 === IC.pointerType ? "touch" : cC,
        change: void 0 === wC ? -1 : 1
      }
    }

    function MF(CC) {
      var FC;
      return CC.type === eC.c.IncrementalSnapshot && (null === (FC = CC.data) || void 0 === FC ? void 0 : FC.source) === eC.d.Scroll
    }

    function NF(CC, FC, zC) {
      const IC = [],
        wC = {},
        cC = (CC, FC) => {
          const zC = wC[CC];
          void 0 !== zC && (IC.push({
            startMs: zC.sinceMs,
            endMs: Math.min(FC, zC.sinceMs + 6e4)
          }), delete wC[CC])
        };
      let gC = 0;
      const yC = CC => {
        for (; gC < zC.length && zC[gC].startMs <= CC; gC++) cC("mouse", zC[gC].startMs), cC("touch", zC[gC].startMs)
      };
      for (const kC of CC) {
        const CC = FC.toEpoch(kC.timestamp);
        yC(CC);
        for (const FC of ["mouse", "touch"]) void 0 !== wC[FC] && CC - wC[FC].sinceMs > 6e4 && cC(FC, CC);
        if (MF(kC)) cC("touch", CC);
        else {
          const FC = nF(kC),
            zC = null === FC ? void 0 : wC[FC.kind];
          1 === (null === FC || void 0 === FC ? void 0 : FC.change) && void 0 === zC ? wC[FC.kind] = {
            count: 1,
            sinceMs: CC
          } : null !== FC && void 0 !== zC && (zC.count += FC.change, 0 === zC.count && cC(FC.kind, CC))
        }
        GF(kC) && IC.push({
          startMs: CC,
          endMs: CC
        })
      }
      return yC(1 / 0), cC("mouse", 1 / 0), cC("touch", 1 / 0), IC.sort(((CC, FC) => CC.startMs - FC.startMs))
    }

    function iF(CC, FC, zC, IC) {
      const wC = [...FC];
      if (CC.length > 0) {
        let FC = zC.startMs;
        for (const cC of [...CC, {
            startMs: zC.endMs,
            endMs: zC.endMs
          }]) {
          const CC = cC.startMs - 1e3;
          CC - FC >= IC && wC.push({
            startMs: FC,
            endMs: CC
          }), FC = Math.max(FC, cC.endMs)
        }
      }
      return sC(wC).filter((CC => CC.endMs - CC.startMs >= IC))
    }

    function tF(CC, FC) {
      const zC = [];
      for (const gC of CC)
        if (gC.type === eC.c.Custom) {
          var IC;
          const CC = null === (IC = gC.data) || void 0 === IC ? void 0 : IC.tag,
            wC = void 0 === CC ? void 0 : cF[CC];
          void 0 !== wC && zC.push({
            kind: wC,
            atMs: FC.toEpoch(gC.timestamp)
          })
        } else if (gC.type === eC.c.Plugin) {
        var wC, cC;
        const CC = gC.data;
        "rrweb/console@1" !== (null === CC || void 0 === CC ? void 0 : CC.plugin) || "error" !== (null === (wC = CC.payload) || void 0 === wC ? void 0 : wC.level) && "assert" !== (null === (cC = CC.payload) || void 0 === cC ? void 0 : cC.level) || zC.push({
          kind: "error",
          atMs: FC.toEpoch(gC.timestamp)
        })
      }
      return zC
    }

    function JF(CC) {
      const {
        timeline: FC
      } = CC;
      return [...tF(CC.domEvents, CC.domClock), ...CC.telemetry.events.filter((CC => {
        let {
          event: FC
        } = CC;
        return "contextLost" === FC
      })).map((CC => {
        let {
          atMs: FC
        } = CC;
        return {
          kind: "graphicsCrash",
          atMs: FC
        }
      })), ...CC.hidden.map((CC => ({
        kind: "hidden",
        atMs: CC.startMs,
        endMs: CC.endMs
      }))), ...CC.extraMarkers].filter((CC => CC.atMs >= FC.startMs && CC.atMs <= FC.endMs && (FC.contains(CC.atMs) || FC.contains(CC.atMs - 1)))).sort(((CC, FC) => CC.atMs - FC.atMs))
    }
    const fF = 3e6;
    class UF {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fF;
        this.fetchUrls = CC, this.onUrls = FC, this.wallNowMs = zC, this.refreshableAfterMs = IC, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = zC()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const CC = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        CC > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), CC) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(CC) {
        this.inFlight = !0;
        const FC = this.wallNowMs();
        this.lastRefreshWallMs = FC;
        let zC = !1;
        CC().then((CC => {
          this.destroyed || (this.urlsFetchedAtWallMs = FC, this.onUrls(CC))
        })).catch((CC => {
          console.error("Failed to refresh the replay's URLs.", CC), zC = !0
        })).finally((() => {
          this.inFlight = !1, zC && this.request()
        }))
      }
    }
    class SF {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fF;
        this.source = CC, this.description = FC, this.wallNowMs = zC, this.refreshableAfterMs = IC, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(CC) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const FC = this.wallNowMs();
        for (const zC of CC) this.entries.set(zC.sequence, {
          urls: zC,
          fetchedAtWallMs: FC
        })
      }
      get(CC) {
        const FC = this.getFresh(CC);
        return null !== FC ? FC : null === this.source || this.unavailable.has(CC) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(CC) {
        return null === this.getFresh(CC) && !this.unavailable.has(CC)
      }
      request(CC) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const FC = CC.filter((CC => this.needs(CC)));
        FC.length > 0 && this.fetch(this.source, FC.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(CC) {
        const FC = this.entries.get(CC);
        return void 0 === FC ? null : null === this.source || this.wallNowMs() - FC.fetchedAtWallMs < this.refreshableAfterMs ? FC.urls : null
      }
      fetch(CC, FC) {
        this.inFlight = !0;
        const zC = this.wallNowMs();
        CC.load(FC).then((CC => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const IC = new Set;
          for (const FC of CC) this.entries.set(FC.sequence, {
            urls: FC,
            fetchedAtWallMs: zC
          }), IC.add(FC.sequence);
          for (const zC of FC) IC.has(zC) || (console.warn(`Replay sequence ${zC} has no ${this.description}.`), this.unavailable.add(zC))
        })).catch((CC => {
          console.error(`Failed to fetch the replay's ${this.description}.`, CC), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class PF {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          gC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fF;
        this.load = FC, this.onLoaded = zC, this.onFailed = IC, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = VF([]), this.hidden = [], this.destroyed = !1, this.chunks = [...CC].sort(((CC, FC) => CC.startMs - FC.startMs)).map((CC => ({
          chunk: CC,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new SF(wC, "telemetry URLs", cC, gC), this.urls.reset(RF(CC))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((CC => "loaded" === CC.status)).length
      }
      update(CC, FC, zC) {
        if (null === this.load || this.destroyed) return;
        const IC = FC.toPosition(CC),
          wC = FC.toTime(IC - 1e4),
          cC = FC.toTime(IC + 6e4 * Math.max(1, zC)),
          gC = FC.toTime(IC + 12e4 * Math.max(1, zC)),
          yC = this.chunks.filter((CC => "idle" === CC.status && CC.chunk.endMs >= wC && CC.chunk.startMs <= gC)).sort(((FC, zC) => OF(CC, FC.chunk) - OF(CC, zC.chunk)));
        this.urls.request(yC.flatMap((CC => {
          var FC;
          let {
            chunk: zC
          } = CC;
          return null !== (FC = zC.sequence) && void 0 !== FC ? FC : []
        })));
        for (const kC of yC) {
          if (this.loading >= 3) return;
          const CC = kC.chunk.startMs <= cC ? this.getUrl(kC.chunk) : null;
          null !== CC && this.startLoad(kC, CC, this.load)
        }
      }
      replaceUrls(CC) {
        this.urls.reset(RF(CC));
        for (const FC of this.chunks) {
          const zC = CC.find((CC => CC.startMs === FC.chunk.startMs && CC.endMs === FC.chunk.endMs));
          void 0 !== zC && (FC.chunk = zC, "failed" === FC.status && (FC.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(CC) {
        var FC;
        if (void 0 === CC.sequence) return null !== (FC = CC.url) && void 0 !== FC ? FC : null;
        const zC = this.urls.get(CC.sequence);
        return "string" === typeof zC ? null : zC.url
      }
      startLoad(CC, FC, zC) {
        CC.status = "loading", CC.attempts++, this.loading++, zC(FC).then((FC => {
          this.destroyed || (CC.status = "loaded", CC.telemetry = FC, this.merge(), this.onLoaded())
        })).catch((FC => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${CC.chunk.startMs}-${CC.chunk.endMs}.`, FC), CC.status = CC.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const CC = WF(this.chunks);
        this.merged = VF(CC.map((CC => CC.telemetry))), this.hidden = CC.flatMap((CC => gF(CC.telemetry, CC.endMs)))
      }
    }

    function WF(CC) {
      const FC = [];
      let zC = !1;
      for (const IC of CC) {
        const CC = FC.at(-1);
        if (null === IC.telemetry) {
          zC = !1;
          continue
        }
        const wC = aF(IC.telemetry, IC.chunk);
        void 0 !== CC && zC && IC.chunk.startMs <= CC.endMs + 1e3 ? (CC.telemetry.push(wC), CC.endMs = IC.chunk.endMs) : (FC.push({
          telemetry: [wC],
          endMs: IC.chunk.endMs
        }), zC = !0)
      }
      return FC.map((CC => ({
        telemetry: HF(VF(CC.telemetry), CC.endMs),
        endMs: CC.endMs
      })))
    }

    function VF(CC) {
      return {
        inputRecorded: CC.some((CC => CC.keys.length > 0)),
        frames: CC.flatMap((CC => CC.frames)),
        states: CC.flatMap((CC => CC.states)),
        events: CC.flatMap((CC => CC.events)),
        actions: CC.flatMap((CC => CC.actions)),
        keys: CC.flatMap((CC => CC.keys))
      }
    }

    function aF(CC, FC) {
      const {
        actions: zC
      } = CC;
      return !CC.inputRecorded || zC.length > 0 && zC[0].atMs <= FC.startMs + 1 ? CC : {
        ...CC,
        actions: [{
          atMs: FC.startMs,
          bits: 0
        }, ...zC]
      }
    }

    function HF(CC, FC) {
      const zC = CC.actions.at(-1);
      return void 0 === zC || 0 === zC.bits ? CC : {
        ...CC,
        actions: [...CC.actions, {
          atMs: FC,
          bits: 0
        }]
      }
    }

    function RF(CC) {
      return CC.flatMap((CC => {
        let {
          sequence: FC,
          url: zC
        } = CC;
        return void 0 === FC || void 0 === zC ? [] : [{
          sequence: FC,
          url: zC
        }]
      }))
    }

    function OF(CC, FC) {
      return CC < FC.startMs ? FC.startMs - CC : CC > FC.endMs ? 2 * (CC - FC.endMs) : 0
    }
    class bF {
      constructor(CC, FC, zC, IC) {
        this.data = CC, this.domClock = FC, this.timeline = zC, this.options = IC, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new PF(CC.telemetryChunks, IC.loadTelemetryChunk, (() => {
          this.rebuild()
        }), IC.onTelemetryFailed, IC.telemetryUrls), this.rebuild()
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
      update(CC, FC) {
        this.telemetry.update(CC, this.timeline, FC)
      }
      replaceTelemetryUrls(CC) {
        this.telemetry.replaceUrls(CC)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(CC) {
        return this.telemetry.hiddenRanges.some(xF(CC))
      }
      isVideoGapAt(CC) {
        return this.videoGapRanges.some(xF(CC))
      }
      rebuild() {
        const CC = this.telemetry.telemetry,
          FC = this.telemetry.hiddenRanges;
        var zC, IC;
        this.videoGapRanges = kF(CC.frames, this.data.videoSegments, FC), null !== this.activity && (zC = this.activity.hidden, IC = FC, zC.length === IC.length && zC.every(((CC, FC) => CC.startMs === IC[FC].startMs && CC.endMs === IC[FC].endMs))) || (this.activity = {
          hidden: FC,
          Tn: NF(this.data.domEvents, this.domClock, FC)
        }), this.inactiveRangeList = iF(this.activity.Tn, FC, this.timeline, this.options.inactivityThresholdMs), this.markerList = JF({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: CC,
          extraMarkers: this.data.markers,
          hidden: FC,
          timeline: this.timeline
        })
      }
    }

    function xF(CC) {
      return FC => CC >= FC.startMs && CC < FC.endMs
    }

    function ZF(CC, FC, zC, IC) {
      for (const wC of CC) {
        const CC = wC.effect,
          cC = zC.get(FC.getId(CC.target)),
          gC = void 0 === cC ? 1 / 0 : IC - cC,
          yC = Math.min(Math.max(gC, Number(wC.currentTime)), Number(CC.getComputedTiming().endTime));
        Number.isFinite(yC) && (wC.currentTime = yC)
      }
    }
    class EF {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (CC, FC, zC) => {
            let {
              replayer: IC
            } = zC;
            this.record(CC), FC && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(IC)
            })))
          }
        }
      }
      settle(CC) {
        const FC = CC.iframe.contentDocument;
        if (null === FC || void 0 === FC || !FC.documentElement.classList.contains("rrweb-paused")) return;
        const zC = CC.getMetaData().startTime + CC.getCurrentTime();
        ZF(FC.getAnimations(), CC.getMirror(), this.addedAt, zC)
      }
      record(CC) {
        if (CC.type === eC.c.FullSnapshot) this.addedAt.clear();
        else if (CC.type === eC.c.IncrementalSnapshot && CC.data.source === eC.d.Mutation) {
          for (const {
              id: FC
            }
            of CC.data.removes) this.addedAt.delete(FC);
          for (const {
              node: FC
            }
            of CC.data.adds) this.addedAt.set(FC.id, CC.timestamp)
        }
      }
    }
    const QF = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      DF = new Set(["srcset", "imagesrcset"]),
      uF = new Set(["to", "from", "by", "values"]),
      qF = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      dF = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      hF = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      TF = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      BF = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      XF = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      mF = /^data:image\/(?!svg)/i,
      LF = "about:invalid";

    function lF(CC, FC) {
      let {
        hosts: zC
      } = FC, IC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const wC = CC.trim();
      if (/[\\\u0000-\u001f]/.test(wC)) return !1;
      if (!XF.test(wC)) return !0;
      let cC;
      try {
        cC = new URL(wC.startsWith("//") ? `https:${wC}` : wC)
      } catch {
        return !1
      }
      return "data:" === cC.protocol ? IC ? "text/css" !== wC.slice(5).split(/[,;]/)[0].trim().toLowerCase() : mF.test(wC) : "blob:" === cC.protocol || ("http:" === cC.protocol || "https:" === cC.protocol) && zC.some((CC => cC.hostname === CC || cC.hostname.endsWith(`.${CC}`)))
    }

    function eF(CC, FC) {
      return CC.split(",").every((CC => {
        const zC = CC.trim().split(/\s+/)[0];
        return void 0 === zC || "" === zC || lF(zC, FC)
      }))
    }

    function sF(CC, FC) {
      return CC.replace(dF, (function(CC) {
        for (var zC = arguments.length, IC = new Array(zC > 1 ? zC - 1 : 0), wC = 1; wC < zC; wC++) IC[wC - 1] = arguments[wC];
        if (lF(IC.slice(0, 7).find((CC => "string" === typeof CC)), FC, !0)) return CC;
        const cC = CC.slice(0, 4).toLowerCase();
        return "url(" === cC ? `url("${LF}")` : "@imp" === cC ? `@import "${LF}"` : `"${LF}"`
      }))
    }

    function jF(CC) {
      return CC.replace(TF, ((CC, FC, zC) => void 0 !== FC ? String.fromCodePoint(Math.min(parseInt(FC, 16), 1114111)) : null !== zC && void 0 !== zC ? zC : ""))
    }

    function KF(CC) {
      return BF.test(CC.replace(dF, '""'))
    }

    function YF(CC) {
      let FC = "between";
      for (let zC = 0; zC < CC.length; zC++) {
        const IC = CC[zC];
        if ("/" === IC && "*" === CC[zC + 1]) {
          if (zC = CC.indexOf("*/", zC + 2), -1 === zC) return "open";
          zC++, FC = "between"
        } else if ('"' === IC || "'" === IC) {
          for (zC++; zC < CC.length && CC[zC] !== IC && !/[\n\r\f]/.test(CC[zC]); zC++) "\\" === CC[zC] && zC++;
          if (zC >= CC.length) return "open";
          FC = "token"
        } else "\\" === IC ? (zC++, FC = "token") : ";" === IC || "{" === IC || "}" === IC ? FC = "between" : /\s/.test(IC) || (FC = "token")
      }
      return FC
    }

    function rF(CC, FC) {
      const zC = sF(CC, FC);
      if (KF(zC) || "open" === YF(zC)) return "";
      if (!zC.includes("\\")) return zC;
      const IC = jF(zC);
      return sF(IC, FC) !== IC || KF(IC) ? "" : zC
    }

    function AF(CC, FC) {
      const zC = hF.test(CC) ? rF(CC, FC) : CC;
      return zC.split("/* rr_split */").every((CC => "between" === YF(CC))) ? zC : ""
    }

    function oF(CC, FC, zC) {
      if ("string" === typeof FC) {
        const IC = CC.toLowerCase();
        if (qF.has(IC)) return null;
        if (DF.has(IC)) return eF(FC, zC) ? FC : null;
        if (uF.has(IC)) {
          return FC.split(";").every((CC => lF(CC, zC))) ? oF("", FC, zC) : null
        }
        return QF.has(IC) ? lF(FC, zC) ? FC : null : "_csstext" === IC ? AF(FC, zC) : hF.test(FC) ? rF(FC, zC) : FC
      }
      if (Array.isArray(FC)) return FC.map((CC => oF("", CC, zC)));
      if (null !== FC && "object" === typeof FC) {
        const IC = "style" === CC.toLowerCase(),
          wC = {};
        for (const [CC, gC] of Object.entries(FC)) wC[CC] = oF(IC ? "" : CC, gC, zC);
        const {
          id: cC
        } = wC;
        if ("number" === typeof cC && zC.styleTextIds.has(cC))
          for (const CC of ["textContent", "value"]) {
            const FC = wC[CC];
            "string" === typeof FC && (wC[CC] = AF(FC, zC))
          }
        return wC
      }
      return FC
    }

    function Cz(CC, FC) {
      const zC = (CC, IC) => {
        if (null === CC || "object" !== typeof CC) return;
        const wC = CC;
        if (FC(wC, IC), Array.isArray(wC.childNodes))
          for (const FC of wC.childNodes) zC(FC, wC.id)
      };
      for (const IC of CC) {
        const CC = IC.data;
        if (IC.type === eC.c.FullSnapshot) zC(null === CC || void 0 === CC ? void 0 : CC.node, null);
        else if (IC.type === eC.c.IncrementalSnapshot && Array.isArray(null === CC || void 0 === CC ? void 0 : CC.adds))
          for (const FC of CC.adds) zC(null === FC || void 0 === FC ? void 0 : FC.node, null === FC || void 0 === FC ? void 0 : FC.parentId)
      }
    }

    function Fz(CC) {
      const FC = new Set,
        zC = [];
      Cz(CC, ((CC, IC) => {
        let {
          id: wC,
          tagName: cC
        } = CC;
        "number" === typeof wC && ("string" === typeof cC && "style" === cC.toLowerCase() && FC.add(wC), zC.push({
          id: wC,
          parentId: IC
        }))
      }));
      const IC = new Set;
      for (const {
          id: wC,
          parentId: cC
        }
        of zC) "number" === typeof cC && FC.has(cC) && IC.add(wC);
      return IC
    }

    function zz(CC, FC) {
      const zC = {
        hosts: FC,
        styleTextIds: Fz(CC)
      };
      return CC.map((CC => CC.type === eC.c.Meta ? CC : {
        ...CC,
        data: oF("data", CC.data, zC)
      }))
    }
    const Iz = {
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
      wz = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      cz = "(min-width: 0px)",
      gz = "(not (min-width: 0px))",
      yz = /@media\b[^{;]*/gi,
      kz = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Gz = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      vz = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function pz(CC, FC) {
      return CC.replace(yz, (CC => CC.replace(kz, ((CC, zC, IC) => {
        const wC = zC.toLowerCase(),
          cC = Iz[FC][wC];
        if (void 0 === IC) return "none" === cC ? gz : cz;
        const gC = IC.toLowerCase();
        return wz[wC].includes(gC) ? gC === cC ? cz : gz : CC
      }))))
    }

    function nz(CC) {
      return CC.replace(Gz, "$1-webkit-mask-clip: $3; $2")
    }

    function Mz(CC) {
      const FC = CC.attributes,
        zC = null === FC || void 0 === FC ? void 0 : FC.rel,
        IC = null === FC || void 0 === FC ? void 0 : FC.href;
      return "link" === CC.tagName && "string" === typeof zC && zC.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof IC ? IC : null
    }

    function Nz(CC) {
      const FC = new Map;
      Cz(CC, (CC => {
        const zC = Mz(CC);
        null !== zC && FC.set(CC.id, zC)
      }));
      const zC = new Map;
      for (const wC of CC) {
        const CC = wC.data;
        if (wC.type === eC.c.IncrementalSnapshot && (null === CC || void 0 === CC ? void 0 : CC.source) === eC.d.Mutation)
          for (const wC of null !== (IC = CC.attributes) && void 0 !== IC ? IC : []) {
            var IC;
            const CC = wC.attributes._cssText,
              cC = FC.get(wC.id);
            "string" !== typeof CC || void 0 === cC || zC.has(cC) || zC.set(cC, CC)
          }
      }
      return zC
    }

    function iz(CC, FC) {
      const zC = CC.attributes,
        IC = Mz(CC),
        wC = null !== IC && void 0 === (null === zC || void 0 === zC ? void 0 : zC._cssText) ? FC.sheets.get(IC) : void 0;
      return void 0 === wC ? CC : {
        ...CC,
        attributes: {
          ...zC,
          _cssText: wC
        }
      }
    }

    function tz(CC, FC, zC) {
      var IC;
      if ("string" === typeof CC) {
        if (!FC) return CC;
        const IC = nz(CC);
        return null === zC.pointer ? IC : pz(IC, zC.pointer)
      }
      if (Array.isArray(CC)) {
        let FC = !1;
        const IC = CC.map((CC => {
          const IC = tz(CC, !1, zC);
          return FC ||= IC !== CC, IC
        }));
        return FC ? IC : CC
      }
      if (null === CC || "object" !== typeof CC) return CC;
      const wC = iz(CC, zC),
        {
          id: cC
        } = wC,
        gC = "number" === typeof cC && zC.styleTextIds.has(cC);
      let yC = null;
      for (const [kC, GC] of Object.entries(wC)) {
        const CC = tz(GC, vz.has(kC) || gC && ("textContent" === kC || "value" === kC), zC);
        CC !== GC && (yC ??= {
          ...wC
        }, yC[kC] = CC)
      }
      return null !== (IC = yC) && void 0 !== IC ? IC : wC
    }

    function Jz(CC, FC) {
      const zC = {
        sheets: Nz(CC),
        styleTextIds: Fz(CC),
        pointer: FC
      };
      return CC.map((CC => {
        if (CC.type !== eC.c.FullSnapshot && CC.type !== eC.c.IncrementalSnapshot) return CC;
        const FC = tz(CC.data, !1, zC);
        return FC === CC.data ? CC : {
          ...CC,
          data: FC
        }
      }))
    }
    const fz = "brv-styles",
      Uz = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Sz = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Uz.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;

    function Pz(CC) {
      if (null !== CC.getElementById(fz)) return;
      const FC = CC.createElement("style");
      FC.id = fz, FC.textContent = Sz, CC.head.appendChild(FC)
    }
    class Wz {
      static create(CC, FC, zC, IC, wC, cC, gC, yC) {
        if (!FC.some((CC => CC.type === eC.c.FullSnapshot))) return null;
        const kC = Jz(zz(FC, cC), zC);
        return new Wz(CC, kC, IC, wC, gC, yC)
      }
      constructor(CC, FC, zC, IC, wC, cC) {
        var gC, yC, kC, GC;
        this.domClock = zC, this.canvasSelectors = IC, this.videoLayer = wC, this.replayer = void 0, this.pausedAnimations = new EF, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (gC = null === (yC = FC[0]) || void 0 === yC ? void 0 : yC.timestamp) && void 0 !== gC ? gC : 0, this.lastDomMs = null !== (kC = null === (GC = FC.at(-1)) || void 0 === GC ? void 0 : GC.timestamp) && void 0 !== kC ? kC : 0, this.replayer = new eC.j(FC, {
          root: CC,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Uz
        }), this.replayer.on("resize", (CC => {
          const {
            width: FC,
            height: zC
          } = CC;
          cC({
            width: FC,
            height: zC
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(CC, FC) {
        const zC = this.domOffsetAt(CC);
        FC ? this.replayer.play(zC) : this.replayer.pause(zC), this.lastDomCheckMs = performance.now()
      }
      update(CC, FC, zC) {
        zC - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = zC, this.placeVideoOverCanvas()), FC && zC - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = zC, this.checkDrift(CC))
      }
      setSpeed(CC) {
        this.replayer.setConfig({
          speed: CC
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(CC) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(CC)) - this.firstDomMs)
      }
      checkDrift(CC) {
        const FC = this.domOffsetAt(CC);
        FC >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - FC) > 400 && this.replayer.play(FC)
      }
      placeVideoOverCanvas() {
        const CC = this.replayer.iframe.contentDocument,
          FC = null === CC ? null : Vz(CC, this.canvasSelectors),
          zC = this.videoLayer.element;
        null !== FC ? (zC.previousSibling !== FC && FC.after(zC), zC.style.display = "", zC.style.left = `${FC.offsetLeft}px`, zC.style.top = `${FC.offsetTop}px`, zC.style.width = `${FC.offsetWidth}px`, zC.style.height = `${FC.offsetHeight}px`) : zC.style.display = "none"
      }
    }

    function Vz(CC, FC) {
      for (const zC of FC) {
        const FC = CC.querySelector(zC);
        if (null !== FC) return FC
      }
      return null
    }
    const az = {
      width: 1280,
      height: 720
    };
    class Hz {
      constructor(CC, FC) {
        this.root = CC, this.onViewportChanged = FC, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", CC.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(CC)
      }
      setViewport(CC) {
        var FC;
        null === CC || CC.width <= 0 || CC.height <= 0 || CC.width === (null === (FC = this.viewport) || void 0 === FC ? void 0 : FC.width) && CC.height === this.viewport.height || (this.viewport = CC, this.element.style.width = `${CC.width}px`, this.element.style.height = `${CC.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var CC;
        const FC = null !== (CC = this.viewport) && void 0 !== CC ? CC : az,
          zC = this.root.getBoundingClientRect(),
          IC = Math.min(zC.width / FC.width, zC.height / FC.height),
          wC = (zC.width - FC.width * IC) / 2,
          cC = (zC.height - FC.height * IC) / 2;
        this.element.style.transform = `translate(${wC}px, ${cC}px) scale(${IC})`
      }
    }

    function Rz(CC, FC, zC, IC) {
      return CC.filter((CC => CC.endMs > FC && CC.startMs < FC + zC && IC(CC.sequence))).map((CC => CC.sequence))
    }

    function Oz(CC) {
      return "url" in CC ? null === CC.url ? null : {
        sequence: CC.sequence,
        url: CC.url
      } : void 0 === CC.partUrls ? null : {
        sequence: CC.sequence,
        partUrls: CC.partUrls
      }
    }
    class bz {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fF;
        this.urls = void 0, this.urls = new SF(CC, "video URLs", FC, zC)
      }
      reset(CC) {
        this.urls.reset(CC.flatMap((CC => {
          var FC;
          return null !== (FC = Oz(CC)) && void 0 !== FC ? FC : []
        })))
      }
      get(CC) {
        return this.urls.get(CC)
      }
      update(CC, FC, zC) {
        this.urls.request(Rz(CC, FC, 12e4 * Math.max(1, zC), (CC => this.urls.needs(CC))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function xz(CC, FC, zC) {
      const IC = [];
      let wC = CC.length,
        cC = 0;
      const gC = async () => {
        for (; cC < wC;) {
          const yC = cC++;
          try {
            IC[yC] = await FC(CC[yC], zC)
          } catch (gC) {
            if (zC.aborted) throw gC;
            console.warn(`Replay video part ${yC} failed to load; playing the parts before it.`, gC), wC = Math.min(wC, yC)
          }
        }
      };
      return await Promise.all(Array.from({
        length: Math.min(3, CC.length)
      }, (() => gC()))), IC.slice(0, wC)
    }

    function Zz(CC) {
      const FC = [];
      let zC = 0;
      for (const vC of CC) FC.push(zC), zC += vC.byteLength;
      let IC = 0;
      const wC = zC => {
          for (; FC[IC] > zC;) IC--;
          for (; IC + 1 < FC.length && FC[IC + 1] <= zC;) IC++;
          return CC[IC][zC - FC[IC]]
        },
        cC = CC => wC(CC) * 2 ** 24 + 65536 * wC(CC + 1) + 256 * wC(CC + 2) + wC(CC + 3);
      let gC = 0,
        yC = !1,
        kC = !1,
        GC = 0;
      for (; gC + 8 <= zC;) {
        const CC = String.fromCharCode(wC(gC + 4), wC(gC + 5), wC(gC + 6), wC(gC + 7));
        let FC = cC(gC);
        if (1 === FC) {
          if (gC + 16 > zC) break;
          FC = cC(gC + 8) * 2 ** 32 + cC(gC + 12)
        } else 0 === FC && (FC = zC - gC);
        if (FC < 8 || gC + FC > zC) break;
        gC += FC, "moov" === CC ? yC = !0 : "moof" === CC ? kC = !0 : "mdat" === CC && kC ? (kC = !1, GC = gC) : !kC && GC > 0 && (GC = gC)
      }
      return yC && GC > 0 ? GC : null
    }

    function Ez(CC, FC) {
      const zC = [];
      let IC = FC;
      for (const wC of CC) {
        if (IC <= 0) break;
        zC.push(wC.byteLength <= IC ? wC : wC.subarray(0, IC)), IC -= wC.byteLength
      }
      return zC
    }

    function Qz(CC) {
      const FC = CC.map((CC => new Uint8Array(CC))),
        zC = Zz(FC);
      return null === zC ? null : new Blob(Ez(FC, zC), {
        type: "video/mp4"
      })
    }
    async function Dz(CC, FC) {
      const zC = await fetch(CC, {
        signal: FC
      });
      if (!zC.ok) throw new Error(`HTTP ${zC.status}`);
      return zC.arrayBuffer()
    }
    class uz {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dz,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = CC, this.capacity = FC, this.blobs = new Map
      }
      get(CC, FC) {
        const zC = qz(CC, FC),
          IC = this.blobs.get(zC);
        return void 0 === IC ? null : (this.remember(zC, IC), IC)
      }
      async load(CC, FC, zC) {
        const IC = await xz(FC, this.fetchPart, zC),
          wC = Qz(IC);
        return null !== wC && IC.length === FC.length && this.remember(qz(CC, FC.length), wC), wC
      }
      remember(CC, FC) {
        this.blobs.delete(CC), this.blobs.set(CC, FC), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function qz(CC, FC) {
      return `${CC}/${FC}`
    }

    function dz(CC) {
      return CC.map(((FC, zC) => {
        const IC = CC[zC + 1];
        return void 0 === IC ? FC.endMs : Math.min(FC.endMs, IC.startMs)
      }))
    }

    function hz(CC) {
      const FC = dz(CC);
      return CC.map(((CC, zC) => ({
        ...CC,
        endMs: FC[zC]
      }))).filter((CC => CC.endMs > CC.startMs))
    }

    function Tz(CC, FC) {
      let zC = 0,
        IC = CC.length - 1;
      for (; zC <= IC;) {
        const wC = zC + IC >> 1,
          cC = CC[wC];
        if (FC < cC.startMs) IC = wC - 1;
        else {
          if (!(FC >= cC.endMs)) return cC;
          zC = wC + 1
        }
      }
      return null
    }

    function Bz(CC, FC) {
      const zC = CC.find((CC => CC.startMs > FC));
      return void 0 === zC ? null : zC.startMs - FC <= ("parts" in zC ? 15e3 : 8e3) ? zC : null
    }

    function Xz(CC, FC, zC) {
      if (null === FC) return null;
      const IC = CC.at(-1);
      return void 0 === IC ? zC >= FC.atMs - 1e4 ? FC : null : zC >= IC.endMs && Math.abs(FC.atMs - IC.endMs) <= 1e4 ? FC : null
    }

    function mz(CC, FC) {
      return (FC - CC.startMs) / 1e3
    }

    function Lz(CC) {
      return Math.max(.4, .1 * CC)
    }

    function lz(CC) {
      let {
        targetS: FC,
        currentS: zC,
        playing: IC,
        speed: wC,
        frameDurationS: cC
      } = CC;
      const gC = zC - FC;
      if (!IC) return Math.abs(gC) > cC / 2 ? {
        kind: "seek",
        mediaTimeS: FC
      } : {
        kind: "none"
      };
      if (Math.abs(gC) > Lz(wC)) return {
        kind: "seek",
        mediaTimeS: FC
      };
      if (Math.abs(gC) < cC / 4) return {
        kind: "rate",
        playbackRate: ez(wC)
      };
      const yC = wC - gC / .5;
      return {
        kind: "rate",
        playbackRate: ez(Math.max(.5 * wC, Math.min(1.5 * wC, yC)))
      }
    }

    function ez(CC) {
      return Math.max(.0625, Math.min(16, CC))
    }

    function sz(CC, FC, zC) {
      return zC < CC ? 1e3 * (zC - CC) : 1e3 * Math.max(0, zC - FC)
    }
    class jz {
      constructor(CC, FC, zC, IC, wC, cC, gC) {
        this.still = FC, this.clock = zC, this.frameDurationS = IC, this.wallNowMs = wC, this.onLoadFailed = gC, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new uz, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = hz(CC), this.segmentUrls = new bz(cC), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(CC) {
        var FC, zC;
        const IC = null !== (FC = null !== (zC = Tz(this.segments, CC)) && void 0 !== zC ? zC : this.segments.find((FC => FC.startMs > CC))) && void 0 !== FC ? FC : this.segments.at(-1);
        return void 0 === IC ? null : {
          width: IC.width,
          height: IC.height
        }
      }
      failedAt(CC) {
        const FC = Tz(this.segments, CC);
        return null !== FC && this.failed.has(FC.sequence)
      }
      replaceSegments(CC, FC) {
        for (const zC of this.slots.values()) this.release(zC);
        this.slots.clear(), this.failed.clear(), this.segments = hz(CC), this.segmentUrls.reset(this.segments), this.still = FC
      }
      update(CC) {
        var FC, zC;
        this.segmentUrls.update(this.segments, CC, this.clock.speed);
        const IC = Tz(this.segments, CC),
          wC = Bz(this.segments, CC);
        this.evictExcept([IC, wC, null !== (FC = null === (zC = this.shown) || void 0 === zC ? void 0 : zC.segment) && void 0 !== FC ? FC : null]), null !== wC && this.getSlot(wC), this.showStill(null === IC ? Xz(this.segments, this.still, CC) : null);
        const cC = null === IC ? null : this.getSlot(IC);
        if (null !== cC) {
          this.sync(cC, mz(cC.segment, CC)), cC.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !cC.video.seeking && this.show(cC);
          for (const CC of this.slots.values()) CC === cC || CC.video.paused || CC.video.pause()
        } else {
          null === IC && this.show(null);
          for (const CC of this.slots.values()) CC.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: CC,
          sumAbsDriftMs: FC,
          maxAbsDriftMs: zC,
          withinOneFrame: IC,
          seeks: wC
        } = this.stats;
        return {
          frames: CC,
          meanAbsDriftMs: 0 === CC ? 0 : FC / CC,
          maxAbsDriftMs: zC,
          withinOneFrame: 0 === CC ? 1 : IC / CC,
          seeks: wC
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
        for (const CC of this.slots.values()) this.release(CC);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(CC, FC) {
        const {
          video: zC
        } = CC;
        if (zC.seeking) return;
        const {
          playing: IC,
          speed: wC
        } = this.clock, cC = IC && wC < 16, gC = lz({
          targetS: FC,
          currentS: zC.currentTime,
          playing: cC,
          speed: wC,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === gC.kind) {
          const FC = this.seekLatencyS * wC,
            yC = IC ? cC ? Math.min(FC, Lz(wC) / 2) : FC : 0;
          CC.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, cC && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), zC.currentTime = Math.max(0, gC.mediaTimeS + yC)
        } else "rate" === gC.kind && Math.abs(zC.playbackRate - gC.playbackRate) > .001 && (zC.playbackRate = gC.playbackRate);
        cC && zC.paused && zC.currentTime < zC.duration ? (zC.playbackRate = ez(wC), zC.play().catch((CC => {
          console.warn("Replay video refused to play.", CC)
        }))) : cC || zC.paused || zC.pause()
      }
      getSlot(CC) {
        const FC = this.slots.get(CC.sequence);
        if (void 0 !== FC) return FC;
        const zC = "parts" in CC ? this.blobs.get(CC.sequence, CC.parts) : null,
          IC = null === zC ? this.segmentUrls.get(CC.sequence) : null;
        if ("pending" === IC) return null;
        if ("failed" === IC) return this.failed.has(CC.sequence) || (console.error(`Replay video segment ${CC.sequence} has no URLs to load.`), this.markFailed(CC)), null;
        const wC = document.createElement("video");
        wC.className = "brv-video", wC.muted = !0, wC.playsInline = !0, wC.preload = "auto", wC.disablePictureInPicture = !0;
        const cC = {
          segment: CC,
          video: wC,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== zC ? this.playBlob(cC, zC) : null !== IC && ("url" in IC ? wC.src = IC.url : this.loadParts(cC, IC.partUrls)), wC.addEventListener("seeked", (() => {
          if (null !== cC.seekStartedWallMs) {
            const CC = (this.wallNowMs() - cC.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, CC), cC.seekStartedWallMs = null
          }
        })), wC.addEventListener("loadeddata", (() => {
          this.slots.get(CC.sequence) === cC && this.failed.delete(CC.sequence)
        })), wC.addEventListener("error", (() => {
          this.slots.get(CC.sequence) === cC && (console.error(`Replay video segment ${CC.sequence} failed to load.`, wC.error), this.markFailed(CC))
        })), this.watchFrames(cC), this.element.appendChild(wC), this.slots.set(CC.sequence, cC), cC
      }
      loadParts(CC, FC) {
        this.blobs.load(CC.segment.sequence, FC, CC.abort.signal).then((FC => {
          if (this.slots.get(CC.segment.sequence) === CC) return null === FC ? (console.error(`Replay video segment ${CC.segment.sequence} has no playable parts.`), void this.markFailed(CC.segment)) : void this.playBlob(CC, FC)
        }), (FC => {
          this.slots.get(CC.segment.sequence) === CC && (console.error(`Replay video segment ${CC.segment.sequence} failed to load.`, FC), this.markFailed(CC.segment))
        }))
      }
      playBlob(CC, FC) {
        CC.objectUrl = URL.createObjectURL(FC), CC.video.src = CC.objectUrl
      }
      markFailed(CC) {
        this.failed.add(CC.sequence), this.onLoadFailed()
      }
      showStill(CC) {
        const FC = null !== CC && CC.url !== this.failedStillUrl ? CC : null;
        null !== FC && this.stillImage.getAttribute("src") !== FC.url && (this.stillImage.src = FC.url);
        const zC = null !== FC && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        zC !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", zC), this.stillShown = zC)
      }
      show(CC) {
        var FC;
        this.shown !== CC && (null === (FC = this.shown) || void 0 === FC || FC.video.classList.remove("brv-video-shown"), null === CC || void 0 === CC || CC.video.classList.add("brv-video-shown"), this.shown = CC)
      }
      evictExcept(CC) {
        for (const [FC, zC] of this.slots) CC.includes(zC.segment) || (this.release(zC), this.slots.delete(FC))
      }
      release(CC) {
        this.shown === CC && (this.shown = null), CC.abort.abort(), CC.video.pause(), CC.video.removeAttribute("src"), CC.video.load(), CC.video.remove(), null !== CC.objectUrl && URL.revokeObjectURL(CC.objectUrl)
      }
      watchFrames(CC) {
        const {
          video: FC
        } = CC;
        if ("function" !== typeof FC.requestVideoFrameCallback) return;
        const zC = (IC, wC) => {
          if (!this.slots.has(CC.segment.sequence)) return;
          const cC = FC.ownerDocument.defaultView,
            gC = null === cC ? 0 : cC.performance.timeOrigin - performance.timeOrigin,
            yC = mz(CC.segment, this.clock.timeAtWall(wC.expectedDisplayTime + gC)),
            kC = this.lastPresented,
            GC = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== kC && kC.slot === CC && GC && this.clock.playing && wC.mediaTime > kC.mediaTimeS) {
            const CC = Math.abs(sz(kC.mediaTimeS, wC.mediaTime, kC.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += CC, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, CC), CC <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: CC,
            mediaTimeS: wC.mediaTime,
            clockMediaTimeS: yC
          }, FC.requestVideoFrameCallback(zC)
        };
        FC.requestVideoFrameCallback(zC)
      }
    }
    const Kz = 1 / 30,
      Yz = ["#noa-canvas", "#noa-container"];
    class rz {
      constructor(CC, FC) {
        var zC, IC, wC, cC, gC, yC, kC, GC;
        let vC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.tn = () => {
          this.frame = requestAnimationFrame(this.tn);
          const CC = performance.now();
          this.applySkips();
          const FC = this.clock.timeMs();
          this.annotations.update(FC, this.clock.speed), this.videoLayer.update(FC), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(FC)) : this.domLayer.update(FC, this.clock.playing, CC);
          const zC = this.getState();
          (null === this.lastState || Az(zC, this.lastState)) && this.emitState(zC)
        };
        const pC = () => performance.now();
        this.lowFps = null !== (zC = vC.lowFps) && void 0 !== zC ? zC : 25;
        const nC = new CF(FC.domEvents);
        this.timeline = new KC(FC.windows.length > 0 ? FC.windows : [rC(FC, nC)]), this.chapters = [...FC.chapters].sort(((CC, FC) => CC.startMs - FC.startMs)), this.annotations = new bF(FC, nC, this.timeline, {
          inactivityThresholdMs: null !== (IC = vC.inactivityThresholdMs) && void 0 !== IC ? IC : 1e4,
          loadTelemetryChunk: null !== (wC = vC.loadTelemetryChunk) && void 0 !== wC ? wC : null,
          telemetryUrls: null !== (cC = vC.telemetryUrls) && void 0 !== cC ? cC : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new UF(null !== (gC = vC.refreshUrls) && void 0 !== gC ? gC : null, (CC => {
          this.videoLayer.replaceSegments(YC(CC.videoSegments), CC.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(CC.telemetryChunks)
        })), this.clock = new AC(this.timeline.startMs, pC), this.stage = new Hz(CC, (() => {
          var CC;
          null === (CC = this.domLayer) || void 0 === CC || CC.invalidateCanvasRect()
        })), this.videoLayer = new jz(YC(FC.videoSegments), FC.still, this.clock, Kz, pC, null !== (yC = vC.segmentUrls) && void 0 !== yC ? yC : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Wz.create(this.stage.element, FC.domEvents, FC.recordedPointer, nC, null !== (kC = vC.canvasSelectors) && void 0 !== kC ? kC : Yz, null !== (GC = vC.resourceHosts) && void 0 !== GC ? GC : [], this.videoLayer, (CC => {
          this.stage.setViewport(CC)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.tn()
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
      subscribe(CC) {
        return this.listeners.add(CC), CC(this.getState()), () => {
          this.listeners.delete(CC)
        }
      }
      getState() {
        const CC = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(CC),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(CC),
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
      seekToPosition(CC) {
        this.seekToTime(this.timeline.toTime(CC))
      }
      seekBy(CC) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + CC)
      }
      stepFrame(CC) {
        this.clock.pause(), this.seekBy(CC * Kz * 1e3)
      }
      setSpeed(CC) {
        var FC;
        this.clock.setSpeed(CC), null === (FC = this.domLayer) || void 0 === FC || FC.setSpeed(CC), this.emit()
      }
      setSkipInactive(CC) {
        this.skipInactive = CC, this.emit()
      }
      goToChapter(CC) {
        const FC = this.clock.timeMs(),
          zC = 1 === CC ? this.chapters.find((CC => CC.startMs > FC + 500)) : this.chapters.findLast((CC => CC.startMs < FC - 2e3));
        void 0 !== zC && this.seekToTime(zC.startMs)
      }
      destroy() {
        var CC;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (CC = this.domLayer) || void 0 === CC || CC.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(CC) {
        return this.annotations.isHiddenAt(CC) ? "tabHidden" : this.videoLayer.failedAt(CC) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(CC) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var CC;
        if (!this.clock.playing) return;
        const FC = this.clock.timeMs(),
          zC = this.timeline.nextPlayableTime(FC);
        if (null === zC) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const IC = this.skipInactive ? this.annotations.inactiveRanges.find((CC => zC >= CC.startMs && zC < CC.endMs - 500)) : void 0,
          wC = null !== (CC = null === IC || void 0 === IC ? void 0 : IC.endMs) && void 0 !== CC ? CC : zC;
        wC !== FC && this.seekToTime(wC)
      }
      seekToTime(CC) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, CC))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var CC;
        null === (CC = this.domLayer) || void 0 === CC || CC.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(CC) {
        this.lastState = CC;
        for (const FC of this.listeners) FC(CC)
      }
    }

    function Az(CC, FC) {
      return Object.keys(CC).some((zC => "positionMs" === zC ? Math.floor(CC.positionMs / 1e3) !== Math.floor(FC.positionMs / 1e3) : CC[zC] !== FC[zC]))
    }
    const oz = 2500,
      CI = 5;

    function FI(CC) {
      let {
        label: FC,
        held: zC,
        wide: IC = !1
      } = CC;
      return (0, HC.jsx)("span", {
        className: `brv-key${zC?" brv-key-held":""}${IC?" brv-key-wide":""}`,
        children: FC
      })
    }
    const zI = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function II(CC) {
      const [FC, zC] = (0, IC.useState)({
        bits: 0,
        presses: []
      });
      return (0, IC.useEffect)((() => {
        let FC = 0,
          IC = "";
        const wC = () => {
          FC = requestAnimationFrame(wC);
          const cC = CC.timeline.toTime(CC.getPositionMs()),
            {
              actions: gC,
              keys: yC
            } = CC.input,
            kC = pC(gC, cC),
            GC = nC(yC, cC, oz, CI),
            vC = `${kC};${GC.map((CC=>MC(CC))).join(",")}`;
          vC !== IC && (IC = vC, zC({
            bits: kC,
            presses: GC
          }))
        };
        return wC(), () => {
          cancelAnimationFrame(FC)
        }
      }), [CC]), FC
    }

    function wI(CC) {
      let {
        controller: FC,
        labels: zC
      } = CC;
      const {
        bits: IC,
        presses: wC
      } = II(FC), cC = CC => kC(IC, CC);
      return (0, HC.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, HC.jsx)("div", {
          className: "brv-input-slot",
          children: wC.map((CC => {
            const FC = JC(CC.code);
            return (0, HC.jsx)("span", {
              className: CC.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: CC.unbound ? zC.unboundKey(FC) : FC
            }, MC(CC))
          }))
        }), (0, HC.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, HC.jsxs)("div", {
            className: "brv-keys",
            children: [(0, HC.jsx)("div", {
              className: "brv-keys-row",
              children: (0, HC.jsx)(FI, {
                label: "W",
                held: cC("forward")
              })
            }), (0, HC.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, HC.jsx)(FI, {
                label: "A",
                held: cC("left")
              }), (0, HC.jsx)(FI, {
                label: "S",
                held: cC("backward")
              }), (0, HC.jsx)(FI, {
                label: "D",
                held: cC("right")
              })]
            }), (0, HC.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, HC.jsx)(FI, {
                label: "Shift",
                held: cC("sprint")
              }), (0, HC.jsx)(FI, {
                label: "Ctrl",
                held: cC("crouch")
              }), (0, HC.jsx)(FI, {
                label: "Space",
                held: cC("jump"),
                wide: !0
              })]
            })]
          }), (0, HC.jsx)("div", {
            className: "brv-mouse",
            children: zI.map((CC => {
              let {
                action: FC,
                className: zC
              } = CC;
              return (0, HC.jsx)("span", {
                className: `${zC}${cC(FC)?" brv-key-held":""}`
              }, FC)
            }))
          })]
        })]
      })
    }
    const cI = {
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
      fps: CC => `${CC} FPS`,
      keys: "Keys",
      unboundKey: CC => `${CC} does nothing here`,
      unboundKeys: CC => `${CC} did nothing`
    };

    function gI(CC) {
      let {
        path: FC
      } = CC;
      return (0, HC.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, HC.jsx)("path", {
          d: FC
        })
      })
    }
    const yI = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function kI(CC) {
      let {
        label: FC,
        onClick: zC,
        children: IC
      } = CC;
      return (0, HC.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: FC,
        "aria-label": FC,
        onClick: zC,
        children: IC
      })
    }

    function GI(CC) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === CC ? document.exitFullscreen() : CC.requestFullscreen()).catch((CC => {
        console.warn("Couldn't toggle fullscreen.", CC)
      }))
    }

    function vI(CC, FC, zC, IC) {
      switch (FC.type) {
        case "togglePlay":
          CC.togglePlay();
          break;
        case "seekBy":
          CC.seekBy(FC.deltaMs);
          break;
        case "stepFrame":
          CC.stepFrame(FC.direction);
          break;
        case "setSpeed":
          CC.setSpeed(FC.speed);
          break;
        case "chapter":
          CC.goToChapter(FC.direction);
          break;
        case "toggleSkipInactive":
          CC.setSkipInactive(!zC.skipInactive);
          break;
        case "toggleFullscreen":
          GI(IC.root);
          break;
        case "toggleKeys":
          IC.toggleKeys()
      }
    }

    function pI(CC) {
      let {
        data: FC,
        className: zC,
        autoPlay: wC = !1,
        options: cC,
        labels: gC = cI,
        onController: yC
      } = CC;
      const kC = (0, IC.useRef)(null),
        GC = (0, IC.useRef)(null),
        vC = (0, IC.useRef)(cC);
      vC.current = cC;
      const pC = (0, IC.useRef)(wC);
      pC.current = wC;
      const nC = (0, IC.useRef)(yC);
      nC.current = yC;
      const [MC, NC] = (0, IC.useState)(null), [iC, tC] = (0, IC.useState)(null), [JC, fC] = (0, IC.useState)(!0), UC = () => {
        fC((CC => !CC))
      };
      (0, IC.useEffect)((() => {
        var CC;
        Pz(document);
        const zC = new rz(kC.current, FC, vC.current),
          IC = zC.subscribe(tC);
        return NC(zC), null === (CC = nC.current) || void 0 === CC || CC.call(nC, zC), pC.current && zC.play(), GC.current.focus({
          preventScroll: !0
        }), () => {
          var CC;
          IC(), zC.destroy(), null === (CC = nC.current) || void 0 === CC || CC.call(nC, null)
        }
      }), [FC]);
      const SC = null !== MC && MC.input.inputRecorded,
        PC = null === MC || null === iC ? void 0 : MC.chapters.findLast((CC => MC.timeline.toPosition(CC.startMs) <= iC.positionMs));
      return (0, HC.jsxs)("div", {
        ref: GC,
        className: void 0 === zC ? "brv-player" : `brv-player ${zC}`,
        tabIndex: 0,
        onKeyDown: CC => {
          if (CC.target instanceof HTMLSelectElement) return;
          if (" " === CC.key && CC.target !== CC.currentTarget && CC.target instanceof HTMLButtonElement) return;
          const FC = lC(CC);
          null !== FC && null !== MC && null !== iC && (CC.preventDefault(), vI(MC, FC, iC, {
            root: CC.currentTarget,
            toggleKeys: UC
          }))
        },
        children: [(0, HC.jsxs)("div", {
          ref: kC,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === MC || void 0 === MC || MC.togglePlay()
          },
          children: [null !== iC && null !== iC.notice && (0, HC.jsx)("div", {
            className: "brv-overlay",
            children: gC[iC.notice]
          }), null !== MC && JC && SC && (0, HC.jsx)(wI, {
            controller: MC,
            labels: gC
          })]
        }), null !== MC && null !== iC && (0, HC.jsxs)(HC.Fragment, {
          children: [(0, HC.jsx)(QC, {
            controller: MC,
            frames: MC.frames,
            input: MC.input,
            markers: MC.markers,
            inactiveRanges: MC.inactiveRanges,
            videoGaps: MC.videoGaps,
            labels: gC
          }), MC.chapters.length > 1 && (0, HC.jsx)("div", {
            className: "brv-chapters",
            children: MC.chapters.map((CC => (0, HC.jsxs)("button", {
              type: "button",
              className: CC === PC ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                MC.seekToPosition(MC.timeline.toPosition(CC.startMs))
              },
              children: [CC.label, " \xb7 ", OC(CC.endMs - CC.startMs)]
            }, CC.startMs)))
          }), (0, HC.jsxs)("div", {
            className: "brv-controls",
            children: [(0, HC.jsx)(kI, {
              label: iC.playing ? gC.pause : gC.play,
              onClick: () => {
                MC.togglePlay()
              },
              children: (0, HC.jsx)(gI, {
                path: iC.playing ? yI.pause : yI.play
              })
            }), (0, HC.jsxs)("span", {
              className: "brv-time",
              children: [OC(iC.positionMs), " / ", OC(iC.durationMs)]
            }), (0, HC.jsx)("select", {
              className: "brv-speed",
              value: iC.speed,
              title: `${gC.speed} (1-${LC.length})`,
              "aria-label": gC.speed,
              onChange: CC => {
                MC.setSpeed(Number(CC.target.value))
              },
              children: LC.map((CC => (0, HC.jsxs)("option", {
                value: CC,
                children: [CC, "x"]
              }, CC)))
            }), (0, HC.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": iC.skipInactive,
              title: `${gC.skipInactive} (S)`,
              onClick: () => {
                MC.setSkipInactive(!iC.skipInactive)
              },
              children: [(0, HC.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), gC.skipInactive]
            }), SC && (0, HC.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": JC,
              title: `${gC.keys} (I)`,
              onClick: UC,
              children: [(0, HC.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), gC.keys]
            }), document.fullscreenEnabled && (0, HC.jsx)(kI, {
              label: gC.fullscreen,
              onClick: () => {
                GI(GC.current)
              },
              children: (0, HC.jsx)(gI, {
                path: yI.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var nI = zC(8980);
    const MI = ["bloxd.io", window.location.hostname];

    function NI(CC) {
      return {
        play: CC("studio:replayPlay"),
        pause: CC("studio:replayPause"),
        speed: CC("studio:replaySpeed"),
        skipInactive: CC("studio:replaySkipIdle"),
        fullscreen: CC("studio:replayFullscreen"),
        tabHidden: CC("studio:replayTabHidden"),
        videoFailed: CC("studio:replayVideoFailed"),
        nothingToShow: CC("studio:replayNothingToShow"),
        videoGap: CC("studio:replayVideoGap"),
        error: CC("general:error"),
        graphicsCrash: CC("studio:replayMarkerGraphicsCrash"),
        death: CC("studio:replayMarkerDeath"),
        fps: FC => CC("studio:replayFps", {
          fps: FC
        }),
        keys: CC("studio:replayKeys"),
        unboundKey: FC => CC("studio:replayUnboundKey", {
          key: FC
        }),
        unboundKeys: FC => CC("studio:replayUnboundKeys", {
          keys: FC
        })
      }
    }

    function iI(CC) {
      let {
        gameAnalyticsId: FC,
        recordingId: zC,
        userContext: wC,
        autoPlay: cC
      } = CC;
      const {
        t: gC
      } = (0, uC.D)(), [yC, kC] = (0, IC.useState)({
        status: "loading"
      }), [GC, vC] = (0, IC.useState)(0), pC = (0, IC.useMemo)((() => NI(gC)), [gC]), nC = (0, IC.useMemo)((() => ({
        resourceHosts: MI,
        loadTelemetryChunk: BC.B,
        refreshUrls: async () => (0, BC.s)(await nI.d.getReplay(wC, FC, zC)),
        segmentUrls: {
          load: async CC => (await nI.d.getReplaySegmentUrls(wC, FC, zC, CC, [])).videoSegments,
          maxSequences: mC.d
        },
        telemetryUrls: {
          load: async CC => (await nI.d.getReplaySegmentUrls(wC, FC, zC, [], CC)).telemetrySegments,
          maxSequences: mC.h
        }
      })), [FC, zC]);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return kC({
          status: "loading"
        }), (0, BC.D)({
          getReplay: () => nI.d.getReplay(wC, FC, zC),
          loadDomEvents: BC.z,
          onPreparing: () => {
            kC({
              status: "preparing"
            })
          },
          wait: CC => new Promise((FC => {
            setTimeout(FC, CC)
          })),
          isCancelled: () => CC
        }).then((FC => {
          if (!CC && null !== FC) {
            const CC = (0, BC.v)(FC.replay, FC.domEvents, (CC => gC("studio:replayVisit", {
              number: CC
            })));
            kC({
              status: "loaded",
              value: CC
            })
          }
        })).catch((FC => {
          console.error("Failed to load studio replay", FC), CC || kC({
            status: "error",
            message: (0, BC.o)(FC, gC("studio:replayLoadFailed"))
          })
        })), () => {
          CC = !0
        }
      }), [FC, zC, GC]), "loading" === yC.status ? (0, HC.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, HC.jsx)(dC.b, {})
      }) : "preparing" === yC.status ? (0, HC.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, HC.jsx)(dC.b, {}), gC("studio:replayPreparing")]
      }) : "error" === yC.status ? (0, HC.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [yC.message, (0, HC.jsx)(hC.bb, {
          onClick: () => {
            vC((CC => CC + 1))
          },
          children: gC("general:tryAgain")
        })]
      }) : (0, HC.jsx)(pI, {
        className: "StudioReplayPlayer",
        data: yC.value,
        labels: pC,
        options: nC,
        autoPlay: cC || GC > 0
      })
    }

    function tI(CC) {
      let {
        onPlay: FC
      } = CC;
      const {
        t: zC
      } = (0, uC.D)();
      return (0, HC.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": zC("general:play"),
        onClick: FC,
        children: (0, HC.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, HC.jsx)(TC.d, {
            name: "play"
          })
        })
      })
    }

    function JI(CC, FC) {
      const {
        t: zC
      } = (0, uC.D)(), [wC, cC] = (0, IC.useState)({
        status: "loading"
      });
      return (0, IC.useEffect)((() => {
        let IC = !1;
        return cC({
          status: "loading"
        }), nI.d.listReplays(FC, CC).then((CC => {
          IC || cC({
            status: "loaded",
            value: CC
          })
        })).catch((CC => {
          console.error("Failed to list studio replays", CC), IC || cC({
            status: "error",
            message: (0, BC.o)(CC, zC("studio:replaysLoadFailed"))
          })
        })), () => {
          IC = !0
        }
      }), [CC]), wC
    }
    var fI = zC(1644);
    const UI = BC.Q.replay,
      SI = BC.Q.filters,
      PI = BC.Q.endedAt,
      WI = {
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
      VI = {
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

    function aI(CC) {
      let {
        item: FC,
        selected: zC,
        onSelect: IC
      } = CC;
      const {
        t: wC
      } = (0, uC.D)(), gC = (0, BC.r)(FC);
      return (0, HC.jsxs)("button", {
        type: "button",
        className: cC()("StudioReplayListItem", {
          StudioReplayListItemSelected: zC
        }),
        onClick: IC,
        children: [(0, HC.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, HC.jsx)("span", {
            children: (0, BC.l)(FC.startedAtMs)
          }), (0, HC.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: OC(FC.inGameDurationMs)
          })]
        }), gC.length > 0 && (0, HC.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: gC.map((CC => (0, HC.jsx)("span", {
            className: cC()("StudioReplayTag", `StudioReplayTag-${CC}`),
            children: wC(VI[CC])
          }, CC)))
        })]
      })
    }

    function HI(CC) {
      let {
        gameAnalyticsId: FC,
        userContext: zC,
        availability: IC
      } = CC;
      const {
        t: wC
      } = (0, uC.D)();
      return "on" === IC ? (0, HC.jsx)(RI, {
        gameAnalyticsId: FC,
        userContext: zC
      }) : "failed" === IC ? (0, HC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, HC.jsx)(TC.d, {
          name: "face-dizzy"
        }), wC("studio:replaysStartFailed"), (0, HC.jsx)(hC.bb, {
          onClick: () => {
            DC.d.startNow()
          },
          children: wC("general:tryAgain")
        })]
      }) : (0, HC.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, HC.jsx)(dC.b, {})
      })
    }

    function RI(CC) {
      var FC, zC;
      let {
        gameAnalyticsId: wC,
        userContext: gC
      } = CC;
      const {
        t: yC
      } = (0, uC.D)(), kC = JI(wC, gC), [GC, vC] = (0, qC.k)(), pC = (0, BC.K)(GC.get(SI)), nC = (0, BC.H)(GC.get(PI)), MC = GC.get(UI), NC = "loaded" === kC.status ? (0, BC.d)(kC.value.recordings, pC, nC) : [], iC = "loaded" === kC.status ? (0, BC.T)(kC.value.recordings, NC, MC) : [], tC = null !== (FC = null !== MC && void 0 !== MC ? MC : null === (zC = iC[0]) || void 0 === zC ? void 0 : zC.recordingId) && void 0 !== FC ? FC : null, [JC, fC] = (0, IC.useState)(MC), [UC, SC] = (0, IC.useState)(!1), PC = (0, IC.useRef)(null), WC = (0, IC.useRef)(null !== MC), VC = (0, IC.useRef)(null);

      function aC(CC) {
        CC === JC && CC === tC || (VC.current = null, WC.current = !0, SC(!0), fC(CC), vC((FC => {
          (0, qC.f)(FC, UI, CC)
        }), {
          push: !0
        }))
      }

      function RC(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        tC !== JC && (VC.current = tC), vC((zC => {
          (0, qC.f)(zC, UI, tC), (0, qC.f)(zC, SI, (0, BC.i)(CC)), FC && (0, qC.f)(zC, PI, null)
        }))
      }

      function OC(CC) {
        RC(pC.includes(CC) ? pC.filter((FC => FC !== CC)) : [...pC, CC])
      }
      if ((0, IC.useEffect)((() => {
          null !== MC && MC !== VC.current && fC(MC)
        }), [MC]), (0, IC.useEffect)((() => {
          WC.current && null !== PC.current && (WC.current = !1, PC.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [JC, kC.status]), "loading" === kC.status) return (0, HC.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, HC.jsx)(dC.b, {})
      });
      if ("error" === kC.status) return (0, HC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, HC.jsx)(TC.d, {
          name: "face-dizzy"
        }), kC.message]
      });
      const {
        recordings: bC,
        dailyQuota: xC
      } = kC.value;
      if (0 === bC.length) return (0, HC.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, HC.jsx)(TC.d, {
          name: "video"
        }), yC(0 === xC ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const ZC = BC.M.filter((CC => bC.some((FC => (0, BC.G)(FC, CC))))),
        EC = tC !== JC;
      return (0, HC.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, HC.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== nC && (0, HC.jsxs)(hC.bb, {
            active: !0,
            onClick: () => {
              RC(pC, !0)
            },
            children: [yC("studio:replaysFilterEndedAt", {
              minutes: (0, XC.w)(nC.minute, nC.orLonger ? nC.minute : 1 / 0)
            }), (0, HC.jsx)(TC.d, {
              name: "xmark"
            })]
          }), ZC.map((CC => (0, HC.jsx)(hC.bb, {
            active: pC.includes(CC),
            onClick: () => {
              OC(CC)
            },
            children: yC(WI[CC])
          }, CC))), xC > 0 && (0, HC.jsx)("span", {
            className: "StudioReplaysQuota",
            children: yC("studio:replaysQuota", {
              count: xC
            })
          })]
        }), (0, HC.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, HC.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === NC.length && (0, HC.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [yC("studio:replaysNoMatch"), (0, HC.jsx)(hC.bb, {
                onClick: () => {
                  RC([], !0)
                },
                children: yC("studio:replaysClearFilters")
              })]
            }), iC.map((CC => (0, HC.jsx)(aI, {
              item: CC,
              selected: CC.recordingId === tC,
              onSelect: () => {
                aC(CC.recordingId)
              }
            }, CC.recordingId)))]
          }), null !== tC && (0, HC.jsxs)(fI.d, {
            level: 2,
            surface: "page",
            ref: PC,
            className: cC()("StudioReplayViewer", {
              StudioReplayViewerWaiting: EC
            }),
            children: [!EC && (0, HC.jsx)(iI, {
              gameAnalyticsId: wC,
              recordingId: tC,
              userContext: gC,
              autoPlay: UC
            }, tC), EC && (0, HC.jsx)(tI, {
              onPlay: () => {
                aC(tC)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);