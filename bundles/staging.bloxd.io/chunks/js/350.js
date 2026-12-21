export const id = 350;
export const ids = [350];
export const modules = {
  53982: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => Ou
    });
    var uE = XE(53986),
      OE = XE(54032),
      pE = XE(54034),
      lE = XE(86),
      UE = XE(105),
      DE = XE(54054),
      qE = XE(54063),
      CE = XE(7807),
      IE = XE(54067),
      cE = XE(2599),
      LE = XE(54076),
      ME = XE(54087),
      eE = XE.n(ME),
      AE = XE(54040),
      PE = XE(54045),
      oE = XE(2001),
      JE = XE(42113),
      TE = XE(787),
      yE = XE(4243),
      bE = XE(41218),
      HE = XE(1979),
      hE = XE(756),
      jE = XE(1575),
      zE = XE(54144),
      QE = XE(53995),
      SE = XE(54004),
      iE = XE(2630),
      sE = XE(3448),
      RE = XE(33),
      BE = XE(1448),
      fE = XE(42198);
    const KE = 1e4,
      gE = 250,
      WE = 250;
    var xE = XE(54020);
    const NE = 50,
      FE = 100;
    const wE = 2e3,
      GE = QE.H.define(),
      vE = QE.H.define(),
      nE = QE.H.define();
    class VE extends SE.o {
      constructor(EE, mE, XE) {
        super(), this.colour = EE, this.playerName = mE, this.showName = XE
      }
      toDOM() {
        const EE = document.createElement("span");
        EE.className = "cm-remote-cursor-wrapper", EE.style.borderLeftColor = this.colour;
        const mE = document.createElement("span");
        if (mE.className = "cm-remote-cursor", mE.style.borderLeftColor = this.colour, EE.appendChild(mE), this.showName) {
          const mE = document.createElement("span");
          mE.className = "cm-remote-cursor-name", mE.style.backgroundColor = this.colour, mE.textContent = this.playerName, EE.appendChild(mE)
        }
        return EE
      }
      eq(EE) {
        return this.colour === EE.colour && this.playerName === EE.playerName && this.showName === EE.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function YE(EE, mE) {
      const XE = [],
        uE = [];
      for (const [, lE] of EE) {
        const EE = mE - lE.lastMoved < wE;
        if (XE.push({
            pos: lE.head,
            decoration: SE.b.widget({
              widget: new VE(lE.colour, lE.playerName, EE),
              side: 1
            })
          }), lE.anchor !== lE.head) {
          const EE = Math.min(lE.anchor, lE.head),
            mE = Math.max(lE.anchor, lE.head);
          uE.push({
            from: EE,
            to: mE,
            decoration: SE.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${lE.colour}33`
              }
            })
          })
        }
      }
      const OE = new QE.B,
        pE = [];
      for (const lE of XE) pE.push({
        bias: 1,
        deco: lE.decoration,
        from: lE.pos,
        to: lE.pos
      });
      for (const lE of uE) pE.push({
        bias: 0,
        deco: lE.decoration,
        from: lE.from,
        to: lE.to
      });
      pE.sort(((EE, mE) => EE.from - mE.from || EE.deco.startSide - mE.deco.startSide || EE.bias - mE.bias));
      for (const lE of pE) OE.add(lE.from, lE.to, lE.deco);
      return OE.finish()
    }
    const kE = QE.I.define({
      create: () => ({
        cursors: new Map,
        DX: SE.b.none
      }),
      update(EE, mE) {
        let XE = EE.cursors,
          uE = !1;
        if (mE.docChanged) {
          const EE = new Map;
          for (const [uE, OE] of XE) EE.set(uE, {
            ...OE,
            anchor: mE.changes.mapPos(OE.anchor, 1),
            head: mE.changes.mapPos(OE.head, 1)
          });
          XE = EE, uE = !0
        }
        for (const OE of mE.effects)
          if (OE.is(GE)) {
            if (!Number.isInteger(OE.value.anchor) || !Number.isInteger(OE.value.head)) {
              console.warn(`Code Editor: ignored player ${OE.value.playerId}'s cursor at ${OE.value.anchor}-${OE.value.head}`);
              continue
            }
            const pE = mE.state.doc.length,
              lE = {
                ...OE.value,
                anchor: Math.min(OE.value.anchor, pE),
                head: Math.min(OE.value.head, pE)
              };
            XE === EE.cursors && (XE = new Map(XE)), XE.set(lE.playerId, lE), uE = !0
          } else OE.is(vE) ? XE.has(OE.value) && (XE === EE.cursors && (XE = new Map(XE)), XE.delete(OE.value), uE = !0) : OE.is(nE) && (uE = !0);
        return uE ? {
          cursors: XE,
          DX: YE(XE, Date.now())
        } : EE
      },
      provide: EE => SE.f.DX.from(EE, (EE => EE.DX))
    });
    const rE = QE.H.define(),
      ZE = SE.b.mark({
        class: "CodeInsertFlash"
      }),
      dE = QE.I.define({
        create: () => SE.b.none,
        update(EE, mE) {
          let XE = EE.map(mE.changes);
          for (const uE of mE.effects) uE.is(rE) && (XE = uE.value ? SE.b.set(ZE.range(uE.value.from, uE.value.to)) : SE.b.none);
          return XE
        },
        provide: EE => SE.f.DX.from(EE)
      }),
      aE = QE.I.define({
        create: () => !1,
        update: (EE, mE) => EE || void 0 !== mE.annotation(QE.P.userEvent) && !mE.annotation(QE.P.remote)
      }),
      tE = [dE, aE];

    function Em(EE) {
      return EE.field(aE)
    }
    const mm = QE.H.define(),
      Xm = ["CodeLineFlash", "CodeLineFlashAgain"].map((EE => SE.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${EE} 1500ms ease-out`
        }
      }))),
      um = [QE.I.define({
        create: () => SE.b.none,
        update(EE, mE) {
          let XE = EE.map(mE.changes);
          for (const uE of mE.effects)
            if (uE.is(mm)) {
              const EE = Xm[XE.iter().value === Xm[0] ? 1 : 0];
              XE = null === uE.value ? SE.b.none : SE.b.set(EE.range(uE.value))
            } return XE
        },
        provide: EE => SE.f.DX.from(EE)
      }), SE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.timer = void 0
        }
        update(EE) {
          EE.transactions.some((EE => EE.effects.some((EE => EE.is(mm) && null !== EE.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: mm.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      Om = 3e4;

    function pm(EE, mE) {
      const XE = (0, lE.useRef)(null);
      (0, lE.useEffect)((() => {
        var EE;
        (null === (EE = XE.current) || void 0 === EE ? void 0 : EE.path) !== mE && (XE.current = null)
      }), [mE]);
      const uE = EE => {
        var uE;
        const OE = XE.current;
        if (null === EE || void 0 === EE || !EE.dom.isConnected || !OE || OE.path !== mE) return;
        XE.current = null;
        const {
          II: lE
        } = OE;
        if (lE && null !== lE.text && performance.now() - lE.at < Om) {
          const mE = function(EE, mE) {
            if (EE === mE) return null;
            const XE = Math.min(EE.length, mE.length);
            let uE = 0;
            for (; uE < XE && EE[uE] === mE[uE];) uE++;
            let OE = 0;
            for (; OE < XE - uE && EE[EE.length - 1 - OE] === mE[mE.length - 1 - OE];) OE++;
            return {
              from: uE,
              to: EE.length - OE,
              insert: mE.slice(uE, mE.length - OE)
            }
          }(EE.state.doc.toString(), lE.text);
          null !== mE && EE.dispatch({
            changes: mE,
            userEvent: lE.placed ? "input" : void 0
          })
        }
        const {
          doc: UE
        } = EE.state, DE = UE.line(Math.min(Math.max(OE.line, 1), UE.lines)), qE = DE.from + Math.min(null !== (uE = OE.column) && void 0 !== uE ? uE : 0, DE.length), CE = [pE.c.scrollIntoView(qE, {
          y: "center"
        }), ...lE ? [] : [mm.of(DE.from)]];
        EE.dispatch({
          selection: {
            anchor: qE
          },
          effects: CE,
          userEvent: null !== lE && void 0 !== lE && lE.placed ? "select" : void 0
        }), !1 !== (null === lE || void 0 === lE ? void 0 : lE.focused) && EE.focus()
      };
      return (0, HE.c)("CodeEditorGoToLine", (mE => {
        XE.current = mE, uE(EE.current)
      })), (0, HE.c)("CodeEditorKeepEdits", (() => {
        const uE = EE.current;
        if (null === uE || !uE.dom.isConnected || null === mE) return;
        const {
          doc: OE,
          selection: pE
        } = uE.state, {
          head: lE
        } = pE.main, UE = OE.lineAt(lE), DE = {
          text: (0, zE.j)(uE.state).length > 0 ? OE.toString() : null,
          at: performance.now(),
          focused: uE.hasFocus,
          placed: Em(uE.state)
        };
        XE.current = {
          path: mE,
          line: UE.number,
          column: lE - UE.from,
          II: DE
        }
      })), EE => {
        var OE;
        const pE = XE.current;
        !1 === (null === pE || void 0 === pE || null === (OE = pE.II) || void 0 === OE ? void 0 : OE.focused) && pE.path === mE || EE.focus(), uE(EE)
      }
    }
    var lm = XE(5388),
      Um = XE(1530);

    function Dm(EE, mE) {
      const {
        t: XE
      } = (0, Um.F)();
      (0, HE.c)("CodeEditorInsertText", (uE => {
        let {
          text: OE,
          focus: pE
        } = uE;
        const lE = EE.current,
          UE = null !== lE && void 0 !== lE && lE.dom.isConnected ? function(EE, mE) {
            if (!Em(EE)) return null;
            const {
              from: XE,
              to: uE
            } = EE.selection.main, OE = XE + mE.length;
            return {
              changes: {
                from: XE,
                to: uE,
                insert: mE
              },
              selection: {
                anchor: OE
              },
              effects: [SE.f.scrollIntoView(OE, {
                y: "center"
              }), rE.of({
                from: XE,
                to: OE
              })],
              userEvent: "input"
            }
          }(lE.state, OE) : null;
        null !== lE && null !== UE ? (lE.dispatch(UE), pE && lE.focus(), setTimeout((() => {
          lE.dom.isConnected && lE.dispatch({
            effects: rE.of(null)
          })
        }), 1500)) : (0, lm.e)(OE).then((() => {
          mE({
            message: XE("codeEditorWorld:pickCopied", {
              coords: OE
            }),
            type: "success"
          })
        }), (EE => {
          console.error("Pick could not copy the coordinates", EE), mE({
            message: XE("codeEditorWorld:pickPlaceCursor", {
              coords: OE
            }),
            type: "warning"
          })
        }))
      }))
    }
    var qm = XE(42192);

    function Cm(EE, mE) {
      var XE;
      if ("ExportDeclaration" === EE.name) {
        var uE;
        const XE = null !== (uE = EE.getChild("FunctionDeclaration")) && void 0 !== uE ? uE : EE.getChild("VariableDeclaration");
        return XE ? Cm(XE, mE) : []
      }
      if ("FunctionDeclaration" === EE.name || "VariableDeclaration" === EE.name) return EE.getChildren("VariableDefinition");
      const OE = "ExpressionStatement" === EE.name ? null === (XE = EE.getChild("AssignmentExpression")) || void 0 === XE ? void 0 : XE.firstChild : null;
      return "VariableName" === (null === OE || void 0 === OE ? void 0 : OE.name) ? [OE] : "MemberExpression" === (null === OE || void 0 === OE ? void 0 : OE.name) && "globalThis." === mE(OE.from, OE.from + 11) && OE.lastChild ? [OE.lastChild] : []
    }
    var Im = XE(42089);
    const cm = 3e3;

    function Lm(EE) {
      return EE >= 10 ? 5 * Math.round(EE / 5) : Math.max(1, Math.round(EE))
    }

    function Mm(EE) {
      return EE < 10 ? Math.round(10 * EE) / 10 : EE < 1e3 ? Math.round(EE) : 100 * Math.round(EE / 100)
    }

    function em(EE) {
      const mE = Math.floor(EE / 1e3);
      return mE < 60 ? {
        unit: "s",
        count: mE
      } : {
        unit: "min",
        count: Math.floor(mE / 60)
      }
    }
    var Am = XE(9555),
      Pm = XE(1580);

    function om(EE, mE) {
      return (0, Um.A)(Pm.c.get().getCurrentLanguageCode(), EE, mE)
    }

    function Jm() {
      return Pm.c.get().getCurrentLanguageCode() === Pm.b.ENGLISH ? Am.m : new Map
    }

    function Tm(EE, mE) {
      let {
        agoMs: XE
      } = EE;
      if (null === XE || XE < 1e3) return mE("codeEditorWhatRan:justNow");
      const {
        unit: uE,
        count: OE
      } = em(XE);
      return mE("s" === uE ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(OE)
      })
    }

    function ym(EE, mE) {
      let {
        errors: XE
      } = EE;
      return 1 === XE ? mE("codeEditorConsole:activityErrorsOne") : mE("codeEditorConsole:activityErrors", {
        count: String(XE)
      })
    }

    function bm(EE, mE) {
      let {
        ms: XE
      } = EE;
      const uE = Mm(XE);
      return uE < 1e3 ? mE("codeEditorWhatRan:msTotal", {
        ms: String(uE)
      }) : mE("codeEditorWhatRan:secondsTotal", {
        seconds: (uE / 1e3).toFixed(1)
      })
    }

    function Hm(EE, mE) {
      let XE;
      return "waiting" === EE.state ? mE("codeEditorWhatRan:notYet") : (XE = "running" === EE.state ? mE("codeEditorWhatRan:running", {
        count: String(Lm(EE.perSecond))
      }) : 1 === EE.runs ? mE("codeEditorWhatRan:ranOnce", {
        ago: Tm(EE, mE)
      }) : mE("codeEditorWhatRan:ranTimes", {
        count: String(EE.runs),
        ago: Tm(EE, mE)
      }), XE = mE("codeEditorWhatRan:withTotal", {
        label: XE,
        total: bm(EE, mE)
      }), EE.errors > 0 ? mE("codeEditorWhatRan:withErrors", {
        label: XE,
        errors: ym(EE, mE)
      }) : XE)
    }

    function hm(EE, mE, XE) {
      const uE = XE.get(EE);
      return void 0 === uE ? mE("codeEditorWhatRan:waitsForUnknown") : mE("codeEditorWhatRan:waitsFor", {
        when: uE
      })
    }
    const jm = 1e3,
      zm = 3e3,
      Qm = QE.H.define(),
      Sm = QE.I.define({
        create: () => null,
        update(EE, mE) {
          for (const XE of mE.effects) XE.is(Qm) && (EE = XE.value);
          return EE
        }
      });

    function im(EE) {
      var mE;
      return JSON.stringify(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.map((EE => {
        let {
          callback: mE,
          state: XE,
          runs: uE,
          errors: OE,
          ms: pE,
          fresh: lE,
          perSecond: UE,
          agoMs: DE
        } = EE;
        return [mE, XE, uE, OE, Mm(pE), lE, Lm(UE), null === DE ? null : em(DE)]
      }))) && void 0 !== mE ? mE : null)
    }

    function sm(EE) {
      var mE;
      let {
        source: XE,
        now: uE
      } = EE;
      const {
        activity: OE,
        runs: pE
      } = XE.getState();
      return null === OE || "notStarted" === (null === (mE = (0, qm.f)(pE)) || void 0 === mE ? void 0 : mE.verdict) ? null : function(EE, mE) {
        const XE = Math.max(1, EE.windowMs / 1e3);
        return EE.callbacks.filter((EE => {
          let {
            callback: mE
          } = EE;
          return mE !== Im.g
        })).map((EE => {
          let {
            callback: uE,
            runs: OE,
            recentRuns: pE,
            errors: lE,
            ms: UE,
            lastRanAt: DE
          } = EE;
          const qE = null === DE ? null : Math.max(0, mE - DE),
            CE = pE / XE;
          let IE = "waiting";
          return null !== qE && (IE = CE > 1 ? "running" : "ran"), {
            callback: uE,
            state: IE,
            runs: OE,
            errors: lE,
            ms: UE,
            fresh: null !== qE && qE <= cm,
            perSecond: CE,
            agoMs: qE
          }
        }))
      }(OE, uE())
    }

    function Rm(EE) {
      return SE.m.fromClass(class {
        constructor(mE) {
          this.view = mE, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = im(mE.state.field(Sm)), this.unsubscribe = EE.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), jm)
        }
        refresh() {
          let mE = sm(EE);
          const XE = this.view.state.field(Sm);
          null === mE && null !== XE ? (this.clearedAt ??= EE.now(), EE.now() - this.clearedAt < zm && (mE = XE)) : this.clearedAt = null;
          const uE = im(mE);
          uE !== this.shown && (this.shown = uE, this.view.dispatch({
            effects: Qm.of(mE)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class Bm extends SE.o {
      constructor(EE, mE) {
        super(), this.text = EE, this.className = mE
      }
      eq(EE) {
        return EE.text === this.text && EE.className === this.className
      }
      toDOM() {
        const EE = document.createElement("span");
        return EE.className = this.className, EE.textContent = this.text, EE
      }
    }
    class fm extends SE.o {
      constructor(EE, mE) {
        super(), this.title = EE, this.text = mE
      }
      eq(EE) {
        return EE.title === this.title && EE.text === this.text
      }
      toDOM() {
        const EE = document.createElement("div");
        EE.className = "WhatRanWaitingBox";
        const mE = document.createElement("strong");
        return mE.textContent = this.title, EE.append(mE, ` ${this.text}`), EE
      }
    }

    function Km(EE) {
      let {
        state: mE,
        fresh: XE,
        errors: uE
      } = EE;
      return `WhatRan-${mE}${XE?" WhatRanFresh":""}${uE>0?" WhatRanErrors":""}`
    }

    function gm(EE, mE) {
      let {
        translate: XE,
        plainWords: uE
      } = mE;
      const OE = EE.field(Sm);
      if (null === OE) return SE.b.none;
      const pE = new Map(OE.map((EE => [EE.callback, EE]))),
        lE = (mE, XE) => EE.sliceDoc(mE, XE),
        UE = uE(),
        DE = [];
      for (const {
          callback: qE,
          from: CE,
          to: IE
        }
        of
        function(EE, mE, XE) {
          const uE = new Map;
          for (let OE = EE.topNode.firstChild; null !== OE; OE = OE.nextSibling)
            for (const EE of Cm(OE, mE)) {
              const pE = mE(EE.from, EE.to);
              XE.has(pE) && (uE.delete(pE), uE.set(pE, {
                callback: pE,
                from: OE.from,
                to: OE.to
              }))
            }
          return [...uE.values()]
        }((0, xE.db)(EE), lE, new Set(pE.keys()))) {
        const mE = pE.get(qE),
          uE = Km(mE),
          OE = SE.b.line({
            class: `WhatRanLine ${uE}`
          }),
          lE = EE.doc.lineAt(CE),
          cE = EE.doc.lineAt(IE);
        for (let XE = lE.number; XE <= cE.number; XE++) DE.push(OE.range(EE.doc.line(XE).from));
        const LE = new Bm(Hm(mE, XE), `WhatRanLabel ${uE}`);
        if (DE.push(SE.b.widget({
            widget: LE,
            side: 1
          }).range(lE.to)), "waiting" === mE.state) {
          const EE = new fm(XE("codeEditorWhatRan:waitingTitle"), hm(qE, XE, UE));
          DE.push(SE.b.widget({
            widget: EE,
            block: !0,
            side: 2
          }).range(lE.to))
        }
      }
      return SE.b.set(DE, !0)
    }

    function Wm(EE) {
      return QE.I.define({
        create: mE => gm(mE, EE),
        update: (mE, XE) => XE.state.field(Sm) !== XE.startState.field(Sm, !1) || XE.docChanged || (0, xE.db)(XE.state) !== (0, xE.db)(XE.startState) ? gm(XE.state, EE) : mE,
        provide: EE => SE.f.DX.from(EE)
      })
    }
    var xm = XE(54028);
    const Nm = "#e45649",
      Fm = "#383a42",
      wm = "#696c77",
      Gm = "#986801",
      nm = "#e5e5e6",
      Vm = "#fafafa",
      Ym = "#eaeaeb",
      km = "#526fff",
      rm = SE.f.theme({
        "&": {
          color: Fm,
          backgroundColor: Vm
        },
        ".cm-content": {
          caretColor: km
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: km
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Fm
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
          backgroundColor: Vm,
          color: wm,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: nm
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ym
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ym,
          borderBottomColor: Ym
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: nm,
            color: Fm
          }
        }
      }, {
        dark: !1
      }),
      Zm = xE.d.define([{
        tag: xm.g.keyword,
        color: "#a626a4"
      }, {
        tag: [xm.g.name, xm.g.deleted, xm.g.character, xm.g.propertyName, xm.g.macroName],
        color: Nm
      }, {
        tag: [xm.g.function(xm.g.variableName), xm.g.labelName],
        color: "#4078f2"
      }, {
        tag: [xm.g.color, xm.g.constant(xm.g.name), xm.g.standard(xm.g.name)],
        color: Gm
      }, {
        tag: [xm.g.definition(xm.g.name), xm.g.separator],
        color: Fm
      }, {
        tag: [xm.g.typeName, xm.g.className, xm.g.number, xm.g.changed, xm.g.annotation, xm.g.modifier, xm.g.self, xm.g.namespace],
        color: "#c18401"
      }, {
        tag: [xm.g.operator, xm.g.operatorKeyword, xm.g.url, xm.g.escape, xm.g.regexp, xm.g.link, xm.g.special(xm.g.string)],
        color: "#0184bc"
      }, {
        tag: [xm.g.meta, xm.g.comment],
        color: wm
      }, {
        tag: xm.g.strong,
        fontWeight: "bold"
      }, {
        tag: xm.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: xm.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: xm.g.link,
        color: wm,
        textDecoration: "underline"
      }, {
        tag: xm.g.heading,
        fontWeight: "bold",
        color: Nm
      }, {
        tag: [xm.g.atom, xm.g.bool, xm.g.special(xm.g.variableName)],
        color: Gm
      }, {
        tag: [xm.g.processingInstruction, xm.g.string, xm.g.inserted],
        color: "#50a14f"
      }, {
        tag: xm.g.invalid,
        color: "#000000"
      }]),
      dm = [rm, (0, xE._)(Zm)];
    var am = XE(42215),
      tm = XE(54151);
    const EX = pE.g.define(),
      mX = pE.i.define({
        create: () => !1,
        update(EE, mE) {
          for (const XE of mE.effects) XE.is(EX) && (EE = XE.value);
          return EE
        }
      }),
      XX = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function uX(EE, mE) {
      return [mX, pE.l.fromClass(class {
        constructor(EE) {
          this.view = EE, this.onDown = EE => {
            const mE = EE.target instanceof Element && null !== EE.target.closest(".cm-tooltip");
            0 !== EE.button || mE || this.view.state.field(mX) || this.view.dispatch({
              effects: EX.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(mX) && this.view.dispatch({
              effects: EX.of(!1)
            })
          }, EE.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), pE.q.compute(["selection", mX], (XE => function(EE, mE, XE) {
        const uE = EE.selection.main;
        return uE.empty || EE.field(mX) || EE.sliceDoc(uE.from, uE.to).trim().length < 2 ? null : {
          pos: uE.from,
          above: !0,
          create: EE => {
            const uE = document.createElement("div");
            uE.className = "CodeSelectionActions", uE.setAttribute("role", "toolbar"), uE.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: OE,
                label: pE
              }
              of XX) {
              if (!XE && "explain" !== OE) continue;
              const lE = document.createElement("button");
              lE.type = "button", lE.textContent = pE, "change" !== OE && (lE.title = tm.b, lE.dataset.asksAi = "true"), lE.addEventListener("mousedown", (EE => {
                EE.preventDefault()
              })), lE.addEventListener("click", (() => {
                const XE = EE.state.selection.main;
                if (XE.empty) return;
                const uE = {
                  action: OE,
                  path: mE,
                  fromLine: EE.state.doc.lineAt(XE.from).number,
                  toLine: EE.state.doc.lineAt(XE.to > XE.from && EE.state.doc.lineAt(XE.to).from === XE.to ? XE.to - 1 : XE.to).number,
                  text: EE.state.sliceDoc(XE.from, XE.to)
                };
                RE.n.DI("WorldCodeAiSelection", uE), EE.dispatch({
                  selection: {
                    anchor: XE.to
                  }
                })
              })), uE.appendChild(lE)
            }
            return {
              dom: uE
            }
          }
        }
      }(XE, EE, mE)))]
    }
    var OX = XE(42183);
    const pX = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      lX = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function UX(EE, mE) {
      const XE = EE[mE];
      let uE = "",
        OE = !1,
        pE = mE + 1;
      for (; pE < EE.length && EE[pE] !== XE && ("`" === XE || "\n" !== EE[pE]);)
        if ("\\" !== EE[pE]) "`" === XE && "$" === EE[pE] && "{" === EE[pE + 1] && (OE = !0), OE || (uE += EE[pE]), pE++;
        else {
          var lE;
          const mE = null !== (lE = EE[pE + 1]) && void 0 !== lE ? lE : "";
          var UE;
          OE || (uE += null !== (UE = lX[mE]) && void 0 !== UE ? UE : mE), pE += 2
        } return {
        end: pE + 1,
        text: uE,
        dynamic: OE
      }
    }

    function DX(EE) {
      const mE = [],
        XE = new Map,
        uE = [];
      let OE = 1,
        pE = 0;
      for (; pE < EE.length;) {
        const UE = EE[pE];
        if ("\n" === UE) OE++, pE++;
        else if ("/" === UE && "/" === EE[pE + 1]) pE = EE.indexOf("\n", pE), pE = -1 === pE ? EE.length : pE;
        else if ("/" === UE && "*" === EE[pE + 1]) {
          const mE = EE.indexOf("*/", pE + 2),
            XE = -1 === mE ? EE.length : mE + 2;
          OE += EE.slice(pE, XE).split("\n").length - 1, pE = XE
        } else if ("'" === UE || '"' === UE || "`" === UE) {
          const {
            end: mE
          } = UX(EE, pE);
          OE += EE.slice(pE, mE).split("\n").length - 1, pE = mE
        } else if ("{" === UE) uE.push(pE++);
        else if ("}" === UE) {
          const EE = uE.pop();
          void 0 !== EE && XE.set(EE, pE), pE++
        } else {
          var lE;
          pX.lastIndex = pE;
          if (!(/[\w$.]/.test(null !== (lE = EE[pE - 1]) && void 0 !== lE ? lE : "") ? null : pX.exec(EE))) {
            pE++;
            continue
          }
          const XE = pX.lastIndex,
            uE = EE[XE],
            UE = "'" === uE || '"' === uE || "`" === uE ? UX(EE, XE).text : "";
          mE.push({
            pos: pE,
            line: OE,
            literal: "" === UE ? null : UE
          }), pE = XE
        }
      }
      return {
        code: EE,
        logCalls: mE,
        closingBrace: XE
      }
    }

    function qX(EE, mE) {
      const XE = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${uE=mE,uE.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var uE;
      const OE = [...EE.matchAll(XE)];
      if (1 !== OE.length) return;
      const {
        index: pE
      } = OE[0];
      return {
        line: EE.slice(0, pE).split("\n").length,
        index: pE,
        end: pE + OE[0][0].length
      }
    }

    function CX(EE, mE) {
      var XE;
      return null === (XE = qX(EE, mE)) || void 0 === XE ? void 0 : XE.line
    }

    function IX(EE, mE) {
      const XE = qX(EE.code, mE);
      if (!XE) return;
      const uE = EE.code.indexOf("\n", EE.code.indexOf("\n", XE.end) + 1),
        OE = -1 === uE ? EE.code.length : uE;
      for (const [pE, lE] of EE.closingBrace)
        if (pE >= XE.end && pE < OE) return {
          from: pE,
          to: lE
        }
    }

    function cX(EE, mE, XE, uE) {
      const OE = new Map;
      for (const lE of new Set([...uE, XE])) {
        const mE = IX(EE, lE);
        mE && OE.set(lE, mE)
      }
      if (XE !== Im.g && !OE.has(XE)) return;
      const pE = EE.logCalls.filter((EE => {
        if (null !== EE.literal && !mE.startsWith(`"${EE.literal}`)) return !1;
        for (const [mE, uE] of OE)
          if (mE !== XE && EE.pos > uE.from && EE.pos < uE.to) return !1;
        return !0
      }));
      return 1 === pE.length ? pE[0].line : void 0
    }

    function LX(EE) {
      var mE;
      const XE = EE.runs.at(-1);
      return "pending" === (null === XE || void 0 === XE ? void 0 : XE.verdict) ? null : null !== (mE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== mE ? mE : 0
    }

    function MX(EE, mE) {
      return "notStarted" === EE.kind || "notStarted" !== (null === mE || void 0 === mE ? void 0 : mE.verdict) && ("error" === EE.kind || "log" === EE.kind)
    }

    function eX(EE, mE, XE) {
      const uE = (0, Im.l)(EE.kind);
      return {
        line: mE,
        kind: uE ? "error" : "log",
        anchor: XE,
        ...void 0 !== EE.callback ? {
          callback: EE.callback
        } : {},
        text: uE ? (0, OX.e)(EE.text).text : EE.text,
        raw: EE.text,
        count: EE.count,
        lastAt: EE.lastAt,
        emptyValue: uE && /\b(?:undefined|null)\b/.test(EE.text),
        entryIds: [EE.id]
      }
    }

    function AX(EE) {
      return ("error" === EE.kind ? 2 : 0) + ("line" === EE.anchor ? 1 : 0)
    }

    function PX(EE, mE, XE, uE) {
      var OE;
      const pE = EE.runs.at(-1),
        lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.callbacks) && void 0 !== OE ? OE : [],
        UE = new Map,
        DE = EE => {
          const mE = UE.get(EE.line);
          UE.set(EE.line, mE ? function(EE, mE) {
            const [XE, uE] = AX(mE) > AX(EE) || AX(mE) === AX(EE) && mE.lastAt >= EE.lastAt ? [mE, EE] : [EE, mE];
            return {
              ...XE,
              count: XE.kind === uE.kind ? XE.count + uE.count : XE.count,
              lastAt: Math.max(XE.lastAt, uE.lastAt),
              entryIds: [...XE.entryIds, ...uE.entryIds]
            }
          }(mE, EE) : EE)
        };
      let qE;
      for (const CE of function(EE) {
          const mE = LX(EE);
          return EE.entries.filter((EE => EE.runId === mE))
        }(EE)) {
        if (!MX(CE, pE) || !((0, Im.l)(CE.kind) ? uE.errors : uE.logs)) continue;
        if (CE.location) {
          CE.location.path === mE && DE(eX(CE, CE.location.line, "line"));
          continue
        }
        const EE = CE.codeBlock && mE === am.e ? Im.g : CE.callback;
        if (void 0 === EE) continue;
        if ("log" === CE.kind) {
          qE ??= DX(XE);
          const mE = cX(qE, CE.text, EE, lE);
          void 0 !== mE && DE(eX(CE, mE, "line"));
          continue
        }
        const OE = EE === Im.g ? void 0 : CX(XE, EE);
        void 0 !== OE && DE(eX(CE, OE, "callback"))
      }
      return [...UE.values()].sort(((EE, mE) => EE.line - mE.line))
    }

    function oX(EE, mE) {
      return (0, Um.A)(Pm.c.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${EE}`, mE)
    }

    function JX(EE, mE, XE) {
      const uE = document.createElement(EE);
      return uE.className = mE, XE.appendChild(uE), uE
    }
    class TX {
      constructor(EE) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const mE = JX("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = JX("strong", "cm-codeNotePopoverTitle", mE);
        const XE = JX("button", "cm-codeNotePopoverClose", mE);
        XE.type = "button", XE.textContent = "\xd7", XE.setAttribute("aria-label", oX("close")), XE.addEventListener("mousedown", (EE => {
          EE.preventDefault()
        })), XE.addEventListener("click", EE), this.value = JX("pre", "cm-codeNotePopoverValue", this.dom), this.count = JX("div", "cm-codeNotePopoverCount", this.dom), this.where = JX("div", "cm-codeNotePopoverWhere", this.dom), this.stale = JX("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = oX("stale"), this.raw = JX("details", "cm-codeNotePopoverRaw", this.dom), JX("summary", "", this.raw).textContent = oX("raw"), this.rawText = JX("pre", "", this.raw)
      }
      show(EE) {
        var mE;
        const XE = "error" === EE.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", XE), this.title.textContent = XE ? EE.text : oX("logTitle"), this.value.hidden = XE, this.value.textContent = XE ? "" : EE.text, this.count.hidden = EE.count < 2, this.count.textContent = oX(XE ? "happened" : "printed", {
          count: String(EE.count)
        }), this.where.textContent = oX(function(EE) {
          return "log" === EE.kind ? "whereLog" : "callback" === EE.anchor ? "whereCallback" : EE.emptyValue ? "whereEmpty" : "whereLine"
        }(EE), {
          callback: null !== (mE = EE.callback) && void 0 !== mE ? mE : ""
        }), this.stale.hidden = !EE.stale, this.raw.hidden = !XE || EE.raw === EE.text, this.rawText.textContent = EE.raw
      }
    }
    const yX = 3,
      bX = 250,
      HX = new WeakMap,
      hX = QE.H.define(),
      jX = QE.H.define();

    function zX(EE, mE, XE) {
      return mE.notes.flatMap((uE => {
        const OE = function(EE, mE, XE) {
          if (XE < 1 || XE > EE.lines) return null;
          const {
            from: uE,
            to: OE
          } = EE.line(XE);
          return {
            pos: mE.mapPos(uE, 1),
            stale: !1 !== mE.touchesRange(uE, OE)
          }
        }(mE.ran, mE.changes, uE.line);
        return OE ? [{
          ...uE,
          path: EE,
          lineNow: XE.lineAt(OE.pos).number,
          stale: OE.stale || mE.lostEdits
        }] : []
      }))
    }

    function QX(EE) {
      return JSON.stringify(EE.map((EE => {
        let {
          line: mE,
          kind: XE,
          anchor: uE,
          count: OE,
          text: pE
        } = EE;
        return [mE, XE, uE, OE, pE]
      })))
    }
    class SX extends SE.o {
      constructor(EE, mE) {
        super(), this.note = EE, this.toggle = mE
      }
      eq(EE) {
        const [mE, XE] = [this.note, EE.note];
        return mE.line === XE.line && mE.kind === XE.kind && mE.anchor === XE.anchor && mE.text === XE.text && mE.count === XE.count && mE.stale === XE.stale
      }
      toDOM() {
        const {
          note: EE
        } = this, mE = document.createElement("span");
        mE.className = `cm-codeNoteChip cm-codeNote-${EE.kind}`, mE.classList.toggle("cm-codeNoteSomewhere", "callback" === EE.anchor), mE.classList.toggle("cm-codeNoteStale", EE.stale), mE.setAttribute("role", "button"), mE.title = EE.text;
        const XE = document.createElement("span");
        if (XE.className = "cm-codeNoteChipText", XE.textContent = function(EE) {
            return "log" === EE.kind ? EE.text : (0, OX.e)(EE.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(EE), mE.appendChild(XE), EE.count > 1) {
          const XE = document.createElement("span");
          XE.className = "cm-codeNoteChipCount", XE.textContent = `\xd7${EE.count}`, mE.appendChild(XE)
        }
        return mE.addEventListener("mousedown", (EE => {
          EE.preventDefault()
        })), mE.addEventListener("click", (() => {
          this.toggle(EE.line)
        })), mE
      }
    }
    class iX extends SE.j {
      constructor(EE) {
        super(), this.note = EE
      }
      eq(EE) {
        var mE, XE, uE, OE, pE, lE;
        return (null === (mE = this.note) || void 0 === mE ? void 0 : mE.kind) === (null === (XE = EE.note) || void 0 === XE ? void 0 : XE.kind) && (null === (uE = this.note) || void 0 === uE ? void 0 : uE.anchor) === (null === (OE = EE.note) || void 0 === OE ? void 0 : OE.anchor) && (null === (pE = this.note) || void 0 === pE ? void 0 : pE.stale) === (null === (lE = EE.note) || void 0 === lE ? void 0 : lE.stale)
      }
      toDOM() {
        const EE = document.createElement("span"),
          {
            note: mE
          } = this;
        return EE.className = mE ? `cm-codeNoteDot cm-codeNote-${mE.kind}` : "cm-codeNoteDot", EE.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === mE || void 0 === mE ? void 0 : mE.anchor)), EE.classList.toggle("cm-codeNoteStale", !0 === (null === mE || void 0 === mE ? void 0 : mE.stale)), EE
      }
    }

    function sX(EE, mE, XE) {
      var uE;
      if (!mE.errors && !mE.logs) return [];
      const OE = null !== (uE = HX.get(XE)) && void 0 !== uE ? uE : new Map;
      HX.set(XE, OE);
      const pE = QE.I.define({
          create(uE) {
            const pE = XE.getState(),
              lE = LX(pE),
              UE = OE.get(EE),
              DE = {
                ran: uE.doc,
                changes: QE.ChangeSet.empty(uE.doc.length),
                lostEdits: !1
              };
            let qE = DE;
            UE && UE.runKey === lE && (qE = UE.changes.apply(UE.ran).eq(uE.doc) ? UE : {
              ...DE,
              lostEdits: !0
            });
            const CE = null === lE ? [] : PX(pE, EE, qE.ran.toString(), mE),
              IE = {
                runKey: lE,
                ran: qE.ran,
                changes: qE.changes,
                lostEdits: qE.lostEdits,
                notes: CE,
                openLine: null
              };
            return {
              ...IE,
              placed: zX(EE, IE, uE.doc)
            }
          },
          update(mE, XE) {
            let uE = mE;
            XE.docChanged && (uE = {
              ...uE,
              changes: uE.changes.compose(XE.changes)
            });
            for (const EE of XE.effects)
              if (EE.is(hX)) {
                const {
                  runKey: mE,
                  notes: OE
                } = EE.value, pE = mE !== uE.runKey;
                pE && null !== uE.runKey && (uE = {
                  ...uE,
                  ran: XE.state.doc,
                  changes: QE.ChangeSet.empty(XE.state.doc.length),
                  lostEdits: !1
                }), uE = {
                  ...uE,
                  runKey: mE,
                  notes: OE,
                  openLine: pE ? null : uE.openLine
                }
              } else EE.is(jX) && (uE = {
                ...uE,
                openLine: EE.value
              });
            return uE === mE ? mE : {
              ...uE,
              placed: zX(EE, uE, XE.state.doc)
            }
          },
          provide: EE => SE.gb.compute([EE], (mE => {
            const {
              openLine: XE,
              placed: uE
            } = mE.field(EE), OE = uE.find((EE => EE.line === XE));
            return OE ? {
              pos: mE.doc.line(OE.lineNow).to,
              above: !1,
              create: UE(OE.line)
            } : null
          }))
        }),
        lE = new Map;

      function UE(EE) {
        let mE = lE.get(EE);
        return mE || (mE = mE => {
          const XE = new TX((() => {
              mE.dispatch({
                effects: jX.of(null)
              })
            })),
            uE = mE => {
              const uE = mE.field(pE).placed.find((mE => mE.line === EE));
              uE && XE.show(uE)
            };
          return uE(mE.state), {
            dom: XE.dom,
            update: EE => {
              uE(EE.state)
            }
          }
        }, lE.set(EE, mE)), mE
      }
      const DE = SE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.DX = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = EE => {
            const mE = this.view.state.field(pE).openLine;
            this.view.dispatch({
              effects: jX.of(mE === EE ? null : EE)
            })
          }, this.DX = this.chips(), this.unsubscribe = XE.subscribe((() => {
            this.schedule()
          }))
        }
        update(mE) {
          const XE = mE.state.field(pE);
          (mE.docChanged || mE.viewportChanged || mE.startState.field(pE) !== XE) && (this.DX = this.chips()), mE.docChanged && this.schedule(), OE.set(EE, XE)
        }
        destroy() {
          var EE;
          window.clearTimeout(null !== (EE = this.timer) && void 0 !== EE ? EE : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: EE
          } = this.view, mE = [... function(EE, mE, XE) {
            const uE = EE.filter(mE).sort(((EE, mE) => AX(mE) - AX(EE) || EE.line - mE.line));
            return new Set(uE.slice(0, XE))
          }(EE.field(pE).placed, (mE => {
            const {
              from: XE,
              to: uE
            } = EE.doc.line(mE.lineNow);
            return this.view.PXE.some((EE => EE.from <= uE && EE.to >= XE))
          }), yX)].map((mE => SE.b.widget({
            widget: new SX(mE, this.toggle),
            side: 1
          }).range(EE.doc.line(mE.lineNow).to)));
          return SE.b.set(mE, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), bX))
        }
        refresh() {
          const uE = XE.getState(),
            OE = LX(uE),
            lE = this.view.state.field(pE),
            UE = OE !== lE.runKey && null !== lE.runKey ? this.view.state.doc : lE.ran,
            DE = null === OE ? [] : PX(uE, EE, UE.toString(), mE);
          OE === lE.runKey && QX(DE) === QX(lE.notes) || this.view.dispatch({
            effects: hX.of({
              runKey: OE,
              notes: DE
            })
          })
        }
      }, {
        provide: EE => SE.f.DX.of((mE => {
          var XE, uE;
          return null !== (XE = null === (uE = mE.plugin(EE)) || void 0 === uE ? void 0 : uE.DX) && void 0 !== XE ? XE : SE.b.none
        }))
      });
      return [pE, DE, (0, SE.C)({
        class: "cm-codeNotesGutter",
        markers: EE => {
          const {
            doc: mE
          } = EE.state, XE = EE.state.field(pE).placed.map((EE => new iX(EE).range(mE.line(EE.lineNow).from)));
          return QE.E.of(XE, !0)
        },
        initialSpacer: () => new iX(null),
        domEventHandlers: {
          mousedown: (EE, mE, XE) => {
            const uE = ((EE, mE) => {
              const {
                placed: XE,
                openLine: uE
              } = EE.state.field(pE), OE = XE.find((EE => EE.lineNow === mE));
              return !!OE && (EE.dispatch({
                effects: jX.of(uE === OE.line ? null : OE.line)
              }), !0)
            })(EE, EE.state.doc.lineAt(mE.from).number);
            return uE && XE.preventDefault(), uE
          }
        }
      })]
    }
    var RX = XE(42157);

    function BX(EE, mE, XE) {
      const uE = XE || "\n",
        OE = EE.getSourceFile(mE);
      (null === OE || void 0 === OE ? void 0 : OE.text) !== uE && (OE && EE.deleteFile(mE), EE.createFile(mE, uE))
    }
    const fX = new WeakMap;

    function KX(EE, mE) {
      let XE;
      const uE = new Map;
      return OE => {
        var pE, lE, UE;
        null === (pE = XE) || void 0 === pE || pE.disconnect(), XE = new WX;
        const DE = XE.whenVisible,
          qE = EE.languageService.getCompletionsAtPosition(mE, OE.pos, {}),
          CE = EE.getSourceFile(mE);
        if (!qE) return {
          from: OE.pos,
          options: []
        };
        let IE = null !== (lE = null === (UE = qE.optionalReplacementSpan) || void 0 === UE ? void 0 : UE.start) && void 0 !== lE ? lE : OE.pos;
        if (!qE.optionalReplacementSpan) {
          const EE = OE.state.doc.sliceString(0, OE.pos);
          for (; IE > 0 && /[\w$]/.test(EE[IE - 1]);) IE--
        }
        const cE = qE.entries.filter((EE => EE.kind !== eE().ScriptElementKind.warning));
        return {
          from: IE,
          options: cE.map((XE => {
            var pE, lE, UE, qE;
            const cE = null !== (pE = null === (lE = XE.replacementSpan) || void 0 === lE ? void 0 : lE.start) && void 0 !== pE ? pE : IE,
              LE = XE.replacementSpan ? XE.replacementSpan.start + XE.replacementSpan.length : OE.pos,
              ME = null !== (UE = XE.insertText) && void 0 !== UE ? UE : XE.name;
            let AE;
            const PE = () => (AE || EE.getSourceFile(mE) !== CE || (AE = EE.languageService.getCompletionEntryDetails(mE, OE.pos, XE.name, {}, XE.source, {}, XE.data)), AE),
              oE = {
                label: XE.name,
                info: () => {
                  var EE;
                  const mE = eE().displayPartsToString(null === (EE = PE()) || void 0 === EE ? void 0 : EE.documentation);
                  return mE ? document.createTextNode(mE) : null
                },
                apply: EE => {
                  EE.dispatch({
                    changes: {
                      from: cE,
                      to: LE,
                      insert: ME
                    },
                    selection: {
                      anchor: cE + ME.length
                    }
                  })
                }
              };
            return fX.set(oE, {
              details: PE,
              whenVisible: DE,
              knownType: uE,
              typeKey: `${XE.name}\0${null!==(qE=XE.source)&&void 0!==qE?qE:""}`
            }), oE
          }))
        }
      }
    }
    const gX = {
      position: 80,
      render(EE) {
        const mE = fX.get(EE);
        if (!mE) return null;
        const XE = document.createElement("span");
        return XE.className = "cm-completionDetail", XE.textContent = mE.knownType.get(mE.typeKey) || "\xa0", mE.whenVisible(XE, (() => {
          const EE = mE.details();
          if (EE) {
            const uE = eE().displayPartsToString(EE.displayParts);
            mE.knownType.set(mE.typeKey, uE), XE.textContent = uE || "\xa0"
          }
        })), XE
      }
    };
    class WX {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((EE => {
          for (const uE of EE) {
            var mE, XE;
            if (uE.isIntersecting) null === (mE = this.observer) || void 0 === mE || mE.unobserve(uE.target), null === (XE = this.callbacks.get(uE.target)) || void 0 === XE || XE()
          }
        })), this.whenVisible = (EE, mE) => {
          this.observer ? (this.callbacks.set(EE, mE), this.observer.observe(EE)) : mE()
        }
      }
      disconnect() {
        var EE;
        null === (EE = this.observer) || void 0 === EE || EE.disconnect()
      }
    }
    var xX = XE(1412);
    const NX = new Set(["(", "{", "[", "<"]),
      FX = new Set([")", "}", "]", ">"]),
      wX = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function GX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function XE(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = [];
        for (const OE of EE) {
          let EE;
          EE = "punctuation" === OE.kind ? wX.text : "parameterName" === OE.kind ? wX.parameterName : mE, uE.push({
            str: OE.text,
            style: {
              color: EE,
              opacity: XE ? .5 : void 0
            }
          })
        }
        return uE
      }
      const uE = [];
      if (uE.push(...XE(EE.prefixDisplayParts, wX.text)), EE.parameters.length > 0) {
        uE.push("\n");
        for (let OE = 0; OE < EE.parameters.length; OE++) {
          const pE = EE.parameters[OE];
          uE.push("\t"), uE.push(...XE(pE.displayParts, wX.parameter, null !== mE && OE !== mE)), uE.push("\n")
        }
      }
      return uE.push(...XE(EE.suffixDisplayParts, wX.suffix)), EE.documentation && (uE.push("\n\n"), uE.push(...XE(EE.documentation, wX.docs))), uE
    }
    var vX = function(EE) {
      return EE[EE.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", EE[EE.DuplicateIdentifier = 2300] = "DuplicateIdentifier", EE
    }(vX || {});
    const nX = new Set([vX.DuplicateIdentifier]),
      VX = new Set([vX.VariableDefinedElsewhere]),
      YX = new Set([]),
      kX = "/index.js";

    function rX(EE) {
      return "/" + EE
    }

    function ZX(EE) {
      return !!EE && ((0, yE.r)(EE) || (0, yE.o)(EE))
    }

    function dX(EE, mE, XE) {
      return () => {
        let uE = [...mE.languageService.getSemanticDiagnostics(XE), ...mE.languageService.getSyntacticDiagnostics(XE)];
        return uE = uE.filter((EE => !(0, hE.H)(EE.start) && !(0, hE.H)(EE.length) && !nX.has(EE.code))), EE || (uE = uE.filter((EE => !VX.has(EE.code)))), uE.map((EE => ({
          from: EE.start,
          to: EE.start + EE.length,
          message: "string" === typeof EE.messageText ? EE.messageText : EE.messageText.messageText,
          severity: YX.has(EE.code) ? "warning" : "error"
        })))
      }
    }

    function aX(EE) {
      return mE => {
        const XE = document.createElement("div");
        XE.className = "CodeEditorTooltip";
        let uE = !1;
        return queueMicrotask((() => {
          uE || (UE.render((0, xX.jsx)(cE.c, {
            text: EE
          }), XE), mE.requestMeasure())
        })), {
          dom: XE,
          destroy() {
            uE = !0, queueMicrotask((() => {
              UE.unmountComponentAtNode(XE)
            }))
          }
        }
      }
    }

    function tX(EE, mE, XE) {
      return uE => {
        var OE;
        if (!mE) return [];
        const pE = null === (OE = uE.selection.Dc[0]) || void 0 === OE ? void 0 : OE.head;
        if (void 0 === pE) return [];
        const lE = EE.languageService.getSignatureHelpItems(XE, pE, {});
        if (!lE || !lE.items.length) return [];
        const UE = lE.applicableSpan.start - lE.items[0].prefixDisplayParts.map((EE => EE.text)).join("").length,
          DE = lE.applicableSpan.start,
          qE = uE.doc.lineAt(pE),
          CE = qE.from,
          IE = Math.min(qE.to, pE);
        let cE, LE;
        return UE < CE ? (cE = CE, LE = IE) : (cE = UE, LE = DE), [{
          pos: cE,
          end: LE,
          above: !1,
          create: aX(GX(lE.items[0], lE.argumentIndex))
        }]
      }
    }

    function Eu(EE, mE) {
      return (XE, uE, OE) => {
        const pE = EE.languageService.getQuickInfoAtPosition(mE, uE);
        if (!pE) return [];
        const lE = pE.textSpan.start,
          UE = pE.textSpan.start + pE.textSpan.length;
        if (uE < lE || uE >= UE) return [];
        if (pE.kind === eE().ScriptElementKind.memberFunctionElement || pE.kind === eE().ScriptElementKind.variableElement && "declare" === pE.kindModifiers) {
          const EE = pE.displayParts.findIndex((EE => "space" === EE.kind)); - 1 !== EE && (pE.displayParts = pE.displayParts.slice(EE));
          const mE = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            XE = pE.displayParts.findIndex((EE => "punctuation" === EE.kind && "(" === EE.text)); - 1 !== XE && (mE.prefixDisplayParts = pE.displayParts.slice(0, XE + 1), pE.displayParts = pE.displayParts.slice(XE + 1));
          const uE = pE.displayParts.findLastIndex((EE => "punctuation" === EE.kind && ")" === EE.text)); - 1 !== uE && (mE.suffixDisplayParts = pE.displayParts.slice(uE), pE.displayParts = pE.displayParts.slice(0, uE));
          let OE = 0,
            DE = [];
          for (const lE of pE.displayParts)
            if (NX.has(lE.text) ? OE++ : FX.has(lE.text) && OE--, "lineBreak" !== lE.kind) {
              if ("space" === lE.kind) {
                if (0 === DE.length) continue;
                DE.push({
                  kind: "space",
                  text: " "
                })
              } else DE.push(lE);
              0 === OE && "," === lE.text && (mE.parameters.push({
                displayParts: DE
              }), DE = [])
            } return DE.length > 0 && mE.parameters.push({
            displayParts: DE
          }), mE.documentation = pE.documentation, [{
            pos: lE,
            end: UE,
            above: !0,
            create: aX(GX(mE))
          }]
        }
        const DE = [];
        for (const EE of pE.displayParts) DE.push({
          str: EE.text,
          style: {
            color: wX.text
          }
        });
        if (pE.documentation) {
          DE.push("\n\n");
          for (const EE of pE.documentation) DE.push({
            str: EE.text,
            style: {
              color: wX.docs
            }
          })
        }
        return [{
          pos: lE,
          end: UE,
          above: !0,
          create: aX(DE)
        }]
      }
    }
    const mu = {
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
      semicolons: eE().SemicolonPreference.Insert
    };
    const Xu = pE.g.define(),
      uu = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ou(EE) {
      let {
        isLobbyCode: mE,
        code: XE,
        onChange: UE,
        canEditCode: cE,
        setTemporaryMessage: ME,
        onEscape: hE,
        showTooltips: VE,
        lightMode: YE,
        collabState: rE,
        onRemoteDocChange: ZE,
        files: dE,
        activePath: aE,
        pluginName: Em,
        pluginFile: mm,
        pluginSource: Xm,
        setActiveDocReplacer: Om,
        showAiHints: lm,
        canAiChangeCode: Um = cE,
        consoleStore: qm
      } = EE;
      const [Cm, Im] = (0, lE.useState)(null), cm = null === rE || void 0 === rE ? void 0 : rE.version, Lm = null === rE || void 0 === rE ? void 0 : rE.clientID, Mm = (0, lE.useRef)({
        isLobbyCode: mE,
        files: dE,
        code: XE,
        activePath: aE
      }), em = (0, lE.useRef)(ZE);
      em.current = ZE;
      const Am = (0, lE.useRef)(null),
        Pm = (0, lE.useRef)(rE);
      Pm.current = rE;
      const Tm = (0, lE.useRef)(null),
        ym = (0, lE.useRef)(null),
        bm = (0, lE.useRef)(null),
        Hm = (0, lE.useRef)(hE);
      Hm.current = hE;
      const hm = (0, lE.useRef)(XE);
      hm.current = XE;
      const jm = (0, lE.useRef)(Xm);
      jm.current = Xm;
      const [zm] = (0, RX.x)(RX.n), [Qm] = (0, RX.x)(RX.s), [im] = (0, RX.x)(RX.u), Bm = function(EE, mE, XE, uE) {
        return XE ? `/plugin-preview/${XE}/${null!==uE&&void 0!==uE?uE:"index.ts"}` : EE ? rX(null !== mE && void 0 !== mE ? mE : TE.i) : kX
      }(mE, aE, Em, mm);
      (0, lE.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: EE,
            files: mE,
            code: XE,
            activePath: uE
          } = Mm.current, OE = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: eE().ModuleKind.ESNext,
            moduleResolution: eE().ModuleResolutionKind.Bundler,
            target: eE().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(JE.h).map((EE => [EE.specifier, [EE.typesVfsPath]])))
            }
          }, pE = new Map, lE = [];
          if (EE) {
            const EE = null !== mE && void 0 !== mE ? mE : {
              [TE.i]: XE || "\n"
            };
            for (const [mE, XE] of Object.entries(EE)) {
              const EE = rX(mE);
              pE.set(EE, XE || "\n"), lE.push(EE)
            }
            const OE = rX(null !== uE && void 0 !== uE ? uE : TE.i);
            pE.has(OE) ? pE.set(OE, XE || "\n") : (pE.set(OE, XE || "\n"), lE.push(OE)), pE.set("/node_modules/@bloxd/index.d.ts", CE.default), lE.push("/node_modules/@bloxd/index.d.ts");
            for (const mE of Object.values(JE.h)) {
              pE.set(mE.typesVfsPath, mE.types), lE.push(mE.typesVfsPath);
              for (const [EE, XE] of Object.entries(mE.files)) {
                const uE = `/plugin-preview/${mE.name}/${EE}`;
                pE.set(uE, XE || "\n"), lE.push(uE)
              }
            }
          } else pE.set(kX, XE || "\n"), lE.push(kX);
          pE.set("/globals.d.ts", EE ? qE.c : DE.e), pE.set("/lib.d.ts", IE.c), lE.push("/globals.d.ts", "/lib.d.ts");
          const UE = LE.c(pE),
            cE = LE.g(UE, lE, eE(), OE);
          Im({
            QI: cE,
            fsMap: pE
          })
        }()
      }), []), (0, lE.useEffect)((() => {
        var EE, uE;
        if (!Cm || !mE) return;
        const {
          QI: OE,
          fsMap: pE
        } = Cm;
        if (function(EE, mE, XE) {
            const uE = new Set;
            for (const [OE, pE] of Object.entries(XE)) {
              const XE = rX(OE);
              uE.add(XE);
              const lE = pE || "\n";
              mE.get(XE) !== lE && (mE.set(XE, lE), BX(EE, XE, lE))
            }
            for (const OE of [...mE.keys()]) "/globals.d.ts" === OE || "/lib.d.ts" === OE || OE.startsWith("/node_modules/") || OE.startsWith("/plugin-preview/") || uE.has(OE) || (mE.delete(OE), EE.getSourceFile(OE) && EE.deleteFile(OE))
          }(OE, pE, null !== dE && void 0 !== dE ? dE : {
            [TE.i]: XE || "\n"
          }), Em) return void BX(OE, Bm, Xm || "\n");
        const lE = null !== (EE = null === (uE = Am.current) || void 0 === uE ? void 0 : uE.state.doc.toString()) && void 0 !== EE ? EE : XE;
        BX(OE, Bm, lE || "\n")
      }), [dE, aE, Cm, Em, Xm, Bm, XE, mE]), (0, lE.useEffect)((() => {
        if (!Cm) return;
        const {
          QI: EE
        } = Cm;
        BX(EE, Bm, (Em ? Xm : XE) || "\n")
      }), [XE, Em, Xm, Bm, Cm]), (0, lE.useEffect)((() => () => {
        ym.current && (ym.current(), ym.current = null)
      }), []), (0, lE.useEffect)((() => (Om(((EE, mE) => {
        if (Em) return !1;
        const XE = Am.current,
          uE = Pm.current,
          OE = uE ? (0, yE.w)(uE.docKey) : null;
        if (!XE || !uE || Tm.current !== uE.clientID || EE !== OE) return !1;
        const pE = XE.state.doc.toString();
        return pE !== mE && XE.dispatch({
          changes: {
            from: 0,
            to: pE.length,
            insert: mE
          }
        }), !0
      })), () => {
        Am.current = null, Tm.current = null, Om(null)
      })), [Om, Em]);
      const fm = mE ? Em ? null : null !== aE && void 0 !== aE ? aE : TE.i : am.e,
        Km = pm(Am, fm);
      Dm(Am, ME), (0, HE.c)("FormatCode", (() => {
        if (!Cm || !Am.current || Em) return;
        const {
          QI: EE,
          fsMap: XE
        } = Cm, uE = EE.getSourceFile(Bm).getFullText();
        let OE = 0;
        if (mE && dE)
          for (const [mE, UE] of Object.entries(dE)) mE !== (null !== aE && void 0 !== aE ? aE : TE.i) && (OE += UE.length);
        const pE = function(EE, mE, XE, uE, OE) {
          const pE = EE.languageService.getFormattingEditsForDocument(uE, mu);
          if (!pE.length) return jE.d.error("Code is already formatted.");
          pE.sort(((EE, mE) => mE.span.start - EE.span.start));
          let lE = EE.getSourceFile(uE).getFullText();
          for (const UE of pE) lE = lE.slice(0, UE.span.start) + UE.tC + lE.slice(UE.span.start + UE.span.length);
          return lE !== (XE ? (0, bE.j)(lE, OE) : (0, bE.h)(lE)) ? jE.d.error("Formatting the code will go beyond the character limit.") : jE.d.value(lE)
        }(EE, 0, mE, Bm, OE);
        if (pE.isError()) return void ME({
          message: pE.asError().message,
          type: "warning"
        });
        const lE = pE.getValue();
        lE && (Am.current.dispatch({
          changes: {
            from: 0,
            to: uE.length,
            insert: lE
          },
          selection: {
            anchor: lE.length
          }
        }), BX(EE, Bm, lE), UE(lE))
      }));
      const gm = (0, lE.useMemo)((() => {
        if (!Cm) return [];
        const {
          QI: EE,
          fsMap: XE
        } = Cm;
        ! function(EE, mE, XE, uE) {
          if (EE.getSourceFile(XE)) return;
          const OE = uE || "\n";
          mE.set(XE, OE), EE.createFile(XE, OE)
        }(EE, XE, Bm, (Em ? jm.current : hm.current) || "\n");
        const lE = mE && ZX(Em ? null !== mm && void 0 !== mm ? mm : "index.ts" : aE),
          UE = [(0, OE.e)({
            jsx: !1,
            typescript: lE
          }), pE.d.highest(pE.c.domEventHandlers({
            keydown: EE => (EE.stopPropagation(), !1)
          })), pE.d.lowest(pE.c.domEventHandlers({
            keydown: EE => "Escape" === EE.key && (Hm.current(), !0)
          })), (0, uE.c)({
            override: [KX(EE, Bm)],
            addToOptions: [gX]
          }), SE.m.fromClass(class {
            constructor(EE) {
              this.view = EE, this.timeout = null, this.scheduleParse()
            }
            update(EE) {
              (EE.docChanged || EE.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const EE = this.view.viewport.to;
                (0, xE.bb)(this.view.state, EE) || (0, xE.D)(this.view, EE, NE) || this.scheduleParse()
              }), FE))
            }
          }), ...tE, ...um, pE.c.lineWrapping, pE.i.define({
            create: tX(EE, VE, Bm),
            update(mE, XE) {
              const uE = XE.effects.some((EE => EE.is(Xu)));
              return XE.docChanged || XE.selection || uE ? (BX(EE, Bm, XE.state.doc.toString()), tX(EE, VE, Bm)(XE.state)) : mE
            },
            provide: EE => pE.q.computeN([EE], (mE => mE.field(EE)))
          }), (0, pE.p)(Eu(EE, Bm)), (0, PE.g)(dX(mE, EE, Bm)), pE.l.fromClass(class {
            constructor(EE) {
              this.view = EE, this.searchPanel = null
            }
            update(EE) {
              const mE = EE.view.dom.querySelector(".cm-search");
              if (mE !== this.searchPanel) {
                if (this.searchPanel = mE, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (EE => {
                  "Escape" === EE.key && (0, AE.e)(this.view), EE.stopPropagation()
                }))
              }
            }
          })];
        var DE;
        mE && !Em && im && UE.push((DE = {
          source: fE.e,
          now: Date.now,
          translate: om,
          plainWords: Jm
        }, [Sm.init((() => sm(DE))), Rm(DE), Wm(DE)])), lm && !Em && UE.push(uX(mE ? null !== aE && void 0 !== aE ? aE : TE.i : am.e, Um)), qm && !Em && UE.push(sX(mE ? null !== aE && void 0 !== aE ? aE : TE.i : am.e, {
          errors: zm,
          logs: Qm
        }, qm));
        const qE = Pm.current;
        if (qE && !Em) {
          UE.push(... function(EE, mE, XE, uE, OE) {
            let pE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const lE = (0, yE.w)(XE),
              UE = SE.m.fromClass(class {
                constructor(EE) {
                  this.view = EE, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = RE.n.subscribe("codeCollab", (EE => {
                    EE.docKey === lE && EE.type === yE.g.Updates && (EE.updates ? this.applyUpdates(EE.updates) : this.pull())
                  })), this.runToken = RE.n.subscribe("codeCollabRun", (EE => {
                    EE.docKey === lE && (this.queuedRuns.push({
                      runId: EE.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, zE.j)(this.view.state).length > 0) return;
                  const EE = Date.now() - fE.b / 2;
                  for (const {
                      runId: mE,
                      queuedAt: XE
                    }
                    of this.queuedRuns) XE >= EE && iE.gameBridge.send("sendCodeCollab", {
                    qE: yE.c.Run,
                    CE: lE,
                    IE: mE
                  });
                  this.queuedRuns = []
                }
                applyUpdates(EE) {
                  const mE = JSON.parse(EE).map((EE => ({
                    clientID: EE.clientID,
                    changes: QE.ChangeSet.fromJSON(EE.changes)
                  })));
                  mE.length > 0 && (this.view.dispatch((0, zE.g)(this.view.state, mE)), OE && OE(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(EE) {
                  pE && (EE.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const EE = (0, zE.j)(this.view.state);
                  if (this.pushing || !EE.length) return;
                  const mE = Date.now() - this.lastPushTime;
                  if (mE < WE) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), WE - mE)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), KE);
                  const XE = (0, zE.f)(this.view.state),
                    OE = EE.map((EE => ({
                      clientID: EE.clientID,
                      changes: EE.changes.toJSON()
                    }))),
                    pE = JSON.stringify(OE);
                  pE.length <= yE.j ? iE.gameBridge.send("sendCodeCollab", {
                    qE: yE.c.Push,
                    CE: lE,
                    IE: XE,
                    ME: pE
                  }) : (0, BE.postJsonWithMetricsCookiesAndJsonResponse)(`${uE.gsUrl}/code/collab-push`, sE.l["collab-push"].toBuffer({
                    gameNameWithVariation: uE.gameNameWithVariation,
                    lobbyName: uE.lobbyName,
                    docKey: lE,
                    version: XE,
                    updates: pE
                  }), {
                    retries: 0
                  }).catch((EE => {
                    console.error("[CodeCollab] HTTP push failed", EE)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const EE = (0, zE.f)(this.view.state);
                  (0, BE.postJsonWithMetricsCookiesAndJsonResponse)(`${uE.gsUrl}/code/collab-pull`, sE.l["collab-pull"].toBuffer({
                    gameNameWithVariation: uE.gameNameWithVariation,
                    lobbyName: uE.lobbyName,
                    docKey: lE,
                    fromVersion: EE
                  }), {
                    retries: 1
                  }).then((EE => {
                    this.destroyed || (EE.fullDoc ? RE.n.DI("codeCollabRejoin", {
                      docKey: lE,
                      doc: EE.fullDoc,
                      version: EE.version
                    }) : this.applyUpdates(EE.updates))
                  })).catch((EE => {
                    console.error("[CodeCollab] Pull failed", EE)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const EE = Date.now();
                  if (EE - this.lastCursorSent < gE) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), gE)));
                  this.lastCursorSent = EE;
                  const mE = this.view.state.selection.main;
                  iE.gameBridge.send("sendCodeCollab", {
                    qE: yE.c.Cursor,
                    CE: lE,
                    oE: mE.anchor,
                    JE: mE.head
                  })
                }
                destroy() {
                  this.destroyed = !0, RE.n.unsubscribe(this.subToken), RE.n.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, zE.e)({
              startVersion: EE,
              clientID: mE
            }), UE]
          }(cm, Lm, qE.docKey, qE.httpConfig, (EE => {
            var mE;
            null === (mE = em.current) || void 0 === mE || mE.call(em, EE)
          }), cE));
          const EE = function(EE, mE) {
            const XE = (0, yE.w)(EE);
            return {
              extensions: [kE],
              connect(EE) {
                if (mE) {
                  const XE = mE.map((EE => GE.of({
                    playerId: EE.playerId,
                    playerName: EE.playerName,
                    colour: EE.colour,
                    anchor: EE.anchor,
                    head: EE.head,
                    lastMoved: Date.now()
                  })));
                  XE.length > 0 && EE.dispatch({
                    effects: XE
                  })
                }
                const uE = RE.n.subscribe("codeCollab", (mE => {
                    if (mE.docKey === XE)
                      if (mE.type === yE.g.RemoteCursor) EE.dispatch({
                        effects: GE.of({
                          playerId: mE.playerId,
                          playerName: mE.playerName,
                          colour: mE.colour,
                          anchor: mE.anchor,
                          head: mE.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (mE.type === yE.g.Presence) {
                      const XE = JSON.parse(mE.peers),
                        uE = new Set(XE.map((EE => EE.playerId))),
                        OE = EE.state.field(kE),
                        pE = [];
                      for (const [EE] of OE.cursors) uE.has(EE) || pE.push(vE.of(EE));
                      pE.length > 0 && EE.dispatch({
                        effects: pE
                      })
                    }
                  })),
                  OE = setInterval((() => {
                    EE.dom.isConnected ? EE.dispatch({
                      effects: nE.of(Date.now())
                    }) : clearInterval(OE)
                  }), wE);
                return () => {
                  RE.n.unsubscribe(uE), clearInterval(OE)
                }
              }
            }
          }(qE.docKey, qE.existingCursors);
          UE.push(...EE.extensions), bm.current = EE.connect
        } else bm.current = null;
        return UE
      }), [mE, Cm, VE, cm, Lm, Bm, aE, Em, mm, cE, lm, Um, zm, Qm, im, qm]);
      if (!Cm || !rE && !Em) return (0, xX.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, xX.jsx)(oE.b, {})
      });
      const xm = Em ? `plugin-${Em}-${null!==mm&&void 0!==mm?mm:"index.ts"}` : rE ? `collab-${rE.clientID}` : `local-${mE}`;
      return (0, xX.jsx)(pE.o, {
        value: Em ? null !== Xm && void 0 !== Xm ? Xm : "" : XE,
        onChange: UE,
        extensions: gm,
        className: "CodeEditorContent",
        theme: YE ? dm : "dark",
        editable: cE && !Em,
        basicSetup: uu,
        onCreateEditor: EE => {
          var mE;
          Am.current = EE, Tm.current = null !== (mE = null === rE || void 0 === rE ? void 0 : rE.clientID) && void 0 !== mE ? mE : null, Km(EE), ym.current && ym.current(), bm.current && (ym.current = bm.current(EE))
        }
      }, xm)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);