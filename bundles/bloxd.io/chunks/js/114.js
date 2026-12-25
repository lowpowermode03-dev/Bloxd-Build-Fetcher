export const id = 114;
export const ids = [114];
export const modules = {
  7999: tt => {
    function rt(tt) {
      return tt instanceof Map ? tt.clear = tt.delete = tt.set = function() {
        throw new Error("map is read-only")
      } : tt instanceof Set && (tt.add = tt.clear = tt.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(tt), Object.getOwnPropertyNames(tt).forEach((Bt => {
        const kt = tt[Bt],
          St = typeof kt;
        "object" !== St && "function" !== St || Object.isFrozen(kt) || rt(kt)
      })), tt
    }
    class Bt {
      constructor(tt) {
        void 0 === tt.data && (tt.data = {}), this.data = tt.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function kt(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function St(tt) {
      const rt = Object.create(null);
      for (const Nt in tt) rt[Nt] = tt[Nt];
      for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
      return kt.forEach((function(tt) {
        for (const Bt in tt) rt[Bt] = tt[Bt]
      })), rt
    }
    const Nt = tt => !!tt.scope;
    class gt {
      constructor(tt, rt) {
        this.buffer = "", this.classPrefix = rt.classPrefix, tt.walk(this)
      }
      addText(tt) {
        this.buffer += kt(tt)
      }
      openNode(tt) {
        if (!Nt(tt)) return;
        const rt = ((tt, rt) => {
          let {
            prefix: Bt
          } = rt;
          if (tt.startsWith("language:")) return tt.replace("language:", "language-");
          if (tt.includes(".")) {
            const rt = tt.split(".");
            return [`${Bt}${rt.shift()}`, ...rt.map(((tt, rt) => `${tt}${"_".repeat(rt+1)}`))].join(" ")
          }
          return `${Bt}${tt}`
        })(tt.scope, {
          prefix: this.classPrefix
        });
        this.span(rt)
      }
      closeNode(tt) {
        Nt(tt) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(tt) {
        this.buffer += `<span class="${tt}">`
      }
    }
    const Lt = function() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const rt = {
        children: []
      };
      return Object.assign(rt, tt), rt
    };
    class Yt {
      constructor() {
        this.rootNode = Lt(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(tt) {
        this.top.children.push(tt)
      }
      openNode(tt) {
        const rt = Lt({
          scope: tt
        });
        this.add(rt), this.stack.push(rt)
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
      walk(tt) {
        return this.constructor._walk(tt, this.rootNode)
      }
      static _walk(tt, rt) {
        return "string" === typeof rt ? tt.addText(rt) : rt.children && (tt.openNode(rt), rt.children.forEach((rt => this._walk(tt, rt))), tt.closeNode(rt)), tt
      }
      static _collapse(tt) {
        "string" !== typeof tt && tt.children && (tt.children.every((tt => "string" === typeof tt)) ? tt.children = [tt.children.join("")] : tt.children.forEach((tt => {
          Yt._collapse(tt)
        })))
      }
    }
    class Dt extends Yt {
      constructor(tt) {
        super(), this.options = tt
      }
      addText(tt) {
        "" !== tt && this.add(tt)
      }
      startScope(tt) {
        this.openNode(tt)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(tt, rt) {
        const Bt = tt.root;
        rt && (Bt.scope = `language:${rt}`), this.add(Bt)
      }
      toHTML() {
        return new gt(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function dt(tt) {
      return tt ? "string" === typeof tt ? tt : tt.source : null
    }

    function xt(tt) {
      return Mt("(?=", tt, ")")
    }

    function nt(tt) {
      return Mt("(?:", tt, ")*")
    }

    function Ut(tt) {
      return Mt("(?:", tt, ")?")
    }

    function Mt() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      return rt.map((tt => dt(tt))).join("")
    }

    function it() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      const kt = function(tt) {
        const rt = tt[tt.length - 1];
        return "object" === typeof rt && rt.constructor === Object ? (tt.splice(tt.length - 1, 1), rt) : {}
      }(rt);
      return "(" + (kt.capture ? "" : "?:") + rt.map((tt => dt(tt))).join("|") + ")"
    }

    function Wt(tt) {
      return new RegExp(tt.toString() + "|").exec("").length - 1
    }
    const ft = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Kt(tt, rt) {
      let {
        joinWith: Bt
      } = rt, kt = 0;
      return tt.map((tt => {
        kt += 1;
        const rt = kt;
        let Bt = dt(tt),
          St = "";
        for (; Bt.length > 0;) {
          const tt = ft.exec(Bt);
          if (!tt) {
            St += Bt;
            break
          }
          St += Bt.substring(0, tt.index), Bt = Bt.substring(tt.index + tt[0].length), "\\" === tt[0][0] && tt[1] ? St += "\\" + String(Number(tt[1]) + rt) : (St += tt[0], "(" === tt[0] && kt++)
        }
        return St
      })).map((tt => `(${tt})`)).join(Bt)
    }
    const Zt = "[a-zA-Z]\\w*",
      Xt = "[a-zA-Z_]\\w*",
      Qt = "\\b\\d+(\\.\\d+)?",
      wt = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      ht = "\\b(0b[01]+)",
      Ot = {
        Gx: "\\\\[\\s\\S]",
        relevance: 0
      },
      jt = {
        scope: "string",
        Gx: "'",
        end: "'",
        illegal: "\\n",
        contains: [Ot]
      },
      Pt = {
        scope: "string",
        Gx: '"',
        end: '"',
        illegal: "\\n",
        contains: [Ot]
      },
      ct = function(tt, rt) {
        const Bt = St({
          scope: "comment",
          Gx: tt,
          end: rt,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Bt.contains.push({
          scope: "doctag",
          Gx: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const kt = it("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Bt.contains.push({
          Gx: Mt(/[ ]+/, "(", kt, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Bt
      },
      bt = ct("//", "$"),
      mt = ct("/\\*", "\\*/"),
      yt = ct("#", "$"),
      Ft = {
        scope: "number",
        Gx: Qt,
        relevance: 0
      },
      pt = {
        scope: "number",
        Gx: wt,
        relevance: 0
      },
      st = {
        scope: "number",
        Gx: ht,
        relevance: 0
      },
      Ct = {
        scope: "regexp",
        Gx: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Ot, {
          Gx: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Ot]
        }]
      },
      Vt = {
        scope: "title",
        Gx: Zt,
        relevance: 0
      },
      Tt = {
        scope: "title",
        Gx: Xt,
        relevance: 0
      },
      ut = {
        Gx: "\\.\\s*" + Xt,
        relevance: 0
      };
    var Jt = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: jt,
      BACKSLASH_ESCAPE: Ot,
      BINARY_NUMBER_MODE: st,
      BINARY_NUMBER_RE: ht,
      COMMENT: ct,
      C_BLOCK_COMMENT_MODE: mt,
      C_LINE_COMMENT_MODE: bt,
      C_NUMBER_MODE: pt,
      C_NUMBER_RE: wt,
      END_SAME_AS_BEGIN: function(tt) {
        return Object.assign(tt, {
          "on:begin": (tt, rt) => {
            rt.data._beginMatch = tt[1]
          },
          "on:end": (tt, rt) => {
            rt.data._beginMatch !== tt[1] && rt.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: yt,
      IDENT_RE: Zt,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: ut,
      NUMBER_MODE: Ft,
      NUMBER_RE: Qt,
      PHRASAL_WORDS_MODE: {
        Gx: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Pt,
      REGEXP_MODE: Ct,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const rt = /^#![ ]*\//;
        return tt.binary && (tt.Gx = Mt(rt, /.*\b/, tt.binary, /\b.*/)), St({
          scope: "meta",
          Gx: rt,
          end: /$/,
          relevance: 0,
          "on:begin": (tt, rt) => {
            0 !== tt.index && rt.ignoreMatch()
          }
        }, tt)
      },
      TITLE_MODE: Vt,
      UNDERSCORE_IDENT_RE: Xt,
      UNDERSCORE_TITLE_MODE: Tt
    });

    function At(tt, rt) {
      "." === tt.input[tt.index - 1] && rt.ignoreMatch()
    }

    function qt(tt, rt) {
      void 0 !== tt.className && (tt.scope = tt.className, delete tt.className)
    }

    function zt(tt, rt) {
      rt && tt.beginKeywords && (tt.Gx = "\\b(" + tt.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", tt.__beforeBegin = At, tt.keywords = tt.keywords || tt.beginKeywords, delete tt.beginKeywords, void 0 === tt.relevance && (tt.relevance = 0))
    }

    function lt(tt, rt) {
      Array.isArray(tt.illegal) && (tt.illegal = it(...tt.illegal))
    }

    function ot(tt, rt) {
      if (tt.match) {
        if (tt.Gx || tt.end) throw new Error("begin & end are not supported with match");
        tt.Gx = tt.match, delete tt.match
      }
    }

    function et(tt, rt) {
      void 0 === tt.relevance && (tt.relevance = 1)
    }
    const Ht = (tt, rt) => {
        if (!tt.beforeMatch) return;
        if (tt.starts) throw new Error("beforeMatch cannot be used with starts");
        const Bt = Object.assign({}, tt);
        Object.keys(tt).forEach((rt => {
          delete tt[rt]
        })), tt.keywords = Bt.keywords, tt.Gx = Mt(Bt.beforeMatch, xt(Bt.Gx)), tt.starts = {
          relevance: 0,
          contains: [Object.assign(Bt, {
            endsParent: !0
          })]
        }, tt.relevance = 0, delete Bt.beforeMatch
      },
      vt = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function It(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const kt = Object.create(null);
      return "string" === typeof tt ? St(Bt, tt.split(" ")) : Array.isArray(tt) ? St(Bt, tt) : Object.keys(tt).forEach((function(Bt) {
        Object.assign(kt, It(tt[Bt], rt, Bt))
      })), kt;

      function St(tt, Bt) {
        rt && (Bt = Bt.map((tt => tt.toLowerCase()))), Bt.forEach((function(rt) {
          const Bt = rt.split("|");
          kt[Bt[0]] = [tt, Gt(Bt[0], Bt[1])]
        }))
      }
    }

    function Gt(tt, rt) {
      return rt ? Number(rt) : function(tt) {
        return vt.includes(tt.toLowerCase())
      }(tt) ? 0 : 1
    }
    const Rt = {},
      Et = tt => {
        console.error(tt)
      },
      tr = function(tt) {
        for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
        console.log(`WARN: ${tt}`, ...Bt)
      },
      rr = (tt, rt) => {
        Rt[`${tt}/${rt}`] || (console.log(`Deprecated as of ${tt}. ${rt}`), Rt[`${tt}/${rt}`] = !0)
      },
      Br = new Error;

    function kr(tt, rt, Bt) {
      let {
        key: kt
      } = Bt, St = 0;
      const Nt = tt[kt],
        gt = {},
        Lt = {};
      for (let Yt = 1; Yt <= rt.length; Yt++) Lt[Yt + St] = Nt[Yt], gt[Yt + St] = !0, St += Wt(rt[Yt - 1]);
      tt[kt] = Lt, tt[kt]._emit = gt, tt[kt]._multi = !0
    }

    function Sr(tt) {
      ! function(tt) {
        tt.scope && "object" === typeof tt.scope && null !== tt.scope && (tt.beginScope = tt.scope, delete tt.scope)
      }(tt), "string" === typeof tt.beginScope && (tt.beginScope = {
          _wrap: tt.beginScope
        }), "string" === typeof tt.endScope && (tt.endScope = {
          _wrap: tt.endScope
        }),
        function(tt) {
          if (Array.isArray(tt.Gx)) {
            if (tt.skip || tt.excludeBegin || tt.returnBegin) throw Et("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), Br;
            if ("object" !== typeof tt.beginScope || null === tt.beginScope) throw Et("beginScope must be object"), Br;
            kr(tt, tt.Gx, {
              key: "beginScope"
            }), tt.Gx = Kt(tt.Gx, {
              joinWith: ""
            })
          }
        }(tt),
        function(tt) {
          if (Array.isArray(tt.end)) {
            if (tt.skip || tt.excludeEnd || tt.returnEnd) throw Et("skip, excludeEnd, returnEnd not compatible with endScope: {}"), Br;
            if ("object" !== typeof tt.endScope || null === tt.endScope) throw Et("endScope must be object"), Br;
            kr(tt, tt.end, {
              key: "endScope"
            }), tt.end = Kt(tt.end, {
              joinWith: ""
            })
          }
        }(tt)
    }

    function Nr(tt) {
      function rt(rt, Bt) {
        return new RegExp(dt(rt), "m" + (tt.case_insensitive ? "i" : "") + (tt.unicodeRegex ? "u" : "") + (Bt ? "g" : ""))
      }
      class Bt {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(tt, rt) {
          rt.position = this.position++, this.matchIndexes[this.matchAt] = rt, this.regexes.push([rt, tt]), this.matchAt += Wt(tt) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const tt = this.regexes.map((tt => tt[1]));
          this.matcherRe = rt(Kt(tt, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(tt) {
          this.matcherRe.lastIndex = this.lastIndex;
          const rt = this.matcherRe.exec(tt);
          if (!rt) return null;
          const Bt = rt.findIndex(((tt, rt) => rt > 0 && void 0 !== tt)),
            kt = this.matchIndexes[Bt];
          return rt.splice(0, Bt), Object.assign(rt, kt)
        }
      }
      class kt {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(tt) {
          if (this.multiRegexes[tt]) return this.multiRegexes[tt];
          const rt = new Bt;
          return this.rules.slice(tt).forEach((tt => {
            let [Bt, kt] = tt;
            return rt.addRule(Bt, kt)
          })), rt.compile(), this.multiRegexes[tt] = rt, rt
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(tt, rt) {
          this.rules.push([tt, rt]), "Gx" === rt.type && this.count++
        }
        exec(tt) {
          const rt = this.getMatcher(this.regexIndex);
          rt.lastIndex = this.lastIndex;
          let Bt = rt.exec(tt);
          if (this.resumingScanAtSamePosition())
            if (Bt && Bt.index === this.lastIndex);
            else {
              const rt = this.getMatcher(0);
              rt.lastIndex = this.lastIndex + 1, Bt = rt.exec(tt)
            } return Bt && (this.regexIndex += Bt.position + 1, this.regexIndex === this.count && this.considerAll()), Bt
        }
      }
      if (tt.compilerExtensions || (tt.compilerExtensions = []), tt.contains && tt.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return tt.classNameAliases = St(tt.classNameAliases || {}),
        function Bt(Nt, gt) {
          const Lt = Nt;
          if (Nt.isCompiled) return Lt;
          [qt, ot, Sr, Ht].forEach((tt => tt(Nt, gt))), tt.compilerExtensions.forEach((tt => tt(Nt, gt))), Nt.__beforeBegin = null, [zt, lt, et].forEach((tt => tt(Nt, gt))), Nt.isCompiled = !0;
          let Yt = null;
          return "object" === typeof Nt.keywords && Nt.keywords.$pattern && (Nt.keywords = Object.assign({}, Nt.keywords), Yt = Nt.keywords.$pattern, delete Nt.keywords.$pattern), Yt = Yt || /\w+/, Nt.keywords && (Nt.keywords = It(Nt.keywords, tt.case_insensitive)), Lt.keywordPatternRe = rt(Yt, !0), gt && (Nt.Gx || (Nt.Gx = /\B|\b/), Lt.beginRe = rt(Lt.Gx), Nt.end || Nt.endsWithParent || (Nt.end = /\B|\b/), Nt.end && (Lt.endRe = rt(Lt.end)), Lt.terminatorEnd = dt(Lt.end) || "", Nt.endsWithParent && gt.terminatorEnd && (Lt.terminatorEnd += (Nt.end ? "|" : "") + gt.terminatorEnd)), Nt.illegal && (Lt.illegalRe = rt(Nt.illegal)), Nt.contains || (Nt.contains = []), Nt.contains = [].concat(...Nt.contains.map((function(tt) {
            return function(tt) {
              tt.variants && !tt.cachedVariants && (tt.cachedVariants = tt.variants.map((function(rt) {
                return St(tt, {
                  variants: null
                }, rt)
              })));
              if (tt.cachedVariants) return tt.cachedVariants;
              if (gr(tt)) return St(tt, {
                starts: tt.starts ? St(tt.starts) : null
              });
              if (Object.isFrozen(tt)) return St(tt);
              return tt
            }("self" === tt ? Nt : tt)
          }))), Nt.contains.forEach((function(tt) {
            Bt(tt, Lt)
          })), Nt.starts && Bt(Nt.starts, gt), Lt.matcher = function(tt) {
            const rt = new kt;
            return tt.contains.forEach((tt => rt.addRule(tt.Gx, {
              rule: tt,
              type: "Gx"
            }))), tt.terminatorEnd && rt.addRule(tt.terminatorEnd, {
              type: "end"
            }), tt.illegal && rt.addRule(tt.illegal, {
              type: "illegal"
            }), rt
          }(Lt), Lt
        }(tt)
    }

    function gr(tt) {
      return !!tt && (tt.endsWithParent || gr(tt.starts))
    }
    class Lr extends Error {
      constructor(tt, rt) {
        super(tt), this.name = "HTMLInjectionError", this.html = rt
      }
    }
    const Yr = kt,
      Dr = St,
      dr = Symbol("nomatch"),
      xr = function(tt) {
        const kt = Object.create(null),
          St = Object.create(null),
          Nt = [];
        let gt = !0;
        const Lt = "Could not find the language '{}', did you forget to load/include a language module?",
          Yt = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let dt = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Dt
        };

        function Wt(tt) {
          return dt.noHighlightRe.test(tt)
        }

        function ft(tt, rt, Bt) {
          let kt = "",
            St = "";
          "object" === typeof rt ? (kt = tt, Bt = rt.ignoreIllegals, St = rt.language) : (rr("10.7.0", "highlight(lang, code, ...args) has been deprecated."), rr("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), St = tt, kt = rt), void 0 === Bt && (Bt = !0);
          const Nt = {
            code: kt,
            language: St
          };
          Pt("before:highlight", Nt);
          const gt = Nt.result ? Nt.result : Kt(Nt.language, Nt.code, Bt);
          return gt.code = Nt.code, Pt("after:highlight", gt), gt
        }

        function Kt(tt, rt, St, Nt) {
          const Yt = Object.create(null);

          function Dt() {
            if (!Pt.keywords) return void bt.addText(mt);
            let tt = 0;
            Pt.keywordPatternRe.lastIndex = 0;
            let rt = Pt.keywordPatternRe.exec(mt),
              Bt = "";
            for (; rt;) {
              Bt += mt.substring(tt, rt.index);
              const St = wt.case_insensitive ? rt[0].toLowerCase() : rt[0],
                Nt = (kt = St, Pt.keywords[kt]);
              if (Nt) {
                const [tt, kt] = Nt;
                if (bt.addText(Bt), Bt = "", Yt[St] = (Yt[St] || 0) + 1, Yt[St] <= 7 && (yt += kt), tt.startsWith("_")) Bt += rt[0];
                else {
                  const Bt = wt.classNameAliases[tt] || tt;
                  nt(rt[0], Bt)
                }
              } else Bt += rt[0];
              tt = Pt.keywordPatternRe.lastIndex, rt = Pt.keywordPatternRe.exec(mt)
            }
            var kt;
            Bt += mt.substring(tt), bt.addText(Bt)
          }

          function xt() {
            null != Pt.subLanguage ? function() {
              if ("" === mt) return;
              let tt = null;
              if ("string" === typeof Pt.subLanguage) {
                if (!kt[Pt.subLanguage]) return void bt.addText(mt);
                tt = Kt(Pt.subLanguage, mt, !0, ct[Pt.subLanguage]), ct[Pt.subLanguage] = tt._top
              } else tt = Zt(mt, Pt.subLanguage.length ? Pt.subLanguage : null);
              Pt.relevance > 0 && (yt += tt.relevance), bt.__addSublanguage(tt._emitter, tt.language)
            }() : Dt(), mt = ""
          }

          function nt(tt, rt) {
            "" !== tt && (bt.startScope(rt), bt.addText(tt), bt.endScope())
          }

          function Ut(tt, rt) {
            let Bt = 1;
            const kt = rt.length - 1;
            for (; Bt <= kt;) {
              if (!tt._emit[Bt]) {
                Bt++;
                continue
              }
              const kt = wt.classNameAliases[tt[Bt]] || tt[Bt],
                St = rt[Bt];
              kt ? nt(St, kt) : (mt = St, Dt(), mt = ""), Bt++
            }
          }

          function Mt(tt, rt) {
            return tt.scope && "string" === typeof tt.scope && bt.openNode(wt.classNameAliases[tt.scope] || tt.scope), tt.beginScope && (tt.beginScope._wrap ? (nt(mt, wt.classNameAliases[tt.beginScope._wrap] || tt.beginScope._wrap), mt = "") : tt.beginScope._multi && (Ut(tt.beginScope, rt), mt = "")), Pt = Object.create(tt, {
              parent: {
                value: Pt
              }
            }), Pt
          }

          function it(tt, rt, kt) {
            let St = function(tt, rt) {
              const Bt = tt && tt.exec(rt);
              return Bt && 0 === Bt.index
            }(tt.endRe, kt);
            if (St) {
              if (tt["on:end"]) {
                const kt = new Bt(tt);
                tt["on:end"](rt, kt), kt.isMatchIgnored && (St = !1)
              }
              if (St) {
                for (; tt.endsParent && tt.parent;) tt = tt.parent;
                return tt
              }
            }
            if (tt.endsWithParent) return it(tt.parent, rt, kt)
          }

          function Wt(tt) {
            return 0 === Pt.matcher.regexIndex ? (mt += tt[0], 1) : (st = !0, 0)
          }

          function ft(tt) {
            const Bt = tt[0],
              kt = rt.substring(tt.index),
              St = it(Pt, tt, kt);
            if (!St) return dr;
            const Nt = Pt;
            Pt.endScope && Pt.endScope._wrap ? (xt(), nt(Bt, Pt.endScope._wrap)) : Pt.endScope && Pt.endScope._multi ? (xt(), Ut(Pt.endScope, tt)) : Nt.skip ? mt += Bt : (Nt.returnEnd || Nt.excludeEnd || (mt += Bt), xt(), Nt.excludeEnd && (mt = Bt));
            do {
              Pt.scope && bt.closeNode(), Pt.skip || Pt.subLanguage || (yt += Pt.relevance), Pt = Pt.parent
            } while (Pt !== St.parent);
            return St.starts && Mt(St.starts, tt), Nt.returnEnd ? 0 : Bt.length
          }
          let Xt = {};

          function Qt(kt, Nt) {
            const Lt = Nt && Nt[0];
            if (mt += kt, null == Lt) return xt(), 0;
            if ("Gx" === Xt.type && "end" === Nt.type && Xt.index === Nt.index && "" === Lt) {
              if (mt += rt.slice(Nt.index, Nt.index + 1), !gt) {
                const rt = new Error(`0 width match regex (${tt})`);
                throw rt.languageName = tt, rt.badRule = Xt.rule, rt
              }
              return 1
            }
            if (Xt = Nt, "Gx" === Nt.type) return function(tt) {
              const rt = tt[0],
                kt = tt.rule,
                St = new Bt(kt),
                Nt = [kt.__beforeBegin, kt["on:begin"]];
              for (const Bt of Nt)
                if (Bt && (Bt(tt, St), St.isMatchIgnored)) return Wt(rt);
              return kt.skip ? mt += rt : (kt.excludeBegin && (mt += rt), xt(), kt.returnBegin || kt.excludeBegin || (mt = rt)), Mt(kt, tt), kt.returnBegin ? 0 : rt.length
            }(Nt);
            if ("illegal" === Nt.type && !St) {
              const tt = new Error('Illegal lexeme "' + Lt + '" for mode "' + (Pt.scope || "<unnamed>") + '"');
              throw tt.mode = Pt, tt
            }
            if ("end" === Nt.type) {
              const tt = ft(Nt);
              if (tt !== dr) return tt
            }
            if ("illegal" === Nt.type && "" === Lt) return mt += "\n", 1;
            if (pt > 1e5 && pt > 3 * Nt.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return mt += Lt, Lt.length
          }
          const wt = ht(tt);
          if (!wt) throw Et(Lt.replace("{}", tt)), new Error('Unknown language: "' + tt + '"');
          const Ot = Nr(wt);
          let jt = "",
            Pt = Nt || Ot;
          const ct = {},
            bt = new dt.__emitter(dt);
          ! function() {
            const tt = [];
            for (let rt = Pt; rt !== wt; rt = rt.parent) rt.scope && tt.unshift(rt.scope);
            tt.forEach((tt => bt.openNode(tt)))
          }();
          let mt = "",
            yt = 0,
            Ft = 0,
            pt = 0,
            st = !1;
          try {
            if (wt.__emitTokens) wt.__emitTokens(rt, bt);
            else {
              for (Pt.matcher.considerAll();;) {
                pt++, st ? st = !1 : Pt.matcher.considerAll(), Pt.matcher.lastIndex = Ft;
                const tt = Pt.matcher.exec(rt);
                if (!tt) break;
                const Bt = Qt(rt.substring(Ft, tt.index), tt);
                Ft = tt.index + Bt
              }
              Qt(rt.substring(Ft))
            }
            return bt.finalize(), jt = bt.toHTML(), {
              language: tt,
              value: jt,
              relevance: yt,
              illegal: !1,
              _emitter: bt,
              _top: Pt
            }
          } catch (Ct) {
            if (Ct.message && Ct.message.includes("Illegal")) return {
              language: tt,
              value: Yr(rt),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ct.message,
                index: Ft,
                context: rt.slice(Ft - 100, Ft + 100),
                mode: Ct.mode,
                resultSoFar: jt
              },
              _emitter: bt
            };
            if (gt) return {
              language: tt,
              value: Yr(rt),
              illegal: !1,
              relevance: 0,
              errorRaised: Ct,
              _emitter: bt,
              _top: Pt
            };
            throw Ct
          }
        }

        function Zt(tt, rt) {
          rt = rt || dt.languages || Object.keys(kt);
          const Bt = function(tt) {
              const rt = {
                value: Yr(tt),
                illegal: !1,
                relevance: 0,
                _top: Yt,
                _emitter: new dt.__emitter(dt)
              };
              return rt._emitter.addText(tt), rt
            }(tt),
            St = rt.filter(ht).filter(jt).map((rt => Kt(rt, tt, !1)));
          St.unshift(Bt);
          const Nt = St.sort(((tt, rt) => {
              if (tt.relevance !== rt.relevance) return rt.relevance - tt.relevance;
              if (tt.language && rt.language) {
                if (ht(tt.language).supersetOf === rt.language) return 1;
                if (ht(rt.language).supersetOf === tt.language) return -1
              }
              return 0
            })),
            [gt, Lt] = Nt,
            Dt = gt;
          return Dt.secondBest = Lt, Dt
        }

        function Xt(tt) {
          let rt = null;
          const Bt = function(tt) {
            let rt = tt.className + " ";
            rt += tt.parentNode ? tt.parentNode.className : "";
            const Bt = dt.languageDetectRe.exec(rt);
            if (Bt) {
              const rt = ht(Bt[1]);
              return rt || (tr(Lt.replace("{}", Bt[1])), tr("Falling back to no-highlight mode for this block.", tt)), rt ? Bt[1] : "no-highlight"
            }
            return rt.split(/\s+/).find((tt => Wt(tt) || ht(tt)))
          }(tt);
          if (Wt(Bt)) return;
          if (Pt("before:highlightElement", {
              el: tt,
              language: Bt
            }), tt.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", tt);
          if (tt.children.length > 0 && (dt.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(tt)), dt.throwUnescapedHTML)) {
            throw new Lr("One of your code blocks includes unescaped HTML.", tt.innerHTML)
          }
          rt = tt;
          const kt = rt.textContent,
            Nt = Bt ? ft(kt, {
              language: Bt,
              ignoreIllegals: !0
            }) : Zt(kt);
          tt.innerHTML = Nt.value, tt.dataset.highlighted = "yes",
            function(tt, rt, Bt) {
              const kt = rt && St[rt] || Bt;
              tt.classList.add("hljs"), tt.classList.add(`language-${kt}`)
            }(tt, Bt, Nt.language), tt.result = {
              language: Nt.language,
              re: Nt.relevance,
              relevance: Nt.relevance
            }, Nt.secondBest && (tt.secondBest = {
              language: Nt.secondBest.language,
              relevance: Nt.secondBest.relevance
            }), Pt("after:highlightElement", {
              el: tt,
              result: Nt,
              text: kt
            })
        }
        let Qt = !1;

        function wt() {
          if ("loading" === document.readyState) return Qt || window.addEventListener("DOMContentLoaded", (function() {
            wt()
          }), !1), void(Qt = !0);
          document.querySelectorAll(dt.cssSelector).forEach(Xt)
        }

        function ht(tt) {
          return tt = (tt || "").toLowerCase(), kt[tt] || kt[St[tt]]
        }

        function Ot(tt, rt) {
          let {
            languageName: Bt
          } = rt;
          "string" === typeof tt && (tt = [tt]), tt.forEach((tt => {
            St[tt.toLowerCase()] = Bt
          }))
        }

        function jt(tt) {
          const rt = ht(tt);
          return rt && !rt.disableAutodetect
        }

        function Pt(tt, rt) {
          const Bt = tt;
          Nt.forEach((function(tt) {
            tt[Bt] && tt[Bt](rt)
          }))
        }
        Object.assign(tt, {
          highlight: ft,
          highlightAuto: Zt,
          highlightAll: wt,
          highlightElement: Xt,
          highlightBlock: function(tt) {
            return rr("10.7.0", "highlightBlock will be removed entirely in v12.0"), rr("10.7.0", "Please use highlightElement now."), Xt(tt)
          },
          configure: function(tt) {
            dt = Dr(dt, tt)
          },
          initHighlighting: () => {
            wt(), rr("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            wt(), rr("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(rt, Bt) {
            let St = null;
            try {
              St = Bt(tt)
            } catch (Nt) {
              if (Et("Language definition for '{}' could not be registered.".replace("{}", rt)), !gt) throw Nt;
              Et(Nt), St = Yt
            }
            St.name || (St.name = rt), kt[rt] = St, St.rawDefinition = Bt.bind(null, tt), St.aliases && Ot(St.aliases, {
              languageName: rt
            })
          },
          unregisterLanguage: function(tt) {
            delete kt[tt];
            for (const rt of Object.keys(St)) St[rt] === tt && delete St[rt]
          },
          listLanguages: function() {
            return Object.keys(kt)
          },
          getLanguage: ht,
          registerAliases: Ot,
          autoDetection: jt,
          inherit: Dr,
          addPlugin: function(tt) {
            ! function(tt) {
              tt["before:highlightBlock"] && !tt["before:highlightElement"] && (tt["before:highlightElement"] = rt => {
                tt["before:highlightBlock"](Object.assign({
                  block: rt.el
                }, rt))
              }), tt["after:highlightBlock"] && !tt["after:highlightElement"] && (tt["after:highlightElement"] = rt => {
                tt["after:highlightBlock"](Object.assign({
                  block: rt.el
                }, rt))
              })
            }(tt), Nt.push(tt)
          },
          removePlugin: function(tt) {
            const rt = Nt.indexOf(tt); - 1 !== rt && Nt.splice(rt, 1)
          }
        }), tt.debugMode = function() {
          gt = !1
        }, tt.safeMode = function() {
          gt = !0
        }, tt.versionString = "11.11.1", tt.regex = {
          concat: Mt,
          lookahead: xt,
          either: it,
          optional: Ut,
          anyNumberOfTimes: nt
        };
        for (const Bt in Jt) "object" === typeof Jt[Bt] && rt(Jt[Bt]);
        return Object.assign(tt, Jt), tt
      },
      nr = xr({});
    nr.newInstance = () => xr({}), tt.exports = nr, nr.HighlightJS = nr, nr.default = nr
  },
  7990: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt
    });
    const kt = Bt(7999)
  },
  8004: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt
    });
    const kt = "[A-Za-z$_][0-9A-Za-z$_]*",
      St = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Nt = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      gt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Lt = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Yt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Dt = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      dt = [].concat(Yt, gt, Lt);

    function xt(tt) {
      const rt = tt.regex,
        Bt = kt,
        xt = "<>",
        nt = "</>",
        Ut = {
          Gx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, rt) => {
            const Bt = tt[0].length + tt.index,
              kt = tt.input[Bt];
            if ("<" === kt || "," === kt) return void rt.ignoreMatch();
            let St;
            ">" === kt && (((tt, rt) => {
              let {
                after: Bt
              } = rt;
              const kt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(kt, Bt)
            })(tt, {
              after: Bt
            }) || rt.ignoreMatch());
            const Nt = tt.input.substring(Bt);
            ((St = Nt.match(/^\s*=/)) || (St = Nt.match(/^\s+extends\s+/)) && 0 === St.index) && rt.ignoreMatch()
          }
        },
        Mt = {
          $pattern: kt,
          keyword: St,
          literal: Nt,
          built_in: dt,
          "variable.language": Dt
        },
        it = "[0-9](_?[0-9])*",
        Wt = `\\.(${it})`,
        ft = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Kt = {
          className: "number",
          variants: [{
            Gx: `(\\b(${ft})((${Wt})|\\.)?|(${Wt}))[eE][+-]?(${it})\\b`
          }, {
            Gx: `\\b(${ft})\\b((${Wt})\\b|\\.)?|(${Wt})\\b`
          }, {
            Gx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Gx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Gx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Gx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Gx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Zt = {
          className: "subst",
          Gx: "\\$\\{",
          end: "\\}",
          keywords: Mt,
          contains: []
        },
        Xt = {
          Gx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "xml"
          }
        },
        Qt = {
          Gx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "css"
          }
        },
        wt = {
          Gx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "graphql"
          }
        },
        ht = {
          className: "string",
          Gx: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, Zt]
        },
        Ot = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Gx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Gx: "@[A-Za-z]+"
              }, {
                className: "type",
                Gx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Gx: Bt + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Gx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        jt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, Xt, Qt, wt, ht, {
          match: /\$\d+/
        }, Kt];
      Zt.contains = jt.concat({
        Gx: /\{/,
        end: /\}/,
        keywords: Mt,
        contains: ["self"].concat(jt)
      });
      const Pt = [].concat(Ot, Zt.contains),
        ct = Pt.concat([{
          Gx: /(\s*)\(/,
          end: /\)/,
          keywords: Mt,
          contains: ["self"].concat(Pt)
        }]),
        bt = {
          className: "params",
          Gx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Mt,
          contains: ct
        },
        mt = {
          variants: [{
            match: [/class/, /\s+/, Bt, /\s+/, /extends/, /\s+/, rt.concat(Bt, "(", rt.concat(/\./, Bt), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Bt],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        yt = {
          relevance: 0,
          match: rt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...gt, ...Lt]
          }
        },
        Ft = {
          variants: [{
            match: [/function/, /\s+/, Bt, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [bt],
          illegal: /%/
        };
      const pt = {
        match: rt.concat(/\b/, (st = [...Yt, "super", "import"].map((tt => `${tt}\\s*\\(`)), rt.concat("(?!", st.join("|"), ")")), Bt, rt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var st;
      const Ct = {
          Gx: rt.concat(/\./, rt.lookahead(rt.concat(Bt, /(?![0-9A-Za-z$_(])/))),
          end: Bt,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Vt = {
          match: [/get|set/, /\s+/, Bt, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Gx: /\(\)/
          }, bt]
        },
        Tt = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ut = {
          match: [/const|var|let/, /\s+/, Bt, /\s*/, /=\s*/, /(async\s*)?/, rt.lookahead(Tt)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [bt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Mt,
        exports: {
          PARAMS_CONTAINS: ct,
          CLASS_REFERENCE: yt
        },
        illegal: /#(?![$_A-z])/,
        contains: [tt.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Gx: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, Xt, Qt, wt, ht, Ot, {
          match: /\$\d+/
        }, Kt, yt, {
          scope: "attr",
          match: Bt + rt.lookahead(":"),
          relevance: 0
        }, ut, {
          Gx: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ot, tt.REGEXP_MODE, {
            className: "function",
            Gx: Tt,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Gx: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Gx: /\(\s*\)/,
                skip: !0
              }, {
                Gx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Mt,
                contains: ct
              }]
            }]
          }, {
            Gx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Gx: xt,
              end: nt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Gx: Ut.Gx,
              "on:begin": Ut.isTrulyOpeningTag,
              end: Ut.end
            }],
            subLanguage: "xml",
            contains: [{
              Gx: Ut.Gx,
              end: Ut.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Ft, {
          beginKeywords: "while if switch catch for"
        }, {
          Gx: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [bt, tt.inherit(tt.TITLE_MODE, {
            Gx: Bt,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ct, {
          match: "\\$" + Bt,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [bt]
        }, pt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mt, Vt, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8010: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt
    });
    const kt = "[A-Za-z$_][0-9A-Za-z$_]*",
      St = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      Nt = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      gt = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Lt = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Yt = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Dt = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      dt = [].concat(Yt, gt, Lt);

    function xt(tt) {
      const rt = tt.regex,
        Bt = kt,
        xt = "<>",
        nt = "</>",
        Ut = {
          Gx: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (tt, rt) => {
            const Bt = tt[0].length + tt.index,
              kt = tt.input[Bt];
            if ("<" === kt || "," === kt) return void rt.ignoreMatch();
            let St;
            ">" === kt && (((tt, rt) => {
              let {
                after: Bt
              } = rt;
              const kt = "</" + tt[0].slice(1);
              return -1 !== tt.input.indexOf(kt, Bt)
            })(tt, {
              after: Bt
            }) || rt.ignoreMatch());
            const Nt = tt.input.substring(Bt);
            ((St = Nt.match(/^\s*=/)) || (St = Nt.match(/^\s+extends\s+/)) && 0 === St.index) && rt.ignoreMatch()
          }
        },
        Mt = {
          $pattern: kt,
          keyword: St,
          literal: Nt,
          built_in: dt,
          "variable.language": Dt
        },
        it = "[0-9](_?[0-9])*",
        Wt = `\\.(${it})`,
        ft = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Kt = {
          className: "number",
          variants: [{
            Gx: `(\\b(${ft})((${Wt})|\\.)?|(${Wt}))[eE][+-]?(${it})\\b`
          }, {
            Gx: `\\b(${ft})\\b((${Wt})\\b|\\.)?|(${Wt})\\b`
          }, {
            Gx: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Gx: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Gx: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Gx: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Gx: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Zt = {
          className: "subst",
          Gx: "\\$\\{",
          end: "\\}",
          keywords: Mt,
          contains: []
        },
        Xt = {
          Gx: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "xml"
          }
        },
        Qt = {
          Gx: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "css"
          }
        },
        wt = {
          Gx: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [tt.BACKSLASH_ESCAPE, Zt],
            subLanguage: "graphql"
          }
        },
        ht = {
          className: "string",
          Gx: "`",
          end: "`",
          contains: [tt.BACKSLASH_ESCAPE, Zt]
        },
        Ot = {
          className: "comment",
          variants: [tt.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Gx: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Gx: "@[A-Za-z]+"
              }, {
                className: "type",
                Gx: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Gx: Bt + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Gx: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), tt.C_BLOCK_COMMENT_MODE, tt.C_LINE_COMMENT_MODE]
        },
        jt = [tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, Xt, Qt, wt, ht, {
          match: /\$\d+/
        }, Kt];
      Zt.contains = jt.concat({
        Gx: /\{/,
        end: /\}/,
        keywords: Mt,
        contains: ["self"].concat(jt)
      });
      const Pt = [].concat(Ot, Zt.contains),
        ct = Pt.concat([{
          Gx: /(\s*)\(/,
          end: /\)/,
          keywords: Mt,
          contains: ["self"].concat(Pt)
        }]),
        bt = {
          className: "params",
          Gx: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Mt,
          contains: ct
        },
        mt = {
          variants: [{
            match: [/class/, /\s+/, Bt, /\s+/, /extends/, /\s+/, rt.concat(Bt, "(", rt.concat(/\./, Bt), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Bt],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        yt = {
          relevance: 0,
          match: rt.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...gt, ...Lt]
          }
        },
        Ft = {
          variants: [{
            match: [/function/, /\s+/, Bt, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [bt],
          illegal: /%/
        };
      const pt = {
        match: rt.concat(/\b/, (st = [...Yt, "super", "import"].map((tt => `${tt}\\s*\\(`)), rt.concat("(?!", st.join("|"), ")")), Bt, rt.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var st;
      const Ct = {
          Gx: rt.concat(/\./, rt.lookahead(rt.concat(Bt, /(?![0-9A-Za-z$_(])/))),
          end: Bt,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Vt = {
          match: [/get|set/, /\s+/, Bt, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Gx: /\(\)/
          }, bt]
        },
        Tt = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + tt.UNDERSCORE_IDENT_RE + ")\\s*=>",
        ut = {
          match: [/const|var|let/, /\s+/, Bt, /\s*/, /=\s*/, /(async\s*)?/, rt.lookahead(Tt)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [bt]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Mt,
        exports: {
          PARAMS_CONTAINS: ct,
          CLASS_REFERENCE: yt
        },
        illegal: /#(?![$_A-z])/,
        contains: [tt.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Gx: /^\s*['"]use (strict|asm)['"]/
        }, tt.APOS_STRING_MODE, tt.QUOTE_STRING_MODE, Xt, Qt, wt, ht, Ot, {
          match: /\$\d+/
        }, Kt, yt, {
          scope: "attr",
          match: Bt + rt.lookahead(":"),
          relevance: 0
        }, ut, {
          Gx: "(" + tt.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ot, tt.REGEXP_MODE, {
            className: "function",
            Gx: Tt,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Gx: tt.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Gx: /\(\s*\)/,
                skip: !0
              }, {
                Gx: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Mt,
                contains: ct
              }]
            }]
          }, {
            Gx: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Gx: xt,
              end: nt
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Gx: Ut.Gx,
              "on:begin": Ut.isTrulyOpeningTag,
              end: Ut.end
            }],
            subLanguage: "xml",
            contains: [{
              Gx: Ut.Gx,
              end: Ut.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Ft, {
          beginKeywords: "while if switch catch for"
        }, {
          Gx: "\\b(?!function)" + tt.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [bt, tt.inherit(tt.TITLE_MODE, {
            Gx: Bt,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ct, {
          match: "\\$" + Bt,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [bt]
        }, pt, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, mt, Vt, {
          match: /\$[(.]/
        }]
      }
    }

    function nt(tt) {
      const rt = tt.regex,
        Bt = xt(tt),
        gt = kt,
        Lt = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Yt = {
          Gx: [/namespace/, /\s+/, tt.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        nt = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Lt
          },
          contains: [Bt.exports.CLASS_REFERENCE]
        },
        Ut = {
          $pattern: kt,
          keyword: St.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: Nt,
          built_in: dt.concat(Lt),
          "variable.language": Dt
        },
        Mt = {
          className: "meta",
          Gx: "@" + gt
        },
        it = (tt, rt, Bt) => {
          const kt = tt.contains.findIndex((tt => tt.label === rt));
          if (-1 === kt) throw new Error("can not find mode to replace");
          tt.contains.splice(kt, 1, Bt)
        };
      Object.assign(Bt.keywords, Ut), Bt.exports.PARAMS_CONTAINS.push(Mt);
      const Wt = Bt.contains.find((tt => "attr" === tt.scope)),
        ft = Object.assign({}, Wt, {
          match: rt.concat(gt, rt.lookahead(/\s*\?:/))
        });
      Bt.exports.PARAMS_CONTAINS.push([Bt.exports.CLASS_REFERENCE, Wt, ft]), Bt.contains = Bt.contains.concat([Mt, Yt, nt, ft]), it(Bt, "shebang", tt.SHEBANG()), it(Bt, "use_strict", {
        className: "meta",
        relevance: 10,
        Gx: /^\s*['"]use strict['"]/
      });
      return Bt.contains.find((tt => "func.def" === tt.label)).relevance = 0, Object.assign(Bt, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);