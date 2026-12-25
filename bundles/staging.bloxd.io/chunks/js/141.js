export const id = 141;
export const ids = [141];
export const modules = {
  10569: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      d: () => Ut,
      e: () => xt,
      h: () => Mt
    });
    var kt = Bt(69),
      St = Bt(8179),
      Nt = Bt(1960),
      gt = Bt(8176),
      Lt = Bt(10572),
      Yt = Bt(1366);
    const Dt = "shaderPackListingView",
      dt = "shaderPackListingFilterOpen";

    function xt() {
      var tt;
      const [rt, Bt] = (0, Lt.e)(Dt, St.M[0]);
      return [null !== (tt = St.M.find((tt => tt === rt))) && void 0 !== tt ? tt : St.M[0], Bt]
    }

    function nt() {
      (0, kt.useEffect)((() => () => {
        window.location.pathname.startsWith(gt.V) || (0, gt.k)()
      }), [])
    }

    function Ut() {
      return (0, Lt.e)(dt, !1)
    }

    function Mt() {
      const {
        userContext: tt,
        isUserContextUpdating: rt
      } = (0, Yt.e)(), [Bt, St] = (0, kt.useState)(null), gt = (0, kt.useRef)(new Set);

      function Lt(tt, rt) {
        St((Bt => {
          const kt = new Set(Bt);
          return rt ? kt.add(tt) : kt.delete(tt), kt
        }))
      }
      return (0, kt.useEffect)((() => {
        if (rt) return;
        let Bt = !1;
        return Nt.e.getFavouriteShaderPacks(tt).then((tt => {
          Bt || St(new Set(tt))
        })).catch((tt => {
          console.error("Failed to get favourite shader packs", tt), Bt || St(new Set)
        })), () => {
          Bt = !0
        }
      }), [tt, rt]), {
        isFavourite: tt => null === Bt ? null : Bt.has(tt),
        toggle: function(rt) {
          if (null === Bt || gt.current.has(rt)) return;
          gt.current.add(rt);
          const kt = !Bt.has(rt);
          Lt(rt, kt), (kt ? Nt.e.favouriteShaderPack(tt, rt) : Nt.e.unfavouriteShaderPack(tt, rt)).catch((tt => {
            console.error("Failed to change a favourite shader pack", tt), Lt(rt, !kt)
          })).finally((() => {
            gt.current.delete(rt)
          }))
        }
      }
    }
  },
  8176: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => bt,
      E: () => xt,
      H: () => yt,
      L: () => Wt,
      P: () => Jt,
      S: () => Tt,
      V: () => gt,
      Y: () => ut,
      _: () => Dt,
      bb: () => Lt,
      d: () => Yt,
      eb: () => Ct,
      f: () => Zt,
      gb: () => Vt,
      h: () => Pt,
      j: () => ft,
      k: () => Ut,
      kb: () => Xt,
      m: () => nt,
      n: () => Ft,
      nb: () => mt,
      o: () => Mt,
      s: () => pt,
      u: () => At,
      v: () => it,
      y: () => Kt
    });
    var kt = Bt(8179),
      St = Bt(459),
      Nt = Bt(7181);
    const gt = "/shader-packs",
      Lt = `${gt}/publish`,
      Yt = "/docs/shaders";

    function Dt(tt) {
      return `${gt}/${encodeURIComponent(tt)}`
    }
    let dt = null;

    function xt(tt) {
      dt = {
        path: tt,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function nt() {
      return dt
    }

    function Ut() {
      dt = null
    }

    function Mt(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const it = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Wt = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ft(tt, rt) {
      return tt.withFeatures.includes(rt) ? "with" : tt.withoutFeatures.includes(rt) ? "without" : null
    }

    function Kt(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function Zt(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function Xt(tt, rt) {
      const Bt = ft(tt, rt),
        kt = tt => tt.filter((tt => tt !== rt));
      return {
        withFeatures: null === Bt ? [...tt.withFeatures, rt] : kt(tt.withFeatures),
        withoutFeatures: "with" === Bt ? [...tt.withoutFeatures, rt] : kt(tt.withoutFeatures)
      }
    }
    const Qt = "section",
      wt = "sort",
      ht = "filters",
      Ot = "q",
      jt = "banned",
      Pt = "popular",
      ct = "strict";

    function bt(tt) {
      var rt, Bt, St;
      const gt = tt.get(Qt),
        Lt = (null !== (rt = tt.get(ht)) && void 0 !== rt ? rt : ct).split(","),
        Yt = tt.get(jt);
      return {
        section: "favourites" === gt || "mine" === gt ? gt : "explore",
        sort: null !== (Bt = kt.C.find((rt => rt === tt.get(wt)))) && void 0 !== Bt ? Bt : Pt,
        withFeatures: it.filter((tt => Lt.includes(tt) && !Lt.includes(`-${tt}`))),
        withoutFeatures: it.filter((tt => Lt.includes(`-${tt}`))),
        searchQuery: (null === (St = tt.get(Ot)) || void 0 === St ? void 0 : St.slice(0, kt.Q)) || null,
        pageNumber: (0, Nt.i)(tt.get(Nt.e)),
        banned: "only" === Yt ? "with" : "include" === Yt ? null : "without"
      }
    }

    function mt(tt, rt) {
      var Bt;
      const kt = st(rt);
      (0, Nt.j)(tt, Qt, "explore" === rt.section ? null : rt.section), (0, Nt.j)(tt, wt, rt.sort === Pt ? null : rt.sort), (0, Nt.j)(tt, ht, kt === ct ? null : kt), (0, Nt.j)(tt, Ot, rt.searchQuery), (0, Nt.j)(tt, jt, null !== (Bt = Zt(rt.banned)) && void 0 !== Bt ? Bt : null), (0, Nt.m)(tt, rt.pageNumber)
    }

    function yt(tt) {
      const rt = new URLSearchParams;
      return mt(rt, {
        section: "explore",
        sort: Pt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${gt}?${rt.toString()}`
    }

    function Ft(tt) {
      return st(tt) === ct
    }

    function pt(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || st(tt) !== ct
    }

    function st(tt) {
      return it.flatMap((rt => {
        const Bt = ft(tt, rt);
        return "with" === Bt ? [rt] : "without" === Bt ? [`-${rt}`] : []
      })).join(",")
    }
    const Ct = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Vt = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Tt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function ut(tt, rt, Bt, St) {
      const Nt = [];
      tt.isBanned && Nt.push({
        tone: "warning",
        text: St("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: gt
      } = tt;
      if (null === tt.brokenError || gt && !gt.error || Nt.push({
          tone: "warning",
          text: St("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== gt && void 0 !== gt && gt.error) Nt.push({
        tone: "warning",
        text: St(rt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kt.k)(gt.error) ? null : gt.error
      });
      else if (gt) {
        const tt = null === gt.renderNotBefore ? 0 : gt.renderNotBefore - Bt,
          kt = String(Math.ceil(tt / 6e4)),
          Lt = St(rt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kt
          });
        Nt.push({
          tone: "info",
          text: Lt,
          detail: null
        })
      }
      return tt.listed || Nt.push({
        tone: "info",
        text: St("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Nt
    }

    function Jt(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function At(tt, rt, Bt) {
      return tt instanceof St.c && tt.errorMessageForUser ? tt.errorMessageForUser : rt(Bt)
    }
  },
  10572: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(31);

    function Nt(tt, rt) {
      var Bt;
      const [Nt, gt] = (0, kt.useState)(null !== (Bt = St.i.getItem(tt)) && void 0 !== Bt ? Bt : rt);
      return [Nt, rt => {
        St.i.setItem(tt, rt), gt(rt)
      }]
    }
  },
  8179: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Nt,
      F: () => Lt,
      J: () => gt,
      M: () => kt,
      P: () => nt,
      Q: () => dt,
      R: () => Qt,
      T: () => xt,
      V: () => Dt,
      b: () => it,
      e: () => ft,
      h: () => Wt,
      i: () => Ut,
      k: () => Xt,
      l: () => Mt,
      p: () => ht,
      s: () => Yt,
      w: () => St,
      z: () => wt
    });
    const kt = ["forest", "desert", "water", "night", "cave"];
    const St = {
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
      Nt = ["popular", "updated", "newest"],
      gt = 3,
      Lt = 32,
      Yt = 300;

    function Dt(tt, rt) {
      return tt.slice(0, rt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dt = 64,
      xt = 512,
      nt = 18e5;

    function Ut(tt) {
      const rt = tt,
        Bt = null === rt || void 0 === rt ? void 0 : rt.files;
      return "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.apiVersion) && "string" === typeof rt.name && (null === rt.author || "string" === typeof rt.author) && (void 0 === rt.keepCircleShadows || "boolean" === typeof rt.keepCircleShadows) && "object" === typeof Bt && null !== Bt && Object.values(Bt).every((tt => "string" === typeof tt))
    }

    function Mt(tt, rt) {
      return {
        apiVersion: rt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === rt.keepCircleShadows
      }
    }
    const it = "Bloxdhub",
      Wt = "https://bloxdhub.com/shaders";

    function ft(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const Kt = "Screenshot generation failed.",
      Zt = "Its screenshots couldn't be generated:";

    function Xt(tt) {
      var rt;
      return tt === Kt || null !== (rt = null === tt || void 0 === tt ? void 0 : tt.startsWith(Zt)) && void 0 !== rt && rt
    }

    function Qt(tt, rt) {
      return `shaderPacks/${tt}/${rt}.json`
    }

    function wt(tt, rt, Bt, kt) {
      return null === rt.renderId ? ht(tt, rt.baselineVersion, Bt, kt) : `${tt}/${function(tt,rt,Bt,kt){return`shaderPacks/${tt}/${rt}/${Bt}-${kt}.webp`}(rt.packId,rt.renderId,Bt,kt)}`
    }

    function ht(tt, rt, Bt, kt) {
      return `${tt}/${function(tt,rt,Bt){return`shaderPacks/baseline/${tt}/${rt}-${Bt}.webp`}(rt,Bt,kt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);