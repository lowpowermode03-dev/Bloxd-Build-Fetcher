export const id = 80;
export const ids = [80];
export const modules = {
  39987: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      announceStoredTexturePack: () => Xm.e,
      takeOneShotTexturePack: () => am.j
    });
    var am = Qm(39993),
      Xm = Qm(39995)
  },
  39995: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      g: () => Om
    });
    var am = Qm(6928);

    function Xm() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const xm = new BroadcastChannel(am.i);
        xm.postMessage({
          stored: mm
        }), xm.close()
      } catch {
        return null
      }
      return mm
    }

    function Om(mm) {
      const xm = "object" === typeof mm && null !== mm ? mm.stored : null;
      return "string" === typeof xm ? xm : null
    }
  },
  39993: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      g: () => Xm,
      j: () => Om
    });
    var am = Qm(6928);
    async function Xm(mm, xm, Qm) {
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Om = nm(await mm.getItem(am.d, xm));
      if (null === Om || Xm()) return null;
      const gm = await mm.getItem(am.f, xm);
      return Xm() ? null : (await async function(mm) {
        await Promise.all([mm.removeItem(am.d), mm.removeItem(am.f)])
      }(mm).catch(Qm), {
        pack: Om,
        source: "string" === typeof gm ? gm : null
      })
    }

    function Om(mm) {
      return (0, am.q)() ? Promise.resolve(null) : Xm(mm, !1, (mm => {
        console.error("Error removing temporary texture pack: ", mm)
      }), am.q)
    }

    function nm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const xm = mm.metaData;
      return "object" !== typeof xm || null === xm || "string" !== typeof xm.id ? null : mm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);