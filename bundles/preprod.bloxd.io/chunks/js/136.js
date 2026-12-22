export const id = 136;
export const ids = [136];
export const modules = {
  10299: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      e: () => nk,
      g: () => jk,
      k: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(7872),
      ck = Gk(1958),
      xk = Gk(7863),
      Hk = Gk(10306),
      Jk = Gk(1355);
    const dk = "shaderPackListingView",
      Zk = "shaderPackListingFilterOpen";

    function jk() {
      var kk;
      const [mk, Gk] = (0, Hk.c)(dk, hk.Q[0]);
      return [null !== (kk = hk.Q.find((kk => kk === mk))) && void 0 !== kk ? kk : hk.Q[0], Gk]
    }

    function Mk() {
      (0, Qk.useEffect)((() => () => {
        window.location.pathname.startsWith(xk.W) || (0, xk.l)()
      }), [])
    }

    function nk() {
      return (0, Hk.c)(Zk, !1)
    }

    function ek() {
      const {
        userContext: kk,
        isUserContextUpdating: mk
      } = (0, Jk.b)(), [Gk, hk] = (0, Qk.useState)(null), xk = (0, Qk.useRef)(new Set);

      function Hk(kk, mk) {
        hk((Gk => {
          const Qk = new Set(Gk);
          return mk ? Qk.add(kk) : Qk.delete(kk), Qk
        }))
      }
      return (0, Qk.useEffect)((() => {
        if (mk) return;
        let Gk = !1;
        return ck.b.getFavouriteShaderPacks(kk).then((kk => {
          Gk || hk(new Set(kk))
        })).catch((kk => {
          console.error("Failed to get favourite shader packs", kk), Gk || hk(new Set)
        })), () => {
          Gk = !0
        }
      }), [kk, mk]), {
        isFavourite: kk => null === Gk ? null : Gk.has(kk),
        toggle: function(mk) {
          if (null === Gk || xk.current.has(mk)) return;
          xk.current.add(mk);
          const Qk = !Gk.has(mk);
          Hk(mk, Qk), (Qk ? ck.b.favouriteShaderPack(kk, mk) : ck.b.unfavouriteShaderPack(kk, mk)).catch((kk => {
            console.error("Failed to change a favourite shader pack", kk), Hk(mk, !Qk)
          })).finally((() => {
            xk.current.delete(mk)
          }))
        }
      }
    }
  },
  7863: (kk, mk, Gk) => {
    Gk.d(mk, {
      $: () => dk,
      B: () => Xk,
      D: () => lk,
      E: () => vk,
      G: () => jk,
      K: () => uk,
      O: () => Uk,
      S: () => bk,
      V: () => Ok,
      W: () => xk,
      _: () => Kk,
      d: () => Jk,
      db: () => Hk,
      eb: () => Ek,
      f: () => pk,
      h: () => Ik,
      hb: () => Yk,
      i: () => gk,
      ib: () => qk,
      jb: () => Sk,
      l: () => nk,
      p: () => Mk,
      t: () => Dk,
      u: () => ek,
      w: () => ak,
      x: () => tk
    });
    var Qk = Gk(7872),
      hk = Gk(730),
      ck = Gk(6992);
    const xk = "/shader-packs",
      Hk = `${xk}/publish`,
      Jk = "/docs/shaders";

    function dk(kk) {
      return `${xk}/${encodeURIComponent(kk)}`
    }
    let Zk = null;

    function jk(kk) {
      Zk = {
        path: kk,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function Mk() {
      return Zk
    }

    function nk() {
      Zk = null
    }

    function ek(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const Xk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Uk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gk(kk, mk) {
      return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
    }

    function lk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function pk(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function qk(kk, mk) {
      const Gk = gk(kk, mk),
        Qk = kk => kk.filter((kk => kk !== mk));
      return {
        withFeatures: null === Gk ? [...kk.withFeatures, mk] : Qk(kk.withFeatures),
        withoutFeatures: "with" === Gk ? [...kk.withoutFeatures, mk] : Qk(kk.withoutFeatures)
      }
    }
    const Ck = "section",
      Rk = "sort",
      Pk = "filters",
      Lk = "q",
      ik = "banned",
      Ik = "popular",
      Tk = "strict";

    function vk(kk) {
      var mk, Gk, hk;
      const xk = kk.get(Ck),
        Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
        Jk = kk.get(ik);
      return {
        section: "favourites" === xk || "mine" === xk ? xk : "explore",
        sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
        withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
        withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
        searchQuery: (null === (hk = kk.get(Lk)) || void 0 === hk ? void 0 : hk.slice(0, Qk.T)) || null,
        pageNumber: (0, ck.c)(kk.get(ck.b)),
        banned: "only" === Jk ? "with" : "include" === Jk ? null : "without"
      }
    }

    function Sk(kk, mk) {
      var Gk;
      const Qk = wk(mk);
      (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), (0, ck.j)(kk, mk.pageNumber)
    }

    function uk(kk) {
      const mk = new URLSearchParams;
      return Sk(mk, {
        section: "explore",
        sort: Ik,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xk}?${mk.toString()}`
    }

    function Dk(kk) {
      return wk(kk) === Tk
    }

    function ak(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || wk(kk) !== Tk
    }

    function wk(kk) {
      return Xk.flatMap((mk => {
        const Gk = gk(kk, mk);
        return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
      })).join(",")
    }
    const Ek = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Yk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ok(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function Kk(kk, mk, Gk, hk) {
      const ck = [];
      kk.isBanned && ck.push({
        tone: "warning",
        text: hk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xk
      } = kk;
      if (null === kk.brokenError || xk && !xk.error || ck.push({
          tone: "warning",
          text: hk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== xk && void 0 !== xk && xk.error) ck.push({
        tone: "warning",
        text: hk(mk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Qk.o)(xk.error) ? null : xk.error
      });
      else if (xk) {
        const kk = null === xk.renderNotBefore ? 0 : xk.renderNotBefore - Gk,
          Qk = String(Math.ceil(kk / 6e4)),
          Hk = hk(mk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Qk
          });
        ck.push({
          tone: "info",
          text: Hk,
          detail: null
        })
      }
      return kk.listed || ck.push({
        tone: "info",
        text: hk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ck
    }

    function bk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function tk(kk, mk, Gk) {
      return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
    }
  },
  10306: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(39);

    function ck(kk, mk) {
      var Gk;
      const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
      return [ck, mk => {
        hk.j.setItem(kk, mk), xk(mk)
      }]
    }
  },
  7872: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => hk,
      E: () => Rk,
      H: () => ck,
      K: () => Hk,
      O: () => xk,
      Q: () => Qk,
      S: () => Mk,
      T: () => Zk,
      X: () => Ck,
      Y: () => jk,
      _: () => dk,
      e: () => Xk,
      f: () => gk,
      h: () => Uk,
      l: () => nk,
      o: () => qk,
      r: () => ek,
      s: () => Pk,
      w: () => Jk
    });
    const Qk = ["forest", "desert", "water", "night", "cave"];
    const hk = {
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
      ck = ["popular", "updated", "newest"],
      xk = 3,
      Hk = 32,
      Jk = 300;

    function dk(kk, mk) {
      return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zk = 64,
      jk = 512,
      Mk = 18e5;

    function nk(kk) {
      const mk = kk,
        Gk = null === mk || void 0 === mk ? void 0 : mk.files;
      return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof Gk && null !== Gk && Object.values(Gk).every((kk => "string" === typeof kk))
    }

    function ek(kk, mk) {
      return {
        apiVersion: mk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === mk.keepCircleShadows
      }
    }
    const Xk = "Bloxdhub",
      Uk = "https://bloxdhub.com/shaders";

    function gk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const lk = "Screenshot generation failed.",
      pk = "Its screenshots couldn't be generated:";

    function qk(kk) {
      var mk;
      return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
    }

    function Ck(kk, mk) {
      return `shaderPacks/${kk}/${mk}.json`
    }

    function Rk(kk, mk, Gk, Qk) {
      return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
    }

    function Pk(kk, mk, Gk, Qk) {
      return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);