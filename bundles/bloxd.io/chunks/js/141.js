export const id = 141;
export const ids = [141];
export const modules = {
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10316: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => ym,
      j: () => bm,
      l: () => Fm,
      p: () => em
    });
    Qm(10323);
    var am = Qm(54),
      Xm = Qm(2012),
      Om = Qm(1469),
      nm = Qm(1835),
      gm = Qm(2007),
      Ym = Qm(1394),
      cm = Qm(10327),
      Km = Qm(1375);
    const ym = (0, am.createContext)(!1);

    function em() {
      return (0, am.useContext)(ym)
    }

    function Fm() {
      const {
        userContext: mm
      } = (0, Ym.d)(), [xm] = (0, Xm.j)();
      return xm.get(cm.n) === cm.k && mm.playerHasRank("developer")
    }

    function bm(mm) {
      let {
        to: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return (0, Km.jsxs)(gm.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: xm,
        children: [(0, Km.jsx)(nm.d, {
          name: "eye"
        }), Qm("creatorMonetise:viewAsCreator")]
      })
    }

    function Vm(mm) {
      let {
        name: xm,
        exitTo: Qm,
        tabTo: am
      } = mm;
      const {
        t: Xm
      } = (0, Om.A)(), [Ym, cm] = Xm("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, Km.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, Km.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, Km.jsx)(nm.d, {
            name: "eye"
          }), null === xm && Xm("creatorMonetise:viewingAsCreator"), null !== xm && (0, Km.jsxs)("span", {
            children: [Ym, void 0 === am ? xm : (0, Km.jsx)(gm.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: am,
              children: xm
            }), cm]
          })]
        }), (0, Km.jsx)(gm.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: Qm,
          children: Xm("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10327: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => gm,
      j: () => cm,
      k: () => nm,
      n: () => Om
    });
    var am = Qm(1319),
      Xm = Qm(2033);
    const Om = "viewAs",
      nm = "creator";

    function gm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qm = (0, Xm.s)((0, am.e)(mm), "monetise");
      return xm ? `${Qm}&${Om}=${nm}` : Qm
    }

    function Ym(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qm = `${Xm.z.monetise}/${encodeURIComponent(mm)}`;
      return xm ? `${Qm}?${Om}=${nm}` : Qm
    }
    const cm = "/docs/how-to-monetise-your-game"
  },
  10283: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(715),
      nm = Qm(1469),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        ccu: xm
      } = mm;
      const {
        t: Qm
      } = (0, nm.A)();
      return (0, gm.jsxs)("div", {
        className: Xm()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === xm
        }),
        children: [(0, gm.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), Qm("studio:liveCcu", {
          players: null === xm ? "-" : (0, Om.E)(xm)
        })]
      })
    }
  },
  10141: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      f: () => Om,
      g: () => Xm
    });
    var am = Qm(54);

    function Xm(mm, xm, Qm, Xm) {
      let {
        keepOnReload: Om,
        keepOnFailedReload: nm = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [gm, Ym] = (0, am.useState)({
        status: "loading"
      });
      (0, am.useEffect)((() => {
        if (!Qm) return;
        let xm = !1;
        return Ym((mm => "loaded" === mm.status && !0 === (null === Om || void 0 === Om ? void 0 : Om(mm.data)) ? mm : {
          status: "loading"
        })), mm().then((mm => {
          xm || Ym({
            status: "loaded",
            data: mm
          })
        })).catch((mm => {
          console.error(Xm, mm), xm || Ym((mm => nm && "loaded" === mm.status ? mm : {
            status: "error"
          }))
        })), () => {
          xm = !0
        }
      }), [Qm, ...xm]);
      return [gm, (0, am.useCallback)((mm => {
        Ym((xm => "loaded" === xm.status ? {
          status: "loaded",
          data: mm(xm.data)
        } : xm))
      }), [])]
    }

    function Om(mm, xm, Qm, am) {
      return Xm(mm, xm, Qm, am)[0]
    }

    function nm() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      return xm.some((mm => "error" === mm.status)) ? "error" : xm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
    }
  },
  8612: (mm, xm, Qm) => {
    function am(mm) {
      return {
        notAfter: mm
      }
    }
    Qm.d(xm, {
      b: () => Ym,
      e: () => cm,
      g: () => gm,
      k: () => am,
      n: () => Xm,
      r: () => Om,
      t: () => nm,
      v: () => Km,
      x: () => ym
    });
    const Xm = am("\\w$."),
      Om = am("\\w.,");

    function nm(mm) {
      return xm => Ym(xm, mm)
    }

    function gm(mm) {
      return xm => !mm.test(xm.input.slice(0, xm.index))
    }

    function Ym(mm, xm) {
      return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
    }

    function cm(mm, xm, Qm) {
      return function(mm) {
        return void 0 !== mm && "function" !== typeof mm
      }(Qm) ? function(mm, xm, Qm) {
        const am = xm.flags.replace(/[gy]/g, ""),
          Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
          Om = [],
          nm = Qm => {
            const am = Qm.index + Qm[0].length;
            return ("" === Qm[0] ? em(mm, xm, am) : am) - 1
          },
          gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
        if (gm) {
          if (Om.push(gm), !xm.global) return Om;
          Xm.lastIndex = nm(gm)
        }
        for (let Ym = Xm.exec(mm); Ym; Ym = Xm.exec(mm)) {
          const Qm = em(mm, xm, Ym.index) - Ym.index;
          if (Ym[0] = Ym[0].slice(Qm), Ym.index += Qm, Om.push(Ym), !xm.global) break;
          Xm.lastIndex = nm(Ym)
        }
        return Om
      }(mm, xm, Qm.notAfter) : function(mm, xm, Qm) {
        const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
          Xm = [];
        for (let Om = am.exec(mm); Om; Om = am.exec(mm))
          if (!Qm || Qm(Om)) {
            if (Xm.push(Om), !xm.global) break;
            "" === Om[0] && (am.lastIndex = em(mm, xm, am.lastIndex))
          } else am.lastIndex = em(mm, xm, Om.index);
        return Xm
      }(mm, xm, Qm)
    }

    function Km(mm, xm, Qm, am) {
      let Xm = "",
        Om = 0;
      for (const nm of cm(mm, xm, Qm)) Xm += mm.slice(Om, nm.index) + am(nm), Om = nm.index + nm[0].length;
      return Xm + mm.slice(Om)
    }

    function ym(mm, xm, Qm) {
      const am = [];
      let Xm = 0;
      for (const Om of cm(mm, xm, Qm)) am.push(mm.slice(Xm, Om.index)), Xm = Om.index + Om[0].length;
      return [...am, mm.slice(Xm)]
    }

    function em(mm, xm, Qm) {
      var am;
      return Qm + (xm.unicode && (null !== (am = mm.codePointAt(Qm)) && void 0 !== am ? am : 0) > 65535 ? 2 : 1)
    }
  },
  10231: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => gm,
      i: () => Om,
      k: () => Xm
    });
    var am = Qm(10159);

    function Xm(mm) {
      return mm.split(" / ").pop()
    }

    function Om(mm, xm) {
      return /^-?\d+$/.test(xm) ? `${mm} ${xm}` : xm
    }

    function nm(mm, xm) {
      for (const [Qm, Xm] of Object.entries(mm))
        if (Qm !== am.c)
          for (const [mm, am] of Object.entries(Xm)) xm(Qm, mm, am)
    }

    function gm(mm, xm) {
      nm(mm, ((mm, Qm, am) => {
        for (const [Xm, Om] of Object.entries(am)) xm(mm, Qm, Xm, Om)
      }))
    }
  },
  10237: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => cm,
      g: () => Ym,
      h: () => gm,
      l: () => ym
    });
    var am = Qm(10163),
      Xm = Qm(10231);
    const Om = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      nm = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function gm(mm) {
      return (0, am.F)(mm).some((mm => Om.test(mm)))
    }

    function Ym(mm, xm, Qm) {
      const am = new Map(mm.map((mm => [mm.name, mm]))),
        Om = am.get((0, Xm.k)(xm)),
        nm = am.get((0, Xm.k)(Qm)),
        Ym = new Map,
        cm = mm.filter((mm => {
          const xm = Ym.get(mm.type),
            Qm = null !== xm && void 0 !== xm ? xm : gm(mm.type);
          return Ym.set(mm.type, Qm), Qm
        })).sort(((mm, xm) => {
          var Qm, am;
          return (null !== (Qm = xm.players) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.players) && void 0 !== am ? am : -1) || mm.timeMs - xm.timeMs || mm.name.localeCompare(xm.name)
        }));
      if (void 0 === Om || void 0 === nm || Om.timeMs > nm.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const Km = mm => {
          var xm;
          return (null !== (xm = mm.categories) && void 0 !== xm ? xm : [{
            ...mm,
            name: null
          }]).some((mm => {
            let {
              name: xm,
              timeMs: Qm
            } = mm;
            const [am, Xm] = (mm => {
              var xm, Qm;
              const am = null === (xm = Om.categories) || void 0 === xm ? void 0 : xm.find((xm => {
                  let {
                    name: Qm
                  } = xm;
                  return Qm === mm
                })),
                Xm = null === (Qm = nm.categories) || void 0 === Qm ? void 0 : Qm.find((xm => {
                  let {
                    name: Qm
                  } = xm;
                  return Qm === mm
                }));
              return void 0 !== am && void 0 !== Xm && am.timeMs <= Xm.timeMs ? [am.timeMs, Xm.timeMs] : [Om.timeMs, nm.timeMs]
            })(xm);
            return Qm >= am && Qm <= Xm
          }))
        },
        ym = cm.filter((mm => !Km(mm)));
      return {
        window: {
          from: Om,
          to: nm
        },
        atStep: cm.filter(Km),
        elsewhere: ym
      }
    }

    function cm(mm) {
      var xm, Qm;
      const [am] = mm.atStep, [Xm] = mm.elsewhere;
      return void 0 === am ? null : void 0 === Xm || (null !== (xm = am.players) && void 0 !== xm ? xm : -1) >= (null !== (Qm = Xm.players) && void 0 !== Qm ? Qm : -1) ? am : null
    }

    function Km(mm) {
      const xm = mm => {
          const xm = mm.name.length > mm.type.length ? (0, am.F)(mm.name.slice(mm.type.length)).slice(0, 1) : [];
          return (xm.length > 0 ? xm : (0, am.F)(mm.type)).filter((mm => !Om.test(mm) && !nm.test(mm) && !/^\d+$/.test(mm))).map(ym)
        },
        Qm = new Set(mm.atStep.flatMap(xm));
      return new Set(mm.elsewhere.flatMap(xm).filter((mm => !Qm.has(mm))))
    }

    function ym(mm) {
      return mm.length > 3 && mm.endsWith("s") && !mm.endsWith("ss") ? mm.slice(0, -1) : mm
    }
  },
  10159: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => Om,
      j: () => nm,
      n: () => Xm,
      q: () => gm,
      t: () => Km,
      x: () => Ym
    });
    const am = "All Game Categories",
      Xm = 120,
      Om = 200,
      nm = 500;

    function gm(mm) {
      return JSON.stringify([mm.game_category_id, mm.event_type, mm.event_value])
    }

    function Ym(mm, xm) {
      const Qm = new Map,
        am = new Map;
      mm.forEach((mm => {
        Qm.set(mm, 0), am.set(mm, [])
      })), xm.forEach((mm => {
        var xm, Xm;
        Qm.set(mm.toKey, (null !== (xm = Qm.get(mm.toKey)) && void 0 !== xm ? xm : 0) + 1), null === (Xm = am.get(mm.fromKey)) || void 0 === Xm || Xm.push(mm.toKey)
      }));
      const Xm = mm.filter((mm => 0 === Qm.get(mm))),
        Om = [];
      for (let gm = 0; gm < Xm.length; gm++) {
        var nm;
        const mm = Xm[gm];
        Om.push(mm), null === (nm = am.get(mm)) || void 0 === nm || nm.forEach((mm => {
          const xm = Qm.get(mm) - 1;
          Qm.set(mm, xm), 0 === xm && Xm.push(mm)
        }))
      }
      return Om.length === Qm.size ? Om : null
    }

    function cm(mm) {
      let xm = 3735928559,
        Qm = 1103547991;
      for (let am = 0; am < mm.length; am++) {
        const Xm = mm.charCodeAt(am);
        xm = Math.imul(xm ^ Xm, 2654435761), Qm = Math.imul(Qm ^ Xm, 1597334677)
      }
      return xm = Math.imul(xm ^ xm >>> 16, 2246822507) ^ Math.imul(Qm ^ Qm >>> 13, 3266489909), Qm = Math.imul(Qm ^ Qm >>> 16, 2246822507) ^ Math.imul(xm ^ xm >>> 13, 3266489909), (4294967296 * (2097151 & Qm) + (xm >>> 0)).toString(36)
    }

    function Km(mm, xm) {
      const Qm = new Map;
      mm.forEach((mm => {
        Qm.set(mm, [])
      })), xm.forEach((mm => {
        var xm;
        null === (xm = Qm.get(mm.toKey)) || void 0 === xm || xm.push(mm.fromKey)
      }));
      const am = new Map;
      for (const nm of null !== (Xm = Ym(mm, xm)) && void 0 !== Xm ? Xm : []) {
        var Xm, Om;
        const mm = (null !== (Om = Qm.get(nm)) && void 0 !== Om ? Om : []).map((mm => am.get(mm))).sort();
        am.set(nm, cm(JSON.stringify([nm, mm])))
      }
      return am
    }
  },
  10323: () => {},
  8625: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);