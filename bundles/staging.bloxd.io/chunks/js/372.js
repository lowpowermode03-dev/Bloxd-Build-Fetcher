export const id = 372;
export const ids = [372];
export const modules = {
  55766: (mm, Hm, Um) => {
    Um.d(Hm, {
      ensureLocalBloxdTypes: () => Im
    });
    var dm = Um(8532),
      xm = Um(55447),
      Am = Um(55441),
      Dm = Um(43302),
      Bm = Um(43312),
      Pm = Um(43327);
    const Lm = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Fm(mm) {
      return mm.replace(/^\//, "")
    }

    function hm(mm) {
      return Fm((0, Bm.x)(mm.name, "")).replace(/\/$/, "")
    }

    function bm(mm) {
      return mm.typesVfsPath.slice(mm.typesVfsPath.lastIndexOf("/") + 1)
    }

    function am(mm) {
      return JSON.stringify({
        name: mm.specifier,
        types: bm(mm)
      }, null, "\t") + "\n"
    }
    async function km(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Um = [];
      for await (const [dm, xm] of mm.entries()) {
        const mm = Hm ? `${Hm}/${dm}` : dm;
        "directory" !== xm.kind ? Um.push(mm) : Um.push(...await km(xm, mm))
      }
      return Um
    }
    async function Rm(mm, Hm, Um) {
      const dm = hm(Hm),
        xm = await (0, Pm.p)(mm, dm);
      if (!xm) return;
      const Am = new Set([bm(Hm), "package.json"]);
      if (Um)
        for (const Pm of Object.keys(Hm.files)) Am.add(Pm);
      const Dm = await km(xm),
        Bm = new Set;
      for (const hm of Dm) {
        if (Am.has(hm)) continue;
        await (0, Pm.G)(mm, `${dm}/${hm}`);
        const Hm = hm.split("/");
        for (let mm = 1; mm < Hm.length; mm++) Bm.add(Hm.slice(0, mm).join("/"))
      }
      const Lm = [...Bm].sort(((mm, Hm) => Hm.split("/").length - mm.split("/").length));
      for (const hm of Lm) try {
        await (0, Pm.G)(mm, `${dm}/${hm}`)
      } catch (Fm) {
        if (Fm instanceof DOMException && "InvalidModificationError" === Fm.name) continue;
        throw Fm
      }
    }

    function lm(mm) {
      const Hm = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const dm of Object.values(Dm.g)) Hm[dm.specifier] = [`.${dm.typesVfsPath}`];
      const Um = [];
      for (const dm of mm)
        for (const mm of Object.keys(dm.files)) Um.push(Fm((0, Bm.x)(dm.name, mm)));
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
          paths: Hm
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Um]
      }, null, "\t") + "\n"
    }
    async function Im(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Um = new Set(Hm.map((mm => mm.name))),
        bm = Object.values(Dm.g).flatMap((Hm => {
          const dm = Fm(Hm.typesVfsPath),
            xm = `${hm(Hm)}/package.json`;
          return [...Um.has(Hm.name) ? Object.entries(Hm.files).map((Um => {
            let [dm, xm] = Um;
            return (0, Pm.N)(mm, Fm((0, Bm.x)(Hm.name, dm)), xm)
          })) : [], (0, Pm.N)(mm, dm, Hm.types), (0, Pm.N)(mm, xm, am(Hm))]
        }));
      await Promise.all([(0, Pm.N)(mm, "node_modules/@bloxd/index.d.ts", dm.default), (0, Pm.N)(mm, "node_modules/@bloxd/globals.d.ts", Am.d), (0, Pm.N)(mm, "node_modules/@bloxd/lib.d.ts", xm.e), (0, Pm.N)(mm, "node_modules/@bloxd/package.json", Lm), (0, Pm.N)(mm, "tsconfig.json", lm(Hm)), ...bm]), await Promise.all(Object.values(Dm.g).map((Hm => Rm(mm, Hm, Um.has(Hm.name)))))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);