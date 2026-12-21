export const id = 88;
export const ids = [88];
export const modules = {
  38685: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      f: () => cE,
      h: () => CE,
      k: () => ME
    });
    var uE = XE(86),
      OE = XE(5584),
      pE = XE(25),
      lE = XE(2630),
      UE = XE(1806),
      DE = XE(1844),
      qE = XE(1979);

    function CE() {
      const [EE, mE] = (0, uE.useState)(UE.B);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE((0, UE.B)())
        };
        return EE(), (0, DE.f)(EE)
      }), []), EE
    }

    function IE() {
      return null === (0, UE.B)() && pE.e.get("clientEscMenuOptions").showChat
    }

    function cE() {
      return (0, pE.m)(["clientEscMenuOptions"]), CE(), IE()
    }

    function LE(EE) {
      lE.gameBridge.send("setServerCookie", {
        key: OE.b,
        value: String(EE)
      })
    }

    function ME() {
      const EE = !cE();
      (0, uE.useEffect)((() => {
        LE(EE)
      }), [EE]), (0, qE.c)("gameConnectionResumed", (() => {
        LE(EE)
      }))
    }
  },
  41708: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      c: () => lE,
      e: () => DE,
      f: () => qE
    });
    let uE = 0;
    const OE = new Set;

    function pE() {
      for (const EE of [...OE]) EE()
    }

    function lE(EE) {
      let mE = !0;
      uE++, 1 === uE && pE();
      const XE = () => {
        mE && (mE = !1, null === EE || void 0 === EE || EE.removeEventListener("abort", XE), uE--, 0 === uE && pE())
      };
      return null !== EE && void 0 !== EE && EE.aborted ? XE() : null === EE || void 0 === EE || EE.addEventListener("abort", XE, {
        once: !0
      }), XE
    }

    function UE(EE, mE) {
      const XE = lE(mE);
      return EE.then(XE, XE), EE
    }

    function DE() {
      return uE > 0
    }

    function qE(EE) {
      return OE.add(EE), () => {
        OE.delete(EE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);