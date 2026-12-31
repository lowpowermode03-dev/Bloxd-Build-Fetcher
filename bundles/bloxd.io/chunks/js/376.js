export const id = 376;
export const ids = [376];
export const modules = {
  56158: (UU, pU, aU) => {
    aU.d(pU, {
      ensureLocalBloxdTypes: () => bU
    });
    var EU = aU(8649),
      cU = aU(55786),
      XU = aU(55780),
      dU = aU(43523),
      HU = aU(43535),
      sU = aU(43543);
    const hU = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function DU(UU) {
      return UU.replace(/^\//, "")
    }

    function vU(UU) {
      return DU((0, HU.v)(UU.name, "")).replace(/\/$/, "")
    }

    function AU(UU) {
      return UU.typesVfsPath.slice(UU.typesVfsPath.lastIndexOf("/") + 1)
    }

    function nU(UU) {
      return JSON.stringify({
        name: UU.specifier,
        types: AU(UU)
      }, null, "\t") + "\n"
    }
    async function MU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const aU = [];
      for await (const [EU, cU] of UU.entries()) {
        const UU = pU ? `${pU}/${EU}` : EU;
        "directory" !== cU.kind ? aU.push(UU) : aU.push(...await MU(cU, UU))
      }
      return aU
    }
    async function KU(UU, pU, aU) {
      const EU = vU(pU),
        cU = await (0, sU.h)(UU, EU);
      if (!cU) return;
      const XU = new Set([AU(pU), "package.json"]);
      if (aU)
        for (const sU of Object.keys(pU.files)) XU.add(sU);
      const dU = await MU(cU),
        HU = new Set;
      for (const vU of dU) {
        if (XU.has(vU)) continue;
        await (0, sU.v)(UU, `${EU}/${vU}`);
        const pU = vU.split("/");
        for (let UU = 1; UU < pU.length; UU++) HU.add(pU.slice(0, UU).join("/"))
      }
      const hU = [...HU].sort(((UU, pU) => pU.split("/").length - UU.split("/").length));
      for (const vU of hU) try {
        await (0, sU.v)(UU, `${EU}/${vU}`)
      } catch (DU) {
        if (DU instanceof DOMException && "InvalidModificationError" === DU.name) continue;
        throw DU
      }
    }

    function VU(UU) {
      const pU = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const EU of Object.values(dU.e)) pU[EU.specifier] = [`.${EU.typesVfsPath}`];
      const aU = [];
      for (const EU of UU)
        for (const UU of Object.keys(EU.files)) aU.push(DU((0, HU.v)(EU.name, UU)));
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
          paths: pU
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...aU]
      }, null, "\t") + "\n"
    }
    async function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const aU = new Set(pU.map((UU => UU.name))),
        AU = Object.values(dU.e).flatMap((pU => {
          const EU = DU(pU.typesVfsPath),
            cU = `${vU(pU)}/package.json`;
          return [...aU.has(pU.name) ? Object.entries(pU.files).map((aU => {
            let [EU, cU] = aU;
            return (0, sU.B)(UU, DU((0, HU.v)(pU.name, EU)), cU)
          })) : [], (0, sU.B)(UU, EU, pU.types), (0, sU.B)(UU, cU, nU(pU))]
        }));
      await Promise.all([(0, sU.B)(UU, "node_modules/@bloxd/index.d.ts", EU.default), (0, sU.B)(UU, "node_modules/@bloxd/globals.d.ts", XU.c), (0, sU.B)(UU, "node_modules/@bloxd/lib.d.ts", cU.e), (0, sU.B)(UU, "node_modules/@bloxd/package.json", hU), (0, sU.B)(UU, "tsconfig.json", VU(pU)), ...AU]), await Promise.all(Object.values(dU.e).map((pU => KU(UU, pU, aU.has(pU.name)))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);