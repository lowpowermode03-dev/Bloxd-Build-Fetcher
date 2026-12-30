export const id = 141;
export const ids = [141];
export const modules = {
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10404: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      d: () => uD,
      e: () => CD,
      f: () => SD,
      j: () => yD
    });
    aD(10411);
    var cD = aD(70),
      mD = aD(2084),
      kD = aD(1522),
      TD = aD(1911),
      vD = aD(2079),
      nD = aD(1454),
      sD = aD(10413),
      ID = aD(1435);
    const uD = (0, cD.createContext)(!1);

    function yD() {
      return (0, cD.useContext)(uD)
    }

    function SD() {
      const {
        userContext: DD
      } = (0, nD.d)(), [ED] = (0, mD.i)();
      return ED.get(sD.q) === sD.p && DD.playerHasRank("developer")
    }

    function CD(DD) {
      let {
        to: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return (0, ID.jsxs)(vD.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: ED,
        children: [(0, ID.jsx)(TD.e, {
          name: "eye"
        }), aD("creatorMonetise:viewAsCreator")]
      })
    }

    function FD(DD) {
      let {
        name: ED,
        exitTo: aD,
        tabTo: cD
      } = DD;
      const {
        t: mD
      } = (0, kD.H)(), [nD, sD] = mD("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, ID.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, ID.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, ID.jsx)(TD.e, {
            name: "eye"
          }), null === ED && mD("creatorMonetise:viewingAsCreator"), null !== ED && (0, ID.jsxs)("span", {
            children: [nD, void 0 === cD ? ED : (0, ID.jsx)(vD.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: cD,
              children: ED
            }), sD]
          })]
        }), (0, ID.jsx)(vD.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: aD,
          children: mD("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10413: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      i: () => vD,
      m: () => sD,
      p: () => TD,
      q: () => kD
    });
    var cD = aD(1366),
      mD = aD(2108);
    const kD = "viewAs",
      TD = "creator";

    function vD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aD = (0, mD.r)((0, cD.d)(DD), "monetise");
      return ED ? `${aD}&${kD}=${TD}` : aD
    }

    function nD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aD = `${mD.u.monetise}/${encodeURIComponent(DD)}`;
      return ED ? `${aD}?${kD}=${TD}` : aD
    }
    const sD = "/docs/how-to-monetise-your-game"
  },
  10372: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(715),
      TD = aD(1522),
      vD = aD(1435);

    function nD(DD) {
      let {
        ccu: ED
      } = DD;
      const {
        t: aD
      } = (0, TD.H)();
      return (0, vD.jsxs)("div", {
        className: mD()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === ED
        }),
        children: [(0, vD.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), aD("studio:liveCcu", {
          players: null === ED ? "-" : (0, kD.I)(ED)
        })]
      })
    }
  },
  10254: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => kD,
      f: () => mD
    });
    var cD = aD(70);

    function mD(DD, ED, aD, mD) {
      let {
        keepOnReload: kD,
        keepOnFailedReload: TD = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [vD, nD] = (0, cD.useState)({
        status: "loading"
      });
      (0, cD.useEffect)((() => {
        if (!aD) return;
        let ED = !1;
        return nD((DD => "loaded" === DD.status && !0 === (null === kD || void 0 === kD ? void 0 : kD(DD.data)) ? DD : {
          status: "loading"
        })), DD().then((DD => {
          ED || nD({
            status: "loaded",
            data: DD
          })
        })).catch((DD => {
          console.error(mD, DD), ED || nD((DD => TD && "loaded" === DD.status ? DD : {
            status: "error"
          }))
        })), () => {
          ED = !0
        }
      }), [aD, ...ED]);
      return [vD, (0, cD.useCallback)((DD => {
        nD((ED => "loaded" === ED.status ? {
          status: "loaded",
          data: DD(ED.data)
        } : ED))
      }), [])]
    }

    function kD(DD, ED, aD, cD) {
      return mD(DD, ED, aD, cD)[0]
    }

    function TD() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      return ED.some((DD => "error" === DD.status)) ? "error" : ED.some((DD => "loading" === DD.status)) ? "loading" : "ready"
    }
  },
  8662: (DD, ED, aD) => {
    function cD(DD) {
      return {
        notAfter: DD
      }
    }
    aD.d(ED, {
      c: () => nD,
      g: () => sD,
      i: () => vD,
      j: () => cD,
      l: () => mD,
      p: () => kD,
      t: () => TD,
      v: () => ID,
      z: () => uD
    });
    const mD = cD("\\w$."),
      kD = cD("\\w.,");

    function TD(DD) {
      return ED => nD(ED, DD)
    }

    function vD(DD) {
      return ED => !DD.test(ED.input.slice(0, ED.index))
    }

    function nD(DD, ED) {
      return DD.index > 0 && new RegExp(`[${ED}]`).test(DD.input[DD.index - 1])
    }

    function sD(DD, ED, aD) {
      return function(DD) {
        return void 0 !== DD && "function" !== typeof DD
      }(aD) ? function(DD, ED, aD) {
        const cD = ED.flags.replace(/[gy]/g, ""),
          mD = new RegExp(`[^${aD}](?:${ED.source})`, `${cD}g`),
          kD = [],
          TD = aD => {
            const cD = aD.index + aD[0].length;
            return ("" === aD[0] ? yD(DD, ED, cD) : cD) - 1
          },
          vD = new RegExp(`(?:${ED.source})`, `${cD}y`).exec(DD);
        if (vD) {
          if (kD.push(vD), !ED.global) return kD;
          mD.lastIndex = TD(vD)
        }
        for (let nD = mD.exec(DD); nD; nD = mD.exec(DD)) {
          const aD = yD(DD, ED, nD.index) - nD.index;
          if (nD[0] = nD[0].slice(aD), nD.index += aD, kD.push(nD), !ED.global) break;
          mD.lastIndex = TD(nD)
        }
        return kD
      }(DD, ED, aD.notAfter) : function(DD, ED, aD) {
        const cD = new RegExp(ED.source, `${ED.flags.replace(/[gy]/g,"")}g`),
          mD = [];
        for (let kD = cD.exec(DD); kD; kD = cD.exec(DD))
          if (!aD || aD(kD)) {
            if (mD.push(kD), !ED.global) break;
            "" === kD[0] && (cD.lastIndex = yD(DD, ED, cD.lastIndex))
          } else cD.lastIndex = yD(DD, ED, kD.index);
        return mD
      }(DD, ED, aD)
    }

    function ID(DD, ED, aD, cD) {
      let mD = "",
        kD = 0;
      for (const TD of sD(DD, ED, aD)) mD += DD.slice(kD, TD.index) + cD(TD), kD = TD.index + TD[0].length;
      return mD + DD.slice(kD)
    }

    function uD(DD, ED, aD) {
      const cD = [];
      let mD = 0;
      for (const kD of sD(DD, ED, aD)) cD.push(DD.slice(mD, kD.index)), mD = kD.index + kD[0].length;
      return [...cD, DD.slice(mD)]
    }

    function yD(DD, ED, aD) {
      var cD;
      return aD + (ED.unicode && (null !== (cD = DD.codePointAt(aD)) && void 0 !== cD ? cD : 0) > 65535 ? 2 : 1)
    }
  },
  10312: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      f: () => vD,
      g: () => kD,
      i: () => mD
    });
    var cD = aD(10266);

    function mD(DD) {
      return DD.split(" / ").pop()
    }

    function kD(DD, ED) {
      return /^-?\d+$/.test(ED) ? `${DD} ${ED}` : ED
    }

    function TD(DD, ED) {
      for (const [aD, mD] of Object.entries(DD))
        if (aD !== cD.b)
          for (const [DD, cD] of Object.entries(mD)) ED(aD, DD, cD)
    }

    function vD(DD, ED) {
      TD(DD, ((DD, aD, cD) => {
        for (const [mD, kD] of Object.entries(cD)) ED(DD, aD, mD, kD)
      }))
    }
  },
  10317: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      i: () => sD,
      j: () => nD,
      m: () => vD,
      q: () => uD
    });
    var cD = aD(10271),
      mD = aD(10312);
    const kD = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      TD = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function vD(DD) {
      return (0, cD.y)(DD).some((DD => kD.test(DD)))
    }

    function nD(DD, ED, aD) {
      const cD = new Map(DD.map((DD => [DD.name, DD]))),
        kD = cD.get((0, mD.i)(ED)),
        TD = cD.get((0, mD.i)(aD)),
        nD = new Map,
        sD = DD.filter((DD => {
          const ED = nD.get(DD.type),
            aD = null !== ED && void 0 !== ED ? ED : vD(DD.type);
          return nD.set(DD.type, aD), aD
        })).sort(((DD, ED) => {
          var aD, cD;
          return (null !== (aD = ED.players) && void 0 !== aD ? aD : -1) - (null !== (cD = DD.players) && void 0 !== cD ? cD : -1) || DD.timeMs - ED.timeMs || DD.name.localeCompare(ED.name)
        }));
      if (void 0 === kD || void 0 === TD || kD.timeMs > TD.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const ID = DD => {
          var ED;
          return (null !== (ED = DD.categories) && void 0 !== ED ? ED : [{
            ...DD,
            name: null
          }]).some((DD => {
            let {
              name: ED,
              timeMs: aD
            } = DD;
            const [cD, mD] = (DD => {
              var ED, aD;
              const cD = null === (ED = kD.categories) || void 0 === ED ? void 0 : ED.find((ED => {
                  let {
                    name: aD
                  } = ED;
                  return aD === DD
                })),
                mD = null === (aD = TD.categories) || void 0 === aD ? void 0 : aD.find((ED => {
                  let {
                    name: aD
                  } = ED;
                  return aD === DD
                }));
              return void 0 !== cD && void 0 !== mD && cD.timeMs <= mD.timeMs ? [cD.timeMs, mD.timeMs] : [kD.timeMs, TD.timeMs]
            })(ED);
            return aD >= cD && aD <= mD
          }))
        },
        uD = sD.filter((DD => !ID(DD)));
      return {
        window: {
          from: kD,
          to: TD
        },
        atStep: sD.filter(ID),
        elsewhere: uD
      }
    }

    function sD(DD) {
      var ED, aD;
      const [cD] = DD.atStep, [mD] = DD.elsewhere;
      return void 0 === cD ? null : void 0 === mD || (null !== (ED = cD.players) && void 0 !== ED ? ED : -1) >= (null !== (aD = mD.players) && void 0 !== aD ? aD : -1) ? cD : null
    }

    function ID(DD) {
      const ED = DD => {
          const ED = DD.name.length > DD.type.length ? (0, cD.y)(DD.name.slice(DD.type.length)).slice(0, 1) : [];
          return (ED.length > 0 ? ED : (0, cD.y)(DD.type)).filter((DD => !kD.test(DD) && !TD.test(DD) && !/^\d+$/.test(DD))).map(uD)
        },
        aD = new Set(DD.atStep.flatMap(ED));
      return new Set(DD.elsewhere.flatMap(ED).filter((DD => !aD.has(DD))))
    }

    function uD(DD) {
      return DD.length > 3 && DD.endsWith("s") && !DD.endsWith("ss") ? DD.slice(0, -1) : DD
    }
  },
  10266: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => kD,
      i: () => TD,
      j: () => mD,
      k: () => vD,
      n: () => ID,
      o: () => nD
    });
    const cD = "All Game Categories",
      mD = 120,
      kD = 200,
      TD = 500;

    function vD(DD) {
      return JSON.stringify([DD.game_category_id, DD.event_type, DD.event_value])
    }

    function nD(DD, ED) {
      const aD = new Map,
        cD = new Map;
      DD.forEach((DD => {
        aD.set(DD, 0), cD.set(DD, [])
      })), ED.forEach((DD => {
        var ED, mD;
        aD.set(DD.toKey, (null !== (ED = aD.get(DD.toKey)) && void 0 !== ED ? ED : 0) + 1), null === (mD = cD.get(DD.fromKey)) || void 0 === mD || mD.push(DD.toKey)
      }));
      const mD = DD.filter((DD => 0 === aD.get(DD))),
        kD = [];
      for (let vD = 0; vD < mD.length; vD++) {
        var TD;
        const DD = mD[vD];
        kD.push(DD), null === (TD = cD.get(DD)) || void 0 === TD || TD.forEach((DD => {
          const ED = aD.get(DD) - 1;
          aD.set(DD, ED), 0 === ED && mD.push(DD)
        }))
      }
      return kD.length === aD.size ? kD : null
    }

    function sD(DD) {
      let ED = 3735928559,
        aD = 1103547991;
      for (let cD = 0; cD < DD.length; cD++) {
        const mD = DD.charCodeAt(cD);
        ED = Math.imul(ED ^ mD, 2654435761), aD = Math.imul(aD ^ mD, 1597334677)
      }
      return ED = Math.imul(ED ^ ED >>> 16, 2246822507) ^ Math.imul(aD ^ aD >>> 13, 3266489909), aD = Math.imul(aD ^ aD >>> 16, 2246822507) ^ Math.imul(ED ^ ED >>> 13, 3266489909), (4294967296 * (2097151 & aD) + (ED >>> 0)).toString(36)
    }

    function ID(DD, ED) {
      const aD = new Map;
      DD.forEach((DD => {
        aD.set(DD, [])
      })), ED.forEach((DD => {
        var ED;
        null === (ED = aD.get(DD.toKey)) || void 0 === ED || ED.push(DD.fromKey)
      }));
      const cD = new Map;
      for (const TD of null !== (mD = nD(DD, ED)) && void 0 !== mD ? mD : []) {
        var mD, kD;
        const DD = (null !== (kD = aD.get(TD)) && void 0 !== kD ? kD : []).map((DD => cD.get(DD))).sort();
        cD.set(TD, sD(JSON.stringify([TD, DD])))
      }
      return cD
    }
  },
  10411: () => {},
  8675: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);