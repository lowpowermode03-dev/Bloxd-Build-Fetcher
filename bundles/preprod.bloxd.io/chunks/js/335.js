export const id = 335;
export const ids = [335];
export const modules = {
  43882: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => bG
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk);
    const xk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Hk = 3e3;

    function Jk(kk) {
      return kk.down && kk.inPlay && !kk.bound
    }

    function dk(kk, mk) {
      let Gk = 0,
        Qk = kk.length;
      for (; Gk < Qk;) {
        const hk = Gk + Qk >> 1;
        kk[hk].atMs <= mk ? Gk = hk + 1 : Qk = hk
      }
      return Gk - 1
    }

    function Zk(kk) {
      let {
        code: mk,
        unbound: Gk
      } = kk;
      return `${mk}:${Gk}`
    }

    function jk(kk, mk) {
      return mk[1] - kk[1] || (kk[0] < mk[0] ? -1 : 1)
    }
    const Mk = {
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

    function nk(kk) {
      var mk;
      const Gk = Mk[kk];
      if (void 0 !== Gk) return Gk;
      const Qk = null !== (mk = /^(?:Key|Digit)(.)$/.exec(kk)) && void 0 !== mk ? mk : /^Numpad(.+)$/.exec(kk);
      return null !== Qk ? kk.startsWith("Numpad") ? `Num ${Qk[1]}` : Qk[1] : kk
    }
    const ek = 250,
      Xk = 60;
    var Uk = Gk(1322);
    const gk = 6;

    function lk(kk) {
      const mk = Math.max(0, Math.floor(kk / 1e3)),
        Gk = Math.floor(mk / 3600),
        Qk = Math.floor(mk % 3600 / 60),
        hk = String(mk % 60).padStart(2, "0");
      return Gk > 0 ? `${Gk}:${String(Qk).padStart(2,"0")}:${hk}` : `${Qk}:${hk}`
    }

    function pk(kk, mk) {
      return getComputedStyle(kk).getPropertyValue(mk).trim()
    }

    function qk(kk, mk) {
      switch (kk.kind) {
        case "note":
          return kk.label;
        case "hidden":
          return mk.tabHidden;
        default:
          return mk[kk.kind]
      }
    }

    function Ck(kk) {
      let {
        draw: mk,
        className: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        const kk = hk.current,
          Gk = kk.getContext("2d");
        if (null === mk || null === Gk) return;
        const {
          clientWidth: Qk,
          clientHeight: ck
        } = kk, xk = window.devicePixelRatio;
        kk.width = Math.round(Qk * xk), kk.height = Math.round(ck * xk), Gk.setTransform(xk, 0, 0, xk, 0, 0), mk(Gk, Qk, ck, kk)
      }), [mk]), (0, Uk.jsx)("canvas", {
        ref: hk,
        className: Gk
      })
    }

    function Rk(kk) {
      let {
        controller: mk,
        frames: Gk,
        input: hk,
        markers: ck,
        inactiveRanges: xk,
        videoGaps: dk,
        labels: Zk
      } = kk;
      const {
        timeline: Mk
      } = mk, Rk = (0, Qk.useRef)(null), [Pk, Lk] = (0, Qk.useState)(0), [ik, Ik] = (0, Qk.useState)(null), Tk = (0, Qk.useRef)(null), vk = Math.max(1, Mk.durationMs);
      ! function(kk, mk, Gk) {
        (0, Qk.useEffect)((() => {
          let Qk = 0,
            hk = NaN;
          const ck = () => {
            var xk;
            Qk = requestAnimationFrame(ck);
            const Hk = (null !== (xk = mk.current) && void 0 !== xk ? xk : kk.getPositionMs()) / Math.max(1, kk.timeline.durationMs) * 100;
            Hk !== hk && (hk = Hk, Gk.current.style.setProperty("--brv-position", `${Hk}%`))
          };
          return ck(), () => {
            cancelAnimationFrame(Qk)
          }
        }), [kk])
      }(mk, Tk, Rk), (0, Qk.useEffect)((() => {
        const kk = Rk.current,
          mk = new ResizeObserver((() => {
            Lk(kk.clientWidth)
          }));
        return mk.observe(kk), () => {
          mk.disconnect()
        }
      }), []);
      const Sk = (0, Qk.useMemo)((() => 0 === Pk ? null : function(kk, mk, Gk) {
          const Qk = Math.max(1, Math.min(Gk, Math.floor(mk.durationMs / ek))),
            hk = mk.durationMs / Qk,
            ck = new Array(Qk).fill(0);
          for (const xk of kk) mk.contains(xk.atMs) && ck[Math.min(Qk - 1, Math.floor(mk.toPosition(xk.atMs) / hk))]++;
          return {
            bucketMs: hk,
            fps: ck.map((kk => 0 === kk ? null : 1e3 * kk / hk))
          }
        }(Gk, Mk, Math.round(Pk))), [Gk, Mk, Pk]),
        uk = mk.lowFps,
        Dk = (0, Qk.useMemo)((() => null === Sk ? null : (kk, mk, Gk, Qk) => {
          ! function(kk, mk, Gk, Qk, hk, ck) {
            kk.clearRect(0, 0, Gk, Qk);
            const xk = Gk / mk.fps.length;
            mk.fps.forEach(((mk, Gk) => {
              if (null === mk) return;
              const Hk = Math.max(1, Math.min(mk, Xk) / Xk * Qk);
              kk.fillStyle = mk < hk ? ck.lowFps : ck.fps, kk.fillRect(Gk * xk, Qk - Hk, Math.max(1, xk), Hk)
            }))
          }(kk, Sk, mk, Gk, uk, {
            fps: pk(Qk, "--brv-fps"),
            lowFps: pk(Qk, "--brv-low-fps")
          })
        }), [Sk, uk]),
        ak = (0, Qk.useMemo)((() => {
          if (0 === Pk || !hk.inputRecorded) return null;
          const kk = function(kk, mk, Gk) {
            const Qk = Math.max(1, mk.durationMs) / Gk,
              hk = new Array(Gk).fill(0),
              ck = new Array(Gk).fill(0);
            for (const xk of kk) {
              if (!xk.down || !mk.contains(xk.atMs)) continue;
              const kk = Math.min(Gk - 1, Math.floor(mk.toPosition(xk.atMs) / Qk));
              hk[kk]++, Jk(xk) && ck[kk]++
            }
            return {
              presses: hk,
              unbound: ck
            }
          }(hk.keys, Mk, Math.max(1, Math.round(Pk)));
          return (mk, Gk, Qk, hk) => {
            ! function(kk, mk, Gk, Qk, hk) {
              kk.clearRect(0, 0, Gk, Qk);
              const ck = Gk / mk.presses.length;
              mk.presses.forEach(((Gk, xk) => {
                if (0 === Gk) return;
                const Hk = mk.unbound[xk] > 0;
                kk.globalAlpha = Hk ? 1 : Math.min(1, .35 + .15 * Gk), kk.fillStyle = Hk ? hk.unbound : hk.presses, kk.fillRect(xk * ck, 0, Math.max(Hk ? 2 : 1, ck), Qk)
              })), kk.globalAlpha = 1
            }(mk, kk, Gk, Qk, {
              presses: pk(hk, "--brv-key-press"),
              unbound: pk(hk, "--brv-key-unbound")
            })
          }
        }), [hk, Mk, Pk]),
        wk = (0, Qk.useMemo)((() => function(kk) {
          const mk = [];
          for (const Qk of kk) {
            var Gk;
            if (!Jk(Qk)) continue;
            let kk = mk.at(-1);
            (void 0 === kk || Qk.atMs - kk.endMs > Hk) && (kk = {
              startMs: Qk.atMs,
              endMs: Qk.atMs,
              counts: new Map
            }, mk.push(kk)), kk.endMs = Qk.atMs, kk.counts.set(Qk.code, (null !== (Gk = kk.counts.get(Qk.code)) && void 0 !== Gk ? Gk : 0) + 1)
          }
          return mk.map((kk => {
            let {
              startMs: mk,
              endMs: Gk,
              counts: Qk
            } = kk;
            return {
              startMs: mk,
              endMs: Gk,
              keys: [...Qk].sort(jk)
            }
          }))
        }(hk.keys.filter((kk => Mk.contains(kk.atMs))))), [hk.keys, Mk]),
        Ek = kk => Mk.toPosition(kk) / vk * 100,
        Yk = kk => Ek(kk) / 100 * Pk,
        Ok = kk => {
          const mk = Rk.current.getBoundingClientRect();
          return {
            px: kk - mk.left,
            positionMs: Math.max(0, Math.min(mk.width, kk - mk.left)) / mk.width * vk
          }
        },
        Kk = null === ik || 0 === Pk ? null : {
          px: ik,
          positionMs: Math.max(0, Math.min(Pk, ik)) / Pk * vk
        },
        bk = null === Kk || null === Sk ? null : function(kk, mk) {
          const Gk = Math.max(0, Math.min(kk.fps.length - 1, Math.floor(mk / kk.bucketMs))),
            Qk = kk.fps[Gk];
          return null === Qk ? null : Math.round(Qk)
        }(Sk, Kk.positionMs),
        tk = null !== Kk && dk.some((kk => Kk.px >= Yk(kk.startMs) && Kk.px < Yk(kk.endMs))),
        Bk = null === Kk ? void 0 : ck.find((kk => {
          var mk;
          return Kk.px >= Yk(kk.atMs) - gk && Kk.px <= Yk(null !== (mk = kk.endMs) && void 0 !== mk ? mk : kk.atMs) + gk
        })),
        Nk = null === Kk ? void 0 : wk.find((kk => Kk.px >= Yk(kk.startMs) - gk && Kk.px <= Yk(kk.endMs) + gk));
      return (0, Uk.jsxs)("div", {
        ref: Rk,
        className: hk.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: kk => {
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const mk = Ok(kk.clientX);
          Ik(mk.px), Tk.current = mk.positionMs
        },
        onPointerMove: kk => {
          const mk = Ok(kk.clientX);
          Ik(mk.px), null !== Tk.current && (Tk.current = mk.positionMs)
        },
        onPointerUp: kk => {
          null !== Tk.current && (mk.seekToPosition(Ok(kk.clientX).positionMs), Tk.current = null)
        },
        onPointerCancel: () => {
          Tk.current = null, Ik(null)
        },
        onPointerLeave: () => {
          Ik(null)
        },
        children: [(0, Uk.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Uk.jsx)(Ck, {
            draw: Dk,
            className: "brv-seekbar-canvas"
          }), xk.map((kk => {
            const mk = Ek(kk.startMs);
            return (0, Uk.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${mk}%`,
                width: Ek(kk.endMs) - mk + "%"
              }
            }, kk.startMs)
          })), dk.map((kk => {
            const mk = Ek(kk.startMs);
            return (0, Uk.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${mk}%`,
                width: Ek(kk.endMs) - mk + "%"
              }
            }, kk.startMs)
          })), (0, Uk.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Kk && (0, Uk.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Kk.px
            }
          })]
        }), hk.inputRecorded && (0, Uk.jsx)(Ck, {
          draw: ak,
          className: "brv-seekbar-input"
        }), (0, Uk.jsx)("div", {
          className: "brv-seekbar-markers",
          children: ck.map(((kk, mk) => {
            var Gk;
            const Qk = Ek(kk.atMs),
              hk = void 0 !== kk.endMs;
            return (0, Uk.jsx)("div", {
              className: `brv-marker brv-marker-${kk.kind}${hk?" brv-marker-range":""}`,
              style: {
                left: `${Qk}%`,
                width: hk ? Ek(null !== (Gk = kk.endMs) && void 0 !== Gk ? Gk : kk.atMs) - Qk + "%" : void 0
              }
            }, mk)
          }))
        }), (0, Uk.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Kk && (0, Uk.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Kk.px
          },
          children: [lk(Kk.positionMs), null !== bk && ` \xb7 ${Zk.fps(bk)}`, void 0 !== Bk && ` \xb7 ${qk(Bk,Zk)}`, tk && ` \xb7 ${Zk.videoGap}`, void 0 !== Nk && ` \xb7 ${Zk.unboundKeys((Wk=Nk.keys,Wk.map((kk=>{let[mk,Gk]=kk;return Gk>1?`${nk(mk)} \xd7${Gk}`:nk(mk)})).join(", ")))}`]
        })]
      });
      var Wk
    }
    var Pk = Gk(7239),
      Lk = Gk(1424),
      ik = Gk(6992),
      Ik = Gk(1922),
      Tk = Gk(1913),
      vk = Gk(1807),
      Sk = Gk(9640),
      uk = Gk(8103),
      Dk = Gk(8099);
    const ak = [.5, 1, 2, 4, 8, 16];
    var wk = Gk(43890);

    function Ek(kk) {
      const mk = kk.filter((kk => kk.endMs > kk.startMs)).sort(((kk, mk) => kk.startMs - mk.startMs)),
        Gk = [];
      for (const Qk of mk) {
        const kk = Gk.at(-1);
        void 0 !== kk && Qk.startMs <= kk.endMs ? kk.endMs = Math.max(kk.endMs, Qk.endMs) : Gk.push({
          ...Qk
        })
      }
      return Gk
    }
    class Yk {
      constructor(kk) {
        this.RM = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.RM = Ek(kk), this.positionStarts = [];
        let mk = 0;
        for (const Gk of this.RM) this.positionStarts.push(mk), mk += Gk.endMs - Gk.startMs;
        this.durationMs = mk
      }
      get startMs() {
        var kk, mk;
        return null !== (kk = null === (mk = this.RM[0]) || void 0 === mk ? void 0 : mk.startMs) && void 0 !== kk ? kk : 0
      }
      get endMs() {
        var kk, mk;
        return null !== (kk = null === (mk = this.RM.at(-1)) || void 0 === mk ? void 0 : mk.endMs) && void 0 !== kk ? kk : 0
      }
      toPosition(kk) {
        for (let mk = 0; mk < this.RM.length; mk++) {
          const Gk = this.RM[mk];
          if (kk < Gk.endMs) return this.positionStarts[mk] + Math.max(0, kk - Gk.startMs)
        }
        return this.durationMs
      }
      toTime(kk) {
        const mk = Math.max(0, Math.min(this.durationMs, kk));
        for (let Gk = this.RM.length - 1; Gk >= 0; Gk--)
          if (mk >= this.positionStarts[Gk]) return this.RM[Gk].startMs + (mk - this.positionStarts[Gk]);
        return this.startMs
      }
      contains(kk) {
        return this.RM.some((mk => kk >= mk.startMs && kk < mk.endMs))
      }
      nextPlayableTime(kk) {
        for (const mk of this.RM) {
          if (kk < mk.startMs) return mk.startMs;
          if (kk < mk.endMs) return kk
        }
        return null
      }
    }

    function Ok(kk) {
      return [...kk].sort(((kk, mk) => kk.startMs - mk.startMs))
    }

    function Kk(kk, mk) {
      let Gk = 1 / 0,
        Qk = -1 / 0;
      const hk = kk => {
        Gk = Math.min(Gk, kk), Qk = Math.max(Qk, kk)
      };
      for (const ck of [...kk.videoSegments, ...kk.telemetryChunks]) hk(ck.startMs), hk(ck.endMs);
      for (const ck of kk.domEvents) hk(mk.toEpoch(ck.timestamp));
      return Gk < Qk ? {
        startMs: Gk,
        endMs: Qk
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class bk {
      constructor(kk, mk) {
        this.wallNowMs = mk, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = kk, this.anchorWallMs = mk()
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
      timeAtWall(kk) {
        return this.playingState ? this.anchorTimeMs + (kk - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(kk) {
        this.anchorTimeMs = kk, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(kk) {
        this.reanchor(), this.speedState = kk
      }
      reanchor() {
        const kk = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(kk), this.anchorWallMs = kk
      }
    }
    const tk = "bloxd-clock";
    class Bk {
      constructor(kk) {
        this.samples = void 0, this.samples = [];
        for (const Gk of kk) {
          var mk;
          const kk = Gk.data;
          Gk.type === wk.d.Custom && (null === kk || void 0 === kk ? void 0 : kk.tag) === tk && "number" === typeof(null === (mk = kk.payload) || void 0 === mk ? void 0 : mk.epochMs) && this.samples.push({
            domMs: Gk.timestamp,
            offsetMs: kk.payload.epochMs - Gk.timestamp
          })
        }
        this.samples.sort(((kk, mk) => kk.domMs - mk.domMs))
      }
      toEpoch(kk) {
        return kk + this.offsetAtDom(kk)
      }
      toDom(kk) {
        return kk - this.offsetAtDom(kk)
      }
      offsetAtDom(kk) {
        var mk, Gk;
        let Qk = 0,
          hk = this.samples.length - 1;
        for (; Qk < hk;) {
          const mk = Math.ceil((Qk + hk) / 2);
          this.samples[mk].domMs <= kk ? Qk = mk : hk = mk - 1
        }
        return null !== (mk = null === (Gk = this.samples[Qk]) || void 0 === Gk ? void 0 : Gk.offsetMs) && void 0 !== mk ? mk : 0
      }
    }
    const Nk = new Set([wk.h.MouseMove, wk.h.MouseInteraction, wk.h.Scroll, wk.h.Input, wk.h.TouchMove, wk.h.Drag]),
      Wk = "bloxd-active",
      Vk = "player_death",
      zk = "error",
      Ak = {
        $exception: "error",
        [zk]: "error",
        death: "death",
        [Vk]: "death"
      };

    function yk(kk, mk, Gk) {
      return function(kk, mk) {
        const Gk = [];
        for (const Qk of kk) {
          let kk = Qk.startMs;
          for (const hk of mk) hk.endMs <= kk || hk.startMs >= Qk.endMs || (hk.startMs > kk && Gk.push({
            startMs: kk,
            endMs: hk.startMs
          }), kk = Math.max(kk, hk.endMs));
          kk < Qk.endMs && Gk.push({
            startMs: kk,
            endMs: Qk.endMs
          })
        }
        return Gk
      }(function(kk) {
        const mk = [];
        for (const Gk of kk) {
          const kk = mk.at(-1);
          void 0 !== kk && Gk.atMs - kk.endMs <= 5e3 ? kk.endMs = Gk.atMs : mk.push({
            startMs: Gk.atMs,
            endMs: Gk.atMs
          })
        }
        return mk
      }(kk), Ek([...mk, ...Gk])).filter((kk => kk.endMs - kk.startMs >= 1e3))
    }

    function Fk(kk) {
      var mk, Gk, Qk;
      return kk.type === wk.d.IncrementalSnapshot ? Nk.has(null !== (Gk = null === (Qk = kk.data) || void 0 === Qk ? void 0 : Qk.source) && void 0 !== Gk ? Gk : -1) : kk.type === wk.d.Custom && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.tag) === Wk
    }
    const fk = {
        [wk.k.MouseDown]: "mouse",
        [wk.k.TouchStart]: "touch"
      },
      rk = {
        [wk.k.MouseUp]: "mouse",
        [wk.k.TouchEnd]: "touch",
        [wk.k.TouchCancel]: "touch"
      };

    function sk(kk) {
      var mk, Gk;
      const Qk = kk.data;
      if (kk.type !== wk.d.IncrementalSnapshot || (null === Qk || void 0 === Qk ? void 0 : Qk.source) !== wk.h.MouseInteraction) return null;
      const hk = fk[null !== (mk = Qk.type) && void 0 !== mk ? mk : -1],
        ck = null !== hk && void 0 !== hk ? hk : rk[null !== (Gk = Qk.type) && void 0 !== Gk ? Gk : -1];
      return void 0 === ck ? null : {
        kind: 1 === Qk.pointerType ? "touch" : ck,
        change: void 0 === hk ? -1 : 1
      }
    }

    function km(kk) {
      var mk;
      return kk.type === wk.d.IncrementalSnapshot && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.source) === wk.h.Scroll
    }

    function mm(kk, mk, Gk) {
      const Qk = [],
        hk = {},
        ck = (kk, mk) => {
          const Gk = hk[kk];
          void 0 !== Gk && (Qk.push({
            startMs: Gk.sinceMs,
            endMs: Math.min(mk, Gk.sinceMs + 6e4)
          }), delete hk[kk])
        };
      let xk = 0;
      const Hk = kk => {
        for (; xk < Gk.length && Gk[xk].startMs <= kk; xk++) ck("mouse", Gk[xk].startMs), ck("touch", Gk[xk].startMs)
      };
      for (const Jk of kk) {
        const kk = mk.toEpoch(Jk.timestamp);
        Hk(kk);
        for (const mk of ["mouse", "touch"]) void 0 !== hk[mk] && kk - hk[mk].sinceMs > 6e4 && ck(mk, kk);
        if (km(Jk)) ck("touch", kk);
        else {
          const mk = sk(Jk),
            Gk = null === mk ? void 0 : hk[mk.kind];
          1 === (null === mk || void 0 === mk ? void 0 : mk.change) && void 0 === Gk ? hk[mk.kind] = {
            count: 1,
            sinceMs: kk
          } : null !== mk && void 0 !== Gk && (Gk.count += mk.change, 0 === Gk.count && ck(mk.kind, kk))
        }
        Fk(Jk) && Qk.push({
          startMs: kk,
          endMs: kk
        })
      }
      return Hk(1 / 0), ck("mouse", 1 / 0), ck("touch", 1 / 0), Qk.sort(((kk, mk) => kk.startMs - mk.startMs))
    }

    function Gm(kk, mk) {
      const Gk = [];
      for (const xk of kk)
        if (xk.type === wk.d.Custom) {
          var Qk;
          const kk = null === (Qk = xk.data) || void 0 === Qk ? void 0 : Qk.tag,
            hk = void 0 === kk ? void 0 : Ak[kk];
          void 0 !== hk && Gk.push({
            kind: hk,
            atMs: mk.toEpoch(xk.timestamp)
          })
        } else if (xk.type === wk.d.Plugin) {
        var hk, ck;
        const kk = xk.data;
        "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (hk = kk.payload) || void 0 === hk ? void 0 : hk.level) && "assert" !== (null === (ck = kk.payload) || void 0 === ck ? void 0 : ck.level) || Gk.push({
          kind: "error",
          atMs: mk.toEpoch(xk.timestamp)
        })
      }
      return Gk
    }
    const Qm = 3e6;
    class hm {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qm;
        this.fetchUrls = kk, this.onUrls = mk, this.wallNowMs = Gk, this.refreshableAfterMs = Qk, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Gk()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const kk = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        kk > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), kk) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(kk) {
        this.inFlight = !0;
        const mk = this.wallNowMs();
        this.lastRefreshWallMs = mk;
        let Gk = !1;
        kk().then((kk => {
          this.destroyed || (this.urlsFetchedAtWallMs = mk, this.onUrls(kk))
        })).catch((kk => {
          console.error("Failed to refresh the replay's URLs.", kk), Gk = !0
        })).finally((() => {
          this.inFlight = !1, Gk && this.request()
        }))
      }
    }
    class cm {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qm;
        this.source = kk, this.description = mk, this.wallNowMs = Gk, this.refreshableAfterMs = Qk, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(kk) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const mk = this.wallNowMs();
        for (const Gk of kk) this.entries.set(Gk.sequence, {
          urls: Gk,
          fetchedAtWallMs: mk
        })
      }
      get(kk) {
        const mk = this.getFresh(kk);
        return null !== mk ? mk : null === this.source || this.unavailable.has(kk) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(kk) {
        return null === this.getFresh(kk) && !this.unavailable.has(kk)
      }
      request(kk) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const mk = kk.filter((kk => this.needs(kk)));
        mk.length > 0 && this.fetch(this.source, mk.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(kk) {
        const mk = this.entries.get(kk);
        return void 0 === mk ? null : null === this.source || this.wallNowMs() - mk.fetchedAtWallMs < this.refreshableAfterMs ? mk.urls : null
      }
      fetch(kk, mk) {
        this.inFlight = !0;
        const Gk = this.wallNowMs();
        kk.load(mk).then((kk => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Qk = new Set;
          for (const mk of kk) this.entries.set(mk.sequence, {
            urls: mk,
            fetchedAtWallMs: Gk
          }), Qk.add(mk.sequence);
          for (const Gk of mk) Qk.has(Gk) || (console.warn(`Replay sequence ${Gk} has no ${this.description}.`), this.unavailable.add(Gk))
        })).catch((kk => {
          console.error(`Failed to fetch the replay's ${this.description}.`, kk), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class xm {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          xk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qm;
        this.load = mk, this.onLoaded = Gk, this.onFailed = Qk, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Hm([]), this.hidden = [], this.destroyed = !1, this.chunks = [...kk].sort(((kk, mk) => kk.startMs - mk.startMs)).map((kk => ({
          chunk: kk,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new cm(hk, "telemetry URLs", ck, xk), this.urls.reset(Zm(kk))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((kk => "loaded" === kk.status)).length
      }
      update(kk, mk, Gk) {
        if (null === this.load || this.destroyed) return;
        const Qk = mk.toPosition(kk),
          hk = mk.toTime(Qk - 1e4),
          ck = mk.toTime(Qk + 6e4 * Math.max(1, Gk)),
          xk = mk.toTime(Qk + 12e4 * Math.max(1, Gk)),
          Hk = this.chunks.filter((kk => "idle" === kk.status && kk.chunk.endMs >= hk && kk.chunk.startMs <= xk)).sort(((mk, Gk) => jm(kk, mk.chunk) - jm(kk, Gk.chunk)));
        this.urls.request(Hk.flatMap((kk => {
          var mk;
          let {
            chunk: Gk
          } = kk;
          return null !== (mk = Gk.sequence) && void 0 !== mk ? mk : []
        })));
        for (const Jk of Hk) {
          if (this.loading >= 3) return;
          const kk = Jk.chunk.startMs <= ck ? this.getUrl(Jk.chunk) : null;
          null !== kk && this.startLoad(Jk, kk, this.load)
        }
      }
      replaceUrls(kk) {
        this.urls.reset(Zm(kk));
        for (const mk of this.chunks) {
          const Gk = kk.find((kk => kk.startMs === mk.chunk.startMs && kk.endMs === mk.chunk.endMs));
          void 0 !== Gk && (mk.chunk = Gk, "failed" === mk.status && (mk.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(kk) {
        var mk;
        if (void 0 === kk.sequence) return null !== (mk = kk.url) && void 0 !== mk ? mk : null;
        const Gk = this.urls.get(kk.sequence);
        return "string" === typeof Gk ? null : Gk.url
      }
      startLoad(kk, mk, Gk) {
        kk.status = "loading", kk.attempts++, this.loading++, Gk(mk).then((mk => {
          this.destroyed || (kk.status = "loaded", kk.telemetry = mk, this.merge(), this.onLoaded())
        })).catch((mk => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${kk.chunk.startMs}-${kk.chunk.endMs}.`, mk), kk.status = kk.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const kk = function(kk) {
          const mk = [];
          let Gk = !1;
          for (const Qk of kk) {
            const kk = mk.at(-1);
            if (null === Qk.telemetry) {
              Gk = !1;
              continue
            }
            const hk = Jm(Qk.telemetry, Qk.chunk);
            void 0 !== kk && Gk && Qk.chunk.startMs <= kk.endMs + 1e3 ? (kk.telemetry.push(hk), kk.endMs = Qk.chunk.endMs) : (mk.push({
              telemetry: [hk],
              endMs: Qk.chunk.endMs
            }), Gk = !0)
          }
          return mk.map((kk => ({
            telemetry: dm(Hm(kk.telemetry), kk.endMs),
            endMs: kk.endMs
          })))
        }(this.chunks);
        this.merged = Hm(kk.map((kk => kk.telemetry))), this.hidden = kk.flatMap((kk => function(kk, mk) {
          const Gk = [];
          let Qk = null;
          for (const {
              atMs: hk,
              event: ck
            }
            of kk.events) "hidden" === ck && null === Qk ? Qk = hk : "visible" === ck && null !== Qk && (Gk.push({
            startMs: Qk,
            endMs: hk
          }), Qk = null);
          return null !== Qk && Gk.push({
            startMs: Qk,
            endMs: mk
          }), Ek(Gk)
        }(kk.telemetry, kk.endMs)))
      }
    }

    function Hm(kk) {
      return {
        inputRecorded: kk.some((kk => kk.keys.length > 0)),
        frames: kk.flatMap((kk => kk.frames)),
        states: kk.flatMap((kk => kk.states)),
        events: kk.flatMap((kk => kk.events)),
        actions: kk.flatMap((kk => kk.actions)),
        keys: kk.flatMap((kk => kk.keys))
      }
    }

    function Jm(kk, mk) {
      const {
        actions: Gk
      } = kk;
      return !kk.inputRecorded || Gk.length > 0 && Gk[0].atMs <= mk.startMs + 1 ? kk : {
        ...kk,
        actions: [{
          atMs: mk.startMs,
          bits: 0
        }, ...Gk]
      }
    }

    function dm(kk, mk) {
      const Gk = kk.actions.at(-1);
      return void 0 === Gk || 0 === Gk.bits ? kk : {
        ...kk,
        actions: [...kk.actions, {
          atMs: mk,
          bits: 0
        }]
      }
    }

    function Zm(kk) {
      return kk.flatMap((kk => {
        let {
          sequence: mk,
          url: Gk
        } = kk;
        return void 0 === mk || void 0 === Gk ? [] : [{
          sequence: mk,
          url: Gk
        }]
      }))
    }

    function jm(kk, mk) {
      return kk < mk.startMs ? mk.startMs - kk : kk > mk.endMs ? 2 * (kk - mk.endMs) : 0
    }
    class Mm {
      constructor(kk, mk, Gk, Qk) {
        this.data = kk, this.domClock = mk, this.timeline = Gk, this.options = Qk, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new xm(kk.telemetryChunks, Qk.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Qk.onTelemetryFailed, Qk.telemetryUrls), this.rebuild()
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
      update(kk, mk) {
        this.telemetry.update(kk, this.timeline, mk)
      }
      replaceTelemetryUrls(kk) {
        this.telemetry.replaceUrls(kk)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(kk) {
        return this.telemetry.hiddenRanges.some(nm(kk))
      }
      isVideoGapAt(kk) {
        return this.videoGapRanges.some(nm(kk))
      }
      rebuild() {
        const kk = this.telemetry.telemetry,
          mk = this.telemetry.hiddenRanges;
        var Gk, Qk;
        this.videoGapRanges = yk(kk.frames, this.data.videoSegments, mk), null !== this.activity && (Gk = this.activity.hidden, Qk = mk, Gk.length === Qk.length && Gk.every(((kk, mk) => kk.startMs === Qk[mk].startMs && kk.endMs === Qk[mk].endMs))) || (this.activity = {
          hidden: mk,
          RM: mm(this.data.domEvents, this.domClock, mk)
        }), this.inactiveRangeList = function(kk, mk, Gk, Qk) {
          const hk = [...mk];
          if (kk.length > 0) {
            let mk = Gk.startMs;
            for (const ck of [...kk, {
                startMs: Gk.endMs,
                endMs: Gk.endMs
              }]) {
              const kk = ck.startMs - 1e3;
              kk - mk >= Qk && hk.push({
                startMs: mk,
                endMs: kk
              }), mk = Math.max(mk, ck.endMs)
            }
          }
          return Ek(hk).filter((kk => kk.endMs - kk.startMs >= Qk))
        }(this.activity.RM, mk, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(kk) {
          const {
            timeline: mk
          } = kk;
          return [...Gm(kk.domEvents, kk.domClock), ...kk.telemetry.events.filter((kk => {
            let {
              event: mk
            } = kk;
            return "contextLost" === mk
          })).map((kk => {
            let {
              atMs: mk
            } = kk;
            return {
              kind: "graphicsCrash",
              atMs: mk
            }
          })), ...kk.hidden.map((kk => ({
            kind: "hidden",
            atMs: kk.startMs,
            endMs: kk.endMs
          }))), ...kk.extraMarkers].filter((kk => kk.atMs >= mk.startMs && kk.atMs <= mk.endMs && (mk.contains(kk.atMs) || mk.contains(kk.atMs - 1)))).sort(((kk, mk) => kk.atMs - mk.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: kk,
          extraMarkers: this.data.markers,
          hidden: mk,
          timeline: this.timeline
        })
      }
    }

    function nm(kk) {
      return mk => kk >= mk.startMs && kk < mk.endMs
    }
    class em {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (kk, mk, Gk) => {
            let {
              replayer: Qk
            } = Gk;
            this.record(kk), mk && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Qk)
            })))
          }
        }
      }
      settle(kk) {
        const mk = kk.iframe.contentDocument;
        if (null === mk || void 0 === mk || !mk.documentElement.classList.contains("rrweb-paused")) return;
        const Gk = kk.getMetaData().startTime + kk.getCurrentTime();
        ! function(kk, mk, Gk, Qk) {
          for (const hk of kk) {
            const kk = hk.effect,
              ck = Gk.get(mk.getId(kk.target)),
              xk = void 0 === ck ? 1 / 0 : Qk - ck,
              Hk = Math.min(Math.max(xk, Number(hk.currentTime)), Number(kk.getComputedTiming().endTime));
            Number.isFinite(Hk) && (hk.currentTime = Hk)
          }
        }(mk.getAnimations(), kk.getMirror(), this.addedAt, Gk)
      }
      record(kk) {
        if (kk.type === wk.d.FullSnapshot) this.addedAt.clear();
        else if (kk.type === wk.d.IncrementalSnapshot && kk.data.source === wk.h.Mutation) {
          for (const {
              id: mk
            }
            of kk.data.removes) this.addedAt.delete(mk);
          for (const {
              node: mk
            }
            of kk.data.adds) this.addedAt.set(mk.id, kk.timestamp)
        }
      }
    }
    const Xm = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Um = new Set(["srcset", "imagesrcset"]),
      gm = new Set(["to", "from", "by", "values"]),
      lm = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      pm = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      qm = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Cm = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      om = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Rm = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Pm = /^data:image\/(?!svg)/i,
      Lm = "about:invalid";

    function im(kk, mk) {
      let {
        hosts: Gk
      } = mk, Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const hk = kk.trim();
      if (/[\\\u0000-\u001f]/.test(hk)) return !1;
      if (!Rm.test(hk)) return !0;
      let ck;
      try {
        ck = new URL(hk.startsWith("//") ? `https:${hk}` : hk)
      } catch {
        return !1
      }
      return "data:" === ck.protocol ? Qk ? "text/css" !== hk.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Pm.test(hk) : "blob:" === ck.protocol || ("http:" === ck.protocol || "https:" === ck.protocol) && Gk.some((kk => ck.hostname === kk || ck.hostname.endsWith(`.${kk}`)))
    }

    function Im(kk, mk) {
      return kk.replace(pm, (function(kk) {
        for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
        if (im(Qk.slice(0, 7).find((kk => "string" === typeof kk)), mk, !0)) return kk;
        const ck = kk.slice(0, 4).toLowerCase();
        return "url(" === ck ? `url("${Lm}")` : "@imp" === ck ? `@import "${Lm}"` : `"${Lm}"`
      }))
    }

    function Tm(kk) {
      return om.test(kk.replace(pm, '""'))
    }

    function Sm(kk) {
      let mk = "between";
      for (let Gk = 0; Gk < kk.length; Gk++) {
        const Qk = kk[Gk];
        if ("/" === Qk && "*" === kk[Gk + 1]) {
          if (Gk = kk.indexOf("*/", Gk + 2), -1 === Gk) return "open";
          Gk++, mk = "between"
        } else if ('"' === Qk || "'" === Qk) {
          for (Gk++; Gk < kk.length && kk[Gk] !== Qk && !/[\n\r\f]/.test(kk[Gk]); Gk++) "\\" === kk[Gk] && Gk++;
          if (Gk >= kk.length) return "open";
          mk = "token"
        } else "\\" === Qk ? (Gk++, mk = "token") : ";" === Qk || "{" === Qk || "}" === Qk ? mk = "between" : /\s/.test(Qk) || (mk = "token")
      }
      return mk
    }

    function um(kk, mk) {
      const Gk = Im(kk, mk);
      if (Tm(Gk) || "open" === Sm(Gk)) return "";
      if (!Gk.includes("\\")) return Gk;
      const Qk = function(kk) {
        return kk.replace(Cm, ((kk, mk, Gk) => void 0 !== mk ? String.fromCodePoint(Math.min(parseInt(mk, 16), 1114111)) : null !== Gk && void 0 !== Gk ? Gk : ""))
      }(Gk);
      return Im(Qk, mk) !== Qk || Tm(Qk) ? "" : Gk
    }

    function Dm(kk, mk) {
      const Gk = qm.test(kk) ? um(kk, mk) : kk;
      return Gk.split("/* rr_split */").every((kk => "between" === Sm(kk))) ? Gk : ""
    }

    function am(kk, mk, Gk) {
      if ("string" === typeof mk) {
        const Qk = kk.toLowerCase();
        if (lm.has(Qk)) return null;
        if (Um.has(Qk)) return function(kk, mk) {
          return kk.split(",").every((kk => {
            const Gk = kk.trim().split(/\s+/)[0];
            return void 0 === Gk || "" === Gk || im(Gk, mk)
          }))
        }(mk, Gk) ? mk : null;
        if (gm.has(Qk)) {
          return mk.split(";").every((kk => im(kk, Gk))) ? am("", mk, Gk) : null
        }
        return Xm.has(Qk) ? im(mk, Gk) ? mk : null : "_csstext" === Qk ? Dm(mk, Gk) : qm.test(mk) ? um(mk, Gk) : mk
      }
      if (Array.isArray(mk)) return mk.map((kk => am("", kk, Gk)));
      if (null !== mk && "object" === typeof mk) {
        const Qk = "style" === kk.toLowerCase(),
          hk = {};
        for (const [kk, xk] of Object.entries(mk)) hk[kk] = am(Qk ? "" : kk, xk, Gk);
        const {
          id: ck
        } = hk;
        if ("number" === typeof ck && Gk.styleTextIds.has(ck))
          for (const kk of ["textContent", "value"]) {
            const mk = hk[kk];
            "string" === typeof mk && (hk[kk] = Dm(mk, Gk))
          }
        return hk
      }
      return mk
    }

    function wm(kk, mk) {
      const Gk = (kk, Qk) => {
        if (null === kk || "object" !== typeof kk) return;
        const hk = kk;
        if (mk(hk, Qk), Array.isArray(hk.childNodes))
          for (const mk of hk.childNodes) Gk(mk, hk.id)
      };
      for (const Qk of kk) {
        const kk = Qk.data;
        if (Qk.type === wk.d.FullSnapshot) Gk(null === kk || void 0 === kk ? void 0 : kk.node, null);
        else if (Qk.type === wk.d.IncrementalSnapshot && Array.isArray(null === kk || void 0 === kk ? void 0 : kk.adds))
          for (const mk of kk.adds) Gk(null === mk || void 0 === mk ? void 0 : mk.node, null === mk || void 0 === mk ? void 0 : mk.parentId)
      }
    }

    function Em(kk) {
      const mk = new Set,
        Gk = [];
      wm(kk, ((kk, Qk) => {
        let {
          id: hk,
          tagName: ck
        } = kk;
        "number" === typeof hk && ("string" === typeof ck && "style" === ck.toLowerCase() && mk.add(hk), Gk.push({
          id: hk,
          parentId: Qk
        }))
      }));
      const Qk = new Set;
      for (const {
          id: hk,
          parentId: ck
        }
        of Gk) "number" === typeof ck && mk.has(ck) && Qk.add(hk);
      return Qk
    }
    const Ym = {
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
      Om = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Km = "(min-width: 0px)",
      bm = "(not (min-width: 0px))",
      tm = /@media\b[^{;]*/gi,
      Bm = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Nm = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Wm = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Vm(kk) {
      const mk = kk.attributes,
        Gk = null === mk || void 0 === mk ? void 0 : mk.rel,
        Qk = null === mk || void 0 === mk ? void 0 : mk.href;
      return "link" === kk.tagName && "string" === typeof Gk && Gk.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Qk ? Qk : null
    }

    function zm(kk) {
      const mk = new Map;
      wm(kk, (kk => {
        const Gk = Vm(kk);
        null !== Gk && mk.set(kk.id, Gk)
      }));
      const Gk = new Map;
      for (const hk of kk) {
        const kk = hk.data;
        if (hk.type === wk.d.IncrementalSnapshot && (null === kk || void 0 === kk ? void 0 : kk.source) === wk.h.Mutation)
          for (const hk of null !== (Qk = kk.attributes) && void 0 !== Qk ? Qk : []) {
            var Qk;
            const kk = hk.attributes._cssText,
              ck = mk.get(hk.id);
            "string" !== typeof kk || void 0 === ck || Gk.has(ck) || Gk.set(ck, kk)
          }
      }
      return Gk
    }

    function Am(kk, mk, Gk) {
      var Qk;
      if ("string" === typeof kk) {
        if (!mk) return kk;
        const Qk = function(kk) {
          return kk.replace(Nm, "$1-webkit-mask-clip: $3; $2")
        }(kk);
        return null === Gk.pointer ? Qk : function(kk, mk) {
          return kk.replace(tm, (kk => kk.replace(Bm, ((kk, Gk, Qk) => {
            const hk = Gk.toLowerCase(),
              ck = Ym[mk][hk];
            if (void 0 === Qk) return "none" === ck ? bm : Km;
            const xk = Qk.toLowerCase();
            return Om[hk].includes(xk) ? xk === ck ? Km : bm : kk
          }))))
        }(Qk, Gk.pointer)
      }
      if (Array.isArray(kk)) {
        let mk = !1;
        const Qk = kk.map((kk => {
          const Qk = Am(kk, !1, Gk);
          return mk ||= Qk !== kk, Qk
        }));
        return mk ? Qk : kk
      }
      if (null === kk || "object" !== typeof kk) return kk;
      const hk = function(kk, mk) {
          const Gk = kk.attributes,
            Qk = Vm(kk),
            hk = null !== Qk && void 0 === (null === Gk || void 0 === Gk ? void 0 : Gk._cssText) ? mk.sheets.get(Qk) : void 0;
          return void 0 === hk ? kk : {
            ...kk,
            attributes: {
              ...Gk,
              _cssText: hk
            }
          }
        }(kk, Gk),
        {
          id: ck
        } = hk,
        xk = "number" === typeof ck && Gk.styleTextIds.has(ck);
      let Hk = null;
      for (const [Jk, dk] of Object.entries(hk)) {
        const kk = Am(dk, Wm.has(Jk) || xk && ("textContent" === Jk || "value" === Jk), Gk);
        kk !== dk && (Hk ??= {
          ...hk
        }, Hk[Jk] = kk)
      }
      return null !== (Qk = Hk) && void 0 !== Qk ? Qk : hk
    }
    const ym = "brv-styles",
      Fm = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      fm = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Fm.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class rm {
      static create(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        if (!mk.some((kk => kk.type === wk.d.FullSnapshot))) return null;
        const Jk = function(kk, mk) {
          const Gk = {
            sheets: zm(kk),
            styleTextIds: Em(kk),
            pointer: mk
          };
          return kk.map((kk => {
            if (kk.type !== wk.d.FullSnapshot && kk.type !== wk.d.IncrementalSnapshot) return kk;
            const mk = Am(kk.data, !1, Gk);
            return mk === kk.data ? kk : {
              ...kk,
              data: mk
            }
          }))
        }(function(kk, mk) {
          const Gk = {
            hosts: mk,
            styleTextIds: Em(kk)
          };
          return kk.map((kk => kk.type === wk.d.Meta ? kk : {
            ...kk,
            data: am("data", kk.data, Gk)
          }))
        }(mk, ck), Gk);
        return new rm(kk, Jk, Qk, hk, xk, Hk)
      }
      constructor(kk, mk, Gk, Qk, hk, ck) {
        var xk, Hk, Jk, dk;
        this.domClock = Gk, this.canvasSelectors = Qk, this.videoLayer = hk, this.replayer = void 0, this.pausedAnimations = new em, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (xk = null === (Hk = mk[0]) || void 0 === Hk ? void 0 : Hk.timestamp) && void 0 !== xk ? xk : 0, this.lastDomMs = null !== (Jk = null === (dk = mk.at(-1)) || void 0 === dk ? void 0 : dk.timestamp) && void 0 !== Jk ? Jk : 0, this.replayer = new wk.m(mk, {
          root: kk,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Fm
        }), this.replayer.on("resize", (kk => {
          const {
            width: mk,
            height: Gk
          } = kk;
          ck({
            width: mk,
            height: Gk
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(kk, mk) {
        const Gk = this.domOffsetAt(kk);
        mk ? this.replayer.play(Gk) : this.replayer.pause(Gk), this.lastDomCheckMs = performance.now()
      }
      update(kk, mk, Gk) {
        Gk - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Gk, this.placeVideoOverCanvas()), mk && Gk - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Gk, this.checkDrift(kk))
      }
      setSpeed(kk) {
        this.replayer.setConfig({
          speed: kk
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(kk) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(kk)) - this.firstDomMs)
      }
      checkDrift(kk) {
        const mk = this.domOffsetAt(kk);
        mk >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - mk) > 400 && this.replayer.play(mk)
      }
      placeVideoOverCanvas() {
        const kk = this.replayer.iframe.contentDocument,
          mk = null === kk ? null : function(kk, mk) {
            for (const Gk of mk) {
              const mk = kk.querySelector(Gk);
              if (null !== mk) return mk
            }
            return null
          }(kk, this.canvasSelectors),
          Gk = this.videoLayer.element;
        null !== mk ? (Gk.previousSibling !== mk && mk.after(Gk), Gk.style.display = "", Gk.style.left = `${mk.offsetLeft}px`, Gk.style.top = `${mk.offsetTop}px`, Gk.style.width = `${mk.offsetWidth}px`, Gk.style.height = `${mk.offsetHeight}px`) : Gk.style.display = "none"
      }
    }
    const sm = {
      width: 1280,
      height: 720
    };
    class kG {
      constructor(kk, mk) {
        this.root = kk, this.onViewportChanged = mk, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", kk.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(kk)
      }
      setViewport(kk) {
        var mk;
        null === kk || kk.width <= 0 || kk.height <= 0 || kk.width === (null === (mk = this.viewport) || void 0 === mk ? void 0 : mk.width) && kk.height === this.viewport.height || (this.viewport = kk, this.element.style.width = `${kk.width}px`, this.element.style.height = `${kk.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var kk;
        const mk = null !== (kk = this.viewport) && void 0 !== kk ? kk : sm,
          Gk = this.root.getBoundingClientRect(),
          Qk = Math.min(Gk.width / mk.width, Gk.height / mk.height),
          hk = (Gk.width - mk.width * Qk) / 2,
          ck = (Gk.height - mk.height * Qk) / 2;
        this.element.style.transform = `translate(${hk}px, ${ck}px) scale(${Qk})`
      }
    }
    class mG {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qm;
        this.urls = void 0, this.urls = new cm(kk, "video URLs", mk, Gk)
      }
      reset(kk) {
        this.urls.reset(kk.flatMap((kk => {
          var mk;
          return null !== (mk = function(kk) {
            return "url" in kk ? null === kk.url ? null : {
              sequence: kk.sequence,
              url: kk.url
            } : void 0 === kk.partUrls ? null : {
              sequence: kk.sequence,
              partUrls: kk.partUrls
            }
          }(kk)) && void 0 !== mk ? mk : []
        })))
      }
      get(kk) {
        return this.urls.get(kk)
      }
      update(kk, mk, Gk) {
        this.urls.request(function(kk, mk, Gk, Qk) {
          return kk.filter((kk => kk.endMs > mk && kk.startMs < mk + Gk && Qk(kk.sequence))).map((kk => kk.sequence))
        }(kk, mk, 12e4 * Math.max(1, Gk), (kk => this.urls.needs(kk))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function GG(kk, mk, Gk) {
      const Qk = [];
      let hk = kk.length,
        ck = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, kk.length)
      }, (() => (async () => {
        for (; ck < hk;) {
          const Hk = ck++;
          try {
            Qk[Hk] = await mk(kk[Hk], Gk)
          } catch (xk) {
            if (Gk.aborted) throw xk;
            console.warn(`Replay video part ${Hk} failed to load; playing the parts before it.`, xk), hk = Math.min(hk, Hk)
          }
        }
      })()))), Qk.slice(0, hk)
    }

    function QG(kk) {
      const mk = [];
      let Gk = 0;
      for (const Zk of kk) mk.push(Gk), Gk += Zk.byteLength;
      let Qk = 0;
      const hk = Gk => {
          for (; mk[Qk] > Gk;) Qk--;
          for (; Qk + 1 < mk.length && mk[Qk + 1] <= Gk;) Qk++;
          return kk[Qk][Gk - mk[Qk]]
        },
        ck = kk => hk(kk) * 2 ** 24 + 65536 * hk(kk + 1) + 256 * hk(kk + 2) + hk(kk + 3);
      let xk = 0,
        Hk = !1,
        Jk = !1,
        dk = 0;
      for (; xk + 8 <= Gk;) {
        const kk = String.fromCharCode(hk(xk + 4), hk(xk + 5), hk(xk + 6), hk(xk + 7));
        let mk = ck(xk);
        if (1 === mk) {
          if (xk + 16 > Gk) break;
          mk = ck(xk + 8) * 2 ** 32 + ck(xk + 12)
        } else 0 === mk && (mk = Gk - xk);
        if (mk < 8 || xk + mk > Gk) break;
        xk += mk, "moov" === kk ? Hk = !0 : "moof" === kk ? Jk = !0 : "mdat" === kk && Jk ? (Jk = !1, dk = xk) : !Jk && dk > 0 && (dk = xk)
      }
      return Hk && dk > 0 ? dk : null
    }
    async function hG(kk, mk) {
      const Gk = await fetch(kk, {
        signal: mk
      });
      if (!Gk.ok) throw new Error(`HTTP ${Gk.status}`);
      return Gk.arrayBuffer()
    }
    class cG {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hG,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = kk, this.capacity = mk, this.blobs = new Map
      }
      get(kk, mk) {
        const Gk = xG(kk, mk),
          Qk = this.blobs.get(Gk);
        return void 0 === Qk ? null : (this.remember(Gk, Qk), Qk)
      }
      async load(kk, mk, Gk) {
        const Qk = await GG(mk, this.fetchPart, Gk),
          hk = function(kk) {
            const mk = kk.map((kk => new Uint8Array(kk))),
              Gk = QG(mk);
            return null === Gk ? null : new Blob(function(kk, mk) {
              const Gk = [];
              let Qk = mk;
              for (const hk of kk) {
                if (Qk <= 0) break;
                Gk.push(hk.byteLength <= Qk ? hk : hk.subarray(0, Qk)), Qk -= hk.byteLength
              }
              return Gk
            }(mk, Gk), {
              type: "video/mp4"
            })
          }(Qk);
        return null !== hk && Qk.length === mk.length && this.remember(xG(kk, mk.length), hk), hk
      }
      remember(kk, mk) {
        this.blobs.delete(kk), this.blobs.set(kk, mk), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function xG(kk, mk) {
      return `${kk}/${mk}`
    }

    function HG(kk) {
      const mk = function(kk) {
        return kk.map(((mk, Gk) => {
          const Qk = kk[Gk + 1];
          return void 0 === Qk ? mk.endMs : Math.min(mk.endMs, Qk.startMs)
        }))
      }(kk);
      return kk.map(((kk, Gk) => ({
        ...kk,
        endMs: mk[Gk]
      }))).filter((kk => kk.endMs > kk.startMs))
    }

    function JG(kk, mk) {
      let Gk = 0,
        Qk = kk.length - 1;
      for (; Gk <= Qk;) {
        const hk = Gk + Qk >> 1,
          ck = kk[hk];
        if (mk < ck.startMs) Qk = hk - 1;
        else {
          if (!(mk >= ck.endMs)) return ck;
          Gk = hk + 1
        }
      }
      return null
    }

    function dG(kk, mk) {
      return (mk - kk.startMs) / 1e3
    }

    function ZG(kk) {
      return Math.max(.4, .1 * kk)
    }

    function jG(kk) {
      return Math.max(.0625, Math.min(16, kk))
    }
    class MG {
      constructor(kk, mk, Gk, Qk, hk, ck, xk) {
        this.still = mk, this.clock = Gk, this.frameDurationS = Qk, this.wallNowMs = hk, this.onLoadFailed = xk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new cG, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HG(kk), this.segmentUrls = new mG(ck), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(kk) {
        var mk, Gk;
        const Qk = null !== (mk = null !== (Gk = JG(this.segments, kk)) && void 0 !== Gk ? Gk : this.segments.find((mk => mk.startMs > kk))) && void 0 !== mk ? mk : this.segments.at(-1);
        return void 0 === Qk ? null : {
          width: Qk.width,
          height: Qk.height
        }
      }
      failedAt(kk) {
        const mk = JG(this.segments, kk);
        return null !== mk && this.failed.has(mk.sequence)
      }
      replaceSegments(kk, mk) {
        for (const Gk of this.slots.values()) this.release(Gk);
        this.slots.clear(), this.failed.clear(), this.segments = HG(kk), this.segmentUrls.reset(this.segments), this.still = mk
      }
      update(kk) {
        var mk, Gk;
        this.segmentUrls.update(this.segments, kk, this.clock.speed);
        const Qk = JG(this.segments, kk),
          hk = function(kk, mk) {
            const Gk = kk.find((kk => kk.startMs > mk));
            return void 0 === Gk ? null : Gk.startMs - mk <= ("parts" in Gk ? 15e3 : 8e3) ? Gk : null
          }(this.segments, kk);
        this.evictExcept([Qk, hk, null !== (mk = null === (Gk = this.shown) || void 0 === Gk ? void 0 : Gk.segment) && void 0 !== mk ? mk : null]), null !== hk && this.getSlot(hk), this.showStill(null === Qk ? function(kk, mk, Gk) {
          if (null === mk) return null;
          const Qk = kk.at(-1);
          return void 0 === Qk ? Gk >= mk.atMs - 1e4 ? mk : null : Gk >= Qk.endMs && Math.abs(mk.atMs - Qk.endMs) <= 1e4 ? mk : null
        }(this.segments, this.still, kk) : null);
        const ck = null === Qk ? null : this.getSlot(Qk);
        if (null !== ck) {
          this.sync(ck, dG(ck.segment, kk)), ck.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !ck.video.seeking && this.show(ck);
          for (const kk of this.slots.values()) kk === ck || kk.video.paused || kk.video.pause()
        } else {
          null === Qk && this.show(null);
          for (const kk of this.slots.values()) kk.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: kk,
          sumAbsDriftMs: mk,
          maxAbsDriftMs: Gk,
          withinOneFrame: Qk,
          seeks: hk
        } = this.stats;
        return {
          frames: kk,
          meanAbsDriftMs: 0 === kk ? 0 : mk / kk,
          maxAbsDriftMs: Gk,
          withinOneFrame: 0 === kk ? 1 : Qk / kk,
          seeks: hk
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
        for (const kk of this.slots.values()) this.release(kk);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(kk, mk) {
        const {
          video: Gk
        } = kk;
        if (Gk.seeking) return;
        const {
          playing: Qk,
          speed: hk
        } = this.clock, ck = Qk && hk < 16, xk = function(kk) {
          let {
            targetS: mk,
            currentS: Gk,
            playing: Qk,
            speed: hk,
            frameDurationS: ck
          } = kk;
          const xk = Gk - mk;
          if (!Qk) return Math.abs(xk) > ck / 2 ? {
            kind: "seek",
            mediaTimeS: mk
          } : {
            kind: "none"
          };
          if (Math.abs(xk) > ZG(hk)) return {
            kind: "seek",
            mediaTimeS: mk
          };
          if (Math.abs(xk) < ck / 4) return {
            kind: "rate",
            playbackRate: jG(hk)
          };
          const Hk = hk - xk / .5;
          return {
            kind: "rate",
            playbackRate: jG(Math.max(.5 * hk, Math.min(1.5 * hk, Hk)))
          }
        }({
          targetS: mk,
          currentS: Gk.currentTime,
          playing: ck,
          speed: hk,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === xk.kind) {
          const mk = this.seekLatencyS * hk,
            Hk = Qk ? ck ? Math.min(mk, ZG(hk) / 2) : mk : 0;
          kk.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ck && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Gk.currentTime = Math.max(0, xk.mediaTimeS + Hk)
        } else "rate" === xk.kind && Math.abs(Gk.playbackRate - xk.playbackRate) > .001 && (Gk.playbackRate = xk.playbackRate);
        ck && Gk.paused && Gk.currentTime < Gk.duration ? (Gk.playbackRate = jG(hk), Gk.play().catch((kk => {
          console.warn("Replay video refused to play.", kk)
        }))) : ck || Gk.paused || Gk.pause()
      }
      getSlot(kk) {
        const mk = this.slots.get(kk.sequence);
        if (void 0 !== mk) return mk;
        const Gk = "parts" in kk ? this.blobs.get(kk.sequence, kk.parts) : null,
          Qk = null === Gk ? this.segmentUrls.get(kk.sequence) : null;
        if ("pending" === Qk) return null;
        if ("failed" === Qk) return this.failed.has(kk.sequence) || (console.error(`Replay video segment ${kk.sequence} has no URLs to load.`), this.markFailed(kk)), null;
        const hk = document.createElement("video");
        hk.className = "brv-video", hk.muted = !0, hk.playsInline = !0, hk.preload = "auto", hk.disablePictureInPicture = !0;
        const ck = {
          segment: kk,
          video: hk,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Gk ? this.playBlob(ck, Gk) : null !== Qk && ("url" in Qk ? hk.src = Qk.url : this.loadParts(ck, Qk.partUrls)), hk.addEventListener("seeked", (() => {
          if (null !== ck.seekStartedWallMs) {
            const kk = (this.wallNowMs() - ck.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, kk), ck.seekStartedWallMs = null
          }
        })), hk.addEventListener("loadeddata", (() => {
          this.slots.get(kk.sequence) === ck && this.failed.delete(kk.sequence)
        })), hk.addEventListener("error", (() => {
          this.slots.get(kk.sequence) === ck && (console.error(`Replay video segment ${kk.sequence} failed to load.`, hk.error), this.markFailed(kk))
        })), this.watchFrames(ck), this.element.appendChild(hk), this.slots.set(kk.sequence, ck), ck
      }
      loadParts(kk, mk) {
        this.blobs.load(kk.segment.sequence, mk, kk.abort.signal).then((mk => {
          if (this.slots.get(kk.segment.sequence) === kk) return null === mk ? (console.error(`Replay video segment ${kk.segment.sequence} has no playable parts.`), void this.markFailed(kk.segment)) : void this.playBlob(kk, mk)
        }), (mk => {
          this.slots.get(kk.segment.sequence) === kk && (console.error(`Replay video segment ${kk.segment.sequence} failed to load.`, mk), this.markFailed(kk.segment))
        }))
      }
      playBlob(kk, mk) {
        kk.objectUrl = URL.createObjectURL(mk), kk.video.src = kk.objectUrl
      }
      markFailed(kk) {
        this.failed.add(kk.sequence), this.onLoadFailed()
      }
      showStill(kk) {
        const mk = null !== kk && kk.url !== this.failedStillUrl ? kk : null;
        null !== mk && this.stillImage.getAttribute("src") !== mk.url && (this.stillImage.src = mk.url);
        const Gk = null !== mk && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Gk !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Gk), this.stillShown = Gk)
      }
      show(kk) {
        var mk;
        this.shown !== kk && (null === (mk = this.shown) || void 0 === mk || mk.video.classList.remove("brv-video-shown"), null === kk || void 0 === kk || kk.video.classList.add("brv-video-shown"), this.shown = kk)
      }
      evictExcept(kk) {
        for (const [mk, Gk] of this.slots) kk.includes(Gk.segment) || (this.release(Gk), this.slots.delete(mk))
      }
      release(kk) {
        this.shown === kk && (this.shown = null), kk.abort.abort(), kk.video.pause(), kk.video.removeAttribute("src"), kk.video.load(), kk.video.remove(), null !== kk.objectUrl && URL.revokeObjectURL(kk.objectUrl)
      }
      watchFrames(kk) {
        const {
          video: mk
        } = kk;
        if ("function" !== typeof mk.requestVideoFrameCallback) return;
        const Gk = (Qk, hk) => {
          if (!this.slots.has(kk.segment.sequence)) return;
          const ck = mk.ownerDocument.defaultView,
            xk = null === ck ? 0 : ck.performance.timeOrigin - performance.timeOrigin,
            Hk = dG(kk.segment, this.clock.timeAtWall(hk.expectedDisplayTime + xk)),
            Jk = this.lastPresented,
            dk = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Jk && Jk.slot === kk && dk && this.clock.playing && hk.mediaTime > Jk.mediaTimeS) {
            const kk = Math.abs(function(kk, mk, Gk) {
              return Gk < kk ? 1e3 * (Gk - kk) : 1e3 * Math.max(0, Gk - mk)
            }(Jk.mediaTimeS, hk.mediaTime, Jk.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += kk, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, kk), kk <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: kk,
            mediaTimeS: hk.mediaTime,
            clockMediaTimeS: Hk
          }, mk.requestVideoFrameCallback(Gk)
        };
        mk.requestVideoFrameCallback(Gk)
      }
    }
    const nG = 1 / 30,
      eG = ["#noa-canvas", "#noa-container"];
    class XG {
      constructor(kk, mk) {
        var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
        let Zk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.kM = () => {
          this.frame = requestAnimationFrame(this.kM);
          const kk = performance.now();
          this.applySkips();
          const mk = this.clock.timeMs();
          this.annotations.update(mk, this.clock.speed), this.videoLayer.update(mk), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(mk)) : this.domLayer.update(mk, this.clock.playing, kk);
          const Gk = this.getState();
          (null === this.lastState || function(kk, mk) {
            return Object.keys(kk).some((Gk => "positionMs" === Gk ? Math.floor(kk.positionMs / 1e3) !== Math.floor(mk.positionMs / 1e3) : kk[Gk] !== mk[Gk]))
          }(Gk, this.lastState)) && this.emitState(Gk)
        };
        const jk = () => performance.now();
        this.lowFps = null !== (Gk = Zk.lowFps) && void 0 !== Gk ? Gk : 25;
        const Mk = new Bk(mk.domEvents);
        this.timeline = new Yk(mk.windows.length > 0 ? mk.windows : [Kk(mk, Mk)]), this.chapters = [...mk.chapters].sort(((kk, mk) => kk.startMs - mk.startMs)), this.annotations = new Mm(mk, Mk, this.timeline, {
          inactivityThresholdMs: null !== (Qk = Zk.inactivityThresholdMs) && void 0 !== Qk ? Qk : 1e4,
          loadTelemetryChunk: null !== (hk = Zk.loadTelemetryChunk) && void 0 !== hk ? hk : null,
          telemetryUrls: null !== (ck = Zk.telemetryUrls) && void 0 !== ck ? ck : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new hm(null !== (xk = Zk.refreshUrls) && void 0 !== xk ? xk : null, (kk => {
          this.videoLayer.replaceSegments(Ok(kk.videoSegments), kk.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(kk.telemetryChunks)
        })), this.clock = new bk(this.timeline.startMs, jk), this.stage = new kG(kk, (() => {
          var kk;
          null === (kk = this.domLayer) || void 0 === kk || kk.invalidateCanvasRect()
        })), this.videoLayer = new MG(Ok(mk.videoSegments), mk.still, this.clock, nG, jk, null !== (Hk = Zk.segmentUrls) && void 0 !== Hk ? Hk : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = rm.create(this.stage.element, mk.domEvents, mk.recordedPointer, Mk, null !== (Jk = Zk.canvasSelectors) && void 0 !== Jk ? Jk : eG, null !== (dk = Zk.resourceHosts) && void 0 !== dk ? dk : [], this.videoLayer, (kk => {
          this.stage.setViewport(kk)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kM()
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
      subscribe(kk) {
        return this.listeners.add(kk), kk(this.getState()), () => {
          this.listeners.delete(kk)
        }
      }
      getState() {
        const kk = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(kk),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(kk),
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
      seekToPosition(kk) {
        this.seekToTime(this.timeline.toTime(kk))
      }
      seekBy(kk) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + kk)
      }
      stepFrame(kk) {
        this.clock.pause(), this.seekBy(kk * nG * 1e3)
      }
      setSpeed(kk) {
        var mk;
        this.clock.setSpeed(kk), null === (mk = this.domLayer) || void 0 === mk || mk.setSpeed(kk), this.emit()
      }
      setSkipInactive(kk) {
        this.skipInactive = kk, this.emit()
      }
      goToChapter(kk) {
        const mk = this.clock.timeMs(),
          Gk = 1 === kk ? this.chapters.find((kk => kk.startMs > mk + 500)) : this.chapters.findLast((kk => kk.startMs < mk - 2e3));
        void 0 !== Gk && this.seekToTime(Gk.startMs)
      }
      destroy() {
        var kk;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (kk = this.domLayer) || void 0 === kk || kk.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(kk) {
        return this.annotations.isHiddenAt(kk) ? "tabHidden" : this.videoLayer.failedAt(kk) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(kk) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var kk;
        if (!this.clock.playing) return;
        const mk = this.clock.timeMs(),
          Gk = this.timeline.nextPlayableTime(mk);
        if (null === Gk) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Qk = this.skipInactive ? this.annotations.inactiveRanges.find((kk => Gk >= kk.startMs && Gk < kk.endMs - 500)) : void 0,
          hk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.endMs) && void 0 !== kk ? kk : Gk;
        hk !== mk && this.seekToTime(hk)
      }
      seekToTime(kk) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, kk))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var kk;
        null === (kk = this.domLayer) || void 0 === kk || kk.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(kk) {
        this.lastState = kk;
        for (const mk of this.listeners) mk(kk)
      }
    }
    const UG = 2500,
      gG = 5;

    function lG(kk) {
      let {
        label: mk,
        held: Gk,
        wide: Qk = !1
      } = kk;
      return (0, Uk.jsx)("span", {
        className: `brv-key${Gk?" brv-key-held":""}${Qk?" brv-key-wide":""}`,
        children: mk
      })
    }
    const pG = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function qG(kk) {
      const [mk, Gk] = (0, Qk.useState)({
        bits: 0,
        presses: []
      });
      return (0, Qk.useEffect)((() => {
        let mk = 0,
          Qk = "";
        const hk = () => {
          mk = requestAnimationFrame(hk);
          const ck = kk.timeline.toTime(kk.getPositionMs()),
            {
              actions: xk,
              keys: Hk
            } = kk.input,
            Mk = function(kk, mk) {
              const Gk = dk(kk, mk);
              return Gk < 0 ? 0 : kk[Gk].bits
            }(xk, ck),
            nk = function(kk, mk, Gk, Qk) {
              const hk = Math.floor(mk / Gk) * Gk,
                ck = new Map;
              for (let xk = dk(kk, hk + Gk); xk >= 0 && kk[xk].atMs >= hk; xk--) {
                const mk = kk[xk];
                if (!mk.down || !mk.inPlay || mk.atMs === hk + Gk) continue;
                const Qk = {
                    code: mk.code,
                    unbound: Jk(mk)
                  },
                  Hk = Zk(Qk),
                  dk = ck.get(Hk);
                void 0 === dk ? ck.set(Hk, {
                  key: Qk,
                  presses: 1
                }) : dk.presses++
              }
              return [...ck].sort(((kk, mk) => jk([kk[0], kk[1].presses], [mk[0], mk[1].presses]))).slice(0, Qk).map((kk => {
                let [, {
                  key: mk
                }] = kk;
                return mk
              }))
            }(Hk, ck, UG, gG),
            ek = `${Mk};${nk.map((kk=>Zk(kk))).join(",")}`;
          ek !== Qk && (Qk = ek, Gk({
            bits: Mk,
            presses: nk
          }))
        };
        return hk(), () => {
          cancelAnimationFrame(mk)
        }
      }), [kk]), mk
    }

    function CG(kk) {
      let {
        controller: mk,
        labels: Gk
      } = kk;
      const {
        bits: Qk,
        presses: hk
      } = qG(mk), ck = kk => function(kk, mk) {
        return 0 !== (kk & 1 << xk.indexOf(mk))
      }(Qk, kk);
      return (0, Uk.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Uk.jsx)("div", {
          className: "brv-input-slot",
          children: hk.map((kk => {
            const mk = nk(kk.code);
            return (0, Uk.jsx)("span", {
              className: kk.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: kk.unbound ? Gk.unboundKey(mk) : mk
            }, Zk(kk))
          }))
        }), (0, Uk.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Uk.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Uk.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Uk.jsx)(lG, {
                label: "W",
                held: ck("forward")
              })
            }), (0, Uk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Uk.jsx)(lG, {
                label: "A",
                held: ck("left")
              }), (0, Uk.jsx)(lG, {
                label: "S",
                held: ck("backward")
              }), (0, Uk.jsx)(lG, {
                label: "D",
                held: ck("right")
              })]
            }), (0, Uk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Uk.jsx)(lG, {
                label: "Shift",
                held: ck("sprint")
              }), (0, Uk.jsx)(lG, {
                label: "Ctrl",
                held: ck("crouch")
              }), (0, Uk.jsx)(lG, {
                label: "Space",
                held: ck("jump"),
                wide: !0
              })]
            })]
          }), (0, Uk.jsx)("div", {
            className: "brv-mouse",
            children: pG.map((kk => {
              let {
                action: mk,
                className: Gk
              } = kk;
              return (0, Uk.jsx)("span", {
                className: `${Gk}${ck(mk)?" brv-key-held":""}`
              }, mk)
            }))
          })]
        })]
      })
    }
    const oG = {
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
      fps: kk => `${kk} FPS`,
      keys: "Keys",
      unboundKey: kk => `${kk} does nothing here`,
      unboundKeys: kk => `${kk} did nothing`
    };

    function RG(kk) {
      let {
        path: mk
      } = kk;
      return (0, Uk.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Uk.jsx)("path", {
          d: mk
        })
      })
    }
    const PG = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function LG(kk) {
      let {
        label: mk,
        onClick: Gk,
        children: Qk
      } = kk;
      return (0, Uk.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: mk,
        "aria-label": mk,
        onClick: Gk,
        children: Qk
      })
    }

    function iG(kk) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === kk ? document.exitFullscreen() : kk.requestFullscreen()).catch((kk => {
        console.warn("Couldn't toggle fullscreen.", kk)
      }))
    }

    function IG(kk) {
      let {
        data: mk,
        className: Gk,
        autoPlay: hk = !1,
        options: ck,
        labels: xk = oG,
        onController: Hk
      } = kk;
      const Jk = (0, Qk.useRef)(null),
        dk = (0, Qk.useRef)(null),
        Zk = (0, Qk.useRef)(ck);
      Zk.current = ck;
      const jk = (0, Qk.useRef)(hk);
      jk.current = hk;
      const Mk = (0, Qk.useRef)(Hk);
      Mk.current = Hk;
      const [nk, ek] = (0, Qk.useState)(null), [Xk, gk] = (0, Qk.useState)(null), [pk, qk] = (0, Qk.useState)(!0), Ck = () => {
        qk((kk => !kk))
      };
      (0, Qk.useEffect)((() => {
        var kk;
        ! function(kk) {
          if (null !== kk.getElementById(ym)) return;
          const mk = kk.createElement("style");
          mk.id = ym, mk.textContent = fm, kk.head.appendChild(mk)
        }(document);
        const Gk = new XG(Jk.current, mk, Zk.current),
          Qk = Gk.subscribe(gk);
        return ek(Gk), null === (kk = Mk.current) || void 0 === kk || kk.call(Mk, Gk), jk.current && Gk.play(), dk.current.focus({
          preventScroll: !0
        }), () => {
          var kk;
          Qk(), Gk.destroy(), null === (kk = Mk.current) || void 0 === kk || kk.call(Mk, null)
        }
      }), [mk]);
      const Pk = null !== nk && nk.input.inputRecorded,
        Lk = null === nk || null === Xk ? void 0 : nk.chapters.findLast((kk => nk.timeline.toPosition(kk.startMs) <= Xk.positionMs));
      return (0, Uk.jsxs)("div", {
        ref: dk,
        className: void 0 === Gk ? "brv-player" : `brv-player ${Gk}`,
        tabIndex: 0,
        onKeyDown: kk => {
          if (kk.target instanceof HTMLSelectElement) return;
          if (" " === kk.key && kk.target !== kk.currentTarget && kk.target instanceof HTMLButtonElement) return;
          const mk = function(kk) {
            let {
              key: mk,
              shiftKey: Gk,
              ctrlKey: Qk,
              metaKey: hk,
              altKey: ck
            } = kk;
            if (Qk || hk || ck) return null;
            const xk = Number(mk) - 1;
            if (/^[1-9]$/.test(mk) && xk < ak.length) return {
              type: "setSpeed",
              speed: ak[xk]
            };
            switch (mk.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Gk ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Gk ? 1e3 : 5e3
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
                  type: "chapter", direction: Gk ? -1 : 1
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
          }(kk);
          null !== mk && null !== nk && null !== Xk && (kk.preventDefault(), function(kk, mk, Gk, Qk) {
            switch (mk.type) {
              case "togglePlay":
                kk.togglePlay();
                break;
              case "seekBy":
                kk.seekBy(mk.deltaMs);
                break;
              case "stepFrame":
                kk.stepFrame(mk.direction);
                break;
              case "setSpeed":
                kk.setSpeed(mk.speed);
                break;
              case "chapter":
                kk.goToChapter(mk.direction);
                break;
              case "toggleSkipInactive":
                kk.setSkipInactive(!Gk.skipInactive);
                break;
              case "toggleFullscreen":
                iG(Qk.root);
                break;
              case "toggleKeys":
                Qk.toggleKeys()
            }
          }(nk, mk, Xk, {
            root: kk.currentTarget,
            toggleKeys: Ck
          }))
        },
        children: [(0, Uk.jsxs)("div", {
          ref: Jk,
          className: "brv-viewport",
          onClick: () => {
            null === nk || void 0 === nk || nk.togglePlay()
          },
          children: [null !== Xk && null !== Xk.notice && (0, Uk.jsx)("div", {
            className: "brv-overlay",
            children: xk[Xk.notice]
          }), null !== nk && pk && Pk && (0, Uk.jsx)(CG, {
            controller: nk,
            labels: xk
          })]
        }), null !== nk && null !== Xk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)(Rk, {
            controller: nk,
            frames: nk.frames,
            input: nk.input,
            markers: nk.markers,
            inactiveRanges: nk.inactiveRanges,
            videoGaps: nk.videoGaps,
            labels: xk
          }), nk.chapters.length > 1 && (0, Uk.jsx)("div", {
            className: "brv-chapters",
            children: nk.chapters.map((kk => (0, Uk.jsxs)("button", {
              type: "button",
              className: kk === Lk ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                nk.seekToPosition(nk.timeline.toPosition(kk.startMs))
              },
              children: [kk.label, " \xb7 ", lk(kk.endMs - kk.startMs)]
            }, kk.startMs)))
          }), (0, Uk.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Uk.jsx)(LG, {
              label: Xk.playing ? xk.pause : xk.play,
              onClick: () => {
                nk.togglePlay()
              },
              children: (0, Uk.jsx)(RG, {
                path: Xk.playing ? PG.pause : PG.play
              })
            }), (0, Uk.jsxs)("span", {
              className: "brv-time",
              children: [lk(Xk.positionMs), " / ", lk(Xk.durationMs)]
            }), (0, Uk.jsx)("select", {
              className: "brv-speed",
              value: Xk.speed,
              title: `${xk.speed} (1-${ak.length})`,
              "aria-label": xk.speed,
              onChange: kk => {
                nk.setSpeed(Number(kk.target.value))
              },
              children: ak.map((kk => (0, Uk.jsxs)("option", {
                value: kk,
                children: [kk, "x"]
              }, kk)))
            }), (0, Uk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Xk.skipInactive,
              title: `${xk.skipInactive} (S)`,
              onClick: () => {
                nk.setSkipInactive(!Xk.skipInactive)
              },
              children: [(0, Uk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xk.skipInactive]
            }), Pk && (0, Uk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": pk,
              title: `${xk.keys} (I)`,
              onClick: Ck,
              children: [(0, Uk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), xk.keys]
            }), document.fullscreenEnabled && (0, Uk.jsx)(LG, {
              label: xk.fullscreen,
              onClick: () => {
                iG(dk.current)
              },
              children: (0, Uk.jsx)(RG, {
                path: PG.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var TG = Gk(8090);
    const vG = ["bloxd.io", window.location.hostname];

    function SG(kk) {
      let {
        gameAnalyticsId: mk,
        recordingId: Gk,
        userContext: hk,
        autoPlay: ck
      } = kk;
      const {
        t: xk
      } = (0, Lk.F)(), [Hk, Jk] = (0, Qk.useState)({
        status: "loading"
      }), [dk, Zk] = (0, Qk.useState)(0), jk = (0, Qk.useMemo)((() => function(kk) {
        return {
          play: kk("studio:replayPlay"),
          pause: kk("studio:replayPause"),
          speed: kk("studio:replaySpeed"),
          skipInactive: kk("studio:replaySkipIdle"),
          fullscreen: kk("studio:replayFullscreen"),
          tabHidden: kk("studio:replayTabHidden"),
          videoFailed: kk("studio:replayVideoFailed"),
          nothingToShow: kk("studio:replayNothingToShow"),
          videoGap: kk("studio:replayVideoGap"),
          error: kk("general:error"),
          graphicsCrash: kk("studio:replayMarkerGraphicsCrash"),
          death: kk("studio:replayMarkerDeath"),
          fps: mk => kk("studio:replayFps", {
            fps: mk
          }),
          keys: kk("studio:replayKeys"),
          unboundKey: mk => kk("studio:replayUnboundKey", {
            key: mk
          }),
          unboundKeys: mk => kk("studio:replayUnboundKeys", {
            keys: mk
          })
        }
      }(xk)), [xk]), Mk = (0, Qk.useMemo)((() => ({
        resourceHosts: vG,
        loadTelemetryChunk: Sk.z,
        refreshUrls: async () => (0, Sk.s)(await TG.d.getReplay(hk, mk, Gk)),
        segmentUrls: {
          load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, kk, [])).videoSegments,
          maxSequences: Dk.e
        },
        telemetryUrls: {
          load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, [], kk)).telemetrySegments,
          maxSequences: Dk.k
        }
      })), [mk, Gk]);
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return Jk({
          status: "loading"
        }), (0, Sk.A)({
          getReplay: () => TG.d.getReplay(hk, mk, Gk),
          loadDomEvents: Sk.w,
          onPreparing: () => {
            Jk({
              status: "preparing"
            })
          },
          wait: kk => new Promise((mk => {
            setTimeout(mk, kk)
          })),
          isCancelled: () => kk
        }).then((mk => {
          if (!kk && null !== mk) {
            const kk = (0, Sk.v)(mk.replay, mk.domEvents, (kk => xk("studio:replayVisit", {
              number: kk
            })));
            Jk({
              status: "loaded",
              value: kk
            })
          }
        })).catch((mk => {
          console.error("Failed to load studio replay", mk), kk || Jk({
            status: "error",
            message: (0, Sk.m)(mk, xk("studio:replayLoadFailed"))
          })
        })), () => {
          kk = !0
        }
      }), [mk, Gk, dk]), "loading" === Hk.status ? (0, Uk.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Uk.jsx)(Ik.b, {})
      }) : "preparing" === Hk.status ? (0, Uk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Uk.jsx)(Ik.b, {}), xk("studio:replayPreparing")]
      }) : "error" === Hk.status ? (0, Uk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Hk.message, (0, Uk.jsx)(Tk.ab, {
          onClick: () => {
            Zk((kk => kk + 1))
          },
          children: xk("general:tryAgain")
        })]
      }) : (0, Uk.jsx)(IG, {
        className: "StudioReplayPlayer",
        data: Hk.value,
        labels: jk,
        options: Mk,
        autoPlay: ck || dk > 0
      })
    }

    function uG(kk) {
      let {
        onPlay: mk
      } = kk;
      const {
        t: Gk
      } = (0, Lk.F)();
      return (0, Uk.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Gk("general:play"),
        onClick: mk,
        children: (0, Uk.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Uk.jsx)(vk.c, {
            name: "play"
          })
        })
      })
    }
    var DG = Gk(1500);
    const aG = Sk.L.replay,
      wG = Sk.L.filters,
      EG = Sk.L.endedAt,
      YG = {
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
      OG = {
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

    function KG(kk) {
      let {
        item: mk,
        selected: Gk,
        onSelect: Qk
      } = kk;
      const {
        t: hk
      } = (0, Lk.F)(), xk = (0, Sk.p)(mk);
      return (0, Uk.jsxs)("button", {
        type: "button",
        className: ck()("StudioReplayListItem", {
          StudioReplayListItemSelected: Gk
        }),
        onClick: Qk,
        children: [(0, Uk.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Uk.jsx)("span", {
            children: (0, Sk.k)(mk.startedAtMs)
          }), (0, Uk.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: lk(mk.inGameDurationMs)
          })]
        }), xk.length > 0 && (0, Uk.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: xk.map((kk => (0, Uk.jsx)("span", {
            className: ck()("StudioReplayTag", `StudioReplayTag-${kk}`),
            children: hk(OG[kk])
          }, kk)))
        })]
      })
    }

    function bG(kk) {
      let {
        gameAnalyticsId: mk,
        userContext: Gk,
        availability: Qk
      } = kk;
      const {
        t: hk
      } = (0, Lk.F)();
      return "on" === Qk ? (0, Uk.jsx)(tG, {
        gameAnalyticsId: mk,
        userContext: Gk
      }) : "failed" === Qk ? (0, Uk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Uk.jsx)(vk.c, {
          name: "face-dizzy"
        }), hk("studio:replaysStartFailed"), (0, Uk.jsx)(Tk.ab, {
          onClick: () => {
            Pk.b.startNow()
          },
          children: hk("general:tryAgain")
        })]
      }) : (0, Uk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Uk.jsx)(Ik.b, {})
      })
    }

    function tG(kk) {
      var mk, Gk;
      let {
        gameAnalyticsId: hk,
        userContext: xk
      } = kk;
      const {
        t: Hk
      } = (0, Lk.F)(), Jk = function(kk, mk) {
        const {
          t: Gk
        } = (0, Lk.F)(), [hk, ck] = (0, Qk.useState)({
          status: "loading"
        });
        return (0, Qk.useEffect)((() => {
          let Qk = !1;
          return ck({
            status: "loading"
          }), TG.d.listReplays(mk, kk).then((kk => {
            Qk || ck({
              status: "loaded",
              value: kk
            })
          })).catch((kk => {
            console.error("Failed to list studio replays", kk), Qk || ck({
              status: "error",
              message: (0, Sk.m)(kk, Gk("studio:replaysLoadFailed"))
            })
          })), () => {
            Qk = !0
          }
        }), [kk]), hk
      }(hk, xk), [dk, Zk] = (0, ik.m)(), jk = (0, Sk.G)(dk.get(wG)), Mk = (0, Sk.F)(dk.get(EG)), nk = dk.get(aG), ek = "loaded" === Jk.status ? (0, Sk.c)(Jk.value.recordings, jk, Mk) : [], Xk = "loaded" === Jk.status ? (0, Sk.O)(Jk.value.recordings, ek, nk) : [], gk = null !== (mk = null !== nk && void 0 !== nk ? nk : null === (Gk = Xk[0]) || void 0 === Gk ? void 0 : Gk.recordingId) && void 0 !== mk ? mk : null, [lk, pk] = (0, Qk.useState)(nk), [qk, Ck] = (0, Qk.useState)(!1), Rk = (0, Qk.useRef)(null), Pk = (0, Qk.useRef)(null !== nk), Dk = (0, Qk.useRef)(null);

      function ak(kk) {
        kk === lk && kk === gk || (Dk.current = null, Pk.current = !0, Ck(!0), pk(kk), Zk((mk => {
          (0, ik.f)(mk, aG, kk)
        }), {
          push: !0
        }))
      }

      function wk(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        gk !== lk && (Dk.current = gk), Zk((Gk => {
          (0, ik.f)(Gk, aG, gk), (0, ik.f)(Gk, wG, (0, Sk.h)(kk)), mk && (0, ik.f)(Gk, EG, null)
        }))
      }
      if ((0, Qk.useEffect)((() => {
          null !== nk && nk !== Dk.current && pk(nk)
        }), [nk]), (0, Qk.useEffect)((() => {
          Pk.current && null !== Rk.current && (Pk.current = !1, Rk.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [lk, Jk.status]), "loading" === Jk.status) return (0, Uk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Uk.jsx)(Ik.b, {})
      });
      if ("error" === Jk.status) return (0, Uk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Uk.jsx)(vk.c, {
          name: "face-dizzy"
        }), Jk.message]
      });
      const {
        recordings: Ek,
        dailyQuota: Yk
      } = Jk.value;
      if (0 === Ek.length) return (0, Uk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Uk.jsx)(vk.c, {
          name: "video"
        }), Hk(0 === Yk ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Ok = Sk.J.filter((kk => Ek.some((mk => (0, Sk.D)(mk, kk))))),
        Kk = gk !== lk;
      return (0, Uk.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Uk.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Mk && (0, Uk.jsxs)(Tk.ab, {
            active: !0,
            onClick: () => {
              wk(jk, !0)
            },
            children: [Hk("studio:replaysFilterEndedAt", {
              minutes: (0, uk.s)(Mk.minute, Mk.orLonger ? Mk.minute : 1 / 0)
            }), (0, Uk.jsx)(vk.c, {
              name: "xmark"
            })]
          }), Ok.map((kk => (0, Uk.jsx)(Tk.ab, {
            active: jk.includes(kk),
            onClick: () => {
              ! function(kk) {
                wk(jk.includes(kk) ? jk.filter((mk => mk !== kk)) : [...jk, kk])
              }(kk)
            },
            children: Hk(YG[kk])
          }, kk))), Yk > 0 && (0, Uk.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Hk("studio:replaysQuota", {
              count: Yk
            })
          })]
        }), (0, Uk.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Uk.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === ek.length && (0, Uk.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Hk("studio:replaysNoMatch"), (0, Uk.jsx)(Tk.ab, {
                onClick: () => {
                  wk([], !0)
                },
                children: Hk("studio:replaysClearFilters")
              })]
            }), Xk.map((kk => (0, Uk.jsx)(KG, {
              item: kk,
              selected: kk.recordingId === gk,
              onSelect: () => {
                ak(kk.recordingId)
              }
            }, kk.recordingId)))]
          }), null !== gk && (0, Uk.jsxs)(DG.c, {
            level: 2,
            surface: "page",
            ref: Rk,
            className: ck()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Kk
            }),
            children: [!Kk && (0, Uk.jsx)(SG, {
              gameAnalyticsId: hk,
              recordingId: gk,
              userContext: xk,
              autoPlay: qk
            }, gk), Kk && (0, Uk.jsx)(uG, {
              onPlay: () => {
                ak(gk)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);