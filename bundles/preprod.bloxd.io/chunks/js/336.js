export const id = 336;
export const ids = [336];
export const modules = {
  43821: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => oU
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri);
    const mi = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      li = 3e3;

    function Gi(ii) {
      return ii.down && ii.inPlay && !ii.bound
    }

    function Ii(ii, ui) {
      let Ui = 0,
        ei = ii.length;
      for (; Ui < ei;) {
        const Ri = Ui + ei >> 1;
        ii[Ri].atMs <= ui ? Ui = Ri + 1 : ei = Ri
      }
      return Ui - 1
    }

    function vi(ii) {
      let {
        code: ui,
        unbound: Ui
      } = ii;
      return `${ui}:${Ui}`
    }

    function Si(ii, ui) {
      return ui[1] - ii[1] || (ii[0] < ui[0] ? -1 : 1)
    }
    const Pi = {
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

    function Di(ii) {
      var ui;
      const Ui = Pi[ii];
      if (void 0 !== Ui) return Ui;
      const ei = null !== (ui = /^(?:Key|Digit)(.)$/.exec(ii)) && void 0 !== ui ? ui : /^Numpad(.+)$/.exec(ii);
      return null !== ei ? ii.startsWith("Numpad") ? `Num ${ei[1]}` : ei[1] : ii
    }
    const Zi = 250,
      Xi = 60;
    var Qi = Ui(1366);
    const zi = 6;

    function Yi(ii) {
      const ui = Math.max(0, Math.floor(ii / 1e3)),
        Ui = Math.floor(ui / 3600),
        ei = Math.floor(ui % 3600 / 60),
        Ri = String(ui % 60).padStart(2, "0");
      return Ui > 0 ? `${Ui}:${String(ei).padStart(2,"0")}:${Ri}` : `${ei}:${Ri}`
    }

    function di(ii, ui) {
      return getComputedStyle(ii).getPropertyValue(ui).trim()
    }

    function si(ii, ui) {
      switch (ii.kind) {
        case "note":
          return ii.label;
        case "hidden":
          return ui.tabHidden;
        default:
          return ui[ii.kind]
      }
    }

    function Oi(ii) {
      let {
        draw: ui,
        className: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        const ii = Ri.current,
          Ui = ii.getContext("2d");
        if (null === ui || null === Ui) return;
        const {
          clientWidth: ei,
          clientHeight: Wi
        } = ii, mi = window.devicePixelRatio;
        ii.width = Math.round(ei * mi), ii.height = Math.round(Wi * mi), Ui.setTransform(mi, 0, 0, mi, 0, 0), ui(Ui, ei, Wi, ii)
      }), [ui]), (0, Qi.jsx)("canvas", {
        ref: Ri,
        className: Ui
      })
    }

    function ti(ii) {
      let {
        controller: ui,
        frames: Ui,
        input: Ri,
        markers: Wi,
        inactiveRanges: mi,
        videoGaps: Ii,
        labels: vi
      } = ii;
      const {
        timeline: Pi
      } = ui, ti = (0, ei.useRef)(null), [Ti, qi] = (0, ei.useState)(0), [gi, ri] = (0, ei.useState)(null), ki = (0, ei.useRef)(null), ji = Math.max(1, Pi.durationMs);
      ! function(ii, ui, Ui) {
        (0, ei.useEffect)((() => {
          let ei = 0,
            Ri = NaN;
          const Wi = () => {
            var mi;
            ei = requestAnimationFrame(Wi);
            const li = (null !== (mi = ui.current) && void 0 !== mi ? mi : ii.getPositionMs()) / Math.max(1, ii.timeline.durationMs) * 100;
            li !== Ri && (Ri = li, Ui.current.style.setProperty("--brv-position", `${li}%`))
          };
          return Wi(), () => {
            cancelAnimationFrame(ei)
          }
        }), [ii])
      }(ui, ki, ti), (0, ei.useEffect)((() => {
        const ii = ti.current,
          ui = new ResizeObserver((() => {
            qi(ii.clientWidth)
          }));
        return ui.observe(ii), () => {
          ui.disconnect()
        }
      }), []);
      const ni = (0, ei.useMemo)((() => 0 === Ti ? null : function(ii, ui, Ui) {
          const ei = Math.max(1, Math.min(Ui, Math.floor(ui.durationMs / Zi))),
            Ri = ui.durationMs / ei,
            Wi = new Array(ei).fill(0);
          for (const mi of ii) ui.contains(mi.atMs) && Wi[Math.min(ei - 1, Math.floor(ui.toPosition(mi.atMs) / Ri))]++;
          return {
            bucketMs: Ri,
            fps: Wi.map((ii => 0 === ii ? null : 1e3 * ii / Ri))
          }
        }(Ui, Pi, Math.round(Ti))), [Ui, Pi, Ti]),
        Vi = ui.lowFps,
        Hi = (0, ei.useMemo)((() => null === ni ? null : (ii, ui, Ui, ei) => {
          ! function(ii, ui, Ui, ei, Ri, Wi) {
            ii.clearRect(0, 0, Ui, ei);
            const mi = Ui / ui.fps.length;
            ui.fps.forEach(((ui, Ui) => {
              if (null === ui) return;
              const li = Math.max(1, Math.min(ui, Xi) / Xi * ei);
              ii.fillStyle = ui < Ri ? Wi.lowFps : Wi.fps, ii.fillRect(Ui * mi, ei - li, Math.max(1, mi), li)
            }))
          }(ii, ni, ui, Ui, Vi, {
            fps: di(ei, "--brv-fps"),
            lowFps: di(ei, "--brv-low-fps")
          })
        }), [ni, Vi]),
        Ei = (0, ei.useMemo)((() => {
          if (0 === Ti || !Ri.inputRecorded) return null;
          const ii = function(ii, ui, Ui) {
            const ei = Math.max(1, ui.durationMs) / Ui,
              Ri = new Array(Ui).fill(0),
              Wi = new Array(Ui).fill(0);
            for (const mi of ii) {
              if (!mi.down || !ui.contains(mi.atMs)) continue;
              const ii = Math.min(Ui - 1, Math.floor(ui.toPosition(mi.atMs) / ei));
              Ri[ii]++, Gi(mi) && Wi[ii]++
            }
            return {
              presses: Ri,
              unbound: Wi
            }
          }(Ri.keys, Pi, Math.max(1, Math.round(Ti)));
          return (ui, Ui, ei, Ri) => {
            ! function(ii, ui, Ui, ei, Ri) {
              ii.clearRect(0, 0, Ui, ei);
              const Wi = Ui / ui.presses.length;
              ui.presses.forEach(((Ui, mi) => {
                if (0 === Ui) return;
                const li = ui.unbound[mi] > 0;
                ii.globalAlpha = li ? 1 : Math.min(1, .35 + .15 * Ui), ii.fillStyle = li ? Ri.unbound : Ri.presses, ii.fillRect(mi * Wi, 0, Math.max(li ? 2 : 1, Wi), ei)
              })), ii.globalAlpha = 1
            }(ui, ii, Ui, ei, {
              presses: di(Ri, "--brv-key-press"),
              unbound: di(Ri, "--brv-key-unbound")
            })
          }
        }), [Ri, Pi, Ti]),
        fi = (0, ei.useMemo)((() => function(ii) {
          const ui = [];
          for (const ei of ii) {
            var Ui;
            if (!Gi(ei)) continue;
            let ii = ui.at(-1);
            (void 0 === ii || ei.atMs - ii.endMs > li) && (ii = {
              startMs: ei.atMs,
              endMs: ei.atMs,
              counts: new Map
            }, ui.push(ii)), ii.endMs = ei.atMs, ii.counts.set(ei.code, (null !== (Ui = ii.counts.get(ei.code)) && void 0 !== Ui ? Ui : 0) + 1)
          }
          return ui.map((ii => {
            let {
              startMs: ui,
              endMs: Ui,
              counts: ei
            } = ii;
            return {
              startMs: ui,
              endMs: Ui,
              keys: [...ei].sort(Si)
            }
          }))
        }(Ri.keys.filter((ii => Pi.contains(ii.atMs))))), [Ri.keys, Pi]),
        Ni = ii => Pi.toPosition(ii) / ji * 100,
        yi = ii => Ni(ii) / 100 * Ti,
        Ki = ii => {
          const ui = ti.current.getBoundingClientRect();
          return {
            px: ii - ui.left,
            positionMs: Math.max(0, Math.min(ui.width, ii - ui.left)) / ui.width * ji
          }
        },
        ci = null === gi || 0 === Ti ? null : {
          px: gi,
          positionMs: Math.max(0, Math.min(Ti, gi)) / Ti * ji
        },
        oi = null === ci || null === ni ? null : function(ii, ui) {
          const Ui = Math.max(0, Math.min(ii.fps.length - 1, Math.floor(ui / ii.bucketMs))),
            ei = ii.fps[Ui];
          return null === ei ? null : Math.round(ei)
        }(ni, ci.positionMs),
        Fi = null !== ci && Ii.some((ii => ci.px >= yi(ii.startMs) && ci.px < yi(ii.endMs))),
        xi = null === ci ? void 0 : Wi.find((ii => {
          var ui;
          return ci.px >= yi(ii.atMs) - zi && ci.px <= yi(null !== (ui = ii.endMs) && void 0 !== ui ? ui : ii.atMs) + zi
        })),
        ai = null === ci ? void 0 : fi.find((ii => ci.px >= yi(ii.startMs) - zi && ci.px <= yi(ii.endMs) + zi));
      return (0, Qi.jsxs)("div", {
        ref: ti,
        className: Ri.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ii => {
          ii.currentTarget.setPointerCapture(ii.pointerId);
          const ui = Ki(ii.clientX);
          ri(ui.px), ki.current = ui.positionMs
        },
        onPointerMove: ii => {
          const ui = Ki(ii.clientX);
          ri(ui.px), null !== ki.current && (ki.current = ui.positionMs)
        },
        onPointerUp: ii => {
          null !== ki.current && (ui.seekToPosition(Ki(ii.clientX).positionMs), ki.current = null)
        },
        onPointerCancel: () => {
          ki.current = null, ri(null)
        },
        onPointerLeave: () => {
          ri(null)
        },
        children: [(0, Qi.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Qi.jsx)(Oi, {
            draw: Hi,
            className: "brv-seekbar-canvas"
          }), mi.map((ii => {
            const ui = Ni(ii.startMs);
            return (0, Qi.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ui}%`,
                width: Ni(ii.endMs) - ui + "%"
              }
            }, ii.startMs)
          })), Ii.map((ii => {
            const ui = Ni(ii.startMs);
            return (0, Qi.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ui}%`,
                width: Ni(ii.endMs) - ui + "%"
              }
            }, ii.startMs)
          })), (0, Qi.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== ci && (0, Qi.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: ci.px
            }
          })]
        }), Ri.inputRecorded && (0, Qi.jsx)(Oi, {
          draw: Ei,
          className: "brv-seekbar-input"
        }), (0, Qi.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Wi.map(((ii, ui) => {
            var Ui;
            const ei = Ni(ii.atMs),
              Ri = void 0 !== ii.endMs;
            return (0, Qi.jsx)("div", {
              className: `brv-marker brv-marker-${ii.kind}${Ri?" brv-marker-range":""}`,
              style: {
                left: `${ei}%`,
                width: Ri ? Ni(null !== (Ui = ii.endMs) && void 0 !== Ui ? Ui : ii.atMs) - ei + "%" : void 0
              }
            }, ui)
          }))
        }), (0, Qi.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== ci && (0, Qi.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: ci.px
          },
          children: [Yi(ci.positionMs), null !== oi && ` \xb7 ${vi.fps(oi)}`, void 0 !== xi && ` \xb7 ${si(xi,vi)}`, Fi && ` \xb7 ${vi.videoGap}`, void 0 !== ai && ` \xb7 ${vi.unboundKeys((Ai=ai.keys,Ai.map((ii=>{let[ui,Ui]=ii;return Ui>1?`${Di(ui)} \xd7${Ui}`:Di(ui)})).join(", ")))}`]
        })]
      });
      var Ai
    }
    var Ti = Ui(7532),
      qi = Ui(1470),
      gi = Ui(7320),
      ri = Ui(1956),
      ki = Ui(1939),
      ji = Ui(1845),
      ni = Ui(9884),
      Vi = Ui(8411),
      Hi = Ui(8407);
    const Ei = [.5, 1, 2, 4, 8, 16];
    var fi = Ui(43825);

    function Ni(ii) {
      const ui = ii.filter((ii => ii.endMs > ii.startMs)).sort(((ii, ui) => ii.startMs - ui.startMs)),
        Ui = [];
      for (const ei of ui) {
        const ii = Ui.at(-1);
        void 0 !== ii && ei.startMs <= ii.endMs ? ii.endMs = Math.max(ii.endMs, ei.endMs) : Ui.push({
          ...ei
        })
      }
      return Ui
    }
    class yi {
      constructor(ii) {
        this.IP = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.IP = Ni(ii), this.positionStarts = [];
        let ui = 0;
        for (const Ui of this.IP) this.positionStarts.push(ui), ui += Ui.endMs - Ui.startMs;
        this.durationMs = ui
      }
      get startMs() {
        var ii, ui;
        return null !== (ii = null === (ui = this.IP[0]) || void 0 === ui ? void 0 : ui.startMs) && void 0 !== ii ? ii : 0
      }
      get endMs() {
        var ii, ui;
        return null !== (ii = null === (ui = this.IP.at(-1)) || void 0 === ui ? void 0 : ui.endMs) && void 0 !== ii ? ii : 0
      }
      toPosition(ii) {
        for (let ui = 0; ui < this.IP.length; ui++) {
          const Ui = this.IP[ui];
          if (ii < Ui.endMs) return this.positionStarts[ui] + Math.max(0, ii - Ui.startMs)
        }
        return this.durationMs
      }
      toTime(ii) {
        const ui = Math.max(0, Math.min(this.durationMs, ii));
        for (let Ui = this.IP.length - 1; Ui >= 0; Ui--)
          if (ui >= this.positionStarts[Ui]) return this.IP[Ui].startMs + (ui - this.positionStarts[Ui]);
        return this.startMs
      }
      contains(ii) {
        return this.IP.some((ui => ii >= ui.startMs && ii < ui.endMs))
      }
      nextPlayableTime(ii) {
        for (const ui of this.IP) {
          if (ii < ui.startMs) return ui.startMs;
          if (ii < ui.endMs) return ii
        }
        return null
      }
    }

    function Ki(ii) {
      return [...ii].sort(((ii, ui) => ii.startMs - ui.startMs))
    }

    function ci(ii, ui) {
      let Ui = 1 / 0,
        ei = -1 / 0;
      const Ri = ii => {
        Ui = Math.min(Ui, ii), ei = Math.max(ei, ii)
      };
      for (const Wi of [...ii.videoSegments, ...ii.telemetryChunks]) Ri(Wi.startMs), Ri(Wi.endMs);
      for (const Wi of ii.domEvents) Ri(ui.toEpoch(Wi.timestamp));
      return Ui < ei ? {
        startMs: Ui,
        endMs: ei
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class oi {
      constructor(ii, ui) {
        this.wallNowMs = ui, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ii, this.anchorWallMs = ui()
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
      timeAtWall(ii) {
        return this.playingState ? this.anchorTimeMs + (ii - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ii) {
        this.anchorTimeMs = ii, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ii) {
        this.reanchor(), this.speedState = ii
      }
      reanchor() {
        const ii = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ii), this.anchorWallMs = ii
      }
    }
    const Fi = "bloxd-clock";
    class xi {
      constructor(ii) {
        this.samples = void 0, this.samples = [];
        for (const Ui of ii) {
          var ui;
          const ii = Ui.data;
          Ui.type === fi.d.Custom && (null === ii || void 0 === ii ? void 0 : ii.tag) === Fi && "number" === typeof(null === (ui = ii.payload) || void 0 === ui ? void 0 : ui.epochMs) && this.samples.push({
            domMs: Ui.timestamp,
            offsetMs: ii.payload.epochMs - Ui.timestamp
          })
        }
        this.samples.sort(((ii, ui) => ii.domMs - ui.domMs))
      }
      toEpoch(ii) {
        return ii + this.offsetAtDom(ii)
      }
      toDom(ii) {
        return ii - this.offsetAtDom(ii)
      }
      offsetAtDom(ii) {
        var ui, Ui;
        let ei = 0,
          Ri = this.samples.length - 1;
        for (; ei < Ri;) {
          const ui = Math.ceil((ei + Ri) / 2);
          this.samples[ui].domMs <= ii ? ei = ui : Ri = ui - 1
        }
        return null !== (ui = null === (Ui = this.samples[ei]) || void 0 === Ui ? void 0 : Ui.offsetMs) && void 0 !== ui ? ui : 0
      }
    }
    const ai = new Set([fi.h.MouseMove, fi.h.MouseInteraction, fi.h.Scroll, fi.h.Input, fi.h.TouchMove, fi.h.Drag]),
      Ai = "bloxd-active",
      Mi = "player_death",
      bi = "error",
      Ji = {
        $exception: "error",
        [bi]: "error",
        death: "death",
        [Mi]: "death"
      };

    function wi(ii, ui, Ui) {
      return function(ii, ui) {
        const Ui = [];
        for (const ei of ii) {
          let ii = ei.startMs;
          for (const Ri of ui) Ri.endMs <= ii || Ri.startMs >= ei.endMs || (Ri.startMs > ii && Ui.push({
            startMs: ii,
            endMs: Ri.startMs
          }), ii = Math.max(ii, Ri.endMs));
          ii < ei.endMs && Ui.push({
            startMs: ii,
            endMs: ei.endMs
          })
        }
        return Ui
      }(function(ii) {
        const ui = [];
        for (const Ui of ii) {
          const ii = ui.at(-1);
          void 0 !== ii && Ui.atMs - ii.endMs <= 5e3 ? ii.endMs = Ui.atMs : ui.push({
            startMs: Ui.atMs,
            endMs: Ui.atMs
          })
        }
        return ui
      }(ii), Ni([...ui, ...Ui])).filter((ii => ii.endMs - ii.startMs >= 1e3))
    }

    function Bi(ii) {
      var ui, Ui, ei;
      return ii.type === fi.d.IncrementalSnapshot ? ai.has(null !== (Ui = null === (ei = ii.data) || void 0 === ei ? void 0 : ei.source) && void 0 !== Ui ? Ui : -1) : ii.type === fi.d.Custom && (null === (ui = ii.data) || void 0 === ui ? void 0 : ui.tag) === Ai
    }
    const Li = {
        [fi.l.MouseDown]: "mouse",
        [fi.l.TouchStart]: "touch"
      },
      Ci = {
        [fi.l.MouseUp]: "mouse",
        [fi.l.TouchEnd]: "touch",
        [fi.l.TouchCancel]: "touch"
      };

    function iu(ii) {
      var ui, Ui;
      const ei = ii.data;
      if (ii.type !== fi.d.IncrementalSnapshot || (null === ei || void 0 === ei ? void 0 : ei.source) !== fi.h.MouseInteraction) return null;
      const Ri = Li[null !== (ui = ei.type) && void 0 !== ui ? ui : -1],
        Wi = null !== Ri && void 0 !== Ri ? Ri : Ci[null !== (Ui = ei.type) && void 0 !== Ui ? Ui : -1];
      return void 0 === Wi ? null : {
        kind: 1 === ei.pointerType ? "touch" : Wi,
        change: void 0 === Ri ? -1 : 1
      }
    }

    function uu(ii) {
      var ui;
      return ii.type === fi.d.IncrementalSnapshot && (null === (ui = ii.data) || void 0 === ui ? void 0 : ui.source) === fi.h.Scroll
    }

    function Uu(ii, ui, Ui) {
      const ei = [],
        Ri = {},
        Wi = (ii, ui) => {
          const Ui = Ri[ii];
          void 0 !== Ui && (ei.push({
            startMs: Ui.sinceMs,
            endMs: Math.min(ui, Ui.sinceMs + 6e4)
          }), delete Ri[ii])
        };
      let mi = 0;
      const li = ii => {
        for (; mi < Ui.length && Ui[mi].startMs <= ii; mi++) Wi("mouse", Ui[mi].startMs), Wi("touch", Ui[mi].startMs)
      };
      for (const Gi of ii) {
        const ii = ui.toEpoch(Gi.timestamp);
        li(ii);
        for (const ui of ["mouse", "touch"]) void 0 !== Ri[ui] && ii - Ri[ui].sinceMs > 6e4 && Wi(ui, ii);
        if (uu(Gi)) Wi("touch", ii);
        else {
          const ui = iu(Gi),
            Ui = null === ui ? void 0 : Ri[ui.kind];
          1 === (null === ui || void 0 === ui ? void 0 : ui.change) && void 0 === Ui ? Ri[ui.kind] = {
            count: 1,
            sinceMs: ii
          } : null !== ui && void 0 !== Ui && (Ui.count += ui.change, 0 === Ui.count && Wi(ui.kind, ii))
        }
        Bi(Gi) && ei.push({
          startMs: ii,
          endMs: ii
        })
      }
      return li(1 / 0), Wi("mouse", 1 / 0), Wi("touch", 1 / 0), ei.sort(((ii, ui) => ii.startMs - ui.startMs))
    }

    function eu(ii, ui) {
      const Ui = [];
      for (const mi of ii)
        if (mi.type === fi.d.Custom) {
          var ei;
          const ii = null === (ei = mi.data) || void 0 === ei ? void 0 : ei.tag,
            Ri = void 0 === ii ? void 0 : Ji[ii];
          void 0 !== Ri && Ui.push({
            kind: Ri,
            atMs: ui.toEpoch(mi.timestamp)
          })
        } else if (mi.type === fi.d.Plugin) {
        var Ri, Wi;
        const ii = mi.data;
        "rrweb/console@1" !== (null === ii || void 0 === ii ? void 0 : ii.plugin) || "error" !== (null === (Ri = ii.payload) || void 0 === Ri ? void 0 : Ri.level) && "assert" !== (null === (Wi = ii.payload) || void 0 === Wi ? void 0 : Wi.level) || Ui.push({
          kind: "error",
          atMs: ui.toEpoch(mi.timestamp)
        })
      }
      return Ui
    }
    const Ru = 3e6;
    class Wu {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ru;
        this.fetchUrls = ii, this.onUrls = ui, this.wallNowMs = Ui, this.refreshableAfterMs = ei, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Ui()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ii = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ii > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ii) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ii) {
        this.inFlight = !0;
        const ui = this.wallNowMs();
        this.lastRefreshWallMs = ui;
        let Ui = !1;
        ii().then((ii => {
          this.destroyed || (this.urlsFetchedAtWallMs = ui, this.onUrls(ii))
        })).catch((ii => {
          console.error("Failed to refresh the replay's URLs.", ii), Ui = !0
        })).finally((() => {
          this.inFlight = !1, Ui && this.request()
        }))
      }
    }
    class mu {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ru;
        this.source = ii, this.description = ui, this.wallNowMs = Ui, this.refreshableAfterMs = ei, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ii) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ui = this.wallNowMs();
        for (const Ui of ii) this.entries.set(Ui.sequence, {
          urls: Ui,
          fetchedAtWallMs: ui
        })
      }
      get(ii) {
        const ui = this.getFresh(ii);
        return null !== ui ? ui : null === this.source || this.unavailable.has(ii) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ii) {
        return null === this.getFresh(ii) && !this.unavailable.has(ii)
      }
      request(ii) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ui = ii.filter((ii => this.needs(ii)));
        ui.length > 0 && this.fetch(this.source, ui.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ii) {
        const ui = this.entries.get(ii);
        return void 0 === ui ? null : null === this.source || this.wallNowMs() - ui.fetchedAtWallMs < this.refreshableAfterMs ? ui.urls : null
      }
      fetch(ii, ui) {
        this.inFlight = !0;
        const Ui = this.wallNowMs();
        ii.load(ui).then((ii => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const ei = new Set;
          for (const ui of ii) this.entries.set(ui.sequence, {
            urls: ui,
            fetchedAtWallMs: Ui
          }), ei.add(ui.sequence);
          for (const Ui of ui) ei.has(Ui) || (console.warn(`Replay sequence ${Ui} has no ${this.description}.`), this.unavailable.add(Ui))
        })).catch((ii => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ii), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class lu {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          mi = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ru;
        this.load = ui, this.onLoaded = Ui, this.onFailed = ei, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Gu([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ii].sort(((ii, ui) => ii.startMs - ui.startMs)).map((ii => ({
          chunk: ii,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new mu(Ri, "telemetry URLs", Wi, mi), this.urls.reset(Su(ii))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ii => "loaded" === ii.status)).length
      }
      update(ii, ui, Ui) {
        if (null === this.load || this.destroyed) return;
        const ei = ui.toPosition(ii),
          Ri = ui.toTime(ei - 1e4),
          Wi = ui.toTime(ei + 6e4 * Math.max(1, Ui)),
          mi = ui.toTime(ei + 12e4 * Math.max(1, Ui)),
          li = this.chunks.filter((ii => "idle" === ii.status && ii.chunk.endMs >= Ri && ii.chunk.startMs <= mi)).sort(((ui, Ui) => Pu(ii, ui.chunk) - Pu(ii, Ui.chunk)));
        this.urls.request(li.flatMap((ii => {
          var ui;
          let {
            chunk: Ui
          } = ii;
          return null !== (ui = Ui.sequence) && void 0 !== ui ? ui : []
        })));
        for (const Gi of li) {
          if (this.loading >= 3) return;
          const ii = Gi.chunk.startMs <= Wi ? this.getUrl(Gi.chunk) : null;
          null !== ii && this.startLoad(Gi, ii, this.load)
        }
      }
      replaceUrls(ii) {
        this.urls.reset(Su(ii));
        for (const ui of this.chunks) {
          const Ui = ii.find((ii => ii.startMs === ui.chunk.startMs && ii.endMs === ui.chunk.endMs));
          void 0 !== Ui && (ui.chunk = Ui, "failed" === ui.status && (ui.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ii) {
        var ui;
        if (void 0 === ii.sequence) return null !== (ui = ii.url) && void 0 !== ui ? ui : null;
        const Ui = this.urls.get(ii.sequence);
        return "string" === typeof Ui ? null : Ui.url
      }
      startLoad(ii, ui, Ui) {
        ii.status = "loading", ii.attempts++, this.loading++, Ui(ui).then((ui => {
          this.destroyed || (ii.status = "loaded", ii.telemetry = ui, this.merge(), this.onLoaded())
        })).catch((ui => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ii.chunk.startMs}-${ii.chunk.endMs}.`, ui), ii.status = ii.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ii = function(ii) {
          const ui = [];
          let Ui = !1;
          for (const ei of ii) {
            const ii = ui.at(-1);
            if (null === ei.telemetry) {
              Ui = !1;
              continue
            }
            const Ri = Iu(ei.telemetry, ei.chunk);
            void 0 !== ii && Ui && ei.chunk.startMs <= ii.endMs + 1e3 ? (ii.telemetry.push(Ri), ii.endMs = ei.chunk.endMs) : (ui.push({
              telemetry: [Ri],
              endMs: ei.chunk.endMs
            }), Ui = !0)
          }
          return ui.map((ii => ({
            telemetry: vu(Gu(ii.telemetry), ii.endMs),
            endMs: ii.endMs
          })))
        }(this.chunks);
        this.merged = Gu(ii.map((ii => ii.telemetry))), this.hidden = ii.flatMap((ii => function(ii, ui) {
          const Ui = [];
          let ei = null;
          for (const {
              atMs: Ri,
              event: Wi
            }
            of ii.events) "hidden" === Wi && null === ei ? ei = Ri : "visible" === Wi && null !== ei && (Ui.push({
            startMs: ei,
            endMs: Ri
          }), ei = null);
          return null !== ei && Ui.push({
            startMs: ei,
            endMs: ui
          }), Ni(Ui)
        }(ii.telemetry, ii.endMs)))
      }
    }

    function Gu(ii) {
      return {
        inputRecorded: ii.some((ii => ii.keys.length > 0)),
        frames: ii.flatMap((ii => ii.frames)),
        states: ii.flatMap((ii => ii.states)),
        events: ii.flatMap((ii => ii.events)),
        actions: ii.flatMap((ii => ii.actions)),
        keys: ii.flatMap((ii => ii.keys))
      }
    }

    function Iu(ii, ui) {
      const {
        actions: Ui
      } = ii;
      return !ii.inputRecorded || Ui.length > 0 && Ui[0].atMs <= ui.startMs + 1 ? ii : {
        ...ii,
        actions: [{
          atMs: ui.startMs,
          bits: 0
        }, ...Ui]
      }
    }

    function vu(ii, ui) {
      const Ui = ii.actions.at(-1);
      return void 0 === Ui || 0 === Ui.bits ? ii : {
        ...ii,
        actions: [...ii.actions, {
          atMs: ui,
          bits: 0
        }]
      }
    }

    function Su(ii) {
      return ii.flatMap((ii => {
        let {
          sequence: ui,
          url: Ui
        } = ii;
        return void 0 === ui || void 0 === Ui ? [] : [{
          sequence: ui,
          url: Ui
        }]
      }))
    }

    function Pu(ii, ui) {
      return ii < ui.startMs ? ui.startMs - ii : ii > ui.endMs ? 2 * (ii - ui.endMs) : 0
    }
    class Du {
      constructor(ii, ui, Ui, ei) {
        this.data = ii, this.domClock = ui, this.timeline = Ui, this.options = ei, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new lu(ii.telemetryChunks, ei.loadTelemetryChunk, (() => {
          this.rebuild()
        }), ei.onTelemetryFailed, ei.telemetryUrls), this.rebuild()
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
      update(ii, ui) {
        this.telemetry.update(ii, this.timeline, ui)
      }
      replaceTelemetryUrls(ii) {
        this.telemetry.replaceUrls(ii)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ii) {
        return this.telemetry.hiddenRanges.some(Zu(ii))
      }
      isVideoGapAt(ii) {
        return this.videoGapRanges.some(Zu(ii))
      }
      rebuild() {
        const ii = this.telemetry.telemetry,
          ui = this.telemetry.hiddenRanges;
        var Ui, ei;
        this.videoGapRanges = wi(ii.frames, this.data.videoSegments, ui), null !== this.activity && (Ui = this.activity.hidden, ei = ui, Ui.length === ei.length && Ui.every(((ii, ui) => ii.startMs === ei[ui].startMs && ii.endMs === ei[ui].endMs))) || (this.activity = {
          hidden: ui,
          IP: Uu(this.data.domEvents, this.domClock, ui)
        }), this.inactiveRangeList = function(ii, ui, Ui, ei) {
          const Ri = [...ui];
          if (ii.length > 0) {
            let ui = Ui.startMs;
            for (const Wi of [...ii, {
                startMs: Ui.endMs,
                endMs: Ui.endMs
              }]) {
              const ii = Wi.startMs - 1e3;
              ii - ui >= ei && Ri.push({
                startMs: ui,
                endMs: ii
              }), ui = Math.max(ui, Wi.endMs)
            }
          }
          return Ni(Ri).filter((ii => ii.endMs - ii.startMs >= ei))
        }(this.activity.IP, ui, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ii) {
          const {
            timeline: ui
          } = ii;
          return [...eu(ii.domEvents, ii.domClock), ...ii.telemetry.events.filter((ii => {
            let {
              event: ui
            } = ii;
            return "contextLost" === ui
          })).map((ii => {
            let {
              atMs: ui
            } = ii;
            return {
              kind: "graphicsCrash",
              atMs: ui
            }
          })), ...ii.hidden.map((ii => ({
            kind: "hidden",
            atMs: ii.startMs,
            endMs: ii.endMs
          }))), ...ii.extraMarkers].filter((ii => ii.atMs >= ui.startMs && ii.atMs <= ui.endMs && (ui.contains(ii.atMs) || ui.contains(ii.atMs - 1)))).sort(((ii, ui) => ii.atMs - ui.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ii,
          extraMarkers: this.data.markers,
          hidden: ui,
          timeline: this.timeline
        })
      }
    }

    function Zu(ii) {
      return ui => ii >= ui.startMs && ii < ui.endMs
    }
    class Xu {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ii, ui, Ui) => {
            let {
              replayer: ei
            } = Ui;
            this.record(ii), ui && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(ei)
            })))
          }
        }
      }
      settle(ii) {
        const ui = ii.iframe.contentDocument;
        if (null === ui || void 0 === ui || !ui.documentElement.classList.contains("rrweb-paused")) return;
        const Ui = ii.getMetaData().startTime + ii.getCurrentTime();
        ! function(ii, ui, Ui, ei) {
          for (const Ri of ii) {
            const ii = Ri.effect,
              Wi = Ui.get(ui.getId(ii.target)),
              mi = void 0 === Wi ? 1 / 0 : ei - Wi,
              li = Math.min(Math.max(mi, Number(Ri.currentTime)), Number(ii.getComputedTiming().endTime));
            Number.isFinite(li) && (Ri.currentTime = li)
          }
        }(ui.getAnimations(), ii.getMirror(), this.addedAt, Ui)
      }
      record(ii) {
        if (ii.type === fi.d.FullSnapshot) this.addedAt.clear();
        else if (ii.type === fi.d.IncrementalSnapshot && ii.data.source === fi.h.Mutation) {
          for (const {
              id: ui
            }
            of ii.data.removes) this.addedAt.delete(ui);
          for (const {
              node: ui
            }
            of ii.data.adds) this.addedAt.set(ui.id, ii.timestamp)
        }
      }
    }
    const Qu = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      zu = new Set(["srcset", "imagesrcset"]),
      Yu = new Set(["to", "from", "by", "values"]),
      du = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      su = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ou = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      tu = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Tu = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      qu = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      hu = /^data:image\/(?!svg)/i,
      gu = "about:invalid";

    function ru(ii, ui) {
      let {
        hosts: Ui
      } = ui, ei = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ri = ii.trim();
      if (/[\\\u0000-\u001f]/.test(Ri)) return !1;
      if (!qu.test(Ri)) return !0;
      let Wi;
      try {
        Wi = new URL(Ri.startsWith("//") ? `https:${Ri}` : Ri)
      } catch {
        return !1
      }
      return "data:" === Wi.protocol ? ei ? "text/css" !== Ri.slice(5).split(/[,;]/)[0].trim().toLowerCase() : hu.test(Ri) : "blob:" === Wi.protocol || ("http:" === Wi.protocol || "https:" === Wi.protocol) && Ui.some((ii => Wi.hostname === ii || Wi.hostname.endsWith(`.${ii}`)))
    }

    function ku(ii, ui) {
      return ii.replace(su, (function(ii) {
        for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
        if (ru(ei.slice(0, 7).find((ii => "string" === typeof ii)), ui, !0)) return ii;
        const Wi = ii.slice(0, 4).toLowerCase();
        return "url(" === Wi ? `url("${gu}")` : "@imp" === Wi ? `@import "${gu}"` : `"${gu}"`
      }))
    }

    function ju(ii) {
      return Tu.test(ii.replace(su, '""'))
    }

    function nu(ii) {
      let ui = "between";
      for (let Ui = 0; Ui < ii.length; Ui++) {
        const ei = ii[Ui];
        if ("/" === ei && "*" === ii[Ui + 1]) {
          if (Ui = ii.indexOf("*/", Ui + 2), -1 === Ui) return "open";
          Ui++, ui = "between"
        } else if ('"' === ei || "'" === ei) {
          for (Ui++; Ui < ii.length && ii[Ui] !== ei && !/[\n\r\f]/.test(ii[Ui]); Ui++) "\\" === ii[Ui] && Ui++;
          if (Ui >= ii.length) return "open";
          ui = "token"
        } else "\\" === ei ? (Ui++, ui = "token") : ";" === ei || "{" === ei || "}" === ei ? ui = "between" : /\s/.test(ei) || (ui = "token")
      }
      return ui
    }

    function Vu(ii, ui) {
      const Ui = ku(ii, ui);
      if (ju(Ui) || "open" === nu(Ui)) return "";
      if (!Ui.includes("\\")) return Ui;
      const ei = function(ii) {
        return ii.replace(tu, ((ii, ui, Ui) => void 0 !== ui ? String.fromCodePoint(Math.min(parseInt(ui, 16), 1114111)) : null !== Ui && void 0 !== Ui ? Ui : ""))
      }(Ui);
      return ku(ei, ui) !== ei || ju(ei) ? "" : Ui
    }

    function Hu(ii, ui) {
      const Ui = Ou.test(ii) ? Vu(ii, ui) : ii;
      return Ui.split("/* rr_split */").every((ii => "between" === nu(ii))) ? Ui : ""
    }

    function Eu(ii, ui, Ui) {
      if ("string" === typeof ui) {
        const ei = ii.toLowerCase();
        if (du.has(ei)) return null;
        if (zu.has(ei)) return function(ii, ui) {
          return ii.split(",").every((ii => {
            const Ui = ii.trim().split(/\s+/)[0];
            return void 0 === Ui || "" === Ui || ru(Ui, ui)
          }))
        }(ui, Ui) ? ui : null;
        if (Yu.has(ei)) {
          return ui.split(";").every((ii => ru(ii, Ui))) ? Eu("", ui, Ui) : null
        }
        return Qu.has(ei) ? ru(ui, Ui) ? ui : null : "_csstext" === ei ? Hu(ui, Ui) : Ou.test(ui) ? Vu(ui, Ui) : ui
      }
      if (Array.isArray(ui)) return ui.map((ii => Eu("", ii, Ui)));
      if (null !== ui && "object" === typeof ui) {
        const ei = "style" === ii.toLowerCase(),
          Ri = {};
        for (const [ii, mi] of Object.entries(ui)) Ri[ii] = Eu(ei ? "" : ii, mi, Ui);
        const {
          id: Wi
        } = Ri;
        if ("number" === typeof Wi && Ui.styleTextIds.has(Wi))
          for (const ii of ["textContent", "value"]) {
            const ui = Ri[ii];
            "string" === typeof ui && (Ri[ii] = Hu(ui, Ui))
          }
        return Ri
      }
      return ui
    }

    function fu(ii, ui) {
      const Ui = (ii, ei) => {
        if (null === ii || "object" !== typeof ii) return;
        const Ri = ii;
        if (ui(Ri, ei), Array.isArray(Ri.childNodes))
          for (const ui of Ri.childNodes) Ui(ui, Ri.id)
      };
      for (const ei of ii) {
        const ii = ei.data;
        if (ei.type === fi.d.FullSnapshot) Ui(null === ii || void 0 === ii ? void 0 : ii.node, null);
        else if (ei.type === fi.d.IncrementalSnapshot && Array.isArray(null === ii || void 0 === ii ? void 0 : ii.adds))
          for (const ui of ii.adds) Ui(null === ui || void 0 === ui ? void 0 : ui.node, null === ui || void 0 === ui ? void 0 : ui.parentId)
      }
    }

    function Nu(ii) {
      const ui = new Set,
        Ui = [];
      fu(ii, ((ii, ei) => {
        let {
          id: Ri,
          tagName: Wi
        } = ii;
        "number" === typeof Ri && ("string" === typeof Wi && "style" === Wi.toLowerCase() && ui.add(Ri), Ui.push({
          id: Ri,
          parentId: ei
        }))
      }));
      const ei = new Set;
      for (const {
          id: Ri,
          parentId: Wi
        }
        of Ui) "number" === typeof Wi && ui.has(Wi) && ei.add(Ri);
      return ei
    }
    const yu = {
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
      Ku = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      cu = "(min-width: 0px)",
      ou = "(not (min-width: 0px))",
      Fu = /@media\b[^{;]*/gi,
      xu = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      au = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      Au = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Mu(ii) {
      const ui = ii.attributes,
        Ui = null === ui || void 0 === ui ? void 0 : ui.rel,
        ei = null === ui || void 0 === ui ? void 0 : ui.href;
      return "link" === ii.tagName && "string" === typeof Ui && Ui.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof ei ? ei : null
    }

    function bu(ii) {
      const ui = new Map;
      fu(ii, (ii => {
        const Ui = Mu(ii);
        null !== Ui && ui.set(ii.id, Ui)
      }));
      const Ui = new Map;
      for (const Ri of ii) {
        const ii = Ri.data;
        if (Ri.type === fi.d.IncrementalSnapshot && (null === ii || void 0 === ii ? void 0 : ii.source) === fi.h.Mutation)
          for (const Ri of null !== (ei = ii.attributes) && void 0 !== ei ? ei : []) {
            var ei;
            const ii = Ri.attributes._cssText,
              Wi = ui.get(Ri.id);
            "string" !== typeof ii || void 0 === Wi || Ui.has(Wi) || Ui.set(Wi, ii)
          }
      }
      return Ui
    }

    function Ju(ii, ui, Ui) {
      var ei;
      if ("string" === typeof ii) {
        if (!ui) return ii;
        const ei = function(ii) {
          return ii.replace(au, "$1-webkit-mask-clip: $3; $2")
        }(ii);
        return null === Ui.pointer ? ei : function(ii, ui) {
          return ii.replace(Fu, (ii => ii.replace(xu, ((ii, Ui, ei) => {
            const Ri = Ui.toLowerCase(),
              Wi = yu[ui][Ri];
            if (void 0 === ei) return "none" === Wi ? ou : cu;
            const mi = ei.toLowerCase();
            return Ku[Ri].includes(mi) ? mi === Wi ? cu : ou : ii
          }))))
        }(ei, Ui.pointer)
      }
      if (Array.isArray(ii)) {
        let ui = !1;
        const ei = ii.map((ii => {
          const ei = Ju(ii, !1, Ui);
          return ui ||= ei !== ii, ei
        }));
        return ui ? ei : ii
      }
      if (null === ii || "object" !== typeof ii) return ii;
      const Ri = function(ii, ui) {
          const Ui = ii.attributes,
            ei = Mu(ii),
            Ri = null !== ei && void 0 === (null === Ui || void 0 === Ui ? void 0 : Ui._cssText) ? ui.sheets.get(ei) : void 0;
          return void 0 === Ri ? ii : {
            ...ii,
            attributes: {
              ...Ui,
              _cssText: Ri
            }
          }
        }(ii, Ui),
        {
          id: Wi
        } = Ri,
        mi = "number" === typeof Wi && Ui.styleTextIds.has(Wi);
      let li = null;
      for (const [Gi, Ii] of Object.entries(Ri)) {
        const ii = Ju(Ii, Au.has(Gi) || mi && ("textContent" === Gi || "value" === Gi), Ui);
        ii !== Ii && (li ??= {
          ...Ri
        }, li[Gi] = ii)
      }
      return null !== (ei = li) && void 0 !== ei ? ei : Ri
    }
    const wu = "brv-styles",
      Bu = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      pu = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Bu.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Lu {
      static create(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        if (!ui.some((ii => ii.type === fi.d.FullSnapshot))) return null;
        const Gi = function(ii, ui) {
          const Ui = {
            sheets: bu(ii),
            styleTextIds: Nu(ii),
            pointer: ui
          };
          return ii.map((ii => {
            if (ii.type !== fi.d.FullSnapshot && ii.type !== fi.d.IncrementalSnapshot) return ii;
            const ui = Ju(ii.data, !1, Ui);
            return ui === ii.data ? ii : {
              ...ii,
              data: ui
            }
          }))
        }(function(ii, ui) {
          const Ui = {
            hosts: ui,
            styleTextIds: Nu(ii)
          };
          return ii.map((ii => ii.type === fi.d.Meta ? ii : {
            ...ii,
            data: Eu("data", ii.data, Ui)
          }))
        }(ui, Wi), Ui);
        return new Lu(ii, Gi, ei, Ri, mi, li)
      }
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        var mi, li, Gi, Ii;
        this.domClock = Ui, this.canvasSelectors = ei, this.videoLayer = Ri, this.replayer = void 0, this.pausedAnimations = new Xu, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (mi = null === (li = ui[0]) || void 0 === li ? void 0 : li.timestamp) && void 0 !== mi ? mi : 0, this.lastDomMs = null !== (Gi = null === (Ii = ui.at(-1)) || void 0 === Ii ? void 0 : Ii.timestamp) && void 0 !== Gi ? Gi : 0, this.replayer = new fi.n(ui, {
          root: ii,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Bu
        }), this.replayer.on("resize", (ii => {
          const {
            width: ui,
            height: Ui
          } = ii;
          Wi({
            width: ui,
            height: Ui
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ii, ui) {
        const Ui = this.domOffsetAt(ii);
        ui ? this.replayer.play(Ui) : this.replayer.pause(Ui), this.lastDomCheckMs = performance.now()
      }
      update(ii, ui, Ui) {
        Ui - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Ui, this.placeVideoOverCanvas()), ui && Ui - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Ui, this.checkDrift(ii))
      }
      setSpeed(ii) {
        this.replayer.setConfig({
          speed: ii
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ii) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ii)) - this.firstDomMs)
      }
      checkDrift(ii) {
        const ui = this.domOffsetAt(ii);
        ui >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ui) > 400 && this.replayer.play(ui)
      }
      placeVideoOverCanvas() {
        const ii = this.replayer.iframe.contentDocument,
          ui = null === ii ? null : function(ii, ui) {
            for (const Ui of ui) {
              const ui = ii.querySelector(Ui);
              if (null !== ui) return ui
            }
            return null
          }(ii, this.canvasSelectors),
          Ui = this.videoLayer.element;
        null !== ui ? (Ui.previousSibling !== ui && ui.after(Ui), Ui.style.display = "", Ui.style.left = `${ui.offsetLeft}px`, Ui.style.top = `${ui.offsetTop}px`, Ui.style.width = `${ui.offsetWidth}px`, Ui.style.height = `${ui.offsetHeight}px`) : Ui.style.display = "none"
      }
    }
    const Cu = {
      width: 1280,
      height: 720
    };
    class iU {
      constructor(ii, ui) {
        this.root = ii, this.onViewportChanged = ui, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ii.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ii)
      }
      setViewport(ii) {
        var ui;
        null === ii || ii.width <= 0 || ii.height <= 0 || ii.width === (null === (ui = this.viewport) || void 0 === ui ? void 0 : ui.width) && ii.height === this.viewport.height || (this.viewport = ii, this.element.style.width = `${ii.width}px`, this.element.style.height = `${ii.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ii;
        const ui = null !== (ii = this.viewport) && void 0 !== ii ? ii : Cu,
          Ui = this.root.getBoundingClientRect(),
          ei = Math.min(Ui.width / ui.width, Ui.height / ui.height),
          Ri = (Ui.width - ui.width * ei) / 2,
          Wi = (Ui.height - ui.height * ei) / 2;
        this.element.style.transform = `translate(${Ri}px, ${Wi}px) scale(${ei})`
      }
    }
    class uU {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ru;
        this.urls = void 0, this.urls = new mu(ii, "video URLs", ui, Ui)
      }
      reset(ii) {
        this.urls.reset(ii.flatMap((ii => {
          var ui;
          return null !== (ui = function(ii) {
            return "url" in ii ? null === ii.url ? null : {
              sequence: ii.sequence,
              url: ii.url
            } : void 0 === ii.partUrls ? null : {
              sequence: ii.sequence,
              partUrls: ii.partUrls
            }
          }(ii)) && void 0 !== ui ? ui : []
        })))
      }
      get(ii) {
        return this.urls.get(ii)
      }
      update(ii, ui, Ui) {
        this.urls.request(function(ii, ui, Ui, ei) {
          return ii.filter((ii => ii.endMs > ui && ii.startMs < ui + Ui && ei(ii.sequence))).map((ii => ii.sequence))
        }(ii, ui, 12e4 * Math.max(1, Ui), (ii => this.urls.needs(ii))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function UU(ii, ui, Ui) {
      const ei = [];
      let Ri = ii.length,
        Wi = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ii.length)
      }, (() => (async () => {
        for (; Wi < Ri;) {
          const li = Wi++;
          try {
            ei[li] = await ui(ii[li], Ui)
          } catch (mi) {
            if (Ui.aborted) throw mi;
            console.warn(`Replay video part ${li} failed to load; playing the parts before it.`, mi), Ri = Math.min(Ri, li)
          }
        }
      })()))), ei.slice(0, Ri)
    }

    function eU(ii) {
      const ui = [];
      let Ui = 0;
      for (const vi of ii) ui.push(Ui), Ui += vi.byteLength;
      let ei = 0;
      const Ri = Ui => {
          for (; ui[ei] > Ui;) ei--;
          for (; ei + 1 < ui.length && ui[ei + 1] <= Ui;) ei++;
          return ii[ei][Ui - ui[ei]]
        },
        Wi = ii => Ri(ii) * 2 ** 24 + 65536 * Ri(ii + 1) + 256 * Ri(ii + 2) + Ri(ii + 3);
      let mi = 0,
        li = !1,
        Gi = !1,
        Ii = 0;
      for (; mi + 8 <= Ui;) {
        const ii = String.fromCharCode(Ri(mi + 4), Ri(mi + 5), Ri(mi + 6), Ri(mi + 7));
        let ui = Wi(mi);
        if (1 === ui) {
          if (mi + 16 > Ui) break;
          ui = Wi(mi + 8) * 2 ** 32 + Wi(mi + 12)
        } else 0 === ui && (ui = Ui - mi);
        if (ui < 8 || mi + ui > Ui) break;
        mi += ui, "moov" === ii ? li = !0 : "moof" === ii ? Gi = !0 : "mdat" === ii && Gi ? (Gi = !1, Ii = mi) : !Gi && Ii > 0 && (Ii = mi)
      }
      return li && Ii > 0 ? Ii : null
    }
    async function RU(ii, ui) {
      const Ui = await fetch(ii, {
        signal: ui
      });
      if (!Ui.ok) throw new Error(`HTTP ${Ui.status}`);
      return Ui.arrayBuffer()
    }
    class WU {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RU,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ii, this.capacity = ui, this.blobs = new Map
      }
      get(ii, ui) {
        const Ui = mU(ii, ui),
          ei = this.blobs.get(Ui);
        return void 0 === ei ? null : (this.remember(Ui, ei), ei)
      }
      async load(ii, ui, Ui) {
        const ei = await UU(ui, this.fetchPart, Ui),
          Ri = function(ii) {
            const ui = ii.map((ii => new Uint8Array(ii))),
              Ui = eU(ui);
            return null === Ui ? null : new Blob(function(ii, ui) {
              const Ui = [];
              let ei = ui;
              for (const Ri of ii) {
                if (ei <= 0) break;
                Ui.push(Ri.byteLength <= ei ? Ri : Ri.subarray(0, ei)), ei -= Ri.byteLength
              }
              return Ui
            }(ui, Ui), {
              type: "video/mp4"
            })
          }(ei);
        return null !== Ri && ei.length === ui.length && this.remember(mU(ii, ui.length), Ri), Ri
      }
      remember(ii, ui) {
        this.blobs.delete(ii), this.blobs.set(ii, ui), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function mU(ii, ui) {
      return `${ii}/${ui}`
    }

    function lU(ii) {
      const ui = function(ii) {
        return ii.map(((ui, Ui) => {
          const ei = ii[Ui + 1];
          return void 0 === ei ? ui.endMs : Math.min(ui.endMs, ei.startMs)
        }))
      }(ii);
      return ii.map(((ii, Ui) => ({
        ...ii,
        endMs: ui[Ui]
      }))).filter((ii => ii.endMs > ii.startMs))
    }

    function GU(ii, ui) {
      let Ui = 0,
        ei = ii.length - 1;
      for (; Ui <= ei;) {
        const Ri = Ui + ei >> 1,
          Wi = ii[Ri];
        if (ui < Wi.startMs) ei = Ri - 1;
        else {
          if (!(ui >= Wi.endMs)) return Wi;
          Ui = Ri + 1
        }
      }
      return null
    }

    function IU(ii, ui) {
      return (ui - ii.startMs) / 1e3
    }

    function vU(ii) {
      return Math.max(.4, .1 * ii)
    }

    function SU(ii) {
      return Math.max(.0625, Math.min(16, ii))
    }
    class PU {
      constructor(ii, ui, Ui, ei, Ri, Wi, mi) {
        this.still = ui, this.clock = Ui, this.frameDurationS = ei, this.wallNowMs = Ri, this.onLoadFailed = mi, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new WU, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = lU(ii), this.segmentUrls = new uU(Wi), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ii) {
        var ui, Ui;
        const ei = null !== (ui = null !== (Ui = GU(this.segments, ii)) && void 0 !== Ui ? Ui : this.segments.find((ui => ui.startMs > ii))) && void 0 !== ui ? ui : this.segments.at(-1);
        return void 0 === ei ? null : {
          width: ei.width,
          height: ei.height
        }
      }
      failedAt(ii) {
        const ui = GU(this.segments, ii);
        return null !== ui && this.failed.has(ui.sequence)
      }
      replaceSegments(ii, ui) {
        for (const Ui of this.slots.values()) this.release(Ui);
        this.slots.clear(), this.failed.clear(), this.segments = lU(ii), this.segmentUrls.reset(this.segments), this.still = ui
      }
      update(ii) {
        var ui, Ui;
        this.segmentUrls.update(this.segments, ii, this.clock.speed);
        const ei = GU(this.segments, ii),
          Ri = function(ii, ui) {
            const Ui = ii.find((ii => ii.startMs > ui));
            return void 0 === Ui ? null : Ui.startMs - ui <= ("parts" in Ui ? 15e3 : 8e3) ? Ui : null
          }(this.segments, ii);
        this.evictExcept([ei, Ri, null !== (ui = null === (Ui = this.shown) || void 0 === Ui ? void 0 : Ui.segment) && void 0 !== ui ? ui : null]), null !== Ri && this.getSlot(Ri), this.showStill(null === ei ? function(ii, ui, Ui) {
          if (null === ui) return null;
          const ei = ii.at(-1);
          return void 0 === ei ? Ui >= ui.atMs - 1e4 ? ui : null : Ui >= ei.endMs && Math.abs(ui.atMs - ei.endMs) <= 1e4 ? ui : null
        }(this.segments, this.still, ii) : null);
        const Wi = null === ei ? null : this.getSlot(ei);
        if (null !== Wi) {
          this.sync(Wi, IU(Wi.segment, ii)), Wi.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Wi.video.seeking && this.show(Wi);
          for (const ii of this.slots.values()) ii === Wi || ii.video.paused || ii.video.pause()
        } else {
          null === ei && this.show(null);
          for (const ii of this.slots.values()) ii.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ii,
          sumAbsDriftMs: ui,
          maxAbsDriftMs: Ui,
          withinOneFrame: ei,
          seeks: Ri
        } = this.stats;
        return {
          frames: ii,
          meanAbsDriftMs: 0 === ii ? 0 : ui / ii,
          maxAbsDriftMs: Ui,
          withinOneFrame: 0 === ii ? 1 : ei / ii,
          seeks: Ri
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
        for (const ii of this.slots.values()) this.release(ii);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ii, ui) {
        const {
          video: Ui
        } = ii;
        if (Ui.seeking) return;
        const {
          playing: ei,
          speed: Ri
        } = this.clock, Wi = ei && Ri < 16, mi = function(ii) {
          let {
            targetS: ui,
            currentS: Ui,
            playing: ei,
            speed: Ri,
            frameDurationS: Wi
          } = ii;
          const mi = Ui - ui;
          if (!ei) return Math.abs(mi) > Wi / 2 ? {
            kind: "seek",
            mediaTimeS: ui
          } : {
            kind: "none"
          };
          if (Math.abs(mi) > vU(Ri)) return {
            kind: "seek",
            mediaTimeS: ui
          };
          if (Math.abs(mi) < Wi / 4) return {
            kind: "rate",
            playbackRate: SU(Ri)
          };
          const li = Ri - mi / .5;
          return {
            kind: "rate",
            playbackRate: SU(Math.max(.5 * Ri, Math.min(1.5 * Ri, li)))
          }
        }({
          targetS: ui,
          currentS: Ui.currentTime,
          playing: Wi,
          speed: Ri,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === mi.kind) {
          const ui = this.seekLatencyS * Ri,
            li = ei ? Wi ? Math.min(ui, vU(Ri) / 2) : ui : 0;
          ii.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Wi && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Ui.currentTime = Math.max(0, mi.mediaTimeS + li)
        } else "rate" === mi.kind && Math.abs(Ui.playbackRate - mi.playbackRate) > .001 && (Ui.playbackRate = mi.playbackRate);
        Wi && Ui.paused && Ui.currentTime < Ui.duration ? (Ui.playbackRate = SU(Ri), Ui.play().catch((ii => {
          console.warn("Replay video refused to play.", ii)
        }))) : Wi || Ui.paused || Ui.pause()
      }
      getSlot(ii) {
        const ui = this.slots.get(ii.sequence);
        if (void 0 !== ui) return ui;
        const Ui = "parts" in ii ? this.blobs.get(ii.sequence, ii.parts) : null,
          ei = null === Ui ? this.segmentUrls.get(ii.sequence) : null;
        if ("pending" === ei) return null;
        if ("failed" === ei) return this.failed.has(ii.sequence) || (console.error(`Replay video segment ${ii.sequence} has no URLs to load.`), this.markFailed(ii)), null;
        const Ri = document.createElement("video");
        Ri.className = "brv-video", Ri.muted = !0, Ri.playsInline = !0, Ri.preload = "auto", Ri.disablePictureInPicture = !0;
        const Wi = {
          segment: ii,
          video: Ri,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Ui ? this.playBlob(Wi, Ui) : null !== ei && ("url" in ei ? Ri.src = ei.url : this.loadParts(Wi, ei.partUrls)), Ri.addEventListener("seeked", (() => {
          if (null !== Wi.seekStartedWallMs) {
            const ii = (this.wallNowMs() - Wi.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ii), Wi.seekStartedWallMs = null
          }
        })), Ri.addEventListener("loadeddata", (() => {
          this.slots.get(ii.sequence) === Wi && this.failed.delete(ii.sequence)
        })), Ri.addEventListener("error", (() => {
          this.slots.get(ii.sequence) === Wi && (console.error(`Replay video segment ${ii.sequence} failed to load.`, Ri.error), this.markFailed(ii))
        })), this.watchFrames(Wi), this.element.appendChild(Ri), this.slots.set(ii.sequence, Wi), Wi
      }
      loadParts(ii, ui) {
        this.blobs.load(ii.segment.sequence, ui, ii.abort.signal).then((ui => {
          if (this.slots.get(ii.segment.sequence) === ii) return null === ui ? (console.error(`Replay video segment ${ii.segment.sequence} has no playable parts.`), void this.markFailed(ii.segment)) : void this.playBlob(ii, ui)
        }), (ui => {
          this.slots.get(ii.segment.sequence) === ii && (console.error(`Replay video segment ${ii.segment.sequence} failed to load.`, ui), this.markFailed(ii.segment))
        }))
      }
      playBlob(ii, ui) {
        ii.objectUrl = URL.createObjectURL(ui), ii.video.src = ii.objectUrl
      }
      markFailed(ii) {
        this.failed.add(ii.sequence), this.onLoadFailed()
      }
      showStill(ii) {
        const ui = null !== ii && ii.url !== this.failedStillUrl ? ii : null;
        null !== ui && this.stillImage.getAttribute("src") !== ui.url && (this.stillImage.src = ui.url);
        const Ui = null !== ui && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Ui !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Ui), this.stillShown = Ui)
      }
      show(ii) {
        var ui;
        this.shown !== ii && (null === (ui = this.shown) || void 0 === ui || ui.video.classList.remove("brv-video-shown"), null === ii || void 0 === ii || ii.video.classList.add("brv-video-shown"), this.shown = ii)
      }
      evictExcept(ii) {
        for (const [ui, Ui] of this.slots) ii.includes(Ui.segment) || (this.release(Ui), this.slots.delete(ui))
      }
      release(ii) {
        this.shown === ii && (this.shown = null), ii.abort.abort(), ii.video.pause(), ii.video.removeAttribute("src"), ii.video.load(), ii.video.remove(), null !== ii.objectUrl && URL.revokeObjectURL(ii.objectUrl)
      }
      watchFrames(ii) {
        const {
          video: ui
        } = ii;
        if ("function" !== typeof ui.requestVideoFrameCallback) return;
        const Ui = (ei, Ri) => {
          if (!this.slots.has(ii.segment.sequence)) return;
          const Wi = ui.ownerDocument.defaultView,
            mi = null === Wi ? 0 : Wi.performance.timeOrigin - performance.timeOrigin,
            li = IU(ii.segment, this.clock.timeAtWall(Ri.expectedDisplayTime + mi)),
            Gi = this.lastPresented,
            Ii = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Gi && Gi.slot === ii && Ii && this.clock.playing && Ri.mediaTime > Gi.mediaTimeS) {
            const ii = Math.abs(function(ii, ui, Ui) {
              return Ui < ii ? 1e3 * (Ui - ii) : 1e3 * Math.max(0, Ui - ui)
            }(Gi.mediaTimeS, Ri.mediaTime, Gi.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ii, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ii), ii <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ii,
            mediaTimeS: Ri.mediaTime,
            clockMediaTimeS: li
          }, ui.requestVideoFrameCallback(Ui)
        };
        ui.requestVideoFrameCallback(Ui)
      }
    }
    const DU = 1 / 30,
      ZU = ["#noa-canvas", "#noa-container"];
    class XU {
      constructor(ii, ui) {
        var Ui, ei, Ri, Wi, mi, li, Gi, Ii;
        let vi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.xS = () => {
          this.frame = requestAnimationFrame(this.xS);
          const ii = performance.now();
          this.applySkips();
          const ui = this.clock.timeMs();
          this.annotations.update(ui, this.clock.speed), this.videoLayer.update(ui), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ui)) : this.domLayer.update(ui, this.clock.playing, ii);
          const Ui = this.getState();
          (null === this.lastState || function(ii, ui) {
            return Object.keys(ii).some((Ui => "positionMs" === Ui ? Math.floor(ii.positionMs / 1e3) !== Math.floor(ui.positionMs / 1e3) : ii[Ui] !== ui[Ui]))
          }(Ui, this.lastState)) && this.emitState(Ui)
        };
        const Si = () => performance.now();
        this.lowFps = null !== (Ui = vi.lowFps) && void 0 !== Ui ? Ui : 25;
        const Pi = new xi(ui.domEvents);
        this.timeline = new yi(ui.windows.length > 0 ? ui.windows : [ci(ui, Pi)]), this.chapters = [...ui.chapters].sort(((ii, ui) => ii.startMs - ui.startMs)), this.annotations = new Du(ui, Pi, this.timeline, {
          inactivityThresholdMs: null !== (ei = vi.inactivityThresholdMs) && void 0 !== ei ? ei : 1e4,
          loadTelemetryChunk: null !== (Ri = vi.loadTelemetryChunk) && void 0 !== Ri ? Ri : null,
          telemetryUrls: null !== (Wi = vi.telemetryUrls) && void 0 !== Wi ? Wi : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Wu(null !== (mi = vi.refreshUrls) && void 0 !== mi ? mi : null, (ii => {
          this.videoLayer.replaceSegments(Ki(ii.videoSegments), ii.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ii.telemetryChunks)
        })), this.clock = new oi(this.timeline.startMs, Si), this.stage = new iU(ii, (() => {
          var ii;
          null === (ii = this.domLayer) || void 0 === ii || ii.invalidateCanvasRect()
        })), this.videoLayer = new PU(Ki(ui.videoSegments), ui.still, this.clock, DU, Si, null !== (li = vi.segmentUrls) && void 0 !== li ? li : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Lu.create(this.stage.element, ui.domEvents, ui.recordedPointer, Pi, null !== (Gi = vi.canvasSelectors) && void 0 !== Gi ? Gi : ZU, null !== (Ii = vi.resourceHosts) && void 0 !== Ii ? Ii : [], this.videoLayer, (ii => {
          this.stage.setViewport(ii)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.xS()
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
      subscribe(ii) {
        return this.listeners.add(ii), ii(this.getState()), () => {
          this.listeners.delete(ii)
        }
      }
      getState() {
        const ii = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ii),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ii),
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
      seekToPosition(ii) {
        this.seekToTime(this.timeline.toTime(ii))
      }
      seekBy(ii) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ii)
      }
      stepFrame(ii) {
        this.clock.pause(), this.seekBy(ii * DU * 1e3)
      }
      setSpeed(ii) {
        var ui;
        this.clock.setSpeed(ii), null === (ui = this.domLayer) || void 0 === ui || ui.setSpeed(ii), this.emit()
      }
      setSkipInactive(ii) {
        this.skipInactive = ii, this.emit()
      }
      goToChapter(ii) {
        const ui = this.clock.timeMs(),
          Ui = 1 === ii ? this.chapters.find((ii => ii.startMs > ui + 500)) : this.chapters.findLast((ii => ii.startMs < ui - 2e3));
        void 0 !== Ui && this.seekToTime(Ui.startMs)
      }
      destroy() {
        var ii;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ii = this.domLayer) || void 0 === ii || ii.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ii) {
        return this.annotations.isHiddenAt(ii) ? "tabHidden" : this.videoLayer.failedAt(ii) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ii) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ii;
        if (!this.clock.playing) return;
        const ui = this.clock.timeMs(),
          Ui = this.timeline.nextPlayableTime(ui);
        if (null === Ui) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const ei = this.skipInactive ? this.annotations.inactiveRanges.find((ii => Ui >= ii.startMs && Ui < ii.endMs - 500)) : void 0,
          Ri = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.endMs) && void 0 !== ii ? ii : Ui;
        Ri !== ui && this.seekToTime(Ri)
      }
      seekToTime(ii) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ii))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ii;
        null === (ii = this.domLayer) || void 0 === ii || ii.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ii) {
        this.lastState = ii;
        for (const ui of this.listeners) ui(ii)
      }
    }
    const QU = 2500,
      zU = 5;

    function YU(ii) {
      let {
        label: ui,
        held: Ui,
        wide: ei = !1
      } = ii;
      return (0, Qi.jsx)("span", {
        className: `brv-key${Ui?" brv-key-held":""}${ei?" brv-key-wide":""}`,
        children: ui
      })
    }
    const dU = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function sU(ii) {
      const [ui, Ui] = (0, ei.useState)({
        bits: 0,
        presses: []
      });
      return (0, ei.useEffect)((() => {
        let ui = 0,
          ei = "";
        const Ri = () => {
          ui = requestAnimationFrame(Ri);
          const Wi = ii.timeline.toTime(ii.getPositionMs()),
            {
              actions: mi,
              keys: li
            } = ii.input,
            Pi = function(ii, ui) {
              const Ui = Ii(ii, ui);
              return Ui < 0 ? 0 : ii[Ui].bits
            }(mi, Wi),
            Di = function(ii, ui, Ui, ei) {
              const Ri = Math.floor(ui / Ui) * Ui,
                Wi = new Map;
              for (let mi = Ii(ii, Ri + Ui); mi >= 0 && ii[mi].atMs >= Ri; mi--) {
                const ui = ii[mi];
                if (!ui.down || !ui.inPlay || ui.atMs === Ri + Ui) continue;
                const ei = {
                    code: ui.code,
                    unbound: Gi(ui)
                  },
                  li = vi(ei),
                  Ii = Wi.get(li);
                void 0 === Ii ? Wi.set(li, {
                  key: ei,
                  presses: 1
                }) : Ii.presses++
              }
              return [...Wi].sort(((ii, ui) => Si([ii[0], ii[1].presses], [ui[0], ui[1].presses]))).slice(0, ei).map((ii => {
                let [, {
                  key: ui
                }] = ii;
                return ui
              }))
            }(li, Wi, QU, zU),
            Zi = `${Pi};${Di.map((ii=>vi(ii))).join(",")}`;
          Zi !== ei && (ei = Zi, Ui({
            bits: Pi,
            presses: Di
          }))
        };
        return Ri(), () => {
          cancelAnimationFrame(ui)
        }
      }), [ii]), ui
    }

    function OU(ii) {
      let {
        controller: ui,
        labels: Ui
      } = ii;
      const {
        bits: ei,
        presses: Ri
      } = sU(ui), Wi = ii => function(ii, ui) {
        return 0 !== (ii & 1 << mi.indexOf(ui))
      }(ei, ii);
      return (0, Qi.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Qi.jsx)("div", {
          className: "brv-input-slot",
          children: Ri.map((ii => {
            const ui = Di(ii.code);
            return (0, Qi.jsx)("span", {
              className: ii.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ii.unbound ? Ui.unboundKey(ui) : ui
            }, vi(ii))
          }))
        }), (0, Qi.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Qi.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Qi.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Qi.jsx)(YU, {
                label: "W",
                held: Wi("forward")
              })
            }), (0, Qi.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Qi.jsx)(YU, {
                label: "A",
                held: Wi("left")
              }), (0, Qi.jsx)(YU, {
                label: "S",
                held: Wi("backward")
              }), (0, Qi.jsx)(YU, {
                label: "D",
                held: Wi("right")
              })]
            }), (0, Qi.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Qi.jsx)(YU, {
                label: "Shift",
                held: Wi("sprint")
              }), (0, Qi.jsx)(YU, {
                label: "Ctrl",
                held: Wi("crouch")
              }), (0, Qi.jsx)(YU, {
                label: "Space",
                held: Wi("jump"),
                wide: !0
              })]
            })]
          }), (0, Qi.jsx)("div", {
            className: "brv-mouse",
            children: dU.map((ii => {
              let {
                action: ui,
                className: Ui
              } = ii;
              return (0, Qi.jsx)("span", {
                className: `${Ui}${Wi(ui)?" brv-key-held":""}`
              }, ui)
            }))
          })]
        })]
      })
    }
    const tU = {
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
      fps: ii => `${ii} FPS`,
      keys: "Keys",
      unboundKey: ii => `${ii} does nothing here`,
      unboundKeys: ii => `${ii} did nothing`
    };

    function TU(ii) {
      let {
        path: ui
      } = ii;
      return (0, Qi.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Qi.jsx)("path", {
          d: ui
        })
      })
    }
    const qU = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function hU(ii) {
      let {
        label: ui,
        onClick: Ui,
        children: ei
      } = ii;
      return (0, Qi.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ui,
        "aria-label": ui,
        onClick: Ui,
        children: ei
      })
    }

    function gU(ii) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ii ? document.exitFullscreen() : ii.requestFullscreen()).catch((ii => {
        console.warn("Couldn't toggle fullscreen.", ii)
      }))
    }

    function rU(ii) {
      let {
        data: ui,
        className: Ui,
        autoPlay: Ri = !1,
        options: Wi,
        labels: mi = tU,
        onController: li
      } = ii;
      const Gi = (0, ei.useRef)(null),
        Ii = (0, ei.useRef)(null),
        vi = (0, ei.useRef)(Wi);
      vi.current = Wi;
      const Si = (0, ei.useRef)(Ri);
      Si.current = Ri;
      const Pi = (0, ei.useRef)(li);
      Pi.current = li;
      const [Di, Zi] = (0, ei.useState)(null), [Xi, zi] = (0, ei.useState)(null), [di, si] = (0, ei.useState)(!0), Oi = () => {
        si((ii => !ii))
      };
      (0, ei.useEffect)((() => {
        var ii;
        ! function(ii) {
          if (null !== ii.getElementById(wu)) return;
          const ui = ii.createElement("style");
          ui.id = wu, ui.textContent = pu, ii.head.appendChild(ui)
        }(document);
        const Ui = new XU(Gi.current, ui, vi.current),
          ei = Ui.subscribe(zi);
        return Zi(Ui), null === (ii = Pi.current) || void 0 === ii || ii.call(Pi, Ui), Si.current && Ui.play(), Ii.current.focus({
          preventScroll: !0
        }), () => {
          var ii;
          ei(), Ui.destroy(), null === (ii = Pi.current) || void 0 === ii || ii.call(Pi, null)
        }
      }), [ui]);
      const Ti = null !== Di && Di.input.inputRecorded,
        qi = null === Di || null === Xi ? void 0 : Di.chapters.findLast((ii => Di.timeline.toPosition(ii.startMs) <= Xi.positionMs));
      return (0, Qi.jsxs)("div", {
        ref: Ii,
        className: void 0 === Ui ? "brv-player" : `brv-player ${Ui}`,
        tabIndex: 0,
        onKeyDown: ii => {
          if (ii.target instanceof HTMLSelectElement) return;
          if (" " === ii.key && ii.target !== ii.currentTarget && ii.target instanceof HTMLButtonElement) return;
          const ui = function(ii) {
            let {
              key: ui,
              shiftKey: Ui,
              ctrlKey: ei,
              metaKey: Ri,
              altKey: Wi
            } = ii;
            if (ei || Ri || Wi) return null;
            const mi = Number(ui) - 1;
            if (/^[1-9]$/.test(ui) && mi < Ei.length) return {
              type: "setSpeed",
              speed: Ei[mi]
            };
            switch (ui.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Ui ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Ui ? 1e3 : 5e3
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
                  type: "chapter", direction: Ui ? -1 : 1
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
          }(ii);
          null !== ui && null !== Di && null !== Xi && (ii.preventDefault(), function(ii, ui, Ui, ei) {
            switch (ui.type) {
              case "togglePlay":
                ii.togglePlay();
                break;
              case "seekBy":
                ii.seekBy(ui.deltaMs);
                break;
              case "stepFrame":
                ii.stepFrame(ui.direction);
                break;
              case "setSpeed":
                ii.setSpeed(ui.speed);
                break;
              case "chapter":
                ii.goToChapter(ui.direction);
                break;
              case "toggleSkipInactive":
                ii.setSkipInactive(!Ui.skipInactive);
                break;
              case "toggleFullscreen":
                gU(ei.root);
                break;
              case "toggleKeys":
                ei.toggleKeys()
            }
          }(Di, ui, Xi, {
            root: ii.currentTarget,
            toggleKeys: Oi
          }))
        },
        children: [(0, Qi.jsxs)("div", {
          ref: Gi,
          className: "brv-viewport",
          onClick: () => {
            null === Di || void 0 === Di || Di.togglePlay()
          },
          children: [null !== Xi && null !== Xi.notice && (0, Qi.jsx)("div", {
            className: "brv-overlay",
            children: mi[Xi.notice]
          }), null !== Di && di && Ti && (0, Qi.jsx)(OU, {
            controller: Di,
            labels: mi
          })]
        }), null !== Di && null !== Xi && (0, Qi.jsxs)(Qi.Fragment, {
          children: [(0, Qi.jsx)(ti, {
            controller: Di,
            frames: Di.frames,
            input: Di.input,
            markers: Di.markers,
            inactiveRanges: Di.inactiveRanges,
            videoGaps: Di.videoGaps,
            labels: mi
          }), Di.chapters.length > 1 && (0, Qi.jsx)("div", {
            className: "brv-chapters",
            children: Di.chapters.map((ii => (0, Qi.jsxs)("button", {
              type: "button",
              className: ii === qi ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Di.seekToPosition(Di.timeline.toPosition(ii.startMs))
              },
              children: [ii.label, " \xb7 ", Yi(ii.endMs - ii.startMs)]
            }, ii.startMs)))
          }), (0, Qi.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Qi.jsx)(hU, {
              label: Xi.playing ? mi.pause : mi.play,
              onClick: () => {
                Di.togglePlay()
              },
              children: (0, Qi.jsx)(TU, {
                path: Xi.playing ? qU.pause : qU.play
              })
            }), (0, Qi.jsxs)("span", {
              className: "brv-time",
              children: [Yi(Xi.positionMs), " / ", Yi(Xi.durationMs)]
            }), (0, Qi.jsx)("select", {
              className: "brv-speed",
              value: Xi.speed,
              title: `${mi.speed} (1-${Ei.length})`,
              "aria-label": mi.speed,
              onChange: ii => {
                Di.setSpeed(Number(ii.target.value))
              },
              children: Ei.map((ii => (0, Qi.jsxs)("option", {
                value: ii,
                children: [ii, "x"]
              }, ii)))
            }), (0, Qi.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Xi.skipInactive,
              title: `${mi.skipInactive} (S)`,
              onClick: () => {
                Di.setSkipInactive(!Xi.skipInactive)
              },
              children: [(0, Qi.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), mi.skipInactive]
            }), Ti && (0, Qi.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": di,
              title: `${mi.keys} (I)`,
              onClick: Oi,
              children: [(0, Qi.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), mi.keys]
            }), document.fullscreenEnabled && (0, Qi.jsx)(hU, {
              label: mi.fullscreen,
              onClick: () => {
                gU(Ii.current)
              },
              children: (0, Qi.jsx)(TU, {
                path: qU.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var kU = Ui(8404);
    const jU = ["bloxd.io", window.location.hostname];

    function nU(ii) {
      let {
        gameAnalyticsId: ui,
        recordingId: Ui,
        userContext: Ri,
        autoPlay: Wi
      } = ii;
      const {
        t: mi
      } = (0, qi.H)(), [li, Gi] = (0, ei.useState)({
        status: "loading"
      }), [Ii, vi] = (0, ei.useState)(0), Si = (0, ei.useMemo)((() => function(ii) {
        return {
          play: ii("studio:replayPlay"),
          pause: ii("studio:replayPause"),
          speed: ii("studio:replaySpeed"),
          skipInactive: ii("studio:replaySkipIdle"),
          fullscreen: ii("studio:replayFullscreen"),
          tabHidden: ii("studio:replayTabHidden"),
          videoFailed: ii("studio:replayVideoFailed"),
          nothingToShow: ii("studio:replayNothingToShow"),
          videoGap: ii("studio:replayVideoGap"),
          error: ii("general:error"),
          graphicsCrash: ii("studio:replayMarkerGraphicsCrash"),
          death: ii("studio:replayMarkerDeath"),
          fps: ui => ii("studio:replayFps", {
            fps: ui
          }),
          keys: ii("studio:replayKeys"),
          unboundKey: ui => ii("studio:replayUnboundKey", {
            key: ui
          }),
          unboundKeys: ui => ii("studio:replayUnboundKeys", {
            keys: ui
          })
        }
      }(mi)), [mi]), Pi = (0, ei.useMemo)((() => ({
        resourceHosts: jU,
        loadTelemetryChunk: ni.D,
        refreshUrls: async () => (0, ni.u)(await kU.d.getReplay(Ri, ui, Ui)),
        segmentUrls: {
          load: async ii => (await kU.d.getReplaySegmentUrls(Ri, ui, Ui, ii, [])).videoSegments,
          maxSequences: Hi.c
        },
        telemetryUrls: {
          load: async ii => (await kU.d.getReplaySegmentUrls(Ri, ui, Ui, [], ii)).telemetrySegments,
          maxSequences: Hi.h
        }
      })), [ui, Ui]);
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return Gi({
          status: "loading"
        }), (0, ni.E)({
          getReplay: () => kU.d.getReplay(Ri, ui, Ui),
          loadDomEvents: ni.C,
          onPreparing: () => {
            Gi({
              status: "preparing"
            })
          },
          wait: ii => new Promise((ui => {
            setTimeout(ui, ii)
          })),
          isCancelled: () => ii
        }).then((ui => {
          if (!ii && null !== ui) {
            const ii = (0, ni.y)(ui.replay, ui.domEvents, (ii => mi("studio:replayVisit", {
              number: ii
            })));
            Gi({
              status: "loaded",
              value: ii
            })
          }
        })).catch((ui => {
          console.error("Failed to load studio replay", ui), ii || Gi({
            status: "error",
            message: (0, ni.o)(ui, mi("studio:replayLoadFailed"))
          })
        })), () => {
          ii = !0
        }
      }), [ui, Ui, Ii]), "loading" === li.status ? (0, Qi.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Qi.jsx)(ri.e, {})
      }) : "preparing" === li.status ? (0, Qi.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Qi.jsx)(ri.e, {}), mi("studio:replayPreparing")]
      }) : "error" === li.status ? (0, Qi.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [li.message, (0, Qi.jsx)(ki.U, {
          onClick: () => {
            vi((ii => ii + 1))
          },
          children: mi("general:tryAgain")
        })]
      }) : (0, Qi.jsx)(rU, {
        className: "StudioReplayPlayer",
        data: li.value,
        labels: Si,
        options: Pi,
        autoPlay: Wi || Ii > 0
      })
    }

    function VU(ii) {
      let {
        onPlay: ui
      } = ii;
      const {
        t: Ui
      } = (0, qi.H)();
      return (0, Qi.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Ui("general:play"),
        onClick: ui,
        children: (0, Qi.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Qi.jsx)(ji.e, {
            name: "play"
          })
        })
      })
    }
    var HU = Ui(1557);
    const EU = ni.S.replay,
      fU = ni.S.filters,
      NU = ni.S.endedAt,
      yU = {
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
      KU = {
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

    function cU(ii) {
      let {
        item: ui,
        selected: Ui,
        onSelect: ei
      } = ii;
      const {
        t: Ri
      } = (0, qi.H)(), mi = (0, ni.q)(ui);
      return (0, Qi.jsxs)("button", {
        type: "button",
        className: Wi()("StudioReplayListItem", {
          StudioReplayListItemSelected: Ui
        }),
        onClick: ei,
        children: [(0, Qi.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Qi.jsx)("span", {
            children: (0, ni.k)(ui.startedAtMs)
          }), (0, Qi.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Yi(ui.inGameDurationMs)
          })]
        }), mi.length > 0 && (0, Qi.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: mi.map((ii => (0, Qi.jsx)("span", {
            className: Wi()("StudioReplayTag", `StudioReplayTag-${ii}`),
            children: Ri(KU[ii])
          }, ii)))
        })]
      })
    }

    function oU(ii) {
      let {
        gameAnalyticsId: ui,
        userContext: Ui,
        availability: ei
      } = ii;
      const {
        t: Ri
      } = (0, qi.H)();
      return "on" === ei ? (0, Qi.jsx)(FU, {
        gameAnalyticsId: ui,
        userContext: Ui
      }) : "failed" === ei ? (0, Qi.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qi.jsx)(ji.e, {
          name: "face-dizzy"
        }), Ri("studio:replaysStartFailed"), (0, Qi.jsx)(ki.U, {
          onClick: () => {
            Ti.c.startNow()
          },
          children: Ri("general:tryAgain")
        })]
      }) : (0, Qi.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Qi.jsx)(ri.e, {})
      })
    }

    function FU(ii) {
      var ui, Ui;
      let {
        gameAnalyticsId: Ri,
        userContext: mi
      } = ii;
      const {
        t: li
      } = (0, qi.H)(), Gi = function(ii, ui) {
        const {
          t: Ui
        } = (0, qi.H)(), [Ri, Wi] = (0, ei.useState)({
          status: "loading"
        });
        return (0, ei.useEffect)((() => {
          let ei = !1;
          return Wi({
            status: "loading"
          }), kU.d.listReplays(ui, ii).then((ii => {
            ei || Wi({
              status: "loaded",
              value: ii
            })
          })).catch((ii => {
            console.error("Failed to list studio replays", ii), ei || Wi({
              status: "error",
              message: (0, ni.o)(ii, Ui("studio:replaysLoadFailed"))
            })
          })), () => {
            ei = !0
          }
        }), [ii]), Ri
      }(Ri, mi), [Ii, vi] = (0, gi.m)(), Si = (0, ni.O)(Ii.get(fU)), Pi = (0, ni.K)(Ii.get(NU)), Di = Ii.get(EU), Zi = "loaded" === Gi.status ? (0, ni.e)(Gi.value.recordings, Si, Pi) : [], Xi = "loaded" === Gi.status ? (0, ni.U)(Gi.value.recordings, Zi, Di) : [], zi = null !== (ui = null !== Di && void 0 !== Di ? Di : null === (Ui = Xi[0]) || void 0 === Ui ? void 0 : Ui.recordingId) && void 0 !== ui ? ui : null, [Yi, di] = (0, ei.useState)(Di), [si, Oi] = (0, ei.useState)(!1), ti = (0, ei.useRef)(null), Ti = (0, ei.useRef)(null !== Di), Hi = (0, ei.useRef)(null);

      function Ei(ii) {
        ii === Yi && ii === zi || (Hi.current = null, Ti.current = !0, Oi(!0), di(ii), vi((ui => {
          (0, gi.f)(ui, EU, ii)
        }), {
          push: !0
        }))
      }

      function fi(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        zi !== Yi && (Hi.current = zi), vi((Ui => {
          (0, gi.f)(Ui, EU, zi), (0, gi.f)(Ui, fU, (0, ni.j)(ii)), ui && (0, gi.f)(Ui, NU, null)
        }))
      }
      if ((0, ei.useEffect)((() => {
          null !== Di && Di !== Hi.current && di(Di)
        }), [Di]), (0, ei.useEffect)((() => {
          Ti.current && null !== ti.current && (Ti.current = !1, ti.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Yi, Gi.status]), "loading" === Gi.status) return (0, Qi.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Qi.jsx)(ri.e, {})
      });
      if ("error" === Gi.status) return (0, Qi.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qi.jsx)(ji.e, {
          name: "face-dizzy"
        }), Gi.message]
      });
      const {
        recordings: Ni,
        dailyQuota: yi
      } = Gi.value;
      if (0 === Ni.length) return (0, Qi.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Qi.jsx)(ji.e, {
          name: "video"
        }), li(0 === yi ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Ki = ni.R.filter((ii => Ni.some((ui => (0, ni.I)(ui, ii))))),
        ci = zi !== Yi;
      return (0, Qi.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Qi.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Pi && (0, Qi.jsxs)(ki.U, {
            active: !0,
            onClick: () => {
              fi(Si, !0)
            },
            children: [li("studio:replaysFilterEndedAt", {
              minutes: (0, Vi.t)(Pi.minute, Pi.orLonger ? Pi.minute : 1 / 0)
            }), (0, Qi.jsx)(ji.e, {
              name: "xmark"
            })]
          }), Ki.map((ii => (0, Qi.jsx)(ki.U, {
            active: Si.includes(ii),
            onClick: () => {
              ! function(ii) {
                fi(Si.includes(ii) ? Si.filter((ui => ui !== ii)) : [...Si, ii])
              }(ii)
            },
            children: li(yU[ii])
          }, ii))), yi > 0 && (0, Qi.jsx)("span", {
            className: "StudioReplaysQuota",
            children: li("studio:replaysQuota", {
              count: yi
            })
          })]
        }), (0, Qi.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Qi.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Zi.length && (0, Qi.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [li("studio:replaysNoMatch"), (0, Qi.jsx)(ki.U, {
                onClick: () => {
                  fi([], !0)
                },
                children: li("studio:replaysClearFilters")
              })]
            }), Xi.map((ii => (0, Qi.jsx)(cU, {
              item: ii,
              selected: ii.recordingId === zi,
              onSelect: () => {
                Ei(ii.recordingId)
              }
            }, ii.recordingId)))]
          }), null !== zi && (0, Qi.jsxs)(HU.e, {
            level: 2,
            surface: "page",
            ref: ti,
            className: Wi()("StudioReplayViewer", {
              StudioReplayViewerWaiting: ci
            }),
            children: [!ci && (0, Qi.jsx)(nU, {
              gameAnalyticsId: Ri,
              recordingId: zi,
              userContext: mi,
              autoPlay: si
            }, zi), ci && (0, Qi.jsx)(VU, {
              onPlay: () => {
                Ei(zi)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);