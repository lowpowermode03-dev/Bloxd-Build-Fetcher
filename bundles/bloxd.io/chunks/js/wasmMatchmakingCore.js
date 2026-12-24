export const id = 89;
export const ids = [89];
export const modules = {
  39181: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      g: () => Pi,
      i: () => vi,
      l: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(5934),
      Wi = Ui(22),
      mi = Ui(2616),
      li = Ui(1755),
      Gi = Ui(1796),
      Ii = Ui(1928);

    function vi() {
      const [ii, ui] = (0, ei.useState)(li.v);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui((0, li.v)())
        };
        return ii(), (0, Gi.g)(ii)
      }), []), ii
    }

    function Si() {
      return null === (0, li.v)() && Wi.c.get("clientEscMenuOptions").showChat
    }

    function Pi() {
      return (0, Wi.j)(["clientEscMenuOptions"]), vi(), Si()
    }

    function Di(ii) {
      mi.gameBridge.send("setServerCookie", {
        key: Ri.e,
        value: String(ii)
      })
    }

    function Zi() {
      const ii = !Pi();
      (0, ei.useEffect)((() => {
        Di(ii)
      }), [ii]), (0, Ii.h)("gameConnectionResumed", (() => {
        Di(ii)
      }))
    }
  },
  42217: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => mi,
      k: () => Gi,
      n: () => Ii
    });
    let ei = 0;
    const Ri = new Set;

    function Wi() {
      for (const ii of [...Ri]) ii()
    }

    function mi(ii) {
      let ui = !0;
      ei++, 1 === ei && Wi();
      const Ui = () => {
        ui && (ui = !1, null === ii || void 0 === ii || ii.removeEventListener("abort", Ui), ei--, 0 === ei && Wi())
      };
      return null !== ii && void 0 !== ii && ii.aborted ? Ui() : null === ii || void 0 === ii || ii.addEventListener("abort", Ui, {
        once: !0
      }), Ui
    }

    function li(ii, ui) {
      const Ui = mi(ui);
      return ii.then(Ui, Ui), ii
    }

    function Gi() {
      return ei > 0
    }

    function Ii(ii) {
      return Ri.add(ii), () => {
        Ri.delete(ii)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);