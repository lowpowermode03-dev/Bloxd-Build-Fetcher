export const id = 168;
export const ids = [168];
export const modules = {
    10083: (ZZ, fZ, QZ) => {
      QZ.d(fZ, {
        c: () => iZ,
        e: () => NZ,
        f: () => CZ,
        i: () => SZ,
        l: () => VZ,
        m: () => zZ,
        q: () => IZ,
        t: () => rZ,
        w: () => uZ,
        x: () => XZ
      });
      var aZ = QZ(10036),
        sZ = QZ(10085);
      const GZ = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        pZ = new Set(["giveItem", "applyEffect"]);

      function yZ(ZZ) {
        return ZZ.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function rZ(ZZ, fZ) {
        const QZ = [];
        let aZ = 0,
          sZ = null,
          GZ = fZ;
        for (let pZ = fZ; pZ < ZZ.length; pZ++) {
          const fZ = ZZ[pZ];
          if (null !== sZ) "\\" === fZ ? pZ++ : fZ === sZ && (sZ = null);
          else if ('"' === fZ || "'" === fZ || "`" === fZ) sZ = fZ;
          else if ("([{".includes(fZ)) aZ++;
          else if (")]}".includes(fZ)) {
            if (0 === aZ) return QZ.push(ZZ.slice(GZ, pZ).trim()), QZ;
            aZ--
          } else "," === fZ && 0 === aZ && (QZ.push(ZZ.slice(GZ, pZ).trim()), GZ = pZ + 1)
        }
        return null
      }

      function NZ(ZZ, fZ) {
        var QZ, aZ, sZ, GZ;
        const pZ = null !== (QZ = null !== (aZ = null === (sZ = /^\[\s*(.*?)\s*\]$/.exec(null !== ZZ && void 0 !== ZZ ? ZZ : "")) || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== aZ ? aZ : ZZ) && void 0 !== QZ ? QZ : "",
          yZ = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(pZ);
        return null !== yZ ? yZ[2] : null !== (GZ = fZ.get(pZ)) && void 0 !== GZ ? GZ : null
      }

      function gZ(ZZ) {
        const fZ = /\bapi\.\w+\s*\(/.exec(ZZ);
        return null === fZ ? null : rZ(ZZ, fZ.index + fZ[0].length)
      }

      function IZ(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        const pZ = null === (sZ = gZ(fZ)) || void 0 === sZ ? void 0 : sZ[0];
        if (void 0 === ZZ || void 0 === pZ) return !1;
        if (ZZ.replace(/\s+/g, "") === pZ.replace(/\s+/g, "")) return !0;
        const yZ = null === (GZ = aZ.callbacks.find((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return fZ === QZ
          }))) || void 0 === GZ ? void 0 : GZ.params,
          rZ = (null !== yZ && void 0 !== yZ ? yZ : []).filter((ZZ => null !== ZZ && /player|id$|^p$/i.test(ZZ)));
        return void 0 !== yZ && 1 === rZ.length
      }

      function CZ(ZZ, fZ, QZ) {
        let gZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ZZ || null === fZ || null === QZ || void 0 === QZ || ZZ.length > aZ.t || /\breplace\b/i.test(fZ)) return null;
        const CZ = new Set(QZ.callbacks.map((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return fZ
          }))),
          KZ = [...fZ.matchAll(sZ.c)].map((ZZ => {
            let [fZ] = ZZ;
            return fZ
          })).filter((ZZ => CZ.has(ZZ)));
        if (1 !== new Set(KZ).size) return null;
        const vZ = KZ[0],
          uZ = DZ(QZ.constants);
        for (const aZ of ZZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var qZ;
          const fZ = aZ[1],
            CZ = rZ(ZZ, aZ.index + aZ[0].length);
          if (null === CZ) continue;
          const KZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0;
          if (void 0 !== KZ) {
            var zZ;
            const ZZ = NZ(CZ[KZ], uZ),
              aZ = null === ZZ ? void 0 : (null !== (zZ = QZ.messages) && void 0 !== zZ ? zZ : []).find((QZ => {
                var aZ;
                const GZ = void 0 === QZ.line || null === (aZ = /\bapi\.(\w+)/.exec(QZ.line)) || void 0 === aZ ? void 0 : aZ[1];
                return (0, sZ.d)(QZ.where) === vZ && !QZ.text.includes("\u2026") && yZ(QZ.text) === yZ(ZZ) && (void 0 === GZ || GZ === fZ)
              }));
            var hZ;
            if (void 0 !== aZ) return {
              where: aZ.where,
              line: null !== (hZ = aZ.line) && void 0 !== hZ ? hZ : null,
              text: aZ.text
            };
            continue
          }
          if (!pZ.has(fZ)) continue;
          const JZ = CZ.flatMap((ZZ => {
              const fZ = NZ(ZZ, uZ);
              return null === fZ ? [] : [fZ]
            })),
            cZ = 0 === JZ.length ? void 0 : (null !== (qZ = QZ.calls) && void 0 !== qZ ? qZ : []).find((ZZ => ZZ.name === fZ && (0, sZ.d)(ZZ.where) === vZ && ZZ.strings.join("\n") === JZ.join("\n") && (void 0 === ZZ.line || IZ(CZ[0], ZZ.line, vZ, QZ)) && (gZ || void 0 === ZZ.line || nZ(CZ, ZZ.line, uZ, !0))));
          var oZ;
          if (void 0 !== cZ) return {
            where: cZ.where,
            line: null !== (oZ = cZ.line) && void 0 !== oZ ? oZ : null,
            text: cZ.strings.join(", ")
          }
        }
        return null
      }
      const KZ = /^\s*api\.\w+\s*\(/,
        vZ = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function uZ(ZZ, fZ, QZ) {
        if (null === ZZ || ZZ.length > aZ.t) return null;
        const sZ = ZZ.split("\n"),
          GZ = [],
          pZ = [];
        let yZ = "";
        for (const aZ of sZ) {
          const ZZ = qZ(aZ) && !hZ(yZ) ? CZ(aZ, fZ, QZ) : null;
          null !== ZZ && oZ(aZ, ZZ, QZ) ? GZ.push({
            line: aZ.trim(),
            done: ZZ
          }) : pZ.push(aZ), "" === aZ.trim() || /^\s*\/\//.test(aZ) || (yZ = aZ)
        }
        const rZ = pZ.join("\n").trim(),
          NZ = rZ.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          gZ = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(NZ);
        return 0 !== GZ.length && gZ ? {
          code: rZ,
          leftOut: GZ
        } : null
      }

      function qZ(ZZ) {
        const fZ = KZ.exec(ZZ);
        if (null === fZ) return !1;
        const QZ = zZ(ZZ, fZ[0].length);
        return null !== QZ && /^\s*;?\s*(?:\/\/.*)?$/.test(ZZ.slice(QZ + 1))
      }

      function zZ(ZZ, fZ) {
        let QZ = 0,
          aZ = null;
        for (let sZ = fZ; sZ < ZZ.length; sZ++) {
          const fZ = ZZ[sZ];
          if (null !== aZ) "\\" === fZ ? sZ++ : fZ === aZ && (aZ = null);
          else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
          else if ("([{".includes(fZ)) QZ++;
          else if (")]}".includes(fZ)) {
            if (0 === QZ) return sZ;
            QZ--
          }
        }
        return null
      }

      function hZ(ZZ) {
        const fZ = ZZ.replace(/\/\/.*$/, "").trim();
        return vZ.test(fZ) && !/[{;]$/.test(fZ)
      }

      function oZ(ZZ, fZ, QZ) {
        var aZ, sZ;
        if (!pZ.has(null !== (aZ = HZ(ZZ)) && void 0 !== aZ ? aZ : "") || null === fZ.line) return !0;
        const GZ = gZ(ZZ),
          yZ = DZ(null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.constants) && void 0 !== sZ ? sZ : []);
        return null !== GZ && nZ(GZ, fZ.line, yZ)
      }

      function nZ(ZZ, fZ, QZ) {
        var aZ, sZ;
        let GZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const pZ = gZ(fZ);
        if (null === pZ) return !1;
        const yZ = null !== (aZ = JZ[null !== (sZ = HZ(fZ)) && void 0 !== sZ ? sZ : ""]) && void 0 !== aZ ? aZ : [],
          rZ = ZZ => {
            var fZ;
            return null !== (fZ = NZ(ZZ, QZ)) && void 0 !== fZ ? fZ : ZZ.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let gZ = 1; gZ < Math.max(ZZ.length, pZ.length); gZ++) {
          var IZ, CZ;
          const fZ = null !== (IZ = ZZ[gZ]) && void 0 !== IZ ? IZ : yZ[gZ],
            aZ = null !== (CZ = pZ[gZ]) && void 0 !== CZ ? CZ : yZ[gZ];
          if (void 0 === fZ || void 0 === aZ) return !1;
          if ((!GZ || null === NZ(fZ, QZ)) && rZ(fZ) !== rZ(aZ)) return !1
        }
        return !0
      }
      const JZ = {
          giveItem: [void 0, void 0, "1"]
        },
        cZ = {
          giveItem: 1,
          applyEffect: 1
        },
        bZ = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        AZ = /`([^`\n]+)`/g,
        WZ = 1e3;

      function SZ(ZZ, fZ) {
        if (null === fZ || void 0 === fZ || ZZ.length > WZ || !ZZ.includes("api.")) return null;
        const QZ = new Set([...ZZ.matchAll(sZ.c)].map((ZZ => {
          let [fZ] = ZZ;
          return fZ
        })));
        if (QZ.size > 1 || 0 === QZ.size && !bZ.test(ZZ)) return null;
        const aZ = 1 === QZ.size ? [...QZ][0] : "onPlayerJoin",
          GZ = DZ(fZ.constants);
        for (const [, gZ] of ZZ.matchAll(AZ))
          for (const ZZ of gZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var pZ;
            const QZ = ZZ[1],
              IZ = Object.hasOwn(cZ, QZ) ? cZ[QZ] : void 0,
              CZ = void 0 === IZ ? null : rZ(gZ, ZZ.index + ZZ[0].length),
              KZ = null === CZ || void 0 === IZ ? null : NZ(CZ[IZ], GZ);
            if (null === KZ) continue;
            const vZ = (null !== (pZ = fZ.calls) && void 0 !== pZ ? pZ : []).find((ZZ => {
              var fZ;
              return ZZ.name === QZ && (0, sZ.d)(ZZ.where) === aZ && (null === (fZ = ZZ.strings[0]) || void 0 === fZ ? void 0 : fZ.trim().toLowerCase()) === KZ.trim().toLowerCase()
            }));
            var yZ;
            if (void 0 !== vZ) return {
              where: vZ.where,
              line: null !== (yZ = vZ.line) && void 0 !== yZ ? yZ : null,
              text: vZ.strings[0]
            }
          }
        return null
      }
      const LZ = 4,
        eZ = 2,
        MZ = 50;

      function XZ(ZZ) {
        var fZ, QZ;
        if (null === ZZ || void 0 === ZZ) return null;
        const aZ = (null !== (fZ = ZZ.calls) && void 0 !== fZ ? fZ : []).flatMap((ZZ => {
            let {
              name: fZ,
              strings: QZ,
              where: aZ
            } = ZZ;
            return "onPlayerJoin" !== (0, sZ.d)(aZ) || void 0 === QZ[0] ? [] : "giveItem" === fZ ? [QZ[0]] : "applyEffect" === fZ ? [`the ${QZ[0]} effect`] : []
          })),
          GZ = (null !== (QZ = ZZ.messages) && void 0 !== QZ ? QZ : []).filter((ZZ => {
            let {
              where: fZ
            } = ZZ;
            return "onPlayerJoin" === (0, sZ.d)(fZ)
          })).slice(0, eZ).map((ZZ => {
            let {
              text: fZ
            } = ZZ;
            return JSON.stringify(fZ.length > MZ ? `${fZ.slice(0,MZ-1).trimEnd()}\u2026` : fZ)
          })),
          pZ = [...new Set(aZ)].slice(0, LZ),
          yZ = [...0 === pZ.length ? [] : [`gives ${dZ(pZ)}`], ...0 === GZ.length ? [] : [`says ${dZ(GZ)}`]];
        return 0 === yZ.length ? null : yZ.join(", and ")
      }

      function dZ(ZZ) {
        var fZ;
        return ZZ.length <= 1 ? null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : "" : `${ZZ.slice(0,-1).join(", ")} and ${ZZ[ZZ.length-1]}`
      }
      const EZ = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function tZ(ZZ) {
        return new Set(ZZ.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ZZ => "" === ZZ || EZ.has(ZZ) ? [] : /^(?:minutes?|mins?)$/.test(ZZ) ? ["min"] : /^(?:seconds?|secs?)$/.test(ZZ) ? ["sec"] : [ZZ.length > 3 && ZZ.endsWith("s") && !ZZ.endsWith("ss") ? ZZ.slice(0, -1) : ZZ])))
      }

      function iZ(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const aZ = tZ(ZZ),
          sZ = tZ(fZ);
        return aZ.size >= 2 && aZ.size >= QZ * sZ.size && [...aZ].every((ZZ => sZ.has(ZZ)))
      }

      function HZ(ZZ) {
        var fZ, QZ;
        return void 0 === ZZ ? null : null !== (fZ = null === (QZ = /\bapi\.(\w+)/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
      }
      const PZ = .7,
        UZ = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        kZ = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function VZ(ZZ, fZ, QZ, pZ, gZ) {
        var IZ, KZ;
        if (null === ZZ || null === fZ || null === gZ || void 0 === gZ || ZZ.length > aZ.t) return null;
        const vZ = (null !== (IZ = gZ.messages) && void 0 !== IZ ? IZ : []).filter((ZZ => !ZZ.text.includes("\u2026"))),
          uZ = DZ(gZ.constants),
          qZ = [];
        for (const aZ of ZZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const fZ = aZ[1],
            QZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0,
            sZ = void 0 === QZ ? null : rZ(ZZ, aZ.index + aZ[0].length),
            pZ = null === sZ || void 0 === QZ ? null : NZ(sZ[QZ], uZ);
          null !== pZ && qZ.push({
            name: fZ,
            text: pZ
          })
        }
        if (/\breplace\b/i.test(fZ)) {
          var zZ, hZ, oZ;
          const ZZ = null === (zZ = /`([^`\n]+)`/.exec(fZ)) || void 0 === zZ || null === (hZ = zZ[1]) || void 0 === hZ ? void 0 : hZ.replace(/\s+/g, " ").trim(),
            QZ = void 0 === ZZ ? void 0 : vZ.find((fZ => void 0 !== fZ.line && fZ.line.replace(/\s+/g, " ").trim() === ZZ));
          return void 0 !== QZ && 1 === qZ.length && HZ(QZ.line) === qZ[0].name && iZ(qZ[0].text, QZ.text, PZ) && yZ(qZ[0].text) !== yZ(QZ.text) ? {
            kind: "sameWords",
            where: QZ.where,
            line: null !== (oZ = QZ.line) && void 0 !== oZ ? oZ : null,
            text: QZ.text
          } : null
        }
        const nZ = new Set(gZ.callbacks.map((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return fZ
          }))),
          JZ = new Set([...fZ.matchAll(sZ.c)].map((ZZ => {
            let [fZ] = ZZ;
            return fZ
          })).filter((ZZ => nZ.has(ZZ))));
        if (1 !== JZ.size) return null;
        const cZ = [...JZ][0],
          bZ = vZ.filter((ZZ => (0, sZ.d)(ZZ.where) === cZ));
        for (const {
            name: aZ,
            text: sZ
          }
          of qZ) {
          const ZZ = bZ.find((ZZ => HZ(ZZ.line) === aZ && iZ(sZ, ZZ.text) && yZ(sZ) !== yZ(ZZ.text)));
          var AZ;
          if (void 0 !== ZZ) return {
            kind: "sameWords",
            where: ZZ.where,
            line: null !== (AZ = ZZ.line) && void 0 !== AZ ? AZ : null,
            text: ZZ.text
          }
        }
        const WZ = bZ.find((ZZ => void 0 !== ZZ.line && /\bapi\.sendMessage\b/.test(ZZ.line))),
          SZ = UZ.test(`${null!==QZ&&void 0!==QZ?QZ:""}\n${pZ}`);
        var LZ;
        if ("onPlayerJoin" === cZ && void 0 !== WZ && SZ && qZ.some((ZZ => {
            let {
              name: fZ
            } = ZZ;
            return "sendMessage" === fZ
          }))) return {
          kind: "secondMessage",
          where: WZ.where,
          line: null !== (LZ = WZ.line) && void 0 !== LZ ? LZ : null,
          text: WZ.text
        };
        const eZ = (null !== (KZ = gZ.calls) && void 0 !== KZ ? KZ : []).filter((ZZ => "giveItem" === ZZ.name && (0, sZ.d)(ZZ.where) === cZ && void 0 !== ZZ.strings[0]));
        return kZ.test(null !== QZ && void 0 !== QZ ? QZ : "") && ZZ.split("\n").some((ZZ => /\bapi\.giveItem\s*\(/.test(ZZ) && null !== CZ(ZZ, fZ, gZ, !0))) && eZ.length > 0 ? {
          kind: "gives",
          where: cZ,
          items: [...new Set(eZ.map((ZZ => ZZ.strings[0])))]
        } : null
      }

      function DZ(ZZ) {
        return new Map(ZZ.flatMap((ZZ => {
          var fZ;
          let {
            name: QZ,
            value: aZ
          } = ZZ;
          const sZ = null === (fZ = /^(["'`])(.*)\1$/.exec(aZ)) || void 0 === fZ ? void 0 : fZ[2];
          return void 0 === sZ ? [] : [
            [QZ, sZ]
          ]
        })))
      }
    },
    10085: (ZZ, fZ, QZ) => {
      QZ.d(fZ, {
        b: () => sZ,
        c: () => aZ,
        d: () => GZ,
        g: () => pZ,
        j: () => yZ
      });
      const aZ = /\b(?:on[A-Z]\w*|tick)\b/g,
        sZ = /tick|loop|update/i;

      function GZ(ZZ) {
        return ZZ.split(" > ")[0].trim()
      }

      function pZ(ZZ) {
        return ZZ.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ZZ => ZZ.split(">").map((ZZ => ZZ.trim()))))
      }

      function yZ(ZZ) {
        var fZ;
        const QZ = ZZ.trim(),
          aZ = null === (fZ = /^\((.*)\)$/.exec(QZ)) || void 0 === fZ ? void 0 : fZ[1];
        if (void 0 === aZ) return QZ;
        let sZ = 0;
        for (const GZ of aZ)
          if (sZ += "(" === GZ ? 1 : ")" === GZ ? -1 : 0, sZ < 0) return QZ;
        return aZ.trim()
      }
    },
    10075: (ZZ, fZ, QZ) => {
      QZ.d(fZ, {
        b: () => WZ,
        c: () => SZ
      });
      var aZ = QZ(10036),
        sZ = QZ(8460);
      const GZ = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        pZ = /(<=|>=|<|>)\s*$/,
        yZ = /^\s*(<=|>=|<|>)(?![<>=])/,
        rZ = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        NZ = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        gZ = 50,
        IZ = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function CZ(ZZ) {
        return GZ.test(ZZ.split(".").pop())
      }

      function KZ(ZZ, fZ, QZ) {
        let aZ = 0,
          sZ = fZ;
        for (; sZ >= 0 && sZ < ZZ.length; sZ += QZ) {
          const fZ = ZZ[sZ],
            GZ = 1 === QZ ? ")]}" : "([{";
          if ((1 === QZ ? "([{" : ")]}").includes(fZ)) aZ++;
          else if (GZ.includes(fZ)) {
            if (0 === aZ) break;
            aZ--
          } else if (0 === aZ) {
            const aZ = 1 === QZ ? ZZ.slice(sZ, sZ + 2) : ZZ.slice(sZ - 1, sZ + 1),
              GZ = ">" === fZ && "=" === ZZ[sZ - 1];
            if ("&&" === aZ || "||" === aZ || "?:,;".includes(fZ) || "=" === fZ && "<=" !== aZ && ">=" !== aZ || GZ) break;
            if ("!" === fZ && -1 === QZ && "=" !== ZZ[sZ + 1]) return null
          }
        }
        const GZ = (1 === QZ ? ZZ.slice(fZ, sZ) : ZZ.slice(sZ + 1, fZ + 1)).trim();
        return "" === GZ || GZ.includes("\u2026") || 0 !== aZ ? null : GZ
      }
      const vZ = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        uZ = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        qZ = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        zZ = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function hZ(ZZ) {
        return ZZ.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function oZ(ZZ) {
        const fZ = hZ(ZZ);
        return /^(?:cost|price)$/.test(fZ.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(fZ[0]) || /^(?:needed|required)$/.test(fZ.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const nZ = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const JZ = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        cZ = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function bZ(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          pZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (fZ.length > gZ) return null;
        if (aZ) return {
          hint: `a bigger ${ZZ} makes \`${fZ}\` true later, so it lasts longer`,
          ...vZ
        };
        const yZ = `a bigger ${ZZ} makes \`${fZ}\` true ${QZ?"more":"less"} often`,
          rZ = function(ZZ, fZ, QZ, aZ) {
            var sZ, GZ;
            if (null === fZ || ! function(ZZ) {
                const fZ = hZ(ZZ);
                return fZ.includes("void") || fZ.includes("height") || "y" === fZ.at(-1) && fZ.some((ZZ => cZ.test(ZZ)))
              }(ZZ) || !JZ.test(fZ)) return null;
            const [pZ, yZ] = aZ ? ["sooner", "later"] : ["later", "sooner"], rZ = null !== QZ && /^-?\d+(?:\.\d+)?$/.test(QZ.trim()) ? Number(QZ) : null, NZ = null !== (sZ = null === QZ || void 0 === QZ || null === (GZ = QZ.trim().split(".")[1]) || void 0 === GZ ? void 0 : GZ.length) && void 0 !== sZ ? sZ : 0, gZ = ZZ => Number(((null !== rZ && void 0 !== rZ ? rZ : 0) + ZZ).toFixed(NZ)), IZ = null === rZ ? "" : ` (${gZ(3)} ${pZ} than ${rZ}, ${gZ(-3)} ${yZ})`;
            return {
              bigger: `higher = players are caught ${pZ}`,
              smaller: `lower = players are caught ${yZ}`,
              example: IZ
            }
          }(ZZ, sZ, GZ, QZ !== pZ);
        var NZ;
        return null === rZ ? QZ && null !== sZ && zZ.test(sZ) ? {
          hint: yZ,
          ...qZ
        } : {
          hint: yZ,
          ...null !== (NZ = oZ(ZZ)) && void 0 !== NZ ? NZ : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${yZ}: ${rZ.bigger}${rZ.example}`,
          bigger: rZ.bigger,
          smaller: rZ.smaller
        }
      }

      function AZ(ZZ, fZ) {
        const QZ = (0, aZ.e)(ZZ);
        if (function(ZZ, fZ) {
            const QZ = new RegExp(`^\\s*${(0,aZ.e)(ZZ)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...fZ.matchAll(/\bsetTimeout\s*\(/g)].some((ZZ => {
              const aZ = function(ZZ, fZ) {
                let QZ = 0,
                  aZ = null,
                  sZ = -1;
                for (let GZ = fZ; GZ < ZZ.length; GZ++) {
                  const fZ = ZZ[GZ];
                  if (null !== aZ) "\\" === fZ ? GZ++ : fZ === aZ && (aZ = null);
                  else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
                  else if ("([{".includes(fZ)) QZ++;
                  else if (")]}".includes(fZ)) {
                    if (0 === QZ) return -1 === sZ ? null : ZZ.slice(sZ + 1, GZ);
                    QZ--
                  } else "," === fZ && 0 === QZ && (sZ = GZ)
                }
                return null
              }(fZ, ZZ.index + ZZ[0].length);
              return null !== aZ && QZ.test(aZ)
            }))
          }(ZZ, fZ)) return {
          hint: `a bigger ${ZZ} makes the wait before it runs longer`,
          ...uZ
        };
        const sZ = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${QZ}(?![\\w$])(?!\\s*[/-])`);
        return CZ(ZZ) && sZ.test(fZ) ? {
          hint: `a bigger ${ZZ} makes it last longer`,
          ...vZ
        } : null
      }

      function WZ(ZZ, fZ) {
        var QZ;
        return null !== (QZ = function(ZZ, fZ, QZ) {
          const GZ = `${(0,aZ.e)(ZZ)}(?![\\w$])`,
            gZ = ZZ => (0, sZ.h)(ZZ, new RegExp(GZ), sZ.o).length > 0;
          for (const aZ of (0, sZ.h)(fZ, new RegExp(GZ, "g"), sZ.o)) {
            const GZ = fZ.slice(0, aZ.index),
              vZ = fZ.slice(aZ.index + ZZ.length),
              uZ = (0, sZ.h)(GZ, pZ, (0, sZ.k)("<>=!"))[0];
            if (void 0 !== uZ && rZ.test(vZ)) {
              const aZ = uZ[1],
                sZ = KZ(fZ, GZ.length - uZ[0].length - 1, -1);
              if (null !== sZ && !gZ(sZ)) {
                const fZ = aZ.startsWith(">") && CZ(ZZ) && IZ.test(sZ);
                return bZ(ZZ, `${sZ} ${aZ} ${ZZ}`, aZ.startsWith("<"), fZ, sZ, QZ, nZ.test(vZ))
              }
            }
            const qZ = yZ.exec(vZ);
            if (null !== qZ && NZ.test(GZ)) {
              const sZ = qZ[1],
                GZ = KZ(fZ, aZ.index + ZZ.length + qZ[0].length, 1);
              if (null !== GZ && !gZ(GZ)) return bZ(ZZ, `${ZZ} ${sZ} ${GZ}`, sZ.startsWith(">"), !1, GZ, QZ, nZ.test(vZ))
            }
          }
          return null
        }(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== QZ ? QZ : AZ(ZZ, fZ)
      }

      function SZ(ZZ, fZ) {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = WZ(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === aZ ? void 0 : aZ.hint) && void 0 !== QZ ? QZ : null
      }
    },
    10066: (ZZ, fZ, QZ) => {
        QZ.d(fZ, {
          A: () => cZ,
          D: () => wZ,
          H: () => iZ,
          K: () => uZ,
          L: () => qZ,
          O: () => OZ,
          S: () => hZ,
          d: () => vZ,
          g: () => gZ,
          j: () => DZ,
          m: () => PZ,
          q: () => rZ,
          t: () => MZ,
          w: () => dZ
        });
        var aZ = QZ(10075),
          sZ = QZ(10083),
          GZ = QZ(10089);
        const pZ = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          yZ = /[\u0000-\u001f\u007f-\u009f]/g;

        function rZ(ZZ, fZ) {
          const QZ = ZZ.replace(pZ, "").replace(yZ, " ").replace(/\s+/g, " ").trim();
          return QZ.length > fZ ? `${NZ(QZ,fZ-1).trimEnd()}\u2026` : QZ
        }

        function NZ(ZZ, fZ) {
          const QZ = ZZ.charCodeAt(fZ - 1);
          return ZZ.slice(0, QZ >= 55296 && QZ <= 56319 ? fZ - 1 : fZ)
        }

        function gZ(ZZ, fZ) {
          return ZZ.length <= fZ ? ZZ : `${NZ(ZZ,Math.max(0,fZ-1))}\u2026`
        }
        const IZ = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          CZ = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          KZ = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function vZ(ZZ) {
          var fZ, QZ, aZ, sZ;
          const GZ = rZ(ZZ, 1 / 0);
          if ("" === GZ) return "empty";
          const pZ = null !== (fZ = null === (QZ = GZ.match(IZ)) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0,
            yZ = null !== (aZ = null === (sZ = GZ.match(KZ)) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0;
          return pZ > 0 && (CZ.test(GZ) ? pZ >= yZ : pZ >= 2 && pZ > yZ) ? "updateNotes" : "description"
        }

        function uZ(ZZ) {
          return `game-text-${ZZ}`
        }

        function qZ() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const zZ = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function hZ(ZZ, fZ) {
          let QZ = fZ;
          for (let aZ = ""; QZ !== aZ;) aZ = QZ, QZ = QZ.replace(zZ, "");
          return `<${ZZ}>\n${QZ}\n</${ZZ}>`
        }
        const oZ = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          nZ = .15,
          JZ = 100,
          cZ = "Messages my game sends";

        function bZ(ZZ) {
          return ZZ.map((ZZ => {
                let {
                  text: fZ,
                  where: QZ,
                  line: aZ
                } = ZZ;
                return void 0 === aZ ? `- ${QZ}: ${JSON.stringify(gZ(fZ,JZ))}` : `- ${QZ}, current line ${sZ=aZ,sZ.includes("`")?`\`\` ${sZ} \`\``: `\`${sZ}\``
              }
              `;var sZ}))}const AZ=/[<>*/%+]|-\s*[\w(]|[!=]==?/,WZ=.2;function SZ(ZZ){return ZZ>=1e3?Math.round(ZZ/100)/10+"k":String(ZZ)}function LZ(ZZ,fZ){return ZZ.length>fZ?`
              $ {
                NZ(ZZ, fZ - 2)
              }
              \u2026.
              `:ZZ}function eZ(ZZ,fZ,QZ){const aZ=[];let sZ=0;for(const[GZ,pZ]of ZZ.entries()){const yZ=ZZ.length-GZ-1,rZ=yZ>0?QZ(yZ).length+1:0;if(sZ+pZ.length+1+rZ>fZ){const sZ=ZZ.length-GZ;return 0===aZ.length&&QZ(sZ).length>fZ?[]:[...aZ,QZ(sZ)]}aZ.push(pZ),sZ+=pZ.length+1}return aZ}const MZ=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),XZ=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],dZ=Object.fromEntries(XZ.map((ZZ=>{let{callback:fZ,params:QZ}=ZZ;return[fZ,QZ]}))),EZ=2;function tZ(ZZ,fZ){const QZ=[];for(const aZ of(null!==fZ&&void 0!==fZ?fZ:[]).slice(0,EZ)){if(null===aZ)break;QZ.push(aZ)}return 0===QZ.length?ZZ:`
              $ {
                ZZ
              }($ {
                QZ.join(", ")
              })`}function iZ(ZZ,fZ){let QZ=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const aZ=new Map(ZZ.callbacks.map((ZZ=>{let{name:fZ,params:QZ}=ZZ;return[fZ,QZ]}))),sZ=[...fZ,...aZ.keys()].join(" "),GZ=XZ.filter((ZZ=>{let{callback:fZ,pattern:GZ,isOnlyDefined:pZ}=ZZ;return(!QZ||"tick"!==fZ)&&(aZ.has(fZ)||!0!==pZ&&(void 0===GZ||GZ.test(sZ)))})),pZ=PZ(ZZ),yZ=GZ.map((ZZ=>{let{callback:fZ,action:QZ,params:sZ}=ZZ;const GZ=aZ.has(fZ),yZ=aZ.get(fZ),rZ=tZ(fZ,GZ?yZ:sZ),NZ=GZ&&0===(null===yZ||void 0===yZ?void 0:yZ.length)&&sZ.length>0?`, add its parameter$ {
                1 === sZ.length ? "" : "s"
              }
              $ {
                sZ.join(", ")
              }
              `:"";return`
              $ {
                rZ
              }($ {
                  QZ
                }
                $ {
                  GZ || pZ ? "" : ", not in my code yet"
                }
                $ {
                  NZ
                })`})),rZ=QZ?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                yZ.join(", ")
              }.$ {
                rZ
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const HZ=/past \d+k characters|don'
              t parse / ;

              function PZ(ZZ) {
                return ZZ.omitted.some((ZZ => HZ.test(ZZ)))
              }
              const UZ = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), kZ = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, VZ = /snapshot|balance|heartbeat|periodic|autosave/i;

              function DZ(ZZ, fZ, QZ) {
                var aZ;
                const sZ = (null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.events) && void 0 !== aZ ? aZ : []).filter((fZ => fZ.isLiteralType && fZ.eventType.toLowerCase() === ZZ.toLowerCase()));
                return sZ.length > 0 && sZ.every((ZZ => {
                  let {
                    where: fZ,
                    guard: QZ
                  } = ZZ;
                  const aZ = fZ.split(" > ")[0];
                  return UZ.has(aZ) || "tick" === fZ && (null === QZ || kZ.test(QZ))
                })) ? "timed" : VZ.test(ZZ) || VZ.test(fZ) ? "named" : null
              }

              function YZ(ZZ) {
                return `fires when: ${ZZ.where}${null===ZZ.guard?"":` if ${ZZ.guard}`}`
              }

              function OZ(ZZ, fZ, QZ) {
                var sZ;
                let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ.length;
                const yZ = ZZ => Math.floor(QZ * oZ[ZZ]),
                  rZ = [],
                  NZ = ZZ.sources.map((ZZ => `${ZZ.name} (${SZ(ZZ.chars)} characters)`)),
                  IZ = `Code: ${SZ(ZZ.totalChars)} characters, ${ZZ.codeBlockCount} code block${1===ZZ.codeBlockCount?"":"s"}, ${ZZ.style}. Largest: ${NZ.join(", ")}.`;
                rZ.push(LZ(IZ, yZ("sources")));
                const CZ = new Map;
                for (const aZ of ZZ.events) {
                  var KZ;
                  const ZZ = aZ.isLiteralType ? aZ.eventType : `(${aZ.eventType})`;
                  CZ.set(ZZ, [...null !== (KZ = CZ.get(ZZ)) && void 0 !== KZ ? KZ : [], aZ])
                }
                const vZ = new Map([...CZ].map((ZZ => {
                    let [fZ, QZ] = ZZ;
                    return [fZ.toLowerCase(), {
                      eventType: fZ,
                      events: QZ
                    }]
                  }))),
                  uZ = new Set;
                let qZ = !1;
                const zZ = ZZ => {
                    const fZ = CZ.has(ZZ) ? {
                      eventType: ZZ,
                      events: CZ.get(ZZ)
                    } : vZ.get(ZZ.toLowerCase());
                    return void 0 === fZ ? qZ = !0 : uZ.add(fZ.eventType), fZ
                  },
                  hZ = fZ.slice(0, pZ).map((ZZ => {
                    let {
                      eventType: fZ
                    } = ZZ;
                    const QZ = zZ(fZ);
                    return void 0 === QZ ? `- ${fZ}: not in the current code` : `- ${fZ}: ${function(ZZ){const fZ=ZZ.map(YZ),QZ=[...new Set(ZZ.flatMap((ZZ=>null===ZZ.numberExpression?[]:[ZZ.numberExpression])))],aZ=[...new Set(ZZ.flatMap((ZZ=>null===ZZ.valueExpression?[]:[ZZ.valueExpression])))];return[...fZ,...aZ.length>0?[`value = ${aZ.join(" or ")}`]:[],...QZ.length>0?[`number = ${QZ.join(" or ")}`]:[],...ZZ.some((ZZ=>!ZZ.hasPosition))?[]:["with a position"]].join("; ")}(QZ.events)}`
                  }));
                for (const {
                    eventType: aZ
                  }
                  of fZ.slice(pZ)) zZ(aZ);
                hZ.length > 0 && rZ.push("Events in my data, and where my code sends them:", ...eZ(hZ, yZ("events"), (ZZ => `- and ${ZZ} more`)));
                const XZ = [...CZ.keys()].filter((ZZ => !uZ.has(ZZ) && (!qZ || CZ.get(ZZ).some((ZZ => ZZ.isLiteralType)))));
                if (XZ.length > 0) {
                  const ZZ = `Events my code already sends that my data doesn't show yet, so they are built already: ${XZ.join(", ")}.`;
                  rZ.push(LZ(ZZ, yZ("codeOnlyEvents")))
                }
                if (ZZ.analyticsHelpers.length > 0 && rZ.push(`My code sends events through its own function${1===ZZ.analyticsHelpers.length?"":"s"} ${ZZ.analyticsHelpers.join(", ")}.`), rZ.push(ZZ.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), ZZ.callbacks.length > 0) {
                  const fZ = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ZZ.callbacks.map((ZZ=>{const fZ=[MZ.get(ZZ.name),ZZ.chars>0?`${SZ(ZZ.chars)} characters`:void 0].filter((ZZ=>void 0!==ZZ)),QZ=tZ(ZZ.name,ZZ.params);return fZ.length>0?`${QZ} (${fZ.join(", ")})`:QZ})).join(", ")}.`;
                  rZ.push(LZ(fZ, yZ("callbacks")))
                } else rZ.push("My code defines no game callbacks.");
                const dZ = null !== (sZ = ZZ.messages) && void 0 !== sZ ? sZ : [];
                let EZ = yZ("playerText");
                if (dZ.length > 0) {
                  const ZZ = [`${cZ} players, with where and its current line if known:`, ...eZ(bZ(dZ), Math.floor(QZ * nZ), (ZZ => `- and ${ZZ} more`))];
                  rZ.push(...ZZ), EZ -= ZZ.join("\n").length + 1
                }
                const iZ = dZ.map((ZZ => {
                    let {
                      text: fZ
                    } = ZZ;
                    return fZ.toLowerCase()
                  })),
                  HZ = ZZ.playerText.filter((ZZ => {
                    const fZ = ZZ.toLowerCase().trim();
                    return !iZ.some((ZZ => ZZ.includes(fZ)))
                  })).map((ZZ => `- ${JSON.stringify(gZ(ZZ,JZ))}`)),
                  PZ = dZ.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                HZ.length > 0 && EZ > PZ.length && rZ.push(PZ, ...eZ(HZ, EZ, (ZZ => `- and ${ZZ} more`)));
                const UZ = 0 === ZZ.omitted.length ? null : LZ(`Left out of this summary of my code: ${ZZ.omitted.join("; ")}.`, yZ("notes")),
                  kZ = QZ - rZ.join("\n").length - 1 - (null === UZ ? 0 : UZ.length + 1);
                return rZ.push(... function(ZZ, fZ) {
                  let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
                  const sZ = ZZ.map((ZZ => {
                      let {
                        name: fZ,
                        value: QZ,
                        declaredWith: aZ
                      } = ZZ;
                      const sZ = (0, GZ.o)(fZ);
                      return null !== sZ ? `${sZ.object} { ${sZ.key}: ${QZ} }` : `${void 0===aZ?"":`${aZ} `}${fZ} = ${QZ}`
                    })),
                    pZ = ZZ.map((ZZ => void 0 === ZZ.usedIn ? null : (0, aZ.c)(ZZ.name, ZZ.usedIn, ZZ.value))),
                    yZ = fZ => null !== pZ[fZ] ? 2 : Number(AZ.test(ZZ[fZ].usedIn)),
                    rZ = ZZ.map(((ZZ, fZ) => ({
                      index: fZ,
                      usedIn: ZZ.usedIn
                    }))).filter((ZZ => {
                      let {
                        usedIn: fZ
                      } = ZZ;
                      return void 0 !== fZ
                    })).sort(((ZZ, fZ) => yZ(ZZ.index) - yZ(fZ.index) || fZ.index - ZZ.index)),
                    NZ = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let aZ = 0; aZ < rZ.length; aZ++) {
                    const QZ = new Set(rZ.slice(0, aZ).map((ZZ => {
                        let {
                          index: fZ
                        } = ZZ;
                        return fZ
                      }))),
                      GZ = ZZ.map(((ZZ, fZ) => {
                        if (void 0 === ZZ.usedIn || QZ.has(fZ)) return `- ${sZ[fZ]}`;
                        const aZ = pZ[fZ];
                        return null === aZ ? `- ${sZ[fZ]}, used in: ${ZZ.usedIn}` : `- ${sZ[fZ]}, used in: ${ZZ.usedIn.replace(/;$/,"")}. So ${aZ}`
                      }));
                    if ([NZ, ...GZ].join("\n").length <= fZ) return [NZ, ...GZ]
                  }
                  const gZ = eZ(sZ, Math.min(fZ, QZ) - 40, (ZZ => `and ${ZZ} more`));
                  return 0 === gZ.length ? [] : [`Constants my code is tuned by: ${TZ(gZ).join("; ")}.`]
                }(ZZ.constants, Math.max(yZ("constants"), Math.min(kZ, Math.floor(QZ * WZ))), yZ("constants"))), null !== UZ && rZ.push(UZ), rZ
              }
              const FZ = /^(.+?) \{ (.*) \}$/;

              function TZ(ZZ) {
                const fZ = [];
                let QZ = null;
                for (const sZ of ZZ) {
                  var aZ;
                  const ZZ = FZ.exec(sZ);
                  null === ZZ || (null === (aZ = QZ) || void 0 === aZ ? void 0 : aZ.object) !== ZZ[1] ? (QZ = null === ZZ ? null : {
                    object: ZZ[1],
                    properties: [ZZ[2]]
                  }, fZ.push(sZ)) : (QZ.properties.push(ZZ[2]), fZ[fZ.length - 1] = `${QZ.object} { ${QZ.properties.join(", ")} }`)
                }
                return fZ
              }
              const RZ = 8, mZ = 4, lZ = 4, xZ = 60;

              function wZ(ZZ, fZ) {
                var QZ, aZ, GZ;
                const pZ = [],
                  yZ = fZ.slice(0, RZ).map((ZZ => {
                    let {
                      eventType: fZ,
                      values: QZ
                    } = ZZ;
                    const aZ = (null !== QZ && void 0 !== QZ ? QZ : []).filter((ZZ => "" !== ZZ)),
                      sZ = aZ.slice(0, mZ).join(", ");
                    return 0 === aZ.length ? fZ : `${fZ} (${sZ}${aZ.length>mZ?", \u2026":""})`
                  })),
                  rZ = new Set(fZ.map((ZZ => {
                    let {
                      eventType: fZ
                    } = ZZ;
                    return fZ.toLowerCase()
                  }))),
                  NZ = (null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.events) && void 0 !== QZ ? QZ : []).filter((ZZ => ZZ.isLiteralType && !rZ.has(ZZ.eventType.toLowerCase()))).map((ZZ => ZZ.eventType)),
                  IZ = [...yZ, ...new Set(NZ)].slice(0, RZ + 2);
                IZ.length > 0 && pZ.push(`- Logs these custom events: ${IZ.join(", ")}.`);
                const CZ = (0, sZ.x)(ZZ);
                if (null !== CZ && pZ.push(`- When a player joins (onPlayerJoin), my code already ${CZ}.`), null !== ZZ && 0 === (null !== (aZ = null === (GZ = ZZ.messages) || void 0 === GZ ? void 0 : GZ.length) && void 0 !== aZ ? aZ : 0)) {
                  const fZ = ZZ.playerText.slice(0, lZ).map((ZZ => JSON.stringify(gZ(ZZ, xZ))));
                  fZ.length > 0 && pZ.push(`- Already shows players messages like ${fZ.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return pZ
              }
            }, 10089: (ZZ, fZ, QZ) => {
              QZ.d(fZ, {
                A: () => gZ,
                B: () => CZ,
                C: () => NZ,
                e: () => rZ,
                i: () => cZ,
                l: () => qZ,
                o: () => yZ,
                r: () => sZ,
                s: () => pZ,
                w: () => KZ
              });
              const aZ = [{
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
                sZ = new Set(aZ.map((ZZ => {
                  let {
                    call: fZ
                  } = ZZ;
                  return /^api\.(\w+)/.exec(fZ)[1]
                }))),
                GZ = "Game API calls";

              function pZ() {
                return [`${GZ}, the only ones your code may use (playerId: the player, as my callback names it):`, ...aZ.map((ZZ => {
                  let {
                    call: fZ,
                    does: QZ
                  } = ZZ;
                  return `- \`${fZ}\`: ${QZ}`
                }))]
              }

              function yZ(ZZ) {
                const fZ = ZZ.lastIndexOf(".");
                return -1 === fZ ? null : {
                  object: ZZ.slice(0, fZ),
                  key: ZZ.slice(fZ + 1)
                }
              }

              function rZ(ZZ) {
                const fZ = new Map;
                for (const {
                    name: GZ
                  }
                  of ZZ) {
                  var QZ, aZ, sZ;
                  const ZZ = null !== (QZ = null === (aZ = yZ(GZ)) || void 0 === aZ ? void 0 : aZ.key) && void 0 !== QZ ? QZ : GZ;
                  fZ.set(ZZ, (null !== (sZ = fZ.get(ZZ)) && void 0 !== sZ ? sZ : 0) + 1)
                }
                return fZ
              }

              function NZ(ZZ, fZ) {
                var QZ;
                const aZ = null === (QZ = yZ(ZZ)) || void 0 === QZ ? void 0 : QZ.key;
                return void 0 !== aZ && 1 === fZ.get(aZ) ? aZ : null
              }

              function gZ(ZZ) {
                const fZ = ZZ.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(fZ) ? Number(fZ.replace(/_/g, "")) : null
              }

              function IZ(ZZ) {
                const {
                  name: fZ,
                  value: QZ,
                  declaredWith: aZ,
                  isOwnLine: sZ
                } = ZZ;
                if (void 0 === aZ || !0 !== sZ || QZ.includes("\u2026") || /^["'`]/.test(QZ)) return null;
                const GZ = yZ(fZ);
                return null === GZ ? `${aZ} ${fZ} = ${QZ}` : `${GZ.key}: ${QZ},`
              }

              function CZ(ZZ) {
                return null === ZZ || void 0 === ZZ ? null : new Map(ZZ.constants.flatMap((ZZ => {
                  const fZ = IZ(ZZ);
                  return null === fZ ? [] : [
                    [ZZ.name, fZ]
                  ]
                })))
              }

              function KZ(ZZ) {
                const fZ = IZ(ZZ);
                if (null === fZ) return null;
                const QZ = yZ(ZZ.name);
                return `current line \`${fZ}\`${null===QZ?"":` inside \`${QZ.object}\``}`
              }
              const vZ = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                uZ = 200;

              function qZ(ZZ) {
                const fZ = ZZ.length > uZ ? null : vZ.exec(ZZ.trim());
                return null === fZ ? null : {
                  path: fZ[2],
                  value: fZ[3].trim()
                }
              }
              const zZ = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                hZ = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                oZ = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                nZ = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                JZ = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function cZ(ZZ, fZ, QZ, aZ) {
                var sZ, GZ, pZ;
                let rZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const NZ = ZZ.split("\n").filter((ZZ => "" !== ZZ.trim())),
                  gZ = 1 === NZ.length ? NZ[0].trim() : "",
                  IZ = gZ.length > uZ ? null : vZ.exec(gZ);
                if (null === IZ) return {
                  code: ZZ,
                  where: fZ
                };
                const [, CZ, KZ, qZ] = IZ, cZ = yZ(KZ), AZ = null !== (sZ = null === cZ || void 0 === cZ ? void 0 : cZ.key) && void 0 !== sZ ? sZ : KZ, WZ = `${AZ}: ${qZ.trim()},`, SZ = null === fZ || null === (GZ = oZ.exec(fZ)) || void 0 === GZ ? void 0 : GZ[1];
                if (null !== cZ && void 0 !== SZ && !bZ(SZ, cZ.object)) return {
                  code: ZZ,
                  where: fZ
                };
                if (null !== fZ && (null === (pZ = zZ.exec(fZ)) || void 0 === pZ ? void 0 : pZ[1]) === AZ) return {
                  code: WZ,
                  where: fZ
                };
                const LZ = null === fZ ? null : hZ.exec(fZ);
                if (null === cZ && void 0 === CZ && (null === LZ || void 0 === LZ ? void 0 : LZ[2]) === KZ) return {
                  code: `${LZ[1]} ${KZ} = ${qZ.trim()}`,
                  where: fZ
                };
                if (null === cZ || !0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.has(KZ))) return {
                  code: ZZ,
                  where: fZ
                };
                if (!(null === fZ || /\breplace the line\b/i.test(fZ) || [...fZ.matchAll(JZ)].some((ZZ => {
                    let [fZ] = ZZ;
                    return bZ(fZ, cZ.object)
                  })))) return {
                  code: ZZ,
                  where: fZ
                };
                const eZ = null === rZ || void 0 === rZ ? void 0 : rZ.get(KZ),
                  MZ = null === fZ ? null : nZ.exec(fZ),
                  XZ = void 0 !== eZ && eZ.startsWith(`${AZ}:`) ? eZ : null !== MZ && MZ[1] === KZ ? `${AZ}: ${MZ[2].trim()},` : null;
                return null !== XZ ? {
                  code: WZ,
                  where: `${aZ("Replace the line")} \`${XZ}\` ${aZ("inside")} \`${cZ.object}\``
                } : {
                  code: WZ,
                  where: void 0 === SZ ? `${aZ("Replace the line starting")} \`${AZ}:\` ${aZ("inside")} \`${cZ.object}\`` : fZ
                }
              }

              function bZ(ZZ, fZ) {
                return ZZ === fZ || fZ.startsWith(`${ZZ}.`)
              }
            }, 10036: (ZZ, fZ, QZ) => {
              QZ.d(fZ, {
                A: () => cZ,
                B: () => qZ,
                E: () => oZ,
                G: () => JZ,
                H: () => hZ,
                K: () => IZ,
                N: () => NZ,
                Q: () => KZ,
                b: () => vZ,
                d: () => yZ,
                e: () => pZ,
                g: () => uZ,
                i: () => CZ,
                m: () => gZ,
                p: () => GZ,
                t: () => sZ,
                w: () => nZ
              });
              var aZ = QZ(8460);
              const sZ = 2e3,
                GZ = 2e4;

              function pZ(ZZ) {
                return ZZ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function yZ(ZZ) {
                return ZZ.replace(/\$/g, "\\$")
              }
              const rZ = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function NZ(ZZ, fZ) {
                rZ.lastIndex = fZ;
                const QZ = rZ.exec(ZZ);
                return QZ.index + QZ[0].length
              }

              function gZ(ZZ) {
                return (0, aZ.t)(ZZ, /\s+/g, (0, aZ.q)(".!?")).flatMap((ZZ => ZZ.split("\n")))
              }

              function IZ(ZZ, fZ) {
                let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
                const aZ = [...ZZ.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ZZ => ZZ.index)),
                  sZ = aZ.filter((ZZ => ZZ < fZ)),
                  GZ = aZ.find((ZZ => ZZ >= QZ));
                return [0 === sZ.length ? 0 : sZ.at(-1) + 1, void 0 === GZ ? ZZ.length : GZ + 1]
              }

              function CZ(ZZ, fZ) {
                const QZ = ZZ.charCodeAt(fZ - 1);
                return ZZ.slice(0, fZ > 0 && fZ < ZZ.length && QZ >= 55296 && QZ <= 56319 ? fZ - 1 : fZ)
              }

              function KZ(ZZ, fZ) {
                return `${fZ}${ZZ.replace(/\\/g,"\\\\").split(fZ).join(`\\${fZ}`)}${fZ}`
              }

              function vZ(ZZ) {
                return ZZ.charAt(0).toUpperCase() + ZZ.slice(1)
              }

              function uZ(ZZ) {
                return Math.round(ZZ).toLocaleString("en-US")
              }

              function qZ(ZZ) {
                return ZZ.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ZZ => "" !== ZZ))
              }
              const zZ = 3;

              function hZ(ZZ, fZ) {
                return qZ(ZZ).filter((ZZ => ZZ.length >= zZ && !/\d/.test(ZZ))).map((ZZ => `${ZZ} ${fZ}`))
              }

              function oZ(ZZ) {
                return ZZ.split(/[\s:_]+/).filter((ZZ => "" !== ZZ)).map(pZ).join("[`:_\\s]+")
              }

              function nZ(ZZ) {
                return qZ(ZZ.split(".").pop())
              }

              function JZ(ZZ) {
                return ZZ.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function cZ(ZZ) {
                let fZ = null;
                return () => {
                  const QZ = fZ ??= ZZ();
                  return QZ.catch((() => {
                    fZ === QZ && (fZ = null)
                  })), QZ
                }
              }
            }
          };
          Object.freeze(modules);
          for (const ZZ in modules) Object.freeze(modules[ZZ]);