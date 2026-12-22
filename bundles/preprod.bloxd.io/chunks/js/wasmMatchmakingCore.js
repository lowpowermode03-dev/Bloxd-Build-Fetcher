export const id = 88;
export const ids = [88];
export const modules = {
  39012: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk,
      f: () => Mk,
      g: () => Zk,
      i: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(5656),
      ck = Gk(19),
      xk = Gk(2579),
      Hk = Gk(1707),
      Jk = Gk(1754),
      dk = Gk(1905);

    function Zk() {
      const [kk, mk] = (0, Qk.useState)(Hk.E);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk((0, Hk.E)())
        };
        return kk(), (0, Jk.i)(kk)
      }), []), kk
    }

    function jk() {
      return null === (0, Hk.E)() && ck.b.get("clientEscMenuOptions").showChat
    }

    function Mk() {
      return (0, ck.o)(["clientEscMenuOptions"]), Zk(), jk()
    }

    function nk(kk) {
      xk.gameBridge.send("setServerCookie", {
        key: hk.c,
        value: String(kk)
      })
    }

    function ek() {
      const kk = !Mk();
      (0, Qk.useEffect)((() => {
        nk(kk)
      }), [kk]), (0, dk.h)("gameConnectionResumed", (() => {
        nk(kk)
      }))
    }
  },
  42091: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => xk,
      k: () => Jk,
      n: () => dk
    });
    let Qk = 0;
    const hk = new Set;

    function ck() {
      for (const kk of [...hk]) kk()
    }

    function xk(kk) {
      let mk = !0;
      Qk++, 1 === Qk && ck();
      const Gk = () => {
        mk && (mk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Gk), Qk--, 0 === Qk && ck())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Gk() : null === kk || void 0 === kk || kk.addEventListener("abort", Gk, {
        once: !0
      }), Gk
    }

    function Hk(kk, mk) {
      const Gk = xk(mk);
      return kk.then(Gk, Gk), kk
    }

    function Jk() {
      return Qk > 0
    }

    function dk(kk) {
      return hk.add(kk), () => {
        hk.delete(kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);