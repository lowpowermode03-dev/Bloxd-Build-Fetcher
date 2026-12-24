export const id = 368;
export const ids = [368];
export const modules = {
  55142: (ii, ui, Ui) => {
    Ui.d(ui, {
      ensureLocalBloxdTypes: () => zi
    });
    var ei = Ui(8074),
      Ri = Ui(54818),
      Wi = Ui(54814),
      mi = Ui(42491),
      li = Ui(42495),
      Gi = Ui(42504);
    const Ii = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function vi(ii) {
      return ii.replace(/^\//, "")
    }

    function Si(ii) {
      return vi((0, li.r)(ii.name, "")).replace(/\/$/, "")
    }

    function Pi(ii) {
      return ii.typesVfsPath.slice(ii.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Di(ii) {
      return JSON.stringify({
        name: ii.specifier,
        types: Pi(ii)
      }, null, "\t") + "\n"
    }
    async function Zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Ui = [];
      for await (const [ei, Ri] of ii.entries()) {
        const ii = ui ? `${ui}/${ei}` : ei;
        "directory" !== Ri.kind ? Ui.push(ii) : Ui.push(...await Zi(Ri, ii))
      }
      return Ui
    }
    async function Xi(ii, ui, Ui) {
      const ei = Si(ui),
        Ri = await (0, Gi.l)(ii, ei);
      if (!Ri) return;
      const Wi = new Set([Pi(ui), "package.json"]);
      if (Ui)
        for (const Gi of Object.keys(ui.files)) Wi.add(Gi);
      const mi = await Zi(Ri),
        li = new Set;
      for (const Si of mi) {
        if (Wi.has(Si)) continue;
        await (0, Gi.z)(ii, `${ei}/${Si}`);
        const ui = Si.split("/");
        for (let ii = 1; ii < ui.length; ii++) li.add(ui.slice(0, ii).join("/"))
      }
      const Ii = [...li].sort(((ii, ui) => ui.split("/").length - ii.split("/").length));
      for (const Si of Ii) try {
        await (0, Gi.z)(ii, `${ei}/${Si}`)
      } catch (vi) {
        if (vi instanceof DOMException && "InvalidModificationError" === vi.name) continue;
        throw vi
      }
    }

    function Qi(ii) {
      const ui = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const ei of Object.values(mi.g)) ui[ei.specifier] = [`.${ei.typesVfsPath}`];
      const Ui = [];
      for (const ei of ii)
        for (const ii of Object.keys(ei.files)) Ui.push(vi((0, li.r)(ei.name, ii)));
      return JSON.stringify({
        compilerOptions: {
          allowJs: !0,
          checkJs: !1,
          strict: !1,
          module: "ESNext",
          moduleResolution: "bundler",
          target: "ES2015",
          noEmit: !0,
          noLib: !0,
          skipLibCheck: !0,
          baseUrl: ".",
          paths: ui
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Ui]
      }, null, "\t") + "\n"
    }
    async function zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Ui = new Set(ui.map((ii => ii.name))),
        Pi = Object.values(mi.g).flatMap((ui => {
          const ei = vi(ui.typesVfsPath),
            Ri = `${Si(ui)}/package.json`;
          return [...Ui.has(ui.name) ? Object.entries(ui.files).map((Ui => {
            let [ei, Ri] = Ui;
            return (0, Gi.F)(ii, vi((0, li.r)(ui.name, ei)), Ri)
          })) : [], (0, Gi.F)(ii, ei, ui.types), (0, Gi.F)(ii, Ri, Di(ui))]
        }));
      await Promise.all([(0, Gi.F)(ii, "node_modules/@bloxd/index.d.ts", ei.default), (0, Gi.F)(ii, "node_modules/@bloxd/globals.d.ts", Wi.d), (0, Gi.F)(ii, "node_modules/@bloxd/lib.d.ts", Ri.c), (0, Gi.F)(ii, "node_modules/@bloxd/package.json", Ii), (0, Gi.F)(ii, "tsconfig.json", Qi(ui)), ...Pi]), await Promise.all(Object.values(mi.g).map((ui => Xi(ii, ui, Ui.has(ui.name)))))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);