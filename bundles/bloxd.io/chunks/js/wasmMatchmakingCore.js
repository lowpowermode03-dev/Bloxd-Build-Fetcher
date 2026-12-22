export const id = 88;
export const ids = [88];
export const modules = {
  39167: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      h: () => AF,
      k: () => NF,
      o: () => JF
    });
    var EF = yF(70),
      VF = yF(5628),
      UF = yF(15),
      ZF = yF(2639),
      pF = yF(1750),
      uF = yF(1780),
      HF = yF(1920);

    function NF() {
      const [FF, LF] = (0, EF.useState)(pF.A);
      return (0, EF.useEffect)((() => {
        const FF = () => {
          LF((0, pF.A)())
        };
        return FF(), (0, uF.h)(FF)
      }), []), FF
    }

    function rF() {
      return null === (0, pF.A)() && UF.b.get("clientEscMenuOptions").showChat
    }

    function AF() {
      return (0, UF.k)(["clientEscMenuOptions"]), NF(), rF()
    }

    function CF(FF) {
      ZF.gameBridge.send("setServerCookie", {
        key: VF.d,
        value: String(FF)
      })
    }

    function JF() {
      const FF = !AF();
      (0, EF.useEffect)((() => {
        CF(FF)
      }), [FF]), (0, HF.f)("gameConnectionResumed", (() => {
        CF(FF)
      }))
    }
  },
  42215: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      d: () => ZF,
      g: () => uF,
      h: () => HF
    });
    let EF = 0;
    const VF = new Set;

    function UF() {
      for (const FF of [...VF]) FF()
    }

    function ZF(FF) {
      let LF = !0;
      EF++, 1 === EF && UF();
      const yF = () => {
        LF && (LF = !1, null === FF || void 0 === FF || FF.removeEventListener("abort", yF), EF--, 0 === EF && UF())
      };
      return null !== FF && void 0 !== FF && FF.aborted ? yF() : null === FF || void 0 === FF || FF.addEventListener("abort", yF, {
        once: !0
      }), yF
    }

    function pF(FF, LF) {
      const yF = ZF(LF);
      return FF.then(yF, yF), FF
    }

    function uF() {
      return EF > 0
    }

    function HF(FF) {
      return VF.add(FF), () => {
        VF.delete(FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);