export const id = 140;
export const ids = [140];
export const modules = {
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10279: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Yw,
      g: () => Hw,
      j: () => Dw,
      k: () => mw,
      o: () => bw
    });
    xw(10286);
    var sw = xw(66),
      Kw = xw(2132),
      ow = xw(1567),
      vw = xw(1943),
      Ow = xw(2125),
      Ww = xw(1473),
      Sw = xw(10288),
      Cw = xw(1446);
    const Hw = (0, sw.createContext)(!1);

    function bw() {
      return (0, sw.useContext)(Hw)
    }

    function mw() {
      const {
        userContext: ww
      } = (0, Ww.b)(), [dw] = (0, Kw.h)();
      return dw.get(Sw.q) === Sw.m && ww.playerHasRank("developer")
    }

    function Dw(ww) {
      let {
        to: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return (0, Cw.jsxs)(Ow.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: dw,
        children: [(0, Cw.jsx)(vw.b, {
          name: "eye"
        }), xw("creatorMonetise:viewAsCreator")]
      })
    }

    function Yw(ww) {
      let {
        name: dw,
        exitTo: xw,
        tabTo: sw
      } = ww;
      const {
        t: Kw
      } = (0, ow.I)(), [Ww, Sw] = Kw("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, Cw.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, Cw.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, Cw.jsx)(vw.b, {
            name: "eye"
          }), null === dw && Kw("creatorMonetise:viewingAsCreator"), null !== dw && (0, Cw.jsxs)("span", {
            children: [Ww, void 0 === sw ? dw : (0, Cw.jsx)(Ow.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: sw,
              children: dw
            }), Sw]
          })]
        }), (0, Cw.jsx)(Ow.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: xw,
          children: Kw("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10288: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      f: () => Ow,
      j: () => Sw,
      m: () => vw,
      q: () => ow
    });
    var sw = xw(1390),
      Kw = xw(2164);
    const ow = "viewAs",
      vw = "creator";

    function Ow(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xw = (0, Kw.r)((0, sw.c)(ww), "monetise");
      return dw ? `${xw}&${ow}=${vw}` : xw
    }

    function Ww(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xw = `${Kw.v.monetise}/${encodeURIComponent(ww)}`;
      return dw ? `${xw}?${ow}=${vw}` : xw
    }
    const Sw = "/docs/how-to-monetise-your-game"
  },
  10251: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(801),
      vw = xw(1567),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        ccu: dw
      } = ww;
      const {
        t: xw
      } = (0, vw.I)();
      return (0, Ow.jsxs)("div", {
        className: Kw()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === dw
        }),
        children: [(0, Ow.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), xw("studio:liveCcu", {
          players: null === dw ? "-" : (0, ow.J)(dw)
        })]
      })
    }
  },
  10121: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => ow,
      i: () => Kw
    });
    var sw = xw(66);

    function Kw(ww, dw, xw, Kw) {
      let {
        keepOnReload: ow,
        keepOnFailedReload: vw = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [Ow, Ww] = (0, sw.useState)({
        status: "loading"
      });
      (0, sw.useEffect)((() => {
        if (!xw) return;
        let dw = !1;
        return Ww((ww => "loaded" === ww.status && !0 === (null === ow || void 0 === ow ? void 0 : ow(ww.data)) ? ww : {
          status: "loading"
        })), ww().then((ww => {
          dw || Ww({
            status: "loaded",
            data: ww
          })
        })).catch((ww => {
          console.error(Kw, ww), dw || Ww((ww => vw && "loaded" === ww.status ? ww : {
            status: "error"
          }))
        })), () => {
          dw = !0
        }
      }), [xw, ...dw]);
      return [Ow, (0, sw.useCallback)((ww => {
        Ww((dw => "loaded" === dw.status ? {
          status: "loaded",
          data: ww(dw.data)
        } : dw))
      }), [])]
    }

    function ow(ww, dw, xw, sw) {
      return Kw(ww, dw, xw, sw)[0]
    }

    function vw() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      return dw.some((ww => "error" === ww.status)) ? "error" : dw.some((ww => "loading" === ww.status)) ? "loading" : "ready"
    }
  },
  8600: (ww, dw, xw) => {
    function sw(ww) {
      return {
        notAfter: ww
      }
    }
    xw.d(dw, {
      B: () => Cw,
      F: () => Hw,
      d: () => Ww,
      h: () => Sw,
      j: () => Ow,
      n: () => sw,
      r: () => Kw,
      v: () => ow,
      z: () => vw
    });
    const Kw = sw("\\w$."),
      ow = sw("\\w.,");

    function vw(ww) {
      return dw => Ww(dw, ww)
    }

    function Ow(ww) {
      return dw => !ww.test(dw.input.slice(0, dw.index))
    }

    function Ww(ww, dw) {
      return ww.index > 0 && new RegExp(`[${dw}]`).test(ww.input[ww.index - 1])
    }

    function Sw(ww, dw, xw) {
      return function(ww) {
        return void 0 !== ww && "function" !== typeof ww
      }(xw) ? function(ww, dw, xw) {
        const sw = dw.flags.replace(/[gy]/g, ""),
          Kw = new RegExp(`[^${xw}](?:${dw.source})`, `${sw}g`),
          ow = [],
          vw = xw => {
            const sw = xw.index + xw[0].length;
            return ("" === xw[0] ? bw(ww, dw, sw) : sw) - 1
          },
          Ow = new RegExp(`(?:${dw.source})`, `${sw}y`).exec(ww);
        if (Ow) {
          if (ow.push(Ow), !dw.global) return ow;
          Kw.lastIndex = vw(Ow)
        }
        for (let Ww = Kw.exec(ww); Ww; Ww = Kw.exec(ww)) {
          const xw = bw(ww, dw, Ww.index) - Ww.index;
          if (Ww[0] = Ww[0].slice(xw), Ww.index += xw, ow.push(Ww), !dw.global) break;
          Kw.lastIndex = vw(Ww)
        }
        return ow
      }(ww, dw, xw.notAfter) : function(ww, dw, xw) {
        const sw = new RegExp(dw.source, `${dw.flags.replace(/[gy]/g,"")}g`),
          Kw = [];
        for (let ow = sw.exec(ww); ow; ow = sw.exec(ww))
          if (!xw || xw(ow)) {
            if (Kw.push(ow), !dw.global) break;
            "" === ow[0] && (sw.lastIndex = bw(ww, dw, sw.lastIndex))
          } else sw.lastIndex = bw(ww, dw, ow.index);
        return Kw
      }(ww, dw, xw)
    }

    function Cw(ww, dw, xw, sw) {
      let Kw = "",
        ow = 0;
      for (const vw of Sw(ww, dw, xw)) Kw += ww.slice(ow, vw.index) + sw(vw), ow = vw.index + vw[0].length;
      return Kw + ww.slice(ow)
    }

    function Hw(ww, dw, xw) {
      const sw = [];
      let Kw = 0;
      for (const ow of Sw(ww, dw, xw)) sw.push(ww.slice(Kw, ow.index)), Kw = ow.index + ow[0].length;
      return [...sw, ww.slice(Kw)]
    }

    function bw(ww, dw, xw) {
      var sw;
      return xw + (dw.unicode && (null !== (sw = ww.codePointAt(xw)) && void 0 !== sw ? sw : 0) > 65535 ? 2 : 1)
    }
  },
  10213: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Ow,
      f: () => ow,
      i: () => Kw
    });
    var sw = xw(10142);

    function Kw(ww) {
      return ww.split(" / ").pop()
    }

    function ow(ww, dw) {
      return /^-?\d+$/.test(dw) ? `${ww} ${dw}` : dw
    }

    function vw(ww, dw) {
      for (const [xw, Kw] of Object.entries(ww))
        if (xw !== sw.b)
          for (const [ww, sw] of Object.entries(Kw)) dw(xw, ww, sw)
    }

    function Ow(ww, dw) {
      vw(ww, ((ww, xw, sw) => {
        for (const [Kw, ow] of Object.entries(sw)) dw(ww, xw, Kw, ow)
      }))
    }
  },
  10215: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      i: () => Sw,
      k: () => Ww,
      l: () => Ow,
      m: () => Hw
    });
    var sw = xw(10151),
      Kw = xw(10213);
    const ow = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      vw = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function Ow(ww) {
      return (0, sw.A)(ww).some((ww => ow.test(ww)))
    }

    function Ww(ww, dw, xw) {
      const sw = new Map(ww.map((ww => [ww.name, ww]))),
        ow = sw.get((0, Kw.i)(dw)),
        vw = sw.get((0, Kw.i)(xw)),
        Ww = new Map,
        Sw = ww.filter((ww => {
          const dw = Ww.get(ww.type),
            xw = null !== dw && void 0 !== dw ? dw : Ow(ww.type);
          return Ww.set(ww.type, xw), xw
        })).sort(((ww, dw) => {
          var xw, sw;
          return (null !== (xw = dw.players) && void 0 !== xw ? xw : -1) - (null !== (sw = ww.players) && void 0 !== sw ? sw : -1) || ww.timeMs - dw.timeMs || ww.name.localeCompare(dw.name)
        }));
      if (void 0 === ow || void 0 === vw || ow.timeMs > vw.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const Cw = ww => {
          var dw;
          return (null !== (dw = ww.categories) && void 0 !== dw ? dw : [{
            ...ww,
            name: null
          }]).some((ww => {
            let {
              name: dw,
              timeMs: xw
            } = ww;
            const [sw, Kw] = (ww => {
              var dw, xw;
              const sw = null === (dw = ow.categories) || void 0 === dw ? void 0 : dw.find((dw => {
                  let {
                    name: xw
                  } = dw;
                  return xw === ww
                })),
                Kw = null === (xw = vw.categories) || void 0 === xw ? void 0 : xw.find((dw => {
                  let {
                    name: xw
                  } = dw;
                  return xw === ww
                }));
              return void 0 !== sw && void 0 !== Kw && sw.timeMs <= Kw.timeMs ? [sw.timeMs, Kw.timeMs] : [ow.timeMs, vw.timeMs]
            })(dw);
            return xw >= sw && xw <= Kw
          }))
        },
        Hw = Sw.filter((ww => !Cw(ww)));
      return {
        window: {
          from: ow,
          to: vw
        },
        atStep: Sw.filter(Cw),
        elsewhere: Hw
      }
    }

    function Sw(ww) {
      var dw, xw;
      const [sw] = ww.atStep, [Kw] = ww.elsewhere;
      return void 0 === sw ? null : void 0 === Kw || (null !== (dw = sw.players) && void 0 !== dw ? dw : -1) >= (null !== (xw = Kw.players) && void 0 !== xw ? xw : -1) ? sw : null
    }

    function Cw(ww) {
      const dw = ww => {
          const dw = ww.name.length > ww.type.length ? (0, sw.A)(ww.name.slice(ww.type.length)).slice(0, 1) : [];
          return (dw.length > 0 ? dw : (0, sw.A)(ww.type)).filter((ww => !ow.test(ww) && !vw.test(ww) && !/^\d+$/.test(ww))).map(Hw)
        },
        xw = new Set(ww.atStep.flatMap(dw));
      return new Set(ww.elsewhere.flatMap(dw).filter((ww => !xw.has(ww))))
    }

    function Hw(ww) {
      return ww.length > 3 && ww.endsWith("s") && !ww.endsWith("ss") ? ww.slice(0, -1) : ww
    }
  },
  10142: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => ow,
      h: () => vw,
      i: () => Kw,
      j: () => Ow,
      k: () => Cw,
      l: () => Ww
    });
    const sw = "All Game Categories",
      Kw = 120,
      ow = 200,
      vw = 500;

    function Ow(ww) {
      return JSON.stringify([ww.game_category_id, ww.event_type, ww.event_value])
    }

    function Ww(ww, dw) {
      const xw = new Map,
        sw = new Map;
      ww.forEach((ww => {
        xw.set(ww, 0), sw.set(ww, [])
      })), dw.forEach((ww => {
        var dw, Kw;
        xw.set(ww.toKey, (null !== (dw = xw.get(ww.toKey)) && void 0 !== dw ? dw : 0) + 1), null === (Kw = sw.get(ww.fromKey)) || void 0 === Kw || Kw.push(ww.toKey)
      }));
      const Kw = ww.filter((ww => 0 === xw.get(ww))),
        ow = [];
      for (let Ow = 0; Ow < Kw.length; Ow++) {
        var vw;
        const ww = Kw[Ow];
        ow.push(ww), null === (vw = sw.get(ww)) || void 0 === vw || vw.forEach((ww => {
          const dw = xw.get(ww) - 1;
          xw.set(ww, dw), 0 === dw && Kw.push(ww)
        }))
      }
      return ow.length === xw.size ? ow : null
    }

    function Sw(ww) {
      let dw = 3735928559,
        xw = 1103547991;
      for (let sw = 0; sw < ww.length; sw++) {
        const Kw = ww.charCodeAt(sw);
        dw = Math.imul(dw ^ Kw, 2654435761), xw = Math.imul(xw ^ Kw, 1597334677)
      }
      return dw = Math.imul(dw ^ dw >>> 16, 2246822507) ^ Math.imul(xw ^ xw >>> 13, 3266489909), xw = Math.imul(xw ^ xw >>> 16, 2246822507) ^ Math.imul(dw ^ dw >>> 13, 3266489909), (4294967296 * (2097151 & xw) + (dw >>> 0)).toString(36)
    }

    function Cw(ww, dw) {
      const xw = new Map;
      ww.forEach((ww => {
        xw.set(ww, [])
      })), dw.forEach((ww => {
        var dw;
        null === (dw = xw.get(ww.toKey)) || void 0 === dw || dw.push(ww.fromKey)
      }));
      const sw = new Map;
      for (const vw of null !== (Kw = Ww(ww, dw)) && void 0 !== Kw ? Kw : []) {
        var Kw, ow;
        const ww = (null !== (ow = xw.get(vw)) && void 0 !== ow ? ow : []).map((ww => sw.get(ww))).sort();
        sw.set(vw, Sw(JSON.stringify([vw, ww])))
      }
      return sw
    }
  },
  10286: () => {},
  8617: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);