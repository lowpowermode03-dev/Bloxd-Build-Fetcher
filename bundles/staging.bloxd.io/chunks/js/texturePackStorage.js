export const id = 80;
export const ids = [80];
export const modules = {
  40314: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      announceStoredTexturePack: () => mD.d,
      takeOneShotTexturePack: () => cD.k
    });
    var cD = aD(40319),
      mD = aD(40323)
  },
  40323: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      f: () => kD
    });
    var cD = aD(6942);

    function mD() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ED = new BroadcastChannel(cD.i);
        ED.postMessage({
          stored: DD
        }), ED.close()
      } catch {
        return null
      }
      return DD
    }

    function kD(DD) {
      const ED = "object" === typeof DD && null !== DD ? DD.stored : null;
      return "string" === typeof ED ? ED : null
    }
  },
  40319: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => mD,
      k: () => kD
    });
    var cD = aD(6942);
    async function mD(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const kD = TD(await DD.getItem(cD.g, ED));
      if (null === kD || mD()) return null;
      const vD = await DD.getItem(cD.h, ED);
      return mD() ? null : (await async function(DD) {
        await Promise.all([DD.removeItem(cD.g), DD.removeItem(cD.h)])
      }(DD).catch(aD), {
        pack: kD,
        source: "string" === typeof vD ? vD : null
      })
    }

    function kD(DD) {
      return (0, cD.s)() ? Promise.resolve(null) : mD(DD, !1, (DD => {
        console.error("Error removing temporary texture pack: ", DD)
      }), cD.s)
    }

    function TD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const ED = DD.metaData;
      return "object" !== typeof ED || null === ED || "string" !== typeof ED.id ? null : DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);