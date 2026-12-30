export const id = 362;
export const ids = [362];
export const modules = {
  55265: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => Xp
    });
    var pK = iK(55273),
      aK = iK(55327),
      AK = iK(55334),
      XK = iK(59),
      VK = iK(78),
      rK = iK(55354),
      QK = iK(55362),
      WK = iK(8609),
      UK = iK(55365),
      vK = iK(2713),
      sK = iK(55374),
      jK = iK(55390),
      tK = iK.n(jK),
      RK = iK(55338),
      cK = iK(55347),
      PK = iK(1988),
      uK = iK(42959),
      YK = iK(722),
      qK = iK(4988),
      gK = iK(42153),
      IK = iK(1966),
      LK = iK(430),
      HK = iK(1536),
      hK = iK(55444),
      NK = iK(55280),
      bK = iK(55282),
      CK = iK(2742),
      DK = iK(4211),
      JK = iK(29),
      MK = iK(1403),
      OK = iK(43045);
    const dK = 1e4,
      fK = 250,
      eK = 250;
    var oK = iK(55303);
    const FK = 50,
      ZK = 100;
    const xK = 2e3,
      yK = NK.E.define(),
      zK = NK.E.define(),
      SK = NK.E.define();
    class mK extends bK.m {
      constructor(KK, wK, iK) {
        super(), this.colour = KK, this.playerName = wK, this.showName = iK
      }
      toDOM() {
        const KK = document.createElement("span");
        KK.className = "cm-remote-cursor-wrapper", KK.style.borderLeftColor = this.colour;
        const wK = document.createElement("span");
        if (wK.className = "cm-remote-cursor", wK.style.borderLeftColor = this.colour, KK.appendChild(wK), this.showName) {
          const wK = document.createElement("span");
          wK.className = "cm-remote-cursor-name", wK.style.backgroundColor = this.colour, wK.textContent = this.playerName, KK.appendChild(wK)
        }
        return KK
      }
      eq(KK) {
        return this.colour === KK.colour && this.playerName === KK.playerName && this.showName === KK.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function TK(KK, wK) {
      const iK = [],
        pK = [];
      for (const [, XK] of KK) {
        const KK = wK - XK.lastMoved < xK;
        if (iK.push({
            pos: XK.head,
            decoration: bK.b.widget({
              widget: new mK(XK.colour, XK.playerName, KK),
              side: 1
            })
          }), XK.anchor !== XK.head) {
          const KK = Math.min(XK.anchor, XK.head),
            wK = Math.max(XK.anchor, XK.head);
          pK.push({
            from: KK,
            to: wK,
            decoration: bK.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${XK.colour}33`
              }
            })
          })
        }
      }
      const aK = new NK.x,
        AK = [];
      for (const XK of iK) AK.push({
        bias: 1,
        deco: XK.decoration,
        from: XK.pos,
        to: XK.pos
      });
      for (const XK of pK) AK.push({
        bias: 0,
        deco: XK.decoration,
        from: XK.from,
        to: XK.to
      });
      AK.sort(((KK, wK) => KK.from - wK.from || KK.deco.startSide - wK.deco.startSide || KK.bias - wK.bias));
      for (const XK of AK) aK.add(XK.from, XK.to, XK.deco);
      return aK.finish()
    }
    const GK = NK.H.define({
      create: () => ({
        cursors: new Map,
        Yw: bK.b.none
      }),
      update(KK, wK) {
        let iK = KK.cursors,
          pK = !1;
        if (wK.docChanged) {
          const KK = new Map;
          for (const [pK, aK] of iK) KK.set(pK, {
            ...aK,
            anchor: wK.changes.mapPos(aK.anchor, 1),
            head: wK.changes.mapPos(aK.head, 1)
          });
          iK = KK, pK = !0
        }
        for (const aK of wK.effects)
          if (aK.is(yK)) {
            if (!Number.isInteger(aK.value.anchor) || !Number.isInteger(aK.value.head)) {
              console.warn(`Code Editor: ignored player ${aK.value.playerId}'s cursor at ${aK.value.anchor}-${aK.value.head}`);
              continue
            }
            const AK = wK.state.doc.length,
              XK = {
                ...aK.value,
                anchor: Math.min(aK.value.anchor, AK),
                head: Math.min(aK.value.head, AK)
              };
            iK === KK.cursors && (iK = new Map(iK)), iK.set(XK.playerId, XK), pK = !0
          } else aK.is(zK) ? iK.has(aK.value) && (iK === KK.cursors && (iK = new Map(iK)), iK.delete(aK.value), pK = !0) : aK.is(SK) && (pK = !0);
        return pK ? {
          cursors: iK,
          Yw: TK(iK, Date.now())
        } : KK
      },
      provide: KK => bK.h.Yw.from(KK, (KK => KK.Yw))
    });
    const EK = NK.E.define(),
      kK = bK.b.mark({
        class: "CodeInsertFlash"
      }),
      lK = NK.H.define({
        create: () => bK.b.none,
        update(KK, wK) {
          let iK = KK.map(wK.changes);
          for (const pK of wK.effects) pK.is(EK) && (iK = pK.value ? bK.b.set(kK.range(pK.value.from, pK.value.to)) : bK.b.none);
          return iK
        },
        provide: KK => bK.h.Yw.from(KK)
      }),
      nK = NK.H.define({
        create: () => !1,
        update: (KK, wK) => KK || void 0 !== wK.annotation(NK.K.userEvent) && !wK.annotation(NK.K.remote)
      }),
      BK = [lK, nK];

    function Kw(KK) {
      return KK.field(nK)
    }
    const ww = NK.E.define(),
      iw = ["CodeLineFlash", "CodeLineFlashAgain"].map((KK => bK.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${KK} 1500ms ease-out`
        }
      }))),
      pw = [NK.H.define({
        create: () => bK.b.none,
        update(KK, wK) {
          let iK = KK.map(wK.changes);
          for (const pK of wK.effects)
            if (pK.is(ww)) {
              const KK = iw[iK.iter().value === iw[0] ? 1 : 0];
              iK = null === pK.value ? bK.b.none : bK.b.set(KK.range(pK.value))
            } return iK
        },
        provide: KK => bK.h.Yw.from(KK)
      }), bK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.timer = void 0
        }
        update(KK) {
          KK.transactions.some((KK => KK.effects.some((KK => KK.is(ww) && null !== KK.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: ww.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      aw = 3e4;

    function Aw(KK, wK) {
      const iK = (0, XK.useRef)(null);
      (0, XK.useEffect)((() => {
        var KK;
        (null === (KK = iK.current) || void 0 === KK ? void 0 : KK.path) !== wK && (iK.current = null)
      }), [wK]);
      const pK = KK => {
        var pK;
        const aK = iK.current;
        if (null === KK || void 0 === KK || !KK.dom.isConnected || !aK || aK.path !== wK) return;
        iK.current = null;
        const {
          fU: XK
        } = aK;
        if (XK && null !== XK.text && performance.now() - XK.at < aw) {
          const wK = function(KK, wK) {
            if (KK === wK) return null;
            const iK = Math.min(KK.length, wK.length);
            let pK = 0;
            for (; pK < iK && KK[pK] === wK[pK];) pK++;
            let aK = 0;
            for (; aK < iK - pK && KK[KK.length - 1 - aK] === wK[wK.length - 1 - aK];) aK++;
            return {
              from: pK,
              to: KK.length - aK,
              insert: wK.slice(pK, wK.length - aK)
            }
          }(KK.state.doc.toString(), XK.text);
          null !== wK && KK.dispatch({
            changes: wK,
            userEvent: XK.placed ? "input" : void 0
          })
        }
        const {
          doc: VK
        } = KK.state, rK = VK.line(Math.min(Math.max(aK.line, 1), VK.lines)), QK = rK.from + Math.min(null !== (pK = aK.column) && void 0 !== pK ? pK : 0, rK.length), WK = [AK.b.scrollIntoView(QK, {
          y: "center"
        }), ...XK ? [] : [ww.of(rK.from)]];
        KK.dispatch({
          selection: {
            anchor: QK
          },
          effects: WK,
          userEvent: null !== XK && void 0 !== XK && XK.placed ? "select" : void 0
        }), !1 !== (null === XK || void 0 === XK ? void 0 : XK.focused) && KK.focus()
      };
      return (0, IK.f)("CodeEditorGoToLine", (wK => {
        iK.current = wK, pK(KK.current)
      })), (0, IK.f)("CodeEditorKeepEdits", (() => {
        const pK = KK.current;
        if (null === pK || !pK.dom.isConnected || null === wK) return;
        const {
          doc: aK,
          selection: AK
        } = pK.state, {
          head: XK
        } = AK.main, VK = aK.lineAt(XK), rK = {
          text: (0, hK.i)(pK.state).length > 0 ? aK.toString() : null,
          at: performance.now(),
          focused: pK.hasFocus,
          placed: Kw(pK.state)
        };
        iK.current = {
          path: wK,
          line: VK.number,
          column: XK - VK.from,
          fU: rK
        }
      })), KK => {
        var aK;
        const AK = iK.current;
        !1 === (null === AK || void 0 === AK || null === (aK = AK.fU) || void 0 === aK ? void 0 : aK.focused) && AK.path === wK || KK.focus(), pK(KK)
      }
    }
    var Xw = iK(6135),
      Vw = iK(1496);

    function rw(KK, wK) {
      const {
        t: iK
      } = (0, Vw.C)();
      (0, IK.f)("CodeEditorInsertText", (pK => {
        let {
          text: aK,
          focus: AK
        } = pK;
        const XK = KK.current,
          VK = null !== XK && void 0 !== XK && XK.dom.isConnected ? function(KK, wK) {
            if (!Kw(KK)) return null;
            const {
              from: iK,
              to: pK
            } = KK.selection.main, aK = iK + wK.length;
            return {
              changes: {
                from: iK,
                to: pK,
                insert: wK
              },
              selection: {
                anchor: aK
              },
              effects: [bK.h.scrollIntoView(aK, {
                y: "center"
              }), EK.of({
                from: iK,
                to: aK
              })],
              userEvent: "input"
            }
          }(XK.state, aK) : null;
        null !== XK && null !== VK ? (XK.dispatch(VK), AK && XK.focus(), setTimeout((() => {
          XK.dom.isConnected && XK.dispatch({
            effects: EK.of(null)
          })
        }), 1500)) : (0, Xw.h)(aK).then((() => {
          wK({
            message: iK("codeEditorWorld:pickCopied", {
              coords: aK
            }),
            type: "success"
          })
        }), (KK => {
          console.error("Pick could not copy the coordinates", KK), wK({
            message: iK("codeEditorWorld:pickPlaceCursor", {
              coords: aK
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Qw = iK(43042);

    function Ww(KK, wK) {
      var iK;
      if ("ExportDeclaration" === KK.name) {
        var pK;
        const iK = null !== (pK = KK.getChild("FunctionDeclaration")) && void 0 !== pK ? pK : KK.getChild("VariableDeclaration");
        return iK ? Ww(iK, wK) : []
      }
      if ("FunctionDeclaration" === KK.name || "VariableDeclaration" === KK.name) return KK.getChildren("VariableDefinition");
      const aK = "ExpressionStatement" === KK.name ? null === (iK = KK.getChild("AssignmentExpression")) || void 0 === iK ? void 0 : iK.firstChild : null;
      return "VariableName" === (null === aK || void 0 === aK ? void 0 : aK.name) ? [aK] : "MemberExpression" === (null === aK || void 0 === aK ? void 0 : aK.name) && "globalThis." === wK(aK.from, aK.from + 11) && aK.lastChild ? [aK.lastChild] : []
    }
    var Uw = iK(42943);
    const vw = 3e3;

    function sw(KK) {
      return KK >= 10 ? 5 * Math.round(KK / 5) : Math.max(1, Math.round(KK))
    }

    function jw(KK) {
      return KK < 10 ? Math.round(10 * KK) / 10 : KK < 1e3 ? Math.round(KK) : 100 * Math.round(KK / 100)
    }

    function tw(KK) {
      const wK = Math.floor(KK / 1e3);
      return wK < 60 ? {
        unit: "s",
        count: wK
      } : {
        unit: "min",
        count: Math.floor(wK / 60)
      }
    }
    var Rw = iK(10354),
      Pw = iK(1538);

    function uw(KK, wK) {
      return (0, Vw.z)(Pw.g.get().getCurrentLanguageCode(), KK, wK)
    }

    function Yw() {
      return Pw.g.get().getCurrentLanguageCode() === Pw.c.ENGLISH ? Rw.p : new Map
    }

    function qw(KK, wK) {
      let {
        agoMs: iK
      } = KK;
      if (null === iK || iK < 1e3) return wK("codeEditorWhatRan:justNow");
      const {
        unit: pK,
        count: aK
      } = tw(iK);
      return wK("s" === pK ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(aK)
      })
    }

    function gw(KK, wK) {
      let {
        errors: iK
      } = KK;
      return 1 === iK ? wK("codeEditorConsole:activityErrorsOne") : wK("codeEditorConsole:activityErrors", {
        count: String(iK)
      })
    }

    function Iw(KK, wK) {
      let {
        ms: iK
      } = KK;
      const pK = jw(iK);
      return pK < 1e3 ? wK("codeEditorWhatRan:msTotal", {
        ms: String(pK)
      }) : wK("codeEditorWhatRan:secondsTotal", {
        seconds: (pK / 1e3).toFixed(1)
      })
    }

    function Lw(KK, wK) {
      let iK;
      return "waiting" === KK.state ? wK("codeEditorWhatRan:notYet") : (iK = "running" === KK.state ? wK("codeEditorWhatRan:running", {
        count: String(sw(KK.perSecond))
      }) : 1 === KK.runs ? wK("codeEditorWhatRan:ranOnce", {
        ago: qw(KK, wK)
      }) : wK("codeEditorWhatRan:ranTimes", {
        count: String(KK.runs),
        ago: qw(KK, wK)
      }), iK = wK("codeEditorWhatRan:withTotal", {
        label: iK,
        total: Iw(KK, wK)
      }), KK.errors > 0 ? wK("codeEditorWhatRan:withErrors", {
        label: iK,
        errors: gw(KK, wK)
      }) : iK)
    }

    function Hw(KK, wK, iK) {
      const pK = iK.get(KK);
      return void 0 === pK ? wK("codeEditorWhatRan:waitsForUnknown") : wK("codeEditorWhatRan:waitsFor", {
        when: pK
      })
    }
    const hw = 1e3,
      Nw = 3e3,
      bw = NK.E.define(),
      Cw = NK.H.define({
        create: () => null,
        update(KK, wK) {
          for (const iK of wK.effects) iK.is(bw) && (KK = iK.value);
          return KK
        }
      });

    function Dw(KK) {
      var wK;
      return JSON.stringify(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.map((KK => {
        let {
          callback: wK,
          state: iK,
          runs: pK,
          errors: aK,
          ms: AK,
          fresh: XK,
          perSecond: VK,
          agoMs: rK
        } = KK;
        return [wK, iK, pK, aK, jw(AK), XK, sw(VK), null === rK ? null : tw(rK)]
      }))) && void 0 !== wK ? wK : null)
    }

    function Jw(KK) {
      var wK;
      let {
        source: iK,
        now: pK
      } = KK;
      const {
        activity: aK,
        runs: AK
      } = iK.getState();
      return null === aK || "notStarted" === (null === (wK = (0, Qw.h)(AK)) || void 0 === wK ? void 0 : wK.verdict) ? null : function(KK, wK) {
        const iK = Math.max(1, KK.windowMs / 1e3);
        return KK.callbacks.filter((KK => {
          let {
            callback: wK
          } = KK;
          return wK !== Uw.g
        })).map((KK => {
          let {
            callback: pK,
            runs: aK,
            recentRuns: AK,
            errors: XK,
            ms: VK,
            lastRanAt: rK
          } = KK;
          const QK = null === rK ? null : Math.max(0, wK - rK),
            WK = AK / iK;
          let UK = "waiting";
          return null !== QK && (UK = WK > 1 ? "running" : "ran"), {
            callback: pK,
            state: UK,
            runs: aK,
            errors: XK,
            ms: VK,
            fresh: null !== QK && QK <= vw,
            perSecond: WK,
            agoMs: QK
          }
        }))
      }(aK, pK())
    }

    function Mw(KK) {
      return bK.k.fromClass(class {
        constructor(wK) {
          this.view = wK, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Dw(wK.state.field(Cw)), this.unsubscribe = KK.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), hw)
        }
        refresh() {
          let wK = Jw(KK);
          const iK = this.view.state.field(Cw);
          null === wK && null !== iK ? (this.clearedAt ??= KK.now(), KK.now() - this.clearedAt < Nw && (wK = iK)) : this.clearedAt = null;
          const pK = Dw(wK);
          pK !== this.shown && (this.shown = pK, this.view.dispatch({
            effects: bw.of(wK)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class Ow extends bK.m {
      constructor(KK, wK) {
        super(), this.text = KK, this.className = wK
      }
      eq(KK) {
        return KK.text === this.text && KK.className === this.className
      }
      toDOM() {
        const KK = document.createElement("span");
        return KK.className = this.className, KK.textContent = this.text, KK
      }
    }
    class dw extends bK.m {
      constructor(KK, wK) {
        super(), this.title = KK, this.text = wK
      }
      eq(KK) {
        return KK.title === this.title && KK.text === this.text
      }
      toDOM() {
        const KK = document.createElement("div");
        KK.className = "WhatRanWaitingBox";
        const wK = document.createElement("strong");
        return wK.textContent = this.title, KK.append(wK, ` ${this.text}`), KK
      }
    }

    function fw(KK) {
      let {
        state: wK,
        fresh: iK,
        errors: pK
      } = KK;
      return `WhatRan-${wK}${iK?" WhatRanFresh":""}${pK>0?" WhatRanErrors":""}`
    }

    function ew(KK, wK) {
      let {
        translate: iK,
        plainWords: pK
      } = wK;
      const aK = KK.field(Cw);
      if (null === aK) return bK.b.none;
      const AK = new Map(aK.map((KK => [KK.callback, KK]))),
        XK = (wK, iK) => KK.sliceDoc(wK, iK),
        VK = pK(),
        rK = [];
      for (const {
          callback: QK,
          from: WK,
          to: UK
        }
        of
        function(KK, wK, iK) {
          const pK = new Map;
          for (let aK = KK.topNode.firstChild; null !== aK; aK = aK.nextSibling)
            for (const KK of Ww(aK, wK)) {
              const AK = wK(KK.from, KK.to);
              iK.has(AK) && (pK.delete(AK), pK.set(AK, {
                callback: AK,
                from: aK.from,
                to: aK.to
              }))
            }
          return [...pK.values()]
        }((0, oK.db)(KK), XK, new Set(AK.keys()))) {
        const wK = AK.get(QK),
          pK = fw(wK),
          aK = bK.b.line({
            class: `WhatRanLine ${pK}`
          }),
          XK = KK.doc.lineAt(WK),
          vK = KK.doc.lineAt(UK);
        for (let iK = XK.number; iK <= vK.number; iK++) rK.push(aK.range(KK.doc.line(iK).from));
        const sK = new Ow(Lw(wK, iK), `WhatRanLabel ${pK}`);
        if (rK.push(bK.b.widget({
            widget: sK,
            side: 1
          }).range(XK.to)), "waiting" === wK.state) {
          const KK = new dw(iK("codeEditorWhatRan:waitingTitle"), Hw(QK, iK, VK));
          rK.push(bK.b.widget({
            widget: KK,
            block: !0,
            side: 2
          }).range(XK.to))
        }
      }
      return bK.b.set(rK, !0)
    }

    function ow(KK) {
      return NK.H.define({
        create: wK => ew(wK, KK),
        update: (wK, iK) => iK.state.field(Cw) !== iK.startState.field(Cw, !1) || iK.docChanged || (0, oK.db)(iK.state) !== (0, oK.db)(iK.startState) ? ew(iK.state, KK) : wK,
        provide: KK => bK.h.Yw.from(KK)
      })
    }
    var Fw = iK(55319);
    const Zw = "#e45649",
      xw = "#383a42",
      yw = "#696c77",
      zw = "#986801",
      Sw = "#e5e5e6",
      mw = "#fafafa",
      Tw = "#eaeaeb",
      Gw = "#526fff",
      Ew = bK.h.theme({
        "&": {
          color: xw,
          backgroundColor: mw
        },
        ".cm-content": {
          caretColor: Gw
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Gw
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: xw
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
          backgroundColor: mw,
          color: yw,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Sw
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Tw
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Tw,
          borderBottomColor: Tw
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Sw,
            color: xw
          }
        }
      }, {
        dark: !1
      }),
      kw = oK.d.define([{
        tag: Fw.l.keyword,
        color: "#a626a4"
      }, {
        tag: [Fw.l.name, Fw.l.deleted, Fw.l.character, Fw.l.propertyName, Fw.l.macroName],
        color: Zw
      }, {
        tag: [Fw.l.function(Fw.l.variableName), Fw.l.labelName],
        color: "#4078f2"
      }, {
        tag: [Fw.l.color, Fw.l.constant(Fw.l.name), Fw.l.standard(Fw.l.name)],
        color: zw
      }, {
        tag: [Fw.l.definition(Fw.l.name), Fw.l.separator],
        color: xw
      }, {
        tag: [Fw.l.typeName, Fw.l.className, Fw.l.number, Fw.l.changed, Fw.l.annotation, Fw.l.modifier, Fw.l.self, Fw.l.namespace],
        color: "#c18401"
      }, {
        tag: [Fw.l.operator, Fw.l.operatorKeyword, Fw.l.url, Fw.l.escape, Fw.l.regexp, Fw.l.link, Fw.l.special(Fw.l.string)],
        color: "#0184bc"
      }, {
        tag: [Fw.l.meta, Fw.l.comment],
        color: yw
      }, {
        tag: Fw.l.strong,
        fontWeight: "bold"
      }, {
        tag: Fw.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Fw.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Fw.l.link,
        color: yw,
        textDecoration: "underline"
      }, {
        tag: Fw.l.heading,
        fontWeight: "bold",
        color: Zw
      }, {
        tag: [Fw.l.atom, Fw.l.bool, Fw.l.special(Fw.l.variableName)],
        color: zw
      }, {
        tag: [Fw.l.processingInstruction, Fw.l.string, Fw.l.inserted],
        color: "#50a14f"
      }, {
        tag: Fw.l.invalid,
        color: "#000000"
      }]),
      lw = [Ew, (0, oK.$)(kw)];
    var nw = iK(43062),
      Bw = iK(55450);
    const Ki = AK.d.define(),
      wi = AK.e.define({
        create: () => !1,
        update(KK, wK) {
          for (const iK of wK.effects) iK.is(Ki) && (KK = iK.value);
          return KK
        }
      }),
      ii = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ai(KK, wK) {
      return [wi, AK.f.fromClass(class {
        constructor(KK) {
          this.view = KK, this.onDown = KK => {
            const wK = KK.target instanceof Element && null !== KK.target.closest(".cm-tooltip");
            0 !== KK.button || wK || this.view.state.field(wi) || this.view.dispatch({
              effects: Ki.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(wi) && this.view.dispatch({
              effects: Ki.of(!1)
            })
          }, KK.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), AK.o.compute(["selection", wi], (iK => function(KK, wK, iK) {
        const pK = KK.selection.main;
        return pK.empty || KK.field(wi) || KK.sliceDoc(pK.from, pK.to).trim().length < 2 ? null : {
          pos: pK.from,
          above: !0,
          create: KK => {
            const pK = document.createElement("div");
            pK.className = "CodeSelectionActions", pK.setAttribute("role", "toolbar"), pK.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: aK,
                label: AK
              }
              of ii) {
              if (!iK && "explain" !== aK) continue;
              const XK = document.createElement("button");
              XK.type = "button", XK.textContent = AK, "change" !== aK && (XK.title = Bw.b, XK.dataset.asksAi = "true"), XK.addEventListener("mousedown", (KK => {
                KK.preventDefault()
              })), XK.addEventListener("click", (() => {
                const iK = KK.state.selection.main;
                if (iK.empty) return;
                const pK = {
                  action: aK,
                  path: wK,
                  fromLine: KK.state.doc.lineAt(iK.from).number,
                  toLine: KK.state.doc.lineAt(iK.to > iK.from && KK.state.doc.lineAt(iK.to).from === iK.to ? iK.to - 1 : iK.to).number,
                  text: KK.state.sliceDoc(iK.from, iK.to)
                };
                JK.m.OU("WorldCodeAiSelection", pK), KK.dispatch({
                  selection: {
                    anchor: iK.to
                  }
                })
              })), pK.appendChild(XK)
            }
            return {
              dom: pK
            }
          }
        }
      }(iK, KK, wK)))]
    }
    var Ai = iK(43036);
    const Xi = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Vi = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function ri(KK, wK) {
      const iK = KK[wK];
      let pK = "",
        aK = !1,
        AK = wK + 1;
      for (; AK < KK.length && KK[AK] !== iK && ("`" === iK || "\n" !== KK[AK]);)
        if ("\\" !== KK[AK]) "`" === iK && "$" === KK[AK] && "{" === KK[AK + 1] && (aK = !0), aK || (pK += KK[AK]), AK++;
        else {
          var XK;
          const wK = null !== (XK = KK[AK + 1]) && void 0 !== XK ? XK : "";
          var VK;
          aK || (pK += null !== (VK = Vi[wK]) && void 0 !== VK ? VK : wK), AK += 2
        } return {
        end: AK + 1,
        text: pK,
        dynamic: aK
      }
    }

    function Qi(KK) {
      const wK = [],
        iK = new Map,
        pK = [];
      let aK = 1,
        AK = 0;
      for (; AK < KK.length;) {
        const VK = KK[AK];
        if ("\n" === VK) aK++, AK++;
        else if ("/" === VK && "/" === KK[AK + 1]) AK = KK.indexOf("\n", AK), AK = -1 === AK ? KK.length : AK;
        else if ("/" === VK && "*" === KK[AK + 1]) {
          const wK = KK.indexOf("*/", AK + 2),
            iK = -1 === wK ? KK.length : wK + 2;
          aK += KK.slice(AK, iK).split("\n").length - 1, AK = iK
        } else if ("'" === VK || '"' === VK || "`" === VK) {
          const {
            end: wK
          } = ri(KK, AK);
          aK += KK.slice(AK, wK).split("\n").length - 1, AK = wK
        } else if ("{" === VK) pK.push(AK++);
        else if ("}" === VK) {
          const KK = pK.pop();
          void 0 !== KK && iK.set(KK, AK), AK++
        } else {
          var XK;
          Xi.lastIndex = AK;
          if (!(/[\w$.]/.test(null !== (XK = KK[AK - 1]) && void 0 !== XK ? XK : "") ? null : Xi.exec(KK))) {
            AK++;
            continue
          }
          const iK = Xi.lastIndex,
            pK = KK[iK],
            VK = "'" === pK || '"' === pK || "`" === pK ? ri(KK, iK).text : "";
          wK.push({
            pos: AK,
            line: aK,
            literal: "" === VK ? null : VK
          }), AK = iK
        }
      }
      return {
        code: KK,
        logCalls: wK,
        closingBrace: iK
      }
    }

    function Wi(KK, wK) {
      const iK = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${pK=wK,pK.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var pK;
      const aK = [...KK.matchAll(iK)];
      if (1 !== aK.length) return;
      const {
        index: AK
      } = aK[0];
      return {
        line: KK.slice(0, AK).split("\n").length,
        index: AK,
        end: AK + aK[0][0].length
      }
    }

    function Ui(KK, wK) {
      var iK;
      return null === (iK = Wi(KK, wK)) || void 0 === iK ? void 0 : iK.line
    }

    function vi(KK, wK) {
      const iK = Wi(KK.code, wK);
      if (!iK) return;
      const pK = KK.code.indexOf("\n", KK.code.indexOf("\n", iK.end) + 1),
        aK = -1 === pK ? KK.code.length : pK;
      for (const [AK, XK] of KK.closingBrace)
        if (AK >= iK.end && AK < aK) return {
          from: AK,
          to: XK
        }
    }

    function si(KK, wK, iK, pK) {
      const aK = new Map;
      for (const XK of new Set([...pK, iK])) {
        const wK = vi(KK, XK);
        wK && aK.set(XK, wK)
      }
      if (iK !== Uw.g && !aK.has(iK)) return;
      const AK = KK.logCalls.filter((KK => {
        if (null !== KK.literal && !wK.startsWith(`"${KK.literal}`)) return !1;
        for (const [wK, pK] of aK)
          if (wK !== iK && KK.pos > pK.from && KK.pos < pK.to) return !1;
        return !0
      }));
      return 1 === AK.length ? AK[0].line : void 0
    }

    function ji(KK) {
      var wK;
      const iK = KK.runs.at(-1);
      return "pending" === (null === iK || void 0 === iK ? void 0 : iK.verdict) ? null : null !== (wK = null === iK || void 0 === iK ? void 0 : iK.id) && void 0 !== wK ? wK : 0
    }

    function ti(KK, wK) {
      return "notStarted" === KK.kind || "notStarted" !== (null === wK || void 0 === wK ? void 0 : wK.verdict) && ("error" === KK.kind || "log" === KK.kind)
    }

    function Ri(KK, wK, iK) {
      const pK = (0, Uw.o)(KK.kind);
      return {
        line: wK,
        kind: pK ? "error" : "log",
        anchor: iK,
        ...void 0 !== KK.callback ? {
          callback: KK.callback
        } : {},
        text: pK ? (0, Ai.e)(KK.text).text : KK.text,
        raw: KK.text,
        count: KK.count,
        lastAt: KK.lastAt,
        emptyValue: pK && /\b(?:undefined|null)\b/.test(KK.text),
        entryIds: [KK.id]
      }
    }

    function ci(KK) {
      return ("error" === KK.kind ? 2 : 0) + ("line" === KK.anchor ? 1 : 0)
    }

    function Pi(KK, wK, iK, pK) {
      var aK;
      const AK = KK.runs.at(-1),
        XK = null !== (aK = null === AK || void 0 === AK ? void 0 : AK.callbacks) && void 0 !== aK ? aK : [],
        VK = new Map,
        rK = KK => {
          const wK = VK.get(KK.line);
          VK.set(KK.line, wK ? function(KK, wK) {
            const [iK, pK] = ci(wK) > ci(KK) || ci(wK) === ci(KK) && wK.lastAt >= KK.lastAt ? [wK, KK] : [KK, wK];
            return {
              ...iK,
              count: iK.kind === pK.kind ? iK.count + pK.count : iK.count,
              lastAt: Math.max(iK.lastAt, pK.lastAt),
              entryIds: [...iK.entryIds, ...pK.entryIds]
            }
          }(wK, KK) : KK)
        };
      let QK;
      for (const WK of function(KK) {
          const wK = ji(KK);
          return KK.entries.filter((KK => KK.runId === wK))
        }(KK)) {
        if (!ti(WK, AK) || !((0, Uw.o)(WK.kind) ? pK.errors : pK.logs)) continue;
        if (WK.location) {
          WK.location.path === wK && rK(Ri(WK, WK.location.line, "line"));
          continue
        }
        const KK = WK.codeBlock && wK === nw.e ? Uw.g : WK.callback;
        if (void 0 === KK) continue;
        if ("log" === WK.kind) {
          QK ??= Qi(iK);
          const wK = si(QK, WK.text, KK, XK);
          void 0 !== wK && rK(Ri(WK, wK, "line"));
          continue
        }
        const aK = KK === Uw.g ? void 0 : Ui(iK, KK);
        void 0 !== aK && rK(Ri(WK, aK, "callback"))
      }
      return [...VK.values()].sort(((KK, wK) => KK.line - wK.line))
    }

    function ui(KK, wK) {
      return (0, Vw.z)(Pw.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${KK}`, wK)
    }

    function Yi(KK, wK, iK) {
      const pK = document.createElement(KK);
      return pK.className = wK, iK.appendChild(pK), pK
    }
    class qi {
      constructor(KK) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const wK = Yi("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = Yi("strong", "cm-codeNotePopoverTitle", wK);
        const iK = Yi("button", "cm-codeNotePopoverClose", wK);
        iK.type = "button", iK.textContent = "\xd7", iK.setAttribute("aria-label", ui("close")), iK.addEventListener("mousedown", (KK => {
          KK.preventDefault()
        })), iK.addEventListener("click", KK), this.value = Yi("pre", "cm-codeNotePopoverValue", this.dom), this.count = Yi("div", "cm-codeNotePopoverCount", this.dom), this.where = Yi("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Yi("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = ui("stale"), this.raw = Yi("details", "cm-codeNotePopoverRaw", this.dom), Yi("summary", "", this.raw).textContent = ui("raw"), this.rawText = Yi("pre", "", this.raw)
      }
      show(KK) {
        var wK;
        const iK = "error" === KK.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", iK), this.title.textContent = iK ? KK.text : ui("logTitle"), this.value.hidden = iK, this.value.textContent = iK ? "" : KK.text, this.count.hidden = KK.count < 2, this.count.textContent = ui(iK ? "happened" : "printed", {
          count: String(KK.count)
        }), this.where.textContent = ui(function(KK) {
          return "log" === KK.kind ? "whereLog" : "callback" === KK.anchor ? "whereCallback" : KK.emptyValue ? "whereEmpty" : "whereLine"
        }(KK), {
          callback: null !== (wK = KK.callback) && void 0 !== wK ? wK : ""
        }), this.stale.hidden = !KK.stale, this.raw.hidden = !iK || KK.raw === KK.text, this.rawText.textContent = KK.raw
      }
    }
    const gi = 3,
      Ii = 250,
      Li = new WeakMap,
      Hi = NK.E.define(),
      Ni = NK.E.define();

    function bi(KK, wK, iK) {
      return wK.notes.flatMap((pK => {
        const aK = function(KK, wK, iK) {
          if (iK < 1 || iK > KK.lines) return null;
          const {
            from: pK,
            to: aK
          } = KK.line(iK);
          return {
            pos: wK.mapPos(pK, 1),
            stale: !1 !== wK.touchesRange(pK, aK)
          }
        }(wK.ran, wK.changes, pK.line);
        return aK ? [{
          ...pK,
          path: KK,
          lineNow: iK.lineAt(aK.pos).number,
          stale: aK.stale || wK.lostEdits
        }] : []
      }))
    }

    function Ci(KK) {
      return JSON.stringify(KK.map((KK => {
        let {
          line: wK,
          kind: iK,
          anchor: pK,
          count: aK,
          text: AK
        } = KK;
        return [wK, iK, pK, aK, AK]
      })))
    }
    class Di extends bK.m {
      constructor(KK, wK) {
        super(), this.note = KK, this.toggle = wK
      }
      eq(KK) {
        const [wK, iK] = [this.note, KK.note];
        return wK.line === iK.line && wK.kind === iK.kind && wK.anchor === iK.anchor && wK.text === iK.text && wK.count === iK.count && wK.stale === iK.stale
      }
      toDOM() {
        const {
          note: KK
        } = this, wK = document.createElement("span");
        wK.className = `cm-codeNoteChip cm-codeNote-${KK.kind}`, wK.classList.toggle("cm-codeNoteSomewhere", "callback" === KK.anchor), wK.classList.toggle("cm-codeNoteStale", KK.stale), wK.setAttribute("role", "button"), wK.title = KK.text;
        const iK = document.createElement("span");
        if (iK.className = "cm-codeNoteChipText", iK.textContent = function(KK) {
            return "log" === KK.kind ? KK.text : (0, Ai.e)(KK.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(KK), wK.appendChild(iK), KK.count > 1) {
          const iK = document.createElement("span");
          iK.className = "cm-codeNoteChipCount", iK.textContent = `\xd7${KK.count}`, wK.appendChild(iK)
        }
        return wK.addEventListener("mousedown", (KK => {
          KK.preventDefault()
        })), wK.addEventListener("click", (() => {
          this.toggle(KK.line)
        })), wK
      }
    }
    class Ji extends bK.j {
      constructor(KK) {
        super(), this.note = KK
      }
      eq(KK) {
        var wK, iK, pK, aK, AK, XK;
        return (null === (wK = this.note) || void 0 === wK ? void 0 : wK.kind) === (null === (iK = KK.note) || void 0 === iK ? void 0 : iK.kind) && (null === (pK = this.note) || void 0 === pK ? void 0 : pK.anchor) === (null === (aK = KK.note) || void 0 === aK ? void 0 : aK.anchor) && (null === (AK = this.note) || void 0 === AK ? void 0 : AK.stale) === (null === (XK = KK.note) || void 0 === XK ? void 0 : XK.stale)
      }
      toDOM() {
        const KK = document.createElement("span"),
          {
            note: wK
          } = this;
        return KK.className = wK ? `cm-codeNoteDot cm-codeNote-${wK.kind}` : "cm-codeNoteDot", KK.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === wK || void 0 === wK ? void 0 : wK.anchor)), KK.classList.toggle("cm-codeNoteStale", !0 === (null === wK || void 0 === wK ? void 0 : wK.stale)), KK
      }
    }

    function Mi(KK, wK, iK) {
      var pK;
      if (!wK.errors && !wK.logs) return [];
      const aK = null !== (pK = Li.get(iK)) && void 0 !== pK ? pK : new Map;
      Li.set(iK, aK);
      const AK = NK.H.define({
          create(pK) {
            const AK = iK.getState(),
              XK = ji(AK),
              VK = aK.get(KK),
              rK = {
                ran: pK.doc,
                changes: NK.ChangeSet.empty(pK.doc.length),
                lostEdits: !1
              };
            let QK = rK;
            VK && VK.runKey === XK && (QK = VK.changes.apply(VK.ran).eq(pK.doc) ? VK : {
              ...rK,
              lostEdits: !0
            });
            const WK = null === XK ? [] : Pi(AK, KK, QK.ran.toString(), wK),
              UK = {
                runKey: XK,
                ran: QK.ran,
                changes: QK.changes,
                lostEdits: QK.lostEdits,
                notes: WK,
                openLine: null
              };
            return {
              ...UK,
              placed: bi(KK, UK, pK.doc)
            }
          },
          update(wK, iK) {
            let pK = wK;
            iK.docChanged && (pK = {
              ...pK,
              changes: pK.changes.compose(iK.changes)
            });
            for (const KK of iK.effects)
              if (KK.is(Hi)) {
                const {
                  runKey: wK,
                  notes: aK
                } = KK.value, AK = wK !== pK.runKey;
                AK && null !== pK.runKey && (pK = {
                  ...pK,
                  ran: iK.state.doc,
                  changes: NK.ChangeSet.empty(iK.state.doc.length),
                  lostEdits: !1
                }), pK = {
                  ...pK,
                  runKey: wK,
                  notes: aK,
                  openLine: AK ? null : pK.openLine
                }
              } else KK.is(Ni) && (pK = {
                ...pK,
                openLine: KK.value
              });
            return pK === wK ? wK : {
              ...pK,
              placed: bi(KK, pK, iK.state.doc)
            }
          },
          provide: KK => bK.bb.compute([KK], (wK => {
            const {
              openLine: iK,
              placed: pK
            } = wK.field(KK), aK = pK.find((KK => KK.line === iK));
            return aK ? {
              pos: wK.doc.line(aK.lineNow).to,
              above: !1,
              create: VK(aK.line)
            } : null
          }))
        }),
        XK = new Map;

      function VK(KK) {
        let wK = XK.get(KK);
        return wK || (wK = wK => {
          const iK = new qi((() => {
              wK.dispatch({
                effects: Ni.of(null)
              })
            })),
            pK = wK => {
              const pK = wK.field(AK).placed.find((wK => wK.line === KK));
              pK && iK.show(pK)
            };
          return pK(wK.state), {
            dom: iK.dom,
            update: KK => {
              pK(KK.state)
            }
          }
        }, XK.set(KK, wK)), wK
      }
      const rK = bK.k.fromClass(class {
        constructor(KK) {
          this.view = KK, this.Yw = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = KK => {
            const wK = this.view.state.field(AK).openLine;
            this.view.dispatch({
              effects: Ni.of(wK === KK ? null : KK)
            })
          }, this.Yw = this.chips(), this.unsubscribe = iK.subscribe((() => {
            this.schedule()
          }))
        }
        update(wK) {
          const iK = wK.state.field(AK);
          (wK.docChanged || wK.viewportChanged || wK.startState.field(AK) !== iK) && (this.Yw = this.chips()), wK.docChanged && this.schedule(), aK.set(KK, iK)
        }
        destroy() {
          var KK;
          window.clearTimeout(null !== (KK = this.timer) && void 0 !== KK ? KK : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: KK
          } = this.view, wK = [... function(KK, wK, iK) {
            const pK = KK.filter(wK).sort(((KK, wK) => ci(wK) - ci(KK) || KK.line - wK.line));
            return new Set(pK.slice(0, iK))
          }(KK.field(AK).placed, (wK => {
            const {
              from: iK,
              to: pK
            } = KK.doc.line(wK.lineNow);
            return this.view.lwK.some((KK => KK.from <= pK && KK.to >= iK))
          }), gi)].map((wK => bK.b.widget({
            widget: new Di(wK, this.toggle),
            side: 1
          }).range(KK.doc.line(wK.lineNow).to)));
          return bK.b.set(wK, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), Ii))
        }
        refresh() {
          const pK = iK.getState(),
            aK = ji(pK),
            XK = this.view.state.field(AK),
            VK = aK !== XK.runKey && null !== XK.runKey ? this.view.state.doc : XK.ran,
            rK = null === aK ? [] : Pi(pK, KK, VK.toString(), wK);
          aK === XK.runKey && Ci(rK) === Ci(XK.notes) || this.view.dispatch({
            effects: Hi.of({
              runKey: aK,
              notes: rK
            })
          })
        }
      }, {
        provide: KK => bK.h.Yw.of((wK => {
          var iK, pK;
          return null !== (iK = null === (pK = wK.plugin(KK)) || void 0 === pK ? void 0 : pK.Yw) && void 0 !== iK ? iK : bK.b.none
        }))
      });
      return [AK, rK, (0, bK.y)({
        class: "cm-codeNotesGutter",
        markers: KK => {
          const {
            doc: wK
          } = KK.state, iK = KK.state.field(AK).placed.map((KK => new Ji(KK).range(wK.line(KK.lineNow).from)));
          return NK.B.of(iK, !0)
        },
        initialSpacer: () => new Ji(null),
        domEventHandlers: {
          mousedown: (KK, wK, iK) => {
            const pK = ((KK, wK) => {
              const {
                placed: iK,
                openLine: pK
              } = KK.state.field(AK), aK = iK.find((KK => KK.lineNow === wK));
              return !!aK && (KK.dispatch({
                effects: Ni.of(pK === aK.line ? null : aK.line)
              }), !0)
            })(KK, KK.state.doc.lineAt(wK.from).number);
            return pK && iK.preventDefault(), pK
          }
        }
      })]
    }
    var Oi = iK(43022);

    function di(KK, wK, iK) {
      const pK = iK || "\n",
        aK = KK.getSourceFile(wK);
      (null === aK || void 0 === aK ? void 0 : aK.text) !== pK && (aK && KK.deleteFile(wK), KK.createFile(wK, pK))
    }
    const fi = new WeakMap;

    function ei(KK, wK) {
      let iK;
      const pK = new Map;
      return aK => {
        var AK, XK, VK;
        null === (AK = iK) || void 0 === AK || AK.disconnect(), iK = new Fi;
        const rK = iK.whenVisible,
          QK = KK.languageService.getCompletionsAtPosition(wK, aK.pos, {}),
          WK = KK.getSourceFile(wK);
        if (!QK) return {
          from: aK.pos,
          options: []
        };
        let UK = null !== (XK = null === (VK = QK.optionalReplacementSpan) || void 0 === VK ? void 0 : VK.start) && void 0 !== XK ? XK : aK.pos;
        if (!QK.optionalReplacementSpan) {
          const KK = aK.state.doc.sliceString(0, aK.pos);
          for (; UK > 0 && /[\w$]/.test(KK[UK - 1]);) UK--
        }
        const vK = QK.entries.filter((KK => KK.kind !== tK().ScriptElementKind.warning));
        return {
          from: UK,
          options: vK.map((iK => {
            var AK, XK, VK, QK;
            const vK = null !== (AK = null === (XK = iK.replacementSpan) || void 0 === XK ? void 0 : XK.start) && void 0 !== AK ? AK : UK,
              sK = iK.replacementSpan ? iK.replacementSpan.start + iK.replacementSpan.length : aK.pos,
              jK = null !== (VK = iK.insertText) && void 0 !== VK ? VK : iK.name;
            let RK;
            const cK = () => (RK || KK.getSourceFile(wK) !== WK || (RK = KK.languageService.getCompletionEntryDetails(wK, aK.pos, iK.name, {}, iK.source, {}, iK.data)), RK),
              PK = {
                label: iK.name,
                info: () => {
                  var KK;
                  const wK = tK().displayPartsToString(null === (KK = cK()) || void 0 === KK ? void 0 : KK.documentation);
                  return wK ? document.createTextNode(wK) : null
                },
                apply: KK => {
                  KK.dispatch({
                    changes: {
                      from: vK,
                      to: sK,
                      insert: jK
                    },
                    selection: {
                      anchor: vK + jK.length
                    }
                  })
                }
              };
            return fi.set(PK, {
              details: cK,
              whenVisible: rK,
              knownType: pK,
              typeKey: `${iK.name}\0${null!==(QK=iK.source)&&void 0!==QK?QK:""}`
            }), PK
          }))
        }
      }
    }
    const oi = {
      position: 80,
      render(KK) {
        const wK = fi.get(KK);
        if (!wK) return null;
        const iK = document.createElement("span");
        return iK.className = "cm-completionDetail", iK.textContent = wK.knownType.get(wK.typeKey) || "\xa0", wK.whenVisible(iK, (() => {
          const KK = wK.details();
          if (KK) {
            const pK = tK().displayPartsToString(KK.displayParts);
            wK.knownType.set(wK.typeKey, pK), iK.textContent = pK || "\xa0"
          }
        })), iK
      }
    };
    class Fi {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((KK => {
          for (const pK of KK) {
            var wK, iK;
            if (pK.isIntersecting) null === (wK = this.observer) || void 0 === wK || wK.unobserve(pK.target), null === (iK = this.callbacks.get(pK.target)) || void 0 === iK || iK()
          }
        })), this.whenVisible = (KK, wK) => {
          this.observer ? (this.callbacks.set(KK, wK), this.observer.observe(KK)) : wK()
        }
      }
      disconnect() {
        var KK;
        null === (KK = this.observer) || void 0 === KK || KK.disconnect()
      }
    }
    var Zi = iK(1368);
    const xi = new Set(["(", "{", "[", "<"]),
      yi = new Set([")", "}", "]", ">"]),
      zi = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Si(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function iK(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = [];
        for (const aK of KK) {
          let KK;
          KK = "punctuation" === aK.kind ? zi.text : "parameterName" === aK.kind ? zi.parameterName : wK, pK.push({
            str: aK.text,
            style: {
              color: KK,
              opacity: iK ? .5 : void 0
            }
          })
        }
        return pK
      }
      const pK = [];
      if (pK.push(...iK(KK.prefixDisplayParts, zi.text)), KK.parameters.length > 0) {
        pK.push("\n");
        for (let aK = 0; aK < KK.parameters.length; aK++) {
          const AK = KK.parameters[aK];
          pK.push("\t"), pK.push(...iK(AK.displayParts, zi.parameter, null !== wK && aK !== wK)), pK.push("\n")
        }
      }
      return pK.push(...iK(KK.suffixDisplayParts, zi.suffix)), KK.documentation && (pK.push("\n\n"), pK.push(...iK(KK.documentation, zi.docs))), pK
    }
    var mi = function(KK) {
      return KK[KK.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", KK[KK.DuplicateIdentifier = 2300] = "DuplicateIdentifier", KK
    }(mi || {});
    const Ti = new Set([mi.DuplicateIdentifier]),
      Gi = new Set([mi.VariableDefinedElsewhere]),
      Ei = new Set([]),
      ki = "/index.js";

    function li(KK) {
      return "/" + KK
    }

    function ni(KK) {
      return !!KK && ((0, qK.l)(KK) || (0, qK.h)(KK))
    }

    function Bi(KK, wK, iK) {
      return () => {
        let pK = [...wK.languageService.getSemanticDiagnostics(iK), ...wK.languageService.getSyntacticDiagnostics(iK)];
        return pK = pK.filter((KK => !(0, LK.K)(KK.start) && !(0, LK.K)(KK.length) && !Ti.has(KK.code))), KK || (pK = pK.filter((KK => !Gi.has(KK.code)))), pK.map((KK => ({
          from: KK.start,
          to: KK.start + KK.length,
          message: "string" === typeof KK.messageText ? KK.messageText : KK.messageText.messageText,
          severity: Ei.has(KK.code) ? "warning" : "error"
        })))
      }
    }

    function Kp(KK) {
      return wK => {
        const iK = document.createElement("div");
        iK.className = "CodeEditorTooltip";
        let pK = !1;
        return queueMicrotask((() => {
          pK || (VK.render((0, Zi.jsx)(vK.b, {
            text: KK
          }), iK), wK.requestMeasure())
        })), {
          dom: iK,
          destroy() {
            pK = !0, queueMicrotask((() => {
              VK.unmountComponentAtNode(iK)
            }))
          }
        }
      }
    }

    function wp(KK, wK, iK) {
      return pK => {
        var aK;
        if (!wK) return [];
        const AK = null === (aK = pK.selection.bv[0]) || void 0 === aK ? void 0 : aK.head;
        if (void 0 === AK) return [];
        const XK = KK.languageService.getSignatureHelpItems(iK, AK, {});
        if (!XK || !XK.items.length) return [];
        const VK = XK.applicableSpan.start - XK.items[0].prefixDisplayParts.map((KK => KK.text)).join("").length,
          rK = XK.applicableSpan.start,
          QK = pK.doc.lineAt(AK),
          WK = QK.from,
          UK = Math.min(QK.to, AK);
        let vK, sK;
        return VK < WK ? (vK = WK, sK = UK) : (vK = VK, sK = rK), [{
          pos: vK,
          end: sK,
          above: !1,
          create: Kp(Si(XK.items[0], XK.argumentIndex))
        }]
      }
    }

    function ip(KK, wK) {
      return (iK, pK, aK) => {
        const AK = KK.languageService.getQuickInfoAtPosition(wK, pK);
        if (!AK) return [];
        const XK = AK.textSpan.start,
          VK = AK.textSpan.start + AK.textSpan.length;
        if (pK < XK || pK >= VK) return [];
        if (AK.kind === tK().ScriptElementKind.memberFunctionElement || AK.kind === tK().ScriptElementKind.variableElement && "declare" === AK.kindModifiers) {
          const KK = AK.displayParts.findIndex((KK => "space" === KK.kind)); - 1 !== KK && (AK.displayParts = AK.displayParts.slice(KK));
          const wK = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            iK = AK.displayParts.findIndex((KK => "punctuation" === KK.kind && "(" === KK.text)); - 1 !== iK && (wK.prefixDisplayParts = AK.displayParts.slice(0, iK + 1), AK.displayParts = AK.displayParts.slice(iK + 1));
          const pK = AK.displayParts.findLastIndex((KK => "punctuation" === KK.kind && ")" === KK.text)); - 1 !== pK && (wK.suffixDisplayParts = AK.displayParts.slice(pK), AK.displayParts = AK.displayParts.slice(0, pK));
          let aK = 0,
            rK = [];
          for (const XK of AK.displayParts)
            if (xi.has(XK.text) ? aK++ : yi.has(XK.text) && aK--, "lineBreak" !== XK.kind) {
              if ("space" === XK.kind) {
                if (0 === rK.length) continue;
                rK.push({
                  kind: "space",
                  text: " "
                })
              } else rK.push(XK);
              0 === aK && "," === XK.text && (wK.parameters.push({
                displayParts: rK
              }), rK = [])
            } return rK.length > 0 && wK.parameters.push({
            displayParts: rK
          }), wK.documentation = AK.documentation, [{
            pos: XK,
            end: VK,
            above: !0,
            create: Kp(Si(wK))
          }]
        }
        const rK = [];
        for (const KK of AK.displayParts) rK.push({
          str: KK.text,
          style: {
            color: zi.text
          }
        });
        if (AK.documentation) {
          rK.push("\n\n");
          for (const KK of AK.documentation) rK.push({
            str: KK.text,
            style: {
              color: zi.docs
            }
          })
        }
        return [{
          pos: XK,
          end: VK,
          above: !0,
          create: Kp(rK)
        }]
      }
    }
    const pp = {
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
      semicolons: tK().SemicolonPreference.Insert
    };
    const ap = AK.d.define(),
      Ap = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Xp(KK) {
      let {
        isLobbyCode: wK,
        code: iK,
        onChange: VK,
        canEditCode: vK,
        setTemporaryMessage: jK,
        onEscape: LK,
        showTooltips: mK,
        lightMode: TK,
        collabState: EK,
        onRemoteDocChange: kK,
        files: lK,
        activePath: nK,
        pluginName: Kw,
        pluginFile: ww,
        pluginSource: iw,
        setActiveDocReplacer: aw,
        showAiHints: Xw,
        canAiChangeCode: Vw = vK,
        consoleStore: Qw
      } = KK;
      const [Ww, Uw] = (0, XK.useState)(null), vw = null === EK || void 0 === EK ? void 0 : EK.version, sw = null === EK || void 0 === EK ? void 0 : EK.clientID, jw = (0, XK.useRef)({
        isLobbyCode: wK,
        files: lK,
        code: iK,
        activePath: nK
      }), tw = (0, XK.useRef)(kK);
      tw.current = kK;
      const Rw = (0, XK.useRef)(null),
        Pw = (0, XK.useRef)(EK);
      Pw.current = EK;
      const qw = (0, XK.useRef)(null),
        gw = (0, XK.useRef)(null),
        Iw = (0, XK.useRef)(null),
        Lw = (0, XK.useRef)(LK);
      Lw.current = LK;
      const Hw = (0, XK.useRef)(iK);
      Hw.current = iK;
      const hw = (0, XK.useRef)(iw);
      hw.current = iw;
      const [Nw] = (0, Oi.w)(Oi.m), [bw] = (0, Oi.w)(Oi.q), [Dw] = (0, Oi.w)(Oi.u), Ow = function(KK, wK, iK, pK) {
        return iK ? `/plugin-preview/${iK}/${null!==pK&&void 0!==pK?pK:"index.ts"}` : KK ? li(null !== wK && void 0 !== wK ? wK : YK.d) : ki
      }(wK, nK, Kw, ww);
      (0, XK.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: KK,
            files: wK,
            code: iK,
            activePath: pK
          } = jw.current, aK = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: tK().ModuleKind.ESNext,
            moduleResolution: tK().ModuleResolutionKind.Bundler,
            target: tK().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(uK.d).map((KK => [KK.specifier, [KK.typesVfsPath]])))
            }
          }, AK = new Map, XK = [];
          if (KK) {
            const KK = null !== wK && void 0 !== wK ? wK : {
              [YK.d]: iK || "\n"
            };
            for (const [wK, iK] of Object.entries(KK)) {
              const KK = li(wK);
              AK.set(KK, iK || "\n"), XK.push(KK)
            }
            const aK = li(null !== pK && void 0 !== pK ? pK : YK.d);
            AK.has(aK) ? AK.set(aK, iK || "\n") : (AK.set(aK, iK || "\n"), XK.push(aK)), AK.set("/node_modules/@bloxd/index.d.ts", WK.default), XK.push("/node_modules/@bloxd/index.d.ts");
            for (const wK of Object.values(uK.d)) {
              AK.set(wK.typesVfsPath, wK.types), XK.push(wK.typesVfsPath);
              for (const [KK, iK] of Object.entries(wK.files)) {
                const pK = `/plugin-preview/${wK.name}/${KK}`;
                AK.set(pK, iK || "\n"), XK.push(pK)
              }
            }
          } else AK.set(ki, iK || "\n"), XK.push(ki);
          AK.set("/globals.d.ts", KK ? QK.c : rK.b), AK.set("/lib.d.ts", UK.c), XK.push("/globals.d.ts", "/lib.d.ts");
          const VK = sK.b(AK),
            vK = sK.e(VK, XK, tK(), aK);
          Uw({
            kU: vK,
            fsMap: AK
          })
        }()
      }), []), (0, XK.useEffect)((() => {
        var KK, pK;
        if (!Ww || !wK) return;
        const {
          kU: aK,
          fsMap: AK
        } = Ww;
        if (function(KK, wK, iK) {
            const pK = new Set;
            for (const [aK, AK] of Object.entries(iK)) {
              const iK = li(aK);
              pK.add(iK);
              const XK = AK || "\n";
              wK.get(iK) !== XK && (wK.set(iK, XK), di(KK, iK, XK))
            }
            for (const aK of [...wK.keys()]) "/globals.d.ts" === aK || "/lib.d.ts" === aK || aK.startsWith("/node_modules/") || aK.startsWith("/plugin-preview/") || pK.has(aK) || (wK.delete(aK), KK.getSourceFile(aK) && KK.deleteFile(aK))
          }(aK, AK, null !== lK && void 0 !== lK ? lK : {
            [YK.d]: iK || "\n"
          }), Kw) return void di(aK, Ow, iw || "\n");
        const XK = null !== (KK = null === (pK = Rw.current) || void 0 === pK ? void 0 : pK.state.doc.toString()) && void 0 !== KK ? KK : iK;
        di(aK, Ow, XK || "\n")
      }), [lK, nK, Ww, Kw, iw, Ow, iK, wK]), (0, XK.useEffect)((() => {
        if (!Ww) return;
        const {
          kU: KK
        } = Ww;
        di(KK, Ow, (Kw ? iw : iK) || "\n")
      }), [iK, Kw, iw, Ow, Ww]), (0, XK.useEffect)((() => () => {
        gw.current && (gw.current(), gw.current = null)
      }), []), (0, XK.useEffect)((() => (aw(((KK, wK) => {
        if (Kw) return !1;
        const iK = Rw.current,
          pK = Pw.current,
          aK = pK ? (0, qK.u)(pK.docKey) : null;
        if (!iK || !pK || qw.current !== pK.clientID || KK !== aK) return !1;
        const AK = iK.state.doc.toString();
        return AK !== wK && iK.dispatch({
          changes: {
            from: 0,
            to: AK.length,
            insert: wK
          }
        }), !0
      })), () => {
        Rw.current = null, qw.current = null, aw(null)
      })), [aw, Kw]);
      const dw = wK ? Kw ? null : null !== nK && void 0 !== nK ? nK : YK.d : nw.e,
        fw = Aw(Rw, dw);
      rw(Rw, jK), (0, IK.f)("FormatCode", (() => {
        if (!Ww || !Rw.current || Kw) return;
        const {
          kU: KK,
          fsMap: iK
        } = Ww, pK = KK.getSourceFile(Ow).getFullText();
        let aK = 0;
        if (wK && lK)
          for (const [wK, VK] of Object.entries(lK)) wK !== (null !== nK && void 0 !== nK ? nK : YK.d) && (aK += VK.length);
        const AK = function(KK, wK, iK, pK, aK) {
          const AK = KK.languageService.getFormattingEditsForDocument(pK, pp);
          if (!AK.length) return HK.c.error("Code is already formatted.");
          AK.sort(((KK, wK) => wK.span.start - KK.span.start));
          let XK = KK.getSourceFile(pK).getFullText();
          for (const VK of AK) XK = XK.slice(0, VK.span.start) + VK.dr + XK.slice(VK.span.start + VK.span.length);
          return XK !== (iK ? (0, gK.o)(XK, aK) : (0, gK.k)(XK)) ? HK.c.error("Formatting the code will go beyond the character limit.") : HK.c.value(XK)
        }(KK, 0, wK, Ow, aK);
        if (AK.isError()) return void jK({
          message: AK.asError().message,
          type: "warning"
        });
        const XK = AK.getValue();
        XK && (Rw.current.dispatch({
          changes: {
            from: 0,
            to: pK.length,
            insert: XK
          },
          selection: {
            anchor: XK.length
          }
        }), di(KK, Ow, XK), VK(XK))
      }));
      const ew = (0, XK.useMemo)((() => {
        if (!Ww) return [];
        const {
          kU: KK,
          fsMap: iK
        } = Ww;
        ! function(KK, wK, iK, pK) {
          if (KK.getSourceFile(iK)) return;
          const aK = pK || "\n";
          wK.set(iK, aK), KK.createFile(iK, aK)
        }(KK, iK, Ow, (Kw ? hw.current : Hw.current) || "\n");
        const XK = wK && ni(Kw ? null !== ww && void 0 !== ww ? ww : "index.ts" : nK),
          VK = [(0, aK.e)({
            jsx: !1,
            typescript: XK
          }), AK.c.highest(AK.b.domEventHandlers({
            keydown: KK => (KK.stopPropagation(), !1)
          })), AK.c.lowest(AK.b.domEventHandlers({
            keydown: KK => "Escape" === KK.key && (Lw.current(), !0)
          })), (0, pK.d)({
            override: [ei(KK, Ow)],
            addToOptions: [oi]
          }), bK.k.fromClass(class {
            constructor(KK) {
              this.view = KK, this.timeout = null, this.scheduleParse()
            }
            update(KK) {
              (KK.docChanged || KK.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const KK = this.view.viewport.to;
                (0, oK.bb)(this.view.state, KK) || (0, oK.H)(this.view, KK, FK) || this.scheduleParse()
              }), ZK))
            }
          }), ...BK, ...pw, AK.b.lineWrapping, AK.e.define({
            create: wp(KK, mK, Ow),
            update(wK, iK) {
              const pK = iK.effects.some((KK => KK.is(ap)));
              return iK.docChanged || iK.selection || pK ? (di(KK, Ow, iK.state.doc.toString()), wp(KK, mK, Ow)(iK.state)) : wK
            },
            provide: KK => AK.o.computeN([KK], (wK => wK.field(KK)))
          }), (0, AK.m)(ip(KK, Ow)), (0, cK.e)(Bi(wK, KK, Ow)), AK.f.fromClass(class {
            constructor(KK) {
              this.view = KK, this.searchPanel = null
            }
            update(KK) {
              const wK = KK.view.dom.querySelector(".cm-search");
              if (wK !== this.searchPanel) {
                if (this.searchPanel = wK, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (KK => {
                  "Escape" === KK.key && (0, RK.c)(this.view), KK.stopPropagation()
                }))
              }
            }
          })];
        var rK;
        wK && !Kw && Dw && VK.push((rK = {
          source: OK.c,
          now: Date.now,
          translate: uw,
          plainWords: Yw
        }, [Cw.init((() => Jw(rK))), Mw(rK), ow(rK)])), Xw && !Kw && VK.push(ai(wK ? null !== nK && void 0 !== nK ? nK : YK.d : nw.e, Vw)), Qw && !Kw && VK.push(Mi(wK ? null !== nK && void 0 !== nK ? nK : YK.d : nw.e, {
          errors: Nw,
          logs: bw
        }, Qw));
        const QK = Pw.current;
        if (QK && !Kw) {
          VK.push(... function(KK, wK, iK, pK, aK) {
            let AK = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const XK = (0, qK.u)(iK),
              VK = bK.k.fromClass(class {
                constructor(KK) {
                  this.view = KK, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = JK.m.subscribe("codeCollab", (KK => {
                    KK.docKey === XK && KK.type === qK.c.Updates && (KK.updates ? this.applyUpdates(KK.updates) : this.pull())
                  })), this.runToken = JK.m.subscribe("codeCollabRun", (KK => {
                    KK.docKey === XK && (this.queuedRuns.push({
                      runId: KK.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, hK.i)(this.view.state).length > 0) return;
                  const KK = Date.now() - OK.b / 2;
                  for (const {
                      runId: wK,
                      queuedAt: iK
                    }
                    of this.queuedRuns) iK >= KK && CK.gameBridge.send("sendCodeCollab", {
                    Vp: qK.b.Run,
                    rp: XK,
                    Qp: wK
                  });
                  this.queuedRuns = []
                }
                applyUpdates(KK) {
                  const wK = JSON.parse(KK).map((KK => ({
                    clientID: KK.clientID,
                    changes: NK.ChangeSet.fromJSON(KK.changes)
                  })));
                  wK.length > 0 && (this.view.dispatch((0, hK.h)(this.view.state, wK)), aK && aK(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(KK) {
                  AK && (KK.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const KK = (0, hK.i)(this.view.state);
                  if (this.pushing || !KK.length) return;
                  const wK = Date.now() - this.lastPushTime;
                  if (wK < eK) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), eK - wK)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), dK);
                  const iK = (0, hK.g)(this.view.state),
                    aK = KK.map((KK => ({
                      clientID: KK.clientID,
                      changes: KK.changes.toJSON()
                    }))),
                    AK = JSON.stringify(aK);
                  AK.length <= qK.d ? CK.gameBridge.send("sendCodeCollab", {
                    Vp: qK.b.Push,
                    rp: XK,
                    Qp: iK,
                    vp: AK
                  }) : (0, MK.postJsonWithMetricsCookiesAndJsonResponse)(`${pK.gsUrl}/code/collab-push`, DK.i["collab-push"].toBuffer({
                    gameNameWithVariation: pK.gameNameWithVariation,
                    lobbyName: pK.lobbyName,
                    docKey: XK,
                    version: iK,
                    updates: AK
                  }), {
                    retries: 0
                  }).catch((KK => {
                    console.error("[CodeCollab] HTTP push failed", KK)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const KK = (0, hK.g)(this.view.state);
                  (0, MK.postJsonWithMetricsCookiesAndJsonResponse)(`${pK.gsUrl}/code/collab-pull`, DK.i["collab-pull"].toBuffer({
                    gameNameWithVariation: pK.gameNameWithVariation,
                    lobbyName: pK.lobbyName,
                    docKey: XK,
                    fromVersion: KK
                  }), {
                    retries: 1
                  }).then((KK => {
                    this.destroyed || (KK.fullDoc ? JK.m.OU("codeCollabRejoin", {
                      docKey: XK,
                      doc: KK.fullDoc,
                      version: KK.version
                    }) : this.applyUpdates(KK.updates))
                  })).catch((KK => {
                    console.error("[CodeCollab] Pull failed", KK)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const KK = Date.now();
                  if (KK - this.lastCursorSent < fK) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), fK)));
                  this.lastCursorSent = KK;
                  const wK = this.view.state.selection.main;
                  CK.gameBridge.send("sendCodeCollab", {
                    Vp: qK.b.Cursor,
                    rp: XK,
                    Rp: wK.anchor,
                    cp: wK.head
                  })
                }
                destroy() {
                  this.destroyed = !0, JK.m.unsubscribe(this.subToken), JK.m.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, hK.d)({
              startVersion: KK,
              clientID: wK
            }), VK]
          }(vw, sw, QK.docKey, QK.httpConfig, (KK => {
            var wK;
            null === (wK = tw.current) || void 0 === wK || wK.call(tw, KK)
          }), vK));
          const KK = function(KK, wK) {
            const iK = (0, qK.u)(KK);
            return {
              extensions: [GK],
              connect(KK) {
                if (wK) {
                  const iK = wK.map((KK => yK.of({
                    playerId: KK.playerId,
                    playerName: KK.playerName,
                    colour: KK.colour,
                    anchor: KK.anchor,
                    head: KK.head,
                    lastMoved: Date.now()
                  })));
                  iK.length > 0 && KK.dispatch({
                    effects: iK
                  })
                }
                const pK = JK.m.subscribe("codeCollab", (wK => {
                    if (wK.docKey === iK)
                      if (wK.type === qK.c.RemoteCursor) KK.dispatch({
                        effects: yK.of({
                          playerId: wK.playerId,
                          playerName: wK.playerName,
                          colour: wK.colour,
                          anchor: wK.anchor,
                          head: wK.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (wK.type === qK.c.Presence) {
                      const iK = JSON.parse(wK.peers),
                        pK = new Set(iK.map((KK => KK.playerId))),
                        aK = KK.state.field(GK),
                        AK = [];
                      for (const [KK] of aK.cursors) pK.has(KK) || AK.push(zK.of(KK));
                      AK.length > 0 && KK.dispatch({
                        effects: AK
                      })
                    }
                  })),
                  aK = setInterval((() => {
                    KK.dom.isConnected ? KK.dispatch({
                      effects: SK.of(Date.now())
                    }) : clearInterval(aK)
                  }), xK);
                return () => {
                  JK.m.unsubscribe(pK), clearInterval(aK)
                }
              }
            }
          }(QK.docKey, QK.existingCursors);
          VK.push(...KK.extensions), Iw.current = KK.connect
        } else Iw.current = null;
        return VK
      }), [wK, Ww, mK, vw, sw, Ow, nK, Kw, ww, vK, Xw, Vw, Nw, bw, Dw, Qw]);
      if (!Ww || !EK && !Kw) return (0, Zi.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Zi.jsx)(PK.e, {})
      });
      const Fw = Kw ? `plugin-${Kw}-${null!==ww&&void 0!==ww?ww:"index.ts"}` : EK ? `collab-${EK.clientID}` : `local-${wK}`;
      return (0, Zi.jsx)(AK.j, {
        value: Kw ? null !== iw && void 0 !== iw ? iw : "" : iK,
        onChange: VK,
        extensions: ew,
        className: "CodeEditorContent",
        theme: TK ? lw : "dark",
        editable: vK && !Kw,
        basicSetup: Ap,
        onCreateEditor: KK => {
          var wK;
          Rw.current = KK, qw.current = null !== (wK = null === EK || void 0 === EK ? void 0 : EK.clientID) && void 0 !== wK ? wK : null, fw(KK), gw.current && gw.current(), Iw.current && (gw.current = Iw.current(KK))
        }
      }, Fw)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);