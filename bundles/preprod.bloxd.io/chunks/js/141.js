export const id = 141;
export const ids = [141];
export const modules = {
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10484: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => KU,
      g: () => vU,
      h: () => MU,
      l: () => nU,
      p: () => AU
    });
    aU(10490);
    var EU = aU(76),
      cU = aU(2078),
      XU = aU(1609),
      dU = aU(1932),
      HU = aU(2071),
      sU = aU(1482),
      hU = aU(10498),
      DU = aU(1455);
    const vU = (0, EU.createContext)(!1);

    function AU() {
      return (0, EU.useContext)(vU)
    }

    function nU() {
      const {
        userContext: UU
      } = (0, sU.d)(), [pU] = (0, cU.f)();
      return pU.get(hU.m) === hU.k && UU.playerHasRank("developer")
    }

    function MU(UU) {
      let {
        to: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return (0, DU.jsxs)(HU.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: pU,
        children: [(0, DU.jsx)(dU.d, {
          name: "eye"
        }), aU("creatorMonetise:viewAsCreator")]
      })
    }

    function KU(UU) {
      let {
        name: pU,
        exitTo: aU,
        tabTo: EU
      } = UU;
      const {
        t: cU
      } = (0, XU.J)(), [sU, hU] = cU("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, DU.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, DU.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, DU.jsx)(dU.d, {
            name: "eye"
          }), null === pU && cU("creatorMonetise:viewingAsCreator"), null !== pU && (0, DU.jsxs)("span", {
            children: [sU, void 0 === EU ? pU : (0, DU.jsx)(HU.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: EU,
              children: pU
            }), hU]
          })]
        }), (0, DU.jsx)(HU.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: aU,
          children: cU("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10498: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => HU,
      h: () => hU,
      k: () => dU,
      m: () => XU
    });
    var EU = aU(1398),
      cU = aU(2097);
    const XU = "viewAs",
      dU = "creator";

    function HU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = (0, cU.t)((0, EU.d)(UU), "monetise");
      return pU ? `${aU}&${XU}=${dU}` : aU
    }

    function sU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = `${cU.A.monetise}/${encodeURIComponent(UU)}`;
      return pU ? `${aU}?${XU}=${dU}` : aU
    }
    const hU = "/docs/how-to-monetise-your-game"
  },
  10457: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(768),
      dU = aU(1609),
      HU = aU(1455);

    function sU(UU) {
      let {
        ccu: pU
      } = UU;
      const {
        t: aU
      } = (0, dU.J)();
      return (0, HU.jsxs)("div", {
        className: cU()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === pU
        }),
        children: [(0, HU.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), aU("studio:liveCcu", {
          players: null === pU ? "-" : (0, XU.H)(pU)
        })]
      })
    }
  },
  10333: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      e: () => XU,
      h: () => cU
    });
    var EU = aU(76);

    function cU(UU, pU, aU, cU) {
      let {
        keepOnReload: XU,
        keepOnFailedReload: dU = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [HU, sU] = (0, EU.useState)({
        status: "loading"
      });
      (0, EU.useEffect)((() => {
        if (!aU) return;
        let pU = !1;
        return sU((UU => "loaded" === UU.status && !0 === (null === XU || void 0 === XU ? void 0 : XU(UU.data)) ? UU : {
          status: "loading"
        })), UU().then((UU => {
          pU || sU({
            status: "loaded",
            data: UU
          })
        })).catch((UU => {
          console.error(cU, UU), pU || sU((UU => dU && "loaded" === UU.status ? UU : {
            status: "error"
          }))
        })), () => {
          pU = !0
        }
      }), [aU, ...pU]);
      return [HU, (0, EU.useCallback)((UU => {
        sU((pU => "loaded" === pU.status ? {
          status: "loaded",
          data: UU(pU.data)
        } : pU))
      }), [])]
    }

    function XU(UU, pU, aU, EU) {
      return cU(UU, pU, aU, EU)[0]
    }

    function dU() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return pU.some((UU => "error" === UU.status)) ? "error" : pU.some((UU => "loading" === UU.status)) ? "loading" : "ready"
    }
  },
  8745: (UU, pU, aU) => {
    function EU(UU) {
      return {
        notAfter: UU
      }
    }
    aU.d(pU, {
      c: () => sU,
      e: () => DU,
      i: () => HU,
      l: () => EU,
      n: () => cU,
      r: () => XU,
      v: () => dU,
      x: () => vU,
      z: () => AU
    });
    const cU = EU("\\w$."),
      XU = EU("\\w.,");

    function dU(UU) {
      return pU => sU(pU, UU)
    }

    function HU(UU) {
      return pU => !UU.test(pU.input.slice(0, pU.index))
    }

    function sU(UU, pU) {
      return UU.index > 0 && new RegExp(`[${pU}]`).test(UU.input[UU.index - 1])
    }

    function hU(UU) {
      return void 0 !== UU && "function" !== typeof UU
    }

    function DU(UU, pU, aU) {
      return hU(aU) ? KU(UU, pU, aU.notAfter) : MU(UU, pU, aU)
    }

    function vU(UU, pU, aU, EU) {
      let cU = "",
        XU = 0;
      for (const dU of DU(UU, pU, aU)) cU += UU.slice(XU, dU.index) + EU(dU), XU = dU.index + dU[0].length;
      return cU + UU.slice(XU)
    }

    function AU(UU, pU, aU) {
      const EU = [];
      let cU = 0;
      for (const XU of DU(UU, pU, aU)) EU.push(UU.slice(cU, XU.index)), cU = XU.index + XU[0].length;
      return [...EU, UU.slice(cU)]
    }

    function nU(UU, pU, aU) {
      var EU;
      return aU + (pU.unicode && (null !== (EU = UU.codePointAt(aU)) && void 0 !== EU ? EU : 0) > 65535 ? 2 : 1)
    }

    function MU(UU, pU, aU) {
      const EU = new RegExp(pU.source, `${pU.flags.replace(/[gy]/g,"")}g`),
        cU = [];
      for (let XU = EU.exec(UU); XU; XU = EU.exec(UU))
        if (!aU || aU(XU)) {
          if (cU.push(XU), !pU.global) break;
          "" === XU[0] && (EU.lastIndex = nU(UU, pU, EU.lastIndex))
        } else EU.lastIndex = nU(UU, pU, XU.index);
      return cU
    }

    function KU(UU, pU, aU) {
      const EU = pU.flags.replace(/[gy]/g, ""),
        cU = new RegExp(`[^${aU}](?:${pU.source})`, `${EU}g`),
        XU = [],
        dU = aU => {
          const EU = aU.index + aU[0].length;
          return ("" === aU[0] ? nU(UU, pU, EU) : EU) - 1
        },
        HU = new RegExp(`(?:${pU.source})`, `${EU}y`).exec(UU);
      if (HU) {
        if (XU.push(HU), !pU.global) return XU;
        cU.lastIndex = dU(HU)
      }
      for (let sU = cU.exec(UU); sU; sU = cU.exec(UU)) {
        const aU = nU(UU, pU, sU.index) - sU.index;
        if (sU[0] = sU[0].slice(aU), sU.index += aU, XU.push(sU), !pU.global) break;
        cU.lastIndex = dU(sU)
      }
      return XU
    }
  },
  10408: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      i: () => HU,
      m: () => XU,
      p: () => cU
    });
    var EU = aU(10341);

    function cU(UU) {
      return UU.split(" / ").pop()
    }

    function XU(UU, pU) {
      return /^-?\d+$/.test(pU) ? `${UU} ${pU}` : pU
    }

    function dU(UU, pU) {
      for (const [aU, cU] of Object.entries(UU))
        if (aU !== EU.b)
          for (const [UU, EU] of Object.entries(cU)) pU(aU, UU, EU)
    }

    function HU(UU, pU) {
      dU(UU, ((UU, aU, EU) => {
        for (const [cU, XU] of Object.entries(EU)) pU(UU, aU, cU, XU)
      }))
    }
  },
  10412: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      f: () => hU,
      j: () => sU,
      k: () => HU,
      n: () => vU
    });
    var EU = aU(10346),
      cU = aU(10408);
    const XU = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      dU = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function HU(UU) {
      return (0, EU.D)(UU).some((UU => XU.test(UU)))
    }

    function sU(UU, pU, aU) {
      const EU = new Map(UU.map((UU => [UU.name, UU]))),
        XU = EU.get((0, cU.p)(pU)),
        dU = EU.get((0, cU.p)(aU)),
        sU = new Map,
        hU = UU.filter((UU => {
          const pU = sU.get(UU.type),
            aU = null !== pU && void 0 !== pU ? pU : HU(UU.type);
          return sU.set(UU.type, aU), aU
        })).sort(((UU, pU) => {
          var aU, EU;
          return (null !== (aU = pU.players) && void 0 !== aU ? aU : -1) - (null !== (EU = UU.players) && void 0 !== EU ? EU : -1) || UU.timeMs - pU.timeMs || UU.name.localeCompare(pU.name)
        }));
      if (void 0 === XU || void 0 === dU || XU.timeMs > dU.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const DU = UU => {
          var pU, aU;
          const EU = null === (pU = XU.categories) || void 0 === pU ? void 0 : pU.find((pU => {
              let {
                name: aU
              } = pU;
              return aU === UU
            })),
            cU = null === (aU = dU.categories) || void 0 === aU ? void 0 : aU.find((pU => {
              let {
                name: aU
              } = pU;
              return aU === UU
            }));
          return void 0 !== EU && void 0 !== cU && EU.timeMs <= cU.timeMs ? [EU.timeMs, cU.timeMs] : [XU.timeMs, dU.timeMs]
        },
        vU = UU => {
          var pU;
          return (null !== (pU = UU.categories) && void 0 !== pU ? pU : [{
            ...UU,
            name: null
          }]).some((UU => {
            let {
              name: pU,
              timeMs: aU
            } = UU;
            const [EU, cU] = DU(pU);
            return aU >= EU && aU <= cU
          }))
        },
        AU = hU.filter((UU => !vU(UU)));
      return {
        window: {
          from: XU,
          to: dU
        },
        atStep: hU.filter(vU),
        elsewhere: AU
      }
    }

    function hU(UU) {
      var pU, aU;
      const [EU] = UU.atStep, [cU] = UU.elsewhere;
      return void 0 === EU ? null : void 0 === cU || (null !== (pU = EU.players) && void 0 !== pU ? pU : -1) >= (null !== (aU = cU.players) && void 0 !== aU ? aU : -1) ? EU : null
    }

    function DU(UU) {
      const pU = UU => {
          const pU = UU.name.length > UU.type.length ? (0, EU.D)(UU.name.slice(UU.type.length)).slice(0, 1) : [];
          return (pU.length > 0 ? pU : (0, EU.D)(UU.type)).filter((UU => !XU.test(UU) && !dU.test(UU) && !/^\d+$/.test(UU))).map(vU)
        },
        aU = new Set(UU.atStep.flatMap(pU));
      return new Set(UU.elsewhere.flatMap(pU).filter((UU => !aU.has(UU))))
    }

    function vU(UU) {
      return UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU
    }
  },
  10341: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => XU,
      g: () => dU,
      i: () => cU,
      k: () => HU,
      m: () => DU,
      n: () => sU
    });
    const EU = "All Game Categories",
      cU = 120,
      XU = 200,
      dU = 500;

    function HU(UU) {
      return JSON.stringify([UU.game_category_id, UU.event_type, UU.event_value])
    }

    function sU(UU, pU) {
      const aU = new Map,
        EU = new Map;
      UU.forEach((UU => {
        aU.set(UU, 0), EU.set(UU, [])
      })), pU.forEach((UU => {
        var pU, cU;
        aU.set(UU.toKey, (null !== (pU = aU.get(UU.toKey)) && void 0 !== pU ? pU : 0) + 1), null === (cU = EU.get(UU.fromKey)) || void 0 === cU || cU.push(UU.toKey)
      }));
      const cU = UU.filter((UU => 0 === aU.get(UU))),
        XU = [];
      for (let HU = 0; HU < cU.length; HU++) {
        var dU;
        const UU = cU[HU];
        XU.push(UU), null === (dU = EU.get(UU)) || void 0 === dU || dU.forEach((UU => {
          const pU = aU.get(UU) - 1;
          aU.set(UU, pU), 0 === pU && cU.push(UU)
        }))
      }
      return XU.length === aU.size ? XU : null
    }

    function hU(UU) {
      let pU = 3735928559,
        aU = 1103547991;
      for (let EU = 0; EU < UU.length; EU++) {
        const cU = UU.charCodeAt(EU);
        pU = Math.imul(pU ^ cU, 2654435761), aU = Math.imul(aU ^ cU, 1597334677)
      }
      return pU = Math.imul(pU ^ pU >>> 16, 2246822507) ^ Math.imul(aU ^ aU >>> 13, 3266489909), aU = Math.imul(aU ^ aU >>> 16, 2246822507) ^ Math.imul(pU ^ pU >>> 13, 3266489909), (4294967296 * (2097151 & aU) + (pU >>> 0)).toString(36)
    }

    function DU(UU, pU) {
      const aU = new Map;
      UU.forEach((UU => {
        aU.set(UU, [])
      })), pU.forEach((UU => {
        var pU;
        null === (pU = aU.get(UU.toKey)) || void 0 === pU || pU.push(UU.fromKey)
      }));
      const EU = new Map;
      for (const dU of null !== (cU = sU(UU, pU)) && void 0 !== cU ? cU : []) {
        var cU, XU;
        const UU = (null !== (XU = aU.get(dU)) && void 0 !== XU ? XU : []).map((UU => EU.get(UU))).sort();
        EU.set(dU, hU(JSON.stringify([dU, UU])))
      }
      return EU
    }
  },
  10490: () => {},
  8759: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);