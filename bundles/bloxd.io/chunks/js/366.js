export const id = 366;
export const ids = [366];
export const modules = {
  55332: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => SI
    });
    var IC = zC(55335),
      wC = zC(55391),
      cC = zC(55396),
      gC = zC(81),
      yC = zC(98),
      kC = zC(55415),
      GC = zC(55418),
      vC = zC(8674),
      pC = zC(55422),
      nC = zC(2715),
      MC = zC(55427),
      NC = zC(55442),
      iC = zC.n(NC),
      tC = zC(55400),
      JC = zC(55407),
      fC = zC(2009),
      UC = zC(43261),
      SC = zC(830),
      PC = zC(5094),
      WC = zC(42425),
      VC = zC(1981),
      aC = zC(1670),
      HC = zC(467),
      RC = zC(1574),
      OC = zC(55492),
      bC = zC(55340),
      xC = zC(55349),
      ZC = zC(2744),
      EC = zC(4302),
      QC = zC(37),
      DC = zC(1479),
      uC = zC(43336);
    const qC = 1e4,
      dC = 250,
      hC = 250;

    function TC(CC, FC, zC, IC, wC) {
      let cC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      const gC = (0, PC.z)(zC),
        yC = xC.t.fromClass(class {
          constructor(CC) {
            this.view = CC, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = QC.k.subscribe("codeCollab", (CC => {
              CC.docKey === gC && CC.type === PC.i.Updates && (CC.updates ? this.applyUpdates(CC.updates) : this.pull())
            })), this.runToken = QC.k.subscribe("codeCollabRun", (CC => {
              CC.docKey === gC && (this.queuedRuns.push({
                runId: CC.runId,
                queuedAt: Date.now()
              }), this.sendRuns())
            })), this.pull()
          }
          sendRuns() {
            if ((0, OC.k)(this.view.state).length > 0) return;
            const CC = Date.now() - uC.e / 2;
            for (const {
                runId: FC,
                queuedAt: zC
              }
              of this.queuedRuns) zC >= CC && ZC.gameBridge.send("sendCodeCollab", {
              QF: PC.e.Run,
              DF: gC,
              uF: FC
            });
            this.queuedRuns = []
          }
          applyUpdates(CC) {
            const FC = JSON.parse(CC).map((CC => ({
              clientID: CC.clientID,
              changes: bC.ChangeSet.fromJSON(CC.changes)
            })));
            FC.length > 0 && (this.view.dispatch((0, OC.i)(this.view.state, FC)), wC && wC(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
          }
          clearPushState() {
            this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
          }
          update(CC) {
            cC && (CC.docChanged && this.push(), this.sendCursor())
          }
          push() {
            const CC = (0, OC.k)(this.view.state);
            if (this.pushing || !CC.length) return;
            const FC = Date.now() - this.lastPushTime;
            if (FC < hC) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
              this.pushDelayTimeout = null, this.push()
            }), hC - FC)));
            this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
              this.clearPushState(), this.push()
            }), qC);
            const zC = (0, OC.f)(this.view.state),
              wC = CC.map((CC => ({
                clientID: CC.clientID,
                changes: CC.changes.toJSON()
              }))),
              cC = JSON.stringify(wC);
            cC.length <= PC.j ? ZC.gameBridge.send("sendCodeCollab", {
              QF: PC.e.Push,
              DF: gC,
              uF: zC,
              hF: cC
            }) : (0, DC.postJsonWithMetricsCookiesAndJsonResponse)(`${IC.gsUrl}/code/collab-push`, EC.i["collab-push"].toBuffer({
              gameNameWithVariation: IC.gameNameWithVariation,
              lobbyName: IC.lobbyName,
              docKey: gC,
              version: zC,
              updates: cC
            }), {
              retries: 0
            }).catch((CC => {
              console.error("[CodeCollab] HTTP push failed", CC)
            }))
          }
          pull() {
            if (this.destroyed) return;
            if (this.pulling) return void(this.pullPending = !0);
            this.pulling = !0, this.pullPending = !1;
            const CC = (0, OC.f)(this.view.state);
            (0, DC.postJsonWithMetricsCookiesAndJsonResponse)(`${IC.gsUrl}/code/collab-pull`, EC.i["collab-pull"].toBuffer({
              gameNameWithVariation: IC.gameNameWithVariation,
              lobbyName: IC.lobbyName,
              docKey: gC,
              fromVersion: CC
            }), {
              retries: 1
            }).then((CC => {
              this.destroyed || (CC.fullDoc ? QC.k.sp("codeCollabRejoin", {
                docKey: gC,
                doc: CC.fullDoc,
                version: CC.version
              }) : this.applyUpdates(CC.updates))
            })).catch((CC => {
              console.error("[CodeCollab] Pull failed", CC)
            })).finally((() => {
              this.pulling = !1, this.pullPending && this.pull()
            }))
          }
          sendCursor() {
            const CC = Date.now();
            if (CC - this.lastCursorSent < dC) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
              this.cursorTimeout = null, this.sendCursor()
            }), dC)));
            this.lastCursorSent = CC;
            const FC = this.view.state.selection.main;
            ZC.gameBridge.send("sendCodeCollab", {
              QF: PC.e.Cursor,
              DF: gC,
              mF: FC.anchor,
              LF: FC.head
            })
          }
          destroy() {
            this.destroyed = !0, QC.k.unsubscribe(this.subToken), QC.k.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
          }
        });
      return [(0, OC.e)({
        startVersion: CC,
        clientID: FC
      }), yC]
    }
    var BC = zC(55370);
    const XC = 50,
      mC = 100;
    const LC = 2e3,
      lC = bC.F.define(),
      eC = bC.F.define(),
      sC = bC.F.define();
    class jC extends xC.v {
      constructor(CC, FC, zC) {
        super(), this.colour = CC, this.playerName = FC, this.showName = zC
      }
      toDOM() {
        const CC = document.createElement("span");
        CC.className = "cm-remote-cursor-wrapper", CC.style.borderLeftColor = this.colour;
        const FC = document.createElement("span");
        if (FC.className = "cm-remote-cursor", FC.style.borderLeftColor = this.colour, CC.appendChild(FC), this.showName) {
          const FC = document.createElement("span");
          FC.className = "cm-remote-cursor-name", FC.style.backgroundColor = this.colour, FC.textContent = this.playerName, CC.appendChild(FC)
        }
        return CC
      }
      eq(CC) {
        return this.colour === CC.colour && this.playerName === CC.playerName && this.showName === CC.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function KC(CC, FC) {
      const zC = [],
        IC = [];
      for (const [, gC] of CC) {
        const CC = FC - gC.lastMoved < LC;
        if (zC.push({
            pos: gC.head,
            decoration: xC.e.widget({
              widget: new jC(gC.colour, gC.playerName, CC),
              side: 1
            })
          }), gC.anchor !== gC.head) {
          const CC = Math.min(gC.anchor, gC.head),
            FC = Math.max(gC.anchor, gC.head);
          IC.push({
            from: CC,
            to: FC,
            decoration: xC.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${gC.colour}33`
              }
            })
          })
        }
      }
      const wC = new bC.v,
        cC = [];
      for (const gC of zC) cC.push({
        bias: 1,
        deco: gC.decoration,
        from: gC.pos,
        to: gC.pos
      });
      for (const gC of IC) cC.push({
        bias: 0,
        deco: gC.decoration,
        from: gC.from,
        to: gC.to
      });
      cC.sort(((CC, FC) => CC.from - FC.from || CC.deco.startSide - FC.deco.startSide || CC.bias - FC.bias));
      for (const gC of cC) wC.add(gC.from, gC.to, gC.deco);
      return wC.finish()
    }
    const YC = bC.G.define({
      create: () => ({
        cursors: new Map,
        hw: xC.e.none
      }),
      update(CC, FC) {
        let zC = CC.cursors,
          IC = !1;
        if (FC.docChanged) {
          const CC = new Map;
          for (const [IC, wC] of zC) CC.set(IC, {
            ...wC,
            anchor: FC.changes.mapPos(wC.anchor, 1),
            head: FC.changes.mapPos(wC.head, 1)
          });
          zC = CC, IC = !0
        }
        for (const wC of FC.effects)
          if (wC.is(lC)) {
            if (!Number.isInteger(wC.value.anchor) || !Number.isInteger(wC.value.head)) {
              console.warn(`Code Editor: ignored player ${wC.value.playerId}'s cursor at ${wC.value.anchor}-${wC.value.head}`);
              continue
            }
            const cC = FC.state.doc.length,
              gC = {
                ...wC.value,
                anchor: Math.min(wC.value.anchor, cC),
                head: Math.min(wC.value.head, cC)
              };
            zC === CC.cursors && (zC = new Map(zC)), zC.set(gC.playerId, gC), IC = !0
          } else wC.is(eC) ? zC.has(wC.value) && (zC === CC.cursors && (zC = new Map(zC)), zC.delete(wC.value), IC = !0) : wC.is(sC) && (IC = !0);
        return IC ? {
          cursors: zC,
          hw: KC(zC, Date.now())
        } : CC
      },
      provide: CC => xC.m.hw.from(CC, (CC => CC.hw))
    });

    function rC(CC, FC) {
      const zC = (0, PC.z)(CC);
      return {
        extensions: [YC],
        connect(CC) {
          if (FC) {
            const zC = FC.map((CC => lC.of({
              playerId: CC.playerId,
              playerName: CC.playerName,
              colour: CC.colour,
              anchor: CC.anchor,
              head: CC.head,
              lastMoved: Date.now()
            })));
            zC.length > 0 && CC.dispatch({
              effects: zC
            })
          }
          const IC = QC.k.subscribe("codeCollab", (FC => {
              if (FC.docKey === zC)
                if (FC.type === PC.i.RemoteCursor) CC.dispatch({
                  effects: lC.of({
                    playerId: FC.playerId,
                    playerName: FC.playerName,
                    colour: FC.colour,
                    anchor: FC.anchor,
                    head: FC.head,
                    lastMoved: Date.now()
                  })
                });
                else if (FC.type === PC.i.Presence) {
                const zC = JSON.parse(FC.peers),
                  IC = new Set(zC.map((CC => CC.playerId))),
                  wC = CC.state.field(YC),
                  cC = [];
                for (const [CC] of wC.cursors) IC.has(CC) || cC.push(eC.of(CC));
                cC.length > 0 && CC.dispatch({
                  effects: cC
                })
              }
            })),
            wC = setInterval((() => {
              CC.dom.isConnected ? CC.dispatch({
                effects: sC.of(Date.now())
              }) : clearInterval(wC)
            }), LC);
          return () => {
            QC.k.unsubscribe(IC), clearInterval(wC)
          }
        }
      }
    }

    function AC(CC, FC) {
      if (CC === FC) return null;
      const zC = Math.min(CC.length, FC.length);
      let IC = 0;
      for (; IC < zC && CC[IC] === FC[IC];) IC++;
      let wC = 0;
      for (; wC < zC - IC && CC[CC.length - 1 - wC] === FC[FC.length - 1 - wC];) wC++;
      return {
        from: IC,
        to: CC.length - wC,
        insert: FC.slice(IC, FC.length - wC)
      }
    }
    const oC = bC.F.define(),
      CF = xC.e.mark({
        class: "CodeInsertFlash"
      }),
      FF = bC.G.define({
        create: () => xC.e.none,
        update(CC, FC) {
          let zC = CC.map(FC.changes);
          for (const IC of FC.effects) IC.is(oC) && (zC = IC.value ? xC.e.set(CF.range(IC.value.from, IC.value.to)) : xC.e.none);
          return zC
        },
        provide: CC => xC.m.hw.from(CC)
      }),
      zF = bC.G.define({
        create: () => !1,
        update: (CC, FC) => CC || void 0 !== FC.annotation(bC.N.userEvent) && !FC.annotation(bC.N.remote)
      }),
      IF = [FF, zF];

    function wF(CC) {
      return CC.field(zF)
    }

    function cF(CC, FC) {
      if (!wF(CC)) return null;
      const {
        from: zC,
        to: IC
      } = CC.selection.main, wC = zC + FC.length;
      return {
        changes: {
          from: zC,
          to: IC,
          insert: FC
        },
        selection: {
          anchor: wC
        },
        effects: [xC.m.scrollIntoView(wC, {
          y: "center"
        }), oC.of({
          from: zC,
          to: wC
        })],
        userEvent: "input"
      }
    }
    const gF = bC.F.define(),
      yF = ["CodeLineFlash", "CodeLineFlashAgain"].map((CC => xC.e.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${CC} 1500ms ease-out`
        }
      }))),
      kF = [bC.G.define({
        create: () => xC.e.none,
        update(CC, FC) {
          let zC = CC.map(FC.changes);
          for (const IC of FC.effects)
            if (IC.is(gF)) {
              const CC = yF[zC.iter().value === yF[0] ? 1 : 0];
              zC = null === IC.value ? xC.e.none : xC.e.set(CC.range(IC.value))
            } return zC
        },
        provide: CC => xC.m.hw.from(CC)
      }), xC.t.fromClass(class {
        constructor(CC) {
          this.view = CC, this.timer = void 0
        }
        update(CC) {
          CC.transactions.some((CC => CC.effects.some((CC => CC.is(gF) && null !== CC.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: gF.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      GF = 3e4;

    function vF(CC, FC) {
      const zC = (0, gC.useRef)(null);
      (0, gC.useEffect)((() => {
        var CC;
        (null === (CC = zC.current) || void 0 === CC ? void 0 : CC.path) !== FC && (zC.current = null)
      }), [FC]);
      const IC = CC => {
        var IC;
        const wC = zC.current;
        if (null === CC || void 0 === CC || !CC.dom.isConnected || !wC || wC.path !== FC) return;
        zC.current = null;
        const {
          Kp: gC
        } = wC;
        if (gC && null !== gC.text && performance.now() - gC.at < GF) {
          const FC = AC(CC.state.doc.toString(), gC.text);
          null !== FC && CC.dispatch({
            changes: FC,
            userEvent: gC.placed ? "input" : void 0
          })
        }
        const {
          doc: yC
        } = CC.state, kC = yC.line(Math.min(Math.max(wC.line, 1), yC.lines)), GC = kC.from + Math.min(null !== (IC = wC.column) && void 0 !== IC ? IC : 0, kC.length), vC = [cC.b.scrollIntoView(GC, {
          y: "center"
        }), ...gC ? [] : [gF.of(kC.from)]];
        CC.dispatch({
          selection: {
            anchor: GC
          },
          effects: vC,
          userEvent: null !== gC && void 0 !== gC && gC.placed ? "select" : void 0
        }), !1 !== (null === gC || void 0 === gC ? void 0 : gC.focused) && CC.focus()
      };
      return (0, VC.d)("CodeEditorGoToLine", (FC => {
        zC.current = FC, IC(CC.current)
      })), (0, VC.d)("CodeEditorKeepEdits", (() => {
        const IC = CC.current;
        if (null === IC || !IC.dom.isConnected || null === FC) return;
        const {
          doc: wC,
          selection: cC
        } = IC.state, {
          head: gC
        } = cC.main, yC = wC.lineAt(gC), kC = {
          text: (0, OC.k)(IC.state).length > 0 ? wC.toString() : null,
          at: performance.now(),
          focused: IC.hasFocus,
          placed: wF(IC.state)
        };
        zC.current = {
          path: FC,
          line: yC.number,
          column: gC - yC.from,
          Kp: kC
        }
      })), CC => {
        var wC;
        const cC = zC.current;
        !1 === (null === cC || void 0 === cC || null === (wC = cC.Kp) || void 0 === wC ? void 0 : wC.focused) && cC.path === FC || CC.focus(), IC(CC)
      }
    }
    var pF = zC(5159),
      nF = zC(1598);

    function MF(CC, FC) {
      const {
        t: zC
      } = (0, nF.D)();
      (0, VC.d)("CodeEditorInsertText", (IC => {
        let {
          text: wC,
          focus: cC
        } = IC;
        const gC = CC.current,
          yC = null !== gC && void 0 !== gC && gC.dom.isConnected ? cF(gC.state, wC) : null;
        null !== gC && null !== yC ? (gC.dispatch(yC), cC && gC.focus(), setTimeout((() => {
          gC.dom.isConnected && gC.dispatch({
            effects: oC.of(null)
          })
        }), 1500)) : (0, pF.k)(wC).then((() => {
          FC({
            message: zC("codeEditorWorld:pickCopied", {
              coords: wC
            }),
            type: "success"
          })
        }), (CC => {
          console.error("Pick could not copy the coordinates", CC), FC({
            message: zC("codeEditorWorld:pickPlaceCursor", {
              coords: wC
            }),
            type: "warning"
          })
        }))
      }))
    }
    var NF = zC(43329);

    function iF(CC, FC) {
      var zC;
      if ("ExportDeclaration" === CC.name) {
        var IC;
        const zC = null !== (IC = CC.getChild("FunctionDeclaration")) && void 0 !== IC ? IC : CC.getChild("VariableDeclaration");
        return zC ? iF(zC, FC) : []
      }
      if ("FunctionDeclaration" === CC.name || "VariableDeclaration" === CC.name) return CC.getChildren("VariableDefinition");
      const wC = "ExpressionStatement" === CC.name ? null === (zC = CC.getChild("AssignmentExpression")) || void 0 === zC ? void 0 : zC.firstChild : null;
      return "VariableName" === (null === wC || void 0 === wC ? void 0 : wC.name) ? [wC] : "MemberExpression" === (null === wC || void 0 === wC ? void 0 : wC.name) && "globalThis." === FC(wC.from, wC.from + 11) && wC.lastChild ? [wC.lastChild] : []
    }

    function tF(CC, FC, zC) {
      const IC = new Map;
      for (let wC = CC.topNode.firstChild; null !== wC; wC = wC.nextSibling)
        for (const CC of iF(wC, FC)) {
          const cC = FC(CC.from, CC.to);
          zC.has(cC) && (IC.delete(cC), IC.set(cC, {
            callback: cC,
            from: wC.from,
            to: wC.to
          }))
        }
      return [...IC.values()]
    }
    var JF = zC(43239);
    const fF = 3e3;

    function UF(CC, FC) {
      const zC = Math.max(1, CC.windowMs / 1e3);
      return CC.callbacks.filter((CC => {
        let {
          callback: FC
        } = CC;
        return FC !== JF.h
      })).map((CC => {
        let {
          callback: IC,
          runs: wC,
          recentRuns: cC,
          errors: gC,
          ms: yC,
          lastRanAt: kC
        } = CC;
        const GC = null === kC ? null : Math.max(0, FC - kC),
          vC = cC / zC;
        let pC = "waiting";
        return null !== GC && (pC = vC > 1 ? "running" : "ran"), {
          callback: IC,
          state: pC,
          runs: wC,
          errors: gC,
          ms: yC,
          fresh: null !== GC && GC <= fF,
          perSecond: vC,
          agoMs: GC
        }
      }))
    }

    function SF(CC) {
      return CC >= 10 ? 5 * Math.round(CC / 5) : Math.max(1, Math.round(CC))
    }

    function PF(CC) {
      return CC < 10 ? Math.round(10 * CC) / 10 : CC < 1e3 ? Math.round(CC) : 100 * Math.round(CC / 100)
    }

    function WF(CC) {
      const FC = Math.floor(CC / 1e3);
      return FC < 60 ? {
        unit: "s",
        count: FC
      } : {
        unit: "min",
        count: Math.floor(FC / 60)
      }
    }
    var VF = zC(10422),
      aF = zC(1623);

    function HF(CC, FC) {
      return (0, nF.x)(aF.e.get().getCurrentLanguageCode(), CC, FC)
    }

    function RF() {
      return aF.e.get().getCurrentLanguageCode() === aF.c.ENGLISH ? VF.j : new Map
    }

    function OF(CC, FC) {
      let {
        agoMs: zC
      } = CC;
      if (null === zC || zC < 1e3) return FC("codeEditorWhatRan:justNow");
      const {
        unit: IC,
        count: wC
      } = WF(zC);
      return FC("s" === IC ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(wC)
      })
    }

    function bF(CC, FC) {
      let {
        errors: zC
      } = CC;
      return 1 === zC ? FC("codeEditorConsole:activityErrorsOne") : FC("codeEditorConsole:activityErrors", {
        count: String(zC)
      })
    }

    function xF(CC, FC) {
      let {
        ms: zC
      } = CC;
      const IC = PF(zC);
      return IC < 1e3 ? FC("codeEditorWhatRan:msTotal", {
        ms: String(IC)
      }) : FC("codeEditorWhatRan:secondsTotal", {
        seconds: (IC / 1e3).toFixed(1)
      })
    }

    function ZF(CC, FC) {
      let zC;
      return "waiting" === CC.state ? FC("codeEditorWhatRan:notYet") : (zC = "running" === CC.state ? FC("codeEditorWhatRan:running", {
        count: String(SF(CC.perSecond))
      }) : 1 === CC.runs ? FC("codeEditorWhatRan:ranOnce", {
        ago: OF(CC, FC)
      }) : FC("codeEditorWhatRan:ranTimes", {
        count: String(CC.runs),
        ago: OF(CC, FC)
      }), zC = FC("codeEditorWhatRan:withTotal", {
        label: zC,
        total: xF(CC, FC)
      }), CC.errors > 0 ? FC("codeEditorWhatRan:withErrors", {
        label: zC,
        errors: bF(CC, FC)
      }) : zC)
    }

    function EF(CC, FC, zC) {
      const IC = zC.get(CC);
      return void 0 === IC ? FC("codeEditorWhatRan:waitsForUnknown") : FC("codeEditorWhatRan:waitsFor", {
        when: IC
      })
    }
    const QF = 1e3,
      DF = 3e3,
      uF = bC.F.define(),
      qF = bC.G.define({
        create: () => null,
        update(CC, FC) {
          for (const zC of FC.effects) zC.is(uF) && (CC = zC.value);
          return CC
        }
      });

    function dF(CC) {
      var FC;
      return JSON.stringify(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.map((CC => {
        let {
          callback: FC,
          state: zC,
          runs: IC,
          errors: wC,
          ms: cC,
          fresh: gC,
          perSecond: yC,
          agoMs: kC
        } = CC;
        return [FC, zC, IC, wC, PF(cC), gC, SF(yC), null === kC ? null : WF(kC)]
      }))) && void 0 !== FC ? FC : null)
    }

    function hF(CC) {
      var FC;
      let {
        source: zC,
        now: IC
      } = CC;
      const {
        activity: wC,
        runs: cC
      } = zC.getState();
      return null === wC || "notStarted" === (null === (FC = (0, NF.j)(cC)) || void 0 === FC ? void 0 : FC.verdict) ? null : UF(wC, IC())
    }

    function TF(CC) {
      return xC.t.fromClass(class {
        constructor(FC) {
          this.view = FC, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = dF(FC.state.field(qF)), this.unsubscribe = CC.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), QF)
        }
        refresh() {
          let FC = hF(CC);
          const zC = this.view.state.field(qF);
          null === FC && null !== zC ? (this.clearedAt ??= CC.now(), CC.now() - this.clearedAt < DF && (FC = zC)) : this.clearedAt = null;
          const IC = dF(FC);
          IC !== this.shown && (this.shown = IC, this.view.dispatch({
            effects: uF.of(FC)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class BF extends xC.v {
      constructor(CC, FC) {
        super(), this.text = CC, this.className = FC
      }
      eq(CC) {
        return CC.text === this.text && CC.className === this.className
      }
      toDOM() {
        const CC = document.createElement("span");
        return CC.className = this.className, CC.textContent = this.text, CC
      }
    }
    class XF extends xC.v {
      constructor(CC, FC) {
        super(), this.title = CC, this.text = FC
      }
      eq(CC) {
        return CC.title === this.title && CC.text === this.text
      }
      toDOM() {
        const CC = document.createElement("div");
        CC.className = "WhatRanWaitingBox";
        const FC = document.createElement("strong");
        return FC.textContent = this.title, CC.append(FC, ` ${this.text}`), CC
      }
    }

    function mF(CC) {
      let {
        state: FC,
        fresh: zC,
        errors: IC
      } = CC;
      return `WhatRan-${FC}${zC?" WhatRanFresh":""}${IC>0?" WhatRanErrors":""}`
    }

    function LF(CC, FC) {
      let {
        translate: zC,
        plainWords: IC
      } = FC;
      const wC = CC.field(qF);
      if (null === wC) return xC.e.none;
      const cC = new Map(wC.map((CC => [CC.callback, CC]))),
        gC = (FC, zC) => CC.sliceDoc(FC, zC),
        yC = IC(),
        kC = [];
      for (const {
          callback: GC,
          from: vC,
          to: pC
        }
        of tF((0, BC.pb)(CC), gC, new Set(cC.keys()))) {
        const FC = cC.get(GC),
          IC = mF(FC),
          wC = xC.e.line({
            class: `WhatRanLine ${IC}`
          }),
          gC = CC.doc.lineAt(vC),
          nC = CC.doc.lineAt(pC);
        for (let zC = gC.number; zC <= nC.number; zC++) kC.push(wC.range(CC.doc.line(zC).from));
        const MC = new BF(ZF(FC, zC), `WhatRanLabel ${IC}`);
        if (kC.push(xC.e.widget({
            widget: MC,
            side: 1
          }).range(gC.to)), "waiting" === FC.state) {
          const CC = new XF(zC("codeEditorWhatRan:waitingTitle"), EF(GC, zC, yC));
          kC.push(xC.e.widget({
            widget: CC,
            block: !0,
            side: 2
          }).range(gC.to))
        }
      }
      return xC.e.set(kC, !0)
    }

    function lF(CC) {
      return bC.G.define({
        create: FC => LF(FC, CC),
        update: (FC, zC) => zC.state.field(qF) !== zC.startState.field(qF, !1) || zC.docChanged || (0, BC.pb)(zC.state) !== (0, BC.pb)(zC.startState) ? LF(zC.state, CC) : FC,
        provide: CC => xC.m.hw.from(CC)
      })
    }
    var eF = zC(55388);
    const sF = "#e45649",
      jF = "#383a42",
      KF = "#696c77",
      YF = "#986801",
      rF = "#e5e5e6",
      AF = "#fafafa",
      oF = "#eaeaeb",
      Cz = "#526fff",
      Fz = xC.m.theme({
        "&": {
          color: jF,
          backgroundColor: AF
        },
        ".cm-content": {
          caretColor: Cz
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Cz
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: jF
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
          backgroundColor: AF,
          color: KF,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: rF
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: oF
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: oF,
          borderBottomColor: oF
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: rF,
            color: jF
          }
        }
      }, {
        dark: !1
      }),
      zz = BC.b.define([{
        tag: eF.j.keyword,
        color: "#a626a4"
      }, {
        tag: [eF.j.name, eF.j.deleted, eF.j.character, eF.j.propertyName, eF.j.macroName],
        color: sF
      }, {
        tag: [eF.j.function(eF.j.variableName), eF.j.labelName],
        color: "#4078f2"
      }, {
        tag: [eF.j.color, eF.j.constant(eF.j.name), eF.j.standard(eF.j.name)],
        color: YF
      }, {
        tag: [eF.j.definition(eF.j.name), eF.j.separator],
        color: jF
      }, {
        tag: [eF.j.typeName, eF.j.className, eF.j.number, eF.j.changed, eF.j.annotation, eF.j.modifier, eF.j.self, eF.j.namespace],
        color: "#c18401"
      }, {
        tag: [eF.j.operator, eF.j.operatorKeyword, eF.j.url, eF.j.escape, eF.j.regexp, eF.j.link, eF.j.special(eF.j.string)],
        color: "#0184bc"
      }, {
        tag: [eF.j.meta, eF.j.comment],
        color: KF
      }, {
        tag: eF.j.strong,
        fontWeight: "bold"
      }, {
        tag: eF.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: eF.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: eF.j.link,
        color: KF,
        textDecoration: "underline"
      }, {
        tag: eF.j.heading,
        fontWeight: "bold",
        color: sF
      }, {
        tag: [eF.j.atom, eF.j.bool, eF.j.special(eF.j.variableName)],
        color: YF
      }, {
        tag: [eF.j.processingInstruction, eF.j.string, eF.j.inserted],
        color: "#50a14f"
      }, {
        tag: eF.j.invalid,
        color: "#000000"
      }]),
      Iz = [Fz, (0, BC.jb)(zz)];
    var wz = zC(43360),
      cz = zC(55498);
    const gz = cC.d.define(),
      yz = cC.h.define({
        create: () => !1,
        update(CC, FC) {
          for (const zC of FC.effects) zC.is(gz) && (CC = zC.value);
          return CC
        }
      }),
      kz = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Gz(CC, FC, zC) {
      const IC = CC.selection.main;
      return IC.empty || CC.field(yz) || CC.sliceDoc(IC.from, IC.to).trim().length < 2 ? null : {
        pos: IC.from,
        above: !0,
        create: CC => {
          const IC = document.createElement("div");
          IC.className = "CodeSelectionActions", IC.setAttribute("role", "toolbar"), IC.setAttribute("aria-label", "AI Helper: picked code");
          for (const {
              action: wC,
              label: cC
            }
            of kz) {
            if (!zC && "explain" !== wC) continue;
            const gC = document.createElement("button");
            gC.type = "button", gC.textContent = cC, "change" !== wC && (gC.title = cz.b, gC.dataset.asksAi = "true"), gC.addEventListener("mousedown", (CC => {
              CC.preventDefault()
            })), gC.addEventListener("click", (() => {
              const zC = CC.state.selection.main;
              if (zC.empty) return;
              const IC = {
                action: wC,
                path: FC,
                fromLine: CC.state.doc.lineAt(zC.from).number,
                toLine: CC.state.doc.lineAt(zC.to > zC.from && CC.state.doc.lineAt(zC.to).from === zC.to ? zC.to - 1 : zC.to).number,
                text: CC.state.sliceDoc(zC.from, zC.to)
              };
              QC.k.sp("WorldCodeAiSelection", IC), CC.dispatch({
                selection: {
                  anchor: zC.to
                }
              })
            })), IC.appendChild(gC)
          }
          return {
            dom: IC
          }
        }
      }
    }
    var vz = zC(43322);
    const pz = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      nz = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function Mz(CC, FC) {
      const zC = CC[FC];
      let IC = "",
        wC = !1,
        cC = FC + 1;
      for (; cC < CC.length && CC[cC] !== zC && ("`" === zC || "\n" !== CC[cC]);)
        if ("\\" !== CC[cC]) "`" === zC && "$" === CC[cC] && "{" === CC[cC + 1] && (wC = !0), wC || (IC += CC[cC]), cC++;
        else {
          var gC;
          const FC = null !== (gC = CC[cC + 1]) && void 0 !== gC ? gC : "";
          var yC;
          wC || (IC += null !== (yC = nz[FC]) && void 0 !== yC ? yC : FC), cC += 2
        } return {
        end: cC + 1,
        text: IC,
        dynamic: wC
      }
    }

    function Nz(CC) {
      const FC = [],
        zC = new Map,
        IC = [];
      let wC = 1,
        cC = 0;
      for (; cC < CC.length;) {
        const yC = CC[cC];
        if ("\n" === yC) wC++, cC++;
        else if ("/" === yC && "/" === CC[cC + 1]) cC = CC.indexOf("\n", cC), cC = -1 === cC ? CC.length : cC;
        else if ("/" === yC && "*" === CC[cC + 1]) {
          const FC = CC.indexOf("*/", cC + 2),
            zC = -1 === FC ? CC.length : FC + 2;
          wC += CC.slice(cC, zC).split("\n").length - 1, cC = zC
        } else if ("'" === yC || '"' === yC || "`" === yC) {
          const {
            end: FC
          } = Mz(CC, cC);
          wC += CC.slice(cC, FC).split("\n").length - 1, cC = FC
        } else if ("{" === yC) IC.push(cC++);
        else if ("}" === yC) {
          const CC = IC.pop();
          void 0 !== CC && zC.set(CC, cC), cC++
        } else {
          var gC;
          pz.lastIndex = cC;
          if (!(/[\w$.]/.test(null !== (gC = CC[cC - 1]) && void 0 !== gC ? gC : "") ? null : pz.exec(CC))) {
            cC++;
            continue
          }
          const zC = pz.lastIndex,
            IC = CC[zC],
            yC = "'" === IC || '"' === IC || "`" === IC ? Mz(CC, zC).text : "";
          FC.push({
            pos: cC,
            line: wC,
            literal: "" === yC ? null : yC
          }), cC = zC
        }
      }
      return {
        code: CC,
        logCalls: FC,
        closingBrace: zC
      }
    }

    function iz(CC, FC) {
      const zC = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${IC=FC,IC.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var IC;
      const wC = [...CC.matchAll(zC)];
      if (1 !== wC.length) return;
      const {
        index: cC
      } = wC[0];
      return {
        line: CC.slice(0, cC).split("\n").length,
        index: cC,
        end: cC + wC[0][0].length
      }
    }

    function tz(CC, FC) {
      var zC;
      return null === (zC = iz(CC, FC)) || void 0 === zC ? void 0 : zC.line
    }

    function Jz(CC, FC) {
      const zC = iz(CC.code, FC);
      if (!zC) return;
      const IC = CC.code.indexOf("\n", CC.code.indexOf("\n", zC.end) + 1),
        wC = -1 === IC ? CC.code.length : IC;
      for (const [cC, gC] of CC.closingBrace)
        if (cC >= zC.end && cC < wC) return {
          from: cC,
          to: gC
        }
    }

    function fz(CC, FC, zC, IC) {
      const wC = new Map;
      for (const gC of new Set([...IC, zC])) {
        const FC = Jz(CC, gC);
        FC && wC.set(gC, FC)
      }
      if (zC !== JF.h && !wC.has(zC)) return;
      const cC = CC.logCalls.filter((CC => {
        if (null !== CC.literal && !FC.startsWith(`"${CC.literal}`)) return !1;
        for (const [FC, IC] of wC)
          if (FC !== zC && CC.pos > IC.from && CC.pos < IC.to) return !1;
        return !0
      }));
      return 1 === cC.length ? cC[0].line : void 0
    }

    function Uz(CC) {
      var FC;
      const zC = CC.runs.at(-1);
      return "pending" === (null === zC || void 0 === zC ? void 0 : zC.verdict) ? null : null !== (FC = null === zC || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : 0
    }

    function Sz(CC) {
      const FC = Uz(CC);
      return CC.entries.filter((CC => CC.runId === FC))
    }

    function Pz(CC, FC) {
      return "notStarted" === CC.kind || "notStarted" !== (null === FC || void 0 === FC ? void 0 : FC.verdict) && ("error" === CC.kind || "log" === CC.kind)
    }

    function Wz(CC, FC, zC) {
      const IC = (0, JF.l)(CC.kind);
      return {
        line: FC,
        kind: IC ? "error" : "log",
        anchor: zC,
        ...void 0 !== CC.callback ? {
          callback: CC.callback
        } : {},
        text: IC ? (0, vz.c)(CC.text).text : CC.text,
        raw: CC.text,
        count: CC.count,
        lastAt: CC.lastAt,
        emptyValue: IC && /\b(?:undefined|null)\b/.test(CC.text),
        entryIds: [CC.id]
      }
    }

    function Vz(CC) {
      return ("error" === CC.kind ? 2 : 0) + ("line" === CC.anchor ? 1 : 0)
    }

    function az(CC, FC) {
      const [zC, IC] = Vz(FC) > Vz(CC) || Vz(FC) === Vz(CC) && FC.lastAt >= CC.lastAt ? [FC, CC] : [CC, FC];
      return {
        ...zC,
        count: zC.kind === IC.kind ? zC.count + IC.count : zC.count,
        lastAt: Math.max(zC.lastAt, IC.lastAt),
        entryIds: [...zC.entryIds, ...IC.entryIds]
      }
    }

    function Hz(CC, FC, zC, IC) {
      var wC;
      const cC = CC.runs.at(-1),
        gC = null !== (wC = null === cC || void 0 === cC ? void 0 : cC.callbacks) && void 0 !== wC ? wC : [],
        yC = new Map,
        kC = CC => {
          const FC = yC.get(CC.line);
          yC.set(CC.line, FC ? az(FC, CC) : CC)
        };
      let GC;
      for (const vC of Sz(CC)) {
        if (!Pz(vC, cC) || !((0, JF.l)(vC.kind) ? IC.errors : IC.logs)) continue;
        if (vC.location) {
          vC.location.path === FC && kC(Wz(vC, vC.location.line, "line"));
          continue
        }
        const CC = vC.codeBlock && FC === wz.b ? JF.h : vC.callback;
        if (void 0 === CC) continue;
        if ("log" === vC.kind) {
          GC ??= Nz(zC);
          const FC = fz(GC, vC.text, CC, gC);
          void 0 !== FC && kC(Wz(vC, FC, "line"));
          continue
        }
        const wC = CC === JF.h ? void 0 : tz(zC, CC);
        void 0 !== wC && kC(Wz(vC, wC, "callback"))
      }
      return [...yC.values()].sort(((CC, FC) => CC.line - FC.line))
    }

    function Rz(CC) {
      return "log" === CC.kind ? CC.text : (0, vz.c)(CC.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
    }

    function Oz(CC) {
      return "log" === CC.kind ? "whereLog" : "callback" === CC.anchor ? "whereCallback" : CC.emptyValue ? "whereEmpty" : "whereLine"
    }

    function bz(CC, FC, zC) {
      const IC = CC.filter(FC).sort(((CC, FC) => Vz(FC) - Vz(CC) || CC.line - FC.line));
      return new Set(IC.slice(0, zC))
    }

    function xz(CC, FC, zC) {
      if (zC < 1 || zC > CC.lines) return null;
      const {
        from: IC,
        to: wC
      } = CC.line(zC);
      return {
        pos: FC.mapPos(IC, 1),
        stale: !1 !== FC.touchesRange(IC, wC)
      }
    }

    function Zz(CC, FC) {
      return (0, nF.x)(aF.e.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${CC}`, FC)
    }

    function Ez(CC, FC, zC) {
      const IC = document.createElement(CC);
      return IC.className = FC, zC.appendChild(IC), IC
    }
    class Qz {
      constructor(CC) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const FC = Ez("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = Ez("strong", "cm-codeNotePopoverTitle", FC);
        const zC = Ez("button", "cm-codeNotePopoverClose", FC);
        zC.type = "button", zC.textContent = "\xd7", zC.setAttribute("aria-label", Zz("close")), zC.addEventListener("mousedown", (CC => {
          CC.preventDefault()
        })), zC.addEventListener("click", CC), this.value = Ez("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ez("div", "cm-codeNotePopoverCount", this.dom), this.where = Ez("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ez("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = Zz("stale"), this.raw = Ez("details", "cm-codeNotePopoverRaw", this.dom), Ez("summary", "", this.raw).textContent = Zz("raw"), this.rawText = Ez("pre", "", this.raw)
      }
      show(CC) {
        var FC;
        const zC = "error" === CC.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", zC), this.title.textContent = zC ? CC.text : Zz("logTitle"), this.value.hidden = zC, this.value.textContent = zC ? "" : CC.text, this.count.hidden = CC.count < 2, this.count.textContent = Zz(zC ? "happened" : "printed", {
          count: String(CC.count)
        }), this.where.textContent = Zz(Oz(CC), {
          callback: null !== (FC = CC.callback) && void 0 !== FC ? FC : ""
        }), this.stale.hidden = !CC.stale, this.raw.hidden = !zC || CC.raw === CC.text, this.rawText.textContent = CC.raw
      }
    }
    const Dz = 3,
      uz = 250,
      qz = new WeakMap,
      dz = bC.F.define(),
      hz = bC.F.define();

    function Tz(CC, FC, zC) {
      return FC.notes.flatMap((IC => {
        const wC = xz(FC.ran, FC.changes, IC.line);
        return wC ? [{
          ...IC,
          path: CC,
          lineNow: zC.lineAt(wC.pos).number,
          stale: wC.stale || FC.lostEdits
        }] : []
      }))
    }

    function Bz(CC) {
      return JSON.stringify(CC.map((CC => {
        let {
          line: FC,
          kind: zC,
          anchor: IC,
          count: wC,
          text: cC
        } = CC;
        return [FC, zC, IC, wC, cC]
      })))
    }
    class Xz extends xC.v {
      constructor(CC, FC) {
        super(), this.note = CC, this.toggle = FC
      }
      eq(CC) {
        const [FC, zC] = [this.note, CC.note];
        return FC.line === zC.line && FC.kind === zC.kind && FC.anchor === zC.anchor && FC.text === zC.text && FC.count === zC.count && FC.stale === zC.stale
      }
      toDOM() {
        const {
          note: CC
        } = this, FC = document.createElement("span");
        FC.className = `cm-codeNoteChip cm-codeNote-${CC.kind}`, FC.classList.toggle("cm-codeNoteSomewhere", "callback" === CC.anchor), FC.classList.toggle("cm-codeNoteStale", CC.stale), FC.setAttribute("role", "button"), FC.title = CC.text;
        const zC = document.createElement("span");
        if (zC.className = "cm-codeNoteChipText", zC.textContent = Rz(CC), FC.appendChild(zC), CC.count > 1) {
          const zC = document.createElement("span");
          zC.className = "cm-codeNoteChipCount", zC.textContent = `\xd7${CC.count}`, FC.appendChild(zC)
        }
        return FC.addEventListener("mousedown", (CC => {
          CC.preventDefault()
        })), FC.addEventListener("click", (() => {
          this.toggle(CC.line)
        })), FC
      }
    }
    class mz extends xC.q {
      constructor(CC) {
        super(), this.note = CC
      }
      eq(CC) {
        var FC, zC, IC, wC, cC, gC;
        return (null === (FC = this.note) || void 0 === FC ? void 0 : FC.kind) === (null === (zC = CC.note) || void 0 === zC ? void 0 : zC.kind) && (null === (IC = this.note) || void 0 === IC ? void 0 : IC.anchor) === (null === (wC = CC.note) || void 0 === wC ? void 0 : wC.anchor) && (null === (cC = this.note) || void 0 === cC ? void 0 : cC.stale) === (null === (gC = CC.note) || void 0 === gC ? void 0 : gC.stale)
      }
      toDOM() {
        const CC = document.createElement("span"),
          {
            note: FC
          } = this;
        return CC.className = FC ? `cm-codeNoteDot cm-codeNote-${FC.kind}` : "cm-codeNoteDot", CC.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === FC || void 0 === FC ? void 0 : FC.anchor)), CC.classList.toggle("cm-codeNoteStale", !0 === (null === FC || void 0 === FC ? void 0 : FC.stale)), CC
      }
    }

    function Lz(CC, FC, zC) {
      var IC;
      if (!FC.errors && !FC.logs) return [];
      const wC = null !== (IC = qz.get(zC)) && void 0 !== IC ? IC : new Map;
      qz.set(zC, wC);
      const cC = bC.G.define({
          create(IC) {
            const cC = zC.getState(),
              gC = Uz(cC),
              yC = wC.get(CC),
              kC = {
                ran: IC.doc,
                changes: bC.ChangeSet.empty(IC.doc.length),
                lostEdits: !1
              };
            let GC = kC;
            yC && yC.runKey === gC && (GC = yC.changes.apply(yC.ran).eq(IC.doc) ? yC : {
              ...kC,
              lostEdits: !0
            });
            const vC = null === gC ? [] : Hz(cC, CC, GC.ran.toString(), FC),
              pC = {
                runKey: gC,
                ran: GC.ran,
                changes: GC.changes,
                lostEdits: GC.lostEdits,
                notes: vC,
                openLine: null
              };
            return {
              ...pC,
              placed: Tz(CC, pC, IC.doc)
            }
          },
          update(FC, zC) {
            let IC = FC;
            zC.docChanged && (IC = {
              ...IC,
              changes: IC.changes.compose(zC.changes)
            });
            for (const CC of zC.effects)
              if (CC.is(dz)) {
                const {
                  runKey: FC,
                  notes: wC
                } = CC.value, cC = FC !== IC.runKey;
                cC && null !== IC.runKey && (IC = {
                  ...IC,
                  ran: zC.state.doc,
                  changes: bC.ChangeSet.empty(zC.state.doc.length),
                  lostEdits: !1
                }), IC = {
                  ...IC,
                  runKey: FC,
                  notes: wC,
                  openLine: cC ? null : IC.openLine
                }
              } else CC.is(hz) && (IC = {
                ...IC,
                openLine: CC.value
              });
            return IC === FC ? FC : {
              ...IC,
              placed: Tz(CC, IC, zC.state.doc)
            }
          },
          provide: CC => xC.tb.compute([CC], (FC => {
            const {
              openLine: zC,
              placed: IC
            } = FC.field(CC), wC = IC.find((CC => CC.line === zC));
            return wC ? {
              pos: FC.doc.line(wC.lineNow).to,
              above: !1,
              create: yC(wC.line)
            } : null
          }))
        }),
        gC = new Map;

      function yC(CC) {
        let FC = gC.get(CC);
        return FC || (FC = FC => {
          const zC = new Qz((() => {
              FC.dispatch({
                effects: hz.of(null)
              })
            })),
            IC = FC => {
              const IC = FC.field(cC).placed.find((FC => FC.line === CC));
              IC && zC.show(IC)
            };
          return IC(FC.state), {
            dom: zC.dom,
            update: CC => {
              IC(CC.state)
            }
          }
        }, gC.set(CC, FC)), FC
      }
      const kC = xC.t.fromClass(class {
          constructor(CC) {
            this.view = CC, this.hw = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = CC => {
              const FC = this.view.state.field(cC).openLine;
              this.view.dispatch({
                effects: hz.of(FC === CC ? null : CC)
              })
            }, this.hw = this.chips(), this.unsubscribe = zC.subscribe((() => {
              this.schedule()
            }))
          }
          update(FC) {
            const zC = FC.state.field(cC);
            (FC.docChanged || FC.viewportChanged || FC.startState.field(cC) !== zC) && (this.hw = this.chips()), FC.docChanged && this.schedule(), wC.set(CC, zC)
          }
          destroy() {
            var CC;
            window.clearTimeout(null !== (CC = this.timer) && void 0 !== CC ? CC : void 0), this.unsubscribe()
          }
          chips() {
            const {
              state: CC
            } = this.view, FC = [...bz(CC.field(cC).placed, (FC => {
              const {
                from: zC,
                to: IC
              } = CC.doc.line(FC.lineNow);
              return this.view.zzC.some((CC => CC.from <= IC && CC.to >= zC))
            }), Dz)].map((FC => xC.e.widget({
              widget: new Xz(FC, this.toggle),
              side: 1
            }).range(CC.doc.line(FC.lineNow).to)));
            return xC.e.set(FC, !0)
          }
          schedule() {
            null === this.timer && (this.timer = window.setTimeout((() => {
              this.timer = null, this.refresh()
            }), uz))
          }
          refresh() {
            const IC = zC.getState(),
              wC = Uz(IC),
              gC = this.view.state.field(cC),
              yC = wC !== gC.runKey && null !== gC.runKey ? this.view.state.doc : gC.ran,
              kC = null === wC ? [] : Hz(IC, CC, yC.toString(), FC);
            wC === gC.runKey && Bz(kC) === Bz(gC.notes) || this.view.dispatch({
              effects: dz.of({
                runKey: wC,
                notes: kC
              })
            })
          }
        }, {
          provide: CC => xC.m.hw.of((FC => {
            var zC, IC;
            return null !== (zC = null === (IC = FC.plugin(CC)) || void 0 === IC ? void 0 : IC.hw) && void 0 !== zC ? zC : xC.e.none
          }))
        }),
        GC = (CC, FC) => {
          const {
            placed: zC,
            openLine: IC
          } = CC.state.field(cC), wC = zC.find((CC => CC.lineNow === FC));
          return !!wC && (CC.dispatch({
            effects: hz.of(IC === wC.line ? null : wC.line)
          }), !0)
        };
      return [cC, kC, (0, xC.N)({
        class: "cm-codeNotesGutter",
        markers: CC => {
          const {
            doc: FC
          } = CC.state, zC = CC.state.field(cC).placed.map((CC => new mz(CC).range(FC.line(CC.lineNow).from)));
          return bC.y.of(zC, !0)
        },
        initialSpacer: () => new mz(null),
        domEventHandlers: {
          mousedown: (CC, FC, zC) => {
            const IC = GC(CC, CC.state.doc.lineAt(FC.from).number);
            return IC && zC.preventDefault(), IC
          }
        }
      })]
    }
    var lz = zC(43299);

    function ez(CC, FC, zC) {
      const IC = zC || "\n",
        wC = CC.getSourceFile(FC);
      (null === wC || void 0 === wC ? void 0 : wC.text) !== IC && (wC && CC.deleteFile(FC), CC.createFile(FC, IC))
    }
    const sz = new WeakMap;

    function jz(CC, FC) {
      let zC;
      const IC = new Map;
      return wC => {
        var cC, gC, yC;
        null === (cC = zC) || void 0 === cC || cC.disconnect(), zC = new Yz;
        const kC = zC.whenVisible,
          GC = CC.languageService.getCompletionsAtPosition(FC, wC.pos, {}),
          vC = CC.getSourceFile(FC);
        if (!GC) return {
          from: wC.pos,
          options: []
        };
        let pC = null !== (gC = null === (yC = GC.optionalReplacementSpan) || void 0 === yC ? void 0 : yC.start) && void 0 !== gC ? gC : wC.pos;
        if (!GC.optionalReplacementSpan) {
          const CC = wC.state.doc.sliceString(0, wC.pos);
          for (; pC > 0 && /[\w$]/.test(CC[pC - 1]);) pC--
        }
        const nC = GC.entries.filter((CC => CC.kind !== iC().ScriptElementKind.warning));
        return {
          from: pC,
          options: nC.map((zC => {
            var cC, gC, yC, GC;
            const nC = null !== (cC = null === (gC = zC.replacementSpan) || void 0 === gC ? void 0 : gC.start) && void 0 !== cC ? cC : pC,
              MC = zC.replacementSpan ? zC.replacementSpan.start + zC.replacementSpan.length : wC.pos,
              NC = null !== (yC = zC.insertText) && void 0 !== yC ? yC : zC.name;
            let tC;
            const JC = () => (tC || CC.getSourceFile(FC) !== vC || (tC = CC.languageService.getCompletionEntryDetails(FC, wC.pos, zC.name, {}, zC.source, {}, zC.data)), tC),
              fC = {
                label: zC.name,
                info: () => {
                  var CC;
                  const FC = iC().displayPartsToString(null === (CC = JC()) || void 0 === CC ? void 0 : CC.documentation);
                  return FC ? document.createTextNode(FC) : null
                },
                apply: CC => {
                  CC.dispatch({
                    changes: {
                      from: nC,
                      to: MC,
                      insert: NC
                    },
                    selection: {
                      anchor: nC + NC.length
                    }
                  })
                }
              };
            return sz.set(fC, {
              details: JC,
              whenVisible: kC,
              knownType: IC,
              typeKey: `${zC.name}\0${null!==(GC=zC.source)&&void 0!==GC?GC:""}`
            }), fC
          }))
        }
      }
    }
    const Kz = {
      position: 80,
      render(CC) {
        const FC = sz.get(CC);
        if (!FC) return null;
        const zC = document.createElement("span");
        return zC.className = "cm-completionDetail", zC.textContent = FC.knownType.get(FC.typeKey) || "\xa0", FC.whenVisible(zC, (() => {
          const CC = FC.details();
          if (CC) {
            const IC = iC().displayPartsToString(CC.displayParts);
            FC.knownType.set(FC.typeKey, IC), zC.textContent = IC || "\xa0"
          }
        })), zC
      }
    };
    class Yz {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((CC => {
          for (const IC of CC) {
            var FC, zC;
            if (IC.isIntersecting) null === (FC = this.observer) || void 0 === FC || FC.unobserve(IC.target), null === (zC = this.callbacks.get(IC.target)) || void 0 === zC || zC()
          }
        })), this.whenVisible = (CC, FC) => {
          this.observer ? (this.callbacks.set(CC, FC), this.observer.observe(CC)) : FC()
        }
      }
      disconnect() {
        var CC;
        null === (CC = this.observer) || void 0 === CC || CC.disconnect()
      }
    }
    var rz = zC(1449);
    const Az = new Set(["(", "{", "[", "<"]),
      oz = new Set([")", "}", "]", ">"]),
      CI = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function FI(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function zC(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const IC = [];
        for (const wC of CC) {
          let CC;
          CC = "punctuation" === wC.kind ? CI.text : "parameterName" === wC.kind ? CI.parameterName : FC, IC.push({
            str: wC.text,
            style: {
              color: CC,
              opacity: zC ? .5 : void 0
            }
          })
        }
        return IC
      }
      const IC = [];
      if (IC.push(...zC(CC.prefixDisplayParts, CI.text)), CC.parameters.length > 0) {
        IC.push("\n");
        for (let wC = 0; wC < CC.parameters.length; wC++) {
          const cC = CC.parameters[wC];
          IC.push("\t"), IC.push(...zC(cC.displayParts, CI.parameter, null !== FC && wC !== FC)), IC.push("\n")
        }
      }
      return IC.push(...zC(CC.suffixDisplayParts, CI.suffix)), CC.documentation && (IC.push("\n\n"), IC.push(...zC(CC.documentation, CI.docs))), IC
    }
    var zI = function(CC) {
      return CC[CC.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", CC[CC.DuplicateIdentifier = 2300] = "DuplicateIdentifier", CC
    }(zI || {});
    const II = new Set([zI.DuplicateIdentifier]),
      wI = new Set([zI.VariableDefinedElsewhere]),
      cI = new Set([]),
      gI = "/index.js";

    function yI(CC) {
      return "/" + CC
    }

    function kI(CC, FC, zC, IC) {
      return zC ? `/plugin-preview/${zC}/${null!==IC&&void 0!==IC?IC:"index.ts"}` : CC ? yI(null !== FC && void 0 !== FC ? FC : SC.f) : gI
    }

    function GI(CC, FC, zC, IC) {
      if (CC.getSourceFile(zC)) return;
      const wC = IC || "\n";
      FC.set(zC, wC), CC.createFile(zC, wC)
    }

    function vI(CC, FC, zC) {
      const IC = new Set;
      for (const [wC, cC] of Object.entries(zC)) {
        const zC = yI(wC);
        IC.add(zC);
        const gC = cC || "\n";
        FC.get(zC) !== gC && (FC.set(zC, gC), ez(CC, zC, gC))
      }
      for (const wC of [...FC.keys()]) "/globals.d.ts" === wC || "/lib.d.ts" === wC || wC.startsWith("/node_modules/") || wC.startsWith("/plugin-preview/") || IC.has(wC) || (FC.delete(wC), CC.getSourceFile(wC) && CC.deleteFile(wC))
    }

    function pI(CC) {
      return !!CC && ((0, PC.s)(CC) || (0, PC.o)(CC))
    }

    function nI(CC, FC, zC) {
      return () => {
        let IC = [...FC.languageService.getSemanticDiagnostics(zC), ...FC.languageService.getSyntacticDiagnostics(zC)];
        return IC = IC.filter((CC => !(0, HC.C)(CC.start) && !(0, HC.C)(CC.length) && !II.has(CC.code))), CC || (IC = IC.filter((CC => !wI.has(CC.code)))), IC.map((CC => ({
          from: CC.start,
          to: CC.start + CC.length,
          message: "string" === typeof CC.messageText ? CC.messageText : CC.messageText.messageText,
          severity: cI.has(CC.code) ? "warning" : "error"
        })))
      }
    }

    function MI(CC) {
      return FC => {
        const zC = document.createElement("div");
        zC.className = "CodeEditorTooltip";
        let IC = !1;
        return queueMicrotask((() => {
          IC || (yC.render((0, rz.jsx)(nC.d, {
            text: CC
          }), zC), FC.requestMeasure())
        })), {
          dom: zC,
          destroy() {
            IC = !0, queueMicrotask((() => {
              yC.unmountComponentAtNode(zC)
            }))
          }
        }
      }
    }

    function NI(CC, FC, zC) {
      return IC => {
        var wC;
        if (!FC) return [];
        const cC = null === (wC = IC.selection.Tn[0]) || void 0 === wC ? void 0 : wC.head;
        if (void 0 === cC) return [];
        const gC = CC.languageService.getSignatureHelpItems(zC, cC, {});
        if (!gC || !gC.items.length) return [];
        const yC = gC.applicableSpan.start - gC.items[0].prefixDisplayParts.map((CC => CC.text)).join("").length,
          kC = gC.applicableSpan.start,
          GC = IC.doc.lineAt(cC),
          vC = GC.from,
          pC = Math.min(GC.to, cC);
        let nC, MC;
        return yC < vC ? (nC = vC, MC = pC) : (nC = yC, MC = kC), [{
          pos: nC,
          end: MC,
          above: !1,
          create: MI(FI(gC.items[0], gC.argumentIndex))
        }]
      }
    }

    function iI(CC, FC) {
      return (zC, IC, wC) => {
        const cC = CC.languageService.getQuickInfoAtPosition(FC, IC);
        if (!cC) return [];
        const gC = cC.textSpan.start,
          yC = cC.textSpan.start + cC.textSpan.length;
        if (IC < gC || IC >= yC) return [];
        if (cC.kind === iC().ScriptElementKind.memberFunctionElement || cC.kind === iC().ScriptElementKind.variableElement && "declare" === cC.kindModifiers) {
          const CC = cC.displayParts.findIndex((CC => "space" === CC.kind)); - 1 !== CC && (cC.displayParts = cC.displayParts.slice(CC));
          const FC = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            zC = cC.displayParts.findIndex((CC => "punctuation" === CC.kind && "(" === CC.text)); - 1 !== zC && (FC.prefixDisplayParts = cC.displayParts.slice(0, zC + 1), cC.displayParts = cC.displayParts.slice(zC + 1));
          const IC = cC.displayParts.findLastIndex((CC => "punctuation" === CC.kind && ")" === CC.text)); - 1 !== IC && (FC.suffixDisplayParts = cC.displayParts.slice(IC), cC.displayParts = cC.displayParts.slice(0, IC));
          let wC = 0,
            kC = [];
          for (const gC of cC.displayParts)
            if (Az.has(gC.text) ? wC++ : oz.has(gC.text) && wC--, "lineBreak" !== gC.kind) {
              if ("space" === gC.kind) {
                if (0 === kC.length) continue;
                kC.push({
                  kind: "space",
                  text: " "
                })
              } else kC.push(gC);
              0 === wC && "," === gC.text && (FC.parameters.push({
                displayParts: kC
              }), kC = [])
            } return kC.length > 0 && FC.parameters.push({
            displayParts: kC
          }), FC.documentation = cC.documentation, [{
            pos: gC,
            end: yC,
            above: !0,
            create: MI(FI(FC))
          }]
        }
        const kC = [];
        for (const CC of cC.displayParts) kC.push({
          str: CC.text,
          style: {
            color: CI.text
          }
        });
        if (cC.documentation) {
          kC.push("\n\n");
          for (const CC of cC.documentation) kC.push({
            str: CC.text,
            style: {
              color: CI.docs
            }
          })
        }
        return [{
          pos: gC,
          end: yC,
          above: !0,
          create: MI(kC)
        }]
      }
    }
    const tI = {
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
      semicolons: iC().SemicolonPreference.Insert
    };

    function JI(CC, FC, zC, IC, wC) {
      const cC = CC.languageService.getFormattingEditsForDocument(IC, tI);
      if (!cC.length) return RC.b.error("Code is already formatted.");
      cC.sort(((CC, FC) => FC.span.start - CC.span.start));
      let gC = CC.getSourceFile(IC).getFullText();
      for (const yC of cC) gC = gC.slice(0, yC.span.start) + yC.kG + gC.slice(yC.span.start + yC.span.length);
      return gC !== (zC ? (0, WC.l)(gC, wC) : (0, WC.i)(gC)) ? RC.b.error("Formatting the code will go beyond the character limit.") : RC.b.value(gC)
    }
    const fI = cC.d.define(),
      UI = {
        lineNumbers: !0,
        tabSize: 4
      };

    function SI(CC) {
      let {
        isLobbyCode: FC,
        code: zC,
        onChange: yC,
        canEditCode: nC,
        setTemporaryMessage: NC,
        onEscape: WC,
        showTooltips: HC,
        lightMode: RC,
        collabState: OC,
        onRemoteDocChange: bC,
        files: ZC,
        activePath: EC,
        pluginName: QC,
        pluginFile: DC,
        pluginSource: qC,
        setActiveDocReplacer: dC,
        showAiHints: hC,
        canAiChangeCode: LC = nC,
        consoleStore: lC
      } = CC;
      const [eC, sC] = (0, gC.useState)(null), jC = null === OC || void 0 === OC ? void 0 : OC.version, KC = null === OC || void 0 === OC ? void 0 : OC.clientID, YC = (0, gC.useRef)({
        isLobbyCode: FC,
        files: ZC,
        code: zC,
        activePath: EC
      }), AC = (0, gC.useRef)(bC);
      AC.current = bC;
      const oC = (0, gC.useRef)(null),
        CF = (0, gC.useRef)(OC);
      CF.current = OC;
      const FF = (0, gC.useRef)(null),
        zF = (0, gC.useRef)(null),
        wF = (0, gC.useRef)(null),
        cF = (0, gC.useRef)(WC);
      cF.current = WC;
      const gF = (0, gC.useRef)(zC);
      gF.current = zC;
      const yF = (0, gC.useRef)(qC);
      yF.current = qC;
      const [GF] = (0, lz.B)(lz.q), [pF] = (0, lz.B)(lz.v), [nF] = (0, lz.B)(lz.y), NF = kI(FC, EC, QC, DC);
      (0, gC.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: CC,
            files: FC,
            code: zC,
            activePath: IC
          } = YC.current, wC = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: iC().ModuleKind.ESNext,
            moduleResolution: iC().ModuleResolutionKind.Bundler,
            target: iC().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(UC.g).map((CC => [CC.specifier, [CC.typesVfsPath]])))
            }
          }, cC = new Map, gC = [];
          if (CC) {
            const CC = null !== FC && void 0 !== FC ? FC : {
              [SC.f]: zC || "\n"
            };
            for (const [FC, zC] of Object.entries(CC)) {
              const CC = yI(FC);
              cC.set(CC, zC || "\n"), gC.push(CC)
            }
            const wC = yI(null !== IC && void 0 !== IC ? IC : SC.f);
            cC.has(wC) ? cC.set(wC, zC || "\n") : (cC.set(wC, zC || "\n"), gC.push(wC)), cC.set("/node_modules/@bloxd/index.d.ts", vC.default), gC.push("/node_modules/@bloxd/index.d.ts");
            for (const FC of Object.values(UC.g)) {
              cC.set(FC.typesVfsPath, FC.types), gC.push(FC.typesVfsPath);
              for (const [CC, zC] of Object.entries(FC.files)) {
                const IC = `/plugin-preview/${FC.name}/${CC}`;
                cC.set(IC, zC || "\n"), gC.push(IC)
              }
            }
          } else cC.set(gI, zC || "\n"), gC.push(gI);
          cC.set("/globals.d.ts", CC ? GC.e : kC.b), cC.set("/lib.d.ts", pC.c), gC.push("/globals.d.ts", "/lib.d.ts");
          const yC = MC.e(cC),
            nC = MC.h(yC, gC, iC(), wC);
          sC({
            vn: nC,
            fsMap: cC
          })
        }()
      }), []), (0, gC.useEffect)((() => {
        var CC, IC;
        if (!eC || !FC) return;
        const {
          vn: wC,
          fsMap: cC
        } = eC;
        if (vI(wC, cC, null !== ZC && void 0 !== ZC ? ZC : {
            [SC.f]: zC || "\n"
          }), QC) return void ez(wC, NF, qC || "\n");
        const gC = null !== (CC = null === (IC = oC.current) || void 0 === IC ? void 0 : IC.state.doc.toString()) && void 0 !== CC ? CC : zC;
        ez(wC, NF, gC || "\n")
      }), [ZC, EC, eC, QC, qC, NF, zC, FC]), (0, gC.useEffect)((() => {
        if (!eC) return;
        const {
          vn: CC
        } = eC;
        ez(CC, NF, (QC ? qC : zC) || "\n")
      }), [zC, QC, qC, NF, eC]), (0, gC.useEffect)((() => () => {
        zF.current && (zF.current(), zF.current = null)
      }), []), (0, gC.useEffect)((() => (dC(((CC, FC) => {
        if (QC) return !1;
        const zC = oC.current,
          IC = CF.current,
          wC = IC ? (0, PC.z)(IC.docKey) : null;
        if (!zC || !IC || FF.current !== IC.clientID || CC !== wC) return !1;
        const cC = zC.state.doc.toString();
        return cC !== FC && zC.dispatch({
          changes: {
            from: 0,
            to: cC.length,
            insert: FC
          }
        }), !0
      })), () => {
        oC.current = null, FF.current = null, dC(null)
      })), [dC, QC]);
      const iF = FC ? QC ? null : null !== EC && void 0 !== EC ? EC : SC.f : wz.b,
        tF = vF(oC, iF);
      MF(oC, NC), (0, VC.d)("FormatCode", (() => {
        if (!eC || !oC.current || QC) return;
        const {
          vn: CC,
          fsMap: zC
        } = eC, IC = CC.getSourceFile(NF).getFullText();
        let wC = 0;
        if (FC && ZC)
          for (const [FC, yC] of Object.entries(ZC)) FC !== (null !== EC && void 0 !== EC ? EC : SC.f) && (wC += yC.length);
        const cC = JI(CC, 0, FC, NF, wC);
        if (cC.isError()) return void NC({
          message: cC.asError().message,
          type: "warning"
        });
        const gC = cC.getValue();
        gC && (oC.current.dispatch({
          changes: {
            from: 0,
            to: IC.length,
            insert: gC
          },
          selection: {
            anchor: gC.length
          }
        }), ez(CC, NF, gC), yC(gC))
      }));
      const JF = (0, gC.useMemo)((() => {
        if (!eC) return [];
        const {
          vn: CC,
          fsMap: zC
        } = eC;
        GI(CC, zC, NF, (QC ? yF.current : gF.current) || "\n");
        const gC = FC && pI(QC ? null !== DC && void 0 !== DC ? DC : "index.ts" : EC),
          yC = [(0, wC.d)({
            jsx: !1,
            typescript: gC
          }), cC.c.highest(cC.b.domEventHandlers({
            keydown: CC => (CC.stopPropagation(), !1)
          })), cC.c.lowest(cC.b.domEventHandlers({
            keydown: CC => "Escape" === CC.key && (cF.current(), !0)
          })), (0, IC.b)({
            override: [jz(CC, NF)],
            addToOptions: [Kz]
          }), xC.t.fromClass(class {
            constructor(CC) {
              this.view = CC, this.timeout = null, this.scheduleParse()
            }
            update(CC) {
              (CC.docChanged || CC.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const CC = this.view.viewport.to;
                (0, BC.mb)(this.view.state, CC) || (0, BC.P)(this.view, CC, XC) || this.scheduleParse()
              }), mC))
            }
          }), ...IF, ...kF, cC.b.lineWrapping, cC.h.define({
            create: NI(CC, HC, NF),
            update(FC, zC) {
              const IC = zC.effects.some((CC => CC.is(fI)));
              return zC.docChanged || zC.selection || IC ? (ez(CC, NF, zC.state.doc.toString()), NI(CC, HC, NF)(zC.state)) : FC
            },
            provide: CC => cC.s.computeN([CC], (FC => FC.field(CC)))
          }), (0, cC.p)(iI(CC, NF)), (0, JC.g)(nI(FC, CC, NF)), cC.l.fromClass(class {
            constructor(CC) {
              this.view = CC, this.searchPanel = null
            }
            update(CC) {
              const FC = CC.view.dom.querySelector(".cm-search");
              if (FC !== this.searchPanel) {
                if (this.searchPanel = FC, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (CC => {
                  (0, aC.g)(CC) && CC.stopPropagation()
                }), {
                  capture: !0
                }), this.searchPanel.addEventListener("keydown", (CC => {
                  "Escape" === CC.key && (0, tC.d)(this.view), CC.stopPropagation()
                }))
              }
            }
          })];
        var kC, GC, vC;
        FC && !QC && nF && yC.push((kC = {
          source: uC.i,
          now: Date.now,
          translate: HF,
          plainWords: RF
        }, [qF.init((() => hF(kC))), TF(kC), lF(kC)])), hC && !QC && yC.push((GC = FC ? null !== EC && void 0 !== EC ? EC : SC.f : wz.b, vC = LC, [yz, cC.l.fromClass(class {
          constructor(CC) {
            this.view = CC, this.onDown = CC => {
              const FC = CC.target instanceof Element && null !== CC.target.closest(".cm-tooltip");
              0 !== CC.button || FC || this.view.state.field(yz) || this.view.dispatch({
                effects: gz.of(!0)
              })
            }, this.onUp = () => {
              this.view.state.field(yz) && this.view.dispatch({
                effects: gz.of(!1)
              })
            }, CC.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
          }
          destroy() {
            this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
          }
        }), cC.s.compute(["selection", yz], (CC => Gz(CC, GC, vC)))])), lC && !QC && yC.push(Lz(FC ? null !== EC && void 0 !== EC ? EC : SC.f : wz.b, {
          errors: GF,
          logs: pF
        }, lC));
        const pC = CF.current;
        if (pC && !QC) {
          yC.push(...TC(jC, KC, pC.docKey, pC.httpConfig, (CC => {
            var FC;
            null === (FC = AC.current) || void 0 === FC || FC.call(AC, CC)
          }), nC));
          const CC = rC(pC.docKey, pC.existingCursors);
          yC.push(...CC.extensions), wF.current = CC.connect
        } else wF.current = null;
        return yC
      }), [FC, eC, HC, jC, KC, NF, EC, QC, DC, nC, hC, LC, GF, pF, nF, lC]);
      if (!eC || !OC && !QC) return (0, rz.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, rz.jsx)(fC.b, {})
      });
      const fF = QC ? `plugin-${QC}-${null!==DC&&void 0!==DC?DC:"index.ts"}` : OC ? `collab-${OC.clientID}` : `local-${FC}`;
      return (0, rz.jsx)(cC.n, {
        value: QC ? null !== qC && void 0 !== qC ? qC : "" : zC,
        onChange: yC,
        extensions: JF,
        className: "CodeEditorContent",
        theme: RC ? Iz : "dark",
        editable: nC && !QC,
        basicSetup: UI,
        onCreateEditor: CC => {
          var FC;
          oC.current = CC, FF.current = null !== (FC = null === OC || void 0 === OC ? void 0 : OC.clientID) && void 0 !== FC ? FC : null, tF(CC), zF.current && zF.current(), wF.current && (zF.current = wF.current(CC))
        }
      }, fF)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);