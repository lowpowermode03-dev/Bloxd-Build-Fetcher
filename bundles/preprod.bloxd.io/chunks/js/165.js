export const id = 165;
export const ids = [165];
export const modules = {
    9559: (kk, mk, Gk) => {
      Gk.d(mk, {
        B: () => uk,
        c: () => Ek,
        f: () => dk,
        h: () => Mk,
        j: () => Ik,
        m: () => tk,
        q: () => gk,
        s: () => jk,
        w: () => Jk,
        z: () => Xk
      });
      var Qk = Gk(9522),
        hk = Gk(9562);
      const ck = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        xk = new Set(["giveItem", "applyEffect"]);

      function Hk(kk) {
        return kk.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Jk(kk, mk) {
        const Gk = [];
        let Qk = 0,
          hk = null,
          ck = mk;
        for (let xk = mk; xk < kk.length; xk++) {
          const mk = kk[xk];
          if (null !== hk) "\\" === mk ? xk++ : mk === hk && (hk = null);
          else if ('"' === mk || "'" === mk || "`" === mk) hk = mk;
          else if ("([{".includes(mk)) Qk++;
          else if (")]}".includes(mk)) {
            if (0 === Qk) return Gk.push(kk.slice(ck, xk).trim()), Gk;
            Qk--
          } else "," === mk && 0 === Qk && (Gk.push(kk.slice(ck, xk).trim()), ck = xk + 1)
        }
        return null
      }

      function dk(kk, mk) {
        var Gk, Qk, hk, ck;
        const xk = null !== (Gk = null !== (Qk = null === (hk = /^\[\s*(.*?)\s*\]$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === hk ? void 0 : hk[1]) && void 0 !== Qk ? Qk : kk) && void 0 !== Gk ? Gk : "",
          Hk = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(xk);
        return null !== Hk ? Hk[2] : null !== (ck = mk.get(xk)) && void 0 !== ck ? ck : null
      }

      function Zk(kk) {
        const mk = /\bapi\.\w+\s*\(/.exec(kk);
        return null === mk ? null : Jk(kk, mk.index + mk[0].length)
      }

      function jk(kk, mk, Gk, Qk) {
        var hk, ck;
        const xk = null === (hk = Zk(mk)) || void 0 === hk ? void 0 : hk[0];
        if (void 0 === kk || void 0 === xk) return !1;
        if (kk.replace(/\s+/g, "") === xk.replace(/\s+/g, "")) return !0;
        const Hk = null === (ck = Qk.callbacks.find((kk => {
            let {
              name: mk
            } = kk;
            return mk === Gk
          }))) || void 0 === ck ? void 0 : ck.params,
          Jk = (null !== Hk && void 0 !== Hk ? Hk : []).filter((kk => null !== kk && /player|id$|^p$/i.test(kk)));
        return void 0 !== Hk && 1 === Jk.length
      }

      function Mk(kk, mk, Gk) {
        let Zk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === kk || null === mk || null === Gk || void 0 === Gk || kk.length > Qk.s || /\breplace\b/i.test(mk)) return null;
        const Mk = new Set(Gk.callbacks.map((kk => {
            let {
              name: mk
            } = kk;
            return mk
          }))),
          nk = [...mk.matchAll(hk.e)].map((kk => {
            let [mk] = kk;
            return mk
          })).filter((kk => Mk.has(kk)));
        if (1 !== new Set(nk).size) return null;
        const ek = nk[0],
          Xk = Bk(Gk.constants);
        for (const Qk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Uk;
          const mk = Qk[1],
            Mk = Jk(kk, Qk.index + Qk[0].length);
          if (null === Mk) continue;
          const nk = Object.hasOwn(ck, mk) ? ck[mk] : void 0;
          if (void 0 !== nk) {
            var gk;
            const kk = dk(Mk[nk], Xk),
              Qk = null === kk ? void 0 : (null !== (gk = Gk.messages) && void 0 !== gk ? gk : []).find((Gk => {
                var Qk;
                const ck = void 0 === Gk.line || null === (Qk = /\bapi\.(\w+)/.exec(Gk.line)) || void 0 === Qk ? void 0 : Qk[1];
                return (0, hk.h)(Gk.where) === ek && !Gk.text.includes("\u2026") && Hk(Gk.text) === Hk(kk) && (void 0 === ck || ck === mk)
              }));
            var lk;
            if (void 0 !== Qk) return {
              where: Qk.where,
              line: null !== (lk = Qk.line) && void 0 !== lk ? lk : null,
              text: Qk.text
            };
            continue
          }
          if (!xk.has(mk)) continue;
          const Ck = Mk.flatMap((kk => {
              const mk = dk(kk, Xk);
              return null === mk ? [] : [mk]
            })),
            Rk = 0 === Ck.length ? void 0 : (null !== (Uk = Gk.calls) && void 0 !== Uk ? Uk : []).find((kk => kk.name === mk && (0, hk.h)(kk.where) === ek && kk.strings.join("\n") === Ck.join("\n") && (void 0 === kk.line || jk(Mk[0], kk.line, ek, Gk)) && (Zk || void 0 === kk.line || qk(Mk, kk.line, Xk, !0))));
          var pk;
          if (void 0 !== Rk) return {
            where: Rk.where,
            line: null !== (pk = Rk.line) && void 0 !== pk ? pk : null,
            text: Rk.strings.join(", ")
          }
        }
        return null
      }
      const nk = /^\s*api\.\w+\s*\(/,
        ek = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function Xk(kk, mk, Gk) {
        if (null === kk || kk.length > Qk.s) return null;
        const hk = kk.split("\n"),
          ck = [],
          xk = [];
        let Hk = "";
        for (const Qk of hk) {
          const kk = Uk(Qk) && !lk(Hk) ? Mk(Qk, mk, Gk) : null;
          null !== kk && pk(Qk, kk, Gk) ? ck.push({
            line: Qk.trim(),
            done: kk
          }) : xk.push(Qk), "" === Qk.trim() || /^\s*\/\//.test(Qk) || (Hk = Qk)
        }
        const Jk = xk.join("\n").trim(),
          dk = Jk.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          Zk = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(dk);
        return 0 !== ck.length && Zk ? {
          code: Jk,
          leftOut: ck
        } : null
      }

      function Uk(kk) {
        const mk = nk.exec(kk);
        if (null === mk) return !1;
        const Gk = gk(kk, mk[0].length);
        return null !== Gk && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(Gk + 1))
      }

      function gk(kk, mk) {
        let Gk = 0,
          Qk = null;
        for (let hk = mk; hk < kk.length; hk++) {
          const mk = kk[hk];
          if (null !== Qk) "\\" === mk ? hk++ : mk === Qk && (Qk = null);
          else if ('"' === mk || "'" === mk || "`" === mk) Qk = mk;
          else if ("([{".includes(mk)) Gk++;
          else if (")]}".includes(mk)) {
            if (0 === Gk) return hk;
            Gk--
          }
        }
        return null
      }

      function lk(kk) {
        const mk = kk.replace(/\/\/.*$/, "").trim();
        return ek.test(mk) && !/[{;]$/.test(mk)
      }

      function pk(kk, mk, Gk) {
        var Qk, hk;
        if (!xk.has(null !== (Qk = Yk(kk)) && void 0 !== Qk ? Qk : "") || null === mk.line) return !0;
        const ck = Zk(kk),
          Hk = Bk(null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.constants) && void 0 !== hk ? hk : []);
        return null !== ck && qk(ck, mk.line, Hk)
      }

      function qk(kk, mk, Gk) {
        var Qk, hk;
        let ck = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xk = Zk(mk);
        if (null === xk) return !1;
        const Hk = null !== (Qk = Ck[null !== (hk = Yk(mk)) && void 0 !== hk ? hk : ""]) && void 0 !== Qk ? Qk : [],
          Jk = kk => {
            var mk;
            return null !== (mk = dk(kk, Gk)) && void 0 !== mk ? mk : kk.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let Zk = 1; Zk < Math.max(kk.length, xk.length); Zk++) {
          var jk, Mk;
          const mk = null !== (jk = kk[Zk]) && void 0 !== jk ? jk : Hk[Zk],
            Qk = null !== (Mk = xk[Zk]) && void 0 !== Mk ? Mk : Hk[Zk];
          if (void 0 === mk || void 0 === Qk) return !1;
          if ((!ck || null === dk(mk, Gk)) && Jk(mk) !== Jk(Qk)) return !1
        }
        return !0
      }
      const Ck = {
          giveItem: [void 0, void 0, "1"]
        },
        Rk = {
          giveItem: 1,
          applyEffect: 1
        },
        Pk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        Lk = /`([^`\n]+)`/g,
        ik = 1e3;

      function Ik(kk, mk) {
        if (null === mk || void 0 === mk || kk.length > ik || !kk.includes("api.")) return null;
        const Gk = new Set([...kk.matchAll(hk.e)].map((kk => {
          let [mk] = kk;
          return mk
        })));
        if (Gk.size > 1 || 0 === Gk.size && !Pk.test(kk)) return null;
        const Qk = 1 === Gk.size ? [...Gk][0] : "onPlayerJoin",
          ck = Bk(mk.constants);
        for (const [, Zk] of kk.matchAll(Lk))
          for (const kk of Zk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var xk;
            const Gk = kk[1],
              jk = Object.hasOwn(Rk, Gk) ? Rk[Gk] : void 0,
              Mk = void 0 === jk ? null : Jk(Zk, kk.index + kk[0].length),
              nk = null === Mk || void 0 === jk ? null : dk(Mk[jk], ck);
            if (null === nk) continue;
            const ek = (null !== (xk = mk.calls) && void 0 !== xk ? xk : []).find((kk => {
              var mk;
              return kk.name === Gk && (0, hk.h)(kk.where) === Qk && (null === (mk = kk.strings[0]) || void 0 === mk ? void 0 : mk.trim().toLowerCase()) === nk.trim().toLowerCase()
            }));
            var Hk;
            if (void 0 !== ek) return {
              where: ek.where,
              line: null !== (Hk = ek.line) && void 0 !== Hk ? Hk : null,
              text: ek.strings[0]
            }
          }
        return null
      }
      const Tk = 4,
        vk = 2,
        Sk = 50;

      function uk(kk) {
        var mk, Gk;
        if (null === kk || void 0 === kk) return null;
        const Qk = (null !== (mk = kk.calls) && void 0 !== mk ? mk : []).flatMap((kk => {
            let {
              name: mk,
              strings: Gk,
              where: Qk
            } = kk;
            return "onPlayerJoin" !== (0, hk.h)(Qk) || void 0 === Gk[0] ? [] : "giveItem" === mk ? [Gk[0]] : "applyEffect" === mk ? [`the ${Gk[0]} effect`] : []
          })),
          ck = (null !== (Gk = kk.messages) && void 0 !== Gk ? Gk : []).filter((kk => {
            let {
              where: mk
            } = kk;
            return "onPlayerJoin" === (0, hk.h)(mk)
          })).slice(0, vk).map((kk => {
            let {
              text: mk
            } = kk;
            return JSON.stringify(mk.length > Sk ? `${mk.slice(0,Sk-1).trimEnd()}\u2026` : mk)
          })),
          xk = [...new Set(Qk)].slice(0, Tk),
          Hk = [...0 === xk.length ? [] : [`gives ${Dk(xk)}`], ...0 === ck.length ? [] : [`says ${Dk(ck)}`]];
        return 0 === Hk.length ? null : Hk.join(", and ")
      }

      function Dk(kk) {
        var mk;
        return kk.length <= 1 ? null !== (mk = kk[0]) && void 0 !== mk ? mk : "" : `${kk.slice(0,-1).join(", ")} and ${kk[kk.length-1]}`
      }
      const ak = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function wk(kk) {
        return new Set(kk.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((kk => "" === kk || ak.has(kk) ? [] : /^(?:minutes?|mins?)$/.test(kk) ? ["min"] : /^(?:seconds?|secs?)$/.test(kk) ? ["sec"] : [kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk])))
      }

      function Ek(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Qk = wk(kk),
          hk = wk(mk);
        return Qk.size >= 2 && Qk.size >= Gk * hk.size && [...Qk].every((kk => hk.has(kk)))
      }

      function Yk(kk) {
        var mk, Gk;
        return void 0 === kk ? null : null !== (mk = null === (Gk = /\bapi\.(\w+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null
      }
      const Ok = .7,
        Kk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        bk = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function tk(kk, mk, Gk, xk, Zk) {
        var jk, nk;
        if (null === kk || null === mk || null === Zk || void 0 === Zk || kk.length > Qk.s) return null;
        const ek = (null !== (jk = Zk.messages) && void 0 !== jk ? jk : []).filter((kk => !kk.text.includes("\u2026"))),
          Xk = Bk(Zk.constants),
          Uk = [];
        for (const Qk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const mk = Qk[1],
            Gk = Object.hasOwn(ck, mk) ? ck[mk] : void 0,
            hk = void 0 === Gk ? null : Jk(kk, Qk.index + Qk[0].length),
            xk = null === hk || void 0 === Gk ? null : dk(hk[Gk], Xk);
          null !== xk && Uk.push({
            name: mk,
            text: xk
          })
        }
        if (/\breplace\b/i.test(mk)) {
          var gk, lk, pk;
          const kk = null === (gk = /`([^`\n]+)`/.exec(mk)) || void 0 === gk || null === (lk = gk[1]) || void 0 === lk ? void 0 : lk.replace(/\s+/g, " ").trim(),
            Gk = void 0 === kk ? void 0 : ek.find((mk => void 0 !== mk.line && mk.line.replace(/\s+/g, " ").trim() === kk));
          return void 0 !== Gk && 1 === Uk.length && Yk(Gk.line) === Uk[0].name && Ek(Uk[0].text, Gk.text, Ok) && Hk(Uk[0].text) !== Hk(Gk.text) ? {
            kind: "sameWords",
            where: Gk.where,
            line: null !== (pk = Gk.line) && void 0 !== pk ? pk : null,
            text: Gk.text
          } : null
        }
        const qk = new Set(Zk.callbacks.map((kk => {
            let {
              name: mk
            } = kk;
            return mk
          }))),
          Ck = new Set([...mk.matchAll(hk.e)].map((kk => {
            let [mk] = kk;
            return mk
          })).filter((kk => qk.has(kk))));
        if (1 !== Ck.size) return null;
        const Rk = [...Ck][0],
          Pk = ek.filter((kk => (0, hk.h)(kk.where) === Rk));
        for (const {
            name: Qk,
            text: hk
          }
          of Uk) {
          const kk = Pk.find((kk => Yk(kk.line) === Qk && Ek(hk, kk.text) && Hk(hk) !== Hk(kk.text)));
          var Lk;
          if (void 0 !== kk) return {
            kind: "sameWords",
            where: kk.where,
            line: null !== (Lk = kk.line) && void 0 !== Lk ? Lk : null,
            text: kk.text
          }
        }
        const ik = Pk.find((kk => void 0 !== kk.line && /\bapi\.sendMessage\b/.test(kk.line))),
          Ik = Kk.test(`${null!==Gk&&void 0!==Gk?Gk:""}\n${xk}`);
        var Tk;
        if ("onPlayerJoin" === Rk && void 0 !== ik && Ik && Uk.some((kk => {
            let {
              name: mk
            } = kk;
            return "sendMessage" === mk
          }))) return {
          kind: "secondMessage",
          where: ik.where,
          line: null !== (Tk = ik.line) && void 0 !== Tk ? Tk : null,
          text: ik.text
        };
        const vk = (null !== (nk = Zk.calls) && void 0 !== nk ? nk : []).filter((kk => "giveItem" === kk.name && (0, hk.h)(kk.where) === Rk && void 0 !== kk.strings[0]));
        return bk.test(null !== Gk && void 0 !== Gk ? Gk : "") && kk.split("\n").some((kk => /\bapi\.giveItem\s*\(/.test(kk) && null !== Mk(kk, mk, Zk, !0))) && vk.length > 0 ? {
          kind: "gives",
          where: Rk,
          items: [...new Set(vk.map((kk => kk.strings[0])))]
        } : null
      }

      function Bk(kk) {
        return new Map(kk.flatMap((kk => {
          var mk;
          let {
            name: Gk,
            value: Qk
          } = kk;
          const hk = null === (mk = /^(["'`])(.*)\1$/.exec(Qk)) || void 0 === mk ? void 0 : mk[2];
          return void 0 === hk ? [] : [
            [Gk, hk]
          ]
        })))
      }
    },
    9562: (kk, mk, Gk) => {
      Gk.d(mk, {
        d: () => hk,
        e: () => Qk,
        h: () => ck,
        l: () => xk,
        p: () => Hk
      });
      const Qk = /\b(?:on[A-Z]\w*|tick)\b/g,
        hk = /tick|loop|update/i;

      function ck(kk) {
        return kk.split(" > ")[0].trim()
      }

      function xk(kk) {
        return kk.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((kk => kk.split(">").map((kk => kk.trim()))))
      }

      function Hk(kk) {
        var mk;
        const Gk = kk.trim(),
          Qk = null === (mk = /^\((.*)\)$/.exec(Gk)) || void 0 === mk ? void 0 : mk[1];
        if (void 0 === Qk) return Gk;
        let hk = 0;
        for (const ck of Qk)
          if (hk += "(" === ck ? 1 : ")" === ck ? -1 : 0, hk < 0) return Gk;
        return Qk.trim()
      }
    },
    9554: (kk, mk, Gk) => {
      Gk.d(mk, {
        e: () => ik,
        f: () => Ik
      });
      var Qk = Gk(9522),
        hk = Gk(7858);
      const ck = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        xk = /(<=|>=|<|>)\s*$/,
        Hk = /^\s*(<=|>=|<|>)(?![<>=])/,
        Jk = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        dk = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        Zk = 50,
        jk = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function Mk(kk) {
        return ck.test(kk.split(".").pop())
      }

      function nk(kk, mk, Gk) {
        let Qk = 0,
          hk = mk;
        for (; hk >= 0 && hk < kk.length; hk += Gk) {
          const mk = kk[hk],
            ck = 1 === Gk ? ")]}" : "([{";
          if ((1 === Gk ? "([{" : ")]}").includes(mk)) Qk++;
          else if (ck.includes(mk)) {
            if (0 === Qk) break;
            Qk--
          } else if (0 === Qk) {
            const Qk = 1 === Gk ? kk.slice(hk, hk + 2) : kk.slice(hk - 1, hk + 1),
              ck = ">" === mk && "=" === kk[hk - 1];
            if ("&&" === Qk || "||" === Qk || "?:,;".includes(mk) || "=" === mk && "<=" !== Qk && ">=" !== Qk || ck) break;
            if ("!" === mk && -1 === Gk && "=" !== kk[hk + 1]) return null
          }
        }
        const ck = (1 === Gk ? kk.slice(mk, hk) : kk.slice(hk + 1, mk + 1)).trim();
        return "" === ck || ck.includes("\u2026") || 0 !== Qk ? null : ck
      }
      const ek = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        Xk = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Uk = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        gk = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function lk(kk) {
        return kk.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function pk(kk) {
        const mk = lk(kk);
        return /^(?:cost|price)$/.test(mk.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(mk[0]) || /^(?:needed|required)$/.test(mk.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const qk = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Ck = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        Rk = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function Pk(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          xk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (mk.length > Zk) return null;
        if (Qk) return {
          hint: `a bigger ${kk} makes \`${mk}\` true later, so it lasts longer`,
          ...ek
        };
        const Hk = `a bigger ${kk} makes \`${mk}\` true ${Gk?"more":"less"} often`,
          Jk = function(kk, mk, Gk, Qk) {
            var hk, ck;
            if (null === mk || ! function(kk) {
                const mk = lk(kk);
                return mk.includes("void") || mk.includes("height") || "y" === mk.at(-1) && mk.some((kk => Rk.test(kk)))
              }(kk) || !Ck.test(mk)) return null;
            const [xk, Hk] = Qk ? ["sooner", "later"] : ["later", "sooner"], Jk = null !== Gk && /^-?\d+(?:\.\d+)?$/.test(Gk.trim()) ? Number(Gk) : null, dk = null !== (hk = null === Gk || void 0 === Gk || null === (ck = Gk.trim().split(".")[1]) || void 0 === ck ? void 0 : ck.length) && void 0 !== hk ? hk : 0, Zk = kk => Number(((null !== Jk && void 0 !== Jk ? Jk : 0) + kk).toFixed(dk)), jk = null === Jk ? "" : ` (${Zk(3)} ${xk} than ${Jk}, ${Zk(-3)} ${Hk})`;
            return {
              bigger: `higher = players are caught ${xk}`,
              smaller: `lower = players are caught ${Hk}`,
              example: jk
            }
          }(kk, hk, ck, Gk !== xk);
        var dk;
        return null === Jk ? Gk && null !== hk && gk.test(hk) ? {
          hint: Hk,
          ...Uk
        } : {
          hint: Hk,
          ...null !== (dk = pk(kk)) && void 0 !== dk ? dk : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${Hk}: ${Jk.bigger}${Jk.example}`,
          bigger: Jk.bigger,
          smaller: Jk.smaller
        }
      }

      function Lk(kk, mk) {
        const Gk = (0, Qk.h)(kk);
        if (function(kk, mk) {
            const Gk = new RegExp(`^\\s*${(0,Qk.h)(kk)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...mk.matchAll(/\bsetTimeout\s*\(/g)].some((kk => {
              const Qk = function(kk, mk) {
                let Gk = 0,
                  Qk = null,
                  hk = -1;
                for (let ck = mk; ck < kk.length; ck++) {
                  const mk = kk[ck];
                  if (null !== Qk) "\\" === mk ? ck++ : mk === Qk && (Qk = null);
                  else if ('"' === mk || "'" === mk || "`" === mk) Qk = mk;
                  else if ("([{".includes(mk)) Gk++;
                  else if (")]}".includes(mk)) {
                    if (0 === Gk) return -1 === hk ? null : kk.slice(hk + 1, ck);
                    Gk--
                  } else "," === mk && 0 === Gk && (hk = ck)
                }
                return null
              }(mk, kk.index + kk[0].length);
              return null !== Qk && Gk.test(Qk)
            }))
          }(kk, mk)) return {
          hint: `a bigger ${kk} makes the wait before it runs longer`,
          ...Xk
        };
        const hk = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Gk}(?![\\w$])(?!\\s*[/-])`);
        return Mk(kk) && hk.test(mk) ? {
          hint: `a bigger ${kk} makes it last longer`,
          ...ek
        } : null
      }

      function ik(kk, mk) {
        var Gk;
        return null !== (Gk = function(kk, mk, Gk) {
          const ck = `${(0,Qk.h)(kk)}(?![\\w$])`,
            Zk = kk => (0, hk.g)(kk, new RegExp(ck), hk.o).length > 0;
          for (const Qk of (0, hk.g)(mk, new RegExp(ck, "g"), hk.o)) {
            const ck = mk.slice(0, Qk.index),
              ek = mk.slice(Qk.index + kk.length),
              Xk = (0, hk.g)(ck, xk, (0, hk.m)("<>=!"))[0];
            if (void 0 !== Xk && Jk.test(ek)) {
              const Qk = Xk[1],
                hk = nk(mk, ck.length - Xk[0].length - 1, -1);
              if (null !== hk && !Zk(hk)) {
                const mk = Qk.startsWith(">") && Mk(kk) && jk.test(hk);
                return Pk(kk, `${hk} ${Qk} ${kk}`, Qk.startsWith("<"), mk, hk, Gk, qk.test(ek))
              }
            }
            const Uk = Hk.exec(ek);
            if (null !== Uk && dk.test(ck)) {
              const hk = Uk[1],
                ck = nk(mk, Qk.index + kk.length + Uk[0].length, 1);
              if (null !== ck && !Zk(ck)) return Pk(kk, `${kk} ${hk} ${ck}`, hk.startsWith(">"), !1, ck, Gk, qk.test(ek))
            }
          }
          return null
        }(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Gk ? Gk : Lk(kk, mk)
      }

      function Ik(kk, mk) {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = ik(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Qk ? void 0 : Qk.hint) && void 0 !== Gk ? Gk : null
      }
    },
    9546: (kk, mk, Gk) => {
        Gk.d(mk, {
          B: () => Ek,
          F: () => Xk,
          J: () => Uk,
          K: () => Wk,
          N: () => lk,
          b: () => ek,
          d: () => Zk,
          h: () => Bk,
          l: () => Ok,
          o: () => Jk,
          r: () => Sk,
          s: () => Dk,
          v: () => Rk,
          z: () => rk
        });
        var Qk = Gk(9554),
          hk = Gk(9559),
          ck = Gk(9569);
        const xk = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          Hk = /[\u0000-\u001f\u007f-\u009f]/g;

        function Jk(kk, mk) {
          const Gk = kk.replace(xk, "").replace(Hk, " ").replace(/\s+/g, " ").trim();
          return Gk.length > mk ? `${dk(Gk,mk-1).trimEnd()}\u2026` : Gk
        }

        function dk(kk, mk) {
          const Gk = kk.charCodeAt(mk - 1);
          return kk.slice(0, Gk >= 55296 && Gk <= 56319 ? mk - 1 : mk)
        }

        function Zk(kk, mk) {
          return kk.length <= mk ? kk : `${dk(kk,Math.max(0,mk-1))}\u2026`
        }
        const jk = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          Mk = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          nk = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function ek(kk) {
          var mk, Gk, Qk, hk;
          const ck = Jk(kk, 1 / 0);
          if ("" === ck) return "empty";
          const xk = null !== (mk = null === (Gk = ck.match(jk)) || void 0 === Gk ? void 0 : Gk.length) && void 0 !== mk ? mk : 0,
            Hk = null !== (Qk = null === (hk = ck.match(nk)) || void 0 === hk ? void 0 : hk.length) && void 0 !== Qk ? Qk : 0;
          return xk > 0 && (Mk.test(ck) ? xk >= Hk : xk >= 2 && xk > Hk) ? "updateNotes" : "description"
        }

        function Xk(kk) {
          return `game-text-${kk}`
        }

        function Uk() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const gk = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function lk(kk, mk) {
          let Gk = mk;
          for (let Qk = ""; Gk !== Qk;) Qk = Gk, Gk = Gk.replace(gk, "");
          return `<${kk}>\n${Gk}\n</${kk}>`
        }
        const pk = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          qk = .15,
          Ck = 100,
          Rk = "Messages my game sends";

        function Pk(kk) {
          return kk.map((kk => {
                let {
                  text: mk,
                  where: Gk,
                  line: Qk
                } = kk;
                return void 0 === Qk ? `- ${Gk}: ${JSON.stringify(Zk(mk,Ck))}` : `- ${Gk}, current line ${hk=Qk,hk.includes("`")?`\`\` ${hk} \`\``: `\`${hk}\``
              }
              `;var hk}))}const Lk=/[<>*/%+]|-\s*[\w(]|[!=]==?/,ik=.2;function Ik(kk){return kk>=1e3?Math.round(kk/100)/10+"k":String(kk)}function Tk(kk,mk){return kk.length>mk?`
              $ {
                dk(kk, mk - 2)
              }
              \u2026.
              `:kk}function vk(kk,mk,Gk){const Qk=[];let hk=0;for(const[ck,xk]of kk.entries()){const Hk=kk.length-ck-1,Jk=Hk>0?Gk(Hk).length+1:0;if(hk+xk.length+1+Jk>mk){const hk=kk.length-ck;return 0===Qk.length&&Gk(hk).length>mk?[]:[...Qk,Gk(hk)]}Qk.push(xk),hk+=xk.length+1}return Qk}const Sk=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),uk=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],Dk=Object.fromEntries(uk.map((kk=>{let{callback:mk,params:Gk}=kk;return[mk,Gk]}))),ak=2;function wk(kk,mk){const Gk=[];for(const Qk of(null!==mk&&void 0!==mk?mk:[]).slice(0,ak)){if(null===Qk)break;Gk.push(Qk)}return 0===Gk.length?kk:`
              $ {
                kk
              }($ {
                Gk.join(", ")
              })`}function Ek(kk,mk){let Gk=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const Qk=new Map(kk.callbacks.map((kk=>{let{name:mk,params:Gk}=kk;return[mk,Gk]}))),hk=[...mk,...Qk.keys()].join(" "),ck=uk.filter((kk=>{let{callback:mk,pattern:ck,isOnlyDefined:xk}=kk;return(!Gk||"tick"!==mk)&&(Qk.has(mk)||!0!==xk&&(void 0===ck||ck.test(hk)))})),xk=Ok(kk),Hk=ck.map((kk=>{let{callback:mk,action:Gk,params:hk}=kk;const ck=Qk.has(mk),Hk=Qk.get(mk),Jk=wk(mk,ck?Hk:hk),dk=ck&&0===(null===Hk||void 0===Hk?void 0:Hk.length)&&hk.length>0?`, add its parameter$ {
                1 === hk.length ? "" : "s"
              }
              $ {
                hk.join(", ")
              }
              `:"";return`
              $ {
                Jk
              }($ {
                  Gk
                }
                $ {
                  ck || xk ? "" : ", not in my code yet"
                }
                $ {
                  dk
                })`})),Jk=Gk?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                Hk.join(", ")
              }.$ {
                Jk
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const Yk=/past \d+k characters|don'
              t parse / ;

              function Ok(kk) {
                return kk.omitted.some((kk => Yk.test(kk)))
              }
              const Kk = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), bk = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, tk = /snapshot|balance|heartbeat|periodic|autosave/i;

              function Bk(kk, mk, Gk) {
                var Qk;
                const hk = (null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.events) && void 0 !== Qk ? Qk : []).filter((mk => mk.isLiteralType && mk.eventType.toLowerCase() === kk.toLowerCase()));
                return hk.length > 0 && hk.every((kk => {
                  let {
                    where: mk,
                    guard: Gk
                  } = kk;
                  const Qk = mk.split(" > ")[0];
                  return Kk.has(Qk) || "tick" === mk && (null === Gk || bk.test(Gk))
                })) ? "timed" : tk.test(kk) || tk.test(mk) ? "named" : null
              }

              function Nk(kk) {
                return `fires when: ${kk.where}${null===kk.guard?"":` if ${kk.guard}`}`
              }

              function Wk(kk, mk, Gk) {
                var hk;
                let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk.length;
                const Hk = kk => Math.floor(Gk * pk[kk]),
                  Jk = [],
                  dk = kk.sources.map((kk => `${kk.name} (${Ik(kk.chars)} characters)`)),
                  jk = `Code: ${Ik(kk.totalChars)} characters, ${kk.codeBlockCount} code block${1===kk.codeBlockCount?"":"s"}, ${kk.style}. Largest: ${dk.join(", ")}.`;
                Jk.push(Tk(jk, Hk("sources")));
                const Mk = new Map;
                for (const Qk of kk.events) {
                  var nk;
                  const kk = Qk.isLiteralType ? Qk.eventType : `(${Qk.eventType})`;
                  Mk.set(kk, [...null !== (nk = Mk.get(kk)) && void 0 !== nk ? nk : [], Qk])
                }
                const ek = new Map([...Mk].map((kk => {
                    let [mk, Gk] = kk;
                    return [mk.toLowerCase(), {
                      eventType: mk,
                      events: Gk
                    }]
                  }))),
                  Xk = new Set;
                let Uk = !1;
                const gk = kk => {
                    const mk = Mk.has(kk) ? {
                      eventType: kk,
                      events: Mk.get(kk)
                    } : ek.get(kk.toLowerCase());
                    return void 0 === mk ? Uk = !0 : Xk.add(mk.eventType), mk
                  },
                  lk = mk.slice(0, xk).map((kk => {
                    let {
                      eventType: mk
                    } = kk;
                    const Gk = gk(mk);
                    return void 0 === Gk ? `- ${mk}: not in the current code` : `- ${mk}: ${function(kk){const mk=kk.map(Nk),Gk=[...new Set(kk.flatMap((kk=>null===kk.numberExpression?[]:[kk.numberExpression])))],Qk=[...new Set(kk.flatMap((kk=>null===kk.valueExpression?[]:[kk.valueExpression])))];return[...mk,...Qk.length>0?[`value = ${Qk.join(" or ")}`]:[],...Gk.length>0?[`number = ${Gk.join(" or ")}`]:[],...kk.some((kk=>!kk.hasPosition))?[]:["with a position"]].join("; ")}(Gk.events)}`
                  }));
                for (const {
                    eventType: Qk
                  }
                  of mk.slice(xk)) gk(Qk);
                lk.length > 0 && Jk.push("Events in my data, and where my code sends them:", ...vk(lk, Hk("events"), (kk => `- and ${kk} more`)));
                const uk = [...Mk.keys()].filter((kk => !Xk.has(kk) && (!Uk || Mk.get(kk).some((kk => kk.isLiteralType)))));
                if (uk.length > 0) {
                  const kk = `Events my code already sends that my data doesn't show yet, so they are built already: ${uk.join(", ")}.`;
                  Jk.push(Tk(kk, Hk("codeOnlyEvents")))
                }
                if (kk.analyticsHelpers.length > 0 && Jk.push(`My code sends events through its own function${1===kk.analyticsHelpers.length?"":"s"} ${kk.analyticsHelpers.join(", ")}.`), Jk.push(kk.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), kk.callbacks.length > 0) {
                  const mk = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${kk.callbacks.map((kk=>{const mk=[Sk.get(kk.name),kk.chars>0?`${Ik(kk.chars)} characters`:void 0].filter((kk=>void 0!==kk)),Gk=wk(kk.name,kk.params);return mk.length>0?`${Gk} (${mk.join(", ")})`:Gk})).join(", ")}.`;
                  Jk.push(Tk(mk, Hk("callbacks")))
                } else Jk.push("My code defines no game callbacks.");
                const Dk = null !== (hk = kk.messages) && void 0 !== hk ? hk : [];
                let ak = Hk("playerText");
                if (Dk.length > 0) {
                  const kk = [`${Rk} players, with where and its current line if known:`, ...vk(Pk(Dk), Math.floor(Gk * qk), (kk => `- and ${kk} more`))];
                  Jk.push(...kk), ak -= kk.join("\n").length + 1
                }
                const Ek = Dk.map((kk => {
                    let {
                      text: mk
                    } = kk;
                    return mk.toLowerCase()
                  })),
                  Yk = kk.playerText.filter((kk => {
                    const mk = kk.toLowerCase().trim();
                    return !Ek.some((kk => kk.includes(mk)))
                  })).map((kk => `- ${JSON.stringify(Zk(kk,Ck))}`)),
                  Ok = Dk.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                Yk.length > 0 && ak > Ok.length && Jk.push(Ok, ...vk(Yk, ak, (kk => `- and ${kk} more`)));
                const Kk = 0 === kk.omitted.length ? null : Tk(`Left out of this summary of my code: ${kk.omitted.join("; ")}.`, Hk("notes")),
                  bk = Gk - Jk.join("\n").length - 1 - (null === Kk ? 0 : Kk.length + 1);
                return Jk.push(... function(kk, mk) {
                  let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
                  const hk = kk.map((kk => {
                      let {
                        name: mk,
                        value: Gk,
                        declaredWith: Qk
                      } = kk;
                      const hk = (0, ck.i)(mk);
                      return null !== hk ? `${hk.object} { ${hk.key}: ${Gk} }` : `${void 0===Qk?"":`${Qk} `}${mk} = ${Gk}`
                    })),
                    xk = kk.map((kk => void 0 === kk.usedIn ? null : (0, Qk.f)(kk.name, kk.usedIn, kk.value))),
                    Hk = mk => null !== xk[mk] ? 2 : Number(Lk.test(kk[mk].usedIn)),
                    Jk = kk.map(((kk, mk) => ({
                      index: mk,
                      usedIn: kk.usedIn
                    }))).filter((kk => {
                      let {
                        usedIn: mk
                      } = kk;
                      return void 0 !== mk
                    })).sort(((kk, mk) => Hk(kk.index) - Hk(mk.index) || mk.index - kk.index)),
                    dk = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let Qk = 0; Qk < Jk.length; Qk++) {
                    const Gk = new Set(Jk.slice(0, Qk).map((kk => {
                        let {
                          index: mk
                        } = kk;
                        return mk
                      }))),
                      ck = kk.map(((kk, mk) => {
                        if (void 0 === kk.usedIn || Gk.has(mk)) return `- ${hk[mk]}`;
                        const Qk = xk[mk];
                        return null === Qk ? `- ${hk[mk]}, used in: ${kk.usedIn}` : `- ${hk[mk]}, used in: ${kk.usedIn.replace(/;$/,"")}. So ${Qk}`
                      }));
                    if ([dk, ...ck].join("\n").length <= mk) return [dk, ...ck]
                  }
                  const Zk = vk(hk, Math.min(mk, Gk) - 40, (kk => `and ${kk} more`));
                  return 0 === Zk.length ? [] : [`Constants my code is tuned by: ${zk(Zk).join("; ")}.`]
                }(kk.constants, Math.max(Hk("constants"), Math.min(bk, Math.floor(Gk * ik))), Hk("constants"))), null !== Kk && Jk.push(Kk), Jk
              }
              const Vk = /^(.+?) \{ (.*) \}$/;

              function zk(kk) {
                const mk = [];
                let Gk = null;
                for (const hk of kk) {
                  var Qk;
                  const kk = Vk.exec(hk);
                  null === kk || (null === (Qk = Gk) || void 0 === Qk ? void 0 : Qk.object) !== kk[1] ? (Gk = null === kk ? null : {
                    object: kk[1],
                    properties: [kk[2]]
                  }, mk.push(hk)) : (Gk.properties.push(kk[2]), mk[mk.length - 1] = `${Gk.object} { ${Gk.properties.join(", ")} }`)
                }
                return mk
              }
              const Ak = 8, yk = 4, Fk = 4, fk = 60;

              function rk(kk, mk) {
                var Gk, Qk, ck;
                const xk = [],
                  Hk = mk.slice(0, Ak).map((kk => {
                    let {
                      eventType: mk,
                      values: Gk
                    } = kk;
                    const Qk = (null !== Gk && void 0 !== Gk ? Gk : []).filter((kk => "" !== kk)),
                      hk = Qk.slice(0, yk).join(", ");
                    return 0 === Qk.length ? mk : `${mk} (${hk}${Qk.length>yk?", \u2026":""})`
                  })),
                  Jk = new Set(mk.map((kk => {
                    let {
                      eventType: mk
                    } = kk;
                    return mk.toLowerCase()
                  }))),
                  dk = (null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.events) && void 0 !== Gk ? Gk : []).filter((kk => kk.isLiteralType && !Jk.has(kk.eventType.toLowerCase()))).map((kk => kk.eventType)),
                  jk = [...Hk, ...new Set(dk)].slice(0, Ak + 2);
                jk.length > 0 && xk.push(`- Logs these custom events: ${jk.join(", ")}.`);
                const Mk = (0, hk.B)(kk);
                if (null !== Mk && xk.push(`- When a player joins (onPlayerJoin), my code already ${Mk}.`), null !== kk && 0 === (null !== (Qk = null === (ck = kk.messages) || void 0 === ck ? void 0 : ck.length) && void 0 !== Qk ? Qk : 0)) {
                  const mk = kk.playerText.slice(0, Fk).map((kk => JSON.stringify(Zk(kk, fk))));
                  mk.length > 0 && xk.push(`- Already shows players messages like ${mk.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return xk
              }
            }, 9569: (kk, mk, Gk) => {
              Gk.d(mk, {
                b: () => Jk,
                e: () => Rk,
                f: () => Uk,
                i: () => Hk,
                m: () => hk,
                n: () => xk,
                p: () => nk,
                t: () => Zk,
                w: () => Mk,
                y: () => dk
              });
              const Qk = [{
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
                hk = new Set(Qk.map((kk => {
                  let {
                    call: mk
                  } = kk;
                  return /^api\.(\w+)/.exec(mk)[1]
                }))),
                ck = "Game API calls";

              function xk() {
                return [`${ck}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Qk.map((kk => {
                  let {
                    call: mk,
                    does: Gk
                  } = kk;
                  return `- \`${mk}\`: ${Gk}`
                }))]
              }

              function Hk(kk) {
                const mk = kk.lastIndexOf(".");
                return -1 === mk ? null : {
                  object: kk.slice(0, mk),
                  key: kk.slice(mk + 1)
                }
              }

              function Jk(kk) {
                const mk = new Map;
                for (const {
                    name: ck
                  }
                  of kk) {
                  var Gk, Qk, hk;
                  const kk = null !== (Gk = null === (Qk = Hk(ck)) || void 0 === Qk ? void 0 : Qk.key) && void 0 !== Gk ? Gk : ck;
                  mk.set(kk, (null !== (hk = mk.get(kk)) && void 0 !== hk ? hk : 0) + 1)
                }
                return mk
              }

              function dk(kk, mk) {
                var Gk;
                const Qk = null === (Gk = Hk(kk)) || void 0 === Gk ? void 0 : Gk.key;
                return void 0 !== Qk && 1 === mk.get(Qk) ? Qk : null
              }

              function Zk(kk) {
                const mk = kk.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(mk) ? Number(mk.replace(/_/g, "")) : null
              }

              function jk(kk) {
                const {
                  name: mk,
                  value: Gk,
                  declaredWith: Qk,
                  isOwnLine: hk
                } = kk;
                if (void 0 === Qk || !0 !== hk || Gk.includes("\u2026") || /^["'`]/.test(Gk)) return null;
                const ck = Hk(mk);
                return null === ck ? `${Qk} ${mk} = ${Gk}` : `${ck.key}: ${Gk},`
              }

              function Mk(kk) {
                return null === kk || void 0 === kk ? null : new Map(kk.constants.flatMap((kk => {
                  const mk = jk(kk);
                  return null === mk ? [] : [
                    [kk.name, mk]
                  ]
                })))
              }

              function nk(kk) {
                const mk = jk(kk);
                if (null === mk) return null;
                const Gk = Hk(kk.name);
                return `current line \`${mk}\`${null===Gk?"":` inside \`${Gk.object}\``}`
              }
              const ek = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                Xk = 200;

              function Uk(kk) {
                const mk = kk.length > Xk ? null : ek.exec(kk.trim());
                return null === mk ? null : {
                  path: mk[2],
                  value: mk[3].trim()
                }
              }
              const gk = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                lk = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                pk = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                qk = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Ck = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function Rk(kk, mk, Gk, Qk) {
                var hk, ck, xk;
                let Jk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const dk = kk.split("\n").filter((kk => "" !== kk.trim())),
                  Zk = 1 === dk.length ? dk[0].trim() : "",
                  jk = Zk.length > Xk ? null : ek.exec(Zk);
                if (null === jk) return {
                  code: kk,
                  where: mk
                };
                const [, Mk, nk, Uk] = jk, Rk = Hk(nk), Lk = null !== (hk = null === Rk || void 0 === Rk ? void 0 : Rk.key) && void 0 !== hk ? hk : nk, ik = `${Lk}: ${Uk.trim()},`, Ik = null === mk || null === (ck = pk.exec(mk)) || void 0 === ck ? void 0 : ck[1];
                if (null !== Rk && void 0 !== Ik && !Pk(Ik, Rk.object)) return {
                  code: kk,
                  where: mk
                };
                if (null !== mk && (null === (xk = gk.exec(mk)) || void 0 === xk ? void 0 : xk[1]) === Lk) return {
                  code: ik,
                  where: mk
                };
                const Tk = null === mk ? null : lk.exec(mk);
                if (null === Rk && void 0 === Mk && (null === Tk || void 0 === Tk ? void 0 : Tk[2]) === nk) return {
                  code: `${Tk[1]} ${nk} = ${Uk.trim()}`,
                  where: mk
                };
                if (null === Rk || !0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.has(nk))) return {
                  code: kk,
                  where: mk
                };
                if (!(null === mk || /\breplace the line\b/i.test(mk) || [...mk.matchAll(Ck)].some((kk => {
                    let [mk] = kk;
                    return Pk(mk, Rk.object)
                  })))) return {
                  code: kk,
                  where: mk
                };
                const vk = null === Jk || void 0 === Jk ? void 0 : Jk.get(nk),
                  Sk = null === mk ? null : qk.exec(mk),
                  uk = void 0 !== vk && vk.startsWith(`${Lk}:`) ? vk : null !== Sk && Sk[1] === nk ? `${Lk}: ${Sk[2].trim()},` : null;
                return null !== uk ? {
                  code: ik,
                  where: `${Qk("Replace the line")} \`${uk}\` ${Qk("inside")} \`${Rk.object}\``
                } : {
                  code: ik,
                  where: void 0 === Ik ? `${Qk("Replace the line starting")} \`${Lk}:\` ${Qk("inside")} \`${Rk.object}\`` : mk
                }
              }

              function Pk(kk, mk) {
                return kk === mk || mk.startsWith(`${kk}.`)
              }
            }, 9522: (kk, mk, Gk) => {
              Gk.d(mk, {
                B: () => pk,
                F: () => Ck,
                H: () => lk,
                K: () => jk,
                M: () => dk,
                Q: () => nk,
                e: () => ek,
                g: () => Hk,
                h: () => xk,
                k: () => Xk,
                l: () => Mk,
                p: () => Zk,
                r: () => ck,
                s: () => hk,
                v: () => qk,
                w: () => Rk,
                y: () => Uk
              });
              var Qk = Gk(7858);
              const hk = 2e3,
                ck = 2e4;

              function xk(kk) {
                return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function Hk(kk) {
                return kk.replace(/\$/g, "\\$")
              }
              const Jk = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function dk(kk, mk) {
                Jk.lastIndex = mk;
                const Gk = Jk.exec(kk);
                return Gk.index + Gk[0].length
              }

              function Zk(kk) {
                return (0, Qk.t)(kk, /\s+/g, (0, Qk.r)(".!?")).flatMap((kk => kk.split("\n")))
              }

              function jk(kk, mk) {
                let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
                const Qk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
                  hk = Qk.filter((kk => kk < mk)),
                  ck = Qk.find((kk => kk >= Gk));
                return [0 === hk.length ? 0 : hk.at(-1) + 1, void 0 === ck ? kk.length : ck + 1]
              }

              function Mk(kk, mk) {
                const Gk = kk.charCodeAt(mk - 1);
                return kk.slice(0, mk > 0 && mk < kk.length && Gk >= 55296 && Gk <= 56319 ? mk - 1 : mk)
              }

              function nk(kk, mk) {
                return `${mk}${kk.replace(/\\/g,"\\\\").split(mk).join(`\\${mk}`)}${mk}`
              }

              function ek(kk) {
                return kk.charAt(0).toUpperCase() + kk.slice(1)
              }

              function Xk(kk) {
                return Math.round(kk).toLocaleString("en-US")
              }

              function Uk(kk) {
                return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
              }
              const gk = 3;

              function lk(kk, mk) {
                return Uk(kk).filter((kk => kk.length >= gk && !/\d/.test(kk))).map((kk => `${kk} ${mk}`))
              }

              function pk(kk) {
                return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(xk).join("[`:_\\s]+")
              }

              function qk(kk) {
                return Uk(kk.split(".").pop())
              }

              function Ck(kk) {
                return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function Rk(kk) {
                let mk = null;
                return () => {
                  const Gk = mk ??= kk();
                  return Gk.catch((() => {
                    mk === Gk && (mk = null)
                  })), Gk
                }
              }
            }
          };
          Object.freeze(modules);
          for (const kk in modules) Object.freeze(modules[kk]);