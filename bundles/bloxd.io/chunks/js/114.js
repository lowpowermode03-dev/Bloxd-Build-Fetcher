export const id = 114;
export const ids = [114];
export const modules = {
  8304: ZZ => {
    function fZ(ZZ) {
      return ZZ instanceof Map ? ZZ.clear = ZZ.delete = ZZ.set = function() {
        throw new Error("map is read-only")
      } : ZZ instanceof Set && (ZZ.add = ZZ.clear = ZZ.delete = function() {
        throw new Error("set is read-only")
      }), Object.freeze(ZZ), Object.getOwnPropertyNames(ZZ).forEach((QZ => {
        const aZ = ZZ[QZ],
          sZ = typeof aZ;
        "object" !== sZ && "function" !== sZ || Object.isFrozen(aZ) || fZ(aZ)
      })), ZZ
    }
    class QZ {
      constructor(ZZ) {
        void 0 === ZZ.data && (ZZ.data = {}), this.data = ZZ.data, this.isMatchIgnored = !1
      }
      ignoreMatch() {
        this.isMatchIgnored = !0
      }
    }

    function aZ(ZZ) {
      return ZZ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
    }

    function sZ(ZZ) {
      const fZ = Object.create(null);
      for (const GZ in ZZ) fZ[GZ] = ZZ[GZ];
      for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
      return aZ.forEach((function(ZZ) {
        for (const QZ in ZZ) fZ[QZ] = ZZ[QZ]
      })), fZ
    }
    const GZ = ZZ => !!ZZ.scope;
    class pZ {
      constructor(ZZ, fZ) {
        this.buffer = "", this.classPrefix = fZ.classPrefix, ZZ.walk(this)
      }
      addText(ZZ) {
        this.buffer += aZ(ZZ)
      }
      openNode(ZZ) {
        if (!GZ(ZZ)) return;
        const fZ = ((ZZ, fZ) => {
          let {
            prefix: QZ
          } = fZ;
          if (ZZ.startsWith("language:")) return ZZ.replace("language:", "language-");
          if (ZZ.includes(".")) {
            const fZ = ZZ.split(".");
            return [`${QZ}${fZ.shift()}`, ...fZ.map(((ZZ, fZ) => `${ZZ}${"_".repeat(fZ+1)}`))].join(" ")
          }
          return `${QZ}${ZZ}`
        })(ZZ.scope, {
          prefix: this.classPrefix
        });
        this.span(fZ)
      }
      closeNode(ZZ) {
        GZ(ZZ) && (this.buffer += "</span>")
      }
      value() {
        return this.buffer
      }
      span(ZZ) {
        this.buffer += `<span class="${ZZ}">`
      }
    }
    const yZ = function() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const fZ = {
        children: []
      };
      return Object.assign(fZ, ZZ), fZ
    };
    class rZ {
      constructor() {
        this.rootNode = yZ(), this.stack = [this.rootNode]
      }
      get top() {
        return this.stack[this.stack.length - 1]
      }
      get root() {
        return this.rootNode
      }
      add(ZZ) {
        this.top.children.push(ZZ)
      }
      openNode(ZZ) {
        const fZ = yZ({
          scope: ZZ
        });
        this.add(fZ), this.stack.push(fZ)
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
      walk(ZZ) {
        return this.constructor._walk(ZZ, this.rootNode)
      }
      static _walk(ZZ, fZ) {
        return "string" === typeof fZ ? ZZ.addText(fZ) : fZ.children && (ZZ.openNode(fZ), fZ.children.forEach((fZ => this._walk(ZZ, fZ))), ZZ.closeNode(fZ)), ZZ
      }
      static _collapse(ZZ) {
        "string" !== typeof ZZ && ZZ.children && (ZZ.children.every((ZZ => "string" === typeof ZZ)) ? ZZ.children = [ZZ.children.join("")] : ZZ.children.forEach((ZZ => {
          rZ._collapse(ZZ)
        })))
      }
    }
    class NZ extends rZ {
      constructor(ZZ) {
        super(), this.options = ZZ
      }
      addText(ZZ) {
        "" !== ZZ && this.add(ZZ)
      }
      startScope(ZZ) {
        this.openNode(ZZ)
      }
      endScope() {
        this.closeNode()
      }
      __addSublanguage(ZZ, fZ) {
        const QZ = ZZ.root;
        fZ && (QZ.scope = `language:${fZ}`), this.add(QZ)
      }
      toHTML() {
        return new pZ(this, this.options).value()
      }
      finalize() {
        return this.closeAllNodes(), !0
      }
    }

    function gZ(ZZ) {
      return ZZ ? "string" === typeof ZZ ? ZZ : ZZ.source : null
    }

    function IZ(ZZ) {
      return vZ("(?=", ZZ, ")")
    }

    function CZ(ZZ) {
      return vZ("(?:", ZZ, ")*")
    }

    function KZ(ZZ) {
      return vZ("(?:", ZZ, ")?")
    }

    function vZ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      return fZ.map((ZZ => gZ(ZZ))).join("")
    }

    function uZ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      const aZ = function(ZZ) {
        const fZ = ZZ[ZZ.length - 1];
        return "object" === typeof fZ && fZ.constructor === Object ? (ZZ.splice(ZZ.length - 1, 1), fZ) : {}
      }(fZ);
      return "(" + (aZ.capture ? "" : "?:") + fZ.map((ZZ => gZ(ZZ))).join("|") + ")"
    }

    function qZ(ZZ) {
      return new RegExp(ZZ.toString() + "|").exec("").length - 1
    }
    const zZ = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;

    function hZ(ZZ, fZ) {
      let {
        joinWith: QZ
      } = fZ, aZ = 0;
      return ZZ.map((ZZ => {
        aZ += 1;
        const fZ = aZ;
        let QZ = gZ(ZZ),
          sZ = "";
        for (; QZ.length > 0;) {
          const ZZ = zZ.exec(QZ);
          if (!ZZ) {
            sZ += QZ;
            break
          }
          sZ += QZ.substring(0, ZZ.index), QZ = QZ.substring(ZZ.index + ZZ[0].length), "\\" === ZZ[0][0] && ZZ[1] ? sZ += "\\" + String(Number(ZZ[1]) + fZ) : (sZ += ZZ[0], "(" === ZZ[0] && aZ++)
        }
        return sZ
      })).map((ZZ => `(${ZZ})`)).join(QZ)
    }
    const oZ = "[a-zA-Z]\\w*",
      nZ = "[a-zA-Z_]\\w*",
      JZ = "\\b\\d+(\\.\\d+)?",
      cZ = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
      bZ = "\\b(0b[01]+)",
      AZ = {
        KC: "\\\\[\\s\\S]",
        relevance: 0
      },
      WZ = {
        scope: "string",
        KC: "'",
        end: "'",
        illegal: "\\n",
        contains: [AZ]
      },
      SZ = {
        scope: "string",
        KC: '"',
        end: '"',
        illegal: "\\n",
        contains: [AZ]
      },
      LZ = function(ZZ, fZ) {
        const QZ = sZ({
          scope: "comment",
          KC: ZZ,
          end: fZ,
          contains: []
        }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {});
        QZ.contains.push({
          scope: "doctag",
          KC: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
          end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
          excludeBegin: !0,
          relevance: 0
        });
        const aZ = uZ("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
        return QZ.contains.push({
          KC: vZ(/[ ]+/, "(", aZ, /[.]?[:]?([.][ ]|[ ])/, "){3}")
        }), QZ
      },
      eZ = LZ("//", "$"),
      MZ = LZ("/\\*", "\\*/"),
      XZ = LZ("#", "$"),
      dZ = {
        scope: "number",
        KC: JZ,
        relevance: 0
      },
      EZ = {
        scope: "number",
        KC: cZ,
        relevance: 0
      },
      tZ = {
        scope: "number",
        KC: bZ,
        relevance: 0
      },
      iZ = {
        scope: "regexp",
        KC: /\/(?=[^/\n]*\/)/,
        end: /\/[gimuy]*/,
        contains: [AZ, {
          KC: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [AZ]
        }]
      },
      HZ = {
        scope: "title",
        KC: oZ,
        relevance: 0
      },
      PZ = {
        scope: "title",
        KC: nZ,
        relevance: 0
      },
      UZ = {
        KC: "\\.\\s*" + nZ,
        relevance: 0
      };
    var kZ = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: WZ,
      BACKSLASH_ESCAPE: AZ,
      BINARY_NUMBER_MODE: tZ,
      BINARY_NUMBER_RE: bZ,
      COMMENT: LZ,
      C_BLOCK_COMMENT_MODE: MZ,
      C_LINE_COMMENT_MODE: eZ,
      C_NUMBER_MODE: EZ,
      C_NUMBER_RE: cZ,
      END_SAME_AS_BEGIN: function(ZZ) {
        return Object.assign(ZZ, {
          "on:begin": (ZZ, fZ) => {
            fZ.data._beginMatch = ZZ[1]
          },
          "on:end": (ZZ, fZ) => {
            fZ.data._beginMatch !== ZZ[1] && fZ.ignoreMatch()
          }
        })
      },
      HASH_COMMENT_MODE: XZ,
      IDENT_RE: oZ,
      MATCH_NOTHING_RE: /\b\B/,
      METHOD_GUARD: UZ,
      NUMBER_MODE: dZ,
      NUMBER_RE: JZ,
      PHRASAL_WORDS_MODE: {
        KC: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
      },
      QUOTE_STRING_MODE: SZ,
      REGEXP_MODE: iZ,
      RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
      SHEBANG: function() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const fZ = /^#![ ]*\//;
        return ZZ.binary && (ZZ.KC = vZ(fZ, /.*\b/, ZZ.binary, /\b.*/)), sZ({
          scope: "meta",
          KC: fZ,
          end: /$/,
          relevance: 0,
          "on:begin": (ZZ, fZ) => {
            0 !== ZZ.index && fZ.ignoreMatch()
          }
        }, ZZ)
      },
      TITLE_MODE: HZ,
      UNDERSCORE_IDENT_RE: nZ,
      UNDERSCORE_TITLE_MODE: PZ
    });

    function VZ(ZZ, fZ) {
      "." === ZZ.input[ZZ.index - 1] && fZ.ignoreMatch()
    }

    function DZ(ZZ, fZ) {
      void 0 !== ZZ.className && (ZZ.scope = ZZ.className, delete ZZ.className)
    }

    function YZ(ZZ, fZ) {
      fZ && ZZ.beginKeywords && (ZZ.KC = "\\b(" + ZZ.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ZZ.__beforeBegin = VZ, ZZ.keywords = ZZ.keywords || ZZ.beginKeywords, delete ZZ.beginKeywords, void 0 === ZZ.relevance && (ZZ.relevance = 0))
    }

    function OZ(ZZ, fZ) {
      Array.isArray(ZZ.illegal) && (ZZ.illegal = uZ(...ZZ.illegal))
    }

    function FZ(ZZ, fZ) {
      if (ZZ.match) {
        if (ZZ.KC || ZZ.end) throw new Error("begin & end are not supported with match");
        ZZ.KC = ZZ.match, delete ZZ.match
      }
    }

    function TZ(ZZ, fZ) {
      void 0 === ZZ.relevance && (ZZ.relevance = 1)
    }
    const RZ = (ZZ, fZ) => {
        if (!ZZ.beforeMatch) return;
        if (ZZ.starts) throw new Error("beforeMatch cannot be used with starts");
        const QZ = Object.assign({}, ZZ);
        Object.keys(ZZ).forEach((fZ => {
          delete ZZ[fZ]
        })), ZZ.keywords = QZ.keywords, ZZ.KC = vZ(QZ.beforeMatch, IZ(QZ.KC)), ZZ.starts = {
          relevance: 0,
          contains: [Object.assign(QZ, {
            endsParent: !0
          })]
        }, ZZ.relevance = 0, delete QZ.beforeMatch
      },
      mZ = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];

    function lZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
      const aZ = Object.create(null);
      return "string" === typeof ZZ ? sZ(QZ, ZZ.split(" ")) : Array.isArray(ZZ) ? sZ(QZ, ZZ) : Object.keys(ZZ).forEach((function(QZ) {
        Object.assign(aZ, lZ(ZZ[QZ], fZ, QZ))
      })), aZ;

      function sZ(ZZ, QZ) {
        fZ && (QZ = QZ.map((ZZ => ZZ.toLowerCase()))), QZ.forEach((function(fZ) {
          const QZ = fZ.split("|");
          aZ[QZ[0]] = [ZZ, xZ(QZ[0], QZ[1])]
        }))
      }
    }

    function xZ(ZZ, fZ) {
      return fZ ? Number(fZ) : function(ZZ) {
        return mZ.includes(ZZ.toLowerCase())
      }(ZZ) ? 0 : 1
    }
    const wZ = {},
      jZ = ZZ => {
        console.error(ZZ)
      },
      BZ = function(ZZ) {
        for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
        console.log(`WARN: ${ZZ}`, ...QZ)
      },
      Zf = (ZZ, fZ) => {
        wZ[`${ZZ}/${fZ}`] || (console.log(`Deprecated as of ${ZZ}. ${fZ}`), wZ[`${ZZ}/${fZ}`] = !0)
      },
      ff = new Error;

    function Qf(ZZ, fZ, QZ) {
      let {
        key: aZ
      } = QZ, sZ = 0;
      const GZ = ZZ[aZ],
        pZ = {},
        yZ = {};
      for (let rZ = 1; rZ <= fZ.length; rZ++) yZ[rZ + sZ] = GZ[rZ], pZ[rZ + sZ] = !0, sZ += qZ(fZ[rZ - 1]);
      ZZ[aZ] = yZ, ZZ[aZ]._emit = pZ, ZZ[aZ]._multi = !0
    }

    function af(ZZ) {
      ! function(ZZ) {
        ZZ.scope && "object" === typeof ZZ.scope && null !== ZZ.scope && (ZZ.beginScope = ZZ.scope, delete ZZ.scope)
      }(ZZ), "string" === typeof ZZ.beginScope && (ZZ.beginScope = {
          _wrap: ZZ.beginScope
        }), "string" === typeof ZZ.endScope && (ZZ.endScope = {
          _wrap: ZZ.endScope
        }),
        function(ZZ) {
          if (Array.isArray(ZZ.KC)) {
            if (ZZ.skip || ZZ.excludeBegin || ZZ.returnBegin) throw jZ("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), ff;
            if ("object" !== typeof ZZ.beginScope || null === ZZ.beginScope) throw jZ("beginScope must be object"), ff;
            Qf(ZZ, ZZ.KC, {
              key: "beginScope"
            }), ZZ.KC = hZ(ZZ.KC, {
              joinWith: ""
            })
          }
        }(ZZ),
        function(ZZ) {
          if (Array.isArray(ZZ.end)) {
            if (ZZ.skip || ZZ.excludeEnd || ZZ.returnEnd) throw jZ("skip, excludeEnd, returnEnd not compatible with endScope: {}"), ff;
            if ("object" !== typeof ZZ.endScope || null === ZZ.endScope) throw jZ("endScope must be object"), ff;
            Qf(ZZ, ZZ.end, {
              key: "endScope"
            }), ZZ.end = hZ(ZZ.end, {
              joinWith: ""
            })
          }
        }(ZZ)
    }

    function sf(ZZ) {
      function fZ(fZ, QZ) {
        return new RegExp(gZ(fZ), "m" + (ZZ.case_insensitive ? "i" : "") + (ZZ.unicodeRegex ? "u" : "") + (QZ ? "g" : ""))
      }
      class QZ {
        constructor() {
          this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
        }
        addRule(ZZ, fZ) {
          fZ.position = this.position++, this.matchIndexes[this.matchAt] = fZ, this.regexes.push([fZ, ZZ]), this.matchAt += qZ(ZZ) + 1
        }
        compile() {
          0 === this.regexes.length && (this.exec = () => null);
          const ZZ = this.regexes.map((ZZ => ZZ[1]));
          this.matcherRe = fZ(hZ(ZZ, {
            joinWith: "|"
          }), !0), this.lastIndex = 0
        }
        exec(ZZ) {
          this.matcherRe.lastIndex = this.lastIndex;
          const fZ = this.matcherRe.exec(ZZ);
          if (!fZ) return null;
          const QZ = fZ.findIndex(((ZZ, fZ) => fZ > 0 && void 0 !== ZZ)),
            aZ = this.matchIndexes[QZ];
          return fZ.splice(0, QZ), Object.assign(fZ, aZ)
        }
      }
      class aZ {
        constructor() {
          this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
        }
        getMatcher(ZZ) {
          if (this.multiRegexes[ZZ]) return this.multiRegexes[ZZ];
          const fZ = new QZ;
          return this.rules.slice(ZZ).forEach((ZZ => {
            let [QZ, aZ] = ZZ;
            return fZ.addRule(QZ, aZ)
          })), fZ.compile(), this.multiRegexes[ZZ] = fZ, fZ
        }
        resumingScanAtSamePosition() {
          return 0 !== this.regexIndex
        }
        considerAll() {
          this.regexIndex = 0
        }
        addRule(ZZ, fZ) {
          this.rules.push([ZZ, fZ]), "KC" === fZ.type && this.count++
        }
        exec(ZZ) {
          const fZ = this.getMatcher(this.regexIndex);
          fZ.lastIndex = this.lastIndex;
          let QZ = fZ.exec(ZZ);
          if (this.resumingScanAtSamePosition())
            if (QZ && QZ.index === this.lastIndex);
            else {
              const fZ = this.getMatcher(0);
              fZ.lastIndex = this.lastIndex + 1, QZ = fZ.exec(ZZ)
            } return QZ && (this.regexIndex += QZ.position + 1, this.regexIndex === this.count && this.considerAll()), QZ
        }
      }
      if (ZZ.compilerExtensions || (ZZ.compilerExtensions = []), ZZ.contains && ZZ.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
      return ZZ.classNameAliases = sZ(ZZ.classNameAliases || {}),
        function QZ(GZ, pZ) {
          const yZ = GZ;
          if (GZ.isCompiled) return yZ;
          [DZ, FZ, af, RZ].forEach((ZZ => ZZ(GZ, pZ))), ZZ.compilerExtensions.forEach((ZZ => ZZ(GZ, pZ))), GZ.__beforeBegin = null, [YZ, OZ, TZ].forEach((ZZ => ZZ(GZ, pZ))), GZ.isCompiled = !0;
          let rZ = null;
          return "object" === typeof GZ.keywords && GZ.keywords.$pattern && (GZ.keywords = Object.assign({}, GZ.keywords), rZ = GZ.keywords.$pattern, delete GZ.keywords.$pattern), rZ = rZ || /\w+/, GZ.keywords && (GZ.keywords = lZ(GZ.keywords, ZZ.case_insensitive)), yZ.keywordPatternRe = fZ(rZ, !0), pZ && (GZ.KC || (GZ.KC = /\B|\b/), yZ.beginRe = fZ(yZ.KC), GZ.end || GZ.endsWithParent || (GZ.end = /\B|\b/), GZ.end && (yZ.endRe = fZ(yZ.end)), yZ.terminatorEnd = gZ(yZ.end) || "", GZ.endsWithParent && pZ.terminatorEnd && (yZ.terminatorEnd += (GZ.end ? "|" : "") + pZ.terminatorEnd)), GZ.illegal && (yZ.illegalRe = fZ(GZ.illegal)), GZ.contains || (GZ.contains = []), GZ.contains = [].concat(...GZ.contains.map((function(ZZ) {
            return function(ZZ) {
              ZZ.variants && !ZZ.cachedVariants && (ZZ.cachedVariants = ZZ.variants.map((function(fZ) {
                return sZ(ZZ, {
                  variants: null
                }, fZ)
              })));
              if (ZZ.cachedVariants) return ZZ.cachedVariants;
              if (Gf(ZZ)) return sZ(ZZ, {
                starts: ZZ.starts ? sZ(ZZ.starts) : null
              });
              if (Object.isFrozen(ZZ)) return sZ(ZZ);
              return ZZ
            }("self" === ZZ ? GZ : ZZ)
          }))), GZ.contains.forEach((function(ZZ) {
            QZ(ZZ, yZ)
          })), GZ.starts && QZ(GZ.starts, pZ), yZ.matcher = function(ZZ) {
            const fZ = new aZ;
            return ZZ.contains.forEach((ZZ => fZ.addRule(ZZ.KC, {
              rule: ZZ,
              type: "KC"
            }))), ZZ.terminatorEnd && fZ.addRule(ZZ.terminatorEnd, {
              type: "end"
            }), ZZ.illegal && fZ.addRule(ZZ.illegal, {
              type: "illegal"
            }), fZ
          }(yZ), yZ
        }(ZZ)
    }

    function Gf(ZZ) {
      return !!ZZ && (ZZ.endsWithParent || Gf(ZZ.starts))
    }
    class pf extends Error {
      constructor(ZZ, fZ) {
        super(ZZ), this.name = "HTMLInjectionError", this.html = fZ
      }
    }
    const yf = aZ,
      rf = sZ,
      Nf = Symbol("nomatch"),
      gf = function(ZZ) {
        const aZ = Object.create(null),
          sZ = Object.create(null),
          GZ = [];
        let pZ = !0;
        const yZ = "Could not find the language '{}', did you forget to load/include a language module?",
          rZ = {
            disableAutodetect: !0,
            name: "Plain text",
            contains: []
          };
        let gZ = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: NZ
        };

        function qZ(ZZ) {
          return gZ.noHighlightRe.test(ZZ)
        }

        function zZ(ZZ, fZ, QZ) {
          let aZ = "",
            sZ = "";
          "object" === typeof fZ ? (aZ = ZZ, QZ = fZ.ignoreIllegals, sZ = fZ.language) : (Zf("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Zf("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sZ = ZZ, aZ = fZ), void 0 === QZ && (QZ = !0);
          const GZ = {
            code: aZ,
            language: sZ
          };
          SZ("before:highlight", GZ);
          const pZ = GZ.result ? GZ.result : hZ(GZ.language, GZ.code, QZ);
          return pZ.code = GZ.code, SZ("after:highlight", pZ), pZ
        }

        function hZ(ZZ, fZ, sZ, GZ) {
          const rZ = Object.create(null);

          function NZ() {
            if (!SZ.keywords) return void eZ.addText(MZ);
            let ZZ = 0;
            SZ.keywordPatternRe.lastIndex = 0;
            let fZ = SZ.keywordPatternRe.exec(MZ),
              QZ = "";
            for (; fZ;) {
              QZ += MZ.substring(ZZ, fZ.index);
              const sZ = cZ.case_insensitive ? fZ[0].toLowerCase() : fZ[0],
                GZ = (aZ = sZ, SZ.keywords[aZ]);
              if (GZ) {
                const [ZZ, aZ] = GZ;
                if (eZ.addText(QZ), QZ = "", rZ[sZ] = (rZ[sZ] || 0) + 1, rZ[sZ] <= 7 && (XZ += aZ), ZZ.startsWith("_")) QZ += fZ[0];
                else {
                  const QZ = cZ.classNameAliases[ZZ] || ZZ;
                  CZ(fZ[0], QZ)
                }
              } else QZ += fZ[0];
              ZZ = SZ.keywordPatternRe.lastIndex, fZ = SZ.keywordPatternRe.exec(MZ)
            }
            var aZ;
            QZ += MZ.substring(ZZ), eZ.addText(QZ)
          }

          function IZ() {
            null != SZ.subLanguage ? function() {
              if ("" === MZ) return;
              let ZZ = null;
              if ("string" === typeof SZ.subLanguage) {
                if (!aZ[SZ.subLanguage]) return void eZ.addText(MZ);
                ZZ = hZ(SZ.subLanguage, MZ, !0, LZ[SZ.subLanguage]), LZ[SZ.subLanguage] = ZZ._top
              } else ZZ = oZ(MZ, SZ.subLanguage.length ? SZ.subLanguage : null);
              SZ.relevance > 0 && (XZ += ZZ.relevance), eZ.__addSublanguage(ZZ._emitter, ZZ.language)
            }() : NZ(), MZ = ""
          }

          function CZ(ZZ, fZ) {
            "" !== ZZ && (eZ.startScope(fZ), eZ.addText(ZZ), eZ.endScope())
          }

          function KZ(ZZ, fZ) {
            let QZ = 1;
            const aZ = fZ.length - 1;
            for (; QZ <= aZ;) {
              if (!ZZ._emit[QZ]) {
                QZ++;
                continue
              }
              const aZ = cZ.classNameAliases[ZZ[QZ]] || ZZ[QZ],
                sZ = fZ[QZ];
              aZ ? CZ(sZ, aZ) : (MZ = sZ, NZ(), MZ = ""), QZ++
            }
          }

          function vZ(ZZ, fZ) {
            return ZZ.scope && "string" === typeof ZZ.scope && eZ.openNode(cZ.classNameAliases[ZZ.scope] || ZZ.scope), ZZ.beginScope && (ZZ.beginScope._wrap ? (CZ(MZ, cZ.classNameAliases[ZZ.beginScope._wrap] || ZZ.beginScope._wrap), MZ = "") : ZZ.beginScope._multi && (KZ(ZZ.beginScope, fZ), MZ = "")), SZ = Object.create(ZZ, {
              parent: {
                value: SZ
              }
            }), SZ
          }

          function uZ(ZZ, fZ, aZ) {
            let sZ = function(ZZ, fZ) {
              const QZ = ZZ && ZZ.exec(fZ);
              return QZ && 0 === QZ.index
            }(ZZ.endRe, aZ);
            if (sZ) {
              if (ZZ["on:end"]) {
                const aZ = new QZ(ZZ);
                ZZ["on:end"](fZ, aZ), aZ.isMatchIgnored && (sZ = !1)
              }
              if (sZ) {
                for (; ZZ.endsParent && ZZ.parent;) ZZ = ZZ.parent;
                return ZZ
              }
            }
            if (ZZ.endsWithParent) return uZ(ZZ.parent, fZ, aZ)
          }

          function qZ(ZZ) {
            return 0 === SZ.matcher.regexIndex ? (MZ += ZZ[0], 1) : (tZ = !0, 0)
          }

          function zZ(ZZ) {
            const QZ = ZZ[0],
              aZ = fZ.substring(ZZ.index),
              sZ = uZ(SZ, ZZ, aZ);
            if (!sZ) return Nf;
            const GZ = SZ;
            SZ.endScope && SZ.endScope._wrap ? (IZ(), CZ(QZ, SZ.endScope._wrap)) : SZ.endScope && SZ.endScope._multi ? (IZ(), KZ(SZ.endScope, ZZ)) : GZ.skip ? MZ += QZ : (GZ.returnEnd || GZ.excludeEnd || (MZ += QZ), IZ(), GZ.excludeEnd && (MZ = QZ));
            do {
              SZ.scope && eZ.closeNode(), SZ.skip || SZ.subLanguage || (XZ += SZ.relevance), SZ = SZ.parent
            } while (SZ !== sZ.parent);
            return sZ.starts && vZ(sZ.starts, ZZ), GZ.returnEnd ? 0 : QZ.length
          }
          let nZ = {};

          function JZ(aZ, GZ) {
            const yZ = GZ && GZ[0];
            if (MZ += aZ, null == yZ) return IZ(), 0;
            if ("KC" === nZ.type && "end" === GZ.type && nZ.index === GZ.index && "" === yZ) {
              if (MZ += fZ.slice(GZ.index, GZ.index + 1), !pZ) {
                const fZ = new Error(`0 width match regex (${ZZ})`);
                throw fZ.languageName = ZZ, fZ.badRule = nZ.rule, fZ
              }
              return 1
            }
            if (nZ = GZ, "KC" === GZ.type) return function(ZZ) {
              const fZ = ZZ[0],
                aZ = ZZ.rule,
                sZ = new QZ(aZ),
                GZ = [aZ.__beforeBegin, aZ["on:begin"]];
              for (const QZ of GZ)
                if (QZ && (QZ(ZZ, sZ), sZ.isMatchIgnored)) return qZ(fZ);
              return aZ.skip ? MZ += fZ : (aZ.excludeBegin && (MZ += fZ), IZ(), aZ.returnBegin || aZ.excludeBegin || (MZ = fZ)), vZ(aZ, ZZ), aZ.returnBegin ? 0 : fZ.length
            }(GZ);
            if ("illegal" === GZ.type && !sZ) {
              const ZZ = new Error('Illegal lexeme "' + yZ + '" for mode "' + (SZ.scope || "<unnamed>") + '"');
              throw ZZ.mode = SZ, ZZ
            }
            if ("end" === GZ.type) {
              const ZZ = zZ(GZ);
              if (ZZ !== Nf) return ZZ
            }
            if ("illegal" === GZ.type && "" === yZ) return MZ += "\n", 1;
            if (EZ > 1e5 && EZ > 3 * GZ.index) {
              throw new Error("potential infinite loop, way more iterations than matches")
            }
            return MZ += yZ, yZ.length
          }
          const cZ = bZ(ZZ);
          if (!cZ) throw jZ(yZ.replace("{}", ZZ)), new Error('Unknown language: "' + ZZ + '"');
          const AZ = sf(cZ);
          let WZ = "",
            SZ = GZ || AZ;
          const LZ = {},
            eZ = new gZ.__emitter(gZ);
          ! function() {
            const ZZ = [];
            for (let fZ = SZ; fZ !== cZ; fZ = fZ.parent) fZ.scope && ZZ.unshift(fZ.scope);
            ZZ.forEach((ZZ => eZ.openNode(ZZ)))
          }();
          let MZ = "",
            XZ = 0,
            dZ = 0,
            EZ = 0,
            tZ = !1;
          try {
            if (cZ.__emitTokens) cZ.__emitTokens(fZ, eZ);
            else {
              for (SZ.matcher.considerAll();;) {
                EZ++, tZ ? tZ = !1 : SZ.matcher.considerAll(), SZ.matcher.lastIndex = dZ;
                const ZZ = SZ.matcher.exec(fZ);
                if (!ZZ) break;
                const QZ = JZ(fZ.substring(dZ, ZZ.index), ZZ);
                dZ = ZZ.index + QZ
              }
              JZ(fZ.substring(dZ))
            }
            return eZ.finalize(), WZ = eZ.toHTML(), {
              language: ZZ,
              value: WZ,
              relevance: XZ,
              illegal: !1,
              _emitter: eZ,
              _top: SZ
            }
          } catch (iZ) {
            if (iZ.message && iZ.message.includes("Illegal")) return {
              language: ZZ,
              value: yf(fZ),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: iZ.message,
                index: dZ,
                context: fZ.slice(dZ - 100, dZ + 100),
                mode: iZ.mode,
                resultSoFar: WZ
              },
              _emitter: eZ
            };
            if (pZ) return {
              language: ZZ,
              value: yf(fZ),
              illegal: !1,
              relevance: 0,
              errorRaised: iZ,
              _emitter: eZ,
              _top: SZ
            };
            throw iZ
          }
        }

        function oZ(ZZ, fZ) {
          fZ = fZ || gZ.languages || Object.keys(aZ);
          const QZ = function(ZZ) {
              const fZ = {
                value: yf(ZZ),
                illegal: !1,
                relevance: 0,
                _top: rZ,
                _emitter: new gZ.__emitter(gZ)
              };
              return fZ._emitter.addText(ZZ), fZ
            }(ZZ),
            sZ = fZ.filter(bZ).filter(WZ).map((fZ => hZ(fZ, ZZ, !1)));
          sZ.unshift(QZ);
          const GZ = sZ.sort(((ZZ, fZ) => {
              if (ZZ.relevance !== fZ.relevance) return fZ.relevance - ZZ.relevance;
              if (ZZ.language && fZ.language) {
                if (bZ(ZZ.language).supersetOf === fZ.language) return 1;
                if (bZ(fZ.language).supersetOf === ZZ.language) return -1
              }
              return 0
            })),
            [pZ, yZ] = GZ,
            NZ = pZ;
          return NZ.secondBest = yZ, NZ
        }

        function nZ(ZZ) {
          let fZ = null;
          const QZ = function(ZZ) {
            let fZ = ZZ.className + " ";
            fZ += ZZ.parentNode ? ZZ.parentNode.className : "";
            const QZ = gZ.languageDetectRe.exec(fZ);
            if (QZ) {
              const fZ = bZ(QZ[1]);
              return fZ || (BZ(yZ.replace("{}", QZ[1])), BZ("Falling back to no-highlight mode for this block.", ZZ)), fZ ? QZ[1] : "no-highlight"
            }
            return fZ.split(/\s+/).find((ZZ => qZ(ZZ) || bZ(ZZ)))
          }(ZZ);
          if (qZ(QZ)) return;
          if (SZ("before:highlightElement", {
              el: ZZ,
              language: QZ
            }), ZZ.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", ZZ);
          if (ZZ.children.length > 0 && (gZ.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(ZZ)), gZ.throwUnescapedHTML)) {
            throw new pf("One of your code blocks includes unescaped HTML.", ZZ.innerHTML)
          }
          fZ = ZZ;
          const aZ = fZ.textContent,
            GZ = QZ ? zZ(aZ, {
              language: QZ,
              ignoreIllegals: !0
            }) : oZ(aZ);
          ZZ.innerHTML = GZ.value, ZZ.dataset.highlighted = "yes",
            function(ZZ, fZ, QZ) {
              const aZ = fZ && sZ[fZ] || QZ;
              ZZ.classList.add("hljs"), ZZ.classList.add(`language-${aZ}`)
            }(ZZ, QZ, GZ.language), ZZ.result = {
              language: GZ.language,
              re: GZ.relevance,
              relevance: GZ.relevance
            }, GZ.secondBest && (ZZ.secondBest = {
              language: GZ.secondBest.language,
              relevance: GZ.secondBest.relevance
            }), SZ("after:highlightElement", {
              el: ZZ,
              result: GZ,
              text: aZ
            })
        }
        let JZ = !1;

        function cZ() {
          if ("loading" === document.readyState) return JZ || window.addEventListener("DOMContentLoaded", (function() {
            cZ()
          }), !1), void(JZ = !0);
          document.querySelectorAll(gZ.cssSelector).forEach(nZ)
        }

        function bZ(ZZ) {
          return ZZ = (ZZ || "").toLowerCase(), aZ[ZZ] || aZ[sZ[ZZ]]
        }

        function AZ(ZZ, fZ) {
          let {
            languageName: QZ
          } = fZ;
          "string" === typeof ZZ && (ZZ = [ZZ]), ZZ.forEach((ZZ => {
            sZ[ZZ.toLowerCase()] = QZ
          }))
        }

        function WZ(ZZ) {
          const fZ = bZ(ZZ);
          return fZ && !fZ.disableAutodetect
        }

        function SZ(ZZ, fZ) {
          const QZ = ZZ;
          GZ.forEach((function(ZZ) {
            ZZ[QZ] && ZZ[QZ](fZ)
          }))
        }
        Object.assign(ZZ, {
          highlight: zZ,
          highlightAuto: oZ,
          highlightAll: cZ,
          highlightElement: nZ,
          highlightBlock: function(ZZ) {
            return Zf("10.7.0", "highlightBlock will be removed entirely in v12.0"), Zf("10.7.0", "Please use highlightElement now."), nZ(ZZ)
          },
          configure: function(ZZ) {
            gZ = rf(gZ, ZZ)
          },
          initHighlighting: () => {
            cZ(), Zf("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
          },
          initHighlightingOnLoad: function() {
            cZ(), Zf("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
          },
          registerLanguage: function(fZ, QZ) {
            let sZ = null;
            try {
              sZ = QZ(ZZ)
            } catch (GZ) {
              if (jZ("Language definition for '{}' could not be registered.".replace("{}", fZ)), !pZ) throw GZ;
              jZ(GZ), sZ = rZ
            }
            sZ.name || (sZ.name = fZ), aZ[fZ] = sZ, sZ.rawDefinition = QZ.bind(null, ZZ), sZ.aliases && AZ(sZ.aliases, {
              languageName: fZ
            })
          },
          unregisterLanguage: function(ZZ) {
            delete aZ[ZZ];
            for (const fZ of Object.keys(sZ)) sZ[fZ] === ZZ && delete sZ[fZ]
          },
          listLanguages: function() {
            return Object.keys(aZ)
          },
          getLanguage: bZ,
          registerAliases: AZ,
          autoDetection: WZ,
          inherit: rf,
          addPlugin: function(ZZ) {
            ! function(ZZ) {
              ZZ["before:highlightBlock"] && !ZZ["before:highlightElement"] && (ZZ["before:highlightElement"] = fZ => {
                ZZ["before:highlightBlock"](Object.assign({
                  block: fZ.el
                }, fZ))
              }), ZZ["after:highlightBlock"] && !ZZ["after:highlightElement"] && (ZZ["after:highlightElement"] = fZ => {
                ZZ["after:highlightBlock"](Object.assign({
                  block: fZ.el
                }, fZ))
              })
            }(ZZ), GZ.push(ZZ)
          },
          removePlugin: function(ZZ) {
            const fZ = GZ.indexOf(ZZ); - 1 !== fZ && GZ.splice(fZ, 1)
          }
        }), ZZ.debugMode = function() {
          pZ = !1
        }, ZZ.safeMode = function() {
          pZ = !0
        }, ZZ.versionString = "11.11.1", ZZ.regex = {
          concat: vZ,
          lookahead: IZ,
          either: uZ,
          optional: KZ,
          anyNumberOfTimes: CZ
        };
        for (const QZ in kZ) "object" === typeof kZ[QZ] && fZ(kZ[QZ]);
        return Object.assign(ZZ, kZ), ZZ
      },
      If = gf({});
    If.newInstance = () => gf({}), ZZ.exports = If, If.HighlightJS = If, If.default = If
  },
  8299: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = QZ(8304)
  },
  8308: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ
    });
    const aZ = "[A-Za-z$_][0-9A-Za-z$_]*",
      sZ = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      GZ = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pZ = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      yZ = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rZ = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      NZ = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      gZ = [].concat(rZ, pZ, yZ);

    function IZ(ZZ) {
      const fZ = ZZ.regex,
        QZ = aZ,
        IZ = "<>",
        CZ = "</>",
        KZ = {
          KC: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ZZ, fZ) => {
            const QZ = ZZ[0].length + ZZ.index,
              aZ = ZZ.input[QZ];
            if ("<" === aZ || "," === aZ) return void fZ.ignoreMatch();
            let sZ;
            ">" === aZ && (((ZZ, fZ) => {
              let {
                after: QZ
              } = fZ;
              const aZ = "</" + ZZ[0].slice(1);
              return -1 !== ZZ.input.indexOf(aZ, QZ)
            })(ZZ, {
              after: QZ
            }) || fZ.ignoreMatch());
            const GZ = ZZ.input.substring(QZ);
            ((sZ = GZ.match(/^\s*=/)) || (sZ = GZ.match(/^\s+extends\s+/)) && 0 === sZ.index) && fZ.ignoreMatch()
          }
        },
        vZ = {
          $pattern: aZ,
          keyword: sZ,
          literal: GZ,
          built_in: gZ,
          "variable.language": NZ
        },
        uZ = "[0-9](_?[0-9])*",
        qZ = `\\.(${uZ})`,
        zZ = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        hZ = {
          className: "number",
          variants: [{
            KC: `(\\b(${zZ})((${qZ})|\\.)?|(${qZ}))[eE][+-]?(${uZ})\\b`
          }, {
            KC: `\\b(${zZ})\\b((${qZ})\\b|\\.)?|(${qZ})\\b`
          }, {
            KC: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            KC: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            KC: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            KC: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            KC: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        oZ = {
          className: "subst",
          KC: "\\$\\{",
          end: "\\}",
          keywords: vZ,
          contains: []
        },
        nZ = {
          KC: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "xml"
          }
        },
        JZ = {
          KC: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "css"
          }
        },
        cZ = {
          KC: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "graphql"
          }
        },
        bZ = {
          className: "string",
          KC: "`",
          end: "`",
          contains: [ZZ.BACKSLASH_ESCAPE, oZ]
        },
        AZ = {
          className: "comment",
          variants: [ZZ.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              KC: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                KC: "@[A-Za-z]+"
              }, {
                className: "type",
                KC: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                KC: QZ + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                KC: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ZZ.C_BLOCK_COMMENT_MODE, ZZ.C_LINE_COMMENT_MODE]
        },
        WZ = [ZZ.APOS_STRING_MODE, ZZ.QUOTE_STRING_MODE, nZ, JZ, cZ, bZ, {
          match: /\$\d+/
        }, hZ];
      oZ.contains = WZ.concat({
        KC: /\{/,
        end: /\}/,
        keywords: vZ,
        contains: ["self"].concat(WZ)
      });
      const SZ = [].concat(AZ, oZ.contains),
        LZ = SZ.concat([{
          KC: /(\s*)\(/,
          end: /\)/,
          keywords: vZ,
          contains: ["self"].concat(SZ)
        }]),
        eZ = {
          className: "params",
          KC: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: vZ,
          contains: LZ
        },
        MZ = {
          variants: [{
            match: [/class/, /\s+/, QZ, /\s+/, /extends/, /\s+/, fZ.concat(QZ, "(", fZ.concat(/\./, QZ), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, QZ],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        XZ = {
          relevance: 0,
          match: fZ.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pZ, ...yZ]
          }
        },
        dZ = {
          variants: [{
            match: [/function/, /\s+/, QZ, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [eZ],
          illegal: /%/
        };
      const EZ = {
        match: fZ.concat(/\b/, (tZ = [...rZ, "super", "import"].map((ZZ => `${ZZ}\\s*\\(`)), fZ.concat("(?!", tZ.join("|"), ")")), QZ, fZ.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var tZ;
      const iZ = {
          KC: fZ.concat(/\./, fZ.lookahead(fZ.concat(QZ, /(?![0-9A-Za-z$_(])/))),
          end: QZ,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        HZ = {
          match: [/get|set/, /\s+/, QZ, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            KC: /\(\)/
          }, eZ]
        },
        PZ = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ZZ.UNDERSCORE_IDENT_RE + ")\\s*=>",
        UZ = {
          match: [/const|var|let/, /\s+/, QZ, /\s*/, /=\s*/, /(async\s*)?/, fZ.lookahead(PZ)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [eZ]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: vZ,
        exports: {
          PARAMS_CONTAINS: LZ,
          CLASS_REFERENCE: XZ
        },
        illegal: /#(?![$_A-z])/,
        contains: [ZZ.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          KC: /^\s*['"]use (strict|asm)['"]/
        }, ZZ.APOS_STRING_MODE, ZZ.QUOTE_STRING_MODE, nZ, JZ, cZ, bZ, AZ, {
          match: /\$\d+/
        }, hZ, XZ, {
          scope: "attr",
          match: QZ + fZ.lookahead(":"),
          relevance: 0
        }, UZ, {
          KC: "(" + ZZ.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [AZ, ZZ.REGEXP_MODE, {
            className: "function",
            KC: PZ,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                KC: ZZ.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                KC: /\(\s*\)/,
                skip: !0
              }, {
                KC: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: vZ,
                contains: LZ
              }]
            }]
          }, {
            KC: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              KC: IZ,
              end: CZ
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              KC: KZ.KC,
              "on:begin": KZ.isTrulyOpeningTag,
              end: KZ.end
            }],
            subLanguage: "xml",
            contains: [{
              KC: KZ.KC,
              end: KZ.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, dZ, {
          beginKeywords: "while if switch catch for"
        }, {
          KC: "\\b(?!function)" + ZZ.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [eZ, ZZ.inherit(ZZ.TITLE_MODE, {
            KC: QZ,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, iZ, {
          match: "\\$" + QZ,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [eZ]
        }, EZ, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, MZ, HZ, {
          match: /\$[(.]/
        }]
      }
    }
  },
  8310: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    const aZ = "[A-Za-z$_][0-9A-Za-z$_]*",
      sZ = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugger", "async", "await", "static", "import", "from", "export", "extends", "using"],
      GZ = ["true", "false", "null", "undefined", "NaN", "Infinity"],
      pZ = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigUint64Array", "Set", "Map", "WeakSet", "WeakMap", "ArrayBuffer", "SharedArrayBuffer", "Atomics", "DataView", "JSON", "Promise", "Generator", "GeneratorFunction", "AsyncFunction", "Reflect", "Proxy", "Intl", "WebAssembly"],
      yZ = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
      rZ = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
      NZ = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
      gZ = [].concat(rZ, pZ, yZ);

    function IZ(ZZ) {
      const fZ = ZZ.regex,
        QZ = aZ,
        IZ = "<>",
        CZ = "</>",
        KZ = {
          KC: /<[A-Za-z0-9\\._:-]+/,
          end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
          isTrulyOpeningTag: (ZZ, fZ) => {
            const QZ = ZZ[0].length + ZZ.index,
              aZ = ZZ.input[QZ];
            if ("<" === aZ || "," === aZ) return void fZ.ignoreMatch();
            let sZ;
            ">" === aZ && (((ZZ, fZ) => {
              let {
                after: QZ
              } = fZ;
              const aZ = "</" + ZZ[0].slice(1);
              return -1 !== ZZ.input.indexOf(aZ, QZ)
            })(ZZ, {
              after: QZ
            }) || fZ.ignoreMatch());
            const GZ = ZZ.input.substring(QZ);
            ((sZ = GZ.match(/^\s*=/)) || (sZ = GZ.match(/^\s+extends\s+/)) && 0 === sZ.index) && fZ.ignoreMatch()
          }
        },
        vZ = {
          $pattern: aZ,
          keyword: sZ,
          literal: GZ,
          built_in: gZ,
          "variable.language": NZ
        },
        uZ = "[0-9](_?[0-9])*",
        qZ = `\\.(${uZ})`,
        zZ = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
        hZ = {
          className: "number",
          variants: [{
            KC: `(\\b(${zZ})((${qZ})|\\.)?|(${qZ}))[eE][+-]?(${uZ})\\b`
          }, {
            KC: `\\b(${zZ})\\b((${qZ})\\b|\\.)?|(${qZ})\\b`
          }, {
            KC: "\\b(0|[1-9](_?[0-9])*)n\\b"
          }, {
            KC: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
          }, {
            KC: "\\b0[bB][0-1](_?[0-1])*n?\\b"
          }, {
            KC: "\\b0[oO][0-7](_?[0-7])*n?\\b"
          }, {
            KC: "\\b0[0-7]+n?\\b"
          }],
          relevance: 0
        },
        oZ = {
          className: "subst",
          KC: "\\$\\{",
          end: "\\}",
          keywords: vZ,
          contains: []
        },
        nZ = {
          KC: ".?html`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "xml"
          }
        },
        JZ = {
          KC: ".?css`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "css"
          }
        },
        cZ = {
          KC: ".?gql`",
          end: "",
          starts: {
            end: "`",
            returnEnd: !1,
            contains: [ZZ.BACKSLASH_ESCAPE, oZ],
            subLanguage: "graphql"
          }
        },
        bZ = {
          className: "string",
          KC: "`",
          end: "`",
          contains: [ZZ.BACKSLASH_ESCAPE, oZ]
        },
        AZ = {
          className: "comment",
          variants: [ZZ.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [{
              KC: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [{
                className: "doctag",
                KC: "@[A-Za-z]+"
              }, {
                className: "type",
                KC: "\\{",
                end: "\\}",
                excludeEnd: !0,
                excludeBegin: !0,
                relevance: 0
              }, {
                className: "variable",
                KC: QZ + "(?=\\s*(-)|$)",
                endsParent: !0,
                relevance: 0
              }, {
                KC: /(?=[^\n])\s/,
                relevance: 0
              }]
            }]
          }), ZZ.C_BLOCK_COMMENT_MODE, ZZ.C_LINE_COMMENT_MODE]
        },
        WZ = [ZZ.APOS_STRING_MODE, ZZ.QUOTE_STRING_MODE, nZ, JZ, cZ, bZ, {
          match: /\$\d+/
        }, hZ];
      oZ.contains = WZ.concat({
        KC: /\{/,
        end: /\}/,
        keywords: vZ,
        contains: ["self"].concat(WZ)
      });
      const SZ = [].concat(AZ, oZ.contains),
        LZ = SZ.concat([{
          KC: /(\s*)\(/,
          end: /\)/,
          keywords: vZ,
          contains: ["self"].concat(SZ)
        }]),
        eZ = {
          className: "params",
          KC: /(\s*)\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: vZ,
          contains: LZ
        },
        MZ = {
          variants: [{
            match: [/class/, /\s+/, QZ, /\s+/, /extends/, /\s+/, fZ.concat(QZ, "(", fZ.concat(/\./, QZ), ")*")],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited"
            }
          }, {
            match: [/class/, /\s+/, QZ],
            scope: {
              1: "keyword",
              3: "title.class"
            }
          }]
        },
        XZ = {
          relevance: 0,
          match: fZ.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
          className: "title.class",
          keywords: {
            _: [...pZ, ...yZ]
          }
        },
        dZ = {
          variants: [{
            match: [/function/, /\s+/, QZ, /(?=\s*\()/]
          }, {
            match: [/function/, /\s*(?=\()/]
          }],
          className: {
            1: "keyword",
            3: "title.function"
          },
          label: "func.def",
          contains: [eZ],
          illegal: /%/
        };
      const EZ = {
        match: fZ.concat(/\b/, (tZ = [...rZ, "super", "import"].map((ZZ => `${ZZ}\\s*\\(`)), fZ.concat("(?!", tZ.join("|"), ")")), QZ, fZ.lookahead(/\s*\(/)),
        className: "title.function",
        relevance: 0
      };
      var tZ;
      const iZ = {
          KC: fZ.concat(/\./, fZ.lookahead(fZ.concat(QZ, /(?![0-9A-Za-z$_(])/))),
          end: QZ,
          excludeBegin: !0,
          keywords: "prototype",
          className: "property",
          relevance: 0
        },
        HZ = {
          match: [/get|set/, /\s+/, QZ, /(?=\()/],
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [{
            KC: /\(\)/
          }, eZ]
        },
        PZ = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ZZ.UNDERSCORE_IDENT_RE + ")\\s*=>",
        UZ = {
          match: [/const|var|let/, /\s+/, QZ, /\s*/, /=\s*/, /(async\s*)?/, fZ.lookahead(PZ)],
          keywords: "async",
          className: {
            1: "keyword",
            3: "title.function"
          },
          contains: [eZ]
        };
      return {
        name: "JavaScript",
        aliases: ["js", "jsx", "mjs", "cjs"],
        keywords: vZ,
        exports: {
          PARAMS_CONTAINS: LZ,
          CLASS_REFERENCE: XZ
        },
        illegal: /#(?![$_A-z])/,
        contains: [ZZ.SHEBANG({
          label: "shebang",
          binary: "node",
          relevance: 5
        }), {
          label: "use_strict",
          className: "meta",
          relevance: 10,
          KC: /^\s*['"]use (strict|asm)['"]/
        }, ZZ.APOS_STRING_MODE, ZZ.QUOTE_STRING_MODE, nZ, JZ, cZ, bZ, AZ, {
          match: /\$\d+/
        }, hZ, XZ, {
          scope: "attr",
          match: QZ + fZ.lookahead(":"),
          relevance: 0
        }, UZ, {
          KC: "(" + ZZ.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [AZ, ZZ.REGEXP_MODE, {
            className: "function",
            KC: PZ,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [{
              className: "params",
              variants: [{
                KC: ZZ.UNDERSCORE_IDENT_RE,
                relevance: 0
              }, {
                className: null,
                KC: /\(\s*\)/,
                skip: !0
              }, {
                KC: /(\s*)\(/,
                end: /\)/,
                excludeBegin: !0,
                excludeEnd: !0,
                keywords: vZ,
                contains: LZ
              }]
            }]
          }, {
            KC: /,/,
            relevance: 0
          }, {
            match: /\s+/,
            relevance: 0
          }, {
            variants: [{
              KC: IZ,
              end: CZ
            }, {
              match: /<[A-Za-z0-9\\._:-]+\s*\/>/
            }, {
              KC: KZ.KC,
              "on:begin": KZ.isTrulyOpeningTag,
              end: KZ.end
            }],
            subLanguage: "xml",
            contains: [{
              KC: KZ.KC,
              end: KZ.end,
              skip: !0,
              contains: ["self"]
            }]
          }]
        }, dZ, {
          beginKeywords: "while if switch catch for"
        }, {
          KC: "\\b(?!function)" + ZZ.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [eZ, ZZ.inherit(ZZ.TITLE_MODE, {
            KC: QZ,
            className: "title.function"
          })]
        }, {
          match: /\.\.\./,
          relevance: 0
        }, iZ, {
          match: "\\$" + QZ,
          relevance: 0
        }, {
          match: [/\bconstructor(?=\s*\()/],
          className: {
            1: "title.function"
          },
          contains: [eZ]
        }, EZ, {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant"
        }, MZ, HZ, {
          match: /\$[(.]/
        }]
      }
    }

    function CZ(ZZ) {
      const fZ = ZZ.regex,
        QZ = IZ(ZZ),
        pZ = aZ,
        yZ = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
        rZ = {
          KC: [/namespace/, /\s+/, ZZ.IDENT_RE],
          beginScope: {
            1: "keyword",
            3: "title.class"
          }
        },
        CZ = {
          beginKeywords: "interface",
          end: /\{/,
          excludeEnd: !0,
          keywords: {
            keyword: "interface extends",
            built_in: yZ
          },
          contains: [QZ.exports.CLASS_REFERENCE]
        },
        KZ = {
          $pattern: aZ,
          keyword: sZ.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
          literal: GZ,
          built_in: gZ.concat(yZ),
          "variable.language": NZ
        },
        vZ = {
          className: "meta",
          KC: "@" + pZ
        },
        uZ = (ZZ, fZ, QZ) => {
          const aZ = ZZ.contains.findIndex((ZZ => ZZ.label === fZ));
          if (-1 === aZ) throw new Error("can not find mode to replace");
          ZZ.contains.splice(aZ, 1, QZ)
        };
      Object.assign(QZ.keywords, KZ), QZ.exports.PARAMS_CONTAINS.push(vZ);
      const qZ = QZ.contains.find((ZZ => "attr" === ZZ.scope)),
        zZ = Object.assign({}, qZ, {
          match: fZ.concat(pZ, fZ.lookahead(/\s*\?:/))
        });
      QZ.exports.PARAMS_CONTAINS.push([QZ.exports.CLASS_REFERENCE, qZ, zZ]), QZ.contains = QZ.contains.concat([vZ, rZ, CZ, zZ]), uZ(QZ, "shebang", ZZ.SHEBANG()), uZ(QZ, "use_strict", {
        className: "meta",
        relevance: 10,
        KC: /^\s*['"]use strict['"]/
      });
      return QZ.contains.find((ZZ => "func.def" === ZZ.label)).relevance = 0, Object.assign(QZ, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"]
      }), QZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);