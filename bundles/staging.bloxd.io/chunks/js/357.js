export const id = 357;
export const ids = [357];
export const modules = {
  54672: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => AA
    });
    var AI = eI(54676),
      XI = eI(54713),
      aI = eI(54715),
      KI = eI(73),
      SI = eI(97),
      fI = eI(54737),
      GI = eI(54741),
      uI = eI(7643),
      yI = eI(54748),
      TI = eI(2492),
      HI = eI(54757),
      vI = eI(54767),
      cI = eI.n(vI),
      JI = eI(54723),
      BI = eI(54728),
      hI = eI(1864),
      pI = eI(42534),
      zI = eI(757),
      dI = eI(4122),
      CI = eI(41590),
      wI = eI(1840),
      mI = eI(725),
      UI = eI(1490),
      sI = eI(54826),
      WI = eI(54678),
      FI = eI(54685),
      lI = eI(2532),
      nI = eI(3333),
      DI = eI(29),
      OI = eI(1374),
      MI = eI(42604);
    const NI = 1e4,
      ZI = 250,
      jI = 250;
    var QI = eI(54700);
    const iI = 50,
      VI = 100;
    const EI = 2e3,
      xI = WI.F.define(),
      YI = WI.F.define(),
      rI = WI.F.define();
    class RI extends FI.r {
      constructor(II, LI, eI) {
        super(), this.colour = II, this.playerName = LI, this.showName = eI
      }
      toDOM() {
        const II = document.createElement("span");
        II.className = "cm-remote-cursor-wrapper", II.style.borderLeftColor = this.colour;
        const LI = document.createElement("span");
        if (LI.className = "cm-remote-cursor", LI.style.borderLeftColor = this.colour, II.appendChild(LI), this.showName) {
          const LI = document.createElement("span");
          LI.className = "cm-remote-cursor-name", LI.style.backgroundColor = this.colour, LI.textContent = this.playerName, II.appendChild(LI)
        }
        return II
      }
      eq(II) {
        return this.colour === II.colour && this.playerName === II.playerName && this.showName === II.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function qI(II, LI) {
      const eI = [],
        AI = [];
      for (const [, KI] of II) {
        const II = LI - KI.lastMoved < EI;
        if (eI.push({
            pos: KI.head,
            decoration: FI.d.widget({
              widget: new RI(KI.colour, KI.playerName, II),
              side: 1
            })
          }), KI.anchor !== KI.head) {
          const II = Math.min(KI.anchor, KI.head),
            LI = Math.max(KI.anchor, KI.head);
          AI.push({
            from: II,
            to: LI,
            decoration: FI.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${KI.colour}33`
              }
            })
          })
        }
      }
      const XI = new WI.y,
        aI = [];
      for (const KI of eI) aI.push({
        bias: 1,
        deco: KI.decoration,
        from: KI.pos,
        to: KI.pos
      });
      for (const KI of AI) aI.push({
        bias: 0,
        deco: KI.decoration,
        from: KI.from,
        to: KI.to
      });
      aI.sort(((II, LI) => II.from - LI.from || II.deco.startSide - LI.deco.startSide || II.bias - LI.bias));
      for (const KI of aI) XI.add(KI.from, KI.to, KI.deco);
      return XI.finish()
    }
    const tI = WI.J.define({
      create: () => ({
        cursors: new Map,
        Oe: FI.d.none
      }),
      update(II, LI) {
        let eI = II.cursors,
          AI = !1;
        if (LI.docChanged) {
          const II = new Map;
          for (const [AI, XI] of eI) II.set(AI, {
            ...XI,
            anchor: LI.changes.mapPos(XI.anchor, 1),
            head: LI.changes.mapPos(XI.head, 1)
          });
          eI = II, AI = !0
        }
        for (const XI of LI.effects)
          if (XI.is(xI)) {
            if (!Number.isInteger(XI.value.anchor) || !Number.isInteger(XI.value.head)) {
              console.warn(`Code Editor: ignored player ${XI.value.playerId}'s cursor at ${XI.value.anchor}-${XI.value.head}`);
              continue
            }
            const aI = LI.state.doc.length,
              KI = {
                ...XI.value,
                anchor: Math.min(XI.value.anchor, aI),
                head: Math.min(XI.value.head, aI)
              };
            eI === II.cursors && (eI = new Map(eI)), eI.set(KI.playerId, KI), AI = !0
          } else XI.is(YI) ? eI.has(XI.value) && (eI === II.cursors && (eI = new Map(eI)), eI.delete(XI.value), AI = !0) : XI.is(rI) && (AI = !0);
        return AI ? {
          cursors: eI,
          Oe: qI(eI, Date.now())
        } : II
      },
      provide: II => FI.i.Oe.from(II, (II => II.Oe))
    });
    const gI = WI.F.define(),
      PI = FI.d.mark({
        class: "CodeInsertFlash"
      }),
      bI = WI.J.define({
        create: () => FI.d.none,
        update(II, LI) {
          let eI = II.map(LI.changes);
          for (const AI of LI.effects) AI.is(gI) && (eI = AI.value ? FI.d.set(PI.range(AI.value.from, AI.value.to)) : FI.d.none);
          return eI
        },
        provide: II => FI.i.Oe.from(II)
      }),
      kI = WI.J.define({
        create: () => !1,
        update: (II, LI) => II || void 0 !== LI.annotation(WI.L.userEvent) && !LI.annotation(WI.L.remote)
      }),
      oI = [bI, kI];

    function IL(II) {
      return II.field(kI)
    }
    const LL = WI.F.define(),
      eL = ["CodeLineFlash", "CodeLineFlashAgain"].map((II => FI.d.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${II} 1500ms ease-out`
        }
      }))),
      AL = [WI.J.define({
        create: () => FI.d.none,
        update(II, LI) {
          let eI = II.map(LI.changes);
          for (const AI of LI.effects)
            if (AI.is(LL)) {
              const II = eL[eI.iter().value === eL[0] ? 1 : 0];
              eI = null === AI.value ? FI.d.none : FI.d.set(II.range(AI.value))
            } return eI
        },
        provide: II => FI.i.Oe.from(II)
      }), FI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.timer = void 0
        }
        update(II) {
          II.transactions.some((II => II.effects.some((II => II.is(LL) && null !== II.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: LL.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      XL = 3e4;

    function aL(II, LI) {
      const eI = (0, KI.useRef)(null);
      (0, KI.useEffect)((() => {
        var II;
        (null === (II = eI.current) || void 0 === II ? void 0 : II.path) !== LI && (eI.current = null)
      }), [LI]);
      const AI = II => {
        var AI;
        const XI = eI.current;
        if (null === II || void 0 === II || !II.dom.isConnected || !XI || XI.path !== LI) return;
        eI.current = null;
        const {
          my: KI
        } = XI;
        if (KI && null !== KI.text && performance.now() - KI.at < XL) {
          const LI = function(II, LI) {
            if (II === LI) return null;
            const eI = Math.min(II.length, LI.length);
            let AI = 0;
            for (; AI < eI && II[AI] === LI[AI];) AI++;
            let XI = 0;
            for (; XI < eI - AI && II[II.length - 1 - XI] === LI[LI.length - 1 - XI];) XI++;
            return {
              from: AI,
              to: II.length - XI,
              insert: LI.slice(AI, LI.length - XI)
            }
          }(II.state.doc.toString(), KI.text);
          null !== LI && II.dispatch({
            changes: LI,
            userEvent: KI.placed ? "input" : void 0
          })
        }
        const {
          doc: SI
        } = II.state, fI = SI.line(Math.min(Math.max(XI.line, 1), SI.lines)), GI = fI.from + Math.min(null !== (AI = XI.column) && void 0 !== AI ? AI : 0, fI.length), uI = [aI.d.scrollIntoView(GI, {
          y: "center"
        }), ...KI ? [] : [LL.of(fI.from)]];
        II.dispatch({
          selection: {
            anchor: GI
          },
          effects: uI,
          userEvent: null !== KI && void 0 !== KI && KI.placed ? "select" : void 0
        }), !1 !== (null === KI || void 0 === KI ? void 0 : KI.focused) && II.focus()
      };
      return (0, wI.i)("CodeEditorGoToLine", (LI => {
        eI.current = LI, AI(II.current)
      })), (0, wI.i)("CodeEditorKeepEdits", (() => {
        const AI = II.current;
        if (null === AI || !AI.dom.isConnected || null === LI) return;
        const {
          doc: XI,
          selection: aI
        } = AI.state, {
          head: KI
        } = aI.main, SI = XI.lineAt(KI), fI = {
          text: (0, sI.j)(AI.state).length > 0 ? XI.toString() : null,
          at: performance.now(),
          focused: AI.hasFocus,
          placed: IL(AI.state)
        };
        eI.current = {
          path: LI,
          line: SI.number,
          column: KI - SI.from,
          my: fI
        }
      })), II => {
        var XI;
        const aI = eI.current;
        !1 === (null === aI || void 0 === aI || null === (XI = aI.my) || void 0 === XI ? void 0 : XI.focused) && aI.path === LI || II.focus(), AI(II)
      }
    }
    var KL = eI(5282),
      SL = eI(1438);

    function fL(II, LI) {
      const {
        t: eI
      } = (0, SL.C)();
      (0, wI.i)("CodeEditorInsertText", (AI => {
        let {
          text: XI,
          focus: aI
        } = AI;
        const KI = II.current,
          SI = null !== KI && void 0 !== KI && KI.dom.isConnected ? function(II, LI) {
            if (!IL(II)) return null;
            const {
              from: eI,
              to: AI
            } = II.selection.main, XI = eI + LI.length;
            return {
              changes: {
                from: eI,
                to: AI,
                insert: LI
              },
              selection: {
                anchor: XI
              },
              effects: [FI.i.scrollIntoView(XI, {
                y: "center"
              }), gI.of({
                from: eI,
                to: XI
              })],
              userEvent: "input"
            }
          }(KI.state, XI) : null;
        null !== KI && null !== SI ? (KI.dispatch(SI), aI && KI.focus(), setTimeout((() => {
          KI.dom.isConnected && KI.dispatch({
            effects: gI.of(null)
          })
        }), 1500)) : (0, KL.f)(XI).then((() => {
          LI({
            message: eI("codeEditorWorld:pickCopied", {
              coords: XI
            }),
            type: "success"
          })
        }), (II => {
          console.error("Pick could not copy the coordinates", II), LI({
            message: eI("codeEditorWorld:pickPlaceCursor", {
              coords: XI
            }),
            type: "warning"
          })
        }))
      }))
    }
    var GL = eI(42598);

    function uL(II, LI) {
      var eI;
      if ("ExportDeclaration" === II.name) {
        var AI;
        const eI = null !== (AI = II.getChild("FunctionDeclaration")) && void 0 !== AI ? AI : II.getChild("VariableDeclaration");
        return eI ? uL(eI, LI) : []
      }
      if ("FunctionDeclaration" === II.name || "VariableDeclaration" === II.name) return II.getChildren("VariableDefinition");
      const XI = "ExpressionStatement" === II.name ? null === (eI = II.getChild("AssignmentExpression")) || void 0 === eI ? void 0 : eI.firstChild : null;
      return "VariableName" === (null === XI || void 0 === XI ? void 0 : XI.name) ? [XI] : "MemberExpression" === (null === XI || void 0 === XI ? void 0 : XI.name) && "globalThis." === LI(XI.from, XI.from + 11) && XI.lastChild ? [XI.lastChild] : []
    }
    var yL = eI(42514);
    const TL = 3e3;

    function HL(II) {
      return II >= 10 ? 5 * Math.round(II / 5) : Math.max(1, Math.round(II))
    }

    function vL(II) {
      return II < 10 ? Math.round(10 * II) / 10 : II < 1e3 ? Math.round(II) : 100 * Math.round(II / 100)
    }

    function cL(II) {
      const LI = Math.floor(II / 1e3);
      return LI < 60 ? {
        unit: "s",
        count: LI
      } : {
        unit: "min",
        count: Math.floor(LI / 60)
      }
    }
    var JL = eI(9361),
      BL = eI(1493);

    function hL(II, LI) {
      return (0, SL.y)(BL.i.get().getCurrentLanguageCode(), II, LI)
    }

    function pL() {
      return BL.i.get().getCurrentLanguageCode() === BL.e.ENGLISH ? JL.k : new Map
    }

    function zL(II, LI) {
      let {
        agoMs: eI
      } = II;
      if (null === eI || eI < 1e3) return LI("codeEditorWhatRan:justNow");
      const {
        unit: AI,
        count: XI
      } = cL(eI);
      return LI("s" === AI ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(XI)
      })
    }

    function dL(II, LI) {
      let {
        errors: eI
      } = II;
      return 1 === eI ? LI("codeEditorConsole:activityErrorsOne") : LI("codeEditorConsole:activityErrors", {
        count: String(eI)
      })
    }

    function CL(II, LI) {
      let {
        ms: eI
      } = II;
      const AI = vL(eI);
      return AI < 1e3 ? LI("codeEditorWhatRan:msTotal", {
        ms: String(AI)
      }) : LI("codeEditorWhatRan:secondsTotal", {
        seconds: (AI / 1e3).toFixed(1)
      })
    }

    function wL(II, LI) {
      let eI;
      return "waiting" === II.state ? LI("codeEditorWhatRan:notYet") : (eI = "running" === II.state ? LI("codeEditorWhatRan:running", {
        count: String(HL(II.perSecond))
      }) : 1 === II.runs ? LI("codeEditorWhatRan:ranOnce", {
        ago: zL(II, LI)
      }) : LI("codeEditorWhatRan:ranTimes", {
        count: String(II.runs),
        ago: zL(II, LI)
      }), eI = LI("codeEditorWhatRan:withTotal", {
        label: eI,
        total: CL(II, LI)
      }), II.errors > 0 ? LI("codeEditorWhatRan:withErrors", {
        label: eI,
        errors: dL(II, LI)
      }) : eI)
    }

    function mL(II, LI, eI) {
      const AI = eI.get(II);
      return void 0 === AI ? LI("codeEditorWhatRan:waitsForUnknown") : LI("codeEditorWhatRan:waitsFor", {
        when: AI
      })
    }
    const UL = 1e3,
      sL = 3e3,
      WL = WI.F.define(),
      FL = WI.J.define({
        create: () => null,
        update(II, LI) {
          for (const eI of LI.effects) eI.is(WL) && (II = eI.value);
          return II
        }
      });

    function lL(II) {
      var LI;
      return JSON.stringify(null !== (LI = null === II || void 0 === II ? void 0 : II.map((II => {
        let {
          callback: LI,
          state: eI,
          runs: AI,
          errors: XI,
          ms: aI,
          fresh: KI,
          perSecond: SI,
          agoMs: fI
        } = II;
        return [LI, eI, AI, XI, vL(aI), KI, HL(SI), null === fI ? null : cL(fI)]
      }))) && void 0 !== LI ? LI : null)
    }

    function nL(II) {
      var LI;
      let {
        source: eI,
        now: AI
      } = II;
      const {
        activity: XI,
        runs: aI
      } = eI.getState();
      return null === XI || "notStarted" === (null === (LI = (0, GL.k)(aI)) || void 0 === LI ? void 0 : LI.verdict) ? null : function(II, LI) {
        const eI = Math.max(1, II.windowMs / 1e3);
        return II.callbacks.filter((II => {
          let {
            callback: LI
          } = II;
          return LI !== yL.k
        })).map((II => {
          let {
            callback: AI,
            runs: XI,
            recentRuns: aI,
            errors: KI,
            ms: SI,
            lastRanAt: fI
          } = II;
          const GI = null === fI ? null : Math.max(0, LI - fI),
            uI = aI / eI;
          let yI = "waiting";
          return null !== GI && (yI = uI > 1 ? "running" : "ran"), {
            callback: AI,
            state: yI,
            runs: XI,
            errors: KI,
            ms: SI,
            fresh: null !== GI && GI <= TL,
            perSecond: uI,
            agoMs: GI
          }
        }))
      }(XI, AI())
    }

    function DL(II) {
      return FI.o.fromClass(class {
        constructor(LI) {
          this.view = LI, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = lL(LI.state.field(FL)), this.unsubscribe = II.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), UL)
        }
        refresh() {
          let LI = nL(II);
          const eI = this.view.state.field(FL);
          null === LI && null !== eI ? (this.clearedAt ??= II.now(), II.now() - this.clearedAt < sL && (LI = eI)) : this.clearedAt = null;
          const AI = lL(LI);
          AI !== this.shown && (this.shown = AI, this.view.dispatch({
            effects: WL.of(LI)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class OL extends FI.r {
      constructor(II, LI) {
        super(), this.text = II, this.className = LI
      }
      eq(II) {
        return II.text === this.text && II.className === this.className
      }
      toDOM() {
        const II = document.createElement("span");
        return II.className = this.className, II.textContent = this.text, II
      }
    }
    class ML extends FI.r {
      constructor(II, LI) {
        super(), this.title = II, this.text = LI
      }
      eq(II) {
        return II.title === this.title && II.text === this.text
      }
      toDOM() {
        const II = document.createElement("div");
        II.className = "WhatRanWaitingBox";
        const LI = document.createElement("strong");
        return LI.textContent = this.title, II.append(LI, ` ${this.text}`), II
      }
    }

    function NL(II) {
      let {
        state: LI,
        fresh: eI,
        errors: AI
      } = II;
      return `WhatRan-${LI}${eI?" WhatRanFresh":""}${AI>0?" WhatRanErrors":""}`
    }

    function ZL(II, LI) {
      let {
        translate: eI,
        plainWords: AI
      } = LI;
      const XI = II.field(FL);
      if (null === XI) return FI.d.none;
      const aI = new Map(XI.map((II => [II.callback, II]))),
        KI = (LI, eI) => II.sliceDoc(LI, eI),
        SI = AI(),
        fI = [];
      for (const {
          callback: GI,
          from: uI,
          to: yI
        }
        of
        function(II, LI, eI) {
          const AI = new Map;
          for (let XI = II.topNode.firstChild; null !== XI; XI = XI.nextSibling)
            for (const II of uL(XI, LI)) {
              const aI = LI(II.from, II.to);
              eI.has(aI) && (AI.delete(aI), AI.set(aI, {
                callback: aI,
                from: XI.from,
                to: XI.to
              }))
            }
          return [...AI.values()]
        }((0, QI.Bb)(II), KI, new Set(aI.keys()))) {
        const LI = aI.get(GI),
          AI = NL(LI),
          XI = FI.d.line({
            class: `WhatRanLine ${AI}`
          }),
          KI = II.doc.lineAt(uI),
          TI = II.doc.lineAt(yI);
        for (let eI = KI.number; eI <= TI.number; eI++) fI.push(XI.range(II.doc.line(eI).from));
        const HI = new OL(wL(LI, eI), `WhatRanLabel ${AI}`);
        if (fI.push(FI.d.widget({
            widget: HI,
            side: 1
          }).range(KI.to)), "waiting" === LI.state) {
          const II = new ML(eI("codeEditorWhatRan:waitingTitle"), mL(GI, eI, SI));
          fI.push(FI.d.widget({
            widget: II,
            block: !0,
            side: 2
          }).range(KI.to))
        }
      }
      return FI.d.set(fI, !0)
    }

    function jL(II) {
      return WI.J.define({
        create: LI => ZL(LI, II),
        update: (LI, eI) => eI.state.field(FL) !== eI.startState.field(FL, !1) || eI.docChanged || (0, QI.Bb)(eI.state) !== (0, QI.Bb)(eI.startState) ? ZL(eI.state, II) : LI,
        provide: II => FI.i.Oe.from(II)
      })
    }
    var QL = eI(54711);
    const iL = "#e45649",
      VL = "#383a42",
      EL = "#696c77",
      xL = "#986801",
      YL = "#e5e5e6",
      rL = "#fafafa",
      RL = "#eaeaeb",
      qL = "#526fff",
      tL = FI.i.theme({
        "&": {
          color: VL,
          backgroundColor: rL
        },
        ".cm-content": {
          caretColor: qL
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: qL
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: VL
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
          backgroundColor: rL,
          color: EL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: YL
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: RL
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: RL,
          borderBottomColor: RL
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: YL,
            color: VL
          }
        }
      }, {
        dark: !1
      }),
      gL = QI.e.define([{
        tag: QL.i.keyword,
        color: "#a626a4"
      }, {
        tag: [QL.i.name, QL.i.deleted, QL.i.character, QL.i.propertyName, QL.i.macroName],
        color: iL
      }, {
        tag: [QL.i.function(QL.i.variableName), QL.i.labelName],
        color: "#4078f2"
      }, {
        tag: [QL.i.color, QL.i.constant(QL.i.name), QL.i.standard(QL.i.name)],
        color: xL
      }, {
        tag: [QL.i.definition(QL.i.name), QL.i.separator],
        color: VL
      }, {
        tag: [QL.i.typeName, QL.i.className, QL.i.number, QL.i.changed, QL.i.annotation, QL.i.modifier, QL.i.self, QL.i.namespace],
        color: "#c18401"
      }, {
        tag: [QL.i.operator, QL.i.operatorKeyword, QL.i.url, QL.i.escape, QL.i.regexp, QL.i.link, QL.i.special(QL.i.string)],
        color: "#0184bc"
      }, {
        tag: [QL.i.meta, QL.i.comment],
        color: EL
      }, {
        tag: QL.i.strong,
        fontWeight: "bold"
      }, {
        tag: QL.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: QL.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: QL.i.link,
        color: EL,
        textDecoration: "underline"
      }, {
        tag: QL.i.heading,
        fontWeight: "bold",
        color: iL
      }, {
        tag: [QL.i.atom, QL.i.bool, QL.i.special(QL.i.variableName)],
        color: xL
      }, {
        tag: [QL.i.processingInstruction, QL.i.string, QL.i.inserted],
        color: "#50a14f"
      }, {
        tag: QL.i.invalid,
        color: "#000000"
      }]),
      PL = [tL, (0, QI.vb)(gL)];
    var bL = eI(42623),
      kL = eI(54832);
    const oL = aI.k.define(),
      Ie = aI.o.define({
        create: () => !1,
        update(II, LI) {
          for (const eI of LI.effects) eI.is(oL) && (II = eI.value);
          return II
        }
      }),
      Le = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ee(II, LI) {
      return [Ie, aI.q.fromClass(class {
        constructor(II) {
          this.view = II, this.onDown = II => {
            const LI = II.target instanceof Element && null !== II.target.closest(".cm-tooltip");
            0 !== II.button || LI || this.view.state.field(Ie) || this.view.dispatch({
              effects: oL.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ie) && this.view.dispatch({
              effects: oL.of(!1)
            })
          }, II.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), aI.x.compute(["selection", Ie], (eI => function(II, LI, eI) {
        const AI = II.selection.main;
        return AI.empty || II.field(Ie) || II.sliceDoc(AI.from, AI.to).trim().length < 2 ? null : {
          pos: AI.from,
          above: !0,
          create: II => {
            const AI = document.createElement("div");
            AI.className = "CodeSelectionActions", AI.setAttribute("role", "toolbar"), AI.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: XI,
                label: aI
              }
              of Le) {
              if (!eI && "explain" !== XI) continue;
              const KI = document.createElement("button");
              KI.type = "button", KI.textContent = aI, "change" !== XI && (KI.title = kL.b, KI.dataset.asksAi = "true"), KI.addEventListener("mousedown", (II => {
                II.preventDefault()
              })), KI.addEventListener("click", (() => {
                const eI = II.state.selection.main;
                if (eI.empty) return;
                const AI = {
                  action: XI,
                  path: LI,
                  fromLine: II.state.doc.lineAt(eI.from).number,
                  toLine: II.state.doc.lineAt(eI.to > eI.from && II.state.doc.lineAt(eI.to).from === eI.to ? eI.to - 1 : eI.to).number,
                  text: II.state.sliceDoc(eI.from, eI.to)
                };
                DI.i.zy("WorldCodeAiSelection", AI), II.dispatch({
                  selection: {
                    anchor: eI.to
                  }
                })
              })), AI.appendChild(KI)
            }
            return {
              dom: AI
            }
          }
        }
      }(eI, II, LI)))]
    }
    var Ae = eI(42596);
    const Xe = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      ae = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Ke(II, LI) {
      const eI = II[LI];
      let AI = "",
        XI = !1,
        aI = LI + 1;
      for (; aI < II.length && II[aI] !== eI && ("`" === eI || "\n" !== II[aI]);)
        if ("\\" !== II[aI]) "`" === eI && "$" === II[aI] && "{" === II[aI + 1] && (XI = !0), XI || (AI += II[aI]), aI++;
        else {
          var KI;
          const LI = null !== (KI = II[aI + 1]) && void 0 !== KI ? KI : "";
          var SI;
          XI || (AI += null !== (SI = ae[LI]) && void 0 !== SI ? SI : LI), aI += 2
        } return {
        end: aI + 1,
        text: AI,
        dynamic: XI
      }
    }

    function Se(II) {
      const LI = [],
        eI = new Map,
        AI = [];
      let XI = 1,
        aI = 0;
      for (; aI < II.length;) {
        const SI = II[aI];
        if ("\n" === SI) XI++, aI++;
        else if ("/" === SI && "/" === II[aI + 1]) aI = II.indexOf("\n", aI), aI = -1 === aI ? II.length : aI;
        else if ("/" === SI && "*" === II[aI + 1]) {
          const LI = II.indexOf("*/", aI + 2),
            eI = -1 === LI ? II.length : LI + 2;
          XI += II.slice(aI, eI).split("\n").length - 1, aI = eI
        } else if ("'" === SI || '"' === SI || "`" === SI) {
          const {
            end: LI
          } = Ke(II, aI);
          XI += II.slice(aI, LI).split("\n").length - 1, aI = LI
        } else if ("{" === SI) AI.push(aI++);
        else if ("}" === SI) {
          const II = AI.pop();
          void 0 !== II && eI.set(II, aI), aI++
        } else {
          var KI;
          Xe.lastIndex = aI;
          if (!(/[\w$.]/.test(null !== (KI = II[aI - 1]) && void 0 !== KI ? KI : "") ? null : Xe.exec(II))) {
            aI++;
            continue
          }
          const eI = Xe.lastIndex,
            AI = II[eI],
            SI = "'" === AI || '"' === AI || "`" === AI ? Ke(II, eI).text : "";
          LI.push({
            pos: aI,
            line: XI,
            literal: "" === SI ? null : SI
          }), aI = eI
        }
      }
      return {
        code: II,
        logCalls: LI,
        closingBrace: eI
      }
    }

    function fe(II, LI) {
      const eI = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${AI=LI,AI.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var AI;
      const XI = [...II.matchAll(eI)];
      if (1 !== XI.length) return;
      const {
        index: aI
      } = XI[0];
      return {
        line: II.slice(0, aI).split("\n").length,
        index: aI,
        end: aI + XI[0][0].length
      }
    }

    function Ge(II, LI) {
      var eI;
      return null === (eI = fe(II, LI)) || void 0 === eI ? void 0 : eI.line
    }

    function ue(II, LI) {
      const eI = fe(II.code, LI);
      if (!eI) return;
      const AI = II.code.indexOf("\n", II.code.indexOf("\n", eI.end) + 1),
        XI = -1 === AI ? II.code.length : AI;
      for (const [aI, KI] of II.closingBrace)
        if (aI >= eI.end && aI < XI) return {
          from: aI,
          to: KI
        }
    }

    function ye(II, LI, eI, AI) {
      const XI = new Map;
      for (const KI of new Set([...AI, eI])) {
        const LI = ue(II, KI);
        LI && XI.set(KI, LI)
      }
      if (eI !== yL.k && !XI.has(eI)) return;
      const aI = II.logCalls.filter((II => {
        if (null !== II.literal && !LI.startsWith(`"${II.literal}`)) return !1;
        for (const [LI, AI] of XI)
          if (LI !== eI && II.pos > AI.from && II.pos < AI.to) return !1;
        return !0
      }));
      return 1 === aI.length ? aI[0].line : void 0
    }

    function Te(II) {
      var LI;
      const eI = II.runs.at(-1);
      return "pending" === (null === eI || void 0 === eI ? void 0 : eI.verdict) ? null : null !== (LI = null === eI || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : 0
    }

    function He(II, LI) {
      return "notStarted" === II.kind || "notStarted" !== (null === LI || void 0 === LI ? void 0 : LI.verdict) && ("error" === II.kind || "log" === II.kind)
    }

    function ve(II, LI, eI) {
      const AI = (0, yL.q)(II.kind);
      return {
        line: LI,
        kind: AI ? "error" : "log",
        anchor: eI,
        ...void 0 !== II.callback ? {
          callback: II.callback
        } : {},
        text: AI ? (0, Ae.d)(II.text).text : II.text,
        raw: II.text,
        count: II.count,
        lastAt: II.lastAt,
        emptyValue: AI && /\b(?:undefined|null)\b/.test(II.text),
        entryIds: [II.id]
      }
    }

    function ce(II) {
      return ("error" === II.kind ? 2 : 0) + ("line" === II.anchor ? 1 : 0)
    }

    function Je(II, LI, eI, AI) {
      var XI;
      const aI = II.runs.at(-1),
        KI = null !== (XI = null === aI || void 0 === aI ? void 0 : aI.callbacks) && void 0 !== XI ? XI : [],
        SI = new Map,
        fI = II => {
          const LI = SI.get(II.line);
          SI.set(II.line, LI ? function(II, LI) {
            const [eI, AI] = ce(LI) > ce(II) || ce(LI) === ce(II) && LI.lastAt >= II.lastAt ? [LI, II] : [II, LI];
            return {
              ...eI,
              count: eI.kind === AI.kind ? eI.count + AI.count : eI.count,
              lastAt: Math.max(eI.lastAt, AI.lastAt),
              entryIds: [...eI.entryIds, ...AI.entryIds]
            }
          }(LI, II) : II)
        };
      let GI;
      for (const uI of function(II) {
          const LI = Te(II);
          return II.entries.filter((II => II.runId === LI))
        }(II)) {
        if (!He(uI, aI) || !((0, yL.q)(uI.kind) ? AI.errors : AI.logs)) continue;
        if (uI.location) {
          uI.location.path === LI && fI(ve(uI, uI.location.line, "line"));
          continue
        }
        const II = uI.codeBlock && LI === bL.b ? yL.k : uI.callback;
        if (void 0 === II) continue;
        if ("log" === uI.kind) {
          GI ??= Se(eI);
          const LI = ye(GI, uI.text, II, KI);
          void 0 !== LI && fI(ve(uI, LI, "line"));
          continue
        }
        const XI = II === yL.k ? void 0 : Ge(eI, II);
        void 0 !== XI && fI(ve(uI, XI, "callback"))
      }
      return [...SI.values()].sort(((II, LI) => II.line - LI.line))
    }

    function Be(II, LI) {
      return (0, SL.y)(BL.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${II}`, LI)
    }

    function he(II, LI, eI) {
      const AI = document.createElement(II);
      return AI.className = LI, eI.appendChild(AI), AI
    }
    class pe {
      constructor(II) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const LI = he("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = he("strong", "cm-codeNotePopoverTitle", LI);
        const eI = he("button", "cm-codeNotePopoverClose", LI);
        eI.type = "button", eI.textContent = "\xd7", eI.setAttribute("aria-label", Be("close")), eI.addEventListener("mousedown", (II => {
          II.preventDefault()
        })), eI.addEventListener("click", II), this.value = he("pre", "cm-codeNotePopoverValue", this.dom), this.count = he("div", "cm-codeNotePopoverCount", this.dom), this.where = he("div", "cm-codeNotePopoverWhere", this.dom), this.stale = he("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = Be("stale"), this.raw = he("details", "cm-codeNotePopoverRaw", this.dom), he("summary", "", this.raw).textContent = Be("raw"), this.rawText = he("pre", "", this.raw)
      }
      show(II) {
        var LI;
        const eI = "error" === II.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", eI), this.title.textContent = eI ? II.text : Be("logTitle"), this.value.hidden = eI, this.value.textContent = eI ? "" : II.text, this.count.hidden = II.count < 2, this.count.textContent = Be(eI ? "happened" : "printed", {
          count: String(II.count)
        }), this.where.textContent = Be(function(II) {
          return "log" === II.kind ? "whereLog" : "callback" === II.anchor ? "whereCallback" : II.emptyValue ? "whereEmpty" : "whereLine"
        }(II), {
          callback: null !== (LI = II.callback) && void 0 !== LI ? LI : ""
        }), this.stale.hidden = !II.stale, this.raw.hidden = !eI || II.raw === II.text, this.rawText.textContent = II.raw
      }
    }
    const ze = 3,
      de = 250,
      Ce = new WeakMap,
      we = WI.F.define(),
      me = WI.F.define();

    function Ue(II, LI, eI) {
      return LI.notes.flatMap((AI => {
        const XI = function(II, LI, eI) {
          if (eI < 1 || eI > II.lines) return null;
          const {
            from: AI,
            to: XI
          } = II.line(eI);
          return {
            pos: LI.mapPos(AI, 1),
            stale: !1 !== LI.touchesRange(AI, XI)
          }
        }(LI.ran, LI.changes, AI.line);
        return XI ? [{
          ...AI,
          path: II,
          lineNow: eI.lineAt(XI.pos).number,
          stale: XI.stale || LI.lostEdits
        }] : []
      }))
    }

    function se(II) {
      return JSON.stringify(II.map((II => {
        let {
          line: LI,
          kind: eI,
          anchor: AI,
          count: XI,
          text: aI
        } = II;
        return [LI, eI, AI, XI, aI]
      })))
    }
    class We extends FI.r {
      constructor(II, LI) {
        super(), this.note = II, this.toggle = LI
      }
      eq(II) {
        const [LI, eI] = [this.note, II.note];
        return LI.line === eI.line && LI.kind === eI.kind && LI.anchor === eI.anchor && LI.text === eI.text && LI.count === eI.count && LI.stale === eI.stale
      }
      toDOM() {
        const {
          note: II
        } = this, LI = document.createElement("span");
        LI.className = `cm-codeNoteChip cm-codeNote-${II.kind}`, LI.classList.toggle("cm-codeNoteSomewhere", "callback" === II.anchor), LI.classList.toggle("cm-codeNoteStale", II.stale), LI.setAttribute("role", "button"), LI.title = II.text;
        const eI = document.createElement("span");
        if (eI.className = "cm-codeNoteChipText", eI.textContent = function(II) {
            return "log" === II.kind ? II.text : (0, Ae.d)(II.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(II), LI.appendChild(eI), II.count > 1) {
          const eI = document.createElement("span");
          eI.className = "cm-codeNoteChipCount", eI.textContent = `\xd7${II.count}`, LI.appendChild(eI)
        }
        return LI.addEventListener("mousedown", (II => {
          II.preventDefault()
        })), LI.addEventListener("click", (() => {
          this.toggle(II.line)
        })), LI
      }
    }
    class Fe extends FI.l {
      constructor(II) {
        super(), this.note = II
      }
      eq(II) {
        var LI, eI, AI, XI, aI, KI;
        return (null === (LI = this.note) || void 0 === LI ? void 0 : LI.kind) === (null === (eI = II.note) || void 0 === eI ? void 0 : eI.kind) && (null === (AI = this.note) || void 0 === AI ? void 0 : AI.anchor) === (null === (XI = II.note) || void 0 === XI ? void 0 : XI.anchor) && (null === (aI = this.note) || void 0 === aI ? void 0 : aI.stale) === (null === (KI = II.note) || void 0 === KI ? void 0 : KI.stale)
      }
      toDOM() {
        const II = document.createElement("span"),
          {
            note: LI
          } = this;
        return II.className = LI ? `cm-codeNoteDot cm-codeNote-${LI.kind}` : "cm-codeNoteDot", II.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === LI || void 0 === LI ? void 0 : LI.anchor)), II.classList.toggle("cm-codeNoteStale", !0 === (null === LI || void 0 === LI ? void 0 : LI.stale)), II
      }
    }

    function le(II, LI, eI) {
      var AI;
      if (!LI.errors && !LI.logs) return [];
      const XI = null !== (AI = Ce.get(eI)) && void 0 !== AI ? AI : new Map;
      Ce.set(eI, XI);
      const aI = WI.J.define({
          create(AI) {
            const aI = eI.getState(),
              KI = Te(aI),
              SI = XI.get(II),
              fI = {
                ran: AI.doc,
                changes: WI.ChangeSet.empty(AI.doc.length),
                lostEdits: !1
              };
            let GI = fI;
            SI && SI.runKey === KI && (GI = SI.changes.apply(SI.ran).eq(AI.doc) ? SI : {
              ...fI,
              lostEdits: !0
            });
            const uI = null === KI ? [] : Je(aI, II, GI.ran.toString(), LI),
              yI = {
                runKey: KI,
                ran: GI.ran,
                changes: GI.changes,
                lostEdits: GI.lostEdits,
                notes: uI,
                openLine: null
              };
            return {
              ...yI,
              placed: Ue(II, yI, AI.doc)
            }
          },
          update(LI, eI) {
            let AI = LI;
            eI.docChanged && (AI = {
              ...AI,
              changes: AI.changes.compose(eI.changes)
            });
            for (const II of eI.effects)
              if (II.is(we)) {
                const {
                  runKey: LI,
                  notes: XI
                } = II.value, aI = LI !== AI.runKey;
                aI && null !== AI.runKey && (AI = {
                  ...AI,
                  ran: eI.state.doc,
                  changes: WI.ChangeSet.empty(eI.state.doc.length),
                  lostEdits: !1
                }), AI = {
                  ...AI,
                  runKey: LI,
                  notes: XI,
                  openLine: aI ? null : AI.openLine
                }
              } else II.is(me) && (AI = {
                ...AI,
                openLine: II.value
              });
            return AI === LI ? LI : {
              ...AI,
              placed: Ue(II, AI, eI.state.doc)
            }
          },
          provide: II => FI.nb.compute([II], (LI => {
            const {
              openLine: eI,
              placed: AI
            } = LI.field(II), XI = AI.find((II => II.line === eI));
            return XI ? {
              pos: LI.doc.line(XI.lineNow).to,
              above: !1,
              create: SI(XI.line)
            } : null
          }))
        }),
        KI = new Map;

      function SI(II) {
        let LI = KI.get(II);
        return LI || (LI = LI => {
          const eI = new pe((() => {
              LI.dispatch({
                effects: me.of(null)
              })
            })),
            AI = LI => {
              const AI = LI.field(aI).placed.find((LI => LI.line === II));
              AI && eI.show(AI)
            };
          return AI(LI.state), {
            dom: eI.dom,
            update: II => {
              AI(II.state)
            }
          }
        }, KI.set(II, LI)), LI
      }
      const fI = FI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.Oe = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = II => {
            const LI = this.view.state.field(aI).openLine;
            this.view.dispatch({
              effects: me.of(LI === II ? null : II)
            })
          }, this.Oe = this.chips(), this.unsubscribe = eI.subscribe((() => {
            this.schedule()
          }))
        }
        update(LI) {
          const eI = LI.state.field(aI);
          (LI.docChanged || LI.viewportChanged || LI.startState.field(aI) !== eI) && (this.Oe = this.chips()), LI.docChanged && this.schedule(), XI.set(II, eI)
        }
        destroy() {
          var II;
          window.clearTimeout(null !== (II = this.timer) && void 0 !== II ? II : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: II
          } = this.view, LI = [... function(II, LI, eI) {
            const AI = II.filter(LI).sort(((II, LI) => ce(LI) - ce(II) || II.line - LI.line));
            return new Set(AI.slice(0, eI))
          }(II.field(aI).placed, (LI => {
            const {
              from: eI,
              to: AI
            } = II.doc.line(LI.lineNow);
            return this.view.gLI.some((II => II.from <= AI && II.to >= eI))
          }), ze)].map((LI => FI.d.widget({
            widget: new We(LI, this.toggle),
            side: 1
          }).range(II.doc.line(LI.lineNow).to)));
          return FI.d.set(LI, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), de))
        }
        refresh() {
          const AI = eI.getState(),
            XI = Te(AI),
            KI = this.view.state.field(aI),
            SI = XI !== KI.runKey && null !== KI.runKey ? this.view.state.doc : KI.ran,
            fI = null === XI ? [] : Je(AI, II, SI.toString(), LI);
          XI === KI.runKey && se(fI) === se(KI.notes) || this.view.dispatch({
            effects: we.of({
              runKey: XI,
              notes: fI
            })
          })
        }
      }, {
        provide: II => FI.i.Oe.of((LI => {
          var eI, AI;
          return null !== (eI = null === (AI = LI.plugin(II)) || void 0 === AI ? void 0 : AI.Oe) && void 0 !== eI ? eI : FI.d.none
        }))
      });
      return [aI, fI, (0, FI.H)({
        class: "cm-codeNotesGutter",
        markers: II => {
          const {
            doc: LI
          } = II.state, eI = II.state.field(aI).placed.map((II => new Fe(II).range(LI.line(II.lineNow).from)));
          return WI.B.of(eI, !0)
        },
        initialSpacer: () => new Fe(null),
        domEventHandlers: {
          mousedown: (II, LI, eI) => {
            const AI = ((II, LI) => {
              const {
                placed: eI,
                openLine: AI
              } = II.state.field(aI), XI = eI.find((II => II.lineNow === LI));
              return !!XI && (II.dispatch({
                effects: me.of(AI === XI.line ? null : XI.line)
              }), !0)
            })(II, II.state.doc.lineAt(LI.from).number);
            return AI && eI.preventDefault(), AI
          }
        }
      })]
    }
    var ne = eI(42577);

    function De(II, LI, eI) {
      const AI = eI || "\n",
        XI = II.getSourceFile(LI);
      (null === XI || void 0 === XI ? void 0 : XI.text) !== AI && (XI && II.deleteFile(LI), II.createFile(LI, AI))
    }
    const Oe = new WeakMap;

    function Me(II, LI) {
      let eI;
      const AI = new Map;
      return XI => {
        var aI, KI, SI;
        null === (aI = eI) || void 0 === aI || aI.disconnect(), eI = new Ze;
        const fI = eI.whenVisible,
          GI = II.languageService.getCompletionsAtPosition(LI, XI.pos, {}),
          uI = II.getSourceFile(LI);
        if (!GI) return {
          from: XI.pos,
          options: []
        };
        let yI = null !== (KI = null === (SI = GI.optionalReplacementSpan) || void 0 === SI ? void 0 : SI.start) && void 0 !== KI ? KI : XI.pos;
        if (!GI.optionalReplacementSpan) {
          const II = XI.state.doc.sliceString(0, XI.pos);
          for (; yI > 0 && /[\w$]/.test(II[yI - 1]);) yI--
        }
        const TI = GI.entries.filter((II => II.kind !== cI().ScriptElementKind.warning));
        return {
          from: yI,
          options: TI.map((eI => {
            var aI, KI, SI, GI;
            const TI = null !== (aI = null === (KI = eI.replacementSpan) || void 0 === KI ? void 0 : KI.start) && void 0 !== aI ? aI : yI,
              HI = eI.replacementSpan ? eI.replacementSpan.start + eI.replacementSpan.length : XI.pos,
              vI = null !== (SI = eI.insertText) && void 0 !== SI ? SI : eI.name;
            let JI;
            const BI = () => (JI || II.getSourceFile(LI) !== uI || (JI = II.languageService.getCompletionEntryDetails(LI, XI.pos, eI.name, {}, eI.source, {}, eI.data)), JI),
              hI = {
                label: eI.name,
                info: () => {
                  var II;
                  const LI = cI().displayPartsToString(null === (II = BI()) || void 0 === II ? void 0 : II.documentation);
                  return LI ? document.createTextNode(LI) : null
                },
                apply: II => {
                  II.dispatch({
                    changes: {
                      from: TI,
                      to: HI,
                      insert: vI
                    },
                    selection: {
                      anchor: TI + vI.length
                    }
                  })
                }
              };
            return Oe.set(hI, {
              details: BI,
              whenVisible: fI,
              knownType: AI,
              typeKey: `${eI.name}\0${null!==(GI=eI.source)&&void 0!==GI?GI:""}`
            }), hI
          }))
        }
      }
    }
    const Ne = {
      position: 80,
      render(II) {
        const LI = Oe.get(II);
        if (!LI) return null;
        const eI = document.createElement("span");
        return eI.className = "cm-completionDetail", eI.textContent = LI.knownType.get(LI.typeKey) || "\xa0", LI.whenVisible(eI, (() => {
          const II = LI.details();
          if (II) {
            const AI = cI().displayPartsToString(II.displayParts);
            LI.knownType.set(LI.typeKey, AI), eI.textContent = AI || "\xa0"
          }
        })), eI
      }
    };
    class Ze {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((II => {
          for (const AI of II) {
            var LI, eI;
            if (AI.isIntersecting) null === (LI = this.observer) || void 0 === LI || LI.unobserve(AI.target), null === (eI = this.callbacks.get(AI.target)) || void 0 === eI || eI()
          }
        })), this.whenVisible = (II, LI) => {
          this.observer ? (this.callbacks.set(II, LI), this.observer.observe(II)) : LI()
        }
      }
      disconnect() {
        var II;
        null === (II = this.observer) || void 0 === II || II.disconnect()
      }
    }
    var je = eI(1336);
    const Qe = new Set(["(", "{", "[", "<"]),
      ie = new Set([")", "}", "]", ">"]),
      Ve = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Ee(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function eI(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = [];
        for (const XI of II) {
          let II;
          II = "punctuation" === XI.kind ? Ve.text : "parameterName" === XI.kind ? Ve.parameterName : LI, AI.push({
            str: XI.text,
            style: {
              color: II,
              opacity: eI ? .5 : void 0
            }
          })
        }
        return AI
      }
      const AI = [];
      if (AI.push(...eI(II.prefixDisplayParts, Ve.text)), II.parameters.length > 0) {
        AI.push("\n");
        for (let XI = 0; XI < II.parameters.length; XI++) {
          const aI = II.parameters[XI];
          AI.push("\t"), AI.push(...eI(aI.displayParts, Ve.parameter, null !== LI && XI !== LI)), AI.push("\n")
        }
      }
      return AI.push(...eI(II.suffixDisplayParts, Ve.suffix)), II.documentation && (AI.push("\n\n"), AI.push(...eI(II.documentation, Ve.docs))), AI
    }
    var xe = function(II) {
      return II[II.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", II[II.DuplicateIdentifier = 2300] = "DuplicateIdentifier", II
    }(xe || {});
    const Ye = new Set([xe.DuplicateIdentifier]),
      re = new Set([xe.VariableDefinedElsewhere]),
      Re = new Set([]),
      qe = "/index.js";

    function te(II) {
      return "/" + II
    }

    function ge(II) {
      return !!II && ((0, dI.t)(II) || (0, dI.q)(II))
    }

    function Pe(II, LI, eI) {
      return () => {
        let AI = [...LI.languageService.getSemanticDiagnostics(eI), ...LI.languageService.getSyntacticDiagnostics(eI)];
        return AI = AI.filter((II => !(0, mI.G)(II.start) && !(0, mI.G)(II.length) && !Ye.has(II.code))), II || (AI = AI.filter((II => !re.has(II.code)))), AI.map((II => ({
          from: II.start,
          to: II.start + II.length,
          message: "string" === typeof II.messageText ? II.messageText : II.messageText.messageText,
          severity: Re.has(II.code) ? "warning" : "error"
        })))
      }
    }

    function be(II) {
      return LI => {
        const eI = document.createElement("div");
        eI.className = "CodeEditorTooltip";
        let AI = !1;
        return queueMicrotask((() => {
          AI || (SI.render((0, je.jsx)(TI.b, {
            text: II
          }), eI), LI.requestMeasure())
        })), {
          dom: eI,
          destroy() {
            AI = !0, queueMicrotask((() => {
              SI.unmountComponentAtNode(eI)
            }))
          }
        }
      }
    }

    function ke(II, LI, eI) {
      return AI => {
        var XI;
        if (!LI) return [];
        const aI = null === (XI = AI.selection.cT[0]) || void 0 === XI ? void 0 : XI.head;
        if (void 0 === aI) return [];
        const KI = II.languageService.getSignatureHelpItems(eI, aI, {});
        if (!KI || !KI.items.length) return [];
        const SI = KI.applicableSpan.start - KI.items[0].prefixDisplayParts.map((II => II.text)).join("").length,
          fI = KI.applicableSpan.start,
          GI = AI.doc.lineAt(aI),
          uI = GI.from,
          yI = Math.min(GI.to, aI);
        let TI, HI;
        return SI < uI ? (TI = uI, HI = yI) : (TI = SI, HI = fI), [{
          pos: TI,
          end: HI,
          above: !1,
          create: be(Ee(KI.items[0], KI.argumentIndex))
        }]
      }
    }

    function oe(II, LI) {
      return (eI, AI, XI) => {
        const aI = II.languageService.getQuickInfoAtPosition(LI, AI);
        if (!aI) return [];
        const KI = aI.textSpan.start,
          SI = aI.textSpan.start + aI.textSpan.length;
        if (AI < KI || AI >= SI) return [];
        if (aI.kind === cI().ScriptElementKind.memberFunctionElement || aI.kind === cI().ScriptElementKind.variableElement && "declare" === aI.kindModifiers) {
          const II = aI.displayParts.findIndex((II => "space" === II.kind)); - 1 !== II && (aI.displayParts = aI.displayParts.slice(II));
          const LI = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            eI = aI.displayParts.findIndex((II => "punctuation" === II.kind && "(" === II.text)); - 1 !== eI && (LI.prefixDisplayParts = aI.displayParts.slice(0, eI + 1), aI.displayParts = aI.displayParts.slice(eI + 1));
          const AI = aI.displayParts.findLastIndex((II => "punctuation" === II.kind && ")" === II.text)); - 1 !== AI && (LI.suffixDisplayParts = aI.displayParts.slice(AI), aI.displayParts = aI.displayParts.slice(0, AI));
          let XI = 0,
            fI = [];
          for (const KI of aI.displayParts)
            if (Qe.has(KI.text) ? XI++ : ie.has(KI.text) && XI--, "lineBreak" !== KI.kind) {
              if ("space" === KI.kind) {
                if (0 === fI.length) continue;
                fI.push({
                  kind: "space",
                  text: " "
                })
              } else fI.push(KI);
              0 === XI && "," === KI.text && (LI.parameters.push({
                displayParts: fI
              }), fI = [])
            } return fI.length > 0 && LI.parameters.push({
            displayParts: fI
          }), LI.documentation = aI.documentation, [{
            pos: KI,
            end: SI,
            above: !0,
            create: be(Ee(LI))
          }]
        }
        const fI = [];
        for (const II of aI.displayParts) fI.push({
          str: II.text,
          style: {
            color: Ve.text
          }
        });
        if (aI.documentation) {
          fI.push("\n\n");
          for (const II of aI.documentation) fI.push({
            str: II.text,
            style: {
              color: Ve.docs
            }
          })
        }
        return [{
          pos: KI,
          end: SI,
          above: !0,
          create: be(fI)
        }]
      }
    }
    const IA = {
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
      semicolons: cI().SemicolonPreference.Insert
    };
    const LA = aI.k.define(),
      eA = {
        lineNumbers: !0,
        tabSize: 4
      };

    function AA(II) {
      let {
        isLobbyCode: LI,
        code: eI,
        onChange: SI,
        canEditCode: TI,
        setTemporaryMessage: vI,
        onEscape: mI,
        showTooltips: RI,
        lightMode: qI,
        collabState: gI,
        onRemoteDocChange: PI,
        files: bI,
        activePath: kI,
        pluginName: IL,
        pluginFile: LL,
        pluginSource: eL,
        setActiveDocReplacer: XL,
        showAiHints: KL,
        canAiChangeCode: SL = TI,
        consoleStore: GL
      } = II;
      const [uL, yL] = (0, KI.useState)(null), TL = null === gI || void 0 === gI ? void 0 : gI.version, HL = null === gI || void 0 === gI ? void 0 : gI.clientID, vL = (0, KI.useRef)({
        isLobbyCode: LI,
        files: bI,
        code: eI,
        activePath: kI
      }), cL = (0, KI.useRef)(PI);
      cL.current = PI;
      const JL = (0, KI.useRef)(null),
        BL = (0, KI.useRef)(gI);
      BL.current = gI;
      const zL = (0, KI.useRef)(null),
        dL = (0, KI.useRef)(null),
        CL = (0, KI.useRef)(null),
        wL = (0, KI.useRef)(mI);
      wL.current = mI;
      const mL = (0, KI.useRef)(eI);
      mL.current = eI;
      const UL = (0, KI.useRef)(eL);
      UL.current = eL;
      const [sL] = (0, ne.r)(ne.m), [WL] = (0, ne.r)(ne.p), [lL] = (0, ne.r)(ne.q), OL = function(II, LI, eI, AI) {
        return eI ? `/plugin-preview/${eI}/${null!==AI&&void 0!==AI?AI:"index.ts"}` : II ? te(null !== LI && void 0 !== LI ? LI : zI.d) : qe
      }(LI, kI, IL, LL);
      (0, KI.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: II,
            files: LI,
            code: eI,
            activePath: AI
          } = vL.current, XI = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: cI().ModuleKind.ESNext,
            moduleResolution: cI().ModuleResolutionKind.Bundler,
            target: cI().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(pI.e).map((II => [II.specifier, [II.typesVfsPath]])))
            }
          }, aI = new Map, KI = [];
          if (II) {
            const II = null !== LI && void 0 !== LI ? LI : {
              [zI.d]: eI || "\n"
            };
            for (const [LI, eI] of Object.entries(II)) {
              const II = te(LI);
              aI.set(II, eI || "\n"), KI.push(II)
            }
            const XI = te(null !== AI && void 0 !== AI ? AI : zI.d);
            aI.has(XI) ? aI.set(XI, eI || "\n") : (aI.set(XI, eI || "\n"), KI.push(XI)), aI.set("/node_modules/@bloxd/index.d.ts", uI.default), KI.push("/node_modules/@bloxd/index.d.ts");
            for (const LI of Object.values(pI.e)) {
              aI.set(LI.typesVfsPath, LI.types), KI.push(LI.typesVfsPath);
              for (const [II, eI] of Object.entries(LI.files)) {
                const AI = `/plugin-preview/${LI.name}/${II}`;
                aI.set(AI, eI || "\n"), KI.push(AI)
              }
            }
          } else aI.set(qe, eI || "\n"), KI.push(qe);
          aI.set("/globals.d.ts", II ? GI.c : fI.d), aI.set("/lib.d.ts", yI.e), KI.push("/globals.d.ts", "/lib.d.ts");
          const SI = HI.b(aI),
            TI = HI.f(SI, KI, cI(), XI);
          yL({
            Vy: TI,
            fsMap: aI
          })
        }()
      }), []), (0, KI.useEffect)((() => {
        var II, AI;
        if (!uL || !LI) return;
        const {
          Vy: XI,
          fsMap: aI
        } = uL;
        if (function(II, LI, eI) {
            const AI = new Set;
            for (const [XI, aI] of Object.entries(eI)) {
              const eI = te(XI);
              AI.add(eI);
              const KI = aI || "\n";
              LI.get(eI) !== KI && (LI.set(eI, KI), De(II, eI, KI))
            }
            for (const XI of [...LI.keys()]) "/globals.d.ts" === XI || "/lib.d.ts" === XI || XI.startsWith("/node_modules/") || XI.startsWith("/plugin-preview/") || AI.has(XI) || (LI.delete(XI), II.getSourceFile(XI) && II.deleteFile(XI))
          }(XI, aI, null !== bI && void 0 !== bI ? bI : {
            [zI.d]: eI || "\n"
          }), IL) return void De(XI, OL, eL || "\n");
        const KI = null !== (II = null === (AI = JL.current) || void 0 === AI ? void 0 : AI.state.doc.toString()) && void 0 !== II ? II : eI;
        De(XI, OL, KI || "\n")
      }), [bI, kI, uL, IL, eL, OL, eI, LI]), (0, KI.useEffect)((() => {
        if (!uL) return;
        const {
          Vy: II
        } = uL;
        De(II, OL, (IL ? eL : eI) || "\n")
      }), [eI, IL, eL, OL, uL]), (0, KI.useEffect)((() => () => {
        dL.current && (dL.current(), dL.current = null)
      }), []), (0, KI.useEffect)((() => (XL(((II, LI) => {
        if (IL) return !1;
        const eI = JL.current,
          AI = BL.current,
          XI = AI ? (0, dI.C)(AI.docKey) : null;
        if (!eI || !AI || zL.current !== AI.clientID || II !== XI) return !1;
        const aI = eI.state.doc.toString();
        return aI !== LI && eI.dispatch({
          changes: {
            from: 0,
            to: aI.length,
            insert: LI
          }
        }), !0
      })), () => {
        JL.current = null, zL.current = null, XL(null)
      })), [XL, IL]);
      const ML = LI ? IL ? null : null !== kI && void 0 !== kI ? kI : zI.d : bL.b,
        NL = aL(JL, ML);
      fL(JL, vI), (0, wI.i)("FormatCode", (() => {
        if (!uL || !JL.current || IL) return;
        const {
          Vy: II,
          fsMap: eI
        } = uL, AI = II.getSourceFile(OL).getFullText();
        let XI = 0;
        if (LI && bI)
          for (const [LI, SI] of Object.entries(bI)) LI !== (null !== kI && void 0 !== kI ? kI : zI.d) && (XI += SI.length);
        const aI = function(II, LI, eI, AI, XI) {
          const aI = II.languageService.getFormattingEditsForDocument(AI, IA);
          if (!aI.length) return UI.c.error("Code is already formatted.");
          aI.sort(((II, LI) => LI.span.start - II.span.start));
          let KI = II.getSourceFile(AI).getFullText();
          for (const SI of aI) KI = KI.slice(0, SI.span.start) + SI.df + KI.slice(SI.span.start + SI.span.length);
          return KI !== (eI ? (0, CI.o)(KI, XI) : (0, CI.m)(KI)) ? UI.c.error("Formatting the code will go beyond the character limit.") : UI.c.value(KI)
        }(II, 0, LI, OL, XI);
        if (aI.isError()) return void vI({
          message: aI.asError().message,
          type: "warning"
        });
        const KI = aI.getValue();
        KI && (JL.current.dispatch({
          changes: {
            from: 0,
            to: AI.length,
            insert: KI
          },
          selection: {
            anchor: KI.length
          }
        }), De(II, OL, KI), SI(KI))
      }));
      const ZL = (0, KI.useMemo)((() => {
        if (!uL) return [];
        const {
          Vy: II,
          fsMap: eI
        } = uL;
        ! function(II, LI, eI, AI) {
          if (II.getSourceFile(eI)) return;
          const XI = AI || "\n";
          LI.set(eI, XI), II.createFile(eI, XI)
        }(II, eI, OL, (IL ? UL.current : mL.current) || "\n");
        const KI = LI && ge(IL ? null !== LL && void 0 !== LL ? LL : "index.ts" : kI),
          SI = [(0, XI.b)({
            jsx: !1,
            typescript: KI
          }), aI.h.highest(aI.d.domEventHandlers({
            keydown: II => (II.stopPropagation(), !1)
          })), aI.h.lowest(aI.d.domEventHandlers({
            keydown: II => "Escape" === II.key && (wL.current(), !0)
          })), (0, AI.c)({
            override: [Me(II, OL)],
            addToOptions: [Ne]
          }), FI.o.fromClass(class {
            constructor(II) {
              this.view = II, this.timeout = null, this.scheduleParse()
            }
            update(II) {
              (II.docChanged || II.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const II = this.view.viewport.to;
                (0, QI.xb)(this.view.state, II) || (0, QI.W)(this.view, II, iI) || this.scheduleParse()
              }), VI))
            }
          }), ...oI, ...AL, aI.d.lineWrapping, aI.o.define({
            create: ke(II, RI, OL),
            update(LI, eI) {
              const AI = eI.effects.some((II => II.is(LA)));
              return eI.docChanged || eI.selection || AI ? (De(II, OL, eI.state.doc.toString()), ke(II, RI, OL)(eI.state)) : LI
            },
            provide: II => aI.x.computeN([II], (LI => LI.field(II)))
          }), (0, aI.w)(oe(II, OL)), (0, BI.f)(Pe(LI, II, OL)), aI.q.fromClass(class {
            constructor(II) {
              this.view = II, this.searchPanel = null
            }
            update(II) {
              const LI = II.view.dom.querySelector(".cm-search");
              if (LI !== this.searchPanel) {
                if (this.searchPanel = LI, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (II => {
                  "Escape" === II.key && (0, JI.d)(this.view), II.stopPropagation()
                }))
              }
            }
          })];
        var fI;
        LI && !IL && lL && SI.push((fI = {
          source: MI.h,
          now: Date.now,
          translate: hL,
          plainWords: pL
        }, [FL.init((() => nL(fI))), DL(fI), jL(fI)])), KL && !IL && SI.push(ee(LI ? null !== kI && void 0 !== kI ? kI : zI.d : bL.b, SL)), GL && !IL && SI.push(le(LI ? null !== kI && void 0 !== kI ? kI : zI.d : bL.b, {
          errors: sL,
          logs: WL
        }, GL));
        const GI = BL.current;
        if (GI && !IL) {
          SI.push(... function(II, LI, eI, AI, XI) {
            let aI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const KI = (0, dI.C)(eI),
              SI = FI.o.fromClass(class {
                constructor(II) {
                  this.view = II, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = DI.i.subscribe("codeCollab", (II => {
                    II.docKey === KI && II.type === dI.i.Updates && (II.updates ? this.applyUpdates(II.updates) : this.pull())
                  })), this.runToken = DI.i.subscribe("codeCollabRun", (II => {
                    II.docKey === KI && (this.queuedRuns.push({
                      runId: II.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, sI.j)(this.view.state).length > 0) return;
                  const II = Date.now() - MI.d / 2;
                  for (const {
                      runId: LI,
                      queuedAt: eI
                    }
                    of this.queuedRuns) eI >= II && lI.gameBridge.send("sendCodeCollab", {
                    rL: dI.e.Run,
                    RL: KI,
                    qL: LI
                  });
                  this.queuedRuns = []
                }
                applyUpdates(II) {
                  const LI = JSON.parse(II).map((II => ({
                    clientID: II.clientID,
                    changes: WI.ChangeSet.fromJSON(II.changes)
                  })));
                  LI.length > 0 && (this.view.dispatch((0, sI.g)(this.view.state, LI)), XI && XI(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(II) {
                  aI && (II.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const II = (0, sI.j)(this.view.state);
                  if (this.pushing || !II.length) return;
                  const LI = Date.now() - this.lastPushTime;
                  if (LI < jI) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), jI - LI)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), NI);
                  const eI = (0, sI.f)(this.view.state),
                    XI = II.map((II => ({
                      clientID: II.clientID,
                      changes: II.changes.toJSON()
                    }))),
                    aI = JSON.stringify(XI);
                  aI.length <= dI.k ? lI.gameBridge.send("sendCodeCollab", {
                    rL: dI.e.Push,
                    RL: KI,
                    qL: eI,
                    PL: aI
                  }) : (0, OI.postJsonWithMetricsCookiesAndJsonResponse)(`${AI.gsUrl}/code/collab-push`, nI.k["collab-push"].toBuffer({
                    gameNameWithVariation: AI.gameNameWithVariation,
                    lobbyName: AI.lobbyName,
                    docKey: KI,
                    version: eI,
                    updates: aI
                  }), {
                    retries: 0
                  }).catch((II => {
                    console.error("[CodeCollab] HTTP push failed", II)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const II = (0, sI.f)(this.view.state);
                  (0, OI.postJsonWithMetricsCookiesAndJsonResponse)(`${AI.gsUrl}/code/collab-pull`, nI.k["collab-pull"].toBuffer({
                    gameNameWithVariation: AI.gameNameWithVariation,
                    lobbyName: AI.lobbyName,
                    docKey: KI,
                    fromVersion: II
                  }), {
                    retries: 1
                  }).then((II => {
                    this.destroyed || (II.fullDoc ? DI.i.zy("codeCollabRejoin", {
                      docKey: KI,
                      doc: II.fullDoc,
                      version: II.version
                    }) : this.applyUpdates(II.updates))
                  })).catch((II => {
                    console.error("[CodeCollab] Pull failed", II)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const II = Date.now();
                  if (II - this.lastCursorSent < ZI) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), ZI)));
                  this.lastCursorSent = II;
                  const LI = this.view.state.selection.main;
                  lI.gameBridge.send("sendCodeCollab", {
                    rL: dI.e.Cursor,
                    RL: KI,
                    Ie: LI.anchor,
                    Le: LI.head
                  })
                }
                destroy() {
                  this.destroyed = !0, DI.i.unsubscribe(this.subToken), DI.i.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, sI.b)({
              startVersion: II,
              clientID: LI
            }), SI]
          }(TL, HL, GI.docKey, GI.httpConfig, (II => {
            var LI;
            null === (LI = cL.current) || void 0 === LI || LI.call(cL, II)
          }), TI));
          const II = function(II, LI) {
            const eI = (0, dI.C)(II);
            return {
              extensions: [tI],
              connect(II) {
                if (LI) {
                  const eI = LI.map((II => xI.of({
                    playerId: II.playerId,
                    playerName: II.playerName,
                    colour: II.colour,
                    anchor: II.anchor,
                    head: II.head,
                    lastMoved: Date.now()
                  })));
                  eI.length > 0 && II.dispatch({
                    effects: eI
                  })
                }
                const AI = DI.i.subscribe("codeCollab", (LI => {
                    if (LI.docKey === eI)
                      if (LI.type === dI.i.RemoteCursor) II.dispatch({
                        effects: xI.of({
                          playerId: LI.playerId,
                          playerName: LI.playerName,
                          colour: LI.colour,
                          anchor: LI.anchor,
                          head: LI.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (LI.type === dI.i.Presence) {
                      const eI = JSON.parse(LI.peers),
                        AI = new Set(eI.map((II => II.playerId))),
                        XI = II.state.field(tI),
                        aI = [];
                      for (const [II] of XI.cursors) AI.has(II) || aI.push(YI.of(II));
                      aI.length > 0 && II.dispatch({
                        effects: aI
                      })
                    }
                  })),
                  XI = setInterval((() => {
                    II.dom.isConnected ? II.dispatch({
                      effects: rI.of(Date.now())
                    }) : clearInterval(XI)
                  }), EI);
                return () => {
                  DI.i.unsubscribe(AI), clearInterval(XI)
                }
              }
            }
          }(GI.docKey, GI.existingCursors);
          SI.push(...II.extensions), CL.current = II.connect
        } else CL.current = null;
        return SI
      }), [LI, uL, RI, TL, HL, OL, kI, IL, LL, TI, KL, SL, sL, WL, lL, GL]);
      if (!uL || !gI && !IL) return (0, je.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, je.jsx)(hI.e, {})
      });
      const QL = IL ? `plugin-${IL}-${null!==LL&&void 0!==LL?LL:"index.ts"}` : gI ? `collab-${gI.clientID}` : `local-${LI}`;
      return (0, je.jsx)(aI.t, {
        value: IL ? null !== eL && void 0 !== eL ? eL : "" : eI,
        onChange: SI,
        extensions: ZL,
        className: "CodeEditorContent",
        theme: qI ? PL : "dark",
        editable: TI && !IL,
        basicSetup: eA,
        onCreateEditor: II => {
          var LI;
          JL.current = II, zL.current = null !== (LI = null === gI || void 0 === gI ? void 0 : gI.clientID) && void 0 !== LI ? LI : null, NL(II), dL.current && dL.current(), CL.current && (dL.current = CL.current(II))
        }
      }, QL)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);