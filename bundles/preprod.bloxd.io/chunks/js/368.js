export const id = 368;
export const ids = [368];
export const modules = {
  55632: (hh, bh, Bh) => {
    Bh.d(bh, {
      collectImportedWorldCodePluginNames: () => Rh
    });
    var xh = Bh(4860),
      Vh = Bh(42986),
      kh = Bh(55328),
      Oh = Bh.n(kh);

    function vh(hh) {
      return Oh().isImportDeclaration(hh) && Oh().isStringLiteral(hh.moduleSpecifier) && function(hh) {
        const bh = hh.importClause;
        if (!bh) return !0;
        if (bh.isTypeOnly) return !1;
        const Bh = bh.namedBindings;
        return !(Bh && !Oh().isNamespaceImport(Bh)) || !!bh.name || Bh.elements.some((hh => !hh.isTypeOnly))
      }(hh) || Oh().isExportDeclaration(hh) && hh.moduleSpecifier && Oh().isStringLiteral(hh.moduleSpecifier) && function(hh) {
        return !hh.isTypeOnly && (!hh.exportClause || !Oh().isNamedExports(hh.exportClause) || 0 === hh.exportClause.elements.length || hh.exportClause.elements.some((hh => !hh.isTypeOnly)))
      }(hh) ? hh.moduleSpecifier.text : Oh().isImportEqualsDeclaration(hh) && !hh.isTypeOnly && Oh().isExternalModuleReference(hh.moduleReference) && hh.moduleReference.expression && Oh().isStringLiteral(hh.moduleReference.expression) ? hh.moduleReference.expression.text : Oh().isCallExpression(hh) && Oh().isIdentifier(hh.expression) && "require" === hh.expression.text && 1 === hh.arguments.length && Oh().isStringLiteral(hh.arguments[0]) ? hh.arguments[0].text : void 0
    }

    function Zh(hh, bh, Bh) {
      if (!bh.startsWith("./") && !bh.startsWith("../")) return;
      const Vh = ((hh.includes("/") ? hh.slice(0, hh.lastIndexOf("/") + 1) : "") + bh).split("/"),
        kh = [];
      for (const xh of Vh)
        if ("" !== xh && "." !== xh)
          if (".." !== xh) kh.push(xh);
          else {
            if (0 === kh.length) return;
            kh.pop()
          } const Oh = kh.join("/");
      for (const vh of [Oh, `${Oh}.ts`, `${Oh}.js`])
        if (vh in Bh && !(0, xh.p)(vh)) return vh
    }

    function Rh(hh) {
      const bh = new Set,
        Bh = (0, Vh.b)(hh);
      if (!Bh) return [];
      const xh = [Bh],
        kh = new Set;
      for (; xh.length > 0;) {
        const Bh = xh.pop();
        if (!Bh || kh.has(Bh)) continue;
        kh.add(Bh);
        const Rh = Oh().createSourceFile(Bh, hh[Bh], Oh().ScriptTarget.Latest, !1),
          nh = Rh => {
            const oh = vh(Rh),
              Wh = oh ? (0, Vh.r)(oh) : null;
            if (Wh) bh.add(Wh);
            else if (oh) {
              const bh = Zh(Bh, oh, hh);
              bh && !kh.has(bh) && xh.push(bh)
            }
            Oh().forEachChild(Rh, nh)
          };
        nh(Rh)
      }
      return [...bh].sort()
    }
  },
  55372: hh => {
    function bh(hh) {
      var bh = new Error("Cannot find module '" + hh + "'");
      throw bh.code = "MODULE_NOT_FOUND", bh
    }
    bh.keys = () => [], bh.resolve = bh, bh.id = 55372, hh.exports = bh
  },
  55362: () => {},
  55339: () => {},
  55378: () => {},
  55355: () => {},
  55348: () => {},
  55332: () => {},
  55370: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);