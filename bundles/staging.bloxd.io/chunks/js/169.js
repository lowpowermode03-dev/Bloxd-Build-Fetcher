export const id = 169;
export const ids = [169];
export const modules = {
    10110: (hh, bh, Bh) => {
      Bh.d(bh, {
        A: () => th,
        C: () => Jh,
        e: () => gh,
        h: () => Rh,
        k: () => Wh,
        n: () => Lh,
        r: () => ch,
        t: () => Xh,
        u: () => oh,
        x: () => Zh
      });
      var xh = Bh(10073),
        Vh = Bh(10112);
      const kh = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        Oh = new Set(["giveItem", "applyEffect"]);

      function vh(hh) {
        return hh.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Zh(hh, bh) {
        const Bh = [];
        let xh = 0,
          Vh = null,
          kh = bh;
        for (let Oh = bh; Oh < hh.length; Oh++) {
          const bh = hh[Oh];
          if (null !== Vh) "\\" === bh ? Oh++ : bh === Vh && (Vh = null);
          else if ('"' === bh || "'" === bh || "`" === bh) Vh = bh;
          else if ("([{".includes(bh)) xh++;
          else if (")]}".includes(bh)) {
            if (0 === xh) return Bh.push(hh.slice(kh, Oh).trim()), Bh;
            xh--
          } else "," === bh && 0 === xh && (Bh.push(hh.slice(kh, Oh).trim()), kh = Oh + 1)
        }
        return null
      }

      function Rh(hh, bh) {
        var Bh, xh, Vh, kh;
        const Oh = null !== (Bh = null !== (xh = null === (Vh = /^\[\s*(.*?)\s*\]$/.exec(null !== hh && void 0 !== hh ? hh : "")) || void 0 === Vh ? void 0 : Vh[1]) && void 0 !== xh ? xh : hh) && void 0 !== Bh ? Bh : "",
          vh = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Oh);
        return null !== vh ? vh[2] : null !== (kh = bh.get(Oh)) && void 0 !== kh ? kh : null
      }

      function nh(hh) {
        const bh = /\bapi\.\w+\s*\(/.exec(hh);
        return null === bh ? null : Zh(hh, bh.index + bh[0].length)
      }

      function oh(hh, bh, Bh, xh) {
        var Vh, kh;
        const Oh = null === (Vh = nh(bh)) || void 0 === Vh ? void 0 : Vh[0];
        if (void 0 === hh || void 0 === Oh) return !1;
        if (hh.replace(/\s+/g, "") === Oh.replace(/\s+/g, "")) return !0;
        const vh = null === (kh = xh.callbacks.find((hh => {
            let {
              name: bh
            } = hh;
            return bh === Bh
          }))) || void 0 === kh ? void 0 : kh.params,
          Zh = (null !== vh && void 0 !== vh ? vh : []).filter((hh => null !== hh && /player|id$|^p$/i.test(hh)));
        return void 0 !== vh && 1 === Zh.length
      }

      function Wh(hh, bh, Bh) {
        let nh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === hh || null === bh || null === Bh || void 0 === Bh || hh.length > xh.r || /\breplace\b/i.test(bh)) return null;
        const Wh = new Set(Bh.callbacks.map((hh => {
            let {
              name: bh
            } = hh;
            return bh
          }))),
          Th = [...bh.matchAll(Vh.d)].map((hh => {
            let [bh] = hh;
            return bh
          })).filter((hh => Wh.has(hh)));
        if (1 !== new Set(Th).size) return null;
        const Hh = Th[0],
          th = Dh(Bh.constants);
        for (const xh of hh.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var fh;
          const bh = xh[1],
            Wh = Zh(hh, xh.index + xh[0].length);
          if (null === Wh) continue;
          const Th = Object.hasOwn(kh, bh) ? kh[bh] : void 0;
          if (void 0 !== Th) {
            var Xh;
            const hh = Rh(Wh[Th], th),
              xh = null === hh ? void 0 : (null !== (Xh = Bh.messages) && void 0 !== Xh ? Xh : []).find((Bh => {
                var xh;
                const kh = void 0 === Bh.line || null === (xh = /\bapi\.(\w+)/.exec(Bh.line)) || void 0 === xh ? void 0 : xh[1];
                return (0, Vh.h)(Bh.where) === Hh && !Bh.text.includes("\u2026") && vh(Bh.text) === vh(hh) && (void 0 === kh || kh === bh)
              }));
            var Kh;
            if (void 0 !== xh) return {
              where: xh.where,
              line: null !== (Kh = xh.line) && void 0 !== Kh ? Kh : null,
              text: xh.text
            };
            continue
          }
          if (!Oh.has(bh)) continue;
          const lh = Wh.flatMap((hh => {
              const bh = Rh(hh, th);
              return null === bh ? [] : [bh]
            })),
            Ch = 0 === lh.length ? void 0 : (null !== (fh = Bh.calls) && void 0 !== fh ? fh : []).find((hh => hh.name === bh && (0, Vh.h)(hh.where) === Hh && hh.strings.join("\n") === lh.join("\n") && (void 0 === hh.line || oh(Wh[0], hh.line, Hh, Bh)) && (nh || void 0 === hh.line || wh(Wh, hh.line, th, !0))));
          var mh;
          if (void 0 !== Ch) return {
            where: Ch.where,
            line: null !== (mh = Ch.line) && void 0 !== mh ? mh : null,
            text: Ch.strings.join(", ")
          }
        }
        return null
      }
      const Th = /^\s*api\.\w+\s*\(/,
        Hh = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function th(hh, bh, Bh) {
        if (null === hh || hh.length > xh.r) return null;
        const Vh = hh.split("\n"),
          kh = [],
          Oh = [];
        let vh = "";
        for (const xh of Vh) {
          const hh = fh(xh) && !Kh(vh) ? Wh(xh, bh, Bh) : null;
          null !== hh && mh(xh, hh, Bh) ? kh.push({
            line: xh.trim(),
            done: hh
          }) : Oh.push(xh), "" === xh.trim() || /^\s*\/\//.test(xh) || (vh = xh)
        }
        const Zh = Oh.join("\n").trim(),
          Rh = Zh.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          nh = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Rh);
        return 0 !== kh.length && nh ? {
          code: Zh,
          leftOut: kh
        } : null
      }

      function fh(hh) {
        const bh = Th.exec(hh);
        if (null === bh) return !1;
        const Bh = Xh(hh, bh[0].length);
        return null !== Bh && /^\s*;?\s*(?:\/\/.*)?$/.test(hh.slice(Bh + 1))
      }

      function Xh(hh, bh) {
        let Bh = 0,
          xh = null;
        for (let Vh = bh; Vh < hh.length; Vh++) {
          const bh = hh[Vh];
          if (null !== xh) "\\" === bh ? Vh++ : bh === xh && (xh = null);
          else if ('"' === bh || "'" === bh || "`" === bh) xh = bh;
          else if ("([{".includes(bh)) Bh++;
          else if (")]}".includes(bh)) {
            if (0 === Bh) return Vh;
            Bh--
          }
        }
        return null
      }

      function Kh(hh) {
        const bh = hh.replace(/\/\/.*$/, "").trim();
        return Hh.test(bh) && !/[{;]$/.test(bh)
      }

      function mh(hh, bh, Bh) {
        var xh, Vh;
        if (!Oh.has(null !== (xh = Fh(hh)) && void 0 !== xh ? xh : "") || null === bh.line) return !0;
        const kh = nh(hh),
          vh = Dh(null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.constants) && void 0 !== Vh ? Vh : []);
        return null !== kh && wh(kh, bh.line, vh)
      }

      function wh(hh, bh, Bh) {
        var xh, Vh;
        let kh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Oh = nh(bh);
        if (null === Oh) return !1;
        const vh = null !== (xh = lh[null !== (Vh = Fh(bh)) && void 0 !== Vh ? Vh : ""]) && void 0 !== xh ? xh : [],
          Zh = hh => {
            var bh;
            return null !== (bh = Rh(hh, Bh)) && void 0 !== bh ? bh : hh.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let nh = 1; nh < Math.max(hh.length, Oh.length); nh++) {
          var oh, Wh;
          const bh = null !== (oh = hh[nh]) && void 0 !== oh ? oh : vh[nh],
            xh = null !== (Wh = Oh[nh]) && void 0 !== Wh ? Wh : vh[nh];
          if (void 0 === bh || void 0 === xh) return !1;
          if ((!kh || null === Rh(bh, Bh)) && Zh(bh) !== Zh(xh)) return !1
        }
        return !0
      }
      const lh = {
          giveItem: [void 0, void 0, "1"]
        },
        Ch = {
          giveItem: 1,
          applyEffect: 1
        },
        ih = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        Yh = /`([^`\n]+)`/g,
        Qh = 1e3;

      function Lh(hh, bh) {
        if (null === bh || void 0 === bh || hh.length > Qh || !hh.includes("api.")) return null;
        const Bh = new Set([...hh.matchAll(Vh.d)].map((hh => {
          let [bh] = hh;
          return bh
        })));
        if (Bh.size > 1 || 0 === Bh.size && !ih.test(hh)) return null;
        const xh = 1 === Bh.size ? [...Bh][0] : "onPlayerJoin",
          kh = Dh(bh.constants);
        for (const [, nh] of hh.matchAll(Yh))
          for (const hh of nh.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var Oh;
            const Bh = hh[1],
              oh = Object.hasOwn(Ch, Bh) ? Ch[Bh] : void 0,
              Wh = void 0 === oh ? null : Zh(nh, hh.index + hh[0].length),
              Th = null === Wh || void 0 === oh ? null : Rh(Wh[oh], kh);
            if (null === Th) continue;
            const Hh = (null !== (Oh = bh.calls) && void 0 !== Oh ? Oh : []).find((hh => {
              var bh;
              return hh.name === Bh && (0, Vh.h)(hh.where) === xh && (null === (bh = hh.strings[0]) || void 0 === bh ? void 0 : bh.trim().toLowerCase()) === Th.trim().toLowerCase()
            }));
            var vh;
            if (void 0 !== Hh) return {
              where: Hh.where,
              line: null !== (vh = Hh.line) && void 0 !== vh ? vh : null,
              text: Hh.strings[0]
            }
          }
        return null
      }
      const ph = 4,
        dh = 2,
        Ih = 50;

      function Jh(hh) {
        var bh, Bh;
        if (null === hh || void 0 === hh) return null;
        const xh = (null !== (bh = hh.calls) && void 0 !== bh ? bh : []).flatMap((hh => {
            let {
              name: bh,
              strings: Bh,
              where: xh
            } = hh;
            return "onPlayerJoin" !== (0, Vh.h)(xh) || void 0 === Bh[0] ? [] : "giveItem" === bh ? [Bh[0]] : "applyEffect" === bh ? [`the ${Bh[0]} effect`] : []
          })),
          kh = (null !== (Bh = hh.messages) && void 0 !== Bh ? Bh : []).filter((hh => {
            let {
              where: bh
            } = hh;
            return "onPlayerJoin" === (0, Vh.h)(bh)
          })).slice(0, dh).map((hh => {
            let {
              text: bh
            } = hh;
            return JSON.stringify(bh.length > Ih ? `${bh.slice(0,Ih-1).trimEnd()}\u2026` : bh)
          })),
          Oh = [...new Set(xh)].slice(0, ph),
          vh = [...0 === Oh.length ? [] : [`gives ${Sh(Oh)}`], ...0 === kh.length ? [] : [`says ${Sh(kh)}`]];
        return 0 === vh.length ? null : vh.join(", and ")
      }

      function Sh(hh) {
        var bh;
        return hh.length <= 1 ? null !== (bh = hh[0]) && void 0 !== bh ? bh : "" : `${hh.slice(0,-1).join(", ")} and ${hh[hh.length-1]}`
      }
      const ah = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function Nh(hh) {
        return new Set(hh.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((hh => "" === hh || ah.has(hh) ? [] : /^(?:minutes?|mins?)$/.test(hh) ? ["min"] : /^(?:seconds?|secs?)$/.test(hh) ? ["sec"] : [hh.length > 3 && hh.endsWith("s") && !hh.endsWith("ss") ? hh.slice(0, -1) : hh])))
      }

      function gh(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const xh = Nh(hh),
          Vh = Nh(bh);
        return xh.size >= 2 && xh.size >= Bh * Vh.size && [...xh].every((hh => Vh.has(hh)))
      }

      function Fh(hh) {
        var bh, Bh;
        return void 0 === hh ? null : null !== (bh = null === (Bh = /\bapi\.(\w+)/.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
      }
      const sh = .7,
        qh = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        zh = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function ch(hh, bh, Bh, Oh, nh) {
        var oh, Th;
        if (null === hh || null === bh || null === nh || void 0 === nh || hh.length > xh.r) return null;
        const Hh = (null !== (oh = nh.messages) && void 0 !== oh ? oh : []).filter((hh => !hh.text.includes("\u2026"))),
          th = Dh(nh.constants),
          fh = [];
        for (const xh of hh.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const bh = xh[1],
            Bh = Object.hasOwn(kh, bh) ? kh[bh] : void 0,
            Vh = void 0 === Bh ? null : Zh(hh, xh.index + xh[0].length),
            Oh = null === Vh || void 0 === Bh ? null : Rh(Vh[Bh], th);
          null !== Oh && fh.push({
            name: bh,
            text: Oh
          })
        }
        if (/\breplace\b/i.test(bh)) {
          var Xh, Kh, mh;
          const hh = null === (Xh = /`([^`\n]+)`/.exec(bh)) || void 0 === Xh || null === (Kh = Xh[1]) || void 0 === Kh ? void 0 : Kh.replace(/\s+/g, " ").trim(),
            Bh = void 0 === hh ? void 0 : Hh.find((bh => void 0 !== bh.line && bh.line.replace(/\s+/g, " ").trim() === hh));
          return void 0 !== Bh && 1 === fh.length && Fh(Bh.line) === fh[0].name && gh(fh[0].text, Bh.text, sh) && vh(fh[0].text) !== vh(Bh.text) ? {
            kind: "sameWords",
            where: Bh.where,
            line: null !== (mh = Bh.line) && void 0 !== mh ? mh : null,
            text: Bh.text
          } : null
        }
        const wh = new Set(nh.callbacks.map((hh => {
            let {
              name: bh
            } = hh;
            return bh
          }))),
          lh = new Set([...bh.matchAll(Vh.d)].map((hh => {
            let [bh] = hh;
            return bh
          })).filter((hh => wh.has(hh))));
        if (1 !== lh.size) return null;
        const Ch = [...lh][0],
          ih = Hh.filter((hh => (0, Vh.h)(hh.where) === Ch));
        for (const {
            name: xh,
            text: Vh
          }
          of fh) {
          const hh = ih.find((hh => Fh(hh.line) === xh && gh(Vh, hh.text) && vh(Vh) !== vh(hh.text)));
          var Yh;
          if (void 0 !== hh) return {
            kind: "sameWords",
            where: hh.where,
            line: null !== (Yh = hh.line) && void 0 !== Yh ? Yh : null,
            text: hh.text
          }
        }
        const Qh = ih.find((hh => void 0 !== hh.line && /\bapi\.sendMessage\b/.test(hh.line))),
          Lh = qh.test(`${null!==Bh&&void 0!==Bh?Bh:""}\n${Oh}`);
        var ph;
        if ("onPlayerJoin" === Ch && void 0 !== Qh && Lh && fh.some((hh => {
            let {
              name: bh
            } = hh;
            return "sendMessage" === bh
          }))) return {
          kind: "secondMessage",
          where: Qh.where,
          line: null !== (ph = Qh.line) && void 0 !== ph ? ph : null,
          text: Qh.text
        };
        const dh = (null !== (Th = nh.calls) && void 0 !== Th ? Th : []).filter((hh => "giveItem" === hh.name && (0, Vh.h)(hh.where) === Ch && void 0 !== hh.strings[0]));
        return zh.test(null !== Bh && void 0 !== Bh ? Bh : "") && hh.split("\n").some((hh => /\bapi\.giveItem\s*\(/.test(hh) && null !== Wh(hh, bh, nh, !0))) && dh.length > 0 ? {
          kind: "gives",
          where: Ch,
          items: [...new Set(dh.map((hh => hh.strings[0])))]
        } : null
      }

      function Dh(hh) {
        return new Map(hh.flatMap((hh => {
          var bh;
          let {
            name: Bh,
            value: xh
          } = hh;
          const Vh = null === (bh = /^(["'`])(.*)\1$/.exec(xh)) || void 0 === bh ? void 0 : bh[2];
          return void 0 === Vh ? [] : [
            [Bh, Vh]
          ]
        })))
      }
    },
    10112: (hh, bh, Bh) => {
      Bh.d(bh, {
        b: () => Vh,
        d: () => xh,
        h: () => kh,
        l: () => Oh,
        n: () => vh
      });
      const xh = /\b(?:on[A-Z]\w*|tick)\b/g,
        Vh = /tick|loop|update/i;

      function kh(hh) {
        return hh.split(" > ")[0].trim()
      }

      function Oh(hh) {
        return hh.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((hh => hh.split(">").map((hh => hh.trim()))))
      }

      function vh(hh) {
        var bh;
        const Bh = hh.trim(),
          xh = null === (bh = /^\((.*)\)$/.exec(Bh)) || void 0 === bh ? void 0 : bh[1];
        if (void 0 === xh) return Bh;
        let Vh = 0;
        for (const kh of xh)
          if (Vh += "(" === kh ? 1 : ")" === kh ? -1 : 0, Vh < 0) return Bh;
        return xh.trim()
      }
    },
    10104: (hh, bh, Bh) => {
      Bh.d(bh, {
        e: () => Qh,
        h: () => Lh
      });
      var xh = Bh(10073),
        Vh = Bh(8471);
      const kh = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        Oh = /(<=|>=|<|>)\s*$/,
        vh = /^\s*(<=|>=|<|>)(?![<>=])/,
        Zh = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Rh = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        nh = 50,
        oh = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function Wh(hh) {
        return kh.test(hh.split(".").pop())
      }

      function Th(hh, bh, Bh) {
        let xh = 0,
          Vh = bh;
        for (; Vh >= 0 && Vh < hh.length; Vh += Bh) {
          const bh = hh[Vh],
            kh = 1 === Bh ? ")]}" : "([{";
          if ((1 === Bh ? "([{" : ")]}").includes(bh)) xh++;
          else if (kh.includes(bh)) {
            if (0 === xh) break;
            xh--
          } else if (0 === xh) {
            const xh = 1 === Bh ? hh.slice(Vh, Vh + 2) : hh.slice(Vh - 1, Vh + 1),
              kh = ">" === bh && "=" === hh[Vh - 1];
            if ("&&" === xh || "||" === xh || "?:,;".includes(bh) || "=" === bh && "<=" !== xh && ">=" !== xh || kh) break;
            if ("!" === bh && -1 === Bh && "=" !== hh[Vh + 1]) return null
          }
        }
        const kh = (1 === Bh ? hh.slice(bh, Vh) : hh.slice(Vh + 1, bh + 1)).trim();
        return "" === kh || kh.includes("\u2026") || 0 !== xh ? null : kh
      }
      const Hh = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        th = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        fh = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        Xh = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Kh(hh) {
        return hh.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function mh(hh) {
        const bh = Kh(hh);
        return /^(?:cost|price)$/.test(bh.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(bh[0]) || /^(?:needed|required)$/.test(bh.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const wh = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const lh = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Ch = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function ih(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Oh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (bh.length > nh) return null;
        if (xh) return {
          hint: `a bigger ${hh} makes \`${bh}\` true later, so it lasts longer`,
          ...Hh
        };
        const vh = `a bigger ${hh} makes \`${bh}\` true ${Bh?"more":"less"} often`,
          Zh = function(hh, bh, Bh, xh) {
            var Vh, kh;
            if (null === bh || ! function(hh) {
                const bh = Kh(hh);
                return bh.includes("void") || bh.includes("height") || "y" === bh.at(-1) && bh.some((hh => Ch.test(hh)))
              }(hh) || !lh.test(bh)) return null;
            const [Oh, vh] = xh ? ["sooner", "later"] : ["later", "sooner"], Zh = null !== Bh && /^-?\d+(?:\.\d+)?$/.test(Bh.trim()) ? Number(Bh) : null, Rh = null !== (Vh = null === Bh || void 0 === Bh || null === (kh = Bh.trim().split(".")[1]) || void 0 === kh ? void 0 : kh.length) && void 0 !== Vh ? Vh : 0, nh = hh => Number(((null !== Zh && void 0 !== Zh ? Zh : 0) + hh).toFixed(Rh)), oh = null === Zh ? "" : ` (${nh(3)} ${Oh} than ${Zh}, ${nh(-3)} ${vh})`;
            return {
              bigger: `higher = players are caught ${Oh}`,
              smaller: `lower = players are caught ${vh}`,
              example: oh
            }
          }(hh, Vh, kh, Bh !== Oh);
        var Rh;
        return null === Zh ? Bh && null !== Vh && Xh.test(Vh) ? {
          hint: vh,
          ...fh
        } : {
          hint: vh,
          ...null !== (Rh = mh(hh)) && void 0 !== Rh ? Rh : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${vh}: ${Zh.bigger}${Zh.example}`,
          bigger: Zh.bigger,
          smaller: Zh.smaller
        }
      }

      function Yh(hh, bh) {
        const Bh = (0, xh.h)(hh);
        if (function(hh, bh) {
            const Bh = new RegExp(`^\\s*${(0,xh.h)(hh)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...bh.matchAll(/\bsetTimeout\s*\(/g)].some((hh => {
              const xh = function(hh, bh) {
                let Bh = 0,
                  xh = null,
                  Vh = -1;
                for (let kh = bh; kh < hh.length; kh++) {
                  const bh = hh[kh];
                  if (null !== xh) "\\" === bh ? kh++ : bh === xh && (xh = null);
                  else if ('"' === bh || "'" === bh || "`" === bh) xh = bh;
                  else if ("([{".includes(bh)) Bh++;
                  else if (")]}".includes(bh)) {
                    if (0 === Bh) return -1 === Vh ? null : hh.slice(Vh + 1, kh);
                    Bh--
                  } else "," === bh && 0 === Bh && (Vh = kh)
                }
                return null
              }(bh, hh.index + hh[0].length);
              return null !== xh && Bh.test(xh)
            }))
          }(hh, bh)) return {
          hint: `a bigger ${hh} makes the wait before it runs longer`,
          ...th
        };
        const Vh = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Bh}(?![\\w$])(?!\\s*[/-])`);
        return Wh(hh) && Vh.test(bh) ? {
          hint: `a bigger ${hh} makes it last longer`,
          ...Hh
        } : null
      }

      function Qh(hh, bh) {
        var Bh;
        return null !== (Bh = function(hh, bh, Bh) {
          const kh = `${(0,xh.h)(hh)}(?![\\w$])`,
            nh = hh => (0, Vh.i)(hh, new RegExp(kh), Vh.o).length > 0;
          for (const xh of (0, Vh.i)(bh, new RegExp(kh, "g"), Vh.o)) {
            const kh = bh.slice(0, xh.index),
              Hh = bh.slice(xh.index + hh.length),
              th = (0, Vh.i)(kh, Oh, (0, Vh.n)("<>=!"))[0];
            if (void 0 !== th && Zh.test(Hh)) {
              const xh = th[1],
                Vh = Th(bh, kh.length - th[0].length - 1, -1);
              if (null !== Vh && !nh(Vh)) {
                const bh = xh.startsWith(">") && Wh(hh) && oh.test(Vh);
                return ih(hh, `${Vh} ${xh} ${hh}`, xh.startsWith("<"), bh, Vh, Bh, wh.test(Hh))
              }
            }
            const fh = vh.exec(Hh);
            if (null !== fh && Rh.test(kh)) {
              const Vh = fh[1],
                kh = Th(bh, xh.index + hh.length + fh[0].length, 1);
              if (null !== kh && !nh(kh)) return ih(hh, `${hh} ${Vh} ${kh}`, Vh.startsWith(">"), !1, kh, Bh, wh.test(Hh))
            }
          }
          return null
        }(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Bh ? Bh : Yh(hh, bh)
      }

      function Lh(hh, bh) {
        var Bh, xh;
        return null !== (Bh = null === (xh = Qh(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === xh ? void 0 : xh.hint) && void 0 !== Bh ? Bh : null
      }
    },
    10099: (hh, bh, Bh) => {
        Bh.d(bh, {
          A: () => Mh,
          C: () => gh,
          G: () => th,
          J: () => fh,
          K: () => eh,
          N: () => Kh,
          e: () => Hh,
          g: () => nh,
          k: () => Dh,
          l: () => sh,
          p: () => Zh,
          s: () => Ih,
          v: () => Sh,
          z: () => Ch
        });
        var xh = Bh(10104),
          Vh = Bh(10110),
          kh = Bh(10115);
        const Oh = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          vh = /[\u0000-\u001f\u007f-\u009f]/g;

        function Zh(hh, bh) {
          const Bh = hh.replace(Oh, "").replace(vh, " ").replace(/\s+/g, " ").trim();
          return Bh.length > bh ? `${Rh(Bh,bh-1).trimEnd()}\u2026` : Bh
        }

        function Rh(hh, bh) {
          const Bh = hh.charCodeAt(bh - 1);
          return hh.slice(0, Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
        }

        function nh(hh, bh) {
          return hh.length <= bh ? hh : `${Rh(hh,Math.max(0,bh-1))}\u2026`
        }
        const oh = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          Wh = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Th = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Hh(hh) {
          var bh, Bh, xh, Vh;
          const kh = Zh(hh, 1 / 0);
          if ("" === kh) return "empty";
          const Oh = null !== (bh = null === (Bh = kh.match(oh)) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0,
            vh = null !== (xh = null === (Vh = kh.match(Th)) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0;
          return Oh > 0 && (Wh.test(kh) ? Oh >= vh : Oh >= 2 && Oh > vh) ? "updateNotes" : "description"
        }

        function th(hh) {
          return `game-text-${hh}`
        }

        function fh() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const Xh = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Kh(hh, bh) {
          let Bh = bh;
          for (let xh = ""; Bh !== xh;) xh = Bh, Bh = Bh.replace(Xh, "");
          return `<${hh}>\n${Bh}\n</${hh}>`
        }
        const mh = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          wh = .15,
          lh = 100,
          Ch = "Messages my game sends";

        function ih(hh) {
          return hh.map((hh => {
                let {
                  text: bh,
                  where: Bh,
                  line: xh
                } = hh;
                return void 0 === xh ? `- ${Bh}: ${JSON.stringify(nh(bh,lh))}` : `- ${Bh}, current line ${Vh=xh,Vh.includes("`")?`\`\` ${Vh} \`\``: `\`${Vh}\``
              }
              `;var Vh}))}const Yh=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Qh=.2;function Lh(hh){return hh>=1e3?Math.round(hh/100)/10+"k":String(hh)}function ph(hh,bh){return hh.length>bh?`
              $ {
                Rh(hh, bh - 2)
              }
              \u2026.
              `:hh}function dh(hh,bh,Bh){const xh=[];let Vh=0;for(const[kh,Oh]of hh.entries()){const vh=hh.length-kh-1,Zh=vh>0?Bh(vh).length+1:0;if(Vh+Oh.length+1+Zh>bh){const Vh=hh.length-kh;return 0===xh.length&&Bh(Vh).length>bh?[]:[...xh,Bh(Vh)]}xh.push(Oh),Vh+=Oh.length+1}return xh}const Ih=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Jh=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],Sh=Object.fromEntries(Jh.map((hh=>{let{callback:bh,params:Bh}=hh;return[bh,Bh]}))),ah=2;function Nh(hh,bh){const Bh=[];for(const xh of(null!==bh&&void 0!==bh?bh:[]).slice(0,ah)){if(null===xh)break;Bh.push(xh)}return 0===Bh.length?hh:`
              $ {
                hh
              }($ {
                Bh.join(", ")
              })`}function gh(hh,bh){let Bh=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const xh=new Map(hh.callbacks.map((hh=>{let{name:bh,params:Bh}=hh;return[bh,Bh]}))),Vh=[...bh,...xh.keys()].join(" "),kh=Jh.filter((hh=>{let{callback:bh,pattern:kh,isOnlyDefined:Oh}=hh;return(!Bh||"tick"!==bh)&&(xh.has(bh)||!0!==Oh&&(void 0===kh||kh.test(Vh)))})),Oh=sh(hh),vh=kh.map((hh=>{let{callback:bh,action:Bh,params:Vh}=hh;const kh=xh.has(bh),vh=xh.get(bh),Zh=Nh(bh,kh?vh:Vh),Rh=kh&&0===(null===vh||void 0===vh?void 0:vh.length)&&Vh.length>0?`, add its parameter$ {
                1 === Vh.length ? "" : "s"
              }
              $ {
                Vh.join(", ")
              }
              `:"";return`
              $ {
                Zh
              }($ {
                  Bh
                }
                $ {
                  kh || Oh ? "" : ", not in my code yet"
                }
                $ {
                  Rh
                })`})),Zh=Bh?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                vh.join(", ")
              }.$ {
                Zh
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const Fh=/past \d+k characters|don'
              t parse / ;

              function sh(hh) {
                return hh.omitted.some((hh => Fh.test(hh)))
              }
              const qh = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), zh = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, ch = /snapshot|balance|heartbeat|periodic|autosave/i;

              function Dh(hh, bh, Bh) {
                var xh;
                const Vh = (null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.events) && void 0 !== xh ? xh : []).filter((bh => bh.isLiteralType && bh.eventType.toLowerCase() === hh.toLowerCase()));
                return Vh.length > 0 && Vh.every((hh => {
                  let {
                    where: bh,
                    guard: Bh
                  } = hh;
                  const xh = bh.split(" > ")[0];
                  return qh.has(xh) || "tick" === bh && (null === Bh || zh.test(Bh))
                })) ? "timed" : ch.test(hh) || ch.test(bh) ? "named" : null
              }

              function jh(hh) {
                return `fires when: ${hh.where}${null===hh.guard?"":` if ${hh.guard}`}`
              }

              function eh(hh, bh, Bh) {
                var Vh;
                let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh.length;
                const vh = hh => Math.floor(Bh * mh[hh]),
                  Zh = [],
                  Rh = hh.sources.map((hh => `${hh.name} (${Lh(hh.chars)} characters)`)),
                  oh = `Code: ${Lh(hh.totalChars)} characters, ${hh.codeBlockCount} code block${1===hh.codeBlockCount?"":"s"}, ${hh.style}. Largest: ${Rh.join(", ")}.`;
                Zh.push(ph(oh, vh("sources")));
                const Wh = new Map;
                for (const xh of hh.events) {
                  var Th;
                  const hh = xh.isLiteralType ? xh.eventType : `(${xh.eventType})`;
                  Wh.set(hh, [...null !== (Th = Wh.get(hh)) && void 0 !== Th ? Th : [], xh])
                }
                const Hh = new Map([...Wh].map((hh => {
                    let [bh, Bh] = hh;
                    return [bh.toLowerCase(), {
                      eventType: bh,
                      events: Bh
                    }]
                  }))),
                  th = new Set;
                let fh = !1;
                const Xh = hh => {
                    const bh = Wh.has(hh) ? {
                      eventType: hh,
                      events: Wh.get(hh)
                    } : Hh.get(hh.toLowerCase());
                    return void 0 === bh ? fh = !0 : th.add(bh.eventType), bh
                  },
                  Kh = bh.slice(0, Oh).map((hh => {
                    let {
                      eventType: bh
                    } = hh;
                    const Bh = Xh(bh);
                    return void 0 === Bh ? `- ${bh}: not in the current code` : `- ${bh}: ${function(hh){const bh=hh.map(jh),Bh=[...new Set(hh.flatMap((hh=>null===hh.numberExpression?[]:[hh.numberExpression])))],xh=[...new Set(hh.flatMap((hh=>null===hh.valueExpression?[]:[hh.valueExpression])))];return[...bh,...xh.length>0?[`value = ${xh.join(" or ")}`]:[],...Bh.length>0?[`number = ${Bh.join(" or ")}`]:[],...hh.some((hh=>!hh.hasPosition))?[]:["with a position"]].join("; ")}(Bh.events)}`
                  }));
                for (const {
                    eventType: xh
                  }
                  of bh.slice(Oh)) Xh(xh);
                Kh.length > 0 && Zh.push("Events in my data, and where my code sends them:", ...dh(Kh, vh("events"), (hh => `- and ${hh} more`)));
                const Jh = [...Wh.keys()].filter((hh => !th.has(hh) && (!fh || Wh.get(hh).some((hh => hh.isLiteralType)))));
                if (Jh.length > 0) {
                  const hh = `Events my code already sends that my data doesn't show yet, so they are built already: ${Jh.join(", ")}.`;
                  Zh.push(ph(hh, vh("codeOnlyEvents")))
                }
                if (hh.analyticsHelpers.length > 0 && Zh.push(`My code sends events through its own function${1===hh.analyticsHelpers.length?"":"s"} ${hh.analyticsHelpers.join(", ")}.`), Zh.push(hh.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), hh.callbacks.length > 0) {
                  const bh = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${hh.callbacks.map((hh=>{const bh=[Ih.get(hh.name),hh.chars>0?`${Lh(hh.chars)} characters`:void 0].filter((hh=>void 0!==hh)),Bh=Nh(hh.name,hh.params);return bh.length>0?`${Bh} (${bh.join(", ")})`:Bh})).join(", ")}.`;
                  Zh.push(ph(bh, vh("callbacks")))
                } else Zh.push("My code defines no game callbacks.");
                const Sh = null !== (Vh = hh.messages) && void 0 !== Vh ? Vh : [];
                let ah = vh("playerText");
                if (Sh.length > 0) {
                  const hh = [`${Ch} players, with where and its current line if known:`, ...dh(ih(Sh), Math.floor(Bh * wh), (hh => `- and ${hh} more`))];
                  Zh.push(...hh), ah -= hh.join("\n").length + 1
                }
                const gh = Sh.map((hh => {
                    let {
                      text: bh
                    } = hh;
                    return bh.toLowerCase()
                  })),
                  Fh = hh.playerText.filter((hh => {
                    const bh = hh.toLowerCase().trim();
                    return !gh.some((hh => hh.includes(bh)))
                  })).map((hh => `- ${JSON.stringify(nh(hh,lh))}`)),
                  sh = Sh.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                Fh.length > 0 && ah > sh.length && Zh.push(sh, ...dh(Fh, ah, (hh => `- and ${hh} more`)));
                const qh = 0 === hh.omitted.length ? null : ph(`Left out of this summary of my code: ${hh.omitted.join("; ")}.`, vh("notes")),
                  zh = Bh - Zh.join("\n").length - 1 - (null === qh ? 0 : qh.length + 1);
                return Zh.push(... function(hh, bh) {
                  let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
                  const Vh = hh.map((hh => {
                      let {
                        name: bh,
                        value: Bh,
                        declaredWith: xh
                      } = hh;
                      const Vh = (0, kh.k)(bh);
                      return null !== Vh ? `${Vh.object} { ${Vh.key}: ${Bh} }` : `${void 0===xh?"":`${xh} `}${bh} = ${Bh}`
                    })),
                    Oh = hh.map((hh => void 0 === hh.usedIn ? null : (0, xh.h)(hh.name, hh.usedIn, hh.value))),
                    vh = bh => null !== Oh[bh] ? 2 : Number(Yh.test(hh[bh].usedIn)),
                    Zh = hh.map(((hh, bh) => ({
                      index: bh,
                      usedIn: hh.usedIn
                    }))).filter((hh => {
                      let {
                        usedIn: bh
                      } = hh;
                      return void 0 !== bh
                    })).sort(((hh, bh) => vh(hh.index) - vh(bh.index) || bh.index - hh.index)),
                    Rh = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let xh = 0; xh < Zh.length; xh++) {
                    const Bh = new Set(Zh.slice(0, xh).map((hh => {
                        let {
                          index: bh
                        } = hh;
                        return bh
                      }))),
                      kh = hh.map(((hh, bh) => {
                        if (void 0 === hh.usedIn || Bh.has(bh)) return `- ${Vh[bh]}`;
                        const xh = Oh[bh];
                        return null === xh ? `- ${Vh[bh]}, used in: ${hh.usedIn}` : `- ${Vh[bh]}, used in: ${hh.usedIn.replace(/;$/,"")}. So ${xh}`
                      }));
                    if ([Rh, ...kh].join("\n").length <= bh) return [Rh, ...kh]
                  }
                  const nh = dh(Vh, Math.min(bh, Bh) - 40, (hh => `and ${hh} more`));
                  return 0 === nh.length ? [] : [`Constants my code is tuned by: ${yh(nh).join("; ")}.`]
                }(hh.constants, Math.max(vh("constants"), Math.min(zh, Math.floor(Bh * Qh))), vh("constants"))), null !== qh && Zh.push(qh), Zh
              }
              const Gh = /^(.+?) \{ (.*) \}$/;

              function yh(hh) {
                const bh = [];
                let Bh = null;
                for (const Vh of hh) {
                  var xh;
                  const hh = Gh.exec(Vh);
                  null === hh || (null === (xh = Bh) || void 0 === xh ? void 0 : xh.object) !== hh[1] ? (Bh = null === hh ? null : {
                    object: hh[1],
                    properties: [hh[2]]
                  }, bh.push(Vh)) : (Bh.properties.push(hh[2]), bh[bh.length - 1] = `${Bh.object} { ${Bh.properties.join(", ")} }`)
                }
                return bh
              }
              const Ph = 8, rh = 4, Uh = 4, Ah = 60;

              function Mh(hh, bh) {
                var Bh, xh, kh;
                const Oh = [],
                  vh = bh.slice(0, Ph).map((hh => {
                    let {
                      eventType: bh,
                      values: Bh
                    } = hh;
                    const xh = (null !== Bh && void 0 !== Bh ? Bh : []).filter((hh => "" !== hh)),
                      Vh = xh.slice(0, rh).join(", ");
                    return 0 === xh.length ? bh : `${bh} (${Vh}${xh.length>rh?", \u2026":""})`
                  })),
                  Zh = new Set(bh.map((hh => {
                    let {
                      eventType: bh
                    } = hh;
                    return bh.toLowerCase()
                  }))),
                  Rh = (null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.events) && void 0 !== Bh ? Bh : []).filter((hh => hh.isLiteralType && !Zh.has(hh.eventType.toLowerCase()))).map((hh => hh.eventType)),
                  oh = [...vh, ...new Set(Rh)].slice(0, Ph + 2);
                oh.length > 0 && Oh.push(`- Logs these custom events: ${oh.join(", ")}.`);
                const Wh = (0, Vh.C)(hh);
                if (null !== Wh && Oh.push(`- When a player joins (onPlayerJoin), my code already ${Wh}.`), null !== hh && 0 === (null !== (xh = null === (kh = hh.messages) || void 0 === kh ? void 0 : kh.length) && void 0 !== xh ? xh : 0)) {
                  const bh = hh.playerText.slice(0, Uh).map((hh => JSON.stringify(nh(hh, Ah))));
                  bh.length > 0 && Oh.push(`- Already shows players messages like ${bh.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return Oh
              }
            }, 10115: (hh, bh, Bh) => {
              Bh.d(bh, {
                b: () => Zh,
                f: () => Ch,
                j: () => fh,
                k: () => vh,
                o: () => Vh,
                p: () => Oh,
                s: () => Th,
                t: () => nh,
                v: () => Wh,
                x: () => Rh
              });
              const xh = [{
                  call: 'api.sendMessage(playerId, "Text", { color: "gold" })',
                  does: "chat to one player"
                }, {
                  call: 'api.broadcastMessage("Text", { color: "gold" })',
                  does: "chat to all"
                }, {
                  call: 'api.sendFlyingMiddleMessage(playerId, ["Text"], 100)',
                  does: "big text on screen"
                }, {
                  call: 'api.giveItem(playerId, "Item Name", 1)',
                  does: "an item my code or data names, by its Bloxd name"
                }, {
                  call: "api.setPosition(playerId, x, y, z)",
                  does: "teleport"
                }, {
                  call: 'api.applyEffect(playerId, "Speed", 10000, { inbuiltLevel: 1 })',
                  does: '10 s of "Speed", "Jump Boost" or "Health Regen"'
                }, {
                  call: "api.setHealth(playerId, 100)",
                  does: "health"
                }, {
                  call: 'api.setClientOption(playerId, "speedMultiplier", 1.5)',
                  does: "walk speed"
                }, {
                  call: "api.getPlayerIds()",
                  does: "all players, for tick"
                }],
                Vh = new Set(xh.map((hh => {
                  let {
                    call: bh
                  } = hh;
                  return /^api\.(\w+)/.exec(bh)[1]
                }))),
                kh = "Game API calls";

              function Oh() {
                return [`${kh}, the only ones your code may use (playerId: the player, as my callback names it):`, ...xh.map((hh => {
                  let {
                    call: bh,
                    does: Bh
                  } = hh;
                  return `- \`${bh}\`: ${Bh}`
                }))]
              }

              function vh(hh) {
                const bh = hh.lastIndexOf(".");
                return -1 === bh ? null : {
                  object: hh.slice(0, bh),
                  key: hh.slice(bh + 1)
                }
              }

              function Zh(hh) {
                const bh = new Map;
                for (const {
                    name: kh
                  }
                  of hh) {
                  var Bh, xh, Vh;
                  const hh = null !== (Bh = null === (xh = vh(kh)) || void 0 === xh ? void 0 : xh.key) && void 0 !== Bh ? Bh : kh;
                  bh.set(hh, (null !== (Vh = bh.get(hh)) && void 0 !== Vh ? Vh : 0) + 1)
                }
                return bh
              }

              function Rh(hh, bh) {
                var Bh;
                const xh = null === (Bh = vh(hh)) || void 0 === Bh ? void 0 : Bh.key;
                return void 0 !== xh && 1 === bh.get(xh) ? xh : null
              }

              function nh(hh) {
                const bh = hh.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(bh) ? Number(bh.replace(/_/g, "")) : null
              }

              function oh(hh) {
                const {
                  name: bh,
                  value: Bh,
                  declaredWith: xh,
                  isOwnLine: Vh
                } = hh;
                if (void 0 === xh || !0 !== Vh || Bh.includes("\u2026") || /^["'`]/.test(Bh)) return null;
                const kh = vh(bh);
                return null === kh ? `${xh} ${bh} = ${Bh}` : `${kh.key}: ${Bh},`
              }

              function Wh(hh) {
                return null === hh || void 0 === hh ? null : new Map(hh.constants.flatMap((hh => {
                  const bh = oh(hh);
                  return null === bh ? [] : [
                    [hh.name, bh]
                  ]
                })))
              }

              function Th(hh) {
                const bh = oh(hh);
                if (null === bh) return null;
                const Bh = vh(hh.name);
                return `current line \`${bh}\`${null===Bh?"":` inside \`${Bh.object}\``}`
              }
              const Hh = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                th = 200;

              function fh(hh) {
                const bh = hh.length > th ? null : Hh.exec(hh.trim());
                return null === bh ? null : {
                  path: bh[2],
                  value: bh[3].trim()
                }
              }
              const Xh = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Kh = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                mh = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                wh = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                lh = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Ch(hh, bh, Bh, xh) {
                var Vh, kh, Oh;
                let Zh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Rh = hh.split("\n").filter((hh => "" !== hh.trim())),
                  nh = 1 === Rh.length ? Rh[0].trim() : "",
                  oh = nh.length > th ? null : Hh.exec(nh);
                if (null === oh) return {
                  code: hh,
                  where: bh
                };
                const [, Wh, Th, fh] = oh, Ch = vh(Th), Yh = null !== (Vh = null === Ch || void 0 === Ch ? void 0 : Ch.key) && void 0 !== Vh ? Vh : Th, Qh = `${Yh}: ${fh.trim()},`, Lh = null === bh || null === (kh = mh.exec(bh)) || void 0 === kh ? void 0 : kh[1];
                if (null !== Ch && void 0 !== Lh && !ih(Lh, Ch.object)) return {
                  code: hh,
                  where: bh
                };
                if (null !== bh && (null === (Oh = Xh.exec(bh)) || void 0 === Oh ? void 0 : Oh[1]) === Yh) return {
                  code: Qh,
                  where: bh
                };
                const ph = null === bh ? null : Kh.exec(bh);
                if (null === Ch && void 0 === Wh && (null === ph || void 0 === ph ? void 0 : ph[2]) === Th) return {
                  code: `${ph[1]} ${Th} = ${fh.trim()}`,
                  where: bh
                };
                if (null === Ch || !0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.has(Th))) return {
                  code: hh,
                  where: bh
                };
                if (!(null === bh || /\breplace the line\b/i.test(bh) || [...bh.matchAll(lh)].some((hh => {
                    let [bh] = hh;
                    return ih(bh, Ch.object)
                  })))) return {
                  code: hh,
                  where: bh
                };
                const dh = null === Zh || void 0 === Zh ? void 0 : Zh.get(Th),
                  Ih = null === bh ? null : wh.exec(bh),
                  Jh = void 0 !== dh && dh.startsWith(`${Yh}:`) ? dh : null !== Ih && Ih[1] === Th ? `${Yh}: ${Ih[2].trim()},` : null;
                return null !== Jh ? {
                  code: Qh,
                  where: `${xh("Replace the line")} \`${Jh}\` ${xh("inside")} \`${Ch.object}\``
                } : {
                  code: Qh,
                  where: void 0 === Lh ? `${xh("Replace the line starting")} \`${Yh}:\` ${xh("inside")} \`${Ch.object}\`` : bh
                }
              }

              function ih(hh, bh) {
                return hh === bh || bh.startsWith(`${hh}.`)
              }
            }, 10073: (hh, bh, Bh) => {
              Bh.d(bh, {
                A: () => mh,
                D: () => lh,
                H: () => Kh,
                L: () => oh,
                P: () => Rh,
                Q: () => Th,
                d: () => Hh,
                e: () => vh,
                h: () => Oh,
                i: () => th,
                k: () => Wh,
                m: () => nh,
                q: () => kh,
                r: () => Vh,
                t: () => wh,
                v: () => Ch,
                w: () => fh
              });
              var xh = Bh(8471);
              const Vh = 2e3,
                kh = 2e4;

              function Oh(hh) {
                return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function vh(hh) {
                return hh.replace(/\$/g, "\\$")
              }
              const Zh = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Rh(hh, bh) {
                Zh.lastIndex = bh;
                const Bh = Zh.exec(hh);
                return Bh.index + Bh[0].length
              }

              function nh(hh) {
                return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
              }

              function oh(hh, bh) {
                let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
                const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
                  Vh = xh.filter((hh => hh < bh)),
                  kh = xh.find((hh => hh >= Bh));
                return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
              }

              function Wh(hh, bh) {
                const Bh = hh.charCodeAt(bh - 1);
                return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
              }

              function Th(hh, bh) {
                return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
              }

              function Hh(hh) {
                return hh.charAt(0).toUpperCase() + hh.slice(1)
              }

              function th(hh) {
                return Math.round(hh).toLocaleString("en-US")
              }

              function fh(hh) {
                return hh.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((hh => "" !== hh))
              }
              const Xh = 3;

              function Kh(hh, bh) {
                return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
              }

              function mh(hh) {
                return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
              }

              function wh(hh) {
                return fh(hh.split(".").pop())
              }

              function lh(hh) {
                return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Ch(hh) {
                let bh = null;
                return () => {
                  const Bh = bh ??= hh();
                  return Bh.catch((() => {
                    bh === Bh && (bh = null)
                  })), Bh
                }
              }
            }
          };
          Object.freeze(modules);
          for (const hh in modules) Object.freeze(modules[hh]);