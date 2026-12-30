export const id = 140;
export const ids = [140];
export const modules = {
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10469: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      g: () => UK,
      i: () => jK,
      m: () => sK,
      p: () => vK
    });
    iK(10476);
    var pK = iK(59),
      aK = iK(2032),
      AK = iK(1496),
      XK = iK(1884),
      VK = iK(2029),
      rK = iK(1397),
      QK = iK(10478),
      WK = iK(1368);
    const UK = (0, pK.createContext)(!1);

    function vK() {
      return (0, pK.useContext)(UK)
    }

    function sK() {
      const {
        userContext: KK
      } = (0, rK.c)(), [wK] = (0, aK.f)();
      return wK.get(QK.l) === QK.i && KK.playerHasRank("developer")
    }

    function jK(KK) {
      let {
        to: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return (0, WK.jsxs)(VK.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: wK,
        children: [(0, WK.jsx)(XK.b, {
          name: "eye"
        }), iK("creatorMonetise:viewAsCreator")]
      })
    }

    function tK(KK) {
      let {
        name: wK,
        exitTo: iK,
        tabTo: pK
      } = KK;
      const {
        t: aK
      } = (0, AK.C)(), [rK, QK] = aK("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, WK.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, WK.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, WK.jsx)(XK.b, {
            name: "eye"
          }), null === wK && aK("creatorMonetise:viewingAsCreator"), null !== wK && (0, WK.jsxs)("span", {
            children: [rK, void 0 === pK ? wK : (0, WK.jsx)(VK.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: pK,
              children: wK
            }), QK]
          })]
        }), (0, WK.jsx)(VK.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: iK,
          children: aK("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10478: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      g: () => VK,
      h: () => QK,
      i: () => XK,
      l: () => AK
    });
    var pK = iK(1309),
      aK = iK(2060);
    const AK = "viewAs",
      XK = "creator";

    function VK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iK = (0, aK.u)((0, pK.c)(KK), "monetise");
      return wK ? `${iK}&${AK}=${XK}` : iK
    }

    function rK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iK = `${aK.B.monetise}/${encodeURIComponent(KK)}`;
      return wK ? `${iK}?${AK}=${XK}` : iK
    }
    const QK = "/docs/how-to-monetise-your-game"
  },
  10438: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(710),
      XK = iK(1496),
      VK = iK(1368);

    function rK(KK) {
      let {
        ccu: wK
      } = KK;
      const {
        t: iK
      } = (0, XK.C)();
      return (0, VK.jsxs)("div", {
        className: aK()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === wK
        }),
        children: [(0, VK.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), iK("studio:liveCcu", {
          players: null === wK ? "-" : (0, AK.I)(wK)
        })]
      })
    }
  },
  10290: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      h: () => AK,
      k: () => aK
    });
    var pK = iK(59);

    function aK(KK, wK, iK, aK) {
      let {
        keepOnReload: AK,
        keepOnFailedReload: XK = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [VK, rK] = (0, pK.useState)({
        status: "loading"
      });
      (0, pK.useEffect)((() => {
        if (!iK) return;
        let wK = !1;
        return rK((KK => "loaded" === KK.status && !0 === (null === AK || void 0 === AK ? void 0 : AK(KK.data)) ? KK : {
          status: "loading"
        })), KK().then((KK => {
          wK || rK({
            status: "loaded",
            data: KK
          })
        })).catch((KK => {
          console.error(aK, KK), wK || rK((KK => XK && "loaded" === KK.status ? KK : {
            status: "error"
          }))
        })), () => {
          wK = !0
        }
      }), [iK, ...wK]);
      return [VK, (0, pK.useCallback)((KK => {
        rK((wK => "loaded" === wK.status ? {
          status: "loaded",
          data: KK(wK.data)
        } : wK))
      }), [])]
    }

    function AK(KK, wK, iK, pK) {
      return aK(KK, wK, iK, pK)[0]
    }

    function XK() {
      for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
      return wK.some((KK => "error" === KK.status)) ? "error" : wK.some((KK => "loading" === KK.status)) ? "loading" : "ready"
    }
  },
  8714: (KK, wK, iK) => {
    function pK(KK) {
      return {
        notAfter: KK
      }
    }
    iK.d(wK, {
      d: () => rK,
      e: () => QK,
      i: () => VK,
      l: () => pK,
      m: () => aK,
      o: () => AK,
      p: () => XK,
      r: () => WK,
      s: () => UK
    });
    const aK = pK("\\w$."),
      AK = pK("\\w.,");

    function XK(KK) {
      return wK => rK(wK, KK)
    }

    function VK(KK) {
      return wK => !KK.test(wK.input.slice(0, wK.index))
    }

    function rK(KK, wK) {
      return KK.index > 0 && new RegExp(`[${wK}]`).test(KK.input[KK.index - 1])
    }

    function QK(KK, wK, iK) {
      return function(KK) {
        return void 0 !== KK && "function" !== typeof KK
      }(iK) ? function(KK, wK, iK) {
        const pK = wK.flags.replace(/[gy]/g, ""),
          aK = new RegExp(`[^${iK}](?:${wK.source})`, `${pK}g`),
          AK = [],
          XK = iK => {
            const pK = iK.index + iK[0].length;
            return ("" === iK[0] ? vK(KK, wK, pK) : pK) - 1
          },
          VK = new RegExp(`(?:${wK.source})`, `${pK}y`).exec(KK);
        if (VK) {
          if (AK.push(VK), !wK.global) return AK;
          aK.lastIndex = XK(VK)
        }
        for (let rK = aK.exec(KK); rK; rK = aK.exec(KK)) {
          const iK = vK(KK, wK, rK.index) - rK.index;
          if (rK[0] = rK[0].slice(iK), rK.index += iK, AK.push(rK), !wK.global) break;
          aK.lastIndex = XK(rK)
        }
        return AK
      }(KK, wK, iK.notAfter) : function(KK, wK, iK) {
        const pK = new RegExp(wK.source, `${wK.flags.replace(/[gy]/g,"")}g`),
          aK = [];
        for (let AK = pK.exec(KK); AK; AK = pK.exec(KK))
          if (!iK || iK(AK)) {
            if (aK.push(AK), !wK.global) break;
            "" === AK[0] && (pK.lastIndex = vK(KK, wK, pK.lastIndex))
          } else pK.lastIndex = vK(KK, wK, AK.index);
        return aK
      }(KK, wK, iK)
    }

    function WK(KK, wK, iK, pK) {
      let aK = "",
        AK = 0;
      for (const XK of QK(KK, wK, iK)) aK += KK.slice(AK, XK.index) + pK(XK), AK = XK.index + XK[0].length;
      return aK + KK.slice(AK)
    }

    function UK(KK, wK, iK) {
      const pK = [];
      let aK = 0;
      for (const AK of QK(KK, wK, iK)) pK.push(KK.slice(aK, AK.index)), aK = AK.index + AK[0].length;
      return [...pK, KK.slice(aK)]
    }

    function vK(KK, wK, iK) {
      var pK;
      return iK + (wK.unicode && (null !== (pK = KK.codePointAt(iK)) && void 0 !== pK ? pK : 0) > 65535 ? 2 : 1)
    }
  },
  10386: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => VK,
      j: () => AK,
      l: () => aK
    });
    var pK = iK(10312);

    function aK(KK) {
      return KK.split(" / ").pop()
    }

    function AK(KK, wK) {
      return /^-?\d+$/.test(wK) ? `${KK} ${wK}` : wK
    }

    function XK(KK, wK) {
      for (const [iK, aK] of Object.entries(KK))
        if (iK !== pK.e)
          for (const [KK, pK] of Object.entries(aK)) wK(iK, KK, pK)
    }

    function VK(KK, wK) {
      XK(KK, ((KK, iK, pK) => {
        for (const [aK, AK] of Object.entries(pK)) wK(KK, iK, aK, AK)
      }))
    }
  },
  10390: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      i: () => QK,
      l: () => rK,
      n: () => VK,
      o: () => UK
    });
    var pK = iK(10318),
      aK = iK(10386);
    const AK = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      XK = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function VK(KK) {
      return (0, pK.x)(KK).some((KK => AK.test(KK)))
    }

    function rK(KK, wK, iK) {
      const pK = new Map(KK.map((KK => [KK.name, KK]))),
        AK = pK.get((0, aK.l)(wK)),
        XK = pK.get((0, aK.l)(iK)),
        rK = new Map,
        QK = KK.filter((KK => {
          const wK = rK.get(KK.type),
            iK = null !== wK && void 0 !== wK ? wK : VK(KK.type);
          return rK.set(KK.type, iK), iK
        })).sort(((KK, wK) => {
          var iK, pK;
          return (null !== (iK = wK.players) && void 0 !== iK ? iK : -1) - (null !== (pK = KK.players) && void 0 !== pK ? pK : -1) || KK.timeMs - wK.timeMs || KK.name.localeCompare(wK.name)
        }));
      if (void 0 === AK || void 0 === XK || AK.timeMs > XK.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const WK = KK => {
          var wK;
          return (null !== (wK = KK.categories) && void 0 !== wK ? wK : [{
            ...KK,
            name: null
          }]).some((KK => {
            let {
              name: wK,
              timeMs: iK
            } = KK;
            const [pK, aK] = (KK => {
              var wK, iK;
              const pK = null === (wK = AK.categories) || void 0 === wK ? void 0 : wK.find((wK => {
                  let {
                    name: iK
                  } = wK;
                  return iK === KK
                })),
                aK = null === (iK = XK.categories) || void 0 === iK ? void 0 : iK.find((wK => {
                  let {
                    name: iK
                  } = wK;
                  return iK === KK
                }));
              return void 0 !== pK && void 0 !== aK && pK.timeMs <= aK.timeMs ? [pK.timeMs, aK.timeMs] : [AK.timeMs, XK.timeMs]
            })(wK);
            return iK >= pK && iK <= aK
          }))
        },
        UK = QK.filter((KK => !WK(KK)));
      return {
        window: {
          from: AK,
          to: XK
        },
        atStep: QK.filter(WK),
        elsewhere: UK
      }
    }

    function QK(KK) {
      var wK, iK;
      const [pK] = KK.atStep, [aK] = KK.elsewhere;
      return void 0 === pK ? null : void 0 === aK || (null !== (wK = pK.players) && void 0 !== wK ? wK : -1) >= (null !== (iK = aK.players) && void 0 !== iK ? iK : -1) ? pK : null
    }

    function WK(KK) {
      const wK = KK => {
          const wK = KK.name.length > KK.type.length ? (0, pK.x)(KK.name.slice(KK.type.length)).slice(0, 1) : [];
          return (wK.length > 0 ? wK : (0, pK.x)(KK.type)).filter((KK => !AK.test(KK) && !XK.test(KK) && !/^\d+$/.test(KK))).map(UK)
        },
        iK = new Set(KK.atStep.flatMap(wK));
      return new Set(KK.elsewhere.flatMap(wK).filter((KK => !iK.has(KK))))
    }

    function UK(KK) {
      return KK.length > 3 && KK.endsWith("s") && !KK.endsWith("ss") ? KK.slice(0, -1) : KK
    }
  },
  10312: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      g: () => AK,
      i: () => XK,
      m: () => aK,
      o: () => VK,
      s: () => WK,
      t: () => rK
    });
    const pK = "All Game Categories",
      aK = 120,
      AK = 200,
      XK = 500;

    function VK(KK) {
      return JSON.stringify([KK.game_category_id, KK.event_type, KK.event_value])
    }

    function rK(KK, wK) {
      const iK = new Map,
        pK = new Map;
      KK.forEach((KK => {
        iK.set(KK, 0), pK.set(KK, [])
      })), wK.forEach((KK => {
        var wK, aK;
        iK.set(KK.toKey, (null !== (wK = iK.get(KK.toKey)) && void 0 !== wK ? wK : 0) + 1), null === (aK = pK.get(KK.fromKey)) || void 0 === aK || aK.push(KK.toKey)
      }));
      const aK = KK.filter((KK => 0 === iK.get(KK))),
        AK = [];
      for (let VK = 0; VK < aK.length; VK++) {
        var XK;
        const KK = aK[VK];
        AK.push(KK), null === (XK = pK.get(KK)) || void 0 === XK || XK.forEach((KK => {
          const wK = iK.get(KK) - 1;
          iK.set(KK, wK), 0 === wK && aK.push(KK)
        }))
      }
      return AK.length === iK.size ? AK : null
    }

    function QK(KK) {
      let wK = 3735928559,
        iK = 1103547991;
      for (let pK = 0; pK < KK.length; pK++) {
        const aK = KK.charCodeAt(pK);
        wK = Math.imul(wK ^ aK, 2654435761), iK = Math.imul(iK ^ aK, 1597334677)
      }
      return wK = Math.imul(wK ^ wK >>> 16, 2246822507) ^ Math.imul(iK ^ iK >>> 13, 3266489909), iK = Math.imul(iK ^ iK >>> 16, 2246822507) ^ Math.imul(wK ^ wK >>> 13, 3266489909), (4294967296 * (2097151 & iK) + (wK >>> 0)).toString(36)
    }

    function WK(KK, wK) {
      const iK = new Map;
      KK.forEach((KK => {
        iK.set(KK, [])
      })), wK.forEach((KK => {
        var wK;
        null === (wK = iK.get(KK.toKey)) || void 0 === wK || wK.push(KK.fromKey)
      }));
      const pK = new Map;
      for (const XK of null !== (aK = rK(KK, wK)) && void 0 !== aK ? aK : []) {
        var aK, AK;
        const KK = (null !== (AK = iK.get(XK)) && void 0 !== AK ? AK : []).map((KK => pK.get(KK))).sort();
        pK.set(XK, QK(JSON.stringify([XK, KK])))
      }
      return pK
    }
  },
  10476: () => {},
  8724: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);