export const id = 364;
export const ids = [364];
export const modules = {
  54999: (tt, rt, Bt) => {
    Bt.d(rt, {
      collectImportedWorldCodePluginNames: () => Dt
    });
    var kt = Bt(4409),
      St = Bt(42614),
      Nt = Bt(54690),
      gt = Bt.n(Nt);

    function Lt(tt) {
      return gt().isImportDeclaration(tt) && gt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        const rt = tt.importClause;
        if (!rt) return !0;
        if (rt.isTypeOnly) return !1;
        const Bt = rt.namedBindings;
        return !(Bt && !gt().isNamespaceImport(Bt)) || !!rt.name || Bt.elements.some((tt => !tt.isTypeOnly))
      }(tt) || gt().isExportDeclaration(tt) && tt.moduleSpecifier && gt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
        return !tt.isTypeOnly && (!tt.exportClause || !gt().isNamedExports(tt.exportClause) || 0 === tt.exportClause.elements.length || tt.exportClause.elements.some((tt => !tt.isTypeOnly)))
      }(tt) ? tt.moduleSpecifier.text : gt().isImportEqualsDeclaration(tt) && !tt.isTypeOnly && gt().isExternalModuleReference(tt.moduleReference) && tt.moduleReference.expression && gt().isStringLiteral(tt.moduleReference.expression) ? tt.moduleReference.expression.text : gt().isCallExpression(tt) && gt().isIdentifier(tt.expression) && "require" === tt.expression.text && 1 === tt.arguments.length && gt().isStringLiteral(tt.arguments[0]) ? tt.arguments[0].text : void 0
    }

    function Yt(tt, rt, Bt) {
      if (!rt.startsWith("./") && !rt.startsWith("../")) return;
      const St = ((tt.includes("/") ? tt.slice(0, tt.lastIndexOf("/") + 1) : "") + rt).split("/"),
        Nt = [];
      for (const kt of St)
        if ("" !== kt && "." !== kt)
          if (".." !== kt) Nt.push(kt);
          else {
            if (0 === Nt.length) return;
            Nt.pop()
          } const gt = Nt.join("/");
      for (const Lt of [gt, `${gt}.ts`, `${gt}.js`])
        if (Lt in Bt && !(0, kt.l)(Lt)) return Lt
    }

    function Dt(tt) {
      const rt = new Set,
        Bt = (0, St.b)(tt);
      if (!Bt) return [];
      const kt = [Bt],
        Nt = new Set;
      for (; kt.length > 0;) {
        const Bt = kt.pop();
        if (!Bt || Nt.has(Bt)) continue;
        Nt.add(Bt);
        const Dt = gt().createSourceFile(Bt, tt[Bt], gt().ScriptTarget.Latest, !1),
          dt = Dt => {
            const xt = Lt(Dt),
              nt = xt ? (0, St.r)(xt) : null;
            if (nt) rt.add(nt);
            else if (xt) {
              const rt = Yt(Bt, xt, tt);
              rt && !Nt.has(rt) && kt.push(rt)
            }
            gt().forEachChild(Dt, dt)
          };
        dt(Dt)
      }
      return [...rt].sort()
    }
  },
  54729: tt => {
    function rt(tt) {
      var rt = new Error("Cannot find module '" + tt + "'");
      throw rt.code = "MODULE_NOT_FOUND", rt
    }
    rt.keys = () => [], rt.resolve = rt, rt.id = 54729, tt.exports = rt
  },
  54718: () => {},
  54700: () => {},
  54731: () => {},
  54710: () => {},
  54704: () => {},
  54692: () => {},
  54720: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);