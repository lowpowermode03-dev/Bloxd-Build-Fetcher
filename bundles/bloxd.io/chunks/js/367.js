export const id = 367;
export const ids = [367];
export const modules = {
  54983: (FF, LF, yF) => {
    yF.d(LF, {
      ensureLocalBloxdTypes: () => bF
    });
    var EF = yF(7722),
      VF = yF(54676),
      UF = yF(54667),
      ZF = yF(42608),
      pF = yF(42617),
      uF = yF(42633);
    const HF = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function NF(FF) {
      return FF.replace(/^\//, "")
    }

    function rF(FF) {
      return NF((0, pF.t)(FF.name, "")).replace(/\/$/, "")
    }

    function AF(FF) {
      return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
    }

    function CF(FF) {
      return JSON.stringify({
        name: FF.specifier,
        types: AF(FF)
      }, null, "\t") + "\n"
    }
    async function JF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const yF = [];
      for await (const [EF, VF] of FF.entries()) {
        const FF = LF ? `${LF}/${EF}` : EF;
        "directory" !== VF.kind ? yF.push(FF) : yF.push(...await JF(VF, FF))
      }
      return yF
    }
    async function GF(FF, LF, yF) {
      const EF = rF(LF),
        VF = await (0, uF.l)(FF, EF);
      if (!VF) return;
      const UF = new Set([AF(LF), "package.json"]);
      if (yF)
        for (const uF of Object.keys(LF.files)) UF.add(uF);
      const ZF = await JF(VF),
        pF = new Set;
      for (const rF of ZF) {
        if (UF.has(rF)) continue;
        await (0, uF.D)(FF, `${EF}/${rF}`);
        const LF = rF.split("/");
        for (let FF = 1; FF < LF.length; FF++) pF.add(LF.slice(0, FF).join("/"))
      }
      const HF = [...pF].sort(((FF, LF) => LF.split("/").length - FF.split("/").length));
      for (const rF of HF) try {
        await (0, uF.D)(FF, `${EF}/${rF}`)
      } catch (NF) {
        if (NF instanceof DOMException && "InvalidModificationError" === NF.name) continue;
        throw NF
      }
    }

    function eF(FF) {
      const LF = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const EF of Object.values(ZF.e)) LF[EF.specifier] = [`.${EF.typesVfsPath}`];
      const yF = [];
      for (const EF of FF)
        for (const FF of Object.keys(EF.files)) yF.push(NF((0, pF.t)(EF.name, FF)));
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
          paths: LF
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...yF]
      }, null, "\t") + "\n"
    }
    async function bF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const yF = new Set(LF.map((FF => FF.name))),
        AF = Object.values(ZF.e).flatMap((LF => {
          const EF = NF(LF.typesVfsPath),
            VF = `${rF(LF)}/package.json`;
          return [...yF.has(LF.name) ? Object.entries(LF.files).map((yF => {
            let [EF, VF] = yF;
            return (0, uF.O)(FF, NF((0, pF.t)(LF.name, EF)), VF)
          })) : [], (0, uF.O)(FF, EF, LF.types), (0, uF.O)(FF, VF, CF(LF))]
        }));
      await Promise.all([(0, uF.O)(FF, "node_modules/@bloxd/index.d.ts", EF.default), (0, uF.O)(FF, "node_modules/@bloxd/globals.d.ts", UF.b), (0, uF.O)(FF, "node_modules/@bloxd/lib.d.ts", VF.b), (0, uF.O)(FF, "node_modules/@bloxd/package.json", HF), (0, uF.O)(FF, "tsconfig.json", eF(LF)), ...AF]), await Promise.all(Object.values(ZF.e).map((LF => GF(FF, LF, yF.has(LF.name)))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);