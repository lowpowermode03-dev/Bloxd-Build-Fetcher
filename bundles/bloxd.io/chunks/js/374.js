export const id = 374;
export const ids = [374];
export const modules = {
  55482: (mm, xm, Qm) => {
    Qm.d(xm, {
      ensureLocalBloxdTypes: () => um
    });
    var am = Qm(8491),
      Xm = Qm(55154),
      Om = Qm(55150),
      nm = Qm(42927),
      gm = Qm(42942),
      Ym = Qm(42955);
    const cm = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Km(mm) {
      return mm.replace(/^\//, "")
    }

    function ym(mm) {
      return Km((0, gm.t)(mm.name, "")).replace(/\/$/, "")
    }

    function em(mm) {
      return mm.typesVfsPath.slice(mm.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Fm(mm) {
      return JSON.stringify({
        name: mm.specifier,
        types: em(mm)
      }, null, "\t") + "\n"
    }
    async function bm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Qm = [];
      for await (const [am, Xm] of mm.entries()) {
        const mm = xm ? `${xm}/${am}` : am;
        "directory" !== Xm.kind ? Qm.push(mm) : Qm.push(...await bm(Xm, mm))
      }
      return Qm
    }
    async function Vm(mm, xm, Qm) {
      const am = ym(xm),
        Xm = await (0, Ym.j)(mm, am);
      if (!Xm) return;
      const Om = new Set([em(xm), "package.json"]);
      if (Qm)
        for (const Ym of Object.keys(xm.files)) Om.add(Ym);
      const nm = await bm(Xm),
        gm = new Set;
      for (const ym of nm) {
        if (Om.has(ym)) continue;
        await (0, Ym.w)(mm, `${am}/${ym}`);
        const xm = ym.split("/");
        for (let mm = 1; mm < xm.length; mm++) gm.add(xm.slice(0, mm).join("/"))
      }
      const cm = [...gm].sort(((mm, xm) => xm.split("/").length - mm.split("/").length));
      for (const ym of cm) try {
        await (0, Ym.w)(mm, `${am}/${ym}`)
      } catch (Km) {
        if (Km instanceof DOMException && "InvalidModificationError" === Km.name) continue;
        throw Km
      }
    }

    function Dm(mm) {
      const xm = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const am of Object.values(nm.e)) xm[am.specifier] = [`.${am.typesVfsPath}`];
      const Qm = [];
      for (const am of mm)
        for (const mm of Object.keys(am.files)) Qm.push(Km((0, gm.t)(am.name, mm)));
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
          paths: xm
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Qm]
      }, null, "\t") + "\n"
    }
    async function um(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Qm = new Set(xm.map((mm => mm.name))),
        em = Object.values(nm.e).flatMap((xm => {
          const am = Km(xm.typesVfsPath),
            Xm = `${ym(xm)}/package.json`;
          return [...Qm.has(xm.name) ? Object.entries(xm.files).map((Qm => {
            let [am, Xm] = Qm;
            return (0, Ym.C)(mm, Km((0, gm.t)(xm.name, am)), Xm)
          })) : [], (0, Ym.C)(mm, am, xm.types), (0, Ym.C)(mm, Xm, Fm(xm))]
        }));
      await Promise.all([(0, Ym.C)(mm, "node_modules/@bloxd/index.d.ts", am.default), (0, Ym.C)(mm, "node_modules/@bloxd/globals.d.ts", Om.e), (0, Ym.C)(mm, "node_modules/@bloxd/lib.d.ts", Xm.c), (0, Ym.C)(mm, "node_modules/@bloxd/package.json", cm), (0, Ym.C)(mm, "tsconfig.json", Dm(xm)), ...em]), await Promise.all(Object.values(nm.e).map((xm => Vm(mm, xm, Qm.has(xm.name)))))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);