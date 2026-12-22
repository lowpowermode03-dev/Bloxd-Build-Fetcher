export const id = 165;
export const ids = [165];
export const modules = {
    9369: (II, LI, eI) => {
      eI.d(LI, {
        A: () => cI,
        D: () => nI,
        c: () => NI,
        g: () => GI,
        k: () => TI,
        o: () => sI,
        s: () => VI,
        t: () => BI,
        v: () => yI,
        z: () => fI
      });
      var AI = eI(9331),
        XI = eI(9373);
      const aI = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        KI = new Set(["giveItem", "applyEffect"]);

      function SI(II) {
        return II.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function fI(II, LI) {
        const eI = [];
        let AI = 0,
          XI = null,
          aI = LI;
        for (let KI = LI; KI < II.length; KI++) {
          const LI = II[KI];
          if (null !== XI) "\\" === LI ? KI++ : LI === XI && (XI = null);
          else if ('"' === LI || "'" === LI || "`" === LI) XI = LI;
          else if ("([{".includes(LI)) AI++;
          else if (")]}".includes(LI)) {
            if (0 === AI) return eI.push(II.slice(aI, KI).trim()), eI;
            AI--
          } else "," === LI && 0 === AI && (eI.push(II.slice(aI, KI).trim()), aI = KI + 1)
        }
        return null
      }

      function GI(II, LI) {
        var eI, AI, XI, aI;
        const KI = null !== (eI = null !== (AI = null === (XI = /^\[\s*(.*?)\s*\]$/.exec(null !== II && void 0 !== II ? II : "")) || void 0 === XI ? void 0 : XI[1]) && void 0 !== AI ? AI : II) && void 0 !== eI ? eI : "",
          SI = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(KI);
        return null !== SI ? SI[2] : null !== (aI = LI.get(KI)) && void 0 !== aI ? aI : null
      }

      function uI(II) {
        const LI = /\bapi\.\w+\s*\(/.exec(II);
        return null === LI ? null : fI(II, LI.index + LI[0].length)
      }

      function yI(II, LI, eI, AI) {
        var XI, aI;
        const KI = null === (XI = uI(LI)) || void 0 === XI ? void 0 : XI[0];
        if (void 0 === II || void 0 === KI) return !1;
        if (II.replace(/\s+/g, "") === KI.replace(/\s+/g, "")) return !0;
        const SI = null === (aI = AI.callbacks.find((II => {
            let {
              name: LI
            } = II;
            return LI === eI
          }))) || void 0 === aI ? void 0 : aI.params,
          fI = (null !== SI && void 0 !== SI ? SI : []).filter((II => null !== II && /player|id$|^p$/i.test(II)));
        return void 0 !== SI && 1 === fI.length
      }

      function TI(II, LI, eI) {
        let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === II || null === LI || null === eI || void 0 === eI || II.length > AI.t || /\breplace\b/i.test(LI)) return null;
        const TI = new Set(eI.callbacks.map((II => {
            let {
              name: LI
            } = II;
            return LI
          }))),
          HI = [...LI.matchAll(XI.f)].map((II => {
            let [LI] = II;
            return LI
          })).filter((II => TI.has(II)));
        if (1 !== new Set(HI).size) return null;
        const vI = HI[0],
          cI = EI(eI.constants);
        for (const AI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var JI;
          const LI = AI[1],
            TI = fI(II, AI.index + AI[0].length);
          if (null === TI) continue;
          const HI = Object.hasOwn(aI, LI) ? aI[LI] : void 0;
          if (void 0 !== HI) {
            var BI;
            const II = GI(TI[HI], cI),
              AI = null === II ? void 0 : (null !== (BI = eI.messages) && void 0 !== BI ? BI : []).find((eI => {
                var AI;
                const aI = void 0 === eI.line || null === (AI = /\bapi\.(\w+)/.exec(eI.line)) || void 0 === AI ? void 0 : AI[1];
                return (0, XI.j)(eI.where) === vI && !eI.text.includes("\u2026") && SI(eI.text) === SI(II) && (void 0 === aI || aI === LI)
              }));
            var hI;
            if (void 0 !== AI) return {
              where: AI.where,
              line: null !== (hI = AI.line) && void 0 !== hI ? hI : null,
              text: AI.text
            };
            continue
          }
          if (!KI.has(LI)) continue;
          const dI = TI.flatMap((II => {
              const LI = GI(II, cI);
              return null === LI ? [] : [LI]
            })),
            CI = 0 === dI.length ? void 0 : (null !== (JI = eI.calls) && void 0 !== JI ? JI : []).find((II => II.name === LI && (0, XI.j)(II.where) === vI && II.strings.join("\n") === dI.join("\n") && (void 0 === II.line || yI(TI[0], II.line, vI, eI)) && (uI || void 0 === II.line || zI(TI, II.line, cI, !0))));
          var pI;
          if (void 0 !== CI) return {
            where: CI.where,
            line: null !== (pI = CI.line) && void 0 !== pI ? pI : null,
            text: CI.strings.join(", ")
          }
        }
        return null
      }
      const HI = /^\s*api\.\w+\s*\(/,
        vI = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function cI(II, LI, eI) {
        if (null === II || II.length > AI.t) return null;
        const XI = II.split("\n"),
          aI = [],
          KI = [];
        let SI = "";
        for (const AI of XI) {
          const II = JI(AI) && !hI(SI) ? TI(AI, LI, eI) : null;
          null !== II && pI(AI, II, eI) ? aI.push({
            line: AI.trim(),
            done: II
          }) : KI.push(AI), "" === AI.trim() || /^\s*\/\//.test(AI) || (SI = AI)
        }
        const fI = KI.join("\n").trim(),
          GI = fI.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          uI = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(GI);
        return 0 !== aI.length && uI ? {
          code: fI,
          leftOut: aI
        } : null
      }

      function JI(II) {
        const LI = HI.exec(II);
        if (null === LI) return !1;
        const eI = BI(II, LI[0].length);
        return null !== eI && /^\s*;?\s*(?:\/\/.*)?$/.test(II.slice(eI + 1))
      }

      function BI(II, LI) {
        let eI = 0,
          AI = null;
        for (let XI = LI; XI < II.length; XI++) {
          const LI = II[XI];
          if (null !== AI) "\\" === LI ? XI++ : LI === AI && (AI = null);
          else if ('"' === LI || "'" === LI || "`" === LI) AI = LI;
          else if ("([{".includes(LI)) eI++;
          else if (")]}".includes(LI)) {
            if (0 === eI) return XI;
            eI--
          }
        }
        return null
      }

      function hI(II) {
        const LI = II.replace(/\/\/.*$/, "").trim();
        return vI.test(LI) && !/[{;]$/.test(LI)
      }

      function pI(II, LI, eI) {
        var AI, XI;
        if (!KI.has(null !== (AI = ZI(II)) && void 0 !== AI ? AI : "") || null === LI.line) return !0;
        const aI = uI(II),
          SI = EI(null !== (XI = null === eI || void 0 === eI ? void 0 : eI.constants) && void 0 !== XI ? XI : []);
        return null !== aI && zI(aI, LI.line, SI)
      }

      function zI(II, LI, eI) {
        var AI, XI;
        let aI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const KI = uI(LI);
        if (null === KI) return !1;
        const SI = null !== (AI = dI[null !== (XI = ZI(LI)) && void 0 !== XI ? XI : ""]) && void 0 !== AI ? AI : [],
          fI = II => {
            var LI;
            return null !== (LI = GI(II, eI)) && void 0 !== LI ? LI : II.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let uI = 1; uI < Math.max(II.length, KI.length); uI++) {
          var yI, TI;
          const LI = null !== (yI = II[uI]) && void 0 !== yI ? yI : SI[uI],
            AI = null !== (TI = KI[uI]) && void 0 !== TI ? TI : SI[uI];
          if (void 0 === LI || void 0 === AI) return !1;
          if ((!aI || null === GI(LI, eI)) && fI(LI) !== fI(AI)) return !1
        }
        return !0
      }
      const dI = {
          giveItem: [void 0, void 0, "1"]
        },
        CI = {
          giveItem: 1,
          applyEffect: 1
        },
        wI = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        mI = /`([^`\n]+)`/g,
        UI = 1e3;

      function sI(II, LI) {
        if (null === LI || void 0 === LI || II.length > UI || !II.includes("api.")) return null;
        const eI = new Set([...II.matchAll(XI.f)].map((II => {
          let [LI] = II;
          return LI
        })));
        if (eI.size > 1 || 0 === eI.size && !wI.test(II)) return null;
        const AI = 1 === eI.size ? [...eI][0] : "onPlayerJoin",
          aI = EI(LI.constants);
        for (const [, uI] of II.matchAll(mI))
          for (const II of uI.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var KI;
            const eI = II[1],
              yI = Object.hasOwn(CI, eI) ? CI[eI] : void 0,
              TI = void 0 === yI ? null : fI(uI, II.index + II[0].length),
              HI = null === TI || void 0 === yI ? null : GI(TI[yI], aI);
            if (null === HI) continue;
            const vI = (null !== (KI = LI.calls) && void 0 !== KI ? KI : []).find((II => {
              var LI;
              return II.name === eI && (0, XI.j)(II.where) === AI && (null === (LI = II.strings[0]) || void 0 === LI ? void 0 : LI.trim().toLowerCase()) === HI.trim().toLowerCase()
            }));
            var SI;
            if (void 0 !== vI) return {
              where: vI.where,
              line: null !== (SI = vI.line) && void 0 !== SI ? SI : null,
              text: vI.strings[0]
            }
          }
        return null
      }
      const WI = 4,
        FI = 2,
        lI = 50;

      function nI(II) {
        var LI, eI;
        if (null === II || void 0 === II) return null;
        const AI = (null !== (LI = II.calls) && void 0 !== LI ? LI : []).flatMap((II => {
            let {
              name: LI,
              strings: eI,
              where: AI
            } = II;
            return "onPlayerJoin" !== (0, XI.j)(AI) || void 0 === eI[0] ? [] : "giveItem" === LI ? [eI[0]] : "applyEffect" === LI ? [`the ${eI[0]} effect`] : []
          })),
          aI = (null !== (eI = II.messages) && void 0 !== eI ? eI : []).filter((II => {
            let {
              where: LI
            } = II;
            return "onPlayerJoin" === (0, XI.j)(LI)
          })).slice(0, FI).map((II => {
            let {
              text: LI
            } = II;
            return JSON.stringify(LI.length > lI ? `${LI.slice(0,lI-1).trimEnd()}\u2026` : LI)
          })),
          KI = [...new Set(AI)].slice(0, WI),
          SI = [...0 === KI.length ? [] : [`gives ${DI(KI)}`], ...0 === aI.length ? [] : [`says ${DI(aI)}`]];
        return 0 === SI.length ? null : SI.join(", and ")
      }

      function DI(II) {
        var LI;
        return II.length <= 1 ? null !== (LI = II[0]) && void 0 !== LI ? LI : "" : `${II.slice(0,-1).join(", ")} and ${II[II.length-1]}`
      }
      const OI = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function MI(II) {
        return new Set(II.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((II => "" === II || OI.has(II) ? [] : /^(?:minutes?|mins?)$/.test(II) ? ["min"] : /^(?:seconds?|secs?)$/.test(II) ? ["sec"] : [II.length > 3 && II.endsWith("s") && !II.endsWith("ss") ? II.slice(0, -1) : II])))
      }

      function NI(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const AI = MI(II),
          XI = MI(LI);
        return AI.size >= 2 && AI.size >= eI * XI.size && [...AI].every((II => XI.has(II)))
      }

      function ZI(II) {
        var LI, eI;
        return void 0 === II ? null : null !== (LI = null === (eI = /\bapi\.(\w+)/.exec(II)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : null
      }
      const jI = .7,
        QI = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        iI = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function VI(II, LI, eI, KI, uI) {
        var yI, HI;
        if (null === II || null === LI || null === uI || void 0 === uI || II.length > AI.t) return null;
        const vI = (null !== (yI = uI.messages) && void 0 !== yI ? yI : []).filter((II => !II.text.includes("\u2026"))),
          cI = EI(uI.constants),
          JI = [];
        for (const AI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const LI = AI[1],
            eI = Object.hasOwn(aI, LI) ? aI[LI] : void 0,
            XI = void 0 === eI ? null : fI(II, AI.index + AI[0].length),
            KI = null === XI || void 0 === eI ? null : GI(XI[eI], cI);
          null !== KI && JI.push({
            name: LI,
            text: KI
          })
        }
        if (/\breplace\b/i.test(LI)) {
          var BI, hI, pI;
          const II = null === (BI = /`([^`\n]+)`/.exec(LI)) || void 0 === BI || null === (hI = BI[1]) || void 0 === hI ? void 0 : hI.replace(/\s+/g, " ").trim(),
            eI = void 0 === II ? void 0 : vI.find((LI => void 0 !== LI.line && LI.line.replace(/\s+/g, " ").trim() === II));
          return void 0 !== eI && 1 === JI.length && ZI(eI.line) === JI[0].name && NI(JI[0].text, eI.text, jI) && SI(JI[0].text) !== SI(eI.text) ? {
            kind: "sameWords",
            where: eI.where,
            line: null !== (pI = eI.line) && void 0 !== pI ? pI : null,
            text: eI.text
          } : null
        }
        const zI = new Set(uI.callbacks.map((II => {
            let {
              name: LI
            } = II;
            return LI
          }))),
          dI = new Set([...LI.matchAll(XI.f)].map((II => {
            let [LI] = II;
            return LI
          })).filter((II => zI.has(II))));
        if (1 !== dI.size) return null;
        const CI = [...dI][0],
          wI = vI.filter((II => (0, XI.j)(II.where) === CI));
        for (const {
            name: AI,
            text: XI
          }
          of JI) {
          const II = wI.find((II => ZI(II.line) === AI && NI(XI, II.text) && SI(XI) !== SI(II.text)));
          var mI;
          if (void 0 !== II) return {
            kind: "sameWords",
            where: II.where,
            line: null !== (mI = II.line) && void 0 !== mI ? mI : null,
            text: II.text
          }
        }
        const UI = wI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
          sI = QI.test(`${null!==eI&&void 0!==eI?eI:""}\n${KI}`);
        var WI;
        if ("onPlayerJoin" === CI && void 0 !== UI && sI && JI.some((II => {
            let {
              name: LI
            } = II;
            return "sendMessage" === LI
          }))) return {
          kind: "secondMessage",
          where: UI.where,
          line: null !== (WI = UI.line) && void 0 !== WI ? WI : null,
          text: UI.text
        };
        const FI = (null !== (HI = uI.calls) && void 0 !== HI ? HI : []).filter((II => "giveItem" === II.name && (0, XI.j)(II.where) === CI && void 0 !== II.strings[0]));
        return iI.test(null !== eI && void 0 !== eI ? eI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== TI(II, LI, uI, !0))) && FI.length > 0 ? {
          kind: "gives",
          where: CI,
          items: [...new Set(FI.map((II => II.strings[0])))]
        } : null
      }

      function EI(II) {
        return new Map(II.flatMap((II => {
          var LI;
          let {
            name: eI,
            value: AI
          } = II;
          const XI = null === (LI = /^(["'`])(.*)\1$/.exec(AI)) || void 0 === LI ? void 0 : LI[2];
          return void 0 === XI ? [] : [
            [eI, XI]
          ]
        })))
      }
    },
    9373: (II, LI, eI) => {
      eI.d(LI, {
        c: () => XI,
        f: () => AI,
        j: () => aI,
        l: () => KI,
        m: () => SI
      });
      const AI = /\b(?:on[A-Z]\w*|tick)\b/g,
        XI = /tick|loop|update/i;

      function aI(II) {
        return II.split(" > ")[0].trim()
      }

      function KI(II) {
        return II.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((II => II.split(">").map((II => II.trim()))))
      }

      function SI(II) {
        var LI;
        const eI = II.trim(),
          AI = null === (LI = /^\((.*)\)$/.exec(eI)) || void 0 === LI ? void 0 : LI[1];
        if (void 0 === AI) return eI;
        let XI = 0;
        for (const aI of AI)
          if (XI += "(" === aI ? 1 : ")" === aI ? -1 : 0, XI < 0) return eI;
        return AI.trim()
      }
    },
    9363: (II, LI, eI) => {
      eI.d(LI, {
        c: () => UI,
        e: () => sI
      });
      var AI = eI(9331),
        XI = eI(7742);
      const aI = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        KI = /(<=|>=|<|>)\s*$/,
        SI = /^\s*(<=|>=|<|>)(?![<>=])/,
        fI = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        GI = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        uI = 50,
        yI = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function TI(II) {
        return aI.test(II.split(".").pop())
      }

      function HI(II, LI, eI) {
        let AI = 0,
          XI = LI;
        for (; XI >= 0 && XI < II.length; XI += eI) {
          const LI = II[XI],
            aI = 1 === eI ? ")]}" : "([{";
          if ((1 === eI ? "([{" : ")]}").includes(LI)) AI++;
          else if (aI.includes(LI)) {
            if (0 === AI) break;
            AI--
          } else if (0 === AI) {
            const AI = 1 === eI ? II.slice(XI, XI + 2) : II.slice(XI - 1, XI + 1),
              aI = ">" === LI && "=" === II[XI - 1];
            if ("&&" === AI || "||" === AI || "?:,;".includes(LI) || "=" === LI && "<=" !== AI && ">=" !== AI || aI) break;
            if ("!" === LI && -1 === eI && "=" !== II[XI + 1]) return null
          }
        }
        const aI = (1 === eI ? II.slice(LI, XI) : II.slice(XI + 1, LI + 1)).trim();
        return "" === aI || aI.includes("\u2026") || 0 !== AI ? null : aI
      }
      const vI = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        cI = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        JI = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        BI = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function hI(II) {
        return II.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function pI(II) {
        const LI = hI(II);
        return /^(?:cost|price)$/.test(LI.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(LI[0]) || /^(?:needed|required)$/.test(LI.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const zI = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const dI = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        CI = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function wI(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          KI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (LI.length > uI) return null;
        if (AI) return {
          hint: `a bigger ${II} makes \`${LI}\` true later, so it lasts longer`,
          ...vI
        };
        const SI = `a bigger ${II} makes \`${LI}\` true ${eI?"more":"less"} often`,
          fI = function(II, LI, eI, AI) {
            var XI, aI;
            if (null === LI || ! function(II) {
                const LI = hI(II);
                return LI.includes("void") || LI.includes("height") || "y" === LI.at(-1) && LI.some((II => CI.test(II)))
              }(II) || !dI.test(LI)) return null;
            const [KI, SI] = AI ? ["sooner", "later"] : ["later", "sooner"], fI = null !== eI && /^-?\d+(?:\.\d+)?$/.test(eI.trim()) ? Number(eI) : null, GI = null !== (XI = null === eI || void 0 === eI || null === (aI = eI.trim().split(".")[1]) || void 0 === aI ? void 0 : aI.length) && void 0 !== XI ? XI : 0, uI = II => Number(((null !== fI && void 0 !== fI ? fI : 0) + II).toFixed(GI)), yI = null === fI ? "" : ` (${uI(3)} ${KI} than ${fI}, ${uI(-3)} ${SI})`;
            return {
              bigger: `higher = players are caught ${KI}`,
              smaller: `lower = players are caught ${SI}`,
              example: yI
            }
          }(II, XI, aI, eI !== KI);
        var GI;
        return null === fI ? eI && null !== XI && BI.test(XI) ? {
          hint: SI,
          ...JI
        } : {
          hint: SI,
          ...null !== (GI = pI(II)) && void 0 !== GI ? GI : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${SI}: ${fI.bigger}${fI.example}`,
          bigger: fI.bigger,
          smaller: fI.smaller
        }
      }

      function mI(II, LI) {
        const eI = (0, AI.g)(II);
        if (function(II, LI) {
            const eI = new RegExp(`^\\s*${(0,AI.g)(II)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...LI.matchAll(/\bsetTimeout\s*\(/g)].some((II => {
              const AI = function(II, LI) {
                let eI = 0,
                  AI = null,
                  XI = -1;
                for (let aI = LI; aI < II.length; aI++) {
                  const LI = II[aI];
                  if (null !== AI) "\\" === LI ? aI++ : LI === AI && (AI = null);
                  else if ('"' === LI || "'" === LI || "`" === LI) AI = LI;
                  else if ("([{".includes(LI)) eI++;
                  else if (")]}".includes(LI)) {
                    if (0 === eI) return -1 === XI ? null : II.slice(XI + 1, aI);
                    eI--
                  } else "," === LI && 0 === eI && (XI = aI)
                }
                return null
              }(LI, II.index + II[0].length);
              return null !== AI && eI.test(AI)
            }))
          }(II, LI)) return {
          hint: `a bigger ${II} makes the wait before it runs longer`,
          ...cI
        };
        const XI = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${eI}(?![\\w$])(?!\\s*[/-])`);
        return TI(II) && XI.test(LI) ? {
          hint: `a bigger ${II} makes it last longer`,
          ...vI
        } : null
      }

      function UI(II, LI) {
        var eI;
        return null !== (eI = function(II, LI, eI) {
          const aI = `${(0,AI.g)(II)}(?![\\w$])`,
            uI = II => (0, XI.e)(II, new RegExp(aI), XI.k).length > 0;
          for (const AI of (0, XI.e)(LI, new RegExp(aI, "g"), XI.k)) {
            const aI = LI.slice(0, AI.index),
              vI = LI.slice(AI.index + II.length),
              cI = (0, XI.e)(aI, KI, (0, XI.i)("<>=!"))[0];
            if (void 0 !== cI && fI.test(vI)) {
              const AI = cI[1],
                XI = HI(LI, aI.length - cI[0].length - 1, -1);
              if (null !== XI && !uI(XI)) {
                const LI = AI.startsWith(">") && TI(II) && yI.test(XI);
                return wI(II, `${XI} ${AI} ${II}`, AI.startsWith("<"), LI, XI, eI, zI.test(vI))
              }
            }
            const JI = SI.exec(vI);
            if (null !== JI && GI.test(aI)) {
              const XI = JI[1],
                aI = HI(LI, AI.index + II.length + JI[0].length, 1);
              if (null !== aI && !uI(aI)) return wI(II, `${II} ${XI} ${aI}`, XI.startsWith(">"), !1, aI, eI, zI.test(vI))
            }
          }
          return null
        }(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== eI ? eI : mI(II, LI)
      }

      function sI(II, LI) {
        var eI, AI;
        return null !== (eI = null === (AI = UI(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === AI ? void 0 : AI.hint) && void 0 !== eI ? eI : null
      }
    },
    9361: (II, LI, eI) => {
        eI.d(LI, {
          A: () => JI,
          E: () => YI,
          H: () => hI,
          b: () => vI,
          d: () => uI,
          e: () => EI,
          f: () => jI,
          g: () => fI,
          k: () => lI,
          o: () => DI,
          p: () => CI,
          r: () => bI,
          t: () => NI,
          w: () => cI
        });
        var AI = eI(9363),
          XI = eI(9369),
          aI = eI(9376);
        const KI = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          SI = /[\u0000-\u001f\u007f-\u009f]/g;

        function fI(II, LI) {
          const eI = II.replace(KI, "").replace(SI, " ").replace(/\s+/g, " ").trim();
          return eI.length > LI ? `${GI(eI,LI-1).trimEnd()}\u2026` : eI
        }

        function GI(II, LI) {
          const eI = II.charCodeAt(LI - 1);
          return II.slice(0, eI >= 55296 && eI <= 56319 ? LI - 1 : LI)
        }

        function uI(II, LI) {
          return II.length <= LI ? II : `${GI(II,Math.max(0,LI-1))}\u2026`
        }
        const yI = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          TI = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          HI = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function vI(II) {
          var LI, eI, AI, XI;
          const aI = fI(II, 1 / 0);
          if ("" === aI) return "empty";
          const KI = null !== (LI = null === (eI = aI.match(yI)) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0,
            SI = null !== (AI = null === (XI = aI.match(HI)) || void 0 === XI ? void 0 : XI.length) && void 0 !== AI ? AI : 0;
          return KI > 0 && (TI.test(aI) ? KI >= SI : KI >= 2 && KI > SI) ? "updateNotes" : "description"
        }

        function cI(II) {
          return `game-text-${II}`
        }

        function JI() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const BI = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function hI(II, LI) {
          let eI = LI;
          for (let AI = ""; eI !== AI;) AI = eI, eI = eI.replace(BI, "");
          return `<${II}>\n${eI}\n</${II}>`
        }
        const pI = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          zI = .15,
          dI = 100,
          CI = "Messages my game sends";

        function wI(II) {
          return II.map((II => {
                let {
                  text: LI,
                  where: eI,
                  line: AI
                } = II;
                return void 0 === AI ? `- ${eI}: ${JSON.stringify(uI(LI,dI))}` : `- ${eI}, current line ${XI=AI,XI.includes("`")?`\`\` ${XI} \`\``: `\`${XI}\``
              }
              `;var XI}))}const mI=/[<>*/%+]|-\s*[\w(]|[!=]==?/,UI=.2;function sI(II){return II>=1e3?Math.round(II/100)/10+"k":String(II)}function WI(II,LI){return II.length>LI?`
              $ {
                GI(II, LI - 2)
              }
              \u2026.
              `:II}function FI(II,LI,eI){const AI=[];let XI=0;for(const[aI,KI]of II.entries()){const SI=II.length-aI-1,fI=SI>0?eI(SI).length+1:0;if(XI+KI.length+1+fI>LI){const XI=II.length-aI;return 0===AI.length&&eI(XI).length>LI?[]:[...AI,eI(XI)]}AI.push(KI),XI+=KI.length+1}return AI}const lI=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),nI=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],DI=Object.fromEntries(nI.map((II=>{let{callback:LI,params:eI}=II;return[LI,eI]}))),OI=2;function MI(II,LI){const eI=[];for(const AI of(null!==LI&&void 0!==LI?LI:[]).slice(0,OI)){if(null===AI)break;eI.push(AI)}return 0===eI.length?II:`
              $ {
                II
              }($ {
                eI.join(", ")
              })`}function NI(II,LI){let eI=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const AI=new Map(II.callbacks.map((II=>{let{name:LI,params:eI}=II;return[LI,eI]}))),XI=[...LI,...AI.keys()].join(" "),aI=nI.filter((II=>{let{callback:LI,pattern:aI,isOnlyDefined:KI}=II;return(!eI||"tick"!==LI)&&(AI.has(LI)||!0!==KI&&(void 0===aI||aI.test(XI)))})),KI=jI(II),SI=aI.map((II=>{let{callback:LI,action:eI,params:XI}=II;const aI=AI.has(LI),SI=AI.get(LI),fI=MI(LI,aI?SI:XI),GI=aI&&0===(null===SI||void 0===SI?void 0:SI.length)&&XI.length>0?`, add its parameter$ {
                1 === XI.length ? "" : "s"
              }
              $ {
                XI.join(", ")
              }
              `:"";return`
              $ {
                fI
              }($ {
                  eI
                }
                $ {
                  aI || KI ? "" : ", not in my code yet"
                }
                $ {
                  GI
                })`})),fI=eI?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                SI.join(", ")
              }.$ {
                fI
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const ZI=/past \d+k characters|don'
              t parse / ;

              function jI(II) {
                return II.omitted.some((II => ZI.test(II)))
              }
              const QI = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), iI = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, VI = /snapshot|balance|heartbeat|periodic|autosave/i;

              function EI(II, LI, eI) {
                var AI;
                const XI = (null !== (AI = null === eI || void 0 === eI ? void 0 : eI.events) && void 0 !== AI ? AI : []).filter((LI => LI.isLiteralType && LI.eventType.toLowerCase() === II.toLowerCase()));
                return XI.length > 0 && XI.every((II => {
                  let {
                    where: LI,
                    guard: eI
                  } = II;
                  const AI = LI.split(" > ")[0];
                  return QI.has(AI) || "tick" === LI && (null === eI || iI.test(eI))
                })) ? "timed" : VI.test(II) || VI.test(LI) ? "named" : null
              }

              function xI(II) {
                return `fires when: ${II.where}${null===II.guard?"":` if ${II.guard}`}`
              }

              function YI(II, LI, eI) {
                var XI;
                let KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI.length;
                const SI = II => Math.floor(eI * pI[II]),
                  fI = [],
                  GI = II.sources.map((II => `${II.name} (${sI(II.chars)} characters)`)),
                  yI = `Code: ${sI(II.totalChars)} characters, ${II.codeBlockCount} code block${1===II.codeBlockCount?"":"s"}, ${II.style}. Largest: ${GI.join(", ")}.`;
                fI.push(WI(yI, SI("sources")));
                const TI = new Map;
                for (const AI of II.events) {
                  var HI;
                  const II = AI.isLiteralType ? AI.eventType : `(${AI.eventType})`;
                  TI.set(II, [...null !== (HI = TI.get(II)) && void 0 !== HI ? HI : [], AI])
                }
                const vI = new Map([...TI].map((II => {
                    let [LI, eI] = II;
                    return [LI.toLowerCase(), {
                      eventType: LI,
                      events: eI
                    }]
                  }))),
                  cI = new Set;
                let JI = !1;
                const BI = II => {
                    const LI = TI.has(II) ? {
                      eventType: II,
                      events: TI.get(II)
                    } : vI.get(II.toLowerCase());
                    return void 0 === LI ? JI = !0 : cI.add(LI.eventType), LI
                  },
                  hI = LI.slice(0, KI).map((II => {
                    let {
                      eventType: LI
                    } = II;
                    const eI = BI(LI);
                    return void 0 === eI ? `- ${LI}: not in the current code` : `- ${LI}: ${function(II){const LI=II.map(xI),eI=[...new Set(II.flatMap((II=>null===II.numberExpression?[]:[II.numberExpression])))],AI=[...new Set(II.flatMap((II=>null===II.valueExpression?[]:[II.valueExpression])))];return[...LI,...AI.length>0?[`value = ${AI.join(" or ")}`]:[],...eI.length>0?[`number = ${eI.join(" or ")}`]:[],...II.some((II=>!II.hasPosition))?[]:["with a position"]].join("; ")}(eI.events)}`
                  }));
                for (const {
                    eventType: AI
                  }
                  of LI.slice(KI)) BI(AI);
                hI.length > 0 && fI.push("Events in my data, and where my code sends them:", ...FI(hI, SI("events"), (II => `- and ${II} more`)));
                const nI = [...TI.keys()].filter((II => !cI.has(II) && (!JI || TI.get(II).some((II => II.isLiteralType)))));
                if (nI.length > 0) {
                  const II = `Events my code already sends that my data doesn't show yet, so they are built already: ${nI.join(", ")}.`;
                  fI.push(WI(II, SI("codeOnlyEvents")))
                }
                if (II.analyticsHelpers.length > 0 && fI.push(`My code sends events through its own function${1===II.analyticsHelpers.length?"":"s"} ${II.analyticsHelpers.join(", ")}.`), fI.push(II.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), II.callbacks.length > 0) {
                  const LI = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${II.callbacks.map((II=>{const LI=[lI.get(II.name),II.chars>0?`${sI(II.chars)} characters`:void 0].filter((II=>void 0!==II)),eI=MI(II.name,II.params);return LI.length>0?`${eI} (${LI.join(", ")})`:eI})).join(", ")}.`;
                  fI.push(WI(LI, SI("callbacks")))
                } else fI.push("My code defines no game callbacks.");
                const DI = null !== (XI = II.messages) && void 0 !== XI ? XI : [];
                let OI = SI("playerText");
                if (DI.length > 0) {
                  const II = [`${CI} players, with where and its current line if known:`, ...FI(wI(DI), Math.floor(eI * zI), (II => `- and ${II} more`))];
                  fI.push(...II), OI -= II.join("\n").length + 1
                }
                const NI = DI.map((II => {
                    let {
                      text: LI
                    } = II;
                    return LI.toLowerCase()
                  })),
                  ZI = II.playerText.filter((II => {
                    const LI = II.toLowerCase().trim();
                    return !NI.some((II => II.includes(LI)))
                  })).map((II => `- ${JSON.stringify(uI(II,dI))}`)),
                  jI = DI.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                ZI.length > 0 && OI > jI.length && fI.push(jI, ...FI(ZI, OI, (II => `- and ${II} more`)));
                const QI = 0 === II.omitted.length ? null : WI(`Left out of this summary of my code: ${II.omitted.join("; ")}.`, SI("notes")),
                  iI = eI - fI.join("\n").length - 1 - (null === QI ? 0 : QI.length + 1);
                return fI.push(... function(II, LI) {
                  let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
                  const XI = II.map((II => {
                      let {
                        name: LI,
                        value: eI,
                        declaredWith: AI
                      } = II;
                      const XI = (0, aI.m)(LI);
                      return null !== XI ? `${XI.object} { ${XI.key}: ${eI} }` : `${void 0===AI?"":`${AI} `}${LI} = ${eI}`
                    })),
                    KI = II.map((II => void 0 === II.usedIn ? null : (0, AI.e)(II.name, II.usedIn, II.value))),
                    SI = LI => null !== KI[LI] ? 2 : Number(mI.test(II[LI].usedIn)),
                    fI = II.map(((II, LI) => ({
                      index: LI,
                      usedIn: II.usedIn
                    }))).filter((II => {
                      let {
                        usedIn: LI
                      } = II;
                      return void 0 !== LI
                    })).sort(((II, LI) => SI(II.index) - SI(LI.index) || LI.index - II.index)),
                    GI = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let AI = 0; AI < fI.length; AI++) {
                    const eI = new Set(fI.slice(0, AI).map((II => {
                        let {
                          index: LI
                        } = II;
                        return LI
                      }))),
                      aI = II.map(((II, LI) => {
                        if (void 0 === II.usedIn || eI.has(LI)) return `- ${XI[LI]}`;
                        const AI = KI[LI];
                        return null === AI ? `- ${XI[LI]}, used in: ${II.usedIn}` : `- ${XI[LI]}, used in: ${II.usedIn.replace(/;$/,"")}. So ${AI}`
                      }));
                    if ([GI, ...aI].join("\n").length <= LI) return [GI, ...aI]
                  }
                  const uI = FI(XI, Math.min(LI, eI) - 40, (II => `and ${II} more`));
                  return 0 === uI.length ? [] : [`Constants my code is tuned by: ${RI(uI).join("; ")}.`]
                }(II.constants, Math.max(SI("constants"), Math.min(iI, Math.floor(eI * UI))), SI("constants"))), null !== QI && fI.push(QI), fI
              }
              const rI = /^(.+?) \{ (.*) \}$/;

              function RI(II) {
                const LI = [];
                let eI = null;
                for (const XI of II) {
                  var AI;
                  const II = rI.exec(XI);
                  null === II || (null === (AI = eI) || void 0 === AI ? void 0 : AI.object) !== II[1] ? (eI = null === II ? null : {
                    object: II[1],
                    properties: [II[2]]
                  }, LI.push(XI)) : (eI.properties.push(II[2]), LI[LI.length - 1] = `${eI.object} { ${eI.properties.join(", ")} }`)
                }
                return LI
              }
              const qI = 8, tI = 4, gI = 4, PI = 60;

              function bI(II, LI) {
                var eI, AI, aI;
                const KI = [],
                  SI = LI.slice(0, qI).map((II => {
                    let {
                      eventType: LI,
                      values: eI
                    } = II;
                    const AI = (null !== eI && void 0 !== eI ? eI : []).filter((II => "" !== II)),
                      XI = AI.slice(0, tI).join(", ");
                    return 0 === AI.length ? LI : `${LI} (${XI}${AI.length>tI?", \u2026":""})`
                  })),
                  fI = new Set(LI.map((II => {
                    let {
                      eventType: LI
                    } = II;
                    return LI.toLowerCase()
                  }))),
                  GI = (null !== (eI = null === II || void 0 === II ? void 0 : II.events) && void 0 !== eI ? eI : []).filter((II => II.isLiteralType && !fI.has(II.eventType.toLowerCase()))).map((II => II.eventType)),
                  yI = [...SI, ...new Set(GI)].slice(0, qI + 2);
                yI.length > 0 && KI.push(`- Logs these custom events: ${yI.join(", ")}.`);
                const TI = (0, XI.D)(II);
                if (null !== TI && KI.push(`- When a player joins (onPlayerJoin), my code already ${TI}.`), null !== II && 0 === (null !== (AI = null === (aI = II.messages) || void 0 === aI ? void 0 : aI.length) && void 0 !== AI ? AI : 0)) {
                  const LI = II.playerText.slice(0, gI).map((II => JSON.stringify(uI(II, PI))));
                  LI.length > 0 && KI.push(`- Already shows players messages like ${LI.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return KI
              }
            }, 9376: (II, LI, eI) => {
              eI.d(LI, {
                e: () => fI,
                h: () => CI,
                i: () => JI,
                m: () => SI,
                p: () => XI,
                q: () => KI,
                s: () => HI,
                w: () => uI,
                y: () => TI,
                z: () => GI
              });
              const AI = [{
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
                XI = new Set(AI.map((II => {
                  let {
                    call: LI
                  } = II;
                  return /^api\.(\w+)/.exec(LI)[1]
                }))),
                aI = "Game API calls";

              function KI() {
                return [`${aI}, the only ones your code may use (playerId: the player, as my callback names it):`, ...AI.map((II => {
                  let {
                    call: LI,
                    does: eI
                  } = II;
                  return `- \`${LI}\`: ${eI}`
                }))]
              }

              function SI(II) {
                const LI = II.lastIndexOf(".");
                return -1 === LI ? null : {
                  object: II.slice(0, LI),
                  key: II.slice(LI + 1)
                }
              }

              function fI(II) {
                const LI = new Map;
                for (const {
                    name: aI
                  }
                  of II) {
                  var eI, AI, XI;
                  const II = null !== (eI = null === (AI = SI(aI)) || void 0 === AI ? void 0 : AI.key) && void 0 !== eI ? eI : aI;
                  LI.set(II, (null !== (XI = LI.get(II)) && void 0 !== XI ? XI : 0) + 1)
                }
                return LI
              }

              function GI(II, LI) {
                var eI;
                const AI = null === (eI = SI(II)) || void 0 === eI ? void 0 : eI.key;
                return void 0 !== AI && 1 === LI.get(AI) ? AI : null
              }

              function uI(II) {
                const LI = II.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(LI) ? Number(LI.replace(/_/g, "")) : null
              }

              function yI(II) {
                const {
                  name: LI,
                  value: eI,
                  declaredWith: AI,
                  isOwnLine: XI
                } = II;
                if (void 0 === AI || !0 !== XI || eI.includes("\u2026") || /^["'`]/.test(eI)) return null;
                const aI = SI(LI);
                return null === aI ? `${AI} ${LI} = ${eI}` : `${aI.key}: ${eI},`
              }

              function TI(II) {
                return null === II || void 0 === II ? null : new Map(II.constants.flatMap((II => {
                  const LI = yI(II);
                  return null === LI ? [] : [
                    [II.name, LI]
                  ]
                })))
              }

              function HI(II) {
                const LI = yI(II);
                if (null === LI) return null;
                const eI = SI(II.name);
                return `current line \`${LI}\`${null===eI?"":` inside \`${eI.object}\``}`
              }
              const vI = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                cI = 200;

              function JI(II) {
                const LI = II.length > cI ? null : vI.exec(II.trim());
                return null === LI ? null : {
                  path: LI[2],
                  value: LI[3].trim()
                }
              }
              const BI = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                hI = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                pI = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                zI = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                dI = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function CI(II, LI, eI, AI) {
                var XI, aI, KI;
                let fI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const GI = II.split("\n").filter((II => "" !== II.trim())),
                  uI = 1 === GI.length ? GI[0].trim() : "",
                  yI = uI.length > cI ? null : vI.exec(uI);
                if (null === yI) return {
                  code: II,
                  where: LI
                };
                const [, TI, HI, JI] = yI, CI = SI(HI), mI = null !== (XI = null === CI || void 0 === CI ? void 0 : CI.key) && void 0 !== XI ? XI : HI, UI = `${mI}: ${JI.trim()},`, sI = null === LI || null === (aI = pI.exec(LI)) || void 0 === aI ? void 0 : aI[1];
                if (null !== CI && void 0 !== sI && !wI(sI, CI.object)) return {
                  code: II,
                  where: LI
                };
                if (null !== LI && (null === (KI = BI.exec(LI)) || void 0 === KI ? void 0 : KI[1]) === mI) return {
                  code: UI,
                  where: LI
                };
                const WI = null === LI ? null : hI.exec(LI);
                if (null === CI && void 0 === TI && (null === WI || void 0 === WI ? void 0 : WI[2]) === HI) return {
                  code: `${WI[1]} ${HI} = ${JI.trim()}`,
                  where: LI
                };
                if (null === CI || !0 !== (null === eI || void 0 === eI ? void 0 : eI.has(HI))) return {
                  code: II,
                  where: LI
                };
                if (!(null === LI || /\breplace the line\b/i.test(LI) || [...LI.matchAll(dI)].some((II => {
                    let [LI] = II;
                    return wI(LI, CI.object)
                  })))) return {
                  code: II,
                  where: LI
                };
                const FI = null === fI || void 0 === fI ? void 0 : fI.get(HI),
                  lI = null === LI ? null : zI.exec(LI),
                  nI = void 0 !== FI && FI.startsWith(`${mI}:`) ? FI : null !== lI && lI[1] === HI ? `${mI}: ${lI[2].trim()},` : null;
                return null !== nI ? {
                  code: UI,
                  where: `${AI("Replace the line")} \`${nI}\` ${AI("inside")} \`${CI.object}\``
                } : {
                  code: UI,
                  where: void 0 === sI ? `${AI("Replace the line starting")} \`${mI}:\` ${AI("inside")} \`${CI.object}\`` : LI
                }
              }

              function wI(II, LI) {
                return II === LI || LI.startsWith(`${II}.`)
              }
            }, 9331: (II, LI, eI) => {
              eI.d(LI, {
                A: () => JI,
                D: () => pI,
                H: () => dI,
                K: () => hI,
                L: () => yI,
                M: () => GI,
                P: () => HI,
                b: () => vI,
                f: () => SI,
                g: () => KI,
                j: () => cI,
                l: () => TI,
                o: () => uI,
                r: () => aI,
                t: () => XI,
                u: () => zI,
                x: () => CI
              });
              var AI = eI(7742);
              const XI = 2e3,
                aI = 2e4;

              function KI(II) {
                return II.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function SI(II) {
                return II.replace(/\$/g, "\\$")
              }
              const fI = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function GI(II, LI) {
                fI.lastIndex = LI;
                const eI = fI.exec(II);
                return eI.index + eI[0].length
              }

              function uI(II) {
                return (0, AI.y)(II, /\s+/g, (0, AI.r)(".!?")).flatMap((II => II.split("\n")))
              }

              function yI(II, LI) {
                let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
                const AI = [...II.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((II => II.index)),
                  XI = AI.filter((II => II < LI)),
                  aI = AI.find((II => II >= eI));
                return [0 === XI.length ? 0 : XI.at(-1) + 1, void 0 === aI ? II.length : aI + 1]
              }

              function TI(II, LI) {
                const eI = II.charCodeAt(LI - 1);
                return II.slice(0, LI > 0 && LI < II.length && eI >= 55296 && eI <= 56319 ? LI - 1 : LI)
              }

              function HI(II, LI) {
                return `${LI}${II.replace(/\\/g,"\\\\").split(LI).join(`\\${LI}`)}${LI}`
              }

              function vI(II) {
                return II.charAt(0).toUpperCase() + II.slice(1)
              }

              function cI(II) {
                return Math.round(II).toLocaleString("en-US")
              }

              function JI(II) {
                return II.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((II => "" !== II))
              }
              const BI = 3;

              function hI(II, LI) {
                return JI(II).filter((II => II.length >= BI && !/\d/.test(II))).map((II => `${II} ${LI}`))
              }

              function pI(II) {
                return II.split(/[\s:_]+/).filter((II => "" !== II)).map(KI).join("[`:_\\s]+")
              }

              function zI(II) {
                return JI(II.split(".").pop())
              }

              function dI(II) {
                return II.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function CI(II) {
                let LI = null;
                return () => {
                  const eI = LI ??= II();
                  return eI.catch((() => {
                    LI === eI && (LI = null)
                  })), eI
                }
              }
            }
          };
          Object.freeze(modules);
          for (const II in modules) Object.freeze(modules[II]);