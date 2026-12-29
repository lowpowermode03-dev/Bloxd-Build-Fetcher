export const id = 372;
export const ids = [372];
export const modules = {
  55638: (hh, bh, Bh) => {
    Bh.d(bh, {
      ensureLocalBloxdTypes: () => Xh
    });
    var xh = Bh(8351),
      Vh = Bh(55311),
      kh = Bh(55304),
      Oh = Bh(42974),
      vh = Bh(42986),
      Zh = Bh(42993);
    const Rh = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function nh(hh) {
      return hh.replace(/^\//, "")
    }

    function oh(hh) {
      return nh((0, vh.s)(hh.name, "")).replace(/\/$/, "")
    }

    function Wh(hh) {
      return hh.typesVfsPath.slice(hh.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Th(hh) {
      return JSON.stringify({
        name: hh.specifier,
        types: Wh(hh)
      }, null, "\t") + "\n"
    }
    async function Hh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Bh = [];
      for await (const [xh, Vh] of hh.entries()) {
        const hh = bh ? `${bh}/${xh}` : xh;
        "directory" !== Vh.kind ? Bh.push(hh) : Bh.push(...await Hh(Vh, hh))
      }
      return Bh
    }
    async function th(hh, bh, Bh) {
      const xh = oh(bh),
        Vh = await (0, Zh.j)(hh, xh);
      if (!Vh) return;
      const kh = new Set([Wh(bh), "package.json"]);
      if (Bh)
        for (const Zh of Object.keys(bh.files)) kh.add(Zh);
      const Oh = await Hh(Vh),
        vh = new Set;
      for (const oh of Oh) {
        if (kh.has(oh)) continue;
        await (0, Zh.A)(hh, `${xh}/${oh}`);
        const bh = oh.split("/");
        for (let hh = 1; hh < bh.length; hh++) vh.add(bh.slice(0, hh).join("/"))
      }
      const Rh = [...vh].sort(((hh, bh) => bh.split("/").length - hh.split("/").length));
      for (const oh of Rh) try {
        await (0, Zh.A)(hh, `${xh}/${oh}`)
      } catch (nh) {
        if (nh instanceof DOMException && "InvalidModificationError" === nh.name) continue;
        throw nh
      }
    }

    function fh(hh) {
      const bh = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const xh of Object.values(Oh.f)) bh[xh.specifier] = [`.${xh.typesVfsPath}`];
      const Bh = [];
      for (const xh of hh)
        for (const hh of Object.keys(xh.files)) Bh.push(nh((0, vh.s)(xh.name, hh)));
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
          paths: bh
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Bh]
      }, null, "\t") + "\n"
    }
    async function Xh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Bh = new Set(bh.map((hh => hh.name))),
        Wh = Object.values(Oh.f).flatMap((bh => {
          const xh = nh(bh.typesVfsPath),
            Vh = `${oh(bh)}/package.json`;
          return [...Bh.has(bh.name) ? Object.entries(bh.files).map((Bh => {
            let [xh, Vh] = Bh;
            return (0, Zh.I)(hh, nh((0, vh.s)(bh.name, xh)), Vh)
          })) : [], (0, Zh.I)(hh, xh, bh.types), (0, Zh.I)(hh, Vh, Th(bh))]
        }));
      await Promise.all([(0, Zh.I)(hh, "node_modules/@bloxd/index.d.ts", xh.default), (0, Zh.I)(hh, "node_modules/@bloxd/globals.d.ts", kh.c), (0, Zh.I)(hh, "node_modules/@bloxd/lib.d.ts", Vh.e), (0, Zh.I)(hh, "node_modules/@bloxd/package.json", Rh), (0, Zh.I)(hh, "tsconfig.json", fh(bh)), ...Wh]), await Promise.all(Object.values(Oh.f).map((bh => th(hh, bh, Bh.has(bh.name)))))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);