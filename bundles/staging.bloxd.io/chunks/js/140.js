export const id = 140;
export const ids = [140];
export const modules = {
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10183: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      g: () => oh,
      h: () => Hh,
      j: () => Th,
      l: () => Wh
    });
    Bh(10190);
    var xh = Bh(52),
      Vh = Bh(1981),
      kh = Bh(1467),
      Oh = Bh(1835),
      vh = Bh(1974),
      Zh = Bh(1388),
      Rh = Bh(10199),
      nh = Bh(1364);
    const oh = (0, xh.createContext)(!1);

    function Wh() {
      return (0, xh.useContext)(oh)
    }

    function Th() {
      const {
        userContext: hh
      } = (0, Zh.e)(), [bh] = (0, Vh.e)();
      return bh.get(Rh.q) === Rh.n && hh.playerHasRank("developer")
    }

    function Hh(hh) {
      let {
        to: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return (0, nh.jsxs)(vh.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: bh,
        children: [(0, nh.jsx)(Oh.b, {
          name: "eye"
        }), Bh("creatorMonetise:viewAsCreator")]
      })
    }

    function th(hh) {
      let {
        name: bh,
        exitTo: Bh,
        tabTo: xh
      } = hh;
      const {
        t: Vh
      } = (0, kh.D)(), [Zh, Rh] = Vh("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, nh.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, nh.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, nh.jsx)(Oh.b, {
            name: "eye"
          }), null === bh && Vh("creatorMonetise:viewingAsCreator"), null !== bh && (0, nh.jsxs)("span", {
            children: [Zh, void 0 === xh ? bh : (0, nh.jsx)(vh.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: xh,
              children: bh
            }), Rh]
          })]
        }), (0, nh.jsx)(vh.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: Bh,
          children: Vh("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10199: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      g: () => vh,
      j: () => Rh,
      n: () => Oh,
      q: () => kh
    });
    var xh = Bh(1305),
      Vh = Bh(2007);
    const kh = "viewAs",
      Oh = "creator";

    function vh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bh = (0, Vh.l)((0, xh.e)(hh), "monetise");
      return bh ? `${Bh}&${kh}=${Oh}` : Bh
    }

    function Zh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bh = `${Vh.p.monetise}/${encodeURIComponent(hh)}`;
      return bh ? `${Bh}?${kh}=${Oh}` : Bh
    }
    const Rh = "/docs/how-to-monetise-your-game"
  },
  10166: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(734),
      Oh = Bh(1467),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        ccu: bh
      } = hh;
      const {
        t: Bh
      } = (0, Oh.D)();
      return (0, vh.jsxs)("div", {
        className: Vh()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === bh
        }),
        children: [(0, vh.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), Bh("studio:liveCcu", {
          players: null === bh ? "-" : (0, kh.B)(bh)
        })]
      })
    }
  },
  10051: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      d: () => kh,
      g: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh, bh, Bh, Vh) {
      let {
        keepOnReload: kh,
        keepOnFailedReload: Oh = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [vh, Zh] = (0, xh.useState)({
        status: "loading"
      });
      (0, xh.useEffect)((() => {
        if (!Bh) return;
        let bh = !1;
        return Zh((hh => "loaded" === hh.status && !0 === (null === kh || void 0 === kh ? void 0 : kh(hh.data)) ? hh : {
          status: "loading"
        })), hh().then((hh => {
          bh || Zh({
            status: "loaded",
            data: hh
          })
        })).catch((hh => {
          console.error(Vh, hh), bh || Zh((hh => Oh && "loaded" === hh.status ? hh : {
            status: "error"
          }))
        })), () => {
          bh = !0
        }
      }), [Bh, ...bh]);
      return [vh, (0, xh.useCallback)((hh => {
        Zh((bh => "loaded" === bh.status ? {
          status: "loaded",
          data: hh(bh.data)
        } : bh))
      }), [])]
    }

    function kh(hh, bh, Bh, xh) {
      return Vh(hh, bh, Bh, xh)[0]
    }

    function Oh() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      return bh.some((hh => "error" === hh.status)) ? "error" : bh.some((hh => "loading" === hh.status)) ? "loading" : "ready"
    }
  },
  8471: (hh, bh, Bh) => {
    function xh(hh) {
      return {
        notAfter: hh
      }
    }
    Bh.d(bh, {
      e: () => Zh,
      i: () => Rh,
      k: () => vh,
      n: () => xh,
      o: () => Vh,
      q: () => kh,
      s: () => Oh,
      v: () => nh,
      z: () => oh
    });
    const Vh = xh("\\w$."),
      kh = xh("\\w.,");

    function Oh(hh) {
      return bh => Zh(bh, hh)
    }

    function vh(hh) {
      return bh => !hh.test(bh.input.slice(0, bh.index))
    }

    function Zh(hh, bh) {
      return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
    }

    function Rh(hh, bh, Bh) {
      return function(hh) {
        return void 0 !== hh && "function" !== typeof hh
      }(Bh) ? function(hh, bh, Bh) {
        const xh = bh.flags.replace(/[gy]/g, ""),
          Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
          kh = [],
          Oh = Bh => {
            const xh = Bh.index + Bh[0].length;
            return ("" === Bh[0] ? Wh(hh, bh, xh) : xh) - 1
          },
          vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
        if (vh) {
          if (kh.push(vh), !bh.global) return kh;
          Vh.lastIndex = Oh(vh)
        }
        for (let Zh = Vh.exec(hh); Zh; Zh = Vh.exec(hh)) {
          const Bh = Wh(hh, bh, Zh.index) - Zh.index;
          if (Zh[0] = Zh[0].slice(Bh), Zh.index += Bh, kh.push(Zh), !bh.global) break;
          Vh.lastIndex = Oh(Zh)
        }
        return kh
      }(hh, bh, Bh.notAfter) : function(hh, bh, Bh) {
        const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
          Vh = [];
        for (let kh = xh.exec(hh); kh; kh = xh.exec(hh))
          if (!Bh || Bh(kh)) {
            if (Vh.push(kh), !bh.global) break;
            "" === kh[0] && (xh.lastIndex = Wh(hh, bh, xh.lastIndex))
          } else xh.lastIndex = Wh(hh, bh, kh.index);
        return Vh
      }(hh, bh, Bh)
    }

    function nh(hh, bh, Bh, xh) {
      let Vh = "",
        kh = 0;
      for (const Oh of Rh(hh, bh, Bh)) Vh += hh.slice(kh, Oh.index) + xh(Oh), kh = Oh.index + Oh[0].length;
      return Vh + hh.slice(kh)
    }

    function oh(hh, bh, Bh) {
      const xh = [];
      let Vh = 0;
      for (const kh of Rh(hh, bh, Bh)) xh.push(hh.slice(Vh, kh.index)), Vh = kh.index + kh[0].length;
      return [...xh, hh.slice(Vh)]
    }

    function Wh(hh, bh, Bh) {
      var xh;
      return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
    }
  },
  10122: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      i: () => vh,
      l: () => kh,
      o: () => Vh
    });
    var xh = Bh(10064);

    function Vh(hh) {
      return hh.split(" / ").pop()
    }

    function kh(hh, bh) {
      return /^-?\d+$/.test(bh) ? `${hh} ${bh}` : bh
    }

    function Oh(hh, bh) {
      for (const [Bh, Vh] of Object.entries(hh))
        if (Bh !== xh.e)
          for (const [hh, xh] of Object.entries(Vh)) bh(Bh, hh, xh)
    }

    function vh(hh, bh) {
      Oh(hh, ((hh, Bh, xh) => {
        for (const [Vh, kh] of Object.entries(xh)) bh(hh, Bh, Vh, kh)
      }))
    }
  },
  10125: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      c: () => Rh,
      d: () => Zh,
      f: () => vh,
      g: () => oh
    });
    var xh = Bh(10073),
      Vh = Bh(10122);
    const kh = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      Oh = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function vh(hh) {
      return (0, xh.w)(hh).some((hh => kh.test(hh)))
    }

    function Zh(hh, bh, Bh) {
      const xh = new Map(hh.map((hh => [hh.name, hh]))),
        kh = xh.get((0, Vh.o)(bh)),
        Oh = xh.get((0, Vh.o)(Bh)),
        Zh = new Map,
        Rh = hh.filter((hh => {
          const bh = Zh.get(hh.type),
            Bh = null !== bh && void 0 !== bh ? bh : vh(hh.type);
          return Zh.set(hh.type, Bh), Bh
        })).sort(((hh, bh) => {
          var Bh, xh;
          return (null !== (Bh = bh.players) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.players) && void 0 !== xh ? xh : -1) || hh.timeMs - bh.timeMs || hh.name.localeCompare(bh.name)
        }));
      if (void 0 === kh || void 0 === Oh || kh.timeMs > Oh.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const nh = hh => {
          var bh;
          return (null !== (bh = hh.categories) && void 0 !== bh ? bh : [{
            ...hh,
            name: null
          }]).some((hh => {
            let {
              name: bh,
              timeMs: Bh
            } = hh;
            const [xh, Vh] = (hh => {
              var bh, Bh;
              const xh = null === (bh = kh.categories) || void 0 === bh ? void 0 : bh.find((bh => {
                  let {
                    name: Bh
                  } = bh;
                  return Bh === hh
                })),
                Vh = null === (Bh = Oh.categories) || void 0 === Bh ? void 0 : Bh.find((bh => {
                  let {
                    name: Bh
                  } = bh;
                  return Bh === hh
                }));
              return void 0 !== xh && void 0 !== Vh && xh.timeMs <= Vh.timeMs ? [xh.timeMs, Vh.timeMs] : [kh.timeMs, Oh.timeMs]
            })(bh);
            return Bh >= xh && Bh <= Vh
          }))
        },
        oh = Rh.filter((hh => !nh(hh)));
      return {
        window: {
          from: kh,
          to: Oh
        },
        atStep: Rh.filter(nh),
        elsewhere: oh
      }
    }

    function Rh(hh) {
      var bh, Bh;
      const [xh] = hh.atStep, [Vh] = hh.elsewhere;
      return void 0 === xh ? null : void 0 === Vh || (null !== (bh = xh.players) && void 0 !== bh ? bh : -1) >= (null !== (Bh = Vh.players) && void 0 !== Bh ? Bh : -1) ? xh : null
    }

    function nh(hh) {
      const bh = hh => {
          const bh = hh.name.length > hh.type.length ? (0, xh.w)(hh.name.slice(hh.type.length)).slice(0, 1) : [];
          return (bh.length > 0 ? bh : (0, xh.w)(hh.type)).filter((hh => !kh.test(hh) && !Oh.test(hh) && !/^\d+$/.test(hh))).map(oh)
        },
        Bh = new Set(hh.atStep.flatMap(bh));
      return new Set(hh.elsewhere.flatMap(bh).filter((hh => !Bh.has(hh))))
    }

    function oh(hh) {
      return hh.length > 3 && hh.endsWith("s") && !hh.endsWith("ss") ? hh.slice(0, -1) : hh
    }
  },
  10064: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      f: () => kh,
      g: () => Oh,
      i: () => Vh,
      m: () => vh,
      p: () => nh,
      r: () => Zh
    });
    const xh = "All Game Categories",
      Vh = 120,
      kh = 200,
      Oh = 500;

    function vh(hh) {
      return JSON.stringify([hh.game_category_id, hh.event_type, hh.event_value])
    }

    function Zh(hh, bh) {
      const Bh = new Map,
        xh = new Map;
      hh.forEach((hh => {
        Bh.set(hh, 0), xh.set(hh, [])
      })), bh.forEach((hh => {
        var bh, Vh;
        Bh.set(hh.toKey, (null !== (bh = Bh.get(hh.toKey)) && void 0 !== bh ? bh : 0) + 1), null === (Vh = xh.get(hh.fromKey)) || void 0 === Vh || Vh.push(hh.toKey)
      }));
      const Vh = hh.filter((hh => 0 === Bh.get(hh))),
        kh = [];
      for (let vh = 0; vh < Vh.length; vh++) {
        var Oh;
        const hh = Vh[vh];
        kh.push(hh), null === (Oh = xh.get(hh)) || void 0 === Oh || Oh.forEach((hh => {
          const bh = Bh.get(hh) - 1;
          Bh.set(hh, bh), 0 === bh && Vh.push(hh)
        }))
      }
      return kh.length === Bh.size ? kh : null
    }

    function Rh(hh) {
      let bh = 3735928559,
        Bh = 1103547991;
      for (let xh = 0; xh < hh.length; xh++) {
        const Vh = hh.charCodeAt(xh);
        bh = Math.imul(bh ^ Vh, 2654435761), Bh = Math.imul(Bh ^ Vh, 1597334677)
      }
      return bh = Math.imul(bh ^ bh >>> 16, 2246822507) ^ Math.imul(Bh ^ Bh >>> 13, 3266489909), Bh = Math.imul(Bh ^ Bh >>> 16, 2246822507) ^ Math.imul(bh ^ bh >>> 13, 3266489909), (4294967296 * (2097151 & Bh) + (bh >>> 0)).toString(36)
    }

    function nh(hh, bh) {
      const Bh = new Map;
      hh.forEach((hh => {
        Bh.set(hh, [])
      })), bh.forEach((hh => {
        var bh;
        null === (bh = Bh.get(hh.toKey)) || void 0 === bh || bh.push(hh.fromKey)
      }));
      const xh = new Map;
      for (const Oh of null !== (Vh = Zh(hh, bh)) && void 0 !== Vh ? Vh : []) {
        var Vh, kh;
        const hh = (null !== (kh = Bh.get(Oh)) && void 0 !== kh ? kh : []).map((hh => xh.get(hh))).sort();
        xh.set(Oh, Rh(JSON.stringify([Oh, hh])))
      }
      return xh
    }
  },
  10190: () => {},
  8482: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);