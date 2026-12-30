export const id = 370;
export const ids = [370];
export const modules = {
  55477: (mm, xm, Qm) => {
    Qm.d(xm, {
      collectImportedWorldCodePluginNames: () => cm
    });
    var am = Qm(5061),
      Xm = Qm(42942),
      Om = Qm(55175),
      nm = Qm.n(Om);

    function gm(mm) {
      return nm().isImportDeclaration(mm) && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
        const xm = mm.importClause;
        if (!xm) return !0;
        if (xm.isTypeOnly) return !1;
        const Qm = xm.namedBindings;
        return !(Qm && !nm().isNamespaceImport(Qm)) || !!xm.name || Qm.elements.some((mm => !mm.isTypeOnly))
      }(mm) || nm().isExportDeclaration(mm) && mm.moduleSpecifier && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
        return !mm.isTypeOnly && (!mm.exportClause || !nm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
      }(mm) ? mm.moduleSpecifier.text : nm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && nm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && nm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : nm().isCallExpression(mm) && nm().isIdentifier(mm.expression) && "require" === mm.expression.text && 1 === mm.arguments.length && nm().isStringLiteral(mm.arguments[0]) ? mm.arguments[0].text : void 0
    }

    function Ym(mm, xm, Qm) {
      if (!xm.startsWith("./") && !xm.startsWith("../")) return;
      const Xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + xm).split("/"),
        Om = [];
      for (const am of Xm)
        if ("" !== am && "." !== am)
          if (".." !== am) Om.push(am);
          else {
            if (0 === Om.length) return;
            Om.pop()
          } const nm = Om.join("/");
      for (const gm of [nm, `${nm}.ts`, `${nm}.js`])
        if (gm in Qm && !(0, am.m)(gm)) return gm
    }

    function cm(mm) {
      const xm = new Set,
        Qm = (0, Xm.d)(mm);
      if (!Qm) return [];
      const am = [Qm],
        Om = new Set;
      for (; am.length > 0;) {
        const Qm = am.pop();
        if (!Qm || Om.has(Qm)) continue;
        Om.add(Qm);
        const cm = nm().createSourceFile(Qm, mm[Qm], nm().ScriptTarget.Latest, !1),
          Km = cm => {
            const ym = gm(cm),
              em = ym ? (0, Xm.r)(ym) : null;
            if (em) xm.add(em);
            else if (ym) {
              const xm = Ym(Qm, ym, mm);
              xm && !Om.has(xm) && am.push(xm)
            }
            nm().forEachChild(cm, Km)
          };
        Km(cm)
      }
      return [...xm].sort()
    }
  },
  55213: mm => {
    function xm(mm) {
      var xm = new Error("Cannot find module '" + mm + "'");
      throw xm.code = "MODULE_NOT_FOUND", xm
    }
    xm.keys = () => [], xm.resolve = xm, xm.id = 55213, mm.exports = xm
  },
  55205: () => {},
  55184: () => {},
  55215: () => {},
  55198: () => {},
  55193: () => {},
  55177: () => {},
  55211: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);