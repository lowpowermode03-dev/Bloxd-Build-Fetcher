export const id = 79;
export const ids = [79];
export const modules = {
  39584: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      announceStoredTexturePack: () => St.b,
      takeOneShotTexturePack: () => kt.j
    });
    var kt = Bt(39592),
      St = Bt(39597)
  },
  39597: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => Nt
    });
    var kt = Bt(6415);

    function St() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const rt = new BroadcastChannel(kt.n);
        rt.postMessage({
          stored: tt
        }), rt.close()
      } catch {
        return null
      }
      return tt
    }

    function Nt(tt) {
      const rt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof rt ? rt : null
    }
  },
  39592: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      f: () => St,
      j: () => Nt
    });
    var kt = Bt(6415);
    async function St(tt, rt, Bt) {
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Nt = gt(await tt.getItem(kt.h, rt));
      if (null === Nt || St()) return null;
      const Lt = await tt.getItem(kt.l, rt);
      return St() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(kt.h), tt.removeItem(kt.l)])
      }(tt).catch(Bt), {
        pack: Nt,
        source: "string" === typeof Lt ? Lt : null
      })
    }

    function Nt(tt) {
      return (0, kt.s)() ? Promise.resolve(null) : St(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), kt.s)
    }

    function gt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const rt = tt.metaData;
      return "object" !== typeof rt || null === rt || "string" !== typeof rt.id ? null : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);