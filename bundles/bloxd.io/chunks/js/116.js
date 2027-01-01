export const id = 116;
export const ids = [116];
export const modules = {
  8626: CC => {
    function FC(CC) {
      return CC instanceof Map ? CC.clear = CC.delete = CC.set = function() {
        throw new Error("map is read-only")
      } : CC instanceof Set && (CC.add = CC.clear = CC.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(CC), Object.getOwnPropertyNames(CC).forEach((zC => {
        const IC = CC[zC],
          wC = typeof IC;
        "object" !== wC && "function" !== wC || Object.isFrozen(IC) || FC(IC)
      })), CC
    }
    class zC {
      constructor(CC) {
        void 0 === CC.data && (CC.data = {}), this.data = CC.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function IC(CC) {
      return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function wC(CC) {
      const FC = Object.create(null);
      for (const cC in CC) FC[cC] = CC[cC];
      for (var zC = arguments.length, IC = new Array(zC > 1 ? zC - 1 : 0), wC = 1; wC < zC; wC++) IC[wC - 1] = arguments[wC];
      return IC.forEach((function(CC) {
        for (const zC in CC) FC[zC] = CC[zC]
      })), FC
    }
    const cC = CC => !!CC.scope,
      gC = (CC, FC) => {
        let {
          prefix: zC
        } = FC;
        if (CC.startsWith("language:")) return CC.replace("language:", "language-");
        if (CC.includes(".")) {
          const FC = CC.split(".");
          return [`${zC}${FC.shift()}`, ...FC.map(((CC, FC) => `${CC}${"_".repeat(FC+1)}`))].join(" ")
        }
        return `${zC}${CC}`
      };
    class yC {
      constructor(CC, FC) {
        this.buffer = "", this.classPrefix = FC.classPrefix, CC.walk(this)
      }
      addText(CC) {
        this.buffer += IC(CC)
      }
      openNode(CC) {
        if (!cC(CC)) return;
        const FC = gC(CC.scope, {
          prefix: this.classPrefix
        });
        this.span(FC)
      }
      closeNode(CC) {
        cC(CC) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(CC) {
        this.buffer += `<span class="${CC}">`
      }
    }
    const kC = function() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const FC = {
        children: []
      };
      return Object.assign(FC, CC), FC
    };
    class GC {
      constructor() {
        this.rootNode = kC(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(CC) {
        this.top.children.push(CC)
      }
      openNode(CC) {
        const FC = kC({
          scope: CC
        });
        this.add(FC), this.stack.push(FC)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.rootNode, null, 4)
      }
      walk(CC) {
        return this.constructor._walk(CC, this.rootNode)
      }
      static _walk(CC, FC) {
        return "string" === typeof FC ? CC.addText(FC) : FC.children && (CC.openNode(FC), FC.children.forEach((FC => this._walk(CC, FC))), CC.closeNode(FC)), CC
      }
      static _collapse(CC) {
        "string" !== typeof CC && CC.children && (CC.children.every((CC => "string" === typeof CC)) ? CC.children = [CC.children.join("")] : CC.children.forEach((CC => {
          GC._collapse(CC)
        })))
      }
    }
    class vC extends GC {
      constructor(CC) {
        super(), this.options = CC
      }
      addText(CC) {
        "" !== CC && this.add(CC)
      }
      startScope(CC) {
        this.openNode(CC)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(CC, FC) {
        const zC = CC.root;
        FC && (zC.scope = `language:${FC}`), this.add(zC)
      }
      toHTML() {
        return new yC(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function pC(CC) {
      return CC ? "string" === typeof CC ? CC : CC.source : null
    }

    function nC(CC) {
      return iC("(?=", CC, ")")
    }

    function MC(CC) {
      return iC("(?:", CC, ")*")
    }

    function NC(CC) {
      return iC("(?:", CC, ")?")
    }

    function iC() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      return FC.map((CC => pC(CC))).join("")
    }

    function tC(CC) {
      const FC = CC[CC.length - 1];
      return "object" === typeof FC && FC.constructor === Object ? (CC.splice(CC.length - 1, 1), FC) : {}
    }

    function JC() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      return "(" + (tC(FC).capture ? "" : "?:") + FC.map((CC => pC(CC))).join("|") + ")"
    }

    function fC(CC) {
      return new RegExp(CC.toString() + "|").exec("").length - 1
    }

    function UC(CC, FC) {
      const zC = CC && CC.exec(FC);
      return zC && 0 === zC.index
    }
    const SC = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function PC(CC, FC) {
      let {
        joinWith: zC
      } = FC, IC = 0;
      return CC.map((CC => {
        IC += 1;
        const FC = IC;
        let zC = pC(CC),
          wC = "";
        for (; zC.length > 0;) {
          const CC = SC.exec(zC);
          if (!CC) {
            wC += zC;
            break
          }
          wC += zC.substring(0, CC.index), zC = zC.substring(CC.index + CC[0].length), "\\" === CC[0][0] && CC[1] ? wC += "\\" + String(Number(CC[1]) + FC) : (wC += CC[0], "(" === CC[0] && IC++)
        }
        return wC
      })).map((CC => `(${CC})`)).join(zC)
    }
    const WC = "[a-zA-Z]\\w*",
      VC = "[a-zA-Z_]\\w*",
      aC = "\\b\\d+(\\.\\d+)?",
      HC = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      RC = "\\b(0b[01]+)",
      OC = {
        Gn: "\\\\[\\s\\S]",
        relevance: 0
      },
      bC = {
        scope: "string",
        Gn: "'",
        end: "'",
        illegal: "\\n",
        contains: [OC]
      },
      xC = {
        scope: "string",
        Gn: '"',
        end: '"',
        illegal: "\\n",
        contains: [OC]
      },
      ZC = function(CC, FC) {
        const zC = wC({
          scope: "comment",
          Gn: CC,
          end: FC,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        zC.contains.push({
          scope: "doctag",
          Gn: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const IC = JC("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return zC.contains.push({
          Gn: iC(/[ ]+/, "(", IC, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), zC
      },
      EC = ZC("//", "$"),
      QC = ZC("/\\*", "\\*/"),
      DC = ZC("#", "$"),
      uC = {
        scope: "number",
        Gn: aC,
        relevance: 0
      },
      qC = {
        scope: "number",
        Gn: HC,
        relevance: 0
      },
      dC = {
        scope: "number",
        Gn: RC,
        relevance: 0
      },
      hC = {
        scope: "regexp",
        Gn: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [OC, {
          Gn: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [OC]
        }]
      },
      TC = {
        scope: "title",
        Gn: WC,
        relevance: 0
      },
      BC = {
        scope: "title",
        Gn: VC,
        relevance: 0
      },
      XC = {
        Gn: "\\.\\s*" + VC,
        relevance: 0
      };
    var mC = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: bC,
      BACKSLASH_ESCAPE: OC,
      BINARY_NUMBER_MODE: dC,
      BINARY_NUMBER_RE: RC,
      COMMENT: ZC,
      C_BLOCK_COMMENT_MODE: QC,
      C_LINE_COMMENT_MODE: EC,
      C_NUMBER_MODE: qC,
      C_NUMBER_RE: HC,
      END_SAME_AS_BEGIN: function(CC) {
        return Object.assign(CC, {
          "on:begin": (CC, FC) => {
            FC.data._beginMatch = CC[1]
          },
          "on:end": (CC, FC) => {
            FC.data._beginMatch !== CC[1] && FC.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: DC,
      IDENT_RE: WC,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: XC,
      NUMBER_MODE: uC,
      NUMBER_RE: aC,
      PHRASAL_WORDS_MODE: {
        Gn: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: xC,
      REGEXP_MODE: hC,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const FC = /^#![ ]*\//;
        return CC.binary && (CC.Gn = iC(FC, /.*\b/, CC.binary, /\b.*/)), wC({
          scope: "meta",
          Gn: FC,
          end: /$/,
          relevance: 0,
          "on:begin": (CC, FC) => {
            0 !== CC.index && FC.ignoreMatch()
          }
        }, CC)
      },
      TITLE_MODE: TC,
      UNDERSCORE_IDENT_RE: VC,
      UNDERSCORE_TITLE_MODE: BC
    });

    function LC(CC, FC) {
      "." === CC.input[CC.index - 1] && FC.ignoreMatch()
    }

    function lC(CC, FC) {
      void 0 !== CC.className && (CC.scope = CC.className, delete CC.className)
    }

    function eC(CC, FC) {
      FC && CC.beginKeywords && (CC.Gn = "\\b(" + CC.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", CC.__beforeBegin = LC, CC.keywords = CC.keywords || CC.beginKeywords, delete CC.beginKeywords, void 0 === CC.relevance && (CC.relevance = 0))
    }

    function sC(CC, FC) {
      Array.isArray(CC.illegal) && (CC.illegal = JC(...CC.illegal))
    }

    function jC(CC, FC) {
      if (CC.match) {
        if (CC.Gn || CC.end) throw new Error("begin & end are not supported with match");
        CC.Gn = CC.match, delete CC.match
      }
    }

    function KC(CC, FC) {
      void 0 === CC.relevance && (CC.relevance = 1)
    }
    const YC = (CC, FC) => {
        if (!CC.beforeMatch) return;
        if (CC.starts) throw new Error("beforeMatch cannot be used with starts");
        const zC = Object.assign({}, CC);
        Object.keys(CC).forEach((FC => {
          delete CC[FC]
        })), CC.keywords = zC.keywords, CC.Gn = iC(zC.beforeMatch, nC(zC.Gn)), CC.starts = {
          relevance: 0,
          contains: [Object.assign(zC, {
            endsParent: !0
          })]
        }, CC.relevance = 0, delete zC.beforeMatch
      },
      rC = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function AC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const IC = Object.create(null);
      return "string" === typeof CC ? wC(zC, CC.split(" ")) : Array.isArray(CC) ? wC(zC, CC) : Object.keys(CC).forEach((function(zC) {
        Object.assign(IC, AC(CC[zC], FC, zC))
      })), IC;

      function wC(CC, zC) {
        FC && (zC = zC.map((CC => CC.toLowerCase()))), zC.forEach((function(FC) {
          const zC = FC.split("|");
          IC[zC[0]] = [CC, oC(zC[0], zC[1])]
        }))
      }
    }

    function oC(CC, FC) {
      return FC ? Number(FC) : CF(CC) ? 0 : 1
    }

    function CF(CC) {
      return rC.includes(CC.toLowerCase())
    }
    const FF = {},
      zF = CC => {
        console.error(CC)
      },
      IF = function(CC) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        console.log(`WARN: ${CC}`, ...zC)
      },
      wF = (CC, FC) => {
        FF[`${CC}/${FC}`] || (console.log(`Deprecated as of ${CC}. ${FC}`), FF[`${CC}/${FC}`] = !0)
      },
      cF = new Error;

    function gF(CC, FC, zC) {
      let {
        key: IC
      } = zC, wC = 0;
      const cC = CC[IC],
        gC = {},
        yC = {};
      for (let kC = 1; kC <= FC.length; kC++) yC[kC + wC] = cC[kC], gC[kC + wC] = !0, wC += fC(FC[kC - 1]);
      CC[IC] = yC, CC[IC]._emit = gC, CC[IC]._multi = !0
    }

    function yF(CC) {
      if (Array.isArray(CC.Gn)) {
        if (CC.skip || CC.excludeBegin || CC.returnBegin) throw zF("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), cF;
        if ("object" !== typeof CC.beginScope || null === CC.beginScope) throw zF("beginScope must be object"), cF;
        gF(CC, CC.Gn, {
          key: "beginScope"
        }), CC.Gn = PC(CC.Gn, {
          joinWith: ""
        })
      }
    }

    function kF(CC) {
      if (Array.isArray(CC.end)) {
        if (CC.skip || CC.excludeEnd || CC.returnEnd) throw zF("skip, excludeEnd, returnEnd not compatible with endScope: {}"), cF;
        if ("object" !== typeof CC.endScope || null === CC.endScope) throw zF("endScope must be object"), cF;
        gF(CC, CC.end, {
          key: "endScope"
        }), CC.end = PC(CC.end, {
          joinWith: ""
        })
      }
    }

    function GF(CC) {
      CC.scope && "object" === typeof CC.scope && null !== CC.scope && (CC.beginScope = CC.scope, delete CC.scope)
    }

    function vF(CC) {
      GF(CC), "string" === typeof CC.beginScope && (CC.beginScope = {
        _wrap: CC.beginScope
      }), "string" === typeof CC.endScope && (CC.endScope = {
        _wrap: CC.endScope
      }), yF(CC), kF(CC)
    }

    function pF(CC) {
      function FC(FC, zC) {
        return new RegExp(pC(FC), "m" + (CC.case_insensitive ? "i" : "") + (CC.unicodeRegex ? "u" : "") + (zC ? "g" : ""))
      }
      class zC {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(CC, FC) {
          FC.position = this.position++, this.matchIndexes[this.matchAt] = FC, this.regexes.push([FC, CC]), this.matchAt += fC(CC) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const CC = this.regexes.map((CC => CC[1]));
          this.matcherRe = FC(PC(CC, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(CC) {
          this.matcherRe.lastIndex = this.lastIndex;
          const FC = this.matcherRe.exec(CC);
          if (!FC) return null;
          const zC = FC.findIndex(((CC, FC) => FC > 0 && void 0 !== CC)),
            IC = this.matchIndexes[zC];
          return FC.splice(0, zC), Object.assign(FC, IC)
        }
      }
      class IC {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(CC) {
          if (this.multiRegexes[CC]) return this.multiRegexes[CC];
          const FC = new zC;
          return this.rules.slice(CC).forEach((CC => {
            let [zC, IC] = CC;
            return FC.addRule(zC, IC)
          })), FC.compile(), this.multiRegexes[CC] = FC, FC
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(CC, FC) {
          this.rules.push([CC, FC]), "Gn" === FC.type && this.count++
        }
        exec(CC) {
          const FC = this.getMatcher(this.regexIndex);
          FC.lastIndex = this.lastIndex;
          let zC = FC.exec(CC);
          if (this.resumingScanAtSamePosition())
            if (zC && zC.index === this.lastIndex);
            else {
              const FC = this.getMatcher(0);
              FC.lastIndex = this.lastIndex + 1, zC = FC.exec(CC)
            } return zC && (this.regexIndex += zC.position + 1, this.regexIndex === this.count && this.considerAll()), zC
        }
      }

      function cC(CC) {
        const FC = new IC;
        return CC.contains.forEach((CC => FC.addRule(CC.Gn, {
          rule: CC,
          type: "Gn"
        }))), CC.terminatorEnd && FC.addRule(CC.terminatorEnd, {
          type: "end"
        }), CC.illegal && FC.addRule(CC.illegal, {
          type: "illegal"
        }), FC
      }
      if (CC.compilerExtensions || (CC.compilerExtensions = []), CC.contains && CC.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return CC.classNameAliases = wC(CC.classNameAliases || {}),
        function zC(IC, wC) {
          const gC = IC;
          if (IC.isCompiled) return gC;
          [lC, jC, vF, YC].forEach((CC => CC(IC, wC))), CC.compilerExtensions.forEach((CC => CC(IC, wC))), IC.__beforeBegin = null, [eC, sC, KC].forEach((CC => CC(IC, wC))), IC.isCompiled = !0;
          let yC = null;
          return "object" === typeof IC.keywords && IC.keywords.$pattern && (IC.keywords = Object.assign({}, IC.keywords), yC = IC.keywords.$pattern, delete IC.keywords.$pattern), yC = yC || /\w+/, IC.keywords && (IC.keywords = AC(IC.keywords, CC.case_insensitive)), gC.keywordPatternRe = FC(yC, !0), wC && (IC.Gn || (IC.Gn = /\B|\b/), gC.beginRe = FC(gC.Gn), IC.end || IC.endsWithParent || (IC.end = /\B|\b/), IC.end && (gC.endRe = FC(gC.end)), gC.terminatorEnd = pC(gC.end) || "", IC.endsWithParent && wC.terminatorEnd && (gC.terminatorEnd += (IC.end ? "|" : "") + wC.terminatorEnd)), IC.illegal && (gC.illegalRe = FC(IC.illegal)), IC.contains || (IC.contains = []), IC.contains = [].concat(...IC.contains.map((function(CC) {
            return MF("self" === CC ? IC : CC)
          }))), IC.contains.forEach((function(CC) {
            zC(CC, gC)
          })), IC.starts && zC(IC.starts, wC), gC.matcher = cC(gC), gC
        }(CC)
    }

    function nF(CC) {
      return !!CC && (CC.endsWithParent || nF(CC.starts))
    }

    function MF(CC) {
      return CC.variants && !CC.cachedVariants && (CC.cachedVariants = CC.variants.map((function(FC) {
        return wC(CC, {
          variants: null
        }, FC)
      }))), CC.cachedVariants ? CC.cachedVariants : nF(CC) ? wC(CC, {
        starts: CC.starts ? wC(CC.starts) : null
      }) : Object.isFrozen(CC) ? wC(CC) : CC
    }
    class NF extends Error {
      constructor(CC, FC) {
        super(CC), this.name = "HTMLInjectionError", this.html = FC
      }
    }
    const iF = IC,
      tF = wC,
      JF = Symbol("nomatch"),
      fF = function(CC) {
        const IC = Object.create(null),
          wC = Object.create(null),
          cC = [];
        let gC = !0;
        const yC = "Could not find the language '{}', did you forget to load/include a language module?",
          kC = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let GC = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: vC
        };

        function pC(CC) {
          return GC.noHighlightRe.test(CC)
        }

        function tC(CC) {
          let FC = CC.className + " ";
          FC += CC.parentNode ? CC.parentNode.className : "";
          const zC = GC.languageDetectRe.exec(FC);
          if (zC) {
            const FC = OC(zC[1]);
            return FC || (IF(yC.replace("{}", zC[1])), IF("Falling back to no-highlight mode for this block.", CC)), FC ? zC[1] : "no-highlight"
          }
          return FC.split(/\s+/).find((CC => pC(CC) || OC(CC)))
        }

        function fC(CC, FC, zC) {
          let IC = "",
            wC = "";
          "object" === typeof FC ? (IC = CC, zC = FC.ignoreIllegals, wC = FC.language) : (wF("10.7.0", "highlight(lang, code, ...args) has been deprecated."), wF("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), wC = CC, IC = FC), void 0 === zC && (zC = !0);
          const cC = {
            code: IC,
            language: wC
          };
          EC("before:highlight", cC);
          const gC = cC.result ? cC.result : SC(cC.language, cC.code, zC);
          return gC.code = cC.code, EC("after:highlight", gC), gC
        }

        function SC(CC, FC, wC, cC) {
          const kC = Object.create(null);

          function vC() {
            if (!xC.keywords) return void EC.addText(QC);
            let CC = 0;
            xC.keywordPatternRe.lastIndex = 0;
            let FC = xC.keywordPatternRe.exec(QC),
              zC = "";
            for (; FC;) {
              zC += QC.substring(CC, FC.index);
              const wC = HC.case_insensitive ? FC[0].toLowerCase() : FC[0],
                cC = (IC = wC, xC.keywords[IC]);
              if (cC) {
                const [CC, IC] = cC;
                if (EC.addText(zC), zC = "", kC[wC] = (kC[wC] || 0) + 1, kC[wC] <= 7 && (DC += IC), CC.startsWith("_")) zC += FC[0];
                else {
                  const zC = HC.classNameAliases[CC] || CC;
                  MC(FC[0], zC)
                }
              } else zC += FC[0];
              CC = xC.keywordPatternRe.lastIndex, FC = xC.keywordPatternRe.exec(QC)
            }
            var IC;
            zC += QC.substring(CC), EC.addText(zC)
          }

          function pC() {
            if ("" === QC) return;
            let CC = null;
            if ("string" === typeof xC.subLanguage) {
              if (!IC[xC.subLanguage]) return void EC.addText(QC);
              CC = SC(xC.subLanguage, QC, !0, ZC[xC.subLanguage]), ZC[xC.subLanguage] = CC._top
            } else CC = WC(QC, xC.subLanguage.length ? xC.subLanguage : null);
            xC.relevance > 0 && (DC += CC.relevance), EC.__addSublanguage(CC._emitter, CC.language)
          }

          function nC() {
            null != xC.subLanguage ? pC() : vC(), QC = ""
          }

          function MC(CC, FC) {
            "" !== CC && (EC.startScope(FC), EC.addText(CC), EC.endScope())
          }

          function NC(CC, FC) {
            let zC = 1;
            const IC = FC.length - 1;
            for (; zC <= IC;) {
              if (!CC._emit[zC]) {
                zC++;
                continue
              }
              const IC = HC.classNameAliases[CC[zC]] || CC[zC],
                wC = FC[zC];
              IC ? MC(wC, IC) : (QC = wC, vC(), QC = ""), zC++
            }
          }

          function iC(CC, FC) {
            return CC.scope && "string" === typeof CC.scope && EC.openNode(HC.classNameAliases[CC.scope] || CC.scope), CC.beginScope && (CC.beginScope._wrap ? (MC(QC, HC.classNameAliases[CC.beginScope._wrap] || CC.beginScope._wrap), QC = "") : CC.beginScope._multi && (NC(CC.beginScope, FC), QC = "")), xC = Object.create(CC, {
              parent: {
                value: xC
              }
            }), xC
          }

          function tC(CC, FC, IC) {
            let wC = UC(CC.endRe, IC);
            if (wC) {
              if (CC["on:end"]) {
                const IC = new zC(CC);
                CC["on:end"](FC, IC), IC.isMatchIgnored && (wC = !1)
              }
              if (wC) {
                for (; CC.endsParent && CC.parent;) CC = CC.parent;
                return CC
              }
            }
            if (CC.endsWithParent) return tC(CC.parent, FC, IC)
          }

          function JC(CC) {
            return 0 === xC.matcher.regexIndex ? (QC += CC[0], 1) : (dC = !0, 0)
          }

          function fC(CC) {
            const FC = CC[0],
              IC = CC.rule,
              wC = new zC(IC),
              cC = [IC.__beforeBegin, IC["on:begin"]];
            for (const zC of cC)
              if (zC && (zC(CC, wC), wC.isMatchIgnored)) return JC(FC);
            return IC.skip ? QC += FC : (IC.excludeBegin && (QC += FC), nC(), IC.returnBegin || IC.excludeBegin || (QC = FC)), iC(IC, CC), IC.returnBegin ? 0 : FC.length
          }

          function PC(CC) {
            const zC = CC[0],
              IC = FC.substring(CC.index),
              wC = tC(xC, CC, IC);
            if (!wC) return JF;
            const cC = xC;
            xC.endScope && xC.endScope._wrap ? (nC(), MC(zC, xC.endScope._wrap)) : xC.endScope && xC.endScope._multi ? (nC(), NC(xC.endScope, CC)) : cC.skip ? QC += zC : (cC.returnEnd || cC.excludeEnd || (QC += zC), nC(), cC.excludeEnd && (QC = zC));
            do {
              xC.scope && EC.closeNode(), xC.skip || xC.subLanguage || (DC += xC.relevance), xC = xC.parent
            } while (xC !== wC.parent);
            return wC.starts && iC(wC.starts, CC), cC.returnEnd ? 0 : zC.length
          }
          let VC = {};

          function aC(zC, IC) {
            const cC = IC && IC[0];
            if (QC += zC, null == cC) return nC(), 0;
            if ("Gn" === VC.type && "end" === IC.type && VC.index === IC.index && "" === cC) {
              if (QC += FC.slice(IC.index, IC.index + 1), !gC) {
                const FC = new Error(`0 width match regex (${CC})`);
                throw FC.languageName = CC, FC.badRule = VC.rule, FC
              }
              return 1
            }
            if (VC = IC, "Gn" === IC.type) return fC(IC);
            if ("illegal" === IC.type && !wC) {
              const CC = new Error('Illegal lexeme "' + cC + '" for mode "' + (xC.scope || "<unnamed>") + '"');
              throw CC.mode = xC, CC
            }
            if ("end" === IC.type) {
              const CC = PC(IC);
              if (CC !== JF) return CC
            }
            if ("illegal" === IC.type && "" === cC) return QC += "\n", 1;
            if (qC > 1e5 && qC > 3 * IC.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return QC += cC, cC.length
          }
          const HC = OC(CC);
          if (!HC) throw zF(yC.replace("{}", CC)), new Error('Unknown language: "' + CC + '"');
          const RC = pF(HC);
          let bC = "",
            xC = cC || RC;
          const ZC = {},
            EC = new GC.__emitter(GC);
          ! function() {
            const CC = [];
            for (let FC = xC; FC !== HC; FC = FC.parent) FC.scope && CC.unshift(FC.scope);
            CC.forEach((CC => EC.openNode(CC)))
          }();
          let QC = "",
            DC = 0,
            uC = 0,
            qC = 0,
            dC = !1;
          try {
            if (HC.__emitTokens) HC.__emitTokens(FC, EC);
            else {
              for (xC.matcher.considerAll();;) {
                qC++, dC ? dC = !1 : xC.matcher.considerAll(), xC.matcher.lastIndex = uC;
                const CC = xC.matcher.exec(FC);
                if (!CC) break;
                const zC = aC(FC.substring(uC, CC.index), CC);
                uC = CC.index + zC
              }
              aC(FC.substring(uC))
            }
            return EC.finalize(), bC = EC.toHTML(), {
              language: CC,
              value: bC,
              relevance: DC,
              illegal: !1,
              _emitter: EC,
              _top: xC
            }
          } catch (hC) {
            if (hC.message && hC.message.includes("Illegal")) return {
              language: CC,
              value: iF(FC),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: hC.message,
                index: uC,
                context: FC.slice(uC - 100, uC + 100),
                mode: hC.mode,
                resultSoFar: bC
              },
              _emitter: EC
            };
            if (gC) return {
              language: CC,
              value: iF(FC),
              illegal: !1,
              relevance: 0,
              errorRaised: hC,
              _emitter: EC,
              _top: xC
            };
            throw hC
          }
        }

        function PC(CC) {
          const FC = {
            value: iF(CC),
            illegal: !1,
            relevance: 0,
            _top: kC,
            _emitter: new GC.__emitter(GC)
          };
          return FC._emitter.addText(CC), FC
        }

        function WC(CC, FC) {
          FC = FC || GC.languages || Object.keys(IC);
          const zC = PC(CC),
            wC = FC.filter(OC).filter(xC).map((FC => SC(FC, CC, !1)));
          wC.unshift(zC);
          const cC = wC.sort(((CC, FC) => {
              if (CC.relevance !== FC.relevance) return FC.relevance - CC.relevance;
              if (CC.language && FC.language) {
                if (OC(CC.language).supersetOf === FC.language) return 1;
                if (OC(FC.language).supersetOf === CC.language) return -1
              }
              return 0
            })),
            [gC, yC] = cC,
            kC = gC;
          return kC.secondBest = yC, kC
        }

        function VC(CC, FC, zC) {
          const IC = FC && wC[FC] || zC;
          CC.classList.add("hljs"), CC.classList.add(`language-${IC}`)
        }

        function aC(CC) {
          let FC = null;
          const zC = tC(CC);
          if (pC(zC)) return;
          if (EC("before:highlightElement", {
              el: CC,
              language: zC
            }), CC.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", CC);
          if (CC.children.length > 0 && (GC.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(CC)), GC.throwUnescapedHTML)) {
            throw new NF("One of your code blocks includes unescaped HTML.", CC.innerHTML)
          }
          FC = CC;
          const IC = FC.textContent,
            wC = zC ? fC(IC, {
              language: zC,
              ignoreIllegals: !0
            }) : WC(IC);
          CC.innerHTML = wC.value, CC.dataset.highlighted = "yes", VC(CC, zC, wC.language), CC.result = {
            language: wC.language,
            re: wC.relevance,
            relevance: wC.relevance
          }, wC.secondBest && (CC.secondBest = {
            language: wC.secondBest.language,
            relevance: wC.secondBest.relevance
          }), EC("after:highlightElement", {
            el: CC,
            result: wC,
            text: IC
          })
        }
        let HC = !1;

        function RC() {
          if ("loading" === document.readyState) return HC || window.addEventListener("DOMContentLoaded", (function() {
            RC()
          }), !1), void(HC = !0);
          document.querySelectorAll(GC.cssSelector).forEach(aC)
        }

        function OC(CC) {
          return CC = (CC || "").toLowerCase(), IC[CC] || IC[wC[CC]]
        }

        function bC(CC, FC) {
          let {
            languageName: zC
          } = FC;
          "string" === typeof CC && (CC = [CC]), CC.forEach((CC => {
            wC[CC.toLowerCase()] = zC
          }))
        }

        function xC(CC) {
          const FC = OC(CC);
          return FC && !FC.disableAutodetect
        }

        function ZC(CC) {
          CC["before:highlightBlock"] && !CC["before:highlightElement"] && (CC["before:highlightElement"] = FC => {
            CC["before:highlightBlock"](Object.assign({
              block: FC.el
            }, FC))
          }), CC["after:highlightBlock"] && !CC["after:highlightElement"] && (CC["after:highlightElement"] = FC => {
            CC["after:highlightBlock"](Object.assign({
              block: FC.el
            }, FC))
          })
        }

        function EC(CC, FC) {
          const zC = CC;
          cC.forEach((function(CC) {
            CC[zC] && CC[zC](FC)
          }))
        }
        Object.assign(CC, {
          highlight: fC,
          highlightAuto: WC,
          highlightAll: RC,
          highlightElement: aC,
          highlightBlock: function(CC) {
            return wF("10.7.0", "highlightBlock will be removed entirely in v12.0"), wF("10.7.0", "Please use highlightElement now."), aC(CC)
          },
          configure: function(CC) {
            GC = tF(GC, CC)
          },
          initHighlighting: () => {
            RC(), wF("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            RC(), wF("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(FC, zC) {
            let wC = null;
            try {
              wC = zC(CC)
            } catch (cC) {
              if (zF("Language definition for '{}' could not be registered.".replace("{}", FC)), !gC) throw cC;
              zF(cC), wC = kC
            }
            wC.name || (wC.name = FC), IC[FC] = wC, wC.rawDefinition = zC.bind(null, CC), wC.aliases && bC(wC.aliases, {
              languageName: FC
            })
          },
          unregisterLanguage: function(CC) {
            delete IC[CC];
            for (const FC of Object.keys(wC)) wC[FC] === CC && delete wC[FC]
          },
          listLanguages: function() {
            return Object.keys(IC)
          },
          getLanguage: OC,
          registerAliases: bC,
          autoDetection: xC,
          inherit: tF,
          addPlugin: function(CC) {
            ZC(CC), cC.push(CC)
          },
          removePlugin: function(CC) {
            const FC = cC.indexOf(CC); - 1 !== FC && cC.splice(FC, 1)
          }
        }), CC.debugMode = function() {
          gC = !1
        }, CC.safeMode = function() {
          gC = !0
        }, CC.versionString = "11.11.1", CC.regex = {
          concat: iC,
          lookahead: nC,
          either: JC,
          optional: NC,
          anyNumberOfTimes: MC
        };
        for (const zC in mC) "object" === typeof mC[zC] && FC(mC[zC]);
        return Object.assign(CC, mC), CC
      },
      UF = fF({});
    UF.newInstance = () => fF({}), CC.exports = UF, UF.HighlightJS = UF, UF.default = UF
  },
  8617: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = zC(8626)
  },
  8629: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC
    });
    const IC = "[A-Za-z$_][0-9A-Za-z$_]*",
      wC = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      cC = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      gC = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      yC = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kC = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      GC = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      vC = [].concat(kC, gC, yC);

    function pC(CC) {
      const FC = CC.regex,
        zC = (CC, FC) => {
          let {
            after: zC
          } = FC;
          const IC = "</" + CC[0].slice(1);
          return -1 !== CC.input.indexOf(IC, zC)
        },
        pC = IC,
        nC = "<>",
        MC = "</>",
        NC = {
          Gn: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (CC, FC) => {
            const IC = CC[0].length + CC.index,
              wC = CC.input[IC];
            if ("<" === wC || "," === wC) return void FC.ignoreMatch();
            let cC;
            ">" === wC && (zC(CC, {
              after: IC
            }) || FC.ignoreMatch());
            const gC = CC.input.substring(IC);
            ((cC = gC.match(/^\s*=/)) || (cC = gC.match(/^\s+extends\s+/)) && 0 === cC.index) && FC.ignoreMatch()
          }
        },
        iC = {
          $pattern: IC,
          keyword: wC,
          literal: cC,
          built_in: vC,
          "variable.language": GC
        },
        tC = "[0-9](_?[0-9])*",
        JC = `\\.(${tC})`,
        fC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        UC = {
          className: "number",
          variants: [{
            Gn: `(\\b(${fC})((${JC})|\\.)?|(${JC}))[eE][+-]?(${tC})\\b`
          }, {
            Gn: `\\b(${fC})\\b((${JC})\\b|\\.)?|(${JC})\\b`
          }, {
            Gn: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Gn: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Gn: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Gn: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Gn: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        SC = {
          className: "subst",
          Gn: "\\$\\{",
          end: "\\}",
          keywords: iC,
          contains: []
        },
        PC = {
          Gn: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "xml"
          }
        },
        WC = {
          Gn: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "css"
          }
        },
        VC = {
          Gn: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "graphql"
          }
        },
        aC = {
          className: "string",
          Gn: "`",
          end: "`",
          contains: [CC.BACKSLASH_ESCAPE, SC]
        },
        HC = {
          className: "comment",
          variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Gn: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Gn: "@[A-Za-z]+"
              }, {
                className: "type",
                Gn: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Gn: pC + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Gn: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), CC.C_BLOCK_COMMENT_MODE, CC.C_LINE_COMMENT_MODE]
        },
        RC = [CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, PC, WC, VC, aC, {
          match: /\$\d+/
        }, UC];
      SC.contains = RC.concat({
        Gn: /\{/,
        end: /\}/,
        keywords: iC,
        contains: ["self"].concat(RC)
      });
      const OC = [].concat(HC, SC.contains),
        bC = OC.concat([{
          Gn: /(\s*)\(/,
          end: /\)/,
          keywords: iC,
          contains: ["self"].concat(OC)
        }]),
        xC = {
          className: "params",
          Gn: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: iC,
          contains: bC
        },
        ZC = {
          variants: [{
            match: [/class/, /\s+/, pC, /\s+/, /extends/, /\s+/, FC.concat(pC, "(", FC.concat(/\./, pC), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, pC],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        EC = {
          relevance: 0,
          match: FC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...gC, ...yC]
          }
        },
        QC = {
          variants: [{
            match: [/function/, /\s+/, pC, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [xC],
          illegal: /%/
        };
      const DC = {
        match: FC.concat(/\b/, (uC = [...kC, "super", "import"].map((CC => `${CC}\\s*\\(`)), FC.concat("(?!", uC.join("|"), ")")), pC, FC.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var uC;
      const qC = {
          Gn: FC.concat(/\./, FC.lookahead(FC.concat(pC, /(?![0-9A-Za-z$_(])/))),
          end: pC,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        dC = {
          match: [/get|set/, /\s+/, pC, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Gn: /\(\)/
          }, xC]
        },
        hC = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + CC.UNDERSCORE_IDENT_RE + ")\\s*=>",
        TC = {
          match: [/const|var|let/, /\s+/, pC, /\s*/, /=\s*/, /(async\s*)?/, FC.lookahead(hC)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [xC]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: iC,
        exports: {
          PARAMS_CONTAINS: bC,
          CLASS_REFERENCE: EC
        },
        illegal: /#(?![$_A-z])/,
        contains: [CC.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Gn: /^\s*['"]use (strict|asm)['"]/
        }, CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, PC, WC, VC, aC, HC, {
          match: /\$\d+/
        }, UC, EC, {
          scope: "attr",
          match: pC + FC.lookahead(":"),
          relevance: 0
        }, TC, {
          Gn: "(" + CC.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [HC, CC.REGEXP_MODE, {
            className: "function",
            Gn: hC,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Gn: CC.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Gn: /\(\s*\)/,
                skip: !0
              }, {
                Gn: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: iC,
                contains: bC
              }]
            }]
          }, {
            Gn: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Gn: nC,
              end: MC
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Gn: NC.Gn,
              "on:begin": NC.isTrulyOpeningTag,
              end: NC.end
            }],
            subLanguage: "xml",
            contains: [{
              Gn: NC.Gn,
              end: NC.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, QC, {
          beginKeywords: "while if switch catch for"
        }, {
          Gn: "\\b(?!function)" + CC.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [xC, CC.inherit(CC.TITLE_MODE, {
            Gn: pC,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, qC, {
          match: "\\$" + pC,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [xC]
        }, DC, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ZC, dC, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8632: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    const IC = "[A-Za-z$_][0-9A-Za-z$_]*",
      wC = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      cC = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      gC = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      yC = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      kC = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      GC = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      vC = [].concat(kC, gC, yC);

    function pC(CC) {
      const FC = CC.regex,
        zC = (CC, FC) => {
          let {
            after: zC
          } = FC;
          const IC = "</" + CC[0].slice(1);
          return -1 !== CC.input.indexOf(IC, zC)
        },
        pC = IC,
        nC = "<>",
        MC = "</>",
        NC = {
          Gn: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (CC, FC) => {
            const IC = CC[0].length + CC.index,
              wC = CC.input[IC];
            if ("<" === wC || "," === wC) return void FC.ignoreMatch();
            let cC;
            ">" === wC && (zC(CC, {
              after: IC
            }) || FC.ignoreMatch());
            const gC = CC.input.substring(IC);
            ((cC = gC.match(/^\s*=/)) || (cC = gC.match(/^\s+extends\s+/)) && 0 === cC.index) && FC.ignoreMatch()
          }
        },
        iC = {
          $pattern: IC,
          keyword: wC,
          literal: cC,
          built_in: vC,
          "variable.language": GC
        },
        tC = "[0-9](_?[0-9])*",
        JC = `\\.(${tC})`,
        fC = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        UC = {
          className: "number",
          variants: [{
            Gn: `(\\b(${fC})((${JC})|\\.)?|(${JC}))[eE][+-]?(${tC})\\b`
          }, {
            Gn: `\\b(${fC})\\b((${JC})\\b|\\.)?|(${JC})\\b`
          }, {
            Gn: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Gn: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Gn: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Gn: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Gn: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        SC = {
          className: "subst",
          Gn: "\\$\\{",
          end: "\\}",
          keywords: iC,
          contains: []
        },
        PC = {
          Gn: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "xml"
          }
        },
        WC = {
          Gn: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "css"
          }
        },
        VC = {
          Gn: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [CC.BACKSLASH_ESCAPE, SC],
            subLanguage: "graphql"
          }
        },
        aC = {
          className: "string",
          Gn: "`",
          end: "`",
          contains: [CC.BACKSLASH_ESCAPE, SC]
        },
        HC = {
          className: "comment",
          variants: [CC.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Gn: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Gn: "@[A-Za-z]+"
              }, {
                className: "type",
                Gn: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Gn: pC + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Gn: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), CC.C_BLOCK_COMMENT_MODE, CC.C_LINE_COMMENT_MODE]
        },
        RC = [CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, PC, WC, VC, aC, {
          match: /\$\d+/
        }, UC];
      SC.contains = RC.concat({
        Gn: /\{/,
        end: /\}/,
        keywords: iC,
        contains: ["self"].concat(RC)
      });
      const OC = [].concat(HC, SC.contains),
        bC = OC.concat([{
          Gn: /(\s*)\(/,
          end: /\)/,
          keywords: iC,
          contains: ["self"].concat(OC)
        }]),
        xC = {
          className: "params",
          Gn: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: iC,
          contains: bC
        },
        ZC = {
          variants: [{
            match: [/class/, /\s+/, pC, /\s+/, /extends/, /\s+/, FC.concat(pC, "(", FC.concat(/\./, pC), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, pC],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        EC = {
          relevance: 0,
          match: FC.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...gC, ...yC]
          }
        },
        QC = {
          variants: [{
            match: [/function/, /\s+/, pC, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [xC],
          illegal: /%/
        };
      const DC = {
        match: FC.concat(/\b/, (uC = [...kC, "super", "import"].map((CC => `${CC}\\s*\\(`)), FC.concat("(?!", uC.join("|"), ")")), pC, FC.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var uC;
      const qC = {
          Gn: FC.concat(/\./, FC.lookahead(FC.concat(pC, /(?![0-9A-Za-z$_(])/))),
          end: pC,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        dC = {
          match: [/get|set/, /\s+/, pC, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Gn: /\(\)/
          }, xC]
        },
        hC = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + CC.UNDERSCORE_IDENT_RE + ")\\s*=>",
        TC = {
          match: [/const|var|let/, /\s+/, pC, /\s*/, /=\s*/, /(async\s*)?/, FC.lookahead(hC)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [xC]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: iC,
        exports: {
          PARAMS_CONTAINS: bC,
          CLASS_REFERENCE: EC
        },
        illegal: /#(?![$_A-z])/,
        contains: [CC.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Gn: /^\s*['"]use (strict|asm)['"]/
        }, CC.APOS_STRING_MODE, CC.QUOTE_STRING_MODE, PC, WC, VC, aC, HC, {
          match: /\$\d+/
        }, UC, EC, {
          scope: "attr",
          match: pC + FC.lookahead(":"),
          relevance: 0
        }, TC, {
          Gn: "(" + CC.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [HC, CC.REGEXP_MODE, {
            className: "function",
            Gn: hC,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Gn: CC.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Gn: /\(\s*\)/,
                skip: !0
              }, {
                Gn: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: iC,
                contains: bC
              }]
            }]
          }, {
            Gn: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Gn: nC,
              end: MC
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Gn: NC.Gn,
              "on:begin": NC.isTrulyOpeningTag,
              end: NC.end
            }],
            subLanguage: "xml",
            contains: [{
              Gn: NC.Gn,
              end: NC.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, QC, {
          beginKeywords: "while if switch catch for"
        }, {
          Gn: "\\b(?!function)" + CC.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [xC, CC.inherit(CC.TITLE_MODE, {
            Gn: pC,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, qC, {
          match: "\\$" + pC,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [xC]
        }, DC, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ZC, dC, {
          match: /\$[(.]/
        }]
      }
    }

    function nC(CC) {
      const FC = CC.regex,
        zC = pC(CC),
        gC = IC,
        yC = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        kC = {
          Gn: [/namespace/, /\s+/, CC.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        nC = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: yC
          },
          contains: [zC.exports.CLASS_REFERENCE]
        },
        MC = {
          $pattern: IC,
          keyword: wC.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: cC,
          built_in: vC.concat(yC),
          "variable.language": GC
        },
        NC = {
          className: "meta",
          Gn: "@" + gC
        },
        iC = (CC, FC, zC) => {
          const IC = CC.contains.findIndex((CC => CC.label === FC));
          if (-1 === IC) throw new Error("can not find mode to replace");
          CC.contains.splice(IC, 1, zC)
        };
      Object.assign(zC.keywords, MC), zC.exports.PARAMS_CONTAINS.push(NC);
      const tC = zC.contains.find((CC => "attr" === CC.scope)),
        JC = Object.assign({}, tC, {
          match: FC.concat(gC, FC.lookahead(/\s*\?:/))
        });
      zC.exports.PARAMS_CONTAINS.push([zC.exports.CLASS_REFERENCE, tC, JC]), zC.contains = zC.contains.concat([NC, kC, nC, JC]), iC(zC, "shebang", CC.SHEBANG()), iC(zC, "use_strict", {
        className: "meta",
        relevance: 10,
        Gn: /^\s*['"]use strict['"]/
      });
      return zC.contains.find((CC => "func.def" === CC.label)).relevance = 0, Object.assign(zC, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), zC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);