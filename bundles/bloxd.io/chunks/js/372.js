export const id = 372;
export const ids = [372];
export const modules = {
  55542: (ww, dw, xw) => {
    xw.d(dw, {
      ensureLocalBloxdTypes: () => Mw
    });
    var sw = xw(8482),
      Kw = xw(55206),
      ow = xw(55204),
      vw = xw(43022),
      Ow = xw(43033),
      Ww = xw(43037);
    const Sw = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Cw(ww) {
      return ww.replace(/^\//, "")
    }

    function Hw(ww) {
      return Cw((0, Ow.s)(ww.name, "")).replace(/\/$/, "")
    }

    function bw(ww) {
      return ww.typesVfsPath.slice(ww.typesVfsPath.lastIndexOf("/") + 1)
    }

    function mw(ww) {
      return JSON.stringify({
        name: ww.specifier,
        types: bw(ww)
      }, null, "\t") + "\n"
    }
    async function Dw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const xw = [];
      for await (const [sw, Kw] of ww.entries()) {
        const ww = dw ? `${dw}/${sw}` : sw;
        "directory" !== Kw.kind ? xw.push(ww) : xw.push(...await Dw(Kw, ww))
      }
      return xw
    }
    async function Yw(ww, dw, xw) {
      const sw = Hw(dw),
        Kw = await (0, Ww.g)(ww, sw);
      if (!Kw) return;
      const ow = new Set([bw(dw), "package.json"]);
      if (xw)
        for (const Ww of Object.keys(dw.files)) ow.add(Ww);
      const vw = await Dw(Kw),
        Ow = new Set;
      for (const Hw of vw) {
        if (ow.has(Hw)) continue;
        await (0, Ww.y)(ww, `${sw}/${Hw}`);
        const dw = Hw.split("/");
        for (let ww = 1; ww < dw.length; ww++) Ow.add(dw.slice(0, ww).join("/"))
      }
      const Sw = [...Ow].sort(((ww, dw) => dw.split("/").length - ww.split("/").length));
      for (const Hw of Sw) try {
        await (0, Ww.y)(ww, `${sw}/${Hw}`)
      } catch (Cw) {
        if (Cw instanceof DOMException && "InvalidModificationError" === Cw.name) continue;
        throw Cw
      }
    }

    function tw(ww) {
      const dw = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const sw of Object.values(vw.f)) dw[sw.specifier] = [`.${sw.typesVfsPath}`];
      const xw = [];
      for (const sw of ww)
        for (const ww of Object.keys(sw.files)) xw.push(Cw((0, Ow.s)(sw.name, ww)));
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
          paths: dw
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...xw]
      }, null, "\t") + "\n"
    }
    async function Mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const xw = new Set(dw.map((ww => ww.name))),
        bw = Object.values(vw.f).flatMap((dw => {
          const sw = Cw(dw.typesVfsPath),
            Kw = `${Hw(dw)}/package.json`;
          return [...xw.has(dw.name) ? Object.entries(dw.files).map((xw => {
            let [sw, Kw] = xw;
            return (0, Ww.G)(ww, Cw((0, Ow.s)(dw.name, sw)), Kw)
          })) : [], (0, Ww.G)(ww, sw, dw.types), (0, Ww.G)(ww, Kw, mw(dw))]
        }));
      await Promise.all([(0, Ww.G)(ww, "node_modules/@bloxd/index.d.ts", sw.default), (0, Ww.G)(ww, "node_modules/@bloxd/globals.d.ts", ow.c), (0, Ww.G)(ww, "node_modules/@bloxd/lib.d.ts", Kw.e), (0, Ww.G)(ww, "node_modules/@bloxd/package.json", Sw), (0, Ww.G)(ww, "tsconfig.json", tw(dw)), ...bw]), await Promise.all(Object.values(vw.f).map((dw => Yw(ww, dw, xw.has(dw.name)))))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);