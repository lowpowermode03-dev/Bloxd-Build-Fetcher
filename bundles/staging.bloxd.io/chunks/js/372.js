export const id = 372;
export const ids = [372];
export const modules = {
  55684: (KK, wK, iK) => {
    iK.d(wK, {
      ensureLocalBloxdTypes: () => cK
    });
    var pK = iK(8609),
      aK = iK(55365),
      AK = iK(55362),
      XK = iK(42959),
      VK = iK(42973),
      rK = iK(42988);
    const QK = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function WK(KK) {
      return KK.replace(/^\//, "")
    }

    function UK(KK) {
      return WK((0, VK.x)(KK.name, "")).replace(/\/$/, "")
    }

    function vK(KK) {
      return KK.typesVfsPath.slice(KK.typesVfsPath.lastIndexOf("/") + 1)
    }

    function sK(KK) {
      return JSON.stringify({
        name: KK.specifier,
        types: vK(KK)
      }, null, "\t") + "\n"
    }
    async function jK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const iK = [];
      for await (const [pK, aK] of KK.entries()) {
        const KK = wK ? `${wK}/${pK}` : pK;
        "directory" !== aK.kind ? iK.push(KK) : iK.push(...await jK(aK, KK))
      }
      return iK
    }
    async function tK(KK, wK, iK) {
      const pK = UK(wK),
        aK = await (0, rK.h)(KK, pK);
      if (!aK) return;
      const AK = new Set([vK(wK), "package.json"]);
      if (iK)
        for (const rK of Object.keys(wK.files)) AK.add(rK);
      const XK = await jK(aK),
        VK = new Set;
      for (const UK of XK) {
        if (AK.has(UK)) continue;
        await (0, rK.B)(KK, `${pK}/${UK}`);
        const wK = UK.split("/");
        for (let KK = 1; KK < wK.length; KK++) VK.add(wK.slice(0, KK).join("/"))
      }
      const QK = [...VK].sort(((KK, wK) => wK.split("/").length - KK.split("/").length));
      for (const UK of QK) try {
        await (0, rK.B)(KK, `${pK}/${UK}`)
      } catch (WK) {
        if (WK instanceof DOMException && "InvalidModificationError" === WK.name) continue;
        throw WK
      }
    }

    function RK(KK) {
      const wK = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const pK of Object.values(XK.d)) wK[pK.specifier] = [`.${pK.typesVfsPath}`];
      const iK = [];
      for (const pK of KK)
        for (const KK of Object.keys(pK.files)) iK.push(WK((0, VK.x)(pK.name, KK)));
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
          paths: wK
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...iK]
      }, null, "\t") + "\n"
    }
    async function cK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const iK = new Set(wK.map((KK => KK.name))),
        vK = Object.values(XK.d).flatMap((wK => {
          const pK = WK(wK.typesVfsPath),
            aK = `${UK(wK)}/package.json`;
          return [...iK.has(wK.name) ? Object.entries(wK.files).map((iK => {
            let [pK, aK] = iK;
            return (0, rK.L)(KK, WK((0, VK.x)(wK.name, pK)), aK)
          })) : [], (0, rK.L)(KK, pK, wK.types), (0, rK.L)(KK, aK, sK(wK))]
        }));
      await Promise.all([(0, rK.L)(KK, "node_modules/@bloxd/index.d.ts", pK.default), (0, rK.L)(KK, "node_modules/@bloxd/globals.d.ts", AK.c), (0, rK.L)(KK, "node_modules/@bloxd/lib.d.ts", aK.c), (0, rK.L)(KK, "node_modules/@bloxd/package.json", QK), (0, rK.L)(KK, "tsconfig.json", RK(wK)), ...vK]), await Promise.all(Object.values(XK.d).map((wK => tK(KK, wK, iK.has(wK.name)))))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);