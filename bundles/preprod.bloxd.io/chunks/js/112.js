export const id = 112;
export const ids = [112];
export const modules = {
  7749: EE => {
    function mE(EE) {
      return EE instanceof Map ? EE.clear = EE.delete = EE.set = function() {
        throw new Error("map is read-only")
      } : EE instanceof Set && (EE.add = EE.clear = EE.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(EE), Object.getOwnPropertyNames(EE).forEach((XE => {
        const uE = EE[XE],
          OE = typeof uE;
        "object" !== OE && "function" !== OE || Object.isFrozen(uE) || mE(uE)
      })), EE
    }
    class XE {
      constructor(EE) {
        void 0 === EE.data && (EE.data = {}), this.data = EE.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function uE(EE) {
      return EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function OE(EE) {
      const mE = Object.create(null);
      for (const pE in EE) mE[pE] = EE[pE];
      for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
      return uE.forEach((function(EE) {
        for (const XE in EE) mE[XE] = EE[XE]
      })), mE
    }
    const pE = EE => !!EE.scope;
    class lE {
      constructor(EE, mE) {
        this.buffer = "", this.classPrefix = mE.classPrefix, EE.walk(this)
      }
      addText(EE) {
        this.buffer += uE(EE)
      }
      openNode(EE) {
        if (!pE(EE)) return;
        const mE = ((EE, mE) => {
          let {
            prefix: XE
          } = mE;
          if (EE.startsWith("language:")) return EE.replace("language:", "language-");
          if (EE.includes(".")) {
            const mE = EE.split(".");
            return [`${XE}${mE.shift()}`, ...mE.map(((EE, mE) => `${EE}${"_".repeat(mE+1)}`))].join(" ")
          }
          return `${XE}${EE}`
        })(EE.scope, {
          prefix: this.classPrefix
        });
        this.span(mE)
      }
      closeNode(EE) {
        pE(EE) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(EE) {
        this.buffer += `<span class="${EE}">`
      }
    }
    const UE = function() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mE = {
        children: []
      };
      return Object.assign(mE, EE), mE
    };
    class DE {
      constructor() {
        this.Wy = UE(), this.stack = [this.Wy]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.Wy
      }
      add(EE) {
        this.top.children.push(EE)
      }
      openNode(EE) {
        const mE = UE({
          scope: EE
        });
        this.add(mE), this.stack.push(mE)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.Wy, null, 4)
      }
      walk(EE) {
        return this.constructor._walk(EE, this.Wy)
      }
      static _walk(EE, mE) {
        return "string" === typeof mE ? EE.addText(mE) : mE.children && (EE.openNode(mE), mE.children.forEach((mE => this._walk(EE, mE))), EE.closeNode(mE)), EE
      }
      static _collapse(EE) {
        "string" !== typeof EE && EE.children && (EE.children.every((EE => "string" === typeof EE)) ? EE.children = [EE.children.join("")] : EE.children.forEach((EE => {
          DE._collapse(EE)
        })))
      }
    }
    class qE extends DE {
      constructor(EE) {
        super(), this.options = EE
      }
      addText(EE) {
        "" !== EE && this.add(EE)
      }
      startScope(EE) {
        this.openNode(EE)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(EE, mE) {
        const XE = EE.root;
        mE && (XE.scope = `language:${mE}`), this.add(XE)
      }
      toHTML() {
        return new lE(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function CE(EE) {
      return EE ? "string" === typeof EE ? EE : EE.source : null
    }

    function IE(EE) {
      return ME("(?=", EE, ")")
    }

    function cE(EE) {
      return ME("(?:", EE, ")*")
    }

    function LE(EE) {
      return ME("(?:", EE, ")?")
    }

    function ME() {
      for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
      return mE.map((EE => CE(EE))).join("")
    }

    function eE() {
      for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
      const uE = function(EE) {
        const mE = EE[EE.length - 1];
        return "object" === typeof mE && mE.constructor === Object ? (EE.splice(EE.length - 1, 1), mE) : {}
      }(mE);
      return "(" + (uE.capture ? "" : "?:") + mE.map((EE => CE(EE))).join("|") + ")"
    }

    function AE(EE) {
      return new RegExp(EE.toString() + "|").exec("").length - 1
    }
    const PE = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function oE(EE, mE) {
      let {
        joinWith: XE
      } = mE, uE = 0;
      return EE.map((EE => {
        uE += 1;
        const mE = uE;
        let XE = CE(EE),
          OE = "";
        for (; XE.length > 0;) {
          const EE = PE.exec(XE);
          if (!EE) {
            OE += XE;
            break
          }
          OE += XE.substring(0, EE.index), XE = XE.substring(EE.index + EE[0].length), "\\" === EE[0][0] && EE[1] ? OE += "\\" + String(Number(EE[1]) + mE) : (OE += EE[0], "(" === EE[0] && uE++)
        }
        return OE
      })).map((EE => `(${EE})`)).join(XE)
    }
    const JE = "[a-zA-Z]\\w*",
      TE = "[a-zA-Z_]\\w*",
      yE = "\\b\\d+(\\.\\d+)?",
      bE = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      HE = "\\b(0b[01]+)",
      hE = {
        zI: "\\\\[\\s\\S]",
        relevance: 0
      },
      jE = {
        scope: "string",
        zI: "'",
        end: "'",
        illegal: "\\n",
        contains: [hE]
      },
      zE = {
        scope: "string",
        zI: '"',
        end: '"',
        illegal: "\\n",
        contains: [hE]
      },
      QE = function(EE, mE) {
        const XE = OE({
          scope: "comment",
          zI: EE,
          end: mE,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        XE.contains.push({
          scope: "doctag",
          zI: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const uE = eE("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return XE.contains.push({
          zI: ME(/[ ]+/, "(", uE, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), XE
      },
      SE = QE("//", "$"),
      iE = QE("/\\*", "\\*/"),
      sE = QE("#", "$"),
      RE = {
        scope: "number",
        zI: yE,
        relevance: 0
      },
      BE = {
        scope: "number",
        zI: bE,
        relevance: 0
      },
      fE = {
        scope: "number",
        zI: HE,
        relevance: 0
      },
      KE = {
        scope: "regexp",
        zI: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [hE, {
          zI: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [hE]
        }]
      },
      gE = {
        scope: "title",
        zI: JE,
        relevance: 0
      },
      WE = {
        scope: "title",
        zI: TE,
        relevance: 0
      },
      xE = {
        zI: "\\.\\s*" + TE,
        relevance: 0
      };
    var NE = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: jE,
      BACKSLASH_ESCAPE: hE,
      BINARY_NUMBER_MODE: fE,
      BINARY_NUMBER_RE: HE,
      COMMENT: QE,
      C_BLOCK_COMMENT_MODE: iE,
      C_LINE_COMMENT_MODE: SE,
      C_NUMBER_MODE: BE,
      C_NUMBER_RE: bE,
      END_SAME_AS_BEGIN: function(EE) {
        return Object.assign(EE, {
          "on:begin": (EE, mE) => {
            mE.data._beginMatch = EE[1]
          },
          "on:end": (EE, mE) => {
            mE.data._beginMatch !== EE[1] && mE.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: sE,
      IDENT_RE: JE,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: xE,
      NUMBER_MODE: RE,
      NUMBER_RE: yE,
      PHRASAL_WORDS_MODE: {
        zI: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: zE,
      REGEXP_MODE: KE,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const mE = /^#![ ]*\//;
        return EE.binary && (EE.zI = ME(mE, /.*\b/, EE.binary, /\b.*/)), OE({
          scope: "meta",
          zI: mE,
          end: /$/,
          relevance: 0,
          "on:begin": (EE, mE) => {
            0 !== EE.index && mE.ignoreMatch()
          }
        }, EE)
      },
      TITLE_MODE: gE,
      UNDERSCORE_IDENT_RE: TE,
      UNDERSCORE_TITLE_MODE: WE
    });

    function FE(EE, mE) {
      "." === EE.input[EE.index - 1] && mE.ignoreMatch()
    }

    function wE(EE, mE) {
      void 0 !== EE.className && (EE.scope = EE.className, delete EE.className)
    }

    function GE(EE, mE) {
      mE && EE.beginKeywords && (EE.zI = "\\b(" + EE.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", EE.__beforeBegin = FE, EE.keywords = EE.keywords || EE.beginKeywords, delete EE.beginKeywords, void 0 === EE.relevance && (EE.relevance = 0))
    }

    function vE(EE, mE) {
      Array.isArray(EE.illegal) && (EE.illegal = eE(...EE.illegal))
    }

    function nE(EE, mE) {
      if (EE.match) {
        if (EE.zI || EE.end) throw new Error("begin & end are not supported with match");
        EE.zI = EE.match, delete EE.match
      }
    }

    function VE(EE, mE) {
      void 0 === EE.relevance && (EE.relevance = 1)
    }
    const YE = (EE, mE) => {
        if (!EE.beforeMatch) return;
        if (EE.starts) throw new Error("beforeMatch cannot be used with starts");
        const XE = Object.assign({}, EE);
        Object.keys(EE).forEach((mE => {
          delete EE[mE]
        })), EE.keywords = XE.keywords, EE.zI = ME(XE.beforeMatch, IE(XE.zI)), EE.starts = {
          relevance: 0,
          contains: [Object.assign(XE, {
            endsParent: !0
          })]
        }, EE.relevance = 0, delete XE.beforeMatch
      },
      kE = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function rE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const uE = Object.create(null);
      return "string" === typeof EE ? OE(XE, EE.split(" ")) : Array.isArray(EE) ? OE(XE, EE) : Object.keys(EE).forEach((function(XE) {
        Object.assign(uE, rE(EE[XE], mE, XE))
      })), uE;

      function OE(EE, XE) {
        mE && (XE = XE.map((EE => EE.toLowerCase()))), XE.forEach((function(mE) {
          const XE = mE.split("|");
          uE[XE[0]] = [EE, ZE(XE[0], XE[1])]
        }))
      }
    }

    function ZE(EE, mE) {
      return mE ? Number(mE) : function(EE) {
        return kE.includes(EE.toLowerCase())
      }(EE) ? 0 : 1
    }
    const dE = {},
      aE = EE => {
        console.error(EE)
      },
      tE = function(EE) {
        for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
        console.log(`WARN: ${EE}`, ...XE)
      },
      Em = (EE, mE) => {
        dE[`${EE}/${mE}`] || (console.log(`Deprecated as of ${EE}. ${mE}`), dE[`${EE}/${mE}`] = !0)
      },
      mm = new Error;

    function Xm(EE, mE, XE) {
      let {
        key: uE
      } = XE, OE = 0;
      const pE = EE[uE],
        lE = {},
        UE = {};
      for (let DE = 1; DE <= mE.length; DE++) UE[DE + OE] = pE[DE], lE[DE + OE] = !0, OE += AE(mE[DE - 1]);
      EE[uE] = UE, EE[uE]._emit = lE, EE[uE]._multi = !0
    }

    function um(EE) {
      ! function(EE) {
        EE.scope && "object" === typeof EE.scope && null !== EE.scope && (EE.beginScope = EE.scope, delete EE.scope)
      }(EE), "string" === typeof EE.beginScope && (EE.beginScope = {
          _wrap: EE.beginScope
        }), "string" === typeof EE.endScope && (EE.endScope = {
          _wrap: EE.endScope
        }),
        function(EE) {
          if (Array.isArray(EE.zI)) {
            if (EE.skip || EE.excludeBegin || EE.returnBegin) throw aE("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), mm;
            if ("object" !== typeof EE.beginScope || null === EE.beginScope) throw aE("beginScope must be object"), mm;
            Xm(EE, EE.zI, {
              key: "beginScope"
            }), EE.zI = oE(EE.zI, {
              joinWith: ""
            })
          }
        }(EE),
        function(EE) {
          if (Array.isArray(EE.end)) {
            if (EE.skip || EE.excludeEnd || EE.returnEnd) throw aE("skip, excludeEnd, returnEnd not compatible with endScope: {}"), mm;
            if ("object" !== typeof EE.endScope || null === EE.endScope) throw aE("endScope must be object"), mm;
            Xm(EE, EE.end, {
              key: "endScope"
            }), EE.end = oE(EE.end, {
              joinWith: ""
            })
          }
        }(EE)
    }

    function Om(EE) {
      function mE(mE, XE) {
        return new RegExp(CE(mE), "m" + (EE.case_insensitive ? "i" : "") + (EE.unicodeRegex ? "u" : "") + (XE ? "g" : ""))
      }
      class XE {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(EE, mE) {
          mE.position = this.position++, this.matchIndexes[this.matchAt] = mE, this.regexes.push([mE, EE]), this.matchAt += AE(EE) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const EE = this.regexes.map((EE => EE[1]));
          this.matcherRe = mE(oE(EE, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(EE) {
          this.matcherRe.lastIndex = this.lastIndex;
          const mE = this.matcherRe.exec(EE);
          if (!mE) return null;
          const XE = mE.findIndex(((EE, mE) => mE > 0 && void 0 !== EE)),
            uE = this.matchIndexes[XE];
          return mE.splice(0, XE), Object.assign(mE, uE)
        }
      }
      class uE {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(EE) {
          if (this.multiRegexes[EE]) return this.multiRegexes[EE];
          const mE = new XE;
          return this.rules.slice(EE).forEach((EE => {
            let [XE, uE] = EE;
            return mE.addRule(XE, uE)
          })), mE.compile(), this.multiRegexes[EE] = mE, mE
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(EE, mE) {
          this.rules.push([EE, mE]), "zI" === mE.type && this.count++
        }
        exec(EE) {
          const mE = this.getMatcher(this.regexIndex);
          mE.lastIndex = this.lastIndex;
          let XE = mE.exec(EE);
          if (this.resumingScanAtSamePosition())
            if (XE && XE.index === this.lastIndex);
            else {
              const mE = this.getMatcher(0);
              mE.lastIndex = this.lastIndex + 1, XE = mE.exec(EE)
            } return XE && (this.regexIndex += XE.position + 1, this.regexIndex === this.count && this.considerAll()), XE
        }
      }
      if (EE.compilerExtensions || (EE.compilerExtensions = []), EE.contains && EE.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return EE.classNameAliases = OE(EE.classNameAliases || {}),
        function XE(pE, lE) {
          const UE = pE;
          if (pE.isCompiled) return UE;
          [wE, nE, um, YE].forEach((EE => EE(pE, lE))), EE.compilerExtensions.forEach((EE => EE(pE, lE))), pE.__beforeBegin = null, [GE, vE, VE].forEach((EE => EE(pE, lE))), pE.isCompiled = !0;
          let DE = null;
          return "object" === typeof pE.keywords && pE.keywords.$pattern && (pE.keywords = Object.assign({}, pE.keywords), DE = pE.keywords.$pattern, delete pE.keywords.$pattern), DE = DE || /\w+/, pE.keywords && (pE.keywords = rE(pE.keywords, EE.case_insensitive)), UE.keywordPatternRe = mE(DE, !0), lE && (pE.zI || (pE.zI = /\B|\b/), UE.beginRe = mE(UE.zI), pE.end || pE.endsWithParent || (pE.end = /\B|\b/), pE.end && (UE.endRe = mE(UE.end)), UE.terminatorEnd = CE(UE.end) || "", pE.endsWithParent && lE.terminatorEnd && (UE.terminatorEnd += (pE.end ? "|" : "") + lE.terminatorEnd)), pE.illegal && (UE.illegalRe = mE(pE.illegal)), pE.contains || (pE.contains = []), pE.contains = [].concat(...pE.contains.map((function(EE) {
            return function(EE) {
              EE.variants && !EE.cachedVariants && (EE.cachedVariants = EE.variants.map((function(mE) {
                return OE(EE, {
                  variants: null
                }, mE)
              })));
              if (EE.cachedVariants) return EE.cachedVariants;
              if (pm(EE)) return OE(EE, {
                starts: EE.starts ? OE(EE.starts) : null
              });
              if (Object.isFrozen(EE)) return OE(EE);
              return EE
            }("self" === EE ? pE : EE)
          }))), pE.contains.forEach((function(EE) {
            XE(EE, UE)
          })), pE.starts && XE(pE.starts, lE), UE.matcher = function(EE) {
            const mE = new uE;
            return EE.contains.forEach((EE => mE.addRule(EE.zI, {
              rule: EE,
              type: "zI"
            }))), EE.terminatorEnd && mE.addRule(EE.terminatorEnd, {
              type: "end"
            }), EE.illegal && mE.addRule(EE.illegal, {
              type: "illegal"
            }), mE
          }(UE), UE
        }(EE)
    }

    function pm(EE) {
      return !!EE && (EE.endsWithParent || pm(EE.starts))
    }
    class lm extends Error {
      constructor(EE, mE) {
        super(EE), this.name = "HTMLInjectionError", this.html = mE
      }
    }
    const Um = uE,
      Dm = OE,
      qm = Symbol("nomatch"),
      Cm = function(EE) {
        const uE = Object.create(null),
          OE = Object.create(null),
          pE = [];
        let lE = !0;
        const UE = "Could not find the language '{}', did you forget to load/include a language module?",
          DE = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let CE = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: qE
        };

        function AE(EE) {
          return CE.noHighlightRe.test(EE)
        }

        function PE(EE, mE, XE) {
          let uE = "",
            OE = "";
          "object" === typeof mE ? (uE = EE, XE = mE.ignoreIllegals, OE = mE.language) : (Em("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Em("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), OE = EE, uE = mE), void 0 === XE && (XE = !0);
          const pE = {
            code: uE,
            language: OE
          };
          zE("before:highlight", pE);
          const lE = pE.result ? pE.result : oE(pE.language, pE.code, XE);
          return lE.code = pE.code, zE("after:highlight", lE), lE
        }

        function oE(EE, mE, OE, pE) {
          const DE = Object.create(null);

          function qE() {
            if (!zE.keywords) return void SE.addText(iE);
            let EE = 0;
            zE.keywordPatternRe.lastIndex = 0;
            let mE = zE.keywordPatternRe.exec(iE),
              XE = "";
            for (; mE;) {
              XE += iE.substring(EE, mE.index);
              const OE = bE.case_insensitive ? mE[0].toLowerCase() : mE[0],
                pE = (uE = OE, zE.keywords[uE]);
              if (pE) {
                const [EE, uE] = pE;
                if (SE.addText(XE), XE = "", DE[OE] = (DE[OE] || 0) + 1, DE[OE] <= 7 && (sE += uE), EE.startsWith("_")) XE += mE[0];
                else {
                  const XE = bE.classNameAliases[EE] || EE;
                  cE(mE[0], XE)
                }
              } else XE += mE[0];
              EE = zE.keywordPatternRe.lastIndex, mE = zE.keywordPatternRe.exec(iE)
            }
            var uE;
            XE += iE.substring(EE), SE.addText(XE)
          }

          function IE() {
            null != zE.subLanguage ? function() {
              if ("" === iE) return;
              let EE = null;
              if ("string" === typeof zE.subLanguage) {
                if (!uE[zE.subLanguage]) return void SE.addText(iE);
                EE = oE(zE.subLanguage, iE, !0, QE[zE.subLanguage]), QE[zE.subLanguage] = EE._top
              } else EE = JE(iE, zE.subLanguage.length ? zE.subLanguage : null);
              zE.relevance > 0 && (sE += EE.relevance), SE.__addSublanguage(EE._emitter, EE.language)
            }() : qE(), iE = ""
          }

          function cE(EE, mE) {
            "" !== EE && (SE.startScope(mE), SE.addText(EE), SE.endScope())
          }

          function LE(EE, mE) {
            let XE = 1;
            const uE = mE.length - 1;
            for (; XE <= uE;) {
              if (!EE._emit[XE]) {
                XE++;
                continue
              }
              const uE = bE.classNameAliases[EE[XE]] || EE[XE],
                OE = mE[XE];
              uE ? cE(OE, uE) : (iE = OE, qE(), iE = ""), XE++
            }
          }

          function ME(EE, mE) {
            return EE.scope && "string" === typeof EE.scope && SE.openNode(bE.classNameAliases[EE.scope] || EE.scope), EE.beginScope && (EE.beginScope._wrap ? (cE(iE, bE.classNameAliases[EE.beginScope._wrap] || EE.beginScope._wrap), iE = "") : EE.beginScope._multi && (LE(EE.beginScope, mE), iE = "")), zE = Object.create(EE, {
              parent: {
                value: zE
              }
            }), zE
          }

          function eE(EE, mE, uE) {
            let OE = function(EE, mE) {
              const XE = EE && EE.exec(mE);
              return XE && 0 === XE.index
            }(EE.endRe, uE);
            if (OE) {
              if (EE["on:end"]) {
                const uE = new XE(EE);
                EE["on:end"](mE, uE), uE.isMatchIgnored && (OE = !1)
              }
              if (OE) {
                for (; EE.endsParent && EE.parent;) EE = EE.parent;
                return EE
              }
            }
            if (EE.endsWithParent) return eE(EE.parent, mE, uE)
          }

          function AE(EE) {
            return 0 === zE.matcher.regexIndex ? (iE += EE[0], 1) : (fE = !0, 0)
          }

          function PE(EE) {
            const XE = EE[0],
              uE = mE.substring(EE.index),
              OE = eE(zE, EE, uE);
            if (!OE) return qm;
            const pE = zE;
            zE.endScope && zE.endScope._wrap ? (IE(), cE(XE, zE.endScope._wrap)) : zE.endScope && zE.endScope._multi ? (IE(), LE(zE.endScope, EE)) : pE.skip ? iE += XE : (pE.returnEnd || pE.excludeEnd || (iE += XE), IE(), pE.excludeEnd && (iE = XE));
            do {
              zE.scope && SE.closeNode(), zE.skip || zE.subLanguage || (sE += zE.relevance), zE = zE.parent
            } while (zE !== OE.parent);
            return OE.starts && ME(OE.starts, EE), pE.returnEnd ? 0 : XE.length
          }
          let TE = {};

          function yE(uE, pE) {
            const UE = pE && pE[0];
            if (iE += uE, null == UE) return IE(), 0;
            if ("zI" === TE.type && "end" === pE.type && TE.index === pE.index && "" === UE) {
              if (iE += mE.slice(pE.index, pE.index + 1), !lE) {
                const mE = new Error(`0 width match regex (${EE})`);
                throw mE.languageName = EE, mE.badRule = TE.rule, mE
              }
              return 1
            }
            if (TE = pE, "zI" === pE.type) return function(EE) {
              const mE = EE[0],
                uE = EE.rule,
                OE = new XE(uE),
                pE = [uE.__beforeBegin, uE["on:begin"]];
              for (const XE of pE)
                if (XE && (XE(EE, OE), OE.isMatchIgnored)) return AE(mE);
              return uE.skip ? iE += mE : (uE.excludeBegin && (iE += mE), IE(), uE.returnBegin || uE.excludeBegin || (iE = mE)), ME(uE, EE), uE.returnBegin ? 0 : mE.length
            }(pE);
            if ("illegal" === pE.type && !OE) {
              const EE = new Error('Illegal lexeme "' + UE + '" for mode "' + (zE.scope || "<unnamed>") + '"');
              throw EE.mode = zE, EE
            }
            if ("end" === pE.type) {
              const EE = PE(pE);
              if (EE !== qm) return EE
            }
            if ("illegal" === pE.type && "" === UE) return iE += "\n", 1;
            if (BE > 1e5 && BE > 3 * pE.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return iE += UE, UE.length
          }
          const bE = HE(EE);
          if (!bE) throw aE(UE.replace("{}", EE)), new Error('Unknown language: "' + EE + '"');
          const hE = Om(bE);
          let jE = "",
            zE = pE || hE;
          const QE = {},
            SE = new CE.__emitter(CE);
          ! function() {
            const EE = [];
            for (let mE = zE; mE !== bE; mE = mE.parent) mE.scope && EE.unshift(mE.scope);
            EE.forEach((EE => SE.openNode(EE)))
          }();
          let iE = "",
            sE = 0,
            RE = 0,
            BE = 0,
            fE = !1;
          try {
            if (bE.__emitTokens) bE.__emitTokens(mE, SE);
            else {
              for (zE.matcher.considerAll();;) {
                BE++, fE ? fE = !1 : zE.matcher.considerAll(), zE.matcher.lastIndex = RE;
                const EE = zE.matcher.exec(mE);
                if (!EE) break;
                const XE = yE(mE.substring(RE, EE.index), EE);
                RE = EE.index + XE
              }
              yE(mE.substring(RE))
            }
            return SE.finalize(), jE = SE.toHTML(), {
              language: EE,
              value: jE,
              relevance: sE,
              illegal: !1,
              _emitter: SE,
              _top: zE
            }
          } catch (KE) {
            if (KE.message && KE.message.includes("Illegal")) return {
              language: EE,
              value: Um(mE),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: KE.message,
                index: RE,
                context: mE.slice(RE - 100, RE + 100),
                mode: KE.mode,
                resultSoFar: jE
              },
              _emitter: SE
            };
            if (lE) return {
              language: EE,
              value: Um(mE),
              illegal: !1,
              relevance: 0,
              errorRaised: KE,
              _emitter: SE,
              _top: zE
            };
            throw KE
          }
        }

        function JE(EE, mE) {
          mE = mE || CE.languages || Object.keys(uE);
          const XE = function(EE) {
              const mE = {
                value: Um(EE),
                illegal: !1,
                relevance: 0,
                _top: DE,
                _emitter: new CE.__emitter(CE)
              };
              return mE._emitter.addText(EE), mE
            }(EE),
            OE = mE.filter(HE).filter(jE).map((mE => oE(mE, EE, !1)));
          OE.unshift(XE);
          const pE = OE.sort(((EE, mE) => {
              if (EE.relevance !== mE.relevance) return mE.relevance - EE.relevance;
              if (EE.language && mE.language) {
                if (HE(EE.language).supersetOf === mE.language) return 1;
                if (HE(mE.language).supersetOf === EE.language) return -1
              }
              return 0
            })),
            [lE, UE] = pE,
            qE = lE;
          return qE.secondBest = UE, qE
        }

        function TE(EE) {
          let mE = null;
          const XE = function(EE) {
            let mE = EE.className + " ";
            mE += EE.parentNode ? EE.parentNode.className : "";
            const XE = CE.languageDetectRe.exec(mE);
            if (XE) {
              const mE = HE(XE[1]);
              return mE || (tE(UE.replace("{}", XE[1])), tE("Falling back to no-highlight mode for this block.", EE)), mE ? XE[1] : "no-highlight"
            }
            return mE.split(/\s+/).find((EE => AE(EE) || HE(EE)))
          }(EE);
          if (AE(XE)) return;
          if (zE("before:highlightElement", {
              el: EE,
              language: XE
            }), EE.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", EE);
          if (EE.children.length > 0 && (CE.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(EE)), CE.throwUnescapedHTML)) {
            throw new lm("One of your code blocks includes unescaped HTML.", EE.innerHTML)
          }
          mE = EE;
          const uE = mE.textContent,
            pE = XE ? PE(uE, {
              language: XE,
              ignoreIllegals: !0
            }) : JE(uE);
          EE.innerHTML = pE.value, EE.dataset.highlighted = "yes",
            function(EE, mE, XE) {
              const uE = mE && OE[mE] || XE;
              EE.classList.add("hljs"), EE.classList.add(`language-${uE}`)
            }(EE, XE, pE.language), EE.result = {
              language: pE.language,
              re: pE.relevance,
              relevance: pE.relevance
            }, pE.secondBest && (EE.secondBest = {
              language: pE.secondBest.language,
              relevance: pE.secondBest.relevance
            }), zE("after:highlightElement", {
              el: EE,
              result: pE,
              text: uE
            })
        }
        let yE = !1;

        function bE() {
          if ("loading" === document.readyState) return yE || window.addEventListener("DOMContentLoaded", (function() {
            bE()
          }), !1), void(yE = !0);
          document.querySelectorAll(CE.cssSelector).forEach(TE)
        }

        function HE(EE) {
          return EE = (EE || "").toLowerCase(), uE[EE] || uE[OE[EE]]
        }

        function hE(EE, mE) {
          let {
            languageName: XE
          } = mE;
          "string" === typeof EE && (EE = [EE]), EE.forEach((EE => {
            OE[EE.toLowerCase()] = XE
          }))
        }

        function jE(EE) {
          const mE = HE(EE);
          return mE && !mE.disableAutodetect
        }

        function zE(EE, mE) {
          const XE = EE;
          pE.forEach((function(EE) {
            EE[XE] && EE[XE](mE)
          }))
        }
        Object.assign(EE, {
          highlight: PE,
          highlightAuto: JE,
          highlightAll: bE,
          highlightElement: TE,
          highlightBlock: function(EE) {
            return Em("10.7.0", "highlightBlock will be removed entirely in v12.0"), Em("10.7.0", "Please use highlightElement now."), TE(EE)
          },
          configure: function(EE) {
            CE = Dm(CE, EE)
          },
          initHighlighting: () => {
            bE(), Em("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            bE(), Em("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(mE, XE) {
            let OE = null;
            try {
              OE = XE(EE)
            } catch (pE) {
              if (aE("Language definition for '{}' could not be registered.".replace("{}", mE)), !lE) throw pE;
              aE(pE), OE = DE
            }
            OE.name || (OE.name = mE), uE[mE] = OE, OE.rawDefinition = XE.bind(null, EE), OE.aliases && hE(OE.aliases, {
              languageName: mE
            })
          },
          unregisterLanguage: function(EE) {
            delete uE[EE];
            for (const mE of Object.keys(OE)) OE[mE] === EE && delete OE[mE]
          },
          listLanguages: function() {
            return Object.keys(uE)
          },
          getLanguage: HE,
          registerAliases: hE,
          autoDetection: jE,
          inherit: Dm,
          addPlugin: function(EE) {
            ! function(EE) {
              EE["before:highlightBlock"] && !EE["before:highlightElement"] && (EE["before:highlightElement"] = mE => {
                EE["before:highlightBlock"](Object.assign({
                  block: mE.el
                }, mE))
              }), EE["after:highlightBlock"] && !EE["after:highlightElement"] && (EE["after:highlightElement"] = mE => {
                EE["after:highlightBlock"](Object.assign({
                  block: mE.el
                }, mE))
              })
            }(EE), pE.push(EE)
          },
          removePlugin: function(EE) {
            const mE = pE.indexOf(EE); - 1 !== mE && pE.splice(mE, 1)
          }
        }), EE.debugMode = function() {
          lE = !1
        }, EE.safeMode = function() {
          lE = !0
        }, EE.versionString = "11.11.1", EE.regex = {
          concat: ME,
          lookahead: IE,
          either: eE,
          optional: LE,
          anyNumberOfTimes: cE
        };
        for (const XE in NE) "object" === typeof NE[XE] && mE(NE[XE]);
        return Object.assign(EE, NE), EE
      },
      Im = Cm({});
    Im.newInstance = () => Cm({}), EE.exports = Im, Im.HighlightJS = Im, Im.default = Im
  },
  7741: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = XE(7749)
  },
  7755: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => IE
    });
    const uE = "[A-Za-z$_][0-9A-Za-z$_]*",
      OE = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      pE = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      lE = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      UE = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      DE = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      qE = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      CE = [].concat(DE, lE, UE);

    function IE(EE) {
      const mE = EE.regex,
        XE = uE,
        IE = "<>",
        cE = "</>",
        LE = {
          zI: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (EE, mE) => {
            const XE = EE[0].length + EE.index,
              uE = EE.input[XE];
            if ("<" === uE || "," === uE) return void mE.ignoreMatch();
            let OE;
            ">" === uE && (((EE, mE) => {
              let {
                after: XE
              } = mE;
              const uE = "</" + EE[0].slice(1);
              return -1 !== EE.input.indexOf(uE, XE)
            })(EE, {
              after: XE
            }) || mE.ignoreMatch());
            const pE = EE.input.substring(XE);
            ((OE = pE.match(/^\s*=/)) || (OE = pE.match(/^\s+extends\s+/)) && 0 === OE.index) && mE.ignoreMatch()
          }
        },
        ME = {
          $pattern: uE,
          keyword: OE,
          literal: pE,
          built_in: CE,
          "variable.language": qE
        },
        eE = "[0-9](_?[0-9])*",
        AE = `\\.(${eE})`,
        PE = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        oE = {
          className: "number",
          variants: [{
            zI: `(\\b(${PE})((${AE})|\\.)?|(${AE}))[eE][+-]?(${eE})\\b`
          }, {
            zI: `\\b(${PE})\\b((${AE})\\b|\\.)?|(${AE})\\b`
          }, {
            zI: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zI: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zI: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zI: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zI: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        JE = {
          className: "subst",
          zI: "\\$\\{",
          end: "\\}",
          keywords: ME,
          contains: []
        },
        TE = {
          zI: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "xml"
          }
        },
        yE = {
          zI: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "css"
          }
        },
        bE = {
          zI: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "graphql"
          }
        },
        HE = {
          className: "string",
          zI: "`",
          end: "`",
          contains: [EE.BACKSLASH_ESCAPE, JE]
        },
        hE = {
          className: "comment",
          variants: [EE.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zI: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zI: "@[A-Za-z]+"
              }, {
                className: "type",
                zI: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zI: XE + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zI: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), EE.C_BLOCK_COMMENT_MODE, EE.C_LINE_COMMENT_MODE]
        },
        jE = [EE.APOS_STRING_MODE, EE.QUOTE_STRING_MODE, TE, yE, bE, HE, {
          match: /\$\d+/
        }, oE];
      JE.contains = jE.concat({
        zI: /\{/,
        end: /\}/,
        keywords: ME,
        contains: ["self"].concat(jE)
      });
      const zE = [].concat(hE, JE.contains),
        QE = zE.concat([{
          zI: /(\s*)\(/,
          end: /\)/,
          keywords: ME,
          contains: ["self"].concat(zE)
        }]),
        SE = {
          className: "params",
          zI: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: ME,
          contains: QE
        },
        iE = {
          variants: [{
            match: [/class/, /\s+/, XE, /\s+/, /extends/, /\s+/, mE.concat(XE, "(", mE.concat(/\./, XE), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, XE],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        sE = {
          relevance: 0,
          match: mE.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...lE, ...UE]
          }
        },
        RE = {
          variants: [{
            match: [/function/, /\s+/, XE, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [SE],
          illegal: /%/
        };
      const BE = {
        match: mE.concat(/\b/, (fE = [...DE, "super", "import"].map((EE => `${EE}\\s*\\(`)), mE.concat("(?!", fE.join("|"), ")")), XE, mE.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fE;
      const KE = {
          zI: mE.concat(/\./, mE.lookahead(mE.concat(XE, /(?![0-9A-Za-z$_(])/))),
          end: XE,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        gE = {
          match: [/get|set/, /\s+/, XE, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zI: /\(\)/
          }, SE]
        },
        WE = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + EE.UNDERSCORE_IDENT_RE + ")\\s*=>",
        xE = {
          match: [/const|var|let/, /\s+/, XE, /\s*/, /=\s*/, /(async\s*)?/, mE.lookahead(WE)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [SE]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: ME,
        exports: {
          PARAMS_CONTAINS: QE,
          CLASS_REFERENCE: sE
        },
        illegal: /#(?![$_A-z])/,
        contains: [EE.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          zI: /^\s*['"]use (strict|asm)['"]/
        }, EE.APOS_STRING_MODE, EE.QUOTE_STRING_MODE, TE, yE, bE, HE, hE, {
          match: /\$\d+/
        }, oE, sE, {
          scope: "attr",
          match: XE + mE.lookahead(":"),
          relevance: 0
        }, xE, {
          zI: "(" + EE.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [hE, EE.REGEXP_MODE, {
            className: "function",
            zI: WE,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zI: EE.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zI: /\(\s*\)/,
                skip: !0
              }, {
                zI: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: ME,
                contains: QE
              }]
            }]
          }, {
            zI: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zI: IE,
              end: cE
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zI: LE.zI,
              "on:begin": LE.isTrulyOpeningTag,
              end: LE.end
            }],
            subLanguage: "xml",
            contains: [{
              zI: LE.zI,
              end: LE.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, RE, {
          beginKeywords: "while if switch catch for"
        }, {
          zI: "\\b(?!function)" + EE.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [SE, EE.inherit(EE.TITLE_MODE, {
            zI: XE,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, KE, {
          match: "\\$" + XE,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [SE]
        }, BE, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, iE, gE, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7763: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE
    });
    const uE = "[A-Za-z$_][0-9A-Za-z$_]*",
      OE = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      pE = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      lE = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      UE = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      DE = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      qE = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      CE = [].concat(DE, lE, UE);

    function IE(EE) {
      const mE = EE.regex,
        XE = uE,
        IE = "<>",
        cE = "</>",
        LE = {
          zI: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (EE, mE) => {
            const XE = EE[0].length + EE.index,
              uE = EE.input[XE];
            if ("<" === uE || "," === uE) return void mE.ignoreMatch();
            let OE;
            ">" === uE && (((EE, mE) => {
              let {
                after: XE
              } = mE;
              const uE = "</" + EE[0].slice(1);
              return -1 !== EE.input.indexOf(uE, XE)
            })(EE, {
              after: XE
            }) || mE.ignoreMatch());
            const pE = EE.input.substring(XE);
            ((OE = pE.match(/^\s*=/)) || (OE = pE.match(/^\s+extends\s+/)) && 0 === OE.index) && mE.ignoreMatch()
          }
        },
        ME = {
          $pattern: uE,
          keyword: OE,
          literal: pE,
          built_in: CE,
          "variable.language": qE
        },
        eE = "[0-9](_?[0-9])*",
        AE = `\\.(${eE})`,
        PE = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        oE = {
          className: "number",
          variants: [{
            zI: `(\\b(${PE})((${AE})|\\.)?|(${AE}))[eE][+-]?(${eE})\\b`
          }, {
            zI: `\\b(${PE})\\b((${AE})\\b|\\.)?|(${AE})\\b`
          }, {
            zI: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            zI: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            zI: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            zI: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            zI: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        JE = {
          className: "subst",
          zI: "\\$\\{",
          end: "\\}",
          keywords: ME,
          contains: []
        },
        TE = {
          zI: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "xml"
          }
        },
        yE = {
          zI: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "css"
          }
        },
        bE = {
          zI: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [EE.BACKSLASH_ESCAPE, JE],
            subLanguage: "graphql"
          }
        },
        HE = {
          className: "string",
          zI: "`",
          end: "`",
          contains: [EE.BACKSLASH_ESCAPE, JE]
        },
        hE = {
          className: "comment",
          variants: [EE.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              zI: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                zI: "@[A-Za-z]+"
              }, {
                className: "type",
                zI: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                zI: XE + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                zI: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), EE.C_BLOCK_COMMENT_MODE, EE.C_LINE_COMMENT_MODE]
        },
        jE = [EE.APOS_STRING_MODE, EE.QUOTE_STRING_MODE, TE, yE, bE, HE, {
          match: /\$\d+/
        }, oE];
      JE.contains = jE.concat({
        zI: /\{/,
        end: /\}/,
        keywords: ME,
        contains: ["self"].concat(jE)
      });
      const zE = [].concat(hE, JE.contains),
        QE = zE.concat([{
          zI: /(\s*)\(/,
          end: /\)/,
          keywords: ME,
          contains: ["self"].concat(zE)
        }]),
        SE = {
          className: "params",
          zI: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: ME,
          contains: QE
        },
        iE = {
          variants: [{
            match: [/class/, /\s+/, XE, /\s+/, /extends/, /\s+/, mE.concat(XE, "(", mE.concat(/\./, XE), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, XE],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        sE = {
          relevance: 0,
          match: mE.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...lE, ...UE]
          }
        },
        RE = {
          variants: [{
            match: [/function/, /\s+/, XE, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [SE],
          illegal: /%/
        };
      const BE = {
        match: mE.concat(/\b/, (fE = [...DE, "super", "import"].map((EE => `${EE}\\s*\\(`)), mE.concat("(?!", fE.join("|"), ")")), XE, mE.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fE;
      const KE = {
          zI: mE.concat(/\./, mE.lookahead(mE.concat(XE, /(?![0-9A-Za-z$_(])/))),
          end: XE,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        gE = {
          match: [/get|set/, /\s+/, XE, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            zI: /\(\)/
          }, SE]
        },
        WE = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + EE.UNDERSCORE_IDENT_RE + ")\\s*=>",
        xE = {
          match: [/const|var|let/, /\s+/, XE, /\s*/, /=\s*/, /(async\s*)?/, mE.lookahead(WE)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [SE]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: ME,
        exports: {
          PARAMS_CONTAINS: QE,
          CLASS_REFERENCE: sE
        },
        illegal: /#(?![$_A-z])/,
        contains: [EE.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          zI: /^\s*['"]use (strict|asm)['"]/
        }, EE.APOS_STRING_MODE, EE.QUOTE_STRING_MODE, TE, yE, bE, HE, hE, {
          match: /\$\d+/
        }, oE, sE, {
          scope: "attr",
          match: XE + mE.lookahead(":"),
          relevance: 0
        }, xE, {
          zI: "(" + EE.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [hE, EE.REGEXP_MODE, {
            className: "function",
            zI: WE,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                zI: EE.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                zI: /\(\s*\)/,
                skip: !0
              }, {
                zI: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: ME,
                contains: QE
              }]
            }]
          }, {
            zI: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              zI: IE,
              end: cE
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              zI: LE.zI,
              "on:begin": LE.isTrulyOpeningTag,
              end: LE.end
            }],
            subLanguage: "xml",
            contains: [{
              zI: LE.zI,
              end: LE.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, RE, {
          beginKeywords: "while if switch catch for"
        }, {
          zI: "\\b(?!function)" + EE.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [SE, EE.inherit(EE.TITLE_MODE, {
            zI: XE,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, KE, {
          match: "\\$" + XE,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [SE]
        }, BE, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, iE, gE, {
          match: /\$[(.]/
        }]
      }
    }

    function cE(EE) {
      const mE = EE.regex,
        XE = IE(EE),
        lE = uE,
        UE = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        DE = {
          zI: [/namespace/, /\s+/, EE.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        cE = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: UE
          },
          contains: [XE.exports.CLASS_REFERENCE]
        },
        LE = {
          $pattern: uE,
          keyword: OE.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: pE,
          built_in: CE.concat(UE),
          "variable.language": qE
        },
        ME = {
          className: "meta",
          zI: "@" + lE
        },
        eE = (EE, mE, XE) => {
          const uE = EE.contains.findIndex((EE => EE.label === mE));
          if (-1 === uE) throw new Error("can not find mode to replace");
          EE.contains.splice(uE, 1, XE)
        };
      Object.assign(XE.keywords, LE), XE.exports.PARAMS_CONTAINS.push(ME);
      const AE = XE.contains.find((EE => "attr" === EE.scope)),
        PE = Object.assign({}, AE, {
          match: mE.concat(lE, mE.lookahead(/\s*\?:/))
        });
      XE.exports.PARAMS_CONTAINS.push([XE.exports.CLASS_REFERENCE, AE, PE]), XE.contains = XE.contains.concat([ME, DE, cE, PE]), eE(XE, "shebang", EE.SHEBANG()), eE(XE, "use_strict", {
        className: "meta",
        relevance: 10,
        zI: /^\s*['"]use strict['"]/
      });
      return XE.contains.find((EE => "func.def" === EE.label)).relevance = 0, Object.assign(XE, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), XE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);