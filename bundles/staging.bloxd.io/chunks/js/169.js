export const id = 169;
export const ids = [169];
export const modules = {
    10367: (KK, wK, iK) => {
      iK.d(wK, {
        d: () => dK,
        f: () => QK,
        i: () => vK,
        m: () => hK,
        n: () => ZK,
        o: () => cK,
        r: () => UK,
        t: () => rK,
        v: () => tK,
        x: () => DK
      });
      var pK = iK(10318),
        aK = iK(10370);
      const AK = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        XK = new Set(["giveItem", "applyEffect"]);

      function VK(KK) {
        return KK.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function rK(KK, wK) {
        const iK = [];
        let pK = 0,
          aK = null,
          AK = wK;
        for (let XK = wK; XK < KK.length; XK++) {
          const wK = KK[XK];
          if (null !== aK) "\\" === wK ? XK++ : wK === aK && (aK = null);
          else if ('"' === wK || "'" === wK || "`" === wK) aK = wK;
          else if ("([{".includes(wK)) pK++;
          else if (")]}".includes(wK)) {
            if (0 === pK) return iK.push(KK.slice(AK, XK).trim()), iK;
            pK--
          } else "," === wK && 0 === pK && (iK.push(KK.slice(AK, XK).trim()), AK = XK + 1)
        }
        return null
      }

      function QK(KK, wK) {
        var iK, pK, aK, AK;
        const XK = null !== (iK = null !== (pK = null === (aK = /^\[\s*(.*?)\s*\]$/.exec(null !== KK && void 0 !== KK ? KK : "")) || void 0 === aK ? void 0 : aK[1]) && void 0 !== pK ? pK : KK) && void 0 !== iK ? iK : "",
          VK = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(XK);
        return null !== VK ? VK[2] : null !== (AK = wK.get(XK)) && void 0 !== AK ? AK : null
      }

      function WK(KK) {
        const wK = /\bapi\.\w+\s*\(/.exec(KK);
        return null === wK ? null : rK(KK, wK.index + wK[0].length)
      }

      function UK(KK, wK, iK, pK) {
        var aK, AK;
        const XK = null === (aK = WK(wK)) || void 0 === aK ? void 0 : aK[0];
        if (void 0 === KK || void 0 === XK) return !1;
        if (KK.replace(/\s+/g, "") === XK.replace(/\s+/g, "")) return !0;
        const VK = null === (AK = pK.callbacks.find((KK => {
            let {
              name: wK
            } = KK;
            return wK === iK
          }))) || void 0 === AK ? void 0 : AK.params,
          rK = (null !== VK && void 0 !== VK ? VK : []).filter((KK => null !== KK && /player|id$|^p$/i.test(KK)));
        return void 0 !== VK && 1 === rK.length
      }

      function vK(KK, wK, iK) {
        let WK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === KK || null === wK || null === iK || void 0 === iK || KK.length > pK.t || /\breplace\b/i.test(wK)) return null;
        const vK = new Set(iK.callbacks.map((KK => {
            let {
              name: wK
            } = KK;
            return wK
          }))),
          sK = [...wK.matchAll(aK.g)].map((KK => {
            let [wK] = KK;
            return wK
          })).filter((KK => vK.has(KK)));
        if (1 !== new Set(sK).size) return null;
        const jK = sK[0],
          tK = xK(iK.constants);
        for (const pK of KK.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var RK;
          const wK = pK[1],
            vK = rK(KK, pK.index + pK[0].length);
          if (null === vK) continue;
          const sK = Object.hasOwn(AK, wK) ? AK[wK] : void 0;
          if (void 0 !== sK) {
            var cK;
            const KK = QK(vK[sK], tK),
              pK = null === KK ? void 0 : (null !== (cK = iK.messages) && void 0 !== cK ? cK : []).find((iK => {
                var pK;
                const AK = void 0 === iK.line || null === (pK = /\bapi\.(\w+)/.exec(iK.line)) || void 0 === pK ? void 0 : pK[1];
                return (0, aK.i)(iK.where) === jK && !iK.text.includes("\u2026") && VK(iK.text) === VK(KK) && (void 0 === AK || AK === wK)
              }));
            var PK;
            if (void 0 !== pK) return {
              where: pK.where,
              line: null !== (PK = pK.line) && void 0 !== PK ? PK : null,
              text: pK.text
            };
            continue
          }
          if (!XK.has(wK)) continue;
          const qK = vK.flatMap((KK => {
              const wK = QK(KK, tK);
              return null === wK ? [] : [wK]
            })),
            gK = 0 === qK.length ? void 0 : (null !== (RK = iK.calls) && void 0 !== RK ? RK : []).find((KK => KK.name === wK && (0, aK.i)(KK.where) === jK && KK.strings.join("\n") === qK.join("\n") && (void 0 === KK.line || UK(vK[0], KK.line, jK, iK)) && (WK || void 0 === KK.line || YK(vK, KK.line, tK, !0))));
          var uK;
          if (void 0 !== gK) return {
            where: gK.where,
            line: null !== (uK = gK.line) && void 0 !== uK ? uK : null,
            text: gK.strings.join(", ")
          }
        }
        return null
      }
      const sK = /^\s*api\.\w+\s*\(/,
        jK = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function tK(KK, wK, iK) {
        if (null === KK || KK.length > pK.t) return null;
        const aK = KK.split("\n"),
          AK = [],
          XK = [];
        let VK = "";
        for (const pK of aK) {
          const KK = RK(pK) && !PK(VK) ? vK(pK, wK, iK) : null;
          null !== KK && uK(pK, KK, iK) ? AK.push({
            line: pK.trim(),
            done: KK
          }) : XK.push(pK), "" === pK.trim() || /^\s*\/\//.test(pK) || (VK = pK)
        }
        const rK = XK.join("\n").trim(),
          QK = rK.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          WK = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(QK);
        return 0 !== AK.length && WK ? {
          code: rK,
          leftOut: AK
        } : null
      }

      function RK(KK) {
        const wK = sK.exec(KK);
        if (null === wK) return !1;
        const iK = cK(KK, wK[0].length);
        return null !== iK && /^\s*;?\s*(?:\/\/.*)?$/.test(KK.slice(iK + 1))
      }

      function cK(KK, wK) {
        let iK = 0,
          pK = null;
        for (let aK = wK; aK < KK.length; aK++) {
          const wK = KK[aK];
          if (null !== pK) "\\" === wK ? aK++ : wK === pK && (pK = null);
          else if ('"' === wK || "'" === wK || "`" === wK) pK = wK;
          else if ("([{".includes(wK)) iK++;
          else if (")]}".includes(wK)) {
            if (0 === iK) return aK;
            iK--
          }
        }
        return null
      }

      function PK(KK) {
        const wK = KK.replace(/\/\/.*$/, "").trim();
        return jK.test(wK) && !/[{;]$/.test(wK)
      }

      function uK(KK, wK, iK) {
        var pK, aK;
        if (!XK.has(null !== (pK = fK(KK)) && void 0 !== pK ? pK : "") || null === wK.line) return !0;
        const AK = WK(KK),
          VK = xK(null !== (aK = null === iK || void 0 === iK ? void 0 : iK.constants) && void 0 !== aK ? aK : []);
        return null !== AK && YK(AK, wK.line, VK)
      }

      function YK(KK, wK, iK) {
        var pK, aK;
        let AK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const XK = WK(wK);
        if (null === XK) return !1;
        const VK = null !== (pK = qK[null !== (aK = fK(wK)) && void 0 !== aK ? aK : ""]) && void 0 !== pK ? pK : [],
          rK = KK => {
            var wK;
            return null !== (wK = QK(KK, iK)) && void 0 !== wK ? wK : KK.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let WK = 1; WK < Math.max(KK.length, XK.length); WK++) {
          var UK, vK;
          const wK = null !== (UK = KK[WK]) && void 0 !== UK ? UK : VK[WK],
            pK = null !== (vK = XK[WK]) && void 0 !== vK ? vK : VK[WK];
          if (void 0 === wK || void 0 === pK) return !1;
          if ((!AK || null === QK(wK, iK)) && rK(wK) !== rK(pK)) return !1
        }
        return !0
      }
      const qK = {
          giveItem: [void 0, void 0, "1"]
        },
        gK = {
          giveItem: 1,
          applyEffect: 1
        },
        IK = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        LK = /`([^`\n]+)`/g,
        HK = 1e3;

      function hK(KK, wK) {
        if (null === wK || void 0 === wK || KK.length > HK || !KK.includes("api.")) return null;
        const iK = new Set([...KK.matchAll(aK.g)].map((KK => {
          let [wK] = KK;
          return wK
        })));
        if (iK.size > 1 || 0 === iK.size && !IK.test(KK)) return null;
        const pK = 1 === iK.size ? [...iK][0] : "onPlayerJoin",
          AK = xK(wK.constants);
        for (const [, WK] of KK.matchAll(LK))
          for (const KK of WK.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var XK;
            const iK = KK[1],
              UK = Object.hasOwn(gK, iK) ? gK[iK] : void 0,
              vK = void 0 === UK ? null : rK(WK, KK.index + KK[0].length),
              sK = null === vK || void 0 === UK ? null : QK(vK[UK], AK);
            if (null === sK) continue;
            const jK = (null !== (XK = wK.calls) && void 0 !== XK ? XK : []).find((KK => {
              var wK;
              return KK.name === iK && (0, aK.i)(KK.where) === pK && (null === (wK = KK.strings[0]) || void 0 === wK ? void 0 : wK.trim().toLowerCase()) === sK.trim().toLowerCase()
            }));
            var VK;
            if (void 0 !== jK) return {
              where: jK.where,
              line: null !== (VK = jK.line) && void 0 !== VK ? VK : null,
              text: jK.strings[0]
            }
          }
        return null
      }
      const NK = 4,
        bK = 2,
        CK = 50;

      function DK(KK) {
        var wK, iK;
        if (null === KK || void 0 === KK) return null;
        const pK = (null !== (wK = KK.calls) && void 0 !== wK ? wK : []).flatMap((KK => {
            let {
              name: wK,
              strings: iK,
              where: pK
            } = KK;
            return "onPlayerJoin" !== (0, aK.i)(pK) || void 0 === iK[0] ? [] : "giveItem" === wK ? [iK[0]] : "applyEffect" === wK ? [`the ${iK[0]} effect`] : []
          })),
          AK = (null !== (iK = KK.messages) && void 0 !== iK ? iK : []).filter((KK => {
            let {
              where: wK
            } = KK;
            return "onPlayerJoin" === (0, aK.i)(wK)
          })).slice(0, bK).map((KK => {
            let {
              text: wK
            } = KK;
            return JSON.stringify(wK.length > CK ? `${wK.slice(0,CK-1).trimEnd()}\u2026` : wK)
          })),
          XK = [...new Set(pK)].slice(0, NK),
          VK = [...0 === XK.length ? [] : [`gives ${JK(XK)}`], ...0 === AK.length ? [] : [`says ${JK(AK)}`]];
        return 0 === VK.length ? null : VK.join(", and ")
      }

      function JK(KK) {
        var wK;
        return KK.length <= 1 ? null !== (wK = KK[0]) && void 0 !== wK ? wK : "" : `${KK.slice(0,-1).join(", ")} and ${KK[KK.length-1]}`
      }
      const MK = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function OK(KK) {
        return new Set(KK.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((KK => "" === KK || MK.has(KK) ? [] : /^(?:minutes?|mins?)$/.test(KK) ? ["min"] : /^(?:seconds?|secs?)$/.test(KK) ? ["sec"] : [KK.length > 3 && KK.endsWith("s") && !KK.endsWith("ss") ? KK.slice(0, -1) : KK])))
      }

      function dK(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const pK = OK(KK),
          aK = OK(wK);
        return pK.size >= 2 && pK.size >= iK * aK.size && [...pK].every((KK => aK.has(KK)))
      }

      function fK(KK) {
        var wK, iK;
        return void 0 === KK ? null : null !== (wK = null === (iK = /\bapi\.(\w+)/.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : null
      }
      const eK = .7,
        oK = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        FK = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function ZK(KK, wK, iK, XK, WK) {
        var UK, sK;
        if (null === KK || null === wK || null === WK || void 0 === WK || KK.length > pK.t) return null;
        const jK = (null !== (UK = WK.messages) && void 0 !== UK ? UK : []).filter((KK => !KK.text.includes("\u2026"))),
          tK = xK(WK.constants),
          RK = [];
        for (const pK of KK.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const wK = pK[1],
            iK = Object.hasOwn(AK, wK) ? AK[wK] : void 0,
            aK = void 0 === iK ? null : rK(KK, pK.index + pK[0].length),
            XK = null === aK || void 0 === iK ? null : QK(aK[iK], tK);
          null !== XK && RK.push({
            name: wK,
            text: XK
          })
        }
        if (/\breplace\b/i.test(wK)) {
          var cK, PK, uK;
          const KK = null === (cK = /`([^`\n]+)`/.exec(wK)) || void 0 === cK || null === (PK = cK[1]) || void 0 === PK ? void 0 : PK.replace(/\s+/g, " ").trim(),
            iK = void 0 === KK ? void 0 : jK.find((wK => void 0 !== wK.line && wK.line.replace(/\s+/g, " ").trim() === KK));
          return void 0 !== iK && 1 === RK.length && fK(iK.line) === RK[0].name && dK(RK[0].text, iK.text, eK) && VK(RK[0].text) !== VK(iK.text) ? {
            kind: "sameWords",
            where: iK.where,
            line: null !== (uK = iK.line) && void 0 !== uK ? uK : null,
            text: iK.text
          } : null
        }
        const YK = new Set(WK.callbacks.map((KK => {
            let {
              name: wK
            } = KK;
            return wK
          }))),
          qK = new Set([...wK.matchAll(aK.g)].map((KK => {
            let [wK] = KK;
            return wK
          })).filter((KK => YK.has(KK))));
        if (1 !== qK.size) return null;
        const gK = [...qK][0],
          IK = jK.filter((KK => (0, aK.i)(KK.where) === gK));
        for (const {
            name: pK,
            text: aK
          }
          of RK) {
          const KK = IK.find((KK => fK(KK.line) === pK && dK(aK, KK.text) && VK(aK) !== VK(KK.text)));
          var LK;
          if (void 0 !== KK) return {
            kind: "sameWords",
            where: KK.where,
            line: null !== (LK = KK.line) && void 0 !== LK ? LK : null,
            text: KK.text
          }
        }
        const HK = IK.find((KK => void 0 !== KK.line && /\bapi\.sendMessage\b/.test(KK.line))),
          hK = oK.test(`${null!==iK&&void 0!==iK?iK:""}\n${XK}`);
        var NK;
        if ("onPlayerJoin" === gK && void 0 !== HK && hK && RK.some((KK => {
            let {
              name: wK
            } = KK;
            return "sendMessage" === wK
          }))) return {
          kind: "secondMessage",
          where: HK.where,
          line: null !== (NK = HK.line) && void 0 !== NK ? NK : null,
          text: HK.text
        };
        const bK = (null !== (sK = WK.calls) && void 0 !== sK ? sK : []).filter((KK => "giveItem" === KK.name && (0, aK.i)(KK.where) === gK && void 0 !== KK.strings[0]));
        return FK.test(null !== iK && void 0 !== iK ? iK : "") && KK.split("\n").some((KK => /\bapi\.giveItem\s*\(/.test(KK) && null !== vK(KK, wK, WK, !0))) && bK.length > 0 ? {
          kind: "gives",
          where: gK,
          items: [...new Set(bK.map((KK => KK.strings[0])))]
        } : null
      }

      function xK(KK) {
        return new Map(KK.flatMap((KK => {
          var wK;
          let {
            name: iK,
            value: pK
          } = KK;
          const aK = null === (wK = /^(["'`])(.*)\1$/.exec(pK)) || void 0 === wK ? void 0 : wK[2];
          return void 0 === aK ? [] : [
            [iK, aK]
          ]
        })))
      }
    },
    10370: (KK, wK, iK) => {
      iK.d(wK, {
        c: () => aK,
        g: () => pK,
        i: () => AK,
        l: () => XK,
        m: () => VK
      });
      const pK = /\b(?:on[A-Z]\w*|tick)\b/g,
        aK = /tick|loop|update/i;

      function AK(KK) {
        return KK.split(" > ")[0].trim()
      }

      function XK(KK) {
        return KK.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((KK => KK.split(">").map((KK => KK.trim()))))
      }

      function VK(KK) {
        var wK;
        const iK = KK.trim(),
          pK = null === (wK = /^\((.*)\)$/.exec(iK)) || void 0 === wK ? void 0 : wK[1];
        if (void 0 === pK) return iK;
        let aK = 0;
        for (const AK of pK)
          if (aK += "(" === AK ? 1 : ")" === AK ? -1 : 0, aK < 0) return iK;
        return pK.trim()
      }
    },
    10359: (KK, wK, iK) => {
      iK.d(wK, {
        c: () => HK,
        d: () => hK
      });
      var pK = iK(10318),
        aK = iK(8714);
      const AK = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        XK = /(<=|>=|<|>)\s*$/,
        VK = /^\s*(<=|>=|<|>)(?![<>=])/,
        rK = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        QK = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        WK = 50,
        UK = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function vK(KK) {
        return AK.test(KK.split(".").pop())
      }

      function sK(KK, wK, iK) {
        let pK = 0,
          aK = wK;
        for (; aK >= 0 && aK < KK.length; aK += iK) {
          const wK = KK[aK],
            AK = 1 === iK ? ")]}" : "([{";
          if ((1 === iK ? "([{" : ")]}").includes(wK)) pK++;
          else if (AK.includes(wK)) {
            if (0 === pK) break;
            pK--
          } else if (0 === pK) {
            const pK = 1 === iK ? KK.slice(aK, aK + 2) : KK.slice(aK - 1, aK + 1),
              AK = ">" === wK && "=" === KK[aK - 1];
            if ("&&" === pK || "||" === pK || "?:,;".includes(wK) || "=" === wK && "<=" !== pK && ">=" !== pK || AK) break;
            if ("!" === wK && -1 === iK && "=" !== KK[aK + 1]) return null
          }
        }
        const AK = (1 === iK ? KK.slice(wK, aK) : KK.slice(aK + 1, wK + 1)).trim();
        return "" === AK || AK.includes("\u2026") || 0 !== pK ? null : AK
      }
      const jK = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        tK = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        RK = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        cK = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function PK(KK) {
        return KK.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function uK(KK) {
        const wK = PK(KK);
        return /^(?:cost|price)$/.test(wK.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(wK[0]) || /^(?:needed|required)$/.test(wK.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const YK = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const qK = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        gK = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function IK(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          XK = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (wK.length > WK) return null;
        if (pK) return {
          hint: `a bigger ${KK} makes \`${wK}\` true later, so it lasts longer`,
          ...jK
        };
        const VK = `a bigger ${KK} makes \`${wK}\` true ${iK?"more":"less"} often`,
          rK = function(KK, wK, iK, pK) {
            var aK, AK;
            if (null === wK || ! function(KK) {
                const wK = PK(KK);
                return wK.includes("void") || wK.includes("height") || "y" === wK.at(-1) && wK.some((KK => gK.test(KK)))
              }(KK) || !qK.test(wK)) return null;
            const [XK, VK] = pK ? ["sooner", "later"] : ["later", "sooner"], rK = null !== iK && /^-?\d+(?:\.\d+)?$/.test(iK.trim()) ? Number(iK) : null, QK = null !== (aK = null === iK || void 0 === iK || null === (AK = iK.trim().split(".")[1]) || void 0 === AK ? void 0 : AK.length) && void 0 !== aK ? aK : 0, WK = KK => Number(((null !== rK && void 0 !== rK ? rK : 0) + KK).toFixed(QK)), UK = null === rK ? "" : ` (${WK(3)} ${XK} than ${rK}, ${WK(-3)} ${VK})`;
            return {
              bigger: `higher = players are caught ${XK}`,
              smaller: `lower = players are caught ${VK}`,
              example: UK
            }
          }(KK, aK, AK, iK !== XK);
        var QK;
        return null === rK ? iK && null !== aK && cK.test(aK) ? {
          hint: VK,
          ...RK
        } : {
          hint: VK,
          ...null !== (QK = uK(KK)) && void 0 !== QK ? QK : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${VK}: ${rK.bigger}${rK.example}`,
          bigger: rK.bigger,
          smaller: rK.smaller
        }
      }

      function LK(KK, wK) {
        const iK = (0, pK.h)(KK);
        if (function(KK, wK) {
            const iK = new RegExp(`^\\s*${(0,pK.h)(KK)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...wK.matchAll(/\bsetTimeout\s*\(/g)].some((KK => {
              const pK = function(KK, wK) {
                let iK = 0,
                  pK = null,
                  aK = -1;
                for (let AK = wK; AK < KK.length; AK++) {
                  const wK = KK[AK];
                  if (null !== pK) "\\" === wK ? AK++ : wK === pK && (pK = null);
                  else if ('"' === wK || "'" === wK || "`" === wK) pK = wK;
                  else if ("([{".includes(wK)) iK++;
                  else if (")]}".includes(wK)) {
                    if (0 === iK) return -1 === aK ? null : KK.slice(aK + 1, AK);
                    iK--
                  } else "," === wK && 0 === iK && (aK = AK)
                }
                return null
              }(wK, KK.index + KK[0].length);
              return null !== pK && iK.test(pK)
            }))
          }(KK, wK)) return {
          hint: `a bigger ${KK} makes the wait before it runs longer`,
          ...tK
        };
        const aK = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${iK}(?![\\w$])(?!\\s*[/-])`);
        return vK(KK) && aK.test(wK) ? {
          hint: `a bigger ${KK} makes it last longer`,
          ...jK
        } : null
      }

      function HK(KK, wK) {
        var iK;
        return null !== (iK = function(KK, wK, iK) {
          const AK = `${(0,pK.h)(KK)}(?![\\w$])`,
            WK = KK => (0, aK.e)(KK, new RegExp(AK), aK.m).length > 0;
          for (const pK of (0, aK.e)(wK, new RegExp(AK, "g"), aK.m)) {
            const AK = wK.slice(0, pK.index),
              jK = wK.slice(pK.index + KK.length),
              tK = (0, aK.e)(AK, XK, (0, aK.l)("<>=!"))[0];
            if (void 0 !== tK && rK.test(jK)) {
              const pK = tK[1],
                aK = sK(wK, AK.length - tK[0].length - 1, -1);
              if (null !== aK && !WK(aK)) {
                const wK = pK.startsWith(">") && vK(KK) && UK.test(aK);
                return IK(KK, `${aK} ${pK} ${KK}`, pK.startsWith("<"), wK, aK, iK, YK.test(jK))
              }
            }
            const RK = VK.exec(jK);
            if (null !== RK && QK.test(AK)) {
              const aK = RK[1],
                AK = sK(wK, pK.index + KK.length + RK[0].length, 1);
              if (null !== AK && !WK(AK)) return IK(KK, `${KK} ${aK} ${AK}`, aK.startsWith(">"), !1, AK, iK, YK.test(jK))
            }
          }
          return null
        }(KK, wK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== iK ? iK : LK(KK, wK)
      }

      function hK(KK, wK) {
        var iK, pK;
        return null !== (iK = null === (pK = HK(KK, wK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === pK ? void 0 : pK.hint) && void 0 !== iK ? iK : null
      }
    },
    10354: (KK, wK, iK) => {
        iK.d(wK, {
          B: () => lK,
          E: () => dK,
          F: () => tK,
          I: () => RK,
          K: () => zK,
          L: () => PK,
          d: () => jK,
          e: () => WK,
          i: () => xK,
          j: () => eK,
          n: () => rK,
          p: () => CK,
          t: () => JK,
          x: () => gK
        });
        var pK = iK(10359),
          aK = iK(10367),
          AK = iK(10378);
        const XK = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          VK = /[\u0000-\u001f\u007f-\u009f]/g;

        function rK(KK, wK) {
          const iK = KK.replace(XK, "").replace(VK, " ").replace(/\s+/g, " ").trim();
          return iK.length > wK ? `${QK(iK,wK-1).trimEnd()}\u2026` : iK
        }

        function QK(KK, wK) {
          const iK = KK.charCodeAt(wK - 1);
          return KK.slice(0, iK >= 55296 && iK <= 56319 ? wK - 1 : wK)
        }

        function WK(KK, wK) {
          return KK.length <= wK ? KK : `${QK(KK,Math.max(0,wK-1))}\u2026`
        }
        const UK = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          vK = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          sK = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function jK(KK) {
          var wK, iK, pK, aK;
          const AK = rK(KK, 1 / 0);
          if ("" === AK) return "empty";
          const XK = null !== (wK = null === (iK = AK.match(UK)) || void 0 === iK ? void 0 : iK.length) && void 0 !== wK ? wK : 0,
            VK = null !== (pK = null === (aK = AK.match(sK)) || void 0 === aK ? void 0 : aK.length) && void 0 !== pK ? pK : 0;
          return XK > 0 && (vK.test(AK) ? XK >= VK : XK >= 2 && XK > VK) ? "updateNotes" : "description"
        }

        function tK(KK) {
          return `game-text-${KK}`
        }

        function RK() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const cK = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function PK(KK, wK) {
          let iK = wK;
          for (let pK = ""; iK !== pK;) pK = iK, iK = iK.replace(cK, "");
          return `<${KK}>\n${iK}\n</${KK}>`
        }
        const uK = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          YK = .15,
          qK = 100,
          gK = "Messages my game sends";

        function IK(KK) {
          return KK.map((KK => {
                let {
                  text: wK,
                  where: iK,
                  line: pK
                } = KK;
                return void 0 === pK ? `- ${iK}: ${JSON.stringify(WK(wK,qK))}` : `- ${iK}, current line ${aK=pK,aK.includes("`")?`\`\` ${aK} \`\``: `\`${aK}\``
              }
              `;var aK}))}const LK=/[<>*/%+]|-\s*[\w(]|[!=]==?/,HK=.2;function hK(KK){return KK>=1e3?Math.round(KK/100)/10+"k":String(KK)}function NK(KK,wK){return KK.length>wK?`
              $ {
                QK(KK, wK - 2)
              }
              \u2026.
              `:KK}function bK(KK,wK,iK){const pK=[];let aK=0;for(const[AK,XK]of KK.entries()){const VK=KK.length-AK-1,rK=VK>0?iK(VK).length+1:0;if(aK+XK.length+1+rK>wK){const aK=KK.length-AK;return 0===pK.length&&iK(aK).length>wK?[]:[...pK,iK(aK)]}pK.push(XK),aK+=XK.length+1}return pK}const CK=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),DK=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],JK=Object.fromEntries(DK.map((KK=>{let{callback:wK,params:iK}=KK;return[wK,iK]}))),MK=2;function OK(KK,wK){const iK=[];for(const pK of(null!==wK&&void 0!==wK?wK:[]).slice(0,MK)){if(null===pK)break;iK.push(pK)}return 0===iK.length?KK:`
              $ {
                KK
              }($ {
                iK.join(", ")
              })`}function dK(KK,wK){let iK=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const pK=new Map(KK.callbacks.map((KK=>{let{name:wK,params:iK}=KK;return[wK,iK]}))),aK=[...wK,...pK.keys()].join(" "),AK=DK.filter((KK=>{let{callback:wK,pattern:AK,isOnlyDefined:XK}=KK;return(!iK||"tick"!==wK)&&(pK.has(wK)||!0!==XK&&(void 0===AK||AK.test(aK)))})),XK=eK(KK),VK=AK.map((KK=>{let{callback:wK,action:iK,params:aK}=KK;const AK=pK.has(wK),VK=pK.get(wK),rK=OK(wK,AK?VK:aK),QK=AK&&0===(null===VK||void 0===VK?void 0:VK.length)&&aK.length>0?`, add its parameter$ {
                1 === aK.length ? "" : "s"
              }
              $ {
                aK.join(", ")
              }
              `:"";return`
              $ {
                rK
              }($ {
                  iK
                }
                $ {
                  AK || XK ? "" : ", not in my code yet"
                }
                $ {
                  QK
                })`})),rK=iK?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                VK.join(", ")
              }.$ {
                rK
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const fK=/past \d+k characters|don'
              t parse / ;

              function eK(KK) {
                return KK.omitted.some((KK => fK.test(KK)))
              }
              const oK = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), FK = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, ZK = /snapshot|balance|heartbeat|periodic|autosave/i;

              function xK(KK, wK, iK) {
                var pK;
                const aK = (null !== (pK = null === iK || void 0 === iK ? void 0 : iK.events) && void 0 !== pK ? pK : []).filter((wK => wK.isLiteralType && wK.eventType.toLowerCase() === KK.toLowerCase()));
                return aK.length > 0 && aK.every((KK => {
                  let {
                    where: wK,
                    guard: iK
                  } = KK;
                  const pK = wK.split(" > ")[0];
                  return oK.has(pK) || "tick" === wK && (null === iK || FK.test(iK))
                })) ? "timed" : ZK.test(KK) || ZK.test(wK) ? "named" : null
              }

              function yK(KK) {
                return `fires when: ${KK.where}${null===KK.guard?"":` if ${KK.guard}`}`
              }

              function zK(KK, wK, iK) {
                var aK;
                let XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wK.length;
                const VK = KK => Math.floor(iK * uK[KK]),
                  rK = [],
                  QK = KK.sources.map((KK => `${KK.name} (${hK(KK.chars)} characters)`)),
                  UK = `Code: ${hK(KK.totalChars)} characters, ${KK.codeBlockCount} code block${1===KK.codeBlockCount?"":"s"}, ${KK.style}. Largest: ${QK.join(", ")}.`;
                rK.push(NK(UK, VK("sources")));
                const vK = new Map;
                for (const pK of KK.events) {
                  var sK;
                  const KK = pK.isLiteralType ? pK.eventType : `(${pK.eventType})`;
                  vK.set(KK, [...null !== (sK = vK.get(KK)) && void 0 !== sK ? sK : [], pK])
                }
                const jK = new Map([...vK].map((KK => {
                    let [wK, iK] = KK;
                    return [wK.toLowerCase(), {
                      eventType: wK,
                      events: iK
                    }]
                  }))),
                  tK = new Set;
                let RK = !1;
                const cK = KK => {
                    const wK = vK.has(KK) ? {
                      eventType: KK,
                      events: vK.get(KK)
                    } : jK.get(KK.toLowerCase());
                    return void 0 === wK ? RK = !0 : tK.add(wK.eventType), wK
                  },
                  PK = wK.slice(0, XK).map((KK => {
                    let {
                      eventType: wK
                    } = KK;
                    const iK = cK(wK);
                    return void 0 === iK ? `- ${wK}: not in the current code` : `- ${wK}: ${function(KK){const wK=KK.map(yK),iK=[...new Set(KK.flatMap((KK=>null===KK.numberExpression?[]:[KK.numberExpression])))],pK=[...new Set(KK.flatMap((KK=>null===KK.valueExpression?[]:[KK.valueExpression])))];return[...wK,...pK.length>0?[`value = ${pK.join(" or ")}`]:[],...iK.length>0?[`number = ${iK.join(" or ")}`]:[],...KK.some((KK=>!KK.hasPosition))?[]:["with a position"]].join("; ")}(iK.events)}`
                  }));
                for (const {
                    eventType: pK
                  }
                  of wK.slice(XK)) cK(pK);
                PK.length > 0 && rK.push("Events in my data, and where my code sends them:", ...bK(PK, VK("events"), (KK => `- and ${KK} more`)));
                const DK = [...vK.keys()].filter((KK => !tK.has(KK) && (!RK || vK.get(KK).some((KK => KK.isLiteralType)))));
                if (DK.length > 0) {
                  const KK = `Events my code already sends that my data doesn't show yet, so they are built already: ${DK.join(", ")}.`;
                  rK.push(NK(KK, VK("codeOnlyEvents")))
                }
                if (KK.analyticsHelpers.length > 0 && rK.push(`My code sends events through its own function${1===KK.analyticsHelpers.length?"":"s"} ${KK.analyticsHelpers.join(", ")}.`), rK.push(KK.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), KK.callbacks.length > 0) {
                  const wK = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${KK.callbacks.map((KK=>{const wK=[CK.get(KK.name),KK.chars>0?`${hK(KK.chars)} characters`:void 0].filter((KK=>void 0!==KK)),iK=OK(KK.name,KK.params);return wK.length>0?`${iK} (${wK.join(", ")})`:iK})).join(", ")}.`;
                  rK.push(NK(wK, VK("callbacks")))
                } else rK.push("My code defines no game callbacks.");
                const JK = null !== (aK = KK.messages) && void 0 !== aK ? aK : [];
                let MK = VK("playerText");
                if (JK.length > 0) {
                  const KK = [`${gK} players, with where and its current line if known:`, ...bK(IK(JK), Math.floor(iK * YK), (KK => `- and ${KK} more`))];
                  rK.push(...KK), MK -= KK.join("\n").length + 1
                }
                const dK = JK.map((KK => {
                    let {
                      text: wK
                    } = KK;
                    return wK.toLowerCase()
                  })),
                  fK = KK.playerText.filter((KK => {
                    const wK = KK.toLowerCase().trim();
                    return !dK.some((KK => KK.includes(wK)))
                  })).map((KK => `- ${JSON.stringify(WK(KK,qK))}`)),
                  eK = JK.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                fK.length > 0 && MK > eK.length && rK.push(eK, ...bK(fK, MK, (KK => `- and ${KK} more`)));
                const oK = 0 === KK.omitted.length ? null : NK(`Left out of this summary of my code: ${KK.omitted.join("; ")}.`, VK("notes")),
                  FK = iK - rK.join("\n").length - 1 - (null === oK ? 0 : oK.length + 1);
                return rK.push(... function(KK, wK) {
                  let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
                  const aK = KK.map((KK => {
                      let {
                        name: wK,
                        value: iK,
                        declaredWith: pK
                      } = KK;
                      const aK = (0, AK.k)(wK);
                      return null !== aK ? `${aK.object} { ${aK.key}: ${iK} }` : `${void 0===pK?"":`${pK} `}${wK} = ${iK}`
                    })),
                    XK = KK.map((KK => void 0 === KK.usedIn ? null : (0, pK.d)(KK.name, KK.usedIn, KK.value))),
                    VK = wK => null !== XK[wK] ? 2 : Number(LK.test(KK[wK].usedIn)),
                    rK = KK.map(((KK, wK) => ({
                      index: wK,
                      usedIn: KK.usedIn
                    }))).filter((KK => {
                      let {
                        usedIn: wK
                      } = KK;
                      return void 0 !== wK
                    })).sort(((KK, wK) => VK(KK.index) - VK(wK.index) || wK.index - KK.index)),
                    QK = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let pK = 0; pK < rK.length; pK++) {
                    const iK = new Set(rK.slice(0, pK).map((KK => {
                        let {
                          index: wK
                        } = KK;
                        return wK
                      }))),
                      AK = KK.map(((KK, wK) => {
                        if (void 0 === KK.usedIn || iK.has(wK)) return `- ${aK[wK]}`;
                        const pK = XK[wK];
                        return null === pK ? `- ${aK[wK]}, used in: ${KK.usedIn}` : `- ${aK[wK]}, used in: ${KK.usedIn.replace(/;$/,"")}. So ${pK}`
                      }));
                    if ([QK, ...AK].join("\n").length <= wK) return [QK, ...AK]
                  }
                  const WK = bK(aK, Math.min(wK, iK) - 40, (KK => `and ${KK} more`));
                  return 0 === WK.length ? [] : [`Constants my code is tuned by: ${mK(WK).join("; ")}.`]
                }(KK.constants, Math.max(VK("constants"), Math.min(FK, Math.floor(iK * HK))), VK("constants"))), null !== oK && rK.push(oK), rK
              }
              const SK = /^(.+?) \{ (.*) \}$/;

              function mK(KK) {
                const wK = [];
                let iK = null;
                for (const aK of KK) {
                  var pK;
                  const KK = SK.exec(aK);
                  null === KK || (null === (pK = iK) || void 0 === pK ? void 0 : pK.object) !== KK[1] ? (iK = null === KK ? null : {
                    object: KK[1],
                    properties: [KK[2]]
                  }, wK.push(aK)) : (iK.properties.push(KK[2]), wK[wK.length - 1] = `${iK.object} { ${iK.properties.join(", ")} }`)
                }
                return wK
              }
              const TK = 8, GK = 4, EK = 4, kK = 60;

              function lK(KK, wK) {
                var iK, pK, AK;
                const XK = [],
                  VK = wK.slice(0, TK).map((KK => {
                    let {
                      eventType: wK,
                      values: iK
                    } = KK;
                    const pK = (null !== iK && void 0 !== iK ? iK : []).filter((KK => "" !== KK)),
                      aK = pK.slice(0, GK).join(", ");
                    return 0 === pK.length ? wK : `${wK} (${aK}${pK.length>GK?", \u2026":""})`
                  })),
                  rK = new Set(wK.map((KK => {
                    let {
                      eventType: wK
                    } = KK;
                    return wK.toLowerCase()
                  }))),
                  QK = (null !== (iK = null === KK || void 0 === KK ? void 0 : KK.events) && void 0 !== iK ? iK : []).filter((KK => KK.isLiteralType && !rK.has(KK.eventType.toLowerCase()))).map((KK => KK.eventType)),
                  UK = [...VK, ...new Set(QK)].slice(0, TK + 2);
                UK.length > 0 && XK.push(`- Logs these custom events: ${UK.join(", ")}.`);
                const vK = (0, aK.x)(KK);
                if (null !== vK && XK.push(`- When a player joins (onPlayerJoin), my code already ${vK}.`), null !== KK && 0 === (null !== (pK = null === (AK = KK.messages) || void 0 === AK ? void 0 : AK.length) && void 0 !== pK ? pK : 0)) {
                  const wK = KK.playerText.slice(0, EK).map((KK => JSON.stringify(WK(KK, kK))));
                  wK.length > 0 && XK.push(`- Already shows players messages like ${wK.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return XK
              }
            }, 10378: (KK, wK, iK) => {
              iK.d(wK, {
                d: () => rK,
                f: () => gK,
                i: () => RK,
                k: () => VK,
                l: () => aK,
                n: () => XK,
                r: () => sK,
                u: () => WK,
                v: () => vK,
                x: () => QK
              });
              const pK = [{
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
                aK = new Set(pK.map((KK => {
                  let {
                    call: wK
                  } = KK;
                  return /^api\.(\w+)/.exec(wK)[1]
                }))),
                AK = "Game API calls";

              function XK() {
                return [`${AK}, the only ones your code may use (playerId: the player, as my callback names it):`, ...pK.map((KK => {
                  let {
                    call: wK,
                    does: iK
                  } = KK;
                  return `- \`${wK}\`: ${iK}`
                }))]
              }

              function VK(KK) {
                const wK = KK.lastIndexOf(".");
                return -1 === wK ? null : {
                  object: KK.slice(0, wK),
                  key: KK.slice(wK + 1)
                }
              }

              function rK(KK) {
                const wK = new Map;
                for (const {
                    name: AK
                  }
                  of KK) {
                  var iK, pK, aK;
                  const KK = null !== (iK = null === (pK = VK(AK)) || void 0 === pK ? void 0 : pK.key) && void 0 !== iK ? iK : AK;
                  wK.set(KK, (null !== (aK = wK.get(KK)) && void 0 !== aK ? aK : 0) + 1)
                }
                return wK
              }

              function QK(KK, wK) {
                var iK;
                const pK = null === (iK = VK(KK)) || void 0 === iK ? void 0 : iK.key;
                return void 0 !== pK && 1 === wK.get(pK) ? pK : null
              }

              function WK(KK) {
                const wK = KK.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(wK) ? Number(wK.replace(/_/g, "")) : null
              }

              function UK(KK) {
                const {
                  name: wK,
                  value: iK,
                  declaredWith: pK,
                  isOwnLine: aK
                } = KK;
                if (void 0 === pK || !0 !== aK || iK.includes("\u2026") || /^["'`]/.test(iK)) return null;
                const AK = VK(wK);
                return null === AK ? `${pK} ${wK} = ${iK}` : `${AK.key}: ${iK},`
              }

              function vK(KK) {
                return null === KK || void 0 === KK ? null : new Map(KK.constants.flatMap((KK => {
                  const wK = UK(KK);
                  return null === wK ? [] : [
                    [KK.name, wK]
                  ]
                })))
              }

              function sK(KK) {
                const wK = UK(KK);
                if (null === wK) return null;
                const iK = VK(KK.name);
                return `current line \`${wK}\`${null===iK?"":` inside \`${iK.object}\``}`
              }
              const jK = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                tK = 200;

              function RK(KK) {
                const wK = KK.length > tK ? null : jK.exec(KK.trim());
                return null === wK ? null : {
                  path: wK[2],
                  value: wK[3].trim()
                }
              }
              const cK = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                PK = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                uK = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                YK = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                qK = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function gK(KK, wK, iK, pK) {
                var aK, AK, XK;
                let rK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const QK = KK.split("\n").filter((KK => "" !== KK.trim())),
                  WK = 1 === QK.length ? QK[0].trim() : "",
                  UK = WK.length > tK ? null : jK.exec(WK);
                if (null === UK) return {
                  code: KK,
                  where: wK
                };
                const [, vK, sK, RK] = UK, gK = VK(sK), LK = null !== (aK = null === gK || void 0 === gK ? void 0 : gK.key) && void 0 !== aK ? aK : sK, HK = `${LK}: ${RK.trim()},`, hK = null === wK || null === (AK = uK.exec(wK)) || void 0 === AK ? void 0 : AK[1];
                if (null !== gK && void 0 !== hK && !IK(hK, gK.object)) return {
                  code: KK,
                  where: wK
                };
                if (null !== wK && (null === (XK = cK.exec(wK)) || void 0 === XK ? void 0 : XK[1]) === LK) return {
                  code: HK,
                  where: wK
                };
                const NK = null === wK ? null : PK.exec(wK);
                if (null === gK && void 0 === vK && (null === NK || void 0 === NK ? void 0 : NK[2]) === sK) return {
                  code: `${NK[1]} ${sK} = ${RK.trim()}`,
                  where: wK
                };
                if (null === gK || !0 !== (null === iK || void 0 === iK ? void 0 : iK.has(sK))) return {
                  code: KK,
                  where: wK
                };
                if (!(null === wK || /\breplace the line\b/i.test(wK) || [...wK.matchAll(qK)].some((KK => {
                    let [wK] = KK;
                    return IK(wK, gK.object)
                  })))) return {
                  code: KK,
                  where: wK
                };
                const bK = null === rK || void 0 === rK ? void 0 : rK.get(sK),
                  CK = null === wK ? null : YK.exec(wK),
                  DK = void 0 !== bK && bK.startsWith(`${LK}:`) ? bK : null !== CK && CK[1] === sK ? `${LK}: ${CK[2].trim()},` : null;
                return null !== DK ? {
                  code: HK,
                  where: `${pK("Replace the line")} \`${DK}\` ${pK("inside")} \`${gK.object}\``
                } : {
                  code: HK,
                  where: void 0 === hK ? `${pK("Replace the line starting")} \`${LK}:\` ${pK("inside")} \`${gK.object}\`` : wK
                }
              }

              function IK(KK, wK) {
                return KK === wK || wK.startsWith(`${KK}.`)
              }
            }, 10318: (KK, wK, iK) => {
              iK.d(wK, {
                C: () => qK,
                F: () => PK,
                H: () => UK,
                L: () => QK,
                P: () => sK,
                d: () => jK,
                g: () => VK,
                h: () => XK,
                i: () => tK,
                l: () => vK,
                o: () => WK,
                r: () => AK,
                t: () => aK,
                u: () => YK,
                w: () => gK,
                x: () => RK,
                y: () => uK
              });
              var pK = iK(8714);
              const aK = 2e3,
                AK = 2e4;

              function XK(KK) {
                return KK.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function VK(KK) {
                return KK.replace(/\$/g, "\\$")
              }
              const rK = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function QK(KK, wK) {
                rK.lastIndex = wK;
                const iK = rK.exec(KK);
                return iK.index + iK[0].length
              }

              function WK(KK) {
                return (0, pK.s)(KK, /\s+/g, (0, pK.p)(".!?")).flatMap((KK => KK.split("\n")))
              }

              function UK(KK, wK) {
                let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
                const pK = [...KK.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((KK => KK.index)),
                  aK = pK.filter((KK => KK < wK)),
                  AK = pK.find((KK => KK >= iK));
                return [0 === aK.length ? 0 : aK.at(-1) + 1, void 0 === AK ? KK.length : AK + 1]
              }

              function vK(KK, wK) {
                const iK = KK.charCodeAt(wK - 1);
                return KK.slice(0, wK > 0 && wK < KK.length && iK >= 55296 && iK <= 56319 ? wK - 1 : wK)
              }

              function sK(KK, wK) {
                return `${wK}${KK.replace(/\\/g,"\\\\").split(wK).join(`\\${wK}`)}${wK}`
              }

              function jK(KK) {
                return KK.charAt(0).toUpperCase() + KK.slice(1)
              }

              function tK(KK) {
                return Math.round(KK).toLocaleString("en-US")
              }

              function RK(KK) {
                return KK.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((KK => "" !== KK))
              }
              const cK = 3;

              function PK(KK, wK) {
                return RK(KK).filter((KK => KK.length >= cK && !/\d/.test(KK))).map((KK => `${KK} ${wK}`))
              }

              function uK(KK) {
                return KK.split(/[\s:_]+/).filter((KK => "" !== KK)).map(XK).join("[`:_\\s]+")
              }

              function YK(KK) {
                return RK(KK.split(".").pop())
              }

              function qK(KK) {
                return KK.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function gK(KK) {
                let wK = null;
                return () => {
                  const iK = wK ??= KK();
                  return iK.catch((() => {
                    wK === iK && (wK = null)
                  })), iK
                }
              }
            }
          };
          Object.freeze(modules);
          for (const KK in modules) Object.freeze(modules[KK]);