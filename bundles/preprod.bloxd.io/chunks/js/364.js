export const id = 364;
export const ids = [364];
export const modules = {
  55069: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Oa
    });
    var am = Qm(55078),
      Xm = Qm(55119),
      Om = Qm(55123),
      nm = Qm(54),
      gm = Qm(63),
      Ym = Qm(55142),
      cm = Qm(55150),
      Km = Qm(8491),
      ym = Qm(55154),
      em = Qm(2653),
      Fm = Qm(55161),
      bm = Qm(55175),
      Vm = Qm.n(bm),
      Dm = Qm(55132),
      um = Qm(55139),
      Pm = Qm(1949),
      tm = Qm(42927),
      Jm = Qm(729),
      Am = Qm(5061),
      Zm = Qm(42073),
      km = Qm(1920),
      om = Qm(1557),
      Sm = Qm(447),
      Tm = Qm(1497),
      rm = Qm(55222),
      dm = Qm(55085),
      sm = Qm(55090),
      Gm = Qm(2695),
      fm = Qm(4226),
      hm = Qm(23),
      Um = Qm(1397),
      Nm = Qm(43e3);
    const wm = 1e4,
      Im = 250,
      Em = 250;
    var Bm = Qm(55103);
    const pm = 50,
      lm = 100;
    const Mm = 2e3,
      im = dm.J.define(),
      Wm = dm.J.define(),
      jm = dm.J.define();
    class qm extends sm.p {
      constructor(mm, xm, Qm) {
        super(), this.colour = mm, this.playerName = xm, this.showName = Qm
      }
      toDOM() {
        const mm = document.createElement("span");
        mm.className = "cm-remote-cursor-wrapper", mm.style.borderLeftColor = this.colour;
        const xm = document.createElement("span");
        if (xm.className = "cm-remote-cursor", xm.style.borderLeftColor = this.colour, mm.appendChild(xm), this.showName) {
          const xm = document.createElement("span");
          xm.className = "cm-remote-cursor-name", xm.style.backgroundColor = this.colour, xm.textContent = this.playerName, mm.appendChild(xm)
        }
        return mm
      }
      eq(mm) {
        return this.colour === mm.colour && this.playerName === mm.playerName && this.showName === mm.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function zm(mm, xm) {
      const Qm = [],
        am = [];
      for (const [, nm] of mm) {
        const mm = xm - nm.lastMoved < Mm;
        if (Qm.push({
            pos: nm.head,
            decoration: sm.c.widget({
              widget: new qm(nm.colour, nm.playerName, mm),
              side: 1
            })
          }), nm.anchor !== nm.head) {
          const mm = Math.min(nm.anchor, nm.head),
            xm = Math.max(nm.anchor, nm.head);
          am.push({
            from: mm,
            to: xm,
            decoration: sm.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${nm.colour}33`
              }
            })
          })
        }
      }
      const Xm = new dm.B,
        Om = [];
      for (const nm of Qm) Om.push({
        bias: 1,
        deco: nm.decoration,
        from: nm.pos,
        to: nm.pos
      });
      for (const nm of am) Om.push({
        bias: 0,
        deco: nm.decoration,
        from: nm.from,
        to: nm.to
      });
      Om.sort(((mm, xm) => mm.from - xm.from || mm.deco.startSide - xm.deco.startSide || mm.bias - xm.bias));
      for (const nm of Om) Xm.add(nm.from, nm.to, nm.deco);
      return Xm.finish()
    }
    const Lm = dm.K.define({
      create: () => ({
        cursors: new Map,
        hx: sm.c.none
      }),
      update(mm, xm) {
        let Qm = mm.cursors,
          am = !1;
        if (xm.docChanged) {
          const mm = new Map;
          for (const [am, Xm] of Qm) mm.set(am, {
            ...Xm,
            anchor: xm.changes.mapPos(Xm.anchor, 1),
            head: xm.changes.mapPos(Xm.head, 1)
          });
          Qm = mm, am = !0
        }
        for (const Xm of xm.effects)
          if (Xm.is(im)) {
            if (!Number.isInteger(Xm.value.anchor) || !Number.isInteger(Xm.value.head)) {
              console.warn(`Code Editor: ignored player ${Xm.value.playerId}'s cursor at ${Xm.value.anchor}-${Xm.value.head}`);
              continue
            }
            const Om = xm.state.doc.length,
              nm = {
                ...Xm.value,
                anchor: Math.min(Xm.value.anchor, Om),
                head: Math.min(Xm.value.head, Om)
              };
            Qm === mm.cursors && (Qm = new Map(Qm)), Qm.set(nm.playerId, nm), am = !0
          } else Xm.is(Wm) ? Qm.has(Xm.value) && (Qm === mm.cursors && (Qm = new Map(Qm)), Qm.delete(Xm.value), am = !0) : Xm.is(jm) && (am = !0);
        return am ? {
          cursors: Qm,
          hx: zm(Qm, Date.now())
        } : mm
      },
      provide: mm => sm.g.hx.from(mm, (mm => mm.hx))
    });
    const Cm = dm.J.define(),
      Rm = sm.c.mark({
        class: "CodeInsertFlash"
      }),
      Hm = dm.K.define({
        create: () => sm.c.none,
        update(mm, xm) {
          let Qm = mm.map(xm.changes);
          for (const am of xm.effects) am.is(Cm) && (Qm = am.value ? sm.c.set(Rm.range(am.value.from, am.value.to)) : sm.c.none);
          return Qm
        },
        provide: mm => sm.g.hx.from(mm)
      }),
      mx = dm.K.define({
        create: () => !1,
        update: (mm, xm) => mm || void 0 !== xm.annotation(dm.O.userEvent) && !xm.annotation(dm.O.remote)
      }),
      xx = [Hm, mx];

    function Qx(mm) {
      return mm.field(mx)
    }
    const ax = dm.J.define(),
      Xx = ["CodeLineFlash", "CodeLineFlashAgain"].map((mm => sm.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${mm} 1500ms ease-out`
        }
      }))),
      Ox = [dm.K.define({
        create: () => sm.c.none,
        update(mm, xm) {
          let Qm = mm.map(xm.changes);
          for (const am of xm.effects)
            if (am.is(ax)) {
              const mm = Xx[Qm.iter().value === Xx[0] ? 1 : 0];
              Qm = null === am.value ? sm.c.none : sm.c.set(mm.range(am.value))
            } return Qm
        },
        provide: mm => sm.g.hx.from(mm)
      }), sm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.timer = void 0
        }
        update(mm) {
          mm.transactions.some((mm => mm.effects.some((mm => mm.is(ax) && null !== mm.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: ax.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      nx = 3e4;

    function gx(mm, xm) {
      const Qm = (0, nm.useRef)(null);
      (0, nm.useEffect)((() => {
        var mm;
        (null === (mm = Qm.current) || void 0 === mm ? void 0 : mm.path) !== xm && (Qm.current = null)
      }), [xm]);
      const am = mm => {
        var am;
        const Xm = Qm.current;
        if (null === mm || void 0 === mm || !mm.dom.isConnected || !Xm || Xm.path !== xm) return;
        Qm.current = null;
        const {
          RK: nm
        } = Xm;
        if (nm && null !== nm.text && performance.now() - nm.at < nx) {
          const xm = function(mm, xm) {
            if (mm === xm) return null;
            const Qm = Math.min(mm.length, xm.length);
            let am = 0;
            for (; am < Qm && mm[am] === xm[am];) am++;
            let Xm = 0;
            for (; Xm < Qm - am && mm[mm.length - 1 - Xm] === xm[xm.length - 1 - Xm];) Xm++;
            return {
              from: am,
              to: mm.length - Xm,
              insert: xm.slice(am, xm.length - Xm)
            }
          }(mm.state.doc.toString(), nm.text);
          null !== xm && mm.dispatch({
            changes: xm,
            userEvent: nm.placed ? "input" : void 0
          })
        }
        const {
          doc: gm
        } = mm.state, Ym = gm.line(Math.min(Math.max(Xm.line, 1), gm.lines)), cm = Ym.from + Math.min(null !== (am = Xm.column) && void 0 !== am ? am : 0, Ym.length), Km = [Om.b.scrollIntoView(cm, {
          y: "center"
        }), ...nm ? [] : [ax.of(Ym.from)]];
        mm.dispatch({
          selection: {
            anchor: cm
          },
          effects: Km,
          userEvent: null !== nm && void 0 !== nm && nm.placed ? "select" : void 0
        }), !1 !== (null === nm || void 0 === nm ? void 0 : nm.focused) && mm.focus()
      };
      return (0, km.d)("CodeEditorGoToLine", (xm => {
        Qm.current = xm, am(mm.current)
      })), (0, km.d)("CodeEditorKeepEdits", (() => {
        const am = mm.current;
        if (null === am || !am.dom.isConnected || null === xm) return;
        const {
          doc: Xm,
          selection: Om
        } = am.state, {
          head: nm
        } = Om.main, gm = Xm.lineAt(nm), Ym = {
          text: (0, rm.n)(am.state).length > 0 ? Xm.toString() : null,
          at: performance.now(),
          focused: am.hasFocus,
          placed: Qx(am.state)
        };
        Qm.current = {
          path: xm,
          line: gm.number,
          column: nm - gm.from,
          RK: Ym
        }
      })), mm => {
        var Xm;
        const Om = Qm.current;
        !1 === (null === Om || void 0 === Om || null === (Xm = Om.RK) || void 0 === Xm ? void 0 : Xm.focused) && Om.path === xm || mm.focus(), am(mm)
      }
    }
    var Yx = Qm(5129),
      vx = Qm(1469);

    function cx(mm, xm) {
      const {
        t: Qm
      } = (0, vx.A)();
      (0, km.d)("CodeEditorInsertText", (am => {
        let {
          text: Xm,
          focus: Om
        } = am;
        const nm = mm.current,
          gm = null !== nm && void 0 !== nm && nm.dom.isConnected ? function(mm, xm) {
            if (!Qx(mm)) return null;
            const {
              from: Qm,
              to: am
            } = mm.selection.main, Xm = Qm + xm.length;
            return {
              changes: {
                from: Qm,
                to: am,
                insert: xm
              },
              selection: {
                anchor: Xm
              },
              effects: [sm.g.scrollIntoView(Xm, {
                y: "center"
              }), Cm.of({
                from: Qm,
                to: Xm
              })],
              userEvent: "input"
            }
          }(nm.state, Xm) : null;
        null !== nm && null !== gm ? (nm.dispatch(gm), Om && nm.focus(), setTimeout((() => {
          nm.dom.isConnected && nm.dispatch({
            effects: Cm.of(null)
          })
        }), 1500)) : (0, Yx.i)(Xm).then((() => {
          xm({
            message: Qm("codeEditorWorld:pickCopied", {
              coords: Xm
            }),
            type: "success"
          })
        }), (mm => {
          console.error("Pick could not copy the coordinates", mm), xm({
            message: Qm("codeEditorWorld:pickPlaceCursor", {
              coords: Xm
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Kx = Qm(42998);

    function yx(mm, xm) {
      var Qm;
      if ("ExportDeclaration" === mm.name) {
        var am;
        const Qm = null !== (am = mm.getChild("FunctionDeclaration")) && void 0 !== am ? am : mm.getChild("VariableDeclaration");
        return Qm ? yx(Qm, xm) : []
      }
      if ("FunctionDeclaration" === mm.name || "VariableDeclaration" === mm.name) return mm.getChildren("VariableDefinition");
      const Xm = "ExpressionStatement" === mm.name ? null === (Qm = mm.getChild("AssignmentExpression")) || void 0 === Qm ? void 0 : Qm.firstChild : null;
      return "VariableName" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) ? [Xm] : "MemberExpression" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) && "globalThis." === xm(Xm.from, Xm.from + 11) && Xm.lastChild ? [Xm.lastChild] : []
    }
    var ex = Qm(42906);
    const Fx = 3e3;

    function bx(mm) {
      return mm >= 10 ? 5 * Math.round(mm / 5) : Math.max(1, Math.round(mm))
    }

    function Vx(mm) {
      return mm < 10 ? Math.round(10 * mm) / 10 : mm < 1e3 ? Math.round(mm) : 100 * Math.round(mm / 100)
    }

    function Dx(mm) {
      const xm = Math.floor(mm / 1e3);
      return xm < 60 ? {
        unit: "s",
        count: xm
      } : {
        unit: "min",
        count: Math.floor(xm / 60)
      }
    }
    var ux = Qm(10194),
      Px = Qm(1501);

    function tx(mm, xm) {
      return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), mm, xm)
    }

    function Jx() {
      return Px.g.get().getCurrentLanguageCode() === Px.d.ENGLISH ? ux.n : new Map
    }

    function Ax(mm, xm) {
      let {
        agoMs: Qm
      } = mm;
      if (null === Qm || Qm < 1e3) return xm("codeEditorWhatRan:justNow");
      const {
        unit: am,
        count: Xm
      } = Dx(Qm);
      return xm("s" === am ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Xm)
      })
    }

    function Zx(mm, xm) {
      let {
        errors: Qm
      } = mm;
      return 1 === Qm ? xm("codeEditorConsole:activityErrorsOne") : xm("codeEditorConsole:activityErrors", {
        count: String(Qm)
      })
    }

    function kx(mm, xm) {
      let {
        ms: Qm
      } = mm;
      const am = Vx(Qm);
      return am < 1e3 ? xm("codeEditorWhatRan:msTotal", {
        ms: String(am)
      }) : xm("codeEditorWhatRan:secondsTotal", {
        seconds: (am / 1e3).toFixed(1)
      })
    }

    function ox(mm, xm) {
      let Qm;
      return "waiting" === mm.state ? xm("codeEditorWhatRan:notYet") : (Qm = "running" === mm.state ? xm("codeEditorWhatRan:running", {
        count: String(bx(mm.perSecond))
      }) : 1 === mm.runs ? xm("codeEditorWhatRan:ranOnce", {
        ago: Ax(mm, xm)
      }) : xm("codeEditorWhatRan:ranTimes", {
        count: String(mm.runs),
        ago: Ax(mm, xm)
      }), Qm = xm("codeEditorWhatRan:withTotal", {
        label: Qm,
        total: kx(mm, xm)
      }), mm.errors > 0 ? xm("codeEditorWhatRan:withErrors", {
        label: Qm,
        errors: Zx(mm, xm)
      }) : Qm)
    }

    function Sx(mm, xm, Qm) {
      const am = Qm.get(mm);
      return void 0 === am ? xm("codeEditorWhatRan:waitsForUnknown") : xm("codeEditorWhatRan:waitsFor", {
        when: am
      })
    }
    const Tx = 1e3,
      rx = 3e3,
      dx = dm.J.define(),
      sx = dm.K.define({
        create: () => null,
        update(mm, xm) {
          for (const Qm of xm.effects) Qm.is(dx) && (mm = Qm.value);
          return mm
        }
      });

    function Gx(mm) {
      var xm;
      return JSON.stringify(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
        let {
          callback: xm,
          state: Qm,
          runs: am,
          errors: Xm,
          ms: Om,
          fresh: nm,
          perSecond: gm,
          agoMs: Ym
        } = mm;
        return [xm, Qm, am, Xm, Vx(Om), nm, bx(gm), null === Ym ? null : Dx(Ym)]
      }))) && void 0 !== xm ? xm : null)
    }

    function fx(mm) {
      var xm;
      let {
        source: Qm,
        now: am
      } = mm;
      const {
        activity: Xm,
        runs: Om
      } = Qm.getState();
      return null === Xm || "notStarted" === (null === (xm = (0, Kx.h)(Om)) || void 0 === xm ? void 0 : xm.verdict) ? null : function(mm, xm) {
        const Qm = Math.max(1, mm.windowMs / 1e3);
        return mm.callbacks.filter((mm => {
          let {
            callback: xm
          } = mm;
          return xm !== ex.h
        })).map((mm => {
          let {
            callback: am,
            runs: Xm,
            recentRuns: Om,
            errors: nm,
            ms: gm,
            lastRanAt: Ym
          } = mm;
          const cm = null === Ym ? null : Math.max(0, xm - Ym),
            Km = Om / Qm;
          let ym = "waiting";
          return null !== cm && (ym = Km > 1 ? "running" : "ran"), {
            callback: am,
            state: ym,
            runs: Xm,
            errors: nm,
            ms: gm,
            fresh: null !== cm && cm <= Fx,
            perSecond: Km,
            agoMs: cm
          }
        }))
      }(Xm, am())
    }

    function hx(mm) {
      return sm.l.fromClass(class {
        constructor(xm) {
          this.view = xm, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gx(xm.state.field(sx)), this.unsubscribe = mm.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), Tx)
        }
        refresh() {
          let xm = fx(mm);
          const Qm = this.view.state.field(sx);
          null === xm && null !== Qm ? (this.clearedAt ??= mm.now(), mm.now() - this.clearedAt < rx && (xm = Qm)) : this.clearedAt = null;
          const am = Gx(xm);
          am !== this.shown && (this.shown = am, this.view.dispatch({
            effects: dx.of(xm)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class Ux extends sm.p {
      constructor(mm, xm) {
        super(), this.text = mm, this.className = xm
      }
      eq(mm) {
        return mm.text === this.text && mm.className === this.className
      }
      toDOM() {
        const mm = document.createElement("span");
        return mm.className = this.className, mm.textContent = this.text, mm
      }
    }
    class Nx extends sm.p {
      constructor(mm, xm) {
        super(), this.title = mm, this.text = xm
      }
      eq(mm) {
        return mm.title === this.title && mm.text === this.text
      }
      toDOM() {
        const mm = document.createElement("div");
        mm.className = "WhatRanWaitingBox";
        const xm = document.createElement("strong");
        return xm.textContent = this.title, mm.append(xm, ` ${this.text}`), mm
      }
    }

    function wx(mm) {
      let {
        state: xm,
        fresh: Qm,
        errors: am
      } = mm;
      return `WhatRan-${xm}${Qm?" WhatRanFresh":""}${am>0?" WhatRanErrors":""}`
    }

    function Ix(mm, xm) {
      let {
        translate: Qm,
        plainWords: am
      } = xm;
      const Xm = mm.field(sx);
      if (null === Xm) return sm.c.none;
      const Om = new Map(Xm.map((mm => [mm.callback, mm]))),
        nm = (xm, Qm) => mm.sliceDoc(xm, Qm),
        gm = am(),
        Ym = [];
      for (const {
          callback: cm,
          from: Km,
          to: ym
        }
        of
        function(mm, xm, Qm) {
          const am = new Map;
          for (let Xm = mm.topNode.firstChild; null !== Xm; Xm = Xm.nextSibling)
            for (const mm of yx(Xm, xm)) {
              const Om = xm(mm.from, mm.to);
              Qm.has(Om) && (am.delete(Om), am.set(Om, {
                callback: Om,
                from: Xm.from,
                to: Xm.to
              }))
            }
          return [...am.values()]
        }((0, Bm.gb)(mm), nm, new Set(Om.keys()))) {
        const xm = Om.get(cm),
          am = wx(xm),
          Xm = sm.c.line({
            class: `WhatRanLine ${am}`
          }),
          nm = mm.doc.lineAt(Km),
          em = mm.doc.lineAt(ym);
        for (let Qm = nm.number; Qm <= em.number; Qm++) Ym.push(Xm.range(mm.doc.line(Qm).from));
        const Fm = new Ux(ox(xm, Qm), `WhatRanLabel ${am}`);
        if (Ym.push(sm.c.widget({
            widget: Fm,
            side: 1
          }).range(nm.to)), "waiting" === xm.state) {
          const mm = new Nx(Qm("codeEditorWhatRan:waitingTitle"), Sx(cm, Qm, gm));
          Ym.push(sm.c.widget({
            widget: mm,
            block: !0,
            side: 2
          }).range(nm.to))
        }
      }
      return sm.c.set(Ym, !0)
    }

    function Ex(mm) {
      return dm.K.define({
        create: xm => Ix(xm, mm),
        update: (xm, Qm) => Qm.state.field(sx) !== Qm.startState.field(sx, !1) || Qm.docChanged || (0, Bm.gb)(Qm.state) !== (0, Bm.gb)(Qm.startState) ? Ix(Qm.state, mm) : xm,
        provide: mm => sm.g.hx.from(mm)
      })
    }
    var Bx = Qm(55115);
    const px = "#e45649",
      lx = "#383a42",
      Mx = "#696c77",
      ix = "#986801",
      Wx = "#e5e5e6",
      jx = "#fafafa",
      qx = "#eaeaeb",
      zx = "#526fff",
      Lx = sm.g.theme({
        "&": {
          color: lx,
          backgroundColor: jx
        },
        ".cm-content": {
          caretColor: zx
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: zx
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: lx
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
          backgroundColor: jx,
          color: Mx,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Wx
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: qx
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: qx,
          borderBottomColor: qx
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Wx,
            color: lx
          }
        }
      }, {
        dark: !1
      }),
      Cx = Bm.d.define([{
        tag: Bx.k.keyword,
        color: "#a626a4"
      }, {
        tag: [Bx.k.name, Bx.k.deleted, Bx.k.character, Bx.k.propertyName, Bx.k.macroName],
        color: px
      }, {
        tag: [Bx.k.function(Bx.k.variableName), Bx.k.labelName],
        color: "#4078f2"
      }, {
        tag: [Bx.k.color, Bx.k.constant(Bx.k.name), Bx.k.standard(Bx.k.name)],
        color: ix
      }, {
        tag: [Bx.k.definition(Bx.k.name), Bx.k.separator],
        color: lx
      }, {
        tag: [Bx.k.typeName, Bx.k.className, Bx.k.number, Bx.k.changed, Bx.k.annotation, Bx.k.modifier, Bx.k.self, Bx.k.namespace],
        color: "#c18401"
      }, {
        tag: [Bx.k.operator, Bx.k.operatorKeyword, Bx.k.url, Bx.k.escape, Bx.k.regexp, Bx.k.link, Bx.k.special(Bx.k.string)],
        color: "#0184bc"
      }, {
        tag: [Bx.k.meta, Bx.k.comment],
        color: Mx
      }, {
        tag: Bx.k.strong,
        fontWeight: "bold"
      }, {
        tag: Bx.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Bx.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Bx.k.link,
        color: Mx,
        textDecoration: "underline"
      }, {
        tag: Bx.k.heading,
        fontWeight: "bold",
        color: px
      }, {
        tag: [Bx.k.atom, Bx.k.bool, Bx.k.special(Bx.k.variableName)],
        color: ix
      }, {
        tag: [Bx.k.processingInstruction, Bx.k.string, Bx.k.inserted],
        color: "#50a14f"
      }, {
        tag: Bx.k.invalid,
        color: "#000000"
      }]),
      Rx = [Lx, (0, Bm.cb)(Cx)];
    var Hx = Qm(43019),
      mQ = Qm(55226);
    const xQ = Om.h.define(),
      QQ = Om.l.define({
        create: () => !1,
        update(mm, xm) {
          for (const Qm of xm.effects) Qm.is(xQ) && (mm = Qm.value);
          return mm
        }
      }),
      aQ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function XQ(mm, xm) {
      return [QQ, Om.o.fromClass(class {
        constructor(mm) {
          this.view = mm, this.onDown = mm => {
            const xm = mm.target instanceof Element && null !== mm.target.closest(".cm-tooltip");
            0 !== mm.button || xm || this.view.state.field(QQ) || this.view.dispatch({
              effects: xQ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(QQ) && this.view.dispatch({
              effects: xQ.of(!1)
            })
          }, mm.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Om.w.compute(["selection", QQ], (Qm => function(mm, xm, Qm) {
        const am = mm.selection.main;
        return am.empty || mm.field(QQ) || mm.sliceDoc(am.from, am.to).trim().length < 2 ? null : {
          pos: am.from,
          above: !0,
          create: mm => {
            const am = document.createElement("div");
            am.className = "CodeSelectionActions", am.setAttribute("role", "toolbar"), am.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Xm,
                label: Om
              }
              of aQ) {
              if (!Qm && "explain" !== Xm) continue;
              const nm = document.createElement("button");
              nm.type = "button", nm.textContent = Om, "change" !== Xm && (nm.title = mQ.d, nm.dataset.asksAi = "true"), nm.addEventListener("mousedown", (mm => {
                mm.preventDefault()
              })), nm.addEventListener("click", (() => {
                const Qm = mm.state.selection.main;
                if (Qm.empty) return;
                const am = {
                  action: Xm,
                  path: xm,
                  fromLine: mm.state.doc.lineAt(Qm.from).number,
                  toLine: mm.state.doc.lineAt(Qm.to > Qm.from && mm.state.doc.lineAt(Qm.to).from === Qm.to ? Qm.to - 1 : Qm.to).number,
                  text: mm.state.sliceDoc(Qm.from, Qm.to)
                };
                hm.k.LK("WorldCodeAiSelection", am), mm.dispatch({
                  selection: {
                    anchor: Qm.to
                  }
                })
              })), am.appendChild(nm)
            }
            return {
              dom: am
            }
          }
        }
      }(Qm, mm, xm)))]
    }
    var OQ = Qm(42996);
    const nQ = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      gQ = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function YQ(mm, xm) {
      const Qm = mm[xm];
      let am = "",
        Xm = !1,
        Om = xm + 1;
      for (; Om < mm.length && mm[Om] !== Qm && ("`" === Qm || "\n" !== mm[Om]);)
        if ("\\" !== mm[Om]) "`" === Qm && "$" === mm[Om] && "{" === mm[Om + 1] && (Xm = !0), Xm || (am += mm[Om]), Om++;
        else {
          var nm;
          const xm = null !== (nm = mm[Om + 1]) && void 0 !== nm ? nm : "";
          var gm;
          Xm || (am += null !== (gm = gQ[xm]) && void 0 !== gm ? gm : xm), Om += 2
        } return {
        end: Om + 1,
        text: am,
        dynamic: Xm
      }
    }

    function vQ(mm) {
      const xm = [],
        Qm = new Map,
        am = [];
      let Xm = 1,
        Om = 0;
      for (; Om < mm.length;) {
        const gm = mm[Om];
        if ("\n" === gm) Xm++, Om++;
        else if ("/" === gm && "/" === mm[Om + 1]) Om = mm.indexOf("\n", Om), Om = -1 === Om ? mm.length : Om;
        else if ("/" === gm && "*" === mm[Om + 1]) {
          const xm = mm.indexOf("*/", Om + 2),
            Qm = -1 === xm ? mm.length : xm + 2;
          Xm += mm.slice(Om, Qm).split("\n").length - 1, Om = Qm
        } else if ("'" === gm || '"' === gm || "`" === gm) {
          const {
            end: xm
          } = YQ(mm, Om);
          Xm += mm.slice(Om, xm).split("\n").length - 1, Om = xm
        } else if ("{" === gm) am.push(Om++);
        else if ("}" === gm) {
          const mm = am.pop();
          void 0 !== mm && Qm.set(mm, Om), Om++
        } else {
          var nm;
          nQ.lastIndex = Om;
          if (!(/[\w$.]/.test(null !== (nm = mm[Om - 1]) && void 0 !== nm ? nm : "") ? null : nQ.exec(mm))) {
            Om++;
            continue
          }
          const Qm = nQ.lastIndex,
            am = mm[Qm],
            gm = "'" === am || '"' === am || "`" === am ? YQ(mm, Qm).text : "";
          xm.push({
            pos: Om,
            line: Xm,
            literal: "" === gm ? null : gm
          }), Om = Qm
        }
      }
      return {
        code: mm,
        logCalls: xm,
        closingBrace: Qm
      }
    }

    function cQ(mm, xm) {
      const Qm = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${am=xm,am.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var am;
      const Xm = [...mm.matchAll(Qm)];
      if (1 !== Xm.length) return;
      const {
        index: Om
      } = Xm[0];
      return {
        line: mm.slice(0, Om).split("\n").length,
        index: Om,
        end: Om + Xm[0][0].length
      }
    }

    function KQ(mm, xm) {
      var Qm;
      return null === (Qm = cQ(mm, xm)) || void 0 === Qm ? void 0 : Qm.line
    }

    function yQ(mm, xm) {
      const Qm = cQ(mm.code, xm);
      if (!Qm) return;
      const am = mm.code.indexOf("\n", mm.code.indexOf("\n", Qm.end) + 1),
        Xm = -1 === am ? mm.code.length : am;
      for (const [Om, nm] of mm.closingBrace)
        if (Om >= Qm.end && Om < Xm) return {
          from: Om,
          to: nm
        }
    }

    function eQ(mm, xm, Qm, am) {
      const Xm = new Map;
      for (const nm of new Set([...am, Qm])) {
        const xm = yQ(mm, nm);
        xm && Xm.set(nm, xm)
      }
      if (Qm !== ex.h && !Xm.has(Qm)) return;
      const Om = mm.logCalls.filter((mm => {
        if (null !== mm.literal && !xm.startsWith(`"${mm.literal}`)) return !1;
        for (const [xm, am] of Xm)
          if (xm !== Qm && mm.pos > am.from && mm.pos < am.to) return !1;
        return !0
      }));
      return 1 === Om.length ? Om[0].line : void 0
    }

    function FQ(mm) {
      var xm;
      const Qm = mm.runs.at(-1);
      return "pending" === (null === Qm || void 0 === Qm ? void 0 : Qm.verdict) ? null : null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : 0
    }

    function bQ(mm, xm) {
      return "notStarted" === mm.kind || "notStarted" !== (null === xm || void 0 === xm ? void 0 : xm.verdict) && ("error" === mm.kind || "log" === mm.kind)
    }

    function VQ(mm, xm, Qm) {
      const am = (0, ex.m)(mm.kind);
      return {
        line: xm,
        kind: am ? "error" : "log",
        anchor: Qm,
        ...void 0 !== mm.callback ? {
          callback: mm.callback
        } : {},
        text: am ? (0, OQ.e)(mm.text).text : mm.text,
        raw: mm.text,
        count: mm.count,
        lastAt: mm.lastAt,
        emptyValue: am && /\b(?:undefined|null)\b/.test(mm.text),
        entryIds: [mm.id]
      }
    }

    function DQ(mm) {
      return ("error" === mm.kind ? 2 : 0) + ("line" === mm.anchor ? 1 : 0)
    }

    function uQ(mm, xm, Qm, am) {
      var Xm;
      const Om = mm.runs.at(-1),
        nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.callbacks) && void 0 !== Xm ? Xm : [],
        gm = new Map,
        Ym = mm => {
          const xm = gm.get(mm.line);
          gm.set(mm.line, xm ? function(mm, xm) {
            const [Qm, am] = DQ(xm) > DQ(mm) || DQ(xm) === DQ(mm) && xm.lastAt >= mm.lastAt ? [xm, mm] : [mm, xm];
            return {
              ...Qm,
              count: Qm.kind === am.kind ? Qm.count + am.count : Qm.count,
              lastAt: Math.max(Qm.lastAt, am.lastAt),
              entryIds: [...Qm.entryIds, ...am.entryIds]
            }
          }(xm, mm) : mm)
        };
      let cm;
      for (const Km of function(mm) {
          const xm = FQ(mm);
          return mm.entries.filter((mm => mm.runId === xm))
        }(mm)) {
        if (!bQ(Km, Om) || !((0, ex.m)(Km.kind) ? am.errors : am.logs)) continue;
        if (Km.location) {
          Km.location.path === xm && Ym(VQ(Km, Km.location.line, "line"));
          continue
        }
        const mm = Km.codeBlock && xm === Hx.d ? ex.h : Km.callback;
        if (void 0 === mm) continue;
        if ("log" === Km.kind) {
          cm ??= vQ(Qm);
          const xm = eQ(cm, Km.text, mm, nm);
          void 0 !== xm && Ym(VQ(Km, xm, "line"));
          continue
        }
        const Xm = mm === ex.h ? void 0 : KQ(Qm, mm);
        void 0 !== Xm && Ym(VQ(Km, Xm, "callback"))
      }
      return [...gm.values()].sort(((mm, xm) => mm.line - xm.line))
    }

    function PQ(mm, xm) {
      return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${mm}`, xm)
    }

    function tQ(mm, xm, Qm) {
      const am = document.createElement(mm);
      return am.className = xm, Qm.appendChild(am), am
    }
    class JQ {
      constructor(mm) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const xm = tQ("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = tQ("strong", "cm-codeNotePopoverTitle", xm);
        const Qm = tQ("button", "cm-codeNotePopoverClose", xm);
        Qm.type = "button", Qm.textContent = "\xd7", Qm.setAttribute("aria-label", PQ("close")), Qm.addEventListener("mousedown", (mm => {
          mm.preventDefault()
        })), Qm.addEventListener("click", mm), this.value = tQ("pre", "cm-codeNotePopoverValue", this.dom), this.count = tQ("div", "cm-codeNotePopoverCount", this.dom), this.where = tQ("div", "cm-codeNotePopoverWhere", this.dom), this.stale = tQ("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = PQ("stale"), this.raw = tQ("details", "cm-codeNotePopoverRaw", this.dom), tQ("summary", "", this.raw).textContent = PQ("raw"), this.rawText = tQ("pre", "", this.raw)
      }
      show(mm) {
        var xm;
        const Qm = "error" === mm.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Qm), this.title.textContent = Qm ? mm.text : PQ("logTitle"), this.value.hidden = Qm, this.value.textContent = Qm ? "" : mm.text, this.count.hidden = mm.count < 2, this.count.textContent = PQ(Qm ? "happened" : "printed", {
          count: String(mm.count)
        }), this.where.textContent = PQ(function(mm) {
          return "log" === mm.kind ? "whereLog" : "callback" === mm.anchor ? "whereCallback" : mm.emptyValue ? "whereEmpty" : "whereLine"
        }(mm), {
          callback: null !== (xm = mm.callback) && void 0 !== xm ? xm : ""
        }), this.stale.hidden = !mm.stale, this.raw.hidden = !Qm || mm.raw === mm.text, this.rawText.textContent = mm.raw
      }
    }
    const AQ = 3,
      ZQ = 250,
      kQ = new WeakMap,
      oQ = dm.J.define(),
      SQ = dm.J.define();

    function TQ(mm, xm, Qm) {
      return xm.notes.flatMap((am => {
        const Xm = function(mm, xm, Qm) {
          if (Qm < 1 || Qm > mm.lines) return null;
          const {
            from: am,
            to: Xm
          } = mm.line(Qm);
          return {
            pos: xm.mapPos(am, 1),
            stale: !1 !== xm.touchesRange(am, Xm)
          }
        }(xm.ran, xm.changes, am.line);
        return Xm ? [{
          ...am,
          path: mm,
          lineNow: Qm.lineAt(Xm.pos).number,
          stale: Xm.stale || xm.lostEdits
        }] : []
      }))
    }

    function rQ(mm) {
      return JSON.stringify(mm.map((mm => {
        let {
          line: xm,
          kind: Qm,
          anchor: am,
          count: Xm,
          text: Om
        } = mm;
        return [xm, Qm, am, Xm, Om]
      })))
    }
    class dQ extends sm.p {
      constructor(mm, xm) {
        super(), this.note = mm, this.toggle = xm
      }
      eq(mm) {
        const [xm, Qm] = [this.note, mm.note];
        return xm.line === Qm.line && xm.kind === Qm.kind && xm.anchor === Qm.anchor && xm.text === Qm.text && xm.count === Qm.count && xm.stale === Qm.stale
      }
      toDOM() {
        const {
          note: mm
        } = this, xm = document.createElement("span");
        xm.className = `cm-codeNoteChip cm-codeNote-${mm.kind}`, xm.classList.toggle("cm-codeNoteSomewhere", "callback" === mm.anchor), xm.classList.toggle("cm-codeNoteStale", mm.stale), xm.setAttribute("role", "button"), xm.title = mm.text;
        const Qm = document.createElement("span");
        if (Qm.className = "cm-codeNoteChipText", Qm.textContent = function(mm) {
            return "log" === mm.kind ? mm.text : (0, OQ.e)(mm.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(mm), xm.appendChild(Qm), mm.count > 1) {
          const Qm = document.createElement("span");
          Qm.className = "cm-codeNoteChipCount", Qm.textContent = `\xd7${mm.count}`, xm.appendChild(Qm)
        }
        return xm.addEventListener("mousedown", (mm => {
          mm.preventDefault()
        })), xm.addEventListener("click", (() => {
          this.toggle(mm.line)
        })), xm
      }
    }
    class sQ extends sm.j {
      constructor(mm) {
        super(), this.note = mm
      }
      eq(mm) {
        var xm, Qm, am, Xm, Om, nm;
        return (null === (xm = this.note) || void 0 === xm ? void 0 : xm.kind) === (null === (Qm = mm.note) || void 0 === Qm ? void 0 : Qm.kind) && (null === (am = this.note) || void 0 === am ? void 0 : am.anchor) === (null === (Xm = mm.note) || void 0 === Xm ? void 0 : Xm.anchor) && (null === (Om = this.note) || void 0 === Om ? void 0 : Om.stale) === (null === (nm = mm.note) || void 0 === nm ? void 0 : nm.stale)
      }
      toDOM() {
        const mm = document.createElement("span"),
          {
            note: xm
          } = this;
        return mm.className = xm ? `cm-codeNoteDot cm-codeNote-${xm.kind}` : "cm-codeNoteDot", mm.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === xm || void 0 === xm ? void 0 : xm.anchor)), mm.classList.toggle("cm-codeNoteStale", !0 === (null === xm || void 0 === xm ? void 0 : xm.stale)), mm
      }
    }

    function GQ(mm, xm, Qm) {
      var am;
      if (!xm.errors && !xm.logs) return [];
      const Xm = null !== (am = kQ.get(Qm)) && void 0 !== am ? am : new Map;
      kQ.set(Qm, Xm);
      const Om = dm.K.define({
          create(am) {
            const Om = Qm.getState(),
              nm = FQ(Om),
              gm = Xm.get(mm),
              Ym = {
                ran: am.doc,
                changes: dm.ChangeSet.empty(am.doc.length),
                lostEdits: !1
              };
            let cm = Ym;
            gm && gm.runKey === nm && (cm = gm.changes.apply(gm.ran).eq(am.doc) ? gm : {
              ...Ym,
              lostEdits: !0
            });
            const Km = null === nm ? [] : uQ(Om, mm, cm.ran.toString(), xm),
              ym = {
                runKey: nm,
                ran: cm.ran,
                changes: cm.changes,
                lostEdits: cm.lostEdits,
                notes: Km,
                openLine: null
              };
            return {
              ...ym,
              placed: TQ(mm, ym, am.doc)
            }
          },
          update(xm, Qm) {
            let am = xm;
            Qm.docChanged && (am = {
              ...am,
              changes: am.changes.compose(Qm.changes)
            });
            for (const mm of Qm.effects)
              if (mm.is(oQ)) {
                const {
                  runKey: xm,
                  notes: Xm
                } = mm.value, Om = xm !== am.runKey;
                Om && null !== am.runKey && (am = {
                  ...am,
                  ran: Qm.state.doc,
                  changes: dm.ChangeSet.empty(Qm.state.doc.length),
                  lostEdits: !1
                }), am = {
                  ...am,
                  runKey: xm,
                  notes: Xm,
                  openLine: Om ? null : am.openLine
                }
              } else mm.is(SQ) && (am = {
                ...am,
                openLine: mm.value
              });
            return am === xm ? xm : {
              ...am,
              placed: TQ(mm, am, Qm.state.doc)
            }
          },
          provide: mm => sm.kb.compute([mm], (xm => {
            const {
              openLine: Qm,
              placed: am
            } = xm.field(mm), Xm = am.find((mm => mm.line === Qm));
            return Xm ? {
              pos: xm.doc.line(Xm.lineNow).to,
              above: !1,
              create: gm(Xm.line)
            } : null
          }))
        }),
        nm = new Map;

      function gm(mm) {
        let xm = nm.get(mm);
        return xm || (xm = xm => {
          const Qm = new JQ((() => {
              xm.dispatch({
                effects: SQ.of(null)
              })
            })),
            am = xm => {
              const am = xm.field(Om).placed.find((xm => xm.line === mm));
              am && Qm.show(am)
            };
          return am(xm.state), {
            dom: Qm.dom,
            update: mm => {
              am(mm.state)
            }
          }
        }, nm.set(mm, xm)), xm
      }
      const Ym = sm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.hx = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = mm => {
            const xm = this.view.state.field(Om).openLine;
            this.view.dispatch({
              effects: SQ.of(xm === mm ? null : mm)
            })
          }, this.hx = this.chips(), this.unsubscribe = Qm.subscribe((() => {
            this.schedule()
          }))
        }
        update(xm) {
          const Qm = xm.state.field(Om);
          (xm.docChanged || xm.viewportChanged || xm.startState.field(Om) !== Qm) && (this.hx = this.chips()), xm.docChanged && this.schedule(), Xm.set(mm, Qm)
        }
        destroy() {
          var mm;
          window.clearTimeout(null !== (mm = this.timer) && void 0 !== mm ? mm : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: mm
          } = this.view, xm = [... function(mm, xm, Qm) {
            const am = mm.filter(xm).sort(((mm, xm) => DQ(xm) - DQ(mm) || mm.line - xm.line));
            return new Set(am.slice(0, Qm))
          }(mm.field(Om).placed, (xm => {
            const {
              from: Qm,
              to: am
            } = mm.doc.line(xm.lineNow);
            return this.view.yxm.some((mm => mm.from <= am && mm.to >= Qm))
          }), AQ)].map((xm => sm.c.widget({
            widget: new dQ(xm, this.toggle),
            side: 1
          }).range(mm.doc.line(xm.lineNow).to)));
          return sm.c.set(xm, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), ZQ))
        }
        refresh() {
          const am = Qm.getState(),
            Xm = FQ(am),
            nm = this.view.state.field(Om),
            gm = Xm !== nm.runKey && null !== nm.runKey ? this.view.state.doc : nm.ran,
            Ym = null === Xm ? [] : uQ(am, mm, gm.toString(), xm);
          Xm === nm.runKey && rQ(Ym) === rQ(nm.notes) || this.view.dispatch({
            effects: oQ.of({
              runKey: Xm,
              notes: Ym
            })
          })
        }
      }, {
        provide: mm => sm.g.hx.of((xm => {
          var Qm, am;
          return null !== (Qm = null === (am = xm.plugin(mm)) || void 0 === am ? void 0 : am.hx) && void 0 !== Qm ? Qm : sm.c.none
        }))
      });
      return [Om, Ym, (0, sm.E)({
        class: "cm-codeNotesGutter",
        markers: mm => {
          const {
            doc: xm
          } = mm.state, Qm = mm.state.field(Om).placed.map((mm => new sQ(mm).range(xm.line(mm.lineNow).from)));
          return dm.C.of(Qm, !0)
        },
        initialSpacer: () => new sQ(null),
        domEventHandlers: {
          mousedown: (mm, xm, Qm) => {
            const am = ((mm, xm) => {
              const {
                placed: Qm,
                openLine: am
              } = mm.state.field(Om), Xm = Qm.find((mm => mm.lineNow === xm));
              return !!Xm && (mm.dispatch({
                effects: SQ.of(am === Xm.line ? null : Xm.line)
              }), !0)
            })(mm, mm.state.doc.lineAt(xm.from).number);
            return am && Qm.preventDefault(), am
          }
        }
      })]
    }
    var fQ = Qm(42974);

    function hQ(mm, xm, Qm) {
      const am = Qm || "\n",
        Xm = mm.getSourceFile(xm);
      (null === Xm || void 0 === Xm ? void 0 : Xm.text) !== am && (Xm && mm.deleteFile(xm), mm.createFile(xm, am))
    }
    const UQ = new WeakMap;

    function NQ(mm, xm) {
      let Qm;
      const am = new Map;
      return Xm => {
        var Om, nm, gm;
        null === (Om = Qm) || void 0 === Om || Om.disconnect(), Qm = new IQ;
        const Ym = Qm.whenVisible,
          cm = mm.languageService.getCompletionsAtPosition(xm, Xm.pos, {}),
          Km = mm.getSourceFile(xm);
        if (!cm) return {
          from: Xm.pos,
          options: []
        };
        let ym = null !== (nm = null === (gm = cm.optionalReplacementSpan) || void 0 === gm ? void 0 : gm.start) && void 0 !== nm ? nm : Xm.pos;
        if (!cm.optionalReplacementSpan) {
          const mm = Xm.state.doc.sliceString(0, Xm.pos);
          for (; ym > 0 && /[\w$]/.test(mm[ym - 1]);) ym--
        }
        const em = cm.entries.filter((mm => mm.kind !== Vm().ScriptElementKind.warning));
        return {
          from: ym,
          options: em.map((Qm => {
            var Om, nm, gm, cm;
            const em = null !== (Om = null === (nm = Qm.replacementSpan) || void 0 === nm ? void 0 : nm.start) && void 0 !== Om ? Om : ym,
              Fm = Qm.replacementSpan ? Qm.replacementSpan.start + Qm.replacementSpan.length : Xm.pos,
              bm = null !== (gm = Qm.insertText) && void 0 !== gm ? gm : Qm.name;
            let Dm;
            const um = () => (Dm || mm.getSourceFile(xm) !== Km || (Dm = mm.languageService.getCompletionEntryDetails(xm, Xm.pos, Qm.name, {}, Qm.source, {}, Qm.data)), Dm),
              Pm = {
                label: Qm.name,
                info: () => {
                  var mm;
                  const xm = Vm().displayPartsToString(null === (mm = um()) || void 0 === mm ? void 0 : mm.documentation);
                  return xm ? document.createTextNode(xm) : null
                },
                apply: mm => {
                  mm.dispatch({
                    changes: {
                      from: em,
                      to: Fm,
                      insert: bm
                    },
                    selection: {
                      anchor: em + bm.length
                    }
                  })
                }
              };
            return UQ.set(Pm, {
              details: um,
              whenVisible: Ym,
              knownType: am,
              typeKey: `${Qm.name}\0${null!==(cm=Qm.source)&&void 0!==cm?cm:""}`
            }), Pm
          }))
        }
      }
    }
    const wQ = {
      position: 80,
      render(mm) {
        const xm = UQ.get(mm);
        if (!xm) return null;
        const Qm = document.createElement("span");
        return Qm.className = "cm-completionDetail", Qm.textContent = xm.knownType.get(xm.typeKey) || "\xa0", xm.whenVisible(Qm, (() => {
          const mm = xm.details();
          if (mm) {
            const am = Vm().displayPartsToString(mm.displayParts);
            xm.knownType.set(xm.typeKey, am), Qm.textContent = am || "\xa0"
          }
        })), Qm
      }
    };
    class IQ {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((mm => {
          for (const am of mm) {
            var xm, Qm;
            if (am.isIntersecting) null === (xm = this.observer) || void 0 === xm || xm.unobserve(am.target), null === (Qm = this.callbacks.get(am.target)) || void 0 === Qm || Qm()
          }
        })), this.whenVisible = (mm, xm) => {
          this.observer ? (this.callbacks.set(mm, xm), this.observer.observe(mm)) : xm()
        }
      }
      disconnect() {
        var mm;
        null === (mm = this.observer) || void 0 === mm || mm.disconnect()
      }
    }
    var EQ = Qm(1375);
    const BQ = new Set(["(", "{", "[", "<"]),
      pQ = new Set([")", "}", "]", ">"]),
      lQ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function MQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Qm(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = [];
        for (const Xm of mm) {
          let mm;
          mm = "punctuation" === Xm.kind ? lQ.text : "parameterName" === Xm.kind ? lQ.parameterName : xm, am.push({
            str: Xm.text,
            style: {
              color: mm,
              opacity: Qm ? .5 : void 0
            }
          })
        }
        return am
      }
      const am = [];
      if (am.push(...Qm(mm.prefixDisplayParts, lQ.text)), mm.parameters.length > 0) {
        am.push("\n");
        for (let Xm = 0; Xm < mm.parameters.length; Xm++) {
          const Om = mm.parameters[Xm];
          am.push("\t"), am.push(...Qm(Om.displayParts, lQ.parameter, null !== xm && Xm !== xm)), am.push("\n")
        }
      }
      return am.push(...Qm(mm.suffixDisplayParts, lQ.suffix)), mm.documentation && (am.push("\n\n"), am.push(...Qm(mm.documentation, lQ.docs))), am
    }
    var iQ = function(mm) {
      return mm[mm.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", mm[mm.DuplicateIdentifier = 2300] = "DuplicateIdentifier", mm
    }(iQ || {});
    const WQ = new Set([iQ.DuplicateIdentifier]),
      jQ = new Set([iQ.VariableDefinedElsewhere]),
      qQ = new Set([]),
      zQ = "/index.js";

    function LQ(mm) {
      return "/" + mm
    }

    function CQ(mm) {
      return !!mm && ((0, Am.q)(mm) || (0, Am.m)(mm))
    }

    function RQ(mm, xm, Qm) {
      return () => {
        let am = [...xm.languageService.getSemanticDiagnostics(Qm), ...xm.languageService.getSyntacticDiagnostics(Qm)];
        return am = am.filter((mm => !(0, Sm.F)(mm.start) && !(0, Sm.F)(mm.length) && !WQ.has(mm.code))), mm || (am = am.filter((mm => !jQ.has(mm.code)))), am.map((mm => ({
          from: mm.start,
          to: mm.start + mm.length,
          message: "string" === typeof mm.messageText ? mm.messageText : mm.messageText.messageText,
          severity: qQ.has(mm.code) ? "warning" : "error"
        })))
      }
    }

    function HQ(mm) {
      return xm => {
        const Qm = document.createElement("div");
        Qm.className = "CodeEditorTooltip";
        let am = !1;
        return queueMicrotask((() => {
          am || (gm.render((0, EQ.jsx)(em.b, {
            text: mm
          }), Qm), xm.requestMeasure())
        })), {
          dom: Qm,
          destroy() {
            am = !0, queueMicrotask((() => {
              gm.unmountComponentAtNode(Qm)
            }))
          }
        }
      }
    }

    function ma(mm, xm, Qm) {
      return am => {
        var Xm;
        if (!xm) return [];
        const Om = null === (Xm = am.selection.iy[0]) || void 0 === Xm ? void 0 : Xm.head;
        if (void 0 === Om) return [];
        const nm = mm.languageService.getSignatureHelpItems(Qm, Om, {});
        if (!nm || !nm.items.length) return [];
        const gm = nm.applicableSpan.start - nm.items[0].prefixDisplayParts.map((mm => mm.text)).join("").length,
          Ym = nm.applicableSpan.start,
          cm = am.doc.lineAt(Om),
          Km = cm.from,
          ym = Math.min(cm.to, Om);
        let em, Fm;
        return gm < Km ? (em = Km, Fm = ym) : (em = gm, Fm = Ym), [{
          pos: em,
          end: Fm,
          above: !1,
          create: HQ(MQ(nm.items[0], nm.argumentIndex))
        }]
      }
    }

    function xa(mm, xm) {
      return (Qm, am, Xm) => {
        const Om = mm.languageService.getQuickInfoAtPosition(xm, am);
        if (!Om) return [];
        const nm = Om.textSpan.start,
          gm = Om.textSpan.start + Om.textSpan.length;
        if (am < nm || am >= gm) return [];
        if (Om.kind === Vm().ScriptElementKind.memberFunctionElement || Om.kind === Vm().ScriptElementKind.variableElement && "declare" === Om.kindModifiers) {
          const mm = Om.displayParts.findIndex((mm => "space" === mm.kind)); - 1 !== mm && (Om.displayParts = Om.displayParts.slice(mm));
          const xm = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Qm = Om.displayParts.findIndex((mm => "punctuation" === mm.kind && "(" === mm.text)); - 1 !== Qm && (xm.prefixDisplayParts = Om.displayParts.slice(0, Qm + 1), Om.displayParts = Om.displayParts.slice(Qm + 1));
          const am = Om.displayParts.findLastIndex((mm => "punctuation" === mm.kind && ")" === mm.text)); - 1 !== am && (xm.suffixDisplayParts = Om.displayParts.slice(am), Om.displayParts = Om.displayParts.slice(0, am));
          let Xm = 0,
            Ym = [];
          for (const nm of Om.displayParts)
            if (BQ.has(nm.text) ? Xm++ : pQ.has(nm.text) && Xm--, "lineBreak" !== nm.kind) {
              if ("space" === nm.kind) {
                if (0 === Ym.length) continue;
                Ym.push({
                  kind: "space",
                  text: " "
                })
              } else Ym.push(nm);
              0 === Xm && "," === nm.text && (xm.parameters.push({
                displayParts: Ym
              }), Ym = [])
            } return Ym.length > 0 && xm.parameters.push({
            displayParts: Ym
          }), xm.documentation = Om.documentation, [{
            pos: nm,
            end: gm,
            above: !0,
            create: HQ(MQ(xm))
          }]
        }
        const Ym = [];
        for (const mm of Om.displayParts) Ym.push({
          str: mm.text,
          style: {
            color: lQ.text
          }
        });
        if (Om.documentation) {
          Ym.push("\n\n");
          for (const mm of Om.documentation) Ym.push({
            str: mm.text,
            style: {
              color: lQ.docs
            }
          })
        }
        return [{
          pos: nm,
          end: gm,
          above: !0,
          create: HQ(Ym)
        }]
      }
    }
    const Qa = {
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
      semicolons: Vm().SemicolonPreference.Insert
    };
    const aa = Om.h.define(),
      Xa = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Oa(mm) {
      let {
        isLobbyCode: xm,
        code: Qm,
        onChange: gm,
        canEditCode: em,
        setTemporaryMessage: bm,
        onEscape: Sm,
        showTooltips: qm,
        lightMode: zm,
        collabState: Cm,
        onRemoteDocChange: Rm,
        files: Hm,
        activePath: mx,
        pluginName: Qx,
        pluginFile: ax,
        pluginSource: Xx,
        setActiveDocReplacer: nx,
        showAiHints: Yx,
        canAiChangeCode: vx = em,
        consoleStore: Kx
      } = mm;
      const [yx, ex] = (0, nm.useState)(null), Fx = null === Cm || void 0 === Cm ? void 0 : Cm.version, bx = null === Cm || void 0 === Cm ? void 0 : Cm.clientID, Vx = (0, nm.useRef)({
        isLobbyCode: xm,
        files: Hm,
        code: Qm,
        activePath: mx
      }), Dx = (0, nm.useRef)(Rm);
      Dx.current = Rm;
      const ux = (0, nm.useRef)(null),
        Px = (0, nm.useRef)(Cm);
      Px.current = Cm;
      const Ax = (0, nm.useRef)(null),
        Zx = (0, nm.useRef)(null),
        kx = (0, nm.useRef)(null),
        ox = (0, nm.useRef)(Sm);
      ox.current = Sm;
      const Sx = (0, nm.useRef)(Qm);
      Sx.current = Qm;
      const Tx = (0, nm.useRef)(Xx);
      Tx.current = Xx;
      const [rx] = (0, fQ.r)(fQ.l), [dx] = (0, fQ.r)(fQ.p), [Gx] = (0, fQ.r)(fQ.q), Ux = function(mm, xm, Qm, am) {
        return Qm ? `/plugin-preview/${Qm}/${null!==am&&void 0!==am?am:"index.ts"}` : mm ? LQ(null !== xm && void 0 !== xm ? xm : Jm.e) : zQ
      }(xm, mx, Qx, ax);
      (0, nm.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: mm,
            files: xm,
            code: Qm,
            activePath: am
          } = Vx.current, Xm = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Vm().ModuleKind.ESNext,
            moduleResolution: Vm().ModuleResolutionKind.Bundler,
            target: Vm().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(tm.e).map((mm => [mm.specifier, [mm.typesVfsPath]])))
            }
          }, Om = new Map, nm = [];
          if (mm) {
            const mm = null !== xm && void 0 !== xm ? xm : {
              [Jm.e]: Qm || "\n"
            };
            for (const [xm, Qm] of Object.entries(mm)) {
              const mm = LQ(xm);
              Om.set(mm, Qm || "\n"), nm.push(mm)
            }
            const Xm = LQ(null !== am && void 0 !== am ? am : Jm.e);
            Om.has(Xm) ? Om.set(Xm, Qm || "\n") : (Om.set(Xm, Qm || "\n"), nm.push(Xm)), Om.set("/node_modules/@bloxd/index.d.ts", Km.default), nm.push("/node_modules/@bloxd/index.d.ts");
            for (const xm of Object.values(tm.e)) {
              Om.set(xm.typesVfsPath, xm.types), nm.push(xm.typesVfsPath);
              for (const [mm, Qm] of Object.entries(xm.files)) {
                const am = `/plugin-preview/${xm.name}/${mm}`;
                Om.set(am, Qm || "\n"), nm.push(am)
              }
            }
          } else Om.set(zQ, Qm || "\n"), nm.push(zQ);
          Om.set("/globals.d.ts", mm ? cm.e : Ym.b), Om.set("/lib.d.ts", ym.c), nm.push("/globals.d.ts", "/lib.d.ts");
          const gm = Fm.e(Om),
            em = Fm.g(gm, nm, Vm(), Xm);
          ex({
            ey: em,
            fsMap: Om
          })
        }()
      }), []), (0, nm.useEffect)((() => {
        var mm, am;
        if (!yx || !xm) return;
        const {
          ey: Xm,
          fsMap: Om
        } = yx;
        if (function(mm, xm, Qm) {
            const am = new Set;
            for (const [Xm, Om] of Object.entries(Qm)) {
              const Qm = LQ(Xm);
              am.add(Qm);
              const nm = Om || "\n";
              xm.get(Qm) !== nm && (xm.set(Qm, nm), hQ(mm, Qm, nm))
            }
            for (const Xm of [...xm.keys()]) "/globals.d.ts" === Xm || "/lib.d.ts" === Xm || Xm.startsWith("/node_modules/") || Xm.startsWith("/plugin-preview/") || am.has(Xm) || (xm.delete(Xm), mm.getSourceFile(Xm) && mm.deleteFile(Xm))
          }(Xm, Om, null !== Hm && void 0 !== Hm ? Hm : {
            [Jm.e]: Qm || "\n"
          }), Qx) return void hQ(Xm, Ux, Xx || "\n");
        const nm = null !== (mm = null === (am = ux.current) || void 0 === am ? void 0 : am.state.doc.toString()) && void 0 !== mm ? mm : Qm;
        hQ(Xm, Ux, nm || "\n")
      }), [Hm, mx, yx, Qx, Xx, Ux, Qm, xm]), (0, nm.useEffect)((() => {
        if (!yx) return;
        const {
          ey: mm
        } = yx;
        hQ(mm, Ux, (Qx ? Xx : Qm) || "\n")
      }), [Qm, Qx, Xx, Ux, yx]), (0, nm.useEffect)((() => () => {
        Zx.current && (Zx.current(), Zx.current = null)
      }), []), (0, nm.useEffect)((() => (nx(((mm, xm) => {
        if (Qx) return !1;
        const Qm = ux.current,
          am = Px.current,
          Xm = am ? (0, Am.z)(am.docKey) : null;
        if (!Qm || !am || Ax.current !== am.clientID || mm !== Xm) return !1;
        const Om = Qm.state.doc.toString();
        return Om !== xm && Qm.dispatch({
          changes: {
            from: 0,
            to: Om.length,
            insert: xm
          }
        }), !0
      })), () => {
        ux.current = null, Ax.current = null, nx(null)
      })), [nx, Qx]);
      const Nx = xm ? Qx ? null : null !== mx && void 0 !== mx ? mx : Jm.e : Hx.d,
        wx = gx(ux, Nx);
      cx(ux, bm), (0, km.d)("FormatCode", (() => {
        if (!yx || !ux.current || Qx) return;
        const {
          ey: mm,
          fsMap: Qm
        } = yx, am = mm.getSourceFile(Ux).getFullText();
        let Xm = 0;
        if (xm && Hm)
          for (const [xm, gm] of Object.entries(Hm)) xm !== (null !== mx && void 0 !== mx ? mx : Jm.e) && (Xm += gm.length);
        const Om = function(mm, xm, Qm, am, Xm) {
          const Om = mm.languageService.getFormattingEditsForDocument(am, Qa);
          if (!Om.length) return Tm.b.error("Code is already formatted.");
          Om.sort(((mm, xm) => xm.span.start - mm.span.start));
          let nm = mm.getSourceFile(am).getFullText();
          for (const gm of Om) nm = nm.slice(0, gm.span.start) + gm.qn + nm.slice(gm.span.start + gm.span.length);
          return nm !== (Qm ? (0, Zm.p)(nm, Xm) : (0, Zm.l)(nm)) ? Tm.b.error("Formatting the code will go beyond the character limit.") : Tm.b.value(nm)
        }(mm, 0, xm, Ux, Xm);
        if (Om.isError()) return void bm({
          message: Om.asError().message,
          type: "warning"
        });
        const nm = Om.getValue();
        nm && (ux.current.dispatch({
          changes: {
            from: 0,
            to: am.length,
            insert: nm
          },
          selection: {
            anchor: nm.length
          }
        }), hQ(mm, Ux, nm), gm(nm))
      }));
      const Ix = (0, nm.useMemo)((() => {
        if (!yx) return [];
        const {
          ey: mm,
          fsMap: Qm
        } = yx;
        ! function(mm, xm, Qm, am) {
          if (mm.getSourceFile(Qm)) return;
          const Xm = am || "\n";
          xm.set(Qm, Xm), mm.createFile(Qm, Xm)
        }(mm, Qm, Ux, (Qx ? Tx.current : Sx.current) || "\n");
        const nm = xm && CQ(Qx ? null !== ax && void 0 !== ax ? ax : "index.ts" : mx),
          gm = [(0, Xm.b)({
            jsx: !1,
            typescript: nm
          }), Om.e.highest(Om.b.domEventHandlers({
            keydown: mm => (mm.stopPropagation(), !1)
          })), Om.e.lowest(Om.b.domEventHandlers({
            keydown: mm => "Escape" === mm.key && (ox.current(), !0)
          })), (0, am.c)({
            override: [NQ(mm, Ux)],
            addToOptions: [wQ]
          }), sm.l.fromClass(class {
            constructor(mm) {
              this.view = mm, this.timeout = null, this.scheduleParse()
            }
            update(mm) {
              (mm.docChanged || mm.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const mm = this.view.viewport.to;
                (0, Bm.db)(this.view.state, mm) || (0, Bm.M)(this.view, mm, pm) || this.scheduleParse()
              }), lm))
            }
          }), ...xx, ...Ox, Om.b.lineWrapping, Om.l.define({
            create: ma(mm, qm, Ux),
            update(xm, Qm) {
              const am = Qm.effects.some((mm => mm.is(aa)));
              return Qm.docChanged || Qm.selection || am ? (hQ(mm, Ux, Qm.state.doc.toString()), ma(mm, qm, Ux)(Qm.state)) : xm
            },
            provide: mm => Om.w.computeN([mm], (xm => xm.field(mm)))
          }), (0, Om.u)(xa(mm, Ux)), (0, um.f)(RQ(xm, mm, Ux)), Om.o.fromClass(class {
            constructor(mm) {
              this.view = mm, this.searchPanel = null
            }
            update(mm) {
              const xm = mm.view.dom.querySelector(".cm-search");
              if (xm !== this.searchPanel) {
                if (this.searchPanel = xm, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (mm => {
                  (0, om.e)(mm) && mm.stopPropagation()
                }), {
                  capture: !0
                }), this.searchPanel.addEventListener("keydown", (mm => {
                  "Escape" === mm.key && (0, Dm.b)(this.view), mm.stopPropagation()
                }))
              }
            }
          })];
        var Ym;
        xm && !Qx && Gx && gm.push((Ym = {
          source: Nm.f,
          now: Date.now,
          translate: tx,
          plainWords: Jx
        }, [sx.init((() => fx(Ym))), hx(Ym), Ex(Ym)])), Yx && !Qx && gm.push(XQ(xm ? null !== mx && void 0 !== mx ? mx : Jm.e : Hx.d, vx)), Kx && !Qx && gm.push(GQ(xm ? null !== mx && void 0 !== mx ? mx : Jm.e : Hx.d, {
          errors: rx,
          logs: dx
        }, Kx));
        const cm = Px.current;
        if (cm && !Qx) {
          gm.push(... function(mm, xm, Qm, am, Xm) {
            let Om = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const nm = (0, Am.z)(Qm),
              gm = sm.l.fromClass(class {
                constructor(mm) {
                  this.view = mm, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = hm.k.subscribe("codeCollab", (mm => {
                    mm.docKey === nm && mm.type === Am.g.Updates && (mm.updates ? this.applyUpdates(mm.updates) : this.pull())
                  })), this.runToken = hm.k.subscribe("codeCollabRun", (mm => {
                    mm.docKey === nm && (this.queuedRuns.push({
                      runId: mm.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, rm.n)(this.view.state).length > 0) return;
                  const mm = Date.now() - Nm.c / 2;
                  for (const {
                      runId: xm,
                      queuedAt: Qm
                    }
                    of this.queuedRuns) Qm >= mm && Gm.gameBridge.send("sendCodeCollab", {
                    tn: Am.c.Run,
                    Jn: nm,
                    Zn: xm
                  });
                  this.queuedRuns = []
                }
                applyUpdates(mm) {
                  const xm = JSON.parse(mm).map((mm => ({
                    clientID: mm.clientID,
                    changes: dm.ChangeSet.fromJSON(mm.changes)
                  })));
                  xm.length > 0 && (this.view.dispatch((0, rm.j)(this.view.state, xm)), Xm && Xm(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(mm) {
                  Om && (mm.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const mm = (0, rm.n)(this.view.state);
                  if (this.pushing || !mm.length) return;
                  const xm = Date.now() - this.lastPushTime;
                  if (xm < Em) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Em - xm)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), wm);
                  const Qm = (0, rm.f)(this.view.state),
                    Xm = mm.map((mm => ({
                      clientID: mm.clientID,
                      changes: mm.changes.toJSON()
                    }))),
                    Om = JSON.stringify(Xm);
                  Om.length <= Am.i ? Gm.gameBridge.send("sendCodeCollab", {
                    tn: Am.c.Push,
                    Jn: nm,
                    Zn: Qm,
                    Tn: Om
                  }) : (0, Um.postJsonWithMetricsCookiesAndJsonResponse)(`${am.gsUrl}/code/collab-push`, fm.m["collab-push"].toBuffer({
                    gameNameWithVariation: am.gameNameWithVariation,
                    lobbyName: am.lobbyName,
                    docKey: nm,
                    version: Qm,
                    updates: Om
                  }), {
                    retries: 0
                  }).catch((mm => {
                    console.error("[CodeCollab] HTTP push failed", mm)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const mm = (0, rm.f)(this.view.state);
                  (0, Um.postJsonWithMetricsCookiesAndJsonResponse)(`${am.gsUrl}/code/collab-pull`, fm.m["collab-pull"].toBuffer({
                    gameNameWithVariation: am.gameNameWithVariation,
                    lobbyName: am.lobbyName,
                    docKey: nm,
                    fromVersion: mm
                  }), {
                    retries: 1
                  }).then((mm => {
                    this.destroyed || (mm.fullDoc ? hm.k.LK("codeCollabRejoin", {
                      docKey: nm,
                      doc: mm.fullDoc,
                      version: mm.version
                    }) : this.applyUpdates(mm.updates))
                  })).catch((mm => {
                    console.error("[CodeCollab] Pull failed", mm)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const mm = Date.now();
                  if (mm - this.lastCursorSent < Im) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Im)));
                  this.lastCursorSent = mm;
                  const xm = this.view.state.selection.main;
                  Gm.gameBridge.send("sendCodeCollab", {
                    tn: Am.c.Cursor,
                    Jn: nm,
                    Gn: xm.anchor,
                    hn: xm.head
                  })
                }
                destroy() {
                  this.destroyed = !0, hm.k.unsubscribe(this.subToken), hm.k.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, rm.b)({
              startVersion: mm,
              clientID: xm
            }), gm]
          }(Fx, bx, cm.docKey, cm.httpConfig, (mm => {
            var xm;
            null === (xm = Dx.current) || void 0 === xm || xm.call(Dx, mm)
          }), em));
          const mm = function(mm, xm) {
            const Qm = (0, Am.z)(mm);
            return {
              extensions: [Lm],
              connect(mm) {
                if (xm) {
                  const Qm = xm.map((mm => im.of({
                    playerId: mm.playerId,
                    playerName: mm.playerName,
                    colour: mm.colour,
                    anchor: mm.anchor,
                    head: mm.head,
                    lastMoved: Date.now()
                  })));
                  Qm.length > 0 && mm.dispatch({
                    effects: Qm
                  })
                }
                const am = hm.k.subscribe("codeCollab", (xm => {
                    if (xm.docKey === Qm)
                      if (xm.type === Am.g.RemoteCursor) mm.dispatch({
                        effects: im.of({
                          playerId: xm.playerId,
                          playerName: xm.playerName,
                          colour: xm.colour,
                          anchor: xm.anchor,
                          head: xm.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (xm.type === Am.g.Presence) {
                      const Qm = JSON.parse(xm.peers),
                        am = new Set(Qm.map((mm => mm.playerId))),
                        Xm = mm.state.field(Lm),
                        Om = [];
                      for (const [mm] of Xm.cursors) am.has(mm) || Om.push(Wm.of(mm));
                      Om.length > 0 && mm.dispatch({
                        effects: Om
                      })
                    }
                  })),
                  Xm = setInterval((() => {
                    mm.dom.isConnected ? mm.dispatch({
                      effects: jm.of(Date.now())
                    }) : clearInterval(Xm)
                  }), Mm);
                return () => {
                  hm.k.unsubscribe(am), clearInterval(Xm)
                }
              }
            }
          }(cm.docKey, cm.existingCursors);
          gm.push(...mm.extensions), kx.current = mm.connect
        } else kx.current = null;
        return gm
      }), [xm, yx, qm, Fx, bx, Ux, mx, Qx, ax, em, Yx, vx, rx, dx, Gx, Kx]);
      if (!yx || !Cm && !Qx) return (0, EQ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, EQ.jsx)(Pm.c, {})
      });
      const Bx = Qx ? `plugin-${Qx}-${null!==ax&&void 0!==ax?ax:"index.ts"}` : Cm ? `collab-${Cm.clientID}` : `local-${xm}`;
      return (0, EQ.jsx)(Om.s, {
        value: Qx ? null !== Xx && void 0 !== Xx ? Xx : "" : Qm,
        onChange: gm,
        extensions: Ix,
        className: "CodeEditorContent",
        theme: zm ? Rx : "dark",
        editable: em && !Qx,
        basicSetup: Xa,
        onCreateEditor: mm => {
          var xm;
          ux.current = mm, Ax.current = null !== (xm = null === Cm || void 0 === Cm ? void 0 : Cm.clientID) && void 0 !== xm ? xm : null, wx(mm), Zx.current && Zx.current(), kx.current && (Zx.current = kx.current(mm))
        }
      }, Bx)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);