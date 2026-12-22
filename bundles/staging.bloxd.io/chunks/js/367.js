export const id = 367;
export const ids = [367];
export const modules = {
  54960: (kk, mk, Gk) => {
    Gk.d(mk, {
      ensureLocalBloxdTypes: () => gk
    });
    var Qk = Gk(7756),
      hk = Gk(54641),
      ck = Gk(54639),
      xk = Gk(42524),
      Hk = Gk(42535),
      Jk = Gk(42550);
    const dk = JSON.stringify({
      name: "@bloxd",
      types: "index.d.ts"
    }, null, "\t") + "\n";

    function Zk(kk) {
      return kk.replace(/^\//, "")
    }

    function jk(kk) {
      return Zk((0, Hk.r)(kk.name, "")).replace(/\/$/, "")
    }

    function Mk(kk) {
      return kk.typesVfsPath.slice(kk.typesVfsPath.lastIndexOf("/") + 1)
    }

    function nk(kk) {
      return JSON.stringify({
        name: kk.specifier,
        types: Mk(kk)
      }, null, "\t") + "\n"
    }
    async function ek(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Gk = [];
      for await (const [Qk, hk] of kk.entries()) {
        const kk = mk ? `${mk}/${Qk}` : Qk;
        "directory" !== hk.kind ? Gk.push(kk) : Gk.push(...await ek(hk, kk))
      }
      return Gk
    }
    async function Xk(kk, mk, Gk) {
      const Qk = jk(mk),
        hk = await (0, Jk.g)(kk, Qk);
      if (!hk) return;
      const ck = new Set([Mk(mk), "package.json"]);
      if (Gk)
        for (const Jk of Object.keys(mk.files)) ck.add(Jk);
      const xk = await ek(hk),
        Hk = new Set;
      for (const jk of xk) {
        if (ck.has(jk)) continue;
        await (0, Jk.A)(kk, `${Qk}/${jk}`);
        const mk = jk.split("/");
        for (let kk = 1; kk < mk.length; kk++) Hk.add(mk.slice(0, kk).join("/"))
      }
      const dk = [...Hk].sort(((kk, mk) => mk.split("/").length - kk.split("/").length));
      for (const jk of dk) try {
        await (0, Jk.A)(kk, `${Qk}/${jk}`)
      } catch (Zk) {
        if (Zk instanceof DOMException && "InvalidModificationError" === Zk.name) continue;
        throw Zk
      }
    }

    function Uk(kk) {
      const mk = {
        "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
      };
      for (const Qk of Object.values(xk.f)) mk[Qk.specifier] = [`.${Qk.typesVfsPath}`];
      const Gk = [];
      for (const Qk of kk)
        for (const kk of Object.keys(Qk.files)) Gk.push(Zk((0, Hk.r)(Qk.name, kk)));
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
          paths: mk
        },
        include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
        files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...Gk]
      }, null, "\t") + "\n"
    }
    async function gk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      const Gk = new Set(mk.map((kk => kk.name))),
        Mk = Object.values(xk.f).flatMap((mk => {
          const Qk = Zk(mk.typesVfsPath),
            hk = `${jk(mk)}/package.json`;
          return [...Gk.has(mk.name) ? Object.entries(mk.files).map((Gk => {
            let [Qk, hk] = Gk;
            return (0, Jk.I)(kk, Zk((0, Hk.r)(mk.name, Qk)), hk)
          })) : [], (0, Jk.I)(kk, Qk, mk.types), (0, Jk.I)(kk, hk, nk(mk))]
        }));
      await Promise.all([(0, Jk.I)(kk, "node_modules/@bloxd/index.d.ts", Qk.default), (0, Jk.I)(kk, "node_modules/@bloxd/globals.d.ts", ck.d), (0, Jk.I)(kk, "node_modules/@bloxd/lib.d.ts", hk.d), (0, Jk.I)(kk, "node_modules/@bloxd/package.json", dk), (0, Jk.I)(kk, "tsconfig.json", Uk(mk)), ...Mk]), await Promise.all(Object.values(xk.f).map((mk => Xk(kk, mk, Gk.has(mk.name)))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);