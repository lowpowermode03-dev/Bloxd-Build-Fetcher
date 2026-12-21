export const id = 78;
export const ids = [78];
export const modules = {
  39089: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      announceStoredTexturePack: () => OE.e,
      takeOneShotTexturePack: () => uE.g
    });
    var uE = XE(39092),
      OE = XE(39099)
  },
  39099: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      h: () => pE
    });
    var uE = XE(6316);

    function OE() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const EE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const mE = new BroadcastChannel(uE.h);
        mE.postMessage({
          stored: EE
        }), mE.close()
      } catch {
        return null
      }
      return EE
    }

    function pE(EE) {
      const mE = "object" === typeof EE && null !== EE ? EE.stored : null;
      return "string" === typeof mE ? mE : null
    }
  },
  39092: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      f: () => OE,
      g: () => pE
    });
    var uE = XE(6316);
    async function OE(EE, mE, XE) {
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const pE = lE(await EE.getItem(uE.e, mE));
      if (null === pE || OE()) return null;
      const UE = await EE.getItem(uE.g, mE);
      return OE() ? null : (await async function(EE) {
        await Promise.all([EE.removeItem(uE.e), EE.removeItem(uE.g)])
      }(EE).catch(XE), {
        pack: pE,
        source: "string" === typeof UE ? UE : null
      })
    }

    function pE(EE) {
      return (0, uE.n)() ? Promise.resolve(null) : OE(EE, !1, (EE => {
        console.error("Error removing temporary texture pack: ", EE)
      }), uE.n)
    }

    function lE(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const mE = EE.metaData;
      return "object" !== typeof mE || null === mE || "string" !== typeof mE.id ? null : EE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);