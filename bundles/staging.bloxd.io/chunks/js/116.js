export const id = 116;
export const ids = [116];
export const modules = {
  8473: DD => {
    function ED(DD) {
      return DD instanceof Map ? DD.clear = DD.delete = DD.set = function() {
        throw new Error("map is read-only")
      } : DD instanceof Set && (DD.add = DD.clear = DD.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(DD), Object.getOwnPropertyNames(DD).forEach((aD => {
        const cD = DD[aD],
          mD = typeof cD;
        "object" !== mD && "function" !== mD || Object.isFrozen(cD) || ED(cD)
      })), DD
    }
    class aD {
      constructor(DD) {
        void 0 === DD.data && (DD.data = {}), this.data = DD.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function cD(DD) {
      return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function mD(DD) {
      const ED = Object.create(null);
      for (const kD in DD) ED[kD] = DD[kD];
      for (var aD = arguments.length, cD = new Array(aD > 1 ? aD - 1 : 0), mD = 1; mD < aD; mD++) cD[mD - 1] = arguments[mD];
      return cD.forEach((function(DD) {
        for (const aD in DD) ED[aD] = DD[aD]
      })), ED
    }
    const kD = DD => !!DD.scope;
    class TD {
      constructor(DD, ED) {
        this.buffer = "", this.classPrefix = ED.classPrefix, DD.walk(this)
      }
      addText(DD) {
        this.buffer += cD(DD)
      }
      openNode(DD) {
        if (!kD(DD)) return;
        const ED = ((DD, ED) => {
          let {
            prefix: aD
          } = ED;
          if (DD.startsWith("language:")) return DD.replace("language:", "language-");
          if (DD.includes(".")) {
            const ED = DD.split(".");
            return [`${aD}${ED.shift()}`, ...ED.map(((DD, ED) => `${DD}${"_".repeat(ED+1)}`))].join(" ")
          }
          return `${aD}${DD}`
        })(DD.scope, {
          prefix: this.classPrefix
        });
        this.span(ED)
      }
      closeNode(DD) {
        kD(DD) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(DD) {
        this.buffer += `<span class="${DD}">`
      }
    }
    const vD = function() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ED = {
        children: []
      };
      return Object.assign(ED, DD), ED
    };
    class nD {
      constructor() {
        this.rootNode = vD(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(DD) {
        this.top.children.push(DD)
      }
      openNode(DD) {
        const ED = vD({
          scope: DD
        });
        this.add(ED), this.stack.push(ED)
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
      walk(DD) {
        return this.constructor._walk(DD, this.rootNode)
      }
      static _walk(DD, ED) {
        return "string" === typeof ED ? DD.addText(ED) : ED.children && (DD.openNode(ED), ED.children.forEach((ED => this._walk(DD, ED))), DD.closeNode(ED)), DD
      }
      static _collapse(DD) {
        "string" !== typeof DD && DD.children && (DD.children.every((DD => "string" === typeof DD)) ? DD.children = [DD.children.join("")] : DD.children.forEach((DD => {
          nD._collapse(DD)
        })))
      }
    }
    class sD extends nD {
      constructor(DD) {
        super(), this.options = DD
      }
      addText(DD) {
        "" !== DD && this.add(DD)
      }
      startScope(DD) {
        this.openNode(DD)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(DD, ED) {
        const aD = DD.root;
        ED && (aD.scope = `language:${ED}`), this.add(aD)
      }
      toHTML() {
        return new TD(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function ID(DD) {
      return DD ? "string" === typeof DD ? DD : DD.source : null
    }

    function uD(DD) {
      return CD("(?=", DD, ")")
    }

    function yD(DD) {
      return CD("(?:", DD, ")*")
    }

    function SD(DD) {
      return CD("(?:", DD, ")?")
    }

    function CD() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      return ED.map((DD => ID(DD))).join("")
    }

    function FD() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      const cD = function(DD) {
        const ED = DD[DD.length - 1];
        return "object" === typeof ED && ED.constructor === Object ? (DD.splice(DD.length - 1, 1), ED) : {}
      }(ED);
      return "(" + (cD.capture ? "" : "?:") + ED.map((DD => ID(DD))).join("|") + ")"
    }

    function jD(DD) {
      return new RegExp(DD.toString() + "|").exec("").length - 1
    }
    const VD = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function eD(DD, ED) {
      let {
        joinWith: aD
      } = ED, cD = 0;
      return DD.map((DD => {
        cD += 1;
        const ED = cD;
        let aD = ID(DD),
          mD = "";
        for (; aD.length > 0;) {
          const DD = VD.exec(aD);
          if (!DD) {
            mD += aD;
            break
          }
          mD += aD.substring(0, DD.index), aD = aD.substring(DD.index + DD[0].length), "\\" === DD[0][0] && DD[1] ? mD += "\\" + String(Number(DD[1]) + ED) : (mD += DD[0], "(" === DD[0] && cD++)
        }
        return mD
      })).map((DD => `(${DD})`)).join(aD)
    }
    const bD = "[a-zA-Z]\\w*",
      WD = "[a-zA-Z_]\\w*",
      wD = "\\b\\d+(\\.\\d+)?",
      MD = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      AD = "\\b(0b[01]+)",
      PD = {
        Fy: "\\\\[\\s\\S]",
        relevance: 0
      },
      ND = {
        scope: "string",
        Fy: "'",
        end: "'",
        illegal: "\\n",
        contains: [PD]
      },
      GD = {
        scope: "string",
        Fy: '"',
        end: '"',
        illegal: "\\n",
        contains: [PD]
      },
      tD = function(DD, ED) {
        const aD = mD({
          scope: "comment",
          Fy: DD,
          end: ED,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        aD.contains.push({
          scope: "doctag",
          Fy: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const cD = FD("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return aD.contains.push({
          Fy: CD(/[ ]+/, "(", cD, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), aD
      },
      KD = tD("//", "$"),
      HD = tD("/\\*", "\\*/"),
      QD = tD("#", "$"),
      rD = {
        scope: "number",
        Fy: wD,
        relevance: 0
      },
      qD = {
        scope: "number",
        Fy: MD,
        relevance: 0
      },
      BD = {
        scope: "number",
        Fy: AD,
        relevance: 0
      },
      JD = {
        scope: "regexp",
        Fy: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [PD, {
          Fy: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [PD]
        }]
      },
      RD = {
        scope: "title",
        Fy: bD,
        relevance: 0
      },
      XD = {
        scope: "title",
        Fy: WD,
        relevance: 0
      },
      oD = {
        Fy: "\\.\\s*" + WD,
        relevance: 0
      };
    var LD = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ND,
      BACKSLASH_ESCAPE: PD,
      BINARY_NUMBER_MODE: BD,
      BINARY_NUMBER_RE: AD,
      COMMENT: tD,
      C_BLOCK_COMMENT_MODE: HD,
      C_LINE_COMMENT_MODE: KD,
      C_NUMBER_MODE: qD,
      C_NUMBER_RE: MD,
      END_SAME_AS_BEGIN: function(DD) {
        return Object.assign(DD, {
          "on:begin": (DD, ED) => {
            ED.data._beginMatch = DD[1]
          },
          "on:end": (DD, ED) => {
            ED.data._beginMatch !== DD[1] && ED.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: QD,
      IDENT_RE: bD,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: oD,
      NUMBER_MODE: rD,
      NUMBER_RE: wD,
      PHRASAL_WORDS_MODE: {
        Fy: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: GD,
      REGEXP_MODE: JD,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ED = /^#![ ]*\//;
        return DD.binary && (DD.Fy = CD(ED, /.*\b/, DD.binary, /\b.*/)), mD({
          scope: "meta",
          Fy: ED,
          end: /$/,
          relevance: 0,
          "on:begin": (DD, ED) => {
            0 !== DD.index && ED.ignoreMatch()
          }
        }, DD)
      },
      TITLE_MODE: RD,
      UNDERSCORE_IDENT_RE: WD,
      UNDERSCORE_TITLE_MODE: XD
    });

    function xD(DD, ED) {
      "." === DD.input[DD.index - 1] && ED.ignoreMatch()
    }

    function iD(DD, ED) {
      void 0 !== DD.className && (DD.scope = DD.className, delete DD.className)
    }

    function zD(DD, ED) {
      ED && DD.beginKeywords && (DD.Fy = "\\b(" + DD.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", DD.__beforeBegin = xD, DD.keywords = DD.keywords || DD.beginKeywords, delete DD.beginKeywords, void 0 === DD.relevance && (DD.relevance = 0))
    }

    function fD(DD, ED) {
      Array.isArray(DD.illegal) && (DD.illegal = FD(...DD.illegal))
    }

    function lD(DD, ED) {
      if (DD.match) {
        if (DD.Fy || DD.end) throw new Error("begin & end are not supported with match");
        DD.Fy = DD.match, delete DD.match
      }
    }

    function hD(DD, ED) {
      void 0 === DD.relevance && (DD.relevance = 1)
    }
    const YD = (DD, ED) => {
        if (!DD.beforeMatch) return;
        if (DD.starts) throw new Error("beforeMatch cannot be used with starts");
        const aD = Object.assign({}, DD);
        Object.keys(DD).forEach((ED => {
          delete DD[ED]
        })), DD.keywords = aD.keywords, DD.Fy = CD(aD.beforeMatch, uD(aD.Fy)), DD.starts = {
          relevance: 0,
          contains: [Object.assign(aD, {
            endsParent: !0
          })]
        }, DD.relevance = 0, delete aD.beforeMatch
      },
      UD = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function pD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const cD = Object.create(null);
      return "string" === typeof DD ? mD(aD, DD.split(" ")) : Array.isArray(DD) ? mD(aD, DD) : Object.keys(DD).forEach((function(aD) {
        Object.assign(cD, pD(DD[aD], ED, aD))
      })), cD;

      function mD(DD, aD) {
        ED && (aD = aD.map((DD => DD.toLowerCase()))), aD.forEach((function(ED) {
          const aD = ED.split("|");
          cD[aD[0]] = [DD, gD(aD[0], aD[1])]
        }))
      }
    }

    function gD(DD, ED) {
      return ED ? Number(ED) : function(DD) {
        return UD.includes(DD.toLowerCase())
      }(DD) ? 0 : 1
    }
    const ZD = {},
      OD = DD => {
        console.error(DD)
      },
      dD = function(DD) {
        for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
        console.log(`WARN: ${DD}`, ...aD)
      },
      DE = (DD, ED) => {
        ZD[`${DD}/${ED}`] || (console.log(`Deprecated as of ${DD}. ${ED}`), ZD[`${DD}/${ED}`] = !0)
      },
      EE = new Error;

    function aE(DD, ED, aD) {
      let {
        key: cD
      } = aD, mD = 0;
      const kD = DD[cD],
        TD = {},
        vD = {};
      for (let nD = 1; nD <= ED.length; nD++) vD[nD + mD] = kD[nD], TD[nD + mD] = !0, mD += jD(ED[nD - 1]);
      DD[cD] = vD, DD[cD]._emit = TD, DD[cD]._multi = !0
    }

    function cE(DD) {
      ! function(DD) {
        DD.scope && "object" === typeof DD.scope && null !== DD.scope && (DD.beginScope = DD.scope, delete DD.scope)
      }(DD), "string" === typeof DD.beginScope && (DD.beginScope = {
          _wrap: DD.beginScope
        }), "string" === typeof DD.endScope && (DD.endScope = {
          _wrap: DD.endScope
        }),
        function(DD) {
          if (Array.isArray(DD.Fy)) {
            if (DD.skip || DD.excludeBegin || DD.returnBegin) throw OD("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), EE;
            if ("object" !== typeof DD.beginScope || null === DD.beginScope) throw OD("beginScope must be object"), EE;
            aE(DD, DD.Fy, {
              key: "beginScope"
            }), DD.Fy = eD(DD.Fy, {
              joinWith: ""
            })
          }
        }(DD),
        function(DD) {
          if (Array.isArray(DD.end)) {
            if (DD.skip || DD.excludeEnd || DD.returnEnd) throw OD("skip, excludeEnd, returnEnd not compatible with endScope: {}"), EE;
            if ("object" !== typeof DD.endScope || null === DD.endScope) throw OD("endScope must be object"), EE;
            aE(DD, DD.end, {
              key: "endScope"
            }), DD.end = eD(DD.end, {
              joinWith: ""
            })
          }
        }(DD)
    }

    function mE(DD) {
      function ED(ED, aD) {
        return new RegExp(ID(ED), "m" + (DD.case_insensitive ? "i" : "") + (DD.unicodeRegex ? "u" : "") + (aD ? "g" : ""))
      }
      class aD {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(DD, ED) {
          ED.position = this.position++, this.matchIndexes[this.matchAt] = ED, this.regexes.push([ED, DD]), this.matchAt += jD(DD) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const DD = this.regexes.map((DD => DD[1]));
          this.matcherRe = ED(eD(DD, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(DD) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ED = this.matcherRe.exec(DD);
          if (!ED) return null;
          const aD = ED.findIndex(((DD, ED) => ED > 0 && void 0 !== DD)),
            cD = this.matchIndexes[aD];
          return ED.splice(0, aD), Object.assign(ED, cD)
        }
      }
      class cD {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(DD) {
          if (this.multiRegexes[DD]) return this.multiRegexes[DD];
          const ED = new aD;
          return this.rules.slice(DD).forEach((DD => {
            let [aD, cD] = DD;
            return ED.addRule(aD, cD)
          })), ED.compile(), this.multiRegexes[DD] = ED, ED
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(DD, ED) {
          this.rules.push([DD, ED]), "Fy" === ED.type && this.count++
        }
        exec(DD) {
          const ED = this.getMatcher(this.regexIndex);
          ED.lastIndex = this.lastIndex;
          let aD = ED.exec(DD);
          if (this.resumingScanAtSamePosition())
            if (aD && aD.index === this.lastIndex);
            else {
              const ED = this.getMatcher(0);
              ED.lastIndex = this.lastIndex + 1, aD = ED.exec(DD)
            } return aD && (this.regexIndex += aD.position + 1, this.regexIndex === this.count && this.considerAll()), aD
        }
      }
      if (DD.compilerExtensions || (DD.compilerExtensions = []), DD.contains && DD.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return DD.classNameAliases = mD(DD.classNameAliases || {}),
        function aD(kD, TD) {
          const vD = kD;
          if (kD.isCompiled) return vD;
          [iD, lD, cE, YD].forEach((DD => DD(kD, TD))), DD.compilerExtensions.forEach((DD => DD(kD, TD))), kD.__beforeBegin = null, [zD, fD, hD].forEach((DD => DD(kD, TD))), kD.isCompiled = !0;
          let nD = null;
          return "object" === typeof kD.keywords && kD.keywords.$pattern && (kD.keywords = Object.assign({}, kD.keywords), nD = kD.keywords.$pattern, delete kD.keywords.$pattern), nD = nD || /\w+/, kD.keywords && (kD.keywords = pD(kD.keywords, DD.case_insensitive)), vD.keywordPatternRe = ED(nD, !0), TD && (kD.Fy || (kD.Fy = /\B|\b/), vD.beginRe = ED(vD.Fy), kD.end || kD.endsWithParent || (kD.end = /\B|\b/), kD.end && (vD.endRe = ED(vD.end)), vD.terminatorEnd = ID(vD.end) || "", kD.endsWithParent && TD.terminatorEnd && (vD.terminatorEnd += (kD.end ? "|" : "") + TD.terminatorEnd)), kD.illegal && (vD.illegalRe = ED(kD.illegal)), kD.contains || (kD.contains = []), kD.contains = [].concat(...kD.contains.map((function(DD) {
            return function(DD) {
              DD.variants && !DD.cachedVariants && (DD.cachedVariants = DD.variants.map((function(ED) {
                return mD(DD, {
                  variants: null
                }, ED)
              })));
              if (DD.cachedVariants) return DD.cachedVariants;
              if (kE(DD)) return mD(DD, {
                starts: DD.starts ? mD(DD.starts) : null
              });
              if (Object.isFrozen(DD)) return mD(DD);
              return DD
            }("self" === DD ? kD : DD)
          }))), kD.contains.forEach((function(DD) {
            aD(DD, vD)
          })), kD.starts && aD(kD.starts, TD), vD.matcher = function(DD) {
            const ED = new cD;
            return DD.contains.forEach((DD => ED.addRule(DD.Fy, {
              rule: DD,
              type: "Fy"
            }))), DD.terminatorEnd && ED.addRule(DD.terminatorEnd, {
              type: "end"
            }), DD.illegal && ED.addRule(DD.illegal, {
              type: "illegal"
            }), ED
          }(vD), vD
        }(DD)
    }

    function kE(DD) {
      return !!DD && (DD.endsWithParent || kE(DD.starts))
    }
    class TE extends Error {
      constructor(DD, ED) {
        super(DD), this.name = "HTMLInjectionError", this.html = ED
      }
    }
    const vE = cD,
      nE = mD,
      sE = Symbol("nomatch"),
      IE = function(DD) {
        const cD = Object.create(null),
          mD = Object.create(null),
          kD = [];
        let TD = !0;
        const vD = "Could not find the language '{}', did you forget to load/include a language module?",
          nD = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let ID = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: sD
        };

        function jD(DD) {
          return ID.noHighlightRe.test(DD)
        }

        function VD(DD, ED, aD) {
          let cD = "",
            mD = "";
          "object" === typeof ED ? (cD = DD, aD = ED.ignoreIllegals, mD = ED.language) : (DE("10.7.0", "highlight(lang, code, ...args) has been deprecated."), DE("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), mD = DD, cD = ED), void 0 === aD && (aD = !0);
          const kD = {
            code: cD,
            language: mD
          };
          GD("before:highlight", kD);
          const TD = kD.result ? kD.result : eD(kD.language, kD.code, aD);
          return TD.code = kD.code, GD("after:highlight", TD), TD
        }

        function eD(DD, ED, mD, kD) {
          const nD = Object.create(null);

          function sD() {
            if (!GD.keywords) return void KD.addText(HD);
            let DD = 0;
            GD.keywordPatternRe.lastIndex = 0;
            let ED = GD.keywordPatternRe.exec(HD),
              aD = "";
            for (; ED;) {
              aD += HD.substring(DD, ED.index);
              const mD = MD.case_insensitive ? ED[0].toLowerCase() : ED[0],
                kD = (cD = mD, GD.keywords[cD]);
              if (kD) {
                const [DD, cD] = kD;
                if (KD.addText(aD), aD = "", nD[mD] = (nD[mD] || 0) + 1, nD[mD] <= 7 && (QD += cD), DD.startsWith("_")) aD += ED[0];
                else {
                  const aD = MD.classNameAliases[DD] || DD;
                  yD(ED[0], aD)
                }
              } else aD += ED[0];
              DD = GD.keywordPatternRe.lastIndex, ED = GD.keywordPatternRe.exec(HD)
            }
            var cD;
            aD += HD.substring(DD), KD.addText(aD)
          }

          function uD() {
            null != GD.subLanguage ? function() {
              if ("" === HD) return;
              let DD = null;
              if ("string" === typeof GD.subLanguage) {
                if (!cD[GD.subLanguage]) return void KD.addText(HD);
                DD = eD(GD.subLanguage, HD, !0, tD[GD.subLanguage]), tD[GD.subLanguage] = DD._top
              } else DD = bD(HD, GD.subLanguage.length ? GD.subLanguage : null);
              GD.relevance > 0 && (QD += DD.relevance), KD.__addSublanguage(DD._emitter, DD.language)
            }() : sD(), HD = ""
          }

          function yD(DD, ED) {
            "" !== DD && (KD.startScope(ED), KD.addText(DD), KD.endScope())
          }

          function SD(DD, ED) {
            let aD = 1;
            const cD = ED.length - 1;
            for (; aD <= cD;) {
              if (!DD._emit[aD]) {
                aD++;
                continue
              }
              const cD = MD.classNameAliases[DD[aD]] || DD[aD],
                mD = ED[aD];
              cD ? yD(mD, cD) : (HD = mD, sD(), HD = ""), aD++
            }
          }

          function CD(DD, ED) {
            return DD.scope && "string" === typeof DD.scope && KD.openNode(MD.classNameAliases[DD.scope] || DD.scope), DD.beginScope && (DD.beginScope._wrap ? (yD(HD, MD.classNameAliases[DD.beginScope._wrap] || DD.beginScope._wrap), HD = "") : DD.beginScope._multi && (SD(DD.beginScope, ED), HD = "")), GD = Object.create(DD, {
              parent: {
                value: GD
              }
            }), GD
          }

          function FD(DD, ED, cD) {
            let mD = function(DD, ED) {
              const aD = DD && DD.exec(ED);
              return aD && 0 === aD.index
            }(DD.endRe, cD);
            if (mD) {
              if (DD["on:end"]) {
                const cD = new aD(DD);
                DD["on:end"](ED, cD), cD.isMatchIgnored && (mD = !1)
              }
              if (mD) {
                for (; DD.endsParent && DD.parent;) DD = DD.parent;
                return DD
              }
            }
            if (DD.endsWithParent) return FD(DD.parent, ED, cD)
          }

          function jD(DD) {
            return 0 === GD.matcher.regexIndex ? (HD += DD[0], 1) : (BD = !0, 0)
          }

          function VD(DD) {
            const aD = DD[0],
              cD = ED.substring(DD.index),
              mD = FD(GD, DD, cD);
            if (!mD) return sE;
            const kD = GD;
            GD.endScope && GD.endScope._wrap ? (uD(), yD(aD, GD.endScope._wrap)) : GD.endScope && GD.endScope._multi ? (uD(), SD(GD.endScope, DD)) : kD.skip ? HD += aD : (kD.returnEnd || kD.excludeEnd || (HD += aD), uD(), kD.excludeEnd && (HD = aD));
            do {
              GD.scope && KD.closeNode(), GD.skip || GD.subLanguage || (QD += GD.relevance), GD = GD.parent
            } while (GD !== mD.parent);
            return mD.starts && CD(mD.starts, DD), kD.returnEnd ? 0 : aD.length
          }
          let WD = {};

          function wD(cD, kD) {
            const vD = kD && kD[0];
            if (HD += cD, null == vD) return uD(), 0;
            if ("Fy" === WD.type && "end" === kD.type && WD.index === kD.index && "" === vD) {
              if (HD += ED.slice(kD.index, kD.index + 1), !TD) {
                const ED = new Error(`0 width match regex (${DD})`);
                throw ED.languageName = DD, ED.badRule = WD.rule, ED
              }
              return 1
            }
            if (WD = kD, "Fy" === kD.type) return function(DD) {
              const ED = DD[0],
                cD = DD.rule,
                mD = new aD(cD),
                kD = [cD.__beforeBegin, cD["on:begin"]];
              for (const aD of kD)
                if (aD && (aD(DD, mD), mD.isMatchIgnored)) return jD(ED);
              return cD.skip ? HD += ED : (cD.excludeBegin && (HD += ED), uD(), cD.returnBegin || cD.excludeBegin || (HD = ED)), CD(cD, DD), cD.returnBegin ? 0 : ED.length
            }(kD);
            if ("illegal" === kD.type && !mD) {
              const DD = new Error('Illegal lexeme "' + vD + '" for mode "' + (GD.scope || "<unnamed>") + '"');
              throw DD.mode = GD, DD
            }
            if ("end" === kD.type) {
              const DD = VD(kD);
              if (DD !== sE) return DD
            }
            if ("illegal" === kD.type && "" === vD) return HD += "\n", 1;
            if (qD > 1e5 && qD > 3 * kD.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return HD += vD, vD.length
          }
          const MD = AD(DD);
          if (!MD) throw OD(vD.replace("{}", DD)), new Error('Unknown language: "' + DD + '"');
          const PD = mE(MD);
          let ND = "",
            GD = kD || PD;
          const tD = {},
            KD = new ID.__emitter(ID);
          ! function() {
            const DD = [];
            for (let ED = GD; ED !== MD; ED = ED.parent) ED.scope && DD.unshift(ED.scope);
            DD.forEach((DD => KD.openNode(DD)))
          }();
          let HD = "",
            QD = 0,
            rD = 0,
            qD = 0,
            BD = !1;
          try {
            if (MD.__emitTokens) MD.__emitTokens(ED, KD);
            else {
              for (GD.matcher.considerAll();;) {
                qD++, BD ? BD = !1 : GD.matcher.considerAll(), GD.matcher.lastIndex = rD;
                const DD = GD.matcher.exec(ED);
                if (!DD) break;
                const aD = wD(ED.substring(rD, DD.index), DD);
                rD = DD.index + aD
              }
              wD(ED.substring(rD))
            }
            return KD.finalize(), ND = KD.toHTML(), {
              language: DD,
              value: ND,
              relevance: QD,
              illegal: !1,
              _emitter: KD,
              _top: GD
            }
          } catch (JD) {
            if (JD.message && JD.message.includes("Illegal")) return {
              language: DD,
              value: vE(ED),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: JD.message,
                index: rD,
                context: ED.slice(rD - 100, rD + 100),
                mode: JD.mode,
                resultSoFar: ND
              },
              _emitter: KD
            };
            if (TD) return {
              language: DD,
              value: vE(ED),
              illegal: !1,
              relevance: 0,
              errorRaised: JD,
              _emitter: KD,
              _top: GD
            };
            throw JD
          }
        }

        function bD(DD, ED) {
          ED = ED || ID.languages || Object.keys(cD);
          const aD = function(DD) {
              const ED = {
                value: vE(DD),
                illegal: !1,
                relevance: 0,
                _top: nD,
                _emitter: new ID.__emitter(ID)
              };
              return ED._emitter.addText(DD), ED
            }(DD),
            mD = ED.filter(AD).filter(ND).map((ED => eD(ED, DD, !1)));
          mD.unshift(aD);
          const kD = mD.sort(((DD, ED) => {
              if (DD.relevance !== ED.relevance) return ED.relevance - DD.relevance;
              if (DD.language && ED.language) {
                if (AD(DD.language).supersetOf === ED.language) return 1;
                if (AD(ED.language).supersetOf === DD.language) return -1
              }
              return 0
            })),
            [TD, vD] = kD,
            sD = TD;
          return sD.secondBest = vD, sD
        }

        function WD(DD) {
          let ED = null;
          const aD = function(DD) {
            let ED = DD.className + " ";
            ED += DD.parentNode ? DD.parentNode.className : "";
            const aD = ID.languageDetectRe.exec(ED);
            if (aD) {
              const ED = AD(aD[1]);
              return ED || (dD(vD.replace("{}", aD[1])), dD("Falling back to no-highlight mode for this block.", DD)), ED ? aD[1] : "no-highlight"
            }
            return ED.split(/\s+/).find((DD => jD(DD) || AD(DD)))
          }(DD);
          if (jD(aD)) return;
          if (GD("before:highlightElement", {
              el: DD,
              language: aD
            }), DD.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", DD);
          if (DD.children.length > 0 && (ID.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(DD)), ID.throwUnescapedHTML)) {
            throw new TE("One of your code blocks includes unescaped HTML.", DD.innerHTML)
          }
          ED = DD;
          const cD = ED.textContent,
            kD = aD ? VD(cD, {
              language: aD,
              ignoreIllegals: !0
            }) : bD(cD);
          DD.innerHTML = kD.value, DD.dataset.highlighted = "yes",
            function(DD, ED, aD) {
              const cD = ED && mD[ED] || aD;
              DD.classList.add("hljs"), DD.classList.add(`language-${cD}`)
            }(DD, aD, kD.language), DD.result = {
              language: kD.language,
              re: kD.relevance,
              relevance: kD.relevance
            }, kD.secondBest && (DD.secondBest = {
              language: kD.secondBest.language,
              relevance: kD.secondBest.relevance
            }), GD("after:highlightElement", {
              el: DD,
              result: kD,
              text: cD
            })
        }
        let wD = !1;

        function MD() {
          if ("loading" === document.readyState) return wD || window.addEventListener("DOMContentLoaded", (function() {
            MD()
          }), !1), void(wD = !0);
          document.querySelectorAll(ID.cssSelector).forEach(WD)
        }

        function AD(DD) {
          return DD = (DD || "").toLowerCase(), cD[DD] || cD[mD[DD]]
        }

        function PD(DD, ED) {
          let {
            languageName: aD
          } = ED;
          "string" === typeof DD && (DD = [DD]), DD.forEach((DD => {
            mD[DD.toLowerCase()] = aD
          }))
        }

        function ND(DD) {
          const ED = AD(DD);
          return ED && !ED.disableAutodetect
        }

        function GD(DD, ED) {
          const aD = DD;
          kD.forEach((function(DD) {
            DD[aD] && DD[aD](ED)
          }))
        }
        Object.assign(DD, {
          highlight: VD,
          highlightAuto: bD,
          highlightAll: MD,
          highlightElement: WD,
          highlightBlock: function(DD) {
            return DE("10.7.0", "highlightBlock will be removed entirely in v12.0"), DE("10.7.0", "Please use highlightElement now."), WD(DD)
          },
          configure: function(DD) {
            ID = nE(ID, DD)
          },
          initHighlighting: () => {
            MD(), DE("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            MD(), DE("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ED, aD) {
            let mD = null;
            try {
              mD = aD(DD)
            } catch (kD) {
              if (OD("Language definition for '{}' could not be registered.".replace("{}", ED)), !TD) throw kD;
              OD(kD), mD = nD
            }
            mD.name || (mD.name = ED), cD[ED] = mD, mD.rawDefinition = aD.bind(null, DD), mD.aliases && PD(mD.aliases, {
              languageName: ED
            })
          },
          unregisterLanguage: function(DD) {
            delete cD[DD];
            for (const ED of Object.keys(mD)) mD[ED] === DD && delete mD[ED]
          },
          listLanguages: function() {
            return Object.keys(cD)
          },
          getLanguage: AD,
          registerAliases: PD,
          autoDetection: ND,
          inherit: nE,
          addPlugin: function(DD) {
            ! function(DD) {
              DD["before:highlightBlock"] && !DD["before:highlightElement"] && (DD["before:highlightElement"] = ED => {
                DD["before:highlightBlock"](Object.assign({
                  block: ED.el
                }, ED))
              }), DD["after:highlightBlock"] && !DD["after:highlightElement"] && (DD["after:highlightElement"] = ED => {
                DD["after:highlightBlock"](Object.assign({
                  block: ED.el
                }, ED))
              })
            }(DD), kD.push(DD)
          },
          removePlugin: function(DD) {
            const ED = kD.indexOf(DD); - 1 !== ED && kD.splice(ED, 1)
          }
        }), DD.debugMode = function() {
          TD = !1
        }, DD.safeMode = function() {
          TD = !0
        }, DD.versionString = "11.11.1", DD.regex = {
          concat: CD,
          lookahead: uD,
          either: FD,
          optional: SD,
          anyNumberOfTimes: yD
        };
        for (const aD in LD) "object" === typeof LD[aD] && ED(LD[aD]);
        return Object.assign(DD, LD), DD
      },
      uE = IE({});
    uE.newInstance = () => IE({}), DD.exports = uE, uE.HighlightJS = uE, uE.default = uE
  },
  8471: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = aD(8473)
  },
  8478: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD
    });
    const cD = "[A-Za-z$_][0-9A-Za-z$_]*",
      mD = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      kD = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      TD = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      vD = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      nD = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      sD = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ID = [].concat(nD, TD, vD);

    function uD(DD) {
      const ED = DD.regex,
        aD = cD,
        uD = "<>",
        yD = "</>",
        SD = {
          Fy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (DD, ED) => {
            const aD = DD[0].length + DD.index,
              cD = DD.input[aD];
            if ("<" === cD || "," === cD) return void ED.ignoreMatch();
            let mD;
            ">" === cD && (((DD, ED) => {
              let {
                after: aD
              } = ED;
              const cD = "</" + DD[0].slice(1);
              return -1 !== DD.input.indexOf(cD, aD)
            })(DD, {
              after: aD
            }) || ED.ignoreMatch());
            const kD = DD.input.substring(aD);
            ((mD = kD.match(/^\s*=/)) || (mD = kD.match(/^\s+extends\s+/)) && 0 === mD.index) && ED.ignoreMatch()
          }
        },
        CD = {
          $pattern: cD,
          keyword: mD,
          literal: kD,
          built_in: ID,
          "variable.language": sD
        },
        FD = "[0-9](_?[0-9])*",
        jD = `\\.(${FD})`,
        VD = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eD = {
          className: "number",
          variants: [{
            Fy: `(\\b(${VD})((${jD})|\\.)?|(${jD}))[eE][+-]?(${FD})\\b`
          }, {
            Fy: `\\b(${VD})\\b((${jD})\\b|\\.)?|(${jD})\\b`
          }, {
            Fy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Fy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Fy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Fy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Fy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        bD = {
          className: "subst",
          Fy: "\\$\\{",
          end: "\\}",
          keywords: CD,
          contains: []
        },
        WD = {
          Fy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "xml"
          }
        },
        wD = {
          Fy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "css"
          }
        },
        MD = {
          Fy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "graphql"
          }
        },
        AD = {
          className: "string",
          Fy: "`",
          end: "`",
          contains: [DD.BACKSLASH_ESCAPE, bD]
        },
        PD = {
          className: "comment",
          variants: [DD.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Fy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Fy: "@[A-Za-z]+"
              }, {
                className: "type",
                Fy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Fy: aD + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Fy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), DD.C_BLOCK_COMMENT_MODE, DD.C_LINE_COMMENT_MODE]
        },
        ND = [DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, WD, wD, MD, AD, {
          match: /\$\d+/
        }, eD];
      bD.contains = ND.concat({
        Fy: /\{/,
        end: /\}/,
        keywords: CD,
        contains: ["self"].concat(ND)
      });
      const GD = [].concat(PD, bD.contains),
        tD = GD.concat([{
          Fy: /(\s*)\(/,
          end: /\)/,
          keywords: CD,
          contains: ["self"].concat(GD)
        }]),
        KD = {
          className: "params",
          Fy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: CD,
          contains: tD
        },
        HD = {
          variants: [{
            match: [/class/, /\s+/, aD, /\s+/, /extends/, /\s+/, ED.concat(aD, "(", ED.concat(/\./, aD), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, aD],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        QD = {
          relevance: 0,
          match: ED.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...TD, ...vD]
          }
        },
        rD = {
          variants: [{
            match: [/function/, /\s+/, aD, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [KD],
          illegal: /%/
        };
      const qD = {
        match: ED.concat(/\b/, (BD = [...nD, "super", "import"].map((DD => `${DD}\\s*\\(`)), ED.concat("(?!", BD.join("|"), ")")), aD, ED.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var BD;
      const JD = {
          Fy: ED.concat(/\./, ED.lookahead(ED.concat(aD, /(?![0-9A-Za-z$_(])/))),
          end: aD,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        RD = {
          match: [/get|set/, /\s+/, aD, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Fy: /\(\)/
          }, KD]
        },
        XD = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + DD.UNDERSCORE_IDENT_RE + ")\\s*=>",
        oD = {
          match: [/const|var|let/, /\s+/, aD, /\s*/, /=\s*/, /(async\s*)?/, ED.lookahead(XD)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [KD]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: CD,
        exports: {
          PARAMS_CONTAINS: tD,
          CLASS_REFERENCE: QD
        },
        illegal: /#(?![$_A-z])/,
        contains: [DD.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Fy: /^\s*['"]use (strict|asm)['"]/
        }, DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, WD, wD, MD, AD, PD, {
          match: /\$\d+/
        }, eD, QD, {
          scope: "attr",
          match: aD + ED.lookahead(":"),
          relevance: 0
        }, oD, {
          Fy: "(" + DD.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PD, DD.REGEXP_MODE, {
            className: "function",
            Fy: XD,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Fy: DD.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Fy: /\(\s*\)/,
                skip: !0
              }, {
                Fy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: CD,
                contains: tD
              }]
            }]
          }, {
            Fy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Fy: uD,
              end: yD
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Fy: SD.Fy,
              "on:begin": SD.isTrulyOpeningTag,
              end: SD.end
            }],
            subLanguage: "xml",
            contains: [{
              Fy: SD.Fy,
              end: SD.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rD, {
          beginKeywords: "while if switch catch for"
        }, {
          Fy: "\\b(?!function)" + DD.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [KD, DD.inherit(DD.TITLE_MODE, {
            Fy: aD,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, JD, {
          match: "\\$" + aD,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [KD]
        }, qD, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, HD, RD, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8487: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD
    });
    const cD = "[A-Za-z$_][0-9A-Za-z$_]*",
      mD = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      kD = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      TD = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      vD = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      nD = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      sD = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      ID = [].concat(nD, TD, vD);

    function uD(DD) {
      const ED = DD.regex,
        aD = cD,
        uD = "<>",
        yD = "</>",
        SD = {
          Fy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (DD, ED) => {
            const aD = DD[0].length + DD.index,
              cD = DD.input[aD];
            if ("<" === cD || "," === cD) return void ED.ignoreMatch();
            let mD;
            ">" === cD && (((DD, ED) => {
              let {
                after: aD
              } = ED;
              const cD = "</" + DD[0].slice(1);
              return -1 !== DD.input.indexOf(cD, aD)
            })(DD, {
              after: aD
            }) || ED.ignoreMatch());
            const kD = DD.input.substring(aD);
            ((mD = kD.match(/^\s*=/)) || (mD = kD.match(/^\s+extends\s+/)) && 0 === mD.index) && ED.ignoreMatch()
          }
        },
        CD = {
          $pattern: cD,
          keyword: mD,
          literal: kD,
          built_in: ID,
          "variable.language": sD
        },
        FD = "[0-9](_?[0-9])*",
        jD = `\\.(${FD})`,
        VD = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        eD = {
          className: "number",
          variants: [{
            Fy: `(\\b(${VD})((${jD})|\\.)?|(${jD}))[eE][+-]?(${FD})\\b`
          }, {
            Fy: `\\b(${VD})\\b((${jD})\\b|\\.)?|(${jD})\\b`
          }, {
            Fy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Fy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Fy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Fy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Fy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        bD = {
          className: "subst",
          Fy: "\\$\\{",
          end: "\\}",
          keywords: CD,
          contains: []
        },
        WD = {
          Fy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "xml"
          }
        },
        wD = {
          Fy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "css"
          }
        },
        MD = {
          Fy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [DD.BACKSLASH_ESCAPE, bD],
            subLanguage: "graphql"
          }
        },
        AD = {
          className: "string",
          Fy: "`",
          end: "`",
          contains: [DD.BACKSLASH_ESCAPE, bD]
        },
        PD = {
          className: "comment",
          variants: [DD.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Fy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Fy: "@[A-Za-z]+"
              }, {
                className: "type",
                Fy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Fy: aD + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Fy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), DD.C_BLOCK_COMMENT_MODE, DD.C_LINE_COMMENT_MODE]
        },
        ND = [DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, WD, wD, MD, AD, {
          match: /\$\d+/
        }, eD];
      bD.contains = ND.concat({
        Fy: /\{/,
        end: /\}/,
        keywords: CD,
        contains: ["self"].concat(ND)
      });
      const GD = [].concat(PD, bD.contains),
        tD = GD.concat([{
          Fy: /(\s*)\(/,
          end: /\)/,
          keywords: CD,
          contains: ["self"].concat(GD)
        }]),
        KD = {
          className: "params",
          Fy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: CD,
          contains: tD
        },
        HD = {
          variants: [{
            match: [/class/, /\s+/, aD, /\s+/, /extends/, /\s+/, ED.concat(aD, "(", ED.concat(/\./, aD), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, aD],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        QD = {
          relevance: 0,
          match: ED.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...TD, ...vD]
          }
        },
        rD = {
          variants: [{
            match: [/function/, /\s+/, aD, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [KD],
          illegal: /%/
        };
      const qD = {
        match: ED.concat(/\b/, (BD = [...nD, "super", "import"].map((DD => `${DD}\\s*\\(`)), ED.concat("(?!", BD.join("|"), ")")), aD, ED.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var BD;
      const JD = {
          Fy: ED.concat(/\./, ED.lookahead(ED.concat(aD, /(?![0-9A-Za-z$_(])/))),
          end: aD,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        RD = {
          match: [/get|set/, /\s+/, aD, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Fy: /\(\)/
          }, KD]
        },
        XD = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + DD.UNDERSCORE_IDENT_RE + ")\\s*=>",
        oD = {
          match: [/const|var|let/, /\s+/, aD, /\s*/, /=\s*/, /(async\s*)?/, ED.lookahead(XD)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [KD]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: CD,
        exports: {
          PARAMS_CONTAINS: tD,
          CLASS_REFERENCE: QD
        },
        illegal: /#(?![$_A-z])/,
        contains: [DD.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Fy: /^\s*['"]use (strict|asm)['"]/
        }, DD.APOS_STRING_MODE, DD.QUOTE_STRING_MODE, WD, wD, MD, AD, PD, {
          match: /\$\d+/
        }, eD, QD, {
          scope: "attr",
          match: aD + ED.lookahead(":"),
          relevance: 0
        }, oD, {
          Fy: "(" + DD.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [PD, DD.REGEXP_MODE, {
            className: "function",
            Fy: XD,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Fy: DD.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Fy: /\(\s*\)/,
                skip: !0
              }, {
                Fy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: CD,
                contains: tD
              }]
            }]
          }, {
            Fy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Fy: uD,
              end: yD
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Fy: SD.Fy,
              "on:begin": SD.isTrulyOpeningTag,
              end: SD.end
            }],
            subLanguage: "xml",
            contains: [{
              Fy: SD.Fy,
              end: SD.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, rD, {
          beginKeywords: "while if switch catch for"
        }, {
          Fy: "\\b(?!function)" + DD.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [KD, DD.inherit(DD.TITLE_MODE, {
            Fy: aD,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, JD, {
          match: "\\$" + aD,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [KD]
        }, qD, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, HD, RD, {
          match: /\$[(.]/
        }]
      }
    }

    function yD(DD) {
      const ED = DD.regex,
        aD = uD(DD),
        TD = cD,
        vD = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        nD = {
          Fy: [/namespace/, /\s+/, DD.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        yD = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: vD
          },
          contains: [aD.exports.CLASS_REFERENCE]
        },
        SD = {
          $pattern: cD,
          keyword: mD.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: kD,
          built_in: ID.concat(vD),
          "variable.language": sD
        },
        CD = {
          className: "meta",
          Fy: "@" + TD
        },
        FD = (DD, ED, aD) => {
          const cD = DD.contains.findIndex((DD => DD.label === ED));
          if (-1 === cD) throw new Error("can not find mode to replace");
          DD.contains.splice(cD, 1, aD)
        };
      Object.assign(aD.keywords, SD), aD.exports.PARAMS_CONTAINS.push(CD);
      const jD = aD.contains.find((DD => "attr" === DD.scope)),
        VD = Object.assign({}, jD, {
          match: ED.concat(TD, ED.lookahead(/\s*\?:/))
        });
      aD.exports.PARAMS_CONTAINS.push([aD.exports.CLASS_REFERENCE, jD, VD]), aD.contains = aD.contains.concat([CD, nD, yD, VD]), FD(aD, "shebang", DD.SHEBANG()), FD(aD, "use_strict", {
        className: "meta",
        relevance: 10,
        Fy: /^\s*['"]use strict['"]/
      });
      return aD.contains.find((DD => "func.def" === DD.label)).relevance = 0, Object.assign(aD, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), aD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);