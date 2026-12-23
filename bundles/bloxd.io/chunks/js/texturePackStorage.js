export const id = 78;
export const ids = [78];
export const modules = {
  39519: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      announceStoredTexturePack: () => iV.b,
      takeOneShotTexturePack: () => kV.g
    });
    var kV = FV(39525),
      iV = FV(39528)
  },
  39528: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => lV
    });
    var kV = FV(6291);

    function iV() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const GV = new BroadcastChannel(kV.k);
        GV.postMessage({
          stored: VV
        }), GV.close()
      } catch {
        return null
      }
      return VV
    }

    function lV(VV) {
      const GV = "object" === typeof VV && null !== VV ? VV.stored : null;
      return "string" === typeof GV ? GV : null
    }
  },
  39525: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => iV,
      g: () => lV
    });
    var kV = FV(6291);
    async function iV(VV, GV, FV) {
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const lV = fV(await VV.getItem(kV.f, GV));
      if (null === lV || iV()) return null;
      const KV = await VV.getItem(kV.i, GV);
      return iV() ? null : (await async function(VV) {
        await Promise.all([VV.removeItem(kV.f), VV.removeItem(kV.i)])
      }(VV).catch(FV), {
        pack: lV,
        source: "string" === typeof KV ? KV : null
      })
    }

    function lV(VV) {
      return (0, kV.s)() ? Promise.resolve(null) : iV(VV, !1, (VV => {
        console.error("Error removing temporary texture pack: ", VV)
      }), kV.s)
    }

    function fV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const GV = VV.metaData;
      return "object" !== typeof GV || null === GV || "string" !== typeof GV.id ? null : VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);