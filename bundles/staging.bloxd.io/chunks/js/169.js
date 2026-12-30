export const id = 169;
export const ids = [169];
export const modules = {
    10197: (ww, dw, xw) => {
      xw.d(dw, {
        b: () => hw,
        d: () => Sw,
        f: () => bw,
        g: () => Jw,
        h: () => kw,
        k: () => Mw,
        m: () => Hw,
        n: () => Ww,
        r: () => Yw,
        s: () => iw
      });
      var sw = xw(10151),
        Kw = xw(10199);
      const ow = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        vw = new Set(["giveItem", "applyEffect"]);

      function Ow(ww) {
        return ww.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Ww(ww, dw) {
        const xw = [];
        let sw = 0,
          Kw = null,
          ow = dw;
        for (let vw = dw; vw < ww.length; vw++) {
          const dw = ww[vw];
          if (null !== Kw) "\\" === dw ? vw++ : dw === Kw && (Kw = null);
          else if ('"' === dw || "'" === dw || "`" === dw) Kw = dw;
          else if ("([{".includes(dw)) sw++;
          else if (")]}".includes(dw)) {
            if (0 === sw) return xw.push(ww.slice(ow, vw).trim()), xw;
            sw--
          } else "," === dw && 0 === sw && (xw.push(ww.slice(ow, vw).trim()), ow = vw + 1)
        }
        return null
      }

      function Sw(ww, dw) {
        var xw, sw, Kw, ow;
        const vw = null !== (xw = null !== (sw = null === (Kw = /^\[\s*(.*?)\s*\]$/.exec(null !== ww && void 0 !== ww ? ww : "")) || void 0 === Kw ? void 0 : Kw[1]) && void 0 !== sw ? sw : ww) && void 0 !== xw ? xw : "",
          Ow = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(vw);
        return null !== Ow ? Ow[2] : null !== (ow = dw.get(vw)) && void 0 !== ow ? ow : null
      }

      function Cw(ww) {
        const dw = /\bapi\.\w+\s*\(/.exec(ww);
        return null === dw ? null : Ww(ww, dw.index + dw[0].length)
      }

      function Hw(ww, dw, xw, sw) {
        var Kw, ow;
        const vw = null === (Kw = Cw(dw)) || void 0 === Kw ? void 0 : Kw[0];
        if (void 0 === ww || void 0 === vw) return !1;
        if (ww.replace(/\s+/g, "") === vw.replace(/\s+/g, "")) return !0;
        const Ow = null === (ow = sw.callbacks.find((ww => {
            let {
              name: dw
            } = ww;
            return dw === xw
          }))) || void 0 === ow ? void 0 : ow.params,
          Ww = (null !== Ow && void 0 !== Ow ? Ow : []).filter((ww => null !== ww && /player|id$|^p$/i.test(ww)));
        return void 0 !== Ow && 1 === Ww.length
      }

      function bw(ww, dw, xw) {
        let Cw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ww || null === dw || null === xw || void 0 === xw || ww.length > sw.t || /\breplace\b/i.test(dw)) return null;
        const bw = new Set(xw.callbacks.map((ww => {
            let {
              name: dw
            } = ww;
            return dw
          }))),
          mw = [...dw.matchAll(Kw.f)].map((ww => {
            let [dw] = ww;
            return dw
          })).filter((ww => bw.has(ww)));
        if (1 !== new Set(mw).size) return null;
        const Dw = mw[0],
          Yw = Qw(xw.constants);
        for (const sw of ww.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var tw;
          const dw = sw[1],
            bw = Ww(ww, sw.index + sw[0].length);
          if (null === bw) continue;
          const mw = Object.hasOwn(ow, dw) ? ow[dw] : void 0;
          if (void 0 !== mw) {
            var Mw;
            const ww = Sw(bw[mw], Yw),
              sw = null === ww ? void 0 : (null !== (Mw = xw.messages) && void 0 !== Mw ? Mw : []).find((xw => {
                var sw;
                const ow = void 0 === xw.line || null === (sw = /\bapi\.(\w+)/.exec(xw.line)) || void 0 === sw ? void 0 : sw[1];
                return (0, Kw.j)(xw.where) === Dw && !xw.text.includes("\u2026") && Ow(xw.text) === Ow(ww) && (void 0 === ow || ow === dw)
              }));
            var nw;
            if (void 0 !== sw) return {
              where: sw.where,
              line: null !== (nw = sw.line) && void 0 !== nw ? nw : null,
              text: sw.text
            };
            continue
          }
          if (!vw.has(dw)) continue;
          const Nw = bw.flatMap((ww => {
              const dw = Sw(ww, Yw);
              return null === dw ? [] : [dw]
            })),
            Pw = 0 === Nw.length ? void 0 : (null !== (tw = xw.calls) && void 0 !== tw ? tw : []).find((ww => ww.name === dw && (0, Kw.j)(ww.where) === Dw && ww.strings.join("\n") === Nw.join("\n") && (void 0 === ww.line || Hw(bw[0], ww.line, Dw, xw)) && (Cw || void 0 === ww.line || Iw(bw, ww.line, Yw, !0))));
          var Vw;
          if (void 0 !== Pw) return {
            where: Pw.where,
            line: null !== (Vw = Pw.line) && void 0 !== Vw ? Vw : null,
            text: Pw.strings.join(", ")
          }
        }
        return null
      }
      const mw = /^\s*api\.\w+\s*\(/,
        Dw = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Yw(ww, dw, xw) {
        if (null === ww || ww.length > sw.t) return null;
        const Kw = ww.split("\n"),
          ow = [],
          vw = [];
        let Ow = "";
        for (const sw of Kw) {
          const ww = tw(sw) && !nw(Ow) ? bw(sw, dw, xw) : null;
          null !== ww && Vw(sw, ww, xw) ? ow.push({
            line: sw.trim(),
            done: ww
          }) : vw.push(sw), "" === sw.trim() || /^\s*\/\//.test(sw) || (Ow = sw)
        }
        const Ww = vw.join("\n").trim(),
          Sw = Ww.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Cw = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Sw);
        return 0 !== ow.length && Cw ? {
          code: Ww,
          leftOut: ow
        } : null
      }

      function tw(ww) {
        const dw = mw.exec(ww);
        if (null === dw) return !1;
        const xw = Mw(ww, dw[0].length);
        return null !== xw && /^\s*;?\s*(?:\/\/.*)?$/.test(ww.slice(xw + 1))
      }

      function Mw(ww, dw) {
        let xw = 0,
          sw = null;
        for (let Kw = dw; Kw < ww.length; Kw++) {
          const dw = ww[Kw];
          if (null !== sw) "\\" === dw ? Kw++ : dw === sw && (sw = null);
          else if ('"' === dw || "'" === dw || "`" === dw) sw = dw;
          else if ("([{".includes(dw)) xw++;
          else if (")]}".includes(dw)) {
            if (0 === xw) return Kw;
            xw--
          }
        }
        return null
      }

      function nw(ww) {
        const dw = ww.replace(/\/\/.*$/, "").trim();
        return Dw.test(dw) && !/[{;]$/.test(dw)
      }

      function Vw(ww, dw, xw) {
        var sw, Kw;
        if (!vw.has(null !== (sw = qw(ww)) && void 0 !== sw ? sw : "") || null === dw.line) return !0;
        const ow = Cw(ww),
          Ow = Qw(null !== (Kw = null === xw || void 0 === xw ? void 0 : xw.constants) && void 0 !== Kw ? Kw : []);
        return null !== ow && Iw(ow, dw.line, Ow)
      }

      function Iw(ww, dw, xw) {
        var sw, Kw;
        let ow = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const vw = Cw(dw);
        if (null === vw) return !1;
        const Ow = null !== (sw = Nw[null !== (Kw = qw(dw)) && void 0 !== Kw ? Kw : ""]) && void 0 !== sw ? sw : [],
          Ww = ww => {
            var dw;
            return null !== (dw = Sw(ww, xw)) && void 0 !== dw ? dw : ww.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Cw = 1; Cw < Math.max(ww.length, vw.length); Cw++) {
          var Hw, bw;
          const dw = null !== (Hw = ww[Cw]) && void 0 !== Hw ? Hw : Ow[Cw],
            sw = null !== (bw = vw[Cw]) && void 0 !== bw ? bw : Ow[Cw];
          if (void 0 === dw || void 0 === sw) return !1;
          if ((!ow || null === Sw(dw, xw)) && Ww(dw) !== Ww(sw)) return !1
        }
        return !0
      }
      const Nw = {
          giveItem: [void 0, void 0, "1"]
        },
        Pw = {
          giveItem: 1,
          applyEffect: 1
        },
        yw = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        Ew = /`([^`\n]+)`/g,
        fw = 1e3;

      function Jw(ww, dw) {
        if (null === dw || void 0 === dw || ww.length > fw || !ww.includes("api.")) return null;
        const xw = new Set([...ww.matchAll(Kw.f)].map((ww => {
          let [dw] = ww;
          return dw
        })));
        if (xw.size > 1 || 0 === xw.size && !yw.test(ww)) return null;
        const sw = 1 === xw.size ? [...xw][0] : "onPlayerJoin",
          ow = Qw(dw.constants);
        for (const [, Cw] of ww.matchAll(Ew))
          for (const ww of Cw.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var vw;
            const xw = ww[1],
              Hw = Object.hasOwn(Pw, xw) ? Pw[xw] : void 0,
              bw = void 0 === Hw ? null : Ww(Cw, ww.index + ww[0].length),
              mw = null === bw || void 0 === Hw ? null : Sw(bw[Hw], ow);
            if (null === mw) continue;
            const Dw = (null !== (vw = dw.calls) && void 0 !== vw ? vw : []).find((ww => {
              var dw;
              return ww.name === xw && (0, Kw.j)(ww.where) === sw && (null === (dw = ww.strings[0]) || void 0 === dw ? void 0 : dw.trim().toLowerCase()) === mw.trim().toLowerCase()
            }));
            var Ow;
            if (void 0 !== Dw) return {
              where: Dw.where,
              line: null !== (Ow = Dw.line) && void 0 !== Ow ? Ow : null,
              text: Dw.strings[0]
            }
          }
        return null
      }
      const pw = 4,
        Tw = 2,
        Uw = 50;

      function iw(ww) {
        var dw, xw;
        if (null === ww || void 0 === ww) return null;
        const sw = (null !== (dw = ww.calls) && void 0 !== dw ? dw : []).flatMap((ww => {
            let {
              name: dw,
              strings: xw,
              where: sw
            } = ww;
            return "onPlayerJoin" !== (0, Kw.j)(sw) || void 0 === xw[0] ? [] : "giveItem" === dw ? [xw[0]] : "applyEffect" === dw ? [`the ${xw[0]} effect`] : []
          })),
          ow = (null !== (xw = ww.messages) && void 0 !== xw ? xw : []).filter((ww => {
            let {
              where: dw
            } = ww;
            return "onPlayerJoin" === (0, Kw.j)(dw)
          })).slice(0, Tw).map((ww => {
            let {
              text: dw
            } = ww;
            return JSON.stringify(dw.length > Uw ? `${dw.slice(0,Uw-1).trimEnd()}\u2026` : dw)
          })),
          vw = [...new Set(sw)].slice(0, pw),
          Ow = [...0 === vw.length ? [] : [`gives ${aw(vw)}`], ...0 === ow.length ? [] : [`says ${aw(ow)}`]];
        return 0 === Ow.length ? null : Ow.join(", and ")
      }

      function aw(ww) {
        var dw;
        return ww.length <= 1 ? null !== (dw = ww[0]) && void 0 !== dw ? dw : "" : `${ww.slice(0,-1).join(", ")} and ${ww[ww.length-1]}`
      }
      const Aw = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function jw(ww) {
        return new Set(ww.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ww => "" === ww || Aw.has(ww) ? [] : /^(?:minutes?|mins?)$/.test(ww) ? ["min"] : /^(?:seconds?|secs?)$/.test(ww) ? ["sec"] : [ww.length > 3 && ww.endsWith("s") && !ww.endsWith("ss") ? ww.slice(0, -1) : ww])))
      }

      function hw(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const sw = jw(ww),
          Kw = jw(dw);
        return sw.size >= 2 && sw.size >= xw * Kw.size && [...sw].every((ww => Kw.has(ww)))
      }

      function qw(ww) {
        var dw, xw;
        return void 0 === ww ? null : null !== (dw = null === (xw = /\bapi\.(\w+)/.exec(ww)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : null
      }
      const uw = .7,
        rw = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        lw = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function kw(ww, dw, xw, vw, Cw) {
        var Hw, mw;
        if (null === ww || null === dw || null === Cw || void 0 === Cw || ww.length > sw.t) return null;
        const Dw = (null !== (Hw = Cw.messages) && void 0 !== Hw ? Hw : []).filter((ww => !ww.text.includes("\u2026"))),
          Yw = Qw(Cw.constants),
          tw = [];
        for (const sw of ww.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const dw = sw[1],
            xw = Object.hasOwn(ow, dw) ? ow[dw] : void 0,
            Kw = void 0 === xw ? null : Ww(ww, sw.index + sw[0].length),
            vw = null === Kw || void 0 === xw ? null : Sw(Kw[xw], Yw);
          null !== vw && tw.push({
            name: dw,
            text: vw
          })
        }
        if (/\breplace\b/i.test(dw)) {
          var Mw, nw, Vw;
          const ww = null === (Mw = /`([^`\n]+)`/.exec(dw)) || void 0 === Mw || null === (nw = Mw[1]) || void 0 === nw ? void 0 : nw.replace(/\s+/g, " ").trim(),
            xw = void 0 === ww ? void 0 : Dw.find((dw => void 0 !== dw.line && dw.line.replace(/\s+/g, " ").trim() === ww));
          return void 0 !== xw && 1 === tw.length && qw(xw.line) === tw[0].name && hw(tw[0].text, xw.text, uw) && Ow(tw[0].text) !== Ow(xw.text) ? {
            kind: "sameWords",
            where: xw.where,
            line: null !== (Vw = xw.line) && void 0 !== Vw ? Vw : null,
            text: xw.text
          } : null
        }
        const Iw = new Set(Cw.callbacks.map((ww => {
            let {
              name: dw
            } = ww;
            return dw
          }))),
          Nw = new Set([...dw.matchAll(Kw.f)].map((ww => {
            let [dw] = ww;
            return dw
          })).filter((ww => Iw.has(ww))));
        if (1 !== Nw.size) return null;
        const Pw = [...Nw][0],
          yw = Dw.filter((ww => (0, Kw.j)(ww.where) === Pw));
        for (const {
            name: sw,
            text: Kw
          }
          of tw) {
          const ww = yw.find((ww => qw(ww.line) === sw && hw(Kw, ww.text) && Ow(Kw) !== Ow(ww.text)));
          var Ew;
          if (void 0 !== ww) return {
            kind: "sameWords",
            where: ww.where,
            line: null !== (Ew = ww.line) && void 0 !== Ew ? Ew : null,
            text: ww.text
          }
        }
        const fw = yw.find((ww => void 0 !== ww.line && /\bapi\.sendMessage\b/.test(ww.line))),
          Jw = rw.test(`${null!==xw&&void 0!==xw?xw:""}\n${vw}`);
        var pw;
        if ("onPlayerJoin" === Pw && void 0 !== fw && Jw && tw.some((ww => {
            let {
              name: dw
            } = ww;
            return "sendMessage" === dw
          }))) return {
          kind: "secondMessage",
          where: fw.where,
          line: null !== (pw = fw.line) && void 0 !== pw ? pw : null,
          text: fw.text
        };
        const Tw = (null !== (mw = Cw.calls) && void 0 !== mw ? mw : []).filter((ww => "giveItem" === ww.name && (0, Kw.j)(ww.where) === Pw && void 0 !== ww.strings[0]));
        return lw.test(null !== xw && void 0 !== xw ? xw : "") && ww.split("\n").some((ww => /\bapi\.giveItem\s*\(/.test(ww) && null !== bw(ww, dw, Cw, !0))) && Tw.length > 0 ? {
          kind: "gives",
          where: Pw,
          items: [...new Set(Tw.map((ww => ww.strings[0])))]
        } : null
      }

      function Qw(ww) {
        return new Map(ww.flatMap((ww => {
          var dw;
          let {
            name: xw,
            value: sw
          } = ww;
          const Kw = null === (dw = /^(["'`])(.*)\1$/.exec(sw)) || void 0 === dw ? void 0 : dw[2];
          return void 0 === Kw ? [] : [
            [xw, Kw]
          ]
        })))
      }
    },
    10199: (ww, dw, xw) => {
      xw.d(dw, {
        d: () => Kw,
        f: () => sw,
        j: () => ow,
        k: () => vw,
        n: () => Ow
      });
      const sw = /\b(?:on[A-Z]\w*|tick)\b/g,
        Kw = /tick|loop|update/i;

      function ow(ww) {
        return ww.split(" > ")[0].trim()
      }

      function vw(ww) {
        return ww.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ww => ww.split(">").map((ww => ww.trim()))))
      }

      function Ow(ww) {
        var dw;
        const xw = ww.trim(),
          sw = null === (dw = /^\((.*)\)$/.exec(xw)) || void 0 === dw ? void 0 : dw[1];
        if (void 0 === sw) return xw;
        let Kw = 0;
        for (const ow of sw)
          if (Kw += "(" === ow ? 1 : ")" === ow ? -1 : 0, Kw < 0) return xw;
        return sw.trim()
      }
    },
    10188: (ww, dw, xw) => {
      xw.d(dw, {
        e: () => fw,
        f: () => Jw
      });
      var sw = xw(10151),
        Kw = xw(8600);
      const ow = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        vw = /(<=|>=|<|>)\s*$/,
        Ow = /^\s*(<=|>=|<|>)(?![<>=])/,
        Ww = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Sw = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Cw = 50,
        Hw = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function bw(ww) {
        return ow.test(ww.split(".").pop())
      }

      function mw(ww, dw, xw) {
        let sw = 0,
          Kw = dw;
        for (; Kw >= 0 && Kw < ww.length; Kw += xw) {
          const dw = ww[Kw],
            ow = 1 === xw ? ")]}" : "([{";
          if ((1 === xw ? "([{" : ")]}").includes(dw)) sw++;
          else if (ow.includes(dw)) {
            if (0 === sw) break;
            sw--
          } else if (0 === sw) {
            const sw = 1 === xw ? ww.slice(Kw, Kw + 2) : ww.slice(Kw - 1, Kw + 1),
              ow = ">" === dw && "=" === ww[Kw - 1];
            if ("&&" === sw || "||" === sw || "?:,;".includes(dw) || "=" === dw && "<=" !== sw && ">=" !== sw || ow) break;
            if ("!" === dw && -1 === xw && "=" !== ww[Kw + 1]) return null
          }
        }
        const ow = (1 === xw ? ww.slice(dw, Kw) : ww.slice(Kw + 1, dw + 1)).trim();
        return "" === ow || ow.includes("\u2026") || 0 !== sw ? null : ow
      }
      const Dw = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Yw = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        tw = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        Mw = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function nw(ww) {
        return ww.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function Vw(ww) {
        const dw = nw(ww);
        return /^(?:cost|price)$/.test(dw.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(dw[0]) || /^(?:needed|required)$/.test(dw.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const Iw = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Nw = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Pw = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function yw(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          vw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (dw.length > Cw) return null;
        if (sw) return {
          hint: `a bigger ${ww} makes \`${dw}\` true later, so it lasts longer`,
          ...Dw
        };
        const Ow = `a bigger ${ww} makes \`${dw}\` true ${xw?"more":"less"} often`,
          Ww = function(ww, dw, xw, sw) {
            var Kw, ow;
            if (null === dw || ! function(ww) {
                const dw = nw(ww);
                return dw.includes("void") || dw.includes("height") || "y" === dw.at(-1) && dw.some((ww => Pw.test(ww)))
              }(ww) || !Nw.test(dw)) return null;
            const [vw, Ow] = sw ? ["sooner", "later"] : ["later", "sooner"], Ww = null !== xw && /^-?\d+(?:\.\d+)?$/.test(xw.trim()) ? Number(xw) : null, Sw = null !== (Kw = null === xw || void 0 === xw || null === (ow = xw.trim().split(".")[1]) || void 0 === ow ? void 0 : ow.length) && void 0 !== Kw ? Kw : 0, Cw = ww => Number(((null !== Ww && void 0 !== Ww ? Ww : 0) + ww).toFixed(Sw)), Hw = null === Ww ? "" : ` (${Cw(3)} ${vw} than ${Ww}, ${Cw(-3)} ${Ow})`;
            return {
              bigger: `higher = players are caught ${vw}`,
              smaller: `lower = players are caught ${Ow}`,
              example: Hw
            }
          }(ww, Kw, ow, xw !== vw);
        var Sw;
        return null === Ww ? xw && null !== Kw && Mw.test(Kw) ? {
          hint: Ow,
          ...tw
        } : {
          hint: Ow,
          ...null !== (Sw = Vw(ww)) && void 0 !== Sw ? Sw : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${Ow}: ${Ww.bigger}${Ww.example}`,
          bigger: Ww.bigger,
          smaller: Ww.smaller
        }
      }

      function Ew(ww, dw) {
        const xw = (0, sw.h)(ww);
        if (function(ww, dw) {
            const xw = new RegExp(`^\\s*${(0,sw.h)(ww)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...dw.matchAll(/\bsetTimeout\s*\(/g)].some((ww => {
              const sw = function(ww, dw) {
                let xw = 0,
                  sw = null,
                  Kw = -1;
                for (let ow = dw; ow < ww.length; ow++) {
                  const dw = ww[ow];
                  if (null !== sw) "\\" === dw ? ow++ : dw === sw && (sw = null);
                  else if ('"' === dw || "'" === dw || "`" === dw) sw = dw;
                  else if ("([{".includes(dw)) xw++;
                  else if (")]}".includes(dw)) {
                    if (0 === xw) return -1 === Kw ? null : ww.slice(Kw + 1, ow);
                    xw--
                  } else "," === dw && 0 === xw && (Kw = ow)
                }
                return null
              }(dw, ww.index + ww[0].length);
              return null !== sw && xw.test(sw)
            }))
          }(ww, dw)) return {
          hint: `a bigger ${ww} makes the wait before it runs longer`,
          ...Yw
        };
        const Kw = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${xw}(?![\\w$])(?!\\s*[/-])`);
        return bw(ww) && Kw.test(dw) ? {
          hint: `a bigger ${ww} makes it last longer`,
          ...Dw
        } : null
      }

      function fw(ww, dw) {
        var xw;
        return null !== (xw = function(ww, dw, xw) {
          const ow = `${(0,sw.h)(ww)}(?![\\w$])`,
            Cw = ww => (0, Kw.h)(ww, new RegExp(ow), Kw.r).length > 0;
          for (const sw of (0, Kw.h)(dw, new RegExp(ow, "g"), Kw.r)) {
            const ow = dw.slice(0, sw.index),
              Dw = dw.slice(sw.index + ww.length),
              Yw = (0, Kw.h)(ow, vw, (0, Kw.n)("<>=!"))[0];
            if (void 0 !== Yw && Ww.test(Dw)) {
              const sw = Yw[1],
                Kw = mw(dw, ow.length - Yw[0].length - 1, -1);
              if (null !== Kw && !Cw(Kw)) {
                const dw = sw.startsWith(">") && bw(ww) && Hw.test(Kw);
                return yw(ww, `${Kw} ${sw} ${ww}`, sw.startsWith("<"), dw, Kw, xw, Iw.test(Dw))
              }
            }
            const tw = Ow.exec(Dw);
            if (null !== tw && Sw.test(ow)) {
              const Kw = tw[1],
                ow = mw(dw, sw.index + ww.length + tw[0].length, 1);
              if (null !== ow && !Cw(ow)) return yw(ww, `${ww} ${Kw} ${ow}`, Kw.startsWith(">"), !1, ow, xw, Iw.test(Dw))
            }
          }
          return null
        }(ww, dw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== xw ? xw : Ew(ww, dw)
      }

      function Jw(ww, dw) {
        var xw, sw;
        return null !== (xw = null === (sw = fw(ww, dw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === sw ? void 0 : sw.hint) && void 0 !== xw ? xw : null
      }
    },
    10181: (ww, dw, xw) => {
        xw.d(dw, {
          A: () => tw,
          D: () => zw,
          F: () => nw,
          e: () => Dw,
          g: () => Cw,
          k: () => Qw,
          l: () => uw,
          n: () => Ww,
          p: () => Uw,
          q: () => aw,
          s: () => Pw,
          t: () => Lw,
          x: () => hw,
          y: () => Yw
        });
        var sw = xw(10188),
          Kw = xw(10197),
          ow = xw(10206);
        const vw = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          Ow = /[\u0000-\u001f\u007f-\u009f]/g;

        function Ww(ww, dw) {
          const xw = ww.replace(vw, "").replace(Ow, " ").replace(/\s+/g, " ").trim();
          return xw.length > dw ? `${Sw(xw,dw-1).trimEnd()}\u2026` : xw
        }

        function Sw(ww, dw) {
          const xw = ww.charCodeAt(dw - 1);
          return ww.slice(0, xw >= 55296 && xw <= 56319 ? dw - 1 : dw)
        }

        function Cw(ww, dw) {
          return ww.length <= dw ? ww : `${Sw(ww,Math.max(0,dw-1))}\u2026`
        }
        const Hw = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          bw = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          mw = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Dw(ww) {
          var dw, xw, sw, Kw;
          const ow = Ww(ww, 1 / 0);
          if ("" === ow) return "empty";
          const vw = null !== (dw = null === (xw = ow.match(Hw)) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0,
            Ow = null !== (sw = null === (Kw = ow.match(mw)) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0;
          return vw > 0 && (bw.test(ow) ? vw >= Ow : vw >= 2 && vw > Ow) ? "updateNotes" : "description"
        }

        function Yw(ww) {
          return `game-text-${ww}`
        }

        function tw() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const Mw = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function nw(ww, dw) {
          let xw = dw;
          for (let sw = ""; xw !== sw;) sw = xw, xw = xw.replace(Mw, "");
          return `<${ww}>\n${xw}\n</${ww}>`
        }
        const Vw = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          Iw = .15,
          Nw = 100,
          Pw = "Messages my game sends";

        function yw(ww) {
          return ww.map((ww => {
                let {
                  text: dw,
                  where: xw,
                  line: sw
                } = ww;
                return void 0 === sw ? `- ${xw}: ${JSON.stringify(Cw(dw,Nw))}` : `- ${xw}, current line ${Kw=sw,Kw.includes("`")?`\`\` ${Kw} \`\``: `\`${Kw}\``
              }
              `;var Kw}))}const Ew=/[<>*/%+]|-\s*[\w(]|[!=]==?/,fw=.2;function Jw(ww){return ww>=1e3?Math.round(ww/100)/10+"k":String(ww)}function pw(ww,dw){return ww.length>dw?`
              $ {
                Sw(ww, dw - 2)
              }
              \u2026.
              `:ww}function Tw(ww,dw,xw){const sw=[];let Kw=0;for(const[ow,vw]of ww.entries()){const Ow=ww.length-ow-1,Ww=Ow>0?xw(Ow).length+1:0;if(Kw+vw.length+1+Ww>dw){const Kw=ww.length-ow;return 0===sw.length&&xw(Kw).length>dw?[]:[...sw,xw(Kw)]}sw.push(vw),Kw+=vw.length+1}return sw}const Uw=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),iw=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],aw=Object.fromEntries(iw.map((ww=>{let{callback:dw,params:xw}=ww;return[dw,xw]}))),Aw=2;function jw(ww,dw){const xw=[];for(const sw of(null!==dw&&void 0!==dw?dw:[]).slice(0,Aw)){if(null===sw)break;xw.push(sw)}return 0===xw.length?ww:`
              $ {
                ww
              }($ {
                xw.join(", ")
              })`}function hw(ww,dw){let xw=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const sw=new Map(ww.callbacks.map((ww=>{let{name:dw,params:xw}=ww;return[dw,xw]}))),Kw=[...dw,...sw.keys()].join(" "),ow=iw.filter((ww=>{let{callback:dw,pattern:ow,isOnlyDefined:vw}=ww;return(!xw||"tick"!==dw)&&(sw.has(dw)||!0!==vw&&(void 0===ow||ow.test(Kw)))})),vw=uw(ww),Ow=ow.map((ww=>{let{callback:dw,action:xw,params:Kw}=ww;const ow=sw.has(dw),Ow=sw.get(dw),Ww=jw(dw,ow?Ow:Kw),Sw=ow&&0===(null===Ow||void 0===Ow?void 0:Ow.length)&&Kw.length>0?`, add its parameter$ {
                1 === Kw.length ? "" : "s"
              }
              $ {
                Kw.join(", ")
              }
              `:"";return`
              $ {
                Ww
              }($ {
                  xw
                }
                $ {
                  ow || vw ? "" : ", not in my code yet"
                }
                $ {
                  Sw
                })`})),Ww=xw?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                Ow.join(", ")
              }.$ {
                Ww
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const qw=/past \d+k characters|don'
              t parse / ;

              function uw(ww) {
                return ww.omitted.some((ww => qw.test(ww)))
              }
              const rw = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), lw = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, kw = /snapshot|balance|heartbeat|periodic|autosave/i;

              function Qw(ww, dw, xw) {
                var sw;
                const Kw = (null !== (sw = null === xw || void 0 === xw ? void 0 : xw.events) && void 0 !== sw ? sw : []).filter((dw => dw.isLiteralType && dw.eventType.toLowerCase() === ww.toLowerCase()));
                return Kw.length > 0 && Kw.every((ww => {
                  let {
                    where: dw,
                    guard: xw
                  } = ww;
                  const sw = dw.split(" > ")[0];
                  return rw.has(sw) || "tick" === dw && (null === xw || lw.test(xw))
                })) ? "timed" : kw.test(ww) || kw.test(dw) ? "named" : null
              }

              function Rw(ww) {
                return `fires when: ${ww.where}${null===ww.guard?"":` if ${ww.guard}`}`
              }

              function zw(ww, dw, xw) {
                var Kw;
                let vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dw.length;
                const Ow = ww => Math.floor(xw * Vw[ww]),
                  Ww = [],
                  Sw = ww.sources.map((ww => `${ww.name} (${Jw(ww.chars)} characters)`)),
                  Hw = `Code: ${Jw(ww.totalChars)} characters, ${ww.codeBlockCount} code block${1===ww.codeBlockCount?"":"s"}, ${ww.style}. Largest: ${Sw.join(", ")}.`;
                Ww.push(pw(Hw, Ow("sources")));
                const bw = new Map;
                for (const sw of ww.events) {
                  var mw;
                  const ww = sw.isLiteralType ? sw.eventType : `(${sw.eventType})`;
                  bw.set(ww, [...null !== (mw = bw.get(ww)) && void 0 !== mw ? mw : [], sw])
                }
                const Dw = new Map([...bw].map((ww => {
                    let [dw, xw] = ww;
                    return [dw.toLowerCase(), {
                      eventType: dw,
                      events: xw
                    }]
                  }))),
                  Yw = new Set;
                let tw = !1;
                const Mw = ww => {
                    const dw = bw.has(ww) ? {
                      eventType: ww,
                      events: bw.get(ww)
                    } : Dw.get(ww.toLowerCase());
                    return void 0 === dw ? tw = !0 : Yw.add(dw.eventType), dw
                  },
                  nw = dw.slice(0, vw).map((ww => {
                    let {
                      eventType: dw
                    } = ww;
                    const xw = Mw(dw);
                    return void 0 === xw ? `- ${dw}: not in the current code` : `- ${dw}: ${function(ww){const dw=ww.map(Rw),xw=[...new Set(ww.flatMap((ww=>null===ww.numberExpression?[]:[ww.numberExpression])))],sw=[...new Set(ww.flatMap((ww=>null===ww.valueExpression?[]:[ww.valueExpression])))];return[...dw,...sw.length>0?[`value = ${sw.join(" or ")}`]:[],...xw.length>0?[`number = ${xw.join(" or ")}`]:[],...ww.some((ww=>!ww.hasPosition))?[]:["with a position"]].join("; ")}(xw.events)}`
                  }));
                for (const {
                    eventType: sw
                  }
                  of dw.slice(vw)) Mw(sw);
                nw.length > 0 && Ww.push("Events in my data, and where my code sends them:", ...Tw(nw, Ow("events"), (ww => `- and ${ww} more`)));
                const iw = [...bw.keys()].filter((ww => !Yw.has(ww) && (!tw || bw.get(ww).some((ww => ww.isLiteralType)))));
                if (iw.length > 0) {
                  const ww = `Events my code already sends that my data doesn't show yet, so they are built already: ${iw.join(", ")}.`;
                  Ww.push(pw(ww, Ow("codeOnlyEvents")))
                }
                if (ww.analyticsHelpers.length > 0 && Ww.push(`My code sends events through its own function${1===ww.analyticsHelpers.length?"":"s"} ${ww.analyticsHelpers.join(", ")}.`), Ww.push(ww.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), ww.callbacks.length > 0) {
                  const dw = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ww.callbacks.map((ww=>{const dw=[Uw.get(ww.name),ww.chars>0?`${Jw(ww.chars)} characters`:void 0].filter((ww=>void 0!==ww)),xw=jw(ww.name,ww.params);return dw.length>0?`${xw} (${dw.join(", ")})`:xw})).join(", ")}.`;
                  Ww.push(pw(dw, Ow("callbacks")))
                } else Ww.push("My code defines no game callbacks.");
                const aw = null !== (Kw = ww.messages) && void 0 !== Kw ? Kw : [];
                let Aw = Ow("playerText");
                if (aw.length > 0) {
                  const ww = [`${Pw} players, with where and its current line if known:`, ...Tw(yw(aw), Math.floor(xw * Iw), (ww => `- and ${ww} more`))];
                  Ww.push(...ww), Aw -= ww.join("\n").length + 1
                }
                const hw = aw.map((ww => {
                    let {
                      text: dw
                    } = ww;
                    return dw.toLowerCase()
                  })),
                  qw = ww.playerText.filter((ww => {
                    const dw = ww.toLowerCase().trim();
                    return !hw.some((ww => ww.includes(dw)))
                  })).map((ww => `- ${JSON.stringify(Cw(ww,Nw))}`)),
                  uw = aw.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                qw.length > 0 && Aw > uw.length && Ww.push(uw, ...Tw(qw, Aw, (ww => `- and ${ww} more`)));
                const rw = 0 === ww.omitted.length ? null : pw(`Left out of this summary of my code: ${ww.omitted.join("; ")}.`, Ow("notes")),
                  lw = xw - Ww.join("\n").length - 1 - (null === rw ? 0 : rw.length + 1);
                return Ww.push(... function(ww, dw) {
                  let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw;
                  const Kw = ww.map((ww => {
                      let {
                        name: dw,
                        value: xw,
                        declaredWith: sw
                      } = ww;
                      const Kw = (0, ow.l)(dw);
                      return null !== Kw ? `${Kw.object} { ${Kw.key}: ${xw} }` : `${void 0===sw?"":`${sw} `}${dw} = ${xw}`
                    })),
                    vw = ww.map((ww => void 0 === ww.usedIn ? null : (0, sw.f)(ww.name, ww.usedIn, ww.value))),
                    Ow = dw => null !== vw[dw] ? 2 : Number(Ew.test(ww[dw].usedIn)),
                    Ww = ww.map(((ww, dw) => ({
                      index: dw,
                      usedIn: ww.usedIn
                    }))).filter((ww => {
                      let {
                        usedIn: dw
                      } = ww;
                      return void 0 !== dw
                    })).sort(((ww, dw) => Ow(ww.index) - Ow(dw.index) || dw.index - ww.index)),
                    Sw = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let sw = 0; sw < Ww.length; sw++) {
                    const xw = new Set(Ww.slice(0, sw).map((ww => {
                        let {
                          index: dw
                        } = ww;
                        return dw
                      }))),
                      ow = ww.map(((ww, dw) => {
                        if (void 0 === ww.usedIn || xw.has(dw)) return `- ${Kw[dw]}`;
                        const sw = vw[dw];
                        return null === sw ? `- ${Kw[dw]}, used in: ${ww.usedIn}` : `- ${Kw[dw]}, used in: ${ww.usedIn.replace(/;$/,"")}. So ${sw}`
                      }));
                    if ([Sw, ...ow].join("\n").length <= dw) return [Sw, ...ow]
                  }
                  const Cw = Tw(Kw, Math.min(dw, xw) - 40, (ww => `and ${ww} more`));
                  return 0 === Cw.length ? [] : [`Constants my code is tuned by: ${Gw(Cw).join("; ")}.`]
                }(ww.constants, Math.max(Ow("constants"), Math.min(lw, Math.floor(xw * fw))), Ow("constants"))), null !== rw && Ww.push(rw), Ww
              }
              const ew = /^(.+?) \{ (.*) \}$/;

              function Gw(ww) {
                const dw = [];
                let xw = null;
                for (const Kw of ww) {
                  var sw;
                  const ww = ew.exec(Kw);
                  null === ww || (null === (sw = xw) || void 0 === sw ? void 0 : sw.object) !== ww[1] ? (xw = null === ww ? null : {
                    object: ww[1],
                    properties: [ww[2]]
                  }, dw.push(Kw)) : (xw.properties.push(ww[2]), dw[dw.length - 1] = `${xw.object} { ${xw.properties.join(", ")} }`)
                }
                return dw
              }
              const Fw = 8, Zw = 4, Xw = 4, Bw = 60;

              function Lw(ww, dw) {
                var xw, sw, ow;
                const vw = [],
                  Ow = dw.slice(0, Fw).map((ww => {
                    let {
                      eventType: dw,
                      values: xw
                    } = ww;
                    const sw = (null !== xw && void 0 !== xw ? xw : []).filter((ww => "" !== ww)),
                      Kw = sw.slice(0, Zw).join(", ");
                    return 0 === sw.length ? dw : `${dw} (${Kw}${sw.length>Zw?", \u2026":""})`
                  })),
                  Ww = new Set(dw.map((ww => {
                    let {
                      eventType: dw
                    } = ww;
                    return dw.toLowerCase()
                  }))),
                  Sw = (null !== (xw = null === ww || void 0 === ww ? void 0 : ww.events) && void 0 !== xw ? xw : []).filter((ww => ww.isLiteralType && !Ww.has(ww.eventType.toLowerCase()))).map((ww => ww.eventType)),
                  Hw = [...Ow, ...new Set(Sw)].slice(0, Fw + 2);
                Hw.length > 0 && vw.push(`- Logs these custom events: ${Hw.join(", ")}.`);
                const bw = (0, Kw.s)(ww);
                if (null !== bw && vw.push(`- When a player joins (onPlayerJoin), my code already ${bw}.`), null !== ww && 0 === (null !== (sw = null === (ow = ww.messages) || void 0 === ow ? void 0 : ow.length) && void 0 !== sw ? sw : 0)) {
                  const dw = ww.playerText.slice(0, Xw).map((ww => JSON.stringify(Cw(ww, Bw))));
                  dw.length > 0 && vw.push(`- Already shows players messages like ${dw.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return vw
              }
            }, 10206: (ww, dw, xw) => {
              xw.d(dw, {
                B: () => Sw,
                d: () => Ww,
                f: () => Pw,
                i: () => tw,
                l: () => Ow,
                o: () => Kw,
                r: () => vw,
                u: () => mw,
                v: () => Cw,
                z: () => bw
              });
              const sw = [{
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
                Kw = new Set(sw.map((ww => {
                  let {
                    call: dw
                  } = ww;
                  return /^api\.(\w+)/.exec(dw)[1]
                }))),
                ow = "Game API calls";

              function vw() {
                return [`${ow}, the only ones your code may use (playerId: the player, as my callback names it):`, ...sw.map((ww => {
                  let {
                    call: dw,
                    does: xw
                  } = ww;
                  return `- \`${dw}\`: ${xw}`
                }))]
              }

              function Ow(ww) {
                const dw = ww.lastIndexOf(".");
                return -1 === dw ? null : {
                  object: ww.slice(0, dw),
                  key: ww.slice(dw + 1)
                }
              }

              function Ww(ww) {
                const dw = new Map;
                for (const {
                    name: ow
                  }
                  of ww) {
                  var xw, sw, Kw;
                  const ww = null !== (xw = null === (sw = Ow(ow)) || void 0 === sw ? void 0 : sw.key) && void 0 !== xw ? xw : ow;
                  dw.set(ww, (null !== (Kw = dw.get(ww)) && void 0 !== Kw ? Kw : 0) + 1)
                }
                return dw
              }

              function Sw(ww, dw) {
                var xw;
                const sw = null === (xw = Ow(ww)) || void 0 === xw ? void 0 : xw.key;
                return void 0 !== sw && 1 === dw.get(sw) ? sw : null
              }

              function Cw(ww) {
                const dw = ww.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(dw) ? Number(dw.replace(/_/g, "")) : null
              }

              function Hw(ww) {
                const {
                  name: dw,
                  value: xw,
                  declaredWith: sw,
                  isOwnLine: Kw
                } = ww;
                if (void 0 === sw || !0 !== Kw || xw.includes("\u2026") || /^["'`]/.test(xw)) return null;
                const ow = Ow(dw);
                return null === ow ? `${sw} ${dw} = ${xw}` : `${ow.key}: ${xw},`
              }

              function bw(ww) {
                return null === ww || void 0 === ww ? null : new Map(ww.constants.flatMap((ww => {
                  const dw = Hw(ww);
                  return null === dw ? [] : [
                    [ww.name, dw]
                  ]
                })))
              }

              function mw(ww) {
                const dw = Hw(ww);
                if (null === dw) return null;
                const xw = Ow(ww.name);
                return `current line \`${dw}\`${null===xw?"":` inside \`${xw.object}\``}`
              }
              const Dw = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Yw = 200;

              function tw(ww) {
                const dw = ww.length > Yw ? null : Dw.exec(ww.trim());
                return null === dw ? null : {
                  path: dw[2],
                  value: dw[3].trim()
                }
              }
              const Mw = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                nw = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                Vw = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                Iw = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Nw = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Pw(ww, dw, xw, sw) {
                var Kw, ow, vw;
                let Ww = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Sw = ww.split("\n").filter((ww => "" !== ww.trim())),
                  Cw = 1 === Sw.length ? Sw[0].trim() : "",
                  Hw = Cw.length > Yw ? null : Dw.exec(Cw);
                if (null === Hw) return {
                  code: ww,
                  where: dw
                };
                const [, bw, mw, tw] = Hw, Pw = Ow(mw), Ew = null !== (Kw = null === Pw || void 0 === Pw ? void 0 : Pw.key) && void 0 !== Kw ? Kw : mw, fw = `${Ew}: ${tw.trim()},`, Jw = null === dw || null === (ow = Vw.exec(dw)) || void 0 === ow ? void 0 : ow[1];
                if (null !== Pw && void 0 !== Jw && !yw(Jw, Pw.object)) return {
                  code: ww,
                  where: dw
                };
                if (null !== dw && (null === (vw = Mw.exec(dw)) || void 0 === vw ? void 0 : vw[1]) === Ew) return {
                  code: fw,
                  where: dw
                };
                const pw = null === dw ? null : nw.exec(dw);
                if (null === Pw && void 0 === bw && (null === pw || void 0 === pw ? void 0 : pw[2]) === mw) return {
                  code: `${pw[1]} ${mw} = ${tw.trim()}`,
                  where: dw
                };
                if (null === Pw || !0 !== (null === xw || void 0 === xw ? void 0 : xw.has(mw))) return {
                  code: ww,
                  where: dw
                };
                if (!(null === dw || /\breplace the line\b/i.test(dw) || [...dw.matchAll(Nw)].some((ww => {
                    let [dw] = ww;
                    return yw(dw, Pw.object)
                  })))) return {
                  code: ww,
                  where: dw
                };
                const Tw = null === Ww || void 0 === Ww ? void 0 : Ww.get(mw),
                  Uw = null === dw ? null : Iw.exec(dw),
                  iw = void 0 !== Tw && Tw.startsWith(`${Ew}:`) ? Tw : null !== Uw && Uw[1] === mw ? `${Ew}: ${Uw[2].trim()},` : null;
                return null !== iw ? {
                  code: fw,
                  where: `${sw("Replace the line")} \`${iw}\` ${sw("inside")} \`${Pw.object}\``
                } : {
                  code: fw,
                  where: void 0 === Jw ? `${sw("Replace the line starting")} \`${Ew}:\` ${sw("inside")} \`${Pw.object}\`` : dw
                }
              }

              function yw(ww, dw) {
                return ww === dw || dw.startsWith(`${ww}.`)
              }
            }, 10151: (ww, dw, xw) => {
              xw.d(dw, {
                A: () => tw,
                D: () => Vw,
                E: () => Nw,
                I: () => nw,
                L: () => Hw,
                P: () => Sw,
                S: () => mw,
                b: () => Dw,
                e: () => Ow,
                h: () => vw,
                j: () => Yw,
                l: () => bw,
                n: () => Cw,
                q: () => ow,
                t: () => Kw,
                u: () => Iw,
                y: () => Pw
              });
              var sw = xw(8600);
              const Kw = 2e3,
                ow = 2e4;

              function vw(ww) {
                return ww.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function Ow(ww) {
                return ww.replace(/\$/g, "\\$")
              }
              const Ww = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Sw(ww, dw) {
                Ww.lastIndex = dw;
                const xw = Ww.exec(ww);
                return xw.index + xw[0].length
              }

              function Cw(ww) {
                return (0, sw.F)(ww, /\s+/g, (0, sw.z)(".!?")).flatMap((ww => ww.split("\n")))
              }

              function Hw(ww, dw) {
                let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw;
                const sw = [...ww.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ww => ww.index)),
                  Kw = sw.filter((ww => ww < dw)),
                  ow = sw.find((ww => ww >= xw));
                return [0 === Kw.length ? 0 : Kw.at(-1) + 1, void 0 === ow ? ww.length : ow + 1]
              }

              function bw(ww, dw) {
                const xw = ww.charCodeAt(dw - 1);
                return ww.slice(0, dw > 0 && dw < ww.length && xw >= 55296 && xw <= 56319 ? dw - 1 : dw)
              }

              function mw(ww, dw) {
                return `${dw}${ww.replace(/\\/g,"\\\\").split(dw).join(`\\${dw}`)}${dw}`
              }

              function Dw(ww) {
                return ww.charAt(0).toUpperCase() + ww.slice(1)
              }

              function Yw(ww) {
                return Math.round(ww).toLocaleString("en-US")
              }

              function tw(ww) {
                return ww.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ww => "" !== ww))
              }
              const Mw = 3;

              function nw(ww, dw) {
                return tw(ww).filter((ww => ww.length >= Mw && !/\d/.test(ww))).map((ww => `${ww} ${dw}`))
              }

              function Vw(ww) {
                return ww.split(/[\s:_]+/).filter((ww => "" !== ww)).map(vw).join("[`:_\\s]+")
              }

              function Iw(ww) {
                return tw(ww.split(".").pop())
              }

              function Nw(ww) {
                return ww.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Pw(ww) {
                let dw = null;
                return () => {
                  const xw = dw ??= ww();
                  return xw.catch((() => {
                    dw === xw && (dw = null)
                  })), xw
                }
              }
            }
          };
          Object.freeze(modules);
          for (const ww in modules) Object.freeze(modules[ww]);