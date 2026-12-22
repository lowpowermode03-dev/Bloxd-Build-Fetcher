export const id = 78;
export const ids = [78];
export const modules = {
  39365: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      announceStoredTexturePack: () => hk.c,
      takeOneShotTexturePack: () => Qk.i
    });
    var Qk = Gk(39367),
      hk = Gk(39375)
  },
  39375: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      e: () => ck
    });
    var Qk = Gk(6264);

    function hk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const mk = new BroadcastChannel(Qk.m);
        mk.postMessage({
          stored: kk
        }), mk.close()
      } catch {
        return null
      }
      return kk
    }

    function ck(kk) {
      const mk = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof mk ? mk : null
    }
  },
  39367: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => hk,
      i: () => ck
    });
    var Qk = Gk(6264);
    async function hk(kk, mk, Gk) {
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ck = xk(await kk.getItem(Qk.g, mk));
      if (null === ck || hk()) return null;
      const Hk = await kk.getItem(Qk.k, mk);
      return hk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(Qk.g), kk.removeItem(Qk.k)])
      }(kk).catch(Gk), {
        pack: ck,
        source: "string" === typeof Hk ? Hk : null
      })
    }

    function ck(kk) {
      return (0, Qk.s)() ? Promise.resolve(null) : hk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), Qk.s)
    }

    function xk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const mk = kk.metaData;
      return "object" !== typeof mk || null === mk || "string" !== typeof mk.id ? null : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);