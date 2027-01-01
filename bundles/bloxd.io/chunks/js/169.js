export const id = 169;
export const ids = [169];
export const modules = {
    10430: (CC, FC, zC) => {
      zC.d(FC, {
        e: () => uC,
        f: () => GC,
        i: () => nC,
        j: () => RC,
        n: () => BC,
        r: () => JC,
        v: () => pC,
        w: () => kC,
        y: () => iC,
        z: () => ZC
      });
      var IC = zC(10394),
        wC = zC(10438);
      const cC = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        gC = new Set(["giveItem", "applyEffect"]);

      function yC(CC) {
        return CC.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function kC(CC, FC) {
        const zC = [];
        let IC = 0,
          wC = null,
          cC = FC;
        for (let gC = FC; gC < CC.length; gC++) {
          const FC = CC[gC];
          if (null !== wC) "\\" === FC ? gC++ : FC === wC && (wC = null);
          else if ('"' === FC || "'" === FC || "`" === FC) wC = FC;
          else if ("([{".includes(FC)) IC++;
          else if (")]}".includes(FC)) {
            if (0 === IC) return zC.push(CC.slice(cC, gC).trim()), zC;
            IC--
          } else "," === FC && 0 === IC && (zC.push(CC.slice(cC, gC).trim()), cC = gC + 1)
        }
        return null
      }

      function GC(CC, FC) {
        var zC, IC, wC, cC;
        const gC = null !== (zC = null !== (IC = null === (wC = /^\[\s*(.*?)\s*\]$/.exec(null !== CC && void 0 !== CC ? CC : "")) || void 0 === wC ? void 0 : wC[1]) && void 0 !== IC ? IC : CC) && void 0 !== zC ? zC : "",
          yC = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(gC);
        return null !== yC ? yC[2] : null !== (cC = FC.get(gC)) && void 0 !== cC ? cC : null
      }

      function vC(CC) {
        const FC = /\bapi\.\w+\s*\(/.exec(CC);
        return null === FC ? null : kC(CC, FC.index + FC[0].length)
      }

      function pC(CC, FC, zC, IC) {
        var wC, cC;
        const gC = null === (wC = vC(FC)) || void 0 === wC ? void 0 : wC[0];
        if (void 0 === CC || void 0 === gC) return !1;
        if (CC.replace(/\s+/g, "") === gC.replace(/\s+/g, "")) return !0;
        const yC = null === (cC = IC.callbacks.find((CC => {
            let {
              name: FC
            } = CC;
            return FC === zC
          }))) || void 0 === cC ? void 0 : cC.params,
          kC = (null !== yC && void 0 !== yC ? yC : []).filter((CC => null !== CC && /player|id$|^p$/i.test(CC)));
        return void 0 !== yC && 1 === kC.length
      }

      function nC(CC, FC, zC) {
        let vC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === CC || null === FC || null === zC || void 0 === zC || CC.length > IC.u || /\breplace\b/i.test(FC)) return null;
        const nC = new Set(zC.callbacks.map((CC => {
            let {
              name: FC
            } = CC;
            return FC
          }))),
          MC = [...FC.matchAll(wC.g)].map((CC => {
            let [FC] = CC;
            return FC
          })).filter((CC => nC.has(CC)));
        if (1 !== new Set(MC).size) return null;
        const NC = MC[0],
          iC = XC(zC.constants);
        for (const IC of CC.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var tC;
          const FC = IC[1],
            nC = kC(CC, IC.index + IC[0].length);
          if (null === nC) continue;
          const MC = Object.hasOwn(cC, FC) ? cC[FC] : void 0;
          if (void 0 !== MC) {
            var JC;
            const CC = GC(nC[MC], iC),
              IC = null === CC ? void 0 : (null !== (JC = zC.messages) && void 0 !== JC ? JC : []).find((zC => {
                var IC;
                const cC = void 0 === zC.line || null === (IC = /\bapi\.(\w+)/.exec(zC.line)) || void 0 === IC ? void 0 : IC[1];
                return (0, wC.j)(zC.where) === NC && !zC.text.includes("\u2026") && yC(zC.text) === yC(CC) && (void 0 === cC || cC === FC)
              }));
            var fC;
            if (void 0 !== IC) return {
              where: IC.where,
              line: null !== (fC = IC.line) && void 0 !== fC ? fC : null,
              text: IC.text
            };
            continue
          }
          if (!gC.has(FC)) continue;
          const PC = nC.flatMap((CC => {
              const FC = GC(CC, iC);
              return null === FC ? [] : [FC]
            })),
            WC = 0 === PC.length ? void 0 : (null !== (tC = zC.calls) && void 0 !== tC ? tC : []).find((CC => CC.name === FC && (0, wC.j)(CC.where) === NC && CC.strings.join("\n") === PC.join("\n") && (void 0 === CC.line || pC(nC[0], CC.line, NC, zC)) && (vC || void 0 === CC.line || SC(nC, CC.line, iC, !0))));
          var UC;
          if (void 0 !== WC) return {
            where: WC.where,
            line: null !== (UC = WC.line) && void 0 !== UC ? UC : null,
            text: WC.strings.join(", ")
          }
        }
        return null
      }
      const MC = /^\s*api\.\w+\s*\(/,
        NC = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function iC(CC, FC, zC) {
        if (null === CC || CC.length > IC.u) return null;
        const wC = CC.split("\n"),
          cC = [],
          gC = [];
        let yC = "";
        for (const IC of wC) {
          const CC = tC(IC) && !fC(yC) ? nC(IC, FC, zC) : null;
          null !== CC && UC(IC, CC, zC) ? cC.push({
            line: IC.trim(),
            done: CC
          }) : gC.push(IC), "" === IC.trim() || /^\s*\/\//.test(IC) || (yC = IC)
        }
        const kC = gC.join("\n").trim(),
          GC = kC.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          vC = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(GC);
        return 0 !== cC.length && vC ? {
          code: kC,
          leftOut: cC
        } : null
      }

      function tC(CC) {
        const FC = MC.exec(CC);
        if (null === FC) return !1;
        const zC = JC(CC, FC[0].length);
        return null !== zC && /^\s*;?\s*(?:\/\/.*)?$/.test(CC.slice(zC + 1))
      }

      function JC(CC, FC) {
        let zC = 0,
          IC = null;
        for (let wC = FC; wC < CC.length; wC++) {
          const FC = CC[wC];
          if (null !== IC) "\\" === FC ? wC++ : FC === IC && (IC = null);
          else if ('"' === FC || "'" === FC || "`" === FC) IC = FC;
          else if ("([{".includes(FC)) zC++;
          else if (")]}".includes(FC)) {
            if (0 === zC) return wC;
            zC--
          }
        }
        return null
      }

      function fC(CC) {
        const FC = CC.replace(/\/\/.*$/, "").trim();
        return NC.test(FC) && !/[{;]$/.test(FC)
      }

      function UC(CC, FC, zC) {
        var IC, wC;
        if (!gC.has(null !== (IC = qC(CC)) && void 0 !== IC ? IC : "") || null === FC.line) return !0;
        const cC = vC(CC),
          yC = XC(null !== (wC = null === zC || void 0 === zC ? void 0 : zC.constants) && void 0 !== wC ? wC : []);
        return null !== cC && SC(cC, FC.line, yC)
      }

      function SC(CC, FC, zC) {
        var IC, wC;
        let cC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const gC = vC(FC);
        if (null === gC) return !1;
        const yC = null !== (IC = PC[null !== (wC = qC(FC)) && void 0 !== wC ? wC : ""]) && void 0 !== IC ? IC : [],
          kC = CC => {
            var FC;
            return null !== (FC = GC(CC, zC)) && void 0 !== FC ? FC : CC.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let vC = 1; vC < Math.max(CC.length, gC.length); vC++) {
          var pC, nC;
          const FC = null !== (pC = CC[vC]) && void 0 !== pC ? pC : yC[vC],
            IC = null !== (nC = gC[vC]) && void 0 !== nC ? nC : yC[vC];
          if (void 0 === FC || void 0 === IC) return !1;
          if ((!cC || null === GC(FC, zC)) && kC(FC) !== kC(IC)) return !1
        }
        return !0
      }
      const PC = {
          giveItem: [void 0, void 0, "1"]
        },
        WC = {
          giveItem: 1,
          applyEffect: 1
        },
        VC = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        aC = /`([^`\n]+)`/g,
        HC = 1e3;

      function RC(CC, FC) {
        if (null === FC || void 0 === FC || CC.length > HC || !CC.includes("api.")) return null;
        const zC = new Set([...CC.matchAll(wC.g)].map((CC => {
          let [FC] = CC;
          return FC
        })));
        if (zC.size > 1 || 0 === zC.size && !VC.test(CC)) return null;
        const IC = 1 === zC.size ? [...zC][0] : "onPlayerJoin",
          cC = XC(FC.constants);
        for (const [, vC] of CC.matchAll(aC))
          for (const CC of vC.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var gC;
            const zC = CC[1],
              pC = Object.hasOwn(WC, zC) ? WC[zC] : void 0,
              nC = void 0 === pC ? null : kC(vC, CC.index + CC[0].length),
              MC = null === nC || void 0 === pC ? null : GC(nC[pC], cC);
            if (null === MC) continue;
            const NC = (null !== (gC = FC.calls) && void 0 !== gC ? gC : []).find((CC => {
              var FC;
              return CC.name === zC && (0, wC.j)(CC.where) === IC && (null === (FC = CC.strings[0]) || void 0 === FC ? void 0 : FC.trim().toLowerCase()) === MC.trim().toLowerCase()
            }));
            var yC;
            if (void 0 !== NC) return {
              where: NC.where,
              line: null !== (yC = NC.line) && void 0 !== yC ? yC : null,
              text: NC.strings[0]
            }
          }
        return null
      }
      const OC = 4,
        bC = 2,
        xC = 50;

      function ZC(CC) {
        var FC, zC;
        if (null === CC || void 0 === CC) return null;
        const IC = (null !== (FC = CC.calls) && void 0 !== FC ? FC : []).flatMap((CC => {
            let {
              name: FC,
              strings: zC,
              where: IC
            } = CC;
            return "onPlayerJoin" !== (0, wC.j)(IC) || void 0 === zC[0] ? [] : "giveItem" === FC ? [zC[0]] : "applyEffect" === FC ? [`the ${zC[0]} effect`] : []
          })),
          cC = (null !== (zC = CC.messages) && void 0 !== zC ? zC : []).filter((CC => {
            let {
              where: FC
            } = CC;
            return "onPlayerJoin" === (0, wC.j)(FC)
          })).slice(0, bC).map((CC => {
            let {
              text: FC
            } = CC;
            return JSON.stringify(FC.length > xC ? `${FC.slice(0,xC-1).trimEnd()}\u2026` : FC)
          })),
          gC = [...new Set(IC)].slice(0, OC),
          yC = [...0 === gC.length ? [] : [`gives ${EC(gC)}`], ...0 === cC.length ? [] : [`says ${EC(cC)}`]];
        return 0 === yC.length ? null : yC.join(", and ")
      }

      function EC(CC) {
        var FC;
        return CC.length <= 1 ? null !== (FC = CC[0]) && void 0 !== FC ? FC : "" : `${CC.slice(0,-1).join(", ")} and ${CC[CC.length-1]}`
      }
      const QC = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function DC(CC) {
        return new Set(CC.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((CC => "" === CC || QC.has(CC) ? [] : /^(?:minutes?|mins?)$/.test(CC) ? ["min"] : /^(?:seconds?|secs?)$/.test(CC) ? ["sec"] : [CC.length > 3 && CC.endsWith("s") && !CC.endsWith("ss") ? CC.slice(0, -1) : CC])))
      }

      function uC(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const IC = DC(CC),
          wC = DC(FC);
        return IC.size >= 2 && IC.size >= zC * wC.size && [...IC].every((CC => wC.has(CC)))
      }

      function qC(CC) {
        var FC, zC;
        return void 0 === CC ? null : null !== (FC = null === (zC = /\bapi\.(\w+)/.exec(CC)) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : null
      }
      const dC = .7,
        hC = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        TC = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function BC(CC, FC, zC, gC, vC) {
        var pC, MC;
        if (null === CC || null === FC || null === vC || void 0 === vC || CC.length > IC.u) return null;
        const NC = (null !== (pC = vC.messages) && void 0 !== pC ? pC : []).filter((CC => !CC.text.includes("\u2026"))),
          iC = XC(vC.constants),
          tC = [];
        for (const IC of CC.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const FC = IC[1],
            zC = Object.hasOwn(cC, FC) ? cC[FC] : void 0,
            wC = void 0 === zC ? null : kC(CC, IC.index + IC[0].length),
            gC = null === wC || void 0 === zC ? null : GC(wC[zC], iC);
          null !== gC && tC.push({
            name: FC,
            text: gC
          })
        }
        if (/\breplace\b/i.test(FC)) {
          var JC, fC, UC;
          const CC = null === (JC = /`([^`\n]+)`/.exec(FC)) || void 0 === JC || null === (fC = JC[1]) || void 0 === fC ? void 0 : fC.replace(/\s+/g, " ").trim(),
            zC = void 0 === CC ? void 0 : NC.find((FC => void 0 !== FC.line && FC.line.replace(/\s+/g, " ").trim() === CC));
          return void 0 !== zC && 1 === tC.length && qC(zC.line) === tC[0].name && uC(tC[0].text, zC.text, dC) && yC(tC[0].text) !== yC(zC.text) ? {
            kind: "sameWords",
            where: zC.where,
            line: null !== (UC = zC.line) && void 0 !== UC ? UC : null,
            text: zC.text
          } : null
        }
        const SC = new Set(vC.callbacks.map((CC => {
            let {
              name: FC
            } = CC;
            return FC
          }))),
          PC = new Set([...FC.matchAll(wC.g)].map((CC => {
            let [FC] = CC;
            return FC
          })).filter((CC => SC.has(CC))));
        if (1 !== PC.size) return null;
        const WC = [...PC][0],
          VC = NC.filter((CC => (0, wC.j)(CC.where) === WC));
        for (const {
            name: IC,
            text: wC
          }
          of tC) {
          const CC = VC.find((CC => qC(CC.line) === IC && uC(wC, CC.text) && yC(wC) !== yC(CC.text)));
          var aC;
          if (void 0 !== CC) return {
            kind: "sameWords",
            where: CC.where,
            line: null !== (aC = CC.line) && void 0 !== aC ? aC : null,
            text: CC.text
          }
        }
        const HC = VC.find((CC => void 0 !== CC.line && /\bapi\.sendMessage\b/.test(CC.line))),
          RC = hC.test(`${null!==zC&&void 0!==zC?zC:""}\n${gC}`);
        var OC;
        if ("onPlayerJoin" === WC && void 0 !== HC && RC && tC.some((CC => {
            let {
              name: FC
            } = CC;
            return "sendMessage" === FC
          }))) return {
          kind: "secondMessage",
          where: HC.where,
          line: null !== (OC = HC.line) && void 0 !== OC ? OC : null,
          text: HC.text
        };
        const bC = (null !== (MC = vC.calls) && void 0 !== MC ? MC : []).filter((CC => "giveItem" === CC.name && (0, wC.j)(CC.where) === WC && void 0 !== CC.strings[0]));
        return TC.test(null !== zC && void 0 !== zC ? zC : "") && CC.split("\n").some((CC => /\bapi\.giveItem\s*\(/.test(CC) && null !== nC(CC, FC, vC, !0))) && bC.length > 0 ? {
          kind: "gives",
          where: WC,
          items: [...new Set(bC.map((CC => CC.strings[0])))]
        } : null
      }

      function XC(CC) {
        return new Map(CC.flatMap((CC => {
          var FC;
          let {
            name: zC,
            value: IC
          } = CC;
          const wC = null === (FC = /^(["'`])(.*)\1$/.exec(IC)) || void 0 === FC ? void 0 : FC[2];
          return void 0 === wC ? [] : [
            [zC, wC]
          ]
        })))
      }
    },
    10438: (CC, FC, zC) => {
      zC.d(FC, {
        e: () => wC,
        g: () => IC,
        j: () => cC,
        l: () => gC,
        n: () => yC
      });
      const IC = /\b(?:on[A-Z]\w*|tick)\b/g,
        wC = /tick|loop|update/i;

      function cC(CC) {
        return CC.split(" > ")[0].trim()
      }

      function gC(CC) {
        return CC.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((CC => CC.split(">").map((CC => CC.trim()))))
      }

      function yC(CC) {
        var FC;
        const zC = CC.trim(),
          IC = null === (FC = /^\((.*)\)$/.exec(zC)) || void 0 === FC ? void 0 : FC[1];
        if (void 0 === IC) return zC;
        let wC = 0;
        for (const cC of IC)
          if (wC += "(" === cC ? 1 : ")" === cC ? -1 : 0, wC < 0) return zC;
        return IC.trim()
      }
    },
    10427: (CC, FC, zC) => {
      zC.d(FC, {
        c: () => ZC,
        d: () => EC
      });
      var IC = zC(10394),
        wC = zC(8795);
      const cC = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        gC = /(<=|>=|<|>)\s*$/,
        yC = /^\s*(<=|>=|<|>)(?![<>=])/,
        kC = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        GC = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        vC = 50,
        pC = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function nC(CC) {
        return cC.test(CC.split(".").pop())
      }

      function MC(CC, FC, zC) {
        let IC = 0,
          wC = FC;
        for (; wC >= 0 && wC < CC.length; wC += zC) {
          const FC = CC[wC],
            cC = 1 === zC ? ")]}" : "([{";
          if ((1 === zC ? "([{" : ")]}").includes(FC)) IC++;
          else if (cC.includes(FC)) {
            if (0 === IC) break;
            IC--
          } else if (0 === IC) {
            const IC = 1 === zC ? CC.slice(wC, wC + 2) : CC.slice(wC - 1, wC + 1),
              cC = ">" === FC && "=" === CC[wC - 1];
            if ("&&" === IC || "||" === IC || "?:,;".includes(FC) || "=" === FC && "<=" !== IC && ">=" !== IC || cC) break;
            if ("!" === FC && -1 === zC && "=" !== CC[wC + 1]) return null
          }
        }
        const cC = (1 === zC ? CC.slice(FC, wC) : CC.slice(wC + 1, FC + 1)).trim();
        return "" === cC || cC.includes("\u2026") || 0 !== IC ? null : cC
      }
      const NC = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        iC = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        tC = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        JC = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function fC(CC) {
        return CC.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function UC(CC) {
        const FC = fC(CC);
        return /^(?:cost|price)$/.test(FC.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(FC[0]) || /^(?:needed|required)$/.test(FC.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const SC = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;

      function PC(CC, FC, zC) {
        const cC = `${(0,IC.i)(CC)}(?![\\w$])`,
          vC = CC => (0, wC.g)(CC, new RegExp(cC), wC.m).length > 0;
        for (const IC of (0, wC.g)(FC, new RegExp(cC, "g"), wC.m)) {
          const cC = FC.slice(0, IC.index),
            NC = FC.slice(IC.index + CC.length),
            iC = (0, wC.g)(cC, gC, (0, wC.l)("<>=!"))[0];
          if (void 0 !== iC && kC.test(NC)) {
            const IC = iC[1],
              wC = MC(FC, cC.length - iC[0].length - 1, -1);
            if (null !== wC && !vC(wC)) {
              const FC = IC.startsWith(">") && nC(CC) && pC.test(wC);
              return HC(CC, `${wC} ${IC} ${CC}`, IC.startsWith("<"), FC, wC, zC, SC.test(NC))
            }
          }
          const tC = yC.exec(NC);
          if (null !== tC && GC.test(cC)) {
            const wC = tC[1],
              cC = MC(FC, IC.index + CC.length + tC[0].length, 1);
            if (null !== cC && !vC(cC)) return HC(CC, `${CC} ${wC} ${cC}`, wC.startsWith(">"), !1, cC, zC, SC.test(NC))
          }
        }
        return null
      }
      const WC = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        VC = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function aC(CC) {
        const FC = fC(CC);
        return FC.includes("void") || FC.includes("height") || "y" === FC.at(-1) && FC.some((CC => VC.test(CC)))
      }

      function HC(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (FC.length > vC) return null;
        if (IC) return {
          hint: `a bigger ${CC} makes \`${FC}\` true later, so it lasts longer`,
          ...NC
        };
        const yC = `a bigger ${CC} makes \`${FC}\` true ${zC?"more":"less"} often`,
          kC = RC(CC, wC, cC, zC !== gC);
        var GC;
        return null === kC ? zC && null !== wC && JC.test(wC) ? {
          hint: yC,
          ...tC
        } : {
          hint: yC,
          ...null !== (GC = UC(CC)) && void 0 !== GC ? GC : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${yC}: ${kC.bigger}${kC.example}`,
          bigger: kC.bigger,
          smaller: kC.smaller
        }
      }

      function RC(CC, FC, zC, IC) {
        var wC, cC;
        if (null === FC || !aC(CC) || !WC.test(FC)) return null;
        const [gC, yC] = IC ? ["sooner", "later"] : ["later", "sooner"], kC = null !== zC && /^-?\d+(?:\.\d+)?$/.test(zC.trim()) ? Number(zC) : null, GC = null !== (wC = null === zC || void 0 === zC || null === (cC = zC.trim().split(".")[1]) || void 0 === cC ? void 0 : cC.length) && void 0 !== wC ? wC : 0, vC = CC => Number(((null !== kC && void 0 !== kC ? kC : 0) + CC).toFixed(GC));
        return {
          bigger: `higher = players are caught ${gC}`,
          smaller: `lower = players are caught ${yC}`,
          example: null === kC ? "" : ` (${vC(3)} ${gC} than ${kC}, ${vC(-3)} ${yC})`
        }
      }

      function OC(CC, FC) {
        const zC = new RegExp(`^\\s*${(0,IC.i)(CC)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
        return [...FC.matchAll(/\bsetTimeout\s*\(/g)].some((CC => {
          const IC = bC(FC, CC.index + CC[0].length);
          return null !== IC && zC.test(IC)
        }))
      }

      function bC(CC, FC) {
        let zC = 0,
          IC = null,
          wC = -1;
        for (let cC = FC; cC < CC.length; cC++) {
          const FC = CC[cC];
          if (null !== IC) "\\" === FC ? cC++ : FC === IC && (IC = null);
          else if ('"' === FC || "'" === FC || "`" === FC) IC = FC;
          else if ("([{".includes(FC)) zC++;
          else if (")]}".includes(FC)) {
            if (0 === zC) return -1 === wC ? null : CC.slice(wC + 1, cC);
            zC--
          } else "," === FC && 0 === zC && (wC = cC)
        }
        return null
      }

      function xC(CC, FC) {
        const zC = (0, IC.i)(CC);
        if (OC(CC, FC)) return {
          hint: `a bigger ${CC} makes the wait before it runs longer`,
          ...iC
        };
        const wC = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${zC}(?![\\w$])(?!\\s*[/-])`);
        return nC(CC) && wC.test(FC) ? {
          hint: `a bigger ${CC} makes it last longer`,
          ...NC
        } : null
      }

      function ZC(CC, FC) {
        var zC;
        return null !== (zC = PC(CC, FC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== zC ? zC : xC(CC, FC)
      }

      function EC(CC, FC) {
        var zC, IC;
        return null !== (zC = null === (IC = ZC(CC, FC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === IC ? void 0 : IC.hint) && void 0 !== zC ? zC : null
      }
    },
    10422: (CC, FC, zC) => {
        zC.d(FC, {
          A: () => tC,
          C: () => lC,
          D: () => fC,
          b: () => NC,
          c: () => vC,
          d: () => XC,
          f: () => dC,
          h: () => kC,
          j: () => xC,
          k: () => EC,
          n: () => WC,
          r: () => oC,
          u: () => uC,
          w: () => iC
        });
        var IC = zC(10427),
          wC = zC(10430),
          cC = zC(10442);
        const gC = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          yC = /[\u0000-\u001f\u007f-\u009f]/g;

        function kC(CC, FC) {
          const zC = CC.replace(gC, "").replace(yC, " ").replace(/\s+/g, " ").trim();
          return zC.length > FC ? `${GC(zC,FC-1).trimEnd()}\u2026` : zC
        }

        function GC(CC, FC) {
          const zC = CC.charCodeAt(FC - 1);
          return CC.slice(0, zC >= 55296 && zC <= 56319 ? FC - 1 : FC)
        }

        function vC(CC, FC) {
          return CC.length <= FC ? CC : `${GC(CC,Math.max(0,FC-1))}\u2026`
        }
        const pC = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          nC = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          MC = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function NC(CC) {
          var FC, zC, IC, wC;
          const cC = kC(CC, 1 / 0);
          if ("" === cC) return "empty";
          const gC = null !== (FC = null === (zC = cC.match(pC)) || void 0 === zC ? void 0 : zC.length) && void 0 !== FC ? FC : 0,
            yC = null !== (IC = null === (wC = cC.match(MC)) || void 0 === wC ? void 0 : wC.length) && void 0 !== IC ? IC : 0;
          return gC > 0 && (nC.test(cC) ? gC >= yC : gC >= 2 && gC > yC) ? "updateNotes" : "description"
        }

        function iC(CC) {
          return `game-text-${CC}`
        }

        function tC() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const JC = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function fC(CC, FC) {
          let zC = FC;
          for (let IC = ""; zC !== IC;) IC = zC, zC = zC.replace(JC, "");
          return `<${CC}>\n${zC}\n</${CC}>`
        }
        const UC = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          SC = .15,
          PC = 100,
          WC = "Messages my game sends";

        function VC(CC) {
          return CC.map((CC => {
                let {
                  text: FC,
                  where: zC,
                  line: IC
                } = CC;
                return void 0 === IC ? `- ${zC}: ${JSON.stringify(vC(FC,PC))}` : `- ${zC}, current line ${wC=IC,wC.includes("`")?`\`\` ${wC} \`\``: `\`${wC}\``
              }
              `;var wC}))}const aC=/[<>*/%+]|-\s*[\w(]|[!=]==?/,HC=.2;function RC(CC){return CC>=1e3?Math.round(CC/100)/10+"k":String(CC)}function OC(CC,FC){return CC.length>FC?`
              $ {
                GC(CC, FC - 2)
              }
              \u2026.
              `:CC}function bC(CC,FC,zC){const IC=[];let wC=0;for(const[cC,gC]of CC.entries()){const yC=CC.length-cC-1,kC=yC>0?zC(yC).length+1:0;if(wC+gC.length+1+kC>FC){const wC=CC.length-cC;return 0===IC.length&&zC(wC).length>FC?[]:[...IC,zC(wC)]}IC.push(gC),wC+=gC.length+1}return IC}const xC=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),ZC=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],EC=Object.fromEntries(ZC.map((CC=>{let{callback:FC,params:zC}=CC;return[FC,zC]}))),QC=2;function DC(CC,FC){const zC=[];for(const IC of(null!==FC&&void 0!==FC?FC:[]).slice(0,QC)){if(null===IC)break;zC.push(IC)}return 0===zC.length?CC:`
              $ {
                CC
              }($ {
                zC.join(", ")
              })`}function uC(CC,FC){let zC=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const IC=new Map(CC.callbacks.map((CC=>{let{name:FC,params:zC}=CC;return[FC,zC]}))),wC=[...FC,...IC.keys()].join(" "),cC=ZC.filter((CC=>{let{callback:FC,pattern:cC,isOnlyDefined:gC}=CC;return(!zC||"tick"!==FC)&&(IC.has(FC)||!0!==gC&&(void 0===cC||cC.test(wC)))})),gC=dC(CC),yC=cC.map((CC=>{let{callback:FC,action:zC,params:wC}=CC;const cC=IC.has(FC),yC=IC.get(FC),kC=DC(FC,cC?yC:wC),GC=cC&&0===(null===yC||void 0===yC?void 0:yC.length)&&wC.length>0?`, add its parameter$ {
                1 === wC.length ? "" : "s"
              }
              $ {
                wC.join(", ")
              }
              `:"";return`
              $ {
                kC
              }($ {
                  zC
                }
                $ {
                  cC || gC ? "" : ", not in my code yet"
                }
                $ {
                  GC
                })`})),kC=zC?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                yC.join(", ")
              }.$ {
                kC
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const qC=/past \d+k characters|don'
              t parse / ;

              function dC(CC) {
                return CC.omitted.some((CC => qC.test(CC)))
              }
              const hC = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), TC = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, BC = /snapshot|balance|heartbeat|periodic|autosave/i;

              function XC(CC, FC, zC) {
                var IC;
                const wC = (null !== (IC = null === zC || void 0 === zC ? void 0 : zC.events) && void 0 !== IC ? IC : []).filter((FC => FC.isLiteralType && FC.eventType.toLowerCase() === CC.toLowerCase()));
                return wC.length > 0 && wC.every((CC => {
                  let {
                    where: FC,
                    guard: zC
                  } = CC;
                  const IC = FC.split(" > ")[0];
                  return hC.has(IC) || "tick" === FC && (null === zC || TC.test(zC))
                })) ? "timed" : BC.test(CC) || BC.test(FC) ? "named" : null
              }

              function mC(CC) {
                return `fires when: ${CC.where}${null===CC.guard?"":` if ${CC.guard}`}`
              }

              function LC(CC) {
                const FC = CC.map(mC),
                  zC = [...new Set(CC.flatMap((CC => null === CC.numberExpression ? [] : [CC.numberExpression])))],
                  IC = [...new Set(CC.flatMap((CC => null === CC.valueExpression ? [] : [CC.valueExpression])))];
                return [...FC, ...IC.length > 0 ? [`value = ${IC.join(" or ")}`] : [], ...zC.length > 0 ? [`number = ${zC.join(" or ")}`] : [], ...CC.some((CC => !CC.hasPosition)) ? [] : ["with a position"]].join("; ")
              }

              function lC(CC, FC, zC) {
                var IC;
                let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC.length;
                const cC = CC => Math.floor(zC * UC[CC]),
                  gC = [],
                  yC = CC.sources.map((CC => `${CC.name} (${RC(CC.chars)} characters)`)),
                  kC = `Code: ${RC(CC.totalChars)} characters, ${CC.codeBlockCount} code block${1===CC.codeBlockCount?"":"s"}, ${CC.style}. Largest: ${yC.join(", ")}.`;
                gC.push(OC(kC, cC("sources")));
                const GC = new Map;
                for (const vC of CC.events) {
                  var pC;
                  const CC = vC.isLiteralType ? vC.eventType : `(${vC.eventType})`;
                  GC.set(CC, [...null !== (pC = GC.get(CC)) && void 0 !== pC ? pC : [], vC])
                }
                const nC = new Map([...GC].map((CC => {
                    let [FC, zC] = CC;
                    return [FC.toLowerCase(), {
                      eventType: FC,
                      events: zC
                    }]
                  }))),
                  MC = new Set;
                let NC = !1;
                const iC = CC => {
                    const FC = GC.has(CC) ? {
                      eventType: CC,
                      events: GC.get(CC)
                    } : nC.get(CC.toLowerCase());
                    return void 0 === FC ? NC = !0 : MC.add(FC.eventType), FC
                  },
                  tC = FC.slice(0, wC).map((CC => {
                    let {
                      eventType: FC
                    } = CC;
                    const zC = iC(FC);
                    return void 0 === zC ? `- ${FC}: not in the current code` : `- ${FC}: ${LC(zC.events)}`
                  }));
                for (const {
                    eventType: vC
                  }
                  of FC.slice(wC)) iC(vC);
                tC.length > 0 && gC.push("Events in my data, and where my code sends them:", ...bC(tC, cC("events"), (CC => `- and ${CC} more`)));
                const JC = [...GC.keys()].filter((CC => !MC.has(CC) && (!NC || GC.get(CC).some((CC => CC.isLiteralType)))));
                if (JC.length > 0) {
                  const CC = `Events my code already sends that my data doesn't show yet, so they are built already: ${JC.join(", ")}.`;
                  gC.push(OC(CC, cC("codeOnlyEvents")))
                }
                if (CC.analyticsHelpers.length > 0 && gC.push(`My code sends events through its own function${1===CC.analyticsHelpers.length?"":"s"} ${CC.analyticsHelpers.join(", ")}.`), gC.push(CC.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), CC.callbacks.length > 0) {
                  const FC = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${CC.callbacks.map((CC=>{const FC=[xC.get(CC.name),CC.chars>0?`${RC(CC.chars)} characters`:void 0].filter((CC=>void 0!==CC)),zC=DC(CC.name,CC.params);return FC.length>0?`${zC} (${FC.join(", ")})`:zC})).join(", ")}.`;
                  gC.push(OC(FC, cC("callbacks")))
                } else gC.push("My code defines no game callbacks.");
                const fC = null !== (IC = CC.messages) && void 0 !== IC ? IC : [];
                let aC = cC("playerText");
                if (fC.length > 0) {
                  const CC = [`${WC} players, with where and its current line if known:`, ...bC(VC(fC), Math.floor(zC * SC), (CC => `- and ${CC} more`))];
                  gC.push(...CC), aC -= CC.join("\n").length + 1
                }
                const ZC = fC.map((CC => {
                    let {
                      text: FC
                    } = CC;
                    return FC.toLowerCase()
                  })),
                  EC = CC.playerText.filter((CC => {
                    const FC = CC.toLowerCase().trim();
                    return !ZC.some((CC => CC.includes(FC)))
                  })).map((CC => `- ${JSON.stringify(vC(CC,PC))}`)),
                  QC = fC.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                EC.length > 0 && aC > QC.length && gC.push(QC, ...bC(EC, aC, (CC => `- and ${CC} more`)));
                const uC = 0 === CC.omitted.length ? null : OC(`Left out of this summary of my code: ${CC.omitted.join("; ")}.`, cC("notes")),
                  qC = zC - gC.join("\n").length - 1 - (null === uC ? 0 : uC.length + 1);
                return gC.push(...eC(CC.constants, Math.max(cC("constants"), Math.min(qC, Math.floor(zC * HC))), cC("constants"))), null !== uC && gC.push(uC), gC
              }

              function eC(CC, FC) {
                let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC;
                const wC = CC.map((CC => {
                    let {
                      name: FC,
                      value: zC,
                      declaredWith: IC
                    } = CC;
                    const wC = (0, cC.i)(FC);
                    return null !== wC ? `${wC.object} { ${wC.key}: ${zC} }` : `${void 0===IC?"":`${IC} `}${FC} = ${zC}`
                  })),
                  gC = CC.map((CC => void 0 === CC.usedIn ? null : (0, IC.d)(CC.name, CC.usedIn, CC.value))),
                  yC = FC => null !== gC[FC] ? 2 : Number(aC.test(CC[FC].usedIn)),
                  kC = CC.map(((CC, FC) => ({
                    index: FC,
                    usedIn: CC.usedIn
                  }))).filter((CC => {
                    let {
                      usedIn: FC
                    } = CC;
                    return void 0 !== FC
                  })).sort(((CC, FC) => yC(CC.index) - yC(FC.index) || FC.index - CC.index)),
                  GC = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                for (let IC = 0; IC < kC.length; IC++) {
                  const zC = new Set(kC.slice(0, IC).map((CC => {
                      let {
                        index: FC
                      } = CC;
                      return FC
                    }))),
                    cC = CC.map(((CC, FC) => {
                      if (void 0 === CC.usedIn || zC.has(FC)) return `- ${wC[FC]}`;
                      const IC = gC[FC];
                      return null === IC ? `- ${wC[FC]}, used in: ${CC.usedIn}` : `- ${wC[FC]}, used in: ${CC.usedIn.replace(/;$/,"")}. So ${IC}`
                    }));
                  if ([GC, ...cC].join("\n").length <= FC) return [GC, ...cC]
                }
                const vC = bC(wC, Math.min(FC, zC) - 40, (CC => `and ${CC} more`));
                return 0 === vC.length ? [] : [`Constants my code is tuned by: ${jC(vC).join("; ")}.`]
              }
              const sC = /^(.+?) \{ (.*) \}$/;

              function jC(CC) {
                const FC = [];
                let zC = null;
                for (const wC of CC) {
                  var IC;
                  const CC = sC.exec(wC);
                  null === CC || (null === (IC = zC) || void 0 === IC ? void 0 : IC.object) !== CC[1] ? (zC = null === CC ? null : {
                    object: CC[1],
                    properties: [CC[2]]
                  }, FC.push(wC)) : (zC.properties.push(CC[2]), FC[FC.length - 1] = `${zC.object} { ${zC.properties.join(", ")} }`)
                }
                return FC
              }
              const KC = 8, YC = 4, rC = 4, AC = 60;

              function oC(CC, FC) {
                var zC, IC, cC;
                const gC = [],
                  yC = FC.slice(0, KC).map((CC => {
                    let {
                      eventType: FC,
                      values: zC
                    } = CC;
                    const IC = (null !== zC && void 0 !== zC ? zC : []).filter((CC => "" !== CC)),
                      wC = IC.slice(0, YC).join(", ");
                    return 0 === IC.length ? FC : `${FC} (${wC}${IC.length>YC?", \u2026":""})`
                  })),
                  kC = new Set(FC.map((CC => {
                    let {
                      eventType: FC
                    } = CC;
                    return FC.toLowerCase()
                  }))),
                  GC = (null !== (zC = null === CC || void 0 === CC ? void 0 : CC.events) && void 0 !== zC ? zC : []).filter((CC => CC.isLiteralType && !kC.has(CC.eventType.toLowerCase()))).map((CC => CC.eventType)),
                  pC = [...yC, ...new Set(GC)].slice(0, KC + 2);
                pC.length > 0 && gC.push(`- Logs these custom events: ${pC.join(", ")}.`);
                const nC = (0, wC.z)(CC);
                if (null !== nC && gC.push(`- When a player joins (onPlayerJoin), my code already ${nC}.`), null !== CC && 0 === (null !== (IC = null === (cC = CC.messages) || void 0 === cC ? void 0 : cC.length) && void 0 !== IC ? IC : 0)) {
                  const FC = CC.playerText.slice(0, rC).map((CC => JSON.stringify(vC(CC, AC))));
                  FC.length > 0 && gC.push(`- Already shows players messages like ${FC.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return gC
              }
            }, 10442: (CC, FC, zC) => {
              zC.d(FC, {
                c: () => kC,
                d: () => WC,
                e: () => tC,
                i: () => yC,
                m: () => wC,
                n: () => gC,
                p: () => MC,
                r: () => vC,
                s: () => nC,
                u: () => GC
              });
              const IC = [{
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
                wC = new Set(IC.map((CC => {
                  let {
                    call: FC
                  } = CC;
                  return /^api\.(\w+)/.exec(FC)[1]
                }))),
                cC = "Game API calls";

              function gC() {
                return [`${cC}, the only ones your code may use (playerId: the player, as my callback names it):`, ...IC.map((CC => {
                  let {
                    call: FC,
                    does: zC
                  } = CC;
                  return `- \`${FC}\`: ${zC}`
                }))]
              }

              function yC(CC) {
                const FC = CC.lastIndexOf(".");
                return -1 === FC ? null : {
                  object: CC.slice(0, FC),
                  key: CC.slice(FC + 1)
                }
              }

              function kC(CC) {
                const FC = new Map;
                for (const {
                    name: cC
                  }
                  of CC) {
                  var zC, IC, wC;
                  const CC = null !== (zC = null === (IC = yC(cC)) || void 0 === IC ? void 0 : IC.key) && void 0 !== zC ? zC : cC;
                  FC.set(CC, (null !== (wC = FC.get(CC)) && void 0 !== wC ? wC : 0) + 1)
                }
                return FC
              }

              function GC(CC, FC) {
                var zC;
                const IC = null === (zC = yC(CC)) || void 0 === zC ? void 0 : zC.key;
                return void 0 !== IC && 1 === FC.get(IC) ? IC : null
              }

              function vC(CC) {
                const FC = CC.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(FC) ? Number(FC.replace(/_/g, "")) : null
              }

              function pC(CC) {
                const {
                  name: FC,
                  value: zC,
                  declaredWith: IC,
                  isOwnLine: wC
                } = CC;
                if (void 0 === IC || !0 !== wC || zC.includes("\u2026") || /^["'`]/.test(zC)) return null;
                const cC = yC(FC);
                return null === cC ? `${IC} ${FC} = ${zC}` : `${cC.key}: ${zC},`
              }

              function nC(CC) {
                return null === CC || void 0 === CC ? null : new Map(CC.constants.flatMap((CC => {
                  const FC = pC(CC);
                  return null === FC ? [] : [
                    [CC.name, FC]
                  ]
                })))
              }

              function MC(CC) {
                const FC = pC(CC);
                if (null === FC) return null;
                const zC = yC(CC.name);
                return `current line \`${FC}\`${null===zC?"":` inside \`${zC.object}\``}`
              }
              const NC = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                iC = 200;

              function tC(CC) {
                const FC = CC.length > iC ? null : NC.exec(CC.trim());
                return null === FC ? null : {
                  path: FC[2],
                  value: FC[3].trim()
                }
              }
              const JC = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                fC = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                UC = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                SC = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                PC = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function WC(CC, FC, zC, IC) {
                var wC, cC, gC;
                let kC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const GC = CC.split("\n").filter((CC => "" !== CC.trim())),
                  vC = 1 === GC.length ? GC[0].trim() : "",
                  pC = vC.length > iC ? null : NC.exec(vC);
                if (null === pC) return {
                  code: CC,
                  where: FC
                };
                const [, nC, MC, tC] = pC, WC = yC(MC), aC = null !== (wC = null === WC || void 0 === WC ? void 0 : WC.key) && void 0 !== wC ? wC : MC, HC = `${aC}: ${tC.trim()},`, RC = null === FC || null === (cC = UC.exec(FC)) || void 0 === cC ? void 0 : cC[1];
                if (null !== WC && void 0 !== RC && !VC(RC, WC.object)) return {
                  code: CC,
                  where: FC
                };
                if (null !== FC && (null === (gC = JC.exec(FC)) || void 0 === gC ? void 0 : gC[1]) === aC) return {
                  code: HC,
                  where: FC
                };
                const OC = null === FC ? null : fC.exec(FC);
                if (null === WC && void 0 === nC && (null === OC || void 0 === OC ? void 0 : OC[2]) === MC) return {
                  code: `${OC[1]} ${MC} = ${tC.trim()}`,
                  where: FC
                };
                if (null === WC || !0 !== (null === zC || void 0 === zC ? void 0 : zC.has(MC))) return {
                  code: CC,
                  where: FC
                };
                if (!(null === FC || /\breplace the line\b/i.test(FC) || [...FC.matchAll(PC)].some((CC => {
                    let [FC] = CC;
                    return VC(FC, WC.object)
                  })))) return {
                  code: CC,
                  where: FC
                };
                const bC = null === kC || void 0 === kC ? void 0 : kC.get(MC),
                  xC = null === FC ? null : SC.exec(FC),
                  ZC = void 0 !== bC && bC.startsWith(`${aC}:`) ? bC : null !== xC && xC[1] === MC ? `${aC}: ${xC[2].trim()},` : null;
                return null !== ZC ? {
                  code: HC,
                  where: `${IC("Replace the line")} \`${ZC}\` ${IC("inside")} \`${WC.object}\``
                } : {
                  code: HC,
                  where: void 0 === RC ? `${IC("Replace the line starting")} \`${aC}:\` ${IC("inside")} \`${WC.object}\`` : FC
                }
              }

              function VC(CC, FC) {
                return CC === FC || FC.startsWith(`${CC}.`)
              }
            }, 10394: (CC, FC, zC) => {
              zC.d(FC, {
                C: () => tC,
                E: () => UC,
                G: () => PC,
                I: () => fC,
                M: () => pC,
                Q: () => GC,
                R: () => MC,
                e: () => NC,
                f: () => yC,
                i: () => gC,
                m: () => iC,
                n: () => nC,
                q: () => vC,
                t: () => cC,
                u: () => wC,
                x: () => SC,
                y: () => WC
              });
              var IC = zC(8795);
              const wC = 2e3,
                cC = 2e4;

              function gC(CC) {
                return CC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function yC(CC) {
                return CC.replace(/\$/g, "\\$")
              }
              const kC = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function GC(CC, FC) {
                kC.lastIndex = FC;
                const zC = kC.exec(CC);
                return zC.index + zC[0].length
              }

              function vC(CC) {
                return (0, IC.A)(CC, /\s+/g, (0, IC.s)(".!?")).flatMap((CC => CC.split("\n")))
              }

              function pC(CC, FC) {
                let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC;
                const IC = [...CC.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((CC => CC.index)),
                  wC = IC.filter((CC => CC < FC)),
                  cC = IC.find((CC => CC >= zC));
                return [0 === wC.length ? 0 : wC.at(-1) + 1, void 0 === cC ? CC.length : cC + 1]
              }

              function nC(CC, FC) {
                const zC = CC.charCodeAt(FC - 1);
                return CC.slice(0, FC > 0 && FC < CC.length && zC >= 55296 && zC <= 56319 ? FC - 1 : FC)
              }

              function MC(CC, FC) {
                return `${FC}${CC.replace(/\\/g,"\\\\").split(FC).join(`\\${FC}`)}${FC}`
              }

              function NC(CC) {
                return CC.charAt(0).toUpperCase() + CC.slice(1)
              }

              function iC(CC) {
                return Math.round(CC).toLocaleString("en-US")
              }

              function tC(CC) {
                return CC.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((CC => "" !== CC))
              }
              const JC = 3;

              function fC(CC, FC) {
                return tC(CC).filter((CC => CC.length >= JC && !/\d/.test(CC))).map((CC => `${CC} ${FC}`))
              }

              function UC(CC) {
                return CC.split(/[\s:_]+/).filter((CC => "" !== CC)).map(gC).join("[`:_\\s]+")
              }

              function SC(CC) {
                return tC(CC.split(".").pop())
              }

              function PC(CC) {
                return CC.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function WC(CC) {
                let FC = null;
                return () => {
                  const zC = FC ??= CC();
                  return zC.catch((() => {
                    FC === zC && (FC = null)
                  })), zC
                }
              }
            }
          };
          Object.freeze(modules);
          for (const CC in modules) Object.freeze(modules[CC]);