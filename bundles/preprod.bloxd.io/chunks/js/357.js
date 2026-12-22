export const id = 357;
export const ids = [357];
export const modules = {
  54573: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => cQ
    });
    var Qk = Gk(54582),
      hk = Gk(54614),
      ck = Gk(54623),
      xk = Gk(68),
      Hk = Gk(87),
      Jk = Gk(54637),
      dk = Gk(54639),
      Zk = Gk(7756),
      jk = Gk(54641),
      Mk = Gk(2548),
      nk = Gk(54650),
      ek = Gk(54669),
      Xk = Gk.n(ek),
      Uk = Gk(54626),
      gk = Gk(54629),
      lk = Gk(1922),
      pk = Gk(42524),
      qk = Gk(767),
      Ck = Gk(4243),
      Rk = Gk(41571),
      Pk = Gk(1905),
      Lk = Gk(745),
      ik = Gk(1473),
      Ik = Gk(54717),
      Tk = Gk(54586),
      vk = Gk(54588),
      Sk = Gk(2579),
      uk = Gk(3433),
      Dk = Gk(27),
      ak = Gk(1362),
      wk = Gk(42613);
    const Ek = 1e4,
      Yk = 250,
      Ok = 250;
    var Kk = Gk(54607);
    const bk = 50,
      tk = 100;
    const Bk = 2e3,
      Nk = Tk.C.define(),
      Wk = Tk.C.define(),
      Vk = Tk.C.define();
    class zk extends vk.k {
      constructor(kk, mk, Gk) {
        super(), this.colour = kk, this.playerName = mk, this.showName = Gk
      }
      toDOM() {
        const kk = document.createElement("span");
        kk.className = "cm-remote-cursor-wrapper", kk.style.borderLeftColor = this.colour;
        const mk = document.createElement("span");
        if (mk.className = "cm-remote-cursor", mk.style.borderLeftColor = this.colour, kk.appendChild(mk), this.showName) {
          const mk = document.createElement("span");
          mk.className = "cm-remote-cursor-name", mk.style.backgroundColor = this.colour, mk.textContent = this.playerName, kk.appendChild(mk)
        }
        return kk
      }
      eq(kk) {
        return this.colour === kk.colour && this.playerName === kk.playerName && this.showName === kk.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ak(kk, mk) {
      const Gk = [],
        Qk = [];
      for (const [, xk] of kk) {
        const kk = mk - xk.lastMoved < Bk;
        if (Gk.push({
            pos: xk.head,
            decoration: vk.b.widget({
              widget: new zk(xk.colour, xk.playerName, kk),
              side: 1
            })
          }), xk.anchor !== xk.head) {
          const kk = Math.min(xk.anchor, xk.head),
            mk = Math.max(xk.anchor, xk.head);
          Qk.push({
            from: kk,
            to: mk,
            decoration: vk.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${xk.colour}33`
              }
            })
          })
        }
      }
      const hk = new Tk.u,
        ck = [];
      for (const xk of Gk) ck.push({
        bias: 1,
        deco: xk.decoration,
        from: xk.pos,
        to: xk.pos
      });
      for (const xk of Qk) ck.push({
        bias: 0,
        deco: xk.decoration,
        from: xk.from,
        to: xk.to
      });
      ck.sort(((kk, mk) => kk.from - mk.from || kk.deco.startSide - mk.deco.startSide || kk.bias - mk.bias));
      for (const xk of ck) hk.add(xk.from, xk.to, xk.deco);
      return hk.finish()
    }
    const yk = Tk.G.define({
      create: () => ({
        cursors: new Map,
        uG: vk.b.none
      }),
      update(kk, mk) {
        let Gk = kk.cursors,
          Qk = !1;
        if (mk.docChanged) {
          const kk = new Map;
          for (const [Qk, hk] of Gk) kk.set(Qk, {
            ...hk,
            anchor: mk.changes.mapPos(hk.anchor, 1),
            head: mk.changes.mapPos(hk.head, 1)
          });
          Gk = kk, Qk = !0
        }
        for (const hk of mk.effects)
          if (hk.is(Nk)) {
            if (!Number.isInteger(hk.value.anchor) || !Number.isInteger(hk.value.head)) {
              console.warn(`Code Editor: ignored player ${hk.value.playerId}'s cursor at ${hk.value.anchor}-${hk.value.head}`);
              continue
            }
            const ck = mk.state.doc.length,
              xk = {
                ...hk.value,
                anchor: Math.min(hk.value.anchor, ck),
                head: Math.min(hk.value.head, ck)
              };
            Gk === kk.cursors && (Gk = new Map(Gk)), Gk.set(xk.playerId, xk), Qk = !0
          } else hk.is(Wk) ? Gk.has(hk.value) && (Gk === kk.cursors && (Gk = new Map(Gk)), Gk.delete(hk.value), Qk = !0) : hk.is(Vk) && (Qk = !0);
        return Qk ? {
          cursors: Gk,
          uG: Ak(Gk, Date.now())
        } : kk
      },
      provide: kk => vk.d.uG.from(kk, (kk => kk.uG))
    });
    const Fk = Tk.C.define(),
      fk = vk.b.mark({
        class: "CodeInsertFlash"
      }),
      rk = Tk.G.define({
        create: () => vk.b.none,
        update(kk, mk) {
          let Gk = kk.map(mk.changes);
          for (const Qk of mk.effects) Qk.is(Fk) && (Gk = Qk.value ? vk.b.set(fk.range(Qk.value.from, Qk.value.to)) : vk.b.none);
          return Gk
        },
        provide: kk => vk.d.uG.from(kk)
      }),
      sk = Tk.G.define({
        create: () => !1,
        update: (kk, mk) => kk || void 0 !== mk.annotation(Tk.L.userEvent) && !mk.annotation(Tk.L.remote)
      }),
      km = [rk, sk];

    function mm(kk) {
      return kk.field(sk)
    }
    const Gm = Tk.C.define(),
      Qm = ["CodeLineFlash", "CodeLineFlashAgain"].map((kk => vk.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${kk} 1500ms ease-out`
        }
      }))),
      hm = [Tk.G.define({
        create: () => vk.b.none,
        update(kk, mk) {
          let Gk = kk.map(mk.changes);
          for (const Qk of mk.effects)
            if (Qk.is(Gm)) {
              const kk = Qm[Gk.iter().value === Qm[0] ? 1 : 0];
              Gk = null === Qk.value ? vk.b.none : vk.b.set(kk.range(Qk.value))
            } return Gk
        },
        provide: kk => vk.d.uG.from(kk)
      }), vk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timer = void 0
        }
        update(kk) {
          kk.transactions.some((kk => kk.effects.some((kk => kk.is(Gm) && null !== kk.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: Gm.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      cm = 3e4;

    function xm(kk, mk) {
      const Gk = (0, xk.useRef)(null);
      (0, xk.useEffect)((() => {
        var kk;
        (null === (kk = Gk.current) || void 0 === kk ? void 0 : kk.path) !== mk && (Gk.current = null)
      }), [mk]);
      const Qk = kk => {
        var Qk;
        const hk = Gk.current;
        if (null === kk || void 0 === kk || !kk.dom.isConnected || !hk || hk.path !== mk) return;
        Gk.current = null;
        const {
          Sj: xk
        } = hk;
        if (xk && null !== xk.text && performance.now() - xk.at < cm) {
          const mk = function(kk, mk) {
            if (kk === mk) return null;
            const Gk = Math.min(kk.length, mk.length);
            let Qk = 0;
            for (; Qk < Gk && kk[Qk] === mk[Qk];) Qk++;
            let hk = 0;
            for (; hk < Gk - Qk && kk[kk.length - 1 - hk] === mk[mk.length - 1 - hk];) hk++;
            return {
              from: Qk,
              to: kk.length - hk,
              insert: mk.slice(Qk, mk.length - hk)
            }
          }(kk.state.doc.toString(), xk.text);
          null !== mk && kk.dispatch({
            changes: mk,
            userEvent: xk.placed ? "input" : void 0
          })
        }
        const {
          doc: Hk
        } = kk.state, Jk = Hk.line(Math.min(Math.max(hk.line, 1), Hk.lines)), dk = Jk.from + Math.min(null !== (Qk = hk.column) && void 0 !== Qk ? Qk : 0, Jk.length), Zk = [ck.d.scrollIntoView(dk, {
          y: "center"
        }), ...xk ? [] : [Gm.of(Jk.from)]];
        kk.dispatch({
          selection: {
            anchor: dk
          },
          effects: Zk,
          userEvent: null !== xk && void 0 !== xk && xk.placed ? "select" : void 0
        }), !1 !== (null === xk || void 0 === xk ? void 0 : xk.focused) && kk.focus()
      };
      return (0, Pk.h)("CodeEditorGoToLine", (mk => {
        Gk.current = mk, Qk(kk.current)
      })), (0, Pk.h)("CodeEditorKeepEdits", (() => {
        const Qk = kk.current;
        if (null === Qk || !Qk.dom.isConnected || null === mk) return;
        const {
          doc: hk,
          selection: ck
        } = Qk.state, {
          head: xk
        } = ck.main, Hk = hk.lineAt(xk), Jk = {
          text: (0, Ik.g)(Qk.state).length > 0 ? hk.toString() : null,
          at: performance.now(),
          focused: Qk.hasFocus,
          placed: mm(Qk.state)
        };
        Gk.current = {
          path: mk,
          line: Hk.number,
          column: xk - Hk.from,
          Sj: Jk
        }
      })), kk => {
        var hk;
        const ck = Gk.current;
        !1 === (null === ck || void 0 === ck || null === (hk = ck.Sj) || void 0 === hk ? void 0 : hk.focused) && ck.path === mk || kk.focus(), Qk(kk)
      }
    }
    var Hm = Gk(5436),
      Jm = Gk(1424);

    function dm(kk, mk) {
      const {
        t: Gk
      } = (0, Jm.F)();
      (0, Pk.h)("CodeEditorInsertText", (Qk => {
        let {
          text: hk,
          focus: ck
        } = Qk;
        const xk = kk.current,
          Hk = null !== xk && void 0 !== xk && xk.dom.isConnected ? function(kk, mk) {
            if (!mm(kk)) return null;
            const {
              from: Gk,
              to: Qk
            } = kk.selection.main, hk = Gk + mk.length;
            return {
              changes: {
                from: Gk,
                to: Qk,
                insert: mk
              },
              selection: {
                anchor: hk
              },
              effects: [vk.d.scrollIntoView(hk, {
                y: "center"
              }), Fk.of({
                from: Gk,
                to: hk
              })],
              userEvent: "input"
            }
          }(xk.state, hk) : null;
        null !== xk && null !== Hk ? (xk.dispatch(Hk), ck && xk.focus(), setTimeout((() => {
          xk.dom.isConnected && xk.dispatch({
            effects: Fk.of(null)
          })
        }), 1500)) : (0, Hm.g)(hk).then((() => {
          mk({
            message: Gk("codeEditorWorld:pickCopied", {
              coords: hk
            }),
            type: "success"
          })
        }), (kk => {
          console.error("Pick could not copy the coordinates", kk), mk({
            message: Gk("codeEditorWorld:pickPlaceCursor", {
              coords: hk
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Zm = Gk(42611);

    function jm(kk, mk) {
      var Gk;
      if ("ExportDeclaration" === kk.name) {
        var Qk;
        const Gk = null !== (Qk = kk.getChild("FunctionDeclaration")) && void 0 !== Qk ? Qk : kk.getChild("VariableDeclaration");
        return Gk ? jm(Gk, mk) : []
      }
      if ("FunctionDeclaration" === kk.name || "VariableDeclaration" === kk.name) return kk.getChildren("VariableDefinition");
      const hk = "ExpressionStatement" === kk.name ? null === (Gk = kk.getChild("AssignmentExpression")) || void 0 === Gk ? void 0 : Gk.firstChild : null;
      return "VariableName" === (null === hk || void 0 === hk ? void 0 : hk.name) ? [hk] : "MemberExpression" === (null === hk || void 0 === hk ? void 0 : hk.name) && "globalThis." === mk(hk.from, hk.from + 11) && hk.lastChild ? [hk.lastChild] : []
    }
    var Mm = Gk(42496);
    const nm = 3e3;

    function em(kk) {
      return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
    }

    function Xm(kk) {
      return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
    }

    function Um(kk) {
      const mk = Math.floor(kk / 1e3);
      return mk < 60 ? {
        unit: "s",
        count: mk
      } : {
        unit: "min",
        count: Math.floor(mk / 60)
      }
    }
    var gm = Gk(9546),
      lm = Gk(1480);

    function pm(kk, mk) {
      return (0, Jm.y)(lm.e.get().getCurrentLanguageCode(), kk, mk)
    }

    function qm() {
      return lm.e.get().getCurrentLanguageCode() === lm.b.ENGLISH ? gm.r : new Map
    }

    function Cm(kk, mk) {
      let {
        agoMs: Gk
      } = kk;
      if (null === Gk || Gk < 1e3) return mk("codeEditorWhatRan:justNow");
      const {
        unit: Qk,
        count: hk
      } = Um(Gk);
      return mk("s" === Qk ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(hk)
      })
    }

    function om(kk, mk) {
      let {
        errors: Gk
      } = kk;
      return 1 === Gk ? mk("codeEditorConsole:activityErrorsOne") : mk("codeEditorConsole:activityErrors", {
        count: String(Gk)
      })
    }

    function Rm(kk, mk) {
      let {
        ms: Gk
      } = kk;
      const Qk = Xm(Gk);
      return Qk < 1e3 ? mk("codeEditorWhatRan:msTotal", {
        ms: String(Qk)
      }) : mk("codeEditorWhatRan:secondsTotal", {
        seconds: (Qk / 1e3).toFixed(1)
      })
    }

    function Pm(kk, mk) {
      let Gk;
      return "waiting" === kk.state ? mk("codeEditorWhatRan:notYet") : (Gk = "running" === kk.state ? mk("codeEditorWhatRan:running", {
        count: String(em(kk.perSecond))
      }) : 1 === kk.runs ? mk("codeEditorWhatRan:ranOnce", {
        ago: Cm(kk, mk)
      }) : mk("codeEditorWhatRan:ranTimes", {
        count: String(kk.runs),
        ago: Cm(kk, mk)
      }), Gk = mk("codeEditorWhatRan:withTotal", {
        label: Gk,
        total: Rm(kk, mk)
      }), kk.errors > 0 ? mk("codeEditorWhatRan:withErrors", {
        label: Gk,
        errors: om(kk, mk)
      }) : Gk)
    }

    function Lm(kk, mk, Gk) {
      const Qk = Gk.get(kk);
      return void 0 === Qk ? mk("codeEditorWhatRan:waitsForUnknown") : mk("codeEditorWhatRan:waitsFor", {
        when: Qk
      })
    }
    const im = 1e3,
      Im = 3e3,
      Tm = Tk.C.define(),
      Sm = Tk.G.define({
        create: () => null,
        update(kk, mk) {
          for (const Gk of mk.effects) Gk.is(Tm) && (kk = Gk.value);
          return kk
        }
      });

    function um(kk) {
      var mk;
      return JSON.stringify(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.map((kk => {
        let {
          callback: mk,
          state: Gk,
          runs: Qk,
          errors: hk,
          ms: ck,
          fresh: xk,
          perSecond: Hk,
          agoMs: Jk
        } = kk;
        return [mk, Gk, Qk, hk, Xm(ck), xk, em(Hk), null === Jk ? null : Um(Jk)]
      }))) && void 0 !== mk ? mk : null)
    }

    function Dm(kk) {
      var mk;
      let {
        source: Gk,
        now: Qk
      } = kk;
      const {
        activity: hk,
        runs: ck
      } = Gk.getState();
      return null === hk || "notStarted" === (null === (mk = (0, Zm.k)(ck)) || void 0 === mk ? void 0 : mk.verdict) ? null : function(kk, mk) {
        const Gk = Math.max(1, kk.windowMs / 1e3);
        return kk.callbacks.filter((kk => {
          let {
            callback: mk
          } = kk;
          return mk !== Mm.i
        })).map((kk => {
          let {
            callback: Qk,
            runs: hk,
            recentRuns: ck,
            errors: xk,
            ms: Hk,
            lastRanAt: Jk
          } = kk;
          const dk = null === Jk ? null : Math.max(0, mk - Jk),
            Zk = ck / Gk;
          let jk = "waiting";
          return null !== dk && (jk = Zk > 1 ? "running" : "ran"), {
            callback: Qk,
            state: jk,
            runs: hk,
            errors: xk,
            ms: Hk,
            fresh: null !== dk && dk <= nm,
            perSecond: Zk,
            agoMs: dk
          }
        }))
      }(hk, Qk())
    }

    function am(kk) {
      return vk.h.fromClass(class {
        constructor(mk) {
          this.view = mk, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = um(mk.state.field(Sm)), this.unsubscribe = kk.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), im)
        }
        refresh() {
          let mk = Dm(kk);
          const Gk = this.view.state.field(Sm);
          null === mk && null !== Gk ? (this.clearedAt ??= kk.now(), kk.now() - this.clearedAt < Im && (mk = Gk)) : this.clearedAt = null;
          const Qk = um(mk);
          Qk !== this.shown && (this.shown = Qk, this.view.dispatch({
            effects: Tm.of(mk)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class wm extends vk.k {
      constructor(kk, mk) {
        super(), this.text = kk, this.className = mk
      }
      eq(kk) {
        return kk.text === this.text && kk.className === this.className
      }
      toDOM() {
        const kk = document.createElement("span");
        return kk.className = this.className, kk.textContent = this.text, kk
      }
    }
    class Em extends vk.k {
      constructor(kk, mk) {
        super(), this.title = kk, this.text = mk
      }
      eq(kk) {
        return kk.title === this.title && kk.text === this.text
      }
      toDOM() {
        const kk = document.createElement("div");
        kk.className = "WhatRanWaitingBox";
        const mk = document.createElement("strong");
        return mk.textContent = this.title, kk.append(mk, ` ${this.text}`), kk
      }
    }

    function Ym(kk) {
      let {
        state: mk,
        fresh: Gk,
        errors: Qk
      } = kk;
      return `WhatRan-${mk}${Gk?" WhatRanFresh":""}${Qk>0?" WhatRanErrors":""}`
    }

    function Om(kk, mk) {
      let {
        translate: Gk,
        plainWords: Qk
      } = mk;
      const hk = kk.field(Sm);
      if (null === hk) return vk.b.none;
      const ck = new Map(hk.map((kk => [kk.callback, kk]))),
        xk = (mk, Gk) => kk.sliceDoc(mk, Gk),
        Hk = Qk(),
        Jk = [];
      for (const {
          callback: dk,
          from: Zk,
          to: jk
        }
        of
        function(kk, mk, Gk) {
          const Qk = new Map;
          for (let hk = kk.topNode.firstChild; null !== hk; hk = hk.nextSibling)
            for (const kk of jm(hk, mk)) {
              const ck = mk(kk.from, kk.to);
              Gk.has(ck) && (Qk.delete(ck), Qk.set(ck, {
                callback: ck,
                from: hk.from,
                to: hk.to
              }))
            }
          return [...Qk.values()]
        }((0, Kk.jb)(kk), xk, new Set(ck.keys()))) {
        const mk = ck.get(dk),
          Qk = Ym(mk),
          hk = vk.b.line({
            class: `WhatRanLine ${Qk}`
          }),
          xk = kk.doc.lineAt(Zk),
          Mk = kk.doc.lineAt(jk);
        for (let Gk = xk.number; Gk <= Mk.number; Gk++) Jk.push(hk.range(kk.doc.line(Gk).from));
        const nk = new wm(Pm(mk, Gk), `WhatRanLabel ${Qk}`);
        if (Jk.push(vk.b.widget({
            widget: nk,
            side: 1
          }).range(xk.to)), "waiting" === mk.state) {
          const kk = new Em(Gk("codeEditorWhatRan:waitingTitle"), Lm(dk, Gk, Hk));
          Jk.push(vk.b.widget({
            widget: kk,
            block: !0,
            side: 2
          }).range(xk.to))
        }
      }
      return vk.b.set(Jk, !0)
    }

    function Km(kk) {
      return Tk.G.define({
        create: mk => Om(mk, kk),
        update: (mk, Gk) => Gk.state.field(Sm) !== Gk.startState.field(Sm, !1) || Gk.docChanged || (0, Kk.jb)(Gk.state) !== (0, Kk.jb)(Gk.startState) ? Om(Gk.state, kk) : mk,
        provide: kk => vk.d.uG.from(kk)
      })
    }
    var bm = Gk(54611);
    const tm = "#e45649",
      Bm = "#383a42",
      Nm = "#696c77",
      Wm = "#986801",
      Vm = "#e5e5e6",
      zm = "#fafafa",
      Am = "#eaeaeb",
      ym = "#526fff",
      Fm = vk.d.theme({
        "&": {
          color: Bm,
          backgroundColor: zm
        },
        ".cm-content": {
          caretColor: ym
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ym
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Bm
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid #d4d4d6"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid #d4d4d6"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff40",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#383a420a"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#50a14f26"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#4078f233"
        },
        ".cm-gutters": {
          backgroundColor: zm,
          color: Nm,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Vm
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Am
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Am,
          borderBottomColor: Am
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Vm,
            color: Bm
          }
        }
      }, {
        dark: !1
      }),
      fm = Kk.e.define([{
        tag: bm.h.keyword,
        color: "#a626a4"
      }, {
        tag: [bm.h.name, bm.h.deleted, bm.h.character, bm.h.propertyName, bm.h.macroName],
        color: tm
      }, {
        tag: [bm.h.function(bm.h.variableName), bm.h.labelName],
        color: "#4078f2"
      }, {
        tag: [bm.h.color, bm.h.constant(bm.h.name), bm.h.standard(bm.h.name)],
        color: Wm
      }, {
        tag: [bm.h.definition(bm.h.name), bm.h.separator],
        color: Bm
      }, {
        tag: [bm.h.typeName, bm.h.className, bm.h.number, bm.h.changed, bm.h.annotation, bm.h.modifier, bm.h.self, bm.h.namespace],
        color: "#c18401"
      }, {
        tag: [bm.h.operator, bm.h.operatorKeyword, bm.h.url, bm.h.escape, bm.h.regexp, bm.h.link, bm.h.special(bm.h.string)],
        color: "#0184bc"
      }, {
        tag: [bm.h.meta, bm.h.comment],
        color: Nm
      }, {
        tag: bm.h.strong,
        fontWeight: "bold"
      }, {
        tag: bm.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: bm.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: bm.h.link,
        color: Nm,
        textDecoration: "underline"
      }, {
        tag: bm.h.heading,
        fontWeight: "bold",
        color: tm
      }, {
        tag: [bm.h.atom, bm.h.bool, bm.h.special(bm.h.variableName)],
        color: Wm
      }, {
        tag: [bm.h.processingInstruction, bm.h.string, bm.h.inserted],
        color: "#50a14f"
      }, {
        tag: bm.h.invalid,
        color: "#000000"
      }]),
      rm = [Fm, (0, Kk.db)(fm)];
    var sm = Gk(42632),
      kG = Gk(54725);
    const mG = ck.k.define(),
      GG = ck.o.define({
        create: () => !1,
        update(kk, mk) {
          for (const Gk of mk.effects) Gk.is(mG) && (kk = Gk.value);
          return kk
        }
      }),
      QG = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function hG(kk, mk) {
      return [GG, ck.r.fromClass(class {
        constructor(kk) {
          this.view = kk, this.onDown = kk => {
            const mk = kk.target instanceof Element && null !== kk.target.closest(".cm-tooltip");
            0 !== kk.button || mk || this.view.state.field(GG) || this.view.dispatch({
              effects: mG.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(GG) && this.view.dispatch({
              effects: mG.of(!1)
            })
          }, kk.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), ck.w.compute(["selection", GG], (Gk => function(kk, mk, Gk) {
        const Qk = kk.selection.main;
        return Qk.empty || kk.field(GG) || kk.sliceDoc(Qk.from, Qk.to).trim().length < 2 ? null : {
          pos: Qk.from,
          above: !0,
          create: kk => {
            const Qk = document.createElement("div");
            Qk.className = "CodeSelectionActions", Qk.setAttribute("role", "toolbar"), Qk.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: hk,
                label: ck
              }
              of QG) {
              if (!Gk && "explain" !== hk) continue;
              const xk = document.createElement("button");
              xk.type = "button", xk.textContent = ck, "change" !== hk && (xk.title = kG.b, xk.dataset.asksAi = "true"), xk.addEventListener("mousedown", (kk => {
                kk.preventDefault()
              })), xk.addEventListener("click", (() => {
                const Gk = kk.state.selection.main;
                if (Gk.empty) return;
                const Qk = {
                  action: hk,
                  path: mk,
                  fromLine: kk.state.doc.lineAt(Gk.from).number,
                  toLine: kk.state.doc.lineAt(Gk.to > Gk.from && kk.state.doc.lineAt(Gk.to).from === Gk.to ? Gk.to - 1 : Gk.to).number,
                  text: kk.state.sliceDoc(Gk.from, Gk.to)
                };
                Dk.l.Ij("WorldCodeAiSelection", Qk), kk.dispatch({
                  selection: {
                    anchor: Gk.to
                  }
                })
              })), Qk.appendChild(xk)
            }
            return {
              dom: Qk
            }
          }
        }
      }(Gk, kk, mk)))]
    }
    var cG = Gk(42605);
    const xG = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      HG = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function JG(kk, mk) {
      const Gk = kk[mk];
      let Qk = "",
        hk = !1,
        ck = mk + 1;
      for (; ck < kk.length && kk[ck] !== Gk && ("`" === Gk || "\n" !== kk[ck]);)
        if ("\\" !== kk[ck]) "`" === Gk && "$" === kk[ck] && "{" === kk[ck + 1] && (hk = !0), hk || (Qk += kk[ck]), ck++;
        else {
          var xk;
          const mk = null !== (xk = kk[ck + 1]) && void 0 !== xk ? xk : "";
          var Hk;
          hk || (Qk += null !== (Hk = HG[mk]) && void 0 !== Hk ? Hk : mk), ck += 2
        } return {
        end: ck + 1,
        text: Qk,
        dynamic: hk
      }
    }

    function dG(kk) {
      const mk = [],
        Gk = new Map,
        Qk = [];
      let hk = 1,
        ck = 0;
      for (; ck < kk.length;) {
        const Hk = kk[ck];
        if ("\n" === Hk) hk++, ck++;
        else if ("/" === Hk && "/" === kk[ck + 1]) ck = kk.indexOf("\n", ck), ck = -1 === ck ? kk.length : ck;
        else if ("/" === Hk && "*" === kk[ck + 1]) {
          const mk = kk.indexOf("*/", ck + 2),
            Gk = -1 === mk ? kk.length : mk + 2;
          hk += kk.slice(ck, Gk).split("\n").length - 1, ck = Gk
        } else if ("'" === Hk || '"' === Hk || "`" === Hk) {
          const {
            end: mk
          } = JG(kk, ck);
          hk += kk.slice(ck, mk).split("\n").length - 1, ck = mk
        } else if ("{" === Hk) Qk.push(ck++);
        else if ("}" === Hk) {
          const kk = Qk.pop();
          void 0 !== kk && Gk.set(kk, ck), ck++
        } else {
          var xk;
          xG.lastIndex = ck;
          if (!(/[\w$.]/.test(null !== (xk = kk[ck - 1]) && void 0 !== xk ? xk : "") ? null : xG.exec(kk))) {
            ck++;
            continue
          }
          const Gk = xG.lastIndex,
            Qk = kk[Gk],
            Hk = "'" === Qk || '"' === Qk || "`" === Qk ? JG(kk, Gk).text : "";
          mk.push({
            pos: ck,
            line: hk,
            literal: "" === Hk ? null : Hk
          }), ck = Gk
        }
      }
      return {
        code: kk,
        logCalls: mk,
        closingBrace: Gk
      }
    }

    function ZG(kk, mk) {
      const Gk = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Qk=mk,Qk.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var Qk;
      const hk = [...kk.matchAll(Gk)];
      if (1 !== hk.length) return;
      const {
        index: ck
      } = hk[0];
      return {
        line: kk.slice(0, ck).split("\n").length,
        index: ck,
        end: ck + hk[0][0].length
      }
    }

    function jG(kk, mk) {
      var Gk;
      return null === (Gk = ZG(kk, mk)) || void 0 === Gk ? void 0 : Gk.line
    }

    function MG(kk, mk) {
      const Gk = ZG(kk.code, mk);
      if (!Gk) return;
      const Qk = kk.code.indexOf("\n", kk.code.indexOf("\n", Gk.end) + 1),
        hk = -1 === Qk ? kk.code.length : Qk;
      for (const [ck, xk] of kk.closingBrace)
        if (ck >= Gk.end && ck < hk) return {
          from: ck,
          to: xk
        }
    }

    function nG(kk, mk, Gk, Qk) {
      const hk = new Map;
      for (const xk of new Set([...Qk, Gk])) {
        const mk = MG(kk, xk);
        mk && hk.set(xk, mk)
      }
      if (Gk !== Mm.i && !hk.has(Gk)) return;
      const ck = kk.logCalls.filter((kk => {
        if (null !== kk.literal && !mk.startsWith(`"${kk.literal}`)) return !1;
        for (const [mk, Qk] of hk)
          if (mk !== Gk && kk.pos > Qk.from && kk.pos < Qk.to) return !1;
        return !0
      }));
      return 1 === ck.length ? ck[0].line : void 0
    }

    function eG(kk) {
      var mk;
      const Gk = kk.runs.at(-1);
      return "pending" === (null === Gk || void 0 === Gk ? void 0 : Gk.verdict) ? null : null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : 0
    }

    function XG(kk, mk) {
      return "notStarted" === kk.kind || "notStarted" !== (null === mk || void 0 === mk ? void 0 : mk.verdict) && ("error" === kk.kind || "log" === kk.kind)
    }

    function UG(kk, mk, Gk) {
      const Qk = (0, Mm.l)(kk.kind);
      return {
        line: mk,
        kind: Qk ? "error" : "log",
        anchor: Gk,
        ...void 0 !== kk.callback ? {
          callback: kk.callback
        } : {},
        text: Qk ? (0, cG.c)(kk.text).text : kk.text,
        raw: kk.text,
        count: kk.count,
        lastAt: kk.lastAt,
        emptyValue: Qk && /\b(?:undefined|null)\b/.test(kk.text),
        entryIds: [kk.id]
      }
    }

    function gG(kk) {
      return ("error" === kk.kind ? 2 : 0) + ("line" === kk.anchor ? 1 : 0)
    }

    function lG(kk, mk, Gk, Qk) {
      var hk;
      const ck = kk.runs.at(-1),
        xk = null !== (hk = null === ck || void 0 === ck ? void 0 : ck.callbacks) && void 0 !== hk ? hk : [],
        Hk = new Map,
        Jk = kk => {
          const mk = Hk.get(kk.line);
          Hk.set(kk.line, mk ? function(kk, mk) {
            const [Gk, Qk] = gG(mk) > gG(kk) || gG(mk) === gG(kk) && mk.lastAt >= kk.lastAt ? [mk, kk] : [kk, mk];
            return {
              ...Gk,
              count: Gk.kind === Qk.kind ? Gk.count + Qk.count : Gk.count,
              lastAt: Math.max(Gk.lastAt, Qk.lastAt),
              entryIds: [...Gk.entryIds, ...Qk.entryIds]
            }
          }(mk, kk) : kk)
        };
      let dk;
      for (const Zk of function(kk) {
          const mk = eG(kk);
          return kk.entries.filter((kk => kk.runId === mk))
        }(kk)) {
        if (!XG(Zk, ck) || !((0, Mm.l)(Zk.kind) ? Qk.errors : Qk.logs)) continue;
        if (Zk.location) {
          Zk.location.path === mk && Jk(UG(Zk, Zk.location.line, "line"));
          continue
        }
        const kk = Zk.codeBlock && mk === sm.c ? Mm.i : Zk.callback;
        if (void 0 === kk) continue;
        if ("log" === Zk.kind) {
          dk ??= dG(Gk);
          const mk = nG(dk, Zk.text, kk, xk);
          void 0 !== mk && Jk(UG(Zk, mk, "line"));
          continue
        }
        const hk = kk === Mm.i ? void 0 : jG(Gk, kk);
        void 0 !== hk && Jk(UG(Zk, hk, "callback"))
      }
      return [...Hk.values()].sort(((kk, mk) => kk.line - mk.line))
    }

    function pG(kk, mk) {
      return (0, Jm.y)(lm.e.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${kk}`, mk)
    }

    function qG(kk, mk, Gk) {
      const Qk = document.createElement(kk);
      return Qk.className = mk, Gk.appendChild(Qk), Qk
    }
    class CG {
      constructor(kk) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const mk = qG("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = qG("strong", "cm-codeNotePopoverTitle", mk);
        const Gk = qG("button", "cm-codeNotePopoverClose", mk);
        Gk.type = "button", Gk.textContent = "\xd7", Gk.setAttribute("aria-label", pG("close")), Gk.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), Gk.addEventListener("click", kk), this.value = qG("pre", "cm-codeNotePopoverValue", this.dom), this.count = qG("div", "cm-codeNotePopoverCount", this.dom), this.where = qG("div", "cm-codeNotePopoverWhere", this.dom), this.stale = qG("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = pG("stale"), this.raw = qG("details", "cm-codeNotePopoverRaw", this.dom), qG("summary", "", this.raw).textContent = pG("raw"), this.rawText = qG("pre", "", this.raw)
      }
      show(kk) {
        var mk;
        const Gk = "error" === kk.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Gk), this.title.textContent = Gk ? kk.text : pG("logTitle"), this.value.hidden = Gk, this.value.textContent = Gk ? "" : kk.text, this.count.hidden = kk.count < 2, this.count.textContent = pG(Gk ? "happened" : "printed", {
          count: String(kk.count)
        }), this.where.textContent = pG(function(kk) {
          return "log" === kk.kind ? "whereLog" : "callback" === kk.anchor ? "whereCallback" : kk.emptyValue ? "whereEmpty" : "whereLine"
        }(kk), {
          callback: null !== (mk = kk.callback) && void 0 !== mk ? mk : ""
        }), this.stale.hidden = !kk.stale, this.raw.hidden = !Gk || kk.raw === kk.text, this.rawText.textContent = kk.raw
      }
    }
    const oG = 3,
      RG = 250,
      PG = new WeakMap,
      LG = Tk.C.define(),
      iG = Tk.C.define();

    function IG(kk, mk, Gk) {
      return mk.notes.flatMap((Qk => {
        const hk = function(kk, mk, Gk) {
          if (Gk < 1 || Gk > kk.lines) return null;
          const {
            from: Qk,
            to: hk
          } = kk.line(Gk);
          return {
            pos: mk.mapPos(Qk, 1),
            stale: !1 !== mk.touchesRange(Qk, hk)
          }
        }(mk.ran, mk.changes, Qk.line);
        return hk ? [{
          ...Qk,
          path: kk,
          lineNow: Gk.lineAt(hk.pos).number,
          stale: hk.stale || mk.lostEdits
        }] : []
      }))
    }

    function TG(kk) {
      return JSON.stringify(kk.map((kk => {
        let {
          line: mk,
          kind: Gk,
          anchor: Qk,
          count: hk,
          text: ck
        } = kk;
        return [mk, Gk, Qk, hk, ck]
      })))
    }
    class vG extends vk.k {
      constructor(kk, mk) {
        super(), this.note = kk, this.toggle = mk
      }
      eq(kk) {
        const [mk, Gk] = [this.note, kk.note];
        return mk.line === Gk.line && mk.kind === Gk.kind && mk.anchor === Gk.anchor && mk.text === Gk.text && mk.count === Gk.count && mk.stale === Gk.stale
      }
      toDOM() {
        const {
          note: kk
        } = this, mk = document.createElement("span");
        mk.className = `cm-codeNoteChip cm-codeNote-${kk.kind}`, mk.classList.toggle("cm-codeNoteSomewhere", "callback" === kk.anchor), mk.classList.toggle("cm-codeNoteStale", kk.stale), mk.setAttribute("role", "button"), mk.title = kk.text;
        const Gk = document.createElement("span");
        if (Gk.className = "cm-codeNoteChipText", Gk.textContent = function(kk) {
            return "log" === kk.kind ? kk.text : (0, cG.c)(kk.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(kk), mk.appendChild(Gk), kk.count > 1) {
          const Gk = document.createElement("span");
          Gk.className = "cm-codeNoteChipCount", Gk.textContent = `\xd7${kk.count}`, mk.appendChild(Gk)
        }
        return mk.addEventListener("mousedown", (kk => {
          kk.preventDefault()
        })), mk.addEventListener("click", (() => {
          this.toggle(kk.line)
        })), mk
      }
    }
    class SG extends vk.f {
      constructor(kk) {
        super(), this.note = kk
      }
      eq(kk) {
        var mk, Gk, Qk, hk, ck, xk;
        return (null === (mk = this.note) || void 0 === mk ? void 0 : mk.kind) === (null === (Gk = kk.note) || void 0 === Gk ? void 0 : Gk.kind) && (null === (Qk = this.note) || void 0 === Qk ? void 0 : Qk.anchor) === (null === (hk = kk.note) || void 0 === hk ? void 0 : hk.anchor) && (null === (ck = this.note) || void 0 === ck ? void 0 : ck.stale) === (null === (xk = kk.note) || void 0 === xk ? void 0 : xk.stale)
      }
      toDOM() {
        const kk = document.createElement("span"),
          {
            note: mk
          } = this;
        return kk.className = mk ? `cm-codeNoteDot cm-codeNote-${mk.kind}` : "cm-codeNoteDot", kk.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === mk || void 0 === mk ? void 0 : mk.anchor)), kk.classList.toggle("cm-codeNoteStale", !0 === (null === mk || void 0 === mk ? void 0 : mk.stale)), kk
      }
    }

    function uG(kk, mk, Gk) {
      var Qk;
      if (!mk.errors && !mk.logs) return [];
      const hk = null !== (Qk = PG.get(Gk)) && void 0 !== Qk ? Qk : new Map;
      PG.set(Gk, hk);
      const ck = Tk.G.define({
          create(Qk) {
            const ck = Gk.getState(),
              xk = eG(ck),
              Hk = hk.get(kk),
              Jk = {
                ran: Qk.doc,
                changes: Tk.ChangeSet.empty(Qk.doc.length),
                lostEdits: !1
              };
            let dk = Jk;
            Hk && Hk.runKey === xk && (dk = Hk.changes.apply(Hk.ran).eq(Qk.doc) ? Hk : {
              ...Jk,
              lostEdits: !0
            });
            const Zk = null === xk ? [] : lG(ck, kk, dk.ran.toString(), mk),
              jk = {
                runKey: xk,
                ran: dk.ran,
                changes: dk.changes,
                lostEdits: dk.lostEdits,
                notes: Zk,
                openLine: null
              };
            return {
              ...jk,
              placed: IG(kk, jk, Qk.doc)
            }
          },
          update(mk, Gk) {
            let Qk = mk;
            Gk.docChanged && (Qk = {
              ...Qk,
              changes: Qk.changes.compose(Gk.changes)
            });
            for (const kk of Gk.effects)
              if (kk.is(LG)) {
                const {
                  runKey: mk,
                  notes: hk
                } = kk.value, ck = mk !== Qk.runKey;
                ck && null !== Qk.runKey && (Qk = {
                  ...Qk,
                  ran: Gk.state.doc,
                  changes: Tk.ChangeSet.empty(Gk.state.doc.length),
                  lostEdits: !1
                }), Qk = {
                  ...Qk,
                  runKey: mk,
                  notes: hk,
                  openLine: ck ? null : Qk.openLine
                }
              } else kk.is(iG) && (Qk = {
                ...Qk,
                openLine: kk.value
              });
            return Qk === mk ? mk : {
              ...Qk,
              placed: IG(kk, Qk, Gk.state.doc)
            }
          },
          provide: kk => vk.Z.compute([kk], (mk => {
            const {
              openLine: Gk,
              placed: Qk
            } = mk.field(kk), hk = Qk.find((kk => kk.line === Gk));
            return hk ? {
              pos: mk.doc.line(hk.lineNow).to,
              above: !1,
              create: Hk(hk.line)
            } : null
          }))
        }),
        xk = new Map;

      function Hk(kk) {
        let mk = xk.get(kk);
        return mk || (mk = mk => {
          const Gk = new CG((() => {
              mk.dispatch({
                effects: iG.of(null)
              })
            })),
            Qk = mk => {
              const Qk = mk.field(ck).placed.find((mk => mk.line === kk));
              Qk && Gk.show(Qk)
            };
          return Qk(mk.state), {
            dom: Gk.dom,
            update: kk => {
              Qk(kk.state)
            }
          }
        }, xk.set(kk, mk)), mk
      }
      const Jk = vk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.uG = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = kk => {
            const mk = this.view.state.field(ck).openLine;
            this.view.dispatch({
              effects: iG.of(mk === kk ? null : kk)
            })
          }, this.uG = this.chips(), this.unsubscribe = Gk.subscribe((() => {
            this.schedule()
          }))
        }
        update(mk) {
          const Gk = mk.state.field(ck);
          (mk.docChanged || mk.viewportChanged || mk.startState.field(ck) !== Gk) && (this.uG = this.chips()), mk.docChanged && this.schedule(), hk.set(kk, Gk)
        }
        destroy() {
          var kk;
          window.clearTimeout(null !== (kk = this.timer) && void 0 !== kk ? kk : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: kk
          } = this.view, mk = [... function(kk, mk, Gk) {
            const Qk = kk.filter(mk).sort(((kk, mk) => gG(mk) - gG(kk) || kk.line - mk.line));
            return new Set(Qk.slice(0, Gk))
          }(kk.field(ck).placed, (mk => {
            const {
              from: Gk,
              to: Qk
            } = kk.doc.line(mk.lineNow);
            return this.view.mGk.some((kk => kk.from <= Qk && kk.to >= Gk))
          }), oG)].map((mk => vk.b.widget({
            widget: new vG(mk, this.toggle),
            side: 1
          }).range(kk.doc.line(mk.lineNow).to)));
          return vk.b.set(mk, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), RG))
        }
        refresh() {
          const Qk = Gk.getState(),
            hk = eG(Qk),
            xk = this.view.state.field(ck),
            Hk = hk !== xk.runKey && null !== xk.runKey ? this.view.state.doc : xk.ran,
            Jk = null === hk ? [] : lG(Qk, kk, Hk.toString(), mk);
          hk === xk.runKey && TG(Jk) === TG(xk.notes) || this.view.dispatch({
            effects: LG.of({
              runKey: hk,
              notes: Jk
            })
          })
        }
      }, {
        provide: kk => vk.d.uG.of((mk => {
          var Gk, Qk;
          return null !== (Gk = null === (Qk = mk.plugin(kk)) || void 0 === Qk ? void 0 : Qk.uG) && void 0 !== Gk ? Gk : vk.b.none
        }))
      });
      return [ck, Jk, (0, vk.x)({
        class: "cm-codeNotesGutter",
        markers: kk => {
          const {
            doc: mk
          } = kk.state, Gk = kk.state.field(ck).placed.map((kk => new SG(kk).range(mk.line(kk.lineNow).from)));
          return Tk.w.of(Gk, !0)
        },
        initialSpacer: () => new SG(null),
        domEventHandlers: {
          mousedown: (kk, mk, Gk) => {
            const Qk = ((kk, mk) => {
              const {
                placed: Gk,
                openLine: Qk
              } = kk.state.field(ck), hk = Gk.find((kk => kk.lineNow === mk));
              return !!hk && (kk.dispatch({
                effects: iG.of(Qk === hk.line ? null : hk.line)
              }), !0)
            })(kk, kk.state.doc.lineAt(mk.from).number);
            return Qk && Gk.preventDefault(), Qk
          }
        }
      })]
    }
    var DG = Gk(42581);

    function aG(kk, mk, Gk) {
      const Qk = Gk || "\n",
        hk = kk.getSourceFile(mk);
      (null === hk || void 0 === hk ? void 0 : hk.text) !== Qk && (hk && kk.deleteFile(mk), kk.createFile(mk, Qk))
    }
    const wG = new WeakMap;

    function EG(kk, mk) {
      let Gk;
      const Qk = new Map;
      return hk => {
        var ck, xk, Hk;
        null === (ck = Gk) || void 0 === ck || ck.disconnect(), Gk = new OG;
        const Jk = Gk.whenVisible,
          dk = kk.languageService.getCompletionsAtPosition(mk, hk.pos, {}),
          Zk = kk.getSourceFile(mk);
        if (!dk) return {
          from: hk.pos,
          options: []
        };
        let jk = null !== (xk = null === (Hk = dk.optionalReplacementSpan) || void 0 === Hk ? void 0 : Hk.start) && void 0 !== xk ? xk : hk.pos;
        if (!dk.optionalReplacementSpan) {
          const kk = hk.state.doc.sliceString(0, hk.pos);
          for (; jk > 0 && /[\w$]/.test(kk[jk - 1]);) jk--
        }
        const Mk = dk.entries.filter((kk => kk.kind !== Xk().ScriptElementKind.warning));
        return {
          from: jk,
          options: Mk.map((Gk => {
            var ck, xk, Hk, dk;
            const Mk = null !== (ck = null === (xk = Gk.replacementSpan) || void 0 === xk ? void 0 : xk.start) && void 0 !== ck ? ck : jk,
              nk = Gk.replacementSpan ? Gk.replacementSpan.start + Gk.replacementSpan.length : hk.pos,
              ek = null !== (Hk = Gk.insertText) && void 0 !== Hk ? Hk : Gk.name;
            let Uk;
            const gk = () => (Uk || kk.getSourceFile(mk) !== Zk || (Uk = kk.languageService.getCompletionEntryDetails(mk, hk.pos, Gk.name, {}, Gk.source, {}, Gk.data)), Uk),
              lk = {
                label: Gk.name,
                info: () => {
                  var kk;
                  const mk = Xk().displayPartsToString(null === (kk = gk()) || void 0 === kk ? void 0 : kk.documentation);
                  return mk ? document.createTextNode(mk) : null
                },
                apply: kk => {
                  kk.dispatch({
                    changes: {
                      from: Mk,
                      to: nk,
                      insert: ek
                    },
                    selection: {
                      anchor: Mk + ek.length
                    }
                  })
                }
              };
            return wG.set(lk, {
              details: gk,
              whenVisible: Jk,
              knownType: Qk,
              typeKey: `${Gk.name}\0${null!==(dk=Gk.source)&&void 0!==dk?dk:""}`
            }), lk
          }))
        }
      }
    }
    const YG = {
      position: 80,
      render(kk) {
        const mk = wG.get(kk);
        if (!mk) return null;
        const Gk = document.createElement("span");
        return Gk.className = "cm-completionDetail", Gk.textContent = mk.knownType.get(mk.typeKey) || "\xa0", mk.whenVisible(Gk, (() => {
          const kk = mk.details();
          if (kk) {
            const Qk = Xk().displayPartsToString(kk.displayParts);
            mk.knownType.set(mk.typeKey, Qk), Gk.textContent = Qk || "\xa0"
          }
        })), Gk
      }
    };
    class OG {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((kk => {
          for (const Qk of kk) {
            var mk, Gk;
            if (Qk.isIntersecting) null === (mk = this.observer) || void 0 === mk || mk.unobserve(Qk.target), null === (Gk = this.callbacks.get(Qk.target)) || void 0 === Gk || Gk()
          }
        })), this.whenVisible = (kk, mk) => {
          this.observer ? (this.callbacks.set(kk, mk), this.observer.observe(kk)) : mk()
        }
      }
      disconnect() {
        var kk;
        null === (kk = this.observer) || void 0 === kk || kk.disconnect()
      }
    }
    var KG = Gk(1322);
    const bG = new Set(["(", "{", "[", "<"]),
      tG = new Set([")", "}", "]", ">"]),
      BG = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function NG(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Gk(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = [];
        for (const hk of kk) {
          let kk;
          kk = "punctuation" === hk.kind ? BG.text : "parameterName" === hk.kind ? BG.parameterName : mk, Qk.push({
            str: hk.text,
            style: {
              color: kk,
              opacity: Gk ? .5 : void 0
            }
          })
        }
        return Qk
      }
      const Qk = [];
      if (Qk.push(...Gk(kk.prefixDisplayParts, BG.text)), kk.parameters.length > 0) {
        Qk.push("\n");
        for (let hk = 0; hk < kk.parameters.length; hk++) {
          const ck = kk.parameters[hk];
          Qk.push("\t"), Qk.push(...Gk(ck.displayParts, BG.parameter, null !== mk && hk !== mk)), Qk.push("\n")
        }
      }
      return Qk.push(...Gk(kk.suffixDisplayParts, BG.suffix)), kk.documentation && (Qk.push("\n\n"), Qk.push(...Gk(kk.documentation, BG.docs))), Qk
    }
    var WG = function(kk) {
      return kk[kk.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", kk[kk.DuplicateIdentifier = 2300] = "DuplicateIdentifier", kk
    }(WG || {});
    const VG = new Set([WG.DuplicateIdentifier]),
      zG = new Set([WG.VariableDefinedElsewhere]),
      AG = new Set([]),
      yG = "/index.js";

    function FG(kk) {
      return "/" + kk
    }

    function fG(kk) {
      return !!kk && ((0, Ck.k)(kk) || (0, Ck.i)(kk))
    }

    function rG(kk, mk, Gk) {
      return () => {
        let Qk = [...mk.languageService.getSemanticDiagnostics(Gk), ...mk.languageService.getSyntacticDiagnostics(Gk)];
        return Qk = Qk.filter((kk => !(0, Lk.F)(kk.start) && !(0, Lk.F)(kk.length) && !VG.has(kk.code))), kk || (Qk = Qk.filter((kk => !zG.has(kk.code)))), Qk.map((kk => ({
          from: kk.start,
          to: kk.start + kk.length,
          message: "string" === typeof kk.messageText ? kk.messageText : kk.messageText.messageText,
          severity: AG.has(kk.code) ? "warning" : "error"
        })))
      }
    }

    function sG(kk) {
      return mk => {
        const Gk = document.createElement("div");
        Gk.className = "CodeEditorTooltip";
        let Qk = !1;
        return queueMicrotask((() => {
          Qk || (Hk.render((0, KG.jsx)(Mk.d, {
            text: kk
          }), Gk), mk.requestMeasure())
        })), {
          dom: Gk,
          destroy() {
            Qk = !0, queueMicrotask((() => {
              Hk.unmountComponentAtNode(Gk)
            }))
          }
        }
      }
    }

    function kQ(kk, mk, Gk) {
      return Qk => {
        var hk;
        if (!mk) return [];
        const ck = null === (hk = Qk.selection.RM[0]) || void 0 === hk ? void 0 : hk.head;
        if (void 0 === ck) return [];
        const xk = kk.languageService.getSignatureHelpItems(Gk, ck, {});
        if (!xk || !xk.items.length) return [];
        const Hk = xk.applicableSpan.start - xk.items[0].prefixDisplayParts.map((kk => kk.text)).join("").length,
          Jk = xk.applicableSpan.start,
          dk = Qk.doc.lineAt(ck),
          Zk = dk.from,
          jk = Math.min(dk.to, ck);
        let Mk, nk;
        return Hk < Zk ? (Mk = Zk, nk = jk) : (Mk = Hk, nk = Jk), [{
          pos: Mk,
          end: nk,
          above: !1,
          create: sG(NG(xk.items[0], xk.argumentIndex))
        }]
      }
    }

    function mQ(kk, mk) {
      return (Gk, Qk, hk) => {
        const ck = kk.languageService.getQuickInfoAtPosition(mk, Qk);
        if (!ck) return [];
        const xk = ck.textSpan.start,
          Hk = ck.textSpan.start + ck.textSpan.length;
        if (Qk < xk || Qk >= Hk) return [];
        if (ck.kind === Xk().ScriptElementKind.memberFunctionElement || ck.kind === Xk().ScriptElementKind.variableElement && "declare" === ck.kindModifiers) {
          const kk = ck.displayParts.findIndex((kk => "space" === kk.kind)); - 1 !== kk && (ck.displayParts = ck.displayParts.slice(kk));
          const mk = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Gk = ck.displayParts.findIndex((kk => "punctuation" === kk.kind && "(" === kk.text)); - 1 !== Gk && (mk.prefixDisplayParts = ck.displayParts.slice(0, Gk + 1), ck.displayParts = ck.displayParts.slice(Gk + 1));
          const Qk = ck.displayParts.findLastIndex((kk => "punctuation" === kk.kind && ")" === kk.text)); - 1 !== Qk && (mk.suffixDisplayParts = ck.displayParts.slice(Qk), ck.displayParts = ck.displayParts.slice(0, Qk));
          let hk = 0,
            Jk = [];
          for (const xk of ck.displayParts)
            if (bG.has(xk.text) ? hk++ : tG.has(xk.text) && hk--, "lineBreak" !== xk.kind) {
              if ("space" === xk.kind) {
                if (0 === Jk.length) continue;
                Jk.push({
                  kind: "space",
                  text: " "
                })
              } else Jk.push(xk);
              0 === hk && "," === xk.text && (mk.parameters.push({
                displayParts: Jk
              }), Jk = [])
            } return Jk.length > 0 && mk.parameters.push({
            displayParts: Jk
          }), mk.documentation = ck.documentation, [{
            pos: xk,
            end: Hk,
            above: !0,
            create: sG(NG(mk))
          }]
        }
        const Jk = [];
        for (const kk of ck.displayParts) Jk.push({
          str: kk.text,
          style: {
            color: BG.text
          }
        });
        if (ck.documentation) {
          Jk.push("\n\n");
          for (const kk of ck.documentation) Jk.push({
            str: kk.text,
            style: {
              color: BG.docs
            }
          })
        }
        return [{
          pos: xk,
          end: Hk,
          above: !0,
          create: sG(Jk)
        }]
      }
    }
    const GQ = {
      indentSize: 4,
      tabSize: 4,
      newLineCharacter: "\n",
      convertTabsToSpaces: !0,
      insertSpaceAfterCommaDelimiter: !0,
      insertSpaceAfterSemicolonInForStatements: !0,
      insertSpaceBeforeAndAfterBinaryOperators: !0,
      insertSpaceAfterKeywordsInControlFlowStatements: !0,
      insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
      insertSpaceBeforeFunctionParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
      insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
      insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
      insertSpaceAfterTypeAssertion: !1,
      placeOpenBraceOnNewLineForFunctions: !1,
      placeOpenBraceOnNewLineForControlBlocks: !1,
      semicolons: Xk().SemicolonPreference.Insert
    };
    const QQ = ck.k.define(),
      hQ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function cQ(kk) {
      let {
        isLobbyCode: mk,
        code: Gk,
        onChange: Hk,
        canEditCode: Mk,
        setTemporaryMessage: ek,
        onEscape: Lk,
        showTooltips: zk,
        lightMode: Ak,
        collabState: Fk,
        onRemoteDocChange: fk,
        files: rk,
        activePath: sk,
        pluginName: mm,
        pluginFile: Gm,
        pluginSource: Qm,
        setActiveDocReplacer: cm,
        showAiHints: Hm,
        canAiChangeCode: Jm = Mk,
        consoleStore: Zm
      } = kk;
      const [jm, Mm] = (0, xk.useState)(null), nm = null === Fk || void 0 === Fk ? void 0 : Fk.version, em = null === Fk || void 0 === Fk ? void 0 : Fk.clientID, Xm = (0, xk.useRef)({
        isLobbyCode: mk,
        files: rk,
        code: Gk,
        activePath: sk
      }), Um = (0, xk.useRef)(fk);
      Um.current = fk;
      const gm = (0, xk.useRef)(null),
        lm = (0, xk.useRef)(Fk);
      lm.current = Fk;
      const Cm = (0, xk.useRef)(null),
        om = (0, xk.useRef)(null),
        Rm = (0, xk.useRef)(null),
        Pm = (0, xk.useRef)(Lk);
      Pm.current = Lk;
      const Lm = (0, xk.useRef)(Gk);
      Lm.current = Gk;
      const im = (0, xk.useRef)(Qm);
      im.current = Qm;
      const [Im] = (0, DG.y)(DG.p), [Tm] = (0, DG.y)(DG.v), [um] = (0, DG.y)(DG.w), wm = function(kk, mk, Gk, Qk) {
        return Gk ? `/plugin-preview/${Gk}/${null!==Qk&&void 0!==Qk?Qk:"index.ts"}` : kk ? FG(null !== mk && void 0 !== mk ? mk : qk.h) : yG
      }(mk, sk, mm, Gm);
      (0, xk.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: kk,
            files: mk,
            code: Gk,
            activePath: Qk
          } = Xm.current, hk = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Xk().ModuleKind.ESNext,
            moduleResolution: Xk().ModuleResolutionKind.Bundler,
            target: Xk().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(pk.f).map((kk => [kk.specifier, [kk.typesVfsPath]])))
            }
          }, ck = new Map, xk = [];
          if (kk) {
            const kk = null !== mk && void 0 !== mk ? mk : {
              [qk.h]: Gk || "\n"
            };
            for (const [mk, Gk] of Object.entries(kk)) {
              const kk = FG(mk);
              ck.set(kk, Gk || "\n"), xk.push(kk)
            }
            const hk = FG(null !== Qk && void 0 !== Qk ? Qk : qk.h);
            ck.has(hk) ? ck.set(hk, Gk || "\n") : (ck.set(hk, Gk || "\n"), xk.push(hk)), ck.set("/node_modules/@bloxd/index.d.ts", Zk.default), xk.push("/node_modules/@bloxd/index.d.ts");
            for (const mk of Object.values(pk.f)) {
              ck.set(mk.typesVfsPath, mk.types), xk.push(mk.typesVfsPath);
              for (const [kk, Gk] of Object.entries(mk.files)) {
                const Qk = `/plugin-preview/${mk.name}/${kk}`;
                ck.set(Qk, Gk || "\n"), xk.push(Qk)
              }
            }
          } else ck.set(yG, Gk || "\n"), xk.push(yG);
          ck.set("/globals.d.ts", kk ? dk.d : Jk.c), ck.set("/lib.d.ts", jk.d), xk.push("/globals.d.ts", "/lib.d.ts");
          const Hk = nk.e(ck),
            Mk = nk.f(Hk, xk, Xk(), hk);
          Mm({
            zj: Mk,
            fsMap: ck
          })
        }()
      }), []), (0, xk.useEffect)((() => {
        var kk, Qk;
        if (!jm || !mk) return;
        const {
          zj: hk,
          fsMap: ck
        } = jm;
        if (function(kk, mk, Gk) {
            const Qk = new Set;
            for (const [hk, ck] of Object.entries(Gk)) {
              const Gk = FG(hk);
              Qk.add(Gk);
              const xk = ck || "\n";
              mk.get(Gk) !== xk && (mk.set(Gk, xk), aG(kk, Gk, xk))
            }
            for (const hk of [...mk.keys()]) "/globals.d.ts" === hk || "/lib.d.ts" === hk || hk.startsWith("/node_modules/") || hk.startsWith("/plugin-preview/") || Qk.has(hk) || (mk.delete(hk), kk.getSourceFile(hk) && kk.deleteFile(hk))
          }(hk, ck, null !== rk && void 0 !== rk ? rk : {
            [qk.h]: Gk || "\n"
          }), mm) return void aG(hk, wm, Qm || "\n");
        const xk = null !== (kk = null === (Qk = gm.current) || void 0 === Qk ? void 0 : Qk.state.doc.toString()) && void 0 !== kk ? kk : Gk;
        aG(hk, wm, xk || "\n")
      }), [rk, sk, jm, mm, Qm, wm, Gk, mk]), (0, xk.useEffect)((() => {
        if (!jm) return;
        const {
          zj: kk
        } = jm;
        aG(kk, wm, (mm ? Qm : Gk) || "\n")
      }), [Gk, mm, Qm, wm, jm]), (0, xk.useEffect)((() => () => {
        om.current && (om.current(), om.current = null)
      }), []), (0, xk.useEffect)((() => (cm(((kk, mk) => {
        if (mm) return !1;
        const Gk = gm.current,
          Qk = lm.current,
          hk = Qk ? (0, Ck.t)(Qk.docKey) : null;
        if (!Gk || !Qk || Cm.current !== Qk.clientID || kk !== hk) return !1;
        const ck = Gk.state.doc.toString();
        return ck !== mk && Gk.dispatch({
          changes: {
            from: 0,
            to: ck.length,
            insert: mk
          }
        }), !0
      })), () => {
        gm.current = null, Cm.current = null, cm(null)
      })), [cm, mm]);
      const Em = mk ? mm ? null : null !== sk && void 0 !== sk ? sk : qk.h : sm.c,
        Ym = xm(gm, Em);
      dm(gm, ek), (0, Pk.h)("FormatCode", (() => {
        if (!jm || !gm.current || mm) return;
        const {
          zj: kk,
          fsMap: Gk
        } = jm, Qk = kk.getSourceFile(wm).getFullText();
        let hk = 0;
        if (mk && rk)
          for (const [mk, Hk] of Object.entries(rk)) mk !== (null !== sk && void 0 !== sk ? sk : qk.h) && (hk += Hk.length);
        const ck = function(kk, mk, Gk, Qk, hk) {
          const ck = kk.languageService.getFormattingEditsForDocument(Qk, GQ);
          if (!ck.length) return ik.d.error("Code is already formatted.");
          ck.sort(((kk, mk) => mk.span.start - kk.span.start));
          let xk = kk.getSourceFile(Qk).getFullText();
          for (const Hk of ck) xk = xk.slice(0, Hk.span.start) + Hk.aJ + xk.slice(Hk.span.start + Hk.span.length);
          return xk !== (Gk ? (0, Rk.l)(xk, hk) : (0, Rk.i)(xk)) ? ik.d.error("Formatting the code will go beyond the character limit.") : ik.d.value(xk)
        }(kk, 0, mk, wm, hk);
        if (ck.isError()) return void ek({
          message: ck.asError().message,
          type: "warning"
        });
        const xk = ck.getValue();
        xk && (gm.current.dispatch({
          changes: {
            from: 0,
            to: Qk.length,
            insert: xk
          },
          selection: {
            anchor: xk.length
          }
        }), aG(kk, wm, xk), Hk(xk))
      }));
      const Om = (0, xk.useMemo)((() => {
        if (!jm) return [];
        const {
          zj: kk,
          fsMap: Gk
        } = jm;
        ! function(kk, mk, Gk, Qk) {
          if (kk.getSourceFile(Gk)) return;
          const hk = Qk || "\n";
          mk.set(Gk, hk), kk.createFile(Gk, hk)
        }(kk, Gk, wm, (mm ? im.current : Lm.current) || "\n");
        const xk = mk && fG(mm ? null !== Gm && void 0 !== Gm ? Gm : "index.ts" : sk),
          Hk = [(0, hk.d)({
            jsx: !1,
            typescript: xk
          }), ck.h.highest(ck.d.domEventHandlers({
            keydown: kk => (kk.stopPropagation(), !1)
          })), ck.h.lowest(ck.d.domEventHandlers({
            keydown: kk => "Escape" === kk.key && (Pm.current(), !0)
          })), (0, Qk.e)({
            override: [EG(kk, wm)],
            addToOptions: [YG]
          }), vk.h.fromClass(class {
            constructor(kk) {
              this.view = kk, this.timeout = null, this.scheduleParse()
            }
            update(kk) {
              (kk.docChanged || kk.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const kk = this.view.viewport.to;
                (0, Kk.gb)(this.view.state, kk) || (0, Kk.O)(this.view, kk, bk) || this.scheduleParse()
              }), tk))
            }
          }), ...km, ...hm, ck.d.lineWrapping, ck.o.define({
            create: kQ(kk, zk, wm),
            update(mk, Gk) {
              const Qk = Gk.effects.some((kk => kk.is(QQ)));
              return Gk.docChanged || Gk.selection || Qk ? (aG(kk, wm, Gk.state.doc.toString()), kQ(kk, zk, wm)(Gk.state)) : mk
            },
            provide: kk => ck.w.computeN([kk], (mk => mk.field(kk)))
          }), (0, ck.v)(mQ(kk, wm)), (0, gk.i)(rG(mk, kk, wm)), ck.r.fromClass(class {
            constructor(kk) {
              this.view = kk, this.searchPanel = null
            }
            update(kk) {
              const mk = kk.view.dom.querySelector(".cm-search");
              if (mk !== this.searchPanel) {
                if (this.searchPanel = mk, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (kk => {
                  "Escape" === kk.key && (0, Uk.c)(this.view), kk.stopPropagation()
                }))
              }
            }
          })];
        var Jk;
        mk && !mm && um && Hk.push((Jk = {
          source: wk.d,
          now: Date.now,
          translate: pm,
          plainWords: qm
        }, [Sm.init((() => Dm(Jk))), am(Jk), Km(Jk)])), Hm && !mm && Hk.push(hG(mk ? null !== sk && void 0 !== sk ? sk : qk.h : sm.c, Jm)), Zm && !mm && Hk.push(uG(mk ? null !== sk && void 0 !== sk ? sk : qk.h : sm.c, {
          errors: Im,
          logs: Tm
        }, Zm));
        const dk = lm.current;
        if (dk && !mm) {
          Hk.push(... function(kk, mk, Gk, Qk, hk) {
            let ck = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const xk = (0, Ck.t)(Gk),
              Hk = vk.h.fromClass(class {
                constructor(kk) {
                  this.view = kk, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = Dk.l.subscribe("codeCollab", (kk => {
                    kk.docKey === xk && kk.type === Ck.e.Updates && (kk.updates ? this.applyUpdates(kk.updates) : this.pull())
                  })), this.runToken = Dk.l.subscribe("codeCollabRun", (kk => {
                    kk.docKey === xk && (this.queuedRuns.push({
                      runId: kk.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, Ik.g)(this.view.state).length > 0) return;
                  const kk = Date.now() - wk.c / 2;
                  for (const {
                      runId: mk,
                      queuedAt: Gk
                    }
                    of this.queuedRuns) Gk >= kk && Sk.gameBridge.send("sendCodeCollab", {
                    Am: Ck.c.Run,
                    ym: xk,
                    Fm: mk
                  });
                  this.queuedRuns = []
                }
                applyUpdates(kk) {
                  const mk = JSON.parse(kk).map((kk => ({
                    clientID: kk.clientID,
                    changes: Tk.ChangeSet.fromJSON(kk.changes)
                  })));
                  mk.length > 0 && (this.view.dispatch((0, Ik.e)(this.view.state, mk)), hk && hk(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(kk) {
                  ck && (kk.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const kk = (0, Ik.g)(this.view.state);
                  if (this.pushing || !kk.length) return;
                  const mk = Date.now() - this.lastPushTime;
                  if (mk < Ok) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ok - mk)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Ek);
                  const Gk = (0, Ik.d)(this.view.state),
                    hk = kk.map((kk => ({
                      clientID: kk.clientID,
                      changes: kk.changes.toJSON()
                    }))),
                    ck = JSON.stringify(hk);
                  ck.length <= Ck.f ? Sk.gameBridge.send("sendCodeCollab", {
                    Am: Ck.c.Push,
                    ym: xk,
                    Fm: Gk,
                    sm: ck
                  }) : (0, ak.postJsonWithMetricsCookiesAndJsonResponse)(`${Qk.gsUrl}/code/collab-push`, uk.j["collab-push"].toBuffer({
                    gameNameWithVariation: Qk.gameNameWithVariation,
                    lobbyName: Qk.lobbyName,
                    docKey: xk,
                    version: Gk,
                    updates: ck
                  }), {
                    retries: 0
                  }).catch((kk => {
                    console.error("[CodeCollab] HTTP push failed", kk)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const kk = (0, Ik.d)(this.view.state);
                  (0, ak.postJsonWithMetricsCookiesAndJsonResponse)(`${Qk.gsUrl}/code/collab-pull`, uk.j["collab-pull"].toBuffer({
                    gameNameWithVariation: Qk.gameNameWithVariation,
                    lobbyName: Qk.lobbyName,
                    docKey: xk,
                    fromVersion: kk
                  }), {
                    retries: 1
                  }).then((kk => {
                    this.destroyed || (kk.fullDoc ? Dk.l.Ij("codeCollabRejoin", {
                      docKey: xk,
                      doc: kk.fullDoc,
                      version: kk.version
                    }) : this.applyUpdates(kk.updates))
                  })).catch((kk => {
                    console.error("[CodeCollab] Pull failed", kk)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const kk = Date.now();
                  if (kk - this.lastCursorSent < Yk) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Yk)));
                  this.lastCursorSent = kk;
                  const mk = this.view.state.selection.main;
                  Sk.gameBridge.send("sendCodeCollab", {
                    Am: Ck.c.Cursor,
                    ym: xk,
                    QG: mk.anchor,
                    hG: mk.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Dk.l.unsubscribe(this.subToken), Dk.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Ik.c)({
              startVersion: kk,
              clientID: mk
            }), Hk]
          }(nm, em, dk.docKey, dk.httpConfig, (kk => {
            var mk;
            null === (mk = Um.current) || void 0 === mk || mk.call(Um, kk)
          }), Mk));
          const kk = function(kk, mk) {
            const Gk = (0, Ck.t)(kk);
            return {
              extensions: [yk],
              connect(kk) {
                if (mk) {
                  const Gk = mk.map((kk => Nk.of({
                    playerId: kk.playerId,
                    playerName: kk.playerName,
                    colour: kk.colour,
                    anchor: kk.anchor,
                    head: kk.head,
                    lastMoved: Date.now()
                  })));
                  Gk.length > 0 && kk.dispatch({
                    effects: Gk
                  })
                }
                const Qk = Dk.l.subscribe("codeCollab", (mk => {
                    if (mk.docKey === Gk)
                      if (mk.type === Ck.e.RemoteCursor) kk.dispatch({
                        effects: Nk.of({
                          playerId: mk.playerId,
                          playerName: mk.playerName,
                          colour: mk.colour,
                          anchor: mk.anchor,
                          head: mk.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (mk.type === Ck.e.Presence) {
                      const Gk = JSON.parse(mk.peers),
                        Qk = new Set(Gk.map((kk => kk.playerId))),
                        hk = kk.state.field(yk),
                        ck = [];
                      for (const [kk] of hk.cursors) Qk.has(kk) || ck.push(Wk.of(kk));
                      ck.length > 0 && kk.dispatch({
                        effects: ck
                      })
                    }
                  })),
                  hk = setInterval((() => {
                    kk.dom.isConnected ? kk.dispatch({
                      effects: Vk.of(Date.now())
                    }) : clearInterval(hk)
                  }), Bk);
                return () => {
                  Dk.l.unsubscribe(Qk), clearInterval(hk)
                }
              }
            }
          }(dk.docKey, dk.existingCursors);
          Hk.push(...kk.extensions), Rm.current = kk.connect
        } else Rm.current = null;
        return Hk
      }), [mk, jm, zk, nm, em, wm, sk, mm, Gm, Mk, Hm, Jm, Im, Tm, um, Zm]);
      if (!jm || !Fk && !mm) return (0, KG.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, KG.jsx)(lk.b, {})
      });
      const bm = mm ? `plugin-${mm}-${null!==Gm&&void 0!==Gm?Gm:"index.ts"}` : Fk ? `collab-${Fk.clientID}` : `local-${mk}`;
      return (0, KG.jsx)(ck.t, {
        value: mm ? null !== Qm && void 0 !== Qm ? Qm : "" : Gk,
        onChange: Hk,
        extensions: Om,
        className: "CodeEditorContent",
        theme: Ak ? rm : "dark",
        editable: Mk && !mm,
        basicSetup: hQ,
        onCreateEditor: kk => {
          var mk;
          gm.current = kk, Cm.current = null !== (mk = null === Fk || void 0 === Fk ? void 0 : Fk.clientID) && void 0 !== mk ? mk : null, Ym(kk), om.current && om.current(), Rm.current && (om.current = Rm.current(kk))
        }
      }, bm)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);