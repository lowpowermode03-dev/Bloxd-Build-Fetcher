export const id = 376;
export const ids = [376];
export const modules = {
  55742: (CC, FC, zC) => {
    zC.d(FC, {
      ensureLocalBloxdTypes: () => JC
    });
    var IC = zC(8674),
      wC = zC(55422),
      cC = zC(55418),
      gC = zC(43261),
      yC = zC(43269),
      kC = zC(43282);
    const GC = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function vC(CC) {
      return CC.replace(/^\//, "")
    }

    function pC(CC) {
      return vC((0, yC.u)(CC.name, "")).replace(/\/$/, "")
    }

    function nC(CC) {
      return CC.typesVfsPath.slice(CC.typesVfsPath.lastIndexOf("/") + 1)
    }

    function MC(CC) {
      return JSON.stringify({
        name: CC.specifier,
        types: nC(CC)
      }, null, "\t") + "\n"
    }
    async function NC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const zC = [];
      for await (const [IC, wC] of CC.entries()) {
        const CC = FC ? `${FC}/${IC}` : IC;
        "directory" !== wC.kind ? zC.push(CC) : zC.push(...await NC(wC, CC))
      }
      return zC
    }
    async function iC(CC, FC, zC) {
      const IC = pC(FC),
        wC = await (0, kC.l)(CC, IC);
      if (!wC) return;
      const cC = new Set([nC(FC), "package.json"]);
      if (zC)
        for (const kC of Object.keys(FC.files)) cC.add(kC);
      const gC = await NC(wC),
        yC = new Set;
      for (const pC of gC) {
        if (cC.has(pC)) continue;
        await (0, kC.F)(CC, `${IC}/${pC}`);
        const FC = pC.split("/");
        for (let CC = 1; CC < FC.length; CC++) yC.add(FC.slice(0, CC).join("/"))
      }
      const GC = [...yC].sort(((CC, FC) => FC.split("/").length - CC.split("/").length));
      for (const pC of GC) try {
        await (0, kC.F)(CC, `${IC}/${pC}`)
      } catch (vC) {
        if (vC instanceof DOMException && "InvalidModificationError" === vC.name) continue;
        throw vC
      }
    }

    function tC(CC) {
      const FC = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const IC of Object.values(gC.g)) FC[IC.specifier] = [`.${IC.typesVfsPath}`];
      const zC = [];
      for (const IC of CC)
        for (const CC of Object.keys(IC.files)) zC.push(vC((0, yC.u)(IC.name, CC)));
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
          paths: FC
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...zC]
      }, null, "\t") + "\n"
    }
    async function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const zC = new Set(FC.map((CC => CC.name))),
        nC = Object.values(gC.g).flatMap((FC => {
          const IC = vC(FC.typesVfsPath),
            wC = `${pC(FC)}/package.json`;
          return [...zC.has(FC.name) ? Object.entries(FC.files).map((zC => {
            let [IC, wC] = zC;
            return (0, kC.N)(CC, vC((0, yC.u)(FC.name, IC)), wC)
          })) : [], (0, kC.N)(CC, IC, FC.types), (0, kC.N)(CC, wC, MC(FC))]
        }));
      await Promise.all([(0, kC.N)(CC, "node_modules/@bloxd/index.d.ts", IC.default), (0, kC.N)(CC, "node_modules/@bloxd/globals.d.ts", cC.e), (0, kC.N)(CC, "node_modules/@bloxd/lib.d.ts", wC.c), (0, kC.N)(CC, "node_modules/@bloxd/package.json", GC), (0, kC.N)(CC, "tsconfig.json", tC(FC)), ...nC]), await Promise.all(Object.values(gC.g).map((FC => iC(CC, FC, zC.has(FC.name)))))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);