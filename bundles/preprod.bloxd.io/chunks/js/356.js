export const id = 356;
export const ids = [356];
export const modules = {
  54445: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => kk
    });
    var kV = FV(54454),
      iV = FV(54494),
      lV = FV(54498),
      fV = FV(76),
      KV = FV(89),
      yV = FV(54516),
      IV = FV(54522),
      dV = FV(7818),
      XV = FV(54524),
      MV = FV(2605),
      LV = FV(54531),
      jV = FV(54545),
      RV = FV.n(jV),
      eV = FV(54504),
      gV = FV(54512),
      YV = FV(1988),
      wV = FV(42520),
      oV = FV(799),
      OV = FV(4299),
      tV = FV(41595),
      qV = FV(1966),
      AV = FV(472),
      TV = FV(1614),
      cV = FV(54599),
      pV = FV(54460),
      aV = FV(54467),
      BV = FV(2645),
      mV = FV(3447),
      DV = FV(27),
      CV = FV(1475),
      UV = FV(42599);
    const JV = 1e4,
      EV = 250,
      uV = 250;
    var rV = FV(54480);
    const ZV = 50,
      WV = 100;
    const vV = 2e3,
      SV = pV.C.define(),
      PV = pV.C.define(),
      HV = pV.C.define();
    class nV extends aV.w {
      constructor(VV, GV, FV) {
        super(), this.colour = VV, this.playerName = GV, this.showName = FV
      }
      toDOM() {
        const VV = document.createElement("span");
        VV.className = "cm-remote-cursor-wrapper", VV.style.borderLeftColor = this.colour;
        const GV = document.createElement("span");
        if (GV.className = "cm-remote-cursor", GV.style.borderLeftColor = this.colour, VV.appendChild(GV), this.showName) {
          const GV = document.createElement("span");
          GV.className = "cm-remote-cursor-name", GV.style.backgroundColor = this.colour, GV.textContent = this.playerName, VV.appendChild(GV)
        }
        return VV
      }
      eq(VV) {
        return this.colour === VV.colour && this.playerName === VV.playerName && this.showName === VV.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function xV(VV, GV) {
      const FV = [],
        kV = [];
      for (const [, fV] of VV) {
        const VV = GV - fV.lastMoved < vV;
        if (FV.push({
            pos: fV.head,
            decoration: aV.d.widget({
              widget: new nV(fV.colour, fV.playerName, VV),
              side: 1
            })
          }), fV.anchor !== fV.head) {
          const VV = Math.min(fV.anchor, fV.head),
            GV = Math.max(fV.anchor, fV.head);
          kV.push({
            from: VV,
            to: GV,
            decoration: aV.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${fV.colour}33`
              }
            })
          })
        }
      }
      const iV = new pV.y,
        lV = [];
      for (const fV of FV) lV.push({
        bias: 1,
        deco: fV.decoration,
        from: fV.pos,
        to: fV.pos
      });
      for (const fV of kV) lV.push({
        bias: 0,
        deco: fV.decoration,
        from: fV.from,
        to: fV.to
      });
      lV.sort(((VV, GV) => VV.from - GV.from || VV.deco.startSide - GV.deco.startSide || VV.bias - GV.bias));
      for (const fV of lV) iV.add(fV.from, fV.to, fV.deco);
      return iV.finish()
    }
    const sV = pV.F.define({
      create: () => ({
        cursors: new Map,
        ZF: aV.d.none
      }),
      update(VV, GV) {
        let FV = VV.cursors,
          kV = !1;
        if (GV.docChanged) {
          const VV = new Map;
          for (const [kV, iV] of FV) VV.set(kV, {
            ...iV,
            anchor: GV.changes.mapPos(iV.anchor, 1),
            head: GV.changes.mapPos(iV.head, 1)
          });
          FV = VV, kV = !0
        }
        for (const iV of GV.effects)
          if (iV.is(SV)) {
            if (!Number.isInteger(iV.value.anchor) || !Number.isInteger(iV.value.head)) {
              console.warn(`Code Editor: ignored player ${iV.value.playerId}'s cursor at ${iV.value.anchor}-${iV.value.head}`);
              continue
            }
            const lV = GV.state.doc.length,
              fV = {
                ...iV.value,
                anchor: Math.min(iV.value.anchor, lV),
                head: Math.min(iV.value.head, lV)
              };
            FV === VV.cursors && (FV = new Map(FV)), FV.set(fV.playerId, fV), kV = !0
          } else iV.is(PV) ? FV.has(iV.value) && (FV === VV.cursors && (FV = new Map(FV)), FV.delete(iV.value), kV = !0) : iV.is(HV) && (kV = !0);
        return kV ? {
          cursors: FV,
          ZF: xV(FV, Date.now())
        } : VV
      },
      provide: VV => aV.l.ZF.from(VV, (VV => VV.ZF))
    });
    const NV = pV.C.define(),
      zV = aV.d.mark({
        class: "CodeInsertFlash"
      }),
      bV = pV.F.define({
        create: () => aV.d.none,
        update(VV, GV) {
          let FV = VV.map(GV.changes);
          for (const kV of GV.effects) kV.is(NV) && (FV = kV.value ? aV.d.set(zV.range(kV.value.from, kV.value.to)) : aV.d.none);
          return FV
        },
        provide: VV => aV.l.ZF.from(VV)
      }),
      hV = pV.F.define({
        create: () => !1,
        update: (VV, GV) => VV || void 0 !== GV.annotation(pV.N.userEvent) && !GV.annotation(pV.N.remote)
      }),
      QV = [bV, hV];

    function VG(VV) {
      return VV.field(hV)
    }
    const GG = pV.C.define(),
      FG = ["CodeLineFlash", "CodeLineFlashAgain"].map((VV => aV.d.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${VV} 1500ms ease-out`
        }
      }))),
      kG = [pV.F.define({
        create: () => aV.d.none,
        update(VV, GV) {
          let FV = VV.map(GV.changes);
          for (const kV of GV.effects)
            if (kV.is(GG)) {
              const VV = FG[FV.iter().value === FG[0] ? 1 : 0];
              FV = null === kV.value ? aV.d.none : aV.d.set(VV.range(kV.value))
            } return FV
        },
        provide: VV => aV.l.ZF.from(VV)
      }), aV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.timer = void 0
        }
        update(VV) {
          VV.transactions.some((VV => VV.effects.some((VV => VV.is(GG) && null !== VV.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: GG.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      iG = 3e4;

    function lG(VV, GV) {
      const FV = (0, fV.useRef)(null);
      (0, fV.useEffect)((() => {
        var VV;
        (null === (VV = FV.current) || void 0 === VV ? void 0 : VV.path) !== GV && (FV.current = null)
      }), [GV]);
      const kV = VV => {
        var kV;
        const iV = FV.current;
        if (null === VV || void 0 === VV || !VV.dom.isConnected || !iV || iV.path !== GV) return;
        FV.current = null;
        const {
          tX: fV
        } = iV;
        if (fV && null !== fV.text && performance.now() - fV.at < iG) {
          const GV = function(VV, GV) {
            if (VV === GV) return null;
            const FV = Math.min(VV.length, GV.length);
            let kV = 0;
            for (; kV < FV && VV[kV] === GV[kV];) kV++;
            let iV = 0;
            for (; iV < FV - kV && VV[VV.length - 1 - iV] === GV[GV.length - 1 - iV];) iV++;
            return {
              from: kV,
              to: VV.length - iV,
              insert: GV.slice(kV, GV.length - iV)
            }
          }(VV.state.doc.toString(), fV.text);
          null !== GV && VV.dispatch({
            changes: GV,
            userEvent: fV.placed ? "input" : void 0
          })
        }
        const {
          doc: KV
        } = VV.state, yV = KV.line(Math.min(Math.max(iV.line, 1), KV.lines)), IV = yV.from + Math.min(null !== (kV = iV.column) && void 0 !== kV ? kV : 0, yV.length), dV = [lV.d.scrollIntoView(IV, {
          y: "center"
        }), ...fV ? [] : [GG.of(yV.from)]];
        VV.dispatch({
          selection: {
            anchor: IV
          },
          effects: dV,
          userEvent: null !== fV && void 0 !== fV && fV.placed ? "select" : void 0
        }), !1 !== (null === fV || void 0 === fV ? void 0 : fV.focused) && VV.focus()
      };
      return (0, qV.d)("CodeEditorGoToLine", (GV => {
        FV.current = GV, kV(VV.current)
      })), (0, qV.d)("CodeEditorKeepEdits", (() => {
        const kV = VV.current;
        if (null === kV || !kV.dom.isConnected || null === GV) return;
        const {
          doc: iV,
          selection: lV
        } = kV.state, {
          head: fV
        } = lV.main, KV = iV.lineAt(fV), yV = {
          text: (0, cV.k)(kV.state).length > 0 ? iV.toString() : null,
          at: performance.now(),
          focused: kV.hasFocus,
          placed: VG(kV.state)
        };
        FV.current = {
          path: GV,
          line: KV.number,
          column: fV - KV.from,
          tX: yV
        }
      })), VV => {
        var iV;
        const lV = FV.current;
        !1 === (null === lV || void 0 === lV || null === (iV = lV.tX) || void 0 === iV ? void 0 : iV.focused) && lV.path === GV || VV.focus(), kV(VV)
      }
    }
    var fG = FV(5448),
      KG = FV(1565);

    function yG(VV, GV) {
      const {
        t: FV
      } = (0, KG.D)();
      (0, qV.d)("CodeEditorInsertText", (kV => {
        let {
          text: iV,
          focus: lV
        } = kV;
        const fV = VV.current,
          KV = null !== fV && void 0 !== fV && fV.dom.isConnected ? function(VV, GV) {
            if (!VG(VV)) return null;
            const {
              from: FV,
              to: kV
            } = VV.selection.main, iV = FV + GV.length;
            return {
              changes: {
                from: FV,
                to: kV,
                insert: GV
              },
              selection: {
                anchor: iV
              },
              effects: [aV.l.scrollIntoView(iV, {
                y: "center"
              }), NV.of({
                from: FV,
                to: iV
              })],
              userEvent: "input"
            }
          }(fV.state, iV) : null;
        null !== fV && null !== KV ? (fV.dispatch(KV), lV && fV.focus(), setTimeout((() => {
          fV.dom.isConnected && fV.dispatch({
            effects: NV.of(null)
          })
        }), 1500)) : (0, fG.f)(iV).then((() => {
          GV({
            message: FV("codeEditorWorld:pickCopied", {
              coords: iV
            }),
            type: "success"
          })
        }), (VV => {
          console.error("Pick could not copy the coordinates", VV), GV({
            message: FV("codeEditorWorld:pickPlaceCursor", {
              coords: iV
            }),
            type: "warning"
          })
        }))
      }))
    }
    var IG = FV(42590);

    function dG(VV, GV) {
      var FV;
      if ("ExportDeclaration" === VV.name) {
        var kV;
        const FV = null !== (kV = VV.getChild("FunctionDeclaration")) && void 0 !== kV ? kV : VV.getChild("VariableDeclaration");
        return FV ? dG(FV, GV) : []
      }
      if ("FunctionDeclaration" === VV.name || "VariableDeclaration" === VV.name) return VV.getChildren("VariableDefinition");
      const iV = "ExpressionStatement" === VV.name ? null === (FV = VV.getChild("AssignmentExpression")) || void 0 === FV ? void 0 : FV.firstChild : null;
      return "VariableName" === (null === iV || void 0 === iV ? void 0 : iV.name) ? [iV] : "MemberExpression" === (null === iV || void 0 === iV ? void 0 : iV.name) && "globalThis." === GV(iV.from, iV.from + 11) && iV.lastChild ? [iV.lastChild] : []
    }
    var XG = FV(42491);
    const MG = 3e3;

    function LG(VV) {
      return VV >= 10 ? 5 * Math.round(VV / 5) : Math.max(1, Math.round(VV))
    }

    function jG(VV) {
      return VV < 10 ? Math.round(10 * VV) / 10 : VV < 1e3 ? Math.round(VV) : 100 * Math.round(VV / 100)
    }

    function RG(VV) {
      const GV = Math.floor(VV / 1e3);
      return GV < 60 ? {
        unit: "s",
        count: GV
      } : {
        unit: "min",
        count: Math.floor(GV / 60)
      }
    }
    var eG = FV(9607),
      gG = FV(1623);

    function YG(VV, GV) {
      return (0, KG.A)(gG.f.get().getCurrentLanguageCode(), VV, GV)
    }

    function wG() {
      return gG.f.get().getCurrentLanguageCode() === gG.e.ENGLISH ? eG.q : new Map
    }

    function oG(VV, GV) {
      let {
        agoMs: FV
      } = VV;
      if (null === FV || FV < 1e3) return GV("codeEditorWhatRan:justNow");
      const {
        unit: kV,
        count: iV
      } = RG(FV);
      return GV("s" === kV ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(iV)
      })
    }

    function OG(VV, GV) {
      let {
        errors: FV
      } = VV;
      return 1 === FV ? GV("codeEditorConsole:activityErrorsOne") : GV("codeEditorConsole:activityErrors", {
        count: String(FV)
      })
    }

    function tG(VV, GV) {
      let {
        ms: FV
      } = VV;
      const kV = jG(FV);
      return kV < 1e3 ? GV("codeEditorWhatRan:msTotal", {
        ms: String(kV)
      }) : GV("codeEditorWhatRan:secondsTotal", {
        seconds: (kV / 1e3).toFixed(1)
      })
    }

    function qG(VV, GV) {
      let FV;
      return "waiting" === VV.state ? GV("codeEditorWhatRan:notYet") : (FV = "running" === VV.state ? GV("codeEditorWhatRan:running", {
        count: String(LG(VV.perSecond))
      }) : 1 === VV.runs ? GV("codeEditorWhatRan:ranOnce", {
        ago: oG(VV, GV)
      }) : GV("codeEditorWhatRan:ranTimes", {
        count: String(VV.runs),
        ago: oG(VV, GV)
      }), FV = GV("codeEditorWhatRan:withTotal", {
        label: FV,
        total: tG(VV, GV)
      }), VV.errors > 0 ? GV("codeEditorWhatRan:withErrors", {
        label: FV,
        errors: OG(VV, GV)
      }) : FV)
    }

    function AG(VV, GV, FV) {
      const kV = FV.get(VV);
      return void 0 === kV ? GV("codeEditorWhatRan:waitsForUnknown") : GV("codeEditorWhatRan:waitsFor", {
        when: kV
      })
    }
    const TG = 1e3,
      cG = 3e3,
      pG = pV.C.define(),
      aG = pV.F.define({
        create: () => null,
        update(VV, GV) {
          for (const FV of GV.effects) FV.is(pG) && (VV = FV.value);
          return VV
        }
      });

    function BG(VV) {
      var GV;
      return JSON.stringify(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.map((VV => {
        let {
          callback: GV,
          state: FV,
          runs: kV,
          errors: iV,
          ms: lV,
          fresh: fV,
          perSecond: KV,
          agoMs: yV
        } = VV;
        return [GV, FV, kV, iV, jG(lV), fV, LG(KV), null === yV ? null : RG(yV)]
      }))) && void 0 !== GV ? GV : null)
    }

    function mG(VV) {
      var GV;
      let {
        source: FV,
        now: kV
      } = VV;
      const {
        activity: iV,
        runs: lV
      } = FV.getState();
      return null === iV || "notStarted" === (null === (GV = (0, IG.h)(lV)) || void 0 === GV ? void 0 : GV.verdict) ? null : function(VV, GV) {
        const FV = Math.max(1, VV.windowMs / 1e3);
        return VV.callbacks.filter((VV => {
          let {
            callback: GV
          } = VV;
          return GV !== XG.i
        })).map((VV => {
          let {
            callback: kV,
            runs: iV,
            recentRuns: lV,
            errors: fV,
            ms: KV,
            lastRanAt: yV
          } = VV;
          const IV = null === yV ? null : Math.max(0, GV - yV),
            dV = lV / FV;
          let XV = "waiting";
          return null !== IV && (XV = dV > 1 ? "running" : "ran"), {
            callback: kV,
            state: XV,
            runs: iV,
            errors: fV,
            ms: KV,
            fresh: null !== IV && IV <= MG,
            perSecond: dV,
            agoMs: IV
          }
        }))
      }(iV, kV())
    }

    function DG(VV) {
      return aV.s.fromClass(class {
        constructor(GV) {
          this.view = GV, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = BG(GV.state.field(aG)), this.unsubscribe = VV.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), TG)
        }
        refresh() {
          let GV = mG(VV);
          const FV = this.view.state.field(aG);
          null === GV && null !== FV ? (this.clearedAt ??= VV.now(), VV.now() - this.clearedAt < cG && (GV = FV)) : this.clearedAt = null;
          const kV = BG(GV);
          kV !== this.shown && (this.shown = kV, this.view.dispatch({
            effects: pG.of(GV)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class CG extends aV.w {
      constructor(VV, GV) {
        super(), this.text = VV, this.className = GV
      }
      eq(VV) {
        return VV.text === this.text && VV.className === this.className
      }
      toDOM() {
        const VV = document.createElement("span");
        return VV.className = this.className, VV.textContent = this.text, VV
      }
    }
    class UG extends aV.w {
      constructor(VV, GV) {
        super(), this.title = VV, this.text = GV
      }
      eq(VV) {
        return VV.title === this.title && VV.text === this.text
      }
      toDOM() {
        const VV = document.createElement("div");
        VV.className = "WhatRanWaitingBox";
        const GV = document.createElement("strong");
        return GV.textContent = this.title, VV.append(GV, ` ${this.text}`), VV
      }
    }

    function JG(VV) {
      let {
        state: GV,
        fresh: FV,
        errors: kV
      } = VV;
      return `WhatRan-${GV}${FV?" WhatRanFresh":""}${kV>0?" WhatRanErrors":""}`
    }

    function EG(VV, GV) {
      let {
        translate: FV,
        plainWords: kV
      } = GV;
      const iV = VV.field(aG);
      if (null === iV) return aV.d.none;
      const lV = new Map(iV.map((VV => [VV.callback, VV]))),
        fV = (GV, FV) => VV.sliceDoc(GV, FV),
        KV = kV(),
        yV = [];
      for (const {
          callback: IV,
          from: dV,
          to: XV
        }
        of
        function(VV, GV, FV) {
          const kV = new Map;
          for (let iV = VV.topNode.firstChild; null !== iV; iV = iV.nextSibling)
            for (const VV of dG(iV, GV)) {
              const lV = GV(VV.from, VV.to);
              FV.has(lV) && (kV.delete(lV), kV.set(lV, {
                callback: lV,
                from: iV.from,
                to: iV.to
              }))
            }
          return [...kV.values()]
        }((0, rV.ib)(VV), fV, new Set(lV.keys()))) {
        const GV = lV.get(IV),
          kV = JG(GV),
          iV = aV.d.line({
            class: `WhatRanLine ${kV}`
          }),
          fV = VV.doc.lineAt(dV),
          MV = VV.doc.lineAt(XV);
        for (let FV = fV.number; FV <= MV.number; FV++) yV.push(iV.range(VV.doc.line(FV).from));
        const LV = new CG(qG(GV, FV), `WhatRanLabel ${kV}`);
        if (yV.push(aV.d.widget({
            widget: LV,
            side: 1
          }).range(fV.to)), "waiting" === GV.state) {
          const VV = new UG(FV("codeEditorWhatRan:waitingTitle"), AG(IV, FV, KV));
          yV.push(aV.d.widget({
            widget: VV,
            block: !0,
            side: 2
          }).range(fV.to))
        }
      }
      return aV.d.set(yV, !0)
    }

    function uG(VV) {
      return pV.F.define({
        create: GV => EG(GV, VV),
        update: (GV, FV) => FV.state.field(aG) !== FV.startState.field(aG, !1) || FV.docChanged || (0, rV.ib)(FV.state) !== (0, rV.ib)(FV.startState) ? EG(FV.state, VV) : GV,
        provide: VV => aV.l.ZF.from(VV)
      })
    }
    var rG = FV(54490);
    const ZG = "#e45649",
      WG = "#383a42",
      vG = "#696c77",
      SG = "#986801",
      PG = "#e5e5e6",
      HG = "#fafafa",
      nG = "#eaeaeb",
      xG = "#526fff",
      sG = aV.l.theme({
        "&": {
          color: WG,
          backgroundColor: HG
        },
        ".cm-content": {
          caretColor: xG
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: xG
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: WG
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
          backgroundColor: HG,
          color: vG,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: PG
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: nG
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: nG,
          borderBottomColor: nG
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: PG,
            color: WG
          }
        }
      }, {
        dark: !1
      }),
      NG = rV.d.define([{
        tag: rG.m.keyword,
        color: "#a626a4"
      }, {
        tag: [rG.m.name, rG.m.deleted, rG.m.character, rG.m.propertyName, rG.m.macroName],
        color: ZG
      }, {
        tag: [rG.m.function(rG.m.variableName), rG.m.labelName],
        color: "#4078f2"
      }, {
        tag: [rG.m.color, rG.m.constant(rG.m.name), rG.m.standard(rG.m.name)],
        color: SG
      }, {
        tag: [rG.m.definition(rG.m.name), rG.m.separator],
        color: WG
      }, {
        tag: [rG.m.typeName, rG.m.className, rG.m.number, rG.m.changed, rG.m.annotation, rG.m.modifier, rG.m.self, rG.m.namespace],
        color: "#c18401"
      }, {
        tag: [rG.m.operator, rG.m.operatorKeyword, rG.m.url, rG.m.escape, rG.m.regexp, rG.m.link, rG.m.special(rG.m.string)],
        color: "#0184bc"
      }, {
        tag: [rG.m.meta, rG.m.comment],
        color: vG
      }, {
        tag: rG.m.strong,
        fontWeight: "bold"
      }, {
        tag: rG.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: rG.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: rG.m.link,
        color: vG,
        textDecoration: "underline"
      }, {
        tag: rG.m.heading,
        fontWeight: "bold",
        color: ZG
      }, {
        tag: [rG.m.atom, rG.m.bool, rG.m.special(rG.m.variableName)],
        color: SG
      }, {
        tag: [rG.m.processingInstruction, rG.m.string, rG.m.inserted],
        color: "#50a14f"
      }, {
        tag: rG.m.invalid,
        color: "#000000"
      }]),
      zG = [sG, (0, rV.bb)(NG)];
    var bG = FV(42615),
      hG = FV(54601);
    const QG = lV.i.define(),
      VF = lV.l.define({
        create: () => !1,
        update(VV, GV) {
          for (const FV of GV.effects) FV.is(QG) && (VV = FV.value);
          return VV
        }
      }),
      GF = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function FF(VV, GV) {
      return [VF, lV.m.fromClass(class {
        constructor(VV) {
          this.view = VV, this.onDown = VV => {
            const GV = VV.target instanceof Element && null !== VV.target.closest(".cm-tooltip");
            0 !== VV.button || GV || this.view.state.field(VF) || this.view.dispatch({
              effects: QG.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(VF) && this.view.dispatch({
              effects: QG.of(!1)
            })
          }, VV.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), lV.t.compute(["selection", VF], (FV => function(VV, GV, FV) {
        const kV = VV.selection.main;
        return kV.empty || VV.field(VF) || VV.sliceDoc(kV.from, kV.to).trim().length < 2 ? null : {
          pos: kV.from,
          above: !0,
          create: VV => {
            const kV = document.createElement("div");
            kV.className = "CodeSelectionActions", kV.setAttribute("role", "toolbar"), kV.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: iV,
                label: lV
              }
              of GF) {
              if (!FV && "explain" !== iV) continue;
              const fV = document.createElement("button");
              fV.type = "button", fV.textContent = lV, "change" !== iV && (fV.title = hG.e, fV.dataset.asksAi = "true"), fV.addEventListener("mousedown", (VV => {
                VV.preventDefault()
              })), fV.addEventListener("click", (() => {
                const FV = VV.state.selection.main;
                if (FV.empty) return;
                const kV = {
                  action: iV,
                  path: GV,
                  fromLine: VV.state.doc.lineAt(FV.from).number,
                  toLine: VV.state.doc.lineAt(FV.to > FV.from && VV.state.doc.lineAt(FV.to).from === FV.to ? FV.to - 1 : FV.to).number,
                  text: VV.state.sliceDoc(FV.from, FV.to)
                };
                DV.i.wX("WorldCodeAiSelection", kV), VV.dispatch({
                  selection: {
                    anchor: FV.to
                  }
                })
              })), kV.appendChild(fV)
            }
            return {
              dom: kV
            }
          }
        }
      }(FV, VV, GV)))]
    }
    var kF = FV(42584);
    const iF = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      lF = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function fF(VV, GV) {
      const FV = VV[GV];
      let kV = "",
        iV = !1,
        lV = GV + 1;
      for (; lV < VV.length && VV[lV] !== FV && ("`" === FV || "\n" !== VV[lV]);)
        if ("\\" !== VV[lV]) "`" === FV && "$" === VV[lV] && "{" === VV[lV + 1] && (iV = !0), iV || (kV += VV[lV]), lV++;
        else {
          var fV;
          const GV = null !== (fV = VV[lV + 1]) && void 0 !== fV ? fV : "";
          var KV;
          iV || (kV += null !== (KV = lF[GV]) && void 0 !== KV ? KV : GV), lV += 2
        } return {
        end: lV + 1,
        text: kV,
        dynamic: iV
      }
    }

    function KF(VV) {
      const GV = [],
        FV = new Map,
        kV = [];
      let iV = 1,
        lV = 0;
      for (; lV < VV.length;) {
        const KV = VV[lV];
        if ("\n" === KV) iV++, lV++;
        else if ("/" === KV && "/" === VV[lV + 1]) lV = VV.indexOf("\n", lV), lV = -1 === lV ? VV.length : lV;
        else if ("/" === KV && "*" === VV[lV + 1]) {
          const GV = VV.indexOf("*/", lV + 2),
            FV = -1 === GV ? VV.length : GV + 2;
          iV += VV.slice(lV, FV).split("\n").length - 1, lV = FV
        } else if ("'" === KV || '"' === KV || "`" === KV) {
          const {
            end: GV
          } = fF(VV, lV);
          iV += VV.slice(lV, GV).split("\n").length - 1, lV = GV
        } else if ("{" === KV) kV.push(lV++);
        else if ("}" === KV) {
          const VV = kV.pop();
          void 0 !== VV && FV.set(VV, lV), lV++
        } else {
          var fV;
          iF.lastIndex = lV;
          if (!(/[\w$.]/.test(null !== (fV = VV[lV - 1]) && void 0 !== fV ? fV : "") ? null : iF.exec(VV))) {
            lV++;
            continue
          }
          const FV = iF.lastIndex,
            kV = VV[FV],
            KV = "'" === kV || '"' === kV || "`" === kV ? fF(VV, FV).text : "";
          GV.push({
            pos: lV,
            line: iV,
            literal: "" === KV ? null : KV
          }), lV = FV
        }
      }
      return {
        code: VV,
        logCalls: GV,
        closingBrace: FV
      }
    }

    function yF(VV, GV) {
      const FV = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${kV=GV,kV.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var kV;
      const iV = [...VV.matchAll(FV)];
      if (1 !== iV.length) return;
      const {
        index: lV
      } = iV[0];
      return {
        line: VV.slice(0, lV).split("\n").length,
        index: lV,
        end: lV + iV[0][0].length
      }
    }

    function IF(VV, GV) {
      var FV;
      return null === (FV = yF(VV, GV)) || void 0 === FV ? void 0 : FV.line
    }

    function dF(VV, GV) {
      const FV = yF(VV.code, GV);
      if (!FV) return;
      const kV = VV.code.indexOf("\n", VV.code.indexOf("\n", FV.end) + 1),
        iV = -1 === kV ? VV.code.length : kV;
      for (const [lV, fV] of VV.closingBrace)
        if (lV >= FV.end && lV < iV) return {
          from: lV,
          to: fV
        }
    }

    function XF(VV, GV, FV, kV) {
      const iV = new Map;
      for (const fV of new Set([...kV, FV])) {
        const GV = dF(VV, fV);
        GV && iV.set(fV, GV)
      }
      if (FV !== XG.i && !iV.has(FV)) return;
      const lV = VV.logCalls.filter((VV => {
        if (null !== VV.literal && !GV.startsWith(`"${VV.literal}`)) return !1;
        for (const [GV, kV] of iV)
          if (GV !== FV && VV.pos > kV.from && VV.pos < kV.to) return !1;
        return !0
      }));
      return 1 === lV.length ? lV[0].line : void 0
    }

    function MF(VV) {
      var GV;
      const FV = VV.runs.at(-1);
      return "pending" === (null === FV || void 0 === FV ? void 0 : FV.verdict) ? null : null !== (GV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : 0
    }

    function LF(VV, GV) {
      return "notStarted" === VV.kind || "notStarted" !== (null === GV || void 0 === GV ? void 0 : GV.verdict) && ("error" === VV.kind || "log" === VV.kind)
    }

    function jF(VV, GV, FV) {
      const kV = (0, XG.n)(VV.kind);
      return {
        line: GV,
        kind: kV ? "error" : "log",
        anchor: FV,
        ...void 0 !== VV.callback ? {
          callback: VV.callback
        } : {},
        text: kV ? (0, kF.b)(VV.text).text : VV.text,
        raw: VV.text,
        count: VV.count,
        lastAt: VV.lastAt,
        emptyValue: kV && /\b(?:undefined|null)\b/.test(VV.text),
        entryIds: [VV.id]
      }
    }

    function RF(VV) {
      return ("error" === VV.kind ? 2 : 0) + ("line" === VV.anchor ? 1 : 0)
    }

    function eF(VV, GV, FV, kV) {
      var iV;
      const lV = VV.runs.at(-1),
        fV = null !== (iV = null === lV || void 0 === lV ? void 0 : lV.callbacks) && void 0 !== iV ? iV : [],
        KV = new Map,
        yV = VV => {
          const GV = KV.get(VV.line);
          KV.set(VV.line, GV ? function(VV, GV) {
            const [FV, kV] = RF(GV) > RF(VV) || RF(GV) === RF(VV) && GV.lastAt >= VV.lastAt ? [GV, VV] : [VV, GV];
            return {
              ...FV,
              count: FV.kind === kV.kind ? FV.count + kV.count : FV.count,
              lastAt: Math.max(FV.lastAt, kV.lastAt),
              entryIds: [...FV.entryIds, ...kV.entryIds]
            }
          }(GV, VV) : VV)
        };
      let IV;
      for (const dV of function(VV) {
          const GV = MF(VV);
          return VV.entries.filter((VV => VV.runId === GV))
        }(VV)) {
        if (!LF(dV, lV) || !((0, XG.n)(dV.kind) ? kV.errors : kV.logs)) continue;
        if (dV.location) {
          dV.location.path === GV && yV(jF(dV, dV.location.line, "line"));
          continue
        }
        const VV = dV.codeBlock && GV === bG.e ? XG.i : dV.callback;
        if (void 0 === VV) continue;
        if ("log" === dV.kind) {
          IV ??= KF(FV);
          const GV = XF(IV, dV.text, VV, fV);
          void 0 !== GV && yV(jF(dV, GV, "line"));
          continue
        }
        const iV = VV === XG.i ? void 0 : IF(FV, VV);
        void 0 !== iV && yV(jF(dV, iV, "callback"))
      }
      return [...KV.values()].sort(((VV, GV) => VV.line - GV.line))
    }

    function gF(VV, GV) {
      return (0, KG.A)(gG.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${VV}`, GV)
    }

    function YF(VV, GV, FV) {
      const kV = document.createElement(VV);
      return kV.className = GV, FV.appendChild(kV), kV
    }
    class wF {
      constructor(VV) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const GV = YF("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = YF("strong", "cm-codeNotePopoverTitle", GV);
        const FV = YF("button", "cm-codeNotePopoverClose", GV);
        FV.type = "button", FV.textContent = "\xd7", FV.setAttribute("aria-label", gF("close")), FV.addEventListener("mousedown", (VV => {
          VV.preventDefault()
        })), FV.addEventListener("click", VV), this.value = YF("pre", "cm-codeNotePopoverValue", this.dom), this.count = YF("div", "cm-codeNotePopoverCount", this.dom), this.where = YF("div", "cm-codeNotePopoverWhere", this.dom), this.stale = YF("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = gF("stale"), this.raw = YF("details", "cm-codeNotePopoverRaw", this.dom), YF("summary", "", this.raw).textContent = gF("raw"), this.rawText = YF("pre", "", this.raw)
      }
      show(VV) {
        var GV;
        const FV = "error" === VV.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", FV), this.title.textContent = FV ? VV.text : gF("logTitle"), this.value.hidden = FV, this.value.textContent = FV ? "" : VV.text, this.count.hidden = VV.count < 2, this.count.textContent = gF(FV ? "happened" : "printed", {
          count: String(VV.count)
        }), this.where.textContent = gF(function(VV) {
          return "log" === VV.kind ? "whereLog" : "callback" === VV.anchor ? "whereCallback" : VV.emptyValue ? "whereEmpty" : "whereLine"
        }(VV), {
          callback: null !== (GV = VV.callback) && void 0 !== GV ? GV : ""
        }), this.stale.hidden = !VV.stale, this.raw.hidden = !FV || VV.raw === VV.text, this.rawText.textContent = VV.raw
      }
    }
    const oF = 3,
      OF = 250,
      tF = new WeakMap,
      qF = pV.C.define(),
      AF = pV.C.define();

    function TF(VV, GV, FV) {
      return GV.notes.flatMap((kV => {
        const iV = function(VV, GV, FV) {
          if (FV < 1 || FV > VV.lines) return null;
          const {
            from: kV,
            to: iV
          } = VV.line(FV);
          return {
            pos: GV.mapPos(kV, 1),
            stale: !1 !== GV.touchesRange(kV, iV)
          }
        }(GV.ran, GV.changes, kV.line);
        return iV ? [{
          ...kV,
          path: VV,
          lineNow: FV.lineAt(iV.pos).number,
          stale: iV.stale || GV.lostEdits
        }] : []
      }))
    }

    function cF(VV) {
      return JSON.stringify(VV.map((VV => {
        let {
          line: GV,
          kind: FV,
          anchor: kV,
          count: iV,
          text: lV
        } = VV;
        return [GV, FV, kV, iV, lV]
      })))
    }
    class pF extends aV.w {
      constructor(VV, GV) {
        super(), this.note = VV, this.toggle = GV
      }
      eq(VV) {
        const [GV, FV] = [this.note, VV.note];
        return GV.line === FV.line && GV.kind === FV.kind && GV.anchor === FV.anchor && GV.text === FV.text && GV.count === FV.count && GV.stale === FV.stale
      }
      toDOM() {
        const {
          note: VV
        } = this, GV = document.createElement("span");
        GV.className = `cm-codeNoteChip cm-codeNote-${VV.kind}`, GV.classList.toggle("cm-codeNoteSomewhere", "callback" === VV.anchor), GV.classList.toggle("cm-codeNoteStale", VV.stale), GV.setAttribute("role", "button"), GV.title = VV.text;
        const FV = document.createElement("span");
        if (FV.className = "cm-codeNoteChipText", FV.textContent = function(VV) {
            return "log" === VV.kind ? VV.text : (0, kF.b)(VV.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(VV), GV.appendChild(FV), VV.count > 1) {
          const FV = document.createElement("span");
          FV.className = "cm-codeNoteChipCount", FV.textContent = `\xd7${VV.count}`, GV.appendChild(FV)
        }
        return GV.addEventListener("mousedown", (VV => {
          VV.preventDefault()
        })), GV.addEventListener("click", (() => {
          this.toggle(VV.line)
        })), GV
      }
    }
    class aF extends aV.p {
      constructor(VV) {
        super(), this.note = VV
      }
      eq(VV) {
        var GV, FV, kV, iV, lV, fV;
        return (null === (GV = this.note) || void 0 === GV ? void 0 : GV.kind) === (null === (FV = VV.note) || void 0 === FV ? void 0 : FV.kind) && (null === (kV = this.note) || void 0 === kV ? void 0 : kV.anchor) === (null === (iV = VV.note) || void 0 === iV ? void 0 : iV.anchor) && (null === (lV = this.note) || void 0 === lV ? void 0 : lV.stale) === (null === (fV = VV.note) || void 0 === fV ? void 0 : fV.stale)
      }
      toDOM() {
        const VV = document.createElement("span"),
          {
            note: GV
          } = this;
        return VV.className = GV ? `cm-codeNoteDot cm-codeNote-${GV.kind}` : "cm-codeNoteDot", VV.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === GV || void 0 === GV ? void 0 : GV.anchor)), VV.classList.toggle("cm-codeNoteStale", !0 === (null === GV || void 0 === GV ? void 0 : GV.stale)), VV
      }
    }

    function BF(VV, GV, FV) {
      var kV;
      if (!GV.errors && !GV.logs) return [];
      const iV = null !== (kV = tF.get(FV)) && void 0 !== kV ? kV : new Map;
      tF.set(FV, iV);
      const lV = pV.F.define({
          create(kV) {
            const lV = FV.getState(),
              fV = MF(lV),
              KV = iV.get(VV),
              yV = {
                ran: kV.doc,
                changes: pV.ChangeSet.empty(kV.doc.length),
                lostEdits: !1
              };
            let IV = yV;
            KV && KV.runKey === fV && (IV = KV.changes.apply(KV.ran).eq(kV.doc) ? KV : {
              ...yV,
              lostEdits: !0
            });
            const dV = null === fV ? [] : eF(lV, VV, IV.ran.toString(), GV),
              XV = {
                runKey: fV,
                ran: IV.ran,
                changes: IV.changes,
                lostEdits: IV.lostEdits,
                notes: dV,
                openLine: null
              };
            return {
              ...XV,
              placed: TF(VV, XV, kV.doc)
            }
          },
          update(GV, FV) {
            let kV = GV;
            FV.docChanged && (kV = {
              ...kV,
              changes: kV.changes.compose(FV.changes)
            });
            for (const VV of FV.effects)
              if (VV.is(qF)) {
                const {
                  runKey: GV,
                  notes: iV
                } = VV.value, lV = GV !== kV.runKey;
                lV && null !== kV.runKey && (kV = {
                  ...kV,
                  ran: FV.state.doc,
                  changes: pV.ChangeSet.empty(FV.state.doc.length),
                  lostEdits: !1
                }), kV = {
                  ...kV,
                  runKey: GV,
                  notes: iV,
                  openLine: lV ? null : kV.openLine
                }
              } else VV.is(AF) && (kV = {
                ...kV,
                openLine: VV.value
              });
            return kV === GV ? GV : {
              ...kV,
              placed: TF(VV, kV, FV.state.doc)
            }
          },
          provide: VV => aV.ub.compute([VV], (GV => {
            const {
              openLine: FV,
              placed: kV
            } = GV.field(VV), iV = kV.find((VV => VV.line === FV));
            return iV ? {
              pos: GV.doc.line(iV.lineNow).to,
              above: !1,
              create: KV(iV.line)
            } : null
          }))
        }),
        fV = new Map;

      function KV(VV) {
        let GV = fV.get(VV);
        return GV || (GV = GV => {
          const FV = new wF((() => {
              GV.dispatch({
                effects: AF.of(null)
              })
            })),
            kV = GV => {
              const kV = GV.field(lV).placed.find((GV => GV.line === VV));
              kV && FV.show(kV)
            };
          return kV(GV.state), {
            dom: FV.dom,
            update: VV => {
              kV(VV.state)
            }
          }
        }, fV.set(VV, GV)), GV
      }
      const yV = aV.s.fromClass(class {
        constructor(VV) {
          this.view = VV, this.ZF = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = VV => {
            const GV = this.view.state.field(lV).openLine;
            this.view.dispatch({
              effects: AF.of(GV === VV ? null : VV)
            })
          }, this.ZF = this.chips(), this.unsubscribe = FV.subscribe((() => {
            this.schedule()
          }))
        }
        update(GV) {
          const FV = GV.state.field(lV);
          (GV.docChanged || GV.viewportChanged || GV.startState.field(lV) !== FV) && (this.ZF = this.chips()), GV.docChanged && this.schedule(), iV.set(VV, FV)
        }
        destroy() {
          var VV;
          window.clearTimeout(null !== (VV = this.timer) && void 0 !== VV ? VV : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: VV
          } = this.view, GV = [... function(VV, GV, FV) {
            const kV = VV.filter(GV).sort(((VV, GV) => RF(GV) - RF(VV) || VV.line - GV.line));
            return new Set(kV.slice(0, FV))
          }(VV.field(lV).placed, (GV => {
            const {
              from: FV,
              to: kV
            } = VV.doc.line(GV.lineNow);
            return this.view.visibleRanges.some((VV => VV.from <= kV && VV.to >= FV))
          }), oF)].map((GV => aV.d.widget({
            widget: new pF(GV, this.toggle),
            side: 1
          }).range(VV.doc.line(GV.lineNow).to)));
          return aV.d.set(GV, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), OF))
        }
        refresh() {
          const kV = FV.getState(),
            iV = MF(kV),
            fV = this.view.state.field(lV),
            KV = iV !== fV.runKey && null !== fV.runKey ? this.view.state.doc : fV.ran,
            yV = null === iV ? [] : eF(kV, VV, KV.toString(), GV);
          iV === fV.runKey && cF(yV) === cF(fV.notes) || this.view.dispatch({
            effects: qF.of({
              runKey: iV,
              notes: yV
            })
          })
        }
      }, {
        provide: VV => aV.l.ZF.of((GV => {
          var FV, kV;
          return null !== (FV = null === (kV = GV.plugin(VV)) || void 0 === kV ? void 0 : kV.ZF) && void 0 !== FV ? FV : aV.d.none
        }))
      });
      return [lV, yV, (0, aV.N)({
        class: "cm-codeNotesGutter",
        markers: VV => {
          const {
            doc: GV
          } = VV.state, FV = VV.state.field(lV).placed.map((VV => new aF(VV).range(GV.line(VV.lineNow).from)));
          return pV.z.of(FV, !0)
        },
        initialSpacer: () => new aF(null),
        domEventHandlers: {
          mousedown: (VV, GV, FV) => {
            const kV = ((VV, GV) => {
              const {
                placed: FV,
                openLine: kV
              } = VV.state.field(lV), iV = FV.find((VV => VV.lineNow === GV));
              return !!iV && (VV.dispatch({
                effects: AF.of(kV === iV.line ? null : iV.line)
              }), !0)
            })(VV, VV.state.doc.lineAt(GV.from).number);
            return kV && FV.preventDefault(), kV
          }
        }
      })]
    }
    var mF = FV(42566);

    function DF(VV, GV, FV) {
      const kV = FV || "\n",
        iV = VV.getSourceFile(GV);
      (null === iV || void 0 === iV ? void 0 : iV.text) !== kV && (iV && VV.deleteFile(GV), VV.createFile(GV, kV))
    }
    const CF = new WeakMap;

    function UF(VV, GV) {
      let FV;
      const kV = new Map;
      return iV => {
        var lV, fV, KV;
        null === (lV = FV) || void 0 === lV || lV.disconnect(), FV = new EF;
        const yV = FV.whenVisible,
          IV = VV.languageService.getCompletionsAtPosition(GV, iV.pos, {}),
          dV = VV.getSourceFile(GV);
        if (!IV) return {
          from: iV.pos,
          options: []
        };
        let XV = null !== (fV = null === (KV = IV.optionalReplacementSpan) || void 0 === KV ? void 0 : KV.start) && void 0 !== fV ? fV : iV.pos;
        if (!IV.optionalReplacementSpan) {
          const VV = iV.state.doc.sliceString(0, iV.pos);
          for (; XV > 0 && /[\w$]/.test(VV[XV - 1]);) XV--
        }
        const MV = IV.entries.filter((VV => VV.kind !== RV().ScriptElementKind.warning));
        return {
          from: XV,
          options: MV.map((FV => {
            var lV, fV, KV, IV;
            const MV = null !== (lV = null === (fV = FV.replacementSpan) || void 0 === fV ? void 0 : fV.start) && void 0 !== lV ? lV : XV,
              LV = FV.replacementSpan ? FV.replacementSpan.start + FV.replacementSpan.length : iV.pos,
              jV = null !== (KV = FV.insertText) && void 0 !== KV ? KV : FV.name;
            let eV;
            const gV = () => (eV || VV.getSourceFile(GV) !== dV || (eV = VV.languageService.getCompletionEntryDetails(GV, iV.pos, FV.name, {}, FV.source, {}, FV.data)), eV),
              YV = {
                label: FV.name,
                info: () => {
                  var VV;
                  const GV = RV().displayPartsToString(null === (VV = gV()) || void 0 === VV ? void 0 : VV.documentation);
                  return GV ? document.createTextNode(GV) : null
                },
                apply: VV => {
                  VV.dispatch({
                    changes: {
                      from: MV,
                      to: LV,
                      insert: jV
                    },
                    selection: {
                      anchor: MV + jV.length
                    }
                  })
                }
              };
            return CF.set(YV, {
              details: gV,
              whenVisible: yV,
              knownType: kV,
              typeKey: `${FV.name}\0${null!==(IV=FV.source)&&void 0!==IV?IV:""}`
            }), YV
          }))
        }
      }
    }
    const JF = {
      position: 80,
      render(VV) {
        const GV = CF.get(VV);
        if (!GV) return null;
        const FV = document.createElement("span");
        return FV.className = "cm-completionDetail", FV.textContent = GV.knownType.get(GV.typeKey) || "\xa0", GV.whenVisible(FV, (() => {
          const VV = GV.details();
          if (VV) {
            const kV = RV().displayPartsToString(VV.displayParts);
            GV.knownType.set(GV.typeKey, kV), FV.textContent = kV || "\xa0"
          }
        })), FV
      }
    };
    class EF {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((VV => {
          for (const kV of VV) {
            var GV, FV;
            if (kV.isIntersecting) null === (GV = this.observer) || void 0 === GV || GV.unobserve(kV.target), null === (FV = this.callbacks.get(kV.target)) || void 0 === FV || FV()
          }
        })), this.whenVisible = (VV, GV) => {
          this.observer ? (this.callbacks.set(VV, GV), this.observer.observe(VV)) : GV()
        }
      }
      disconnect() {
        var VV;
        null === (VV = this.observer) || void 0 === VV || VV.disconnect()
      }
    }
    var uF = FV(1444);
    const rF = new Set(["(", "{", "[", "<"]),
      ZF = new Set([")", "}", "]", ">"]),
      WF = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function vF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function FV(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = [];
        for (const iV of VV) {
          let VV;
          VV = "punctuation" === iV.kind ? WF.text : "parameterName" === iV.kind ? WF.parameterName : GV, kV.push({
            str: iV.text,
            style: {
              color: VV,
              opacity: FV ? .5 : void 0
            }
          })
        }
        return kV
      }
      const kV = [];
      if (kV.push(...FV(VV.prefixDisplayParts, WF.text)), VV.parameters.length > 0) {
        kV.push("\n");
        for (let iV = 0; iV < VV.parameters.length; iV++) {
          const lV = VV.parameters[iV];
          kV.push("\t"), kV.push(...FV(lV.displayParts, WF.parameter, null !== GV && iV !== GV)), kV.push("\n")
        }
      }
      return kV.push(...FV(VV.suffixDisplayParts, WF.suffix)), VV.documentation && (kV.push("\n\n"), kV.push(...FV(VV.documentation, WF.docs))), kV
    }
    var SF = function(VV) {
      return VV[VV.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", VV[VV.DuplicateIdentifier = 2300] = "DuplicateIdentifier", VV
    }(SF || {});
    const PF = new Set([SF.DuplicateIdentifier]),
      HF = new Set([SF.VariableDefinedElsewhere]),
      nF = new Set([]),
      xF = "/index.js";

    function sF(VV) {
      return "/" + VV
    }

    function NF(VV) {
      return !!VV && ((0, OV.s)(VV) || (0, OV.p)(VV))
    }

    function zF(VV, GV, FV) {
      return () => {
        let kV = [...GV.languageService.getSemanticDiagnostics(FV), ...GV.languageService.getSyntacticDiagnostics(FV)];
        return kV = kV.filter((VV => !(0, AV.E)(VV.start) && !(0, AV.E)(VV.length) && !PF.has(VV.code))), VV || (kV = kV.filter((VV => !HF.has(VV.code)))), kV.map((VV => ({
          from: VV.start,
          to: VV.start + VV.length,
          message: "string" === typeof VV.messageText ? VV.messageText : VV.messageText.messageText,
          severity: nF.has(VV.code) ? "warning" : "error"
        })))
      }
    }

    function bF(VV) {
      return GV => {
        const FV = document.createElement("div");
        FV.className = "CodeEditorTooltip";
        let kV = !1;
        return queueMicrotask((() => {
          kV || (KV.render((0, uF.jsx)(MV.c, {
            text: VV
          }), FV), GV.requestMeasure())
        })), {
          dom: FV,
          destroy() {
            kV = !0, queueMicrotask((() => {
              KV.unmountComponentAtNode(FV)
            }))
          }
        }
      }
    }

    function hF(VV, GV, FV) {
      return kV => {
        var iV;
        if (!GV) return [];
        const lV = null === (iV = kV.selection.ranges[0]) || void 0 === iV ? void 0 : iV.head;
        if (void 0 === lV) return [];
        const fV = VV.languageService.getSignatureHelpItems(FV, lV, {});
        if (!fV || !fV.items.length) return [];
        const KV = fV.applicableSpan.start - fV.items[0].prefixDisplayParts.map((VV => VV.text)).join("").length,
          yV = fV.applicableSpan.start,
          IV = kV.doc.lineAt(lV),
          dV = IV.from,
          XV = Math.min(IV.to, lV);
        let MV, LV;
        return KV < dV ? (MV = dV, LV = XV) : (MV = KV, LV = yV), [{
          pos: MV,
          end: LV,
          above: !1,
          create: bF(vF(fV.items[0], fV.argumentIndex))
        }]
      }
    }

    function QF(VV, GV) {
      return (FV, kV, iV) => {
        const lV = VV.languageService.getQuickInfoAtPosition(GV, kV);
        if (!lV) return [];
        const fV = lV.textSpan.start,
          KV = lV.textSpan.start + lV.textSpan.length;
        if (kV < fV || kV >= KV) return [];
        if (lV.kind === RV().ScriptElementKind.memberFunctionElement || lV.kind === RV().ScriptElementKind.variableElement && "declare" === lV.kindModifiers) {
          const VV = lV.displayParts.findIndex((VV => "space" === VV.kind)); - 1 !== VV && (lV.displayParts = lV.displayParts.slice(VV));
          const GV = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            FV = lV.displayParts.findIndex((VV => "punctuation" === VV.kind && "(" === VV.text)); - 1 !== FV && (GV.prefixDisplayParts = lV.displayParts.slice(0, FV + 1), lV.displayParts = lV.displayParts.slice(FV + 1));
          const kV = lV.displayParts.findLastIndex((VV => "punctuation" === VV.kind && ")" === VV.text)); - 1 !== kV && (GV.suffixDisplayParts = lV.displayParts.slice(kV), lV.displayParts = lV.displayParts.slice(0, kV));
          let iV = 0,
            yV = [];
          for (const fV of lV.displayParts)
            if (rF.has(fV.text) ? iV++ : ZF.has(fV.text) && iV--, "lineBreak" !== fV.kind) {
              if ("space" === fV.kind) {
                if (0 === yV.length) continue;
                yV.push({
                  kind: "space",
                  text: " "
                })
              } else yV.push(fV);
              0 === iV && "," === fV.text && (GV.parameters.push({
                displayParts: yV
              }), yV = [])
            } return yV.length > 0 && GV.parameters.push({
            displayParts: yV
          }), GV.documentation = lV.documentation, [{
            pos: fV,
            end: KV,
            above: !0,
            create: bF(vF(GV))
          }]
        }
        const yV = [];
        for (const VV of lV.displayParts) yV.push({
          str: VV.text,
          style: {
            color: WF.text
          }
        });
        if (lV.documentation) {
          yV.push("\n\n");
          for (const VV of lV.documentation) yV.push({
            str: VV.text,
            style: {
              color: WF.docs
            }
          })
        }
        return [{
          pos: fV,
          end: KV,
          above: !0,
          create: bF(yV)
        }]
      }
    }
    const Vk = {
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
      semicolons: RV().SemicolonPreference.Insert
    };
    const Gk = lV.i.define(),
      Fk = {
        lineNumbers: !0,
        tabSize: 4
      };

    function kk(VV) {
      let {
        isLobbyCode: GV,
        code: FV,
        onChange: KV,
        canEditCode: MV,
        setTemporaryMessage: jV,
        onEscape: AV,
        showTooltips: nV,
        lightMode: xV,
        collabState: NV,
        onRemoteDocChange: zV,
        files: bV,
        activePath: hV,
        pluginName: VG,
        pluginFile: GG,
        pluginSource: FG,
        setActiveDocReplacer: iG,
        showAiHints: fG,
        canAiChangeCode: KG = MV,
        consoleStore: IG
      } = VV;
      const [dG, XG] = (0, fV.useState)(null), MG = null === NV || void 0 === NV ? void 0 : NV.version, LG = null === NV || void 0 === NV ? void 0 : NV.clientID, jG = (0, fV.useRef)({
        isLobbyCode: GV,
        files: bV,
        code: FV,
        activePath: hV
      }), RG = (0, fV.useRef)(zV);
      RG.current = zV;
      const eG = (0, fV.useRef)(null),
        gG = (0, fV.useRef)(NV);
      gG.current = NV;
      const oG = (0, fV.useRef)(null),
        OG = (0, fV.useRef)(null),
        tG = (0, fV.useRef)(null),
        qG = (0, fV.useRef)(AV);
      qG.current = AV;
      const AG = (0, fV.useRef)(FV);
      AG.current = FV;
      const TG = (0, fV.useRef)(FG);
      TG.current = FG;
      const [cG] = (0, mF.x)(mF.l), [pG] = (0, mF.x)(mF.p), [BG] = (0, mF.x)(mF.t), CG = function(VV, GV, FV, kV) {
        return FV ? `/plugin-preview/${FV}/${null!==kV&&void 0!==kV?kV:"index.ts"}` : VV ? sF(null !== GV && void 0 !== GV ? GV : oV.c) : xF
      }(GV, hV, VG, GG);
      (0, fV.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: VV,
            files: GV,
            code: FV,
            activePath: kV
          } = jG.current, iV = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: RV().ModuleKind.ESNext,
            moduleResolution: RV().ModuleResolutionKind.Bundler,
            target: RV().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(wV.g).map((VV => [VV.specifier, [VV.typesVfsPath]])))
            }
          }, lV = new Map, fV = [];
          if (VV) {
            const VV = null !== GV && void 0 !== GV ? GV : {
              [oV.c]: FV || "\n"
            };
            for (const [GV, FV] of Object.entries(VV)) {
              const VV = sF(GV);
              lV.set(VV, FV || "\n"), fV.push(VV)
            }
            const iV = sF(null !== kV && void 0 !== kV ? kV : oV.c);
            lV.has(iV) ? lV.set(iV, FV || "\n") : (lV.set(iV, FV || "\n"), fV.push(iV)), lV.set("/node_modules/@bloxd/index.d.ts", dV.default), fV.push("/node_modules/@bloxd/index.d.ts");
            for (const GV of Object.values(wV.g)) {
              lV.set(GV.typesVfsPath, GV.types), fV.push(GV.typesVfsPath);
              for (const [VV, FV] of Object.entries(GV.files)) {
                const kV = `/plugin-preview/${GV.name}/${VV}`;
                lV.set(kV, FV || "\n"), fV.push(kV)
              }
            }
          } else lV.set(xF, FV || "\n"), fV.push(xF);
          lV.set("/globals.d.ts", VV ? IV.e : yV.e), lV.set("/lib.d.ts", XV.c), fV.push("/globals.d.ts", "/lib.d.ts");
          const KV = LV.d(lV),
            MV = LV.g(KV, fV, RV(), iV);
          XG({
            uX: MV,
            fsMap: lV
          })
        }()
      }), []), (0, fV.useEffect)((() => {
        var VV, kV;
        if (!dG || !GV) return;
        const {
          uX: iV,
          fsMap: lV
        } = dG;
        if (function(VV, GV, FV) {
            const kV = new Set;
            for (const [iV, lV] of Object.entries(FV)) {
              const FV = sF(iV);
              kV.add(FV);
              const fV = lV || "\n";
              GV.get(FV) !== fV && (GV.set(FV, fV), DF(VV, FV, fV))
            }
            for (const iV of [...GV.keys()]) "/globals.d.ts" === iV || "/lib.d.ts" === iV || iV.startsWith("/node_modules/") || iV.startsWith("/plugin-preview/") || kV.has(iV) || (GV.delete(iV), VV.getSourceFile(iV) && VV.deleteFile(iV))
          }(iV, lV, null !== bV && void 0 !== bV ? bV : {
            [oV.c]: FV || "\n"
          }), VG) return void DF(iV, CG, FG || "\n");
        const fV = null !== (VV = null === (kV = eG.current) || void 0 === kV ? void 0 : kV.state.doc.toString()) && void 0 !== VV ? VV : FV;
        DF(iV, CG, fV || "\n")
      }), [bV, hV, dG, VG, FG, CG, FV, GV]), (0, fV.useEffect)((() => {
        if (!dG) return;
        const {
          uX: VV
        } = dG;
        DF(VV, CG, (VG ? FG : FV) || "\n")
      }), [FV, VG, FG, CG, dG]), (0, fV.useEffect)((() => () => {
        OG.current && (OG.current(), OG.current = null)
      }), []), (0, fV.useEffect)((() => (iG(((VV, GV) => {
        if (VG) return !1;
        const FV = eG.current,
          kV = gG.current,
          iV = kV ? (0, OV.A)(kV.docKey) : null;
        if (!FV || !kV || oG.current !== kV.clientID || VV !== iV) return !1;
        const lV = FV.state.doc.toString();
        return lV !== GV && FV.dispatch({
          changes: {
            from: 0,
            to: lV.length,
            insert: GV
          }
        }), !0
      })), () => {
        eG.current = null, oG.current = null, iG(null)
      })), [iG, VG]);
      const UG = GV ? VG ? null : null !== hV && void 0 !== hV ? hV : oV.c : bG.e,
        JG = lG(eG, UG);
      yG(eG, jV), (0, qV.d)("FormatCode", (() => {
        if (!dG || !eG.current || VG) return;
        const {
          uX: VV,
          fsMap: FV
        } = dG, kV = VV.getSourceFile(CG).getFullText();
        let iV = 0;
        if (GV && bV)
          for (const [GV, KV] of Object.entries(bV)) GV !== (null !== hV && void 0 !== hV ? hV : oV.c) && (iV += KV.length);
        const lV = function(VV, GV, FV, kV, iV) {
          const lV = VV.languageService.getFormattingEditsForDocument(kV, Vk);
          if (!lV.length) return TV.c.error("Code is already formatted.");
          lV.sort(((VV, GV) => GV.span.start - VV.span.start));
          let fV = VV.getSourceFile(kV).getFullText();
          for (const KV of lV) fV = fV.slice(0, KV.span.start) + KV.jf + fV.slice(KV.span.start + KV.span.length);
          return fV !== (FV ? (0, tV.p)(fV, iV) : (0, tV.m)(fV)) ? TV.c.error("Formatting the code will go beyond the character limit.") : TV.c.value(fV)
        }(VV, 0, GV, CG, iV);
        if (lV.isError()) return void jV({
          message: lV.asError().message,
          type: "warning"
        });
        const fV = lV.getValue();
        fV && (eG.current.dispatch({
          changes: {
            from: 0,
            to: kV.length,
            insert: fV
          },
          selection: {
            anchor: fV.length
          }
        }), DF(VV, CG, fV), KV(fV))
      }));
      const EG = (0, fV.useMemo)((() => {
        if (!dG) return [];
        const {
          uX: VV,
          fsMap: FV
        } = dG;
        ! function(VV, GV, FV, kV) {
          if (VV.getSourceFile(FV)) return;
          const iV = kV || "\n";
          GV.set(FV, iV), VV.createFile(FV, iV)
        }(VV, FV, CG, (VG ? TG.current : AG.current) || "\n");
        const fV = GV && NF(VG ? null !== GG && void 0 !== GG ? GG : "index.ts" : hV),
          KV = [(0, iV.c)({
            jsx: !1,
            typescript: fV
          }), lV.e.highest(lV.d.domEventHandlers({
            keydown: VV => (VV.stopPropagation(), !1)
          })), lV.e.lowest(lV.d.domEventHandlers({
            keydown: VV => "Escape" === VV.key && (qG.current(), !0)
          })), (0, kV.d)({
            override: [UF(VV, CG)],
            addToOptions: [JF]
          }), aV.s.fromClass(class {
            constructor(VV) {
              this.view = VV, this.timeout = null, this.scheduleParse()
            }
            update(VV) {
              (VV.docChanged || VV.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const VV = this.view.viewport.to;
                (0, rV.fb)(this.view.state, VV) || (0, rV.M)(this.view, VV, ZV) || this.scheduleParse()
              }), WV))
            }
          }), ...QV, ...kG, lV.d.lineWrapping, lV.l.define({
            create: hF(VV, nV, CG),
            update(GV, FV) {
              const kV = FV.effects.some((VV => VV.is(Gk)));
              return FV.docChanged || FV.selection || kV ? (DF(VV, CG, FV.state.doc.toString()), hF(VV, nV, CG)(FV.state)) : GV
            },
            provide: VV => lV.t.computeN([VV], (GV => GV.field(VV)))
          }), (0, lV.q)(QF(VV, CG)), (0, gV.g)(zF(GV, VV, CG)), lV.m.fromClass(class {
            constructor(VV) {
              this.view = VV, this.searchPanel = null
            }
            update(VV) {
              const GV = VV.view.dom.querySelector(".cm-search");
              if (GV !== this.searchPanel) {
                if (this.searchPanel = GV, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (VV => {
                  "Escape" === VV.key && (0, eV.e)(this.view), VV.stopPropagation()
                }))
              }
            }
          })];
        var yV;
        GV && !VG && BG && KV.push((yV = {
          source: UV.e,
          now: Date.now,
          translate: YG,
          plainWords: wG
        }, [aG.init((() => mG(yV))), DG(yV), uG(yV)])), fG && !VG && KV.push(FF(GV ? null !== hV && void 0 !== hV ? hV : oV.c : bG.e, KG)), IG && !VG && KV.push(BF(GV ? null !== hV && void 0 !== hV ? hV : oV.c : bG.e, {
          errors: cG,
          logs: pG
        }, IG));
        const IV = gG.current;
        if (IV && !VG) {
          KV.push(... function(VV, GV, FV, kV, iV) {
            let lV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const fV = (0, OV.A)(FV),
              KV = aV.s.fromClass(class {
                constructor(VV) {
                  this.view = VV, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = DV.i.subscribe("codeCollab", (VV => {
                    VV.docKey === fV && VV.type === OV.h.Updates && (VV.updates ? this.applyUpdates(VV.updates) : this.pull())
                  })), this.runToken = DV.i.subscribe("codeCollabRun", (VV => {
                    VV.docKey === fV && (this.queuedRuns.push({
                      runId: VV.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, cV.k)(this.view.state).length > 0) return;
                  const VV = Date.now() - UV.b / 2;
                  for (const {
                      runId: GV,
                      queuedAt: FV
                    }
                    of this.queuedRuns) FV >= VV && BV.gameBridge.send("sendCodeCollab", {
                    Cl: OV.d.Run,
                    Ul: fV,
                    Jl: GV
                  });
                  this.queuedRuns = []
                }
                applyUpdates(VV) {
                  const GV = JSON.parse(VV).map((VV => ({
                    clientID: VV.clientID,
                    changes: pV.ChangeSet.fromJSON(VV.changes)
                  })));
                  GV.length > 0 && (this.view.dispatch((0, cV.j)(this.view.state, GV)), iV && iV(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(VV) {
                  lV && (VV.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const VV = (0, cV.k)(this.view.state);
                  if (this.pushing || !VV.length) return;
                  const GV = Date.now() - this.lastPushTime;
                  if (GV < uV) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), uV - GV)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), JV);
                  const FV = (0, cV.f)(this.view.state),
                    iV = VV.map((VV => ({
                      clientID: VV.clientID,
                      changes: VV.changes.toJSON()
                    }))),
                    lV = JSON.stringify(iV);
                  lV.length <= OV.k ? BV.gameBridge.send("sendCodeCollab", {
                    Cl: OV.d.Push,
                    Ul: fV,
                    Jl: FV,
                    rl: lV
                  }) : (0, CV.postJsonWithMetricsCookiesAndJsonResponse)(`${kV.gsUrl}/code/collab-push`, mV.k["collab-push"].toBuffer({
                    gameNameWithVariation: kV.gameNameWithVariation,
                    lobbyName: kV.lobbyName,
                    docKey: fV,
                    version: FV,
                    updates: lV
                  }), {
                    retries: 0
                  }).catch((VV => {
                    console.error("[CodeCollab] HTTP push failed", VV)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const VV = (0, cV.f)(this.view.state);
                  (0, CV.postJsonWithMetricsCookiesAndJsonResponse)(`${kV.gsUrl}/code/collab-pull`, mV.k["collab-pull"].toBuffer({
                    gameNameWithVariation: kV.gameNameWithVariation,
                    lobbyName: kV.lobbyName,
                    docKey: fV,
                    fromVersion: VV
                  }), {
                    retries: 1
                  }).then((VV => {
                    this.destroyed || (VV.fullDoc ? DV.i.wX("codeCollabRejoin", {
                      docKey: fV,
                      doc: VV.fullDoc,
                      version: VV.version
                    }) : this.applyUpdates(VV.updates))
                  })).catch((VV => {
                    console.error("[CodeCollab] Pull failed", VV)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const VV = Date.now();
                  if (VV - this.lastCursorSent < EV) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), EV)));
                  this.lastCursorSent = VV;
                  const GV = this.view.state.selection.main;
                  BV.gameBridge.send("sendCodeCollab", {
                    Cl: OV.d.Cursor,
                    Ul: fV,
                    Sl: GV.anchor,
                    Pl: GV.head
                  })
                }
                destroy() {
                  this.destroyed = !0, DV.i.unsubscribe(this.subToken), DV.i.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, cV.e)({
              startVersion: VV,
              clientID: GV
            }), KV]
          }(MG, LG, IV.docKey, IV.httpConfig, (VV => {
            var GV;
            null === (GV = RG.current) || void 0 === GV || GV.call(RG, VV)
          }), MV));
          const VV = function(VV, GV) {
            const FV = (0, OV.A)(VV);
            return {
              extensions: [sV],
              connect(VV) {
                if (GV) {
                  const FV = GV.map((VV => SV.of({
                    playerId: VV.playerId,
                    playerName: VV.playerName,
                    colour: VV.colour,
                    anchor: VV.anchor,
                    head: VV.head,
                    lastMoved: Date.now()
                  })));
                  FV.length > 0 && VV.dispatch({
                    effects: FV
                  })
                }
                const kV = DV.i.subscribe("codeCollab", (GV => {
                    if (GV.docKey === FV)
                      if (GV.type === OV.h.RemoteCursor) VV.dispatch({
                        effects: SV.of({
                          playerId: GV.playerId,
                          playerName: GV.playerName,
                          colour: GV.colour,
                          anchor: GV.anchor,
                          head: GV.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (GV.type === OV.h.Presence) {
                      const FV = JSON.parse(GV.peers),
                        kV = new Set(FV.map((VV => VV.playerId))),
                        iV = VV.state.field(sV),
                        lV = [];
                      for (const [VV] of iV.cursors) kV.has(VV) || lV.push(PV.of(VV));
                      lV.length > 0 && VV.dispatch({
                        effects: lV
                      })
                    }
                  })),
                  iV = setInterval((() => {
                    VV.dom.isConnected ? VV.dispatch({
                      effects: HV.of(Date.now())
                    }) : clearInterval(iV)
                  }), vV);
                return () => {
                  DV.i.unsubscribe(kV), clearInterval(iV)
                }
              }
            }
          }(IV.docKey, IV.existingCursors);
          KV.push(...VV.extensions), tG.current = VV.connect
        } else tG.current = null;
        return KV
      }), [GV, dG, nV, MG, LG, CG, hV, VG, GG, MV, fG, KG, cG, pG, BG, IG]);
      if (!dG || !NV && !VG) return (0, uF.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, uF.jsx)(YV.c, {})
      });
      const rG = VG ? `plugin-${VG}-${null!==GG&&void 0!==GG?GG:"index.ts"}` : NV ? `collab-${NV.clientID}` : `local-${GV}`;
      return (0, uF.jsx)(lV.n, {
        value: VG ? null !== FG && void 0 !== FG ? FG : "" : FV,
        onChange: KV,
        extensions: EG,
        className: "CodeEditorContent",
        theme: xV ? zG : "dark",
        editable: MV && !VG,
        basicSetup: Fk,
        onCreateEditor: VV => {
          var GV;
          eG.current = VV, oG.current = null !== (GV = null === NV || void 0 === NV ? void 0 : NV.clientID) && void 0 !== GV ? GV : null, JG(VV), OG.current && OG.current(), tG.current && (OG.current = tG.current(VV))
        }
      }, rG)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);