export const id = 87;
export const ids = [87];
export const modules = {
  8378: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei.h,
      e: () => Ri,
      i: () => ei.p
    });
    var ei = Ui(8383);
    const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
      strict: ii,
      program: ui
    })))))
  },
  42247: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      evaluateInGameUi: () => Ri
    });
    const ei = [() => Ui(42249)];
    async function Ri(ii) {
      for (const Ui of ei) await ii(), Ui();
      await ii();
      const ui = Ui(42255).e;
      return await ii(), {
        InGameUi: ui,
        LobbyLeaderboard: Ui(42676).c,
        JoinWaitPrewarm: Ui(42697).d
      }
    }
  },
  8383: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Pi,
      c: () => li,
      e: () => mi,
      h: () => ei,
      j: () => Xi,
      n: () => Si,
      p: () => Ri,
      s: () => Wi,
      w: () => Ii,
      z: () => vi
    });
    const ei = 5;

    function Ri(ii) {
      return ii === ei
    }

    function Wi(ii) {
      return [...ii.features]
    }
    const mi = 262144,
      li = 256,
      Gi = 256;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
      const ui = [];
      for (const [Ui, ei] of Object.entries(ii)) {
        if ("string" !== typeof ei) return `${Ui} isn't text.`;
        ui.push({
          path: Ui,
          source: ei
        })
      }
      return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
        function(ii) {
          if (0 === ii.length) return "The pack has no .wgsl files.";
          if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
          const ui = new Set;
          for (const {
              path: Ui
            }
            of ii) {
            const ii = Di(Ui);
            if (null !== ii) return ii;
            if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
            ui.add(Ui)
          }
          return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
        }(ui) ?? ui
    }

    function vi(ii) {
      const ui = {};
      for (const Ui of ii) ui[Ui.path] = Ui.source;
      return ui
    }

    function Si(ii, ui) {
      return ii < ui ? -1 : ii > ui ? 1 : 0
    }

    function Pi(ii) {
      const ui = new TextEncoder;
      let Ui = 0;
      for (const {
          source: ei
        }
        of ii) Ui += ui.encode(ei).byteLength;
      return Ui
    }

    function Di(ii) {
      if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
      if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
      if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
      return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
    }
    const Zi = /^(.*)\[rot\[([1-4])$/;

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const ei = new Map;
      ui.forEach(((ii, ui) => {
        let {
          numAnimStates: Ui,
          animStartIdx: Ri
        } = ii;
        for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
      }));
      const Ri = Object.entries(ii),
        Wi = new Map;
      for (const [Xi, Qi] of Ri) {
        const ii = Zi.exec(Xi);
        "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
      }
      const mi = ii => {
          const ui = Zi.exec(ii);
          return ui && Wi.has(ui[1]) ? {
            root: ui[1],
            rotation: Number(ui[2]) - 1
          } : null
        },
        li = new Set(Ri.map((ii => {
          let [ui] = ii;
          return mi(ui)?.root ?? ui
        }))),
        Gi = (ii, Ui) => {
          const ei = ii.replace(/_?0$/, "");
          return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
        },
        Ii = new Map;
      for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
      const vi = Ri.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return Math.max(ii, Ui + 1)
        }), 0),
        Si = Array.from({
          length: vi
        }, ((ii, ui) => ({
          id: ui + 1,
          rotation: 0
        }))),
        Pi = new Map,
        Di = new Map;
      for (const [Zi, Xi] of Ri) {
        const ii = mi(Zi),
          ui = ei.get(Xi);
        if (void 0 !== ui) {
          const Ui = Ii.get(ui);
          Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "frame"
          }), ii && !Di.has(ii.root) && Di.set(ii.root, {
            name: ii.root,
            texture: Ui,
            kind: "frame"
          });
          continue
        }
        const Ui = Ii.get(Xi),
          Ri = ii?.root ?? Zi;
        if (Ui !== Ri && Di.set(Ri, {
            name: Ri,
            texture: Ui,
            kind: "frame"
          }), ii) {
          const ui = Wi.get(ii.root);
          Si[Xi] = {
            id: ui,
            rotation: ii.rotation
          }, Pi.set(Ui, ui), Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "rotation"
          })
        } else Pi.set(Ui, Xi + 1)
      }
      for (const Zi of Pi.keys()) Di.delete(Zi);
      for (const [Zi, Xi] of Ui) {
        const ii = Pi.get(Xi);
        void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
      }
      return {
        named: [...Pi].sort(((ii, ui) => {
          let [Ui] = ii, [ei] = ui;
          return Ui < ei ? -1 : Ui > ei ? 1 : 0
        })).map((ii => {
          let [ui, Ui] = ii;
          return {
            name: ui,
            id: Ui
          }
        })),
        aliases: [...Di.values()],
        layers: Si
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);