export const id = 368;
export const ids = [368];
export const modules = {
  55001: (tt, rt, Bt) => {
    Bt.d(rt, {
      ensureLocalBloxdTypes: () => ft
    });
    var kt = Bt(8054),
      St = Bt(54666),
      Nt = Bt(54659),
      gt = Bt(42603),
      Lt = Bt(42614),
      Yt = Bt(42623);
    const Dt = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function dt(tt) {
      return tt.replace(/^\//, "")
    }

    function xt(tt) {
      return dt((0, Lt.u)(tt.name, "")).replace(/\/$/, "")
    }

    function nt(tt) {
      return tt.typesVfsPath.slice(tt.typesVfsPath.lastIndexOf("/") + 1)
    }

    function Ut(tt) {
      return JSON.stringify({
        name: tt.specifier,
        types: nt(tt)
      }, null, "\t") + "\n"
    }
    async function Mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Bt = [];
      for await (const [kt, St] of tt.entries()) {
        const tt = rt ? `${rt}/${kt}` : kt;
        "directory" !== St.kind ? Bt.push(tt) : Bt.push(...await Mt(St, tt))
      }
      return Bt
    }
    async function it(tt, rt, Bt) {
      const kt = xt(rt),
        St = await (0, Yt.i)(tt, kt);
      if (!St) return;
      const Nt = new Set([nt(rt), "package.json"]);
      if (Bt)
        for (const Yt of Object.keys(rt.files)) Nt.add(Yt);
      const gt = await Mt(St),
        Lt = new Set;
      for (const xt of gt) {
        if (Nt.has(xt)) continue;
        await (0, Yt.A)(tt, `${kt}/${xt}`);
        const rt = xt.split("/");
        for (let tt = 1; tt < rt.length; tt++) Lt.add(rt.slice(0, tt).join("/"))
      }
      const Dt = [...Lt].sort(((tt, rt) => rt.split("/").length - tt.split("/").length));
      for (const xt of Dt) try {
        await (0, Yt.A)(tt, `${kt}/${xt}`)
      } catch (dt) {
        if (dt instanceof DOMException && "InvalidModificationError" === dt.name) continue;
        throw dt
      }
    }

    function Wt(tt) {
      const rt = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const kt of Object.values(gt.g)) rt[kt.specifier] = [`.${kt.typesVfsPath}`];
      const Bt = [];
      for (const kt of tt)
        for (const tt of Object.keys(kt.files)) Bt.push(dt((0, Lt.u)(kt.name, tt)));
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
          paths: rt
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Bt]
      }, null, "\t") + "\n"
    }
    async function ft(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Bt = new Set(rt.map((tt => tt.name))),
        nt = Object.values(gt.g).flatMap((rt => {
          const kt = dt(rt.typesVfsPath),
            St = `${xt(rt)}/package.json`;
          return [...Bt.has(rt.name) ? Object.entries(rt.files).map((Bt => {
            let [kt, St] = Bt;
            return (0, Yt.J)(tt, dt((0, Lt.u)(rt.name, kt)), St)
          })) : [], (0, Yt.J)(tt, kt, rt.types), (0, Yt.J)(tt, St, Ut(rt))]
        }));
      await Promise.all([(0, Yt.J)(tt, "node_modules/@bloxd/index.d.ts", kt.default), (0, Yt.J)(tt, "node_modules/@bloxd/globals.d.ts", Nt.b), (0, Yt.J)(tt, "node_modules/@bloxd/lib.d.ts", St.e), (0, Yt.J)(tt, "node_modules/@bloxd/package.json", Dt), (0, Yt.J)(tt, "tsconfig.json", Wt(rt)), ...nt]), await Promise.all(Object.values(gt.g).map((rt => it(tt, rt, Bt.has(rt.name)))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);