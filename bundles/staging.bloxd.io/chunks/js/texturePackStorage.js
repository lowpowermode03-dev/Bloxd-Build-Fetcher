export const id = 78;
export const ids = [78];
export const modules = {
  39405: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      announceStoredTexturePack: () => XI.c,
      takeOneShotTexturePack: () => AI.h
    });
    var AI = eI(39408),
      XI = eI(39417)
  },
  39417: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => aI
    });
    var AI = eI(6093);

    function XI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const LI = new BroadcastChannel(AI.k);
        LI.postMessage({
          stored: II
        }), LI.close()
      } catch {
        return null
      }
      return II
    }

    function aI(II) {
      const LI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof LI ? LI : null
    }
  },
  39408: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => XI,
      h: () => aI
    });
    var AI = eI(6093);
    async function XI(II, LI, eI) {
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const aI = KI(await II.getItem(AI.e, LI));
      if (null === aI || XI()) return null;
      const SI = await II.getItem(AI.g, LI);
      return XI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(AI.e), II.removeItem(AI.g)])
      }(II).catch(eI), {
        pack: aI,
        source: "string" === typeof SI ? SI : null
      })
    }

    function aI(II) {
      return (0, AI.r)() ? Promise.resolve(null) : XI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), AI.r)
    }

    function KI(II) {
      if ("object" !== typeof II || null === II) return null;
      const LI = II.metaData;
      return "object" !== typeof LI || null === LI || "string" !== typeof LI.id ? null : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);