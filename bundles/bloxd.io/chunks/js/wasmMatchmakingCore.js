export const id = 88;
export const ids = [88];
export const modules = {
  39076: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      g: () => TI,
      i: () => uI,
      j: () => vI
    });
    var AI = eI(73),
      XI = eI(5506),
      aI = eI(26),
      KI = eI(2532),
      SI = eI(1702),
      fI = eI(1733),
      GI = eI(1840);

    function uI() {
      const [II, LI] = (0, AI.useState)(SI.y);
      return (0, AI.useEffect)((() => {
        const II = () => {
          LI((0, SI.y)())
        };
        return II(), (0, fI.g)(II)
      }), []), II
    }

    function yI() {
      return null === (0, SI.y)() && aI.e.get("clientEscMenuOptions").showChat
    }

    function TI() {
      return (0, aI.n)(["clientEscMenuOptions"]), uI(), yI()
    }

    function HI(II) {
      KI.gameBridge.send("setServerCookie", {
        key: XI.e,
        value: String(II)
      })
    }

    function vI() {
      const II = !TI();
      (0, AI.useEffect)((() => {
        HI(II)
      }), [II]), (0, GI.i)("gameConnectionResumed", (() => {
        HI(II)
      }))
    }
  },
  42099: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => KI,
      j: () => fI,
      m: () => GI
    });
    let AI = 0;
    const XI = new Set;

    function aI() {
      for (const II of [...XI]) II()
    }

    function KI(II) {
      let LI = !0;
      AI++, 1 === AI && aI();
      const eI = () => {
        LI && (LI = !1, null === II || void 0 === II || II.removeEventListener("abort", eI), AI--, 0 === AI && aI())
      };
      return null !== II && void 0 !== II && II.aborted ? eI() : null === II || void 0 === II || II.addEventListener("abort", eI, {
        once: !0
      }), eI
    }

    function SI(II, LI) {
      const eI = KI(LI);
      return II.then(eI, eI), II
    }

    function fI() {
      return AI > 0
    }

    function GI(II) {
      return XI.add(II), () => {
        XI.delete(II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);