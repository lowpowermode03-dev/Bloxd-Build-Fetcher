export const id = 80;
export const ids = [80];
export const modules = {
  40580: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      announceStoredTexturePack: () => cU.e,
      takeOneShotTexturePack: () => EU.j
    });
    var EU = aU(40587),
      cU = aU(40591)
  },
  40591: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => XU
    });
    var EU = aU(7070);

    function cU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const pU = new BroadcastChannel(EU.p);
        pU.postMessage({
          stored: UU
        }), pU.close()
      } catch {
        return null
      }
      return UU
    }

    function XU(UU) {
      const pU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof pU ? pU : null
    }
  },
  40587: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      g: () => cU,
      j: () => dU
    });
    var EU = aU(7070);
    async function cU(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const dU = HU(await UU.getItem(EU.h, pU));
      if (null === dU || cU()) return null;
      const sU = await UU.getItem(EU.l, pU);
      return cU() ? null : (await XU(UU).catch(aU), {
        pack: dU,
        source: "string" === typeof sU ? sU : null
      })
    }
    async function XU(UU) {
      await Promise.all([UU.removeItem(EU.h), UU.removeItem(EU.l)])
    }

    function dU(UU) {
      return (0, EU.y)() ? Promise.resolve(null) : cU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), EU.y)
    }

    function HU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const pU = UU.metaData;
      return "object" !== typeof pU || null === pU || "string" !== typeof pU.id ? null : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);