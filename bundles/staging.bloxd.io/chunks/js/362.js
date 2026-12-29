export const id = 362;
export const ids = [362];
export const modules = {
  55235: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => xx
    });
    var xh = Bh(55242),
      Vh = Bh(55287),
      kh = Bh(55290),
      Oh = Bh(52),
      vh = Bh(66),
      Zh = Bh(55300),
      Rh = Bh(55304),
      nh = Bh(8351),
      oh = Bh(55311),
      Wh = Bh(2601),
      Th = Bh(55318),
      Hh = Bh(55328),
      th = Bh.n(Hh),
      fh = Bh(55293),
      Xh = Bh(55297),
      Kh = Bh(1937),
      mh = Bh(42974),
      wh = Bh(747),
      lh = Bh(4860),
      Ch = Bh(42156),
      ih = Bh(1910),
      Yh = Bh(419),
      Qh = Bh(1508),
      Lh = Bh(55383),
      ph = Bh(55245),
      dh = Bh(55253),
      Ih = Bh(2639),
      Jh = Bh(4104),
      Sh = Bh(23),
      ah = Bh(1391),
      Nh = Bh(43060);
    const gh = 1e4,
      Fh = 250,
      sh = 250;
    var qh = Bh(55272);
    const zh = 50,
      ch = 100;
    const Dh = 2e3,
      jh = ph.z.define(),
      eh = ph.z.define(),
      Gh = ph.z.define();
    class yh extends dh.t {
      constructor(hh, bh, Bh) {
        super(), this.colour = hh, this.playerName = bh, this.showName = Bh
      }
      toDOM() {
        const hh = document.createElement("span");
        hh.className = "cm-remote-cursor-wrapper", hh.style.borderLeftColor = this.colour;
        const bh = document.createElement("span");
        if (bh.className = "cm-remote-cursor", bh.style.borderLeftColor = this.colour, hh.appendChild(bh), this.showName) {
          const bh = document.createElement("span");
          bh.className = "cm-remote-cursor-name", bh.style.backgroundColor = this.colour, bh.textContent = this.playerName, hh.appendChild(bh)
        }
        return hh
      }
      eq(hh) {
        return this.colour === hh.colour && this.playerName === hh.playerName && this.showName === hh.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ph(hh, bh) {
      const Bh = [],
        xh = [];
      for (const [, Oh] of hh) {
        const hh = bh - Oh.lastMoved < Dh;
        if (Bh.push({
            pos: Oh.head,
            decoration: dh.e.widget({
              widget: new yh(Oh.colour, Oh.playerName, hh),
              side: 1
            })
          }), Oh.anchor !== Oh.head) {
          const hh = Math.min(Oh.anchor, Oh.head),
            bh = Math.max(Oh.anchor, Oh.head);
          xh.push({
            from: hh,
            to: bh,
            decoration: dh.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Oh.colour}33`
              }
            })
          })
        }
      }
      const Vh = new ph.s,
        kh = [];
      for (const Oh of Bh) kh.push({
        bias: 1,
        deco: Oh.decoration,
        from: Oh.pos,
        to: Oh.pos
      });
      for (const Oh of xh) kh.push({
        bias: 0,
        deco: Oh.decoration,
        from: Oh.from,
        to: Oh.to
      });
      kh.sort(((hh, bh) => hh.from - bh.from || hh.deco.startSide - bh.deco.startSide || hh.bias - bh.bias));
      for (const Oh of kh) Vh.add(Oh.from, Oh.to, Oh.deco);
      return Vh.finish()
    }
    const rh = ph.B.define({
      create: () => ({
        cursors: new Map,
        Cb: dh.e.none
      }),
      update(hh, bh) {
        let Bh = hh.cursors,
          xh = !1;
        if (bh.docChanged) {
          const hh = new Map;
          for (const [xh, Vh] of Bh) hh.set(xh, {
            ...Vh,
            anchor: bh.changes.mapPos(Vh.anchor, 1),
            head: bh.changes.mapPos(Vh.head, 1)
          });
          Bh = hh, xh = !0
        }
        for (const Vh of bh.effects)
          if (Vh.is(jh)) {
            if (!Number.isInteger(Vh.value.anchor) || !Number.isInteger(Vh.value.head)) {
              console.warn(`Code Editor: ignored player ${Vh.value.playerId}'s cursor at ${Vh.value.anchor}-${Vh.value.head}`);
              continue
            }
            const kh = bh.state.doc.length,
              Oh = {
                ...Vh.value,
                anchor: Math.min(Vh.value.anchor, kh),
                head: Math.min(Vh.value.head, kh)
              };
            Bh === hh.cursors && (Bh = new Map(Bh)), Bh.set(Oh.playerId, Oh), xh = !0
          } else Vh.is(eh) ? Bh.has(Vh.value) && (Bh === hh.cursors && (Bh = new Map(Bh)), Bh.delete(Vh.value), xh = !0) : Vh.is(Gh) && (xh = !0);
        return xh ? {
          cursors: Bh,
          Cb: Ph(Bh, Date.now())
        } : hh
      },
      provide: hh => dh.j.Cb.from(hh, (hh => hh.Cb))
    });
    const Uh = ph.z.define(),
      Ah = dh.e.mark({
        class: "CodeInsertFlash"
      }),
      Mh = ph.B.define({
        create: () => dh.e.none,
        update(hh, bh) {
          let Bh = hh.map(bh.changes);
          for (const xh of bh.effects) xh.is(Uh) && (Bh = xh.value ? dh.e.set(Ah.range(xh.value.from, xh.value.to)) : dh.e.none);
          return Bh
        },
        provide: hh => dh.j.Cb.from(hh)
      }),
      Eh = ph.B.define({
        create: () => !1,
        update: (hh, bh) => hh || void 0 !== bh.annotation(ph.F.userEvent) && !bh.annotation(ph.F.remote)
      }),
      uh = [Mh, Eh];

    function hb(hh) {
      return hh.field(Eh)
    }
    const bb = ph.z.define(),
      Bb = ["CodeLineFlash", "CodeLineFlashAgain"].map((hh => dh.e.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${hh} 1500ms ease-out`
        }
      }))),
      xb = [ph.B.define({
        create: () => dh.e.none,
        update(hh, bh) {
          let Bh = hh.map(bh.changes);
          for (const xh of bh.effects)
            if (xh.is(bb)) {
              const hh = Bb[Bh.iter().value === Bb[0] ? 1 : 0];
              Bh = null === xh.value ? dh.e.none : dh.e.set(hh.range(xh.value))
            } return Bh
        },
        provide: hh => dh.j.Cb.from(hh)
      }), dh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.timer = void 0
        }
        update(hh) {
          hh.transactions.some((hh => hh.effects.some((hh => hh.is(bb) && null !== hh.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: bb.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      Vb = 3e4;

    function kb(hh, bh) {
      const Bh = (0, Oh.useRef)(null);
      (0, Oh.useEffect)((() => {
        var hh;
        (null === (hh = Bh.current) || void 0 === hh ? void 0 : hh.path) !== bh && (Bh.current = null)
      }), [bh]);
      const xh = hh => {
        var xh;
        const Vh = Bh.current;
        if (null === hh || void 0 === hh || !hh.dom.isConnected || !Vh || Vh.path !== bh) return;
        Bh.current = null;
        const {
          ZW: Oh
        } = Vh;
        if (Oh && null !== Oh.text && performance.now() - Oh.at < Vb) {
          const bh = function(hh, bh) {
            if (hh === bh) return null;
            const Bh = Math.min(hh.length, bh.length);
            let xh = 0;
            for (; xh < Bh && hh[xh] === bh[xh];) xh++;
            let Vh = 0;
            for (; Vh < Bh - xh && hh[hh.length - 1 - Vh] === bh[bh.length - 1 - Vh];) Vh++;
            return {
              from: xh,
              to: hh.length - Vh,
              insert: bh.slice(xh, bh.length - Vh)
            }
          }(hh.state.doc.toString(), Oh.text);
          null !== bh && hh.dispatch({
            changes: bh,
            userEvent: Oh.placed ? "input" : void 0
          })
        }
        const {
          doc: vh
        } = hh.state, Zh = vh.line(Math.min(Math.max(Vh.line, 1), vh.lines)), Rh = Zh.from + Math.min(null !== (xh = Vh.column) && void 0 !== xh ? xh : 0, Zh.length), nh = [kh.d.scrollIntoView(Rh, {
          y: "center"
        }), ...Oh ? [] : [bb.of(Zh.from)]];
        hh.dispatch({
          selection: {
            anchor: Rh
          },
          effects: nh,
          userEvent: null !== Oh && void 0 !== Oh && Oh.placed ? "select" : void 0
        }), !1 !== (null === Oh || void 0 === Oh ? void 0 : Oh.focused) && hh.focus()
      };
      return (0, ih.h)("CodeEditorGoToLine", (bh => {
        Bh.current = bh, xh(hh.current)
      })), (0, ih.h)("CodeEditorKeepEdits", (() => {
        const xh = hh.current;
        if (null === xh || !xh.dom.isConnected || null === bh) return;
        const {
          doc: Vh,
          selection: kh
        } = xh.state, {
          head: Oh
        } = kh.main, vh = Vh.lineAt(Oh), Zh = {
          text: (0, Lh.k)(xh.state).length > 0 ? Vh.toString() : null,
          at: performance.now(),
          focused: xh.hasFocus,
          placed: hb(xh.state)
        };
        Bh.current = {
          path: bh,
          line: vh.number,
          column: Oh - vh.from,
          ZW: Zh
        }
      })), hh => {
        var Vh;
        const kh = Bh.current;
        !1 === (null === kh || void 0 === kh || null === (Vh = kh.ZW) || void 0 === Vh ? void 0 : Vh.focused) && kh.path === bh || hh.focus(), xh(hh)
      }
    }
    var Ob = Bh(5993),
      vb = Bh(1467);

    function Zb(hh, bh) {
      const {
        t: Bh
      } = (0, vb.D)();
      (0, ih.h)("CodeEditorInsertText", (xh => {
        let {
          text: Vh,
          focus: kh
        } = xh;
        const Oh = hh.current,
          vh = null !== Oh && void 0 !== Oh && Oh.dom.isConnected ? function(hh, bh) {
            if (!hb(hh)) return null;
            const {
              from: Bh,
              to: xh
            } = hh.selection.main, Vh = Bh + bh.length;
            return {
              changes: {
                from: Bh,
                to: xh,
                insert: bh
              },
              selection: {
                anchor: Vh
              },
              effects: [dh.j.scrollIntoView(Vh, {
                y: "center"
              }), Uh.of({
                from: Bh,
                to: Vh
              })],
              userEvent: "input"
            }
          }(Oh.state, Vh) : null;
        null !== Oh && null !== vh ? (Oh.dispatch(vh), kh && Oh.focus(), setTimeout((() => {
          Oh.dom.isConnected && Oh.dispatch({
            effects: Uh.of(null)
          })
        }), 1500)) : (0, Ob.j)(Vh).then((() => {
          bh({
            message: Bh("codeEditorWorld:pickCopied", {
              coords: Vh
            }),
            type: "success"
          })
        }), (hh => {
          console.error("Pick could not copy the coordinates", hh), bh({
            message: Bh("codeEditorWorld:pickPlaceCursor", {
              coords: Vh
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Rb = Bh(43051);

    function nb(hh, bh) {
      var Bh;
      if ("ExportDeclaration" === hh.name) {
        var xh;
        const Bh = null !== (xh = hh.getChild("FunctionDeclaration")) && void 0 !== xh ? xh : hh.getChild("VariableDeclaration");
        return Bh ? nb(Bh, bh) : []
      }
      if ("FunctionDeclaration" === hh.name || "VariableDeclaration" === hh.name) return hh.getChildren("VariableDefinition");
      const Vh = "ExpressionStatement" === hh.name ? null === (Bh = hh.getChild("AssignmentExpression")) || void 0 === Bh ? void 0 : Bh.firstChild : null;
      return "VariableName" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) ? [Vh] : "MemberExpression" === (null === Vh || void 0 === Vh ? void 0 : Vh.name) && "globalThis." === bh(Vh.from, Vh.from + 11) && Vh.lastChild ? [Vh.lastChild] : []
    }
    var ob = Bh(42957);
    const Wb = 3e3;

    function Tb(hh) {
      return hh >= 10 ? 5 * Math.round(hh / 5) : Math.max(1, Math.round(hh))
    }

    function Hb(hh) {
      return hh < 10 ? Math.round(10 * hh) / 10 : hh < 1e3 ? Math.round(hh) : 100 * Math.round(hh / 100)
    }

    function tb(hh) {
      const bh = Math.floor(hh / 1e3);
      return bh < 60 ? {
        unit: "s",
        count: bh
      } : {
        unit: "min",
        count: Math.floor(bh / 60)
      }
    }
    var fb = Bh(10099),
      Xb = Bh(1514);

    function Kb(hh, bh) {
      return (0, vb.w)(Xb.f.get().getCurrentLanguageCode(), hh, bh)
    }

    function mb() {
      return Xb.f.get().getCurrentLanguageCode() === Xb.b.ENGLISH ? fb.s : new Map
    }

    function wb(hh, bh) {
      let {
        agoMs: Bh
      } = hh;
      if (null === Bh || Bh < 1e3) return bh("codeEditorWhatRan:justNow");
      const {
        unit: xh,
        count: Vh
      } = tb(Bh);
      return bh("s" === xh ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(Vh)
      })
    }

    function lb(hh, bh) {
      let {
        errors: Bh
      } = hh;
      return 1 === Bh ? bh("codeEditorConsole:activityErrorsOne") : bh("codeEditorConsole:activityErrors", {
        count: String(Bh)
      })
    }

    function Cb(hh, bh) {
      let {
        ms: Bh
      } = hh;
      const xh = Hb(Bh);
      return xh < 1e3 ? bh("codeEditorWhatRan:msTotal", {
        ms: String(xh)
      }) : bh("codeEditorWhatRan:secondsTotal", {
        seconds: (xh / 1e3).toFixed(1)
      })
    }

    function ib(hh, bh) {
      let Bh;
      return "waiting" === hh.state ? bh("codeEditorWhatRan:notYet") : (Bh = "running" === hh.state ? bh("codeEditorWhatRan:running", {
        count: String(Tb(hh.perSecond))
      }) : 1 === hh.runs ? bh("codeEditorWhatRan:ranOnce", {
        ago: wb(hh, bh)
      }) : bh("codeEditorWhatRan:ranTimes", {
        count: String(hh.runs),
        ago: wb(hh, bh)
      }), Bh = bh("codeEditorWhatRan:withTotal", {
        label: Bh,
        total: Cb(hh, bh)
      }), hh.errors > 0 ? bh("codeEditorWhatRan:withErrors", {
        label: Bh,
        errors: lb(hh, bh)
      }) : Bh)
    }

    function Yb(hh, bh, Bh) {
      const xh = Bh.get(hh);
      return void 0 === xh ? bh("codeEditorWhatRan:waitsForUnknown") : bh("codeEditorWhatRan:waitsFor", {
        when: xh
      })
    }
    const Qb = 1e3,
      Lb = 3e3,
      pb = ph.z.define(),
      db = ph.B.define({
        create: () => null,
        update(hh, bh) {
          for (const Bh of bh.effects) Bh.is(pb) && (hh = Bh.value);
          return hh
        }
      });

    function Ib(hh) {
      var bh;
      return JSON.stringify(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.map((hh => {
        let {
          callback: bh,
          state: Bh,
          runs: xh,
          errors: Vh,
          ms: kh,
          fresh: Oh,
          perSecond: vh,
          agoMs: Zh
        } = hh;
        return [bh, Bh, xh, Vh, Hb(kh), Oh, Tb(vh), null === Zh ? null : tb(Zh)]
      }))) && void 0 !== bh ? bh : null)
    }

    function Jb(hh) {
      var bh;
      let {
        source: Bh,
        now: xh
      } = hh;
      const {
        activity: Vh,
        runs: kh
      } = Bh.getState();
      return null === Vh || "notStarted" === (null === (bh = (0, Rb.k)(kh)) || void 0 === bh ? void 0 : bh.verdict) ? null : function(hh, bh) {
        const Bh = Math.max(1, hh.windowMs / 1e3);
        return hh.callbacks.filter((hh => {
          let {
            callback: bh
          } = hh;
          return bh !== ob.h
        })).map((hh => {
          let {
            callback: xh,
            runs: Vh,
            recentRuns: kh,
            errors: Oh,
            ms: vh,
            lastRanAt: Zh
          } = hh;
          const Rh = null === Zh ? null : Math.max(0, bh - Zh),
            nh = kh / Bh;
          let oh = "waiting";
          return null !== Rh && (oh = nh > 1 ? "running" : "ran"), {
            callback: xh,
            state: oh,
            runs: Vh,
            errors: Oh,
            ms: vh,
            fresh: null !== Rh && Rh <= Wb,
            perSecond: nh,
            agoMs: Rh
          }
        }))
      }(Vh, xh())
    }

    function Sb(hh) {
      return dh.r.fromClass(class {
        constructor(bh) {
          this.view = bh, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Ib(bh.state.field(db)), this.unsubscribe = hh.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), Qb)
        }
        refresh() {
          let bh = Jb(hh);
          const Bh = this.view.state.field(db);
          null === bh && null !== Bh ? (this.clearedAt ??= hh.now(), hh.now() - this.clearedAt < Lb && (bh = Bh)) : this.clearedAt = null;
          const xh = Ib(bh);
          xh !== this.shown && (this.shown = xh, this.view.dispatch({
            effects: pb.of(bh)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class ab extends dh.t {
      constructor(hh, bh) {
        super(), this.text = hh, this.className = bh
      }
      eq(hh) {
        return hh.text === this.text && hh.className === this.className
      }
      toDOM() {
        const hh = document.createElement("span");
        return hh.className = this.className, hh.textContent = this.text, hh
      }
    }
    class Nb extends dh.t {
      constructor(hh, bh) {
        super(), this.title = hh, this.text = bh
      }
      eq(hh) {
        return hh.title === this.title && hh.text === this.text
      }
      toDOM() {
        const hh = document.createElement("div");
        hh.className = "WhatRanWaitingBox";
        const bh = document.createElement("strong");
        return bh.textContent = this.title, hh.append(bh, ` ${this.text}`), hh
      }
    }

    function gb(hh) {
      let {
        state: bh,
        fresh: Bh,
        errors: xh
      } = hh;
      return `WhatRan-${bh}${Bh?" WhatRanFresh":""}${xh>0?" WhatRanErrors":""}`
    }

    function Fb(hh, bh) {
      let {
        translate: Bh,
        plainWords: xh
      } = bh;
      const Vh = hh.field(db);
      if (null === Vh) return dh.e.none;
      const kh = new Map(Vh.map((hh => [hh.callback, hh]))),
        Oh = (bh, Bh) => hh.sliceDoc(bh, Bh),
        vh = xh(),
        Zh = [];
      for (const {
          callback: Rh,
          from: nh,
          to: oh
        }
        of
        function(hh, bh, Bh) {
          const xh = new Map;
          for (let Vh = hh.topNode.firstChild; null !== Vh; Vh = Vh.nextSibling)
            for (const hh of nb(Vh, bh)) {
              const kh = bh(hh.from, hh.to);
              Bh.has(kh) && (xh.delete(kh), xh.set(kh, {
                callback: kh,
                from: Vh.from,
                to: Vh.to
              }))
            }
          return [...xh.values()]
        }((0, qh.qb)(hh), Oh, new Set(kh.keys()))) {
        const bh = kh.get(Rh),
          xh = gb(bh),
          Vh = dh.e.line({
            class: `WhatRanLine ${xh}`
          }),
          Oh = hh.doc.lineAt(nh),
          Wh = hh.doc.lineAt(oh);
        for (let Bh = Oh.number; Bh <= Wh.number; Bh++) Zh.push(Vh.range(hh.doc.line(Bh).from));
        const Th = new ab(ib(bh, Bh), `WhatRanLabel ${xh}`);
        if (Zh.push(dh.e.widget({
            widget: Th,
            side: 1
          }).range(Oh.to)), "waiting" === bh.state) {
          const hh = new Nb(Bh("codeEditorWhatRan:waitingTitle"), Yb(Rh, Bh, vh));
          Zh.push(dh.e.widget({
            widget: hh,
            block: !0,
            side: 2
          }).range(Oh.to))
        }
      }
      return dh.e.set(Zh, !0)
    }

    function sb(hh) {
      return ph.B.define({
        create: bh => Fb(bh, hh),
        update: (bh, Bh) => Bh.state.field(db) !== Bh.startState.field(db, !1) || Bh.docChanged || (0, qh.qb)(Bh.state) !== (0, qh.qb)(Bh.startState) ? Fb(Bh.state, hh) : bh,
        provide: hh => dh.j.Cb.from(hh)
      })
    }
    var qb = Bh(55284);
    const zb = "#e45649",
      cb = "#383a42",
      Db = "#696c77",
      jb = "#986801",
      eb = "#e5e5e6",
      Gb = "#fafafa",
      yb = "#eaeaeb",
      Pb = "#526fff",
      rb = dh.j.theme({
        "&": {
          color: cb,
          backgroundColor: Gb
        },
        ".cm-content": {
          caretColor: Pb
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Pb
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: cb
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
          backgroundColor: Gb,
          color: Db,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: eb
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: yb
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: yb,
          borderBottomColor: yb
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: eb,
            color: cb
          }
        }
      }, {
        dark: !1
      }),
      Ub = qh.e.define([{
        tag: qb.k.keyword,
        color: "#a626a4"
      }, {
        tag: [qb.k.name, qb.k.deleted, qb.k.character, qb.k.propertyName, qb.k.macroName],
        color: zb
      }, {
        tag: [qb.k.function(qb.k.variableName), qb.k.labelName],
        color: "#4078f2"
      }, {
        tag: [qb.k.color, qb.k.constant(qb.k.name), qb.k.standard(qb.k.name)],
        color: jb
      }, {
        tag: [qb.k.definition(qb.k.name), qb.k.separator],
        color: cb
      }, {
        tag: [qb.k.typeName, qb.k.className, qb.k.number, qb.k.changed, qb.k.annotation, qb.k.modifier, qb.k.self, qb.k.namespace],
        color: "#c18401"
      }, {
        tag: [qb.k.operator, qb.k.operatorKeyword, qb.k.url, qb.k.escape, qb.k.regexp, qb.k.link, qb.k.special(qb.k.string)],
        color: "#0184bc"
      }, {
        tag: [qb.k.meta, qb.k.comment],
        color: Db
      }, {
        tag: qb.k.strong,
        fontWeight: "bold"
      }, {
        tag: qb.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: qb.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: qb.k.link,
        color: Db,
        textDecoration: "underline"
      }, {
        tag: qb.k.heading,
        fontWeight: "bold",
        color: zb
      }, {
        tag: [qb.k.atom, qb.k.bool, qb.k.special(qb.k.variableName)],
        color: jb
      }, {
        tag: [qb.k.processingInstruction, qb.k.string, qb.k.inserted],
        color: "#50a14f"
      }, {
        tag: qb.k.invalid,
        color: "#000000"
      }]),
      Ab = [rb, (0, qh.ib)(Ub)];
    var Mb = Bh(43078),
      Eb = Bh(55390);
    const ub = kh.k.define(),
      hB = kh.n.define({
        create: () => !1,
        update(hh, bh) {
          for (const Bh of bh.effects) Bh.is(ub) && (hh = Bh.value);
          return hh
        }
      }),
      bB = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function BB(hh, bh) {
      return [hB, kh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.onDown = hh => {
            const bh = hh.target instanceof Element && null !== hh.target.closest(".cm-tooltip");
            0 !== hh.button || bh || this.view.state.field(hB) || this.view.dispatch({
              effects: ub.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(hB) && this.view.dispatch({
              effects: ub.of(!1)
            })
          }, hh.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), kh.z.compute(["selection", hB], (Bh => function(hh, bh, Bh) {
        const xh = hh.selection.main;
        return xh.empty || hh.field(hB) || hh.sliceDoc(xh.from, xh.to).trim().length < 2 ? null : {
          pos: xh.from,
          above: !0,
          create: hh => {
            const xh = document.createElement("div");
            xh.className = "CodeSelectionActions", xh.setAttribute("role", "toolbar"), xh.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Vh,
                label: kh
              }
              of bB) {
              if (!Bh && "explain" !== Vh) continue;
              const Oh = document.createElement("button");
              Oh.type = "button", Oh.textContent = kh, "change" !== Vh && (Oh.title = Eb.c, Oh.dataset.asksAi = "true"), Oh.addEventListener("mousedown", (hh => {
                hh.preventDefault()
              })), Oh.addEventListener("click", (() => {
                const Bh = hh.state.selection.main;
                if (Bh.empty) return;
                const xh = {
                  action: Vh,
                  path: bh,
                  fromLine: hh.state.doc.lineAt(Bh.from).number,
                  toLine: hh.state.doc.lineAt(Bh.to > Bh.from && hh.state.doc.lineAt(Bh.to).from === Bh.to ? Bh.to - 1 : Bh.to).number,
                  text: hh.state.sliceDoc(Bh.from, Bh.to)
                };
                Sh.i.OW("WorldCodeAiSelection", xh), hh.dispatch({
                  selection: {
                    anchor: Bh.to
                  }
                })
              })), xh.appendChild(Oh)
            }
            return {
              dom: xh
            }
          }
        }
      }(Bh, hh, bh)))]
    }
    var xB = Bh(43045);
    const VB = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      kB = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function OB(hh, bh) {
      const Bh = hh[bh];
      let xh = "",
        Vh = !1,
        kh = bh + 1;
      for (; kh < hh.length && hh[kh] !== Bh && ("`" === Bh || "\n" !== hh[kh]);)
        if ("\\" !== hh[kh]) "`" === Bh && "$" === hh[kh] && "{" === hh[kh + 1] && (Vh = !0), Vh || (xh += hh[kh]), kh++;
        else {
          var Oh;
          const bh = null !== (Oh = hh[kh + 1]) && void 0 !== Oh ? Oh : "";
          var vh;
          Vh || (xh += null !== (vh = kB[bh]) && void 0 !== vh ? vh : bh), kh += 2
        } return {
        end: kh + 1,
        text: xh,
        dynamic: Vh
      }
    }

    function vB(hh) {
      const bh = [],
        Bh = new Map,
        xh = [];
      let Vh = 1,
        kh = 0;
      for (; kh < hh.length;) {
        const vh = hh[kh];
        if ("\n" === vh) Vh++, kh++;
        else if ("/" === vh && "/" === hh[kh + 1]) kh = hh.indexOf("\n", kh), kh = -1 === kh ? hh.length : kh;
        else if ("/" === vh && "*" === hh[kh + 1]) {
          const bh = hh.indexOf("*/", kh + 2),
            Bh = -1 === bh ? hh.length : bh + 2;
          Vh += hh.slice(kh, Bh).split("\n").length - 1, kh = Bh
        } else if ("'" === vh || '"' === vh || "`" === vh) {
          const {
            end: bh
          } = OB(hh, kh);
          Vh += hh.slice(kh, bh).split("\n").length - 1, kh = bh
        } else if ("{" === vh) xh.push(kh++);
        else if ("}" === vh) {
          const hh = xh.pop();
          void 0 !== hh && Bh.set(hh, kh), kh++
        } else {
          var Oh;
          VB.lastIndex = kh;
          if (!(/[\w$.]/.test(null !== (Oh = hh[kh - 1]) && void 0 !== Oh ? Oh : "") ? null : VB.exec(hh))) {
            kh++;
            continue
          }
          const Bh = VB.lastIndex,
            xh = hh[Bh],
            vh = "'" === xh || '"' === xh || "`" === xh ? OB(hh, Bh).text : "";
          bh.push({
            pos: kh,
            line: Vh,
            literal: "" === vh ? null : vh
          }), kh = Bh
        }
      }
      return {
        code: hh,
        logCalls: bh,
        closingBrace: Bh
      }
    }

    function ZB(hh, bh) {
      const Bh = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${xh=bh,xh.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var xh;
      const Vh = [...hh.matchAll(Bh)];
      if (1 !== Vh.length) return;
      const {
        index: kh
      } = Vh[0];
      return {
        line: hh.slice(0, kh).split("\n").length,
        index: kh,
        end: kh + Vh[0][0].length
      }
    }

    function RB(hh, bh) {
      var Bh;
      return null === (Bh = ZB(hh, bh)) || void 0 === Bh ? void 0 : Bh.line
    }

    function nB(hh, bh) {
      const Bh = ZB(hh.code, bh);
      if (!Bh) return;
      const xh = hh.code.indexOf("\n", hh.code.indexOf("\n", Bh.end) + 1),
        Vh = -1 === xh ? hh.code.length : xh;
      for (const [kh, Oh] of hh.closingBrace)
        if (kh >= Bh.end && kh < Vh) return {
          from: kh,
          to: Oh
        }
    }

    function oB(hh, bh, Bh, xh) {
      const Vh = new Map;
      for (const Oh of new Set([...xh, Bh])) {
        const bh = nB(hh, Oh);
        bh && Vh.set(Oh, bh)
      }
      if (Bh !== ob.h && !Vh.has(Bh)) return;
      const kh = hh.logCalls.filter((hh => {
        if (null !== hh.literal && !bh.startsWith(`"${hh.literal}`)) return !1;
        for (const [bh, xh] of Vh)
          if (bh !== Bh && hh.pos > xh.from && hh.pos < xh.to) return !1;
        return !0
      }));
      return 1 === kh.length ? kh[0].line : void 0
    }

    function WB(hh) {
      var bh;
      const Bh = hh.runs.at(-1);
      return "pending" === (null === Bh || void 0 === Bh ? void 0 : Bh.verdict) ? null : null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : 0
    }

    function TB(hh, bh) {
      return "notStarted" === hh.kind || "notStarted" !== (null === bh || void 0 === bh ? void 0 : bh.verdict) && ("error" === hh.kind || "log" === hh.kind)
    }

    function HB(hh, bh, Bh) {
      const xh = (0, ob.k)(hh.kind);
      return {
        line: bh,
        kind: xh ? "error" : "log",
        anchor: Bh,
        ...void 0 !== hh.callback ? {
          callback: hh.callback
        } : {},
        text: xh ? (0, xB.e)(hh.text).text : hh.text,
        raw: hh.text,
        count: hh.count,
        lastAt: hh.lastAt,
        emptyValue: xh && /\b(?:undefined|null)\b/.test(hh.text),
        entryIds: [hh.id]
      }
    }

    function tB(hh) {
      return ("error" === hh.kind ? 2 : 0) + ("line" === hh.anchor ? 1 : 0)
    }

    function fB(hh, bh, Bh, xh) {
      var Vh;
      const kh = hh.runs.at(-1),
        Oh = null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.callbacks) && void 0 !== Vh ? Vh : [],
        vh = new Map,
        Zh = hh => {
          const bh = vh.get(hh.line);
          vh.set(hh.line, bh ? function(hh, bh) {
            const [Bh, xh] = tB(bh) > tB(hh) || tB(bh) === tB(hh) && bh.lastAt >= hh.lastAt ? [bh, hh] : [hh, bh];
            return {
              ...Bh,
              count: Bh.kind === xh.kind ? Bh.count + xh.count : Bh.count,
              lastAt: Math.max(Bh.lastAt, xh.lastAt),
              entryIds: [...Bh.entryIds, ...xh.entryIds]
            }
          }(bh, hh) : hh)
        };
      let Rh;
      for (const nh of function(hh) {
          const bh = WB(hh);
          return hh.entries.filter((hh => hh.runId === bh))
        }(hh)) {
        if (!TB(nh, kh) || !((0, ob.k)(nh.kind) ? xh.errors : xh.logs)) continue;
        if (nh.location) {
          nh.location.path === bh && Zh(HB(nh, nh.location.line, "line"));
          continue
        }
        const hh = nh.codeBlock && bh === Mb.d ? ob.h : nh.callback;
        if (void 0 === hh) continue;
        if ("log" === nh.kind) {
          Rh ??= vB(Bh);
          const bh = oB(Rh, nh.text, hh, Oh);
          void 0 !== bh && Zh(HB(nh, bh, "line"));
          continue
        }
        const Vh = hh === ob.h ? void 0 : RB(Bh, hh);
        void 0 !== Vh && Zh(HB(nh, Vh, "callback"))
      }
      return [...vh.values()].sort(((hh, bh) => hh.line - bh.line))
    }

    function XB(hh, bh) {
      return (0, vb.w)(Xb.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${hh}`, bh)
    }

    function KB(hh, bh, Bh) {
      const xh = document.createElement(hh);
      return xh.className = bh, Bh.appendChild(xh), xh
    }
    class mB {
      constructor(hh) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const bh = KB("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = KB("strong", "cm-codeNotePopoverTitle", bh);
        const Bh = KB("button", "cm-codeNotePopoverClose", bh);
        Bh.type = "button", Bh.textContent = "\xd7", Bh.setAttribute("aria-label", XB("close")), Bh.addEventListener("mousedown", (hh => {
          hh.preventDefault()
        })), Bh.addEventListener("click", hh), this.value = KB("pre", "cm-codeNotePopoverValue", this.dom), this.count = KB("div", "cm-codeNotePopoverCount", this.dom), this.where = KB("div", "cm-codeNotePopoverWhere", this.dom), this.stale = KB("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = XB("stale"), this.raw = KB("details", "cm-codeNotePopoverRaw", this.dom), KB("summary", "", this.raw).textContent = XB("raw"), this.rawText = KB("pre", "", this.raw)
      }
      show(hh) {
        var bh;
        const Bh = "error" === hh.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Bh), this.title.textContent = Bh ? hh.text : XB("logTitle"), this.value.hidden = Bh, this.value.textContent = Bh ? "" : hh.text, this.count.hidden = hh.count < 2, this.count.textContent = XB(Bh ? "happened" : "printed", {
          count: String(hh.count)
        }), this.where.textContent = XB(function(hh) {
          return "log" === hh.kind ? "whereLog" : "callback" === hh.anchor ? "whereCallback" : hh.emptyValue ? "whereEmpty" : "whereLine"
        }(hh), {
          callback: null !== (bh = hh.callback) && void 0 !== bh ? bh : ""
        }), this.stale.hidden = !hh.stale, this.raw.hidden = !Bh || hh.raw === hh.text, this.rawText.textContent = hh.raw
      }
    }
    const wB = 3,
      lB = 250,
      CB = new WeakMap,
      iB = ph.z.define(),
      YB = ph.z.define();

    function QB(hh, bh, Bh) {
      return bh.notes.flatMap((xh => {
        const Vh = function(hh, bh, Bh) {
          if (Bh < 1 || Bh > hh.lines) return null;
          const {
            from: xh,
            to: Vh
          } = hh.line(Bh);
          return {
            pos: bh.mapPos(xh, 1),
            stale: !1 !== bh.touchesRange(xh, Vh)
          }
        }(bh.ran, bh.changes, xh.line);
        return Vh ? [{
          ...xh,
          path: hh,
          lineNow: Bh.lineAt(Vh.pos).number,
          stale: Vh.stale || bh.lostEdits
        }] : []
      }))
    }

    function LB(hh) {
      return JSON.stringify(hh.map((hh => {
        let {
          line: bh,
          kind: Bh,
          anchor: xh,
          count: Vh,
          text: kh
        } = hh;
        return [bh, Bh, xh, Vh, kh]
      })))
    }
    class pB extends dh.t {
      constructor(hh, bh) {
        super(), this.note = hh, this.toggle = bh
      }
      eq(hh) {
        const [bh, Bh] = [this.note, hh.note];
        return bh.line === Bh.line && bh.kind === Bh.kind && bh.anchor === Bh.anchor && bh.text === Bh.text && bh.count === Bh.count && bh.stale === Bh.stale
      }
      toDOM() {
        const {
          note: hh
        } = this, bh = document.createElement("span");
        bh.className = `cm-codeNoteChip cm-codeNote-${hh.kind}`, bh.classList.toggle("cm-codeNoteSomewhere", "callback" === hh.anchor), bh.classList.toggle("cm-codeNoteStale", hh.stale), bh.setAttribute("role", "button"), bh.title = hh.text;
        const Bh = document.createElement("span");
        if (Bh.className = "cm-codeNoteChipText", Bh.textContent = function(hh) {
            return "log" === hh.kind ? hh.text : (0, xB.e)(hh.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(hh), bh.appendChild(Bh), hh.count > 1) {
          const Bh = document.createElement("span");
          Bh.className = "cm-codeNoteChipCount", Bh.textContent = `\xd7${hh.count}`, bh.appendChild(Bh)
        }
        return bh.addEventListener("mousedown", (hh => {
          hh.preventDefault()
        })), bh.addEventListener("click", (() => {
          this.toggle(hh.line)
        })), bh
      }
    }
    class dB extends dh.n {
      constructor(hh) {
        super(), this.note = hh
      }
      eq(hh) {
        var bh, Bh, xh, Vh, kh, Oh;
        return (null === (bh = this.note) || void 0 === bh ? void 0 : bh.kind) === (null === (Bh = hh.note) || void 0 === Bh ? void 0 : Bh.kind) && (null === (xh = this.note) || void 0 === xh ? void 0 : xh.anchor) === (null === (Vh = hh.note) || void 0 === Vh ? void 0 : Vh.anchor) && (null === (kh = this.note) || void 0 === kh ? void 0 : kh.stale) === (null === (Oh = hh.note) || void 0 === Oh ? void 0 : Oh.stale)
      }
      toDOM() {
        const hh = document.createElement("span"),
          {
            note: bh
          } = this;
        return hh.className = bh ? `cm-codeNoteDot cm-codeNote-${bh.kind}` : "cm-codeNoteDot", hh.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === bh || void 0 === bh ? void 0 : bh.anchor)), hh.classList.toggle("cm-codeNoteStale", !0 === (null === bh || void 0 === bh ? void 0 : bh.stale)), hh
      }
    }

    function IB(hh, bh, Bh) {
      var xh;
      if (!bh.errors && !bh.logs) return [];
      const Vh = null !== (xh = CB.get(Bh)) && void 0 !== xh ? xh : new Map;
      CB.set(Bh, Vh);
      const kh = ph.B.define({
          create(xh) {
            const kh = Bh.getState(),
              Oh = WB(kh),
              vh = Vh.get(hh),
              Zh = {
                ran: xh.doc,
                changes: ph.ChangeSet.empty(xh.doc.length),
                lostEdits: !1
              };
            let Rh = Zh;
            vh && vh.runKey === Oh && (Rh = vh.changes.apply(vh.ran).eq(xh.doc) ? vh : {
              ...Zh,
              lostEdits: !0
            });
            const nh = null === Oh ? [] : fB(kh, hh, Rh.ran.toString(), bh),
              oh = {
                runKey: Oh,
                ran: Rh.ran,
                changes: Rh.changes,
                lostEdits: Rh.lostEdits,
                notes: nh,
                openLine: null
              };
            return {
              ...oh,
              placed: QB(hh, oh, xh.doc)
            }
          },
          update(bh, Bh) {
            let xh = bh;
            Bh.docChanged && (xh = {
              ...xh,
              changes: xh.changes.compose(Bh.changes)
            });
            for (const hh of Bh.effects)
              if (hh.is(iB)) {
                const {
                  runKey: bh,
                  notes: Vh
                } = hh.value, kh = bh !== xh.runKey;
                kh && null !== xh.runKey && (xh = {
                  ...xh,
                  ran: Bh.state.doc,
                  changes: ph.ChangeSet.empty(Bh.state.doc.length),
                  lostEdits: !1
                }), xh = {
                  ...xh,
                  runKey: bh,
                  notes: Vh,
                  openLine: kh ? null : xh.openLine
                }
              } else hh.is(YB) && (xh = {
                ...xh,
                openLine: hh.value
              });
            return xh === bh ? bh : {
              ...xh,
              placed: QB(hh, xh, Bh.state.doc)
            }
          },
          provide: hh => dh.ob.compute([hh], (bh => {
            const {
              openLine: Bh,
              placed: xh
            } = bh.field(hh), Vh = xh.find((hh => hh.line === Bh));
            return Vh ? {
              pos: bh.doc.line(Vh.lineNow).to,
              above: !1,
              create: vh(Vh.line)
            } : null
          }))
        }),
        Oh = new Map;

      function vh(hh) {
        let bh = Oh.get(hh);
        return bh || (bh = bh => {
          const Bh = new mB((() => {
              bh.dispatch({
                effects: YB.of(null)
              })
            })),
            xh = bh => {
              const xh = bh.field(kh).placed.find((bh => bh.line === hh));
              xh && Bh.show(xh)
            };
          return xh(bh.state), {
            dom: Bh.dom,
            update: hh => {
              xh(hh.state)
            }
          }
        }, Oh.set(hh, bh)), bh
      }
      const Zh = dh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.Cb = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = hh => {
            const bh = this.view.state.field(kh).openLine;
            this.view.dispatch({
              effects: YB.of(bh === hh ? null : hh)
            })
          }, this.Cb = this.chips(), this.unsubscribe = Bh.subscribe((() => {
            this.schedule()
          }))
        }
        update(bh) {
          const Bh = bh.state.field(kh);
          (bh.docChanged || bh.viewportChanged || bh.startState.field(kh) !== Bh) && (this.Cb = this.chips()), bh.docChanged && this.schedule(), Vh.set(hh, Bh)
        }
        destroy() {
          var hh;
          window.clearTimeout(null !== (hh = this.timer) && void 0 !== hh ? hh : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: hh
          } = this.view, bh = [... function(hh, bh, Bh) {
            const xh = hh.filter(bh).sort(((hh, bh) => tB(bh) - tB(hh) || hh.line - bh.line));
            return new Set(xh.slice(0, Bh))
          }(hh.field(kh).placed, (bh => {
            const {
              from: Bh,
              to: xh
            } = hh.doc.line(bh.lineNow);
            return this.view.HBh.some((hh => hh.from <= xh && hh.to >= Bh))
          }), wB)].map((bh => dh.e.widget({
            widget: new pB(bh, this.toggle),
            side: 1
          }).range(hh.doc.line(bh.lineNow).to)));
          return dh.e.set(bh, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), lB))
        }
        refresh() {
          const xh = Bh.getState(),
            Vh = WB(xh),
            Oh = this.view.state.field(kh),
            vh = Vh !== Oh.runKey && null !== Oh.runKey ? this.view.state.doc : Oh.ran,
            Zh = null === Vh ? [] : fB(xh, hh, vh.toString(), bh);
          Vh === Oh.runKey && LB(Zh) === LB(Oh.notes) || this.view.dispatch({
            effects: iB.of({
              runKey: Vh,
              notes: Zh
            })
          })
        }
      }, {
        provide: hh => dh.j.Cb.of((bh => {
          var Bh, xh;
          return null !== (Bh = null === (xh = bh.plugin(hh)) || void 0 === xh ? void 0 : xh.Cb) && void 0 !== Bh ? Bh : dh.e.none
        }))
      });
      return [kh, Zh, (0, dh.H)({
        class: "cm-codeNotesGutter",
        markers: hh => {
          const {
            doc: bh
          } = hh.state, Bh = hh.state.field(kh).placed.map((hh => new dB(hh).range(bh.line(hh.lineNow).from)));
          return ph.t.of(Bh, !0)
        },
        initialSpacer: () => new dB(null),
        domEventHandlers: {
          mousedown: (hh, bh, Bh) => {
            const xh = ((hh, bh) => {
              const {
                placed: Bh,
                openLine: xh
              } = hh.state.field(kh), Vh = Bh.find((hh => hh.lineNow === bh));
              return !!Vh && (hh.dispatch({
                effects: YB.of(xh === Vh.line ? null : Vh.line)
              }), !0)
            })(hh, hh.state.doc.lineAt(bh.from).number);
            return xh && Bh.preventDefault(), xh
          }
        }
      })]
    }
    var JB = Bh(43021);

    function SB(hh, bh, Bh) {
      const xh = Bh || "\n",
        Vh = hh.getSourceFile(bh);
      (null === Vh || void 0 === Vh ? void 0 : Vh.text) !== xh && (Vh && hh.deleteFile(bh), hh.createFile(bh, xh))
    }
    const aB = new WeakMap;

    function NB(hh, bh) {
      let Bh;
      const xh = new Map;
      return Vh => {
        var kh, Oh, vh;
        null === (kh = Bh) || void 0 === kh || kh.disconnect(), Bh = new FB;
        const Zh = Bh.whenVisible,
          Rh = hh.languageService.getCompletionsAtPosition(bh, Vh.pos, {}),
          nh = hh.getSourceFile(bh);
        if (!Rh) return {
          from: Vh.pos,
          options: []
        };
        let oh = null !== (Oh = null === (vh = Rh.optionalReplacementSpan) || void 0 === vh ? void 0 : vh.start) && void 0 !== Oh ? Oh : Vh.pos;
        if (!Rh.optionalReplacementSpan) {
          const hh = Vh.state.doc.sliceString(0, Vh.pos);
          for (; oh > 0 && /[\w$]/.test(hh[oh - 1]);) oh--
        }
        const Wh = Rh.entries.filter((hh => hh.kind !== th().ScriptElementKind.warning));
        return {
          from: oh,
          options: Wh.map((Bh => {
            var kh, Oh, vh, Rh;
            const Wh = null !== (kh = null === (Oh = Bh.replacementSpan) || void 0 === Oh ? void 0 : Oh.start) && void 0 !== kh ? kh : oh,
              Th = Bh.replacementSpan ? Bh.replacementSpan.start + Bh.replacementSpan.length : Vh.pos,
              Hh = null !== (vh = Bh.insertText) && void 0 !== vh ? vh : Bh.name;
            let fh;
            const Xh = () => (fh || hh.getSourceFile(bh) !== nh || (fh = hh.languageService.getCompletionEntryDetails(bh, Vh.pos, Bh.name, {}, Bh.source, {}, Bh.data)), fh),
              Kh = {
                label: Bh.name,
                info: () => {
                  var hh;
                  const bh = th().displayPartsToString(null === (hh = Xh()) || void 0 === hh ? void 0 : hh.documentation);
                  return bh ? document.createTextNode(bh) : null
                },
                apply: hh => {
                  hh.dispatch({
                    changes: {
                      from: Wh,
                      to: Th,
                      insert: Hh
                    },
                    selection: {
                      anchor: Wh + Hh.length
                    }
                  })
                }
              };
            return aB.set(Kh, {
              details: Xh,
              whenVisible: Zh,
              knownType: xh,
              typeKey: `${Bh.name}\0${null!==(Rh=Bh.source)&&void 0!==Rh?Rh:""}`
            }), Kh
          }))
        }
      }
    }
    const gB = {
      position: 80,
      render(hh) {
        const bh = aB.get(hh);
        if (!bh) return null;
        const Bh = document.createElement("span");
        return Bh.className = "cm-completionDetail", Bh.textContent = bh.knownType.get(bh.typeKey) || "\xa0", bh.whenVisible(Bh, (() => {
          const hh = bh.details();
          if (hh) {
            const xh = th().displayPartsToString(hh.displayParts);
            bh.knownType.set(bh.typeKey, xh), Bh.textContent = xh || "\xa0"
          }
        })), Bh
      }
    };
    class FB {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((hh => {
          for (const xh of hh) {
            var bh, Bh;
            if (xh.isIntersecting) null === (bh = this.observer) || void 0 === bh || bh.unobserve(xh.target), null === (Bh = this.callbacks.get(xh.target)) || void 0 === Bh || Bh()
          }
        })), this.whenVisible = (hh, bh) => {
          this.observer ? (this.callbacks.set(hh, bh), this.observer.observe(hh)) : bh()
        }
      }
      disconnect() {
        var hh;
        null === (hh = this.observer) || void 0 === hh || hh.disconnect()
      }
    }
    var sB = Bh(1364);
    const qB = new Set(["(", "{", "[", "<"]),
      zB = new Set([")", "}", "]", ">"]),
      cB = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function DB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Bh(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = [];
        for (const Vh of hh) {
          let hh;
          hh = "punctuation" === Vh.kind ? cB.text : "parameterName" === Vh.kind ? cB.parameterName : bh, xh.push({
            str: Vh.text,
            style: {
              color: hh,
              opacity: Bh ? .5 : void 0
            }
          })
        }
        return xh
      }
      const xh = [];
      if (xh.push(...Bh(hh.prefixDisplayParts, cB.text)), hh.parameters.length > 0) {
        xh.push("\n");
        for (let Vh = 0; Vh < hh.parameters.length; Vh++) {
          const kh = hh.parameters[Vh];
          xh.push("\t"), xh.push(...Bh(kh.displayParts, cB.parameter, null !== bh && Vh !== bh)), xh.push("\n")
        }
      }
      return xh.push(...Bh(hh.suffixDisplayParts, cB.suffix)), hh.documentation && (xh.push("\n\n"), xh.push(...Bh(hh.documentation, cB.docs))), xh
    }
    var jB = function(hh) {
      return hh[hh.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", hh[hh.DuplicateIdentifier = 2300] = "DuplicateIdentifier", hh
    }(jB || {});
    const eB = new Set([jB.DuplicateIdentifier]),
      GB = new Set([jB.VariableDefinedElsewhere]),
      yB = new Set([]),
      PB = "/index.js";

    function rB(hh) {
      return "/" + hh
    }

    function UB(hh) {
      return !!hh && ((0, lh.t)(hh) || (0, lh.p)(hh))
    }

    function AB(hh, bh, Bh) {
      return () => {
        let xh = [...bh.languageService.getSemanticDiagnostics(Bh), ...bh.languageService.getSyntacticDiagnostics(Bh)];
        return xh = xh.filter((hh => !(0, Yh.K)(hh.start) && !(0, Yh.K)(hh.length) && !eB.has(hh.code))), hh || (xh = xh.filter((hh => !GB.has(hh.code)))), xh.map((hh => ({
          from: hh.start,
          to: hh.start + hh.length,
          message: "string" === typeof hh.messageText ? hh.messageText : hh.messageText.messageText,
          severity: yB.has(hh.code) ? "warning" : "error"
        })))
      }
    }

    function MB(hh) {
      return bh => {
        const Bh = document.createElement("div");
        Bh.className = "CodeEditorTooltip";
        let xh = !1;
        return queueMicrotask((() => {
          xh || (vh.render((0, sB.jsx)(Wh.c, {
            text: hh
          }), Bh), bh.requestMeasure())
        })), {
          dom: Bh,
          destroy() {
            xh = !0, queueMicrotask((() => {
              vh.unmountComponentAtNode(Bh)
            }))
          }
        }
      }
    }

    function EB(hh, bh, Bh) {
      return xh => {
        var Vh;
        if (!bh) return [];
        const kh = null === (Vh = xh.selection.eW[0]) || void 0 === Vh ? void 0 : Vh.head;
        if (void 0 === kh) return [];
        const Oh = hh.languageService.getSignatureHelpItems(Bh, kh, {});
        if (!Oh || !Oh.items.length) return [];
        const vh = Oh.applicableSpan.start - Oh.items[0].prefixDisplayParts.map((hh => hh.text)).join("").length,
          Zh = Oh.applicableSpan.start,
          Rh = xh.doc.lineAt(kh),
          nh = Rh.from,
          oh = Math.min(Rh.to, kh);
        let Wh, Th;
        return vh < nh ? (Wh = nh, Th = oh) : (Wh = vh, Th = Zh), [{
          pos: Wh,
          end: Th,
          above: !1,
          create: MB(DB(Oh.items[0], Oh.argumentIndex))
        }]
      }
    }

    function uB(hh, bh) {
      return (Bh, xh, Vh) => {
        const kh = hh.languageService.getQuickInfoAtPosition(bh, xh);
        if (!kh) return [];
        const Oh = kh.textSpan.start,
          vh = kh.textSpan.start + kh.textSpan.length;
        if (xh < Oh || xh >= vh) return [];
        if (kh.kind === th().ScriptElementKind.memberFunctionElement || kh.kind === th().ScriptElementKind.variableElement && "declare" === kh.kindModifiers) {
          const hh = kh.displayParts.findIndex((hh => "space" === hh.kind)); - 1 !== hh && (kh.displayParts = kh.displayParts.slice(hh));
          const bh = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Bh = kh.displayParts.findIndex((hh => "punctuation" === hh.kind && "(" === hh.text)); - 1 !== Bh && (bh.prefixDisplayParts = kh.displayParts.slice(0, Bh + 1), kh.displayParts = kh.displayParts.slice(Bh + 1));
          const xh = kh.displayParts.findLastIndex((hh => "punctuation" === hh.kind && ")" === hh.text)); - 1 !== xh && (bh.suffixDisplayParts = kh.displayParts.slice(xh), kh.displayParts = kh.displayParts.slice(0, xh));
          let Vh = 0,
            Zh = [];
          for (const Oh of kh.displayParts)
            if (qB.has(Oh.text) ? Vh++ : zB.has(Oh.text) && Vh--, "lineBreak" !== Oh.kind) {
              if ("space" === Oh.kind) {
                if (0 === Zh.length) continue;
                Zh.push({
                  kind: "space",
                  text: " "
                })
              } else Zh.push(Oh);
              0 === Vh && "," === Oh.text && (bh.parameters.push({
                displayParts: Zh
              }), Zh = [])
            } return Zh.length > 0 && bh.parameters.push({
            displayParts: Zh
          }), bh.documentation = kh.documentation, [{
            pos: Oh,
            end: vh,
            above: !0,
            create: MB(DB(bh))
          }]
        }
        const Zh = [];
        for (const hh of kh.displayParts) Zh.push({
          str: hh.text,
          style: {
            color: cB.text
          }
        });
        if (kh.documentation) {
          Zh.push("\n\n");
          for (const hh of kh.documentation) Zh.push({
            str: hh.text,
            style: {
              color: cB.docs
            }
          })
        }
        return [{
          pos: Oh,
          end: vh,
          above: !0,
          create: MB(Zh)
        }]
      }
    }
    const hx = {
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
      semicolons: th().SemicolonPreference.Insert
    };
    const bx = kh.k.define(),
      Bx = {
        lineNumbers: !0,
        tabSize: 4
      };

    function xx(hh) {
      let {
        isLobbyCode: bh,
        code: Bh,
        onChange: vh,
        canEditCode: Wh,
        setTemporaryMessage: Hh,
        onEscape: Yh,
        showTooltips: yh,
        lightMode: Ph,
        collabState: Uh,
        onRemoteDocChange: Ah,
        files: Mh,
        activePath: Eh,
        pluginName: hb,
        pluginFile: bb,
        pluginSource: Bb,
        setActiveDocReplacer: Vb,
        showAiHints: Ob,
        canAiChangeCode: vb = Wh,
        consoleStore: Rb
      } = hh;
      const [nb, ob] = (0, Oh.useState)(null), Wb = null === Uh || void 0 === Uh ? void 0 : Uh.version, Tb = null === Uh || void 0 === Uh ? void 0 : Uh.clientID, Hb = (0, Oh.useRef)({
        isLobbyCode: bh,
        files: Mh,
        code: Bh,
        activePath: Eh
      }), tb = (0, Oh.useRef)(Ah);
      tb.current = Ah;
      const fb = (0, Oh.useRef)(null),
        Xb = (0, Oh.useRef)(Uh);
      Xb.current = Uh;
      const wb = (0, Oh.useRef)(null),
        lb = (0, Oh.useRef)(null),
        Cb = (0, Oh.useRef)(null),
        ib = (0, Oh.useRef)(Yh);
      ib.current = Yh;
      const Yb = (0, Oh.useRef)(Bh);
      Yb.current = Bh;
      const Qb = (0, Oh.useRef)(Bb);
      Qb.current = Bb;
      const [Lb] = (0, JB.v)(JB.k), [pb] = (0, JB.v)(JB.p), [Ib] = (0, JB.v)(JB.t), ab = function(hh, bh, Bh, xh) {
        return Bh ? `/plugin-preview/${Bh}/${null!==xh&&void 0!==xh?xh:"index.ts"}` : hh ? rB(null !== bh && void 0 !== bh ? bh : wh.h) : PB
      }(bh, Eh, hb, bb);
      (0, Oh.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: hh,
            files: bh,
            code: Bh,
            activePath: xh
          } = Hb.current, Vh = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: th().ModuleKind.ESNext,
            moduleResolution: th().ModuleResolutionKind.Bundler,
            target: th().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(mh.f).map((hh => [hh.specifier, [hh.typesVfsPath]])))
            }
          }, kh = new Map, Oh = [];
          if (hh) {
            const hh = null !== bh && void 0 !== bh ? bh : {
              [wh.h]: Bh || "\n"
            };
            for (const [bh, Bh] of Object.entries(hh)) {
              const hh = rB(bh);
              kh.set(hh, Bh || "\n"), Oh.push(hh)
            }
            const Vh = rB(null !== xh && void 0 !== xh ? xh : wh.h);
            kh.has(Vh) ? kh.set(Vh, Bh || "\n") : (kh.set(Vh, Bh || "\n"), Oh.push(Vh)), kh.set("/node_modules/@bloxd/index.d.ts", nh.default), Oh.push("/node_modules/@bloxd/index.d.ts");
            for (const bh of Object.values(mh.f)) {
              kh.set(bh.typesVfsPath, bh.types), Oh.push(bh.typesVfsPath);
              for (const [hh, Bh] of Object.entries(bh.files)) {
                const xh = `/plugin-preview/${bh.name}/${hh}`;
                kh.set(xh, Bh || "\n"), Oh.push(xh)
              }
            }
          } else kh.set(PB, Bh || "\n"), Oh.push(PB);
          kh.set("/globals.d.ts", hh ? Rh.c : Zh.c), kh.set("/lib.d.ts", oh.e), Oh.push("/globals.d.ts", "/lib.d.ts");
          const vh = Th.c(kh),
            Wh = Th.e(vh, Oh, th(), Vh);
          ob({
            lW: Wh,
            fsMap: kh
          })
        }()
      }), []), (0, Oh.useEffect)((() => {
        var hh, xh;
        if (!nb || !bh) return;
        const {
          lW: Vh,
          fsMap: kh
        } = nb;
        if (function(hh, bh, Bh) {
            const xh = new Set;
            for (const [Vh, kh] of Object.entries(Bh)) {
              const Bh = rB(Vh);
              xh.add(Bh);
              const Oh = kh || "\n";
              bh.get(Bh) !== Oh && (bh.set(Bh, Oh), SB(hh, Bh, Oh))
            }
            for (const Vh of [...bh.keys()]) "/globals.d.ts" === Vh || "/lib.d.ts" === Vh || Vh.startsWith("/node_modules/") || Vh.startsWith("/plugin-preview/") || xh.has(Vh) || (bh.delete(Vh), hh.getSourceFile(Vh) && hh.deleteFile(Vh))
          }(Vh, kh, null !== Mh && void 0 !== Mh ? Mh : {
            [wh.h]: Bh || "\n"
          }), hb) return void SB(Vh, ab, Bb || "\n");
        const Oh = null !== (hh = null === (xh = fb.current) || void 0 === xh ? void 0 : xh.state.doc.toString()) && void 0 !== hh ? hh : Bh;
        SB(Vh, ab, Oh || "\n")
      }), [Mh, Eh, nb, hb, Bb, ab, Bh, bh]), (0, Oh.useEffect)((() => {
        if (!nb) return;
        const {
          lW: hh
        } = nb;
        SB(hh, ab, (hb ? Bb : Bh) || "\n")
      }), [Bh, hb, Bb, ab, nb]), (0, Oh.useEffect)((() => () => {
        lb.current && (lb.current(), lb.current = null)
      }), []), (0, Oh.useEffect)((() => (Vb(((hh, bh) => {
        if (hb) return !1;
        const Bh = fb.current,
          xh = Xb.current,
          Vh = xh ? (0, lh.A)(xh.docKey) : null;
        if (!Bh || !xh || wb.current !== xh.clientID || hh !== Vh) return !1;
        const kh = Bh.state.doc.toString();
        return kh !== bh && Bh.dispatch({
          changes: {
            from: 0,
            to: kh.length,
            insert: bh
          }
        }), !0
      })), () => {
        fb.current = null, wb.current = null, Vb(null)
      })), [Vb, hb]);
      const Nb = bh ? hb ? null : null !== Eh && void 0 !== Eh ? Eh : wh.h : Mb.d,
        gb = kb(fb, Nb);
      Zb(fb, Hh), (0, ih.h)("FormatCode", (() => {
        if (!nb || !fb.current || hb) return;
        const {
          lW: hh,
          fsMap: Bh
        } = nb, xh = hh.getSourceFile(ab).getFullText();
        let Vh = 0;
        if (bh && Mh)
          for (const [bh, vh] of Object.entries(Mh)) bh !== (null !== Eh && void 0 !== Eh ? Eh : wh.h) && (Vh += vh.length);
        const kh = function(hh, bh, Bh, xh, Vh) {
          const kh = hh.languageService.getFormattingEditsForDocument(xh, hx);
          if (!kh.length) return Qh.c.error("Code is already formatted.");
          kh.sort(((hh, bh) => bh.span.start - hh.span.start));
          let Oh = hh.getSourceFile(xh).getFullText();
          for (const vh of kh) Oh = Oh.slice(0, vh.span.start) + vh.eZ + Oh.slice(vh.span.start + vh.span.length);
          return Oh !== (Bh ? (0, Ch.n)(Oh, Vh) : (0, Ch.l)(Oh)) ? Qh.c.error("Formatting the code will go beyond the character limit.") : Qh.c.value(Oh)
        }(hh, 0, bh, ab, Vh);
        if (kh.isError()) return void Hh({
          message: kh.asError().message,
          type: "warning"
        });
        const Oh = kh.getValue();
        Oh && (fb.current.dispatch({
          changes: {
            from: 0,
            to: xh.length,
            insert: Oh
          },
          selection: {
            anchor: Oh.length
          }
        }), SB(hh, ab, Oh), vh(Oh))
      }));
      const Fb = (0, Oh.useMemo)((() => {
        if (!nb) return [];
        const {
          lW: hh,
          fsMap: Bh
        } = nb;
        ! function(hh, bh, Bh, xh) {
          if (hh.getSourceFile(Bh)) return;
          const Vh = xh || "\n";
          bh.set(Bh, Vh), hh.createFile(Bh, Vh)
        }(hh, Bh, ab, (hb ? Qb.current : Yb.current) || "\n");
        const Oh = bh && UB(hb ? null !== bb && void 0 !== bb ? bb : "index.ts" : Eh),
          vh = [(0, Vh.e)({
            jsx: !1,
            typescript: Oh
          }), kh.h.highest(kh.d.domEventHandlers({
            keydown: hh => (hh.stopPropagation(), !1)
          })), kh.h.lowest(kh.d.domEventHandlers({
            keydown: hh => "Escape" === hh.key && (ib.current(), !0)
          })), (0, xh.b)({
            override: [NB(hh, ab)],
            addToOptions: [gB]
          }), dh.r.fromClass(class {
            constructor(hh) {
              this.view = hh, this.timeout = null, this.scheduleParse()
            }
            update(hh) {
              (hh.docChanged || hh.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const hh = this.view.viewport.to;
                (0, qh.mb)(this.view.state, hh) || (0, qh.L)(this.view, hh, zh) || this.scheduleParse()
              }), ch))
            }
          }), ...uh, ...xb, kh.d.lineWrapping, kh.n.define({
            create: EB(hh, yh, ab),
            update(bh, Bh) {
              const xh = Bh.effects.some((hh => hh.is(bx)));
              return Bh.docChanged || Bh.selection || xh ? (SB(hh, ab, Bh.state.doc.toString()), EB(hh, yh, ab)(Bh.state)) : bh
            },
            provide: hh => kh.z.computeN([hh], (bh => bh.field(hh)))
          }), (0, kh.v)(uB(hh, ab)), (0, Xh.g)(AB(bh, hh, ab)), kh.r.fromClass(class {
            constructor(hh) {
              this.view = hh, this.searchPanel = null
            }
            update(hh) {
              const bh = hh.view.dom.querySelector(".cm-search");
              if (bh !== this.searchPanel) {
                if (this.searchPanel = bh, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (hh => {
                  "Escape" === hh.key && (0, fh.e)(this.view), hh.stopPropagation()
                }))
              }
            }
          })];
        var Zh;
        bh && !hb && Ib && vh.push((Zh = {
          source: Nh.d,
          now: Date.now,
          translate: Kb,
          plainWords: mb
        }, [db.init((() => Jb(Zh))), Sb(Zh), sb(Zh)])), Ob && !hb && vh.push(BB(bh ? null !== Eh && void 0 !== Eh ? Eh : wh.h : Mb.d, vb)), Rb && !hb && vh.push(IB(bh ? null !== Eh && void 0 !== Eh ? Eh : wh.h : Mb.d, {
          errors: Lb,
          logs: pb
        }, Rb));
        const Rh = Xb.current;
        if (Rh && !hb) {
          vh.push(... function(hh, bh, Bh, xh, Vh) {
            let kh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Oh = (0, lh.A)(Bh),
              vh = dh.r.fromClass(class {
                constructor(hh) {
                  this.view = hh, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = Sh.i.subscribe("codeCollab", (hh => {
                    hh.docKey === Oh && hh.type === lh.e.Updates && (hh.updates ? this.applyUpdates(hh.updates) : this.pull())
                  })), this.runToken = Sh.i.subscribe("codeCollabRun", (hh => {
                    hh.docKey === Oh && (this.queuedRuns.push({
                      runId: hh.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, Lh.k)(this.view.state).length > 0) return;
                  const hh = Date.now() - Nh.c / 2;
                  for (const {
                      runId: bh,
                      queuedAt: Bh
                    }
                    of this.queuedRuns) Bh >= hh && Ih.gameBridge.send("sendCodeCollab", {
                    Zx: lh.b.Run,
                    Rx: Oh,
                    nx: bh
                  });
                  this.queuedRuns = []
                }
                applyUpdates(hh) {
                  const bh = JSON.parse(hh).map((hh => ({
                    clientID: hh.clientID,
                    changes: ph.ChangeSet.fromJSON(hh.changes)
                  })));
                  bh.length > 0 && (this.view.dispatch((0, Lh.g)(this.view.state, bh)), Vh && Vh(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(hh) {
                  kh && (hh.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const hh = (0, Lh.k)(this.view.state);
                  if (this.pushing || !hh.length) return;
                  const bh = Date.now() - this.lastPushTime;
                  if (bh < sh) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), sh - bh)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), gh);
                  const Bh = (0, Lh.d)(this.view.state),
                    Vh = hh.map((hh => ({
                      clientID: hh.clientID,
                      changes: hh.changes.toJSON()
                    }))),
                    kh = JSON.stringify(Vh);
                  kh.length <= lh.i ? Ih.gameBridge.send("sendCodeCollab", {
                    Zx: lh.b.Push,
                    Rx: Oh,
                    nx: Bh,
                    Tx: kh
                  }) : (0, ah.postJsonWithMetricsCookiesAndJsonResponse)(`${xh.gsUrl}/code/collab-push`, Jh.l["collab-push"].toBuffer({
                    gameNameWithVariation: xh.gameNameWithVariation,
                    lobbyName: xh.lobbyName,
                    docKey: Oh,
                    version: Bh,
                    updates: kh
                  }), {
                    retries: 0
                  }).catch((hh => {
                    console.error("[CodeCollab] HTTP push failed", hh)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const hh = (0, Lh.d)(this.view.state);
                  (0, ah.postJsonWithMetricsCookiesAndJsonResponse)(`${xh.gsUrl}/code/collab-pull`, Jh.l["collab-pull"].toBuffer({
                    gameNameWithVariation: xh.gameNameWithVariation,
                    lobbyName: xh.lobbyName,
                    docKey: Oh,
                    fromVersion: hh
                  }), {
                    retries: 1
                  }).then((hh => {
                    this.destroyed || (hh.fullDoc ? Sh.i.OW("codeCollabRejoin", {
                      docKey: Oh,
                      doc: hh.fullDoc,
                      version: hh.version
                    }) : this.applyUpdates(hh.updates))
                  })).catch((hh => {
                    console.error("[CodeCollab] Pull failed", hh)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const hh = Date.now();
                  if (hh - this.lastCursorSent < Fh) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Fh)));
                  this.lastCursorSent = hh;
                  const bh = this.view.state.selection.main;
                  Ih.gameBridge.send("sendCodeCollab", {
                    Zx: lh.b.Cursor,
                    Rx: Oh,
                    mx: bh.anchor,
                    wx: bh.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Sh.i.unsubscribe(this.subToken), Sh.i.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Lh.c)({
              startVersion: hh,
              clientID: bh
            }), vh]
          }(Wb, Tb, Rh.docKey, Rh.httpConfig, (hh => {
            var bh;
            null === (bh = tb.current) || void 0 === bh || bh.call(tb, hh)
          }), Wh));
          const hh = function(hh, bh) {
            const Bh = (0, lh.A)(hh);
            return {
              extensions: [rh],
              connect(hh) {
                if (bh) {
                  const Bh = bh.map((hh => jh.of({
                    playerId: hh.playerId,
                    playerName: hh.playerName,
                    colour: hh.colour,
                    anchor: hh.anchor,
                    head: hh.head,
                    lastMoved: Date.now()
                  })));
                  Bh.length > 0 && hh.dispatch({
                    effects: Bh
                  })
                }
                const xh = Sh.i.subscribe("codeCollab", (bh => {
                    if (bh.docKey === Bh)
                      if (bh.type === lh.e.RemoteCursor) hh.dispatch({
                        effects: jh.of({
                          playerId: bh.playerId,
                          playerName: bh.playerName,
                          colour: bh.colour,
                          anchor: bh.anchor,
                          head: bh.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (bh.type === lh.e.Presence) {
                      const Bh = JSON.parse(bh.peers),
                        xh = new Set(Bh.map((hh => hh.playerId))),
                        Vh = hh.state.field(rh),
                        kh = [];
                      for (const [hh] of Vh.cursors) xh.has(hh) || kh.push(eh.of(hh));
                      kh.length > 0 && hh.dispatch({
                        effects: kh
                      })
                    }
                  })),
                  Vh = setInterval((() => {
                    hh.dom.isConnected ? hh.dispatch({
                      effects: Gh.of(Date.now())
                    }) : clearInterval(Vh)
                  }), Dh);
                return () => {
                  Sh.i.unsubscribe(xh), clearInterval(Vh)
                }
              }
            }
          }(Rh.docKey, Rh.existingCursors);
          vh.push(...hh.extensions), Cb.current = hh.connect
        } else Cb.current = null;
        return vh
      }), [bh, nb, yh, Wb, Tb, ab, Eh, hb, bb, Wh, Ob, vb, Lb, pb, Ib, Rb]);
      if (!nb || !Uh && !hb) return (0, sB.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, sB.jsx)(Kh.c, {})
      });
      const qb = hb ? `plugin-${hb}-${null!==bb&&void 0!==bb?bb:"index.ts"}` : Uh ? `collab-${Uh.clientID}` : `local-${bh}`;
      return (0, sB.jsx)(kh.u, {
        value: hb ? null !== Bb && void 0 !== Bb ? Bb : "" : Bh,
        onChange: vh,
        extensions: Fb,
        className: "CodeEditorContent",
        theme: Ph ? Ab : "dark",
        editable: Wh && !hb,
        basicSetup: Bx,
        onCreateEditor: hh => {
          var bh;
          fb.current = hh, wb.current = null !== (bh = null === Uh || void 0 === Uh ? void 0 : Uh.clientID) && void 0 !== bh ? bh : null, gb(hh), lb.current && lb.current(), Cb.current && (lb.current = Cb.current(hh))
        }
      }, qb)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);