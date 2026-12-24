export const id = 169;
export const ids = [169];
export const modules = {
    9819: (ii, ui, Ui) => {
      Ui.d(ui, {
        c: () => Ni,
        e: () => Ii,
        f: () => Pi,
        i: () => ri,
        l: () => Fi,
        o: () => zi,
        r: () => Si,
        u: () => Gi,
        w: () => Xi,
        z: () => Vi
      });
      var ei = Ui(9783),
        Ri = Ui(9824);
      const Wi = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        mi = new Set(["giveItem", "applyEffect"]);

      function li(ii) {
        return ii.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Gi(ii, ui) {
        const Ui = [];
        let ei = 0,
          Ri = null,
          Wi = ui;
        for (let mi = ui; mi < ii.length; mi++) {
          const ui = ii[mi];
          if (null !== Ri) "\\" === ui ? mi++ : ui === Ri && (Ri = null);
          else if ('"' === ui || "'" === ui || "`" === ui) Ri = ui;
          else if ("([{".includes(ui)) ei++;
          else if (")]}".includes(ui)) {
            if (0 === ei) return Ui.push(ii.slice(Wi, mi).trim()), Ui;
            ei--
          } else "," === ui && 0 === ei && (Ui.push(ii.slice(Wi, mi).trim()), Wi = mi + 1)
        }
        return null
      }

      function Ii(ii, ui) {
        var Ui, ei, Ri, Wi;
        const mi = null !== (Ui = null !== (ei = null === (Ri = /^\[\s*(.*?)\s*\]$/.exec(null !== ii && void 0 !== ii ? ii : "")) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ei ? ei : ii) && void 0 !== Ui ? Ui : "",
          li = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(mi);
        return null !== li ? li[2] : null !== (Wi = ui.get(mi)) && void 0 !== Wi ? Wi : null
      }

      function vi(ii) {
        const ui = /\bapi\.\w+\s*\(/.exec(ii);
        return null === ui ? null : Gi(ii, ui.index + ui[0].length)
      }

      function Si(ii, ui, Ui, ei) {
        var Ri, Wi;
        const mi = null === (Ri = vi(ui)) || void 0 === Ri ? void 0 : Ri[0];
        if (void 0 === ii || void 0 === mi) return !1;
        if (ii.replace(/\s+/g, "") === mi.replace(/\s+/g, "")) return !0;
        const li = null === (Wi = ei.callbacks.find((ii => {
            let {
              name: ui
            } = ii;
            return ui === Ui
          }))) || void 0 === Wi ? void 0 : Wi.params,
          Gi = (null !== li && void 0 !== li ? li : []).filter((ii => null !== ii && /player|id$|^p$/i.test(ii)));
        return void 0 !== li && 1 === Gi.length
      }

      function Pi(ii, ui, Ui) {
        let vi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ii || null === ui || null === Ui || void 0 === Ui || ii.length > ei.u || /\breplace\b/i.test(ui)) return null;
        const Pi = new Set(Ui.callbacks.map((ii => {
            let {
              name: ui
            } = ii;
            return ui
          }))),
          Di = [...ui.matchAll(Ri.d)].map((ii => {
            let [ui] = ii;
            return ui
          })).filter((ii => Pi.has(ii)));
        if (1 !== new Set(Di).size) return null;
        const Zi = Di[0],
          Xi = xi(Ui.constants);
        for (const ei of ii.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Qi;
          const ui = ei[1],
            Pi = Gi(ii, ei.index + ei[0].length);
          if (null === Pi) continue;
          const Di = Object.hasOwn(Wi, ui) ? Wi[ui] : void 0;
          if (void 0 !== Di) {
            var zi;
            const ii = Ii(Pi[Di], Xi),
              ei = null === ii ? void 0 : (null !== (zi = Ui.messages) && void 0 !== zi ? zi : []).find((Ui => {
                var ei;
                const Wi = void 0 === Ui.line || null === (ei = /\bapi\.(\w+)/.exec(Ui.line)) || void 0 === ei ? void 0 : ei[1];
                return (0, Ri.h)(Ui.where) === Zi && !Ui.text.includes("\u2026") && li(Ui.text) === li(ii) && (void 0 === Wi || Wi === ui)
              }));
            var Yi;
            if (void 0 !== ei) return {
              where: ei.where,
              line: null !== (Yi = ei.line) && void 0 !== Yi ? Yi : null,
              text: ei.text
            };
            continue
          }
          if (!mi.has(ui)) continue;
          const Oi = Pi.flatMap((ii => {
              const ui = Ii(ii, Xi);
              return null === ui ? [] : [ui]
            })),
            ti = 0 === Oi.length ? void 0 : (null !== (Qi = Ui.calls) && void 0 !== Qi ? Qi : []).find((ii => ii.name === ui && (0, Ri.h)(ii.where) === Zi && ii.strings.join("\n") === Oi.join("\n") && (void 0 === ii.line || Si(Pi[0], ii.line, Zi, Ui)) && (vi || void 0 === ii.line || si(Pi, ii.line, Xi, !0))));
          var di;
          if (void 0 !== ti) return {
            where: ti.where,
            line: null !== (di = ti.line) && void 0 !== di ? di : null,
            text: ti.strings.join(", ")
          }
        }
        return null
      }
      const Di = /^\s*api\.\w+\s*\(/,
        Zi = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Xi(ii, ui, Ui) {
        if (null === ii || ii.length > ei.u) return null;
        const Ri = ii.split("\n"),
          Wi = [],
          mi = [];
        let li = "";
        for (const ei of Ri) {
          const ii = Qi(ei) && !Yi(li) ? Pi(ei, ui, Ui) : null;
          null !== ii && di(ei, ii, Ui) ? Wi.push({
            line: ei.trim(),
            done: ii
          }) : mi.push(ei), "" === ei.trim() || /^\s*\/\//.test(ei) || (li = ei)
        }
        const Gi = mi.join("\n").trim(),
          Ii = Gi.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          vi = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Ii);
        return 0 !== Wi.length && vi ? {
          code: Gi,
          leftOut: Wi
        } : null
      }

      function Qi(ii) {
        const ui = Di.exec(ii);
        if (null === ui) return !1;
        const Ui = zi(ii, ui[0].length);
        return null !== Ui && /^\s*;?\s*(?:\/\/.*)?$/.test(ii.slice(Ui + 1))
      }

      function zi(ii, ui) {
        let Ui = 0,
          ei = null;
        for (let Ri = ui; Ri < ii.length; Ri++) {
          const ui = ii[Ri];
          if (null !== ei) "\\" === ui ? Ri++ : ui === ei && (ei = null);
          else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
          else if ("([{".includes(ui)) Ui++;
          else if (")]}".includes(ui)) {
            if (0 === Ui) return Ri;
            Ui--
          }
        }
        return null
      }

      function Yi(ii) {
        const ui = ii.replace(/\/\/.*$/, "").trim();
        return Zi.test(ui) && !/[{;]$/.test(ui)
      }

      function di(ii, ui, Ui) {
        var ei, Ri;
        if (!mi.has(null !== (ei = yi(ii)) && void 0 !== ei ? ei : "") || null === ui.line) return !0;
        const Wi = vi(ii),
          li = xi(null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.constants) && void 0 !== Ri ? Ri : []);
        return null !== Wi && si(Wi, ui.line, li)
      }

      function si(ii, ui, Ui) {
        var ei, Ri;
        let Wi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const mi = vi(ui);
        if (null === mi) return !1;
        const li = null !== (ei = Oi[null !== (Ri = yi(ui)) && void 0 !== Ri ? Ri : ""]) && void 0 !== ei ? ei : [],
          Gi = ii => {
            var ui;
            return null !== (ui = Ii(ii, Ui)) && void 0 !== ui ? ui : ii.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let vi = 1; vi < Math.max(ii.length, mi.length); vi++) {
          var Si, Pi;
          const ui = null !== (Si = ii[vi]) && void 0 !== Si ? Si : li[vi],
            ei = null !== (Pi = mi[vi]) && void 0 !== Pi ? Pi : li[vi];
          if (void 0 === ui || void 0 === ei) return !1;
          if ((!Wi || null === Ii(ui, Ui)) && Gi(ui) !== Gi(ei)) return !1
        }
        return !0
      }
      const Oi = {
          giveItem: [void 0, void 0, "1"]
        },
        ti = {
          giveItem: 1,
          applyEffect: 1
        },
        Ti = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        qi = /`([^`\n]+)`/g,
        gi = 1e3;

      function ri(ii, ui) {
        if (null === ui || void 0 === ui || ii.length > gi || !ii.includes("api.")) return null;
        const Ui = new Set([...ii.matchAll(Ri.d)].map((ii => {
          let [ui] = ii;
          return ui
        })));
        if (Ui.size > 1 || 0 === Ui.size && !Ti.test(ii)) return null;
        const ei = 1 === Ui.size ? [...Ui][0] : "onPlayerJoin",
          Wi = xi(ui.constants);
        for (const [, vi] of ii.matchAll(qi))
          for (const ii of vi.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var mi;
            const Ui = ii[1],
              Si = Object.hasOwn(ti, Ui) ? ti[Ui] : void 0,
              Pi = void 0 === Si ? null : Gi(vi, ii.index + ii[0].length),
              Di = null === Pi || void 0 === Si ? null : Ii(Pi[Si], Wi);
            if (null === Di) continue;
            const Zi = (null !== (mi = ui.calls) && void 0 !== mi ? mi : []).find((ii => {
              var ui;
              return ii.name === Ui && (0, Ri.h)(ii.where) === ei && (null === (ui = ii.strings[0]) || void 0 === ui ? void 0 : ui.trim().toLowerCase()) === Di.trim().toLowerCase()
            }));
            var li;
            if (void 0 !== Zi) return {
              where: Zi.where,
              line: null !== (li = Zi.line) && void 0 !== li ? li : null,
              text: Zi.strings[0]
            }
          }
        return null
      }
      const ki = 4,
        ji = 2,
        ni = 50;

      function Vi(ii) {
        var ui, Ui;
        if (null === ii || void 0 === ii) return null;
        const ei = (null !== (ui = ii.calls) && void 0 !== ui ? ui : []).flatMap((ii => {
            let {
              name: ui,
              strings: Ui,
              where: ei
            } = ii;
            return "onPlayerJoin" !== (0, Ri.h)(ei) || void 0 === Ui[0] ? [] : "giveItem" === ui ? [Ui[0]] : "applyEffect" === ui ? [`the ${Ui[0]} effect`] : []
          })),
          Wi = (null !== (Ui = ii.messages) && void 0 !== Ui ? Ui : []).filter((ii => {
            let {
              where: ui
            } = ii;
            return "onPlayerJoin" === (0, Ri.h)(ui)
          })).slice(0, ji).map((ii => {
            let {
              text: ui
            } = ii;
            return JSON.stringify(ui.length > ni ? `${ui.slice(0,ni-1).trimEnd()}\u2026` : ui)
          })),
          mi = [...new Set(ei)].slice(0, ki),
          li = [...0 === mi.length ? [] : [`gives ${Hi(mi)}`], ...0 === Wi.length ? [] : [`says ${Hi(Wi)}`]];
        return 0 === li.length ? null : li.join(", and ")
      }

      function Hi(ii) {
        var ui;
        return ii.length <= 1 ? null !== (ui = ii[0]) && void 0 !== ui ? ui : "" : `${ii.slice(0,-1).join(", ")} and ${ii[ii.length-1]}`
      }
      const Ei = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function fi(ii) {
        return new Set(ii.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ii => "" === ii || Ei.has(ii) ? [] : /^(?:minutes?|mins?)$/.test(ii) ? ["min"] : /^(?:seconds?|secs?)$/.test(ii) ? ["sec"] : [ii.length > 3 && ii.endsWith("s") && !ii.endsWith("ss") ? ii.slice(0, -1) : ii])))
      }

      function Ni(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const ei = fi(ii),
          Ri = fi(ui);
        return ei.size >= 2 && ei.size >= Ui * Ri.size && [...ei].every((ii => Ri.has(ii)))
      }

      function yi(ii) {
        var ui, Ui;
        return void 0 === ii ? null : null !== (ui = null === (Ui = /\bapi\.(\w+)/.exec(ii)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
      }
      const Ki = .7,
        ci = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        oi = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function Fi(ii, ui, Ui, mi, vi) {
        var Si, Di;
        if (null === ii || null === ui || null === vi || void 0 === vi || ii.length > ei.u) return null;
        const Zi = (null !== (Si = vi.messages) && void 0 !== Si ? Si : []).filter((ii => !ii.text.includes("\u2026"))),
          Xi = xi(vi.constants),
          Qi = [];
        for (const ei of ii.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const ui = ei[1],
            Ui = Object.hasOwn(Wi, ui) ? Wi[ui] : void 0,
            Ri = void 0 === Ui ? null : Gi(ii, ei.index + ei[0].length),
            mi = null === Ri || void 0 === Ui ? null : Ii(Ri[Ui], Xi);
          null !== mi && Qi.push({
            name: ui,
            text: mi
          })
        }
        if (/\breplace\b/i.test(ui)) {
          var zi, Yi, di;
          const ii = null === (zi = /`([^`\n]+)`/.exec(ui)) || void 0 === zi || null === (Yi = zi[1]) || void 0 === Yi ? void 0 : Yi.replace(/\s+/g, " ").trim(),
            Ui = void 0 === ii ? void 0 : Zi.find((ui => void 0 !== ui.line && ui.line.replace(/\s+/g, " ").trim() === ii));
          return void 0 !== Ui && 1 === Qi.length && yi(Ui.line) === Qi[0].name && Ni(Qi[0].text, Ui.text, Ki) && li(Qi[0].text) !== li(Ui.text) ? {
            kind: "sameWords",
            where: Ui.where,
            line: null !== (di = Ui.line) && void 0 !== di ? di : null,
            text: Ui.text
          } : null
        }
        const si = new Set(vi.callbacks.map((ii => {
            let {
              name: ui
            } = ii;
            return ui
          }))),
          Oi = new Set([...ui.matchAll(Ri.d)].map((ii => {
            let [ui] = ii;
            return ui
          })).filter((ii => si.has(ii))));
        if (1 !== Oi.size) return null;
        const ti = [...Oi][0],
          Ti = Zi.filter((ii => (0, Ri.h)(ii.where) === ti));
        for (const {
            name: ei,
            text: Ri
          }
          of Qi) {
          const ii = Ti.find((ii => yi(ii.line) === ei && Ni(Ri, ii.text) && li(Ri) !== li(ii.text)));
          var qi;
          if (void 0 !== ii) return {
            kind: "sameWords",
            where: ii.where,
            line: null !== (qi = ii.line) && void 0 !== qi ? qi : null,
            text: ii.text
          }
        }
        const gi = Ti.find((ii => void 0 !== ii.line && /\bapi\.sendMessage\b/.test(ii.line))),
          ri = ci.test(`${null!==Ui&&void 0!==Ui?Ui:""}\n${mi}`);
        var ki;
        if ("onPlayerJoin" === ti && void 0 !== gi && ri && Qi.some((ii => {
            let {
              name: ui
            } = ii;
            return "sendMessage" === ui
          }))) return {
          kind: "secondMessage",
          where: gi.where,
          line: null !== (ki = gi.line) && void 0 !== ki ? ki : null,
          text: gi.text
        };
        const ji = (null !== (Di = vi.calls) && void 0 !== Di ? Di : []).filter((ii => "giveItem" === ii.name && (0, Ri.h)(ii.where) === ti && void 0 !== ii.strings[0]));
        return oi.test(null !== Ui && void 0 !== Ui ? Ui : "") && ii.split("\n").some((ii => /\bapi\.giveItem\s*\(/.test(ii) && null !== Pi(ii, ui, vi, !0))) && ji.length > 0 ? {
          kind: "gives",
          where: ti,
          items: [...new Set(ji.map((ii => ii.strings[0])))]
        } : null
      }

      function xi(ii) {
        return new Map(ii.flatMap((ii => {
          var ui;
          let {
            name: Ui,
            value: ei
          } = ii;
          const Ri = null === (ui = /^(["'`])(.*)\1$/.exec(ei)) || void 0 === ui ? void 0 : ui[2];
          return void 0 === Ri ? [] : [
            [Ui, Ri]
          ]
        })))
      }
    },
    9824: (ii, ui, Ui) => {
      Ui.d(ui, {
        b: () => Ri,
        d: () => ei,
        h: () => Wi,
        l: () => mi,
        m: () => li
      });
      const ei = /\b(?:on[A-Z]\w*|tick)\b/g,
        Ri = /tick|loop|update/i;

      function Wi(ii) {
        return ii.split(" > ")[0].trim()
      }

      function mi(ii) {
        return ii.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ii => ii.split(">").map((ii => ii.trim()))))
      }

      function li(ii) {
        var ui;
        const Ui = ii.trim(),
          ei = null === (ui = /^\((.*)\)$/.exec(Ui)) || void 0 === ui ? void 0 : ui[1];
        if (void 0 === ei) return Ui;
        let Ri = 0;
        for (const Wi of ei)
          if (Ri += "(" === Wi ? 1 : ")" === Wi ? -1 : 0, Ri < 0) return Ui;
        return ei.trim()
      }
    },
    9813: (ii, ui, Ui) => {
      Ui.d(ui, {
        e: () => gi,
        i: () => ri
      });
      var ei = Ui(9783),
        Ri = Ui(8201);
      const Wi = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        mi = /(<=|>=|<|>)\s*$/,
        li = /^\s*(<=|>=|<|>)(?![<>=])/,
        Gi = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Ii = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        vi = 50,
        Si = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function Pi(ii) {
        return Wi.test(ii.split(".").pop())
      }

      function Di(ii, ui, Ui) {
        let ei = 0,
          Ri = ui;
        for (; Ri >= 0 && Ri < ii.length; Ri += Ui) {
          const ui = ii[Ri],
            Wi = 1 === Ui ? ")]}" : "([{";
          if ((1 === Ui ? "([{" : ")]}").includes(ui)) ei++;
          else if (Wi.includes(ui)) {
            if (0 === ei) break;
            ei--
          } else if (0 === ei) {
            const ei = 1 === Ui ? ii.slice(Ri, Ri + 2) : ii.slice(Ri - 1, Ri + 1),
              Wi = ">" === ui && "=" === ii[Ri - 1];
            if ("&&" === ei || "||" === ei || "?:,;".includes(ui) || "=" === ui && "<=" !== ei && ">=" !== ei || Wi) break;
            if ("!" === ui && -1 === Ui && "=" !== ii[Ri + 1]) return null
          }
        }
        const Wi = (1 === Ui ? ii.slice(ui, Ri) : ii.slice(Ri + 1, ui + 1)).trim();
        return "" === Wi || Wi.includes("\u2026") || 0 !== ei ? null : Wi
      }
      const Zi = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Xi = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Qi = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        zi = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Yi(ii) {
        return ii.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function di(ii) {
        const ui = Yi(ii);
        return /^(?:cost|price)$/.test(ui.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(ui[0]) || /^(?:needed|required)$/.test(ui.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const si = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Oi = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        ti = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function Ti(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          mi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (ui.length > vi) return null;
        if (ei) return {
          hint: `a bigger ${ii} makes \`${ui}\` true later, so it lasts longer`,
          ...Zi
        };
        const li = `a bigger ${ii} makes \`${ui}\` true ${Ui?"more":"less"} often`,
          Gi = function(ii, ui, Ui, ei) {
            var Ri, Wi;
            if (null === ui || ! function(ii) {
                const ui = Yi(ii);
                return ui.includes("void") || ui.includes("height") || "y" === ui.at(-1) && ui.some((ii => ti.test(ii)))
              }(ii) || !Oi.test(ui)) return null;
            const [mi, li] = ei ? ["sooner", "later"] : ["later", "sooner"], Gi = null !== Ui && /^-?\d+(?:\.\d+)?$/.test(Ui.trim()) ? Number(Ui) : null, Ii = null !== (Ri = null === Ui || void 0 === Ui || null === (Wi = Ui.trim().split(".")[1]) || void 0 === Wi ? void 0 : Wi.length) && void 0 !== Ri ? Ri : 0, vi = ii => Number(((null !== Gi && void 0 !== Gi ? Gi : 0) + ii).toFixed(Ii)), Si = null === Gi ? "" : ` (${vi(3)} ${mi} than ${Gi}, ${vi(-3)} ${li})`;
            return {
              bigger: `higher = players are caught ${mi}`,
              smaller: `lower = players are caught ${li}`,
              example: Si
            }
          }(ii, Ri, Wi, Ui !== mi);
        var Ii;
        return null === Gi ? Ui && null !== Ri && zi.test(Ri) ? {
          hint: li,
          ...Qi
        } : {
          hint: li,
          ...null !== (Ii = di(ii)) && void 0 !== Ii ? Ii : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${li}: ${Gi.bigger}${Gi.example}`,
          bigger: Gi.bigger,
          smaller: Gi.smaller
        }
      }

      function qi(ii, ui) {
        const Ui = (0, ei.f)(ii);
        if (function(ii, ui) {
            const Ui = new RegExp(`^\\s*${(0,ei.f)(ii)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...ui.matchAll(/\bsetTimeout\s*\(/g)].some((ii => {
              const ei = function(ii, ui) {
                let Ui = 0,
                  ei = null,
                  Ri = -1;
                for (let Wi = ui; Wi < ii.length; Wi++) {
                  const ui = ii[Wi];
                  if (null !== ei) "\\" === ui ? Wi++ : ui === ei && (ei = null);
                  else if ('"' === ui || "'" === ui || "`" === ui) ei = ui;
                  else if ("([{".includes(ui)) Ui++;
                  else if (")]}".includes(ui)) {
                    if (0 === Ui) return -1 === Ri ? null : ii.slice(Ri + 1, Wi);
                    Ui--
                  } else "," === ui && 0 === Ui && (Ri = Wi)
                }
                return null
              }(ui, ii.index + ii[0].length);
              return null !== ei && Ui.test(ei)
            }))
          }(ii, ui)) return {
          hint: `a bigger ${ii} makes the wait before it runs longer`,
          ...Xi
        };
        const Ri = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Ui}(?![\\w$])(?!\\s*[/-])`);
        return Pi(ii) && Ri.test(ui) ? {
          hint: `a bigger ${ii} makes it last longer`,
          ...Zi
        } : null
      }

      function gi(ii, ui) {
        var Ui;
        return null !== (Ui = function(ii, ui, Ui) {
          const Wi = `${(0,ei.f)(ii)}(?![\\w$])`,
            vi = ii => (0, Ri.d)(ii, new RegExp(Wi), Ri.l).length > 0;
          for (const ei of (0, Ri.d)(ui, new RegExp(Wi, "g"), Ri.l)) {
            const Wi = ui.slice(0, ei.index),
              Zi = ui.slice(ei.index + ii.length),
              Xi = (0, Ri.d)(Wi, mi, (0, Ri.j)("<>=!"))[0];
            if (void 0 !== Xi && Gi.test(Zi)) {
              const ei = Xi[1],
                Ri = Di(ui, Wi.length - Xi[0].length - 1, -1);
              if (null !== Ri && !vi(Ri)) {
                const ui = ei.startsWith(">") && Pi(ii) && Si.test(Ri);
                return Ti(ii, `${Ri} ${ei} ${ii}`, ei.startsWith("<"), ui, Ri, Ui, si.test(Zi))
              }
            }
            const Qi = li.exec(Zi);
            if (null !== Qi && Ii.test(Wi)) {
              const Ri = Qi[1],
                Wi = Di(ui, ei.index + ii.length + Qi[0].length, 1);
              if (null !== Wi && !vi(Wi)) return Ti(ii, `${ii} ${Ri} ${Wi}`, Ri.startsWith(">"), !1, Wi, Ui, si.test(Zi))
            }
          }
          return null
        }(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Ui ? Ui : qi(ii, ui)
      }

      function ri(ii, ui) {
        var Ui, ei;
        return null !== (Ui = null === (ei = gi(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === ei ? void 0 : ei.hint) && void 0 !== Ui ? Ui : null
      }
    },
    9807: (ii, ui, Ui) => {
        Ui.d(ui, {
          A: () => Xi,
          C: () => Qi,
          G: () => Ai,
          H: () => Yi,
          e: () => Zi,
          f: () => vi,
          g: () => xi,
          k: () => Ki,
          n: () => Gi,
          r: () => ni,
          u: () => Hi,
          w: () => ti,
          y: () => Ci,
          z: () => Ni
        });
        var ei = Ui(9813),
          Ri = Ui(9819),
          Wi = Ui(9829);
        const mi = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          li = /[\u0000-\u001f\u007f-\u009f]/g;

        function Gi(ii, ui) {
          const Ui = ii.replace(mi, "").replace(li, " ").replace(/\s+/g, " ").trim();
          return Ui.length > ui ? `${Ii(Ui,ui-1).trimEnd()}\u2026` : Ui
        }

        function Ii(ii, ui) {
          const Ui = ii.charCodeAt(ui - 1);
          return ii.slice(0, Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
        }

        function vi(ii, ui) {
          return ii.length <= ui ? ii : `${Ii(ii,Math.max(0,ui-1))}\u2026`
        }
        const Si = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          Pi = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Di = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Zi(ii) {
          var ui, Ui, ei, Ri;
          const Wi = Gi(ii, 1 / 0);
          if ("" === Wi) return "empty";
          const mi = null !== (ui = null === (Ui = Wi.match(Si)) || void 0 === Ui ? void 0 : Ui.length) && void 0 !== ui ? ui : 0,
            li = null !== (ei = null === (Ri = Wi.match(Di)) || void 0 === Ri ? void 0 : Ri.length) && void 0 !== ei ? ei : 0;
          return mi > 0 && (Pi.test(Wi) ? mi >= li : mi >= 2 && mi > li) ? "updateNotes" : "description"
        }

        function Xi(ii) {
          return `game-text-${ii}`
        }

        function Qi() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const zi = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Yi(ii, ui) {
          let Ui = ui;
          for (let ei = ""; Ui !== ei;) ei = Ui, Ui = Ui.replace(zi, "");
          return `<${ii}>\n${Ui}\n</${ii}>`
        }
        const di = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          si = .15,
          Oi = 100,
          ti = "Messages my game sends";

        function Ti(ii) {
          return ii.map((ii => {
                let {
                  text: ui,
                  where: Ui,
                  line: ei
                } = ii;
                return void 0 === ei ? `- ${Ui}: ${JSON.stringify(vi(ui,Oi))}` : `- ${Ui}, current line ${Ri=ei,Ri.includes("`")?`\`\` ${Ri} \`\``: `\`${Ri}\``
              }
              `;var Ri}))}const qi=/[<>*/%+]|-\s*[\w(]|[!=]==?/,gi=.2;function ri(ii){return ii>=1e3?Math.round(ii/100)/10+"k":String(ii)}function ki(ii,ui){return ii.length>ui?`
              $ {
                Ii(ii, ui - 2)
              }
              \u2026.
              `:ii}function ji(ii,ui,Ui){const ei=[];let Ri=0;for(const[Wi,mi]of ii.entries()){const li=ii.length-Wi-1,Gi=li>0?Ui(li).length+1:0;if(Ri+mi.length+1+Gi>ui){const Ri=ii.length-Wi;return 0===ei.length&&Ui(Ri).length>ui?[]:[...ei,Ui(Ri)]}ei.push(mi),Ri+=mi.length+1}return ei}const ni=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),Vi=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],Hi=Object.fromEntries(Vi.map((ii=>{let{callback:ui,params:Ui}=ii;return[ui,Ui]}))),Ei=2;function fi(ii,ui){const Ui=[];for(const ei of(null!==ui&&void 0!==ui?ui:[]).slice(0,Ei)){if(null===ei)break;Ui.push(ei)}return 0===Ui.length?ii:`
              $ {
                ii
              }($ {
                Ui.join(", ")
              })`}function Ni(ii,ui){let Ui=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const ei=new Map(ii.callbacks.map((ii=>{let{name:ui,params:Ui}=ii;return[ui,Ui]}))),Ri=[...ui,...ei.keys()].join(" "),Wi=Vi.filter((ii=>{let{callback:ui,pattern:Wi,isOnlyDefined:mi}=ii;return(!Ui||"tick"!==ui)&&(ei.has(ui)||!0!==mi&&(void 0===Wi||Wi.test(Ri)))})),mi=Ki(ii),li=Wi.map((ii=>{let{callback:ui,action:Ui,params:Ri}=ii;const Wi=ei.has(ui),li=ei.get(ui),Gi=fi(ui,Wi?li:Ri),Ii=Wi&&0===(null===li||void 0===li?void 0:li.length)&&Ri.length>0?`, add its parameter$ {
                1 === Ri.length ? "" : "s"
              }
              $ {
                Ri.join(", ")
              }
              `:"";return`
              $ {
                Gi
              }($ {
                  Ui
                }
                $ {
                  Wi || mi ? "" : ", not in my code yet"
                }
                $ {
                  Ii
                })`})),Gi=Ui?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                li.join(", ")
              }.$ {
                Gi
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const yi=/past \d+k characters|don'
              t parse / ;

              function Ki(ii) {
                return ii.omitted.some((ii => yi.test(ii)))
              }
              const ci = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), oi = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, Fi = /snapshot|balance|heartbeat|periodic|autosave/i;

              function xi(ii, ui, Ui) {
                var ei;
                const Ri = (null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.events) && void 0 !== ei ? ei : []).filter((ui => ui.isLiteralType && ui.eventType.toLowerCase() === ii.toLowerCase()));
                return Ri.length > 0 && Ri.every((ii => {
                  let {
                    where: ui,
                    guard: Ui
                  } = ii;
                  const ei = ui.split(" > ")[0];
                  return ci.has(ei) || "tick" === ui && (null === Ui || oi.test(Ui))
                })) ? "timed" : Fi.test(ii) || Fi.test(ui) ? "named" : null
              }

              function ai(ii) {
                return `fires when: ${ii.where}${null===ii.guard?"":` if ${ii.guard}`}`
              }

              function Ai(ii, ui, Ui) {
                var Ri;
                let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ui.length;
                const li = ii => Math.floor(Ui * di[ii]),
                  Gi = [],
                  Ii = ii.sources.map((ii => `${ii.name} (${ri(ii.chars)} characters)`)),
                  Si = `Code: ${ri(ii.totalChars)} characters, ${ii.codeBlockCount} code block${1===ii.codeBlockCount?"":"s"}, ${ii.style}. Largest: ${Ii.join(", ")}.`;
                Gi.push(ki(Si, li("sources")));
                const Pi = new Map;
                for (const ei of ii.events) {
                  var Di;
                  const ii = ei.isLiteralType ? ei.eventType : `(${ei.eventType})`;
                  Pi.set(ii, [...null !== (Di = Pi.get(ii)) && void 0 !== Di ? Di : [], ei])
                }
                const Zi = new Map([...Pi].map((ii => {
                    let [ui, Ui] = ii;
                    return [ui.toLowerCase(), {
                      eventType: ui,
                      events: Ui
                    }]
                  }))),
                  Xi = new Set;
                let Qi = !1;
                const zi = ii => {
                    const ui = Pi.has(ii) ? {
                      eventType: ii,
                      events: Pi.get(ii)
                    } : Zi.get(ii.toLowerCase());
                    return void 0 === ui ? Qi = !0 : Xi.add(ui.eventType), ui
                  },
                  Yi = ui.slice(0, mi).map((ii => {
                    let {
                      eventType: ui
                    } = ii;
                    const Ui = zi(ui);
                    return void 0 === Ui ? `- ${ui}: not in the current code` : `- ${ui}: ${function(ii){const ui=ii.map(ai),Ui=[...new Set(ii.flatMap((ii=>null===ii.numberExpression?[]:[ii.numberExpression])))],ei=[...new Set(ii.flatMap((ii=>null===ii.valueExpression?[]:[ii.valueExpression])))];return[...ui,...ei.length>0?[`value = ${ei.join(" or ")}`]:[],...Ui.length>0?[`number = ${Ui.join(" or ")}`]:[],...ii.some((ii=>!ii.hasPosition))?[]:["with a position"]].join("; ")}(Ui.events)}`
                  }));
                for (const {
                    eventType: ei
                  }
                  of ui.slice(mi)) zi(ei);
                Yi.length > 0 && Gi.push("Events in my data, and where my code sends them:", ...ji(Yi, li("events"), (ii => `- and ${ii} more`)));
                const Vi = [...Pi.keys()].filter((ii => !Xi.has(ii) && (!Qi || Pi.get(ii).some((ii => ii.isLiteralType)))));
                if (Vi.length > 0) {
                  const ii = `Events my code already sends that my data doesn't show yet, so they are built already: ${Vi.join(", ")}.`;
                  Gi.push(ki(ii, li("codeOnlyEvents")))
                }
                if (ii.analyticsHelpers.length > 0 && Gi.push(`My code sends events through its own function${1===ii.analyticsHelpers.length?"":"s"} ${ii.analyticsHelpers.join(", ")}.`), Gi.push(ii.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), ii.callbacks.length > 0) {
                  const ui = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ii.callbacks.map((ii=>{const ui=[ni.get(ii.name),ii.chars>0?`${ri(ii.chars)} characters`:void 0].filter((ii=>void 0!==ii)),Ui=fi(ii.name,ii.params);return ui.length>0?`${Ui} (${ui.join(", ")})`:Ui})).join(", ")}.`;
                  Gi.push(ki(ui, li("callbacks")))
                } else Gi.push("My code defines no game callbacks.");
                const Hi = null !== (Ri = ii.messages) && void 0 !== Ri ? Ri : [];
                let Ei = li("playerText");
                if (Hi.length > 0) {
                  const ii = [`${ti} players, with where and its current line if known:`, ...ji(Ti(Hi), Math.floor(Ui * si), (ii => `- and ${ii} more`))];
                  Gi.push(...ii), Ei -= ii.join("\n").length + 1
                }
                const Ni = Hi.map((ii => {
                    let {
                      text: ui
                    } = ii;
                    return ui.toLowerCase()
                  })),
                  yi = ii.playerText.filter((ii => {
                    const ui = ii.toLowerCase().trim();
                    return !Ni.some((ii => ii.includes(ui)))
                  })).map((ii => `- ${JSON.stringify(vi(ii,Oi))}`)),
                  Ki = Hi.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                yi.length > 0 && Ei > Ki.length && Gi.push(Ki, ...ji(yi, Ei, (ii => `- and ${ii} more`)));
                const ci = 0 === ii.omitted.length ? null : ki(`Left out of this summary of my code: ${ii.omitted.join("; ")}.`, li("notes")),
                  oi = Ui - Gi.join("\n").length - 1 - (null === ci ? 0 : ci.length + 1);
                return Gi.push(... function(ii, ui) {
                  let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
                  const Ri = ii.map((ii => {
                      let {
                        name: ui,
                        value: Ui,
                        declaredWith: ei
                      } = ii;
                      const Ri = (0, Wi.l)(ui);
                      return null !== Ri ? `${Ri.object} { ${Ri.key}: ${Ui} }` : `${void 0===ei?"":`${ei} `}${ui} = ${Ui}`
                    })),
                    mi = ii.map((ii => void 0 === ii.usedIn ? null : (0, ei.i)(ii.name, ii.usedIn, ii.value))),
                    li = ui => null !== mi[ui] ? 2 : Number(qi.test(ii[ui].usedIn)),
                    Gi = ii.map(((ii, ui) => ({
                      index: ui,
                      usedIn: ii.usedIn
                    }))).filter((ii => {
                      let {
                        usedIn: ui
                      } = ii;
                      return void 0 !== ui
                    })).sort(((ii, ui) => li(ii.index) - li(ui.index) || ui.index - ii.index)),
                    Ii = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let ei = 0; ei < Gi.length; ei++) {
                    const Ui = new Set(Gi.slice(0, ei).map((ii => {
                        let {
                          index: ui
                        } = ii;
                        return ui
                      }))),
                      Wi = ii.map(((ii, ui) => {
                        if (void 0 === ii.usedIn || Ui.has(ui)) return `- ${Ri[ui]}`;
                        const ei = mi[ui];
                        return null === ei ? `- ${Ri[ui]}, used in: ${ii.usedIn}` : `- ${Ri[ui]}, used in: ${ii.usedIn.replace(/;$/,"")}. So ${ei}`
                      }));
                    if ([Ii, ...Wi].join("\n").length <= ui) return [Ii, ...Wi]
                  }
                  const vi = ji(Ri, Math.min(ui, Ui) - 40, (ii => `and ${ii} more`));
                  return 0 === vi.length ? [] : [`Constants my code is tuned by: ${bi(vi).join("; ")}.`]
                }(ii.constants, Math.max(li("constants"), Math.min(oi, Math.floor(Ui * gi))), li("constants"))), null !== ci && Gi.push(ci), Gi
              }
              const Mi = /^(.+?) \{ (.*) \}$/;

              function bi(ii) {
                const ui = [];
                let Ui = null;
                for (const Ri of ii) {
                  var ei;
                  const ii = Mi.exec(Ri);
                  null === ii || (null === (ei = Ui) || void 0 === ei ? void 0 : ei.object) !== ii[1] ? (Ui = null === ii ? null : {
                    object: ii[1],
                    properties: [ii[2]]
                  }, ui.push(Ri)) : (Ui.properties.push(ii[2]), ui[ui.length - 1] = `${Ui.object} { ${Ui.properties.join(", ")} }`)
                }
                return ui
              }
              const Ji = 8, wi = 4, Bi = 4, Li = 60;

              function Ci(ii, ui) {
                var Ui, ei, Wi;
                const mi = [],
                  li = ui.slice(0, Ji).map((ii => {
                    let {
                      eventType: ui,
                      values: Ui
                    } = ii;
                    const ei = (null !== Ui && void 0 !== Ui ? Ui : []).filter((ii => "" !== ii)),
                      Ri = ei.slice(0, wi).join(", ");
                    return 0 === ei.length ? ui : `${ui} (${Ri}${ei.length>wi?", \u2026":""})`
                  })),
                  Gi = new Set(ui.map((ii => {
                    let {
                      eventType: ui
                    } = ii;
                    return ui.toLowerCase()
                  }))),
                  Ii = (null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.events) && void 0 !== Ui ? Ui : []).filter((ii => ii.isLiteralType && !Gi.has(ii.eventType.toLowerCase()))).map((ii => ii.eventType)),
                  Si = [...li, ...new Set(Ii)].slice(0, Ji + 2);
                Si.length > 0 && mi.push(`- Logs these custom events: ${Si.join(", ")}.`);
                const Pi = (0, Ri.z)(ii);
                if (null !== Pi && mi.push(`- When a player joins (onPlayerJoin), my code already ${Pi}.`), null !== ii && 0 === (null !== (ei = null === (Wi = ii.messages) || void 0 === Wi ? void 0 : Wi.length) && void 0 !== ei ? ei : 0)) {
                  const ui = ii.playerText.slice(0, Bi).map((ii => JSON.stringify(vi(ii, Li))));
                  ui.length > 0 && mi.push(`- Already shows players messages like ${ui.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return mi
              }
            }, 9829: (ii, ui, Ui) => {
              Ui.d(ui, {
                e: () => Gi,
                h: () => ti,
                k: () => Qi,
                l: () => li,
                p: () => Ri,
                q: () => mi,
                r: () => Di,
                v: () => vi,
                x: () => Pi,
                z: () => Ii
              });
              const ei = [{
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
                Ri = new Set(ei.map((ii => {
                  let {
                    call: ui
                  } = ii;
                  return /^api\.(\w+)/.exec(ui)[1]
                }))),
                Wi = "Game API calls";

              function mi() {
                return [`${Wi}, the only ones your code may use (playerId: the player, as my callback names it):`, ...ei.map((ii => {
                  let {
                    call: ui,
                    does: Ui
                  } = ii;
                  return `- \`${ui}\`: ${Ui}`
                }))]
              }

              function li(ii) {
                const ui = ii.lastIndexOf(".");
                return -1 === ui ? null : {
                  object: ii.slice(0, ui),
                  key: ii.slice(ui + 1)
                }
              }

              function Gi(ii) {
                const ui = new Map;
                for (const {
                    name: Wi
                  }
                  of ii) {
                  var Ui, ei, Ri;
                  const ii = null !== (Ui = null === (ei = li(Wi)) || void 0 === ei ? void 0 : ei.key) && void 0 !== Ui ? Ui : Wi;
                  ui.set(ii, (null !== (Ri = ui.get(ii)) && void 0 !== Ri ? Ri : 0) + 1)
                }
                return ui
              }

              function Ii(ii, ui) {
                var Ui;
                const ei = null === (Ui = li(ii)) || void 0 === Ui ? void 0 : Ui.key;
                return void 0 !== ei && 1 === ui.get(ei) ? ei : null
              }

              function vi(ii) {
                const ui = ii.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(ui) ? Number(ui.replace(/_/g, "")) : null
              }

              function Si(ii) {
                const {
                  name: ui,
                  value: Ui,
                  declaredWith: ei,
                  isOwnLine: Ri
                } = ii;
                if (void 0 === ei || !0 !== Ri || Ui.includes("\u2026") || /^["'`]/.test(Ui)) return null;
                const Wi = li(ui);
                return null === Wi ? `${ei} ${ui} = ${Ui}` : `${Wi.key}: ${Ui},`
              }

              function Pi(ii) {
                return null === ii || void 0 === ii ? null : new Map(ii.constants.flatMap((ii => {
                  const ui = Si(ii);
                  return null === ui ? [] : [
                    [ii.name, ui]
                  ]
                })))
              }

              function Di(ii) {
                const ui = Si(ii);
                if (null === ui) return null;
                const Ui = li(ii.name);
                return `current line \`${ui}\`${null===Ui?"":` inside \`${Ui.object}\``}`
              }
              const Zi = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Xi = 200;

              function Qi(ii) {
                const ui = ii.length > Xi ? null : Zi.exec(ii.trim());
                return null === ui ? null : {
                  path: ui[2],
                  value: ui[3].trim()
                }
              }
              const zi = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Yi = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                di = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                si = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Oi = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function ti(ii, ui, Ui, ei) {
                var Ri, Wi, mi;
                let Gi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Ii = ii.split("\n").filter((ii => "" !== ii.trim())),
                  vi = 1 === Ii.length ? Ii[0].trim() : "",
                  Si = vi.length > Xi ? null : Zi.exec(vi);
                if (null === Si) return {
                  code: ii,
                  where: ui
                };
                const [, Pi, Di, Qi] = Si, ti = li(Di), qi = null !== (Ri = null === ti || void 0 === ti ? void 0 : ti.key) && void 0 !== Ri ? Ri : Di, gi = `${qi}: ${Qi.trim()},`, ri = null === ui || null === (Wi = di.exec(ui)) || void 0 === Wi ? void 0 : Wi[1];
                if (null !== ti && void 0 !== ri && !Ti(ri, ti.object)) return {
                  code: ii,
                  where: ui
                };
                if (null !== ui && (null === (mi = zi.exec(ui)) || void 0 === mi ? void 0 : mi[1]) === qi) return {
                  code: gi,
                  where: ui
                };
                const ki = null === ui ? null : Yi.exec(ui);
                if (null === ti && void 0 === Pi && (null === ki || void 0 === ki ? void 0 : ki[2]) === Di) return {
                  code: `${ki[1]} ${Di} = ${Qi.trim()}`,
                  where: ui
                };
                if (null === ti || !0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.has(Di))) return {
                  code: ii,
                  where: ui
                };
                if (!(null === ui || /\breplace the line\b/i.test(ui) || [...ui.matchAll(Oi)].some((ii => {
                    let [ui] = ii;
                    return Ti(ui, ti.object)
                  })))) return {
                  code: ii,
                  where: ui
                };
                const ji = null === Gi || void 0 === Gi ? void 0 : Gi.get(Di),
                  ni = null === ui ? null : si.exec(ui),
                  Vi = void 0 !== ji && ji.startsWith(`${qi}:`) ? ji : null !== ni && ni[1] === Di ? `${qi}: ${ni[2].trim()},` : null;
                return null !== Vi ? {
                  code: gi,
                  where: `${ei("Replace the line")} \`${Vi}\` ${ei("inside")} \`${ti.object}\``
                } : {
                  code: gi,
                  where: void 0 === ri ? `${ei("Replace the line starting")} \`${qi}:\` ${ei("inside")} \`${ti.object}\`` : ui
                }
              }

              function Ti(ii, ui) {
                return ii === ui || ui.startsWith(`${ii}.`)
              }
            }, 9783: (ii, ui, Ui) => {
              Ui.d(ui, {
                C: () => ti,
                E: () => Qi,
                I: () => di,
                M: () => Oi,
                Q: () => Yi,
                T: () => Si,
                V: () => Ii,
                W: () => Di,
                d: () => Zi,
                e: () => li,
                f: () => mi,
                j: () => Xi,
                l: () => Pi,
                o: () => vi,
                q: () => Wi,
                u: () => Ri,
                y: () => si
              });
              var ei = Ui(8201);
              const Ri = 2e3,
                Wi = 2e4;

              function mi(ii) {
                return ii.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function li(ii) {
                return ii.replace(/\$/g, "\\$")
              }
              const Gi = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Ii(ii, ui) {
                Gi.lastIndex = ui;
                const Ui = Gi.exec(ii);
                return Ui.index + Ui[0].length
              }

              function vi(ii) {
                return (0, ei.y)(ii, /\s+/g, (0, ei.r)(".!?")).flatMap((ii => ii.split("\n")))
              }

              function Si(ii, ui) {
                let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
                const ei = [...ii.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ii => ii.index)),
                  Ri = ei.filter((ii => ii < ui)),
                  Wi = ei.find((ii => ii >= Ui));
                return [0 === Ri.length ? 0 : Ri.at(-1) + 1, void 0 === Wi ? ii.length : Wi + 1]
              }

              function Pi(ii, ui) {
                const Ui = ii.charCodeAt(ui - 1);
                return ii.slice(0, ui > 0 && ui < ii.length && Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
              }

              function Di(ii, ui) {
                return `${ui}${ii.replace(/\\/g,"\\\\").split(ui).join(`\\${ui}`)}${ui}`
              }

              function Zi(ii) {
                return ii.charAt(0).toUpperCase() + ii.slice(1)
              }

              function Xi(ii) {
                return Math.round(ii).toLocaleString("en-US")
              }

              function Qi(ii) {
                return ii.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ii => "" !== ii))
              }
              const zi = 3;

              function Yi(ii, ui) {
                return Qi(ii).filter((ii => ii.length >= zi && !/\d/.test(ii))).map((ii => `${ii} ${ui}`))
              }

              function di(ii) {
                return ii.split(/[\s:_]+/).filter((ii => "" !== ii)).map(mi).join("[`:_\\s]+")
              }

              function si(ii) {
                return Qi(ii.split(".").pop())
              }

              function Oi(ii) {
                return ii.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function ti(ii) {
                let ui = null;
                return () => {
                  const Ui = ui ??= ii();
                  return Ui.catch((() => {
                    ui === Ui && (ui = null)
                  })), Ui
                }
              }
            }
          };
          Object.freeze(modules);
          for (const ii in modules) Object.freeze(modules[ii]);