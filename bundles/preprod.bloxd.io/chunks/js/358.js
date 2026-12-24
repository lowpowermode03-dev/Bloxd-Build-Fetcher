export const id = 358;
export const ids = [358];
export const modules = {
  54738: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => We
    });
    var ei = Ui(54742),
      Ri = Ui(54787),
      Wi = Ui(54793),
      mi = Ui(80),
      li = Ui(96),
      Gi = Ui(54812),
      Ii = Ui(54814),
      vi = Ui(8074),
      Si = Ui(54818),
      Pi = Ui(2579),
      Di = Ui(54825),
      Zi = Ui(54839),
      Xi = Ui.n(Zi),
      Qi = Ui(54798),
      zi = Ui(54805),
      Yi = Ui(1956),
      di = Ui(42491),
      si = Ui(780),
      Oi = Ui(4533),
      ti = Ui(41708),
      Ti = Ui(1928),
      qi = Ui(458),
      gi = Ui(1515),
      ri = Ui(54895),
      ki = Ui(54751),
      ji = Ui(54755),
      ni = Ui(2616),
      Vi = Ui(3465),
      Hi = Ui(31),
      Ei = Ui(1399),
      fi = Ui(42561);
    const Ni = 1e4,
      yi = 250,
      Ki = 250;
    var ci = Ui(54776);
    const oi = 50,
      Fi = 100;
    const xi = 2e3,
      ai = ki.D.define(),
      Ai = ki.D.define(),
      Mi = ki.D.define();
    class bi extends ji.n {
      constructor(ii, ui, Ui) {
        super(), this.colour = ii, this.playerName = ui, this.showName = Ui
      }
      toDOM() {
        const ii = document.createElement("span");
        ii.className = "cm-remote-cursor-wrapper", ii.style.borderLeftColor = this.colour;
        const ui = document.createElement("span");
        if (ui.className = "cm-remote-cursor", ui.style.borderLeftColor = this.colour, ii.appendChild(ui), this.showName) {
          const ui = document.createElement("span");
          ui.className = "cm-remote-cursor-name", ui.style.backgroundColor = this.colour, ui.textContent = this.playerName, ii.appendChild(ui)
        }
        return ii
      }
      eq(ii) {
        return this.colour === ii.colour && this.playerName === ii.playerName && this.showName === ii.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ji(ii, ui) {
      const Ui = [],
        ei = [];
      for (const [, mi] of ii) {
        const ii = ui - mi.lastMoved < xi;
        if (Ui.push({
            pos: mi.head,
            decoration: ji.b.widget({
              widget: new bi(mi.colour, mi.playerName, ii),
              side: 1
            })
          }), mi.anchor !== mi.head) {
          const ii = Math.min(mi.anchor, mi.head),
            ui = Math.max(mi.anchor, mi.head);
          ei.push({
            from: ii,
            to: ui,
            decoration: ji.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${mi.colour}33`
              }
            })
          })
        }
      }
      const Ri = new ki.w,
        Wi = [];
      for (const mi of Ui) Wi.push({
        bias: 1,
        deco: mi.decoration,
        from: mi.pos,
        to: mi.pos
      });
      for (const mi of ei) Wi.push({
        bias: 0,
        deco: mi.decoration,
        from: mi.from,
        to: mi.to
      });
      Wi.sort(((ii, ui) => ii.from - ui.from || ii.deco.startSide - ui.deco.startSide || ii.bias - ui.bias));
      for (const mi of Wi) Ri.add(mi.from, mi.to, mi.deco);
      return Ri.finish()
    }
    const wi = ki.G.define({
      create: () => ({
        cursors: new Map,
        lu: ji.b.none
      }),
      update(ii, ui) {
        let Ui = ii.cursors,
          ei = !1;
        if (ui.docChanged) {
          const ii = new Map;
          for (const [ei, Ri] of Ui) ii.set(ei, {
            ...Ri,
            anchor: ui.changes.mapPos(Ri.anchor, 1),
            head: ui.changes.mapPos(Ri.head, 1)
          });
          Ui = ii, ei = !0
        }
        for (const Ri of ui.effects)
          if (Ri.is(ai)) {
            if (!Number.isInteger(Ri.value.anchor) || !Number.isInteger(Ri.value.head)) {
              console.warn(`Code Editor: ignored player ${Ri.value.playerId}'s cursor at ${Ri.value.anchor}-${Ri.value.head}`);
              continue
            }
            const Wi = ui.state.doc.length,
              mi = {
                ...Ri.value,
                anchor: Math.min(Ri.value.anchor, Wi),
                head: Math.min(Ri.value.head, Wi)
              };
            Ui === ii.cursors && (Ui = new Map(Ui)), Ui.set(mi.playerId, mi), ei = !0
          } else Ri.is(Ai) ? Ui.has(Ri.value) && (Ui === ii.cursors && (Ui = new Map(Ui)), Ui.delete(Ri.value), ei = !0) : Ri.is(Mi) && (ei = !0);
        return ei ? {
          cursors: Ui,
          lu: Ji(Ui, Date.now())
        } : ii
      },
      provide: ii => ji.i.lu.from(ii, (ii => ii.lu))
    });
    const Bi = ki.D.define(),
      Li = ji.b.mark({
        class: "CodeInsertFlash"
      }),
      Ci = ki.G.define({
        create: () => ji.b.none,
        update(ii, ui) {
          let Ui = ii.map(ui.changes);
          for (const ei of ui.effects) ei.is(Bi) && (Ui = ei.value ? ji.b.set(Li.range(ei.value.from, ei.value.to)) : ji.b.none);
          return Ui
        },
        provide: ii => ji.i.lu.from(ii)
      }),
      iu = ki.G.define({
        create: () => !1,
        update: (ii, ui) => ii || void 0 !== ui.annotation(ki.M.userEvent) && !ui.annotation(ki.M.remote)
      }),
      uu = [Ci, iu];

    function Uu(ii) {
      return ii.field(iu)
    }
    const eu = ki.D.define(),
      Ru = ["CodeLineFlash", "CodeLineFlashAgain"].map((ii => ji.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${ii} 1500ms ease-out`
        }
      }))),
      Wu = [ki.G.define({
        create: () => ji.b.none,
        update(ii, ui) {
          let Ui = ii.map(ui.changes);
          for (const ei of ui.effects)
            if (ei.is(eu)) {
              const ii = Ru[Ui.iter().value === Ru[0] ? 1 : 0];
              Ui = null === ei.value ? ji.b.none : ji.b.set(ii.range(ei.value))
            } return Ui
        },
        provide: ii => ji.i.lu.from(ii)
      }), ji.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.timer = void 0
        }
        update(ii) {
          ii.transactions.some((ii => ii.effects.some((ii => ii.is(eu) && null !== ii.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: eu.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      mu = 3e4;

    function lu(ii, ui) {
      const Ui = (0, mi.useRef)(null);
      (0, mi.useEffect)((() => {
        var ii;
        (null === (ii = Ui.current) || void 0 === ii ? void 0 : ii.path) !== ui && (Ui.current = null)
      }), [ui]);
      const ei = ii => {
        var ei;
        const Ri = Ui.current;
        if (null === ii || void 0 === ii || !ii.dom.isConnected || !Ri || Ri.path !== ui) return;
        Ui.current = null;
        const {
          OS: mi
        } = Ri;
        if (mi && null !== mi.text && performance.now() - mi.at < mu) {
          const ui = function(ii, ui) {
            if (ii === ui) return null;
            const Ui = Math.min(ii.length, ui.length);
            let ei = 0;
            for (; ei < Ui && ii[ei] === ui[ei];) ei++;
            let Ri = 0;
            for (; Ri < Ui - ei && ii[ii.length - 1 - Ri] === ui[ui.length - 1 - Ri];) Ri++;
            return {
              from: ei,
              to: ii.length - Ri,
              insert: ui.slice(ei, ui.length - Ri)
            }
          }(ii.state.doc.toString(), mi.text);
          null !== ui && ii.dispatch({
            changes: ui,
            userEvent: mi.placed ? "input" : void 0
          })
        }
        const {
          doc: li
        } = ii.state, Gi = li.line(Math.min(Math.max(Ri.line, 1), li.lines)), Ii = Gi.from + Math.min(null !== (ei = Ri.column) && void 0 !== ei ? ei : 0, Gi.length), vi = [Wi.b.scrollIntoView(Ii, {
          y: "center"
        }), ...mi ? [] : [eu.of(Gi.from)]];
        ii.dispatch({
          selection: {
            anchor: Ii
          },
          effects: vi,
          userEvent: null !== mi && void 0 !== mi && mi.placed ? "select" : void 0
        }), !1 !== (null === mi || void 0 === mi ? void 0 : mi.focused) && ii.focus()
      };
      return (0, Ti.h)("CodeEditorGoToLine", (ui => {
        Ui.current = ui, ei(ii.current)
      })), (0, Ti.h)("CodeEditorKeepEdits", (() => {
        const ei = ii.current;
        if (null === ei || !ei.dom.isConnected || null === ui) return;
        const {
          doc: Ri,
          selection: Wi
        } = ei.state, {
          head: mi
        } = Wi.main, li = Ri.lineAt(mi), Gi = {
          text: (0, ri.k)(ei.state).length > 0 ? Ri.toString() : null,
          at: performance.now(),
          focused: ei.hasFocus,
          placed: Uu(ei.state)
        };
        Ui.current = {
          path: ui,
          line: li.number,
          column: mi - li.from,
          OS: Gi
        }
      })), ii => {
        var Ri;
        const Wi = Ui.current;
        !1 === (null === Wi || void 0 === Wi || null === (Ri = Wi.OS) || void 0 === Ri ? void 0 : Ri.focused) && Wi.path === ui || ii.focus(), ei(ii)
      }
    }
    var Gu = Ui(5711),
      Iu = Ui(1470);

    function vu(ii, ui) {
      const {
        t: Ui
      } = (0, Iu.H)();
      (0, Ti.h)("CodeEditorInsertText", (ei => {
        let {
          text: Ri,
          focus: Wi
        } = ei;
        const mi = ii.current,
          li = null !== mi && void 0 !== mi && mi.dom.isConnected ? function(ii, ui) {
            if (!Uu(ii)) return null;
            const {
              from: Ui,
              to: ei
            } = ii.selection.main, Ri = Ui + ui.length;
            return {
              changes: {
                from: Ui,
                to: ei,
                insert: ui
              },
              selection: {
                anchor: Ri
              },
              effects: [ji.i.scrollIntoView(Ri, {
                y: "center"
              }), Bi.of({
                from: Ui,
                to: Ri
              })],
              userEvent: "input"
            }
          }(mi.state, Ri) : null;
        null !== mi && null !== li ? (mi.dispatch(li), Wi && mi.focus(), setTimeout((() => {
          mi.dom.isConnected && mi.dispatch({
            effects: Bi.of(null)
          })
        }), 1500)) : (0, Gu.j)(Ri).then((() => {
          ui({
            message: Ui("codeEditorWorld:pickCopied", {
              coords: Ri
            }),
            type: "success"
          })
        }), (ii => {
          console.error("Pick could not copy the coordinates", ii), ui({
            message: Ui("codeEditorWorld:pickPlaceCursor", {
              coords: Ri
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Su = Ui(42557);

    function Pu(ii, ui) {
      var Ui;
      if ("ExportDeclaration" === ii.name) {
        var ei;
        const Ui = null !== (ei = ii.getChild("FunctionDeclaration")) && void 0 !== ei ? ei : ii.getChild("VariableDeclaration");
        return Ui ? Pu(Ui, ui) : []
      }
      if ("FunctionDeclaration" === ii.name || "VariableDeclaration" === ii.name) return ii.getChildren("VariableDefinition");
      const Ri = "ExpressionStatement" === ii.name ? null === (Ui = ii.getChild("AssignmentExpression")) || void 0 === Ui ? void 0 : Ui.firstChild : null;
      return "VariableName" === (null === Ri || void 0 === Ri ? void 0 : Ri.name) ? [Ri] : "MemberExpression" === (null === Ri || void 0 === Ri ? void 0 : Ri.name) && "globalThis." === ui(Ri.from, Ri.from + 11) && Ri.lastChild ? [Ri.lastChild] : []
    }
    var Du = Ui(42476);
    const Zu = 3e3;

    function Xu(ii) {
      return ii >= 10 ? 5 * Math.round(ii / 5) : Math.max(1, Math.round(ii))
    }

    function Qu(ii) {
      return ii < 10 ? Math.round(10 * ii) / 10 : ii < 1e3 ? Math.round(ii) : 100 * Math.round(ii / 100)
    }

    function zu(ii) {
      const ui = Math.floor(ii / 1e3);
      return ui < 60 ? {
        unit: "s",
        count: ui
      } : {
        unit: "min",
        count: Math.floor(ui / 60)
      }
    }
    var Yu = Ui(9807),
      du = Ui(1521);

    function su(ii, ui) {
      return (0, Iu.C)(du.d.get().getCurrentLanguageCode(), ii, ui)
    }

    function Ou() {
      return du.d.get().getCurrentLanguageCode() === du.b.ENGLISH ? Yu.r : new Map
    }

    function tu(ii, ui) {
      let {
        agoMs: Ui
      } = ii;
      if (null === Ui || Ui < 1e3) return ui("codeEditorWhatRan:justNow");
      const {
        unit: ei,
        count: Ri
      } = zu(Ui);
      return ui("s" === ei ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Ri)
      })
    }

    function Tu(ii, ui) {
      let {
        errors: Ui
      } = ii;
      return 1 === Ui ? ui("codeEditorConsole:activityErrorsOne") : ui("codeEditorConsole:activityErrors", {
        count: String(Ui)
      })
    }

    function qu(ii, ui) {
      let {
        ms: Ui
      } = ii;
      const ei = Qu(Ui);
      return ei < 1e3 ? ui("codeEditorWhatRan:msTotal", {
        ms: String(ei)
      }) : ui("codeEditorWhatRan:secondsTotal", {
        seconds: (ei / 1e3).toFixed(1)
      })
    }

    function hu(ii, ui) {
      let Ui;
      return "waiting" === ii.state ? ui("codeEditorWhatRan:notYet") : (Ui = "running" === ii.state ? ui("codeEditorWhatRan:running", {
        count: String(Xu(ii.perSecond))
      }) : 1 === ii.runs ? ui("codeEditorWhatRan:ranOnce", {
        ago: tu(ii, ui)
      }) : ui("codeEditorWhatRan:ranTimes", {
        count: String(ii.runs),
        ago: tu(ii, ui)
      }), Ui = ui("codeEditorWhatRan:withTotal", {
        label: Ui,
        total: qu(ii, ui)
      }), ii.errors > 0 ? ui("codeEditorWhatRan:withErrors", {
        label: Ui,
        errors: Tu(ii, ui)
      }) : Ui)
    }

    function gu(ii, ui, Ui) {
      const ei = Ui.get(ii);
      return void 0 === ei ? ui("codeEditorWhatRan:waitsForUnknown") : ui("codeEditorWhatRan:waitsFor", {
        when: ei
      })
    }
    const ru = 1e3,
      ku = 3e3,
      ju = ki.D.define(),
      nu = ki.G.define({
        create: () => null,
        update(ii, ui) {
          for (const Ui of ui.effects) Ui.is(ju) && (ii = Ui.value);
          return ii
        }
      });

    function Vu(ii) {
      var ui;
      return JSON.stringify(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.map((ii => {
        let {
          callback: ui,
          state: Ui,
          runs: ei,
          errors: Ri,
          ms: Wi,
          fresh: mi,
          perSecond: li,
          agoMs: Gi
        } = ii;
        return [ui, Ui, ei, Ri, Qu(Wi), mi, Xu(li), null === Gi ? null : zu(Gi)]
      }))) && void 0 !== ui ? ui : null)
    }

    function Hu(ii) {
      var ui;
      let {
        source: Ui,
        now: ei
      } = ii;
      const {
        activity: Ri,
        runs: Wi
      } = Ui.getState();
      return null === Ri || "notStarted" === (null === (ui = (0, Su.i)(Wi)) || void 0 === ui ? void 0 : ui.verdict) ? null : function(ii, ui) {
        const Ui = Math.max(1, ii.windowMs / 1e3);
        return ii.callbacks.filter((ii => {
          let {
            callback: ui
          } = ii;
          return ui !== Du.i
        })).map((ii => {
          let {
            callback: ei,
            runs: Ri,
            recentRuns: Wi,
            errors: mi,
            ms: li,
            lastRanAt: Gi
          } = ii;
          const Ii = null === Gi ? null : Math.max(0, ui - Gi),
            vi = Wi / Ui;
          let Si = "waiting";
          return null !== Ii && (Si = vi > 1 ? "running" : "ran"), {
            callback: ei,
            state: Si,
            runs: Ri,
            errors: mi,
            ms: li,
            fresh: null !== Ii && Ii <= Zu,
            perSecond: vi,
            agoMs: Ii
          }
        }))
      }(Ri, ei())
    }

    function Eu(ii) {
      return ji.m.fromClass(class {
        constructor(ui) {
          this.view = ui, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Vu(ui.state.field(nu)), this.unsubscribe = ii.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), ru)
        }
        refresh() {
          let ui = Hu(ii);
          const Ui = this.view.state.field(nu);
          null === ui && null !== Ui ? (this.clearedAt ??= ii.now(), ii.now() - this.clearedAt < ku && (ui = Ui)) : this.clearedAt = null;
          const ei = Vu(ui);
          ei !== this.shown && (this.shown = ei, this.view.dispatch({
            effects: ju.of(ui)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class fu extends ji.n {
      constructor(ii, ui) {
        super(), this.text = ii, this.className = ui
      }
      eq(ii) {
        return ii.text === this.text && ii.className === this.className
      }
      toDOM() {
        const ii = document.createElement("span");
        return ii.className = this.className, ii.textContent = this.text, ii
      }
    }
    class Nu extends ji.n {
      constructor(ii, ui) {
        super(), this.title = ii, this.text = ui
      }
      eq(ii) {
        return ii.title === this.title && ii.text === this.text
      }
      toDOM() {
        const ii = document.createElement("div");
        ii.className = "WhatRanWaitingBox";
        const ui = document.createElement("strong");
        return ui.textContent = this.title, ii.append(ui, ` ${this.text}`), ii
      }
    }

    function yu(ii) {
      let {
        state: ui,
        fresh: Ui,
        errors: ei
      } = ii;
      return `WhatRan-${ui}${Ui?" WhatRanFresh":""}${ei>0?" WhatRanErrors":""}`
    }

    function Ku(ii, ui) {
      let {
        translate: Ui,
        plainWords: ei
      } = ui;
      const Ri = ii.field(nu);
      if (null === Ri) return ji.b.none;
      const Wi = new Map(Ri.map((ii => [ii.callback, ii]))),
        mi = (ui, Ui) => ii.sliceDoc(ui, Ui),
        li = ei(),
        Gi = [];
      for (const {
          callback: Ii,
          from: vi,
          to: Si
        }
        of
        function(ii, ui, Ui) {
          const ei = new Map;
          for (let Ri = ii.topNode.firstChild; null !== Ri; Ri = Ri.nextSibling)
            for (const ii of Pu(Ri, ui)) {
              const Wi = ui(ii.from, ii.to);
              Ui.has(Wi) && (ei.delete(Wi), ei.set(Wi, {
                callback: Wi,
                from: Ri.from,
                to: Ri.to
              }))
            }
          return [...ei.values()]
        }((0, ci.lb)(ii), mi, new Set(Wi.keys()))) {
        const ui = Wi.get(Ii),
          ei = yu(ui),
          Ri = ji.b.line({
            class: `WhatRanLine ${ei}`
          }),
          mi = ii.doc.lineAt(vi),
          Pi = ii.doc.lineAt(Si);
        for (let Ui = mi.number; Ui <= Pi.number; Ui++) Gi.push(Ri.range(ii.doc.line(Ui).from));
        const Di = new fu(hu(ui, Ui), `WhatRanLabel ${ei}`);
        if (Gi.push(ji.b.widget({
            widget: Di,
            side: 1
          }).range(mi.to)), "waiting" === ui.state) {
          const ii = new Nu(Ui("codeEditorWhatRan:waitingTitle"), gu(Ii, Ui, li));
          Gi.push(ji.b.widget({
            widget: ii,
            block: !0,
            side: 2
          }).range(mi.to))
        }
      }
      return ji.b.set(Gi, !0)
    }

    function cu(ii) {
      return ki.G.define({
        create: ui => Ku(ui, ii),
        update: (ui, Ui) => Ui.state.field(nu) !== Ui.startState.field(nu, !1) || Ui.docChanged || (0, ci.lb)(Ui.state) !== (0, ci.lb)(Ui.startState) ? Ku(Ui.state, ii) : ui,
        provide: ii => ji.i.lu.from(ii)
      })
    }
    var ou = Ui(54783);
    const Fu = "#e45649",
      xu = "#383a42",
      au = "#696c77",
      Au = "#986801",
      Mu = "#e5e5e6",
      bu = "#fafafa",
      Ju = "#eaeaeb",
      wu = "#526fff",
      Bu = ji.i.theme({
        "&": {
          color: xu,
          backgroundColor: bu
        },
        ".cm-content": {
          caretColor: wu
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: wu
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: xu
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
          backgroundColor: bu,
          color: au,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Mu
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ju
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ju,
          borderBottomColor: Ju
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Mu,
            color: xu
          }
        }
      }, {
        dark: !1
      }),
      pu = ci.e.define([{
        tag: ou.k.keyword,
        color: "#a626a4"
      }, {
        tag: [ou.k.name, ou.k.deleted, ou.k.character, ou.k.propertyName, ou.k.macroName],
        color: Fu
      }, {
        tag: [ou.k.function(ou.k.variableName), ou.k.labelName],
        color: "#4078f2"
      }, {
        tag: [ou.k.color, ou.k.constant(ou.k.name), ou.k.standard(ou.k.name)],
        color: Au
      }, {
        tag: [ou.k.definition(ou.k.name), ou.k.separator],
        color: xu
      }, {
        tag: [ou.k.typeName, ou.k.className, ou.k.number, ou.k.changed, ou.k.annotation, ou.k.modifier, ou.k.self, ou.k.namespace],
        color: "#c18401"
      }, {
        tag: [ou.k.operator, ou.k.operatorKeyword, ou.k.url, ou.k.escape, ou.k.regexp, ou.k.link, ou.k.special(ou.k.string)],
        color: "#0184bc"
      }, {
        tag: [ou.k.meta, ou.k.comment],
        color: au
      }, {
        tag: ou.k.strong,
        fontWeight: "bold"
      }, {
        tag: ou.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: ou.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ou.k.link,
        color: au,
        textDecoration: "underline"
      }, {
        tag: ou.k.heading,
        fontWeight: "bold",
        color: Fu
      }, {
        tag: [ou.k.atom, ou.k.bool, ou.k.special(ou.k.variableName)],
        color: Au
      }, {
        tag: [ou.k.processingInstruction, ou.k.string, ou.k.inserted],
        color: "#50a14f"
      }, {
        tag: ou.k.invalid,
        color: "#000000"
      }]),
      Lu = [Bu, (0, ci.fb)(pu)];
    var Cu = Ui(42583),
      iU = Ui(54903);
    const uU = Wi.f.define(),
      UU = Wi.i.define({
        create: () => !1,
        update(ii, ui) {
          for (const Ui of ui.effects) Ui.is(uU) && (ii = Ui.value);
          return ii
        }
      }),
      eU = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function RU(ii, ui) {
      return [UU, Wi.j.fromClass(class {
        constructor(ii) {
          this.view = ii, this.onDown = ii => {
            const ui = ii.target instanceof Element && null !== ii.target.closest(".cm-tooltip");
            0 !== ii.button || ui || this.view.state.field(UU) || this.view.dispatch({
              effects: uU.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(UU) && this.view.dispatch({
              effects: uU.of(!1)
            })
          }, ii.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Wi.r.compute(["selection", UU], (Ui => function(ii, ui, Ui) {
        const ei = ii.selection.main;
        return ei.empty || ii.field(UU) || ii.sliceDoc(ei.from, ei.to).trim().length < 2 ? null : {
          pos: ei.from,
          above: !0,
          create: ii => {
            const ei = document.createElement("div");
            ei.className = "CodeSelectionActions", ei.setAttribute("role", "toolbar"), ei.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Ri,
                label: Wi
              }
              of eU) {
              if (!Ui && "explain" !== Ri) continue;
              const mi = document.createElement("button");
              mi.type = "button", mi.textContent = Wi, "change" !== Ri && (mi.title = iU.c, mi.dataset.asksAi = "true"), mi.addEventListener("mousedown", (ii => {
                ii.preventDefault()
              })), mi.addEventListener("click", (() => {
                const Ui = ii.state.selection.main;
                if (Ui.empty) return;
                const ei = {
                  action: Ri,
                  path: ui,
                  fromLine: ii.state.doc.lineAt(Ui.from).number,
                  toLine: ii.state.doc.lineAt(Ui.to > Ui.from && ii.state.doc.lineAt(Ui.to).from === Ui.to ? Ui.to - 1 : Ui.to).number,
                  text: ii.state.sliceDoc(Ui.from, Ui.to)
                };
                Hi.h.dS("WorldCodeAiSelection", ei), ii.dispatch({
                  selection: {
                    anchor: Ui.to
                  }
                })
              })), ei.appendChild(mi)
            }
            return {
              dom: ei
            }
          }
        }
      }(Ui, ii, ui)))]
    }
    var WU = Ui(42552);
    const mU = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      lU = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function GU(ii, ui) {
      const Ui = ii[ui];
      let ei = "",
        Ri = !1,
        Wi = ui + 1;
      for (; Wi < ii.length && ii[Wi] !== Ui && ("`" === Ui || "\n" !== ii[Wi]);)
        if ("\\" !== ii[Wi]) "`" === Ui && "$" === ii[Wi] && "{" === ii[Wi + 1] && (Ri = !0), Ri || (ei += ii[Wi]), Wi++;
        else {
          var mi;
          const ui = null !== (mi = ii[Wi + 1]) && void 0 !== mi ? mi : "";
          var li;
          Ri || (ei += null !== (li = lU[ui]) && void 0 !== li ? li : ui), Wi += 2
        } return {
        end: Wi + 1,
        text: ei,
        dynamic: Ri
      }
    }

    function IU(ii) {
      const ui = [],
        Ui = new Map,
        ei = [];
      let Ri = 1,
        Wi = 0;
      for (; Wi < ii.length;) {
        const li = ii[Wi];
        if ("\n" === li) Ri++, Wi++;
        else if ("/" === li && "/" === ii[Wi + 1]) Wi = ii.indexOf("\n", Wi), Wi = -1 === Wi ? ii.length : Wi;
        else if ("/" === li && "*" === ii[Wi + 1]) {
          const ui = ii.indexOf("*/", Wi + 2),
            Ui = -1 === ui ? ii.length : ui + 2;
          Ri += ii.slice(Wi, Ui).split("\n").length - 1, Wi = Ui
        } else if ("'" === li || '"' === li || "`" === li) {
          const {
            end: ui
          } = GU(ii, Wi);
          Ri += ii.slice(Wi, ui).split("\n").length - 1, Wi = ui
        } else if ("{" === li) ei.push(Wi++);
        else if ("}" === li) {
          const ii = ei.pop();
          void 0 !== ii && Ui.set(ii, Wi), Wi++
        } else {
          var mi;
          mU.lastIndex = Wi;
          if (!(/[\w$.]/.test(null !== (mi = ii[Wi - 1]) && void 0 !== mi ? mi : "") ? null : mU.exec(ii))) {
            Wi++;
            continue
          }
          const Ui = mU.lastIndex,
            ei = ii[Ui],
            li = "'" === ei || '"' === ei || "`" === ei ? GU(ii, Ui).text : "";
          ui.push({
            pos: Wi,
            line: Ri,
            literal: "" === li ? null : li
          }), Wi = Ui
        }
      }
      return {
        code: ii,
        logCalls: ui,
        closingBrace: Ui
      }
    }

    function vU(ii, ui) {
      const Ui = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${ei=ui,ei.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var ei;
      const Ri = [...ii.matchAll(Ui)];
      if (1 !== Ri.length) return;
      const {
        index: Wi
      } = Ri[0];
      return {
        line: ii.slice(0, Wi).split("\n").length,
        index: Wi,
        end: Wi + Ri[0][0].length
      }
    }

    function SU(ii, ui) {
      var Ui;
      return null === (Ui = vU(ii, ui)) || void 0 === Ui ? void 0 : Ui.line
    }

    function PU(ii, ui) {
      const Ui = vU(ii.code, ui);
      if (!Ui) return;
      const ei = ii.code.indexOf("\n", ii.code.indexOf("\n", Ui.end) + 1),
        Ri = -1 === ei ? ii.code.length : ei;
      for (const [Wi, mi] of ii.closingBrace)
        if (Wi >= Ui.end && Wi < Ri) return {
          from: Wi,
          to: mi
        }
    }

    function DU(ii, ui, Ui, ei) {
      const Ri = new Map;
      for (const mi of new Set([...ei, Ui])) {
        const ui = PU(ii, mi);
        ui && Ri.set(mi, ui)
      }
      if (Ui !== Du.i && !Ri.has(Ui)) return;
      const Wi = ii.logCalls.filter((ii => {
        if (null !== ii.literal && !ui.startsWith(`"${ii.literal}`)) return !1;
        for (const [ui, ei] of Ri)
          if (ui !== Ui && ii.pos > ei.from && ii.pos < ei.to) return !1;
        return !0
      }));
      return 1 === Wi.length ? Wi[0].line : void 0
    }

    function ZU(ii) {
      var ui;
      const Ui = ii.runs.at(-1);
      return "pending" === (null === Ui || void 0 === Ui ? void 0 : Ui.verdict) ? null : null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : 0
    }

    function XU(ii, ui) {
      return "notStarted" === ii.kind || "notStarted" !== (null === ui || void 0 === ui ? void 0 : ui.verdict) && ("error" === ii.kind || "log" === ii.kind)
    }

    function QU(ii, ui, Ui) {
      const ei = (0, Du.q)(ii.kind);
      return {
        line: ui,
        kind: ei ? "error" : "log",
        anchor: Ui,
        ...void 0 !== ii.callback ? {
          callback: ii.callback
        } : {},
        text: ei ? (0, WU.d)(ii.text).text : ii.text,
        raw: ii.text,
        count: ii.count,
        lastAt: ii.lastAt,
        emptyValue: ei && /\b(?:undefined|null)\b/.test(ii.text),
        entryIds: [ii.id]
      }
    }

    function zU(ii) {
      return ("error" === ii.kind ? 2 : 0) + ("line" === ii.anchor ? 1 : 0)
    }

    function YU(ii, ui, Ui, ei) {
      var Ri;
      const Wi = ii.runs.at(-1),
        mi = null !== (Ri = null === Wi || void 0 === Wi ? void 0 : Wi.callbacks) && void 0 !== Ri ? Ri : [],
        li = new Map,
        Gi = ii => {
          const ui = li.get(ii.line);
          li.set(ii.line, ui ? function(ii, ui) {
            const [Ui, ei] = zU(ui) > zU(ii) || zU(ui) === zU(ii) && ui.lastAt >= ii.lastAt ? [ui, ii] : [ii, ui];
            return {
              ...Ui,
              count: Ui.kind === ei.kind ? Ui.count + ei.count : Ui.count,
              lastAt: Math.max(Ui.lastAt, ei.lastAt),
              entryIds: [...Ui.entryIds, ...ei.entryIds]
            }
          }(ui, ii) : ii)
        };
      let Ii;
      for (const vi of function(ii) {
          const ui = ZU(ii);
          return ii.entries.filter((ii => ii.runId === ui))
        }(ii)) {
        if (!XU(vi, Wi) || !((0, Du.q)(vi.kind) ? ei.errors : ei.logs)) continue;
        if (vi.location) {
          vi.location.path === ui && Gi(QU(vi, vi.location.line, "line"));
          continue
        }
        const ii = vi.codeBlock && ui === Cu.d ? Du.i : vi.callback;
        if (void 0 === ii) continue;
        if ("log" === vi.kind) {
          Ii ??= IU(Ui);
          const ui = DU(Ii, vi.text, ii, mi);
          void 0 !== ui && Gi(QU(vi, ui, "line"));
          continue
        }
        const Ri = ii === Du.i ? void 0 : SU(Ui, ii);
        void 0 !== Ri && Gi(QU(vi, Ri, "callback"))
      }
      return [...li.values()].sort(((ii, ui) => ii.line - ui.line))
    }

    function dU(ii, ui) {
      return (0, Iu.C)(du.d.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ii}`, ui)
    }

    function sU(ii, ui, Ui) {
      const ei = document.createElement(ii);
      return ei.className = ui, Ui.appendChild(ei), ei
    }
    class OU {
      constructor(ii) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const ui = sU("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = sU("strong", "cm-codeNotePopoverTitle", ui);
        const Ui = sU("button", "cm-codeNotePopoverClose", ui);
        Ui.type = "button", Ui.textContent = "\xd7", Ui.setAttribute("aria-label", dU("close")), Ui.addEventListener("mousedown", (ii => {
          ii.preventDefault()
        })), Ui.addEventListener("click", ii), this.value = sU("pre", "cm-codeNotePopoverValue", this.dom), this.count = sU("div", "cm-codeNotePopoverCount", this.dom), this.where = sU("div", "cm-codeNotePopoverWhere", this.dom), this.stale = sU("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = dU("stale"), this.raw = sU("details", "cm-codeNotePopoverRaw", this.dom), sU("summary", "", this.raw).textContent = dU("raw"), this.rawText = sU("pre", "", this.raw)
      }
      show(ii) {
        var ui;
        const Ui = "error" === ii.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Ui), this.title.textContent = Ui ? ii.text : dU("logTitle"), this.value.hidden = Ui, this.value.textContent = Ui ? "" : ii.text, this.count.hidden = ii.count < 2, this.count.textContent = dU(Ui ? "happened" : "printed", {
          count: String(ii.count)
        }), this.where.textContent = dU(function(ii) {
          return "log" === ii.kind ? "whereLog" : "callback" === ii.anchor ? "whereCallback" : ii.emptyValue ? "whereEmpty" : "whereLine"
        }(ii), {
          callback: null !== (ui = ii.callback) && void 0 !== ui ? ui : ""
        }), this.stale.hidden = !ii.stale, this.raw.hidden = !Ui || ii.raw === ii.text, this.rawText.textContent = ii.raw
      }
    }
    const tU = 3,
      TU = 250,
      qU = new WeakMap,
      hU = ki.D.define(),
      gU = ki.D.define();

    function rU(ii, ui, Ui) {
      return ui.notes.flatMap((ei => {
        const Ri = function(ii, ui, Ui) {
          if (Ui < 1 || Ui > ii.lines) return null;
          const {
            from: ei,
            to: Ri
          } = ii.line(Ui);
          return {
            pos: ui.mapPos(ei, 1),
            stale: !1 !== ui.touchesRange(ei, Ri)
          }
        }(ui.ran, ui.changes, ei.line);
        return Ri ? [{
          ...ei,
          path: ii,
          lineNow: Ui.lineAt(Ri.pos).number,
          stale: Ri.stale || ui.lostEdits
        }] : []
      }))
    }

    function kU(ii) {
      return JSON.stringify(ii.map((ii => {
        let {
          line: ui,
          kind: Ui,
          anchor: ei,
          count: Ri,
          text: Wi
        } = ii;
        return [ui, Ui, ei, Ri, Wi]
      })))
    }
    class jU extends ji.n {
      constructor(ii, ui) {
        super(), this.note = ii, this.toggle = ui
      }
      eq(ii) {
        const [ui, Ui] = [this.note, ii.note];
        return ui.line === Ui.line && ui.kind === Ui.kind && ui.anchor === Ui.anchor && ui.text === Ui.text && ui.count === Ui.count && ui.stale === Ui.stale
      }
      toDOM() {
        const {
          note: ii
        } = this, ui = document.createElement("span");
        ui.className = `cm-codeNoteChip cm-codeNote-${ii.kind}`, ui.classList.toggle("cm-codeNoteSomewhere", "callback" === ii.anchor), ui.classList.toggle("cm-codeNoteStale", ii.stale), ui.setAttribute("role", "button"), ui.title = ii.text;
        const Ui = document.createElement("span");
        if (Ui.className = "cm-codeNoteChipText", Ui.textContent = function(ii) {
            return "log" === ii.kind ? ii.text : (0, WU.d)(ii.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(ii), ui.appendChild(Ui), ii.count > 1) {
          const Ui = document.createElement("span");
          Ui.className = "cm-codeNoteChipCount", Ui.textContent = `\xd7${ii.count}`, ui.appendChild(Ui)
        }
        return ui.addEventListener("mousedown", (ii => {
          ii.preventDefault()
        })), ui.addEventListener("click", (() => {
          this.toggle(ii.line)
        })), ui
      }
    }
    class nU extends ji.j {
      constructor(ii) {
        super(), this.note = ii
      }
      eq(ii) {
        var ui, Ui, ei, Ri, Wi, mi;
        return (null === (ui = this.note) || void 0 === ui ? void 0 : ui.kind) === (null === (Ui = ii.note) || void 0 === Ui ? void 0 : Ui.kind) && (null === (ei = this.note) || void 0 === ei ? void 0 : ei.anchor) === (null === (Ri = ii.note) || void 0 === Ri ? void 0 : Ri.anchor) && (null === (Wi = this.note) || void 0 === Wi ? void 0 : Wi.stale) === (null === (mi = ii.note) || void 0 === mi ? void 0 : mi.stale)
      }
      toDOM() {
        const ii = document.createElement("span"),
          {
            note: ui
          } = this;
        return ii.className = ui ? `cm-codeNoteDot cm-codeNote-${ui.kind}` : "cm-codeNoteDot", ii.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === ui || void 0 === ui ? void 0 : ui.anchor)), ii.classList.toggle("cm-codeNoteStale", !0 === (null === ui || void 0 === ui ? void 0 : ui.stale)), ii
      }
    }

    function VU(ii, ui, Ui) {
      var ei;
      if (!ui.errors && !ui.logs) return [];
      const Ri = null !== (ei = qU.get(Ui)) && void 0 !== ei ? ei : new Map;
      qU.set(Ui, Ri);
      const Wi = ki.G.define({
          create(ei) {
            const Wi = Ui.getState(),
              mi = ZU(Wi),
              li = Ri.get(ii),
              Gi = {
                ran: ei.doc,
                changes: ki.ChangeSet.empty(ei.doc.length),
                lostEdits: !1
              };
            let Ii = Gi;
            li && li.runKey === mi && (Ii = li.changes.apply(li.ran).eq(ei.doc) ? li : {
              ...Gi,
              lostEdits: !0
            });
            const vi = null === mi ? [] : YU(Wi, ii, Ii.ran.toString(), ui),
              Si = {
                runKey: mi,
                ran: Ii.ran,
                changes: Ii.changes,
                lostEdits: Ii.lostEdits,
                notes: vi,
                openLine: null
              };
            return {
              ...Si,
              placed: rU(ii, Si, ei.doc)
            }
          },
          update(ui, Ui) {
            let ei = ui;
            Ui.docChanged && (ei = {
              ...ei,
              changes: ei.changes.compose(Ui.changes)
            });
            for (const ii of Ui.effects)
              if (ii.is(hU)) {
                const {
                  runKey: ui,
                  notes: Ri
                } = ii.value, Wi = ui !== ei.runKey;
                Wi && null !== ei.runKey && (ei = {
                  ...ei,
                  ran: Ui.state.doc,
                  changes: ki.ChangeSet.empty(Ui.state.doc.length),
                  lostEdits: !1
                }), ei = {
                  ...ei,
                  runKey: ui,
                  notes: Ri,
                  openLine: Wi ? null : ei.openLine
                }
              } else ii.is(gU) && (ei = {
                ...ei,
                openLine: ii.value
              });
            return ei === ui ? ui : {
              ...ei,
              placed: rU(ii, ei, Ui.state.doc)
            }
          },
          provide: ii => ji.gb.compute([ii], (ui => {
            const {
              openLine: Ui,
              placed: ei
            } = ui.field(ii), Ri = ei.find((ii => ii.line === Ui));
            return Ri ? {
              pos: ui.doc.line(Ri.lineNow).to,
              above: !1,
              create: li(Ri.line)
            } : null
          }))
        }),
        mi = new Map;

      function li(ii) {
        let ui = mi.get(ii);
        return ui || (ui = ui => {
          const Ui = new OU((() => {
              ui.dispatch({
                effects: gU.of(null)
              })
            })),
            ei = ui => {
              const ei = ui.field(Wi).placed.find((ui => ui.line === ii));
              ei && Ui.show(ei)
            };
          return ei(ui.state), {
            dom: Ui.dom,
            update: ii => {
              ei(ii.state)
            }
          }
        }, mi.set(ii, ui)), ui
      }
      const Gi = ji.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.lu = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ii => {
            const ui = this.view.state.field(Wi).openLine;
            this.view.dispatch({
              effects: gU.of(ui === ii ? null : ii)
            })
          }, this.lu = this.chips(), this.unsubscribe = Ui.subscribe((() => {
            this.schedule()
          }))
        }
        update(ui) {
          const Ui = ui.state.field(Wi);
          (ui.docChanged || ui.viewportChanged || ui.startState.field(Wi) !== Ui) && (this.lu = this.chips()), ui.docChanged && this.schedule(), Ri.set(ii, Ui)
        }
        destroy() {
          var ii;
          window.clearTimeout(null !== (ii = this.timer) && void 0 !== ii ? ii : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: ii
          } = this.view, ui = [... function(ii, ui, Ui) {
            const ei = ii.filter(ui).sort(((ii, ui) => zU(ui) - zU(ii) || ii.line - ui.line));
            return new Set(ei.slice(0, Ui))
          }(ii.field(Wi).placed, (ui => {
            const {
              from: Ui,
              to: ei
            } = ii.doc.line(ui.lineNow);
            return this.view.Kui.some((ii => ii.from <= ei && ii.to >= Ui))
          }), tU)].map((ui => ji.b.widget({
            widget: new jU(ui, this.toggle),
            side: 1
          }).range(ii.doc.line(ui.lineNow).to)));
          return ji.b.set(ui, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), TU))
        }
        refresh() {
          const ei = Ui.getState(),
            Ri = ZU(ei),
            mi = this.view.state.field(Wi),
            li = Ri !== mi.runKey && null !== mi.runKey ? this.view.state.doc : mi.ran,
            Gi = null === Ri ? [] : YU(ei, ii, li.toString(), ui);
          Ri === mi.runKey && kU(Gi) === kU(mi.notes) || this.view.dispatch({
            effects: hU.of({
              runKey: Ri,
              notes: Gi
            })
          })
        }
      }, {
        provide: ii => ji.i.lu.of((ui => {
          var Ui, ei;
          return null !== (Ui = null === (ei = ui.plugin(ii)) || void 0 === ei ? void 0 : ei.lu) && void 0 !== Ui ? Ui : ji.b.none
        }))
      });
      return [Wi, Gi, (0, ji.C)({
        class: "cm-codeNotesGutter",
        markers: ii => {
          const {
            doc: ui
          } = ii.state, Ui = ii.state.field(Wi).placed.map((ii => new nU(ii).range(ui.line(ii.lineNow).from)));
          return ki.y.of(Ui, !0)
        },
        initialSpacer: () => new nU(null),
        domEventHandlers: {
          mousedown: (ii, ui, Ui) => {
            const ei = ((ii, ui) => {
              const {
                placed: Ui,
                openLine: ei
              } = ii.state.field(Wi), Ri = Ui.find((ii => ii.lineNow === ui));
              return !!Ri && (ii.dispatch({
                effects: gU.of(ei === Ri.line ? null : Ri.line)
              }), !0)
            })(ii, ii.state.doc.lineAt(ui.from).number);
            return ei && Ui.preventDefault(), ei
          }
        }
      })]
    }
    var HU = Ui(42527);

    function EU(ii, ui, Ui) {
      const ei = Ui || "\n",
        Ri = ii.getSourceFile(ui);
      (null === Ri || void 0 === Ri ? void 0 : Ri.text) !== ei && (Ri && ii.deleteFile(ui), ii.createFile(ui, ei))
    }
    const fU = new WeakMap;

    function NU(ii, ui) {
      let Ui;
      const ei = new Map;
      return Ri => {
        var Wi, mi, li;
        null === (Wi = Ui) || void 0 === Wi || Wi.disconnect(), Ui = new KU;
        const Gi = Ui.whenVisible,
          Ii = ii.languageService.getCompletionsAtPosition(ui, Ri.pos, {}),
          vi = ii.getSourceFile(ui);
        if (!Ii) return {
          from: Ri.pos,
          options: []
        };
        let Si = null !== (mi = null === (li = Ii.optionalReplacementSpan) || void 0 === li ? void 0 : li.start) && void 0 !== mi ? mi : Ri.pos;
        if (!Ii.optionalReplacementSpan) {
          const ii = Ri.state.doc.sliceString(0, Ri.pos);
          for (; Si > 0 && /[\w$]/.test(ii[Si - 1]);) Si--
        }
        const Pi = Ii.entries.filter((ii => ii.kind !== Xi().ScriptElementKind.warning));
        return {
          from: Si,
          options: Pi.map((Ui => {
            var Wi, mi, li, Ii;
            const Pi = null !== (Wi = null === (mi = Ui.replacementSpan) || void 0 === mi ? void 0 : mi.start) && void 0 !== Wi ? Wi : Si,
              Di = Ui.replacementSpan ? Ui.replacementSpan.start + Ui.replacementSpan.length : Ri.pos,
              Zi = null !== (li = Ui.insertText) && void 0 !== li ? li : Ui.name;
            let Qi;
            const zi = () => (Qi || ii.getSourceFile(ui) !== vi || (Qi = ii.languageService.getCompletionEntryDetails(ui, Ri.pos, Ui.name, {}, Ui.source, {}, Ui.data)), Qi),
              Yi = {
                label: Ui.name,
                info: () => {
                  var ii;
                  const ui = Xi().displayPartsToString(null === (ii = zi()) || void 0 === ii ? void 0 : ii.documentation);
                  return ui ? document.createTextNode(ui) : null
                },
                apply: ii => {
                  ii.dispatch({
                    changes: {
                      from: Pi,
                      to: Di,
                      insert: Zi
                    },
                    selection: {
                      anchor: Pi + Zi.length
                    }
                  })
                }
              };
            return fU.set(Yi, {
              details: zi,
              whenVisible: Gi,
              knownType: ei,
              typeKey: `${Ui.name}\0${null!==(Ii=Ui.source)&&void 0!==Ii?Ii:""}`
            }), Yi
          }))
        }
      }
    }
    const yU = {
      position: 80,
      render(ii) {
        const ui = fU.get(ii);
        if (!ui) return null;
        const Ui = document.createElement("span");
        return Ui.className = "cm-completionDetail", Ui.textContent = ui.knownType.get(ui.typeKey) || "\xa0", ui.whenVisible(Ui, (() => {
          const ii = ui.details();
          if (ii) {
            const ei = Xi().displayPartsToString(ii.displayParts);
            ui.knownType.set(ui.typeKey, ei), Ui.textContent = ei || "\xa0"
          }
        })), Ui
      }
    };
    class KU {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ii => {
          for (const ei of ii) {
            var ui, Ui;
            if (ei.isIntersecting) null === (ui = this.observer) || void 0 === ui || ui.unobserve(ei.target), null === (Ui = this.callbacks.get(ei.target)) || void 0 === Ui || Ui()
          }
        })), this.whenVisible = (ii, ui) => {
          this.observer ? (this.callbacks.set(ii, ui), this.observer.observe(ii)) : ui()
        }
      }
      disconnect() {
        var ii;
        null === (ii = this.observer) || void 0 === ii || ii.disconnect()
      }
    }
    var cU = Ui(1366);
    const oU = new Set(["(", "{", "[", "<"]),
      FU = new Set([")", "}", "]", ">"]),
      xU = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function aU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Ui(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = [];
        for (const Ri of ii) {
          let ii;
          ii = "punctuation" === Ri.kind ? xU.text : "parameterName" === Ri.kind ? xU.parameterName : ui, ei.push({
            str: Ri.text,
            style: {
              color: ii,
              opacity: Ui ? .5 : void 0
            }
          })
        }
        return ei
      }
      const ei = [];
      if (ei.push(...Ui(ii.prefixDisplayParts, xU.text)), ii.parameters.length > 0) {
        ei.push("\n");
        for (let Ri = 0; Ri < ii.parameters.length; Ri++) {
          const Wi = ii.parameters[Ri];
          ei.push("\t"), ei.push(...Ui(Wi.displayParts, xU.parameter, null !== ui && Ri !== ui)), ei.push("\n")
        }
      }
      return ei.push(...Ui(ii.suffixDisplayParts, xU.suffix)), ii.documentation && (ei.push("\n\n"), ei.push(...Ui(ii.documentation, xU.docs))), ei
    }
    var AU = function(ii) {
      return ii[ii.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ii[ii.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ii
    }(AU || {});
    const MU = new Set([AU.DuplicateIdentifier]),
      bU = new Set([AU.VariableDefinedElsewhere]),
      JU = new Set([]),
      wU = "/index.js";

    function BU(ii) {
      return "/" + ii
    }

    function pU(ii) {
      return !!ii && ((0, Oi.n)(ii) || (0, Oi.j)(ii))
    }

    function LU(ii, ui, Ui) {
      return () => {
        let ei = [...ui.languageService.getSemanticDiagnostics(Ui), ...ui.languageService.getSyntacticDiagnostics(Ui)];
        return ei = ei.filter((ii => !(0, qi.C)(ii.start) && !(0, qi.C)(ii.length) && !MU.has(ii.code))), ii || (ei = ei.filter((ii => !bU.has(ii.code)))), ei.map((ii => ({
          from: ii.start,
          to: ii.start + ii.length,
          message: "string" === typeof ii.messageText ? ii.messageText : ii.messageText.messageText,
          severity: JU.has(ii.code) ? "warning" : "error"
        })))
      }
    }

    function CU(ii) {
      return ui => {
        const Ui = document.createElement("div");
        Ui.className = "CodeEditorTooltip";
        let ei = !1;
        return queueMicrotask((() => {
          ei || (li.render((0, cU.jsx)(Pi.b, {
            text: ii
          }), Ui), ui.requestMeasure())
        })), {
          dom: Ui,
          destroy() {
            ei = !0, queueMicrotask((() => {
              li.unmountComponentAtNode(Ui)
            }))
          }
        }
      }
    }

    function ie(ii, ui, Ui) {
      return ei => {
        var Ri;
        if (!ui) return [];
        const Wi = null === (Ri = ei.selection.IP[0]) || void 0 === Ri ? void 0 : Ri.head;
        if (void 0 === Wi) return [];
        const mi = ii.languageService.getSignatureHelpItems(Ui, Wi, {});
        if (!mi || !mi.items.length) return [];
        const li = mi.applicableSpan.start - mi.items[0].prefixDisplayParts.map((ii => ii.text)).join("").length,
          Gi = mi.applicableSpan.start,
          Ii = ei.doc.lineAt(Wi),
          vi = Ii.from,
          Si = Math.min(Ii.to, Wi);
        let Pi, Di;
        return li < vi ? (Pi = vi, Di = Si) : (Pi = li, Di = Gi), [{
          pos: Pi,
          end: Di,
          above: !1,
          create: CU(aU(mi.items[0], mi.argumentIndex))
        }]
      }
    }

    function ue(ii, ui) {
      return (Ui, ei, Ri) => {
        const Wi = ii.languageService.getQuickInfoAtPosition(ui, ei);
        if (!Wi) return [];
        const mi = Wi.textSpan.start,
          li = Wi.textSpan.start + Wi.textSpan.length;
        if (ei < mi || ei >= li) return [];
        if (Wi.kind === Xi().ScriptElementKind.memberFunctionElement || Wi.kind === Xi().ScriptElementKind.variableElement && "declare" === Wi.kindModifiers) {
          const ii = Wi.displayParts.findIndex((ii => "space" === ii.kind)); - 1 !== ii && (Wi.displayParts = Wi.displayParts.slice(ii));
          const ui = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Ui = Wi.displayParts.findIndex((ii => "punctuation" === ii.kind && "(" === ii.text)); - 1 !== Ui && (ui.prefixDisplayParts = Wi.displayParts.slice(0, Ui + 1), Wi.displayParts = Wi.displayParts.slice(Ui + 1));
          const ei = Wi.displayParts.findLastIndex((ii => "punctuation" === ii.kind && ")" === ii.text)); - 1 !== ei && (ui.suffixDisplayParts = Wi.displayParts.slice(ei), Wi.displayParts = Wi.displayParts.slice(0, ei));
          let Ri = 0,
            Gi = [];
          for (const mi of Wi.displayParts)
            if (oU.has(mi.text) ? Ri++ : FU.has(mi.text) && Ri--, "lineBreak" !== mi.kind) {
              if ("space" === mi.kind) {
                if (0 === Gi.length) continue;
                Gi.push({
                  kind: "space",
                  text: " "
                })
              } else Gi.push(mi);
              0 === Ri && "," === mi.text && (ui.parameters.push({
                displayParts: Gi
              }), Gi = [])
            } return Gi.length > 0 && ui.parameters.push({
            displayParts: Gi
          }), ui.documentation = Wi.documentation, [{
            pos: mi,
            end: li,
            above: !0,
            create: CU(aU(ui))
          }]
        }
        const Gi = [];
        for (const ii of Wi.displayParts) Gi.push({
          str: ii.text,
          style: {
            color: xU.text
          }
        });
        if (Wi.documentation) {
          Gi.push("\n\n");
          for (const ii of Wi.documentation) Gi.push({
            str: ii.text,
            style: {
              color: xU.docs
            }
          })
        }
        return [{
          pos: mi,
          end: li,
          above: !0,
          create: CU(Gi)
        }]
      }
    }
    const Ue = {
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
      semicolons: Xi().SemicolonPreference.Insert
    };
    const ee = Wi.f.define(),
      Re = {
        lineNumbers: !0,
        tabSize: 4
      };

    function We(ii) {
      let {
        isLobbyCode: ui,
        code: Ui,
        onChange: li,
        canEditCode: Pi,
        setTemporaryMessage: Zi,
        onEscape: qi,
        showTooltips: bi,
        lightMode: Ji,
        collabState: Bi,
        onRemoteDocChange: Li,
        files: Ci,
        activePath: iu,
        pluginName: Uu,
        pluginFile: eu,
        pluginSource: Ru,
        setActiveDocReplacer: mu,
        showAiHints: Gu,
        canAiChangeCode: Iu = Pi,
        consoleStore: Su
      } = ii;
      const [Pu, Du] = (0, mi.useState)(null), Zu = null === Bi || void 0 === Bi ? void 0 : Bi.version, Xu = null === Bi || void 0 === Bi ? void 0 : Bi.clientID, Qu = (0, mi.useRef)({
        isLobbyCode: ui,
        files: Ci,
        code: Ui,
        activePath: iu
      }), zu = (0, mi.useRef)(Li);
      zu.current = Li;
      const Yu = (0, mi.useRef)(null),
        du = (0, mi.useRef)(Bi);
      du.current = Bi;
      const tu = (0, mi.useRef)(null),
        Tu = (0, mi.useRef)(null),
        qu = (0, mi.useRef)(null),
        hu = (0, mi.useRef)(qi);
      hu.current = qi;
      const gu = (0, mi.useRef)(Ui);
      gu.current = Ui;
      const ru = (0, mi.useRef)(Ru);
      ru.current = Ru;
      const [ku] = (0, HU.v)(HU.l), [ju] = (0, HU.v)(HU.q), [Vu] = (0, HU.v)(HU.s), fu = function(ii, ui, Ui, ei) {
        return Ui ? `/plugin-preview/${Ui}/${null!==ei&&void 0!==ei?ei:"index.ts"}` : ii ? BU(null !== ui && void 0 !== ui ? ui : si.g) : wU
      }(ui, iu, Uu, eu);
      (0, mi.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ii,
            files: ui,
            code: Ui,
            activePath: ei
          } = Qu.current, Ri = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Xi().ModuleKind.ESNext,
            moduleResolution: Xi().ModuleResolutionKind.Bundler,
            target: Xi().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(di.g).map((ii => [ii.specifier, [ii.typesVfsPath]])))
            }
          }, Wi = new Map, mi = [];
          if (ii) {
            const ii = null !== ui && void 0 !== ui ? ui : {
              [si.g]: Ui || "\n"
            };
            for (const [ui, Ui] of Object.entries(ii)) {
              const ii = BU(ui);
              Wi.set(ii, Ui || "\n"), mi.push(ii)
            }
            const Ri = BU(null !== ei && void 0 !== ei ? ei : si.g);
            Wi.has(Ri) ? Wi.set(Ri, Ui || "\n") : (Wi.set(Ri, Ui || "\n"), mi.push(Ri)), Wi.set("/node_modules/@bloxd/index.d.ts", vi.default), mi.push("/node_modules/@bloxd/index.d.ts");
            for (const ui of Object.values(di.g)) {
              Wi.set(ui.typesVfsPath, ui.types), mi.push(ui.typesVfsPath);
              for (const [ii, Ui] of Object.entries(ui.files)) {
                const ei = `/plugin-preview/${ui.name}/${ii}`;
                Wi.set(ei, Ui || "\n"), mi.push(ei)
              }
            }
          } else Wi.set(wU, Ui || "\n"), mi.push(wU);
          Wi.set("/globals.d.ts", ii ? Ii.d : Gi.d), Wi.set("/lib.d.ts", Si.c), mi.push("/globals.d.ts", "/lib.d.ts");
          const li = Di.e(Wi),
            Pi = Di.i(li, mi, Xi(), Ri);
          Du({
            yS: Pi,
            fsMap: Wi
          })
        }()
      }), []), (0, mi.useEffect)((() => {
        var ii, ei;
        if (!Pu || !ui) return;
        const {
          yS: Ri,
          fsMap: Wi
        } = Pu;
        if (function(ii, ui, Ui) {
            const ei = new Set;
            for (const [Ri, Wi] of Object.entries(Ui)) {
              const Ui = BU(Ri);
              ei.add(Ui);
              const mi = Wi || "\n";
              ui.get(Ui) !== mi && (ui.set(Ui, mi), EU(ii, Ui, mi))
            }
            for (const Ri of [...ui.keys()]) "/globals.d.ts" === Ri || "/lib.d.ts" === Ri || Ri.startsWith("/node_modules/") || Ri.startsWith("/plugin-preview/") || ei.has(Ri) || (ui.delete(Ri), ii.getSourceFile(Ri) && ii.deleteFile(Ri))
          }(Ri, Wi, null !== Ci && void 0 !== Ci ? Ci : {
            [si.g]: Ui || "\n"
          }), Uu) return void EU(Ri, fu, Ru || "\n");
        const mi = null !== (ii = null === (ei = Yu.current) || void 0 === ei ? void 0 : ei.state.doc.toString()) && void 0 !== ii ? ii : Ui;
        EU(Ri, fu, mi || "\n")
      }), [Ci, iu, Pu, Uu, Ru, fu, Ui, ui]), (0, mi.useEffect)((() => {
        if (!Pu) return;
        const {
          yS: ii
        } = Pu;
        EU(ii, fu, (Uu ? Ru : Ui) || "\n")
      }), [Ui, Uu, Ru, fu, Pu]), (0, mi.useEffect)((() => () => {
        Tu.current && (Tu.current(), Tu.current = null)
      }), []), (0, mi.useEffect)((() => (mu(((ii, ui) => {
        if (Uu) return !1;
        const Ui = Yu.current,
          ei = du.current,
          Ri = ei ? (0, Oi.t)(ei.docKey) : null;
        if (!Ui || !ei || tu.current !== ei.clientID || ii !== Ri) return !1;
        const Wi = Ui.state.doc.toString();
        return Wi !== ui && Ui.dispatch({
          changes: {
            from: 0,
            to: Wi.length,
            insert: ui
          }
        }), !0
      })), () => {
        Yu.current = null, tu.current = null, mu(null)
      })), [mu, Uu]);
      const Nu = ui ? Uu ? null : null !== iu && void 0 !== iu ? iu : si.g : Cu.d,
        yu = lu(Yu, Nu);
      vu(Yu, Zi), (0, Ti.h)("FormatCode", (() => {
        if (!Pu || !Yu.current || Uu) return;
        const {
          yS: ii,
          fsMap: Ui
        } = Pu, ei = ii.getSourceFile(fu).getFullText();
        let Ri = 0;
        if (ui && Ci)
          for (const [ui, li] of Object.entries(Ci)) ui !== (null !== iu && void 0 !== iu ? iu : si.g) && (Ri += li.length);
        const Wi = function(ii, ui, Ui, ei, Ri) {
          const Wi = ii.languageService.getFormattingEditsForDocument(ei, Ue);
          if (!Wi.length) return gi.c.error("Code is already formatted.");
          Wi.sort(((ii, ui) => ui.span.start - ii.span.start));
          let mi = ii.getSourceFile(ei).getFullText();
          for (const li of Wi) mi = mi.slice(0, li.span.start) + li.ev + mi.slice(li.span.start + li.span.length);
          return mi !== (Ui ? (0, ti.o)(mi, Ri) : (0, ti.k)(mi)) ? gi.c.error("Formatting the code will go beyond the character limit.") : gi.c.value(mi)
        }(ii, 0, ui, fu, Ri);
        if (Wi.isError()) return void Zi({
          message: Wi.asError().message,
          type: "warning"
        });
        const mi = Wi.getValue();
        mi && (Yu.current.dispatch({
          changes: {
            from: 0,
            to: ei.length,
            insert: mi
          },
          selection: {
            anchor: mi.length
          }
        }), EU(ii, fu, mi), li(mi))
      }));
      const Ku = (0, mi.useMemo)((() => {
        if (!Pu) return [];
        const {
          yS: ii,
          fsMap: Ui
        } = Pu;
        ! function(ii, ui, Ui, ei) {
          if (ii.getSourceFile(Ui)) return;
          const Ri = ei || "\n";
          ui.set(Ui, Ri), ii.createFile(Ui, Ri)
        }(ii, Ui, fu, (Uu ? ru.current : gu.current) || "\n");
        const mi = ui && pU(Uu ? null !== eu && void 0 !== eu ? eu : "index.ts" : iu),
          li = [(0, Ri.d)({
            jsx: !1,
            typescript: mi
          }), Wi.d.highest(Wi.b.domEventHandlers({
            keydown: ii => (ii.stopPropagation(), !1)
          })), Wi.d.lowest(Wi.b.domEventHandlers({
            keydown: ii => "Escape" === ii.key && (hu.current(), !0)
          })), (0, ei.c)({
            override: [NU(ii, fu)],
            addToOptions: [yU]
          }), ji.m.fromClass(class {
            constructor(ii) {
              this.view = ii, this.timeout = null, this.scheduleParse()
            }
            update(ii) {
              (ii.docChanged || ii.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ii = this.view.viewport.to;
                (0, ci.hb)(this.view.state, ii) || (0, ci.H)(this.view, ii, oi) || this.scheduleParse()
              }), Fi))
            }
          }), ...uu, ...Wu, Wi.b.lineWrapping, Wi.i.define({
            create: ie(ii, bi, fu),
            update(ui, Ui) {
              const ei = Ui.effects.some((ii => ii.is(ee)));
              return Ui.docChanged || Ui.selection || ei ? (EU(ii, fu, Ui.state.doc.toString()), ie(ii, bi, fu)(Ui.state)) : ui
            },
            provide: ii => Wi.r.computeN([ii], (ui => ui.field(ii)))
          }), (0, Wi.o)(ue(ii, fu)), (0, zi.g)(LU(ui, ii, fu)), Wi.j.fromClass(class {
            constructor(ii) {
              this.view = ii, this.searchPanel = null
            }
            update(ii) {
              const ui = ii.view.dom.querySelector(".cm-search");
              if (ui !== this.searchPanel) {
                if (this.searchPanel = ui, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ii => {
                  "Escape" === ii.key && (0, Qi.d)(this.view), ii.stopPropagation()
                }))
              }
            }
          })];
        var Gi;
        ui && !Uu && Vu && li.push((Gi = {
          source: fi.c,
          now: Date.now,
          translate: su,
          plainWords: Ou
        }, [nu.init((() => Hu(Gi))), Eu(Gi), cu(Gi)])), Gu && !Uu && li.push(RU(ui ? null !== iu && void 0 !== iu ? iu : si.g : Cu.d, Iu)), Su && !Uu && li.push(VU(ui ? null !== iu && void 0 !== iu ? iu : si.g : Cu.d, {
          errors: ku,
          logs: ju
        }, Su));
        const Ii = du.current;
        if (Ii && !Uu) {
          li.push(... function(ii, ui, Ui, ei, Ri) {
            let Wi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const mi = (0, Oi.t)(Ui),
              li = ji.m.fromClass(class {
                constructor(ii) {
                  this.view = ii, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = Hi.h.subscribe("codeCollab", (ii => {
                    ii.docKey === mi && ii.type === Oi.e.Updates && (ii.updates ? this.applyUpdates(ii.updates) : this.pull())
                  })), this.runToken = Hi.h.subscribe("codeCollabRun", (ii => {
                    ii.docKey === mi && (this.queuedRuns.push({
                      runId: ii.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, ri.k)(this.view.state).length > 0) return;
                  const ii = Date.now() - fi.b / 2;
                  for (const {
                      runId: ui,
                      queuedAt: Ui
                    }
                    of this.queuedRuns) Ui >= ii && ni.gameBridge.send("sendCodeCollab", {
                    kU: Oi.c.Run,
                    jU: mi,
                    nU: ui
                  });
                  this.queuedRuns = []
                }
                applyUpdates(ii) {
                  const ui = JSON.parse(ii).map((ii => ({
                    clientID: ii.clientID,
                    changes: ki.ChangeSet.fromJSON(ii.changes)
                  })));
                  ui.length > 0 && (this.view.dispatch((0, ri.i)(this.view.state, ui)), Ri && Ri(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ii) {
                  Wi && (ii.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ii = (0, ri.k)(this.view.state);
                  if (this.pushing || !ii.length) return;
                  const ui = Date.now() - this.lastPushTime;
                  if (ui < Ki) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ki - ui)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Ni);
                  const Ui = (0, ri.g)(this.view.state),
                    Ri = ii.map((ii => ({
                      clientID: ii.clientID,
                      changes: ii.changes.toJSON()
                    }))),
                    Wi = JSON.stringify(Ri);
                  Wi.length <= Oi.f ? ni.gameBridge.send("sendCodeCollab", {
                    kU: Oi.c.Push,
                    jU: mi,
                    nU: Ui,
                    EU: Wi
                  }) : (0, Ei.postJsonWithMetricsCookiesAndJsonResponse)(`${ei.gsUrl}/code/collab-push`, Vi.i["collab-push"].toBuffer({
                    gameNameWithVariation: ei.gameNameWithVariation,
                    lobbyName: ei.lobbyName,
                    docKey: mi,
                    version: Ui,
                    updates: Wi
                  }), {
                    retries: 0
                  }).catch((ii => {
                    console.error("[CodeCollab] HTTP push failed", ii)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ii = (0, ri.g)(this.view.state);
                  (0, Ei.postJsonWithMetricsCookiesAndJsonResponse)(`${ei.gsUrl}/code/collab-pull`, Vi.i["collab-pull"].toBuffer({
                    gameNameWithVariation: ei.gameNameWithVariation,
                    lobbyName: ei.lobbyName,
                    docKey: mi,
                    fromVersion: ii
                  }), {
                    retries: 1
                  }).then((ii => {
                    this.destroyed || (ii.fullDoc ? Hi.h.dS("codeCollabRejoin", {
                      docKey: mi,
                      doc: ii.fullDoc,
                      version: ii.version
                    }) : this.applyUpdates(ii.updates))
                  })).catch((ii => {
                    console.error("[CodeCollab] Pull failed", ii)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ii = Date.now();
                  if (ii - this.lastCursorSent < yi) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), yi)));
                  this.lastCursorSent = ii;
                  const ui = this.view.state.selection.main;
                  ni.gameBridge.send("sendCodeCollab", {
                    kU: Oi.c.Cursor,
                    jU: mi,
                    KU: ui.anchor,
                    cU: ui.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Hi.h.unsubscribe(this.subToken), Hi.h.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ri.e)({
              startVersion: ii,
              clientID: ui
            }), li]
          }(Zu, Xu, Ii.docKey, Ii.httpConfig, (ii => {
            var ui;
            null === (ui = zu.current) || void 0 === ui || ui.call(zu, ii)
          }), Pi));
          const ii = function(ii, ui) {
            const Ui = (0, Oi.t)(ii);
            return {
              extensions: [wi],
              connect(ii) {
                if (ui) {
                  const Ui = ui.map((ii => ai.of({
                    playerId: ii.playerId,
                    playerName: ii.playerName,
                    colour: ii.colour,
                    anchor: ii.anchor,
                    head: ii.head,
                    lastMoved: Date.now()
                  })));
                  Ui.length > 0 && ii.dispatch({
                    effects: Ui
                  })
                }
                const ei = Hi.h.subscribe("codeCollab", (ui => {
                    if (ui.docKey === Ui)
                      if (ui.type === Oi.e.RemoteCursor) ii.dispatch({
                        effects: ai.of({
                          playerId: ui.playerId,
                          playerName: ui.playerName,
                          colour: ui.colour,
                          anchor: ui.anchor,
                          head: ui.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ui.type === Oi.e.Presence) {
                      const Ui = JSON.parse(ui.peers),
                        ei = new Set(Ui.map((ii => ii.playerId))),
                        Ri = ii.state.field(wi),
                        Wi = [];
                      for (const [ii] of Ri.cursors) ei.has(ii) || Wi.push(Ai.of(ii));
                      Wi.length > 0 && ii.dispatch({
                        effects: Wi
                      })
                    }
                  })),
                  Ri = setInterval((() => {
                    ii.dom.isConnected ? ii.dispatch({
                      effects: Mi.of(Date.now())
                    }) : clearInterval(Ri)
                  }), xi);
                return () => {
                  Hi.h.unsubscribe(ei), clearInterval(Ri)
                }
              }
            }
          }(Ii.docKey, Ii.existingCursors);
          li.push(...ii.extensions), qu.current = ii.connect
        } else qu.current = null;
        return li
      }), [ui, Pu, bi, Zu, Xu, fu, iu, Uu, eu, Pi, Gu, Iu, ku, ju, Vu, Su]);
      if (!Pu || !Bi && !Uu) return (0, cU.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, cU.jsx)(Yi.e, {})
      });
      const ou = Uu ? `plugin-${Uu}-${null!==eu&&void 0!==eu?eu:"index.ts"}` : Bi ? `collab-${Bi.clientID}` : `local-${ui}`;
      return (0, cU.jsx)(Wi.l, {
        value: Uu ? null !== Ru && void 0 !== Ru ? Ru : "" : Ui,
        onChange: li,
        extensions: Ku,
        className: "CodeEditorContent",
        theme: Ji ? Lu : "dark",
        editable: Pi && !Uu,
        basicSetup: Re,
        onCreateEditor: ii => {
          var ui;
          Yu.current = ii, tu.current = null !== (ui = null === Bi || void 0 === Bi ? void 0 : Bi.clientID) && void 0 !== ui ? ui : null, yu(ii), Tu.current && Tu.current(), qu.current && (Tu.current = qu.current(ii))
        }
      }, ou)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);