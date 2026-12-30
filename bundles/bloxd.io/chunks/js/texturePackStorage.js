export const id = 80;
export const ids = [80];
export const modules = {
  40044: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      announceStoredTexturePack: () => aK.b,
      takeOneShotTexturePack: () => pK.g
    });
    var pK = iK(40052),
      aK = iK(40057)
  },
  40057: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => AK
    });
    var pK = iK(6891);

    function aK() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const KK = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const wK = new BroadcastChannel(pK.n);
        wK.postMessage({
          stored: KK
        }), wK.close()
      } catch {
        return null
      }
      return KK
    }

    function AK(KK) {
      const wK = "object" === typeof KK && null !== KK ? KK.stored : null;
      return "string" === typeof wK ? wK : null
    }
  },
  40052: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => aK,
      g: () => AK
    });
    var pK = iK(6891);
    async function aK(KK, wK, iK) {
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const AK = XK(await KK.getItem(pK.h, wK));
      if (null === AK || aK()) return null;
      const VK = await KK.getItem(pK.k, wK);
      return aK() ? null : (await async function(KK) {
        await Promise.all([KK.removeItem(pK.h), KK.removeItem(pK.k)])
      }(KK).catch(iK), {
        pack: AK,
        source: "string" === typeof VK ? VK : null
      })
    }

    function AK(KK) {
      return (0, pK.w)() ? Promise.resolve(null) : aK(KK, !1, (KK => {
        console.error("Error removing temporary texture pack: ", KK)
      }), pK.w)
    }

    function XK(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const wK = KK.metaData;
      return "object" !== typeof wK || null === wK || "string" !== typeof wK.id ? null : KK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);