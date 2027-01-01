export const id = 80;
export const ids = [80];
export const modules = {
  40274: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      announceStoredTexturePack: () => wC.b,
      takeOneShotTexturePack: () => IC.h
    });
    var IC = zC(40276),
      wC = zC(40279)
  },
  40279: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      d: () => cC
    });
    var IC = zC(7072);

    function wC() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const FC = new BroadcastChannel(IC.i);
        FC.postMessage({
          stored: CC
        }), FC.close()
      } catch {
        return null
      }
      return CC
    }

    function cC(CC) {
      const FC = "object" === typeof CC && null !== CC ? CC.stored : null;
      return "string" === typeof FC ? FC : null
    }
  },
  40276: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => wC,
      h: () => gC
    });
    var IC = zC(7072);
    async function wC(CC, FC, zC) {
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const gC = yC(await CC.getItem(IC.g, FC));
      if (null === gC || wC()) return null;
      const kC = await CC.getItem(IC.h, FC);
      return wC() ? null : (await cC(CC).catch(zC), {
        pack: gC,
        source: "string" === typeof kC ? kC : null
      })
    }
    async function cC(CC) {
      await Promise.all([CC.removeItem(IC.g), CC.removeItem(IC.h)])
    }

    function gC(CC) {
      return (0, IC.n)() ? Promise.resolve(null) : wC(CC, !1, (CC => {
        console.error("Error removing temporary texture pack: ", CC)
      }), IC.n)
    }

    function yC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const FC = CC.metaData;
      return "object" !== typeof FC || null === FC || "string" !== typeof FC.id ? null : CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);