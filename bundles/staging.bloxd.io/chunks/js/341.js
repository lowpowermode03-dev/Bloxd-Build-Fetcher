export const id = 341;
export const ids = [341];
export const modules = {
  44647: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => oa
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD);
    const TD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      vD = 3e3;

    function nD(DD) {
      return DD.down && DD.inPlay && !DD.bound
    }

    function sD(DD, ED) {
      let aD = 0,
        cD = DD.length;
      for (; aD < cD;) {
        const mD = aD + cD >> 1;
        DD[mD].atMs <= ED ? aD = mD + 1 : cD = mD
      }
      return aD - 1
    }

    function ID(DD) {
      let {
        code: ED,
        unbound: aD
      } = DD;
      return `${ED}:${aD}`
    }

    function uD(DD, ED) {
      return ED[1] - DD[1] || (DD[0] < ED[0] ? -1 : 1)
    }
    const yD = {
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

    function SD(DD) {
      var ED;
      const aD = yD[DD];
      if (void 0 !== aD) return aD;
      const cD = null !== (ED = /^(?:Key|Digit)(.)$/.exec(DD)) && void 0 !== ED ? ED : /^Numpad(.+)$/.exec(DD);
      return null !== cD ? DD.startsWith("Numpad") ? `Num ${cD[1]}` : cD[1] : DD
    }
    const CD = 250,
      FD = 60;
    var jD = aD(1435);
    const VD = 6;

    function eD(DD) {
      const ED = Math.max(0, Math.floor(DD / 1e3)),
        aD = Math.floor(ED / 3600),
        cD = Math.floor(ED % 3600 / 60),
        mD = String(ED % 60).padStart(2, "0");
      return aD > 0 ? `${aD}:${String(cD).padStart(2,"0")}:${mD}` : `${cD}:${mD}`
    }

    function bD(DD, ED) {
      return getComputedStyle(DD).getPropertyValue(ED).trim()
    }

    function WD(DD, ED) {
      switch (DD.kind) {
        case "note":
          return DD.label;
        case "hidden":
          return ED.tabHidden;
        default:
          return ED[DD.kind]
      }
    }

    function wD(DD) {
      let {
        draw: ED,
        className: aD
      } = DD;
      const mD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        const DD = mD.current,
          aD = DD.getContext("2d");
        if (null === ED || null === aD) return;
        const {
          clientWidth: cD,
          clientHeight: kD
        } = DD, TD = window.devicePixelRatio;
        DD.width = Math.round(cD * TD), DD.height = Math.round(kD * TD), aD.setTransform(TD, 0, 0, TD, 0, 0), ED(aD, cD, kD, DD)
      }), [ED]), (0, jD.jsx)("canvas", {
        ref: mD,
        className: aD
      })
    }

    function MD(DD) {
      let {
        controller: ED,
        frames: aD,
        input: mD,
        markers: kD,
        inactiveRanges: TD,
        videoGaps: sD,
        labels: ID
      } = DD;
      const {
        timeline: yD
      } = ED, MD = (0, cD.useRef)(null), [AD, PD] = (0, cD.useState)(0), [ND, GD] = (0, cD.useState)(null), tD = (0, cD.useRef)(null), KD = Math.max(1, yD.durationMs);
      ! function(DD, ED, aD) {
        (0, cD.useEffect)((() => {
          let cD = 0,
            mD = NaN;
          const kD = () => {
            var TD;
            cD = requestAnimationFrame(kD);
            const vD = (null !== (TD = ED.current) && void 0 !== TD ? TD : DD.getPositionMs()) / Math.max(1, DD.timeline.durationMs) * 100;
            vD !== mD && (mD = vD, aD.current.style.setProperty("--brv-position", `${vD}%`))
          };
          return kD(), () => {
            cancelAnimationFrame(cD)
          }
        }), [DD])
      }(ED, tD, MD), (0, cD.useEffect)((() => {
        const DD = MD.current,
          ED = new ResizeObserver((() => {
            PD(DD.clientWidth)
          }));
        return ED.observe(DD), () => {
          ED.disconnect()
        }
      }), []);
      const HD = (0, cD.useMemo)((() => 0 === AD ? null : function(DD, ED, aD) {
          const cD = Math.max(1, Math.min(aD, Math.floor(ED.durationMs / CD))),
            mD = ED.durationMs / cD,
            kD = new Array(cD).fill(0);
          for (const TD of DD) ED.contains(TD.atMs) && kD[Math.min(cD - 1, Math.floor(ED.toPosition(TD.atMs) / mD))]++;
          return {
            bucketMs: mD,
            fps: kD.map((DD => 0 === DD ? null : 1e3 * DD / mD))
          }
        }(aD, yD, Math.round(AD))), [aD, yD, AD]),
        QD = ED.lowFps,
        rD = (0, cD.useMemo)((() => null === HD ? null : (DD, ED, aD, cD) => {
          ! function(DD, ED, aD, cD, mD, kD) {
            DD.clearRect(0, 0, aD, cD);
            const TD = aD / ED.fps.length;
            ED.fps.forEach(((ED, aD) => {
              if (null === ED) return;
              const vD = Math.max(1, Math.min(ED, FD) / FD * cD);
              DD.fillStyle = ED < mD ? kD.lowFps : kD.fps, DD.fillRect(aD * TD, cD - vD, Math.max(1, TD), vD)
            }))
          }(DD, HD, ED, aD, QD, {
            fps: bD(cD, "--brv-fps"),
            lowFps: bD(cD, "--brv-low-fps")
          })
        }), [HD, QD]),
        qD = (0, cD.useMemo)((() => {
          if (0 === AD || !mD.inputRecorded) return null;
          const DD = function(DD, ED, aD) {
            const cD = Math.max(1, ED.durationMs) / aD,
              mD = new Array(aD).fill(0),
              kD = new Array(aD).fill(0);
            for (const TD of DD) {
              if (!TD.down || !ED.contains(TD.atMs)) continue;
              const DD = Math.min(aD - 1, Math.floor(ED.toPosition(TD.atMs) / cD));
              mD[DD]++, nD(TD) && kD[DD]++
            }
            return {
              presses: mD,
              unbound: kD
            }
          }(mD.keys, yD, Math.max(1, Math.round(AD)));
          return (ED, aD, cD, mD) => {
            ! function(DD, ED, aD, cD, mD) {
              DD.clearRect(0, 0, aD, cD);
              const kD = aD / ED.presses.length;
              ED.presses.forEach(((aD, TD) => {
                if (0 === aD) return;
                const vD = ED.unbound[TD] > 0;
                DD.globalAlpha = vD ? 1 : Math.min(1, .35 + .15 * aD), DD.fillStyle = vD ? mD.unbound : mD.presses, DD.fillRect(TD * kD, 0, Math.max(vD ? 2 : 1, kD), cD)
              })), DD.globalAlpha = 1
            }(ED, DD, aD, cD, {
              presses: bD(mD, "--brv-key-press"),
              unbound: bD(mD, "--brv-key-unbound")
            })
          }
        }), [mD, yD, AD]),
        BD = (0, cD.useMemo)((() => function(DD) {
          const ED = [];
          for (const cD of DD) {
            var aD;
            if (!nD(cD)) continue;
            let DD = ED.at(-1);
            (void 0 === DD || cD.atMs - DD.endMs > vD) && (DD = {
              startMs: cD.atMs,
              endMs: cD.atMs,
              counts: new Map
            }, ED.push(DD)), DD.endMs = cD.atMs, DD.counts.set(cD.code, (null !== (aD = DD.counts.get(cD.code)) && void 0 !== aD ? aD : 0) + 1)
          }
          return ED.map((DD => {
            let {
              startMs: ED,
              endMs: aD,
              counts: cD
            } = DD;
            return {
              startMs: ED,
              endMs: aD,
              keys: [...cD].sort(uD)
            }
          }))
        }(mD.keys.filter((DD => yD.contains(DD.atMs))))), [mD.keys, yD]),
        JD = DD => yD.toPosition(DD) / KD * 100,
        RD = DD => JD(DD) / 100 * AD,
        XD = DD => {
          const ED = MD.current.getBoundingClientRect();
          return {
            px: DD - ED.left,
            positionMs: Math.max(0, Math.min(ED.width, DD - ED.left)) / ED.width * KD
          }
        },
        oD = null === ND || 0 === AD ? null : {
          px: ND,
          positionMs: Math.max(0, Math.min(AD, ND)) / AD * KD
        },
        LD = null === oD || null === HD ? null : function(DD, ED) {
          const aD = Math.max(0, Math.min(DD.fps.length - 1, Math.floor(ED / DD.bucketMs))),
            cD = DD.fps[aD];
          return null === cD ? null : Math.round(cD)
        }(HD, oD.positionMs),
        xD = null !== oD && sD.some((DD => oD.px >= RD(DD.startMs) && oD.px < RD(DD.endMs))),
        iD = null === oD ? void 0 : kD.find((DD => {
          var ED;
          return oD.px >= RD(DD.atMs) - VD && oD.px <= RD(null !== (ED = DD.endMs) && void 0 !== ED ? ED : DD.atMs) + VD
        })),
        zD = null === oD ? void 0 : BD.find((DD => oD.px >= RD(DD.startMs) - VD && oD.px <= RD(DD.endMs) + VD));
      return (0, jD.jsxs)("div", {
        ref: MD,
        className: mD.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: DD => {
          DD.currentTarget.setPointerCapture(DD.pointerId);
          const ED = XD(DD.clientX);
          GD(ED.px), tD.current = ED.positionMs
        },
        onPointerMove: DD => {
          const ED = XD(DD.clientX);
          GD(ED.px), null !== tD.current && (tD.current = ED.positionMs)
        },
        onPointerUp: DD => {
          null !== tD.current && (ED.seekToPosition(XD(DD.clientX).positionMs), tD.current = null)
        },
        onPointerCancel: () => {
          tD.current = null, GD(null)
        },
        onPointerLeave: () => {
          GD(null)
        },
        children: [(0, jD.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, jD.jsx)(wD, {
            draw: rD,
            className: "brv-seekbar-canvas"
          }), TD.map((DD => {
            const ED = JD(DD.startMs);
            return (0, jD.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ED}%`,
                width: JD(DD.endMs) - ED + "%"
              }
            }, DD.startMs)
          })), sD.map((DD => {
            const ED = JD(DD.startMs);
            return (0, jD.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ED}%`,
                width: JD(DD.endMs) - ED + "%"
              }
            }, DD.startMs)
          })), (0, jD.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== oD && (0, jD.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: oD.px
            }
          })]
        }), mD.inputRecorded && (0, jD.jsx)(wD, {
          draw: qD,
          className: "brv-seekbar-input"
        }), (0, jD.jsx)("div", {
          className: "brv-seekbar-markers",
          children: kD.map(((DD, ED) => {
            var aD;
            const cD = JD(DD.atMs),
              mD = void 0 !== DD.endMs;
            return (0, jD.jsx)("div", {
              className: `brv-marker brv-marker-${DD.kind}${mD?" brv-marker-range":""}`,
              style: {
                left: `${cD}%`,
                width: mD ? JD(null !== (aD = DD.endMs) && void 0 !== aD ? aD : DD.atMs) - cD + "%" : void 0
              }
            }, ED)
          }))
        }), (0, jD.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== oD && (0, jD.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: oD.px
          },
          children: [eD(oD.positionMs), null !== LD && ` \xb7 ${ID.fps(LD)}`, void 0 !== iD && ` \xb7 ${WD(iD,ID)}`, xD && ` \xb7 ${ID.videoGap}`, void 0 !== zD && ` \xb7 ${ID.unboundKeys((fD=zD.keys,fD.map((DD=>{let[ED,aD]=DD;return aD>1?`${SD(ED)} \xd7${aD}`:SD(ED)})).join(", ")))}`]
        })]
      });
      var fD
    }
    var AD = aD(7940),
      PD = aD(1522),
      ND = aD(7748),
      GD = aD(2025),
      tD = aD(2012),
      KD = aD(1911),
      HD = aD(10383),
      QD = aD(8857),
      rD = aD(8852);
    const qD = [.5, 1, 2, 4, 8, 16];
    var BD = aD(44651);

    function JD(DD) {
      const ED = DD.filter((DD => DD.endMs > DD.startMs)).sort(((DD, ED) => DD.startMs - ED.startMs)),
        aD = [];
      for (const cD of ED) {
        const DD = aD.at(-1);
        void 0 !== DD && cD.startMs <= DD.endMs ? DD.endMs = Math.max(DD.endMs, cD.endMs) : aD.push({
          ...cD
        })
      }
      return aD
    }
    class RD {
      constructor(DD) {
        this.zy = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zy = JD(DD), this.positionStarts = [];
        let ED = 0;
        for (const aD of this.zy) this.positionStarts.push(ED), ED += aD.endMs - aD.startMs;
        this.durationMs = ED
      }
      get startMs() {
        var DD, ED;
        return null !== (DD = null === (ED = this.zy[0]) || void 0 === ED ? void 0 : ED.startMs) && void 0 !== DD ? DD : 0
      }
      get endMs() {
        var DD, ED;
        return null !== (DD = null === (ED = this.zy.at(-1)) || void 0 === ED ? void 0 : ED.endMs) && void 0 !== DD ? DD : 0
      }
      toPosition(DD) {
        for (let ED = 0; ED < this.zy.length; ED++) {
          const aD = this.zy[ED];
          if (DD < aD.endMs) return this.positionStarts[ED] + Math.max(0, DD - aD.startMs)
        }
        return this.durationMs
      }
      toTime(DD) {
        const ED = Math.max(0, Math.min(this.durationMs, DD));
        for (let aD = this.zy.length - 1; aD >= 0; aD--)
          if (ED >= this.positionStarts[aD]) return this.zy[aD].startMs + (ED - this.positionStarts[aD]);
        return this.startMs
      }
      contains(DD) {
        return this.zy.some((ED => DD >= ED.startMs && DD < ED.endMs))
      }
      nextPlayableTime(DD) {
        for (const ED of this.zy) {
          if (DD < ED.startMs) return ED.startMs;
          if (DD < ED.endMs) return DD
        }
        return null
      }
    }

    function XD(DD) {
      return [...DD].sort(((DD, ED) => DD.startMs - ED.startMs))
    }

    function oD(DD, ED) {
      let aD = 1 / 0,
        cD = -1 / 0;
      const mD = DD => {
        aD = Math.min(aD, DD), cD = Math.max(cD, DD)
      };
      for (const kD of [...DD.videoSegments, ...DD.telemetryChunks]) mD(kD.startMs), mD(kD.endMs);
      for (const kD of DD.domEvents) mD(ED.toEpoch(kD.timestamp));
      return aD < cD ? {
        startMs: aD,
        endMs: cD
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class LD {
      constructor(DD, ED) {
        this.wallNowMs = ED, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = DD, this.anchorWallMs = ED()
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
      timeAtWall(DD) {
        return this.playingState ? this.anchorTimeMs + (DD - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(DD) {
        this.anchorTimeMs = DD, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(DD) {
        this.reanchor(), this.speedState = DD
      }
      reanchor() {
        const DD = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(DD), this.anchorWallMs = DD
      }
    }
    const xD = "bloxd-clock";
    class iD {
      constructor(DD) {
        this.samples = void 0, this.samples = [];
        for (const aD of DD) {
          var ED;
          const DD = aD.data;
          aD.type === BD.d.Custom && (null === DD || void 0 === DD ? void 0 : DD.tag) === xD && "number" === typeof(null === (ED = DD.payload) || void 0 === ED ? void 0 : ED.epochMs) && this.samples.push({
            domMs: aD.timestamp,
            offsetMs: DD.payload.epochMs - aD.timestamp
          })
        }
        this.samples.sort(((DD, ED) => DD.domMs - ED.domMs))
      }
      toEpoch(DD) {
        return DD + this.offsetAtDom(DD)
      }
      toDom(DD) {
        return DD - this.offsetAtDom(DD)
      }
      offsetAtDom(DD) {
        var ED, aD;
        let cD = 0,
          mD = this.samples.length - 1;
        for (; cD < mD;) {
          const ED = Math.ceil((cD + mD) / 2);
          this.samples[ED].domMs <= DD ? cD = ED : mD = ED - 1
        }
        return null !== (ED = null === (aD = this.samples[cD]) || void 0 === aD ? void 0 : aD.offsetMs) && void 0 !== ED ? ED : 0
      }
    }
    const zD = new Set([BD.h.MouseMove, BD.h.MouseInteraction, BD.h.Scroll, BD.h.Input, BD.h.TouchMove, BD.h.Drag]),
      fD = "bloxd-active",
      lD = "player_death",
      hD = "error",
      YD = {
        $exception: "error",
        [hD]: "error",
        death: "death",
        [lD]: "death"
      };

    function UD(DD, ED, aD) {
      return function(DD, ED) {
        const aD = [];
        for (const cD of DD) {
          let DD = cD.startMs;
          for (const mD of ED) mD.endMs <= DD || mD.startMs >= cD.endMs || (mD.startMs > DD && aD.push({
            startMs: DD,
            endMs: mD.startMs
          }), DD = Math.max(DD, mD.endMs));
          DD < cD.endMs && aD.push({
            startMs: DD,
            endMs: cD.endMs
          })
        }
        return aD
      }(function(DD) {
        const ED = [];
        for (const aD of DD) {
          const DD = ED.at(-1);
          void 0 !== DD && aD.atMs - DD.endMs <= 5e3 ? DD.endMs = aD.atMs : ED.push({
            startMs: aD.atMs,
            endMs: aD.atMs
          })
        }
        return ED
      }(DD), JD([...ED, ...aD])).filter((DD => DD.endMs - DD.startMs >= 1e3))
    }

    function pD(DD) {
      var ED, aD, cD;
      return DD.type === BD.d.IncrementalSnapshot ? zD.has(null !== (aD = null === (cD = DD.data) || void 0 === cD ? void 0 : cD.source) && void 0 !== aD ? aD : -1) : DD.type === BD.d.Custom && (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.tag) === fD
    }
    const gD = {
        [BD.l.MouseDown]: "mouse",
        [BD.l.TouchStart]: "touch"
      },
      ZD = {
        [BD.l.MouseUp]: "mouse",
        [BD.l.TouchEnd]: "touch",
        [BD.l.TouchCancel]: "touch"
      };

    function OD(DD) {
      var ED, aD;
      const cD = DD.data;
      if (DD.type !== BD.d.IncrementalSnapshot || (null === cD || void 0 === cD ? void 0 : cD.source) !== BD.h.MouseInteraction) return null;
      const mD = gD[null !== (ED = cD.type) && void 0 !== ED ? ED : -1],
        kD = null !== mD && void 0 !== mD ? mD : ZD[null !== (aD = cD.type) && void 0 !== aD ? aD : -1];
      return void 0 === kD ? null : {
        kind: 1 === cD.pointerType ? "touch" : kD,
        change: void 0 === mD ? -1 : 1
      }
    }

    function dD(DD) {
      var ED;
      return DD.type === BD.d.IncrementalSnapshot && (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.source) === BD.h.Scroll
    }

    function DE(DD, ED, aD) {
      const cD = [],
        mD = {},
        kD = (DD, ED) => {
          const aD = mD[DD];
          void 0 !== aD && (cD.push({
            startMs: aD.sinceMs,
            endMs: Math.min(ED, aD.sinceMs + 6e4)
          }), delete mD[DD])
        };
      let TD = 0;
      const vD = DD => {
        for (; TD < aD.length && aD[TD].startMs <= DD; TD++) kD("mouse", aD[TD].startMs), kD("touch", aD[TD].startMs)
      };
      for (const nD of DD) {
        const DD = ED.toEpoch(nD.timestamp);
        vD(DD);
        for (const ED of ["mouse", "touch"]) void 0 !== mD[ED] && DD - mD[ED].sinceMs > 6e4 && kD(ED, DD);
        if (dD(nD)) kD("touch", DD);
        else {
          const ED = OD(nD),
            aD = null === ED ? void 0 : mD[ED.kind];
          1 === (null === ED || void 0 === ED ? void 0 : ED.change) && void 0 === aD ? mD[ED.kind] = {
            count: 1,
            sinceMs: DD
          } : null !== ED && void 0 !== aD && (aD.count += ED.change, 0 === aD.count && kD(ED.kind, DD))
        }
        pD(nD) && cD.push({
          startMs: DD,
          endMs: DD
        })
      }
      return vD(1 / 0), kD("mouse", 1 / 0), kD("touch", 1 / 0), cD.sort(((DD, ED) => DD.startMs - ED.startMs))
    }

    function EE(DD, ED) {
      const aD = [];
      for (const TD of DD)
        if (TD.type === BD.d.Custom) {
          var cD;
          const DD = null === (cD = TD.data) || void 0 === cD ? void 0 : cD.tag,
            mD = void 0 === DD ? void 0 : YD[DD];
          void 0 !== mD && aD.push({
            kind: mD,
            atMs: ED.toEpoch(TD.timestamp)
          })
        } else if (TD.type === BD.d.Plugin) {
        var mD, kD;
        const DD = TD.data;
        "rrweb/console@1" !== (null === DD || void 0 === DD ? void 0 : DD.plugin) || "error" !== (null === (mD = DD.payload) || void 0 === mD ? void 0 : mD.level) && "assert" !== (null === (kD = DD.payload) || void 0 === kD ? void 0 : kD.level) || aD.push({
          kind: "error",
          atMs: ED.toEpoch(TD.timestamp)
        })
      }
      return aD
    }
    const aE = 3e6;
    class cE {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aE;
        this.fetchUrls = DD, this.onUrls = ED, this.wallNowMs = aD, this.refreshableAfterMs = cD, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = aD()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const DD = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        DD > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), DD) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(DD) {
        this.inFlight = !0;
        const ED = this.wallNowMs();
        this.lastRefreshWallMs = ED;
        let aD = !1;
        DD().then((DD => {
          this.destroyed || (this.urlsFetchedAtWallMs = ED, this.onUrls(DD))
        })).catch((DD => {
          console.error("Failed to refresh the replay's URLs.", DD), aD = !0
        })).finally((() => {
          this.inFlight = !1, aD && this.request()
        }))
      }
    }
    class mE {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aE;
        this.source = DD, this.description = ED, this.wallNowMs = aD, this.refreshableAfterMs = cD, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(DD) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ED = this.wallNowMs();
        for (const aD of DD) this.entries.set(aD.sequence, {
          urls: aD,
          fetchedAtWallMs: ED
        })
      }
      get(DD) {
        const ED = this.getFresh(DD);
        return null !== ED ? ED : null === this.source || this.unavailable.has(DD) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(DD) {
        return null === this.getFresh(DD) && !this.unavailable.has(DD)
      }
      request(DD) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ED = DD.filter((DD => this.needs(DD)));
        ED.length > 0 && this.fetch(this.source, ED.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(DD) {
        const ED = this.entries.get(DD);
        return void 0 === ED ? null : null === this.source || this.wallNowMs() - ED.fetchedAtWallMs < this.refreshableAfterMs ? ED.urls : null
      }
      fetch(DD, ED) {
        this.inFlight = !0;
        const aD = this.wallNowMs();
        DD.load(ED).then((DD => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const cD = new Set;
          for (const ED of DD) this.entries.set(ED.sequence, {
            urls: ED,
            fetchedAtWallMs: aD
          }), cD.add(ED.sequence);
          for (const aD of ED) cD.has(aD) || (console.warn(`Replay sequence ${aD} has no ${this.description}.`), this.unavailable.add(aD))
        })).catch((DD => {
          console.error(`Failed to fetch the replay's ${this.description}.`, DD), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class kE {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          TD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : aE;
        this.load = ED, this.onLoaded = aD, this.onFailed = cD, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = TE([]), this.hidden = [], this.destroyed = !1, this.chunks = [...DD].sort(((DD, ED) => DD.startMs - ED.startMs)).map((DD => ({
          chunk: DD,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new mE(mD, "telemetry URLs", kD, TD), this.urls.reset(sE(DD))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((DD => "loaded" === DD.status)).length
      }
      update(DD, ED, aD) {
        if (null === this.load || this.destroyed) return;
        const cD = ED.toPosition(DD),
          mD = ED.toTime(cD - 1e4),
          kD = ED.toTime(cD + 6e4 * Math.max(1, aD)),
          TD = ED.toTime(cD + 12e4 * Math.max(1, aD)),
          vD = this.chunks.filter((DD => "idle" === DD.status && DD.chunk.endMs >= mD && DD.chunk.startMs <= TD)).sort(((ED, aD) => IE(DD, ED.chunk) - IE(DD, aD.chunk)));
        this.urls.request(vD.flatMap((DD => {
          var ED;
          let {
            chunk: aD
          } = DD;
          return null !== (ED = aD.sequence) && void 0 !== ED ? ED : []
        })));
        for (const nD of vD) {
          if (this.loading >= 3) return;
          const DD = nD.chunk.startMs <= kD ? this.getUrl(nD.chunk) : null;
          null !== DD && this.startLoad(nD, DD, this.load)
        }
      }
      replaceUrls(DD) {
        this.urls.reset(sE(DD));
        for (const ED of this.chunks) {
          const aD = DD.find((DD => DD.startMs === ED.chunk.startMs && DD.endMs === ED.chunk.endMs));
          void 0 !== aD && (ED.chunk = aD, "failed" === ED.status && (ED.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(DD) {
        var ED;
        if (void 0 === DD.sequence) return null !== (ED = DD.url) && void 0 !== ED ? ED : null;
        const aD = this.urls.get(DD.sequence);
        return "string" === typeof aD ? null : aD.url
      }
      startLoad(DD, ED, aD) {
        DD.status = "loading", DD.attempts++, this.loading++, aD(ED).then((ED => {
          this.destroyed || (DD.status = "loaded", DD.telemetry = ED, this.merge(), this.onLoaded())
        })).catch((ED => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${DD.chunk.startMs}-${DD.chunk.endMs}.`, ED), DD.status = DD.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const DD = function(DD) {
          const ED = [];
          let aD = !1;
          for (const cD of DD) {
            const DD = ED.at(-1);
            if (null === cD.telemetry) {
              aD = !1;
              continue
            }
            const mD = vE(cD.telemetry, cD.chunk);
            void 0 !== DD && aD && cD.chunk.startMs <= DD.endMs + 1e3 ? (DD.telemetry.push(mD), DD.endMs = cD.chunk.endMs) : (ED.push({
              telemetry: [mD],
              endMs: cD.chunk.endMs
            }), aD = !0)
          }
          return ED.map((DD => ({
            telemetry: nE(TE(DD.telemetry), DD.endMs),
            endMs: DD.endMs
          })))
        }(this.chunks);
        this.merged = TE(DD.map((DD => DD.telemetry))), this.hidden = DD.flatMap((DD => function(DD, ED) {
          const aD = [];
          let cD = null;
          for (const {
              atMs: mD,
              event: kD
            }
            of DD.events) "hidden" === kD && null === cD ? cD = mD : "visible" === kD && null !== cD && (aD.push({
            startMs: cD,
            endMs: mD
          }), cD = null);
          return null !== cD && aD.push({
            startMs: cD,
            endMs: ED
          }), JD(aD)
        }(DD.telemetry, DD.endMs)))
      }
    }

    function TE(DD) {
      return {
        inputRecorded: DD.some((DD => DD.keys.length > 0)),
        frames: DD.flatMap((DD => DD.frames)),
        states: DD.flatMap((DD => DD.states)),
        events: DD.flatMap((DD => DD.events)),
        actions: DD.flatMap((DD => DD.actions)),
        keys: DD.flatMap((DD => DD.keys))
      }
    }

    function vE(DD, ED) {
      const {
        actions: aD
      } = DD;
      return !DD.inputRecorded || aD.length > 0 && aD[0].atMs <= ED.startMs + 1 ? DD : {
        ...DD,
        actions: [{
          atMs: ED.startMs,
          bits: 0
        }, ...aD]
      }
    }

    function nE(DD, ED) {
      const aD = DD.actions.at(-1);
      return void 0 === aD || 0 === aD.bits ? DD : {
        ...DD,
        actions: [...DD.actions, {
          atMs: ED,
          bits: 0
        }]
      }
    }

    function sE(DD) {
      return DD.flatMap((DD => {
        let {
          sequence: ED,
          url: aD
        } = DD;
        return void 0 === ED || void 0 === aD ? [] : [{
          sequence: ED,
          url: aD
        }]
      }))
    }

    function IE(DD, ED) {
      return DD < ED.startMs ? ED.startMs - DD : DD > ED.endMs ? 2 * (DD - ED.endMs) : 0
    }
    class uE {
      constructor(DD, ED, aD, cD) {
        this.data = DD, this.domClock = ED, this.timeline = aD, this.options = cD, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new kE(DD.telemetryChunks, cD.loadTelemetryChunk, (() => {
          this.rebuild()
        }), cD.onTelemetryFailed, cD.telemetryUrls), this.rebuild()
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
      update(DD, ED) {
        this.telemetry.update(DD, this.timeline, ED)
      }
      replaceTelemetryUrls(DD) {
        this.telemetry.replaceUrls(DD)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(DD) {
        return this.telemetry.hiddenRanges.some(yE(DD))
      }
      isVideoGapAt(DD) {
        return this.videoGapRanges.some(yE(DD))
      }
      rebuild() {
        const DD = this.telemetry.telemetry,
          ED = this.telemetry.hiddenRanges;
        var aD, cD;
        this.videoGapRanges = UD(DD.frames, this.data.videoSegments, ED), null !== this.activity && (aD = this.activity.hidden, cD = ED, aD.length === cD.length && aD.every(((DD, ED) => DD.startMs === cD[ED].startMs && DD.endMs === cD[ED].endMs))) || (this.activity = {
          hidden: ED,
          zy: DE(this.data.domEvents, this.domClock, ED)
        }), this.inactiveRangeList = function(DD, ED, aD, cD) {
          const mD = [...ED];
          if (DD.length > 0) {
            let ED = aD.startMs;
            for (const kD of [...DD, {
                startMs: aD.endMs,
                endMs: aD.endMs
              }]) {
              const DD = kD.startMs - 1e3;
              DD - ED >= cD && mD.push({
                startMs: ED,
                endMs: DD
              }), ED = Math.max(ED, kD.endMs)
            }
          }
          return JD(mD).filter((DD => DD.endMs - DD.startMs >= cD))
        }(this.activity.zy, ED, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(DD) {
          const {
            timeline: ED
          } = DD;
          return [...EE(DD.domEvents, DD.domClock), ...DD.telemetry.events.filter((DD => {
            let {
              event: ED
            } = DD;
            return "contextLost" === ED
          })).map((DD => {
            let {
              atMs: ED
            } = DD;
            return {
              kind: "graphicsCrash",
              atMs: ED
            }
          })), ...DD.hidden.map((DD => ({
            kind: "hidden",
            atMs: DD.startMs,
            endMs: DD.endMs
          }))), ...DD.extraMarkers].filter((DD => DD.atMs >= ED.startMs && DD.atMs <= ED.endMs && (ED.contains(DD.atMs) || ED.contains(DD.atMs - 1)))).sort(((DD, ED) => DD.atMs - ED.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: DD,
          extraMarkers: this.data.markers,
          hidden: ED,
          timeline: this.timeline
        })
      }
    }

    function yE(DD) {
      return ED => DD >= ED.startMs && DD < ED.endMs
    }
    class SE {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (DD, ED, aD) => {
            let {
              replayer: cD
            } = aD;
            this.record(DD), ED && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(cD)
            })))
          }
        }
      }
      settle(DD) {
        const ED = DD.iframe.contentDocument;
        if (null === ED || void 0 === ED || !ED.documentElement.classList.contains("rrweb-paused")) return;
        const aD = DD.getMetaData().startTime + DD.getCurrentTime();
        ! function(DD, ED, aD, cD) {
          for (const mD of DD) {
            const DD = mD.effect,
              kD = aD.get(ED.getId(DD.target)),
              TD = void 0 === kD ? 1 / 0 : cD - kD,
              vD = Math.min(Math.max(TD, Number(mD.currentTime)), Number(DD.getComputedTiming().endTime));
            Number.isFinite(vD) && (mD.currentTime = vD)
          }
        }(ED.getAnimations(), DD.getMirror(), this.addedAt, aD)
      }
      record(DD) {
        if (DD.type === BD.d.FullSnapshot) this.addedAt.clear();
        else if (DD.type === BD.d.IncrementalSnapshot && DD.data.source === BD.h.Mutation) {
          for (const {
              id: ED
            }
            of DD.data.removes) this.addedAt.delete(ED);
          for (const {
              node: ED
            }
            of DD.data.adds) this.addedAt.set(ED.id, DD.timestamp)
        }
      }
    }
    const CE = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      FE = new Set(["srcset", "imagesrcset"]),
      jE = new Set(["to", "from", "by", "values"]),
      VE = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      eE = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      bE = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      WE = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      wE = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      ME = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      AE = /^data:image\/(?!svg)/i,
      PE = "about:invalid";

    function NE(DD, ED) {
      let {
        hosts: aD
      } = ED, cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const mD = DD.trim();
      if (/[\\\u0000-\u001f]/.test(mD)) return !1;
      if (!ME.test(mD)) return !0;
      let kD;
      try {
        kD = new URL(mD.startsWith("//") ? `https:${mD}` : mD)
      } catch {
        return !1
      }
      return "data:" === kD.protocol ? cD ? "text/css" !== mD.slice(5).split(/[,;]/)[0].trim().toLowerCase() : AE.test(mD) : "blob:" === kD.protocol || ("http:" === kD.protocol || "https:" === kD.protocol) && aD.some((DD => kD.hostname === DD || kD.hostname.endsWith(`.${DD}`)))
    }

    function GE(DD, ED) {
      return DD.replace(eE, (function(DD) {
        for (var aD = arguments.length, cD = new Array(aD > 1 ? aD - 1 : 0), mD = 1; mD < aD; mD++) cD[mD - 1] = arguments[mD];
        if (NE(cD.slice(0, 7).find((DD => "string" === typeof DD)), ED, !0)) return DD;
        const kD = DD.slice(0, 4).toLowerCase();
        return "url(" === kD ? `url("${PE}")` : "@imp" === kD ? `@import "${PE}"` : `"${PE}"`
      }))
    }

    function tE(DD) {
      return wE.test(DD.replace(eE, '""'))
    }

    function KE(DD) {
      let ED = "between";
      for (let aD = 0; aD < DD.length; aD++) {
        const cD = DD[aD];
        if ("/" === cD && "*" === DD[aD + 1]) {
          if (aD = DD.indexOf("*/", aD + 2), -1 === aD) return "open";
          aD++, ED = "between"
        } else if ('"' === cD || "'" === cD) {
          for (aD++; aD < DD.length && DD[aD] !== cD && !/[\n\r\f]/.test(DD[aD]); aD++) "\\" === DD[aD] && aD++;
          if (aD >= DD.length) return "open";
          ED = "token"
        } else "\\" === cD ? (aD++, ED = "token") : ";" === cD || "{" === cD || "}" === cD ? ED = "between" : /\s/.test(cD) || (ED = "token")
      }
      return ED
    }

    function HE(DD, ED) {
      const aD = GE(DD, ED);
      if (tE(aD) || "open" === KE(aD)) return "";
      if (!aD.includes("\\")) return aD;
      const cD = function(DD) {
        return DD.replace(WE, ((DD, ED, aD) => void 0 !== ED ? String.fromCodePoint(Math.min(parseInt(ED, 16), 1114111)) : null !== aD && void 0 !== aD ? aD : ""))
      }(aD);
      return GE(cD, ED) !== cD || tE(cD) ? "" : aD
    }

    function QE(DD, ED) {
      const aD = bE.test(DD) ? HE(DD, ED) : DD;
      return aD.split("/* rr_split */").every((DD => "between" === KE(DD))) ? aD : ""
    }

    function rE(DD, ED, aD) {
      if ("string" === typeof ED) {
        const cD = DD.toLowerCase();
        if (VE.has(cD)) return null;
        if (FE.has(cD)) return function(DD, ED) {
          return DD.split(",").every((DD => {
            const aD = DD.trim().split(/\s+/)[0];
            return void 0 === aD || "" === aD || NE(aD, ED)
          }))
        }(ED, aD) ? ED : null;
        if (jE.has(cD)) {
          return ED.split(";").every((DD => NE(DD, aD))) ? rE("", ED, aD) : null
        }
        return CE.has(cD) ? NE(ED, aD) ? ED : null : "_csstext" === cD ? QE(ED, aD) : bE.test(ED) ? HE(ED, aD) : ED
      }
      if (Array.isArray(ED)) return ED.map((DD => rE("", DD, aD)));
      if (null !== ED && "object" === typeof ED) {
        const cD = "style" === DD.toLowerCase(),
          mD = {};
        for (const [DD, TD] of Object.entries(ED)) mD[DD] = rE(cD ? "" : DD, TD, aD);
        const {
          id: kD
        } = mD;
        if ("number" === typeof kD && aD.styleTextIds.has(kD))
          for (const DD of ["textContent", "value"]) {
            const ED = mD[DD];
            "string" === typeof ED && (mD[DD] = QE(ED, aD))
          }
        return mD
      }
      return ED
    }

    function qE(DD, ED) {
      const aD = (DD, cD) => {
        if (null === DD || "object" !== typeof DD) return;
        const mD = DD;
        if (ED(mD, cD), Array.isArray(mD.childNodes))
          for (const ED of mD.childNodes) aD(ED, mD.id)
      };
      for (const cD of DD) {
        const DD = cD.data;
        if (cD.type === BD.d.FullSnapshot) aD(null === DD || void 0 === DD ? void 0 : DD.node, null);
        else if (cD.type === BD.d.IncrementalSnapshot && Array.isArray(null === DD || void 0 === DD ? void 0 : DD.adds))
          for (const ED of DD.adds) aD(null === ED || void 0 === ED ? void 0 : ED.node, null === ED || void 0 === ED ? void 0 : ED.parentId)
      }
    }

    function BE(DD) {
      const ED = new Set,
        aD = [];
      qE(DD, ((DD, cD) => {
        let {
          id: mD,
          tagName: kD
        } = DD;
        "number" === typeof mD && ("string" === typeof kD && "style" === kD.toLowerCase() && ED.add(mD), aD.push({
          id: mD,
          parentId: cD
        }))
      }));
      const cD = new Set;
      for (const {
          id: mD,
          parentId: kD
        }
        of aD) "number" === typeof kD && ED.has(kD) && cD.add(mD);
      return cD
    }
    const JE = {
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
      RE = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      XE = "(min-width: 0px)",
      oE = "(not (min-width: 0px))",
      LE = /@media\b[^{;]*/gi,
      xE = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      iE = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      zE = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function fE(DD) {
      const ED = DD.attributes,
        aD = null === ED || void 0 === ED ? void 0 : ED.rel,
        cD = null === ED || void 0 === ED ? void 0 : ED.href;
      return "link" === DD.tagName && "string" === typeof aD && aD.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof cD ? cD : null
    }

    function lE(DD) {
      const ED = new Map;
      qE(DD, (DD => {
        const aD = fE(DD);
        null !== aD && ED.set(DD.id, aD)
      }));
      const aD = new Map;
      for (const mD of DD) {
        const DD = mD.data;
        if (mD.type === BD.d.IncrementalSnapshot && (null === DD || void 0 === DD ? void 0 : DD.source) === BD.h.Mutation)
          for (const mD of null !== (cD = DD.attributes) && void 0 !== cD ? cD : []) {
            var cD;
            const DD = mD.attributes._cssText,
              kD = ED.get(mD.id);
            "string" !== typeof DD || void 0 === kD || aD.has(kD) || aD.set(kD, DD)
          }
      }
      return aD
    }

    function hE(DD, ED, aD) {
      var cD;
      if ("string" === typeof DD) {
        if (!ED) return DD;
        const cD = function(DD) {
          return DD.replace(iE, "$1-webkit-mask-clip: $3; $2")
        }(DD);
        return null === aD.pointer ? cD : function(DD, ED) {
          return DD.replace(LE, (DD => DD.replace(xE, ((DD, aD, cD) => {
            const mD = aD.toLowerCase(),
              kD = JE[ED][mD];
            if (void 0 === cD) return "none" === kD ? oE : XE;
            const TD = cD.toLowerCase();
            return RE[mD].includes(TD) ? TD === kD ? XE : oE : DD
          }))))
        }(cD, aD.pointer)
      }
      if (Array.isArray(DD)) {
        let ED = !1;
        const cD = DD.map((DD => {
          const cD = hE(DD, !1, aD);
          return ED ||= cD !== DD, cD
        }));
        return ED ? cD : DD
      }
      if (null === DD || "object" !== typeof DD) return DD;
      const mD = function(DD, ED) {
          const aD = DD.attributes,
            cD = fE(DD),
            mD = null !== cD && void 0 === (null === aD || void 0 === aD ? void 0 : aD._cssText) ? ED.sheets.get(cD) : void 0;
          return void 0 === mD ? DD : {
            ...DD,
            attributes: {
              ...aD,
              _cssText: mD
            }
          }
        }(DD, aD),
        {
          id: kD
        } = mD,
        TD = "number" === typeof kD && aD.styleTextIds.has(kD);
      let vD = null;
      for (const [nD, sD] of Object.entries(mD)) {
        const DD = hE(sD, zE.has(nD) || TD && ("textContent" === nD || "value" === nD), aD);
        DD !== sD && (vD ??= {
          ...mD
        }, vD[nD] = DD)
      }
      return null !== (cD = vD) && void 0 !== cD ? cD : mD
    }
    const YE = "brv-styles",
      UE = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      pE = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${UE.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class gE {
      static create(DD, ED, aD, cD, mD, kD, TD, vD) {
        if (!ED.some((DD => DD.type === BD.d.FullSnapshot))) return null;
        const nD = function(DD, ED) {
          const aD = {
            sheets: lE(DD),
            styleTextIds: BE(DD),
            pointer: ED
          };
          return DD.map((DD => {
            if (DD.type !== BD.d.FullSnapshot && DD.type !== BD.d.IncrementalSnapshot) return DD;
            const ED = hE(DD.data, !1, aD);
            return ED === DD.data ? DD : {
              ...DD,
              data: ED
            }
          }))
        }(function(DD, ED) {
          const aD = {
            hosts: ED,
            styleTextIds: BE(DD)
          };
          return DD.map((DD => DD.type === BD.d.Meta ? DD : {
            ...DD,
            data: rE("data", DD.data, aD)
          }))
        }(ED, kD), aD);
        return new gE(DD, nD, cD, mD, TD, vD)
      }
      constructor(DD, ED, aD, cD, mD, kD) {
        var TD, vD, nD, sD;
        this.domClock = aD, this.canvasSelectors = cD, this.videoLayer = mD, this.replayer = void 0, this.pausedAnimations = new SE, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (TD = null === (vD = ED[0]) || void 0 === vD ? void 0 : vD.timestamp) && void 0 !== TD ? TD : 0, this.lastDomMs = null !== (nD = null === (sD = ED.at(-1)) || void 0 === sD ? void 0 : sD.timestamp) && void 0 !== nD ? nD : 0, this.replayer = new BD.m(ED, {
          root: DD,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: UE
        }), this.replayer.on("resize", (DD => {
          const {
            width: ED,
            height: aD
          } = DD;
          kD({
            width: ED,
            height: aD
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(DD, ED) {
        const aD = this.domOffsetAt(DD);
        ED ? this.replayer.play(aD) : this.replayer.pause(aD), this.lastDomCheckMs = performance.now()
      }
      update(DD, ED, aD) {
        aD - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = aD, this.placeVideoOverCanvas()), ED && aD - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = aD, this.checkDrift(DD))
      }
      setSpeed(DD) {
        this.replayer.setConfig({
          speed: DD
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(DD) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(DD)) - this.firstDomMs)
      }
      checkDrift(DD) {
        const ED = this.domOffsetAt(DD);
        ED >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ED) > 400 && this.replayer.play(ED)
      }
      placeVideoOverCanvas() {
        const DD = this.replayer.iframe.contentDocument,
          ED = null === DD ? null : function(DD, ED) {
            for (const aD of ED) {
              const ED = DD.querySelector(aD);
              if (null !== ED) return ED
            }
            return null
          }(DD, this.canvasSelectors),
          aD = this.videoLayer.element;
        null !== ED ? (aD.previousSibling !== ED && ED.after(aD), aD.style.display = "", aD.style.left = `${ED.offsetLeft}px`, aD.style.top = `${ED.offsetTop}px`, aD.style.width = `${ED.offsetWidth}px`, aD.style.height = `${ED.offsetHeight}px`) : aD.style.display = "none"
      }
    }
    const ZE = {
      width: 1280,
      height: 720
    };
    class OE {
      constructor(DD, ED) {
        this.root = DD, this.onViewportChanged = ED, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", DD.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(DD)
      }
      setViewport(DD) {
        var ED;
        null === DD || DD.width <= 0 || DD.height <= 0 || DD.width === (null === (ED = this.viewport) || void 0 === ED ? void 0 : ED.width) && DD.height === this.viewport.height || (this.viewport = DD, this.element.style.width = `${DD.width}px`, this.element.style.height = `${DD.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var DD;
        const ED = null !== (DD = this.viewport) && void 0 !== DD ? DD : ZE,
          aD = this.root.getBoundingClientRect(),
          cD = Math.min(aD.width / ED.width, aD.height / ED.height),
          mD = (aD.width - ED.width * cD) / 2,
          kD = (aD.height - ED.height * cD) / 2;
        this.element.style.transform = `translate(${mD}px, ${kD}px) scale(${cD})`
      }
    }
    class dE {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aE;
        this.urls = void 0, this.urls = new mE(DD, "video URLs", ED, aD)
      }
      reset(DD) {
        this.urls.reset(DD.flatMap((DD => {
          var ED;
          return null !== (ED = function(DD) {
            return "url" in DD ? null === DD.url ? null : {
              sequence: DD.sequence,
              url: DD.url
            } : void 0 === DD.partUrls ? null : {
              sequence: DD.sequence,
              partUrls: DD.partUrls
            }
          }(DD)) && void 0 !== ED ? ED : []
        })))
      }
      get(DD) {
        return this.urls.get(DD)
      }
      update(DD, ED, aD) {
        this.urls.request(function(DD, ED, aD, cD) {
          return DD.filter((DD => DD.endMs > ED && DD.startMs < ED + aD && cD(DD.sequence))).map((DD => DD.sequence))
        }(DD, ED, 12e4 * Math.max(1, aD), (DD => this.urls.needs(DD))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Da(DD, ED, aD) {
      const cD = [];
      let mD = DD.length,
        kD = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, DD.length)
      }, (() => (async () => {
        for (; kD < mD;) {
          const vD = kD++;
          try {
            cD[vD] = await ED(DD[vD], aD)
          } catch (TD) {
            if (aD.aborted) throw TD;
            console.warn(`Replay video part ${vD} failed to load; playing the parts before it.`, TD), mD = Math.min(mD, vD)
          }
        }
      })()))), cD.slice(0, mD)
    }

    function Ea(DD) {
      const ED = [];
      let aD = 0;
      for (const ID of DD) ED.push(aD), aD += ID.byteLength;
      let cD = 0;
      const mD = aD => {
          for (; ED[cD] > aD;) cD--;
          for (; cD + 1 < ED.length && ED[cD + 1] <= aD;) cD++;
          return DD[cD][aD - ED[cD]]
        },
        kD = DD => mD(DD) * 2 ** 24 + 65536 * mD(DD + 1) + 256 * mD(DD + 2) + mD(DD + 3);
      let TD = 0,
        vD = !1,
        nD = !1,
        sD = 0;
      for (; TD + 8 <= aD;) {
        const DD = String.fromCharCode(mD(TD + 4), mD(TD + 5), mD(TD + 6), mD(TD + 7));
        let ED = kD(TD);
        if (1 === ED) {
          if (TD + 16 > aD) break;
          ED = kD(TD + 8) * 2 ** 32 + kD(TD + 12)
        } else 0 === ED && (ED = aD - TD);
        if (ED < 8 || TD + ED > aD) break;
        TD += ED, "moov" === DD ? vD = !0 : "moof" === DD ? nD = !0 : "mdat" === DD && nD ? (nD = !1, sD = TD) : !nD && sD > 0 && (sD = TD)
      }
      return vD && sD > 0 ? sD : null
    }
    async function aa(DD, ED) {
      const aD = await fetch(DD, {
        signal: ED
      });
      if (!aD.ok) throw new Error(`HTTP ${aD.status}`);
      return aD.arrayBuffer()
    }
    class ca {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aa,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = DD, this.capacity = ED, this.blobs = new Map
      }
      get(DD, ED) {
        const aD = ma(DD, ED),
          cD = this.blobs.get(aD);
        return void 0 === cD ? null : (this.remember(aD, cD), cD)
      }
      async load(DD, ED, aD) {
        const cD = await Da(ED, this.fetchPart, aD),
          mD = function(DD) {
            const ED = DD.map((DD => new Uint8Array(DD))),
              aD = Ea(ED);
            return null === aD ? null : new Blob(function(DD, ED) {
              const aD = [];
              let cD = ED;
              for (const mD of DD) {
                if (cD <= 0) break;
                aD.push(mD.byteLength <= cD ? mD : mD.subarray(0, cD)), cD -= mD.byteLength
              }
              return aD
            }(ED, aD), {
              type: "video/mp4"
            })
          }(cD);
        return null !== mD && cD.length === ED.length && this.remember(ma(DD, ED.length), mD), mD
      }
      remember(DD, ED) {
        this.blobs.delete(DD), this.blobs.set(DD, ED), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function ma(DD, ED) {
      return `${DD}/${ED}`
    }

    function ka(DD) {
      const ED = function(DD) {
        return DD.map(((ED, aD) => {
          const cD = DD[aD + 1];
          return void 0 === cD ? ED.endMs : Math.min(ED.endMs, cD.startMs)
        }))
      }(DD);
      return DD.map(((DD, aD) => ({
        ...DD,
        endMs: ED[aD]
      }))).filter((DD => DD.endMs > DD.startMs))
    }

    function Ta(DD, ED) {
      let aD = 0,
        cD = DD.length - 1;
      for (; aD <= cD;) {
        const mD = aD + cD >> 1,
          kD = DD[mD];
        if (ED < kD.startMs) cD = mD - 1;
        else {
          if (!(ED >= kD.endMs)) return kD;
          aD = mD + 1
        }
      }
      return null
    }

    function va(DD, ED) {
      return (ED - DD.startMs) / 1e3
    }

    function na(DD) {
      return Math.max(.4, .1 * DD)
    }

    function sa(DD) {
      return Math.max(.0625, Math.min(16, DD))
    }
    class Ia {
      constructor(DD, ED, aD, cD, mD, kD, TD) {
        this.still = ED, this.clock = aD, this.frameDurationS = cD, this.wallNowMs = mD, this.onLoadFailed = TD, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new ca, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ka(DD), this.segmentUrls = new dE(kD), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(DD) {
        var ED, aD;
        const cD = null !== (ED = null !== (aD = Ta(this.segments, DD)) && void 0 !== aD ? aD : this.segments.find((ED => ED.startMs > DD))) && void 0 !== ED ? ED : this.segments.at(-1);
        return void 0 === cD ? null : {
          width: cD.width,
          height: cD.height
        }
      }
      failedAt(DD) {
        const ED = Ta(this.segments, DD);
        return null !== ED && this.failed.has(ED.sequence)
      }
      replaceSegments(DD, ED) {
        for (const aD of this.slots.values()) this.release(aD);
        this.slots.clear(), this.failed.clear(), this.segments = ka(DD), this.segmentUrls.reset(this.segments), this.still = ED
      }
      update(DD) {
        var ED, aD;
        this.segmentUrls.update(this.segments, DD, this.clock.speed);
        const cD = Ta(this.segments, DD),
          mD = function(DD, ED) {
            const aD = DD.find((DD => DD.startMs > ED));
            return void 0 === aD ? null : aD.startMs - ED <= ("parts" in aD ? 15e3 : 8e3) ? aD : null
          }(this.segments, DD);
        this.evictExcept([cD, mD, null !== (ED = null === (aD = this.shown) || void 0 === aD ? void 0 : aD.segment) && void 0 !== ED ? ED : null]), null !== mD && this.getSlot(mD), this.showStill(null === cD ? function(DD, ED, aD) {
          if (null === ED) return null;
          const cD = DD.at(-1);
          return void 0 === cD ? aD >= ED.atMs - 1e4 ? ED : null : aD >= cD.endMs && Math.abs(ED.atMs - cD.endMs) <= 1e4 ? ED : null
        }(this.segments, this.still, DD) : null);
        const kD = null === cD ? null : this.getSlot(cD);
        if (null !== kD) {
          this.sync(kD, va(kD.segment, DD)), kD.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !kD.video.seeking && this.show(kD);
          for (const DD of this.slots.values()) DD === kD || DD.video.paused || DD.video.pause()
        } else {
          null === cD && this.show(null);
          for (const DD of this.slots.values()) DD.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: DD,
          sumAbsDriftMs: ED,
          maxAbsDriftMs: aD,
          withinOneFrame: cD,
          seeks: mD
        } = this.stats;
        return {
          frames: DD,
          meanAbsDriftMs: 0 === DD ? 0 : ED / DD,
          maxAbsDriftMs: aD,
          withinOneFrame: 0 === DD ? 1 : cD / DD,
          seeks: mD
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
        for (const DD of this.slots.values()) this.release(DD);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(DD, ED) {
        const {
          video: aD
        } = DD;
        if (aD.seeking) return;
        const {
          playing: cD,
          speed: mD
        } = this.clock, kD = cD && mD < 16, TD = function(DD) {
          let {
            targetS: ED,
            currentS: aD,
            playing: cD,
            speed: mD,
            frameDurationS: kD
          } = DD;
          const TD = aD - ED;
          if (!cD) return Math.abs(TD) > kD / 2 ? {
            kind: "seek",
            mediaTimeS: ED
          } : {
            kind: "none"
          };
          if (Math.abs(TD) > na(mD)) return {
            kind: "seek",
            mediaTimeS: ED
          };
          if (Math.abs(TD) < kD / 4) return {
            kind: "rate",
            playbackRate: sa(mD)
          };
          const vD = mD - TD / .5;
          return {
            kind: "rate",
            playbackRate: sa(Math.max(.5 * mD, Math.min(1.5 * mD, vD)))
          }
        }({
          targetS: ED,
          currentS: aD.currentTime,
          playing: kD,
          speed: mD,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === TD.kind) {
          const ED = this.seekLatencyS * mD,
            vD = cD ? kD ? Math.min(ED, na(mD) / 2) : ED : 0;
          DD.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, kD && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), aD.currentTime = Math.max(0, TD.mediaTimeS + vD)
        } else "rate" === TD.kind && Math.abs(aD.playbackRate - TD.playbackRate) > .001 && (aD.playbackRate = TD.playbackRate);
        kD && aD.paused && aD.currentTime < aD.duration ? (aD.playbackRate = sa(mD), aD.play().catch((DD => {
          console.warn("Replay video refused to play.", DD)
        }))) : kD || aD.paused || aD.pause()
      }
      getSlot(DD) {
        const ED = this.slots.get(DD.sequence);
        if (void 0 !== ED) return ED;
        const aD = "parts" in DD ? this.blobs.get(DD.sequence, DD.parts) : null,
          cD = null === aD ? this.segmentUrls.get(DD.sequence) : null;
        if ("pending" === cD) return null;
        if ("failed" === cD) return this.failed.has(DD.sequence) || (console.error(`Replay video segment ${DD.sequence} has no URLs to load.`), this.markFailed(DD)), null;
        const mD = document.createElement("video");
        mD.className = "brv-video", mD.muted = !0, mD.playsInline = !0, mD.preload = "auto", mD.disablePictureInPicture = !0;
        const kD = {
          segment: DD,
          video: mD,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== aD ? this.playBlob(kD, aD) : null !== cD && ("url" in cD ? mD.src = cD.url : this.loadParts(kD, cD.partUrls)), mD.addEventListener("seeked", (() => {
          if (null !== kD.seekStartedWallMs) {
            const DD = (this.wallNowMs() - kD.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, DD), kD.seekStartedWallMs = null
          }
        })), mD.addEventListener("loadeddata", (() => {
          this.slots.get(DD.sequence) === kD && this.failed.delete(DD.sequence)
        })), mD.addEventListener("error", (() => {
          this.slots.get(DD.sequence) === kD && (console.error(`Replay video segment ${DD.sequence} failed to load.`, mD.error), this.markFailed(DD))
        })), this.watchFrames(kD), this.element.appendChild(mD), this.slots.set(DD.sequence, kD), kD
      }
      loadParts(DD, ED) {
        this.blobs.load(DD.segment.sequence, ED, DD.abort.signal).then((ED => {
          if (this.slots.get(DD.segment.sequence) === DD) return null === ED ? (console.error(`Replay video segment ${DD.segment.sequence} has no playable parts.`), void this.markFailed(DD.segment)) : void this.playBlob(DD, ED)
        }), (ED => {
          this.slots.get(DD.segment.sequence) === DD && (console.error(`Replay video segment ${DD.segment.sequence} failed to load.`, ED), this.markFailed(DD.segment))
        }))
      }
      playBlob(DD, ED) {
        DD.objectUrl = URL.createObjectURL(ED), DD.video.src = DD.objectUrl
      }
      markFailed(DD) {
        this.failed.add(DD.sequence), this.onLoadFailed()
      }
      showStill(DD) {
        const ED = null !== DD && DD.url !== this.failedStillUrl ? DD : null;
        null !== ED && this.stillImage.getAttribute("src") !== ED.url && (this.stillImage.src = ED.url);
        const aD = null !== ED && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        aD !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", aD), this.stillShown = aD)
      }
      show(DD) {
        var ED;
        this.shown !== DD && (null === (ED = this.shown) || void 0 === ED || ED.video.classList.remove("brv-video-shown"), null === DD || void 0 === DD || DD.video.classList.add("brv-video-shown"), this.shown = DD)
      }
      evictExcept(DD) {
        for (const [ED, aD] of this.slots) DD.includes(aD.segment) || (this.release(aD), this.slots.delete(ED))
      }
      release(DD) {
        this.shown === DD && (this.shown = null), DD.abort.abort(), DD.video.pause(), DD.video.removeAttribute("src"), DD.video.load(), DD.video.remove(), null !== DD.objectUrl && URL.revokeObjectURL(DD.objectUrl)
      }
      watchFrames(DD) {
        const {
          video: ED
        } = DD;
        if ("function" !== typeof ED.requestVideoFrameCallback) return;
        const aD = (cD, mD) => {
          if (!this.slots.has(DD.segment.sequence)) return;
          const kD = ED.ownerDocument.defaultView,
            TD = null === kD ? 0 : kD.performance.timeOrigin - performance.timeOrigin,
            vD = va(DD.segment, this.clock.timeAtWall(mD.expectedDisplayTime + TD)),
            nD = this.lastPresented,
            sD = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== nD && nD.slot === DD && sD && this.clock.playing && mD.mediaTime > nD.mediaTimeS) {
            const DD = Math.abs(function(DD, ED, aD) {
              return aD < DD ? 1e3 * (aD - DD) : 1e3 * Math.max(0, aD - ED)
            }(nD.mediaTimeS, mD.mediaTime, nD.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += DD, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, DD), DD <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: DD,
            mediaTimeS: mD.mediaTime,
            clockMediaTimeS: vD
          }, ED.requestVideoFrameCallback(aD)
        };
        ED.requestVideoFrameCallback(aD)
      }
    }
    const ua = 1 / 30,
      ya = ["#noa-canvas", "#noa-container"];
    class Sa {
      constructor(DD, ED) {
        var aD, cD, mD, kD, TD, vD, nD, sD;
        let ID = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.My = () => {
          this.frame = requestAnimationFrame(this.My);
          const DD = performance.now();
          this.applySkips();
          const ED = this.clock.timeMs();
          this.annotations.update(ED, this.clock.speed), this.videoLayer.update(ED), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ED)) : this.domLayer.update(ED, this.clock.playing, DD);
          const aD = this.getState();
          (null === this.lastState || function(DD, ED) {
            return Object.keys(DD).some((aD => "positionMs" === aD ? Math.floor(DD.positionMs / 1e3) !== Math.floor(ED.positionMs / 1e3) : DD[aD] !== ED[aD]))
          }(aD, this.lastState)) && this.emitState(aD)
        };
        const uD = () => performance.now();
        this.lowFps = null !== (aD = ID.lowFps) && void 0 !== aD ? aD : 25;
        const yD = new iD(ED.domEvents);
        this.timeline = new RD(ED.windows.length > 0 ? ED.windows : [oD(ED, yD)]), this.chapters = [...ED.chapters].sort(((DD, ED) => DD.startMs - ED.startMs)), this.annotations = new uE(ED, yD, this.timeline, {
          inactivityThresholdMs: null !== (cD = ID.inactivityThresholdMs) && void 0 !== cD ? cD : 1e4,
          loadTelemetryChunk: null !== (mD = ID.loadTelemetryChunk) && void 0 !== mD ? mD : null,
          telemetryUrls: null !== (kD = ID.telemetryUrls) && void 0 !== kD ? kD : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new cE(null !== (TD = ID.refreshUrls) && void 0 !== TD ? TD : null, (DD => {
          this.videoLayer.replaceSegments(XD(DD.videoSegments), DD.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(DD.telemetryChunks)
        })), this.clock = new LD(this.timeline.startMs, uD), this.stage = new OE(DD, (() => {
          var DD;
          null === (DD = this.domLayer) || void 0 === DD || DD.invalidateCanvasRect()
        })), this.videoLayer = new Ia(XD(ED.videoSegments), ED.still, this.clock, ua, uD, null !== (vD = ID.segmentUrls) && void 0 !== vD ? vD : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = gE.create(this.stage.element, ED.domEvents, ED.recordedPointer, yD, null !== (nD = ID.canvasSelectors) && void 0 !== nD ? nD : ya, null !== (sD = ID.resourceHosts) && void 0 !== sD ? sD : [], this.videoLayer, (DD => {
          this.stage.setViewport(DD)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.My()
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
      subscribe(DD) {
        return this.listeners.add(DD), DD(this.getState()), () => {
          this.listeners.delete(DD)
        }
      }
      getState() {
        const DD = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(DD),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(DD),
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
      seekToPosition(DD) {
        this.seekToTime(this.timeline.toTime(DD))
      }
      seekBy(DD) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + DD)
      }
      stepFrame(DD) {
        this.clock.pause(), this.seekBy(DD * ua * 1e3)
      }
      setSpeed(DD) {
        var ED;
        this.clock.setSpeed(DD), null === (ED = this.domLayer) || void 0 === ED || ED.setSpeed(DD), this.emit()
      }
      setSkipInactive(DD) {
        this.skipInactive = DD, this.emit()
      }
      goToChapter(DD) {
        const ED = this.clock.timeMs(),
          aD = 1 === DD ? this.chapters.find((DD => DD.startMs > ED + 500)) : this.chapters.findLast((DD => DD.startMs < ED - 2e3));
        void 0 !== aD && this.seekToTime(aD.startMs)
      }
      destroy() {
        var DD;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (DD = this.domLayer) || void 0 === DD || DD.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(DD) {
        return this.annotations.isHiddenAt(DD) ? "tabHidden" : this.videoLayer.failedAt(DD) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(DD) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var DD;
        if (!this.clock.playing) return;
        const ED = this.clock.timeMs(),
          aD = this.timeline.nextPlayableTime(ED);
        if (null === aD) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const cD = this.skipInactive ? this.annotations.inactiveRanges.find((DD => aD >= DD.startMs && aD < DD.endMs - 500)) : void 0,
          mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.endMs) && void 0 !== DD ? DD : aD;
        mD !== ED && this.seekToTime(mD)
      }
      seekToTime(DD) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, DD))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var DD;
        null === (DD = this.domLayer) || void 0 === DD || DD.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(DD) {
        this.lastState = DD;
        for (const ED of this.listeners) ED(DD)
      }
    }
    const Ca = 2500,
      Fa = 5;

    function ja(DD) {
      let {
        label: ED,
        held: aD,
        wide: cD = !1
      } = DD;
      return (0, jD.jsx)("span", {
        className: `brv-key${aD?" brv-key-held":""}${cD?" brv-key-wide":""}`,
        children: ED
      })
    }
    const Va = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function ea(DD) {
      const [ED, aD] = (0, cD.useState)({
        bits: 0,
        presses: []
      });
      return (0, cD.useEffect)((() => {
        let ED = 0,
          cD = "";
        const mD = () => {
          ED = requestAnimationFrame(mD);
          const kD = DD.timeline.toTime(DD.getPositionMs()),
            {
              actions: TD,
              keys: vD
            } = DD.input,
            yD = function(DD, ED) {
              const aD = sD(DD, ED);
              return aD < 0 ? 0 : DD[aD].bits
            }(TD, kD),
            SD = function(DD, ED, aD, cD) {
              const mD = Math.floor(ED / aD) * aD,
                kD = new Map;
              for (let TD = sD(DD, mD + aD); TD >= 0 && DD[TD].atMs >= mD; TD--) {
                const ED = DD[TD];
                if (!ED.down || !ED.inPlay || ED.atMs === mD + aD) continue;
                const cD = {
                    code: ED.code,
                    unbound: nD(ED)
                  },
                  vD = ID(cD),
                  sD = kD.get(vD);
                void 0 === sD ? kD.set(vD, {
                  key: cD,
                  presses: 1
                }) : sD.presses++
              }
              return [...kD].sort(((DD, ED) => uD([DD[0], DD[1].presses], [ED[0], ED[1].presses]))).slice(0, cD).map((DD => {
                let [, {
                  key: ED
                }] = DD;
                return ED
              }))
            }(vD, kD, Ca, Fa),
            CD = `${yD};${SD.map((DD=>ID(DD))).join(",")}`;
          CD !== cD && (cD = CD, aD({
            bits: yD,
            presses: SD
          }))
        };
        return mD(), () => {
          cancelAnimationFrame(ED)
        }
      }), [DD]), ED
    }

    function ba(DD) {
      let {
        controller: ED,
        labels: aD
      } = DD;
      const {
        bits: cD,
        presses: mD
      } = ea(ED), kD = DD => function(DD, ED) {
        return 0 !== (DD & 1 << TD.indexOf(ED))
      }(cD, DD);
      return (0, jD.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, jD.jsx)("div", {
          className: "brv-input-slot",
          children: mD.map((DD => {
            const ED = SD(DD.code);
            return (0, jD.jsx)("span", {
              className: DD.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: DD.unbound ? aD.unboundKey(ED) : ED
            }, ID(DD))
          }))
        }), (0, jD.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, jD.jsxs)("div", {
            className: "brv-keys",
            children: [(0, jD.jsx)("div", {
              className: "brv-keys-row",
              children: (0, jD.jsx)(ja, {
                label: "W",
                held: kD("forward")
              })
            }), (0, jD.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, jD.jsx)(ja, {
                label: "A",
                held: kD("left")
              }), (0, jD.jsx)(ja, {
                label: "S",
                held: kD("backward")
              }), (0, jD.jsx)(ja, {
                label: "D",
                held: kD("right")
              })]
            }), (0, jD.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, jD.jsx)(ja, {
                label: "Shift",
                held: kD("sprint")
              }), (0, jD.jsx)(ja, {
                label: "Ctrl",
                held: kD("crouch")
              }), (0, jD.jsx)(ja, {
                label: "Space",
                held: kD("jump"),
                wide: !0
              })]
            })]
          }), (0, jD.jsx)("div", {
            className: "brv-mouse",
            children: Va.map((DD => {
              let {
                action: ED,
                className: aD
              } = DD;
              return (0, jD.jsx)("span", {
                className: `${aD}${kD(ED)?" brv-key-held":""}`
              }, ED)
            }))
          })]
        })]
      })
    }
    const Wa = {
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
      fps: DD => `${DD} FPS`,
      keys: "Keys",
      unboundKey: DD => `${DD} does nothing here`,
      unboundKeys: DD => `${DD} did nothing`
    };

    function wa(DD) {
      let {
        path: ED
      } = DD;
      return (0, jD.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, jD.jsx)("path", {
          d: ED
        })
      })
    }
    const Ma = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function Aa(DD) {
      let {
        label: ED,
        onClick: aD,
        children: cD
      } = DD;
      return (0, jD.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ED,
        "aria-label": ED,
        onClick: aD,
        children: cD
      })
    }

    function Pa(DD) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === DD ? document.exitFullscreen() : DD.requestFullscreen()).catch((DD => {
        console.warn("Couldn't toggle fullscreen.", DD)
      }))
    }

    function Na(DD) {
      let {
        data: ED,
        className: aD,
        autoPlay: mD = !1,
        options: kD,
        labels: TD = Wa,
        onController: vD
      } = DD;
      const nD = (0, cD.useRef)(null),
        sD = (0, cD.useRef)(null),
        ID = (0, cD.useRef)(kD);
      ID.current = kD;
      const uD = (0, cD.useRef)(mD);
      uD.current = mD;
      const yD = (0, cD.useRef)(vD);
      yD.current = vD;
      const [SD, CD] = (0, cD.useState)(null), [FD, VD] = (0, cD.useState)(null), [bD, WD] = (0, cD.useState)(!0), wD = () => {
        WD((DD => !DD))
      };
      (0, cD.useEffect)((() => {
        var DD;
        ! function(DD) {
          if (null !== DD.getElementById(YE)) return;
          const ED = DD.createElement("style");
          ED.id = YE, ED.textContent = pE, DD.head.appendChild(ED)
        }(document);
        const aD = new Sa(nD.current, ED, ID.current),
          cD = aD.subscribe(VD);
        return CD(aD), null === (DD = yD.current) || void 0 === DD || DD.call(yD, aD), uD.current && aD.play(), sD.current.focus({
          preventScroll: !0
        }), () => {
          var DD;
          cD(), aD.destroy(), null === (DD = yD.current) || void 0 === DD || DD.call(yD, null)
        }
      }), [ED]);
      const AD = null !== SD && SD.input.inputRecorded,
        PD = null === SD || null === FD ? void 0 : SD.chapters.findLast((DD => SD.timeline.toPosition(DD.startMs) <= FD.positionMs));
      return (0, jD.jsxs)("div", {
        ref: sD,
        className: void 0 === aD ? "brv-player" : `brv-player ${aD}`,
        tabIndex: 0,
        onKeyDown: DD => {
          if (DD.target instanceof HTMLSelectElement) return;
          if (" " === DD.key && DD.target !== DD.currentTarget && DD.target instanceof HTMLButtonElement) return;
          const ED = function(DD) {
            let {
              key: ED,
              shiftKey: aD,
              ctrlKey: cD,
              metaKey: mD,
              altKey: kD
            } = DD;
            if (cD || mD || kD) return null;
            const TD = Number(ED) - 1;
            if (/^[1-9]$/.test(ED) && TD < qD.length) return {
              type: "setSpeed",
              speed: qD[TD]
            };
            switch (ED.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: aD ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: aD ? 1e3 : 5e3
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
                  type: "chapter", direction: aD ? -1 : 1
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
          }(DD);
          null !== ED && null !== SD && null !== FD && (DD.preventDefault(), function(DD, ED, aD, cD) {
            switch (ED.type) {
              case "togglePlay":
                DD.togglePlay();
                break;
              case "seekBy":
                DD.seekBy(ED.deltaMs);
                break;
              case "stepFrame":
                DD.stepFrame(ED.direction);
                break;
              case "setSpeed":
                DD.setSpeed(ED.speed);
                break;
              case "chapter":
                DD.goToChapter(ED.direction);
                break;
              case "toggleSkipInactive":
                DD.setSkipInactive(!aD.skipInactive);
                break;
              case "toggleFullscreen":
                Pa(cD.root);
                break;
              case "toggleKeys":
                cD.toggleKeys()
            }
          }(SD, ED, FD, {
            root: DD.currentTarget,
            toggleKeys: wD
          }))
        },
        children: [(0, jD.jsxs)("div", {
          ref: nD,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === SD || void 0 === SD || SD.togglePlay()
          },
          children: [null !== FD && null !== FD.notice && (0, jD.jsx)("div", {
            className: "brv-overlay",
            children: TD[FD.notice]
          }), null !== SD && bD && AD && (0, jD.jsx)(ba, {
            controller: SD,
            labels: TD
          })]
        }), null !== SD && null !== FD && (0, jD.jsxs)(jD.Fragment, {
          children: [(0, jD.jsx)(MD, {
            controller: SD,
            frames: SD.frames,
            input: SD.input,
            markers: SD.markers,
            inactiveRanges: SD.inactiveRanges,
            videoGaps: SD.videoGaps,
            labels: TD
          }), SD.chapters.length > 1 && (0, jD.jsx)("div", {
            className: "brv-chapters",
            children: SD.chapters.map((DD => (0, jD.jsxs)("button", {
              type: "button",
              className: DD === PD ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                SD.seekToPosition(SD.timeline.toPosition(DD.startMs))
              },
              children: [DD.label, " \xb7 ", eD(DD.endMs - DD.startMs)]
            }, DD.startMs)))
          }), (0, jD.jsxs)("div", {
            className: "brv-controls",
            children: [(0, jD.jsx)(Aa, {
              label: FD.playing ? TD.pause : TD.play,
              onClick: () => {
                SD.togglePlay()
              },
              children: (0, jD.jsx)(wa, {
                path: FD.playing ? Ma.pause : Ma.play
              })
            }), (0, jD.jsxs)("span", {
              className: "brv-time",
              children: [eD(FD.positionMs), " / ", eD(FD.durationMs)]
            }), (0, jD.jsx)("select", {
              className: "brv-speed",
              value: FD.speed,
              title: `${TD.speed} (1-${qD.length})`,
              "aria-label": TD.speed,
              onChange: DD => {
                SD.setSpeed(Number(DD.target.value))
              },
              children: qD.map((DD => (0, jD.jsxs)("option", {
                value: DD,
                children: [DD, "x"]
              }, DD)))
            }), (0, jD.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": FD.skipInactive,
              title: `${TD.skipInactive} (S)`,
              onClick: () => {
                SD.setSkipInactive(!FD.skipInactive)
              },
              children: [(0, jD.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), TD.skipInactive]
            }), AD && (0, jD.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": bD,
              title: `${TD.keys} (I)`,
              onClick: wD,
              children: [(0, jD.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), TD.keys]
            }), document.fullscreenEnabled && (0, jD.jsx)(Aa, {
              label: TD.fullscreen,
              onClick: () => {
                Pa(sD.current)
              },
              children: (0, jD.jsx)(wa, {
                path: Ma.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var Ga = aD(8845);
    const ta = ["bloxd.io", window.location.hostname];

    function Ka(DD) {
      let {
        gameAnalyticsId: ED,
        recordingId: aD,
        userContext: mD,
        autoPlay: kD
      } = DD;
      const {
        t: TD
      } = (0, PD.H)(), [vD, nD] = (0, cD.useState)({
        status: "loading"
      }), [sD, ID] = (0, cD.useState)(0), uD = (0, cD.useMemo)((() => function(DD) {
        return {
          play: DD("studio:replayPlay"),
          pause: DD("studio:replayPause"),
          speed: DD("studio:replaySpeed"),
          skipInactive: DD("studio:replaySkipIdle"),
          fullscreen: DD("studio:replayFullscreen"),
          tabHidden: DD("studio:replayTabHidden"),
          videoFailed: DD("studio:replayVideoFailed"),
          nothingToShow: DD("studio:replayNothingToShow"),
          videoGap: DD("studio:replayVideoGap"),
          error: DD("general:error"),
          graphicsCrash: DD("studio:replayMarkerGraphicsCrash"),
          death: DD("studio:replayMarkerDeath"),
          fps: ED => DD("studio:replayFps", {
            fps: ED
          }),
          keys: DD("studio:replayKeys"),
          unboundKey: ED => DD("studio:replayUnboundKey", {
            key: ED
          }),
          unboundKeys: ED => DD("studio:replayUnboundKeys", {
            keys: ED
          })
        }
      }(TD)), [TD]), yD = (0, cD.useMemo)((() => ({
        resourceHosts: ta,
        loadTelemetryChunk: HD.x,
        refreshUrls: async () => (0, HD.r)(await Ga.c.getReplay(mD, ED, aD)),
        segmentUrls: {
          load: async DD => (await Ga.c.getReplaySegmentUrls(mD, ED, aD, DD, [])).videoSegments,
          maxSequences: rD.c
        },
        telemetryUrls: {
          load: async DD => (await Ga.c.getReplaySegmentUrls(mD, ED, aD, [], DD)).telemetrySegments,
          maxSequences: rD.h
        }
      })), [ED, aD]);
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return nD({
          status: "loading"
        }), (0, HD.B)({
          getReplay: () => Ga.c.getReplay(mD, ED, aD),
          loadDomEvents: HD.w,
          onPreparing: () => {
            nD({
              status: "preparing"
            })
          },
          wait: DD => new Promise((ED => {
            setTimeout(ED, DD)
          })),
          isCancelled: () => DD
        }).then((ED => {
          if (!DD && null !== ED) {
            const DD = (0, HD.v)(ED.replay, ED.domEvents, (DD => TD("studio:replayVisit", {
              number: DD
            })));
            nD({
              status: "loaded",
              value: DD
            })
          }
        })).catch((ED => {
          console.error("Failed to load studio replay", ED), DD || nD({
            status: "error",
            message: (0, HD.m)(ED, TD("studio:replayLoadFailed"))
          })
        })), () => {
          DD = !0
        }
      }), [ED, aD, sD]), "loading" === vD.status ? (0, jD.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, jD.jsx)(GD.c, {})
      }) : "preparing" === vD.status ? (0, jD.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, jD.jsx)(GD.c, {}), TD("studio:replayPreparing")]
      }) : "error" === vD.status ? (0, jD.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [vD.message, (0, jD.jsx)(tD.Y, {
          onClick: () => {
            ID((DD => DD + 1))
          },
          children: TD("general:tryAgain")
        })]
      }) : (0, jD.jsx)(Na, {
        className: "StudioReplayPlayer",
        data: vD.value,
        labels: uD,
        options: yD,
        autoPlay: kD || sD > 0
      })
    }

    function Ha(DD) {
      let {
        onPlay: ED
      } = DD;
      const {
        t: aD
      } = (0, PD.H)();
      return (0, jD.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": aD("general:play"),
        onClick: ED,
        children: (0, jD.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, jD.jsx)(KD.e, {
            name: "play"
          })
        })
      })
    }
    var Qa = aD(1583);
    const ra = HD.O.replay,
      qa = HD.O.filters,
      Ba = HD.O.endedAt,
      Ja = {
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
      Ra = {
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

    function Xa(DD) {
      let {
        item: ED,
        selected: aD,
        onSelect: cD
      } = DD;
      const {
        t: mD
      } = (0, PD.H)(), TD = (0, HD.o)(ED);
      return (0, jD.jsxs)("button", {
        type: "button",
        className: kD()("StudioReplayListItem", {
          StudioReplayListItemSelected: aD
        }),
        onClick: cD,
        children: [(0, jD.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, jD.jsx)("span", {
            children: (0, HD.j)(ED.startedAtMs)
          }), (0, jD.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: eD(ED.inGameDurationMs)
          })]
        }), TD.length > 0 && (0, jD.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: TD.map((DD => (0, jD.jsx)("span", {
            className: kD()("StudioReplayTag", `StudioReplayTag-${DD}`),
            children: mD(Ra[DD])
          }, DD)))
        })]
      })
    }

    function oa(DD) {
      let {
        gameAnalyticsId: ED,
        userContext: aD,
        availability: cD
      } = DD;
      const {
        t: mD
      } = (0, PD.H)();
      return "on" === cD ? (0, jD.jsx)(La, {
        gameAnalyticsId: ED,
        userContext: aD
      }) : "failed" === cD ? (0, jD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, jD.jsx)(KD.e, {
          name: "face-dizzy"
        }), mD("studio:replaysStartFailed"), (0, jD.jsx)(tD.Y, {
          onClick: () => {
            AD.e.startNow()
          },
          children: mD("general:tryAgain")
        })]
      }) : (0, jD.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, jD.jsx)(GD.c, {})
      })
    }

    function La(DD) {
      var ED, aD;
      let {
        gameAnalyticsId: mD,
        userContext: TD
      } = DD;
      const {
        t: vD
      } = (0, PD.H)(), nD = function(DD, ED) {
        const {
          t: aD
        } = (0, PD.H)(), [mD, kD] = (0, cD.useState)({
          status: "loading"
        });
        return (0, cD.useEffect)((() => {
          let cD = !1;
          return kD({
            status: "loading"
          }), Ga.c.listReplays(ED, DD).then((DD => {
            cD || kD({
              status: "loaded",
              value: DD
            })
          })).catch((DD => {
            console.error("Failed to list studio replays", DD), cD || kD({
              status: "error",
              message: (0, HD.m)(DD, aD("studio:replaysLoadFailed"))
            })
          })), () => {
            cD = !0
          }
        }), [DD]), mD
      }(mD, TD), [sD, ID] = (0, ND.m)(), uD = (0, HD.H)(sD.get(qa)), yD = (0, HD.D)(sD.get(Ba)), SD = sD.get(ra), CD = "loaded" === nD.status ? (0, HD.c)(nD.value.recordings, uD, yD) : [], FD = "loaded" === nD.status ? (0, HD.R)(nD.value.recordings, CD, SD) : [], VD = null !== (ED = null !== SD && void 0 !== SD ? SD : null === (aD = FD[0]) || void 0 === aD ? void 0 : aD.recordingId) && void 0 !== ED ? ED : null, [eD, bD] = (0, cD.useState)(SD), [WD, wD] = (0, cD.useState)(!1), MD = (0, cD.useRef)(null), AD = (0, cD.useRef)(null !== SD), rD = (0, cD.useRef)(null);

      function qD(DD) {
        DD === eD && DD === VD || (rD.current = null, AD.current = !0, wD(!0), bD(DD), ID((ED => {
          (0, ND.i)(ED, ra, DD)
        }), {
          push: !0
        }))
      }

      function BD(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        VD !== eD && (rD.current = VD), ID((aD => {
          (0, ND.i)(aD, ra, VD), (0, ND.i)(aD, qa, (0, HD.i)(DD)), ED && (0, ND.i)(aD, Ba, null)
        }))
      }
      if ((0, cD.useEffect)((() => {
          null !== SD && SD !== rD.current && bD(SD)
        }), [SD]), (0, cD.useEffect)((() => {
          AD.current && null !== MD.current && (AD.current = !1, MD.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [eD, nD.status]), "loading" === nD.status) return (0, jD.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, jD.jsx)(GD.c, {})
      });
      if ("error" === nD.status) return (0, jD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, jD.jsx)(KD.e, {
          name: "face-dizzy"
        }), nD.message]
      });
      const {
        recordings: JD,
        dailyQuota: RD
      } = nD.value;
      if (0 === JD.length) return (0, jD.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, jD.jsx)(KD.e, {
          name: "video"
        }), vD(0 === RD ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const XD = HD.K.filter((DD => JD.some((ED => (0, HD.C)(ED, DD))))),
        oD = VD !== eD;
      return (0, jD.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, jD.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== yD && (0, jD.jsxs)(tD.Y, {
            active: !0,
            onClick: () => {
              BD(uD, !0)
            },
            children: [vD("studio:replaysFilterEndedAt", {
              minutes: (0, QD.A)(yD.minute, yD.orLonger ? yD.minute : 1 / 0)
            }), (0, jD.jsx)(KD.e, {
              name: "xmark"
            })]
          }), XD.map((DD => (0, jD.jsx)(tD.Y, {
            active: uD.includes(DD),
            onClick: () => {
              ! function(DD) {
                BD(uD.includes(DD) ? uD.filter((ED => ED !== DD)) : [...uD, DD])
              }(DD)
            },
            children: vD(Ja[DD])
          }, DD))), RD > 0 && (0, jD.jsx)("span", {
            className: "StudioReplaysQuota",
            children: vD("studio:replaysQuota", {
              count: RD
            })
          })]
        }), (0, jD.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, jD.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === CD.length && (0, jD.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [vD("studio:replaysNoMatch"), (0, jD.jsx)(tD.Y, {
                onClick: () => {
                  BD([], !0)
                },
                children: vD("studio:replaysClearFilters")
              })]
            }), FD.map((DD => (0, jD.jsx)(Xa, {
              item: DD,
              selected: DD.recordingId === VD,
              onSelect: () => {
                qD(DD.recordingId)
              }
            }, DD.recordingId)))]
          }), null !== VD && (0, jD.jsxs)(Qa.c, {
            level: 2,
            surface: "page",
            ref: MD,
            className: kD()("StudioReplayViewer", {
              StudioReplayViewerWaiting: oD
            }),
            children: [!oD && (0, jD.jsx)(Ka, {
              gameAnalyticsId: mD,
              recordingId: VD,
              userContext: TD,
              autoPlay: WD
            }, VD), oD && (0, jD.jsx)(Ha, {
              onPlay: () => {
                qD(VD)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);