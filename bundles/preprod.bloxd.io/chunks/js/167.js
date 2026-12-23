export const id = 167;
export const ids = [167];
export const modules = {
    9620: (VV, GV, FV) => {
      FV.d(GV, {
        e: () => JV,
        g: () => IV,
        h: () => MV,
        l: () => cV,
        p: () => WV,
        r: () => gV,
        t: () => XV,
        u: () => yV,
        w: () => RV,
        y: () => mV
      });
      var kV = FV(9577),
        iV = FV(9626);
      const lV = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        fV = new Set(["giveItem", "applyEffect"]);

      function KV(VV) {
        return VV.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function yV(VV, GV) {
        const FV = [];
        let kV = 0,
          iV = null,
          lV = GV;
        for (let fV = GV; fV < VV.length; fV++) {
          const GV = VV[fV];
          if (null !== iV) "\\" === GV ? fV++ : GV === iV && (iV = null);
          else if ('"' === GV || "'" === GV || "`" === GV) iV = GV;
          else if ("([{".includes(GV)) kV++;
          else if (")]}".includes(GV)) {
            if (0 === kV) return FV.push(VV.slice(lV, fV).trim()), FV;
            kV--
          } else "," === GV && 0 === kV && (FV.push(VV.slice(lV, fV).trim()), lV = fV + 1)
        }
        return null
      }

      function IV(VV, GV) {
        var FV, kV, iV, lV;
        const fV = null !== (FV = null !== (kV = null === (iV = /^\[\s*(.*?)\s*\]$/.exec(null !== VV && void 0 !== VV ? VV : "")) || void 0 === iV ? void 0 : iV[1]) && void 0 !== kV ? kV : VV) && void 0 !== FV ? FV : "",
          KV = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(fV);
        return null !== KV ? KV[2] : null !== (lV = GV.get(fV)) && void 0 !== lV ? lV : null
      }

      function dV(VV) {
        const GV = /\bapi\.\w+\s*\(/.exec(VV);
        return null === GV ? null : yV(VV, GV.index + GV[0].length)
      }

      function XV(VV, GV, FV, kV) {
        var iV, lV;
        const fV = null === (iV = dV(GV)) || void 0 === iV ? void 0 : iV[0];
        if (void 0 === VV || void 0 === fV) return !1;
        if (VV.replace(/\s+/g, "") === fV.replace(/\s+/g, "")) return !0;
        const KV = null === (lV = kV.callbacks.find((VV => {
            let {
              name: GV
            } = VV;
            return GV === FV
          }))) || void 0 === lV ? void 0 : lV.params,
          yV = (null !== KV && void 0 !== KV ? KV : []).filter((VV => null !== VV && /player|id$|^p$/i.test(VV)));
        return void 0 !== KV && 1 === yV.length
      }

      function MV(VV, GV, FV) {
        let dV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === VV || null === GV || null === FV || void 0 === FV || VV.length > kV.r || /\breplace\b/i.test(GV)) return null;
        const MV = new Set(FV.callbacks.map((VV => {
            let {
              name: GV
            } = VV;
            return GV
          }))),
          LV = [...GV.matchAll(iV.h)].map((VV => {
            let [GV] = VV;
            return GV
          })).filter((VV => MV.has(VV)));
        if (1 !== new Set(LV).size) return null;
        const jV = LV[0],
          RV = vV(FV.constants);
        for (const kV of VV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var eV;
          const GV = kV[1],
            MV = yV(VV, kV.index + kV[0].length);
          if (null === MV) continue;
          const LV = Object.hasOwn(lV, GV) ? lV[GV] : void 0;
          if (void 0 !== LV) {
            var gV;
            const VV = IV(MV[LV], RV),
              kV = null === VV ? void 0 : (null !== (gV = FV.messages) && void 0 !== gV ? gV : []).find((FV => {
                var kV;
                const lV = void 0 === FV.line || null === (kV = /\bapi\.(\w+)/.exec(FV.line)) || void 0 === kV ? void 0 : kV[1];
                return (0, iV.i)(FV.where) === jV && !FV.text.includes("\u2026") && KV(FV.text) === KV(VV) && (void 0 === lV || lV === GV)
              }));
            var YV;
            if (void 0 !== kV) return {
              where: kV.where,
              line: null !== (YV = kV.line) && void 0 !== YV ? YV : null,
              text: kV.text
            };
            continue
          }
          if (!fV.has(GV)) continue;
          const OV = MV.flatMap((VV => {
              const GV = IV(VV, RV);
              return null === GV ? [] : [GV]
            })),
            tV = 0 === OV.length ? void 0 : (null !== (eV = FV.calls) && void 0 !== eV ? eV : []).find((VV => VV.name === GV && (0, iV.i)(VV.where) === jV && VV.strings.join("\n") === OV.join("\n") && (void 0 === VV.line || XV(MV[0], VV.line, jV, FV)) && (dV || void 0 === VV.line || oV(MV, VV.line, RV, !0))));
          var wV;
          if (void 0 !== tV) return {
            where: tV.where,
            line: null !== (wV = tV.line) && void 0 !== wV ? wV : null,
            text: tV.strings.join(", ")
          }
        }
        return null
      }
      const LV = /^\s*api\.\w+\s*\(/,
        jV = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function RV(VV, GV, FV) {
        if (null === VV || VV.length > kV.r) return null;
        const iV = VV.split("\n"),
          lV = [],
          fV = [];
        let KV = "";
        for (const kV of iV) {
          const VV = eV(kV) && !YV(KV) ? MV(kV, GV, FV) : null;
          null !== VV && wV(kV, VV, FV) ? lV.push({
            line: kV.trim(),
            done: VV
          }) : fV.push(kV), "" === kV.trim() || /^\s*\/\//.test(kV) || (KV = kV)
        }
        const yV = fV.join("\n").trim(),
          IV = yV.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          dV = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(IV);
        return 0 !== lV.length && dV ? {
          code: yV,
          leftOut: lV
        } : null
      }

      function eV(VV) {
        const GV = LV.exec(VV);
        if (null === GV) return !1;
        const FV = gV(VV, GV[0].length);
        return null !== FV && /^\s*;?\s*(?:\/\/.*)?$/.test(VV.slice(FV + 1))
      }

      function gV(VV, GV) {
        let FV = 0,
          kV = null;
        for (let iV = GV; iV < VV.length; iV++) {
          const GV = VV[iV];
          if (null !== kV) "\\" === GV ? iV++ : GV === kV && (kV = null);
          else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
          else if ("([{".includes(GV)) FV++;
          else if (")]}".includes(GV)) {
            if (0 === FV) return iV;
            FV--
          }
        }
        return null
      }

      function YV(VV) {
        const GV = VV.replace(/\/\/.*$/, "").trim();
        return jV.test(GV) && !/[{;]$/.test(GV)
      }

      function wV(VV, GV, FV) {
        var kV, iV;
        if (!fV.has(null !== (kV = EV(VV)) && void 0 !== kV ? kV : "") || null === GV.line) return !0;
        const lV = dV(VV),
          KV = vV(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.constants) && void 0 !== iV ? iV : []);
        return null !== lV && oV(lV, GV.line, KV)
      }

      function oV(VV, GV, FV) {
        var kV, iV;
        let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fV = dV(GV);
        if (null === fV) return !1;
        const KV = null !== (kV = OV[null !== (iV = EV(GV)) && void 0 !== iV ? iV : ""]) && void 0 !== kV ? kV : [],
          yV = VV => {
            var GV;
            return null !== (GV = IV(VV, FV)) && void 0 !== GV ? GV : VV.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let dV = 1; dV < Math.max(VV.length, fV.length); dV++) {
          var XV, MV;
          const GV = null !== (XV = VV[dV]) && void 0 !== XV ? XV : KV[dV],
            kV = null !== (MV = fV[dV]) && void 0 !== MV ? MV : KV[dV];
          if (void 0 === GV || void 0 === kV) return !1;
          if ((!lV || null === IV(GV, FV)) && yV(GV) !== yV(kV)) return !1
        }
        return !0
      }
      const OV = {
          giveItem: [void 0, void 0, "1"]
        },
        tV = {
          giveItem: 1,
          applyEffect: 1
        },
        qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        AV = /`([^`\n]+)`/g,
        TV = 1e3;

      function cV(VV, GV) {
        if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
        const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
          let [GV] = VV;
          return GV
        })));
        if (FV.size > 1 || 0 === FV.size && !qV.test(VV)) return null;
        const kV = 1 === FV.size ? [...FV][0] : "onPlayerJoin",
          lV = vV(GV.constants);
        for (const [, dV] of VV.matchAll(AV))
          for (const VV of dV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var fV;
            const FV = VV[1],
              XV = Object.hasOwn(tV, FV) ? tV[FV] : void 0,
              MV = void 0 === XV ? null : yV(dV, VV.index + VV[0].length),
              LV = null === MV || void 0 === XV ? null : IV(MV[XV], lV);
            if (null === LV) continue;
            const jV = (null !== (fV = GV.calls) && void 0 !== fV ? fV : []).find((VV => {
              var GV;
              return VV.name === FV && (0, iV.i)(VV.where) === kV && (null === (GV = VV.strings[0]) || void 0 === GV ? void 0 : GV.trim().toLowerCase()) === LV.trim().toLowerCase()
            }));
            var KV;
            if (void 0 !== jV) return {
              where: jV.where,
              line: null !== (KV = jV.line) && void 0 !== KV ? KV : null,
              text: jV.strings[0]
            }
          }
        return null
      }
      const pV = 4,
        aV = 2,
        BV = 50;

      function mV(VV) {
        var GV, FV;
        if (null === VV || void 0 === VV) return null;
        const kV = (null !== (GV = VV.calls) && void 0 !== GV ? GV : []).flatMap((VV => {
            let {
              name: GV,
              strings: FV,
              where: kV
            } = VV;
            return "onPlayerJoin" !== (0, iV.i)(kV) || void 0 === FV[0] ? [] : "giveItem" === GV ? [FV[0]] : "applyEffect" === GV ? [`the ${FV[0]} effect`] : []
          })),
          lV = (null !== (FV = VV.messages) && void 0 !== FV ? FV : []).filter((VV => {
            let {
              where: GV
            } = VV;
            return "onPlayerJoin" === (0, iV.i)(GV)
          })).slice(0, aV).map((VV => {
            let {
              text: GV
            } = VV;
            return JSON.stringify(GV.length > BV ? `${GV.slice(0,BV-1).trimEnd()}\u2026` : GV)
          })),
          fV = [...new Set(kV)].slice(0, pV),
          KV = [...0 === fV.length ? [] : [`gives ${DV(fV)}`], ...0 === lV.length ? [] : [`says ${DV(lV)}`]];
        return 0 === KV.length ? null : KV.join(", and ")
      }

      function DV(VV) {
        var GV;
        return VV.length <= 1 ? null !== (GV = VV[0]) && void 0 !== GV ? GV : "" : `${VV.slice(0,-1).join(", ")} and ${VV[VV.length-1]}`
      }
      const CV = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function UV(VV) {
        return new Set(VV.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((VV => "" === VV || CV.has(VV) ? [] : /^(?:minutes?|mins?)$/.test(VV) ? ["min"] : /^(?:seconds?|secs?)$/.test(VV) ? ["sec"] : [VV.length > 3 && VV.endsWith("s") && !VV.endsWith("ss") ? VV.slice(0, -1) : VV])))
      }

      function JV(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kV = UV(VV),
          iV = UV(GV);
        return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
      }

      function EV(VV) {
        var GV, FV;
        return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
      }
      const uV = .7,
        rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function WV(VV, GV, FV, fV, dV) {
        var XV, LV;
        if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
        const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
          RV = vV(dV.constants),
          eV = [];
        for (const kV of VV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const GV = kV[1],
            FV = Object.hasOwn(lV, GV) ? lV[GV] : void 0,
            iV = void 0 === FV ? null : yV(VV, kV.index + kV[0].length),
            fV = null === iV || void 0 === FV ? null : IV(iV[FV], RV);
          null !== fV && eV.push({
            name: GV,
            text: fV
          })
        }
        if (/\breplace\b/i.test(GV)) {
          var gV, YV, wV;
          const VV = null === (gV = /`([^`\n]+)`/.exec(GV)) || void 0 === gV || null === (YV = gV[1]) || void 0 === YV ? void 0 : YV.replace(/\s+/g, " ").trim(),
            FV = void 0 === VV ? void 0 : jV.find((GV => void 0 !== GV.line && GV.line.replace(/\s+/g, " ").trim() === VV));
          return void 0 !== FV && 1 === eV.length && EV(FV.line) === eV[0].name && JV(eV[0].text, FV.text, uV) && KV(eV[0].text) !== KV(FV.text) ? {
            kind: "sameWords",
            where: FV.where,
            line: null !== (wV = FV.line) && void 0 !== wV ? wV : null,
            text: FV.text
          } : null
        }
        const oV = new Set(dV.callbacks.map((VV => {
            let {
              name: GV
            } = VV;
            return GV
          }))),
          OV = new Set([...GV.matchAll(iV.h)].map((VV => {
            let [GV] = VV;
            return GV
          })).filter((VV => oV.has(VV))));
        if (1 !== OV.size) return null;
        const tV = [...OV][0],
          qV = jV.filter((VV => (0, iV.i)(VV.where) === tV));
        for (const {
            name: kV,
            text: iV
          }
          of eV) {
          const VV = qV.find((VV => EV(VV.line) === kV && JV(iV, VV.text) && KV(iV) !== KV(VV.text)));
          var AV;
          if (void 0 !== VV) return {
            kind: "sameWords",
            where: VV.where,
            line: null !== (AV = VV.line) && void 0 !== AV ? AV : null,
            text: VV.text
          }
        }
        const TV = qV.find((VV => void 0 !== VV.line && /\bapi\.sendMessage\b/.test(VV.line))),
          cV = rV.test(`${null!==FV&&void 0!==FV?FV:""}\n${fV}`);
        var pV;
        if ("onPlayerJoin" === tV && void 0 !== TV && cV && eV.some((VV => {
            let {
              name: GV
            } = VV;
            return "sendMessage" === GV
          }))) return {
          kind: "secondMessage",
          where: TV.where,
          line: null !== (pV = TV.line) && void 0 !== pV ? pV : null,
          text: TV.text
        };
        const aV = (null !== (LV = dV.calls) && void 0 !== LV ? LV : []).filter((VV => "giveItem" === VV.name && (0, iV.i)(VV.where) === tV && void 0 !== VV.strings[0]));
        return ZV.test(null !== FV && void 0 !== FV ? FV : "") && VV.split("\n").some((VV => /\bapi\.giveItem\s*\(/.test(VV) && null !== MV(VV, GV, dV, !0))) && aV.length > 0 ? {
          kind: "gives",
          where: tV,
          items: [...new Set(aV.map((VV => VV.strings[0])))]
        } : null
      }

      function vV(VV) {
        return new Map(VV.flatMap((VV => {
          var GV;
          let {
            name: FV,
            value: kV
          } = VV;
          const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
          return void 0 === iV ? [] : [
            [FV, iV]
          ]
        })))
      }
    },
    9626: (VV, GV, FV) => {
      FV.d(GV, {
        d: () => iV,
        h: () => kV,
        i: () => lV,
        k: () => fV,
        n: () => KV
      });
      const kV = /\b(?:on[A-Z]\w*|tick)\b/g,
        iV = /tick|loop|update/i;

      function lV(VV) {
        return VV.split(" > ")[0].trim()
      }

      function fV(VV) {
        return VV.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((VV => VV.split(">").map((VV => VV.trim()))))
      }

      function KV(VV) {
        var GV;
        const FV = VV.trim(),
          kV = null === (GV = /^\((.*)\)$/.exec(FV)) || void 0 === GV ? void 0 : GV[1];
        if (void 0 === kV) return FV;
        let iV = 0;
        for (const lV of kV)
          if (iV += "(" === lV ? 1 : ")" === lV ? -1 : 0, iV < 0) return FV;
        return kV.trim()
      }
    },
    9611: (VV, GV, FV) => {
      FV.d(GV, {
        c: () => TV,
        e: () => cV
      });
      var kV = FV(9577),
        iV = FV(7954);
      const lV = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        fV = /(<=|>=|<|>)\s*$/,
        KV = /^\s*(<=|>=|<|>)(?![<>=])/,
        yV = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        IV = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        dV = 50,
        XV = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function MV(VV) {
        return lV.test(VV.split(".").pop())
      }

      function LV(VV, GV, FV) {
        let kV = 0,
          iV = GV;
        for (; iV >= 0 && iV < VV.length; iV += FV) {
          const GV = VV[iV],
            lV = 1 === FV ? ")]}" : "([{";
          if ((1 === FV ? "([{" : ")]}").includes(GV)) kV++;
          else if (lV.includes(GV)) {
            if (0 === kV) break;
            kV--
          } else if (0 === kV) {
            const kV = 1 === FV ? VV.slice(iV, iV + 2) : VV.slice(iV - 1, iV + 1),
              lV = ">" === GV && "=" === VV[iV - 1];
            if ("&&" === kV || "||" === kV || "?:,;".includes(GV) || "=" === GV && "<=" !== kV && ">=" !== kV || lV) break;
            if ("!" === GV && -1 === FV && "=" !== VV[iV + 1]) return null
          }
        }
        const lV = (1 === FV ? VV.slice(GV, iV) : VV.slice(iV + 1, GV + 1)).trim();
        return "" === lV || lV.includes("\u2026") || 0 !== kV ? null : lV
      }
      const jV = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        RV = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        eV = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        gV = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function YV(VV) {
        return VV.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function wV(VV) {
        const GV = YV(VV);
        return /^(?:cost|price)$/.test(GV.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(GV[0]) || /^(?:needed|required)$/.test(GV.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const oV = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const OV = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        tV = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function qV(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          fV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (GV.length > dV) return null;
        if (kV) return {
          hint: `a bigger ${VV} makes \`${GV}\` true later, so it lasts longer`,
          ...jV
        };
        const KV = `a bigger ${VV} makes \`${GV}\` true ${FV?"more":"less"} often`,
          yV = function(VV, GV, FV, kV) {
            var iV, lV;
            if (null === GV || ! function(VV) {
                const GV = YV(VV);
                return GV.includes("void") || GV.includes("height") || "y" === GV.at(-1) && GV.some((VV => tV.test(VV)))
              }(VV) || !OV.test(GV)) return null;
            const [fV, KV] = kV ? ["sooner", "later"] : ["later", "sooner"], yV = null !== FV && /^-?\d+(?:\.\d+)?$/.test(FV.trim()) ? Number(FV) : null, IV = null !== (iV = null === FV || void 0 === FV || null === (lV = FV.trim().split(".")[1]) || void 0 === lV ? void 0 : lV.length) && void 0 !== iV ? iV : 0, dV = VV => Number(((null !== yV && void 0 !== yV ? yV : 0) + VV).toFixed(IV)), XV = null === yV ? "" : ` (${dV(3)} ${fV} than ${yV}, ${dV(-3)} ${KV})`;
            return {
              bigger: `higher = players are caught ${fV}`,
              smaller: `lower = players are caught ${KV}`,
              example: XV
            }
          }(VV, iV, lV, FV !== fV);
        var IV;
        return null === yV ? FV && null !== iV && gV.test(iV) ? {
          hint: KV,
          ...eV
        } : {
          hint: KV,
          ...null !== (IV = wV(VV)) && void 0 !== IV ? IV : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${KV}: ${yV.bigger}${yV.example}`,
          bigger: yV.bigger,
          smaller: yV.smaller
        }
      }

      function AV(VV, GV) {
        const FV = (0, kV.f)(VV);
        if (function(VV, GV) {
            const FV = new RegExp(`^\\s*${(0,kV.f)(VV)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...GV.matchAll(/\bsetTimeout\s*\(/g)].some((VV => {
              const kV = function(VV, GV) {
                let FV = 0,
                  kV = null,
                  iV = -1;
                for (let lV = GV; lV < VV.length; lV++) {
                  const GV = VV[lV];
                  if (null !== kV) "\\" === GV ? lV++ : GV === kV && (kV = null);
                  else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
                  else if ("([{".includes(GV)) FV++;
                  else if (")]}".includes(GV)) {
                    if (0 === FV) return -1 === iV ? null : VV.slice(iV + 1, lV);
                    FV--
                  } else "," === GV && 0 === FV && (iV = lV)
                }
                return null
              }(GV, VV.index + VV[0].length);
              return null !== kV && FV.test(kV)
            }))
          }(VV, GV)) return {
          hint: `a bigger ${VV} makes the wait before it runs longer`,
          ...RV
        };
        const iV = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${FV}(?![\\w$])(?!\\s*[/-])`);
        return MV(VV) && iV.test(GV) ? {
          hint: `a bigger ${VV} makes it last longer`,
          ...jV
        } : null
      }

      function TV(VV, GV) {
        var FV;
        return null !== (FV = function(VV, GV, FV) {
          const lV = `${(0,kV.f)(VV)}(?![\\w$])`,
            dV = VV => (0, iV.d)(VV, new RegExp(lV), iV.k).length > 0;
          for (const kV of (0, iV.d)(GV, new RegExp(lV, "g"), iV.k)) {
            const lV = GV.slice(0, kV.index),
              jV = GV.slice(kV.index + VV.length),
              RV = (0, iV.d)(lV, fV, (0, iV.i)("<>=!"))[0];
            if (void 0 !== RV && yV.test(jV)) {
              const kV = RV[1],
                iV = LV(GV, lV.length - RV[0].length - 1, -1);
              if (null !== iV && !dV(iV)) {
                const GV = kV.startsWith(">") && MV(VV) && XV.test(iV);
                return qV(VV, `${iV} ${kV} ${VV}`, kV.startsWith("<"), GV, iV, FV, oV.test(jV))
              }
            }
            const eV = KV.exec(jV);
            if (null !== eV && IV.test(lV)) {
              const iV = eV[1],
                lV = LV(GV, kV.index + VV.length + eV[0].length, 1);
              if (null !== lV && !dV(lV)) return qV(VV, `${VV} ${iV} ${lV}`, iV.startsWith(">"), !1, lV, FV, oV.test(jV))
            }
          }
          return null
        }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
      }

      function cV(VV, GV) {
        var FV, kV;
        return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
      }
    },
    9607: (VV, GV, FV) => {
        FV.d(GV, {
          B: () => JV,
          F: () => RV,
          I: () => eV,
          J: () => PV,
          K: () => YV,
          c: () => jV,
          f: () => dV,
          j: () => vV,
          m: () => uV,
          o: () => yV,
          q: () => BV,
          u: () => DV,
          w: () => tV,
          x: () => bV
        });
        var kV = FV(9611),
          iV = FV(9620),
          lV = FV(9631);
        const fV = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          KV = /[\u0000-\u001f\u007f-\u009f]/g;

        function yV(VV, GV) {
          const FV = VV.replace(fV, "").replace(KV, " ").replace(/\s+/g, " ").trim();
          return FV.length > GV ? `${IV(FV,GV-1).trimEnd()}\u2026` : FV
        }

        function IV(VV, GV) {
          const FV = VV.charCodeAt(GV - 1);
          return VV.slice(0, FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
        }

        function dV(VV, GV) {
          return VV.length <= GV ? VV : `${IV(VV,Math.max(0,GV-1))}\u2026`
        }
        const XV = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          MV = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          LV = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function jV(VV) {
          var GV, FV, kV, iV;
          const lV = yV(VV, 1 / 0);
          if ("" === lV) return "empty";
          const fV = null !== (GV = null === (FV = lV.match(XV)) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0,
            KV = null !== (kV = null === (iV = lV.match(LV)) || void 0 === iV ? void 0 : iV.length) && void 0 !== kV ? kV : 0;
          return fV > 0 && (MV.test(lV) ? fV >= KV : fV >= 2 && fV > KV) ? "updateNotes" : "description"
        }

        function RV(VV) {
          return `game-text-${VV}`
        }

        function eV() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const gV = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function YV(VV, GV) {
          let FV = GV;
          for (let kV = ""; FV !== kV;) kV = FV, FV = FV.replace(gV, "");
          return `<${VV}>\n${FV}\n</${VV}>`
        }
        const wV = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          oV = .15,
          OV = 100,
          tV = "Messages my game sends";

        function qV(VV) {
          return VV.map((VV => {
                let {
                  text: GV,
                  where: FV,
                  line: kV
                } = VV;
                return void 0 === kV ? `- ${FV}: ${JSON.stringify(dV(GV,OV))}` : `- ${FV}, current line ${iV=kV,iV.includes("`")?`\`\` ${iV} \`\``: `\`${iV}\``
              }
              `;var iV}))}const AV=/[<>*/%+]|-\s*[\w(]|[!=]==?/,TV=.2;function cV(VV){return VV>=1e3?Math.round(VV/100)/10+"k":String(VV)}function pV(VV,GV){return VV.length>GV?`
              $ {
                IV(VV, GV - 2)
              }
              \u2026.
              `:VV}function aV(VV,GV,FV){const kV=[];let iV=0;for(const[lV,fV]of VV.entries()){const KV=VV.length-lV-1,yV=KV>0?FV(KV).length+1:0;if(iV+fV.length+1+yV>GV){const iV=VV.length-lV;return 0===kV.length&&FV(iV).length>GV?[]:[...kV,FV(iV)]}kV.push(fV),iV+=fV.length+1}return kV}const BV=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),mV=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],DV=Object.fromEntries(mV.map((VV=>{let{callback:GV,params:FV}=VV;return[GV,FV]}))),CV=2;function UV(VV,GV){const FV=[];for(const kV of(null!==GV&&void 0!==GV?GV:[]).slice(0,CV)){if(null===kV)break;FV.push(kV)}return 0===FV.length?VV:`
              $ {
                VV
              }($ {
                FV.join(", ")
              })`}function JV(VV,GV){let FV=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const kV=new Map(VV.callbacks.map((VV=>{let{name:GV,params:FV}=VV;return[GV,FV]}))),iV=[...GV,...kV.keys()].join(" "),lV=mV.filter((VV=>{let{callback:GV,pattern:lV,isOnlyDefined:fV}=VV;return(!FV||"tick"!==GV)&&(kV.has(GV)||!0!==fV&&(void 0===lV||lV.test(iV)))})),fV=uV(VV),KV=lV.map((VV=>{let{callback:GV,action:FV,params:iV}=VV;const lV=kV.has(GV),KV=kV.get(GV),yV=UV(GV,lV?KV:iV),IV=lV&&0===(null===KV||void 0===KV?void 0:KV.length)&&iV.length>0?`, add its parameter$ {
                1 === iV.length ? "" : "s"
              }
              $ {
                iV.join(", ")
              }
              `:"";return`
              $ {
                yV
              }($ {
                  FV
                }
                $ {
                  lV || fV ? "" : ", not in my code yet"
                }
                $ {
                  IV
                })`})),yV=FV?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                KV.join(", ")
              }.$ {
                yV
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const EV=/past \d+k characters|don'
              t parse / ;

              function uV(VV) {
                return VV.omitted.some((VV => EV.test(VV)))
              }
              const rV = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), ZV = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, WV = /snapshot|balance|heartbeat|periodic|autosave/i;

              function vV(VV, GV, FV) {
                var kV;
                const iV = (null !== (kV = null === FV || void 0 === FV ? void 0 : FV.events) && void 0 !== kV ? kV : []).filter((GV => GV.isLiteralType && GV.eventType.toLowerCase() === VV.toLowerCase()));
                return iV.length > 0 && iV.every((VV => {
                  let {
                    where: GV,
                    guard: FV
                  } = VV;
                  const kV = GV.split(" > ")[0];
                  return rV.has(kV) || "tick" === GV && (null === FV || ZV.test(FV))
                })) ? "timed" : WV.test(VV) || WV.test(GV) ? "named" : null
              }

              function SV(VV) {
                return `fires when: ${VV.where}${null===VV.guard?"":` if ${VV.guard}`}`
              }

              function PV(VV, GV, FV) {
                var iV;
                let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV.length;
                const KV = VV => Math.floor(FV * wV[VV]),
                  yV = [],
                  IV = VV.sources.map((VV => `${VV.name} (${cV(VV.chars)} characters)`)),
                  XV = `Code: ${cV(VV.totalChars)} characters, ${VV.codeBlockCount} code block${1===VV.codeBlockCount?"":"s"}, ${VV.style}. Largest: ${IV.join(", ")}.`;
                yV.push(pV(XV, KV("sources")));
                const MV = new Map;
                for (const kV of VV.events) {
                  var LV;
                  const VV = kV.isLiteralType ? kV.eventType : `(${kV.eventType})`;
                  MV.set(VV, [...null !== (LV = MV.get(VV)) && void 0 !== LV ? LV : [], kV])
                }
                const jV = new Map([...MV].map((VV => {
                    let [GV, FV] = VV;
                    return [GV.toLowerCase(), {
                      eventType: GV,
                      events: FV
                    }]
                  }))),
                  RV = new Set;
                let eV = !1;
                const gV = VV => {
                    const GV = MV.has(VV) ? {
                      eventType: VV,
                      events: MV.get(VV)
                    } : jV.get(VV.toLowerCase());
                    return void 0 === GV ? eV = !0 : RV.add(GV.eventType), GV
                  },
                  YV = GV.slice(0, fV).map((VV => {
                    let {
                      eventType: GV
                    } = VV;
                    const FV = gV(GV);
                    return void 0 === FV ? `- ${GV}: not in the current code` : `- ${GV}: ${function(VV){const GV=VV.map(SV),FV=[...new Set(VV.flatMap((VV=>null===VV.numberExpression?[]:[VV.numberExpression])))],kV=[...new Set(VV.flatMap((VV=>null===VV.valueExpression?[]:[VV.valueExpression])))];return[...GV,...kV.length>0?[`value = ${kV.join(" or ")}`]:[],...FV.length>0?[`number = ${FV.join(" or ")}`]:[],...VV.some((VV=>!VV.hasPosition))?[]:["with a position"]].join("; ")}(FV.events)}`
                  }));
                for (const {
                    eventType: kV
                  }
                  of GV.slice(fV)) gV(kV);
                YV.length > 0 && yV.push("Events in my data, and where my code sends them:", ...aV(YV, KV("events"), (VV => `- and ${VV} more`)));
                const mV = [...MV.keys()].filter((VV => !RV.has(VV) && (!eV || MV.get(VV).some((VV => VV.isLiteralType)))));
                if (mV.length > 0) {
                  const VV = `Events my code already sends that my data doesn't show yet, so they are built already: ${mV.join(", ")}.`;
                  yV.push(pV(VV, KV("codeOnlyEvents")))
                }
                if (VV.analyticsHelpers.length > 0 && yV.push(`My code sends events through its own function${1===VV.analyticsHelpers.length?"":"s"} ${VV.analyticsHelpers.join(", ")}.`), yV.push(VV.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), VV.callbacks.length > 0) {
                  const GV = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${VV.callbacks.map((VV=>{const GV=[BV.get(VV.name),VV.chars>0?`${cV(VV.chars)} characters`:void 0].filter((VV=>void 0!==VV)),FV=UV(VV.name,VV.params);return GV.length>0?`${FV} (${GV.join(", ")})`:FV})).join(", ")}.`;
                  yV.push(pV(GV, KV("callbacks")))
                } else yV.push("My code defines no game callbacks.");
                const DV = null !== (iV = VV.messages) && void 0 !== iV ? iV : [];
                let CV = KV("playerText");
                if (DV.length > 0) {
                  const VV = [`${tV} players, with where and its current line if known:`, ...aV(qV(DV), Math.floor(FV * oV), (VV => `- and ${VV} more`))];
                  yV.push(...VV), CV -= VV.join("\n").length + 1
                }
                const JV = DV.map((VV => {
                    let {
                      text: GV
                    } = VV;
                    return GV.toLowerCase()
                  })),
                  EV = VV.playerText.filter((VV => {
                    const GV = VV.toLowerCase().trim();
                    return !JV.some((VV => VV.includes(GV)))
                  })).map((VV => `- ${JSON.stringify(dV(VV,OV))}`)),
                  uV = DV.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                EV.length > 0 && CV > uV.length && yV.push(uV, ...aV(EV, CV, (VV => `- and ${VV} more`)));
                const rV = 0 === VV.omitted.length ? null : pV(`Left out of this summary of my code: ${VV.omitted.join("; ")}.`, KV("notes")),
                  ZV = FV - yV.join("\n").length - 1 - (null === rV ? 0 : rV.length + 1);
                return yV.push(... function(VV, GV) {
                  let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
                  const iV = VV.map((VV => {
                      let {
                        name: GV,
                        value: FV,
                        declaredWith: kV
                      } = VV;
                      const iV = (0, lV.l)(GV);
                      return null !== iV ? `${iV.object} { ${iV.key}: ${FV} }` : `${void 0===kV?"":`${kV} `}${GV} = ${FV}`
                    })),
                    fV = VV.map((VV => void 0 === VV.usedIn ? null : (0, kV.e)(VV.name, VV.usedIn, VV.value))),
                    KV = GV => null !== fV[GV] ? 2 : Number(AV.test(VV[GV].usedIn)),
                    yV = VV.map(((VV, GV) => ({
                      index: GV,
                      usedIn: VV.usedIn
                    }))).filter((VV => {
                      let {
                        usedIn: GV
                      } = VV;
                      return void 0 !== GV
                    })).sort(((VV, GV) => KV(VV.index) - KV(GV.index) || GV.index - VV.index)),
                    IV = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let kV = 0; kV < yV.length; kV++) {
                    const FV = new Set(yV.slice(0, kV).map((VV => {
                        let {
                          index: GV
                        } = VV;
                        return GV
                      }))),
                      lV = VV.map(((VV, GV) => {
                        if (void 0 === VV.usedIn || FV.has(GV)) return `- ${iV[GV]}`;
                        const kV = fV[GV];
                        return null === kV ? `- ${iV[GV]}, used in: ${VV.usedIn}` : `- ${iV[GV]}, used in: ${VV.usedIn.replace(/;$/,"")}. So ${kV}`
                      }));
                    if ([IV, ...lV].join("\n").length <= GV) return [IV, ...lV]
                  }
                  const dV = aV(iV, Math.min(GV, FV) - 40, (VV => `and ${VV} more`));
                  return 0 === dV.length ? [] : [`Constants my code is tuned by: ${nV(dV).join("; ")}.`]
                }(VV.constants, Math.max(KV("constants"), Math.min(ZV, Math.floor(FV * TV))), KV("constants"))), null !== rV && yV.push(rV), yV
              }
              const HV = /^(.+?) \{ (.*) \}$/;

              function nV(VV) {
                const GV = [];
                let FV = null;
                for (const iV of VV) {
                  var kV;
                  const VV = HV.exec(iV);
                  null === VV || (null === (kV = FV) || void 0 === kV ? void 0 : kV.object) !== VV[1] ? (FV = null === VV ? null : {
                    object: VV[1],
                    properties: [VV[2]]
                  }, GV.push(iV)) : (FV.properties.push(VV[2]), GV[GV.length - 1] = `${FV.object} { ${FV.properties.join(", ")} }`)
                }
                return GV
              }
              const xV = 8, sV = 4, NV = 4, zV = 60;

              function bV(VV, GV) {
                var FV, kV, lV;
                const fV = [],
                  KV = GV.slice(0, xV).map((VV => {
                    let {
                      eventType: GV,
                      values: FV
                    } = VV;
                    const kV = (null !== FV && void 0 !== FV ? FV : []).filter((VV => "" !== VV)),
                      iV = kV.slice(0, sV).join(", ");
                    return 0 === kV.length ? GV : `${GV} (${iV}${kV.length>sV?", \u2026":""})`
                  })),
                  yV = new Set(GV.map((VV => {
                    let {
                      eventType: GV
                    } = VV;
                    return GV.toLowerCase()
                  }))),
                  IV = (null !== (FV = null === VV || void 0 === VV ? void 0 : VV.events) && void 0 !== FV ? FV : []).filter((VV => VV.isLiteralType && !yV.has(VV.eventType.toLowerCase()))).map((VV => VV.eventType)),
                  XV = [...KV, ...new Set(IV)].slice(0, xV + 2);
                XV.length > 0 && fV.push(`- Logs these custom events: ${XV.join(", ")}.`);
                const MV = (0, iV.y)(VV);
                if (null !== MV && fV.push(`- When a player joins (onPlayerJoin), my code already ${MV}.`), null !== VV && 0 === (null !== (kV = null === (lV = VV.messages) || void 0 === lV ? void 0 : lV.length) && void 0 !== kV ? kV : 0)) {
                  const GV = VV.playerText.slice(0, NV).map((VV => JSON.stringify(dV(VV, zV))));
                  GV.length > 0 && fV.push(`- Already shows players messages like ${GV.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return fV
              }
            }, 9631: (VV, GV, FV) => {
              FV.d(GV, {
                A: () => IV,
                c: () => yV,
                g: () => tV,
                k: () => eV,
                l: () => KV,
                m: () => iV,
                p: () => fV,
                t: () => LV,
                u: () => dV,
                y: () => MV
              });
              const kV = [{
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
                iV = new Set(kV.map((VV => {
                  let {
                    call: GV
                  } = VV;
                  return /^api\.(\w+)/.exec(GV)[1]
                }))),
                lV = "Game API calls";

              function fV() {
                return [`${lV}, the only ones your code may use (playerId: the player, as my callback names it):`, ...kV.map((VV => {
                  let {
                    call: GV,
                    does: FV
                  } = VV;
                  return `- \`${GV}\`: ${FV}`
                }))]
              }

              function KV(VV) {
                const GV = VV.lastIndexOf(".");
                return -1 === GV ? null : {
                  object: VV.slice(0, GV),
                  key: VV.slice(GV + 1)
                }
              }

              function yV(VV) {
                const GV = new Map;
                for (const {
                    name: lV
                  }
                  of VV) {
                  var FV, kV, iV;
                  const VV = null !== (FV = null === (kV = KV(lV)) || void 0 === kV ? void 0 : kV.key) && void 0 !== FV ? FV : lV;
                  GV.set(VV, (null !== (iV = GV.get(VV)) && void 0 !== iV ? iV : 0) + 1)
                }
                return GV
              }

              function IV(VV, GV) {
                var FV;
                const kV = null === (FV = KV(VV)) || void 0 === FV ? void 0 : FV.key;
                return void 0 !== kV && 1 === GV.get(kV) ? kV : null
              }

              function dV(VV) {
                const GV = VV.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(GV) ? Number(GV.replace(/_/g, "")) : null
              }

              function XV(VV) {
                const {
                  name: GV,
                  value: FV,
                  declaredWith: kV,
                  isOwnLine: iV
                } = VV;
                if (void 0 === kV || !0 !== iV || FV.includes("\u2026") || /^["'`]/.test(FV)) return null;
                const lV = KV(GV);
                return null === lV ? `${kV} ${GV} = ${FV}` : `${lV.key}: ${FV},`
              }

              function MV(VV) {
                return null === VV || void 0 === VV ? null : new Map(VV.constants.flatMap((VV => {
                  const GV = XV(VV);
                  return null === GV ? [] : [
                    [VV.name, GV]
                  ]
                })))
              }

              function LV(VV) {
                const GV = XV(VV);
                if (null === GV) return null;
                const FV = KV(VV.name);
                return `current line \`${GV}\`${null===FV?"":` inside \`${FV.object}\``}`
              }
              const jV = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                RV = 200;

              function eV(VV) {
                const GV = VV.length > RV ? null : jV.exec(VV.trim());
                return null === GV ? null : {
                  path: GV[2],
                  value: GV[3].trim()
                }
              }
              const gV = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                YV = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                wV = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                oV = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                OV = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function tV(VV, GV, FV, kV) {
                var iV, lV, fV;
                let yV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const IV = VV.split("\n").filter((VV => "" !== VV.trim())),
                  dV = 1 === IV.length ? IV[0].trim() : "",
                  XV = dV.length > RV ? null : jV.exec(dV);
                if (null === XV) return {
                  code: VV,
                  where: GV
                };
                const [, MV, LV, eV] = XV, tV = KV(LV), AV = null !== (iV = null === tV || void 0 === tV ? void 0 : tV.key) && void 0 !== iV ? iV : LV, TV = `${AV}: ${eV.trim()},`, cV = null === GV || null === (lV = wV.exec(GV)) || void 0 === lV ? void 0 : lV[1];
                if (null !== tV && void 0 !== cV && !qV(cV, tV.object)) return {
                  code: VV,
                  where: GV
                };
                if (null !== GV && (null === (fV = gV.exec(GV)) || void 0 === fV ? void 0 : fV[1]) === AV) return {
                  code: TV,
                  where: GV
                };
                const pV = null === GV ? null : YV.exec(GV);
                if (null === tV && void 0 === MV && (null === pV || void 0 === pV ? void 0 : pV[2]) === LV) return {
                  code: `${pV[1]} ${LV} = ${eV.trim()}`,
                  where: GV
                };
                if (null === tV || !0 !== (null === FV || void 0 === FV ? void 0 : FV.has(LV))) return {
                  code: VV,
                  where: GV
                };
                if (!(null === GV || /\breplace the line\b/i.test(GV) || [...GV.matchAll(OV)].some((VV => {
                    let [GV] = VV;
                    return qV(GV, tV.object)
                  })))) return {
                  code: VV,
                  where: GV
                };
                const aV = null === yV || void 0 === yV ? void 0 : yV.get(LV),
                  BV = null === GV ? null : oV.exec(GV),
                  mV = void 0 !== aV && aV.startsWith(`${AV}:`) ? aV : null !== BV && BV[1] === LV ? `${AV}: ${BV[2].trim()},` : null;
                return null !== mV ? {
                  code: TV,
                  where: `${kV("Replace the line")} \`${mV}\` ${kV("inside")} \`${tV.object}\``
                } : {
                  code: TV,
                  where: void 0 === cV ? `${kV("Replace the line starting")} \`${AV}:\` ${kV("inside")} \`${tV.object}\`` : GV
                }
              }

              function qV(VV, GV) {
                return VV === GV || GV.startsWith(`${VV}.`)
              }
            }, 9577: (VV, GV, FV) => {
              FV.d(GV, {
                C: () => wV,
                F: () => OV,
                J: () => YV,
                K: () => XV,
                O: () => IV,
                S: () => LV,
                b: () => jV,
                d: () => KV,
                f: () => fV,
                h: () => RV,
                k: () => MV,
                o: () => dV,
                p: () => lV,
                r: () => iV,
                u: () => oV,
                y: () => tV,
                z: () => eV
              });
              var kV = FV(7954);
              const iV = 2e3,
                lV = 2e4;

              function fV(VV) {
                return VV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function KV(VV) {
                return VV.replace(/\$/g, "\\$")
              }
              const yV = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function IV(VV, GV) {
                yV.lastIndex = GV;
                const FV = yV.exec(VV);
                return FV.index + FV[0].length
              }

              function dV(VV) {
                return (0, kV.s)(VV, /\s+/g, (0, kV.q)(".!?")).flatMap((VV => VV.split("\n")))
              }

              function XV(VV, GV) {
                let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
                const kV = [...VV.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((VV => VV.index)),
                  iV = kV.filter((VV => VV < GV)),
                  lV = kV.find((VV => VV >= FV));
                return [0 === iV.length ? 0 : iV.at(-1) + 1, void 0 === lV ? VV.length : lV + 1]
              }

              function MV(VV, GV) {
                const FV = VV.charCodeAt(GV - 1);
                return VV.slice(0, GV > 0 && GV < VV.length && FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
              }

              function LV(VV, GV) {
                return `${GV}${VV.replace(/\\/g,"\\\\").split(GV).join(`\\${GV}`)}${GV}`
              }

              function jV(VV) {
                return VV.charAt(0).toUpperCase() + VV.slice(1)
              }

              function RV(VV) {
                return Math.round(VV).toLocaleString("en-US")
              }

              function eV(VV) {
                return VV.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((VV => "" !== VV))
              }
              const gV = 3;

              function YV(VV, GV) {
                return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
              }

              function wV(VV) {
                return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
              }

              function oV(VV) {
                return eV(VV.split(".").pop())
              }

              function OV(VV) {
                return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function tV(VV) {
                let GV = null;
                return () => {
                  const FV = GV ??= VV();
                  return FV.catch((() => {
                    GV === FV && (GV = null)
                  })), FV
                }
              }
            }
          };
          Object.freeze(modules);
          for (const VV in modules) Object.freeze(modules[VV]);