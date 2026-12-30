export const id = 115;
export const ids = [115];
export const modules = {
  8554: KK => {
    function wK(KK) {
      return KK instanceof Map ? KK.clear = KK.delete = KK.set = function() {
        throw new Error("map is read-only")
      } : KK instanceof Set && (KK.add = KK.clear = KK.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(KK), Object.getOwnPropertyNames(KK).forEach((iK => {
        const pK = KK[iK],
          aK = typeof pK;
        "object" !== aK && "function" !== aK || Object.isFrozen(pK) || wK(pK)
      })), KK
    }
    class iK {
      constructor(KK) {
        void 0 === KK.data && (KK.data = {}), this.data = KK.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function pK(KK) {
      return KK.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function aK(KK) {
      const wK = Object.create(null);
      for (const AK in KK) wK[AK] = KK[AK];
      for (var iK = arguments.length, pK = new Array(iK > 1 ? iK - 1 : 0), aK = 1; aK < iK; aK++) pK[aK - 1] = arguments[aK];
      return pK.forEach((function(KK) {
        for (const iK in KK) wK[iK] = KK[iK]
      })), wK
    }
    const AK = KK => !!KK.scope;
    class XK {
      constructor(KK, wK) {
        this.buffer = "", this.classPrefix = wK.classPrefix, KK.walk(this)
      }
      addText(KK) {
        this.buffer += pK(KK)
      }
      openNode(KK) {
        if (!AK(KK)) return;
        const wK = ((KK, wK) => {
          let {
            prefix: iK
          } = wK;
          if (KK.startsWith("language:")) return KK.replace("language:", "language-");
          if (KK.includes(".")) {
            const wK = KK.split(".");
            return [`${iK}${wK.shift()}`, ...wK.map(((KK, wK) => `${KK}${"_".repeat(wK+1)}`))].join(" ")
          }
          return `${iK}${KK}`
        })(KK.scope, {
          prefix: this.classPrefix
        });
        this.span(wK)
      }
      closeNode(KK) {
        AK(KK) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(KK) {
        this.buffer += `<span class="${KK}">`
      }
    }
    const VK = function() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wK = {
        children: []
      };
      return Object.assign(wK, KK), wK
    };
    class rK {
      constructor() {
        this.rootNode = VK(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(KK) {
        this.top.children.push(KK)
      }
      openNode(KK) {
        const wK = VK({
          scope: KK
        });
        this.add(wK), this.stack.push(wK)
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
      walk(KK) {
        return this.constructor._walk(KK, this.rootNode)
      }
      static _walk(KK, wK) {
        return "string" === typeof wK ? KK.addText(wK) : wK.children && (KK.openNode(wK), wK.children.forEach((wK => this._walk(KK, wK))), KK.closeNode(wK)), KK
      }
      static _collapse(KK) {
        "string" !== typeof KK && KK.children && (KK.children.every((KK => "string" === typeof KK)) ? KK.children = [KK.children.join("")] : KK.children.forEach((KK => {
          rK._collapse(KK)
        })))
      }
    }
    class QK extends rK {
      constructor(KK) {
        super(), this.options = KK
      }
      addText(KK) {
        "" !== KK && this.add(KK)
      }
      startScope(KK) {
        this.openNode(KK)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(KK, wK) {
        const iK = KK.root;
        wK && (iK.scope = `language:${wK}`), this.add(iK)
      }
      toHTML() {
        return new XK(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function WK(KK) {
      return KK ? "string" === typeof KK ? KK : KK.source : null
    }

    function UK(KK) {
      return jK("(?=", KK, ")")
    }

    function vK(KK) {
      return jK("(?:", KK, ")*")
    }

    function sK(KK) {
      return jK("(?:", KK, ")?")
    }

    function jK() {
      for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
      return wK.map((KK => WK(KK))).join("")
    }

    function tK() {
      for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
      const pK = function(KK) {
        const wK = KK[KK.length - 1];
        return "object" === typeof wK && wK.constructor === Object ? (KK.splice(KK.length - 1, 1), wK) : {}
      }(wK);
      return "(" + (pK.capture ? "" : "?:") + wK.map((KK => WK(KK))).join("|") + ")"
    }

    function RK(KK) {
      return new RegExp(KK.toString() + "|").exec("").length - 1
    }
    const cK = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function PK(KK, wK) {
      let {
        joinWith: iK
      } = wK, pK = 0;
      return KK.map((KK => {
        pK += 1;
        const wK = pK;
        let iK = WK(KK),
          aK = "";
        for (; iK.length > 0;) {
          const KK = cK.exec(iK);
          if (!KK) {
            aK += iK;
            break
          }
          aK += iK.substring(0, KK.index), iK = iK.substring(KK.index + KK[0].length), "\\" === KK[0][0] && KK[1] ? aK += "\\" + String(Number(KK[1]) + wK) : (aK += KK[0], "(" === KK[0] && pK++)
        }
        return aK
      })).map((KK => `(${KK})`)).join(iK)
    }
    const uK = "[a-zA-Z]\\w*",
      YK = "[a-zA-Z_]\\w*",
      qK = "\\b\\d+(\\.\\d+)?",
      gK = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      IK = "\\b(0b[01]+)",
      LK = {
        EU: "\\\\[\\s\\S]",
        relevance: 0
      },
      HK = {
        scope: "string",
        EU: "'",
        end: "'",
        illegal: "\\n",
        contains: [LK]
      },
      hK = {
        scope: "string",
        EU: '"',
        end: '"',
        illegal: "\\n",
        contains: [LK]
      },
      NK = function(KK, wK) {
        const iK = aK({
          scope: "comment",
          EU: KK,
          end: wK,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        iK.contains.push({
          scope: "doctag",
          EU: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const pK = tK("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return iK.contains.push({
          EU: jK(/[ ]+/, "(", pK, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), iK
      },
      bK = NK("//", "$"),
      CK = NK("/\\*", "\\*/"),
      DK = NK("#", "$"),
      JK = {
        scope: "number",
        EU: qK,
        relevance: 0
      },
      MK = {
        scope: "number",
        EU: gK,
        relevance: 0
      },
      OK = {
        scope: "number",
        EU: IK,
        relevance: 0
      },
      dK = {
        scope: "regexp",
        EU: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [LK, {
          EU: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [LK]
        }]
      },
      fK = {
        scope: "title",
        EU: uK,
        relevance: 0
      },
      eK = {
        scope: "title",
        EU: YK,
        relevance: 0
      },
      oK = {
        EU: "\\.\\s*" + YK,
        relevance: 0
      };
    var FK = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: HK,
      BACKSLASH_ESCAPE: LK,
      BINARY_NUMBER_MODE: OK,
      BINARY_NUMBER_RE: IK,
      COMMENT: NK,
      C_BLOCK_COMMENT_MODE: CK,
      C_LINE_COMMENT_MODE: bK,
      C_NUMBER_MODE: MK,
      C_NUMBER_RE: gK,
      END_SAME_AS_BEGIN: function(KK) {
        return Object.assign(KK, {
          "on:begin": (KK, wK) => {
            wK.data._beginMatch = KK[1]
          },
          "on:end": (KK, wK) => {
            wK.data._beginMatch !== KK[1] && wK.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: DK,
      IDENT_RE: uK,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: oK,
      NUMBER_MODE: JK,
      NUMBER_RE: qK,
      PHRASAL_WORDS_MODE: {
        EU: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: hK,
      REGEXP_MODE: dK,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const wK = /^#![ ]*\//;
        return KK.binary && (KK.EU = jK(wK, /.*\b/, KK.binary, /\b.*/)), aK({
          scope: "meta",
          EU: wK,
          end: /$/,
          relevance: 0,
          "on:begin": (KK, wK) => {
            0 !== KK.index && wK.ignoreMatch()
          }
        }, KK)
      },
      TITLE_MODE: fK,
      UNDERSCORE_IDENT_RE: YK,
      UNDERSCORE_TITLE_MODE: eK
    });

    function ZK(KK, wK) {
      "." === KK.input[KK.index - 1] && wK.ignoreMatch()
    }

    function xK(KK, wK) {
      void 0 !== KK.className && (KK.scope = KK.className, delete KK.className)
    }

    function yK(KK, wK) {
      wK && KK.beginKeywords && (KK.EU = "\\b(" + KK.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", KK.__beforeBegin = ZK, KK.keywords = KK.keywords || KK.beginKeywords, delete KK.beginKeywords, void 0 === KK.relevance && (KK.relevance = 0))
    }

    function zK(KK, wK) {
      Array.isArray(KK.illegal) && (KK.illegal = tK(...KK.illegal))
    }

    function SK(KK, wK) {
      if (KK.match) {
        if (KK.EU || KK.end) throw new Error("begin & end are not supported with match");
        KK.EU = KK.match, delete KK.match
      }
    }

    function mK(KK, wK) {
      void 0 === KK.relevance && (KK.relevance = 1)
    }
    const TK = (KK, wK) => {
        if (!KK.beforeMatch) return;
        if (KK.starts) throw new Error("beforeMatch cannot be used with starts");
        const iK = Object.assign({}, KK);
        Object.keys(KK).forEach((wK => {
          delete KK[wK]
        })), KK.keywords = iK.keywords, KK.EU = jK(iK.beforeMatch, UK(iK.EU)), KK.starts = {
          relevance: 0,
          contains: [Object.assign(iK, {
            endsParent: !0
          })]
        }, KK.relevance = 0, delete iK.beforeMatch
      },
      GK = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function EK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const pK = Object.create(null);
      return "string" === typeof KK ? aK(iK, KK.split(" ")) : Array.isArray(KK) ? aK(iK, KK) : Object.keys(KK).forEach((function(iK) {
        Object.assign(pK, EK(KK[iK], wK, iK))
      })), pK;

      function aK(KK, iK) {
        wK && (iK = iK.map((KK => KK.toLowerCase()))), iK.forEach((function(wK) {
          const iK = wK.split("|");
          pK[iK[0]] = [KK, kK(iK[0], iK[1])]
        }))
      }
    }

    function kK(KK, wK) {
      return wK ? Number(wK) : function(KK) {
        return GK.includes(KK.toLowerCase())
      }(KK) ? 0 : 1
    }
    const lK = {},
      nK = KK => {
        console.error(KK)
      },
      BK = function(KK) {
        for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
        console.log(`WARN: ${KK}`, ...iK)
      },
      Kw = (KK, wK) => {
        lK[`${KK}/${wK}`] || (console.log(`Deprecated as of ${KK}. ${wK}`), lK[`${KK}/${wK}`] = !0)
      },
      ww = new Error;

    function iw(KK, wK, iK) {
      let {
        key: pK
      } = iK, aK = 0;
      const AK = KK[pK],
        XK = {},
        VK = {};
      for (let rK = 1; rK <= wK.length; rK++) VK[rK + aK] = AK[rK], XK[rK + aK] = !0, aK += RK(wK[rK - 1]);
      KK[pK] = VK, KK[pK]._emit = XK, KK[pK]._multi = !0
    }

    function pw(KK) {
      ! function(KK) {
        KK.scope && "object" === typeof KK.scope && null !== KK.scope && (KK.beginScope = KK.scope, delete KK.scope)
      }(KK), "string" === typeof KK.beginScope && (KK.beginScope = {
          _wrap: KK.beginScope
        }), "string" === typeof KK.endScope && (KK.endScope = {
          _wrap: KK.endScope
        }),
        function(KK) {
          if (Array.isArray(KK.EU)) {
            if (KK.skip || KK.excludeBegin || KK.returnBegin) throw nK("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), ww;
            if ("object" !== typeof KK.beginScope || null === KK.beginScope) throw nK("beginScope must be object"), ww;
            iw(KK, KK.EU, {
              key: "beginScope"
            }), KK.EU = PK(KK.EU, {
              joinWith: ""
            })
          }
        }(KK),
        function(KK) {
          if (Array.isArray(KK.end)) {
            if (KK.skip || KK.excludeEnd || KK.returnEnd) throw nK("skip, excludeEnd, returnEnd not compatible with endScope: {}"), ww;
            if ("object" !== typeof KK.endScope || null === KK.endScope) throw nK("endScope must be object"), ww;
            iw(KK, KK.end, {
              key: "endScope"
            }), KK.end = PK(KK.end, {
              joinWith: ""
            })
          }
        }(KK)
    }

    function aw(KK) {
      function wK(wK, iK) {
        return new RegExp(WK(wK), "m" + (KK.case_insensitive ? "i" : "") + (KK.unicodeRegex ? "u" : "") + (iK ? "g" : ""))
      }
      class iK {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(KK, wK) {
          wK.position = this.position++, this.matchIndexes[this.matchAt] = wK, this.regexes.push([wK, KK]), this.matchAt += RK(KK) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const KK = this.regexes.map((KK => KK[1]));
          this.matcherRe = wK(PK(KK, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(KK) {
          this.matcherRe.lastIndex = this.lastIndex;
          const wK = this.matcherRe.exec(KK);
          if (!wK) return null;
          const iK = wK.findIndex(((KK, wK) => wK > 0 && void 0 !== KK)),
            pK = this.matchIndexes[iK];
          return wK.splice(0, iK), Object.assign(wK, pK)
        }
      }
      class pK {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(KK) {
          if (this.multiRegexes[KK]) return this.multiRegexes[KK];
          const wK = new iK;
          return this.rules.slice(KK).forEach((KK => {
            let [iK, pK] = KK;
            return wK.addRule(iK, pK)
          })), wK.compile(), this.multiRegexes[KK] = wK, wK
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(KK, wK) {
          this.rules.push([KK, wK]), "EU" === wK.type && this.count++
        }
        exec(KK) {
          const wK = this.getMatcher(this.regexIndex);
          wK.lastIndex = this.lastIndex;
          let iK = wK.exec(KK);
          if (this.resumingScanAtSamePosition())
            if (iK && iK.index === this.lastIndex);
            else {
              const wK = this.getMatcher(0);
              wK.lastIndex = this.lastIndex + 1, iK = wK.exec(KK)
            } return iK && (this.regexIndex += iK.position + 1, this.regexIndex === this.count && this.considerAll()), iK
        }
      }
      if (KK.compilerExtensions || (KK.compilerExtensions = []), KK.contains && KK.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return KK.classNameAliases = aK(KK.classNameAliases || {}),
        function iK(AK, XK) {
          const VK = AK;
          if (AK.isCompiled) return VK;
          [xK, SK, pw, TK].forEach((KK => KK(AK, XK))), KK.compilerExtensions.forEach((KK => KK(AK, XK))), AK.__beforeBegin = null, [yK, zK, mK].forEach((KK => KK(AK, XK))), AK.isCompiled = !0;
          let rK = null;
          return "object" === typeof AK.keywords && AK.keywords.$pattern && (AK.keywords = Object.assign({}, AK.keywords), rK = AK.keywords.$pattern, delete AK.keywords.$pattern), rK = rK || /\w+/, AK.keywords && (AK.keywords = EK(AK.keywords, KK.case_insensitive)), VK.keywordPatternRe = wK(rK, !0), XK && (AK.EU || (AK.EU = /\B|\b/), VK.beginRe = wK(VK.EU), AK.end || AK.endsWithParent || (AK.end = /\B|\b/), AK.end && (VK.endRe = wK(VK.end)), VK.terminatorEnd = WK(VK.end) || "", AK.endsWithParent && XK.terminatorEnd && (VK.terminatorEnd += (AK.end ? "|" : "") + XK.terminatorEnd)), AK.illegal && (VK.illegalRe = wK(AK.illegal)), AK.contains || (AK.contains = []), AK.contains = [].concat(...AK.contains.map((function(KK) {
            return function(KK) {
              KK.variants && !KK.cachedVariants && (KK.cachedVariants = KK.variants.map((function(wK) {
                return aK(KK, {
                  variants: null
                }, wK)
              })));
              if (KK.cachedVariants) return KK.cachedVariants;
              if (Aw(KK)) return aK(KK, {
                starts: KK.starts ? aK(KK.starts) : null
              });
              if (Object.isFrozen(KK)) return aK(KK);
              return KK
            }("self" === KK ? AK : KK)
          }))), AK.contains.forEach((function(KK) {
            iK(KK, VK)
          })), AK.starts && iK(AK.starts, XK), VK.matcher = function(KK) {
            const wK = new pK;
            return KK.contains.forEach((KK => wK.addRule(KK.EU, {
              rule: KK,
              type: "EU"
            }))), KK.terminatorEnd && wK.addRule(KK.terminatorEnd, {
              type: "end"
            }), KK.illegal && wK.addRule(KK.illegal, {
              type: "illegal"
            }), wK
          }(VK), VK
        }(KK)
    }

    function Aw(KK) {
      return !!KK && (KK.endsWithParent || Aw(KK.starts))
    }
    class Xw extends Error {
      constructor(KK, wK) {
        super(KK), this.name = "HTMLInjectionError", this.html = wK
      }
    }
    const Vw = pK,
      rw = aK,
      Qw = Symbol("nomatch"),
      Ww = function(KK) {
        const pK = Object.create(null),
          aK = Object.create(null),
          AK = [];
        let XK = !0;
        const VK = "Could not find the language '{}', did you forget to load/include a language module?",
          rK = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let WK = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: QK
        };

        function RK(KK) {
          return WK.noHighlightRe.test(KK)
        }

        function cK(KK, wK, iK) {
          let pK = "",
            aK = "";
          "object" === typeof wK ? (pK = KK, iK = wK.ignoreIllegals, aK = wK.language) : (Kw("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Kw("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), aK = KK, pK = wK), void 0 === iK && (iK = !0);
          const AK = {
            code: pK,
            language: aK
          };
          hK("before:highlight", AK);
          const XK = AK.result ? AK.result : PK(AK.language, AK.code, iK);
          return XK.code = AK.code, hK("after:highlight", XK), XK
        }

        function PK(KK, wK, aK, AK) {
          const rK = Object.create(null);

          function QK() {
            if (!hK.keywords) return void bK.addText(CK);
            let KK = 0;
            hK.keywordPatternRe.lastIndex = 0;
            let wK = hK.keywordPatternRe.exec(CK),
              iK = "";
            for (; wK;) {
              iK += CK.substring(KK, wK.index);
              const aK = gK.case_insensitive ? wK[0].toLowerCase() : wK[0],
                AK = (pK = aK, hK.keywords[pK]);
              if (AK) {
                const [KK, pK] = AK;
                if (bK.addText(iK), iK = "", rK[aK] = (rK[aK] || 0) + 1, rK[aK] <= 7 && (DK += pK), KK.startsWith("_")) iK += wK[0];
                else {
                  const iK = gK.classNameAliases[KK] || KK;
                  vK(wK[0], iK)
                }
              } else iK += wK[0];
              KK = hK.keywordPatternRe.lastIndex, wK = hK.keywordPatternRe.exec(CK)
            }
            var pK;
            iK += CK.substring(KK), bK.addText(iK)
          }

          function UK() {
            null != hK.subLanguage ? function() {
              if ("" === CK) return;
              let KK = null;
              if ("string" === typeof hK.subLanguage) {
                if (!pK[hK.subLanguage]) return void bK.addText(CK);
                KK = PK(hK.subLanguage, CK, !0, NK[hK.subLanguage]), NK[hK.subLanguage] = KK._top
              } else KK = uK(CK, hK.subLanguage.length ? hK.subLanguage : null);
              hK.relevance > 0 && (DK += KK.relevance), bK.__addSublanguage(KK._emitter, KK.language)
            }() : QK(), CK = ""
          }

          function vK(KK, wK) {
            "" !== KK && (bK.startScope(wK), bK.addText(KK), bK.endScope())
          }

          function sK(KK, wK) {
            let iK = 1;
            const pK = wK.length - 1;
            for (; iK <= pK;) {
              if (!KK._emit[iK]) {
                iK++;
                continue
              }
              const pK = gK.classNameAliases[KK[iK]] || KK[iK],
                aK = wK[iK];
              pK ? vK(aK, pK) : (CK = aK, QK(), CK = ""), iK++
            }
          }

          function jK(KK, wK) {
            return KK.scope && "string" === typeof KK.scope && bK.openNode(gK.classNameAliases[KK.scope] || KK.scope), KK.beginScope && (KK.beginScope._wrap ? (vK(CK, gK.classNameAliases[KK.beginScope._wrap] || KK.beginScope._wrap), CK = "") : KK.beginScope._multi && (sK(KK.beginScope, wK), CK = "")), hK = Object.create(KK, {
              parent: {
                value: hK
              }
            }), hK
          }

          function tK(KK, wK, pK) {
            let aK = function(KK, wK) {
              const iK = KK && KK.exec(wK);
              return iK && 0 === iK.index
            }(KK.endRe, pK);
            if (aK) {
              if (KK["on:end"]) {
                const pK = new iK(KK);
                KK["on:end"](wK, pK), pK.isMatchIgnored && (aK = !1)
              }
              if (aK) {
                for (; KK.endsParent && KK.parent;) KK = KK.parent;
                return KK
              }
            }
            if (KK.endsWithParent) return tK(KK.parent, wK, pK)
          }

          function RK(KK) {
            return 0 === hK.matcher.regexIndex ? (CK += KK[0], 1) : (OK = !0, 0)
          }

          function cK(KK) {
            const iK = KK[0],
              pK = wK.substring(KK.index),
              aK = tK(hK, KK, pK);
            if (!aK) return Qw;
            const AK = hK;
            hK.endScope && hK.endScope._wrap ? (UK(), vK(iK, hK.endScope._wrap)) : hK.endScope && hK.endScope._multi ? (UK(), sK(hK.endScope, KK)) : AK.skip ? CK += iK : (AK.returnEnd || AK.excludeEnd || (CK += iK), UK(), AK.excludeEnd && (CK = iK));
            do {
              hK.scope && bK.closeNode(), hK.skip || hK.subLanguage || (DK += hK.relevance), hK = hK.parent
            } while (hK !== aK.parent);
            return aK.starts && jK(aK.starts, KK), AK.returnEnd ? 0 : iK.length
          }
          let YK = {};

          function qK(pK, AK) {
            const VK = AK && AK[0];
            if (CK += pK, null == VK) return UK(), 0;
            if ("EU" === YK.type && "end" === AK.type && YK.index === AK.index && "" === VK) {
              if (CK += wK.slice(AK.index, AK.index + 1), !XK) {
                const wK = new Error(`0 width match regex (${KK})`);
                throw wK.languageName = KK, wK.badRule = YK.rule, wK
              }
              return 1
            }
            if (YK = AK, "EU" === AK.type) return function(KK) {
              const wK = KK[0],
                pK = KK.rule,
                aK = new iK(pK),
                AK = [pK.__beforeBegin, pK["on:begin"]];
              for (const iK of AK)
                if (iK && (iK(KK, aK), aK.isMatchIgnored)) return RK(wK);
              return pK.skip ? CK += wK : (pK.excludeBegin && (CK += wK), UK(), pK.returnBegin || pK.excludeBegin || (CK = wK)), jK(pK, KK), pK.returnBegin ? 0 : wK.length
            }(AK);
            if ("illegal" === AK.type && !aK) {
              const KK = new Error('Illegal lexeme "' + VK + '" for mode "' + (hK.scope || "<unnamed>") + '"');
              throw KK.mode = hK, KK
            }
            if ("end" === AK.type) {
              const KK = cK(AK);
              if (KK !== Qw) return KK
            }
            if ("illegal" === AK.type && "" === VK) return CK += "\n", 1;
            if (MK > 1e5 && MK > 3 * AK.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return CK += VK, VK.length
          }
          const gK = IK(KK);
          if (!gK) throw nK(VK.replace("{}", KK)), new Error('Unknown language: "' + KK + '"');
          const LK = aw(gK);
          let HK = "",
            hK = AK || LK;
          const NK = {},
            bK = new WK.__emitter(WK);
          ! function() {
            const KK = [];
            for (let wK = hK; wK !== gK; wK = wK.parent) wK.scope && KK.unshift(wK.scope);
            KK.forEach((KK => bK.openNode(KK)))
          }();
          let CK = "",
            DK = 0,
            JK = 0,
            MK = 0,
            OK = !1;
          try {
            if (gK.__emitTokens) gK.__emitTokens(wK, bK);
            else {
              for (hK.matcher.considerAll();;) {
                MK++, OK ? OK = !1 : hK.matcher.considerAll(), hK.matcher.lastIndex = JK;
                const KK = hK.matcher.exec(wK);
                if (!KK) break;
                const iK = qK(wK.substring(JK, KK.index), KK);
                JK = KK.index + iK
              }
              qK(wK.substring(JK))
            }
            return bK.finalize(), HK = bK.toHTML(), {
              language: KK,
              value: HK,
              relevance: DK,
              illegal: !1,
              _emitter: bK,
              _top: hK
            }
          } catch (dK) {
            if (dK.message && dK.message.includes("Illegal")) return {
              language: KK,
              value: Vw(wK),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: dK.message,
                index: JK,
                context: wK.slice(JK - 100, JK + 100),
                mode: dK.mode,
                resultSoFar: HK
              },
              _emitter: bK
            };
            if (XK) return {
              language: KK,
              value: Vw(wK),
              illegal: !1,
              relevance: 0,
              errorRaised: dK,
              _emitter: bK,
              _top: hK
            };
            throw dK
          }
        }

        function uK(KK, wK) {
          wK = wK || WK.languages || Object.keys(pK);
          const iK = function(KK) {
              const wK = {
                value: Vw(KK),
                illegal: !1,
                relevance: 0,
                _top: rK,
                _emitter: new WK.__emitter(WK)
              };
              return wK._emitter.addText(KK), wK
            }(KK),
            aK = wK.filter(IK).filter(HK).map((wK => PK(wK, KK, !1)));
          aK.unshift(iK);
          const AK = aK.sort(((KK, wK) => {
              if (KK.relevance !== wK.relevance) return wK.relevance - KK.relevance;
              if (KK.language && wK.language) {
                if (IK(KK.language).supersetOf === wK.language) return 1;
                if (IK(wK.language).supersetOf === KK.language) return -1
              }
              return 0
            })),
            [XK, VK] = AK,
            QK = XK;
          return QK.secondBest = VK, QK
        }

        function YK(KK) {
          let wK = null;
          const iK = function(KK) {
            let wK = KK.className + " ";
            wK += KK.parentNode ? KK.parentNode.className : "";
            const iK = WK.languageDetectRe.exec(wK);
            if (iK) {
              const wK = IK(iK[1]);
              return wK || (BK(VK.replace("{}", iK[1])), BK("Falling back to no-highlight mode for this block.", KK)), wK ? iK[1] : "no-highlight"
            }
            return wK.split(/\s+/).find((KK => RK(KK) || IK(KK)))
          }(KK);
          if (RK(iK)) return;
          if (hK("before:highlightElement", {
              el: KK,
              language: iK
            }), KK.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", KK);
          if (KK.children.length > 0 && (WK.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(KK)), WK.throwUnescapedHTML)) {
            throw new Xw("One of your code blocks includes unescaped HTML.", KK.innerHTML)
          }
          wK = KK;
          const pK = wK.textContent,
            AK = iK ? cK(pK, {
              language: iK,
              ignoreIllegals: !0
            }) : uK(pK);
          KK.innerHTML = AK.value, KK.dataset.highlighted = "yes",
            function(KK, wK, iK) {
              const pK = wK && aK[wK] || iK;
              KK.classList.add("hljs"), KK.classList.add(`language-${pK}`)
            }(KK, iK, AK.language), KK.result = {
              language: AK.language,
              re: AK.relevance,
              relevance: AK.relevance
            }, AK.secondBest && (KK.secondBest = {
              language: AK.secondBest.language,
              relevance: AK.secondBest.relevance
            }), hK("after:highlightElement", {
              el: KK,
              result: AK,
              text: pK
            })
        }
        let qK = !1;

        function gK() {
          if ("loading" === document.readyState) return qK || window.addEventListener("DOMContentLoaded", (function() {
            gK()
          }), !1), void(qK = !0);
          document.querySelectorAll(WK.cssSelector).forEach(YK)
        }

        function IK(KK) {
          return KK = (KK || "").toLowerCase(), pK[KK] || pK[aK[KK]]
        }

        function LK(KK, wK) {
          let {
            languageName: iK
          } = wK;
          "string" === typeof KK && (KK = [KK]), KK.forEach((KK => {
            aK[KK.toLowerCase()] = iK
          }))
        }

        function HK(KK) {
          const wK = IK(KK);
          return wK && !wK.disableAutodetect
        }

        function hK(KK, wK) {
          const iK = KK;
          AK.forEach((function(KK) {
            KK[iK] && KK[iK](wK)
          }))
        }
        Object.assign(KK, {
          highlight: cK,
          highlightAuto: uK,
          highlightAll: gK,
          highlightElement: YK,
          highlightBlock: function(KK) {
            return Kw("10.7.0", "highlightBlock will be removed entirely in v12.0"), Kw("10.7.0", "Please use highlightElement now."), YK(KK)
          },
          configure: function(KK) {
            WK = rw(WK, KK)
          },
          initHighlighting: () => {
            gK(), Kw("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            gK(), Kw("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(wK, iK) {
            let aK = null;
            try {
              aK = iK(KK)
            } catch (AK) {
              if (nK("Language definition for '{}' could not be registered.".replace("{}", wK)), !XK) throw AK;
              nK(AK), aK = rK
            }
            aK.name || (aK.name = wK), pK[wK] = aK, aK.rawDefinition = iK.bind(null, KK), aK.aliases && LK(aK.aliases, {
              languageName: wK
            })
          },
          unregisterLanguage: function(KK) {
            delete pK[KK];
            for (const wK of Object.keys(aK)) aK[wK] === KK && delete aK[wK]
          },
          listLanguages: function() {
            return Object.keys(pK)
          },
          getLanguage: IK,
          registerAliases: LK,
          autoDetection: HK,
          inherit: rw,
          addPlugin: function(KK) {
            ! function(KK) {
              KK["before:highlightBlock"] && !KK["before:highlightElement"] && (KK["before:highlightElement"] = wK => {
                KK["before:highlightBlock"](Object.assign({
                  block: wK.el
                }, wK))
              }), KK["after:highlightBlock"] && !KK["after:highlightElement"] && (KK["after:highlightElement"] = wK => {
                KK["after:highlightBlock"](Object.assign({
                  block: wK.el
                }, wK))
              })
            }(KK), AK.push(KK)
          },
          removePlugin: function(KK) {
            const wK = AK.indexOf(KK); - 1 !== wK && AK.splice(wK, 1)
          }
        }), KK.debugMode = function() {
          XK = !1
        }, KK.safeMode = function() {
          XK = !0
        }, KK.versionString = "11.11.1", KK.regex = {
          concat: jK,
          lookahead: UK,
          either: tK,
          optional: sK,
          anyNumberOfTimes: vK
        };
        for (const iK in FK) "object" === typeof FK[iK] && wK(FK[iK]);
        return Object.assign(KK, FK), KK
      },
      Uw = Ww({});
    Uw.newInstance = () => Ww({}), KK.exports = Uw, Uw.HighlightJS = Uw, Uw.default = Uw
  },
  8549: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    const pK = iK(8554)
  },
  8559: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK
    });
    const pK = "[A-Za-z$_][0-9A-Za-z$_]*",
      aK = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      AK = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      XK = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      VK = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rK = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      QK = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      WK = [].concat(rK, XK, VK);

    function UK(KK) {
      const wK = KK.regex,
        iK = pK,
        UK = "<>",
        vK = "</>",
        sK = {
          EU: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (KK, wK) => {
            const iK = KK[0].length + KK.index,
              pK = KK.input[iK];
            if ("<" === pK || "," === pK) return void wK.ignoreMatch();
            let aK;
            ">" === pK && (((KK, wK) => {
              let {
                after: iK
              } = wK;
              const pK = "</" + KK[0].slice(1);
              return -1 !== KK.input.indexOf(pK, iK)
            })(KK, {
              after: iK
            }) || wK.ignoreMatch());
            const AK = KK.input.substring(iK);
            ((aK = AK.match(/^\s*=/)) || (aK = AK.match(/^\s+extends\s+/)) && 0 === aK.index) && wK.ignoreMatch()
          }
        },
        jK = {
          $pattern: pK,
          keyword: aK,
          literal: AK,
          built_in: WK,
          "variable.language": QK
        },
        tK = "[0-9](_?[0-9])*",
        RK = `\\.(${tK})`,
        cK = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        PK = {
          className: "number",
          variants: [{
            EU: `(\\b(${cK})((${RK})|\\.)?|(${RK}))[eE][+-]?(${tK})\\b`
          }, {
            EU: `\\b(${cK})\\b((${RK})\\b|\\.)?|(${RK})\\b`
          }, {
            EU: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            EU: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            EU: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            EU: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            EU: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        uK = {
          className: "subst",
          EU: "\\$\\{",
          end: "\\}",
          keywords: jK,
          contains: []
        },
        YK = {
          EU: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "xml"
          }
        },
        qK = {
          EU: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "css"
          }
        },
        gK = {
          EU: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "graphql"
          }
        },
        IK = {
          className: "string",
          EU: "`",
          end: "`",
          contains: [KK.BACKSLASH_ESCAPE, uK]
        },
        LK = {
          className: "comment",
          variants: [KK.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              EU: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                EU: "@[A-Za-z]+"
              }, {
                className: "type",
                EU: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                EU: iK + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                EU: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), KK.C_BLOCK_COMMENT_MODE, KK.C_LINE_COMMENT_MODE]
        },
        HK = [KK.APOS_STRING_MODE, KK.QUOTE_STRING_MODE, YK, qK, gK, IK, {
          match: /\$\d+/
        }, PK];
      uK.contains = HK.concat({
        EU: /\{/,
        end: /\}/,
        keywords: jK,
        contains: ["self"].concat(HK)
      });
      const hK = [].concat(LK, uK.contains),
        NK = hK.concat([{
          EU: /(\s*)\(/,
          end: /\)/,
          keywords: jK,
          contains: ["self"].concat(hK)
        }]),
        bK = {
          className: "params",
          EU: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: jK,
          contains: NK
        },
        CK = {
          variants: [{
            match: [/class/, /\s+/, iK, /\s+/, /extends/, /\s+/, wK.concat(iK, "(", wK.concat(/\./, iK), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, iK],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        DK = {
          relevance: 0,
          match: wK.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...XK, ...VK]
          }
        },
        JK = {
          variants: [{
            match: [/function/, /\s+/, iK, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [bK],
          illegal: /%/
        };
      const MK = {
        match: wK.concat(/\b/, (OK = [...rK, "super", "import"].map((KK => `${KK}\\s*\\(`)), wK.concat("(?!", OK.join("|"), ")")), iK, wK.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var OK;
      const dK = {
          EU: wK.concat(/\./, wK.lookahead(wK.concat(iK, /(?![0-9A-Za-z$_(])/))),
          end: iK,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        fK = {
          match: [/get|set/, /\s+/, iK, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            EU: /\(\)/
          }, bK]
        },
        eK = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + KK.UNDERSCORE_IDENT_RE + ")\\s*=>",
        oK = {
          match: [/const|var|let/, /\s+/, iK, /\s*/, /=\s*/, /(async\s*)?/, wK.lookahead(eK)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [bK]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: jK,
        exports: {
          PARAMS_CONTAINS: NK,
          CLASS_REFERENCE: DK
        },
        illegal: /#(?![$_A-z])/,
        contains: [KK.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          EU: /^\s*['"]use (strict|asm)['"]/
        }, KK.APOS_STRING_MODE, KK.QUOTE_STRING_MODE, YK, qK, gK, IK, LK, {
          match: /\$\d+/
        }, PK, DK, {
          scope: "attr",
          match: iK + wK.lookahead(":"),
          relevance: 0
        }, oK, {
          EU: "(" + KK.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [LK, KK.REGEXP_MODE, {
            className: "function",
            EU: eK,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                EU: KK.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                EU: /\(\s*\)/,
                skip: !0
              }, {
                EU: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: jK,
                contains: NK
              }]
            }]
          }, {
            EU: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              EU: UK,
              end: vK
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              EU: sK.EU,
              "on:begin": sK.isTrulyOpeningTag,
              end: sK.end
            }],
            subLanguage: "xml",
            contains: [{
              EU: sK.EU,
              end: sK.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, JK, {
          beginKeywords: "while if switch catch for"
        }, {
          EU: "\\b(?!function)" + KK.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [bK, KK.inherit(KK.TITLE_MODE, {
            EU: iK,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dK, {
          match: "\\$" + iK,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [bK]
        }, MK, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, CK, fK, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8568: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK
    });
    const pK = "[A-Za-z$_][0-9A-Za-z$_]*",
      aK = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      AK = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      XK = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      VK = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rK = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      QK = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      WK = [].concat(rK, XK, VK);

    function UK(KK) {
      const wK = KK.regex,
        iK = pK,
        UK = "<>",
        vK = "</>",
        sK = {
          EU: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (KK, wK) => {
            const iK = KK[0].length + KK.index,
              pK = KK.input[iK];
            if ("<" === pK || "," === pK) return void wK.ignoreMatch();
            let aK;
            ">" === pK && (((KK, wK) => {
              let {
                after: iK
              } = wK;
              const pK = "</" + KK[0].slice(1);
              return -1 !== KK.input.indexOf(pK, iK)
            })(KK, {
              after: iK
            }) || wK.ignoreMatch());
            const AK = KK.input.substring(iK);
            ((aK = AK.match(/^\s*=/)) || (aK = AK.match(/^\s+extends\s+/)) && 0 === aK.index) && wK.ignoreMatch()
          }
        },
        jK = {
          $pattern: pK,
          keyword: aK,
          literal: AK,
          built_in: WK,
          "variable.language": QK
        },
        tK = "[0-9](_?[0-9])*",
        RK = `\\.(${tK})`,
        cK = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        PK = {
          className: "number",
          variants: [{
            EU: `(\\b(${cK})((${RK})|\\.)?|(${RK}))[eE][+-]?(${tK})\\b`
          }, {
            EU: `\\b(${cK})\\b((${RK})\\b|\\.)?|(${RK})\\b`
          }, {
            EU: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            EU: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            EU: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            EU: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            EU: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        uK = {
          className: "subst",
          EU: "\\$\\{",
          end: "\\}",
          keywords: jK,
          contains: []
        },
        YK = {
          EU: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "xml"
          }
        },
        qK = {
          EU: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "css"
          }
        },
        gK = {
          EU: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [KK.BACKSLASH_ESCAPE, uK],
            subLanguage: "graphql"
          }
        },
        IK = {
          className: "string",
          EU: "`",
          end: "`",
          contains: [KK.BACKSLASH_ESCAPE, uK]
        },
        LK = {
          className: "comment",
          variants: [KK.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              EU: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                EU: "@[A-Za-z]+"
              }, {
                className: "type",
                EU: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                EU: iK + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                EU: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), KK.C_BLOCK_COMMENT_MODE, KK.C_LINE_COMMENT_MODE]
        },
        HK = [KK.APOS_STRING_MODE, KK.QUOTE_STRING_MODE, YK, qK, gK, IK, {
          match: /\$\d+/
        }, PK];
      uK.contains = HK.concat({
        EU: /\{/,
        end: /\}/,
        keywords: jK,
        contains: ["self"].concat(HK)
      });
      const hK = [].concat(LK, uK.contains),
        NK = hK.concat([{
          EU: /(\s*)\(/,
          end: /\)/,
          keywords: jK,
          contains: ["self"].concat(hK)
        }]),
        bK = {
          className: "params",
          EU: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: jK,
          contains: NK
        },
        CK = {
          variants: [{
            match: [/class/, /\s+/, iK, /\s+/, /extends/, /\s+/, wK.concat(iK, "(", wK.concat(/\./, iK), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, iK],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        DK = {
          relevance: 0,
          match: wK.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...XK, ...VK]
          }
        },
        JK = {
          variants: [{
            match: [/function/, /\s+/, iK, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [bK],
          illegal: /%/
        };
      const MK = {
        match: wK.concat(/\b/, (OK = [...rK, "super", "import"].map((KK => `${KK}\\s*\\(`)), wK.concat("(?!", OK.join("|"), ")")), iK, wK.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var OK;
      const dK = {
          EU: wK.concat(/\./, wK.lookahead(wK.concat(iK, /(?![0-9A-Za-z$_(])/))),
          end: iK,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        fK = {
          match: [/get|set/, /\s+/, iK, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            EU: /\(\)/
          }, bK]
        },
        eK = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + KK.UNDERSCORE_IDENT_RE + ")\\s*=>",
        oK = {
          match: [/const|var|let/, /\s+/, iK, /\s*/, /=\s*/, /(async\s*)?/, wK.lookahead(eK)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [bK]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: jK,
        exports: {
          PARAMS_CONTAINS: NK,
          CLASS_REFERENCE: DK
        },
        illegal: /#(?![$_A-z])/,
        contains: [KK.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          EU: /^\s*['"]use (strict|asm)['"]/
        }, KK.APOS_STRING_MODE, KK.QUOTE_STRING_MODE, YK, qK, gK, IK, LK, {
          match: /\$\d+/
        }, PK, DK, {
          scope: "attr",
          match: iK + wK.lookahead(":"),
          relevance: 0
        }, oK, {
          EU: "(" + KK.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [LK, KK.REGEXP_MODE, {
            className: "function",
            EU: eK,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                EU: KK.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                EU: /\(\s*\)/,
                skip: !0
              }, {
                EU: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: jK,
                contains: NK
              }]
            }]
          }, {
            EU: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              EU: UK,
              end: vK
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              EU: sK.EU,
              "on:begin": sK.isTrulyOpeningTag,
              end: sK.end
            }],
            subLanguage: "xml",
            contains: [{
              EU: sK.EU,
              end: sK.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, JK, {
          beginKeywords: "while if switch catch for"
        }, {
          EU: "\\b(?!function)" + KK.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [bK, KK.inherit(KK.TITLE_MODE, {
            EU: iK,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, dK, {
          match: "\\$" + iK,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [bK]
        }, MK, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, CK, fK, {
          match: /\$[(.]/
        }]
      }
    }

    function vK(KK) {
      const wK = KK.regex,
        iK = UK(KK),
        XK = pK,
        VK = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        rK = {
          EU: [/namespace/, /\s+/, KK.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        vK = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: VK
          },
          contains: [iK.exports.CLASS_REFERENCE]
        },
        sK = {
          $pattern: pK,
          keyword: aK.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: AK,
          built_in: WK.concat(VK),
          "variable.language": QK
        },
        jK = {
          className: "meta",
          EU: "@" + XK
        },
        tK = (KK, wK, iK) => {
          const pK = KK.contains.findIndex((KK => KK.label === wK));
          if (-1 === pK) throw new Error("can not find mode to replace");
          KK.contains.splice(pK, 1, iK)
        };
      Object.assign(iK.keywords, sK), iK.exports.PARAMS_CONTAINS.push(jK);
      const RK = iK.contains.find((KK => "attr" === KK.scope)),
        cK = Object.assign({}, RK, {
          match: wK.concat(XK, wK.lookahead(/\s*\?:/))
        });
      iK.exports.PARAMS_CONTAINS.push([iK.exports.CLASS_REFERENCE, RK, cK]), iK.contains = iK.contains.concat([jK, rK, vK, cK]), tK(iK, "shebang", KK.SHEBANG()), tK(iK, "use_strict", {
        className: "meta",
        relevance: 10,
        EU: /^\s*['"]use strict['"]/
      });
      return iK.contains.find((KK => "func.def" === KK.label)).relevance = 0, Object.assign(iK, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), iK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);