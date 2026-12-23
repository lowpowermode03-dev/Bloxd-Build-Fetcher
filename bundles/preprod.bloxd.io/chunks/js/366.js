export const id = 366;
export const ids = [366];
export const modules = {
  54817: (VV, GV, FV) => {
    FV.d(GV, {
      ensureLocalBloxdTypes: () => gV
    });
    var kV = FV(7818),
      iV = FV(54524),
      lV = FV(54522),
      fV = FV(42520),
      KV = FV(42531),
      yV = FV(42542);
    const IV = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function dV(VV) {
      return VV.replace(/^\//, "")
    }

    function XV(VV) {
      return dV((0, KV.v)(VV.name, "")).replace(/\/$/, "")
    }

    function MV(VV) {
      return VV.typesVfsPath.slice(VV.typesVfsPath.lastIndexOf("/") + 1)
    }

    function LV(VV) {
      return JSON.stringify({
        name: VV.specifier,
        types: MV(VV)
      }, null, "\t") + "\n"
    }
    async function jV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const FV = [];
      for await (const [kV, iV] of VV.entries()) {
        const VV = GV ? `${GV}/${kV}` : kV;
        "directory" !== iV.kind ? FV.push(VV) : FV.push(...await jV(iV, VV))
      }
      return FV
    }
    async function RV(VV, GV, FV) {
      const kV = XV(GV),
        iV = await (0, yV.h)(VV, kV);
      if (!iV) return;
      const lV = new Set([MV(GV), "package.json"]);
      if (FV)
        for (const yV of Object.keys(GV.files)) lV.add(yV);
      const fV = await jV(iV),
        KV = new Set;
      for (const XV of fV) {
        if (lV.has(XV)) continue;
        await (0, yV.v)(VV, `${kV}/${XV}`);
        const GV = XV.split("/");
        for (let VV = 1; VV < GV.length; VV++) KV.add(GV.slice(0, VV).join("/"))
      }
      const IV = [...KV].sort(((VV, GV) => GV.split("/").length - VV.split("/").length));
      for (const XV of IV) try {
        await (0, yV.v)(VV, `${kV}/${XV}`)
      } catch (dV) {
        if (dV instanceof DOMException && "InvalidModificationError" === dV.name) continue;
        throw dV
      }
    }

    function eV(VV) {
      const GV = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const kV of Object.values(fV.g)) GV[kV.specifier] = [`.${kV.typesVfsPath}`];
      const FV = [];
      for (const kV of VV)
        for (const VV of Object.keys(kV.files)) FV.push(dV((0, KV.v)(kV.name, VV)));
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
          paths: GV
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...FV]
      }, null, "\t") + "\n"
    }
    async function gV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const FV = new Set(GV.map((VV => VV.name))),
        MV = Object.values(fV.g).flatMap((GV => {
          const kV = dV(GV.typesVfsPath),
            iV = `${XV(GV)}/package.json`;
          return [...FV.has(GV.name) ? Object.entries(GV.files).map((FV => {
            let [kV, iV] = FV;
            return (0, yV.E)(VV, dV((0, KV.v)(GV.name, kV)), iV)
          })) : [], (0, yV.E)(VV, kV, GV.types), (0, yV.E)(VV, iV, LV(GV))]
        }));
      await Promise.all([(0, yV.E)(VV, "node_modules/@bloxd/index.d.ts", kV.default), (0, yV.E)(VV, "node_modules/@bloxd/globals.d.ts", lV.e), (0, yV.E)(VV, "node_modules/@bloxd/lib.d.ts", iV.c), (0, yV.E)(VV, "node_modules/@bloxd/package.json", IV), (0, yV.E)(VV, "tsconfig.json", eV(GV)), ...MV]), await Promise.all(Object.values(fV.g).map((GV => RV(VV, GV, FV.has(GV.name)))))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);