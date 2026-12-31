export const id = 169;
export const ids = [169];
export const modules = {
    10386: (UU, pU, aU) => {
      aU.d(pU, {
        C: () => KU,
        G: () => xU,
        e: () => YU,
        g: () => hU,
        k: () => AU,
        n: () => FU,
        p: () => iU,
        t: () => bU,
        w: () => vU,
        z: () => sU
      });
      var EU = aU(10346),
        cU = aU(10390);
      const XU = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        dU = new Set(["giveItem", "applyEffect"]);

      function HU(UU) {
        return UU.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function sU(UU, pU) {
        const aU = [];
        let EU = 0,
          cU = null,
          XU = pU;
        for (let dU = pU; dU < UU.length; dU++) {
          const pU = UU[dU];
          if (null !== cU) "\\" === pU ? dU++ : pU === cU && (cU = null);
          else if ('"' === pU || "'" === pU || "`" === pU) cU = pU;
          else if ("([{".includes(pU)) EU++;
          else if (")]}".includes(pU)) {
            if (0 === EU) return aU.push(UU.slice(XU, dU).trim()), aU;
            EU--
          } else "," === pU && 0 === EU && (aU.push(UU.slice(XU, dU).trim()), XU = dU + 1)
        }
        return null
      }

      function hU(UU, pU) {
        var aU, EU, cU, XU;
        const dU = null !== (aU = null !== (EU = null === (cU = /^\[\s*(.*?)\s*\]$/.exec(null !== UU && void 0 !== UU ? UU : "")) || void 0 === cU ? void 0 : cU[1]) && void 0 !== EU ? EU : UU) && void 0 !== aU ? aU : "",
          HU = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(dU);
        return null !== HU ? HU[2] : null !== (XU = pU.get(dU)) && void 0 !== XU ? XU : null
      }

      function DU(UU) {
        const pU = /\bapi\.\w+\s*\(/.exec(UU);
        return null === pU ? null : sU(UU, pU.index + pU[0].length)
      }

      function vU(UU, pU, aU, EU) {
        var cU, XU;
        const dU = null === (cU = DU(pU)) || void 0 === cU ? void 0 : cU[0];
        if (void 0 === UU || void 0 === dU) return !1;
        if (UU.replace(/\s+/g, "") === dU.replace(/\s+/g, "")) return !0;
        const HU = null === (XU = EU.callbacks.find((UU => {
            let {
              name: pU
            } = UU;
            return pU === aU
          }))) || void 0 === XU ? void 0 : XU.params,
          sU = (null !== HU && void 0 !== HU ? HU : []).filter((UU => null !== UU && /player|id$|^p$/i.test(UU)));
        return void 0 !== HU && 1 === sU.length
      }

      function AU(UU, pU, aU) {
        let DU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === UU || null === pU || null === aU || void 0 === aU || UU.length > EU.x || /\breplace\b/i.test(pU)) return null;
        const AU = new Set(aU.callbacks.map((UU => {
            let {
              name: pU
            } = UU;
            return pU
          }))),
          nU = [...pU.matchAll(cU.h)].map((UU => {
            let [pU] = UU;
            return pU
          })).filter((UU => AU.has(UU)));
        if (1 !== new Set(nU).size) return null;
        const MU = nU[0],
          KU = jU(aU.constants);
        for (const EU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var VU;
          const pU = EU[1],
            AU = sU(UU, EU.index + EU[0].length);
          if (null === AU) continue;
          const nU = Object.hasOwn(XU, pU) ? XU[pU] : void 0;
          if (void 0 !== nU) {
            var bU;
            const UU = hU(AU[nU], KU),
              EU = null === UU ? void 0 : (null !== (bU = aU.messages) && void 0 !== bU ? bU : []).find((aU => {
                var EU;
                const XU = void 0 === aU.line || null === (EU = /\bapi\.(\w+)/.exec(aU.line)) || void 0 === EU ? void 0 : EU[1];
                return (0, cU.i)(aU.where) === MU && !aU.text.includes("\u2026") && HU(aU.text) === HU(UU) && (void 0 === XU || XU === pU)
              }));
            var CU;
            if (void 0 !== EU) return {
              where: EU.where,
              line: null !== (CU = EU.line) && void 0 !== CU ? CU : null,
              text: EU.text
            };
            continue
          }
          if (!dU.has(pU)) continue;
          const fU = AU.flatMap((UU => {
              const pU = hU(UU, KU);
              return null === pU ? [] : [pU]
            })),
            WU = 0 === fU.length ? void 0 : (null !== (VU = aU.calls) && void 0 !== VU ? VU : []).find((UU => UU.name === pU && (0, cU.i)(UU.where) === MU && UU.strings.join("\n") === fU.join("\n") && (void 0 === UU.line || vU(AU[0], UU.line, MU, aU)) && (DU || void 0 === UU.line || TU(AU, UU.line, KU, !0))));
          var rU;
          if (void 0 !== WU) return {
            where: WU.where,
            line: null !== (rU = WU.line) && void 0 !== rU ? rU : null,
            text: WU.strings.join(", ")
          }
        }
        return null
      }
      const nU = /^\s*api\.\w+\s*\(/,
        MU = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function KU(UU, pU, aU) {
        if (null === UU || UU.length > EU.x) return null;
        const cU = UU.split("\n"),
          XU = [],
          dU = [];
        let HU = "";
        for (const EU of cU) {
          const UU = VU(EU) && !CU(HU) ? AU(EU, pU, aU) : null;
          null !== UU && rU(EU, UU, aU) ? XU.push({
            line: EU.trim(),
            done: UU
          }) : dU.push(EU), "" === EU.trim() || /^\s*\/\//.test(EU) || (HU = EU)
        }
        const sU = dU.join("\n").trim(),
          hU = sU.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          DU = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(hU);
        return 0 !== XU.length && DU ? {
          code: sU,
          leftOut: XU
        } : null
      }

      function VU(UU) {
        const pU = nU.exec(UU);
        if (null === pU) return !1;
        const aU = bU(UU, pU[0].length);
        return null !== aU && /^\s*;?\s*(?:\/\/.*)?$/.test(UU.slice(aU + 1))
      }

      function bU(UU, pU) {
        let aU = 0,
          EU = null;
        for (let cU = pU; cU < UU.length; cU++) {
          const pU = UU[cU];
          if (null !== EU) "\\" === pU ? cU++ : pU === EU && (EU = null);
          else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
          else if ("([{".includes(pU)) aU++;
          else if (")]}".includes(pU)) {
            if (0 === aU) return cU;
            aU--
          }
        }
        return null
      }

      function CU(UU) {
        const pU = UU.replace(/\/\/.*$/, "").trim();
        return MU.test(pU) && !/[{;]$/.test(pU)
      }

      function rU(UU, pU, aU) {
        var EU, cU;
        if (!dU.has(null !== (EU = NU(UU)) && void 0 !== EU ? EU : "") || null === pU.line) return !0;
        const XU = DU(UU),
          HU = jU(null !== (cU = null === aU || void 0 === aU ? void 0 : aU.constants) && void 0 !== cU ? cU : []);
        return null !== XU && TU(XU, pU.line, HU)
      }

      function TU(UU, pU, aU) {
        var EU, cU;
        let XU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const dU = DU(pU);
        if (null === dU) return !1;
        const HU = null !== (EU = fU[null !== (cU = NU(pU)) && void 0 !== cU ? cU : ""]) && void 0 !== EU ? EU : [],
          sU = UU => {
            var pU;
            return null !== (pU = hU(UU, aU)) && void 0 !== pU ? pU : UU.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let DU = 1; DU < Math.max(UU.length, dU.length); DU++) {
          var vU, AU;
          const pU = null !== (vU = UU[DU]) && void 0 !== vU ? vU : HU[DU],
            EU = null !== (AU = dU[DU]) && void 0 !== AU ? AU : HU[DU];
          if (void 0 === pU || void 0 === EU) return !1;
          if ((!XU || null === hU(pU, aU)) && sU(pU) !== sU(EU)) return !1
        }
        return !0
      }
      const fU = {
          giveItem: [void 0, void 0, "1"]
        },
        WU = {
          giveItem: 1,
          applyEffect: 1
        },
        qU = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        lU = /`([^`\n]+)`/g,
        RU = 1e3;

      function FU(UU, pU) {
        if (null === pU || void 0 === pU || UU.length > RU || !UU.includes("api.")) return null;
        const aU = new Set([...UU.matchAll(cU.h)].map((UU => {
          let [pU] = UU;
          return pU
        })));
        if (aU.size > 1 || 0 === aU.size && !qU.test(UU)) return null;
        const EU = 1 === aU.size ? [...aU][0] : "onPlayerJoin",
          XU = jU(pU.constants);
        for (const [, DU] of UU.matchAll(lU))
          for (const UU of DU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var dU;
            const aU = UU[1],
              vU = Object.hasOwn(WU, aU) ? WU[aU] : void 0,
              AU = void 0 === vU ? null : sU(DU, UU.index + UU[0].length),
              nU = null === AU || void 0 === vU ? null : hU(AU[vU], XU);
            if (null === nU) continue;
            const MU = (null !== (dU = pU.calls) && void 0 !== dU ? dU : []).find((UU => {
              var pU;
              return UU.name === aU && (0, cU.i)(UU.where) === EU && (null === (pU = UU.strings[0]) || void 0 === pU ? void 0 : pU.trim().toLowerCase()) === nU.trim().toLowerCase()
            }));
            var HU;
            if (void 0 !== MU) return {
              where: MU.where,
              line: null !== (HU = MU.line) && void 0 !== HU ? HU : null,
              text: MU.strings[0]
            }
          }
        return null
      }
      const PU = 4,
        IU = 2,
        ZU = 50;

      function xU(UU) {
        var pU, aU;
        if (null === UU || void 0 === UU) return null;
        const EU = (null !== (pU = UU.calls) && void 0 !== pU ? pU : []).flatMap((UU => {
            let {
              name: pU,
              strings: aU,
              where: EU
            } = UU;
            return "onPlayerJoin" !== (0, cU.i)(EU) || void 0 === aU[0] ? [] : "giveItem" === pU ? [aU[0]] : "applyEffect" === pU ? [`the ${aU[0]} effect`] : []
          })),
          XU = (null !== (aU = UU.messages) && void 0 !== aU ? aU : []).filter((UU => {
            let {
              where: pU
            } = UU;
            return "onPlayerJoin" === (0, cU.i)(pU)
          })).slice(0, IU).map((UU => {
            let {
              text: pU
            } = UU;
            return JSON.stringify(pU.length > ZU ? `${pU.slice(0,ZU-1).trimEnd()}\u2026` : pU)
          })),
          dU = [...new Set(EU)].slice(0, PU),
          HU = [...0 === dU.length ? [] : [`gives ${zU(dU)}`], ...0 === XU.length ? [] : [`says ${zU(XU)}`]];
        return 0 === HU.length ? null : HU.join(", and ")
      }

      function zU(UU) {
        var pU;
        return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
      }
      const BU = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function uU(UU) {
        return new Set(UU.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((UU => "" === UU || BU.has(UU) ? [] : /^(?:minutes?|mins?)$/.test(UU) ? ["min"] : /^(?:seconds?|secs?)$/.test(UU) ? ["sec"] : [UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU])))
      }

      function YU(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const EU = uU(UU),
          cU = uU(pU);
        return EU.size >= 2 && EU.size >= aU * cU.size && [...EU].every((UU => cU.has(UU)))
      }

      function NU(UU) {
        var pU, aU;
        return void 0 === UU ? null : null !== (pU = null === (aU = /\bapi\.(\w+)/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
      }
      const LU = .7,
        GU = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        SU = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function iU(UU, pU, aU, dU, DU) {
        var vU, nU;
        if (null === UU || null === pU || null === DU || void 0 === DU || UU.length > EU.x) return null;
        const MU = (null !== (vU = DU.messages) && void 0 !== vU ? vU : []).filter((UU => !UU.text.includes("\u2026"))),
          KU = jU(DU.constants),
          VU = [];
        for (const EU of UU.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const pU = EU[1],
            aU = Object.hasOwn(XU, pU) ? XU[pU] : void 0,
            cU = void 0 === aU ? null : sU(UU, EU.index + EU[0].length),
            dU = null === cU || void 0 === aU ? null : hU(cU[aU], KU);
          null !== dU && VU.push({
            name: pU,
            text: dU
          })
        }
        if (/\breplace\b/i.test(pU)) {
          var bU, CU, rU;
          const UU = null === (bU = /`([^`\n]+)`/.exec(pU)) || void 0 === bU || null === (CU = bU[1]) || void 0 === CU ? void 0 : CU.replace(/\s+/g, " ").trim(),
            aU = void 0 === UU ? void 0 : MU.find((pU => void 0 !== pU.line && pU.line.replace(/\s+/g, " ").trim() === UU));
          return void 0 !== aU && 1 === VU.length && NU(aU.line) === VU[0].name && YU(VU[0].text, aU.text, LU) && HU(VU[0].text) !== HU(aU.text) ? {
            kind: "sameWords",
            where: aU.where,
            line: null !== (rU = aU.line) && void 0 !== rU ? rU : null,
            text: aU.text
          } : null
        }
        const TU = new Set(DU.callbacks.map((UU => {
            let {
              name: pU
            } = UU;
            return pU
          }))),
          fU = new Set([...pU.matchAll(cU.h)].map((UU => {
            let [pU] = UU;
            return pU
          })).filter((UU => TU.has(UU))));
        if (1 !== fU.size) return null;
        const WU = [...fU][0],
          qU = MU.filter((UU => (0, cU.i)(UU.where) === WU));
        for (const {
            name: EU,
            text: cU
          }
          of VU) {
          const UU = qU.find((UU => NU(UU.line) === EU && YU(cU, UU.text) && HU(cU) !== HU(UU.text)));
          var lU;
          if (void 0 !== UU) return {
            kind: "sameWords",
            where: UU.where,
            line: null !== (lU = UU.line) && void 0 !== lU ? lU : null,
            text: UU.text
          }
        }
        const RU = qU.find((UU => void 0 !== UU.line && /\bapi\.sendMessage\b/.test(UU.line))),
          FU = GU.test(`${null!==aU&&void 0!==aU?aU:""}\n${dU}`);
        var PU;
        if ("onPlayerJoin" === WU && void 0 !== RU && FU && VU.some((UU => {
            let {
              name: pU
            } = UU;
            return "sendMessage" === pU
          }))) return {
          kind: "secondMessage",
          where: RU.where,
          line: null !== (PU = RU.line) && void 0 !== PU ? PU : null,
          text: RU.text
        };
        const IU = (null !== (nU = DU.calls) && void 0 !== nU ? nU : []).filter((UU => "giveItem" === UU.name && (0, cU.i)(UU.where) === WU && void 0 !== UU.strings[0]));
        return SU.test(null !== aU && void 0 !== aU ? aU : "") && UU.split("\n").some((UU => /\bapi\.giveItem\s*\(/.test(UU) && null !== AU(UU, pU, DU, !0))) && IU.length > 0 ? {
          kind: "gives",
          where: WU,
          items: [...new Set(IU.map((UU => UU.strings[0])))]
        } : null
      }

      function jU(UU) {
        return new Map(UU.flatMap((UU => {
          var pU;
          let {
            name: aU,
            value: EU
          } = UU;
          const cU = null === (pU = /^(["'`])(.*)\1$/.exec(EU)) || void 0 === pU ? void 0 : pU[2];
          return void 0 === cU ? [] : [
            [aU, cU]
          ]
        })))
      }
    },
    10390: (UU, pU, aU) => {
      aU.d(pU, {
        e: () => cU,
        h: () => EU,
        i: () => XU,
        k: () => dU,
        l: () => HU
      });
      const EU = /\b(?:on[A-Z]\w*|tick)\b/g,
        cU = /tick|loop|update/i;

      function XU(UU) {
        return UU.split(" > ")[0].trim()
      }

      function dU(UU) {
        return UU.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((UU => UU.split(">").map((UU => UU.trim()))))
      }

      function HU(UU) {
        var pU;
        const aU = UU.trim(),
          EU = null === (pU = /^\((.*)\)$/.exec(aU)) || void 0 === pU ? void 0 : pU[1];
        if (void 0 === EU) return aU;
        let cU = 0;
        for (const XU of EU)
          if (cU += "(" === XU ? 1 : ")" === XU ? -1 : 0, cU < 0) return aU;
        return EU.trim()
      }
    },
    10379: (UU, pU, aU) => {
      aU.d(pU, {
        e: () => xU,
        i: () => zU
      });
      var EU = aU(10346),
        cU = aU(8745);
      const XU = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        dU = /(<=|>=|<|>)\s*$/,
        HU = /^\s*(<=|>=|<|>)(?![<>=])/,
        sU = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        hU = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        DU = 50,
        vU = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function AU(UU) {
        return XU.test(UU.split(".").pop())
      }

      function nU(UU, pU, aU) {
        let EU = 0,
          cU = pU;
        for (; cU >= 0 && cU < UU.length; cU += aU) {
          const pU = UU[cU],
            XU = 1 === aU ? ")]}" : "([{";
          if ((1 === aU ? "([{" : ")]}").includes(pU)) EU++;
          else if (XU.includes(pU)) {
            if (0 === EU) break;
            EU--
          } else if (0 === EU) {
            const EU = 1 === aU ? UU.slice(cU, cU + 2) : UU.slice(cU - 1, cU + 1),
              XU = ">" === pU && "=" === UU[cU - 1];
            if ("&&" === EU || "||" === EU || "?:,;".includes(pU) || "=" === pU && "<=" !== EU && ">=" !== EU || XU) break;
            if ("!" === pU && -1 === aU && "=" !== UU[cU + 1]) return null
          }
        }
        const XU = (1 === aU ? UU.slice(pU, cU) : UU.slice(cU + 1, pU + 1)).trim();
        return "" === XU || XU.includes("\u2026") || 0 !== EU ? null : XU
      }
      const MU = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        KU = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        VU = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        bU = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function CU(UU) {
        return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function rU(UU) {
        const pU = CU(UU);
        return /^(?:cost|price)$/.test(pU.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(pU[0]) || /^(?:needed|required)$/.test(pU.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const TU = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;

      function fU(UU, pU, aU) {
        const XU = `${(0,EU.j)(UU)}(?![\\w$])`,
          DU = UU => (0, cU.e)(UU, new RegExp(XU), cU.n).length > 0;
        for (const EU of (0, cU.e)(pU, new RegExp(XU, "g"), cU.n)) {
          const XU = pU.slice(0, EU.index),
            MU = pU.slice(EU.index + UU.length),
            KU = (0, cU.e)(XU, dU, (0, cU.l)("<>=!"))[0];
          if (void 0 !== KU && sU.test(MU)) {
            const EU = KU[1],
              cU = nU(pU, XU.length - KU[0].length - 1, -1);
            if (null !== cU && !DU(cU)) {
              const pU = EU.startsWith(">") && AU(UU) && vU.test(cU);
              return RU(UU, `${cU} ${EU} ${UU}`, EU.startsWith("<"), pU, cU, aU, TU.test(MU))
            }
          }
          const VU = HU.exec(MU);
          if (null !== VU && hU.test(XU)) {
            const cU = VU[1],
              XU = nU(pU, EU.index + UU.length + VU[0].length, 1);
            if (null !== XU && !DU(XU)) return RU(UU, `${UU} ${cU} ${XU}`, cU.startsWith(">"), !1, XU, aU, TU.test(MU))
          }
        }
        return null
      }
      const WU = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        qU = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function lU(UU) {
        const pU = CU(UU);
        return pU.includes("void") || pU.includes("height") || "y" === pU.at(-1) && pU.some((UU => qU.test(UU)))
      }

      function RU(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          dU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (pU.length > DU) return null;
        if (EU) return {
          hint: `a bigger ${UU} makes \`${pU}\` true later, so it lasts longer`,
          ...MU
        };
        const HU = `a bigger ${UU} makes \`${pU}\` true ${aU?"more":"less"} often`,
          sU = FU(UU, cU, XU, aU !== dU);
        var hU;
        return null === sU ? aU && null !== cU && bU.test(cU) ? {
          hint: HU,
          ...VU
        } : {
          hint: HU,
          ...null !== (hU = rU(UU)) && void 0 !== hU ? hU : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${HU}: ${sU.bigger}${sU.example}`,
          bigger: sU.bigger,
          smaller: sU.smaller
        }
      }

      function FU(UU, pU, aU, EU) {
        var cU, XU;
        if (null === pU || !lU(UU) || !WU.test(pU)) return null;
        const [dU, HU] = EU ? ["sooner", "later"] : ["later", "sooner"], sU = null !== aU && /^-?\d+(?:\.\d+)?$/.test(aU.trim()) ? Number(aU) : null, hU = null !== (cU = null === aU || void 0 === aU || null === (XU = aU.trim().split(".")[1]) || void 0 === XU ? void 0 : XU.length) && void 0 !== cU ? cU : 0, DU = UU => Number(((null !== sU && void 0 !== sU ? sU : 0) + UU).toFixed(hU));
        return {
          bigger: `higher = players are caught ${dU}`,
          smaller: `lower = players are caught ${HU}`,
          example: null === sU ? "" : ` (${DU(3)} ${dU} than ${sU}, ${DU(-3)} ${HU})`
        }
      }

      function PU(UU, pU) {
        const aU = new RegExp(`^\\s*${(0,EU.j)(UU)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
        return [...pU.matchAll(/\bsetTimeout\s*\(/g)].some((UU => {
          const EU = IU(pU, UU.index + UU[0].length);
          return null !== EU && aU.test(EU)
        }))
      }

      function IU(UU, pU) {
        let aU = 0,
          EU = null,
          cU = -1;
        for (let XU = pU; XU < UU.length; XU++) {
          const pU = UU[XU];
          if (null !== EU) "\\" === pU ? XU++ : pU === EU && (EU = null);
          else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
          else if ("([{".includes(pU)) aU++;
          else if (")]}".includes(pU)) {
            if (0 === aU) return -1 === cU ? null : UU.slice(cU + 1, XU);
            aU--
          } else "," === pU && 0 === aU && (cU = XU)
        }
        return null
      }

      function ZU(UU, pU) {
        const aU = (0, EU.j)(UU);
        if (PU(UU, pU)) return {
          hint: `a bigger ${UU} makes the wait before it runs longer`,
          ...KU
        };
        const cU = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${aU}(?![\\w$])(?!\\s*[/-])`);
        return AU(UU) && cU.test(pU) ? {
          hint: `a bigger ${UU} makes it last longer`,
          ...MU
        } : null
      }

      function xU(UU, pU) {
        var aU;
        return null !== (aU = fU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== aU ? aU : ZU(UU, pU)
      }

      function zU(UU, pU) {
        var aU, EU;
        return null !== (aU = null === (EU = xU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === EU ? void 0 : EU.hint) && void 0 !== aU ? aU : null
      }
    },
    10370: (UU, pU, aU) => {
        aU.d(pU, {
          A: () => OU,
          C: () => YU,
          G: () => KU,
          J: () => VU,
          K: () => tU,
          O: () => CU,
          e: () => MU,
          i: () => DU,
          l: () => jU,
          n: () => LU,
          o: () => sU,
          s: () => ZU,
          v: () => zU,
          y: () => WU
        });
        var EU = aU(10379),
          cU = aU(10386),
          XU = aU(10399);
        const dU = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          HU = /[\u0000-\u001f\u007f-\u009f]/g;

        function sU(UU, pU) {
          const aU = UU.replace(dU, "").replace(HU, " ").replace(/\s+/g, " ").trim();
          return aU.length > pU ? `${hU(aU,pU-1).trimEnd()}\u2026` : aU
        }

        function hU(UU, pU) {
          const aU = UU.charCodeAt(pU - 1);
          return UU.slice(0, aU >= 55296 && aU <= 56319 ? pU - 1 : pU)
        }

        function DU(UU, pU) {
          return UU.length <= pU ? UU : `${hU(UU,Math.max(0,pU-1))}\u2026`
        }
        const vU = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          AU = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          nU = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function MU(UU) {
          var pU, aU, EU, cU;
          const XU = sU(UU, 1 / 0);
          if ("" === XU) return "empty";
          const dU = null !== (pU = null === (aU = XU.match(vU)) || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0,
            HU = null !== (EU = null === (cU = XU.match(nU)) || void 0 === cU ? void 0 : cU.length) && void 0 !== EU ? EU : 0;
          return dU > 0 && (AU.test(XU) ? dU >= HU : dU >= 2 && dU > HU) ? "updateNotes" : "description"
        }

        function KU(UU) {
          return `game-text-${UU}`
        }

        function VU() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const bU = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function CU(UU, pU) {
          let aU = pU;
          for (let EU = ""; aU !== EU;) EU = aU, aU = aU.replace(bU, "");
          return `<${UU}>\n${aU}\n</${UU}>`
        }
        const rU = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          TU = .15,
          fU = 100,
          WU = "Messages my game sends";

        function qU(UU) {
          return UU.map((UU => {
                let {
                  text: pU,
                  where: aU,
                  line: EU
                } = UU;
                return void 0 === EU ? `- ${aU}: ${JSON.stringify(DU(pU,fU))}` : `- ${aU}, current line ${cU=EU,cU.includes("`")?`\`\` ${cU} \`\``: `\`${cU}\``
              }
              `;var cU}))}const lU=/[<>*/%+]|-\s*[\w(]|[!=]==?/,RU=.2;function FU(UU){return UU>=1e3?Math.round(UU/100)/10+"k":String(UU)}function PU(UU,pU){return UU.length>pU?`
              $ {
                hU(UU, pU - 2)
              }
              \u2026.
              `:UU}function IU(UU,pU,aU){const EU=[];let cU=0;for(const[XU,dU]of UU.entries()){const HU=UU.length-XU-1,sU=HU>0?aU(HU).length+1:0;if(cU+dU.length+1+sU>pU){const cU=UU.length-XU;return 0===EU.length&&aU(cU).length>pU?[]:[...EU,aU(cU)]}EU.push(dU),cU+=dU.length+1}return EU}const ZU=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),xU=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],zU=Object.fromEntries(xU.map((UU=>{let{callback:pU,params:aU}=UU;return[pU,aU]}))),BU=2;function uU(UU,pU){const aU=[];for(const EU of(null!==pU&&void 0!==pU?pU:[]).slice(0,BU)){if(null===EU)break;aU.push(EU)}return 0===aU.length?UU:`
              $ {
                UU
              }($ {
                aU.join(", ")
              })`}function YU(UU,pU){let aU=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const EU=new Map(UU.callbacks.map((UU=>{let{name:pU,params:aU}=UU;return[pU,aU]}))),cU=[...pU,...EU.keys()].join(" "),XU=xU.filter((UU=>{let{callback:pU,pattern:XU,isOnlyDefined:dU}=UU;return(!aU||"tick"!==pU)&&(EU.has(pU)||!0!==dU&&(void 0===XU||XU.test(cU)))})),dU=LU(UU),HU=XU.map((UU=>{let{callback:pU,action:aU,params:cU}=UU;const XU=EU.has(pU),HU=EU.get(pU),sU=uU(pU,XU?HU:cU),hU=XU&&0===(null===HU||void 0===HU?void 0:HU.length)&&cU.length>0?`, add its parameter$ {
                1 === cU.length ? "" : "s"
              }
              $ {
                cU.join(", ")
              }
              `:"";return`
              $ {
                sU
              }($ {
                  aU
                }
                $ {
                  XU || dU ? "" : ", not in my code yet"
                }
                $ {
                  hU
                })`})),sU=aU?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                HU.join(", ")
              }.$ {
                sU
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const NU=/past \d+k characters|don'
              t parse / ;

              function LU(UU) {
                return UU.omitted.some((UU => NU.test(UU)))
              }
              const GU = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), SU = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, iU = /snapshot|balance|heartbeat|periodic|autosave/i;

              function jU(UU, pU, aU) {
                var EU;
                const cU = (null !== (EU = null === aU || void 0 === aU ? void 0 : aU.events) && void 0 !== EU ? EU : []).filter((pU => pU.isLiteralType && pU.eventType.toLowerCase() === UU.toLowerCase()));
                return cU.length > 0 && cU.every((UU => {
                  let {
                    where: pU,
                    guard: aU
                  } = UU;
                  const EU = pU.split(" > ")[0];
                  return GU.has(EU) || "tick" === pU && (null === aU || SU.test(aU))
                })) ? "timed" : iU.test(UU) || iU.test(pU) ? "named" : null
              }

              function eU(UU) {
                return `fires when: ${UU.where}${null===UU.guard?"":` if ${UU.guard}`}`
              }

              function QU(UU) {
                const pU = UU.map(eU),
                  aU = [...new Set(UU.flatMap((UU => null === UU.numberExpression ? [] : [UU.numberExpression])))],
                  EU = [...new Set(UU.flatMap((UU => null === UU.valueExpression ? [] : [UU.valueExpression])))];
                return [...pU, ...EU.length > 0 ? [`value = ${EU.join(" or ")}`] : [], ...aU.length > 0 ? [`number = ${aU.join(" or ")}`] : [], ...UU.some((UU => !UU.hasPosition)) ? [] : ["with a position"]].join("; ")
              }

              function tU(UU, pU, aU) {
                var EU;
                let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pU.length;
                const XU = UU => Math.floor(aU * rU[UU]),
                  dU = [],
                  HU = UU.sources.map((UU => `${UU.name} (${FU(UU.chars)} characters)`)),
                  sU = `Code: ${FU(UU.totalChars)} characters, ${UU.codeBlockCount} code block${1===UU.codeBlockCount?"":"s"}, ${UU.style}. Largest: ${HU.join(", ")}.`;
                dU.push(PU(sU, XU("sources")));
                const hU = new Map;
                for (const DU of UU.events) {
                  var vU;
                  const UU = DU.isLiteralType ? DU.eventType : `(${DU.eventType})`;
                  hU.set(UU, [...null !== (vU = hU.get(UU)) && void 0 !== vU ? vU : [], DU])
                }
                const AU = new Map([...hU].map((UU => {
                    let [pU, aU] = UU;
                    return [pU.toLowerCase(), {
                      eventType: pU,
                      events: aU
                    }]
                  }))),
                  nU = new Set;
                let MU = !1;
                const KU = UU => {
                    const pU = hU.has(UU) ? {
                      eventType: UU,
                      events: hU.get(UU)
                    } : AU.get(UU.toLowerCase());
                    return void 0 === pU ? MU = !0 : nU.add(pU.eventType), pU
                  },
                  VU = pU.slice(0, cU).map((UU => {
                    let {
                      eventType: pU
                    } = UU;
                    const aU = KU(pU);
                    return void 0 === aU ? `- ${pU}: not in the current code` : `- ${pU}: ${QU(aU.events)}`
                  }));
                for (const {
                    eventType: DU
                  }
                  of pU.slice(cU)) KU(DU);
                VU.length > 0 && dU.push("Events in my data, and where my code sends them:", ...IU(VU, XU("events"), (UU => `- and ${UU} more`)));
                const bU = [...hU.keys()].filter((UU => !nU.has(UU) && (!MU || hU.get(UU).some((UU => UU.isLiteralType)))));
                if (bU.length > 0) {
                  const UU = `Events my code already sends that my data doesn't show yet, so they are built already: ${bU.join(", ")}.`;
                  dU.push(PU(UU, XU("codeOnlyEvents")))
                }
                if (UU.analyticsHelpers.length > 0 && dU.push(`My code sends events through its own function${1===UU.analyticsHelpers.length?"":"s"} ${UU.analyticsHelpers.join(", ")}.`), dU.push(UU.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), UU.callbacks.length > 0) {
                  const pU = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${UU.callbacks.map((UU=>{const pU=[ZU.get(UU.name),UU.chars>0?`${FU(UU.chars)} characters`:void 0].filter((UU=>void 0!==UU)),aU=uU(UU.name,UU.params);return pU.length>0?`${aU} (${pU.join(", ")})`:aU})).join(", ")}.`;
                  dU.push(PU(pU, XU("callbacks")))
                } else dU.push("My code defines no game callbacks.");
                const CU = null !== (EU = UU.messages) && void 0 !== EU ? EU : [];
                let lU = XU("playerText");
                if (CU.length > 0) {
                  const UU = [`${WU} players, with where and its current line if known:`, ...IU(qU(CU), Math.floor(aU * TU), (UU => `- and ${UU} more`))];
                  dU.push(...UU), lU -= UU.join("\n").length + 1
                }
                const xU = CU.map((UU => {
                    let {
                      text: pU
                    } = UU;
                    return pU.toLowerCase()
                  })),
                  zU = UU.playerText.filter((UU => {
                    const pU = UU.toLowerCase().trim();
                    return !xU.some((UU => UU.includes(pU)))
                  })).map((UU => `- ${JSON.stringify(DU(UU,fU))}`)),
                  BU = CU.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                zU.length > 0 && lU > BU.length && dU.push(BU, ...IU(zU, lU, (UU => `- and ${UU} more`)));
                const YU = 0 === UU.omitted.length ? null : PU(`Left out of this summary of my code: ${UU.omitted.join("; ")}.`, XU("notes")),
                  NU = aU - dU.join("\n").length - 1 - (null === YU ? 0 : YU.length + 1);
                return dU.push(...JU(UU.constants, Math.max(XU("constants"), Math.min(NU, Math.floor(aU * RU))), XU("constants"))), null !== YU && dU.push(YU), dU
              }

              function JU(UU, pU) {
                let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
                const cU = UU.map((UU => {
                    let {
                      name: pU,
                      value: aU,
                      declaredWith: EU
                    } = UU;
                    const cU = (0, XU.k)(pU);
                    return null !== cU ? `${cU.object} { ${cU.key}: ${aU} }` : `${void 0===EU?"":`${EU} `}${pU} = ${aU}`
                  })),
                  dU = UU.map((UU => void 0 === UU.usedIn ? null : (0, EU.i)(UU.name, UU.usedIn, UU.value))),
                  HU = pU => null !== dU[pU] ? 2 : Number(lU.test(UU[pU].usedIn)),
                  sU = UU.map(((UU, pU) => ({
                    index: pU,
                    usedIn: UU.usedIn
                  }))).filter((UU => {
                    let {
                      usedIn: pU
                    } = UU;
                    return void 0 !== pU
                  })).sort(((UU, pU) => HU(UU.index) - HU(pU.index) || pU.index - UU.index)),
                  hU = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                for (let EU = 0; EU < sU.length; EU++) {
                  const aU = new Set(sU.slice(0, EU).map((UU => {
                      let {
                        index: pU
                      } = UU;
                      return pU
                    }))),
                    XU = UU.map(((UU, pU) => {
                      if (void 0 === UU.usedIn || aU.has(pU)) return `- ${cU[pU]}`;
                      const EU = dU[pU];
                      return null === EU ? `- ${cU[pU]}, used in: ${UU.usedIn}` : `- ${cU[pU]}, used in: ${UU.usedIn.replace(/;$/,"")}. So ${EU}`
                    }));
                  if ([hU, ...XU].join("\n").length <= pU) return [hU, ...XU]
                }
                const DU = IU(cU, Math.min(pU, aU) - 40, (UU => `and ${UU} more`));
                return 0 === DU.length ? [] : [`Constants my code is tuned by: ${kU(DU).join("; ")}.`]
              }
              const yU = /^(.+?) \{ (.*) \}$/;

              function kU(UU) {
                const pU = [];
                let aU = null;
                for (const cU of UU) {
                  var EU;
                  const UU = yU.exec(cU);
                  null === UU || (null === (EU = aU) || void 0 === EU ? void 0 : EU.object) !== UU[1] ? (aU = null === UU ? null : {
                    object: UU[1],
                    properties: [UU[2]]
                  }, pU.push(cU)) : (aU.properties.push(UU[2]), pU[pU.length - 1] = `${aU.object} { ${aU.properties.join(", ")} }`)
                }
                return pU
              }
              const oU = 8, gU = 4, mU = 4, wU = 60;

              function OU(UU, pU) {
                var aU, EU, XU;
                const dU = [],
                  HU = pU.slice(0, oU).map((UU => {
                    let {
                      eventType: pU,
                      values: aU
                    } = UU;
                    const EU = (null !== aU && void 0 !== aU ? aU : []).filter((UU => "" !== UU)),
                      cU = EU.slice(0, gU).join(", ");
                    return 0 === EU.length ? pU : `${pU} (${cU}${EU.length>gU?", \u2026":""})`
                  })),
                  sU = new Set(pU.map((UU => {
                    let {
                      eventType: pU
                    } = UU;
                    return pU.toLowerCase()
                  }))),
                  hU = (null !== (aU = null === UU || void 0 === UU ? void 0 : UU.events) && void 0 !== aU ? aU : []).filter((UU => UU.isLiteralType && !sU.has(UU.eventType.toLowerCase()))).map((UU => UU.eventType)),
                  vU = [...HU, ...new Set(hU)].slice(0, oU + 2);
                vU.length > 0 && dU.push(`- Logs these custom events: ${vU.join(", ")}.`);
                const AU = (0, cU.G)(UU);
                if (null !== AU && dU.push(`- When a player joins (onPlayerJoin), my code already ${AU}.`), null !== UU && 0 === (null !== (EU = null === (XU = UU.messages) || void 0 === XU ? void 0 : XU.length) && void 0 !== EU ? EU : 0)) {
                  const pU = UU.playerText.slice(0, mU).map((UU => JSON.stringify(DU(UU, wU))));
                  pU.length > 0 && dU.push(`- Already shows players messages like ${pU.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return dU
              }
            }, 10399: (UU, pU, aU) => {
              aU.d(pU, {
                C: () => AU,
                F: () => hU,
                c: () => sU,
                d: () => WU,
                g: () => VU,
                k: () => HU,
                m: () => cU,
                q: () => dU,
                u: () => nU,
                y: () => DU
              });
              const EU = [{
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
                cU = new Set(EU.map((UU => {
                  let {
                    call: pU
                  } = UU;
                  return /^api\.(\w+)/.exec(pU)[1]
                }))),
                XU = "Game API calls";

              function dU() {
                return [`${XU}, the only ones your code may use (playerId: the player, as my callback names it):`, ...EU.map((UU => {
                  let {
                    call: pU,
                    does: aU
                  } = UU;
                  return `- \`${pU}\`: ${aU}`
                }))]
              }

              function HU(UU) {
                const pU = UU.lastIndexOf(".");
                return -1 === pU ? null : {
                  object: UU.slice(0, pU),
                  key: UU.slice(pU + 1)
                }
              }

              function sU(UU) {
                const pU = new Map;
                for (const {
                    name: XU
                  }
                  of UU) {
                  var aU, EU, cU;
                  const UU = null !== (aU = null === (EU = HU(XU)) || void 0 === EU ? void 0 : EU.key) && void 0 !== aU ? aU : XU;
                  pU.set(UU, (null !== (cU = pU.get(UU)) && void 0 !== cU ? cU : 0) + 1)
                }
                return pU
              }

              function hU(UU, pU) {
                var aU;
                const EU = null === (aU = HU(UU)) || void 0 === aU ? void 0 : aU.key;
                return void 0 !== EU && 1 === pU.get(EU) ? EU : null
              }

              function DU(UU) {
                const pU = UU.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(pU) ? Number(pU.replace(/_/g, "")) : null
              }

              function vU(UU) {
                const {
                  name: pU,
                  value: aU,
                  declaredWith: EU,
                  isOwnLine: cU
                } = UU;
                if (void 0 === EU || !0 !== cU || aU.includes("\u2026") || /^["'`]/.test(aU)) return null;
                const XU = HU(pU);
                return null === XU ? `${EU} ${pU} = ${aU}` : `${XU.key}: ${aU},`
              }

              function AU(UU) {
                return null === UU || void 0 === UU ? null : new Map(UU.constants.flatMap((UU => {
                  const pU = vU(UU);
                  return null === pU ? [] : [
                    [UU.name, pU]
                  ]
                })))
              }

              function nU(UU) {
                const pU = vU(UU);
                if (null === pU) return null;
                const aU = HU(UU.name);
                return `current line \`${pU}\`${null===aU?"":` inside \`${aU.object}\``}`
              }
              const MU = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                KU = 200;

              function VU(UU) {
                const pU = UU.length > KU ? null : MU.exec(UU.trim());
                return null === pU ? null : {
                  path: pU[2],
                  value: pU[3].trim()
                }
              }
              const bU = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                CU = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                rU = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                TU = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                fU = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function WU(UU, pU, aU, EU) {
                var cU, XU, dU;
                let sU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const hU = UU.split("\n").filter((UU => "" !== UU.trim())),
                  DU = 1 === hU.length ? hU[0].trim() : "",
                  vU = DU.length > KU ? null : MU.exec(DU);
                if (null === vU) return {
                  code: UU,
                  where: pU
                };
                const [, AU, nU, VU] = vU, WU = HU(nU), lU = null !== (cU = null === WU || void 0 === WU ? void 0 : WU.key) && void 0 !== cU ? cU : nU, RU = `${lU}: ${VU.trim()},`, FU = null === pU || null === (XU = rU.exec(pU)) || void 0 === XU ? void 0 : XU[1];
                if (null !== WU && void 0 !== FU && !qU(FU, WU.object)) return {
                  code: UU,
                  where: pU
                };
                if (null !== pU && (null === (dU = bU.exec(pU)) || void 0 === dU ? void 0 : dU[1]) === lU) return {
                  code: RU,
                  where: pU
                };
                const PU = null === pU ? null : CU.exec(pU);
                if (null === WU && void 0 === AU && (null === PU || void 0 === PU ? void 0 : PU[2]) === nU) return {
                  code: `${PU[1]} ${nU} = ${VU.trim()}`,
                  where: pU
                };
                if (null === WU || !0 !== (null === aU || void 0 === aU ? void 0 : aU.has(nU))) return {
                  code: UU,
                  where: pU
                };
                if (!(null === pU || /\breplace the line\b/i.test(pU) || [...pU.matchAll(fU)].some((UU => {
                    let [pU] = UU;
                    return qU(pU, WU.object)
                  })))) return {
                  code: UU,
                  where: pU
                };
                const IU = null === sU || void 0 === sU ? void 0 : sU.get(nU),
                  ZU = null === pU ? null : TU.exec(pU),
                  xU = void 0 !== IU && IU.startsWith(`${lU}:`) ? IU : null !== ZU && ZU[1] === nU ? `${lU}: ${ZU[2].trim()},` : null;
                return null !== xU ? {
                  code: RU,
                  where: `${EU("Replace the line")} \`${xU}\` ${EU("inside")} \`${WU.object}\``
                } : {
                  code: RU,
                  where: void 0 === FU ? `${EU("Replace the line starting")} \`${lU}:\` ${EU("inside")} \`${WU.object}\`` : pU
                }
              }

              function qU(UU, pU) {
                return UU === pU || pU.startsWith(`${UU}.`)
              }
            }, 10346: (UU, pU, aU) => {
              aU.d(pU, {
                C: () => WU,
                D: () => VU,
                E: () => rU,
                I: () => fU,
                J: () => CU,
                K: () => vU,
                N: () => hU,
                P: () => nU,
                e: () => MU,
                g: () => HU,
                j: () => dU,
                n: () => KU,
                o: () => AU,
                r: () => DU,
                v: () => XU,
                x: () => cU,
                z: () => TU
              });
              var EU = aU(8745);
              const cU = 2e3,
                XU = 2e4;

              function dU(UU) {
                return UU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function HU(UU) {
                return UU.replace(/\$/g, "\\$")
              }
              const sU = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function hU(UU, pU) {
                sU.lastIndex = pU;
                const aU = sU.exec(UU);
                return aU.index + aU[0].length
              }

              function DU(UU) {
                return (0, EU.z)(UU, /\s+/g, (0, EU.v)(".!?")).flatMap((UU => UU.split("\n")))
              }

              function vU(UU, pU) {
                let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
                const EU = [...UU.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((UU => UU.index)),
                  cU = EU.filter((UU => UU < pU)),
                  XU = EU.find((UU => UU >= aU));
                return [0 === cU.length ? 0 : cU.at(-1) + 1, void 0 === XU ? UU.length : XU + 1]
              }

              function AU(UU, pU) {
                const aU = UU.charCodeAt(pU - 1);
                return UU.slice(0, pU > 0 && pU < UU.length && aU >= 55296 && aU <= 56319 ? pU - 1 : pU)
              }

              function nU(UU, pU) {
                return `${pU}${UU.replace(/\\/g,"\\\\").split(pU).join(`\\${pU}`)}${pU}`
              }

              function MU(UU) {
                return UU.charAt(0).toUpperCase() + UU.slice(1)
              }

              function KU(UU) {
                return Math.round(UU).toLocaleString("en-US")
              }

              function VU(UU) {
                return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
              }
              const bU = 3;

              function CU(UU, pU) {
                return VU(UU).filter((UU => UU.length >= bU && !/\d/.test(UU))).map((UU => `${UU} ${pU}`))
              }

              function rU(UU) {
                return UU.split(/[\s:_]+/).filter((UU => "" !== UU)).map(dU).join("[`:_\\s]+")
              }

              function TU(UU) {
                return VU(UU.split(".").pop())
              }

              function fU(UU) {
                return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function WU(UU) {
                let pU = null;
                return () => {
                  const aU = pU ??= UU();
                  return aU.catch((() => {
                    pU === aU && (pU = null)
                  })), aU
                }
              }
            }
          };
          Object.freeze(modules);
          for (const UU in modules) Object.freeze(modules[UU]);