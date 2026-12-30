export const id = 374;
export const ids = [374];
export const modules = {
  55909: (DD, ED, aD) => {
    aD.d(ED, {
      ensureLocalBloxdTypes: () => VD
    });
    var cD = aD(8535),
      mD = aD(55590),
      kD = aD(55584),
      TD = aD(43275),
      vD = aD(43290),
      nD = aD(43307);
    const sD = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function ID(DD) {
      return DD.replace(/^\//, "")
    }

    function uD(DD) {
      return ID((0, vD.t)(DD.name, "")).replace(/\/$/, "")
    }

    function yD(DD) {
      return DD.typesVfsPath.slice(DD.typesVfsPath.lastIndexOf("/") + 1)
    }

    function SD(DD) {
      return JSON.stringify({
        name: DD.specifier,
        types: yD(DD)
      }, null, "\t") + "\n"
    }
    async function CD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const aD = [];
      for await (const [cD, mD] of DD.entries()) {
        const DD = ED ? `${ED}/${cD}` : cD;
        "directory" !== mD.kind ? aD.push(DD) : aD.push(...await CD(mD, DD))
      }
      return aD
    }
    async function FD(DD, ED, aD) {
      const cD = uD(ED),
        mD = await (0, nD.k)(DD, cD);
      if (!mD) return;
      const kD = new Set([yD(ED), "package.json"]);
      if (aD)
        for (const nD of Object.keys(ED.files)) kD.add(nD);
      const TD = await CD(mD),
        vD = new Set;
      for (const uD of TD) {
        if (kD.has(uD)) continue;
        await (0, nD.C)(DD, `${cD}/${uD}`);
        const ED = uD.split("/");
        for (let DD = 1; DD < ED.length; DD++) vD.add(ED.slice(0, DD).join("/"))
      }
      const sD = [...vD].sort(((DD, ED) => ED.split("/").length - DD.split("/").length));
      for (const uD of sD) try {
        await (0, nD.C)(DD, `${cD}/${uD}`)
      } catch (ID) {
        if (ID instanceof DOMException && "InvalidModificationError" === ID.name) continue;
        throw ID
      }
    }

    function jD(DD) {
      const ED = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const cD of Object.values(TD.e)) ED[cD.specifier] = [`.${cD.typesVfsPath}`];
      const aD = [];
      for (const cD of DD)
        for (const DD of Object.keys(cD.files)) aD.push(ID((0, vD.t)(cD.name, DD)));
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
          paths: ED
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...aD]
      }, null, "\t") + "\n"
    }
    async function VD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const aD = new Set(ED.map((DD => DD.name))),
        yD = Object.values(TD.e).flatMap((ED => {
          const cD = ID(ED.typesVfsPath),
            mD = `${uD(ED)}/package.json`;
          return [...aD.has(ED.name) ? Object.entries(ED.files).map((aD => {
            let [cD, mD] = aD;
            return (0, nD.L)(DD, ID((0, vD.t)(ED.name, cD)), mD)
          })) : [], (0, nD.L)(DD, cD, ED.types), (0, nD.L)(DD, mD, SD(ED))]
        }));
      await Promise.all([(0, nD.L)(DD, "node_modules/@bloxd/index.d.ts", cD.default), (0, nD.L)(DD, "node_modules/@bloxd/globals.d.ts", kD.d), (0, nD.L)(DD, "node_modules/@bloxd/lib.d.ts", mD.e), (0, nD.L)(DD, "node_modules/@bloxd/package.json", sD), (0, nD.L)(DD, "tsconfig.json", jD(ED)), ...yD]), await Promise.all(Object.values(TD.e).map((ED => FD(DD, ED, aD.has(ED.name)))))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);