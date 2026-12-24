export const id = 114;
export const ids = [114];
export const modules = {
  8025: ii => {
    function ui(ii) {
      return ii instanceof Map ? ii.clear = ii.delete = ii.set = function() {
        throw new Error("map is read-only")
      } : ii instanceof Set && (ii.add = ii.clear = ii.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ii), Object.getOwnPropertyNames(ii).forEach((Ui => {
        const ei = ii[Ui],
          Ri = typeof ei;
        "object" !== Ri && "function" !== Ri || Object.isFrozen(ei) || ui(ei)
      })), ii
    }
    class Ui {
      constructor(ii) {
        void 0 === ii.data && (ii.data = {}), this.data = ii.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function ei(ii) {
      return ii.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Ri(ii) {
      const ui = Object.create(null);
      for (const Wi in ii) ui[Wi] = ii[Wi];
      for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
      return ei.forEach((function(ii) {
        for (const Ui in ii) ui[Ui] = ii[Ui]
      })), ui
    }
    const Wi = ii => !!ii.scope;
    class mi {
      constructor(ii, ui) {
        this.buffer = "", this.classPrefix = ui.classPrefix, ii.walk(this)
      }
      addText(ii) {
        this.buffer += ei(ii)
      }
      openNode(ii) {
        if (!Wi(ii)) return;
        const ui = ((ii, ui) => {
          let {
            prefix: Ui
          } = ui;
          if (ii.startsWith("language:")) return ii.replace("language:", "language-");
          if (ii.includes(".")) {
            const ui = ii.split(".");
            return [`${Ui}${ui.shift()}`, ...ui.map(((ii, ui) => `${ii}${"_".repeat(ui+1)}`))].join(" ")
          }
          return `${Ui}${ii}`
        })(ii.scope, {
          prefix: this.classPrefix
        });
        this.span(ui)
      }
      closeNode(ii) {
        Wi(ii) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ii) {
        this.buffer += `<span class="${ii}">`
      }
    }
    const li = function() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ui = {
        children: []
      };
      return Object.assign(ui, ii), ui
    };
    class Gi {
      constructor() {
        this.rootNode = li(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(ii) {
        this.top.children.push(ii)
      }
      openNode(ii) {
        const ui = li({
          scope: ii
        });
        this.add(ui), this.stack.push(ui)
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
      walk(ii) {
        return this.constructor._walk(ii, this.rootNode)
      }
      static _walk(ii, ui) {
        return "string" === typeof ui ? ii.addText(ui) : ui.children && (ii.openNode(ui), ui.children.forEach((ui => this._walk(ii, ui))), ii.closeNode(ui)), ii
      }
      static _collapse(ii) {
        "string" !== typeof ii && ii.children && (ii.children.every((ii => "string" === typeof ii)) ? ii.children = [ii.children.join("")] : ii.children.forEach((ii => {
          Gi._collapse(ii)
        })))
      }
    }
    class Ii extends Gi {
      constructor(ii) {
        super(), this.options = ii
      }
      addText(ii) {
        "" !== ii && this.add(ii)
      }
      startScope(ii) {
        this.openNode(ii)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ii, ui) {
        const Ui = ii.root;
        ui && (Ui.scope = `language:${ui}`), this.add(Ui)
      }
      toHTML() {
        return new mi(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function vi(ii) {
      return ii ? "string" === typeof ii ? ii : ii.source : null
    }

    function Si(ii) {
      return Zi("(?=", ii, ")")
    }

    function Pi(ii) {
      return Zi("(?:", ii, ")*")
    }

    function Di(ii) {
      return Zi("(?:", ii, ")?")
    }

    function Zi() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      return ui.map((ii => vi(ii))).join("")
    }

    function Xi() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      const ei = function(ii) {
        const ui = ii[ii.length - 1];
        return "object" === typeof ui && ui.constructor === Object ? (ii.splice(ii.length - 1, 1), ui) : {}
      }(ui);
      return "(" + (ei.capture ? "" : "?:") + ui.map((ii => vi(ii))).join("|") + ")"
    }

    function Qi(ii) {
      return new RegExp(ii.toString() + "|").exec("").length - 1
    }
    const zi = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Yi(ii, ui) {
      let {
        joinWith: Ui
      } = ui, ei = 0;
      return ii.map((ii => {
        ei += 1;
        const ui = ei;
        let Ui = vi(ii),
          Ri = "";
        for (; Ui.length > 0;) {
          const ii = zi.exec(Ui);
          if (!ii) {
            Ri += Ui;
            break
          }
          Ri += Ui.substring(0, ii.index), Ui = Ui.substring(ii.index + ii[0].length), "\\" === ii[0][0] && ii[1] ? Ri += "\\" + String(Number(ii[1]) + ui) : (Ri += ii[0], "(" === ii[0] && ei++)
        }
        return Ri
      })).map((ii => `(${ii})`)).join(Ui)
    }
    const di = "[a-zA-Z]\\w*",
      si = "[a-zA-Z_]\\w*",
      Oi = "\\b\\d+(\\.\\d+)?",
      ti = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Ti = "\\b(0b[01]+)",
      qi = {
        NS: "\\\\[\\s\\S]",
        relevance: 0
      },
      gi = {
        scope: "string",
        NS: "'",
        end: "'",
        illegal: "\\n",
        contains: [qi]
      },
      ri = {
        scope: "string",
        NS: '"',
        end: '"',
        illegal: "\\n",
        contains: [qi]
      },
      ki = function(ii, ui) {
        const Ui = Ri({
          scope: "comment",
          NS: ii,
          end: ui,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Ui.contains.push({
          scope: "doctag",
          NS: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const ei = Xi("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Ui.contains.push({
          NS: Zi(/[ ]+/, "(", ei, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Ui
      },
      ji = ki("//", "$"),
      ni = ki("/\\*", "\\*/"),
      Vi = ki("#", "$"),
      Hi = {
        scope: "number",
        NS: Oi,
        relevance: 0
      },
      Ei = {
        scope: "number",
        NS: ti,
        relevance: 0
      },
      fi = {
        scope: "number",
        NS: Ti,
        relevance: 0
      },
      Ni = {
        scope: "regexp",
        NS: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [qi, {
          NS: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [qi]
        }]
      },
      yi = {
        scope: "title",
        NS: di,
        relevance: 0
      },
      Ki = {
        scope: "title",
        NS: si,
        relevance: 0
      },
      ci = {
        NS: "\\.\\s*" + si,
        relevance: 0
      };
    var oi = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: gi,
      BACKSLASH_ESCAPE: qi,
      BINARY_NUMBER_MODE: fi,
      BINARY_NUMBER_RE: Ti,
      COMMENT: ki,
      C_BLOCK_COMMENT_MODE: ni,
      C_LINE_COMMENT_MODE: ji,
      C_NUMBER_MODE: Ei,
      C_NUMBER_RE: ti,
      END_SAME_AS_BEGIN: function(ii) {
        return Object.assign(ii, {
          "on:begin": (ii, ui) => {
            ui.data._beginMatch = ii[1]
          },
          "on:end": (ii, ui) => {
            ui.data._beginMatch !== ii[1] && ui.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Vi,
      IDENT_RE: di,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: ci,
      NUMBER_MODE: Hi,
      NUMBER_RE: Oi,
      PHRASAL_WORDS_MODE: {
        NS: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: ri,
      REGEXP_MODE: Ni,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const ui = /^#![ ]*\//;
        return ii.binary && (ii.NS = Zi(ui, /.*\b/, ii.binary, /\b.*/)), Ri({
          scope: "meta",
          NS: ui,
          end: /$/,
          relevance: 0,
          "on:begin": (ii, ui) => {
            0 !== ii.index && ui.ignoreMatch()
          }
        }, ii)
      },
      TITLE_MODE: yi,
      UNDERSCORE_IDENT_RE: si,
      UNDERSCORE_TITLE_MODE: Ki
    });

    function Fi(ii, ui) {
      "." === ii.input[ii.index - 1] && ui.ignoreMatch()
    }

    function xi(ii, ui) {
      void 0 !== ii.className && (ii.scope = ii.className, delete ii.className)
    }

    function ai(ii, ui) {
      ui && ii.beginKeywords && (ii.NS = "\\b(" + ii.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ii.__beforeBegin = Fi, ii.keywords = ii.keywords || ii.beginKeywords, delete ii.beginKeywords, void 0 === ii.relevance && (ii.relevance = 0))
    }

    function Ai(ii, ui) {
      Array.isArray(ii.illegal) && (ii.illegal = Xi(...ii.illegal))
    }

    function Mi(ii, ui) {
      if (ii.match) {
        if (ii.NS || ii.end) throw new Error("begin & end are not supported with match");
        ii.NS = ii.match, delete ii.match
      }
    }

    function bi(ii, ui) {
      void 0 === ii.relevance && (ii.relevance = 1)
    }
    const Ji = (ii, ui) => {
        if (!ii.beforeMatch) return;
        if (ii.starts) throw new Error("beforeMatch cannot be used with starts");
        const Ui = Object.assign({}, ii);
        Object.keys(ii).forEach((ui => {
          delete ii[ui]
        })), ii.keywords = Ui.keywords, ii.NS = Zi(Ui.beforeMatch, Si(Ui.NS)), ii.starts = {
          relevance: 0,
          contains: [Object.assign(Ui, {
            endsParent: !0
          })]
        }, ii.relevance = 0, delete Ui.beforeMatch
      },
      wi = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Bi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const ei = Object.create(null);
      return "string" === typeof ii ? Ri(Ui, ii.split(" ")) : Array.isArray(ii) ? Ri(Ui, ii) : Object.keys(ii).forEach((function(Ui) {
        Object.assign(ei, Bi(ii[Ui], ui, Ui))
      })), ei;

      function Ri(ii, Ui) {
        ui && (Ui = Ui.map((ii => ii.toLowerCase()))), Ui.forEach((function(ui) {
          const Ui = ui.split("|");
          ei[Ui[0]] = [ii, Li(Ui[0], Ui[1])]
        }))
      }
    }

    function Li(ii, ui) {
      return ui ? Number(ui) : function(ii) {
        return wi.includes(ii.toLowerCase())
      }(ii) ? 0 : 1
    }
    const Ci = {},
      iu = ii => {
        console.error(ii)
      },
      uu = function(ii) {
        for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
        console.log(`WARN: ${ii}`, ...Ui)
      },
      Uu = (ii, ui) => {
        Ci[`${ii}/${ui}`] || (console.log(`Deprecated as of ${ii}. ${ui}`), Ci[`${ii}/${ui}`] = !0)
      },
      eu = new Error;

    function Ru(ii, ui, Ui) {
      let {
        key: ei
      } = Ui, Ri = 0;
      const Wi = ii[ei],
        mi = {},
        li = {};
      for (let Gi = 1; Gi <= ui.length; Gi++) li[Gi + Ri] = Wi[Gi], mi[Gi + Ri] = !0, Ri += Qi(ui[Gi - 1]);
      ii[ei] = li, ii[ei]._emit = mi, ii[ei]._multi = !0
    }

    function Wu(ii) {
      ! function(ii) {
        ii.scope && "object" === typeof ii.scope && null !== ii.scope && (ii.beginScope = ii.scope, delete ii.scope)
      }(ii), "string" === typeof ii.beginScope && (ii.beginScope = {
          _wrap: ii.beginScope
        }), "string" === typeof ii.endScope && (ii.endScope = {
          _wrap: ii.endScope
        }),
        function(ii) {
          if (Array.isArray(ii.NS)) {
            if (ii.skip || ii.excludeBegin || ii.returnBegin) throw iu("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), eu;
            if ("object" !== typeof ii.beginScope || null === ii.beginScope) throw iu("beginScope must be object"), eu;
            Ru(ii, ii.NS, {
              key: "beginScope"
            }), ii.NS = Yi(ii.NS, {
              joinWith: ""
            })
          }
        }(ii),
        function(ii) {
          if (Array.isArray(ii.end)) {
            if (ii.skip || ii.excludeEnd || ii.returnEnd) throw iu("skip, excludeEnd, returnEnd not compatible with endScope: {}"), eu;
            if ("object" !== typeof ii.endScope || null === ii.endScope) throw iu("endScope must be object"), eu;
            Ru(ii, ii.end, {
              key: "endScope"
            }), ii.end = Yi(ii.end, {
              joinWith: ""
            })
          }
        }(ii)
    }

    function mu(ii) {
      function ui(ui, Ui) {
        return new RegExp(vi(ui), "m" + (ii.case_insensitive ? "i" : "") + (ii.unicodeRegex ? "u" : "") + (Ui ? "g" : ""))
      }
      class Ui {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ii, ui) {
          ui.position = this.position++, this.matchIndexes[this.matchAt] = ui, this.regexes.push([ui, ii]), this.matchAt += Qi(ii) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ii = this.regexes.map((ii => ii[1]));
          this.matcherRe = ui(Yi(ii, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ii) {
          this.matcherRe.lastIndex = this.lastIndex;
          const ui = this.matcherRe.exec(ii);
          if (!ui) return null;
          const Ui = ui.findIndex(((ii, ui) => ui > 0 && void 0 !== ii)),
            ei = this.matchIndexes[Ui];
          return ui.splice(0, Ui), Object.assign(ui, ei)
        }
      }
      class ei {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ii) {
          if (this.multiRegexes[ii]) return this.multiRegexes[ii];
          const ui = new Ui;
          return this.rules.slice(ii).forEach((ii => {
            let [Ui, ei] = ii;
            return ui.addRule(Ui, ei)
          })), ui.compile(), this.multiRegexes[ii] = ui, ui
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ii, ui) {
          this.rules.push([ii, ui]), "NS" === ui.type && this.count++
        }
        exec(ii) {
          const ui = this.getMatcher(this.regexIndex);
          ui.lastIndex = this.lastIndex;
          let Ui = ui.exec(ii);
          if (this.resumingScanAtSamePosition())
            if (Ui && Ui.index === this.lastIndex);
            else {
              const ui = this.getMatcher(0);
              ui.lastIndex = this.lastIndex + 1, Ui = ui.exec(ii)
            } return Ui && (this.regexIndex += Ui.position + 1, this.regexIndex === this.count && this.considerAll()), Ui
        }
      }
      if (ii.compilerExtensions || (ii.compilerExtensions = []), ii.contains && ii.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ii.classNameAliases = Ri(ii.classNameAliases || {}),
        function Ui(Wi, mi) {
          const li = Wi;
          if (Wi.isCompiled) return li;
          [xi, Mi, Wu, Ji].forEach((ii => ii(Wi, mi))), ii.compilerExtensions.forEach((ii => ii(Wi, mi))), Wi.__beforeBegin = null, [ai, Ai, bi].forEach((ii => ii(Wi, mi))), Wi.isCompiled = !0;
          let Gi = null;
          return "object" === typeof Wi.keywords && Wi.keywords.$pattern && (Wi.keywords = Object.assign({}, Wi.keywords), Gi = Wi.keywords.$pattern, delete Wi.keywords.$pattern), Gi = Gi || /\w+/, Wi.keywords && (Wi.keywords = Bi(Wi.keywords, ii.case_insensitive)), li.keywordPatternRe = ui(Gi, !0), mi && (Wi.NS || (Wi.NS = /\B|\b/), li.beginRe = ui(li.NS), Wi.end || Wi.endsWithParent || (Wi.end = /\B|\b/), Wi.end && (li.endRe = ui(li.end)), li.terminatorEnd = vi(li.end) || "", Wi.endsWithParent && mi.terminatorEnd && (li.terminatorEnd += (Wi.end ? "|" : "") + mi.terminatorEnd)), Wi.illegal && (li.illegalRe = ui(Wi.illegal)), Wi.contains || (Wi.contains = []), Wi.contains = [].concat(...Wi.contains.map((function(ii) {
            return function(ii) {
              ii.variants && !ii.cachedVariants && (ii.cachedVariants = ii.variants.map((function(ui) {
                return Ri(ii, {
                  variants: null
                }, ui)
              })));
              if (ii.cachedVariants) return ii.cachedVariants;
              if (lu(ii)) return Ri(ii, {
                starts: ii.starts ? Ri(ii.starts) : null
              });
              if (Object.isFrozen(ii)) return Ri(ii);
              return ii
            }("self" === ii ? Wi : ii)
          }))), Wi.contains.forEach((function(ii) {
            Ui(ii, li)
          })), Wi.starts && Ui(Wi.starts, mi), li.matcher = function(ii) {
            const ui = new ei;
            return ii.contains.forEach((ii => ui.addRule(ii.NS, {
              rule: ii,
              type: "NS"
            }))), ii.terminatorEnd && ui.addRule(ii.terminatorEnd, {
              type: "end"
            }), ii.illegal && ui.addRule(ii.illegal, {
              type: "illegal"
            }), ui
          }(li), li
        }(ii)
    }

    function lu(ii) {
      return !!ii && (ii.endsWithParent || lu(ii.starts))
    }
    class Gu extends Error {
      constructor(ii, ui) {
        super(ii), this.name = "HTMLInjectionError", this.html = ui
      }
    }
    const Iu = ei,
      vu = Ri,
      Su = Symbol("nomatch"),
      Pu = function(ii) {
        const ei = Object.create(null),
          Ri = Object.create(null),
          Wi = [];
        let mi = !0;
        const li = "Could not find the language '{}', did you forget to load/include a language module?",
          Gi = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let vi = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Ii
        };

        function Qi(ii) {
          return vi.noHighlightRe.test(ii)
        }

        function zi(ii, ui, Ui) {
          let ei = "",
            Ri = "";
          "object" === typeof ui ? (ei = ii, Ui = ui.ignoreIllegals, Ri = ui.language) : (Uu("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Uu("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Ri = ii, ei = ui), void 0 === Ui && (Ui = !0);
          const Wi = {
            code: ei,
            language: Ri
          };
          ri("before:highlight", Wi);
          const mi = Wi.result ? Wi.result : Yi(Wi.language, Wi.code, Ui);
          return mi.code = Wi.code, ri("after:highlight", mi), mi
        }

        function Yi(ii, ui, Ri, Wi) {
          const Gi = Object.create(null);

          function Ii() {
            if (!ri.keywords) return void ji.addText(ni);
            let ii = 0;
            ri.keywordPatternRe.lastIndex = 0;
            let ui = ri.keywordPatternRe.exec(ni),
              Ui = "";
            for (; ui;) {
              Ui += ni.substring(ii, ui.index);
              const Ri = ti.case_insensitive ? ui[0].toLowerCase() : ui[0],
                Wi = (ei = Ri, ri.keywords[ei]);
              if (Wi) {
                const [ii, ei] = Wi;
                if (ji.addText(Ui), Ui = "", Gi[Ri] = (Gi[Ri] || 0) + 1, Gi[Ri] <= 7 && (Vi += ei), ii.startsWith("_")) Ui += ui[0];
                else {
                  const Ui = ti.classNameAliases[ii] || ii;
                  Pi(ui[0], Ui)
                }
              } else Ui += ui[0];
              ii = ri.keywordPatternRe.lastIndex, ui = ri.keywordPatternRe.exec(ni)
            }
            var ei;
            Ui += ni.substring(ii), ji.addText(Ui)
          }

          function Si() {
            null != ri.subLanguage ? function() {
              if ("" === ni) return;
              let ii = null;
              if ("string" === typeof ri.subLanguage) {
                if (!ei[ri.subLanguage]) return void ji.addText(ni);
                ii = Yi(ri.subLanguage, ni, !0, ki[ri.subLanguage]), ki[ri.subLanguage] = ii._top
              } else ii = di(ni, ri.subLanguage.length ? ri.subLanguage : null);
              ri.relevance > 0 && (Vi += ii.relevance), ji.__addSublanguage(ii._emitter, ii.language)
            }() : Ii(), ni = ""
          }

          function Pi(ii, ui) {
            "" !== ii && (ji.startScope(ui), ji.addText(ii), ji.endScope())
          }

          function Di(ii, ui) {
            let Ui = 1;
            const ei = ui.length - 1;
            for (; Ui <= ei;) {
              if (!ii._emit[Ui]) {
                Ui++;
                continue
              }
              const ei = ti.classNameAliases[ii[Ui]] || ii[Ui],
                Ri = ui[Ui];
              ei ? Pi(Ri, ei) : (ni = Ri, Ii(), ni = ""), Ui++
            }
          }

          function Zi(ii, ui) {
            return ii.scope && "string" === typeof ii.scope && ji.openNode(ti.classNameAliases[ii.scope] || ii.scope), ii.beginScope && (ii.beginScope._wrap ? (Pi(ni, ti.classNameAliases[ii.beginScope._wrap] || ii.beginScope._wrap), ni = "") : ii.beginScope._multi && (Di(ii.beginScope, ui), ni = "")), ri = Object.create(ii, {
              parent: {
                value: ri
              }
            }), ri
          }

          function Xi(ii, ui, ei) {
            let Ri = function(ii, ui) {
              const Ui = ii && ii.exec(ui);
              return Ui && 0 === Ui.index
            }(ii.endRe, ei);
            if (Ri) {
              if (ii["on:end"]) {
                const ei = new Ui(ii);
                ii["on:end"](ui, ei), ei.isMatchIgnored && (Ri = !1)
              }
              if (Ri) {
                for (; ii.endsParent && ii.parent;) ii = ii.parent;
                return ii
              }
            }
            if (ii.endsWithParent) return Xi(ii.parent, ui, ei)
          }

          function Qi(ii) {
            return 0 === ri.matcher.regexIndex ? (ni += ii[0], 1) : (fi = !0, 0)
          }

          function zi(ii) {
            const Ui = ii[0],
              ei = ui.substring(ii.index),
              Ri = Xi(ri, ii, ei);
            if (!Ri) return Su;
            const Wi = ri;
            ri.endScope && ri.endScope._wrap ? (Si(), Pi(Ui, ri.endScope._wrap)) : ri.endScope && ri.endScope._multi ? (Si(), Di(ri.endScope, ii)) : Wi.skip ? ni += Ui : (Wi.returnEnd || Wi.excludeEnd || (ni += Ui), Si(), Wi.excludeEnd && (ni = Ui));
            do {
              ri.scope && ji.closeNode(), ri.skip || ri.subLanguage || (Vi += ri.relevance), ri = ri.parent
            } while (ri !== Ri.parent);
            return Ri.starts && Zi(Ri.starts, ii), Wi.returnEnd ? 0 : Ui.length
          }
          let si = {};

          function Oi(ei, Wi) {
            const li = Wi && Wi[0];
            if (ni += ei, null == li) return Si(), 0;
            if ("NS" === si.type && "end" === Wi.type && si.index === Wi.index && "" === li) {
              if (ni += ui.slice(Wi.index, Wi.index + 1), !mi) {
                const ui = new Error(`0 width match regex (${ii})`);
                throw ui.languageName = ii, ui.badRule = si.rule, ui
              }
              return 1
            }
            if (si = Wi, "NS" === Wi.type) return function(ii) {
              const ui = ii[0],
                ei = ii.rule,
                Ri = new Ui(ei),
                Wi = [ei.__beforeBegin, ei["on:begin"]];
              for (const Ui of Wi)
                if (Ui && (Ui(ii, Ri), Ri.isMatchIgnored)) return Qi(ui);
              return ei.skip ? ni += ui : (ei.excludeBegin && (ni += ui), Si(), ei.returnBegin || ei.excludeBegin || (ni = ui)), Zi(ei, ii), ei.returnBegin ? 0 : ui.length
            }(Wi);
            if ("illegal" === Wi.type && !Ri) {
              const ii = new Error('Illegal lexeme "' + li + '" for mode "' + (ri.scope || "<unnamed>") + '"');
              throw ii.mode = ri, ii
            }
            if ("end" === Wi.type) {
              const ii = zi(Wi);
              if (ii !== Su) return ii
            }
            if ("illegal" === Wi.type && "" === li) return ni += "\n", 1;
            if (Ei > 1e5 && Ei > 3 * Wi.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return ni += li, li.length
          }
          const ti = Ti(ii);
          if (!ti) throw iu(li.replace("{}", ii)), new Error('Unknown language: "' + ii + '"');
          const qi = mu(ti);
          let gi = "",
            ri = Wi || qi;
          const ki = {},
            ji = new vi.__emitter(vi);
          ! function() {
            const ii = [];
            for (let ui = ri; ui !== ti; ui = ui.parent) ui.scope && ii.unshift(ui.scope);
            ii.forEach((ii => ji.openNode(ii)))
          }();
          let ni = "",
            Vi = 0,
            Hi = 0,
            Ei = 0,
            fi = !1;
          try {
            if (ti.__emitTokens) ti.__emitTokens(ui, ji);
            else {
              for (ri.matcher.considerAll();;) {
                Ei++, fi ? fi = !1 : ri.matcher.considerAll(), ri.matcher.lastIndex = Hi;
                const ii = ri.matcher.exec(ui);
                if (!ii) break;
                const Ui = Oi(ui.substring(Hi, ii.index), ii);
                Hi = ii.index + Ui
              }
              Oi(ui.substring(Hi))
            }
            return ji.finalize(), gi = ji.toHTML(), {
              language: ii,
              value: gi,
              relevance: Vi,
              illegal: !1,
              _emitter: ji,
              _top: ri
            }
          } catch (Ni) {
            if (Ni.message && Ni.message.includes("Illegal")) return {
              language: ii,
              value: Iu(ui),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ni.message,
                index: Hi,
                context: ui.slice(Hi - 100, Hi + 100),
                mode: Ni.mode,
                resultSoFar: gi
              },
              _emitter: ji
            };
            if (mi) return {
              language: ii,
              value: Iu(ui),
              illegal: !1,
              relevance: 0,
              errorRaised: Ni,
              _emitter: ji,
              _top: ri
            };
            throw Ni
          }
        }

        function di(ii, ui) {
          ui = ui || vi.languages || Object.keys(ei);
          const Ui = function(ii) {
              const ui = {
                value: Iu(ii),
                illegal: !1,
                relevance: 0,
                _top: Gi,
                _emitter: new vi.__emitter(vi)
              };
              return ui._emitter.addText(ii), ui
            }(ii),
            Ri = ui.filter(Ti).filter(gi).map((ui => Yi(ui, ii, !1)));
          Ri.unshift(Ui);
          const Wi = Ri.sort(((ii, ui) => {
              if (ii.relevance !== ui.relevance) return ui.relevance - ii.relevance;
              if (ii.language && ui.language) {
                if (Ti(ii.language).supersetOf === ui.language) return 1;
                if (Ti(ui.language).supersetOf === ii.language) return -1
              }
              return 0
            })),
            [mi, li] = Wi,
            Ii = mi;
          return Ii.secondBest = li, Ii
        }

        function si(ii) {
          let ui = null;
          const Ui = function(ii) {
            let ui = ii.className + " ";
            ui += ii.parentNode ? ii.parentNode.className : "";
            const Ui = vi.languageDetectRe.exec(ui);
            if (Ui) {
              const ui = Ti(Ui[1]);
              return ui || (uu(li.replace("{}", Ui[1])), uu("Falling back to no-highlight mode for this block.", ii)), ui ? Ui[1] : "no-highlight"
            }
            return ui.split(/\s+/).find((ii => Qi(ii) || Ti(ii)))
          }(ii);
          if (Qi(Ui)) return;
          if (ri("before:highlightElement", {
              el: ii,
              language: Ui
            }), ii.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ii);
          if (ii.children.length > 0 && (vi.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ii)), vi.throwUnescapedHTML)) {
            throw new Gu("One of your code blocks includes unescaped HTML.", ii.innerHTML)
          }
          ui = ii;
          const ei = ui.textContent,
            Wi = Ui ? zi(ei, {
              language: Ui,
              ignoreIllegals: !0
            }) : di(ei);
          ii.innerHTML = Wi.value, ii.dataset.highlighted = "yes",
            function(ii, ui, Ui) {
              const ei = ui && Ri[ui] || Ui;
              ii.classList.add("hljs"), ii.classList.add(`language-${ei}`)
            }(ii, Ui, Wi.language), ii.result = {
              language: Wi.language,
              re: Wi.relevance,
              relevance: Wi.relevance
            }, Wi.secondBest && (ii.secondBest = {
              language: Wi.secondBest.language,
              relevance: Wi.secondBest.relevance
            }), ri("after:highlightElement", {
              el: ii,
              result: Wi,
              text: ei
            })
        }
        let Oi = !1;

        function ti() {
          if ("loading" === document.readyState) return Oi || window.addEventListener("DOMContentLoaded", (function() {
            ti()
          }), !1), void(Oi = !0);
          document.querySelectorAll(vi.cssSelector).forEach(si)
        }

        function Ti(ii) {
          return ii = (ii || "").toLowerCase(), ei[ii] || ei[Ri[ii]]
        }

        function qi(ii, ui) {
          let {
            languageName: Ui
          } = ui;
          "string" === typeof ii && (ii = [ii]), ii.forEach((ii => {
            Ri[ii.toLowerCase()] = Ui
          }))
        }

        function gi(ii) {
          const ui = Ti(ii);
          return ui && !ui.disableAutodetect
        }

        function ri(ii, ui) {
          const Ui = ii;
          Wi.forEach((function(ii) {
            ii[Ui] && ii[Ui](ui)
          }))
        }
        Object.assign(ii, {
          highlight: zi,
          highlightAuto: di,
          highlightAll: ti,
          highlightElement: si,
          highlightBlock: function(ii) {
            return Uu("10.7.0", "highlightBlock will be removed entirely in v12.0"), Uu("10.7.0", "Please use highlightElement now."), si(ii)
          },
          configure: function(ii) {
            vi = vu(vi, ii)
          },
          initHighlighting: () => {
            ti(), Uu("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            ti(), Uu("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(ui, Ui) {
            let Ri = null;
            try {
              Ri = Ui(ii)
            } catch (Wi) {
              if (iu("Language definition for '{}' could not be registered.".replace("{}", ui)), !mi) throw Wi;
              iu(Wi), Ri = Gi
            }
            Ri.name || (Ri.name = ui), ei[ui] = Ri, Ri.rawDefinition = Ui.bind(null, ii), Ri.aliases && qi(Ri.aliases, {
              languageName: ui
            })
          },
          unregisterLanguage: function(ii) {
            delete ei[ii];
            for (const ui of Object.keys(Ri)) Ri[ui] === ii && delete Ri[ui]
          },
          listLanguages: function() {
            return Object.keys(ei)
          },
          getLanguage: Ti,
          registerAliases: qi,
          autoDetection: gi,
          inherit: vu,
          addPlugin: function(ii) {
            ! function(ii) {
              ii["before:highlightBlock"] && !ii["before:highlightElement"] && (ii["before:highlightElement"] = ui => {
                ii["before:highlightBlock"](Object.assign({
                  block: ui.el
                }, ui))
              }), ii["after:highlightBlock"] && !ii["after:highlightElement"] && (ii["after:highlightElement"] = ui => {
                ii["after:highlightBlock"](Object.assign({
                  block: ui.el
                }, ui))
              })
            }(ii), Wi.push(ii)
          },
          removePlugin: function(ii) {
            const ui = Wi.indexOf(ii); - 1 !== ui && Wi.splice(ui, 1)
          }
        }), ii.debugMode = function() {
          mi = !1
        }, ii.safeMode = function() {
          mi = !0
        }, ii.versionString = "11.11.1", ii.regex = {
          concat: Zi,
          lookahead: Si,
          either: Xi,
          optional: Di,
          anyNumberOfTimes: Pi
        };
        for (const Ui in oi) "object" === typeof oi[Ui] && ui(oi[Ui]);
        return Object.assign(ii, oi), ii
      },
      Du = Pu({});
    Du.newInstance = () => Pu({}), ii.exports = Du, Du.HighlightJS = Du, Du.default = Du
  },
  8017: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = Ui(8025)
  },
  8029: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si
    });
    const ei = "[A-Za-z$_][0-9A-Za-z$_]*",
      Ri = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Wi = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      mi = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      li = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gi = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Ii = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      vi = [].concat(Gi, mi, li);

    function Si(ii) {
      const ui = ii.regex,
        Ui = ei,
        Si = "<>",
        Pi = "</>",
        Di = {
          NS: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ii, ui) => {
            const Ui = ii[0].length + ii.index,
              ei = ii.input[Ui];
            if ("<" === ei || "," === ei) return void ui.ignoreMatch();
            let Ri;
            ">" === ei && (((ii, ui) => {
              let {
                after: Ui
              } = ui;
              const ei = "</" + ii[0].slice(1);
              return -1 !== ii.input.indexOf(ei, Ui)
            })(ii, {
              after: Ui
            }) || ui.ignoreMatch());
            const Wi = ii.input.substring(Ui);
            ((Ri = Wi.match(/^\s*=/)) || (Ri = Wi.match(/^\s+extends\s+/)) && 0 === Ri.index) && ui.ignoreMatch()
          }
        },
        Zi = {
          $pattern: ei,
          keyword: Ri,
          literal: Wi,
          built_in: vi,
          "variable.language": Ii
        },
        Xi = "[0-9](_?[0-9])*",
        Qi = `\\.(${Xi})`,
        zi = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Yi = {
          className: "number",
          variants: [{
            NS: `(\\b(${zi})((${Qi})|\\.)?|(${Qi}))[eE][+-]?(${Xi})\\b`
          }, {
            NS: `\\b(${zi})\\b((${Qi})\\b|\\.)?|(${Qi})\\b`
          }, {
            NS: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            NS: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            NS: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            NS: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            NS: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        di = {
          className: "subst",
          NS: "\\$\\{",
          end: "\\}",
          keywords: Zi,
          contains: []
        },
        si = {
          NS: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "xml"
          }
        },
        Oi = {
          NS: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "css"
          }
        },
        ti = {
          NS: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "graphql"
          }
        },
        Ti = {
          className: "string",
          NS: "`",
          end: "`",
          contains: [ii.BACKSLASH_ESCAPE, di]
        },
        qi = {
          className: "comment",
          variants: [ii.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              NS: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                NS: "@[A-Za-z]+"
              }, {
                className: "type",
                NS: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                NS: Ui + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                NS: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ii.C_BLOCK_COMMENT_MODE, ii.C_LINE_COMMENT_MODE]
        },
        gi = [ii.APOS_STRING_MODE, ii.QUOTE_STRING_MODE, si, Oi, ti, Ti, {
          match: /\$\d+/
        }, Yi];
      di.contains = gi.concat({
        NS: /\{/,
        end: /\}/,
        keywords: Zi,
        contains: ["self"].concat(gi)
      });
      const ri = [].concat(qi, di.contains),
        ki = ri.concat([{
          NS: /(\s*)\(/,
          end: /\)/,
          keywords: Zi,
          contains: ["self"].concat(ri)
        }]),
        ji = {
          className: "params",
          NS: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Zi,
          contains: ki
        },
        ni = {
          variants: [{
            match: [/class/, /\s+/, Ui, /\s+/, /extends/, /\s+/, ui.concat(Ui, "(", ui.concat(/\./, Ui), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ui],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Vi = {
          relevance: 0,
          match: ui.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...mi, ...li]
          }
        },
        Hi = {
          variants: [{
            match: [/function/, /\s+/, Ui, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ji],
          illegal: /%/
        };
      const Ei = {
        match: ui.concat(/\b/, (fi = [...Gi, "super", "import"].map((ii => `${ii}\\s*\\(`)), ui.concat("(?!", fi.join("|"), ")")), Ui, ui.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fi;
      const Ni = {
          NS: ui.concat(/\./, ui.lookahead(ui.concat(Ui, /(?![0-9A-Za-z$_(])/))),
          end: Ui,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        yi = {
          match: [/get|set/, /\s+/, Ui, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            NS: /\(\)/
          }, ji]
        },
        Ki = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ii.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ci = {
          match: [/const|var|let/, /\s+/, Ui, /\s*/, /=\s*/, /(async\s*)?/, ui.lookahead(Ki)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ji]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Zi,
        exports: {
          PARAMS_CONTAINS: ki,
          CLASS_REFERENCE: Vi
        },
        illegal: /#(?![$_A-z])/,
        contains: [ii.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          NS: /^\s*['"]use (strict|asm)['"]/
        }, ii.APOS_STRING_MODE, ii.QUOTE_STRING_MODE, si, Oi, ti, Ti, qi, {
          match: /\$\d+/
        }, Yi, Vi, {
          scope: "attr",
          match: Ui + ui.lookahead(":"),
          relevance: 0
        }, ci, {
          NS: "(" + ii.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qi, ii.REGEXP_MODE, {
            className: "function",
            NS: Ki,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                NS: ii.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                NS: /\(\s*\)/,
                skip: !0
              }, {
                NS: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Zi,
                contains: ki
              }]
            }]
          }, {
            NS: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              NS: Si,
              end: Pi
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              NS: Di.NS,
              "on:begin": Di.isTrulyOpeningTag,
              end: Di.end
            }],
            subLanguage: "xml",
            contains: [{
              NS: Di.NS,
              end: Di.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Hi, {
          beginKeywords: "while if switch catch for"
        }, {
          NS: "\\b(?!function)" + ii.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ji, ii.inherit(ii.TITLE_MODE, {
            NS: Ui,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ni, {
          match: "\\$" + Ui,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ji]
        }, Ei, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ni, yi, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8034: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi
    });
    const ei = "[A-Za-z$_][0-9A-Za-z$_]*",
      Ri = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Wi = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      mi = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      li = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Gi = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Ii = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      vi = [].concat(Gi, mi, li);

    function Si(ii) {
      const ui = ii.regex,
        Ui = ei,
        Si = "<>",
        Pi = "</>",
        Di = {
          NS: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ii, ui) => {
            const Ui = ii[0].length + ii.index,
              ei = ii.input[Ui];
            if ("<" === ei || "," === ei) return void ui.ignoreMatch();
            let Ri;
            ">" === ei && (((ii, ui) => {
              let {
                after: Ui
              } = ui;
              const ei = "</" + ii[0].slice(1);
              return -1 !== ii.input.indexOf(ei, Ui)
            })(ii, {
              after: Ui
            }) || ui.ignoreMatch());
            const Wi = ii.input.substring(Ui);
            ((Ri = Wi.match(/^\s*=/)) || (Ri = Wi.match(/^\s+extends\s+/)) && 0 === Ri.index) && ui.ignoreMatch()
          }
        },
        Zi = {
          $pattern: ei,
          keyword: Ri,
          literal: Wi,
          built_in: vi,
          "variable.language": Ii
        },
        Xi = "[0-9](_?[0-9])*",
        Qi = `\\.(${Xi})`,
        zi = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Yi = {
          className: "number",
          variants: [{
            NS: `(\\b(${zi})((${Qi})|\\.)?|(${Qi}))[eE][+-]?(${Xi})\\b`
          }, {
            NS: `\\b(${zi})\\b((${Qi})\\b|\\.)?|(${Qi})\\b`
          }, {
            NS: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            NS: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            NS: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            NS: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            NS: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        di = {
          className: "subst",
          NS: "\\$\\{",
          end: "\\}",
          keywords: Zi,
          contains: []
        },
        si = {
          NS: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "xml"
          }
        },
        Oi = {
          NS: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "css"
          }
        },
        ti = {
          NS: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ii.BACKSLASH_ESCAPE, di],
            subLanguage: "graphql"
          }
        },
        Ti = {
          className: "string",
          NS: "`",
          end: "`",
          contains: [ii.BACKSLASH_ESCAPE, di]
        },
        qi = {
          className: "comment",
          variants: [ii.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              NS: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                NS: "@[A-Za-z]+"
              }, {
                className: "type",
                NS: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                NS: Ui + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                NS: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ii.C_BLOCK_COMMENT_MODE, ii.C_LINE_COMMENT_MODE]
        },
        gi = [ii.APOS_STRING_MODE, ii.QUOTE_STRING_MODE, si, Oi, ti, Ti, {
          match: /\$\d+/
        }, Yi];
      di.contains = gi.concat({
        NS: /\{/,
        end: /\}/,
        keywords: Zi,
        contains: ["self"].concat(gi)
      });
      const ri = [].concat(qi, di.contains),
        ki = ri.concat([{
          NS: /(\s*)\(/,
          end: /\)/,
          keywords: Zi,
          contains: ["self"].concat(ri)
        }]),
        ji = {
          className: "params",
          NS: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Zi,
          contains: ki
        },
        ni = {
          variants: [{
            match: [/class/, /\s+/, Ui, /\s+/, /extends/, /\s+/, ui.concat(Ui, "(", ui.concat(/\./, Ui), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Ui],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Vi = {
          relevance: 0,
          match: ui.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...mi, ...li]
          }
        },
        Hi = {
          variants: [{
            match: [/function/, /\s+/, Ui, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [ji],
          illegal: /%/
        };
      const Ei = {
        match: ui.concat(/\b/, (fi = [...Gi, "super", "import"].map((ii => `${ii}\\s*\\(`)), ui.concat("(?!", fi.join("|"), ")")), Ui, ui.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var fi;
      const Ni = {
          NS: ui.concat(/\./, ui.lookahead(ui.concat(Ui, /(?![0-9A-Za-z$_(])/))),
          end: Ui,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        yi = {
          match: [/get|set/, /\s+/, Ui, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            NS: /\(\)/
          }, ji]
        },
        Ki = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ii.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ci = {
          match: [/const|var|let/, /\s+/, Ui, /\s*/, /=\s*/, /(async\s*)?/, ui.lookahead(Ki)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [ji]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Zi,
        exports: {
          PARAMS_CONTAINS: ki,
          CLASS_REFERENCE: Vi
        },
        illegal: /#(?![$_A-z])/,
        contains: [ii.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          NS: /^\s*['"]use (strict|asm)['"]/
        }, ii.APOS_STRING_MODE, ii.QUOTE_STRING_MODE, si, Oi, ti, Ti, qi, {
          match: /\$\d+/
        }, Yi, Vi, {
          scope: "attr",
          match: Ui + ui.lookahead(":"),
          relevance: 0
        }, ci, {
          NS: "(" + ii.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [qi, ii.REGEXP_MODE, {
            className: "function",
            NS: Ki,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                NS: ii.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                NS: /\(\s*\)/,
                skip: !0
              }, {
                NS: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Zi,
                contains: ki
              }]
            }]
          }, {
            NS: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              NS: Si,
              end: Pi
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              NS: Di.NS,
              "on:begin": Di.isTrulyOpeningTag,
              end: Di.end
            }],
            subLanguage: "xml",
            contains: [{
              NS: Di.NS,
              end: Di.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Hi, {
          beginKeywords: "while if switch catch for"
        }, {
          NS: "\\b(?!function)" + ii.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [ji, ii.inherit(ii.TITLE_MODE, {
            NS: Ui,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ni, {
          match: "\\$" + Ui,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [ji]
        }, Ei, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, ni, yi, {
          match: /\$[(.]/
        }]
      }
    }

    function Pi(ii) {
      const ui = ii.regex,
        Ui = Si(ii),
        mi = ei,
        li = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Gi = {
          NS: [/namespace/, /\s+/, ii.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Pi = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: li
          },
          contains: [Ui.exports.CLASS_REFERENCE]
        },
        Di = {
          $pattern: ei,
          keyword: Ri.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Wi,
          built_in: vi.concat(li),
          "variable.language": Ii
        },
        Zi = {
          className: "meta",
          NS: "@" + mi
        },
        Xi = (ii, ui, Ui) => {
          const ei = ii.contains.findIndex((ii => ii.label === ui));
          if (-1 === ei) throw new Error("can not find mode to replace");
          ii.contains.splice(ei, 1, Ui)
        };
      Object.assign(Ui.keywords, Di), Ui.exports.PARAMS_CONTAINS.push(Zi);
      const Qi = Ui.contains.find((ii => "attr" === ii.scope)),
        zi = Object.assign({}, Qi, {
          match: ui.concat(mi, ui.lookahead(/\s*\?:/))
        });
      Ui.exports.PARAMS_CONTAINS.push([Ui.exports.CLASS_REFERENCE, Qi, zi]), Ui.contains = Ui.contains.concat([Zi, Gi, Pi, zi]), Xi(Ui, "shebang", ii.SHEBANG()), Xi(Ui, "use_strict", {
        className: "meta",
        relevance: 10,
        NS: /^\s*['"]use strict['"]/
      });
      return Ui.contains.find((ii => "func.def" === ii.label)).relevance = 0, Object.assign(Ui, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);