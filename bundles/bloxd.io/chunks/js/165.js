export const id = 165;
export const ids = [165];
export const modules = {
    9502: (FF, LF, yF) => {
      yF.d(LF, {
        b: () => WF,
        d: () => HF,
        f: () => AF,
        h: () => fF,
        j: () => zF,
        n: () => bF,
        q: () => rF,
        s: () => uF,
        v: () => GF,
        y: () => PF
      });
      var EF = yF(9469),
        VF = yF(9505);
      const UF = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        ZF = new Set(["giveItem", "applyEffect"]);

      function pF(FF) {
        return FF.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function uF(FF, LF) {
        const yF = [];
        let EF = 0,
          VF = null,
          UF = LF;
        for (let ZF = LF; ZF < FF.length; ZF++) {
          const LF = FF[ZF];
          if (null !== VF) "\\" === LF ? ZF++ : LF === VF && (VF = null);
          else if ('"' === LF || "'" === LF || "`" === LF) VF = LF;
          else if ("([{".includes(LF)) EF++;
          else if (")]}".includes(LF)) {
            if (0 === EF) return yF.push(FF.slice(UF, ZF).trim()), yF;
            EF--
          } else "," === LF && 0 === EF && (yF.push(FF.slice(UF, ZF).trim()), UF = ZF + 1)
        }
        return null
      }

      function HF(FF, LF) {
        var yF, EF, VF, UF;
        const ZF = null !== (yF = null !== (EF = null === (VF = /^\[\s*(.*?)\s*\]$/.exec(null !== FF && void 0 !== FF ? FF : "")) || void 0 === VF ? void 0 : VF[1]) && void 0 !== EF ? EF : FF) && void 0 !== yF ? yF : "",
          pF = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(ZF);
        return null !== pF ? pF[2] : null !== (UF = LF.get(ZF)) && void 0 !== UF ? UF : null
      }

      function NF(FF) {
        const LF = /\bapi\.\w+\s*\(/.exec(FF);
        return null === LF ? null : uF(FF, LF.index + LF[0].length)
      }

      function rF(FF, LF, yF, EF) {
        var VF, UF;
        const ZF = null === (VF = NF(LF)) || void 0 === VF ? void 0 : VF[0];
        if (void 0 === FF || void 0 === ZF) return !1;
        if (FF.replace(/\s+/g, "") === ZF.replace(/\s+/g, "")) return !0;
        const pF = null === (UF = EF.callbacks.find((FF => {
            let {
              name: LF
            } = FF;
            return LF === yF
          }))) || void 0 === UF ? void 0 : UF.params,
          uF = (null !== pF && void 0 !== pF ? pF : []).filter((FF => null !== FF && /player|id$|^p$/i.test(FF)));
        return void 0 !== pF && 1 === uF.length
      }

      function AF(FF, LF, yF) {
        let NF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === FF || null === LF || null === yF || void 0 === yF || FF.length > EF.w || /\breplace\b/i.test(LF)) return null;
        const AF = new Set(yF.callbacks.map((FF => {
            let {
              name: LF
            } = FF;
            return LF
          }))),
          CF = [...LF.matchAll(VF.f)].map((FF => {
            let [LF] = FF;
            return LF
          })).filter((FF => AF.has(FF)));
        if (1 !== new Set(CF).size) return null;
        const JF = CF[0],
          GF = BF(yF.constants);
        for (const EF of FF.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var eF;
          const LF = EF[1],
            AF = uF(FF, EF.index + EF[0].length);
          if (null === AF) continue;
          const CF = Object.hasOwn(UF, LF) ? UF[LF] : void 0;
          if (void 0 !== CF) {
            var bF;
            const FF = HF(AF[CF], GF),
              EF = null === FF ? void 0 : (null !== (bF = yF.messages) && void 0 !== bF ? bF : []).find((yF => {
                var EF;
                const UF = void 0 === yF.line || null === (EF = /\bapi\.(\w+)/.exec(yF.line)) || void 0 === EF ? void 0 : EF[1];
                return (0, VF.j)(yF.where) === JF && !yF.text.includes("\u2026") && pF(yF.text) === pF(FF) && (void 0 === UF || UF === LF)
              }));
            var vF;
            if (void 0 !== EF) return {
              where: EF.where,
              line: null !== (vF = EF.line) && void 0 !== vF ? vF : null,
              text: EF.text
            };
            continue
          }
          if (!ZF.has(LF)) continue;
          const wF = AF.flatMap((FF => {
              const LF = HF(FF, GF);
              return null === LF ? [] : [LF]
            })),
            aF = 0 === wF.length ? void 0 : (null !== (eF = yF.calls) && void 0 !== eF ? eF : []).find((FF => FF.name === LF && (0, VF.j)(FF.where) === JF && FF.strings.join("\n") === wF.join("\n") && (void 0 === FF.line || rF(AF[0], FF.line, JF, yF)) && (NF || void 0 === FF.line || MF(AF, FF.line, GF, !0))));
          var QF;
          if (void 0 !== aF) return {
            where: aF.where,
            line: null !== (QF = aF.line) && void 0 !== QF ? QF : null,
            text: aF.strings.join(", ")
          }
        }
        return null
      }
      const CF = /^\s*api\.\w+\s*\(/,
        JF = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function GF(FF, LF, yF) {
        if (null === FF || FF.length > EF.w) return null;
        const VF = FF.split("\n"),
          UF = [],
          ZF = [];
        let pF = "";
        for (const EF of VF) {
          const FF = eF(EF) && !vF(pF) ? AF(EF, LF, yF) : null;
          null !== FF && QF(EF, FF, yF) ? UF.push({
            line: EF.trim(),
            done: FF
          }) : ZF.push(EF), "" === EF.trim() || /^\s*\/\//.test(EF) || (pF = EF)
        }
        const uF = ZF.join("\n").trim(),
          HF = uF.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          NF = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(HF);
        return 0 !== UF.length && NF ? {
          code: uF,
          leftOut: UF
        } : null
      }

      function eF(FF) {
        const LF = CF.exec(FF);
        if (null === LF) return !1;
        const yF = bF(FF, LF[0].length);
        return null !== yF && /^\s*;?\s*(?:\/\/.*)?$/.test(FF.slice(yF + 1))
      }

      function bF(FF, LF) {
        let yF = 0,
          EF = null;
        for (let VF = LF; VF < FF.length; VF++) {
          const LF = FF[VF];
          if (null !== EF) "\\" === LF ? VF++ : LF === EF && (EF = null);
          else if ('"' === LF || "'" === LF || "`" === LF) EF = LF;
          else if ("([{".includes(LF)) yF++;
          else if (")]}".includes(LF)) {
            if (0 === yF) return VF;
            yF--
          }
        }
        return null
      }

      function vF(FF) {
        const LF = FF.replace(/\/\/.*$/, "").trim();
        return JF.test(LF) && !/[{;]$/.test(LF)
      }

      function QF(FF, LF, yF) {
        var EF, VF;
        if (!ZF.has(null !== (EF = KF(FF)) && void 0 !== EF ? EF : "") || null === LF.line) return !0;
        const UF = NF(FF),
          pF = BF(null !== (VF = null === yF || void 0 === yF ? void 0 : yF.constants) && void 0 !== VF ? VF : []);
        return null !== UF && MF(UF, LF.line, pF)
      }

      function MF(FF, LF, yF) {
        var EF, VF;
        let UF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ZF = NF(LF);
        if (null === ZF) return !1;
        const pF = null !== (EF = wF[null !== (VF = KF(LF)) && void 0 !== VF ? VF : ""]) && void 0 !== EF ? EF : [],
          uF = FF => {
            var LF;
            return null !== (LF = HF(FF, yF)) && void 0 !== LF ? LF : FF.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let NF = 1; NF < Math.max(FF.length, ZF.length); NF++) {
          var rF, AF;
          const LF = null !== (rF = FF[NF]) && void 0 !== rF ? rF : pF[NF],
            EF = null !== (AF = ZF[NF]) && void 0 !== AF ? AF : pF[NF];
          if (void 0 === LF || void 0 === EF) return !1;
          if ((!UF || null === HF(LF, yF)) && uF(LF) !== uF(EF)) return !1
        }
        return !0
      }
      const wF = {
          giveItem: [void 0, void 0, "1"]
        },
        aF = {
          giveItem: 1,
          applyEffect: 1
        },
        RF = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        qF = /`([^`\n]+)`/g,
        gF = 1e3;

      function fF(FF, LF) {
        if (null === LF || void 0 === LF || FF.length > gF || !FF.includes("api.")) return null;
        const yF = new Set([...FF.matchAll(VF.f)].map((FF => {
          let [LF] = FF;
          return LF
        })));
        if (yF.size > 1 || 0 === yF.size && !RF.test(FF)) return null;
        const EF = 1 === yF.size ? [...yF][0] : "onPlayerJoin",
          UF = BF(LF.constants);
        for (const [, NF] of FF.matchAll(qF))
          for (const FF of NF.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var ZF;
            const yF = FF[1],
              rF = Object.hasOwn(aF, yF) ? aF[yF] : void 0,
              AF = void 0 === rF ? null : uF(NF, FF.index + FF[0].length),
              CF = null === AF || void 0 === rF ? null : HF(AF[rF], UF);
            if (null === CF) continue;
            const JF = (null !== (ZF = LF.calls) && void 0 !== ZF ? ZF : []).find((FF => {
              var LF;
              return FF.name === yF && (0, VF.j)(FF.where) === EF && (null === (LF = FF.strings[0]) || void 0 === LF ? void 0 : LF.trim().toLowerCase()) === CF.trim().toLowerCase()
            }));
            var pF;
            if (void 0 !== JF) return {
              where: JF.where,
              line: null !== (pF = JF.line) && void 0 !== pF ? pF : null,
              text: JF.strings[0]
            }
          }
        return null
      }
      const tF = 4,
        XF = 2,
        kF = 50;

      function PF(FF) {
        var LF, yF;
        if (null === FF || void 0 === FF) return null;
        const EF = (null !== (LF = FF.calls) && void 0 !== LF ? LF : []).flatMap((FF => {
            let {
              name: LF,
              strings: yF,
              where: EF
            } = FF;
            return "onPlayerJoin" !== (0, VF.j)(EF) || void 0 === yF[0] ? [] : "giveItem" === LF ? [yF[0]] : "applyEffect" === LF ? [`the ${yF[0]} effect`] : []
          })),
          UF = (null !== (yF = FF.messages) && void 0 !== yF ? yF : []).filter((FF => {
            let {
              where: LF
            } = FF;
            return "onPlayerJoin" === (0, VF.j)(LF)
          })).slice(0, XF).map((FF => {
            let {
              text: LF
            } = FF;
            return JSON.stringify(LF.length > kF ? `${LF.slice(0,kF-1).trimEnd()}\u2026` : LF)
          })),
          ZF = [...new Set(EF)].slice(0, tF),
          pF = [...0 === ZF.length ? [] : [`gives ${nF(ZF)}`], ...0 === UF.length ? [] : [`says ${nF(UF)}`]];
        return 0 === pF.length ? null : pF.join(", and ")
      }

      function nF(FF) {
        var LF;
        return FF.length <= 1 ? null !== (LF = FF[0]) && void 0 !== LF ? LF : "" : `${FF.slice(0,-1).join(", ")} and ${FF[FF.length-1]}`
      }
      const IF = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function DF(FF) {
        return new Set(FF.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((FF => "" === FF || IF.has(FF) ? [] : /^(?:minutes?|mins?)$/.test(FF) ? ["min"] : /^(?:seconds?|secs?)$/.test(FF) ? ["sec"] : [FF.length > 3 && FF.endsWith("s") && !FF.endsWith("ss") ? FF.slice(0, -1) : FF])))
      }

      function WF(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const EF = DF(FF),
          VF = DF(LF);
        return EF.size >= 2 && EF.size >= yF * VF.size && [...EF].every((FF => VF.has(FF)))
      }

      function KF(FF) {
        var LF, yF;
        return void 0 === FF ? null : null !== (LF = null === (yF = /\bapi\.(\w+)/.exec(FF)) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : null
      }
      const cF = .7,
        mF = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        hF = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function zF(FF, LF, yF, ZF, NF) {
        var rF, CF;
        if (null === FF || null === LF || null === NF || void 0 === NF || FF.length > EF.w) return null;
        const JF = (null !== (rF = NF.messages) && void 0 !== rF ? rF : []).filter((FF => !FF.text.includes("\u2026"))),
          GF = BF(NF.constants),
          eF = [];
        for (const EF of FF.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const LF = EF[1],
            yF = Object.hasOwn(UF, LF) ? UF[LF] : void 0,
            VF = void 0 === yF ? null : uF(FF, EF.index + EF[0].length),
            ZF = null === VF || void 0 === yF ? null : HF(VF[yF], GF);
          null !== ZF && eF.push({
            name: LF,
            text: ZF
          })
        }
        if (/\breplace\b/i.test(LF)) {
          var bF, vF, QF;
          const FF = null === (bF = /`([^`\n]+)`/.exec(LF)) || void 0 === bF || null === (vF = bF[1]) || void 0 === vF ? void 0 : vF.replace(/\s+/g, " ").trim(),
            yF = void 0 === FF ? void 0 : JF.find((LF => void 0 !== LF.line && LF.line.replace(/\s+/g, " ").trim() === FF));
          return void 0 !== yF && 1 === eF.length && KF(yF.line) === eF[0].name && WF(eF[0].text, yF.text, cF) && pF(eF[0].text) !== pF(yF.text) ? {
            kind: "sameWords",
            where: yF.where,
            line: null !== (QF = yF.line) && void 0 !== QF ? QF : null,
            text: yF.text
          } : null
        }
        const MF = new Set(NF.callbacks.map((FF => {
            let {
              name: LF
            } = FF;
            return LF
          }))),
          wF = new Set([...LF.matchAll(VF.f)].map((FF => {
            let [LF] = FF;
            return LF
          })).filter((FF => MF.has(FF))));
        if (1 !== wF.size) return null;
        const aF = [...wF][0],
          RF = JF.filter((FF => (0, VF.j)(FF.where) === aF));
        for (const {
            name: EF,
            text: VF
          }
          of eF) {
          const FF = RF.find((FF => KF(FF.line) === EF && WF(VF, FF.text) && pF(VF) !== pF(FF.text)));
          var qF;
          if (void 0 !== FF) return {
            kind: "sameWords",
            where: FF.where,
            line: null !== (qF = FF.line) && void 0 !== qF ? qF : null,
            text: FF.text
          }
        }
        const gF = RF.find((FF => void 0 !== FF.line && /\bapi\.sendMessage\b/.test(FF.line))),
          fF = mF.test(`${null!==yF&&void 0!==yF?yF:""}\n${ZF}`);
        var tF;
        if ("onPlayerJoin" === aF && void 0 !== gF && fF && eF.some((FF => {
            let {
              name: LF
            } = FF;
            return "sendMessage" === LF
          }))) return {
          kind: "secondMessage",
          where: gF.where,
          line: null !== (tF = gF.line) && void 0 !== tF ? tF : null,
          text: gF.text
        };
        const XF = (null !== (CF = NF.calls) && void 0 !== CF ? CF : []).filter((FF => "giveItem" === FF.name && (0, VF.j)(FF.where) === aF && void 0 !== FF.strings[0]));
        return hF.test(null !== yF && void 0 !== yF ? yF : "") && FF.split("\n").some((FF => /\bapi\.giveItem\s*\(/.test(FF) && null !== AF(FF, LF, NF, !0))) && XF.length > 0 ? {
          kind: "gives",
          where: aF,
          items: [...new Set(XF.map((FF => FF.strings[0])))]
        } : null
      }

      function BF(FF) {
        return new Map(FF.flatMap((FF => {
          var LF;
          let {
            name: yF,
            value: EF
          } = FF;
          const VF = null === (LF = /^(["'`])(.*)\1$/.exec(EF)) || void 0 === LF ? void 0 : LF[2];
          return void 0 === VF ? [] : [
            [yF, VF]
          ]
        })))
      }
    },
    9505: (FF, LF, yF) => {
      yF.d(LF, {
        d: () => VF,
        f: () => EF,
        j: () => UF,
        m: () => ZF,
        n: () => pF
      });
      const EF = /\b(?:on[A-Z]\w*|tick)\b/g,
        VF = /tick|loop|update/i;

      function UF(FF) {
        return FF.split(" > ")[0].trim()
      }

      function ZF(FF) {
        return FF.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((FF => FF.split(">").map((FF => FF.trim()))))
      }

      function pF(FF) {
        var LF;
        const yF = FF.trim(),
          EF = null === (LF = /^\((.*)\)$/.exec(yF)) || void 0 === LF ? void 0 : LF[1];
        if (void 0 === EF) return yF;
        let VF = 0;
        for (const UF of EF)
          if (VF += "(" === UF ? 1 : ")" === UF ? -1 : 0, VF < 0) return yF;
        return EF.trim()
      }
    },
    9498: (FF, LF, yF) => {
      yF.d(LF, {
        b: () => gF,
        d: () => fF
      });
      var EF = yF(9469),
        VF = yF(7844);
      const UF = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        ZF = /(<=|>=|<|>)\s*$/,
        pF = /^\s*(<=|>=|<|>)(?![<>=])/,
        uF = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        HF = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        NF = 50,
        rF = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function AF(FF) {
        return UF.test(FF.split(".").pop())
      }

      function CF(FF, LF, yF) {
        let EF = 0,
          VF = LF;
        for (; VF >= 0 && VF < FF.length; VF += yF) {
          const LF = FF[VF],
            UF = 1 === yF ? ")]}" : "([{";
          if ((1 === yF ? "([{" : ")]}").includes(LF)) EF++;
          else if (UF.includes(LF)) {
            if (0 === EF) break;
            EF--
          } else if (0 === EF) {
            const EF = 1 === yF ? FF.slice(VF, VF + 2) : FF.slice(VF - 1, VF + 1),
              UF = ">" === LF && "=" === FF[VF - 1];
            if ("&&" === EF || "||" === EF || "?:,;".includes(LF) || "=" === LF && "<=" !== EF && ">=" !== EF || UF) break;
            if ("!" === LF && -1 === yF && "=" !== FF[VF + 1]) return null
          }
        }
        const UF = (1 === yF ? FF.slice(LF, VF) : FF.slice(VF + 1, LF + 1)).trim();
        return "" === UF || UF.includes("\u2026") || 0 !== EF ? null : UF
      }
      const JF = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        GF = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        eF = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        bF = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function vF(FF) {
        return FF.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function QF(FF) {
        const LF = vF(FF);
        return /^(?:cost|price)$/.test(LF.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(LF[0]) || /^(?:needed|required)$/.test(LF.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const MF = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const wF = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        aF = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function RF(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ZF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (LF.length > NF) return null;
        if (EF) return {
          hint: `a bigger ${FF} makes \`${LF}\` true later, so it lasts longer`,
          ...JF
        };
        const pF = `a bigger ${FF} makes \`${LF}\` true ${yF?"more":"less"} often`,
          uF = function(FF, LF, yF, EF) {
            var VF, UF;
            if (null === LF || ! function(FF) {
                const LF = vF(FF);
                return LF.includes("void") || LF.includes("height") || "y" === LF.at(-1) && LF.some((FF => aF.test(FF)))
              }(FF) || !wF.test(LF)) return null;
            const [ZF, pF] = EF ? ["sooner", "later"] : ["later", "sooner"], uF = null !== yF && /^-?\d+(?:\.\d+)?$/.test(yF.trim()) ? Number(yF) : null, HF = null !== (VF = null === yF || void 0 === yF || null === (UF = yF.trim().split(".")[1]) || void 0 === UF ? void 0 : UF.length) && void 0 !== VF ? VF : 0, NF = FF => Number(((null !== uF && void 0 !== uF ? uF : 0) + FF).toFixed(HF)), rF = null === uF ? "" : ` (${NF(3)} ${ZF} than ${uF}, ${NF(-3)} ${pF})`;
            return {
              bigger: `higher = players are caught ${ZF}`,
              smaller: `lower = players are caught ${pF}`,
              example: rF
            }
          }(FF, VF, UF, yF !== ZF);
        var HF;
        return null === uF ? yF && null !== VF && bF.test(VF) ? {
          hint: pF,
          ...eF
        } : {
          hint: pF,
          ...null !== (HF = QF(FF)) && void 0 !== HF ? HF : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${pF}: ${uF.bigger}${uF.example}`,
          bigger: uF.bigger,
          smaller: uF.smaller
        }
      }

      function qF(FF, LF) {
        const yF = (0, EF.k)(FF);
        if (function(FF, LF) {
            const yF = new RegExp(`^\\s*${(0,EF.k)(FF)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...LF.matchAll(/\bsetTimeout\s*\(/g)].some((FF => {
              const EF = function(FF, LF) {
                let yF = 0,
                  EF = null,
                  VF = -1;
                for (let UF = LF; UF < FF.length; UF++) {
                  const LF = FF[UF];
                  if (null !== EF) "\\" === LF ? UF++ : LF === EF && (EF = null);
                  else if ('"' === LF || "'" === LF || "`" === LF) EF = LF;
                  else if ("([{".includes(LF)) yF++;
                  else if (")]}".includes(LF)) {
                    if (0 === yF) return -1 === VF ? null : FF.slice(VF + 1, UF);
                    yF--
                  } else "," === LF && 0 === yF && (VF = UF)
                }
                return null
              }(LF, FF.index + FF[0].length);
              return null !== EF && yF.test(EF)
            }))
          }(FF, LF)) return {
          hint: `a bigger ${FF} makes the wait before it runs longer`,
          ...GF
        };
        const VF = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${yF}(?![\\w$])(?!\\s*[/-])`);
        return AF(FF) && VF.test(LF) ? {
          hint: `a bigger ${FF} makes it last longer`,
          ...JF
        } : null
      }

      function gF(FF, LF) {
        var yF;
        return null !== (yF = function(FF, LF, yF) {
          const UF = `${(0,EF.k)(FF)}(?![\\w$])`,
            NF = FF => (0, VF.f)(FF, new RegExp(UF), VF.q).length > 0;
          for (const EF of (0, VF.f)(LF, new RegExp(UF, "g"), VF.q)) {
            const UF = LF.slice(0, EF.index),
              JF = LF.slice(EF.index + FF.length),
              GF = (0, VF.f)(UF, ZF, (0, VF.m)("<>=!"))[0];
            if (void 0 !== GF && uF.test(JF)) {
              const EF = GF[1],
                VF = CF(LF, UF.length - GF[0].length - 1, -1);
              if (null !== VF && !NF(VF)) {
                const LF = EF.startsWith(">") && AF(FF) && rF.test(VF);
                return RF(FF, `${VF} ${EF} ${FF}`, EF.startsWith("<"), LF, VF, yF, MF.test(JF))
              }
            }
            const eF = pF.exec(JF);
            if (null !== eF && HF.test(UF)) {
              const VF = eF[1],
                UF = CF(LF, EF.index + FF.length + eF[0].length, 1);
              if (null !== UF && !NF(UF)) return RF(FF, `${FF} ${VF} ${UF}`, VF.startsWith(">"), !1, UF, yF, MF.test(JF))
            }
          }
          return null
        }(FF, LF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== yF ? yF : qF(FF, LF)
      }

      function fF(FF, LF) {
        var yF, EF;
        return null !== (yF = null === (EF = gF(FF, LF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === EF ? void 0 : EF.hint) && void 0 !== yF ? yF : null
      }
    },
    9490: (FF, LF, yF) => {
        yF.d(LF, {
          C: () => GF,
          D: () => eF,
          H: () => sF,
          L: () => vF,
          d: () => JF,
          e: () => NF,
          g: () => BF,
          j: () => cF,
          m: () => uF,
          o: () => kF,
          r: () => nF,
          s: () => aF,
          u: () => TF,
          y: () => WF
        });
        var EF = yF(9498),
          VF = yF(9502),
          UF = yF(9507);
        const ZF = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          pF = /[\u0000-\u001f\u007f-\u009f]/g;

        function uF(FF, LF) {
          const yF = FF.replace(ZF, "").replace(pF, " ").replace(/\s+/g, " ").trim();
          return yF.length > LF ? `${HF(yF,LF-1).trimEnd()}\u2026` : yF
        }

        function HF(FF, LF) {
          const yF = FF.charCodeAt(LF - 1);
          return FF.slice(0, yF >= 55296 && yF <= 56319 ? LF - 1 : LF)
        }

        function NF(FF, LF) {
          return FF.length <= LF ? FF : `${HF(FF,Math.max(0,LF-1))}\u2026`
        }
        const rF = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          AF = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          CF = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function JF(FF) {
          var LF, yF, EF, VF;
          const UF = uF(FF, 1 / 0);
          if ("" === UF) return "empty";
          const ZF = null !== (LF = null === (yF = UF.match(rF)) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0,
            pF = null !== (EF = null === (VF = UF.match(CF)) || void 0 === VF ? void 0 : VF.length) && void 0 !== EF ? EF : 0;
          return ZF > 0 && (AF.test(UF) ? ZF >= pF : ZF >= 2 && ZF > pF) ? "updateNotes" : "description"
        }

        function GF(FF) {
          return `game-text-${FF}`
        }

        function eF() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const bF = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function vF(FF, LF) {
          let yF = LF;
          for (let EF = ""; yF !== EF;) EF = yF, yF = yF.replace(bF, "");
          return `<${FF}>\n${yF}\n</${FF}>`
        }
        const QF = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          MF = .15,
          wF = 100,
          aF = "Messages my game sends";

        function RF(FF) {
          return FF.map((FF => {
                let {
                  text: LF,
                  where: yF,
                  line: EF
                } = FF;
                return void 0 === EF ? `- ${yF}: ${JSON.stringify(NF(LF,wF))}` : `- ${yF}, current line ${VF=EF,VF.includes("`")?`\`\` ${VF} \`\``: `\`${VF}\``
              }
              `;var VF}))}const qF=/[<>*/%+]|-\s*[\w(]|[!=]==?/,gF=.2;function fF(FF){return FF>=1e3?Math.round(FF/100)/10+"k":String(FF)}function tF(FF,LF){return FF.length>LF?`
              $ {
                HF(FF, LF - 2)
              }
              \u2026.
              `:FF}function XF(FF,LF,yF){const EF=[];let VF=0;for(const[UF,ZF]of FF.entries()){const pF=FF.length-UF-1,uF=pF>0?yF(pF).length+1:0;if(VF+ZF.length+1+uF>LF){const VF=FF.length-UF;return 0===EF.length&&yF(VF).length>LF?[]:[...EF,yF(VF)]}EF.push(ZF),VF+=ZF.length+1}return EF}const kF=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),PF=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],nF=Object.fromEntries(PF.map((FF=>{let{callback:LF,params:yF}=FF;return[LF,yF]}))),IF=2;function DF(FF,LF){const yF=[];for(const EF of(null!==LF&&void 0!==LF?LF:[]).slice(0,IF)){if(null===EF)break;yF.push(EF)}return 0===yF.length?FF:`
              $ {
                FF
              }($ {
                yF.join(", ")
              })`}function WF(FF,LF){let yF=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const EF=new Map(FF.callbacks.map((FF=>{let{name:LF,params:yF}=FF;return[LF,yF]}))),VF=[...LF,...EF.keys()].join(" "),UF=PF.filter((FF=>{let{callback:LF,pattern:UF,isOnlyDefined:ZF}=FF;return(!yF||"tick"!==LF)&&(EF.has(LF)||!0!==ZF&&(void 0===UF||UF.test(VF)))})),ZF=cF(FF),pF=UF.map((FF=>{let{callback:LF,action:yF,params:VF}=FF;const UF=EF.has(LF),pF=EF.get(LF),uF=DF(LF,UF?pF:VF),HF=UF&&0===(null===pF||void 0===pF?void 0:pF.length)&&VF.length>0?`, add its parameter$ {
                1 === VF.length ? "" : "s"
              }
              $ {
                VF.join(", ")
              }
              `:"";return`
              $ {
                uF
              }($ {
                  yF
                }
                $ {
                  UF || ZF ? "" : ", not in my code yet"
                }
                $ {
                  HF
                })`})),uF=yF?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                pF.join(", ")
              }.$ {
                uF
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const KF=/past \d+k characters|don'
              t parse / ;

              function cF(FF) {
                return FF.omitted.some((FF => KF.test(FF)))
              }
              const mF = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), hF = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, zF = /snapshot|balance|heartbeat|periodic|autosave/i;

              function BF(FF, LF, yF) {
                var EF;
                const VF = (null !== (EF = null === yF || void 0 === yF ? void 0 : yF.events) && void 0 !== EF ? EF : []).filter((LF => LF.isLiteralType && LF.eventType.toLowerCase() === FF.toLowerCase()));
                return VF.length > 0 && VF.every((FF => {
                  let {
                    where: LF,
                    guard: yF
                  } = FF;
                  const EF = LF.split(" > ")[0];
                  return mF.has(EF) || "tick" === LF && (null === yF || hF.test(yF))
                })) ? "timed" : zF.test(FF) || zF.test(LF) ? "named" : null
              }

              function oF(FF) {
                return `fires when: ${FF.where}${null===FF.guard?"":` if ${FF.guard}`}`
              }

              function sF(FF, LF, yF) {
                var VF;
                let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LF.length;
                const pF = FF => Math.floor(yF * QF[FF]),
                  uF = [],
                  HF = FF.sources.map((FF => `${FF.name} (${fF(FF.chars)} characters)`)),
                  rF = `Code: ${fF(FF.totalChars)} characters, ${FF.codeBlockCount} code block${1===FF.codeBlockCount?"":"s"}, ${FF.style}. Largest: ${HF.join(", ")}.`;
                uF.push(tF(rF, pF("sources")));
                const AF = new Map;
                for (const EF of FF.events) {
                  var CF;
                  const FF = EF.isLiteralType ? EF.eventType : `(${EF.eventType})`;
                  AF.set(FF, [...null !== (CF = AF.get(FF)) && void 0 !== CF ? CF : [], EF])
                }
                const JF = new Map([...AF].map((FF => {
                    let [LF, yF] = FF;
                    return [LF.toLowerCase(), {
                      eventType: LF,
                      events: yF
                    }]
                  }))),
                  GF = new Set;
                let eF = !1;
                const bF = FF => {
                    const LF = AF.has(FF) ? {
                      eventType: FF,
                      events: AF.get(FF)
                    } : JF.get(FF.toLowerCase());
                    return void 0 === LF ? eF = !0 : GF.add(LF.eventType), LF
                  },
                  vF = LF.slice(0, ZF).map((FF => {
                    let {
                      eventType: LF
                    } = FF;
                    const yF = bF(LF);
                    return void 0 === yF ? `- ${LF}: not in the current code` : `- ${LF}: ${function(FF){const LF=FF.map(oF),yF=[...new Set(FF.flatMap((FF=>null===FF.numberExpression?[]:[FF.numberExpression])))],EF=[...new Set(FF.flatMap((FF=>null===FF.valueExpression?[]:[FF.valueExpression])))];return[...LF,...EF.length>0?[`value = ${EF.join(" or ")}`]:[],...yF.length>0?[`number = ${yF.join(" or ")}`]:[],...FF.some((FF=>!FF.hasPosition))?[]:["with a position"]].join("; ")}(yF.events)}`
                  }));
                for (const {
                    eventType: EF
                  }
                  of LF.slice(ZF)) bF(EF);
                vF.length > 0 && uF.push("Events in my data, and where my code sends them:", ...XF(vF, pF("events"), (FF => `- and ${FF} more`)));
                const PF = [...AF.keys()].filter((FF => !GF.has(FF) && (!eF || AF.get(FF).some((FF => FF.isLiteralType)))));
                if (PF.length > 0) {
                  const FF = `Events my code already sends that my data doesn't show yet, so they are built already: ${PF.join(", ")}.`;
                  uF.push(tF(FF, pF("codeOnlyEvents")))
                }
                if (FF.analyticsHelpers.length > 0 && uF.push(`My code sends events through its own function${1===FF.analyticsHelpers.length?"":"s"} ${FF.analyticsHelpers.join(", ")}.`), uF.push(FF.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), FF.callbacks.length > 0) {
                  const LF = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${FF.callbacks.map((FF=>{const LF=[kF.get(FF.name),FF.chars>0?`${fF(FF.chars)} characters`:void 0].filter((FF=>void 0!==FF)),yF=DF(FF.name,FF.params);return LF.length>0?`${yF} (${LF.join(", ")})`:yF})).join(", ")}.`;
                  uF.push(tF(LF, pF("callbacks")))
                } else uF.push("My code defines no game callbacks.");
                const nF = null !== (VF = FF.messages) && void 0 !== VF ? VF : [];
                let IF = pF("playerText");
                if (nF.length > 0) {
                  const FF = [`${aF} players, with where and its current line if known:`, ...XF(RF(nF), Math.floor(yF * MF), (FF => `- and ${FF} more`))];
                  uF.push(...FF), IF -= FF.join("\n").length + 1
                }
                const WF = nF.map((FF => {
                    let {
                      text: LF
                    } = FF;
                    return LF.toLowerCase()
                  })),
                  KF = FF.playerText.filter((FF => {
                    const LF = FF.toLowerCase().trim();
                    return !WF.some((FF => FF.includes(LF)))
                  })).map((FF => `- ${JSON.stringify(NF(FF,wF))}`)),
                  cF = nF.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                KF.length > 0 && IF > cF.length && uF.push(cF, ...XF(KF, IF, (FF => `- and ${FF} more`)));
                const mF = 0 === FF.omitted.length ? null : tF(`Left out of this summary of my code: ${FF.omitted.join("; ")}.`, pF("notes")),
                  hF = yF - uF.join("\n").length - 1 - (null === mF ? 0 : mF.length + 1);
                return uF.push(... function(FF, LF) {
                  let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
                  const VF = FF.map((FF => {
                      let {
                        name: LF,
                        value: yF,
                        declaredWith: EF
                      } = FF;
                      const VF = (0, UF.f)(LF);
                      return null !== VF ? `${VF.object} { ${VF.key}: ${yF} }` : `${void 0===EF?"":`${EF} `}${LF} = ${yF}`
                    })),
                    ZF = FF.map((FF => void 0 === FF.usedIn ? null : (0, EF.d)(FF.name, FF.usedIn, FF.value))),
                    pF = LF => null !== ZF[LF] ? 2 : Number(qF.test(FF[LF].usedIn)),
                    uF = FF.map(((FF, LF) => ({
                      index: LF,
                      usedIn: FF.usedIn
                    }))).filter((FF => {
                      let {
                        usedIn: LF
                      } = FF;
                      return void 0 !== LF
                    })).sort(((FF, LF) => pF(FF.index) - pF(LF.index) || LF.index - FF.index)),
                    HF = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let EF = 0; EF < uF.length; EF++) {
                    const yF = new Set(uF.slice(0, EF).map((FF => {
                        let {
                          index: LF
                        } = FF;
                        return LF
                      }))),
                      UF = FF.map(((FF, LF) => {
                        if (void 0 === FF.usedIn || yF.has(LF)) return `- ${VF[LF]}`;
                        const EF = ZF[LF];
                        return null === EF ? `- ${VF[LF]}, used in: ${FF.usedIn}` : `- ${VF[LF]}, used in: ${FF.usedIn.replace(/;$/,"")}. So ${EF}`
                      }));
                    if ([HF, ...UF].join("\n").length <= LF) return [HF, ...UF]
                  }
                  const NF = XF(VF, Math.min(LF, yF) - 40, (FF => `and ${FF} more`));
                  return 0 === NF.length ? [] : [`Constants my code is tuned by: ${lF(NF).join("; ")}.`]
                }(FF.constants, Math.max(pF("constants"), Math.min(hF, Math.floor(yF * gF))), pF("constants"))), null !== mF && uF.push(mF), uF
              }
              const SF = /^(.+?) \{ (.*) \}$/;

              function lF(FF) {
                const LF = [];
                let yF = null;
                for (const VF of FF) {
                  var EF;
                  const FF = SF.exec(VF);
                  null === FF || (null === (EF = yF) || void 0 === EF ? void 0 : EF.object) !== FF[1] ? (yF = null === FF ? null : {
                    object: FF[1],
                    properties: [FF[2]]
                  }, LF.push(VF)) : (yF.properties.push(FF[2]), LF[LF.length - 1] = `${yF.object} { ${yF.properties.join(", ")} }`)
                }
                return LF
              }
              const OF = 8, jF = 4, YF = 4, xF = 60;

              function TF(FF, LF) {
                var yF, EF, UF;
                const ZF = [],
                  pF = LF.slice(0, OF).map((FF => {
                    let {
                      eventType: LF,
                      values: yF
                    } = FF;
                    const EF = (null !== yF && void 0 !== yF ? yF : []).filter((FF => "" !== FF)),
                      VF = EF.slice(0, jF).join(", ");
                    return 0 === EF.length ? LF : `${LF} (${VF}${EF.length>jF?", \u2026":""})`
                  })),
                  uF = new Set(LF.map((FF => {
                    let {
                      eventType: LF
                    } = FF;
                    return LF.toLowerCase()
                  }))),
                  HF = (null !== (yF = null === FF || void 0 === FF ? void 0 : FF.events) && void 0 !== yF ? yF : []).filter((FF => FF.isLiteralType && !uF.has(FF.eventType.toLowerCase()))).map((FF => FF.eventType)),
                  rF = [...pF, ...new Set(HF)].slice(0, OF + 2);
                rF.length > 0 && ZF.push(`- Logs these custom events: ${rF.join(", ")}.`);
                const AF = (0, VF.y)(FF);
                if (null !== AF && ZF.push(`- When a player joins (onPlayerJoin), my code already ${AF}.`), null !== FF && 0 === (null !== (EF = null === (UF = FF.messages) || void 0 === UF ? void 0 : UF.length) && void 0 !== EF ? EF : 0)) {
                  const LF = FF.playerText.slice(0, YF).map((FF => JSON.stringify(NF(FF, xF))));
                  LF.length > 0 && ZF.push(`- Already shows players messages like ${LF.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return ZF
              }
            }, 9507: (FF, LF, yF) => {
              yF.d(LF, {
                b: () => uF,
                c: () => aF,
                e: () => eF,
                f: () => pF,
                j: () => VF,
                m: () => ZF,
                q: () => CF,
                s: () => NF,
                w: () => AF,
                y: () => HF
              });
              const EF = [{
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
                VF = new Set(EF.map((FF => {
                  let {
                    call: LF
                  } = FF;
                  return /^api\.(\w+)/.exec(LF)[1]
                }))),
                UF = "Game API calls";

              function ZF() {
                return [`${UF}, the only ones your code may use (playerId: the player, as my callback names it):`, ...EF.map((FF => {
                  let {
                    call: LF,
                    does: yF
                  } = FF;
                  return `- \`${LF}\`: ${yF}`
                }))]
              }

              function pF(FF) {
                const LF = FF.lastIndexOf(".");
                return -1 === LF ? null : {
                  object: FF.slice(0, LF),
                  key: FF.slice(LF + 1)
                }
              }

              function uF(FF) {
                const LF = new Map;
                for (const {
                    name: UF
                  }
                  of FF) {
                  var yF, EF, VF;
                  const FF = null !== (yF = null === (EF = pF(UF)) || void 0 === EF ? void 0 : EF.key) && void 0 !== yF ? yF : UF;
                  LF.set(FF, (null !== (VF = LF.get(FF)) && void 0 !== VF ? VF : 0) + 1)
                }
                return LF
              }

              function HF(FF, LF) {
                var yF;
                const EF = null === (yF = pF(FF)) || void 0 === yF ? void 0 : yF.key;
                return void 0 !== EF && 1 === LF.get(EF) ? EF : null
              }

              function NF(FF) {
                const LF = FF.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(LF) ? Number(LF.replace(/_/g, "")) : null
              }

              function rF(FF) {
                const {
                  name: LF,
                  value: yF,
                  declaredWith: EF,
                  isOwnLine: VF
                } = FF;
                if (void 0 === EF || !0 !== VF || yF.includes("\u2026") || /^["'`]/.test(yF)) return null;
                const UF = pF(LF);
                return null === UF ? `${EF} ${LF} = ${yF}` : `${UF.key}: ${yF},`
              }

              function AF(FF) {
                return null === FF || void 0 === FF ? null : new Map(FF.constants.flatMap((FF => {
                  const LF = rF(FF);
                  return null === LF ? [] : [
                    [FF.name, LF]
                  ]
                })))
              }

              function CF(FF) {
                const LF = rF(FF);
                if (null === LF) return null;
                const yF = pF(FF.name);
                return `current line \`${LF}\`${null===yF?"":` inside \`${yF.object}\``}`
              }
              const JF = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                GF = 200;

              function eF(FF) {
                const LF = FF.length > GF ? null : JF.exec(FF.trim());
                return null === LF ? null : {
                  path: LF[2],
                  value: LF[3].trim()
                }
              }
              const bF = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                vF = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                QF = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                MF = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                wF = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function aF(FF, LF, yF, EF) {
                var VF, UF, ZF;
                let uF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const HF = FF.split("\n").filter((FF => "" !== FF.trim())),
                  NF = 1 === HF.length ? HF[0].trim() : "",
                  rF = NF.length > GF ? null : JF.exec(NF);
                if (null === rF) return {
                  code: FF,
                  where: LF
                };
                const [, AF, CF, eF] = rF, aF = pF(CF), qF = null !== (VF = null === aF || void 0 === aF ? void 0 : aF.key) && void 0 !== VF ? VF : CF, gF = `${qF}: ${eF.trim()},`, fF = null === LF || null === (UF = QF.exec(LF)) || void 0 === UF ? void 0 : UF[1];
                if (null !== aF && void 0 !== fF && !RF(fF, aF.object)) return {
                  code: FF,
                  where: LF
                };
                if (null !== LF && (null === (ZF = bF.exec(LF)) || void 0 === ZF ? void 0 : ZF[1]) === qF) return {
                  code: gF,
                  where: LF
                };
                const tF = null === LF ? null : vF.exec(LF);
                if (null === aF && void 0 === AF && (null === tF || void 0 === tF ? void 0 : tF[2]) === CF) return {
                  code: `${tF[1]} ${CF} = ${eF.trim()}`,
                  where: LF
                };
                if (null === aF || !0 !== (null === yF || void 0 === yF ? void 0 : yF.has(CF))) return {
                  code: FF,
                  where: LF
                };
                if (!(null === LF || /\breplace the line\b/i.test(LF) || [...LF.matchAll(wF)].some((FF => {
                    let [LF] = FF;
                    return RF(LF, aF.object)
                  })))) return {
                  code: FF,
                  where: LF
                };
                const XF = null === uF || void 0 === uF ? void 0 : uF.get(CF),
                  kF = null === LF ? null : MF.exec(LF),
                  PF = void 0 !== XF && XF.startsWith(`${qF}:`) ? XF : null !== kF && kF[1] === CF ? `${qF}: ${kF[2].trim()},` : null;
                return null !== PF ? {
                  code: gF,
                  where: `${EF("Replace the line")} \`${PF}\` ${EF("inside")} \`${aF.object}\``
                } : {
                  code: gF,
                  where: void 0 === fF ? `${EF("Replace the line starting")} \`${qF}:\` ${EF("inside")} \`${aF.object}\`` : LF
                }
              }

              function RF(FF, LF) {
                return FF === LF || LF.startsWith(`${FF}.`)
              }
            }, 9469: (FF, LF, yF) => {
              yF.d(LF, {
                A: () => aF,
                E: () => eF,
                F: () => QF,
                I: () => wF,
                J: () => vF,
                K: () => rF,
                N: () => HF,
                P: () => CF,
                d: () => JF,
                h: () => pF,
                k: () => ZF,
                m: () => GF,
                n: () => AF,
                q: () => NF,
                s: () => UF,
                w: () => VF,
                y: () => MF
              });
              var EF = yF(7844);
              const VF = 2e3,
                UF = 2e4;

              function ZF(FF) {
                return FF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function pF(FF) {
                return FF.replace(/\$/g, "\\$")
              }
              const uF = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function HF(FF, LF) {
                uF.lastIndex = LF;
                const yF = uF.exec(FF);
                return yF.index + yF[0].length
              }

              function NF(FF) {
                return (0, EF.B)(FF, /\s+/g, (0, EF.y)(".!?")).flatMap((FF => FF.split("\n")))
              }

              function rF(FF, LF) {
                let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
                const EF = [...FF.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((FF => FF.index)),
                  VF = EF.filter((FF => FF < LF)),
                  UF = EF.find((FF => FF >= yF));
                return [0 === VF.length ? 0 : VF.at(-1) + 1, void 0 === UF ? FF.length : UF + 1]
              }

              function AF(FF, LF) {
                const yF = FF.charCodeAt(LF - 1);
                return FF.slice(0, LF > 0 && LF < FF.length && yF >= 55296 && yF <= 56319 ? LF - 1 : LF)
              }

              function CF(FF, LF) {
                return `${LF}${FF.replace(/\\/g,"\\\\").split(LF).join(`\\${LF}`)}${LF}`
              }

              function JF(FF) {
                return FF.charAt(0).toUpperCase() + FF.slice(1)
              }

              function GF(FF) {
                return Math.round(FF).toLocaleString("en-US")
              }

              function eF(FF) {
                return FF.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((FF => "" !== FF))
              }
              const bF = 3;

              function vF(FF, LF) {
                return eF(FF).filter((FF => FF.length >= bF && !/\d/.test(FF))).map((FF => `${FF} ${LF}`))
              }

              function QF(FF) {
                return FF.split(/[\s:_]+/).filter((FF => "" !== FF)).map(ZF).join("[`:_\\s]+")
              }

              function MF(FF) {
                return eF(FF.split(".").pop())
              }

              function wF(FF) {
                return FF.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function aF(FF) {
                let LF = null;
                return () => {
                  const yF = LF ??= FF();
                  return yF.catch((() => {
                    LF === yF && (LF = null)
                  })), yF
                }
              }
            }
          };
          Object.freeze(modules);
          for (const FF in modules) Object.freeze(modules[FF]);