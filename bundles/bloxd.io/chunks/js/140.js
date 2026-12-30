export const id = 140;
export const ids = [140];
export const modules = {
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10360: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      f: () => hm,
      g: () => km,
      i: () => am,
      k: () => bm
    });
    Um(10367);
    var dm = Um(50),
      xm = Um(2e3),
      Am = Um(1471),
      Dm = Um(1844),
      Bm = Um(1997),
      Pm = Um(1376),
      Lm = Um(10369),
      Fm = Um(1361);
    const hm = (0, dm.createContext)(!1);

    function bm() {
      return (0, dm.useContext)(hm)
    }

    function am() {
      const {
        userContext: mm
      } = (0, Pm.e)(), [Hm] = (0, xm.h)();
      return Hm.get(Lm.l) === Lm.k && mm.playerHasRank("developer")
    }

    function km(mm) {
      let {
        to: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return (0, Fm.jsxs)(Bm.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: Hm,
        children: [(0, Fm.jsx)(Dm.d, {
          name: "eye"
        }), Um("creatorMonetise:viewAsCreator")]
      })
    }

    function Rm(mm) {
      let {
        name: Hm,
        exitTo: Um,
        tabTo: dm
      } = mm;
      const {
        t: xm
      } = (0, Am.I)(), [Pm, Lm] = xm("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, Fm.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, Fm.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, Fm.jsx)(Dm.d, {
            name: "eye"
          }), null === Hm && xm("creatorMonetise:viewingAsCreator"), null !== Hm && (0, Fm.jsxs)("span", {
            children: [Pm, void 0 === dm ? Hm : (0, Fm.jsx)(Bm.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: dm,
              children: Hm
            }), Lm]
          })]
        }), (0, Fm.jsx)(Bm.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: Um,
          children: xm("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10369: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      g: () => Bm,
      j: () => Lm,
      k: () => Dm,
      l: () => Am
    });
    var dm = Um(1299),
      xm = Um(2028);
    const Am = "viewAs",
      Dm = "creator";

    function Bm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Um = (0, xm.x)((0, dm.e)(mm), "monetise");
      return Hm ? `${Um}&${Am}=${Dm}` : Um
    }

    function Pm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Um = `${xm.A.monetise}/${encodeURIComponent(mm)}`;
      return Hm ? `${Um}?${Am}=${Dm}` : Um
    }
    const Lm = "/docs/how-to-monetise-your-game"
  },
  10325: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(780),
      Dm = Um(1471),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        ccu: Hm
      } = mm;
      const {
        t: Um
      } = (0, Dm.I)();
      return (0, Bm.jsxs)("div", {
        className: xm()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === Hm
        }),
        children: [(0, Bm.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), Um("studio:liveCcu", {
          players: null === Hm ? "-" : (0, Am.K)(Hm)
        })]
      })
    }
  },
  10218: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Am,
      j: () => xm
    });
    var dm = Um(50);

    function xm(mm, Hm, Um, xm) {
      let {
        keepOnReload: Am,
        keepOnFailedReload: Dm = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [Bm, Pm] = (0, dm.useState)({
        status: "loading"
      });
      (0, dm.useEffect)((() => {
        if (!Um) return;
        let Hm = !1;
        return Pm((mm => "loaded" === mm.status && !0 === (null === Am || void 0 === Am ? void 0 : Am(mm.data)) ? mm : {
          status: "loading"
        })), mm().then((mm => {
          Hm || Pm({
            status: "loaded",
            data: mm
          })
        })).catch((mm => {
          console.error(xm, mm), Hm || Pm((mm => Dm && "loaded" === mm.status ? mm : {
            status: "error"
          }))
        })), () => {
          Hm = !0
        }
      }), [Um, ...Hm]);
      return [Bm, (0, dm.useCallback)((mm => {
        Pm((Hm => "loaded" === Hm.status ? {
          status: "loaded",
          data: mm(Hm.data)
        } : Hm))
      }), [])]
    }

    function Am(mm, Hm, Um, dm) {
      return xm(mm, Hm, Um, dm)[0]
    }

    function Dm() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      return Hm.some((mm => "error" === mm.status)) ? "error" : Hm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
    }
  },
  8660: (mm, Hm, Um) => {
    function dm(mm) {
      return {
        notAfter: mm
      }
    }
    Um.d(Hm, {
      c: () => Pm,
      g: () => Lm,
      k: () => Bm,
      l: () => dm,
      n: () => xm,
      p: () => Am,
      r: () => Dm,
      t: () => Fm,
      x: () => hm
    });
    const xm = dm("\\w$."),
      Am = dm("\\w.,");

    function Dm(mm) {
      return Hm => Pm(Hm, mm)
    }

    function Bm(mm) {
      return Hm => !mm.test(Hm.input.slice(0, Hm.index))
    }

    function Pm(mm, Hm) {
      return mm.index > 0 && new RegExp(`[${Hm}]`).test(mm.input[mm.index - 1])
    }

    function Lm(mm, Hm, Um) {
      return function(mm) {
        return void 0 !== mm && "function" !== typeof mm
      }(Um) ? function(mm, Hm, Um) {
        const dm = Hm.flags.replace(/[gy]/g, ""),
          xm = new RegExp(`[^${Um}](?:${Hm.source})`, `${dm}g`),
          Am = [],
          Dm = Um => {
            const dm = Um.index + Um[0].length;
            return ("" === Um[0] ? bm(mm, Hm, dm) : dm) - 1
          },
          Bm = new RegExp(`(?:${Hm.source})`, `${dm}y`).exec(mm);
        if (Bm) {
          if (Am.push(Bm), !Hm.global) return Am;
          xm.lastIndex = Dm(Bm)
        }
        for (let Pm = xm.exec(mm); Pm; Pm = xm.exec(mm)) {
          const Um = bm(mm, Hm, Pm.index) - Pm.index;
          if (Pm[0] = Pm[0].slice(Um), Pm.index += Um, Am.push(Pm), !Hm.global) break;
          xm.lastIndex = Dm(Pm)
        }
        return Am
      }(mm, Hm, Um.notAfter) : function(mm, Hm, Um) {
        const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
          xm = [];
        for (let Am = dm.exec(mm); Am; Am = dm.exec(mm))
          if (!Um || Um(Am)) {
            if (xm.push(Am), !Hm.global) break;
            "" === Am[0] && (dm.lastIndex = bm(mm, Hm, dm.lastIndex))
          } else dm.lastIndex = bm(mm, Hm, Am.index);
        return xm
      }(mm, Hm, Um)
    }

    function Fm(mm, Hm, Um, dm) {
      let xm = "",
        Am = 0;
      for (const Dm of Lm(mm, Hm, Um)) xm += mm.slice(Am, Dm.index) + dm(Dm), Am = Dm.index + Dm[0].length;
      return xm + mm.slice(Am)
    }

    function hm(mm, Hm, Um) {
      const dm = [];
      let xm = 0;
      for (const Am of Lm(mm, Hm, Um)) dm.push(mm.slice(xm, Am.index)), xm = Am.index + Am[0].length;
      return [...dm, mm.slice(xm)]
    }

    function bm(mm, Hm, Um) {
      var dm;
      return Um + (Hm.unicode && (null !== (dm = mm.codePointAt(Um)) && void 0 !== dm ? dm : 0) > 65535 ? 2 : 1)
    }
  },
  10285: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      e: () => Bm,
      h: () => Am,
      i: () => xm
    });
    var dm = Um(10231);

    function xm(mm) {
      return mm.split(" / ").pop()
    }

    function Am(mm, Hm) {
      return /^-?\d+$/.test(Hm) ? `${mm} ${Hm}` : Hm
    }

    function Dm(mm, Hm) {
      for (const [Um, xm] of Object.entries(mm))
        if (Um !== dm.b)
          for (const [mm, dm] of Object.entries(xm)) Hm(Um, mm, dm)
    }

    function Bm(mm, Hm) {
      Dm(mm, ((mm, Um, dm) => {
        for (const [xm, Am] of Object.entries(dm)) Hm(mm, Um, xm, Am)
      }))
    }
  },
  10294: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      d: () => Lm,
      e: () => Pm,
      g: () => Bm,
      i: () => hm
    });
    var dm = Um(10237),
      xm = Um(10285);
    const Am = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      Dm = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function Bm(mm) {
      return (0, dm.J)(mm).some((mm => Am.test(mm)))
    }

    function Pm(mm, Hm, Um) {
      const dm = new Map(mm.map((mm => [mm.name, mm]))),
        Am = dm.get((0, xm.i)(Hm)),
        Dm = dm.get((0, xm.i)(Um)),
        Pm = new Map,
        Lm = mm.filter((mm => {
          const Hm = Pm.get(mm.type),
            Um = null !== Hm && void 0 !== Hm ? Hm : Bm(mm.type);
          return Pm.set(mm.type, Um), Um
        })).sort(((mm, Hm) => {
          var Um, dm;
          return (null !== (Um = Hm.players) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.players) && void 0 !== dm ? dm : -1) || mm.timeMs - Hm.timeMs || mm.name.localeCompare(Hm.name)
        }));
      if (void 0 === Am || void 0 === Dm || Am.timeMs > Dm.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const Fm = mm => {
          var Hm;
          return (null !== (Hm = mm.categories) && void 0 !== Hm ? Hm : [{
            ...mm,
            name: null
          }]).some((mm => {
            let {
              name: Hm,
              timeMs: Um
            } = mm;
            const [dm, xm] = (mm => {
              var Hm, Um;
              const dm = null === (Hm = Am.categories) || void 0 === Hm ? void 0 : Hm.find((Hm => {
                  let {
                    name: Um
                  } = Hm;
                  return Um === mm
                })),
                xm = null === (Um = Dm.categories) || void 0 === Um ? void 0 : Um.find((Hm => {
                  let {
                    name: Um
                  } = Hm;
                  return Um === mm
                }));
              return void 0 !== dm && void 0 !== xm && dm.timeMs <= xm.timeMs ? [dm.timeMs, xm.timeMs] : [Am.timeMs, Dm.timeMs]
            })(Hm);
            return Um >= dm && Um <= xm
          }))
        },
        hm = Lm.filter((mm => !Fm(mm)));
      return {
        window: {
          from: Am,
          to: Dm
        },
        atStep: Lm.filter(Fm),
        elsewhere: hm
      }
    }

    function Lm(mm) {
      var Hm, Um;
      const [dm] = mm.atStep, [xm] = mm.elsewhere;
      return void 0 === dm ? null : void 0 === xm || (null !== (Hm = dm.players) && void 0 !== Hm ? Hm : -1) >= (null !== (Um = xm.players) && void 0 !== Um ? Um : -1) ? dm : null
    }

    function Fm(mm) {
      const Hm = mm => {
          const Hm = mm.name.length > mm.type.length ? (0, dm.J)(mm.name.slice(mm.type.length)).slice(0, 1) : [];
          return (Hm.length > 0 ? Hm : (0, dm.J)(mm.type)).filter((mm => !Am.test(mm) && !Dm.test(mm) && !/^\d+$/.test(mm))).map(hm)
        },
        Um = new Set(mm.atStep.flatMap(Hm));
      return new Set(mm.elsewhere.flatMap(Hm).filter((mm => !Um.has(mm))))
    }

    function hm(mm) {
      return mm.length > 3 && mm.endsWith("s") && !mm.endsWith("ss") ? mm.slice(0, -1) : mm
    }
  },
  10231: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Am,
      f: () => Dm,
      h: () => xm,
      j: () => Bm,
      n: () => Fm,
      p: () => Pm
    });
    const dm = "All Game Categories",
      xm = 120,
      Am = 200,
      Dm = 500;

    function Bm(mm) {
      return JSON.stringify([mm.game_category_id, mm.event_type, mm.event_value])
    }

    function Pm(mm, Hm) {
      const Um = new Map,
        dm = new Map;
      mm.forEach((mm => {
        Um.set(mm, 0), dm.set(mm, [])
      })), Hm.forEach((mm => {
        var Hm, xm;
        Um.set(mm.toKey, (null !== (Hm = Um.get(mm.toKey)) && void 0 !== Hm ? Hm : 0) + 1), null === (xm = dm.get(mm.fromKey)) || void 0 === xm || xm.push(mm.toKey)
      }));
      const xm = mm.filter((mm => 0 === Um.get(mm))),
        Am = [];
      for (let Bm = 0; Bm < xm.length; Bm++) {
        var Dm;
        const mm = xm[Bm];
        Am.push(mm), null === (Dm = dm.get(mm)) || void 0 === Dm || Dm.forEach((mm => {
          const Hm = Um.get(mm) - 1;
          Um.set(mm, Hm), 0 === Hm && xm.push(mm)
        }))
      }
      return Am.length === Um.size ? Am : null
    }

    function Lm(mm) {
      let Hm = 3735928559,
        Um = 1103547991;
      for (let dm = 0; dm < mm.length; dm++) {
        const xm = mm.charCodeAt(dm);
        Hm = Math.imul(Hm ^ xm, 2654435761), Um = Math.imul(Um ^ xm, 1597334677)
      }
      return Hm = Math.imul(Hm ^ Hm >>> 16, 2246822507) ^ Math.imul(Um ^ Um >>> 13, 3266489909), Um = Math.imul(Um ^ Um >>> 16, 2246822507) ^ Math.imul(Hm ^ Hm >>> 13, 3266489909), (4294967296 * (2097151 & Um) + (Hm >>> 0)).toString(36)
    }

    function Fm(mm, Hm) {
      const Um = new Map;
      mm.forEach((mm => {
        Um.set(mm, [])
      })), Hm.forEach((mm => {
        var Hm;
        null === (Hm = Um.get(mm.toKey)) || void 0 === Hm || Hm.push(mm.fromKey)
      }));
      const dm = new Map;
      for (const Dm of null !== (xm = Pm(mm, Hm)) && void 0 !== xm ? xm : []) {
        var xm, Am;
        const mm = (null !== (Am = Um.get(Dm)) && void 0 !== Am ? Am : []).map((mm => dm.get(mm))).sort();
        dm.set(Dm, Lm(JSON.stringify([Dm, mm])))
      }
      return dm
    }
  },
  10367: () => {},
  8670: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);