export const id = 368;
export const ids = [368];
export const modules = {
  55675: (KK, wK, iK) => {
    iK.d(wK, {
      collectImportedWorldCodePluginNames: () => QK
    });
    var pK = iK(4988),
      aK = iK(42973),
      AK = iK(55390),
      XK = iK.n(AK);

    function VK(KK) {
      return XK().isImportDeclaration(KK) && XK().isStringLiteral(KK.moduleSpecifier) && function(KK) {
        const wK = KK.importClause;
        if (!wK) return !0;
        if (wK.isTypeOnly) return !1;
        const iK = wK.namedBindings;
        return !(iK && !XK().isNamespaceImport(iK)) || !!wK.name || iK.elements.some((KK => !KK.isTypeOnly))
      }(KK) || XK().isExportDeclaration(KK) && KK.moduleSpecifier && XK().isStringLiteral(KK.moduleSpecifier) && function(KK) {
        return !KK.isTypeOnly && (!KK.exportClause || !XK().isNamedExports(KK.exportClause) || 0 === KK.exportClause.elements.length || KK.exportClause.elements.some((KK => !KK.isTypeOnly)))
      }(KK) ? KK.moduleSpecifier.text : XK().isImportEqualsDeclaration(KK) && !KK.isTypeOnly && XK().isExternalModuleReference(KK.moduleReference) && KK.moduleReference.expression && XK().isStringLiteral(KK.moduleReference.expression) ? KK.moduleReference.expression.text : XK().isCallExpression(KK) && XK().isIdentifier(KK.expression) && "require" === KK.expression.text && 1 === KK.arguments.length && XK().isStringLiteral(KK.arguments[0]) ? KK.arguments[0].text : void 0
    }

    function rK(KK, wK, iK) {
      if (!wK.startsWith("./") && !wK.startsWith("../")) return;
      const aK = ((KK.includes("/") ? KK.slice(0, KK.lastIndexOf("/") + 1) : "") + wK).split("/"),
        AK = [];
      for (const pK of aK)
        if ("" !== pK && "." !== pK)
          if (".." !== pK) AK.push(pK);
          else {
            if (0 === AK.length) return;
            AK.pop()
          } const XK = AK.join("/");
      for (const VK of [XK, `${XK}.ts`, `${XK}.js`])
        if (VK in iK && !(0, pK.h)(VK)) return VK
    }

    function QK(KK) {
      const wK = new Set,
        iK = (0, aK.e)(KK);
      if (!iK) return [];
      const pK = [iK],
        AK = new Set;
      for (; pK.length > 0;) {
        const iK = pK.pop();
        if (!iK || AK.has(iK)) continue;
        AK.add(iK);
        const QK = XK().createSourceFile(iK, KK[iK], XK().ScriptTarget.Latest, !1),
          WK = QK => {
            const UK = VK(QK),
              vK = UK ? (0, aK.u)(UK) : null;
            if (vK) wK.add(vK);
            else if (UK) {
              const wK = rK(iK, UK, KK);
              wK && !AK.has(wK) && pK.push(wK)
            }
            XK().forEachChild(QK, WK)
          };
        WK(QK)
      }
      return [...wK].sort()
    }
  },
  55431: KK => {
    function wK(KK) {
      var wK = new Error("Cannot find module '" + KK + "'");
      throw wK.code = "MODULE_NOT_FOUND", wK
    }
    wK.keys = () => [], wK.resolve = wK, wK.id = 55431, KK.exports = wK
  },
  55416: () => {},
  55400: () => {},
  55439: () => {},
  55412: () => {},
  55404: () => {},
  55395: () => {},
  55424: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);