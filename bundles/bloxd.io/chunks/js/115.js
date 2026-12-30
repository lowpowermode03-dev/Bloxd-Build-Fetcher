export const id = 115;
export const ids = [115];
export const modules = {
  8463: mm => {
    function Hm(mm) {
      return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
        throw new Error("map is read-only")
      } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Um => {
        const dm = mm[Um],
          xm = typeof dm;
        "object" !== xm && "function" !== xm || Object.isFrozen(dm) || Hm(dm)
      })), mm
    }
    class Um {
      constructor(mm) {
        void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function dm(mm) {
      return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function xm(mm) {
      const Hm = Object.create(null);
      for (const Am in mm) Hm[Am] = mm[Am];
      for (var Um = arguments.length, dm = new Array(Um > 1 ? Um - 1 : 0), xm = 1; xm < Um; xm++) dm[xm - 1] = arguments[xm];
      return dm.forEach((function(mm) {
        for (const Um in mm) Hm[Um] = mm[Um]
      })), Hm
    }
    const Am = mm => !!mm.scope;
    class Dm {
      constructor(mm, Hm) {
        this.buffer = "", this.classPrefix = Hm.classPrefix, mm.walk(this)
      }
      addText(mm) {
        this.buffer += dm(mm)
      }
      openNode(mm) {
        if (!Am(mm)) return;
        const Hm = ((mm, Hm) => {
          let {
            prefix: Um
          } = Hm;
          if (mm.startsWith("language:")) return mm.replace("language:", "language-");
          if (mm.includes(".")) {
            const Hm = mm.split(".");
            return [`${Um}${Hm.shift()}`, ...Hm.map(((mm, Hm) => `${mm}${"_".repeat(Hm+1)}`))].join(" ")
          }
          return `${Um}${mm}`
        })(mm.scope, {
          prefix: this.classPrefix
        });
        this.span(Hm)
      }
      closeNode(mm) {
        Am(mm) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(mm) {
        this.buffer += `<span class="${mm}">`
      }
    }
    const Bm = function() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hm = {
        children: []
      };
      return Object.assign(Hm, mm), Hm
    };
    class Pm {
      constructor() {
        this.rootNode = Bm(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(mm) {
        this.top.children.push(mm)
      }
      openNode(mm) {
        const Hm = Bm({
          scope: mm
        });
        this.add(Hm), this.stack.push(Hm)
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
      walk(mm) {
        return this.constructor._walk(mm, this.rootNode)
      }
      static _walk(mm, Hm) {
        return "string" === typeof Hm ? mm.addText(Hm) : Hm.children && (mm.openNode(Hm), Hm.children.forEach((Hm => this._walk(mm, Hm))), mm.closeNode(Hm)), mm
      }
      static _collapse(mm) {
        "string" !== typeof mm && mm.children && (mm.children.every((mm => "string" === typeof mm)) ? mm.children = [mm.children.join("")] : mm.children.forEach((mm => {
          Pm._collapse(mm)
        })))
      }
    }
    class Lm extends Pm {
      constructor(mm) {
        super(), this.options = mm
      }
      addText(mm) {
        "" !== mm && this.add(mm)
      }
      startScope(mm) {
        this.openNode(mm)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(mm, Hm) {
        const Um = mm.root;
        Hm && (Um.scope = `language:${Hm}`), this.add(Um)
      }
      toHTML() {
        return new Dm(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Fm(mm) {
      return mm ? "string" === typeof mm ? mm : mm.source : null
    }

    function hm(mm) {
      return km("(?=", mm, ")")
    }

    function bm(mm) {
      return km("(?:", mm, ")*")
    }

    function am(mm) {
      return km("(?:", mm, ")?")
    }

    function km() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      return Hm.map((mm => Fm(mm))).join("")
    }

    function Rm() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      const dm = function(mm) {
        const Hm = mm[mm.length - 1];
        return "object" === typeof Hm && Hm.constructor === Object ? (mm.splice(mm.length - 1, 1), Hm) : {}
      }(Hm);
      return "(" + (dm.capture ? "" : "?:") + Hm.map((mm => Fm(mm))).join("|") + ")"
    }

    function lm(mm) {
      return new RegExp(mm.toString() + "|").exec("").length - 1
    }
    const Im = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Nm(mm, Hm) {
      let {
        joinWith: Um
      } = Hm, dm = 0;
      return mm.map((mm => {
        dm += 1;
        const Hm = dm;
        let Um = Fm(mm),
          xm = "";
        for (; Um.length > 0;) {
          const mm = Im.exec(Um);
          if (!mm) {
            xm += Um;
            break
          }
          xm += Um.substring(0, mm.index), Um = Um.substring(mm.index + mm[0].length), "\\" === mm[0][0] && mm[1] ? xm += "\\" + String(Number(mm[1]) + Hm) : (xm += mm[0], "(" === mm[0] && dm++)
        }
        return xm
      })).map((mm => `(${mm})`)).join(Um)
    }
    const sm = "[a-zA-Z]\\w*",
      pm = "[a-zA-Z_]\\w*",
      Mm = "\\b\\d+(\\.\\d+)?",
      Km = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Qm = "\\b(0b[01]+)",
      qm = {
        Lb: "\\\\[\\s\\S]",
        relevance: 0
      },
      cm = {
        scope: "string",
        Lb: "'",
        end: "'",
        illegal: "\\n",
        contains: [qm]
      },
      Xm = {
        scope: "string",
        Lb: '"',
        end: '"',
        illegal: "\\n",
        contains: [qm]
      },
      tm = function(mm, Hm) {
        const Um = xm({
          scope: "comment",
          Lb: mm,
          end: Hm,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Um.contains.push({
          scope: "doctag",
          Lb: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const dm = Rm("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Um.contains.push({
          Lb: km(/[ ]+/, "(", dm, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Um
      },
      jm = tm("//", "$"),
      Zm = tm("/\\*", "\\*/"),
      Cm = tm("#", "$"),
      nm = {
        scope: "number",
        Lb: Mm,
        relevance: 0
      },
      om = {
        scope: "number",
        Lb: Km,
        relevance: 0
      },
      zm = {
        scope: "number",
        Lb: Qm,
        relevance: 0
      },
      Jm = {
        scope: "regexp",
        Lb: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [qm, {
          Lb: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [qm]
        }]
      },
      um = {
        scope: "title",
        Lb: sm,
        relevance: 0
      },
      Tm = {
        scope: "title",
        Lb: pm,
        relevance: 0
      },
      em = {
        Lb: "\\.\\s*" + pm,
        relevance: 0
      };
    var Sm = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: cm,
      BACKSLASH_ESCAPE: qm,
      BINARY_NUMBER_MODE: zm,
      BINARY_NUMBER_RE: Qm,
      COMMENT: tm,
      C_BLOCK_COMMENT_MODE: Zm,
      C_LINE_COMMENT_MODE: jm,
      C_NUMBER_MODE: om,
      C_NUMBER_RE: Km,
      END_SAME_AS_BEGIN: function(mm) {
        return Object.assign(mm, {
          "on:begin": (mm, Hm) => {
            Hm.data._beginMatch = mm[1]
          },
          "on:end": (mm, Hm) => {
            Hm.data._beginMatch !== mm[1] && Hm.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Cm,
      IDENT_RE: sm,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: em,
      NUMBER_MODE: nm,
      NUMBER_RE: Mm,
      PHRASAL_WORDS_MODE: {
        Lb: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Xm,
      REGEXP_MODE: Jm,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const Hm = /^#![ ]*\//;
        return mm.binary && (mm.Lb = km(Hm, /.*\b/, mm.binary, /\b.*/)), xm({
          scope: "meta",
          Lb: Hm,
          end: /$/,
          relevance: 0,
          "on:begin": (mm, Hm) => {
            0 !== mm.index && Hm.ignoreMatch()
          }
        }, mm)
      },
      TITLE_MODE: um,
      UNDERSCORE_IDENT_RE: pm,
      UNDERSCORE_TITLE_MODE: Tm
    });

    function rm(mm, Hm) {
      "." === mm.input[mm.index - 1] && Hm.ignoreMatch()
    }

    function gm(mm, Hm) {
      void 0 !== mm.className && (mm.scope = mm.className, delete mm.className)
    }

    function ym(mm, Hm) {
      Hm && mm.beginKeywords && (mm.Lb = "\\b(" + mm.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", mm.__beforeBegin = rm, mm.keywords = mm.keywords || mm.beginKeywords, delete mm.beginKeywords, void 0 === mm.relevance && (mm.relevance = 0))
    }

    function Em(mm, Hm) {
      Array.isArray(mm.illegal) && (mm.illegal = Rm(...mm.illegal))
    }

    function Vm(mm, Hm) {
      if (mm.match) {
        if (mm.Lb || mm.end) throw new Error("begin & end are not supported with match");
        mm.Lb = mm.match, delete mm.match
      }
    }

    function Wm(mm, Hm) {
      void 0 === mm.relevance && (mm.relevance = 1)
    }
    const Om = (mm, Hm) => {
        if (!mm.beforeMatch) return;
        if (mm.starts) throw new Error("beforeMatch cannot be used with starts");
        const Um = Object.assign({}, mm);
        Object.keys(mm).forEach((Hm => {
          delete mm[Hm]
        })), mm.keywords = Um.keywords, mm.Lb = km(Um.beforeMatch, hm(Um.Lb)), mm.starts = {
          relevance: 0,
          contains: [Object.assign(Um, {
            endsParent: !0
          })]
        }, mm.relevance = 0, delete Um.beforeMatch
      },
      fm = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Gm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const dm = Object.create(null);
      return "string" === typeof mm ? xm(Um, mm.split(" ")) : Array.isArray(mm) ? xm(Um, mm) : Object.keys(mm).forEach((function(Um) {
        Object.assign(dm, Gm(mm[Um], Hm, Um))
      })), dm;

      function xm(mm, Um) {
        Hm && (Um = Um.map((mm => mm.toLowerCase()))), Um.forEach((function(Hm) {
          const Um = Hm.split("|");
          dm[Um[0]] = [mm, wm(Um[0], Um[1])]
        }))
      }
    }

    function wm(mm, Hm) {
      return Hm ? Number(Hm) : function(mm) {
        return fm.includes(mm.toLowerCase())
      }(mm) ? 0 : 1
    }
    const Ym = {},
      im = mm => {
        console.error(mm)
      },
      mH = function(mm) {
        for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
        console.log(`WARN: ${mm}`, ...Um)
      },
      HH = (mm, Hm) => {
        Ym[`${mm}/${Hm}`] || (console.log(`Deprecated as of ${mm}. ${Hm}`), Ym[`${mm}/${Hm}`] = !0)
      },
      UH = new Error;

    function dH(mm, Hm, Um) {
      let {
        key: dm
      } = Um, xm = 0;
      const Am = mm[dm],
        Dm = {},
        Bm = {};
      for (let Pm = 1; Pm <= Hm.length; Pm++) Bm[Pm + xm] = Am[Pm], Dm[Pm + xm] = !0, xm += lm(Hm[Pm - 1]);
      mm[dm] = Bm, mm[dm]._emit = Dm, mm[dm]._multi = !0
    }

    function xH(mm) {
      ! function(mm) {
        mm.scope && "object" === typeof mm.scope && null !== mm.scope && (mm.beginScope = mm.scope, delete mm.scope)
      }(mm), "string" === typeof mm.beginScope && (mm.beginScope = {
          _wrap: mm.beginScope
        }), "string" === typeof mm.endScope && (mm.endScope = {
          _wrap: mm.endScope
        }),
        function(mm) {
          if (Array.isArray(mm.Lb)) {
            if (mm.skip || mm.excludeBegin || mm.returnBegin) throw im("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), UH;
            if ("object" !== typeof mm.beginScope || null === mm.beginScope) throw im("beginScope must be object"), UH;
            dH(mm, mm.Lb, {
              key: "beginScope"
            }), mm.Lb = Nm(mm.Lb, {
              joinWith: ""
            })
          }
        }(mm),
        function(mm) {
          if (Array.isArray(mm.end)) {
            if (mm.skip || mm.excludeEnd || mm.returnEnd) throw im("skip, excludeEnd, returnEnd not compatible with endScope: {}"), UH;
            if ("object" !== typeof mm.endScope || null === mm.endScope) throw im("endScope must be object"), UH;
            dH(mm, mm.end, {
              key: "endScope"
            }), mm.end = Nm(mm.end, {
              joinWith: ""
            })
          }
        }(mm)
    }

    function AH(mm) {
      function Hm(Hm, Um) {
        return new RegExp(Fm(Hm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Um ? "g" : ""))
      }
      class Um {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(mm, Hm) {
          Hm.position = this.position++, this.matchIndexes[this.matchAt] = Hm, this.regexes.push([Hm, mm]), this.matchAt += lm(mm) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const mm = this.regexes.map((mm => mm[1]));
          this.matcherRe = Hm(Nm(mm, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(mm) {
          this.matcherRe.lastIndex = this.lastIndex;
          const Hm = this.matcherRe.exec(mm);
          if (!Hm) return null;
          const Um = Hm.findIndex(((mm, Hm) => Hm > 0 && void 0 !== mm)),
            dm = this.matchIndexes[Um];
          return Hm.splice(0, Um), Object.assign(Hm, dm)
        }
      }
      class dm {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(mm) {
          if (this.multiRegexes[mm]) return this.multiRegexes[mm];
          const Hm = new Um;
          return this.rules.slice(mm).forEach((mm => {
            let [Um, dm] = mm;
            return Hm.addRule(Um, dm)
          })), Hm.compile(), this.multiRegexes[mm] = Hm, Hm
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(mm, Hm) {
          this.rules.push([mm, Hm]), "Lb" === Hm.type && this.count++
        }
        exec(mm) {
          const Hm = this.getMatcher(this.regexIndex);
          Hm.lastIndex = this.lastIndex;
          let Um = Hm.exec(mm);
          if (this.resumingScanAtSamePosition())
            if (Um && Um.index === this.lastIndex);
            else {
              const Hm = this.getMatcher(0);
              Hm.lastIndex = this.lastIndex + 1, Um = Hm.exec(mm)
            } return Um && (this.regexIndex += Um.position + 1, this.regexIndex === this.count && this.considerAll()), Um
        }
      }
      if (mm.compilerExtensions || (mm.compilerExtensions = []), mm.contains && mm.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return mm.classNameAliases = xm(mm.classNameAliases || {}),
        function Um(Am, Dm) {
          const Bm = Am;
          if (Am.isCompiled) return Bm;
          [gm, Vm, xH, Om].forEach((mm => mm(Am, Dm))), mm.compilerExtensions.forEach((mm => mm(Am, Dm))), Am.__beforeBegin = null, [ym, Em, Wm].forEach((mm => mm(Am, Dm))), Am.isCompiled = !0;
          let Pm = null;
          return "object" === typeof Am.keywords && Am.keywords.$pattern && (Am.keywords = Object.assign({}, Am.keywords), Pm = Am.keywords.$pattern, delete Am.keywords.$pattern), Pm = Pm || /\w+/, Am.keywords && (Am.keywords = Gm(Am.keywords, mm.case_insensitive)), Bm.keywordPatternRe = Hm(Pm, !0), Dm && (Am.Lb || (Am.Lb = /\B|\b/), Bm.beginRe = Hm(Bm.Lb), Am.end || Am.endsWithParent || (Am.end = /\B|\b/), Am.end && (Bm.endRe = Hm(Bm.end)), Bm.terminatorEnd = Fm(Bm.end) || "", Am.endsWithParent && Dm.terminatorEnd && (Bm.terminatorEnd += (Am.end ? "|" : "") + Dm.terminatorEnd)), Am.illegal && (Bm.illegalRe = Hm(Am.illegal)), Am.contains || (Am.contains = []), Am.contains = [].concat(...Am.contains.map((function(mm) {
            return function(mm) {
              mm.variants && !mm.cachedVariants && (mm.cachedVariants = mm.variants.map((function(Hm) {
                return xm(mm, {
                  variants: null
                }, Hm)
              })));
              if (mm.cachedVariants) return mm.cachedVariants;
              if (DH(mm)) return xm(mm, {
                starts: mm.starts ? xm(mm.starts) : null
              });
              if (Object.isFrozen(mm)) return xm(mm);
              return mm
            }("self" === mm ? Am : mm)
          }))), Am.contains.forEach((function(mm) {
            Um(mm, Bm)
          })), Am.starts && Um(Am.starts, Dm), Bm.matcher = function(mm) {
            const Hm = new dm;
            return mm.contains.forEach((mm => Hm.addRule(mm.Lb, {
              rule: mm,
              type: "Lb"
            }))), mm.terminatorEnd && Hm.addRule(mm.terminatorEnd, {
              type: "end"
            }), mm.illegal && Hm.addRule(mm.illegal, {
              type: "illegal"
            }), Hm
          }(Bm), Bm
        }(mm)
    }

    function DH(mm) {
      return !!mm && (mm.endsWithParent || DH(mm.starts))
    }
    class BH extends Error {
      constructor(mm, Hm) {
        super(mm), this.name = "HTMLInjectionError", this.html = Hm
      }
    }
    const PH = dm,
      LH = xm,
      FH = Symbol("nomatch"),
      hH = function(mm) {
        const dm = Object.create(null),
          xm = Object.create(null),
          Am = [];
        let Dm = !0;
        const Bm = "Could not find the language '{}', did you forget to load/include a language module?",
          Pm = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Fm = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Lm
        };

        function lm(mm) {
          return Fm.noHighlightRe.test(mm)
        }

        function Im(mm, Hm, Um) {
          let dm = "",
            xm = "";
          "object" === typeof Hm ? (dm = mm, Um = Hm.ignoreIllegals, xm = Hm.language) : (HH("10.7.0", "highlight(lang, code, ...args) has been deprecated."), HH("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), xm = mm, dm = Hm), void 0 === Um && (Um = !0);
          const Am = {
            code: dm,
            language: xm
          };
          Xm("before:highlight", Am);
          const Dm = Am.result ? Am.result : Nm(Am.language, Am.code, Um);
          return Dm.code = Am.code, Xm("after:highlight", Dm), Dm
        }

        function Nm(mm, Hm, xm, Am) {
          const Pm = Object.create(null);

          function Lm() {
            if (!Xm.keywords) return void jm.addText(Zm);
            let mm = 0;
            Xm.keywordPatternRe.lastIndex = 0;
            let Hm = Xm.keywordPatternRe.exec(Zm),
              Um = "";
            for (; Hm;) {
              Um += Zm.substring(mm, Hm.index);
              const xm = Km.case_insensitive ? Hm[0].toLowerCase() : Hm[0],
                Am = (dm = xm, Xm.keywords[dm]);
              if (Am) {
                const [mm, dm] = Am;
                if (jm.addText(Um), Um = "", Pm[xm] = (Pm[xm] || 0) + 1, Pm[xm] <= 7 && (Cm += dm), mm.startsWith("_")) Um += Hm[0];
                else {
                  const Um = Km.classNameAliases[mm] || mm;
                  bm(Hm[0], Um)
                }
              } else Um += Hm[0];
              mm = Xm.keywordPatternRe.lastIndex, Hm = Xm.keywordPatternRe.exec(Zm)
            }
            var dm;
            Um += Zm.substring(mm), jm.addText(Um)
          }

          function hm() {
            null != Xm.subLanguage ? function() {
              if ("" === Zm) return;
              let mm = null;
              if ("string" === typeof Xm.subLanguage) {
                if (!dm[Xm.subLanguage]) return void jm.addText(Zm);
                mm = Nm(Xm.subLanguage, Zm, !0, tm[Xm.subLanguage]), tm[Xm.subLanguage] = mm._top
              } else mm = sm(Zm, Xm.subLanguage.length ? Xm.subLanguage : null);
              Xm.relevance > 0 && (Cm += mm.relevance), jm.__addSublanguage(mm._emitter, mm.language)
            }() : Lm(), Zm = ""
          }

          function bm(mm, Hm) {
            "" !== mm && (jm.startScope(Hm), jm.addText(mm), jm.endScope())
          }

          function am(mm, Hm) {
            let Um = 1;
            const dm = Hm.length - 1;
            for (; Um <= dm;) {
              if (!mm._emit[Um]) {
                Um++;
                continue
              }
              const dm = Km.classNameAliases[mm[Um]] || mm[Um],
                xm = Hm[Um];
              dm ? bm(xm, dm) : (Zm = xm, Lm(), Zm = ""), Um++
            }
          }

          function km(mm, Hm) {
            return mm.scope && "string" === typeof mm.scope && jm.openNode(Km.classNameAliases[mm.scope] || mm.scope), mm.beginScope && (mm.beginScope._wrap ? (bm(Zm, Km.classNameAliases[mm.beginScope._wrap] || mm.beginScope._wrap), Zm = "") : mm.beginScope._multi && (am(mm.beginScope, Hm), Zm = "")), Xm = Object.create(mm, {
              parent: {
                value: Xm
              }
            }), Xm
          }

          function Rm(mm, Hm, dm) {
            let xm = function(mm, Hm) {
              const Um = mm && mm.exec(Hm);
              return Um && 0 === Um.index
            }(mm.endRe, dm);
            if (xm) {
              if (mm["on:end"]) {
                const dm = new Um(mm);
                mm["on:end"](Hm, dm), dm.isMatchIgnored && (xm = !1)
              }
              if (xm) {
                for (; mm.endsParent && mm.parent;) mm = mm.parent;
                return mm
              }
            }
            if (mm.endsWithParent) return Rm(mm.parent, Hm, dm)
          }

          function lm(mm) {
            return 0 === Xm.matcher.regexIndex ? (Zm += mm[0], 1) : (zm = !0, 0)
          }

          function Im(mm) {
            const Um = mm[0],
              dm = Hm.substring(mm.index),
              xm = Rm(Xm, mm, dm);
            if (!xm) return FH;
            const Am = Xm;
            Xm.endScope && Xm.endScope._wrap ? (hm(), bm(Um, Xm.endScope._wrap)) : Xm.endScope && Xm.endScope._multi ? (hm(), am(Xm.endScope, mm)) : Am.skip ? Zm += Um : (Am.returnEnd || Am.excludeEnd || (Zm += Um), hm(), Am.excludeEnd && (Zm = Um));
            do {
              Xm.scope && jm.closeNode(), Xm.skip || Xm.subLanguage || (Cm += Xm.relevance), Xm = Xm.parent
            } while (Xm !== xm.parent);
            return xm.starts && km(xm.starts, mm), Am.returnEnd ? 0 : Um.length
          }
          let pm = {};

          function Mm(dm, Am) {
            const Bm = Am && Am[0];
            if (Zm += dm, null == Bm) return hm(), 0;
            if ("Lb" === pm.type && "end" === Am.type && pm.index === Am.index && "" === Bm) {
              if (Zm += Hm.slice(Am.index, Am.index + 1), !Dm) {
                const Hm = new Error(`0 width match regex (${mm})`);
                throw Hm.languageName = mm, Hm.badRule = pm.rule, Hm
              }
              return 1
            }
            if (pm = Am, "Lb" === Am.type) return function(mm) {
              const Hm = mm[0],
                dm = mm.rule,
                xm = new Um(dm),
                Am = [dm.__beforeBegin, dm["on:begin"]];
              for (const Um of Am)
                if (Um && (Um(mm, xm), xm.isMatchIgnored)) return lm(Hm);
              return dm.skip ? Zm += Hm : (dm.excludeBegin && (Zm += Hm), hm(), dm.returnBegin || dm.excludeBegin || (Zm = Hm)), km(dm, mm), dm.returnBegin ? 0 : Hm.length
            }(Am);
            if ("illegal" === Am.type && !xm) {
              const mm = new Error('Illegal lexeme "' + Bm + '" for mode "' + (Xm.scope || "<unnamed>") + '"');
              throw mm.mode = Xm, mm
            }
            if ("end" === Am.type) {
              const mm = Im(Am);
              if (mm !== FH) return mm
            }
            if ("illegal" === Am.type && "" === Bm) return Zm += "\n", 1;
            if (om > 1e5 && om > 3 * Am.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Zm += Bm, Bm.length
          }
          const Km = Qm(mm);
          if (!Km) throw im(Bm.replace("{}", mm)), new Error('Unknown language: "' + mm + '"');
          const qm = AH(Km);
          let cm = "",
            Xm = Am || qm;
          const tm = {},
            jm = new Fm.__emitter(Fm);
          ! function() {
            const mm = [];
            for (let Hm = Xm; Hm !== Km; Hm = Hm.parent) Hm.scope && mm.unshift(Hm.scope);
            mm.forEach((mm => jm.openNode(mm)))
          }();
          let Zm = "",
            Cm = 0,
            nm = 0,
            om = 0,
            zm = !1;
          try {
            if (Km.__emitTokens) Km.__emitTokens(Hm, jm);
            else {
              for (Xm.matcher.considerAll();;) {
                om++, zm ? zm = !1 : Xm.matcher.considerAll(), Xm.matcher.lastIndex = nm;
                const mm = Xm.matcher.exec(Hm);
                if (!mm) break;
                const Um = Mm(Hm.substring(nm, mm.index), mm);
                nm = mm.index + Um
              }
              Mm(Hm.substring(nm))
            }
            return jm.finalize(), cm = jm.toHTML(), {
              language: mm,
              value: cm,
              relevance: Cm,
              illegal: !1,
              _emitter: jm,
              _top: Xm
            }
          } catch (Jm) {
            if (Jm.message && Jm.message.includes("Illegal")) return {
              language: mm,
              value: PH(Hm),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Jm.message,
                index: nm,
                context: Hm.slice(nm - 100, nm + 100),
                mode: Jm.mode,
                resultSoFar: cm
              },
              _emitter: jm
            };
            if (Dm) return {
              language: mm,
              value: PH(Hm),
              illegal: !1,
              relevance: 0,
              errorRaised: Jm,
              _emitter: jm,
              _top: Xm
            };
            throw Jm
          }
        }

        function sm(mm, Hm) {
          Hm = Hm || Fm.languages || Object.keys(dm);
          const Um = function(mm) {
              const Hm = {
                value: PH(mm),
                illegal: !1,
                relevance: 0,
                _top: Pm,
                _emitter: new Fm.__emitter(Fm)
              };
              return Hm._emitter.addText(mm), Hm
            }(mm),
            xm = Hm.filter(Qm).filter(cm).map((Hm => Nm(Hm, mm, !1)));
          xm.unshift(Um);
          const Am = xm.sort(((mm, Hm) => {
              if (mm.relevance !== Hm.relevance) return Hm.relevance - mm.relevance;
              if (mm.language && Hm.language) {
                if (Qm(mm.language).supersetOf === Hm.language) return 1;
                if (Qm(Hm.language).supersetOf === mm.language) return -1
              }
              return 0
            })),
            [Dm, Bm] = Am,
            Lm = Dm;
          return Lm.secondBest = Bm, Lm
        }

        function pm(mm) {
          let Hm = null;
          const Um = function(mm) {
            let Hm = mm.className + " ";
            Hm += mm.parentNode ? mm.parentNode.className : "";
            const Um = Fm.languageDetectRe.exec(Hm);
            if (Um) {
              const Hm = Qm(Um[1]);
              return Hm || (mH(Bm.replace("{}", Um[1])), mH("Falling back to no-highlight mode for this block.", mm)), Hm ? Um[1] : "no-highlight"
            }
            return Hm.split(/\s+/).find((mm => lm(mm) || Qm(mm)))
          }(mm);
          if (lm(Um)) return;
          if (Xm("before:highlightElement", {
              el: mm,
              language: Um
            }), mm.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", mm);
          if (mm.children.length > 0 && (Fm.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(mm)), Fm.throwUnescapedHTML)) {
            throw new BH("One of your code blocks includes unescaped HTML.", mm.innerHTML)
          }
          Hm = mm;
          const dm = Hm.textContent,
            Am = Um ? Im(dm, {
              language: Um,
              ignoreIllegals: !0
            }) : sm(dm);
          mm.innerHTML = Am.value, mm.dataset.highlighted = "yes",
            function(mm, Hm, Um) {
              const dm = Hm && xm[Hm] || Um;
              mm.classList.add("hljs"), mm.classList.add(`language-${dm}`)
            }(mm, Um, Am.language), mm.result = {
              language: Am.language,
              re: Am.relevance,
              relevance: Am.relevance
            }, Am.secondBest && (mm.secondBest = {
              language: Am.secondBest.language,
              relevance: Am.secondBest.relevance
            }), Xm("after:highlightElement", {
              el: mm,
              result: Am,
              text: dm
            })
        }
        let Mm = !1;

        function Km() {
          if ("loading" === document.readyState) return Mm || window.addEventListener("DOMContentLoaded", (function() {
            Km()
          }), !1), void(Mm = !0);
          document.querySelectorAll(Fm.cssSelector).forEach(pm)
        }

        function Qm(mm) {
          return mm = (mm || "").toLowerCase(), dm[mm] || dm[xm[mm]]
        }

        function qm(mm, Hm) {
          let {
            languageName: Um
          } = Hm;
          "string" === typeof mm && (mm = [mm]), mm.forEach((mm => {
            xm[mm.toLowerCase()] = Um
          }))
        }

        function cm(mm) {
          const Hm = Qm(mm);
          return Hm && !Hm.disableAutodetect
        }

        function Xm(mm, Hm) {
          const Um = mm;
          Am.forEach((function(mm) {
            mm[Um] && mm[Um](Hm)
          }))
        }
        Object.assign(mm, {
          highlight: Im,
          highlightAuto: sm,
          highlightAll: Km,
          highlightElement: pm,
          highlightBlock: function(mm) {
            return HH("10.7.0", "highlightBlock will be removed entirely in v12.0"), HH("10.7.0", "Please use highlightElement now."), pm(mm)
          },
          configure: function(mm) {
            Fm = LH(Fm, mm)
          },
          initHighlighting: () => {
            Km(), HH("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Km(), HH("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(Hm, Um) {
            let xm = null;
            try {
              xm = Um(mm)
            } catch (Am) {
              if (im("Language definition for '{}' could not be registered.".replace("{}", Hm)), !Dm) throw Am;
              im(Am), xm = Pm
            }
            xm.name || (xm.name = Hm), dm[Hm] = xm, xm.rawDefinition = Um.bind(null, mm), xm.aliases && qm(xm.aliases, {
              languageName: Hm
            })
          },
          unregisterLanguage: function(mm) {
            delete dm[mm];
            for (const Hm of Object.keys(xm)) xm[Hm] === mm && delete xm[Hm]
          },
          listLanguages: function() {
            return Object.keys(dm)
          },
          getLanguage: Qm,
          registerAliases: qm,
          autoDetection: cm,
          inherit: LH,
          addPlugin: function(mm) {
            ! function(mm) {
              mm["before:highlightBlock"] && !mm["before:highlightElement"] && (mm["before:highlightElement"] = Hm => {
                mm["before:highlightBlock"](Object.assign({
                  block: Hm.el
                }, Hm))
              }), mm["after:highlightBlock"] && !mm["after:highlightElement"] && (mm["after:highlightElement"] = Hm => {
                mm["after:highlightBlock"](Object.assign({
                  block: Hm.el
                }, Hm))
              })
            }(mm), Am.push(mm)
          },
          removePlugin: function(mm) {
            const Hm = Am.indexOf(mm); - 1 !== Hm && Am.splice(Hm, 1)
          }
        }), mm.debugMode = function() {
          Dm = !1
        }, mm.safeMode = function() {
          Dm = !0
        }, mm.versionString = "11.11.1", mm.regex = {
          concat: km,
          lookahead: hm,
          either: Rm,
          optional: am,
          anyNumberOfTimes: bm
        };
        for (const Um in Sm) "object" === typeof Sm[Um] && Hm(Sm[Um]);
        return Object.assign(mm, Sm), mm
      },
      bH = hH({});
    bH.newInstance = () => hH({}), mm.exports = bH, bH.HighlightJS = bH, bH.default = bH
  },
  8455: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm
    });
    const dm = Um(8463)
  },
  8470: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm
    });
    const dm = "[A-Za-z$_][0-9A-Za-z$_]*",
      xm = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Am = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Dm = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Bm = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Pm = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Lm = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Fm = [].concat(Pm, Dm, Bm);

    function hm(mm) {
      const Hm = mm.regex,
        Um = dm,
        hm = "<>",
        bm = "</>",
        am = {
          Lb: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (mm, Hm) => {
            const Um = mm[0].length + mm.index,
              dm = mm.input[Um];
            if ("<" === dm || "," === dm) return void Hm.ignoreMatch();
            let xm;
            ">" === dm && (((mm, Hm) => {
              let {
                after: Um
              } = Hm;
              const dm = "</" + mm[0].slice(1);
              return -1 !== mm.input.indexOf(dm, Um)
            })(mm, {
              after: Um
            }) || Hm.ignoreMatch());
            const Am = mm.input.substring(Um);
            ((xm = Am.match(/^\s*=/)) || (xm = Am.match(/^\s+extends\s+/)) && 0 === xm.index) && Hm.ignoreMatch()
          }
        },
        km = {
          $pattern: dm,
          keyword: xm,
          literal: Am,
          built_in: Fm,
          "variable.language": Lm
        },
        Rm = "[0-9](_?[0-9])*",
        lm = `\\.(${Rm})`,
        Im = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Nm = {
          className: "number",
          variants: [{
            Lb: `(\\b(${Im})((${lm})|\\.)?|(${lm}))[eE][+-]?(${Rm})\\b`
          }, {
            Lb: `\\b(${Im})\\b((${lm})\\b|\\.)?|(${lm})\\b`
          }, {
            Lb: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Lb: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Lb: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Lb: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Lb: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        sm = {
          className: "subst",
          Lb: "\\$\\{",
          end: "\\}",
          keywords: km,
          contains: []
        },
        pm = {
          Lb: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "xml"
          }
        },
        Mm = {
          Lb: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "css"
          }
        },
        Km = {
          Lb: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "graphql"
          }
        },
        Qm = {
          className: "string",
          Lb: "`",
          end: "`",
          contains: [mm.BACKSLASH_ESCAPE, sm]
        },
        qm = {
          className: "comment",
          variants: [mm.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Lb: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Lb: "@[A-Za-z]+"
              }, {
                className: "type",
                Lb: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Lb: Um + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Lb: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), mm.C_BLOCK_COMMENT_MODE, mm.C_LINE_COMMENT_MODE]
        },
        cm = [mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, pm, Mm, Km, Qm, {
          match: /\$\d+/
        }, Nm];
      sm.contains = cm.concat({
        Lb: /\{/,
        end: /\}/,
        keywords: km,
        contains: ["self"].concat(cm)
      });
      const Xm = [].concat(qm, sm.contains),
        tm = Xm.concat([{
          Lb: /(\s*)\(/,
          end: /\)/,
          keywords: km,
          contains: ["self"].concat(Xm)
        }]),
        jm = {
          className: "params",
          Lb: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: km,
          contains: tm
        },
        Zm = {
          variants: [{
            match: [/class/, /\s+/, Um, /\s+/, /extends/, /\s+/, Hm.concat(Um, "(", Hm.concat(/\./, Um), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Um],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Cm = {
          relevance: 0,
          match: Hm.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Dm, ...Bm]
          }
        },
        nm = {
          variants: [{
            match: [/function/, /\s+/, Um, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [jm],
          illegal: /%/
        };
      const om = {
        match: Hm.concat(/\b/, (zm = [...Pm, "super", "import"].map((mm => `${mm}\\s*\\(`)), Hm.concat("(?!", zm.join("|"), ")")), Um, Hm.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var zm;
      const Jm = {
          Lb: Hm.concat(/\./, Hm.lookahead(Hm.concat(Um, /(?![0-9A-Za-z$_(])/))),
          end: Um,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        um = {
          match: [/get|set/, /\s+/, Um, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Lb: /\(\)/
          }, jm]
        },
        Tm = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + mm.UNDERSCORE_IDENT_RE + ")\\s*=>",
        em = {
          match: [/const|var|let/, /\s+/, Um, /\s*/, /=\s*/, /(async\s*)?/, Hm.lookahead(Tm)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [jm]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: km,
        exports: {
          PARAMS_CONTAINS: tm,
          CLASS_REFERENCE: Cm
        },
        illegal: /#(?![$_A-z])/,
        contains: [mm.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Lb: /^\s*['"]use (strict|asm)['"]/
        }, mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, pm, Mm, Km, Qm, qm, {
          match: /\$\d+/
        }, Nm, Cm, {
          scope: "attr",
          match: Um + Hm.lookahead(":"),
          relevance: 0
        }, em, {
          Lb: "(" + mm.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qm, mm.REGEXP_MODE, {
            className: "function",
            Lb: Tm,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Lb: mm.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Lb: /\(\s*\)/,
                skip: !0
              }, {
                Lb: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: km,
                contains: tm
              }]
            }]
          }, {
            Lb: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Lb: hm,
              end: bm
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Lb: am.Lb,
              "on:begin": am.isTrulyOpeningTag,
              end: am.end
            }],
            subLanguage: "xml",
            contains: [{
              Lb: am.Lb,
              end: am.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, nm, {
          beginKeywords: "while if switch catch for"
        }, {
          Lb: "\\b(?!function)" + mm.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [jm, mm.inherit(mm.TITLE_MODE, {
            Lb: Um,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Jm, {
          match: "\\$" + Um,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [jm]
        }, om, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Zm, um, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8474: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm
    });
    const dm = "[A-Za-z$_][0-9A-Za-z$_]*",
      xm = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Am = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Dm = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Bm = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Pm = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Lm = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Fm = [].concat(Pm, Dm, Bm);

    function hm(mm) {
      const Hm = mm.regex,
        Um = dm,
        hm = "<>",
        bm = "</>",
        am = {
          Lb: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (mm, Hm) => {
            const Um = mm[0].length + mm.index,
              dm = mm.input[Um];
            if ("<" === dm || "," === dm) return void Hm.ignoreMatch();
            let xm;
            ">" === dm && (((mm, Hm) => {
              let {
                after: Um
              } = Hm;
              const dm = "</" + mm[0].slice(1);
              return -1 !== mm.input.indexOf(dm, Um)
            })(mm, {
              after: Um
            }) || Hm.ignoreMatch());
            const Am = mm.input.substring(Um);
            ((xm = Am.match(/^\s*=/)) || (xm = Am.match(/^\s+extends\s+/)) && 0 === xm.index) && Hm.ignoreMatch()
          }
        },
        km = {
          $pattern: dm,
          keyword: xm,
          literal: Am,
          built_in: Fm,
          "variable.language": Lm
        },
        Rm = "[0-9](_?[0-9])*",
        lm = `\\.(${Rm})`,
        Im = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Nm = {
          className: "number",
          variants: [{
            Lb: `(\\b(${Im})((${lm})|\\.)?|(${lm}))[eE][+-]?(${Rm})\\b`
          }, {
            Lb: `\\b(${Im})\\b((${lm})\\b|\\.)?|(${lm})\\b`
          }, {
            Lb: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Lb: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Lb: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Lb: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Lb: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        sm = {
          className: "subst",
          Lb: "\\$\\{",
          end: "\\}",
          keywords: km,
          contains: []
        },
        pm = {
          Lb: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "xml"
          }
        },
        Mm = {
          Lb: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "css"
          }
        },
        Km = {
          Lb: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, sm],
            subLanguage: "graphql"
          }
        },
        Qm = {
          className: "string",
          Lb: "`",
          end: "`",
          contains: [mm.BACKSLASH_ESCAPE, sm]
        },
        qm = {
          className: "comment",
          variants: [mm.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Lb: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Lb: "@[A-Za-z]+"
              }, {
                className: "type",
                Lb: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Lb: Um + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Lb: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), mm.C_BLOCK_COMMENT_MODE, mm.C_LINE_COMMENT_MODE]
        },
        cm = [mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, pm, Mm, Km, Qm, {
          match: /\$\d+/
        }, Nm];
      sm.contains = cm.concat({
        Lb: /\{/,
        end: /\}/,
        keywords: km,
        contains: ["self"].concat(cm)
      });
      const Xm = [].concat(qm, sm.contains),
        tm = Xm.concat([{
          Lb: /(\s*)\(/,
          end: /\)/,
          keywords: km,
          contains: ["self"].concat(Xm)
        }]),
        jm = {
          className: "params",
          Lb: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: km,
          contains: tm
        },
        Zm = {
          variants: [{
            match: [/class/, /\s+/, Um, /\s+/, /extends/, /\s+/, Hm.concat(Um, "(", Hm.concat(/\./, Um), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Um],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Cm = {
          relevance: 0,
          match: Hm.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Dm, ...Bm]
          }
        },
        nm = {
          variants: [{
            match: [/function/, /\s+/, Um, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [jm],
          illegal: /%/
        };
      const om = {
        match: Hm.concat(/\b/, (zm = [...Pm, "super", "import"].map((mm => `${mm}\\s*\\(`)), Hm.concat("(?!", zm.join("|"), ")")), Um, Hm.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var zm;
      const Jm = {
          Lb: Hm.concat(/\./, Hm.lookahead(Hm.concat(Um, /(?![0-9A-Za-z$_(])/))),
          end: Um,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        um = {
          match: [/get|set/, /\s+/, Um, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Lb: /\(\)/
          }, jm]
        },
        Tm = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + mm.UNDERSCORE_IDENT_RE + ")\\s*=>",
        em = {
          match: [/const|var|let/, /\s+/, Um, /\s*/, /=\s*/, /(async\s*)?/, Hm.lookahead(Tm)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [jm]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: km,
        exports: {
          PARAMS_CONTAINS: tm,
          CLASS_REFERENCE: Cm
        },
        illegal: /#(?![$_A-z])/,
        contains: [mm.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Lb: /^\s*['"]use (strict|asm)['"]/
        }, mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, pm, Mm, Km, Qm, qm, {
          match: /\$\d+/
        }, Nm, Cm, {
          scope: "attr",
          match: Um + Hm.lookahead(":"),
          relevance: 0
        }, em, {
          Lb: "(" + mm.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qm, mm.REGEXP_MODE, {
            className: "function",
            Lb: Tm,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Lb: mm.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Lb: /\(\s*\)/,
                skip: !0
              }, {
                Lb: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: km,
                contains: tm
              }]
            }]
          }, {
            Lb: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Lb: hm,
              end: bm
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Lb: am.Lb,
              "on:begin": am.isTrulyOpeningTag,
              end: am.end
            }],
            subLanguage: "xml",
            contains: [{
              Lb: am.Lb,
              end: am.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, nm, {
          beginKeywords: "while if switch catch for"
        }, {
          Lb: "\\b(?!function)" + mm.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [jm, mm.inherit(mm.TITLE_MODE, {
            Lb: Um,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Jm, {
          match: "\\$" + Um,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [jm]
        }, om, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Zm, um, {
          match: /\$[(.]/
        }]
      }
    }

    function bm(mm) {
      const Hm = mm.regex,
        Um = hm(mm),
        Dm = dm,
        Bm = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Pm = {
          Lb: [/namespace/, /\s+/, mm.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        bm = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Bm
          },
          contains: [Um.exports.CLASS_REFERENCE]
        },
        am = {
          $pattern: dm,
          keyword: xm.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Am,
          built_in: Fm.concat(Bm),
          "variable.language": Lm
        },
        km = {
          className: "meta",
          Lb: "@" + Dm
        },
        Rm = (mm, Hm, Um) => {
          const dm = mm.contains.findIndex((mm => mm.label === Hm));
          if (-1 === dm) throw new Error("can not find mode to replace");
          mm.contains.splice(dm, 1, Um)
        };
      Object.assign(Um.keywords, am), Um.exports.PARAMS_CONTAINS.push(km);
      const lm = Um.contains.find((mm => "attr" === mm.scope)),
        Im = Object.assign({}, lm, {
          match: Hm.concat(Dm, Hm.lookahead(/\s*\?:/))
        });
      Um.exports.PARAMS_CONTAINS.push([Um.exports.CLASS_REFERENCE, lm, Im]), Um.contains = Um.contains.concat([km, Pm, bm, Im]), Rm(Um, "shebang", mm.SHEBANG()), Rm(Um, "use_strict", {
        className: "meta",
        relevance: 10,
        Lb: /^\s*['"]use strict['"]/
      });
      return Um.contains.find((mm => "func.def" === mm.label)).relevance = 0, Object.assign(Um, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Um
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);