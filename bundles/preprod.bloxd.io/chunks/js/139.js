export const id = 139;
export const ids = [139];
export const modules = {
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10165: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      d: () => IZ,
      f: () => vZ,
      h: () => KZ,
      k: () => CZ
    });
    QZ(10169);
    var aZ = QZ(74),
      sZ = QZ(1973),
      GZ = QZ(1509),
      pZ = QZ(1829),
      yZ = QZ(1970),
      rZ = QZ(1422),
      NZ = QZ(10172),
      gZ = QZ(1395);
    const IZ = (0, aZ.createContext)(!1);

    function CZ() {
      return (0, aZ.useContext)(IZ)
    }

    function KZ() {
      const {
        userContext: ZZ
      } = (0, rZ.d)(), [fZ] = (0, sZ.i)();
      return fZ.get(NZ.m) === NZ.k && ZZ.playerHasRank("developer")
    }

    function vZ(ZZ) {
      let {
        to: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return (0, gZ.jsxs)(yZ.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: fZ,
        children: [(0, gZ.jsx)(pZ.d, {
          name: "eye"
        }), QZ("creatorMonetise:viewAsCreator")]
      })
    }

    function uZ(ZZ) {
      let {
        name: fZ,
        exitTo: QZ,
        tabTo: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, GZ.J)(), [rZ, NZ] = sZ("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, gZ.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, gZ.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, gZ.jsx)(pZ.d, {
            name: "eye"
          }), null === fZ && sZ("creatorMonetise:viewingAsCreator"), null !== fZ && (0, gZ.jsxs)("span", {
            children: [rZ, void 0 === aZ ? fZ : (0, gZ.jsx)(yZ.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: aZ,
              children: fZ
            }), NZ]
          })]
        }), (0, gZ.jsx)(yZ.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: QZ,
          children: sZ("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10172: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      g: () => yZ,
      j: () => NZ,
      k: () => pZ,
      m: () => GZ
    });
    var aZ = QZ(1331),
      sZ = QZ(1994);
    const GZ = "viewAs",
      pZ = "creator";

    function yZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const QZ = (0, sZ.v)((0, aZ.c)(ZZ), "monetise");
      return fZ ? `${QZ}&${GZ}=${pZ}` : QZ
    }

    function rZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const QZ = `${sZ.A.monetise}/${encodeURIComponent(ZZ)}`;
      return fZ ? `${QZ}?${GZ}=${pZ}` : QZ
    }
    const NZ = "/docs/how-to-monetise-your-game"
  },
  10009: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      h: () => GZ,
      k: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ, fZ, QZ, sZ) {
      let {
        keepOnReload: GZ,
        keepOnFailedReload: pZ = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [yZ, rZ] = (0, aZ.useState)({
        status: "loading"
      });
      (0, aZ.useEffect)((() => {
        if (!QZ) return;
        let fZ = !1;
        return rZ((ZZ => "loaded" === ZZ.status && !0 === (null === GZ || void 0 === GZ ? void 0 : GZ(ZZ.data)) ? ZZ : {
          status: "loading"
        })), ZZ().then((ZZ => {
          fZ || rZ({
            status: "loaded",
            data: ZZ
          })
        })).catch((ZZ => {
          console.error(sZ, ZZ), fZ || rZ((ZZ => pZ && "loaded" === ZZ.status ? ZZ : {
            status: "error"
          }))
        })), () => {
          fZ = !0
        }
      }), [QZ, ...fZ]);
      return [yZ, (0, aZ.useCallback)((ZZ => {
        rZ((fZ => "loaded" === fZ.status ? {
          status: "loaded",
          data: ZZ(fZ.data)
        } : fZ))
      }), [])]
    }

    function GZ(ZZ, fZ, QZ, aZ) {
      return sZ(ZZ, fZ, QZ, aZ)[0]
    }

    function pZ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      return fZ.some((ZZ => "error" === ZZ.status)) ? "error" : fZ.some((ZZ => "loading" === ZZ.status)) ? "loading" : "ready"
    }
  },
  8460: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return {
        notAfter: ZZ
      }
    }
    QZ.d(fZ, {
      e: () => rZ,
      h: () => NZ,
      j: () => yZ,
      k: () => aZ,
      o: () => sZ,
      p: () => GZ,
      q: () => pZ,
      s: () => gZ,
      t: () => IZ
    });
    const sZ = aZ("\\w$."),
      GZ = aZ("\\w.,");

    function pZ(ZZ) {
      return fZ => rZ(fZ, ZZ)
    }

    function yZ(ZZ) {
      return fZ => !ZZ.test(fZ.input.slice(0, fZ.index))
    }

    function rZ(ZZ, fZ) {
      return ZZ.index > 0 && new RegExp(`[${fZ}]`).test(ZZ.input[ZZ.index - 1])
    }

    function NZ(ZZ, fZ, QZ) {
      return function(ZZ) {
        return void 0 !== ZZ && "function" !== typeof ZZ
      }(QZ) ? function(ZZ, fZ, QZ) {
        const aZ = fZ.flags.replace(/[gy]/g, ""),
          sZ = new RegExp(`[^${QZ}](?:${fZ.source})`, `${aZ}g`),
          GZ = [],
          pZ = QZ => {
            const aZ = QZ.index + QZ[0].length;
            return ("" === QZ[0] ? CZ(ZZ, fZ, aZ) : aZ) - 1
          },
          yZ = new RegExp(`(?:${fZ.source})`, `${aZ}y`).exec(ZZ);
        if (yZ) {
          if (GZ.push(yZ), !fZ.global) return GZ;
          sZ.lastIndex = pZ(yZ)
        }
        for (let rZ = sZ.exec(ZZ); rZ; rZ = sZ.exec(ZZ)) {
          const QZ = CZ(ZZ, fZ, rZ.index) - rZ.index;
          if (rZ[0] = rZ[0].slice(QZ), rZ.index += QZ, GZ.push(rZ), !fZ.global) break;
          sZ.lastIndex = pZ(rZ)
        }
        return GZ
      }(ZZ, fZ, QZ.notAfter) : function(ZZ, fZ, QZ) {
        const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
          sZ = [];
        for (let GZ = aZ.exec(ZZ); GZ; GZ = aZ.exec(ZZ))
          if (!QZ || QZ(GZ)) {
            if (sZ.push(GZ), !fZ.global) break;
            "" === GZ[0] && (aZ.lastIndex = CZ(ZZ, fZ, aZ.lastIndex))
          } else aZ.lastIndex = CZ(ZZ, fZ, GZ.index);
        return sZ
      }(ZZ, fZ, QZ)
    }

    function gZ(ZZ, fZ, QZ, aZ) {
      let sZ = "",
        GZ = 0;
      for (const pZ of NZ(ZZ, fZ, QZ)) sZ += ZZ.slice(GZ, pZ.index) + aZ(pZ), GZ = pZ.index + pZ[0].length;
      return sZ + ZZ.slice(GZ)
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = [];
      let sZ = 0;
      for (const GZ of NZ(ZZ, fZ, QZ)) aZ.push(ZZ.slice(sZ, GZ.index)), sZ = GZ.index + GZ[0].length;
      return [...aZ, ZZ.slice(sZ)]
    }

    function CZ(ZZ, fZ, QZ) {
      var aZ;
      return QZ + (fZ.unicode && (null !== (aZ = ZZ.codePointAt(QZ)) && void 0 !== aZ ? aZ : 0) > 65535 ? 2 : 1)
    }
  },
  10098: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      e: () => yZ,
      i: () => GZ,
      k: () => sZ
    });
    var aZ = QZ(10029);

    function sZ(ZZ) {
      return ZZ.split(" / ").pop()
    }

    function GZ(ZZ, fZ) {
      return /^-?\d+$/.test(fZ) ? `${ZZ} ${fZ}` : fZ
    }

    function pZ(ZZ, fZ) {
      for (const [QZ, sZ] of Object.entries(ZZ))
        if (QZ !== aZ.b)
          for (const [ZZ, aZ] of Object.entries(sZ)) fZ(QZ, ZZ, aZ)
    }

    function yZ(ZZ, fZ) {
      pZ(ZZ, ((ZZ, QZ, aZ) => {
        for (const [sZ, GZ] of Object.entries(aZ)) fZ(ZZ, QZ, sZ, GZ)
      }))
    }
  },
  10105: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      h: () => NZ,
      j: () => rZ,
      m: () => yZ,
      p: () => IZ
    });
    var aZ = QZ(10036),
      sZ = QZ(10098);
    const GZ = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      pZ = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function yZ(ZZ) {
      return (0, aZ.B)(ZZ).some((ZZ => GZ.test(ZZ)))
    }

    function rZ(ZZ, fZ, QZ) {
      const aZ = new Map(ZZ.map((ZZ => [ZZ.name, ZZ]))),
        GZ = aZ.get((0, sZ.k)(fZ)),
        pZ = aZ.get((0, sZ.k)(QZ)),
        rZ = new Map,
        NZ = ZZ.filter((ZZ => {
          const fZ = rZ.get(ZZ.type),
            QZ = null !== fZ && void 0 !== fZ ? fZ : yZ(ZZ.type);
          return rZ.set(ZZ.type, QZ), QZ
        })).sort(((ZZ, fZ) => {
          var QZ, aZ;
          return (null !== (QZ = fZ.players) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.players) && void 0 !== aZ ? aZ : -1) || ZZ.timeMs - fZ.timeMs || ZZ.name.localeCompare(fZ.name)
        }));
      if (void 0 === GZ || void 0 === pZ || GZ.timeMs > pZ.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const gZ = ZZ => {
          var fZ;
          return (null !== (fZ = ZZ.categories) && void 0 !== fZ ? fZ : [{
            ...ZZ,
            name: null
          }]).some((ZZ => {
            let {
              name: fZ,
              timeMs: QZ
            } = ZZ;
            const [aZ, sZ] = (ZZ => {
              var fZ, QZ;
              const aZ = null === (fZ = GZ.categories) || void 0 === fZ ? void 0 : fZ.find((fZ => {
                  let {
                    name: QZ
                  } = fZ;
                  return QZ === ZZ
                })),
                sZ = null === (QZ = pZ.categories) || void 0 === QZ ? void 0 : QZ.find((fZ => {
                  let {
                    name: QZ
                  } = fZ;
                  return QZ === ZZ
                }));
              return void 0 !== aZ && void 0 !== sZ && aZ.timeMs <= sZ.timeMs ? [aZ.timeMs, sZ.timeMs] : [GZ.timeMs, pZ.timeMs]
            })(fZ);
            return QZ >= aZ && QZ <= sZ
          }))
        },
        IZ = NZ.filter((ZZ => !gZ(ZZ)));
      return {
        window: {
          from: GZ,
          to: pZ
        },
        atStep: NZ.filter(gZ),
        elsewhere: IZ
      }
    }

    function NZ(ZZ) {
      var fZ, QZ;
      const [aZ] = ZZ.atStep, [sZ] = ZZ.elsewhere;
      return void 0 === aZ ? null : void 0 === sZ || (null !== (fZ = aZ.players) && void 0 !== fZ ? fZ : -1) >= (null !== (QZ = sZ.players) && void 0 !== QZ ? QZ : -1) ? aZ : null
    }

    function gZ(ZZ) {
      const fZ = ZZ => {
          const fZ = ZZ.name.length > ZZ.type.length ? (0, aZ.B)(ZZ.name.slice(ZZ.type.length)).slice(0, 1) : [];
          return (fZ.length > 0 ? fZ : (0, aZ.B)(ZZ.type)).filter((ZZ => !GZ.test(ZZ) && !pZ.test(ZZ) && !/^\d+$/.test(ZZ))).map(IZ)
        },
        QZ = new Set(ZZ.atStep.flatMap(fZ));
      return new Set(ZZ.elsewhere.flatMap(fZ).filter((ZZ => !QZ.has(ZZ))))
    }

    function IZ(ZZ) {
      return ZZ.length > 3 && ZZ.endsWith("s") && !ZZ.endsWith("ss") ? ZZ.slice(0, -1) : ZZ
    }
  },
  10029: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      f: () => GZ,
      i: () => pZ,
      k: () => sZ,
      l: () => yZ,
      o: () => gZ,
      q: () => rZ
    });
    const aZ = "All Game Categories",
      sZ = 120,
      GZ = 200,
      pZ = 500;

    function yZ(ZZ) {
      return JSON.stringify([ZZ.game_category_id, ZZ.event_type, ZZ.event_value])
    }

    function rZ(ZZ, fZ) {
      const QZ = new Map,
        aZ = new Map;
      ZZ.forEach((ZZ => {
        QZ.set(ZZ, 0), aZ.set(ZZ, [])
      })), fZ.forEach((ZZ => {
        var fZ, sZ;
        QZ.set(ZZ.toKey, (null !== (fZ = QZ.get(ZZ.toKey)) && void 0 !== fZ ? fZ : 0) + 1), null === (sZ = aZ.get(ZZ.fromKey)) || void 0 === sZ || sZ.push(ZZ.toKey)
      }));
      const sZ = ZZ.filter((ZZ => 0 === QZ.get(ZZ))),
        GZ = [];
      for (let yZ = 0; yZ < sZ.length; yZ++) {
        var pZ;
        const ZZ = sZ[yZ];
        GZ.push(ZZ), null === (pZ = aZ.get(ZZ)) || void 0 === pZ || pZ.forEach((ZZ => {
          const fZ = QZ.get(ZZ) - 1;
          QZ.set(ZZ, fZ), 0 === fZ && sZ.push(ZZ)
        }))
      }
      return GZ.length === QZ.size ? GZ : null
    }

    function NZ(ZZ) {
      let fZ = 3735928559,
        QZ = 1103547991;
      for (let aZ = 0; aZ < ZZ.length; aZ++) {
        const sZ = ZZ.charCodeAt(aZ);
        fZ = Math.imul(fZ ^ sZ, 2654435761), QZ = Math.imul(QZ ^ sZ, 1597334677)
      }
      return fZ = Math.imul(fZ ^ fZ >>> 16, 2246822507) ^ Math.imul(QZ ^ QZ >>> 13, 3266489909), QZ = Math.imul(QZ ^ QZ >>> 16, 2246822507) ^ Math.imul(fZ ^ fZ >>> 13, 3266489909), (4294967296 * (2097151 & QZ) + (fZ >>> 0)).toString(36)
    }

    function gZ(ZZ, fZ) {
      const QZ = new Map;
      ZZ.forEach((ZZ => {
        QZ.set(ZZ, [])
      })), fZ.forEach((ZZ => {
        var fZ;
        null === (fZ = QZ.get(ZZ.toKey)) || void 0 === fZ || fZ.push(ZZ.fromKey)
      }));
      const aZ = new Map;
      for (const pZ of null !== (sZ = rZ(ZZ, fZ)) && void 0 !== sZ ? sZ : []) {
        var sZ, GZ;
        const ZZ = (null !== (GZ = QZ.get(pZ)) && void 0 !== GZ ? GZ : []).map((ZZ => aZ.get(ZZ))).sort();
        aZ.set(pZ, NZ(JSON.stringify([pZ, ZZ])))
      }
      return aZ
    }
  },
  10169: () => {},
  8472: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);