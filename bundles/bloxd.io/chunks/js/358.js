export const id = 358;
export const ids = [358];
export const modules = {
  55093: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Ga
    });
    var aZ = QZ(55095),
      sZ = QZ(55146),
      GZ = QZ(55153),
      pZ = QZ(74),
      yZ = QZ(92),
      rZ = QZ(55166),
      NZ = QZ(55169),
      gZ = QZ(8347),
      IZ = QZ(55178),
      CZ = QZ(2593),
      KZ = QZ(55184),
      vZ = QZ(55206),
      uZ = QZ.n(vZ),
      qZ = QZ(55156),
      zZ = QZ(55158),
      hZ = QZ(1923),
      oZ = QZ(43052),
      nZ = QZ(764),
      JZ = QZ(4571),
      cZ = QZ(42202),
      bZ = QZ(1900),
      AZ = QZ(472),
      WZ = QZ(1552),
      SZ = QZ(55256),
      LZ = QZ(55100),
      eZ = QZ(55104),
      MZ = QZ(2637),
      XZ = QZ(3493),
      dZ = QZ(23),
      EZ = QZ(1428),
      tZ = QZ(43138);
    const iZ = 1e4,
      HZ = 250,
      PZ = 250;
    var UZ = QZ(55130);
    const kZ = 50,
      VZ = 100;
    const DZ = 2e3,
      YZ = LZ.E.define(),
      OZ = LZ.E.define(),
      FZ = LZ.E.define();
    class TZ extends eZ.q {
      constructor(ZZ, fZ, QZ) {
        super(), this.colour = ZZ, this.playerName = fZ, this.showName = QZ
      }
      toDOM() {
        const ZZ = document.createElement("span");
        ZZ.className = "cm-remote-cursor-wrapper", ZZ.style.borderLeftColor = this.colour;
        const fZ = document.createElement("span");
        if (fZ.className = "cm-remote-cursor", fZ.style.borderLeftColor = this.colour, ZZ.appendChild(fZ), this.showName) {
          const fZ = document.createElement("span");
          fZ.className = "cm-remote-cursor-name", fZ.style.backgroundColor = this.colour, fZ.textContent = this.playerName, ZZ.appendChild(fZ)
        }
        return ZZ
      }
      eq(ZZ) {
        return this.colour === ZZ.colour && this.playerName === ZZ.playerName && this.showName === ZZ.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function RZ(ZZ, fZ) {
      const QZ = [],
        aZ = [];
      for (const [, pZ] of ZZ) {
        const ZZ = fZ - pZ.lastMoved < DZ;
        if (QZ.push({
            pos: pZ.head,
            decoration: eZ.c.widget({
              widget: new TZ(pZ.colour, pZ.playerName, ZZ),
              side: 1
            })
          }), pZ.anchor !== pZ.head) {
          const ZZ = Math.min(pZ.anchor, pZ.head),
            fZ = Math.max(pZ.anchor, pZ.head);
          aZ.push({
            from: ZZ,
            to: fZ,
            decoration: eZ.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${pZ.colour}33`
              }
            })
          })
        }
      }
      const sZ = new LZ.A,
        GZ = [];
      for (const pZ of QZ) GZ.push({
        bias: 1,
        deco: pZ.decoration,
        from: pZ.pos,
        to: pZ.pos
      });
      for (const pZ of aZ) GZ.push({
        bias: 0,
        deco: pZ.decoration,
        from: pZ.from,
        to: pZ.to
      });
      GZ.sort(((ZZ, fZ) => ZZ.from - fZ.from || ZZ.deco.startSide - fZ.deco.startSide || ZZ.bias - fZ.bias));
      for (const pZ of GZ) sZ.add(pZ.from, pZ.to, pZ.deco);
      return sZ.finish()
    }
    const mZ = LZ.G.define({
      create: () => ({
        cursors: new Map,
        ma: eZ.c.none
      }),
      update(ZZ, fZ) {
        let QZ = ZZ.cursors,
          aZ = !1;
        if (fZ.docChanged) {
          const ZZ = new Map;
          for (const [aZ, sZ] of QZ) ZZ.set(aZ, {
            ...sZ,
            anchor: fZ.changes.mapPos(sZ.anchor, 1),
            head: fZ.changes.mapPos(sZ.head, 1)
          });
          QZ = ZZ, aZ = !0
        }
        for (const sZ of fZ.effects)
          if (sZ.is(YZ)) {
            if (!Number.isInteger(sZ.value.anchor) || !Number.isInteger(sZ.value.head)) {
              console.warn(`Code Editor: ignored player ${sZ.value.playerId}'s cursor at ${sZ.value.anchor}-${sZ.value.head}`);
              continue
            }
            const GZ = fZ.state.doc.length,
              pZ = {
                ...sZ.value,
                anchor: Math.min(sZ.value.anchor, GZ),
                head: Math.min(sZ.value.head, GZ)
              };
            QZ === ZZ.cursors && (QZ = new Map(QZ)), QZ.set(pZ.playerId, pZ), aZ = !0
          } else sZ.is(OZ) ? QZ.has(sZ.value) && (QZ === ZZ.cursors && (QZ = new Map(QZ)), QZ.delete(sZ.value), aZ = !0) : sZ.is(FZ) && (aZ = !0);
        return aZ ? {
          cursors: QZ,
          ma: RZ(QZ, Date.now())
        } : ZZ
      },
      provide: ZZ => eZ.i.ma.from(ZZ, (ZZ => ZZ.ma))
    });
    const lZ = LZ.E.define(),
      xZ = eZ.c.mark({
        class: "CodeInsertFlash"
      }),
      wZ = LZ.G.define({
        create: () => eZ.c.none,
        update(ZZ, fZ) {
          let QZ = ZZ.map(fZ.changes);
          for (const aZ of fZ.effects) aZ.is(lZ) && (QZ = aZ.value ? eZ.c.set(xZ.range(aZ.value.from, aZ.value.to)) : eZ.c.none);
          return QZ
        },
        provide: ZZ => eZ.i.ma.from(ZZ)
      }),
      jZ = LZ.G.define({
        create: () => !1,
        update: (ZZ, fZ) => ZZ || void 0 !== fZ.annotation(LZ.K.userEvent) && !fZ.annotation(LZ.K.remote)
      }),
      BZ = [wZ, jZ];

    function Zf(ZZ) {
      return ZZ.field(jZ)
    }
    const ff = LZ.E.define(),
      Qf = ["CodeLineFlash", "CodeLineFlashAgain"].map((ZZ => eZ.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${ZZ} 1500ms ease-out`
        }
      }))),
      af = [LZ.G.define({
        create: () => eZ.c.none,
        update(ZZ, fZ) {
          let QZ = ZZ.map(fZ.changes);
          for (const aZ of fZ.effects)
            if (aZ.is(ff)) {
              const ZZ = Qf[QZ.iter().value === Qf[0] ? 1 : 0];
              QZ = null === aZ.value ? eZ.c.none : eZ.c.set(ZZ.range(aZ.value))
            } return QZ
        },
        provide: ZZ => eZ.i.ma.from(ZZ)
      }), eZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.timer = void 0
        }
        update(ZZ) {
          ZZ.transactions.some((ZZ => ZZ.effects.some((ZZ => ZZ.is(ff) && null !== ZZ.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: ff.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      sf = 3e4;

    function Gf(ZZ, fZ) {
      const QZ = (0, pZ.useRef)(null);
      (0, pZ.useEffect)((() => {
        var ZZ;
        (null === (ZZ = QZ.current) || void 0 === ZZ ? void 0 : ZZ.path) !== fZ && (QZ.current = null)
      }), [fZ]);
      const aZ = ZZ => {
        var aZ;
        const sZ = QZ.current;
        if (null === ZZ || void 0 === ZZ || !ZZ.dom.isConnected || !sZ || sZ.path !== fZ) return;
        QZ.current = null;
        const {
          ZC: pZ
        } = sZ;
        if (pZ && null !== pZ.text && performance.now() - pZ.at < sf) {
          const fZ = function(ZZ, fZ) {
            if (ZZ === fZ) return null;
            const QZ = Math.min(ZZ.length, fZ.length);
            let aZ = 0;
            for (; aZ < QZ && ZZ[aZ] === fZ[aZ];) aZ++;
            let sZ = 0;
            for (; sZ < QZ - aZ && ZZ[ZZ.length - 1 - sZ] === fZ[fZ.length - 1 - sZ];) sZ++;
            return {
              from: aZ,
              to: ZZ.length - sZ,
              insert: fZ.slice(aZ, fZ.length - sZ)
            }
          }(ZZ.state.doc.toString(), pZ.text);
          null !== fZ && ZZ.dispatch({
            changes: fZ,
            userEvent: pZ.placed ? "input" : void 0
          })
        }
        const {
          doc: yZ
        } = ZZ.state, rZ = yZ.line(Math.min(Math.max(sZ.line, 1), yZ.lines)), NZ = rZ.from + Math.min(null !== (aZ = sZ.column) && void 0 !== aZ ? aZ : 0, rZ.length), gZ = [GZ.d.scrollIntoView(NZ, {
          y: "center"
        }), ...pZ ? [] : [ff.of(rZ.from)]];
        ZZ.dispatch({
          selection: {
            anchor: NZ
          },
          effects: gZ,
          userEvent: null !== pZ && void 0 !== pZ && pZ.placed ? "select" : void 0
        }), !1 !== (null === pZ || void 0 === pZ ? void 0 : pZ.focused) && ZZ.focus()
      };
      return (0, bZ.i)("CodeEditorGoToLine", (fZ => {
        QZ.current = fZ, aZ(ZZ.current)
      })), (0, bZ.i)("CodeEditorKeepEdits", (() => {
        const aZ = ZZ.current;
        if (null === aZ || !aZ.dom.isConnected || null === fZ) return;
        const {
          doc: sZ,
          selection: GZ
        } = aZ.state, {
          head: pZ
        } = GZ.main, yZ = sZ.lineAt(pZ), rZ = {
          text: (0, SZ.k)(aZ.state).length > 0 ? sZ.toString() : null,
          at: performance.now(),
          focused: aZ.hasFocus,
          placed: Zf(aZ.state)
        };
        QZ.current = {
          path: fZ,
          line: yZ.number,
          column: pZ - yZ.from,
          ZC: rZ
        }
      })), ZZ => {
        var sZ;
        const GZ = QZ.current;
        !1 === (null === GZ || void 0 === GZ || null === (sZ = GZ.ZC) || void 0 === sZ ? void 0 : sZ.focused) && GZ.path === fZ || ZZ.focus(), aZ(ZZ)
      }
    }
    var pf = QZ(5822),
      yf = QZ(1509);

    function rf(ZZ, fZ) {
      const {
        t: QZ
      } = (0, yf.J)();
      (0, bZ.i)("CodeEditorInsertText", (aZ => {
        let {
          text: sZ,
          focus: GZ
        } = aZ;
        const pZ = ZZ.current,
          yZ = null !== pZ && void 0 !== pZ && pZ.dom.isConnected ? function(ZZ, fZ) {
            if (!Zf(ZZ)) return null;
            const {
              from: QZ,
              to: aZ
            } = ZZ.selection.main, sZ = QZ + fZ.length;
            return {
              changes: {
                from: QZ,
                to: aZ,
                insert: fZ
              },
              selection: {
                anchor: sZ
              },
              effects: [eZ.i.scrollIntoView(sZ, {
                y: "center"
              }), lZ.of({
                from: QZ,
                to: sZ
              })],
              userEvent: "input"
            }
          }(pZ.state, sZ) : null;
        null !== pZ && null !== yZ ? (pZ.dispatch(yZ), GZ && pZ.focus(), setTimeout((() => {
          pZ.dom.isConnected && pZ.dispatch({
            effects: lZ.of(null)
          })
        }), 1500)) : (0, pf.h)(sZ).then((() => {
          fZ({
            message: QZ("codeEditorWorld:pickCopied", {
              coords: sZ
            }),
            type: "success"
          })
        }), (ZZ => {
          console.error("Pick could not copy the coordinates", ZZ), fZ({
            message: QZ("codeEditorWorld:pickPlaceCursor", {
              coords: sZ
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Nf = QZ(43131);

    function gf(ZZ, fZ) {
      var QZ;
      if ("ExportDeclaration" === ZZ.name) {
        var aZ;
        const QZ = null !== (aZ = ZZ.getChild("FunctionDeclaration")) && void 0 !== aZ ? aZ : ZZ.getChild("VariableDeclaration");
        return QZ ? gf(QZ, fZ) : []
      }
      if ("FunctionDeclaration" === ZZ.name || "VariableDeclaration" === ZZ.name) return ZZ.getChildren("VariableDefinition");
      const sZ = "ExpressionStatement" === ZZ.name ? null === (QZ = ZZ.getChild("AssignmentExpression")) || void 0 === QZ ? void 0 : QZ.firstChild : null;
      return "VariableName" === (null === sZ || void 0 === sZ ? void 0 : sZ.name) ? [sZ] : "MemberExpression" === (null === sZ || void 0 === sZ ? void 0 : sZ.name) && "globalThis." === fZ(sZ.from, sZ.from + 11) && sZ.lastChild ? [sZ.lastChild] : []
    }
    var If = QZ(43030);
    const Cf = 3e3;

    function Kf(ZZ) {
      return ZZ >= 10 ? 5 * Math.round(ZZ / 5) : Math.max(1, Math.round(ZZ))
    }

    function vf(ZZ) {
      return ZZ < 10 ? Math.round(10 * ZZ) / 10 : ZZ < 1e3 ? Math.round(ZZ) : 100 * Math.round(ZZ / 100)
    }

    function uf(ZZ) {
      const fZ = Math.floor(ZZ / 1e3);
      return fZ < 60 ? {
        unit: "s",
        count: fZ
      } : {
        unit: "min",
        count: Math.floor(fZ / 60)
      }
    }
    var qf = QZ(10066),
      zf = QZ(1559);

    function hf(ZZ, fZ) {
      return (0, yf.C)(zf.f.get().getCurrentLanguageCode(), ZZ, fZ)
    }

    function of() {
      return zf.f.get().getCurrentLanguageCode() === zf.c.ENGLISH ? qf.t : new Map
    }

    function nf(ZZ, fZ) {
      let {
        agoMs: QZ
      } = ZZ;
      if (null === QZ || QZ < 1e3) return fZ("codeEditorWhatRan:justNow");
      const {
        unit: aZ,
        count: sZ
      } = uf(QZ);
      return fZ("s" === aZ ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(sZ)
      })
    }

    function Jf(ZZ, fZ) {
      let {
        errors: QZ
      } = ZZ;
      return 1 === QZ ? fZ("codeEditorConsole:activityErrorsOne") : fZ("codeEditorConsole:activityErrors", {
        count: String(QZ)
      })
    }

    function bf(ZZ, fZ) {
      let {
        ms: QZ
      } = ZZ;
      const aZ = vf(QZ);
      return aZ < 1e3 ? fZ("codeEditorWhatRan:msTotal", {
        ms: String(aZ)
      }) : fZ("codeEditorWhatRan:secondsTotal", {
        seconds: (aZ / 1e3).toFixed(1)
      })
    }

    function Af(ZZ, fZ) {
      let QZ;
      return "waiting" === ZZ.state ? fZ("codeEditorWhatRan:notYet") : (QZ = "running" === ZZ.state ? fZ("codeEditorWhatRan:running", {
        count: String(Kf(ZZ.perSecond))
      }) : 1 === ZZ.runs ? fZ("codeEditorWhatRan:ranOnce", {
        ago: nf(ZZ, fZ)
      }) : fZ("codeEditorWhatRan:ranTimes", {
        count: String(ZZ.runs),
        ago: nf(ZZ, fZ)
      }), QZ = fZ("codeEditorWhatRan:withTotal", {
        label: QZ,
        total: bf(ZZ, fZ)
      }), ZZ.errors > 0 ? fZ("codeEditorWhatRan:withErrors", {
        label: QZ,
        errors: Jf(ZZ, fZ)
      }) : QZ)
    }

    function Wf(ZZ, fZ, QZ) {
      const aZ = QZ.get(ZZ);
      return void 0 === aZ ? fZ("codeEditorWhatRan:waitsForUnknown") : fZ("codeEditorWhatRan:waitsFor", {
        when: aZ
      })
    }
    const Sf = 1e3,
      Lf = 3e3,
      ef = LZ.E.define(),
      Mf = LZ.G.define({
        create: () => null,
        update(ZZ, fZ) {
          for (const QZ of fZ.effects) QZ.is(ef) && (ZZ = QZ.value);
          return ZZ
        }
      });

    function Xf(ZZ) {
      var fZ;
      return JSON.stringify(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.map((ZZ => {
        let {
          callback: fZ,
          state: QZ,
          runs: aZ,
          errors: sZ,
          ms: GZ,
          fresh: pZ,
          perSecond: yZ,
          agoMs: rZ
        } = ZZ;
        return [fZ, QZ, aZ, sZ, vf(GZ), pZ, Kf(yZ), null === rZ ? null : uf(rZ)]
      }))) && void 0 !== fZ ? fZ : null)
    }

    function df(ZZ) {
      var fZ;
      let {
        source: QZ,
        now: aZ
      } = ZZ;
      const {
        activity: sZ,
        runs: GZ
      } = QZ.getState();
      return null === sZ || "notStarted" === (null === (fZ = (0, Nf.g)(GZ)) || void 0 === fZ ? void 0 : fZ.verdict) ? null : function(ZZ, fZ) {
        const QZ = Math.max(1, ZZ.windowMs / 1e3);
        return ZZ.callbacks.filter((ZZ => {
          let {
            callback: fZ
          } = ZZ;
          return fZ !== If.i
        })).map((ZZ => {
          let {
            callback: aZ,
            runs: sZ,
            recentRuns: GZ,
            errors: pZ,
            ms: yZ,
            lastRanAt: rZ
          } = ZZ;
          const NZ = null === rZ ? null : Math.max(0, fZ - rZ),
            gZ = GZ / QZ;
          let IZ = "waiting";
          return null !== NZ && (IZ = gZ > 1 ? "running" : "ran"), {
            callback: aZ,
            state: IZ,
            runs: sZ,
            errors: pZ,
            ms: yZ,
            fresh: null !== NZ && NZ <= Cf,
            perSecond: gZ,
            agoMs: NZ
          }
        }))
      }(sZ, aZ())
    }

    function Ef(ZZ) {
      return eZ.m.fromClass(class {
        constructor(fZ) {
          this.view = fZ, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Xf(fZ.state.field(Mf)), this.unsubscribe = ZZ.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), Sf)
        }
        refresh() {
          let fZ = df(ZZ);
          const QZ = this.view.state.field(Mf);
          null === fZ && null !== QZ ? (this.clearedAt ??= ZZ.now(), ZZ.now() - this.clearedAt < Lf && (fZ = QZ)) : this.clearedAt = null;
          const aZ = Xf(fZ);
          aZ !== this.shown && (this.shown = aZ, this.view.dispatch({
            effects: ef.of(fZ)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class tf extends eZ.q {
      constructor(ZZ, fZ) {
        super(), this.text = ZZ, this.className = fZ
      }
      eq(ZZ) {
        return ZZ.text === this.text && ZZ.className === this.className
      }
      toDOM() {
        const ZZ = document.createElement("span");
        return ZZ.className = this.className, ZZ.textContent = this.text, ZZ
      }
    }
    class Hf extends eZ.q {
      constructor(ZZ, fZ) {
        super(), this.title = ZZ, this.text = fZ
      }
      eq(ZZ) {
        return ZZ.title === this.title && ZZ.text === this.text
      }
      toDOM() {
        const ZZ = document.createElement("div");
        ZZ.className = "WhatRanWaitingBox";
        const fZ = document.createElement("strong");
        return fZ.textContent = this.title, ZZ.append(fZ, ` ${this.text}`), ZZ
      }
    }

    function Pf(ZZ) {
      let {
        state: fZ,
        fresh: QZ,
        errors: aZ
      } = ZZ;
      return `WhatRan-${fZ}${QZ?" WhatRanFresh":""}${aZ>0?" WhatRanErrors":""}`
    }

    function Uf(ZZ, fZ) {
      let {
        translate: QZ,
        plainWords: aZ
      } = fZ;
      const sZ = ZZ.field(Mf);
      if (null === sZ) return eZ.c.none;
      const GZ = new Map(sZ.map((ZZ => [ZZ.callback, ZZ]))),
        pZ = (fZ, QZ) => ZZ.sliceDoc(fZ, QZ),
        yZ = aZ(),
        rZ = [];
      for (const {
          callback: NZ,
          from: gZ,
          to: IZ
        }
        of
        function(ZZ, fZ, QZ) {
          const aZ = new Map;
          for (let sZ = ZZ.topNode.firstChild; null !== sZ; sZ = sZ.nextSibling)
            for (const ZZ of gf(sZ, fZ)) {
              const GZ = fZ(ZZ.from, ZZ.to);
              QZ.has(GZ) && (aZ.delete(GZ), aZ.set(GZ, {
                callback: GZ,
                from: sZ.from,
                to: sZ.to
              }))
            }
          return [...aZ.values()]
        }((0, UZ.gb)(ZZ), pZ, new Set(GZ.keys()))) {
        const fZ = GZ.get(NZ),
          aZ = Pf(fZ),
          sZ = eZ.c.line({
            class: `WhatRanLine ${aZ}`
          }),
          pZ = ZZ.doc.lineAt(gZ),
          CZ = ZZ.doc.lineAt(IZ);
        for (let QZ = pZ.number; QZ <= CZ.number; QZ++) rZ.push(sZ.range(ZZ.doc.line(QZ).from));
        const KZ = new tf(Af(fZ, QZ), `WhatRanLabel ${aZ}`);
        if (rZ.push(eZ.c.widget({
            widget: KZ,
            side: 1
          }).range(pZ.to)), "waiting" === fZ.state) {
          const ZZ = new Hf(QZ("codeEditorWhatRan:waitingTitle"), Wf(NZ, QZ, yZ));
          rZ.push(eZ.c.widget({
            widget: ZZ,
            block: !0,
            side: 2
          }).range(pZ.to))
        }
      }
      return eZ.c.set(rZ, !0)
    }

    function kf(ZZ) {
      return LZ.G.define({
        create: fZ => Uf(fZ, ZZ),
        update: (fZ, QZ) => QZ.state.field(Mf) !== QZ.startState.field(Mf, !1) || QZ.docChanged || (0, UZ.gb)(QZ.state) !== (0, UZ.gb)(QZ.startState) ? Uf(QZ.state, ZZ) : fZ,
        provide: ZZ => eZ.i.ma.from(ZZ)
      })
    }
    var Vf = QZ(55137);
    const Df = "#e45649",
      Yf = "#383a42",
      Of = "#696c77",
      Ff = "#986801",
      Tf = "#e5e5e6",
      Rf = "#fafafa",
      mf = "#eaeaeb",
      lf = "#526fff",
      xf = eZ.i.theme({
        "&": {
          color: Yf,
          backgroundColor: Rf
        },
        ".cm-content": {
          caretColor: lf
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: lf
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Yf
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
          backgroundColor: Rf,
          color: Of,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Tf
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: mf
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: mf,
          borderBottomColor: mf
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Tf,
            color: Yf
          }
        }
      }, {
        dark: !1
      }),
      wf = UZ.d.define([{
        tag: Vf.l.keyword,
        color: "#a626a4"
      }, {
        tag: [Vf.l.name, Vf.l.deleted, Vf.l.character, Vf.l.propertyName, Vf.l.macroName],
        color: Df
      }, {
        tag: [Vf.l.function(Vf.l.variableName), Vf.l.labelName],
        color: "#4078f2"
      }, {
        tag: [Vf.l.color, Vf.l.constant(Vf.l.name), Vf.l.standard(Vf.l.name)],
        color: Ff
      }, {
        tag: [Vf.l.definition(Vf.l.name), Vf.l.separator],
        color: Yf
      }, {
        tag: [Vf.l.typeName, Vf.l.className, Vf.l.number, Vf.l.changed, Vf.l.annotation, Vf.l.modifier, Vf.l.self, Vf.l.namespace],
        color: "#c18401"
      }, {
        tag: [Vf.l.operator, Vf.l.operatorKeyword, Vf.l.url, Vf.l.escape, Vf.l.regexp, Vf.l.link, Vf.l.special(Vf.l.string)],
        color: "#0184bc"
      }, {
        tag: [Vf.l.meta, Vf.l.comment],
        color: Of
      }, {
        tag: Vf.l.strong,
        fontWeight: "bold"
      }, {
        tag: Vf.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: Vf.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Vf.l.link,
        color: Of,
        textDecoration: "underline"
      }, {
        tag: Vf.l.heading,
        fontWeight: "bold",
        color: Df
      }, {
        tag: [Vf.l.atom, Vf.l.bool, Vf.l.special(Vf.l.variableName)],
        color: Ff
      }, {
        tag: [Vf.l.processingInstruction, Vf.l.string, Vf.l.inserted],
        color: "#50a14f"
      }, {
        tag: Vf.l.invalid,
        color: "#000000"
      }]),
      jf = [xf, (0, UZ.db)(wf)];
    var Bf = QZ(43156),
      ZQ = QZ(55259);
    const fQ = GZ.h.define(),
      QQ = GZ.l.define({
        create: () => !1,
        update(ZZ, fZ) {
          for (const QZ of fZ.effects) QZ.is(fQ) && (ZZ = QZ.value);
          return ZZ
        }
      }),
      aQ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function sQ(ZZ, fZ) {
      return [QQ, GZ.p.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.onDown = ZZ => {
            const fZ = ZZ.target instanceof Element && null !== ZZ.target.closest(".cm-tooltip");
            0 !== ZZ.button || fZ || this.view.state.field(QQ) || this.view.dispatch({
              effects: fQ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(QQ) && this.view.dispatch({
              effects: fQ.of(!1)
            })
          }, ZZ.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), GZ.y.compute(["selection", QQ], (QZ => function(ZZ, fZ, QZ) {
        const aZ = ZZ.selection.main;
        return aZ.empty || ZZ.field(QQ) || ZZ.sliceDoc(aZ.from, aZ.to).trim().length < 2 ? null : {
          pos: aZ.from,
          above: !0,
          create: ZZ => {
            const aZ = document.createElement("div");
            aZ.className = "CodeSelectionActions", aZ.setAttribute("role", "toolbar"), aZ.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: sZ,
                label: GZ
              }
              of aQ) {
              if (!QZ && "explain" !== sZ) continue;
              const pZ = document.createElement("button");
              pZ.type = "button", pZ.textContent = GZ, "change" !== sZ && (pZ.title = ZQ.c, pZ.dataset.asksAi = "true"), pZ.addEventListener("mousedown", (ZZ => {
                ZZ.preventDefault()
              })), pZ.addEventListener("click", (() => {
                const QZ = ZZ.state.selection.main;
                if (QZ.empty) return;
                const aZ = {
                  action: sZ,
                  path: fZ,
                  fromLine: ZZ.state.doc.lineAt(QZ.from).number,
                  toLine: ZZ.state.doc.lineAt(QZ.to > QZ.from && ZZ.state.doc.lineAt(QZ.to).from === QZ.to ? QZ.to - 1 : QZ.to).number,
                  text: ZZ.state.sliceDoc(QZ.from, QZ.to)
                };
                dZ.l.jI("WorldCodeAiSelection", aZ), ZZ.dispatch({
                  selection: {
                    anchor: QZ.to
                  }
                })
              })), aZ.appendChild(pZ)
            }
            return {
              dom: aZ
            }
          }
        }
      }(QZ, ZZ, fZ)))]
    }
    var GQ = QZ(43122);
    const pQ = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      yQ = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function rQ(ZZ, fZ) {
      const QZ = ZZ[fZ];
      let aZ = "",
        sZ = !1,
        GZ = fZ + 1;
      for (; GZ < ZZ.length && ZZ[GZ] !== QZ && ("`" === QZ || "\n" !== ZZ[GZ]);)
        if ("\\" !== ZZ[GZ]) "`" === QZ && "$" === ZZ[GZ] && "{" === ZZ[GZ + 1] && (sZ = !0), sZ || (aZ += ZZ[GZ]), GZ++;
        else {
          var pZ;
          const fZ = null !== (pZ = ZZ[GZ + 1]) && void 0 !== pZ ? pZ : "";
          var yZ;
          sZ || (aZ += null !== (yZ = yQ[fZ]) && void 0 !== yZ ? yZ : fZ), GZ += 2
        } return {
        end: GZ + 1,
        text: aZ,
        dynamic: sZ
      }
    }

    function NQ(ZZ) {
      const fZ = [],
        QZ = new Map,
        aZ = [];
      let sZ = 1,
        GZ = 0;
      for (; GZ < ZZ.length;) {
        const yZ = ZZ[GZ];
        if ("\n" === yZ) sZ++, GZ++;
        else if ("/" === yZ && "/" === ZZ[GZ + 1]) GZ = ZZ.indexOf("\n", GZ), GZ = -1 === GZ ? ZZ.length : GZ;
        else if ("/" === yZ && "*" === ZZ[GZ + 1]) {
          const fZ = ZZ.indexOf("*/", GZ + 2),
            QZ = -1 === fZ ? ZZ.length : fZ + 2;
          sZ += ZZ.slice(GZ, QZ).split("\n").length - 1, GZ = QZ
        } else if ("'" === yZ || '"' === yZ || "`" === yZ) {
          const {
            end: fZ
          } = rQ(ZZ, GZ);
          sZ += ZZ.slice(GZ, fZ).split("\n").length - 1, GZ = fZ
        } else if ("{" === yZ) aZ.push(GZ++);
        else if ("}" === yZ) {
          const ZZ = aZ.pop();
          void 0 !== ZZ && QZ.set(ZZ, GZ), GZ++
        } else {
          var pZ;
          pQ.lastIndex = GZ;
          if (!(/[\w$.]/.test(null !== (pZ = ZZ[GZ - 1]) && void 0 !== pZ ? pZ : "") ? null : pQ.exec(ZZ))) {
            GZ++;
            continue
          }
          const QZ = pQ.lastIndex,
            aZ = ZZ[QZ],
            yZ = "'" === aZ || '"' === aZ || "`" === aZ ? rQ(ZZ, QZ).text : "";
          fZ.push({
            pos: GZ,
            line: sZ,
            literal: "" === yZ ? null : yZ
          }), GZ = QZ
        }
      }
      return {
        code: ZZ,
        logCalls: fZ,
        closingBrace: QZ
      }
    }

    function gQ(ZZ, fZ) {
      const QZ = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${aZ=fZ,aZ.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var aZ;
      const sZ = [...ZZ.matchAll(QZ)];
      if (1 !== sZ.length) return;
      const {
        index: GZ
      } = sZ[0];
      return {
        line: ZZ.slice(0, GZ).split("\n").length,
        index: GZ,
        end: GZ + sZ[0][0].length
      }
    }

    function IQ(ZZ, fZ) {
      var QZ;
      return null === (QZ = gQ(ZZ, fZ)) || void 0 === QZ ? void 0 : QZ.line
    }

    function CQ(ZZ, fZ) {
      const QZ = gQ(ZZ.code, fZ);
      if (!QZ) return;
      const aZ = ZZ.code.indexOf("\n", ZZ.code.indexOf("\n", QZ.end) + 1),
        sZ = -1 === aZ ? ZZ.code.length : aZ;
      for (const [GZ, pZ] of ZZ.closingBrace)
        if (GZ >= QZ.end && GZ < sZ) return {
          from: GZ,
          to: pZ
        }
    }

    function KQ(ZZ, fZ, QZ, aZ) {
      const sZ = new Map;
      for (const pZ of new Set([...aZ, QZ])) {
        const fZ = CQ(ZZ, pZ);
        fZ && sZ.set(pZ, fZ)
      }
      if (QZ !== If.i && !sZ.has(QZ)) return;
      const GZ = ZZ.logCalls.filter((ZZ => {
        if (null !== ZZ.literal && !fZ.startsWith(`"${ZZ.literal}`)) return !1;
        for (const [fZ, aZ] of sZ)
          if (fZ !== QZ && ZZ.pos > aZ.from && ZZ.pos < aZ.to) return !1;
        return !0
      }));
      return 1 === GZ.length ? GZ[0].line : void 0
    }

    function vQ(ZZ) {
      var fZ;
      const QZ = ZZ.runs.at(-1);
      return "pending" === (null === QZ || void 0 === QZ ? void 0 : QZ.verdict) ? null : null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : 0
    }

    function uQ(ZZ, fZ) {
      return "notStarted" === ZZ.kind || "notStarted" !== (null === fZ || void 0 === fZ ? void 0 : fZ.verdict) && ("error" === ZZ.kind || "log" === ZZ.kind)
    }

    function qQ(ZZ, fZ, QZ) {
      const aZ = (0, If.n)(ZZ.kind);
      return {
        line: fZ,
        kind: aZ ? "error" : "log",
        anchor: QZ,
        ...void 0 !== ZZ.callback ? {
          callback: ZZ.callback
        } : {},
        text: aZ ? (0, GQ.b)(ZZ.text).text : ZZ.text,
        raw: ZZ.text,
        count: ZZ.count,
        lastAt: ZZ.lastAt,
        emptyValue: aZ && /\b(?:undefined|null)\b/.test(ZZ.text),
        entryIds: [ZZ.id]
      }
    }

    function zQ(ZZ) {
      return ("error" === ZZ.kind ? 2 : 0) + ("line" === ZZ.anchor ? 1 : 0)
    }

    function hQ(ZZ, fZ, QZ, aZ) {
      var sZ;
      const GZ = ZZ.runs.at(-1),
        pZ = null !== (sZ = null === GZ || void 0 === GZ ? void 0 : GZ.callbacks) && void 0 !== sZ ? sZ : [],
        yZ = new Map,
        rZ = ZZ => {
          const fZ = yZ.get(ZZ.line);
          yZ.set(ZZ.line, fZ ? function(ZZ, fZ) {
            const [QZ, aZ] = zQ(fZ) > zQ(ZZ) || zQ(fZ) === zQ(ZZ) && fZ.lastAt >= ZZ.lastAt ? [fZ, ZZ] : [ZZ, fZ];
            return {
              ...QZ,
              count: QZ.kind === aZ.kind ? QZ.count + aZ.count : QZ.count,
              lastAt: Math.max(QZ.lastAt, aZ.lastAt),
              entryIds: [...QZ.entryIds, ...aZ.entryIds]
            }
          }(fZ, ZZ) : ZZ)
        };
      let NZ;
      for (const gZ of function(ZZ) {
          const fZ = vQ(ZZ);
          return ZZ.entries.filter((ZZ => ZZ.runId === fZ))
        }(ZZ)) {
        if (!uQ(gZ, GZ) || !((0, If.n)(gZ.kind) ? aZ.errors : aZ.logs)) continue;
        if (gZ.location) {
          gZ.location.path === fZ && rZ(qQ(gZ, gZ.location.line, "line"));
          continue
        }
        const ZZ = gZ.codeBlock && fZ === Bf.d ? If.i : gZ.callback;
        if (void 0 === ZZ) continue;
        if ("log" === gZ.kind) {
          NZ ??= NQ(QZ);
          const fZ = KQ(NZ, gZ.text, ZZ, pZ);
          void 0 !== fZ && rZ(qQ(gZ, fZ, "line"));
          continue
        }
        const sZ = ZZ === If.i ? void 0 : IQ(QZ, ZZ);
        void 0 !== sZ && rZ(qQ(gZ, sZ, "callback"))
      }
      return [...yZ.values()].sort(((ZZ, fZ) => ZZ.line - fZ.line))
    }

    function oQ(ZZ, fZ) {
      return (0, yf.C)(zf.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ZZ}`, fZ)
    }

    function nQ(ZZ, fZ, QZ) {
      const aZ = document.createElement(ZZ);
      return aZ.className = fZ, QZ.appendChild(aZ), aZ
    }
    class JQ {
      constructor(ZZ) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const fZ = nQ("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = nQ("strong", "cm-codeNotePopoverTitle", fZ);
        const QZ = nQ("button", "cm-codeNotePopoverClose", fZ);
        QZ.type = "button", QZ.textContent = "\xd7", QZ.setAttribute("aria-label", oQ("close")), QZ.addEventListener("mousedown", (ZZ => {
          ZZ.preventDefault()
        })), QZ.addEventListener("click", ZZ), this.value = nQ("pre", "cm-codeNotePopoverValue", this.dom), this.count = nQ("div", "cm-codeNotePopoverCount", this.dom), this.where = nQ("div", "cm-codeNotePopoverWhere", this.dom), this.stale = nQ("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = oQ("stale"), this.raw = nQ("details", "cm-codeNotePopoverRaw", this.dom), nQ("summary", "", this.raw).textContent = oQ("raw"), this.rawText = nQ("pre", "", this.raw)
      }
      show(ZZ) {
        var fZ;
        const QZ = "error" === ZZ.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", QZ), this.title.textContent = QZ ? ZZ.text : oQ("logTitle"), this.value.hidden = QZ, this.value.textContent = QZ ? "" : ZZ.text, this.count.hidden = ZZ.count < 2, this.count.textContent = oQ(QZ ? "happened" : "printed", {
          count: String(ZZ.count)
        }), this.where.textContent = oQ(function(ZZ) {
          return "log" === ZZ.kind ? "whereLog" : "callback" === ZZ.anchor ? "whereCallback" : ZZ.emptyValue ? "whereEmpty" : "whereLine"
        }(ZZ), {
          callback: null !== (fZ = ZZ.callback) && void 0 !== fZ ? fZ : ""
        }), this.stale.hidden = !ZZ.stale, this.raw.hidden = !QZ || ZZ.raw === ZZ.text, this.rawText.textContent = ZZ.raw
      }
    }
    const cQ = 3,
      bQ = 250,
      AQ = new WeakMap,
      WQ = LZ.E.define(),
      SQ = LZ.E.define();

    function LQ(ZZ, fZ, QZ) {
      return fZ.notes.flatMap((aZ => {
        const sZ = function(ZZ, fZ, QZ) {
          if (QZ < 1 || QZ > ZZ.lines) return null;
          const {
            from: aZ,
            to: sZ
          } = ZZ.line(QZ);
          return {
            pos: fZ.mapPos(aZ, 1),
            stale: !1 !== fZ.touchesRange(aZ, sZ)
          }
        }(fZ.ran, fZ.changes, aZ.line);
        return sZ ? [{
          ...aZ,
          path: ZZ,
          lineNow: QZ.lineAt(sZ.pos).number,
          stale: sZ.stale || fZ.lostEdits
        }] : []
      }))
    }

    function eQ(ZZ) {
      return JSON.stringify(ZZ.map((ZZ => {
        let {
          line: fZ,
          kind: QZ,
          anchor: aZ,
          count: sZ,
          text: GZ
        } = ZZ;
        return [fZ, QZ, aZ, sZ, GZ]
      })))
    }
    class MQ extends eZ.q {
      constructor(ZZ, fZ) {
        super(), this.note = ZZ, this.toggle = fZ
      }
      eq(ZZ) {
        const [fZ, QZ] = [this.note, ZZ.note];
        return fZ.line === QZ.line && fZ.kind === QZ.kind && fZ.anchor === QZ.anchor && fZ.text === QZ.text && fZ.count === QZ.count && fZ.stale === QZ.stale
      }
      toDOM() {
        const {
          note: ZZ
        } = this, fZ = document.createElement("span");
        fZ.className = `cm-codeNoteChip cm-codeNote-${ZZ.kind}`, fZ.classList.toggle("cm-codeNoteSomewhere", "callback" === ZZ.anchor), fZ.classList.toggle("cm-codeNoteStale", ZZ.stale), fZ.setAttribute("role", "button"), fZ.title = ZZ.text;
        const QZ = document.createElement("span");
        if (QZ.className = "cm-codeNoteChipText", QZ.textContent = function(ZZ) {
            return "log" === ZZ.kind ? ZZ.text : (0, GQ.b)(ZZ.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(ZZ), fZ.appendChild(QZ), ZZ.count > 1) {
          const QZ = document.createElement("span");
          QZ.className = "cm-codeNoteChipCount", QZ.textContent = `\xd7${ZZ.count}`, fZ.appendChild(QZ)
        }
        return fZ.addEventListener("mousedown", (ZZ => {
          ZZ.preventDefault()
        })), fZ.addEventListener("click", (() => {
          this.toggle(ZZ.line)
        })), fZ
      }
    }
    class XQ extends eZ.l {
      constructor(ZZ) {
        super(), this.note = ZZ
      }
      eq(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, pZ;
        return (null === (fZ = this.note) || void 0 === fZ ? void 0 : fZ.kind) === (null === (QZ = ZZ.note) || void 0 === QZ ? void 0 : QZ.kind) && (null === (aZ = this.note) || void 0 === aZ ? void 0 : aZ.anchor) === (null === (sZ = ZZ.note) || void 0 === sZ ? void 0 : sZ.anchor) && (null === (GZ = this.note) || void 0 === GZ ? void 0 : GZ.stale) === (null === (pZ = ZZ.note) || void 0 === pZ ? void 0 : pZ.stale)
      }
      toDOM() {
        const ZZ = document.createElement("span"),
          {
            note: fZ
          } = this;
        return ZZ.className = fZ ? `cm-codeNoteDot cm-codeNote-${fZ.kind}` : "cm-codeNoteDot", ZZ.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === fZ || void 0 === fZ ? void 0 : fZ.anchor)), ZZ.classList.toggle("cm-codeNoteStale", !0 === (null === fZ || void 0 === fZ ? void 0 : fZ.stale)), ZZ
      }
    }

    function dQ(ZZ, fZ, QZ) {
      var aZ;
      if (!fZ.errors && !fZ.logs) return [];
      const sZ = null !== (aZ = AQ.get(QZ)) && void 0 !== aZ ? aZ : new Map;
      AQ.set(QZ, sZ);
      const GZ = LZ.G.define({
          create(aZ) {
            const GZ = QZ.getState(),
              pZ = vQ(GZ),
              yZ = sZ.get(ZZ),
              rZ = {
                ran: aZ.doc,
                changes: LZ.ChangeSet.empty(aZ.doc.length),
                lostEdits: !1
              };
            let NZ = rZ;
            yZ && yZ.runKey === pZ && (NZ = yZ.changes.apply(yZ.ran).eq(aZ.doc) ? yZ : {
              ...rZ,
              lostEdits: !0
            });
            const gZ = null === pZ ? [] : hQ(GZ, ZZ, NZ.ran.toString(), fZ),
              IZ = {
                runKey: pZ,
                ran: NZ.ran,
                changes: NZ.changes,
                lostEdits: NZ.lostEdits,
                notes: gZ,
                openLine: null
              };
            return {
              ...IZ,
              placed: LQ(ZZ, IZ, aZ.doc)
            }
          },
          update(fZ, QZ) {
            let aZ = fZ;
            QZ.docChanged && (aZ = {
              ...aZ,
              changes: aZ.changes.compose(QZ.changes)
            });
            for (const ZZ of QZ.effects)
              if (ZZ.is(WQ)) {
                const {
                  runKey: fZ,
                  notes: sZ
                } = ZZ.value, GZ = fZ !== aZ.runKey;
                GZ && null !== aZ.runKey && (aZ = {
                  ...aZ,
                  ran: QZ.state.doc,
                  changes: LZ.ChangeSet.empty(QZ.state.doc.length),
                  lostEdits: !1
                }), aZ = {
                  ...aZ,
                  runKey: fZ,
                  notes: sZ,
                  openLine: GZ ? null : aZ.openLine
                }
              } else ZZ.is(SQ) && (aZ = {
                ...aZ,
                openLine: ZZ.value
              });
            return aZ === fZ ? fZ : {
              ...aZ,
              placed: LQ(ZZ, aZ, QZ.state.doc)
            }
          },
          provide: ZZ => eZ.lb.compute([ZZ], (fZ => {
            const {
              openLine: QZ,
              placed: aZ
            } = fZ.field(ZZ), sZ = aZ.find((ZZ => ZZ.line === QZ));
            return sZ ? {
              pos: fZ.doc.line(sZ.lineNow).to,
              above: !1,
              create: yZ(sZ.line)
            } : null
          }))
        }),
        pZ = new Map;

      function yZ(ZZ) {
        let fZ = pZ.get(ZZ);
        return fZ || (fZ = fZ => {
          const QZ = new JQ((() => {
              fZ.dispatch({
                effects: SQ.of(null)
              })
            })),
            aZ = fZ => {
              const aZ = fZ.field(GZ).placed.find((fZ => fZ.line === ZZ));
              aZ && QZ.show(aZ)
            };
          return aZ(fZ.state), {
            dom: QZ.dom,
            update: ZZ => {
              aZ(ZZ.state)
            }
          }
        }, pZ.set(ZZ, fZ)), fZ
      }
      const rZ = eZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.ma = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ZZ => {
            const fZ = this.view.state.field(GZ).openLine;
            this.view.dispatch({
              effects: SQ.of(fZ === ZZ ? null : ZZ)
            })
          }, this.ma = this.chips(), this.unsubscribe = QZ.subscribe((() => {
            this.schedule()
          }))
        }
        update(fZ) {
          const QZ = fZ.state.field(GZ);
          (fZ.docChanged || fZ.viewportChanged || fZ.startState.field(GZ) !== QZ) && (this.ma = this.chips()), fZ.docChanged && this.schedule(), sZ.set(ZZ, QZ)
        }
        destroy() {
          var ZZ;
          window.clearTimeout(null !== (ZZ = this.timer) && void 0 !== ZZ ? ZZ : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: ZZ
          } = this.view, fZ = [... function(ZZ, fZ, QZ) {
            const aZ = ZZ.filter(fZ).sort(((ZZ, fZ) => zQ(fZ) - zQ(ZZ) || ZZ.line - fZ.line));
            return new Set(aZ.slice(0, QZ))
          }(ZZ.field(GZ).placed, (fZ => {
            const {
              from: QZ,
              to: aZ
            } = ZZ.doc.line(fZ.lineNow);
            return this.view.ofZ.some((ZZ => ZZ.from <= aZ && ZZ.to >= QZ))
          }), cQ)].map((fZ => eZ.c.widget({
            widget: new MQ(fZ, this.toggle),
            side: 1
          }).range(ZZ.doc.line(fZ.lineNow).to)));
          return eZ.c.set(fZ, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), bQ))
        }
        refresh() {
          const aZ = QZ.getState(),
            sZ = vQ(aZ),
            pZ = this.view.state.field(GZ),
            yZ = sZ !== pZ.runKey && null !== pZ.runKey ? this.view.state.doc : pZ.ran,
            rZ = null === sZ ? [] : hQ(aZ, ZZ, yZ.toString(), fZ);
          sZ === pZ.runKey && eQ(rZ) === eQ(pZ.notes) || this.view.dispatch({
            effects: WQ.of({
              runKey: sZ,
              notes: rZ
            })
          })
        }
      }, {
        provide: ZZ => eZ.i.ma.of((fZ => {
          var QZ, aZ;
          return null !== (QZ = null === (aZ = fZ.plugin(ZZ)) || void 0 === aZ ? void 0 : aZ.ma) && void 0 !== QZ ? QZ : eZ.c.none
        }))
      });
      return [GZ, rZ, (0, eZ.D)({
        class: "cm-codeNotesGutter",
        markers: ZZ => {
          const {
            doc: fZ
          } = ZZ.state, QZ = ZZ.state.field(GZ).placed.map((ZZ => new XQ(ZZ).range(fZ.line(ZZ.lineNow).from)));
          return LZ.B.of(QZ, !0)
        },
        initialSpacer: () => new XQ(null),
        domEventHandlers: {
          mousedown: (ZZ, fZ, QZ) => {
            const aZ = ((ZZ, fZ) => {
              const {
                placed: QZ,
                openLine: aZ
              } = ZZ.state.field(GZ), sZ = QZ.find((ZZ => ZZ.lineNow === fZ));
              return !!sZ && (ZZ.dispatch({
                effects: SQ.of(aZ === sZ.line ? null : sZ.line)
              }), !0)
            })(ZZ, ZZ.state.doc.lineAt(fZ.from).number);
            return aZ && QZ.preventDefault(), aZ
          }
        }
      })]
    }
    var EQ = QZ(43101);

    function tQ(ZZ, fZ, QZ) {
      const aZ = QZ || "\n",
        sZ = ZZ.getSourceFile(fZ);
      (null === sZ || void 0 === sZ ? void 0 : sZ.text) !== aZ && (sZ && ZZ.deleteFile(fZ), ZZ.createFile(fZ, aZ))
    }
    const iQ = new WeakMap;

    function HQ(ZZ, fZ) {
      let QZ;
      const aZ = new Map;
      return sZ => {
        var GZ, pZ, yZ;
        null === (GZ = QZ) || void 0 === GZ || GZ.disconnect(), QZ = new UQ;
        const rZ = QZ.whenVisible,
          NZ = ZZ.languageService.getCompletionsAtPosition(fZ, sZ.pos, {}),
          gZ = ZZ.getSourceFile(fZ);
        if (!NZ) return {
          from: sZ.pos,
          options: []
        };
        let IZ = null !== (pZ = null === (yZ = NZ.optionalReplacementSpan) || void 0 === yZ ? void 0 : yZ.start) && void 0 !== pZ ? pZ : sZ.pos;
        if (!NZ.optionalReplacementSpan) {
          const ZZ = sZ.state.doc.sliceString(0, sZ.pos);
          for (; IZ > 0 && /[\w$]/.test(ZZ[IZ - 1]);) IZ--
        }
        const CZ = NZ.entries.filter((ZZ => ZZ.kind !== uZ().ScriptElementKind.warning));
        return {
          from: IZ,
          options: CZ.map((QZ => {
            var GZ, pZ, yZ, NZ;
            const CZ = null !== (GZ = null === (pZ = QZ.replacementSpan) || void 0 === pZ ? void 0 : pZ.start) && void 0 !== GZ ? GZ : IZ,
              KZ = QZ.replacementSpan ? QZ.replacementSpan.start + QZ.replacementSpan.length : sZ.pos,
              vZ = null !== (yZ = QZ.insertText) && void 0 !== yZ ? yZ : QZ.name;
            let qZ;
            const zZ = () => (qZ || ZZ.getSourceFile(fZ) !== gZ || (qZ = ZZ.languageService.getCompletionEntryDetails(fZ, sZ.pos, QZ.name, {}, QZ.source, {}, QZ.data)), qZ),
              hZ = {
                label: QZ.name,
                info: () => {
                  var ZZ;
                  const fZ = uZ().displayPartsToString(null === (ZZ = zZ()) || void 0 === ZZ ? void 0 : ZZ.documentation);
                  return fZ ? document.createTextNode(fZ) : null
                },
                apply: ZZ => {
                  ZZ.dispatch({
                    changes: {
                      from: CZ,
                      to: KZ,
                      insert: vZ
                    },
                    selection: {
                      anchor: CZ + vZ.length
                    }
                  })
                }
              };
            return iQ.set(hZ, {
              details: zZ,
              whenVisible: rZ,
              knownType: aZ,
              typeKey: `${QZ.name}\0${null!==(NZ=QZ.source)&&void 0!==NZ?NZ:""}`
            }), hZ
          }))
        }
      }
    }
    const PQ = {
      position: 80,
      render(ZZ) {
        const fZ = iQ.get(ZZ);
        if (!fZ) return null;
        const QZ = document.createElement("span");
        return QZ.className = "cm-completionDetail", QZ.textContent = fZ.knownType.get(fZ.typeKey) || "\xa0", fZ.whenVisible(QZ, (() => {
          const ZZ = fZ.details();
          if (ZZ) {
            const aZ = uZ().displayPartsToString(ZZ.displayParts);
            fZ.knownType.set(fZ.typeKey, aZ), QZ.textContent = aZ || "\xa0"
          }
        })), QZ
      }
    };
    class UQ {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ZZ => {
          for (const aZ of ZZ) {
            var fZ, QZ;
            if (aZ.isIntersecting) null === (fZ = this.observer) || void 0 === fZ || fZ.unobserve(aZ.target), null === (QZ = this.callbacks.get(aZ.target)) || void 0 === QZ || QZ()
          }
        })), this.whenVisible = (ZZ, fZ) => {
          this.observer ? (this.callbacks.set(ZZ, fZ), this.observer.observe(ZZ)) : fZ()
        }
      }
      disconnect() {
        var ZZ;
        null === (ZZ = this.observer) || void 0 === ZZ || ZZ.disconnect()
      }
    }
    var kQ = QZ(1395);
    const VQ = new Set(["(", "{", "[", "<"]),
      DQ = new Set([")", "}", "]", ">"]),
      YQ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function OQ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function QZ(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const aZ = [];
        for (const sZ of ZZ) {
          let ZZ;
          ZZ = "punctuation" === sZ.kind ? YQ.text : "parameterName" === sZ.kind ? YQ.parameterName : fZ, aZ.push({
            str: sZ.text,
            style: {
              color: ZZ,
              opacity: QZ ? .5 : void 0
            }
          })
        }
        return aZ
      }
      const aZ = [];
      if (aZ.push(...QZ(ZZ.prefixDisplayParts, YQ.text)), ZZ.parameters.length > 0) {
        aZ.push("\n");
        for (let sZ = 0; sZ < ZZ.parameters.length; sZ++) {
          const GZ = ZZ.parameters[sZ];
          aZ.push("\t"), aZ.push(...QZ(GZ.displayParts, YQ.parameter, null !== fZ && sZ !== fZ)), aZ.push("\n")
        }
      }
      return aZ.push(...QZ(ZZ.suffixDisplayParts, YQ.suffix)), ZZ.documentation && (aZ.push("\n\n"), aZ.push(...QZ(ZZ.documentation, YQ.docs))), aZ
    }
    var FQ = function(ZZ) {
      return ZZ[ZZ.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ZZ[ZZ.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ZZ
    }(FQ || {});
    const TQ = new Set([FQ.DuplicateIdentifier]),
      RQ = new Set([FQ.VariableDefinedElsewhere]),
      mQ = new Set([]),
      lQ = "/index.js";

    function xQ(ZZ) {
      return "/" + ZZ
    }

    function wQ(ZZ) {
      return !!ZZ && ((0, JZ.q)(ZZ) || (0, JZ.m)(ZZ))
    }

    function jQ(ZZ, fZ, QZ) {
      return () => {
        let aZ = [...fZ.languageService.getSemanticDiagnostics(QZ), ...fZ.languageService.getSyntacticDiagnostics(QZ)];
        return aZ = aZ.filter((ZZ => !(0, AZ.I)(ZZ.start) && !(0, AZ.I)(ZZ.length) && !TQ.has(ZZ.code))), ZZ || (aZ = aZ.filter((ZZ => !RQ.has(ZZ.code)))), aZ.map((ZZ => ({
          from: ZZ.start,
          to: ZZ.start + ZZ.length,
          message: "string" === typeof ZZ.messageText ? ZZ.messageText : ZZ.messageText.messageText,
          severity: mQ.has(ZZ.code) ? "warning" : "error"
        })))
      }
    }

    function BQ(ZZ) {
      return fZ => {
        const QZ = document.createElement("div");
        QZ.className = "CodeEditorTooltip";
        let aZ = !1;
        return queueMicrotask((() => {
          aZ || (yZ.render((0, kQ.jsx)(CZ.c, {
            text: ZZ
          }), QZ), fZ.requestMeasure())
        })), {
          dom: QZ,
          destroy() {
            aZ = !0, queueMicrotask((() => {
              yZ.unmountComponentAtNode(QZ)
            }))
          }
        }
      }
    }

    function Za(ZZ, fZ, QZ) {
      return aZ => {
        var sZ;
        if (!fZ) return [];
        const GZ = null === (sZ = aZ.selection.PC[0]) || void 0 === sZ ? void 0 : sZ.head;
        if (void 0 === GZ) return [];
        const pZ = ZZ.languageService.getSignatureHelpItems(QZ, GZ, {});
        if (!pZ || !pZ.items.length) return [];
        const yZ = pZ.applicableSpan.start - pZ.items[0].prefixDisplayParts.map((ZZ => ZZ.text)).join("").length,
          rZ = pZ.applicableSpan.start,
          NZ = aZ.doc.lineAt(GZ),
          gZ = NZ.from,
          IZ = Math.min(NZ.to, GZ);
        let CZ, KZ;
        return yZ < gZ ? (CZ = gZ, KZ = IZ) : (CZ = yZ, KZ = rZ), [{
          pos: CZ,
          end: KZ,
          above: !1,
          create: BQ(OQ(pZ.items[0], pZ.argumentIndex))
        }]
      }
    }

    function fa(ZZ, fZ) {
      return (QZ, aZ, sZ) => {
        const GZ = ZZ.languageService.getQuickInfoAtPosition(fZ, aZ);
        if (!GZ) return [];
        const pZ = GZ.textSpan.start,
          yZ = GZ.textSpan.start + GZ.textSpan.length;
        if (aZ < pZ || aZ >= yZ) return [];
        if (GZ.kind === uZ().ScriptElementKind.memberFunctionElement || GZ.kind === uZ().ScriptElementKind.variableElement && "declare" === GZ.kindModifiers) {
          const ZZ = GZ.displayParts.findIndex((ZZ => "space" === ZZ.kind)); - 1 !== ZZ && (GZ.displayParts = GZ.displayParts.slice(ZZ));
          const fZ = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            QZ = GZ.displayParts.findIndex((ZZ => "punctuation" === ZZ.kind && "(" === ZZ.text)); - 1 !== QZ && (fZ.prefixDisplayParts = GZ.displayParts.slice(0, QZ + 1), GZ.displayParts = GZ.displayParts.slice(QZ + 1));
          const aZ = GZ.displayParts.findLastIndex((ZZ => "punctuation" === ZZ.kind && ")" === ZZ.text)); - 1 !== aZ && (fZ.suffixDisplayParts = GZ.displayParts.slice(aZ), GZ.displayParts = GZ.displayParts.slice(0, aZ));
          let sZ = 0,
            rZ = [];
          for (const pZ of GZ.displayParts)
            if (VQ.has(pZ.text) ? sZ++ : DQ.has(pZ.text) && sZ--, "lineBreak" !== pZ.kind) {
              if ("space" === pZ.kind) {
                if (0 === rZ.length) continue;
                rZ.push({
                  kind: "space",
                  text: " "
                })
              } else rZ.push(pZ);
              0 === sZ && "," === pZ.text && (fZ.parameters.push({
                displayParts: rZ
              }), rZ = [])
            } return rZ.length > 0 && fZ.parameters.push({
            displayParts: rZ
          }), fZ.documentation = GZ.documentation, [{
            pos: pZ,
            end: yZ,
            above: !0,
            create: BQ(OQ(fZ))
          }]
        }
        const rZ = [];
        for (const ZZ of GZ.displayParts) rZ.push({
          str: ZZ.text,
          style: {
            color: YQ.text
          }
        });
        if (GZ.documentation) {
          rZ.push("\n\n");
          for (const ZZ of GZ.documentation) rZ.push({
            str: ZZ.text,
            style: {
              color: YQ.docs
            }
          })
        }
        return [{
          pos: pZ,
          end: yZ,
          above: !0,
          create: BQ(rZ)
        }]
      }
    }
    const Qa = {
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
      semicolons: uZ().SemicolonPreference.Insert
    };
    const aa = GZ.h.define(),
      sa = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Ga(ZZ) {
      let {
        isLobbyCode: fZ,
        code: QZ,
        onChange: yZ,
        canEditCode: CZ,
        setTemporaryMessage: vZ,
        onEscape: AZ,
        showTooltips: TZ,
        lightMode: RZ,
        collabState: lZ,
        onRemoteDocChange: xZ,
        files: wZ,
        activePath: jZ,
        pluginName: Zf,
        pluginFile: ff,
        pluginSource: Qf,
        setActiveDocReplacer: sf,
        showAiHints: pf,
        canAiChangeCode: yf = CZ,
        consoleStore: Nf
      } = ZZ;
      const [gf, If] = (0, pZ.useState)(null), Cf = null === lZ || void 0 === lZ ? void 0 : lZ.version, Kf = null === lZ || void 0 === lZ ? void 0 : lZ.clientID, vf = (0, pZ.useRef)({
        isLobbyCode: fZ,
        files: wZ,
        code: QZ,
        activePath: jZ
      }), uf = (0, pZ.useRef)(xZ);
      uf.current = xZ;
      const qf = (0, pZ.useRef)(null),
        zf = (0, pZ.useRef)(lZ);
      zf.current = lZ;
      const nf = (0, pZ.useRef)(null),
        Jf = (0, pZ.useRef)(null),
        bf = (0, pZ.useRef)(null),
        Af = (0, pZ.useRef)(AZ);
      Af.current = AZ;
      const Wf = (0, pZ.useRef)(QZ);
      Wf.current = QZ;
      const Sf = (0, pZ.useRef)(Qf);
      Sf.current = Qf;
      const [Lf] = (0, EQ.r)(EQ.j), [ef] = (0, EQ.r)(EQ.m), [Xf] = (0, EQ.r)(EQ.q), tf = function(ZZ, fZ, QZ, aZ) {
        return QZ ? `/plugin-preview/${QZ}/${null!==aZ&&void 0!==aZ?aZ:"index.ts"}` : ZZ ? xQ(null !== fZ && void 0 !== fZ ? fZ : nZ.f) : lQ
      }(fZ, jZ, Zf, ff);
      (0, pZ.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ZZ,
            files: fZ,
            code: QZ,
            activePath: aZ
          } = vf.current, sZ = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: uZ().ModuleKind.ESNext,
            moduleResolution: uZ().ModuleResolutionKind.Bundler,
            target: uZ().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(oZ.e).map((ZZ => [ZZ.specifier, [ZZ.typesVfsPath]])))
            }
          }, GZ = new Map, pZ = [];
          if (ZZ) {
            const ZZ = null !== fZ && void 0 !== fZ ? fZ : {
              [nZ.f]: QZ || "\n"
            };
            for (const [fZ, QZ] of Object.entries(ZZ)) {
              const ZZ = xQ(fZ);
              GZ.set(ZZ, QZ || "\n"), pZ.push(ZZ)
            }
            const sZ = xQ(null !== aZ && void 0 !== aZ ? aZ : nZ.f);
            GZ.has(sZ) ? GZ.set(sZ, QZ || "\n") : (GZ.set(sZ, QZ || "\n"), pZ.push(sZ)), GZ.set("/node_modules/@bloxd/index.d.ts", gZ.default), pZ.push("/node_modules/@bloxd/index.d.ts");
            for (const fZ of Object.values(oZ.e)) {
              GZ.set(fZ.typesVfsPath, fZ.types), pZ.push(fZ.typesVfsPath);
              for (const [ZZ, QZ] of Object.entries(fZ.files)) {
                const aZ = `/plugin-preview/${fZ.name}/${ZZ}`;
                GZ.set(aZ, QZ || "\n"), pZ.push(aZ)
              }
            }
          } else GZ.set(lQ, QZ || "\n"), pZ.push(lQ);
          GZ.set("/globals.d.ts", ZZ ? NZ.b : rZ.c), GZ.set("/lib.d.ts", IZ.e), pZ.push("/globals.d.ts", "/lib.d.ts");
          const yZ = KZ.e(GZ),
            CZ = KZ.f(yZ, pZ, uZ(), sZ);
          If({
            vC: CZ,
            fsMap: GZ
          })
        }()
      }), []), (0, pZ.useEffect)((() => {
        var ZZ, aZ;
        if (!gf || !fZ) return;
        const {
          vC: sZ,
          fsMap: GZ
        } = gf;
        if (function(ZZ, fZ, QZ) {
            const aZ = new Set;
            for (const [sZ, GZ] of Object.entries(QZ)) {
              const QZ = xQ(sZ);
              aZ.add(QZ);
              const pZ = GZ || "\n";
              fZ.get(QZ) !== pZ && (fZ.set(QZ, pZ), tQ(ZZ, QZ, pZ))
            }
            for (const sZ of [...fZ.keys()]) "/globals.d.ts" === sZ || "/lib.d.ts" === sZ || sZ.startsWith("/node_modules/") || sZ.startsWith("/plugin-preview/") || aZ.has(sZ) || (fZ.delete(sZ), ZZ.getSourceFile(sZ) && ZZ.deleteFile(sZ))
          }(sZ, GZ, null !== wZ && void 0 !== wZ ? wZ : {
            [nZ.f]: QZ || "\n"
          }), Zf) return void tQ(sZ, tf, Qf || "\n");
        const pZ = null !== (ZZ = null === (aZ = qf.current) || void 0 === aZ ? void 0 : aZ.state.doc.toString()) && void 0 !== ZZ ? ZZ : QZ;
        tQ(sZ, tf, pZ || "\n")
      }), [wZ, jZ, gf, Zf, Qf, tf, QZ, fZ]), (0, pZ.useEffect)((() => {
        if (!gf) return;
        const {
          vC: ZZ
        } = gf;
        tQ(ZZ, tf, (Zf ? Qf : QZ) || "\n")
      }), [QZ, Zf, Qf, tf, gf]), (0, pZ.useEffect)((() => () => {
        Jf.current && (Jf.current(), Jf.current = null)
      }), []), (0, pZ.useEffect)((() => (sf(((ZZ, fZ) => {
        if (Zf) return !1;
        const QZ = qf.current,
          aZ = zf.current,
          sZ = aZ ? (0, JZ.y)(aZ.docKey) : null;
        if (!QZ || !aZ || nf.current !== aZ.clientID || ZZ !== sZ) return !1;
        const GZ = QZ.state.doc.toString();
        return GZ !== fZ && QZ.dispatch({
          changes: {
            from: 0,
            to: GZ.length,
            insert: fZ
          }
        }), !0
      })), () => {
        qf.current = null, nf.current = null, sf(null)
      })), [sf, Zf]);
      const Hf = fZ ? Zf ? null : null !== jZ && void 0 !== jZ ? jZ : nZ.f : Bf.d,
        Pf = Gf(qf, Hf);
      rf(qf, vZ), (0, bZ.i)("FormatCode", (() => {
        if (!gf || !qf.current || Zf) return;
        const {
          vC: ZZ,
          fsMap: QZ
        } = gf, aZ = ZZ.getSourceFile(tf).getFullText();
        let sZ = 0;
        if (fZ && wZ)
          for (const [fZ, yZ] of Object.entries(wZ)) fZ !== (null !== jZ && void 0 !== jZ ? jZ : nZ.f) && (sZ += yZ.length);
        const GZ = function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = ZZ.languageService.getFormattingEditsForDocument(aZ, Qa);
          if (!GZ.length) return WZ.d.error("Code is already formatted.");
          GZ.sort(((ZZ, fZ) => fZ.span.start - ZZ.span.start));
          let pZ = ZZ.getSourceFile(aZ).getFullText();
          for (const yZ of GZ) pZ = pZ.slice(0, yZ.span.start) + yZ.Ly + pZ.slice(yZ.span.start + yZ.span.length);
          return pZ !== (QZ ? (0, cZ.q)(pZ, sZ) : (0, cZ.m)(pZ)) ? WZ.d.error("Formatting the code will go beyond the character limit.") : WZ.d.value(pZ)
        }(ZZ, 0, fZ, tf, sZ);
        if (GZ.isError()) return void vZ({
          message: GZ.asError().message,
          type: "warning"
        });
        const pZ = GZ.getValue();
        pZ && (qf.current.dispatch({
          changes: {
            from: 0,
            to: aZ.length,
            insert: pZ
          },
          selection: {
            anchor: pZ.length
          }
        }), tQ(ZZ, tf, pZ), yZ(pZ))
      }));
      const Uf = (0, pZ.useMemo)((() => {
        if (!gf) return [];
        const {
          vC: ZZ,
          fsMap: QZ
        } = gf;
        ! function(ZZ, fZ, QZ, aZ) {
          if (ZZ.getSourceFile(QZ)) return;
          const sZ = aZ || "\n";
          fZ.set(QZ, sZ), ZZ.createFile(QZ, sZ)
        }(ZZ, QZ, tf, (Zf ? Sf.current : Wf.current) || "\n");
        const pZ = fZ && wQ(Zf ? null !== ff && void 0 !== ff ? ff : "index.ts" : jZ),
          yZ = [(0, sZ.c)({
            jsx: !1,
            typescript: pZ
          }), GZ.g.highest(GZ.d.domEventHandlers({
            keydown: ZZ => (ZZ.stopPropagation(), !1)
          })), GZ.g.lowest(GZ.d.domEventHandlers({
            keydown: ZZ => "Escape" === ZZ.key && (Af.current(), !0)
          })), (0, aZ.e)({
            override: [HQ(ZZ, tf)],
            addToOptions: [PQ]
          }), eZ.m.fromClass(class {
            constructor(ZZ) {
              this.view = ZZ, this.timeout = null, this.scheduleParse()
            }
            update(ZZ) {
              (ZZ.docChanged || ZZ.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ZZ = this.view.viewport.to;
                (0, UZ.eb)(this.view.state, ZZ) || (0, UZ.L)(this.view, ZZ, kZ) || this.scheduleParse()
              }), VZ))
            }
          }), ...BZ, ...af, GZ.d.lineWrapping, GZ.l.define({
            create: Za(ZZ, TZ, tf),
            update(fZ, QZ) {
              const aZ = QZ.effects.some((ZZ => ZZ.is(aa)));
              return QZ.docChanged || QZ.selection || aZ ? (tQ(ZZ, tf, QZ.state.doc.toString()), Za(ZZ, TZ, tf)(QZ.state)) : fZ
            },
            provide: ZZ => GZ.y.computeN([ZZ], (fZ => fZ.field(ZZ)))
          }), (0, GZ.u)(fa(ZZ, tf)), (0, zZ.d)(jQ(fZ, ZZ, tf)), GZ.p.fromClass(class {
            constructor(ZZ) {
              this.view = ZZ, this.searchPanel = null
            }
            update(ZZ) {
              const fZ = ZZ.view.dom.querySelector(".cm-search");
              if (fZ !== this.searchPanel) {
                if (this.searchPanel = fZ, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ZZ => {
                  "Escape" === ZZ.key && (0, qZ.d)(this.view), ZZ.stopPropagation()
                }))
              }
            }
          })];
        var rZ;
        fZ && !Zf && Xf && yZ.push((rZ = {
          source: tZ.g,
          now: Date.now,
          translate: hf,
          plainWords: of
        }, [Mf.init((() => df(rZ))), Ef(rZ), kf(rZ)])), pf && !Zf && yZ.push(sQ(fZ ? null !== jZ && void 0 !== jZ ? jZ : nZ.f : Bf.d, yf)), Nf && !Zf && yZ.push(dQ(fZ ? null !== jZ && void 0 !== jZ ? jZ : nZ.f : Bf.d, {
          errors: Lf,
          logs: ef
        }, Nf));
        const NZ = zf.current;
        if (NZ && !Zf) {
          yZ.push(... function(ZZ, fZ, QZ, aZ, sZ) {
            let GZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const pZ = (0, JZ.y)(QZ),
              yZ = eZ.m.fromClass(class {
                constructor(ZZ) {
                  this.view = ZZ, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = dZ.l.subscribe("codeCollab", (ZZ => {
                    ZZ.docKey === pZ && ZZ.type === JZ.f.Updates && (ZZ.updates ? this.applyUpdates(ZZ.updates) : this.pull())
                  })), this.runToken = dZ.l.subscribe("codeCollabRun", (ZZ => {
                    ZZ.docKey === pZ && (this.queuedRuns.push({
                      runId: ZZ.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, SZ.k)(this.view.state).length > 0) return;
                  const ZZ = Date.now() - tZ.d / 2;
                  for (const {
                      runId: fZ,
                      queuedAt: QZ
                    }
                    of this.queuedRuns) QZ >= ZZ && MZ.gameBridge.send("sendCodeCollab", {
                    kf: JZ.c.Run,
                    Vf: pZ,
                    Df: fZ
                  });
                  this.queuedRuns = []
                }
                applyUpdates(ZZ) {
                  const fZ = JSON.parse(ZZ).map((ZZ => ({
                    clientID: ZZ.clientID,
                    changes: LZ.ChangeSet.fromJSON(ZZ.changes)
                  })));
                  fZ.length > 0 && (this.view.dispatch((0, SZ.i)(this.view.state, fZ)), sZ && sZ(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ZZ) {
                  GZ && (ZZ.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ZZ = (0, SZ.k)(this.view.state);
                  if (this.pushing || !ZZ.length) return;
                  const fZ = Date.now() - this.lastPushTime;
                  if (fZ < PZ) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), PZ - fZ)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), iZ);
                  const QZ = (0, SZ.h)(this.view.state),
                    sZ = ZZ.map((ZZ => ({
                      clientID: ZZ.clientID,
                      changes: ZZ.changes.toJSON()
                    }))),
                    GZ = JSON.stringify(sZ);
                  GZ.length <= JZ.g ? MZ.gameBridge.send("sendCodeCollab", {
                    kf: JZ.c.Push,
                    Vf: pZ,
                    Df: QZ,
                    Ff: GZ
                  }) : (0, EZ.postJsonWithMetricsCookiesAndJsonResponse)(`${aZ.gsUrl}/code/collab-push`, XZ.j["collab-push"].toBuffer({
                    gameNameWithVariation: aZ.gameNameWithVariation,
                    lobbyName: aZ.lobbyName,
                    docKey: pZ,
                    version: QZ,
                    updates: GZ
                  }), {
                    retries: 0
                  }).catch((ZZ => {
                    console.error("[CodeCollab] HTTP push failed", ZZ)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ZZ = (0, SZ.h)(this.view.state);
                  (0, EZ.postJsonWithMetricsCookiesAndJsonResponse)(`${aZ.gsUrl}/code/collab-pull`, XZ.j["collab-pull"].toBuffer({
                    gameNameWithVariation: aZ.gameNameWithVariation,
                    lobbyName: aZ.lobbyName,
                    docKey: pZ,
                    fromVersion: ZZ
                  }), {
                    retries: 1
                  }).then((ZZ => {
                    this.destroyed || (ZZ.fullDoc ? dZ.l.jI("codeCollabRejoin", {
                      docKey: pZ,
                      doc: ZZ.fullDoc,
                      version: ZZ.version
                    }) : this.applyUpdates(ZZ.updates))
                  })).catch((ZZ => {
                    console.error("[CodeCollab] Pull failed", ZZ)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ZZ = Date.now();
                  if (ZZ - this.lastCursorSent < HZ) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), HZ)));
                  this.lastCursorSent = ZZ;
                  const fZ = this.view.state.selection.main;
                  MZ.gameBridge.send("sendCodeCollab", {
                    kf: JZ.c.Cursor,
                    Vf: pZ,
                    lf: fZ.anchor,
                    wf: fZ.head
                  })
                }
                destroy() {
                  this.destroyed = !0, dZ.l.unsubscribe(this.subToken), dZ.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, SZ.d)({
              startVersion: ZZ,
              clientID: fZ
            }), yZ]
          }(Cf, Kf, NZ.docKey, NZ.httpConfig, (ZZ => {
            var fZ;
            null === (fZ = uf.current) || void 0 === fZ || fZ.call(uf, ZZ)
          }), CZ));
          const ZZ = function(ZZ, fZ) {
            const QZ = (0, JZ.y)(ZZ);
            return {
              extensions: [mZ],
              connect(ZZ) {
                if (fZ) {
                  const QZ = fZ.map((ZZ => YZ.of({
                    playerId: ZZ.playerId,
                    playerName: ZZ.playerName,
                    colour: ZZ.colour,
                    anchor: ZZ.anchor,
                    head: ZZ.head,
                    lastMoved: Date.now()
                  })));
                  QZ.length > 0 && ZZ.dispatch({
                    effects: QZ
                  })
                }
                const aZ = dZ.l.subscribe("codeCollab", (fZ => {
                    if (fZ.docKey === QZ)
                      if (fZ.type === JZ.f.RemoteCursor) ZZ.dispatch({
                        effects: YZ.of({
                          playerId: fZ.playerId,
                          playerName: fZ.playerName,
                          colour: fZ.colour,
                          anchor: fZ.anchor,
                          head: fZ.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (fZ.type === JZ.f.Presence) {
                      const QZ = JSON.parse(fZ.peers),
                        aZ = new Set(QZ.map((ZZ => ZZ.playerId))),
                        sZ = ZZ.state.field(mZ),
                        GZ = [];
                      for (const [ZZ] of sZ.cursors) aZ.has(ZZ) || GZ.push(OZ.of(ZZ));
                      GZ.length > 0 && ZZ.dispatch({
                        effects: GZ
                      })
                    }
                  })),
                  sZ = setInterval((() => {
                    ZZ.dom.isConnected ? ZZ.dispatch({
                      effects: FZ.of(Date.now())
                    }) : clearInterval(sZ)
                  }), DZ);
                return () => {
                  dZ.l.unsubscribe(aZ), clearInterval(sZ)
                }
              }
            }
          }(NZ.docKey, NZ.existingCursors);
          yZ.push(...ZZ.extensions), bf.current = ZZ.connect
        } else bf.current = null;
        return yZ
      }), [fZ, gf, TZ, Cf, Kf, tf, jZ, Zf, ff, CZ, pf, yf, Lf, ef, Xf, Nf]);
      if (!gf || !lZ && !Zf) return (0, kQ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, kQ.jsx)(hZ.d, {})
      });
      const Vf = Zf ? `plugin-${Zf}-${null!==ff&&void 0!==ff?ff:"index.ts"}` : lZ ? `collab-${lZ.clientID}` : `local-${fZ}`;
      return (0, kQ.jsx)(GZ.s, {
        value: Zf ? null !== Qf && void 0 !== Qf ? Qf : "" : QZ,
        onChange: yZ,
        extensions: Uf,
        className: "CodeEditorContent",
        theme: RZ ? jf : "dark",
        editable: CZ && !Zf,
        basicSetup: sa,
        onCreateEditor: ZZ => {
          var fZ;
          qf.current = ZZ, nf.current = null !== (fZ = null === lZ || void 0 === lZ ? void 0 : lZ.clientID) && void 0 !== fZ ? fZ : null, Pf(ZZ), Jf.current && Jf.current(), bf.current && (Jf.current = bf.current(ZZ))
        }
      }, Vf)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);