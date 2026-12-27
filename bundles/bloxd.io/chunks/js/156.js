export const id = 156;
export const ids = [156, 710];
export const modules = {
  10817: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => KZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(1970),
      yZ = QZ(1909),
      rZ = QZ(1509),
      NZ = QZ(10819),
      gZ = QZ(7761),
      IZ = QZ(10787),
      CZ = QZ(1395);

    function KZ() {
      const {
        t: ZZ
      } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
        label: QZ,
        goBack: aZ
      } = (0, gZ.l)();
      return (0, CZ.jsxs)("div", {
        className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
        children: [(0, CZ.jsx)("div", {
          className: "ShaderPackPublishBack",
          children: (0, CZ.jsx)(yZ.b, {
            onClick: aZ,
            children: QZ
          })
        }), (0, CZ.jsx)("h1", {
          className: "ShaderPackPublishTitle",
          children: ZZ("shaderPackListing:publishTitle")
        }), (0, CZ.jsx)(NZ.ShaderPackPublishForm, {
          existing: null,
          onPublished: ZZ => {
            fZ((0, IZ.T)(ZZ.packId), {
              replace: !0
            })
          }
        })]
      })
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
  10897: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => GZ
    });
    var aZ = QZ(34);
    const sZ = "shaderPack";
    async function GZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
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
  },
  8564: (ZZ, fZ, QZ) => {
    var aZ = QZ(8567);

    function sZ() {}

    function GZ() {}
    GZ.resetWarningCache = sZ, ZZ.exports = function() {
      function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
        if (pZ !== aZ) {
          var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yZ.name = "Invariant Violation", yZ
        }
      }

      function fZ() {
        return ZZ
      }
      ZZ.isRequired = ZZ;
      var QZ = {
        array: ZZ,
        bigint: ZZ,
        bool: ZZ,
        func: ZZ,
        number: ZZ,
        object: ZZ,
        string: ZZ,
        symbol: ZZ,
        any: ZZ,
        arrayOf: fZ,
        element: ZZ,
        elementType: ZZ,
        instanceOf: fZ,
        node: ZZ,
        objectOf: fZ,
        oneOf: fZ,
        oneOfType: fZ,
        shape: fZ,
        exact: fZ,
        checkPropTypes: GZ,
        resetWarningCache: sZ
      };
      return QZ.PropTypes = QZ, QZ
    }
  },
  8558: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ(8564)()
  },
  8567: ZZ => {
    ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);