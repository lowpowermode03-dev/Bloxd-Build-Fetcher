export const id = 362;
export const ids = [362];
export const modules = {
  55119: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => vs
    });
    var sw = xw(55126),
      Kw = xw(55164),
      ow = xw(55172),
      vw = xw(66),
      Ow = xw(77),
      Ww = xw(55196),
      Sw = xw(55204),
      Cw = xw(8482),
      Hw = xw(55206),
      bw = xw(2797),
      mw = xw(55210),
      Dw = xw(55227),
      Yw = xw.n(Dw),
      tw = xw(55180),
      Mw = xw(55188),
      nw = xw(2059),
      Vw = xw(43022),
      Iw = xw(821),
      Nw = xw(4987),
      Pw = xw(42243),
      yw = xw(2038),
      Ew = xw(476),
      fw = xw(1612),
      Jw = xw(55290),
      pw = xw(55133),
      Tw = xw(55142),
      Uw = xw(2826),
      iw = xw(4242),
      aw = xw(17),
      Aw = xw(1481),
      jw = xw(43101);
    const hw = 1e4,
      qw = 250,
      uw = 250;
    var rw = xw(55153);
    const lw = 50,
      kw = 100;
    const Qw = 2e3,
      Rw = pw.B.define(),
      zw = pw.B.define(),
      ew = pw.B.define();
    class Gw extends Tw.n {
      constructor(ww, dw, xw) {
        super(), this.colour = ww, this.playerName = dw, this.showName = xw
      }
      toDOM() {
        const ww = document.createElement("span");
        ww.className = "cm-remote-cursor-wrapper", ww.style.borderLeftColor = this.colour;
        const dw = document.createElement("span");
        if (dw.className = "cm-remote-cursor", dw.style.borderLeftColor = this.colour, ww.appendChild(dw), this.showName) {
          const dw = document.createElement("span");
          dw.className = "cm-remote-cursor-name", dw.style.backgroundColor = this.colour, dw.textContent = this.playerName, ww.appendChild(dw)
        }
        return ww
      }
      eq(ww) {
        return this.colour === ww.colour && this.playerName === ww.playerName && this.showName === ww.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Fw(ww, dw) {
      const xw = [],
        sw = [];
      for (const [, vw] of ww) {
        const ww = dw - vw.lastMoved < Qw;
        if (xw.push({
            pos: vw.head,
            decoration: Tw.d.widget({
              widget: new Gw(vw.colour, vw.playerName, ww),
              side: 1
            })
          }), vw.anchor !== vw.head) {
          const ww = Math.min(vw.anchor, vw.head),
            dw = Math.max(vw.anchor, vw.head);
          sw.push({
            from: ww,
            to: dw,
            decoration: Tw.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${vw.colour}33`
              }
            })
          })
        }
      }
      const Kw = new pw.u,
        ow = [];
      for (const vw of xw) ow.push({
        bias: 1,
        deco: vw.decoration,
        from: vw.pos,
        to: vw.pos
      });
      for (const vw of sw) ow.push({
        bias: 0,
        deco: vw.decoration,
        from: vw.from,
        to: vw.to
      });
      ow.sort(((ww, dw) => ww.from - dw.from || ww.deco.startSide - dw.deco.startSide || ww.bias - dw.bias));
      for (const vw of ow) Kw.add(vw.from, vw.to, vw.deco);
      return Kw.finish()
    }
    const Zw = pw.F.define({
      create: () => ({
        cursors: new Map,
        Nd: Tw.d.none
      }),
      update(ww, dw) {
        let xw = ww.cursors,
          sw = !1;
        if (dw.docChanged) {
          const ww = new Map;
          for (const [sw, Kw] of xw) ww.set(sw, {
            ...Kw,
            anchor: dw.changes.mapPos(Kw.anchor, 1),
            head: dw.changes.mapPos(Kw.head, 1)
          });
          xw = ww, sw = !0
        }
        for (const Kw of dw.effects)
          if (Kw.is(Rw)) {
            if (!Number.isInteger(Kw.value.anchor) || !Number.isInteger(Kw.value.head)) {
              console.warn(`Code Editor: ignored player ${Kw.value.playerId}'s cursor at ${Kw.value.anchor}-${Kw.value.head}`);
              continue
            }
            const ow = dw.state.doc.length,
              vw = {
                ...Kw.value,
                anchor: Math.min(Kw.value.anchor, ow),
                head: Math.min(Kw.value.head, ow)
              };
            xw === ww.cursors && (xw = new Map(xw)), xw.set(vw.playerId, vw), sw = !0
          } else Kw.is(zw) ? xw.has(Kw.value) && (xw === ww.cursors && (xw = new Map(xw)), xw.delete(Kw.value), sw = !0) : Kw.is(ew) && (sw = !0);
        return sw ? {
          cursors: xw,
          Nd: Fw(xw, Date.now())
        } : ww
      },
      provide: ww => Tw.g.Nd.from(ww, (ww => ww.Nd))
    });
    const Xw = pw.B.define(),
      Bw = Tw.d.mark({
        class: "CodeInsertFlash"
      }),
      Lw = pw.F.define({
        create: () => Tw.d.none,
        update(ww, dw) {
          let xw = ww.map(dw.changes);
          for (const sw of dw.effects) sw.is(Xw) && (xw = sw.value ? Tw.d.set(Bw.range(sw.value.from, sw.value.to)) : Tw.d.none);
          return xw
        },
        provide: ww => Tw.g.Nd.from(ww)
      }),
      gw = pw.F.define({
        create: () => !1,
        update: (ww, dw) => ww || void 0 !== dw.annotation(pw.J.userEvent) && !dw.annotation(pw.J.remote)
      }),
      wd = [Lw, gw];

    function dd(ww) {
      return ww.field(gw)
    }
    const xd = pw.B.define(),
      sd = ["CodeLineFlash", "CodeLineFlashAgain"].map((ww => Tw.d.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${ww} 1500ms ease-out`
        }
      }))),
      Kd = [pw.F.define({
        create: () => Tw.d.none,
        update(ww, dw) {
          let xw = ww.map(dw.changes);
          for (const sw of dw.effects)
            if (sw.is(xd)) {
              const ww = sd[xw.iter().value === sd[0] ? 1 : 0];
              xw = null === sw.value ? Tw.d.none : Tw.d.set(ww.range(sw.value))
            } return xw
        },
        provide: ww => Tw.g.Nd.from(ww)
      }), Tw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.timer = void 0
        }
        update(ww) {
          ww.transactions.some((ww => ww.effects.some((ww => ww.is(xd) && null !== ww.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: xd.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      od = 3e4;

    function vd(ww, dw) {
      const xw = (0, vw.useRef)(null);
      (0, vw.useEffect)((() => {
        var ww;
        (null === (ww = xw.current) || void 0 === ww ? void 0 : ww.path) !== dw && (xw.current = null)
      }), [dw]);
      const sw = ww => {
        var sw;
        const Kw = xw.current;
        if (null === ww || void 0 === ww || !ww.dom.isConnected || !Kw || Kw.path !== dw) return;
        xw.current = null;
        const {
          Vb: vw
        } = Kw;
        if (vw && null !== vw.text && performance.now() - vw.at < od) {
          const dw = function(ww, dw) {
            if (ww === dw) return null;
            const xw = Math.min(ww.length, dw.length);
            let sw = 0;
            for (; sw < xw && ww[sw] === dw[sw];) sw++;
            let Kw = 0;
            for (; Kw < xw - sw && ww[ww.length - 1 - Kw] === dw[dw.length - 1 - Kw];) Kw++;
            return {
              from: sw,
              to: ww.length - Kw,
              insert: dw.slice(sw, dw.length - Kw)
            }
          }(ww.state.doc.toString(), vw.text);
          null !== dw && ww.dispatch({
            changes: dw,
            userEvent: vw.placed ? "input" : void 0
          })
        }
        const {
          doc: Ow
        } = ww.state, Ww = Ow.line(Math.min(Math.max(Kw.line, 1), Ow.lines)), Sw = Ww.from + Math.min(null !== (sw = Kw.column) && void 0 !== sw ? sw : 0, Ww.length), Cw = [ow.c.scrollIntoView(Sw, {
          y: "center"
        }), ...vw ? [] : [xd.of(Ww.from)]];
        ww.dispatch({
          selection: {
            anchor: Sw
          },
          effects: Cw,
          userEvent: null !== vw && void 0 !== vw && vw.placed ? "select" : void 0
        }), !1 !== (null === vw || void 0 === vw ? void 0 : vw.focused) && ww.focus()
      };
      return (0, yw.h)("CodeEditorGoToLine", (dw => {
        xw.current = dw, sw(ww.current)
      })), (0, yw.h)("CodeEditorKeepEdits", (() => {
        const sw = ww.current;
        if (null === sw || !sw.dom.isConnected || null === dw) return;
        const {
          doc: Kw,
          selection: ow
        } = sw.state, {
          head: vw
        } = ow.main, Ow = Kw.lineAt(vw), Ww = {
          text: (0, Jw.k)(sw.state).length > 0 ? Kw.toString() : null,
          at: performance.now(),
          focused: sw.hasFocus,
          placed: dd(sw.state)
        };
        xw.current = {
          path: dw,
          line: Ow.number,
          column: vw - Ow.from,
          Vb: Ww
        }
      })), ww => {
        var Kw;
        const ow = xw.current;
        !1 === (null === ow || void 0 === ow || null === (Kw = ow.Vb) || void 0 === Kw ? void 0 : Kw.focused) && ow.path === dw || ww.focus(), sw(ww)
      }
    }
    var Od = xw(6096),
      Wd = xw(1567);

    function Sd(ww, dw) {
      const {
        t: xw
      } = (0, Wd.I)();
      (0, yw.h)("CodeEditorInsertText", (sw => {
        let {
          text: Kw,
          focus: ow
        } = sw;
        const vw = ww.current,
          Ow = null !== vw && void 0 !== vw && vw.dom.isConnected ? function(ww, dw) {
            if (!dd(ww)) return null;
            const {
              from: xw,
              to: sw
            } = ww.selection.main, Kw = xw + dw.length;
            return {
              changes: {
                from: xw,
                to: sw,
                insert: dw
              },
              selection: {
                anchor: Kw
              },
              effects: [Tw.g.scrollIntoView(Kw, {
                y: "center"
              }), Xw.of({
                from: xw,
                to: Kw
              })],
              userEvent: "input"
            }
          }(vw.state, Kw) : null;
        null !== vw && null !== Ow ? (vw.dispatch(Ow), ow && vw.focus(), setTimeout((() => {
          vw.dom.isConnected && vw.dispatch({
            effects: Xw.of(null)
          })
        }), 1500)) : (0, Od.g)(Kw).then((() => {
          dw({
            message: xw("codeEditorWorld:pickCopied", {
              coords: Kw
            }),
            type: "success"
          })
        }), (ww => {
          console.error("Pick could not copy the coordinates", ww), dw({
            message: xw("codeEditorWorld:pickPlaceCursor", {
              coords: Kw
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Cd = xw(43095);

    function Hd(ww, dw) {
      var xw;
      if ("ExportDeclaration" === ww.name) {
        var sw;
        const xw = null !== (sw = ww.getChild("FunctionDeclaration")) && void 0 !== sw ? sw : ww.getChild("VariableDeclaration");
        return xw ? Hd(xw, dw) : []
      }
      if ("FunctionDeclaration" === ww.name || "VariableDeclaration" === ww.name) return ww.getChildren("VariableDefinition");
      const Kw = "ExpressionStatement" === ww.name ? null === (xw = ww.getChild("AssignmentExpression")) || void 0 === xw ? void 0 : xw.firstChild : null;
      return "VariableName" === (null === Kw || void 0 === Kw ? void 0 : Kw.name) ? [Kw] : "MemberExpression" === (null === Kw || void 0 === Kw ? void 0 : Kw.name) && "globalThis." === dw(Kw.from, Kw.from + 11) && Kw.lastChild ? [Kw.lastChild] : []
    }
    var bd = xw(43e3);
    const md = 3e3;

    function Dd(ww) {
      return ww >= 10 ? 5 * Math.round(ww / 5) : Math.max(1, Math.round(ww))
    }

    function Yd(ww) {
      return ww < 10 ? Math.round(10 * ww) / 10 : ww < 1e3 ? Math.round(ww) : 100 * Math.round(ww / 100)
    }

    function td(ww) {
      const dw = Math.floor(ww / 1e3);
      return dw < 60 ? {
        unit: "s",
        count: dw
      } : {
        unit: "min",
        count: Math.floor(dw / 60)
      }
    }
    var cd = xw(10181),
      Md = xw(1619);

    function nd(ww, dw) {
      return (0, Wd.D)(Md.f.get().getCurrentLanguageCode(), ww, dw)
    }

    function Vd() {
      return Md.f.get().getCurrentLanguageCode() === Md.e.ENGLISH ? cd.p : new Map
    }

    function Id(ww, dw) {
      let {
        agoMs: xw
      } = ww;
      if (null === xw || xw < 1e3) return dw("codeEditorWhatRan:justNow");
      const {
        unit: sw,
        count: Kw
      } = td(xw);
      return dw("s" === sw ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Kw)
      })
    }

    function Nd(ww, dw) {
      let {
        errors: xw
      } = ww;
      return 1 === xw ? dw("codeEditorConsole:activityErrorsOne") : dw("codeEditorConsole:activityErrors", {
        count: String(xw)
      })
    }

    function Pd(ww, dw) {
      let {
        ms: xw
      } = ww;
      const sw = Yd(xw);
      return sw < 1e3 ? dw("codeEditorWhatRan:msTotal", {
        ms: String(sw)
      }) : dw("codeEditorWhatRan:secondsTotal", {
        seconds: (sw / 1e3).toFixed(1)
      })
    }

    function yd(ww, dw) {
      let xw;
      return "waiting" === ww.state ? dw("codeEditorWhatRan:notYet") : (xw = "running" === ww.state ? dw("codeEditorWhatRan:running", {
        count: String(Dd(ww.perSecond))
      }) : 1 === ww.runs ? dw("codeEditorWhatRan:ranOnce", {
        ago: Id(ww, dw)
      }) : dw("codeEditorWhatRan:ranTimes", {
        count: String(ww.runs),
        ago: Id(ww, dw)
      }), xw = dw("codeEditorWhatRan:withTotal", {
        label: xw,
        total: Pd(ww, dw)
      }), ww.errors > 0 ? dw("codeEditorWhatRan:withErrors", {
        label: xw,
        errors: Nd(ww, dw)
      }) : xw)
    }

    function Ed(ww, dw, xw) {
      const sw = xw.get(ww);
      return void 0 === sw ? dw("codeEditorWhatRan:waitsForUnknown") : dw("codeEditorWhatRan:waitsFor", {
        when: sw
      })
    }
    const fd = 1e3,
      Jd = 3e3,
      pd = pw.B.define(),
      Td = pw.F.define({
        create: () => null,
        update(ww, dw) {
          for (const xw of dw.effects) xw.is(pd) && (ww = xw.value);
          return ww
        }
      });

    function Ud(ww) {
      var dw;
      return JSON.stringify(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.map((ww => {
        let {
          callback: dw,
          state: xw,
          runs: sw,
          errors: Kw,
          ms: ow,
          fresh: vw,
          perSecond: Ow,
          agoMs: Ww
        } = ww;
        return [dw, xw, sw, Kw, Yd(ow), vw, Dd(Ow), null === Ww ? null : td(Ww)]
      }))) && void 0 !== dw ? dw : null)
    }

    function Ad(ww) {
      var dw;
      let {
        source: xw,
        now: sw
      } = ww;
      const {
        activity: Kw,
        runs: ow
      } = xw.getState();
      return null === Kw || "notStarted" === (null === (dw = (0, Cd.j)(ow)) || void 0 === dw ? void 0 : dw.verdict) ? null : function(ww, dw) {
        const xw = Math.max(1, ww.windowMs / 1e3);
        return ww.callbacks.filter((ww => {
          let {
            callback: dw
          } = ww;
          return dw !== bd.k
        })).map((ww => {
          let {
            callback: sw,
            runs: Kw,
            recentRuns: ow,
            errors: vw,
            ms: Ow,
            lastRanAt: Ww
          } = ww;
          const Sw = null === Ww ? null : Math.max(0, dw - Ww),
            Cw = ow / xw;
          let Hw = "waiting";
          return null !== Sw && (Hw = Cw > 1 ? "running" : "ran"), {
            callback: sw,
            state: Hw,
            runs: Kw,
            errors: vw,
            ms: Ow,
            fresh: null !== Sw && Sw <= md,
            perSecond: Cw,
            agoMs: Sw
          }
        }))
      }(Kw, sw())
    }

    function jd(ww) {
      return Tw.j.fromClass(class {
        constructor(dw) {
          this.view = dw, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Ud(dw.state.field(Td)), this.unsubscribe = ww.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), fd)
        }
        refresh() {
          let dw = Ad(ww);
          const xw = this.view.state.field(Td);
          null === dw && null !== xw ? (this.clearedAt ??= ww.now(), ww.now() - this.clearedAt < Jd && (dw = xw)) : this.clearedAt = null;
          const sw = Ud(dw);
          sw !== this.shown && (this.shown = sw, this.view.dispatch({
            effects: pd.of(dw)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class hd extends Tw.n {
      constructor(ww, dw) {
        super(), this.text = ww, this.className = dw
      }
      eq(ww) {
        return ww.text === this.text && ww.className === this.className
      }
      toDOM() {
        const ww = document.createElement("span");
        return ww.className = this.className, ww.textContent = this.text, ww
      }
    }
    class qd extends Tw.n {
      constructor(ww, dw) {
        super(), this.title = ww, this.text = dw
      }
      eq(ww) {
        return ww.title === this.title && ww.text === this.text
      }
      toDOM() {
        const ww = document.createElement("div");
        ww.className = "WhatRanWaitingBox";
        const dw = document.createElement("strong");
        return dw.textContent = this.title, ww.append(dw, ` ${this.text}`), ww
      }
    }

    function ud(ww) {
      let {
        state: dw,
        fresh: xw,
        errors: sw
      } = ww;
      return `WhatRan-${dw}${xw?" WhatRanFresh":""}${sw>0?" WhatRanErrors":""}`
    }

    function rd(ww, dw) {
      let {
        translate: xw,
        plainWords: sw
      } = dw;
      const Kw = ww.field(Td);
      if (null === Kw) return Tw.d.none;
      const ow = new Map(Kw.map((ww => [ww.callback, ww]))),
        vw = (dw, xw) => ww.sliceDoc(dw, xw),
        Ow = sw(),
        Ww = [];
      for (const {
          callback: Sw,
          from: Cw,
          to: Hw
        }
        of
        function(ww, dw, xw) {
          const sw = new Map;
          for (let Kw = ww.topNode.firstChild; null !== Kw; Kw = Kw.nextSibling)
            for (const ww of Hd(Kw, dw)) {
              const ow = dw(ww.from, ww.to);
              xw.has(ow) && (sw.delete(ow), sw.set(ow, {
                callback: ow,
                from: Kw.from,
                to: Kw.to
              }))
            }
          return [...sw.values()]
        }((0, rw.kb)(ww), vw, new Set(ow.keys()))) {
        const dw = ow.get(Sw),
          sw = ud(dw),
          Kw = Tw.d.line({
            class: `WhatRanLine ${sw}`
          }),
          vw = ww.doc.lineAt(Cw),
          bw = ww.doc.lineAt(Hw);
        for (let xw = vw.number; xw <= bw.number; xw++) Ww.push(Kw.range(ww.doc.line(xw).from));
        const mw = new hd(yd(dw, xw), `WhatRanLabel ${sw}`);
        if (Ww.push(Tw.d.widget({
            widget: mw,
            side: 1
          }).range(vw.to)), "waiting" === dw.state) {
          const ww = new qd(xw("codeEditorWhatRan:waitingTitle"), Ed(Sw, xw, Ow));
          Ww.push(Tw.d.widget({
            widget: ww,
            block: !0,
            side: 2
          }).range(vw.to))
        }
      }
      return Tw.d.set(Ww, !0)
    }

    function ld(ww) {
      return pw.F.define({
        create: dw => rd(dw, ww),
        update: (dw, xw) => xw.state.field(Td) !== xw.startState.field(Td, !1) || xw.docChanged || (0, rw.kb)(xw.state) !== (0, rw.kb)(xw.startState) ? rd(xw.state, ww) : dw,
        provide: ww => Tw.g.Nd.from(ww)
      })
    }
    var kd = xw(55160);
    const Qd = "#e45649",
      Rd = "#383a42",
      zd = "#696c77",
      ed = "#986801",
      Gd = "#e5e5e6",
      Fd = "#fafafa",
      Zd = "#eaeaeb",
      Xd = "#526fff",
      Bd = Tw.g.theme({
        "&": {
          color: Rd,
          backgroundColor: Fd
        },
        ".cm-content": {
          caretColor: Xd
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Xd
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Rd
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
          backgroundColor: Fd,
          color: zd,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Gd
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Zd
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Zd,
          borderBottomColor: Zd
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Gd,
            color: Rd
          }
        }
      }, {
        dark: !1
      }),
      Ld = rw.e.define([{
        tag: kd.l.keyword,
        color: "#a626a4"
      }, {
        tag: [kd.l.name, kd.l.deleted, kd.l.character, kd.l.propertyName, kd.l.macroName],
        color: Qd
      }, {
        tag: [kd.l.function(kd.l.variableName), kd.l.labelName],
        color: "#4078f2"
      }, {
        tag: [kd.l.color, kd.l.constant(kd.l.name), kd.l.standard(kd.l.name)],
        color: ed
      }, {
        tag: [kd.l.definition(kd.l.name), kd.l.separator],
        color: Rd
      }, {
        tag: [kd.l.typeName, kd.l.className, kd.l.number, kd.l.changed, kd.l.annotation, kd.l.modifier, kd.l.self, kd.l.namespace],
        color: "#c18401"
      }, {
        tag: [kd.l.operator, kd.l.operatorKeyword, kd.l.url, kd.l.escape, kd.l.regexp, kd.l.link, kd.l.special(kd.l.string)],
        color: "#0184bc"
      }, {
        tag: [kd.l.meta, kd.l.comment],
        color: zd
      }, {
        tag: kd.l.strong,
        fontWeight: "bold"
      }, {
        tag: kd.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: kd.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: kd.l.link,
        color: zd,
        textDecoration: "underline"
      }, {
        tag: kd.l.heading,
        fontWeight: "bold",
        color: Qd
      }, {
        tag: [kd.l.atom, kd.l.bool, kd.l.special(kd.l.variableName)],
        color: ed
      }, {
        tag: [kd.l.processingInstruction, kd.l.string, kd.l.inserted],
        color: "#50a14f"
      }, {
        tag: kd.l.invalid,
        color: "#000000"
      }]),
      gd = [Bd, (0, rw.gb)(Ld)];
    var wx = xw(43115),
      dx = xw(55297);
    const xx = ow.h.define(),
      sx = ow.i.define({
        create: () => !1,
        update(ww, dw) {
          for (const xw of dw.effects) xw.is(xx) && (ww = xw.value);
          return ww
        }
      }),
      Kx = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ox(ww, dw) {
      return [sx, ow.l.fromClass(class {
        constructor(ww) {
          this.view = ww, this.onDown = ww => {
            const dw = ww.target instanceof Element && null !== ww.target.closest(".cm-tooltip");
            0 !== ww.button || dw || this.view.state.field(sx) || this.view.dispatch({
              effects: xx.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(sx) && this.view.dispatch({
              effects: xx.of(!1)
            })
          }, ww.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), ow.s.compute(["selection", sx], (xw => function(ww, dw, xw) {
        const sw = ww.selection.main;
        return sw.empty || ww.field(sx) || ww.sliceDoc(sw.from, sw.to).trim().length < 2 ? null : {
          pos: sw.from,
          above: !0,
          create: ww => {
            const sw = document.createElement("div");
            sw.className = "CodeSelectionActions", sw.setAttribute("role", "toolbar"), sw.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Kw,
                label: ow
              }
              of Kx) {
              if (!xw && "explain" !== Kw) continue;
              const vw = document.createElement("button");
              vw.type = "button", vw.textContent = ow, "change" !== Kw && (vw.title = dx.c, vw.dataset.asksAi = "true"), vw.addEventListener("mousedown", (ww => {
                ww.preventDefault()
              })), vw.addEventListener("click", (() => {
                const xw = ww.state.selection.main;
                if (xw.empty) return;
                const sw = {
                  action: Kw,
                  path: dw,
                  fromLine: ww.state.doc.lineAt(xw.from).number,
                  toLine: ww.state.doc.lineAt(xw.to > xw.from && ww.state.doc.lineAt(xw.to).from === xw.to ? xw.to - 1 : xw.to).number,
                  text: ww.state.sliceDoc(xw.from, xw.to)
                };
                aw.m.Mb("WorldCodeAiSelection", sw), ww.dispatch({
                  selection: {
                    anchor: xw.to
                  }
                })
              })), sw.appendChild(vw)
            }
            return {
              dom: sw
            }
          }
        }
      }(xw, ww, dw)))]
    }
    var vx = xw(43088);
    const Ox = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Wx = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Sx(ww, dw) {
      const xw = ww[dw];
      let sw = "",
        Kw = !1,
        ow = dw + 1;
      for (; ow < ww.length && ww[ow] !== xw && ("`" === xw || "\n" !== ww[ow]);)
        if ("\\" !== ww[ow]) "`" === xw && "$" === ww[ow] && "{" === ww[ow + 1] && (Kw = !0), Kw || (sw += ww[ow]), ow++;
        else {
          var vw;
          const dw = null !== (vw = ww[ow + 1]) && void 0 !== vw ? vw : "";
          var Ow;
          Kw || (sw += null !== (Ow = Wx[dw]) && void 0 !== Ow ? Ow : dw), ow += 2
        } return {
        end: ow + 1,
        text: sw,
        dynamic: Kw
      }
    }

    function Cx(ww) {
      const dw = [],
        xw = new Map,
        sw = [];
      let Kw = 1,
        ow = 0;
      for (; ow < ww.length;) {
        const Ow = ww[ow];
        if ("\n" === Ow) Kw++, ow++;
        else if ("/" === Ow && "/" === ww[ow + 1]) ow = ww.indexOf("\n", ow), ow = -1 === ow ? ww.length : ow;
        else if ("/" === Ow && "*" === ww[ow + 1]) {
          const dw = ww.indexOf("*/", ow + 2),
            xw = -1 === dw ? ww.length : dw + 2;
          Kw += ww.slice(ow, xw).split("\n").length - 1, ow = xw
        } else if ("'" === Ow || '"' === Ow || "`" === Ow) {
          const {
            end: dw
          } = Sx(ww, ow);
          Kw += ww.slice(ow, dw).split("\n").length - 1, ow = dw
        } else if ("{" === Ow) sw.push(ow++);
        else if ("}" === Ow) {
          const ww = sw.pop();
          void 0 !== ww && xw.set(ww, ow), ow++
        } else {
          var vw;
          Ox.lastIndex = ow;
          if (!(/[\w$.]/.test(null !== (vw = ww[ow - 1]) && void 0 !== vw ? vw : "") ? null : Ox.exec(ww))) {
            ow++;
            continue
          }
          const xw = Ox.lastIndex,
            sw = ww[xw],
            Ow = "'" === sw || '"' === sw || "`" === sw ? Sx(ww, xw).text : "";
          dw.push({
            pos: ow,
            line: Kw,
            literal: "" === Ow ? null : Ow
          }), ow = xw
        }
      }
      return {
        code: ww,
        logCalls: dw,
        closingBrace: xw
      }
    }

    function Hx(ww, dw) {
      const xw = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${sw=dw,sw.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var sw;
      const Kw = [...ww.matchAll(xw)];
      if (1 !== Kw.length) return;
      const {
        index: ow
      } = Kw[0];
      return {
        line: ww.slice(0, ow).split("\n").length,
        index: ow,
        end: ow + Kw[0][0].length
      }
    }

    function bx(ww, dw) {
      var xw;
      return null === (xw = Hx(ww, dw)) || void 0 === xw ? void 0 : xw.line
    }

    function mx(ww, dw) {
      const xw = Hx(ww.code, dw);
      if (!xw) return;
      const sw = ww.code.indexOf("\n", ww.code.indexOf("\n", xw.end) + 1),
        Kw = -1 === sw ? ww.code.length : sw;
      for (const [ow, vw] of ww.closingBrace)
        if (ow >= xw.end && ow < Kw) return {
          from: ow,
          to: vw
        }
    }

    function Dx(ww, dw, xw, sw) {
      const Kw = new Map;
      for (const vw of new Set([...sw, xw])) {
        const dw = mx(ww, vw);
        dw && Kw.set(vw, dw)
      }
      if (xw !== bd.k && !Kw.has(xw)) return;
      const ow = ww.logCalls.filter((ww => {
        if (null !== ww.literal && !dw.startsWith(`"${ww.literal}`)) return !1;
        for (const [dw, sw] of Kw)
          if (dw !== xw && ww.pos > sw.from && ww.pos < sw.to) return !1;
        return !0
      }));
      return 1 === ow.length ? ow[0].line : void 0
    }

    function Yx(ww) {
      var dw;
      const xw = ww.runs.at(-1);
      return "pending" === (null === xw || void 0 === xw ? void 0 : xw.verdict) ? null : null !== (dw = null === xw || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : 0
    }

    function tx(ww, dw) {
      return "notStarted" === ww.kind || "notStarted" !== (null === dw || void 0 === dw ? void 0 : dw.verdict) && ("error" === ww.kind || "log" === ww.kind)
    }

    function cx(ww, dw, xw) {
      const sw = (0, bd.o)(ww.kind);
      return {
        line: dw,
        kind: sw ? "error" : "log",
        anchor: xw,
        ...void 0 !== ww.callback ? {
          callback: ww.callback
        } : {},
        text: sw ? (0, vx.e)(ww.text).text : ww.text,
        raw: ww.text,
        count: ww.count,
        lastAt: ww.lastAt,
        emptyValue: sw && /\b(?:undefined|null)\b/.test(ww.text),
        entryIds: [ww.id]
      }
    }

    function Mx(ww) {
      return ("error" === ww.kind ? 2 : 0) + ("line" === ww.anchor ? 1 : 0)
    }

    function nx(ww, dw, xw, sw) {
      var Kw;
      const ow = ww.runs.at(-1),
        vw = null !== (Kw = null === ow || void 0 === ow ? void 0 : ow.callbacks) && void 0 !== Kw ? Kw : [],
        Ow = new Map,
        Ww = ww => {
          const dw = Ow.get(ww.line);
          Ow.set(ww.line, dw ? function(ww, dw) {
            const [xw, sw] = Mx(dw) > Mx(ww) || Mx(dw) === Mx(ww) && dw.lastAt >= ww.lastAt ? [dw, ww] : [ww, dw];
            return {
              ...xw,
              count: xw.kind === sw.kind ? xw.count + sw.count : xw.count,
              lastAt: Math.max(xw.lastAt, sw.lastAt),
              entryIds: [...xw.entryIds, ...sw.entryIds]
            }
          }(dw, ww) : ww)
        };
      let Sw;
      for (const Cw of function(ww) {
          const dw = Yx(ww);
          return ww.entries.filter((ww => ww.runId === dw))
        }(ww)) {
        if (!tx(Cw, ow) || !((0, bd.o)(Cw.kind) ? sw.errors : sw.logs)) continue;
        if (Cw.location) {
          Cw.location.path === dw && Ww(cx(Cw, Cw.location.line, "line"));
          continue
        }
        const ww = Cw.codeBlock && dw === wx.e ? bd.k : Cw.callback;
        if (void 0 === ww) continue;
        if ("log" === Cw.kind) {
          Sw ??= Cx(xw);
          const dw = Dx(Sw, Cw.text, ww, vw);
          void 0 !== dw && Ww(cx(Cw, dw, "line"));
          continue
        }
        const Kw = ww === bd.k ? void 0 : bx(xw, ww);
        void 0 !== Kw && Ww(cx(Cw, Kw, "callback"))
      }
      return [...Ow.values()].sort(((ww, dw) => ww.line - dw.line))
    }

    function Vx(ww, dw) {
      return (0, Wd.D)(Md.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ww}`, dw)
    }

    function Ix(ww, dw, xw) {
      const sw = document.createElement(ww);
      return sw.className = dw, xw.appendChild(sw), sw
    }
    class Nx {
      constructor(ww) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const dw = Ix("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = Ix("strong", "cm-codeNotePopoverTitle", dw);
        const xw = Ix("button", "cm-codeNotePopoverClose", dw);
        xw.type = "button", xw.textContent = "\xd7", xw.setAttribute("aria-label", Vx("close")), xw.addEventListener("mousedown", (ww => {
          ww.preventDefault()
        })), xw.addEventListener("click", ww), this.value = Ix("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ix("div", "cm-codeNotePopoverCount", this.dom), this.where = Ix("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ix("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = Vx("stale"), this.raw = Ix("details", "cm-codeNotePopoverRaw", this.dom), Ix("summary", "", this.raw).textContent = Vx("raw"), this.rawText = Ix("pre", "", this.raw)
      }
      show(ww) {
        var dw;
        const xw = "error" === ww.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", xw), this.title.textContent = xw ? ww.text : Vx("logTitle"), this.value.hidden = xw, this.value.textContent = xw ? "" : ww.text, this.count.hidden = ww.count < 2, this.count.textContent = Vx(xw ? "happened" : "printed", {
          count: String(ww.count)
        }), this.where.textContent = Vx(function(ww) {
          return "log" === ww.kind ? "whereLog" : "callback" === ww.anchor ? "whereCallback" : ww.emptyValue ? "whereEmpty" : "whereLine"
        }(ww), {
          callback: null !== (dw = ww.callback) && void 0 !== dw ? dw : ""
        }), this.stale.hidden = !ww.stale, this.raw.hidden = !xw || ww.raw === ww.text, this.rawText.textContent = ww.raw
      }
    }
    const Px = 3,
      yx = 250,
      Ex = new WeakMap,
      fx = pw.B.define(),
      Jx = pw.B.define();

    function px(ww, dw, xw) {
      return dw.notes.flatMap((sw => {
        const Kw = function(ww, dw, xw) {
          if (xw < 1 || xw > ww.lines) return null;
          const {
            from: sw,
            to: Kw
          } = ww.line(xw);
          return {
            pos: dw.mapPos(sw, 1),
            stale: !1 !== dw.touchesRange(sw, Kw)
          }
        }(dw.ran, dw.changes, sw.line);
        return Kw ? [{
          ...sw,
          path: ww,
          lineNow: xw.lineAt(Kw.pos).number,
          stale: Kw.stale || dw.lostEdits
        }] : []
      }))
    }

    function Tx(ww) {
      return JSON.stringify(ww.map((ww => {
        let {
          line: dw,
          kind: xw,
          anchor: sw,
          count: Kw,
          text: ow
        } = ww;
        return [dw, xw, sw, Kw, ow]
      })))
    }
    class Ux extends Tw.n {
      constructor(ww, dw) {
        super(), this.note = ww, this.toggle = dw
      }
      eq(ww) {
        const [dw, xw] = [this.note, ww.note];
        return dw.line === xw.line && dw.kind === xw.kind && dw.anchor === xw.anchor && dw.text === xw.text && dw.count === xw.count && dw.stale === xw.stale
      }
      toDOM() {
        const {
          note: ww
        } = this, dw = document.createElement("span");
        dw.className = `cm-codeNoteChip cm-codeNote-${ww.kind}`, dw.classList.toggle("cm-codeNoteSomewhere", "callback" === ww.anchor), dw.classList.toggle("cm-codeNoteStale", ww.stale), dw.setAttribute("role", "button"), dw.title = ww.text;
        const xw = document.createElement("span");
        if (xw.className = "cm-codeNoteChipText", xw.textContent = function(ww) {
            return "log" === ww.kind ? ww.text : (0, vx.e)(ww.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(ww), dw.appendChild(xw), ww.count > 1) {
          const xw = document.createElement("span");
          xw.className = "cm-codeNoteChipCount", xw.textContent = `\xd7${ww.count}`, dw.appendChild(xw)
        }
        return dw.addEventListener("mousedown", (ww => {
          ww.preventDefault()
        })), dw.addEventListener("click", (() => {
          this.toggle(ww.line)
        })), dw
      }
    }
    class ix extends Tw.h {
      constructor(ww) {
        super(), this.note = ww
      }
      eq(ww) {
        var dw, xw, sw, Kw, ow, vw;
        return (null === (dw = this.note) || void 0 === dw ? void 0 : dw.kind) === (null === (xw = ww.note) || void 0 === xw ? void 0 : xw.kind) && (null === (sw = this.note) || void 0 === sw ? void 0 : sw.anchor) === (null === (Kw = ww.note) || void 0 === Kw ? void 0 : Kw.anchor) && (null === (ow = this.note) || void 0 === ow ? void 0 : ow.stale) === (null === (vw = ww.note) || void 0 === vw ? void 0 : vw.stale)
      }
      toDOM() {
        const ww = document.createElement("span"),
          {
            note: dw
          } = this;
        return ww.className = dw ? `cm-codeNoteDot cm-codeNote-${dw.kind}` : "cm-codeNoteDot", ww.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === dw || void 0 === dw ? void 0 : dw.anchor)), ww.classList.toggle("cm-codeNoteStale", !0 === (null === dw || void 0 === dw ? void 0 : dw.stale)), ww
      }
    }

    function ax(ww, dw, xw) {
      var sw;
      if (!dw.errors && !dw.logs) return [];
      const Kw = null !== (sw = Ex.get(xw)) && void 0 !== sw ? sw : new Map;
      Ex.set(xw, Kw);
      const ow = pw.F.define({
          create(sw) {
            const ow = xw.getState(),
              vw = Yx(ow),
              Ow = Kw.get(ww),
              Ww = {
                ran: sw.doc,
                changes: pw.ChangeSet.empty(sw.doc.length),
                lostEdits: !1
              };
            let Sw = Ww;
            Ow && Ow.runKey === vw && (Sw = Ow.changes.apply(Ow.ran).eq(sw.doc) ? Ow : {
              ...Ww,
              lostEdits: !0
            });
            const Cw = null === vw ? [] : nx(ow, ww, Sw.ran.toString(), dw),
              Hw = {
                runKey: vw,
                ran: Sw.ran,
                changes: Sw.changes,
                lostEdits: Sw.lostEdits,
                notes: Cw,
                openLine: null
              };
            return {
              ...Hw,
              placed: px(ww, Hw, sw.doc)
            }
          },
          update(dw, xw) {
            let sw = dw;
            xw.docChanged && (sw = {
              ...sw,
              changes: sw.changes.compose(xw.changes)
            });
            for (const ww of xw.effects)
              if (ww.is(fx)) {
                const {
                  runKey: dw,
                  notes: Kw
                } = ww.value, ow = dw !== sw.runKey;
                ow && null !== sw.runKey && (sw = {
                  ...sw,
                  ran: xw.state.doc,
                  changes: pw.ChangeSet.empty(xw.state.doc.length),
                  lostEdits: !1
                }), sw = {
                  ...sw,
                  runKey: dw,
                  notes: Kw,
                  openLine: ow ? null : sw.openLine
                }
              } else ww.is(Jx) && (sw = {
                ...sw,
                openLine: ww.value
              });
            return sw === dw ? dw : {
              ...sw,
              placed: px(ww, sw, xw.state.doc)
            }
          },
          provide: ww => Tw.kb.compute([ww], (dw => {
            const {
              openLine: xw,
              placed: sw
            } = dw.field(ww), Kw = sw.find((ww => ww.line === xw));
            return Kw ? {
              pos: dw.doc.line(Kw.lineNow).to,
              above: !1,
              create: Ow(Kw.line)
            } : null
          }))
        }),
        vw = new Map;

      function Ow(ww) {
        let dw = vw.get(ww);
        return dw || (dw = dw => {
          const xw = new Nx((() => {
              dw.dispatch({
                effects: Jx.of(null)
              })
            })),
            sw = dw => {
              const sw = dw.field(ow).placed.find((dw => dw.line === ww));
              sw && xw.show(sw)
            };
          return sw(dw.state), {
            dom: xw.dom,
            update: ww => {
              sw(ww.state)
            }
          }
        }, vw.set(ww, dw)), dw
      }
      const Ww = Tw.j.fromClass(class {
        constructor(ww) {
          this.view = ww, this.Nd = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ww => {
            const dw = this.view.state.field(ow).openLine;
            this.view.dispatch({
              effects: Jx.of(dw === ww ? null : ww)
            })
          }, this.Nd = this.chips(), this.unsubscribe = xw.subscribe((() => {
            this.schedule()
          }))
        }
        update(dw) {
          const xw = dw.state.field(ow);
          (dw.docChanged || dw.viewportChanged || dw.startState.field(ow) !== xw) && (this.Nd = this.chips()), dw.docChanged && this.schedule(), Kw.set(ww, xw)
        }
        destroy() {
          var ww;
          window.clearTimeout(null !== (ww = this.timer) && void 0 !== ww ? ww : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: ww
          } = this.view, dw = [... function(ww, dw, xw) {
            const sw = ww.filter(dw).sort(((ww, dw) => Mx(dw) - Mx(ww) || ww.line - dw.line));
            return new Set(sw.slice(0, xw))
          }(ww.field(ow).placed, (dw => {
            const {
              from: xw,
              to: sw
            } = ww.doc.line(dw.lineNow);
            return this.view.Sxw.some((ww => ww.from <= sw && ww.to >= xw))
          }), Px)].map((dw => Tw.d.widget({
            widget: new Ux(dw, this.toggle),
            side: 1
          }).range(ww.doc.line(dw.lineNow).to)));
          return Tw.d.set(dw, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), yx))
        }
        refresh() {
          const sw = xw.getState(),
            Kw = Yx(sw),
            vw = this.view.state.field(ow),
            Ow = Kw !== vw.runKey && null !== vw.runKey ? this.view.state.doc : vw.ran,
            Ww = null === Kw ? [] : nx(sw, ww, Ow.toString(), dw);
          Kw === vw.runKey && Tx(Ww) === Tx(vw.notes) || this.view.dispatch({
            effects: fx.of({
              runKey: Kw,
              notes: Ww
            })
          })
        }
      }, {
        provide: ww => Tw.g.Nd.of((dw => {
          var xw, sw;
          return null !== (xw = null === (sw = dw.plugin(ww)) || void 0 === sw ? void 0 : sw.Nd) && void 0 !== xw ? xw : Tw.d.none
        }))
      });
      return [ow, Ww, (0, Tw.D)({
        class: "cm-codeNotesGutter",
        markers: ww => {
          const {
            doc: dw
          } = ww.state, xw = ww.state.field(ow).placed.map((ww => new ix(ww).range(dw.line(ww.lineNow).from)));
          return pw.x.of(xw, !0)
        },
        initialSpacer: () => new ix(null),
        domEventHandlers: {
          mousedown: (ww, dw, xw) => {
            const sw = ((ww, dw) => {
              const {
                placed: xw,
                openLine: sw
              } = ww.state.field(ow), Kw = xw.find((ww => ww.lineNow === dw));
              return !!Kw && (ww.dispatch({
                effects: Jx.of(sw === Kw.line ? null : Kw.line)
              }), !0)
            })(ww, ww.state.doc.lineAt(dw.from).number);
            return sw && xw.preventDefault(), sw
          }
        }
      })]
    }
    var Ax = xw(43060);

    function jx(ww, dw, xw) {
      const sw = xw || "\n",
        Kw = ww.getSourceFile(dw);
      (null === Kw || void 0 === Kw ? void 0 : Kw.text) !== sw && (Kw && ww.deleteFile(dw), ww.createFile(dw, sw))
    }
    const hx = new WeakMap;

    function qx(ww, dw) {
      let xw;
      const sw = new Map;
      return Kw => {
        var ow, vw, Ow;
        null === (ow = xw) || void 0 === ow || ow.disconnect(), xw = new rx;
        const Ww = xw.whenVisible,
          Sw = ww.languageService.getCompletionsAtPosition(dw, Kw.pos, {}),
          Cw = ww.getSourceFile(dw);
        if (!Sw) return {
          from: Kw.pos,
          options: []
        };
        let Hw = null !== (vw = null === (Ow = Sw.optionalReplacementSpan) || void 0 === Ow ? void 0 : Ow.start) && void 0 !== vw ? vw : Kw.pos;
        if (!Sw.optionalReplacementSpan) {
          const ww = Kw.state.doc.sliceString(0, Kw.pos);
          for (; Hw > 0 && /[\w$]/.test(ww[Hw - 1]);) Hw--
        }
        const bw = Sw.entries.filter((ww => ww.kind !== Yw().ScriptElementKind.warning));
        return {
          from: Hw,
          options: bw.map((xw => {
            var ow, vw, Ow, Sw;
            const bw = null !== (ow = null === (vw = xw.replacementSpan) || void 0 === vw ? void 0 : vw.start) && void 0 !== ow ? ow : Hw,
              mw = xw.replacementSpan ? xw.replacementSpan.start + xw.replacementSpan.length : Kw.pos,
              Dw = null !== (Ow = xw.insertText) && void 0 !== Ow ? Ow : xw.name;
            let tw;
            const Mw = () => (tw || ww.getSourceFile(dw) !== Cw || (tw = ww.languageService.getCompletionEntryDetails(dw, Kw.pos, xw.name, {}, xw.source, {}, xw.data)), tw),
              nw = {
                label: xw.name,
                info: () => {
                  var ww;
                  const dw = Yw().displayPartsToString(null === (ww = Mw()) || void 0 === ww ? void 0 : ww.documentation);
                  return dw ? document.createTextNode(dw) : null
                },
                apply: ww => {
                  ww.dispatch({
                    changes: {
                      from: bw,
                      to: mw,
                      insert: Dw
                    },
                    selection: {
                      anchor: bw + Dw.length
                    }
                  })
                }
              };
            return hx.set(nw, {
              details: Mw,
              whenVisible: Ww,
              knownType: sw,
              typeKey: `${xw.name}\0${null!==(Sw=xw.source)&&void 0!==Sw?Sw:""}`
            }), nw
          }))
        }
      }
    }
    const ux = {
      position: 80,
      render(ww) {
        const dw = hx.get(ww);
        if (!dw) return null;
        const xw = document.createElement("span");
        return xw.className = "cm-completionDetail", xw.textContent = dw.knownType.get(dw.typeKey) || "\xa0", dw.whenVisible(xw, (() => {
          const ww = dw.details();
          if (ww) {
            const sw = Yw().displayPartsToString(ww.displayParts);
            dw.knownType.set(dw.typeKey, sw), xw.textContent = sw || "\xa0"
          }
        })), xw
      }
    };
    class rx {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ww => {
          for (const sw of ww) {
            var dw, xw;
            if (sw.isIntersecting) null === (dw = this.observer) || void 0 === dw || dw.unobserve(sw.target), null === (xw = this.callbacks.get(sw.target)) || void 0 === xw || xw()
          }
        })), this.whenVisible = (ww, dw) => {
          this.observer ? (this.callbacks.set(ww, dw), this.observer.observe(ww)) : dw()
        }
      }
      disconnect() {
        var ww;
        null === (ww = this.observer) || void 0 === ww || ww.disconnect()
      }
    }
    var lx = xw(1446);
    const kx = new Set(["(", "{", "[", "<"]),
      Qx = new Set([")", "}", "]", ">"]),
      Rx = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function zx(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function xw(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = [];
        for (const Kw of ww) {
          let ww;
          ww = "punctuation" === Kw.kind ? Rx.text : "parameterName" === Kw.kind ? Rx.parameterName : dw, sw.push({
            str: Kw.text,
            style: {
              color: ww,
              opacity: xw ? .5 : void 0
            }
          })
        }
        return sw
      }
      const sw = [];
      if (sw.push(...xw(ww.prefixDisplayParts, Rx.text)), ww.parameters.length > 0) {
        sw.push("\n");
        for (let Kw = 0; Kw < ww.parameters.length; Kw++) {
          const ow = ww.parameters[Kw];
          sw.push("\t"), sw.push(...xw(ow.displayParts, Rx.parameter, null !== dw && Kw !== dw)), sw.push("\n")
        }
      }
      return sw.push(...xw(ww.suffixDisplayParts, Rx.suffix)), ww.documentation && (sw.push("\n\n"), sw.push(...xw(ww.documentation, Rx.docs))), sw
    }
    var ex = function(ww) {
      return ww[ww.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ww[ww.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ww
    }(ex || {});
    const Gx = new Set([ex.DuplicateIdentifier]),
      Fx = new Set([ex.VariableDefinedElsewhere]),
      Zx = new Set([]),
      Xx = "/index.js";

    function Bx(ww) {
      return "/" + ww
    }

    function Lx(ww) {
      return !!ww && ((0, Nw.o)(ww) || (0, Nw.n)(ww))
    }

    function gx(ww, dw, xw) {
      return () => {
        let sw = [...dw.languageService.getSemanticDiagnostics(xw), ...dw.languageService.getSyntacticDiagnostics(xw)];
        return sw = sw.filter((ww => !(0, Ew.J)(ww.start) && !(0, Ew.J)(ww.length) && !Gx.has(ww.code))), ww || (sw = sw.filter((ww => !Fx.has(ww.code)))), sw.map((ww => ({
          from: ww.start,
          to: ww.start + ww.length,
          message: "string" === typeof ww.messageText ? ww.messageText : ww.messageText.messageText,
          severity: Zx.has(ww.code) ? "warning" : "error"
        })))
      }
    }

    function ws(ww) {
      return dw => {
        const xw = document.createElement("div");
        xw.className = "CodeEditorTooltip";
        let sw = !1;
        return queueMicrotask((() => {
          sw || (Ow.render((0, lx.jsx)(bw.c, {
            text: ww
          }), xw), dw.requestMeasure())
        })), {
          dom: xw,
          destroy() {
            sw = !0, queueMicrotask((() => {
              Ow.unmountComponentAtNode(xw)
            }))
          }
        }
      }
    }

    function ds(ww, dw, xw) {
      return sw => {
        var Kw;
        if (!dw) return [];
        const ow = null === (Kw = sw.selection.Fb[0]) || void 0 === Kw ? void 0 : Kw.head;
        if (void 0 === ow) return [];
        const vw = ww.languageService.getSignatureHelpItems(xw, ow, {});
        if (!vw || !vw.items.length) return [];
        const Ow = vw.applicableSpan.start - vw.items[0].prefixDisplayParts.map((ww => ww.text)).join("").length,
          Ww = vw.applicableSpan.start,
          Sw = sw.doc.lineAt(ow),
          Cw = Sw.from,
          Hw = Math.min(Sw.to, ow);
        let bw, mw;
        return Ow < Cw ? (bw = Cw, mw = Hw) : (bw = Ow, mw = Ww), [{
          pos: bw,
          end: mw,
          above: !1,
          create: ws(zx(vw.items[0], vw.argumentIndex))
        }]
      }
    }

    function xs(ww, dw) {
      return (xw, sw, Kw) => {
        const ow = ww.languageService.getQuickInfoAtPosition(dw, sw);
        if (!ow) return [];
        const vw = ow.textSpan.start,
          Ow = ow.textSpan.start + ow.textSpan.length;
        if (sw < vw || sw >= Ow) return [];
        if (ow.kind === Yw().ScriptElementKind.memberFunctionElement || ow.kind === Yw().ScriptElementKind.variableElement && "declare" === ow.kindModifiers) {
          const ww = ow.displayParts.findIndex((ww => "space" === ww.kind)); - 1 !== ww && (ow.displayParts = ow.displayParts.slice(ww));
          const dw = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            xw = ow.displayParts.findIndex((ww => "punctuation" === ww.kind && "(" === ww.text)); - 1 !== xw && (dw.prefixDisplayParts = ow.displayParts.slice(0, xw + 1), ow.displayParts = ow.displayParts.slice(xw + 1));
          const sw = ow.displayParts.findLastIndex((ww => "punctuation" === ww.kind && ")" === ww.text)); - 1 !== sw && (dw.suffixDisplayParts = ow.displayParts.slice(sw), ow.displayParts = ow.displayParts.slice(0, sw));
          let Kw = 0,
            Ww = [];
          for (const vw of ow.displayParts)
            if (kx.has(vw.text) ? Kw++ : Qx.has(vw.text) && Kw--, "lineBreak" !== vw.kind) {
              if ("space" === vw.kind) {
                if (0 === Ww.length) continue;
                Ww.push({
                  kind: "space",
                  text: " "
                })
              } else Ww.push(vw);
              0 === Kw && "," === vw.text && (dw.parameters.push({
                displayParts: Ww
              }), Ww = [])
            } return Ww.length > 0 && dw.parameters.push({
            displayParts: Ww
          }), dw.documentation = ow.documentation, [{
            pos: vw,
            end: Ow,
            above: !0,
            create: ws(zx(dw))
          }]
        }
        const Ww = [];
        for (const ww of ow.displayParts) Ww.push({
          str: ww.text,
          style: {
            color: Rx.text
          }
        });
        if (ow.documentation) {
          Ww.push("\n\n");
          for (const ww of ow.documentation) Ww.push({
            str: ww.text,
            style: {
              color: Rx.docs
            }
          })
        }
        return [{
          pos: vw,
          end: Ow,
          above: !0,
          create: ws(Ww)
        }]
      }
    }
    const ss = {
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
      semicolons: Yw().SemicolonPreference.Insert
    };
    const Ks = ow.h.define(),
      os = {
        lineNumbers: !0,
        tabSize: 4
      };

    function vs(ww) {
      let {
        isLobbyCode: dw,
        code: xw,
        onChange: Ow,
        canEditCode: bw,
        setTemporaryMessage: Dw,
        onEscape: Ew,
        showTooltips: Gw,
        lightMode: Fw,
        collabState: Xw,
        onRemoteDocChange: Bw,
        files: Lw,
        activePath: gw,
        pluginName: dd,
        pluginFile: xd,
        pluginSource: sd,
        setActiveDocReplacer: od,
        showAiHints: Od,
        canAiChangeCode: Wd = bw,
        consoleStore: Cd
      } = ww;
      const [Hd, bd] = (0, vw.useState)(null), md = null === Xw || void 0 === Xw ? void 0 : Xw.version, Dd = null === Xw || void 0 === Xw ? void 0 : Xw.clientID, Yd = (0, vw.useRef)({
        isLobbyCode: dw,
        files: Lw,
        code: xw,
        activePath: gw
      }), td = (0, vw.useRef)(Bw);
      td.current = Bw;
      const cd = (0, vw.useRef)(null),
        Md = (0, vw.useRef)(Xw);
      Md.current = Xw;
      const Id = (0, vw.useRef)(null),
        Nd = (0, vw.useRef)(null),
        Pd = (0, vw.useRef)(null),
        yd = (0, vw.useRef)(Ew);
      yd.current = Ew;
      const Ed = (0, vw.useRef)(xw);
      Ed.current = xw;
      const fd = (0, vw.useRef)(sd);
      fd.current = sd;
      const [Jd] = (0, Ax.v)(Ax.j), [pd] = (0, Ax.v)(Ax.o), [Ud] = (0, Ax.v)(Ax.s), hd = function(ww, dw, xw, sw) {
        return xw ? `/plugin-preview/${xw}/${null!==sw&&void 0!==sw?sw:"index.ts"}` : ww ? Bx(null !== dw && void 0 !== dw ? dw : Iw.f) : Xx
      }(dw, gw, dd, xd);
      (0, vw.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ww,
            files: dw,
            code: xw,
            activePath: sw
          } = Yd.current, Kw = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Yw().ModuleKind.ESNext,
            moduleResolution: Yw().ModuleResolutionKind.Bundler,
            target: Yw().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Vw.f).map((ww => [ww.specifier, [ww.typesVfsPath]])))
            }
          }, ow = new Map, vw = [];
          if (ww) {
            const ww = null !== dw && void 0 !== dw ? dw : {
              [Iw.f]: xw || "\n"
            };
            for (const [dw, xw] of Object.entries(ww)) {
              const ww = Bx(dw);
              ow.set(ww, xw || "\n"), vw.push(ww)
            }
            const Kw = Bx(null !== sw && void 0 !== sw ? sw : Iw.f);
            ow.has(Kw) ? ow.set(Kw, xw || "\n") : (ow.set(Kw, xw || "\n"), vw.push(Kw)), ow.set("/node_modules/@bloxd/index.d.ts", Cw.default), vw.push("/node_modules/@bloxd/index.d.ts");
            for (const dw of Object.values(Vw.f)) {
              ow.set(dw.typesVfsPath, dw.types), vw.push(dw.typesVfsPath);
              for (const [ww, xw] of Object.entries(dw.files)) {
                const sw = `/plugin-preview/${dw.name}/${ww}`;
                ow.set(sw, xw || "\n"), vw.push(sw)
              }
            }
          } else ow.set(Xx, xw || "\n"), vw.push(Xx);
          ow.set("/globals.d.ts", ww ? Sw.c : Ww.e), ow.set("/lib.d.ts", Hw.e), vw.push("/globals.d.ts", "/lib.d.ts");
          const Ow = mw.d(ow),
            bw = mw.e(Ow, vw, Yw(), Kw);
          bd({
            Ab: bw,
            fsMap: ow
          })
        }()
      }), []), (0, vw.useEffect)((() => {
        var ww, sw;
        if (!Hd || !dw) return;
        const {
          Ab: Kw,
          fsMap: ow
        } = Hd;
        if (function(ww, dw, xw) {
            const sw = new Set;
            for (const [Kw, ow] of Object.entries(xw)) {
              const xw = Bx(Kw);
              sw.add(xw);
              const vw = ow || "\n";
              dw.get(xw) !== vw && (dw.set(xw, vw), jx(ww, xw, vw))
            }
            for (const Kw of [...dw.keys()]) "/globals.d.ts" === Kw || "/lib.d.ts" === Kw || Kw.startsWith("/node_modules/") || Kw.startsWith("/plugin-preview/") || sw.has(Kw) || (dw.delete(Kw), ww.getSourceFile(Kw) && ww.deleteFile(Kw))
          }(Kw, ow, null !== Lw && void 0 !== Lw ? Lw : {
            [Iw.f]: xw || "\n"
          }), dd) return void jx(Kw, hd, sd || "\n");
        const vw = null !== (ww = null === (sw = cd.current) || void 0 === sw ? void 0 : sw.state.doc.toString()) && void 0 !== ww ? ww : xw;
        jx(Kw, hd, vw || "\n")
      }), [Lw, gw, Hd, dd, sd, hd, xw, dw]), (0, vw.useEffect)((() => {
        if (!Hd) return;
        const {
          Ab: ww
        } = Hd;
        jx(ww, hd, (dd ? sd : xw) || "\n")
      }), [xw, dd, sd, hd, Hd]), (0, vw.useEffect)((() => () => {
        Nd.current && (Nd.current(), Nd.current = null)
      }), []), (0, vw.useEffect)((() => (od(((ww, dw) => {
        if (dd) return !1;
        const xw = cd.current,
          sw = Md.current,
          Kw = sw ? (0, Nw.z)(sw.docKey) : null;
        if (!xw || !sw || Id.current !== sw.clientID || ww !== Kw) return !1;
        const ow = xw.state.doc.toString();
        return ow !== dw && xw.dispatch({
          changes: {
            from: 0,
            to: ow.length,
            insert: dw
          }
        }), !0
      })), () => {
        cd.current = null, Id.current = null, od(null)
      })), [od, dd]);
      const qd = dw ? dd ? null : null !== gw && void 0 !== gw ? gw : Iw.f : wx.e,
        ud = vd(cd, qd);
      Sd(cd, Dw), (0, yw.h)("FormatCode", (() => {
        if (!Hd || !cd.current || dd) return;
        const {
          Ab: ww,
          fsMap: xw
        } = Hd, sw = ww.getSourceFile(hd).getFullText();
        let Kw = 0;
        if (dw && Lw)
          for (const [dw, Ow] of Object.entries(Lw)) dw !== (null !== gw && void 0 !== gw ? gw : Iw.f) && (Kw += Ow.length);
        const ow = function(ww, dw, xw, sw, Kw) {
          const ow = ww.languageService.getFormattingEditsForDocument(sw, ss);
          if (!ow.length) return fw.b.error("Code is already formatted.");
          ow.sort(((ww, dw) => dw.span.start - ww.span.start));
          let vw = ww.getSourceFile(sw).getFullText();
          for (const Ow of ow) vw = vw.slice(0, Ow.span.start) + Ow.HS + vw.slice(Ow.span.start + Ow.span.length);
          return vw !== (xw ? (0, Pw.k)(vw, Kw) : (0, Pw.h)(vw)) ? fw.b.error("Formatting the code will go beyond the character limit.") : fw.b.value(vw)
        }(ww, 0, dw, hd, Kw);
        if (ow.isError()) return void Dw({
          message: ow.asError().message,
          type: "warning"
        });
        const vw = ow.getValue();
        vw && (cd.current.dispatch({
          changes: {
            from: 0,
            to: sw.length,
            insert: vw
          },
          selection: {
            anchor: vw.length
          }
        }), jx(ww, hd, vw), Ow(vw))
      }));
      const rd = (0, vw.useMemo)((() => {
        if (!Hd) return [];
        const {
          Ab: ww,
          fsMap: xw
        } = Hd;
        ! function(ww, dw, xw, sw) {
          if (ww.getSourceFile(xw)) return;
          const Kw = sw || "\n";
          dw.set(xw, Kw), ww.createFile(xw, Kw)
        }(ww, xw, hd, (dd ? fd.current : Ed.current) || "\n");
        const vw = dw && Lx(dd ? null !== xd && void 0 !== xd ? xd : "index.ts" : gw),
          Ow = [(0, Kw.b)({
            jsx: !1,
            typescript: vw
          }), ow.f.highest(ow.c.domEventHandlers({
            keydown: ww => (ww.stopPropagation(), !1)
          })), ow.f.lowest(ow.c.domEventHandlers({
            keydown: ww => "Escape" === ww.key && (yd.current(), !0)
          })), (0, sw.e)({
            override: [qx(ww, hd)],
            addToOptions: [ux]
          }), Tw.j.fromClass(class {
            constructor(ww) {
              this.view = ww, this.timeout = null, this.scheduleParse()
            }
            update(ww) {
              (ww.docChanged || ww.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ww = this.view.viewport.to;
                (0, rw.ib)(this.view.state, ww) || (0, rw.P)(this.view, ww, lw) || this.scheduleParse()
              }), kw))
            }
          }), ...wd, ...Kd, ow.c.lineWrapping, ow.i.define({
            create: ds(ww, Gw, hd),
            update(dw, xw) {
              const sw = xw.effects.some((ww => ww.is(Ks)));
              return xw.docChanged || xw.selection || sw ? (jx(ww, hd, xw.state.doc.toString()), ds(ww, Gw, hd)(xw.state)) : dw
            },
            provide: ww => ow.s.computeN([ww], (dw => dw.field(ww)))
          }), (0, ow.o)(xs(ww, hd)), (0, Mw.e)(gx(dw, ww, hd)), ow.l.fromClass(class {
            constructor(ww) {
              this.view = ww, this.searchPanel = null
            }
            update(ww) {
              const dw = ww.view.dom.querySelector(".cm-search");
              if (dw !== this.searchPanel) {
                if (this.searchPanel = dw, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ww => {
                  "Escape" === ww.key && (0, tw.b)(this.view), ww.stopPropagation()
                }))
              }
            }
          })];
        var Ww;
        dw && !dd && Ud && Ow.push((Ww = {
          source: jw.e,
          now: Date.now,
          translate: nd,
          plainWords: Vd
        }, [Td.init((() => Ad(Ww))), jd(Ww), ld(Ww)])), Od && !dd && Ow.push(ox(dw ? null !== gw && void 0 !== gw ? gw : Iw.f : wx.e, Wd)), Cd && !dd && Ow.push(ax(dw ? null !== gw && void 0 !== gw ? gw : Iw.f : wx.e, {
          errors: Jd,
          logs: pd
        }, Cd));
        const Sw = Md.current;
        if (Sw && !dd) {
          Ow.push(... function(ww, dw, xw, sw, Kw) {
            let ow = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const vw = (0, Nw.z)(xw),
              Ow = Tw.j.fromClass(class {
                constructor(ww) {
                  this.view = ww, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = aw.m.subscribe("codeCollab", (ww => {
                    ww.docKey === vw && ww.type === Nw.g.Updates && (ww.updates ? this.applyUpdates(ww.updates) : this.pull())
                  })), this.runToken = aw.m.subscribe("codeCollabRun", (ww => {
                    ww.docKey === vw && (this.queuedRuns.push({
                      runId: ww.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, Jw.k)(this.view.state).length > 0) return;
                  const ww = Date.now() - jw.c / 2;
                  for (const {
                      runId: dw,
                      queuedAt: xw
                    }
                    of this.queuedRuns) xw >= ww && Uw.gameBridge.send("sendCodeCollab", {
                    Ms: Nw.d.Run,
                    Vs: vw,
                    Is: dw
                  });
                  this.queuedRuns = []
                }
                applyUpdates(ww) {
                  const dw = JSON.parse(ww).map((ww => ({
                    clientID: ww.clientID,
                    changes: pw.ChangeSet.fromJSON(ww.changes)
                  })));
                  dw.length > 0 && (this.view.dispatch((0, Jw.h)(this.view.state, dw)), Kw && Kw(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ww) {
                  ow && (ww.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ww = (0, Jw.k)(this.view.state);
                  if (this.pushing || !ww.length) return;
                  const dw = Date.now() - this.lastPushTime;
                  if (dw < uw) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), uw - dw)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), hw);
                  const xw = (0, Jw.g)(this.view.state),
                    Kw = ww.map((ww => ({
                      clientID: ww.clientID,
                      changes: ww.changes.toJSON()
                    }))),
                    ow = JSON.stringify(Kw);
                  ow.length <= Nw.k ? Uw.gameBridge.send("sendCodeCollab", {
                    Ms: Nw.d.Push,
                    Vs: vw,
                    Is: xw,
                    ys: ow
                  }) : (0, Aw.postJsonWithMetricsCookiesAndJsonResponse)(`${sw.gsUrl}/code/collab-push`, iw.i["collab-push"].toBuffer({
                    gameNameWithVariation: sw.gameNameWithVariation,
                    lobbyName: sw.lobbyName,
                    docKey: vw,
                    version: xw,
                    updates: ow
                  }), {
                    retries: 0
                  }).catch((ww => {
                    console.error("[CodeCollab] HTTP push failed", ww)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ww = (0, Jw.g)(this.view.state);
                  (0, Aw.postJsonWithMetricsCookiesAndJsonResponse)(`${sw.gsUrl}/code/collab-pull`, iw.i["collab-pull"].toBuffer({
                    gameNameWithVariation: sw.gameNameWithVariation,
                    lobbyName: sw.lobbyName,
                    docKey: vw,
                    fromVersion: ww
                  }), {
                    retries: 1
                  }).then((ww => {
                    this.destroyed || (ww.fullDoc ? aw.m.Mb("codeCollabRejoin", {
                      docKey: vw,
                      doc: ww.fullDoc,
                      version: ww.version
                    }) : this.applyUpdates(ww.updates))
                  })).catch((ww => {
                    console.error("[CodeCollab] Pull failed", ww)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ww = Date.now();
                  if (ww - this.lastCursorSent < qw) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), qw)));
                  this.lastCursorSent = ww;
                  const dw = this.view.state.selection.main;
                  Uw.gameBridge.send("sendCodeCollab", {
                    Ms: Nw.d.Cursor,
                    Vs: vw,
                    Us: dw.anchor,
                    hs: dw.head
                  })
                }
                destroy() {
                  this.destroyed = !0, aw.m.unsubscribe(this.subToken), aw.m.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Jw.d)({
              startVersion: ww,
              clientID: dw
            }), Ow]
          }(md, Dd, Sw.docKey, Sw.httpConfig, (ww => {
            var dw;
            null === (dw = td.current) || void 0 === dw || dw.call(td, ww)
          }), bw));
          const ww = function(ww, dw) {
            const xw = (0, Nw.z)(ww);
            return {
              extensions: [Zw],
              connect(ww) {
                if (dw) {
                  const xw = dw.map((ww => Rw.of({
                    playerId: ww.playerId,
                    playerName: ww.playerName,
                    colour: ww.colour,
                    anchor: ww.anchor,
                    head: ww.head,
                    lastMoved: Date.now()
                  })));
                  xw.length > 0 && ww.dispatch({
                    effects: xw
                  })
                }
                const sw = aw.m.subscribe("codeCollab", (dw => {
                    if (dw.docKey === xw)
                      if (dw.type === Nw.g.RemoteCursor) ww.dispatch({
                        effects: Rw.of({
                          playerId: dw.playerId,
                          playerName: dw.playerName,
                          colour: dw.colour,
                          anchor: dw.anchor,
                          head: dw.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (dw.type === Nw.g.Presence) {
                      const xw = JSON.parse(dw.peers),
                        sw = new Set(xw.map((ww => ww.playerId))),
                        Kw = ww.state.field(Zw),
                        ow = [];
                      for (const [ww] of Kw.cursors) sw.has(ww) || ow.push(zw.of(ww));
                      ow.length > 0 && ww.dispatch({
                        effects: ow
                      })
                    }
                  })),
                  Kw = setInterval((() => {
                    ww.dom.isConnected ? ww.dispatch({
                      effects: ew.of(Date.now())
                    }) : clearInterval(Kw)
                  }), Qw);
                return () => {
                  aw.m.unsubscribe(sw), clearInterval(Kw)
                }
              }
            }
          }(Sw.docKey, Sw.existingCursors);
          Ow.push(...ww.extensions), Pd.current = ww.connect
        } else Pd.current = null;
        return Ow
      }), [dw, Hd, Gw, md, Dd, hd, gw, dd, xd, bw, Od, Wd, Jd, pd, Ud, Cd]);
      if (!Hd || !Xw && !dd) return (0, lx.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, lx.jsx)(nw.b, {})
      });
      const kd = dd ? `plugin-${dd}-${null!==xd&&void 0!==xd?xd:"index.ts"}` : Xw ? `collab-${Xw.clientID}` : `local-${dw}`;
      return (0, lx.jsx)(ow.n, {
        value: dd ? null !== sd && void 0 !== sd ? sd : "" : xw,
        onChange: Ow,
        extensions: rd,
        className: "CodeEditorContent",
        theme: Fw ? gd : "dark",
        editable: bw && !dd,
        basicSetup: os,
        onCreateEditor: ww => {
          var dw;
          cd.current = ww, Id.current = null !== (dw = null === Xw || void 0 === Xw ? void 0 : Xw.clientID) && void 0 !== dw ? dw : null, ud(ww), Nd.current && Nd.current(), Pd.current && (Nd.current = Pd.current(ww))
        }
      }, kd)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);