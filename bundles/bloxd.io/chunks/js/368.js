export const id = 368;
export const ids = [368];
export const modules = {
  55502: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      ensureLocalBloxdTypes: () => zZ
    });
    var aZ = QZ(8347),
      sZ = QZ(55178),
      GZ = QZ(55169),
      pZ = QZ(43052),
      yZ = QZ(43066),
      rZ = QZ(43072);
    const NZ = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function gZ(ZZ) {
      return ZZ.replace(/^\//, "")
    }

    function IZ(ZZ) {
      return gZ((0, yZ.p)(ZZ.name, "")).replace(/\/$/, "")
    }

    function CZ(ZZ) {
      return ZZ.typesVfsPath.slice(ZZ.typesVfsPath.lastIndexOf("/") + 1)
    }

    function KZ(ZZ) {
      return JSON.stringify({
        name: ZZ.specifier,
        types: CZ(ZZ)
      }, null, "\t") + "\n"
    }
    async function vZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const QZ = [];
      for await (const [aZ, sZ] of ZZ.entries()) {
        const ZZ = fZ ? `${fZ}/${aZ}` : aZ;
        "directory" !== sZ.kind ? QZ.push(ZZ) : QZ.push(...await vZ(sZ, ZZ))
      }
      return QZ
    }
    async function uZ(ZZ, fZ, QZ) {
      const aZ = IZ(fZ),
        sZ = await (0, rZ.g)(ZZ, aZ);
      if (!sZ) return;
      const GZ = new Set([CZ(fZ), "package.json"]);
      if (QZ)
        for (const rZ of Object.keys(fZ.files)) GZ.add(rZ);
      const pZ = await vZ(sZ),
        yZ = new Set;
      for (const IZ of pZ) {
        if (GZ.has(IZ)) continue;
        await (0, rZ.t)(ZZ, `${aZ}/${IZ}`);
        const fZ = IZ.split("/");
        for (let ZZ = 1; ZZ < fZ.length; ZZ++) yZ.add(fZ.slice(0, ZZ).join("/"))
      }
      const NZ = [...yZ].sort(((ZZ, fZ) => fZ.split("/").length - ZZ.split("/").length));
      for (const IZ of NZ) try {
        await (0, rZ.t)(ZZ, `${aZ}/${IZ}`)
      } catch (gZ) {
        if (gZ instanceof DOMException && "InvalidModificationError" === gZ.name) continue;
        throw gZ
      }
    }

    function qZ(ZZ) {
      const fZ = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const aZ of Object.values(pZ.e)) fZ[aZ.specifier] = [`.${aZ.typesVfsPath}`];
      const QZ = [];
      for (const aZ of ZZ)
        for (const ZZ of Object.keys(aZ.files)) QZ.push(gZ((0, yZ.p)(aZ.name, ZZ)));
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
          paths: fZ
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...QZ]
      }, null, "\t") + "\n"
    }
    async function zZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const QZ = new Set(fZ.map((ZZ => ZZ.name))),
        CZ = Object.values(pZ.e).flatMap((fZ => {
          const aZ = gZ(fZ.typesVfsPath),
            sZ = `${IZ(fZ)}/package.json`;
          return [...QZ.has(fZ.name) ? Object.entries(fZ.files).map((QZ => {
            let [aZ, sZ] = QZ;
            return (0, rZ.A)(ZZ, gZ((0, yZ.p)(fZ.name, aZ)), sZ)
          })) : [], (0, rZ.A)(ZZ, aZ, fZ.types), (0, rZ.A)(ZZ, sZ, KZ(fZ))]
        }));
      await Promise.all([(0, rZ.A)(ZZ, "node_modules/@bloxd/index.d.ts", aZ.default), (0, rZ.A)(ZZ, "node_modules/@bloxd/globals.d.ts", GZ.b), (0, rZ.A)(ZZ, "node_modules/@bloxd/lib.d.ts", sZ.e), (0, rZ.A)(ZZ, "node_modules/@bloxd/package.json", NZ), (0, rZ.A)(ZZ, "tsconfig.json", qZ(fZ)), ...CZ]), await Promise.all(Object.values(pZ.e).map((fZ => uZ(ZZ, fZ, QZ.has(fZ.name)))))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);