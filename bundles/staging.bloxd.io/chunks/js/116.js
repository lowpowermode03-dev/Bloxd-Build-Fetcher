export const id = 116;
export const ids = [116];
export const modules = {
  8443: mm => {
    function xm(mm) {
      return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
        throw new Error("map is read-only")
      } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Qm => {
        const am = mm[Qm],
          Xm = typeof am;
        "object" !== Xm && "function" !== Xm || Object.isFrozen(am) || xm(am)
      })), mm
    }
    class Qm {
      constructor(mm) {
        void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function am(mm) {
      return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Xm(mm) {
      const xm = Object.create(null);
      for (const Om in mm) xm[Om] = mm[Om];
      for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
      return am.forEach((function(mm) {
        for (const Qm in mm) xm[Qm] = mm[Qm]
      })), xm
    }
    const Om = mm => !!mm.scope;
    class nm {
      constructor(mm, xm) {
        this.buffer = "", this.classPrefix = xm.classPrefix, mm.walk(this)
      }
      addText(mm) {
        this.buffer += am(mm)
      }
      openNode(mm) {
        if (!Om(mm)) return;
        const xm = ((mm, xm) => {
          let {
            prefix: Qm
          } = xm;
          if (mm.startsWith("language:")) return mm.replace("language:", "language-");
          if (mm.includes(".")) {
            const xm = mm.split(".");
            return [`${Qm}${xm.shift()}`, ...xm.map(((mm, xm) => `${mm}${"_".repeat(xm+1)}`))].join(" ")
          }
          return `${Qm}${mm}`
        })(mm.scope, {
          prefix: this.classPrefix
        });
        this.span(xm)
      }
      closeNode(mm) {
        Om(mm) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(mm) {
        this.buffer += `<span class="${mm}">`
      }
    }
    const gm = function() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const xm = {
        children: []
      };
      return Object.assign(xm, mm), xm
    };
    class Ym {
      constructor() {
        this.rootNode = gm(), this.stack = [this.rootNode]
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
        const xm = gm({
          scope: mm
        });
        this.add(xm), this.stack.push(xm)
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
      static _walk(mm, xm) {
        return "string" === typeof xm ? mm.addText(xm) : xm.children && (mm.openNode(xm), xm.children.forEach((xm => this._walk(mm, xm))), mm.closeNode(xm)), mm
      }
      static _collapse(mm) {
        "string" !== typeof mm && mm.children && (mm.children.every((mm => "string" === typeof mm)) ? mm.children = [mm.children.join("")] : mm.children.forEach((mm => {
          Ym._collapse(mm)
        })))
      }
    }
    class cm extends Ym {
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
      __addSublanguage(mm, xm) {
        const Qm = mm.root;
        xm && (Qm.scope = `language:${xm}`), this.add(Qm)
      }
      toHTML() {
        return new nm(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Km(mm) {
      return mm ? "string" === typeof mm ? mm : mm.source : null
    }

    function ym(mm) {
      return bm("(?=", mm, ")")
    }

    function em(mm) {
      return bm("(?:", mm, ")*")
    }

    function Fm(mm) {
      return bm("(?:", mm, ")?")
    }

    function bm() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      return xm.map((mm => Km(mm))).join("")
    }

    function Vm() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      const am = function(mm) {
        const xm = mm[mm.length - 1];
        return "object" === typeof xm && xm.constructor === Object ? (mm.splice(mm.length - 1, 1), xm) : {}
      }(xm);
      return "(" + (am.capture ? "" : "?:") + xm.map((mm => Km(mm))).join("|") + ")"
    }

    function Dm(mm) {
      return new RegExp(mm.toString() + "|").exec("").length - 1
    }
    const um = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Pm(mm, xm) {
      let {
        joinWith: Qm
      } = xm, am = 0;
      return mm.map((mm => {
        am += 1;
        const xm = am;
        let Qm = Km(mm),
          Xm = "";
        for (; Qm.length > 0;) {
          const mm = um.exec(Qm);
          if (!mm) {
            Xm += Qm;
            break
          }
          Xm += Qm.substring(0, mm.index), Qm = Qm.substring(mm.index + mm[0].length), "\\" === mm[0][0] && mm[1] ? Xm += "\\" + String(Number(mm[1]) + xm) : (Xm += mm[0], "(" === mm[0] && am++)
        }
        return Xm
      })).map((mm => `(${mm})`)).join(Qm)
    }
    const tm = "[a-zA-Z]\\w*",
      Jm = "[a-zA-Z_]\\w*",
      Am = "\\b\\d+(\\.\\d+)?",
      Zm = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      km = "\\b(0b[01]+)",
      om = {
        yy: "\\\\[\\s\\S]",
        relevance: 0
      },
      Sm = {
        scope: "string",
        yy: "'",
        end: "'",
        illegal: "\\n",
        contains: [om]
      },
      Tm = {
        scope: "string",
        yy: '"',
        end: '"',
        illegal: "\\n",
        contains: [om]
      },
      rm = function(mm, xm) {
        const Qm = Xm({
          scope: "comment",
          yy: mm,
          end: xm,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Qm.contains.push({
          scope: "doctag",
          yy: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const am = Vm("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Qm.contains.push({
          yy: bm(/[ ]+/, "(", am, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Qm
      },
      dm = rm("//", "$"),
      sm = rm("/\\*", "\\*/"),
      Gm = rm("#", "$"),
      fm = {
        scope: "number",
        yy: Am,
        relevance: 0
      },
      hm = {
        scope: "number",
        yy: Zm,
        relevance: 0
      },
      Um = {
        scope: "number",
        yy: km,
        relevance: 0
      },
      Nm = {
        scope: "regexp",
        yy: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [om, {
          yy: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [om]
        }]
      },
      wm = {
        scope: "title",
        yy: tm,
        relevance: 0
      },
      Im = {
        scope: "title",
        yy: Jm,
        relevance: 0
      },
      Em = {
        yy: "\\.\\s*" + Jm,
        relevance: 0
      };
    var Bm = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Sm,
      BACKSLASH_ESCAPE: om,
      BINARY_NUMBER_MODE: Um,
      BINARY_NUMBER_RE: km,
      COMMENT: rm,
      C_BLOCK_COMMENT_MODE: sm,
      C_LINE_COMMENT_MODE: dm,
      C_NUMBER_MODE: hm,
      C_NUMBER_RE: Zm,
      END_SAME_AS_BEGIN: function(mm) {
        return Object.assign(mm, {
          "on:begin": (mm, xm) => {
            xm.data._beginMatch = mm[1]
          },
          "on:end": (mm, xm) => {
            xm.data._beginMatch !== mm[1] && xm.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Gm,
      IDENT_RE: tm,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Em,
      NUMBER_MODE: fm,
      NUMBER_RE: Am,
      PHRASAL_WORDS_MODE: {
        yy: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Tm,
      REGEXP_MODE: Nm,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const xm = /^#![ ]*\//;
        return mm.binary && (mm.yy = bm(xm, /.*\b/, mm.binary, /\b.*/)), Xm({
          scope: "meta",
          yy: xm,
          end: /$/,
          relevance: 0,
          "on:begin": (mm, xm) => {
            0 !== mm.index && xm.ignoreMatch()
          }
        }, mm)
      },
      TITLE_MODE: wm,
      UNDERSCORE_IDENT_RE: Jm,
      UNDERSCORE_TITLE_MODE: Im
    });

    function pm(mm, xm) {
      "." === mm.input[mm.index - 1] && xm.ignoreMatch()
    }

    function lm(mm, xm) {
      void 0 !== mm.className && (mm.scope = mm.className, delete mm.className)
    }

    function Mm(mm, xm) {
      xm && mm.beginKeywords && (mm.yy = "\\b(" + mm.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", mm.__beforeBegin = pm, mm.keywords = mm.keywords || mm.beginKeywords, delete mm.beginKeywords, void 0 === mm.relevance && (mm.relevance = 0))
    }

    function im(mm, xm) {
      Array.isArray(mm.illegal) && (mm.illegal = Vm(...mm.illegal))
    }

    function Wm(mm, xm) {
      if (mm.match) {
        if (mm.yy || mm.end) throw new Error("begin & end are not supported with match");
        mm.yy = mm.match, delete mm.match
      }
    }

    function jm(mm, xm) {
      void 0 === mm.relevance && (mm.relevance = 1)
    }
    const qm = (mm, xm) => {
        if (!mm.beforeMatch) return;
        if (mm.starts) throw new Error("beforeMatch cannot be used with starts");
        const Qm = Object.assign({}, mm);
        Object.keys(mm).forEach((xm => {
          delete mm[xm]
        })), mm.keywords = Qm.keywords, mm.yy = bm(Qm.beforeMatch, ym(Qm.yy)), mm.starts = {
          relevance: 0,
          contains: [Object.assign(Qm, {
            endsParent: !0
          })]
        }, mm.relevance = 0, delete Qm.beforeMatch
      },
      zm = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Lm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const am = Object.create(null);
      return "string" === typeof mm ? Xm(Qm, mm.split(" ")) : Array.isArray(mm) ? Xm(Qm, mm) : Object.keys(mm).forEach((function(Qm) {
        Object.assign(am, Lm(mm[Qm], xm, Qm))
      })), am;

      function Xm(mm, Qm) {
        xm && (Qm = Qm.map((mm => mm.toLowerCase()))), Qm.forEach((function(xm) {
          const Qm = xm.split("|");
          am[Qm[0]] = [mm, Cm(Qm[0], Qm[1])]
        }))
      }
    }

    function Cm(mm, xm) {
      return xm ? Number(xm) : function(mm) {
        return zm.includes(mm.toLowerCase())
      }(mm) ? 0 : 1
    }
    const Rm = {},
      Hm = mm => {
        console.error(mm)
      },
      mx = function(mm) {
        for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
        console.log(`WARN: ${mm}`, ...Qm)
      },
      xx = (mm, xm) => {
        Rm[`${mm}/${xm}`] || (console.log(`Deprecated as of ${mm}. ${xm}`), Rm[`${mm}/${xm}`] = !0)
      },
      Qx = new Error;

    function ax(mm, xm, Qm) {
      let {
        key: am
      } = Qm, Xm = 0;
      const Om = mm[am],
        nm = {},
        gm = {};
      for (let Ym = 1; Ym <= xm.length; Ym++) gm[Ym + Xm] = Om[Ym], nm[Ym + Xm] = !0, Xm += Dm(xm[Ym - 1]);
      mm[am] = gm, mm[am]._emit = nm, mm[am]._multi = !0
    }

    function Xx(mm) {
      ! function(mm) {
        mm.scope && "object" === typeof mm.scope && null !== mm.scope && (mm.beginScope = mm.scope, delete mm.scope)
      }(mm), "string" === typeof mm.beginScope && (mm.beginScope = {
          _wrap: mm.beginScope
        }), "string" === typeof mm.endScope && (mm.endScope = {
          _wrap: mm.endScope
        }),
        function(mm) {
          if (Array.isArray(mm.yy)) {
            if (mm.skip || mm.excludeBegin || mm.returnBegin) throw Hm("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), Qx;
            if ("object" !== typeof mm.beginScope || null === mm.beginScope) throw Hm("beginScope must be object"), Qx;
            ax(mm, mm.yy, {
              key: "beginScope"
            }), mm.yy = Pm(mm.yy, {
              joinWith: ""
            })
          }
        }(mm),
        function(mm) {
          if (Array.isArray(mm.end)) {
            if (mm.skip || mm.excludeEnd || mm.returnEnd) throw Hm("skip, excludeEnd, returnEnd not compatible with endScope: {}"), Qx;
            if ("object" !== typeof mm.endScope || null === mm.endScope) throw Hm("endScope must be object"), Qx;
            ax(mm, mm.end, {
              key: "endScope"
            }), mm.end = Pm(mm.end, {
              joinWith: ""
            })
          }
        }(mm)
    }

    function Ox(mm) {
      function xm(xm, Qm) {
        return new RegExp(Km(xm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Qm ? "g" : ""))
      }
      class Qm {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(mm, xm) {
          xm.position = this.position++, this.matchIndexes[this.matchAt] = xm, this.regexes.push([xm, mm]), this.matchAt += Dm(mm) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const mm = this.regexes.map((mm => mm[1]));
          this.matcherRe = xm(Pm(mm, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(mm) {
          this.matcherRe.lastIndex = this.lastIndex;
          const xm = this.matcherRe.exec(mm);
          if (!xm) return null;
          const Qm = xm.findIndex(((mm, xm) => xm > 0 && void 0 !== mm)),
            am = this.matchIndexes[Qm];
          return xm.splice(0, Qm), Object.assign(xm, am)
        }
      }
      class am {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(mm) {
          if (this.multiRegexes[mm]) return this.multiRegexes[mm];
          const xm = new Qm;
          return this.rules.slice(mm).forEach((mm => {
            let [Qm, am] = mm;
            return xm.addRule(Qm, am)
          })), xm.compile(), this.multiRegexes[mm] = xm, xm
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(mm, xm) {
          this.rules.push([mm, xm]), "yy" === xm.type && this.count++
        }
        exec(mm) {
          const xm = this.getMatcher(this.regexIndex);
          xm.lastIndex = this.lastIndex;
          let Qm = xm.exec(mm);
          if (this.resumingScanAtSamePosition())
            if (Qm && Qm.index === this.lastIndex);
            else {
              const xm = this.getMatcher(0);
              xm.lastIndex = this.lastIndex + 1, Qm = xm.exec(mm)
            } return Qm && (this.regexIndex += Qm.position + 1, this.regexIndex === this.count && this.considerAll()), Qm
        }
      }
      if (mm.compilerExtensions || (mm.compilerExtensions = []), mm.contains && mm.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return mm.classNameAliases = Xm(mm.classNameAliases || {}),
        function Qm(Om, nm) {
          const gm = Om;
          if (Om.isCompiled) return gm;
          [lm, Wm, Xx, qm].forEach((mm => mm(Om, nm))), mm.compilerExtensions.forEach((mm => mm(Om, nm))), Om.__beforeBegin = null, [Mm, im, jm].forEach((mm => mm(Om, nm))), Om.isCompiled = !0;
          let Ym = null;
          return "object" === typeof Om.keywords && Om.keywords.$pattern && (Om.keywords = Object.assign({}, Om.keywords), Ym = Om.keywords.$pattern, delete Om.keywords.$pattern), Ym = Ym || /\w+/, Om.keywords && (Om.keywords = Lm(Om.keywords, mm.case_insensitive)), gm.keywordPatternRe = xm(Ym, !0), nm && (Om.yy || (Om.yy = /\B|\b/), gm.beginRe = xm(gm.yy), Om.end || Om.endsWithParent || (Om.end = /\B|\b/), Om.end && (gm.endRe = xm(gm.end)), gm.terminatorEnd = Km(gm.end) || "", Om.endsWithParent && nm.terminatorEnd && (gm.terminatorEnd += (Om.end ? "|" : "") + nm.terminatorEnd)), Om.illegal && (gm.illegalRe = xm(Om.illegal)), Om.contains || (Om.contains = []), Om.contains = [].concat(...Om.contains.map((function(mm) {
            return function(mm) {
              mm.variants && !mm.cachedVariants && (mm.cachedVariants = mm.variants.map((function(xm) {
                return Xm(mm, {
                  variants: null
                }, xm)
              })));
              if (mm.cachedVariants) return mm.cachedVariants;
              if (nx(mm)) return Xm(mm, {
                starts: mm.starts ? Xm(mm.starts) : null
              });
              if (Object.isFrozen(mm)) return Xm(mm);
              return mm
            }("self" === mm ? Om : mm)
          }))), Om.contains.forEach((function(mm) {
            Qm(mm, gm)
          })), Om.starts && Qm(Om.starts, nm), gm.matcher = function(mm) {
            const xm = new am;
            return mm.contains.forEach((mm => xm.addRule(mm.yy, {
              rule: mm,
              type: "yy"
            }))), mm.terminatorEnd && xm.addRule(mm.terminatorEnd, {
              type: "end"
            }), mm.illegal && xm.addRule(mm.illegal, {
              type: "illegal"
            }), xm
          }(gm), gm
        }(mm)
    }

    function nx(mm) {
      return !!mm && (mm.endsWithParent || nx(mm.starts))
    }
    class gx extends Error {
      constructor(mm, xm) {
        super(mm), this.name = "HTMLInjectionError", this.html = xm
      }
    }
    const Yx = am,
      vx = Xm,
      cx = Symbol("nomatch"),
      Kx = function(mm) {
        const am = Object.create(null),
          Xm = Object.create(null),
          Om = [];
        let nm = !0;
        const gm = "Could not find the language '{}', did you forget to load/include a language module?",
          Ym = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Km = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: cm
        };

        function Dm(mm) {
          return Km.noHighlightRe.test(mm)
        }

        function um(mm, xm, Qm) {
          let am = "",
            Xm = "";
          "object" === typeof xm ? (am = mm, Qm = xm.ignoreIllegals, Xm = xm.language) : (xx("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xx("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Xm = mm, am = xm), void 0 === Qm && (Qm = !0);
          const Om = {
            code: am,
            language: Xm
          };
          Tm("before:highlight", Om);
          const nm = Om.result ? Om.result : Pm(Om.language, Om.code, Qm);
          return nm.code = Om.code, Tm("after:highlight", nm), nm
        }

        function Pm(mm, xm, Xm, Om) {
          const Ym = Object.create(null);

          function cm() {
            if (!Tm.keywords) return void dm.addText(sm);
            let mm = 0;
            Tm.keywordPatternRe.lastIndex = 0;
            let xm = Tm.keywordPatternRe.exec(sm),
              Qm = "";
            for (; xm;) {
              Qm += sm.substring(mm, xm.index);
              const Xm = Zm.case_insensitive ? xm[0].toLowerCase() : xm[0],
                Om = (am = Xm, Tm.keywords[am]);
              if (Om) {
                const [mm, am] = Om;
                if (dm.addText(Qm), Qm = "", Ym[Xm] = (Ym[Xm] || 0) + 1, Ym[Xm] <= 7 && (Gm += am), mm.startsWith("_")) Qm += xm[0];
                else {
                  const Qm = Zm.classNameAliases[mm] || mm;
                  em(xm[0], Qm)
                }
              } else Qm += xm[0];
              mm = Tm.keywordPatternRe.lastIndex, xm = Tm.keywordPatternRe.exec(sm)
            }
            var am;
            Qm += sm.substring(mm), dm.addText(Qm)
          }

          function ym() {
            null != Tm.subLanguage ? function() {
              if ("" === sm) return;
              let mm = null;
              if ("string" === typeof Tm.subLanguage) {
                if (!am[Tm.subLanguage]) return void dm.addText(sm);
                mm = Pm(Tm.subLanguage, sm, !0, rm[Tm.subLanguage]), rm[Tm.subLanguage] = mm._top
              } else mm = tm(sm, Tm.subLanguage.length ? Tm.subLanguage : null);
              Tm.relevance > 0 && (Gm += mm.relevance), dm.__addSublanguage(mm._emitter, mm.language)
            }() : cm(), sm = ""
          }

          function em(mm, xm) {
            "" !== mm && (dm.startScope(xm), dm.addText(mm), dm.endScope())
          }

          function Fm(mm, xm) {
            let Qm = 1;
            const am = xm.length - 1;
            for (; Qm <= am;) {
              if (!mm._emit[Qm]) {
                Qm++;
                continue
              }
              const am = Zm.classNameAliases[mm[Qm]] || mm[Qm],
                Xm = xm[Qm];
              am ? em(Xm, am) : (sm = Xm, cm(), sm = ""), Qm++
            }
          }

          function bm(mm, xm) {
            return mm.scope && "string" === typeof mm.scope && dm.openNode(Zm.classNameAliases[mm.scope] || mm.scope), mm.beginScope && (mm.beginScope._wrap ? (em(sm, Zm.classNameAliases[mm.beginScope._wrap] || mm.beginScope._wrap), sm = "") : mm.beginScope._multi && (Fm(mm.beginScope, xm), sm = "")), Tm = Object.create(mm, {
              parent: {
                value: Tm
              }
            }), Tm
          }

          function Vm(mm, xm, am) {
            let Xm = function(mm, xm) {
              const Qm = mm && mm.exec(xm);
              return Qm && 0 === Qm.index
            }(mm.endRe, am);
            if (Xm) {
              if (mm["on:end"]) {
                const am = new Qm(mm);
                mm["on:end"](xm, am), am.isMatchIgnored && (Xm = !1)
              }
              if (Xm) {
                for (; mm.endsParent && mm.parent;) mm = mm.parent;
                return mm
              }
            }
            if (mm.endsWithParent) return Vm(mm.parent, xm, am)
          }

          function Dm(mm) {
            return 0 === Tm.matcher.regexIndex ? (sm += mm[0], 1) : (Um = !0, 0)
          }

          function um(mm) {
            const Qm = mm[0],
              am = xm.substring(mm.index),
              Xm = Vm(Tm, mm, am);
            if (!Xm) return cx;
            const Om = Tm;
            Tm.endScope && Tm.endScope._wrap ? (ym(), em(Qm, Tm.endScope._wrap)) : Tm.endScope && Tm.endScope._multi ? (ym(), Fm(Tm.endScope, mm)) : Om.skip ? sm += Qm : (Om.returnEnd || Om.excludeEnd || (sm += Qm), ym(), Om.excludeEnd && (sm = Qm));
            do {
              Tm.scope && dm.closeNode(), Tm.skip || Tm.subLanguage || (Gm += Tm.relevance), Tm = Tm.parent
            } while (Tm !== Xm.parent);
            return Xm.starts && bm(Xm.starts, mm), Om.returnEnd ? 0 : Qm.length
          }
          let Jm = {};

          function Am(am, Om) {
            const gm = Om && Om[0];
            if (sm += am, null == gm) return ym(), 0;
            if ("yy" === Jm.type && "end" === Om.type && Jm.index === Om.index && "" === gm) {
              if (sm += xm.slice(Om.index, Om.index + 1), !nm) {
                const xm = new Error(`0 width match regex (${mm})`);
                throw xm.languageName = mm, xm.badRule = Jm.rule, xm
              }
              return 1
            }
            if (Jm = Om, "yy" === Om.type) return function(mm) {
              const xm = mm[0],
                am = mm.rule,
                Xm = new Qm(am),
                Om = [am.__beforeBegin, am["on:begin"]];
              for (const Qm of Om)
                if (Qm && (Qm(mm, Xm), Xm.isMatchIgnored)) return Dm(xm);
              return am.skip ? sm += xm : (am.excludeBegin && (sm += xm), ym(), am.returnBegin || am.excludeBegin || (sm = xm)), bm(am, mm), am.returnBegin ? 0 : xm.length
            }(Om);
            if ("illegal" === Om.type && !Xm) {
              const mm = new Error('Illegal lexeme "' + gm + '" for mode "' + (Tm.scope || "<unnamed>") + '"');
              throw mm.mode = Tm, mm
            }
            if ("end" === Om.type) {
              const mm = um(Om);
              if (mm !== cx) return mm
            }
            if ("illegal" === Om.type && "" === gm) return sm += "\n", 1;
            if (hm > 1e5 && hm > 3 * Om.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return sm += gm, gm.length
          }
          const Zm = km(mm);
          if (!Zm) throw Hm(gm.replace("{}", mm)), new Error('Unknown language: "' + mm + '"');
          const om = Ox(Zm);
          let Sm = "",
            Tm = Om || om;
          const rm = {},
            dm = new Km.__emitter(Km);
          ! function() {
            const mm = [];
            for (let xm = Tm; xm !== Zm; xm = xm.parent) xm.scope && mm.unshift(xm.scope);
            mm.forEach((mm => dm.openNode(mm)))
          }();
          let sm = "",
            Gm = 0,
            fm = 0,
            hm = 0,
            Um = !1;
          try {
            if (Zm.__emitTokens) Zm.__emitTokens(xm, dm);
            else {
              for (Tm.matcher.considerAll();;) {
                hm++, Um ? Um = !1 : Tm.matcher.considerAll(), Tm.matcher.lastIndex = fm;
                const mm = Tm.matcher.exec(xm);
                if (!mm) break;
                const Qm = Am(xm.substring(fm, mm.index), mm);
                fm = mm.index + Qm
              }
              Am(xm.substring(fm))
            }
            return dm.finalize(), Sm = dm.toHTML(), {
              language: mm,
              value: Sm,
              relevance: Gm,
              illegal: !1,
              _emitter: dm,
              _top: Tm
            }
          } catch (Nm) {
            if (Nm.message && Nm.message.includes("Illegal")) return {
              language: mm,
              value: Yx(xm),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Nm.message,
                index: fm,
                context: xm.slice(fm - 100, fm + 100),
                mode: Nm.mode,
                resultSoFar: Sm
              },
              _emitter: dm
            };
            if (nm) return {
              language: mm,
              value: Yx(xm),
              illegal: !1,
              relevance: 0,
              errorRaised: Nm,
              _emitter: dm,
              _top: Tm
            };
            throw Nm
          }
        }

        function tm(mm, xm) {
          xm = xm || Km.languages || Object.keys(am);
          const Qm = function(mm) {
              const xm = {
                value: Yx(mm),
                illegal: !1,
                relevance: 0,
                _top: Ym,
                _emitter: new Km.__emitter(Km)
              };
              return xm._emitter.addText(mm), xm
            }(mm),
            Xm = xm.filter(km).filter(Sm).map((xm => Pm(xm, mm, !1)));
          Xm.unshift(Qm);
          const Om = Xm.sort(((mm, xm) => {
              if (mm.relevance !== xm.relevance) return xm.relevance - mm.relevance;
              if (mm.language && xm.language) {
                if (km(mm.language).supersetOf === xm.language) return 1;
                if (km(xm.language).supersetOf === mm.language) return -1
              }
              return 0
            })),
            [nm, gm] = Om,
            cm = nm;
          return cm.secondBest = gm, cm
        }

        function Jm(mm) {
          let xm = null;
          const Qm = function(mm) {
            let xm = mm.className + " ";
            xm += mm.parentNode ? mm.parentNode.className : "";
            const Qm = Km.languageDetectRe.exec(xm);
            if (Qm) {
              const xm = km(Qm[1]);
              return xm || (mx(gm.replace("{}", Qm[1])), mx("Falling back to no-highlight mode for this block.", mm)), xm ? Qm[1] : "no-highlight"
            }
            return xm.split(/\s+/).find((mm => Dm(mm) || km(mm)))
          }(mm);
          if (Dm(Qm)) return;
          if (Tm("before:highlightElement", {
              el: mm,
              language: Qm
            }), mm.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", mm);
          if (mm.children.length > 0 && (Km.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(mm)), Km.throwUnescapedHTML)) {
            throw new gx("One of your code blocks includes unescaped HTML.", mm.innerHTML)
          }
          xm = mm;
          const am = xm.textContent,
            Om = Qm ? um(am, {
              language: Qm,
              ignoreIllegals: !0
            }) : tm(am);
          mm.innerHTML = Om.value, mm.dataset.highlighted = "yes",
            function(mm, xm, Qm) {
              const am = xm && Xm[xm] || Qm;
              mm.classList.add("hljs"), mm.classList.add(`language-${am}`)
            }(mm, Qm, Om.language), mm.result = {
              language: Om.language,
              re: Om.relevance,
              relevance: Om.relevance
            }, Om.secondBest && (mm.secondBest = {
              language: Om.secondBest.language,
              relevance: Om.secondBest.relevance
            }), Tm("after:highlightElement", {
              el: mm,
              result: Om,
              text: am
            })
        }
        let Am = !1;

        function Zm() {
          if ("loading" === document.readyState) return Am || window.addEventListener("DOMContentLoaded", (function() {
            Zm()
          }), !1), void(Am = !0);
          document.querySelectorAll(Km.cssSelector).forEach(Jm)
        }

        function km(mm) {
          return mm = (mm || "").toLowerCase(), am[mm] || am[Xm[mm]]
        }

        function om(mm, xm) {
          let {
            languageName: Qm
          } = xm;
          "string" === typeof mm && (mm = [mm]), mm.forEach((mm => {
            Xm[mm.toLowerCase()] = Qm
          }))
        }

        function Sm(mm) {
          const xm = km(mm);
          return xm && !xm.disableAutodetect
        }

        function Tm(mm, xm) {
          const Qm = mm;
          Om.forEach((function(mm) {
            mm[Qm] && mm[Qm](xm)
          }))
        }
        Object.assign(mm, {
          highlight: um,
          highlightAuto: tm,
          highlightAll: Zm,
          highlightElement: Jm,
          highlightBlock: function(mm) {
            return xx("10.7.0", "highlightBlock will be removed entirely in v12.0"), xx("10.7.0", "Please use highlightElement now."), Jm(mm)
          },
          configure: function(mm) {
            Km = vx(Km, mm)
          },
          initHighlighting: () => {
            Zm(), xx("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Zm(), xx("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(xm, Qm) {
            let Xm = null;
            try {
              Xm = Qm(mm)
            } catch (Om) {
              if (Hm("Language definition for '{}' could not be registered.".replace("{}", xm)), !nm) throw Om;
              Hm(Om), Xm = Ym
            }
            Xm.name || (Xm.name = xm), am[xm] = Xm, Xm.rawDefinition = Qm.bind(null, mm), Xm.aliases && om(Xm.aliases, {
              languageName: xm
            })
          },
          unregisterLanguage: function(mm) {
            delete am[mm];
            for (const xm of Object.keys(Xm)) Xm[xm] === mm && delete Xm[xm]
          },
          listLanguages: function() {
            return Object.keys(am)
          },
          getLanguage: km,
          registerAliases: om,
          autoDetection: Sm,
          inherit: vx,
          addPlugin: function(mm) {
            ! function(mm) {
              mm["before:highlightBlock"] && !mm["before:highlightElement"] && (mm["before:highlightElement"] = xm => {
                mm["before:highlightBlock"](Object.assign({
                  block: xm.el
                }, xm))
              }), mm["after:highlightBlock"] && !mm["after:highlightElement"] && (mm["after:highlightElement"] = xm => {
                mm["after:highlightBlock"](Object.assign({
                  block: xm.el
                }, xm))
              })
            }(mm), Om.push(mm)
          },
          removePlugin: function(mm) {
            const xm = Om.indexOf(mm); - 1 !== xm && Om.splice(xm, 1)
          }
        }), mm.debugMode = function() {
          nm = !1
        }, mm.safeMode = function() {
          nm = !0
        }, mm.versionString = "11.11.1", mm.regex = {
          concat: bm,
          lookahead: ym,
          either: Vm,
          optional: Fm,
          anyNumberOfTimes: em
        };
        for (const Qm in Bm) "object" === typeof Bm[Qm] && xm(Bm[Qm]);
        return Object.assign(mm, Bm), mm
      },
      yx = Kx({});
    yx.newInstance = () => Kx({}), mm.exports = yx, yx.HighlightJS = yx, yx.default = yx
  },
  8440: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    const am = Qm(8443)
  },
  8450: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    const am = "[A-Za-z$_][0-9A-Za-z$_]*",
      Xm = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Om = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nm = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gm = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ym = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      cm = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Km = [].concat(Ym, nm, gm);

    function ym(mm) {
      const xm = mm.regex,
        Qm = am,
        ym = "<>",
        em = "</>",
        Fm = {
          yy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (mm, xm) => {
            const Qm = mm[0].length + mm.index,
              am = mm.input[Qm];
            if ("<" === am || "," === am) return void xm.ignoreMatch();
            let Xm;
            ">" === am && (((mm, xm) => {
              let {
                after: Qm
              } = xm;
              const am = "</" + mm[0].slice(1);
              return -1 !== mm.input.indexOf(am, Qm)
            })(mm, {
              after: Qm
            }) || xm.ignoreMatch());
            const Om = mm.input.substring(Qm);
            ((Xm = Om.match(/^\s*=/)) || (Xm = Om.match(/^\s+extends\s+/)) && 0 === Xm.index) && xm.ignoreMatch()
          }
        },
        bm = {
          $pattern: am,
          keyword: Xm,
          literal: Om,
          built_in: Km,
          "variable.language": cm
        },
        Vm = "[0-9](_?[0-9])*",
        Dm = `\\.(${Vm})`,
        um = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Pm = {
          className: "number",
          variants: [{
            yy: `(\\b(${um})((${Dm})|\\.)?|(${Dm}))[eE][+-]?(${Vm})\\b`
          }, {
            yy: `\\b(${um})\\b((${Dm})\\b|\\.)?|(${Dm})\\b`
          }, {
            yy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            yy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            yy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            yy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            yy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        tm = {
          className: "subst",
          yy: "\\$\\{",
          end: "\\}",
          keywords: bm,
          contains: []
        },
        Jm = {
          yy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "xml"
          }
        },
        Am = {
          yy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "css"
          }
        },
        Zm = {
          yy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "graphql"
          }
        },
        km = {
          className: "string",
          yy: "`",
          end: "`",
          contains: [mm.BACKSLASH_ESCAPE, tm]
        },
        om = {
          className: "comment",
          variants: [mm.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              yy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                yy: "@[A-Za-z]+"
              }, {
                className: "type",
                yy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                yy: Qm + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                yy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), mm.C_BLOCK_COMMENT_MODE, mm.C_LINE_COMMENT_MODE]
        },
        Sm = [mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, Jm, Am, Zm, km, {
          match: /\$\d+/
        }, Pm];
      tm.contains = Sm.concat({
        yy: /\{/,
        end: /\}/,
        keywords: bm,
        contains: ["self"].concat(Sm)
      });
      const Tm = [].concat(om, tm.contains),
        rm = Tm.concat([{
          yy: /(\s*)\(/,
          end: /\)/,
          keywords: bm,
          contains: ["self"].concat(Tm)
        }]),
        dm = {
          className: "params",
          yy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: bm,
          contains: rm
        },
        sm = {
          variants: [{
            match: [/class/, /\s+/, Qm, /\s+/, /extends/, /\s+/, xm.concat(Qm, "(", xm.concat(/\./, Qm), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Qm],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Gm = {
          relevance: 0,
          match: xm.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nm, ...gm]
          }
        },
        fm = {
          variants: [{
            match: [/function/, /\s+/, Qm, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dm],
          illegal: /%/
        };
      const hm = {
        match: xm.concat(/\b/, (Um = [...Ym, "super", "import"].map((mm => `${mm}\\s*\\(`)), xm.concat("(?!", Um.join("|"), ")")), Qm, xm.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Um;
      const Nm = {
          yy: xm.concat(/\./, xm.lookahead(xm.concat(Qm, /(?![0-9A-Za-z$_(])/))),
          end: Qm,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        wm = {
          match: [/get|set/, /\s+/, Qm, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            yy: /\(\)/
          }, dm]
        },
        Im = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + mm.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Em = {
          match: [/const|var|let/, /\s+/, Qm, /\s*/, /=\s*/, /(async\s*)?/, xm.lookahead(Im)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dm]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: bm,
        exports: {
          PARAMS_CONTAINS: rm,
          CLASS_REFERENCE: Gm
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
          yy: /^\s*['"]use (strict|asm)['"]/
        }, mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, Jm, Am, Zm, km, om, {
          match: /\$\d+/
        }, Pm, Gm, {
          scope: "attr",
          match: Qm + xm.lookahead(":"),
          relevance: 0
        }, Em, {
          yy: "(" + mm.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [om, mm.REGEXP_MODE, {
            className: "function",
            yy: Im,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                yy: mm.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                yy: /\(\s*\)/,
                skip: !0
              }, {
                yy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: bm,
                contains: rm
              }]
            }]
          }, {
            yy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              yy: ym,
              end: em
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              yy: Fm.yy,
              "on:begin": Fm.isTrulyOpeningTag,
              end: Fm.end
            }],
            subLanguage: "xml",
            contains: [{
              yy: Fm.yy,
              end: Fm.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, fm, {
          beginKeywords: "while if switch catch for"
        }, {
          yy: "\\b(?!function)" + mm.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dm, mm.inherit(mm.TITLE_MODE, {
            yy: Qm,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Nm, {
          match: "\\$" + Qm,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dm]
        }, hm, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, sm, wm, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8453: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    const am = "[A-Za-z$_][0-9A-Za-z$_]*",
      Xm = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Om = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      nm = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      gm = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ym = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      cm = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Km = [].concat(Ym, nm, gm);

    function ym(mm) {
      const xm = mm.regex,
        Qm = am,
        ym = "<>",
        em = "</>",
        Fm = {
          yy: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (mm, xm) => {
            const Qm = mm[0].length + mm.index,
              am = mm.input[Qm];
            if ("<" === am || "," === am) return void xm.ignoreMatch();
            let Xm;
            ">" === am && (((mm, xm) => {
              let {
                after: Qm
              } = xm;
              const am = "</" + mm[0].slice(1);
              return -1 !== mm.input.indexOf(am, Qm)
            })(mm, {
              after: Qm
            }) || xm.ignoreMatch());
            const Om = mm.input.substring(Qm);
            ((Xm = Om.match(/^\s*=/)) || (Xm = Om.match(/^\s+extends\s+/)) && 0 === Xm.index) && xm.ignoreMatch()
          }
        },
        bm = {
          $pattern: am,
          keyword: Xm,
          literal: Om,
          built_in: Km,
          "variable.language": cm
        },
        Vm = "[0-9](_?[0-9])*",
        Dm = `\\.(${Vm})`,
        um = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Pm = {
          className: "number",
          variants: [{
            yy: `(\\b(${um})((${Dm})|\\.)?|(${Dm}))[eE][+-]?(${Vm})\\b`
          }, {
            yy: `\\b(${um})\\b((${Dm})\\b|\\.)?|(${Dm})\\b`
          }, {
            yy: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            yy: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            yy: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            yy: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            yy: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        tm = {
          className: "subst",
          yy: "\\$\\{",
          end: "\\}",
          keywords: bm,
          contains: []
        },
        Jm = {
          yy: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "xml"
          }
        },
        Am = {
          yy: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "css"
          }
        },
        Zm = {
          yy: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [mm.BACKSLASH_ESCAPE, tm],
            subLanguage: "graphql"
          }
        },
        km = {
          className: "string",
          yy: "`",
          end: "`",
          contains: [mm.BACKSLASH_ESCAPE, tm]
        },
        om = {
          className: "comment",
          variants: [mm.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              yy: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                yy: "@[A-Za-z]+"
              }, {
                className: "type",
                yy: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                yy: Qm + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                yy: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), mm.C_BLOCK_COMMENT_MODE, mm.C_LINE_COMMENT_MODE]
        },
        Sm = [mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, Jm, Am, Zm, km, {
          match: /\$\d+/
        }, Pm];
      tm.contains = Sm.concat({
        yy: /\{/,
        end: /\}/,
        keywords: bm,
        contains: ["self"].concat(Sm)
      });
      const Tm = [].concat(om, tm.contains),
        rm = Tm.concat([{
          yy: /(\s*)\(/,
          end: /\)/,
          keywords: bm,
          contains: ["self"].concat(Tm)
        }]),
        dm = {
          className: "params",
          yy: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: bm,
          contains: rm
        },
        sm = {
          variants: [{
            match: [/class/, /\s+/, Qm, /\s+/, /extends/, /\s+/, xm.concat(Qm, "(", xm.concat(/\./, Qm), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Qm],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Gm = {
          relevance: 0,
          match: xm.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...nm, ...gm]
          }
        },
        fm = {
          variants: [{
            match: [/function/, /\s+/, Qm, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dm],
          illegal: /%/
        };
      const hm = {
        match: xm.concat(/\b/, (Um = [...Ym, "super", "import"].map((mm => `${mm}\\s*\\(`)), xm.concat("(?!", Um.join("|"), ")")), Qm, xm.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Um;
      const Nm = {
          yy: xm.concat(/\./, xm.lookahead(xm.concat(Qm, /(?![0-9A-Za-z$_(])/))),
          end: Qm,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        wm = {
          match: [/get|set/, /\s+/, Qm, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            yy: /\(\)/
          }, dm]
        },
        Im = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + mm.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Em = {
          match: [/const|var|let/, /\s+/, Qm, /\s*/, /=\s*/, /(async\s*)?/, xm.lookahead(Im)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dm]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: bm,
        exports: {
          PARAMS_CONTAINS: rm,
          CLASS_REFERENCE: Gm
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
          yy: /^\s*['"]use (strict|asm)['"]/
        }, mm.APOS_STRING_MODE, mm.QUOTE_STRING_MODE, Jm, Am, Zm, km, om, {
          match: /\$\d+/
        }, Pm, Gm, {
          scope: "attr",
          match: Qm + xm.lookahead(":"),
          relevance: 0
        }, Em, {
          yy: "(" + mm.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [om, mm.REGEXP_MODE, {
            className: "function",
            yy: Im,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                yy: mm.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                yy: /\(\s*\)/,
                skip: !0
              }, {
                yy: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: bm,
                contains: rm
              }]
            }]
          }, {
            yy: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              yy: ym,
              end: em
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              yy: Fm.yy,
              "on:begin": Fm.isTrulyOpeningTag,
              end: Fm.end
            }],
            subLanguage: "xml",
            contains: [{
              yy: Fm.yy,
              end: Fm.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, fm, {
          beginKeywords: "while if switch catch for"
        }, {
          yy: "\\b(?!function)" + mm.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dm, mm.inherit(mm.TITLE_MODE, {
            yy: Qm,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Nm, {
          match: "\\$" + Qm,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dm]
        }, hm, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, sm, wm, {
          match: /\$[(.]/
        }]
      }
    }

    function em(mm) {
      const xm = mm.regex,
        Qm = ym(mm),
        nm = am,
        gm = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Ym = {
          yy: [/namespace/, /\s+/, mm.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        em = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: gm
          },
          contains: [Qm.exports.CLASS_REFERENCE]
        },
        Fm = {
          $pattern: am,
          keyword: Xm.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Om,
          built_in: Km.concat(gm),
          "variable.language": cm
        },
        bm = {
          className: "meta",
          yy: "@" + nm
        },
        Vm = (mm, xm, Qm) => {
          const am = mm.contains.findIndex((mm => mm.label === xm));
          if (-1 === am) throw new Error("can not find mode to replace");
          mm.contains.splice(am, 1, Qm)
        };
      Object.assign(Qm.keywords, Fm), Qm.exports.PARAMS_CONTAINS.push(bm);
      const Dm = Qm.contains.find((mm => "attr" === mm.scope)),
        um = Object.assign({}, Dm, {
          match: xm.concat(nm, xm.lookahead(/\s*\?:/))
        });
      Qm.exports.PARAMS_CONTAINS.push([Qm.exports.CLASS_REFERENCE, Dm, um]), Qm.contains = Qm.contains.concat([bm, Ym, em, um]), Vm(Qm, "shebang", mm.SHEBANG()), Vm(Qm, "use_strict", {
        className: "meta",
        relevance: 10,
        yy: /^\s*['"]use strict['"]/
      });
      return Qm.contains.find((mm => "func.def" === mm.label)).relevance = 0, Object.assign(Qm, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Qm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);