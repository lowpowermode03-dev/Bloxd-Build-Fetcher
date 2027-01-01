export const id = 141;
export const ids = [141];
export const modules = {
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10559: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      f: () => pC,
      j: () => NC,
      k: () => MC,
      m: () => nC
    });
    zC(10566);
    var IC = zC(81),
      wC = zC(2076),
      cC = zC(1598),
      gC = zC(1918),
      yC = zC(2068),
      kC = zC(1473),
      GC = zC(10574),
      vC = zC(1449);
    const pC = (0, IC.createContext)(!1);

    function nC() {
      return (0, IC.useContext)(pC)
    }

    function MC() {
      const {
        userContext: CC
      } = (0, kC.d)(), [FC] = (0, wC.j)();
      return FC.get(GC.m) === GC.k && CC.playerHasRank("developer")
    }

    function NC(CC) {
      let {
        to: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return (0, vC.jsxs)(yC.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: FC,
        children: [(0, vC.jsx)(gC.d, {
          name: "eye"
        }), zC("creatorMonetise:viewAsCreator")]
      })
    }

    function iC(CC) {
      let {
        name: FC,
        exitTo: zC,
        tabTo: IC
      } = CC;
      const {
        t: wC
      } = (0, cC.D)(), [kC, GC] = wC("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, vC.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, vC.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, vC.jsx)(gC.d, {
            name: "eye"
          }), null === FC && wC("creatorMonetise:viewingAsCreator"), null !== FC && (0, vC.jsxs)("span", {
            children: [kC, void 0 === IC ? FC : (0, vC.jsx)(yC.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: IC,
              children: FC
            }), GC]
          })]
        }), (0, vC.jsx)(yC.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: zC,
          children: wC("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10574: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      f: () => yC,
      h: () => GC,
      k: () => gC,
      m: () => cC
    });
    var IC = zC(1398),
      wC = zC(2099);
    const cC = "viewAs",
      gC = "creator";

    function yC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = (0, wC.p)((0, IC.b)(CC), "monetise");
      return FC ? `${zC}&${cC}=${gC}` : zC
    }

    function kC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = `${wC.u.monetise}/${encodeURIComponent(CC)}`;
      return FC ? `${zC}?${cC}=${gC}` : zC
    }
    const GC = "/docs/how-to-monetise-your-game"
  },
  10529: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(810),
      gC = zC(1598),
      yC = zC(1449);

    function kC(CC) {
      let {
        ccu: FC
      } = CC;
      const {
        t: zC
      } = (0, gC.D)();
      return (0, yC.jsxs)("div", {
        className: wC()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === FC
        }),
        children: [(0, yC.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), zC("studio:liveCcu", {
          players: null === FC ? "-" : (0, cC.J)(FC)
        })]
      })
    }
  },
  10368: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => cC,
      h: () => wC
    });
    var IC = zC(81);

    function wC(CC, FC, zC, wC) {
      let {
        keepOnReload: cC,
        keepOnFailedReload: gC = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [yC, kC] = (0, IC.useState)({
        status: "loading"
      });
      (0, IC.useEffect)((() => {
        if (!zC) return;
        let FC = !1;
        return kC((CC => "loaded" === CC.status && !0 === (null === cC || void 0 === cC ? void 0 : cC(CC.data)) ? CC : {
          status: "loading"
        })), CC().then((CC => {
          FC || kC({
            status: "loaded",
            data: CC
          })
        })).catch((CC => {
          console.error(wC, CC), FC || kC((CC => gC && "loaded" === CC.status ? CC : {
            status: "error"
          }))
        })), () => {
          FC = !0
        }
      }), [zC, ...FC]);
      return [yC, (0, IC.useCallback)((CC => {
        kC((FC => "loaded" === FC.status ? {
          status: "loaded",
          data: CC(FC.data)
        } : FC))
      }), [])]
    }

    function cC(CC, FC, zC, IC) {
      return wC(CC, FC, zC, IC)[0]
    }

    function gC() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      return FC.some((CC => "error" === CC.status)) ? "error" : FC.some((CC => "loading" === CC.status)) ? "loading" : "ready"
    }
  },
  8795: (CC, FC, zC) => {
    function IC(CC) {
      return {
        notAfter: CC
      }
    }
    zC.d(FC, {
      A: () => nC,
      c: () => kC,
      g: () => vC,
      i: () => yC,
      l: () => IC,
      m: () => wC,
      q: () => cC,
      s: () => gC,
      w: () => pC
    });
    const wC = IC("\\w$."),
      cC = IC("\\w.,");

    function gC(CC) {
      return FC => kC(FC, CC)
    }

    function yC(CC) {
      return FC => !CC.test(FC.input.slice(0, FC.index))
    }

    function kC(CC, FC) {
      return CC.index > 0 && new RegExp(`[${FC}]`).test(CC.input[CC.index - 1])
    }

    function GC(CC) {
      return void 0 !== CC && "function" !== typeof CC
    }

    function vC(CC, FC, zC) {
      return GC(zC) ? iC(CC, FC, zC.notAfter) : NC(CC, FC, zC)
    }

    function pC(CC, FC, zC, IC) {
      let wC = "",
        cC = 0;
      for (const gC of vC(CC, FC, zC)) wC += CC.slice(cC, gC.index) + IC(gC), cC = gC.index + gC[0].length;
      return wC + CC.slice(cC)
    }

    function nC(CC, FC, zC) {
      const IC = [];
      let wC = 0;
      for (const cC of vC(CC, FC, zC)) IC.push(CC.slice(wC, cC.index)), wC = cC.index + cC[0].length;
      return [...IC, CC.slice(wC)]
    }

    function MC(CC, FC, zC) {
      var IC;
      return zC + (FC.unicode && (null !== (IC = CC.codePointAt(zC)) && void 0 !== IC ? IC : 0) > 65535 ? 2 : 1)
    }

    function NC(CC, FC, zC) {
      const IC = new RegExp(FC.source, `${FC.flags.replace(/[gy]/g,"")}g`),
        wC = [];
      for (let cC = IC.exec(CC); cC; cC = IC.exec(CC))
        if (!zC || zC(cC)) {
          if (wC.push(cC), !FC.global) break;
          "" === cC[0] && (IC.lastIndex = MC(CC, FC, IC.lastIndex))
        } else IC.lastIndex = MC(CC, FC, cC.index);
      return wC
    }

    function iC(CC, FC, zC) {
      const IC = FC.flags.replace(/[gy]/g, ""),
        wC = new RegExp(`[^${zC}](?:${FC.source})`, `${IC}g`),
        cC = [],
        gC = zC => {
          const IC = zC.index + zC[0].length;
          return ("" === zC[0] ? MC(CC, FC, IC) : IC) - 1
        },
        yC = new RegExp(`(?:${FC.source})`, `${IC}y`).exec(CC);
      if (yC) {
        if (cC.push(yC), !FC.global) return cC;
        wC.lastIndex = gC(yC)
      }
      for (let kC = wC.exec(CC); kC; kC = wC.exec(CC)) {
        const zC = MC(CC, FC, kC.index) - kC.index;
        if (kC[0] = kC[0].slice(zC), kC.index += zC, cC.push(kC), !FC.global) break;
        wC.lastIndex = gC(kC)
      }
      return cC
    }
  },
  10447: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      d: () => yC,
      e: () => cC,
      g: () => wC
    });
    var IC = zC(10386);

    function wC(CC) {
      return CC.split(" / ").pop()
    }

    function cC(CC, FC) {
      return /^-?\d+$/.test(FC) ? `${CC} ${FC}` : FC
    }

    function gC(CC, FC) {
      for (const [zC, wC] of Object.entries(CC))
        if (zC !== IC.e)
          for (const [CC, IC] of Object.entries(wC)) FC(zC, CC, IC)
    }

    function yC(CC, FC) {
      gC(CC, ((CC, zC, IC) => {
        for (const [wC, cC] of Object.entries(IC)) FC(CC, zC, wC, cC)
      }))
    }
  },
  10452: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => GC,
      f: () => kC,
      j: () => yC,
      l: () => pC
    });
    var IC = zC(10394),
      wC = zC(10447);
    const cC = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      gC = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function yC(CC) {
      return (0, IC.C)(CC).some((CC => cC.test(CC)))
    }

    function kC(CC, FC, zC) {
      const IC = new Map(CC.map((CC => [CC.name, CC]))),
        cC = IC.get((0, wC.g)(FC)),
        gC = IC.get((0, wC.g)(zC)),
        kC = new Map,
        GC = CC.filter((CC => {
          const FC = kC.get(CC.type),
            zC = null !== FC && void 0 !== FC ? FC : yC(CC.type);
          return kC.set(CC.type, zC), zC
        })).sort(((CC, FC) => {
          var zC, IC;
          return (null !== (zC = FC.players) && void 0 !== zC ? zC : -1) - (null !== (IC = CC.players) && void 0 !== IC ? IC : -1) || CC.timeMs - FC.timeMs || CC.name.localeCompare(FC.name)
        }));
      if (void 0 === cC || void 0 === gC || cC.timeMs > gC.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const vC = CC => {
          var FC, zC;
          const IC = null === (FC = cC.categories) || void 0 === FC ? void 0 : FC.find((FC => {
              let {
                name: zC
              } = FC;
              return zC === CC
            })),
            wC = null === (zC = gC.categories) || void 0 === zC ? void 0 : zC.find((FC => {
              let {
                name: zC
              } = FC;
              return zC === CC
            }));
          return void 0 !== IC && void 0 !== wC && IC.timeMs <= wC.timeMs ? [IC.timeMs, wC.timeMs] : [cC.timeMs, gC.timeMs]
        },
        pC = CC => {
          var FC;
          return (null !== (FC = CC.categories) && void 0 !== FC ? FC : [{
            ...CC,
            name: null
          }]).some((CC => {
            let {
              name: FC,
              timeMs: zC
            } = CC;
            const [IC, wC] = vC(FC);
            return zC >= IC && zC <= wC
          }))
        },
        nC = GC.filter((CC => !pC(CC)));
      return {
        window: {
          from: cC,
          to: gC
        },
        atStep: GC.filter(pC),
        elsewhere: nC
      }
    }

    function GC(CC) {
      var FC, zC;
      const [IC] = CC.atStep, [wC] = CC.elsewhere;
      return void 0 === IC ? null : void 0 === wC || (null !== (FC = IC.players) && void 0 !== FC ? FC : -1) >= (null !== (zC = wC.players) && void 0 !== zC ? zC : -1) ? IC : null
    }

    function vC(CC) {
      const FC = CC => {
          const FC = CC.name.length > CC.type.length ? (0, IC.C)(CC.name.slice(CC.type.length)).slice(0, 1) : [];
          return (FC.length > 0 ? FC : (0, IC.C)(CC.type)).filter((CC => !cC.test(CC) && !gC.test(CC) && !/^\d+$/.test(CC))).map(pC)
        },
        zC = new Set(CC.atStep.flatMap(FC));
      return new Set(CC.elsewhere.flatMap(FC).filter((CC => !zC.has(CC))))
    }

    function pC(CC) {
      return CC.length > 3 && CC.endsWith("s") && !CC.endsWith("ss") ? CC.slice(0, -1) : CC
    }
  },
  10386: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      g: () => cC,
      j: () => gC,
      l: () => wC,
      p: () => yC,
      t: () => vC,
      w: () => kC
    });
    const IC = "All Game Categories",
      wC = 120,
      cC = 200,
      gC = 500;

    function yC(CC) {
      return JSON.stringify([CC.game_category_id, CC.event_type, CC.event_value])
    }

    function kC(CC, FC) {
      const zC = new Map,
        IC = new Map;
      CC.forEach((CC => {
        zC.set(CC, 0), IC.set(CC, [])
      })), FC.forEach((CC => {
        var FC, wC;
        zC.set(CC.toKey, (null !== (FC = zC.get(CC.toKey)) && void 0 !== FC ? FC : 0) + 1), null === (wC = IC.get(CC.fromKey)) || void 0 === wC || wC.push(CC.toKey)
      }));
      const wC = CC.filter((CC => 0 === zC.get(CC))),
        cC = [];
      for (let yC = 0; yC < wC.length; yC++) {
        var gC;
        const CC = wC[yC];
        cC.push(CC), null === (gC = IC.get(CC)) || void 0 === gC || gC.forEach((CC => {
          const FC = zC.get(CC) - 1;
          zC.set(CC, FC), 0 === FC && wC.push(CC)
        }))
      }
      return cC.length === zC.size ? cC : null
    }

    function GC(CC) {
      let FC = 3735928559,
        zC = 1103547991;
      for (let IC = 0; IC < CC.length; IC++) {
        const wC = CC.charCodeAt(IC);
        FC = Math.imul(FC ^ wC, 2654435761), zC = Math.imul(zC ^ wC, 1597334677)
      }
      return FC = Math.imul(FC ^ FC >>> 16, 2246822507) ^ Math.imul(zC ^ zC >>> 13, 3266489909), zC = Math.imul(zC ^ zC >>> 16, 2246822507) ^ Math.imul(FC ^ FC >>> 13, 3266489909), (4294967296 * (2097151 & zC) + (FC >>> 0)).toString(36)
    }

    function vC(CC, FC) {
      const zC = new Map;
      CC.forEach((CC => {
        zC.set(CC, [])
      })), FC.forEach((CC => {
        var FC;
        null === (FC = zC.get(CC.toKey)) || void 0 === FC || FC.push(CC.fromKey)
      }));
      const IC = new Map;
      for (const gC of null !== (wC = kC(CC, FC)) && void 0 !== wC ? wC : []) {
        var wC, cC;
        const CC = (null !== (cC = zC.get(gC)) && void 0 !== cC ? cC : []).map((CC => IC.get(CC))).sort();
        IC.set(gC, GC(JSON.stringify([gC, CC])))
      }
      return IC
    }
  },
  10566: () => {},
  8806: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);