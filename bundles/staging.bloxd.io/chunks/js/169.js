export const id = 169;
export const ids = [169];
export const modules = {
    9811: (tt, rt, Bt) => {
      Bt.d(rt, {
        b: () => Ct,
        d: () => Dt,
        g: () => nt,
        h: () => Pt,
        k: () => At,
        o: () => ft,
        s: () => xt,
        u: () => Yt,
        v: () => it,
        y: () => yt
      });
      var kt = Bt(9772),
        St = Bt(9816);
      const Nt = {
          sendMessage: 1,
          broadcastMessage: 0,
          sendFlyingMiddleMessage: 1,
          sendTopRightHelper: 2
        },
        gt = new Set(["giveItem", "applyEffect"]);

      function Lt(tt) {
        return tt.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
      }

      function Yt(tt, rt) {
        const Bt = [];
        let kt = 0,
          St = null,
          Nt = rt;
        for (let gt = rt; gt < tt.length; gt++) {
          const rt = tt[gt];
          if (null !== St) "\\" === rt ? gt++ : rt === St && (St = null);
          else if ('"' === rt || "'" === rt || "`" === rt) St = rt;
          else if ("([{".includes(rt)) kt++;
          else if (")]}".includes(rt)) {
            if (0 === kt) return Bt.push(tt.slice(Nt, gt).trim()), Bt;
            kt--
          } else "," === rt && 0 === kt && (Bt.push(tt.slice(Nt, gt).trim()), Nt = gt + 1)
        }
        return null
      }

      function Dt(tt, rt) {
        var Bt, kt, St, Nt;
        const gt = null !== (Bt = null !== (kt = null === (St = /^\[\s*(.*?)\s*\]$/.exec(null !== tt && void 0 !== tt ? tt : "")) || void 0 === St ? void 0 : St[1]) && void 0 !== kt ? kt : tt) && void 0 !== Bt ? Bt : "",
          Lt = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(gt);
        return null !== Lt ? Lt[2] : null !== (Nt = rt.get(gt)) && void 0 !== Nt ? Nt : null
      }

      function dt(tt) {
        const rt = /\bapi\.\w+\s*\(/.exec(tt);
        return null === rt ? null : Yt(tt, rt.index + rt[0].length)
      }

      function xt(tt, rt, Bt, kt) {
        var St, Nt;
        const gt = null === (St = dt(rt)) || void 0 === St ? void 0 : St[0];
        if (void 0 === tt || void 0 === gt) return !1;
        if (tt.replace(/\s+/g, "") === gt.replace(/\s+/g, "")) return !0;
        const Lt = null === (Nt = kt.callbacks.find((tt => {
            let {
              name: rt
            } = tt;
            return rt === Bt
          }))) || void 0 === Nt ? void 0 : Nt.params,
          Yt = (null !== Lt && void 0 !== Lt ? Lt : []).filter((tt => null !== tt && /player|id$|^p$/i.test(tt)));
        return void 0 !== Lt && 1 === Yt.length
      }

      function nt(tt, rt, Bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === tt || null === rt || null === Bt || void 0 === Bt || tt.length > kt.w || /\breplace\b/i.test(rt)) return null;
        const nt = new Set(Bt.callbacks.map((tt => {
            let {
              name: rt
            } = tt;
            return rt
          }))),
          Ut = [...rt.matchAll(St.d)].map((tt => {
            let [rt] = tt;
            return rt
          })).filter((tt => nt.has(tt)));
        if (1 !== new Set(Ut).size) return null;
        const Mt = Ut[0],
          it = qt(Bt.constants);
        for (const kt of tt.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          var Wt;
          const rt = kt[1],
            nt = Yt(tt, kt.index + kt[0].length);
          if (null === nt) continue;
          const Ut = Object.hasOwn(Nt, rt) ? Nt[rt] : void 0;
          if (void 0 !== Ut) {
            var ft;
            const tt = Dt(nt[Ut], it),
              kt = null === tt ? void 0 : (null !== (ft = Bt.messages) && void 0 !== ft ? ft : []).find((Bt => {
                var kt;
                const Nt = void 0 === Bt.line || null === (kt = /\bapi\.(\w+)/.exec(Bt.line)) || void 0 === kt ? void 0 : kt[1];
                return (0, St.h)(Bt.where) === Mt && !Bt.text.includes("\u2026") && Lt(Bt.text) === Lt(tt) && (void 0 === Nt || Nt === rt)
              }));
            var Kt;
            if (void 0 !== kt) return {
              where: kt.where,
              line: null !== (Kt = kt.line) && void 0 !== Kt ? Kt : null,
              text: kt.text
            };
            continue
          }
          if (!gt.has(rt)) continue;
          const Qt = nt.flatMap((tt => {
              const rt = Dt(tt, it);
              return null === rt ? [] : [rt]
            })),
            wt = 0 === Qt.length ? void 0 : (null !== (Wt = Bt.calls) && void 0 !== Wt ? Wt : []).find((tt => tt.name === rt && (0, St.h)(tt.where) === Mt && tt.strings.join("\n") === Qt.join("\n") && (void 0 === tt.line || xt(nt[0], tt.line, Mt, Bt)) && (dt || void 0 === tt.line || Xt(nt, tt.line, it, !0))));
          var Zt;
          if (void 0 !== wt) return {
            where: wt.where,
            line: null !== (Zt = wt.line) && void 0 !== Zt ? Zt : null,
            text: wt.strings.join(", ")
          }
        }
        return null
      }
      const Ut = /^\s*api\.\w+\s*\(/,
        Mt = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;

      function it(tt, rt, Bt) {
        if (null === tt || tt.length > kt.w) return null;
        const St = tt.split("\n"),
          Nt = [],
          gt = [];
        let Lt = "";
        for (const kt of St) {
          const tt = Wt(kt) && !Kt(Lt) ? nt(kt, rt, Bt) : null;
          null !== tt && Zt(kt, tt, Bt) ? Nt.push({
            line: kt.trim(),
            done: tt
          }) : gt.push(kt), "" === kt.trim() || /^\s*\/\//.test(kt) || (Lt = kt)
        }
        const Yt = gt.join("\n").trim(),
          Dt = Yt.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").replace(/\belse\b/g, ""),
          dt = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Dt);
        return 0 !== Nt.length && dt ? {
          code: Yt,
          leftOut: Nt
        } : null
      }

      function Wt(tt) {
        const rt = Ut.exec(tt);
        if (null === rt) return !1;
        const Bt = ft(tt, rt[0].length);
        return null !== Bt && /^\s*;?\s*(?:\/\/.*)?$/.test(tt.slice(Bt + 1))
      }

      function ft(tt, rt) {
        let Bt = 0,
          kt = null;
        for (let St = rt; St < tt.length; St++) {
          const rt = tt[St];
          if (null !== kt) "\\" === rt ? St++ : rt === kt && (kt = null);
          else if ('"' === rt || "'" === rt || "`" === rt) kt = rt;
          else if ("([{".includes(rt)) Bt++;
          else if (")]}".includes(rt)) {
            if (0 === Bt) return St;
            Bt--
          }
        }
        return null
      }

      function Kt(tt) {
        const rt = tt.replace(/\/\/.*$/, "").trim();
        return Mt.test(rt) && !/[{;]$/.test(rt)
      }

      function Zt(tt, rt, Bt) {
        var kt, St;
        if (!gt.has(null !== (kt = Vt(tt)) && void 0 !== kt ? kt : "") || null === rt.line) return !0;
        const Nt = dt(tt),
          Lt = qt(null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.constants) && void 0 !== St ? St : []);
        return null !== Nt && Xt(Nt, rt.line, Lt)
      }

      function Xt(tt, rt, Bt) {
        var kt, St;
        let Nt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const gt = dt(rt);
        if (null === gt) return !1;
        const Lt = null !== (kt = Qt[null !== (St = Vt(rt)) && void 0 !== St ? St : ""]) && void 0 !== kt ? kt : [],
          Yt = tt => {
            var rt;
            return null !== (rt = Dt(tt, Bt)) && void 0 !== rt ? rt : tt.replace(/\s+/g, "").replace(/'/g, '"')
          };
        for (let dt = 1; dt < Math.max(tt.length, gt.length); dt++) {
          var xt, nt;
          const rt = null !== (xt = tt[dt]) && void 0 !== xt ? xt : Lt[dt],
            kt = null !== (nt = gt[dt]) && void 0 !== nt ? nt : Lt[dt];
          if (void 0 === rt || void 0 === kt) return !1;
          if ((!Nt || null === Dt(rt, Bt)) && Yt(rt) !== Yt(kt)) return !1
        }
        return !0
      }
      const Qt = {
          giveItem: [void 0, void 0, "1"]
        },
        wt = {
          giveItem: 1,
          applyEffect: 1
        },
        ht = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
        Ot = /`([^`\n]+)`/g,
        jt = 1e3;

      function Pt(tt, rt) {
        if (null === rt || void 0 === rt || tt.length > jt || !tt.includes("api.")) return null;
        const Bt = new Set([...tt.matchAll(St.d)].map((tt => {
          let [rt] = tt;
          return rt
        })));
        if (Bt.size > 1 || 0 === Bt.size && !ht.test(tt)) return null;
        const kt = 1 === Bt.size ? [...Bt][0] : "onPlayerJoin",
          Nt = qt(rt.constants);
        for (const [, dt] of tt.matchAll(Ot))
          for (const tt of dt.matchAll(/\bapi\.(\w+)\s*\(/g)) {
            var gt;
            const Bt = tt[1],
              xt = Object.hasOwn(wt, Bt) ? wt[Bt] : void 0,
              nt = void 0 === xt ? null : Yt(dt, tt.index + tt[0].length),
              Ut = null === nt || void 0 === xt ? null : Dt(nt[xt], Nt);
            if (null === Ut) continue;
            const Mt = (null !== (gt = rt.calls) && void 0 !== gt ? gt : []).find((tt => {
              var rt;
              return tt.name === Bt && (0, St.h)(tt.where) === kt && (null === (rt = tt.strings[0]) || void 0 === rt ? void 0 : rt.trim().toLowerCase()) === Ut.trim().toLowerCase()
            }));
            var Lt;
            if (void 0 !== Mt) return {
              where: Mt.where,
              line: null !== (Lt = Mt.line) && void 0 !== Lt ? Lt : null,
              text: Mt.strings[0]
            }
          }
        return null
      }
      const ct = 4,
        bt = 2,
        mt = 50;

      function yt(tt) {
        var rt, Bt;
        if (null === tt || void 0 === tt) return null;
        const kt = (null !== (rt = tt.calls) && void 0 !== rt ? rt : []).flatMap((tt => {
            let {
              name: rt,
              strings: Bt,
              where: kt
            } = tt;
            return "onPlayerJoin" !== (0, St.h)(kt) || void 0 === Bt[0] ? [] : "giveItem" === rt ? [Bt[0]] : "applyEffect" === rt ? [`the ${Bt[0]} effect`] : []
          })),
          Nt = (null !== (Bt = tt.messages) && void 0 !== Bt ? Bt : []).filter((tt => {
            let {
              where: rt
            } = tt;
            return "onPlayerJoin" === (0, St.h)(rt)
          })).slice(0, bt).map((tt => {
            let {
              text: rt
            } = tt;
            return JSON.stringify(rt.length > mt ? `${rt.slice(0,mt-1).trimEnd()}\u2026` : rt)
          })),
          gt = [...new Set(kt)].slice(0, ct),
          Lt = [...0 === gt.length ? [] : [`gives ${Ft(gt)}`], ...0 === Nt.length ? [] : [`says ${Ft(Nt)}`]];
        return 0 === Lt.length ? null : Lt.join(", and ")
      }

      function Ft(tt) {
        var rt;
        return tt.length <= 1 ? null !== (rt = tt[0]) && void 0 !== rt ? rt : "" : `${tt.slice(0,-1).join(", ")} and ${tt[tt.length-1]}`
      }
      const pt = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));

      function st(tt) {
        return new Set(tt.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((tt => "" === tt || pt.has(tt) ? [] : /^(?:minutes?|mins?)$/.test(tt) ? ["min"] : /^(?:seconds?|secs?)$/.test(tt) ? ["sec"] : [tt.length > 3 && tt.endsWith("s") && !tt.endsWith("ss") ? tt.slice(0, -1) : tt])))
      }

      function Ct(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const kt = st(tt),
          St = st(rt);
        return kt.size >= 2 && kt.size >= Bt * St.size && [...kt].every((tt => St.has(tt)))
      }

      function Vt(tt) {
        var rt, Bt;
        return void 0 === tt ? null : null !== (rt = null === (Bt = /\bapi\.(\w+)/.exec(tt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null
      }
      const Tt = .7,
        ut = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
        Jt = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;

      function At(tt, rt, Bt, gt, dt) {
        var xt, Ut;
        if (null === tt || null === rt || null === dt || void 0 === dt || tt.length > kt.w) return null;
        const Mt = (null !== (xt = dt.messages) && void 0 !== xt ? xt : []).filter((tt => !tt.text.includes("\u2026"))),
          it = qt(dt.constants),
          Wt = [];
        for (const kt of tt.matchAll(/\bapi\.(\w+)\s*\(/g)) {
          const rt = kt[1],
            Bt = Object.hasOwn(Nt, rt) ? Nt[rt] : void 0,
            St = void 0 === Bt ? null : Yt(tt, kt.index + kt[0].length),
            gt = null === St || void 0 === Bt ? null : Dt(St[Bt], it);
          null !== gt && Wt.push({
            name: rt,
            text: gt
          })
        }
        if (/\breplace\b/i.test(rt)) {
          var ft, Kt, Zt;
          const tt = null === (ft = /`([^`\n]+)`/.exec(rt)) || void 0 === ft || null === (Kt = ft[1]) || void 0 === Kt ? void 0 : Kt.replace(/\s+/g, " ").trim(),
            Bt = void 0 === tt ? void 0 : Mt.find((rt => void 0 !== rt.line && rt.line.replace(/\s+/g, " ").trim() === tt));
          return void 0 !== Bt && 1 === Wt.length && Vt(Bt.line) === Wt[0].name && Ct(Wt[0].text, Bt.text, Tt) && Lt(Wt[0].text) !== Lt(Bt.text) ? {
            kind: "sameWords",
            where: Bt.where,
            line: null !== (Zt = Bt.line) && void 0 !== Zt ? Zt : null,
            text: Bt.text
          } : null
        }
        const Xt = new Set(dt.callbacks.map((tt => {
            let {
              name: rt
            } = tt;
            return rt
          }))),
          Qt = new Set([...rt.matchAll(St.d)].map((tt => {
            let [rt] = tt;
            return rt
          })).filter((tt => Xt.has(tt))));
        if (1 !== Qt.size) return null;
        const wt = [...Qt][0],
          ht = Mt.filter((tt => (0, St.h)(tt.where) === wt));
        for (const {
            name: kt,
            text: St
          }
          of Wt) {
          const tt = ht.find((tt => Vt(tt.line) === kt && Ct(St, tt.text) && Lt(St) !== Lt(tt.text)));
          var Ot;
          if (void 0 !== tt) return {
            kind: "sameWords",
            where: tt.where,
            line: null !== (Ot = tt.line) && void 0 !== Ot ? Ot : null,
            text: tt.text
          }
        }
        const jt = ht.find((tt => void 0 !== tt.line && /\bapi\.sendMessage\b/.test(tt.line))),
          Pt = ut.test(`${null!==Bt&&void 0!==Bt?Bt:""}\n${gt}`);
        var ct;
        if ("onPlayerJoin" === wt && void 0 !== jt && Pt && Wt.some((tt => {
            let {
              name: rt
            } = tt;
            return "sendMessage" === rt
          }))) return {
          kind: "secondMessage",
          where: jt.where,
          line: null !== (ct = jt.line) && void 0 !== ct ? ct : null,
          text: jt.text
        };
        const bt = (null !== (Ut = dt.calls) && void 0 !== Ut ? Ut : []).filter((tt => "giveItem" === tt.name && (0, St.h)(tt.where) === wt && void 0 !== tt.strings[0]));
        return Jt.test(null !== Bt && void 0 !== Bt ? Bt : "") && tt.split("\n").some((tt => /\bapi\.giveItem\s*\(/.test(tt) && null !== nt(tt, rt, dt, !0))) && bt.length > 0 ? {
          kind: "gives",
          where: wt,
          items: [...new Set(bt.map((tt => tt.strings[0])))]
        } : null
      }

      function qt(tt) {
        return new Map(tt.flatMap((tt => {
          var rt;
          let {
            name: Bt,
            value: kt
          } = tt;
          const St = null === (rt = /^(["'`])(.*)\1$/.exec(kt)) || void 0 === rt ? void 0 : rt[2];
          return void 0 === St ? [] : [
            [Bt, St]
          ]
        })))
      }
    },
    9816: (tt, rt, Bt) => {
      Bt.d(rt, {
        b: () => St,
        d: () => kt,
        h: () => Nt,
        l: () => gt,
        n: () => Lt
      });
      const kt = /\b(?:on[A-Z]\w*|tick)\b/g,
        St = /tick|loop|update/i;

      function Nt(tt) {
        return tt.split(" > ")[0].trim()
      }

      function gt(tt) {
        return tt.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((tt => tt.split(">").map((tt => tt.trim()))))
      }

      function Lt(tt) {
        var rt;
        const Bt = tt.trim(),
          kt = null === (rt = /^\((.*)\)$/.exec(Bt)) || void 0 === rt ? void 0 : rt[1];
        if (void 0 === kt) return Bt;
        let St = 0;
        for (const Nt of kt)
          if (St += "(" === Nt ? 1 : ")" === Nt ? -1 : 0, St < 0) return Bt;
        return kt.trim()
      }
    },
    9807: (tt, rt, Bt) => {
      Bt.d(rt, {
        d: () => jt,
        h: () => Pt
      });
      var kt = Bt(9772),
        St = Bt(8172);
      const Nt = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
        gt = /(<=|>=|<|>)\s*$/,
        Lt = /^\s*(<=|>=|<|>)(?![<>=])/,
        Yt = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
        Dt = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
        dt = 50,
        xt = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;

      function nt(tt) {
        return Nt.test(tt.split(".").pop())
      }

      function Ut(tt, rt, Bt) {
        let kt = 0,
          St = rt;
        for (; St >= 0 && St < tt.length; St += Bt) {
          const rt = tt[St],
            Nt = 1 === Bt ? ")]}" : "([{";
          if ((1 === Bt ? "([{" : ")]}").includes(rt)) kt++;
          else if (Nt.includes(rt)) {
            if (0 === kt) break;
            kt--
          } else if (0 === kt) {
            const kt = 1 === Bt ? tt.slice(St, St + 2) : tt.slice(St - 1, St + 1),
              Nt = ">" === rt && "=" === tt[St - 1];
            if ("&&" === kt || "||" === kt || "?:,;".includes(rt) || "=" === rt && "<=" !== kt && ">=" !== kt || Nt) break;
            if ("!" === rt && -1 === Bt && "=" !== tt[St + 1]) return null
          }
        }
        const Nt = (1 === Bt ? tt.slice(rt, St) : tt.slice(St + 1, rt + 1)).trim();
        return "" === Nt || Nt.includes("\u2026") || 0 !== kt ? null : Nt
      }
      const Mt = {
          bigger: "bigger = lasts longer",
          smaller: "smaller = ends sooner"
        },
        it = {
          bigger: "bigger = waits longer",
          smaller: "smaller = waits less"
        },
        Wt = {
          bigger: "bigger = happens more often",
          smaller: "smaller = happens less often"
        },
        ft = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;

      function Kt(tt) {
        return tt.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
      }

      function Zt(tt) {
        const rt = Kt(tt);
        return /^(?:cost|price)$/.test(rt.at(-1)) ? {
          bigger: "bigger = costs more",
          smaller: "smaller = costs less"
        } : /^(?:need|needed|required)$/.test(rt[0]) || /^(?:needed|required)$/.test(rt.at(-1)) ? {
          bigger: "bigger = players need more",
          smaller: "smaller = players need less"
        } : null
      }
      const Xt = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
      const Qt = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
        wt = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;

      function ht(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        if (rt.length > dt) return null;
        if (kt) return {
          hint: `a bigger ${tt} makes \`${rt}\` true later, so it lasts longer`,
          ...Mt
        };
        const Lt = `a bigger ${tt} makes \`${rt}\` true ${Bt?"more":"less"} often`,
          Yt = function(tt, rt, Bt, kt) {
            var St, Nt;
            if (null === rt || ! function(tt) {
                const rt = Kt(tt);
                return rt.includes("void") || rt.includes("height") || "y" === rt.at(-1) && rt.some((tt => wt.test(tt)))
              }(tt) || !Qt.test(rt)) return null;
            const [gt, Lt] = kt ? ["sooner", "later"] : ["later", "sooner"], Yt = null !== Bt && /^-?\d+(?:\.\d+)?$/.test(Bt.trim()) ? Number(Bt) : null, Dt = null !== (St = null === Bt || void 0 === Bt || null === (Nt = Bt.trim().split(".")[1]) || void 0 === Nt ? void 0 : Nt.length) && void 0 !== St ? St : 0, dt = tt => Number(((null !== Yt && void 0 !== Yt ? Yt : 0) + tt).toFixed(Dt)), xt = null === Yt ? "" : ` (${dt(3)} ${gt} than ${Yt}, ${dt(-3)} ${Lt})`;
            return {
              bigger: `higher = players are caught ${gt}`,
              smaller: `lower = players are caught ${Lt}`,
              example: xt
            }
          }(tt, St, Nt, Bt !== gt);
        var Dt;
        return null === Yt ? Bt && null !== St && ft.test(St) ? {
          hint: Lt,
          ...Wt
        } : {
          hint: Lt,
          ...null !== (Dt = Zt(tt)) && void 0 !== Dt ? Dt : {
            bigger: null,
            smaller: null
          }
        } : {
          hint: `${Lt}: ${Yt.bigger}${Yt.example}`,
          bigger: Yt.bigger,
          smaller: Yt.smaller
        }
      }

      function Ot(tt, rt) {
        const Bt = (0, kt.i)(tt);
        if (function(tt, rt) {
            const Bt = new RegExp(`^\\s*${(0,kt.i)(tt)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
            return [...rt.matchAll(/\bsetTimeout\s*\(/g)].some((tt => {
              const kt = function(tt, rt) {
                let Bt = 0,
                  kt = null,
                  St = -1;
                for (let Nt = rt; Nt < tt.length; Nt++) {
                  const rt = tt[Nt];
                  if (null !== kt) "\\" === rt ? Nt++ : rt === kt && (kt = null);
                  else if ('"' === rt || "'" === rt || "`" === rt) kt = rt;
                  else if ("([{".includes(rt)) Bt++;
                  else if (")]}".includes(rt)) {
                    if (0 === Bt) return -1 === St ? null : tt.slice(St + 1, Nt);
                    Bt--
                  } else "," === rt && 0 === Bt && (St = Nt)
                }
                return null
              }(rt, tt.index + tt[0].length);
              return null !== kt && Bt.test(kt)
            }))
          }(tt, rt)) return {
          hint: `a bigger ${tt} makes the wait before it runs longer`,
          ...it
        };
        const St = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${Bt}(?![\\w$])(?!\\s*[/-])`);
        return nt(tt) && St.test(rt) ? {
          hint: `a bigger ${tt} makes it last longer`,
          ...Mt
        } : null
      }

      function jt(tt, rt) {
        var Bt;
        return null !== (Bt = function(tt, rt, Bt) {
          const Nt = `${(0,kt.i)(tt)}(?![\\w$])`,
            dt = tt => (0, St.d)(tt, new RegExp(Nt), St.m).length > 0;
          for (const kt of (0, St.d)(rt, new RegExp(Nt, "g"), St.m)) {
            const Nt = rt.slice(0, kt.index),
              Mt = rt.slice(kt.index + tt.length),
              it = (0, St.d)(Nt, gt, (0, St.l)("<>=!"))[0];
            if (void 0 !== it && Yt.test(Mt)) {
              const kt = it[1],
                St = Ut(rt, Nt.length - it[0].length - 1, -1);
              if (null !== St && !dt(St)) {
                const rt = kt.startsWith(">") && nt(tt) && xt.test(St);
                return ht(tt, `${St} ${kt} ${tt}`, kt.startsWith("<"), rt, St, Bt, Xt.test(Mt))
              }
            }
            const Wt = Lt.exec(Mt);
            if (null !== Wt && Dt.test(Nt)) {
              const St = Wt[1],
                Nt = Ut(rt, kt.index + tt.length + Wt[0].length, 1);
              if (null !== Nt && !dt(Nt)) return ht(tt, `${tt} ${St} ${Nt}`, St.startsWith(">"), !1, Nt, Bt, Xt.test(Mt))
            }
          }
          return null
        }(tt, rt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Bt ? Bt : Ot(tt, rt)
      }

      function Pt(tt, rt) {
        var Bt, kt;
        return null !== (Bt = null === (kt = jt(tt, rt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kt ? void 0 : kt.hint) && void 0 !== Bt ? Bt : null
      }
    },
    9804: (tt, rt, Bt) => {
        Bt.d(rt, {
          B: () => Rt,
          C: () => Ct,
          F: () => it,
          G: () => Wt,
          K: () => lt,
          L: () => Kt,
          b: () => Mt,
          f: () => dt,
          j: () => qt,
          n: () => Tt,
          o: () => Yt,
          p: () => mt,
          t: () => Ft,
          x: () => wt
        });
        var kt = Bt(9807),
          St = Bt(9811),
          Nt = Bt(9823);
        const gt = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
          Lt = /[\u0000-\u001f\u007f-\u009f]/g;

        function Yt(tt, rt) {
          const Bt = tt.replace(gt, "").replace(Lt, " ").replace(/\s+/g, " ").trim();
          return Bt.length > rt ? `${Dt(Bt,rt-1).trimEnd()}\u2026` : Bt
        }

        function Dt(tt, rt) {
          const Bt = tt.charCodeAt(rt - 1);
          return tt.slice(0, Bt >= 55296 && Bt <= 56319 ? rt - 1 : rt)
        }

        function dt(tt, rt) {
          return tt.length <= rt ? tt : `${Dt(tt,Math.max(0,rt-1))}\u2026`
        }
        const xt = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
          nt = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
          Ut = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;

        function Mt(tt) {
          var rt, Bt, kt, St;
          const Nt = Yt(tt, 1 / 0);
          if ("" === Nt) return "empty";
          const gt = null !== (rt = null === (Bt = Nt.match(xt)) || void 0 === Bt ? void 0 : Bt.length) && void 0 !== rt ? rt : 0,
            Lt = null !== (kt = null === (St = Nt.match(Ut)) || void 0 === St ? void 0 : St.length) && void 0 !== kt ? kt : 0;
          return gt > 0 && (nt.test(Nt) ? gt >= Lt : gt >= 2 && gt > Lt) ? "updateNotes" : "description"
        }

        function it(tt) {
          return `game-text-${tt}`
        }

        function Wt() {
          return Array.from({
            length: 6
          }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
        }
        const ft = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;

        function Kt(tt, rt) {
          let Bt = rt;
          for (let kt = ""; Bt !== kt;) kt = Bt, Bt = Bt.replace(ft, "");
          return `<${tt}>\n${Bt}\n</${tt}>`
        }
        const Zt = {
            sources: .08,
            events: .38,
            codeOnlyEvents: .08,
            callbacks: .15,
            playerText: .17,
            constants: .1,
            notes: .04
          },
          Xt = .15,
          Qt = 100,
          wt = "Messages my game sends";

        function ht(tt) {
          return tt.map((tt => {
                let {
                  text: rt,
                  where: Bt,
                  line: kt
                } = tt;
                return void 0 === kt ? `- ${Bt}: ${JSON.stringify(dt(rt,Qt))}` : `- ${Bt}, current line ${St=kt,St.includes("`")?`\`\` ${St} \`\``: `\`${St}\``
              }
              `;var St}))}const Ot=/[<>*/%+]|-\s*[\w(]|[!=]==?/,jt=.2;function Pt(tt){return tt>=1e3?Math.round(tt/100)/10+"k":String(tt)}function ct(tt,rt){return tt.length>rt?`
              $ {
                Dt(tt, rt - 2)
              }
              \u2026.
              `:tt}function bt(tt,rt,Bt){const kt=[];let St=0;for(const[Nt,gt]of tt.entries()){const Lt=tt.length-Nt-1,Yt=Lt>0?Bt(Lt).length+1:0;if(St+gt.length+1+Yt>rt){const St=tt.length-Nt;return 0===kt.length&&Bt(St).length>rt?[]:[...kt,Bt(St)]}kt.push(gt),St+=gt.length+1}return kt}const mt=new Map([["tick","every game tick, many times a second"],["onPlayerJoin","when a player joins"],["onPlayerLeave","when a player leaves"],["onPlayerJump","when a player jumps"],["onRespawnRequest","when a player respawns"],["playerCommand","when a player types a /command"],["onPlayerChat","when a player chats"],["onPlayerAttemptChangeBlock","when a player tries to place or break a block"],["onPlayerChangeBlock","when a player places or breaks a block"],["onPlayerDropItem","when a player drops an item"],["onPlayerPickedUpItem","when a player picks up an item"],["onPlayerSelectInventorySlot","when a player picks a hotbar slot"],["onBlockStand","when a player stands on a block"],["onBlockStandStart","when a player steps onto a block"],["onBlockStandStop","when a player steps off a block"],["onPlayerCraft","when a player crafts"],["onPlayerOpenedChest","when a player opens a chest"],["onPlayerAttemptAltAction","when a player tries to right-click"],["onPlayerAltAction","when a player right-clicks"],["onPlayerClick","when a player clicks"],["onWorldChangeBlock","when a block changes"],["onPlayerAttack","when a player attacks"],["onPlayerDamagingOtherPlayer","when a player hits another player"],["onPlayerDamagingMob","when a player hits a mob"],["onMobDamagingPlayer","when a mob hits a player"],["onAttemptKillPlayer","when a player is about to die"],["onPlayerKilledOtherPlayer","when a player kills another player"],["onMobKilledPlayer","when a mob kills a player"],["onPlayerKilledMob","when a player kills a mob"],["onPlayerUsedThrowable","when a player throws something"],["onPlayerFinishChargingItem","when a player finishes eating or charging an item"],["onPlayerFinishQTE","when a player finishes a quick-time event"],["onPlayerToggledShopMenu","when a player opens or closes the shop"],["onPlayerBoughtShopItem","when a player buys from the shop"],["onPlayerPressedButton","when a player presses a custom button"],["onPlayerPlayedEmote","when a player emotes"],["onPlayerEnteredVehicle","when a player gets in a vehicle"],["onTouchscreenActionButton","when a player taps the touchscreen action button"],["onTaskClaimed","when a player claims a task"]]),yt=[{callback:"onPlayerJoin",action:"joining",params:["playerId"]},{callback:"tick",action:"timers",params:[]},{callback:"onRespawnRequest",action:"respawning",params:["playerId"],pattern:/death|die|dead|respawn|void|lava|fall/i},{callback:"onPlayerKilledMob",action:"mob kills",params:["attackingPlayer","killedMob"],pattern:/mob|zombie|monster|boss/i},{callback:"onPlayerKilledOtherPlayer",action:"player kills",params:["attackingPlayer","killedPlayer"],pattern:/pvp|duel|player_?kill|elimination/i},{callback:"onPlayerChat",action:"only chat",params:["playerId","chatMessage"],isOnlyDefined:!0},{callback:"playerCommand",action:"only /commands",params:["playerId","command"],isOnlyDefined:!0}],Ft=Object.fromEntries(yt.map((tt=>{let{callback:rt,params:Bt}=tt;return[rt,Bt]}))),pt=2;function st(tt,rt){const Bt=[];for(const kt of(null!==rt&&void 0!==rt?rt:[]).slice(0,pt)){if(null===kt)break;Bt.push(kt)}return 0===Bt.length?tt:`
              $ {
                tt
              }($ {
                Bt.join(", ")
              })`}function Ct(tt,rt){let Bt=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const kt=new Map(tt.callbacks.map((tt=>{let{name:rt,params:Bt}=tt;return[rt,Bt]}))),St=[...rt,...kt.keys()].join(" "),Nt=yt.filter((tt=>{let{callback:rt,pattern:Nt,isOnlyDefined:gt}=tt;return(!Bt||"tick"!==rt)&&(kt.has(rt)||!0!==gt&&(void 0===Nt||Nt.test(St)))})),gt=Tt(tt),Lt=Nt.map((tt=>{let{callback:rt,action:Bt,params:St}=tt;const Nt=kt.has(rt),Lt=kt.get(rt),Yt=st(rt,Nt?Lt:St),Dt=Nt&&0===(null===Lt||void 0===Lt?void 0:Lt.length)&&St.length>0?`, add its parameter$ {
                1 === St.length ? "" : "s"
              }
              $ {
                St.join(", ")
              }
              `:"";return`
              $ {
                Yt
              }($ {
                  Bt
                }
                $ {
                  Nt || gt ? "" : ", not in my code yet"
                }
                $ {
                  Dt
                })`})),Yt=Bt?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
              Code goes in the callback
              for what it does, naming its parameters as here: $ {
                Lt.join(", ")
              }.$ {
                Yt
              }
              Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id, never one flag.`}const Vt=/past \d+k characters|don'
              t parse / ;

              function Tt(tt) {
                return tt.omitted.some((tt => Vt.test(tt)))
              }
              const ut = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Jt = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, At = /snapshot|balance|heartbeat|periodic|autosave/i;

              function qt(tt, rt, Bt) {
                var kt;
                const St = (null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.events) && void 0 !== kt ? kt : []).filter((rt => rt.isLiteralType && rt.eventType.toLowerCase() === tt.toLowerCase()));
                return St.length > 0 && St.every((tt => {
                  let {
                    where: rt,
                    guard: Bt
                  } = tt;
                  const kt = rt.split(" > ")[0];
                  return ut.has(kt) || "tick" === rt && (null === Bt || Jt.test(Bt))
                })) ? "timed" : At.test(tt) || At.test(rt) ? "named" : null
              }

              function zt(tt) {
                return `fires when: ${tt.where}${null===tt.guard?"":` if ${tt.guard}`}`
              }

              function lt(tt, rt, Bt) {
                var St;
                let gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt.length;
                const Lt = tt => Math.floor(Bt * Zt[tt]),
                  Yt = [],
                  Dt = tt.sources.map((tt => `${tt.name} (${Pt(tt.chars)} characters)`)),
                  xt = `Code: ${Pt(tt.totalChars)} characters, ${tt.codeBlockCount} code block${1===tt.codeBlockCount?"":"s"}, ${tt.style}. Largest: ${Dt.join(", ")}.`;
                Yt.push(ct(xt, Lt("sources")));
                const nt = new Map;
                for (const kt of tt.events) {
                  var Ut;
                  const tt = kt.isLiteralType ? kt.eventType : `(${kt.eventType})`;
                  nt.set(tt, [...null !== (Ut = nt.get(tt)) && void 0 !== Ut ? Ut : [], kt])
                }
                const Mt = new Map([...nt].map((tt => {
                    let [rt, Bt] = tt;
                    return [rt.toLowerCase(), {
                      eventType: rt,
                      events: Bt
                    }]
                  }))),
                  it = new Set;
                let Wt = !1;
                const ft = tt => {
                    const rt = nt.has(tt) ? {
                      eventType: tt,
                      events: nt.get(tt)
                    } : Mt.get(tt.toLowerCase());
                    return void 0 === rt ? Wt = !0 : it.add(rt.eventType), rt
                  },
                  Kt = rt.slice(0, gt).map((tt => {
                    let {
                      eventType: rt
                    } = tt;
                    const Bt = ft(rt);
                    return void 0 === Bt ? `- ${rt}: not in the current code` : `- ${rt}: ${function(tt){const rt=tt.map(zt),Bt=[...new Set(tt.flatMap((tt=>null===tt.numberExpression?[]:[tt.numberExpression])))],kt=[...new Set(tt.flatMap((tt=>null===tt.valueExpression?[]:[tt.valueExpression])))];return[...rt,...kt.length>0?[`value = ${kt.join(" or ")}`]:[],...Bt.length>0?[`number = ${Bt.join(" or ")}`]:[],...tt.some((tt=>!tt.hasPosition))?[]:["with a position"]].join("; ")}(Bt.events)}`
                  }));
                for (const {
                    eventType: kt
                  }
                  of rt.slice(gt)) ft(kt);
                Kt.length > 0 && Yt.push("Events in my data, and where my code sends them:", ...bt(Kt, Lt("events"), (tt => `- and ${tt} more`)));
                const yt = [...nt.keys()].filter((tt => !it.has(tt) && (!Wt || nt.get(tt).some((tt => tt.isLiteralType)))));
                if (yt.length > 0) {
                  const tt = `Events my code already sends that my data doesn't show yet, so they are built already: ${yt.join(", ")}.`;
                  Yt.push(ct(tt, Lt("codeOnlyEvents")))
                }
                if (tt.analyticsHelpers.length > 0 && Yt.push(`My code sends events through its own function${1===tt.analyticsHelpers.length?"":"s"} ${tt.analyticsHelpers.join(", ")}.`), Yt.push(tt.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : "My code doesn't record where players are."), tt.callbacks.length > 0) {
                  const rt = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${tt.callbacks.map((tt=>{const rt=[mt.get(tt.name),tt.chars>0?`${Pt(tt.chars)} characters`:void 0].filter((tt=>void 0!==tt)),Bt=st(tt.name,tt.params);return rt.length>0?`${Bt} (${rt.join(", ")})`:Bt})).join(", ")}.`;
                  Yt.push(ct(rt, Lt("callbacks")))
                } else Yt.push("My code defines no game callbacks.");
                const Ft = null !== (St = tt.messages) && void 0 !== St ? St : [];
                let pt = Lt("playerText");
                if (Ft.length > 0) {
                  const tt = [`${wt} players, with where and its current line if known:`, ...bt(ht(Ft), Math.floor(Bt * Xt), (tt => `- and ${tt} more`))];
                  Yt.push(...tt), pt -= tt.join("\n").length + 1
                }
                const Ct = Ft.map((tt => {
                    let {
                      text: rt
                    } = tt;
                    return rt.toLowerCase()
                  })),
                  Vt = tt.playerText.filter((tt => {
                    const rt = tt.toLowerCase().trim();
                    return !Ct.some((tt => tt.includes(rt)))
                  })).map((tt => `- ${JSON.stringify(dt(tt,Qt))}`)),
                  Tt = Ft.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
                Vt.length > 0 && pt > Tt.length && Yt.push(Tt, ...bt(Vt, pt, (tt => `- and ${tt} more`)));
                const ut = 0 === tt.omitted.length ? null : ct(`Left out of this summary of my code: ${tt.omitted.join("; ")}.`, Lt("notes")),
                  Jt = Bt - Yt.join("\n").length - 1 - (null === ut ? 0 : ut.length + 1);
                return Yt.push(... function(tt, rt) {
                  let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
                  const St = tt.map((tt => {
                      let {
                        name: rt,
                        value: Bt,
                        declaredWith: kt
                      } = tt;
                      const St = (0, Nt.l)(rt);
                      return null !== St ? `${St.object} { ${St.key}: ${Bt} }` : `${void 0===kt?"":`${kt} `}${rt} = ${Bt}`
                    })),
                    gt = tt.map((tt => void 0 === tt.usedIn ? null : (0, kt.h)(tt.name, tt.usedIn, tt.value))),
                    Lt = rt => null !== gt[rt] ? 2 : Number(Ot.test(tt[rt].usedIn)),
                    Yt = tt.map(((tt, rt) => ({
                      index: rt,
                      usedIn: tt.usedIn
                    }))).filter((tt => {
                      let {
                        usedIn: rt
                      } = tt;
                      return void 0 !== rt
                    })).sort(((tt, rt) => Lt(tt.index) - Lt(rt.index) || rt.index - tt.index)),
                    Dt = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
                  for (let kt = 0; kt < Yt.length; kt++) {
                    const Bt = new Set(Yt.slice(0, kt).map((tt => {
                        let {
                          index: rt
                        } = tt;
                        return rt
                      }))),
                      Nt = tt.map(((tt, rt) => {
                        if (void 0 === tt.usedIn || Bt.has(rt)) return `- ${St[rt]}`;
                        const kt = gt[rt];
                        return null === kt ? `- ${St[rt]}, used in: ${tt.usedIn}` : `- ${St[rt]}, used in: ${tt.usedIn.replace(/;$/,"")}. So ${kt}`
                      }));
                    if ([Dt, ...Nt].join("\n").length <= rt) return [Dt, ...Nt]
                  }
                  const dt = bt(St, Math.min(rt, Bt) - 40, (tt => `and ${tt} more`));
                  return 0 === dt.length ? [] : [`Constants my code is tuned by: ${et(dt).join("; ")}.`]
                }(tt.constants, Math.max(Lt("constants"), Math.min(Jt, Math.floor(Bt * jt))), Lt("constants"))), null !== ut && Yt.push(ut), Yt
              }
              const ot = /^(.+?) \{ (.*) \}$/;

              function et(tt) {
                const rt = [];
                let Bt = null;
                for (const St of tt) {
                  var kt;
                  const tt = ot.exec(St);
                  null === tt || (null === (kt = Bt) || void 0 === kt ? void 0 : kt.object) !== tt[1] ? (Bt = null === tt ? null : {
                    object: tt[1],
                    properties: [tt[2]]
                  }, rt.push(St)) : (Bt.properties.push(tt[2]), rt[rt.length - 1] = `${Bt.object} { ${Bt.properties.join(", ")} }`)
                }
                return rt
              }
              const Ht = 8, vt = 4, It = 4, Gt = 60;

              function Rt(tt, rt) {
                var Bt, kt, Nt;
                const gt = [],
                  Lt = rt.slice(0, Ht).map((tt => {
                    let {
                      eventType: rt,
                      values: Bt
                    } = tt;
                    const kt = (null !== Bt && void 0 !== Bt ? Bt : []).filter((tt => "" !== tt)),
                      St = kt.slice(0, vt).join(", ");
                    return 0 === kt.length ? rt : `${rt} (${St}${kt.length>vt?", \u2026":""})`
                  })),
                  Yt = new Set(rt.map((tt => {
                    let {
                      eventType: rt
                    } = tt;
                    return rt.toLowerCase()
                  }))),
                  Dt = (null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.events) && void 0 !== Bt ? Bt : []).filter((tt => tt.isLiteralType && !Yt.has(tt.eventType.toLowerCase()))).map((tt => tt.eventType)),
                  xt = [...Lt, ...new Set(Dt)].slice(0, Ht + 2);
                xt.length > 0 && gt.push(`- Logs these custom events: ${xt.join(", ")}.`);
                const nt = (0, St.y)(tt);
                if (null !== nt && gt.push(`- When a player joins (onPlayerJoin), my code already ${nt}.`), null !== tt && 0 === (null !== (kt = null === (Nt = tt.messages) || void 0 === Nt ? void 0 : Nt.length) && void 0 !== kt ? kt : 0)) {
                  const rt = tt.playerText.slice(0, It).map((tt => JSON.stringify(dt(tt, Gt))));
                  rt.length > 0 && gt.push(`- Already shows players messages like ${rt.join(", ")}: an idea can change one, rather than add it again.`)
                }
                return gt
              }
            }, 9823: (tt, rt, Bt) => {
              Bt.d(rt, {
                B: () => Dt,
                e: () => Yt,
                h: () => wt,
                j: () => Wt,
                l: () => Lt,
                o: () => St,
                p: () => gt,
                s: () => Ut,
                u: () => dt,
                y: () => nt
              });
              const kt = [{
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
                St = new Set(kt.map((tt => {
                  let {
                    call: rt
                  } = tt;
                  return /^api\.(\w+)/.exec(rt)[1]
                }))),
                Nt = "Game API calls";

              function gt() {
                return [`${Nt}, the only ones your code may use (playerId: the player, as my callback names it):`, ...kt.map((tt => {
                  let {
                    call: rt,
                    does: Bt
                  } = tt;
                  return `- \`${rt}\`: ${Bt}`
                }))]
              }

              function Lt(tt) {
                const rt = tt.lastIndexOf(".");
                return -1 === rt ? null : {
                  object: tt.slice(0, rt),
                  key: tt.slice(rt + 1)
                }
              }

              function Yt(tt) {
                const rt = new Map;
                for (const {
                    name: Nt
                  }
                  of tt) {
                  var Bt, kt, St;
                  const tt = null !== (Bt = null === (kt = Lt(Nt)) || void 0 === kt ? void 0 : kt.key) && void 0 !== Bt ? Bt : Nt;
                  rt.set(tt, (null !== (St = rt.get(tt)) && void 0 !== St ? St : 0) + 1)
                }
                return rt
              }

              function Dt(tt, rt) {
                var Bt;
                const kt = null === (Bt = Lt(tt)) || void 0 === Bt ? void 0 : Bt.key;
                return void 0 !== kt && 1 === rt.get(kt) ? kt : null
              }

              function dt(tt) {
                const rt = tt.trim();
                return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(rt) ? Number(rt.replace(/_/g, "")) : null
              }

              function xt(tt) {
                const {
                  name: rt,
                  value: Bt,
                  declaredWith: kt,
                  isOwnLine: St
                } = tt;
                if (void 0 === kt || !0 !== St || Bt.includes("\u2026") || /^["'`]/.test(Bt)) return null;
                const Nt = Lt(rt);
                return null === Nt ? `${kt} ${rt} = ${Bt}` : `${Nt.key}: ${Bt},`
              }

              function nt(tt) {
                return null === tt || void 0 === tt ? null : new Map(tt.constants.flatMap((tt => {
                  const rt = xt(tt);
                  return null === rt ? [] : [
                    [tt.name, rt]
                  ]
                })))
              }

              function Ut(tt) {
                const rt = xt(tt);
                if (null === rt) return null;
                const Bt = Lt(tt.name);
                return `current line \`${rt}\`${null===Bt?"":` inside \`${Bt.object}\``}`
              }
              const Mt = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
                it = 200;

              function Wt(tt) {
                const rt = tt.length > it ? null : Mt.exec(tt.trim());
                return null === rt ? null : {
                  path: rt[2],
                  value: rt[3].trim()
                }
              }
              const ft = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
                Kt = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
                Zt = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
                Xt = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
                Qt = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;

              function wt(tt, rt, Bt, kt) {
                var St, Nt, gt;
                let Yt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Dt = tt.split("\n").filter((tt => "" !== tt.trim())),
                  dt = 1 === Dt.length ? Dt[0].trim() : "",
                  xt = dt.length > it ? null : Mt.exec(dt);
                if (null === xt) return {
                  code: tt,
                  where: rt
                };
                const [, nt, Ut, Wt] = xt, wt = Lt(Ut), Ot = null !== (St = null === wt || void 0 === wt ? void 0 : wt.key) && void 0 !== St ? St : Ut, jt = `${Ot}: ${Wt.trim()},`, Pt = null === rt || null === (Nt = Zt.exec(rt)) || void 0 === Nt ? void 0 : Nt[1];
                if (null !== wt && void 0 !== Pt && !ht(Pt, wt.object)) return {
                  code: tt,
                  where: rt
                };
                if (null !== rt && (null === (gt = ft.exec(rt)) || void 0 === gt ? void 0 : gt[1]) === Ot) return {
                  code: jt,
                  where: rt
                };
                const ct = null === rt ? null : Kt.exec(rt);
                if (null === wt && void 0 === nt && (null === ct || void 0 === ct ? void 0 : ct[2]) === Ut) return {
                  code: `${ct[1]} ${Ut} = ${Wt.trim()}`,
                  where: rt
                };
                if (null === wt || !0 !== (null === Bt || void 0 === Bt ? void 0 : Bt.has(Ut))) return {
                  code: tt,
                  where: rt
                };
                if (!(null === rt || /\breplace the line\b/i.test(rt) || [...rt.matchAll(Qt)].some((tt => {
                    let [rt] = tt;
                    return ht(rt, wt.object)
                  })))) return {
                  code: tt,
                  where: rt
                };
                const bt = null === Yt || void 0 === Yt ? void 0 : Yt.get(Ut),
                  mt = null === rt ? null : Xt.exec(rt),
                  yt = void 0 !== bt && bt.startsWith(`${Ot}:`) ? bt : null !== mt && mt[1] === Ut ? `${Ot}: ${mt[2].trim()},` : null;
                return null !== yt ? {
                  code: jt,
                  where: `${kt("Replace the line")} \`${yt}\` ${kt("inside")} \`${wt.object}\``
                } : {
                  code: jt,
                  where: void 0 === Pt ? `${kt("Replace the line starting")} \`${Ot}:\` ${kt("inside")} \`${wt.object}\`` : rt
                }
              }

              function ht(tt, rt) {
                return tt === rt || rt.startsWith(`${tt}.`)
              }
            }, 9772: (tt, rt, Bt) => {
              Bt.d(rt, {
                D: () => wt,
                E: () => Wt,
                G: () => Zt,
                J: () => Qt,
                N: () => Kt,
                Q: () => xt,
                U: () => Dt,
                W: () => Ut,
                e: () => Mt,
                f: () => Lt,
                i: () => gt,
                m: () => it,
                n: () => nt,
                p: () => dt,
                t: () => Nt,
                w: () => St,
                z: () => Xt
              });
              var kt = Bt(8172);
              const St = 2e3,
                Nt = 2e4;

              function gt(tt) {
                return tt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
              }

              function Lt(tt) {
                return tt.replace(/\$/g, "\\$")
              }
              const Yt = /[.!?](?=\s|\*|_|$)|\n|$/g;

              function Dt(tt, rt) {
                Yt.lastIndex = rt;
                const Bt = Yt.exec(tt);
                return Bt.index + Bt[0].length
              }

              function dt(tt) {
                return (0, kt.r)(tt, /\s+/g, (0, kt.p)(".!?")).flatMap((tt => tt.split("\n")))
              }

              function xt(tt, rt) {
                let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
                const kt = [...tt.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((tt => tt.index)),
                  St = kt.filter((tt => tt < rt)),
                  Nt = kt.find((tt => tt >= Bt));
                return [0 === St.length ? 0 : St.at(-1) + 1, void 0 === Nt ? tt.length : Nt + 1]
              }

              function nt(tt, rt) {
                const Bt = tt.charCodeAt(rt - 1);
                return tt.slice(0, rt > 0 && rt < tt.length && Bt >= 55296 && Bt <= 56319 ? rt - 1 : rt)
              }

              function Ut(tt, rt) {
                return `${rt}${tt.replace(/\\/g,"\\\\").split(rt).join(`\\${rt}`)}${rt}`
              }

              function Mt(tt) {
                return tt.charAt(0).toUpperCase() + tt.slice(1)
              }

              function it(tt) {
                return Math.round(tt).toLocaleString("en-US")
              }

              function Wt(tt) {
                return tt.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((tt => "" !== tt))
              }
              const ft = 3;

              function Kt(tt, rt) {
                return Wt(tt).filter((tt => tt.length >= ft && !/\d/.test(tt))).map((tt => `${tt} ${rt}`))
              }

              function Zt(tt) {
                return tt.split(/[\s:_]+/).filter((tt => "" !== tt)).map(gt).join("[`:_\\s]+")
              }

              function Xt(tt) {
                return Wt(tt.split(".").pop())
              }

              function Qt(tt) {
                return tt.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
              }

              function wt(tt) {
                let rt = null;
                return () => {
                  const Bt = rt ??= tt();
                  return Bt.catch((() => {
                    rt === Bt && (rt = null)
                  })), Bt
                }
              }
            }
          };
          Object.freeze(modules);
          for (const tt in modules) Object.freeze(modules[tt]);