export const id = 362;
export const ids = [362];
export const modules = {
  55370: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => xd
    });
    var dm = Um(55374),
      xm = Um(55410),
      Am = Um(55419),
      Dm = Um(50),
      Bm = Um(65),
      Pm = Um(55439),
      Lm = Um(55441),
      Fm = Um(8532),
      hm = Um(55447),
      bm = Um(2660),
      am = Um(55456),
      km = Um(55469),
      Rm = Um.n(km),
      lm = Um(55425),
      Im = Um(55430),
      Nm = Um(1957),
      sm = Um(43302),
      pm = Um(793),
      Mm = Um(4963),
      Km = Um(42467),
      Qm = Um(1934),
      qm = Um(469),
      cm = Um(1506),
      Xm = Um(55519),
      tm = Um(55379),
      jm = Um(55381),
      Zm = Um(2704),
      Cm = Um(4221),
      nm = Um(17),
      om = Um(1385),
      zm = Um(43381);
    const Jm = 1e4,
      um = 250,
      Tm = 250;
    var em = Um(55389);
    const Sm = 50,
      rm = 100;
    const gm = 2e3,
      ym = tm.E.define(),
      Em = tm.E.define(),
      Vm = tm.E.define();
    class Wm extends jm.p {
      constructor(mm, Hm, Um) {
        super(), this.colour = mm, this.playerName = Hm, this.showName = Um
      }
      toDOM() {
        const mm = document.createElement("span");
        mm.className = "cm-remote-cursor-wrapper", mm.style.borderLeftColor = this.colour;
        const Hm = document.createElement("span");
        if (Hm.className = "cm-remote-cursor", Hm.style.borderLeftColor = this.colour, mm.appendChild(Hm), this.showName) {
          const Hm = document.createElement("span");
          Hm.className = "cm-remote-cursor-name", Hm.style.backgroundColor = this.colour, Hm.textContent = this.playerName, mm.appendChild(Hm)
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

    function Om(mm, Hm) {
      const Um = [],
        dm = [];
      for (const [, Dm] of mm) {
        const mm = Hm - Dm.lastMoved < gm;
        if (Um.push({
            pos: Dm.head,
            decoration: jm.b.widget({
              widget: new Wm(Dm.colour, Dm.playerName, mm),
              side: 1
            })
          }), Dm.anchor !== Dm.head) {
          const mm = Math.min(Dm.anchor, Dm.head),
            Hm = Math.max(Dm.anchor, Dm.head);
          dm.push({
            from: mm,
            to: Hm,
            decoration: jm.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Dm.colour}33`
              }
            })
          })
        }
      }
      const xm = new tm.x,
        Am = [];
      for (const Dm of Um) Am.push({
        bias: 1,
        deco: Dm.decoration,
        from: Dm.pos,
        to: Dm.pos
      });
      for (const Dm of dm) Am.push({
        bias: 0,
        deco: Dm.decoration,
        from: Dm.from,
        to: Dm.to
      });
      Am.sort(((mm, Hm) => mm.from - Hm.from || mm.deco.startSide - Hm.deco.startSide || mm.bias - Hm.bias));
      for (const Dm of Am) xm.add(Dm.from, Dm.to, Dm.deco);
      return xm.finish()
    }
    const fm = tm.H.define({
      create: () => ({
        cursors: new Map,
        KH: jm.b.none
      }),
      update(mm, Hm) {
        let Um = mm.cursors,
          dm = !1;
        if (Hm.docChanged) {
          const mm = new Map;
          for (const [dm, xm] of Um) mm.set(dm, {
            ...xm,
            anchor: Hm.changes.mapPos(xm.anchor, 1),
            head: Hm.changes.mapPos(xm.head, 1)
          });
          Um = mm, dm = !0
        }
        for (const xm of Hm.effects)
          if (xm.is(ym)) {
            if (!Number.isInteger(xm.value.anchor) || !Number.isInteger(xm.value.head)) {
              console.warn(`Code Editor: ignored player ${xm.value.playerId}'s cursor at ${xm.value.anchor}-${xm.value.head}`);
              continue
            }
            const Am = Hm.state.doc.length,
              Dm = {
                ...xm.value,
                anchor: Math.min(xm.value.anchor, Am),
                head: Math.min(xm.value.head, Am)
              };
            Um === mm.cursors && (Um = new Map(Um)), Um.set(Dm.playerId, Dm), dm = !0
          } else xm.is(Em) ? Um.has(xm.value) && (Um === mm.cursors && (Um = new Map(Um)), Um.delete(xm.value), dm = !0) : xm.is(Vm) && (dm = !0);
        return dm ? {
          cursors: Um,
          KH: Om(Um, Date.now())
        } : mm
      },
      provide: mm => jm.e.KH.from(mm, (mm => mm.KH))
    });
    const Gm = tm.E.define(),
      wm = jm.b.mark({
        class: "CodeInsertFlash"
      }),
      Ym = tm.H.define({
        create: () => jm.b.none,
        update(mm, Hm) {
          let Um = mm.map(Hm.changes);
          for (const dm of Hm.effects) dm.is(Gm) && (Um = dm.value ? jm.b.set(wm.range(dm.value.from, dm.value.to)) : jm.b.none);
          return Um
        },
        provide: mm => jm.e.KH.from(mm)
      }),
      im = tm.H.define({
        create: () => !1,
        update: (mm, Hm) => mm || void 0 !== Hm.annotation(tm.L.userEvent) && !Hm.annotation(tm.L.remote)
      }),
      mH = [Ym, im];

    function HH(mm) {
      return mm.field(im)
    }
    const UH = tm.E.define(),
      dH = ["CodeLineFlash", "CodeLineFlashAgain"].map((mm => jm.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${mm} 1500ms ease-out`
        }
      }))),
      xH = [tm.H.define({
        create: () => jm.b.none,
        update(mm, Hm) {
          let Um = mm.map(Hm.changes);
          for (const dm of Hm.effects)
            if (dm.is(UH)) {
              const mm = dH[Um.iter().value === dH[0] ? 1 : 0];
              Um = null === dm.value ? jm.b.none : jm.b.set(mm.range(dm.value))
            } return Um
        },
        provide: mm => jm.e.KH.from(mm)
      }), jm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.timer = void 0
        }
        update(mm) {
          mm.transactions.some((mm => mm.effects.some((mm => mm.is(UH) && null !== mm.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: UH.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      AH = 3e4;

    function DH(mm, Hm) {
      const Um = (0, Dm.useRef)(null);
      (0, Dm.useEffect)((() => {
        var mm;
        (null === (mm = Um.current) || void 0 === mm ? void 0 : mm.path) !== Hm && (Um.current = null)
      }), [Hm]);
      const dm = mm => {
        var dm;
        const xm = Um.current;
        if (null === mm || void 0 === mm || !mm.dom.isConnected || !xm || xm.path !== Hm) return;
        Um.current = null;
        const {
          Gh: Dm
        } = xm;
        if (Dm && null !== Dm.text && performance.now() - Dm.at < AH) {
          const Hm = function(mm, Hm) {
            if (mm === Hm) return null;
            const Um = Math.min(mm.length, Hm.length);
            let dm = 0;
            for (; dm < Um && mm[dm] === Hm[dm];) dm++;
            let xm = 0;
            for (; xm < Um - dm && mm[mm.length - 1 - xm] === Hm[Hm.length - 1 - xm];) xm++;
            return {
              from: dm,
              to: mm.length - xm,
              insert: Hm.slice(dm, Hm.length - xm)
            }
          }(mm.state.doc.toString(), Dm.text);
          null !== Hm && mm.dispatch({
            changes: Hm,
            userEvent: Dm.placed ? "input" : void 0
          })
        }
        const {
          doc: Bm
        } = mm.state, Pm = Bm.line(Math.min(Math.max(xm.line, 1), Bm.lines)), Lm = Pm.from + Math.min(null !== (dm = xm.column) && void 0 !== dm ? dm : 0, Pm.length), Fm = [Am.e.scrollIntoView(Lm, {
          y: "center"
        }), ...Dm ? [] : [UH.of(Pm.from)]];
        mm.dispatch({
          selection: {
            anchor: Lm
          },
          effects: Fm,
          userEvent: null !== Dm && void 0 !== Dm && Dm.placed ? "select" : void 0
        }), !1 !== (null === Dm || void 0 === Dm ? void 0 : Dm.focused) && mm.focus()
      };
      return (0, Qm.e)("CodeEditorGoToLine", (Hm => {
        Um.current = Hm, dm(mm.current)
      })), (0, Qm.e)("CodeEditorKeepEdits", (() => {
        const dm = mm.current;
        if (null === dm || !dm.dom.isConnected || null === Hm) return;
        const {
          doc: xm,
          selection: Am
        } = dm.state, {
          head: Dm
        } = Am.main, Bm = xm.lineAt(Dm), Pm = {
          text: (0, Xm.k)(dm.state).length > 0 ? xm.toString() : null,
          at: performance.now(),
          focused: dm.hasFocus,
          placed: HH(dm.state)
        };
        Um.current = {
          path: Hm,
          line: Bm.number,
          column: Dm - Bm.from,
          Gh: Pm
        }
      })), mm => {
        var xm;
        const Am = Um.current;
        !1 === (null === Am || void 0 === Am || null === (xm = Am.Gh) || void 0 === xm ? void 0 : xm.focused) && Am.path === Hm || mm.focus(), dm(mm)
      }
    }
    var BH = Um(6100),
      PH = Um(1471);

    function LH(mm, Hm) {
      const {
        t: Um
      } = (0, PH.I)();
      (0, Qm.e)("CodeEditorInsertText", (dm => {
        let {
          text: xm,
          focus: Am
        } = dm;
        const Dm = mm.current,
          Bm = null !== Dm && void 0 !== Dm && Dm.dom.isConnected ? function(mm, Hm) {
            if (!HH(mm)) return null;
            const {
              from: Um,
              to: dm
            } = mm.selection.main, xm = Um + Hm.length;
            return {
              changes: {
                from: Um,
                to: dm,
                insert: Hm
              },
              selection: {
                anchor: xm
              },
              effects: [jm.e.scrollIntoView(xm, {
                y: "center"
              }), Gm.of({
                from: Um,
                to: xm
              })],
              userEvent: "input"
            }
          }(Dm.state, xm) : null;
        null !== Dm && null !== Bm ? (Dm.dispatch(Bm), Am && Dm.focus(), setTimeout((() => {
          Dm.dom.isConnected && Dm.dispatch({
            effects: Gm.of(null)
          })
        }), 1500)) : (0, BH.g)(xm).then((() => {
          Hm({
            message: Um("codeEditorWorld:pickCopied", {
              coords: xm
            }),
            type: "success"
          })
        }), (mm => {
          console.error("Pick could not copy the coordinates", mm), Hm({
            message: Um("codeEditorWorld:pickPlaceCursor", {
              coords: xm
            }),
            type: "warning"
          })
        }))
      }))
    }
    var FH = Um(43374);

    function hH(mm, Hm) {
      var Um;
      if ("ExportDeclaration" === mm.name) {
        var dm;
        const Um = null !== (dm = mm.getChild("FunctionDeclaration")) && void 0 !== dm ? dm : mm.getChild("VariableDeclaration");
        return Um ? hH(Um, Hm) : []
      }
      if ("FunctionDeclaration" === mm.name || "VariableDeclaration" === mm.name) return mm.getChildren("VariableDefinition");
      const xm = "ExpressionStatement" === mm.name ? null === (Um = mm.getChild("AssignmentExpression")) || void 0 === Um ? void 0 : Um.firstChild : null;
      return "VariableName" === (null === xm || void 0 === xm ? void 0 : xm.name) ? [xm] : "MemberExpression" === (null === xm || void 0 === xm ? void 0 : xm.name) && "globalThis." === Hm(xm.from, xm.from + 11) && xm.lastChild ? [xm.lastChild] : []
    }
    var bH = Um(43285);
    const aH = 3e3;

    function kH(mm) {
      return mm >= 10 ? 5 * Math.round(mm / 5) : Math.max(1, Math.round(mm))
    }

    function RH(mm) {
      return mm < 10 ? Math.round(10 * mm) / 10 : mm < 1e3 ? Math.round(mm) : 100 * Math.round(mm / 100)
    }

    function lH(mm) {
      const Hm = Math.floor(mm / 1e3);
      return Hm < 60 ? {
        unit: "s",
        count: Hm
      } : {
        unit: "min",
        count: Math.floor(Hm / 60)
      }
    }
    var IH = Um(10259),
      NH = Um(1511);

    function sH(mm, Hm) {
      return (0, PH.F)(NH.f.get().getCurrentLanguageCode(), mm, Hm)
    }

    function pH() {
      return NH.f.get().getCurrentLanguageCode() === NH.d.ENGLISH ? IH.o : new Map
    }

    function MH(mm, Hm) {
      let {
        agoMs: Um
      } = mm;
      if (null === Um || Um < 1e3) return Hm("codeEditorWhatRan:justNow");
      const {
        unit: dm,
        count: xm
      } = lH(Um);
      return Hm("s" === dm ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(xm)
      })
    }

    function KH(mm, Hm) {
      let {
        errors: Um
      } = mm;
      return 1 === Um ? Hm("codeEditorConsole:activityErrorsOne") : Hm("codeEditorConsole:activityErrors", {
        count: String(Um)
      })
    }

    function QH(mm, Hm) {
      let {
        ms: Um
      } = mm;
      const dm = RH(Um);
      return dm < 1e3 ? Hm("codeEditorWhatRan:msTotal", {
        ms: String(dm)
      }) : Hm("codeEditorWhatRan:secondsTotal", {
        seconds: (dm / 1e3).toFixed(1)
      })
    }

    function qH(mm, Hm) {
      let Um;
      return "waiting" === mm.state ? Hm("codeEditorWhatRan:notYet") : (Um = "running" === mm.state ? Hm("codeEditorWhatRan:running", {
        count: String(kH(mm.perSecond))
      }) : 1 === mm.runs ? Hm("codeEditorWhatRan:ranOnce", {
        ago: MH(mm, Hm)
      }) : Hm("codeEditorWhatRan:ranTimes", {
        count: String(mm.runs),
        ago: MH(mm, Hm)
      }), Um = Hm("codeEditorWhatRan:withTotal", {
        label: Um,
        total: QH(mm, Hm)
      }), mm.errors > 0 ? Hm("codeEditorWhatRan:withErrors", {
        label: Um,
        errors: KH(mm, Hm)
      }) : Um)
    }

    function cH(mm, Hm, Um) {
      const dm = Um.get(mm);
      return void 0 === dm ? Hm("codeEditorWhatRan:waitsForUnknown") : Hm("codeEditorWhatRan:waitsFor", {
        when: dm
      })
    }
    const vH = 1e3,
      XH = 3e3,
      tH = tm.E.define(),
      jH = tm.H.define({
        create: () => null,
        update(mm, Hm) {
          for (const Um of Hm.effects) Um.is(tH) && (mm = Um.value);
          return mm
        }
      });

    function ZH(mm) {
      var Hm;
      return JSON.stringify(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
        let {
          callback: Hm,
          state: Um,
          runs: dm,
          errors: xm,
          ms: Am,
          fresh: Dm,
          perSecond: Bm,
          agoMs: Pm
        } = mm;
        return [Hm, Um, dm, xm, RH(Am), Dm, kH(Bm), null === Pm ? null : lH(Pm)]
      }))) && void 0 !== Hm ? Hm : null)
    }

    function CH(mm) {
      var Hm;
      let {
        source: Um,
        now: dm
      } = mm;
      const {
        activity: xm,
        runs: Am
      } = Um.getState();
      return null === xm || "notStarted" === (null === (Hm = (0, FH.i)(Am)) || void 0 === Hm ? void 0 : Hm.verdict) ? null : function(mm, Hm) {
        const Um = Math.max(1, mm.windowMs / 1e3);
        return mm.callbacks.filter((mm => {
          let {
            callback: Hm
          } = mm;
          return Hm !== bH.j
        })).map((mm => {
          let {
            callback: dm,
            runs: xm,
            recentRuns: Am,
            errors: Dm,
            ms: Bm,
            lastRanAt: Pm
          } = mm;
          const Lm = null === Pm ? null : Math.max(0, Hm - Pm),
            Fm = Am / Um;
          let hm = "waiting";
          return null !== Lm && (hm = Fm > 1 ? "running" : "ran"), {
            callback: dm,
            state: hm,
            runs: xm,
            errors: Dm,
            ms: Bm,
            fresh: null !== Lm && Lm <= aH,
            perSecond: Fm,
            agoMs: Lm
          }
        }))
      }(xm, dm())
    }

    function nH(mm) {
      return jm.l.fromClass(class {
        constructor(Hm) {
          this.view = Hm, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = ZH(Hm.state.field(jH)), this.unsubscribe = mm.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), vH)
        }
        refresh() {
          let Hm = CH(mm);
          const Um = this.view.state.field(jH);
          null === Hm && null !== Um ? (this.clearedAt ??= mm.now(), mm.now() - this.clearedAt < XH && (Hm = Um)) : this.clearedAt = null;
          const dm = ZH(Hm);
          dm !== this.shown && (this.shown = dm, this.view.dispatch({
            effects: tH.of(Hm)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class oH extends jm.p {
      constructor(mm, Hm) {
        super(), this.text = mm, this.className = Hm
      }
      eq(mm) {
        return mm.text === this.text && mm.className === this.className
      }
      toDOM() {
        const mm = document.createElement("span");
        return mm.className = this.className, mm.textContent = this.text, mm
      }
    }
    class zH extends jm.p {
      constructor(mm, Hm) {
        super(), this.title = mm, this.text = Hm
      }
      eq(mm) {
        return mm.title === this.title && mm.text === this.text
      }
      toDOM() {
        const mm = document.createElement("div");
        mm.className = "WhatRanWaitingBox";
        const Hm = document.createElement("strong");
        return Hm.textContent = this.title, mm.append(Hm, ` ${this.text}`), mm
      }
    }

    function JH(mm) {
      let {
        state: Hm,
        fresh: Um,
        errors: dm
      } = mm;
      return `WhatRan-${Hm}${Um?" WhatRanFresh":""}${dm>0?" WhatRanErrors":""}`
    }

    function uH(mm, Hm) {
      let {
        translate: Um,
        plainWords: dm
      } = Hm;
      const xm = mm.field(jH);
      if (null === xm) return jm.b.none;
      const Am = new Map(xm.map((mm => [mm.callback, mm]))),
        Dm = (Hm, Um) => mm.sliceDoc(Hm, Um),
        Bm = dm(),
        Pm = [];
      for (const {
          callback: Lm,
          from: Fm,
          to: hm
        }
        of
        function(mm, Hm, Um) {
          const dm = new Map;
          for (let xm = mm.topNode.firstChild; null !== xm; xm = xm.nextSibling)
            for (const mm of hH(xm, Hm)) {
              const Am = Hm(mm.from, mm.to);
              Um.has(Am) && (dm.delete(Am), dm.set(Am, {
                callback: Am,
                from: xm.from,
                to: xm.to
              }))
            }
          return [...dm.values()]
        }((0, em.hb)(mm), Dm, new Set(Am.keys()))) {
        const Hm = Am.get(Lm),
          dm = JH(Hm),
          xm = jm.b.line({
            class: `WhatRanLine ${dm}`
          }),
          Dm = mm.doc.lineAt(Fm),
          bm = mm.doc.lineAt(hm);
        for (let Um = Dm.number; Um <= bm.number; Um++) Pm.push(xm.range(mm.doc.line(Um).from));
        const am = new oH(qH(Hm, Um), `WhatRanLabel ${dm}`);
        if (Pm.push(jm.b.widget({
            widget: am,
            side: 1
          }).range(Dm.to)), "waiting" === Hm.state) {
          const mm = new zH(Um("codeEditorWhatRan:waitingTitle"), cH(Lm, Um, Bm));
          Pm.push(jm.b.widget({
            widget: mm,
            block: !0,
            side: 2
          }).range(Dm.to))
        }
      }
      return jm.b.set(Pm, !0)
    }

    function TH(mm) {
      return tm.H.define({
        create: Hm => uH(Hm, mm),
        update: (Hm, Um) => Um.state.field(jH) !== Um.startState.field(jH, !1) || Um.docChanged || (0, em.hb)(Um.state) !== (0, em.hb)(Um.startState) ? uH(Um.state, mm) : Hm,
        provide: mm => jm.e.KH.from(mm)
      })
    }
    var eH = Um(55401);
    const SH = "#e45649",
      rH = "#383a42",
      gH = "#696c77",
      yH = "#986801",
      EH = "#e5e5e6",
      VH = "#fafafa",
      WH = "#eaeaeb",
      OH = "#526fff",
      fH = jm.e.theme({
        "&": {
          color: rH,
          backgroundColor: VH
        },
        ".cm-content": {
          caretColor: OH
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: OH
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: rH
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
          backgroundColor: VH,
          color: gH,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: EH
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: WH
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: WH,
          borderBottomColor: WH
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: EH,
            color: rH
          }
        }
      }, {
        dark: !1
      }),
      GH = em.b.define([{
        tag: eH.i.keyword,
        color: "#a626a4"
      }, {
        tag: [eH.i.name, eH.i.deleted, eH.i.character, eH.i.propertyName, eH.i.macroName],
        color: SH
      }, {
        tag: [eH.i.function(eH.i.variableName), eH.i.labelName],
        color: "#4078f2"
      }, {
        tag: [eH.i.color, eH.i.constant(eH.i.name), eH.i.standard(eH.i.name)],
        color: yH
      }, {
        tag: [eH.i.definition(eH.i.name), eH.i.separator],
        color: rH
      }, {
        tag: [eH.i.typeName, eH.i.className, eH.i.number, eH.i.changed, eH.i.annotation, eH.i.modifier, eH.i.self, eH.i.namespace],
        color: "#c18401"
      }, {
        tag: [eH.i.operator, eH.i.operatorKeyword, eH.i.url, eH.i.escape, eH.i.regexp, eH.i.link, eH.i.special(eH.i.string)],
        color: "#0184bc"
      }, {
        tag: [eH.i.meta, eH.i.comment],
        color: gH
      }, {
        tag: eH.i.strong,
        fontWeight: "bold"
      }, {
        tag: eH.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: eH.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: eH.i.link,
        color: gH,
        textDecoration: "underline"
      }, {
        tag: eH.i.heading,
        fontWeight: "bold",
        color: SH
      }, {
        tag: [eH.i.atom, eH.i.bool, eH.i.special(eH.i.variableName)],
        color: yH
      }, {
        tag: [eH.i.processingInstruction, eH.i.string, eH.i.inserted],
        color: "#50a14f"
      }, {
        tag: eH.i.invalid,
        color: "#000000"
      }]),
      wH = [fH, (0, em.bb)(GH)];
    var YH = Um(43397),
      iH = Um(55522);
    const mU = Am.i.define(),
      HU = Am.j.define({
        create: () => !1,
        update(mm, Hm) {
          for (const Um of Hm.effects) Um.is(mU) && (mm = Um.value);
          return mm
        }
      }),
      UU = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function dU(mm, Hm) {
      return [HU, Am.k.fromClass(class {
        constructor(mm) {
          this.view = mm, this.onDown = mm => {
            const Hm = mm.target instanceof Element && null !== mm.target.closest(".cm-tooltip");
            0 !== mm.button || Hm || this.view.state.field(HU) || this.view.dispatch({
              effects: mU.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(HU) && this.view.dispatch({
              effects: mU.of(!1)
            })
          }, mm.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Am.q.compute(["selection", HU], (Um => function(mm, Hm, Um) {
        const dm = mm.selection.main;
        return dm.empty || mm.field(HU) || mm.sliceDoc(dm.from, dm.to).trim().length < 2 ? null : {
          pos: dm.from,
          above: !0,
          create: mm => {
            const dm = document.createElement("div");
            dm.className = "CodeSelectionActions", dm.setAttribute("role", "toolbar"), dm.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: xm,
                label: Am
              }
              of UU) {
              if (!Um && "explain" !== xm) continue;
              const Dm = document.createElement("button");
              Dm.type = "button", Dm.textContent = Am, "change" !== xm && (Dm.title = iH.b, Dm.dataset.asksAi = "true"), Dm.addEventListener("mousedown", (mm => {
                mm.preventDefault()
              })), Dm.addEventListener("click", (() => {
                const Um = mm.state.selection.main;
                if (Um.empty) return;
                const dm = {
                  action: xm,
                  path: Hm,
                  fromLine: mm.state.doc.lineAt(Um.from).number,
                  toLine: mm.state.doc.lineAt(Um.to > Um.from && mm.state.doc.lineAt(Um.to).from === Um.to ? Um.to - 1 : Um.to).number,
                  text: mm.state.sliceDoc(Um.from, Um.to)
                };
                nm.l.Oh("WorldCodeAiSelection", dm), mm.dispatch({
                  selection: {
                    anchor: Um.to
                  }
                })
              })), dm.appendChild(Dm)
            }
            return {
              dom: dm
            }
          }
        }
      }(Um, mm, Hm)))]
    }
    var xU = Um(43367);
    const AU = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      DU = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function BU(mm, Hm) {
      const Um = mm[Hm];
      let dm = "",
        xm = !1,
        Am = Hm + 1;
      for (; Am < mm.length && mm[Am] !== Um && ("`" === Um || "\n" !== mm[Am]);)
        if ("\\" !== mm[Am]) "`" === Um && "$" === mm[Am] && "{" === mm[Am + 1] && (xm = !0), xm || (dm += mm[Am]), Am++;
        else {
          var Dm;
          const Hm = null !== (Dm = mm[Am + 1]) && void 0 !== Dm ? Dm : "";
          var Bm;
          xm || (dm += null !== (Bm = DU[Hm]) && void 0 !== Bm ? Bm : Hm), Am += 2
        } return {
        end: Am + 1,
        text: dm,
        dynamic: xm
      }
    }

    function PU(mm) {
      const Hm = [],
        Um = new Map,
        dm = [];
      let xm = 1,
        Am = 0;
      for (; Am < mm.length;) {
        const Bm = mm[Am];
        if ("\n" === Bm) xm++, Am++;
        else if ("/" === Bm && "/" === mm[Am + 1]) Am = mm.indexOf("\n", Am), Am = -1 === Am ? mm.length : Am;
        else if ("/" === Bm && "*" === mm[Am + 1]) {
          const Hm = mm.indexOf("*/", Am + 2),
            Um = -1 === Hm ? mm.length : Hm + 2;
          xm += mm.slice(Am, Um).split("\n").length - 1, Am = Um
        } else if ("'" === Bm || '"' === Bm || "`" === Bm) {
          const {
            end: Hm
          } = BU(mm, Am);
          xm += mm.slice(Am, Hm).split("\n").length - 1, Am = Hm
        } else if ("{" === Bm) dm.push(Am++);
        else if ("}" === Bm) {
          const mm = dm.pop();
          void 0 !== mm && Um.set(mm, Am), Am++
        } else {
          var Dm;
          AU.lastIndex = Am;
          if (!(/[\w$.]/.test(null !== (Dm = mm[Am - 1]) && void 0 !== Dm ? Dm : "") ? null : AU.exec(mm))) {
            Am++;
            continue
          }
          const Um = AU.lastIndex,
            dm = mm[Um],
            Bm = "'" === dm || '"' === dm || "`" === dm ? BU(mm, Um).text : "";
          Hm.push({
            pos: Am,
            line: xm,
            literal: "" === Bm ? null : Bm
          }), Am = Um
        }
      }
      return {
        code: mm,
        logCalls: Hm,
        closingBrace: Um
      }
    }

    function LU(mm, Hm) {
      const Um = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${dm=Hm,dm.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var dm;
      const xm = [...mm.matchAll(Um)];
      if (1 !== xm.length) return;
      const {
        index: Am
      } = xm[0];
      return {
        line: mm.slice(0, Am).split("\n").length,
        index: Am,
        end: Am + xm[0][0].length
      }
    }

    function FU(mm, Hm) {
      var Um;
      return null === (Um = LU(mm, Hm)) || void 0 === Um ? void 0 : Um.line
    }

    function hU(mm, Hm) {
      const Um = LU(mm.code, Hm);
      if (!Um) return;
      const dm = mm.code.indexOf("\n", mm.code.indexOf("\n", Um.end) + 1),
        xm = -1 === dm ? mm.code.length : dm;
      for (const [Am, Dm] of mm.closingBrace)
        if (Am >= Um.end && Am < xm) return {
          from: Am,
          to: Dm
        }
    }

    function bU(mm, Hm, Um, dm) {
      const xm = new Map;
      for (const Dm of new Set([...dm, Um])) {
        const Hm = hU(mm, Dm);
        Hm && xm.set(Dm, Hm)
      }
      if (Um !== bH.j && !xm.has(Um)) return;
      const Am = mm.logCalls.filter((mm => {
        if (null !== mm.literal && !Hm.startsWith(`"${mm.literal}`)) return !1;
        for (const [Hm, dm] of xm)
          if (Hm !== Um && mm.pos > dm.from && mm.pos < dm.to) return !1;
        return !0
      }));
      return 1 === Am.length ? Am[0].line : void 0
    }

    function aU(mm) {
      var Hm;
      const Um = mm.runs.at(-1);
      return "pending" === (null === Um || void 0 === Um ? void 0 : Um.verdict) ? null : null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : 0
    }

    function kU(mm, Hm) {
      return "notStarted" === mm.kind || "notStarted" !== (null === Hm || void 0 === Hm ? void 0 : Hm.verdict) && ("error" === mm.kind || "log" === mm.kind)
    }

    function RU(mm, Hm, Um) {
      const dm = (0, bH.r)(mm.kind);
      return {
        line: Hm,
        kind: dm ? "error" : "log",
        anchor: Um,
        ...void 0 !== mm.callback ? {
          callback: mm.callback
        } : {},
        text: dm ? (0, xU.d)(mm.text).text : mm.text,
        raw: mm.text,
        count: mm.count,
        lastAt: mm.lastAt,
        emptyValue: dm && /\b(?:undefined|null)\b/.test(mm.text),
        entryIds: [mm.id]
      }
    }

    function lU(mm) {
      return ("error" === mm.kind ? 2 : 0) + ("line" === mm.anchor ? 1 : 0)
    }

    function IU(mm, Hm, Um, dm) {
      var xm;
      const Am = mm.runs.at(-1),
        Dm = null !== (xm = null === Am || void 0 === Am ? void 0 : Am.callbacks) && void 0 !== xm ? xm : [],
        Bm = new Map,
        Pm = mm => {
          const Hm = Bm.get(mm.line);
          Bm.set(mm.line, Hm ? function(mm, Hm) {
            const [Um, dm] = lU(Hm) > lU(mm) || lU(Hm) === lU(mm) && Hm.lastAt >= mm.lastAt ? [Hm, mm] : [mm, Hm];
            return {
              ...Um,
              count: Um.kind === dm.kind ? Um.count + dm.count : Um.count,
              lastAt: Math.max(Um.lastAt, dm.lastAt),
              entryIds: [...Um.entryIds, ...dm.entryIds]
            }
          }(Hm, mm) : mm)
        };
      let Lm;
      for (const Fm of function(mm) {
          const Hm = aU(mm);
          return mm.entries.filter((mm => mm.runId === Hm))
        }(mm)) {
        if (!kU(Fm, Am) || !((0, bH.r)(Fm.kind) ? dm.errors : dm.logs)) continue;
        if (Fm.location) {
          Fm.location.path === Hm && Pm(RU(Fm, Fm.location.line, "line"));
          continue
        }
        const mm = Fm.codeBlock && Hm === YH.b ? bH.j : Fm.callback;
        if (void 0 === mm) continue;
        if ("log" === Fm.kind) {
          Lm ??= PU(Um);
          const Hm = bU(Lm, Fm.text, mm, Dm);
          void 0 !== Hm && Pm(RU(Fm, Hm, "line"));
          continue
        }
        const xm = mm === bH.j ? void 0 : FU(Um, mm);
        void 0 !== xm && Pm(RU(Fm, xm, "callback"))
      }
      return [...Bm.values()].sort(((mm, Hm) => mm.line - Hm.line))
    }

    function NU(mm, Hm) {
      return (0, PH.F)(NH.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${mm}`, Hm)
    }

    function sU(mm, Hm, Um) {
      const dm = document.createElement(mm);
      return dm.className = Hm, Um.appendChild(dm), dm
    }
    class pU {
      constructor(mm) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const Hm = sU("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = sU("strong", "cm-codeNotePopoverTitle", Hm);
        const Um = sU("button", "cm-codeNotePopoverClose", Hm);
        Um.type = "button", Um.textContent = "\xd7", Um.setAttribute("aria-label", NU("close")), Um.addEventListener("mousedown", (mm => {
          mm.preventDefault()
        })), Um.addEventListener("click", mm), this.value = sU("pre", "cm-codeNotePopoverValue", this.dom), this.count = sU("div", "cm-codeNotePopoverCount", this.dom), this.where = sU("div", "cm-codeNotePopoverWhere", this.dom), this.stale = sU("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = NU("stale"), this.raw = sU("details", "cm-codeNotePopoverRaw", this.dom), sU("summary", "", this.raw).textContent = NU("raw"), this.rawText = sU("pre", "", this.raw)
      }
      show(mm) {
        var Hm;
        const Um = "error" === mm.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Um), this.title.textContent = Um ? mm.text : NU("logTitle"), this.value.hidden = Um, this.value.textContent = Um ? "" : mm.text, this.count.hidden = mm.count < 2, this.count.textContent = NU(Um ? "happened" : "printed", {
          count: String(mm.count)
        }), this.where.textContent = NU(function(mm) {
          return "log" === mm.kind ? "whereLog" : "callback" === mm.anchor ? "whereCallback" : mm.emptyValue ? "whereEmpty" : "whereLine"
        }(mm), {
          callback: null !== (Hm = mm.callback) && void 0 !== Hm ? Hm : ""
        }), this.stale.hidden = !mm.stale, this.raw.hidden = !Um || mm.raw === mm.text, this.rawText.textContent = mm.raw
      }
    }
    const MU = 3,
      KU = 250,
      QU = new WeakMap,
      qU = tm.E.define(),
      cU = tm.E.define();

    function vU(mm, Hm, Um) {
      return Hm.notes.flatMap((dm => {
        const xm = function(mm, Hm, Um) {
          if (Um < 1 || Um > mm.lines) return null;
          const {
            from: dm,
            to: xm
          } = mm.line(Um);
          return {
            pos: Hm.mapPos(dm, 1),
            stale: !1 !== Hm.touchesRange(dm, xm)
          }
        }(Hm.ran, Hm.changes, dm.line);
        return xm ? [{
          ...dm,
          path: mm,
          lineNow: Um.lineAt(xm.pos).number,
          stale: xm.stale || Hm.lostEdits
        }] : []
      }))
    }

    function XU(mm) {
      return JSON.stringify(mm.map((mm => {
        let {
          line: Hm,
          kind: Um,
          anchor: dm,
          count: xm,
          text: Am
        } = mm;
        return [Hm, Um, dm, xm, Am]
      })))
    }
    class tU extends jm.p {
      constructor(mm, Hm) {
        super(), this.note = mm, this.toggle = Hm
      }
      eq(mm) {
        const [Hm, Um] = [this.note, mm.note];
        return Hm.line === Um.line && Hm.kind === Um.kind && Hm.anchor === Um.anchor && Hm.text === Um.text && Hm.count === Um.count && Hm.stale === Um.stale
      }
      toDOM() {
        const {
          note: mm
        } = this, Hm = document.createElement("span");
        Hm.className = `cm-codeNoteChip cm-codeNote-${mm.kind}`, Hm.classList.toggle("cm-codeNoteSomewhere", "callback" === mm.anchor), Hm.classList.toggle("cm-codeNoteStale", mm.stale), Hm.setAttribute("role", "button"), Hm.title = mm.text;
        const Um = document.createElement("span");
        if (Um.className = "cm-codeNoteChipText", Um.textContent = function(mm) {
            return "log" === mm.kind ? mm.text : (0, xU.d)(mm.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(mm), Hm.appendChild(Um), mm.count > 1) {
          const Um = document.createElement("span");
          Um.className = "cm-codeNoteChipCount", Um.textContent = `\xd7${mm.count}`, Hm.appendChild(Um)
        }
        return Hm.addEventListener("mousedown", (mm => {
          mm.preventDefault()
        })), Hm.addEventListener("click", (() => {
          this.toggle(mm.line)
        })), Hm
      }
    }
    class jU extends jm.i {
      constructor(mm) {
        super(), this.note = mm
      }
      eq(mm) {
        var Hm, Um, dm, xm, Am, Dm;
        return (null === (Hm = this.note) || void 0 === Hm ? void 0 : Hm.kind) === (null === (Um = mm.note) || void 0 === Um ? void 0 : Um.kind) && (null === (dm = this.note) || void 0 === dm ? void 0 : dm.anchor) === (null === (xm = mm.note) || void 0 === xm ? void 0 : xm.anchor) && (null === (Am = this.note) || void 0 === Am ? void 0 : Am.stale) === (null === (Dm = mm.note) || void 0 === Dm ? void 0 : Dm.stale)
      }
      toDOM() {
        const mm = document.createElement("span"),
          {
            note: Hm
          } = this;
        return mm.className = Hm ? `cm-codeNoteDot cm-codeNote-${Hm.kind}` : "cm-codeNoteDot", mm.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Hm || void 0 === Hm ? void 0 : Hm.anchor)), mm.classList.toggle("cm-codeNoteStale", !0 === (null === Hm || void 0 === Hm ? void 0 : Hm.stale)), mm
      }
    }

    function ZU(mm, Hm, Um) {
      var dm;
      if (!Hm.errors && !Hm.logs) return [];
      const xm = null !== (dm = QU.get(Um)) && void 0 !== dm ? dm : new Map;
      QU.set(Um, xm);
      const Am = tm.H.define({
          create(dm) {
            const Am = Um.getState(),
              Dm = aU(Am),
              Bm = xm.get(mm),
              Pm = {
                ran: dm.doc,
                changes: tm.ChangeSet.empty(dm.doc.length),
                lostEdits: !1
              };
            let Lm = Pm;
            Bm && Bm.runKey === Dm && (Lm = Bm.changes.apply(Bm.ran).eq(dm.doc) ? Bm : {
              ...Pm,
              lostEdits: !0
            });
            const Fm = null === Dm ? [] : IU(Am, mm, Lm.ran.toString(), Hm),
              hm = {
                runKey: Dm,
                ran: Lm.ran,
                changes: Lm.changes,
                lostEdits: Lm.lostEdits,
                notes: Fm,
                openLine: null
              };
            return {
              ...hm,
              placed: vU(mm, hm, dm.doc)
            }
          },
          update(Hm, Um) {
            let dm = Hm;
            Um.docChanged && (dm = {
              ...dm,
              changes: dm.changes.compose(Um.changes)
            });
            for (const mm of Um.effects)
              if (mm.is(qU)) {
                const {
                  runKey: Hm,
                  notes: xm
                } = mm.value, Am = Hm !== dm.runKey;
                Am && null !== dm.runKey && (dm = {
                  ...dm,
                  ran: Um.state.doc,
                  changes: tm.ChangeSet.empty(Um.state.doc.length),
                  lostEdits: !1
                }), dm = {
                  ...dm,
                  runKey: Hm,
                  notes: xm,
                  openLine: Am ? null : dm.openLine
                }
              } else mm.is(cU) && (dm = {
                ...dm,
                openLine: mm.value
              });
            return dm === Hm ? Hm : {
              ...dm,
              placed: vU(mm, dm, Um.state.doc)
            }
          },
          provide: mm => jm.ib.compute([mm], (Hm => {
            const {
              openLine: Um,
              placed: dm
            } = Hm.field(mm), xm = dm.find((mm => mm.line === Um));
            return xm ? {
              pos: Hm.doc.line(xm.lineNow).to,
              above: !1,
              create: Bm(xm.line)
            } : null
          }))
        }),
        Dm = new Map;

      function Bm(mm) {
        let Hm = Dm.get(mm);
        return Hm || (Hm = Hm => {
          const Um = new pU((() => {
              Hm.dispatch({
                effects: cU.of(null)
              })
            })),
            dm = Hm => {
              const dm = Hm.field(Am).placed.find((Hm => Hm.line === mm));
              dm && Um.show(dm)
            };
          return dm(Hm.state), {
            dom: Um.dom,
            update: mm => {
              dm(mm.state)
            }
          }
        }, Dm.set(mm, Hm)), Hm
      }
      const Pm = jm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.KH = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = mm => {
            const Hm = this.view.state.field(Am).openLine;
            this.view.dispatch({
              effects: cU.of(Hm === mm ? null : mm)
            })
          }, this.KH = this.chips(), this.unsubscribe = Um.subscribe((() => {
            this.schedule()
          }))
        }
        update(Hm) {
          const Um = Hm.state.field(Am);
          (Hm.docChanged || Hm.viewportChanged || Hm.startState.field(Am) !== Um) && (this.KH = this.chips()), Hm.docChanged && this.schedule(), xm.set(mm, Um)
        }
        destroy() {
          var mm;
          window.clearTimeout(null !== (mm = this.timer) && void 0 !== mm ? mm : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: mm
          } = this.view, Hm = [... function(mm, Hm, Um) {
            const dm = mm.filter(Hm).sort(((mm, Hm) => lU(Hm) - lU(mm) || mm.line - Hm.line));
            return new Set(dm.slice(0, Um))
          }(mm.field(Am).placed, (Hm => {
            const {
              from: Um,
              to: dm
            } = mm.doc.line(Hm.lineNow);
            return this.view.mUm.some((mm => mm.from <= dm && mm.to >= Um))
          }), MU)].map((Hm => jm.b.widget({
            widget: new tU(Hm, this.toggle),
            side: 1
          }).range(mm.doc.line(Hm.lineNow).to)));
          return jm.b.set(Hm, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), KU))
        }
        refresh() {
          const dm = Um.getState(),
            xm = aU(dm),
            Dm = this.view.state.field(Am),
            Bm = xm !== Dm.runKey && null !== Dm.runKey ? this.view.state.doc : Dm.ran,
            Pm = null === xm ? [] : IU(dm, mm, Bm.toString(), Hm);
          xm === Dm.runKey && XU(Pm) === XU(Dm.notes) || this.view.dispatch({
            effects: qU.of({
              runKey: xm,
              notes: Pm
            })
          })
        }
      }, {
        provide: mm => jm.e.KH.of((Hm => {
          var Um, dm;
          return null !== (Um = null === (dm = Hm.plugin(mm)) || void 0 === dm ? void 0 : dm.KH) && void 0 !== Um ? Um : jm.b.none
        }))
      });
      return [Am, Pm, (0, jm.E)({
        class: "cm-codeNotesGutter",
        markers: mm => {
          const {
            doc: Hm
          } = mm.state, Um = mm.state.field(Am).placed.map((mm => new jU(mm).range(Hm.line(mm.lineNow).from)));
          return tm.A.of(Um, !0)
        },
        initialSpacer: () => new jU(null),
        domEventHandlers: {
          mousedown: (mm, Hm, Um) => {
            const dm = ((mm, Hm) => {
              const {
                placed: Um,
                openLine: dm
              } = mm.state.field(Am), xm = Um.find((mm => mm.lineNow === Hm));
              return !!xm && (mm.dispatch({
                effects: cU.of(dm === xm.line ? null : xm.line)
              }), !0)
            })(mm, mm.state.doc.lineAt(Hm.from).number);
            return dm && Um.preventDefault(), dm
          }
        }
      })]
    }
    var CU = Um(43357);

    function nU(mm, Hm, Um) {
      const dm = Um || "\n",
        xm = mm.getSourceFile(Hm);
      (null === xm || void 0 === xm ? void 0 : xm.text) !== dm && (xm && mm.deleteFile(Hm), mm.createFile(Hm, dm))
    }
    const oU = new WeakMap;

    function zU(mm, Hm) {
      let Um;
      const dm = new Map;
      return xm => {
        var Am, Dm, Bm;
        null === (Am = Um) || void 0 === Am || Am.disconnect(), Um = new uU;
        const Pm = Um.whenVisible,
          Lm = mm.languageService.getCompletionsAtPosition(Hm, xm.pos, {}),
          Fm = mm.getSourceFile(Hm);
        if (!Lm) return {
          from: xm.pos,
          options: []
        };
        let hm = null !== (Dm = null === (Bm = Lm.optionalReplacementSpan) || void 0 === Bm ? void 0 : Bm.start) && void 0 !== Dm ? Dm : xm.pos;
        if (!Lm.optionalReplacementSpan) {
          const mm = xm.state.doc.sliceString(0, xm.pos);
          for (; hm > 0 && /[\w$]/.test(mm[hm - 1]);) hm--
        }
        const bm = Lm.entries.filter((mm => mm.kind !== Rm().ScriptElementKind.warning));
        return {
          from: hm,
          options: bm.map((Um => {
            var Am, Dm, Bm, Lm;
            const bm = null !== (Am = null === (Dm = Um.replacementSpan) || void 0 === Dm ? void 0 : Dm.start) && void 0 !== Am ? Am : hm,
              am = Um.replacementSpan ? Um.replacementSpan.start + Um.replacementSpan.length : xm.pos,
              km = null !== (Bm = Um.insertText) && void 0 !== Bm ? Bm : Um.name;
            let lm;
            const Im = () => (lm || mm.getSourceFile(Hm) !== Fm || (lm = mm.languageService.getCompletionEntryDetails(Hm, xm.pos, Um.name, {}, Um.source, {}, Um.data)), lm),
              Nm = {
                label: Um.name,
                info: () => {
                  var mm;
                  const Hm = Rm().displayPartsToString(null === (mm = Im()) || void 0 === mm ? void 0 : mm.documentation);
                  return Hm ? document.createTextNode(Hm) : null
                },
                apply: mm => {
                  mm.dispatch({
                    changes: {
                      from: bm,
                      to: am,
                      insert: km
                    },
                    selection: {
                      anchor: bm + km.length
                    }
                  })
                }
              };
            return oU.set(Nm, {
              details: Im,
              whenVisible: Pm,
              knownType: dm,
              typeKey: `${Um.name}\0${null!==(Lm=Um.source)&&void 0!==Lm?Lm:""}`
            }), Nm
          }))
        }
      }
    }
    const JU = {
      position: 80,
      render(mm) {
        const Hm = oU.get(mm);
        if (!Hm) return null;
        const Um = document.createElement("span");
        return Um.className = "cm-completionDetail", Um.textContent = Hm.knownType.get(Hm.typeKey) || "\xa0", Hm.whenVisible(Um, (() => {
          const mm = Hm.details();
          if (mm) {
            const dm = Rm().displayPartsToString(mm.displayParts);
            Hm.knownType.set(Hm.typeKey, dm), Um.textContent = dm || "\xa0"
          }
        })), Um
      }
    };
    class uU {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((mm => {
          for (const dm of mm) {
            var Hm, Um;
            if (dm.isIntersecting) null === (Hm = this.observer) || void 0 === Hm || Hm.unobserve(dm.target), null === (Um = this.callbacks.get(dm.target)) || void 0 === Um || Um()
          }
        })), this.whenVisible = (mm, Hm) => {
          this.observer ? (this.callbacks.set(mm, Hm), this.observer.observe(mm)) : Hm()
        }
      }
      disconnect() {
        var mm;
        null === (mm = this.observer) || void 0 === mm || mm.disconnect()
      }
    }
    var TU = Um(1361);
    const eU = new Set(["(", "{", "[", "<"]),
      SU = new Set([")", "}", "]", ">"]),
      rU = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function gU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Um(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = [];
        for (const xm of mm) {
          let mm;
          mm = "punctuation" === xm.kind ? rU.text : "parameterName" === xm.kind ? rU.parameterName : Hm, dm.push({
            str: xm.text,
            style: {
              color: mm,
              opacity: Um ? .5 : void 0
            }
          })
        }
        return dm
      }
      const dm = [];
      if (dm.push(...Um(mm.prefixDisplayParts, rU.text)), mm.parameters.length > 0) {
        dm.push("\n");
        for (let xm = 0; xm < mm.parameters.length; xm++) {
          const Am = mm.parameters[xm];
          dm.push("\t"), dm.push(...Um(Am.displayParts, rU.parameter, null !== Hm && xm !== Hm)), dm.push("\n")
        }
      }
      return dm.push(...Um(mm.suffixDisplayParts, rU.suffix)), mm.documentation && (dm.push("\n\n"), dm.push(...Um(mm.documentation, rU.docs))), dm
    }
    var yU = function(mm) {
      return mm[mm.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", mm[mm.DuplicateIdentifier = 2300] = "DuplicateIdentifier", mm
    }(yU || {});
    const EU = new Set([yU.DuplicateIdentifier]),
      VU = new Set([yU.VariableDefinedElsewhere]),
      WU = new Set([]),
      OU = "/index.js";

    function fU(mm) {
      return "/" + mm
    }

    function GU(mm) {
      return !!mm && ((0, Mm.p)(mm) || (0, Mm.n)(mm))
    }

    function wU(mm, Hm, Um) {
      return () => {
        let dm = [...Hm.languageService.getSemanticDiagnostics(Um), ...Hm.languageService.getSyntacticDiagnostics(Um)];
        return dm = dm.filter((mm => !(0, qm.L)(mm.start) && !(0, qm.L)(mm.length) && !EU.has(mm.code))), mm || (dm = dm.filter((mm => !VU.has(mm.code)))), dm.map((mm => ({
          from: mm.start,
          to: mm.start + mm.length,
          message: "string" === typeof mm.messageText ? mm.messageText : mm.messageText.messageText,
          severity: WU.has(mm.code) ? "warning" : "error"
        })))
      }
    }

    function YU(mm) {
      return Hm => {
        const Um = document.createElement("div");
        Um.className = "CodeEditorTooltip";
        let dm = !1;
        return queueMicrotask((() => {
          dm || (Bm.render((0, TU.jsx)(bm.d, {
            text: mm
          }), Um), Hm.requestMeasure())
        })), {
          dom: Um,
          destroy() {
            dm = !0, queueMicrotask((() => {
              Bm.unmountComponentAtNode(Um)
            }))
          }
        }
      }
    }

    function iU(mm, Hm, Um) {
      return dm => {
        var xm;
        if (!Hm) return [];
        const Am = null === (xm = dm.selection.ub[0]) || void 0 === xm ? void 0 : xm.head;
        if (void 0 === Am) return [];
        const Dm = mm.languageService.getSignatureHelpItems(Um, Am, {});
        if (!Dm || !Dm.items.length) return [];
        const Bm = Dm.applicableSpan.start - Dm.items[0].prefixDisplayParts.map((mm => mm.text)).join("").length,
          Pm = Dm.applicableSpan.start,
          Lm = dm.doc.lineAt(Am),
          Fm = Lm.from,
          hm = Math.min(Lm.to, Am);
        let bm, am;
        return Bm < Fm ? (bm = Fm, am = hm) : (bm = Bm, am = Pm), [{
          pos: bm,
          end: am,
          above: !1,
          create: YU(gU(Dm.items[0], Dm.argumentIndex))
        }]
      }
    }

    function md(mm, Hm) {
      return (Um, dm, xm) => {
        const Am = mm.languageService.getQuickInfoAtPosition(Hm, dm);
        if (!Am) return [];
        const Dm = Am.textSpan.start,
          Bm = Am.textSpan.start + Am.textSpan.length;
        if (dm < Dm || dm >= Bm) return [];
        if (Am.kind === Rm().ScriptElementKind.memberFunctionElement || Am.kind === Rm().ScriptElementKind.variableElement && "declare" === Am.kindModifiers) {
          const mm = Am.displayParts.findIndex((mm => "space" === mm.kind)); - 1 !== mm && (Am.displayParts = Am.displayParts.slice(mm));
          const Hm = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Um = Am.displayParts.findIndex((mm => "punctuation" === mm.kind && "(" === mm.text)); - 1 !== Um && (Hm.prefixDisplayParts = Am.displayParts.slice(0, Um + 1), Am.displayParts = Am.displayParts.slice(Um + 1));
          const dm = Am.displayParts.findLastIndex((mm => "punctuation" === mm.kind && ")" === mm.text)); - 1 !== dm && (Hm.suffixDisplayParts = Am.displayParts.slice(dm), Am.displayParts = Am.displayParts.slice(0, dm));
          let xm = 0,
            Pm = [];
          for (const Dm of Am.displayParts)
            if (eU.has(Dm.text) ? xm++ : SU.has(Dm.text) && xm--, "lineBreak" !== Dm.kind) {
              if ("space" === Dm.kind) {
                if (0 === Pm.length) continue;
                Pm.push({
                  kind: "space",
                  text: " "
                })
              } else Pm.push(Dm);
              0 === xm && "," === Dm.text && (Hm.parameters.push({
                displayParts: Pm
              }), Pm = [])
            } return Pm.length > 0 && Hm.parameters.push({
            displayParts: Pm
          }), Hm.documentation = Am.documentation, [{
            pos: Dm,
            end: Bm,
            above: !0,
            create: YU(gU(Hm))
          }]
        }
        const Pm = [];
        for (const mm of Am.displayParts) Pm.push({
          str: mm.text,
          style: {
            color: rU.text
          }
        });
        if (Am.documentation) {
          Pm.push("\n\n");
          for (const mm of Am.documentation) Pm.push({
            str: mm.text,
            style: {
              color: rU.docs
            }
          })
        }
        return [{
          pos: Dm,
          end: Bm,
          above: !0,
          create: YU(Pm)
        }]
      }
    }
    const Hd = {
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
      semicolons: Rm().SemicolonPreference.Insert
    };
    const Ud = Am.i.define(),
      dd = {
        lineNumbers: !0,
        tabSize: 4
      };

    function xd(mm) {
      let {
        isLobbyCode: Hm,
        code: Um,
        onChange: Bm,
        canEditCode: bm,
        setTemporaryMessage: km,
        onEscape: qm,
        showTooltips: Wm,
        lightMode: Om,
        collabState: Gm,
        onRemoteDocChange: wm,
        files: Ym,
        activePath: im,
        pluginName: HH,
        pluginFile: UH,
        pluginSource: dH,
        setActiveDocReplacer: AH,
        showAiHints: BH,
        canAiChangeCode: PH = bm,
        consoleStore: FH
      } = mm;
      const [hH, bH] = (0, Dm.useState)(null), aH = null === Gm || void 0 === Gm ? void 0 : Gm.version, kH = null === Gm || void 0 === Gm ? void 0 : Gm.clientID, RH = (0, Dm.useRef)({
        isLobbyCode: Hm,
        files: Ym,
        code: Um,
        activePath: im
      }), lH = (0, Dm.useRef)(wm);
      lH.current = wm;
      const IH = (0, Dm.useRef)(null),
        NH = (0, Dm.useRef)(Gm);
      NH.current = Gm;
      const MH = (0, Dm.useRef)(null),
        KH = (0, Dm.useRef)(null),
        QH = (0, Dm.useRef)(null),
        qH = (0, Dm.useRef)(qm);
      qH.current = qm;
      const cH = (0, Dm.useRef)(Um);
      cH.current = Um;
      const vH = (0, Dm.useRef)(dH);
      vH.current = dH;
      const [XH] = (0, CU.v)(CU.m), [tH] = (0, CU.v)(CU.q), [ZH] = (0, CU.v)(CU.u), oH = function(mm, Hm, Um, dm) {
        return Um ? `/plugin-preview/${Um}/${null!==dm&&void 0!==dm?dm:"index.ts"}` : mm ? fU(null !== Hm && void 0 !== Hm ? Hm : pm.f) : OU
      }(Hm, im, HH, UH);
      (0, Dm.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: mm,
            files: Hm,
            code: Um,
            activePath: dm
          } = RH.current, xm = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Rm().ModuleKind.ESNext,
            moduleResolution: Rm().ModuleResolutionKind.Bundler,
            target: Rm().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(sm.g).map((mm => [mm.specifier, [mm.typesVfsPath]])))
            }
          }, Am = new Map, Dm = [];
          if (mm) {
            const mm = null !== Hm && void 0 !== Hm ? Hm : {
              [pm.f]: Um || "\n"
            };
            for (const [Hm, Um] of Object.entries(mm)) {
              const mm = fU(Hm);
              Am.set(mm, Um || "\n"), Dm.push(mm)
            }
            const xm = fU(null !== dm && void 0 !== dm ? dm : pm.f);
            Am.has(xm) ? Am.set(xm, Um || "\n") : (Am.set(xm, Um || "\n"), Dm.push(xm)), Am.set("/node_modules/@bloxd/index.d.ts", Fm.default), Dm.push("/node_modules/@bloxd/index.d.ts");
            for (const Hm of Object.values(sm.g)) {
              Am.set(Hm.typesVfsPath, Hm.types), Dm.push(Hm.typesVfsPath);
              for (const [mm, Um] of Object.entries(Hm.files)) {
                const dm = `/plugin-preview/${Hm.name}/${mm}`;
                Am.set(dm, Um || "\n"), Dm.push(dm)
              }
            }
          } else Am.set(OU, Um || "\n"), Dm.push(OU);
          Am.set("/globals.d.ts", mm ? Lm.d : Pm.b), Am.set("/lib.d.ts", hm.e), Dm.push("/globals.d.ts", "/lib.d.ts");
          const Bm = am.d(Am),
            bm = am.f(Bm, Dm, Rm(), xm);
          bH({
            Fb: bm,
            fsMap: Am
          })
        }()
      }), []), (0, Dm.useEffect)((() => {
        var mm, dm;
        if (!hH || !Hm) return;
        const {
          Fb: xm,
          fsMap: Am
        } = hH;
        if (function(mm, Hm, Um) {
            const dm = new Set;
            for (const [xm, Am] of Object.entries(Um)) {
              const Um = fU(xm);
              dm.add(Um);
              const Dm = Am || "\n";
              Hm.get(Um) !== Dm && (Hm.set(Um, Dm), nU(mm, Um, Dm))
            }
            for (const xm of [...Hm.keys()]) "/globals.d.ts" === xm || "/lib.d.ts" === xm || xm.startsWith("/node_modules/") || xm.startsWith("/plugin-preview/") || dm.has(xm) || (Hm.delete(xm), mm.getSourceFile(xm) && mm.deleteFile(xm))
          }(xm, Am, null !== Ym && void 0 !== Ym ? Ym : {
            [pm.f]: Um || "\n"
          }), HH) return void nU(xm, oH, dH || "\n");
        const Dm = null !== (mm = null === (dm = IH.current) || void 0 === dm ? void 0 : dm.state.doc.toString()) && void 0 !== mm ? mm : Um;
        nU(xm, oH, Dm || "\n")
      }), [Ym, im, hH, HH, dH, oH, Um, Hm]), (0, Dm.useEffect)((() => {
        if (!hH) return;
        const {
          Fb: mm
        } = hH;
        nU(mm, oH, (HH ? dH : Um) || "\n")
      }), [Um, HH, dH, oH, hH]), (0, Dm.useEffect)((() => () => {
        KH.current && (KH.current(), KH.current = null)
      }), []), (0, Dm.useEffect)((() => (AH(((mm, Hm) => {
        if (HH) return !1;
        const Um = IH.current,
          dm = NH.current,
          xm = dm ? (0, Mm.u)(dm.docKey) : null;
        if (!Um || !dm || MH.current !== dm.clientID || mm !== xm) return !1;
        const Am = Um.state.doc.toString();
        return Am !== Hm && Um.dispatch({
          changes: {
            from: 0,
            to: Am.length,
            insert: Hm
          }
        }), !0
      })), () => {
        IH.current = null, MH.current = null, AH(null)
      })), [AH, HH]);
      const zH = Hm ? HH ? null : null !== im && void 0 !== im ? im : pm.f : YH.b,
        JH = DH(IH, zH);
      LH(IH, km), (0, Qm.e)("FormatCode", (() => {
        if (!hH || !IH.current || HH) return;
        const {
          Fb: mm,
          fsMap: Um
        } = hH, dm = mm.getSourceFile(oH).getFullText();
        let xm = 0;
        if (Hm && Ym)
          for (const [Hm, Bm] of Object.entries(Ym)) Hm !== (null !== im && void 0 !== im ? im : pm.f) && (xm += Bm.length);
        const Am = function(mm, Hm, Um, dm, xm) {
          const Am = mm.languageService.getFormattingEditsForDocument(dm, Hd);
          if (!Am.length) return cm.e.error("Code is already formatted.");
          Am.sort(((mm, Hm) => Hm.span.start - mm.span.start));
          let Dm = mm.getSourceFile(dm).getFullText();
          for (const Bm of Am) Dm = Dm.slice(0, Bm.span.start) + Bm.fP + Dm.slice(Bm.span.start + Bm.span.length);
          return Dm !== (Um ? (0, Km.n)(Dm, xm) : (0, Km.m)(Dm)) ? cm.e.error("Formatting the code will go beyond the character limit.") : cm.e.value(Dm)
        }(mm, 0, Hm, oH, xm);
        if (Am.isError()) return void km({
          message: Am.asError().message,
          type: "warning"
        });
        const Dm = Am.getValue();
        Dm && (IH.current.dispatch({
          changes: {
            from: 0,
            to: dm.length,
            insert: Dm
          },
          selection: {
            anchor: Dm.length
          }
        }), nU(mm, oH, Dm), Bm(Dm))
      }));
      const uH = (0, Dm.useMemo)((() => {
        if (!hH) return [];
        const {
          Fb: mm,
          fsMap: Um
        } = hH;
        ! function(mm, Hm, Um, dm) {
          if (mm.getSourceFile(Um)) return;
          const xm = dm || "\n";
          Hm.set(Um, xm), mm.createFile(Um, xm)
        }(mm, Um, oH, (HH ? vH.current : cH.current) || "\n");
        const Dm = Hm && GU(HH ? null !== UH && void 0 !== UH ? UH : "index.ts" : im),
          Bm = [(0, xm.e)({
            jsx: !1,
            typescript: Dm
          }), Am.f.highest(Am.e.domEventHandlers({
            keydown: mm => (mm.stopPropagation(), !1)
          })), Am.f.lowest(Am.e.domEventHandlers({
            keydown: mm => "Escape" === mm.key && (qH.current(), !0)
          })), (0, dm.b)({
            override: [zU(mm, oH)],
            addToOptions: [JU]
          }), jm.l.fromClass(class {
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
                (0, em.eb)(this.view.state, mm) || (0, em.F)(this.view, mm, Sm) || this.scheduleParse()
              }), rm))
            }
          }), ...mH, ...xH, Am.e.lineWrapping, Am.j.define({
            create: iU(mm, Wm, oH),
            update(Hm, Um) {
              const dm = Um.effects.some((mm => mm.is(Ud)));
              return Um.docChanged || Um.selection || dm ? (nU(mm, oH, Um.state.doc.toString()), iU(mm, Wm, oH)(Um.state)) : Hm
            },
            provide: mm => Am.q.computeN([mm], (Hm => Hm.field(mm)))
          }), (0, Am.m)(md(mm, oH)), (0, Im.i)(wU(Hm, mm, oH)), Am.k.fromClass(class {
            constructor(mm) {
              this.view = mm, this.searchPanel = null
            }
            update(mm) {
              const Hm = mm.view.dom.querySelector(".cm-search");
              if (Hm !== this.searchPanel) {
                if (this.searchPanel = Hm, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (mm => {
                  "Escape" === mm.key && (0, lm.c)(this.view), mm.stopPropagation()
                }))
              }
            }
          })];
        var Pm;
        Hm && !HH && ZH && Bm.push((Pm = {
          source: zm.d,
          now: Date.now,
          translate: sH,
          plainWords: pH
        }, [jH.init((() => CH(Pm))), nH(Pm), TH(Pm)])), BH && !HH && Bm.push(dU(Hm ? null !== im && void 0 !== im ? im : pm.f : YH.b, PH)), FH && !HH && Bm.push(ZU(Hm ? null !== im && void 0 !== im ? im : pm.f : YH.b, {
          errors: XH,
          logs: tH
        }, FH));
        const Lm = NH.current;
        if (Lm && !HH) {
          Bm.push(... function(mm, Hm, Um, dm, xm) {
            let Am = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Dm = (0, Mm.u)(Um),
              Bm = jm.l.fromClass(class {
                constructor(mm) {
                  this.view = mm, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = nm.l.subscribe("codeCollab", (mm => {
                    mm.docKey === Dm && mm.type === Mm.f.Updates && (mm.updates ? this.applyUpdates(mm.updates) : this.pull())
                  })), this.runToken = nm.l.subscribe("codeCollabRun", (mm => {
                    mm.docKey === Dm && (this.queuedRuns.push({
                      runId: mm.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, Xm.k)(this.view.state).length > 0) return;
                  const mm = Date.now() - zm.c / 2;
                  for (const {
                      runId: Hm,
                      queuedAt: Um
                    }
                    of this.queuedRuns) Um >= mm && Zm.gameBridge.send("sendCodeCollab", {
                    Ad: Mm.b.Run,
                    Dd: Dm,
                    Bd: Hm
                  });
                  this.queuedRuns = []
                }
                applyUpdates(mm) {
                  const Hm = JSON.parse(mm).map((mm => ({
                    clientID: mm.clientID,
                    changes: tm.ChangeSet.fromJSON(mm.changes)
                  })));
                  Hm.length > 0 && (this.view.dispatch((0, Xm.g)(this.view.state, Hm)), xm && xm(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(mm) {
                  Am && (mm.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const mm = (0, Xm.k)(this.view.state);
                  if (this.pushing || !mm.length) return;
                  const Hm = Date.now() - this.lastPushTime;
                  if (Hm < Tm) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Tm - Hm)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Jm);
                  const Um = (0, Xm.c)(this.view.state),
                    xm = mm.map((mm => ({
                      clientID: mm.clientID,
                      changes: mm.changes.toJSON()
                    }))),
                    Am = JSON.stringify(xm);
                  Am.length <= Mm.i ? Zm.gameBridge.send("sendCodeCollab", {
                    Ad: Mm.b.Push,
                    Dd: Dm,
                    Bd: Um,
                    Fd: Am
                  }) : (0, om.postJsonWithMetricsCookiesAndJsonResponse)(`${dm.gsUrl}/code/collab-push`, Cm.k["collab-push"].toBuffer({
                    gameNameWithVariation: dm.gameNameWithVariation,
                    lobbyName: dm.lobbyName,
                    docKey: Dm,
                    version: Um,
                    updates: Am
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
                  const mm = (0, Xm.c)(this.view.state);
                  (0, om.postJsonWithMetricsCookiesAndJsonResponse)(`${dm.gsUrl}/code/collab-pull`, Cm.k["collab-pull"].toBuffer({
                    gameNameWithVariation: dm.gameNameWithVariation,
                    lobbyName: dm.lobbyName,
                    docKey: Dm,
                    fromVersion: mm
                  }), {
                    retries: 1
                  }).then((mm => {
                    this.destroyed || (mm.fullDoc ? nm.l.Oh("codeCollabRejoin", {
                      docKey: Dm,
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
                  if (mm - this.lastCursorSent < um) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), um)));
                  this.lastCursorSent = mm;
                  const Hm = this.view.state.selection.main;
                  Zm.gameBridge.send("sendCodeCollab", {
                    Ad: Mm.b.Cursor,
                    Dd: Dm,
                    Rd: Hm.anchor,
                    ld: Hm.head
                  })
                }
                destroy() {
                  this.destroyed = !0, nm.l.unsubscribe(this.subToken), nm.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Xm.b)({
              startVersion: mm,
              clientID: Hm
            }), Bm]
          }(aH, kH, Lm.docKey, Lm.httpConfig, (mm => {
            var Hm;
            null === (Hm = lH.current) || void 0 === Hm || Hm.call(lH, mm)
          }), bm));
          const mm = function(mm, Hm) {
            const Um = (0, Mm.u)(mm);
            return {
              extensions: [fm],
              connect(mm) {
                if (Hm) {
                  const Um = Hm.map((mm => ym.of({
                    playerId: mm.playerId,
                    playerName: mm.playerName,
                    colour: mm.colour,
                    anchor: mm.anchor,
                    head: mm.head,
                    lastMoved: Date.now()
                  })));
                  Um.length > 0 && mm.dispatch({
                    effects: Um
                  })
                }
                const dm = nm.l.subscribe("codeCollab", (Hm => {
                    if (Hm.docKey === Um)
                      if (Hm.type === Mm.f.RemoteCursor) mm.dispatch({
                        effects: ym.of({
                          playerId: Hm.playerId,
                          playerName: Hm.playerName,
                          colour: Hm.colour,
                          anchor: Hm.anchor,
                          head: Hm.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Hm.type === Mm.f.Presence) {
                      const Um = JSON.parse(Hm.peers),
                        dm = new Set(Um.map((mm => mm.playerId))),
                        xm = mm.state.field(fm),
                        Am = [];
                      for (const [mm] of xm.cursors) dm.has(mm) || Am.push(Em.of(mm));
                      Am.length > 0 && mm.dispatch({
                        effects: Am
                      })
                    }
                  })),
                  xm = setInterval((() => {
                    mm.dom.isConnected ? mm.dispatch({
                      effects: Vm.of(Date.now())
                    }) : clearInterval(xm)
                  }), gm);
                return () => {
                  nm.l.unsubscribe(dm), clearInterval(xm)
                }
              }
            }
          }(Lm.docKey, Lm.existingCursors);
          Bm.push(...mm.extensions), QH.current = mm.connect
        } else QH.current = null;
        return Bm
      }), [Hm, hH, Wm, aH, kH, oH, im, HH, UH, bm, BH, PH, XH, tH, ZH, FH]);
      if (!hH || !Gm && !HH) return (0, TU.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, TU.jsx)(Nm.e, {})
      });
      const eH = HH ? `plugin-${HH}-${null!==UH&&void 0!==UH?UH:"index.ts"}` : Gm ? `collab-${Gm.clientID}` : `local-${Hm}`;
      return (0, TU.jsx)(Am.l, {
        value: HH ? null !== dH && void 0 !== dH ? dH : "" : Um,
        onChange: Bm,
        extensions: uH,
        className: "CodeEditorContent",
        theme: Om ? wH : "dark",
        editable: bm && !HH,
        basicSetup: dd,
        onCreateEditor: mm => {
          var Hm;
          IH.current = mm, MH.current = null !== (Hm = null === Gm || void 0 === Gm ? void 0 : Gm.clientID) && void 0 !== Hm ? Hm : null, JH(mm), KH.current && KH.current(), QH.current && (KH.current = QH.current(mm))
        }
      }, eH)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);