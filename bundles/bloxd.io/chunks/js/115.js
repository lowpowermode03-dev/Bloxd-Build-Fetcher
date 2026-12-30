export const id = 115;
export const ids = [115];
export const modules = {
  8421: ww => {
    function dw(ww) {
      return ww instanceof Map ? ww.clear = ww.delete = ww.set = function() {
        throw new Error("map is read-only")
      } : ww instanceof Set && (ww.add = ww.clear = ww.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ww), Object.getOwnPropertyNames(ww).forEach((xw => {
        const sw = ww[xw],
          Kw = typeof sw;
        "object" !== Kw && "function" !== Kw || Object.isFrozen(sw) || dw(sw)
      })), ww
    }
    class xw {
      constructor(ww) {
        void 0 === ww.data && (ww.data = {}), this.data = ww.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function sw(ww) {
      return ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Kw(ww) {
      const dw = Object.create(null);
      for (const ow in ww) dw[ow] = ww[ow];
      for (var xw = arguments.length, sw = new Array(xw > 1 ? xw - 1 : 0), Kw = 1; Kw < xw; Kw++) sw[Kw - 1] = arguments[Kw];
      return sw.forEach((function(ww) {
        for (const xw in ww) dw[xw] = ww[xw]
      })), dw
    }
    const ow = ww => !!ww.scope;
    class vw {
      constructor(ww, dw) {
        this.buffer = "", this.classPrefix = dw.classPrefix, ww.walk(this)
      }
      addText(ww) {
        this.buffer += sw(ww)
      }
      openNode(ww) {
        if (!ow(ww)) return;
        const dw = ((ww, dw) => {
          let {
            prefix: xw
          } = dw;
          if (ww.startsWith("language:")) return ww.replace("language:", "language-");
          if (ww.includes(".")) {
            const dw = ww.split(".");
            return [`${xw}${dw.shift()}`, ...dw.map(((ww, dw) => `${ww}${"_".repeat(dw+1)}`))].join(" ")
          }
          return `${xw}${ww}`
        })(ww.scope, {
          prefix: this.classPrefix
        });
        this.span(dw)
      }
      closeNode(ww) {
        ow(ww) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ww) {
        this.buffer += `<span class="${ww}">`
      }
    }
    const Ow = function() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const dw = {
        children: []
      };
      return Object.assign(dw, ww), dw
    };
    class Ww {
      constructor() {
        this.rootNode = Ow(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(ww) {
        this.top.children.push(ww)
      }
      openNode(ww) {
        const dw = Ow({
          scope: ww
        });
        this.add(dw), this.stack.push(dw)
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
      walk(ww) {
        return this.constructor._walk(ww, this.rootNode)
      }
      static _walk(ww, dw) {
        return "string" === typeof dw ? ww.addText(dw) : dw.children && (ww.openNode(dw), dw.children.forEach((dw => this._walk(ww, dw))), ww.closeNode(dw)), ww
      }
      static _collapse(ww) {
        "string" !== typeof ww && ww.children && (ww.children.every((ww => "string" === typeof ww)) ? ww.children = [ww.children.join("")] : ww.children.forEach((ww => {
          Ww._collapse(ww)
        })))
      }
    }
    class Sw extends Ww {
      constructor(ww) {
        super(), this.options = ww
      }
      addText(ww) {
        "" !== ww && this.add(ww)
      }
      startScope(ww) {
        this.openNode(ww)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ww, dw) {
        const xw = ww.root;
        dw && (xw.scope = `language:${dw}`), this.add(xw)
      }
      toHTML() {
        return new vw(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function Cw(ww) {
      return ww ? "string" === typeof ww ? ww : ww.source : null
    }

    function Hw(ww) {
      return Dw("(?=", ww, ")")
    }

    function bw(ww) {
      return Dw("(?:", ww, ")*")
    }

    function mw(ww) {
      return Dw("(?:", ww, ")?")
    }

    function Dw() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      return dw.map((ww => Cw(ww))).join("")
    }

    function Yw() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      const sw = function(ww) {
        const dw = ww[ww.length - 1];
        return "object" === typeof dw && dw.constructor === Object ? (ww.splice(ww.length - 1, 1), dw) : {}
      }(dw);
      return "(" + (sw.capture ? "" : "?:") + dw.map((ww => Cw(ww))).join("|") + ")"
    }

    function tw(ww) {
      return new RegExp(ww.toString() + "|").exec("").length - 1
    }
    const Mw = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function nw(ww, dw) {
      let {
        joinWith: xw
      } = dw, sw = 0;
      return ww.map((ww => {
        sw += 1;
        const dw = sw;
        let xw = Cw(ww),
          Kw = "";
        for (; xw.length > 0;) {
          const ww = Mw.exec(xw);
          if (!ww) {
            Kw += xw;
            break
          }
          Kw += xw.substring(0, ww.index), xw = xw.substring(ww.index + ww[0].length), "\\" === ww[0][0] && ww[1] ? Kw += "\\" + String(Number(ww[1]) + dw) : (Kw += ww[0], "(" === ww[0] && sw++)
        }
        return Kw
      })).map((ww => `(${ww})`)).join(xw)
    }
    const Vw = "[a-zA-Z]\\w*",
      Iw = "[a-zA-Z_]\\w*",
      Nw = "\\b\\d+(\\.\\d+)?",
      Pw = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      yw = "\\b(0b[01]+)",
      Ew = {
        ab: "\\\\[\\s\\S]",
        relevance: 0
      },
      fw = {
        scope: "string",
        ab: "'",
        end: "'",
        illegal: "\\n",
        contains: [Ew]
      },
      Jw = {
        scope: "string",
        ab: '"',
        end: '"',
        illegal: "\\n",
        contains: [Ew]
      },
      pw = function(ww, dw) {
        const xw = Kw({
          scope: "comment",
          ab: ww,
          end: dw,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        xw.contains.push({
          scope: "doctag",
          ab: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const sw = Yw("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return xw.contains.push({
          ab: Dw(/[ ]+/, "(", sw, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), xw
      },
      Tw = pw("//", "$"),
      Uw = pw("/\\*", "\\*/"),
      iw = pw("#", "$"),
      aw = {
        scope: "number",
        ab: Nw,
        relevance: 0
      },
      Aw = {
        scope: "number",
        ab: Pw,
        relevance: 0
      },
      jw = {
        scope: "number",
        ab: yw,
        relevance: 0
      },
      hw = {
        scope: "regexp",
        ab: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Ew, {
          ab: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Ew]
        }]
      },
      qw = {
        scope: "title",
        ab: Vw,
        relevance: 0
      },
      uw = {
        scope: "title",
        ab: Iw,
        relevance: 0
      },
      rw = {
        ab: "\\.\\s*" + Iw,
        relevance: 0
      };
    var lw = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: fw,
      BACKSLASH_ESCAPE: Ew,
      BINARY_NUMBER_MODE: jw,
      BINARY_NUMBER_RE: yw,
      COMMENT: pw,
      C_BLOCK_COMMENT_MODE: Uw,
      C_LINE_COMMENT_MODE: Tw,
      C_NUMBER_MODE: Aw,
      C_NUMBER_RE: Pw,
      END_SAME_AS_BEGIN: function(ww) {
        return Object.assign(ww, {
          "on:begin": (ww, dw) => {
            dw.data._beginMatch = ww[1]
          },
          "on:end": (ww, dw) => {
            dw.data._beginMatch !== ww[1] && dw.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: iw,
      IDENT_RE: Vw,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: rw,
      NUMBER_MODE: aw,
      NUMBER_RE: Nw,
      PHRASAL_WORDS_MODE: {
        ab: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Jw,
      REGEXP_MODE: hw,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const dw = /^#![ ]*\//;
        return ww.binary && (ww.ab = Dw(dw, /.*\b/, ww.binary, /\b.*/)), Kw({
          scope: "meta",
          ab: dw,
          end: /$/,
          relevance: 0,
          "on:begin": (ww, dw) => {
            0 !== ww.index && dw.ignoreMatch()
          }
        }, ww)
      },
      TITLE_MODE: qw,
      UNDERSCORE_IDENT_RE: Iw,
      UNDERSCORE_TITLE_MODE: uw
    });

    function kw(ww, dw) {
      "." === ww.input[ww.index - 1] && dw.ignoreMatch()
    }

    function Qw(ww, dw) {
      void 0 !== ww.className && (ww.scope = ww.className, delete ww.className)
    }

    function Rw(ww, dw) {
      dw && ww.beginKeywords && (ww.ab = "\\b(" + ww.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ww.__beforeBegin = kw, ww.keywords = ww.keywords || ww.beginKeywords, delete ww.beginKeywords, void 0 === ww.relevance && (ww.relevance = 0))
    }

    function zw(ww, dw) {
      Array.isArray(ww.illegal) && (ww.illegal = Yw(...ww.illegal))
    }

    function ew(ww, dw) {
      if (ww.match) {
        if (ww.ab || ww.end) throw new Error("begin & end are not supported with match");
        ww.ab = ww.match, delete ww.match
      }
    }

    function Gw(ww, dw) {
      void 0 === ww.relevance && (ww.relevance = 1)
    }
    const Fw = (ww, dw) => {
        if (!ww.beforeMatch) return;
        if (ww.starts) throw new Error("beforeMatch cannot be used with starts");
        const xw = Object.assign({}, ww);
        Object.keys(ww).forEach((dw => {
          delete ww[dw]
        })), ww.keywords = xw.keywords, ww.ab = Dw(xw.beforeMatch, Hw(xw.ab)), ww.starts = {
          relevance: 0,
          contains: [Object.assign(xw, {
            endsParent: !0
          })]
        }, ww.relevance = 0, delete xw.beforeMatch
      },
      Zw = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Xw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const sw = Object.create(null);
      return "string" === typeof ww ? Kw(xw, ww.split(" ")) : Array.isArray(ww) ? Kw(xw, ww) : Object.keys(ww).forEach((function(xw) {
        Object.assign(sw, Xw(ww[xw], dw, xw))
      })), sw;

      function Kw(ww, xw) {
        dw && (xw = xw.map((ww => ww.toLowerCase()))), xw.forEach((function(dw) {
          const xw = dw.split("|");
          sw[xw[0]] = [ww, Bw(xw[0], xw[1])]
        }))
      }
    }

    function Bw(ww, dw) {
      return dw ? Number(dw) : function(ww) {
        return Zw.includes(ww.toLowerCase())
      }(ww) ? 0 : 1
    }
    const Lw = {},
      gw = ww => {
        console.error(ww)
      },
      wd = function(ww) {
        for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
        console.log(`WARN: ${ww}`, ...xw)
      },
      dd = (ww, dw) => {
        Lw[`${ww}/${dw}`] || (console.log(`Deprecated as of ${ww}. ${dw}`), Lw[`${ww}/${dw}`] = !0)
      },
      xd = new Error;

    function sd(ww, dw, xw) {
      let {
        key: sw
      } = xw, Kw = 0;
      const ow = ww[sw],
        vw = {},
        Ow = {};
      for (let Ww = 1; Ww <= dw.length; Ww++) Ow[Ww + Kw] = ow[Ww], vw[Ww + Kw] = !0, Kw += tw(dw[Ww - 1]);
      ww[sw] = Ow, ww[sw]._emit = vw, ww[sw]._multi = !0
    }

    function Kd(ww) {
      ! function(ww) {
        ww.scope && "object" === typeof ww.scope && null !== ww.scope && (ww.beginScope = ww.scope, delete ww.scope)
      }(ww), "string" === typeof ww.beginScope && (ww.beginScope = {
          _wrap: ww.beginScope
        }), "string" === typeof ww.endScope && (ww.endScope = {
          _wrap: ww.endScope
        }),
        function(ww) {
          if (Array.isArray(ww.ab)) {
            if (ww.skip || ww.excludeBegin || ww.returnBegin) throw gw("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), xd;
            if ("object" !== typeof ww.beginScope || null === ww.beginScope) throw gw("beginScope must be object"), xd;
            sd(ww, ww.ab, {
              key: "beginScope"
            }), ww.ab = nw(ww.ab, {
              joinWith: ""
            })
          }
        }(ww),
        function(ww) {
          if (Array.isArray(ww.end)) {
            if (ww.skip || ww.excludeEnd || ww.returnEnd) throw gw("skip, excludeEnd, returnEnd not compatible with endScope: {}"), xd;
            if ("object" !== typeof ww.endScope || null === ww.endScope) throw gw("endScope must be object"), xd;
            sd(ww, ww.end, {
              key: "endScope"
            }), ww.end = nw(ww.end, {
              joinWith: ""
            })
          }
        }(ww)
    }

    function od(ww) {
      function dw(dw, xw) {
        return new RegExp(Cw(dw), "m" + (ww.case_insensitive ? "i" : "") + (ww.unicodeRegex ? "u" : "") + (xw ? "g" : ""))
      }
      class xw {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ww, dw) {
          dw.position = this.position++, this.matchIndexes[this.matchAt] = dw, this.regexes.push([dw, ww]), this.matchAt += tw(ww) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ww = this.regexes.map((ww => ww[1]));
          this.matcherRe = dw(nw(ww, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ww) {
          this.matcherRe.lastIndex = this.lastIndex;
          const dw = this.matcherRe.exec(ww);
          if (!dw) return null;
          const xw = dw.findIndex(((ww, dw) => dw > 0 && void 0 !== ww)),
            sw = this.matchIndexes[xw];
          return dw.splice(0, xw), Object.assign(dw, sw)
        }
      }
      class sw {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ww) {
          if (this.multiRegexes[ww]) return this.multiRegexes[ww];
          const dw = new xw;
          return this.rules.slice(ww).forEach((ww => {
            let [xw, sw] = ww;
            return dw.addRule(xw, sw)
          })), dw.compile(), this.multiRegexes[ww] = dw, dw
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ww, dw) {
          this.rules.push([ww, dw]), "ab" === dw.type && this.count++
        }
        exec(ww) {
          const dw = this.getMatcher(this.regexIndex);
          dw.lastIndex = this.lastIndex;
          let xw = dw.exec(ww);
          if (this.resumingScanAtSamePosition())
            if (xw && xw.index === this.lastIndex);
            else {
              const dw = this.getMatcher(0);
              dw.lastIndex = this.lastIndex + 1, xw = dw.exec(ww)
            } return xw && (this.regexIndex += xw.position + 1, this.regexIndex === this.count && this.considerAll()), xw
        }
      }
      if (ww.compilerExtensions || (ww.compilerExtensions = []), ww.contains && ww.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ww.classNameAliases = Kw(ww.classNameAliases || {}),
        function xw(ow, vw) {
          const Ow = ow;
          if (ow.isCompiled) return Ow;
          [Qw, ew, Kd, Fw].forEach((ww => ww(ow, vw))), ww.compilerExtensions.forEach((ww => ww(ow, vw))), ow.__beforeBegin = null, [Rw, zw, Gw].forEach((ww => ww(ow, vw))), ow.isCompiled = !0;
          let Ww = null;
          return "object" === typeof ow.keywords && ow.keywords.$pattern && (ow.keywords = Object.assign({}, ow.keywords), Ww = ow.keywords.$pattern, delete ow.keywords.$pattern), Ww = Ww || /\w+/, ow.keywords && (ow.keywords = Xw(ow.keywords, ww.case_insensitive)), Ow.keywordPatternRe = dw(Ww, !0), vw && (ow.ab || (ow.ab = /\B|\b/), Ow.beginRe = dw(Ow.ab), ow.end || ow.endsWithParent || (ow.end = /\B|\b/), ow.end && (Ow.endRe = dw(Ow.end)), Ow.terminatorEnd = Cw(Ow.end) || "", ow.endsWithParent && vw.terminatorEnd && (Ow.terminatorEnd += (ow.end ? "|" : "") + vw.terminatorEnd)), ow.illegal && (Ow.illegalRe = dw(ow.illegal)), ow.contains || (ow.contains = []), ow.contains = [].concat(...ow.contains.map((function(ww) {
            return function(ww) {
              ww.variants && !ww.cachedVariants && (ww.cachedVariants = ww.variants.map((function(dw) {
                return Kw(ww, {
                  variants: null
                }, dw)
              })));
              if (ww.cachedVariants) return ww.cachedVariants;
              if (vd(ww)) return Kw(ww, {
                starts: ww.starts ? Kw(ww.starts) : null
              });
              if (Object.isFrozen(ww)) return Kw(ww);
              return ww
            }("self" === ww ? ow : ww)
          }))), ow.contains.forEach((function(ww) {
            xw(ww, Ow)
          })), ow.starts && xw(ow.starts, vw), Ow.matcher = function(ww) {
            const dw = new sw;
            return ww.contains.forEach((ww => dw.addRule(ww.ab, {
              rule: ww,
              type: "ab"
            }))), ww.terminatorEnd && dw.addRule(ww.terminatorEnd, {
              type: "end"
            }), ww.illegal && dw.addRule(ww.illegal, {
              type: "illegal"
            }), dw
          }(Ow), Ow
        }(ww)
    }

    function vd(ww) {
      return !!ww && (ww.endsWithParent || vd(ww.starts))
    }
    class Od extends Error {
      constructor(ww, dw) {
        super(ww), this.name = "HTMLInjectionError", this.html = dw
      }
    }
    const Wd = sw,
      Sd = Kw,
      Cd = Symbol("nomatch"),
      Hd = function(ww) {
        const sw = Object.create(null),
          Kw = Object.create(null),
          ow = [];
        let vw = !0;
        const Ow = "Could not find the language '{}', did you forget to load/include a language module?",
          Ww = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let Cw = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Sw
        };

        function tw(ww) {
          return Cw.noHighlightRe.test(ww)
        }

        function Mw(ww, dw, xw) {
          let sw = "",
            Kw = "";
          "object" === typeof dw ? (sw = ww, xw = dw.ignoreIllegals, Kw = dw.language) : (dd("10.7.0", "highlight(lang, code, ...args) has been deprecated."), dd("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Kw = ww, sw = dw), void 0 === xw && (xw = !0);
          const ow = {
            code: sw,
            language: Kw
          };
          Jw("before:highlight", ow);
          const vw = ow.result ? ow.result : nw(ow.language, ow.code, xw);
          return vw.code = ow.code, Jw("after:highlight", vw), vw
        }

        function nw(ww, dw, Kw, ow) {
          const Ww = Object.create(null);

          function Sw() {
            if (!Jw.keywords) return void Tw.addText(Uw);
            let ww = 0;
            Jw.keywordPatternRe.lastIndex = 0;
            let dw = Jw.keywordPatternRe.exec(Uw),
              xw = "";
            for (; dw;) {
              xw += Uw.substring(ww, dw.index);
              const Kw = Pw.case_insensitive ? dw[0].toLowerCase() : dw[0],
                ow = (sw = Kw, Jw.keywords[sw]);
              if (ow) {
                const [ww, sw] = ow;
                if (Tw.addText(xw), xw = "", Ww[Kw] = (Ww[Kw] || 0) + 1, Ww[Kw] <= 7 && (iw += sw), ww.startsWith("_")) xw += dw[0];
                else {
                  const xw = Pw.classNameAliases[ww] || ww;
                  bw(dw[0], xw)
                }
              } else xw += dw[0];
              ww = Jw.keywordPatternRe.lastIndex, dw = Jw.keywordPatternRe.exec(Uw)
            }
            var sw;
            xw += Uw.substring(ww), Tw.addText(xw)
          }

          function Hw() {
            null != Jw.subLanguage ? function() {
              if ("" === Uw) return;
              let ww = null;
              if ("string" === typeof Jw.subLanguage) {
                if (!sw[Jw.subLanguage]) return void Tw.addText(Uw);
                ww = nw(Jw.subLanguage, Uw, !0, pw[Jw.subLanguage]), pw[Jw.subLanguage] = ww._top
              } else ww = Vw(Uw, Jw.subLanguage.length ? Jw.subLanguage : null);
              Jw.relevance > 0 && (iw += ww.relevance), Tw.__addSublanguage(ww._emitter, ww.language)
            }() : Sw(), Uw = ""
          }

          function bw(ww, dw) {
            "" !== ww && (Tw.startScope(dw), Tw.addText(ww), Tw.endScope())
          }

          function mw(ww, dw) {
            let xw = 1;
            const sw = dw.length - 1;
            for (; xw <= sw;) {
              if (!ww._emit[xw]) {
                xw++;
                continue
              }
              const sw = Pw.classNameAliases[ww[xw]] || ww[xw],
                Kw = dw[xw];
              sw ? bw(Kw, sw) : (Uw = Kw, Sw(), Uw = ""), xw++
            }
          }

          function Dw(ww, dw) {
            return ww.scope && "string" === typeof ww.scope && Tw.openNode(Pw.classNameAliases[ww.scope] || ww.scope), ww.beginScope && (ww.beginScope._wrap ? (bw(Uw, Pw.classNameAliases[ww.beginScope._wrap] || ww.beginScope._wrap), Uw = "") : ww.beginScope._multi && (mw(ww.beginScope, dw), Uw = "")), Jw = Object.create(ww, {
              parent: {
                value: Jw
              }
            }), Jw
          }

          function Yw(ww, dw, sw) {
            let Kw = function(ww, dw) {
              const xw = ww && ww.exec(dw);
              return xw && 0 === xw.index
            }(ww.endRe, sw);
            if (Kw) {
              if (ww["on:end"]) {
                const sw = new xw(ww);
                ww["on:end"](dw, sw), sw.isMatchIgnored && (Kw = !1)
              }
              if (Kw) {
                for (; ww.endsParent && ww.parent;) ww = ww.parent;
                return ww
              }
            }
            if (ww.endsWithParent) return Yw(ww.parent, dw, sw)
          }

          function tw(ww) {
            return 0 === Jw.matcher.regexIndex ? (Uw += ww[0], 1) : (jw = !0, 0)
          }

          function Mw(ww) {
            const xw = ww[0],
              sw = dw.substring(ww.index),
              Kw = Yw(Jw, ww, sw);
            if (!Kw) return Cd;
            const ow = Jw;
            Jw.endScope && Jw.endScope._wrap ? (Hw(), bw(xw, Jw.endScope._wrap)) : Jw.endScope && Jw.endScope._multi ? (Hw(), mw(Jw.endScope, ww)) : ow.skip ? Uw += xw : (ow.returnEnd || ow.excludeEnd || (Uw += xw), Hw(), ow.excludeEnd && (Uw = xw));
            do {
              Jw.scope && Tw.closeNode(), Jw.skip || Jw.subLanguage || (iw += Jw.relevance), Jw = Jw.parent
            } while (Jw !== Kw.parent);
            return Kw.starts && Dw(Kw.starts, ww), ow.returnEnd ? 0 : xw.length
          }
          let Iw = {};

          function Nw(sw, ow) {
            const Ow = ow && ow[0];
            if (Uw += sw, null == Ow) return Hw(), 0;
            if ("ab" === Iw.type && "end" === ow.type && Iw.index === ow.index && "" === Ow) {
              if (Uw += dw.slice(ow.index, ow.index + 1), !vw) {
                const dw = new Error(`0 width match regex (${ww})`);
                throw dw.languageName = ww, dw.badRule = Iw.rule, dw
              }
              return 1
            }
            if (Iw = ow, "ab" === ow.type) return function(ww) {
              const dw = ww[0],
                sw = ww.rule,
                Kw = new xw(sw),
                ow = [sw.__beforeBegin, sw["on:begin"]];
              for (const xw of ow)
                if (xw && (xw(ww, Kw), Kw.isMatchIgnored)) return tw(dw);
              return sw.skip ? Uw += dw : (sw.excludeBegin && (Uw += dw), Hw(), sw.returnBegin || sw.excludeBegin || (Uw = dw)), Dw(sw, ww), sw.returnBegin ? 0 : dw.length
            }(ow);
            if ("illegal" === ow.type && !Kw) {
              const ww = new Error('Illegal lexeme "' + Ow + '" for mode "' + (Jw.scope || "<unnamed>") + '"');
              throw ww.mode = Jw, ww
            }
            if ("end" === ow.type) {
              const ww = Mw(ow);
              if (ww !== Cd) return ww
            }
            if ("illegal" === ow.type && "" === Ow) return Uw += "\n", 1;
            if (Aw > 1e5 && Aw > 3 * ow.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Uw += Ow, Ow.length
          }
          const Pw = yw(ww);
          if (!Pw) throw gw(Ow.replace("{}", ww)), new Error('Unknown language: "' + ww + '"');
          const Ew = od(Pw);
          let fw = "",
            Jw = ow || Ew;
          const pw = {},
            Tw = new Cw.__emitter(Cw);
          ! function() {
            const ww = [];
            for (let dw = Jw; dw !== Pw; dw = dw.parent) dw.scope && ww.unshift(dw.scope);
            ww.forEach((ww => Tw.openNode(ww)))
          }();
          let Uw = "",
            iw = 0,
            aw = 0,
            Aw = 0,
            jw = !1;
          try {
            if (Pw.__emitTokens) Pw.__emitTokens(dw, Tw);
            else {
              for (Jw.matcher.considerAll();;) {
                Aw++, jw ? jw = !1 : Jw.matcher.considerAll(), Jw.matcher.lastIndex = aw;
                const ww = Jw.matcher.exec(dw);
                if (!ww) break;
                const xw = Nw(dw.substring(aw, ww.index), ww);
                aw = ww.index + xw
              }
              Nw(dw.substring(aw))
            }
            return Tw.finalize(), fw = Tw.toHTML(), {
              language: ww,
              value: fw,
              relevance: iw,
              illegal: !1,
              _emitter: Tw,
              _top: Jw
            }
          } catch (hw) {
            if (hw.message && hw.message.includes("Illegal")) return {
              language: ww,
              value: Wd(dw),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: hw.message,
                index: aw,
                context: dw.slice(aw - 100, aw + 100),
                mode: hw.mode,
                resultSoFar: fw
              },
              _emitter: Tw
            };
            if (vw) return {
              language: ww,
              value: Wd(dw),
              illegal: !1,
              relevance: 0,
              errorRaised: hw,
              _emitter: Tw,
              _top: Jw
            };
            throw hw
          }
        }

        function Vw(ww, dw) {
          dw = dw || Cw.languages || Object.keys(sw);
          const xw = function(ww) {
              const dw = {
                value: Wd(ww),
                illegal: !1,
                relevance: 0,
                _top: Ww,
                _emitter: new Cw.__emitter(Cw)
              };
              return dw._emitter.addText(ww), dw
            }(ww),
            Kw = dw.filter(yw).filter(fw).map((dw => nw(dw, ww, !1)));
          Kw.unshift(xw);
          const ow = Kw.sort(((ww, dw) => {
              if (ww.relevance !== dw.relevance) return dw.relevance - ww.relevance;
              if (ww.language && dw.language) {
                if (yw(ww.language).supersetOf === dw.language) return 1;
                if (yw(dw.language).supersetOf === ww.language) return -1
              }
              return 0
            })),
            [vw, Ow] = ow,
            Sw = vw;
          return Sw.secondBest = Ow, Sw
        }

        function Iw(ww) {
          let dw = null;
          const xw = function(ww) {
            let dw = ww.className + " ";
            dw += ww.parentNode ? ww.parentNode.className : "";
            const xw = Cw.languageDetectRe.exec(dw);
            if (xw) {
              const dw = yw(xw[1]);
              return dw || (wd(Ow.replace("{}", xw[1])), wd("Falling back to no-highlight mode for this block.", ww)), dw ? xw[1] : "no-highlight"
            }
            return dw.split(/\s+/).find((ww => tw(ww) || yw(ww)))
          }(ww);
          if (tw(xw)) return;
          if (Jw("before:highlightElement", {
              el: ww,
              language: xw
            }), ww.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ww);
          if (ww.children.length > 0 && (Cw.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ww)), Cw.throwUnescapedHTML)) {
            throw new Od("One of your code blocks includes unescaped HTML.", ww.innerHTML)
          }
          dw = ww;
          const sw = dw.textContent,
            ow = xw ? Mw(sw, {
              language: xw,
              ignoreIllegals: !0
            }) : Vw(sw);
          ww.innerHTML = ow.value, ww.dataset.highlighted = "yes",
            function(ww, dw, xw) {
              const sw = dw && Kw[dw] || xw;
              ww.classList.add("hljs"), ww.classList.add(`language-${sw}`)
            }(ww, xw, ow.language), ww.result = {
              language: ow.language,
              re: ow.relevance,
              relevance: ow.relevance
            }, ow.secondBest && (ww.secondBest = {
              language: ow.secondBest.language,
              relevance: ow.secondBest.relevance
            }), Jw("after:highlightElement", {
              el: ww,
              result: ow,
              text: sw
            })
        }
        let Nw = !1;

        function Pw() {
          if ("loading" === document.readyState) return Nw || window.addEventListener("DOMContentLoaded", (function() {
            Pw()
          }), !1), void(Nw = !0);
          document.querySelectorAll(Cw.cssSelector).forEach(Iw)
        }

        function yw(ww) {
          return ww = (ww || "").toLowerCase(), sw[ww] || sw[Kw[ww]]
        }

        function Ew(ww, dw) {
          let {
            languageName: xw
          } = dw;
          "string" === typeof ww && (ww = [ww]), ww.forEach((ww => {
            Kw[ww.toLowerCase()] = xw
          }))
        }

        function fw(ww) {
          const dw = yw(ww);
          return dw && !dw.disableAutodetect
        }

        function Jw(ww, dw) {
          const xw = ww;
          ow.forEach((function(ww) {
            ww[xw] && ww[xw](dw)
          }))
        }
        Object.assign(ww, {
          highlight: Mw,
          highlightAuto: Vw,
          highlightAll: Pw,
          highlightElement: Iw,
          highlightBlock: function(ww) {
            return dd("10.7.0", "highlightBlock will be removed entirely in v12.0"), dd("10.7.0", "Please use highlightElement now."), Iw(ww)
          },
          configure: function(ww) {
            Cw = Sd(Cw, ww)
          },
          initHighlighting: () => {
            Pw(), dd("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Pw(), dd("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(dw, xw) {
            let Kw = null;
            try {
              Kw = xw(ww)
            } catch (ow) {
              if (gw("Language definition for '{}' could not be registered.".replace("{}", dw)), !vw) throw ow;
              gw(ow), Kw = Ww
            }
            Kw.name || (Kw.name = dw), sw[dw] = Kw, Kw.rawDefinition = xw.bind(null, ww), Kw.aliases && Ew(Kw.aliases, {
              languageName: dw
            })
          },
          unregisterLanguage: function(ww) {
            delete sw[ww];
            for (const dw of Object.keys(Kw)) Kw[dw] === ww && delete Kw[dw]
          },
          listLanguages: function() {
            return Object.keys(sw)
          },
          getLanguage: yw,
          registerAliases: Ew,
          autoDetection: fw,
          inherit: Sd,
          addPlugin: function(ww) {
            ! function(ww) {
              ww["before:highlightBlock"] && !ww["before:highlightElement"] && (ww["before:highlightElement"] = dw => {
                ww["before:highlightBlock"](Object.assign({
                  block: dw.el
                }, dw))
              }), ww["after:highlightBlock"] && !ww["after:highlightElement"] && (ww["after:highlightElement"] = dw => {
                ww["after:highlightBlock"](Object.assign({
                  block: dw.el
                }, dw))
              })
            }(ww), ow.push(ww)
          },
          removePlugin: function(ww) {
            const dw = ow.indexOf(ww); - 1 !== dw && ow.splice(dw, 1)
          }
        }), ww.debugMode = function() {
          vw = !1
        }, ww.safeMode = function() {
          vw = !0
        }, ww.versionString = "11.11.1", ww.regex = {
          concat: Dw,
          lookahead: Hw,
          either: Yw,
          optional: mw,
          anyNumberOfTimes: bw
        };
        for (const xw in lw) "object" === typeof lw[xw] && dw(lw[xw]);
        return Object.assign(ww, lw), ww
      },
      bd = Hd({});
    bd.newInstance = () => Hd({}), ww.exports = bd, bd.HighlightJS = bd, bd.default = bd
  },
  8413: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = xw(8421)
  },
  8427: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw
    });
    const sw = "[A-Za-z$_][0-9A-Za-z$_]*",
      Kw = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ow = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      vw = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ow = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ww = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sw = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Cw = [].concat(Ww, vw, Ow);

    function Hw(ww) {
      const dw = ww.regex,
        xw = sw,
        Hw = "<>",
        bw = "</>",
        mw = {
          ab: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ww, dw) => {
            const xw = ww[0].length + ww.index,
              sw = ww.input[xw];
            if ("<" === sw || "," === sw) return void dw.ignoreMatch();
            let Kw;
            ">" === sw && (((ww, dw) => {
              let {
                after: xw
              } = dw;
              const sw = "</" + ww[0].slice(1);
              return -1 !== ww.input.indexOf(sw, xw)
            })(ww, {
              after: xw
            }) || dw.ignoreMatch());
            const ow = ww.input.substring(xw);
            ((Kw = ow.match(/^\s*=/)) || (Kw = ow.match(/^\s+extends\s+/)) && 0 === Kw.index) && dw.ignoreMatch()
          }
        },
        Dw = {
          $pattern: sw,
          keyword: Kw,
          literal: ow,
          built_in: Cw,
          "variable.language": Sw
        },
        Yw = "[0-9](_?[0-9])*",
        tw = `\\.(${Yw})`,
        Mw = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        nw = {
          className: "number",
          variants: [{
            ab: `(\\b(${Mw})((${tw})|\\.)?|(${tw}))[eE][+-]?(${Yw})\\b`
          }, {
            ab: `\\b(${Mw})\\b((${tw})\\b|\\.)?|(${tw})\\b`
          }, {
            ab: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            ab: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            ab: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            ab: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            ab: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Vw = {
          className: "subst",
          ab: "\\$\\{",
          end: "\\}",
          keywords: Dw,
          contains: []
        },
        Iw = {
          ab: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "xml"
          }
        },
        Nw = {
          ab: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "css"
          }
        },
        Pw = {
          ab: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "graphql"
          }
        },
        yw = {
          className: "string",
          ab: "`",
          end: "`",
          contains: [ww.BACKSLASH_ESCAPE, Vw]
        },
        Ew = {
          className: "comment",
          variants: [ww.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              ab: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                ab: "@[A-Za-z]+"
              }, {
                className: "type",
                ab: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                ab: xw + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                ab: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ww.C_BLOCK_COMMENT_MODE, ww.C_LINE_COMMENT_MODE]
        },
        fw = [ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, Iw, Nw, Pw, yw, {
          match: /\$\d+/
        }, nw];
      Vw.contains = fw.concat({
        ab: /\{/,
        end: /\}/,
        keywords: Dw,
        contains: ["self"].concat(fw)
      });
      const Jw = [].concat(Ew, Vw.contains),
        pw = Jw.concat([{
          ab: /(\s*)\(/,
          end: /\)/,
          keywords: Dw,
          contains: ["self"].concat(Jw)
        }]),
        Tw = {
          className: "params",
          ab: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Dw,
          contains: pw
        },
        Uw = {
          variants: [{
            match: [/class/, /\s+/, xw, /\s+/, /extends/, /\s+/, dw.concat(xw, "(", dw.concat(/\./, xw), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, xw],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        iw = {
          relevance: 0,
          match: dw.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...vw, ...Ow]
          }
        },
        aw = {
          variants: [{
            match: [/function/, /\s+/, xw, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Tw],
          illegal: /%/
        };
      const Aw = {
        match: dw.concat(/\b/, (jw = [...Ww, "super", "import"].map((ww => `${ww}\\s*\\(`)), dw.concat("(?!", jw.join("|"), ")")), xw, dw.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jw;
      const hw = {
          ab: dw.concat(/\./, dw.lookahead(dw.concat(xw, /(?![0-9A-Za-z$_(])/))),
          end: xw,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        qw = {
          match: [/get|set/, /\s+/, xw, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            ab: /\(\)/
          }, Tw]
        },
        uw = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ww.UNDERSCORE_IDENT_RE + ")\\s*=>",
        rw = {
          match: [/const|var|let/, /\s+/, xw, /\s*/, /=\s*/, /(async\s*)?/, dw.lookahead(uw)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Tw]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Dw,
        exports: {
          PARAMS_CONTAINS: pw,
          CLASS_REFERENCE: iw
        },
        illegal: /#(?![$_A-z])/,
        contains: [ww.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          ab: /^\s*['"]use (strict|asm)['"]/
        }, ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, Iw, Nw, Pw, yw, Ew, {
          match: /\$\d+/
        }, nw, iw, {
          scope: "attr",
          match: xw + dw.lookahead(":"),
          relevance: 0
        }, rw, {
          ab: "(" + ww.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ew, ww.REGEXP_MODE, {
            className: "function",
            ab: uw,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                ab: ww.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                ab: /\(\s*\)/,
                skip: !0
              }, {
                ab: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Dw,
                contains: pw
              }]
            }]
          }, {
            ab: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              ab: Hw,
              end: bw
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              ab: mw.ab,
              "on:begin": mw.isTrulyOpeningTag,
              end: mw.end
            }],
            subLanguage: "xml",
            contains: [{
              ab: mw.ab,
              end: mw.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, aw, {
          beginKeywords: "while if switch catch for"
        }, {
          ab: "\\b(?!function)" + ww.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Tw, ww.inherit(ww.TITLE_MODE, {
            ab: xw,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, hw, {
          match: "\\$" + xw,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Tw]
        }, Aw, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Uw, qw, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8433: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw
    });
    const sw = "[A-Za-z$_][0-9A-Za-z$_]*",
      Kw = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      ow = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      vw = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      Ow = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Ww = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Sw = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      Cw = [].concat(Ww, vw, Ow);

    function Hw(ww) {
      const dw = ww.regex,
        xw = sw,
        Hw = "<>",
        bw = "</>",
        mw = {
          ab: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ww, dw) => {
            const xw = ww[0].length + ww.index,
              sw = ww.input[xw];
            if ("<" === sw || "," === sw) return void dw.ignoreMatch();
            let Kw;
            ">" === sw && (((ww, dw) => {
              let {
                after: xw
              } = dw;
              const sw = "</" + ww[0].slice(1);
              return -1 !== ww.input.indexOf(sw, xw)
            })(ww, {
              after: xw
            }) || dw.ignoreMatch());
            const ow = ww.input.substring(xw);
            ((Kw = ow.match(/^\s*=/)) || (Kw = ow.match(/^\s+extends\s+/)) && 0 === Kw.index) && dw.ignoreMatch()
          }
        },
        Dw = {
          $pattern: sw,
          keyword: Kw,
          literal: ow,
          built_in: Cw,
          "variable.language": Sw
        },
        Yw = "[0-9](_?[0-9])*",
        tw = `\\.(${Yw})`,
        Mw = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        nw = {
          className: "number",
          variants: [{
            ab: `(\\b(${Mw})((${tw})|\\.)?|(${tw}))[eE][+-]?(${Yw})\\b`
          }, {
            ab: `\\b(${Mw})\\b((${tw})\\b|\\.)?|(${tw})\\b`
          }, {
            ab: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            ab: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            ab: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            ab: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            ab: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        Vw = {
          className: "subst",
          ab: "\\$\\{",
          end: "\\}",
          keywords: Dw,
          contains: []
        },
        Iw = {
          ab: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "xml"
          }
        },
        Nw = {
          ab: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "css"
          }
        },
        Pw = {
          ab: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ww.BACKSLASH_ESCAPE, Vw],
            subLanguage: "graphql"
          }
        },
        yw = {
          className: "string",
          ab: "`",
          end: "`",
          contains: [ww.BACKSLASH_ESCAPE, Vw]
        },
        Ew = {
          className: "comment",
          variants: [ww.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              ab: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                ab: "@[A-Za-z]+"
              }, {
                className: "type",
                ab: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                ab: xw + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                ab: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ww.C_BLOCK_COMMENT_MODE, ww.C_LINE_COMMENT_MODE]
        },
        fw = [ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, Iw, Nw, Pw, yw, {
          match: /\$\d+/
        }, nw];
      Vw.contains = fw.concat({
        ab: /\{/,
        end: /\}/,
        keywords: Dw,
        contains: ["self"].concat(fw)
      });
      const Jw = [].concat(Ew, Vw.contains),
        pw = Jw.concat([{
          ab: /(\s*)\(/,
          end: /\)/,
          keywords: Dw,
          contains: ["self"].concat(Jw)
        }]),
        Tw = {
          className: "params",
          ab: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Dw,
          contains: pw
        },
        Uw = {
          variants: [{
            match: [/class/, /\s+/, xw, /\s+/, /extends/, /\s+/, dw.concat(xw, "(", dw.concat(/\./, xw), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, xw],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        iw = {
          relevance: 0,
          match: dw.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...vw, ...Ow]
          }
        },
        aw = {
          variants: [{
            match: [/function/, /\s+/, xw, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [Tw],
          illegal: /%/
        };
      const Aw = {
        match: dw.concat(/\b/, (jw = [...Ww, "super", "import"].map((ww => `${ww}\\s*\\(`)), dw.concat("(?!", jw.join("|"), ")")), xw, dw.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var jw;
      const hw = {
          ab: dw.concat(/\./, dw.lookahead(dw.concat(xw, /(?![0-9A-Za-z$_(])/))),
          end: xw,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        qw = {
          match: [/get|set/, /\s+/, xw, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            ab: /\(\)/
          }, Tw]
        },
        uw = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ww.UNDERSCORE_IDENT_RE + ")\\s*=>",
        rw = {
          match: [/const|var|let/, /\s+/, xw, /\s*/, /=\s*/, /(async\s*)?/, dw.lookahead(uw)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [Tw]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Dw,
        exports: {
          PARAMS_CONTAINS: pw,
          CLASS_REFERENCE: iw
        },
        illegal: /#(?![$_A-z])/,
        contains: [ww.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          ab: /^\s*['"]use (strict|asm)['"]/
        }, ww.APOS_STRING_MODE, ww.QUOTE_STRING_MODE, Iw, Nw, Pw, yw, Ew, {
          match: /\$\d+/
        }, nw, iw, {
          scope: "attr",
          match: xw + dw.lookahead(":"),
          relevance: 0
        }, rw, {
          ab: "(" + ww.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Ew, ww.REGEXP_MODE, {
            className: "function",
            ab: uw,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                ab: ww.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                ab: /\(\s*\)/,
                skip: !0
              }, {
                ab: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Dw,
                contains: pw
              }]
            }]
          }, {
            ab: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              ab: Hw,
              end: bw
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              ab: mw.ab,
              "on:begin": mw.isTrulyOpeningTag,
              end: mw.end
            }],
            subLanguage: "xml",
            contains: [{
              ab: mw.ab,
              end: mw.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, aw, {
          beginKeywords: "while if switch catch for"
        }, {
          ab: "\\b(?!function)" + ww.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [Tw, ww.inherit(ww.TITLE_MODE, {
            ab: xw,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, hw, {
          match: "\\$" + xw,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [Tw]
        }, Aw, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Uw, qw, {
          match: /\$[(.]/
        }]
      }
    }

    function bw(ww) {
      const dw = ww.regex,
        xw = Hw(ww),
        vw = sw,
        Ow = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Ww = {
          ab: [/namespace/, /\s+/, ww.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        bw = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: Ow
          },
          contains: [xw.exports.CLASS_REFERENCE]
        },
        mw = {
          $pattern: sw,
          keyword: Kw.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: ow,
          built_in: Cw.concat(Ow),
          "variable.language": Sw
        },
        Dw = {
          className: "meta",
          ab: "@" + vw
        },
        Yw = (ww, dw, xw) => {
          const sw = ww.contains.findIndex((ww => ww.label === dw));
          if (-1 === sw) throw new Error("can not find mode to replace");
          ww.contains.splice(sw, 1, xw)
        };
      Object.assign(xw.keywords, mw), xw.exports.PARAMS_CONTAINS.push(Dw);
      const tw = xw.contains.find((ww => "attr" === ww.scope)),
        Mw = Object.assign({}, tw, {
          match: dw.concat(vw, dw.lookahead(/\s*\?:/))
        });
      xw.exports.PARAMS_CONTAINS.push([xw.exports.CLASS_REFERENCE, tw, Mw]), xw.contains = xw.contains.concat([Dw, Ww, bw, Mw]), Yw(xw, "shebang", ww.SHEBANG()), Yw(xw, "use_strict", {
        className: "meta",
        relevance: 10,
        ab: /^\s*['"]use strict['"]/
      });
      return xw.contains.find((ww => "func.def" === ww.label)).relevance = 0, Object.assign(xw, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), xw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);