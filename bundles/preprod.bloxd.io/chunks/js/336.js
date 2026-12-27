export const id = 336;
export const ids = [336];
export const modules = {
  44376: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => VQ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ);
    const pZ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      yZ = 3e3;

    function rZ(ZZ) {
      return ZZ.down && ZZ.inPlay && !ZZ.bound
    }

    function NZ(ZZ, fZ) {
      let QZ = 0,
        aZ = ZZ.length;
      for (; QZ < aZ;) {
        const sZ = QZ + aZ >> 1;
        ZZ[sZ].atMs <= fZ ? QZ = sZ + 1 : aZ = sZ
      }
      return QZ - 1
    }

    function gZ(ZZ) {
      let {
        code: fZ,
        unbound: QZ
      } = ZZ;
      return `${fZ}:${QZ}`
    }

    function IZ(ZZ, fZ) {
      return fZ[1] - ZZ[1] || (ZZ[0] < fZ[0] ? -1 : 1)
    }
    const CZ = {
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

    function KZ(ZZ) {
      var fZ;
      const QZ = CZ[ZZ];
      if (void 0 !== QZ) return QZ;
      const aZ = null !== (fZ = /^(?:Key|Digit)(.)$/.exec(ZZ)) && void 0 !== fZ ? fZ : /^Numpad(.+)$/.exec(ZZ);
      return null !== aZ ? ZZ.startsWith("Numpad") ? `Num ${aZ[1]}` : aZ[1] : ZZ
    }
    const vZ = 250,
      uZ = 60;
    var qZ = QZ(1395);
    const zZ = 6;

    function hZ(ZZ) {
      const fZ = Math.max(0, Math.floor(ZZ / 1e3)),
        QZ = Math.floor(fZ / 3600),
        aZ = Math.floor(fZ % 3600 / 60),
        sZ = String(fZ % 60).padStart(2, "0");
      return QZ > 0 ? `${QZ}:${String(aZ).padStart(2,"0")}:${sZ}` : `${aZ}:${sZ}`
    }

    function oZ(ZZ, fZ) {
      return getComputedStyle(ZZ).getPropertyValue(fZ).trim()
    }

    function nZ(ZZ, fZ) {
      switch (ZZ.kind) {
        case "note":
          return ZZ.label;
        case "hidden":
          return fZ.tabHidden;
        default:
          return fZ[ZZ.kind]
      }
    }

    function JZ(ZZ) {
      let {
        draw: fZ,
        className: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        const ZZ = sZ.current,
          QZ = ZZ.getContext("2d");
        if (null === fZ || null === QZ) return;
        const {
          clientWidth: aZ,
          clientHeight: GZ
        } = ZZ, pZ = window.devicePixelRatio;
        ZZ.width = Math.round(aZ * pZ), ZZ.height = Math.round(GZ * pZ), QZ.setTransform(pZ, 0, 0, pZ, 0, 0), fZ(QZ, aZ, GZ, ZZ)
      }), [fZ]), (0, qZ.jsx)("canvas", {
        ref: sZ,
        className: QZ
      })
    }

    function cZ(ZZ) {
      let {
        controller: fZ,
        frames: QZ,
        input: sZ,
        markers: GZ,
        inactiveRanges: pZ,
        videoGaps: NZ,
        labels: gZ
      } = ZZ;
      const {
        timeline: CZ
      } = fZ, cZ = (0, aZ.useRef)(null), [bZ, AZ] = (0, aZ.useState)(0), [WZ, SZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(null), eZ = Math.max(1, CZ.durationMs);
      ! function(ZZ, fZ, QZ) {
        (0, aZ.useEffect)((() => {
          let aZ = 0,
            sZ = NaN;
          const GZ = () => {
            var pZ;
            aZ = requestAnimationFrame(GZ);
            const yZ = (null !== (pZ = fZ.current) && void 0 !== pZ ? pZ : ZZ.getPositionMs()) / Math.max(1, ZZ.timeline.durationMs) * 100;
            yZ !== sZ && (sZ = yZ, QZ.current.style.setProperty("--brv-position", `${yZ}%`))
          };
          return GZ(), () => {
            cancelAnimationFrame(aZ)
          }
        }), [ZZ])
      }(fZ, LZ, cZ), (0, aZ.useEffect)((() => {
        const ZZ = cZ.current,
          fZ = new ResizeObserver((() => {
            AZ(ZZ.clientWidth)
          }));
        return fZ.observe(ZZ), () => {
          fZ.disconnect()
        }
      }), []);
      const MZ = (0, aZ.useMemo)((() => 0 === bZ ? null : function(ZZ, fZ, QZ) {
          const aZ = Math.max(1, Math.min(QZ, Math.floor(fZ.durationMs / vZ))),
            sZ = fZ.durationMs / aZ,
            GZ = new Array(aZ).fill(0);
          for (const pZ of ZZ) fZ.contains(pZ.atMs) && GZ[Math.min(aZ - 1, Math.floor(fZ.toPosition(pZ.atMs) / sZ))]++;
          return {
            bucketMs: sZ,
            fps: GZ.map((ZZ => 0 === ZZ ? null : 1e3 * ZZ / sZ))
          }
        }(QZ, CZ, Math.round(bZ))), [QZ, CZ, bZ]),
        XZ = fZ.lowFps,
        dZ = (0, aZ.useMemo)((() => null === MZ ? null : (ZZ, fZ, QZ, aZ) => {
          ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
            ZZ.clearRect(0, 0, QZ, aZ);
            const pZ = QZ / fZ.fps.length;
            fZ.fps.forEach(((fZ, QZ) => {
              if (null === fZ) return;
              const yZ = Math.max(1, Math.min(fZ, uZ) / uZ * aZ);
              ZZ.fillStyle = fZ < sZ ? GZ.lowFps : GZ.fps, ZZ.fillRect(QZ * pZ, aZ - yZ, Math.max(1, pZ), yZ)
            }))
          }(ZZ, MZ, fZ, QZ, XZ, {
            fps: oZ(aZ, "--brv-fps"),
            lowFps: oZ(aZ, "--brv-low-fps")
          })
        }), [MZ, XZ]),
        EZ = (0, aZ.useMemo)((() => {
          if (0 === bZ || !sZ.inputRecorded) return null;
          const ZZ = function(ZZ, fZ, QZ) {
            const aZ = Math.max(1, fZ.durationMs) / QZ,
              sZ = new Array(QZ).fill(0),
              GZ = new Array(QZ).fill(0);
            for (const pZ of ZZ) {
              if (!pZ.down || !fZ.contains(pZ.atMs)) continue;
              const ZZ = Math.min(QZ - 1, Math.floor(fZ.toPosition(pZ.atMs) / aZ));
              sZ[ZZ]++, rZ(pZ) && GZ[ZZ]++
            }
            return {
              presses: sZ,
              unbound: GZ
            }
          }(sZ.keys, CZ, Math.max(1, Math.round(bZ)));
          return (fZ, QZ, aZ, sZ) => {
            ! function(ZZ, fZ, QZ, aZ, sZ) {
              ZZ.clearRect(0, 0, QZ, aZ);
              const GZ = QZ / fZ.presses.length;
              fZ.presses.forEach(((QZ, pZ) => {
                if (0 === QZ) return;
                const yZ = fZ.unbound[pZ] > 0;
                ZZ.globalAlpha = yZ ? 1 : Math.min(1, .35 + .15 * QZ), ZZ.fillStyle = yZ ? sZ.unbound : sZ.presses, ZZ.fillRect(pZ * GZ, 0, Math.max(yZ ? 2 : 1, GZ), aZ)
              })), ZZ.globalAlpha = 1
            }(fZ, ZZ, QZ, aZ, {
              presses: oZ(sZ, "--brv-key-press"),
              unbound: oZ(sZ, "--brv-key-unbound")
            })
          }
        }), [sZ, CZ, bZ]),
        tZ = (0, aZ.useMemo)((() => function(ZZ) {
          const fZ = [];
          for (const aZ of ZZ) {
            var QZ;
            if (!rZ(aZ)) continue;
            let ZZ = fZ.at(-1);
            (void 0 === ZZ || aZ.atMs - ZZ.endMs > yZ) && (ZZ = {
              startMs: aZ.atMs,
              endMs: aZ.atMs,
              counts: new Map
            }, fZ.push(ZZ)), ZZ.endMs = aZ.atMs, ZZ.counts.set(aZ.code, (null !== (QZ = ZZ.counts.get(aZ.code)) && void 0 !== QZ ? QZ : 0) + 1)
          }
          return fZ.map((ZZ => {
            let {
              startMs: fZ,
              endMs: QZ,
              counts: aZ
            } = ZZ;
            return {
              startMs: fZ,
              endMs: QZ,
              keys: [...aZ].sort(IZ)
            }
          }))
        }(sZ.keys.filter((ZZ => CZ.contains(ZZ.atMs))))), [sZ.keys, CZ]),
        iZ = ZZ => CZ.toPosition(ZZ) / eZ * 100,
        HZ = ZZ => iZ(ZZ) / 100 * bZ,
        PZ = ZZ => {
          const fZ = cZ.current.getBoundingClientRect();
          return {
            px: ZZ - fZ.left,
            positionMs: Math.max(0, Math.min(fZ.width, ZZ - fZ.left)) / fZ.width * eZ
          }
        },
        UZ = null === WZ || 0 === bZ ? null : {
          px: WZ,
          positionMs: Math.max(0, Math.min(bZ, WZ)) / bZ * eZ
        },
        kZ = null === UZ || null === MZ ? null : function(ZZ, fZ) {
          const QZ = Math.max(0, Math.min(ZZ.fps.length - 1, Math.floor(fZ / ZZ.bucketMs))),
            aZ = ZZ.fps[QZ];
          return null === aZ ? null : Math.round(aZ)
        }(MZ, UZ.positionMs),
        VZ = null !== UZ && NZ.some((ZZ => UZ.px >= HZ(ZZ.startMs) && UZ.px < HZ(ZZ.endMs))),
        DZ = null === UZ ? void 0 : GZ.find((ZZ => {
          var fZ;
          return UZ.px >= HZ(ZZ.atMs) - zZ && UZ.px <= HZ(null !== (fZ = ZZ.endMs) && void 0 !== fZ ? fZ : ZZ.atMs) + zZ
        })),
        YZ = null === UZ ? void 0 : tZ.find((ZZ => UZ.px >= HZ(ZZ.startMs) - zZ && UZ.px <= HZ(ZZ.endMs) + zZ));
      return (0, qZ.jsxs)("div", {
        ref: cZ,
        className: sZ.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ZZ => {
          ZZ.currentTarget.setPointerCapture(ZZ.pointerId);
          const fZ = PZ(ZZ.clientX);
          SZ(fZ.px), LZ.current = fZ.positionMs
        },
        onPointerMove: ZZ => {
          const fZ = PZ(ZZ.clientX);
          SZ(fZ.px), null !== LZ.current && (LZ.current = fZ.positionMs)
        },
        onPointerUp: ZZ => {
          null !== LZ.current && (fZ.seekToPosition(PZ(ZZ.clientX).positionMs), LZ.current = null)
        },
        onPointerCancel: () => {
          LZ.current = null, SZ(null)
        },
        onPointerLeave: () => {
          SZ(null)
        },
        children: [(0, qZ.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, qZ.jsx)(JZ, {
            draw: dZ,
            className: "brv-seekbar-canvas"
          }), pZ.map((ZZ => {
            const fZ = iZ(ZZ.startMs);
            return (0, qZ.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${fZ}%`,
                width: iZ(ZZ.endMs) - fZ + "%"
              }
            }, ZZ.startMs)
          })), NZ.map((ZZ => {
            const fZ = iZ(ZZ.startMs);
            return (0, qZ.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${fZ}%`,
                width: iZ(ZZ.endMs) - fZ + "%"
              }
            }, ZZ.startMs)
          })), (0, qZ.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== UZ && (0, qZ.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: UZ.px
            }
          })]
        }), sZ.inputRecorded && (0, qZ.jsx)(JZ, {
          draw: EZ,
          className: "brv-seekbar-input"
        }), (0, qZ.jsx)("div", {
          className: "brv-seekbar-markers",
          children: GZ.map(((ZZ, fZ) => {
            var QZ;
            const aZ = iZ(ZZ.atMs),
              sZ = void 0 !== ZZ.endMs;
            return (0, qZ.jsx)("div", {
              className: `brv-marker brv-marker-${ZZ.kind}${sZ?" brv-marker-range":""}`,
              style: {
                left: `${aZ}%`,
                width: sZ ? iZ(null !== (QZ = ZZ.endMs) && void 0 !== QZ ? QZ : ZZ.atMs) - aZ + "%" : void 0
              }
            }, fZ)
          }))
        }), (0, qZ.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== UZ && (0, qZ.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: UZ.px
          },
          children: [hZ(UZ.positionMs), null !== kZ && ` \xb7 ${gZ.fps(kZ)}`, void 0 !== DZ && ` \xb7 ${nZ(DZ,gZ)}`, VZ && ` \xb7 ${gZ.videoGap}`, void 0 !== YZ && ` \xb7 ${gZ.unboundKeys((OZ=YZ.keys,OZ.map((ZZ=>{let[fZ,QZ]=ZZ;return QZ>1?`${KZ(fZ)} \xd7${QZ}`:KZ(fZ)})).join(", ")))}`]
        })]
      });
      var OZ
    }
    var bZ = QZ(7708),
      AZ = QZ(1509),
      WZ = QZ(7489),
      SZ = QZ(1923),
      LZ = QZ(1909),
      eZ = QZ(1829),
      MZ = QZ(10152),
      XZ = QZ(8655),
      dZ = QZ(8646);
    const EZ = [.5, 1, 2, 4, 8, 16];
    var tZ = QZ(44380);

    function iZ(ZZ) {
      const fZ = ZZ.filter((ZZ => ZZ.endMs > ZZ.startMs)).sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)),
        QZ = [];
      for (const aZ of fZ) {
        const ZZ = QZ.at(-1);
        void 0 !== ZZ && aZ.startMs <= ZZ.endMs ? ZZ.endMs = Math.max(ZZ.endMs, aZ.endMs) : QZ.push({
          ...aZ
        })
      }
      return QZ
    }
    class HZ {
      constructor(ZZ) {
        this.PC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.PC = iZ(ZZ), this.positionStarts = [];
        let fZ = 0;
        for (const QZ of this.PC) this.positionStarts.push(fZ), fZ += QZ.endMs - QZ.startMs;
        this.durationMs = fZ
      }
      get startMs() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.PC[0]) || void 0 === fZ ? void 0 : fZ.startMs) && void 0 !== ZZ ? ZZ : 0
      }
      get endMs() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.PC.at(-1)) || void 0 === fZ ? void 0 : fZ.endMs) && void 0 !== ZZ ? ZZ : 0
      }
      toPosition(ZZ) {
        for (let fZ = 0; fZ < this.PC.length; fZ++) {
          const QZ = this.PC[fZ];
          if (ZZ < QZ.endMs) return this.positionStarts[fZ] + Math.max(0, ZZ - QZ.startMs)
        }
        return this.durationMs
      }
      toTime(ZZ) {
        const fZ = Math.max(0, Math.min(this.durationMs, ZZ));
        for (let QZ = this.PC.length - 1; QZ >= 0; QZ--)
          if (fZ >= this.positionStarts[QZ]) return this.PC[QZ].startMs + (fZ - this.positionStarts[QZ]);
        return this.startMs
      }
      contains(ZZ) {
        return this.PC.some((fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs))
      }
      nextPlayableTime(ZZ) {
        for (const fZ of this.PC) {
          if (ZZ < fZ.startMs) return fZ.startMs;
          if (ZZ < fZ.endMs) return ZZ
        }
        return null
      }
    }

    function PZ(ZZ) {
      return [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs))
    }

    function UZ(ZZ, fZ) {
      let QZ = 1 / 0,
        aZ = -1 / 0;
      const sZ = ZZ => {
        QZ = Math.min(QZ, ZZ), aZ = Math.max(aZ, ZZ)
      };
      for (const GZ of [...ZZ.videoSegments, ...ZZ.telemetryChunks]) sZ(GZ.startMs), sZ(GZ.endMs);
      for (const GZ of ZZ.domEvents) sZ(fZ.toEpoch(GZ.timestamp));
      return QZ < aZ ? {
        startMs: QZ,
        endMs: aZ
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class kZ {
      constructor(ZZ, fZ) {
        this.wallNowMs = fZ, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ZZ, this.anchorWallMs = fZ()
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
      timeAtWall(ZZ) {
        return this.playingState ? this.anchorTimeMs + (ZZ - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ZZ) {
        this.anchorTimeMs = ZZ, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ZZ) {
        this.reanchor(), this.speedState = ZZ
      }
      reanchor() {
        const ZZ = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ZZ), this.anchorWallMs = ZZ
      }
    }
    const VZ = "bloxd-clock";
    class DZ {
      constructor(ZZ) {
        this.samples = void 0, this.samples = [];
        for (const QZ of ZZ) {
          var fZ;
          const ZZ = QZ.data;
          QZ.type === tZ.b.Custom && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.tag) === VZ && "number" === typeof(null === (fZ = ZZ.payload) || void 0 === fZ ? void 0 : fZ.epochMs) && this.samples.push({
            domMs: QZ.timestamp,
            offsetMs: ZZ.payload.epochMs - QZ.timestamp
          })
        }
        this.samples.sort(((ZZ, fZ) => ZZ.domMs - fZ.domMs))
      }
      toEpoch(ZZ) {
        return ZZ + this.offsetAtDom(ZZ)
      }
      toDom(ZZ) {
        return ZZ - this.offsetAtDom(ZZ)
      }
      offsetAtDom(ZZ) {
        var fZ, QZ;
        let aZ = 0,
          sZ = this.samples.length - 1;
        for (; aZ < sZ;) {
          const fZ = Math.ceil((aZ + sZ) / 2);
          this.samples[fZ].domMs <= ZZ ? aZ = fZ : sZ = fZ - 1
        }
        return null !== (fZ = null === (QZ = this.samples[aZ]) || void 0 === QZ ? void 0 : QZ.offsetMs) && void 0 !== fZ ? fZ : 0
      }
    }
    const YZ = new Set([tZ.e.MouseMove, tZ.e.MouseInteraction, tZ.e.Scroll, tZ.e.Input, tZ.e.TouchMove, tZ.e.Drag]),
      OZ = "bloxd-active",
      FZ = "player_death",
      TZ = "error",
      RZ = {
        $exception: "error",
        [TZ]: "error",
        death: "death",
        [FZ]: "death"
      };

    function mZ(ZZ, fZ, QZ) {
      return function(ZZ, fZ) {
        const QZ = [];
        for (const aZ of ZZ) {
          let ZZ = aZ.startMs;
          for (const sZ of fZ) sZ.endMs <= ZZ || sZ.startMs >= aZ.endMs || (sZ.startMs > ZZ && QZ.push({
            startMs: ZZ,
            endMs: sZ.startMs
          }), ZZ = Math.max(ZZ, sZ.endMs));
          ZZ < aZ.endMs && QZ.push({
            startMs: ZZ,
            endMs: aZ.endMs
          })
        }
        return QZ
      }(function(ZZ) {
        const fZ = [];
        for (const QZ of ZZ) {
          const ZZ = fZ.at(-1);
          void 0 !== ZZ && QZ.atMs - ZZ.endMs <= 5e3 ? ZZ.endMs = QZ.atMs : fZ.push({
            startMs: QZ.atMs,
            endMs: QZ.atMs
          })
        }
        return fZ
      }(ZZ), iZ([...fZ, ...QZ])).filter((ZZ => ZZ.endMs - ZZ.startMs >= 1e3))
    }

    function lZ(ZZ) {
      var fZ, QZ, aZ;
      return ZZ.type === tZ.b.IncrementalSnapshot ? YZ.has(null !== (QZ = null === (aZ = ZZ.data) || void 0 === aZ ? void 0 : aZ.source) && void 0 !== QZ ? QZ : -1) : ZZ.type === tZ.b.Custom && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.tag) === OZ
    }
    const xZ = {
        [tZ.g.MouseDown]: "mouse",
        [tZ.g.TouchStart]: "touch"
      },
      wZ = {
        [tZ.g.MouseUp]: "mouse",
        [tZ.g.TouchEnd]: "touch",
        [tZ.g.TouchCancel]: "touch"
      };

    function jZ(ZZ) {
      var fZ, QZ;
      const aZ = ZZ.data;
      if (ZZ.type !== tZ.b.IncrementalSnapshot || (null === aZ || void 0 === aZ ? void 0 : aZ.source) !== tZ.e.MouseInteraction) return null;
      const sZ = xZ[null !== (fZ = aZ.type) && void 0 !== fZ ? fZ : -1],
        GZ = null !== sZ && void 0 !== sZ ? sZ : wZ[null !== (QZ = aZ.type) && void 0 !== QZ ? QZ : -1];
      return void 0 === GZ ? null : {
        kind: 1 === aZ.pointerType ? "touch" : GZ,
        change: void 0 === sZ ? -1 : 1
      }
    }

    function BZ(ZZ) {
      var fZ;
      return ZZ.type === tZ.b.IncrementalSnapshot && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source) === tZ.e.Scroll
    }

    function Zf(ZZ, fZ, QZ) {
      const aZ = [],
        sZ = {},
        GZ = (ZZ, fZ) => {
          const QZ = sZ[ZZ];
          void 0 !== QZ && (aZ.push({
            startMs: QZ.sinceMs,
            endMs: Math.min(fZ, QZ.sinceMs + 6e4)
          }), delete sZ[ZZ])
        };
      let pZ = 0;
      const yZ = ZZ => {
        for (; pZ < QZ.length && QZ[pZ].startMs <= ZZ; pZ++) GZ("mouse", QZ[pZ].startMs), GZ("touch", QZ[pZ].startMs)
      };
      for (const rZ of ZZ) {
        const ZZ = fZ.toEpoch(rZ.timestamp);
        yZ(ZZ);
        for (const fZ of ["mouse", "touch"]) void 0 !== sZ[fZ] && ZZ - sZ[fZ].sinceMs > 6e4 && GZ(fZ, ZZ);
        if (BZ(rZ)) GZ("touch", ZZ);
        else {
          const fZ = jZ(rZ),
            QZ = null === fZ ? void 0 : sZ[fZ.kind];
          1 === (null === fZ || void 0 === fZ ? void 0 : fZ.change) && void 0 === QZ ? sZ[fZ.kind] = {
            count: 1,
            sinceMs: ZZ
          } : null !== fZ && void 0 !== QZ && (QZ.count += fZ.change, 0 === QZ.count && GZ(fZ.kind, ZZ))
        }
        lZ(rZ) && aZ.push({
          startMs: ZZ,
          endMs: ZZ
        })
      }
      return yZ(1 / 0), GZ("mouse", 1 / 0), GZ("touch", 1 / 0), aZ.sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs))
    }

    function ff(ZZ, fZ) {
      const QZ = [];
      for (const pZ of ZZ)
        if (pZ.type === tZ.b.Custom) {
          var aZ;
          const ZZ = null === (aZ = pZ.data) || void 0 === aZ ? void 0 : aZ.tag,
            sZ = void 0 === ZZ ? void 0 : RZ[ZZ];
          void 0 !== sZ && QZ.push({
            kind: sZ,
            atMs: fZ.toEpoch(pZ.timestamp)
          })
        } else if (pZ.type === tZ.b.Plugin) {
        var sZ, GZ;
        const ZZ = pZ.data;
        "rrweb/console@1" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.plugin) || "error" !== (null === (sZ = ZZ.payload) || void 0 === sZ ? void 0 : sZ.level) && "assert" !== (null === (GZ = ZZ.payload) || void 0 === GZ ? void 0 : GZ.level) || QZ.push({
          kind: "error",
          atMs: fZ.toEpoch(pZ.timestamp)
        })
      }
      return QZ
    }
    const Qf = 3e6;
    class af {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qf;
        this.fetchUrls = ZZ, this.onUrls = fZ, this.wallNowMs = QZ, this.refreshableAfterMs = aZ, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = QZ()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ZZ = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ZZ > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ZZ) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ZZ) {
        this.inFlight = !0;
        const fZ = this.wallNowMs();
        this.lastRefreshWallMs = fZ;
        let QZ = !1;
        ZZ().then((ZZ => {
          this.destroyed || (this.urlsFetchedAtWallMs = fZ, this.onUrls(ZZ))
        })).catch((ZZ => {
          console.error("Failed to refresh the replay's URLs.", ZZ), QZ = !0
        })).finally((() => {
          this.inFlight = !1, QZ && this.request()
        }))
      }
    }
    class sf {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qf;
        this.source = ZZ, this.description = fZ, this.wallNowMs = QZ, this.refreshableAfterMs = aZ, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ZZ) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const fZ = this.wallNowMs();
        for (const QZ of ZZ) this.entries.set(QZ.sequence, {
          urls: QZ,
          fetchedAtWallMs: fZ
        })
      }
      get(ZZ) {
        const fZ = this.getFresh(ZZ);
        return null !== fZ ? fZ : null === this.source || this.unavailable.has(ZZ) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ZZ) {
        return null === this.getFresh(ZZ) && !this.unavailable.has(ZZ)
      }
      request(ZZ) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const fZ = ZZ.filter((ZZ => this.needs(ZZ)));
        fZ.length > 0 && this.fetch(this.source, fZ.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ZZ) {
        const fZ = this.entries.get(ZZ);
        return void 0 === fZ ? null : null === this.source || this.wallNowMs() - fZ.fetchedAtWallMs < this.refreshableAfterMs ? fZ.urls : null
      }
      fetch(ZZ, fZ) {
        this.inFlight = !0;
        const QZ = this.wallNowMs();
        ZZ.load(fZ).then((ZZ => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const aZ = new Set;
          for (const fZ of ZZ) this.entries.set(fZ.sequence, {
            urls: fZ,
            fetchedAtWallMs: QZ
          }), aZ.add(fZ.sequence);
          for (const QZ of fZ) aZ.has(QZ) || (console.warn(`Replay sequence ${QZ} has no ${this.description}.`), this.unavailable.add(QZ))
        })).catch((ZZ => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ZZ), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Gf {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qf;
        this.load = fZ, this.onLoaded = QZ, this.onFailed = aZ, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pf([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)).map((ZZ => ({
          chunk: ZZ,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new sf(sZ, "telemetry URLs", GZ, pZ), this.urls.reset(Nf(ZZ))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ZZ => "loaded" === ZZ.status)).length
      }
      update(ZZ, fZ, QZ) {
        if (null === this.load || this.destroyed) return;
        const aZ = fZ.toPosition(ZZ),
          sZ = fZ.toTime(aZ - 1e4),
          GZ = fZ.toTime(aZ + 6e4 * Math.max(1, QZ)),
          pZ = fZ.toTime(aZ + 12e4 * Math.max(1, QZ)),
          yZ = this.chunks.filter((ZZ => "idle" === ZZ.status && ZZ.chunk.endMs >= sZ && ZZ.chunk.startMs <= pZ)).sort(((fZ, QZ) => gf(ZZ, fZ.chunk) - gf(ZZ, QZ.chunk)));
        this.urls.request(yZ.flatMap((ZZ => {
          var fZ;
          let {
            chunk: QZ
          } = ZZ;
          return null !== (fZ = QZ.sequence) && void 0 !== fZ ? fZ : []
        })));
        for (const rZ of yZ) {
          if (this.loading >= 3) return;
          const ZZ = rZ.chunk.startMs <= GZ ? this.getUrl(rZ.chunk) : null;
          null !== ZZ && this.startLoad(rZ, ZZ, this.load)
        }
      }
      replaceUrls(ZZ) {
        this.urls.reset(Nf(ZZ));
        for (const fZ of this.chunks) {
          const QZ = ZZ.find((ZZ => ZZ.startMs === fZ.chunk.startMs && ZZ.endMs === fZ.chunk.endMs));
          void 0 !== QZ && (fZ.chunk = QZ, "failed" === fZ.status && (fZ.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ZZ) {
        var fZ;
        if (void 0 === ZZ.sequence) return null !== (fZ = ZZ.url) && void 0 !== fZ ? fZ : null;
        const QZ = this.urls.get(ZZ.sequence);
        return "string" === typeof QZ ? null : QZ.url
      }
      startLoad(ZZ, fZ, QZ) {
        ZZ.status = "loading", ZZ.attempts++, this.loading++, QZ(fZ).then((fZ => {
          this.destroyed || (ZZ.status = "loaded", ZZ.telemetry = fZ, this.merge(), this.onLoaded())
        })).catch((fZ => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ZZ.chunk.startMs}-${ZZ.chunk.endMs}.`, fZ), ZZ.status = ZZ.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ZZ = function(ZZ) {
          const fZ = [];
          let QZ = !1;
          for (const aZ of ZZ) {
            const ZZ = fZ.at(-1);
            if (null === aZ.telemetry) {
              QZ = !1;
              continue
            }
            const sZ = yf(aZ.telemetry, aZ.chunk);
            void 0 !== ZZ && QZ && aZ.chunk.startMs <= ZZ.endMs + 1e3 ? (ZZ.telemetry.push(sZ), ZZ.endMs = aZ.chunk.endMs) : (fZ.push({
              telemetry: [sZ],
              endMs: aZ.chunk.endMs
            }), QZ = !0)
          }
          return fZ.map((ZZ => ({
            telemetry: rf(pf(ZZ.telemetry), ZZ.endMs),
            endMs: ZZ.endMs
          })))
        }(this.chunks);
        this.merged = pf(ZZ.map((ZZ => ZZ.telemetry))), this.hidden = ZZ.flatMap((ZZ => function(ZZ, fZ) {
          const QZ = [];
          let aZ = null;
          for (const {
              atMs: sZ,
              event: GZ
            }
            of ZZ.events) "hidden" === GZ && null === aZ ? aZ = sZ : "visible" === GZ && null !== aZ && (QZ.push({
            startMs: aZ,
            endMs: sZ
          }), aZ = null);
          return null !== aZ && QZ.push({
            startMs: aZ,
            endMs: fZ
          }), iZ(QZ)
        }(ZZ.telemetry, ZZ.endMs)))
      }
    }

    function pf(ZZ) {
      return {
        inputRecorded: ZZ.some((ZZ => ZZ.keys.length > 0)),
        frames: ZZ.flatMap((ZZ => ZZ.frames)),
        states: ZZ.flatMap((ZZ => ZZ.states)),
        events: ZZ.flatMap((ZZ => ZZ.events)),
        actions: ZZ.flatMap((ZZ => ZZ.actions)),
        keys: ZZ.flatMap((ZZ => ZZ.keys))
      }
    }

    function yf(ZZ, fZ) {
      const {
        actions: QZ
      } = ZZ;
      return !ZZ.inputRecorded || QZ.length > 0 && QZ[0].atMs <= fZ.startMs + 1 ? ZZ : {
        ...ZZ,
        actions: [{
          atMs: fZ.startMs,
          bits: 0
        }, ...QZ]
      }
    }

    function rf(ZZ, fZ) {
      const QZ = ZZ.actions.at(-1);
      return void 0 === QZ || 0 === QZ.bits ? ZZ : {
        ...ZZ,
        actions: [...ZZ.actions, {
          atMs: fZ,
          bits: 0
        }]
      }
    }

    function Nf(ZZ) {
      return ZZ.flatMap((ZZ => {
        let {
          sequence: fZ,
          url: QZ
        } = ZZ;
        return void 0 === fZ || void 0 === QZ ? [] : [{
          sequence: fZ,
          url: QZ
        }]
      }))
    }

    function gf(ZZ, fZ) {
      return ZZ < fZ.startMs ? fZ.startMs - ZZ : ZZ > fZ.endMs ? 2 * (ZZ - fZ.endMs) : 0
    }
    class If {
      constructor(ZZ, fZ, QZ, aZ) {
        this.data = ZZ, this.domClock = fZ, this.timeline = QZ, this.options = aZ, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gf(ZZ.telemetryChunks, aZ.loadTelemetryChunk, (() => {
          this.rebuild()
        }), aZ.onTelemetryFailed, aZ.telemetryUrls), this.rebuild()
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
      update(ZZ, fZ) {
        this.telemetry.update(ZZ, this.timeline, fZ)
      }
      replaceTelemetryUrls(ZZ) {
        this.telemetry.replaceUrls(ZZ)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ZZ) {
        return this.telemetry.hiddenRanges.some(Cf(ZZ))
      }
      isVideoGapAt(ZZ) {
        return this.videoGapRanges.some(Cf(ZZ))
      }
      rebuild() {
        const ZZ = this.telemetry.telemetry,
          fZ = this.telemetry.hiddenRanges;
        var QZ, aZ;
        this.videoGapRanges = mZ(ZZ.frames, this.data.videoSegments, fZ), null !== this.activity && (QZ = this.activity.hidden, aZ = fZ, QZ.length === aZ.length && QZ.every(((ZZ, fZ) => ZZ.startMs === aZ[fZ].startMs && ZZ.endMs === aZ[fZ].endMs))) || (this.activity = {
          hidden: fZ,
          PC: Zf(this.data.domEvents, this.domClock, fZ)
        }), this.inactiveRangeList = function(ZZ, fZ, QZ, aZ) {
          const sZ = [...fZ];
          if (ZZ.length > 0) {
            let fZ = QZ.startMs;
            for (const GZ of [...ZZ, {
                startMs: QZ.endMs,
                endMs: QZ.endMs
              }]) {
              const ZZ = GZ.startMs - 1e3;
              ZZ - fZ >= aZ && sZ.push({
                startMs: fZ,
                endMs: ZZ
              }), fZ = Math.max(fZ, GZ.endMs)
            }
          }
          return iZ(sZ).filter((ZZ => ZZ.endMs - ZZ.startMs >= aZ))
        }(this.activity.PC, fZ, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ZZ) {
          const {
            timeline: fZ
          } = ZZ;
          return [...ff(ZZ.domEvents, ZZ.domClock), ...ZZ.telemetry.events.filter((ZZ => {
            let {
              event: fZ
            } = ZZ;
            return "contextLost" === fZ
          })).map((ZZ => {
            let {
              atMs: fZ
            } = ZZ;
            return {
              kind: "graphicsCrash",
              atMs: fZ
            }
          })), ...ZZ.hidden.map((ZZ => ({
            kind: "hidden",
            atMs: ZZ.startMs,
            endMs: ZZ.endMs
          }))), ...ZZ.extraMarkers].filter((ZZ => ZZ.atMs >= fZ.startMs && ZZ.atMs <= fZ.endMs && (fZ.contains(ZZ.atMs) || fZ.contains(ZZ.atMs - 1)))).sort(((ZZ, fZ) => ZZ.atMs - fZ.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ZZ,
          extraMarkers: this.data.markers,
          hidden: fZ,
          timeline: this.timeline
        })
      }
    }

    function Cf(ZZ) {
      return fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs
    }
    class Kf {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ZZ, fZ, QZ) => {
            let {
              replayer: aZ
            } = QZ;
            this.record(ZZ), fZ && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(aZ)
            })))
          }
        }
      }
      settle(ZZ) {
        const fZ = ZZ.iframe.contentDocument;
        if (null === fZ || void 0 === fZ || !fZ.documentElement.classList.contains("rrweb-paused")) return;
        const QZ = ZZ.getMetaData().startTime + ZZ.getCurrentTime();
        ! function(ZZ, fZ, QZ, aZ) {
          for (const sZ of ZZ) {
            const ZZ = sZ.effect,
              GZ = QZ.get(fZ.getId(ZZ.target)),
              pZ = void 0 === GZ ? 1 / 0 : aZ - GZ,
              yZ = Math.min(Math.max(pZ, Number(sZ.currentTime)), Number(ZZ.getComputedTiming().endTime));
            Number.isFinite(yZ) && (sZ.currentTime = yZ)
          }
        }(fZ.getAnimations(), ZZ.getMirror(), this.addedAt, QZ)
      }
      record(ZZ) {
        if (ZZ.type === tZ.b.FullSnapshot) this.addedAt.clear();
        else if (ZZ.type === tZ.b.IncrementalSnapshot && ZZ.data.source === tZ.e.Mutation) {
          for (const {
              id: fZ
            }
            of ZZ.data.removes) this.addedAt.delete(fZ);
          for (const {
              node: fZ
            }
            of ZZ.data.adds) this.addedAt.set(fZ.id, ZZ.timestamp)
        }
      }
    }
    const vf = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      uf = new Set(["srcset", "imagesrcset"]),
      qf = new Set(["to", "from", "by", "values"]),
      zf = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      hf = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      of = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      nf = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Jf = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      bf = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Af = /^data:image\/(?!svg)/i,
      Wf = "about:invalid";

    function Sf(ZZ, fZ) {
      let {
        hosts: QZ
      } = fZ, aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sZ = ZZ.trim();
      if (/[\\\u0000-\u001f]/.test(sZ)) return !1;
      if (!bf.test(sZ)) return !0;
      let GZ;
      try {
        GZ = new URL(sZ.startsWith("//") ? `https:${sZ}` : sZ)
      } catch {
        return !1
      }
      return "data:" === GZ.protocol ? aZ ? "text/css" !== sZ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Af.test(sZ) : "blob:" === GZ.protocol || ("http:" === GZ.protocol || "https:" === GZ.protocol) && QZ.some((ZZ => GZ.hostname === ZZ || GZ.hostname.endsWith(`.${ZZ}`)))
    }

    function Lf(ZZ, fZ) {
      return ZZ.replace(hf, (function(ZZ) {
        for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
        if (Sf(aZ.slice(0, 7).find((ZZ => "string" === typeof ZZ)), fZ, !0)) return ZZ;
        const GZ = ZZ.slice(0, 4).toLowerCase();
        return "url(" === GZ ? `url("${Wf}")` : "@imp" === GZ ? `@import "${Wf}"` : `"${Wf}"`
      }))
    }

    function ef(ZZ) {
      return Jf.test(ZZ.replace(hf, '""'))
    }

    function Mf(ZZ) {
      let fZ = "between";
      for (let QZ = 0; QZ < ZZ.length; QZ++) {
        const aZ = ZZ[QZ];
        if ("/" === aZ && "*" === ZZ[QZ + 1]) {
          if (QZ = ZZ.indexOf("*/", QZ + 2), -1 === QZ) return "open";
          QZ++, fZ = "between"
        } else if ('"' === aZ || "'" === aZ) {
          for (QZ++; QZ < ZZ.length && ZZ[QZ] !== aZ && !/[\n\r\f]/.test(ZZ[QZ]); QZ++) "\\" === ZZ[QZ] && QZ++;
          if (QZ >= ZZ.length) return "open";
          fZ = "token"
        } else "\\" === aZ ? (QZ++, fZ = "token") : ";" === aZ || "{" === aZ || "}" === aZ ? fZ = "between" : /\s/.test(aZ) || (fZ = "token")
      }
      return fZ
    }

    function Xf(ZZ, fZ) {
      const QZ = Lf(ZZ, fZ);
      if (ef(QZ) || "open" === Mf(QZ)) return "";
      if (!QZ.includes("\\")) return QZ;
      const aZ = function(ZZ) {
        return ZZ.replace(nf, ((ZZ, fZ, QZ) => void 0 !== fZ ? String.fromCodePoint(Math.min(parseInt(fZ, 16), 1114111)) : null !== QZ && void 0 !== QZ ? QZ : ""))
      }(QZ);
      return Lf(aZ, fZ) !== aZ || ef(aZ) ? "" : QZ
    }

    function df(ZZ, fZ) {
      const QZ = of.test(ZZ) ? Xf(ZZ, fZ) : ZZ;
      return QZ.split("/* rr_split */").every((ZZ => "between" === Mf(ZZ))) ? QZ : ""
    }

    function Ef(ZZ, fZ, QZ) {
      if ("string" === typeof fZ) {
        const aZ = ZZ.toLowerCase();
        if (zf.has(aZ)) return null;
        if (uf.has(aZ)) return function(ZZ, fZ) {
          return ZZ.split(",").every((ZZ => {
            const QZ = ZZ.trim().split(/\s+/)[0];
            return void 0 === QZ || "" === QZ || Sf(QZ, fZ)
          }))
        }(fZ, QZ) ? fZ : null;
        if (qf.has(aZ)) {
          return fZ.split(";").every((ZZ => Sf(ZZ, QZ))) ? Ef("", fZ, QZ) : null
        }
        return vf.has(aZ) ? Sf(fZ, QZ) ? fZ : null : "_csstext" === aZ ? df(fZ, QZ) : of.test(fZ) ? Xf(fZ, QZ) : fZ
      }
      if (Array.isArray(fZ)) return fZ.map((ZZ => Ef("", ZZ, QZ)));
      if (null !== fZ && "object" === typeof fZ) {
        const aZ = "style" === ZZ.toLowerCase(),
          sZ = {};
        for (const [ZZ, pZ] of Object.entries(fZ)) sZ[ZZ] = Ef(aZ ? "" : ZZ, pZ, QZ);
        const {
          id: GZ
        } = sZ;
        if ("number" === typeof GZ && QZ.styleTextIds.has(GZ))
          for (const ZZ of ["textContent", "value"]) {
            const fZ = sZ[ZZ];
            "string" === typeof fZ && (sZ[ZZ] = df(fZ, QZ))
          }
        return sZ
      }
      return fZ
    }

    function tf(ZZ, fZ) {
      const QZ = (ZZ, aZ) => {
        if (null === ZZ || "object" !== typeof ZZ) return;
        const sZ = ZZ;
        if (fZ(sZ, aZ), Array.isArray(sZ.childNodes))
          for (const fZ of sZ.childNodes) QZ(fZ, sZ.id)
      };
      for (const aZ of ZZ) {
        const ZZ = aZ.data;
        if (aZ.type === tZ.b.FullSnapshot) QZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.node, null);
        else if (aZ.type === tZ.b.IncrementalSnapshot && Array.isArray(null === ZZ || void 0 === ZZ ? void 0 : ZZ.adds))
          for (const fZ of ZZ.adds) QZ(null === fZ || void 0 === fZ ? void 0 : fZ.node, null === fZ || void 0 === fZ ? void 0 : fZ.parentId)
      }
    }

    function Hf(ZZ) {
      const fZ = new Set,
        QZ = [];
      tf(ZZ, ((ZZ, aZ) => {
        let {
          id: sZ,
          tagName: GZ
        } = ZZ;
        "number" === typeof sZ && ("string" === typeof GZ && "style" === GZ.toLowerCase() && fZ.add(sZ), QZ.push({
          id: sZ,
          parentId: aZ
        }))
      }));
      const aZ = new Set;
      for (const {
          id: sZ,
          parentId: GZ
        }
        of QZ) "number" === typeof GZ && fZ.has(GZ) && aZ.add(sZ);
      return aZ
    }
    const Pf = {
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
      Uf = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      kf = "(min-width: 0px)",
      Vf = "(not (min-width: 0px))",
      Df = /@media\b[^{;]*/gi,
      Yf = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Of = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Ff = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Tf(ZZ) {
      const fZ = ZZ.attributes,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.rel,
        aZ = null === fZ || void 0 === fZ ? void 0 : fZ.href;
      return "link" === ZZ.tagName && "string" === typeof QZ && QZ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof aZ ? aZ : null
    }

    function Rf(ZZ) {
      const fZ = new Map;
      tf(ZZ, (ZZ => {
        const QZ = Tf(ZZ);
        null !== QZ && fZ.set(ZZ.id, QZ)
      }));
      const QZ = new Map;
      for (const sZ of ZZ) {
        const ZZ = sZ.data;
        if (sZ.type === tZ.b.IncrementalSnapshot && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.source) === tZ.e.Mutation)
          for (const sZ of null !== (aZ = ZZ.attributes) && void 0 !== aZ ? aZ : []) {
            var aZ;
            const ZZ = sZ.attributes._cssText,
              GZ = fZ.get(sZ.id);
            "string" !== typeof ZZ || void 0 === GZ || QZ.has(GZ) || QZ.set(GZ, ZZ)
          }
      }
      return QZ
    }

    function mf(ZZ, fZ, QZ) {
      var aZ;
      if ("string" === typeof ZZ) {
        if (!fZ) return ZZ;
        const aZ = function(ZZ) {
          return ZZ.replace(Of, "$1-webkit-mask-clip: $3; $2")
        }(ZZ);
        return null === QZ.pointer ? aZ : function(ZZ, fZ) {
          return ZZ.replace(Df, (ZZ => ZZ.replace(Yf, ((ZZ, QZ, aZ) => {
            const sZ = QZ.toLowerCase(),
              GZ = Pf[fZ][sZ];
            if (void 0 === aZ) return "none" === GZ ? Vf : kf;
            const pZ = aZ.toLowerCase();
            return Uf[sZ].includes(pZ) ? pZ === GZ ? kf : Vf : ZZ
          }))))
        }(aZ, QZ.pointer)
      }
      if (Array.isArray(ZZ)) {
        let fZ = !1;
        const aZ = ZZ.map((ZZ => {
          const aZ = mf(ZZ, !1, QZ);
          return fZ ||= aZ !== ZZ, aZ
        }));
        return fZ ? aZ : ZZ
      }
      if (null === ZZ || "object" !== typeof ZZ) return ZZ;
      const sZ = function(ZZ, fZ) {
          const QZ = ZZ.attributes,
            aZ = Tf(ZZ),
            sZ = null !== aZ && void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ._cssText) ? fZ.sheets.get(aZ) : void 0;
          return void 0 === sZ ? ZZ : {
            ...ZZ,
            attributes: {
              ...QZ,
              _cssText: sZ
            }
          }
        }(ZZ, QZ),
        {
          id: GZ
        } = sZ,
        pZ = "number" === typeof GZ && QZ.styleTextIds.has(GZ);
      let yZ = null;
      for (const [rZ, NZ] of Object.entries(sZ)) {
        const ZZ = mf(NZ, Ff.has(rZ) || pZ && ("textContent" === rZ || "value" === rZ), QZ);
        ZZ !== NZ && (yZ ??= {
          ...sZ
        }, yZ[rZ] = ZZ)
      }
      return null !== (aZ = yZ) && void 0 !== aZ ? aZ : sZ
    }
    const lf = "brv-styles",
      xf = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      wf = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${xf.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class jf {
      static create(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
        if (!fZ.some((ZZ => ZZ.type === tZ.b.FullSnapshot))) return null;
        const rZ = function(ZZ, fZ) {
          const QZ = {
            sheets: Rf(ZZ),
            styleTextIds: Hf(ZZ),
            pointer: fZ
          };
          return ZZ.map((ZZ => {
            if (ZZ.type !== tZ.b.FullSnapshot && ZZ.type !== tZ.b.IncrementalSnapshot) return ZZ;
            const fZ = mf(ZZ.data, !1, QZ);
            return fZ === ZZ.data ? ZZ : {
              ...ZZ,
              data: fZ
            }
          }))
        }(function(ZZ, fZ) {
          const QZ = {
            hosts: fZ,
            styleTextIds: Hf(ZZ)
          };
          return ZZ.map((ZZ => ZZ.type === tZ.b.Meta ? ZZ : {
            ...ZZ,
            data: Ef("data", ZZ.data, QZ)
          }))
        }(fZ, GZ), QZ);
        return new jf(ZZ, rZ, aZ, sZ, pZ, yZ)
      }
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        var pZ, yZ, rZ, NZ;
        this.domClock = QZ, this.canvasSelectors = aZ, this.videoLayer = sZ, this.replayer = void 0, this.pausedAnimations = new Kf, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pZ = null === (yZ = fZ[0]) || void 0 === yZ ? void 0 : yZ.timestamp) && void 0 !== pZ ? pZ : 0, this.lastDomMs = null !== (rZ = null === (NZ = fZ.at(-1)) || void 0 === NZ ? void 0 : NZ.timestamp) && void 0 !== rZ ? rZ : 0, this.replayer = new tZ.k(fZ, {
          root: ZZ,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: xf
        }), this.replayer.on("resize", (ZZ => {
          const {
            width: fZ,
            height: QZ
          } = ZZ;
          GZ({
            width: fZ,
            height: QZ
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ZZ, fZ) {
        const QZ = this.domOffsetAt(ZZ);
        fZ ? this.replayer.play(QZ) : this.replayer.pause(QZ), this.lastDomCheckMs = performance.now()
      }
      update(ZZ, fZ, QZ) {
        QZ - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = QZ, this.placeVideoOverCanvas()), fZ && QZ - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = QZ, this.checkDrift(ZZ))
      }
      setSpeed(ZZ) {
        this.replayer.setConfig({
          speed: ZZ
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ZZ) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ZZ)) - this.firstDomMs)
      }
      checkDrift(ZZ) {
        const fZ = this.domOffsetAt(ZZ);
        fZ >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - fZ) > 400 && this.replayer.play(fZ)
      }
      placeVideoOverCanvas() {
        const ZZ = this.replayer.iframe.contentDocument,
          fZ = null === ZZ ? null : function(ZZ, fZ) {
            for (const QZ of fZ) {
              const fZ = ZZ.querySelector(QZ);
              if (null !== fZ) return fZ
            }
            return null
          }(ZZ, this.canvasSelectors),
          QZ = this.videoLayer.element;
        null !== fZ ? (QZ.previousSibling !== fZ && fZ.after(QZ), QZ.style.display = "", QZ.style.left = `${fZ.offsetLeft}px`, QZ.style.top = `${fZ.offsetTop}px`, QZ.style.width = `${fZ.offsetWidth}px`, QZ.style.height = `${fZ.offsetHeight}px`) : QZ.style.display = "none"
      }
    }
    const Bf = {
      width: 1280,
      height: 720
    };
    class ZQ {
      constructor(ZZ, fZ) {
        this.root = ZZ, this.onViewportChanged = fZ, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ZZ.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ZZ)
      }
      setViewport(ZZ) {
        var fZ;
        null === ZZ || ZZ.width <= 0 || ZZ.height <= 0 || ZZ.width === (null === (fZ = this.viewport) || void 0 === fZ ? void 0 : fZ.width) && ZZ.height === this.viewport.height || (this.viewport = ZZ, this.element.style.width = `${ZZ.width}px`, this.element.style.height = `${ZZ.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ZZ;
        const fZ = null !== (ZZ = this.viewport) && void 0 !== ZZ ? ZZ : Bf,
          QZ = this.root.getBoundingClientRect(),
          aZ = Math.min(QZ.width / fZ.width, QZ.height / fZ.height),
          sZ = (QZ.width - fZ.width * aZ) / 2,
          GZ = (QZ.height - fZ.height * aZ) / 2;
        this.element.style.transform = `translate(${sZ}px, ${GZ}px) scale(${aZ})`
      }
    }
    class fQ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qf;
        this.urls = void 0, this.urls = new sf(ZZ, "video URLs", fZ, QZ)
      }
      reset(ZZ) {
        this.urls.reset(ZZ.flatMap((ZZ => {
          var fZ;
          return null !== (fZ = function(ZZ) {
            return "url" in ZZ ? null === ZZ.url ? null : {
              sequence: ZZ.sequence,
              url: ZZ.url
            } : void 0 === ZZ.partUrls ? null : {
              sequence: ZZ.sequence,
              partUrls: ZZ.partUrls
            }
          }(ZZ)) && void 0 !== fZ ? fZ : []
        })))
      }
      get(ZZ) {
        return this.urls.get(ZZ)
      }
      update(ZZ, fZ, QZ) {
        this.urls.request(function(ZZ, fZ, QZ, aZ) {
          return ZZ.filter((ZZ => ZZ.endMs > fZ && ZZ.startMs < fZ + QZ && aZ(ZZ.sequence))).map((ZZ => ZZ.sequence))
        }(ZZ, fZ, 12e4 * Math.max(1, QZ), (ZZ => this.urls.needs(ZZ))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function QQ(ZZ, fZ, QZ) {
      const aZ = [];
      let sZ = ZZ.length,
        GZ = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ZZ.length)
      }, (() => (async () => {
        for (; GZ < sZ;) {
          const yZ = GZ++;
          try {
            aZ[yZ] = await fZ(ZZ[yZ], QZ)
          } catch (pZ) {
            if (QZ.aborted) throw pZ;
            console.warn(`Replay video part ${yZ} failed to load; playing the parts before it.`, pZ), sZ = Math.min(sZ, yZ)
          }
        }
      })()))), aZ.slice(0, sZ)
    }

    function aQ(ZZ) {
      const fZ = [];
      let QZ = 0;
      for (const gZ of ZZ) fZ.push(QZ), QZ += gZ.byteLength;
      let aZ = 0;
      const sZ = QZ => {
          for (; fZ[aZ] > QZ;) aZ--;
          for (; aZ + 1 < fZ.length && fZ[aZ + 1] <= QZ;) aZ++;
          return ZZ[aZ][QZ - fZ[aZ]]
        },
        GZ = ZZ => sZ(ZZ) * 2 ** 24 + 65536 * sZ(ZZ + 1) + 256 * sZ(ZZ + 2) + sZ(ZZ + 3);
      let pZ = 0,
        yZ = !1,
        rZ = !1,
        NZ = 0;
      for (; pZ + 8 <= QZ;) {
        const ZZ = String.fromCharCode(sZ(pZ + 4), sZ(pZ + 5), sZ(pZ + 6), sZ(pZ + 7));
        let fZ = GZ(pZ);
        if (1 === fZ) {
          if (pZ + 16 > QZ) break;
          fZ = GZ(pZ + 8) * 2 ** 32 + GZ(pZ + 12)
        } else 0 === fZ && (fZ = QZ - pZ);
        if (fZ < 8 || pZ + fZ > QZ) break;
        pZ += fZ, "moov" === ZZ ? yZ = !0 : "moof" === ZZ ? rZ = !0 : "mdat" === ZZ && rZ ? (rZ = !1, NZ = pZ) : !rZ && NZ > 0 && (NZ = pZ)
      }
      return yZ && NZ > 0 ? NZ : null
    }
    async function sQ(ZZ, fZ) {
      const QZ = await fetch(ZZ, {
        signal: fZ
      });
      if (!QZ.ok) throw new Error(`HTTP ${QZ.status}`);
      return QZ.arrayBuffer()
    }
    class GQ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sQ,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ZZ, this.capacity = fZ, this.blobs = new Map
      }
      get(ZZ, fZ) {
        const QZ = pQ(ZZ, fZ),
          aZ = this.blobs.get(QZ);
        return void 0 === aZ ? null : (this.remember(QZ, aZ), aZ)
      }
      async load(ZZ, fZ, QZ) {
        const aZ = await QQ(fZ, this.fetchPart, QZ),
          sZ = function(ZZ) {
            const fZ = ZZ.map((ZZ => new Uint8Array(ZZ))),
              QZ = aQ(fZ);
            return null === QZ ? null : new Blob(function(ZZ, fZ) {
              const QZ = [];
              let aZ = fZ;
              for (const sZ of ZZ) {
                if (aZ <= 0) break;
                QZ.push(sZ.byteLength <= aZ ? sZ : sZ.subarray(0, aZ)), aZ -= sZ.byteLength
              }
              return QZ
            }(fZ, QZ), {
              type: "video/mp4"
            })
          }(aZ);
        return null !== sZ && aZ.length === fZ.length && this.remember(pQ(ZZ, fZ.length), sZ), sZ
      }
      remember(ZZ, fZ) {
        this.blobs.delete(ZZ), this.blobs.set(ZZ, fZ), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function pQ(ZZ, fZ) {
      return `${ZZ}/${fZ}`
    }

    function yQ(ZZ) {
      const fZ = function(ZZ) {
        return ZZ.map(((fZ, QZ) => {
          const aZ = ZZ[QZ + 1];
          return void 0 === aZ ? fZ.endMs : Math.min(fZ.endMs, aZ.startMs)
        }))
      }(ZZ);
      return ZZ.map(((ZZ, QZ) => ({
        ...ZZ,
        endMs: fZ[QZ]
      }))).filter((ZZ => ZZ.endMs > ZZ.startMs))
    }

    function rQ(ZZ, fZ) {
      let QZ = 0,
        aZ = ZZ.length - 1;
      for (; QZ <= aZ;) {
        const sZ = QZ + aZ >> 1,
          GZ = ZZ[sZ];
        if (fZ < GZ.startMs) aZ = sZ - 1;
        else {
          if (!(fZ >= GZ.endMs)) return GZ;
          QZ = sZ + 1
        }
      }
      return null
    }

    function NQ(ZZ, fZ) {
      return (fZ - ZZ.startMs) / 1e3
    }

    function gQ(ZZ) {
      return Math.max(.4, .1 * ZZ)
    }

    function IQ(ZZ) {
      return Math.max(.0625, Math.min(16, ZZ))
    }
    class CQ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        this.still = fZ, this.clock = QZ, this.frameDurationS = aZ, this.wallNowMs = sZ, this.onLoadFailed = pZ, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new GQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = yQ(ZZ), this.segmentUrls = new fQ(GZ), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ZZ) {
        var fZ, QZ;
        const aZ = null !== (fZ = null !== (QZ = rQ(this.segments, ZZ)) && void 0 !== QZ ? QZ : this.segments.find((fZ => fZ.startMs > ZZ))) && void 0 !== fZ ? fZ : this.segments.at(-1);
        return void 0 === aZ ? null : {
          width: aZ.width,
          height: aZ.height
        }
      }
      failedAt(ZZ) {
        const fZ = rQ(this.segments, ZZ);
        return null !== fZ && this.failed.has(fZ.sequence)
      }
      replaceSegments(ZZ, fZ) {
        for (const QZ of this.slots.values()) this.release(QZ);
        this.slots.clear(), this.failed.clear(), this.segments = yQ(ZZ), this.segmentUrls.reset(this.segments), this.still = fZ
      }
      update(ZZ) {
        var fZ, QZ;
        this.segmentUrls.update(this.segments, ZZ, this.clock.speed);
        const aZ = rQ(this.segments, ZZ),
          sZ = function(ZZ, fZ) {
            const QZ = ZZ.find((ZZ => ZZ.startMs > fZ));
            return void 0 === QZ ? null : QZ.startMs - fZ <= ("parts" in QZ ? 15e3 : 8e3) ? QZ : null
          }(this.segments, ZZ);
        this.evictExcept([aZ, sZ, null !== (fZ = null === (QZ = this.shown) || void 0 === QZ ? void 0 : QZ.segment) && void 0 !== fZ ? fZ : null]), null !== sZ && this.getSlot(sZ), this.showStill(null === aZ ? function(ZZ, fZ, QZ) {
          if (null === fZ) return null;
          const aZ = ZZ.at(-1);
          return void 0 === aZ ? QZ >= fZ.atMs - 1e4 ? fZ : null : QZ >= aZ.endMs && Math.abs(fZ.atMs - aZ.endMs) <= 1e4 ? fZ : null
        }(this.segments, this.still, ZZ) : null);
        const GZ = null === aZ ? null : this.getSlot(aZ);
        if (null !== GZ) {
          this.sync(GZ, NQ(GZ.segment, ZZ)), GZ.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !GZ.video.seeking && this.show(GZ);
          for (const ZZ of this.slots.values()) ZZ === GZ || ZZ.video.paused || ZZ.video.pause()
        } else {
          null === aZ && this.show(null);
          for (const ZZ of this.slots.values()) ZZ.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ZZ,
          sumAbsDriftMs: fZ,
          maxAbsDriftMs: QZ,
          withinOneFrame: aZ,
          seeks: sZ
        } = this.stats;
        return {
          frames: ZZ,
          meanAbsDriftMs: 0 === ZZ ? 0 : fZ / ZZ,
          maxAbsDriftMs: QZ,
          withinOneFrame: 0 === ZZ ? 1 : aZ / ZZ,
          seeks: sZ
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
        for (const ZZ of this.slots.values()) this.release(ZZ);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ZZ, fZ) {
        const {
          video: QZ
        } = ZZ;
        if (QZ.seeking) return;
        const {
          playing: aZ,
          speed: sZ
        } = this.clock, GZ = aZ && sZ < 16, pZ = function(ZZ) {
          let {
            targetS: fZ,
            currentS: QZ,
            playing: aZ,
            speed: sZ,
            frameDurationS: GZ
          } = ZZ;
          const pZ = QZ - fZ;
          if (!aZ) return Math.abs(pZ) > GZ / 2 ? {
            kind: "seek",
            mediaTimeS: fZ
          } : {
            kind: "none"
          };
          if (Math.abs(pZ) > gQ(sZ)) return {
            kind: "seek",
            mediaTimeS: fZ
          };
          if (Math.abs(pZ) < GZ / 4) return {
            kind: "rate",
            playbackRate: IQ(sZ)
          };
          const yZ = sZ - pZ / .5;
          return {
            kind: "rate",
            playbackRate: IQ(Math.max(.5 * sZ, Math.min(1.5 * sZ, yZ)))
          }
        }({
          targetS: fZ,
          currentS: QZ.currentTime,
          playing: GZ,
          speed: sZ,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === pZ.kind) {
          const fZ = this.seekLatencyS * sZ,
            yZ = aZ ? GZ ? Math.min(fZ, gQ(sZ) / 2) : fZ : 0;
          ZZ.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, GZ && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), QZ.currentTime = Math.max(0, pZ.mediaTimeS + yZ)
        } else "rate" === pZ.kind && Math.abs(QZ.playbackRate - pZ.playbackRate) > .001 && (QZ.playbackRate = pZ.playbackRate);
        GZ && QZ.paused && QZ.currentTime < QZ.duration ? (QZ.playbackRate = IQ(sZ), QZ.play().catch((ZZ => {
          console.warn("Replay video refused to play.", ZZ)
        }))) : GZ || QZ.paused || QZ.pause()
      }
      getSlot(ZZ) {
        const fZ = this.slots.get(ZZ.sequence);
        if (void 0 !== fZ) return fZ;
        const QZ = "parts" in ZZ ? this.blobs.get(ZZ.sequence, ZZ.parts) : null,
          aZ = null === QZ ? this.segmentUrls.get(ZZ.sequence) : null;
        if ("pending" === aZ) return null;
        if ("failed" === aZ) return this.failed.has(ZZ.sequence) || (console.error(`Replay video segment ${ZZ.sequence} has no URLs to load.`), this.markFailed(ZZ)), null;
        const sZ = document.createElement("video");
        sZ.className = "brv-video", sZ.muted = !0, sZ.playsInline = !0, sZ.preload = "auto", sZ.disablePictureInPicture = !0;
        const GZ = {
          segment: ZZ,
          video: sZ,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== QZ ? this.playBlob(GZ, QZ) : null !== aZ && ("url" in aZ ? sZ.src = aZ.url : this.loadParts(GZ, aZ.partUrls)), sZ.addEventListener("seeked", (() => {
          if (null !== GZ.seekStartedWallMs) {
            const ZZ = (this.wallNowMs() - GZ.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ZZ), GZ.seekStartedWallMs = null
          }
        })), sZ.addEventListener("loadeddata", (() => {
          this.slots.get(ZZ.sequence) === GZ && this.failed.delete(ZZ.sequence)
        })), sZ.addEventListener("error", (() => {
          this.slots.get(ZZ.sequence) === GZ && (console.error(`Replay video segment ${ZZ.sequence} failed to load.`, sZ.error), this.markFailed(ZZ))
        })), this.watchFrames(GZ), this.element.appendChild(sZ), this.slots.set(ZZ.sequence, GZ), GZ
      }
      loadParts(ZZ, fZ) {
        this.blobs.load(ZZ.segment.sequence, fZ, ZZ.abort.signal).then((fZ => {
          if (this.slots.get(ZZ.segment.sequence) === ZZ) return null === fZ ? (console.error(`Replay video segment ${ZZ.segment.sequence} has no playable parts.`), void this.markFailed(ZZ.segment)) : void this.playBlob(ZZ, fZ)
        }), (fZ => {
          this.slots.get(ZZ.segment.sequence) === ZZ && (console.error(`Replay video segment ${ZZ.segment.sequence} failed to load.`, fZ), this.markFailed(ZZ.segment))
        }))
      }
      playBlob(ZZ, fZ) {
        ZZ.objectUrl = URL.createObjectURL(fZ), ZZ.video.src = ZZ.objectUrl
      }
      markFailed(ZZ) {
        this.failed.add(ZZ.sequence), this.onLoadFailed()
      }
      showStill(ZZ) {
        const fZ = null !== ZZ && ZZ.url !== this.failedStillUrl ? ZZ : null;
        null !== fZ && this.stillImage.getAttribute("src") !== fZ.url && (this.stillImage.src = fZ.url);
        const QZ = null !== fZ && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        QZ !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", QZ), this.stillShown = QZ)
      }
      show(ZZ) {
        var fZ;
        this.shown !== ZZ && (null === (fZ = this.shown) || void 0 === fZ || fZ.video.classList.remove("brv-video-shown"), null === ZZ || void 0 === ZZ || ZZ.video.classList.add("brv-video-shown"), this.shown = ZZ)
      }
      evictExcept(ZZ) {
        for (const [fZ, QZ] of this.slots) ZZ.includes(QZ.segment) || (this.release(QZ), this.slots.delete(fZ))
      }
      release(ZZ) {
        this.shown === ZZ && (this.shown = null), ZZ.abort.abort(), ZZ.video.pause(), ZZ.video.removeAttribute("src"), ZZ.video.load(), ZZ.video.remove(), null !== ZZ.objectUrl && URL.revokeObjectURL(ZZ.objectUrl)
      }
      watchFrames(ZZ) {
        const {
          video: fZ
        } = ZZ;
        if ("function" !== typeof fZ.requestVideoFrameCallback) return;
        const QZ = (aZ, sZ) => {
          if (!this.slots.has(ZZ.segment.sequence)) return;
          const GZ = fZ.ownerDocument.defaultView,
            pZ = null === GZ ? 0 : GZ.performance.timeOrigin - performance.timeOrigin,
            yZ = NQ(ZZ.segment, this.clock.timeAtWall(sZ.expectedDisplayTime + pZ)),
            rZ = this.lastPresented,
            NZ = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== rZ && rZ.slot === ZZ && NZ && this.clock.playing && sZ.mediaTime > rZ.mediaTimeS) {
            const ZZ = Math.abs(function(ZZ, fZ, QZ) {
              return QZ < ZZ ? 1e3 * (QZ - ZZ) : 1e3 * Math.max(0, QZ - fZ)
            }(rZ.mediaTimeS, sZ.mediaTime, rZ.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ZZ, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ZZ), ZZ <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ZZ,
            mediaTimeS: sZ.mediaTime,
            clockMediaTimeS: yZ
          }, fZ.requestVideoFrameCallback(QZ)
        };
        fZ.requestVideoFrameCallback(QZ)
      }
    }
    const KQ = 1 / 30,
      vQ = ["#noa-canvas", "#noa-container"];
    class uQ {
      constructor(ZZ, fZ) {
        var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
        let gZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.oC = () => {
          this.frame = requestAnimationFrame(this.oC);
          const ZZ = performance.now();
          this.applySkips();
          const fZ = this.clock.timeMs();
          this.annotations.update(fZ, this.clock.speed), this.videoLayer.update(fZ), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(fZ)) : this.domLayer.update(fZ, this.clock.playing, ZZ);
          const QZ = this.getState();
          (null === this.lastState || function(ZZ, fZ) {
            return Object.keys(ZZ).some((QZ => "positionMs" === QZ ? Math.floor(ZZ.positionMs / 1e3) !== Math.floor(fZ.positionMs / 1e3) : ZZ[QZ] !== fZ[QZ]))
          }(QZ, this.lastState)) && this.emitState(QZ)
        };
        const IZ = () => performance.now();
        this.lowFps = null !== (QZ = gZ.lowFps) && void 0 !== QZ ? QZ : 25;
        const CZ = new DZ(fZ.domEvents);
        this.timeline = new HZ(fZ.windows.length > 0 ? fZ.windows : [UZ(fZ, CZ)]), this.chapters = [...fZ.chapters].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)), this.annotations = new If(fZ, CZ, this.timeline, {
          inactivityThresholdMs: null !== (aZ = gZ.inactivityThresholdMs) && void 0 !== aZ ? aZ : 1e4,
          loadTelemetryChunk: null !== (sZ = gZ.loadTelemetryChunk) && void 0 !== sZ ? sZ : null,
          telemetryUrls: null !== (GZ = gZ.telemetryUrls) && void 0 !== GZ ? GZ : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new af(null !== (pZ = gZ.refreshUrls) && void 0 !== pZ ? pZ : null, (ZZ => {
          this.videoLayer.replaceSegments(PZ(ZZ.videoSegments), ZZ.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ZZ.telemetryChunks)
        })), this.clock = new kZ(this.timeline.startMs, IZ), this.stage = new ZQ(ZZ, (() => {
          var ZZ;
          null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.invalidateCanvasRect()
        })), this.videoLayer = new CQ(PZ(fZ.videoSegments), fZ.still, this.clock, KQ, IZ, null !== (yZ = gZ.segmentUrls) && void 0 !== yZ ? yZ : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = jf.create(this.stage.element, fZ.domEvents, fZ.recordedPointer, CZ, null !== (rZ = gZ.canvasSelectors) && void 0 !== rZ ? rZ : vQ, null !== (NZ = gZ.resourceHosts) && void 0 !== NZ ? NZ : [], this.videoLayer, (ZZ => {
          this.stage.setViewport(ZZ)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.oC()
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
      subscribe(ZZ) {
        return this.listeners.add(ZZ), ZZ(this.getState()), () => {
          this.listeners.delete(ZZ)
        }
      }
      getState() {
        const ZZ = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ZZ),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ZZ),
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
      seekToPosition(ZZ) {
        this.seekToTime(this.timeline.toTime(ZZ))
      }
      seekBy(ZZ) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ZZ)
      }
      stepFrame(ZZ) {
        this.clock.pause(), this.seekBy(ZZ * KQ * 1e3)
      }
      setSpeed(ZZ) {
        var fZ;
        this.clock.setSpeed(ZZ), null === (fZ = this.domLayer) || void 0 === fZ || fZ.setSpeed(ZZ), this.emit()
      }
      setSkipInactive(ZZ) {
        this.skipInactive = ZZ, this.emit()
      }
      goToChapter(ZZ) {
        const fZ = this.clock.timeMs(),
          QZ = 1 === ZZ ? this.chapters.find((ZZ => ZZ.startMs > fZ + 500)) : this.chapters.findLast((ZZ => ZZ.startMs < fZ - 2e3));
        void 0 !== QZ && this.seekToTime(QZ.startMs)
      }
      destroy() {
        var ZZ;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ZZ) {
        return this.annotations.isHiddenAt(ZZ) ? "tabHidden" : this.videoLayer.failedAt(ZZ) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ZZ) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ZZ;
        if (!this.clock.playing) return;
        const fZ = this.clock.timeMs(),
          QZ = this.timeline.nextPlayableTime(fZ);
        if (null === QZ) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const aZ = this.skipInactive ? this.annotations.inactiveRanges.find((ZZ => QZ >= ZZ.startMs && QZ < ZZ.endMs - 500)) : void 0,
          sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.endMs) && void 0 !== ZZ ? ZZ : QZ;
        sZ !== fZ && this.seekToTime(sZ)
      }
      seekToTime(ZZ) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ZZ))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ZZ;
        null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ZZ) {
        this.lastState = ZZ;
        for (const fZ of this.listeners) fZ(ZZ)
      }
    }
    const qQ = 2500,
      zQ = 5;

    function hQ(ZZ) {
      let {
        label: fZ,
        held: QZ,
        wide: aZ = !1
      } = ZZ;
      return (0, qZ.jsx)("span", {
        className: `brv-key${QZ?" brv-key-held":""}${aZ?" brv-key-wide":""}`,
        children: fZ
      })
    }
    const oQ = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function nQ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)({
        bits: 0,
        presses: []
      });
      return (0, aZ.useEffect)((() => {
        let fZ = 0,
          aZ = "";
        const sZ = () => {
          fZ = requestAnimationFrame(sZ);
          const GZ = ZZ.timeline.toTime(ZZ.getPositionMs()),
            {
              actions: pZ,
              keys: yZ
            } = ZZ.input,
            CZ = function(ZZ, fZ) {
              const QZ = NZ(ZZ, fZ);
              return QZ < 0 ? 0 : ZZ[QZ].bits
            }(pZ, GZ),
            KZ = function(ZZ, fZ, QZ, aZ) {
              const sZ = Math.floor(fZ / QZ) * QZ,
                GZ = new Map;
              for (let pZ = NZ(ZZ, sZ + QZ); pZ >= 0 && ZZ[pZ].atMs >= sZ; pZ--) {
                const fZ = ZZ[pZ];
                if (!fZ.down || !fZ.inPlay || fZ.atMs === sZ + QZ) continue;
                const aZ = {
                    code: fZ.code,
                    unbound: rZ(fZ)
                  },
                  yZ = gZ(aZ),
                  NZ = GZ.get(yZ);
                void 0 === NZ ? GZ.set(yZ, {
                  key: aZ,
                  presses: 1
                }) : NZ.presses++
              }
              return [...GZ].sort(((ZZ, fZ) => IZ([ZZ[0], ZZ[1].presses], [fZ[0], fZ[1].presses]))).slice(0, aZ).map((ZZ => {
                let [, {
                  key: fZ
                }] = ZZ;
                return fZ
              }))
            }(yZ, GZ, qQ, zQ),
            vZ = `${CZ};${KZ.map((ZZ=>gZ(ZZ))).join(",")}`;
          vZ !== aZ && (aZ = vZ, QZ({
            bits: CZ,
            presses: KZ
          }))
        };
        return sZ(), () => {
          cancelAnimationFrame(fZ)
        }
      }), [ZZ]), fZ
    }

    function JQ(ZZ) {
      let {
        controller: fZ,
        labels: QZ
      } = ZZ;
      const {
        bits: aZ,
        presses: sZ
      } = nQ(fZ), GZ = ZZ => function(ZZ, fZ) {
        return 0 !== (ZZ & 1 << pZ.indexOf(fZ))
      }(aZ, ZZ);
      return (0, qZ.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, qZ.jsx)("div", {
          className: "brv-input-slot",
          children: sZ.map((ZZ => {
            const fZ = KZ(ZZ.code);
            return (0, qZ.jsx)("span", {
              className: ZZ.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ZZ.unbound ? QZ.unboundKey(fZ) : fZ
            }, gZ(ZZ))
          }))
        }), (0, qZ.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, qZ.jsxs)("div", {
            className: "brv-keys",
            children: [(0, qZ.jsx)("div", {
              className: "brv-keys-row",
              children: (0, qZ.jsx)(hQ, {
                label: "W",
                held: GZ("forward")
              })
            }), (0, qZ.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, qZ.jsx)(hQ, {
                label: "A",
                held: GZ("left")
              }), (0, qZ.jsx)(hQ, {
                label: "S",
                held: GZ("backward")
              }), (0, qZ.jsx)(hQ, {
                label: "D",
                held: GZ("right")
              })]
            }), (0, qZ.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, qZ.jsx)(hQ, {
                label: "Shift",
                held: GZ("sprint")
              }), (0, qZ.jsx)(hQ, {
                label: "Ctrl",
                held: GZ("crouch")
              }), (0, qZ.jsx)(hQ, {
                label: "Space",
                held: GZ("jump"),
                wide: !0
              })]
            })]
          }), (0, qZ.jsx)("div", {
            className: "brv-mouse",
            children: oQ.map((ZZ => {
              let {
                action: fZ,
                className: QZ
              } = ZZ;
              return (0, qZ.jsx)("span", {
                className: `${QZ}${GZ(fZ)?" brv-key-held":""}`
              }, fZ)
            }))
          })]
        })]
      })
    }
    const cQ = {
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
      fps: ZZ => `${ZZ} FPS`,
      keys: "Keys",
      unboundKey: ZZ => `${ZZ} does nothing here`,
      unboundKeys: ZZ => `${ZZ} did nothing`
    };

    function bQ(ZZ) {
      let {
        path: fZ
      } = ZZ;
      return (0, qZ.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, qZ.jsx)("path", {
          d: fZ
        })
      })
    }
    const AQ = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function WQ(ZZ) {
      let {
        label: fZ,
        onClick: QZ,
        children: aZ
      } = ZZ;
      return (0, qZ.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: fZ,
        "aria-label": fZ,
        onClick: QZ,
        children: aZ
      })
    }

    function SQ(ZZ) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ZZ ? document.exitFullscreen() : ZZ.requestFullscreen()).catch((ZZ => {
        console.warn("Couldn't toggle fullscreen.", ZZ)
      }))
    }

    function LQ(ZZ) {
      let {
        data: fZ,
        className: QZ,
        autoPlay: sZ = !1,
        options: GZ,
        labels: pZ = cQ,
        onController: yZ
      } = ZZ;
      const rZ = (0, aZ.useRef)(null),
        NZ = (0, aZ.useRef)(null),
        gZ = (0, aZ.useRef)(GZ);
      gZ.current = GZ;
      const IZ = (0, aZ.useRef)(sZ);
      IZ.current = sZ;
      const CZ = (0, aZ.useRef)(yZ);
      CZ.current = yZ;
      const [KZ, vZ] = (0, aZ.useState)(null), [uZ, zZ] = (0, aZ.useState)(null), [oZ, nZ] = (0, aZ.useState)(!0), JZ = () => {
        nZ((ZZ => !ZZ))
      };
      (0, aZ.useEffect)((() => {
        var ZZ;
        ! function(ZZ) {
          if (null !== ZZ.getElementById(lf)) return;
          const fZ = ZZ.createElement("style");
          fZ.id = lf, fZ.textContent = wf, ZZ.head.appendChild(fZ)
        }(document);
        const QZ = new uQ(rZ.current, fZ, gZ.current),
          aZ = QZ.subscribe(zZ);
        return vZ(QZ), null === (ZZ = CZ.current) || void 0 === ZZ || ZZ.call(CZ, QZ), IZ.current && QZ.play(), NZ.current.focus({
          preventScroll: !0
        }), () => {
          var ZZ;
          aZ(), QZ.destroy(), null === (ZZ = CZ.current) || void 0 === ZZ || ZZ.call(CZ, null)
        }
      }), [fZ]);
      const bZ = null !== KZ && KZ.input.inputRecorded,
        AZ = null === KZ || null === uZ ? void 0 : KZ.chapters.findLast((ZZ => KZ.timeline.toPosition(ZZ.startMs) <= uZ.positionMs));
      return (0, qZ.jsxs)("div", {
        ref: NZ,
        className: void 0 === QZ ? "brv-player" : `brv-player ${QZ}`,
        tabIndex: 0,
        onKeyDown: ZZ => {
          if (ZZ.target instanceof HTMLSelectElement) return;
          if (" " === ZZ.key && ZZ.target !== ZZ.currentTarget && ZZ.target instanceof HTMLButtonElement) return;
          const fZ = function(ZZ) {
            let {
              key: fZ,
              shiftKey: QZ,
              ctrlKey: aZ,
              metaKey: sZ,
              altKey: GZ
            } = ZZ;
            if (aZ || sZ || GZ) return null;
            const pZ = Number(fZ) - 1;
            if (/^[1-9]$/.test(fZ) && pZ < EZ.length) return {
              type: "setSpeed",
              speed: EZ[pZ]
            };
            switch (fZ.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: QZ ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: QZ ? 1e3 : 5e3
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
                  type: "chapter", direction: QZ ? -1 : 1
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
          }(ZZ);
          null !== fZ && null !== KZ && null !== uZ && (ZZ.preventDefault(), function(ZZ, fZ, QZ, aZ) {
            switch (fZ.type) {
              case "togglePlay":
                ZZ.togglePlay();
                break;
              case "seekBy":
                ZZ.seekBy(fZ.deltaMs);
                break;
              case "stepFrame":
                ZZ.stepFrame(fZ.direction);
                break;
              case "setSpeed":
                ZZ.setSpeed(fZ.speed);
                break;
              case "chapter":
                ZZ.goToChapter(fZ.direction);
                break;
              case "toggleSkipInactive":
                ZZ.setSkipInactive(!QZ.skipInactive);
                break;
              case "toggleFullscreen":
                SQ(aZ.root);
                break;
              case "toggleKeys":
                aZ.toggleKeys()
            }
          }(KZ, fZ, uZ, {
            root: ZZ.currentTarget,
            toggleKeys: JZ
          }))
        },
        children: [(0, qZ.jsxs)("div", {
          ref: rZ,
          className: "brv-viewport",
          onClick: () => {
            null === KZ || void 0 === KZ || KZ.togglePlay()
          },
          children: [null !== uZ && null !== uZ.notice && (0, qZ.jsx)("div", {
            className: "brv-overlay",
            children: pZ[uZ.notice]
          }), null !== KZ && oZ && bZ && (0, qZ.jsx)(JQ, {
            controller: KZ,
            labels: pZ
          })]
        }), null !== KZ && null !== uZ && (0, qZ.jsxs)(qZ.Fragment, {
          children: [(0, qZ.jsx)(cZ, {
            controller: KZ,
            frames: KZ.frames,
            input: KZ.input,
            markers: KZ.markers,
            inactiveRanges: KZ.inactiveRanges,
            videoGaps: KZ.videoGaps,
            labels: pZ
          }), KZ.chapters.length > 1 && (0, qZ.jsx)("div", {
            className: "brv-chapters",
            children: KZ.chapters.map((ZZ => (0, qZ.jsxs)("button", {
              type: "button",
              className: ZZ === AZ ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                KZ.seekToPosition(KZ.timeline.toPosition(ZZ.startMs))
              },
              children: [ZZ.label, " \xb7 ", hZ(ZZ.endMs - ZZ.startMs)]
            }, ZZ.startMs)))
          }), (0, qZ.jsxs)("div", {
            className: "brv-controls",
            children: [(0, qZ.jsx)(WQ, {
              label: uZ.playing ? pZ.pause : pZ.play,
              onClick: () => {
                KZ.togglePlay()
              },
              children: (0, qZ.jsx)(bQ, {
                path: uZ.playing ? AQ.pause : AQ.play
              })
            }), (0, qZ.jsxs)("span", {
              className: "brv-time",
              children: [hZ(uZ.positionMs), " / ", hZ(uZ.durationMs)]
            }), (0, qZ.jsx)("select", {
              className: "brv-speed",
              value: uZ.speed,
              title: `${pZ.speed} (1-${EZ.length})`,
              "aria-label": pZ.speed,
              onChange: ZZ => {
                KZ.setSpeed(Number(ZZ.target.value))
              },
              children: EZ.map((ZZ => (0, qZ.jsxs)("option", {
                value: ZZ,
                children: [ZZ, "x"]
              }, ZZ)))
            }), (0, qZ.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": uZ.skipInactive,
              title: `${pZ.skipInactive} (S)`,
              onClick: () => {
                KZ.setSkipInactive(!uZ.skipInactive)
              },
              children: [(0, qZ.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pZ.skipInactive]
            }), bZ && (0, qZ.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": oZ,
              title: `${pZ.keys} (I)`,
              onClick: JZ,
              children: [(0, qZ.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), pZ.keys]
            }), document.fullscreenEnabled && (0, qZ.jsx)(WQ, {
              label: pZ.fullscreen,
              onClick: () => {
                SQ(NZ.current)
              },
              children: (0, qZ.jsx)(bQ, {
                path: AQ.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var eQ = QZ(8640);
    const MQ = ["bloxd.io", window.location.hostname];

    function XQ(ZZ) {
      let {
        gameAnalyticsId: fZ,
        recordingId: QZ,
        userContext: sZ,
        autoPlay: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)({
        status: "loading"
      }), [NZ, gZ] = (0, aZ.useState)(0), IZ = (0, aZ.useMemo)((() => function(ZZ) {
        return {
          play: ZZ("studio:replayPlay"),
          pause: ZZ("studio:replayPause"),
          speed: ZZ("studio:replaySpeed"),
          skipInactive: ZZ("studio:replaySkipIdle"),
          fullscreen: ZZ("studio:replayFullscreen"),
          tabHidden: ZZ("studio:replayTabHidden"),
          videoFailed: ZZ("studio:replayVideoFailed"),
          nothingToShow: ZZ("studio:replayNothingToShow"),
          videoGap: ZZ("studio:replayVideoGap"),
          error: ZZ("general:error"),
          graphicsCrash: ZZ("studio:replayMarkerGraphicsCrash"),
          death: ZZ("studio:replayMarkerDeath"),
          fps: fZ => ZZ("studio:replayFps", {
            fps: fZ
          }),
          keys: ZZ("studio:replayKeys"),
          unboundKey: fZ => ZZ("studio:replayUnboundKey", {
            key: fZ
          }),
          unboundKeys: fZ => ZZ("studio:replayUnboundKeys", {
            keys: fZ
          })
        }
      }(pZ)), [pZ]), CZ = (0, aZ.useMemo)((() => ({
        resourceHosts: MQ,
        loadTelemetryChunk: MZ.x,
        refreshUrls: async () => (0, MZ.q)(await eQ.d.getReplay(sZ, fZ, QZ)),
        segmentUrls: {
          load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, ZZ, [])).videoSegments,
          maxSequences: dZ.e
        },
        telemetryUrls: {
          load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, [], ZZ)).telemetrySegments,
          maxSequences: dZ.k
        }
      })), [fZ, QZ]);
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return rZ({
          status: "loading"
        }), (0, MZ.y)({
          getReplay: () => eQ.d.getReplay(sZ, fZ, QZ),
          loadDomEvents: MZ.u,
          onPreparing: () => {
            rZ({
              status: "preparing"
            })
          },
          wait: ZZ => new Promise((fZ => {
            setTimeout(fZ, ZZ)
          })),
          isCancelled: () => ZZ
        }).then((fZ => {
          if (!ZZ && null !== fZ) {
            const ZZ = (0, MZ.s)(fZ.replay, fZ.domEvents, (ZZ => pZ("studio:replayVisit", {
              number: ZZ
            })));
            rZ({
              status: "loaded",
              value: ZZ
            })
          }
        })).catch((fZ => {
          console.error("Failed to load studio replay", fZ), ZZ || rZ({
            status: "error",
            message: (0, MZ.m)(fZ, pZ("studio:replayLoadFailed"))
          })
        })), () => {
          ZZ = !0
        }
      }), [fZ, QZ, NZ]), "loading" === yZ.status ? (0, qZ.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, qZ.jsx)(SZ.d, {})
      }) : "preparing" === yZ.status ? (0, qZ.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, qZ.jsx)(SZ.d, {}), pZ("studio:replayPreparing")]
      }) : "error" === yZ.status ? (0, qZ.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [yZ.message, (0, qZ.jsx)(LZ.U, {
          onClick: () => {
            gZ((ZZ => ZZ + 1))
          },
          children: pZ("general:tryAgain")
        })]
      }) : (0, qZ.jsx)(LQ, {
        className: "StudioReplayPlayer",
        data: yZ.value,
        labels: IZ,
        options: CZ,
        autoPlay: GZ || NZ > 0
      })
    }

    function dQ(ZZ) {
      let {
        onPlay: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, AZ.J)();
      return (0, qZ.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": QZ("general:play"),
        onClick: fZ,
        children: (0, qZ.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, qZ.jsx)(eZ.d, {
            name: "play"
          })
        })
      })
    }
    var EQ = QZ(1581);
    const tQ = MZ.L.replay,
      iQ = MZ.L.filters,
      HQ = MZ.L.endedAt,
      PQ = {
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
      UQ = {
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

    function kQ(ZZ) {
      let {
        item: fZ,
        selected: QZ,
        onSelect: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, AZ.J)(), pZ = (0, MZ.o)(fZ);
      return (0, qZ.jsxs)("button", {
        type: "button",
        className: GZ()("StudioReplayListItem", {
          StudioReplayListItemSelected: QZ
        }),
        onClick: aZ,
        children: [(0, qZ.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, qZ.jsx)("span", {
            children: (0, MZ.j)(fZ.startedAtMs)
          }), (0, qZ.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: hZ(fZ.inGameDurationMs)
          })]
        }), pZ.length > 0 && (0, qZ.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: pZ.map((ZZ => (0, qZ.jsx)("span", {
            className: GZ()("StudioReplayTag", `StudioReplayTag-${ZZ}`),
            children: sZ(UQ[ZZ])
          }, ZZ)))
        })]
      })
    }

    function VQ(ZZ) {
      let {
        gameAnalyticsId: fZ,
        userContext: QZ,
        availability: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, AZ.J)();
      return "on" === aZ ? (0, qZ.jsx)(DQ, {
        gameAnalyticsId: fZ,
        userContext: QZ
      }) : "failed" === aZ ? (0, qZ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, qZ.jsx)(eZ.d, {
          name: "face-dizzy"
        }), sZ("studio:replaysStartFailed"), (0, qZ.jsx)(LZ.U, {
          onClick: () => {
            bZ.b.startNow()
          },
          children: sZ("general:tryAgain")
        })]
      }) : (0, qZ.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, qZ.jsx)(SZ.d, {})
      })
    }

    function DQ(ZZ) {
      var fZ, QZ;
      let {
        gameAnalyticsId: sZ,
        userContext: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, AZ.J)(), rZ = function(ZZ, fZ) {
        const {
          t: QZ
        } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)({
          status: "loading"
        });
        return (0, aZ.useEffect)((() => {
          let aZ = !1;
          return GZ({
            status: "loading"
          }), eQ.d.listReplays(fZ, ZZ).then((ZZ => {
            aZ || GZ({
              status: "loaded",
              value: ZZ
            })
          })).catch((ZZ => {
            console.error("Failed to list studio replays", ZZ), aZ || GZ({
              status: "error",
              message: (0, MZ.m)(ZZ, QZ("studio:replaysLoadFailed"))
            })
          })), () => {
            aZ = !0
          }
        }), [ZZ]), sZ
      }(sZ, pZ), [NZ, gZ] = (0, WZ.m)(), IZ = (0, MZ.H)(NZ.get(iQ)), CZ = (0, MZ.F)(NZ.get(HQ)), KZ = NZ.get(tQ), vZ = "loaded" === rZ.status ? (0, MZ.d)(rZ.value.recordings, IZ, CZ) : [], uZ = "loaded" === rZ.status ? (0, MZ.M)(rZ.value.recordings, vZ, KZ) : [], zZ = null !== (fZ = null !== KZ && void 0 !== KZ ? KZ : null === (QZ = uZ[0]) || void 0 === QZ ? void 0 : QZ.recordingId) && void 0 !== fZ ? fZ : null, [hZ, oZ] = (0, aZ.useState)(KZ), [nZ, JZ] = (0, aZ.useState)(!1), cZ = (0, aZ.useRef)(null), bZ = (0, aZ.useRef)(null !== KZ), dZ = (0, aZ.useRef)(null);

      function EZ(ZZ) {
        ZZ === hZ && ZZ === zZ || (dZ.current = null, bZ.current = !0, JZ(!0), oZ(ZZ), gZ((fZ => {
          (0, WZ.i)(fZ, tQ, ZZ)
        }), {
          push: !0
        }))
      }

      function tZ(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        zZ !== hZ && (dZ.current = zZ), gZ((QZ => {
          (0, WZ.i)(QZ, tQ, zZ), (0, WZ.i)(QZ, iQ, (0, MZ.g)(ZZ)), fZ && (0, WZ.i)(QZ, HQ, null)
        }))
      }
      if ((0, aZ.useEffect)((() => {
          null !== KZ && KZ !== dZ.current && oZ(KZ)
        }), [KZ]), (0, aZ.useEffect)((() => {
          bZ.current && null !== cZ.current && (bZ.current = !1, cZ.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [hZ, rZ.status]), "loading" === rZ.status) return (0, qZ.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, qZ.jsx)(SZ.d, {})
      });
      if ("error" === rZ.status) return (0, qZ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, qZ.jsx)(eZ.d, {
          name: "face-dizzy"
        }), rZ.message]
      });
      const {
        recordings: iZ,
        dailyQuota: HZ
      } = rZ.value;
      if (0 === iZ.length) return (0, qZ.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, qZ.jsx)(eZ.d, {
          name: "video"
        }), yZ(0 === HZ ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const PZ = MZ.J.filter((ZZ => iZ.some((fZ => (0, MZ.C)(fZ, ZZ))))),
        UZ = zZ !== hZ;
      return (0, qZ.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, qZ.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== CZ && (0, qZ.jsxs)(LZ.U, {
            active: !0,
            onClick: () => {
              tZ(IZ, !0)
            },
            children: [yZ("studio:replaysFilterEndedAt", {
              minutes: (0, XZ.z)(CZ.minute, CZ.orLonger ? CZ.minute : 1 / 0)
            }), (0, qZ.jsx)(eZ.d, {
              name: "xmark"
            })]
          }), PZ.map((ZZ => (0, qZ.jsx)(LZ.U, {
            active: IZ.includes(ZZ),
            onClick: () => {
              ! function(ZZ) {
                tZ(IZ.includes(ZZ) ? IZ.filter((fZ => fZ !== ZZ)) : [...IZ, ZZ])
              }(ZZ)
            },
            children: yZ(PQ[ZZ])
          }, ZZ))), HZ > 0 && (0, qZ.jsx)("span", {
            className: "StudioReplaysQuota",
            children: yZ("studio:replaysQuota", {
              count: HZ
            })
          })]
        }), (0, qZ.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, qZ.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === vZ.length && (0, qZ.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [yZ("studio:replaysNoMatch"), (0, qZ.jsx)(LZ.U, {
                onClick: () => {
                  tZ([], !0)
                },
                children: yZ("studio:replaysClearFilters")
              })]
            }), uZ.map((ZZ => (0, qZ.jsx)(kQ, {
              item: ZZ,
              selected: ZZ.recordingId === zZ,
              onSelect: () => {
                EZ(ZZ.recordingId)
              }
            }, ZZ.recordingId)))]
          }), null !== zZ && (0, qZ.jsxs)(EQ.d, {
            level: 2,
            surface: "page",
            ref: cZ,
            className: GZ()("StudioReplayViewer", {
              StudioReplayViewerWaiting: UZ
            }),
            children: [!UZ && (0, qZ.jsx)(XQ, {
              gameAnalyticsId: sZ,
              recordingId: zZ,
              userContext: pZ,
              autoPlay: nZ
            }, zZ), UZ && (0, qZ.jsx)(dQ, {
              onPlay: () => {
                EZ(zZ)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);