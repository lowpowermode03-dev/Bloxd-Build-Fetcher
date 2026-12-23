export const id = 112;
export const ids = [112];
export const modules = {
  7767: VV => {
    function GV(VV) {
      return VV instanceof Map ? VV.clear = VV.delete = VV.set = function() {
        throw new Error("map is read-only")
      } : VV instanceof Set && (VV.add = VV.clear = VV.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(VV), Object.getOwnPropertyNames(VV).forEach((FV => {
        const kV = VV[FV],
          iV = typeof kV;
        "object" !== iV && "function" !== iV || Object.isFrozen(kV) || GV(kV)
      })), VV
    }
    class FV {
      constructor(VV) {
        void 0 === VV.data && (VV.data = {}), this.data = VV.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function kV(VV) {
      return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function iV(VV) {
      const GV = Object.create(null);
      for (const lV in VV) GV[lV] = VV[lV];
      for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
      return kV.forEach((function(VV) {
        for (const FV in VV) GV[FV] = VV[FV]
      })), GV
    }
    const lV = VV => !!VV.scope;
    class fV {
      constructor(VV, GV) {
        this.buffer = "", this.classPrefix = GV.classPrefix, VV.walk(this)
      }
      addText(VV) {
        this.buffer += kV(VV)
      }
      openNode(VV) {
        if (!lV(VV)) return;
        const GV = ((VV, GV) => {
          let {
            prefix: FV
          } = GV;
          if (VV.startsWith("language:")) return VV.replace("language:", "language-");
          if (VV.includes(".")) {
            const GV = VV.split(".");
            return [`${FV}${GV.shift()}`, ...GV.map(((VV, GV) => `${VV}${"_".repeat(GV+1)}`))].join(" ")
          }
          return `${FV}${VV}`
        })(VV.scope, {
          prefix: this.classPrefix
        });
        this.span(GV)
      }
      closeNode(VV) {
        lV(VV) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(VV) {
        this.buffer += `<span class="${VV}">`
      }
    }
    const KV = function() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const GV = {
        children: []
      };
      return Object.assign(GV, VV), GV
    };
    class yV {
      constructor() {
        this.LO = KV(), this.stack = [this.LO]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.LO
      }
      add(VV) {
        this.top.children.push(VV)
      }
      openNode(VV) {
        const GV = KV({
          scope: VV
        });
        this.add(GV), this.stack.push(GV)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.LO, null, 4)
      }
      walk(VV) {
        return this.constructor._walk(VV, this.LO)
      }
      static _walk(VV, GV) {
        return "string" === typeof GV ? VV.addText(GV) : GV.children && (VV.openNode(GV), GV.children.forEach((GV => this._walk(VV, GV))), VV.closeNode(GV)), VV
      }
      static _collapse(VV) {
        "string" !== typeof VV && VV.children && (VV.children.every((VV => "string" === typeof VV)) ? VV.children = [VV.children.join("")] : VV.children.forEach((VV => {
          yV._collapse(VV)
        })))
      }
    }
    class IV extends yV {
      constructor(VV) {
        super(), this.options = VV
      }
      addText(VV) {
        "" !== VV && this.add(VV)
      }
      startScope(VV) {
        this.openNode(VV)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(VV, GV) {
        const FV = VV.root;
        GV && (FV.scope = `language:${GV}`), this.add(FV)
      }
      toHTML() {
        return new fV(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function dV(VV) {
      return VV ? "string" === typeof VV ? VV : VV.source : null
    }

    function XV(VV) {
      return jV("(?=", VV, ")")
    }

    function MV(VV) {
      return jV("(?:", VV, ")*")
    }

    function LV(VV) {
      return jV("(?:", VV, ")?")
    }

    function jV() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      return GV.map((VV => dV(VV))).join("")
    }

    function RV() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      const kV = function(VV) {
        const GV = VV[VV.length - 1];
        return "object" === typeof GV && GV.constructor === Object ? (VV.splice(VV.length - 1, 1), GV) : {}
      }(GV);
      return "(" + (kV.capture ? "" : "?:") + GV.map((VV => dV(VV))).join("|") + ")"
    }

    function eV(VV) {
      return new RegExp(VV.toString() + "|").exec("").length - 1
    }
    const gV = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function YV(VV, GV) {
      let {
        joinWith: FV
      } = GV, kV = 0;
      return VV.map((VV => {
        kV += 1;
        const GV = kV;
        let FV = dV(VV),
          iV = "";
        for (; FV.length > 0;) {
          const VV = gV.exec(FV);
          if (!VV) {
            iV += FV;
            break
          }
          iV += FV.substring(0, VV.index), FV = FV.substring(VV.index + VV[0].length), "\\" === VV[0][0] && VV[1] ? iV += "\\" + String(Number(VV[1]) + GV) : (iV += VV[0], "(" === VV[0] && kV++)
        }
        return iV
      })).map((VV => `(${VV})`)).join(FV)
    }
    const wV = "[a-zA-Z]\\w*",
      oV = "[a-zA-Z_]\\w*",
      OV = "\\b\\d+(\\.\\d+)?",
      tV = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      qV = "\\b(0b[01]+)",
      AV = {
        EX: "\\\\[\\s\\S]",
        relevance: 0
      },
      TV = {
        scope: "string",
        EX: "'",
        end: "'",
        illegal: "\\n",
        contains: [AV]
      },
      cV = {
        scope: "string",
        EX: '"',
        end: '"',
        illegal: "\\n",
        contains: [AV]
      },
      pV = function(VV, GV) {
        const FV = iV({
          scope: "comment",
          EX: VV,
          end: GV,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        FV.contains.push({
          scope: "doctag",
          EX: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const kV = RV("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return FV.contains.push({
          EX: jV(/[ ]+/, "(", kV, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), FV
      },
      aV = pV("//", "$"),
      BV = pV("/\\*", "\\*/"),
      mV = pV("#", "$"),
      DV = {
        scope: "number",
        EX: OV,
        relevance: 0
      },
      CV = {
        scope: "number",
        EX: tV,
        relevance: 0
      },
      UV = {
        scope: "number",
        EX: qV,
        relevance: 0
      },
      JV = {
        scope: "regexp",
        EX: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [AV, {
          EX: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [AV]
        }]
      },
      EV = {
        scope: "title",
        EX: wV,
        relevance: 0
      },
      uV = {
        scope: "title",
        EX: oV,
        relevance: 0
      },
      rV = {
        EX: "\\.\\s*" + oV,
        relevance: 0
      };
    var ZV = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: TV,
      BACKSLASH_ESCAPE: AV,
      BINARY_NUMBER_MODE: UV,
      BINARY_NUMBER_RE: qV,
      COMMENT: pV,
      C_BLOCK_COMMENT_MODE: BV,
      C_LINE_COMMENT_MODE: aV,
      C_NUMBER_MODE: CV,
      C_NUMBER_RE: tV,
      END_SAME_AS_BEGIN: function(VV) {
        return Object.assign(VV, {
          "on:begin": (VV, GV) => {
            GV.data._beginMatch = VV[1]
          },
          "on:end": (VV, GV) => {
            GV.data._beginMatch !== VV[1] && GV.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: mV,
      IDENT_RE: wV,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: rV,
      NUMBER_MODE: DV,
      NUMBER_RE: OV,
      PHRASAL_WORDS_MODE: {
        EX: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: cV,
      REGEXP_MODE: JV,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const GV = /^#![ ]*\//;
        return VV.binary && (VV.EX = jV(GV, /.*\b/, VV.binary, /\b.*/)), iV({
          scope: "meta",
          EX: GV,
          end: /$/,
          relevance: 0,
          "on:begin": (VV, GV) => {
            0 !== VV.index && GV.ignoreMatch()
          }
        }, VV)
      },
      TITLE_MODE: EV,
      UNDERSCORE_IDENT_RE: oV,
      UNDERSCORE_TITLE_MODE: uV
    });

    function WV(VV, GV) {
      "." === VV.input[VV.index - 1] && GV.ignoreMatch()
    }

    function vV(VV, GV) {
      void 0 !== VV.className && (VV.scope = VV.className, delete VV.className)
    }

    function SV(VV, GV) {
      GV && VV.beginKeywords && (VV.EX = "\\b(" + VV.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", VV.__beforeBegin = WV, VV.keywords = VV.keywords || VV.beginKeywords, delete VV.beginKeywords, void 0 === VV.relevance && (VV.relevance = 0))
    }

    function PV(VV, GV) {
      Array.isArray(VV.illegal) && (VV.illegal = RV(...VV.illegal))
    }

    function HV(VV, GV) {
      if (VV.match) {
        if (VV.EX || VV.end) throw new Error("begin & end are not supported with match");
        VV.EX = VV.match, delete VV.match
      }
    }

    function nV(VV, GV) {
      void 0 === VV.relevance && (VV.relevance = 1)
    }
    const xV = (VV, GV) => {
        if (!VV.beforeMatch) return;
        if (VV.starts) throw new Error("beforeMatch cannot be used with starts");
        const FV = Object.assign({}, VV);
        Object.keys(VV).forEach((GV => {
          delete VV[GV]
        })), VV.keywords = FV.keywords, VV.EX = jV(FV.beforeMatch, XV(FV.EX)), VV.starts = {
          relevance: 0,
          contains: [Object.assign(FV, {
            endsParent: !0
          })]
        }, VV.relevance = 0, delete FV.beforeMatch
      },
      sV = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function NV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const kV = Object.create(null);
      return "string" === typeof VV ? iV(FV, VV.split(" ")) : Array.isArray(VV) ? iV(FV, VV) : Object.keys(VV).forEach((function(FV) {
        Object.assign(kV, NV(VV[FV], GV, FV))
      })), kV;

      function iV(VV, FV) {
        GV && (FV = FV.map((VV => VV.toLowerCase()))), FV.forEach((function(GV) {
          const FV = GV.split("|");
          kV[FV[0]] = [VV, zV(FV[0], FV[1])]
        }))
      }
    }

    function zV(VV, GV) {
      return GV ? Number(GV) : function(VV) {
        return sV.includes(VV.toLowerCase())
      }(VV) ? 0 : 1
    }
    const bV = {},
      hV = VV => {
        console.error(VV)
      },
      QV = function(VV) {
        for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
        console.log(`WARN: ${VV}`, ...FV)
      },
      VG = (VV, GV) => {
        bV[`${VV}/${GV}`] || (console.log(`Deprecated as of ${VV}. ${GV}`), bV[`${VV}/${GV}`] = !0)
      },
      GG = new Error;

    function FG(VV, GV, FV) {
      let {
        key: kV
      } = FV, iV = 0;
      const lV = VV[kV],
        fV = {},
        KV = {};
      for (let yV = 1; yV <= GV.length; yV++) KV[yV + iV] = lV[yV], fV[yV + iV] = !0, iV += eV(GV[yV - 1]);
      VV[kV] = KV, VV[kV]._emit = fV, VV[kV]._multi = !0
    }

    function kG(VV) {
      ! function(VV) {
        VV.scope && "object" === typeof VV.scope && null !== VV.scope && (VV.beginScope = VV.scope, delete VV.scope)
      }(VV), "string" === typeof VV.beginScope && (VV.beginScope = {
          _wrap: VV.beginScope
        }), "string" === typeof VV.endScope && (VV.endScope = {
          _wrap: VV.endScope
        }),
        function(VV) {
          if (Array.isArray(VV.EX)) {
            if (VV.skip || VV.excludeBegin || VV.returnBegin) throw hV("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), GG;
            if ("object" !== typeof VV.beginScope || null === VV.beginScope) throw hV("beginScope must be object"), GG;
            FG(VV, VV.EX, {
              key: "beginScope"
            }), VV.EX = YV(VV.EX, {
              joinWith: ""
            })
          }
        }(VV),
        function(VV) {
          if (Array.isArray(VV.end)) {
            if (VV.skip || VV.excludeEnd || VV.returnEnd) throw hV("skip, excludeEnd, returnEnd not compatible with endScope: {}"), GG;
            if ("object" !== typeof VV.endScope || null === VV.endScope) throw hV("endScope must be object"), GG;
            FG(VV, VV.end, {
              key: "endScope"
            }), VV.end = YV(VV.end, {
              joinWith: ""
            })
          }
        }(VV)
    }

    function iG(VV) {
      function GV(GV, FV) {
        return new RegExp(dV(GV), "m" + (VV.case_insensitive ? "i" : "") + (VV.unicodeRegex ? "u" : "") + (FV ? "g" : ""))
      }
      class FV {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(VV, GV) {
          GV.position = this.position++, this.matchIndexes[this.matchAt] = GV, this.regexes.push([GV, VV]), this.matchAt += eV(VV) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const VV = this.regexes.map((VV => VV[1]));
          this.matcherRe = GV(YV(VV, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(VV) {
          this.matcherRe.lastIndex = this.lastIndex;
          const GV = this.matcherRe.exec(VV);
          if (!GV) return null;
          const FV = GV.findIndex(((VV, GV) => GV > 0 && void 0 !== VV)),
            kV = this.matchIndexes[FV];
          return GV.splice(0, FV), Object.assign(GV, kV)
        }
      }
      class kV {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(VV) {
          if (this.multiRegexes[VV]) return this.multiRegexes[VV];
          const GV = new FV;
          return this.rules.slice(VV).forEach((VV => {
            let [FV, kV] = VV;
            return GV.addRule(FV, kV)
          })), GV.compile(), this.multiRegexes[VV] = GV, GV
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(VV, GV) {
          this.rules.push([VV, GV]), "EX" === GV.type && this.count++
        }
        exec(VV) {
          const GV = this.getMatcher(this.regexIndex);
          GV.lastIndex = this.lastIndex;
          let FV = GV.exec(VV);
          if (this.resumingScanAtSamePosition())
            if (FV && FV.index === this.lastIndex);
            else {
              const GV = this.getMatcher(0);
              GV.lastIndex = this.lastIndex + 1, FV = GV.exec(VV)
            } return FV && (this.regexIndex += FV.position + 1, this.regexIndex === this.count && this.considerAll()), FV
        }
      }
      if (VV.compilerExtensions || (VV.compilerExtensions = []), VV.contains && VV.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return VV.classNameAliases = iV(VV.classNameAliases || {}),
        function FV(lV, fV) {
          const KV = lV;
          if (lV.isCompiled) return KV;
          [vV, HV, kG, xV].forEach((VV => VV(lV, fV))), VV.compilerExtensions.forEach((VV => VV(lV, fV))), lV.__beforeBegin = null, [SV, PV, nV].forEach((VV => VV(lV, fV))), lV.isCompiled = !0;
          let yV = null;
          return "object" === typeof lV.keywords && lV.keywords.$pattern && (lV.keywords = Object.assign({}, lV.keywords), yV = lV.keywords.$pattern, delete lV.keywords.$pattern), yV = yV || /\w+/, lV.keywords && (lV.keywords = NV(lV.keywords, VV.case_insensitive)), KV.keywordPatternRe = GV(yV, !0), fV && (lV.EX || (lV.EX = /\B|\b/), KV.beginRe = GV(KV.EX), lV.end || lV.endsWithParent || (lV.end = /\B|\b/), lV.end && (KV.endRe = GV(KV.end)), KV.terminatorEnd = dV(KV.end) || "", lV.endsWithParent && fV.terminatorEnd && (KV.terminatorEnd += (lV.end ? "|" : "") + fV.terminatorEnd)), lV.illegal && (KV.illegalRe = GV(lV.illegal)), lV.contains || (lV.contains = []), lV.contains = [].concat(...lV.contains.map((function(VV) {
            return function(VV) {
              VV.variants && !VV.cachedVariants && (VV.cachedVariants = VV.variants.map((function(GV) {
                return iV(VV, {
                  variants: null
                }, GV)
              })));
              if (VV.cachedVariants) return VV.cachedVariants;
              if (lG(VV)) return iV(VV, {
                starts: VV.starts ? iV(VV.starts) : null
              });
              if (Object.isFrozen(VV)) return iV(VV);
              return VV
            }("self" === VV ? lV : VV)
          }))), lV.contains.forEach((function(VV) {
            FV(VV, KV)
          })), lV.starts && FV(lV.starts, fV), KV.matcher = function(VV) {
            const GV = new kV;
            return VV.contains.forEach((VV => GV.addRule(VV.EX, {
              rule: VV,
              type: "EX"
            }))), VV.terminatorEnd && GV.addRule(VV.terminatorEnd, {
              type: "end"
            }), VV.illegal && GV.addRule(VV.illegal, {
              type: "illegal"
            }), GV
          }(KV), KV
        }(VV)
    }

    function lG(VV) {
      return !!VV && (VV.endsWithParent || lG(VV.starts))
    }
    class fG extends Error {
      constructor(VV, GV) {
        super(VV), this.name = "HTMLInjectionError", this.html = GV
      }
    }
    const KG = kV,
      yG = iV,
      IG = Symbol("nomatch"),
      dG = function(VV) {
        const kV = Object.create(null),
          iV = Object.create(null),
          lV = [];
        let fV = !0;
        const KV = "Could not find the language '{}', did you forget to load/include a language module?",
          yV = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let dV = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: IV
        };

        function eV(VV) {
          return dV.noHighlightRe.test(VV)
        }

        function gV(VV, GV, FV) {
          let kV = "",
            iV = "";
          "object" === typeof GV ? (kV = VV, FV = GV.ignoreIllegals, iV = GV.language) : (VG("10.7.0", "highlight(lang, code, ...args) has been deprecated."), VG("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), iV = VV, kV = GV), void 0 === FV && (FV = !0);
          const lV = {
            code: kV,
            language: iV
          };
          cV("before:highlight", lV);
          const fV = lV.result ? lV.result : YV(lV.language, lV.code, FV);
          return fV.code = lV.code, cV("after:highlight", fV), fV
        }

        function YV(VV, GV, iV, lV) {
          const yV = Object.create(null);

          function IV() {
            if (!cV.keywords) return void aV.addText(BV);
            let VV = 0;
            cV.keywordPatternRe.lastIndex = 0;
            let GV = cV.keywordPatternRe.exec(BV),
              FV = "";
            for (; GV;) {
              FV += BV.substring(VV, GV.index);
              const iV = tV.case_insensitive ? GV[0].toLowerCase() : GV[0],
                lV = (kV = iV, cV.keywords[kV]);
              if (lV) {
                const [VV, kV] = lV;
                if (aV.addText(FV), FV = "", yV[iV] = (yV[iV] || 0) + 1, yV[iV] <= 7 && (mV += kV), VV.startsWith("_")) FV += GV[0];
                else {
                  const FV = tV.classNameAliases[VV] || VV;
                  MV(GV[0], FV)
                }
              } else FV += GV[0];
              VV = cV.keywordPatternRe.lastIndex, GV = cV.keywordPatternRe.exec(BV)
            }
            var kV;
            FV += BV.substring(VV), aV.addText(FV)
          }

          function XV() {
            null != cV.subLanguage ? function() {
              if ("" === BV) return;
              let VV = null;
              if ("string" === typeof cV.subLanguage) {
                if (!kV[cV.subLanguage]) return void aV.addText(BV);
                VV = YV(cV.subLanguage, BV, !0, pV[cV.subLanguage]), pV[cV.subLanguage] = VV._top
              } else VV = wV(BV, cV.subLanguage.length ? cV.subLanguage : null);
              cV.relevance > 0 && (mV += VV.relevance), aV.__addSublanguage(VV._emitter, VV.language)
            }() : IV(), BV = ""
          }

          function MV(VV, GV) {
            "" !== VV && (aV.startScope(GV), aV.addText(VV), aV.endScope())
          }

          function LV(VV, GV) {
            let FV = 1;
            const kV = GV.length - 1;
            for (; FV <= kV;) {
              if (!VV._emit[FV]) {
                FV++;
                continue
              }
              const kV = tV.classNameAliases[VV[FV]] || VV[FV],
                iV = GV[FV];
              kV ? MV(iV, kV) : (BV = iV, IV(), BV = ""), FV++
            }
          }

          function jV(VV, GV) {
            return VV.scope && "string" === typeof VV.scope && aV.openNode(tV.classNameAliases[VV.scope] || VV.scope), VV.beginScope && (VV.beginScope._wrap ? (MV(BV, tV.classNameAliases[VV.beginScope._wrap] || VV.beginScope._wrap), BV = "") : VV.beginScope._multi && (LV(VV.beginScope, GV), BV = "")), cV = Object.create(VV, {
              parent: {
                value: cV
              }
            }), cV
          }

          function RV(VV, GV, kV) {
            let iV = function(VV, GV) {
              const FV = VV && VV.exec(GV);
              return FV && 0 === FV.index
            }(VV.endRe, kV);
            if (iV) {
              if (VV["on:end"]) {
                const kV = new FV(VV);
                VV["on:end"](GV, kV), kV.isMatchIgnored && (iV = !1)
              }
              if (iV) {
                for (; VV.endsParent && VV.parent;) VV = VV.parent;
                return VV
              }
            }
            if (VV.endsWithParent) return RV(VV.parent, GV, kV)
          }

          function eV(VV) {
            return 0 === cV.matcher.regexIndex ? (BV += VV[0], 1) : (UV = !0, 0)
          }

          function gV(VV) {
            const FV = VV[0],
              kV = GV.substring(VV.index),
              iV = RV(cV, VV, kV);
            if (!iV) return IG;
            const lV = cV;
            cV.endScope && cV.endScope._wrap ? (XV(), MV(FV, cV.endScope._wrap)) : cV.endScope && cV.endScope._multi ? (XV(), LV(cV.endScope, VV)) : lV.skip ? BV += FV : (lV.returnEnd || lV.excludeEnd || (BV += FV), XV(), lV.excludeEnd && (BV = FV));
            do {
              cV.scope && aV.closeNode(), cV.skip || cV.subLanguage || (mV += cV.relevance), cV = cV.parent
            } while (cV !== iV.parent);
            return iV.starts && jV(iV.starts, VV), lV.returnEnd ? 0 : FV.length
          }
          let oV = {};

          function OV(kV, lV) {
            const KV = lV && lV[0];
            if (BV += kV, null == KV) return XV(), 0;
            if ("EX" === oV.type && "end" === lV.type && oV.index === lV.index && "" === KV) {
              if (BV += GV.slice(lV.index, lV.index + 1), !fV) {
                const GV = new Error(`0 width match regex (${VV})`);
                throw GV.languageName = VV, GV.badRule = oV.rule, GV
              }
              return 1
            }
            if (oV = lV, "EX" === lV.type) return function(VV) {
              const GV = VV[0],
                kV = VV.rule,
                iV = new FV(kV),
                lV = [kV.__beforeBegin, kV["on:begin"]];
              for (const FV of lV)
                if (FV && (FV(VV, iV), iV.isMatchIgnored)) return eV(GV);
              return kV.skip ? BV += GV : (kV.excludeBegin && (BV += GV), XV(), kV.returnBegin || kV.excludeBegin || (BV = GV)), jV(kV, VV), kV.returnBegin ? 0 : GV.length
            }(lV);
            if ("illegal" === lV.type && !iV) {
              const VV = new Error('Illegal lexeme "' + KV + '" for mode "' + (cV.scope || "<unnamed>") + '"');
              throw VV.mode = cV, VV
            }
            if ("end" === lV.type) {
              const VV = gV(lV);
              if (VV !== IG) return VV
            }
            if ("illegal" === lV.type && "" === KV) return BV += "\n", 1;
            if (CV > 1e5 && CV > 3 * lV.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return BV += KV, KV.length
          }
          const tV = qV(VV);
          if (!tV) throw hV(KV.replace("{}", VV)), new Error('Unknown language: "' + VV + '"');
          const AV = iG(tV);
          let TV = "",
            cV = lV || AV;
          const pV = {},
            aV = new dV.__emitter(dV);
          ! function() {
            const VV = [];
            for (let GV = cV; GV !== tV; GV = GV.parent) GV.scope && VV.unshift(GV.scope);
            VV.forEach((VV => aV.openNode(VV)))
          }();
          let BV = "",
            mV = 0,
            DV = 0,
            CV = 0,
            UV = !1;
          try {
            if (tV.__emitTokens) tV.__emitTokens(GV, aV);
            else {
              for (cV.matcher.considerAll();;) {
                CV++, UV ? UV = !1 : cV.matcher.considerAll(), cV.matcher.lastIndex = DV;
                const VV = cV.matcher.exec(GV);
                if (!VV) break;
                const FV = OV(GV.substring(DV, VV.index), VV);
                DV = VV.index + FV
              }
              OV(GV.substring(DV))
            }
            return aV.finalize(), TV = aV.toHTML(), {
              language: VV,
              value: TV,
              relevance: mV,
              illegal: !1,
              _emitter: aV,
              _top: cV
            }
          } catch (JV) {
            if (JV.message && JV.message.includes("Illegal")) return {
              language: VV,
              value: KG(GV),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: JV.message,
                index: DV,
                context: GV.slice(DV - 100, DV + 100),
                mode: JV.mode,
                resultSoFar: TV
              },
              _emitter: aV
            };
            if (fV) return {
              language: VV,
              value: KG(GV),
              illegal: !1,
              relevance: 0,
              errorRaised: JV,
              _emitter: aV,
              _top: cV
            };
            throw JV
          }
        }

        function wV(VV, GV) {
          GV = GV || dV.languages || Object.keys(kV);
          const FV = function(VV) {
              const GV = {
                value: KG(VV),
                illegal: !1,
                relevance: 0,
                _top: yV,
                _emitter: new dV.__emitter(dV)
              };
              return GV._emitter.addText(VV), GV
            }(VV),
            iV = GV.filter(qV).filter(TV).map((GV => YV(GV, VV, !1)));
          iV.unshift(FV);
          const lV = iV.sort(((VV, GV) => {
              if (VV.relevance !== GV.relevance) return GV.relevance - VV.relevance;
              if (VV.language && GV.language) {
                if (qV(VV.language).supersetOf === GV.language) return 1;
                if (qV(GV.language).supersetOf === VV.language) return -1
              }
              return 0
            })),
            [fV, KV] = lV,
            IV = fV;
          return IV.secondBest = KV, IV
        }

        function oV(VV) {
          let GV = null;
          const FV = function(VV) {
            let GV = VV.className + " ";
            GV += VV.parentNode ? VV.parentNode.className : "";
            const FV = dV.languageDetectRe.exec(GV);
            if (FV) {
              const GV = qV(FV[1]);
              return GV || (QV(KV.replace("{}", FV[1])), QV("Falling back to no-highlight mode for this block.", VV)), GV ? FV[1] : "no-highlight"
            }
            return GV.split(/\s+/).find((VV => eV(VV) || qV(VV)))
          }(VV);
          if (eV(FV)) return;
          if (cV("before:highlightElement", {
              el: VV,
              language: FV
            }), VV.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", VV);
          if (VV.children.length > 0 && (dV.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(VV)), dV.throwUnescapedHTML)) {
            throw new fG("One of your code blocks includes unescaped HTML.", VV.innerHTML)
          }
          GV = VV;
          const kV = GV.textContent,
            lV = FV ? gV(kV, {
              language: FV,
              ignoreIllegals: !0
            }) : wV(kV);
          VV.innerHTML = lV.value, VV.dataset.highlighted = "yes",
            function(VV, GV, FV) {
              const kV = GV && iV[GV] || FV;
              VV.classList.add("hljs"), VV.classList.add(`language-${kV}`)
            }(VV, FV, lV.language), VV.result = {
              language: lV.language,
              re: lV.relevance,
              relevance: lV.relevance
            }, lV.secondBest && (VV.secondBest = {
              language: lV.secondBest.language,
              relevance: lV.secondBest.relevance
            }), cV("after:highlightElement", {
              el: VV,
              result: lV,
              text: kV
            })
        }
        let OV = !1;

        function tV() {
          if ("loading" === document.readyState) return OV || window.addEventListener("DOMContentLoaded", (function() {
            tV()
          }), !1), void(OV = !0);
          document.querySelectorAll(dV.cssSelector).forEach(oV)
        }

        function qV(VV) {
          return VV = (VV || "").toLowerCase(), kV[VV] || kV[iV[VV]]
        }

        function AV(VV, GV) {
          let {
            languageName: FV
          } = GV;
          "string" === typeof VV && (VV = [VV]), VV.forEach((VV => {
            iV[VV.toLowerCase()] = FV
          }))
        }

        function TV(VV) {
          const GV = qV(VV);
          return GV && !GV.disableAutodetect
        }

        function cV(VV, GV) {
          const FV = VV;
          lV.forEach((function(VV) {
            VV[FV] && VV[FV](GV)
          }))
        }
        Object.assign(VV, {
          highlight: gV,
          highlightAuto: wV,
          highlightAll: tV,
          highlightElement: oV,
          highlightBlock: function(VV) {
            return VG("10.7.0", "highlightBlock will be removed entirely in v12.0"), VG("10.7.0", "Please use highlightElement now."), oV(VV)
          },
          configure: function(VV) {
            dV = yG(dV, VV)
          },
          initHighlighting: () => {
            tV(), VG("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            tV(), VG("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(GV, FV) {
            let iV = null;
            try {
              iV = FV(VV)
            } catch (lV) {
              if (hV("Language definition for '{}' could not be registered.".replace("{}", GV)), !fV) throw lV;
              hV(lV), iV = yV
            }
            iV.name || (iV.name = GV), kV[GV] = iV, iV.rawDefinition = FV.bind(null, VV), iV.aliases && AV(iV.aliases, {
              languageName: GV
            })
          },
          unregisterLanguage: function(VV) {
            delete kV[VV];
            for (const GV of Object.keys(iV)) iV[GV] === VV && delete iV[GV]
          },
          listLanguages: function() {
            return Object.keys(kV)
          },
          getLanguage: qV,
          registerAliases: AV,
          autoDetection: TV,
          inherit: yG,
          addPlugin: function(VV) {
            ! function(VV) {
              VV["before:highlightBlock"] && !VV["before:highlightElement"] && (VV["before:highlightElement"] = GV => {
                VV["before:highlightBlock"](Object.assign({
                  block: GV.el
                }, GV))
              }), VV["after:highlightBlock"] && !VV["after:highlightElement"] && (VV["after:highlightElement"] = GV => {
                VV["after:highlightBlock"](Object.assign({
                  block: GV.el
                }, GV))
              })
            }(VV), lV.push(VV)
          },
          removePlugin: function(VV) {
            const GV = lV.indexOf(VV); - 1 !== GV && lV.splice(GV, 1)
          }
        }), VV.debugMode = function() {
          fV = !1
        }, VV.safeMode = function() {
          fV = !0
        }, VV.versionString = "11.11.1", VV.regex = {
          concat: jV,
          lookahead: XV,
          either: RV,
          optional: LV,
          anyNumberOfTimes: MV
        };
        for (const FV in ZV) "object" === typeof ZV[FV] && GV(ZV[FV]);
        return Object.assign(VV, ZV), VV
      },
      XG = dG({});
    XG.newInstance = () => dG({}), VV.exports = XG, XG.HighlightJS = XG, XG.default = XG
  },
  7763: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = FV(7767)
  },
  7769: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV
    });
    const kV = "[A-Za-z$_][0-9A-Za-z$_]*",
      iV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      lV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      fV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      yV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      IV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      dV = [].concat(yV, fV, KV);

    function XV(VV) {
      const GV = VV.regex,
        FV = kV,
        XV = "<>",
        MV = "</>",
        LV = {
          EX: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (VV, GV) => {
            const FV = VV[0].length + VV.index,
              kV = VV.input[FV];
            if ("<" === kV || "," === kV) return void GV.ignoreMatch();
            let iV;
            ">" === kV && (((VV, GV) => {
              let {
                after: FV
              } = GV;
              const kV = "</" + VV[0].slice(1);
              return -1 !== VV.input.indexOf(kV, FV)
            })(VV, {
              after: FV
            }) || GV.ignoreMatch());
            const lV = VV.input.substring(FV);
            ((iV = lV.match(/^\s*=/)) || (iV = lV.match(/^\s+extends\s+/)) && 0 === iV.index) && GV.ignoreMatch()
          }
        },
        jV = {
          $pattern: kV,
          keyword: iV,
          literal: lV,
          built_in: dV,
          "variable.language": IV
        },
        RV = "[0-9](_?[0-9])*",
        eV = `\\.(${RV})`,
        gV = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        YV = {
          className: "number",
          variants: [{
            EX: `(\\b(${gV})((${eV})|\\.)?|(${eV}))[eE][+-]?(${RV})\\b`
          }, {
            EX: `\\b(${gV})\\b((${eV})\\b|\\.)?|(${eV})\\b`
          }, {
            EX: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            EX: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            EX: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            EX: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            EX: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wV = {
          className: "subst",
          EX: "\\$\\{",
          end: "\\}",
          keywords: jV,
          contains: []
        },
        oV = {
          EX: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "xml"
          }
        },
        OV = {
          EX: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "css"
          }
        },
        tV = {
          EX: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "graphql"
          }
        },
        qV = {
          className: "string",
          EX: "`",
          end: "`",
          contains: [VV.BACKSLASH_ESCAPE, wV]
        },
        AV = {
          className: "comment",
          variants: [VV.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              EX: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                EX: "@[A-Za-z]+"
              }, {
                className: "type",
                EX: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                EX: FV + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                EX: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), VV.C_BLOCK_COMMENT_MODE, VV.C_LINE_COMMENT_MODE]
        },
        TV = [VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, oV, OV, tV, qV, {
          match: /\$\d+/
        }, YV];
      wV.contains = TV.concat({
        EX: /\{/,
        end: /\}/,
        keywords: jV,
        contains: ["self"].concat(TV)
      });
      const cV = [].concat(AV, wV.contains),
        pV = cV.concat([{
          EX: /(\s*)\(/,
          end: /\)/,
          keywords: jV,
          contains: ["self"].concat(cV)
        }]),
        aV = {
          className: "params",
          EX: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: jV,
          contains: pV
        },
        BV = {
          variants: [{
            match: [/class/, /\s+/, FV, /\s+/, /extends/, /\s+/, GV.concat(FV, "(", GV.concat(/\./, FV), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FV],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        mV = {
          relevance: 0,
          match: GV.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...fV, ...KV]
          }
        },
        DV = {
          variants: [{
            match: [/function/, /\s+/, FV, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [aV],
          illegal: /%/
        };
      const CV = {
        match: GV.concat(/\b/, (UV = [...yV, "super", "import"].map((VV => `${VV}\\s*\\(`)), GV.concat("(?!", UV.join("|"), ")")), FV, GV.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var UV;
      const JV = {
          EX: GV.concat(/\./, GV.lookahead(GV.concat(FV, /(?![0-9A-Za-z$_(])/))),
          end: FV,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        EV = {
          match: [/get|set/, /\s+/, FV, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            EX: /\(\)/
          }, aV]
        },
        uV = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + VV.UNDERSCORE_IDENT_RE + ")\\s*=>",
        rV = {
          match: [/const|var|let/, /\s+/, FV, /\s*/, /=\s*/, /(async\s*)?/, GV.lookahead(uV)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [aV]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: jV,
        exports: {
          PARAMS_CONTAINS: pV,
          CLASS_REFERENCE: mV
        },
        illegal: /#(?![$_A-z])/,
        contains: [VV.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          EX: /^\s*['"]use (strict|asm)['"]/
        }, VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, oV, OV, tV, qV, AV, {
          match: /\$\d+/
        }, YV, mV, {
          scope: "attr",
          match: FV + GV.lookahead(":"),
          relevance: 0
        }, rV, {
          EX: "(" + VV.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [AV, VV.REGEXP_MODE, {
            className: "function",
            EX: uV,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                EX: VV.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                EX: /\(\s*\)/,
                skip: !0
              }, {
                EX: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: jV,
                contains: pV
              }]
            }]
          }, {
            EX: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              EX: XV,
              end: MV
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              EX: LV.EX,
              "on:begin": LV.isTrulyOpeningTag,
              end: LV.end
            }],
            subLanguage: "xml",
            contains: [{
              EX: LV.EX,
              end: LV.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, DV, {
          beginKeywords: "while if switch catch for"
        }, {
          EX: "\\b(?!function)" + VV.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [aV, VV.inherit(VV.TITLE_MODE, {
            EX: FV,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, JV, {
          match: "\\$" + FV,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [aV]
        }, CV, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, BV, EV, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7775: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV
    });
    const kV = "[A-Za-z$_][0-9A-Za-z$_]*",
      iV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      lV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      fV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      KV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      yV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      IV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      dV = [].concat(yV, fV, KV);

    function XV(VV) {
      const GV = VV.regex,
        FV = kV,
        XV = "<>",
        MV = "</>",
        LV = {
          EX: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (VV, GV) => {
            const FV = VV[0].length + VV.index,
              kV = VV.input[FV];
            if ("<" === kV || "," === kV) return void GV.ignoreMatch();
            let iV;
            ">" === kV && (((VV, GV) => {
              let {
                after: FV
              } = GV;
              const kV = "</" + VV[0].slice(1);
              return -1 !== VV.input.indexOf(kV, FV)
            })(VV, {
              after: FV
            }) || GV.ignoreMatch());
            const lV = VV.input.substring(FV);
            ((iV = lV.match(/^\s*=/)) || (iV = lV.match(/^\s+extends\s+/)) && 0 === iV.index) && GV.ignoreMatch()
          }
        },
        jV = {
          $pattern: kV,
          keyword: iV,
          literal: lV,
          built_in: dV,
          "variable.language": IV
        },
        RV = "[0-9](_?[0-9])*",
        eV = `\\.(${RV})`,
        gV = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        YV = {
          className: "number",
          variants: [{
            EX: `(\\b(${gV})((${eV})|\\.)?|(${eV}))[eE][+-]?(${RV})\\b`
          }, {
            EX: `\\b(${gV})\\b((${eV})\\b|\\.)?|(${eV})\\b`
          }, {
            EX: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            EX: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            EX: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            EX: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            EX: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        wV = {
          className: "subst",
          EX: "\\$\\{",
          end: "\\}",
          keywords: jV,
          contains: []
        },
        oV = {
          EX: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "xml"
          }
        },
        OV = {
          EX: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "css"
          }
        },
        tV = {
          EX: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [VV.BACKSLASH_ESCAPE, wV],
            subLanguage: "graphql"
          }
        },
        qV = {
          className: "string",
          EX: "`",
          end: "`",
          contains: [VV.BACKSLASH_ESCAPE, wV]
        },
        AV = {
          className: "comment",
          variants: [VV.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              EX: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                EX: "@[A-Za-z]+"
              }, {
                className: "type",
                EX: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                EX: FV + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                EX: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), VV.C_BLOCK_COMMENT_MODE, VV.C_LINE_COMMENT_MODE]
        },
        TV = [VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, oV, OV, tV, qV, {
          match: /\$\d+/
        }, YV];
      wV.contains = TV.concat({
        EX: /\{/,
        end: /\}/,
        keywords: jV,
        contains: ["self"].concat(TV)
      });
      const cV = [].concat(AV, wV.contains),
        pV = cV.concat([{
          EX: /(\s*)\(/,
          end: /\)/,
          keywords: jV,
          contains: ["self"].concat(cV)
        }]),
        aV = {
          className: "params",
          EX: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: jV,
          contains: pV
        },
        BV = {
          variants: [{
            match: [/class/, /\s+/, FV, /\s+/, /extends/, /\s+/, GV.concat(FV, "(", GV.concat(/\./, FV), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, FV],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        mV = {
          relevance: 0,
          match: GV.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...fV, ...KV]
          }
        },
        DV = {
          variants: [{
            match: [/function/, /\s+/, FV, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [aV],
          illegal: /%/
        };
      const CV = {
        match: GV.concat(/\b/, (UV = [...yV, "super", "import"].map((VV => `${VV}\\s*\\(`)), GV.concat("(?!", UV.join("|"), ")")), FV, GV.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var UV;
      const JV = {
          EX: GV.concat(/\./, GV.lookahead(GV.concat(FV, /(?![0-9A-Za-z$_(])/))),
          end: FV,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        EV = {
          match: [/get|set/, /\s+/, FV, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            EX: /\(\)/
          }, aV]
        },
        uV = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + VV.UNDERSCORE_IDENT_RE + ")\\s*=>",
        rV = {
          match: [/const|var|let/, /\s+/, FV, /\s*/, /=\s*/, /(async\s*)?/, GV.lookahead(uV)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [aV]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: jV,
        exports: {
          PARAMS_CONTAINS: pV,
          CLASS_REFERENCE: mV
        },
        illegal: /#(?![$_A-z])/,
        contains: [VV.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          EX: /^\s*['"]use (strict|asm)['"]/
        }, VV.APOS_STRING_MODE, VV.QUOTE_STRING_MODE, oV, OV, tV, qV, AV, {
          match: /\$\d+/
        }, YV, mV, {
          scope: "attr",
          match: FV + GV.lookahead(":"),
          relevance: 0
        }, rV, {
          EX: "(" + VV.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [AV, VV.REGEXP_MODE, {
            className: "function",
            EX: uV,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                EX: VV.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                EX: /\(\s*\)/,
                skip: !0
              }, {
                EX: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: jV,
                contains: pV
              }]
            }]
          }, {
            EX: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              EX: XV,
              end: MV
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              EX: LV.EX,
              "on:begin": LV.isTrulyOpeningTag,
              end: LV.end
            }],
            subLanguage: "xml",
            contains: [{
              EX: LV.EX,
              end: LV.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, DV, {
          beginKeywords: "while if switch catch for"
        }, {
          EX: "\\b(?!function)" + VV.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [aV, VV.inherit(VV.TITLE_MODE, {
            EX: FV,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, JV, {
          match: "\\$" + FV,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [aV]
        }, CV, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, BV, EV, {
          match: /\$[(.]/
        }]
      }
    }

    function MV(VV) {
      const GV = VV.regex,
        FV = XV(VV),
        fV = kV,
        KV = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        yV = {
          EX: [/namespace/, /\s+/, VV.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        MV = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: KV
          },
          contains: [FV.exports.CLASS_REFERENCE]
        },
        LV = {
          $pattern: kV,
          keyword: iV.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: lV,
          built_in: dV.concat(KV),
          "variable.language": IV
        },
        jV = {
          className: "meta",
          EX: "@" + fV
        },
        RV = (VV, GV, FV) => {
          const kV = VV.contains.findIndex((VV => VV.label === GV));
          if (-1 === kV) throw new Error("can not find mode to replace");
          VV.contains.splice(kV, 1, FV)
        };
      Object.assign(FV.keywords, LV), FV.exports.PARAMS_CONTAINS.push(jV);
      const eV = FV.contains.find((VV => "attr" === VV.scope)),
        gV = Object.assign({}, eV, {
          match: GV.concat(fV, GV.lookahead(/\s*\?:/))
        });
      FV.exports.PARAMS_CONTAINS.push([FV.exports.CLASS_REFERENCE, eV, gV]), FV.contains = FV.contains.concat([jV, yV, MV, gV]), RV(FV, "shebang", VV.SHEBANG()), RV(FV, "use_strict", {
        className: "meta",
        relevance: 10,
        EX: /^\s*['"]use strict['"]/
      });
      return FV.contains.find((VV => "func.def" === VV.label)).relevance = 0, Object.assign(FV, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), FV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);