export const id = 360;
export const ids = [360];
export const modules = {
  54387: (EE, mE, XE) => {
    XE.d(mE, {
      ensureLocalBloxdTypes: () => PE
    });
    var uE = XE(7807),
      OE = XE(54067),
      pE = XE(54063),
      lE = XE(42113),
      UE = XE(42124),
      DE = XE(42130);
    const qE = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function CE(EE) {
      return EE.replace(/^\//, "")
    }

    function IE(EE) {
      return CE((0, UE.t)(EE.name, "")).replace(/\/$/, "")
    }

    function cE(EE) {
      return EE.typesVfsPath.slice(EE.typesVfsPath.lastIndexOf("/") + 1)
    }

    function LE(EE) {
      return JSON.stringify({
        name: EE.specifier,
        types: cE(EE)
      }, null, "\t") + "\n"
    }
    async function ME(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const XE = [];
      for await (const [uE, OE] of EE.entries()) {
        const EE = mE ? `${mE}/${uE}` : uE;
        "directory" !== OE.kind ? XE.push(EE) : XE.push(...await ME(OE, EE))
      }
      return XE
    }
    async function eE(EE, mE, XE) {
      const uE = IE(mE),
        OE = await (0, DE.h)(EE, uE);
      if (!OE) return;
      const pE = new Set([cE(mE), "package.json"]);
      if (XE)
        for (const DE of Object.keys(mE.files)) pE.add(DE);
      const lE = await ME(OE),
        UE = new Set;
      for (const IE of lE) {
        if (pE.has(IE)) continue;
        await (0, DE.B)(EE, `${uE}/${IE}`);
        const mE = IE.split("/");
        for (let EE = 1; EE < mE.length; EE++) UE.add(mE.slice(0, EE).join("/"))
      }
      const qE = [...UE].sort(((EE, mE) => mE.split("/").length - EE.split("/").length));
      for (const IE of qE) try {
        await (0, DE.B)(EE, `${uE}/${IE}`)
      } catch (CE) {
        if (CE instanceof DOMException && "InvalidModificationError" === CE.name) continue;
        throw CE
      }
    }

    function AE(EE) {
      const mE = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const uE of Object.values(lE.h)) mE[uE.specifier] = [`.${uE.typesVfsPath}`];
      const XE = [];
      for (const uE of EE)
        for (const EE of Object.keys(uE.files)) XE.push(CE((0, UE.t)(uE.name, EE)));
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
          paths: mE
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...XE]
      }, null, "\t") + "\n"
    }
    async function PE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const XE = new Set(mE.map((EE => EE.name))),
        cE = Object.values(lE.h).flatMap((mE => {
          const uE = CE(mE.typesVfsPath),
            OE = `${IE(mE)}/package.json`;
          return [...XE.has(mE.name) ? Object.entries(mE.files).map((XE => {
            let [uE, OE] = XE;
            return (0, DE.G)(EE, CE((0, UE.t)(mE.name, uE)), OE)
          })) : [], (0, DE.G)(EE, uE, mE.types), (0, DE.G)(EE, OE, LE(mE))]
        }));
      await Promise.all([(0, DE.G)(EE, "node_modules/@bloxd/index.d.ts", uE.default), (0, DE.G)(EE, "node_modules/@bloxd/globals.d.ts", pE.c), (0, DE.G)(EE, "node_modules/@bloxd/lib.d.ts", OE.c), (0, DE.G)(EE, "node_modules/@bloxd/package.json", qE), (0, DE.G)(EE, "tsconfig.json", AE(mE)), ...cE]), await Promise.all(Object.values(lE.h).map((mE => eE(EE, mE, XE.has(mE.name)))))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);