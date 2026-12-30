export const id = 368;
export const ids = [368];
export const modules = {
  55536: (ww, dw, xw) => {
    xw.d(dw, {
      collectImportedWorldCodePluginNames: () => Sw
    });
    var sw = xw(4987),
      Kw = xw(43033),
      ow = xw(55227),
      vw = xw.n(ow);

    function Ow(ww) {
      return vw().isImportDeclaration(ww) && vw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
        const dw = ww.importClause;
        if (!dw) return !0;
        if (dw.isTypeOnly) return !1;
        const xw = dw.namedBindings;
        return !(xw && !vw().isNamespaceImport(xw)) || !!dw.name || xw.elements.some((ww => !ww.isTypeOnly))
      }(ww) || vw().isExportDeclaration(ww) && ww.moduleSpecifier && vw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
        return !ww.isTypeOnly && (!ww.exportClause || !vw().isNamedExports(ww.exportClause) || 0 === ww.exportClause.elements.length || ww.exportClause.elements.some((ww => !ww.isTypeOnly)))
      }(ww) ? ww.moduleSpecifier.text : vw().isImportEqualsDeclaration(ww) && !ww.isTypeOnly && vw().isExternalModuleReference(ww.moduleReference) && ww.moduleReference.expression && vw().isStringLiteral(ww.moduleReference.expression) ? ww.moduleReference.expression.text : vw().isCallExpression(ww) && vw().isIdentifier(ww.expression) && "require" === ww.expression.text && 1 === ww.arguments.length && vw().isStringLiteral(ww.arguments[0]) ? ww.arguments[0].text : void 0
    }

    function Ww(ww, dw, xw) {
      if (!dw.startsWith("./") && !dw.startsWith("../")) return;
      const Kw = ((ww.includes("/") ? ww.slice(0, ww.lastIndexOf("/") + 1) : "") + dw).split("/"),
        ow = [];
      for (const sw of Kw)
        if ("" !== sw && "." !== sw)
          if (".." !== sw) ow.push(sw);
          else {
            if (0 === ow.length) return;
            ow.pop()
          } const vw = ow.join("/");
      for (const Ow of [vw, `${vw}.ts`, `${vw}.js`])
        if (Ow in xw && !(0, sw.n)(Ow)) return Ow
    }

    function Sw(ww) {
      const dw = new Set,
        xw = (0, Kw.b)(ww);
      if (!xw) return [];
      const sw = [xw],
        ow = new Set;
      for (; sw.length > 0;) {
        const xw = sw.pop();
        if (!xw || ow.has(xw)) continue;
        ow.add(xw);
        const Sw = vw().createSourceFile(xw, ww[xw], vw().ScriptTarget.Latest, !1),
          Cw = Sw => {
            const Hw = Ow(Sw),
              bw = Hw ? (0, Kw.p)(Hw) : null;
            if (bw) dw.add(bw);
            else if (Hw) {
              const dw = Ww(xw, Hw, ww);
              dw && !ow.has(dw) && sw.push(dw)
            }
            vw().forEachChild(Sw, Cw)
          };
        Cw(Sw)
      }
      return [...dw].sort()
    }
  },
  55277: ww => {
    function dw(ww) {
      var dw = new Error("Cannot find module '" + ww + "'");
      throw dw.code = "MODULE_NOT_FOUND", dw
    }
    dw.keys = () => [], dw.resolve = dw, dw.id = 55277, ww.exports = dw
  },
  55261: () => {},
  55244: () => {},
  55284: () => {},
  55257: () => {},
  55252: () => {},
  55235: () => {},
  55268: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);