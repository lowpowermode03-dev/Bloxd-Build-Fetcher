export const id = 159;
export const ids = [159];
export const modules = {
    9568: (EE, mE, XE) => {
      XE.d(mE, {
        e: () => KE,
        h: () => qE,
        i: () => cE,
        k: () => zE,
        m: () => FE,
        n: () => PE,
        o: () => IE,
        q: () => DE,
        r: () => eE,
        v: () => sE
      });
      var uE = XE(9525),
        OE = XE(9575);
      const pE = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        lE = new Set(["giveItem", "applyEffect"]);

      function UE(EE) {
        return EE.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function DE(EE, mE) {
        const XE = [];
        let uE = 0,
          OE = null,
          pE = mE;
        for (let lE = mE; lE < EE.length; lE++) {
          const mE = EE[lE];
          if (null !== OE) "\\" === mE ? lE++ : mE === OE && (OE = null);
          else if ('"' === mE || "'" === mE || "`" === mE) OE = mE;
          else if ("([{".includes(mE)) uE++;
          else if (")]}".includes(mE)) {
            if (0 === uE) return XE.push(EE.slice(pE, lE).trim()), XE;
            uE--
          } else "," === mE && 0 === uE && (XE.push(EE.slice(pE, lE).trim()), pE = lE + 1)
        }
        return null
      }

      function qE(EE, mE) {
        var XE, uE, OE, pE;
        const lE = null !== (XE = null !== (uE = null === (OE = /^\[\s*(.*?)\s*\]$/.exec(null !== EE && void 0 !== EE ? EE : "")) || void 0 === OE ? void 0 : OE[1]) && void 0 !== uE ? uE : EE) && void 0 !== XE ? XE : "",
          UE = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(lE);
        return null !== UE ? UE[2] : null !== (pE = mE.get(lE)) && void 0 !== pE ? pE : null
      }

      function CE(EE) {
        const mE = /\bapi\.\w+\s*\(/.exec(EE);
        return null === mE ? null : DE(EE, mE.index + mE[0].length)
      }

      function IE(EE, mE, XE, uE) {
        var OE, pE;
        const lE = null === (OE = CE(mE)) || void 0 === OE ? void 0 : OE[0];
        if (void 0 === EE || void 0 === lE) return !1;
        if (EE.replace(/\s+/g, "") === lE.replace(/\s+/g, "")) return !0;
        const UE = null === (pE = uE.callbacks.find((EE => {
            let {
              name: mE
            } = EE;
            return mE === XE
          }))) || void 0 === pE ? void 0 : pE.params,
          DE = (null !== UE && void 0 !== UE ? UE : []).filter((EE => null !== EE && /player|id$|^p$/i.test(EE)));
        return void 0 !== UE && 1 === DE.length
      }

      function cE(EE, mE, XE) {
        let CE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === EE || null === mE || null === XE || void 0 === XE || EE.length > uE.t || /\breplace\b/i.test(mE)) return null;
        const cE = new Set(XE.callbacks.map((EE => {
            let {
              name: mE
            } = EE;
            return mE
          }))),
          LE = [...mE.matchAll(OE.e)].map((EE => {
            let [mE] = EE;
            return mE
          })).filter((EE => cE.has(EE)));
        if (1 !== new Set(LE).size) return null;
        const ME = LE[0],
          eE = wE(XE.constants);
        for (const uE of EE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var AE;
          const mE = uE[1],
            cE = DE(EE, uE.index + uE[0].length);
          if (null === cE) continue;
          const LE = Object.hasOwn(pE, mE) ? pE[mE] : void 0;
          if (void 0 !== LE) {
            var PE;
            const EE = qE(cE[LE], eE),
              uE = null === EE ? void 0 : (null !== (PE = XE.messages) && void 0 !== PE ? PE : []).find((XE => {
                var uE;
                const pE = void 0 === XE.line || null === (uE = /\bapi\.(\w+)/.exec(XE.line)) || void 0 === uE ? void 0 : uE[1];
                return (0, OE.f)(XE.where) === ME && !XE.text.includes("\u2026") && UE(XE.text) === UE(EE) && (void 0 === pE || pE === mE)
              }));
            var oE;
            if (void 0 !== uE) return {
              where: uE.where,
              line: null !== (oE = uE.line) && void 0 !== oE ? oE : null,
              text: uE.text
            };
            continue
          }
          if (!lE.has(mE)) continue;
          const yE = cE.flatMap((EE => {
              const mE = qE(EE, eE);
              return null === mE ? [] : [mE]
            })),
            bE = 0 === yE.length ? void 0 : (null !== (AE = XE.calls) && void 0 !== AE ? AE : []).find((EE => EE.name === mE && (0, OE.f)(EE.where) === ME && EE.strings.join("\n") === yE.join("\n") && (void 0 === EE.line || IE(cE[0], EE.line, ME, XE)) && (CE || void 0 === EE.line || TE(cE, EE.line, eE, !0))));
          var JE;
          if (void 0 !== bE) return {
            where: bE.where,
            line: null !== (JE = bE.line) && void 0 !== JE ? JE : null,
            text: bE.strings.join(", ")
          }
        }
        return null
      }
      const LE = /^\s*api\.\w+\s*\(/,
        ME = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function eE(EE, mE, XE) {
        if (null === EE || EE.length > uE.t) return null;
        const OE = EE.split("\n"),
          pE = [],
          lE = [];
        let UE = "";
        for (const uE of OE) {
          const EE = AE(uE) && !oE(UE) ? cE(uE, mE, XE) : null;
          null !== EE && JE(uE, EE, XE) ? pE.push({
            line: uE.trim(),
            done: EE
          }) : lE.push(uE), "" === uE.trim() || /^\s*\/\//.test(uE) || (UE = uE)
        }
        const DE = lE.join("\n").trim(),
          qE = DE.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          CE = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(qE);
        return 0 !== pE.length && CE ? {
          code: DE,
          leftOut: pE
        } : null
      }

      function AE(EE) {
        const mE = LE.exec(EE);
        if (null === mE) return !1;
        const XE = PE(EE, mE[0].length);
        return null !== XE && /^\s*;?\s*(?:\/\/.*)?$/.test(EE.slice(XE + 1))
      }

      function PE(EE, mE) {
        let XE = 0,
          uE = null;
        for (let OE = mE; OE < EE.length; OE++) {
          const mE = EE[OE];
          if (null !== uE) "\\" === mE ? OE++ : mE === uE && (uE = null);
          else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
          else if ("([{".includes(mE)) XE++;
          else if (")]}".includes(mE)) {
            if (0 === XE) return OE;
            XE--
          }
        }
        return null
      }

      function oE(EE) {
        const mE = EE.replace(/\/\/.*$/, "").trim();
        return ME.test(mE) && !/[{;]$/.test(mE)
      }

      function JE(EE, mE, XE) {
        var uE, OE;
        if (!lE.has(null !== (uE = gE(EE)) && void 0 !== uE ? uE : "") || null === mE.line) return !0;
        const pE = CE(EE),
          UE = wE(null !== (OE = null === XE || void 0 === XE ? void 0 : XE.constants) && void 0 !== OE ? OE : []);
        return null !== pE && TE(pE, mE.line, UE)
      }

      function TE(EE, mE, XE) {
        var uE, OE;
        let pE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const lE = CE(mE);
        if (null === lE) return !1;
        const UE = null !== (uE = yE[null !== (OE = gE(mE)) && void 0 !== OE ? OE : ""]) && void 0 !== uE ? uE : [],
          DE = EE => {
            var mE;
            return null !== (mE = qE(EE, XE)) && void 0 !== mE ? mE : EE.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let CE = 1; CE < Math.max(EE.length, lE.length); CE++) {
          var IE, cE;
          const mE = null !== (IE = EE[CE]) && void 0 !== IE ? IE : UE[CE],
            uE = null !== (cE = lE[CE]) && void 0 !== cE ? cE : UE[CE];
          if (void 0 === mE || void 0 === uE) return !1;
          if ((!pE || null === qE(mE, XE)) && DE(mE) !== DE(uE)) return !1
        }
        return !0
      }
      const yE = {
          giveItem: [void 0, void 0, "1"]
        },
        bE = {
          giveItem: 1,
          applyEffect: 1
        },
        HE = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        hE = /`([^`\n]+)`/g,
        jE = 1e3;

      function zE(EE, mE) {
        if (null === mE || void 0 === mE || EE.length > jE || !EE.includes("api.")) return null;
        const XE = new Set([...EE.matchAll(OE.e)].map((EE => {
          let [mE] = EE;
          return mE
        })));
        if (XE.size > 1 || 0 === XE.size && !HE.test(EE)) return null;
        const uE = 1 === XE.size ? [...XE][0] : "onPlayerJoin",
          pE = wE(mE.constants);
        for (const [, CE] of EE.matchAll(hE))
          for (const EE of CE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var lE;
            const XE = EE[1],
              IE = Object.hasOwn(bE, XE) ? bE[XE] : void 0,
              cE = void 0 === IE ? null : DE(CE, EE.index + EE[0].length),
              LE = null === cE || void 0 === IE ? null : qE(cE[IE], pE);
            if (null === LE) continue;
            const ME = (null !== (lE = mE.calls) && void 0 !== lE ? lE : []).find((EE => {
              var mE;
              return EE.name === XE && (0, OE.f)(EE.where) === uE && (null === (mE = EE.strings[0]) || void 0 === mE ? void 0 : mE.trim().toLowerCase()) === LE.trim().toLowerCase()
            }));
            var UE;
            if (void 0 !== ME) return {
              where: ME.where,
              line: null !== (UE = ME.line) && void 0 !== UE ? UE : null,
              text: ME.strings[0]
            }
          }
        return null
      }
      const QE = 4,
        SE = 2,
        iE = 50;

      function sE(EE) {
        var mE, XE;
        if (null === EE || void 0 === EE) return null;
        const uE = (null !== (mE = EE.calls) && void 0 !== mE ? mE : []).flatMap((EE => {
            let {
              name: mE,
              strings: XE,
              where: uE
            } = EE;
            return "onPlayerJoin" !== (0, OE.f)(uE) || void 0 === XE[0] ? [] : "giveItem" === mE ? [XE[0]] : "applyEffect" === mE ? [`the ${XE[0]} effect`] : []
          })),
          pE = (null !== (XE = EE.messages) && void 0 !== XE ? XE : []).filter((EE => {
            let {
              where: mE
            } = EE;
            return "onPlayerJoin" === (0, OE.f)(mE)
          })).slice(0, SE).map((EE => {
            let {
              text: mE
            } = EE;
            return JSON.stringify(mE.length > iE ? `${mE.slice(0,iE-1).trimEnd()}\u2026` : mE)
          })),
          lE = [...new Set(uE)].slice(0, QE),
          UE = [...0 === lE.length ? [] : [`gives ${RE(lE)}`], ...0 === pE.length ? [] : [`says ${RE(pE)}`]];
        return 0 === UE.length ? null : UE.join(", and ")
      }

      function RE(EE) {
        var mE;
        return EE.length <= 1 ? null !== (mE = EE[0]) && void 0 !== mE ? mE : "" : `${EE.slice(0,-1).join(", ")} and ${EE[EE.length-1]}`
      }
      const BE = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function fE(EE) {
        return new Set(EE.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((EE => "" === EE || BE.has(EE) ? [] : /^(?:minutes?|mins?)$/.test(EE) ? ["min"] : /^(?:seconds?|secs?)$/.test(EE) ? ["sec"] : [EE.length > 3 && EE.endsWith("s") && !EE.endsWith("ss") ? EE.slice(0, -1) : EE])))
      }

      function KE(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const uE = fE(EE),
          OE = fE(mE);
        return uE.size >= 2 && uE.size >= XE * OE.size && [...uE].every((EE => OE.has(EE)))
      }

      function gE(EE) {
        var mE, XE;
        return void 0 === EE ? null : null !== (mE = null === (XE = /\bapi\.(\w+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
      }
      const WE = .7,
        xE = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        NE = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function FE(EE, mE, XE, lE, CE) {
        var IE, LE;
        if (null === EE || null === mE || null === CE || void 0 === CE || EE.length > uE.t) return null;
        const ME = (null !== (IE = CE.messages) && void 0 !== IE ? IE : []).filter((EE => !EE.text.includes("\u2026"))),
          eE = wE(CE.constants),
          AE = [];
        for (const uE of EE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const mE = uE[1],
            XE = Object.hasOwn(pE, mE) ? pE[mE] : void 0,
            OE = void 0 === XE ? null : DE(EE, uE.index + uE[0].length),
            lE = null === OE || void 0 === XE ? null : qE(OE[XE], eE);
          null !== lE && AE.push({
            name: mE,
            text: lE
          })
        }
        if (/\breplace\b/i.test(mE)) {
          var PE, oE, JE;
          const EE = null === (PE = /`([^`\n]+)`/.exec(mE)) || void 0 === PE || null === (oE = PE[1]) || void 0 === oE ? void 0 : oE.replace(/\s+/g, " ").trim(),
            XE = void 0 === EE ? void 0 : ME.find((mE => void 0 !== mE.line && mE.line.replace(/\s+/g, " ").trim() === EE));
          return void 0 !== XE && 1 === AE.length && gE(XE.line) === AE[0].name && KE(AE[0].text, XE.text, WE) && UE(AE[0].text) !== UE(XE.text) ? {
            kind: "sameWords",
            where: XE.where,
            line: null !== (JE = XE.line) && void 0 !== JE ? JE : null,
            text: XE.text
          } : null
        }
        const TE = new Set(CE.callbacks.map((EE => {
            let {
              name: mE
            } = EE;
            return mE
          }))),
          yE = new Set([...mE.matchAll(OE.e)].map((EE => {
            let [mE] = EE;
            return mE
          })).filter((EE => TE.has(EE))));
        if (1 !== yE.size) return null;
        const bE = [...yE][0],
          HE = ME.filter((EE => (0, OE.f)(EE.where) === bE));
        for (const {
            name: uE,
            text: OE
          }
          of AE) {
          const EE = HE.find((EE => gE(EE.line) === uE && KE(OE, EE.text) && UE(OE) !== UE(EE.text)));
          var hE;
          if (void 0 !== EE) return {
            kind: "sameWords",
            where: EE.where,
            line: null !== (hE = EE.line) && void 0 !== hE ? hE : null,
            text: EE.text
          }
        }
        const jE = HE.find((EE => void 0 !== EE.line && /\bapi\.sendMessage\b/.test(EE.line))),
          zE = xE.test(`${null!==XE&&void 0!==XE?XE:""}\n${lE}`);
        var QE;
        if ("onPlayerJoin" === bE && void 0 !== jE && zE && AE.some((EE => {
            let {
              name: mE
            } = EE;
            return "sendMessage" === mE
          }))) return {
          kind: "secondMessage",
          where: jE.where,
          line: null !== (QE = jE.line) && void 0 !== QE ? QE : null,
          text: jE.text
        };
        const SE = (null !== (LE = CE.calls) && void 0 !== LE ? LE : []).filter((EE => "giveItem" === EE.name && (0, OE.f)(EE.where) === bE && void 0 !== EE.strings[0]));
        return NE.test(null !== XE && void 0 !== XE ? XE : "") && EE.split("\n").some((EE => /\bapi\.giveItem\s*\(/.test(EE) && null !== cE(EE, mE, CE, !0))) && SE.length > 0 ? {
          kind: "gives",
          where: bE,
          items: [...new Set(SE.map((EE => EE.strings[0])))]
        } : null
      }

      function wE(EE) {
        return new Map(EE.flatMap((EE => {
          var mE;
          let {
            name: XE,
            value: uE
          } = EE;
          const OE = null === (mE = /^(["'`])(.*)\1$/.exec(uE)) || void 0 === mE ? void 0 : mE[2];
          return void 0 === OE ? [] : [
            [XE, OE]
          ]
        })))
      }
    },
    9575: (EE, mE, XE) => {
      XE.d(mE, {
        c: () => OE,
        e: () => uE,
        f: () => pE,
        g: () => lE,
        i: () => UE
      });
      const uE = /\b(?:on[A-Z]\w*|tick)\b/g,
        OE = /tick|loop|update/i;

      function pE(EE) {
        return EE.split(" > ")[0].trim()
      }

      function lE(EE) {
        return EE.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((EE => EE.split(">").map((EE => EE.trim()))))
      }

      function UE(EE) {
        var mE;
        const XE = EE.trim(),
          uE = null === (mE = /^\((.*)\)$/.exec(XE)) || void 0 === mE ? void 0 : mE[1];
        if (void 0 === uE) return XE;
        let OE = 0;
        for (const pE of uE)
          if (OE += "(" === pE ? 1 : ")" === pE ? -1 : 0, OE < 0) return XE;
        return uE.trim()
      }
    },
    9562: (EE, mE, XE) => {
      XE.d(mE, {
        d: () => jE,
        g: () => zE
      });
      var uE = XE(9525),
        OE = XE(7928);
      const pE = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        lE = /(<=|>=|<|>)\s*$/,
        UE = /^\s*(<=|>=|<|>)(?![<>=])/,
        DE = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        qE = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        CE = 50,
        IE = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function cE(EE) {
        return pE.test(EE.split(".").pop())
      }

      function LE(EE, mE, XE) {
        let uE = 0,
          OE = mE;
        for (; OE >= 0 && OE < EE.length; OE += XE) {
          const mE = EE[OE],
            pE = 1 === XE ? ")]}" : "([{";
          if ((1 === XE ? "([{" : ")]}").includes(mE)) uE++;
          else if (pE.includes(mE)) {
            if (0 === uE) break;
            uE--
          } else if (0 === uE) {
            const uE = 1 === XE ? EE.slice(OE, OE + 2) : EE.slice(OE - 1, OE + 1),
              pE = ">" === mE && "=" === EE[OE - 1];
            if ("&&" === uE || "||" === uE || "?:,;".includes(mE) || "=" === mE && "<=" !== uE && ">=" !== uE || pE) break;
            if ("!" === mE && -1 === XE && "=" !== EE[OE + 1]) return null
          }
        }
        const pE = (1 === XE ? EE.slice(mE, OE) : EE.slice(OE + 1, mE + 1)).trim();
        return "" === pE || pE.includes("\u2026") || 0 !== uE ? null : pE
      }
      const ME = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        eE = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        AE = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        PE = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function oE(EE) {
        return EE.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function JE(EE) {
        const mE = oE(EE);
        return /^(?:cost|price)$/.test(mE.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(mE[0]) || /^(?:needed|required)$/.test(mE.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const TE = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const yE = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        bE = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function HE(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          lE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (mE.length > CE) return null;
        if (uE) return {
          hint: `a bigger ${EE} makes \`${mE}\` true later, so it lasts longer`,
          ...ME
        };
        const UE = `a bigger ${EE} makes \`${mE}\` true ${XE?"more":"less"} often`,
          DE = function(EE, mE, XE, uE) {
            var OE, pE;
            if (null === mE || ! function(EE) {
                const mE = oE(EE);
                return mE.includes("void") || mE.includes("height") || "y" === mE.at(-1) && mE.some((EE => bE.test(EE)))
              }(EE) || !yE.test(mE)) return null;
            const [lE, UE] = uE ? ["sooner", "later"] : ["later", "sooner"], DE = null !== XE && /^-?\d+(?:\.\d+)?$/.test(XE.trim()) ? Number(XE) : null, qE = null !== (OE = null === XE || void 0 === XE || null === (pE = XE.trim().split(".")[1]) || void 0 === pE ? void 0 : pE.length) && void 0 !== OE ? OE : 0, CE = EE => Number(((null !== DE && void 0 !== DE ? DE : 0) + EE).toFixed(qE)), IE = null === DE ? "" : ` (${CE(3)} ${lE} than ${DE}, ${CE(-3)} ${UE})`;
            return {
              bigger: `higher = players are caught ${lE}`,
              smaller: `lower = players are caught ${UE}`,
              example: IE
            }
          }(EE, OE, pE, XE !== lE);
        var qE;
        return null === DE ? XE && null !== OE && PE.test(OE) ? {
          hint: UE,
          ...AE
        } : {
          hint: UE,
          ...null !== (qE = JE(EE)) && void 0 !== qE ? qE : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${UE}: ${DE.bigger}${DE.example}`,
          bigger: DE.bigger,
          smaller: DE.smaller
        }
      }

      function hE(EE, mE) {
        const XE = (0, uE.j)(EE);
        if (function(EE, mE) {
            const XE = new RegExp(`^\\s*${(0,uE.j)(EE)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...mE.matchAll(/\bsetTimeout\s*\(/g)].some((EE => {
              const uE = function(EE, mE) {
                let XE = 0,
                  uE = null,
                  OE = -1;
                for (let pE = mE; pE < EE.length; pE++) {
                  const mE = EE[pE];
                  if (null !== uE) "\\" === mE ? pE++ : mE === uE && (uE = null);
                  else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
                  else if ("([{".includes(mE)) XE++;
                  else if (")]}".includes(mE)) {
                    if (0 === XE) return -1 === OE ? null : EE.slice(OE + 1, pE);
                    XE--
                  } else "," === mE && 0 === XE && (OE = pE)
                }
                return null
              }(mE, EE.index + EE[0].length);
              return null !== uE && XE.test(uE)
            }))
          }(EE, mE)) return {
          hint: `a bigger ${EE} makes the wait before it runs longer`,
          ...eE
        };
        const OE = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${XE}(?![\\w$])(?!\\s*[/-])`);
        return cE(EE) && OE.test(mE) ? {
          hint: `a bigger ${EE} makes it last longer`,
          ...ME
        } : null
      }

      function jE(EE, mE) {
        var XE;
        return null !== (XE = function(EE, mE, XE) {
          const pE = `${(0,uE.j)(EE)}(?![\\w$])`,
            CE = EE => (0, OE.e)(EE, new RegExp(pE), OE.p).length > 0;
          for (const uE of (0, OE.e)(mE, new RegExp(pE, "g"), OE.p)) {
            const pE = mE.slice(0, uE.index),
              ME = mE.slice(uE.index + EE.length),
              eE = (0, OE.e)(pE, lE, (0, OE.l)("<>=!"))[0];
            if (void 0 !== eE && DE.test(ME)) {
              const uE = eE[1],
                OE = LE(mE, pE.length - eE[0].length - 1, -1);
              if (null !== OE && !CE(OE)) {
                const mE = uE.startsWith(">") && cE(EE) && IE.test(OE);
                return HE(EE, `${OE} ${uE} ${EE}`, uE.startsWith("<"), mE, OE, XE, TE.test(ME))
              }
            }
            const AE = UE.exec(ME);
            if (null !== AE && qE.test(pE)) {
              const OE = AE[1],
                pE = LE(mE, uE.index + EE.length + AE[0].length, 1);
              if (null !== pE && !CE(pE)) return HE(EE, `${EE} ${OE} ${pE}`, OE.startsWith(">"), !1, pE, XE, TE.test(ME))
            }
          }
          return null
        }(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== XE ? XE : hE(EE, mE)
      }

      function zE(EE, mE) {
        var XE, uE;
        return null !== (XE = null === (uE = jE(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === uE ? void 0 : uE.hint) && void 0 !== XE ? XE : null
      }
    },
    9555: (EE, mE, XE) => {
        XE.d(mE, {
          B: () => vE,
          F: () => oE,
          b: () => ME,
          c: () => CE,
          g: () => wE,
          j: () => WE,
          k: () => DE,
          m: () => iE,
          n: () => RE,
          p: () => bE,
          r: () => dE,
          v: () => KE,
          x: () => eE,
          z: () => AE
        });
        var uE = XE(9562),
          OE = XE(9568),
          pE = XE(9578);
        const lE = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          UE = /[\u0000-\u001f\u007f-\u009f]/g;

        function DE(EE, mE) {
          const XE = EE.replace(lE, "").replace(UE, " ").replace(/\s+/g, " ").trim();
          return XE.length > mE ? `${qE(XE,mE-1).trimEnd()}\u2026` : XE
        }

        function qE(EE, mE) {
          const XE = EE.charCodeAt(mE - 1);
          return EE.slice(0, XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
        }

        function CE(EE, mE) {
          return EE.length <= mE ? EE : `${qE(EE,Math.max(0,mE-1))}\u2026`
        }
        const IE = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          cE = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          LE = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function ME(EE) {
          var mE, XE, uE, OE;
          const pE = DE(EE, 1 / 0);
          if ("" === pE) return "empty";
          const lE = null !== (mE = null === (XE = pE.match(IE)) || void 0 === XE ? void 0 : XE.length) && void 0 !== mE ? mE : 0,
            UE = null !== (uE = null === (OE = pE.match(LE)) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0;
          return lE > 0 && (cE.test(pE) ? lE >= UE : lE >= 2 && lE > UE) ? "updateNotes" : "description"
        }

        function eE(EE) {
          return `game-text-${EE}`
        }

        function AE() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const PE = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function oE(EE, mE) {
          let XE = mE;
          for (let uE = ""; XE !== uE;) uE = XE, XE = XE.replace(PE, "");
          return `<${EE}>\n${XE}\n</${EE}>`
        }
        const JE = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          TE = .15,
          yE = 100,
          bE = "Messages my game sends";

        function HE(EE) {
          return EE.map((EE => {
                let {
                  text: mE,
                  where: XE,
                  line: uE
                } = EE;
                return void 0 === uE ? `- ${XE}: ${JSON.stringify(CE(mE,yE))}` : `- ${XE}, current line ${OE=uE,OE.includes("`")?`\`\` ${OE} \`\``: `\`${OE}\``
              }
              `;var OE}))}const hE=/[<>*/%+]|-\s*[\w(]|[!=]==?/,jE=.2;function zE(EE){return EE>=1e3?Math.round(EE/100)/10+"k":String(EE)}function QE(EE,mE){return EE.length>mE?`
              $ {
                qE(EE, mE - 2)
              }
              \u2026.
              `:EE}function SE(EE,mE,XE){const uE=[];let OE=0;for(const[pE,lE]of EE.entries()){const UE=EE.length-pE-1,DE=UE>0?XE(UE).length+1:0;if(OE+lE.length+1+DE>mE){const OE=EE.length-pE;return 0===uE.length&&XE(OE).length>mE?[]:[...uE,XE(OE)]}uE.push(lE),OE+=lE.length+1}return uE}const iE=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),sE=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],RE=Object.fromEntries(sE.map((EE=>{let{callback:mE,params:XE}=EE;return[mE,XE]}))),BE=2;function fE(EE,mE){const XE=[];for(const uE of(null!==mE&&void 0!==mE?mE:[]).slice(0,BE)){if(null===uE)break;XE.push(uE)}return 0===XE.length?EE:`
              $ {
                EE
              }($ {
                XE.join(", ")
              })`}function KE(EE,mE){let XE=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const uE=new Map(EE.callbacks.map((EE=>{let{name:mE,params:XE}=EE;return[mE,XE]}))),OE=[...mE,...uE.keys()].join(" "),pE=sE.filter((EE=>{let{callback:mE,pattern:pE,isOnlyDefined:lE}=EE;return(!XE||"tick"!==mE)&&(uE.has(mE)||!0!==lE&&(void 0===pE||pE.test(OE)))})),lE=WE(EE),UE=pE.map((EE=>{let{callback:mE,action:XE,params:OE}=EE;const pE=uE.has(mE),UE=uE.get(mE),DE=fE(mE,pE?UE:OE),qE=pE&&0===(null===UE||void 0===UE?void 0:UE.length)&&OE.length>0?`, add its parameter$ {
                1 === OE.length ? "" : "s"
              }
              $ {
                OE.join(", ")
              }
              `:"";return`
              $ {
                DE
              }($ {
                  XE
                }
                $ {
                  pE || lE ? "" : ", not in my code yet"
                }
                $ {
                  qE
                })`})),DE=XE?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                UE.join(", ")
              }.$ {
                DE
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const gE=/past \d+k characters|don'
              t parse / ;

              function WE(EE) {
                return EE.omitted.some((EE => gE.test(EE)))
              }
              const xE = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), NE = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, FE = /snapshot|balance|heartbeat|periodic|autosave/i;

              function wE(EE, mE, XE) {
                var uE;
                const OE = (null !== (uE = null === XE || void 0 === XE ? void 0 : XE.events) && void 0 !== uE ? uE : []).filter((mE => mE.isLiteralType && mE.eventType.toLowerCase() === EE.toLowerCase()));
                return OE.length > 0 && OE.every((EE => {
                  let {
                    where: mE,
                    guard: XE
                  } = EE;
                  const uE = mE.split(" > ")[0];
                  return xE.has(uE) || "tick" === mE && (null === XE || NE.test(XE))
                })) ? "timed" : FE.test(EE) || FE.test(mE) ? "named" : null
              }

              function GE(EE) {
                return `fires when: ${EE.where}${null===EE.guard?"":` if ${EE.guard}`}`
              }

              function vE(EE, mE, XE) {
                var OE;
                let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE.length;
                const UE = EE => Math.floor(XE * JE[EE]),
                  DE = [],
                  qE = EE.sources.map((EE => `${EE.name} (${zE(EE.chars)} characters)`)),
                  IE = `Code: ${zE(EE.totalChars)} characters, ${EE.codeBlockCount} code block${1===EE.codeBlockCount?"":"s"}, ${EE.style}. Largest: ${qE.join(", ")}.`;
                DE.push(QE(IE, UE("sources")));
                const cE = new Map;
                for (const uE of EE.events) {
                  var LE;
                  const EE = uE.isLiteralType ? uE.eventType : `(${uE.eventType})`;
                  cE.set(EE, [...null !== (LE = cE.get(EE)) && void 0 !== LE ? LE : [], uE])
                }
                const ME = new Map([...cE].map((EE => {
                    let [mE, XE] = EE;
                    return [mE.toLowerCase(), {
                      eventType: mE,
                      events: XE
                    }]
                  }))),
                  eE = new Set;
                let AE = !1;
                const PE = EE => {
                    const mE = cE.has(EE) ? {
                      eventType: EE,
                      events: cE.get(EE)
                    } : ME.get(EE.toLowerCase());
                    return void 0 === mE ? AE = !0 : eE.add(mE.eventType), mE
                  },
                  oE = mE.slice(0, lE).map((EE => {
                    let {
                      eventType: mE
                    } = EE;
                    const XE = PE(mE);
                    return void 0 === XE ? `- ${mE}: not in the current code` : `- ${mE}: ${function(EE){const mE=EE.map(GE),XE=[...new Set(EE.flatMap((EE=>null===EE.numberExpression?[]:[EE.numberExpression])))],uE=[...new Set(EE.flatMap((EE=>null===EE.valueExpression?[]:[EE.valueExpression])))];return[...mE,...uE.length>0?[`value = ${uE.join(" or ")}`]:[],...XE.length>0?[`number = ${XE.join(" or ")}`]:[],...EE.some((EE=>!EE.hasPosition))?[]:["with a position"]].join("; ")}(XE.events)}`
                  }));
                for (const {
                    eventType: uE
                  }
                  of mE.slice(lE)) PE(uE);
                oE.length > 0 && DE.push("Events in my data, and where my code sends them:", ...SE(oE, UE("events"), (EE => `- and ${EE} more`)));
                const sE = [...cE.keys()].filter((EE => !eE.has(EE) && (!AE || cE.get(EE).some((EE => EE.isLiteralType)))));
                if (sE.length > 0) {
                  const EE = `Events my code already sends that my data doesn't show yet, so they are built already: ${sE.join(", ")}.`;
                  DE.push(QE(EE, UE("codeOnlyEvents")))
                }
                if (EE.analyticsHelpers.length > 0 && DE.push(`My code sends events through its own function${1===EE.analyticsHelpers.length?"":"s"} ${EE.analyticsHelpers.join(", ")}.`), DE.push(EE.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), EE.callbacks.length > 0) {
                  const mE = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${EE.callbacks.map((EE=>{const mE=[iE.get(EE.name),EE.chars>0?`${zE(EE.chars)} characters`:void 0].filter((EE=>void 0!==EE)),XE=fE(EE.name,EE.params);return mE.length>0?`${XE} (${mE.join(", ")})`:XE})).join(", ")}.`;
                  DE.push(QE(mE, UE("callbacks")))
                } else DE.push("My code defines no game callbacks.");
                const RE = null !== (OE = EE.messages) && void 0 !== OE ? OE : [];
                let BE = UE("playerText");
                if (RE.length > 0) {
                  const EE = [`${bE} players, with where and its current line if known:`, ...SE(HE(RE), Math.floor(XE * TE), (EE => `- and ${EE} more`))];
                  DE.push(...EE), BE -= EE.join("\n").length + 1
                }
                const KE = RE.map((EE => {
                    let {
                      text: mE
                    } = EE;
                    return mE.toLowerCase()
                  })),
                  gE = EE.playerText.filter((EE => {
                    const mE = EE.toLowerCase().trim();
                    return !KE.some((EE => EE.includes(mE)))
                  })).map((EE => `- ${JSON.stringify(CE(EE,yE))}`)),
                  WE = RE.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                gE.length > 0 && BE > WE.length && DE.push(WE, ...SE(gE, BE, (EE => `- and ${EE} more`)));
                const xE = 0 === EE.omitted.length ? null : QE(`Left out of this summary of my code: ${EE.omitted.join("; ")}.`, UE("notes")),
                  NE = XE - DE.join("\n").length - 1 - (null === xE ? 0 : xE.length + 1);
                return DE.push(... function(EE, mE) {
                  let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
                  const OE = EE.map((EE => {
                      let {
                        name: mE,
                        value: XE,
                        declaredWith: uE
                      } = EE;
                      const OE = (0, pE.i)(mE);
                      return null !== OE ? `${OE.object} { ${OE.key}: ${XE} }` : `${void 0===uE?"":`${uE} `}${mE} = ${XE}`
                    })),
                    lE = EE.map((EE => void 0 === EE.usedIn ? null : (0, uE.g)(EE.name, EE.usedIn, EE.value))),
                    UE = mE => null !== lE[mE] ? 2 : Number(hE.test(EE[mE].usedIn)),
                    DE = EE.map(((EE, mE) => ({
                      index: mE,
                      usedIn: EE.usedIn
                    }))).filter((EE => {
                      let {
                        usedIn: mE
                      } = EE;
                      return void 0 !== mE
                    })).sort(((EE, mE) => UE(EE.index) - UE(mE.index) || mE.index - EE.index)),
                    qE = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let uE = 0; uE < DE.length; uE++) {
                    const XE = new Set(DE.slice(0, uE).map((EE => {
                        let {
                          index: mE
                        } = EE;
                        return mE
                      }))),
                      pE = EE.map(((EE, mE) => {
                        if (void 0 === EE.usedIn || XE.has(mE)) return `- ${OE[mE]}`;
                        const uE = lE[mE];
                        return null === uE ? `- ${OE[mE]}, used in: ${EE.usedIn}` : `- ${OE[mE]}, used in: ${EE.usedIn.replace(/;$/,"")}. So ${uE}`
                      }));
                    if ([qE, ...pE].join("\n").length <= mE) return [qE, ...pE]
                  }
                  const CE = SE(OE, Math.min(mE, XE) - 40, (EE => `and ${EE} more`));
                  return 0 === CE.length ? [] : [`Constants my code is tuned by: ${VE(CE).join("; ")}.`]
                }(EE.constants, Math.max(UE("constants"), Math.min(NE, Math.floor(XE * jE))), UE("constants"))), null !== xE && DE.push(xE), DE
              }
              const nE = /^(.+?) \{ (.*) \}$/;

              function VE(EE) {
                const mE = [];
                let XE = null;
                for (const OE of EE) {
                  var uE;
                  const EE = nE.exec(OE);
                  null === EE || (null === (uE = XE) || void 0 === uE ? void 0 : uE.object) !== EE[1] ? (XE = null === EE ? null : {
                    object: EE[1],
                    properties: [EE[2]]
                  }, mE.push(OE)) : (XE.properties.push(EE[2]), mE[mE.length - 1] = `${XE.object} { ${XE.properties.join(", ")} }`)
                }
                return mE
              }
              const YE = 8, kE = 4, rE = 4, ZE = 60;

              function dE(EE, mE) {
                var XE, uE, pE;
                const lE = [],
                  UE = mE.slice(0, YE).map((EE => {
                    let {
                      eventType: mE,
                      values: XE
                    } = EE;
                    const uE = (null !== XE && void 0 !== XE ? XE : []).filter((EE => "" !== EE)),
                      OE = uE.slice(0, kE).join(", ");
                    return 0 === uE.length ? mE : `${mE} (${OE}${uE.length>kE?", \u2026":""})`
                  })),
                  DE = new Set(mE.map((EE => {
                    let {
                      eventType: mE
                    } = EE;
                    return mE.toLowerCase()
                  }))),
                  qE = (null !== (XE = null === EE || void 0 === EE ? void 0 : EE.events) && void 0 !== XE ? XE : []).filter((EE => EE.isLiteralType && !DE.has(EE.eventType.toLowerCase()))).map((EE => EE.eventType)),
                  IE = [...UE, ...new Set(qE)].slice(0, YE + 2);
                IE.length > 0 && lE.push(`- Logs these custom events: ${IE.join(", ")}.`);
                const cE = (0, OE.v)(EE);
                if (null !== cE && lE.push(`- When a player joins (onPlayerJoin), my code already ${cE}.`), null !== EE && 0 === (null !== (uE = null === (pE = EE.messages) || void 0 === pE ? void 0 : pE.length) && void 0 !== uE ? uE : 0)) {
                  const mE = EE.playerText.slice(0, rE).map((EE => JSON.stringify(CE(EE, ZE))));
                  mE.length > 0 && lE.push(`- Already shows players messages like ${mE.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return lE
              }
            }, 9578: (EE, mE, XE) => {
              XE.d(mE, {
                c: () => DE,
                d: () => bE,
                f: () => AE,
                i: () => UE,
                m: () => OE,
                n: () => lE,
                o: () => LE,
                p: () => CE,
                q: () => cE,
                u: () => qE
              });
              const uE = [{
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
                OE = new Set(uE.map((EE => {
                  let {
                    call: mE
                  } = EE;
                  return /^api\.(\w+)/.exec(mE)[1]
                }))),
                pE = "Game API calls";

              function lE() {
                return [`${pE}, the only ones your code may use (playerId: the player, as my callback names it):`, ...uE.map((EE => {
                  let {
                    call: mE,
                    does: XE
                  } = EE;
                  return `- \`${mE}\`: ${XE}`
                }))]
              }

              function UE(EE) {
                const mE = EE.lastIndexOf(".");
                return -1 === mE ? null : {
                  object: EE.slice(0, mE),
                  key: EE.slice(mE + 1)
                }
              }

              function DE(EE) {
                const mE = new Map;
                for (const {
                    name: pE
                  }
                  of EE) {
                  var XE, uE, OE;
                  const EE = null !== (XE = null === (uE = UE(pE)) || void 0 === uE ? void 0 : uE.key) && void 0 !== XE ? XE : pE;
                  mE.set(EE, (null !== (OE = mE.get(EE)) && void 0 !== OE ? OE : 0) + 1)
                }
                return mE
              }

              function qE(EE, mE) {
                var XE;
                const uE = null === (XE = UE(EE)) || void 0 === XE ? void 0 : XE.key;
                return void 0 !== uE && 1 === mE.get(uE) ? uE : null
              }

              function CE(EE) {
                const mE = EE.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(mE) ? Number(mE.replace(/_/g, "")) : null
              }

              function IE(EE) {
                const {
                  name: mE,
                  value: XE,
                  declaredWith: uE,
                  isOwnLine: OE
                } = EE;
                if (void 0 === uE || !0 !== OE || XE.includes("\u2026") || /^["'`]/.test(XE)) return null;
                const pE = UE(mE);
                return null === pE ? `${uE} ${mE} = ${XE}` : `${pE.key}: ${XE},`
              }

              function cE(EE) {
                return null === EE || void 0 === EE ? null : new Map(EE.constants.flatMap((EE => {
                  const mE = IE(EE);
                  return null === mE ? [] : [
                    [EE.name, mE]
                  ]
                })))
              }

              function LE(EE) {
                const mE = IE(EE);
                if (null === mE) return null;
                const XE = UE(EE.name);
                return `current line \`${mE}\`${null===XE?"":` inside \`${XE.object}\``}`
              }
              const ME = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                eE = 200;

              function AE(EE) {
                const mE = EE.length > eE ? null : ME.exec(EE.trim());
                return null === mE ? null : {
                  path: mE[2],
                  value: mE[3].trim()
                }
              }
              const PE = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                oE = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                JE = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                TE = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                yE = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function bE(EE, mE, XE, uE) {
                var OE, pE, lE;
                let DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const qE = EE.split("\n").filter((EE => "" !== EE.trim())),
                  CE = 1 === qE.length ? qE[0].trim() : "",
                  IE = CE.length > eE ? null : ME.exec(CE);
                if (null === IE) return {
                  code: EE,
                  where: mE
                };
                const [, cE, LE, AE] = IE, bE = UE(LE), hE = null !== (OE = null === bE || void 0 === bE ? void 0 : bE.key) && void 0 !== OE ? OE : LE, jE = `${hE}: ${AE.trim()},`, zE = null === mE || null === (pE = JE.exec(mE)) || void 0 === pE ? void 0 : pE[1];
                if (null !== bE && void 0 !== zE && !HE(zE, bE.object)) return {
                  code: EE,
                  where: mE
                };
                if (null !== mE && (null === (lE = PE.exec(mE)) || void 0 === lE ? void 0 : lE[1]) === hE) return {
                  code: jE,
                  where: mE
                };
                const QE = null === mE ? null : oE.exec(mE);
                if (null === bE && void 0 === cE && (null === QE || void 0 === QE ? void 0 : QE[2]) === LE) return {
                  code: `${QE[1]} ${LE} = ${AE.trim()}`,
                  where: mE
                };
                if (null === bE || !0 !== (null === XE || void 0 === XE ? void 0 : XE.has(LE))) return {
                  code: EE,
                  where: mE
                };
                if (!(null === mE || /\breplace the line\b/i.test(mE) || [...mE.matchAll(yE)].some((EE => {
                    let [mE] = EE;
                    return HE(mE, bE.object)
                  })))) return {
                  code: EE,
                  where: mE
                };
                const SE = null === DE || void 0 === DE ? void 0 : DE.get(LE),
                  iE = null === mE ? null : TE.exec(mE),
                  sE = void 0 !== SE && SE.startsWith(`${hE}:`) ? SE : null !== iE && iE[1] === LE ? `${hE}: ${iE[2].trim()},` : null;
                return null !== sE ? {
                  code: jE,
                  where: `${uE("Replace the line")} \`${sE}\` ${uE("inside")} \`${bE.object}\``
                } : {
                  code: jE,
                  where: void 0 === zE ? `${uE("Replace the line starting")} \`${hE}:\` ${uE("inside")} \`${bE.object}\`` : mE
                }
              }

              function HE(EE, mE) {
                return EE === mE || mE.startsWith(`${EE}.`)
              }
            }, 9525: (EE, mE, XE) => {
              XE.d(mE, {
                C: () => AE,
                G: () => JE,
                H: () => yE,
                L: () => oE,
                M: () => IE,
                Q: () => qE,
                S: () => LE,
                e: () => ME,
                g: () => UE,
                j: () => lE,
                k: () => eE,
                l: () => cE,
                p: () => CE,
                s: () => pE,
                t: () => OE,
                v: () => TE,
                y: () => bE
              });
              var uE = XE(7928);
              const OE = 2e3,
                pE = 2e4;

              function lE(EE) {
                return EE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function UE(EE) {
                return EE.replace(/\$/g, "\\$")
              }
              const DE = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function qE(EE, mE) {
                DE.lastIndex = mE;
                const XE = DE.exec(EE);
                return XE.index + XE[0].length
              }

              function CE(EE) {
                return (0, uE.D)(EE, /\s+/g, (0, uE.w)(".!?")).flatMap((EE => EE.split("\n")))
              }

              function IE(EE, mE) {
                let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
                const uE = [...EE.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((EE => EE.index)),
                  OE = uE.filter((EE => EE < mE)),
                  pE = uE.find((EE => EE >= XE));
                return [0 === OE.length ? 0 : OE.at(-1) + 1, void 0 === pE ? EE.length : pE + 1]
              }

              function cE(EE, mE) {
                const XE = EE.charCodeAt(mE - 1);
                return EE.slice(0, mE > 0 && mE < EE.length && XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
              }

              function LE(EE, mE) {
                return `${mE}${EE.replace(/\\/g,"\\\\").split(mE).join(`\\${mE}`)}${mE}`
              }

              function ME(EE) {
                return EE.charAt(0).toUpperCase() + EE.slice(1)
              }

              function eE(EE) {
                return Math.round(EE).toLocaleString("en-US")
              }

              function AE(EE) {
                return EE.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((EE => "" !== EE))
              }
              const PE = 3;

              function oE(EE, mE) {
                return AE(EE).filter((EE => EE.length >= PE && !/\d/.test(EE))).map((EE => `${EE} ${mE}`))
              }

              function JE(EE) {
                return EE.split(/[\s:_]+/).filter((EE => "" !== EE)).map(lE).join("[`:_\\s]+")
              }

              function TE(EE) {
                return AE(EE.split(".").pop())
              }

              function yE(EE) {
                return EE.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function bE(EE) {
                let mE = null;
                return () => {
                  const XE = mE ??= EE();
                  return XE.catch((() => {
                    mE === XE && (mE = null)
                  })), XE
                }
              }
            }
          };
          Object.freeze(modules);
          for (const EE in modules) Object.freeze(modules[EE]);