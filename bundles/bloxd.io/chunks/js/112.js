export const id = 112;
export const ids = [112];
export const modules = {
  7699: kk => {
    function mk(kk) {
      return kk instanceof Map ? kk.clear = kk.delete = kk.set = function() {
        throw new Error("map is read-only")
      } : kk instanceof Set && (kk.add = kk.clear = kk.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(kk), Object.getOwnPropertyNames(kk).forEach((Gk => {
        const Qk = kk[Gk],
          hk = typeof Qk;
        "object" !== hk && "function" !== hk || Object.isFrozen(Qk) || mk(Qk)
      })), kk
    }
    class Gk {
      constructor(kk) {
        void 0 === kk.data && (kk.data = {}), this.data = kk.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function Qk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function hk(kk) {
      const mk = Object.create(null);
      for (const ck in kk) mk[ck] = kk[ck];
      for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
      return Qk.forEach((function(kk) {
        for (const Gk in kk) mk[Gk] = kk[Gk]
      })), mk
    }
    const ck = kk => !!kk.scope;
    class xk {
      constructor(kk, mk) {
        this.buffer = "", this.classPrefix = mk.classPrefix, kk.walk(this)
      }
      addText(kk) {
        this.buffer += Qk(kk)
      }
      openNode(kk) {
        if (!ck(kk)) return;
        const mk = ((kk, mk) => {
          let {
            prefix: Gk
          } = mk;
          if (kk.startsWith("language:")) return kk.replace("language:", "language-");
          if (kk.includes(".")) {
            const mk = kk.split(".");
            return [`${Gk}${mk.shift()}`, ...mk.map(((kk, mk) => `${kk}${"_".repeat(mk+1)}`))].join(" ")
          }
          return `${Gk}${kk}`
        })(kk.scope, {
          prefix: this.classPrefix
        });
        this.span(mk)
      }
      closeNode(kk) {
        ck(kk) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(kk) {
        this.buffer += `<span class="${kk}">`
      }
    }
    const Hk = function() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const mk = {
        children: []
      };
      return Object.assign(mk, kk), mk
    };
    class Jk {
      constructor() {
        this.uC = Hk(), this.stack = [this.uC]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.uC
      }
      add(kk) {
        this.top.children.push(kk)
      }
      openNode(kk) {
        const mk = Hk({
          scope: kk
        });
        this.add(mk), this.stack.push(mk)
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop()
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.uC, null, 4)
      }
      walk(kk) {
        return this.constructor._walk(kk, this.uC)
      }
      static _walk(kk, mk) {
        return "string" === typeof mk ? kk.addText(mk) : mk.children && (kk.openNode(mk), mk.children.forEach((mk => this._walk(kk, mk))), kk.closeNode(mk)), kk
      }
      static _collapse(kk) {
        "string" !== typeof kk && kk.children && (kk.children.every((kk => "string" === typeof kk)) ? kk.children = [kk.children.join("")] : kk.children.forEach((kk => {
          Jk._collapse(kk)
        })))
      }
    }
    class dk extends Jk {
      constructor(kk) {
        super(), this.options = kk
      }
      addText(kk) {
        "" !== kk && this.add(kk)
      }
      startScope(kk) {
        this.openNode(kk)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(kk, mk) {
        const Gk = kk.root;
        mk && (Gk.scope = `language:${mk}`), this.add(Gk)
      }
      toHTML() {
        return new xk(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Zk(kk) {
      return kk ? "string" === typeof kk ? kk : kk.source : null
    }

    function jk(kk) {
      return ek("(?=", kk, ")")
    }

    function Mk(kk) {
      return ek("(?:", kk, ")*")
    }

    function nk(kk) {
      return ek("(?:", kk, ")?")
    }

    function ek() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      return mk.map((kk => Zk(kk))).join("")
    }

    function Xk() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      const Qk = function(kk) {
        const mk = kk[kk.length - 1];
        return "object" === typeof mk && mk.constructor === Object ? (kk.splice(kk.length - 1, 1), mk) : {}
      }(mk);
      return "(" + (Qk.capture ? "" : "?:") + mk.map((kk => Zk(kk))).join("|") + ")"
    }

    function Uk(kk) {
      return new RegExp(kk.toString() + "|").exec("").length - 1
    }
    const gk = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function lk(kk, mk) {
      let {
        joinWith: Gk
      } = mk, Qk = 0;
      return kk.map((kk => {
        Qk += 1;
        const mk = Qk;
        let Gk = Zk(kk),
          hk = "";
        for (; Gk.length > 0;) {
          const kk = gk.exec(Gk);
          if (!kk) {
            hk += Gk;
            break
          }
          hk += Gk.substring(0, kk.index), Gk = Gk.substring(kk.index + kk[0].length), "\\" === kk[0][0] && kk[1] ? hk += "\\" + String(Number(kk[1]) + mk) : (hk += kk[0], "(" === kk[0] && Qk++)
        }
        return hk
      })).map((kk => `(${kk})`)).join(Gk)
    }
    const pk = "[a-zA-Z]\\w*",
      qk = "[a-zA-Z_]\\w*",
      Ck = "\\b\\d+(\\.\\d+)?",
      Rk = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      Pk = "\\b(0b[01]+)",
      Lk = {
        Vj: "\\\\[\\s\\S]",
        relevance: 0
      },
      ik = {
        scope: "string",
        Vj: "'",
        end: "'",
        illegal: "\\n",
        contains: [Lk]
      },
      Ik = {
        scope: "string",
        Vj: '"',
        end: '"',
        illegal: "\\n",
        contains: [Lk]
      },
      Tk = function(kk, mk) {
        const Gk = hk({
          scope: "comment",
          Vj: kk,
          end: mk,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Gk.contains.push({
          scope: "doctag",
          Vj: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const Qk = Xk("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Gk.contains.push({
          Vj: ek(/[ ]+/, "(", Qk, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Gk
      },
      vk = Tk("//", "$"),
      Sk = Tk("/\\*", "\\*/"),
      uk = Tk("#", "$"),
      Dk = {
        scope: "number",
        Vj: Ck,
        relevance: 0
      },
      ak = {
        scope: "number",
        Vj: Rk,
        relevance: 0
      },
      wk = {
        scope: "number",
        Vj: Pk,
        relevance: 0
      },
      Ek = {
        scope: "regexp",
        Vj: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Lk, {
          Vj: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Lk]
        }]
      },
      Yk = {
        scope: "title",
        Vj: pk,
        relevance: 0
      },
      Ok = {
        scope: "title",
        Vj: qk,
        relevance: 0
      },
      Kk = {
        Vj: "\\.\\s*" + qk,
        relevance: 0
      };
    var bk = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: ik,
      BACKSLASH_ESCAPE: Lk,
      BINARY_NUMBER_MODE: wk,
      BINARY_NUMBER_RE: Pk,
      COMMENT: Tk,
      C_BLOCK_COMMENT_MODE: Sk,
      C_LINE_COMMENT_MODE: vk,
      C_NUMBER_MODE: ak,
      C_NUMBER_RE: Rk,
      END_SAME_AS_BEGIN: function(kk) {
        return Object.assign(kk, {
          "on:begin": (kk, mk) => {
            mk.data._beginMatch = kk[1]
          },
          "on:end": (kk, mk) => {
            mk.data._beginMatch !== kk[1] && mk.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: uk,
      IDENT_RE: pk,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: Kk,
      NUMBER_MODE: Dk,
      NUMBER_RE: Ck,
      PHRASAL_WORDS_MODE: {
        Vj: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Ik,
      REGEXP_MODE: Ek,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const mk = /^#![ ]*\//;
        return kk.binary && (kk.Vj = ek(mk, /.*\b/, kk.binary, /\b.*/)), hk({
          scope: "meta",
          Vj: mk,
          end: /$/,
          relevance: 0,
          "on:begin": (kk, mk) => {
            0 !== kk.index && mk.ignoreMatch()
          }
        }, kk)
      },
      TITLE_MODE: Yk,
      UNDERSCORE_IDENT_RE: qk,
      UNDERSCORE_TITLE_MODE: Ok
    });

    function tk(kk, mk) {
      "." === kk.input[kk.index - 1] && mk.ignoreMatch()
    }

    function Bk(kk, mk) {
      void 0 !== kk.className && (kk.scope = kk.className, delete kk.className)
    }

    function Nk(kk, mk) {
      mk && kk.beginKeywords && (kk.Vj = "\\b(" + kk.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", kk.__beforeBegin = tk, kk.keywords = kk.keywords || kk.beginKeywords, delete kk.beginKeywords, void 0 === kk.relevance && (kk.relevance = 0))
    }

    function Wk(kk, mk) {
      Array.isArray(kk.illegal) && (kk.illegal = Xk(...kk.illegal))
    }

    function Vk(kk, mk) {
      if (kk.match) {
        if (kk.Vj || kk.end) throw new Error("begin & end are not supported with match");
        kk.Vj = kk.match, delete kk.match
      }
    }

    function zk(kk, mk) {
      void 0 === kk.relevance && (kk.relevance = 1)
    }
    const Ak = (kk, mk) => {
        if (!kk.beforeMatch) return;
        if (kk.starts) throw new Error("beforeMatch cannot be used with starts");
        const Gk = Object.assign({}, kk);
        Object.keys(kk).forEach((mk => {
          delete kk[mk]
        })), kk.keywords = Gk.keywords, kk.Vj = ek(Gk.beforeMatch, jk(Gk.Vj)), kk.starts = {
          relevance: 0,
          contains: [Object.assign(Gk, {
            endsParent: !0
          })]
        }, kk.relevance = 0, delete Gk.beforeMatch
      },
      yk = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Fk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const Qk = Object.create(null);
      return "string" === typeof kk ? hk(Gk, kk.split(" ")) : Array.isArray(kk) ? hk(Gk, kk) : Object.keys(kk).forEach((function(Gk) {
        Object.assign(Qk, Fk(kk[Gk], mk, Gk))
      })), Qk;

      function hk(kk, Gk) {
        mk && (Gk = Gk.map((kk => kk.toLowerCase()))), Gk.forEach((function(mk) {
          const Gk = mk.split("|");
          Qk[Gk[0]] = [kk, fk(Gk[0], Gk[1])]
        }))
      }
    }

    function fk(kk, mk) {
      return mk ? Number(mk) : function(kk) {
        return yk.includes(kk.toLowerCase())
      }(kk) ? 0 : 1
    }
    const rk = {},
      sk = kk => {
        console.error(kk)
      },
      km = function(kk) {
        for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
        console.log(`WARN: ${kk}`, ...Gk)
      },
      mm = (kk, mk) => {
        rk[`${kk}/${mk}`] || (console.log(`Deprecated as of ${kk}. ${mk}`), rk[`${kk}/${mk}`] = !0)
      },
      Gm = new Error;

    function Qm(kk, mk, Gk) {
      let {
        key: Qk
      } = Gk, hk = 0;
      const ck = kk[Qk],
        xk = {},
        Hk = {};
      for (let Jk = 1; Jk <= mk.length; Jk++) Hk[Jk + hk] = ck[Jk], xk[Jk + hk] = !0, hk += Uk(mk[Jk - 1]);
      kk[Qk] = Hk, kk[Qk]._emit = xk, kk[Qk]._multi = !0
    }

    function hm(kk) {
      ! function(kk) {
        kk.scope && "object" === typeof kk.scope && null !== kk.scope && (kk.beginScope = kk.scope, delete kk.scope)
      }(kk), "string" === typeof kk.beginScope && (kk.beginScope = {
          _wrap: kk.beginScope
        }), "string" === typeof kk.endScope && (kk.endScope = {
          _wrap: kk.endScope
        }),
        function(kk) {
          if (Array.isArray(kk.Vj)) {
            if (kk.skip || kk.excludeBegin || kk.returnBegin) throw sk("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), Gm;
            if ("object" !== typeof kk.beginScope || null === kk.beginScope) throw sk("beginScope must be object"), Gm;
            Qm(kk, kk.Vj, {
              key: "beginScope"
            }), kk.Vj = lk(kk.Vj, {
              joinWith: ""
            })
          }
        }(kk),
        function(kk) {
          if (Array.isArray(kk.end)) {
            if (kk.skip || kk.excludeEnd || kk.returnEnd) throw sk("skip, excludeEnd, returnEnd not compatible with endScope: {}"), Gm;
            if ("object" !== typeof kk.endScope || null === kk.endScope) throw sk("endScope must be object"), Gm;
            Qm(kk, kk.end, {
              key: "endScope"
            }), kk.end = lk(kk.end, {
              joinWith: ""
            })
          }
        }(kk)
    }

    function cm(kk) {
      function mk(mk, Gk) {
        return new RegExp(Zk(mk), "m" + (kk.case_insensitive ? "i" : "") + (kk.unicodeRegex ? "u" : "") + (Gk ? "g" : ""))
      }
      class Gk {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(kk, mk) {
          mk.position = this.position++, this.matchIndexes[this.matchAt] = mk, this.regexes.push([mk, kk]), this.matchAt += Uk(kk) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const kk = this.regexes.map((kk => kk[1]));
          this.matcherRe = mk(lk(kk, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(kk) {
          this.matcherRe.lastIndex = this.lastIndex;
          const mk = this.matcherRe.exec(kk);
          if (!mk) return null;
          const Gk = mk.findIndex(((kk, mk) => mk > 0 && void 0 !== kk)),
            Qk = this.matchIndexes[Gk];
          return mk.splice(0, Gk), Object.assign(mk, Qk)
        }
      }
      class Qk {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(kk) {
          if (this.multiRegexes[kk]) return this.multiRegexes[kk];
          const mk = new Gk;
          return this.rules.slice(kk).forEach((kk => {
            let [Gk, Qk] = kk;
            return mk.addRule(Gk, Qk)
          })), mk.compile(), this.multiRegexes[kk] = mk, mk
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(kk, mk) {
          this.rules.push([kk, mk]), "Vj" === mk.type && this.count++
        }
        exec(kk) {
          const mk = this.getMatcher(this.regexIndex);
          mk.lastIndex = this.lastIndex;
          let Gk = mk.exec(kk);
          if (this.resumingScanAtSamePosition())
            if (Gk && Gk.index === this.lastIndex);
            else {
              const mk = this.getMatcher(0);
              mk.lastIndex = this.lastIndex + 1, Gk = mk.exec(kk)
            } return Gk && (this.regexIndex += Gk.position + 1, this.regexIndex === this.count && this.considerAll()), Gk
        }
      }
      if (kk.compilerExtensions || (kk.compilerExtensions = []), kk.contains && kk.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return kk.classNameAliases = hk(kk.classNameAliases || {}),
        function Gk(ck, xk) {
          const Hk = ck;
          if (ck.isCompiled) return Hk;
          [Bk, Vk, hm, Ak].forEach((kk => kk(ck, xk))), kk.compilerExtensions.forEach((kk => kk(ck, xk))), ck.__beforeBegin = null, [Nk, Wk, zk].forEach((kk => kk(ck, xk))), ck.isCompiled = !0;
          let Jk = null;
          return "object" === typeof ck.keywords && ck.keywords.$pattern && (ck.keywords = Object.assign({}, ck.keywords), Jk = ck.keywords.$pattern, delete ck.keywords.$pattern), Jk = Jk || /\w+/, ck.keywords && (ck.keywords = Fk(ck.keywords, kk.case_insensitive)), Hk.keywordPatternRe = mk(Jk, !0), xk && (ck.Vj || (ck.Vj = /\B|\b/), Hk.beginRe = mk(Hk.Vj), ck.end || ck.endsWithParent || (ck.end = /\B|\b/), ck.end && (Hk.endRe = mk(Hk.end)), Hk.terminatorEnd = Zk(Hk.end) || "", ck.endsWithParent && xk.terminatorEnd && (Hk.terminatorEnd += (ck.end ? "|" : "") + xk.terminatorEnd)), ck.illegal && (Hk.illegalRe = mk(ck.illegal)), ck.contains || (ck.contains = []), ck.contains = [].concat(...ck.contains.map((function(kk) {
            return function(kk) {
              kk.variants && !kk.cachedVariants && (kk.cachedVariants = kk.variants.map((function(mk) {
                return hk(kk, {
                  variants: null
                }, mk)
              })));
              if (kk.cachedVariants) return kk.cachedVariants;
              if (xm(kk)) return hk(kk, {
                starts: kk.starts ? hk(kk.starts) : null
              });
              if (Object.isFrozen(kk)) return hk(kk);
              return kk
            }("self" === kk ? ck : kk)
          }))), ck.contains.forEach((function(kk) {
            Gk(kk, Hk)
          })), ck.starts && Gk(ck.starts, xk), Hk.matcher = function(kk) {
            const mk = new Qk;
            return kk.contains.forEach((kk => mk.addRule(kk.Vj, {
              rule: kk,
              type: "Vj"
            }))), kk.terminatorEnd && mk.addRule(kk.terminatorEnd, {
              type: "end"
            }), kk.illegal && mk.addRule(kk.illegal, {
              type: "illegal"
            }), mk
          }(Hk), Hk
        }(kk)
    }

    function xm(kk) {
      return !!kk && (kk.endsWithParent || xm(kk.starts))
    }
    class Hm extends Error {
      constructor(kk, mk) {
        super(kk), this.name = "HTMLInjectionError", this.html = mk
      }
    }
    const Jm = Qk,
      dm = hk,
      Zm = Symbol("nomatch"),
      jm = function(kk) {
        const Qk = Object.create(null),
          hk = Object.create(null),
          ck = [];
        let xk = !0;
        const Hk = "Could not find the language '{}', did you forget to load/include a language module?",
          Jk = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Zk = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: dk
        };

        function Uk(kk) {
          return Zk.noHighlightRe.test(kk)
        }

        function gk(kk, mk, Gk) {
          let Qk = "",
            hk = "";
          "object" === typeof mk ? (Qk = kk, Gk = mk.ignoreIllegals, hk = mk.language) : (mm("10.7.0", "highlight(lang, code, ...args) has been deprecated."), mm("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), hk = kk, Qk = mk), void 0 === Gk && (Gk = !0);
          const ck = {
            code: Qk,
            language: hk
          };
          Ik("before:highlight", ck);
          const xk = ck.result ? ck.result : lk(ck.language, ck.code, Gk);
          return xk.code = ck.code, Ik("after:highlight", xk), xk
        }

        function lk(kk, mk, hk, ck) {
          const Jk = Object.create(null);

          function dk() {
            if (!Ik.keywords) return void vk.addText(Sk);
            let kk = 0;
            Ik.keywordPatternRe.lastIndex = 0;
            let mk = Ik.keywordPatternRe.exec(Sk),
              Gk = "";
            for (; mk;) {
              Gk += Sk.substring(kk, mk.index);
              const hk = Rk.case_insensitive ? mk[0].toLowerCase() : mk[0],
                ck = (Qk = hk, Ik.keywords[Qk]);
              if (ck) {
                const [kk, Qk] = ck;
                if (vk.addText(Gk), Gk = "", Jk[hk] = (Jk[hk] || 0) + 1, Jk[hk] <= 7 && (uk += Qk), kk.startsWith("_")) Gk += mk[0];
                else {
                  const Gk = Rk.classNameAliases[kk] || kk;
                  Mk(mk[0], Gk)
                }
              } else Gk += mk[0];
              kk = Ik.keywordPatternRe.lastIndex, mk = Ik.keywordPatternRe.exec(Sk)
            }
            var Qk;
            Gk += Sk.substring(kk), vk.addText(Gk)
          }

          function jk() {
            null != Ik.subLanguage ? function() {
              if ("" === Sk) return;
              let kk = null;
              if ("string" === typeof Ik.subLanguage) {
                if (!Qk[Ik.subLanguage]) return void vk.addText(Sk);
                kk = lk(Ik.subLanguage, Sk, !0, Tk[Ik.subLanguage]), Tk[Ik.subLanguage] = kk._top
              } else kk = pk(Sk, Ik.subLanguage.length ? Ik.subLanguage : null);
              Ik.relevance > 0 && (uk += kk.relevance), vk.__addSublanguage(kk._emitter, kk.language)
            }() : dk(), Sk = ""
          }

          function Mk(kk, mk) {
            "" !== kk && (vk.startScope(mk), vk.addText(kk), vk.endScope())
          }

          function nk(kk, mk) {
            let Gk = 1;
            const Qk = mk.length - 1;
            for (; Gk <= Qk;) {
              if (!kk._emit[Gk]) {
                Gk++;
                continue
              }
              const Qk = Rk.classNameAliases[kk[Gk]] || kk[Gk],
                hk = mk[Gk];
              Qk ? Mk(hk, Qk) : (Sk = hk, dk(), Sk = ""), Gk++
            }
          }

          function ek(kk, mk) {
            return kk.scope && "string" === typeof kk.scope && vk.openNode(Rk.classNameAliases[kk.scope] || kk.scope), kk.beginScope && (kk.beginScope._wrap ? (Mk(Sk, Rk.classNameAliases[kk.beginScope._wrap] || kk.beginScope._wrap), Sk = "") : kk.beginScope._multi && (nk(kk.beginScope, mk), Sk = "")), Ik = Object.create(kk, {
              parent: {
                value: Ik
              }
            }), Ik
          }

          function Xk(kk, mk, Qk) {
            let hk = function(kk, mk) {
              const Gk = kk && kk.exec(mk);
              return Gk && 0 === Gk.index
            }(kk.endRe, Qk);
            if (hk) {
              if (kk["on:end"]) {
                const Qk = new Gk(kk);
                kk["on:end"](mk, Qk), Qk.isMatchIgnored && (hk = !1)
              }
              if (hk) {
                for (; kk.endsParent && kk.parent;) kk = kk.parent;
                return kk
              }
            }
            if (kk.endsWithParent) return Xk(kk.parent, mk, Qk)
          }

          function Uk(kk) {
            return 0 === Ik.matcher.regexIndex ? (Sk += kk[0], 1) : (wk = !0, 0)
          }

          function gk(kk) {
            const Gk = kk[0],
              Qk = mk.substring(kk.index),
              hk = Xk(Ik, kk, Qk);
            if (!hk) return Zm;
            const ck = Ik;
            Ik.endScope && Ik.endScope._wrap ? (jk(), Mk(Gk, Ik.endScope._wrap)) : Ik.endScope && Ik.endScope._multi ? (jk(), nk(Ik.endScope, kk)) : ck.skip ? Sk += Gk : (ck.returnEnd || ck.excludeEnd || (Sk += Gk), jk(), ck.excludeEnd && (Sk = Gk));
            do {
              Ik.scope && vk.closeNode(), Ik.skip || Ik.subLanguage || (uk += Ik.relevance), Ik = Ik.parent
            } while (Ik !== hk.parent);
            return hk.starts && ek(hk.starts, kk), ck.returnEnd ? 0 : Gk.length
          }
          let qk = {};

          function Ck(Qk, ck) {
            const Hk = ck && ck[0];
            if (Sk += Qk, null == Hk) return jk(), 0;
            if ("Vj" === qk.type && "end" === ck.type && qk.index === ck.index && "" === Hk) {
              if (Sk += mk.slice(ck.index, ck.index + 1), !xk) {
                const mk = new Error(`0 width match regex (${kk})`);
                throw mk.languageName = kk, mk.badRule = qk.rule, mk
              }
              return 1
            }
            if (qk = ck, "Vj" === ck.type) return function(kk) {
              const mk = kk[0],
                Qk = kk.rule,
                hk = new Gk(Qk),
                ck = [Qk.__beforeBegin, Qk["on:begin"]];
              for (const Gk of ck)
                if (Gk && (Gk(kk, hk), hk.isMatchIgnored)) return Uk(mk);
              return Qk.skip ? Sk += mk : (Qk.excludeBegin && (Sk += mk), jk(), Qk.returnBegin || Qk.excludeBegin || (Sk = mk)), ek(Qk, kk), Qk.returnBegin ? 0 : mk.length
            }(ck);
            if ("illegal" === ck.type && !hk) {
              const kk = new Error('Illegal lexeme "' + Hk + '" for mode "' + (Ik.scope || "<unnamed>") + '"');
              throw kk.mode = Ik, kk
            }
            if ("end" === ck.type) {
              const kk = gk(ck);
              if (kk !== Zm) return kk
            }
            if ("illegal" === ck.type && "" === Hk) return Sk += "\n", 1;
            if (ak > 1e5 && ak > 3 * ck.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Sk += Hk, Hk.length
          }
          const Rk = Pk(kk);
          if (!Rk) throw sk(Hk.replace("{}", kk)), new Error('Unknown language: "' + kk + '"');
          const Lk = cm(Rk);
          let ik = "",
            Ik = ck || Lk;
          const Tk = {},
            vk = new Zk.__emitter(Zk);
          ! function() {
            const kk = [];
            for (let mk = Ik; mk !== Rk; mk = mk.parent) mk.scope && kk.unshift(mk.scope);
            kk.forEach((kk => vk.openNode(kk)))
          }();
          let Sk = "",
            uk = 0,
            Dk = 0,
            ak = 0,
            wk = !1;
          try {
            if (Rk.__emitTokens) Rk.__emitTokens(mk, vk);
            else {
              for (Ik.matcher.considerAll();;) {
                ak++, wk ? wk = !1 : Ik.matcher.considerAll(), Ik.matcher.lastIndex = Dk;
                const kk = Ik.matcher.exec(mk);
                if (!kk) break;
                const Gk = Ck(mk.substring(Dk, kk.index), kk);
                Dk = kk.index + Gk
              }
              Ck(mk.substring(Dk))
            }
            return vk.finalize(), ik = vk.toHTML(), {
              language: kk,
              value: ik,
              relevance: uk,
              illegal: !1,
              _emitter: vk,
              _top: Ik
            }
          } catch (Ek) {
            if (Ek.message && Ek.message.includes("Illegal")) return {
              language: kk,
              value: Jm(mk),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: Ek.message,
                index: Dk,
                context: mk.slice(Dk - 100, Dk + 100),
                mode: Ek.mode,
                resultSoFar: ik
              },
              _emitter: vk
            };
            if (xk) return {
              language: kk,
              value: Jm(mk),
              illegal: !1,
              relevance: 0,
              errorRaised: Ek,
              _emitter: vk,
              _top: Ik
            };
            throw Ek
          }
        }

        function pk(kk, mk) {
          mk = mk || Zk.languages || Object.keys(Qk);
          const Gk = function(kk) {
              const mk = {
                value: Jm(kk),
                illegal: !1,
                relevance: 0,
                _top: Jk,
                _emitter: new Zk.__emitter(Zk)
              };
              return mk._emitter.addText(kk), mk
            }(kk),
            hk = mk.filter(Pk).filter(ik).map((mk => lk(mk, kk, !1)));
          hk.unshift(Gk);
          const ck = hk.sort(((kk, mk) => {
              if (kk.relevance !== mk.relevance) return mk.relevance - kk.relevance;
              if (kk.language && mk.language) {
                if (Pk(kk.language).supersetOf === mk.language) return 1;
                if (Pk(mk.language).supersetOf === kk.language) return -1
              }
              return 0
            })),
            [xk, Hk] = ck,
            dk = xk;
          return dk.secondBest = Hk, dk
        }

        function qk(kk) {
          let mk = null;
          const Gk = function(kk) {
            let mk = kk.className + " ";
            mk += kk.parentNode ? kk.parentNode.className : "";
            const Gk = Zk.languageDetectRe.exec(mk);
            if (Gk) {
              const mk = Pk(Gk[1]);
              return mk || (km(Hk.replace("{}", Gk[1])), km("Falling back to no-highlight mode for this block.", kk)), mk ? Gk[1] : "no-highlight"
            }
            return mk.split(/\s+/).find((kk => Uk(kk) || Pk(kk)))
          }(kk);
          if (Uk(Gk)) return;
          if (Ik("before:highlightElement", {
              el: kk,
              language: Gk
            }), kk.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", kk);
          if (kk.children.length > 0 && (Zk.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(kk)), Zk.throwUnescapedHTML)) {
            throw new Hm("One of your code blocks includes unescaped HTML.", kk.innerHTML)
          }
          mk = kk;
          const Qk = mk.textContent,
            ck = Gk ? gk(Qk, {
              language: Gk,
              ignoreIllegals: !0
            }) : pk(Qk);
          kk.innerHTML = ck.value, kk.dataset.highlighted = "yes",
            function(kk, mk, Gk) {
              const Qk = mk && hk[mk] || Gk;
              kk.classList.add("hljs"), kk.classList.add(`language-${Qk}`)
            }(kk, Gk, ck.language), kk.result = {
              language: ck.language,
              re: ck.relevance,
              relevance: ck.relevance
            }, ck.secondBest && (kk.secondBest = {
              language: ck.secondBest.language,
              relevance: ck.secondBest.relevance
            }), Ik("after:highlightElement", {
              el: kk,
              result: ck,
              text: Qk
            })
        }
        let Ck = !1;

        function Rk() {
          if ("loading" === document.readyState) return Ck || window.addEventListener("DOMContentLoaded", (function() {
            Rk()
          }), !1), void(Ck = !0);
          document.querySelectorAll(Zk.cssSelector).forEach(qk)
        }

        function Pk(kk) {
          return kk = (kk || "").toLowerCase(), Qk[kk] || Qk[hk[kk]]
        }

        function Lk(kk, mk) {
          let {
            languageName: Gk
          } = mk;
          "string" === typeof kk && (kk = [kk]), kk.forEach((kk => {
            hk[kk.toLowerCase()] = Gk
          }))
        }

        function ik(kk) {
          const mk = Pk(kk);
          return mk && !mk.disableAutodetect
        }

        function Ik(kk, mk) {
          const Gk = kk;
          ck.forEach((function(kk) {
            kk[Gk] && kk[Gk](mk)
          }))
        }
        Object.assign(kk, {
          highlight: gk,
          highlightAuto: pk,
          highlightAll: Rk,
          highlightElement: qk,
          highlightBlock: function(kk) {
            return mm("10.7.0", "highlightBlock will be removed entirely in v12.0"), mm("10.7.0", "Please use highlightElement now."), qk(kk)
          },
          configure: function(kk) {
            Zk = dm(Zk, kk)
          },
          initHighlighting: () => {
            Rk(), mm("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Rk(), mm("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(mk, Gk) {
            let hk = null;
            try {
              hk = Gk(kk)
            } catch (ck) {
              if (sk("Language definition for '{}' could not be registered.".replace("{}", mk)), !xk) throw ck;
              sk(ck), hk = Jk
            }
            hk.name || (hk.name = mk), Qk[mk] = hk, hk.rawDefinition = Gk.bind(null, kk), hk.aliases && Lk(hk.aliases, {
              languageName: mk
            })
          },
          unregisterLanguage: function(kk) {
            delete Qk[kk];
            for (const mk of Object.keys(hk)) hk[mk] === kk && delete hk[mk]
          },
          listLanguages: function() {
            return Object.keys(Qk)
          },
          getLanguage: Pk,
          registerAliases: Lk,
          autoDetection: ik,
          inherit: dm,
          addPlugin: function(kk) {
            ! function(kk) {
              kk["before:highlightBlock"] && !kk["before:highlightElement"] && (kk["before:highlightElement"] = mk => {
                kk["before:highlightBlock"](Object.assign({
                  block: mk.el
                }, mk))
              }), kk["after:highlightBlock"] && !kk["after:highlightElement"] && (kk["after:highlightElement"] = mk => {
                kk["after:highlightBlock"](Object.assign({
                  block: mk.el
                }, mk))
              })
            }(kk), ck.push(kk)
          },
          removePlugin: function(kk) {
            const mk = ck.indexOf(kk); - 1 !== mk && ck.splice(mk, 1)
          }
        }), kk.debugMode = function() {
          xk = !1
        }, kk.safeMode = function() {
          xk = !0
        }, kk.versionString = "11.11.1", kk.regex = {
          concat: ek,
          lookahead: jk,
          either: Xk,
          optional: nk,
          anyNumberOfTimes: Mk
        };
        for (const Gk in bk) "object" === typeof bk[Gk] && mk(bk[Gk]);
        return Object.assign(kk, bk), kk
      },
      Mm = jm({});
    Mm.newInstance = () => jm({}), kk.exports = Mm, Mm.HighlightJS = Mm, Mm.default = Mm
  },
  7690: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = Gk(7699)
  },
  7702: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk
    });
    const Qk = "[A-Za-z$_][0-9A-Za-z$_]*",
      hk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ck = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Hk = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Jk = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      dk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Zk = [].concat(Jk, xk, Hk);

    function jk(kk) {
      const mk = kk.regex,
        Gk = Qk,
        jk = "<>",
        Mk = "</>",
        nk = {
          Vj: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, mk) => {
            const Gk = kk[0].length + kk.index,
              Qk = kk.input[Gk];
            if ("<" === Qk || "," === Qk) return void mk.ignoreMatch();
            let hk;
            ">" === Qk && (((kk, mk) => {
              let {
                after: Gk
              } = mk;
              const Qk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(Qk, Gk)
            })(kk, {
              after: Gk
            }) || mk.ignoreMatch());
            const ck = kk.input.substring(Gk);
            ((hk = ck.match(/^\s*=/)) || (hk = ck.match(/^\s+extends\s+/)) && 0 === hk.index) && mk.ignoreMatch()
          }
        },
        ek = {
          $pattern: Qk,
          keyword: hk,
          literal: ck,
          built_in: Zk,
          "variable.language": dk
        },
        Xk = "[0-9](_?[0-9])*",
        Uk = `\\.(${Xk})`,
        gk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        lk = {
          className: "number",
          variants: [{
            Vj: `(\\b(${gk})((${Uk})|\\.)?|(${Uk}))[eE][+-]?(${Xk})\\b`
          }, {
            Vj: `\\b(${gk})\\b((${Uk})\\b|\\.)?|(${Uk})\\b`
          }, {
            Vj: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Vj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Vj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Vj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Vj: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pk = {
          className: "subst",
          Vj: "\\$\\{",
          end: "\\}",
          keywords: ek,
          contains: []
        },
        qk = {
          Vj: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "xml"
          }
        },
        Ck = {
          Vj: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "css"
          }
        },
        Rk = {
          Vj: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "graphql"
          }
        },
        Pk = {
          className: "string",
          Vj: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, pk]
        },
        Lk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Vj: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Vj: "@[A-Za-z]+"
              }, {
                className: "type",
                Vj: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Vj: Gk + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Vj: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        ik = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, qk, Ck, Rk, Pk, {
          match: /\$\d+/
        }, lk];
      pk.contains = ik.concat({
        Vj: /\{/,
        end: /\}/,
        keywords: ek,
        contains: ["self"].concat(ik)
      });
      const Ik = [].concat(Lk, pk.contains),
        Tk = Ik.concat([{
          Vj: /(\s*)\(/,
          end: /\)/,
          keywords: ek,
          contains: ["self"].concat(Ik)
        }]),
        vk = {
          className: "params",
          Vj: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: ek,
          contains: Tk
        },
        Sk = {
          variants: [{
            match: [/class/, /\s+/, Gk, /\s+/, /extends/, /\s+/, mk.concat(Gk, "(", mk.concat(/\./, Gk), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Gk],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        uk = {
          relevance: 0,
          match: mk.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xk, ...Hk]
          }
        },
        Dk = {
          variants: [{
            match: [/function/, /\s+/, Gk, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [vk],
          illegal: /%/
        };
      const ak = {
        match: mk.concat(/\b/, (wk = [...Jk, "super", "import"].map((kk => `${kk}\\s*\\(`)), mk.concat("(?!", wk.join("|"), ")")), Gk, mk.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var wk;
      const Ek = {
          Vj: mk.concat(/\./, mk.lookahead(mk.concat(Gk, /(?![0-9A-Za-z$_(])/))),
          end: Gk,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Yk = {
          match: [/get|set/, /\s+/, Gk, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Vj: /\(\)/
          }, vk]
        },
        Ok = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Kk = {
          match: [/const|var|let/, /\s+/, Gk, /\s*/, /=\s*/, /(async\s*)?/, mk.lookahead(Ok)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [vk]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: ek,
        exports: {
          PARAMS_CONTAINS: Tk,
          CLASS_REFERENCE: uk
        },
        illegal: /#(?![$_A-z])/,
        contains: [kk.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Vj: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, qk, Ck, Rk, Pk, Lk, {
          match: /\$\d+/
        }, lk, uk, {
          scope: "attr",
          match: Gk + mk.lookahead(":"),
          relevance: 0
        }, Kk, {
          Vj: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Lk, kk.REGEXP_MODE, {
            className: "function",
            Vj: Ok,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Vj: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Vj: /\(\s*\)/,
                skip: !0
              }, {
                Vj: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: ek,
                contains: Tk
              }]
            }]
          }, {
            Vj: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Vj: jk,
              end: Mk
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Vj: nk.Vj,
              "on:begin": nk.isTrulyOpeningTag,
              end: nk.end
            }],
            subLanguage: "xml",
            contains: [{
              Vj: nk.Vj,
              end: nk.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Dk, {
          beginKeywords: "while if switch catch for"
        }, {
          Vj: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [vk, kk.inherit(kk.TITLE_MODE, {
            Vj: Gk,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ek, {
          match: "\\$" + Gk,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [vk]
        }, ak, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Sk, Yk, {
          match: /\$[(.]/
        }]
      }
    }
  },
  7708: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk
    });
    const Qk = "[A-Za-z$_][0-9A-Za-z$_]*",
      hk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ck = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      xk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Hk = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Jk = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      dk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Zk = [].concat(Jk, xk, Hk);

    function jk(kk) {
      const mk = kk.regex,
        Gk = Qk,
        jk = "<>",
        Mk = "</>",
        nk = {
          Vj: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (kk, mk) => {
            const Gk = kk[0].length + kk.index,
              Qk = kk.input[Gk];
            if ("<" === Qk || "," === Qk) return void mk.ignoreMatch();
            let hk;
            ">" === Qk && (((kk, mk) => {
              let {
                after: Gk
              } = mk;
              const Qk = "</" + kk[0].slice(1);
              return -1 !== kk.input.indexOf(Qk, Gk)
            })(kk, {
              after: Gk
            }) || mk.ignoreMatch());
            const ck = kk.input.substring(Gk);
            ((hk = ck.match(/^\s*=/)) || (hk = ck.match(/^\s+extends\s+/)) && 0 === hk.index) && mk.ignoreMatch()
          }
        },
        ek = {
          $pattern: Qk,
          keyword: hk,
          literal: ck,
          built_in: Zk,
          "variable.language": dk
        },
        Xk = "[0-9](_?[0-9])*",
        Uk = `\\.(${Xk})`,
        gk = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        lk = {
          className: "number",
          variants: [{
            Vj: `(\\b(${gk})((${Uk})|\\.)?|(${Uk}))[eE][+-]?(${Xk})\\b`
          }, {
            Vj: `\\b(${gk})\\b((${Uk})\\b|\\.)?|(${Uk})\\b`
          }, {
            Vj: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            Vj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            Vj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            Vj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            Vj: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        pk = {
          className: "subst",
          Vj: "\\$\\{",
          end: "\\}",
          keywords: ek,
          contains: []
        },
        qk = {
          Vj: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "xml"
          }
        },
        Ck = {
          Vj: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "css"
          }
        },
        Rk = {
          Vj: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [kk.BACKSLASH_ESCAPE, pk],
            subLanguage: "graphql"
          }
        },
        Pk = {
          className: "string",
          Vj: "`",
          end: "`",
          contains: [kk.BACKSLASH_ESCAPE, pk]
        },
        Lk = {
          className: "comment",
          variants: [kk.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              Vj: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                Vj: "@[A-Za-z]+"
              }, {
                className: "type",
                Vj: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                Vj: Gk + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                Vj: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), kk.C_BLOCK_COMMENT_MODE, kk.C_LINE_COMMENT_MODE]
        },
        ik = [kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, qk, Ck, Rk, Pk, {
          match: /\$\d+/
        }, lk];
      pk.contains = ik.concat({
        Vj: /\{/,
        end: /\}/,
        keywords: ek,
        contains: ["self"].concat(ik)
      });
      const Ik = [].concat(Lk, pk.contains),
        Tk = Ik.concat([{
          Vj: /(\s*)\(/,
          end: /\)/,
          keywords: ek,
          contains: ["self"].concat(Ik)
        }]),
        vk = {
          className: "params",
          Vj: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: ek,
          contains: Tk
        },
        Sk = {
          variants: [{
            match: [/class/, /\s+/, Gk, /\s+/, /extends/, /\s+/, mk.concat(Gk, "(", mk.concat(/\./, Gk), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Gk],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        uk = {
          relevance: 0,
          match: mk.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...xk, ...Hk]
          }
        },
        Dk = {
          variants: [{
            match: [/function/, /\s+/, Gk, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [vk],
          illegal: /%/
        };
      const ak = {
        match: mk.concat(/\b/, (wk = [...Jk, "super", "import"].map((kk => `${kk}\\s*\\(`)), mk.concat("(?!", wk.join("|"), ")")), Gk, mk.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var wk;
      const Ek = {
          Vj: mk.concat(/\./, mk.lookahead(mk.concat(Gk, /(?![0-9A-Za-z$_(])/))),
          end: Gk,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Yk = {
          match: [/get|set/, /\s+/, Gk, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            Vj: /\(\)/
          }, vk]
        },
        Ok = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
        Kk = {
          match: [/const|var|let/, /\s+/, Gk, /\s*/, /=\s*/, /(async\s*)?/, mk.lookahead(Ok)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [vk]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: ek,
        exports: {
          PARAMS_CONTAINS: Tk,
          CLASS_REFERENCE: uk
        },
        illegal: /#(?![$_A-z])/,
        contains: [kk.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          Vj: /^\s*['"]use (strict|asm)['"]/
        }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, qk, Ck, Rk, Pk, Lk, {
          match: /\$\d+/
        }, lk, uk, {
          scope: "attr",
          match: Gk + mk.lookahead(":"),
          relevance: 0
        }, Kk, {
          Vj: "(" + kk.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Lk, kk.REGEXP_MODE, {
            className: "function",
            Vj: Ok,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                Vj: kk.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                Vj: /\(\s*\)/,
                skip: !0
              }, {
                Vj: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: ek,
                contains: Tk
              }]
            }]
          }, {
            Vj: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              Vj: jk,
              end: Mk
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              Vj: nk.Vj,
              "on:begin": nk.isTrulyOpeningTag,
              end: nk.end
            }],
            subLanguage: "xml",
            contains: [{
              Vj: nk.Vj,
              end: nk.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Dk, {
          beginKeywords: "while if switch catch for"
        }, {
          Vj: "\\b(?!function)" + kk.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [vk, kk.inherit(kk.TITLE_MODE, {
            Vj: Gk,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, Ek, {
          match: "\\$" + Gk,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [vk]
        }, ak, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Sk, Yk, {
          match: /\$[(.]/
        }]
      }
    }

    function Mk(kk) {
      const mk = kk.regex,
        Gk = jk(kk),
        xk = Qk,
        Hk = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Jk = {
          Vj: [/namespace/, /\s+/, kk.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Mk = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Hk
          },
          contains: [Gk.exports.CLASS_REFERENCE]
        },
        nk = {
          $pattern: Qk,
          keyword: hk.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: ck,
          built_in: Zk.concat(Hk),
          "variable.language": dk
        },
        ek = {
          className: "meta",
          Vj: "@" + xk
        },
        Xk = (kk, mk, Gk) => {
          const Qk = kk.contains.findIndex((kk => kk.label === mk));
          if (-1 === Qk) throw new Error("can not find mode to replace");
          kk.contains.splice(Qk, 1, Gk)
        };
      Object.assign(Gk.keywords, nk), Gk.exports.PARAMS_CONTAINS.push(ek);
      const Uk = Gk.contains.find((kk => "attr" === kk.scope)),
        gk = Object.assign({}, Uk, {
          match: mk.concat(xk, mk.lookahead(/\s*\?:/))
        });
      Gk.exports.PARAMS_CONTAINS.push([Gk.exports.CLASS_REFERENCE, Uk, gk]), Gk.contains = Gk.contains.concat([ek, Jk, Mk, gk]), Xk(Gk, "shebang", kk.SHEBANG()), Xk(Gk, "use_strict", {
        className: "meta",
        relevance: 10,
        Vj: /^\s*['"]use strict['"]/
      });
      return Gk.contains.find((kk => "func.def" === kk.label)).relevance = 0, Object.assign(Gk, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Gk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);