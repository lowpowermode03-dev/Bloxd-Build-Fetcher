export const id = 364;
export const ids = [364];
export const modules = {
  55505: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => mc
    });
    var cD = aD(55508),
      mD = aD(55560),
      kD = aD(55569),
      TD = aD(70),
      vD = aD(85),
      nD = aD(55582),
      sD = aD(55584),
      ID = aD(8535),
      uD = aD(55590),
      yD = aD(2729),
      SD = aD(55597),
      CD = aD(55606),
      FD = aD.n(CD),
      jD = aD(55571),
      VD = aD(55575),
      eD = aD(2025),
      bD = aD(43275),
      WD = aD(727),
      wD = aD(4958),
      MD = aD(42448),
      AD = aD(2e3),
      PD = aD(1618),
      ND = aD(433),
      GD = aD(1555),
      tD = aD(55651),
      KD = aD(55517),
      HD = aD(55524),
      QD = aD(2772),
      rD = aD(4202),
      qD = aD(28),
      BD = aD(1456),
      JD = aD(43360);
    const RD = 1e4,
      XD = 250,
      oD = 250;
    var LD = aD(55542);
    const xD = 50,
      iD = 100;
    const zD = 2e3,
      fD = KD.E.define(),
      lD = KD.E.define(),
      hD = KD.E.define();
    class YD extends HD.n {
      constructor(DD, ED, aD) {
        super(), this.colour = DD, this.playerName = ED, this.showName = aD
      }
      toDOM() {
        const DD = document.createElement("span");
        DD.className = "cm-remote-cursor-wrapper", DD.style.borderLeftColor = this.colour;
        const ED = document.createElement("span");
        if (ED.className = "cm-remote-cursor", ED.style.borderLeftColor = this.colour, DD.appendChild(ED), this.showName) {
          const ED = document.createElement("span");
          ED.className = "cm-remote-cursor-name", ED.style.backgroundColor = this.colour, ED.textContent = this.playerName, DD.appendChild(ED)
        }
        return DD
      }
      eq(DD) {
        return this.colour === DD.colour && this.playerName === DD.playerName && this.showName === DD.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function UD(DD, ED) {
      const aD = [],
        cD = [];
      for (const [, TD] of DD) {
        const DD = ED - TD.lastMoved < zD;
        if (aD.push({
            pos: TD.head,
            decoration: HD.b.widget({
              widget: new YD(TD.colour, TD.playerName, DD),
              side: 1
            })
          }), TD.anchor !== TD.head) {
          const DD = Math.min(TD.anchor, TD.head),
            ED = Math.max(TD.anchor, TD.head);
          cD.push({
            from: DD,
            to: ED,
            decoration: HD.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${TD.colour}33`
              }
            })
          })
        }
      }
      const mD = new KD.x,
        kD = [];
      for (const TD of aD) kD.push({
        bias: 1,
        deco: TD.decoration,
        from: TD.pos,
        to: TD.pos
      });
      for (const TD of cD) kD.push({
        bias: 0,
        deco: TD.decoration,
        from: TD.from,
        to: TD.to
      });
      kD.sort(((DD, ED) => DD.from - ED.from || DD.deco.startSide - ED.deco.startSide || DD.bias - ED.bias));
      for (const TD of kD) mD.add(TD.from, TD.to, TD.deco);
      return mD.finish()
    }
    const pD = KD.F.define({
      create: () => ({
        cursors: new Map,
        AE: HD.b.none
      }),
      update(DD, ED) {
        let aD = DD.cursors,
          cD = !1;
        if (ED.docChanged) {
          const DD = new Map;
          for (const [cD, mD] of aD) DD.set(cD, {
            ...mD,
            anchor: ED.changes.mapPos(mD.anchor, 1),
            head: ED.changes.mapPos(mD.head, 1)
          });
          aD = DD, cD = !0
        }
        for (const mD of ED.effects)
          if (mD.is(fD)) {
            if (!Number.isInteger(mD.value.anchor) || !Number.isInteger(mD.value.head)) {
              console.warn(`Code Editor: ignored player ${mD.value.playerId}'s cursor at ${mD.value.anchor}-${mD.value.head}`);
              continue
            }
            const kD = ED.state.doc.length,
              TD = {
                ...mD.value,
                anchor: Math.min(mD.value.anchor, kD),
                head: Math.min(mD.value.head, kD)
              };
            aD === DD.cursors && (aD = new Map(aD)), aD.set(TD.playerId, TD), cD = !0
          } else mD.is(lD) ? aD.has(mD.value) && (aD === DD.cursors && (aD = new Map(aD)), aD.delete(mD.value), cD = !0) : mD.is(hD) && (cD = !0);
        return cD ? {
          cursors: aD,
          AE: UD(aD, Date.now())
        } : DD
      },
      provide: DD => HD.e.AE.from(DD, (DD => DD.AE))
    });
    const gD = KD.E.define(),
      ZD = HD.b.mark({
        class: "CodeInsertFlash"
      }),
      OD = KD.F.define({
        create: () => HD.b.none,
        update(DD, ED) {
          let aD = DD.map(ED.changes);
          for (const cD of ED.effects) cD.is(gD) && (aD = cD.value ? HD.b.set(ZD.range(cD.value.from, cD.value.to)) : HD.b.none);
          return aD
        },
        provide: DD => HD.e.AE.from(DD)
      }),
      dD = KD.F.define({
        create: () => !1,
        update: (DD, ED) => DD || void 0 !== ED.annotation(KD.J.userEvent) && !ED.annotation(KD.J.remote)
      }),
      DE = [OD, dD];

    function EE(DD) {
      return DD.field(dD)
    }
    const aE = KD.E.define(),
      cE = ["CodeLineFlash", "CodeLineFlashAgain"].map((DD => HD.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${DD} 1500ms ease-out`
        }
      }))),
      mE = [KD.F.define({
        create: () => HD.b.none,
        update(DD, ED) {
          let aD = DD.map(ED.changes);
          for (const cD of ED.effects)
            if (cD.is(aE)) {
              const DD = cE[aD.iter().value === cE[0] ? 1 : 0];
              aD = null === cD.value ? HD.b.none : HD.b.set(DD.range(cD.value))
            } return aD
        },
        provide: DD => HD.e.AE.from(DD)
      }), HD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.timer = void 0
        }
        update(DD) {
          DD.transactions.some((DD => DD.effects.some((DD => DD.is(aE) && null !== DD.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: aE.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      kE = 3e4;

    function TE(DD, ED) {
      const aD = (0, TD.useRef)(null);
      (0, TD.useEffect)((() => {
        var DD;
        (null === (DD = aD.current) || void 0 === DD ? void 0 : DD.path) !== ED && (aD.current = null)
      }), [ED]);
      const cD = DD => {
        var cD;
        const mD = aD.current;
        if (null === DD || void 0 === DD || !DD.dom.isConnected || !mD || mD.path !== ED) return;
        aD.current = null;
        const {
          Dy: TD
        } = mD;
        if (TD && null !== TD.text && performance.now() - TD.at < kE) {
          const ED = function(DD, ED) {
            if (DD === ED) return null;
            const aD = Math.min(DD.length, ED.length);
            let cD = 0;
            for (; cD < aD && DD[cD] === ED[cD];) cD++;
            let mD = 0;
            for (; mD < aD - cD && DD[DD.length - 1 - mD] === ED[ED.length - 1 - mD];) mD++;
            return {
              from: cD,
              to: DD.length - mD,
              insert: ED.slice(cD, ED.length - mD)
            }
          }(DD.state.doc.toString(), TD.text);
          null !== ED && DD.dispatch({
            changes: ED,
            userEvent: TD.placed ? "input" : void 0
          })
        }
        const {
          doc: vD
        } = DD.state, nD = vD.line(Math.min(Math.max(mD.line, 1), vD.lines)), sD = nD.from + Math.min(null !== (cD = mD.column) && void 0 !== cD ? cD : 0, nD.length), ID = [kD.e.scrollIntoView(sD, {
          y: "center"
        }), ...TD ? [] : [aE.of(nD.from)]];
        DD.dispatch({
          selection: {
            anchor: sD
          },
          effects: ID,
          userEvent: null !== TD && void 0 !== TD && TD.placed ? "select" : void 0
        }), !1 !== (null === TD || void 0 === TD ? void 0 : TD.focused) && DD.focus()
      };
      return (0, AD.e)("CodeEditorGoToLine", (ED => {
        aD.current = ED, cD(DD.current)
      })), (0, AD.e)("CodeEditorKeepEdits", (() => {
        const cD = DD.current;
        if (null === cD || !cD.dom.isConnected || null === ED) return;
        const {
          doc: mD,
          selection: kD
        } = cD.state, {
          head: TD
        } = kD.main, vD = mD.lineAt(TD), nD = {
          text: (0, tD.o)(cD.state).length > 0 ? mD.toString() : null,
          at: performance.now(),
          focused: cD.hasFocus,
          placed: EE(cD.state)
        };
        aD.current = {
          path: ED,
          line: vD.number,
          column: TD - vD.from,
          Dy: nD
        }
      })), DD => {
        var mD;
        const kD = aD.current;
        !1 === (null === kD || void 0 === kD || null === (mD = kD.Dy) || void 0 === mD ? void 0 : mD.focused) && kD.path === ED || DD.focus(), cD(DD)
      }
    }
    var vE = aD(5024),
      nE = aD(1522);

    function sE(DD, ED) {
      const {
        t: aD
      } = (0, nE.H)();
      (0, AD.e)("CodeEditorInsertText", (cD => {
        let {
          text: mD,
          focus: kD
        } = cD;
        const TD = DD.current,
          vD = null !== TD && void 0 !== TD && TD.dom.isConnected ? function(DD, ED) {
            if (!EE(DD)) return null;
            const {
              from: aD,
              to: cD
            } = DD.selection.main, mD = aD + ED.length;
            return {
              changes: {
                from: aD,
                to: cD,
                insert: ED
              },
              selection: {
                anchor: mD
              },
              effects: [HD.e.scrollIntoView(mD, {
                y: "center"
              }), gD.of({
                from: aD,
                to: mD
              })],
              userEvent: "input"
            }
          }(TD.state, mD) : null;
        null !== TD && null !== vD ? (TD.dispatch(vD), kD && TD.focus(), setTimeout((() => {
          TD.dom.isConnected && TD.dispatch({
            effects: gD.of(null)
          })
        }), 1500)) : (0, vE.j)(mD).then((() => {
          ED({
            message: aD("codeEditorWorld:pickCopied", {
              coords: mD
            }),
            type: "success"
          })
        }), (DD => {
          console.error("Pick could not copy the coordinates", DD), ED({
            message: aD("codeEditorWorld:pickPlaceCursor", {
              coords: mD
            }),
            type: "warning"
          })
        }))
      }))
    }
    var IE = aD(43357);

    function uE(DD, ED) {
      var aD;
      if ("ExportDeclaration" === DD.name) {
        var cD;
        const aD = null !== (cD = DD.getChild("FunctionDeclaration")) && void 0 !== cD ? cD : DD.getChild("VariableDeclaration");
        return aD ? uE(aD, ED) : []
      }
      if ("FunctionDeclaration" === DD.name || "VariableDeclaration" === DD.name) return DD.getChildren("VariableDefinition");
      const mD = "ExpressionStatement" === DD.name ? null === (aD = DD.getChild("AssignmentExpression")) || void 0 === aD ? void 0 : aD.firstChild : null;
      return "VariableName" === (null === mD || void 0 === mD ? void 0 : mD.name) ? [mD] : "MemberExpression" === (null === mD || void 0 === mD ? void 0 : mD.name) && "globalThis." === ED(mD.from, mD.from + 11) && mD.lastChild ? [mD.lastChild] : []
    }
    var yE = aD(43256);
    const SE = 3e3;

    function CE(DD) {
      return DD >= 10 ? 5 * Math.round(DD / 5) : Math.max(1, Math.round(DD))
    }

    function FE(DD) {
      return DD < 10 ? Math.round(10 * DD) / 10 : DD < 1e3 ? Math.round(DD) : 100 * Math.round(DD / 100)
    }

    function jE(DD) {
      const ED = Math.floor(DD / 1e3);
      return ED < 60 ? {
        unit: "s",
        count: ED
      } : {
        unit: "min",
        count: Math.floor(ED / 60)
      }
    }
    var VE = aD(10296),
      eE = aD(1559);

    function bE(DD, ED) {
      return (0, nE.z)(eE.g.get().getCurrentLanguageCode(), DD, ED)
    }

    function WE() {
      return eE.g.get().getCurrentLanguageCode() === eE.e.ENGLISH ? VE.l : new Map
    }

    function wE(DD, ED) {
      let {
        agoMs: aD
      } = DD;
      if (null === aD || aD < 1e3) return ED("codeEditorWhatRan:justNow");
      const {
        unit: cD,
        count: mD
      } = jE(aD);
      return ED("s" === cD ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(mD)
      })
    }

    function ME(DD, ED) {
      let {
        errors: aD
      } = DD;
      return 1 === aD ? ED("codeEditorConsole:activityErrorsOne") : ED("codeEditorConsole:activityErrors", {
        count: String(aD)
      })
    }

    function AE(DD, ED) {
      let {
        ms: aD
      } = DD;
      const cD = FE(aD);
      return cD < 1e3 ? ED("codeEditorWhatRan:msTotal", {
        ms: String(cD)
      }) : ED("codeEditorWhatRan:secondsTotal", {
        seconds: (cD / 1e3).toFixed(1)
      })
    }

    function PE(DD, ED) {
      let aD;
      return "waiting" === DD.state ? ED("codeEditorWhatRan:notYet") : (aD = "running" === DD.state ? ED("codeEditorWhatRan:running", {
        count: String(CE(DD.perSecond))
      }) : 1 === DD.runs ? ED("codeEditorWhatRan:ranOnce", {
        ago: wE(DD, ED)
      }) : ED("codeEditorWhatRan:ranTimes", {
        count: String(DD.runs),
        ago: wE(DD, ED)
      }), aD = ED("codeEditorWhatRan:withTotal", {
        label: aD,
        total: AE(DD, ED)
      }), DD.errors > 0 ? ED("codeEditorWhatRan:withErrors", {
        label: aD,
        errors: ME(DD, ED)
      }) : aD)
    }

    function NE(DD, ED, aD) {
      const cD = aD.get(DD);
      return void 0 === cD ? ED("codeEditorWhatRan:waitsForUnknown") : ED("codeEditorWhatRan:waitsFor", {
        when: cD
      })
    }
    const GE = 1e3,
      tE = 3e3,
      KE = KD.E.define(),
      HE = KD.F.define({
        create: () => null,
        update(DD, ED) {
          for (const aD of ED.effects) aD.is(KE) && (DD = aD.value);
          return DD
        }
      });

    function QE(DD) {
      var ED;
      return JSON.stringify(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.map((DD => {
        let {
          callback: ED,
          state: aD,
          runs: cD,
          errors: mD,
          ms: kD,
          fresh: TD,
          perSecond: vD,
          agoMs: nD
        } = DD;
        return [ED, aD, cD, mD, FE(kD), TD, CE(vD), null === nD ? null : jE(nD)]
      }))) && void 0 !== ED ? ED : null)
    }

    function rE(DD) {
      var ED;
      let {
        source: aD,
        now: cD
      } = DD;
      const {
        activity: mD,
        runs: kD
      } = aD.getState();
      return null === mD || "notStarted" === (null === (ED = (0, IE.h)(kD)) || void 0 === ED ? void 0 : ED.verdict) ? null : function(DD, ED) {
        const aD = Math.max(1, DD.windowMs / 1e3);
        return DD.callbacks.filter((DD => {
          let {
            callback: ED
          } = DD;
          return ED !== yE.g
        })).map((DD => {
          let {
            callback: cD,
            runs: mD,
            recentRuns: kD,
            errors: TD,
            ms: vD,
            lastRanAt: nD
          } = DD;
          const sD = null === nD ? null : Math.max(0, ED - nD),
            ID = kD / aD;
          let uD = "waiting";
          return null !== sD && (uD = ID > 1 ? "running" : "ran"), {
            callback: cD,
            state: uD,
            runs: mD,
            errors: TD,
            ms: vD,
            fresh: null !== sD && sD <= SE,
            perSecond: ID,
            agoMs: sD
          }
        }))
      }(mD, cD())
    }

    function qE(DD) {
      return HD.k.fromClass(class {
        constructor(ED) {
          this.view = ED, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = QE(ED.state.field(HE)), this.unsubscribe = DD.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), GE)
        }
        refresh() {
          let ED = rE(DD);
          const aD = this.view.state.field(HE);
          null === ED && null !== aD ? (this.clearedAt ??= DD.now(), DD.now() - this.clearedAt < tE && (ED = aD)) : this.clearedAt = null;
          const cD = QE(ED);
          cD !== this.shown && (this.shown = cD, this.view.dispatch({
            effects: KE.of(ED)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class BE extends HD.n {
      constructor(DD, ED) {
        super(), this.text = DD, this.className = ED
      }
      eq(DD) {
        return DD.text === this.text && DD.className === this.className
      }
      toDOM() {
        const DD = document.createElement("span");
        return DD.className = this.className, DD.textContent = this.text, DD
      }
    }
    class JE extends HD.n {
      constructor(DD, ED) {
        super(), this.title = DD, this.text = ED
      }
      eq(DD) {
        return DD.title === this.title && DD.text === this.text
      }
      toDOM() {
        const DD = document.createElement("div");
        DD.className = "WhatRanWaitingBox";
        const ED = document.createElement("strong");
        return ED.textContent = this.title, DD.append(ED, ` ${this.text}`), DD
      }
    }

    function RE(DD) {
      let {
        state: ED,
        fresh: aD,
        errors: cD
      } = DD;
      return `WhatRan-${ED}${aD?" WhatRanFresh":""}${cD>0?" WhatRanErrors":""}`
    }

    function XE(DD, ED) {
      let {
        translate: aD,
        plainWords: cD
      } = ED;
      const mD = DD.field(HE);
      if (null === mD) return HD.b.none;
      const kD = new Map(mD.map((DD => [DD.callback, DD]))),
        TD = (ED, aD) => DD.sliceDoc(ED, aD),
        vD = cD(),
        nD = [];
      for (const {
          callback: sD,
          from: ID,
          to: uD
        }
        of
        function(DD, ED, aD) {
          const cD = new Map;
          for (let mD = DD.topNode.firstChild; null !== mD; mD = mD.nextSibling)
            for (const DD of uE(mD, ED)) {
              const kD = ED(DD.from, DD.to);
              aD.has(kD) && (cD.delete(kD), cD.set(kD, {
                callback: kD,
                from: mD.from,
                to: mD.to
              }))
            }
          return [...cD.values()]
        }((0, LD.ub)(DD), TD, new Set(kD.keys()))) {
        const ED = kD.get(sD),
          cD = RE(ED),
          mD = HD.b.line({
            class: `WhatRanLine ${cD}`
          }),
          TD = DD.doc.lineAt(ID),
          yD = DD.doc.lineAt(uD);
        for (let aD = TD.number; aD <= yD.number; aD++) nD.push(mD.range(DD.doc.line(aD).from));
        const SD = new BE(PE(ED, aD), `WhatRanLabel ${cD}`);
        if (nD.push(HD.b.widget({
            widget: SD,
            side: 1
          }).range(TD.to)), "waiting" === ED.state) {
          const DD = new JE(aD("codeEditorWhatRan:waitingTitle"), NE(sD, aD, vD));
          nD.push(HD.b.widget({
            widget: DD,
            block: !0,
            side: 2
          }).range(TD.to))
        }
      }
      return HD.b.set(nD, !0)
    }

    function oE(DD) {
      return KD.F.define({
        create: ED => XE(ED, DD),
        update: (ED, aD) => aD.state.field(HE) !== aD.startState.field(HE, !1) || aD.docChanged || (0, LD.ub)(aD.state) !== (0, LD.ub)(aD.startState) ? XE(aD.state, DD) : ED,
        provide: DD => HD.e.AE.from(DD)
      })
    }
    var LE = aD(55552);
    const xE = "#e45649",
      iE = "#383a42",
      zE = "#696c77",
      fE = "#986801",
      lE = "#e5e5e6",
      hE = "#fafafa",
      YE = "#eaeaeb",
      UE = "#526fff",
      pE = HD.e.theme({
        "&": {
          color: iE,
          backgroundColor: hE
        },
        ".cm-content": {
          caretColor: UE
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: UE
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: iE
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
          backgroundColor: hE,
          color: zE,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lE
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: YE
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: YE,
          borderBottomColor: YE
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lE,
            color: iE
          }
        }
      }, {
        dark: !1
      }),
      gE = LD.e.define([{
        tag: LE.j.keyword,
        color: "#a626a4"
      }, {
        tag: [LE.j.name, LE.j.deleted, LE.j.character, LE.j.propertyName, LE.j.macroName],
        color: xE
      }, {
        tag: [LE.j.function(LE.j.variableName), LE.j.labelName],
        color: "#4078f2"
      }, {
        tag: [LE.j.color, LE.j.constant(LE.j.name), LE.j.standard(LE.j.name)],
        color: fE
      }, {
        tag: [LE.j.definition(LE.j.name), LE.j.separator],
        color: iE
      }, {
        tag: [LE.j.typeName, LE.j.className, LE.j.number, LE.j.changed, LE.j.annotation, LE.j.modifier, LE.j.self, LE.j.namespace],
        color: "#c18401"
      }, {
        tag: [LE.j.operator, LE.j.operatorKeyword, LE.j.url, LE.j.escape, LE.j.regexp, LE.j.link, LE.j.special(LE.j.string)],
        color: "#0184bc"
      }, {
        tag: [LE.j.meta, LE.j.comment],
        color: zE
      }, {
        tag: LE.j.strong,
        fontWeight: "bold"
      }, {
        tag: LE.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: LE.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: LE.j.link,
        color: zE,
        textDecoration: "underline"
      }, {
        tag: LE.j.heading,
        fontWeight: "bold",
        color: xE
      }, {
        tag: [LE.j.atom, LE.j.bool, LE.j.special(LE.j.variableName)],
        color: fE
      }, {
        tag: [LE.j.processingInstruction, LE.j.string, LE.j.inserted],
        color: "#50a14f"
      }, {
        tag: LE.j.invalid,
        color: "#000000"
      }]),
      ZE = [pE, (0, LD.pb)(gE)];
    var OE = aD(43381),
      dE = aD(55655);
    const Da = kD.h.define(),
      Ea = kD.l.define({
        create: () => !1,
        update(DD, ED) {
          for (const aD of ED.effects) aD.is(Da) && (DD = aD.value);
          return DD
        }
      }),
      aa = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ca(DD, ED) {
      return [Ea, kD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.onDown = DD => {
            const ED = DD.target instanceof Element && null !== DD.target.closest(".cm-tooltip");
            0 !== DD.button || ED || this.view.state.field(Ea) || this.view.dispatch({
              effects: Da.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ea) && this.view.dispatch({
              effects: Da.of(!1)
            })
          }, DD.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), kD.s.compute(["selection", Ea], (aD => function(DD, ED, aD) {
        const cD = DD.selection.main;
        return cD.empty || DD.field(Ea) || DD.sliceDoc(cD.from, cD.to).trim().length < 2 ? null : {
          pos: cD.from,
          above: !0,
          create: DD => {
            const cD = document.createElement("div");
            cD.className = "CodeSelectionActions", cD.setAttribute("role", "toolbar"), cD.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: mD,
                label: kD
              }
              of aa) {
              if (!aD && "explain" !== mD) continue;
              const TD = document.createElement("button");
              TD.type = "button", TD.textContent = kD, "change" !== mD && (TD.title = dE.d, TD.dataset.asksAi = "true"), TD.addEventListener("mousedown", (DD => {
                DD.preventDefault()
              })), TD.addEventListener("click", (() => {
                const aD = DD.state.selection.main;
                if (aD.empty) return;
                const cD = {
                  action: mD,
                  path: ED,
                  fromLine: DD.state.doc.lineAt(aD.from).number,
                  toLine: DD.state.doc.lineAt(aD.to > aD.from && DD.state.doc.lineAt(aD.to).from === aD.to ? aD.to - 1 : aD.to).number,
                  text: DD.state.sliceDoc(aD.from, aD.to)
                };
                qD.l.Ou("WorldCodeAiSelection", cD), DD.dispatch({
                  selection: {
                    anchor: aD.to
                  }
                })
              })), cD.appendChild(TD)
            }
            return {
              dom: cD
            }
          }
        }
      }(aD, DD, ED)))]
    }
    var ma = aD(43352);
    const ka = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Ta = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function va(DD, ED) {
      const aD = DD[ED];
      let cD = "",
        mD = !1,
        kD = ED + 1;
      for (; kD < DD.length && DD[kD] !== aD && ("`" === aD || "\n" !== DD[kD]);)
        if ("\\" !== DD[kD]) "`" === aD && "$" === DD[kD] && "{" === DD[kD + 1] && (mD = !0), mD || (cD += DD[kD]), kD++;
        else {
          var TD;
          const ED = null !== (TD = DD[kD + 1]) && void 0 !== TD ? TD : "";
          var vD;
          mD || (cD += null !== (vD = Ta[ED]) && void 0 !== vD ? vD : ED), kD += 2
        } return {
        end: kD + 1,
        text: cD,
        dynamic: mD
      }
    }

    function na(DD) {
      const ED = [],
        aD = new Map,
        cD = [];
      let mD = 1,
        kD = 0;
      for (; kD < DD.length;) {
        const vD = DD[kD];
        if ("\n" === vD) mD++, kD++;
        else if ("/" === vD && "/" === DD[kD + 1]) kD = DD.indexOf("\n", kD), kD = -1 === kD ? DD.length : kD;
        else if ("/" === vD && "*" === DD[kD + 1]) {
          const ED = DD.indexOf("*/", kD + 2),
            aD = -1 === ED ? DD.length : ED + 2;
          mD += DD.slice(kD, aD).split("\n").length - 1, kD = aD
        } else if ("'" === vD || '"' === vD || "`" === vD) {
          const {
            end: ED
          } = va(DD, kD);
          mD += DD.slice(kD, ED).split("\n").length - 1, kD = ED
        } else if ("{" === vD) cD.push(kD++);
        else if ("}" === vD) {
          const DD = cD.pop();
          void 0 !== DD && aD.set(DD, kD), kD++
        } else {
          var TD;
          ka.lastIndex = kD;
          if (!(/[\w$.]/.test(null !== (TD = DD[kD - 1]) && void 0 !== TD ? TD : "") ? null : ka.exec(DD))) {
            kD++;
            continue
          }
          const aD = ka.lastIndex,
            cD = DD[aD],
            vD = "'" === cD || '"' === cD || "`" === cD ? va(DD, aD).text : "";
          ED.push({
            pos: kD,
            line: mD,
            literal: "" === vD ? null : vD
          }), kD = aD
        }
      }
      return {
        code: DD,
        logCalls: ED,
        closingBrace: aD
      }
    }

    function sa(DD, ED) {
      const aD = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${cD=ED,cD.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var cD;
      const mD = [...DD.matchAll(aD)];
      if (1 !== mD.length) return;
      const {
        index: kD
      } = mD[0];
      return {
        line: DD.slice(0, kD).split("\n").length,
        index: kD,
        end: kD + mD[0][0].length
      }
    }

    function Ia(DD, ED) {
      var aD;
      return null === (aD = sa(DD, ED)) || void 0 === aD ? void 0 : aD.line
    }

    function ua(DD, ED) {
      const aD = sa(DD.code, ED);
      if (!aD) return;
      const cD = DD.code.indexOf("\n", DD.code.indexOf("\n", aD.end) + 1),
        mD = -1 === cD ? DD.code.length : cD;
      for (const [kD, TD] of DD.closingBrace)
        if (kD >= aD.end && kD < mD) return {
          from: kD,
          to: TD
        }
    }

    function ya(DD, ED, aD, cD) {
      const mD = new Map;
      for (const TD of new Set([...cD, aD])) {
        const ED = ua(DD, TD);
        ED && mD.set(TD, ED)
      }
      if (aD !== yE.g && !mD.has(aD)) return;
      const kD = DD.logCalls.filter((DD => {
        if (null !== DD.literal && !ED.startsWith(`"${DD.literal}`)) return !1;
        for (const [ED, cD] of mD)
          if (ED !== aD && DD.pos > cD.from && DD.pos < cD.to) return !1;
        return !0
      }));
      return 1 === kD.length ? kD[0].line : void 0
    }

    function Sa(DD) {
      var ED;
      const aD = DD.runs.at(-1);
      return "pending" === (null === aD || void 0 === aD ? void 0 : aD.verdict) ? null : null !== (ED = null === aD || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : 0
    }

    function Ca(DD, ED) {
      return "notStarted" === DD.kind || "notStarted" !== (null === ED || void 0 === ED ? void 0 : ED.verdict) && ("error" === DD.kind || "log" === DD.kind)
    }

    function Fa(DD, ED, aD) {
      const cD = (0, yE.m)(DD.kind);
      return {
        line: ED,
        kind: cD ? "error" : "log",
        anchor: aD,
        ...void 0 !== DD.callback ? {
          callback: DD.callback
        } : {},
        text: cD ? (0, ma.d)(DD.text).text : DD.text,
        raw: DD.text,
        count: DD.count,
        lastAt: DD.lastAt,
        emptyValue: cD && /\b(?:undefined|null)\b/.test(DD.text),
        entryIds: [DD.id]
      }
    }

    function ja(DD) {
      return ("error" === DD.kind ? 2 : 0) + ("line" === DD.anchor ? 1 : 0)
    }

    function Va(DD, ED, aD, cD) {
      var mD;
      const kD = DD.runs.at(-1),
        TD = null !== (mD = null === kD || void 0 === kD ? void 0 : kD.callbacks) && void 0 !== mD ? mD : [],
        vD = new Map,
        nD = DD => {
          const ED = vD.get(DD.line);
          vD.set(DD.line, ED ? function(DD, ED) {
            const [aD, cD] = ja(ED) > ja(DD) || ja(ED) === ja(DD) && ED.lastAt >= DD.lastAt ? [ED, DD] : [DD, ED];
            return {
              ...aD,
              count: aD.kind === cD.kind ? aD.count + cD.count : aD.count,
              lastAt: Math.max(aD.lastAt, cD.lastAt),
              entryIds: [...aD.entryIds, ...cD.entryIds]
            }
          }(ED, DD) : DD)
        };
      let sD;
      for (const ID of function(DD) {
          const ED = Sa(DD);
          return DD.entries.filter((DD => DD.runId === ED))
        }(DD)) {
        if (!Ca(ID, kD) || !((0, yE.m)(ID.kind) ? cD.errors : cD.logs)) continue;
        if (ID.location) {
          ID.location.path === ED && nD(Fa(ID, ID.location.line, "line"));
          continue
        }
        const DD = ID.codeBlock && ED === OE.c ? yE.g : ID.callback;
        if (void 0 === DD) continue;
        if ("log" === ID.kind) {
          sD ??= na(aD);
          const ED = ya(sD, ID.text, DD, TD);
          void 0 !== ED && nD(Fa(ID, ED, "line"));
          continue
        }
        const mD = DD === yE.g ? void 0 : Ia(aD, DD);
        void 0 !== mD && nD(Fa(ID, mD, "callback"))
      }
      return [...vD.values()].sort(((DD, ED) => DD.line - ED.line))
    }

    function ea(DD, ED) {
      return (0, nE.z)(eE.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${DD}`, ED)
    }

    function ba(DD, ED, aD) {
      const cD = document.createElement(DD);
      return cD.className = ED, aD.appendChild(cD), cD
    }
    class Wa {
      constructor(DD) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const ED = ba("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = ba("strong", "cm-codeNotePopoverTitle", ED);
        const aD = ba("button", "cm-codeNotePopoverClose", ED);
        aD.type = "button", aD.textContent = "\xd7", aD.setAttribute("aria-label", ea("close")), aD.addEventListener("mousedown", (DD => {
          DD.preventDefault()
        })), aD.addEventListener("click", DD), this.value = ba("pre", "cm-codeNotePopoverValue", this.dom), this.count = ba("div", "cm-codeNotePopoverCount", this.dom), this.where = ba("div", "cm-codeNotePopoverWhere", this.dom), this.stale = ba("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = ea("stale"), this.raw = ba("details", "cm-codeNotePopoverRaw", this.dom), ba("summary", "", this.raw).textContent = ea("raw"), this.rawText = ba("pre", "", this.raw)
      }
      show(DD) {
        var ED;
        const aD = "error" === DD.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", aD), this.title.textContent = aD ? DD.text : ea("logTitle"), this.value.hidden = aD, this.value.textContent = aD ? "" : DD.text, this.count.hidden = DD.count < 2, this.count.textContent = ea(aD ? "happened" : "printed", {
          count: String(DD.count)
        }), this.where.textContent = ea(function(DD) {
          return "log" === DD.kind ? "whereLog" : "callback" === DD.anchor ? "whereCallback" : DD.emptyValue ? "whereEmpty" : "whereLine"
        }(DD), {
          callback: null !== (ED = DD.callback) && void 0 !== ED ? ED : ""
        }), this.stale.hidden = !DD.stale, this.raw.hidden = !aD || DD.raw === DD.text, this.rawText.textContent = DD.raw
      }
    }
    const wa = 3,
      Ma = 250,
      Aa = new WeakMap,
      Pa = KD.E.define(),
      Na = KD.E.define();

    function Ga(DD, ED, aD) {
      return ED.notes.flatMap((cD => {
        const mD = function(DD, ED, aD) {
          if (aD < 1 || aD > DD.lines) return null;
          const {
            from: cD,
            to: mD
          } = DD.line(aD);
          return {
            pos: ED.mapPos(cD, 1),
            stale: !1 !== ED.touchesRange(cD, mD)
          }
        }(ED.ran, ED.changes, cD.line);
        return mD ? [{
          ...cD,
          path: DD,
          lineNow: aD.lineAt(mD.pos).number,
          stale: mD.stale || ED.lostEdits
        }] : []
      }))
    }

    function ta(DD) {
      return JSON.stringify(DD.map((DD => {
        let {
          line: ED,
          kind: aD,
          anchor: cD,
          count: mD,
          text: kD
        } = DD;
        return [ED, aD, cD, mD, kD]
      })))
    }
    class Ka extends HD.n {
      constructor(DD, ED) {
        super(), this.note = DD, this.toggle = ED
      }
      eq(DD) {
        const [ED, aD] = [this.note, DD.note];
        return ED.line === aD.line && ED.kind === aD.kind && ED.anchor === aD.anchor && ED.text === aD.text && ED.count === aD.count && ED.stale === aD.stale
      }
      toDOM() {
        const {
          note: DD
        } = this, ED = document.createElement("span");
        ED.className = `cm-codeNoteChip cm-codeNote-${DD.kind}`, ED.classList.toggle("cm-codeNoteSomewhere", "callback" === DD.anchor), ED.classList.toggle("cm-codeNoteStale", DD.stale), ED.setAttribute("role", "button"), ED.title = DD.text;
        const aD = document.createElement("span");
        if (aD.className = "cm-codeNoteChipText", aD.textContent = function(DD) {
            return "log" === DD.kind ? DD.text : (0, ma.d)(DD.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(DD), ED.appendChild(aD), DD.count > 1) {
          const aD = document.createElement("span");
          aD.className = "cm-codeNoteChipCount", aD.textContent = `\xd7${DD.count}`, ED.appendChild(aD)
        }
        return ED.addEventListener("mousedown", (DD => {
          DD.preventDefault()
        })), ED.addEventListener("click", (() => {
          this.toggle(DD.line)
        })), ED
      }
    }
    class Ha extends HD.h {
      constructor(DD) {
        super(), this.note = DD
      }
      eq(DD) {
        var ED, aD, cD, mD, kD, TD;
        return (null === (ED = this.note) || void 0 === ED ? void 0 : ED.kind) === (null === (aD = DD.note) || void 0 === aD ? void 0 : aD.kind) && (null === (cD = this.note) || void 0 === cD ? void 0 : cD.anchor) === (null === (mD = DD.note) || void 0 === mD ? void 0 : mD.anchor) && (null === (kD = this.note) || void 0 === kD ? void 0 : kD.stale) === (null === (TD = DD.note) || void 0 === TD ? void 0 : TD.stale)
      }
      toDOM() {
        const DD = document.createElement("span"),
          {
            note: ED
          } = this;
        return DD.className = ED ? `cm-codeNoteDot cm-codeNote-${ED.kind}` : "cm-codeNoteDot", DD.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === ED || void 0 === ED ? void 0 : ED.anchor)), DD.classList.toggle("cm-codeNoteStale", !0 === (null === ED || void 0 === ED ? void 0 : ED.stale)), DD
      }
    }

    function Qa(DD, ED, aD) {
      var cD;
      if (!ED.errors && !ED.logs) return [];
      const mD = null !== (cD = Aa.get(aD)) && void 0 !== cD ? cD : new Map;
      Aa.set(aD, mD);
      const kD = KD.F.define({
          create(cD) {
            const kD = aD.getState(),
              TD = Sa(kD),
              vD = mD.get(DD),
              nD = {
                ran: cD.doc,
                changes: KD.ChangeSet.empty(cD.doc.length),
                lostEdits: !1
              };
            let sD = nD;
            vD && vD.runKey === TD && (sD = vD.changes.apply(vD.ran).eq(cD.doc) ? vD : {
              ...nD,
              lostEdits: !0
            });
            const ID = null === TD ? [] : Va(kD, DD, sD.ran.toString(), ED),
              uD = {
                runKey: TD,
                ran: sD.ran,
                changes: sD.changes,
                lostEdits: sD.lostEdits,
                notes: ID,
                openLine: null
              };
            return {
              ...uD,
              placed: Ga(DD, uD, cD.doc)
            }
          },
          update(ED, aD) {
            let cD = ED;
            aD.docChanged && (cD = {
              ...cD,
              changes: cD.changes.compose(aD.changes)
            });
            for (const DD of aD.effects)
              if (DD.is(Pa)) {
                const {
                  runKey: ED,
                  notes: mD
                } = DD.value, kD = ED !== cD.runKey;
                kD && null !== cD.runKey && (cD = {
                  ...cD,
                  ran: aD.state.doc,
                  changes: KD.ChangeSet.empty(aD.state.doc.length),
                  lostEdits: !1
                }), cD = {
                  ...cD,
                  runKey: ED,
                  notes: mD,
                  openLine: kD ? null : cD.openLine
                }
              } else DD.is(Na) && (cD = {
                ...cD,
                openLine: DD.value
              });
            return cD === ED ? ED : {
              ...cD,
              placed: Ga(DD, cD, aD.state.doc)
            }
          },
          provide: DD => HD.cb.compute([DD], (ED => {
            const {
              openLine: aD,
              placed: cD
            } = ED.field(DD), mD = cD.find((DD => DD.line === aD));
            return mD ? {
              pos: ED.doc.line(mD.lineNow).to,
              above: !1,
              create: vD(mD.line)
            } : null
          }))
        }),
        TD = new Map;

      function vD(DD) {
        let ED = TD.get(DD);
        return ED || (ED = ED => {
          const aD = new Wa((() => {
              ED.dispatch({
                effects: Na.of(null)
              })
            })),
            cD = ED => {
              const cD = ED.field(kD).placed.find((ED => ED.line === DD));
              cD && aD.show(cD)
            };
          return cD(ED.state), {
            dom: aD.dom,
            update: DD => {
              cD(DD.state)
            }
          }
        }, TD.set(DD, ED)), ED
      }
      const nD = HD.k.fromClass(class {
        constructor(DD) {
          this.view = DD, this.AE = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = DD => {
            const ED = this.view.state.field(kD).openLine;
            this.view.dispatch({
              effects: Na.of(ED === DD ? null : DD)
            })
          }, this.AE = this.chips(), this.unsubscribe = aD.subscribe((() => {
            this.schedule()
          }))
        }
        update(ED) {
          const aD = ED.state.field(kD);
          (ED.docChanged || ED.viewportChanged || ED.startState.field(kD) !== aD) && (this.AE = this.chips()), ED.docChanged && this.schedule(), mD.set(DD, aD)
        }
        destroy() {
          var DD;
          window.clearTimeout(null !== (DD = this.timer) && void 0 !== DD ? DD : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: DD
          } = this.view, ED = [... function(DD, ED, aD) {
            const cD = DD.filter(ED).sort(((DD, ED) => ja(ED) - ja(DD) || DD.line - ED.line));
            return new Set(cD.slice(0, aD))
          }(DD.field(kD).placed, (ED => {
            const {
              from: aD,
              to: cD
            } = DD.doc.line(ED.lineNow);
            return this.view.YED.some((DD => DD.from <= cD && DD.to >= aD))
          }), wa)].map((ED => HD.b.widget({
            widget: new Ka(ED, this.toggle),
            side: 1
          }).range(DD.doc.line(ED.lineNow).to)));
          return HD.b.set(ED, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), Ma))
        }
        refresh() {
          const cD = aD.getState(),
            mD = Sa(cD),
            TD = this.view.state.field(kD),
            vD = mD !== TD.runKey && null !== TD.runKey ? this.view.state.doc : TD.ran,
            nD = null === mD ? [] : Va(cD, DD, vD.toString(), ED);
          mD === TD.runKey && ta(nD) === ta(TD.notes) || this.view.dispatch({
            effects: Pa.of({
              runKey: mD,
              notes: nD
            })
          })
        }
      }, {
        provide: DD => HD.e.AE.of((ED => {
          var aD, cD;
          return null !== (aD = null === (cD = ED.plugin(DD)) || void 0 === cD ? void 0 : cD.AE) && void 0 !== aD ? aD : HD.b.none
        }))
      });
      return [kD, nD, (0, HD.C)({
        class: "cm-codeNotesGutter",
        markers: DD => {
          const {
            doc: ED
          } = DD.state, aD = DD.state.field(kD).placed.map((DD => new Ha(DD).range(ED.line(DD.lineNow).from)));
          return KD.z.of(aD, !0)
        },
        initialSpacer: () => new Ha(null),
        domEventHandlers: {
          mousedown: (DD, ED, aD) => {
            const cD = ((DD, ED) => {
              const {
                placed: aD,
                openLine: cD
              } = DD.state.field(kD), mD = aD.find((DD => DD.lineNow === ED));
              return !!mD && (DD.dispatch({
                effects: Na.of(cD === mD.line ? null : mD.line)
              }), !0)
            })(DD, DD.state.doc.lineAt(ED.from).number);
            return cD && aD.preventDefault(), cD
          }
        }
      })]
    }
    var ra = aD(43335);

    function qa(DD, ED, aD) {
      const cD = aD || "\n",
        mD = DD.getSourceFile(ED);
      (null === mD || void 0 === mD ? void 0 : mD.text) !== cD && (mD && DD.deleteFile(ED), DD.createFile(ED, cD))
    }
    const Ba = new WeakMap;

    function Ja(DD, ED) {
      let aD;
      const cD = new Map;
      return mD => {
        var kD, TD, vD;
        null === (kD = aD) || void 0 === kD || kD.disconnect(), aD = new Xa;
        const nD = aD.whenVisible,
          sD = DD.languageService.getCompletionsAtPosition(ED, mD.pos, {}),
          ID = DD.getSourceFile(ED);
        if (!sD) return {
          from: mD.pos,
          options: []
        };
        let uD = null !== (TD = null === (vD = sD.optionalReplacementSpan) || void 0 === vD ? void 0 : vD.start) && void 0 !== TD ? TD : mD.pos;
        if (!sD.optionalReplacementSpan) {
          const DD = mD.state.doc.sliceString(0, mD.pos);
          for (; uD > 0 && /[\w$]/.test(DD[uD - 1]);) uD--
        }
        const yD = sD.entries.filter((DD => DD.kind !== FD().ScriptElementKind.warning));
        return {
          from: uD,
          options: yD.map((aD => {
            var kD, TD, vD, sD;
            const yD = null !== (kD = null === (TD = aD.replacementSpan) || void 0 === TD ? void 0 : TD.start) && void 0 !== kD ? kD : uD,
              SD = aD.replacementSpan ? aD.replacementSpan.start + aD.replacementSpan.length : mD.pos,
              CD = null !== (vD = aD.insertText) && void 0 !== vD ? vD : aD.name;
            let jD;
            const VD = () => (jD || DD.getSourceFile(ED) !== ID || (jD = DD.languageService.getCompletionEntryDetails(ED, mD.pos, aD.name, {}, aD.source, {}, aD.data)), jD),
              eD = {
                label: aD.name,
                info: () => {
                  var DD;
                  const ED = FD().displayPartsToString(null === (DD = VD()) || void 0 === DD ? void 0 : DD.documentation);
                  return ED ? document.createTextNode(ED) : null
                },
                apply: DD => {
                  DD.dispatch({
                    changes: {
                      from: yD,
                      to: SD,
                      insert: CD
                    },
                    selection: {
                      anchor: yD + CD.length
                    }
                  })
                }
              };
            return Ba.set(eD, {
              details: VD,
              whenVisible: nD,
              knownType: cD,
              typeKey: `${aD.name}\0${null!==(sD=aD.source)&&void 0!==sD?sD:""}`
            }), eD
          }))
        }
      }
    }
    const Ra = {
      position: 80,
      render(DD) {
        const ED = Ba.get(DD);
        if (!ED) return null;
        const aD = document.createElement("span");
        return aD.className = "cm-completionDetail", aD.textContent = ED.knownType.get(ED.typeKey) || "\xa0", ED.whenVisible(aD, (() => {
          const DD = ED.details();
          if (DD) {
            const cD = FD().displayPartsToString(DD.displayParts);
            ED.knownType.set(ED.typeKey, cD), aD.textContent = cD || "\xa0"
          }
        })), aD
      }
    };
    class Xa {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
          for (const cD of DD) {
            var ED, aD;
            if (cD.isIntersecting) null === (ED = this.observer) || void 0 === ED || ED.unobserve(cD.target), null === (aD = this.callbacks.get(cD.target)) || void 0 === aD || aD()
          }
        })), this.whenVisible = (DD, ED) => {
          this.observer ? (this.callbacks.set(DD, ED), this.observer.observe(DD)) : ED()
        }
      }
      disconnect() {
        var DD;
        null === (DD = this.observer) || void 0 === DD || DD.disconnect()
      }
    }
    var oa = aD(1435);
    const La = new Set(["(", "{", "[", "<"]),
      xa = new Set([")", "}", "]", ">"]),
      ia = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function za(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function aD(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const cD = [];
        for (const mD of DD) {
          let DD;
          DD = "punctuation" === mD.kind ? ia.text : "parameterName" === mD.kind ? ia.parameterName : ED, cD.push({
            str: mD.text,
            style: {
              color: DD,
              opacity: aD ? .5 : void 0
            }
          })
        }
        return cD
      }
      const cD = [];
      if (cD.push(...aD(DD.prefixDisplayParts, ia.text)), DD.parameters.length > 0) {
        cD.push("\n");
        for (let mD = 0; mD < DD.parameters.length; mD++) {
          const kD = DD.parameters[mD];
          cD.push("\t"), cD.push(...aD(kD.displayParts, ia.parameter, null !== ED && mD !== ED)), cD.push("\n")
        }
      }
      return cD.push(...aD(DD.suffixDisplayParts, ia.suffix)), DD.documentation && (cD.push("\n\n"), cD.push(...aD(DD.documentation, ia.docs))), cD
    }
    var fa = function(DD) {
      return DD[DD.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", DD[DD.DuplicateIdentifier = 2300] = "DuplicateIdentifier", DD
    }(fa || {});
    const la = new Set([fa.DuplicateIdentifier]),
      ha = new Set([fa.VariableDefinedElsewhere]),
      Ya = new Set([]),
      Ua = "/index.js";

    function pa(DD) {
      return "/" + DD
    }

    function ga(DD) {
      return !!DD && ((0, wD.o)(DD) || (0, wD.n)(DD))
    }

    function Za(DD, ED, aD) {
      return () => {
        let cD = [...ED.languageService.getSemanticDiagnostics(aD), ...ED.languageService.getSyntacticDiagnostics(aD)];
        return cD = cD.filter((DD => !(0, ND.L)(DD.start) && !(0, ND.L)(DD.length) && !la.has(DD.code))), DD || (cD = cD.filter((DD => !ha.has(DD.code)))), cD.map((DD => ({
          from: DD.start,
          to: DD.start + DD.length,
          message: "string" === typeof DD.messageText ? DD.messageText : DD.messageText.messageText,
          severity: Ya.has(DD.code) ? "warning" : "error"
        })))
      }
    }

    function Oa(DD) {
      return ED => {
        const aD = document.createElement("div");
        aD.className = "CodeEditorTooltip";
        let cD = !1;
        return queueMicrotask((() => {
          cD || (vD.render((0, oa.jsx)(yD.c, {
            text: DD
          }), aD), ED.requestMeasure())
        })), {
          dom: aD,
          destroy() {
            cD = !0, queueMicrotask((() => {
              vD.unmountComponentAtNode(aD)
            }))
          }
        }
      }
    }

    function da(DD, ED, aD) {
      return cD => {
        var mD;
        if (!ED) return [];
        const kD = null === (mD = cD.selection.zy[0]) || void 0 === mD ? void 0 : mD.head;
        if (void 0 === kD) return [];
        const TD = DD.languageService.getSignatureHelpItems(aD, kD, {});
        if (!TD || !TD.items.length) return [];
        const vD = TD.applicableSpan.start - TD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
          nD = TD.applicableSpan.start,
          sD = cD.doc.lineAt(kD),
          ID = sD.from,
          uD = Math.min(sD.to, kD);
        let yD, SD;
        return vD < ID ? (yD = ID, SD = uD) : (yD = vD, SD = nD), [{
          pos: yD,
          end: SD,
          above: !1,
          create: Oa(za(TD.items[0], TD.argumentIndex))
        }]
      }
    }

    function Dc(DD, ED) {
      return (aD, cD, mD) => {
        const kD = DD.languageService.getQuickInfoAtPosition(ED, cD);
        if (!kD) return [];
        const TD = kD.textSpan.start,
          vD = kD.textSpan.start + kD.textSpan.length;
        if (cD < TD || cD >= vD) return [];
        if (kD.kind === FD().ScriptElementKind.memberFunctionElement || kD.kind === FD().ScriptElementKind.variableElement && "declare" === kD.kindModifiers) {
          const DD = kD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (kD.displayParts = kD.displayParts.slice(DD));
          const ED = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            aD = kD.displayParts.findIndex((DD => "punctuation" === DD.kind && "(" === DD.text)); - 1 !== aD && (ED.prefixDisplayParts = kD.displayParts.slice(0, aD + 1), kD.displayParts = kD.displayParts.slice(aD + 1));
          const cD = kD.displayParts.findLastIndex((DD => "punctuation" === DD.kind && ")" === DD.text)); - 1 !== cD && (ED.suffixDisplayParts = kD.displayParts.slice(cD), kD.displayParts = kD.displayParts.slice(0, cD));
          let mD = 0,
            nD = [];
          for (const TD of kD.displayParts)
            if (La.has(TD.text) ? mD++ : xa.has(TD.text) && mD--, "lineBreak" !== TD.kind) {
              if ("space" === TD.kind) {
                if (0 === nD.length) continue;
                nD.push({
                  kind: "space",
                  text: " "
                })
              } else nD.push(TD);
              0 === mD && "," === TD.text && (ED.parameters.push({
                displayParts: nD
              }), nD = [])
            } return nD.length > 0 && ED.parameters.push({
            displayParts: nD
          }), ED.documentation = kD.documentation, [{
            pos: TD,
            end: vD,
            above: !0,
            create: Oa(za(ED))
          }]
        }
        const nD = [];
        for (const DD of kD.displayParts) nD.push({
          str: DD.text,
          style: {
            color: ia.text
          }
        });
        if (kD.documentation) {
          nD.push("\n\n");
          for (const DD of kD.documentation) nD.push({
            str: DD.text,
            style: {
              color: ia.docs
            }
          })
        }
        return [{
          pos: TD,
          end: vD,
          above: !0,
          create: Oa(nD)
        }]
      }
    }
    const Ec = {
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
      semicolons: FD().SemicolonPreference.Insert
    };
    const ac = kD.h.define(),
      cc = {
        lineNumbers: !0,
        tabSize: 4
      };

    function mc(DD) {
      let {
        isLobbyCode: ED,
        code: aD,
        onChange: vD,
        canEditCode: yD,
        setTemporaryMessage: CD,
        onEscape: ND,
        showTooltips: YD,
        lightMode: UD,
        collabState: gD,
        onRemoteDocChange: ZD,
        files: OD,
        activePath: dD,
        pluginName: EE,
        pluginFile: aE,
        pluginSource: cE,
        setActiveDocReplacer: kE,
        showAiHints: vE,
        canAiChangeCode: nE = yD,
        consoleStore: IE
      } = DD;
      const [uE, yE] = (0, TD.useState)(null), SE = null === gD || void 0 === gD ? void 0 : gD.version, CE = null === gD || void 0 === gD ? void 0 : gD.clientID, FE = (0, TD.useRef)({
        isLobbyCode: ED,
        files: OD,
        code: aD,
        activePath: dD
      }), jE = (0, TD.useRef)(ZD);
      jE.current = ZD;
      const VE = (0, TD.useRef)(null),
        eE = (0, TD.useRef)(gD);
      eE.current = gD;
      const wE = (0, TD.useRef)(null),
        ME = (0, TD.useRef)(null),
        AE = (0, TD.useRef)(null),
        PE = (0, TD.useRef)(ND);
      PE.current = ND;
      const NE = (0, TD.useRef)(aD);
      NE.current = aD;
      const GE = (0, TD.useRef)(cE);
      GE.current = cE;
      const [tE] = (0, ra.u)(ra.k), [KE] = (0, ra.u)(ra.p), [QE] = (0, ra.u)(ra.q), BE = function(DD, ED, aD, cD) {
        return aD ? `/plugin-preview/${aD}/${null!==cD&&void 0!==cD?cD:"index.ts"}` : DD ? pa(null !== ED && void 0 !== ED ? ED : WD.g) : Ua
      }(ED, dD, EE, aE);
      (0, TD.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: DD,
            files: ED,
            code: aD,
            activePath: cD
          } = FE.current, mD = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: FD().ModuleKind.ESNext,
            moduleResolution: FD().ModuleResolutionKind.Bundler,
            target: FD().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(bD.e).map((DD => [DD.specifier, [DD.typesVfsPath]])))
            }
          }, kD = new Map, TD = [];
          if (DD) {
            const DD = null !== ED && void 0 !== ED ? ED : {
              [WD.g]: aD || "\n"
            };
            for (const [ED, aD] of Object.entries(DD)) {
              const DD = pa(ED);
              kD.set(DD, aD || "\n"), TD.push(DD)
            }
            const mD = pa(null !== cD && void 0 !== cD ? cD : WD.g);
            kD.has(mD) ? kD.set(mD, aD || "\n") : (kD.set(mD, aD || "\n"), TD.push(mD)), kD.set("/node_modules/@bloxd/index.d.ts", ID.default), TD.push("/node_modules/@bloxd/index.d.ts");
            for (const ED of Object.values(bD.e)) {
              kD.set(ED.typesVfsPath, ED.types), TD.push(ED.typesVfsPath);
              for (const [DD, aD] of Object.entries(ED.files)) {
                const cD = `/plugin-preview/${ED.name}/${DD}`;
                kD.set(cD, aD || "\n"), TD.push(cD)
              }
            }
          } else kD.set(Ua, aD || "\n"), TD.push(Ua);
          kD.set("/globals.d.ts", DD ? sD.d : nD.d), kD.set("/lib.d.ts", uD.e), TD.push("/globals.d.ts", "/lib.d.ts");
          const vD = SD.b(kD),
            yD = SD.f(vD, TD, FD(), mD);
          yE({
            jy: yD,
            fsMap: kD
          })
        }()
      }), []), (0, TD.useEffect)((() => {
        var DD, cD;
        if (!uE || !ED) return;
        const {
          jy: mD,
          fsMap: kD
        } = uE;
        if (function(DD, ED, aD) {
            const cD = new Set;
            for (const [mD, kD] of Object.entries(aD)) {
              const aD = pa(mD);
              cD.add(aD);
              const TD = kD || "\n";
              ED.get(aD) !== TD && (ED.set(aD, TD), qa(DD, aD, TD))
            }
            for (const mD of [...ED.keys()]) "/globals.d.ts" === mD || "/lib.d.ts" === mD || mD.startsWith("/node_modules/") || mD.startsWith("/plugin-preview/") || cD.has(mD) || (ED.delete(mD), DD.getSourceFile(mD) && DD.deleteFile(mD))
          }(mD, kD, null !== OD && void 0 !== OD ? OD : {
            [WD.g]: aD || "\n"
          }), EE) return void qa(mD, BE, cE || "\n");
        const TD = null !== (DD = null === (cD = VE.current) || void 0 === cD ? void 0 : cD.state.doc.toString()) && void 0 !== DD ? DD : aD;
        qa(mD, BE, TD || "\n")
      }), [OD, dD, uE, EE, cE, BE, aD, ED]), (0, TD.useEffect)((() => {
        if (!uE) return;
        const {
          jy: DD
        } = uE;
        qa(DD, BE, (EE ? cE : aD) || "\n")
      }), [aD, EE, cE, BE, uE]), (0, TD.useEffect)((() => () => {
        ME.current && (ME.current(), ME.current = null)
      }), []), (0, TD.useEffect)((() => (kE(((DD, ED) => {
        if (EE) return !1;
        const aD = VE.current,
          cD = eE.current,
          mD = cD ? (0, wD.x)(cD.docKey) : null;
        if (!aD || !cD || wE.current !== cD.clientID || DD !== mD) return !1;
        const kD = aD.state.doc.toString();
        return kD !== ED && aD.dispatch({
          changes: {
            from: 0,
            to: kD.length,
            insert: ED
          }
        }), !0
      })), () => {
        VE.current = null, wE.current = null, kE(null)
      })), [kE, EE]);
      const JE = ED ? EE ? null : null !== dD && void 0 !== dD ? dD : WD.g : OE.c,
        RE = TE(VE, JE);
      sE(VE, CD), (0, AD.e)("FormatCode", (() => {
        if (!uE || !VE.current || EE) return;
        const {
          jy: DD,
          fsMap: aD
        } = uE, cD = DD.getSourceFile(BE).getFullText();
        let mD = 0;
        if (ED && OD)
          for (const [ED, vD] of Object.entries(OD)) ED !== (null !== dD && void 0 !== dD ? dD : WD.g) && (mD += vD.length);
        const kD = function(DD, ED, aD, cD, mD) {
          const kD = DD.languageService.getFormattingEditsForDocument(cD, Ec);
          if (!kD.length) return GD.c.error("Code is already formatted.");
          kD.sort(((DD, ED) => ED.span.start - DD.span.start));
          let TD = DD.getSourceFile(cD).getFullText();
          for (const vD of kD) TD = TD.slice(0, vD.span.start) + vD.JT + TD.slice(vD.span.start + vD.span.length);
          return TD !== (aD ? (0, MD.n)(TD, mD) : (0, MD.l)(TD)) ? GD.c.error("Formatting the code will go beyond the character limit.") : GD.c.value(TD)
        }(DD, 0, ED, BE, mD);
        if (kD.isError()) return void CD({
          message: kD.asError().message,
          type: "warning"
        });
        const TD = kD.getValue();
        TD && (VE.current.dispatch({
          changes: {
            from: 0,
            to: cD.length,
            insert: TD
          },
          selection: {
            anchor: TD.length
          }
        }), qa(DD, BE, TD), vD(TD))
      }));
      const XE = (0, TD.useMemo)((() => {
        if (!uE) return [];
        const {
          jy: DD,
          fsMap: aD
        } = uE;
        ! function(DD, ED, aD, cD) {
          if (DD.getSourceFile(aD)) return;
          const mD = cD || "\n";
          ED.set(aD, mD), DD.createFile(aD, mD)
        }(DD, aD, BE, (EE ? GE.current : NE.current) || "\n");
        const TD = ED && ga(EE ? null !== aE && void 0 !== aE ? aE : "index.ts" : dD),
          vD = [(0, mD.b)({
            jsx: !1,
            typescript: TD
          }), kD.f.highest(kD.e.domEventHandlers({
            keydown: DD => (DD.stopPropagation(), !1)
          })), kD.f.lowest(kD.e.domEventHandlers({
            keydown: DD => "Escape" === DD.key && (PE.current(), !0)
          })), (0, cD.d)({
            override: [Ja(DD, BE)],
            addToOptions: [Ra]
          }), HD.k.fromClass(class {
            constructor(DD) {
              this.view = DD, this.timeout = null, this.scheduleParse()
            }
            update(DD) {
              (DD.docChanged || DD.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const DD = this.view.viewport.to;
                (0, LD.rb)(this.view.state, DD) || (0, LD.Q)(this.view, DD, xD) || this.scheduleParse()
              }), iD))
            }
          }), ...DE, ...mE, kD.e.lineWrapping, kD.l.define({
            create: da(DD, YD, BE),
            update(ED, aD) {
              const cD = aD.effects.some((DD => DD.is(ac)));
              return aD.docChanged || aD.selection || cD ? (qa(DD, BE, aD.state.doc.toString()), da(DD, YD, BE)(aD.state)) : ED
            },
            provide: DD => kD.s.computeN([DD], (ED => ED.field(DD)))
          }), (0, kD.q)(Dc(DD, BE)), (0, VD.d)(Za(ED, DD, BE)), kD.m.fromClass(class {
            constructor(DD) {
              this.view = DD, this.searchPanel = null
            }
            update(DD) {
              const ED = DD.view.dom.querySelector(".cm-search");
              if (ED !== this.searchPanel) {
                if (this.searchPanel = ED, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (DD => {
                  (0, PD.c)(DD) && DD.stopPropagation()
                }), {
                  capture: !0
                }), this.searchPanel.addEventListener("keydown", (DD => {
                  "Escape" === DD.key && (0, jD.d)(this.view), DD.stopPropagation()
                }))
              }
            }
          })];
        var nD;
        ED && !EE && QE && vD.push((nD = {
          source: JD.g,
          now: Date.now,
          translate: bE,
          plainWords: WE
        }, [HE.init((() => rE(nD))), qE(nD), oE(nD)])), vE && !EE && vD.push(ca(ED ? null !== dD && void 0 !== dD ? dD : WD.g : OE.c, nE)), IE && !EE && vD.push(Qa(ED ? null !== dD && void 0 !== dD ? dD : WD.g : OE.c, {
          errors: tE,
          logs: KE
        }, IE));
        const sD = eE.current;
        if (sD && !EE) {
          vD.push(... function(DD, ED, aD, cD, mD) {
            let kD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const TD = (0, wD.x)(aD),
              vD = HD.k.fromClass(class {
                constructor(DD) {
                  this.view = DD, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = qD.l.subscribe("codeCollab", (DD => {
                    DD.docKey === TD && DD.type === wD.i.Updates && (DD.updates ? this.applyUpdates(DD.updates) : this.pull())
                  })), this.runToken = qD.l.subscribe("codeCollabRun", (DD => {
                    DD.docKey === TD && (this.queuedRuns.push({
                      runId: DD.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, tD.o)(this.view.state).length > 0) return;
                  const DD = Date.now() - JD.e / 2;
                  for (const {
                      runId: ED,
                      queuedAt: aD
                    }
                    of this.queuedRuns) aD >= DD && QD.gameBridge.send("sendCodeCollab", {
                    ST: wD.e.Run,
                    CT: TD,
                    FT: ED
                  });
                  this.queuedRuns = []
                }
                applyUpdates(DD) {
                  const ED = JSON.parse(DD).map((DD => ({
                    clientID: DD.clientID,
                    changes: KD.ChangeSet.fromJSON(DD.changes)
                  })));
                  ED.length > 0 && (this.view.dispatch((0, tD.k)(this.view.state, ED)), mD && mD(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(DD) {
                  kD && (DD.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const DD = (0, tD.o)(this.view.state);
                  if (this.pushing || !DD.length) return;
                  const ED = Date.now() - this.lastPushTime;
                  if (ED < oD) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), oD - ED)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), RD);
                  const aD = (0, tD.g)(this.view.state),
                    mD = DD.map((DD => ({
                      clientID: DD.clientID,
                      changes: DD.changes.toJSON()
                    }))),
                    kD = JSON.stringify(mD);
                  kD.length <= wD.k ? QD.gameBridge.send("sendCodeCollab", {
                    ST: wD.e.Push,
                    CT: TD,
                    FT: aD,
                    eT: kD
                  }) : (0, BD.postJsonWithMetricsCookiesAndJsonResponse)(`${cD.gsUrl}/code/collab-push`, rD.k["collab-push"].toBuffer({
                    gameNameWithVariation: cD.gameNameWithVariation,
                    lobbyName: cD.lobbyName,
                    docKey: TD,
                    version: aD,
                    updates: kD
                  }), {
                    retries: 0
                  }).catch((DD => {
                    console.error("[CodeCollab] HTTP push failed", DD)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const DD = (0, tD.g)(this.view.state);
                  (0, BD.postJsonWithMetricsCookiesAndJsonResponse)(`${cD.gsUrl}/code/collab-pull`, rD.k["collab-pull"].toBuffer({
                    gameNameWithVariation: cD.gameNameWithVariation,
                    lobbyName: cD.lobbyName,
                    docKey: TD,
                    fromVersion: DD
                  }), {
                    retries: 1
                  }).then((DD => {
                    this.destroyed || (DD.fullDoc ? qD.l.Ou("codeCollabRejoin", {
                      docKey: TD,
                      doc: DD.fullDoc,
                      version: DD.version
                    }) : this.applyUpdates(DD.updates))
                  })).catch((DD => {
                    console.error("[CodeCollab] Pull failed", DD)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const DD = Date.now();
                  if (DD - this.lastCursorSent < XD) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), XD)));
                  this.lastCursorSent = DD;
                  const ED = this.view.state.selection.main;
                  QD.gameBridge.send("sendCodeCollab", {
                    ST: wD.e.Cursor,
                    CT: TD,
                    MT: ED.anchor,
                    AT: ED.head
                  })
                }
                destroy() {
                  this.destroyed = !0, qD.l.unsubscribe(this.subToken), qD.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, tD.d)({
              startVersion: DD,
              clientID: ED
            }), vD]
          }(SE, CE, sD.docKey, sD.httpConfig, (DD => {
            var ED;
            null === (ED = jE.current) || void 0 === ED || ED.call(jE, DD)
          }), yD));
          const DD = function(DD, ED) {
            const aD = (0, wD.x)(DD);
            return {
              extensions: [pD],
              connect(DD) {
                if (ED) {
                  const aD = ED.map((DD => fD.of({
                    playerId: DD.playerId,
                    playerName: DD.playerName,
                    colour: DD.colour,
                    anchor: DD.anchor,
                    head: DD.head,
                    lastMoved: Date.now()
                  })));
                  aD.length > 0 && DD.dispatch({
                    effects: aD
                  })
                }
                const cD = qD.l.subscribe("codeCollab", (ED => {
                    if (ED.docKey === aD)
                      if (ED.type === wD.i.RemoteCursor) DD.dispatch({
                        effects: fD.of({
                          playerId: ED.playerId,
                          playerName: ED.playerName,
                          colour: ED.colour,
                          anchor: ED.anchor,
                          head: ED.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ED.type === wD.i.Presence) {
                      const aD = JSON.parse(ED.peers),
                        cD = new Set(aD.map((DD => DD.playerId))),
                        mD = DD.state.field(pD),
                        kD = [];
                      for (const [DD] of mD.cursors) cD.has(DD) || kD.push(lD.of(DD));
                      kD.length > 0 && DD.dispatch({
                        effects: kD
                      })
                    }
                  })),
                  mD = setInterval((() => {
                    DD.dom.isConnected ? DD.dispatch({
                      effects: hD.of(Date.now())
                    }) : clearInterval(mD)
                  }), zD);
                return () => {
                  qD.l.unsubscribe(cD), clearInterval(mD)
                }
              }
            }
          }(sD.docKey, sD.existingCursors);
          vD.push(...DD.extensions), AE.current = DD.connect
        } else AE.current = null;
        return vD
      }), [ED, uE, YD, SE, CE, BE, dD, EE, aE, yD, vE, nE, tE, KE, QE, IE]);
      if (!uE || !gD && !EE) return (0, oa.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, oa.jsx)(eD.c, {})
      });
      const LE = EE ? `plugin-${EE}-${null!==aE&&void 0!==aE?aE:"index.ts"}` : gD ? `collab-${gD.clientID}` : `local-${ED}`;
      return (0, oa.jsx)(kD.n, {
        value: EE ? null !== cE && void 0 !== cE ? cE : "" : aD,
        onChange: vD,
        extensions: XE,
        className: "CodeEditorContent",
        theme: UD ? ZE : "dark",
        editable: yD && !EE,
        basicSetup: cc,
        onCreateEditor: DD => {
          var ED;
          VE.current = DD, wE.current = null !== (ED = null === gD || void 0 === gD ? void 0 : gD.clientID) && void 0 !== ED ? ED : null, RE(DD), ME.current && ME.current(), AE.current && (ME.current = AE.current(DD))
        }
      }, LE)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);