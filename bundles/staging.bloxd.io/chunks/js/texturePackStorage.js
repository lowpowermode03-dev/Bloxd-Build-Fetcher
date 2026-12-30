export const id = 80;
export const ids = [80];
export const modules = {
  40271: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      announceStoredTexturePack: () => xm.d,
      takeOneShotTexturePack: () => dm.i
    });
    var dm = Um(40280),
      xm = Um(40289)
  },
  40289: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      f: () => Am
    });
    var dm = Um(6866);

    function xm() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Hm = new BroadcastChannel(dm.h);
        Hm.postMessage({
          stored: mm
        }), Hm.close()
      } catch {
        return null
      }
      return mm
    }

    function Am(mm) {
      const Hm = "object" === typeof mm && null !== mm ? mm.stored : null;
      return "string" === typeof Hm ? Hm : null
    }
  },
  40280: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => xm,
      i: () => Am
    });
    var dm = Um(6866);
    async function xm(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Am = Dm(await mm.getItem(dm.f, Hm));
      if (null === Am || xm()) return null;
      const Bm = await mm.getItem(dm.g, Hm);
      return xm() ? null : (await async function(mm) {
        await Promise.all([mm.removeItem(dm.f), mm.removeItem(dm.g)])
      }(mm).catch(Um), {
        pack: Am,
        source: "string" === typeof Bm ? Bm : null
      })
    }

    function Am(mm) {
      return (0, dm.o)() ? Promise.resolve(null) : xm(mm, !1, (mm => {
        console.error("Error removing temporary texture pack: ", mm)
      }), dm.o)
    }

    function Dm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const Hm = mm.metaData;
      return "object" !== typeof Hm || null === Hm || "string" !== typeof Hm.id ? null : mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);