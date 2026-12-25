export const id = 336;
export const ids = [336];
export const modules = {
  43876: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => uB
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St);
    const gt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Lt = 3e3;

    function Yt(tt) {
      return tt.down && tt.inPlay && !tt.bound
    }

    function Dt(tt, rt) {
      let Bt = 0,
        kt = tt.length;
      for (; Bt < kt;) {
        const St = Bt + kt >> 1;
        tt[St].atMs <= rt ? Bt = St + 1 : kt = St
      }
      return Bt - 1
    }

    function dt(tt) {
      let {
        code: rt,
        unbound: Bt
      } = tt;
      return `${rt}:${Bt}`
    }

    function xt(tt, rt) {
      return rt[1] - tt[1] || (tt[0] < rt[0] ? -1 : 1)
    }
    const nt = {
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

    function Ut(tt) {
      var rt;
      const Bt = nt[tt];
      if (void 0 !== Bt) return Bt;
      const kt = null !== (rt = /^(?:Key|Digit)(.)$/.exec(tt)) && void 0 !== rt ? rt : /^Numpad(.+)$/.exec(tt);
      return null !== kt ? tt.startsWith("Numpad") ? `Num ${kt[1]}` : kt[1] : tt
    }
    const Mt = 250,
      it = 60;
    var Wt = Bt(1338);
    const ft = 6;

    function Kt(tt) {
      const rt = Math.max(0, Math.floor(tt / 1e3)),
        Bt = Math.floor(rt / 3600),
        kt = Math.floor(rt % 3600 / 60),
        St = String(rt % 60).padStart(2, "0");
      return Bt > 0 ? `${Bt}:${String(kt).padStart(2,"0")}:${St}` : `${kt}:${St}`
    }

    function Zt(tt, rt) {
      return getComputedStyle(tt).getPropertyValue(rt).trim()
    }

    function Xt(tt, rt) {
      switch (tt.kind) {
        case "note":
          return tt.label;
        case "hidden":
          return rt.tabHidden;
        default:
          return rt[tt.kind]
      }
    }

    function Qt(tt) {
      let {
        draw: rt,
        className: Bt
      } = tt;
      const St = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        const tt = St.current,
          Bt = tt.getContext("2d");
        if (null === rt || null === Bt) return;
        const {
          clientWidth: kt,
          clientHeight: Nt
        } = tt, gt = window.devicePixelRatio;
        tt.width = Math.round(kt * gt), tt.height = Math.round(Nt * gt), Bt.setTransform(gt, 0, 0, gt, 0, 0), rt(Bt, kt, Nt, tt)
      }), [rt]), (0, Wt.jsx)("canvas", {
        ref: St,
        className: Bt
      })
    }

    function wt(tt) {
      let {
        controller: rt,
        frames: Bt,
        input: St,
        markers: Nt,
        inactiveRanges: gt,
        videoGaps: Dt,
        labels: dt
      } = tt;
      const {
        timeline: nt
      } = rt, wt = (0, kt.useRef)(null), [ht, Ot] = (0, kt.useState)(0), [jt, Pt] = (0, kt.useState)(null), ct = (0, kt.useRef)(null), bt = Math.max(1, nt.durationMs);
      ! function(tt, rt, Bt) {
        (0, kt.useEffect)((() => {
          let kt = 0,
            St = NaN;
          const Nt = () => {
            var gt;
            kt = requestAnimationFrame(Nt);
            const Lt = (null !== (gt = rt.current) && void 0 !== gt ? gt : tt.getPositionMs()) / Math.max(1, tt.timeline.durationMs) * 100;
            Lt !== St && (St = Lt, Bt.current.style.setProperty("--brv-position", `${Lt}%`))
          };
          return Nt(), () => {
            cancelAnimationFrame(kt)
          }
        }), [tt])
      }(rt, ct, wt), (0, kt.useEffect)((() => {
        const tt = wt.current,
          rt = new ResizeObserver((() => {
            Ot(tt.clientWidth)
          }));
        return rt.observe(tt), () => {
          rt.disconnect()
        }
      }), []);
      const mt = (0, kt.useMemo)((() => 0 === ht ? null : function(tt, rt, Bt) {
          const kt = Math.max(1, Math.min(Bt, Math.floor(rt.durationMs / Mt))),
            St = rt.durationMs / kt,
            Nt = new Array(kt).fill(0);
          for (const gt of tt) rt.contains(gt.atMs) && Nt[Math.min(kt - 1, Math.floor(rt.toPosition(gt.atMs) / St))]++;
          return {
            bucketMs: St,
            fps: Nt.map((tt => 0 === tt ? null : 1e3 * tt / St))
          }
        }(Bt, nt, Math.round(ht))), [Bt, nt, ht]),
        yt = rt.lowFps,
        Ft = (0, kt.useMemo)((() => null === mt ? null : (tt, rt, Bt, kt) => {
          ! function(tt, rt, Bt, kt, St, Nt) {
            tt.clearRect(0, 0, Bt, kt);
            const gt = Bt / rt.fps.length;
            rt.fps.forEach(((rt, Bt) => {
              if (null === rt) return;
              const Lt = Math.max(1, Math.min(rt, it) / it * kt);
              tt.fillStyle = rt < St ? Nt.lowFps : Nt.fps, tt.fillRect(Bt * gt, kt - Lt, Math.max(1, gt), Lt)
            }))
          }(tt, mt, rt, Bt, yt, {
            fps: Zt(kt, "--brv-fps"),
            lowFps: Zt(kt, "--brv-low-fps")
          })
        }), [mt, yt]),
        pt = (0, kt.useMemo)((() => {
          if (0 === ht || !St.inputRecorded) return null;
          const tt = function(tt, rt, Bt) {
            const kt = Math.max(1, rt.durationMs) / Bt,
              St = new Array(Bt).fill(0),
              Nt = new Array(Bt).fill(0);
            for (const gt of tt) {
              if (!gt.down || !rt.contains(gt.atMs)) continue;
              const tt = Math.min(Bt - 1, Math.floor(rt.toPosition(gt.atMs) / kt));
              St[tt]++, Yt(gt) && Nt[tt]++
            }
            return {
              presses: St,
              unbound: Nt
            }
          }(St.keys, nt, Math.max(1, Math.round(ht)));
          return (rt, Bt, kt, St) => {
            ! function(tt, rt, Bt, kt, St) {
              tt.clearRect(0, 0, Bt, kt);
              const Nt = Bt / rt.presses.length;
              rt.presses.forEach(((Bt, gt) => {
                if (0 === Bt) return;
                const Lt = rt.unbound[gt] > 0;
                tt.globalAlpha = Lt ? 1 : Math.min(1, .35 + .15 * Bt), tt.fillStyle = Lt ? St.unbound : St.presses, tt.fillRect(gt * Nt, 0, Math.max(Lt ? 2 : 1, Nt), kt)
              })), tt.globalAlpha = 1
            }(rt, tt, Bt, kt, {
              presses: Zt(St, "--brv-key-press"),
              unbound: Zt(St, "--brv-key-unbound")
            })
          }
        }), [St, nt, ht]),
        st = (0, kt.useMemo)((() => function(tt) {
          const rt = [];
          for (const kt of tt) {
            var Bt;
            if (!Yt(kt)) continue;
            let tt = rt.at(-1);
            (void 0 === tt || kt.atMs - tt.endMs > Lt) && (tt = {
              startMs: kt.atMs,
              endMs: kt.atMs,
              counts: new Map
            }, rt.push(tt)), tt.endMs = kt.atMs, tt.counts.set(kt.code, (null !== (Bt = tt.counts.get(kt.code)) && void 0 !== Bt ? Bt : 0) + 1)
          }
          return rt.map((tt => {
            let {
              startMs: rt,
              endMs: Bt,
              counts: kt
            } = tt;
            return {
              startMs: rt,
              endMs: Bt,
              keys: [...kt].sort(xt)
            }
          }))
        }(St.keys.filter((tt => nt.contains(tt.atMs))))), [St.keys, nt]),
        Ct = tt => nt.toPosition(tt) / bt * 100,
        Vt = tt => Ct(tt) / 100 * ht,
        Tt = tt => {
          const rt = wt.current.getBoundingClientRect();
          return {
            px: tt - rt.left,
            positionMs: Math.max(0, Math.min(rt.width, tt - rt.left)) / rt.width * bt
          }
        },
        ut = null === jt || 0 === ht ? null : {
          px: jt,
          positionMs: Math.max(0, Math.min(ht, jt)) / ht * bt
        },
        Jt = null === ut || null === mt ? null : function(tt, rt) {
          const Bt = Math.max(0, Math.min(tt.fps.length - 1, Math.floor(rt / tt.bucketMs))),
            kt = tt.fps[Bt];
          return null === kt ? null : Math.round(kt)
        }(mt, ut.positionMs),
        At = null !== ut && Dt.some((tt => ut.px >= Vt(tt.startMs) && ut.px < Vt(tt.endMs))),
        qt = null === ut ? void 0 : Nt.find((tt => {
          var rt;
          return ut.px >= Vt(tt.atMs) - ft && ut.px <= Vt(null !== (rt = tt.endMs) && void 0 !== rt ? rt : tt.atMs) + ft
        })),
        zt = null === ut ? void 0 : st.find((tt => ut.px >= Vt(tt.startMs) - ft && ut.px <= Vt(tt.endMs) + ft));
      return (0, Wt.jsxs)("div", {
        ref: wt,
        className: St.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: tt => {
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const rt = Tt(tt.clientX);
          Pt(rt.px), ct.current = rt.positionMs
        },
        onPointerMove: tt => {
          const rt = Tt(tt.clientX);
          Pt(rt.px), null !== ct.current && (ct.current = rt.positionMs)
        },
        onPointerUp: tt => {
          null !== ct.current && (rt.seekToPosition(Tt(tt.clientX).positionMs), ct.current = null)
        },
        onPointerCancel: () => {
          ct.current = null, Pt(null)
        },
        onPointerLeave: () => {
          Pt(null)
        },
        children: [(0, Wt.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Wt.jsx)(Qt, {
            draw: Ft,
            className: "brv-seekbar-canvas"
          }), gt.map((tt => {
            const rt = Ct(tt.startMs);
            return (0, Wt.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${rt}%`,
                width: Ct(tt.endMs) - rt + "%"
              }
            }, tt.startMs)
          })), Dt.map((tt => {
            const rt = Ct(tt.startMs);
            return (0, Wt.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${rt}%`,
                width: Ct(tt.endMs) - rt + "%"
              }
            }, tt.startMs)
          })), (0, Wt.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== ut && (0, Wt.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: ut.px
            }
          })]
        }), St.inputRecorded && (0, Wt.jsx)(Qt, {
          draw: pt,
          className: "brv-seekbar-input"
        }), (0, Wt.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Nt.map(((tt, rt) => {
            var Bt;
            const kt = Ct(tt.atMs),
              St = void 0 !== tt.endMs;
            return (0, Wt.jsx)("div", {
              className: `brv-marker brv-marker-${tt.kind}${St?" brv-marker-range":""}`,
              style: {
                left: `${kt}%`,
                width: St ? Ct(null !== (Bt = tt.endMs) && void 0 !== Bt ? Bt : tt.atMs) - kt + "%" : void 0
              }
            }, rt)
          }))
        }), (0, Wt.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== ut && (0, Wt.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: ut.px
          },
          children: [Kt(ut.positionMs), null !== Jt && ` \xb7 ${dt.fps(Jt)}`, void 0 !== qt && ` \xb7 ${Xt(qt,dt)}`, At && ` \xb7 ${dt.videoGap}`, void 0 !== zt && ` \xb7 ${dt.unboundKeys((lt=zt.keys,lt.map((tt=>{let[rt,Bt]=tt;return Bt>1?`${Ut(rt)} \xd7${Bt}`:Ut(rt)})).join(", ")))}`]
        })]
      });
      var lt
    }
    var ht = Bt(7419),
      Ot = Bt(1452),
      jt = Bt(7181),
      Pt = Bt(1912),
      ct = Bt(1902),
      bt = Bt(1815),
      mt = Bt(9887),
      yt = Bt(8362),
      Ft = Bt(8357);
    const pt = [.5, 1, 2, 4, 8, 16];
    var st = Bt(43879);

    function Ct(tt) {
      const rt = tt.filter((tt => tt.endMs > tt.startMs)).sort(((tt, rt) => tt.startMs - rt.startMs)),
        Bt = [];
      for (const kt of rt) {
        const tt = Bt.at(-1);
        void 0 !== tt && kt.startMs <= tt.endMs ? tt.endMs = Math.max(tt.endMs, kt.endMs) : Bt.push({
          ...kt
        })
      }
      return Bt
    }
    class Vt {
      constructor(tt) {
        this.Kn = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Kn = Ct(tt), this.positionStarts = [];
        let rt = 0;
        for (const Bt of this.Kn) this.positionStarts.push(rt), rt += Bt.endMs - Bt.startMs;
        this.durationMs = rt
      }
      get startMs() {
        var tt, rt;
        return null !== (tt = null === (rt = this.Kn[0]) || void 0 === rt ? void 0 : rt.startMs) && void 0 !== tt ? tt : 0
      }
      get endMs() {
        var tt, rt;
        return null !== (tt = null === (rt = this.Kn.at(-1)) || void 0 === rt ? void 0 : rt.endMs) && void 0 !== tt ? tt : 0
      }
      toPosition(tt) {
        for (let rt = 0; rt < this.Kn.length; rt++) {
          const Bt = this.Kn[rt];
          if (tt < Bt.endMs) return this.positionStarts[rt] + Math.max(0, tt - Bt.startMs)
        }
        return this.durationMs
      }
      toTime(tt) {
        const rt = Math.max(0, Math.min(this.durationMs, tt));
        for (let Bt = this.Kn.length - 1; Bt >= 0; Bt--)
          if (rt >= this.positionStarts[Bt]) return this.Kn[Bt].startMs + (rt - this.positionStarts[Bt]);
        return this.startMs
      }
      contains(tt) {
        return this.Kn.some((rt => tt >= rt.startMs && tt < rt.endMs))
      }
      nextPlayableTime(tt) {
        for (const rt of this.Kn) {
          if (tt < rt.startMs) return rt.startMs;
          if (tt < rt.endMs) return tt
        }
        return null
      }
    }

    function Tt(tt) {
      return [...tt].sort(((tt, rt) => tt.startMs - rt.startMs))
    }

    function ut(tt, rt) {
      let Bt = 1 / 0,
        kt = -1 / 0;
      const St = tt => {
        Bt = Math.min(Bt, tt), kt = Math.max(kt, tt)
      };
      for (const Nt of [...tt.videoSegments, ...tt.telemetryChunks]) St(Nt.startMs), St(Nt.endMs);
      for (const Nt of tt.domEvents) St(rt.toEpoch(Nt.timestamp));
      return Bt < kt ? {
        startMs: Bt,
        endMs: kt
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Jt {
      constructor(tt, rt) {
        this.wallNowMs = rt, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = tt, this.anchorWallMs = rt()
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
      timeAtWall(tt) {
        return this.playingState ? this.anchorTimeMs + (tt - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(tt) {
        this.anchorTimeMs = tt, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(tt) {
        this.reanchor(), this.speedState = tt
      }
      reanchor() {
        const tt = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(tt), this.anchorWallMs = tt
      }
    }
    const At = "bloxd-clock";
    class qt {
      constructor(tt) {
        this.samples = void 0, this.samples = [];
        for (const Bt of tt) {
          var rt;
          const tt = Bt.data;
          Bt.type === st.e.Custom && (null === tt || void 0 === tt ? void 0 : tt.tag) === At && "number" === typeof(null === (rt = tt.payload) || void 0 === rt ? void 0 : rt.epochMs) && this.samples.push({
            domMs: Bt.timestamp,
            offsetMs: tt.payload.epochMs - Bt.timestamp
          })
        }
        this.samples.sort(((tt, rt) => tt.domMs - rt.domMs))
      }
      toEpoch(tt) {
        return tt + this.offsetAtDom(tt)
      }
      toDom(tt) {
        return tt - this.offsetAtDom(tt)
      }
      offsetAtDom(tt) {
        var rt, Bt;
        let kt = 0,
          St = this.samples.length - 1;
        for (; kt < St;) {
          const rt = Math.ceil((kt + St) / 2);
          this.samples[rt].domMs <= tt ? kt = rt : St = rt - 1
        }
        return null !== (rt = null === (Bt = this.samples[kt]) || void 0 === Bt ? void 0 : Bt.offsetMs) && void 0 !== rt ? rt : 0
      }
    }
    const zt = new Set([st.g.MouseMove, st.g.MouseInteraction, st.g.Scroll, st.g.Input, st.g.TouchMove, st.g.Drag]),
      lt = "bloxd-active",
      ot = "player_death",
      et = "error",
      Ht = {
        $exception: "error",
        [et]: "error",
        death: "death",
        [ot]: "death"
      };

    function vt(tt, rt, Bt) {
      return function(tt, rt) {
        const Bt = [];
        for (const kt of tt) {
          let tt = kt.startMs;
          for (const St of rt) St.endMs <= tt || St.startMs >= kt.endMs || (St.startMs > tt && Bt.push({
            startMs: tt,
            endMs: St.startMs
          }), tt = Math.max(tt, St.endMs));
          tt < kt.endMs && Bt.push({
            startMs: tt,
            endMs: kt.endMs
          })
        }
        return Bt
      }(function(tt) {
        const rt = [];
        for (const Bt of tt) {
          const tt = rt.at(-1);
          void 0 !== tt && Bt.atMs - tt.endMs <= 5e3 ? tt.endMs = Bt.atMs : rt.push({
            startMs: Bt.atMs,
            endMs: Bt.atMs
          })
        }
        return rt
      }(tt), Ct([...rt, ...Bt])).filter((tt => tt.endMs - tt.startMs >= 1e3))
    }

    function It(tt) {
      var rt, Bt, kt;
      return tt.type === st.e.IncrementalSnapshot ? zt.has(null !== (Bt = null === (kt = tt.data) || void 0 === kt ? void 0 : kt.source) && void 0 !== Bt ? Bt : -1) : tt.type === st.e.Custom && (null === (rt = tt.data) || void 0 === rt ? void 0 : rt.tag) === lt
    }
    const Gt = {
        [st.h.MouseDown]: "mouse",
        [st.h.TouchStart]: "touch"
      },
      Rt = {
        [st.h.MouseUp]: "mouse",
        [st.h.TouchEnd]: "touch",
        [st.h.TouchCancel]: "touch"
      };

    function Et(tt) {
      var rt, Bt;
      const kt = tt.data;
      if (tt.type !== st.e.IncrementalSnapshot || (null === kt || void 0 === kt ? void 0 : kt.source) !== st.g.MouseInteraction) return null;
      const St = Gt[null !== (rt = kt.type) && void 0 !== rt ? rt : -1],
        Nt = null !== St && void 0 !== St ? St : Rt[null !== (Bt = kt.type) && void 0 !== Bt ? Bt : -1];
      return void 0 === Nt ? null : {
        kind: 1 === kt.pointerType ? "touch" : Nt,
        change: void 0 === St ? -1 : 1
      }
    }

    function tr(tt) {
      var rt;
      return tt.type === st.e.IncrementalSnapshot && (null === (rt = tt.data) || void 0 === rt ? void 0 : rt.source) === st.g.Scroll
    }

    function rr(tt, rt, Bt) {
      const kt = [],
        St = {},
        Nt = (tt, rt) => {
          const Bt = St[tt];
          void 0 !== Bt && (kt.push({
            startMs: Bt.sinceMs,
            endMs: Math.min(rt, Bt.sinceMs + 6e4)
          }), delete St[tt])
        };
      let gt = 0;
      const Lt = tt => {
        for (; gt < Bt.length && Bt[gt].startMs <= tt; gt++) Nt("mouse", Bt[gt].startMs), Nt("touch", Bt[gt].startMs)
      };
      for (const Yt of tt) {
        const tt = rt.toEpoch(Yt.timestamp);
        Lt(tt);
        for (const rt of ["mouse", "touch"]) void 0 !== St[rt] && tt - St[rt].sinceMs > 6e4 && Nt(rt, tt);
        if (tr(Yt)) Nt("touch", tt);
        else {
          const rt = Et(Yt),
            Bt = null === rt ? void 0 : St[rt.kind];
          1 === (null === rt || void 0 === rt ? void 0 : rt.change) && void 0 === Bt ? St[rt.kind] = {
            count: 1,
            sinceMs: tt
          } : null !== rt && void 0 !== Bt && (Bt.count += rt.change, 0 === Bt.count && Nt(rt.kind, tt))
        }
        It(Yt) && kt.push({
          startMs: tt,
          endMs: tt
        })
      }
      return Lt(1 / 0), Nt("mouse", 1 / 0), Nt("touch", 1 / 0), kt.sort(((tt, rt) => tt.startMs - rt.startMs))
    }

    function Br(tt, rt) {
      const Bt = [];
      for (const gt of tt)
        if (gt.type === st.e.Custom) {
          var kt;
          const tt = null === (kt = gt.data) || void 0 === kt ? void 0 : kt.tag,
            St = void 0 === tt ? void 0 : Ht[tt];
          void 0 !== St && Bt.push({
            kind: St,
            atMs: rt.toEpoch(gt.timestamp)
          })
        } else if (gt.type === st.e.Plugin) {
        var St, Nt;
        const tt = gt.data;
        "rrweb/console@1" !== (null === tt || void 0 === tt ? void 0 : tt.plugin) || "error" !== (null === (St = tt.payload) || void 0 === St ? void 0 : St.level) && "assert" !== (null === (Nt = tt.payload) || void 0 === Nt ? void 0 : Nt.level) || Bt.push({
          kind: "error",
          atMs: rt.toEpoch(gt.timestamp)
        })
      }
      return Bt
    }
    const kr = 3e6;
    class Sr {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kr;
        this.fetchUrls = tt, this.onUrls = rt, this.wallNowMs = Bt, this.refreshableAfterMs = kt, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Bt()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const tt = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        tt > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), tt) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(tt) {
        this.inFlight = !0;
        const rt = this.wallNowMs();
        this.lastRefreshWallMs = rt;
        let Bt = !1;
        tt().then((tt => {
          this.destroyed || (this.urlsFetchedAtWallMs = rt, this.onUrls(tt))
        })).catch((tt => {
          console.error("Failed to refresh the replay's URLs.", tt), Bt = !0
        })).finally((() => {
          this.inFlight = !1, Bt && this.request()
        }))
      }
    }
    class Nr {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kr;
        this.source = tt, this.description = rt, this.wallNowMs = Bt, this.refreshableAfterMs = kt, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(tt) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const rt = this.wallNowMs();
        for (const Bt of tt) this.entries.set(Bt.sequence, {
          urls: Bt,
          fetchedAtWallMs: rt
        })
      }
      get(tt) {
        const rt = this.getFresh(tt);
        return null !== rt ? rt : null === this.source || this.unavailable.has(tt) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(tt) {
        return null === this.getFresh(tt) && !this.unavailable.has(tt)
      }
      request(tt) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const rt = tt.filter((tt => this.needs(tt)));
        rt.length > 0 && this.fetch(this.source, rt.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(tt) {
        const rt = this.entries.get(tt);
        return void 0 === rt ? null : null === this.source || this.wallNowMs() - rt.fetchedAtWallMs < this.refreshableAfterMs ? rt.urls : null
      }
      fetch(tt, rt) {
        this.inFlight = !0;
        const Bt = this.wallNowMs();
        tt.load(rt).then((tt => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const kt = new Set;
          for (const rt of tt) this.entries.set(rt.sequence, {
            urls: rt,
            fetchedAtWallMs: Bt
          }), kt.add(rt.sequence);
          for (const Bt of rt) kt.has(Bt) || (console.warn(`Replay sequence ${Bt} has no ${this.description}.`), this.unavailable.add(Bt))
        })).catch((tt => {
          console.error(`Failed to fetch the replay's ${this.description}.`, tt), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class gr {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : kr;
        this.load = rt, this.onLoaded = Bt, this.onFailed = kt, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Lr([]), this.hidden = [], this.destroyed = !1, this.chunks = [...tt].sort(((tt, rt) => tt.startMs - rt.startMs)).map((tt => ({
          chunk: tt,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Nr(St, "telemetry URLs", Nt, gt), this.urls.reset(dr(tt))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((tt => "loaded" === tt.status)).length
      }
      update(tt, rt, Bt) {
        if (null === this.load || this.destroyed) return;
        const kt = rt.toPosition(tt),
          St = rt.toTime(kt - 1e4),
          Nt = rt.toTime(kt + 6e4 * Math.max(1, Bt)),
          gt = rt.toTime(kt + 12e4 * Math.max(1, Bt)),
          Lt = this.chunks.filter((tt => "idle" === tt.status && tt.chunk.endMs >= St && tt.chunk.startMs <= gt)).sort(((rt, Bt) => xr(tt, rt.chunk) - xr(tt, Bt.chunk)));
        this.urls.request(Lt.flatMap((tt => {
          var rt;
          let {
            chunk: Bt
          } = tt;
          return null !== (rt = Bt.sequence) && void 0 !== rt ? rt : []
        })));
        for (const Yt of Lt) {
          if (this.loading >= 3) return;
          const tt = Yt.chunk.startMs <= Nt ? this.getUrl(Yt.chunk) : null;
          null !== tt && this.startLoad(Yt, tt, this.load)
        }
      }
      replaceUrls(tt) {
        this.urls.reset(dr(tt));
        for (const rt of this.chunks) {
          const Bt = tt.find((tt => tt.startMs === rt.chunk.startMs && tt.endMs === rt.chunk.endMs));
          void 0 !== Bt && (rt.chunk = Bt, "failed" === rt.status && (rt.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(tt) {
        var rt;
        if (void 0 === tt.sequence) return null !== (rt = tt.url) && void 0 !== rt ? rt : null;
        const Bt = this.urls.get(tt.sequence);
        return "string" === typeof Bt ? null : Bt.url
      }
      startLoad(tt, rt, Bt) {
        tt.status = "loading", tt.attempts++, this.loading++, Bt(rt).then((rt => {
          this.destroyed || (tt.status = "loaded", tt.telemetry = rt, this.merge(), this.onLoaded())
        })).catch((rt => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${tt.chunk.startMs}-${tt.chunk.endMs}.`, rt), tt.status = tt.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const tt = function(tt) {
          const rt = [];
          let Bt = !1;
          for (const kt of tt) {
            const tt = rt.at(-1);
            if (null === kt.telemetry) {
              Bt = !1;
              continue
            }
            const St = Yr(kt.telemetry, kt.chunk);
            void 0 !== tt && Bt && kt.chunk.startMs <= tt.endMs + 1e3 ? (tt.telemetry.push(St), tt.endMs = kt.chunk.endMs) : (rt.push({
              telemetry: [St],
              endMs: kt.chunk.endMs
            }), Bt = !0)
          }
          return rt.map((tt => ({
            telemetry: Dr(Lr(tt.telemetry), tt.endMs),
            endMs: tt.endMs
          })))
        }(this.chunks);
        this.merged = Lr(tt.map((tt => tt.telemetry))), this.hidden = tt.flatMap((tt => function(tt, rt) {
          const Bt = [];
          let kt = null;
          for (const {
              atMs: St,
              event: Nt
            }
            of tt.events) "hidden" === Nt && null === kt ? kt = St : "visible" === Nt && null !== kt && (Bt.push({
            startMs: kt,
            endMs: St
          }), kt = null);
          return null !== kt && Bt.push({
            startMs: kt,
            endMs: rt
          }), Ct(Bt)
        }(tt.telemetry, tt.endMs)))
      }
    }

    function Lr(tt) {
      return {
        inputRecorded: tt.some((tt => tt.keys.length > 0)),
        frames: tt.flatMap((tt => tt.frames)),
        states: tt.flatMap((tt => tt.states)),
        events: tt.flatMap((tt => tt.events)),
        actions: tt.flatMap((tt => tt.actions)),
        keys: tt.flatMap((tt => tt.keys))
      }
    }

    function Yr(tt, rt) {
      const {
        actions: Bt
      } = tt;
      return !tt.inputRecorded || Bt.length > 0 && Bt[0].atMs <= rt.startMs + 1 ? tt : {
        ...tt,
        actions: [{
          atMs: rt.startMs,
          bits: 0
        }, ...Bt]
      }
    }

    function Dr(tt, rt) {
      const Bt = tt.actions.at(-1);
      return void 0 === Bt || 0 === Bt.bits ? tt : {
        ...tt,
        actions: [...tt.actions, {
          atMs: rt,
          bits: 0
        }]
      }
    }

    function dr(tt) {
      return tt.flatMap((tt => {
        let {
          sequence: rt,
          url: Bt
        } = tt;
        return void 0 === rt || void 0 === Bt ? [] : [{
          sequence: rt,
          url: Bt
        }]
      }))
    }

    function xr(tt, rt) {
      return tt < rt.startMs ? rt.startMs - tt : tt > rt.endMs ? 2 * (tt - rt.endMs) : 0
    }
    class nr {
      constructor(tt, rt, Bt, kt) {
        this.data = tt, this.domClock = rt, this.timeline = Bt, this.options = kt, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new gr(tt.telemetryChunks, kt.loadTelemetryChunk, (() => {
          this.rebuild()
        }), kt.onTelemetryFailed, kt.telemetryUrls), this.rebuild()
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
      update(tt, rt) {
        this.telemetry.update(tt, this.timeline, rt)
      }
      replaceTelemetryUrls(tt) {
        this.telemetry.replaceUrls(tt)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(tt) {
        return this.telemetry.hiddenRanges.some(Ur(tt))
      }
      isVideoGapAt(tt) {
        return this.videoGapRanges.some(Ur(tt))
      }
      rebuild() {
        const tt = this.telemetry.telemetry,
          rt = this.telemetry.hiddenRanges;
        var Bt, kt;
        this.videoGapRanges = vt(tt.frames, this.data.videoSegments, rt), null !== this.activity && (Bt = this.activity.hidden, kt = rt, Bt.length === kt.length && Bt.every(((tt, rt) => tt.startMs === kt[rt].startMs && tt.endMs === kt[rt].endMs))) || (this.activity = {
          hidden: rt,
          Kn: rr(this.data.domEvents, this.domClock, rt)
        }), this.inactiveRangeList = function(tt, rt, Bt, kt) {
          const St = [...rt];
          if (tt.length > 0) {
            let rt = Bt.startMs;
            for (const Nt of [...tt, {
                startMs: Bt.endMs,
                endMs: Bt.endMs
              }]) {
              const tt = Nt.startMs - 1e3;
              tt - rt >= kt && St.push({
                startMs: rt,
                endMs: tt
              }), rt = Math.max(rt, Nt.endMs)
            }
          }
          return Ct(St).filter((tt => tt.endMs - tt.startMs >= kt))
        }(this.activity.Kn, rt, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(tt) {
          const {
            timeline: rt
          } = tt;
          return [...Br(tt.domEvents, tt.domClock), ...tt.telemetry.events.filter((tt => {
            let {
              event: rt
            } = tt;
            return "contextLost" === rt
          })).map((tt => {
            let {
              atMs: rt
            } = tt;
            return {
              kind: "graphicsCrash",
              atMs: rt
            }
          })), ...tt.hidden.map((tt => ({
            kind: "hidden",
            atMs: tt.startMs,
            endMs: tt.endMs
          }))), ...tt.extraMarkers].filter((tt => tt.atMs >= rt.startMs && tt.atMs <= rt.endMs && (rt.contains(tt.atMs) || rt.contains(tt.atMs - 1)))).sort(((tt, rt) => tt.atMs - rt.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: tt,
          extraMarkers: this.data.markers,
          hidden: rt,
          timeline: this.timeline
        })
      }
    }

    function Ur(tt) {
      return rt => tt >= rt.startMs && tt < rt.endMs
    }
    class Mr {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (tt, rt, Bt) => {
            let {
              replayer: kt
            } = Bt;
            this.record(tt), rt && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(kt)
            })))
          }
        }
      }
      settle(tt) {
        const rt = tt.iframe.contentDocument;
        if (null === rt || void 0 === rt || !rt.documentElement.classList.contains("rrweb-paused")) return;
        const Bt = tt.getMetaData().startTime + tt.getCurrentTime();
        ! function(tt, rt, Bt, kt) {
          for (const St of tt) {
            const tt = St.effect,
              Nt = Bt.get(rt.getId(tt.target)),
              gt = void 0 === Nt ? 1 / 0 : kt - Nt,
              Lt = Math.min(Math.max(gt, Number(St.currentTime)), Number(tt.getComputedTiming().endTime));
            Number.isFinite(Lt) && (St.currentTime = Lt)
          }
        }(rt.getAnimations(), tt.getMirror(), this.addedAt, Bt)
      }
      record(tt) {
        if (tt.type === st.e.FullSnapshot) this.addedAt.clear();
        else if (tt.type === st.e.IncrementalSnapshot && tt.data.source === st.g.Mutation) {
          for (const {
              id: rt
            }
            of tt.data.removes) this.addedAt.delete(rt);
          for (const {
              node: rt
            }
            of tt.data.adds) this.addedAt.set(rt.id, tt.timestamp)
        }
      }
    }
    const ir = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Wr = new Set(["srcset", "imagesrcset"]),
      fr = new Set(["to", "from", "by", "values"]),
      Kr = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      Zr = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Xr = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Qr = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      wr = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      hr = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      Or = /^data:image\/(?!svg)/i,
      jr = "about:invalid";

    function Pr(tt, rt) {
      let {
        hosts: Bt
      } = rt, kt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const St = tt.trim();
      if (/[\\\u0000-\u001f]/.test(St)) return !1;
      if (!hr.test(St)) return !0;
      let Nt;
      try {
        Nt = new URL(St.startsWith("//") ? `https:${St}` : St)
      } catch {
        return !1
      }
      return "data:" === Nt.protocol ? kt ? "text/css" !== St.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Or.test(St) : "blob:" === Nt.protocol || ("http:" === Nt.protocol || "https:" === Nt.protocol) && Bt.some((tt => Nt.hostname === tt || Nt.hostname.endsWith(`.${tt}`)))
    }

    function cr(tt, rt) {
      return tt.replace(Zr, (function(tt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
        if (Pr(kt.slice(0, 7).find((tt => "string" === typeof tt)), rt, !0)) return tt;
        const Nt = tt.slice(0, 4).toLowerCase();
        return "url(" === Nt ? `url("${jr}")` : "@imp" === Nt ? `@import "${jr}"` : `"${jr}"`
      }))
    }

    function br(tt) {
      return wr.test(tt.replace(Zr, '""'))
    }

    function mr(tt) {
      let rt = "between";
      for (let Bt = 0; Bt < tt.length; Bt++) {
        const kt = tt[Bt];
        if ("/" === kt && "*" === tt[Bt + 1]) {
          if (Bt = tt.indexOf("*/", Bt + 2), -1 === Bt) return "open";
          Bt++, rt = "between"
        } else if ('"' === kt || "'" === kt) {
          for (Bt++; Bt < tt.length && tt[Bt] !== kt && !/[\n\r\f]/.test(tt[Bt]); Bt++) "\\" === tt[Bt] && Bt++;
          if (Bt >= tt.length) return "open";
          rt = "token"
        } else "\\" === kt ? (Bt++, rt = "token") : ";" === kt || "{" === kt || "}" === kt ? rt = "between" : /\s/.test(kt) || (rt = "token")
      }
      return rt
    }

    function yr(tt, rt) {
      const Bt = cr(tt, rt);
      if (br(Bt) || "open" === mr(Bt)) return "";
      if (!Bt.includes("\\")) return Bt;
      const kt = function(tt) {
        return tt.replace(Qr, ((tt, rt, Bt) => void 0 !== rt ? String.fromCodePoint(Math.min(parseInt(rt, 16), 1114111)) : null !== Bt && void 0 !== Bt ? Bt : ""))
      }(Bt);
      return cr(kt, rt) !== kt || br(kt) ? "" : Bt
    }

    function Fr(tt, rt) {
      const Bt = Xr.test(tt) ? yr(tt, rt) : tt;
      return Bt.split("/* rr_split */").every((tt => "between" === mr(tt))) ? Bt : ""
    }

    function pr(tt, rt, Bt) {
      if ("string" === typeof rt) {
        const kt = tt.toLowerCase();
        if (Kr.has(kt)) return null;
        if (Wr.has(kt)) return function(tt, rt) {
          return tt.split(",").every((tt => {
            const Bt = tt.trim().split(/\s+/)[0];
            return void 0 === Bt || "" === Bt || Pr(Bt, rt)
          }))
        }(rt, Bt) ? rt : null;
        if (fr.has(kt)) {
          return rt.split(";").every((tt => Pr(tt, Bt))) ? pr("", rt, Bt) : null
        }
        return ir.has(kt) ? Pr(rt, Bt) ? rt : null : "_csstext" === kt ? Fr(rt, Bt) : Xr.test(rt) ? yr(rt, Bt) : rt
      }
      if (Array.isArray(rt)) return rt.map((tt => pr("", tt, Bt)));
      if (null !== rt && "object" === typeof rt) {
        const kt = "style" === tt.toLowerCase(),
          St = {};
        for (const [tt, gt] of Object.entries(rt)) St[tt] = pr(kt ? "" : tt, gt, Bt);
        const {
          id: Nt
        } = St;
        if ("number" === typeof Nt && Bt.styleTextIds.has(Nt))
          for (const tt of ["textContent", "value"]) {
            const rt = St[tt];
            "string" === typeof rt && (St[tt] = Fr(rt, Bt))
          }
        return St
      }
      return rt
    }

    function ar(tt, rt) {
      const Bt = (tt, kt) => {
        if (null === tt || "object" !== typeof tt) return;
        const St = tt;
        if (rt(St, kt), Array.isArray(St.childNodes))
          for (const rt of St.childNodes) Bt(rt, St.id)
      };
      for (const kt of tt) {
        const tt = kt.data;
        if (kt.type === st.e.FullSnapshot) Bt(null === tt || void 0 === tt ? void 0 : tt.node, null);
        else if (kt.type === st.e.IncrementalSnapshot && Array.isArray(null === tt || void 0 === tt ? void 0 : tt.adds))
          for (const rt of tt.adds) Bt(null === rt || void 0 === rt ? void 0 : rt.node, null === rt || void 0 === rt ? void 0 : rt.parentId)
      }
    }

    function sr(tt) {
      const rt = new Set,
        Bt = [];
      ar(tt, ((tt, kt) => {
        let {
          id: St,
          tagName: Nt
        } = tt;
        "number" === typeof St && ("string" === typeof Nt && "style" === Nt.toLowerCase() && rt.add(St), Bt.push({
          id: St,
          parentId: kt
        }))
      }));
      const kt = new Set;
      for (const {
          id: St,
          parentId: Nt
        }
        of Bt) "number" === typeof Nt && rt.has(Nt) && kt.add(St);
      return kt
    }
    const Cr = {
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
      Vr = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      Tr = "(min-width: 0px)",
      ur = "(not (min-width: 0px))",
      Jr = /@media\b[^{;]*/gi,
      Ar = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      qr = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      zr = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function lr(tt) {
      const rt = tt.attributes,
        Bt = null === rt || void 0 === rt ? void 0 : rt.rel,
        kt = null === rt || void 0 === rt ? void 0 : rt.href;
      return "link" === tt.tagName && "string" === typeof Bt && Bt.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kt ? kt : null
    }

    function or(tt) {
      const rt = new Map;
      ar(tt, (tt => {
        const Bt = lr(tt);
        null !== Bt && rt.set(tt.id, Bt)
      }));
      const Bt = new Map;
      for (const St of tt) {
        const tt = St.data;
        if (St.type === st.e.IncrementalSnapshot && (null === tt || void 0 === tt ? void 0 : tt.source) === st.g.Mutation)
          for (const St of null !== (kt = tt.attributes) && void 0 !== kt ? kt : []) {
            var kt;
            const tt = St.attributes._cssText,
              Nt = rt.get(St.id);
            "string" !== typeof tt || void 0 === Nt || Bt.has(Nt) || Bt.set(Nt, tt)
          }
      }
      return Bt
    }

    function er(tt, rt, Bt) {
      var kt;
      if ("string" === typeof tt) {
        if (!rt) return tt;
        const kt = function(tt) {
          return tt.replace(qr, "$1-webkit-mask-clip: $3; $2")
        }(tt);
        return null === Bt.pointer ? kt : function(tt, rt) {
          return tt.replace(Jr, (tt => tt.replace(Ar, ((tt, Bt, kt) => {
            const St = Bt.toLowerCase(),
              Nt = Cr[rt][St];
            if (void 0 === kt) return "none" === Nt ? ur : Tr;
            const gt = kt.toLowerCase();
            return Vr[St].includes(gt) ? gt === Nt ? Tr : ur : tt
          }))))
        }(kt, Bt.pointer)
      }
      if (Array.isArray(tt)) {
        let rt = !1;
        const kt = tt.map((tt => {
          const kt = er(tt, !1, Bt);
          return rt ||= kt !== tt, kt
        }));
        return rt ? kt : tt
      }
      if (null === tt || "object" !== typeof tt) return tt;
      const St = function(tt, rt) {
          const Bt = tt.attributes,
            kt = lr(tt),
            St = null !== kt && void 0 === (null === Bt || void 0 === Bt ? void 0 : Bt._cssText) ? rt.sheets.get(kt) : void 0;
          return void 0 === St ? tt : {
            ...tt,
            attributes: {
              ...Bt,
              _cssText: St
            }
          }
        }(tt, Bt),
        {
          id: Nt
        } = St,
        gt = "number" === typeof Nt && Bt.styleTextIds.has(Nt);
      let Lt = null;
      for (const [Yt, Dt] of Object.entries(St)) {
        const tt = er(Dt, zr.has(Yt) || gt && ("textContent" === Yt || "value" === Yt), Bt);
        tt !== Dt && (Lt ??= {
          ...St
        }, Lt[Yt] = tt)
      }
      return null !== (kt = Lt) && void 0 !== kt ? kt : St
    }
    const Hr = "brv-styles",
      vr = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ir = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${vr.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Gr {
      static create(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        if (!rt.some((tt => tt.type === st.e.FullSnapshot))) return null;
        const Yt = function(tt, rt) {
          const Bt = {
            sheets: or(tt),
            styleTextIds: sr(tt),
            pointer: rt
          };
          return tt.map((tt => {
            if (tt.type !== st.e.FullSnapshot && tt.type !== st.e.IncrementalSnapshot) return tt;
            const rt = er(tt.data, !1, Bt);
            return rt === tt.data ? tt : {
              ...tt,
              data: rt
            }
          }))
        }(function(tt, rt) {
          const Bt = {
            hosts: rt,
            styleTextIds: sr(tt)
          };
          return tt.map((tt => tt.type === st.e.Meta ? tt : {
            ...tt,
            data: pr("data", tt.data, Bt)
          }))
        }(rt, Nt), Bt);
        return new Gr(tt, Yt, kt, St, gt, Lt)
      }
      constructor(tt, rt, Bt, kt, St, Nt) {
        var gt, Lt, Yt, Dt;
        this.domClock = Bt, this.canvasSelectors = kt, this.videoLayer = St, this.replayer = void 0, this.pausedAnimations = new Mr, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (gt = null === (Lt = rt[0]) || void 0 === Lt ? void 0 : Lt.timestamp) && void 0 !== gt ? gt : 0, this.lastDomMs = null !== (Yt = null === (Dt = rt.at(-1)) || void 0 === Dt ? void 0 : Dt.timestamp) && void 0 !== Yt ? Yt : 0, this.replayer = new st.k(rt, {
          root: tt,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: vr
        }), this.replayer.on("resize", (tt => {
          const {
            width: rt,
            height: Bt
          } = tt;
          Nt({
            width: rt,
            height: Bt
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(tt, rt) {
        const Bt = this.domOffsetAt(tt);
        rt ? this.replayer.play(Bt) : this.replayer.pause(Bt), this.lastDomCheckMs = performance.now()
      }
      update(tt, rt, Bt) {
        Bt - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Bt, this.placeVideoOverCanvas()), rt && Bt - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Bt, this.checkDrift(tt))
      }
      setSpeed(tt) {
        this.replayer.setConfig({
          speed: tt
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(tt) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(tt)) - this.firstDomMs)
      }
      checkDrift(tt) {
        const rt = this.domOffsetAt(tt);
        rt >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - rt) > 400 && this.replayer.play(rt)
      }
      placeVideoOverCanvas() {
        const tt = this.replayer.iframe.contentDocument,
          rt = null === tt ? null : function(tt, rt) {
            for (const Bt of rt) {
              const rt = tt.querySelector(Bt);
              if (null !== rt) return rt
            }
            return null
          }(tt, this.canvasSelectors),
          Bt = this.videoLayer.element;
        null !== rt ? (Bt.previousSibling !== rt && rt.after(Bt), Bt.style.display = "", Bt.style.left = `${rt.offsetLeft}px`, Bt.style.top = `${rt.offsetTop}px`, Bt.style.width = `${rt.offsetWidth}px`, Bt.style.height = `${rt.offsetHeight}px`) : Bt.style.display = "none"
      }
    }
    const Rr = {
      width: 1280,
      height: 720
    };
    class Er {
      constructor(tt, rt) {
        this.root = tt, this.onViewportChanged = rt, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", tt.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(tt)
      }
      setViewport(tt) {
        var rt;
        null === tt || tt.width <= 0 || tt.height <= 0 || tt.width === (null === (rt = this.viewport) || void 0 === rt ? void 0 : rt.width) && tt.height === this.viewport.height || (this.viewport = tt, this.element.style.width = `${tt.width}px`, this.element.style.height = `${tt.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var tt;
        const rt = null !== (tt = this.viewport) && void 0 !== tt ? tt : Rr,
          Bt = this.root.getBoundingClientRect(),
          kt = Math.min(Bt.width / rt.width, Bt.height / rt.height),
          St = (Bt.width - rt.width * kt) / 2,
          Nt = (Bt.height - rt.height * kt) / 2;
        this.element.style.transform = `translate(${St}px, ${Nt}px) scale(${kt})`
      }
    }
    class tB {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kr;
        this.urls = void 0, this.urls = new Nr(tt, "video URLs", rt, Bt)
      }
      reset(tt) {
        this.urls.reset(tt.flatMap((tt => {
          var rt;
          return null !== (rt = function(tt) {
            return "url" in tt ? null === tt.url ? null : {
              sequence: tt.sequence,
              url: tt.url
            } : void 0 === tt.partUrls ? null : {
              sequence: tt.sequence,
              partUrls: tt.partUrls
            }
          }(tt)) && void 0 !== rt ? rt : []
        })))
      }
      get(tt) {
        return this.urls.get(tt)
      }
      update(tt, rt, Bt) {
        this.urls.request(function(tt, rt, Bt, kt) {
          return tt.filter((tt => tt.endMs > rt && tt.startMs < rt + Bt && kt(tt.sequence))).map((tt => tt.sequence))
        }(tt, rt, 12e4 * Math.max(1, Bt), (tt => this.urls.needs(tt))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function rB(tt, rt, Bt) {
      const kt = [];
      let St = tt.length,
        Nt = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, tt.length)
      }, (() => (async () => {
        for (; Nt < St;) {
          const Lt = Nt++;
          try {
            kt[Lt] = await rt(tt[Lt], Bt)
          } catch (gt) {
            if (Bt.aborted) throw gt;
            console.warn(`Replay video part ${Lt} failed to load; playing the parts before it.`, gt), St = Math.min(St, Lt)
          }
        }
      })()))), kt.slice(0, St)
    }

    function BB(tt) {
      const rt = [];
      let Bt = 0;
      for (const dt of tt) rt.push(Bt), Bt += dt.byteLength;
      let kt = 0;
      const St = Bt => {
          for (; rt[kt] > Bt;) kt--;
          for (; kt + 1 < rt.length && rt[kt + 1] <= Bt;) kt++;
          return tt[kt][Bt - rt[kt]]
        },
        Nt = tt => St(tt) * 2 ** 24 + 65536 * St(tt + 1) + 256 * St(tt + 2) + St(tt + 3);
      let gt = 0,
        Lt = !1,
        Yt = !1,
        Dt = 0;
      for (; gt + 8 <= Bt;) {
        const tt = String.fromCharCode(St(gt + 4), St(gt + 5), St(gt + 6), St(gt + 7));
        let rt = Nt(gt);
        if (1 === rt) {
          if (gt + 16 > Bt) break;
          rt = Nt(gt + 8) * 2 ** 32 + Nt(gt + 12)
        } else 0 === rt && (rt = Bt - gt);
        if (rt < 8 || gt + rt > Bt) break;
        gt += rt, "moov" === tt ? Lt = !0 : "moof" === tt ? Yt = !0 : "mdat" === tt && Yt ? (Yt = !1, Dt = gt) : !Yt && Dt > 0 && (Dt = gt)
      }
      return Lt && Dt > 0 ? Dt : null
    }
    async function kB(tt, rt) {
      const Bt = await fetch(tt, {
        signal: rt
      });
      if (!Bt.ok) throw new Error(`HTTP ${Bt.status}`);
      return Bt.arrayBuffer()
    }
    class SB {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kB,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = tt, this.capacity = rt, this.blobs = new Map
      }
      get(tt, rt) {
        const Bt = NB(tt, rt),
          kt = this.blobs.get(Bt);
        return void 0 === kt ? null : (this.remember(Bt, kt), kt)
      }
      async load(tt, rt, Bt) {
        const kt = await rB(rt, this.fetchPart, Bt),
          St = function(tt) {
            const rt = tt.map((tt => new Uint8Array(tt))),
              Bt = BB(rt);
            return null === Bt ? null : new Blob(function(tt, rt) {
              const Bt = [];
              let kt = rt;
              for (const St of tt) {
                if (kt <= 0) break;
                Bt.push(St.byteLength <= kt ? St : St.subarray(0, kt)), kt -= St.byteLength
              }
              return Bt
            }(rt, Bt), {
              type: "video/mp4"
            })
          }(kt);
        return null !== St && kt.length === rt.length && this.remember(NB(tt, rt.length), St), St
      }
      remember(tt, rt) {
        this.blobs.delete(tt), this.blobs.set(tt, rt), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function NB(tt, rt) {
      return `${tt}/${rt}`
    }

    function gB(tt) {
      const rt = function(tt) {
        return tt.map(((rt, Bt) => {
          const kt = tt[Bt + 1];
          return void 0 === kt ? rt.endMs : Math.min(rt.endMs, kt.startMs)
        }))
      }(tt);
      return tt.map(((tt, Bt) => ({
        ...tt,
        endMs: rt[Bt]
      }))).filter((tt => tt.endMs > tt.startMs))
    }

    function LB(tt, rt) {
      let Bt = 0,
        kt = tt.length - 1;
      for (; Bt <= kt;) {
        const St = Bt + kt >> 1,
          Nt = tt[St];
        if (rt < Nt.startMs) kt = St - 1;
        else {
          if (!(rt >= Nt.endMs)) return Nt;
          Bt = St + 1
        }
      }
      return null
    }

    function YB(tt, rt) {
      return (rt - tt.startMs) / 1e3
    }

    function DB(tt) {
      return Math.max(.4, .1 * tt)
    }

    function dB(tt) {
      return Math.max(.0625, Math.min(16, tt))
    }
    class xB {
      constructor(tt, rt, Bt, kt, St, Nt, gt) {
        this.still = rt, this.clock = Bt, this.frameDurationS = kt, this.wallNowMs = St, this.onLoadFailed = gt, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new SB, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = gB(tt), this.segmentUrls = new tB(Nt), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(tt) {
        var rt, Bt;
        const kt = null !== (rt = null !== (Bt = LB(this.segments, tt)) && void 0 !== Bt ? Bt : this.segments.find((rt => rt.startMs > tt))) && void 0 !== rt ? rt : this.segments.at(-1);
        return void 0 === kt ? null : {
          width: kt.width,
          height: kt.height
        }
      }
      failedAt(tt) {
        const rt = LB(this.segments, tt);
        return null !== rt && this.failed.has(rt.sequence)
      }
      replaceSegments(tt, rt) {
        for (const Bt of this.slots.values()) this.release(Bt);
        this.slots.clear(), this.failed.clear(), this.segments = gB(tt), this.segmentUrls.reset(this.segments), this.still = rt
      }
      update(tt) {
        var rt, Bt;
        this.segmentUrls.update(this.segments, tt, this.clock.speed);
        const kt = LB(this.segments, tt),
          St = function(tt, rt) {
            const Bt = tt.find((tt => tt.startMs > rt));
            return void 0 === Bt ? null : Bt.startMs - rt <= ("parts" in Bt ? 15e3 : 8e3) ? Bt : null
          }(this.segments, tt);
        this.evictExcept([kt, St, null !== (rt = null === (Bt = this.shown) || void 0 === Bt ? void 0 : Bt.segment) && void 0 !== rt ? rt : null]), null !== St && this.getSlot(St), this.showStill(null === kt ? function(tt, rt, Bt) {
          if (null === rt) return null;
          const kt = tt.at(-1);
          return void 0 === kt ? Bt >= rt.atMs - 1e4 ? rt : null : Bt >= kt.endMs && Math.abs(rt.atMs - kt.endMs) <= 1e4 ? rt : null
        }(this.segments, this.still, tt) : null);
        const Nt = null === kt ? null : this.getSlot(kt);
        if (null !== Nt) {
          this.sync(Nt, YB(Nt.segment, tt)), Nt.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Nt.video.seeking && this.show(Nt);
          for (const tt of this.slots.values()) tt === Nt || tt.video.paused || tt.video.pause()
        } else {
          null === kt && this.show(null);
          for (const tt of this.slots.values()) tt.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: tt,
          sumAbsDriftMs: rt,
          maxAbsDriftMs: Bt,
          withinOneFrame: kt,
          seeks: St
        } = this.stats;
        return {
          frames: tt,
          meanAbsDriftMs: 0 === tt ? 0 : rt / tt,
          maxAbsDriftMs: Bt,
          withinOneFrame: 0 === tt ? 1 : kt / tt,
          seeks: St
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
        for (const tt of this.slots.values()) this.release(tt);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(tt, rt) {
        const {
          video: Bt
        } = tt;
        if (Bt.seeking) return;
        const {
          playing: kt,
          speed: St
        } = this.clock, Nt = kt && St < 16, gt = function(tt) {
          let {
            targetS: rt,
            currentS: Bt,
            playing: kt,
            speed: St,
            frameDurationS: Nt
          } = tt;
          const gt = Bt - rt;
          if (!kt) return Math.abs(gt) > Nt / 2 ? {
            kind: "seek",
            mediaTimeS: rt
          } : {
            kind: "none"
          };
          if (Math.abs(gt) > DB(St)) return {
            kind: "seek",
            mediaTimeS: rt
          };
          if (Math.abs(gt) < Nt / 4) return {
            kind: "rate",
            playbackRate: dB(St)
          };
          const Lt = St - gt / .5;
          return {
            kind: "rate",
            playbackRate: dB(Math.max(.5 * St, Math.min(1.5 * St, Lt)))
          }
        }({
          targetS: rt,
          currentS: Bt.currentTime,
          playing: Nt,
          speed: St,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === gt.kind) {
          const rt = this.seekLatencyS * St,
            Lt = kt ? Nt ? Math.min(rt, DB(St) / 2) : rt : 0;
          tt.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Nt && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Bt.currentTime = Math.max(0, gt.mediaTimeS + Lt)
        } else "rate" === gt.kind && Math.abs(Bt.playbackRate - gt.playbackRate) > .001 && (Bt.playbackRate = gt.playbackRate);
        Nt && Bt.paused && Bt.currentTime < Bt.duration ? (Bt.playbackRate = dB(St), Bt.play().catch((tt => {
          console.warn("Replay video refused to play.", tt)
        }))) : Nt || Bt.paused || Bt.pause()
      }
      getSlot(tt) {
        const rt = this.slots.get(tt.sequence);
        if (void 0 !== rt) return rt;
        const Bt = "parts" in tt ? this.blobs.get(tt.sequence, tt.parts) : null,
          kt = null === Bt ? this.segmentUrls.get(tt.sequence) : null;
        if ("pending" === kt) return null;
        if ("failed" === kt) return this.failed.has(tt.sequence) || (console.error(`Replay video segment ${tt.sequence} has no URLs to load.`), this.markFailed(tt)), null;
        const St = document.createElement("video");
        St.className = "brv-video", St.muted = !0, St.playsInline = !0, St.preload = "auto", St.disablePictureInPicture = !0;
        const Nt = {
          segment: tt,
          video: St,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Bt ? this.playBlob(Nt, Bt) : null !== kt && ("url" in kt ? St.src = kt.url : this.loadParts(Nt, kt.partUrls)), St.addEventListener("seeked", (() => {
          if (null !== Nt.seekStartedWallMs) {
            const tt = (this.wallNowMs() - Nt.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, tt), Nt.seekStartedWallMs = null
          }
        })), St.addEventListener("loadeddata", (() => {
          this.slots.get(tt.sequence) === Nt && this.failed.delete(tt.sequence)
        })), St.addEventListener("error", (() => {
          this.slots.get(tt.sequence) === Nt && (console.error(`Replay video segment ${tt.sequence} failed to load.`, St.error), this.markFailed(tt))
        })), this.watchFrames(Nt), this.element.appendChild(St), this.slots.set(tt.sequence, Nt), Nt
      }
      loadParts(tt, rt) {
        this.blobs.load(tt.segment.sequence, rt, tt.abort.signal).then((rt => {
          if (this.slots.get(tt.segment.sequence) === tt) return null === rt ? (console.error(`Replay video segment ${tt.segment.sequence} has no playable parts.`), void this.markFailed(tt.segment)) : void this.playBlob(tt, rt)
        }), (rt => {
          this.slots.get(tt.segment.sequence) === tt && (console.error(`Replay video segment ${tt.segment.sequence} failed to load.`, rt), this.markFailed(tt.segment))
        }))
      }
      playBlob(tt, rt) {
        tt.objectUrl = URL.createObjectURL(rt), tt.video.src = tt.objectUrl
      }
      markFailed(tt) {
        this.failed.add(tt.sequence), this.onLoadFailed()
      }
      showStill(tt) {
        const rt = null !== tt && tt.url !== this.failedStillUrl ? tt : null;
        null !== rt && this.stillImage.getAttribute("src") !== rt.url && (this.stillImage.src = rt.url);
        const Bt = null !== rt && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Bt !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Bt), this.stillShown = Bt)
      }
      show(tt) {
        var rt;
        this.shown !== tt && (null === (rt = this.shown) || void 0 === rt || rt.video.classList.remove("brv-video-shown"), null === tt || void 0 === tt || tt.video.classList.add("brv-video-shown"), this.shown = tt)
      }
      evictExcept(tt) {
        for (const [rt, Bt] of this.slots) tt.includes(Bt.segment) || (this.release(Bt), this.slots.delete(rt))
      }
      release(tt) {
        this.shown === tt && (this.shown = null), tt.abort.abort(), tt.video.pause(), tt.video.removeAttribute("src"), tt.video.load(), tt.video.remove(), null !== tt.objectUrl && URL.revokeObjectURL(tt.objectUrl)
      }
      watchFrames(tt) {
        const {
          video: rt
        } = tt;
        if ("function" !== typeof rt.requestVideoFrameCallback) return;
        const Bt = (kt, St) => {
          if (!this.slots.has(tt.segment.sequence)) return;
          const Nt = rt.ownerDocument.defaultView,
            gt = null === Nt ? 0 : Nt.performance.timeOrigin - performance.timeOrigin,
            Lt = YB(tt.segment, this.clock.timeAtWall(St.expectedDisplayTime + gt)),
            Yt = this.lastPresented,
            Dt = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Yt && Yt.slot === tt && Dt && this.clock.playing && St.mediaTime > Yt.mediaTimeS) {
            const tt = Math.abs(function(tt, rt, Bt) {
              return Bt < tt ? 1e3 * (Bt - tt) : 1e3 * Math.max(0, Bt - rt)
            }(Yt.mediaTimeS, St.mediaTime, Yt.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += tt, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, tt), tt <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: tt,
            mediaTimeS: St.mediaTime,
            clockMediaTimeS: Lt
          }, rt.requestVideoFrameCallback(Bt)
        };
        rt.requestVideoFrameCallback(Bt)
      }
    }
    const nB = 1 / 30,
      UB = ["#noa-canvas", "#noa-container"];
    class MB {
      constructor(tt, rt) {
        var Bt, kt, St, Nt, gt, Lt, Yt, Dt;
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.kn = () => {
          this.frame = requestAnimationFrame(this.kn);
          const tt = performance.now();
          this.applySkips();
          const rt = this.clock.timeMs();
          this.annotations.update(rt, this.clock.speed), this.videoLayer.update(rt), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(rt)) : this.domLayer.update(rt, this.clock.playing, tt);
          const Bt = this.getState();
          (null === this.lastState || function(tt, rt) {
            return Object.keys(tt).some((Bt => "positionMs" === Bt ? Math.floor(tt.positionMs / 1e3) !== Math.floor(rt.positionMs / 1e3) : tt[Bt] !== rt[Bt]))
          }(Bt, this.lastState)) && this.emitState(Bt)
        };
        const xt = () => performance.now();
        this.lowFps = null !== (Bt = dt.lowFps) && void 0 !== Bt ? Bt : 25;
        const nt = new qt(rt.domEvents);
        this.timeline = new Vt(rt.windows.length > 0 ? rt.windows : [ut(rt, nt)]), this.chapters = [...rt.chapters].sort(((tt, rt) => tt.startMs - rt.startMs)), this.annotations = new nr(rt, nt, this.timeline, {
          inactivityThresholdMs: null !== (kt = dt.inactivityThresholdMs) && void 0 !== kt ? kt : 1e4,
          loadTelemetryChunk: null !== (St = dt.loadTelemetryChunk) && void 0 !== St ? St : null,
          telemetryUrls: null !== (Nt = dt.telemetryUrls) && void 0 !== Nt ? Nt : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Sr(null !== (gt = dt.refreshUrls) && void 0 !== gt ? gt : null, (tt => {
          this.videoLayer.replaceSegments(Tt(tt.videoSegments), tt.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(tt.telemetryChunks)
        })), this.clock = new Jt(this.timeline.startMs, xt), this.stage = new Er(tt, (() => {
          var tt;
          null === (tt = this.domLayer) || void 0 === tt || tt.invalidateCanvasRect()
        })), this.videoLayer = new xB(Tt(rt.videoSegments), rt.still, this.clock, nB, xt, null !== (Lt = dt.segmentUrls) && void 0 !== Lt ? Lt : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Gr.create(this.stage.element, rt.domEvents, rt.recordedPointer, nt, null !== (Yt = dt.canvasSelectors) && void 0 !== Yt ? Yt : UB, null !== (Dt = dt.resourceHosts) && void 0 !== Dt ? Dt : [], this.videoLayer, (tt => {
          this.stage.setViewport(tt)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.kn()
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
      subscribe(tt) {
        return this.listeners.add(tt), tt(this.getState()), () => {
          this.listeners.delete(tt)
        }
      }
      getState() {
        const tt = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(tt),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(tt),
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
      seekToPosition(tt) {
        this.seekToTime(this.timeline.toTime(tt))
      }
      seekBy(tt) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + tt)
      }
      stepFrame(tt) {
        this.clock.pause(), this.seekBy(tt * nB * 1e3)
      }
      setSpeed(tt) {
        var rt;
        this.clock.setSpeed(tt), null === (rt = this.domLayer) || void 0 === rt || rt.setSpeed(tt), this.emit()
      }
      setSkipInactive(tt) {
        this.skipInactive = tt, this.emit()
      }
      goToChapter(tt) {
        const rt = this.clock.timeMs(),
          Bt = 1 === tt ? this.chapters.find((tt => tt.startMs > rt + 500)) : this.chapters.findLast((tt => tt.startMs < rt - 2e3));
        void 0 !== Bt && this.seekToTime(Bt.startMs)
      }
      destroy() {
        var tt;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (tt = this.domLayer) || void 0 === tt || tt.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(tt) {
        return this.annotations.isHiddenAt(tt) ? "tabHidden" : this.videoLayer.failedAt(tt) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(tt) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var tt;
        if (!this.clock.playing) return;
        const rt = this.clock.timeMs(),
          Bt = this.timeline.nextPlayableTime(rt);
        if (null === Bt) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const kt = this.skipInactive ? this.annotations.inactiveRanges.find((tt => Bt >= tt.startMs && Bt < tt.endMs - 500)) : void 0,
          St = null !== (tt = null === kt || void 0 === kt ? void 0 : kt.endMs) && void 0 !== tt ? tt : Bt;
        St !== rt && this.seekToTime(St)
      }
      seekToTime(tt) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, tt))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var tt;
        null === (tt = this.domLayer) || void 0 === tt || tt.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(tt) {
        this.lastState = tt;
        for (const rt of this.listeners) rt(tt)
      }
    }
    const iB = 2500,
      WB = 5;

    function fB(tt) {
      let {
        label: rt,
        held: Bt,
        wide: kt = !1
      } = tt;
      return (0, Wt.jsx)("span", {
        className: `brv-key${Bt?" brv-key-held":""}${kt?" brv-key-wide":""}`,
        children: rt
      })
    }
    const KB = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function ZB(tt) {
      const [rt, Bt] = (0, kt.useState)({
        bits: 0,
        presses: []
      });
      return (0, kt.useEffect)((() => {
        let rt = 0,
          kt = "";
        const St = () => {
          rt = requestAnimationFrame(St);
          const Nt = tt.timeline.toTime(tt.getPositionMs()),
            {
              actions: gt,
              keys: Lt
            } = tt.input,
            nt = function(tt, rt) {
              const Bt = Dt(tt, rt);
              return Bt < 0 ? 0 : tt[Bt].bits
            }(gt, Nt),
            Ut = function(tt, rt, Bt, kt) {
              const St = Math.floor(rt / Bt) * Bt,
                Nt = new Map;
              for (let gt = Dt(tt, St + Bt); gt >= 0 && tt[gt].atMs >= St; gt--) {
                const rt = tt[gt];
                if (!rt.down || !rt.inPlay || rt.atMs === St + Bt) continue;
                const kt = {
                    code: rt.code,
                    unbound: Yt(rt)
                  },
                  Lt = dt(kt),
                  Dt = Nt.get(Lt);
                void 0 === Dt ? Nt.set(Lt, {
                  key: kt,
                  presses: 1
                }) : Dt.presses++
              }
              return [...Nt].sort(((tt, rt) => xt([tt[0], tt[1].presses], [rt[0], rt[1].presses]))).slice(0, kt).map((tt => {
                let [, {
                  key: rt
                }] = tt;
                return rt
              }))
            }(Lt, Nt, iB, WB),
            Mt = `${nt};${Ut.map((tt=>dt(tt))).join(",")}`;
          Mt !== kt && (kt = Mt, Bt({
            bits: nt,
            presses: Ut
          }))
        };
        return St(), () => {
          cancelAnimationFrame(rt)
        }
      }), [tt]), rt
    }

    function XB(tt) {
      let {
        controller: rt,
        labels: Bt
      } = tt;
      const {
        bits: kt,
        presses: St
      } = ZB(rt), Nt = tt => function(tt, rt) {
        return 0 !== (tt & 1 << gt.indexOf(rt))
      }(kt, tt);
      return (0, Wt.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Wt.jsx)("div", {
          className: "brv-input-slot",
          children: St.map((tt => {
            const rt = Ut(tt.code);
            return (0, Wt.jsx)("span", {
              className: tt.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: tt.unbound ? Bt.unboundKey(rt) : rt
            }, dt(tt))
          }))
        }), (0, Wt.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Wt.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Wt.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Wt.jsx)(fB, {
                label: "W",
                held: Nt("forward")
              })
            }), (0, Wt.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Wt.jsx)(fB, {
                label: "A",
                held: Nt("left")
              }), (0, Wt.jsx)(fB, {
                label: "S",
                held: Nt("backward")
              }), (0, Wt.jsx)(fB, {
                label: "D",
                held: Nt("right")
              })]
            }), (0, Wt.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Wt.jsx)(fB, {
                label: "Shift",
                held: Nt("sprint")
              }), (0, Wt.jsx)(fB, {
                label: "Ctrl",
                held: Nt("crouch")
              }), (0, Wt.jsx)(fB, {
                label: "Space",
                held: Nt("jump"),
                wide: !0
              })]
            })]
          }), (0, Wt.jsx)("div", {
            className: "brv-mouse",
            children: KB.map((tt => {
              let {
                action: rt,
                className: Bt
              } = tt;
              return (0, Wt.jsx)("span", {
                className: `${Bt}${Nt(rt)?" brv-key-held":""}`
              }, rt)
            }))
          })]
        })]
      })
    }
    const QB = {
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
      fps: tt => `${tt} FPS`,
      keys: "Keys",
      unboundKey: tt => `${tt} does nothing here`,
      unboundKeys: tt => `${tt} did nothing`
    };

    function wB(tt) {
      let {
        path: rt
      } = tt;
      return (0, Wt.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Wt.jsx)("path", {
          d: rt
        })
      })
    }
    const hB = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function OB(tt) {
      let {
        label: rt,
        onClick: Bt,
        children: kt
      } = tt;
      return (0, Wt.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: rt,
        "aria-label": rt,
        onClick: Bt,
        children: kt
      })
    }

    function jB(tt) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === tt ? document.exitFullscreen() : tt.requestFullscreen()).catch((tt => {
        console.warn("Couldn't toggle fullscreen.", tt)
      }))
    }

    function PB(tt) {
      let {
        data: rt,
        className: Bt,
        autoPlay: St = !1,
        options: Nt,
        labels: gt = QB,
        onController: Lt
      } = tt;
      const Yt = (0, kt.useRef)(null),
        Dt = (0, kt.useRef)(null),
        dt = (0, kt.useRef)(Nt);
      dt.current = Nt;
      const xt = (0, kt.useRef)(St);
      xt.current = St;
      const nt = (0, kt.useRef)(Lt);
      nt.current = Lt;
      const [Ut, Mt] = (0, kt.useState)(null), [it, ft] = (0, kt.useState)(null), [Zt, Xt] = (0, kt.useState)(!0), Qt = () => {
        Xt((tt => !tt))
      };
      (0, kt.useEffect)((() => {
        var tt;
        ! function(tt) {
          if (null !== tt.getElementById(Hr)) return;
          const rt = tt.createElement("style");
          rt.id = Hr, rt.textContent = Ir, tt.head.appendChild(rt)
        }(document);
        const Bt = new MB(Yt.current, rt, dt.current),
          kt = Bt.subscribe(ft);
        return Mt(Bt), null === (tt = nt.current) || void 0 === tt || tt.call(nt, Bt), xt.current && Bt.play(), Dt.current.focus({
          preventScroll: !0
        }), () => {
          var tt;
          kt(), Bt.destroy(), null === (tt = nt.current) || void 0 === tt || tt.call(nt, null)
        }
      }), [rt]);
      const ht = null !== Ut && Ut.input.inputRecorded,
        Ot = null === Ut || null === it ? void 0 : Ut.chapters.findLast((tt => Ut.timeline.toPosition(tt.startMs) <= it.positionMs));
      return (0, Wt.jsxs)("div", {
        ref: Dt,
        className: void 0 === Bt ? "brv-player" : `brv-player ${Bt}`,
        tabIndex: 0,
        onKeyDown: tt => {
          if (tt.target instanceof HTMLSelectElement) return;
          if (" " === tt.key && tt.target !== tt.currentTarget && tt.target instanceof HTMLButtonElement) return;
          const rt = function(tt) {
            let {
              key: rt,
              shiftKey: Bt,
              ctrlKey: kt,
              metaKey: St,
              altKey: Nt
            } = tt;
            if (kt || St || Nt) return null;
            const gt = Number(rt) - 1;
            if (/^[1-9]$/.test(rt) && gt < pt.length) return {
              type: "setSpeed",
              speed: pt[gt]
            };
            switch (rt.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Bt ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Bt ? 1e3 : 5e3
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
                  type: "chapter", direction: Bt ? -1 : 1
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
          }(tt);
          null !== rt && null !== Ut && null !== it && (tt.preventDefault(), function(tt, rt, Bt, kt) {
            switch (rt.type) {
              case "togglePlay":
                tt.togglePlay();
                break;
              case "seekBy":
                tt.seekBy(rt.deltaMs);
                break;
              case "stepFrame":
                tt.stepFrame(rt.direction);
                break;
              case "setSpeed":
                tt.setSpeed(rt.speed);
                break;
              case "chapter":
                tt.goToChapter(rt.direction);
                break;
              case "toggleSkipInactive":
                tt.setSkipInactive(!Bt.skipInactive);
                break;
              case "toggleFullscreen":
                jB(kt.root);
                break;
              case "toggleKeys":
                kt.toggleKeys()
            }
          }(Ut, rt, it, {
            root: tt.currentTarget,
            toggleKeys: Qt
          }))
        },
        children: [(0, Wt.jsxs)("div", {
          ref: Yt,
          className: "brv-viewport",
          onClick: () => {
            null === Ut || void 0 === Ut || Ut.togglePlay()
          },
          children: [null !== it && null !== it.notice && (0, Wt.jsx)("div", {
            className: "brv-overlay",
            children: gt[it.notice]
          }), null !== Ut && Zt && ht && (0, Wt.jsx)(XB, {
            controller: Ut,
            labels: gt
          })]
        }), null !== Ut && null !== it && (0, Wt.jsxs)(Wt.Fragment, {
          children: [(0, Wt.jsx)(wt, {
            controller: Ut,
            frames: Ut.frames,
            input: Ut.input,
            markers: Ut.markers,
            inactiveRanges: Ut.inactiveRanges,
            videoGaps: Ut.videoGaps,
            labels: gt
          }), Ut.chapters.length > 1 && (0, Wt.jsx)("div", {
            className: "brv-chapters",
            children: Ut.chapters.map((tt => (0, Wt.jsxs)("button", {
              type: "button",
              className: tt === Ot ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Ut.seekToPosition(Ut.timeline.toPosition(tt.startMs))
              },
              children: [tt.label, " \xb7 ", Kt(tt.endMs - tt.startMs)]
            }, tt.startMs)))
          }), (0, Wt.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Wt.jsx)(OB, {
              label: it.playing ? gt.pause : gt.play,
              onClick: () => {
                Ut.togglePlay()
              },
              children: (0, Wt.jsx)(wB, {
                path: it.playing ? hB.pause : hB.play
              })
            }), (0, Wt.jsxs)("span", {
              className: "brv-time",
              children: [Kt(it.positionMs), " / ", Kt(it.durationMs)]
            }), (0, Wt.jsx)("select", {
              className: "brv-speed",
              value: it.speed,
              title: `${gt.speed} (1-${pt.length})`,
              "aria-label": gt.speed,
              onChange: tt => {
                Ut.setSpeed(Number(tt.target.value))
              },
              children: pt.map((tt => (0, Wt.jsxs)("option", {
                value: tt,
                children: [tt, "x"]
              }, tt)))
            }), (0, Wt.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": it.skipInactive,
              title: `${gt.skipInactive} (S)`,
              onClick: () => {
                Ut.setSkipInactive(!it.skipInactive)
              },
              children: [(0, Wt.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), gt.skipInactive]
            }), ht && (0, Wt.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Zt,
              title: `${gt.keys} (I)`,
              onClick: Qt,
              children: [(0, Wt.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), gt.keys]
            }), document.fullscreenEnabled && (0, Wt.jsx)(OB, {
              label: gt.fullscreen,
              onClick: () => {
                jB(Dt.current)
              },
              children: (0, Wt.jsx)(wB, {
                path: hB.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var cB = Bt(8351);
    const bB = ["bloxd.io", window.location.hostname];

    function mB(tt) {
      let {
        gameAnalyticsId: rt,
        recordingId: Bt,
        userContext: St,
        autoPlay: Nt
      } = tt;
      const {
        t: gt
      } = (0, Ot.B)(), [Lt, Yt] = (0, kt.useState)({
        status: "loading"
      }), [Dt, dt] = (0, kt.useState)(0), xt = (0, kt.useMemo)((() => function(tt) {
        return {
          play: tt("studio:replayPlay"),
          pause: tt("studio:replayPause"),
          speed: tt("studio:replaySpeed"),
          skipInactive: tt("studio:replaySkipIdle"),
          fullscreen: tt("studio:replayFullscreen"),
          tabHidden: tt("studio:replayTabHidden"),
          videoFailed: tt("studio:replayVideoFailed"),
          nothingToShow: tt("studio:replayNothingToShow"),
          videoGap: tt("studio:replayVideoGap"),
          error: tt("general:error"),
          graphicsCrash: tt("studio:replayMarkerGraphicsCrash"),
          death: tt("studio:replayMarkerDeath"),
          fps: rt => tt("studio:replayFps", {
            fps: rt
          }),
          keys: tt("studio:replayKeys"),
          unboundKey: rt => tt("studio:replayUnboundKey", {
            key: rt
          }),
          unboundKeys: rt => tt("studio:replayUnboundKeys", {
            keys: rt
          })
        }
      }(gt)), [gt]), nt = (0, kt.useMemo)((() => ({
        resourceHosts: bB,
        loadTelemetryChunk: mt.v,
        refreshUrls: async () => (0, mt.p)(await cB.c.getReplay(St, rt, Bt)),
        segmentUrls: {
          load: async tt => (await cB.c.getReplaySegmentUrls(St, rt, Bt, tt, [])).videoSegments,
          maxSequences: Ft.b
        },
        telemetryUrls: {
          load: async tt => (await cB.c.getReplaySegmentUrls(St, rt, Bt, [], tt)).telemetrySegments,
          maxSequences: Ft.g
        }
      })), [rt, Bt]);
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return Yt({
          status: "loading"
        }), (0, mt.y)({
          getReplay: () => cB.c.getReplay(St, rt, Bt),
          loadDomEvents: mt.u,
          onPreparing: () => {
            Yt({
              status: "preparing"
            })
          },
          wait: tt => new Promise((rt => {
            setTimeout(rt, tt)
          })),
          isCancelled: () => tt
        }).then((rt => {
          if (!tt && null !== rt) {
            const tt = (0, mt.q)(rt.replay, rt.domEvents, (tt => gt("studio:replayVisit", {
              number: tt
            })));
            Yt({
              status: "loaded",
              value: tt
            })
          }
        })).catch((rt => {
          console.error("Failed to load studio replay", rt), tt || Yt({
            status: "error",
            message: (0, mt.m)(rt, gt("studio:replayLoadFailed"))
          })
        })), () => {
          tt = !0
        }
      }), [rt, Bt, Dt]), "loading" === Lt.status ? (0, Wt.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Wt.jsx)(Pt.c, {})
      }) : "preparing" === Lt.status ? (0, Wt.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Wt.jsx)(Pt.c, {}), gt("studio:replayPreparing")]
      }) : "error" === Lt.status ? (0, Wt.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Lt.message, (0, Wt.jsx)(ct.X, {
          onClick: () => {
            dt((tt => tt + 1))
          },
          children: gt("general:tryAgain")
        })]
      }) : (0, Wt.jsx)(PB, {
        className: "StudioReplayPlayer",
        data: Lt.value,
        labels: xt,
        options: nt,
        autoPlay: Nt || Dt > 0
      })
    }

    function yB(tt) {
      let {
        onPlay: rt
      } = tt;
      const {
        t: Bt
      } = (0, Ot.B)();
      return (0, Wt.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Bt("general:play"),
        onClick: rt,
        children: (0, Wt.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Wt.jsx)(bt.b, {
            name: "play"
          })
        })
      })
    }
    var FB = Bt(1540);
    const pB = mt.K.replay,
      aB = mt.K.filters,
      sB = mt.K.endedAt,
      CB = {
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
      VB = {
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

    function TB(tt) {
      let {
        item: rt,
        selected: Bt,
        onSelect: kt
      } = tt;
      const {
        t: St
      } = (0, Ot.B)(), gt = (0, mt.n)(rt);
      return (0, Wt.jsxs)("button", {
        type: "button",
        className: Nt()("StudioReplayListItem", {
          StudioReplayListItemSelected: Bt
        }),
        onClick: kt,
        children: [(0, Wt.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Wt.jsx)("span", {
            children: (0, mt.k)(rt.startedAtMs)
          }), (0, Wt.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Kt(rt.inGameDurationMs)
          })]
        }), gt.length > 0 && (0, Wt.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: gt.map((tt => (0, Wt.jsx)("span", {
            className: Nt()("StudioReplayTag", `StudioReplayTag-${tt}`),
            children: St(VB[tt])
          }, tt)))
        })]
      })
    }

    function uB(tt) {
      let {
        gameAnalyticsId: rt,
        userContext: Bt,
        availability: kt
      } = tt;
      const {
        t: St
      } = (0, Ot.B)();
      return "on" === kt ? (0, Wt.jsx)(JB, {
        gameAnalyticsId: rt,
        userContext: Bt
      }) : "failed" === kt ? (0, Wt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Wt.jsx)(bt.b, {
          name: "face-dizzy"
        }), St("studio:replaysStartFailed"), (0, Wt.jsx)(ct.X, {
          onClick: () => {
            ht.d.startNow()
          },
          children: St("general:tryAgain")
        })]
      }) : (0, Wt.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Wt.jsx)(Pt.c, {})
      })
    }

    function JB(tt) {
      var rt, Bt;
      let {
        gameAnalyticsId: St,
        userContext: gt
      } = tt;
      const {
        t: Lt
      } = (0, Ot.B)(), Yt = function(tt, rt) {
        const {
          t: Bt
        } = (0, Ot.B)(), [St, Nt] = (0, kt.useState)({
          status: "loading"
        });
        return (0, kt.useEffect)((() => {
          let kt = !1;
          return Nt({
            status: "loading"
          }), cB.c.listReplays(rt, tt).then((tt => {
            kt || Nt({
              status: "loaded",
              value: tt
            })
          })).catch((tt => {
            console.error("Failed to list studio replays", tt), kt || Nt({
              status: "error",
              message: (0, mt.m)(tt, Bt("studio:replaysLoadFailed"))
            })
          })), () => {
            kt = !0
          }
        }), [tt]), St
      }(St, gt), [Dt, dt] = (0, jt.o)(), xt = (0, mt.D)(Dt.get(aB)), nt = (0, mt.B)(Dt.get(sB)), Ut = Dt.get(pB), Mt = "loaded" === Yt.status ? (0, mt.d)(Yt.value.recordings, xt, nt) : [], it = "loaded" === Yt.status ? (0, mt.L)(Yt.value.recordings, Mt, Ut) : [], ft = null !== (rt = null !== Ut && void 0 !== Ut ? Ut : null === (Bt = it[0]) || void 0 === Bt ? void 0 : Bt.recordingId) && void 0 !== rt ? rt : null, [Kt, Zt] = (0, kt.useState)(Ut), [Xt, Qt] = (0, kt.useState)(!1), wt = (0, kt.useRef)(null), ht = (0, kt.useRef)(null !== Ut), Ft = (0, kt.useRef)(null);

      function pt(tt) {
        tt === Kt && tt === ft || (Ft.current = null, ht.current = !0, Qt(!0), Zt(tt), dt((rt => {
          (0, jt.j)(rt, pB, tt)
        }), {
          push: !0
        }))
      }

      function st(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        ft !== Kt && (Ft.current = ft), dt((Bt => {
          (0, jt.j)(Bt, pB, ft), (0, jt.j)(Bt, aB, (0, mt.j)(tt)), rt && (0, jt.j)(Bt, sB, null)
        }))
      }
      if ((0, kt.useEffect)((() => {
          null !== Ut && Ut !== Ft.current && Zt(Ut)
        }), [Ut]), (0, kt.useEffect)((() => {
          ht.current && null !== wt.current && (ht.current = !1, wt.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Kt, Yt.status]), "loading" === Yt.status) return (0, Wt.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Wt.jsx)(Pt.c, {})
      });
      if ("error" === Yt.status) return (0, Wt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Wt.jsx)(bt.b, {
          name: "face-dizzy"
        }), Yt.message]
      });
      const {
        recordings: Ct,
        dailyQuota: Vt
      } = Yt.value;
      if (0 === Ct.length) return (0, Wt.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Wt.jsx)(bt.b, {
          name: "video"
        }), Lt(0 === Vt ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Tt = mt.G.filter((tt => Ct.some((rt => (0, mt.A)(rt, tt))))),
        ut = ft !== Kt;
      return (0, Wt.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Wt.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== nt && (0, Wt.jsxs)(ct.X, {
            active: !0,
            onClick: () => {
              st(xt, !0)
            },
            children: [Lt("studio:replaysFilterEndedAt", {
              minutes: (0, yt.r)(nt.minute, nt.orLonger ? nt.minute : 1 / 0)
            }), (0, Wt.jsx)(bt.b, {
              name: "xmark"
            })]
          }), Tt.map((tt => (0, Wt.jsx)(ct.X, {
            active: xt.includes(tt),
            onClick: () => {
              ! function(tt) {
                st(xt.includes(tt) ? xt.filter((rt => rt !== tt)) : [...xt, tt])
              }(tt)
            },
            children: Lt(CB[tt])
          }, tt))), Vt > 0 && (0, Wt.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Lt("studio:replaysQuota", {
              count: Vt
            })
          })]
        }), (0, Wt.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Wt.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Mt.length && (0, Wt.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Lt("studio:replaysNoMatch"), (0, Wt.jsx)(ct.X, {
                onClick: () => {
                  st([], !0)
                },
                children: Lt("studio:replaysClearFilters")
              })]
            }), it.map((tt => (0, Wt.jsx)(TB, {
              item: tt,
              selected: tt.recordingId === ft,
              onSelect: () => {
                pt(tt.recordingId)
              }
            }, tt.recordingId)))]
          }), null !== ft && (0, Wt.jsxs)(FB.d, {
            level: 2,
            surface: "page",
            ref: wt,
            className: Nt()("StudioReplayViewer", {
              StudioReplayViewerWaiting: ut
            }),
            children: [!ut && (0, Wt.jsx)(mB, {
              gameAnalyticsId: St,
              recordingId: ft,
              userContext: gt,
              autoPlay: Xt
            }, ft), ut && (0, Wt.jsx)(yB, {
              onPlay: () => {
                pt(ft)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);