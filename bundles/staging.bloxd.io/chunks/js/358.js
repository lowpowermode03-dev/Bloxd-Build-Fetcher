export const id = 358;
export const ids = [358];
export const modules = {
  54583: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Sk
    });
    var kt = Bt(54589),
      St = Bt(54636),
      Nt = Bt(54640),
      gt = Bt(69),
      Lt = Bt(91),
      Yt = Bt(54657),
      Dt = Bt(54659),
      dt = Bt(8054),
      xt = Bt(54666),
      nt = Bt(2532),
      Ut = Bt(54675),
      Mt = Bt(54690),
      it = Bt.n(Mt),
      Wt = Bt(54648),
      ft = Bt(54654),
      Kt = Bt(1912),
      Zt = Bt(42603),
      Xt = Bt(799),
      Qt = Bt(4409),
      wt = Bt(41763),
      ht = Bt(1895),
      Ot = Bt(467),
      jt = Bt(1501),
      Pt = Bt(54736),
      ct = Bt(54598),
      bt = Bt(54607),
      mt = Bt(2571),
      yt = Bt(3371),
      Ft = Bt(19),
      pt = Bt(1375),
      st = Bt(42671);
    const Ct = 1e4,
      Vt = 250,
      Tt = 250;
    var ut = Bt(54624);
    const Jt = 50,
      At = 100;
    const qt = 2e3,
      zt = ct.I.define(),
      lt = ct.I.define(),
      ot = ct.I.define();
    class et extends bt.r {
      constructor(tt, rt, Bt) {
        super(), this.colour = tt, this.playerName = rt, this.showName = Bt
      }
      toDOM() {
        const tt = document.createElement("span");
        tt.className = "cm-remote-cursor-wrapper", tt.style.borderLeftColor = this.colour;
        const rt = document.createElement("span");
        if (rt.className = "cm-remote-cursor", rt.style.borderLeftColor = this.colour, tt.appendChild(rt), this.showName) {
          const rt = document.createElement("span");
          rt.className = "cm-remote-cursor-name", rt.style.backgroundColor = this.colour, rt.textContent = this.playerName, tt.appendChild(rt)
        }
        return tt
      }
      eq(tt) {
        return this.colour === tt.colour && this.playerName === tt.playerName && this.showName === tt.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ht(tt, rt) {
      const Bt = [],
        kt = [];
      for (const [, gt] of tt) {
        const tt = rt - gt.lastMoved < qt;
        if (Bt.push({
            pos: gt.head,
            decoration: bt.c.widget({
              widget: new et(gt.colour, gt.playerName, tt),
              side: 1
            })
          }), gt.anchor !== gt.head) {
          const tt = Math.min(gt.anchor, gt.head),
            rt = Math.max(gt.anchor, gt.head);
          kt.push({
            from: tt,
            to: rt,
            decoration: bt.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${gt.colour}33`
              }
            })
          })
        }
      }
      const St = new ct.B,
        Nt = [];
      for (const gt of Bt) Nt.push({
        bias: 1,
        deco: gt.decoration,
        from: gt.pos,
        to: gt.pos
      });
      for (const gt of kt) Nt.push({
        bias: 0,
        deco: gt.decoration,
        from: gt.from,
        to: gt.to
      });
      Nt.sort(((tt, rt) => tt.from - rt.from || tt.deco.startSide - rt.deco.startSide || tt.bias - rt.bias));
      for (const gt of Nt) St.add(gt.from, gt.to, gt.deco);
      return St.finish()
    }
    const vt = ct.M.define({
      create: () => ({
        cursors: new Map,
        dr: bt.c.none
      }),
      update(tt, rt) {
        let Bt = tt.cursors,
          kt = !1;
        if (rt.docChanged) {
          const tt = new Map;
          for (const [kt, St] of Bt) tt.set(kt, {
            ...St,
            anchor: rt.changes.mapPos(St.anchor, 1),
            head: rt.changes.mapPos(St.head, 1)
          });
          Bt = tt, kt = !0
        }
        for (const St of rt.effects)
          if (St.is(zt)) {
            if (!Number.isInteger(St.value.anchor) || !Number.isInteger(St.value.head)) {
              console.warn(`Code Editor: ignored player ${St.value.playerId}'s cursor at ${St.value.anchor}-${St.value.head}`);
              continue
            }
            const Nt = rt.state.doc.length,
              gt = {
                ...St.value,
                anchor: Math.min(St.value.anchor, Nt),
                head: Math.min(St.value.head, Nt)
              };
            Bt === tt.cursors && (Bt = new Map(Bt)), Bt.set(gt.playerId, gt), kt = !0
          } else St.is(lt) ? Bt.has(St.value) && (Bt === tt.cursors && (Bt = new Map(Bt)), Bt.delete(St.value), kt = !0) : St.is(ot) && (kt = !0);
        return kt ? {
          cursors: Bt,
          dr: Ht(Bt, Date.now())
        } : tt
      },
      provide: tt => bt.h.dr.from(tt, (tt => tt.dr))
    });
    const It = ct.I.define(),
      Gt = bt.c.mark({
        class: "CodeInsertFlash"
      }),
      Rt = ct.M.define({
        create: () => bt.c.none,
        update(tt, rt) {
          let Bt = tt.map(rt.changes);
          for (const kt of rt.effects) kt.is(It) && (Bt = kt.value ? bt.c.set(Gt.range(kt.value.from, kt.value.to)) : bt.c.none);
          return Bt
        },
        provide: tt => bt.h.dr.from(tt)
      }),
      Et = ct.M.define({
        create: () => !1,
        update: (tt, rt) => tt || void 0 !== rt.annotation(ct.Q.userEvent) && !rt.annotation(ct.Q.remote)
      }),
      tr = [Rt, Et];

    function rr(tt) {
      return tt.field(Et)
    }
    const Br = ct.I.define(),
      kr = ["CodeLineFlash", "CodeLineFlashAgain"].map((tt => bt.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${tt} 1500ms ease-out`
        }
      }))),
      Sr = [ct.M.define({
        create: () => bt.c.none,
        update(tt, rt) {
          let Bt = tt.map(rt.changes);
          for (const kt of rt.effects)
            if (kt.is(Br)) {
              const tt = kr[Bt.iter().value === kr[0] ? 1 : 0];
              Bt = null === kt.value ? bt.c.none : bt.c.set(tt.range(kt.value))
            } return Bt
        },
        provide: tt => bt.h.dr.from(tt)
      }), bt.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.timer = void 0
        }
        update(tt) {
          tt.transactions.some((tt => tt.effects.some((tt => tt.is(Br) && null !== tt.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: Br.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      Nr = 3e4;

    function gr(tt, rt) {
      const Bt = (0, gt.useRef)(null);
      (0, gt.useEffect)((() => {
        var tt;
        (null === (tt = Bt.current) || void 0 === tt ? void 0 : tt.path) !== rt && (Bt.current = null)
      }), [rt]);
      const kt = tt => {
        var kt;
        const St = Bt.current;
        if (null === tt || void 0 === tt || !tt.dom.isConnected || !St || St.path !== rt) return;
        Bt.current = null;
        const {
          Vx: gt
        } = St;
        if (gt && null !== gt.text && performance.now() - gt.at < Nr) {
          const rt = function(tt, rt) {
            if (tt === rt) return null;
            const Bt = Math.min(tt.length, rt.length);
            let kt = 0;
            for (; kt < Bt && tt[kt] === rt[kt];) kt++;
            let St = 0;
            for (; St < Bt - kt && tt[tt.length - 1 - St] === rt[rt.length - 1 - St];) St++;
            return {
              from: kt,
              to: tt.length - St,
              insert: rt.slice(kt, rt.length - St)
            }
          }(tt.state.doc.toString(), gt.text);
          null !== rt && tt.dispatch({
            changes: rt,
            userEvent: gt.placed ? "input" : void 0
          })
        }
        const {
          doc: Lt
        } = tt.state, Yt = Lt.line(Math.min(Math.max(St.line, 1), Lt.lines)), Dt = Yt.from + Math.min(null !== (kt = St.column) && void 0 !== kt ? kt : 0, Yt.length), dt = [Nt.d.scrollIntoView(Dt, {
          y: "center"
        }), ...gt ? [] : [Br.of(Yt.from)]];
        tt.dispatch({
          selection: {
            anchor: Dt
          },
          effects: dt,
          userEvent: null !== gt && void 0 !== gt && gt.placed ? "select" : void 0
        }), !1 !== (null === gt || void 0 === gt ? void 0 : gt.focused) && tt.focus()
      };
      return (0, ht.e)("CodeEditorGoToLine", (rt => {
        Bt.current = rt, kt(tt.current)
      })), (0, ht.e)("CodeEditorKeepEdits", (() => {
        const kt = tt.current;
        if (null === kt || !kt.dom.isConnected || null === rt) return;
        const {
          doc: St,
          selection: Nt
        } = kt.state, {
          head: gt
        } = Nt.main, Lt = St.lineAt(gt), Yt = {
          text: (0, Pt.k)(kt.state).length > 0 ? St.toString() : null,
          at: performance.now(),
          focused: kt.hasFocus,
          placed: rr(kt.state)
        };
        Bt.current = {
          path: rt,
          line: Lt.number,
          column: gt - Lt.from,
          Vx: Yt
        }
      })), tt => {
        var St;
        const Nt = Bt.current;
        !1 === (null === Nt || void 0 === Nt || null === (St = Nt.Vx) || void 0 === St ? void 0 : St.focused) && Nt.path === rt || tt.focus(), kt(tt)
      }
    }
    var Lr = Bt(5585),
      Yr = Bt(1452);

    function Dr(tt, rt) {
      const {
        t: Bt
      } = (0, Yr.B)();
      (0, ht.e)("CodeEditorInsertText", (kt => {
        let {
          text: St,
          focus: Nt
        } = kt;
        const gt = tt.current,
          Lt = null !== gt && void 0 !== gt && gt.dom.isConnected ? function(tt, rt) {
            if (!rr(tt)) return null;
            const {
              from: Bt,
              to: kt
            } = tt.selection.main, St = Bt + rt.length;
            return {
              changes: {
                from: Bt,
                to: kt,
                insert: rt
              },
              selection: {
                anchor: St
              },
              effects: [bt.h.scrollIntoView(St, {
                y: "center"
              }), It.of({
                from: Bt,
                to: St
              })],
              userEvent: "input"
            }
          }(gt.state, St) : null;
        null !== gt && null !== Lt ? (gt.dispatch(Lt), Nt && gt.focus(), setTimeout((() => {
          gt.dom.isConnected && gt.dispatch({
            effects: It.of(null)
          })
        }), 1500)) : (0, Lr.l)(St).then((() => {
          rt({
            message: Bt("codeEditorWorld:pickCopied", {
              coords: St
            }),
            type: "success"
          })
        }), (tt => {
          console.error("Pick could not copy the coordinates", tt), rt({
            message: Bt("codeEditorWorld:pickPlaceCursor", {
              coords: St
            }),
            type: "warning"
          })
        }))
      }))
    }
    var dr = Bt(42669);

    function xr(tt, rt) {
      var Bt;
      if ("ExportDeclaration" === tt.name) {
        var kt;
        const Bt = null !== (kt = tt.getChild("FunctionDeclaration")) && void 0 !== kt ? kt : tt.getChild("VariableDeclaration");
        return Bt ? xr(Bt, rt) : []
      }
      if ("FunctionDeclaration" === tt.name || "VariableDeclaration" === tt.name) return tt.getChildren("VariableDefinition");
      const St = "ExpressionStatement" === tt.name ? null === (Bt = tt.getChild("AssignmentExpression")) || void 0 === Bt ? void 0 : Bt.firstChild : null;
      return "VariableName" === (null === St || void 0 === St ? void 0 : St.name) ? [St] : "MemberExpression" === (null === St || void 0 === St ? void 0 : St.name) && "globalThis." === rt(St.from, St.from + 11) && St.lastChild ? [St.lastChild] : []
    }
    var nr = Bt(42586);
    const Ur = 3e3;

    function Mr(tt) {
      return tt >= 10 ? 5 * Math.round(tt / 5) : Math.max(1, Math.round(tt))
    }

    function ir(tt) {
      return tt < 10 ? Math.round(10 * tt) / 10 : tt < 1e3 ? Math.round(tt) : 100 * Math.round(tt / 100)
    }

    function Wr(tt) {
      const rt = Math.floor(tt / 1e3);
      return rt < 60 ? {
        unit: "s",
        count: rt
      } : {
        unit: "min",
        count: Math.floor(rt / 60)
      }
    }
    var fr = Bt(9804),
      Kr = Bt(1503);

    function Zr(tt, rt) {
      return (0, Yr.w)(Kr.d.get().getCurrentLanguageCode(), tt, rt)
    }

    function Xr() {
      return Kr.d.get().getCurrentLanguageCode() === Kr.c.ENGLISH ? fr.p : new Map
    }

    function Qr(tt, rt) {
      let {
        agoMs: Bt
      } = tt;
      if (null === Bt || Bt < 1e3) return rt("codeEditorWhatRan:justNow");
      const {
        unit: kt,
        count: St
      } = Wr(Bt);
      return rt("s" === kt ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(St)
      })
    }

    function wr(tt, rt) {
      let {
        errors: Bt
      } = tt;
      return 1 === Bt ? rt("codeEditorConsole:activityErrorsOne") : rt("codeEditorConsole:activityErrors", {
        count: String(Bt)
      })
    }

    function hr(tt, rt) {
      let {
        ms: Bt
      } = tt;
      const kt = ir(Bt);
      return kt < 1e3 ? rt("codeEditorWhatRan:msTotal", {
        ms: String(kt)
      }) : rt("codeEditorWhatRan:secondsTotal", {
        seconds: (kt / 1e3).toFixed(1)
      })
    }

    function Or(tt, rt) {
      let Bt;
      return "waiting" === tt.state ? rt("codeEditorWhatRan:notYet") : (Bt = "running" === tt.state ? rt("codeEditorWhatRan:running", {
        count: String(Mr(tt.perSecond))
      }) : 1 === tt.runs ? rt("codeEditorWhatRan:ranOnce", {
        ago: Qr(tt, rt)
      }) : rt("codeEditorWhatRan:ranTimes", {
        count: String(tt.runs),
        ago: Qr(tt, rt)
      }), Bt = rt("codeEditorWhatRan:withTotal", {
        label: Bt,
        total: hr(tt, rt)
      }), tt.errors > 0 ? rt("codeEditorWhatRan:withErrors", {
        label: Bt,
        errors: wr(tt, rt)
      }) : Bt)
    }

    function jr(tt, rt, Bt) {
      const kt = Bt.get(tt);
      return void 0 === kt ? rt("codeEditorWhatRan:waitsForUnknown") : rt("codeEditorWhatRan:waitsFor", {
        when: kt
      })
    }
    const Pr = 1e3,
      cr = 3e3,
      br = ct.I.define(),
      mr = ct.M.define({
        create: () => null,
        update(tt, rt) {
          for (const Bt of rt.effects) Bt.is(br) && (tt = Bt.value);
          return tt
        }
      });

    function yr(tt) {
      var rt;
      return JSON.stringify(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.map((tt => {
        let {
          callback: rt,
          state: Bt,
          runs: kt,
          errors: St,
          ms: Nt,
          fresh: gt,
          perSecond: Lt,
          agoMs: Yt
        } = tt;
        return [rt, Bt, kt, St, ir(Nt), gt, Mr(Lt), null === Yt ? null : Wr(Yt)]
      }))) && void 0 !== rt ? rt : null)
    }

    function Fr(tt) {
      var rt;
      let {
        source: Bt,
        now: kt
      } = tt;
      const {
        activity: St,
        runs: Nt
      } = Bt.getState();
      return null === St || "notStarted" === (null === (rt = (0, dr.j)(Nt)) || void 0 === rt ? void 0 : rt.verdict) ? null : function(tt, rt) {
        const Bt = Math.max(1, tt.windowMs / 1e3);
        return tt.callbacks.filter((tt => {
          let {
            callback: rt
          } = tt;
          return rt !== nr.j
        })).map((tt => {
          let {
            callback: kt,
            runs: St,
            recentRuns: Nt,
            errors: gt,
            ms: Lt,
            lastRanAt: Yt
          } = tt;
          const Dt = null === Yt ? null : Math.max(0, rt - Yt),
            dt = Nt / Bt;
          let xt = "waiting";
          return null !== Dt && (xt = dt > 1 ? "running" : "ran"), {
            callback: kt,
            state: xt,
            runs: St,
            errors: gt,
            ms: Lt,
            fresh: null !== Dt && Dt <= Ur,
            perSecond: dt,
            agoMs: Dt
          }
        }))
      }(St, kt())
    }

    function pr(tt) {
      return bt.o.fromClass(class {
        constructor(rt) {
          this.view = rt, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = yr(rt.state.field(mr)), this.unsubscribe = tt.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), Pr)
        }
        refresh() {
          let rt = Fr(tt);
          const Bt = this.view.state.field(mr);
          null === rt && null !== Bt ? (this.clearedAt ??= tt.now(), tt.now() - this.clearedAt < cr && (rt = Bt)) : this.clearedAt = null;
          const kt = yr(rt);
          kt !== this.shown && (this.shown = kt, this.view.dispatch({
            effects: br.of(rt)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class ar extends bt.r {
      constructor(tt, rt) {
        super(), this.text = tt, this.className = rt
      }
      eq(tt) {
        return tt.text === this.text && tt.className === this.className
      }
      toDOM() {
        const tt = document.createElement("span");
        return tt.className = this.className, tt.textContent = this.text, tt
      }
    }
    class sr extends bt.r {
      constructor(tt, rt) {
        super(), this.title = tt, this.text = rt
      }
      eq(tt) {
        return tt.title === this.title && tt.text === this.text
      }
      toDOM() {
        const tt = document.createElement("div");
        tt.className = "WhatRanWaitingBox";
        const rt = document.createElement("strong");
        return rt.textContent = this.title, tt.append(rt, ` ${this.text}`), tt
      }
    }

    function Cr(tt) {
      let {
        state: rt,
        fresh: Bt,
        errors: kt
      } = tt;
      return `WhatRan-${rt}${Bt?" WhatRanFresh":""}${kt>0?" WhatRanErrors":""}`
    }

    function Vr(tt, rt) {
      let {
        translate: Bt,
        plainWords: kt
      } = rt;
      const St = tt.field(mr);
      if (null === St) return bt.c.none;
      const Nt = new Map(St.map((tt => [tt.callback, tt]))),
        gt = (rt, Bt) => tt.sliceDoc(rt, Bt),
        Lt = kt(),
        Yt = [];
      for (const {
          callback: Dt,
          from: dt,
          to: xt
        }
        of
        function(tt, rt, Bt) {
          const kt = new Map;
          for (let St = tt.topNode.firstChild; null !== St; St = St.nextSibling)
            for (const tt of xr(St, rt)) {
              const Nt = rt(tt.from, tt.to);
              Bt.has(Nt) && (kt.delete(Nt), kt.set(Nt, {
                callback: Nt,
                from: St.from,
                to: St.to
              }))
            }
          return [...kt.values()]
        }((0, ut.pb)(tt), gt, new Set(Nt.keys()))) {
        const rt = Nt.get(Dt),
          kt = Cr(rt),
          St = bt.c.line({
            class: `WhatRanLine ${kt}`
          }),
          gt = tt.doc.lineAt(dt),
          nt = tt.doc.lineAt(xt);
        for (let Bt = gt.number; Bt <= nt.number; Bt++) Yt.push(St.range(tt.doc.line(Bt).from));
        const Ut = new ar(Or(rt, Bt), `WhatRanLabel ${kt}`);
        if (Yt.push(bt.c.widget({
            widget: Ut,
            side: 1
          }).range(gt.to)), "waiting" === rt.state) {
          const tt = new sr(Bt("codeEditorWhatRan:waitingTitle"), jr(Dt, Bt, Lt));
          Yt.push(bt.c.widget({
            widget: tt,
            block: !0,
            side: 2
          }).range(gt.to))
        }
      }
      return bt.c.set(Yt, !0)
    }

    function Tr(tt) {
      return ct.M.define({
        create: rt => Vr(rt, tt),
        update: (rt, Bt) => Bt.state.field(mr) !== Bt.startState.field(mr, !1) || Bt.docChanged || (0, ut.pb)(Bt.state) !== (0, ut.pb)(Bt.startState) ? Vr(Bt.state, tt) : rt,
        provide: tt => bt.h.dr.from(tt)
      })
    }
    var ur = Bt(54628);
    const Jr = "#e45649",
      Ar = "#383a42",
      qr = "#696c77",
      zr = "#986801",
      lr = "#e5e5e6",
      or = "#fafafa",
      er = "#eaeaeb",
      Hr = "#526fff",
      vr = bt.h.theme({
        "&": {
          color: Ar,
          backgroundColor: or
        },
        ".cm-content": {
          caretColor: Hr
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Hr
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Ar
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
          backgroundColor: or,
          color: qr,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lr
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: er
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: er,
          borderBottomColor: er
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lr,
            color: Ar
          }
        }
      }, {
        dark: !1
      }),
      Ir = ut.d.define([{
        tag: ur.k.keyword,
        color: "#a626a4"
      }, {
        tag: [ur.k.name, ur.k.deleted, ur.k.character, ur.k.propertyName, ur.k.macroName],
        color: Jr
      }, {
        tag: [ur.k.function(ur.k.variableName), ur.k.labelName],
        color: "#4078f2"
      }, {
        tag: [ur.k.color, ur.k.constant(ur.k.name), ur.k.standard(ur.k.name)],
        color: zr
      }, {
        tag: [ur.k.definition(ur.k.name), ur.k.separator],
        color: Ar
      }, {
        tag: [ur.k.typeName, ur.k.className, ur.k.number, ur.k.changed, ur.k.annotation, ur.k.modifier, ur.k.self, ur.k.namespace],
        color: "#c18401"
      }, {
        tag: [ur.k.operator, ur.k.operatorKeyword, ur.k.url, ur.k.escape, ur.k.regexp, ur.k.link, ur.k.special(ur.k.string)],
        color: "#0184bc"
      }, {
        tag: [ur.k.meta, ur.k.comment],
        color: qr
      }, {
        tag: ur.k.strong,
        fontWeight: "bold"
      }, {
        tag: ur.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: ur.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ur.k.link,
        color: qr,
        textDecoration: "underline"
      }, {
        tag: ur.k.heading,
        fontWeight: "bold",
        color: Jr
      }, {
        tag: [ur.k.atom, ur.k.bool, ur.k.special(ur.k.variableName)],
        color: zr
      }, {
        tag: [ur.k.processingInstruction, ur.k.string, ur.k.inserted],
        color: "#50a14f"
      }, {
        tag: ur.k.invalid,
        color: "#000000"
      }]),
      Gr = [vr, (0, ut.ib)(Ir)];
    var Rr = Bt(42689),
      Er = Bt(54744);
    const tB = Nt.i.define(),
      rB = Nt.l.define({
        create: () => !1,
        update(tt, rt) {
          for (const Bt of rt.effects) Bt.is(tB) && (tt = Bt.value);
          return tt
        }
      }),
      BB = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function kB(tt, rt) {
      return [rB, Nt.n.fromClass(class {
        constructor(tt) {
          this.view = tt, this.onDown = tt => {
            const rt = tt.target instanceof Element && null !== tt.target.closest(".cm-tooltip");
            0 !== tt.button || rt || this.view.state.field(rB) || this.view.dispatch({
              effects: tB.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(rB) && this.view.dispatch({
              effects: tB.of(!1)
            })
          }, tt.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Nt.t.compute(["selection", rB], (Bt => function(tt, rt, Bt) {
        const kt = tt.selection.main;
        return kt.empty || tt.field(rB) || tt.sliceDoc(kt.from, kt.to).trim().length < 2 ? null : {
          pos: kt.from,
          above: !0,
          create: tt => {
            const kt = document.createElement("div");
            kt.className = "CodeSelectionActions", kt.setAttribute("role", "toolbar"), kt.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: St,
                label: Nt
              }
              of BB) {
              if (!Bt && "explain" !== St) continue;
              const gt = document.createElement("button");
              gt.type = "button", gt.textContent = Nt, "change" !== St && (gt.title = Er.d, gt.dataset.asksAi = "true"), gt.addEventListener("mousedown", (tt => {
                tt.preventDefault()
              })), gt.addEventListener("click", (() => {
                const Bt = tt.state.selection.main;
                if (Bt.empty) return;
                const kt = {
                  action: St,
                  path: rt,
                  fromLine: tt.state.doc.lineAt(Bt.from).number,
                  toLine: tt.state.doc.lineAt(Bt.to > Bt.from && tt.state.doc.lineAt(Bt.to).from === Bt.to ? Bt.to - 1 : Bt.to).number,
                  text: tt.state.sliceDoc(Bt.from, Bt.to)
                };
                Ft.g.Fx("WorldCodeAiSelection", kt), tt.dispatch({
                  selection: {
                    anchor: Bt.to
                  }
                })
              })), kt.appendChild(gt)
            }
            return {
              dom: kt
            }
          }
        }
      }(Bt, tt, rt)))]
    }
    var SB = Bt(42667);
    const NB = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      gB = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function LB(tt, rt) {
      const Bt = tt[rt];
      let kt = "",
        St = !1,
        Nt = rt + 1;
      for (; Nt < tt.length && tt[Nt] !== Bt && ("`" === Bt || "\n" !== tt[Nt]);)
        if ("\\" !== tt[Nt]) "`" === Bt && "$" === tt[Nt] && "{" === tt[Nt + 1] && (St = !0), St || (kt += tt[Nt]), Nt++;
        else {
          var gt;
          const rt = null !== (gt = tt[Nt + 1]) && void 0 !== gt ? gt : "";
          var Lt;
          St || (kt += null !== (Lt = gB[rt]) && void 0 !== Lt ? Lt : rt), Nt += 2
        } return {
        end: Nt + 1,
        text: kt,
        dynamic: St
      }
    }

    function YB(tt) {
      const rt = [],
        Bt = new Map,
        kt = [];
      let St = 1,
        Nt = 0;
      for (; Nt < tt.length;) {
        const Lt = tt[Nt];
        if ("\n" === Lt) St++, Nt++;
        else if ("/" === Lt && "/" === tt[Nt + 1]) Nt = tt.indexOf("\n", Nt), Nt = -1 === Nt ? tt.length : Nt;
        else if ("/" === Lt && "*" === tt[Nt + 1]) {
          const rt = tt.indexOf("*/", Nt + 2),
            Bt = -1 === rt ? tt.length : rt + 2;
          St += tt.slice(Nt, Bt).split("\n").length - 1, Nt = Bt
        } else if ("'" === Lt || '"' === Lt || "`" === Lt) {
          const {
            end: rt
          } = LB(tt, Nt);
          St += tt.slice(Nt, rt).split("\n").length - 1, Nt = rt
        } else if ("{" === Lt) kt.push(Nt++);
        else if ("}" === Lt) {
          const tt = kt.pop();
          void 0 !== tt && Bt.set(tt, Nt), Nt++
        } else {
          var gt;
          NB.lastIndex = Nt;
          if (!(/[\w$.]/.test(null !== (gt = tt[Nt - 1]) && void 0 !== gt ? gt : "") ? null : NB.exec(tt))) {
            Nt++;
            continue
          }
          const Bt = NB.lastIndex,
            kt = tt[Bt],
            Lt = "'" === kt || '"' === kt || "`" === kt ? LB(tt, Bt).text : "";
          rt.push({
            pos: Nt,
            line: St,
            literal: "" === Lt ? null : Lt
          }), Nt = Bt
        }
      }
      return {
        code: tt,
        logCalls: rt,
        closingBrace: Bt
      }
    }

    function DB(tt, rt) {
      const Bt = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${kt=rt,kt.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var kt;
      const St = [...tt.matchAll(Bt)];
      if (1 !== St.length) return;
      const {
        index: Nt
      } = St[0];
      return {
        line: tt.slice(0, Nt).split("\n").length,
        index: Nt,
        end: Nt + St[0][0].length
      }
    }

    function dB(tt, rt) {
      var Bt;
      return null === (Bt = DB(tt, rt)) || void 0 === Bt ? void 0 : Bt.line
    }

    function xB(tt, rt) {
      const Bt = DB(tt.code, rt);
      if (!Bt) return;
      const kt = tt.code.indexOf("\n", tt.code.indexOf("\n", Bt.end) + 1),
        St = -1 === kt ? tt.code.length : kt;
      for (const [Nt, gt] of tt.closingBrace)
        if (Nt >= Bt.end && Nt < St) return {
          from: Nt,
          to: gt
        }
    }

    function nB(tt, rt, Bt, kt) {
      const St = new Map;
      for (const gt of new Set([...kt, Bt])) {
        const rt = xB(tt, gt);
        rt && St.set(gt, rt)
      }
      if (Bt !== nr.j && !St.has(Bt)) return;
      const Nt = tt.logCalls.filter((tt => {
        if (null !== tt.literal && !rt.startsWith(`"${tt.literal}`)) return !1;
        for (const [rt, kt] of St)
          if (rt !== Bt && tt.pos > kt.from && tt.pos < kt.to) return !1;
        return !0
      }));
      return 1 === Nt.length ? Nt[0].line : void 0
    }

    function UB(tt) {
      var rt;
      const Bt = tt.runs.at(-1);
      return "pending" === (null === Bt || void 0 === Bt ? void 0 : Bt.verdict) ? null : null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : 0
    }

    function MB(tt, rt) {
      return "notStarted" === tt.kind || "notStarted" !== (null === rt || void 0 === rt ? void 0 : rt.verdict) && ("error" === tt.kind || "log" === tt.kind)
    }

    function iB(tt, rt, Bt) {
      const kt = (0, nr.m)(tt.kind);
      return {
        line: rt,
        kind: kt ? "error" : "log",
        anchor: Bt,
        ...void 0 !== tt.callback ? {
          callback: tt.callback
        } : {},
        text: kt ? (0, SB.b)(tt.text).text : tt.text,
        raw: tt.text,
        count: tt.count,
        lastAt: tt.lastAt,
        emptyValue: kt && /\b(?:undefined|null)\b/.test(tt.text),
        entryIds: [tt.id]
      }
    }

    function WB(tt) {
      return ("error" === tt.kind ? 2 : 0) + ("line" === tt.anchor ? 1 : 0)
    }

    function fB(tt, rt, Bt, kt) {
      var St;
      const Nt = tt.runs.at(-1),
        gt = null !== (St = null === Nt || void 0 === Nt ? void 0 : Nt.callbacks) && void 0 !== St ? St : [],
        Lt = new Map,
        Yt = tt => {
          const rt = Lt.get(tt.line);
          Lt.set(tt.line, rt ? function(tt, rt) {
            const [Bt, kt] = WB(rt) > WB(tt) || WB(rt) === WB(tt) && rt.lastAt >= tt.lastAt ? [rt, tt] : [tt, rt];
            return {
              ...Bt,
              count: Bt.kind === kt.kind ? Bt.count + kt.count : Bt.count,
              lastAt: Math.max(Bt.lastAt, kt.lastAt),
              entryIds: [...Bt.entryIds, ...kt.entryIds]
            }
          }(rt, tt) : tt)
        };
      let Dt;
      for (const dt of function(tt) {
          const rt = UB(tt);
          return tt.entries.filter((tt => tt.runId === rt))
        }(tt)) {
        if (!MB(dt, Nt) || !((0, nr.m)(dt.kind) ? kt.errors : kt.logs)) continue;
        if (dt.location) {
          dt.location.path === rt && Yt(iB(dt, dt.location.line, "line"));
          continue
        }
        const tt = dt.codeBlock && rt === Rr.d ? nr.j : dt.callback;
        if (void 0 === tt) continue;
        if ("log" === dt.kind) {
          Dt ??= YB(Bt);
          const rt = nB(Dt, dt.text, tt, gt);
          void 0 !== rt && Yt(iB(dt, rt, "line"));
          continue
        }
        const St = tt === nr.j ? void 0 : dB(Bt, tt);
        void 0 !== St && Yt(iB(dt, St, "callback"))
      }
      return [...Lt.values()].sort(((tt, rt) => tt.line - rt.line))
    }

    function KB(tt, rt) {
      return (0, Yr.w)(Kr.d.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${tt}`, rt)
    }

    function ZB(tt, rt, Bt) {
      const kt = document.createElement(tt);
      return kt.className = rt, Bt.appendChild(kt), kt
    }
    class XB {
      constructor(tt) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const rt = ZB("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = ZB("strong", "cm-codeNotePopoverTitle", rt);
        const Bt = ZB("button", "cm-codeNotePopoverClose", rt);
        Bt.type = "button", Bt.textContent = "\xd7", Bt.setAttribute("aria-label", KB("close")), Bt.addEventListener("mousedown", (tt => {
          tt.preventDefault()
        })), Bt.addEventListener("click", tt), this.value = ZB("pre", "cm-codeNotePopoverValue", this.dom), this.count = ZB("div", "cm-codeNotePopoverCount", this.dom), this.where = ZB("div", "cm-codeNotePopoverWhere", this.dom), this.stale = ZB("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = KB("stale"), this.raw = ZB("details", "cm-codeNotePopoverRaw", this.dom), ZB("summary", "", this.raw).textContent = KB("raw"), this.rawText = ZB("pre", "", this.raw)
      }
      show(tt) {
        var rt;
        const Bt = "error" === tt.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Bt), this.title.textContent = Bt ? tt.text : KB("logTitle"), this.value.hidden = Bt, this.value.textContent = Bt ? "" : tt.text, this.count.hidden = tt.count < 2, this.count.textContent = KB(Bt ? "happened" : "printed", {
          count: String(tt.count)
        }), this.where.textContent = KB(function(tt) {
          return "log" === tt.kind ? "whereLog" : "callback" === tt.anchor ? "whereCallback" : tt.emptyValue ? "whereEmpty" : "whereLine"
        }(tt), {
          callback: null !== (rt = tt.callback) && void 0 !== rt ? rt : ""
        }), this.stale.hidden = !tt.stale, this.raw.hidden = !Bt || tt.raw === tt.text, this.rawText.textContent = tt.raw
      }
    }
    const QB = 3,
      wB = 250,
      hB = new WeakMap,
      OB = ct.I.define(),
      jB = ct.I.define();

    function PB(tt, rt, Bt) {
      return rt.notes.flatMap((kt => {
        const St = function(tt, rt, Bt) {
          if (Bt < 1 || Bt > tt.lines) return null;
          const {
            from: kt,
            to: St
          } = tt.line(Bt);
          return {
            pos: rt.mapPos(kt, 1),
            stale: !1 !== rt.touchesRange(kt, St)
          }
        }(rt.ran, rt.changes, kt.line);
        return St ? [{
          ...kt,
          path: tt,
          lineNow: Bt.lineAt(St.pos).number,
          stale: St.stale || rt.lostEdits
        }] : []
      }))
    }

    function cB(tt) {
      return JSON.stringify(tt.map((tt => {
        let {
          line: rt,
          kind: Bt,
          anchor: kt,
          count: St,
          text: Nt
        } = tt;
        return [rt, Bt, kt, St, Nt]
      })))
    }
    class bB extends bt.r {
      constructor(tt, rt) {
        super(), this.note = tt, this.toggle = rt
      }
      eq(tt) {
        const [rt, Bt] = [this.note, tt.note];
        return rt.line === Bt.line && rt.kind === Bt.kind && rt.anchor === Bt.anchor && rt.text === Bt.text && rt.count === Bt.count && rt.stale === Bt.stale
      }
      toDOM() {
        const {
          note: tt
        } = this, rt = document.createElement("span");
        rt.className = `cm-codeNoteChip cm-codeNote-${tt.kind}`, rt.classList.toggle("cm-codeNoteSomewhere", "callback" === tt.anchor), rt.classList.toggle("cm-codeNoteStale", tt.stale), rt.setAttribute("role", "button"), rt.title = tt.text;
        const Bt = document.createElement("span");
        if (Bt.className = "cm-codeNoteChipText", Bt.textContent = function(tt) {
            return "log" === tt.kind ? tt.text : (0, SB.b)(tt.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(tt), rt.appendChild(Bt), tt.count > 1) {
          const Bt = document.createElement("span");
          Bt.className = "cm-codeNoteChipCount", Bt.textContent = `\xd7${tt.count}`, rt.appendChild(Bt)
        }
        return rt.addEventListener("mousedown", (tt => {
          tt.preventDefault()
        })), rt.addEventListener("click", (() => {
          this.toggle(tt.line)
        })), rt
      }
    }
    class mB extends bt.k {
      constructor(tt) {
        super(), this.note = tt
      }
      eq(tt) {
        var rt, Bt, kt, St, Nt, gt;
        return (null === (rt = this.note) || void 0 === rt ? void 0 : rt.kind) === (null === (Bt = tt.note) || void 0 === Bt ? void 0 : Bt.kind) && (null === (kt = this.note) || void 0 === kt ? void 0 : kt.anchor) === (null === (St = tt.note) || void 0 === St ? void 0 : St.anchor) && (null === (Nt = this.note) || void 0 === Nt ? void 0 : Nt.stale) === (null === (gt = tt.note) || void 0 === gt ? void 0 : gt.stale)
      }
      toDOM() {
        const tt = document.createElement("span"),
          {
            note: rt
          } = this;
        return tt.className = rt ? `cm-codeNoteDot cm-codeNote-${rt.kind}` : "cm-codeNoteDot", tt.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === rt || void 0 === rt ? void 0 : rt.anchor)), tt.classList.toggle("cm-codeNoteStale", !0 === (null === rt || void 0 === rt ? void 0 : rt.stale)), tt
      }
    }

    function yB(tt, rt, Bt) {
      var kt;
      if (!rt.errors && !rt.logs) return [];
      const St = null !== (kt = hB.get(Bt)) && void 0 !== kt ? kt : new Map;
      hB.set(Bt, St);
      const Nt = ct.M.define({
          create(kt) {
            const Nt = Bt.getState(),
              gt = UB(Nt),
              Lt = St.get(tt),
              Yt = {
                ran: kt.doc,
                changes: ct.ChangeSet.empty(kt.doc.length),
                lostEdits: !1
              };
            let Dt = Yt;
            Lt && Lt.runKey === gt && (Dt = Lt.changes.apply(Lt.ran).eq(kt.doc) ? Lt : {
              ...Yt,
              lostEdits: !0
            });
            const dt = null === gt ? [] : fB(Nt, tt, Dt.ran.toString(), rt),
              xt = {
                runKey: gt,
                ran: Dt.ran,
                changes: Dt.changes,
                lostEdits: Dt.lostEdits,
                notes: dt,
                openLine: null
              };
            return {
              ...xt,
              placed: PB(tt, xt, kt.doc)
            }
          },
          update(rt, Bt) {
            let kt = rt;
            Bt.docChanged && (kt = {
              ...kt,
              changes: kt.changes.compose(Bt.changes)
            });
            for (const tt of Bt.effects)
              if (tt.is(OB)) {
                const {
                  runKey: rt,
                  notes: St
                } = tt.value, Nt = rt !== kt.runKey;
                Nt && null !== kt.runKey && (kt = {
                  ...kt,
                  ran: Bt.state.doc,
                  changes: ct.ChangeSet.empty(Bt.state.doc.length),
                  lostEdits: !1
                }), kt = {
                  ...kt,
                  runKey: rt,
                  notes: St,
                  openLine: Nt ? null : kt.openLine
                }
              } else tt.is(jB) && (kt = {
                ...kt,
                openLine: tt.value
              });
            return kt === rt ? rt : {
              ...kt,
              placed: PB(tt, kt, Bt.state.doc)
            }
          },
          provide: tt => bt.hb.compute([tt], (rt => {
            const {
              openLine: Bt,
              placed: kt
            } = rt.field(tt), St = kt.find((tt => tt.line === Bt));
            return St ? {
              pos: rt.doc.line(St.lineNow).to,
              above: !1,
              create: Lt(St.line)
            } : null
          }))
        }),
        gt = new Map;

      function Lt(tt) {
        let rt = gt.get(tt);
        return rt || (rt = rt => {
          const Bt = new XB((() => {
              rt.dispatch({
                effects: jB.of(null)
              })
            })),
            kt = rt => {
              const kt = rt.field(Nt).placed.find((rt => rt.line === tt));
              kt && Bt.show(kt)
            };
          return kt(rt.state), {
            dom: Bt.dom,
            update: tt => {
              kt(tt.state)
            }
          }
        }, gt.set(tt, rt)), rt
      }
      const Yt = bt.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.dr = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = tt => {
            const rt = this.view.state.field(Nt).openLine;
            this.view.dispatch({
              effects: jB.of(rt === tt ? null : tt)
            })
          }, this.dr = this.chips(), this.unsubscribe = Bt.subscribe((() => {
            this.schedule()
          }))
        }
        update(rt) {
          const Bt = rt.state.field(Nt);
          (rt.docChanged || rt.viewportChanged || rt.startState.field(Nt) !== Bt) && (this.dr = this.chips()), rt.docChanged && this.schedule(), St.set(tt, Bt)
        }
        destroy() {
          var tt;
          window.clearTimeout(null !== (tt = this.timer) && void 0 !== tt ? tt : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: tt
          } = this.view, rt = [... function(tt, rt, Bt) {
            const kt = tt.filter(rt).sort(((tt, rt) => WB(rt) - WB(tt) || tt.line - rt.line));
            return new Set(kt.slice(0, Bt))
          }(tt.field(Nt).placed, (rt => {
            const {
              from: Bt,
              to: kt
            } = tt.doc.line(rt.lineNow);
            return this.view.Jrt.some((tt => tt.from <= kt && tt.to >= Bt))
          }), QB)].map((rt => bt.c.widget({
            widget: new bB(rt, this.toggle),
            side: 1
          }).range(tt.doc.line(rt.lineNow).to)));
          return bt.c.set(rt, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), wB))
        }
        refresh() {
          const kt = Bt.getState(),
            St = UB(kt),
            gt = this.view.state.field(Nt),
            Lt = St !== gt.runKey && null !== gt.runKey ? this.view.state.doc : gt.ran,
            Yt = null === St ? [] : fB(kt, tt, Lt.toString(), rt);
          St === gt.runKey && cB(Yt) === cB(gt.notes) || this.view.dispatch({
            effects: OB.of({
              runKey: St,
              notes: Yt
            })
          })
        }
      }, {
        provide: tt => bt.h.dr.of((rt => {
          var Bt, kt;
          return null !== (Bt = null === (kt = rt.plugin(tt)) || void 0 === kt ? void 0 : kt.dr) && void 0 !== Bt ? Bt : bt.c.none
        }))
      });
      return [Nt, Yt, (0, bt.E)({
        class: "cm-codeNotesGutter",
        markers: tt => {
          const {
            doc: rt
          } = tt.state, Bt = tt.state.field(Nt).placed.map((tt => new mB(tt).range(rt.line(tt.lineNow).from)));
          return ct.F.of(Bt, !0)
        },
        initialSpacer: () => new mB(null),
        domEventHandlers: {
          mousedown: (tt, rt, Bt) => {
            const kt = ((tt, rt) => {
              const {
                placed: Bt,
                openLine: kt
              } = tt.state.field(Nt), St = Bt.find((tt => tt.lineNow === rt));
              return !!St && (tt.dispatch({
                effects: jB.of(kt === St.line ? null : St.line)
              }), !0)
            })(tt, tt.state.doc.lineAt(rt.from).number);
            return kt && Bt.preventDefault(), kt
          }
        }
      })]
    }
    var FB = Bt(42646);

    function pB(tt, rt, Bt) {
      const kt = Bt || "\n",
        St = tt.getSourceFile(rt);
      (null === St || void 0 === St ? void 0 : St.text) !== kt && (St && tt.deleteFile(rt), tt.createFile(rt, kt))
    }
    const aB = new WeakMap;

    function sB(tt, rt) {
      let Bt;
      const kt = new Map;
      return St => {
        var Nt, gt, Lt;
        null === (Nt = Bt) || void 0 === Nt || Nt.disconnect(), Bt = new VB;
        const Yt = Bt.whenVisible,
          Dt = tt.languageService.getCompletionsAtPosition(rt, St.pos, {}),
          dt = tt.getSourceFile(rt);
        if (!Dt) return {
          from: St.pos,
          options: []
        };
        let xt = null !== (gt = null === (Lt = Dt.optionalReplacementSpan) || void 0 === Lt ? void 0 : Lt.start) && void 0 !== gt ? gt : St.pos;
        if (!Dt.optionalReplacementSpan) {
          const tt = St.state.doc.sliceString(0, St.pos);
          for (; xt > 0 && /[\w$]/.test(tt[xt - 1]);) xt--
        }
        const nt = Dt.entries.filter((tt => tt.kind !== it().ScriptElementKind.warning));
        return {
          from: xt,
          options: nt.map((Bt => {
            var Nt, gt, Lt, Dt;
            const nt = null !== (Nt = null === (gt = Bt.replacementSpan) || void 0 === gt ? void 0 : gt.start) && void 0 !== Nt ? Nt : xt,
              Ut = Bt.replacementSpan ? Bt.replacementSpan.start + Bt.replacementSpan.length : St.pos,
              Mt = null !== (Lt = Bt.insertText) && void 0 !== Lt ? Lt : Bt.name;
            let Wt;
            const ft = () => (Wt || tt.getSourceFile(rt) !== dt || (Wt = tt.languageService.getCompletionEntryDetails(rt, St.pos, Bt.name, {}, Bt.source, {}, Bt.data)), Wt),
              Kt = {
                label: Bt.name,
                info: () => {
                  var tt;
                  const rt = it().displayPartsToString(null === (tt = ft()) || void 0 === tt ? void 0 : tt.documentation);
                  return rt ? document.createTextNode(rt) : null
                },
                apply: tt => {
                  tt.dispatch({
                    changes: {
                      from: nt,
                      to: Ut,
                      insert: Mt
                    },
                    selection: {
                      anchor: nt + Mt.length
                    }
                  })
                }
              };
            return aB.set(Kt, {
              details: ft,
              whenVisible: Yt,
              knownType: kt,
              typeKey: `${Bt.name}\0${null!==(Dt=Bt.source)&&void 0!==Dt?Dt:""}`
            }), Kt
          }))
        }
      }
    }
    const CB = {
      position: 80,
      render(tt) {
        const rt = aB.get(tt);
        if (!rt) return null;
        const Bt = document.createElement("span");
        return Bt.className = "cm-completionDetail", Bt.textContent = rt.knownType.get(rt.typeKey) || "\xa0", rt.whenVisible(Bt, (() => {
          const tt = rt.details();
          if (tt) {
            const kt = it().displayPartsToString(tt.displayParts);
            rt.knownType.set(rt.typeKey, kt), Bt.textContent = kt || "\xa0"
          }
        })), Bt
      }
    };
    class VB {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((tt => {
          for (const kt of tt) {
            var rt, Bt;
            if (kt.isIntersecting) null === (rt = this.observer) || void 0 === rt || rt.unobserve(kt.target), null === (Bt = this.callbacks.get(kt.target)) || void 0 === Bt || Bt()
          }
        })), this.whenVisible = (tt, rt) => {
          this.observer ? (this.callbacks.set(tt, rt), this.observer.observe(tt)) : rt()
        }
      }
      disconnect() {
        var tt;
        null === (tt = this.observer) || void 0 === tt || tt.disconnect()
      }
    }
    var TB = Bt(1338);
    const uB = new Set(["(", "{", "[", "<"]),
      JB = new Set([")", "}", "]", ">"]),
      AB = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function qB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Bt(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = [];
        for (const St of tt) {
          let tt;
          tt = "punctuation" === St.kind ? AB.text : "parameterName" === St.kind ? AB.parameterName : rt, kt.push({
            str: St.text,
            style: {
              color: tt,
              opacity: Bt ? .5 : void 0
            }
          })
        }
        return kt
      }
      const kt = [];
      if (kt.push(...Bt(tt.prefixDisplayParts, AB.text)), tt.parameters.length > 0) {
        kt.push("\n");
        for (let St = 0; St < tt.parameters.length; St++) {
          const Nt = tt.parameters[St];
          kt.push("\t"), kt.push(...Bt(Nt.displayParts, AB.parameter, null !== rt && St !== rt)), kt.push("\n")
        }
      }
      return kt.push(...Bt(tt.suffixDisplayParts, AB.suffix)), tt.documentation && (kt.push("\n\n"), kt.push(...Bt(tt.documentation, AB.docs))), kt
    }
    var zB = function(tt) {
      return tt[tt.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", tt[tt.DuplicateIdentifier = 2300] = "DuplicateIdentifier", tt
    }(zB || {});
    const lB = new Set([zB.DuplicateIdentifier]),
      oB = new Set([zB.VariableDefinedElsewhere]),
      eB = new Set([]),
      HB = "/index.js";

    function vB(tt) {
      return "/" + tt
    }

    function IB(tt) {
      return !!tt && ((0, Qt.o)(tt) || (0, Qt.l)(tt))
    }

    function GB(tt, rt, Bt) {
      return () => {
        let kt = [...rt.languageService.getSemanticDiagnostics(Bt), ...rt.languageService.getSyntacticDiagnostics(Bt)];
        return kt = kt.filter((tt => !(0, Ot.D)(tt.start) && !(0, Ot.D)(tt.length) && !lB.has(tt.code))), tt || (kt = kt.filter((tt => !oB.has(tt.code)))), kt.map((tt => ({
          from: tt.start,
          to: tt.start + tt.length,
          message: "string" === typeof tt.messageText ? tt.messageText : tt.messageText.messageText,
          severity: eB.has(tt.code) ? "warning" : "error"
        })))
      }
    }

    function RB(tt) {
      return rt => {
        const Bt = document.createElement("div");
        Bt.className = "CodeEditorTooltip";
        let kt = !1;
        return queueMicrotask((() => {
          kt || (Lt.render((0, TB.jsx)(nt.c, {
            text: tt
          }), Bt), rt.requestMeasure())
        })), {
          dom: Bt,
          destroy() {
            kt = !0, queueMicrotask((() => {
              Lt.unmountComponentAtNode(Bt)
            }))
          }
        }
      }
    }

    function EB(tt, rt, Bt) {
      return kt => {
        var St;
        if (!rt) return [];
        const Nt = null === (St = kt.selection.Kn[0]) || void 0 === St ? void 0 : St.head;
        if (void 0 === Nt) return [];
        const gt = tt.languageService.getSignatureHelpItems(Bt, Nt, {});
        if (!gt || !gt.items.length) return [];
        const Lt = gt.applicableSpan.start - gt.items[0].prefixDisplayParts.map((tt => tt.text)).join("").length,
          Yt = gt.applicableSpan.start,
          Dt = kt.doc.lineAt(Nt),
          dt = Dt.from,
          xt = Math.min(Dt.to, Nt);
        let nt, Ut;
        return Lt < dt ? (nt = dt, Ut = xt) : (nt = Lt, Ut = Yt), [{
          pos: nt,
          end: Ut,
          above: !1,
          create: RB(qB(gt.items[0], gt.argumentIndex))
        }]
      }
    }

    function tk(tt, rt) {
      return (Bt, kt, St) => {
        const Nt = tt.languageService.getQuickInfoAtPosition(rt, kt);
        if (!Nt) return [];
        const gt = Nt.textSpan.start,
          Lt = Nt.textSpan.start + Nt.textSpan.length;
        if (kt < gt || kt >= Lt) return [];
        if (Nt.kind === it().ScriptElementKind.memberFunctionElement || Nt.kind === it().ScriptElementKind.variableElement && "declare" === Nt.kindModifiers) {
          const tt = Nt.displayParts.findIndex((tt => "space" === tt.kind)); - 1 !== tt && (Nt.displayParts = Nt.displayParts.slice(tt));
          const rt = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Bt = Nt.displayParts.findIndex((tt => "punctuation" === tt.kind && "(" === tt.text)); - 1 !== Bt && (rt.prefixDisplayParts = Nt.displayParts.slice(0, Bt + 1), Nt.displayParts = Nt.displayParts.slice(Bt + 1));
          const kt = Nt.displayParts.findLastIndex((tt => "punctuation" === tt.kind && ")" === tt.text)); - 1 !== kt && (rt.suffixDisplayParts = Nt.displayParts.slice(kt), Nt.displayParts = Nt.displayParts.slice(0, kt));
          let St = 0,
            Yt = [];
          for (const gt of Nt.displayParts)
            if (uB.has(gt.text) ? St++ : JB.has(gt.text) && St--, "lineBreak" !== gt.kind) {
              if ("space" === gt.kind) {
                if (0 === Yt.length) continue;
                Yt.push({
                  kind: "space",
                  text: " "
                })
              } else Yt.push(gt);
              0 === St && "," === gt.text && (rt.parameters.push({
                displayParts: Yt
              }), Yt = [])
            } return Yt.length > 0 && rt.parameters.push({
            displayParts: Yt
          }), rt.documentation = Nt.documentation, [{
            pos: gt,
            end: Lt,
            above: !0,
            create: RB(qB(rt))
          }]
        }
        const Yt = [];
        for (const tt of Nt.displayParts) Yt.push({
          str: tt.text,
          style: {
            color: AB.text
          }
        });
        if (Nt.documentation) {
          Yt.push("\n\n");
          for (const tt of Nt.documentation) Yt.push({
            str: tt.text,
            style: {
              color: AB.docs
            }
          })
        }
        return [{
          pos: gt,
          end: Lt,
          above: !0,
          create: RB(Yt)
        }]
      }
    }
    const rk = {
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
      semicolons: it().SemicolonPreference.Insert
    };
    const Bk = Nt.i.define(),
      kk = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Sk(tt) {
      let {
        isLobbyCode: rt,
        code: Bt,
        onChange: Lt,
        canEditCode: nt,
        setTemporaryMessage: Mt,
        onEscape: Ot,
        showTooltips: et,
        lightMode: Ht,
        collabState: It,
        onRemoteDocChange: Gt,
        files: Rt,
        activePath: Et,
        pluginName: rr,
        pluginFile: Br,
        pluginSource: kr,
        setActiveDocReplacer: Nr,
        showAiHints: Lr,
        canAiChangeCode: Yr = nt,
        consoleStore: dr
      } = tt;
      const [xr, nr] = (0, gt.useState)(null), Ur = null === It || void 0 === It ? void 0 : It.version, Mr = null === It || void 0 === It ? void 0 : It.clientID, ir = (0, gt.useRef)({
        isLobbyCode: rt,
        files: Rt,
        code: Bt,
        activePath: Et
      }), Wr = (0, gt.useRef)(Gt);
      Wr.current = Gt;
      const fr = (0, gt.useRef)(null),
        Kr = (0, gt.useRef)(It);
      Kr.current = It;
      const Qr = (0, gt.useRef)(null),
        wr = (0, gt.useRef)(null),
        hr = (0, gt.useRef)(null),
        Or = (0, gt.useRef)(Ot);
      Or.current = Ot;
      const jr = (0, gt.useRef)(Bt);
      jr.current = Bt;
      const Pr = (0, gt.useRef)(kr);
      Pr.current = kr;
      const [cr] = (0, FB.u)(FB.o), [br] = (0, FB.u)(FB.r), [yr] = (0, FB.u)(FB.s), ar = function(tt, rt, Bt, kt) {
        return Bt ? `/plugin-preview/${Bt}/${null!==kt&&void 0!==kt?kt:"index.ts"}` : tt ? vB(null !== rt && void 0 !== rt ? rt : Xt.f) : HB
      }(rt, Et, rr, Br);
      (0, gt.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: tt,
            files: rt,
            code: Bt,
            activePath: kt
          } = ir.current, St = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: it().ModuleKind.ESNext,
            moduleResolution: it().ModuleResolutionKind.Bundler,
            target: it().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Zt.g).map((tt => [tt.specifier, [tt.typesVfsPath]])))
            }
          }, Nt = new Map, gt = [];
          if (tt) {
            const tt = null !== rt && void 0 !== rt ? rt : {
              [Xt.f]: Bt || "\n"
            };
            for (const [rt, Bt] of Object.entries(tt)) {
              const tt = vB(rt);
              Nt.set(tt, Bt || "\n"), gt.push(tt)
            }
            const St = vB(null !== kt && void 0 !== kt ? kt : Xt.f);
            Nt.has(St) ? Nt.set(St, Bt || "\n") : (Nt.set(St, Bt || "\n"), gt.push(St)), Nt.set("/node_modules/@bloxd/index.d.ts", dt.default), gt.push("/node_modules/@bloxd/index.d.ts");
            for (const rt of Object.values(Zt.g)) {
              Nt.set(rt.typesVfsPath, rt.types), gt.push(rt.typesVfsPath);
              for (const [tt, Bt] of Object.entries(rt.files)) {
                const kt = `/plugin-preview/${rt.name}/${tt}`;
                Nt.set(kt, Bt || "\n"), gt.push(kt)
              }
            }
          } else Nt.set(HB, Bt || "\n"), gt.push(HB);
          Nt.set("/globals.d.ts", tt ? Dt.b : Yt.e), Nt.set("/lib.d.ts", xt.e), gt.push("/globals.d.ts", "/lib.d.ts");
          const Lt = Ut.b(Nt),
            nt = Ut.c(Lt, gt, it(), St);
          nr({
            Rx: nt,
            fsMap: Nt
          })
        }()
      }), []), (0, gt.useEffect)((() => {
        var tt, kt;
        if (!xr || !rt) return;
        const {
          Rx: St,
          fsMap: Nt
        } = xr;
        if (function(tt, rt, Bt) {
            const kt = new Set;
            for (const [St, Nt] of Object.entries(Bt)) {
              const Bt = vB(St);
              kt.add(Bt);
              const gt = Nt || "\n";
              rt.get(Bt) !== gt && (rt.set(Bt, gt), pB(tt, Bt, gt))
            }
            for (const St of [...rt.keys()]) "/globals.d.ts" === St || "/lib.d.ts" === St || St.startsWith("/node_modules/") || St.startsWith("/plugin-preview/") || kt.has(St) || (rt.delete(St), tt.getSourceFile(St) && tt.deleteFile(St))
          }(St, Nt, null !== Rt && void 0 !== Rt ? Rt : {
            [Xt.f]: Bt || "\n"
          }), rr) return void pB(St, ar, kr || "\n");
        const gt = null !== (tt = null === (kt = fr.current) || void 0 === kt ? void 0 : kt.state.doc.toString()) && void 0 !== tt ? tt : Bt;
        pB(St, ar, gt || "\n")
      }), [Rt, Et, xr, rr, kr, ar, Bt, rt]), (0, gt.useEffect)((() => {
        if (!xr) return;
        const {
          Rx: tt
        } = xr;
        pB(tt, ar, (rr ? kr : Bt) || "\n")
      }), [Bt, rr, kr, ar, xr]), (0, gt.useEffect)((() => () => {
        wr.current && (wr.current(), wr.current = null)
      }), []), (0, gt.useEffect)((() => (Nr(((tt, rt) => {
        if (rr) return !1;
        const Bt = fr.current,
          kt = Kr.current,
          St = kt ? (0, Qt.z)(kt.docKey) : null;
        if (!Bt || !kt || Qr.current !== kt.clientID || tt !== St) return !1;
        const Nt = Bt.state.doc.toString();
        return Nt !== rt && Bt.dispatch({
          changes: {
            from: 0,
            to: Nt.length,
            insert: rt
          }
        }), !0
      })), () => {
        fr.current = null, Qr.current = null, Nr(null)
      })), [Nr, rr]);
      const sr = rt ? rr ? null : null !== Et && void 0 !== Et ? Et : Xt.f : Rr.d,
        Cr = gr(fr, sr);
      Dr(fr, Mt), (0, ht.e)("FormatCode", (() => {
        if (!xr || !fr.current || rr) return;
        const {
          Rx: tt,
          fsMap: Bt
        } = xr, kt = tt.getSourceFile(ar).getFullText();
        let St = 0;
        if (rt && Rt)
          for (const [rt, Lt] of Object.entries(Rt)) rt !== (null !== Et && void 0 !== Et ? Et : Xt.f) && (St += Lt.length);
        const Nt = function(tt, rt, Bt, kt, St) {
          const Nt = tt.languageService.getFormattingEditsForDocument(kt, rk);
          if (!Nt.length) return jt.b.error("Code is already formatted.");
          Nt.sort(((tt, rt) => rt.span.start - tt.span.start));
          let gt = tt.getSourceFile(kt).getFullText();
          for (const Lt of Nt) gt = gt.slice(0, Lt.span.start) + Lt.Yd + gt.slice(Lt.span.start + Lt.span.length);
          return gt !== (Bt ? (0, wt.j)(gt, St) : (0, wt.h)(gt)) ? jt.b.error("Formatting the code will go beyond the character limit.") : jt.b.value(gt)
        }(tt, 0, rt, ar, St);
        if (Nt.isError()) return void Mt({
          message: Nt.asError().message,
          type: "warning"
        });
        const gt = Nt.getValue();
        gt && (fr.current.dispatch({
          changes: {
            from: 0,
            to: kt.length,
            insert: gt
          },
          selection: {
            anchor: gt.length
          }
        }), pB(tt, ar, gt), Lt(gt))
      }));
      const Vr = (0, gt.useMemo)((() => {
        if (!xr) return [];
        const {
          Rx: tt,
          fsMap: Bt
        } = xr;
        ! function(tt, rt, Bt, kt) {
          if (tt.getSourceFile(Bt)) return;
          const St = kt || "\n";
          rt.set(Bt, St), tt.createFile(Bt, St)
        }(tt, Bt, ar, (rr ? Pr.current : jr.current) || "\n");
        const gt = rt && IB(rr ? null !== Br && void 0 !== Br ? Br : "index.ts" : Et),
          Lt = [(0, St.b)({
            jsx: !1,
            typescript: gt
          }), Nt.f.highest(Nt.d.domEventHandlers({
            keydown: tt => (tt.stopPropagation(), !1)
          })), Nt.f.lowest(Nt.d.domEventHandlers({
            keydown: tt => "Escape" === tt.key && (Or.current(), !0)
          })), (0, kt.c)({
            override: [sB(tt, ar)],
            addToOptions: [CB]
          }), bt.o.fromClass(class {
            constructor(tt) {
              this.view = tt, this.timeout = null, this.scheduleParse()
            }
            update(tt) {
              (tt.docChanged || tt.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const tt = this.view.viewport.to;
                (0, ut.mb)(this.view.state, tt) || (0, ut.K)(this.view, tt, Jt) || this.scheduleParse()
              }), At))
            }
          }), ...tr, ...Sr, Nt.d.lineWrapping, Nt.l.define({
            create: EB(tt, et, ar),
            update(rt, Bt) {
              const kt = Bt.effects.some((tt => tt.is(Bk)));
              return Bt.docChanged || Bt.selection || kt ? (pB(tt, ar, Bt.state.doc.toString()), EB(tt, et, ar)(Bt.state)) : rt
            },
            provide: tt => Nt.t.computeN([tt], (rt => rt.field(tt)))
          }), (0, Nt.q)(tk(tt, ar)), (0, ft.i)(GB(rt, tt, ar)), Nt.n.fromClass(class {
            constructor(tt) {
              this.view = tt, this.searchPanel = null
            }
            update(tt) {
              const rt = tt.view.dom.querySelector(".cm-search");
              if (rt !== this.searchPanel) {
                if (this.searchPanel = rt, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (tt => {
                  "Escape" === tt.key && (0, Wt.c)(this.view), tt.stopPropagation()
                }))
              }
            }
          })];
        var Yt;
        rt && !rr && yr && Lt.push((Yt = {
          source: st.f,
          now: Date.now,
          translate: Zr,
          plainWords: Xr
        }, [mr.init((() => Fr(Yt))), pr(Yt), Tr(Yt)])), Lr && !rr && Lt.push(kB(rt ? null !== Et && void 0 !== Et ? Et : Xt.f : Rr.d, Yr)), dr && !rr && Lt.push(yB(rt ? null !== Et && void 0 !== Et ? Et : Xt.f : Rr.d, {
          errors: cr,
          logs: br
        }, dr));
        const Dt = Kr.current;
        if (Dt && !rr) {
          Lt.push(... function(tt, rt, Bt, kt, St) {
            let Nt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const gt = (0, Qt.z)(Bt),
              Lt = bt.o.fromClass(class {
                constructor(tt) {
                  this.view = tt, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = Ft.g.subscribe("codeCollab", (tt => {
                    tt.docKey === gt && tt.type === Qt.g.Updates && (tt.updates ? this.applyUpdates(tt.updates) : this.pull())
                  })), this.runToken = Ft.g.subscribe("codeCollabRun", (tt => {
                    tt.docKey === gt && (this.queuedRuns.push({
                      runId: tt.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, Pt.k)(this.view.state).length > 0) return;
                  const tt = Date.now() - st.b / 2;
                  for (const {
                      runId: rt,
                      queuedAt: Bt
                    }
                    of this.queuedRuns) Bt >= tt && mt.gameBridge.send("sendCodeCollab", {
                    VB: Qt.c.Run,
                    TB: gt,
                    uB: rt
                  });
                  this.queuedRuns = []
                }
                applyUpdates(tt) {
                  const rt = JSON.parse(tt).map((tt => ({
                    clientID: tt.clientID,
                    changes: ct.ChangeSet.fromJSON(tt.changes)
                  })));
                  rt.length > 0 && (this.view.dispatch((0, Pt.j)(this.view.state, rt)), St && St(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(tt) {
                  Nt && (tt.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const tt = (0, Pt.k)(this.view.state);
                  if (this.pushing || !tt.length) return;
                  const rt = Date.now() - this.lastPushTime;
                  if (rt < Tt) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Tt - rt)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Ct);
                  const Bt = (0, Pt.h)(this.view.state),
                    St = tt.map((tt => ({
                      clientID: tt.clientID,
                      changes: tt.changes.toJSON()
                    }))),
                    Nt = JSON.stringify(St);
                  Nt.length <= Qt.h ? mt.gameBridge.send("sendCodeCollab", {
                    VB: Qt.c.Push,
                    TB: gt,
                    uB: Bt,
                    qB: Nt
                  }) : (0, pt.postJsonWithMetricsCookiesAndJsonResponse)(`${kt.gsUrl}/code/collab-push`, yt.i["collab-push"].toBuffer({
                    gameNameWithVariation: kt.gameNameWithVariation,
                    lobbyName: kt.lobbyName,
                    docKey: gt,
                    version: Bt,
                    updates: Nt
                  }), {
                    retries: 0
                  }).catch((tt => {
                    console.error("[CodeCollab] HTTP push failed", tt)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const tt = (0, Pt.h)(this.view.state);
                  (0, pt.postJsonWithMetricsCookiesAndJsonResponse)(`${kt.gsUrl}/code/collab-pull`, yt.i["collab-pull"].toBuffer({
                    gameNameWithVariation: kt.gameNameWithVariation,
                    lobbyName: kt.lobbyName,
                    docKey: gt,
                    fromVersion: tt
                  }), {
                    retries: 1
                  }).then((tt => {
                    this.destroyed || (tt.fullDoc ? Ft.g.Fx("codeCollabRejoin", {
                      docKey: gt,
                      doc: tt.fullDoc,
                      version: tt.version
                    }) : this.applyUpdates(tt.updates))
                  })).catch((tt => {
                    console.error("[CodeCollab] Pull failed", tt)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const tt = Date.now();
                  if (tt - this.lastCursorSent < Vt) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Vt)));
                  this.lastCursorSent = tt;
                  const rt = this.view.state.selection.main;
                  mt.gameBridge.send("sendCodeCollab", {
                    VB: Qt.c.Cursor,
                    TB: gt,
                    eB: rt.anchor,
                    HB: rt.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Ft.g.unsubscribe(this.subToken), Ft.g.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Pt.e)({
              startVersion: tt,
              clientID: rt
            }), Lt]
          }(Ur, Mr, Dt.docKey, Dt.httpConfig, (tt => {
            var rt;
            null === (rt = Wr.current) || void 0 === rt || rt.call(Wr, tt)
          }), nt));
          const tt = function(tt, rt) {
            const Bt = (0, Qt.z)(tt);
            return {
              extensions: [vt],
              connect(tt) {
                if (rt) {
                  const Bt = rt.map((tt => zt.of({
                    playerId: tt.playerId,
                    playerName: tt.playerName,
                    colour: tt.colour,
                    anchor: tt.anchor,
                    head: tt.head,
                    lastMoved: Date.now()
                  })));
                  Bt.length > 0 && tt.dispatch({
                    effects: Bt
                  })
                }
                const kt = Ft.g.subscribe("codeCollab", (rt => {
                    if (rt.docKey === Bt)
                      if (rt.type === Qt.g.RemoteCursor) tt.dispatch({
                        effects: zt.of({
                          playerId: rt.playerId,
                          playerName: rt.playerName,
                          colour: rt.colour,
                          anchor: rt.anchor,
                          head: rt.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (rt.type === Qt.g.Presence) {
                      const Bt = JSON.parse(rt.peers),
                        kt = new Set(Bt.map((tt => tt.playerId))),
                        St = tt.state.field(vt),
                        Nt = [];
                      for (const [tt] of St.cursors) kt.has(tt) || Nt.push(lt.of(tt));
                      Nt.length > 0 && tt.dispatch({
                        effects: Nt
                      })
                    }
                  })),
                  St = setInterval((() => {
                    tt.dom.isConnected ? tt.dispatch({
                      effects: ot.of(Date.now())
                    }) : clearInterval(St)
                  }), qt);
                return () => {
                  Ft.g.unsubscribe(kt), clearInterval(St)
                }
              }
            }
          }(Dt.docKey, Dt.existingCursors);
          Lt.push(...tt.extensions), hr.current = tt.connect
        } else hr.current = null;
        return Lt
      }), [rt, xr, et, Ur, Mr, ar, Et, rr, Br, nt, Lr, Yr, cr, br, yr, dr]);
      if (!xr || !It && !rr) return (0, TB.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, TB.jsx)(Kt.c, {})
      });
      const ur = rr ? `plugin-${rr}-${null!==Br&&void 0!==Br?Br:"index.ts"}` : It ? `collab-${It.clientID}` : `local-${rt}`;
      return (0, TB.jsx)(Nt.p, {
        value: rr ? null !== kr && void 0 !== kr ? kr : "" : Bt,
        onChange: Lt,
        extensions: Vr,
        className: "CodeEditorContent",
        theme: Ht ? Gr : "dark",
        editable: nt && !rr,
        basicSetup: kk,
        onCreateEditor: tt => {
          var rt;
          fr.current = tt, Qr.current = null !== (rt = null === It || void 0 === It ? void 0 : It.clientID) && void 0 !== rt ? rt : null, Cr(tt), wr.current && wr.current(), hr.current && (wr.current = hr.current(tt))
        }
      }, ur)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);