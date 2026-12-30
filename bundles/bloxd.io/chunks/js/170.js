export const id = 170;
export const ids = [170];
export const modules = {
    10300: (DD, ED, aD) => {
      aD.d(ED, {
        C: () => FD,
        D: () => QD,
        d: () => JD,
        g: () => sD,
        j: () => yD,
        m: () => GD,
        p: () => xD,
        t: () => VD,
        w: () => uD,
        z: () => nD
      });
      var cD = aD(10271),
        mD = aD(10305);
      const kD = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        TD = new Set(["giveItem", "applyEffect"]);

      function vD(DD) {
        return DD.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function nD(DD, ED) {
        const aD = [];
        let cD = 0,
          mD = null,
          kD = ED;
        for (let TD = ED; TD < DD.length; TD++) {
          const ED = DD[TD];
          if (null !== mD) "\\" === ED ? TD++ : ED === mD && (mD = null);
          else if ('"' === ED || "'" === ED || "`" === ED) mD = ED;
          else if ("([{".includes(ED)) cD++;
          else if (")]}".includes(ED)) {
            if (0 === cD) return aD.push(DD.slice(kD, TD).trim()), aD;
            cD--
          } else "," === ED && 0 === cD && (aD.push(DD.slice(kD, TD).trim()), kD = TD + 1)
        }
        return null
      }

      function sD(DD, ED) {
        var aD, cD, mD, kD;
        const TD = null !== (aD = null !== (cD = null === (mD = /^\[\s*(.*?)\s*\]$/.exec(null !== DD && void 0 !== DD ? DD : "")) || void 0 === mD ? void 0 : mD[1]) && void 0 !== cD ? cD : DD) && void 0 !== aD ? aD : "",
          vD = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(TD);
        return null !== vD ? vD[2] : null !== (kD = ED.get(TD)) && void 0 !== kD ? kD : null
      }

      function ID(DD) {
        const ED = /\bapi\.\w+\s*\(/.exec(DD);
        return null === ED ? null : nD(DD, ED.index + ED[0].length)
      }

      function uD(DD, ED, aD, cD) {
        var mD, kD;
        const TD = null === (mD = ID(ED)) || void 0 === mD ? void 0 : mD[0];
        if (void 0 === DD || void 0 === TD) return !1;
        if (DD.replace(/\s+/g, "") === TD.replace(/\s+/g, "")) return !0;
        const vD = null === (kD = cD.callbacks.find((DD => {
            let {
              name: ED
            } = DD;
            return ED === aD
          }))) || void 0 === kD ? void 0 : kD.params,
          nD = (null !== vD && void 0 !== vD ? vD : []).filter((DD => null !== DD && /player|id$|^p$/i.test(DD)));
        return void 0 !== vD && 1 === nD.length
      }

      function yD(DD, ED, aD) {
        let ID = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === DD || null === ED || null === aD || void 0 === aD || DD.length > cD.r || /\breplace\b/i.test(ED)) return null;
        const yD = new Set(aD.callbacks.map((DD => {
            let {
              name: ED
            } = DD;
            return ED
          }))),
          SD = [...ED.matchAll(mD.d)].map((DD => {
            let [ED] = DD;
            return ED
          })).filter((DD => yD.has(DD)));
        if (1 !== new Set(SD).size) return null;
        const CD = SD[0],
          FD = iD(aD.constants);
        for (const cD of DD.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var jD;
          const ED = cD[1],
            yD = nD(DD, cD.index + cD[0].length);
          if (null === yD) continue;
          const SD = Object.hasOwn(kD, ED) ? kD[ED] : void 0;
          if (void 0 !== SD) {
            var VD;
            const DD = sD(yD[SD], FD),
              cD = null === DD ? void 0 : (null !== (VD = aD.messages) && void 0 !== VD ? VD : []).find((aD => {
                var cD;
                const kD = void 0 === aD.line || null === (cD = /\bapi\.(\w+)/.exec(aD.line)) || void 0 === cD ? void 0 : cD[1];
                return (0, mD.h)(aD.where) === CD && !aD.text.includes("\u2026") && vD(aD.text) === vD(DD) && (void 0 === kD || kD === ED)
              }));
            var eD;
            if (void 0 !== cD) return {
              where: cD.where,
              line: null !== (eD = cD.line) && void 0 !== eD ? eD : null,
              text: cD.text
            };
            continue
          }
          if (!TD.has(ED)) continue;
          const wD = yD.flatMap((DD => {
              const ED = sD(DD, FD);
              return null === ED ? [] : [ED]
            })),
            MD = 0 === wD.length ? void 0 : (null !== (jD = aD.calls) && void 0 !== jD ? jD : []).find((DD => DD.name === ED && (0, mD.h)(DD.where) === CD && DD.strings.join("\n") === wD.join("\n") && (void 0 === DD.line || uD(yD[0], DD.line, CD, aD)) && (ID || void 0 === DD.line || WD(yD, DD.line, FD, !0))));
          var bD;
          if (void 0 !== MD) return {
            where: MD.where,
            line: null !== (bD = MD.line) && void 0 !== bD ? bD : null,
            text: MD.strings.join(", ")
          }
        }
        return null
      }
      const SD = /^\s*api\.\w+\s*\(/,
        CD = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function FD(DD, ED, aD) {
        if (null === DD || DD.length > cD.r) return null;
        const mD = DD.split("\n"),
          kD = [],
          TD = [];
        let vD = "";
        for (const cD of mD) {
          const DD = jD(cD) && !eD(vD) ? yD(cD, ED, aD) : null;
          null !== DD && bD(cD, DD, aD) ? kD.push({
            line: cD.trim(),
            done: DD
          }) : TD.push(cD), "" === cD.trim() || /^\s*\/\//.test(cD) || (vD = cD)
        }
        const nD = TD.join("\n").trim(),
          sD = nD.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          ID = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(sD);
        return 0 !== kD.length && ID ? {
          code: nD,
          leftOut: kD
        } : null
      }

      function jD(DD) {
        const ED = SD.exec(DD);
        if (null === ED) return !1;
        const aD = VD(DD, ED[0].length);
        return null !== aD && /^\s*;?\s*(?:\/\/.*)?$/.test(DD.slice(aD + 1))
      }

      function VD(DD, ED) {
        let aD = 0,
          cD = null;
        for (let mD = ED; mD < DD.length; mD++) {
          const ED = DD[mD];
          if (null !== cD) "\\" === ED ? mD++ : ED === cD && (cD = null);
          else if ('"' === ED || "'" === ED || "`" === ED) cD = ED;
          else if ("([{".includes(ED)) aD++;
          else if (")]}".includes(ED)) {
            if (0 === aD) return mD;
            aD--
          }
        }
        return null
      }

      function eD(DD) {
        const ED = DD.replace(/\/\/.*$/, "").trim();
        return CD.test(ED) && !/[{;]$/.test(ED)
      }

      function bD(DD, ED, aD) {
        var cD, mD;
        if (!TD.has(null !== (cD = RD(DD)) && void 0 !== cD ? cD : "") || null === ED.line) return !0;
        const kD = ID(DD),
          vD = iD(null !== (mD = null === aD || void 0 === aD ? void 0 : aD.constants) && void 0 !== mD ? mD : []);
        return null !== kD && WD(kD, ED.line, vD)
      }

      function WD(DD, ED, aD) {
        var cD, mD;
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const TD = ID(ED);
        if (null === TD) return !1;
        const vD = null !== (cD = wD[null !== (mD = RD(ED)) && void 0 !== mD ? mD : ""]) && void 0 !== cD ? cD : [],
          nD = DD => {
            var ED;
            return null !== (ED = sD(DD, aD)) && void 0 !== ED ? ED : DD.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let ID = 1; ID < Math.max(DD.length, TD.length); ID++) {
          var uD, yD;
          const ED = null !== (uD = DD[ID]) && void 0 !== uD ? uD : vD[ID],
            cD = null !== (yD = TD[ID]) && void 0 !== yD ? yD : vD[ID];
          if (void 0 === ED || void 0 === cD) return !1;
          if ((!kD || null === sD(ED, aD)) && nD(ED) !== nD(cD)) return !1
        }
        return !0
      }
      const wD = {
          giveItem: [void 0, void 0, "1"]
        },
        MD = {
          giveItem: 1,
          applyEffect: 1
        },
        AD = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        PD = /`([^`\n]+)`/g,
        ND = 1e3;

      function GD(DD, ED) {
        if (null === ED || void 0 === ED || DD.length > ND || !DD.includes("api.")) return null;
        const aD = new Set([...DD.matchAll(mD.d)].map((DD => {
          let [ED] = DD;
          return ED
        })));
        if (aD.size > 1 || 0 === aD.size && !AD.test(DD)) return null;
        const cD = 1 === aD.size ? [...aD][0] : "onPlayerJoin",
          kD = iD(ED.constants);
        for (const [, ID] of DD.matchAll(PD))
          for (const DD of ID.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var TD;
            const aD = DD[1],
              uD = Object.hasOwn(MD, aD) ? MD[aD] : void 0,
              yD = void 0 === uD ? null : nD(ID, DD.index + DD[0].length),
              SD = null === yD || void 0 === uD ? null : sD(yD[uD], kD);
            if (null === SD) continue;
            const CD = (null !== (TD = ED.calls) && void 0 !== TD ? TD : []).find((DD => {
              var ED;
              return DD.name === aD && (0, mD.h)(DD.where) === cD && (null === (ED = DD.strings[0]) || void 0 === ED ? void 0 : ED.trim().toLowerCase()) === SD.trim().toLowerCase()
            }));
            var vD;
            if (void 0 !== CD) return {
              where: CD.where,
              line: null !== (vD = CD.line) && void 0 !== vD ? vD : null,
              text: CD.strings[0]
            }
          }
        return null
      }
      const tD = 4,
        KD = 2,
        HD = 50;

      function QD(DD) {
        var ED, aD;
        if (null === DD || void 0 === DD) return null;
        const cD = (null !== (ED = DD.calls) && void 0 !== ED ? ED : []).flatMap((DD => {
            let {
              name: ED,
              strings: aD,
              where: cD
            } = DD;
            return "onPlayerJoin" !== (0, mD.h)(cD) || void 0 === aD[0] ? [] : "giveItem" === ED ? [aD[0]] : "applyEffect" === ED ? [`the ${aD[0]} effect`] : []
          })),
          kD = (null !== (aD = DD.messages) && void 0 !== aD ? aD : []).filter((DD => {
            let {
              where: ED
            } = DD;
            return "onPlayerJoin" === (0, mD.h)(ED)
          })).slice(0, KD).map((DD => {
            let {
              text: ED
            } = DD;
            return JSON.stringify(ED.length > HD ? `${ED.slice(0,HD-1).trimEnd()}\u2026` : ED)
          })),
          TD = [...new Set(cD)].slice(0, tD),
          vD = [...0 === TD.length ? [] : [`gives ${rD(TD)}`], ...0 === kD.length ? [] : [`says ${rD(kD)}`]];
        return 0 === vD.length ? null : vD.join(", and ")
      }

      function rD(DD) {
        var ED;
        return DD.length <= 1 ? null !== (ED = DD[0]) && void 0 !== ED ? ED : "" : `${DD.slice(0,-1).join(", ")} and ${DD[DD.length-1]}`
      }
      const qD = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function BD(DD) {
        return new Set(DD.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((DD => "" === DD || qD.has(DD) ? [] : /^(?:minutes?|mins?)$/.test(DD) ? ["min"] : /^(?:seconds?|secs?)$/.test(DD) ? ["sec"] : [DD.length > 3 && DD.endsWith("s") && !DD.endsWith("ss") ? DD.slice(0, -1) : DD])))
      }

      function JD(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const cD = BD(DD),
          mD = BD(ED);
        return cD.size >= 2 && cD.size >= aD * mD.size && [...cD].every((DD => mD.has(DD)))
      }

      function RD(DD) {
        var ED, aD;
        return void 0 === DD ? null : null !== (ED = null === (aD = /\bapi\.(\w+)/.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
      }
      const XD = .7,
        oD = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        LD = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function xD(DD, ED, aD, TD, ID) {
        var uD, SD;
        if (null === DD || null === ED || null === ID || void 0 === ID || DD.length > cD.r) return null;
        const CD = (null !== (uD = ID.messages) && void 0 !== uD ? uD : []).filter((DD => !DD.text.includes("\u2026"))),
          FD = iD(ID.constants),
          jD = [];
        for (const cD of DD.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const ED = cD[1],
            aD = Object.hasOwn(kD, ED) ? kD[ED] : void 0,
            mD = void 0 === aD ? null : nD(DD, cD.index + cD[0].length),
            TD = null === mD || void 0 === aD ? null : sD(mD[aD], FD);
          null !== TD && jD.push({
            name: ED,
            text: TD
          })
        }
        if (/\breplace\b/i.test(ED)) {
          var VD, eD, bD;
          const DD = null === (VD = /`([^`\n]+)`/.exec(ED)) || void 0 === VD || null === (eD = VD[1]) || void 0 === eD ? void 0 : eD.replace(/\s+/g, " ").trim(),
            aD = void 0 === DD ? void 0 : CD.find((ED => void 0 !== ED.line && ED.line.replace(/\s+/g, " ").trim() === DD));
          return void 0 !== aD && 1 === jD.length && RD(aD.line) === jD[0].name && JD(jD[0].text, aD.text, XD) && vD(jD[0].text) !== vD(aD.text) ? {
            kind: "sameWords",
            where: aD.where,
            line: null !== (bD = aD.line) && void 0 !== bD ? bD : null,
            text: aD.text
          } : null
        }
        const WD = new Set(ID.callbacks.map((DD => {
            let {
              name: ED
            } = DD;
            return ED
          }))),
          wD = new Set([...ED.matchAll(mD.d)].map((DD => {
            let [ED] = DD;
            return ED
          })).filter((DD => WD.has(DD))));
        if (1 !== wD.size) return null;
        const MD = [...wD][0],
          AD = CD.filter((DD => (0, mD.h)(DD.where) === MD));
        for (const {
            name: cD,
            text: mD
          }
          of jD) {
          const DD = AD.find((DD => RD(DD.line) === cD && JD(mD, DD.text) && vD(mD) !== vD(DD.text)));
          var PD;
          if (void 0 !== DD) return {
            kind: "sameWords",
            where: DD.where,
            line: null !== (PD = DD.line) && void 0 !== PD ? PD : null,
            text: DD.text
          }
        }
        const ND = AD.find((DD => void 0 !== DD.line && /\bapi\.sendMessage\b/.test(DD.line))),
          GD = oD.test(`${null!==aD&&void 0!==aD?aD:""}\n${TD}`);
        var tD;
        if ("onPlayerJoin" === MD && void 0 !== ND && GD && jD.some((DD => {
            let {
              name: ED
            } = DD;
            return "sendMessage" === ED
          }))) return {
          kind: "secondMessage",
          where: ND.where,
          line: null !== (tD = ND.line) && void 0 !== tD ? tD : null,
          text: ND.text
        };
        const KD = (null !== (SD = ID.calls) && void 0 !== SD ? SD : []).filter((DD => "giveItem" === DD.name && (0, mD.h)(DD.where) === MD && void 0 !== DD.strings[0]));
        return LD.test(null !== aD && void 0 !== aD ? aD : "") && DD.split("\n").some((DD => /\bapi\.giveItem\s*\(/.test(DD) && null !== yD(DD, ED, ID, !0))) && KD.length > 0 ? {
          kind: "gives",
          where: MD,
          items: [...new Set(KD.map((DD => DD.strings[0])))]
        } : null
      }

      function iD(DD) {
        return new Map(DD.flatMap((DD => {
          var ED;
          let {
            name: aD,
            value: cD
          } = DD;
          const mD = null === (ED = /^(["'`])(.*)\1$/.exec(cD)) || void 0 === ED ? void 0 : ED[2];
          return void 0 === mD ? [] : [
            [aD, mD]
          ]
        })))
      }
    },
    10305: (DD, ED, aD) => {
      aD.d(ED, {
        c: () => mD,
        d: () => cD,
        h: () => kD,
        i: () => TD,
        l: () => vD
      });
      const cD = /\b(?:on[A-Z]\w*|tick)\b/g,
        mD = /tick|loop|update/i;

      function kD(DD) {
        return DD.split(" > ")[0].trim()
      }

      function TD(DD) {
        return DD.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((DD => DD.split(">").map((DD => DD.trim()))))
      }

      function vD(DD) {
        var ED;
        const aD = DD.trim(),
          cD = null === (ED = /^\((.*)\)$/.exec(aD)) || void 0 === ED ? void 0 : ED[1];
        if (void 0 === cD) return aD;
        let mD = 0;
        for (const kD of cD)
          if (mD += "(" === kD ? 1 : ")" === kD ? -1 : 0, mD < 0) return aD;
        return cD.trim()
      }
    },
    10298: (DD, ED, aD) => {
      aD.d(ED, {
        b: () => ND,
        e: () => GD
      });
      var cD = aD(10271),
        mD = aD(8662);
      const kD = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        TD = /(<=|>=|<|>)\s*$/,
        vD = /^\s*(<=|>=|<|>)(?![<>=])/,
        nD = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        sD = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        ID = 50,
        uD = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function yD(DD) {
        return kD.test(DD.split(".").pop())
      }

      function SD(DD, ED, aD) {
        let cD = 0,
          mD = ED;
        for (; mD >= 0 && mD < DD.length; mD += aD) {
          const ED = DD[mD],
            kD = 1 === aD ? ")]}" : "([{";
          if ((1 === aD ? "([{" : ")]}").includes(ED)) cD++;
          else if (kD.includes(ED)) {
            if (0 === cD) break;
            cD--
          } else if (0 === cD) {
            const cD = 1 === aD ? DD.slice(mD, mD + 2) : DD.slice(mD - 1, mD + 1),
              kD = ">" === ED && "=" === DD[mD - 1];
            if ("&&" === cD || "||" === cD || "?:,;".includes(ED) || "=" === ED && "<=" !== cD && ">=" !== cD || kD) break;
            if ("!" === ED && -1 === aD && "=" !== DD[mD + 1]) return null
          }
        }
        const kD = (1 === aD ? DD.slice(ED, mD) : DD.slice(mD + 1, ED + 1)).trim();
        return "" === kD || kD.includes("\u2026") || 0 !== cD ? null : kD
      }
      const CD = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        FD = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        jD = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        VD = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function eD(DD) {
        return DD.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function bD(DD) {
        const ED = eD(DD);
        return /^(?:cost|price)$/.test(ED.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(ED[0]) || /^(?:needed|required)$/.test(ED.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const WD = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const wD = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        MD = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function AD(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          TD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (ED.length > ID) return null;
        if (cD) return {
          hint: `a bigger ${DD} makes \`${ED}\` true later, so it lasts longer`,
          ...CD
        };
        const vD = `a bigger ${DD} makes \`${ED}\` true ${aD?"more":"less"} often`,
          nD = function(DD, ED, aD, cD) {
            var mD, kD;
            if (null === ED || ! function(DD) {
                const ED = eD(DD);
                return ED.includes("void") || ED.includes("height") || "y" === ED.at(-1) && ED.some((DD => MD.test(DD)))
              }(DD) || !wD.test(ED)) return null;
            const [TD, vD] = cD ? ["sooner", "later"] : ["later", "sooner"], nD = null !== aD && /^-?\d+(?:\.\d+)?$/.test(aD.trim()) ? Number(aD) : null, sD = null !== (mD = null === aD || void 0 === aD || null === (kD = aD.trim().split(".")[1]) || void 0 === kD ? void 0 : kD.length) && void 0 !== mD ? mD : 0, ID = DD => Number(((null !== nD && void 0 !== nD ? nD : 0) + DD).toFixed(sD)), uD = null === nD ? "" : ` (${ID(3)} ${TD} than ${nD}, ${ID(-3)} ${vD})`;
            return {
              bigger: `higher = players are caught ${TD}`,
              smaller: `lower = players are caught ${vD}`,
              example: uD
            }
          }(DD, mD, kD, aD !== TD);
        var sD;
        return null === nD ? aD && null !== mD && VD.test(mD) ? {
          hint: vD,
          ...jD
        } : {
          hint: vD,
          ...null !== (sD = bD(DD)) && void 0 !== sD ? sD : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${vD}: ${nD.bigger}${nD.example}`,
          bigger: nD.bigger,
          smaller: nD.smaller
        }
      }

      function PD(DD, ED) {
        const aD = (0, cD.g)(DD);
        if (function(DD, ED) {
            const aD = new RegExp(`^\\s*${(0,cD.g)(DD)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...ED.matchAll(/\bsetTimeout\s*\(/g)].some((DD => {
              const cD = function(DD, ED) {
                let aD = 0,
                  cD = null,
                  mD = -1;
                for (let kD = ED; kD < DD.length; kD++) {
                  const ED = DD[kD];
                  if (null !== cD) "\\" === ED ? kD++ : ED === cD && (cD = null);
                  else if ('"' === ED || "'" === ED || "`" === ED) cD = ED;
                  else if ("([{".includes(ED)) aD++;
                  else if (")]}".includes(ED)) {
                    if (0 === aD) return -1 === mD ? null : DD.slice(mD + 1, kD);
                    aD--
                  } else "," === ED && 0 === aD && (mD = kD)
                }
                return null
              }(ED, DD.index + DD[0].length);
              return null !== cD && aD.test(cD)
            }))
          }(DD, ED)) return {
          hint: `a bigger ${DD} makes the wait before it runs longer`,
          ...FD
        };
        const mD = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${aD}(?![\\w$])(?!\\s*[/-])`);
        return yD(DD) && mD.test(ED) ? {
          hint: `a bigger ${DD} makes it last longer`,
          ...CD
        } : null
      }

      function ND(DD, ED) {
        var aD;
        return null !== (aD = function(DD, ED, aD) {
          const kD = `${(0,cD.g)(DD)}(?![\\w$])`,
            ID = DD => (0, mD.g)(DD, new RegExp(kD), mD.l).length > 0;
          for (const cD of (0, mD.g)(ED, new RegExp(kD, "g"), mD.l)) {
            const kD = ED.slice(0, cD.index),
              CD = ED.slice(cD.index + DD.length),
              FD = (0, mD.g)(kD, TD, (0, mD.j)("<>=!"))[0];
            if (void 0 !== FD && nD.test(CD)) {
              const cD = FD[1],
                mD = SD(ED, kD.length - FD[0].length - 1, -1);
              if (null !== mD && !ID(mD)) {
                const ED = cD.startsWith(">") && yD(DD) && uD.test(mD);
                return AD(DD, `${mD} ${cD} ${DD}`, cD.startsWith("<"), ED, mD, aD, WD.test(CD))
              }
            }
            const jD = vD.exec(CD);
            if (null !== jD && sD.test(kD)) {
              const mD = jD[1],
                kD = SD(ED, cD.index + DD.length + jD[0].length, 1);
              if (null !== kD && !ID(kD)) return AD(DD, `${DD} ${mD} ${kD}`, mD.startsWith(">"), !1, kD, aD, WD.test(CD))
            }
          }
          return null
        }(DD, ED, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== aD ? aD : PD(DD, ED)
      }

      function GD(DD, ED) {
        var aD, cD;
        return null !== (aD = null === (cD = ND(DD, ED, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === cD ? void 0 : cD.hint) && void 0 !== aD ? aD : null
      }
    },
    10296: (DD, ED, aD) => {
        aD.d(ED, {
          A: () => FD,
          E: () => jD,
          H: () => fD,
          I: () => eD,
          b: () => CD,
          e: () => ID,
          f: () => iD,
          g: () => XD,
          h: () => nD,
          l: () => HD,
          m: () => rD,
          q: () => MD,
          u: () => ZD,
          x: () => JD
        });
        var cD = aD(10298),
          mD = aD(10300),
          kD = aD(10310);
        const TD = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          vD = /[\u0000-\u001f\u007f-\u009f]/g;

        function nD(DD, ED) {
          const aD = DD.replace(TD, "").replace(vD, " ").replace(/\s+/g, " ").trim();
          return aD.length > ED ? `${sD(aD,ED-1).trimEnd()}\u2026` : aD
        }

        function sD(DD, ED) {
          const aD = DD.charCodeAt(ED - 1);
          return DD.slice(0, aD >= 55296 && aD <= 56319 ? ED - 1 : ED)
        }

        function ID(DD, ED) {
          return DD.length <= ED ? DD : `${sD(DD,Math.max(0,ED-1))}\u2026`
        }
        const uD = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          yD = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          SD = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function CD(DD) {
          var ED, aD, cD, mD;
          const kD = nD(DD, 1 / 0);
          if ("" === kD) return "empty";
          const TD = null !== (ED = null === (aD = kD.match(uD)) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0,
            vD = null !== (cD = null === (mD = kD.match(SD)) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0;
          return TD > 0 && (yD.test(kD) ? TD >= vD : TD >= 2 && TD > vD) ? "updateNotes" : "description"
        }

        function FD(DD) {
          return `game-text-${DD}`
        }

        function jD() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const VD = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function eD(DD, ED) {
          let aD = ED;
          for (let cD = ""; aD !== cD;) cD = aD, aD = aD.replace(VD, "");
          return `<${DD}>\n${aD}\n</${DD}>`
        }
        const bD = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          WD = .15,
          wD = 100,
          MD = "Messages my game sends";

        function AD(DD) {
          return DD.map((DD => {
                let {
                  text: ED,
                  where: aD,
                  line: cD
                } = DD;
                return void 0 === cD ? `- ${aD}: ${JSON.stringify(ID(ED,wD))}` : `- ${aD}, current line ${mD=cD,mD.includes("`")?`\`\` ${mD} \`\``: `\`${mD}\``
              }
              `;var mD}))}const PD=/[<>*/%+]|-\s*[\w(]|[!=]==?/,ND=.2;function GD(DD){return DD>=1e3?Math.round(DD/100)/10+"k":String(DD)}function tD(DD,ED){return DD.length>ED?`
              $ {
                sD(DD, ED - 2)
              }
              \u2026.
              `:DD}function KD(DD,ED,aD){const cD=[];let mD=0;for(const[kD,TD]of DD.entries()){const vD=DD.length-kD-1,nD=vD>0?aD(vD).length+1:0;if(mD+TD.length+1+nD>ED){const mD=DD.length-kD;return 0===cD.length&&aD(mD).length>ED?[]:[...cD,aD(mD)]}cD.push(TD),mD+=TD.length+1}return cD}const HD=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),QD=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],rD=Object.fromEntries(QD.map((DD=>{let{callback:ED,params:aD}=DD;return[ED,aD]}))),qD=2;function BD(DD,ED){const aD=[];for(const cD of(null!==ED&&void 0!==ED?ED:[]).slice(0,qD)){if(null===cD)break;aD.push(cD)}return 0===aD.length?DD:`
              $ {
                DD
              }($ {
                aD.join(", ")
              })`}function JD(DD,ED){let aD=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const cD=new Map(DD.callbacks.map((DD=>{let{name:ED,params:aD}=DD;return[ED,aD]}))),mD=[...ED,...cD.keys()].join(" "),kD=QD.filter((DD=>{let{callback:ED,pattern:kD,isOnlyDefined:TD}=DD;return(!aD||"tick"!==ED)&&(cD.has(ED)||!0!==TD&&(void 0===kD||kD.test(mD)))})),TD=XD(DD),vD=kD.map((DD=>{let{callback:ED,action:aD,params:mD}=DD;const kD=cD.has(ED),vD=cD.get(ED),nD=BD(ED,kD?vD:mD),sD=kD&&0===(null===vD||void 0===vD?void 0:vD.length)&&mD.length>0?`, add its parameter$ {
                1 === mD.length ? "" : "s"
              }
              $ {
                mD.join(", ")
              }
              `:"";return`
              $ {
                nD
              }($ {
                  aD
                }
                $ {
                  kD || TD ? "" : ", not in my code yet"
                }
                $ {
                  sD
                })`})),nD=aD?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                vD.join(", ")
              }.$ {
                nD
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const RD=/past \d+k characters|don'
              t parse / ;

              function XD(DD) {
                return DD.omitted.some((DD => RD.test(DD)))
              }
              const oD = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), LD = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, xD = /snapshot|balance|heartbeat|periodic|autosave/i;

              function iD(DD, ED, aD) {
                var cD;
                const mD = (null !== (cD = null === aD || void 0 === aD ? void 0 : aD.events) && void 0 !== cD ? cD : []).filter((ED => ED.isLiteralType && ED.eventType.toLowerCase() === DD.toLowerCase()));
                return mD.length > 0 && mD.every((DD => {
                  let {
                    where: ED,
                    guard: aD
                  } = DD;
                  const cD = ED.split(" > ")[0];
                  return oD.has(cD) || "tick" === ED && (null === aD || LD.test(aD))
                })) ? "timed" : xD.test(DD) || xD.test(ED) ? "named" : null
              }

              function zD(DD) {
                return `fires when: ${DD.where}${null===DD.guard?"":` if ${DD.guard}`}`
              }

              function fD(DD, ED, aD) {
                var mD;
                let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED.length;
                const vD = DD => Math.floor(aD * bD[DD]),
                  nD = [],
                  sD = DD.sources.map((DD => `${DD.name} (${GD(DD.chars)} characters)`)),
                  uD = `Code: ${GD(DD.totalChars)} characters, ${DD.codeBlockCount} code block${1===DD.codeBlockCount?"":"s"}, ${DD.style}. Largest: ${sD.join(", ")}.`;
                nD.push(tD(uD, vD("sources")));
                const yD = new Map;
                for (const cD of DD.events) {
                  var SD;
                  const DD = cD.isLiteralType ? cD.eventType : `(${cD.eventType})`;
                  yD.set(DD, [...null !== (SD = yD.get(DD)) && void 0 !== SD ? SD : [], cD])
                }
                const CD = new Map([...yD].map((DD => {
                    let [ED, aD] = DD;
                    return [ED.toLowerCase(), {
                      eventType: ED,
                      events: aD
                    }]
                  }))),
                  FD = new Set;
                let jD = !1;
                const VD = DD => {
                    const ED = yD.has(DD) ? {
                      eventType: DD,
                      events: yD.get(DD)
                    } : CD.get(DD.toLowerCase());
                    return void 0 === ED ? jD = !0 : FD.add(ED.eventType), ED
                  },
                  eD = ED.slice(0, TD).map((DD => {
                    let {
                      eventType: ED
                    } = DD;
                    const aD = VD(ED);
                    return void 0 === aD ? `- ${ED}: not in the current code` : `- ${ED}: ${function(DD){const ED=DD.map(zD),aD=[...new Set(DD.flatMap((DD=>null===DD.numberExpression?[]:[DD.numberExpression])))],cD=[...new Set(DD.flatMap((DD=>null===DD.valueExpression?[]:[DD.valueExpression])))];return[...ED,...cD.length>0?[`value = ${cD.join(" or ")}`]:[],...aD.length>0?[`number = ${aD.join(" or ")}`]:[],...DD.some((DD=>!DD.hasPosition))?[]:["with a position"]].join("; ")}(aD.events)}`
                  }));
                for (const {
                    eventType: cD
                  }
                  of ED.slice(TD)) VD(cD);
                eD.length > 0 && nD.push("Events in my data, and where my code sends them:", ...KD(eD, vD("events"), (DD => `- and ${DD} more`)));
                const QD = [...yD.keys()].filter((DD => !FD.has(DD) && (!jD || yD.get(DD).some((DD => DD.isLiteralType)))));
                if (QD.length > 0) {
                  const DD = `Events my code already sends that my data doesn't show yet, so they are built already: ${QD.join(", ")}.`;
                  nD.push(tD(DD, vD("codeOnlyEvents")))
                }
                if (DD.analyticsHelpers.length > 0 && nD.push(`My code sends events through its own function${1===DD.analyticsHelpers.length?"":"s"} ${DD.analyticsHelpers.join(", ")}.`), nD.push(DD.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), DD.callbacks.length > 0) {
                  const ED = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${DD.callbacks.map((DD=>{const ED=[HD.get(DD.name),DD.chars>0?`${GD(DD.chars)} characters`:void 0].filter((DD=>void 0!==DD)),aD=BD(DD.name,DD.params);return ED.length>0?`${aD} (${ED.join(", ")})`:aD})).join(", ")}.`;
                  nD.push(tD(ED, vD("callbacks")))
                } else nD.push("My code defines no game callbacks.");
                const rD = null !== (mD = DD.messages) && void 0 !== mD ? mD : [];
                let qD = vD("playerText");
                if (rD.length > 0) {
                  const DD = [`${MD} players, with where and its current line if known:`, ...KD(AD(rD), Math.floor(aD * WD), (DD => `- and ${DD} more`))];
                  nD.push(...DD), qD -= DD.join("\n").length + 1
                }
                const JD = rD.map((DD => {
                    let {
                      text: ED
                    } = DD;
                    return ED.toLowerCase()
                  })),
                  RD = DD.playerText.filter((DD => {
                    const ED = DD.toLowerCase().trim();
                    return !JD.some((DD => DD.includes(ED)))
                  })).map((DD => `- ${JSON.stringify(ID(DD,wD))}`)),
                  XD = rD.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                RD.length > 0 && qD > XD.length && nD.push(XD, ...KD(RD, qD, (DD => `- and ${DD} more`)));
                const oD = 0 === DD.omitted.length ? null : tD(`Left out of this summary of my code: ${DD.omitted.join("; ")}.`, vD("notes")),
                  LD = aD - nD.join("\n").length - 1 - (null === oD ? 0 : oD.length + 1);
                return nD.push(... function(DD, ED) {
                  let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED;
                  const mD = DD.map((DD => {
                      let {
                        name: ED,
                        value: aD,
                        declaredWith: cD
                      } = DD;
                      const mD = (0, kD.k)(ED);
                      return null !== mD ? `${mD.object} { ${mD.key}: ${aD} }` : `${void 0===cD?"":`${cD} `}${ED} = ${aD}`
                    })),
                    TD = DD.map((DD => void 0 === DD.usedIn ? null : (0, cD.e)(DD.name, DD.usedIn, DD.value))),
                    vD = ED => null !== TD[ED] ? 2 : Number(PD.test(DD[ED].usedIn)),
                    nD = DD.map(((DD, ED) => ({
                      index: ED,
                      usedIn: DD.usedIn
                    }))).filter((DD => {
                      let {
                        usedIn: ED
                      } = DD;
                      return void 0 !== ED
                    })).sort(((DD, ED) => vD(DD.index) - vD(ED.index) || ED.index - DD.index)),
                    sD = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let cD = 0; cD < nD.length; cD++) {
                    const aD = new Set(nD.slice(0, cD).map((DD => {
                        let {
                          index: ED
                        } = DD;
                        return ED
                      }))),
                      kD = DD.map(((DD, ED) => {
                        if (void 0 === DD.usedIn || aD.has(ED)) return `- ${mD[ED]}`;
                        const cD = TD[ED];
                        return null === cD ? `- ${mD[ED]}, used in: ${DD.usedIn}` : `- ${mD[ED]}, used in: ${DD.usedIn.replace(/;$/,"")}. So ${cD}`
                      }));
                    if ([sD, ...kD].join("\n").length <= ED) return [sD, ...kD]
                  }
                  const ID = KD(mD, Math.min(ED, aD) - 40, (DD => `and ${DD} more`));
                  return 0 === ID.length ? [] : [`Constants my code is tuned by: ${hD(ID).join("; ")}.`]
                }(DD.constants, Math.max(vD("constants"), Math.min(LD, Math.floor(aD * ND))), vD("constants"))), null !== oD && nD.push(oD), nD
              }
              const lD = /^(.+?) \{ (.*) \}$/;

              function hD(DD) {
                const ED = [];
                let aD = null;
                for (const mD of DD) {
                  var cD;
                  const DD = lD.exec(mD);
                  null === DD || (null === (cD = aD) || void 0 === cD ? void 0 : cD.object) !== DD[1] ? (aD = null === DD ? null : {
                    object: DD[1],
                    properties: [DD[2]]
                  }, ED.push(mD)) : (aD.properties.push(DD[2]), ED[ED.length - 1] = `${aD.object} { ${aD.properties.join(", ")} }`)
                }
                return ED
              }
              const YD = 8, UD = 4, pD = 4, gD = 60;

              function ZD(DD, ED) {
                var aD, cD, kD;
                const TD = [],
                  vD = ED.slice(0, YD).map((DD => {
                    let {
                      eventType: ED,
                      values: aD
                    } = DD;
                    const cD = (null !== aD && void 0 !== aD ? aD : []).filter((DD => "" !== DD)),
                      mD = cD.slice(0, UD).join(", ");
                    return 0 === cD.length ? ED : `${ED} (${mD}${cD.length>UD?", \u2026":""})`
                  })),
                  nD = new Set(ED.map((DD => {
                    let {
                      eventType: ED
                    } = DD;
                    return ED.toLowerCase()
                  }))),
                  sD = (null !== (aD = null === DD || void 0 === DD ? void 0 : DD.events) && void 0 !== aD ? aD : []).filter((DD => DD.isLiteralType && !nD.has(DD.eventType.toLowerCase()))).map((DD => DD.eventType)),
                  uD = [...vD, ...new Set(sD)].slice(0, YD + 2);
                uD.length > 0 && TD.push(`- Logs these custom events: ${uD.join(", ")}.`);
                const yD = (0, mD.D)(DD);
                if (null !== yD && TD.push(`- When a player joins (onPlayerJoin), my code already ${yD}.`), null !== DD && 0 === (null !== (cD = null === (kD = DD.messages) || void 0 === kD ? void 0 : kD.length) && void 0 !== cD ? cD : 0)) {
                  const ED = DD.playerText.slice(0, pD).map((DD => JSON.stringify(ID(DD, gD))));
                  ED.length > 0 && TD.push(`- Already shows players messages like ${ED.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return TD
              }
            }, 10310: (DD, ED, aD) => {
              aD.d(ED, {
                d: () => nD,
                f: () => MD,
                j: () => jD,
                k: () => vD,
                n: () => mD,
                p: () => TD,
                r: () => SD,
                t: () => ID,
                u: () => yD,
                w: () => sD
              });
              const cD = [{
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
                mD = new Set(cD.map((DD => {
                  let {
                    call: ED
                  } = DD;
                  return /^api\.(\w+)/.exec(ED)[1]
                }))),
                kD = "Game API calls";

              function TD() {
                return [`${kD}, the only ones your code may use (playerId: the player, as my callback names it):`, ...cD.map((DD => {
                  let {
                    call: ED,
                    does: aD
                  } = DD;
                  return `- \`${ED}\`: ${aD}`
                }))]
              }

              function vD(DD) {
                const ED = DD.lastIndexOf(".");
                return -1 === ED ? null : {
                  object: DD.slice(0, ED),
                  key: DD.slice(ED + 1)
                }
              }

              function nD(DD) {
                const ED = new Map;
                for (const {
                    name: kD
                  }
                  of DD) {
                  var aD, cD, mD;
                  const DD = null !== (aD = null === (cD = vD(kD)) || void 0 === cD ? void 0 : cD.key) && void 0 !== aD ? aD : kD;
                  ED.set(DD, (null !== (mD = ED.get(DD)) && void 0 !== mD ? mD : 0) + 1)
                }
                return ED
              }

              function sD(DD, ED) {
                var aD;
                const cD = null === (aD = vD(DD)) || void 0 === aD ? void 0 : aD.key;
                return void 0 !== cD && 1 === ED.get(cD) ? cD : null
              }

              function ID(DD) {
                const ED = DD.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(ED) ? Number(ED.replace(/_/g, "")) : null
              }

              function uD(DD) {
                const {
                  name: ED,
                  value: aD,
                  declaredWith: cD,
                  isOwnLine: mD
                } = DD;
                if (void 0 === cD || !0 !== mD || aD.includes("\u2026") || /^["'`]/.test(aD)) return null;
                const kD = vD(ED);
                return null === kD ? `${cD} ${ED} = ${aD}` : `${kD.key}: ${aD},`
              }

              function yD(DD) {
                return null === DD || void 0 === DD ? null : new Map(DD.constants.flatMap((DD => {
                  const ED = uD(DD);
                  return null === ED ? [] : [
                    [DD.name, ED]
                  ]
                })))
              }

              function SD(DD) {
                const ED = uD(DD);
                if (null === ED) return null;
                const aD = vD(DD.name);
                return `current line \`${ED}\`${null===aD?"":` inside \`${aD.object}\``}`
              }
              const CD = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                FD = 200;

              function jD(DD) {
                const ED = DD.length > FD ? null : CD.exec(DD.trim());
                return null === ED ? null : {
                  path: ED[2],
                  value: ED[3].trim()
                }
              }
              const VD = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                eD = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                bD = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                WD = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                wD = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function MD(DD, ED, aD, cD) {
                var mD, kD, TD;
                let nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const sD = DD.split("\n").filter((DD => "" !== DD.trim())),
                  ID = 1 === sD.length ? sD[0].trim() : "",
                  uD = ID.length > FD ? null : CD.exec(ID);
                if (null === uD) return {
                  code: DD,
                  where: ED
                };
                const [, yD, SD, jD] = uD, MD = vD(SD), PD = null !== (mD = null === MD || void 0 === MD ? void 0 : MD.key) && void 0 !== mD ? mD : SD, ND = `${PD}: ${jD.trim()},`, GD = null === ED || null === (kD = bD.exec(ED)) || void 0 === kD ? void 0 : kD[1];
                if (null !== MD && void 0 !== GD && !AD(GD, MD.object)) return {
                  code: DD,
                  where: ED
                };
                if (null !== ED && (null === (TD = VD.exec(ED)) || void 0 === TD ? void 0 : TD[1]) === PD) return {
                  code: ND,
                  where: ED
                };
                const tD = null === ED ? null : eD.exec(ED);
                if (null === MD && void 0 === yD && (null === tD || void 0 === tD ? void 0 : tD[2]) === SD) return {
                  code: `${tD[1]} ${SD} = ${jD.trim()}`,
                  where: ED
                };
                if (null === MD || !0 !== (null === aD || void 0 === aD ? void 0 : aD.has(SD))) return {
                  code: DD,
                  where: ED
                };
                if (!(null === ED || /\breplace the line\b/i.test(ED) || [...ED.matchAll(wD)].some((DD => {
                    let [ED] = DD;
                    return AD(ED, MD.object)
                  })))) return {
                  code: DD,
                  where: ED
                };
                const KD = null === nD || void 0 === nD ? void 0 : nD.get(SD),
                  HD = null === ED ? null : WD.exec(ED),
                  QD = void 0 !== KD && KD.startsWith(`${PD}:`) ? KD : null !== HD && HD[1] === SD ? `${PD}: ${HD[2].trim()},` : null;
                return null !== QD ? {
                  code: ND,
                  where: `${cD("Replace the line")} \`${QD}\` ${cD("inside")} \`${MD.object}\``
                } : {
                  code: ND,
                  where: void 0 === GD ? `${cD("Replace the line starting")} \`${PD}:\` ${cD("inside")} \`${MD.object}\`` : ED
                }
              }

              function AD(DD, ED) {
                return DD === ED || ED.startsWith(`${DD}.`)
              }
            }, 10271: (DD, ED, aD) => {
              aD.d(ED, {
                B: () => bD,
                C: () => wD,
                G: () => eD,
                H: () => uD,
                J: () => sD,
                N: () => SD,
                d: () => CD,
                e: () => vD,
                g: () => TD,
                j: () => FD,
                n: () => yD,
                p: () => ID,
                q: () => kD,
                r: () => mD,
                t: () => WD,
                u: () => MD,
                y: () => jD
              });
              var cD = aD(8662);
              const mD = 2e3,
                kD = 2e4;

              function TD(DD) {
                return DD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function vD(DD) {
                return DD.replace(/\$/g, "\\$")
              }
              const nD = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function sD(DD, ED) {
                nD.lastIndex = ED;
                const aD = nD.exec(DD);
                return aD.index + aD[0].length
              }

              function ID(DD) {
                return (0, cD.z)(DD, /\s+/g, (0, cD.t)(".!?")).flatMap((DD => DD.split("\n")))
              }

              function uD(DD, ED) {
                let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED;
                const cD = [...DD.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((DD => DD.index)),
                  mD = cD.filter((DD => DD < ED)),
                  kD = cD.find((DD => DD >= aD));
                return [0 === mD.length ? 0 : mD.at(-1) + 1, void 0 === kD ? DD.length : kD + 1]
              }

              function yD(DD, ED) {
                const aD = DD.charCodeAt(ED - 1);
                return DD.slice(0, ED > 0 && ED < DD.length && aD >= 55296 && aD <= 56319 ? ED - 1 : ED)
              }

              function SD(DD, ED) {
                return `${ED}${DD.replace(/\\/g,"\\\\").split(ED).join(`\\${ED}`)}${ED}`
              }

              function CD(DD) {
                return DD.charAt(0).toUpperCase() + DD.slice(1)
              }

              function FD(DD) {
                return Math.round(DD).toLocaleString("en-US")
              }

              function jD(DD) {
                return DD.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((DD => "" !== DD))
              }
              const VD = 3;

              function eD(DD, ED) {
                return jD(DD).filter((DD => DD.length >= VD && !/\d/.test(DD))).map((DD => `${DD} ${ED}`))
              }

              function bD(DD) {
                return DD.split(/[\s:_]+/).filter((DD => "" !== DD)).map(TD).join("[`:_\\s]+")
              }

              function WD(DD) {
                return jD(DD.split(".").pop())
              }

              function wD(DD) {
                return DD.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function MD(DD) {
                let ED = null;
                return () => {
                  const aD = ED ??= DD();
                  return aD.catch((() => {
                    ED === aD && (ED = null)
                  })), aD
                }
              }
            }
          };
          Object.freeze(modules);
          for (const DD in modules) Object.freeze(modules[DD]);