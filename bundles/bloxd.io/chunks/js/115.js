export const id = 115;
export const ids = [115];
export const modules = {
  8306: hh => {
    function bh(hh) {
      return hh instanceof Map ? hh.clear = hh.delete = hh.set = function() {
        throw new Error("map is read-only")
      } : hh instanceof Set && (hh.add = hh.clear = hh.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(hh), Object.getOwnPropertyNames(hh).forEach((Bh => {
        const xh = hh[Bh],
          Vh = typeof xh;
        "object" !== Vh && "function" !== Vh || Object.isFrozen(xh) || bh(xh)
      })), hh
    }
    class Bh {
      constructor(hh) {
        void 0 === hh.data && (hh.data = {}), this.data = hh.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function xh(hh) {
      return hh.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function Vh(hh) {
      const bh = Object.create(null);
      for (const kh in hh) bh[kh] = hh[kh];
      for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
      return xh.forEach((function(hh) {
        for (const Bh in hh) bh[Bh] = hh[Bh]
      })), bh
    }
    const kh = hh => !!hh.scope;
    class Oh {
      constructor(hh, bh) {
        this.buffer = "", this.classPrefix = bh.classPrefix, hh.walk(this)
      }
      addText(hh) {
        this.buffer += xh(hh)
      }
      openNode(hh) {
        if (!kh(hh)) return;
        const bh = ((hh, bh) => {
          let {
            prefix: Bh
          } = bh;
          if (hh.startsWith("language:")) return hh.replace("language:", "language-");
          if (hh.includes(".")) {
            const bh = hh.split(".");
            return [`${Bh}${bh.shift()}`, ...bh.map(((hh, bh) => `${hh}${"_".repeat(bh+1)}`))].join(" ")
          }
          return `${Bh}${hh}`
        })(hh.scope, {
          prefix: this.classPrefix
        });
        this.span(bh)
      }
      closeNode(hh) {
        kh(hh) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(hh) {
        this.buffer += `<span class="${hh}">`
      }
    }
    const vh = function() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const bh = {
        children: []
      };
      return Object.assign(bh, hh), bh
    };
    class Zh {
      constructor() {
        this.rootNode = vh(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(hh) {
        this.top.children.push(hh)
      }
      openNode(hh) {
        const bh = vh({
          scope: hh
        });
        this.add(bh), this.stack.push(bh)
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
      walk(hh) {
        return this.constructor._walk(hh, this.rootNode)
      }
      static _walk(hh, bh) {
        return "string" === typeof bh ? hh.addText(bh) : bh.children && (hh.openNode(bh), bh.children.forEach((bh => this._walk(hh, bh))), hh.closeNode(bh)), hh
      }
      static _collapse(hh) {
        "string" !== typeof hh && hh.children && (hh.children.every((hh => "string" === typeof hh)) ? hh.children = [hh.children.join("")] : hh.children.forEach((hh => {
          Zh._collapse(hh)
        })))
      }
    }
    class Rh extends Zh {
      constructor(hh) {
        super(), this.options = hh
      }
      addText(hh) {
        "" !== hh && this.add(hh)
      }
      startScope(hh) {
        this.openNode(hh)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(hh, bh) {
        const Bh = hh.root;
        bh && (Bh.scope = `language:${bh}`), this.add(Bh)
      }
      toHTML() {
        return new Oh(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function nh(hh) {
      return hh ? "string" === typeof hh ? hh : hh.source : null
    }

    function oh(hh) {
      return Hh("(?=", hh, ")")
    }

    function Wh(hh) {
      return Hh("(?:", hh, ")*")
    }

    function Th(hh) {
      return Hh("(?:", hh, ")?")
    }

    function Hh() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      return bh.map((hh => nh(hh))).join("")
    }

    function th() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      const xh = function(hh) {
        const bh = hh[hh.length - 1];
        return "object" === typeof bh && bh.constructor === Object ? (hh.splice(hh.length - 1, 1), bh) : {}
      }(bh);
      return "(" + (xh.capture ? "" : "?:") + bh.map((hh => nh(hh))).join("|") + ")"
    }

    function fh(hh) {
      return new RegExp(hh.toString() + "|").exec("").length - 1
    }
    const Xh = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function Kh(hh, bh) {
      let {
        joinWith: Bh
      } = bh, xh = 0;
      return hh.map((hh => {
        xh += 1;
        const bh = xh;
        let Bh = nh(hh),
          Vh = "";
        for (; Bh.length > 0;) {
          const hh = Xh.exec(Bh);
          if (!hh) {
            Vh += Bh;
            break
          }
          Vh += Bh.substring(0, hh.index), Bh = Bh.substring(hh.index + hh[0].length), "\\" === hh[0][0] && hh[1] ? Vh += "\\" + String(Number(hh[1]) + bh) : (Vh += hh[0], "(" === hh[0] && xh++)
        }
        return Vh
      })).map((hh => `(${hh})`)).join(Bh)
    }
    const mh = "[a-zA-Z]\\w*",
      wh = "[a-zA-Z_]\\w*",
      lh = "\\b\\d+(\\.\\d+)?",
      Ch = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      ih = "\\b(0b[01]+)",
      Yh = {
        wW: "\\\\[\\s\\S]",
        relevance: 0
      },
      Qh = {
        scope: "string",
        wW: "'",
        end: "'",
        illegal: "\\n",
        contains: [Yh]
      },
      Lh = {
        scope: "string",
        wW: '"',
        end: '"',
        illegal: "\\n",
        contains: [Yh]
      },
      ph = function(hh, bh) {
        const Bh = Vh({
          scope: "comment",
          wW: hh,
          end: bh,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        Bh.contains.push({
          scope: "doctag",
          wW: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const xh = th("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return Bh.contains.push({
          wW: Hh(/[ ]+/, "(", xh, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), Bh
      },
      dh = ph("//", "$"),
      Ih = ph("/\\*", "\\*/"),
      Jh = ph("#", "$"),
      Sh = {
        scope: "number",
        wW: lh,
        relevance: 0
      },
      ah = {
        scope: "number",
        wW: Ch,
        relevance: 0
      },
      Nh = {
        scope: "number",
        wW: ih,
        relevance: 0
      },
      gh = {
        scope: "regexp",
        wW: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [Yh, {
          wW: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [Yh]
        }]
      },
      Fh = {
        scope: "title",
        wW: mh,
        relevance: 0
      },
      sh = {
        scope: "title",
        wW: wh,
        relevance: 0
      },
      qh = {
        wW: "\\.\\s*" + wh,
        relevance: 0
      };
    var zh = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: Qh,
      BACKSLASH_ESCAPE: Yh,
      BINARY_NUMBER_MODE: Nh,
      BINARY_NUMBER_RE: ih,
      COMMENT: ph,
      C_BLOCK_COMMENT_MODE: Ih,
      C_LINE_COMMENT_MODE: dh,
      C_NUMBER_MODE: ah,
      C_NUMBER_RE: Ch,
      END_SAME_AS_BEGIN: function(hh) {
        return Object.assign(hh, {
          "on:begin": (hh, bh) => {
            bh.data._beginMatch = hh[1]
          },
          "on:end": (hh, bh) => {
            bh.data._beginMatch !== hh[1] && bh.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: Jh,
      IDENT_RE: mh,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: qh,
      NUMBER_MODE: Sh,
      NUMBER_RE: lh,
      PHRASAL_WORDS_MODE: {
        wW: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: Lh,
      REGEXP_MODE: gh,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const bh = /^#![ ]*\//;
        return hh.binary && (hh.wW = Hh(bh, /.*\b/, hh.binary, /\b.*/)), Vh({
          scope: "meta",
          wW: bh,
          end: /$/,
          relevance: 0,
          "on:begin": (hh, bh) => {
            0 !== hh.index && bh.ignoreMatch()
          }
        }, hh)
      },
      TITLE_MODE: Fh,
      UNDERSCORE_IDENT_RE: wh,
      UNDERSCORE_TITLE_MODE: sh
    });

    function ch(hh, bh) {
      "." === hh.input[hh.index - 1] && bh.ignoreMatch()
    }

    function Dh(hh, bh) {
      void 0 !== hh.className && (hh.scope = hh.className, delete hh.className)
    }

    function jh(hh, bh) {
      bh && hh.beginKeywords && (hh.wW = "\\b(" + hh.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", hh.__beforeBegin = ch, hh.keywords = hh.keywords || hh.beginKeywords, delete hh.beginKeywords, void 0 === hh.relevance && (hh.relevance = 0))
    }

    function eh(hh, bh) {
      Array.isArray(hh.illegal) && (hh.illegal = th(...hh.illegal))
    }

    function Gh(hh, bh) {
      if (hh.match) {
        if (hh.wW || hh.end) throw new Error("begin & end are not supported with match");
        hh.wW = hh.match, delete hh.match
      }
    }

    function yh(hh, bh) {
      void 0 === hh.relevance && (hh.relevance = 1)
    }
    const Ph = (hh, bh) => {
        if (!hh.beforeMatch) return;
        if (hh.starts) throw new Error("beforeMatch cannot be used with starts");
        const Bh = Object.assign({}, hh);
        Object.keys(hh).forEach((bh => {
          delete hh[bh]
        })), hh.keywords = Bh.keywords, hh.wW = Hh(Bh.beforeMatch, oh(Bh.wW)), hh.starts = {
          relevance: 0,
          contains: [Object.assign(Bh, {
            endsParent: !0
          })]
        }, hh.relevance = 0, delete Bh.beforeMatch
      },
      rh = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function Uh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const xh = Object.create(null);
      return "string" === typeof hh ? Vh(Bh, hh.split(" ")) : Array.isArray(hh) ? Vh(Bh, hh) : Object.keys(hh).forEach((function(Bh) {
        Object.assign(xh, Uh(hh[Bh], bh, Bh))
      })), xh;

      function Vh(hh, Bh) {
        bh && (Bh = Bh.map((hh => hh.toLowerCase()))), Bh.forEach((function(bh) {
          const Bh = bh.split("|");
          xh[Bh[0]] = [hh, Ah(Bh[0], Bh[1])]
        }))
      }
    }

    function Ah(hh, bh) {
      return bh ? Number(bh) : function(hh) {
        return rh.includes(hh.toLowerCase())
      }(hh) ? 0 : 1
    }
    const Mh = {},
      Eh = hh => {
        console.error(hh)
      },
      uh = function(hh) {
        for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
        console.log(`WARN: ${hh}`, ...Bh)
      },
      hb = (hh, bh) => {
        Mh[`${hh}/${bh}`] || (console.log(`Deprecated as of ${hh}. ${bh}`), Mh[`${hh}/${bh}`] = !0)
      },
      bb = new Error;

    function Bb(hh, bh, Bh) {
      let {
        key: xh
      } = Bh, Vh = 0;
      const kh = hh[xh],
        Oh = {},
        vh = {};
      for (let Zh = 1; Zh <= bh.length; Zh++) vh[Zh + Vh] = kh[Zh], Oh[Zh + Vh] = !0, Vh += fh(bh[Zh - 1]);
      hh[xh] = vh, hh[xh]._emit = Oh, hh[xh]._multi = !0
    }

    function xb(hh) {
      ! function(hh) {
        hh.scope && "object" === typeof hh.scope && null !== hh.scope && (hh.beginScope = hh.scope, delete hh.scope)
      }(hh), "string" === typeof hh.beginScope && (hh.beginScope = {
          _wrap: hh.beginScope
        }), "string" === typeof hh.endScope && (hh.endScope = {
          _wrap: hh.endScope
        }),
        function(hh) {
          if (Array.isArray(hh.wW)) {
            if (hh.skip || hh.excludeBegin || hh.returnBegin) throw Eh("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), bb;
            if ("object" !== typeof hh.beginScope || null === hh.beginScope) throw Eh("beginScope must be object"), bb;
            Bb(hh, hh.wW, {
              key: "beginScope"
            }), hh.wW = Kh(hh.wW, {
              joinWith: ""
            })
          }
        }(hh),
        function(hh) {
          if (Array.isArray(hh.end)) {
            if (hh.skip || hh.excludeEnd || hh.returnEnd) throw Eh("skip, excludeEnd, returnEnd not compatible with endScope: {}"), bb;
            if ("object" !== typeof hh.endScope || null === hh.endScope) throw Eh("endScope must be object"), bb;
            Bb(hh, hh.end, {
              key: "endScope"
            }), hh.end = Kh(hh.end, {
              joinWith: ""
            })
          }
        }(hh)
    }

    function Vb(hh) {
      function bh(bh, Bh) {
        return new RegExp(nh(bh), "m" + (hh.case_insensitive ? "i" : "") + (hh.unicodeRegex ? "u" : "") + (Bh ? "g" : ""))
      }
      class Bh {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(hh, bh) {
          bh.position = this.position++, this.matchIndexes[this.matchAt] = bh, this.regexes.push([bh, hh]), this.matchAt += fh(hh) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const hh = this.regexes.map((hh => hh[1]));
          this.matcherRe = bh(Kh(hh, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(hh) {
          this.matcherRe.lastIndex = this.lastIndex;
          const bh = this.matcherRe.exec(hh);
          if (!bh) return null;
          const Bh = bh.findIndex(((hh, bh) => bh > 0 && void 0 !== hh)),
            xh = this.matchIndexes[Bh];
          return bh.splice(0, Bh), Object.assign(bh, xh)
        }
      }
      class xh {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(hh) {
          if (this.multiRegexes[hh]) return this.multiRegexes[hh];
          const bh = new Bh;
          return this.rules.slice(hh).forEach((hh => {
            let [Bh, xh] = hh;
            return bh.addRule(Bh, xh)
          })), bh.compile(), this.multiRegexes[hh] = bh, bh
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(hh, bh) {
          this.rules.push([hh, bh]), "wW" === bh.type && this.count++
        }
        exec(hh) {
          const bh = this.getMatcher(this.regexIndex);
          bh.lastIndex = this.lastIndex;
          let Bh = bh.exec(hh);
          if (this.resumingScanAtSamePosition())
            if (Bh && Bh.index === this.lastIndex);
            else {
              const bh = this.getMatcher(0);
              bh.lastIndex = this.lastIndex + 1, Bh = bh.exec(hh)
            } return Bh && (this.regexIndex += Bh.position + 1, this.regexIndex === this.count && this.considerAll()), Bh
        }
      }
      if (hh.compilerExtensions || (hh.compilerExtensions = []), hh.contains && hh.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return hh.classNameAliases = Vh(hh.classNameAliases || {}),
        function Bh(kh, Oh) {
          const vh = kh;
          if (kh.isCompiled) return vh;
          [Dh, Gh, xb, Ph].forEach((hh => hh(kh, Oh))), hh.compilerExtensions.forEach((hh => hh(kh, Oh))), kh.__beforeBegin = null, [jh, eh, yh].forEach((hh => hh(kh, Oh))), kh.isCompiled = !0;
          let Zh = null;
          return "object" === typeof kh.keywords && kh.keywords.$pattern && (kh.keywords = Object.assign({}, kh.keywords), Zh = kh.keywords.$pattern, delete kh.keywords.$pattern), Zh = Zh || /\w+/, kh.keywords && (kh.keywords = Uh(kh.keywords, hh.case_insensitive)), vh.keywordPatternRe = bh(Zh, !0), Oh && (kh.wW || (kh.wW = /\B|\b/), vh.beginRe = bh(vh.wW), kh.end || kh.endsWithParent || (kh.end = /\B|\b/), kh.end && (vh.endRe = bh(vh.end)), vh.terminatorEnd = nh(vh.end) || "", kh.endsWithParent && Oh.terminatorEnd && (vh.terminatorEnd += (kh.end ? "|" : "") + Oh.terminatorEnd)), kh.illegal && (vh.illegalRe = bh(kh.illegal)), kh.contains || (kh.contains = []), kh.contains = [].concat(...kh.contains.map((function(hh) {
            return function(hh) {
              hh.variants && !hh.cachedVariants && (hh.cachedVariants = hh.variants.map((function(bh) {
                return Vh(hh, {
                  variants: null
                }, bh)
              })));
              if (hh.cachedVariants) return hh.cachedVariants;
              if (kb(hh)) return Vh(hh, {
                starts: hh.starts ? Vh(hh.starts) : null
              });
              if (Object.isFrozen(hh)) return Vh(hh);
              return hh
            }("self" === hh ? kh : hh)
          }))), kh.contains.forEach((function(hh) {
            Bh(hh, vh)
          })), kh.starts && Bh(kh.starts, Oh), vh.matcher = function(hh) {
            const bh = new xh;
            return hh.contains.forEach((hh => bh.addRule(hh.wW, {
              rule: hh,
              type: "wW"
            }))), hh.terminatorEnd && bh.addRule(hh.terminatorEnd, {
              type: "end"
            }), hh.illegal && bh.addRule(hh.illegal, {
              type: "illegal"
            }), bh
          }(vh), vh
        }(hh)
    }

    function kb(hh) {
      return !!hh && (hh.endsWithParent || kb(hh.starts))
    }
    class Ob extends Error {
      constructor(hh, bh) {
        super(hh), this.name = "HTMLInjectionError", this.html = bh
      }
    }
    const vb = xh,
      Zb = Vh,
      Rb = Symbol("nomatch"),
      nb = function(hh) {
        const xh = Object.create(null),
          Vh = Object.create(null),
          kh = [];
        let Oh = !0;
        const vh = "Could not find the language '{}', did you forget to load/include a language module?",
          Zh = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let nh = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: Rh
        };

        function fh(hh) {
          return nh.noHighlightRe.test(hh)
        }

        function Xh(hh, bh, Bh) {
          let xh = "",
            Vh = "";
          "object" === typeof bh ? (xh = hh, Bh = bh.ignoreIllegals, Vh = bh.language) : (hb("10.7.0", "highlight(lang, code, ...args) has been deprecated."), hb("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Vh = hh, xh = bh), void 0 === Bh && (Bh = !0);
          const kh = {
            code: xh,
            language: Vh
          };
          Lh("before:highlight", kh);
          const Oh = kh.result ? kh.result : Kh(kh.language, kh.code, Bh);
          return Oh.code = kh.code, Lh("after:highlight", Oh), Oh
        }

        function Kh(hh, bh, Vh, kh) {
          const Zh = Object.create(null);

          function Rh() {
            if (!Lh.keywords) return void dh.addText(Ih);
            let hh = 0;
            Lh.keywordPatternRe.lastIndex = 0;
            let bh = Lh.keywordPatternRe.exec(Ih),
              Bh = "";
            for (; bh;) {
              Bh += Ih.substring(hh, bh.index);
              const Vh = Ch.case_insensitive ? bh[0].toLowerCase() : bh[0],
                kh = (xh = Vh, Lh.keywords[xh]);
              if (kh) {
                const [hh, xh] = kh;
                if (dh.addText(Bh), Bh = "", Zh[Vh] = (Zh[Vh] || 0) + 1, Zh[Vh] <= 7 && (Jh += xh), hh.startsWith("_")) Bh += bh[0];
                else {
                  const Bh = Ch.classNameAliases[hh] || hh;
                  Wh(bh[0], Bh)
                }
              } else Bh += bh[0];
              hh = Lh.keywordPatternRe.lastIndex, bh = Lh.keywordPatternRe.exec(Ih)
            }
            var xh;
            Bh += Ih.substring(hh), dh.addText(Bh)
          }

          function oh() {
            null != Lh.subLanguage ? function() {
              if ("" === Ih) return;
              let hh = null;
              if ("string" === typeof Lh.subLanguage) {
                if (!xh[Lh.subLanguage]) return void dh.addText(Ih);
                hh = Kh(Lh.subLanguage, Ih, !0, ph[Lh.subLanguage]), ph[Lh.subLanguage] = hh._top
              } else hh = mh(Ih, Lh.subLanguage.length ? Lh.subLanguage : null);
              Lh.relevance > 0 && (Jh += hh.relevance), dh.__addSublanguage(hh._emitter, hh.language)
            }() : Rh(), Ih = ""
          }

          function Wh(hh, bh) {
            "" !== hh && (dh.startScope(bh), dh.addText(hh), dh.endScope())
          }

          function Th(hh, bh) {
            let Bh = 1;
            const xh = bh.length - 1;
            for (; Bh <= xh;) {
              if (!hh._emit[Bh]) {
                Bh++;
                continue
              }
              const xh = Ch.classNameAliases[hh[Bh]] || hh[Bh],
                Vh = bh[Bh];
              xh ? Wh(Vh, xh) : (Ih = Vh, Rh(), Ih = ""), Bh++
            }
          }

          function Hh(hh, bh) {
            return hh.scope && "string" === typeof hh.scope && dh.openNode(Ch.classNameAliases[hh.scope] || hh.scope), hh.beginScope && (hh.beginScope._wrap ? (Wh(Ih, Ch.classNameAliases[hh.beginScope._wrap] || hh.beginScope._wrap), Ih = "") : hh.beginScope._multi && (Th(hh.beginScope, bh), Ih = "")), Lh = Object.create(hh, {
              parent: {
                value: Lh
              }
            }), Lh
          }

          function th(hh, bh, xh) {
            let Vh = function(hh, bh) {
              const Bh = hh && hh.exec(bh);
              return Bh && 0 === Bh.index
            }(hh.endRe, xh);
            if (Vh) {
              if (hh["on:end"]) {
                const xh = new Bh(hh);
                hh["on:end"](bh, xh), xh.isMatchIgnored && (Vh = !1)
              }
              if (Vh) {
                for (; hh.endsParent && hh.parent;) hh = hh.parent;
                return hh
              }
            }
            if (hh.endsWithParent) return th(hh.parent, bh, xh)
          }

          function fh(hh) {
            return 0 === Lh.matcher.regexIndex ? (Ih += hh[0], 1) : (Nh = !0, 0)
          }

          function Xh(hh) {
            const Bh = hh[0],
              xh = bh.substring(hh.index),
              Vh = th(Lh, hh, xh);
            if (!Vh) return Rb;
            const kh = Lh;
            Lh.endScope && Lh.endScope._wrap ? (oh(), Wh(Bh, Lh.endScope._wrap)) : Lh.endScope && Lh.endScope._multi ? (oh(), Th(Lh.endScope, hh)) : kh.skip ? Ih += Bh : (kh.returnEnd || kh.excludeEnd || (Ih += Bh), oh(), kh.excludeEnd && (Ih = Bh));
            do {
              Lh.scope && dh.closeNode(), Lh.skip || Lh.subLanguage || (Jh += Lh.relevance), Lh = Lh.parent
            } while (Lh !== Vh.parent);
            return Vh.starts && Hh(Vh.starts, hh), kh.returnEnd ? 0 : Bh.length
          }
          let wh = {};

          function lh(xh, kh) {
            const vh = kh && kh[0];
            if (Ih += xh, null == vh) return oh(), 0;
            if ("wW" === wh.type && "end" === kh.type && wh.index === kh.index && "" === vh) {
              if (Ih += bh.slice(kh.index, kh.index + 1), !Oh) {
                const bh = new Error(`0 width match regex (${hh})`);
                throw bh.languageName = hh, bh.badRule = wh.rule, bh
              }
              return 1
            }
            if (wh = kh, "wW" === kh.type) return function(hh) {
              const bh = hh[0],
                xh = hh.rule,
                Vh = new Bh(xh),
                kh = [xh.__beforeBegin, xh["on:begin"]];
              for (const Bh of kh)
                if (Bh && (Bh(hh, Vh), Vh.isMatchIgnored)) return fh(bh);
              return xh.skip ? Ih += bh : (xh.excludeBegin && (Ih += bh), oh(), xh.returnBegin || xh.excludeBegin || (Ih = bh)), Hh(xh, hh), xh.returnBegin ? 0 : bh.length
            }(kh);
            if ("illegal" === kh.type && !Vh) {
              const hh = new Error('Illegal lexeme "' + vh + '" for mode "' + (Lh.scope || "<unnamed>") + '"');
              throw hh.mode = Lh, hh
            }
            if ("end" === kh.type) {
              const hh = Xh(kh);
              if (hh !== Rb) return hh
            }
            if ("illegal" === kh.type && "" === vh) return Ih += "\n", 1;
            if (ah > 1e5 && ah > 3 * kh.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return Ih += vh, vh.length
          }
          const Ch = ih(hh);
          if (!Ch) throw Eh(vh.replace("{}", hh)), new Error('Unknown language: "' + hh + '"');
          const Yh = Vb(Ch);
          let Qh = "",
            Lh = kh || Yh;
          const ph = {},
            dh = new nh.__emitter(nh);
          ! function() {
            const hh = [];
            for (let bh = Lh; bh !== Ch; bh = bh.parent) bh.scope && hh.unshift(bh.scope);
            hh.forEach((hh => dh.openNode(hh)))
          }();
          let Ih = "",
            Jh = 0,
            Sh = 0,
            ah = 0,
            Nh = !1;
          try {
            if (Ch.__emitTokens) Ch.__emitTokens(bh, dh);
            else {
              for (Lh.matcher.considerAll();;) {
                ah++, Nh ? Nh = !1 : Lh.matcher.considerAll(), Lh.matcher.lastIndex = Sh;
                const hh = Lh.matcher.exec(bh);
                if (!hh) break;
                const Bh = lh(bh.substring(Sh, hh.index), hh);
                Sh = hh.index + Bh
              }
              lh(bh.substring(Sh))
            }
            return dh.finalize(), Qh = dh.toHTML(), {
              language: hh,
              value: Qh,
              relevance: Jh,
              illegal: !1,
              _emitter: dh,
              _top: Lh
            }
          } catch (gh) {
            if (gh.message && gh.message.includes("Illegal")) return {
              language: hh,
              value: vb(bh),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: gh.message,
                index: Sh,
                context: bh.slice(Sh - 100, Sh + 100),
                mode: gh.mode,
                resultSoFar: Qh
              },
              _emitter: dh
            };
            if (Oh) return {
              language: hh,
              value: vb(bh),
              illegal: !1,
              relevance: 0,
              errorRaised: gh,
              _emitter: dh,
              _top: Lh
            };
            throw gh
          }
        }

        function mh(hh, bh) {
          bh = bh || nh.languages || Object.keys(xh);
          const Bh = function(hh) {
              const bh = {
                value: vb(hh),
                illegal: !1,
                relevance: 0,
                _top: Zh,
                _emitter: new nh.__emitter(nh)
              };
              return bh._emitter.addText(hh), bh
            }(hh),
            Vh = bh.filter(ih).filter(Qh).map((bh => Kh(bh, hh, !1)));
          Vh.unshift(Bh);
          const kh = Vh.sort(((hh, bh) => {
              if (hh.relevance !== bh.relevance) return bh.relevance - hh.relevance;
              if (hh.language && bh.language) {
                if (ih(hh.language).supersetOf === bh.language) return 1;
                if (ih(bh.language).supersetOf === hh.language) return -1
              }
              return 0
            })),
            [Oh, vh] = kh,
            Rh = Oh;
          return Rh.secondBest = vh, Rh
        }

        function wh(hh) {
          let bh = null;
          const Bh = function(hh) {
            let bh = hh.className + " ";
            bh += hh.parentNode ? hh.parentNode.className : "";
            const Bh = nh.languageDetectRe.exec(bh);
            if (Bh) {
              const bh = ih(Bh[1]);
              return bh || (uh(vh.replace("{}", Bh[1])), uh("Falling back to no-highlight mode for this block.", hh)), bh ? Bh[1] : "no-highlight"
            }
            return bh.split(/\s+/).find((hh => fh(hh) || ih(hh)))
          }(hh);
          if (fh(Bh)) return;
          if (Lh("before:highlightElement", {
              el: hh,
              language: Bh
            }), hh.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", hh);
          if (hh.children.length > 0 && (nh.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(hh)), nh.throwUnescapedHTML)) {
            throw new Ob("One of your code blocks includes unescaped HTML.", hh.innerHTML)
          }
          bh = hh;
          const xh = bh.textContent,
            kh = Bh ? Xh(xh, {
              language: Bh,
              ignoreIllegals: !0
            }) : mh(xh);
          hh.innerHTML = kh.value, hh.dataset.highlighted = "yes",
            function(hh, bh, Bh) {
              const xh = bh && Vh[bh] || Bh;
              hh.classList.add("hljs"), hh.classList.add(`language-${xh}`)
            }(hh, Bh, kh.language), hh.result = {
              language: kh.language,
              re: kh.relevance,
              relevance: kh.relevance
            }, kh.secondBest && (hh.secondBest = {
              language: kh.secondBest.language,
              relevance: kh.secondBest.relevance
            }), Lh("after:highlightElement", {
              el: hh,
              result: kh,
              text: xh
            })
        }
        let lh = !1;

        function Ch() {
          if ("loading" === document.readyState) return lh || window.addEventListener("DOMContentLoaded", (function() {
            Ch()
          }), !1), void(lh = !0);
          document.querySelectorAll(nh.cssSelector).forEach(wh)
        }

        function ih(hh) {
          return hh = (hh || "").toLowerCase(), xh[hh] || xh[Vh[hh]]
        }

        function Yh(hh, bh) {
          let {
            languageName: Bh
          } = bh;
          "string" === typeof hh && (hh = [hh]), hh.forEach((hh => {
            Vh[hh.toLowerCase()] = Bh
          }))
        }

        function Qh(hh) {
          const bh = ih(hh);
          return bh && !bh.disableAutodetect
        }

        function Lh(hh, bh) {
          const Bh = hh;
          kh.forEach((function(hh) {
            hh[Bh] && hh[Bh](bh)
          }))
        }
        Object.assign(hh, {
          highlight: Xh,
          highlightAuto: mh,
          highlightAll: Ch,
          highlightElement: wh,
          highlightBlock: function(hh) {
            return hb("10.7.0", "highlightBlock will be removed entirely in v12.0"), hb("10.7.0", "Please use highlightElement now."), wh(hh)
          },
          configure: function(hh) {
            nh = Zb(nh, hh)
          },
          initHighlighting: () => {
            Ch(), hb("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            Ch(), hb("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(bh, Bh) {
            let Vh = null;
            try {
              Vh = Bh(hh)
            } catch (kh) {
              if (Eh("Language definition for '{}' could not be registered.".replace("{}", bh)), !Oh) throw kh;
              Eh(kh), Vh = Zh
            }
            Vh.name || (Vh.name = bh), xh[bh] = Vh, Vh.rawDefinition = Bh.bind(null, hh), Vh.aliases && Yh(Vh.aliases, {
              languageName: bh
            })
          },
          unregisterLanguage: function(hh) {
            delete xh[hh];
            for (const bh of Object.keys(Vh)) Vh[bh] === hh && delete Vh[bh]
          },
          listLanguages: function() {
            return Object.keys(xh)
          },
          getLanguage: ih,
          registerAliases: Yh,
          autoDetection: Qh,
          inherit: Zb,
          addPlugin: function(hh) {
            ! function(hh) {
              hh["before:highlightBlock"] && !hh["before:highlightElement"] && (hh["before:highlightElement"] = bh => {
                hh["before:highlightBlock"](Object.assign({
                  block: bh.el
                }, bh))
              }), hh["after:highlightBlock"] && !hh["after:highlightElement"] && (hh["after:highlightElement"] = bh => {
                hh["after:highlightBlock"](Object.assign({
                  block: bh.el
                }, bh))
              })
            }(hh), kh.push(hh)
          },
          removePlugin: function(hh) {
            const bh = kh.indexOf(hh); - 1 !== bh && kh.splice(bh, 1)
          }
        }), hh.debugMode = function() {
          Oh = !1
        }, hh.safeMode = function() {
          Oh = !0
        }, hh.versionString = "11.11.1", hh.regex = {
          concat: Hh,
          lookahead: oh,
          either: th,
          optional: Th,
          anyNumberOfTimes: Wh
        };
        for (const Bh in zh) "object" === typeof zh[Bh] && bh(zh[Bh]);
        return Object.assign(hh, zh), hh
      },
      ob = nb({});
    ob.newInstance = () => nb({}), hh.exports = ob, ob.HighlightJS = ob, ob.default = ob
  },
  8299: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    const xh = Bh(8306)
  },
  8310: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh
    });
    const xh = "[A-Za-z$_][0-9A-Za-z$_]*",
      Vh = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      kh = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Oh = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      vh = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Zh = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Rh = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      nh = [].concat(Zh, Oh, vh);

    function oh(hh) {
      const bh = hh.regex,
        Bh = xh,
        oh = "<>",
        Wh = "</>",
        Th = {
          wW: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (hh, bh) => {
            const Bh = hh[0].length + hh.index,
              xh = hh.input[Bh];
            if ("<" === xh || "," === xh) return void bh.ignoreMatch();
            let Vh;
            ">" === xh && (((hh, bh) => {
              let {
                after: Bh
              } = bh;
              const xh = "</" + hh[0].slice(1);
              return -1 !== hh.input.indexOf(xh, Bh)
            })(hh, {
              after: Bh
            }) || bh.ignoreMatch());
            const kh = hh.input.substring(Bh);
            ((Vh = kh.match(/^\s*=/)) || (Vh = kh.match(/^\s+extends\s+/)) && 0 === Vh.index) && bh.ignoreMatch()
          }
        },
        Hh = {
          $pattern: xh,
          keyword: Vh,
          literal: kh,
          built_in: nh,
          "variable.language": Rh
        },
        th = "[0-9](_?[0-9])*",
        fh = `\\.(${th})`,
        Xh = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Kh = {
          className: "number",
          variants: [{
            wW: `(\\b(${Xh})((${fh})|\\.)?|(${fh}))[eE][+-]?(${th})\\b`
          }, {
            wW: `\\b(${Xh})\\b((${fh})\\b|\\.)?|(${fh})\\b`
          }, {
            wW: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            wW: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            wW: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            wW: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            wW: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        mh = {
          className: "subst",
          wW: "\\$\\{",
          end: "\\}",
          keywords: Hh,
          contains: []
        },
        wh = {
          wW: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "xml"
          }
        },
        lh = {
          wW: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "css"
          }
        },
        Ch = {
          wW: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "graphql"
          }
        },
        ih = {
          className: "string",
          wW: "`",
          end: "`",
          contains: [hh.BACKSLASH_ESCAPE, mh]
        },
        Yh = {
          className: "comment",
          variants: [hh.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              wW: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                wW: "@[A-Za-z]+"
              }, {
                className: "type",
                wW: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                wW: Bh + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                wW: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), hh.C_BLOCK_COMMENT_MODE, hh.C_LINE_COMMENT_MODE]
        },
        Qh = [hh.APOS_STRING_MODE, hh.QUOTE_STRING_MODE, wh, lh, Ch, ih, {
          match: /\$\d+/
        }, Kh];
      mh.contains = Qh.concat({
        wW: /\{/,
        end: /\}/,
        keywords: Hh,
        contains: ["self"].concat(Qh)
      });
      const Lh = [].concat(Yh, mh.contains),
        ph = Lh.concat([{
          wW: /(\s*)\(/,
          end: /\)/,
          keywords: Hh,
          contains: ["self"].concat(Lh)
        }]),
        dh = {
          className: "params",
          wW: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Hh,
          contains: ph
        },
        Ih = {
          variants: [{
            match: [/class/, /\s+/, Bh, /\s+/, /extends/, /\s+/, bh.concat(Bh, "(", bh.concat(/\./, Bh), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Bh],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Jh = {
          relevance: 0,
          match: bh.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Oh, ...vh]
          }
        },
        Sh = {
          variants: [{
            match: [/function/, /\s+/, Bh, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dh],
          illegal: /%/
        };
      const ah = {
        match: bh.concat(/\b/, (Nh = [...Zh, "super", "import"].map((hh => `${hh}\\s*\\(`)), bh.concat("(?!", Nh.join("|"), ")")), Bh, bh.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Nh;
      const gh = {
          wW: bh.concat(/\./, bh.lookahead(bh.concat(Bh, /(?![0-9A-Za-z$_(])/))),
          end: Bh,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Fh = {
          match: [/get|set/, /\s+/, Bh, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            wW: /\(\)/
          }, dh]
        },
        sh = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + hh.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qh = {
          match: [/const|var|let/, /\s+/, Bh, /\s*/, /=\s*/, /(async\s*)?/, bh.lookahead(sh)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dh]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Hh,
        exports: {
          PARAMS_CONTAINS: ph,
          CLASS_REFERENCE: Jh
        },
        illegal: /#(?![$_A-z])/,
        contains: [hh.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          wW: /^\s*['"]use (strict|asm)['"]/
        }, hh.APOS_STRING_MODE, hh.QUOTE_STRING_MODE, wh, lh, Ch, ih, Yh, {
          match: /\$\d+/
        }, Kh, Jh, {
          scope: "attr",
          match: Bh + bh.lookahead(":"),
          relevance: 0
        }, qh, {
          wW: "(" + hh.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Yh, hh.REGEXP_MODE, {
            className: "function",
            wW: sh,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                wW: hh.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                wW: /\(\s*\)/,
                skip: !0
              }, {
                wW: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Hh,
                contains: ph
              }]
            }]
          }, {
            wW: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              wW: oh,
              end: Wh
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              wW: Th.wW,
              "on:begin": Th.isTrulyOpeningTag,
              end: Th.end
            }],
            subLanguage: "xml",
            contains: [{
              wW: Th.wW,
              end: Th.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Sh, {
          beginKeywords: "while if switch catch for"
        }, {
          wW: "\\b(?!function)" + hh.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dh, hh.inherit(hh.TITLE_MODE, {
            wW: Bh,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, gh, {
          match: "\\$" + Bh,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dh]
        }, ah, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ih, Fh, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8314: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh
    });
    const xh = "[A-Za-z$_][0-9A-Za-z$_]*",
      Vh = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      kh = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      Oh = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      vh = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      Zh = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      Rh = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      nh = [].concat(Zh, Oh, vh);

    function oh(hh) {
      const bh = hh.regex,
        Bh = xh,
        oh = "<>",
        Wh = "</>",
        Th = {
          wW: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (hh, bh) => {
            const Bh = hh[0].length + hh.index,
              xh = hh.input[Bh];
            if ("<" === xh || "," === xh) return void bh.ignoreMatch();
            let Vh;
            ">" === xh && (((hh, bh) => {
              let {
                after: Bh
              } = bh;
              const xh = "</" + hh[0].slice(1);
              return -1 !== hh.input.indexOf(xh, Bh)
            })(hh, {
              after: Bh
            }) || bh.ignoreMatch());
            const kh = hh.input.substring(Bh);
            ((Vh = kh.match(/^\s*=/)) || (Vh = kh.match(/^\s+extends\s+/)) && 0 === Vh.index) && bh.ignoreMatch()
          }
        },
        Hh = {
          $pattern: xh,
          keyword: Vh,
          literal: kh,
          built_in: nh,
          "variable.language": Rh
        },
        th = "[0-9](_?[0-9])*",
        fh = `\\.(${th})`,
        Xh = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        Kh = {
          className: "number",
          variants: [{
            wW: `(\\b(${Xh})((${fh})|\\.)?|(${fh}))[eE][+-]?(${th})\\b`
          }, {
            wW: `\\b(${Xh})\\b((${fh})\\b|\\.)?|(${fh})\\b`
          }, {
            wW: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            wW: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            wW: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            wW: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            wW: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        mh = {
          className: "subst",
          wW: "\\$\\{",
          end: "\\}",
          keywords: Hh,
          contains: []
        },
        wh = {
          wW: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "xml"
          }
        },
        lh = {
          wW: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "css"
          }
        },
        Ch = {
          wW: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [hh.BACKSLASH_ESCAPE, mh],
            subLanguage: "graphql"
          }
        },
        ih = {
          className: "string",
          wW: "`",
          end: "`",
          contains: [hh.BACKSLASH_ESCAPE, mh]
        },
        Yh = {
          className: "comment",
          variants: [hh.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              wW: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                wW: "@[A-Za-z]+"
              }, {
                className: "type",
                wW: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                wW: Bh + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                wW: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), hh.C_BLOCK_COMMENT_MODE, hh.C_LINE_COMMENT_MODE]
        },
        Qh = [hh.APOS_STRING_MODE, hh.QUOTE_STRING_MODE, wh, lh, Ch, ih, {
          match: /\$\d+/
        }, Kh];
      mh.contains = Qh.concat({
        wW: /\{/,
        end: /\}/,
        keywords: Hh,
        contains: ["self"].concat(Qh)
      });
      const Lh = [].concat(Yh, mh.contains),
        ph = Lh.concat([{
          wW: /(\s*)\(/,
          end: /\)/,
          keywords: Hh,
          contains: ["self"].concat(Lh)
        }]),
        dh = {
          className: "params",
          wW: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: Hh,
          contains: ph
        },
        Ih = {
          variants: [{
            match: [/class/, /\s+/, Bh, /\s+/, /extends/, /\s+/, bh.concat(Bh, "(", bh.concat(/\./, Bh), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, Bh],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        Jh = {
          relevance: 0,
          match: bh.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...Oh, ...vh]
          }
        },
        Sh = {
          variants: [{
            match: [/function/, /\s+/, Bh, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [dh],
          illegal: /%/
        };
      const ah = {
        match: bh.concat(/\b/, (Nh = [...Zh, "super", "import"].map((hh => `${hh}\\s*\\(`)), bh.concat("(?!", Nh.join("|"), ")")), Bh, bh.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var Nh;
      const gh = {
          wW: bh.concat(/\./, bh.lookahead(bh.concat(Bh, /(?![0-9A-Za-z$_(])/))),
          end: Bh,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        Fh = {
          match: [/get|set/, /\s+/, Bh, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            wW: /\(\)/
          }, dh]
        },
        sh = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + hh.UNDERSCORE_IDENT_RE + ")\\s*=>",
        qh = {
          match: [/const|var|let/, /\s+/, Bh, /\s*/, /=\s*/, /(async\s*)?/, bh.lookahead(sh)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [dh]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: Hh,
        exports: {
          PARAMS_CONTAINS: ph,
          CLASS_REFERENCE: Jh
        },
        illegal: /#(?![$_A-z])/,
        contains: [hh.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          wW: /^\s*['"]use (strict|asm)['"]/
        }, hh.APOS_STRING_MODE, hh.QUOTE_STRING_MODE, wh, lh, Ch, ih, Yh, {
          match: /\$\d+/
        }, Kh, Jh, {
          scope: "attr",
          match: Bh + bh.lookahead(":"),
          relevance: 0
        }, qh, {
          wW: "(" + hh.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [Yh, hh.REGEXP_MODE, {
            className: "function",
            wW: sh,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                wW: hh.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                wW: /\(\s*\)/,
                skip: !0
              }, {
                wW: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: Hh,
                contains: ph
              }]
            }]
          }, {
            wW: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              wW: oh,
              end: Wh
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              wW: Th.wW,
              "on:begin": Th.isTrulyOpeningTag,
              end: Th.end
            }],
            subLanguage: "xml",
            contains: [{
              wW: Th.wW,
              end: Th.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, Sh, {
          beginKeywords: "while if switch catch for"
        }, {
          wW: "\\b(?!function)" + hh.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [dh, hh.inherit(hh.TITLE_MODE, {
            wW: Bh,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, gh, {
          match: "\\$" + Bh,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [dh]
        }, ah, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, Ih, Fh, {
          match: /\$[(.]/
        }]
      }
    }

    function Wh(hh) {
      const bh = hh.regex,
        Bh = oh(hh),
        Oh = xh,
        vh = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        Zh = {
          wW: [/namespace/, /\s+/, hh.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        Wh = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: vh
          },
          contains: [Bh.exports.CLASS_REFERENCE]
        },
        Th = {
          $pattern: xh,
          keyword: Vh.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: kh,
          built_in: nh.concat(vh),
          "variable.language": Rh
        },
        Hh = {
          className: "meta",
          wW: "@" + Oh
        },
        th = (hh, bh, Bh) => {
          const xh = hh.contains.findIndex((hh => hh.label === bh));
          if (-1 === xh) throw new Error("can not find mode to replace");
          hh.contains.splice(xh, 1, Bh)
        };
      Object.assign(Bh.keywords, Th), Bh.exports.PARAMS_CONTAINS.push(Hh);
      const fh = Bh.contains.find((hh => "attr" === hh.scope)),
        Xh = Object.assign({}, fh, {
          match: bh.concat(Oh, bh.lookahead(/\s*\?:/))
        });
      Bh.exports.PARAMS_CONTAINS.push([Bh.exports.CLASS_REFERENCE, fh, Xh]), Bh.contains = Bh.contains.concat([Hh, Zh, Wh, Xh]), th(Bh, "shebang", hh.SHEBANG()), th(Bh, "use_strict", {
        className: "meta",
        relevance: 10,
        wW: /^\s*['"]use strict['"]/
      });
      return Bh.contains.find((hh => "func.def" === hh.label)).relevance = 0, Object.assign(Bh, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), Bh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);