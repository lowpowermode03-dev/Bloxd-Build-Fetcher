export const id = 89;
export const ids = [89];
export const modules = {
  39244: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => nt,
      k: () => dt,
      o: () => Mt
    });
    var kt = Bt(69),
      St = Bt(5806),
      Nt = Bt(13),
      gt = Bt(2571),
      Lt = Bt(1745),
      Yt = Bt(1776),
      Dt = Bt(1895);

    function dt() {
      const [tt, rt] = (0, kt.useState)(Lt.E);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt((0, Lt.E)())
        };
        return tt(), (0, Yt.h)(tt)
      }), []), tt
    }

    function xt() {
      return null === (0, Lt.E)() && Nt.e.get("clientEscMenuOptions").showChat
    }

    function nt() {
      return (0, Nt.j)(["clientEscMenuOptions"]), dt(), xt()
    }

    function Ut(tt) {
      gt.gameBridge.send("setServerCookie", {
        key: St.e,
        value: String(tt)
      })
    }

    function Mt() {
      const tt = !nt();
      (0, kt.useEffect)((() => {
        Ut(tt)
      }), [tt]), (0, Dt.e)("gameConnectionResumed", (() => {
        Ut(tt)
      }))
    }
  },
  42299: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => gt,
      i: () => Yt,
      l: () => Dt
    });
    let kt = 0;
    const St = new Set;

    function Nt() {
      for (const tt of [...St]) tt()
    }

    function gt(tt) {
      let rt = !0;
      kt++, 1 === kt && Nt();
      const Bt = () => {
        rt && (rt = !1, null === tt || void 0 === tt || tt.removeEventListener("abort", Bt), kt--, 0 === kt && Nt())
      };
      return null !== tt && void 0 !== tt && tt.aborted ? Bt() : null === tt || void 0 === tt || tt.addEventListener("abort", Bt, {
        once: !0
      }), Bt
    }

    function Lt(tt, rt) {
      const Bt = gt(rt);
      return tt.then(Bt, Bt), tt
    }

    function Yt() {
      return kt > 0
    }

    function Dt(tt) {
      return St.add(tt), () => {
        St.delete(tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);