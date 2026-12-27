export const id = 197;
export const ids = [197];
export const modules = {
  10797: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        item: fZ,
        className: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)();
      return null === fZ.renderId || fZ.previewsOutdated ? (0, pZ.jsx)("div", {
        className: sZ()("ShaderPackPreviewsNotice", QZ),
        children: (0, pZ.jsx)("span", {
          children: aZ(null === fZ.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10813: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(10789),
      pZ = QZ(1509),
      yZ = QZ(10787),
      rZ = QZ(1395);

    function NZ(ZZ) {
      let {
        selected: fZ,
        onSelect: QZ,
        imageUrl: aZ
      } = ZZ;
      const {
        t: NZ
      } = (0, pZ.J)();
      return (0, rZ.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: GZ.I.map((ZZ => {
          const GZ = aZ(ZZ);
          return (0, rZ.jsxs)("button", {
            type: "button",
            "aria-pressed": ZZ === fZ,
            className: sZ()("ShaderPackViewOption", {
              Selected: ZZ === fZ
            }),
            onClick: () => {
              QZ(ZZ)
            },
            children: [null !== GZ && (0, rZ.jsx)("img", {
              src: GZ,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, rZ.jsx)("span", {
              className: "SmallTextBold",
              children: NZ(yZ._[ZZ])
            })]
          }, ZZ)
        }))
      })
    }
  },
  10801: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      g: () => gZ,
      j: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(10789),
      GZ = QZ(1957),
      pZ = QZ(10808),
      yZ = QZ(1422);
    const rZ = "shaderPackListingView",
      NZ = "shaderPackListingFilterOpen";

    function gZ() {
      var ZZ;
      const [fZ, QZ] = (0, pZ.d)(rZ, sZ.I[0]);
      return [null !== (ZZ = sZ.I.find((ZZ => ZZ === fZ))) && void 0 !== ZZ ? ZZ : sZ.I[0], QZ]
    }

    function IZ() {
      return (0, pZ.d)(NZ, !1)
    }

    function CZ() {
      const {
        userContext: ZZ,
        isUserContextUpdating: fZ
      } = (0, yZ.d)(), [QZ, sZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(new Set);

      function rZ(ZZ, fZ) {
        sZ((QZ => {
          const aZ = new Set(QZ);
          return fZ ? aZ.add(ZZ) : aZ.delete(ZZ), aZ
        }))
      }
      return (0, aZ.useEffect)((() => {
        if (fZ) return;
        let QZ = !1;
        return GZ.c.getFavouriteShaderPacks(ZZ).then((ZZ => {
          QZ || sZ(new Set(ZZ))
        })).catch((ZZ => {
          console.error("Failed to get favourite shader packs", ZZ), QZ || sZ(new Set)
        })), () => {
          QZ = !0
        }
      }), [ZZ, fZ]), {
        isFavourite: ZZ => null === QZ ? null : QZ.has(ZZ),
        toggle: function(fZ) {
          if (null === QZ || pZ.current.has(fZ)) return;
          pZ.current.add(fZ);
          const aZ = !QZ.has(fZ);
          rZ(fZ, aZ), (aZ ? GZ.c.favouriteShaderPack(ZZ, fZ) : GZ.c.unfavouriteShaderPack(ZZ, fZ)).catch((ZZ => {
            console.error("Failed to change a favourite shader pack", ZZ), rZ(fZ, !aZ)
          })).finally((() => {
            pZ.current.delete(fZ)
          }))
        }
      }
    }
  },
  10787: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => vZ,
      F: () => AZ,
      G: () => SZ,
      I: () => CZ,
      L: () => iZ,
      O: () => EZ,
      S: () => tZ,
      T: () => NZ,
      W: () => yZ,
      Y: () => XZ,
      _: () => dZ,
      ab: () => qZ,
      cb: () => WZ,
      e: () => rZ,
      g: () => uZ,
      j: () => cZ,
      m: () => KZ,
      p: () => LZ,
      t: () => gZ,
      u: () => eZ,
      x: () => HZ,
      z: () => IZ
    });
    var aZ = QZ(10789),
      sZ = QZ(459),
      GZ = QZ(7489),
      pZ = QZ(7761);
    const yZ = `${pZ.f}/publish`,
      rZ = "/docs/shaders";

    function NZ(ZZ) {
      return `${pZ.f}/${encodeURIComponent(ZZ)}`
    }

    function gZ(ZZ) {
      return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
    }
    const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      CZ = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function KZ(ZZ, fZ) {
      return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
    }

    function vZ(ZZ) {
      return null === ZZ ? "with" : "with" === ZZ ? "without" : null
    }

    function uZ(ZZ) {
      return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
    }

    function qZ(ZZ, fZ) {
      const QZ = KZ(ZZ, fZ),
        aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
      return {
        withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
        withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
      }
    }
    const zZ = "section",
      hZ = "sort",
      oZ = "filters",
      nZ = "q",
      JZ = "banned",
      cZ = "popular",
      bZ = "strict";

    function AZ(ZZ) {
      var fZ, QZ, sZ;
      const pZ = ZZ.get(zZ),
        yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
        rZ = ZZ.get(JZ);
      return {
        section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
        sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
        withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
        withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
        searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
        pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
        banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
      }
    }

    function WZ(ZZ, fZ) {
      var QZ;
      const aZ = MZ(fZ);
      (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), (0, GZ.l)(ZZ, fZ.pageNumber)
    }

    function SZ(ZZ) {
      const fZ = new URLSearchParams;
      return WZ(fZ, {
        section: "explore",
        sort: cZ,
        withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pZ.f}?${fZ.toString()}`
    }

    function LZ(ZZ) {
      return MZ(ZZ) === bZ
    }

    function eZ(ZZ) {
      return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
    }

    function MZ(ZZ) {
      return IZ.flatMap((fZ => {
        const QZ = KZ(ZZ, fZ);
        return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
      })).join(",")
    }
    const XZ = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      dZ = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function EZ(ZZ) {
      return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
    }

    function tZ(ZZ, fZ, QZ, sZ) {
      const GZ = [];
      ZZ.isBanned && GZ.push({
        tone: "warning",
        text: sZ("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pZ
      } = ZZ;
      if (null === ZZ.brokenError || pZ && !pZ.error || GZ.push({
          tone: "warning",
          text: sZ("shaderPackListing:ownerBroken"),
          detail: ZZ.brokenError
        }), null !== pZ && void 0 !== pZ && pZ.error) GZ.push({
        tone: "warning",
        text: sZ(fZ ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, aZ.l)(pZ.error) ? null : pZ.error
      });
      else if (pZ) {
        const ZZ = null === pZ.renderNotBefore ? 0 : pZ.renderNotBefore - QZ,
          aZ = String(Math.ceil(ZZ / 6e4)),
          yZ = sZ(fZ ? ZZ > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ZZ > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: aZ
          });
        GZ.push({
          tone: "info",
          text: yZ,
          detail: null
        })
      }
      return ZZ.listed || GZ.push({
        tone: "info",
        text: sZ("shaderPackListing:ownerUnlisted"),
        detail: null
      }), GZ
    }

    function iZ(ZZ) {
      return Math.max(1, Math.round(ZZ / 1024))
    }

    function HZ(ZZ, fZ, QZ) {
      return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
    }
  },
  10808: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(34);

    function GZ(ZZ, fZ) {
      var QZ;
      const [GZ, pZ] = (0, aZ.useState)(null !== (QZ = sZ.j.getItem(ZZ)) && void 0 !== QZ ? QZ : fZ);
      return [GZ, fZ => {
        sZ.j.setItem(ZZ, fZ), pZ(fZ)
      }]
    }
  },
  10789: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => yZ,
      F: () => pZ,
      I: () => aZ,
      J: () => CZ,
      L: () => gZ,
      P: () => JZ,
      T: () => IZ,
      X: () => NZ,
      b: () => uZ,
      f: () => zZ,
      h: () => qZ,
      j: () => KZ,
      l: () => nZ,
      m: () => vZ,
      q: () => bZ,
      t: () => rZ,
      u: () => sZ,
      x: () => cZ,
      z: () => GZ
    });
    const aZ = ["forest", "desert", "water", "night", "cave"];
    const sZ = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      GZ = ["popular", "updated", "newest"],
      pZ = 3,
      yZ = 32,
      rZ = 300;

    function NZ(ZZ, fZ) {
      return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const gZ = 64,
      IZ = 512,
      CZ = 18e5;

    function KZ(ZZ) {
      const fZ = ZZ,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
      return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof QZ && null !== QZ && Object.values(QZ).every((ZZ => "string" === typeof ZZ))
    }

    function vZ(ZZ, fZ) {
      return {
        apiVersion: fZ.apiVersion,
        name: ZZ.name,
        author: ZZ.ownerName,
        description: ZZ.description || null,
        keepCircleShadows: !0 === fZ.keepCircleShadows
      }
    }
    const uZ = "Bloxdhub",
      qZ = "https://bloxdhub.com/shaders";

    function zZ(ZZ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
    }
    const hZ = "Screenshot generation failed.",
      oZ = "Its screenshots couldn't be generated:";

    function nZ(ZZ) {
      var fZ;
      return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
    }

    function JZ(ZZ, fZ) {
      return `shaderPacks/${ZZ}/${fZ}.json`
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);