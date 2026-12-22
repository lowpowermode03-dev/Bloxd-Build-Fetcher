export const id = 357;
export const ids = [357];
export const modules = {
  54581: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => EE
    });
    var EF = yF(54587),
      VF = yF(54640),
      UF = yF(54646),
      ZF = yF(70),
      pF = yF(87),
      uF = yF(54661),
      HF = yF(54667),
      NF = yF(7722),
      rF = yF(54676),
      AF = yF(2597),
      CF = yF(54684),
      JF = yF(54702),
      GF = yF.n(JF),
      eF = yF(54653),
      bF = yF(54658),
      vF = yF(1945),
      QF = yF(42608),
      MF = yF(727),
      wF = yF(4220),
      aF = yF(41697),
      RF = yF(1920),
      qF = yF(698),
      gF = yF(1512),
      fF = yF(54753),
      tF = yF(54596),
      XF = yF(54602),
      kF = yF(2639),
      PF = yF(3431),
      nF = yF(22),
      IF = yF(1379),
      DF = yF(42708);
    const WF = 1e4,
      KF = 250,
      cF = 250;
    var mF = yF(54619);
    const hF = 50,
      zF = 100;
    const BF = 2e3,
      oF = tF.A.define(),
      sF = tF.A.define(),
      SF = tF.A.define();
    class lF extends XF.q {
      constructor(FF, LF, yF) {
        super(), this.colour = FF, this.playerName = LF, this.showName = yF
      }
      toDOM() {
        const FF = document.createElement("span");
        FF.className = "cm-remote-cursor-wrapper", FF.style.borderLeftColor = this.colour;
        const LF = document.createElement("span");
        if (LF.className = "cm-remote-cursor", LF.style.borderLeftColor = this.colour, FF.appendChild(LF), this.showName) {
          const LF = document.createElement("span");
          LF.className = "cm-remote-cursor-name", LF.style.backgroundColor = this.colour, LF.textContent = this.playerName, FF.appendChild(LF)
        }
        return FF
      }
      eq(FF) {
        return this.colour === FF.colour && this.playerName === FF.playerName && this.showName === FF.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function OF(FF, LF) {
      const yF = [],
        EF = [];
      for (const [, ZF] of FF) {
        const FF = LF - ZF.lastMoved < BF;
        if (yF.push({
            pos: ZF.head,
            decoration: XF.b.widget({
              widget: new lF(ZF.colour, ZF.playerName, FF),
              side: 1
            })
          }), ZF.anchor !== ZF.head) {
          const FF = Math.min(ZF.anchor, ZF.head),
            LF = Math.max(ZF.anchor, ZF.head);
          EF.push({
            from: FF,
            to: LF,
            decoration: XF.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${ZF.colour}33`
              }
            })
          })
        }
      }
      const VF = new tF.s,
        UF = [];
      for (const ZF of yF) UF.push({
        bias: 1,
        deco: ZF.decoration,
        from: ZF.pos,
        to: ZF.pos
      });
      for (const ZF of EF) UF.push({
        bias: 0,
        deco: ZF.decoration,
        from: ZF.from,
        to: ZF.to
      });
      UF.sort(((FF, LF) => FF.from - LF.from || FF.deco.startSide - LF.deco.startSide || FF.bias - LF.bias));
      for (const ZF of UF) VF.add(ZF.from, ZF.to, ZF.deco);
      return VF.finish()
    }
    const jF = tF.D.define({
      create: () => ({
        cursors: new Map,
        ny: XF.b.none
      }),
      update(FF, LF) {
        let yF = FF.cursors,
          EF = !1;
        if (LF.docChanged) {
          const FF = new Map;
          for (const [EF, VF] of yF) FF.set(EF, {
            ...VF,
            anchor: LF.changes.mapPos(VF.anchor, 1),
            head: LF.changes.mapPos(VF.head, 1)
          });
          yF = FF, EF = !0
        }
        for (const VF of LF.effects)
          if (VF.is(oF)) {
            if (!Number.isInteger(VF.value.anchor) || !Number.isInteger(VF.value.head)) {
              console.warn(`Code Editor: ignored player ${VF.value.playerId}'s cursor at ${VF.value.anchor}-${VF.value.head}`);
              continue
            }
            const UF = LF.state.doc.length,
              ZF = {
                ...VF.value,
                anchor: Math.min(VF.value.anchor, UF),
                head: Math.min(VF.value.head, UF)
              };
            yF === FF.cursors && (yF = new Map(yF)), yF.set(ZF.playerId, ZF), EF = !0
          } else VF.is(sF) ? yF.has(VF.value) && (yF === FF.cursors && (yF = new Map(yF)), yF.delete(VF.value), EF = !0) : VF.is(SF) && (EF = !0);
        return EF ? {
          cursors: yF,
          ny: OF(yF, Date.now())
        } : FF
      },
      provide: FF => XF.f.ny.from(FF, (FF => FF.ny))
    });
    const YF = tF.A.define(),
      xF = XF.b.mark({
        class: "CodeInsertFlash"
      }),
      TF = tF.D.define({
        create: () => XF.b.none,
        update(FF, LF) {
          let yF = FF.map(LF.changes);
          for (const EF of LF.effects) EF.is(YF) && (yF = EF.value ? XF.b.set(xF.range(EF.value.from, EF.value.to)) : XF.b.none);
          return yF
        },
        provide: FF => XF.f.ny.from(FF)
      }),
      iF = tF.D.define({
        create: () => !1,
        update: (FF, LF) => FF || void 0 !== LF.annotation(tF.J.userEvent) && !LF.annotation(tF.J.remote)
      }),
      dF = [TF, iF];

    function FL(FF) {
      return FF.field(iF)
    }
    const LL = tF.A.define(),
      yL = ["CodeLineFlash", "CodeLineFlashAgain"].map((FF => XF.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${FF} 1500ms ease-out`
        }
      }))),
      EL = [tF.D.define({
        create: () => XF.b.none,
        update(FF, LF) {
          let yF = FF.map(LF.changes);
          for (const EF of LF.effects)
            if (EF.is(LL)) {
              const FF = yL[yF.iter().value === yL[0] ? 1 : 0];
              yF = null === EF.value ? XF.b.none : XF.b.set(FF.range(EF.value))
            } return yF
        },
        provide: FF => XF.f.ny.from(FF)
      }), XF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.timer = void 0
        }
        update(FF) {
          FF.transactions.some((FF => FF.effects.some((FF => FF.is(LL) && null !== FF.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: LL.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      VL = 3e4;

    function UL(FF, LF) {
      const yF = (0, ZF.useRef)(null);
      (0, ZF.useEffect)((() => {
        var FF;
        (null === (FF = yF.current) || void 0 === FF ? void 0 : FF.path) !== LF && (yF.current = null)
      }), [LF]);
      const EF = FF => {
        var EF;
        const VF = yF.current;
        if (null === FF || void 0 === FF || !FF.dom.isConnected || !VF || VF.path !== LF) return;
        yF.current = null;
        const {
          Ar: ZF
        } = VF;
        if (ZF && null !== ZF.text && performance.now() - ZF.at < VL) {
          const LF = function(FF, LF) {
            if (FF === LF) return null;
            const yF = Math.min(FF.length, LF.length);
            let EF = 0;
            for (; EF < yF && FF[EF] === LF[EF];) EF++;
            let VF = 0;
            for (; VF < yF - EF && FF[FF.length - 1 - VF] === LF[LF.length - 1 - VF];) VF++;
            return {
              from: EF,
              to: FF.length - VF,
              insert: LF.slice(EF, LF.length - VF)
            }
          }(FF.state.doc.toString(), ZF.text);
          null !== LF && FF.dispatch({
            changes: LF,
            userEvent: ZF.placed ? "input" : void 0
          })
        }
        const {
          doc: pF
        } = FF.state, uF = pF.line(Math.min(Math.max(VF.line, 1), pF.lines)), HF = uF.from + Math.min(null !== (EF = VF.column) && void 0 !== EF ? EF : 0, uF.length), NF = [UF.e.scrollIntoView(HF, {
          y: "center"
        }), ...ZF ? [] : [LL.of(uF.from)]];
        FF.dispatch({
          selection: {
            anchor: HF
          },
          effects: NF,
          userEvent: null !== ZF && void 0 !== ZF && ZF.placed ? "select" : void 0
        }), !1 !== (null === ZF || void 0 === ZF ? void 0 : ZF.focused) && FF.focus()
      };
      return (0, RF.f)("CodeEditorGoToLine", (LF => {
        yF.current = LF, EF(FF.current)
      })), (0, RF.f)("CodeEditorKeepEdits", (() => {
        const EF = FF.current;
        if (null === EF || !EF.dom.isConnected || null === LF) return;
        const {
          doc: VF,
          selection: UF
        } = EF.state, {
          head: ZF
        } = UF.main, pF = VF.lineAt(ZF), uF = {
          text: (0, fF.g)(EF.state).length > 0 ? VF.toString() : null,
          at: performance.now(),
          focused: EF.hasFocus,
          placed: FL(EF.state)
        };
        yF.current = {
          path: LF,
          line: pF.number,
          column: ZF - pF.from,
          Ar: uF
        }
      })), FF => {
        var VF;
        const UF = yF.current;
        !1 === (null === UF || void 0 === UF || null === (VF = UF.Ar) || void 0 === VF ? void 0 : VF.focused) && UF.path === LF || FF.focus(), EF(FF)
      }
    }
    var ZL = yF(5405),
      pL = yF(1469);

    function uL(FF, LF) {
      const {
        t: yF
      } = (0, pL.H)();
      (0, RF.f)("CodeEditorInsertText", (EF => {
        let {
          text: VF,
          focus: UF
        } = EF;
        const ZF = FF.current,
          pF = null !== ZF && void 0 !== ZF && ZF.dom.isConnected ? function(FF, LF) {
            if (!FL(FF)) return null;
            const {
              from: yF,
              to: EF
            } = FF.selection.main, VF = yF + LF.length;
            return {
              changes: {
                from: yF,
                to: EF,
                insert: LF
              },
              selection: {
                anchor: VF
              },
              effects: [XF.f.scrollIntoView(VF, {
                y: "center"
              }), YF.of({
                from: yF,
                to: VF
              })],
              userEvent: "input"
            }
          }(ZF.state, VF) : null;
        null !== ZF && null !== pF ? (ZF.dispatch(pF), UF && ZF.focus(), setTimeout((() => {
          ZF.dom.isConnected && ZF.dispatch({
            effects: YF.of(null)
          })
        }), 1500)) : (0, ZL.f)(VF).then((() => {
          LF({
            message: yF("codeEditorWorld:pickCopied", {
              coords: VF
            }),
            type: "success"
          })
        }), (FF => {
          console.error("Pick could not copy the coordinates", FF), LF({
            message: yF("codeEditorWorld:pickPlaceCursor", {
              coords: VF
            }),
            type: "warning"
          })
        }))
      }))
    }
    var HL = yF(42700);

    function NL(FF, LF) {
      var yF;
      if ("ExportDeclaration" === FF.name) {
        var EF;
        const yF = null !== (EF = FF.getChild("FunctionDeclaration")) && void 0 !== EF ? EF : FF.getChild("VariableDeclaration");
        return yF ? NL(yF, LF) : []
      }
      if ("FunctionDeclaration" === FF.name || "VariableDeclaration" === FF.name) return FF.getChildren("VariableDefinition");
      const VF = "ExpressionStatement" === FF.name ? null === (yF = FF.getChild("AssignmentExpression")) || void 0 === yF ? void 0 : yF.firstChild : null;
      return "VariableName" === (null === VF || void 0 === VF ? void 0 : VF.name) ? [VF] : "MemberExpression" === (null === VF || void 0 === VF ? void 0 : VF.name) && "globalThis." === LF(VF.from, VF.from + 11) && VF.lastChild ? [VF.lastChild] : []
    }
    var rL = yF(42588);
    const AL = 3e3;

    function CL(FF) {
      return FF >= 10 ? 5 * Math.round(FF / 5) : Math.max(1, Math.round(FF))
    }

    function JL(FF) {
      return FF < 10 ? Math.round(10 * FF) / 10 : FF < 1e3 ? Math.round(FF) : 100 * Math.round(FF / 100)
    }

    function GL(FF) {
      const LF = Math.floor(FF / 1e3);
      return LF < 60 ? {
        unit: "s",
        count: LF
      } : {
        unit: "min",
        count: Math.floor(LF / 60)
      }
    }
    var eL = yF(9490),
      bL = yF(1516);

    function vL(FF, LF) {
      return (0, pL.A)(bL.f.get().getCurrentLanguageCode(), FF, LF)
    }

    function QL() {
      return bL.f.get().getCurrentLanguageCode() === bL.c.ENGLISH ? eL.o : new Map
    }

    function ML(FF, LF) {
      let {
        agoMs: yF
      } = FF;
      if (null === yF || yF < 1e3) return LF("codeEditorWhatRan:justNow");
      const {
        unit: EF,
        count: VF
      } = GL(yF);
      return LF("s" === EF ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(VF)
      })
    }

    function wL(FF, LF) {
      let {
        errors: yF
      } = FF;
      return 1 === yF ? LF("codeEditorConsole:activityErrorsOne") : LF("codeEditorConsole:activityErrors", {
        count: String(yF)
      })
    }

    function aL(FF, LF) {
      let {
        ms: yF
      } = FF;
      const EF = JL(yF);
      return EF < 1e3 ? LF("codeEditorWhatRan:msTotal", {
        ms: String(EF)
      }) : LF("codeEditorWhatRan:secondsTotal", {
        seconds: (EF / 1e3).toFixed(1)
      })
    }

    function RL(FF, LF) {
      let yF;
      return "waiting" === FF.state ? LF("codeEditorWhatRan:notYet") : (yF = "running" === FF.state ? LF("codeEditorWhatRan:running", {
        count: String(CL(FF.perSecond))
      }) : 1 === FF.runs ? LF("codeEditorWhatRan:ranOnce", {
        ago: ML(FF, LF)
      }) : LF("codeEditorWhatRan:ranTimes", {
        count: String(FF.runs),
        ago: ML(FF, LF)
      }), yF = LF("codeEditorWhatRan:withTotal", {
        label: yF,
        total: aL(FF, LF)
      }), FF.errors > 0 ? LF("codeEditorWhatRan:withErrors", {
        label: yF,
        errors: wL(FF, LF)
      }) : yF)
    }

    function qL(FF, LF, yF) {
      const EF = yF.get(FF);
      return void 0 === EF ? LF("codeEditorWhatRan:waitsForUnknown") : LF("codeEditorWhatRan:waitsFor", {
        when: EF
      })
    }
    const gL = 1e3,
      fL = 3e3,
      tL = tF.A.define(),
      XL = tF.D.define({
        create: () => null,
        update(FF, LF) {
          for (const yF of LF.effects) yF.is(tL) && (FF = yF.value);
          return FF
        }
      });

    function kL(FF) {
      var LF;
      return JSON.stringify(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.map((FF => {
        let {
          callback: LF,
          state: yF,
          runs: EF,
          errors: VF,
          ms: UF,
          fresh: ZF,
          perSecond: pF,
          agoMs: uF
        } = FF;
        return [LF, yF, EF, VF, JL(UF), ZF, CL(pF), null === uF ? null : GL(uF)]
      }))) && void 0 !== LF ? LF : null)
    }

    function PL(FF) {
      var LF;
      let {
        source: yF,
        now: EF
      } = FF;
      const {
        activity: VF,
        runs: UF
      } = yF.getState();
      return null === VF || "notStarted" === (null === (LF = (0, HL.h)(UF)) || void 0 === LF ? void 0 : LF.verdict) ? null : function(FF, LF) {
        const yF = Math.max(1, FF.windowMs / 1e3);
        return FF.callbacks.filter((FF => {
          let {
            callback: LF
          } = FF;
          return LF !== rL.i
        })).map((FF => {
          let {
            callback: EF,
            runs: VF,
            recentRuns: UF,
            errors: ZF,
            ms: pF,
            lastRanAt: uF
          } = FF;
          const HF = null === uF ? null : Math.max(0, LF - uF),
            NF = UF / yF;
          let rF = "waiting";
          return null !== HF && (rF = NF > 1 ? "running" : "ran"), {
            callback: EF,
            state: rF,
            runs: VF,
            errors: ZF,
            ms: pF,
            fresh: null !== HF && HF <= AL,
            perSecond: NF,
            agoMs: HF
          }
        }))
      }(VF, EF())
    }

    function nL(FF) {
      return XF.m.fromClass(class {
        constructor(LF) {
          this.view = LF, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = kL(LF.state.field(XL)), this.unsubscribe = FF.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), gL)
        }
        refresh() {
          let LF = PL(FF);
          const yF = this.view.state.field(XL);
          null === LF && null !== yF ? (this.clearedAt ??= FF.now(), FF.now() - this.clearedAt < fL && (LF = yF)) : this.clearedAt = null;
          const EF = kL(LF);
          EF !== this.shown && (this.shown = EF, this.view.dispatch({
            effects: tL.of(LF)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class IL extends XF.q {
      constructor(FF, LF) {
        super(), this.text = FF, this.className = LF
      }
      eq(FF) {
        return FF.text === this.text && FF.className === this.className
      }
      toDOM() {
        const FF = document.createElement("span");
        return FF.className = this.className, FF.textContent = this.text, FF
      }
    }
    class DL extends XF.q {
      constructor(FF, LF) {
        super(), this.title = FF, this.text = LF
      }
      eq(FF) {
        return FF.title === this.title && FF.text === this.text
      }
      toDOM() {
        const FF = document.createElement("div");
        FF.className = "WhatRanWaitingBox";
        const LF = document.createElement("strong");
        return LF.textContent = this.title, FF.append(LF, ` ${this.text}`), FF
      }
    }

    function WL(FF) {
      let {
        state: LF,
        fresh: yF,
        errors: EF
      } = FF;
      return `WhatRan-${LF}${yF?" WhatRanFresh":""}${EF>0?" WhatRanErrors":""}`
    }

    function KL(FF, LF) {
      let {
        translate: yF,
        plainWords: EF
      } = LF;
      const VF = FF.field(XL);
      if (null === VF) return XF.b.none;
      const UF = new Map(VF.map((FF => [FF.callback, FF]))),
        ZF = (LF, yF) => FF.sliceDoc(LF, yF),
        pF = EF(),
        uF = [];
      for (const {
          callback: HF,
          from: NF,
          to: rF
        }
        of
        function(FF, LF, yF) {
          const EF = new Map;
          for (let VF = FF.topNode.firstChild; null !== VF; VF = VF.nextSibling)
            for (const FF of NL(VF, LF)) {
              const UF = LF(FF.from, FF.to);
              yF.has(UF) && (EF.delete(UF), EF.set(UF, {
                callback: UF,
                from: VF.from,
                to: VF.to
              }))
            }
          return [...EF.values()]
        }((0, mF.qb)(FF), ZF, new Set(UF.keys()))) {
        const LF = UF.get(HF),
          EF = WL(LF),
          VF = XF.b.line({
            class: `WhatRanLine ${EF}`
          }),
          ZF = FF.doc.lineAt(NF),
          AF = FF.doc.lineAt(rF);
        for (let yF = ZF.number; yF <= AF.number; yF++) uF.push(VF.range(FF.doc.line(yF).from));
        const CF = new IL(RL(LF, yF), `WhatRanLabel ${EF}`);
        if (uF.push(XF.b.widget({
            widget: CF,
            side: 1
          }).range(ZF.to)), "waiting" === LF.state) {
          const FF = new DL(yF("codeEditorWhatRan:waitingTitle"), qL(HF, yF, pF));
          uF.push(XF.b.widget({
            widget: FF,
            block: !0,
            side: 2
          }).range(ZF.to))
        }
      }
      return XF.b.set(uF, !0)
    }

    function cL(FF) {
      return tF.D.define({
        create: LF => KL(LF, FF),
        update: (LF, yF) => yF.state.field(XL) !== yF.startState.field(XL, !1) || yF.docChanged || (0, mF.qb)(yF.state) !== (0, mF.qb)(yF.startState) ? KL(yF.state, FF) : LF,
        provide: FF => XF.f.ny.from(FF)
      })
    }
    var mL = yF(54633);
    const hL = "#e45649",
      zL = "#383a42",
      BL = "#696c77",
      oL = "#986801",
      sL = "#e5e5e6",
      SL = "#fafafa",
      lL = "#eaeaeb",
      OL = "#526fff",
      jL = XF.f.theme({
        "&": {
          color: zL,
          backgroundColor: SL
        },
        ".cm-content": {
          caretColor: OL
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: OL
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: zL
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
          backgroundColor: SL,
          color: BL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: sL
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: lL
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: lL,
          borderBottomColor: lL
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: sL,
            color: zL
          }
        }
      }, {
        dark: !1
      }),
      YL = mF.d.define([{
        tag: mL.n.keyword,
        color: "#a626a4"
      }, {
        tag: [mL.n.name, mL.n.deleted, mL.n.character, mL.n.propertyName, mL.n.macroName],
        color: hL
      }, {
        tag: [mL.n.function(mL.n.variableName), mL.n.labelName],
        color: "#4078f2"
      }, {
        tag: [mL.n.color, mL.n.constant(mL.n.name), mL.n.standard(mL.n.name)],
        color: oL
      }, {
        tag: [mL.n.definition(mL.n.name), mL.n.separator],
        color: zL
      }, {
        tag: [mL.n.typeName, mL.n.className, mL.n.number, mL.n.changed, mL.n.annotation, mL.n.modifier, mL.n.self, mL.n.namespace],
        color: "#c18401"
      }, {
        tag: [mL.n.operator, mL.n.operatorKeyword, mL.n.url, mL.n.escape, mL.n.regexp, mL.n.link, mL.n.special(mL.n.string)],
        color: "#0184bc"
      }, {
        tag: [mL.n.meta, mL.n.comment],
        color: BL
      }, {
        tag: mL.n.strong,
        fontWeight: "bold"
      }, {
        tag: mL.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: mL.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: mL.n.link,
        color: BL,
        textDecoration: "underline"
      }, {
        tag: mL.n.heading,
        fontWeight: "bold",
        color: hL
      }, {
        tag: [mL.n.atom, mL.n.bool, mL.n.special(mL.n.variableName)],
        color: oL
      }, {
        tag: [mL.n.processingInstruction, mL.n.string, mL.n.inserted],
        color: "#50a14f"
      }, {
        tag: mL.n.invalid,
        color: "#000000"
      }]),
      xL = [jL, (0, mF.jb)(YL)];
    var TL = yF(42723),
      iL = yF(54759);
    const dL = UF.h.define(),
      Fy = UF.i.define({
        create: () => !1,
        update(FF, LF) {
          for (const yF of LF.effects) yF.is(dL) && (FF = yF.value);
          return FF
        }
      }),
      Ly = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function yy(FF, LF) {
      return [Fy, UF.j.fromClass(class {
        constructor(FF) {
          this.view = FF, this.onDown = FF => {
            const LF = FF.target instanceof Element && null !== FF.target.closest(".cm-tooltip");
            0 !== FF.button || LF || this.view.state.field(Fy) || this.view.dispatch({
              effects: dL.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Fy) && this.view.dispatch({
              effects: dL.of(!1)
            })
          }, FF.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), UF.r.compute(["selection", Fy], (yF => function(FF, LF, yF) {
        const EF = FF.selection.main;
        return EF.empty || FF.field(Fy) || FF.sliceDoc(EF.from, EF.to).trim().length < 2 ? null : {
          pos: EF.from,
          above: !0,
          create: FF => {
            const EF = document.createElement("div");
            EF.className = "CodeSelectionActions", EF.setAttribute("role", "toolbar"), EF.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: VF,
                label: UF
              }
              of Ly) {
              if (!yF && "explain" !== VF) continue;
              const ZF = document.createElement("button");
              ZF.type = "button", ZF.textContent = UF, "change" !== VF && (ZF.title = iL.b, ZF.dataset.asksAi = "true"), ZF.addEventListener("mousedown", (FF => {
                FF.preventDefault()
              })), ZF.addEventListener("click", (() => {
                const yF = FF.state.selection.main;
                if (yF.empty) return;
                const EF = {
                  action: VF,
                  path: LF,
                  fromLine: FF.state.doc.lineAt(yF.from).number,
                  toLine: FF.state.doc.lineAt(yF.to > yF.from && FF.state.doc.lineAt(yF.to).from === yF.to ? yF.to - 1 : yF.to).number,
                  text: FF.state.sliceDoc(yF.from, yF.to)
                };
                nF.j.Hr("WorldCodeAiSelection", EF), FF.dispatch({
                  selection: {
                    anchor: yF.to
                  }
                })
              })), EF.appendChild(ZF)
            }
            return {
              dom: EF
            }
          }
        }
      }(yF, FF, LF)))]
    }
    var Ey = yF(42693);
    const Vy = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Uy = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Zy(FF, LF) {
      const yF = FF[LF];
      let EF = "",
        VF = !1,
        UF = LF + 1;
      for (; UF < FF.length && FF[UF] !== yF && ("`" === yF || "\n" !== FF[UF]);)
        if ("\\" !== FF[UF]) "`" === yF && "$" === FF[UF] && "{" === FF[UF + 1] && (VF = !0), VF || (EF += FF[UF]), UF++;
        else {
          var ZF;
          const LF = null !== (ZF = FF[UF + 1]) && void 0 !== ZF ? ZF : "";
          var pF;
          VF || (EF += null !== (pF = Uy[LF]) && void 0 !== pF ? pF : LF), UF += 2
        } return {
        end: UF + 1,
        text: EF,
        dynamic: VF
      }
    }

    function py(FF) {
      const LF = [],
        yF = new Map,
        EF = [];
      let VF = 1,
        UF = 0;
      for (; UF < FF.length;) {
        const pF = FF[UF];
        if ("\n" === pF) VF++, UF++;
        else if ("/" === pF && "/" === FF[UF + 1]) UF = FF.indexOf("\n", UF), UF = -1 === UF ? FF.length : UF;
        else if ("/" === pF && "*" === FF[UF + 1]) {
          const LF = FF.indexOf("*/", UF + 2),
            yF = -1 === LF ? FF.length : LF + 2;
          VF += FF.slice(UF, yF).split("\n").length - 1, UF = yF
        } else if ("'" === pF || '"' === pF || "`" === pF) {
          const {
            end: LF
          } = Zy(FF, UF);
          VF += FF.slice(UF, LF).split("\n").length - 1, UF = LF
        } else if ("{" === pF) EF.push(UF++);
        else if ("}" === pF) {
          const FF = EF.pop();
          void 0 !== FF && yF.set(FF, UF), UF++
        } else {
          var ZF;
          Vy.lastIndex = UF;
          if (!(/[\w$.]/.test(null !== (ZF = FF[UF - 1]) && void 0 !== ZF ? ZF : "") ? null : Vy.exec(FF))) {
            UF++;
            continue
          }
          const yF = Vy.lastIndex,
            EF = FF[yF],
            pF = "'" === EF || '"' === EF || "`" === EF ? Zy(FF, yF).text : "";
          LF.push({
            pos: UF,
            line: VF,
            literal: "" === pF ? null : pF
          }), UF = yF
        }
      }
      return {
        code: FF,
        logCalls: LF,
        closingBrace: yF
      }
    }

    function uy(FF, LF) {
      const yF = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${EF=LF,EF.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var EF;
      const VF = [...FF.matchAll(yF)];
      if (1 !== VF.length) return;
      const {
        index: UF
      } = VF[0];
      return {
        line: FF.slice(0, UF).split("\n").length,
        index: UF,
        end: UF + VF[0][0].length
      }
    }

    function Hy(FF, LF) {
      var yF;
      return null === (yF = uy(FF, LF)) || void 0 === yF ? void 0 : yF.line
    }

    function Ny(FF, LF) {
      const yF = uy(FF.code, LF);
      if (!yF) return;
      const EF = FF.code.indexOf("\n", FF.code.indexOf("\n", yF.end) + 1),
        VF = -1 === EF ? FF.code.length : EF;
      for (const [UF, ZF] of FF.closingBrace)
        if (UF >= yF.end && UF < VF) return {
          from: UF,
          to: ZF
        }
    }

    function ry(FF, LF, yF, EF) {
      const VF = new Map;
      for (const ZF of new Set([...EF, yF])) {
        const LF = Ny(FF, ZF);
        LF && VF.set(ZF, LF)
      }
      if (yF !== rL.i && !VF.has(yF)) return;
      const UF = FF.logCalls.filter((FF => {
        if (null !== FF.literal && !LF.startsWith(`"${FF.literal}`)) return !1;
        for (const [LF, EF] of VF)
          if (LF !== yF && FF.pos > EF.from && FF.pos < EF.to) return !1;
        return !0
      }));
      return 1 === UF.length ? UF[0].line : void 0
    }

    function Ay(FF) {
      var LF;
      const yF = FF.runs.at(-1);
      return "pending" === (null === yF || void 0 === yF ? void 0 : yF.verdict) ? null : null !== (LF = null === yF || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : 0
    }

    function Cy(FF, LF) {
      return "notStarted" === FF.kind || "notStarted" !== (null === LF || void 0 === LF ? void 0 : LF.verdict) && ("error" === FF.kind || "log" === FF.kind)
    }

    function Jy(FF, LF, yF) {
      const EF = (0, rL.n)(FF.kind);
      return {
        line: LF,
        kind: EF ? "error" : "log",
        anchor: yF,
        ...void 0 !== FF.callback ? {
          callback: FF.callback
        } : {},
        text: EF ? (0, Ey.b)(FF.text).text : FF.text,
        raw: FF.text,
        count: FF.count,
        lastAt: FF.lastAt,
        emptyValue: EF && /\b(?:undefined|null)\b/.test(FF.text),
        entryIds: [FF.id]
      }
    }

    function Gy(FF) {
      return ("error" === FF.kind ? 2 : 0) + ("line" === FF.anchor ? 1 : 0)
    }

    function ey(FF, LF, yF, EF) {
      var VF;
      const UF = FF.runs.at(-1),
        ZF = null !== (VF = null === UF || void 0 === UF ? void 0 : UF.callbacks) && void 0 !== VF ? VF : [],
        pF = new Map,
        uF = FF => {
          const LF = pF.get(FF.line);
          pF.set(FF.line, LF ? function(FF, LF) {
            const [yF, EF] = Gy(LF) > Gy(FF) || Gy(LF) === Gy(FF) && LF.lastAt >= FF.lastAt ? [LF, FF] : [FF, LF];
            return {
              ...yF,
              count: yF.kind === EF.kind ? yF.count + EF.count : yF.count,
              lastAt: Math.max(yF.lastAt, EF.lastAt),
              entryIds: [...yF.entryIds, ...EF.entryIds]
            }
          }(LF, FF) : FF)
        };
      let HF;
      for (const NF of function(FF) {
          const LF = Ay(FF);
          return FF.entries.filter((FF => FF.runId === LF))
        }(FF)) {
        if (!Cy(NF, UF) || !((0, rL.n)(NF.kind) ? EF.errors : EF.logs)) continue;
        if (NF.location) {
          NF.location.path === LF && uF(Jy(NF, NF.location.line, "line"));
          continue
        }
        const FF = NF.codeBlock && LF === TL.e ? rL.i : NF.callback;
        if (void 0 === FF) continue;
        if ("log" === NF.kind) {
          HF ??= py(yF);
          const LF = ry(HF, NF.text, FF, ZF);
          void 0 !== LF && uF(Jy(NF, LF, "line"));
          continue
        }
        const VF = FF === rL.i ? void 0 : Hy(yF, FF);
        void 0 !== VF && uF(Jy(NF, VF, "callback"))
      }
      return [...pF.values()].sort(((FF, LF) => FF.line - LF.line))
    }

    function by(FF, LF) {
      return (0, pL.A)(bL.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${FF}`, LF)
    }

    function vy(FF, LF, yF) {
      const EF = document.createElement(FF);
      return EF.className = LF, yF.appendChild(EF), EF
    }
    class Qy {
      constructor(FF) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const LF = vy("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = vy("strong", "cm-codeNotePopoverTitle", LF);
        const yF = vy("button", "cm-codeNotePopoverClose", LF);
        yF.type = "button", yF.textContent = "\xd7", yF.setAttribute("aria-label", by("close")), yF.addEventListener("mousedown", (FF => {
          FF.preventDefault()
        })), yF.addEventListener("click", FF), this.value = vy("pre", "cm-codeNotePopoverValue", this.dom), this.count = vy("div", "cm-codeNotePopoverCount", this.dom), this.where = vy("div", "cm-codeNotePopoverWhere", this.dom), this.stale = vy("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = by("stale"), this.raw = vy("details", "cm-codeNotePopoverRaw", this.dom), vy("summary", "", this.raw).textContent = by("raw"), this.rawText = vy("pre", "", this.raw)
      }
      show(FF) {
        var LF;
        const yF = "error" === FF.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", yF), this.title.textContent = yF ? FF.text : by("logTitle"), this.value.hidden = yF, this.value.textContent = yF ? "" : FF.text, this.count.hidden = FF.count < 2, this.count.textContent = by(yF ? "happened" : "printed", {
          count: String(FF.count)
        }), this.where.textContent = by(function(FF) {
          return "log" === FF.kind ? "whereLog" : "callback" === FF.anchor ? "whereCallback" : FF.emptyValue ? "whereEmpty" : "whereLine"
        }(FF), {
          callback: null !== (LF = FF.callback) && void 0 !== LF ? LF : ""
        }), this.stale.hidden = !FF.stale, this.raw.hidden = !yF || FF.raw === FF.text, this.rawText.textContent = FF.raw
      }
    }
    const My = 3,
      wy = 250,
      ay = new WeakMap,
      Ry = tF.A.define(),
      qy = tF.A.define();

    function gy(FF, LF, yF) {
      return LF.notes.flatMap((EF => {
        const VF = function(FF, LF, yF) {
          if (yF < 1 || yF > FF.lines) return null;
          const {
            from: EF,
            to: VF
          } = FF.line(yF);
          return {
            pos: LF.mapPos(EF, 1),
            stale: !1 !== LF.touchesRange(EF, VF)
          }
        }(LF.ran, LF.changes, EF.line);
        return VF ? [{
          ...EF,
          path: FF,
          lineNow: yF.lineAt(VF.pos).number,
          stale: VF.stale || LF.lostEdits
        }] : []
      }))
    }

    function fy(FF) {
      return JSON.stringify(FF.map((FF => {
        let {
          line: LF,
          kind: yF,
          anchor: EF,
          count: VF,
          text: UF
        } = FF;
        return [LF, yF, EF, VF, UF]
      })))
    }
    class ty extends XF.q {
      constructor(FF, LF) {
        super(), this.note = FF, this.toggle = LF
      }
      eq(FF) {
        const [LF, yF] = [this.note, FF.note];
        return LF.line === yF.line && LF.kind === yF.kind && LF.anchor === yF.anchor && LF.text === yF.text && LF.count === yF.count && LF.stale === yF.stale
      }
      toDOM() {
        const {
          note: FF
        } = this, LF = document.createElement("span");
        LF.className = `cm-codeNoteChip cm-codeNote-${FF.kind}`, LF.classList.toggle("cm-codeNoteSomewhere", "callback" === FF.anchor), LF.classList.toggle("cm-codeNoteStale", FF.stale), LF.setAttribute("role", "button"), LF.title = FF.text;
        const yF = document.createElement("span");
        if (yF.className = "cm-codeNoteChipText", yF.textContent = function(FF) {
            return "log" === FF.kind ? FF.text : (0, Ey.b)(FF.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(FF), LF.appendChild(yF), FF.count > 1) {
          const yF = document.createElement("span");
          yF.className = "cm-codeNoteChipCount", yF.textContent = `\xd7${FF.count}`, LF.appendChild(yF)
        }
        return LF.addEventListener("mousedown", (FF => {
          FF.preventDefault()
        })), LF.addEventListener("click", (() => {
          this.toggle(FF.line)
        })), LF
      }
    }
    class Xy extends XF.j {
      constructor(FF) {
        super(), this.note = FF
      }
      eq(FF) {
        var LF, yF, EF, VF, UF, ZF;
        return (null === (LF = this.note) || void 0 === LF ? void 0 : LF.kind) === (null === (yF = FF.note) || void 0 === yF ? void 0 : yF.kind) && (null === (EF = this.note) || void 0 === EF ? void 0 : EF.anchor) === (null === (VF = FF.note) || void 0 === VF ? void 0 : VF.anchor) && (null === (UF = this.note) || void 0 === UF ? void 0 : UF.stale) === (null === (ZF = FF.note) || void 0 === ZF ? void 0 : ZF.stale)
      }
      toDOM() {
        const FF = document.createElement("span"),
          {
            note: LF
          } = this;
        return FF.className = LF ? `cm-codeNoteDot cm-codeNote-${LF.kind}` : "cm-codeNoteDot", FF.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === LF || void 0 === LF ? void 0 : LF.anchor)), FF.classList.toggle("cm-codeNoteStale", !0 === (null === LF || void 0 === LF ? void 0 : LF.stale)), FF
      }
    }

    function ky(FF, LF, yF) {
      var EF;
      if (!LF.errors && !LF.logs) return [];
      const VF = null !== (EF = ay.get(yF)) && void 0 !== EF ? EF : new Map;
      ay.set(yF, VF);
      const UF = tF.D.define({
          create(EF) {
            const UF = yF.getState(),
              ZF = Ay(UF),
              pF = VF.get(FF),
              uF = {
                ran: EF.doc,
                changes: tF.ChangeSet.empty(EF.doc.length),
                lostEdits: !1
              };
            let HF = uF;
            pF && pF.runKey === ZF && (HF = pF.changes.apply(pF.ran).eq(EF.doc) ? pF : {
              ...uF,
              lostEdits: !0
            });
            const NF = null === ZF ? [] : ey(UF, FF, HF.ran.toString(), LF),
              rF = {
                runKey: ZF,
                ran: HF.ran,
                changes: HF.changes,
                lostEdits: HF.lostEdits,
                notes: NF,
                openLine: null
              };
            return {
              ...rF,
              placed: gy(FF, rF, EF.doc)
            }
          },
          update(LF, yF) {
            let EF = LF;
            yF.docChanged && (EF = {
              ...EF,
              changes: EF.changes.compose(yF.changes)
            });
            for (const FF of yF.effects)
              if (FF.is(Ry)) {
                const {
                  runKey: LF,
                  notes: VF
                } = FF.value, UF = LF !== EF.runKey;
                UF && null !== EF.runKey && (EF = {
                  ...EF,
                  ran: yF.state.doc,
                  changes: tF.ChangeSet.empty(yF.state.doc.length),
                  lostEdits: !1
                }), EF = {
                  ...EF,
                  runKey: LF,
                  notes: VF,
                  openLine: UF ? null : EF.openLine
                }
              } else FF.is(qy) && (EF = {
                ...EF,
                openLine: FF.value
              });
            return EF === LF ? LF : {
              ...EF,
              placed: gy(FF, EF, yF.state.doc)
            }
          },
          provide: FF => XF.jb.compute([FF], (LF => {
            const {
              openLine: yF,
              placed: EF
            } = LF.field(FF), VF = EF.find((FF => FF.line === yF));
            return VF ? {
              pos: LF.doc.line(VF.lineNow).to,
              above: !1,
              create: pF(VF.line)
            } : null
          }))
        }),
        ZF = new Map;

      function pF(FF) {
        let LF = ZF.get(FF);
        return LF || (LF = LF => {
          const yF = new Qy((() => {
              LF.dispatch({
                effects: qy.of(null)
              })
            })),
            EF = LF => {
              const EF = LF.field(UF).placed.find((LF => LF.line === FF));
              EF && yF.show(EF)
            };
          return EF(LF.state), {
            dom: yF.dom,
            update: FF => {
              EF(FF.state)
            }
          }
        }, ZF.set(FF, LF)), LF
      }
      const uF = XF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.ny = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = FF => {
            const LF = this.view.state.field(UF).openLine;
            this.view.dispatch({
              effects: qy.of(LF === FF ? null : FF)
            })
          }, this.ny = this.chips(), this.unsubscribe = yF.subscribe((() => {
            this.schedule()
          }))
        }
        update(LF) {
          const yF = LF.state.field(UF);
          (LF.docChanged || LF.viewportChanged || LF.startState.field(UF) !== yF) && (this.ny = this.chips()), LF.docChanged && this.schedule(), VF.set(FF, yF)
        }
        destroy() {
          var FF;
          window.clearTimeout(null !== (FF = this.timer) && void 0 !== FF ? FF : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: FF
          } = this.view, LF = [... function(FF, LF, yF) {
            const EF = FF.filter(LF).sort(((FF, LF) => Gy(LF) - Gy(FF) || FF.line - LF.line));
            return new Set(EF.slice(0, yF))
          }(FF.field(UF).placed, (LF => {
            const {
              from: yF,
              to: EF
            } = FF.doc.line(LF.lineNow);
            return this.view.kyF.some((FF => FF.from <= EF && FF.to >= yF))
          }), My)].map((LF => XF.b.widget({
            widget: new ty(LF, this.toggle),
            side: 1
          }).range(FF.doc.line(LF.lineNow).to)));
          return XF.b.set(LF, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), wy))
        }
        refresh() {
          const EF = yF.getState(),
            VF = Ay(EF),
            ZF = this.view.state.field(UF),
            pF = VF !== ZF.runKey && null !== ZF.runKey ? this.view.state.doc : ZF.ran,
            uF = null === VF ? [] : ey(EF, FF, pF.toString(), LF);
          VF === ZF.runKey && fy(uF) === fy(ZF.notes) || this.view.dispatch({
            effects: Ry.of({
              runKey: VF,
              notes: uF
            })
          })
        }
      }, {
        provide: FF => XF.f.ny.of((LF => {
          var yF, EF;
          return null !== (yF = null === (EF = LF.plugin(FF)) || void 0 === EF ? void 0 : EF.ny) && void 0 !== yF ? yF : XF.b.none
        }))
      });
      return [UF, uF, (0, XF.G)({
        class: "cm-codeNotesGutter",
        markers: FF => {
          const {
            doc: LF
          } = FF.state, yF = FF.state.field(UF).placed.map((FF => new Xy(FF).range(LF.line(FF.lineNow).from)));
          return tF.u.of(yF, !0)
        },
        initialSpacer: () => new Xy(null),
        domEventHandlers: {
          mousedown: (FF, LF, yF) => {
            const EF = ((FF, LF) => {
              const {
                placed: yF,
                openLine: EF
              } = FF.state.field(UF), VF = yF.find((FF => FF.lineNow === LF));
              return !!VF && (FF.dispatch({
                effects: qy.of(EF === VF.line ? null : VF.line)
              }), !0)
            })(FF, FF.state.doc.lineAt(LF.from).number);
            return EF && yF.preventDefault(), EF
          }
        }
      })]
    }
    var Py = yF(42671);

    function ny(FF, LF, yF) {
      const EF = yF || "\n",
        VF = FF.getSourceFile(LF);
      (null === VF || void 0 === VF ? void 0 : VF.text) !== EF && (VF && FF.deleteFile(LF), FF.createFile(LF, EF))
    }
    const Iy = new WeakMap;

    function Dy(FF, LF) {
      let yF;
      const EF = new Map;
      return VF => {
        var UF, ZF, pF;
        null === (UF = yF) || void 0 === UF || UF.disconnect(), yF = new Ky;
        const uF = yF.whenVisible,
          HF = FF.languageService.getCompletionsAtPosition(LF, VF.pos, {}),
          NF = FF.getSourceFile(LF);
        if (!HF) return {
          from: VF.pos,
          options: []
        };
        let rF = null !== (ZF = null === (pF = HF.optionalReplacementSpan) || void 0 === pF ? void 0 : pF.start) && void 0 !== ZF ? ZF : VF.pos;
        if (!HF.optionalReplacementSpan) {
          const FF = VF.state.doc.sliceString(0, VF.pos);
          for (; rF > 0 && /[\w$]/.test(FF[rF - 1]);) rF--
        }
        const AF = HF.entries.filter((FF => FF.kind !== GF().ScriptElementKind.warning));
        return {
          from: rF,
          options: AF.map((yF => {
            var UF, ZF, pF, HF;
            const AF = null !== (UF = null === (ZF = yF.replacementSpan) || void 0 === ZF ? void 0 : ZF.start) && void 0 !== UF ? UF : rF,
              CF = yF.replacementSpan ? yF.replacementSpan.start + yF.replacementSpan.length : VF.pos,
              JF = null !== (pF = yF.insertText) && void 0 !== pF ? pF : yF.name;
            let eF;
            const bF = () => (eF || FF.getSourceFile(LF) !== NF || (eF = FF.languageService.getCompletionEntryDetails(LF, VF.pos, yF.name, {}, yF.source, {}, yF.data)), eF),
              vF = {
                label: yF.name,
                info: () => {
                  var FF;
                  const LF = GF().displayPartsToString(null === (FF = bF()) || void 0 === FF ? void 0 : FF.documentation);
                  return LF ? document.createTextNode(LF) : null
                },
                apply: FF => {
                  FF.dispatch({
                    changes: {
                      from: AF,
                      to: CF,
                      insert: JF
                    },
                    selection: {
                      anchor: AF + JF.length
                    }
                  })
                }
              };
            return Iy.set(vF, {
              details: bF,
              whenVisible: uF,
              knownType: EF,
              typeKey: `${yF.name}\0${null!==(HF=yF.source)&&void 0!==HF?HF:""}`
            }), vF
          }))
        }
      }
    }
    const Wy = {
      position: 80,
      render(FF) {
        const LF = Iy.get(FF);
        if (!LF) return null;
        const yF = document.createElement("span");
        return yF.className = "cm-completionDetail", yF.textContent = LF.knownType.get(LF.typeKey) || "\xa0", LF.whenVisible(yF, (() => {
          const FF = LF.details();
          if (FF) {
            const EF = GF().displayPartsToString(FF.displayParts);
            LF.knownType.set(LF.typeKey, EF), yF.textContent = EF || "\xa0"
          }
        })), yF
      }
    };
    class Ky {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((FF => {
          for (const EF of FF) {
            var LF, yF;
            if (EF.isIntersecting) null === (LF = this.observer) || void 0 === LF || LF.unobserve(EF.target), null === (yF = this.callbacks.get(EF.target)) || void 0 === yF || yF()
          }
        })), this.whenVisible = (FF, LF) => {
          this.observer ? (this.callbacks.set(FF, LF), this.observer.observe(FF)) : LF()
        }
      }
      disconnect() {
        var FF;
        null === (FF = this.observer) || void 0 === FF || FF.disconnect()
      }
    }
    var cy = yF(1343);
    const my = new Set(["(", "{", "[", "<"]),
      hy = new Set([")", "}", "]", ">"]),
      zy = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function By(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function yF(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EF = [];
        for (const VF of FF) {
          let FF;
          FF = "punctuation" === VF.kind ? zy.text : "parameterName" === VF.kind ? zy.parameterName : LF, EF.push({
            str: VF.text,
            style: {
              color: FF,
              opacity: yF ? .5 : void 0
            }
          })
        }
        return EF
      }
      const EF = [];
      if (EF.push(...yF(FF.prefixDisplayParts, zy.text)), FF.parameters.length > 0) {
        EF.push("\n");
        for (let VF = 0; VF < FF.parameters.length; VF++) {
          const UF = FF.parameters[VF];
          EF.push("\t"), EF.push(...yF(UF.displayParts, zy.parameter, null !== LF && VF !== LF)), EF.push("\n")
        }
      }
      return EF.push(...yF(FF.suffixDisplayParts, zy.suffix)), FF.documentation && (EF.push("\n\n"), EF.push(...yF(FF.documentation, zy.docs))), EF
    }
    var oy = function(FF) {
      return FF[FF.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", FF[FF.DuplicateIdentifier = 2300] = "DuplicateIdentifier", FF
    }(oy || {});
    const sy = new Set([oy.DuplicateIdentifier]),
      Sy = new Set([oy.VariableDefinedElsewhere]),
      ly = new Set([]),
      Oy = "/index.js";

    function jy(FF) {
      return "/" + FF
    }

    function Yy(FF) {
      return !!FF && ((0, wF.u)(FF) || (0, wF.q)(FF))
    }

    function xy(FF, LF, yF) {
      return () => {
        let EF = [...LF.languageService.getSemanticDiagnostics(yF), ...LF.languageService.getSyntacticDiagnostics(yF)];
        return EF = EF.filter((FF => !(0, qF.J)(FF.start) && !(0, qF.J)(FF.length) && !sy.has(FF.code))), FF || (EF = EF.filter((FF => !Sy.has(FF.code)))), EF.map((FF => ({
          from: FF.start,
          to: FF.start + FF.length,
          message: "string" === typeof FF.messageText ? FF.messageText : FF.messageText.messageText,
          severity: ly.has(FF.code) ? "warning" : "error"
        })))
      }
    }

    function Ty(FF) {
      return LF => {
        const yF = document.createElement("div");
        yF.className = "CodeEditorTooltip";
        let EF = !1;
        return queueMicrotask((() => {
          EF || (pF.render((0, cy.jsx)(AF.b, {
            text: FF
          }), yF), LF.requestMeasure())
        })), {
          dom: yF,
          destroy() {
            EF = !0, queueMicrotask((() => {
              pF.unmountComponentAtNode(yF)
            }))
          }
        }
      }
    }

    function iy(FF, LF, yF) {
      return EF => {
        var VF;
        if (!LF) return [];
        const UF = null === (VF = EF.selection.AA[0]) || void 0 === VF ? void 0 : VF.head;
        if (void 0 === UF) return [];
        const ZF = FF.languageService.getSignatureHelpItems(yF, UF, {});
        if (!ZF || !ZF.items.length) return [];
        const pF = ZF.applicableSpan.start - ZF.items[0].prefixDisplayParts.map((FF => FF.text)).join("").length,
          uF = ZF.applicableSpan.start,
          HF = EF.doc.lineAt(UF),
          NF = HF.from,
          rF = Math.min(HF.to, UF);
        let AF, CF;
        return pF < NF ? (AF = NF, CF = rF) : (AF = pF, CF = uF), [{
          pos: AF,
          end: CF,
          above: !1,
          create: Ty(By(ZF.items[0], ZF.argumentIndex))
        }]
      }
    }

    function dy(FF, LF) {
      return (yF, EF, VF) => {
        const UF = FF.languageService.getQuickInfoAtPosition(LF, EF);
        if (!UF) return [];
        const ZF = UF.textSpan.start,
          pF = UF.textSpan.start + UF.textSpan.length;
        if (EF < ZF || EF >= pF) return [];
        if (UF.kind === GF().ScriptElementKind.memberFunctionElement || UF.kind === GF().ScriptElementKind.variableElement && "declare" === UF.kindModifiers) {
          const FF = UF.displayParts.findIndex((FF => "space" === FF.kind)); - 1 !== FF && (UF.displayParts = UF.displayParts.slice(FF));
          const LF = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            yF = UF.displayParts.findIndex((FF => "punctuation" === FF.kind && "(" === FF.text)); - 1 !== yF && (LF.prefixDisplayParts = UF.displayParts.slice(0, yF + 1), UF.displayParts = UF.displayParts.slice(yF + 1));
          const EF = UF.displayParts.findLastIndex((FF => "punctuation" === FF.kind && ")" === FF.text)); - 1 !== EF && (LF.suffixDisplayParts = UF.displayParts.slice(EF), UF.displayParts = UF.displayParts.slice(0, EF));
          let VF = 0,
            uF = [];
          for (const ZF of UF.displayParts)
            if (my.has(ZF.text) ? VF++ : hy.has(ZF.text) && VF--, "lineBreak" !== ZF.kind) {
              if ("space" === ZF.kind) {
                if (0 === uF.length) continue;
                uF.push({
                  kind: "space",
                  text: " "
                })
              } else uF.push(ZF);
              0 === VF && "," === ZF.text && (LF.parameters.push({
                displayParts: uF
              }), uF = [])
            } return uF.length > 0 && LF.parameters.push({
            displayParts: uF
          }), LF.documentation = UF.documentation, [{
            pos: ZF,
            end: pF,
            above: !0,
            create: Ty(By(LF))
          }]
        }
        const uF = [];
        for (const FF of UF.displayParts) uF.push({
          str: FF.text,
          style: {
            color: zy.text
          }
        });
        if (UF.documentation) {
          uF.push("\n\n");
          for (const FF of UF.documentation) uF.push({
            str: FF.text,
            style: {
              color: zy.docs
            }
          })
        }
        return [{
          pos: ZF,
          end: pF,
          above: !0,
          create: Ty(uF)
        }]
      }
    }
    const FE = {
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
      semicolons: GF().SemicolonPreference.Insert
    };
    const LE = UF.h.define(),
      yE = {
        lineNumbers: !0,
        tabSize: 4
      };

    function EE(FF) {
      let {
        isLobbyCode: LF,
        code: yF,
        onChange: pF,
        canEditCode: AF,
        setTemporaryMessage: JF,
        onEscape: qF,
        showTooltips: lF,
        lightMode: OF,
        collabState: YF,
        onRemoteDocChange: xF,
        files: TF,
        activePath: iF,
        pluginName: FL,
        pluginFile: LL,
        pluginSource: yL,
        setActiveDocReplacer: VL,
        showAiHints: ZL,
        canAiChangeCode: pL = AF,
        consoleStore: HL
      } = FF;
      const [NL, rL] = (0, ZF.useState)(null), AL = null === YF || void 0 === YF ? void 0 : YF.version, CL = null === YF || void 0 === YF ? void 0 : YF.clientID, JL = (0, ZF.useRef)({
        isLobbyCode: LF,
        files: TF,
        code: yF,
        activePath: iF
      }), GL = (0, ZF.useRef)(xF);
      GL.current = xF;
      const eL = (0, ZF.useRef)(null),
        bL = (0, ZF.useRef)(YF);
      bL.current = YF;
      const ML = (0, ZF.useRef)(null),
        wL = (0, ZF.useRef)(null),
        aL = (0, ZF.useRef)(null),
        RL = (0, ZF.useRef)(qF);
      RL.current = qF;
      const qL = (0, ZF.useRef)(yF);
      qL.current = yF;
      const gL = (0, ZF.useRef)(yL);
      gL.current = yL;
      const [fL] = (0, Py.z)(Py.p), [tL] = (0, Py.z)(Py.t), [kL] = (0, Py.z)(Py.x), IL = function(FF, LF, yF, EF) {
        return yF ? `/plugin-preview/${yF}/${null!==EF&&void 0!==EF?EF:"index.ts"}` : FF ? jy(null !== LF && void 0 !== LF ? LF : MF.f) : Oy
      }(LF, iF, FL, LL);
      (0, ZF.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: FF,
            files: LF,
            code: yF,
            activePath: EF
          } = JL.current, VF = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: GF().ModuleKind.ESNext,
            moduleResolution: GF().ModuleResolutionKind.Bundler,
            target: GF().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(QF.e).map((FF => [FF.specifier, [FF.typesVfsPath]])))
            }
          }, UF = new Map, ZF = [];
          if (FF) {
            const FF = null !== LF && void 0 !== LF ? LF : {
              [MF.f]: yF || "\n"
            };
            for (const [LF, yF] of Object.entries(FF)) {
              const FF = jy(LF);
              UF.set(FF, yF || "\n"), ZF.push(FF)
            }
            const VF = jy(null !== EF && void 0 !== EF ? EF : MF.f);
            UF.has(VF) ? UF.set(VF, yF || "\n") : (UF.set(VF, yF || "\n"), ZF.push(VF)), UF.set("/node_modules/@bloxd/index.d.ts", NF.default), ZF.push("/node_modules/@bloxd/index.d.ts");
            for (const LF of Object.values(QF.e)) {
              UF.set(LF.typesVfsPath, LF.types), ZF.push(LF.typesVfsPath);
              for (const [FF, yF] of Object.entries(LF.files)) {
                const EF = `/plugin-preview/${LF.name}/${FF}`;
                UF.set(EF, yF || "\n"), ZF.push(EF)
              }
            }
          } else UF.set(Oy, yF || "\n"), ZF.push(Oy);
          UF.set("/globals.d.ts", FF ? HF.b : uF.e), UF.set("/lib.d.ts", rF.b), ZF.push("/globals.d.ts", "/lib.d.ts");
          const pF = CF.d(UF),
            AF = CF.g(pF, ZF, GF(), VF);
          rL({
            Xr: AF,
            fsMap: UF
          })
        }()
      }), []), (0, ZF.useEffect)((() => {
        var FF, EF;
        if (!NL || !LF) return;
        const {
          Xr: VF,
          fsMap: UF
        } = NL;
        if (function(FF, LF, yF) {
            const EF = new Set;
            for (const [VF, UF] of Object.entries(yF)) {
              const yF = jy(VF);
              EF.add(yF);
              const ZF = UF || "\n";
              LF.get(yF) !== ZF && (LF.set(yF, ZF), ny(FF, yF, ZF))
            }
            for (const VF of [...LF.keys()]) "/globals.d.ts" === VF || "/lib.d.ts" === VF || VF.startsWith("/node_modules/") || VF.startsWith("/plugin-preview/") || EF.has(VF) || (LF.delete(VF), FF.getSourceFile(VF) && FF.deleteFile(VF))
          }(VF, UF, null !== TF && void 0 !== TF ? TF : {
            [MF.f]: yF || "\n"
          }), FL) return void ny(VF, IL, yL || "\n");
        const ZF = null !== (FF = null === (EF = eL.current) || void 0 === EF ? void 0 : EF.state.doc.toString()) && void 0 !== FF ? FF : yF;
        ny(VF, IL, ZF || "\n")
      }), [TF, iF, NL, FL, yL, IL, yF, LF]), (0, ZF.useEffect)((() => {
        if (!NL) return;
        const {
          Xr: FF
        } = NL;
        ny(FF, IL, (FL ? yL : yF) || "\n")
      }), [yF, FL, yL, IL, NL]), (0, ZF.useEffect)((() => () => {
        wL.current && (wL.current(), wL.current = null)
      }), []), (0, ZF.useEffect)((() => (VL(((FF, LF) => {
        if (FL) return !1;
        const yF = eL.current,
          EF = bL.current,
          VF = EF ? (0, wF.B)(EF.docKey) : null;
        if (!yF || !EF || ML.current !== EF.clientID || FF !== VF) return !1;
        const UF = yF.state.doc.toString();
        return UF !== LF && yF.dispatch({
          changes: {
            from: 0,
            to: UF.length,
            insert: LF
          }
        }), !0
      })), () => {
        eL.current = null, ML.current = null, VL(null)
      })), [VL, FL]);
      const DL = LF ? FL ? null : null !== iF && void 0 !== iF ? iF : MF.f : TL.e,
        WL = UL(eL, DL);
      uL(eL, JF), (0, RF.f)("FormatCode", (() => {
        if (!NL || !eL.current || FL) return;
        const {
          Xr: FF,
          fsMap: yF
        } = NL, EF = FF.getSourceFile(IL).getFullText();
        let VF = 0;
        if (LF && TF)
          for (const [LF, pF] of Object.entries(TF)) LF !== (null !== iF && void 0 !== iF ? iF : MF.f) && (VF += pF.length);
        const UF = function(FF, LF, yF, EF, VF) {
          const UF = FF.languageService.getFormattingEditsForDocument(EF, FE);
          if (!UF.length) return gF.d.error("Code is already formatted.");
          UF.sort(((FF, LF) => LF.span.start - FF.span.start));
          let ZF = FF.getSourceFile(EF).getFullText();
          for (const pF of UF) ZF = ZF.slice(0, pF.span.start) + pF.eu + ZF.slice(pF.span.start + pF.span.length);
          return ZF !== (yF ? (0, aF.o)(ZF, VF) : (0, aF.m)(ZF)) ? gF.d.error("Formatting the code will go beyond the character limit.") : gF.d.value(ZF)
        }(FF, 0, LF, IL, VF);
        if (UF.isError()) return void JF({
          message: UF.asError().message,
          type: "warning"
        });
        const ZF = UF.getValue();
        ZF && (eL.current.dispatch({
          changes: {
            from: 0,
            to: EF.length,
            insert: ZF
          },
          selection: {
            anchor: ZF.length
          }
        }), ny(FF, IL, ZF), pF(ZF))
      }));
      const KL = (0, ZF.useMemo)((() => {
        if (!NL) return [];
        const {
          Xr: FF,
          fsMap: yF
        } = NL;
        ! function(FF, LF, yF, EF) {
          if (FF.getSourceFile(yF)) return;
          const VF = EF || "\n";
          LF.set(yF, VF), FF.createFile(yF, VF)
        }(FF, yF, IL, (FL ? gL.current : qL.current) || "\n");
        const ZF = LF && Yy(FL ? null !== LL && void 0 !== LL ? LL : "index.ts" : iF),
          pF = [(0, VF.e)({
            jsx: !1,
            typescript: ZF
          }), UF.f.highest(UF.e.domEventHandlers({
            keydown: FF => (FF.stopPropagation(), !1)
          })), UF.f.lowest(UF.e.domEventHandlers({
            keydown: FF => "Escape" === FF.key && (RL.current(), !0)
          })), (0, EF.d)({
            override: [Dy(FF, IL)],
            addToOptions: [Wy]
          }), XF.m.fromClass(class {
            constructor(FF) {
              this.view = FF, this.timeout = null, this.scheduleParse()
            }
            update(FF) {
              (FF.docChanged || FF.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const FF = this.view.viewport.to;
                (0, mF.nb)(this.view.state, FF) || (0, mF.M)(this.view, FF, hF) || this.scheduleParse()
              }), zF))
            }
          }), ...dF, ...EL, UF.e.lineWrapping, UF.i.define({
            create: iy(FF, lF, IL),
            update(LF, yF) {
              const EF = yF.effects.some((FF => FF.is(LE)));
              return yF.docChanged || yF.selection || EF ? (ny(FF, IL, yF.state.doc.toString()), iy(FF, lF, IL)(yF.state)) : LF
            },
            provide: FF => UF.r.computeN([FF], (LF => LF.field(FF)))
          }), (0, UF.p)(dy(FF, IL)), (0, bF.d)(xy(LF, FF, IL)), UF.j.fromClass(class {
            constructor(FF) {
              this.view = FF, this.searchPanel = null
            }
            update(FF) {
              const LF = FF.view.dom.querySelector(".cm-search");
              if (LF !== this.searchPanel) {
                if (this.searchPanel = LF, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (FF => {
                  "Escape" === FF.key && (0, eF.c)(this.view), FF.stopPropagation()
                }))
              }
            }
          })];
        var uF;
        LF && !FL && kL && pF.push((uF = {
          source: DF.h,
          now: Date.now,
          translate: vL,
          plainWords: QL
        }, [XL.init((() => PL(uF))), nL(uF), cL(uF)])), ZL && !FL && pF.push(yy(LF ? null !== iF && void 0 !== iF ? iF : MF.f : TL.e, pL)), HL && !FL && pF.push(ky(LF ? null !== iF && void 0 !== iF ? iF : MF.f : TL.e, {
          errors: fL,
          logs: tL
        }, HL));
        const HF = bL.current;
        if (HF && !FL) {
          pF.push(... function(FF, LF, yF, EF, VF) {
            let UF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const ZF = (0, wF.B)(yF),
              pF = XF.m.fromClass(class {
                constructor(FF) {
                  this.view = FF, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = nF.j.subscribe("codeCollab", (FF => {
                    FF.docKey === ZF && FF.type === wF.g.Updates && (FF.updates ? this.applyUpdates(FF.updates) : this.pull())
                  })), this.runToken = nF.j.subscribe("codeCollabRun", (FF => {
                    FF.docKey === ZF && (this.queuedRuns.push({
                      runId: FF.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, fF.g)(this.view.state).length > 0) return;
                  const FF = Date.now() - DF.e / 2;
                  for (const {
                      runId: LF,
                      queuedAt: yF
                    }
                    of this.queuedRuns) yF >= FF && kF.gameBridge.send("sendCodeCollab", {
                    sL: wF.e.Run,
                    lL: ZF,
                    OL: LF
                  });
                  this.queuedRuns = []
                }
                applyUpdates(FF) {
                  const LF = JSON.parse(FF).map((FF => ({
                    clientID: FF.clientID,
                    changes: tF.ChangeSet.fromJSON(FF.changes)
                  })));
                  LF.length > 0 && (this.view.dispatch((0, fF.e)(this.view.state, LF)), VF && VF(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(FF) {
                  UF && (FF.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const FF = (0, fF.g)(this.view.state);
                  if (this.pushing || !FF.length) return;
                  const LF = Date.now() - this.lastPushTime;
                  if (LF < cF) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), cF - LF)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), WF);
                  const yF = (0, fF.c)(this.view.state),
                    VF = FF.map((FF => ({
                      clientID: FF.clientID,
                      changes: FF.changes.toJSON()
                    }))),
                    UF = JSON.stringify(VF);
                  UF.length <= wF.j ? kF.gameBridge.send("sendCodeCollab", {
                    sL: wF.e.Push,
                    lL: ZF,
                    OL: yF,
                    xL: UF
                  }) : (0, IF.postJsonWithMetricsCookiesAndJsonResponse)(`${EF.gsUrl}/code/collab-push`, PF.j["collab-push"].toBuffer({
                    gameNameWithVariation: EF.gameNameWithVariation,
                    lobbyName: EF.lobbyName,
                    docKey: ZF,
                    version: yF,
                    updates: UF
                  }), {
                    retries: 0
                  }).catch((FF => {
                    console.error("[CodeCollab] HTTP push failed", FF)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const FF = (0, fF.c)(this.view.state);
                  (0, IF.postJsonWithMetricsCookiesAndJsonResponse)(`${EF.gsUrl}/code/collab-pull`, PF.j["collab-pull"].toBuffer({
                    gameNameWithVariation: EF.gameNameWithVariation,
                    lobbyName: EF.lobbyName,
                    docKey: ZF,
                    fromVersion: FF
                  }), {
                    retries: 1
                  }).then((FF => {
                    this.destroyed || (FF.fullDoc ? nF.j.Hr("codeCollabRejoin", {
                      docKey: ZF,
                      doc: FF.fullDoc,
                      version: FF.version
                    }) : this.applyUpdates(FF.updates))
                  })).catch((FF => {
                    console.error("[CodeCollab] Pull failed", FF)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const FF = Date.now();
                  if (FF - this.lastCursorSent < KF) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), KF)));
                  this.lastCursorSent = FF;
                  const LF = this.view.state.selection.main;
                  kF.gameBridge.send("sendCodeCollab", {
                    sL: wF.e.Cursor,
                    lL: ZF,
                    Fy: LF.anchor,
                    Ly: LF.head
                  })
                }
                destroy() {
                  this.destroyed = !0, nF.j.unsubscribe(this.subToken), nF.j.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, fF.b)({
              startVersion: FF,
              clientID: LF
            }), pF]
          }(AL, CL, HF.docKey, HF.httpConfig, (FF => {
            var LF;
            null === (LF = GL.current) || void 0 === LF || LF.call(GL, FF)
          }), AF));
          const FF = function(FF, LF) {
            const yF = (0, wF.B)(FF);
            return {
              extensions: [jF],
              connect(FF) {
                if (LF) {
                  const yF = LF.map((FF => oF.of({
                    playerId: FF.playerId,
                    playerName: FF.playerName,
                    colour: FF.colour,
                    anchor: FF.anchor,
                    head: FF.head,
                    lastMoved: Date.now()
                  })));
                  yF.length > 0 && FF.dispatch({
                    effects: yF
                  })
                }
                const EF = nF.j.subscribe("codeCollab", (LF => {
                    if (LF.docKey === yF)
                      if (LF.type === wF.g.RemoteCursor) FF.dispatch({
                        effects: oF.of({
                          playerId: LF.playerId,
                          playerName: LF.playerName,
                          colour: LF.colour,
                          anchor: LF.anchor,
                          head: LF.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (LF.type === wF.g.Presence) {
                      const yF = JSON.parse(LF.peers),
                        EF = new Set(yF.map((FF => FF.playerId))),
                        VF = FF.state.field(jF),
                        UF = [];
                      for (const [FF] of VF.cursors) EF.has(FF) || UF.push(sF.of(FF));
                      UF.length > 0 && FF.dispatch({
                        effects: UF
                      })
                    }
                  })),
                  VF = setInterval((() => {
                    FF.dom.isConnected ? FF.dispatch({
                      effects: SF.of(Date.now())
                    }) : clearInterval(VF)
                  }), BF);
                return () => {
                  nF.j.unsubscribe(EF), clearInterval(VF)
                }
              }
            }
          }(HF.docKey, HF.existingCursors);
          pF.push(...FF.extensions), aL.current = FF.connect
        } else aL.current = null;
        return pF
      }), [LF, NL, lF, AL, CL, IL, iF, FL, LL, AF, ZL, pL, fL, tL, kL, HL]);
      if (!NL || !YF && !FL) return (0, cy.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, cy.jsx)(vF.c, {})
      });
      const mL = FL ? `plugin-${FL}-${null!==LL&&void 0!==LL?LL:"index.ts"}` : YF ? `collab-${YF.clientID}` : `local-${LF}`;
      return (0, cy.jsx)(UF.l, {
        value: FL ? null !== yL && void 0 !== yL ? yL : "" : yF,
        onChange: pF,
        extensions: KL,
        className: "CodeEditorContent",
        theme: OF ? xL : "dark",
        editable: AF && !FL,
        basicSetup: yE,
        onCreateEditor: FF => {
          var LF;
          eL.current = FF, ML.current = null !== (LF = null === YF || void 0 === YF ? void 0 : YF.clientID) && void 0 !== LF ? LF : null, WL(FF), wL.current && wL.current(), aL.current && (wL.current = aL.current(FF))
        }
      }, mL)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);