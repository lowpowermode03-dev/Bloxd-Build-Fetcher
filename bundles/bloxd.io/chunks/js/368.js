export const id = 368;
export const ids = [368];
export const modules = {
  55759: (mm, Hm, Um) => {
    Um.d(Hm, {
      collectImportedWorldCodePluginNames: () => Lm
    });
    var dm = Um(4963),
      xm = Um(43312),
      Am = Um(55469),
      Dm = Um.n(Am);

    function Bm(mm) {
      return Dm().isImportDeclaration(mm) && Dm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
        const Hm = mm.importClause;
        if (!Hm) return !0;
        if (Hm.isTypeOnly) return !1;
        const Um = Hm.namedBindings;
        return !(Um && !Dm().isNamespaceImport(Um)) || !!Hm.name || Um.elements.some((mm => !mm.isTypeOnly))
      }(mm) || Dm().isExportDeclaration(mm) && mm.moduleSpecifier && Dm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
        return !mm.isTypeOnly && (!mm.exportClause || !Dm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
      }(mm) ? mm.moduleSpecifier.text : Dm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && Dm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && Dm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : Dm().isCallExpression(mm) && Dm().isIdentifier(mm.expression) && "require" === mm.expression.text && 1 === mm.arguments.length && Dm().isStringLiteral(mm.arguments[0]) ? mm.arguments[0].text : void 0
    }

    function Pm(mm, Hm, Um) {
      if (!Hm.startsWith("./") && !Hm.startsWith("../")) return;
      const xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + Hm).split("/"),
        Am = [];
      for (const dm of xm)
        if ("" !== dm && "." !== dm)
          if (".." !== dm) Am.push(dm);
          else {
            if (0 === Am.length) return;
            Am.pop()
          } const Dm = Am.join("/");
      for (const Bm of [Dm, `${Dm}.ts`, `${Dm}.js`])
        if (Bm in Um && !(0, dm.n)(Bm)) return Bm
    }

    function Lm(mm) {
      const Hm = new Set,
        Um = (0, xm.e)(mm);
      if (!Um) return [];
      const dm = [Um],
        Am = new Set;
      for (; dm.length > 0;) {
        const Um = dm.pop();
        if (!Um || Am.has(Um)) continue;
        Am.add(Um);
        const Lm = Dm().createSourceFile(Um, mm[Um], Dm().ScriptTarget.Latest, !1),
          Fm = Lm => {
            const hm = Bm(Lm),
              bm = hm ? (0, xm.t)(hm) : null;
            if (bm) Hm.add(bm);
            else if (hm) {
              const Hm = Pm(Um, hm, mm);
              Hm && !Am.has(Hm) && dm.push(Hm)
            }
            Dm().forEachChild(Lm, Fm)
          };
        Fm(Lm)
      }
      return [...Hm].sort()
    }
  },
  55507: mm => {
    function Hm(mm) {
      var Hm = new Error("Cannot find module '" + mm + "'");
      throw Hm.code = "MODULE_NOT_FOUND", Hm
    }
    Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 55507, mm.exports = Hm
  },
  55496: () => {},
  55477: () => {},
  55515: () => {},
  55492: () => {},
  55483: () => {},
  55473: () => {},
  55500: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);