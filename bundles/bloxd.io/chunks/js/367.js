export const id = 367;
export const ids = [367];
export const modules = {
  55068: (II, LI, eI) => {
    eI.d(LI, {
      ensureLocalBloxdTypes: () => BI
    });
    var AI = eI(7643),
      XI = eI(54748),
      aI = eI(54741),
      KI = eI(42534),
      SI = eI(42546),
      fI = eI(42551);
    const GI = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function uI(II) {
      return II.replace(/^\//, "")
    }

    function yI(II) {
      return uI((0, SI.r)(II.name, "")).replace(/\/$/, "")
    }

    function TI(II) {
      return II.typesVfsPath.slice(II.typesVfsPath.lastIndexOf("/") + 1)
    }

    function HI(II) {
      return JSON.stringify({
        name: II.specifier,
        types: TI(II)
      }, null, "\t") + "\n"
    }
    async function vI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const eI = [];
      for await (const [AI, XI] of II.entries()) {
        const II = LI ? `${LI}/${AI}` : AI;
        "directory" !== XI.kind ? eI.push(II) : eI.push(...await vI(XI, II))
      }
      return eI
    }
    async function cI(II, LI, eI) {
      const AI = yI(LI),
        XI = await (0, fI.g)(II, AI);
      if (!XI) return;
      const aI = new Set([TI(LI), "package.json"]);
      if (eI)
        for (const fI of Object.keys(LI.files)) aI.add(fI);
      const KI = await vI(XI),
        SI = new Set;
      for (const yI of KI) {
        if (aI.has(yI)) continue;
        await (0, fI.w)(II, `${AI}/${yI}`);
        const LI = yI.split("/");
        for (let II = 1; II < LI.length; II++) SI.add(LI.slice(0, II).join("/"))
      }
      const GI = [...SI].sort(((II, LI) => LI.split("/").length - II.split("/").length));
      for (const yI of GI) try {
        await (0, fI.w)(II, `${AI}/${yI}`)
      } catch (uI) {
        if (uI instanceof DOMException && "InvalidModificationError" === uI.name) continue;
        throw uI
      }
    }

    function JI(II) {
      const LI = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const AI of Object.values(KI.e)) LI[AI.specifier] = [`.${AI.typesVfsPath}`];
      const eI = [];
      for (const AI of II)
        for (const II of Object.keys(AI.files)) eI.push(uI((0, SI.r)(AI.name, II)));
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
          paths: LI
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...eI]
      }, null, "\t") + "\n"
    }
    async function BI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const eI = new Set(LI.map((II => II.name))),
        TI = Object.values(KI.e).flatMap((LI => {
          const AI = uI(LI.typesVfsPath),
            XI = `${yI(LI)}/package.json`;
          return [...eI.has(LI.name) ? Object.entries(LI.files).map((eI => {
            let [AI, XI] = eI;
            return (0, fI.E)(II, uI((0, SI.r)(LI.name, AI)), XI)
          })) : [], (0, fI.E)(II, AI, LI.types), (0, fI.E)(II, XI, HI(LI))]
        }));
      await Promise.all([(0, fI.E)(II, "node_modules/@bloxd/index.d.ts", AI.default), (0, fI.E)(II, "node_modules/@bloxd/globals.d.ts", aI.c), (0, fI.E)(II, "node_modules/@bloxd/lib.d.ts", XI.e), (0, fI.E)(II, "node_modules/@bloxd/package.json", GI), (0, fI.E)(II, "tsconfig.json", JI(LI)), ...TI]), await Promise.all(Object.values(KI.e).map((LI => cI(II, LI, eI.has(LI.name)))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);