export const id = 112;
export const ids = [112];
export const modules = {
  7592: II => {
    function LI(II) {
      return II instanceof Map ? II.clear = II.delete = II.set = function() {
        throw new Error("map is read-only")
      } : II instanceof Set && (II.add = II.clear = II.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(II), Object.getOwnPropertyNames(II).forEach((eI => {
        const AI = II[eI],
          XI = typeof AI;
        "object" !== XI && "function" !== XI || Object.isFrozen(AI) || LI(AI)
      })), II
    }
    class eI {
      constructor(II) {
        void 0 === II.data && (II.data = {}), this.data = II.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function AI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function XI(II) {
      const LI = Object.create(null);
      for (const aI in II) LI[aI] = II[aI];
      for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
      return AI.forEach((function(II) {
        for (const eI in II) LI[eI] = II[eI]
      })), LI
    }
    const aI = II => !!II.scope;
    class KI {
      constructor(II, LI) {
        this.buffer = "", this.classPrefix = LI.classPrefix, II.walk(this)
      }
      addText(II) {
        this.buffer += AI(II)
      }
      openNode(II) {
        if (!aI(II)) return;
        const LI = ((II, LI) => {
          let {
            prefix: eI
          } = LI;
          if (II.startsWith("language:")) return II.replace("language:", "language-");
          if (II.includes(".")) {
            const LI = II.split(".");
            return [`${eI}${LI.shift()}`, ...LI.map(((II, LI) => `${II}${"_".repeat(LI+1)}`))].join(" ")
          }
          return `${eI}${II}`
        })(II.scope, {
          prefix: this.classPrefix
        });
        this.span(LI)
      }
      closeNode(II) {
        aI(II) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(II) {
        this.buffer += `<span class="${II}">`
      }
    }
    const SI = function() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LI = {
        children: []
      };
      return Object.assign(LI, II), LI
    };
    class fI {
      constructor() {
        this.fC = SI(), this.stack = [this.fC]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.fC
      }
      add(II) {
        this.top.children.push(II)
      }
      openNode(II) {
        const LI = SI({
          scope: II
        });
        this.add(LI), this.stack.push(LI)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.fC, null, 4)
      }
      walk(II) {
        return this.constructor._walk(II, this.fC)
      }
      static _walk(II, LI) {
        return "string" === typeof LI ? II.addText(LI) : LI.children && (II.openNode(LI), LI.children.forEach((LI => this._walk(II, LI))), II.closeNode(LI)), II
      }
      static _collapse(II) {
        "string" !== typeof II && II.children && (II.children.every((II => "string" === typeof II)) ? II.children = [II.children.join("")] : II.children.forEach((II => {
          fI._collapse(II)
        })))
      }
    }
    class GI extends fI {
      constructor(II) {
        super(), this.options = II
      }
      addText(II) {
        "" !== II && this.add(II)
      }
      startScope(II) {
        this.openNode(II)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(II, LI) {
        const eI = II.root;
        LI && (eI.scope = `language:${LI}`), this.add(eI)
      }
      toHTML() {
        return new KI(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function uI(II) {
      return II ? "string" === typeof II ? II : II.source : null
    }

    function yI(II) {
      return vI("(?=", II, ")")
    }

    function TI(II) {
      return vI("(?:", II, ")*")
    }

    function HI(II) {
      return vI("(?:", II, ")?")
    }

    function vI() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      return LI.map((II => uI(II))).join("")
    }

    function cI() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      const AI = function(II) {
        const LI = II[II.length - 1];
        return "object" === typeof LI && LI.constructor === Object ? (II.splice(II.length - 1, 1), LI) : {}
      }(LI);
      return "(" + (AI.capture ? "" : "?:") + LI.map((II => uI(II))).join("|") + ")"
    }

    function JI(II) {
      return new RegExp(II.toString() + "|").exec("").length - 1
    }
    const BI = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function hI(II, LI) {
      let {
        joinWith: eI
      } = LI, AI = 0;
      return II.map((II => {
        AI += 1;
        const LI = AI;
        let eI = uI(II),
          XI = "";
        for (; eI.length > 0;) {
          const II = BI.exec(eI);
          if (!II) {
            XI += eI;
            break
          }
          XI += eI.substring(0, II.index), eI = eI.substring(II.index + II[0].length), "\\" === II[0][0] && II[1] ? XI += "\\" + String(Number(II[1]) + LI) : (XI += II[0], "(" === II[0] && AI++)
        }
        return XI
      })).map((II => `(${II})`)).join(eI)
    }
    const pI = "[a-zA-Z]\\w*",
      zI = "[a-zA-Z_]\\w*",
      dI = "\\b\\d+(\\.\\d+)?",
      CI = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      wI = "\\b(0b[01]+)",
      mI = {
        iy: "\\\\[\\s\\S]",
        relevance: 0
      },
      UI = {
        scope: "string",
        iy: "'",
        end: "'",
        illegal: "\\n",
        contains: [mI]
      },
      sI = {
        scope: "string",
        iy: '"',
        end: '"',
        illegal: "\\n",
        contains: [mI]
      },
      WI = function(II, LI) {
        const eI = XI({
          scope: "comment",
          iy: II,
          end: LI,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        eI.contains.push({
          scope: "doctag",
          iy: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const AI = cI("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return eI.contains.push({
          iy: vI(/[ ]+/, "(", AI, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), eI
      },
      FI = WI("//", "$"),
      lI = WI("/\\*", "\\*/"),
      nI = WI("#", "$"),
      DI = {
        scope: "number",
        iy: dI,
        relevance: 0
      },
      OI = {
        scope: "number",
        iy: CI,
        relevance: 0
      },
      MI = {
        scope: "number",
        iy: wI,
        relevance: 0
      },
      NI = {
        scope: "regexp",
        iy: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [mI, {
          iy: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [mI]
        }]
      },
      ZI = {
        scope: "title",
        iy: pI,
        relevance: 0
      },
      jI = {
        scope: "title",
        iy: zI,
        relevance: 0
      },
      QI = {
        iy: "\\.\\s*" + zI,
        relevance: 0
      };
    var iI = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: UI,
      BACKSLASH_ESCAPE: mI,
      BINARY_NUMBER_MODE: MI,
      BINARY_NUMBER_RE: wI,
      COMMENT: WI,
      C_BLOCK_COMMENT_MODE: lI,
      C_LINE_COMMENT_MODE: FI,
      C_NUMBER_MODE: OI,
      C_NUMBER_RE: CI,
      END_SAME_AS_BEGIN: function(II) {
        return Object.assign(II, {
          "on:begin": (II, LI) => {
            LI.data._beginMatch = II[1]
          },
          "on:end": (II, LI) => {
            LI.data._beginMatch !== II[1] && LI.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: nI,
      IDENT_RE: pI,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: QI,
      NUMBER_MODE: DI,
      NUMBER_RE: dI,
      PHRASAL_WORDS_MODE: {
        iy: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: sI,
      REGEXP_MODE: NI,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const LI = /^#![ ]*\//;
        return II.binary && (II.iy = vI(LI, /.*\b/, II.binary, /\b.*/)), XI({
          scope: "meta",
          iy: LI,
          end: /$/,
          relevance: 0,
          "on:begin": (II, LI) => {
            0 !== II.index && LI.ignoreMatch()
          }
        }, II)
      },
      TITLE_MODE: ZI,
      UNDERSCORE_IDENT_RE: zI,
      UNDERSCORE_TITLE_MODE: jI
    });

    function VI(II, LI) {
      "." === II.input[II.index - 1] && LI.ignoreMatch()
    }

    function EI(II, LI) {
      void 0 !== II.className && (II.scope = II.className, delete II.className)
    }

    function xI(II, LI) {
      LI && II.beginKeywords && (II.iy = "\\b(" + II.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", II.__beforeBegin = VI, II.keywords = II.keywords || II.beginKeywords, delete II.beginKeywords, void 0 === II.relevance && (II.relevance = 0))
    }

    function YI(II, LI) {
      Array.isArray(II.illegal) && (II.illegal = cI(...II.illegal))
    }

    function rI(II, LI) {
      if (II.match) {
        if (II.iy || II.end) throw new Error("begin & end are not supported with match");
        II.iy = II.match, delete II.match
      }
    }

    function RI(II, LI) {
      void 0 === II.relevance && (II.relevance = 1)
    }
    const qI = (II, LI) => {
        if (!II.beforeMatch) return;
        if (II.starts) throw new Error("beforeMatch cannot be used with starts");
        const eI = Object.assign({}, II);
        Object.keys(II).forEach((LI => {
          delete II[LI]
        })), II.keywords = eI.keywords, II.iy = vI(eI.beforeMatch, yI(eI.iy)), II.starts = {
          relevance: 0,
          contains: [Object.assign(eI, {
            endsParent: !0
          })]
        }, II.relevance = 0, delete eI.beforeMatch
      },
      tI = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function gI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const AI = Object.create(null);
      return "string" === typeof II ? XI(eI, II.split(" ")) : Array.isArray(II) ? XI(eI, II) : Object.keys(II).forEach((function(eI) {
        Object.assign(AI, gI(II[eI], LI, eI))
      })), AI;

      function XI(II, eI) {
        LI && (eI = eI.map((II => II.toLowerCase()))), eI.forEach((function(LI) {
          const eI = LI.split("|");
          AI[eI[0]] = [II, PI(eI[0], eI[1])]
        }))
      }
    }

    function PI(II, LI) {
      return LI ? Number(LI) : function(II) {
        return tI.includes(II.toLowerCase())
      }(II) ? 0 : 1
    }
    const bI = {},
      kI = II => {
        console.error(II)
      },
      oI = function(II) {
        for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
        console.log(`WARN: ${II}`, ...eI)
      },
      IL = (II, LI) => {
        bI[`${II}/${LI}`] || (console.log(`Deprecated as of ${II}. ${LI}`), bI[`${II}/${LI}`] = !0)
      },
      LL = new Error;

    function eL(II, LI, eI) {
      let {
        key: AI
      } = eI, XI = 0;
      const aI = II[AI],
        KI = {},
        SI = {};
      for (let fI = 1; fI <= LI.length; fI++) SI[fI + XI] = aI[fI], KI[fI + XI] = !0, XI += JI(LI[fI - 1]);
      II[AI] = SI, II[AI]._emit = KI, II[AI]._multi = !0
    }

    function AL(II) {
      ! function(II) {
        II.scope && "object" === typeof II.scope && null !== II.scope && (II.beginScope = II.scope, delete II.scope)
      }(II), "string" === typeof II.beginScope && (II.beginScope = {
          _wrap: II.beginScope
        }), "string" === typeof II.endScope && (II.endScope = {
          _wrap: II.endScope
        }),
        function(II) {
          if (Array.isArray(II.iy)) {
            if (II.skip || II.excludeBegin || II.returnBegin) throw kI("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), LL;
            if ("object" !== typeof II.beginScope || null === II.beginScope) throw kI("beginScope must be object"), LL;
            eL(II, II.iy, {
              key: "beginScope"
            }), II.iy = hI(II.iy, {
              joinWith: ""
            })
          }
        }(II),
        function(II) {
          if (Array.isArray(II.end)) {
            if (II.skip || II.excludeEnd || II.returnEnd) throw kI("skip, excludeEnd, returnEnd not compatible with endScope: {}"), LL;
            if ("object" !== typeof II.endScope || null === II.endScope) throw kI("endScope must be object"), LL;
            eL(II, II.end, {
              key: "endScope"
            }), II.end = hI(II.end, {
              joinWith: ""
            })
          }
        }(II)
    }

    function XL(II) {
      function LI(LI, eI) {
        return new RegExp(uI(LI), "m" + (II.case_insensitive ? "i" : "") + (II.unicodeRegex ? "u" : "") + (eI ? "g" : ""))
      }
      class eI {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(II, LI) {
          LI.position = this.position++, this.matchIndexes[this.matchAt] = LI, this.regexes.push([LI, II]), this.matchAt += JI(II) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const II = this.regexes.map((II => II[1]));
          this.matcherRe = LI(hI(II, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(II) {
          this.matcherRe.lastIndex = this.lastIndex;
          const LI = this.matcherRe.exec(II);
          if (!LI) return null;
          const eI = LI.findIndex(((II, LI) => LI > 0 && void 0 !== II)),
            AI = this.matchIndexes[eI];
          return LI.splice(0, eI), Object.assign(LI, AI)
        }
      }
      class AI {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(II) {
          if (this.multiRegexes[II]) return this.multiRegexes[II];
          const LI = new eI;
          return this.rules.slice(II).forEach((II => {
            let [eI, AI] = II;
            return LI.addRule(eI, AI)
          })), LI.compile(), this.multiRegexes[II] = LI, LI
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(II, LI) {
          this.rules.push([II, LI]), "iy" === LI.type && this.count++
        }
        exec(II) {
          const LI = this.getMatcher(this.regexIndex);
          LI.lastIndex = this.lastIndex;
          let eI = LI.exec(II);
          if (this.resumingScanAtSamePosition())
            if (eI && eI.index === this.lastIndex);
            else {
              const LI = this.getMatcher(0);
              LI.lastIndex = this.lastIndex + 1, eI = LI.exec(II)
            } return eI && (this.regexIndex += eI.position + 1, this.regexIndex === this.count && this.considerAll()), eI
        }
      }
      if (II.compilerExtensions || (II.compilerExtensions = []), II.contains && II.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return II.classNameAliases = XI(II.classNameAliases || {}),
        function eI(aI, KI) {
          const SI = aI;
          if (aI.isCompiled) return SI;
          [EI, rI, AL, qI].forEach((II => II(aI, KI))), II.compilerExtensions.forEach((II => II(aI, KI))), aI.__beforeBegin = null, [xI, YI, RI].forEach((II => II(aI, KI))), aI.isCompiled = !0;
          let fI = null;
          return "object" === typeof aI.keywords && aI.keywords.$pattern && (aI.keywords = Object.assign({}, aI.keywords), fI = aI.keywords.$pattern, delete aI.keywords.$pattern), fI = fI || /\w+/, aI.keywords && (aI.keywords = gI(aI.keywords, II.case_insensitive)), SI.keywordPatternRe = LI(fI, !0), KI && (aI.iy || (aI.iy = /\B|\b/), SI.beginRe = LI(SI.iy), aI.end || aI.endsWithParent || (aI.end = /\B|\b/), aI.end && (SI.endRe = LI(SI.end)), SI.terminatorEnd = uI(SI.end) || "", aI.endsWithParent && KI.terminatorEnd && (SI.terminatorEnd += (aI.end ? "|" : "") + KI.terminatorEnd)), aI.illegal && (SI.illegalRe = LI(aI.illegal)), aI.contains || (aI.contains = []), aI.contains = [].concat(...aI.contains.map((function(II) {
            return function(II) {
              II.variants && !II.cachedVariants && (II.cachedVariants = II.variants.map((function(LI) {
                return XI(II, {
                  variants: null
                }, LI)
              })));
              if (II.cachedVariants) return II.cachedVariants;
              if (aL(II)) return XI(II, {
                starts: II.starts ? XI(II.starts) : null
              });
              if (Object.isFrozen(II)) return XI(II);
              return II
            }("self" === II ? aI : II)
          }))), aI.contains.forEach((function(II) {
            eI(II, SI)
          })), aI.starts && eI(aI.starts, KI), SI.matcher = function(II) {
            const LI = new AI;
            return II.contains.forEach((II => LI.addRule(II.iy, {
              rule: II,
              type: "iy"
            }))), II.terminatorEnd && LI.addRule(II.terminatorEnd, {
              type: "end"
            }), II.illegal && LI.addRule(II.illegal, {
              type: "illegal"
            }), LI
          }(SI), SI
        }(II)
    }

    function aL(II) {
      return !!II && (II.endsWithParent || aL(II.starts))
    }
    class KL extends Error {
      constructor(II, LI) {
        super(II), this.name = "HTMLInjectionError", this.html = LI
      }
    }
    const SL = AI,
      fL = XI,
      GL = Symbol("nomatch"),
      uL = function(II) {
        const AI = Object.create(null),
          XI = Object.create(null),
          aI = [];
        let KI = !0;
        const SI = "Could not find the language '{}', did you forget to load/include a language module?",
          fI = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let uI = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: GI
        };

        function JI(II) {
          return uI.noHighlightRe.test(II)
        }

        function BI(II, LI, eI) {
          let AI = "",
            XI = "";
          "object" === typeof LI ? (AI = II, eI = LI.ignoreIllegals, XI = LI.language) : (IL("10.7.0", "highlight(lang, code, ...args) has been deprecated."), IL("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), XI = II, AI = LI), void 0 === eI && (eI = !0);
          const aI = {
            code: AI,
            language: XI
          };
          sI("before:highlight", aI);
          const KI = aI.result ? aI.result : hI(aI.language, aI.code, eI);
          return KI.code = aI.code, sI("after:highlight", KI), KI
        }

        function hI(II, LI, XI, aI) {
          const fI = Object.create(null);

          function GI() {
            if (!sI.keywords) return void FI.addText(lI);
            let II = 0;
            sI.keywordPatternRe.lastIndex = 0;
            let LI = sI.keywordPatternRe.exec(lI),
              eI = "";
            for (; LI;) {
              eI += lI.substring(II, LI.index);
              const XI = CI.case_insensitive ? LI[0].toLowerCase() : LI[0],
                aI = (AI = XI, sI.keywords[AI]);
              if (aI) {
                const [II, AI] = aI;
                if (FI.addText(eI), eI = "", fI[XI] = (fI[XI] || 0) + 1, fI[XI] <= 7 && (nI += AI), II.startsWith("_")) eI += LI[0];
                else {
                  const eI = CI.classNameAliases[II] || II;
                  TI(LI[0], eI)
                }
              } else eI += LI[0];
              II = sI.keywordPatternRe.lastIndex, LI = sI.keywordPatternRe.exec(lI)
            }
            var AI;
            eI += lI.substring(II), FI.addText(eI)
          }

          function yI() {
            null != sI.subLanguage ? function() {
              if ("" === lI) return;
              let II = null;
              if ("string" === typeof sI.subLanguage) {
                if (!AI[sI.subLanguage]) return void FI.addText(lI);
                II = hI(sI.subLanguage, lI, !0, WI[sI.subLanguage]), WI[sI.subLanguage] = II._top
              } else II = pI(lI, sI.subLanguage.length ? sI.subLanguage : null);
              sI.relevance > 0 && (nI += II.relevance), FI.__addSublanguage(II._emitter, II.language)
            }() : GI(), lI = ""
          }

          function TI(II, LI) {
            "" !== II && (FI.startScope(LI), FI.addText(II), FI.endScope())
          }

          function HI(II, LI) {
            let eI = 1;
            const AI = LI.length - 1;
            for (; eI <= AI;) {
              if (!II._emit[eI]) {
                eI++;
                continue
              }
              const AI = CI.classNameAliases[II[eI]] || II[eI],
                XI = LI[eI];
              AI ? TI(XI, AI) : (lI = XI, GI(), lI = ""), eI++
            }
          }

          function vI(II, LI) {
            return II.scope && "string" === typeof II.scope && FI.openNode(CI.classNameAliases[II.scope] || II.scope), II.beginScope && (II.beginScope._wrap ? (TI(lI, CI.classNameAliases[II.beginScope._wrap] || II.beginScope._wrap), lI = "") : II.beginScope._multi && (HI(II.beginScope, LI), lI = "")), sI = Object.create(II, {
              parent: {
                value: sI
              }
            }), sI
          }

          function cI(II, LI, AI) {
            let XI = function(II, LI) {
              const eI = II && II.exec(LI);
              return eI && 0 === eI.index
            }(II.endRe, AI);
            if (XI) {
              if (II["on:end"]) {
                const AI = new eI(II);
                II["on:end"](LI, AI), AI.isMatchIgnored && (XI = !1)
              }
              if (XI) {
                for (; II.endsParent && II.parent;) II = II.parent;
                return II
              }
            }
            if (II.endsWithParent) return cI(II.parent, LI, AI)
          }

          function JI(II) {
            return 0 === sI.matcher.regexIndex ? (lI += II[0], 1) : (MI = !0, 0)
          }

          function BI(II) {
            const eI = II[0],
              AI = LI.substring(II.index),
              XI = cI(sI, II, AI);
            if (!XI) return GL;
            const aI = sI;
            sI.endScope && sI.endScope._wrap ? (yI(), TI(eI, sI.endScope._wrap)) : sI.endScope && sI.endScope._multi ? (yI(), HI(sI.endScope, II)) : aI.skip ? lI += eI : (aI.returnEnd || aI.excludeEnd || (lI += eI), yI(), aI.excludeEnd && (lI = eI));
            do {
              sI.scope && FI.closeNode(), sI.skip || sI.subLanguage || (nI += sI.relevance), sI = sI.parent
            } while (sI !== XI.parent);
            return XI.starts && vI(XI.starts, II), aI.returnEnd ? 0 : eI.length
          }
          let zI = {};

          function dI(AI, aI) {
            const SI = aI && aI[0];
            if (lI += AI, null == SI) return yI(), 0;
            if ("iy" === zI.type && "end" === aI.type && zI.index === aI.index && "" === SI) {
              if (lI += LI.slice(aI.index, aI.index + 1), !KI) {
                const LI = new Error(`0 width match regex (${II})`);
                throw LI.languageName = II, LI.badRule = zI.rule, LI
              }
              return 1
            }
            if (zI = aI, "iy" === aI.type) return function(II) {
              const LI = II[0],
                AI = II.rule,
                XI = new eI(AI),
                aI = [AI.__beforeBegin, AI["on:begin"]];
              for (const eI of aI)
                if (eI && (eI(II, XI), XI.isMatchIgnored)) return JI(LI);
              return AI.skip ? lI += LI : (AI.excludeBegin && (lI += LI), yI(), AI.returnBegin || AI.excludeBegin || (lI = LI)), vI(AI, II), AI.returnBegin ? 0 : LI.length
            }(aI);
            if ("illegal" === aI.type && !XI) {
              const II = new Error('Illegal lexeme "' + SI + '" for mode "' + (sI.scope || "<unnamed>") + '"');
              throw II.mode = sI, II
            }
            if ("end" === aI.type) {
              const II = BI(aI);
              if (II !== GL) return II
            }
            if ("illegal" === aI.type && "" === SI) return lI += "\n", 1;
            if (OI > 1e5 && OI > 3 * aI.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return lI += SI, SI.length
          }
          const CI = wI(II);
          if (!CI) throw kI(SI.replace("{}", II)), new Error('Unknown language: "' + II + '"');
          const mI = XL(CI);
          let UI = "",
            sI = aI || mI;
          const WI = {},
            FI = new uI.__emitter(uI);
          ! function() {
            const II = [];
            for (let LI = sI; LI !== CI; LI = LI.parent) LI.scope && II.unshift(LI.scope);
            II.forEach((II => FI.openNode(II)))
          }();
          let lI = "",
            nI = 0,
            DI = 0,
            OI = 0,
            MI = !1;
          try {
            if (CI.__emitTokens) CI.__emitTokens(LI, FI);
            else {
              for (sI.matcher.considerAll();;) {
                OI++, MI ? MI = !1 : sI.matcher.considerAll(), sI.matcher.lastIndex = DI;
                const II = sI.matcher.exec(LI);
                if (!II) break;
                const eI = dI(LI.substring(DI, II.index), II);
                DI = II.index + eI
              }
              dI(LI.substring(DI))
            }
            return FI.finalize(), UI = FI.toHTML(), {
              language: II,
              value: UI,
              relevance: nI,
              illegal: !1,
              _emitter: FI,
              _top: sI
            }
          } catch (NI) {
            if (NI.message && NI.message.includes("Illegal")) return {
              language: II,
              value: SL(LI),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: NI.message,
                index: DI,
                context: LI.slice(DI - 100, DI + 100),
                mode: NI.mode,
                resultSoFar: UI
              },
              _emitter: FI
            };
            if (KI) return {
              language: II,
              value: SL(LI),
              illegal: !1,
              relevance: 0,
              errorRaised: NI,
              _emitter: FI,
              _top: sI
            };
            throw NI
          }
        }

        function pI(II, LI) {
          LI = LI || uI.languages || Object.keys(AI);
          const eI = function(II) {
              const LI = {
                value: SL(II),
                illegal: !1,
                relevance: 0,
                _top: fI,
                _emitter: new uI.__emitter(uI)
              };
              return LI._emitter.addText(II), LI
            }(II),
            XI = LI.filter(wI).filter(UI).map((LI => hI(LI, II, !1)));
          XI.unshift(eI);
          const aI = XI.sort(((II, LI) => {
              if (II.relevance !== LI.relevance) return LI.relevance - II.relevance;
              if (II.language && LI.language) {
                if (wI(II.language).supersetOf === LI.language) return 1;
                if (wI(LI.language).supersetOf === II.language) return -1
              }
              return 0
            })),
            [KI, SI] = aI,
            GI = KI;
          return GI.secondBest = SI, GI
        }

        function zI(II) {
          let LI = null;
          const eI = function(II) {
            let LI = II.className + " ";
            LI += II.parentNode ? II.parentNode.className : "";
            const eI = uI.languageDetectRe.exec(LI);
            if (eI) {
              const LI = wI(eI[1]);
              return LI || (oI(SI.replace("{}", eI[1])), oI("Falling back to no-highlight mode for this block.", II)), LI ? eI[1] : "no-highlight"
            }
            return LI.split(/\s+/).find((II => JI(II) || wI(II)))
          }(II);
          if (JI(eI)) return;
          if (sI("before:highlightElement", {
              el: II,
              language: eI
            }), II.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", II);
          if (II.children.length > 0 && (uI.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(II)), uI.throwUnescapedHTML)) {
            throw new KL("One of your code blocks includes unescaped HTML.", II.innerHTML)
          }
          LI = II;
          const AI = LI.textContent,
            aI = eI ? BI(AI, {
              language: eI,
              ignoreIllegals: !0
            }) : pI(AI);
          II.innerHTML = aI.value, II.dataset.highlighted = "yes",
            function(II, LI, eI) {
              const AI = LI && XI[LI] || eI;
              II.classList.add("hljs"), II.classList.add(`language-${AI}`)
            }(II, eI, aI.language), II.result = {
              language: aI.language,
              re: aI.relevance,
              relevance: aI.relevance
            }, aI.secondBest && (II.secondBest = {
              language: aI.secondBest.language,
              relevance: aI.secondBest.relevance
            }), sI("after:highlightElement", {
              el: II,
              result: aI,
              text: AI
            })
        }
        let dI = !1;

        function CI() {
          if ("loading" === document.readyState) return dI || window.addEventListener("DOMContentLoaded", (function() {
            CI()
          }), !1), void(dI = !0);
          document.querySelectorAll(uI.cssSelector).forEach(zI)
        }

        function wI(II) {
          return II = (II || "").toLowerCase(), AI[II] || AI[XI[II]]
        }

        function mI(II, LI) {
          let {
            languageName: eI
          } = LI;
          "string" === typeof II && (II = [II]), II.forEach((II => {
            XI[II.toLowerCase()] = eI
          }))
        }

        function UI(II) {
          const LI = wI(II);
          return LI && !LI.disableAutodetect
        }

        function sI(II, LI) {
          const eI = II;
          aI.forEach((function(II) {
            II[eI] && II[eI](LI)
          }))
        }
        Object.assign(II, {
          highlight: BI,
          highlightAuto: pI,
          highlightAll: CI,
          highlightElement: zI,
          highlightBlock: function(II) {
            return IL("10.7.0", "highlightBlock will be removed entirely in v12.0"), IL("10.7.0", "Please use highlightElement now."), zI(II)
          },
          configure: function(II) {
            uI = fL(uI, II)
          },
          initHighlighting: () => {
            CI(), IL("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            CI(), IL("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(LI, eI) {
            let XI = null;
            try {
              XI = eI(II)
            } catch (aI) {
              if (kI("Language definition for '{}' could not be registered.".replace("{}", LI)), !KI) throw aI;
              kI(aI), XI = fI
            }
            XI.name || (XI.name = LI), AI[LI] = XI, XI.rawDefinition = eI.bind(null, II), XI.aliases && mI(XI.aliases, {
              languageName: LI
            })
          },
          unregisterLanguage: function(II) {
            delete AI[II];
            for (const LI of Object.keys(XI)) XI[LI] === II && delete XI[LI]
          },
          listLanguages: function() {
            return Object.keys(AI)
          },
          getLanguage: wI,
          registerAliases: mI,
          autoDetection: UI,
          inherit: fL,
          addPlugin: function(II) {
            ! function(II) {
              II["before:highlightBlock"] && !II["before:highlightElement"] && (II["before:highlightElement"] = LI => {
                II["before:highlightBlock"](Object.assign({
                  block: LI.el
                }, LI))
              }), II["after:highlightBlock"] && !II["after:highlightElement"] && (II["after:highlightElement"] = LI => {
                II["after:highlightBlock"](Object.assign({
                  block: LI.el
                }, LI))
              })
            }(II), aI.push(II)
          },
          removePlugin: function(II) {
            const LI = aI.indexOf(II); - 1 !== LI && aI.splice(LI, 1)
          }
        }), II.debugMode = function() {
          KI = !1
        }, II.safeMode = function() {
          KI = !0
        }, II.versionString = "11.11.1", II.regex = {
          concat: vI,
          lookahead: yI,
          either: cI,
          optional: HI,
          anyNumberOfTimes: TI
        };
        for (const eI in iI) "object" === typeof iI[eI] && LI(iI[eI]);
        return Object.assign(II, iI), II
      },
      yL = uL({});
    yL.newInstance = () => uL({}), II.exports = yL, yL.HighlightJS = yL, yL.default = yL
  },
  7589: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = eI(7592)
  },
  7596: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI
    });
    const AI = "[A-Za-z$_][0-9A-Za-z$_]*",
      XI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      aI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      KI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      SI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      GI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      uI = [].concat(fI, KI, SI);

    function yI(II) {
      const LI = II.regex,
        eI = AI,
        yI = "<>",
        TI = "</>",
        HI = {
          iy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, LI) => {
            const eI = II[0].length + II.index,
              AI = II.input[eI];
            if ("<" === AI || "," === AI) return void LI.ignoreMatch();
            let XI;
            ">" === AI && (((II, LI) => {
              let {
                after: eI
              } = LI;
              const AI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(AI, eI)
            })(II, {
              after: eI
            }) || LI.ignoreMatch());
            const aI = II.input.substring(eI);
            ((XI = aI.match(/^\s*=/)) || (XI = aI.match(/^\s+extends\s+/)) && 0 === XI.index) && LI.ignoreMatch()
          }
        },
        vI = {
          $pattern: AI,
          keyword: XI,
          literal: aI,
          built_in: uI,
          "variable.language": GI
        },
        cI = "[0-9](_?[0-9])*",
        JI = `\\.(${cI})`,
        BI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        hI = {
          className: "number",
          variants: [{
            iy: `(\\b(${BI})((${JI})|\\.)?|(${JI}))[eE][+-]?(${cI})\\b`
          }, {
            iy: `\\b(${BI})\\b((${JI})\\b|\\.)?|(${JI})\\b`
          }, {
            iy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            iy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            iy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            iy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            iy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pI = {
          className: "subst",
          iy: "\\$\\{",
          end: "\\}",
          keywords: vI,
          contains: []
        },
        zI = {
          iy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "xml"
          }
        },
        dI = {
          iy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "css"
          }
        },
        CI = {
          iy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "graphql"
          }
        },
        wI = {
          className: "string",
          iy: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, pI]
        },
        mI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              iy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                iy: "@[A-Za-z]+"
              }, {
                className: "type",
                iy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                iy: eI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                iy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        UI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, zI, dI, CI, wI, {
          match: /\$\d+/
        }, hI];
      pI.contains = UI.concat({
        iy: /\{/,
        end: /\}/,
        keywords: vI,
        contains: ["self"].concat(UI)
      });
      const sI = [].concat(mI, pI.contains),
        WI = sI.concat([{
          iy: /(\s*)\(/,
          end: /\)/,
          keywords: vI,
          contains: ["self"].concat(sI)
        }]),
        FI = {
          className: "params",
          iy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: vI,
          contains: WI
        },
        lI = {
          variants: [{
            match: [/class/, /\s+/, eI, /\s+/, /extends/, /\s+/, LI.concat(eI, "(", LI.concat(/\./, eI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        nI = {
          relevance: 0,
          match: LI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...KI, ...SI]
          }
        },
        DI = {
          variants: [{
            match: [/function/, /\s+/, eI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [FI],
          illegal: /%/
        };
      const OI = {
        match: LI.concat(/\b/, (MI = [...fI, "super", "import"].map((II => `${II}\\s*\\(`)), LI.concat("(?!", MI.join("|"), ")")), eI, LI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MI;
      const NI = {
          iy: LI.concat(/\./, LI.lookahead(LI.concat(eI, /(?![0-9A-Za-z$_(])/))),
          end: eI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        ZI = {
          match: [/get|set/, /\s+/, eI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            iy: /\(\)/
          }, FI]
        },
        jI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        QI = {
          match: [/const|var|let/, /\s+/, eI, /\s*/, /=\s*/, /(async\s*)?/, LI.lookahead(jI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [FI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: vI,
        exports: {
          PARAMS_CONTAINS: WI,
          CLASS_REFERENCE: nI
        },
        illegal: /#(?![$_A-z])/,
        contains: [II.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          iy: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, zI, dI, CI, wI, mI, {
          match: /\$\d+/
        }, hI, nI, {
          scope: "attr",
          match: eI + LI.lookahead(":"),
          relevance: 0
        }, QI, {
          iy: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [mI, II.REGEXP_MODE, {
            className: "function",
            iy: jI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                iy: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                iy: /\(\s*\)/,
                skip: !0
              }, {
                iy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: vI,
                contains: WI
              }]
            }]
          }, {
            iy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              iy: yI,
              end: TI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              iy: HI.iy,
              "on:begin": HI.isTrulyOpeningTag,
              end: HI.end
            }],
            subLanguage: "xml",
            contains: [{
              iy: HI.iy,
              end: HI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, DI, {
          beginKeywords: "while if switch catch for"
        }, {
          iy: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [FI, II.inherit(II.TITLE_MODE, {
            iy: eI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NI, {
          match: "\\$" + eI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [FI]
        }, OI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, lI, ZI, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7601: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    const AI = "[A-Za-z$_][0-9A-Za-z$_]*",
      XI = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      aI = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      KI = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      SI = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      fI = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      GI = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      uI = [].concat(fI, KI, SI);

    function yI(II) {
      const LI = II.regex,
        eI = AI,
        yI = "<>",
        TI = "</>",
        HI = {
          iy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (II, LI) => {
            const eI = II[0].length + II.index,
              AI = II.input[eI];
            if ("<" === AI || "," === AI) return void LI.ignoreMatch();
            let XI;
            ">" === AI && (((II, LI) => {
              let {
                after: eI
              } = LI;
              const AI = "</" + II[0].slice(1);
              return -1 !== II.input.indexOf(AI, eI)
            })(II, {
              after: eI
            }) || LI.ignoreMatch());
            const aI = II.input.substring(eI);
            ((XI = aI.match(/^\s*=/)) || (XI = aI.match(/^\s+extends\s+/)) && 0 === XI.index) && LI.ignoreMatch()
          }
        },
        vI = {
          $pattern: AI,
          keyword: XI,
          literal: aI,
          built_in: uI,
          "variable.language": GI
        },
        cI = "[0-9](_?[0-9])*",
        JI = `\\.(${cI})`,
        BI = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        hI = {
          className: "number",
          variants: [{
            iy: `(\\b(${BI})((${JI})|\\.)?|(${JI}))[eE][+-]?(${cI})\\b`
          }, {
            iy: `\\b(${BI})\\b((${JI})\\b|\\.)?|(${JI})\\b`
          }, {
            iy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            iy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            iy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            iy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            iy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pI = {
          className: "subst",
          iy: "\\$\\{",
          end: "\\}",
          keywords: vI,
          contains: []
        },
        zI = {
          iy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "xml"
          }
        },
        dI = {
          iy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "css"
          }
        },
        CI = {
          iy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [II.BACKSLASH_ESCAPE, pI],
            subLanguage: "graphql"
          }
        },
        wI = {
          className: "string",
          iy: "`",
          end: "`",
          contains: [II.BACKSLASH_ESCAPE, pI]
        },
        mI = {
          className: "comment",
          variants: [II.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              iy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                iy: "@[A-Za-z]+"
              }, {
                className: "type",
                iy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                iy: eI + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                iy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), II.C_BLOCK_COMMENT_MODE, II.C_LINE_COMMENT_MODE]
        },
        UI = [II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, zI, dI, CI, wI, {
          match: /\$\d+/
        }, hI];
      pI.contains = UI.concat({
        iy: /\{/,
        end: /\}/,
        keywords: vI,
        contains: ["self"].concat(UI)
      });
      const sI = [].concat(mI, pI.contains),
        WI = sI.concat([{
          iy: /(\s*)\(/,
          end: /\)/,
          keywords: vI,
          contains: ["self"].concat(sI)
        }]),
        FI = {
          className: "params",
          iy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: vI,
          contains: WI
        },
        lI = {
          variants: [{
            match: [/class/, /\s+/, eI, /\s+/, /extends/, /\s+/, LI.concat(eI, "(", LI.concat(/\./, eI), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, eI],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        nI = {
          relevance: 0,
          match: LI.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...KI, ...SI]
          }
        },
        DI = {
          variants: [{
            match: [/function/, /\s+/, eI, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [FI],
          illegal: /%/
        };
      const OI = {
        match: LI.concat(/\b/, (MI = [...fI, "super", "import"].map((II => `${II}\\s*\\(`)), LI.concat("(?!", MI.join("|"), ")")), eI, LI.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var MI;
      const NI = {
          iy: LI.concat(/\./, LI.lookahead(LI.concat(eI, /(?![0-9A-Za-z$_(])/))),
          end: eI,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        ZI = {
          match: [/get|set/, /\s+/, eI, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            iy: /\(\)/
          }, FI]
        },
        jI = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + II.UNDERSCORE_IDENT_RE + ")\\s*=>",
        QI = {
          match: [/const|var|let/, /\s+/, eI, /\s*/, /=\s*/, /(async\s*)?/, LI.lookahead(jI)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [FI]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: vI,
        exports: {
          PARAMS_CONTAINS: WI,
          CLASS_REFERENCE: nI
        },
        illegal: /#(?![$_A-z])/,
        contains: [II.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          iy: /^\s*['"]use (strict|asm)['"]/
        }, II.APOS_STRING_MODE, II.QUOTE_STRING_MODE, zI, dI, CI, wI, mI, {
          match: /\$\d+/
        }, hI, nI, {
          scope: "attr",
          match: eI + LI.lookahead(":"),
          relevance: 0
        }, QI, {
          iy: "(" + II.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [mI, II.REGEXP_MODE, {
            className: "function",
            iy: jI,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                iy: II.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                iy: /\(\s*\)/,
                skip: !0
              }, {
                iy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: vI,
                contains: WI
              }]
            }]
          }, {
            iy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              iy: yI,
              end: TI
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              iy: HI.iy,
              "on:begin": HI.isTrulyOpeningTag,
              end: HI.end
            }],
            subLanguage: "xml",
            contains: [{
              iy: HI.iy,
              end: HI.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, DI, {
          beginKeywords: "while if switch catch for"
        }, {
          iy: "\\b(?!function)" + II.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [FI, II.inherit(II.TITLE_MODE, {
            iy: eI,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, NI, {
          match: "\\$" + eI,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [FI]
        }, OI, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, lI, ZI, {
          match: /\$[(.]/
        }]
      }
    }

    function TI(II) {
      const LI = II.regex,
        eI = yI(II),
        KI = AI,
        SI = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        fI = {
          iy: [/namespace/, /\s+/, II.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        TI = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: SI
          },
          contains: [eI.exports.CLASS_REFERENCE]
        },
        HI = {
          $pattern: AI,
          keyword: XI.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: aI,
          built_in: uI.concat(SI),
          "variable.language": GI
        },
        vI = {
          className: "meta",
          iy: "@" + KI
        },
        cI = (II, LI, eI) => {
          const AI = II.contains.findIndex((II => II.label === LI));
          if (-1 === AI) throw new Error("can not find mode to replace");
          II.contains.splice(AI, 1, eI)
        };
      Object.assign(eI.keywords, HI), eI.exports.PARAMS_CONTAINS.push(vI);
      const JI = eI.contains.find((II => "attr" === II.scope)),
        BI = Object.assign({}, JI, {
          match: LI.concat(KI, LI.lookahead(/\s*\?:/))
        });
      eI.exports.PARAMS_CONTAINS.push([eI.exports.CLASS_REFERENCE, JI, BI]), eI.contains = eI.contains.concat([vI, fI, TI, BI]), cI(eI, "shebang", II.SHEBANG()), cI(eI, "use_strict", {
        className: "meta",
        relevance: 10,
        iy: /^\s*['"]use strict['"]/
      });
      return eI.contains.find((II => "func.def" === II.label)).relevance = 0, Object.assign(eI, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), eI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);