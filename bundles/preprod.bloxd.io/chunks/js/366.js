export const id = 366;
export const ids = [366];
export const modules = {
  55707: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => fE
    });
    var EU = aU(55715),
      cU = aU(55753),
      XU = aU(55762),
      dU = aU(76),
      HU = aU(89),
      sU = aU(55777),
      hU = aU(55780),
      DU = aU(8649),
      vU = aU(55786),
      AU = aU(2716),
      nU = aU(55793),
      MU = aU(55810),
      KU = aU.n(MU),
      VU = aU(55768),
      bU = aU(55770),
      CU = aU(2027),
      rU = aU(43523),
      TU = aU(789),
      fU = aU(5091),
      WU = aU(42664),
      qU = aU(2010),
      lU = aU(1685),
      RU = aU(455),
      FU = aU(1584),
      PU = aU(55870),
      IU = aU(55719),
      ZU = aU(55725),
      xU = aU(2760),
      zU = aU(4291),
      BU = aU(31),
      uU = aU(1484),
      YU = aU(43602);
    const NU = 1e4,
      LU = 250,
      GU = 250;

    function SU(UU, pU, aU, EU, cU) {
      let XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      const dU = (0, fU.E)(aU),
        HU = ZU.o.fromClass(class {
          constructor(UU) {
            this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = BU.n.subscribe("codeCollab", (UU => {
              UU.docKey === dU && UU.type === fU.i.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
            })), this.runToken = BU.n.subscribe("codeCollabRun", (UU => {
              UU.docKey === dU && (this.queuedRuns.push({
                runId: UU.runId,
                queuedAt: Date.now()
              }), this.sendRuns())
            })), this.pull()
          }
          sendRuns() {
            if ((0, PU.j)(this.view.state).length > 0) return;
            const UU = Date.now() - YU.d / 2;
            for (const {
                runId: pU,
                queuedAt: aU
              }
              of this.queuedRuns) aU >= UU && xU.gameBridge.send("sendCodeCollab", {
              Pp: fU.e.Run,
              Ip: dU,
              Zp: pU
            });
            this.queuedRuns = []
          }
          applyUpdates(UU) {
            const pU = JSON.parse(UU).map((UU => ({
              clientID: UU.clientID,
              changes: IU.ChangeSet.fromJSON(UU.changes)
            })));
            pU.length > 0 && (this.view.dispatch((0, PU.h)(this.view.state, pU)), cU && cU(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
          }
          clearPushState() {
            this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
          }
          update(UU) {
            XU && (UU.docChanged && this.push(), this.sendCursor())
          }
          push() {
            const UU = (0, PU.j)(this.view.state);
            if (this.pushing || !UU.length) return;
            const pU = Date.now() - this.lastPushTime;
            if (pU < GU) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
              this.pushDelayTimeout = null, this.push()
            }), GU - pU)));
            this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
              this.clearPushState(), this.push()
            }), NU);
            const aU = (0, PU.g)(this.view.state),
              cU = UU.map((UU => ({
                clientID: UU.clientID,
                changes: UU.changes.toJSON()
              }))),
              XU = JSON.stringify(cU);
            XU.length <= fU.m ? xU.gameBridge.send("sendCodeCollab", {
              Pp: fU.e.Push,
              Ip: dU,
              Zp: aU,
              Bp: XU
            }) : (0, uU.postJsonWithMetricsCookiesAndJsonResponse)(`${EU.gsUrl}/code/collab-push`, zU.p["collab-push"].toBuffer({
              gameNameWithVariation: EU.gameNameWithVariation,
              lobbyName: EU.lobbyName,
              docKey: dU,
              version: aU,
              updates: XU
            }), {
              retries: 0
            }).catch((UU => {
              console.error("[CodeCollab] HTTP push failed", UU)
            }))
          }
          pull() {
            if (this.destroyed) return;
            if (this.pulling) return void(this.pullPending = !0);
            this.pulling = !0, this.pullPending = !1;
            const UU = (0, PU.g)(this.view.state);
            (0, uU.postJsonWithMetricsCookiesAndJsonResponse)(`${EU.gsUrl}/code/collab-pull`, zU.p["collab-pull"].toBuffer({
              gameNameWithVariation: EU.gameNameWithVariation,
              lobbyName: EU.lobbyName,
              docKey: dU,
              fromVersion: UU
            }), {
              retries: 1
            }).then((UU => {
              this.destroyed || (UU.fullDoc ? BU.n.Ov("codeCollabRejoin", {
                docKey: dU,
                doc: UU.fullDoc,
                version: UU.version
              }) : this.applyUpdates(UU.updates))
            })).catch((UU => {
              console.error("[CodeCollab] Pull failed", UU)
            })).finally((() => {
              this.pulling = !1, this.pullPending && this.pull()
            }))
          }
          sendCursor() {
            const UU = Date.now();
            if (UU - this.lastCursorSent < LU) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
              this.cursorTimeout = null, this.sendCursor()
            }), LU)));
            this.lastCursorSent = UU;
            const pU = this.view.state.selection.main;
            xU.gameBridge.send("sendCodeCollab", {
              Pp: fU.e.Cursor,
              Ip: dU,
              Gp: pU.anchor,
              Sp: pU.head
            })
          }
          destroy() {
            this.destroyed = !0, BU.n.unsubscribe(this.subToken), BU.n.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
          }
        });
      return [(0, PU.e)({
        startVersion: UU,
        clientID: pU
      }), HU]
    }
    var iU = aU(55736);
    const jU = 50,
      eU = 100;
    const QU = 2e3,
      tU = IU.L.define(),
      JU = IU.L.define(),
      yU = IU.L.define();
    class kU extends ZU.r {
      constructor(UU, pU, aU) {
        super(), this.colour = UU, this.playerName = pU, this.showName = aU
      }
      toDOM() {
        const UU = document.createElement("span");
        UU.className = "cm-remote-cursor-wrapper", UU.style.borderLeftColor = this.colour;
        const pU = document.createElement("span");
        if (pU.className = "cm-remote-cursor", pU.style.borderLeftColor = this.colour, UU.appendChild(pU), this.showName) {
          const pU = document.createElement("span");
          pU.className = "cm-remote-cursor-name", pU.style.backgroundColor = this.colour, pU.textContent = this.playerName, UU.appendChild(pU)
        }
        return UU
      }
      eq(UU) {
        return this.colour === UU.colour && this.playerName === UU.playerName && this.showName === UU.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function oU(UU, pU) {
      const aU = [],
        EU = [];
      for (const [, dU] of UU) {
        const UU = pU - dU.lastMoved < QU;
        if (aU.push({
            pos: dU.head,
            decoration: ZU.b.widget({
              widget: new kU(dU.colour, dU.playerName, UU),
              side: 1
            })
          }), dU.anchor !== dU.head) {
          const UU = Math.min(dU.anchor, dU.head),
            pU = Math.max(dU.anchor, dU.head);
          EU.push({
            from: UU,
            to: pU,
            decoration: ZU.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${dU.colour}33`
              }
            })
          })
        }
      }
      const cU = new IU.E,
        XU = [];
      for (const dU of aU) XU.push({
        bias: 1,
        deco: dU.decoration,
        from: dU.pos,
        to: dU.pos
      });
      for (const dU of EU) XU.push({
        bias: 0,
        deco: dU.decoration,
        from: dU.from,
        to: dU.to
      });
      XU.sort(((UU, pU) => UU.from - pU.from || UU.deco.startSide - pU.deco.startSide || UU.bias - pU.bias));
      for (const dU of XU) cU.add(dU.from, dU.to, dU.deco);
      return cU.finish()
    }
    const gU = IU.P.define({
      create: () => ({
        cursors: new Map,
        Gc: ZU.b.none
      }),
      update(UU, pU) {
        let aU = UU.cursors,
          EU = !1;
        if (pU.docChanged) {
          const UU = new Map;
          for (const [EU, cU] of aU) UU.set(EU, {
            ...cU,
            anchor: pU.changes.mapPos(cU.anchor, 1),
            head: pU.changes.mapPos(cU.head, 1)
          });
          aU = UU, EU = !0
        }
        for (const cU of pU.effects)
          if (cU.is(tU)) {
            if (!Number.isInteger(cU.value.anchor) || !Number.isInteger(cU.value.head)) {
              console.warn(`Code Editor: ignored player ${cU.value.playerId}'s cursor at ${cU.value.anchor}-${cU.value.head}`);
              continue
            }
            const XU = pU.state.doc.length,
              dU = {
                ...cU.value,
                anchor: Math.min(cU.value.anchor, XU),
                head: Math.min(cU.value.head, XU)
              };
            aU === UU.cursors && (aU = new Map(aU)), aU.set(dU.playerId, dU), EU = !0
          } else cU.is(JU) ? aU.has(cU.value) && (aU === UU.cursors && (aU = new Map(aU)), aU.delete(cU.value), EU = !0) : cU.is(yU) && (EU = !0);
        return EU ? {
          cursors: aU,
          Gc: oU(aU, Date.now())
        } : UU
      },
      provide: UU => ZU.i.Gc.from(UU, (UU => UU.Gc))
    });

    function mU(UU, pU) {
      const aU = (0, fU.E)(UU);
      return {
        extensions: [gU],
        connect(UU) {
          if (pU) {
            const aU = pU.map((UU => tU.of({
              playerId: UU.playerId,
              playerName: UU.playerName,
              colour: UU.colour,
              anchor: UU.anchor,
              head: UU.head,
              lastMoved: Date.now()
            })));
            aU.length > 0 && UU.dispatch({
              effects: aU
            })
          }
          const EU = BU.n.subscribe("codeCollab", (pU => {
              if (pU.docKey === aU)
                if (pU.type === fU.i.RemoteCursor) UU.dispatch({
                  effects: tU.of({
                    playerId: pU.playerId,
                    playerName: pU.playerName,
                    colour: pU.colour,
                    anchor: pU.anchor,
                    head: pU.head,
                    lastMoved: Date.now()
                  })
                });
                else if (pU.type === fU.i.Presence) {
                const aU = JSON.parse(pU.peers),
                  EU = new Set(aU.map((UU => UU.playerId))),
                  cU = UU.state.field(gU),
                  XU = [];
                for (const [UU] of cU.cursors) EU.has(UU) || XU.push(JU.of(UU));
                XU.length > 0 && UU.dispatch({
                  effects: XU
                })
              }
            })),
            cU = setInterval((() => {
              UU.dom.isConnected ? UU.dispatch({
                effects: yU.of(Date.now())
              }) : clearInterval(cU)
            }), QU);
          return () => {
            BU.n.unsubscribe(EU), clearInterval(cU)
          }
        }
      }
    }

    function wU(UU, pU) {
      if (UU === pU) return null;
      const aU = Math.min(UU.length, pU.length);
      let EU = 0;
      for (; EU < aU && UU[EU] === pU[EU];) EU++;
      let cU = 0;
      for (; cU < aU - EU && UU[UU.length - 1 - cU] === pU[pU.length - 1 - cU];) cU++;
      return {
        from: EU,
        to: UU.length - cU,
        insert: pU.slice(EU, pU.length - cU)
      }
    }
    const OU = IU.L.define(),
      Up = ZU.b.mark({
        class: "CodeInsertFlash"
      }),
      pp = IU.P.define({
        create: () => ZU.b.none,
        update(UU, pU) {
          let aU = UU.map(pU.changes);
          for (const EU of pU.effects) EU.is(OU) && (aU = EU.value ? ZU.b.set(Up.range(EU.value.from, EU.value.to)) : ZU.b.none);
          return aU
        },
        provide: UU => ZU.i.Gc.from(UU)
      }),
      ap = IU.P.define({
        create: () => !1,
        update: (UU, pU) => UU || void 0 !== pU.annotation(IU.W.userEvent) && !pU.annotation(IU.W.remote)
      }),
      Ep = [pp, ap];

    function cp(UU) {
      return UU.field(ap)
    }

    function Xp(UU, pU) {
      if (!cp(UU)) return null;
      const {
        from: aU,
        to: EU
      } = UU.selection.main, cU = aU + pU.length;
      return {
        changes: {
          from: aU,
          to: EU,
          insert: pU
        },
        selection: {
          anchor: cU
        },
        effects: [ZU.i.scrollIntoView(cU, {
          y: "center"
        }), OU.of({
          from: aU,
          to: cU
        })],
        userEvent: "input"
      }
    }
    const dp = IU.L.define(),
      Hp = ["CodeLineFlash", "CodeLineFlashAgain"].map((UU => ZU.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${UU} 1500ms ease-out`
        }
      }))),
      sp = [IU.P.define({
        create: () => ZU.b.none,
        update(UU, pU) {
          let aU = UU.map(pU.changes);
          for (const EU of pU.effects)
            if (EU.is(dp)) {
              const UU = Hp[aU.iter().value === Hp[0] ? 1 : 0];
              aU = null === EU.value ? ZU.b.none : ZU.b.set(UU.range(EU.value))
            } return aU
        },
        provide: UU => ZU.i.Gc.from(UU)
      }), ZU.o.fromClass(class {
        constructor(UU) {
          this.view = UU, this.timer = void 0
        }
        update(UU) {
          UU.transactions.some((UU => UU.effects.some((UU => UU.is(dp) && null !== UU.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: dp.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      hp = 3e4;

    function Dp(UU, pU) {
      const aU = (0, dU.useRef)(null);
      (0, dU.useEffect)((() => {
        var UU;
        (null === (UU = aU.current) || void 0 === UU ? void 0 : UU.path) !== pU && (aU.current = null)
      }), [pU]);
      const EU = UU => {
        var EU;
        const cU = aU.current;
        if (null === UU || void 0 === UU || !UU.dom.isConnected || !cU || cU.path !== pU) return;
        aU.current = null;
        const {
          pA: dU
        } = cU;
        if (dU && null !== dU.text && performance.now() - dU.at < hp) {
          const pU = wU(UU.state.doc.toString(), dU.text);
          null !== pU && UU.dispatch({
            changes: pU,
            userEvent: dU.placed ? "input" : void 0
          })
        }
        const {
          doc: HU
        } = UU.state, sU = HU.line(Math.min(Math.max(cU.line, 1), HU.lines)), hU = sU.from + Math.min(null !== (EU = cU.column) && void 0 !== EU ? EU : 0, sU.length), DU = [XU.d.scrollIntoView(hU, {
          y: "center"
        }), ...dU ? [] : [dp.of(sU.from)]];
        UU.dispatch({
          selection: {
            anchor: hU
          },
          effects: DU,
          userEvent: null !== dU && void 0 !== dU && dU.placed ? "select" : void 0
        }), !1 !== (null === dU || void 0 === dU ? void 0 : dU.focused) && UU.focus()
      };
      return (0, qU.c)("CodeEditorGoToLine", (pU => {
        aU.current = pU, EU(UU.current)
      })), (0, qU.c)("CodeEditorKeepEdits", (() => {
        const EU = UU.current;
        if (null === EU || !EU.dom.isConnected || null === pU) return;
        const {
          doc: cU,
          selection: XU
        } = EU.state, {
          head: dU
        } = XU.main, HU = cU.lineAt(dU), sU = {
          text: (0, PU.j)(EU.state).length > 0 ? cU.toString() : null,
          at: performance.now(),
          focused: EU.hasFocus,
          placed: cp(EU.state)
        };
        aU.current = {
          path: pU,
          line: HU.number,
          column: dU - HU.from,
          pA: sU
        }
      })), UU => {
        var cU;
        const XU = aU.current;
        !1 === (null === XU || void 0 === XU || null === (cU = XU.pA) || void 0 === cU ? void 0 : cU.focused) && XU.path === pU || UU.focus(), EU(UU)
      }
    }
    var vp = aU(5157),
      Ap = aU(1609);

    function np(UU, pU) {
      const {
        t: aU
      } = (0, Ap.J)();
      (0, qU.c)("CodeEditorInsertText", (EU => {
        let {
          text: cU,
          focus: XU
        } = EU;
        const dU = UU.current,
          HU = null !== dU && void 0 !== dU && dU.dom.isConnected ? Xp(dU.state, cU) : null;
        null !== dU && null !== HU ? (dU.dispatch(HU), XU && dU.focus(), setTimeout((() => {
          dU.dom.isConnected && dU.dispatch({
            effects: OU.of(null)
          })
        }), 1500)) : (0, vp.h)(cU).then((() => {
          pU({
            message: aU("codeEditorWorld:pickCopied", {
              coords: cU
            }),
            type: "success"
          })
        }), (UU => {
          console.error("Pick could not copy the coordinates", UU), pU({
            message: aU("codeEditorWorld:pickPlaceCursor", {
              coords: cU
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Mp = aU(43594);

    function Kp(UU, pU) {
      var aU;
      if ("ExportDeclaration" === UU.name) {
        var EU;
        const aU = null !== (EU = UU.getChild("FunctionDeclaration")) && void 0 !== EU ? EU : UU.getChild("VariableDeclaration");
        return aU ? Kp(aU, pU) : []
      }
      if ("FunctionDeclaration" === UU.name || "VariableDeclaration" === UU.name) return UU.getChildren("VariableDefinition");
      const cU = "ExpressionStatement" === UU.name ? null === (aU = UU.getChild("AssignmentExpression")) || void 0 === aU ? void 0 : aU.firstChild : null;
      return "VariableName" === (null === cU || void 0 === cU ? void 0 : cU.name) ? [cU] : "MemberExpression" === (null === cU || void 0 === cU ? void 0 : cU.name) && "globalThis." === pU(cU.from, cU.from + 11) && cU.lastChild ? [cU.lastChild] : []
    }

    function Vp(UU, pU, aU) {
      const EU = new Map;
      for (let cU = UU.topNode.firstChild; null !== cU; cU = cU.nextSibling)
        for (const UU of Kp(cU, pU)) {
          const XU = pU(UU.from, UU.to);
          aU.has(XU) && (EU.delete(XU), EU.set(XU, {
            callback: XU,
            from: cU.from,
            to: cU.to
          }))
        }
      return [...EU.values()]
    }
    var bp = aU(43507);
    const Cp = 3e3;

    function rp(UU, pU) {
      const aU = Math.max(1, UU.windowMs / 1e3);
      return UU.callbacks.filter((UU => {
        let {
          callback: pU
        } = UU;
        return pU !== bp.j
      })).map((UU => {
        let {
          callback: EU,
          runs: cU,
          recentRuns: XU,
          errors: dU,
          ms: HU,
          lastRanAt: sU
        } = UU;
        const hU = null === sU ? null : Math.max(0, pU - sU),
          DU = XU / aU;
        let vU = "waiting";
        return null !== hU && (vU = DU > 1 ? "running" : "ran"), {
          callback: EU,
          state: vU,
          runs: cU,
          errors: dU,
          ms: HU,
          fresh: null !== hU && hU <= Cp,
          perSecond: DU,
          agoMs: hU
        }
      }))
    }

    function Tp(UU) {
      return UU >= 10 ? 5 * Math.round(UU / 5) : Math.max(1, Math.round(UU))
    }

    function fp(UU) {
      return UU < 10 ? Math.round(10 * UU) / 10 : UU < 1e3 ? Math.round(UU) : 100 * Math.round(UU / 100)
    }

    function Wp(UU) {
      const pU = Math.floor(UU / 1e3);
      return pU < 60 ? {
        unit: "s",
        count: pU
      } : {
        unit: "min",
        count: Math.floor(pU / 60)
      }
    }
    var qp = aU(10370),
      lp = aU(1628);

    function Rp(UU, pU) {
      return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), UU, pU)
    }

    function Fp() {
      return lp.f.get().getCurrentLanguageCode() === lp.c.ENGLISH ? qp.s : new Map
    }

    function Pp(UU, pU) {
      let {
        agoMs: aU
      } = UU;
      if (null === aU || aU < 1e3) return pU("codeEditorWhatRan:justNow");
      const {
        unit: EU,
        count: cU
      } = Wp(aU);
      return pU("s" === EU ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(cU)
      })
    }

    function Ip(UU, pU) {
      let {
        errors: aU
      } = UU;
      return 1 === aU ? pU("codeEditorConsole:activityErrorsOne") : pU("codeEditorConsole:activityErrors", {
        count: String(aU)
      })
    }

    function Zp(UU, pU) {
      let {
        ms: aU
      } = UU;
      const EU = fp(aU);
      return EU < 1e3 ? pU("codeEditorWhatRan:msTotal", {
        ms: String(EU)
      }) : pU("codeEditorWhatRan:secondsTotal", {
        seconds: (EU / 1e3).toFixed(1)
      })
    }

    function xp(UU, pU) {
      let aU;
      return "waiting" === UU.state ? pU("codeEditorWhatRan:notYet") : (aU = "running" === UU.state ? pU("codeEditorWhatRan:running", {
        count: String(Tp(UU.perSecond))
      }) : 1 === UU.runs ? pU("codeEditorWhatRan:ranOnce", {
        ago: Pp(UU, pU)
      }) : pU("codeEditorWhatRan:ranTimes", {
        count: String(UU.runs),
        ago: Pp(UU, pU)
      }), aU = pU("codeEditorWhatRan:withTotal", {
        label: aU,
        total: Zp(UU, pU)
      }), UU.errors > 0 ? pU("codeEditorWhatRan:withErrors", {
        label: aU,
        errors: Ip(UU, pU)
      }) : aU)
    }

    function zp(UU, pU, aU) {
      const EU = aU.get(UU);
      return void 0 === EU ? pU("codeEditorWhatRan:waitsForUnknown") : pU("codeEditorWhatRan:waitsFor", {
        when: EU
      })
    }
    const Bp = 1e3,
      Yp = 3e3,
      Np = IU.L.define(),
      Lp = IU.P.define({
        create: () => null,
        update(UU, pU) {
          for (const aU of pU.effects) aU.is(Np) && (UU = aU.value);
          return UU
        }
      });

    function Gp(UU) {
      var pU;
      return JSON.stringify(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.map((UU => {
        let {
          callback: pU,
          state: aU,
          runs: EU,
          errors: cU,
          ms: XU,
          fresh: dU,
          perSecond: HU,
          agoMs: sU
        } = UU;
        return [pU, aU, EU, cU, fp(XU), dU, Tp(HU), null === sU ? null : Wp(sU)]
      }))) && void 0 !== pU ? pU : null)
    }

    function Sp(UU) {
      var pU;
      let {
        source: aU,
        now: EU
      } = UU;
      const {
        activity: cU,
        runs: XU
      } = aU.getState();
      return null === cU || "notStarted" === (null === (pU = (0, Mp.h)(XU)) || void 0 === pU ? void 0 : pU.verdict) ? null : rp(cU, EU())
    }

    function ip(UU) {
      return ZU.o.fromClass(class {
        constructor(pU) {
          this.view = pU, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gp(pU.state.field(Lp)), this.unsubscribe = UU.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), Bp)
        }
        refresh() {
          let pU = Sp(UU);
          const aU = this.view.state.field(Lp);
          null === pU && null !== aU ? (this.clearedAt ??= UU.now(), UU.now() - this.clearedAt < Yp && (pU = aU)) : this.clearedAt = null;
          const EU = Gp(pU);
          EU !== this.shown && (this.shown = EU, this.view.dispatch({
            effects: Np.of(pU)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class jp extends ZU.r {
      constructor(UU, pU) {
        super(), this.text = UU, this.className = pU
      }
      eq(UU) {
        return UU.text === this.text && UU.className === this.className
      }
      toDOM() {
        const UU = document.createElement("span");
        return UU.className = this.className, UU.textContent = this.text, UU
      }
    }
    class ep extends ZU.r {
      constructor(UU, pU) {
        super(), this.title = UU, this.text = pU
      }
      eq(UU) {
        return UU.title === this.title && UU.text === this.text
      }
      toDOM() {
        const UU = document.createElement("div");
        UU.className = "WhatRanWaitingBox";
        const pU = document.createElement("strong");
        return pU.textContent = this.title, UU.append(pU, ` ${this.text}`), UU
      }
    }

    function Qp(UU) {
      let {
        state: pU,
        fresh: aU,
        errors: EU
      } = UU;
      return `WhatRan-${pU}${aU?" WhatRanFresh":""}${EU>0?" WhatRanErrors":""}`
    }

    function tp(UU, pU) {
      let {
        translate: aU,
        plainWords: EU
      } = pU;
      const cU = UU.field(Lp);
      if (null === cU) return ZU.b.none;
      const XU = new Map(cU.map((UU => [UU.callback, UU]))),
        dU = (pU, aU) => UU.sliceDoc(pU, aU),
        HU = EU(),
        sU = [];
      for (const {
          callback: hU,
          from: DU,
          to: vU
        }
        of Vp((0, iU.hb)(UU), dU, new Set(XU.keys()))) {
        const pU = XU.get(hU),
          EU = Qp(pU),
          cU = ZU.b.line({
            class: `WhatRanLine ${EU}`
          }),
          dU = UU.doc.lineAt(DU),
          AU = UU.doc.lineAt(vU);
        for (let aU = dU.number; aU <= AU.number; aU++) sU.push(cU.range(UU.doc.line(aU).from));
        const nU = new jp(xp(pU, aU), `WhatRanLabel ${EU}`);
        if (sU.push(ZU.b.widget({
            widget: nU,
            side: 1
          }).range(dU.to)), "waiting" === pU.state) {
          const UU = new ep(aU("codeEditorWhatRan:waitingTitle"), zp(hU, aU, HU));
          sU.push(ZU.b.widget({
            widget: UU,
            block: !0,
            side: 2
          }).range(dU.to))
        }
      }
      return ZU.b.set(sU, !0)
    }

    function Jp(UU) {
      return IU.P.define({
        create: pU => tp(pU, UU),
        update: (pU, aU) => aU.state.field(Lp) !== aU.startState.field(Lp, !1) || aU.docChanged || (0, iU.hb)(aU.state) !== (0, iU.hb)(aU.startState) ? tp(aU.state, UU) : pU,
        provide: UU => ZU.i.Gc.from(UU)
      })
    }
    var yp = aU(55748);
    const kp = "#e45649",
      op = "#383a42",
      gp = "#696c77",
      mp = "#986801",
      wp = "#e5e5e6",
      Op = "#fafafa",
      Ua = "#eaeaeb",
      pa = "#526fff",
      aa = ZU.i.theme({
        "&": {
          color: op,
          backgroundColor: Op
        },
        ".cm-content": {
          caretColor: pa
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: pa
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: op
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
          backgroundColor: Op,
          color: gp,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: wp
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ua
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ua,
          borderBottomColor: Ua
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: wp,
            color: op
          }
        }
      }, {
        dark: !1
      }),
      Ea = iU.c.define([{
        tag: yp.o.keyword,
        color: "#a626a4"
      }, {
        tag: [yp.o.name, yp.o.deleted, yp.o.character, yp.o.propertyName, yp.o.macroName],
        color: kp
      }, {
        tag: [yp.o.function(yp.o.variableName), yp.o.labelName],
        color: "#4078f2"
      }, {
        tag: [yp.o.color, yp.o.constant(yp.o.name), yp.o.standard(yp.o.name)],
        color: mp
      }, {
        tag: [yp.o.definition(yp.o.name), yp.o.separator],
        color: op
      }, {
        tag: [yp.o.typeName, yp.o.className, yp.o.number, yp.o.changed, yp.o.annotation, yp.o.modifier, yp.o.self, yp.o.namespace],
        color: "#c18401"
      }, {
        tag: [yp.o.operator, yp.o.operatorKeyword, yp.o.url, yp.o.escape, yp.o.regexp, yp.o.link, yp.o.special(yp.o.string)],
        color: "#0184bc"
      }, {
        tag: [yp.o.meta, yp.o.comment],
        color: gp
      }, {
        tag: yp.o.strong,
        fontWeight: "bold"
      }, {
        tag: yp.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: yp.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: yp.o.link,
        color: gp,
        textDecoration: "underline"
      }, {
        tag: yp.o.heading,
        fontWeight: "bold",
        color: kp
      }, {
        tag: [yp.o.atom, yp.o.bool, yp.o.special(yp.o.variableName)],
        color: mp
      }, {
        tag: [yp.o.processingInstruction, yp.o.string, yp.o.inserted],
        color: "#50a14f"
      }, {
        tag: yp.o.invalid,
        color: "#000000"
      }]),
      ca = [aa, (0, iU.db)(Ea)];
    var Xa = aU(43612),
      da = aU(55879);
    const Ha = XU.h.define(),
      sa = XU.l.define({
        create: () => !1,
        update(UU, pU) {
          for (const aU of pU.effects) aU.is(Ha) && (UU = aU.value);
          return UU
        }
      }),
      ha = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Da(UU, pU, aU) {
      const EU = UU.selection.main;
      return EU.empty || UU.field(sa) || UU.sliceDoc(EU.from, EU.to).trim().length < 2 ? null : {
        pos: EU.from,
        above: !0,
        create: UU => {
          const EU = document.createElement("div");
          EU.className = "CodeSelectionActions", EU.setAttribute("role", "toolbar"), EU.setAttribute("aria-label", "AI Helper: picked code");
          for (const {
              action: cU,
              label: XU
            }
            of ha) {
            if (!aU && "explain" !== cU) continue;
            const dU = document.createElement("button");
            dU.type = "button", dU.textContent = XU, "change" !== cU && (dU.title = da.b, dU.dataset.asksAi = "true"), dU.addEventListener("mousedown", (UU => {
              UU.preventDefault()
            })), dU.addEventListener("click", (() => {
              const aU = UU.state.selection.main;
              if (aU.empty) return;
              const EU = {
                action: cU,
                path: pU,
                fromLine: UU.state.doc.lineAt(aU.from).number,
                toLine: UU.state.doc.lineAt(aU.to > aU.from && UU.state.doc.lineAt(aU.to).from === aU.to ? aU.to - 1 : aU.to).number,
                text: UU.state.sliceDoc(aU.from, aU.to)
              };
              BU.n.Ov("WorldCodeAiSelection", EU), UU.dispatch({
                selection: {
                  anchor: aU.to
                }
              })
            })), EU.appendChild(dU)
          }
          return {
            dom: EU
          }
        }
      }
    }
    var va = aU(43590);
    const Aa = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      na = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Ma(UU, pU) {
      const aU = UU[pU];
      let EU = "",
        cU = !1,
        XU = pU + 1;
      for (; XU < UU.length && UU[XU] !== aU && ("`" === aU || "\n" !== UU[XU]);)
        if ("\\" !== UU[XU]) "`" === aU && "$" === UU[XU] && "{" === UU[XU + 1] && (cU = !0), cU || (EU += UU[XU]), XU++;
        else {
          var dU;
          const pU = null !== (dU = UU[XU + 1]) && void 0 !== dU ? dU : "";
          var HU;
          cU || (EU += null !== (HU = na[pU]) && void 0 !== HU ? HU : pU), XU += 2
        } return {
        end: XU + 1,
        text: EU,
        dynamic: cU
      }
    }

    function Ka(UU) {
      const pU = [],
        aU = new Map,
        EU = [];
      let cU = 1,
        XU = 0;
      for (; XU < UU.length;) {
        const HU = UU[XU];
        if ("\n" === HU) cU++, XU++;
        else if ("/" === HU && "/" === UU[XU + 1]) XU = UU.indexOf("\n", XU), XU = -1 === XU ? UU.length : XU;
        else if ("/" === HU && "*" === UU[XU + 1]) {
          const pU = UU.indexOf("*/", XU + 2),
            aU = -1 === pU ? UU.length : pU + 2;
          cU += UU.slice(XU, aU).split("\n").length - 1, XU = aU
        } else if ("'" === HU || '"' === HU || "`" === HU) {
          const {
            end: pU
          } = Ma(UU, XU);
          cU += UU.slice(XU, pU).split("\n").length - 1, XU = pU
        } else if ("{" === HU) EU.push(XU++);
        else if ("}" === HU) {
          const UU = EU.pop();
          void 0 !== UU && aU.set(UU, XU), XU++
        } else {
          var dU;
          Aa.lastIndex = XU;
          if (!(/[\w$.]/.test(null !== (dU = UU[XU - 1]) && void 0 !== dU ? dU : "") ? null : Aa.exec(UU))) {
            XU++;
            continue
          }
          const aU = Aa.lastIndex,
            EU = UU[aU],
            HU = "'" === EU || '"' === EU || "`" === EU ? Ma(UU, aU).text : "";
          pU.push({
            pos: XU,
            line: cU,
            literal: "" === HU ? null : HU
          }), XU = aU
        }
      }
      return {
        code: UU,
        logCalls: pU,
        closingBrace: aU
      }
    }

    function Va(UU, pU) {
      const aU = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${EU=pU,EU.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var EU;
      const cU = [...UU.matchAll(aU)];
      if (1 !== cU.length) return;
      const {
        index: XU
      } = cU[0];
      return {
        line: UU.slice(0, XU).split("\n").length,
        index: XU,
        end: XU + cU[0][0].length
      }
    }

    function ba(UU, pU) {
      var aU;
      return null === (aU = Va(UU, pU)) || void 0 === aU ? void 0 : aU.line
    }

    function Ca(UU, pU) {
      const aU = Va(UU.code, pU);
      if (!aU) return;
      const EU = UU.code.indexOf("\n", UU.code.indexOf("\n", aU.end) + 1),
        cU = -1 === EU ? UU.code.length : EU;
      for (const [XU, dU] of UU.closingBrace)
        if (XU >= aU.end && XU < cU) return {
          from: XU,
          to: dU
        }
    }

    function ra(UU, pU, aU, EU) {
      const cU = new Map;
      for (const dU of new Set([...EU, aU])) {
        const pU = Ca(UU, dU);
        pU && cU.set(dU, pU)
      }
      if (aU !== bp.j && !cU.has(aU)) return;
      const XU = UU.logCalls.filter((UU => {
        if (null !== UU.literal && !pU.startsWith(`"${UU.literal}`)) return !1;
        for (const [pU, EU] of cU)
          if (pU !== aU && UU.pos > EU.from && UU.pos < EU.to) return !1;
        return !0
      }));
      return 1 === XU.length ? XU[0].line : void 0
    }

    function Ta(UU) {
      var pU;
      const aU = UU.runs.at(-1);
      return "pending" === (null === aU || void 0 === aU ? void 0 : aU.verdict) ? null : null !== (pU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : 0
    }

    function fa(UU) {
      const pU = Ta(UU);
      return UU.entries.filter((UU => UU.runId === pU))
    }

    function Wa(UU, pU) {
      return "notStarted" === UU.kind || "notStarted" !== (null === pU || void 0 === pU ? void 0 : pU.verdict) && ("error" === UU.kind || "log" === UU.kind)
    }

    function qa(UU, pU, aU) {
      const EU = (0, bp.q)(UU.kind);
      return {
        line: pU,
        kind: EU ? "error" : "log",
        anchor: aU,
        ...void 0 !== UU.callback ? {
          callback: UU.callback
        } : {},
        text: EU ? (0, va.b)(UU.text).text : UU.text,
        raw: UU.text,
        count: UU.count,
        lastAt: UU.lastAt,
        emptyValue: EU && /\b(?:undefined|null)\b/.test(UU.text),
        entryIds: [UU.id]
      }
    }

    function la(UU) {
      return ("error" === UU.kind ? 2 : 0) + ("line" === UU.anchor ? 1 : 0)
    }

    function Ra(UU, pU) {
      const [aU, EU] = la(pU) > la(UU) || la(pU) === la(UU) && pU.lastAt >= UU.lastAt ? [pU, UU] : [UU, pU];
      return {
        ...aU,
        count: aU.kind === EU.kind ? aU.count + EU.count : aU.count,
        lastAt: Math.max(aU.lastAt, EU.lastAt),
        entryIds: [...aU.entryIds, ...EU.entryIds]
      }
    }

    function Fa(UU, pU, aU, EU) {
      var cU;
      const XU = UU.runs.at(-1),
        dU = null !== (cU = null === XU || void 0 === XU ? void 0 : XU.callbacks) && void 0 !== cU ? cU : [],
        HU = new Map,
        sU = UU => {
          const pU = HU.get(UU.line);
          HU.set(UU.line, pU ? Ra(pU, UU) : UU)
        };
      let hU;
      for (const DU of fa(UU)) {
        if (!Wa(DU, XU) || !((0, bp.q)(DU.kind) ? EU.errors : EU.logs)) continue;
        if (DU.location) {
          DU.location.path === pU && sU(qa(DU, DU.location.line, "line"));
          continue
        }
        const UU = DU.codeBlock && pU === Xa.d ? bp.j : DU.callback;
        if (void 0 === UU) continue;
        if ("log" === DU.kind) {
          hU ??= Ka(aU);
          const pU = ra(hU, DU.text, UU, dU);
          void 0 !== pU && sU(qa(DU, pU, "line"));
          continue
        }
        const cU = UU === bp.j ? void 0 : ba(aU, UU);
        void 0 !== cU && sU(qa(DU, cU, "callback"))
      }
      return [...HU.values()].sort(((UU, pU) => UU.line - pU.line))
    }

    function Pa(UU) {
      return "log" === UU.kind ? UU.text : (0, va.b)(UU.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
    }

    function Ia(UU) {
      return "log" === UU.kind ? "whereLog" : "callback" === UU.anchor ? "whereCallback" : UU.emptyValue ? "whereEmpty" : "whereLine"
    }

    function Za(UU, pU, aU) {
      const EU = UU.filter(pU).sort(((UU, pU) => la(pU) - la(UU) || UU.line - pU.line));
      return new Set(EU.slice(0, aU))
    }

    function xa(UU, pU, aU) {
      if (aU < 1 || aU > UU.lines) return null;
      const {
        from: EU,
        to: cU
      } = UU.line(aU);
      return {
        pos: pU.mapPos(EU, 1),
        stale: !1 !== pU.touchesRange(EU, cU)
      }
    }

    function za(UU, pU) {
      return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${UU}`, pU)
    }

    function Ba(UU, pU, aU) {
      const EU = document.createElement(UU);
      return EU.className = pU, aU.appendChild(EU), EU
    }
    class ua {
      constructor(UU) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const pU = Ba("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = Ba("strong", "cm-codeNotePopoverTitle", pU);
        const aU = Ba("button", "cm-codeNotePopoverClose", pU);
        aU.type = "button", aU.textContent = "\xd7", aU.setAttribute("aria-label", za("close")), aU.addEventListener("mousedown", (UU => {
          UU.preventDefault()
        })), aU.addEventListener("click", UU), this.value = Ba("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ba("div", "cm-codeNotePopoverCount", this.dom), this.where = Ba("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ba("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = za("stale"), this.raw = Ba("details", "cm-codeNotePopoverRaw", this.dom), Ba("summary", "", this.raw).textContent = za("raw"), this.rawText = Ba("pre", "", this.raw)
      }
      show(UU) {
        var pU;
        const aU = "error" === UU.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", aU), this.title.textContent = aU ? UU.text : za("logTitle"), this.value.hidden = aU, this.value.textContent = aU ? "" : UU.text, this.count.hidden = UU.count < 2, this.count.textContent = za(aU ? "happened" : "printed", {
          count: String(UU.count)
        }), this.where.textContent = za(Ia(UU), {
          callback: null !== (pU = UU.callback) && void 0 !== pU ? pU : ""
        }), this.stale.hidden = !UU.stale, this.raw.hidden = !aU || UU.raw === UU.text, this.rawText.textContent = UU.raw
      }
    }
    const Ya = 3,
      Na = 250,
      La = new WeakMap,
      Ga = IU.L.define(),
      Sa = IU.L.define();

    function ia(UU, pU, aU) {
      return pU.notes.flatMap((EU => {
        const cU = xa(pU.ran, pU.changes, EU.line);
        return cU ? [{
          ...EU,
          path: UU,
          lineNow: aU.lineAt(cU.pos).number,
          stale: cU.stale || pU.lostEdits
        }] : []
      }))
    }

    function ja(UU) {
      return JSON.stringify(UU.map((UU => {
        let {
          line: pU,
          kind: aU,
          anchor: EU,
          count: cU,
          text: XU
        } = UU;
        return [pU, aU, EU, cU, XU]
      })))
    }
    class ea extends ZU.r {
      constructor(UU, pU) {
        super(), this.note = UU, this.toggle = pU
      }
      eq(UU) {
        const [pU, aU] = [this.note, UU.note];
        return pU.line === aU.line && pU.kind === aU.kind && pU.anchor === aU.anchor && pU.text === aU.text && pU.count === aU.count && pU.stale === aU.stale
      }
      toDOM() {
        const {
          note: UU
        } = this, pU = document.createElement("span");
        pU.className = `cm-codeNoteChip cm-codeNote-${UU.kind}`, pU.classList.toggle("cm-codeNoteSomewhere", "callback" === UU.anchor), pU.classList.toggle("cm-codeNoteStale", UU.stale), pU.setAttribute("role", "button"), pU.title = UU.text;
        const aU = document.createElement("span");
        if (aU.className = "cm-codeNoteChipText", aU.textContent = Pa(UU), pU.appendChild(aU), UU.count > 1) {
          const aU = document.createElement("span");
          aU.className = "cm-codeNoteChipCount", aU.textContent = `\xd7${UU.count}`, pU.appendChild(aU)
        }
        return pU.addEventListener("mousedown", (UU => {
          UU.preventDefault()
        })), pU.addEventListener("click", (() => {
          this.toggle(UU.line)
        })), pU
      }
    }
    class Qa extends ZU.l {
      constructor(UU) {
        super(), this.note = UU
      }
      eq(UU) {
        var pU, aU, EU, cU, XU, dU;
        return (null === (pU = this.note) || void 0 === pU ? void 0 : pU.kind) === (null === (aU = UU.note) || void 0 === aU ? void 0 : aU.kind) && (null === (EU = this.note) || void 0 === EU ? void 0 : EU.anchor) === (null === (cU = UU.note) || void 0 === cU ? void 0 : cU.anchor) && (null === (XU = this.note) || void 0 === XU ? void 0 : XU.stale) === (null === (dU = UU.note) || void 0 === dU ? void 0 : dU.stale)
      }
      toDOM() {
        const UU = document.createElement("span"),
          {
            note: pU
          } = this;
        return UU.className = pU ? `cm-codeNoteDot cm-codeNote-${pU.kind}` : "cm-codeNoteDot", UU.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === pU || void 0 === pU ? void 0 : pU.anchor)), UU.classList.toggle("cm-codeNoteStale", !0 === (null === pU || void 0 === pU ? void 0 : pU.stale)), UU
      }
    }

    function ta(UU, pU, aU) {
      var EU;
      if (!pU.errors && !pU.logs) return [];
      const cU = null !== (EU = La.get(aU)) && void 0 !== EU ? EU : new Map;
      La.set(aU, cU);
      const XU = IU.P.define({
          create(EU) {
            const XU = aU.getState(),
              dU = Ta(XU),
              HU = cU.get(UU),
              sU = {
                ran: EU.doc,
                changes: IU.ChangeSet.empty(EU.doc.length),
                lostEdits: !1
              };
            let hU = sU;
            HU && HU.runKey === dU && (hU = HU.changes.apply(HU.ran).eq(EU.doc) ? HU : {
              ...sU,
              lostEdits: !0
            });
            const DU = null === dU ? [] : Fa(XU, UU, hU.ran.toString(), pU),
              vU = {
                runKey: dU,
                ran: hU.ran,
                changes: hU.changes,
                lostEdits: hU.lostEdits,
                notes: DU,
                openLine: null
              };
            return {
              ...vU,
              placed: ia(UU, vU, EU.doc)
            }
          },
          update(pU, aU) {
            let EU = pU;
            aU.docChanged && (EU = {
              ...EU,
              changes: EU.changes.compose(aU.changes)
            });
            for (const UU of aU.effects)
              if (UU.is(Ga)) {
                const {
                  runKey: pU,
                  notes: cU
                } = UU.value, XU = pU !== EU.runKey;
                XU && null !== EU.runKey && (EU = {
                  ...EU,
                  ran: aU.state.doc,
                  changes: IU.ChangeSet.empty(aU.state.doc.length),
                  lostEdits: !1
                }), EU = {
                  ...EU,
                  runKey: pU,
                  notes: cU,
                  openLine: XU ? null : EU.openLine
                }
              } else UU.is(Sa) && (EU = {
                ...EU,
                openLine: UU.value
              });
            return EU === pU ? pU : {
              ...EU,
              placed: ia(UU, EU, aU.state.doc)
            }
          },
          provide: UU => ZU.tb.compute([UU], (pU => {
            const {
              openLine: aU,
              placed: EU
            } = pU.field(UU), cU = EU.find((UU => UU.line === aU));
            return cU ? {
              pos: pU.doc.line(cU.lineNow).to,
              above: !1,
              create: HU(cU.line)
            } : null
          }))
        }),
        dU = new Map;

      function HU(UU) {
        let pU = dU.get(UU);
        return pU || (pU = pU => {
          const aU = new ua((() => {
              pU.dispatch({
                effects: Sa.of(null)
              })
            })),
            EU = pU => {
              const EU = pU.field(XU).placed.find((pU => pU.line === UU));
              EU && aU.show(EU)
            };
          return EU(pU.state), {
            dom: aU.dom,
            update: UU => {
              EU(UU.state)
            }
          }
        }, dU.set(UU, pU)), pU
      }
      const sU = ZU.o.fromClass(class {
          constructor(UU) {
            this.view = UU, this.Gc = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = UU => {
              const pU = this.view.state.field(XU).openLine;
              this.view.dispatch({
                effects: Sa.of(pU === UU ? null : UU)
              })
            }, this.Gc = this.chips(), this.unsubscribe = aU.subscribe((() => {
              this.schedule()
            }))
          }
          update(pU) {
            const aU = pU.state.field(XU);
            (pU.docChanged || pU.viewportChanged || pU.startState.field(XU) !== aU) && (this.Gc = this.chips()), pU.docChanged && this.schedule(), cU.set(UU, aU)
          }
          destroy() {
            var UU;
            window.clearTimeout(null !== (UU = this.timer) && void 0 !== UU ? UU : void 0), this.unsubscribe()
          }
          chips() {
            const {
              state: UU
            } = this.view, pU = [...Za(UU.field(XU).placed, (pU => {
              const {
                from: aU,
                to: EU
              } = UU.doc.line(pU.lineNow);
              return this.view.MpU.some((UU => UU.from <= EU && UU.to >= aU))
            }), Ya)].map((pU => ZU.b.widget({
              widget: new ea(pU, this.toggle),
              side: 1
            }).range(UU.doc.line(pU.lineNow).to)));
            return ZU.b.set(pU, !0)
          }
          schedule() {
            null === this.timer && (this.timer = window.setTimeout((() => {
              this.timer = null, this.refresh()
            }), Na))
          }
          refresh() {
            const EU = aU.getState(),
              cU = Ta(EU),
              dU = this.view.state.field(XU),
              HU = cU !== dU.runKey && null !== dU.runKey ? this.view.state.doc : dU.ran,
              sU = null === cU ? [] : Fa(EU, UU, HU.toString(), pU);
            cU === dU.runKey && ja(sU) === ja(dU.notes) || this.view.dispatch({
              effects: Ga.of({
                runKey: cU,
                notes: sU
              })
            })
          }
        }, {
          provide: UU => ZU.i.Gc.of((pU => {
            var aU, EU;
            return null !== (aU = null === (EU = pU.plugin(UU)) || void 0 === EU ? void 0 : EU.Gc) && void 0 !== aU ? aU : ZU.b.none
          }))
        }),
        hU = (UU, pU) => {
          const {
            placed: aU,
            openLine: EU
          } = UU.state.field(XU), cU = aU.find((UU => UU.lineNow === pU));
          return !!cU && (UU.dispatch({
            effects: Sa.of(EU === cU.line ? null : cU.line)
          }), !0)
        };
      return [XU, sU, (0, ZU.J)({
        class: "cm-codeNotesGutter",
        markers: UU => {
          const {
            doc: pU
          } = UU.state, aU = UU.state.field(XU).placed.map((UU => new Qa(UU).range(pU.line(UU.lineNow).from)));
          return IU.F.of(aU, !0)
        },
        initialSpacer: () => new Qa(null),
        domEventHandlers: {
          mousedown: (UU, pU, aU) => {
            const EU = hU(UU, UU.state.doc.lineAt(pU.from).number);
            return EU && aU.preventDefault(), EU
          }
        }
      })]
    }
    var Ja = aU(43570);

    function ya(UU, pU, aU) {
      const EU = aU || "\n",
        cU = UU.getSourceFile(pU);
      (null === cU || void 0 === cU ? void 0 : cU.text) !== EU && (cU && UU.deleteFile(pU), UU.createFile(pU, EU))
    }
    const ka = new WeakMap;

    function oa(UU, pU) {
      let aU;
      const EU = new Map;
      return cU => {
        var XU, dU, HU;
        null === (XU = aU) || void 0 === XU || XU.disconnect(), aU = new ma;
        const sU = aU.whenVisible,
          hU = UU.languageService.getCompletionsAtPosition(pU, cU.pos, {}),
          DU = UU.getSourceFile(pU);
        if (!hU) return {
          from: cU.pos,
          options: []
        };
        let vU = null !== (dU = null === (HU = hU.optionalReplacementSpan) || void 0 === HU ? void 0 : HU.start) && void 0 !== dU ? dU : cU.pos;
        if (!hU.optionalReplacementSpan) {
          const UU = cU.state.doc.sliceString(0, cU.pos);
          for (; vU > 0 && /[\w$]/.test(UU[vU - 1]);) vU--
        }
        const AU = hU.entries.filter((UU => UU.kind !== KU().ScriptElementKind.warning));
        return {
          from: vU,
          options: AU.map((aU => {
            var XU, dU, HU, hU;
            const AU = null !== (XU = null === (dU = aU.replacementSpan) || void 0 === dU ? void 0 : dU.start) && void 0 !== XU ? XU : vU,
              nU = aU.replacementSpan ? aU.replacementSpan.start + aU.replacementSpan.length : cU.pos,
              MU = null !== (HU = aU.insertText) && void 0 !== HU ? HU : aU.name;
            let VU;
            const bU = () => (VU || UU.getSourceFile(pU) !== DU || (VU = UU.languageService.getCompletionEntryDetails(pU, cU.pos, aU.name, {}, aU.source, {}, aU.data)), VU),
              CU = {
                label: aU.name,
                info: () => {
                  var UU;
                  const pU = KU().displayPartsToString(null === (UU = bU()) || void 0 === UU ? void 0 : UU.documentation);
                  return pU ? document.createTextNode(pU) : null
                },
                apply: UU => {
                  UU.dispatch({
                    changes: {
                      from: AU,
                      to: nU,
                      insert: MU
                    },
                    selection: {
                      anchor: AU + MU.length
                    }
                  })
                }
              };
            return ka.set(CU, {
              details: bU,
              whenVisible: sU,
              knownType: EU,
              typeKey: `${aU.name}\0${null!==(hU=aU.source)&&void 0!==hU?hU:""}`
            }), CU
          }))
        }
      }
    }
    const ga = {
      position: 80,
      render(UU) {
        const pU = ka.get(UU);
        if (!pU) return null;
        const aU = document.createElement("span");
        return aU.className = "cm-completionDetail", aU.textContent = pU.knownType.get(pU.typeKey) || "\xa0", pU.whenVisible(aU, (() => {
          const UU = pU.details();
          if (UU) {
            const EU = KU().displayPartsToString(UU.displayParts);
            pU.knownType.set(pU.typeKey, EU), aU.textContent = EU || "\xa0"
          }
        })), aU
      }
    };
    class ma {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
          for (const EU of UU) {
            var pU, aU;
            if (EU.isIntersecting) null === (pU = this.observer) || void 0 === pU || pU.unobserve(EU.target), null === (aU = this.callbacks.get(EU.target)) || void 0 === aU || aU()
          }
        })), this.whenVisible = (UU, pU) => {
          this.observer ? (this.callbacks.set(UU, pU), this.observer.observe(UU)) : pU()
        }
      }
      disconnect() {
        var UU;
        null === (UU = this.observer) || void 0 === UU || UU.disconnect()
      }
    }
    var wa = aU(1455);
    const Oa = new Set(["(", "{", "[", "<"]),
      UE = new Set([")", "}", "]", ">"]),
      pE = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function aE(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function aU(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const EU = [];
        for (const cU of UU) {
          let UU;
          UU = "punctuation" === cU.kind ? pE.text : "parameterName" === cU.kind ? pE.parameterName : pU, EU.push({
            str: cU.text,
            style: {
              color: UU,
              opacity: aU ? .5 : void 0
            }
          })
        }
        return EU
      }
      const EU = [];
      if (EU.push(...aU(UU.prefixDisplayParts, pE.text)), UU.parameters.length > 0) {
        EU.push("\n");
        for (let cU = 0; cU < UU.parameters.length; cU++) {
          const XU = UU.parameters[cU];
          EU.push("\t"), EU.push(...aU(XU.displayParts, pE.parameter, null !== pU && cU !== pU)), EU.push("\n")
        }
      }
      return EU.push(...aU(UU.suffixDisplayParts, pE.suffix)), UU.documentation && (EU.push("\n\n"), EU.push(...aU(UU.documentation, pE.docs))), EU
    }
    var EE = function(UU) {
      return UU[UU.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", UU[UU.DuplicateIdentifier = 2300] = "DuplicateIdentifier", UU
    }(EE || {});
    const cE = new Set([EE.DuplicateIdentifier]),
      XE = new Set([EE.VariableDefinedElsewhere]),
      dE = new Set([]),
      HE = "/index.js";

    function sE(UU) {
      return "/" + UU
    }

    function hE(UU, pU, aU, EU) {
      return aU ? `/plugin-preview/${aU}/${null!==EU&&void 0!==EU?EU:"index.ts"}` : UU ? sE(null !== pU && void 0 !== pU ? pU : TU.f) : HE
    }

    function DE(UU, pU, aU, EU) {
      if (UU.getSourceFile(aU)) return;
      const cU = EU || "\n";
      pU.set(aU, cU), UU.createFile(aU, cU)
    }

    function vE(UU, pU, aU) {
      const EU = new Set;
      for (const [cU, XU] of Object.entries(aU)) {
        const aU = sE(cU);
        EU.add(aU);
        const dU = XU || "\n";
        pU.get(aU) !== dU && (pU.set(aU, dU), ya(UU, aU, dU))
      }
      for (const cU of [...pU.keys()]) "/globals.d.ts" === cU || "/lib.d.ts" === cU || cU.startsWith("/node_modules/") || cU.startsWith("/plugin-preview/") || EU.has(cU) || (pU.delete(cU), UU.getSourceFile(cU) && UU.deleteFile(cU))
    }

    function AE(UU) {
      return !!UU && ((0, fU.w)(UU) || (0, fU.s)(UU))
    }

    function nE(UU, pU, aU) {
      return () => {
        let EU = [...pU.languageService.getSemanticDiagnostics(aU), ...pU.languageService.getSyntacticDiagnostics(aU)];
        return EU = EU.filter((UU => !(0, RU.I)(UU.start) && !(0, RU.I)(UU.length) && !cE.has(UU.code))), UU || (EU = EU.filter((UU => !XE.has(UU.code)))), EU.map((UU => ({
          from: UU.start,
          to: UU.start + UU.length,
          message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
          severity: dE.has(UU.code) ? "warning" : "error"
        })))
      }
    }

    function ME(UU) {
      return pU => {
        const aU = document.createElement("div");
        aU.className = "CodeEditorTooltip";
        let EU = !1;
        return queueMicrotask((() => {
          EU || (HU.render((0, wa.jsx)(AU.c, {
            text: UU
          }), aU), pU.requestMeasure())
        })), {
          dom: aU,
          destroy() {
            EU = !0, queueMicrotask((() => {
              HU.unmountComponentAtNode(aU)
            }))
          }
        }
      }
    }

    function KE(UU, pU, aU) {
      return EU => {
        var cU;
        if (!pU) return [];
        const XU = null === (cU = EU.selection.LA[0]) || void 0 === cU ? void 0 : cU.head;
        if (void 0 === XU) return [];
        const dU = UU.languageService.getSignatureHelpItems(aU, XU, {});
        if (!dU || !dU.items.length) return [];
        const HU = dU.applicableSpan.start - dU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
          sU = dU.applicableSpan.start,
          hU = EU.doc.lineAt(XU),
          DU = hU.from,
          vU = Math.min(hU.to, XU);
        let AU, nU;
        return HU < DU ? (AU = DU, nU = vU) : (AU = HU, nU = sU), [{
          pos: AU,
          end: nU,
          above: !1,
          create: ME(aE(dU.items[0], dU.argumentIndex))
        }]
      }
    }

    function VE(UU, pU) {
      return (aU, EU, cU) => {
        const XU = UU.languageService.getQuickInfoAtPosition(pU, EU);
        if (!XU) return [];
        const dU = XU.textSpan.start,
          HU = XU.textSpan.start + XU.textSpan.length;
        if (EU < dU || EU >= HU) return [];
        if (XU.kind === KU().ScriptElementKind.memberFunctionElement || XU.kind === KU().ScriptElementKind.variableElement && "declare" === XU.kindModifiers) {
          const UU = XU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (XU.displayParts = XU.displayParts.slice(UU));
          const pU = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            aU = XU.displayParts.findIndex((UU => "punctuation" === UU.kind && "(" === UU.text)); - 1 !== aU && (pU.prefixDisplayParts = XU.displayParts.slice(0, aU + 1), XU.displayParts = XU.displayParts.slice(aU + 1));
          const EU = XU.displayParts.findLastIndex((UU => "punctuation" === UU.kind && ")" === UU.text)); - 1 !== EU && (pU.suffixDisplayParts = XU.displayParts.slice(EU), XU.displayParts = XU.displayParts.slice(0, EU));
          let cU = 0,
            sU = [];
          for (const dU of XU.displayParts)
            if (Oa.has(dU.text) ? cU++ : UE.has(dU.text) && cU--, "lineBreak" !== dU.kind) {
              if ("space" === dU.kind) {
                if (0 === sU.length) continue;
                sU.push({
                  kind: "space",
                  text: " "
                })
              } else sU.push(dU);
              0 === cU && "," === dU.text && (pU.parameters.push({
                displayParts: sU
              }), sU = [])
            } return sU.length > 0 && pU.parameters.push({
            displayParts: sU
          }), pU.documentation = XU.documentation, [{
            pos: dU,
            end: HU,
            above: !0,
            create: ME(aE(pU))
          }]
        }
        const sU = [];
        for (const UU of XU.displayParts) sU.push({
          str: UU.text,
          style: {
            color: pE.text
          }
        });
        if (XU.documentation) {
          sU.push("\n\n");
          for (const UU of XU.documentation) sU.push({
            str: UU.text,
            style: {
              color: pE.docs
            }
          })
        }
        return [{
          pos: dU,
          end: HU,
          above: !0,
          create: ME(sU)
        }]
      }
    }
    const bE = {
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
      semicolons: KU().SemicolonPreference.Insert
    };

    function CE(UU, pU, aU, EU, cU) {
      const XU = UU.languageService.getFormattingEditsForDocument(EU, bE);
      if (!XU.length) return FU.c.error("Code is already formatted.");
      XU.sort(((UU, pU) => pU.span.start - UU.span.start));
      let dU = UU.getSourceFile(EU).getFullText();
      for (const HU of XU) dU = dU.slice(0, HU.span.start) + HU.nh + dU.slice(HU.span.start + HU.span.length);
      return dU !== (aU ? (0, WU.p)(dU, cU) : (0, WU.n)(dU)) ? FU.c.error("Formatting the code will go beyond the character limit.") : FU.c.value(dU)
    }
    const rE = XU.h.define(),
      TE = {
        lineNumbers: !0,
        tabSize: 4
      };

    function fE(UU) {
      let {
        isLobbyCode: pU,
        code: aU,
        onChange: HU,
        canEditCode: AU,
        setTemporaryMessage: MU,
        onEscape: WU,
        showTooltips: RU,
        lightMode: FU,
        collabState: PU,
        onRemoteDocChange: IU,
        files: xU,
        activePath: zU,
        pluginName: BU,
        pluginFile: uU,
        pluginSource: NU,
        setActiveDocReplacer: LU,
        showAiHints: GU,
        canAiChangeCode: QU = AU,
        consoleStore: tU
      } = UU;
      const [JU, yU] = (0, dU.useState)(null), kU = null === PU || void 0 === PU ? void 0 : PU.version, oU = null === PU || void 0 === PU ? void 0 : PU.clientID, gU = (0, dU.useRef)({
        isLobbyCode: pU,
        files: xU,
        code: aU,
        activePath: zU
      }), wU = (0, dU.useRef)(IU);
      wU.current = IU;
      const OU = (0, dU.useRef)(null),
        Up = (0, dU.useRef)(PU);
      Up.current = PU;
      const pp = (0, dU.useRef)(null),
        ap = (0, dU.useRef)(null),
        cp = (0, dU.useRef)(null),
        Xp = (0, dU.useRef)(WU);
      Xp.current = WU;
      const dp = (0, dU.useRef)(aU);
      dp.current = aU;
      const Hp = (0, dU.useRef)(NU);
      Hp.current = NU;
      const [hp] = (0, Ja.v)(Ja.o), [vp] = (0, Ja.v)(Ja.r), [Ap] = (0, Ja.v)(Ja.t), Mp = hE(pU, zU, BU, uU);
      (0, dU.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: UU,
            files: pU,
            code: aU,
            activePath: EU
          } = gU.current, cU = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: KU().ModuleKind.ESNext,
            moduleResolution: KU().ModuleResolutionKind.Bundler,
            target: KU().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(rU.e).map((UU => [UU.specifier, [UU.typesVfsPath]])))
            }
          }, XU = new Map, dU = [];
          if (UU) {
            const UU = null !== pU && void 0 !== pU ? pU : {
              [TU.f]: aU || "\n"
            };
            for (const [pU, aU] of Object.entries(UU)) {
              const UU = sE(pU);
              XU.set(UU, aU || "\n"), dU.push(UU)
            }
            const cU = sE(null !== EU && void 0 !== EU ? EU : TU.f);
            XU.has(cU) ? XU.set(cU, aU || "\n") : (XU.set(cU, aU || "\n"), dU.push(cU)), XU.set("/node_modules/@bloxd/index.d.ts", DU.default), dU.push("/node_modules/@bloxd/index.d.ts");
            for (const pU of Object.values(rU.e)) {
              XU.set(pU.typesVfsPath, pU.types), dU.push(pU.typesVfsPath);
              for (const [UU, aU] of Object.entries(pU.files)) {
                const EU = `/plugin-preview/${pU.name}/${UU}`;
                XU.set(EU, aU || "\n"), dU.push(EU)
              }
            }
          } else XU.set(HE, aU || "\n"), dU.push(HE);
          XU.set("/globals.d.ts", UU ? hU.c : sU.c), XU.set("/lib.d.ts", vU.e), dU.push("/globals.d.ts", "/lib.d.ts");
          const HU = nU.b(XU),
            AU = nU.c(HU, dU, KU(), cU);
          yU({
            MA: AU,
            fsMap: XU
          })
        }()
      }), []), (0, dU.useEffect)((() => {
        var UU, EU;
        if (!JU || !pU) return;
        const {
          MA: cU,
          fsMap: XU
        } = JU;
        if (vE(cU, XU, null !== xU && void 0 !== xU ? xU : {
            [TU.f]: aU || "\n"
          }), BU) return void ya(cU, Mp, NU || "\n");
        const dU = null !== (UU = null === (EU = OU.current) || void 0 === EU ? void 0 : EU.state.doc.toString()) && void 0 !== UU ? UU : aU;
        ya(cU, Mp, dU || "\n")
      }), [xU, zU, JU, BU, NU, Mp, aU, pU]), (0, dU.useEffect)((() => {
        if (!JU) return;
        const {
          MA: UU
        } = JU;
        ya(UU, Mp, (BU ? NU : aU) || "\n")
      }), [aU, BU, NU, Mp, JU]), (0, dU.useEffect)((() => () => {
        ap.current && (ap.current(), ap.current = null)
      }), []), (0, dU.useEffect)((() => (LU(((UU, pU) => {
        if (BU) return !1;
        const aU = OU.current,
          EU = Up.current,
          cU = EU ? (0, fU.E)(EU.docKey) : null;
        if (!aU || !EU || pp.current !== EU.clientID || UU !== cU) return !1;
        const XU = aU.state.doc.toString();
        return XU !== pU && aU.dispatch({
          changes: {
            from: 0,
            to: XU.length,
            insert: pU
          }
        }), !0
      })), () => {
        OU.current = null, pp.current = null, LU(null)
      })), [LU, BU]);
      const Kp = pU ? BU ? null : null !== zU && void 0 !== zU ? zU : TU.f : Xa.d,
        Vp = Dp(OU, Kp);
      np(OU, MU), (0, qU.c)("FormatCode", (() => {
        if (!JU || !OU.current || BU) return;
        const {
          MA: UU,
          fsMap: aU
        } = JU, EU = UU.getSourceFile(Mp).getFullText();
        let cU = 0;
        if (pU && xU)
          for (const [pU, HU] of Object.entries(xU)) pU !== (null !== zU && void 0 !== zU ? zU : TU.f) && (cU += HU.length);
        const XU = CE(UU, 0, pU, Mp, cU);
        if (XU.isError()) return void MU({
          message: XU.asError().message,
          type: "warning"
        });
        const dU = XU.getValue();
        dU && (OU.current.dispatch({
          changes: {
            from: 0,
            to: EU.length,
            insert: dU
          },
          selection: {
            anchor: dU.length
          }
        }), ya(UU, Mp, dU), HU(dU))
      }));
      const bp = (0, dU.useMemo)((() => {
        if (!JU) return [];
        const {
          MA: UU,
          fsMap: aU
        } = JU;
        DE(UU, aU, Mp, (BU ? Hp.current : dp.current) || "\n");
        const dU = pU && AE(BU ? null !== uU && void 0 !== uU ? uU : "index.ts" : zU),
          HU = [(0, cU.b)({
            jsx: !1,
            typescript: dU
          }), XU.g.highest(XU.d.domEventHandlers({
            keydown: UU => (UU.stopPropagation(), !1)
          })), XU.g.lowest(XU.d.domEventHandlers({
            keydown: UU => "Escape" === UU.key && (Xp.current(), !0)
          })), (0, EU.e)({
            override: [oa(UU, Mp)],
            addToOptions: [ga]
          }), ZU.o.fromClass(class {
            constructor(UU) {
              this.view = UU, this.timeout = null, this.scheduleParse()
            }
            update(UU) {
              (UU.docChanged || UU.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const UU = this.view.viewport.to;
                (0, iU.eb)(this.view.state, UU) || (0, iU.L)(this.view, UU, jU) || this.scheduleParse()
              }), eU))
            }
          }), ...Ep, ...sp, XU.d.lineWrapping, XU.l.define({
            create: KE(UU, RU, Mp),
            update(pU, aU) {
              const EU = aU.effects.some((UU => UU.is(rE)));
              return aU.docChanged || aU.selection || EU ? (ya(UU, Mp, aU.state.doc.toString()), KE(UU, RU, Mp)(aU.state)) : pU
            },
            provide: UU => XU.x.computeN([UU], (pU => pU.field(UU)))
          }), (0, XU.u)(VE(UU, Mp)), (0, bU.g)(nE(pU, UU, Mp)), XU.n.fromClass(class {
            constructor(UU) {
              this.view = UU, this.searchPanel = null
            }
            update(UU) {
              const pU = UU.view.dom.querySelector(".cm-search");
              if (pU !== this.searchPanel) {
                if (this.searchPanel = pU, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (UU => {
                  (0, lU.f)(UU) && UU.stopPropagation()
                }), {
                  capture: !0
                }), this.searchPanel.addEventListener("keydown", (UU => {
                  "Escape" === UU.key && (0, VU.b)(this.view), UU.stopPropagation()
                }))
              }
            }
          })];
        var sU, hU, DU;
        pU && !BU && Ap && HU.push((sU = {
          source: YU.g,
          now: Date.now,
          translate: Rp,
          plainWords: Fp
        }, [Lp.init((() => Sp(sU))), ip(sU), Jp(sU)])), GU && !BU && HU.push((hU = pU ? null !== zU && void 0 !== zU ? zU : TU.f : Xa.d, DU = QU, [sa, XU.n.fromClass(class {
          constructor(UU) {
            this.view = UU, this.onDown = UU => {
              const pU = UU.target instanceof Element && null !== UU.target.closest(".cm-tooltip");
              0 !== UU.button || pU || this.view.state.field(sa) || this.view.dispatch({
                effects: Ha.of(!0)
              })
            }, this.onUp = () => {
              this.view.state.field(sa) && this.view.dispatch({
                effects: Ha.of(!1)
              })
            }, UU.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
          }
          destroy() {
            this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
          }
        }), XU.x.compute(["selection", sa], (UU => Da(UU, hU, DU)))])), tU && !BU && HU.push(ta(pU ? null !== zU && void 0 !== zU ? zU : TU.f : Xa.d, {
          errors: hp,
          logs: vp
        }, tU));
        const vU = Up.current;
        if (vU && !BU) {
          HU.push(...SU(kU, oU, vU.docKey, vU.httpConfig, (UU => {
            var pU;
            null === (pU = wU.current) || void 0 === pU || pU.call(wU, UU)
          }), AU));
          const UU = mU(vU.docKey, vU.existingCursors);
          HU.push(...UU.extensions), cp.current = UU.connect
        } else cp.current = null;
        return HU
      }), [pU, JU, RU, kU, oU, Mp, zU, BU, uU, AU, GU, QU, hp, vp, Ap, tU]);
      if (!JU || !PU && !BU) return (0, wa.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, wa.jsx)(CU.c, {})
      });
      const Cp = BU ? `plugin-${BU}-${null!==uU&&void 0!==uU?uU:"index.ts"}` : PU ? `collab-${PU.clientID}` : `local-${pU}`;
      return (0, wa.jsx)(XU.q, {
        value: BU ? null !== NU && void 0 !== NU ? NU : "" : aU,
        onChange: HU,
        extensions: bp,
        className: "CodeEditorContent",
        theme: FU ? ca : "dark",
        editable: AU && !BU,
        basicSetup: TE,
        onCreateEditor: UU => {
          var pU;
          OU.current = UU, pp.current = null !== (pU = null === PU || void 0 === PU ? void 0 : PU.clientID) && void 0 !== pU ? pU : null, Vp(UU), ap.current && ap.current(), cp.current && (ap.current = cp.current(UU))
        }
      }, Cp)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);