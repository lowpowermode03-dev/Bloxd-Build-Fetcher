export const id = 78;
export const ids = [78];
export const modules = {
  39535: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      announceStoredTexturePack: () => VF.c,
      takeOneShotTexturePack: () => EF.j
    });
    var EF = yF(39541),
      VF = yF(39545)
  },
  39545: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => UF
    });
    var EF = yF(6263);

    function VF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const LF = new BroadcastChannel(EF.n);
        LF.postMessage({
          stored: FF
        }), LF.close()
      } catch {
        return null
      }
      return FF
    }

    function UF(FF) {
      const LF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof LF ? LF : null
    }
  },
  39541: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      g: () => VF,
      j: () => UF
    });
    var EF = yF(6263);
    async function VF(FF, LF, yF) {
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const UF = ZF(await FF.getItem(EF.h, LF));
      if (null === UF || VF()) return null;
      const pF = await FF.getItem(EF.l, LF);
      return VF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(EF.h), FF.removeItem(EF.l)])
      }(FF).catch(yF), {
        pack: UF,
        source: "string" === typeof pF ? pF : null
      })
    }

    function UF(FF) {
      return (0, EF.y)() ? Promise.resolve(null) : VF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), EF.y)
    }

    function ZF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const LF = FF.metaData;
      return "object" !== typeof LF || null === LF || "string" !== typeof LF.id ? null : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);