export const id = 116;
export const ids = [116];
export const modules = {
  8608: UU => {
    function pU(UU) {
      return UU instanceof Map ? UU.clear = UU.delete = UU.set = function() {
        throw new Error("map is read-only")
      } : UU instanceof Set && (UU.add = UU.clear = UU.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(UU), Object.getOwnPropertyNames(UU).forEach((aU => {
        const EU = UU[aU],
          cU = typeof EU;
        "object" !== cU && "function" !== cU || Object.isFrozen(EU) || pU(EU)
      })), UU
    }
    class aU {
      constructor(UU) {
        void 0 === UU.data && (UU.data = {}), this.data = UU.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function EU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function cU(UU) {
      const pU = Object.create(null);
      for (const XU in UU) pU[XU] = UU[XU];
      for (var aU = arguments.length, EU = new Array(aU > 1 ? aU - 1 : 0), cU = 1; cU < aU; cU++) EU[cU - 1] = arguments[cU];
      return EU.forEach((function(UU) {
        for (const aU in UU) pU[aU] = UU[aU]
      })), pU
    }
    const XU = UU => !!UU.scope,
      dU = (UU, pU) => {
        let {
          prefix: aU
        } = pU;
        if (UU.startsWith("language:")) return UU.replace("language:", "language-");
        if (UU.includes(".")) {
          const pU = UU.split(".");
          return [`${aU}${pU.shift()}`, ...pU.map(((UU, pU) => `${UU}${"_".repeat(pU+1)}`))].join(" ")
        }
        return `${aU}${UU}`
      };
    class HU {
      constructor(UU, pU) {
        this.buffer = "", this.classPrefix = pU.classPrefix, UU.walk(this)
      }
      addText(UU) {
        this.buffer += EU(UU)
      }
      openNode(UU) {
        if (!XU(UU)) return;
        const pU = dU(UU.scope, {
          prefix: this.classPrefix
        });
        this.span(pU)
      }
      closeNode(UU) {
        XU(UU) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(UU) {
        this.buffer += `<span class="${UU}">`
      }
    }
    const sU = function() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pU = {
        children: []
      };
      return Object.assign(pU, UU), pU
    };
    class hU {
      constructor() {
        this.rootNode = sU(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(UU) {
        this.top.children.push(UU)
      }
      openNode(UU) {
        const pU = sU({
          scope: UU
        });
        this.add(pU), this.stack.push(pU)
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
      walk(UU) {
        return this.constructor._walk(UU, this.rootNode)
      }
      static _walk(UU, pU) {
        return "string" === typeof pU ? UU.addText(pU) : pU.children && (UU.openNode(pU), pU.children.forEach((pU => this._walk(UU, pU))), UU.closeNode(pU)), UU
      }
      static _collapse(UU) {
        "string" !== typeof UU && UU.children && (UU.children.every((UU => "string" === typeof UU)) ? UU.children = [UU.children.join("")] : UU.children.forEach((UU => {
          hU._collapse(UU)
        })))
      }
    }
    class DU extends hU {
      constructor(UU) {
        super(), this.options = UU
      }
      addText(UU) {
        "" !== UU && this.add(UU)
      }
      startScope(UU) {
        this.openNode(UU)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(UU, pU) {
        const aU = UU.root;
        pU && (aU.scope = `language:${pU}`), this.add(aU)
      }
      toHTML() {
        return new HU(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function vU(UU) {
      return UU ? "string" === typeof UU ? UU : UU.source : null
    }

    function AU(UU) {
      return KU("(?=", UU, ")")
    }

    function nU(UU) {
      return KU("(?:", UU, ")*")
    }

    function MU(UU) {
      return KU("(?:", UU, ")?")
    }

    function KU() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return pU.map((UU => vU(UU))).join("")
    }

    function VU(UU) {
      const pU = UU[UU.length - 1];
      return "object" === typeof pU && pU.constructor === Object ? (UU.splice(UU.length - 1, 1), pU) : {}
    }

    function bU() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return "(" + (VU(pU).capture ? "" : "?:") + pU.map((UU => vU(UU))).join("|") + ")"
    }

    function CU(UU) {
      return new RegExp(UU.toString() + "|").exec("").length - 1
    }

    function rU(UU, pU) {
      const aU = UU && UU.exec(pU);
      return aU && 0 === aU.index
    }
    const TU = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function fU(UU, pU) {
      let {
        joinWith: aU
      } = pU, EU = 0;
      return UU.map((UU => {
        EU += 1;
        const pU = EU;
        let aU = vU(UU),
          cU = "";
        for (; aU.length > 0;) {
          const UU = TU.exec(aU);
          if (!UU) {
            cU += aU;
            break
          }
          cU += aU.substring(0, UU.index), aU = aU.substring(UU.index + UU[0].length), "\\" === UU[0][0] && UU[1] ? cU += "\\" + String(Number(UU[1]) + pU) : (cU += UU[0], "(" === UU[0] && EU++)
        }
        return cU
      })).map((UU => `(${UU})`)).join(aU)
    }
    const WU = "[a-zA-Z]\\w*",
      qU = "[a-zA-Z_]\\w*",
      lU = "\\b\\d+(\\.\\d+)?",
      RU = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      FU = "\\b(0b[01]+)",
      PU = {
        nA: "\\\\[\\s\\S]",
        relevance: 0
      },
      IU = {
        scope: "string",
        nA: "'",
        end: "'",
        illegal: "\\n",
        contains: [PU]
      },
      ZU = {
        scope: "string",
        nA: '"',
        end: '"',
        illegal: "\\n",
        contains: [PU]
      },
      xU = function(UU, pU) {
        const aU = cU({
          scope: "comment",
          nA: UU,
          end: pU,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        aU.contains.push({
          scope: "doctag",
          nA: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const EU = bU("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return aU.contains.push({
          nA: KU(/[ ]+/, "(", EU, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), aU
      },
      zU = xU("//", "$"),
      BU = xU("/\\*", "\\*/"),
      uU = xU("#", "$"),
      YU = {
        scope: "number",
        nA: lU,
        relevance: 0
      },
      NU = {
        scope: "number",
        nA: RU,
        relevance: 0
      },
      LU = {
        scope: "number",
        nA: FU,
        relevance: 0
      },
      GU = {
        scope: "regexp",
        nA: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [PU, {
          nA: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [PU]
        }]
      },
      SU = {
        scope: "title",
        nA: WU,
        relevance: 0
      },
      iU = {
        scope: "title",
        nA: qU,
        relevance: 0
      },
      jU = {
        nA: "\\.\\s*" + qU,
        relevance: 0
      };
    var eU = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: IU,
      BACKSLASH_ESCAPE: PU,
      BINARY_NUMBER_MODE: LU,
      BINARY_NUMBER_RE: FU,
      COMMENT: xU,
      C_BLOCK_COMMENT_MODE: BU,
      C_LINE_COMMENT_MODE: zU,
      C_NUMBER_MODE: NU,
      C_NUMBER_RE: RU,
      END_SAME_AS_BEGIN: function(UU) {
        return Object.assign(UU, {
          "on:begin": (UU, pU) => {
            pU.data._beginMatch = UU[1]
          },
          "on:end": (UU, pU) => {
            pU.data._beginMatch !== UU[1] && pU.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: uU,
      IDENT_RE: WU,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: jU,
      NUMBER_MODE: YU,
      NUMBER_RE: lU,
      PHRASAL_WORDS_MODE: {
        nA: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ZU,
      REGEXP_MODE: GU,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const pU = /^#![ ]*\//;
        return UU.binary && (UU.nA = KU(pU, /.*\b/, UU.binary, /\b.*/)), cU({
          scope: "meta",
          nA: pU,
          end: /$/,
          relevance: 0,
          "on:begin": (UU, pU) => {
            0 !== UU.index && pU.ignoreMatch()
          }
        }, UU)
      },
      TITLE_MODE: SU,
      UNDERSCORE_IDENT_RE: qU,
      UNDERSCORE_TITLE_MODE: iU
    });

    function QU(UU, pU) {
      "." === UU.input[UU.index - 1] && pU.ignoreMatch()
    }

    function tU(UU, pU) {
      void 0 !== UU.className && (UU.scope = UU.className, delete UU.className)
    }

    function JU(UU, pU) {
      pU && UU.beginKeywords && (UU.nA = "\\b(" + UU.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", UU.__beforeBegin = QU, UU.keywords = UU.keywords || UU.beginKeywords, delete UU.beginKeywords, void 0 === UU.relevance && (UU.relevance = 0))
    }

    function yU(UU, pU) {
      Array.isArray(UU.illegal) && (UU.illegal = bU(...UU.illegal))
    }

    function kU(UU, pU) {
      if (UU.match) {
        if (UU.nA || UU.end) throw new Error("begin & end are not supported with match");
        UU.nA = UU.match, delete UU.match
      }
    }

    function oU(UU, pU) {
      void 0 === UU.relevance && (UU.relevance = 1)
    }
    const gU = (UU, pU) => {
        if (!UU.beforeMatch) return;
        if (UU.starts) throw new Error("beforeMatch cannot be used with starts");
        const aU = Object.assign({}, UU);
        Object.keys(UU).forEach((pU => {
          delete UU[pU]
        })), UU.keywords = aU.keywords, UU.nA = KU(aU.beforeMatch, AU(aU.nA)), UU.starts = {
          relevance: 0,
          contains: [Object.assign(aU, {
            endsParent: !0
          })]
        }, UU.relevance = 0, delete aU.beforeMatch
      },
      mU = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function wU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const EU = Object.create(null);
      return "string" === typeof UU ? cU(aU, UU.split(" ")) : Array.isArray(UU) ? cU(aU, UU) : Object.keys(UU).forEach((function(aU) {
        Object.assign(EU, wU(UU[aU], pU, aU))
      })), EU;

      function cU(UU, aU) {
        pU && (aU = aU.map((UU => UU.toLowerCase()))), aU.forEach((function(pU) {
          const aU = pU.split("|");
          EU[aU[0]] = [UU, OU(aU[0], aU[1])]
        }))
      }
    }

    function OU(UU, pU) {
      return pU ? Number(pU) : Up(UU) ? 0 : 1
    }

    function Up(UU) {
      return mU.includes(UU.toLowerCase())
    }
    const pp = {},
      ap = UU => {
        console.error(UU)
      },
      Ep = function(UU) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        console.log(`WARN: ${UU}`, ...aU)
      },
      cp = (UU, pU) => {
        pp[`${UU}/${pU}`] || (console.log(`Deprecated as of ${UU}. ${pU}`), pp[`${UU}/${pU}`] = !0)
      },
      Xp = new Error;

    function dp(UU, pU, aU) {
      let {
        key: EU
      } = aU, cU = 0;
      const XU = UU[EU],
        dU = {},
        HU = {};
      for (let sU = 1; sU <= pU.length; sU++) HU[sU + cU] = XU[sU], dU[sU + cU] = !0, cU += CU(pU[sU - 1]);
      UU[EU] = HU, UU[EU]._emit = dU, UU[EU]._multi = !0
    }

    function Hp(UU) {
      if (Array.isArray(UU.nA)) {
        if (UU.skip || UU.excludeBegin || UU.returnBegin) throw ap("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), Xp;
        if ("object" !== typeof UU.beginScope || null === UU.beginScope) throw ap("beginScope must be object"), Xp;
        dp(UU, UU.nA, {
          key: "beginScope"
        }), UU.nA = fU(UU.nA, {
          joinWith: ""
        })
      }
    }

    function sp(UU) {
      if (Array.isArray(UU.end)) {
        if (UU.skip || UU.excludeEnd || UU.returnEnd) throw ap("skip, excludeEnd, returnEnd not compatible with endScope: {}"), Xp;
        if ("object" !== typeof UU.endScope || null === UU.endScope) throw ap("endScope must be object"), Xp;
        dp(UU, UU.end, {
          key: "endScope"
        }), UU.end = fU(UU.end, {
          joinWith: ""
        })
      }
    }

    function hp(UU) {
      UU.scope && "object" === typeof UU.scope && null !== UU.scope && (UU.beginScope = UU.scope, delete UU.scope)
    }

    function Dp(UU) {
      hp(UU), "string" === typeof UU.beginScope && (UU.beginScope = {
        _wrap: UU.beginScope
      }), "string" === typeof UU.endScope && (UU.endScope = {
        _wrap: UU.endScope
      }), Hp(UU), sp(UU)
    }

    function vp(UU) {
      function pU(pU, aU) {
        return new RegExp(vU(pU), "m" + (UU.case_insensitive ? "i" : "") + (UU.unicodeRegex ? "u" : "") + (aU ? "g" : ""))
      }
      class aU {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(UU, pU) {
          pU.position = this.position++, this.matchIndexes[this.matchAt] = pU, this.regexes.push([pU, UU]), this.matchAt += CU(UU) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const UU = this.regexes.map((UU => UU[1]));
          this.matcherRe = pU(fU(UU, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(UU) {
          this.matcherRe.lastIndex = this.lastIndex;
          const pU = this.matcherRe.exec(UU);
          if (!pU) return null;
          const aU = pU.findIndex(((UU, pU) => pU > 0 && void 0 !== UU)),
            EU = this.matchIndexes[aU];
          return pU.splice(0, aU), Object.assign(pU, EU)
        }
      }
      class EU {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(UU) {
          if (this.multiRegexes[UU]) return this.multiRegexes[UU];
          const pU = new aU;
          return this.rules.slice(UU).forEach((UU => {
            let [aU, EU] = UU;
            return pU.addRule(aU, EU)
          })), pU.compile(), this.multiRegexes[UU] = pU, pU
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(UU, pU) {
          this.rules.push([UU, pU]), "nA" === pU.type && this.count++
        }
        exec(UU) {
          const pU = this.getMatcher(this.regexIndex);
          pU.lastIndex = this.lastIndex;
          let aU = pU.exec(UU);
          if (this.resumingScanAtSamePosition())
            if (aU && aU.index === this.lastIndex);
            else {
              const pU = this.getMatcher(0);
              pU.lastIndex = this.lastIndex + 1, aU = pU.exec(UU)
            } return aU && (this.regexIndex += aU.position + 1, this.regexIndex === this.count && this.considerAll()), aU
        }
      }

      function XU(UU) {
        const pU = new EU;
        return UU.contains.forEach((UU => pU.addRule(UU.nA, {
          rule: UU,
          type: "nA"
        }))), UU.terminatorEnd && pU.addRule(UU.terminatorEnd, {
          type: "end"
        }), UU.illegal && pU.addRule(UU.illegal, {
          type: "illegal"
        }), pU
      }
      if (UU.compilerExtensions || (UU.compilerExtensions = []), UU.contains && UU.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return UU.classNameAliases = cU(UU.classNameAliases || {}),
        function aU(EU, cU) {
          const dU = EU;
          if (EU.isCompiled) return dU;
          [tU, kU, Dp, gU].forEach((UU => UU(EU, cU))), UU.compilerExtensions.forEach((UU => UU(EU, cU))), EU.__beforeBegin = null, [JU, yU, oU].forEach((UU => UU(EU, cU))), EU.isCompiled = !0;
          let HU = null;
          return "object" === typeof EU.keywords && EU.keywords.$pattern && (EU.keywords = Object.assign({}, EU.keywords), HU = EU.keywords.$pattern, delete EU.keywords.$pattern), HU = HU || /\w+/, EU.keywords && (EU.keywords = wU(EU.keywords, UU.case_insensitive)), dU.keywordPatternRe = pU(HU, !0), cU && (EU.nA || (EU.nA = /\B|\b/), dU.beginRe = pU(dU.nA), EU.end || EU.endsWithParent || (EU.end = /\B|\b/), EU.end && (dU.endRe = pU(dU.end)), dU.terminatorEnd = vU(dU.end) || "", EU.endsWithParent && cU.terminatorEnd && (dU.terminatorEnd += (EU.end ? "|" : "") + cU.terminatorEnd)), EU.illegal && (dU.illegalRe = pU(EU.illegal)), EU.contains || (EU.contains = []), EU.contains = [].concat(...EU.contains.map((function(UU) {
            return np("self" === UU ? EU : UU)
          }))), EU.contains.forEach((function(UU) {
            aU(UU, dU)
          })), EU.starts && aU(EU.starts, cU), dU.matcher = XU(dU), dU
        }(UU)
    }

    function Ap(UU) {
      return !!UU && (UU.endsWithParent || Ap(UU.starts))
    }

    function np(UU) {
      return UU.variants && !UU.cachedVariants && (UU.cachedVariants = UU.variants.map((function(pU) {
        return cU(UU, {
          variants: null
        }, pU)
      }))), UU.cachedVariants ? UU.cachedVariants : Ap(UU) ? cU(UU, {
        starts: UU.starts ? cU(UU.starts) : null
      }) : Object.isFrozen(UU) ? cU(UU) : UU
    }
    class Mp extends Error {
      constructor(UU, pU) {
        super(UU), this.name = "HTMLInjectionError", this.html = pU
      }
    }
    const Kp = EU,
      Vp = cU,
      bp = Symbol("nomatch"),
      Cp = function(UU) {
        const EU = Object.create(null),
          cU = Object.create(null),
          XU = [];
        let dU = !0;
        const HU = "Could not find the language '{}', did you forget to load/include a language module?",
          sU = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let hU = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: DU
        };

        function vU(UU) {
          return hU.noHighlightRe.test(UU)
        }

        function VU(UU) {
          let pU = UU.className + " ";
          pU += UU.parentNode ? UU.parentNode.className : "";
          const aU = hU.languageDetectRe.exec(pU);
          if (aU) {
            const pU = PU(aU[1]);
            return pU || (Ep(HU.replace("{}", aU[1])), Ep("Falling back to no-highlight mode for this block.", UU)), pU ? aU[1] : "no-highlight"
          }
          return pU.split(/\s+/).find((UU => vU(UU) || PU(UU)))
        }

        function CU(UU, pU, aU) {
          let EU = "",
            cU = "";
          "object" === typeof pU ? (EU = UU, aU = pU.ignoreIllegals, cU = pU.language) : (cp("10.7.0", "highlight(lang, code, ...args) has been deprecated."), cp("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), cU = UU, EU = pU), void 0 === aU && (aU = !0);
          const XU = {
            code: EU,
            language: cU
          };
          zU("before:highlight", XU);
          const dU = XU.result ? XU.result : TU(XU.language, XU.code, aU);
          return dU.code = XU.code, zU("after:highlight", dU), dU
        }

        function TU(UU, pU, cU, XU) {
          const sU = Object.create(null);

          function DU() {
            if (!ZU.keywords) return void zU.addText(BU);
            let UU = 0;
            ZU.keywordPatternRe.lastIndex = 0;
            let pU = ZU.keywordPatternRe.exec(BU),
              aU = "";
            for (; pU;) {
              aU += BU.substring(UU, pU.index);
              const cU = RU.case_insensitive ? pU[0].toLowerCase() : pU[0],
                XU = (EU = cU, ZU.keywords[EU]);
              if (XU) {
                const [UU, EU] = XU;
                if (zU.addText(aU), aU = "", sU[cU] = (sU[cU] || 0) + 1, sU[cU] <= 7 && (uU += EU), UU.startsWith("_")) aU += pU[0];
                else {
                  const aU = RU.classNameAliases[UU] || UU;
                  nU(pU[0], aU)
                }
              } else aU += pU[0];
              UU = ZU.keywordPatternRe.lastIndex, pU = ZU.keywordPatternRe.exec(BU)
            }
            var EU;
            aU += BU.substring(UU), zU.addText(aU)
          }

          function vU() {
            if ("" === BU) return;
            let UU = null;
            if ("string" === typeof ZU.subLanguage) {
              if (!EU[ZU.subLanguage]) return void zU.addText(BU);
              UU = TU(ZU.subLanguage, BU, !0, xU[ZU.subLanguage]), xU[ZU.subLanguage] = UU._top
            } else UU = WU(BU, ZU.subLanguage.length ? ZU.subLanguage : null);
            ZU.relevance > 0 && (uU += UU.relevance), zU.__addSublanguage(UU._emitter, UU.language)
          }

          function AU() {
            null != ZU.subLanguage ? vU() : DU(), BU = ""
          }

          function nU(UU, pU) {
            "" !== UU && (zU.startScope(pU), zU.addText(UU), zU.endScope())
          }

          function MU(UU, pU) {
            let aU = 1;
            const EU = pU.length - 1;
            for (; aU <= EU;) {
              if (!UU._emit[aU]) {
                aU++;
                continue
              }
              const EU = RU.classNameAliases[UU[aU]] || UU[aU],
                cU = pU[aU];
              EU ? nU(cU, EU) : (BU = cU, DU(), BU = ""), aU++
            }
          }

          function KU(UU, pU) {
            return UU.scope && "string" === typeof UU.scope && zU.openNode(RU.classNameAliases[UU.scope] || UU.scope), UU.beginScope && (UU.beginScope._wrap ? (nU(BU, RU.classNameAliases[UU.beginScope._wrap] || UU.beginScope._wrap), BU = "") : UU.beginScope._multi && (MU(UU.beginScope, pU), BU = "")), ZU = Object.create(UU, {
              parent: {
                value: ZU
              }
            }), ZU
          }

          function VU(UU, pU, EU) {
            let cU = rU(UU.endRe, EU);
            if (cU) {
              if (UU["on:end"]) {
                const EU = new aU(UU);
                UU["on:end"](pU, EU), EU.isMatchIgnored && (cU = !1)
              }
              if (cU) {
                for (; UU.endsParent && UU.parent;) UU = UU.parent;
                return UU
              }
            }
            if (UU.endsWithParent) return VU(UU.parent, pU, EU)
          }

          function bU(UU) {
            return 0 === ZU.matcher.regexIndex ? (BU += UU[0], 1) : (LU = !0, 0)
          }

          function CU(UU) {
            const pU = UU[0],
              EU = UU.rule,
              cU = new aU(EU),
              XU = [EU.__beforeBegin, EU["on:begin"]];
            for (const aU of XU)
              if (aU && (aU(UU, cU), cU.isMatchIgnored)) return bU(pU);
            return EU.skip ? BU += pU : (EU.excludeBegin && (BU += pU), AU(), EU.returnBegin || EU.excludeBegin || (BU = pU)), KU(EU, UU), EU.returnBegin ? 0 : pU.length
          }

          function fU(UU) {
            const aU = UU[0],
              EU = pU.substring(UU.index),
              cU = VU(ZU, UU, EU);
            if (!cU) return bp;
            const XU = ZU;
            ZU.endScope && ZU.endScope._wrap ? (AU(), nU(aU, ZU.endScope._wrap)) : ZU.endScope && ZU.endScope._multi ? (AU(), MU(ZU.endScope, UU)) : XU.skip ? BU += aU : (XU.returnEnd || XU.excludeEnd || (BU += aU), AU(), XU.excludeEnd && (BU = aU));
            do {
              ZU.scope && zU.closeNode(), ZU.skip || ZU.subLanguage || (uU += ZU.relevance), ZU = ZU.parent
            } while (ZU !== cU.parent);
            return cU.starts && KU(cU.starts, UU), XU.returnEnd ? 0 : aU.length
          }
          let qU = {};

          function lU(aU, EU) {
            const XU = EU && EU[0];
            if (BU += aU, null == XU) return AU(), 0;
            if ("nA" === qU.type && "end" === EU.type && qU.index === EU.index && "" === XU) {
              if (BU += pU.slice(EU.index, EU.index + 1), !dU) {
                const pU = new Error(`0 width match regex (${UU})`);
                throw pU.languageName = UU, pU.badRule = qU.rule, pU
              }
              return 1
            }
            if (qU = EU, "nA" === EU.type) return CU(EU);
            if ("illegal" === EU.type && !cU) {
              const UU = new Error('Illegal lexeme "' + XU + '" for mode "' + (ZU.scope || "<unnamed>") + '"');
              throw UU.mode = ZU, UU
            }
            if ("end" === EU.type) {
              const UU = fU(EU);
              if (UU !== bp) return UU
            }
            if ("illegal" === EU.type && "" === XU) return BU += "\n", 1;
            if (NU > 1e5 && NU > 3 * EU.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return BU += XU, XU.length
          }
          const RU = PU(UU);
          if (!RU) throw ap(HU.replace("{}", UU)), new Error('Unknown language: "' + UU + '"');
          const FU = vp(RU);
          let IU = "",
            ZU = XU || FU;
          const xU = {},
            zU = new hU.__emitter(hU);
          ! function() {
            const UU = [];
            for (let pU = ZU; pU !== RU; pU = pU.parent) pU.scope && UU.unshift(pU.scope);
            UU.forEach((UU => zU.openNode(UU)))
          }();
          let BU = "",
            uU = 0,
            YU = 0,
            NU = 0,
            LU = !1;
          try {
            if (RU.__emitTokens) RU.__emitTokens(pU, zU);
            else {
              for (ZU.matcher.considerAll();;) {
                NU++, LU ? LU = !1 : ZU.matcher.considerAll(), ZU.matcher.lastIndex = YU;
                const UU = ZU.matcher.exec(pU);
                if (!UU) break;
                const aU = lU(pU.substring(YU, UU.index), UU);
                YU = UU.index + aU
              }
              lU(pU.substring(YU))
            }
            return zU.finalize(), IU = zU.toHTML(), {
              language: UU,
              value: IU,
              relevance: uU,
              illegal: !1,
              _emitter: zU,
              _top: ZU
            }
          } catch (GU) {
            if (GU.message && GU.message.includes("Illegal")) return {
              language: UU,
              value: Kp(pU),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: GU.message,
                index: YU,
                context: pU.slice(YU - 100, YU + 100),
                mode: GU.mode,
                resultSoFar: IU
              },
              _emitter: zU
            };
            if (dU) return {
              language: UU,
              value: Kp(pU),
              illegal: !1,
              relevance: 0,
              errorRaised: GU,
              _emitter: zU,
              _top: ZU
            };
            throw GU
          }
        }

        function fU(UU) {
          const pU = {
            value: Kp(UU),
            illegal: !1,
            relevance: 0,
            _top: sU,
            _emitter: new hU.__emitter(hU)
          };
          return pU._emitter.addText(UU), pU
        }

        function WU(UU, pU) {
          pU = pU || hU.languages || Object.keys(EU);
          const aU = fU(UU),
            cU = pU.filter(PU).filter(ZU).map((pU => TU(pU, UU, !1)));
          cU.unshift(aU);
          const XU = cU.sort(((UU, pU) => {
              if (UU.relevance !== pU.relevance) return pU.relevance - UU.relevance;
              if (UU.language && pU.language) {
                if (PU(UU.language).supersetOf === pU.language) return 1;
                if (PU(pU.language).supersetOf === UU.language) return -1
              }
              return 0
            })),
            [dU, HU] = XU,
            sU = dU;
          return sU.secondBest = HU, sU
        }

        function qU(UU, pU, aU) {
          const EU = pU && cU[pU] || aU;
          UU.classList.add("hljs"), UU.classList.add(`language-${EU}`)
        }

        function lU(UU) {
          let pU = null;
          const aU = VU(UU);
          if (vU(aU)) return;
          if (zU("before:highlightElement", {
              el: UU,
              language: aU
            }), UU.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", UU);
          if (UU.children.length > 0 && (hU.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(UU)), hU.throwUnescapedHTML)) {
            throw new Mp("One of your code blocks includes unescaped HTML.", UU.innerHTML)
          }
          pU = UU;
          const EU = pU.textContent,
            cU = aU ? CU(EU, {
              language: aU,
              ignoreIllegals: !0
            }) : WU(EU);
          UU.innerHTML = cU.value, UU.dataset.highlighted = "yes", qU(UU, aU, cU.language), UU.result = {
            language: cU.language,
            re: cU.relevance,
            relevance: cU.relevance
          }, cU.secondBest && (UU.secondBest = {
            language: cU.secondBest.language,
            relevance: cU.secondBest.relevance
          }), zU("after:highlightElement", {
            el: UU,
            result: cU,
            text: EU
          })
        }
        let RU = !1;

        function FU() {
          if ("loading" === document.readyState) return RU || window.addEventListener("DOMContentLoaded", (function() {
            FU()
          }), !1), void(RU = !0);
          document.querySelectorAll(hU.cssSelector).forEach(lU)
        }

        function PU(UU) {
          return UU = (UU || "").toLowerCase(), EU[UU] || EU[cU[UU]]
        }

        function IU(UU, pU) {
          let {
            languageName: aU
          } = pU;
          "string" === typeof UU && (UU = [UU]), UU.forEach((UU => {
            cU[UU.toLowerCase()] = aU
          }))
        }

        function ZU(UU) {
          const pU = PU(UU);
          return pU && !pU.disableAutodetect
        }

        function xU(UU) {
          UU["before:highlightBlock"] && !UU["before:highlightElement"] && (UU["before:highlightElement"] = pU => {
            UU["before:highlightBlock"](Object.assign({
              block: pU.el
            }, pU))
          }), UU["after:highlightBlock"] && !UU["after:highlightElement"] && (UU["after:highlightElement"] = pU => {
            UU["after:highlightBlock"](Object.assign({
              block: pU.el
            }, pU))
          })
        }

        function zU(UU, pU) {
          const aU = UU;
          XU.forEach((function(UU) {
            UU[aU] && UU[aU](pU)
          }))
        }
        Object.assign(UU, {
          highlight: CU,
          highlightAuto: WU,
          highlightAll: FU,
          highlightElement: lU,
          highlightBlock: function(UU) {
            return cp("10.7.0", "highlightBlock will be removed entirely in v12.0"), cp("10.7.0", "Please use highlightElement now."), lU(UU)
          },
          configure: function(UU) {
            hU = Vp(hU, UU)
          },
          initHighlighting: () => {
            FU(), cp("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            FU(), cp("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(pU, aU) {
            let cU = null;
            try {
              cU = aU(UU)
            } catch (XU) {
              if (ap("Language definition for '{}' could not be registered.".replace("{}", pU)), !dU) throw XU;
              ap(XU), cU = sU
            }
            cU.name || (cU.name = pU), EU[pU] = cU, cU.rawDefinition = aU.bind(null, UU), cU.aliases && IU(cU.aliases, {
              languageName: pU
            })
          },
          unregisterLanguage: function(UU) {
            delete EU[UU];
            for (const pU of Object.keys(cU)) cU[pU] === UU && delete cU[pU]
          },
          listLanguages: function() {
            return Object.keys(EU)
          },
          getLanguage: PU,
          registerAliases: IU,
          autoDetection: ZU,
          inherit: Vp,
          addPlugin: function(UU) {
            xU(UU), XU.push(UU)
          },
          removePlugin: function(UU) {
            const pU = XU.indexOf(UU); - 1 !== pU && XU.splice(pU, 1)
          }
        }), UU.debugMode = function() {
          dU = !1
        }, UU.safeMode = function() {
          dU = !0
        }, UU.versionString = "11.11.1", UU.regex = {
          concat: KU,
          lookahead: AU,
          either: bU,
          optional: MU,
          anyNumberOfTimes: nU
        };
        for (const aU in eU) "object" === typeof eU[aU] && pU(eU[aU]);
        return Object.assign(UU, eU), UU
      },
      rp = Cp({});
    rp.newInstance = () => Cp({}), UU.exports = rp, rp.HighlightJS = rp, rp.default = rp
  },
  8601: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = aU(8608)
  },
  8612: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU
    });
    const EU = "[A-Za-z$_][0-9A-Za-z$_]*",
      cU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      XU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      dU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      HU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      sU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      hU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      DU = [].concat(sU, dU, HU);

    function vU(UU) {
      const pU = UU.regex,
        aU = (UU, pU) => {
          let {
            after: aU
          } = pU;
          const EU = "</" + UU[0].slice(1);
          return -1 !== UU.input.indexOf(EU, aU)
        },
        vU = EU,
        AU = "<>",
        nU = "</>",
        MU = {
          nA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, pU) => {
            const EU = UU[0].length + UU.index,
              cU = UU.input[EU];
            if ("<" === cU || "," === cU) return void pU.ignoreMatch();
            let XU;
            ">" === cU && (aU(UU, {
              after: EU
            }) || pU.ignoreMatch());
            const dU = UU.input.substring(EU);
            ((XU = dU.match(/^\s*=/)) || (XU = dU.match(/^\s+extends\s+/)) && 0 === XU.index) && pU.ignoreMatch()
          }
        },
        KU = {
          $pattern: EU,
          keyword: cU,
          literal: XU,
          built_in: DU,
          "variable.language": hU
        },
        VU = "[0-9](_?[0-9])*",
        bU = `\\.(${VU})`,
        CU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        rU = {
          className: "number",
          variants: [{
            nA: `(\\b(${CU})((${bU})|\\.)?|(${bU}))[eE][+-]?(${VU})\\b`
          }, {
            nA: `\\b(${CU})\\b((${bU})\\b|\\.)?|(${bU})\\b`
          }, {
            nA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            nA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            nA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            nA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            nA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        TU = {
          className: "subst",
          nA: "\\$\\{",
          end: "\\}",
          keywords: KU,
          contains: []
        },
        fU = {
          nA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "xml"
          }
        },
        WU = {
          nA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "css"
          }
        },
        qU = {
          nA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "graphql"
          }
        },
        lU = {
          className: "string",
          nA: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, TU]
        },
        RU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              nA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                nA: "@[A-Za-z]+"
              }, {
                className: "type",
                nA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                nA: vU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                nA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        FU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, fU, WU, qU, lU, {
          match: /\$\d+/
        }, rU];
      TU.contains = FU.concat({
        nA: /\{/,
        end: /\}/,
        keywords: KU,
        contains: ["self"].concat(FU)
      });
      const PU = [].concat(RU, TU.contains),
        IU = PU.concat([{
          nA: /(\s*)\(/,
          end: /\)/,
          keywords: KU,
          contains: ["self"].concat(PU)
        }]),
        ZU = {
          className: "params",
          nA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: KU,
          contains: IU
        },
        xU = {
          variants: [{
            match: [/class/, /\s+/, vU, /\s+/, /extends/, /\s+/, pU.concat(vU, "(", pU.concat(/\./, vU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, vU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        zU = {
          relevance: 0,
          match: pU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...dU, ...HU]
          }
        },
        BU = {
          variants: [{
            match: [/function/, /\s+/, vU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ZU],
          illegal: /%/
        };
      const uU = {
        match: pU.concat(/\b/, (YU = [...sU, "super", "import"].map((UU => `${UU}\\s*\\(`)), pU.concat("(?!", YU.join("|"), ")")), vU, pU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var YU;
      const NU = {
          nA: pU.concat(/\./, pU.lookahead(pU.concat(vU, /(?![0-9A-Za-z$_(])/))),
          end: vU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        LU = {
          match: [/get|set/, /\s+/, vU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            nA: /\(\)/
          }, ZU]
        },
        GU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        SU = {
          match: [/const|var|let/, /\s+/, vU, /\s*/, /=\s*/, /(async\s*)?/, pU.lookahead(GU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ZU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: KU,
        exports: {
          PARAMS_CONTAINS: IU,
          CLASS_REFERENCE: zU
        },
        illegal: /#(?![$_A-z])/,
        contains: [UU.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          nA: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, fU, WU, qU, lU, RU, {
          match: /\$\d+/
        }, rU, zU, {
          scope: "attr",
          match: vU + pU.lookahead(":"),
          relevance: 0
        }, SU, {
          nA: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [RU, UU.REGEXP_MODE, {
            className: "function",
            nA: GU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                nA: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                nA: /\(\s*\)/,
                skip: !0
              }, {
                nA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: KU,
                contains: IU
              }]
            }]
          }, {
            nA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              nA: AU,
              end: nU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              nA: MU.nA,
              "on:begin": MU.isTrulyOpeningTag,
              end: MU.end
            }],
            subLanguage: "xml",
            contains: [{
              nA: MU.nA,
              end: MU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, BU, {
          beginKeywords: "while if switch catch for"
        }, {
          nA: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ZU, UU.inherit(UU.TITLE_MODE, {
            nA: vU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NU, {
          match: "\\$" + vU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ZU]
        }, uU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, xU, LU, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8620: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU
    });
    const EU = "[A-Za-z$_][0-9A-Za-z$_]*",
      cU = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      XU = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      dU = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      HU = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      sU = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      hU = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      DU = [].concat(sU, dU, HU);

    function vU(UU) {
      const pU = UU.regex,
        aU = (UU, pU) => {
          let {
            after: aU
          } = pU;
          const EU = "</" + UU[0].slice(1);
          return -1 !== UU.input.indexOf(EU, aU)
        },
        vU = EU,
        AU = "<>",
        nU = "</>",
        MU = {
          nA: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (UU, pU) => {
            const EU = UU[0].length + UU.index,
              cU = UU.input[EU];
            if ("<" === cU || "," === cU) return void pU.ignoreMatch();
            let XU;
            ">" === cU && (aU(UU, {
              after: EU
            }) || pU.ignoreMatch());
            const dU = UU.input.substring(EU);
            ((XU = dU.match(/^\s*=/)) || (XU = dU.match(/^\s+extends\s+/)) && 0 === XU.index) && pU.ignoreMatch()
          }
        },
        KU = {
          $pattern: EU,
          keyword: cU,
          literal: XU,
          built_in: DU,
          "variable.language": hU
        },
        VU = "[0-9](_?[0-9])*",
        bU = `\\.(${VU})`,
        CU = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        rU = {
          className: "number",
          variants: [{
            nA: `(\\b(${CU})((${bU})|\\.)?|(${bU}))[eE][+-]?(${VU})\\b`
          }, {
            nA: `\\b(${CU})\\b((${bU})\\b|\\.)?|(${bU})\\b`
          }, {
            nA: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            nA: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            nA: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            nA: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            nA: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        TU = {
          className: "subst",
          nA: "\\$\\{",
          end: "\\}",
          keywords: KU,
          contains: []
        },
        fU = {
          nA: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "xml"
          }
        },
        WU = {
          nA: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "css"
          }
        },
        qU = {
          nA: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [UU.BACKSLASH_ESCAPE, TU],
            subLanguage: "graphql"
          }
        },
        lU = {
          className: "string",
          nA: "`",
          end: "`",
          contains: [UU.BACKSLASH_ESCAPE, TU]
        },
        RU = {
          className: "comment",
          variants: [UU.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              nA: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                nA: "@[A-Za-z]+"
              }, {
                className: "type",
                nA: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                nA: vU + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                nA: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), UU.C_BLOCK_COMMENT_MODE, UU.C_LINE_COMMENT_MODE]
        },
        FU = [UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, fU, WU, qU, lU, {
          match: /\$\d+/
        }, rU];
      TU.contains = FU.concat({
        nA: /\{/,
        end: /\}/,
        keywords: KU,
        contains: ["self"].concat(FU)
      });
      const PU = [].concat(RU, TU.contains),
        IU = PU.concat([{
          nA: /(\s*)\(/,
          end: /\)/,
          keywords: KU,
          contains: ["self"].concat(PU)
        }]),
        ZU = {
          className: "params",
          nA: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: KU,
          contains: IU
        },
        xU = {
          variants: [{
            match: [/class/, /\s+/, vU, /\s+/, /extends/, /\s+/, pU.concat(vU, "(", pU.concat(/\./, vU), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, vU],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        zU = {
          relevance: 0,
          match: pU.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...dU, ...HU]
          }
        },
        BU = {
          variants: [{
            match: [/function/, /\s+/, vU, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ZU],
          illegal: /%/
        };
      const uU = {
        match: pU.concat(/\b/, (YU = [...sU, "super", "import"].map((UU => `${UU}\\s*\\(`)), pU.concat("(?!", YU.join("|"), ")")), vU, pU.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var YU;
      const NU = {
          nA: pU.concat(/\./, pU.lookahead(pU.concat(vU, /(?![0-9A-Za-z$_(])/))),
          end: vU,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        LU = {
          match: [/get|set/, /\s+/, vU, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            nA: /\(\)/
          }, ZU]
        },
        GU = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + UU.UNDERSCORE_IDENT_RE + ")\\s*=>",
        SU = {
          match: [/const|var|let/, /\s+/, vU, /\s*/, /=\s*/, /(async\s*)?/, pU.lookahead(GU)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ZU]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: KU,
        exports: {
          PARAMS_CONTAINS: IU,
          CLASS_REFERENCE: zU
        },
        illegal: /#(?![$_A-z])/,
        contains: [UU.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          nA: /^\s*['"]use (strict|asm)['"]/
        }, UU.APOS_STRING_MODE, UU.QUOTE_STRING_MODE, fU, WU, qU, lU, RU, {
          match: /\$\d+/
        }, rU, zU, {
          scope: "attr",
          match: vU + pU.lookahead(":"),
          relevance: 0
        }, SU, {
          nA: "(" + UU.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [RU, UU.REGEXP_MODE, {
            className: "function",
            nA: GU,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                nA: UU.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                nA: /\(\s*\)/,
                skip: !0
              }, {
                nA: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: KU,
                contains: IU
              }]
            }]
          }, {
            nA: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              nA: AU,
              end: nU
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              nA: MU.nA,
              "on:begin": MU.isTrulyOpeningTag,
              end: MU.end
            }],
            subLanguage: "xml",
            contains: [{
              nA: MU.nA,
              end: MU.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, BU, {
          beginKeywords: "while if switch catch for"
        }, {
          nA: "\\b(?!function)" + UU.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ZU, UU.inherit(UU.TITLE_MODE, {
            nA: vU,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NU, {
          match: "\\$" + vU,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ZU]
        }, uU, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, xU, LU, {
          match: /\$[(.]/
        }]
      }
    }

    function AU(UU) {
      const pU = UU.regex,
        aU = vU(UU),
        dU = EU,
        HU = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        sU = {
          nA: [/namespace/, /\s+/, UU.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        AU = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: HU
          },
          contains: [aU.exports.CLASS_REFERENCE]
        },
        nU = {
          $pattern: EU,
          keyword: cU.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: XU,
          built_in: DU.concat(HU),
          "variable.language": hU
        },
        MU = {
          className: "meta",
          nA: "@" + dU
        },
        KU = (UU, pU, aU) => {
          const EU = UU.contains.findIndex((UU => UU.label === pU));
          if (-1 === EU) throw new Error("can not find mode to replace");
          UU.contains.splice(EU, 1, aU)
        };
      Object.assign(aU.keywords, nU), aU.exports.PARAMS_CONTAINS.push(MU);
      const VU = aU.contains.find((UU => "attr" === UU.scope)),
        bU = Object.assign({}, VU, {
          match: pU.concat(dU, pU.lookahead(/\s*\?:/))
        });
      aU.exports.PARAMS_CONTAINS.push([aU.exports.CLASS_REFERENCE, VU, bU]), aU.contains = aU.contains.concat([MU, sU, AU, bU]), KU(aU, "shebang", UU.SHEBANG()), KU(aU, "use_strict", {
        className: "meta",
        relevance: 10,
        nA: /^\s*['"]use strict['"]/
      });
      return aU.contains.find((UU => "func.def" === UU.label)).relevance = 0, Object.assign(aU, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), aU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);