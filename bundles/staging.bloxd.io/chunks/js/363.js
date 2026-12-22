export const id = 363;
export const ids = [363];
export const modules = {
  54954: (kk, mk, Gk) => {
    Gk.d(mk, {
      collectImportedWorldCodePluginNames: () => dk
    });
    var Qk = Gk(4243),
      hk = Gk(42535),
      ck = Gk(54669),
      xk = Gk.n(ck);

    function Hk(kk) {
      return xk().isImportDeclaration(kk) && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        const mk = kk.importClause;
        if (!mk) return !0;
        if (mk.isTypeOnly) return !1;
        const Gk = mk.namedBindings;
        return !(Gk && !xk().isNamespaceImport(Gk)) || !!mk.name || Gk.elements.some((kk => !kk.isTypeOnly))
      }(kk) || xk().isExportDeclaration(kk) && kk.moduleSpecifier && xk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        return !kk.isTypeOnly && (!kk.exportClause || !xk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
      }(kk) ? kk.moduleSpecifier.text : xk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && xk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && xk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : xk().isCallExpression(kk) && xk().isIdentifier(kk.expression) && "require" === kk.expression.text && 1 === kk.arguments.length && xk().isStringLiteral(kk.arguments[0]) ? kk.arguments[0].text : void 0
    }

    function Jk(kk, mk, Gk) {
      if (!mk.startsWith("./") && !mk.startsWith("../")) return;
      const hk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + mk).split("/"),
        ck = [];
      for (const Qk of hk)
        if ("" !== Qk && "." !== Qk)
          if (".." !== Qk) ck.push(Qk);
          else {
            if (0 === ck.length) return;
            ck.pop()
          } const xk = ck.join("/");
      for (const Hk of [xk, `${xk}.ts`, `${xk}.js`])
        if (Hk in Gk && !(0, Qk.i)(Hk)) return Hk
    }

    function dk(kk) {
      const mk = new Set,
        Gk = (0, hk.c)(kk);
      if (!Gk) return [];
      const Qk = [Gk],
        ck = new Set;
      for (; Qk.length > 0;) {
        const Gk = Qk.pop();
        if (!Gk || ck.has(Gk)) continue;
        ck.add(Gk);
        const dk = xk().createSourceFile(Gk, kk[Gk], xk().ScriptTarget.Latest, !1),
          Zk = dk => {
            const jk = Hk(dk),
              Mk = jk ? (0, hk.n)(jk) : null;
            if (Mk) mk.add(Mk);
            else if (jk) {
              const mk = Jk(Gk, jk, kk);
              mk && !ck.has(mk) && Qk.push(mk)
            }
            xk().forEachChild(dk, Zk)
          };
        Zk(dk)
      }
      return [...mk].sort()
    }
  },
  54705: kk => {
    function mk(kk) {
      var mk = new Error("Cannot find module '" + kk + "'");
      throw mk.code = "MODULE_NOT_FOUND", mk
    }
    mk.keys = () => [], mk.resolve = mk, mk.id = 54705, kk.exports = mk
  },
  54697: () => {},
  54681: () => {},
  54713: () => {},
  54694: () => {},
  54688: () => {},
  54676: () => {},
  54699: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);