export const id = 364;
export const ids = [364];
export const modules = {
  55137: (ii, ui, Ui) => {
    Ui.d(ui, {
      collectImportedWorldCodePluginNames: () => Ii
    });
    var ei = Ui(4533),
      Ri = Ui(42495),
      Wi = Ui(54839),
      mi = Ui.n(Wi);

    function li(ii) {
      return mi().isImportDeclaration(ii) && mi().isStringLiteral(ii.moduleSpecifier) && function(ii) {
        const ui = ii.importClause;
        if (!ui) return !0;
        if (ui.isTypeOnly) return !1;
        const Ui = ui.namedBindings;
        return !(Ui && !mi().isNamespaceImport(Ui)) || !!ui.name || Ui.elements.some((ii => !ii.isTypeOnly))
      }(ii) || mi().isExportDeclaration(ii) && ii.moduleSpecifier && mi().isStringLiteral(ii.moduleSpecifier) && function(ii) {
        return !ii.isTypeOnly && (!ii.exportClause || !mi().isNamedExports(ii.exportClause) || 0 === ii.exportClause.elements.length || ii.exportClause.elements.some((ii => !ii.isTypeOnly)))
      }(ii) ? ii.moduleSpecifier.text : mi().isImportEqualsDeclaration(ii) && !ii.isTypeOnly && mi().isExternalModuleReference(ii.moduleReference) && ii.moduleReference.expression && mi().isStringLiteral(ii.moduleReference.expression) ? ii.moduleReference.expression.text : mi().isCallExpression(ii) && mi().isIdentifier(ii.expression) && "require" === ii.expression.text && 1 === ii.arguments.length && mi().isStringLiteral(ii.arguments[0]) ? ii.arguments[0].text : void 0
    }

    function Gi(ii, ui, Ui) {
      if (!ui.startsWith("./") && !ui.startsWith("../")) return;
      const Ri = ((ii.includes("/") ? ii.slice(0, ii.lastIndexOf("/") + 1) : "") + ui).split("/"),
        Wi = [];
      for (const ei of Ri)
        if ("" !== ei && "." !== ei)
          if (".." !== ei) Wi.push(ei);
          else {
            if (0 === Wi.length) return;
            Wi.pop()
          } const mi = Wi.join("/");
      for (const li of [mi, `${mi}.ts`, `${mi}.js`])
        if (li in Ui && !(0, ei.j)(li)) return li
    }

    function Ii(ii) {
      const ui = new Set,
        Ui = (0, Ri.c)(ii);
      if (!Ui) return [];
      const ei = [Ui],
        Wi = new Set;
      for (; ei.length > 0;) {
        const Ui = ei.pop();
        if (!Ui || Wi.has(Ui)) continue;
        Wi.add(Ui);
        const Ii = mi().createSourceFile(Ui, ii[Ui], mi().ScriptTarget.Latest, !1),
          vi = Ii => {
            const Si = li(Ii),
              Pi = Si ? (0, Ri.q)(Si) : null;
            if (Pi) ui.add(Pi);
            else if (Si) {
              const ui = Gi(Ui, Si, ii);
              ui && !Wi.has(ui) && ei.push(ui)
            }
            mi().forEachChild(Ii, vi)
          };
        vi(Ii)
      }
      return [...ui].sort()
    }
  },
  54879: ii => {
    function ui(ii) {
      var ui = new Error("Cannot find module '" + ii + "'");
      throw ui.code = "MODULE_NOT_FOUND", ui
    }
    ui.keys = () => [], ui.resolve = ui, ui.id = 54879, ii.exports = ui
  },
  54868: () => {},
  54853: () => {},
  54888: () => {},
  54864: () => {},
  54861: () => {},
  54844: () => {},
  54871: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);