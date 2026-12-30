export const id = 170;
export const ids = [170];
export const modules = {
    10209: (mm, xm, Qm) => {
      Qm.d(xm, {
        d: () => Nm,
        e: () => cm,
        f: () => em,
        g: () => Tm,
        k: () => pm,
        n: () => um,
        r: () => ym,
        u: () => Ym,
        w: () => Vm,
        y: () => Gm
      });
      var am = Qm(10163),
        Xm = Qm(10216);
      const Om = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        nm = new Set(["giveItem", "applyEffect"]);

      function gm(mm) {
        return mm.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Ym(mm, xm) {
        const Qm = [];
        let am = 0,
          Xm = null,
          Om = xm;
        for (let nm = xm; nm < mm.length; nm++) {
          const xm = mm[nm];
          if (null !== Xm) "\\" === xm ? nm++ : xm === Xm && (Xm = null);
          else if ('"' === xm || "'" === xm || "`" === xm) Xm = xm;
          else if ("([{".includes(xm)) am++;
          else if (")]}".includes(xm)) {
            if (0 === am) return Qm.push(mm.slice(Om, nm).trim()), Qm;
            am--
          } else "," === xm && 0 === am && (Qm.push(mm.slice(Om, nm).trim()), Om = nm + 1)
        }
        return null
      }

      function cm(mm, xm) {
        var Qm, am, Xm, Om;
        const nm = null !== (Qm = null !== (am = null === (Xm = /^\[\s*(.*?)\s*\]$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === Xm ? void 0 : Xm[1]) && void 0 !== am ? am : mm) && void 0 !== Qm ? Qm : "",
          gm = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(nm);
        return null !== gm ? gm[2] : null !== (Om = xm.get(nm)) && void 0 !== Om ? Om : null
      }

      function Km(mm) {
        const xm = /\bapi\.\w+\s*\(/.exec(mm);
        return null === xm ? null : Ym(mm, xm.index + xm[0].length)
      }

      function ym(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = null === (Xm = Km(xm)) || void 0 === Xm ? void 0 : Xm[0];
        if (void 0 === mm || void 0 === nm) return !1;
        if (mm.replace(/\s+/g, "") === nm.replace(/\s+/g, "")) return !0;
        const gm = null === (Om = am.callbacks.find((mm => {
            let {
              name: xm
            } = mm;
            return xm === Qm
          }))) || void 0 === Om ? void 0 : Om.params,
          Ym = (null !== gm && void 0 !== gm ? gm : []).filter((mm => null !== mm && /player|id$|^p$/i.test(mm)));
        return void 0 !== gm && 1 === Ym.length
      }

      function em(mm, xm, Qm) {
        let Km = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === mm || null === xm || null === Qm || void 0 === Qm || mm.length > am.w || /\breplace\b/i.test(xm)) return null;
        const em = new Set(Qm.callbacks.map((mm => {
            let {
              name: xm
            } = mm;
            return xm
          }))),
          Fm = [...xm.matchAll(Xm.i)].map((mm => {
            let [xm] = mm;
            return xm
          })).filter((mm => em.has(mm)));
        if (1 !== new Set(Fm).size) return null;
        const bm = Fm[0],
          Vm = lm(Qm.constants);
        for (const am of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Dm;
          const xm = am[1],
            em = Ym(mm, am.index + am[0].length);
          if (null === em) continue;
          const Fm = Object.hasOwn(Om, xm) ? Om[xm] : void 0;
          if (void 0 !== Fm) {
            var um;
            const mm = cm(em[Fm], Vm),
              am = null === mm ? void 0 : (null !== (um = Qm.messages) && void 0 !== um ? um : []).find((Qm => {
                var am;
                const Om = void 0 === Qm.line || null === (am = /\bapi\.(\w+)/.exec(Qm.line)) || void 0 === am ? void 0 : am[1];
                return (0, Xm.m)(Qm.where) === bm && !Qm.text.includes("\u2026") && gm(Qm.text) === gm(mm) && (void 0 === Om || Om === xm)
              }));
            var Pm;
            if (void 0 !== am) return {
              where: am.where,
              line: null !== (Pm = am.line) && void 0 !== Pm ? Pm : null,
              text: am.text
            };
            continue
          }
          if (!nm.has(xm)) continue;
          const Am = em.flatMap((mm => {
              const xm = cm(mm, Vm);
              return null === xm ? [] : [xm]
            })),
            Zm = 0 === Am.length ? void 0 : (null !== (Dm = Qm.calls) && void 0 !== Dm ? Dm : []).find((mm => mm.name === xm && (0, Xm.m)(mm.where) === bm && mm.strings.join("\n") === Am.join("\n") && (void 0 === mm.line || ym(em[0], mm.line, bm, Qm)) && (Km || void 0 === mm.line || Jm(em, mm.line, Vm, !0))));
          var tm;
          if (void 0 !== Zm) return {
            where: Zm.where,
            line: null !== (tm = Zm.line) && void 0 !== tm ? tm : null,
            text: Zm.strings.join(", ")
          }
        }
        return null
      }
      const Fm = /^\s*api\.\w+\s*\(/,
        bm = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Vm(mm, xm, Qm) {
        if (null === mm || mm.length > am.w) return null;
        const Xm = mm.split("\n"),
          Om = [],
          nm = [];
        let gm = "";
        for (const am of Xm) {
          const mm = Dm(am) && !Pm(gm) ? em(am, xm, Qm) : null;
          null !== mm && tm(am, mm, Qm) ? Om.push({
            line: am.trim(),
            done: mm
          }) : nm.push(am), "" === am.trim() || /^\s*\/\//.test(am) || (gm = am)
        }
        const Ym = nm.join("\n").trim(),
          cm = Ym.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Km = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(cm);
        return 0 !== Om.length && Km ? {
          code: Ym,
          leftOut: Om
        } : null
      }

      function Dm(mm) {
        const xm = Fm.exec(mm);
        if (null === xm) return !1;
        const Qm = um(mm, xm[0].length);
        return null !== Qm && /^\s*;?\s*(?:\/\/.*)?$/.test(mm.slice(Qm + 1))
      }

      function um(mm, xm) {
        let Qm = 0,
          am = null;
        for (let Xm = xm; Xm < mm.length; Xm++) {
          const xm = mm[Xm];
          if (null !== am) "\\" === xm ? Xm++ : xm === am && (am = null);
          else if ('"' === xm || "'" === xm || "`" === xm) am = xm;
          else if ("([{".includes(xm)) Qm++;
          else if (")]}".includes(xm)) {
            if (0 === Qm) return Xm;
            Qm--
          }
        }
        return null
      }

      function Pm(mm) {
        const xm = mm.replace(/\/\/.*$/, "").trim();
        return bm.test(xm) && !/[{;]$/.test(xm)
      }

      function tm(mm, xm, Qm) {
        var am, Xm;
        if (!nm.has(null !== (am = wm(mm)) && void 0 !== am ? am : "") || null === xm.line) return !0;
        const Om = Km(mm),
          gm = lm(null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.constants) && void 0 !== Xm ? Xm : []);
        return null !== Om && Jm(Om, xm.line, gm)
      }

      function Jm(mm, xm, Qm) {
        var am, Xm;
        let Om = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const nm = Km(xm);
        if (null === nm) return !1;
        const gm = null !== (am = Am[null !== (Xm = wm(xm)) && void 0 !== Xm ? Xm : ""]) && void 0 !== am ? am : [],
          Ym = mm => {
            var xm;
            return null !== (xm = cm(mm, Qm)) && void 0 !== xm ? xm : mm.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Km = 1; Km < Math.max(mm.length, nm.length); Km++) {
          var ym, em;
          const xm = null !== (ym = mm[Km]) && void 0 !== ym ? ym : gm[Km],
            am = null !== (em = nm[Km]) && void 0 !== em ? em : gm[Km];
          if (void 0 === xm || void 0 === am) return !1;
          if ((!Om || null === cm(xm, Qm)) && Ym(xm) !== Ym(am)) return !1
        }
        return !0
      }
      const Am = {
          giveItem: [void 0, void 0, "1"]
        },
        Zm = {
          giveItem: 1,
          applyEffect: 1
        },
        km = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        om = /`([^`\n]+)`/g,
        Sm = 1e3;

      function Tm(mm, xm) {
        if (null === xm || void 0 === xm || mm.length > Sm || !mm.includes("api.")) return null;
        const Qm = new Set([...mm.matchAll(Xm.i)].map((mm => {
          let [xm] = mm;
          return xm
        })));
        if (Qm.size > 1 || 0 === Qm.size && !km.test(mm)) return null;
        const am = 1 === Qm.size ? [...Qm][0] : "onPlayerJoin",
          Om = lm(xm.constants);
        for (const [, Km] of mm.matchAll(om))
          for (const mm of Km.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var nm;
            const Qm = mm[1],
              ym = Object.hasOwn(Zm, Qm) ? Zm[Qm] : void 0,
              em = void 0 === ym ? null : Ym(Km, mm.index + mm[0].length),
              Fm = null === em || void 0 === ym ? null : cm(em[ym], Om);
            if (null === Fm) continue;
            const bm = (null !== (nm = xm.calls) && void 0 !== nm ? nm : []).find((mm => {
              var xm;
              return mm.name === Qm && (0, Xm.m)(mm.where) === am && (null === (xm = mm.strings[0]) || void 0 === xm ? void 0 : xm.trim().toLowerCase()) === Fm.trim().toLowerCase()
            }));
            var gm;
            if (void 0 !== bm) return {
              where: bm.where,
              line: null !== (gm = bm.line) && void 0 !== gm ? gm : null,
              text: bm.strings[0]
            }
          }
        return null
      }
      const rm = 4,
        dm = 2,
        sm = 50;

      function Gm(mm) {
        var xm, Qm;
        if (null === mm || void 0 === mm) return null;
        const am = (null !== (xm = mm.calls) && void 0 !== xm ? xm : []).flatMap((mm => {
            let {
              name: xm,
              strings: Qm,
              where: am
            } = mm;
            return "onPlayerJoin" !== (0, Xm.m)(am) || void 0 === Qm[0] ? [] : "giveItem" === xm ? [Qm[0]] : "applyEffect" === xm ? [`the ${Qm[0]} effect`] : []
          })),
          Om = (null !== (Qm = mm.messages) && void 0 !== Qm ? Qm : []).filter((mm => {
            let {
              where: xm
            } = mm;
            return "onPlayerJoin" === (0, Xm.m)(xm)
          })).slice(0, dm).map((mm => {
            let {
              text: xm
            } = mm;
            return JSON.stringify(xm.length > sm ? `${xm.slice(0,sm-1).trimEnd()}\u2026` : xm)
          })),
          nm = [...new Set(am)].slice(0, rm),
          gm = [...0 === nm.length ? [] : [`gives ${fm(nm)}`], ...0 === Om.length ? [] : [`says ${fm(Om)}`]];
        return 0 === gm.length ? null : gm.join(", and ")
      }

      function fm(mm) {
        var xm;
        return mm.length <= 1 ? null !== (xm = mm[0]) && void 0 !== xm ? xm : "" : `${mm.slice(0,-1).join(", ")} and ${mm[mm.length-1]}`
      }
      const hm = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function Um(mm) {
        return new Set(mm.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((mm => "" === mm || hm.has(mm) ? [] : /^(?:minutes?|mins?)$/.test(mm) ? ["min"] : /^(?:seconds?|secs?)$/.test(mm) ? ["sec"] : [mm.length > 3 && mm.endsWith("s") && !mm.endsWith("ss") ? mm.slice(0, -1) : mm])))
      }

      function Nm(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const am = Um(mm),
          Xm = Um(xm);
        return am.size >= 2 && am.size >= Qm * Xm.size && [...am].every((mm => Xm.has(mm)))
      }

      function wm(mm) {
        var xm, Qm;
        return void 0 === mm ? null : null !== (xm = null === (Qm = /\bapi\.(\w+)/.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
      }
      const Im = .7,
        Em = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        Bm = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function pm(mm, xm, Qm, nm, Km) {
        var ym, Fm;
        if (null === mm || null === xm || null === Km || void 0 === Km || mm.length > am.w) return null;
        const bm = (null !== (ym = Km.messages) && void 0 !== ym ? ym : []).filter((mm => !mm.text.includes("\u2026"))),
          Vm = lm(Km.constants),
          Dm = [];
        for (const am of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const xm = am[1],
            Qm = Object.hasOwn(Om, xm) ? Om[xm] : void 0,
            Xm = void 0 === Qm ? null : Ym(mm, am.index + am[0].length),
            nm = null === Xm || void 0 === Qm ? null : cm(Xm[Qm], Vm);
          null !== nm && Dm.push({
            name: xm,
            text: nm
          })
        }
        if (/\breplace\b/i.test(xm)) {
          var um, Pm, tm;
          const mm = null === (um = /`([^`\n]+)`/.exec(xm)) || void 0 === um || null === (Pm = um[1]) || void 0 === Pm ? void 0 : Pm.replace(/\s+/g, " ").trim(),
            Qm = void 0 === mm ? void 0 : bm.find((xm => void 0 !== xm.line && xm.line.replace(/\s+/g, " ").trim() === mm));
          return void 0 !== Qm && 1 === Dm.length && wm(Qm.line) === Dm[0].name && Nm(Dm[0].text, Qm.text, Im) && gm(Dm[0].text) !== gm(Qm.text) ? {
            kind: "sameWords",
            where: Qm.where,
            line: null !== (tm = Qm.line) && void 0 !== tm ? tm : null,
            text: Qm.text
          } : null
        }
        const Jm = new Set(Km.callbacks.map((mm => {
            let {
              name: xm
            } = mm;
            return xm
          }))),
          Am = new Set([...xm.matchAll(Xm.i)].map((mm => {
            let [xm] = mm;
            return xm
          })).filter((mm => Jm.has(mm))));
        if (1 !== Am.size) return null;
        const Zm = [...Am][0],
          km = bm.filter((mm => (0, Xm.m)(mm.where) === Zm));
        for (const {
            name: am,
            text: Xm
          }
          of Dm) {
          const mm = km.find((mm => wm(mm.line) === am && Nm(Xm, mm.text) && gm(Xm) !== gm(mm.text)));
          var om;
          if (void 0 !== mm) return {
            kind: "sameWords",
            where: mm.where,
            line: null !== (om = mm.line) && void 0 !== om ? om : null,
            text: mm.text
          }
        }
        const Sm = km.find((mm => void 0 !== mm.line && /\bapi\.sendMessage\b/.test(mm.line))),
          Tm = Em.test(`${null!==Qm&&void 0!==Qm?Qm:""}\n${nm}`);
        var rm;
        if ("onPlayerJoin" === Zm && void 0 !== Sm && Tm && Dm.some((mm => {
            let {
              name: xm
            } = mm;
            return "sendMessage" === xm
          }))) return {
          kind: "secondMessage",
          where: Sm.where,
          line: null !== (rm = Sm.line) && void 0 !== rm ? rm : null,
          text: Sm.text
        };
        const dm = (null !== (Fm = Km.calls) && void 0 !== Fm ? Fm : []).filter((mm => "giveItem" === mm.name && (0, Xm.m)(mm.where) === Zm && void 0 !== mm.strings[0]));
        return Bm.test(null !== Qm && void 0 !== Qm ? Qm : "") && mm.split("\n").some((mm => /\bapi\.giveItem\s*\(/.test(mm) && null !== em(mm, xm, Km, !0))) && dm.length > 0 ? {
          kind: "gives",
          where: Zm,
          items: [...new Set(dm.map((mm => mm.strings[0])))]
        } : null
      }

      function lm(mm) {
        return new Map(mm.flatMap((mm => {
          var xm;
          let {
            name: Qm,
            value: am
          } = mm;
          const Xm = null === (xm = /^(["'`])(.*)\1$/.exec(am)) || void 0 === xm ? void 0 : xm[2];
          return void 0 === Xm ? [] : [
            [Qm, Xm]
          ]
        })))
      }
    },
    10216: (mm, xm, Qm) => {
      Qm.d(xm, {
        e: () => Xm,
        i: () => am,
        m: () => Om,
        n: () => nm,
        o: () => gm
      });
      const am = /\b(?:on[A-Z]\w*|tick)\b/g,
        Xm = /tick|loop|update/i;

      function Om(mm) {
        return mm.split(" > ")[0].trim()
      }

      function nm(mm) {
        return mm.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((mm => mm.split(">").map((mm => mm.trim()))))
      }

      function gm(mm) {
        var xm;
        const Qm = mm.trim(),
          am = null === (xm = /^\((.*)\)$/.exec(Qm)) || void 0 === xm ? void 0 : xm[1];
        if (void 0 === am) return Qm;
        let Xm = 0;
        for (const Om of am)
          if (Xm += "(" === Om ? 1 : ")" === Om ? -1 : 0, Xm < 0) return Qm;
        return am.trim()
      }
    },
    10201: (mm, xm, Qm) => {
      Qm.d(xm, {
        d: () => Sm,
        h: () => Tm
      });
      var am = Qm(10163),
        Xm = Qm(8612);
      const Om = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        nm = /(<=|>=|<|>)\s*$/,
        gm = /^\s*(<=|>=|<|>)(?![<>=])/,
        Ym = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        cm = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Km = 50,
        ym = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function em(mm) {
        return Om.test(mm.split(".").pop())
      }

      function Fm(mm, xm, Qm) {
        let am = 0,
          Xm = xm;
        for (; Xm >= 0 && Xm < mm.length; Xm += Qm) {
          const xm = mm[Xm],
            Om = 1 === Qm ? ")]}" : "([{";
          if ((1 === Qm ? "([{" : ")]}").includes(xm)) am++;
          else if (Om.includes(xm)) {
            if (0 === am) break;
            am--
          } else if (0 === am) {
            const am = 1 === Qm ? mm.slice(Xm, Xm + 2) : mm.slice(Xm - 1, Xm + 1),
              Om = ">" === xm && "=" === mm[Xm - 1];
            if ("&&" === am || "||" === am || "?:,;".includes(xm) || "=" === xm && "<=" !== am && ">=" !== am || Om) break;
            if ("!" === xm && -1 === Qm && "=" !== mm[Xm + 1]) return null
          }
        }
        const Om = (1 === Qm ? mm.slice(xm, Xm) : mm.slice(Xm + 1, xm + 1)).trim();
        return "" === Om || Om.includes("\u2026") || 0 !== am ? null : Om
      }
      const bm = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Vm = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Dm = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        um = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Pm(mm) {
        return mm.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function tm(mm) {
        const xm = Pm(mm);
        return /^(?:cost|price)$/.test(xm.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(xm[0]) || /^(?:needed|required)$/.test(xm.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const Jm = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Am = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Zm = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function km(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          nm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (xm.length > Km) return null;
        if (am) return {
          hint: `a bigger ${mm} makes \`${xm}\` true later, so it lasts longer`,
          ...bm
        };
        const gm = `a bigger ${mm} makes \`${xm}\` true ${Qm?"more":"less"} often`,
          Ym = function(mm, xm, Qm, am) {
            var Xm, Om;
            if (null === xm || ! function(mm) {
                const xm = Pm(mm);
                return xm.includes("void") || xm.includes("height") || "y" === xm.at(-1) && xm.some((mm => Zm.test(mm)))
              }(mm) || !Am.test(xm)) return null;
            const [nm, gm] = am ? ["sooner", "later"] : ["later", "sooner"], Ym = null !== Qm && /^-?\d+(?:\.\d+)?$/.test(Qm.trim()) ? Number(Qm) : null, cm = null !== (Xm = null === Qm || void 0 === Qm || null === (Om = Qm.trim().split(".")[1]) || void 0 === Om ? void 0 : Om.length) && void 0 !== Xm ? Xm : 0, Km = mm => Number(((null !== Ym && void 0 !== Ym ? Ym : 0) + mm).toFixed(cm)), ym = null === Ym ? "" : ` (${Km(3)} ${nm} than ${Ym}, ${Km(-3)} ${gm})`;
            return {
              bigger: `higher = players are caught ${nm}`,
              smaller: `lower = players are caught ${gm}`,
              example: ym
            }
          }(mm, Xm, Om, Qm !== nm);
        var cm;
        return null === Ym ? Qm && null !== Xm && um.test(Xm) ? {
          hint: gm,
          ...Dm
        } : {
          hint: gm,
          ...null !== (cm = tm(mm)) && void 0 !== cm ? cm : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${gm}: ${Ym.bigger}${Ym.example}`,
          bigger: Ym.bigger,
          smaller: Ym.smaller
        }
      }

      function om(mm, xm) {
        const Qm = (0, am.h)(mm);
        if (function(mm, xm) {
            const Qm = new RegExp(`^\\s*${(0,am.h)(mm)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...xm.matchAll(/\bsetTimeout\s*\(/g)].some((mm => {
              const am = function(mm, xm) {
                let Qm = 0,
                  am = null,
                  Xm = -1;
                for (let Om = xm; Om < mm.length; Om++) {
                  const xm = mm[Om];
                  if (null !== am) "\\" === xm ? Om++ : xm === am && (am = null);
                  else if ('"' === xm || "'" === xm || "`" === xm) am = xm;
                  else if ("([{".includes(xm)) Qm++;
                  else if (")]}".includes(xm)) {
                    if (0 === Qm) return -1 === Xm ? null : mm.slice(Xm + 1, Om);
                    Qm--
                  } else "," === xm && 0 === Qm && (Xm = Om)
                }
                return null
              }(xm, mm.index + mm[0].length);
              return null !== am && Qm.test(am)
            }))
          }(mm, xm)) return {
          hint: `a bigger ${mm} makes the wait before it runs longer`,
          ...Vm
        };
        const Xm = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Qm}(?![\\w$])(?!\\s*[/-])`);
        return em(mm) && Xm.test(xm) ? {
          hint: `a bigger ${mm} makes it last longer`,
          ...bm
        } : null
      }

      function Sm(mm, xm) {
        var Qm;
        return null !== (Qm = function(mm, xm, Qm) {
          const Om = `${(0,am.h)(mm)}(?![\\w$])`,
            Km = mm => (0, Xm.e)(mm, new RegExp(Om), Xm.n).length > 0;
          for (const am of (0, Xm.e)(xm, new RegExp(Om, "g"), Xm.n)) {
            const Om = xm.slice(0, am.index),
              bm = xm.slice(am.index + mm.length),
              Vm = (0, Xm.e)(Om, nm, (0, Xm.k)("<>=!"))[0];
            if (void 0 !== Vm && Ym.test(bm)) {
              const am = Vm[1],
                Xm = Fm(xm, Om.length - Vm[0].length - 1, -1);
              if (null !== Xm && !Km(Xm)) {
                const xm = am.startsWith(">") && em(mm) && ym.test(Xm);
                return km(mm, `${Xm} ${am} ${mm}`, am.startsWith("<"), xm, Xm, Qm, Jm.test(bm))
              }
            }
            const Dm = gm.exec(bm);
            if (null !== Dm && cm.test(Om)) {
              const Xm = Dm[1],
                Om = Fm(xm, am.index + mm.length + Dm[0].length, 1);
              if (null !== Om && !Km(Om)) return km(mm, `${mm} ${Xm} ${Om}`, Xm.startsWith(">"), !1, Om, Qm, Jm.test(bm))
            }
          }
          return null
        }(mm, xm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Qm ? Qm : om(mm, xm)
      }

      function Tm(mm, xm) {
        var Qm, am;
        return null !== (Qm = null === (am = Sm(mm, xm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === am ? void 0 : am.hint) && void 0 !== Qm ? Qm : null
      }
    },
    10194: (mm, xm, Qm) => {
        Qm.d(xm, {
          C: () => im,
          E: () => Pm,
          c: () => bm,
          d: () => Km,
          h: () => lm,
          i: () => Im,
          j: () => Ym,
          n: () => sm,
          o: () => fm,
          r: () => Zm,
          u: () => Rm,
          w: () => Nm,
          y: () => Vm,
          z: () => Dm
        });
        var am = Qm(10201),
          Xm = Qm(10209),
          Om = Qm(10225);
        const nm = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          gm = /[\u0000-\u001f\u007f-\u009f]/g;

        function Ym(mm, xm) {
          const Qm = mm.replace(nm, "").replace(gm, " ").replace(/\s+/g, " ").trim();
          return Qm.length > xm ? `${cm(Qm,xm-1).trimEnd()}\u2026` : Qm
        }

        function cm(mm, xm) {
          const Qm = mm.charCodeAt(xm - 1);
          return mm.slice(0, Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
        }

        function Km(mm, xm) {
          return mm.length <= xm ? mm : `${cm(mm,Math.max(0,xm-1))}\u2026`
        }
        const ym = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          em = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Fm = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function bm(mm) {
          var xm, Qm, am, Xm;
          const Om = Ym(mm, 1 / 0);
          if ("" === Om) return "empty";
          const nm = null !== (xm = null === (Qm = Om.match(ym)) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0,
            gm = null !== (am = null === (Xm = Om.match(Fm)) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0;
          return nm > 0 && (em.test(Om) ? nm >= gm : nm >= 2 && nm > gm) ? "updateNotes" : "description"
        }

        function Vm(mm) {
          return `game-text-${mm}`
        }

        function Dm() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const um = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Pm(mm, xm) {
          let Qm = xm;
          for (let am = ""; Qm !== am;) am = Qm, Qm = Qm.replace(um, "");
          return `<${mm}>\n${Qm}\n</${mm}>`
        }
        const tm = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          Jm = .15,
          Am = 100,
          Zm = "Messages my game sends";

        function km(mm) {
          return mm.map((mm => {
                let {
                  text: xm,
                  where: Qm,
                  line: am
                } = mm;
                return void 0 === am ? `- ${Qm}: ${JSON.stringify(Km(xm,Am))}` : `- ${Qm}, current line ${Xm=am,Xm.includes("`")?`\`\` ${Xm} \`\``: `\`${Xm}\``
              }
              `;var Xm}))}const om=/[<>*/%+]|-\s*[\w(]|[!=]==?/,Sm=.2;function Tm(mm){return mm>=1e3?Math.round(mm/100)/10+"k":String(mm)}function rm(mm,xm){return mm.length>xm?`
              $ {
                cm(mm, xm - 2)
              }
              \u2026.
              `:mm}function dm(mm,xm,Qm){const am=[];let Xm=0;for(const[Om,nm]of mm.entries()){const gm=mm.length-Om-1,Ym=gm>0?Qm(gm).length+1:0;if(Xm+nm.length+1+Ym>xm){const Xm=mm.length-Om;return 0===am.length&&Qm(Xm).length>xm?[]:[...am,Qm(Xm)]}am.push(nm),Xm+=nm.length+1}return am}const sm=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Gm=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],fm=Object.fromEntries(Gm.map((mm=>{let{callback:xm,params:Qm}=mm;return[xm,Qm]}))),hm=2;function Um(mm,xm){const Qm=[];for(const am of(null!==xm&&void 0!==xm?xm:[]).slice(0,hm)){if(null===am)break;Qm.push(am)}return 0===Qm.length?mm:`
              $ {
                mm
              }($ {
                Qm.join(", ")
              })`}function Nm(mm,xm){let Qm=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const am=new Map(mm.callbacks.map((mm=>{let{name:xm,params:Qm}=mm;return[xm,Qm]}))),Xm=[...xm,...am.keys()].join(" "),Om=Gm.filter((mm=>{let{callback:xm,pattern:Om,isOnlyDefined:nm}=mm;return(!Qm||"tick"!==xm)&&(am.has(xm)||!0!==nm&&(void 0===Om||Om.test(Xm)))})),nm=Im(mm),gm=Om.map((mm=>{let{callback:xm,action:Qm,params:Xm}=mm;const Om=am.has(xm),gm=am.get(xm),Ym=Um(xm,Om?gm:Xm),cm=Om&&0===(null===gm||void 0===gm?void 0:gm.length)&&Xm.length>0?`, add its parameter$ {
                1 === Xm.length ? "" : "s"
              }
              $ {
                Xm.join(", ")
              }
              `:"";return`
              $ {
                Ym
              }($ {
                  Qm
                }
                $ {
                  Om || nm ? "" : ", not in my code yet"
                }
                $ {
                  cm
                })`})),Ym=Qm?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                gm.join(", ")
              }.$ {
                Ym
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const wm=/past \d+k characters|don'
              t parse / ;

              function Im(mm) {
                return mm.omitted.some((mm => wm.test(mm)))
              }
              const Em = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Bm = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, pm = /snapshot|balance|heartbeat|periodic|autosave/i;

              function lm(mm, xm, Qm) {
                var am;
                const Xm = (null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.events) && void 0 !== am ? am : []).filter((xm => xm.isLiteralType && xm.eventType.toLowerCase() === mm.toLowerCase()));
                return Xm.length > 0 && Xm.every((mm => {
                  let {
                    where: xm,
                    guard: Qm
                  } = mm;
                  const am = xm.split(" > ")[0];
                  return Em.has(am) || "tick" === xm && (null === Qm || Bm.test(Qm))
                })) ? "timed" : pm.test(mm) || pm.test(xm) ? "named" : null
              }

              function Mm(mm) {
                return `fires when: ${mm.where}${null===mm.guard?"":` if ${mm.guard}`}`
              }

              function im(mm, xm, Qm) {
                var Xm;
                let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm.length;
                const gm = mm => Math.floor(Qm * tm[mm]),
                  Ym = [],
                  cm = mm.sources.map((mm => `${mm.name} (${Tm(mm.chars)} characters)`)),
                  ym = `Code: ${Tm(mm.totalChars)} characters, ${mm.codeBlockCount} code block${1===mm.codeBlockCount?"":"s"}, ${mm.style}. Largest: ${cm.join(", ")}.`;
                Ym.push(rm(ym, gm("sources")));
                const em = new Map;
                for (const am of mm.events) {
                  var Fm;
                  const mm = am.isLiteralType ? am.eventType : `(${am.eventType})`;
                  em.set(mm, [...null !== (Fm = em.get(mm)) && void 0 !== Fm ? Fm : [], am])
                }
                const bm = new Map([...em].map((mm => {
                    let [xm, Qm] = mm;
                    return [xm.toLowerCase(), {
                      eventType: xm,
                      events: Qm
                    }]
                  }))),
                  Vm = new Set;
                let Dm = !1;
                const um = mm => {
                    const xm = em.has(mm) ? {
                      eventType: mm,
                      events: em.get(mm)
                    } : bm.get(mm.toLowerCase());
                    return void 0 === xm ? Dm = !0 : Vm.add(xm.eventType), xm
                  },
                  Pm = xm.slice(0, nm).map((mm => {
                    let {
                      eventType: xm
                    } = mm;
                    const Qm = um(xm);
                    return void 0 === Qm ? `- ${xm}: not in the current code` : `- ${xm}: ${function(mm){const xm=mm.map(Mm),Qm=[...new Set(mm.flatMap((mm=>null===mm.numberExpression?[]:[mm.numberExpression])))],am=[...new Set(mm.flatMap((mm=>null===mm.valueExpression?[]:[mm.valueExpression])))];return[...xm,...am.length>0?[`value = ${am.join(" or ")}`]:[],...Qm.length>0?[`number = ${Qm.join(" or ")}`]:[],...mm.some((mm=>!mm.hasPosition))?[]:["with a position"]].join("; ")}(Qm.events)}`
                  }));
                for (const {
                    eventType: am
                  }
                  of xm.slice(nm)) um(am);
                Pm.length > 0 && Ym.push("Events in my data, and where my code sends them:", ...dm(Pm, gm("events"), (mm => `- and ${mm} more`)));
                const Gm = [...em.keys()].filter((mm => !Vm.has(mm) && (!Dm || em.get(mm).some((mm => mm.isLiteralType)))));
                if (Gm.length > 0) {
                  const mm = `Events my code already sends that my data doesn't show yet, so they are built already: ${Gm.join(", ")}.`;
                  Ym.push(rm(mm, gm("codeOnlyEvents")))
                }
                if (mm.analyticsHelpers.length > 0 && Ym.push(`My code sends events through its own function${1===mm.analyticsHelpers.length?"":"s"} ${mm.analyticsHelpers.join(", ")}.`), Ym.push(mm.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), mm.callbacks.length > 0) {
                  const xm = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${mm.callbacks.map((mm=>{const xm=[sm.get(mm.name),mm.chars>0?`${Tm(mm.chars)} characters`:void 0].filter((mm=>void 0!==mm)),Qm=Um(mm.name,mm.params);return xm.length>0?`${Qm} (${xm.join(", ")})`:Qm})).join(", ")}.`;
                  Ym.push(rm(xm, gm("callbacks")))
                } else Ym.push("My code defines no game callbacks.");
                const fm = null !== (Xm = mm.messages) && void 0 !== Xm ? Xm : [];
                let hm = gm("playerText");
                if (fm.length > 0) {
                  const mm = [`${Zm} players, with where and its current line if known:`, ...dm(km(fm), Math.floor(Qm * Jm), (mm => `- and ${mm} more`))];
                  Ym.push(...mm), hm -= mm.join("\n").length + 1
                }
                const Nm = fm.map((mm => {
                    let {
                      text: xm
                    } = mm;
                    return xm.toLowerCase()
                  })),
                  wm = mm.playerText.filter((mm => {
                    const xm = mm.toLowerCase().trim();
                    return !Nm.some((mm => mm.includes(xm)))
                  })).map((mm => `- ${JSON.stringify(Km(mm,Am))}`)),
                  Im = fm.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                wm.length > 0 && hm > Im.length && Ym.push(Im, ...dm(wm, hm, (mm => `- and ${mm} more`)));
                const Em = 0 === mm.omitted.length ? null : rm(`Left out of this summary of my code: ${mm.omitted.join("; ")}.`, gm("notes")),
                  Bm = Qm - Ym.join("\n").length - 1 - (null === Em ? 0 : Em.length + 1);
                return Ym.push(... function(mm, xm) {
                  let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
                  const Xm = mm.map((mm => {
                      let {
                        name: xm,
                        value: Qm,
                        declaredWith: am
                      } = mm;
                      const Xm = (0, Om.i)(xm);
                      return null !== Xm ? `${Xm.object} { ${Xm.key}: ${Qm} }` : `${void 0===am?"":`${am} `}${xm} = ${Qm}`
                    })),
                    nm = mm.map((mm => void 0 === mm.usedIn ? null : (0, am.h)(mm.name, mm.usedIn, mm.value))),
                    gm = xm => null !== nm[xm] ? 2 : Number(om.test(mm[xm].usedIn)),
                    Ym = mm.map(((mm, xm) => ({
                      index: xm,
                      usedIn: mm.usedIn
                    }))).filter((mm => {
                      let {
                        usedIn: xm
                      } = mm;
                      return void 0 !== xm
                    })).sort(((mm, xm) => gm(mm.index) - gm(xm.index) || xm.index - mm.index)),
                    cm = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let am = 0; am < Ym.length; am++) {
                    const Qm = new Set(Ym.slice(0, am).map((mm => {
                        let {
                          index: xm
                        } = mm;
                        return xm
                      }))),
                      Om = mm.map(((mm, xm) => {
                        if (void 0 === mm.usedIn || Qm.has(xm)) return `- ${Xm[xm]}`;
                        const am = nm[xm];
                        return null === am ? `- ${Xm[xm]}, used in: ${mm.usedIn}` : `- ${Xm[xm]}, used in: ${mm.usedIn.replace(/;$/,"")}. So ${am}`
                      }));
                    if ([cm, ...Om].join("\n").length <= xm) return [cm, ...Om]
                  }
                  const Km = dm(Xm, Math.min(xm, Qm) - 40, (mm => `and ${mm} more`));
                  return 0 === Km.length ? [] : [`Constants my code is tuned by: ${jm(Km).join("; ")}.`]
                }(mm.constants, Math.max(gm("constants"), Math.min(Bm, Math.floor(Qm * Sm))), gm("constants"))), null !== Em && Ym.push(Em), Ym
              }
              const Wm = /^(.+?) \{ (.*) \}$/;

              function jm(mm) {
                const xm = [];
                let Qm = null;
                for (const Xm of mm) {
                  var am;
                  const mm = Wm.exec(Xm);
                  null === mm || (null === (am = Qm) || void 0 === am ? void 0 : am.object) !== mm[1] ? (Qm = null === mm ? null : {
                    object: mm[1],
                    properties: [mm[2]]
                  }, xm.push(Xm)) : (Qm.properties.push(mm[2]), xm[xm.length - 1] = `${Qm.object} { ${Qm.properties.join(", ")} }`)
                }
                return xm
              }
              const qm = 8, zm = 4, Lm = 4, Cm = 60;

              function Rm(mm, xm) {
                var Qm, am, Om;
                const nm = [],
                  gm = xm.slice(0, qm).map((mm => {
                    let {
                      eventType: xm,
                      values: Qm
                    } = mm;
                    const am = (null !== Qm && void 0 !== Qm ? Qm : []).filter((mm => "" !== mm)),
                      Xm = am.slice(0, zm).join(", ");
                    return 0 === am.length ? xm : `${xm} (${Xm}${am.length>zm?", \u2026":""})`
                  })),
                  Ym = new Set(xm.map((mm => {
                    let {
                      eventType: xm
                    } = mm;
                    return xm.toLowerCase()
                  }))),
                  cm = (null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.events) && void 0 !== Qm ? Qm : []).filter((mm => mm.isLiteralType && !Ym.has(mm.eventType.toLowerCase()))).map((mm => mm.eventType)),
                  ym = [...gm, ...new Set(cm)].slice(0, qm + 2);
                ym.length > 0 && nm.push(`- Logs these custom events: ${ym.join(", ")}.`);
                const em = (0, Xm.y)(mm);
                if (null !== em && nm.push(`- When a player joins (onPlayerJoin), my code already ${em}.`), null !== mm && 0 === (null !== (am = null === (Om = mm.messages) || void 0 === Om ? void 0 : Om.length) && void 0 !== am ? am : 0)) {
                  const xm = mm.playerText.slice(0, Lm).map((mm => JSON.stringify(Km(mm, Cm))));
                  xm.length > 0 && nm.push(`- Already shows players messages like ${xm.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return nm
              }
            }, 10225: (mm, xm, Qm) => {
              Qm.d(xm, {
                e: () => Ym,
                f: () => Zm,
                h: () => Dm,
                i: () => gm,
                k: () => Xm,
                l: () => nm,
                n: () => Fm,
                r: () => Km,
                t: () => em,
                w: () => cm
              });
              const am = [{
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
                Xm = new Set(am.map((mm => {
                  let {
                    call: xm
                  } = mm;
                  return /^api\.(\w+)/.exec(xm)[1]
                }))),
                Om = "Game API calls";

              function nm() {
                return [`${Om}, the only ones your code may use (playerId: the player, as my callback names it):`, ...am.map((mm => {
                  let {
                    call: xm,
                    does: Qm
                  } = mm;
                  return `- \`${xm}\`: ${Qm}`
                }))]
              }

              function gm(mm) {
                const xm = mm.lastIndexOf(".");
                return -1 === xm ? null : {
                  object: mm.slice(0, xm),
                  key: mm.slice(xm + 1)
                }
              }

              function Ym(mm) {
                const xm = new Map;
                for (const {
                    name: Om
                  }
                  of mm) {
                  var Qm, am, Xm;
                  const mm = null !== (Qm = null === (am = gm(Om)) || void 0 === am ? void 0 : am.key) && void 0 !== Qm ? Qm : Om;
                  xm.set(mm, (null !== (Xm = xm.get(mm)) && void 0 !== Xm ? Xm : 0) + 1)
                }
                return xm
              }

              function cm(mm, xm) {
                var Qm;
                const am = null === (Qm = gm(mm)) || void 0 === Qm ? void 0 : Qm.key;
                return void 0 !== am && 1 === xm.get(am) ? am : null
              }

              function Km(mm) {
                const xm = mm.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(xm) ? Number(xm.replace(/_/g, "")) : null
              }

              function ym(mm) {
                const {
                  name: xm,
                  value: Qm,
                  declaredWith: am,
                  isOwnLine: Xm
                } = mm;
                if (void 0 === am || !0 !== Xm || Qm.includes("\u2026") || /^["'`]/.test(Qm)) return null;
                const Om = gm(xm);
                return null === Om ? `${am} ${xm} = ${Qm}` : `${Om.key}: ${Qm},`
              }

              function em(mm) {
                return null === mm || void 0 === mm ? null : new Map(mm.constants.flatMap((mm => {
                  const xm = ym(mm);
                  return null === xm ? [] : [
                    [mm.name, xm]
                  ]
                })))
              }

              function Fm(mm) {
                const xm = ym(mm);
                if (null === xm) return null;
                const Qm = gm(mm.name);
                return `current line \`${xm}\`${null===Qm?"":` inside \`${Qm.object}\``}`
              }
              const bm = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Vm = 200;

              function Dm(mm) {
                const xm = mm.length > Vm ? null : bm.exec(mm.trim());
                return null === xm ? null : {
                  path: xm[2],
                  value: xm[3].trim()
                }
              }
              const um = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Pm = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                tm = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                Jm = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Am = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Zm(mm, xm, Qm, am) {
                var Xm, Om, nm;
                let Ym = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const cm = mm.split("\n").filter((mm => "" !== mm.trim())),
                  Km = 1 === cm.length ? cm[0].trim() : "",
                  ym = Km.length > Vm ? null : bm.exec(Km);
                if (null === ym) return {
                  code: mm,
                  where: xm
                };
                const [, em, Fm, Dm] = ym, Zm = gm(Fm), om = null !== (Xm = null === Zm || void 0 === Zm ? void 0 : Zm.key) && void 0 !== Xm ? Xm : Fm, Sm = `${om}: ${Dm.trim()},`, Tm = null === xm || null === (Om = tm.exec(xm)) || void 0 === Om ? void 0 : Om[1];
                if (null !== Zm && void 0 !== Tm && !km(Tm, Zm.object)) return {
                  code: mm,
                  where: xm
                };
                if (null !== xm && (null === (nm = um.exec(xm)) || void 0 === nm ? void 0 : nm[1]) === om) return {
                  code: Sm,
                  where: xm
                };
                const rm = null === xm ? null : Pm.exec(xm);
                if (null === Zm && void 0 === em && (null === rm || void 0 === rm ? void 0 : rm[2]) === Fm) return {
                  code: `${rm[1]} ${Fm} = ${Dm.trim()}`,
                  where: xm
                };
                if (null === Zm || !0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.has(Fm))) return {
                  code: mm,
                  where: xm
                };
                if (!(null === xm || /\breplace the line\b/i.test(xm) || [...xm.matchAll(Am)].some((mm => {
                    let [xm] = mm;
                    return km(xm, Zm.object)
                  })))) return {
                  code: mm,
                  where: xm
                };
                const dm = null === Ym || void 0 === Ym ? void 0 : Ym.get(Fm),
                  sm = null === xm ? null : Jm.exec(xm),
                  Gm = void 0 !== dm && dm.startsWith(`${om}:`) ? dm : null !== sm && sm[1] === Fm ? `${om}: ${sm[2].trim()},` : null;
                return null !== Gm ? {
                  code: Sm,
                  where: `${am("Replace the line")} \`${Gm}\` ${am("inside")} \`${Zm.object}\``
                } : {
                  code: Sm,
                  where: void 0 === Tm ? `${am("Replace the line starting")} \`${om}:\` ${am("inside")} \`${Zm.object}\`` : xm
                }
              }

              function km(mm, xm) {
                return mm === xm || xm.startsWith(`${mm}.`)
              }
            }, 10163: (mm, xm, Qm) => {
              Qm.d(xm, {
                B: () => Zm,
                F: () => Dm,
                G: () => tm,
                J: () => Am,
                K: () => Pm,
                N: () => ym,
                P: () => cm,
                R: () => Fm,
                e: () => bm,
                f: () => gm,
                h: () => nm,
                j: () => Vm,
                n: () => em,
                p: () => Km,
                s: () => Om,
                w: () => Xm,
                x: () => Jm
              });
              var am = Qm(8612);
              const Xm = 2e3,
                Om = 2e4;

              function nm(mm) {
                return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function gm(mm) {
                return mm.replace(/\$/g, "\\$")
              }
              const Ym = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function cm(mm, xm) {
                Ym.lastIndex = xm;
                const Qm = Ym.exec(mm);
                return Qm.index + Qm[0].length
              }

              function Km(mm) {
                return (0, am.x)(mm, /\s+/g, (0, am.t)(".!?")).flatMap((mm => mm.split("\n")))
              }

              function ym(mm, xm) {
                let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
                const am = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
                  Xm = am.filter((mm => mm < xm)),
                  Om = am.find((mm => mm >= Qm));
                return [0 === Xm.length ? 0 : Xm.at(-1) + 1, void 0 === Om ? mm.length : Om + 1]
              }

              function em(mm, xm) {
                const Qm = mm.charCodeAt(xm - 1);
                return mm.slice(0, xm > 0 && xm < mm.length && Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
              }

              function Fm(mm, xm) {
                return `${xm}${mm.replace(/\\/g,"\\\\").split(xm).join(`\\${xm}`)}${xm}`
              }

              function bm(mm) {
                return mm.charAt(0).toUpperCase() + mm.slice(1)
              }

              function Vm(mm) {
                return Math.round(mm).toLocaleString("en-US")
              }

              function Dm(mm) {
                return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
              }
              const um = 3;

              function Pm(mm, xm) {
                return Dm(mm).filter((mm => mm.length >= um && !/\d/.test(mm))).map((mm => `${mm} ${xm}`))
              }

              function tm(mm) {
                return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(nm).join("[`:_\\s]+")
              }

              function Jm(mm) {
                return Dm(mm.split(".").pop())
              }

              function Am(mm) {
                return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Zm(mm) {
                let xm = null;
                return () => {
                  const Qm = xm ??= mm();
                  return Qm.catch((() => {
                    xm === Qm && (xm = null)
                  })), Qm
                }
              }
            }
          };
          Object.freeze(modules);
          for (const mm in modules) Object.freeze(modules[mm]);