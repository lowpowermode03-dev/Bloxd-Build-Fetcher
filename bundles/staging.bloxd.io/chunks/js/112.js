export const id = 112;
export const ids = [112];
export const modules = {
  7674: FF => {
    function LF(FF) {
      return FF instanceof Map ? FF.clear = FF.delete = FF.set = function() {
        throw new Error("map is read-only")
      } : FF instanceof Set && (FF.add = FF.clear = FF.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(FF), Object.getOwnPropertyNames(FF).forEach((yF => {
        const EF = FF[yF],
          VF = typeof EF;
        "object" !== VF && "function" !== VF || Object.isFrozen(EF) || LF(EF)
      })), FF
    }
    class yF {
      constructor(FF) {
        void 0 === FF.data && (FF.data = {}), this.data = FF.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function EF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function VF(FF) {
      const LF = Object.create(null);
      for (const UF in FF) LF[UF] = FF[UF];
      for (var yF = arguments.length, EF = new Array(yF > 1 ? yF - 1 : 0), VF = 1; VF < yF; VF++) EF[VF - 1] = arguments[VF];
      return EF.forEach((function(FF) {
        for (const yF in FF) LF[yF] = FF[yF]
      })), LF
    }
    const UF = FF => !!FF.scope;
    class ZF {
      constructor(FF, LF) {
        this.buffer = "", this.classPrefix = LF.classPrefix, FF.walk(this)
      }
      addText(FF) {
        this.buffer += EF(FF)
      }
      openNode(FF) {
        if (!UF(FF)) return;
        const LF = ((FF, LF) => {
          let {
            prefix: yF
          } = LF;
          if (FF.startsWith("language:")) return FF.replace("language:", "language-");
          if (FF.includes(".")) {
            const LF = FF.split(".");
            return [`${yF}${LF.shift()}`, ...LF.map(((FF, LF) => `${FF}${"_".repeat(LF+1)}`))].join(" ")
          }
          return `${yF}${FF}`
        })(FF.scope, {
          prefix: this.classPrefix
        });
        this.span(LF)
      }
      closeNode(FF) {
        UF(FF) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(FF) {
        this.buffer += `<span class="${FF}">`
      }
    }
    const pF = function() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const LF = {
        children: []
      };
      return Object.assign(LF, FF), LF
    };
    class uF {
      constructor() {
        this.gM = pF(), this.stack = [this.gM]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.gM
      }
      add(FF) {
        this.top.children.push(FF)
      }
      openNode(FF) {
        const LF = pF({
          scope: FF
        });
        this.add(LF), this.stack.push(LF)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.gM, null, 4)
      }
      walk(FF) {
        return this.constructor._walk(FF, this.gM)
      }
      static _walk(FF, LF) {
        return "string" === typeof LF ? FF.addText(LF) : LF.children && (FF.openNode(LF), LF.children.forEach((LF => this._walk(FF, LF))), FF.closeNode(LF)), FF
      }
      static _collapse(FF) {
        "string" !== typeof FF && FF.children && (FF.children.every((FF => "string" === typeof FF)) ? FF.children = [FF.children.join("")] : FF.children.forEach((FF => {
          uF._collapse(FF)
        })))
      }
    }
    class HF extends uF {
      constructor(FF) {
        super(), this.options = FF
      }
      addText(FF) {
        "" !== FF && this.add(FF)
      }
      startScope(FF) {
        this.openNode(FF)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(FF, LF) {
        const yF = FF.root;
        LF && (yF.scope = `language:${LF}`), this.add(yF)
      }
      toHTML() {
        return new ZF(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function NF(FF) {
      return FF ? "string" === typeof FF ? FF : FF.source : null
    }

    function rF(FF) {
      return JF("(?=", FF, ")")
    }

    function AF(FF) {
      return JF("(?:", FF, ")*")
    }

    function CF(FF) {
      return JF("(?:", FF, ")?")
    }

    function JF() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      return LF.map((FF => NF(FF))).join("")
    }

    function GF() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      const EF = function(FF) {
        const LF = FF[FF.length - 1];
        return "object" === typeof LF && LF.constructor === Object ? (FF.splice(FF.length - 1, 1), LF) : {}
      }(LF);
      return "(" + (EF.capture ? "" : "?:") + LF.map((FF => NF(FF))).join("|") + ")"
    }

    function eF(FF) {
      return new RegExp(FF.toString() + "|").exec("").length - 1
    }
    const bF = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function vF(FF, LF) {
      let {
        joinWith: yF
      } = LF, EF = 0;
      return FF.map((FF => {
        EF += 1;
        const LF = EF;
        let yF = NF(FF),
          VF = "";
        for (; yF.length > 0;) {
          const FF = bF.exec(yF);
          if (!FF) {
            VF += yF;
            break
          }
          VF += yF.substring(0, FF.index), yF = yF.substring(FF.index + FF[0].length), "\\" === FF[0][0] && FF[1] ? VF += "\\" + String(Number(FF[1]) + LF) : (VF += FF[0], "(" === FF[0] && EF++)
        }
        return VF
      })).map((FF => `(${FF})`)).join(yF)
    }
    const QF = "[a-zA-Z]\\w*",
      MF = "[a-zA-Z_]\\w*",
      wF = "\\b\\d+(\\.\\d+)?",
      aF = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      RF = "\\b(0b[01]+)",
      qF = {
        tr: "\\\\[\\s\\S]",
        relevance: 0
      },
      gF = {
        scope: "string",
        tr: "'",
        end: "'",
        illegal: "\\n",
        contains: [qF]
      },
      fF = {
        scope: "string",
        tr: '"',
        end: '"',
        illegal: "\\n",
        contains: [qF]
      },
      tF = function(FF, LF) {
        const yF = VF({
          scope: "comment",
          tr: FF,
          end: LF,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        yF.contains.push({
          scope: "doctag",
          tr: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const EF = GF("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return yF.contains.push({
          tr: JF(/[ ]+/, "(", EF, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), yF
      },
      XF = tF("//", "$"),
      kF = tF("/\\*", "\\*/"),
      PF = tF("#", "$"),
      nF = {
        scope: "number",
        tr: wF,
        relevance: 0
      },
      IF = {
        scope: "number",
        tr: aF,
        relevance: 0
      },
      DF = {
        scope: "number",
        tr: RF,
        relevance: 0
      },
      WF = {
        scope: "regexp",
        tr: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [qF, {
          tr: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [qF]
        }]
      },
      KF = {
        scope: "title",
        tr: QF,
        relevance: 0
      },
      cF = {
        scope: "title",
        tr: MF,
        relevance: 0
      },
      mF = {
        tr: "\\.\\s*" + MF,
        relevance: 0
      };
    var hF = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: gF,
      BACKSLASH_ESCAPE: qF,
      BINARY_NUMBER_MODE: DF,
      BINARY_NUMBER_RE: RF,
      COMMENT: tF,
      C_BLOCK_COMMENT_MODE: kF,
      C_LINE_COMMENT_MODE: XF,
      C_NUMBER_MODE: IF,
      C_NUMBER_RE: aF,
      END_SAME_AS_BEGIN: function(FF) {
        return Object.assign(FF, {
          "on:begin": (FF, LF) => {
            LF.data._beginMatch = FF[1]
          },
          "on:end": (FF, LF) => {
            LF.data._beginMatch !== FF[1] && LF.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: PF,
      IDENT_RE: QF,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: mF,
      NUMBER_MODE: nF,
      NUMBER_RE: wF,
      PHRASAL_WORDS_MODE: {
        tr: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: fF,
      REGEXP_MODE: WF,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const LF = /^#![ ]*\//;
        return FF.binary && (FF.tr = JF(LF, /.*\b/, FF.binary, /\b.*/)), VF({
          scope: "meta",
          tr: LF,
          end: /$/,
          relevance: 0,
          "on:begin": (FF, LF) => {
            0 !== FF.index && LF.ignoreMatch()
          }
        }, FF)
      },
      TITLE_MODE: KF,
      UNDERSCORE_IDENT_RE: MF,
      UNDERSCORE_TITLE_MODE: cF
    });

    function zF(FF, LF) {
      "." === FF.input[FF.index - 1] && LF.ignoreMatch()
    }

    function BF(FF, LF) {
      void 0 !== FF.className && (FF.scope = FF.className, delete FF.className)
    }

    function oF(FF, LF) {
      LF && FF.beginKeywords && (FF.tr = "\\b(" + FF.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", FF.__beforeBegin = zF, FF.keywords = FF.keywords || FF.beginKeywords, delete FF.beginKeywords, void 0 === FF.relevance && (FF.relevance = 0))
    }

    function sF(FF, LF) {
      Array.isArray(FF.illegal) && (FF.illegal = GF(...FF.illegal))
    }

    function SF(FF, LF) {
      if (FF.match) {
        if (FF.tr || FF.end) throw new Error("begin & end are not supported with match");
        FF.tr = FF.match, delete FF.match
      }
    }

    function lF(FF, LF) {
      void 0 === FF.relevance && (FF.relevance = 1)
    }
    const OF = (FF, LF) => {
        if (!FF.beforeMatch) return;
        if (FF.starts) throw new Error("beforeMatch cannot be used with starts");
        const yF = Object.assign({}, FF);
        Object.keys(FF).forEach((LF => {
          delete FF[LF]
        })), FF.keywords = yF.keywords, FF.tr = JF(yF.beforeMatch, rF(yF.tr)), FF.starts = {
          relevance: 0,
          contains: [Object.assign(yF, {
            endsParent: !0
          })]
        }, FF.relevance = 0, delete yF.beforeMatch
      },
      jF = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function YF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const EF = Object.create(null);
      return "string" === typeof FF ? VF(yF, FF.split(" ")) : Array.isArray(FF) ? VF(yF, FF) : Object.keys(FF).forEach((function(yF) {
        Object.assign(EF, YF(FF[yF], LF, yF))
      })), EF;

      function VF(FF, yF) {
        LF && (yF = yF.map((FF => FF.toLowerCase()))), yF.forEach((function(LF) {
          const yF = LF.split("|");
          EF[yF[0]] = [FF, xF(yF[0], yF[1])]
        }))
      }
    }

    function xF(FF, LF) {
      return LF ? Number(LF) : function(FF) {
        return jF.includes(FF.toLowerCase())
      }(FF) ? 0 : 1
    }
    const TF = {},
      iF = FF => {
        console.error(FF)
      },
      dF = function(FF) {
        for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
        console.log(`WARN: ${FF}`, ...yF)
      },
      FL = (FF, LF) => {
        TF[`${FF}/${LF}`] || (console.log(`Deprecated as of ${FF}. ${LF}`), TF[`${FF}/${LF}`] = !0)
      },
      LL = new Error;

    function yL(FF, LF, yF) {
      let {
        key: EF
      } = yF, VF = 0;
      const UF = FF[EF],
        ZF = {},
        pF = {};
      for (let uF = 1; uF <= LF.length; uF++) pF[uF + VF] = UF[uF], ZF[uF + VF] = !0, VF += eF(LF[uF - 1]);
      FF[EF] = pF, FF[EF]._emit = ZF, FF[EF]._multi = !0
    }

    function EL(FF) {
      ! function(FF) {
        FF.scope && "object" === typeof FF.scope && null !== FF.scope && (FF.beginScope = FF.scope, delete FF.scope)
      }(FF), "string" === typeof FF.beginScope && (FF.beginScope = {
          _wrap: FF.beginScope
        }), "string" === typeof FF.endScope && (FF.endScope = {
          _wrap: FF.endScope
        }),
        function(FF) {
          if (Array.isArray(FF.tr)) {
            if (FF.skip || FF.excludeBegin || FF.returnBegin) throw iF("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), LL;
            if ("object" !== typeof FF.beginScope || null === FF.beginScope) throw iF("beginScope must be object"), LL;
            yL(FF, FF.tr, {
              key: "beginScope"
            }), FF.tr = vF(FF.tr, {
              joinWith: ""
            })
          }
        }(FF),
        function(FF) {
          if (Array.isArray(FF.end)) {
            if (FF.skip || FF.excludeEnd || FF.returnEnd) throw iF("skip, excludeEnd, returnEnd not compatible with endScope: {}"), LL;
            if ("object" !== typeof FF.endScope || null === FF.endScope) throw iF("endScope must be object"), LL;
            yL(FF, FF.end, {
              key: "endScope"
            }), FF.end = vF(FF.end, {
              joinWith: ""
            })
          }
        }(FF)
    }

    function VL(FF) {
      function LF(LF, yF) {
        return new RegExp(NF(LF), "m" + (FF.case_insensitive ? "i" : "") + (FF.unicodeRegex ? "u" : "") + (yF ? "g" : ""))
      }
      class yF {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(FF, LF) {
          LF.position = this.position++, this.matchIndexes[this.matchAt] = LF, this.regexes.push([LF, FF]), this.matchAt += eF(FF) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const FF = this.regexes.map((FF => FF[1]));
          this.matcherRe = LF(vF(FF, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(FF) {
          this.matcherRe.lastIndex = this.lastIndex;
          const LF = this.matcherRe.exec(FF);
          if (!LF) return null;
          const yF = LF.findIndex(((FF, LF) => LF > 0 && void 0 !== FF)),
            EF = this.matchIndexes[yF];
          return LF.splice(0, yF), Object.assign(LF, EF)
        }
      }
      class EF {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(FF) {
          if (this.multiRegexes[FF]) return this.multiRegexes[FF];
          const LF = new yF;
          return this.rules.slice(FF).forEach((FF => {
            let [yF, EF] = FF;
            return LF.addRule(yF, EF)
          })), LF.compile(), this.multiRegexes[FF] = LF, LF
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(FF, LF) {
          this.rules.push([FF, LF]), "tr" === LF.type && this.count++
        }
        exec(FF) {
          const LF = this.getMatcher(this.regexIndex);
          LF.lastIndex = this.lastIndex;
          let yF = LF.exec(FF);
          if (this.resumingScanAtSamePosition())
            if (yF && yF.index === this.lastIndex);
            else {
              const LF = this.getMatcher(0);
              LF.lastIndex = this.lastIndex + 1, yF = LF.exec(FF)
            } return yF && (this.regexIndex += yF.position + 1, this.regexIndex === this.count && this.considerAll()), yF
        }
      }
      if (FF.compilerExtensions || (FF.compilerExtensions = []), FF.contains && FF.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return FF.classNameAliases = VF(FF.classNameAliases || {}),
        function yF(UF, ZF) {
          const pF = UF;
          if (UF.isCompiled) return pF;
          [BF, SF, EL, OF].forEach((FF => FF(UF, ZF))), FF.compilerExtensions.forEach((FF => FF(UF, ZF))), UF.__beforeBegin = null, [oF, sF, lF].forEach((FF => FF(UF, ZF))), UF.isCompiled = !0;
          let uF = null;
          return "object" === typeof UF.keywords && UF.keywords.$pattern && (UF.keywords = Object.assign({}, UF.keywords), uF = UF.keywords.$pattern, delete UF.keywords.$pattern), uF = uF || /\w+/, UF.keywords && (UF.keywords = YF(UF.keywords, FF.case_insensitive)), pF.keywordPatternRe = LF(uF, !0), ZF && (UF.tr || (UF.tr = /\B|\b/), pF.beginRe = LF(pF.tr), UF.end || UF.endsWithParent || (UF.end = /\B|\b/), UF.end && (pF.endRe = LF(pF.end)), pF.terminatorEnd = NF(pF.end) || "", UF.endsWithParent && ZF.terminatorEnd && (pF.terminatorEnd += (UF.end ? "|" : "") + ZF.terminatorEnd)), UF.illegal && (pF.illegalRe = LF(UF.illegal)), UF.contains || (UF.contains = []), UF.contains = [].concat(...UF.contains.map((function(FF) {
            return function(FF) {
              FF.variants && !FF.cachedVariants && (FF.cachedVariants = FF.variants.map((function(LF) {
                return VF(FF, {
                  variants: null
                }, LF)
              })));
              if (FF.cachedVariants) return FF.cachedVariants;
              if (UL(FF)) return VF(FF, {
                starts: FF.starts ? VF(FF.starts) : null
              });
              if (Object.isFrozen(FF)) return VF(FF);
              return FF
            }("self" === FF ? UF : FF)
          }))), UF.contains.forEach((function(FF) {
            yF(FF, pF)
          })), UF.starts && yF(UF.starts, ZF), pF.matcher = function(FF) {
            const LF = new EF;
            return FF.contains.forEach((FF => LF.addRule(FF.tr, {
              rule: FF,
              type: "tr"
            }))), FF.terminatorEnd && LF.addRule(FF.terminatorEnd, {
              type: "end"
            }), FF.illegal && LF.addRule(FF.illegal, {
              type: "illegal"
            }), LF
          }(pF), pF
        }(FF)
    }

    function UL(FF) {
      return !!FF && (FF.endsWithParent || UL(FF.starts))
    }
    class ZL extends Error {
      constructor(FF, LF) {
        super(FF), this.name = "HTMLInjectionError", this.html = LF
      }
    }
    const pL = EF,
      uL = VF,
      HL = Symbol("nomatch"),
      NL = function(FF) {
        const EF = Object.create(null),
          VF = Object.create(null),
          UF = [];
        let ZF = !0;
        const pF = "Could not find the language '{}', did you forget to load/include a language module?",
          uF = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let NF = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: HF
        };

        function eF(FF) {
          return NF.noHighlightRe.test(FF)
        }

        function bF(FF, LF, yF) {
          let EF = "",
            VF = "";
          "object" === typeof LF ? (EF = FF, yF = LF.ignoreIllegals, VF = LF.language) : (FL("10.7.0", "highlight(lang, code, ...args) has been deprecated."), FL("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), VF = FF, EF = LF), void 0 === yF && (yF = !0);
          const UF = {
            code: EF,
            language: VF
          };
          fF("before:highlight", UF);
          const ZF = UF.result ? UF.result : vF(UF.language, UF.code, yF);
          return ZF.code = UF.code, fF("after:highlight", ZF), ZF
        }

        function vF(FF, LF, VF, UF) {
          const uF = Object.create(null);

          function HF() {
            if (!fF.keywords) return void XF.addText(kF);
            let FF = 0;
            fF.keywordPatternRe.lastIndex = 0;
            let LF = fF.keywordPatternRe.exec(kF),
              yF = "";
            for (; LF;) {
              yF += kF.substring(FF, LF.index);
              const VF = aF.case_insensitive ? LF[0].toLowerCase() : LF[0],
                UF = (EF = VF, fF.keywords[EF]);
              if (UF) {
                const [FF, EF] = UF;
                if (XF.addText(yF), yF = "", uF[VF] = (uF[VF] || 0) + 1, uF[VF] <= 7 && (PF += EF), FF.startsWith("_")) yF += LF[0];
                else {
                  const yF = aF.classNameAliases[FF] || FF;
                  AF(LF[0], yF)
                }
              } else yF += LF[0];
              FF = fF.keywordPatternRe.lastIndex, LF = fF.keywordPatternRe.exec(kF)
            }
            var EF;
            yF += kF.substring(FF), XF.addText(yF)
          }

          function rF() {
            null != fF.subLanguage ? function() {
              if ("" === kF) return;
              let FF = null;
              if ("string" === typeof fF.subLanguage) {
                if (!EF[fF.subLanguage]) return void XF.addText(kF);
                FF = vF(fF.subLanguage, kF, !0, tF[fF.subLanguage]), tF[fF.subLanguage] = FF._top
              } else FF = QF(kF, fF.subLanguage.length ? fF.subLanguage : null);
              fF.relevance > 0 && (PF += FF.relevance), XF.__addSublanguage(FF._emitter, FF.language)
            }() : HF(), kF = ""
          }

          function AF(FF, LF) {
            "" !== FF && (XF.startScope(LF), XF.addText(FF), XF.endScope())
          }

          function CF(FF, LF) {
            let yF = 1;
            const EF = LF.length - 1;
            for (; yF <= EF;) {
              if (!FF._emit[yF]) {
                yF++;
                continue
              }
              const EF = aF.classNameAliases[FF[yF]] || FF[yF],
                VF = LF[yF];
              EF ? AF(VF, EF) : (kF = VF, HF(), kF = ""), yF++
            }
          }

          function JF(FF, LF) {
            return FF.scope && "string" === typeof FF.scope && XF.openNode(aF.classNameAliases[FF.scope] || FF.scope), FF.beginScope && (FF.beginScope._wrap ? (AF(kF, aF.classNameAliases[FF.beginScope._wrap] || FF.beginScope._wrap), kF = "") : FF.beginScope._multi && (CF(FF.beginScope, LF), kF = "")), fF = Object.create(FF, {
              parent: {
                value: fF
              }
            }), fF
          }

          function GF(FF, LF, EF) {
            let VF = function(FF, LF) {
              const yF = FF && FF.exec(LF);
              return yF && 0 === yF.index
            }(FF.endRe, EF);
            if (VF) {
              if (FF["on:end"]) {
                const EF = new yF(FF);
                FF["on:end"](LF, EF), EF.isMatchIgnored && (VF = !1)
              }
              if (VF) {
                for (; FF.endsParent && FF.parent;) FF = FF.parent;
                return FF
              }
            }
            if (FF.endsWithParent) return GF(FF.parent, LF, EF)
          }

          function eF(FF) {
            return 0 === fF.matcher.regexIndex ? (kF += FF[0], 1) : (DF = !0, 0)
          }

          function bF(FF) {
            const yF = FF[0],
              EF = LF.substring(FF.index),
              VF = GF(fF, FF, EF);
            if (!VF) return HL;
            const UF = fF;
            fF.endScope && fF.endScope._wrap ? (rF(), AF(yF, fF.endScope._wrap)) : fF.endScope && fF.endScope._multi ? (rF(), CF(fF.endScope, FF)) : UF.skip ? kF += yF : (UF.returnEnd || UF.excludeEnd || (kF += yF), rF(), UF.excludeEnd && (kF = yF));
            do {
              fF.scope && XF.closeNode(), fF.skip || fF.subLanguage || (PF += fF.relevance), fF = fF.parent
            } while (fF !== VF.parent);
            return VF.starts && JF(VF.starts, FF), UF.returnEnd ? 0 : yF.length
          }
          let MF = {};

          function wF(EF, UF) {
            const pF = UF && UF[0];
            if (kF += EF, null == pF) return rF(), 0;
            if ("tr" === MF.type && "end" === UF.type && MF.index === UF.index && "" === pF) {
              if (kF += LF.slice(UF.index, UF.index + 1), !ZF) {
                const LF = new Error(`0 width match regex (${FF})`);
                throw LF.languageName = FF, LF.badRule = MF.rule, LF
              }
              return 1
            }
            if (MF = UF, "tr" === UF.type) return function(FF) {
              const LF = FF[0],
                EF = FF.rule,
                VF = new yF(EF),
                UF = [EF.__beforeBegin, EF["on:begin"]];
              for (const yF of UF)
                if (yF && (yF(FF, VF), VF.isMatchIgnored)) return eF(LF);
              return EF.skip ? kF += LF : (EF.excludeBegin && (kF += LF), rF(), EF.returnBegin || EF.excludeBegin || (kF = LF)), JF(EF, FF), EF.returnBegin ? 0 : LF.length
            }(UF);
            if ("illegal" === UF.type && !VF) {
              const FF = new Error('Illegal lexeme "' + pF + '" for mode "' + (fF.scope || "<unnamed>") + '"');
              throw FF.mode = fF, FF
            }
            if ("end" === UF.type) {
              const FF = bF(UF);
              if (FF !== HL) return FF
            }
            if ("illegal" === UF.type && "" === pF) return kF += "\n", 1;
            if (IF > 1e5 && IF > 3 * UF.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return kF += pF, pF.length
          }
          const aF = RF(FF);
          if (!aF) throw iF(pF.replace("{}", FF)), new Error('Unknown language: "' + FF + '"');
          const qF = VL(aF);
          let gF = "",
            fF = UF || qF;
          const tF = {},
            XF = new NF.__emitter(NF);
          ! function() {
            const FF = [];
            for (let LF = fF; LF !== aF; LF = LF.parent) LF.scope && FF.unshift(LF.scope);
            FF.forEach((FF => XF.openNode(FF)))
          }();
          let kF = "",
            PF = 0,
            nF = 0,
            IF = 0,
            DF = !1;
          try {
            if (aF.__emitTokens) aF.__emitTokens(LF, XF);
            else {
              for (fF.matcher.considerAll();;) {
                IF++, DF ? DF = !1 : fF.matcher.considerAll(), fF.matcher.lastIndex = nF;
                const FF = fF.matcher.exec(LF);
                if (!FF) break;
                const yF = wF(LF.substring(nF, FF.index), FF);
                nF = FF.index + yF
              }
              wF(LF.substring(nF))
            }
            return XF.finalize(), gF = XF.toHTML(), {
              language: FF,
              value: gF,
              relevance: PF,
              illegal: !1,
              _emitter: XF,
              _top: fF
            }
          } catch (WF) {
            if (WF.message && WF.message.includes("Illegal")) return {
              language: FF,
              value: pL(LF),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: WF.message,
                index: nF,
                context: LF.slice(nF - 100, nF + 100),
                mode: WF.mode,
                resultSoFar: gF
              },
              _emitter: XF
            };
            if (ZF) return {
              language: FF,
              value: pL(LF),
              illegal: !1,
              relevance: 0,
              errorRaised: WF,
              _emitter: XF,
              _top: fF
            };
            throw WF
          }
        }

        function QF(FF, LF) {
          LF = LF || NF.languages || Object.keys(EF);
          const yF = function(FF) {
              const LF = {
                value: pL(FF),
                illegal: !1,
                relevance: 0,
                _top: uF,
                _emitter: new NF.__emitter(NF)
              };
              return LF._emitter.addText(FF), LF
            }(FF),
            VF = LF.filter(RF).filter(gF).map((LF => vF(LF, FF, !1)));
          VF.unshift(yF);
          const UF = VF.sort(((FF, LF) => {
              if (FF.relevance !== LF.relevance) return LF.relevance - FF.relevance;
              if (FF.language && LF.language) {
                if (RF(FF.language).supersetOf === LF.language) return 1;
                if (RF(LF.language).supersetOf === FF.language) return -1
              }
              return 0
            })),
            [ZF, pF] = UF,
            HF = ZF;
          return HF.secondBest = pF, HF
        }

        function MF(FF) {
          let LF = null;
          const yF = function(FF) {
            let LF = FF.className + " ";
            LF += FF.parentNode ? FF.parentNode.className : "";
            const yF = NF.languageDetectRe.exec(LF);
            if (yF) {
              const LF = RF(yF[1]);
              return LF || (dF(pF.replace("{}", yF[1])), dF("Falling back to no-highlight mode for this block.", FF)), LF ? yF[1] : "no-highlight"
            }
            return LF.split(/\s+/).find((FF => eF(FF) || RF(FF)))
          }(FF);
          if (eF(yF)) return;
          if (fF("before:highlightElement", {
              el: FF,
              language: yF
            }), FF.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", FF);
          if (FF.children.length > 0 && (NF.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(FF)), NF.throwUnescapedHTML)) {
            throw new ZL("One of your code blocks includes unescaped HTML.", FF.innerHTML)
          }
          LF = FF;
          const EF = LF.textContent,
            UF = yF ? bF(EF, {
              language: yF,
              ignoreIllegals: !0
            }) : QF(EF);
          FF.innerHTML = UF.value, FF.dataset.highlighted = "yes",
            function(FF, LF, yF) {
              const EF = LF && VF[LF] || yF;
              FF.classList.add("hljs"), FF.classList.add(`language-${EF}`)
            }(FF, yF, UF.language), FF.result = {
              language: UF.language,
              re: UF.relevance,
              relevance: UF.relevance
            }, UF.secondBest && (FF.secondBest = {
              language: UF.secondBest.language,
              relevance: UF.secondBest.relevance
            }), fF("after:highlightElement", {
              el: FF,
              result: UF,
              text: EF
            })
        }
        let wF = !1;

        function aF() {
          if ("loading" === document.readyState) return wF || window.addEventListener("DOMContentLoaded", (function() {
            aF()
          }), !1), void(wF = !0);
          document.querySelectorAll(NF.cssSelector).forEach(MF)
        }

        function RF(FF) {
          return FF = (FF || "").toLowerCase(), EF[FF] || EF[VF[FF]]
        }

        function qF(FF, LF) {
          let {
            languageName: yF
          } = LF;
          "string" === typeof FF && (FF = [FF]), FF.forEach((FF => {
            VF[FF.toLowerCase()] = yF
          }))
        }

        function gF(FF) {
          const LF = RF(FF);
          return LF && !LF.disableAutodetect
        }

        function fF(FF, LF) {
          const yF = FF;
          UF.forEach((function(FF) {
            FF[yF] && FF[yF](LF)
          }))
        }
        Object.assign(FF, {
          highlight: bF,
          highlightAuto: QF,
          highlightAll: aF,
          highlightElement: MF,
          highlightBlock: function(FF) {
            return FL("10.7.0", "highlightBlock will be removed entirely in v12.0"), FL("10.7.0", "Please use highlightElement now."), MF(FF)
          },
          configure: function(FF) {
            NF = uL(NF, FF)
          },
          initHighlighting: () => {
            aF(), FL("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            aF(), FL("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(LF, yF) {
            let VF = null;
            try {
              VF = yF(FF)
            } catch (UF) {
              if (iF("Language definition for '{}' could not be registered.".replace("{}", LF)), !ZF) throw UF;
              iF(UF), VF = uF
            }
            VF.name || (VF.name = LF), EF[LF] = VF, VF.rawDefinition = yF.bind(null, FF), VF.aliases && qF(VF.aliases, {
              languageName: LF
            })
          },
          unregisterLanguage: function(FF) {
            delete EF[FF];
            for (const LF of Object.keys(VF)) VF[LF] === FF && delete VF[LF]
          },
          listLanguages: function() {
            return Object.keys(EF)
          },
          getLanguage: RF,
          registerAliases: qF,
          autoDetection: gF,
          inherit: uL,
          addPlugin: function(FF) {
            ! function(FF) {
              FF["before:highlightBlock"] && !FF["before:highlightElement"] && (FF["before:highlightElement"] = LF => {
                FF["before:highlightBlock"](Object.assign({
                  block: LF.el
                }, LF))
              }), FF["after:highlightBlock"] && !FF["after:highlightElement"] && (FF["after:highlightElement"] = LF => {
                FF["after:highlightBlock"](Object.assign({
                  block: LF.el
                }, LF))
              })
            }(FF), UF.push(FF)
          },
          removePlugin: function(FF) {
            const LF = UF.indexOf(FF); - 1 !== LF && UF.splice(LF, 1)
          }
        }), FF.debugMode = function() {
          ZF = !1
        }, FF.safeMode = function() {
          ZF = !0
        }, FF.versionString = "11.11.1", FF.regex = {
          concat: JF,
          lookahead: rF,
          either: GF,
          optional: CF,
          anyNumberOfTimes: AF
        };
        for (const yF in hF) "object" === typeof hF[yF] && LF(hF[yF]);
        return Object.assign(FF, hF), FF
      },
      rL = NL({});
    rL.newInstance = () => NL({}), FF.exports = rL, rL.HighlightJS = rL, rL.default = rL
  },
  7672: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = yF(7674)
  },
  7677: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF
    });
    const EF = "[A-Za-z$_][0-9A-Za-z$_]*",
      VF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      UF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      ZF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      pF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      uF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      HF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      NF = [].concat(uF, ZF, pF);

    function rF(FF) {
      const LF = FF.regex,
        yF = EF,
        rF = "<>",
        AF = "</>",
        CF = {
          tr: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, LF) => {
            const yF = FF[0].length + FF.index,
              EF = FF.input[yF];
            if ("<" === EF || "," === EF) return void LF.ignoreMatch();
            let VF;
            ">" === EF && (((FF, LF) => {
              let {
                after: yF
              } = LF;
              const EF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(EF, yF)
            })(FF, {
              after: yF
            }) || LF.ignoreMatch());
            const UF = FF.input.substring(yF);
            ((VF = UF.match(/^\s*=/)) || (VF = UF.match(/^\s+extends\s+/)) && 0 === VF.index) && LF.ignoreMatch()
          }
        },
        JF = {
          $pattern: EF,
          keyword: VF,
          literal: UF,
          built_in: NF,
          "variable.language": HF
        },
        GF = "[0-9](_?[0-9])*",
        eF = `\\.(${GF})`,
        bF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vF = {
          className: "number",
          variants: [{
            tr: `(\\b(${bF})((${eF})|\\.)?|(${eF}))[eE][+-]?(${GF})\\b`
          }, {
            tr: `\\b(${bF})\\b((${eF})\\b|\\.)?|(${eF})\\b`
          }, {
            tr: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            tr: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            tr: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            tr: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            tr: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        QF = {
          className: "subst",
          tr: "\\$\\{",
          end: "\\}",
          keywords: JF,
          contains: []
        },
        MF = {
          tr: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "xml"
          }
        },
        wF = {
          tr: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "css"
          }
        },
        aF = {
          tr: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "graphql"
          }
        },
        RF = {
          className: "string",
          tr: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, QF]
        },
        qF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              tr: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                tr: "@[A-Za-z]+"
              }, {
                className: "type",
                tr: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                tr: yF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                tr: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        gF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, MF, wF, aF, RF, {
          match: /\$\d+/
        }, vF];
      QF.contains = gF.concat({
        tr: /\{/,
        end: /\}/,
        keywords: JF,
        contains: ["self"].concat(gF)
      });
      const fF = [].concat(qF, QF.contains),
        tF = fF.concat([{
          tr: /(\s*)\(/,
          end: /\)/,
          keywords: JF,
          contains: ["self"].concat(fF)
        }]),
        XF = {
          className: "params",
          tr: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JF,
          contains: tF
        },
        kF = {
          variants: [{
            match: [/class/, /\s+/, yF, /\s+/, /extends/, /\s+/, LF.concat(yF, "(", LF.concat(/\./, yF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, yF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        PF = {
          relevance: 0,
          match: LF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...ZF, ...pF]
          }
        },
        nF = {
          variants: [{
            match: [/function/, /\s+/, yF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [XF],
          illegal: /%/
        };
      const IF = {
        match: LF.concat(/\b/, (DF = [...uF, "super", "import"].map((FF => `${FF}\\s*\\(`)), LF.concat("(?!", DF.join("|"), ")")), yF, LF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var DF;
      const WF = {
          tr: LF.concat(/\./, LF.lookahead(LF.concat(yF, /(?![0-9A-Za-z$_(])/))),
          end: yF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        KF = {
          match: [/get|set/, /\s+/, yF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            tr: /\(\)/
          }, XF]
        },
        cF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        mF = {
          match: [/const|var|let/, /\s+/, yF, /\s*/, /=\s*/, /(async\s*)?/, LF.lookahead(cF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [XF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JF,
        exports: {
          PARAMS_CONTAINS: tF,
          CLASS_REFERENCE: PF
        },
        illegal: /#(?![$_A-z])/,
        contains: [FF.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          tr: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, MF, wF, aF, RF, qF, {
          match: /\$\d+/
        }, vF, PF, {
          scope: "attr",
          match: yF + LF.lookahead(":"),
          relevance: 0
        }, mF, {
          tr: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qF, FF.REGEXP_MODE, {
            className: "function",
            tr: cF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                tr: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                tr: /\(\s*\)/,
                skip: !0
              }, {
                tr: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JF,
                contains: tF
              }]
            }]
          }, {
            tr: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              tr: rF,
              end: AF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              tr: CF.tr,
              "on:begin": CF.isTrulyOpeningTag,
              end: CF.end
            }],
            subLanguage: "xml",
            contains: [{
              tr: CF.tr,
              end: CF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, nF, {
          beginKeywords: "while if switch catch for"
        }, {
          tr: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [XF, FF.inherit(FF.TITLE_MODE, {
            tr: yF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, WF, {
          match: "\\$" + yF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [XF]
        }, IF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, kF, KF, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7686: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF
    });
    const EF = "[A-Za-z$_][0-9A-Za-z$_]*",
      VF = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      UF = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      ZF = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      pF = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      uF = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      HF = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      NF = [].concat(uF, ZF, pF);

    function rF(FF) {
      const LF = FF.regex,
        yF = EF,
        rF = "<>",
        AF = "</>",
        CF = {
          tr: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (FF, LF) => {
            const yF = FF[0].length + FF.index,
              EF = FF.input[yF];
            if ("<" === EF || "," === EF) return void LF.ignoreMatch();
            let VF;
            ">" === EF && (((FF, LF) => {
              let {
                after: yF
              } = LF;
              const EF = "</" + FF[0].slice(1);
              return -1 !== FF.input.indexOf(EF, yF)
            })(FF, {
              after: yF
            }) || LF.ignoreMatch());
            const UF = FF.input.substring(yF);
            ((VF = UF.match(/^\s*=/)) || (VF = UF.match(/^\s+extends\s+/)) && 0 === VF.index) && LF.ignoreMatch()
          }
        },
        JF = {
          $pattern: EF,
          keyword: VF,
          literal: UF,
          built_in: NF,
          "variable.language": HF
        },
        GF = "[0-9](_?[0-9])*",
        eF = `\\.(${GF})`,
        bF = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        vF = {
          className: "number",
          variants: [{
            tr: `(\\b(${bF})((${eF})|\\.)?|(${eF}))[eE][+-]?(${GF})\\b`
          }, {
            tr: `\\b(${bF})\\b((${eF})\\b|\\.)?|(${eF})\\b`
          }, {
            tr: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            tr: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            tr: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            tr: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            tr: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        QF = {
          className: "subst",
          tr: "\\$\\{",
          end: "\\}",
          keywords: JF,
          contains: []
        },
        MF = {
          tr: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "xml"
          }
        },
        wF = {
          tr: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "css"
          }
        },
        aF = {
          tr: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [FF.BACKSLASH_ESCAPE, QF],
            subLanguage: "graphql"
          }
        },
        RF = {
          className: "string",
          tr: "`",
          end: "`",
          contains: [FF.BACKSLASH_ESCAPE, QF]
        },
        qF = {
          className: "comment",
          variants: [FF.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              tr: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                tr: "@[A-Za-z]+"
              }, {
                className: "type",
                tr: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                tr: yF + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                tr: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), FF.C_BLOCK_COMMENT_MODE, FF.C_LINE_COMMENT_MODE]
        },
        gF = [FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, MF, wF, aF, RF, {
          match: /\$\d+/
        }, vF];
      QF.contains = gF.concat({
        tr: /\{/,
        end: /\}/,
        keywords: JF,
        contains: ["self"].concat(gF)
      });
      const fF = [].concat(qF, QF.contains),
        tF = fF.concat([{
          tr: /(\s*)\(/,
          end: /\)/,
          keywords: JF,
          contains: ["self"].concat(fF)
        }]),
        XF = {
          className: "params",
          tr: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: JF,
          contains: tF
        },
        kF = {
          variants: [{
            match: [/class/, /\s+/, yF, /\s+/, /extends/, /\s+/, LF.concat(yF, "(", LF.concat(/\./, yF), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, yF],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        PF = {
          relevance: 0,
          match: LF.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...ZF, ...pF]
          }
        },
        nF = {
          variants: [{
            match: [/function/, /\s+/, yF, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [XF],
          illegal: /%/
        };
      const IF = {
        match: LF.concat(/\b/, (DF = [...uF, "super", "import"].map((FF => `${FF}\\s*\\(`)), LF.concat("(?!", DF.join("|"), ")")), yF, LF.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var DF;
      const WF = {
          tr: LF.concat(/\./, LF.lookahead(LF.concat(yF, /(?![0-9A-Za-z$_(])/))),
          end: yF,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        KF = {
          match: [/get|set/, /\s+/, yF, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            tr: /\(\)/
          }, XF]
        },
        cF = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + FF.UNDERSCORE_IDENT_RE + ")\\s*=>",
        mF = {
          match: [/const|var|let/, /\s+/, yF, /\s*/, /=\s*/, /(async\s*)?/, LF.lookahead(cF)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [XF]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: JF,
        exports: {
          PARAMS_CONTAINS: tF,
          CLASS_REFERENCE: PF
        },
        illegal: /#(?![$_A-z])/,
        contains: [FF.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          tr: /^\s*['"]use (strict|asm)['"]/
        }, FF.APOS_STRING_MODE, FF.QUOTE_STRING_MODE, MF, wF, aF, RF, qF, {
          match: /\$\d+/
        }, vF, PF, {
          scope: "attr",
          match: yF + LF.lookahead(":"),
          relevance: 0
        }, mF, {
          tr: "(" + FF.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qF, FF.REGEXP_MODE, {
            className: "function",
            tr: cF,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                tr: FF.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                tr: /\(\s*\)/,
                skip: !0
              }, {
                tr: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: JF,
                contains: tF
              }]
            }]
          }, {
            tr: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              tr: rF,
              end: AF
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              tr: CF.tr,
              "on:begin": CF.isTrulyOpeningTag,
              end: CF.end
            }],
            subLanguage: "xml",
            contains: [{
              tr: CF.tr,
              end: CF.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, nF, {
          beginKeywords: "while if switch catch for"
        }, {
          tr: "\\b(?!function)" + FF.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [XF, FF.inherit(FF.TITLE_MODE, {
            tr: yF,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, WF, {
          match: "\\$" + yF,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [XF]
        }, IF, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, kF, KF, {
          match: /\$[(.]/
        }]
      }
    }

    function AF(FF) {
      const LF = FF.regex,
        yF = rF(FF),
        ZF = EF,
        pF = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        uF = {
          tr: [/namespace/, /\s+/, FF.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        AF = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: pF
          },
          contains: [yF.exports.CLASS_REFERENCE]
        },
        CF = {
          $pattern: EF,
          keyword: VF.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: UF,
          built_in: NF.concat(pF),
          "variable.language": HF
        },
        JF = {
          className: "meta",
          tr: "@" + ZF
        },
        GF = (FF, LF, yF) => {
          const EF = FF.contains.findIndex((FF => FF.label === LF));
          if (-1 === EF) throw new Error("can not find mode to replace");
          FF.contains.splice(EF, 1, yF)
        };
      Object.assign(yF.keywords, CF), yF.exports.PARAMS_CONTAINS.push(JF);
      const eF = yF.contains.find((FF => "attr" === FF.scope)),
        bF = Object.assign({}, eF, {
          match: LF.concat(ZF, LF.lookahead(/\s*\?:/))
        });
      yF.exports.PARAMS_CONTAINS.push([yF.exports.CLASS_REFERENCE, eF, bF]), yF.contains = yF.contains.concat([JF, uF, AF, bF]), GF(yF, "shebang", FF.SHEBANG()), GF(yF, "use_strict", {
        className: "meta",
        relevance: 10,
        tr: /^\s*['"]use strict['"]/
      });
      return yF.contains.find((FF => "func.def" === FF.label)).relevance = 0, Object.assign(yF, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), yF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);