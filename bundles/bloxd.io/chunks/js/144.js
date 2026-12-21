export const id = 144;
export const ids = [144];
export const modules = {
  39076: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => AE,
      c: () => PE,
      f: () => DE,
      h: () => CE,
      l: () => cE,
      m: () => eE
    });
    var uE = XE(86),
      OE = XE(1652),
      pE = XE(25);
    let lE = !1;
    const UE = new OE.c;

    function DE() {
      const [EE, mE] = (0, uE.useState)(lE);
      return (0, uE.useEffect)((() => (mE(lE), UE.add(mE))), []), EE
    }
    const qE = 800;

    function CE(EE) {
      return JE(EE + qE)
    }
    const IE = 600;

    function cE(EE) {
      return JE(EE + IE)
    }
    let LE = 0,
      ME = 0;

    function eE(EE) {
      (0, uE.useEffect)((() => {
        if (EE) return oE(LE + 1, ME), () => {
          oE(LE - 1, ME)
        }
      }), [EE])
    }

    function AE(EE) {
      (0, uE.useEffect)((() => {
        if (EE) return pE.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          pE.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [EE])
    }

    function PE(EE) {
      (0, uE.useEffect)((() => {
        if (EE) return oE(LE, ME + 1), () => {
          oE(LE, ME - 1)
        }
      }), [EE])
    }

    function oE(EE, mE) {
      LE = EE, ME = mE, pE.e.set({
        isUiHiddenByPostMatch: EE > 0
      });
      const XE = EE + mE > 0;
      XE !== lE && (lE = XE, UE.forEach((EE => {
        EE(XE)
      })))
    }

    function JE(EE) {
      const [mE, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        const mE = EE - performance.now();
        if (mE <= 0) return void XE(EE);
        const uE = window.setTimeout((() => {
          XE(EE)
        }), mE);
        return () => {
          window.clearTimeout(uE)
        }
      }), [EE]), mE === EE || performance.now() >= EE
    }
  },
  39056: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(39062);

    function OE() {
      return (0, uE.d)("Leave current game and play recording?")
    }
  },
  39072: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => UE,
      j: () => lE
    });
    var uE = XE(1850),
      OE = XE(12875);
    const pE = "Failed to load recording";

    function lE(EE, mE, XE) {
      var pE;
      console.error(mE), uE.NotificationProvider.showAlertPopup({
        title: EE,
        subtitle: null !== (pE = (0, OE.l)(mE)) && void 0 !== pE ? pE : XE,
        confirmText: "OK"
      })
    }

    function UE(EE) {
      lE(pE, EE, OE.c.cantOpen.text)
    }
  },
  39044: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      g: () => IE,
      j: () => LE
    });
    var uE = XE(86),
      OE = XE(2630),
      pE = XE(39050),
      lE = XE(460);
    const UE = "Someone";
    class DE {
      constructor(EE, mE) {
        this.found = EE, this.scope = mE, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = EE.me, this.myTeam = null === EE.me ? void 0 : EE.teams.get(EE.me), this.subject = EE.ownRecording || "me" === mE ? EE.me : null
      }
      shows(EE) {
        const {
          me: mE,
          myTeam: XE
        } = this, uE = "me" === this.scope;
        switch (EE.kind) {
          case "kill":
            return !uE || EE.killer === mE || EE.victim === mE;
          case "death":
            return !uE || EE.victim === mE;
          case "bed":
            return !uE || EE.breaker === mE || EE.team === XE;
          case "feed":
            return !uE || EE.actor === mE || EE.targetId === mE;
          case "armour":
            return !uE && !this.found.ownRecording || EE.player === mE;
          case "upgrade":
            return !uE && !this.found.ownRecording || EE.team === XE
        }
      }
      marker(EE) {
        const {
          subject: mE
        } = this, XE = null === mE ? void 0 : this.myTeam;
        switch (EE.kind) {
          case "kill": {
            const XE = EE.streak > 0 ? ` \xb7 ${EE.streak} kill streak` : "",
              uE = `${EE.finalKill?"Final kill: ":""}${this.name(EE.killer)} eliminated ${this.name(EE.victim,"you")}${XE}`;
            if (EE.victim === mE) return {
              KI: EE.KI,
              icon: "skull",
              tone: "bad",
              label: uE
            };
            const OE = EE.finalKill ? "star" : EE.streak > 0 ? "fire" : "swords";
            return {
              KI: EE.KI,
              icon: OE,
              tone: EE.killer === mE ? "good" : "neutral",
              label: uE
            }
          }
          case "death":
            return {
              KI: EE.KI, icon: "skull", tone: EE.victim === mE ? "bad" : "neutral", label: `${this.name(EE.victim)} died`
            };
          case "bed": {
            var uE;
            const OE = null === EE.breaker ? null !== (uE = EE.breakerName) && void 0 !== uE ? uE : "Something" : this.name(EE.breaker),
              pE = EE.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,lE.u)(EE.team)} bed`,
              UE = EE.team === XE ? "bad" : EE.breaker === mE && null !== mE ? "good" : "neutral";
            return {
              KI: EE.KI,
              icon: "hammer",
              tone: UE,
              label: `${OE} broke ${pE}`
            }
          }
          case "feed": {
            const mE = null === EE.targetId ? EE.targetName : this.name(EE.targetId, "you"),
              XE = null === mE ? "" : ` \u2192 ${mE}`,
              uE = "" === EE.withItem ? "" : ` (${EE.withItem})`;
            return {
              KI: EE.KI,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(EE.actor)}${XE}${uE}`
            }
          }
          case "armour":
            return {
              KI: EE.KI, icon: "shield", tone: EE.player === mE ? "good" : "neutral", label: `${this.name(EE.player)} got ${EE.material} armour`
            };
          case "upgrade": {
            const mE = EE.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,lE.u)(EE.team)} team`;
            return {
              KI: EE.KI,
              icon: "angles-up",
              tone: EE.team === XE ? "good" : "neutral",
              label: `${mE} upgraded armour to ${EE.tier}`
            }
          }
        }
      }
      name(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return EE === this.me && this.found.ownRecording ? mE : this.found.names.get(EE) || UE
      }
    }
    var qE = XE(1652);
    const CE = new class {
      constructor(EE, mE, XE) {
        this.scan = EE, this.replayId = mE, this.playbackMark = XE, this.listeners = new qE.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(EE, mE) {
        var XE, uE;
        const OE = ++this.opens;
        this.opening.add(OE), this.crop = null;
        const pE = this.startScan(EE, OE);
        try {
          await mE()
        } catch (qE) {
          var lE;
          throw this.opening.delete(OE), null === (lE = this.scanning.get(OE)) || void 0 === lE || lE.abort(), this.showSettled(), qE
        }
        this.opening.delete(OE);
        const UE = this.replayId(),
          DE = this.playbackMark();
        null !== UE && OE > (null !== (XE = null === (uE = this.settled) || void 0 === uE ? void 0 : uE.open) && void 0 !== XE ? XE : this.shownOpen) && (this.settled = {
          open: OE,
          replayId: UE,
          scan: pE,
          openedMark: DE
        }), this.showSettled()
      }
      noteCrop(EE, mE, XE) {
        var uE;
        const OE = (null === (uE = this.shown) || void 0 === uE ? void 0 : uE.replayId) === EE ? this.shown : null;
        this.crop = OE && {
          fromId: EE,
          scan: OE.scan,
          crops: [...OE.crops, {
            start: mE,
            end: XE
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(EE) {
        const {
          crop: mE
        } = this;
        null !== mE && null !== EE && EE !== mE.fromId && (this.crop = null, this.show(EE, mE.scan, mE.crops, null))
      }
      momentsFor(EE) {
        return null !== this.shown && this.shown.replayId === EE ? this.shown.moments : null
      }
      scopeFor(EE) {
        return null !== this.shown && this.shown.replayId === EE ? this.shown.scan.scope : null
      }
      openedMarkFor(EE) {
        return null !== this.shown && this.shown.replayId === EE ? this.shown.openedMark : null
      }
      chooseScope(EE, mE) {
        var XE;
        (null === (XE = this.shown) || void 0 === XE ? void 0 : XE.replayId) === EE && (this.shown.scan.scope = mE, this.changed())
      }
      subscribe(EE) {
        return this.listeners.add(EE)
      }
      startScan(EE, mE) {
        const XE = {
            found: null,
            scope: null
          },
          uE = new AbortController;
        return this.scanning.set(mE, uE), this.scan(EE, uE.signal).then((EE => {
          var mE;
          XE.found = EE, (null === (mE = this.shown) || void 0 === mE ? void 0 : mE.scan) === XE && this.show(this.shown.replayId, XE, this.shown.crops, this.shown.openedMark)
        }), (EE => {
          console.error(EE)
        })).finally((() => {
          this.scanning.delete(mE)
        })), XE
      }
      showSettled() {
        const {
          settled: EE
        } = this;
        if (null !== EE && ![...this.opening].some((mE => mE > EE.open)) && (this.settled = null, this.replayId() === EE.replayId)) {
          for (const [mE, XE] of this.scanning) mE < EE.open && XE.abort();
          this.shownOpen = EE.open, this.show(EE.replayId, EE.scan, [], EE.openedMark)
        }
      }
      show(EE, mE, XE, uE) {
        const OE = mE.found && XE.reduce(((EE, mE) => function(EE, mE, XE) {
          const uE = EE.moments.filter((EE => EE.KI >= mE && EE.KI <= XE)).map((EE => ({
            ...EE,
            KI: EE.KI - mE
          })));
          return {
            ...EE,
            moments: uE
          }
        }(EE, mE.start, mE.end)), mE.found);
        this.shown = {
          replayId: EE,
          scan: mE,
          crops: XE,
          moments: OE,
          openedMark: uE
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((EE => {
          EE()
        }))
      }
    }((async function(EE, mE) {
      var uE;
      if (EE.byteLength > (null !== (uE = (0, pE.d)().maxBytes) && void 0 !== uE ? uE : 1 / 0)) return null;
      const OE = EE.slice(),
        lE = await XE.e(294).then((() => XE(44125)));
      if (mE.aborted) return null;
      const UE = new lE.default;
      return new Promise(((EE, XE) => {
        mE.addEventListener("abort", (() => {
          UE.terminate(), EE(null)
        })), UE.onmessage = mE => {
          UE.terminate(), EE(mE.data)
        }, UE.onerror = EE => {
          UE.terminate(), XE(new Error(`Reading the replay's moments failed: ${EE.message}`))
        }, UE.postMessage(OE, [OE.buffer])
      }))
    }), (() => {
      var EE, mE;
      return null !== (EE = null === (mE = OE.gameBridge.latest("replay")) || void 0 === mE ? void 0 : mE.id) && void 0 !== EE ? EE : null
    }), (() => {
      var EE, mE;
      return null !== (EE = null === (mE = OE.gameBridge.latest("replayEdits")) || void 0 === mE ? void 0 : mE.playbackMark) && void 0 !== EE ? EE : null
    }));

    function IE(EE, mE) {
      return CE.open(EE, (() => (0, pE.d)().open(EE, mE)))
    }

    function cE(EE, mE, XE) {
      CE.noteCrop(EE, mE, XE)
    }

    function LE(EE) {
      const [, mE] = (0, uE.useReducer)((EE => EE + 1), 0);
      (0, uE.useEffect)((() => (mE(), CE.subscribe(mE))), []), (0, uE.useEffect)((() => {
        CE.noteReplayId(EE)
      }), [EE]);
      const XE = CE.momentsFor(EE),
        OE = CE.openedMarkFor(EE),
        pE = CE.scopeFor(EE),
        lE = null === XE || null === XE.me ? "all" : null !== pE && void 0 !== pE ? pE : XE.ownRecording ? "me" : "all",
        qE = (0, uE.useMemo)((() => null === XE ? [] : function(EE, mE) {
          const XE = new DE(EE, null === EE.me ? "all" : mE);
          return EE.moments.filter((EE => XE.shows(EE))).map((EE => XE.marker(EE)))
        }(XE, lE)), [XE, lE]),
        IE = (0, uE.useCallback)((mE => {
          null !== EE && CE.chooseScope(EE, mE)
        }), [EE]);
      return (0, uE.useMemo)((() => {
        if (null === XE || 0 === XE.moments.length) return null;
        const EE = null === XE.me ? null : XE.ownRecording ? "Me" : XE.names.get(XE.me) || UE,
          mE = XE.ownRecording ? null : OE;
        return {
          markers: qE,
          followed: EE,
          scope: lE,
          onScopeChange: IE,
          gameMark: mE
        }
      }), [XE, qE, IE, OE, lE])
    }
  },
  39030: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    var uE = XE(2682),
      OE = XE(6635);

    function pE() {
      const EE = (0, OE.i)(),
        mE = (0, uE.j)("replay", (EE => null !== EE));
      return EE || mE
    }
  },
  39038: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => ME,
      h: () => eE,
      k: () => AE
    });
    var uE = XE(2630),
      OE = XE(2656),
      pE = XE(12867),
      lE = XE(12875),
      UE = XE(6635),
      DE = XE(39044),
      qE = XE(39056),
      CE = XE(39070),
      IE = XE(2200);
    let cE = !1;
    const LE = new Set;

    function ME(EE) {
      return LE.has(EE)
    }
    async function eE(EE) {
      await JE(await (0, pE.e)(EE))
    }
    async function AE(EE, mE) {
      if (!cE && PE(EE)) {
        cE = !0;
        try {
          if (!await (0, qE.b)() || !PE(EE)) return;
          const uE = await (0, pE.e)(EE).catch((mE => {
            var XE;
            mE instanceof Error && mE.message === lE.c.matchNotKept.text && (LE.add(EE), (null === (XE = OE.d.values.matchReplay) || void 0 === XE ? void 0 : XE.key) === EE && OE.d.apply({
              matchReplay: null
            }));
            throw mE
          }));
          if (!PE(EE)) return;
          (0, IE.k)();
          const {
            pathname: UE,
            search: DE
          } = window.location;
          UE.startsWith("/play/") && (0, CE.j)(UE + DE);
          try {
            await JE({
              bytes: uE.bytes,
              source: {
                ...uE.source,
                followEntityId: mE
              }
            })
          } catch (XE) {
            throw oE() && (0, CE.j)("/"), XE
          }
        } finally {
          cE = !1
        }
      }
    }

    function PE(EE) {
      var mE;
      return (null === (mE = OE.d.values.matchReplay) || void 0 === mE ? void 0 : mE.key) === EE && oE() && !(0, UE.d)()
    }

    function oE() {
      const {
        websocketUrl: EE,
        replay: mE
      } = uE.gameBridge.latest("connectedGame");
      return null !== EE && !mE
    }
    async function JE(EE) {
      (0, UE.f)(!0), await (0, DE.g)(EE.bytes, EE.source), uE.gameBridge.send("setReplayPlaying", !0)
    }
  },
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  38813: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(7013),
      OE = XE(7001);

    function pE(EE) {
      let {
        children: mE,
        showing: XE,
        globallyUniqueKey: pE,
        alwaysMountChildren: lE = !1,
        doGameplayStartStopOnShow: UE = !0,
        keepsMovement: DE = !1
      } = EE;
      return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
    }
  },
  12805: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => HE,
      E: () => hE,
      F: () => jE,
      I: () => AE,
      M: () => iE,
      P: () => ME,
      c: () => bE,
      g: () => yE,
      j: () => LE,
      m: () => JE,
      o: () => TE,
      p: () => CE,
      r: () => DE,
      s: () => qE,
      v: () => IE,
      x: () => cE,
      z: () => eE
    });
    var uE = XE(86),
      OE = XE(4989),
      pE = XE(4396),
      lE = XE(33),
      UE = XE(6663);
    const DE = 8,
      qE = "InGameHeaderContainer",
      CE = "TopLeftStack",
      IE = `.${qE}, .${CE}`,
      cE = "TopRightElements",
      LE = "--InGameHeaderRowsHeight";

    function ME(EE, mE, XE) {
      const uE = new ResizeObserver((() => {
        const uE = `${EE.offsetHeight}px`;
        mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
      }));
      return uE.observe(EE), () => {
        uE.disconnect(), mE.style.removeProperty(XE)
      }
    }
    const eE = "TopRightAlerts";

    function AE(EE) {
      const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const mE = document.querySelector(IE),
          XE = document.querySelector(`.${cE}`),
          uE = () => {
            const uE = EE.getBoundingClientRect(),
              OE = mE ? mE.getBoundingClientRect().right : 0,
              lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
              UE = uE.left < OE + DE,
              qE = uE.right > lE - DE;
            pE(UE || qE)
          };
        uE();
        const OE = new ResizeObserver(uE);
        return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
          OE.disconnect()
        }
      }), [EE, mE]), XE
    }
    const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
      oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JE = `.InGameUi .${cE}`,
      TE = `${JE} .${UE.b}`,
      yE = "cornerPushed",
      bE = 1e3;

    function HE(EE, mE, XE) {
      for (const uE of XE) mE.includes(uE) || EE.observe(uE);
      for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
      return XE
    }

    function hE(EE, mE) {
      return zE(EE).some((EE => QE(EE, mE)))
    }

    function jE(EE, mE) {
      return zE(EE).some((EE => {
        var XE;
        return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
      }))
    }

    function zE(EE) {
      return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
    }

    function QE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
      return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
    }
    const SE = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
        XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const uE = new ResizeObserver((() => {
          ME()
        }));
        uE.observe(EE), mE && mE !== EE && uE.observe(mE);
        let UE = [],
          IE = null;

        function cE(EE, mE, XE) {
          qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
            top: EE,
            bottom: mE,
            belowToasts: XE
          }))
        }

        function LE(EE) {
          var XE, uE;
          const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
          return Math.ceil(EE + DE / 2) - Math.round(OE)
        }

        function ME() {
          var mE;
          const pE = EE.getBoundingClientRect(),
            lE = Math.ceil(pE.bottom),
            qE = function() {
              var EE, mE;
              const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
              IE = OE ? document.querySelector(TE) : null;
              const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
                lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
              return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
            }(),
            CE = function(EE) {
              if (!IE) return null;
              const mE = IE.getBoundingClientRect();
              return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
            }(pE),
            ME = qE.filter((EE => {
              const mE = EE.getBoundingClientRect();
              return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
            }));
          if (0 === ME.length && !XE) return void cE(null, lE, CE);
          const AE = qE.find((EE => EE.matches(PE)));
          cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
        }
        CE.current = ME;
        const AE = setInterval(ME, bE);
        ME(), window.addEventListener("resize", ME);
        const yE = (0, lE.q)(pE.d, ME);
        return () => {
          CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
        }
      }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.call(CE)
      }), [UE.top, UE.belowToasts]), UE
    }
  },
  12867: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => eE,
      i: () => ME,
      l: () => LE,
      p: () => cE
    });
    const uE = {
      reason: "matchNotKept"
    };
    const OE = "replays/m/",
      pE = "A-Za-z0-9_",
      lE = new RegExp(`^${OE.replace(/\//g,"\\/")}\\d{8}\\/[${pE}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var UE = XE(739),
      DE = XE(2032),
      qE = XE(140),
      CE = XE(1448),
      IE = XE(12875);

    function cE() {
      const EE = qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM);
      return null === EE ? null : (qE.currentUrl.removeSearchParam(qE.MATCH_REPLAY_PARAM), function(EE) {
        return "string" === typeof EE && lE.test(EE)
      }(EE) ? EE : null)
    }

    function LE() {
      return qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM)
    }

    function ME(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE();
      if (null === mE) return EE;
      const XE = new URL(EE, window.location.origin);
      return XE.searchParams.set(qE.MATCH_REPLAY_PARAM, mE), XE.pathname + XE.search + XE.hash
    }
    async function eE(EE) {
      (0, IE.h)(IE.c.matchDownloading);
      try {
        return {
          bytes: await DE.b.getMatchReplay(await CE.userContextManager.getCurrentUserContext(), EE),
          source: {
            fileName: EE.slice(EE.lastIndexOf("/") + 1)
          }
        }
      } catch (XE) {
        const EE = XE instanceof UE.d && 435 === XE.httpCode && ("object" === typeof(mE = XE.responseBody) && null !== mE && mE.reason === uE.reason) ? IE.c.matchNotKept : IE.c.matchDownloadFailed;
        throw new Error(EE.text, {
          cause: XE
        })
      } finally {
        (0, IE.f)(IE.c.matchDownloading)
      }
      var mE
    }
  },
  12735: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(25),
      OE = XE(2992),
      pE = XE(1850),
      lE = XE(1912),
      UE = XE(6700);
    const DE = async () => {
      if ((0, lE.k)()) {
        if (!0 !== await pE.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== uE.e.get("gameState")) return
      }
      const EE = await (0, UE.e)();
      "stay" !== EE && "inGame" === uE.e.get("gameState") && ("save" === EE && (0, UE.j)(), (0, OE.d)())
    }
  },
  39070: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => pE,
      j: () => OE
    });
    let uE = "/";

    function OE(EE) {
      uE = EE
    }

    function pE() {
      return uE
    }
    let lE = !1;
    async function UE(EE, mE) {
      if (!lE) {
        lE = !0;
        try {
          const [{
            reloadBloxd: uE
          }, {
            NotificationProvider: OE
          }] = await Promise.all([Promise.resolve().then((() => XE(2391))), Promise.resolve().then((() => XE(1850)))]);
          if (!EE || !0 === await OE.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void uE(mE)
        } catch (uE) {
          console.error("Leaving the replay failed", uE)
        }
        lE = !1
      }
    }
  },
  39062: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => lE
    });
    var uE = XE(2630),
      OE = XE(1850);
    async function pE(EE) {
      return !0 === await OE.NotificationProvider.showPromptPopup({
        title: EE,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function lE(EE) {
      return null === uE.gameBridge.latest("connectedGame").websocketUrl || pE(EE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);