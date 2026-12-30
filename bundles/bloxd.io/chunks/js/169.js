export const id = 169;
export const ids = [169];
export const modules = {
    10269: (mm, Hm, Um) => {
      Um.d(Hm, {
        c: () => Jm,
        f: () => Lm,
        j: () => bm,
        n: () => Xm,
        p: () => rm,
        s: () => Im,
        t: () => hm,
        u: () => Pm,
        x: () => Rm,
        z: () => Cm
      });
      var dm = Um(10237),
        xm = Um(10277);
      const Am = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        Dm = new Set(["giveItem", "applyEffect"]);

      function Bm(mm) {
        return mm.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Pm(mm, Hm) {
        const Um = [];
        let dm = 0,
          xm = null,
          Am = Hm;
        for (let Dm = Hm; Dm < mm.length; Dm++) {
          const Hm = mm[Dm];
          if (null !== xm) "\\" === Hm ? Dm++ : Hm === xm && (xm = null);
          else if ('"' === Hm || "'" === Hm || "`" === Hm) xm = Hm;
          else if ("([{".includes(Hm)) dm++;
          else if (")]}".includes(Hm)) {
            if (0 === dm) return Um.push(mm.slice(Am, Dm).trim()), Um;
            dm--
          } else "," === Hm && 0 === dm && (Um.push(mm.slice(Am, Dm).trim()), Am = Dm + 1)
        }
        return null
      }

      function Lm(mm, Hm) {
        var Um, dm, xm, Am;
        const Dm = null !== (Um = null !== (dm = null === (xm = /^\[\s*(.*?)\s*\]$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === xm ? void 0 : xm[1]) && void 0 !== dm ? dm : mm) && void 0 !== Um ? Um : "",
          Bm = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Dm);
        return null !== Bm ? Bm[2] : null !== (Am = Hm.get(Dm)) && void 0 !== Am ? Am : null
      }

      function Fm(mm) {
        const Hm = /\bapi\.\w+\s*\(/.exec(mm);
        return null === Hm ? null : Pm(mm, Hm.index + Hm[0].length)
      }

      function hm(mm, Hm, Um, dm) {
        var xm, Am;
        const Dm = null === (xm = Fm(Hm)) || void 0 === xm ? void 0 : xm[0];
        if (void 0 === mm || void 0 === Dm) return !1;
        if (mm.replace(/\s+/g, "") === Dm.replace(/\s+/g, "")) return !0;
        const Bm = null === (Am = dm.callbacks.find((mm => {
            let {
              name: Hm
            } = mm;
            return Hm === Um
          }))) || void 0 === Am ? void 0 : Am.params,
          Pm = (null !== Bm && void 0 !== Bm ? Bm : []).filter((mm => null !== mm && /player|id$|^p$/i.test(mm)));
        return void 0 !== Bm && 1 === Pm.length
      }

      function bm(mm, Hm, Um) {
        let Fm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === mm || null === Hm || null === Um || void 0 === Um || mm.length > dm.z || /\breplace\b/i.test(Hm)) return null;
        const bm = new Set(Um.callbacks.map((mm => {
            let {
              name: Hm
            } = mm;
            return Hm
          }))),
          am = [...Hm.matchAll(xm.h)].map((mm => {
            let [Hm] = mm;
            return Hm
          })).filter((mm => bm.has(mm)));
        if (1 !== new Set(am).size) return null;
        const km = am[0],
          Rm = gm(Um.constants);
        for (const dm of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var lm;
          const Hm = dm[1],
            bm = Pm(mm, dm.index + dm[0].length);
          if (null === bm) continue;
          const am = Object.hasOwn(Am, Hm) ? Am[Hm] : void 0;
          if (void 0 !== am) {
            var Im;
            const mm = Lm(bm[am], Rm),
              dm = null === mm ? void 0 : (null !== (Im = Um.messages) && void 0 !== Im ? Im : []).find((Um => {
                var dm;
                const Am = void 0 === Um.line || null === (dm = /\bapi\.(\w+)/.exec(Um.line)) || void 0 === dm ? void 0 : dm[1];
                return (0, xm.i)(Um.where) === km && !Um.text.includes("\u2026") && Bm(Um.text) === Bm(mm) && (void 0 === Am || Am === Hm)
              }));
            var Nm;
            if (void 0 !== dm) return {
              where: dm.where,
              line: null !== (Nm = dm.line) && void 0 !== Nm ? Nm : null,
              text: dm.text
            };
            continue
          }
          if (!Dm.has(Hm)) continue;
          const Mm = bm.flatMap((mm => {
              const Hm = Lm(mm, Rm);
              return null === Hm ? [] : [Hm]
            })),
            Km = 0 === Mm.length ? void 0 : (null !== (lm = Um.calls) && void 0 !== lm ? lm : []).find((mm => mm.name === Hm && (0, xm.i)(mm.where) === km && mm.strings.join("\n") === Mm.join("\n") && (void 0 === mm.line || hm(bm[0], mm.line, km, Um)) && (Fm || void 0 === mm.line || pm(bm, mm.line, Rm, !0))));
          var sm;
          if (void 0 !== Km) return {
            where: Km.where,
            line: null !== (sm = Km.line) && void 0 !== sm ? sm : null,
            text: Km.strings.join(", ")
          }
        }
        return null
      }
      const am = /^\s*api\.\w+\s*\(/,
        km = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Rm(mm, Hm, Um) {
        if (null === mm || mm.length > dm.z) return null;
        const xm = mm.split("\n"),
          Am = [],
          Dm = [];
        let Bm = "";
        for (const dm of xm) {
          const mm = lm(dm) && !Nm(Bm) ? bm(dm, Hm, Um) : null;
          null !== mm && sm(dm, mm, Um) ? Am.push({
            line: dm.trim(),
            done: mm
          }) : Dm.push(dm), "" === dm.trim() || /^\s*\/\//.test(dm) || (Bm = dm)
        }
        const Pm = Dm.join("\n").trim(),
          Lm = Pm.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Fm = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Lm);
        return 0 !== Am.length && Fm ? {
          code: Pm,
          leftOut: Am
        } : null
      }

      function lm(mm) {
        const Hm = am.exec(mm);
        if (null === Hm) return !1;
        const Um = Im(mm, Hm[0].length);
        return null !== Um && /^\s*;?\s*(?:\/\/.*)?$/.test(mm.slice(Um + 1))
      }

      function Im(mm, Hm) {
        let Um = 0,
          dm = null;
        for (let xm = Hm; xm < mm.length; xm++) {
          const Hm = mm[xm];
          if (null !== dm) "\\" === Hm ? xm++ : Hm === dm && (dm = null);
          else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
          else if ("([{".includes(Hm)) Um++;
          else if (")]}".includes(Hm)) {
            if (0 === Um) return xm;
            Um--
          }
        }
        return null
      }

      function Nm(mm) {
        const Hm = mm.replace(/\/\/.*$/, "").trim();
        return km.test(Hm) && !/[{;]$/.test(Hm)
      }

      function sm(mm, Hm, Um) {
        var dm, xm;
        if (!Dm.has(null !== (dm = um(mm)) && void 0 !== dm ? dm : "") || null === Hm.line) return !0;
        const Am = Fm(mm),
          Bm = gm(null !== (xm = null === Um || void 0 === Um ? void 0 : Um.constants) && void 0 !== xm ? xm : []);
        return null !== Am && pm(Am, Hm.line, Bm)
      }

      function pm(mm, Hm, Um) {
        var dm, xm;
        let Am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Dm = Fm(Hm);
        if (null === Dm) return !1;
        const Bm = null !== (dm = Mm[null !== (xm = um(Hm)) && void 0 !== xm ? xm : ""]) && void 0 !== dm ? dm : [],
          Pm = mm => {
            var Hm;
            return null !== (Hm = Lm(mm, Um)) && void 0 !== Hm ? Hm : mm.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Fm = 1; Fm < Math.max(mm.length, Dm.length); Fm++) {
          var hm, bm;
          const Hm = null !== (hm = mm[Fm]) && void 0 !== hm ? hm : Bm[Fm],
            dm = null !== (bm = Dm[Fm]) && void 0 !== bm ? bm : Bm[Fm];
          if (void 0 === Hm || void 0 === dm) return !1;
          if ((!Am || null === Lm(Hm, Um)) && Pm(Hm) !== Pm(dm)) return !1
        }
        return !0
      }
      const Mm = {
          giveItem: [void 0, void 0, "1"]
        },
        Km = {
          giveItem: 1,
          applyEffect: 1
        },
        Qm = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        qm = /`([^`\n]+)`/g,
        cm = 1e3;

      function Xm(mm, Hm) {
        if (null === Hm || void 0 === Hm || mm.length > cm || !mm.includes("api.")) return null;
        const Um = new Set([...mm.matchAll(xm.h)].map((mm => {
          let [Hm] = mm;
          return Hm
        })));
        if (Um.size > 1 || 0 === Um.size && !Qm.test(mm)) return null;
        const dm = 1 === Um.size ? [...Um][0] : "onPlayerJoin",
          Am = gm(Hm.constants);
        for (const [, Fm] of mm.matchAll(qm))
          for (const mm of Fm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var Dm;
            const Um = mm[1],
              hm = Object.hasOwn(Km, Um) ? Km[Um] : void 0,
              bm = void 0 === hm ? null : Pm(Fm, mm.index + mm[0].length),
              am = null === bm || void 0 === hm ? null : Lm(bm[hm], Am);
            if (null === am) continue;
            const km = (null !== (Dm = Hm.calls) && void 0 !== Dm ? Dm : []).find((mm => {
              var Hm;
              return mm.name === Um && (0, xm.i)(mm.where) === dm && (null === (Hm = mm.strings[0]) || void 0 === Hm ? void 0 : Hm.trim().toLowerCase()) === am.trim().toLowerCase()
            }));
            var Bm;
            if (void 0 !== km) return {
              where: km.where,
              line: null !== (Bm = km.line) && void 0 !== Bm ? Bm : null,
              text: km.strings[0]
            }
          }
        return null
      }
      const tm = 4,
        jm = 2,
        Zm = 50;

      function Cm(mm) {
        var Hm, Um;
        if (null === mm || void 0 === mm) return null;
        const dm = (null !== (Hm = mm.calls) && void 0 !== Hm ? Hm : []).flatMap((mm => {
            let {
              name: Hm,
              strings: Um,
              where: dm
            } = mm;
            return "onPlayerJoin" !== (0, xm.i)(dm) || void 0 === Um[0] ? [] : "giveItem" === Hm ? [Um[0]] : "applyEffect" === Hm ? [`the ${Um[0]} effect`] : []
          })),
          Am = (null !== (Um = mm.messages) && void 0 !== Um ? Um : []).filter((mm => {
            let {
              where: Hm
            } = mm;
            return "onPlayerJoin" === (0, xm.i)(Hm)
          })).slice(0, jm).map((mm => {
            let {
              text: Hm
            } = mm;
            return JSON.stringify(Hm.length > Zm ? `${Hm.slice(0,Zm-1).trimEnd()}\u2026` : Hm)
          })),
          Dm = [...new Set(dm)].slice(0, tm),
          Bm = [...0 === Dm.length ? [] : [`gives ${nm(Dm)}`], ...0 === Am.length ? [] : [`says ${nm(Am)}`]];
        return 0 === Bm.length ? null : Bm.join(", and ")
      }

      function nm(mm) {
        var Hm;
        return mm.length <= 1 ? null !== (Hm = mm[0]) && void 0 !== Hm ? Hm : "" : `${mm.slice(0,-1).join(", ")} and ${mm[mm.length-1]}`
      }
      const om = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function zm(mm) {
        return new Set(mm.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((mm => "" === mm || om.has(mm) ? [] : /^(?:minutes?|mins?)$/.test(mm) ? ["min"] : /^(?:seconds?|secs?)$/.test(mm) ? ["sec"] : [mm.length > 3 && mm.endsWith("s") && !mm.endsWith("ss") ? mm.slice(0, -1) : mm])))
      }

      function Jm(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const dm = zm(mm),
          xm = zm(Hm);
        return dm.size >= 2 && dm.size >= Um * xm.size && [...dm].every((mm => xm.has(mm)))
      }

      function um(mm) {
        var Hm, Um;
        return void 0 === mm ? null : null !== (Hm = null === (Um = /\bapi\.(\w+)/.exec(mm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
      }
      const Tm = .7,
        em = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        Sm = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function rm(mm, Hm, Um, Dm, Fm) {
        var hm, am;
        if (null === mm || null === Hm || null === Fm || void 0 === Fm || mm.length > dm.z) return null;
        const km = (null !== (hm = Fm.messages) && void 0 !== hm ? hm : []).filter((mm => !mm.text.includes("\u2026"))),
          Rm = gm(Fm.constants),
          lm = [];
        for (const dm of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const Hm = dm[1],
            Um = Object.hasOwn(Am, Hm) ? Am[Hm] : void 0,
            xm = void 0 === Um ? null : Pm(mm, dm.index + dm[0].length),
            Dm = null === xm || void 0 === Um ? null : Lm(xm[Um], Rm);
          null !== Dm && lm.push({
            name: Hm,
            text: Dm
          })
        }
        if (/\breplace\b/i.test(Hm)) {
          var Im, Nm, sm;
          const mm = null === (Im = /`([^`\n]+)`/.exec(Hm)) || void 0 === Im || null === (Nm = Im[1]) || void 0 === Nm ? void 0 : Nm.replace(/\s+/g, " ").trim(),
            Um = void 0 === mm ? void 0 : km.find((Hm => void 0 !== Hm.line && Hm.line.replace(/\s+/g, " ").trim() === mm));
          return void 0 !== Um && 1 === lm.length && um(Um.line) === lm[0].name && Jm(lm[0].text, Um.text, Tm) && Bm(lm[0].text) !== Bm(Um.text) ? {
            kind: "sameWords",
            where: Um.where,
            line: null !== (sm = Um.line) && void 0 !== sm ? sm : null,
            text: Um.text
          } : null
        }
        const pm = new Set(Fm.callbacks.map((mm => {
            let {
              name: Hm
            } = mm;
            return Hm
          }))),
          Mm = new Set([...Hm.matchAll(xm.h)].map((mm => {
            let [Hm] = mm;
            return Hm
          })).filter((mm => pm.has(mm))));
        if (1 !== Mm.size) return null;
        const Km = [...Mm][0],
          Qm = km.filter((mm => (0, xm.i)(mm.where) === Km));
        for (const {
            name: dm,
            text: xm
          }
          of lm) {
          const mm = Qm.find((mm => um(mm.line) === dm && Jm(xm, mm.text) && Bm(xm) !== Bm(mm.text)));
          var qm;
          if (void 0 !== mm) return {
            kind: "sameWords",
            where: mm.where,
            line: null !== (qm = mm.line) && void 0 !== qm ? qm : null,
            text: mm.text
          }
        }
        const cm = Qm.find((mm => void 0 !== mm.line && /\bapi\.sendMessage\b/.test(mm.line))),
          Xm = em.test(`${null!==Um&&void 0!==Um?Um:""}\n${Dm}`);
        var tm;
        if ("onPlayerJoin" === Km && void 0 !== cm && Xm && lm.some((mm => {
            let {
              name: Hm
            } = mm;
            return "sendMessage" === Hm
          }))) return {
          kind: "secondMessage",
          where: cm.where,
          line: null !== (tm = cm.line) && void 0 !== tm ? tm : null,
          text: cm.text
        };
        const jm = (null !== (am = Fm.calls) && void 0 !== am ? am : []).filter((mm => "giveItem" === mm.name && (0, xm.i)(mm.where) === Km && void 0 !== mm.strings[0]));
        return Sm.test(null !== Um && void 0 !== Um ? Um : "") && mm.split("\n").some((mm => /\bapi\.giveItem\s*\(/.test(mm) && null !== bm(mm, Hm, Fm, !0))) && jm.length > 0 ? {
          kind: "gives",
          where: Km,
          items: [...new Set(jm.map((mm => mm.strings[0])))]
        } : null
      }

      function gm(mm) {
        return new Map(mm.flatMap((mm => {
          var Hm;
          let {
            name: Um,
            value: dm
          } = mm;
          const xm = null === (Hm = /^(["'`])(.*)\1$/.exec(dm)) || void 0 === Hm ? void 0 : Hm[2];
          return void 0 === xm ? [] : [
            [Um, xm]
          ]
        })))
      }
    },
    10277: (mm, Hm, Um) => {
      Um.d(Hm, {
        d: () => xm,
        h: () => dm,
        i: () => Am,
        l: () => Dm,
        o: () => Bm
      });
      const dm = /\b(?:on[A-Z]\w*|tick)\b/g,
        xm = /tick|loop|update/i;

      function Am(mm) {
        return mm.split(" > ")[0].trim()
      }

      function Dm(mm) {
        return mm.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((mm => mm.split(">").map((mm => mm.trim()))))
      }

      function Bm(mm) {
        var Hm;
        const Um = mm.trim(),
          dm = null === (Hm = /^\((.*)\)$/.exec(Um)) || void 0 === Hm ? void 0 : Hm[1];
        if (void 0 === dm) return Um;
        let xm = 0;
        for (const Am of dm)
          if (xm += "(" === Am ? 1 : ")" === Am ? -1 : 0, xm < 0) return Um;
        return dm.trim()
      }
    },
    10263: (mm, Hm, Um) => {
      Um.d(Hm, {
        c: () => cm,
        d: () => Xm
      });
      var dm = Um(10237),
        xm = Um(8660);
      const Am = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        Dm = /(<=|>=|<|>)\s*$/,
        Bm = /^\s*(<=|>=|<|>)(?![<>=])/,
        Pm = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Lm = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Fm = 50,
        hm = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function bm(mm) {
        return Am.test(mm.split(".").pop())
      }

      function am(mm, Hm, Um) {
        let dm = 0,
          xm = Hm;
        for (; xm >= 0 && xm < mm.length; xm += Um) {
          const Hm = mm[xm],
            Am = 1 === Um ? ")]}" : "([{";
          if ((1 === Um ? "([{" : ")]}").includes(Hm)) dm++;
          else if (Am.includes(Hm)) {
            if (0 === dm) break;
            dm--
          } else if (0 === dm) {
            const dm = 1 === Um ? mm.slice(xm, xm + 2) : mm.slice(xm - 1, xm + 1),
              Am = ">" === Hm && "=" === mm[xm - 1];
            if ("&&" === dm || "||" === dm || "?:,;".includes(Hm) || "=" === Hm && "<=" !== dm && ">=" !== dm || Am) break;
            if ("!" === Hm && -1 === Um && "=" !== mm[xm + 1]) return null
          }
        }
        const Am = (1 === Um ? mm.slice(Hm, xm) : mm.slice(xm + 1, Hm + 1)).trim();
        return "" === Am || Am.includes("\u2026") || 0 !== dm ? null : Am
      }
      const km = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Rm = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        lm = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        Im = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Nm(mm) {
        return mm.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function sm(mm) {
        const Hm = Nm(mm);
        return /^(?:cost|price)$/.test(Hm.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(Hm[0]) || /^(?:needed|required)$/.test(Hm.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const pm = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Mm = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Km = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function Qm(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (Hm.length > Fm) return null;
        if (dm) return {
          hint: `a bigger ${mm} makes \`${Hm}\` true later, so it lasts longer`,
          ...km
        };
        const Bm = `a bigger ${mm} makes \`${Hm}\` true ${Um?"more":"less"} often`,
          Pm = function(mm, Hm, Um, dm) {
            var xm, Am;
            if (null === Hm || ! function(mm) {
                const Hm = Nm(mm);
                return Hm.includes("void") || Hm.includes("height") || "y" === Hm.at(-1) && Hm.some((mm => Km.test(mm)))
              }(mm) || !Mm.test(Hm)) return null;
            const [Dm, Bm] = dm ? ["sooner", "later"] : ["later", "sooner"], Pm = null !== Um && /^-?\d+(?:\.\d+)?$/.test(Um.trim()) ? Number(Um) : null, Lm = null !== (xm = null === Um || void 0 === Um || null === (Am = Um.trim().split(".")[1]) || void 0 === Am ? void 0 : Am.length) && void 0 !== xm ? xm : 0, Fm = mm => Number(((null !== Pm && void 0 !== Pm ? Pm : 0) + mm).toFixed(Lm)), hm = null === Pm ? "" : ` (${Fm(3)} ${Dm} than ${Pm}, ${Fm(-3)} ${Bm})`;
            return {
              bigger: `higher = players are caught ${Dm}`,
              smaller: `lower = players are caught ${Bm}`,
              example: hm
            }
          }(mm, xm, Am, Um !== Dm);
        var Lm;
        return null === Pm ? Um && null !== xm && Im.test(xm) ? {
          hint: Bm,
          ...lm
        } : {
          hint: Bm,
          ...null !== (Lm = sm(mm)) && void 0 !== Lm ? Lm : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${Bm}: ${Pm.bigger}${Pm.example}`,
          bigger: Pm.bigger,
          smaller: Pm.smaller
        }
      }

      function qm(mm, Hm) {
        const Um = (0, dm.j)(mm);
        if (function(mm, Hm) {
            const Um = new RegExp(`^\\s*${(0,dm.j)(mm)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...Hm.matchAll(/\bsetTimeout\s*\(/g)].some((mm => {
              const dm = function(mm, Hm) {
                let Um = 0,
                  dm = null,
                  xm = -1;
                for (let Am = Hm; Am < mm.length; Am++) {
                  const Hm = mm[Am];
                  if (null !== dm) "\\" === Hm ? Am++ : Hm === dm && (dm = null);
                  else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
                  else if ("([{".includes(Hm)) Um++;
                  else if (")]}".includes(Hm)) {
                    if (0 === Um) return -1 === xm ? null : mm.slice(xm + 1, Am);
                    Um--
                  } else "," === Hm && 0 === Um && (xm = Am)
                }
                return null
              }(Hm, mm.index + mm[0].length);
              return null !== dm && Um.test(dm)
            }))
          }(mm, Hm)) return {
          hint: `a bigger ${mm} makes the wait before it runs longer`,
          ...Rm
        };
        const xm = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Um}(?![\\w$])(?!\\s*[/-])`);
        return bm(mm) && xm.test(Hm) ? {
          hint: `a bigger ${mm} makes it last longer`,
          ...km
        } : null
      }

      function cm(mm, Hm) {
        var Um;
        return null !== (Um = function(mm, Hm, Um) {
          const Am = `${(0,dm.j)(mm)}(?![\\w$])`,
            Fm = mm => (0, xm.g)(mm, new RegExp(Am), xm.n).length > 0;
          for (const dm of (0, xm.g)(Hm, new RegExp(Am, "g"), xm.n)) {
            const Am = Hm.slice(0, dm.index),
              km = Hm.slice(dm.index + mm.length),
              Rm = (0, xm.g)(Am, Dm, (0, xm.l)("<>=!"))[0];
            if (void 0 !== Rm && Pm.test(km)) {
              const dm = Rm[1],
                xm = am(Hm, Am.length - Rm[0].length - 1, -1);
              if (null !== xm && !Fm(xm)) {
                const Hm = dm.startsWith(">") && bm(mm) && hm.test(xm);
                return Qm(mm, `${xm} ${dm} ${mm}`, dm.startsWith("<"), Hm, xm, Um, pm.test(km))
              }
            }
            const lm = Bm.exec(km);
            if (null !== lm && Lm.test(Am)) {
              const xm = lm[1],
                Am = am(Hm, dm.index + mm.length + lm[0].length, 1);
              if (null !== Am && !Fm(Am)) return Qm(mm, `${mm} ${xm} ${Am}`, xm.startsWith(">"), !1, Am, Um, pm.test(km))
            }
          }
          return null
        }(mm, Hm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Um ? Um : qm(mm, Hm)
      }

      function Xm(mm, Hm) {
        var Um, dm;
        return null !== (Um = null === (dm = cm(mm, Hm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === dm ? void 0 : dm.hint) && void 0 !== Um ? Um : null
      }
    },
    10259: (mm, Hm, Um) => {
        Um.d(Hm, {
          C: () => Em,
          F: () => Nm,
          d: () => km,
          e: () => Fm,
          g: () => gm,
          h: () => Tm,
          k: () => Pm,
          o: () => Zm,
          s: () => nm,
          t: () => Km,
          v: () => Ym,
          w: () => Jm,
          x: () => Rm,
          z: () => lm
        });
        var dm = Um(10263),
          xm = Um(10269),
          Am = Um(10281);
        const Dm = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          Bm = /[\u0000-\u001f\u007f-\u009f]/g;

        function Pm(mm, Hm) {
          const Um = mm.replace(Dm, "").replace(Bm, " ").replace(/\s+/g, " ").trim();
          return Um.length > Hm ? `${Lm(Um,Hm-1).trimEnd()}\u2026` : Um
        }

        function Lm(mm, Hm) {
          const Um = mm.charCodeAt(Hm - 1);
          return mm.slice(0, Um >= 55296 && Um <= 56319 ? Hm - 1 : Hm)
        }

        function Fm(mm, Hm) {
          return mm.length <= Hm ? mm : `${Lm(mm,Math.max(0,Hm-1))}\u2026`
        }
        const hm = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          bm = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          am = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function km(mm) {
          var Hm, Um, dm, xm;
          const Am = Pm(mm, 1 / 0);
          if ("" === Am) return "empty";
          const Dm = null !== (Hm = null === (Um = Am.match(hm)) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0,
            Bm = null !== (dm = null === (xm = Am.match(am)) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0;
          return Dm > 0 && (bm.test(Am) ? Dm >= Bm : Dm >= 2 && Dm > Bm) ? "updateNotes" : "description"
        }

        function Rm(mm) {
          return `game-text-${mm}`
        }

        function lm() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const Im = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Nm(mm, Hm) {
          let Um = Hm;
          for (let dm = ""; Um !== dm;) dm = Um, Um = Um.replace(Im, "");
          return `<${mm}>\n${Um}\n</${mm}>`
        }
        const sm = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          pm = .15,
          Mm = 100,
          Km = "Messages my game sends";

        function Qm(mm) {
          return mm.map((mm => {
                let {
                  text: Hm,
                  where: Um,
                  line: dm
                } = mm;
                return void 0 === dm ? `- ${Um}: ${JSON.stringify(Fm(Hm,Mm))}` : `- ${Um}, current line ${xm=dm,xm.includes("`")?`\`\` ${xm} \`\``: `\`${xm}\``
              }
              `;var xm}))}const qm=/[<>*/%+]|-\s*[\w(]|[!=]==?/,cm=.2;function Xm(mm){return mm>=1e3?Math.round(mm/100)/10+"k":String(mm)}function tm(mm,Hm){return mm.length>Hm?`
              $ {
                Lm(mm, Hm - 2)
              }
              \u2026.
              `:mm}function jm(mm,Hm,Um){const dm=[];let xm=0;for(const[Am,Dm]of mm.entries()){const Bm=mm.length-Am-1,Pm=Bm>0?Um(Bm).length+1:0;if(xm+Dm.length+1+Pm>Hm){const xm=mm.length-Am;return 0===dm.length&&Um(xm).length>Hm?[]:[...dm,Um(xm)]}dm.push(Dm),xm+=Dm.length+1}return dm}const Zm=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Cm=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],nm=Object.fromEntries(Cm.map((mm=>{let{callback:Hm,params:Um}=mm;return[Hm,Um]}))),om=2;function zm(mm,Hm){const Um=[];for(const dm of(null!==Hm&&void 0!==Hm?Hm:[]).slice(0,om)){if(null===dm)break;Um.push(dm)}return 0===Um.length?mm:`
              $ {
                mm
              }($ {
                Um.join(", ")
              })`}function Jm(mm,Hm){let Um=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const dm=new Map(mm.callbacks.map((mm=>{let{name:Hm,params:Um}=mm;return[Hm,Um]}))),xm=[...Hm,...dm.keys()].join(" "),Am=Cm.filter((mm=>{let{callback:Hm,pattern:Am,isOnlyDefined:Dm}=mm;return(!Um||"tick"!==Hm)&&(dm.has(Hm)||!0!==Dm&&(void 0===Am||Am.test(xm)))})),Dm=Tm(mm),Bm=Am.map((mm=>{let{callback:Hm,action:Um,params:xm}=mm;const Am=dm.has(Hm),Bm=dm.get(Hm),Pm=zm(Hm,Am?Bm:xm),Lm=Am&&0===(null===Bm||void 0===Bm?void 0:Bm.length)&&xm.length>0?`, add its parameter$ {
                1 === xm.length ? "" : "s"
              }
              $ {
                xm.join(", ")
              }
              `:"";return`
              $ {
                Pm
              }($ {
                  Um
                }
                $ {
                  Am || Dm ? "" : ", not in my code yet"
                }
                $ {
                  Lm
                })`})),Pm=Um?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                Bm.join(", ")
              }.$ {
                Pm
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const um=/past \d+k characters|don'
              t parse / ;

              function Tm(mm) {
                return mm.omitted.some((mm => um.test(mm)))
              }
              const em = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Sm = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, rm = /snapshot|balance|heartbeat|periodic|autosave/i;

              function gm(mm, Hm, Um) {
                var dm;
                const xm = (null !== (dm = null === Um || void 0 === Um ? void 0 : Um.events) && void 0 !== dm ? dm : []).filter((Hm => Hm.isLiteralType && Hm.eventType.toLowerCase() === mm.toLowerCase()));
                return xm.length > 0 && xm.every((mm => {
                  let {
                    where: Hm,
                    guard: Um
                  } = mm;
                  const dm = Hm.split(" > ")[0];
                  return em.has(dm) || "tick" === Hm && (null === Um || Sm.test(Um))
                })) ? "timed" : rm.test(mm) || rm.test(Hm) ? "named" : null
              }

              function ym(mm) {
                return `fires when: ${mm.where}${null===mm.guard?"":` if ${mm.guard}`}`
              }

              function Em(mm, Hm, Um) {
                var xm;
                let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm.length;
                const Bm = mm => Math.floor(Um * sm[mm]),
                  Pm = [],
                  Lm = mm.sources.map((mm => `${mm.name} (${Xm(mm.chars)} characters)`)),
                  hm = `Code: ${Xm(mm.totalChars)} characters, ${mm.codeBlockCount} code block${1===mm.codeBlockCount?"":"s"}, ${mm.style}. Largest: ${Lm.join(", ")}.`;
                Pm.push(tm(hm, Bm("sources")));
                const bm = new Map;
                for (const dm of mm.events) {
                  var am;
                  const mm = dm.isLiteralType ? dm.eventType : `(${dm.eventType})`;
                  bm.set(mm, [...null !== (am = bm.get(mm)) && void 0 !== am ? am : [], dm])
                }
                const km = new Map([...bm].map((mm => {
                    let [Hm, Um] = mm;
                    return [Hm.toLowerCase(), {
                      eventType: Hm,
                      events: Um
                    }]
                  }))),
                  Rm = new Set;
                let lm = !1;
                const Im = mm => {
                    const Hm = bm.has(mm) ? {
                      eventType: mm,
                      events: bm.get(mm)
                    } : km.get(mm.toLowerCase());
                    return void 0 === Hm ? lm = !0 : Rm.add(Hm.eventType), Hm
                  },
                  Nm = Hm.slice(0, Dm).map((mm => {
                    let {
                      eventType: Hm
                    } = mm;
                    const Um = Im(Hm);
                    return void 0 === Um ? `- ${Hm}: not in the current code` : `- ${Hm}: ${function(mm){const Hm=mm.map(ym),Um=[...new Set(mm.flatMap((mm=>null===mm.numberExpression?[]:[mm.numberExpression])))],dm=[...new Set(mm.flatMap((mm=>null===mm.valueExpression?[]:[mm.valueExpression])))];return[...Hm,...dm.length>0?[`value = ${dm.join(" or ")}`]:[],...Um.length>0?[`number = ${Um.join(" or ")}`]:[],...mm.some((mm=>!mm.hasPosition))?[]:["with a position"]].join("; ")}(Um.events)}`
                  }));
                for (const {
                    eventType: dm
                  }
                  of Hm.slice(Dm)) Im(dm);
                Nm.length > 0 && Pm.push("Events in my data, and where my code sends them:", ...jm(Nm, Bm("events"), (mm => `- and ${mm} more`)));
                const Cm = [...bm.keys()].filter((mm => !Rm.has(mm) && (!lm || bm.get(mm).some((mm => mm.isLiteralType)))));
                if (Cm.length > 0) {
                  const mm = `Events my code already sends that my data doesn't show yet, so they are built already: ${Cm.join(", ")}.`;
                  Pm.push(tm(mm, Bm("codeOnlyEvents")))
                }
                if (mm.analyticsHelpers.length > 0 && Pm.push(`My code sends events through its own function${1===mm.analyticsHelpers.length?"":"s"} ${mm.analyticsHelpers.join(", ")}.`), Pm.push(mm.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), mm.callbacks.length > 0) {
                  const Hm = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${mm.callbacks.map((mm=>{const Hm=[Zm.get(mm.name),mm.chars>0?`${Xm(mm.chars)} characters`:void 0].filter((mm=>void 0!==mm)),Um=zm(mm.name,mm.params);return Hm.length>0?`${Um} (${Hm.join(", ")})`:Um})).join(", ")}.`;
                  Pm.push(tm(Hm, Bm("callbacks")))
                } else Pm.push("My code defines no game callbacks.");
                const nm = null !== (xm = mm.messages) && void 0 !== xm ? xm : [];
                let om = Bm("playerText");
                if (nm.length > 0) {
                  const mm = [`${Km} players, with where and its current line if known:`, ...jm(Qm(nm), Math.floor(Um * pm), (mm => `- and ${mm} more`))];
                  Pm.push(...mm), om -= mm.join("\n").length + 1
                }
                const Jm = nm.map((mm => {
                    let {
                      text: Hm
                    } = mm;
                    return Hm.toLowerCase()
                  })),
                  um = mm.playerText.filter((mm => {
                    const Hm = mm.toLowerCase().trim();
                    return !Jm.some((mm => mm.includes(Hm)))
                  })).map((mm => `- ${JSON.stringify(Fm(mm,Mm))}`)),
                  Tm = nm.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                um.length > 0 && om > Tm.length && Pm.push(Tm, ...jm(um, om, (mm => `- and ${mm} more`)));
                const em = 0 === mm.omitted.length ? null : tm(`Left out of this summary of my code: ${mm.omitted.join("; ")}.`, Bm("notes")),
                  Sm = Um - Pm.join("\n").length - 1 - (null === em ? 0 : em.length + 1);
                return Pm.push(... function(mm, Hm) {
                  let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
                  const xm = mm.map((mm => {
                      let {
                        name: Hm,
                        value: Um,
                        declaredWith: dm
                      } = mm;
                      const xm = (0, Am.i)(Hm);
                      return null !== xm ? `${xm.object} { ${xm.key}: ${Um} }` : `${void 0===dm?"":`${dm} `}${Hm} = ${Um}`
                    })),
                    Dm = mm.map((mm => void 0 === mm.usedIn ? null : (0, dm.d)(mm.name, mm.usedIn, mm.value))),
                    Bm = Hm => null !== Dm[Hm] ? 2 : Number(qm.test(mm[Hm].usedIn)),
                    Pm = mm.map(((mm, Hm) => ({
                      index: Hm,
                      usedIn: mm.usedIn
                    }))).filter((mm => {
                      let {
                        usedIn: Hm
                      } = mm;
                      return void 0 !== Hm
                    })).sort(((mm, Hm) => Bm(mm.index) - Bm(Hm.index) || Hm.index - mm.index)),
                    Lm = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let dm = 0; dm < Pm.length; dm++) {
                    const Um = new Set(Pm.slice(0, dm).map((mm => {
                        let {
                          index: Hm
                        } = mm;
                        return Hm
                      }))),
                      Am = mm.map(((mm, Hm) => {
                        if (void 0 === mm.usedIn || Um.has(Hm)) return `- ${xm[Hm]}`;
                        const dm = Dm[Hm];
                        return null === dm ? `- ${xm[Hm]}, used in: ${mm.usedIn}` : `- ${xm[Hm]}, used in: ${mm.usedIn.replace(/;$/,"")}. So ${dm}`
                      }));
                    if ([Lm, ...Am].join("\n").length <= Hm) return [Lm, ...Am]
                  }
                  const Fm = jm(xm, Math.min(Hm, Um) - 40, (mm => `and ${mm} more`));
                  return 0 === Fm.length ? [] : [`Constants my code is tuned by: ${Wm(Fm).join("; ")}.`]
                }(mm.constants, Math.max(Bm("constants"), Math.min(Sm, Math.floor(Um * cm))), Bm("constants"))), null !== em && Pm.push(em), Pm
              }
              const Vm = /^(.+?) \{ (.*) \}$/;

              function Wm(mm) {
                const Hm = [];
                let Um = null;
                for (const xm of mm) {
                  var dm;
                  const mm = Vm.exec(xm);
                  null === mm || (null === (dm = Um) || void 0 === dm ? void 0 : dm.object) !== mm[1] ? (Um = null === mm ? null : {
                    object: mm[1],
                    properties: [mm[2]]
                  }, Hm.push(xm)) : (Um.properties.push(mm[2]), Hm[Hm.length - 1] = `${Um.object} { ${Um.properties.join(", ")} }`)
                }
                return Hm
              }
              const Om = 8, fm = 4, Gm = 4, wm = 60;

              function Ym(mm, Hm) {
                var Um, dm, Am;
                const Dm = [],
                  Bm = Hm.slice(0, Om).map((mm => {
                    let {
                      eventType: Hm,
                      values: Um
                    } = mm;
                    const dm = (null !== Um && void 0 !== Um ? Um : []).filter((mm => "" !== mm)),
                      xm = dm.slice(0, fm).join(", ");
                    return 0 === dm.length ? Hm : `${Hm} (${xm}${dm.length>fm?", \u2026":""})`
                  })),
                  Pm = new Set(Hm.map((mm => {
                    let {
                      eventType: Hm
                    } = mm;
                    return Hm.toLowerCase()
                  }))),
                  Lm = (null !== (Um = null === mm || void 0 === mm ? void 0 : mm.events) && void 0 !== Um ? Um : []).filter((mm => mm.isLiteralType && !Pm.has(mm.eventType.toLowerCase()))).map((mm => mm.eventType)),
                  hm = [...Bm, ...new Set(Lm)].slice(0, Om + 2);
                hm.length > 0 && Dm.push(`- Logs these custom events: ${hm.join(", ")}.`);
                const bm = (0, xm.z)(mm);
                if (null !== bm && Dm.push(`- When a player joins (onPlayerJoin), my code already ${bm}.`), null !== mm && 0 === (null !== (dm = null === (Am = mm.messages) || void 0 === Am ? void 0 : Am.length) && void 0 !== dm ? dm : 0)) {
                  const Hm = mm.playerText.slice(0, Gm).map((mm => JSON.stringify(Fm(mm, wm))));
                  Hm.length > 0 && Dm.push(`- Already shows players messages like ${Hm.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return Dm
              }
            }, 10281: (mm, Hm, Um) => {
              Um.d(Hm, {
                b: () => Pm,
                e: () => Km,
                h: () => lm,
                i: () => Bm,
                l: () => xm,
                p: () => Dm,
                s: () => am,
                t: () => Fm,
                x: () => bm,
                y: () => Lm
              });
              const dm = [{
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
                xm = new Set(dm.map((mm => {
                  let {
                    call: Hm
                  } = mm;
                  return /^api\.(\w+)/.exec(Hm)[1]
                }))),
                Am = "Game API calls";

              function Dm() {
                return [`${Am}, the only ones your code may use (playerId: the player, as my callback names it):`, ...dm.map((mm => {
                  let {
                    call: Hm,
                    does: Um
                  } = mm;
                  return `- \`${Hm}\`: ${Um}`
                }))]
              }

              function Bm(mm) {
                const Hm = mm.lastIndexOf(".");
                return -1 === Hm ? null : {
                  object: mm.slice(0, Hm),
                  key: mm.slice(Hm + 1)
                }
              }

              function Pm(mm) {
                const Hm = new Map;
                for (const {
                    name: Am
                  }
                  of mm) {
                  var Um, dm, xm;
                  const mm = null !== (Um = null === (dm = Bm(Am)) || void 0 === dm ? void 0 : dm.key) && void 0 !== Um ? Um : Am;
                  Hm.set(mm, (null !== (xm = Hm.get(mm)) && void 0 !== xm ? xm : 0) + 1)
                }
                return Hm
              }

              function Lm(mm, Hm) {
                var Um;
                const dm = null === (Um = Bm(mm)) || void 0 === Um ? void 0 : Um.key;
                return void 0 !== dm && 1 === Hm.get(dm) ? dm : null
              }

              function Fm(mm) {
                const Hm = mm.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Hm) ? Number(Hm.replace(/_/g, "")) : null
              }

              function hm(mm) {
                const {
                  name: Hm,
                  value: Um,
                  declaredWith: dm,
                  isOwnLine: xm
                } = mm;
                if (void 0 === dm || !0 !== xm || Um.includes("\u2026") || /^["'`]/.test(Um)) return null;
                const Am = Bm(Hm);
                return null === Am ? `${dm} ${Hm} = ${Um}` : `${Am.key}: ${Um},`
              }

              function bm(mm) {
                return null === mm || void 0 === mm ? null : new Map(mm.constants.flatMap((mm => {
                  const Hm = hm(mm);
                  return null === Hm ? [] : [
                    [mm.name, Hm]
                  ]
                })))
              }

              function am(mm) {
                const Hm = hm(mm);
                if (null === Hm) return null;
                const Um = Bm(mm.name);
                return `current line \`${Hm}\`${null===Um?"":` inside \`${Um.object}\``}`
              }
              const km = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Rm = 200;

              function lm(mm) {
                const Hm = mm.length > Rm ? null : km.exec(mm.trim());
                return null === Hm ? null : {
                  path: Hm[2],
                  value: Hm[3].trim()
                }
              }
              const Im = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Nm = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                sm = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                pm = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Mm = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Km(mm, Hm, Um, dm) {
                var xm, Am, Dm;
                let Pm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Lm = mm.split("\n").filter((mm => "" !== mm.trim())),
                  Fm = 1 === Lm.length ? Lm[0].trim() : "",
                  hm = Fm.length > Rm ? null : km.exec(Fm);
                if (null === hm) return {
                  code: mm,
                  where: Hm
                };
                const [, bm, am, lm] = hm, Km = Bm(am), qm = null !== (xm = null === Km || void 0 === Km ? void 0 : Km.key) && void 0 !== xm ? xm : am, cm = `${qm}: ${lm.trim()},`, Xm = null === Hm || null === (Am = sm.exec(Hm)) || void 0 === Am ? void 0 : Am[1];
                if (null !== Km && void 0 !== Xm && !Qm(Xm, Km.object)) return {
                  code: mm,
                  where: Hm
                };
                if (null !== Hm && (null === (Dm = Im.exec(Hm)) || void 0 === Dm ? void 0 : Dm[1]) === qm) return {
                  code: cm,
                  where: Hm
                };
                const tm = null === Hm ? null : Nm.exec(Hm);
                if (null === Km && void 0 === bm && (null === tm || void 0 === tm ? void 0 : tm[2]) === am) return {
                  code: `${tm[1]} ${am} = ${lm.trim()}`,
                  where: Hm
                };
                if (null === Km || !0 !== (null === Um || void 0 === Um ? void 0 : Um.has(am))) return {
                  code: mm,
                  where: Hm
                };
                if (!(null === Hm || /\breplace the line\b/i.test(Hm) || [...Hm.matchAll(Mm)].some((mm => {
                    let [Hm] = mm;
                    return Qm(Hm, Km.object)
                  })))) return {
                  code: mm,
                  where: Hm
                };
                const jm = null === Pm || void 0 === Pm ? void 0 : Pm.get(am),
                  Zm = null === Hm ? null : pm.exec(Hm),
                  Cm = void 0 !== jm && jm.startsWith(`${qm}:`) ? jm : null !== Zm && Zm[1] === am ? `${qm}: ${Zm[2].trim()},` : null;
                return null !== Cm ? {
                  code: cm,
                  where: `${dm("Replace the line")} \`${Cm}\` ${dm("inside")} \`${Km.object}\``
                } : {
                  code: cm,
                  where: void 0 === Xm ? `${dm("Replace the line starting")} \`${qm}:\` ${dm("inside")} \`${Km.object}\`` : Hm
                }
              }

              function Qm(mm, Hm) {
                return mm === Hm || Hm.startsWith(`${mm}.`)
              }
            }, 10237: (mm, Hm, Um) => {
              Um.d(Hm, {
                C: () => pm,
                G: () => Km,
                J: () => lm,
                K: () => sm,
                M: () => Mm,
                Q: () => Nm,
                T: () => hm,
                W: () => Lm,
                _: () => am,
                c: () => km,
                f: () => Bm,
                j: () => Dm,
                m: () => Rm,
                q: () => bm,
                u: () => Fm,
                y: () => Am,
                z: () => xm
              });
              var dm = Um(8660);
              const xm = 2e3,
                Am = 2e4;

              function Dm(mm) {
                return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function Bm(mm) {
                return mm.replace(/\$/g, "\\$")
              }
              const Pm = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Lm(mm, Hm) {
                Pm.lastIndex = Hm;
                const Um = Pm.exec(mm);
                return Um.index + Um[0].length
              }

              function Fm(mm) {
                return (0, dm.x)(mm, /\s+/g, (0, dm.r)(".!?")).flatMap((mm => mm.split("\n")))
              }

              function hm(mm, Hm) {
                let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
                const dm = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
                  xm = dm.filter((mm => mm < Hm)),
                  Am = dm.find((mm => mm >= Um));
                return [0 === xm.length ? 0 : xm.at(-1) + 1, void 0 === Am ? mm.length : Am + 1]
              }

              function bm(mm, Hm) {
                const Um = mm.charCodeAt(Hm - 1);
                return mm.slice(0, Hm > 0 && Hm < mm.length && Um >= 55296 && Um <= 56319 ? Hm - 1 : Hm)
              }

              function am(mm, Hm) {
                return `${Hm}${mm.replace(/\\/g,"\\\\").split(Hm).join(`\\${Hm}`)}${Hm}`
              }

              function km(mm) {
                return mm.charAt(0).toUpperCase() + mm.slice(1)
              }

              function Rm(mm) {
                return Math.round(mm).toLocaleString("en-US")
              }

              function lm(mm) {
                return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
              }
              const Im = 3;

              function Nm(mm, Hm) {
                return lm(mm).filter((mm => mm.length >= Im && !/\d/.test(mm))).map((mm => `${mm} ${Hm}`))
              }

              function sm(mm) {
                return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(Dm).join("[`:_\\s]+")
              }

              function pm(mm) {
                return lm(mm.split(".").pop())
              }

              function Mm(mm) {
                return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Km(mm) {
                let Hm = null;
                return () => {
                  const Um = Hm ??= mm();
                  return Um.catch((() => {
                    Hm === Um && (Hm = null)
                  })), Um
                }
              }
            }
          };
          Object.freeze(modules);
          for (const mm in modules) Object.freeze(modules[mm]);