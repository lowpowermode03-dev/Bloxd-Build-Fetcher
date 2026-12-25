export const id = 28;
export const ids = [28];
export const modules = {
  39121: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ot,
      e: () => wt,
      i: () => ht,
      m: () => Mt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(1793),
      Yt = Bt(1902),
      Dt = Bt(1787),
      dt = Bt(1559),
      xt = Bt(1452),
      nt = Bt(39123),
      Ut = Bt(1338);

    function Mt(tt) {
      const [rt, Bt] = (0, Nt.useState)((() => (0, nt.j)(tt)));
      return (0, Nt.useEffect)((() => (Bt((0, nt.j)(tt)), (0, nt.F)((() => {
        Bt((0, nt.j)(tt))
      })))), [tt]), rt
    }

    function it(tt, rt) {
      "function" === typeof tt ? tt(rt) : tt && (tt.current = rt)
    }

    function Wt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        enabled: kt = !0
      } = tt;
      const St = Mt(rt);
      return kt && St === Bt
    }

    function ft(tt, rt) {
      const Bt = (0, nt.k)(tt),
        kt = Bt.indexOf(rt);
      return !Bt.slice(kt + 1).some((rt => (0, nt.s)(tt, rt)))
    }

    function Kt(tt, rt, Bt, kt) {
      let {
        tutorial: St,
        step: Nt,
        waitForClick: gt = !1,
        onPrevious: Lt
      } = tt;
      const Yt = rt && (0, nt.q)(St, Nt),
        Dt = rt && !ft(St, Nt),
        xt = gt ? kt : Bt;
      let Ut = null;
      Yt ? Ut = () => {
        null === Lt || void 0 === Lt || Lt(), (0, nt.m)(St, Nt)
      } : Dt && (Ut = () => {
        (0, nt.g)(St)
      }), (0, dt.z)("popup", null !== xt && void 0 !== xt ? xt : Bt, Ut, rt && null !== xt, null, Yt ? void 0 : "controller:menusSkipTutorial")
    }

    function Zt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        text: kt,
        waitForClick: St = !1,
        onPrevious: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Lt = ft(rt, Bt);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialStepText",
          children: kt
        }), (0, Ut.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nt.q)(rt, Bt) && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Nt || void 0 === Nt || Nt(), (0, nt.m)(rt, Bt)
            },
            children: gt("tutorial:back")
          }), !St && (0, Ut.jsx)(Yt.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.e)(Bt)
            },
            padDefaultFocus: !0,
            children: gt(Lt ? "tutorial:done" : "tutorial:next")
          }), !Lt && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.g)(rt)
            },
            children: gt("tutorial:skip")
          })]
        })]
      })
    }
    const Xt = 6;

    function Qt(tt) {
      let {
        rect: rt,
        margin: Bt
      } = tt;
      const kt = Math.max(0, rt.top - Bt),
        St = rt.bottom + Bt,
        Nt = Math.max(0, rt.left - Bt),
        gt = rt.right + Bt;
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: St,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: 0,
            width: Nt,
            height: St - kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: gt,
            right: 0,
            height: St - kt
          }
        })]
      })
    }

    function wt(tt) {
      let {
        target: rt,
        placement: Bt,
        boxRef: kt,
        className: Yt,
        spotlight: dt = !0,
        spotlightMargin: xt = Xt,
        children: nt
      } = tt;
      const {
        getArrowProps: Mt,
        getTooltipProps: it,
        setTooltipRef: Wt,
        setTriggerRef: ft,
        update: Kt
      } = (0, Lt.c)({
        placement: Bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xt]
      });
      (0, Nt.useLayoutEffect)((() => {
        ft(rt)
      }), [rt, ft]);
      const Zt = function(tt, rt) {
        const [Bt, kt] = (0, Nt.useState)(null);
        return (0, Nt.useEffect)((() => {
          if (!rt || !tt) return void kt(null);
          let Bt = 0,
            St = null;
          const Nt = () => {
            const rt = tt.getBoundingClientRect();
            St && rt.left === St.left && rt.top === St.top && rt.width === St.width && rt.height === St.height || (St = rt, kt(rt)), Bt = requestAnimationFrame(Nt)
          };
          return Nt(), () => {
            cancelAnimationFrame(Bt)
          }
        }), [tt, rt]), Bt
      }(rt, dt);
      (0, Nt.useEffect)((() => {
        null === Kt || void 0 === Kt || Kt()
      }), [Zt, Kt]), (0, Nt.useEffect)((() => {
        if (dt || !rt || !Kt) return;
        const tt = new ResizeObserver((() => {
          Kt()
        }));
        return tt.observe(rt), rt.parentElement && tt.observe(rt.parentElement), () => {
          tt.disconnect()
        }
      }), [rt, dt, Kt]), (0, Nt.useEffect)((() => {
        dt && (null === rt || void 0 === rt || rt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [rt, dt]);
      const wt = (0, Nt.useCallback)((tt => {
        Wt(tt), kt && (kt.current = tt)
      }), [Wt, kt]);
      return (0, gt.createPortal)((0, Ut.jsxs)(Ut.Fragment, {
        children: [Zt && (0, Ut.jsx)(Qt, {
          rect: Zt,
          margin: xt
        }), (0, Ut.jsxs)("div", {
          ref: wt,
          ...it({
            className: St()("tooltip-container SmallTextLight TutorialStep", Yt)
          }),
          children: [nt, (0, Ut.jsx)("div", {
            ...Mt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Dt.l)())
    }
    const ht = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        placement: Bt = "right",
        children: kt,
        ...St
      } = tt;
      const gt = Wt(St),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null);
      Kt(St, gt, Lt, Yt);
      const [Dt, dt] = (0, Nt.useState)(null), xt = kt.ref, nt = (0, Nt.useCallback)((tt => {
        Yt.current = tt, dt(tt), it(rt, tt), it(xt, tt)
      }), [rt, xt]);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Nt.cloneElement)(kt, {
          ref: nt
        }), gt && (0, Ut.jsx)(wt, {
          target: Dt,
          placement: Bt,
          boxRef: Lt,
          children: (0, Ut.jsx)(Zt, {
            ...St
          })
        })]
      })
    }));

    function Ot(tt) {
      const rt = Wt(tt),
        Bt = (0, Nt.useRef)(null);
      return Kt(tt, rt, Bt, null), rt ? (0, gt.createPortal)((0, Ut.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ut.jsx)("div", {
          ref: Bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ut.jsx)(Zt, {
            ...tt
          })
        })
      }), (0, Dt.l)()) : null
    }
  },
  65153: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      f: () => kt,
      h: () => Lt,
      j: () => St,
      k: () => gt
    });
    const kt = 1.001,
      St = .501,
      Nt = .025,
      gt = .75;
    const Lt = .08,
      Yt = 4;

    function Dt() {
      const tt = St,
        rt = Nt,
        Bt = tt - rt / 2,
        kt = (2 * tt - 2 * rt) / (2 * Yt - 1),
        gt = [];
      for (const St of [-Bt, Bt])
        for (const Nt of [-Bt, Bt])
          for (let Bt = 0; Bt < Yt; Bt++) {
            const Lt = -tt + rt + kt * (2 * Bt + .5);
            gt.push([kt, rt, rt, Lt, St, Nt]), gt.push([rt, kt, rt, St, Lt, Nt]), gt.push([rt, rt, kt, St, Nt, Lt])
          }
      for (const St of [-Bt, Bt])
        for (const tt of [-Bt, Bt])
          for (const kt of [-Bt, Bt]) gt.push([rt, rt, rt, St, tt, kt]);
      return gt
    }
  },
  65714: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Yt,
      j: () => gt,
      l: () => Dt,
      m: () => dt
    });
    var kt = Bt(65720),
      St = Bt(65157);
    const Nt = .35,
      gt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Lt = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Yt = [.95, .2, .15];
    class Dt {
      constructor() {
        this.groups = []
      }
      add(tt, rt, Bt, St, Nt) {
        let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kt.d;
        for (const kt of this.groups)
          if (nt(kt, St, Nt)) return kt.cells.push(tt, rt, Bt), void kt.boxes.push(gt);
        this.groups.push({
          rgb: St,
          look: Nt,
          cells: [tt, rt, Bt],
          boxes: [gt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class dt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const rt = [];
        for (const Bt of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: rt
            } = tt;
            return nt(rt, Bt.rgb, Bt.look) && Ut(rt, Bt)
          })); - 1 === tt ? rt.push(this.build(Bt)) : (rt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = rt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const rt of tt) this.api.disposeGameMesh(rt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: rt,
          look: Bt,
          boxes: kt
        } = tt, gt = [rt[0] + (1 - rt[0]) * Nt, rt[1] + (1 - rt[1]) * Nt, rt[2] + (1 - rt[2]) * Nt], Lt = [this.buildMesh(tt.cells, rt, Bt.alpha, ((tt, rt, St, Nt) => {
          xt(tt, rt, St, kt[Nt], Bt.size, !1)
        })), this.buildMesh(tt.cells, gt, Bt.alpha, ((tt, rt, St, Nt) => {
          xt(tt, rt, St, kt[Nt], Bt.size, !0)
        }))];
        return Bt.crossed && Lt.push(this.buildMesh(tt.cells, rt, .9, ((tt, rt, kt) => {
          (0, St.m)(tt, rt, kt, Bt.size + .01, .12)
        }))), {
          group: tt,
          meshes: Lt
        }
      }
      buildMesh(tt, rt, Bt, kt) {
        const St = [tt[0], tt[1], tt[2]],
          Nt = [],
          gt = [];
        for (let Lt = 0; Lt < tt.length; Lt += 3) kt(Nt, gt, [tt[Lt] - St[0] + .5, tt[Lt + 1] - St[1] + .5, tt[Lt + 2] - St[2] + .5], Lt / 3);
        return this.api.createGameMesh({
          positions: Nt,
          indices: gt
        }, {
          rgb: [rt[0], rt[1], rt[2]],
          alpha: Bt
        }, St)
      }
    }

    function xt(tt, rt, Bt, kt, Nt, gt) {
      for (let Lt = 0; Lt < kt.length; Lt += 6) {
        const Yt = [0, 0, 0],
          Dt = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Yt[tt] = Bt[tt] + ((kt[Lt + tt] + kt[Lt + tt + 3]) / 2 - .5) * Nt, Dt[tt] = (kt[Lt + tt + 3] - kt[Lt + tt]) * Nt;
        (0, St.f)(tt, rt, Yt, Dt, gt)
      }
    }

    function nt(tt, rt, Bt) {
      return tt.rgb[0] === rt[0] && tt.rgb[1] === rt[1] && tt.rgb[2] === rt[2] && tt.look === Bt
    }

    function Ut(tt, rt) {
      if (tt.cells.length !== rt.cells.length) return !1;
      for (let Bt = 0; Bt < tt.cells.length; Bt++)
        if (tt.cells[Bt] !== rt.cells[Bt]) return !1;
      return tt.boxes.every(((tt, Bt) => tt === rt.boxes[Bt]))
    }
  },
  65729: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => KS
    });
    const kt = [0, 90, 180, 270],
      St = "plotsBlueprintRequest";
    var Nt = Bt(69),
      gt = Bt(4453),
      Lt = Bt(13),
      Yt = Bt(1895),
      Dt = Bt(2542),
      dt = Bt(1452),
      xt = Bt(1313),
      nt = Bt.n(xt),
      Ut = Bt(2127),
      Mt = Bt(42902),
      it = Bt(42447),
      Wt = Bt(1815),
      ft = Bt(2755),
      Kt = Bt(2534),
      Zt = Bt(6274),
      Xt = Bt(2320);

    function Qt() {}
    const wt = (0, Nt.createContext)({
      hint: null,
      journalRef: Qt,
      placementCardRef: Qt,
      buildRef: Qt
    });
    var ht = Bt(19);
    const Ot = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      jt = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      Pt = ["small", "medium", "large"].flatMap((tt => Ot.flat().filter((rt => jt[rt].tier === tt))));

    function ct(tt) {
      return jt[tt]
    }
    const bt = new Map(Ot.flatMap((tt => tt.slice(1).map(((rt, Bt) => [rt, tt[Bt]])))));

    function mt(tt) {
      var rt;
      return null !== (rt = bt.get(tt)) && void 0 !== rt ? rt : null
    }
    const yt = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function Ft(tt, rt) {
      const Bt = new Set(tt),
        kt = function(tt) {
          const rt = new Set(tt);
          return new Set(Pt.filter((tt => {
            const Bt = mt(tt);
            return null === Bt || rt.has(Bt)
          })))
        }(Bt);
      return Pt.map((tt => {
        const St = tt === rt;
        if (Bt.has(tt)) return {
          id: tt,
          active: St,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Nt = yt[tt],
          gt = void 0 === Nt || Nt.firstBuild && Bt.size > 0 ? null : Nt.key;
        return kt.has(tt) ? {
          id: tt,
          active: St,
          note: gt,
          state: "open",
          unlockedBy: null
        } : {
          id: tt,
          active: St,
          note: gt,
          state: "locked",
          unlockedBy: mt(tt)
        }
      }))
    }
    const pt = "plotsJournalChanged";
    class st {
      constructor(tt, rt) {
        this.api = tt, this.placement = rt, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = tt => {
          this.placement.start(tt), (0, gt.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(St, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      rn(tt) {
        let [, rt, Bt] = tt;
        this.pages = Ft(rt, Bt), ht.g.Fx(pt, this.pages, !0)
      }
      openFromServer(tt) {
        let [, rt] = tt;
        this.openRequested = rt, this.kn()
      }
      kn() {
        const tt = this.openRequested;
        null === tt || Lt.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Ut.s)() || (0, Xt.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = tt, (0, gt.F)()))
      }
      report(tt) {
        this.reported.has(tt) || (this.reported.add(tt), this.api.sendMessageToServer(St, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: tt
        }))
      }
    }
    var Ct = Bt(1338);
    const Vt = "KeyJ";

    function Tt(tt) {
      let {
        journal: rt
      } = tt;
      const Bt = (0, Yt.g)(pt, rt.getPages()),
        {
          isTouchScreen: kt
        } = (0, Lt.j)(["isTouchScreen"]),
        {
          t: St
        } = (0, dt.B)(),
        Dt = (0, Nt.useContext)(wt),
        xt = null !== Bt;
      return (0, Nt.useEffect)((() => xt ? (0, Mt.b)(Vt) : void 0), [xt]), (0, Zt.b)((tt => xt && tt.code === Vt && !tt.repeat && !(0, Xt.isTypingInInput)()), (tt => {
        (0, Ut.W)(tt, !0, gt.F)
      })), null === Bt ? null : (0, Ct.jsx)(it.i, {
        placement: "topRight",
        children: (0, Ct.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ct.jsxs)("button", {
            ref: Dt.journalRef,
            type: "button",
            className: nt()("PlotsJournalButton SmallTextBold", {
              Touch: kt
            }),
            onClick: gt.F,
            children: [(0, Ct.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ct.jsx)(ft.e, {
                itemName: "Book",
                amount: 0
              })
            }), St("plotsGame:journalButton"), !kt && (0, Ct.jsx)(Kt.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Vt
            }), "openJournal" === Dt.hint && (0, Ct.jsx)(Wt.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var ut = Bt(9997);
    const Jt = [0, 90, 180, 270],
      At = /^(meta\|rot\d)\|([lrud]+)$/,
      qt = "nesw",
      zt = /^meta\|([nesw]*)\|?(Stacked)?$/,
      lt = ["nx", "px", "ny", "py", "nz", "pz"],
      ot = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      et = /^meta\|conn\|([a-z_]+)$/;

    function Ht(tt, rt, Bt) {
      const kt = new Set(tt.split("_").map((tt => {
        const [kt, St, Nt] = ot[lt.indexOf(tt)];
        let [gt, Lt] = [kt, Nt];
        Bt && ([gt, Lt] = [Lt, gt]);
        for (let Bt = 0; Bt < rt; Bt++)[gt, Lt] = [-Lt, gt];
        return ot.findIndex((tt => tt[0] === gt && tt[1] === St && tt[2] === Lt))
      })));
      return lt.filter(((tt, rt) => kt.has(rt))).join("_")
    }
    const vt = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      It = /(?:^| )Glass Pane$/,
      Gt = /^Patterned .+ Glass Pane$/,
      Rt = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      Et = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      tr = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function rr(tt) {
      const rt = tt.split("_").filter((tt => !tt.endsWith("y")));
      return 2 !== rt.length ? void 0 : rt[0][0] === rt[1][0] ? "z" : "x"
    }
    const Br = function(tt) {
      const rt = new WeakMap;
      return (Bt, kt) => {
        let St = rt.get(Bt);
        return void 0 === St && (St = tt(Bt, kt), rt.set(Bt, St)), St
      }
    }((tt => new kr(tt)));
    class kr {
      constructor(tt) {
        this.blockMetadata = tt, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const rt = new Set(Object.keys(tt).map((rt => tt[rt].id)));
        rt.add(0), this.maxBlockId = Math.max(...rt)
      }
      static
      for (tt) {
        return Br(tt)
      }
      getBlockIdMapping(tt, rt) {
        const Bt = this.getBlockIdMappingKey(tt, rt);
        let kt = this.blockIdMappings.get(Bt);
        return void 0 === kt && Jt.includes(tt) && (kt = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, tt, rt), this.blockIdMappings.set(Bt, kt)), kt
      }
      turnBlockId(tt, rt, Bt) {
        return this.mapBlockId(this.blockMetadata[tt], rt, this.getRotationMapping(rt, Bt), Bt)
      }
      getBlockIdMappingKey(tt, rt) {
        return `r${tt}|m${Number(rt)}`
      }
      createBlockIdMapping(tt, rt, Bt, kt) {
        const St = new Uint16Array(rt + 1),
          Nt = this.getRotationMapping(Bt, kt);
        for (const gt in tt) {
          const rt = tt[gt];
          St[rt.id] = this.mapBlockId(rt, Bt, Nt, kt)
        }
        return St
      }
      getRotationMapping(tt, rt) {
        const Bt = Math.round(tt / 90),
          kt = new Uint8Array(4);
        for (let St = 0; St < 4; St++) kt[St] = (4 + St - Bt) % 4;
        if (rt) {
          let tt = kt[0];
          kt[0] = kt[1], kt[1] = tt, tt = kt[2], kt[2] = kt[3], kt[3] = tt
        }
        return kt
      }
      mapBlockId(tt, rt, Bt, kt) {
        var St, Nt, gt, Lt;
        const {
          blockMetadata: Yt
        } = this, Dt = Math.round(rt / 90), {
          id: dt,
          meta: xt
        } = tt, {
          rot: nt,
          rootName: Ut,
          metaStr: Mt
        } = xt;
        let it;
        const [, Wt, ft] = null !== (St = zt.exec(Mt)) && void 0 !== St ? St : [], Kt = !0 === (null === (Nt = Yt[Ut]) || void 0 === Nt ? void 0 : Nt.connectedTexture) ? null === (gt = et.exec(Mt)) || void 0 === gt ? void 0 : gt[1] : void 0, Zt = !0 === (null === (Lt = Yt[Ut]) || void 0 === Lt ? void 0 : Lt.connectedTexture) ? vt.exec(Mt) : null;
        if (null !== Zt) {
          var Xt, Qt, wt;
          const [, tt, St] = Zt, Nt = `${Ut}|${tt}`, gt = Yt[Ut], Lt = null !== (Xt = Yt[Nt]) && void 0 !== Xt ? Xt : gt.rootMetaDesc === Nt ? gt : void 0, xt = void 0 === Lt ? void 0 : Yt[this.mapBlockId(Lt, rt, Bt, kt)], nt = null === xt || void 0 === xt ? void 0 : xt.name;
          it = null !== (Qt = null === (wt = Yt[`${void 0===nt||nt.includes("|meta|")?nt:`${nt}|meta|rot1`}|conn|${Ht(St,Dt,kt)}`]) || void 0 === wt ? void 0 : wt.id) && void 0 !== Qt ? Qt : dt
        } else if (It.test(Ut)) {
          var ht, Ot;
          it = null !== (ht = null === (Ot = Yt[function(tt, rt, Bt, kt) {
            var St, Nt;
            const gt = tt => (Number(kt) + Bt) % 2 === 0 ? tt : "x" === tt ? "z" : "x",
              [, Lt, Yt] = null !== (St = Et.exec(rt)) && void 0 !== St ? St : [];
            if (void 0 !== Lt) {
              const rt = Ht(Lt, Bt, kt),
                St = null !== Yt && void 0 !== Yt ? Yt : rr(Lt),
                Nt = St && gt(St);
              return `${tt}|meta|arms|${rt}${Nt===rr(rt)?"":`|${Nt}`}`
            }
            const [, Dt = "z", dt] = null !== (Nt = Rt.exec(rt)) && void 0 !== Nt ? Nt : [], xt = gt(Dt);
            if (Gt.test(tt)) return "z" === xt ? tt : `${tt}|meta|x`;
            const nt = null !== dt && void 0 !== dt ? dt : tr[Dt],
              Ut = "none" === nt ? "" : Ht(nt, Bt, kt);
            return "z" === xt && Ut === tr.z ? tt : `${tt}|meta|${xt}|${""===Ut?"none":Ut}`
          }(Ut, Mt, Dt, kt)]) || void 0 === Ot ? void 0 : Ot.id) && void 0 !== ht ? ht : dt
        } else if (void 0 !== Kt) {
          var jt, Pt;
          it = null !== (jt = null === (Pt = Yt[`${Ut}|meta|conn|${Ht(Kt,Dt,kt)}`]) || void 0 === Pt ? void 0 : Pt.id) && void 0 !== jt ? jt : dt
        } else if (void 0 !== Wt) {
          var ct, bt;
          it = null !== (ct = null === (bt = Yt[`${Ut}|meta|${[qt.split("").filter(((tt,rt)=>Wt.split("").some((tt=>{const Bt=qt.indexOf(tt);return((kt?3-Bt:Bt)+Dt)%4===rt})))).join(""),ft].filter(Boolean).join("|")}`]) || void 0 === bt ? void 0 : bt.id) && void 0 !== ct ? ct : dt
        } else if (null === nt) it = dt;
        else {
          var mt, yt, Ft;
          const tt = Bt[nt - 1] + 1;
          let rt = Mt.replace(`rot${nt}`, `rot${tt}`);
          kt && xt.stairsCorner && (rt = rt.replace(/(Left|Right)$/, (tt => "Left" === tt ? "Right" : "Left"))), kt && "Chest" === Ut && (rt = rt.replace(/\|(left|right)$/, ((tt, rt) => "left" === rt ? "|right" : "|left"))), kt && "door" === (null === (mt = Yt[Ut]) || void 0 === mt ? void 0 : mt.model) && (rt = rt.endsWith("|right") ? rt.slice(0, -6) : `${rt}|right`);
          const St = At.exec(rt);
          if (kt && null !== St) {
            const tt = "lrud".split("").filter((tt => St[2].includes("l" === tt ? "r" : "r" === tt ? "l" : tt)));
            rt = `${St[1]}|${tt.join("")}`
          }
          const Nt = `${Ut}|${rt}`;
          if (it = null !== (yt = null === (Ft = Yt[Nt]) || void 0 === Ft ? void 0 : Ft.id) && void 0 !== yt ? yt : null, null === it) {
            const tt = Yt[Ut];
            it = tt.rootMetaDesc === Nt ? tt.id : dt
          }
        }
        return it
      }
    }

    function Sr(tt, rt, Bt) {
      let {
        xRotationMappedOrigin: kt,
        shouldSwapXZ: St
      } = Bt;
      const Nt = St ? rt : tt;
      return null === kt ? Nt : kt - Nt
    }

    function Nr(tt, rt, Bt) {
      let {
        zRotationMappedOrigin: kt,
        shouldSwapXZ: St
      } = Bt;
      const Nt = St ? tt : rt;
      return null === kt ? Nt : kt - Nt
    }
    const gr = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      Lr = new Map;

    function Yr(tt, rt) {
      const Bt = `${tt}|${rt}`;
      let kt = Lr.get(Bt);
      if (void 0 === kt) {
        const {
          size: St,
          palette: Nt,
          layers: gt
        } = gr[tt], Lt = 90 === rt || 270 === rt, [Yt, Dt] = Lt ? [St[2], St[0]] : [St[0], St[2]], dt = function(tt, rt, Bt) {
          let kt = null,
            St = null,
            Nt = !1;
          switch (tt) {
            case 0:
              break;
            case 90:
              kt = rt - 1, Nt = !0;
              break;
            case 180:
              kt = rt - 1, St = Bt - 1;
              break;
            case 270:
              St = Bt - 1, Nt = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${tt}`)
          }
          return {
            xRotationMappedOrigin: kt,
            zRotationMappedOrigin: St,
            shouldSwapXZ: Nt
          }
        }(rt, Yt, Dt), xt = kr.for(ut.k), nt = Nt.map((tt => (0, ut.h)(xt.turnBlockId((0, ut.o)(tt), rt, !1)))), Ut = [];
        gt.forEach(((tt, rt) => {
          tt.split(" ").forEach(((tt, Bt) => {
            for (let kt = 0; kt < tt.length; kt++)
              if ("." !== tt[kt]) {
                const St = [Sr(kt, Bt, dt), rt, Nr(kt, Bt, dt)];
                Ut.push({
                  offset: St,
                  block: nt[tt.charCodeAt(kt) - "a".charCodeAt(0)]
                })
              }
          }))
        })), kt = {
          size: [Yt, St[1], Dt],
          cells: Ut
        }, Lr.set(Bt, kt)
      }
      return kt
    }
    const Dr = "plotsBuildProgressChanged",
      dr = new Map;

    function xr(tt, rt, Bt) {
      let kt = 0,
        St = 0;
      return function(tt) {
        let rt = dr.get(tt);
        if (void 0 === rt) {
          const kt = [];
          for (const {
              offset: rt
            }
            of Yr(tt, 0).cells) {
            var Bt;
            kt[rt[1]] = (null !== (Bt = kt[rt[1]]) && void 0 !== Bt ? Bt : 0) + 1
          }
          rt = kt, dr.set(tt, rt)
        }
        return rt
      }(tt).forEach(((tt, Bt) => {
        kt += tt, Bt > rt && (St += tt)
      })), {
        id: tt,
        filled: kt - St - Bt,
        total: kt
      }
    }
    class nr {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(tt) {
        this.shown = tt, this.topOpen = 0, null === tt && this.Fx(null)
      }
      update(tt, rt, Bt) {
        const kt = this.shown;
        null !== kt && (tt >= rt && (this.topOpen = Bt), this.Fx(xr(kt.id, rt - kt.y, tt >= rt ? Bt : this.topOpen + Bt)))
      }
      Fx(tt) {
        const rt = this.progress;
        (null === tt || void 0 === tt ? void 0 : tt.id) === (null === rt || void 0 === rt ? void 0 : rt.id) && (null === tt || void 0 === tt ? void 0 : tt.filled) === (null === rt || void 0 === rt ? void 0 : rt.filled) && (null === tt || void 0 === tt ? void 0 : tt.total) === (null === rt || void 0 === rt ? void 0 : rt.total) || (this.progress = tt, ht.g.Fx(Dr, tt, !0))
      }
    }
    const Ur = "plotsPlotChanged",
      Mr = "plotsGuideChanged",
      ir = "plotsGuideDone";
    class Wr {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(tt) {
        this.plot = tt, ht.g.Fx(Ur, tt, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(tt) {
        this.guide = tt, ht.g.Fx(Mr, tt, !0)
      }
      receiveGuideDone() {
        ht.g.Fx(ir, void 0, !0)
      }
    }
    var fr = Bt(1559),
      Kr = Bt(65653),
      Zr = Bt(39121),
      Xr = Bt(1929);

    function Qr(tt) {
      let {
        onSkip: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)();
      return (0, Ct.jsx)("button", {
        type: "button",
        className: nt()("PlotsGuideSkipButton", Bt),
        ...(0, Xr.e)(rt, "pointerup"),
        children: kt("tutorial:skip")
      })
    }

    function wr(tt) {
      let {
        target: rt,
        placement: Bt,
        spotlight: kt = null,
        children: St
      } = tt;
      const {
        t: gt
      } = (0, dt.B)(), Lt = (0, Nt.useRef)(rt);
      return Lt.current = rt, (0, fr.z)("popup", Lt, null === kt ? null : kt.onSkip, null !== kt, null, "controller:menusSkipTutorial"), (0, Ct.jsxs)(Zr.e, {
        target: rt,
        placement: Bt,
        className: nt()("PlotsGuideBubble", {
          Passive: null === kt
        }),
        spotlight: null !== kt,
        spotlightMargin: 30,
        children: [(0, Ct.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ct.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Kr,
            alt: "",
            draggable: !1
          }), (0, Ct.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: gt("plotsGame:maverickName")
          }), null !== kt && (0, Ct.jsx)(Qr, {
            onSkip: kt.onSkip
          })]
        }), (0, Ct.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: St
        })]
      })
    }

    function hr(tt) {
      let {
        className: rt,
        icon: Bt,
        title: kt,
        children: St
      } = tt;
      return (0, Ct.jsxs)("div", {
        className: nt()("PlotsCard", rt),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ct.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ct.jsx)(Wt.b, {
            name: Bt
          })
        }), (0, Ct.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ct.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: kt
          }), St]
        })]
      })
    }

    function Or(tt) {
      let {
        progress: rt,
        goal: Bt
      } = tt;
      const kt = Math.min(rt, Bt);
      return (0, Ct.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ct.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bt,
          "aria-valuenow": kt,
          children: (0, Ct.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${kt/Bt})`
            }
          })
        }), (0, Ct.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [kt, "/", Bt]
        })]
      })
    }

    function jr(tt) {
      let {
        progress: rt,
        guide: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)(), {
        isTouchScreen: St
      } = (0, Lt.j)(["isTouchScreen"]), Nt = rt.filled < 5;
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: [(Nt || rt.total - rt.filled <= 5) && (0, Ct.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ct.jsx)("div", {
            ref: Bt.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ct.jsx)(Wt.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ct.jsx)(it.i, {
          placement: "bottom",
          children: (0, Ct.jsxs)(hr, {
            icon: "hammer",
            title: kt(ct(rt.id).displayName.translationKey),
            children: [Nt && (0, Ct.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: St ? kt("plotsGame:guideBuildTouch") : Pr(kt)
            }), (0, Ct.jsx)(Or, {
              progress: rt.filled,
              goal: rt.total
            })]
          })
        })]
      })
    }

    function Pr(tt) {
      const rt = Dt.t["alt-fire"][0];
      return "Mouse3" === rt ? tt("plotsGame:guideBuildRightClick") : tt("plotsGame:guideBuildKeys", {
        key: (0, Dt.j)(rt)
      })
    }

    function cr() {
      return (0, Ct.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ct.jsx)(Wt.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var br = Bt(1316),
      mr = Bt(1326),
      yr = Bt(1582),
      Fr = Bt(5548),
      pr = Bt(45343),
      ar = Bt(10023);
    const sr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Cr = Bt(10039),
      Vr = Bt(65147),
      Tr = Bt(10033);
    const ur = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Jr(tt) {
      let [rt, Bt] = tt;
      return [-Bt, rt]
    }

    function Ar(tt, rt) {
      return tt[0] === rt[0] && tt[1] === rt[1]
    }

    function qr(tt, rt) {
      return tt[0] * rt[0] + tt[1] * rt[1] === 0
    }
    const zr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var lr = Bt(10065);

    function or(tt, rt, Bt, kt, St) {
      return rt < lr.p || rt >= lr.p + lr.q || Math.floor(tt / lr.v) === Math.floor(kt / lr.v) && Math.floor(Bt / lr.v) === Math.floor(St / lr.v)
    }
    const er = "Splitter",
      Hr = "Sorting Gate",
      vr = new Set(lr.H),
      Ir = new Set([...lr.H, "Belt Loader", "Fast Loader", Hr]),
      Gr = new Set(lr.u),
      Rr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Er(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = ut.k[tt]) || void 0 === Bt ? void 0 : Bt.meta.rootName) && void 0 !== rt ? rt : ""
    }

    function tB(tt) {
      return Er(tt) === lr.h && (0, lr.R)(ut.k[tt].name)
    }
    var rB = Bt(10030),
      BB = Bt(10049);
    const kB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function SB(tt) {
      var rt, Bt;
      const kt = null === (rt = ut.k[tt]) || void 0 === rt ? void 0 : rt.meta;
      return (null === kt || void 0 === kt ? void 0 : kt.rootName) !== BB.n ? null : {
        rot: null !== (Bt = kt.rot) && void 0 !== Bt ? Bt : 1,
        half: (0, BB.d)(kt.rootName, kt.metaStr)
      }
    }

    function NB(tt, rt, Bt, kt) {
      return SB(tt(rt, Bt, kt))
    }

    function gB(tt, rt) {
      return null !== rt ? (0, BB.b)(BB.n, tt, rt) : 1 === tt ? BB.n : `${BB.n}|meta|rot${tt}`
    }

    function LB(tt, rt, Bt, kt, St) {
      let {
        rot: Nt,
        half: gt
      } = St;
      const [Lt, Yt] = (0, BB.k)(Nt, gt), Dt = NB(tt, rt + Lt, Bt, kt + Yt);
      return null !== Dt && Dt.rot === Nt && Dt.half === BB.p[gt]
    }

    function YB(tt, rt, Bt, kt, St) {
      return null === St.half || !LB(tt, rt, Bt, kt, St)
    }
    var DB = Bt(10088),
      dB = Bt(65135),
      xB = Bt(10094);
    const nB = [0, 1, 4, 5];

    function UB(tt, rt, Bt, kt) {
      return 0 !== rt && (Bt ? function(tt, rt) {
        return rt === xB.k || void 0 === (0, dB.v)(tt) || (0, dB.e)(tt) === (0, xB.I)(rt)
      }(tt, rt) : !kt || void 0 === (0, dB.v)(tt) || rt === xB.k)
    }

    function MB(tt, rt, Bt, kt, St, Nt) {
      let gt = 0;
      for (const Lt of nB) {
        const [Yt, Dt, dt] = DB.i[Lt], xt = tt(rt + Yt, Bt + Dt, kt + dt), nt = (0, dB.i)(xt);
        if (0 === nt || (0, dB.k)(xt) !== St) continue;
        const Ut = 1 << (1 ^ Lt),
          Mt = nt === xB.k ? (0, dB.j)(xt) : (0, xB.C)(nt, 0),
          it = nt === xB.k || void 0 === (0, dB.v)(xt) || 0 !== ((0, dB.e)(xt) & Ut),
          Wt = nt !== xB.k || 0 !== (Nt & 1 << Lt);
        Mt & Ut && it && Wt && (gt |= 1 << Lt)
      }
      return gt
    }

    function iB(tt, rt, Bt, kt) {
      return tt.find((tt => {
        let {
          pos: St
        } = tt;
        return St[0] === rt && St[1] === Bt && St[2] === kt
      }))
    }

    function WB(tt, rt, Bt, kt, St) {
      const Nt = (0, dB.e)(St),
        gt = (0, dB.h)(St);
      if ((Nt & gt) === gt) return St;
      let Lt = Nt;
      return DB.i.forEach(((Nt, Yt) => {
        let [Dt, dt, xt] = Nt;
        if (0 === (Lt & gt & 1 << Yt)) return;
        const nt = tt(rt + Dt, Bt + dt, kt + xt);
        (0, dB.A)(nt, St) || function(tt, rt, Bt) {
          const kt = (0, dB.k)(tt);
          return 0 === (xB.n & 1 << Bt) && void 0 !== kt && (0, dB.k)(rt) === kt && 0 !== ((0, dB.j)(rt) & 1 << (0, DB.r)(Bt))
        }(St, nt, Yt) || (Lt &= ~(1 << Yt))
      })), Lt === Nt ? St : (0, dB.w)(St, Lt)
    }
    var fB = Bt(65383),
      KB = Bt(6363);

    function ZB(tt) {
      const rt = ut.k[tt];
      if (void 0 === rt || 0 === tt) return null;
      const {
        rootName: Bt,
        rot: kt,
        open: St,
        metaStr: Nt
      } = rt.meta;
      return "door" !== ut.k[Bt].model || Bt.startsWith("_") || null === kt || null === St ? null : {
        root: Bt,
        rot: kt,
        open: St,
        hingeRight: (0, KB.g)(Nt)
      }
    }

    function XB(tt) {
      let {
        root: rt,
        rot: Bt,
        open: kt,
        hingeRight: St
      } = tt;
      return St ? (0, ut.o)((0, KB.o)(rt, Bt, kt)) : 1 !== Bt || kt ? (0, ut.o)(`${rt}|meta|rot${Bt}|${kt?"open":"closed"}`) : (0, ut.o)(rt)
    }
    const QB = [new class {
      constructor() {
        this.reshapeOffsets = zr
      }
      handles(tt) {
        var rt;
        return "Stairs" === (null === (rt = ut.k[tt]) || void 0 === rt ? void 0 : rt.model)
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, rt, Bt, kt, St) {
        const Nt = this.stairsOf(St),
          gt = this.cornerAt(tt, rt, Bt, kt, Nt),
          Lt = Nt.half === Tr.c.top ? "top" : "bot";
        return (0, ut.o)(`${ut.k[St].meta.rootName}|meta|rot${Nt.rot}|${Lt}${null===gt?"":`|${gt}`}`)
      }
      stairsOf(tt) {
        const {
          rot: rt,
          halfblockPlacement: Bt
        } = ut.k[tt].meta;
        return {
          rot: rt,
          half: Bt
        }
      }
      stairsAt(tt, rt, Bt, kt) {
        const St = tt(rt, Bt, kt);
        return this.handles(St) ? this.stairsOf(St) : null
      }
      cornerAt(tt, rt, Bt, kt, St) {
        let {
          rot: Nt,
          half: gt
        } = St;
        const Lt = ur[Nt],
          Yt = St => {
            let [Lt, Yt] = St;
            const Dt = this.stairsAt(tt, rt + Lt, Bt, kt + Yt);
            return null !== Dt && Dt.rot === Nt && Dt.half === gt
          },
          Dt = this.stairsAt(tt, rt + Lt[0], Bt, kt + Lt[1]);
        if (null !== Dt && Dt.half === gt) {
          const tt = ur[Dt.rot];
          if (qr(Lt, tt) && !Yt([-tt[0], -tt[1]])) return Ar(tt, Jr(Lt)) ? "outerLeft" : "outerRight"
        }
        const dt = this.stairsAt(tt, rt - Lt[0], Bt, kt - Lt[1]);
        if (null !== dt && dt.half === gt) {
          const tt = ur[dt.rot];
          if (qr(Lt, tt) && !Yt(tt)) return Ar(tt, Jr(Lt)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = sr, this.rootIds = new Set(ar.f.map((tt => (0, ut.o)(tt))))
      }
      handles(tt) {
        var rt;
        const Bt = null === (rt = ut.k[tt]) || void 0 === rt ? void 0 : rt.meta;
        return void 0 !== Bt && this.rootIds.has(Bt.rootId)
      }
      affects(tt) {
        return this.handles(tt)
      }
      placedBy(tt) {
        return ut.k[tt].meta.rootName === ar.i ? null : ar.i
      }
      shape(tt, rt, Bt, kt, St) {
        const {
          rootId: Nt,
          rootName: gt,
          rot: Lt
        } = ut.k[St].meta;
        let Yt = 0;
        return ar.q[Lt].forEach(((St, gt) => {
          var Dt;
          let [dt, xt, nt] = St;
          const Ut = null === (Dt = ut.k[tt(rt + dt, Bt + xt, kt + nt)]) || void 0 === Dt ? void 0 : Dt.meta;
          (null === Ut || void 0 === Ut ? void 0 : Ut.rootId) === Nt && Ut.rot === Lt && (Yt |= 1 << gt)
        })), (0, ut.o)((0, ar.e)(gt, Lt, Yt))
      }
    }, ...Cr.d.map((tt => new Vr.e(tt))), new class {
      constructor() {
        this.reshapeOffsets = Rr
      }
      handles(tt) {
        const rt = Er(tt);
        return vr.has(rt) || rt === lr.h
      }
      affects(tt) {
        const rt = Er(tt);
        return Ir.has(rt) || Gr.has(rt) || rt === er || rt === lr.h || void 0 !== lr.d[rt]
      }
      shape(tt, rt, Bt, kt, St, Nt) {
        const {
          rootName: gt,
          rot: Lt
        } = ut.k[St].meta;
        return gt === lr.h ? Nt ? St : function(tt, rt, Bt, kt, St) {
          const [Nt, gt] = lr.e[St - 1];
          for (let Lt = 1; Lt <= lr.D; Lt++) {
            const [Yt, Dt] = [rt - Nt * Lt, kt - gt * Lt], dt = tt(Yt, Bt, Dt);
            if (Er(dt) === lr.h && ut.k[dt].meta.rot === St && or(rt, Bt, kt, Yt, Dt)) return (0, ut.o)((0, lr.Z)(St, !tB(dt)))
          }
          return (0, ut.o)((0, lr.Z)(St, !1))
        }(tt, rt, Bt, kt, Lt) : (0, ut.o)((0, lr.I)(gt, Lt, function(tt, rt, Bt, kt, St) {
          const [Nt, gt] = lr.e[St - 1], Lt = (St, Nt) => function(tt, rt, Bt) {
            var kt;
            const St = null === (kt = ut.k[tt]) || void 0 === kt ? void 0 : kt.meta;
            if (!St) return !1;
            const Nt = St.rootName,
              gt = Ir.has(Nt) || tB(tt);
            if (!gt && !Gr.has(Nt) && Nt !== er) return !1;
            const [Lt, Yt] = lr.e[St.rot - 1];
            if (gt && Lt === -rt && Yt === -Bt) return !0;
            if (Gr.has(Nt)) return Lt === rt && Yt === Bt;
            const Dt = ut.k[tt].name;
            return (Nt === er ? (0, lr.V)(Dt, Lt, Yt) : Nt === Hr ? [(0, lr.L)(Dt, Lt, Yt)] : []).some((tt => {
              let [kt, St] = tt;
              return kt === -rt && St === -Bt
            }))
          }(tt(rt + St, Bt, kt + Nt), St, Nt), Yt = tt(rt - Nt, Bt, kt - gt), Dt = Er(Yt) === er && ut.k[Yt].meta.rot === St, dt = 1 === lr.d[Er(tt(rt, Bt - 1, kt))] || -1 === lr.d[Er(tt(rt, Bt + 1, kt))];
          if (dt || Dt || Lt(-Nt, -gt)) return null;
          const xt = Lt(-gt, Nt),
            nt = Lt(gt, -Nt);
          if (xt === nt) return null;
          return xt ? "turnLeft" : "turnRight"
        }(tt, rt, Bt, kt, Lt)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = kB, this.rootId = (0, ut.o)(BB.n)
      }
      handles(tt) {
        var rt;
        return (null === (rt = ut.k[tt]) || void 0 === rt ? void 0 : rt.meta.rootId) === this.rootId
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = SB(St);
        return Nt ? (0, ut.o)(gB(Lt.rot, this.reshapedHalf(tt, rt, Bt, kt, Lt))) : (0, ut.o)(gB(Lt.rot, gt ? null : this.placedHalf(tt, rt, Bt, kt, Lt.rot)))
      }
      placedHalf(tt, rt, Bt, kt, St) {
        const [Nt, gt] = rB.e[St];
        for (const [Lt, Yt] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Dt = rt + Yt * Nt,
            dt = kt + Yt * gt,
            xt = NB(tt, Dt, Bt, dt);
          if (null !== xt && xt.rot === St && YB(tt, Dt, Bt, dt, xt)) return Lt
        }
        return null
      }
      reshapedHalf(tt, rt, Bt, kt, St) {
        if (null !== St.half && LB(tt, rt, Bt, kt, St)) return St.half;
        for (const Nt of ["right", "left"]) {
          const [gt, Lt] = (0, BB.k)(St.rot, Nt), Yt = NB(tt, rt + gt, Bt, kt + Lt);
          if (null !== Yt && Yt.rot === St.rot && Yt.half === BB.p[Nt]) return Nt
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = DB.i
      }
      handles(tt) {
        return void 0 !== (0, dB.v)(tt) || 0 !== (0, dB.i)(tt)
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        if (UB(St, (0, dB.i)(St), Nt, gt)) return Nt && void 0 !== Lt && ! function(tt, rt, Bt, kt) {
          return tt.some((tt => {
            let {
              pos: [St, Nt, gt]
            } = tt;
            return Nt === Bt && Math.abs(St - rt) + Math.abs(gt - kt) <= 1
          }))
        }(Lt, rt, Bt, kt) ? St : this.standingPane(tt, rt, Bt, kt, St, Nt, Lt);
        if (Nt) return WB(tt, rt, Bt, kt, St);
        const Yt = (0, dB.b)(St);
        return (0, dB.w)(St, gt ? Yt : Yt | (0, dB.h)(St))
      }
      standingPane(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = (0, dB.k)(St);
        if (void 0 === Lt) return St;
        const Yt = void 0 === (0, dB.v)(St),
          Dt = (0, dB.i)(St),
          dt = 0 === Dt ? 0 : Dt === xB.k ? (0, dB.j)(St) : (0, xB.C)(Dt, 0),
          xt = Nt && void 0 !== gt && !Yt ? function(tt, rt, Bt, kt, St, Nt, gt, Lt) {
            const Yt = (0, dB.n)(St),
              Dt = void 0 === Yt ? 0 : (0, xB.C)(Yt, 0);
            if (0 === Dt || (gt & Dt) !== Dt || void 0 !== iB(Lt, rt, Bt, kt)) return 0;
            const dt = MB(((rt, Bt, kt) => {
              var St, Nt;
              return null !== (St = null === (Nt = iB(Lt, rt, Bt, kt)) || void 0 === Nt ? void 0 : Nt.fromBlock) && void 0 !== St ? St : tt(rt, Bt, kt)
            }), rt, Bt, kt, Nt, gt);
            return (dt & Dt) === Dt ? dt & ~gt : 0
          }(tt, rt, Bt, kt, St, Lt, dt, gt) : 0,
          nt = MB(tt, rt, Bt, kt, Lt, dt) & ~xt,
          {
            kind: Ut,
            arms: Mt,
            sheet: it
          } = (0, xB.Q)((0, dB.n)(St), nt, function(tt) {
            return (0, dB.i)(tt) === xB.k ? (0, dB.j)(tt) : 0
          }(St), function(tt, rt, Bt, kt, St) {
            let Nt = 0;
            for (const gt of nB) {
              if (0 === (St & 1 << gt)) continue;
              const [Lt, Yt, Dt] = DB.i[gt], dt = tt(rt + Lt, Bt + Yt, kt + Dt), xt = (0, dB.i)(dt);
              0 !== xt && (0 === ((xt === xB.k ? (0, dB.j)(dt) : (0, xB.C)(xt, 0)) & 1 << (1 ^ gt)) && (Nt |= 1 << gt))
            }
            return Nt
          }(tt, rt, Bt, kt, dt)),
          Wt = Yt ? 0 : Nt ? (0, dB.e)(St) & xB.n : xB.n;
        if (Ut === xB.k) return (0, dB.r)(Lt, Ut, Mt | Wt, it);
        const ft = 0 !== xt && Ut === (0, dB.n)(St) ? Mt & nt : Mt;
        return (0, dB.r)(Lt, Ut, Yt ? 0 : ft | Wt)
      }
    }, new fB.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(tt) {
        return null !== ZB(tt)
      }
      affects() {
        return !1
      }
      shape(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = ZB(St);
        if (Nt || null === Lt) return St;
        const [Yt, Dt] = rB.e[Lt.rot], dt = ZB(tt(rt + Yt, Bt, kt + Dt)), xt = !gt && null !== dt && dt.root === Lt.root && dt.rot === Lt.rot && !dt.hingeRight;
        return XB({
          ...Lt,
          hingeRight: xt
        })
      }
    }];

    function wB(tt) {
      for (const kt of QB) {
        var rt, Bt;
        if (kt.handles(tt)) return null !== (rt = null === (Bt = kt.placedBy) || void 0 === Bt ? void 0 : Bt.call(kt, tt)) && void 0 !== rt ? rt : null
      }
      return null
    }
    const hB = ["Chest", "Loot Chest", "Moonstone Chest"],
      OB = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function jB(tt) {
      return OB.find((rt => rt.exactMatch ? tt === rt.name : tt.includes(rt.name)))
    }
    var PB = Bt(42705),
      cB = Bt(155),
      bB = Bt(54154);
    const mB = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      yB = [...PB.c.blockRemoveActionRoots, ...hB, ...ar.f, "Board", "Code Block", "Custom Lobby Block"],
      FB = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let pB = null;

    function aB() {
      return pB ??= function() {
        const tt = sB(),
          rt = Math.max(...tt.map((tt => ut.k[tt].id))) + 1,
          Bt = new Int32Array(rt),
          kt = new Int32Array(rt),
          St = new Uint8Array(rt).fill(1),
          Nt = new Uint8Array(rt),
          gt = new Uint8Array(rt),
          Lt = new Array(rt).fill("Air"),
          Yt = new Map,
          Dt = tt => {
            let rt = Yt.get(tt);
            return void 0 === rt && (rt = Yt.size + 1, Yt.set(tt, rt)), rt
          },
          dt = new Set(yB);
        for (const nt of tt) {
          var xt;
          const {
            id: tt,
            meta: rt,
            altActionable: Yt,
            canBePlacedOver: Ut
          } = ut.k[nt];
          Bt[tt] = Dt(CB(nt));
          const Mt = rt.stairsCorner;
          if (null === Mt) kt[tt] = Bt[tt];
          else {
            const Bt = Mt.endsWith("Right");
            kt[tt] = Dt(`${rt.rootName}|rot${Bt?rt.rot%4+1:rt.rot}|${rt.halfblockPlacement}|${Mt.replace("Right","Left")}`)
          }
          St[tt] = Ut ? 1 : 0, Nt[tt] = Yt || null !== rt.open || nt in bB.e || dt.has(rt.rootName) || void 0 !== jB(rt.rootName) ? 1 : 0;
          const {
            rootName: it
          } = rt;
          gt[tt] = null !== rt.open || hB.includes(it) || it.includes("Bookshelf") || it.includes("Mailbox") ? 1 : 0, Lt[tt] = null !== (xt = wB(tt)) && void 0 !== xt ? xt : it
        }
        return {
          kinds: Bt,
          shapes: kt,
          empty: St,
          inUse: Nt,
          ownAltActionMessage: gt,
          placingItems: Lt
        }
      }(), pB
    }

    function sB() {
      return Object.keys(ut.k).filter((tt => ut.k[tt].name === tt))
    }

    function CB(tt) {
      var rt;
      const Bt = ut.k[tt],
        {
          rootName: kt,
          rot: St
        } = Bt.meta,
        Nt = (0, dB.v)(Bt.id);
      if (0 !== (0, dB.b)(Bt.id)) {
        if (void 0 !== Nt && Nt !== Bt.id) return CB(ut.k[Nt].name)
      } else if (void 0 !== Nt || 0 !== (0, dB.i)(Bt.id)) return kt;
      const [, ...gt] = (null !== (rt = Bt.rootMetaDesc) && void 0 !== rt ? rt : tt).split("|"), Lt = gt.filter((tt => !("meta" === tt || FB.test(tt) || (0, Cr.w)(Bt) && /^[nesw]+$/.test(tt) || ar.f.includes(kt) && /^[lrud]+$/.test(tt) || cB.s.includes(kt) && /^(left|right)$/.test(tt))));
      return [kt, ...Lt].map((tt => "fenceGate" === Bt.model && tt === `rot${St}` ? "rot" + ((St - 1) % 2 + 1) : tt)).join("|")
    }

    function VB(tt, rt) {
      const {
        kinds: Bt,
        shapes: kt
      } = aB();
      return Bt[tt] === Bt[rt] || kt[tt] === kt[rt]
    }

    function TB(tt) {
      return 1 === aB().empty[tt]
    }

    function uB(tt) {
      return aB().placingItems[tt]
    }

    function JB(tt) {
      return mB.get(ut.k[tt].meta.rootName)
    }
    var AB = Bt(65720),
      qB = Bt(931);
    class zB {
      constructor(tt) {
        this.api = tt, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(tt) {
        const rt = qB.h.vx;
        this.chunks = [];
        for (let Bt = 0; Bt < tt.length; Bt += 3) {
          const kt = Math.floor(tt[Bt] / rt),
            St = Math.floor(tt[Bt + 1] / rt),
            Nt = Math.floor(tt[Bt + 2] / rt);
          this.watches(kt, St, Nt) || this.chunks.push(kt, St, Nt)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const tt = performance.now();
        if (tt - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = tt;
        let rt = !1;
        for (let Bt = 0; Bt < this.chunks.length; Bt += 3) {
          const tt = this.api.getChunkVersion(this.chunks[Bt], this.chunks[Bt + 1], this.chunks[Bt + 2]);
          this.versions[Bt / 3] !== tt && (this.versions[Bt / 3] = tt, rt = !0)
        }
        return rt
      }
      watches(tt, rt, Bt) {
        for (let kt = 0; kt < this.chunks.length; kt += 3)
          if (this.chunks[kt] === tt && this.chunks[kt + 1] === rt && this.chunks[kt + 2] === Bt) return !0;
        return !1
      }
    }
    var lB = Bt(65714);

    function oB(tt, rt, Bt, kt, St) {
      if (!tt.isBlockInLoadedChunk(rt, kt - 6, Bt) || !tt.isBlockInLoadedChunk(rt, kt + 6 + St, Bt) || !tt.canModifyBlockAt(rt, kt, Bt)) return NaN;
      let Nt = kt - 1;
      if (0 !== tt.getBlockId(rt, Nt, Bt)) {
        for (; Nt < kt + 6 && 0 !== tt.getBlockId(rt, Nt + 1, Bt);) Nt++;
        return Nt
      }
      for (; Nt > kt - 6;)
        if (Nt--, 0 !== tt.getBlockId(rt, Nt, Bt)) return Nt;
      return NaN
    }

    function eB(tt, rt, Bt, kt, St) {
      let Nt = 0;
      for (let gt = kt + 1; gt <= kt + St; gt++) 0 !== tt.getBlockId(rt, gt, Bt) && Nt++;
      return Nt
    }

    function HB(tt) {
      const rt = new Map;
      for (const gt of tt) {
        var Bt;
        if (Number.isNaN(gt)) return null;
        rt.set(gt, (null !== (Bt = rt.get(gt)) && void 0 !== Bt ? Bt : 0) + 1)
      }
      let kt = NaN,
        St = 0;
      for (const [gt, Lt] of rt)(Lt > St || Lt === St && gt < kt) && (kt = gt, St = Lt);
      let Nt = 0;
      for (const gt of tt) Nt += Math.abs(gt - kt);
      return Nt
    }

    function vB(tt, rt, Bt, kt) {
      const {
        eye: St,
        forward: Nt,
        tanHalfFovX: gt,
        tanHalfFovY: Lt
      } = tt, [Yt, Dt] = function(tt) {
        let [rt, Bt, kt] = tt;
        const St = Math.hypot(rt, kt),
          [Nt, gt] = [kt / St, -rt / St];
        return [
          [Nt, 0, gt],
          [Bt * gt, kt * Nt - rt * gt, -Bt * Nt]
        ]
      }(Nt), [dt, xt] = [rt * gt, Bt * Lt], nt = Nt[0] + dt * Yt[0] + xt * Dt[0], Ut = Nt[1] + xt * Dt[1], Mt = Nt[2] + dt * Yt[2] + xt * Dt[2], it = (kt - St[1]) / Ut;
      return it > 0 && it < 1 / 0 ? [St[0] + it * nt, St[2] + it * Mt] : null
    }
    const IB = "plotsBlueprintPlacementChanged",
      GB = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class RB {
      constructor(tt, rt) {
        this.api = tt, this.localPlayerId = rt, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = tt => {
          var rt, Bt, kt, Nt;
          const gt = null !== (rt = null === (Bt = this.placing) || void 0 === Bt ? void 0 : Bt.rotation) && void 0 !== rt ? rt : 0,
            {
              size: Lt
            } = Yr(tt, gt),
            Yt = this.api.wZ(this.localPlayerId),
            [Dt, dt] = null !== (kt = null !== (Nt = function(tt, rt, Bt, kt) {
              const [St, Nt, gt] = rt, [Lt, Yt, Dt] = [Math.floor(Bt[0]), Math.floor(Bt[1]), Math.floor(Bt[2])], dt = 6 + Math.max(St, gt) / 2, [xt, nt] = [Math.ceil(dt + St / 2), Math.ceil(dt + gt / 2)], [Ut, Mt] = [Lt - xt, Dt - nt], [it, Wt] = [2 * xt + 1, 2 * nt + 1], ft = new Float64Array(it * Wt), Kt = new Uint16Array(it * Wt);
              for (let ht = 0; ht < it; ht++)
                for (let rt = 0; rt < Wt; rt++) {
                  const Bt = oB(tt, Ut + ht, Mt + rt, Yt, Nt);
                  ft[ht * Wt + rt] = Bt, Number.isNaN(Bt) || (Kt[ht * Wt + rt] = eB(tt, Ut + ht, Mt + rt, Bt, Nt))
                }
              const Zt = Math.hypot(kt[0], kt[2]),
                Xt = [];
              let Qt = null,
                wt = 1 / 0;
              for (let ht = 0; ht + St <= it; ht++)
                for (let tt = 0; tt + gt <= Wt; tt++) {
                  const [rt, Nt] = [Ut + ht, Mt + tt], [Yt, xt] = [rt + St / 2 - Bt[0], Nt + gt / 2 - Bt[2]], nt = Math.hypot(Yt, xt);
                  if (nt > dt || Lt >= rt - 2 && Lt < rt + St + 2 && Dt >= Nt - 2 && Dt < Nt + gt + 2) continue;
                  Xt.length = 0;
                  let it = 0;
                  for (let Bt = 0; Bt < St; Bt++)
                    for (let rt = 0; rt < gt; rt++) Xt.push(ft[(ht + Bt) * Wt + tt + rt]), it += Kt[(ht + Bt) * Wt + tt + rt];
                  const Ot = HB(Xt);
                  if (null === Ot) continue;
                  const jt = nt + 3 * (Ot + it) + (1 - (0 === Zt ? 1 : (Yt * kt[0] + xt * kt[2]) / (nt * Zt))) / 2 * 6;
                  jt < wt && (wt = jt, Qt = [rt, Nt])
                }
              return Qt
            }(this.api, Lt, Yt, this.camera.forward)) && void 0 !== Nt ? Nt : this.cornerOnTarget(Lt)) && void 0 !== kt ? kt : [Math.floor(Yt[0]) + 2, Math.floor(Yt[2])];
          this.placing = {
            id: tt,
            rotation: gt,
            corner: [Dt, this.playerLevel(), dt],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(St, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: tt,
            rotation: rt,
            corner: Bt
          } = this.placing, St = kt[(kt.indexOf(rt) + 1) % kt.length], [Nt, , gt] = Yr(tt, rt).size, [Lt, , Yt] = Yr(tt, St).size;
          this.moveTo(Bt[0] + Math.floor(Nt / 2) - Math.floor(Lt / 2), Bt[2] + Math.floor(gt / 2) - Math.floor(Yt / 2), St)
        }, this.hoverAt = (tt, rt) => {
          this.placing.hover = [tt, rt], this.moveCentreTo(this.camera, tt, rt)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (tt, rt) => {
          const Bt = this.placing,
            {
              eye: kt,
              forward: St,
              tanHalfFovX: Nt,
              tanHalfFovY: gt
            } = this.camera,
            Lt = {
              eye: [kt[0], kt[1], kt[2]],
              forward: [St[0], St[1], St[2]],
              tanHalfFovX: Nt,
              tanHalfFovY: gt
            },
            Yt = Bt.corner[1],
            Dt = vB(Lt, tt, rt, Yt);
          Bt.hover = null, Bt.drag = Dt && {
            view: Lt,
            ground: Dt,
            corner: [Bt.corner[0], Bt.corner[2]],
            level: Yt
          }
        }, this.dragTo = (tt, rt) => {
          const Bt = this.placing.drag,
            kt = Bt && vB(Bt.view, tt, rt, Bt.level);
          null !== Bt && null !== kt && this.moveTo(Bt.corner[0] + Math.round(kt[0] - Bt.ground[0]), Bt.corner[1] + Math.round(kt[1] - Bt.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const tt = this.view;
          tt.waiting || (tt.blocked ? this.Fx({
            ...tt,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const tt = this.placing,
            {
              id: rt,
              rotation: Bt,
              corner: kt
            } = tt;
          this.api.sendMessageToServer(St, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: rt,
            plotsCornerX: kt[0],
            plotsCornerY: kt[1],
            plotsCornerZ: kt[2],
            plotsRotation: Bt
          }), tt.sent = {
            atMs: performance.now(),
            corner: [...kt],
            rotation: Bt,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(St, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new zB(tt), this.meshes = new lB.m(tt)
      }
      getView() {
        return this.view
      }
      kn() {
        const tt = this.placing;
        null !== tt && (null !== tt.sent && !tt.sent.timedOut && performance.now() - tt.sent.atMs > pr.e ? (tt.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(tt) || this.chunkWatch.changed() || this.view.settled !== EB(tt, this.view.blocked)) && this.update())
      }
      afterRender(tt) {
        ! function(tt, rt) {
          for (let Bt = 0; Bt < 3; Bt++) rt.eye[Bt] = tt.cameraPosition[Bt], rt.forward[Bt] = tt.cameraDirection[Bt];
          rt.tanHalfFovX = tt.tanHalfFovX, rt.tanHalfFovY = tt.tanHalfFovY
        }(tt, this.camera);
        const rt = this.placing;
        null !== rt && null !== rt.hover && this.moveCentreTo(this.camera, rt.hover[0], rt.hover[1])
      }
      rn(tt) {
        const rt = this.placing;
        if (null === rt || null === rt.sent || "active" !== tt[0]) return;
        const {
          sent: Bt
        } = rt, [, kt, St, Nt, gt, Lt, Yt] = tt;
        St && kt === rt.id && Yt === Bt.rotation && Nt === Bt.corner[0] && gt === Bt.corner[1] && Lt === Bt.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(tt) {
        let [rt, , Bt] = tt;
        const kt = this.api.getTargetedBlock();
        if (null === kt) return null;
        const [St, , Nt] = kt.position;
        return [St - Math.floor(rt / 2), Nt - Math.floor(Bt / 2)]
      }
      playerLevel() {
        var tt;
        const [rt, Bt, kt] = this.api.wZ(this.localPlayerId);
        if (null !== (tt = this.api.getLocalPlayerMovement()) && void 0 !== tt && tt.onGround) return Math.ceil(Bt - .01);
        const [St, Nt, gt] = [Math.floor(rt), Math.floor(Bt), Math.floor(kt)];
        for (let Lt = Nt; Lt >= Nt - 2; Lt--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(St, Lt, gt))) return Lt + 1;
        return Nt
      }
      followPlayerLevel(tt) {
        if (tk(tt)) return !1;
        const rt = this.playerLevel();
        return rt !== tt.corner[1] && (tt.corner[1] = rt, !0)
      }
      moveCentreTo(tt, rt, Bt) {
        const kt = this.placing,
          St = vB(tt, rt, Bt, kt.corner[1]);
        if (null !== St) {
          const [tt, , rt] = Yr(kt.id, kt.rotation).size;
          this.moveTo(Math.round(St[0] - tt / 2), Math.round(St[1] - rt / 2))
        }
      }
      moveTo(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const kt = this.placing;
        if (tk(kt)) return;
        const [St, Nt, gt] = kt.corner;
        if (this.centreOnPlot(St, gt) && !this.centreOnPlot(tt, rt, Bt))
          if (this.centreOnPlot(tt, gt, Bt)) rt = gt;
          else {
            if (!this.centreOnPlot(St, rt, Bt)) return;
            tt = St
          } tt === St && rt === gt && Bt === kt.rotation || (kt.rotation = Bt, kt.corner = [tt, Nt, rt], kt.moved = !0, kt.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: kt,
          corner: St
        } = this.placing, [Nt, , gt] = Yr(kt, Bt).size;
        return this.api.canModifyBlockAt(tt + Math.floor(Nt / 2), St[1], rt + Math.floor(gt / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Fx(null)
      }
      update() {
        const {
          id: tt,
          rotation: rt,
          corner: Bt,
          refusals: kt
        } = this.placing, St = new lB.l, Nt = [];
        let gt = !1,
          Lt = 0;
        for (const {
            offset: xt,
            block: nt
          }
          of Yr(tt, rt).cells) {
          const [tt, rt, kt] = [Bt[0] + xt[0], Bt[1] + xt[1], Bt[2] + xt[2]];
          Nt.push(tt, rt, kt);
          const Yt = !this.api.canModifyBlockAt(tt, rt, kt),
            Dt = this.api.getBlockId(tt, rt, kt),
            dt = !TB(Dt) && !VB(this.api.blockNameToBlockId(nt), Dt);
          gt ||= Yt, Lt += dt ? 1 : 0, Yt || dt ? St.add(tt, rt, kt, lB.f, lB.d) : St.add(tt, rt, kt, JB(nt), GB, (0, AB.e)(nt))
        }
        this.chunkWatch.watch(Nt), this.meshes.show(St.toArray());
        const Yt = this.view,
          Dt = tk(this.placing),
          dt = EB(this.placing, gt);
        (null === Yt || void 0 === Yt ? void 0 : Yt.id) === tt && Yt.blocked === gt && Yt.toClear === Lt && Yt.waiting === Dt && Yt.refusals === kt && Yt.settled === dt || this.Fx({
          id: tt,
          blocked: gt,
          toClear: Lt,
          waiting: Dt,
          refusals: kt,
          settled: dt
        })
      }
      Fx(tt) {
        this.view = tt, ht.g.Fx(IB, tt, !0)
      }
    }

    function EB(tt, rt) {
      let {
        moved: Bt,
        stillSinceMs: kt
      } = tt;
      return !rt && performance.now() - kt >= (Bt ? 1500 : 6e3)
    }

    function tk(tt) {
      let {
        sent: rt
      } = tt;
      return null !== rt && !rt.timedOut
    }
    var rk = Bt(7127);
    class Bk {
      constructor(tt) {
        this.placement = tt, this.press = null
      }
      down(tt) {
        if (null !== this.press) return !1;
        const {
          id: rt,
          mouse: Bt,
          x: kt,
          y: St,
          atMs: Nt
        } = tt;
        return this.press = {
          id: rt,
          mouse: Bt,
          x: kt,
          y: St,
          atMs: Nt,
          moved: !1
        }, Bt || this.placement.beginDrag(tt.ndcX, tt.ndcY), !0
      }
      move(tt) {
        const rt = this.press;
        null !== rt && rt.id === tt.id && (rt.moved ||= Math.hypot(tt.x - rt.x, tt.y - rt.y) > 8), tt.mouse ? this.placement.hoverAt(tt.ndcX, tt.ndcY) : (null === rt || void 0 === rt ? void 0 : rt.id) === tt.id && this.placement.dragTo(tt.ndcX, tt.ndcY)
      }
      up(tt) {
        const rt = this.press;
        (null === rt || void 0 === rt ? void 0 : rt.id) === tt.id && (this.move(tt), this.end(), !rt.moved && (rt.mouse || tt.atMs - rt.atMs <= 250) && this.placement.tap())
      }
      cancel(tt) {
        var rt;
        (null === (rt = this.press) || void 0 === rt ? void 0 : rt.id) === tt && this.end()
      }
      leave(tt) {
        let {
          id: rt,
          mouse: Bt
        } = tt;
        Bt && this.placement.endHover(), this.cancel(rt)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const kk = "PlotsPlacementLayer";

    function Sk(tt) {
      let {
        placement: rt
      } = tt;
      return null === (0, Yt.g)(IB, rt.getView()) ? null : (0, Ct.jsx)(Nk, {
        placement: rt
      })
    }

    function Nk(tt) {
      let {
        placement: rt
      } = tt;
      (0, rk.d)(!0, !0, kk);
      const Bt = (0, Nt.useMemo)((() => new Bk(rt)), [rt]);
      return (0, Ct.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: tt => {
          "mouse" === tt.pointerType && 0 !== tt.button || !Bt.down(gk(tt)) || tt.currentTarget.setPointerCapture(tt.pointerId)
        },
        onPointerMove: tt => {
          Bt.move(gk(tt))
        },
        onPointerUp: tt => {
          Bt.up(gk(tt))
        },
        onPointerCancel: tt => {
          Bt.cancel(tt.pointerId)
        },
        onLostPointerCapture: tt => {
          Bt.cancel(tt.pointerId)
        },
        onPointerLeave: tt => {
          Bt.leave(gk(tt))
        },
        "aria-hidden": !0
      })
    }

    function gk(tt) {
      const {
        left: rt,
        top: Bt,
        width: kt,
        height: St
      } = tt.currentTarget.getBoundingClientRect();
      return {
        id: tt.pointerId,
        mouse: "mouse" === tt.pointerType,
        x: tt.clientX,
        y: tt.clientY,
        ndcX: (tt.clientX - rt) / kt * 2 - 1,
        ndcY: 1 - (tt.clientY - Bt) / St * 2,
        atMs: tt.timeStamp
      }
    }

    function Lk() {
      return (0, yr.v)().some((tt => tt !== yr.h && tt !== kk))
    }
    const Yk = 2500;

    function Dk(tt) {
      let {
        hud: rt,
        guide: Bt,
        tracker: kt,
        placement: St,
        children: gt
      } = tt;
      const {
        t: xt
      } = (0, dt.B)(), {
        isTouchScreen: nt
      } = (0, Lt.j)(["isTouchScreen"]), Ut = (0, Yt.g)(Mr, rt.getGuide()), Mt = (0, Yt.g)(Ur, rt.getPlot()), it = (0, Yt.g)(Dr, kt.get()), Wt = function(tt) {
        const {
          loadingOverlayVisible: rt
        } = (0, Lt.j)(["loadingOverlayVisible"]), Bt = (0, br.m)(), kt = (0, Fr.e)(), [St, gt] = (0, Nt.useState)(Lk);
        (0, Nt.useEffect)((() => {
          const tt = () => {
            gt(Lk())
          };
          tt();
          const rt = (0, yr.t)(tt),
            Bt = (0, yr.q)(tt);
          return () => {
            rt(), Bt()
          }
        }), []);
        const Dt = (0, Yt.g)(IB, tt.getView()),
          dt = "clientGame" === (0, mr.A)(Bt);
        return {
          hudHidden: kt || rt,
          journalOpen: dt,
          covered: St || Bt.length > 0 && !dt,
          placing: null === Dt ? null : Dt.settled ? "placeBuild" : "placeSpot"
        }
      }(St), ft = function(tt, rt, Bt) {
        return "none" === tt[0] || Bt.hudHidden || Bt.journalOpen || Bt.covered ? null : null !== Bt.placing ? Bt.placing : null !== rt ? "build" : "choose" === tt[1] ? "openJournal" : null
      }(Ut, null === it ? null : it.id, Wt), Kt = function() {
        const [tt, rt] = (0, Nt.useState)(null), [Bt, kt] = (0, Nt.useState)(!1);
        return (0, Yt.e)(ir, (() => {
          rt(performance.now())
        })), (0, Nt.useEffect)((() => {
          if (null === tt) return;
          const rt = window.setTimeout((() => {
              kt(!0)
            }), Yk),
            Bt = window.setTimeout((() => {
              kt(!1)
            }), 7500);
          return () => {
            window.clearTimeout(rt), window.clearTimeout(Bt)
          }
        }), [tt]), Bt
      }() && !Wt.hudHidden && !Wt.covered && !Wt.journalOpen && null === Wt.placing, [Zt, Xt] = (0, Nt.useState)(!1);
      (0, Nt.useEffect)((() => {
        Wt.journalOpen && Xt(!0)
      }), [Wt.journalOpen]);
      const [Qt, ht] = (0, Nt.useState)(null), [Ot, jt] = (0, Nt.useState)(null), [Pt, ct] = (0, Nt.useState)(null), bt = (0, Nt.useMemo)((() => ({
        hint: ft,
        journalRef: ht,
        placementCardRef: jt,
        buildRef: ct
      })), [ft]), mt = "plot" === Mt[0] && "own" === Mt[5], yt = nt && !Zt && mt ? {
        onSkip: Bt.skip
      } : null;
      return (0, Ct.jsxs)(wt.Provider, {
        value: bt,
        children: [gt, "openJournal" === ft && null !== Qt && (0, Ct.jsx)(wr, {
          target: Qt,
          placement: "left",
          spotlight: yt,
          children: nt ? xt("plotsGame:guideOpenJournal") : xt("plotsGame:guideOpenJournalKeys", {
            key: (0, Dt.j)(Vt)
          })
        }), "placeSpot" === ft && null !== Ot && (0, Ct.jsxs)(Ct.Fragment, {
          children: [nt && (0, Ct.jsx)(cr, {}), (0, Ct.jsx)(wr, {
            target: Ot,
            placement: "top",
            children: xt(nt ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === ft && null !== Pt && null !== Ot && (0, Ct.jsx)(wr, {
          target: nt ? Pt : Ot,
          placement: "top",
          children: xt(nt ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === ft && null !== it && (0, Ct.jsx)(jr, {
          progress: it,
          guide: Bt
        }), Kt && null !== Qt && (0, Ct.jsx)(wr, {
          target: Qt,
          placement: "left",
          children: xt("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var dk = Bt(65358),
      xk = Bt(65364);
    class nk {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.nextCell = Bt, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = tt => {
          this.hand = tt
        }
      }
      afterRender(tt) {
        const rt = this.hand;
        if (null === rt) return;
        const Bt = this.nextCell.get();
        if (null === Bt) return void(0, dk.e)(rt, !0);
        const kt = (0, xk.b)(rt, tt, this.api.getPositionView(this.localPlayerId), Bt, 1, 40);
        null !== kt && (0, dk.c)(rt, Math.round(100 * kt.x) / 100, Math.round(100 * kt.y) / 100)
      }
    }
    var Uk = Bt(1902),
      Mk = Bt(7135),
      ik = Bt(1117);
    const Wk = {
        farm_hut: Bt.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Bt.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Bt.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Bt.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Bt.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Bt.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Bt.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Bt.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Bt.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Bt.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Bt.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Bt.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      fk = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Kk = ["market_stand", "rusticHome_tent", "farm_hut"].map((tt => ({
        id: tt,
        blocks: Yr(tt, 0).cells.length
      }))).sort(((tt, rt) => tt.blocks - rt.blocks)).map(((tt, rt) => ({
        ...tt,
        effortKey: fk[rt]
      })));

    function Zk(tt) {
      let {
        onBuild: rt
      } = tt;
      const {
        t: Bt
      } = (0, dt.B)();
      return (0, Ct.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ct.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ct.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Bt("plotsGame:guidePickTitle")
          }), (0, Ct.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ct.jsx)("img", {
              src: Kr,
              alt: "",
              draggable: !1
            }), Bt("plotsGame:guidePickNote")]
          }), (0, Ct.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Kk.map((tt => {
              let {
                id: kt,
                blocks: St,
                effortKey: Nt
              } = tt;
              return (0, Ct.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ct.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    rt(kt)
                  },
                  children: (0, Ct.jsx)("img", {
                    src: Wk[kt],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ct.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ct.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ct.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Bt(ct(kt).displayName.translationKey)
                    }), (0, Ct.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Bt(Nt)
                    }), (0, Ct.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Bt("plotsGame:journalBlocks", {
                        blocks: String(St)
                      })
                    })]
                  }), (0, Ct.jsx)(Uk.l, {
                    onClick: () => {
                      rt(kt)
                    },
                    children: Bt("plotsGame:placementBuild")
                  })]
                })]
              }, kt)
            }))
          })]
        })
      })
    }

    function Xk(tt) {
      let {
        direction: rt,
        disabled: Bt,
        onTurn: kt
      } = tt;
      const {
        t: St
      } = (0, dt.B)();
      return (0, Ct.jsx)("div", {
        className: nt()("PlotsJournalArrow", rt),
        children: (0, Ct.jsx)(Uk.g, {
          disabled: Bt,
          ariaLabel: St("Forward" === rt ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            kt(rt)
          },
          children: (0, Ct.jsx)(Wt.b, {
            name: "angle-up"
          })
        })
      })
    }
    var Qk = Bt(5902);
    const wk = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function hk(tt) {
      let {
        page: rt,
        building: Bt,
        onBuild: kt,
        onPutAway: St
      } = tt;
      const {
        t: Nt
      } = (0, dt.B)(), {
        displayName: gt,
        tier: Lt
      } = ct(rt.id), Yt = Yr(rt.id, 0).cells.length, Dt = "locked" === rt.state, xt = Bt ? Uk.g : Uk.l;
      return (0, Ct.jsxs)("article", {
        className: nt()("PlotsJournalPage", {
          Locked: Dt
        }),
        children: [(0, Ct.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Nt(gt.translationKey)
        }), (0, Ct.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Nt(wk[Lt]), " \xb7 ", Nt("plotsGame:journalBlocks", {
            blocks: String(Yt)
          })]
        }), (0, Ct.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Pt.map((tt => (0, Ct.jsx)("img", {
            className: nt()({
              Shown: tt === rt.id
            }),
            src: Wk[tt],
            alt: "",
            draggable: !1
          }, tt))), "completed" === rt.state && (0, Ct.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Nt("plotsGame:journalBuilt")
          }), Dt && (0, Ct.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ct.jsx)(Wt.b, {
              name: "lock"
            })
          })]
        }), null !== rt.note && (0, Ct.jsx)("p", {
          className: "PlotsJournalNote",
          children: Nt(rt.note)
        }), (0, Ct.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === rt.state && (0, Ct.jsx)("p", {
            className: "PlotsJournalHint",
            children: Nt("plotsGame:journalLocked", {
              name: Nt(ct(rt.unlockedBy).displayName.translationKey)
            })
          }), rt.active && (0, Ct.jsxs)(Ct.Fragment, {
            children: [(0, Ct.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Nt("plotsGame:journalBuilding")
            }), (0, Ct.jsx)(Uk.j, {
              onClick: St,
              children: Nt("plotsGame:journalPutAway")
            })]
          }), !Dt && !rt.active && (0, Ct.jsx)(xt, {
            onClick: () => {
              kt(rt.id)
            },
            children: Nt("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Ok(tt) {
      let {
        className: rt,
        page: Bt,
        hidden: kt,
        building: St,
        journal: gt
      } = tt;
      const Lt = (0, Nt.useRef)(null);
      return (0, Qk.b)(Lt, kt), (0, Ct.jsxs)("div", {
        ref: Lt,
        className: nt()("PlotsJournalSide", rt),
        children: [void 0 !== Bt && (0, Ct.jsx)(hk, {
          page: Bt,
          building: St,
          onBuild: gt.build,
          onPutAway: gt.putAway
        }), void 0 === Bt && (0, Ct.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var jk = Bt(2525);

    function Pk(tt) {
      return Math.cos((0, jk.h)(tt))
    }

    function ck(tt) {
      return (0, jk.v)(Math.acos(cB.c.clamp(tt, -1, 1)))
    }

    function bk(tt, rt, Bt, kt, St) {
      const Nt = Math.abs(rt - tt),
        gt = (0, jk.v)(St / (Bt * Math.abs(Math.sin((0, jk.h)(tt))))),
        Lt = 450 * Math.min(1, Nt / kt),
        Yt = gt > 0 ? 3 * Nt / gt : 1 / 0;
      return Math.round(Math.max(120, Math.min(Lt, Yt)))
    }
    class mk {
      constructor() {
        this.samples = []
      }
      add(tt, rt) {
        for (this.samples.push({
            x: tt,
            at: rt
          }); rt - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const tt = this.samples[0],
          rt = this.samples[this.samples.length - 1];
        return rt.at > tt.at ? (rt.x - tt.x) / (rt.at - tt.at) : 0
      }
    }
    var yk = Bt(4688);

    function Fk(tt) {
      return ck(new DOMMatrixReadOnly(getComputedStyle(tt).transform).m11)
    }

    function pk(tt, rt) {
      tt.style.transform = `rotateY(${-rt}deg)`, tt.classList.add("Turning")
    }

    function ak(tt, rt, Bt) {
      const [kt, St] = (0, Nt.useState)(Bt), gt = (0, Nt.useRef)(null), Lt = (0, Nt.useRef)(null), Yt = (0, Nt.useRef)({
        Forward: null,
        Back: null
      }), Dt = rt ? 2 : 1, dt = rt ? 180 : 90, xt = kt - kt % Dt, nt = xt > 0, Ut = xt + Dt < tt, Mt = (0, Nt.useCallback)((() => {
        const tt = Lt.current;
        return null === tt ? xt : (Lt.current = null, tt.animation.cancel(), (rt = Yt.current[tt.direction]).style.transform = "", rt.classList.remove("Turning"), null === tt.next ? xt : (St(tt.next), tt.next));
        var rt
      }), [xt]), it = (0, Nt.useCallback)(((tt, rt, Bt, kt) => {
        const St = Yt.current[tt],
          Nt = Fk(St),
          gt = rt === ("Forward" === tt) ? dt : 0;
        pk(St, gt);
        const xt = St.animate([{
          transform: `rotateY(${-Nt}deg)`
        }, {
          transform: `rotateY(${-gt}deg)`
        }], {
          duration: (0, yk.d)() ? 0 : bk(Nt, gt, St.offsetWidth, dt, gt > Nt ? -Bt : Bt),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Lt.current = {
          direction: tt,
          animation: xt,
          next: rt ? kt + ("Forward" === tt ? Dt : -Dt) : null
        }, xt.onfinish = () => {
          var tt;
          (null === (tt = Lt.current) || void 0 === tt ? void 0 : tt.animation) === xt && Mt()
        }
      }), [Dt, dt, Mt]), Wt = (0, Nt.useCallback)((rt => {
        if (null !== gt.current) return;
        const Bt = Mt();
        ("Forward" === rt ? Bt + Dt < tt : Bt > 0) && it(rt, !0, 0, Bt)
      }), [Mt, it, Dt, tt]);
      (0, Nt.useEffect)((() => () => {
        var tt;
        null === (tt = Lt.current) || void 0 === tt || tt.animation.cancel()
      }), []), (0, Nt.useEffect)((() => {
        const tt = tt => {
          var rt;
          tt.pointerId !== (null === (rt = gt.current) || void 0 === rt ? void 0 : rt.pointerId) || gt.current.following || (gt.current = null)
        };
        return window.addEventListener("pointerup", tt), () => {
          window.removeEventListener("pointerup", tt)
        }
      }), []);
      const ft = (tt, rt, Bt) => {
          const kt = function(tt, rt, Bt, kt) {
            return (tt < 0 ? Bt : kt) ? cB.c.clampAbs(tt, rt) : Math.sign(tt) * rt * (1 - 1 / (.55 * Math.abs(tt) / rt + 1))
          }(tt.base + Bt, Dt * tt.width, Ut, nt);
          return "Forward" === rt ? Math.min(kt, 0) : Math.max(kt, 0)
        },
        Kt = (tt, rt) => {
          const Bt = gt.current;
          if (gt.current = null, null === Bt.direction) return;
          Bt.speed.add(tt, rt);
          const kt = Bt.speed.get(),
            St = ft(Bt, Bt.direction, tt - Bt.x);
          it(Bt.direction, null !== function(tt, rt, Bt, kt, St) {
            if (Math.abs(rt) >= .3 ? Math.sign(rt) !== Math.sign(tt) : Math.abs(tt) < .5 * Bt) return null;
            const Nt = tt < 0 ? "Forward" : "Back";
            return ("Forward" === Nt ? kt : St) ? Nt : null
          }(St, kt, Dt * Bt.width, Ut, nt), kt, xt)
        },
        Zt = {
          onPointerDown: tt => {
            var rt;
            if (!tt.isPrimary || 0 !== tt.button || null !== Lt.current && null !== tt.target.closest("button")) return;
            const Bt = new mk;
            Bt.add(tt.clientX, tt.timeStamp);
            const kt = Yt.current.Forward.offsetWidth,
              St = Lt.current;
            Lt.current = null;
            let Nt = 0;
            if (null !== St) {
              const rt = Yt.current[St.direction],
                Bt = Fk(rt);
              St.animation.cancel(), pk(rt, Bt), Nt = function(tt, rt, Bt, kt) {
                return (tt < 0 ? Bt : kt) ? tt : Math.sign(tt) * rt * (1 / (1 - Math.min(Math.abs(tt) / rt, .99)) - 1) / .55
              }(function(tt, rt, Bt, kt) {
                return Bt * (Pk(rt) - Pk("Forward" === tt ? 0 : kt))
              }(St.direction, Bt, kt, dt), Dt * kt, Ut, nt), tt.currentTarget.setPointerCapture(tt.pointerId)
            }
            gt.current = {
              pointerId: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              base: Nt,
              width: kt,
              following: null !== St,
              direction: null !== (rt = null === St || void 0 === St ? void 0 : St.direction) && void 0 !== rt ? rt : null,
              speed: Bt
            }
          },
          onPointerMove: tt => {
            const rt = gt.current;
            if (null === rt || tt.pointerId !== rt.pointerId) return;
            if (0 === tt.buttons) return void Kt(tt.clientX, tt.timeStamp);
            const Bt = tt.clientX - rt.x;
            !rt.following && function(tt, rt) {
              return Math.abs(tt) > 8 && Math.abs(tt) > Math.abs(rt)
            }(Bt, tt.clientY - rt.y) && (rt.following = !0, rt.direction = Bt < 0 ? "Forward" : "Back", tt.currentTarget.setPointerCapture(tt.pointerId)), null !== rt.direction && (rt.speed.add(tt.clientX, tt.timeStamp), pk(Yt.current[rt.direction], function(tt, rt, Bt, kt) {
              const St = Bt * Pk("Forward" === tt ? 0 : kt) + rt;
              return cB.c.clamp(ck(St / Bt), 0, kt)
            }(rt.direction, ft(rt, rt.direction, Bt), rt.width, dt)))
          },
          onPointerUp: tt => {
            var rt;
            tt.pointerId === (null === (rt = gt.current) || void 0 === rt ? void 0 : rt.pointerId) && Kt(tt.clientX, tt.timeStamp)
          },
          onPointerCancel: tt => {
            const rt = gt.current;
            tt.pointerId === (null === rt || void 0 === rt ? void 0 : rt.pointerId) && (gt.current = null, null !== rt.direction && it(rt.direction, !1, 0, xt))
          }
        };
      return {
        first: xt,
        step: Dt,
        canGoBack: nt,
        canGoForward: Ut,
        turnPage: Wt,
        leaves: Yt,
        pagesHandlers: Zt
      }
    }

    function sk(tt, rt) {
      return tt > rt && tt >= 600
    }

    function Ck(tt) {
      let {
        journal: rt,
        hud: Bt,
        guide: kt
      } = tt;
      const {
        t: St
      } = (0, dt.B)(), Lt = (0, Yt.g)(pt, rt.getPages()), Dt = (0, Yt.g)(Mr, Bt.getGuide()), xt = Lt.find((tt => tt.active)), Ut = (Mt = Dt, it = void 0 === xt ? null : xt.id, "active" === Mt[0] && null === it);
      var Mt, it;
      const Wt = (0, ik.n)(sk),
        {
          first: ft,
          step: Kt,
          canGoBack: Qt,
          canGoForward: wt,
          turnPage: ht,
          leaves: Ot,
          pagesHandlers: jt
        } = ak(Lt.length, Wt, (() => function(tt) {
          const rt = tt.findIndex((tt => tt.active));
          return -1 !== rt ? rt : Math.max(0, tt.findIndex((tt => "open" === tt.state)))
        }(Lt)));
      (0, Nt.useEffect)((() => {
        rt.onOpened()
      }), [rt]), (0, Zt.b)((tt => !Ut && ("ArrowLeft" === tt.code || "ArrowRight" === tt.code) && !(0, Xt.isTypingInInput)()), (tt => {
        tt.stopPropagation(), ht("ArrowLeft" === tt.code ? "Back" : "Forward")
      }));
      const Pt = void 0 !== xt,
        ct = (tt, Bt, kt) => (0, Ct.jsx)(Ok, {
          className: tt,
          page: Bt >= 0 && Bt < Lt.length ? Lt[Bt] : void 0,
          hidden: kt,
          building: Pt,
          journal: rt
        });
      return (0, Ct.jsx)(Mk.d, {
        close: gt.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Ct.jsxs)("section", {
          className: nt()("PlotsJournal", {
            Spread: Wt
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": St("plotsGame:journalTitle"),
          children: [(0, Ct.jsx)(Uk.k, {
            className: "PlotsJournalClose",
            onClick: gt.r
          }), "active" === Dt[0] && (0, Ct.jsx)(Qr, {
            className: "PlotsJournalGuideSkip",
            onSkip: kt.skip
          }), Ut && (0, Ct.jsx)(Zk, {
            onBuild: rt.build
          }), !Ut && (0, Ct.jsx)(Xk, {
            direction: "Back",
            disabled: !Qt,
            onTurn: ht
          }), (0, Ct.jsx)("div", {
            hidden: Ut,
            className: "PlotsJournalBookPages",
            ...jt,
            children: (0, Ct.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Wt && ct("Left", ft - 2, !0), ct("Right", ft + 2 * Kt - 1, !0), (0, Ct.jsxs)("div", {
                ref: tt => {
                  Ot.current.Back = tt
                },
                className: "PlotsJournalLeaf Back",
                children: [ct("Recto", ft - 1, !0), Wt && ct("Verso", ft, !1)]
              }), (0, Ct.jsxs)("div", {
                ref: tt => {
                  Ot.current.Forward = tt
                },
                className: "PlotsJournalLeaf Forward",
                children: [ct("Recto", ft + Kt - 1, !1), Wt && ct("Verso", ft + Kt, !0)]
              })]
            })
          }), !Ut && (0, Ct.jsx)(Xk, {
            direction: "Forward",
            disabled: !wt,
            onTurn: ht
          })]
        })
      })
    }

    function Vk(tt, rt, Bt, kt, St) {
      const Nt = Math.hypot(...rt.dir);
      if (!Number.isFinite(Nt) || 0 === Nt) return -1;
      const {
        from: gt,
        reach: Lt,
        solid: Yt
      } = rt, Dt = [rt.dir[0] / Nt, rt.dir[1] / Nt, rt.dir[2] / Nt], dt = null === Yt ? Lt : Math.min(Lt, function(tt, rt, Bt) {
        const kt = Tk(tt, rt, Bt);
        if (kt !== 1 / 0) return kt;
        return (Bt[0] + .5 - tt[0]) * rt[0] + (Bt[1] + .5 - tt[1]) * rt[1] + (Bt[2] + .5 - tt[2]) * rt[2]
      }(gt, Dt, Yt) + .75);
      let xt = -1,
        nt = 1 / 0,
        Ut = 1 / 0;
      for (let Mt = 0; Mt < tt.length; Mt += 4) {
        const rt = [tt[Mt], tt[Mt + 1], tt[Mt + 2]],
          Nt = St(Mt) ? Lt : dt;
        let Yt = -1,
          it = Tk(gt, Dt, rt);
        if (it > Nt) {
          const tt = [rt[0] + .5 - gt[0], rt[1] + .5 - gt[1], rt[2] + .5 - gt[2]];
          if (it = tt[0] * Dt[0] + tt[1] * Dt[1] + tt[2] * Dt[2], it <= 0 || it > Nt) continue;
          if (Yt = Math.hypot(tt[0] - it * Dt[0], tt[1] - it * Dt[1], tt[2] - it * Dt[2]), Yt > .7 || !kt(Mt)) continue
        }(Yt < nt || Yt === nt && it < Ut) && Bt(Mt) && (xt = Mt, nt = Yt, Ut = it)
      }
      return xt
    }

    function Tk(tt, rt, Bt) {
      let kt = 0,
        St = 1 / 0;
      for (let Nt = 0; Nt < 3; Nt++) {
        const gt = Bt[Nt] - tt[Nt];
        if (0 === rt[Nt]) {
          if (gt > 0 || gt + 1 < 0) return 1 / 0;
          continue
        }
        const Lt = gt / rt[Nt],
          Yt = (gt + 1) / rt[Nt];
        kt = Math.max(kt, Math.min(Lt, Yt)), St = Math.min(St, Math.max(Lt, Yt))
      }
      return kt <= St ? kt : 1 / 0
    }
    var uk = Bt(42665),
      Jk = Bt(65153),
      Ak = Bt(65157);
    const qk = [1, 1, 1];
    class zk {
      constructor(tt) {
        this.api = tt, this.meshes = null, this.shown = null
      }
      show(tt) {
        if (!(0, uk.c)(tt, this.shown))
          if (this.shown = null === tt ? null : [tt[0], tt[1], tt[2]], null !== this.meshes)
            for (const rt of this.meshes) this.api.setGameMesh(rt, null === tt ? {
              visible: !1
            } : {
              anchor: tt,
              visible: !0
            });
          else if (null !== tt) {
          const rt = [Jk.f, Jk.f, Jk.f, 0, 0, 0];
          this.meshes = [this.build([rt], Jk.h, tt), this.build((0, Jk.e)(), Jk.k, tt)]
        }
      }
      dispose() {
        for (const rt of null !== (tt = this.meshes) && void 0 !== tt ? tt : []) {
          var tt;
          this.api.disposeGameMesh(rt)
        }
        this.meshes = null, this.shown = null
      }
      build(tt, rt, Bt) {
        return (0, Ak.q)(this.api, tt, {
          rgb: qk,
          alpha: rt,
          onTop: !0
        }, Bt)
      }
    }

    function lk(tt, rt) {
      const Bt = qB.h.NM / 2;
      return tt[0] < rt[0] + Bt && tt[0] + 1 > rt[0] - Bt && tt[1] < rt[1] + qB.h.gM && tt[1] + 1 > rt[1] && tt[2] < rt[2] + Bt && tt[2] + 1 > rt[2] - Bt
    }

    function ek(tt, rt) {
      return tt.getClientOption(rt, "blockReach") + 1
    }
    class Hk {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.foreseen = Bt, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(tt) {
        this.cells = tt
      }
      playerMoved() {
        return vk(this.api.getPositionView(this.localPlayerId)).some(((tt, rt) => tt !== this.playerCells[rt]))
      }
      iM(tt) {
        const rt = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...vk(rt)), this.next = this.pickFrom(null === tt ? [rt[0], rt[1] + 1, rt[2]] : (0, uk.b)(tt), (() => !1)), this.next
      }
      pickFrom(tt, rt) {
        const Bt = this.api.getPositionView(this.localPlayerId),
          kt = [Bt[0], Bt[1] + qB.h.gM * qB.h.playerEyeToHeightRatio, Bt[2]],
          St = ek(this.api, this.localPlayerId),
          {
            cells: Nt
          } = this,
          gt = tt => [Nt[tt], Nt[tt + 1], Nt[tt + 2]],
          Lt = function(tt, rt, Bt, kt, St, Nt) {
            let gt = -1,
              Lt = -1,
              Yt = 1 / 0;
            for (let Dt = 0; Dt < tt.length; Dt += rt) {
              const rt = (Nt(Dt) ? 2 : 0) + (kt(Dt) ? 1 : 0);
              if (rt < Lt || St(Dt)) continue;
              const dt = (tt[Dt] + .5 - Bt[0]) ** 2 + (tt[Dt + 1] + .5 - Bt[1]) ** 2 + (tt[Dt + 2] + .5 - Bt[2]) ** 2;
              (rt > Lt || dt < Yt) && (gt = Dt, Lt = rt, Yt = dt)
            }
            return gt
          }(Nt, 4, tt, (tt => 1 === Nt[tt + 3]), (tt => {
            const kt = gt(tt);
            return lk(kt, Bt) || this.foreseen.has(kt.join()) || rt(kt)
          }), (tt => function(tt, rt, Bt) {
            return (rt[0] + .5 - tt[0]) ** 2 + (rt[1] + .5 - tt[1]) ** 2 + (rt[2] + .5 - tt[2]) ** 2 <= Bt ** 2
          }(kt, gt(tt), St)));
        return -1 === Lt ? null : gt(Lt)
      }
    }

    function vk(tt) {
      let [rt, Bt, kt] = tt;
      const St = qB.h.NM / 2;
      return [Math.floor(rt), Math.floor(Bt), Math.floor(kt), Math.floor(rt - St), Math.floor(rt + St), Math.floor(Bt + qB.h.gM), Math.floor(kt - St), Math.floor(kt + St)]
    }
    class Ik {
      constructor(tt, rt, Bt) {
        this.api = tt, this.localPlayerId = rt, this.pickNext = Bt, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(tt) {
        const [rt, , Bt] = tt.cameraDirection, kt = Math.hypot(rt, Bt);
        kt > .001 && (this.heading = [rt / kt, Bt / kt])
      }
      tapped(tt, rt, Bt) {
        const kt = ek(this.api, this.localPlayerId),
          {
            origin: St,
            direction: Nt
          } = this.api.getActionRay(),
          gt = [...St],
          Lt = [
            [gt, [gt[0] + Nt[0] * kt, gt[1] + Nt[1] * kt, gt[2] + Nt[2] * kt]]
          ];
        null !== tt && Lt.push([gt, (0, uk.b)(tt)]), this.tap = {
          lines: Lt,
          next: rt,
          ms: Bt
        }
      }
      filled(tt, rt) {
        this.tap = null, this.turnFrom(tt, rt), this.retry(rt)
      }
      arrived(tt, rt) {
        const {
          tap: Bt
        } = this;
        if (null === Bt || rt - Bt.ms > 1500) return null;
        const kt = (0, uk.b)(tt);
        return (0, uk.c)(Bt.next, tt) || Bt.lines.some((tt => {
          let [rt, Bt] = tt;
          return function(tt, rt, Bt) {
            const kt = [Bt[0] - rt[0], Bt[1] - rt[1], Bt[2] - rt[2]],
              St = [tt[0] - rt[0], tt[1] - rt[1], tt[2] - rt[2]],
              Nt = kt[0] ** 2 + kt[1] ** 2 + kt[2] ** 2,
              gt = 0 === Nt ? 0 : Math.min(1, Math.max(0, (St[0] * kt[0] + St[1] * kt[1] + St[2] * kt[2]) / Nt));
            return Math.hypot(St[0] - kt[0] * gt, St[1] - kt[1] * gt, St[2] - kt[2] * gt)
          }(kt, rt, Bt) <= .9
        })) ? (this.tap = null, this.turnFrom(tt, rt), Bt.ms) : null
      }
      turnFrom(tt, rt) {
        this.pending = {
          from: tt,
          ms: rt,
          turnMs: Math.max(50, Math.min(250, rt - this.lastFillMs))
        }, this.lastFillMs = rt
      }
      retry(tt) {
        const {
          pending: rt
        } = this;
        if (null === rt) return;
        if (tt - rt.ms > 1500) return void(this.pending = null);
        const Bt = this.pickNext((0, uk.b)(rt.from), (tt => (0, uk.c)(tt, rt.from)));
        if (null === Bt) return;
        this.pending = null;
        const {
          turning: kt
        } = this;
        if (null !== kt && tt < kt.endMs && (0, uk.c)(kt.to, Bt)) return;
        const St = this.api.getActionRay().origin,
          Nt = [Bt[0] + .5 - St[0], Bt[1] + .5 - St[1], Bt[2] + .5 - St[2]],
          gt = Math.hypot(Nt[0], Nt[2]);
        if (gt < .3) {
          const tt = Math.max(gt, .001);
          Nt[0] = this.heading[0] * tt, Nt[2] = this.heading[1] * tt
        }
        this.api.turnCamera(Nt, rt.turnMs), this.turning = {
          to: Bt,
          endMs: tt + rt.turnMs
        }
      }
    }
    class Gk {
      constructor(tt, rt, Bt, kt) {
        this.api = tt, this.localPlayerId = rt, this.juice = Bt, this.tracker = kt, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new zB(tt), this.meshes = new lB.m(tt), this.outline = new zk(tt), this.nextCell = new Hk(tt, rt, this.foreseen), this.turn = new Ik(tt, rt, ((tt, rt) => this.nextCell.pickFrom(tt, rt)))
      }
      rn(tt) {
        const rt = "active" === tt[0] ? `${tt[1]}|${tt[3]}|${tt[4]}|${tt[5]}|${tt[6]}` : "";
        if ("active" !== tt[0]) "built" === tt[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Bt, kt, St, Nt] = tt;
          rt !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Bt) : Bt === this.layerY ? this.burstUnlisted(kt) : Bt > this.layerY && this.finishLayer(Bt), this.layerY = Bt, this.layerCells.has(Bt) || this.layerCells.set(Bt, kt.filter(Rk)), this.ghostCells = kt, this.palette = St, this.occupiedCells = Nt
        }
        rt !== this.blueprint && (this.tracker.show("active" === tt[0] && tt[2] ? {
          id: tt[1],
          y: tt[4]
        } : null), this.blueprint = rt, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((tt => this.api.blockNameToBlockId(tt))), this.chunkWatch.watch([...this.ghostCells.filter(Rk), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(tt) {
        this.burstUnlisted([]), tt > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = tt)
      }
      kn() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const tt = performance.now();
        let rt = !1;
        for (const [kt, St] of this.foreseen) {
          var Bt;
          if (tt - St > 1e3) this.foreseen.delete(kt), rt = !0, (null === (Bt = this.lastFilled) || void 0 === Bt ? void 0 : Bt.join()) === kt && (this.lastFilled = this.lastSeenFilled)
        }(rt || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(tt) {
        const rt = new Set;
        for (let St = 0; St < tt.length; St += 4) rt.add(`${tt[St]},${tt[St+1]},${tt[St+2]}`);
        const Bt = [],
          {
            ghostCells: kt
          } = this;
        for (let St = 0; St < kt.length; St += 4) {
          const tt = `${kt[St]},${kt[St+1]},${kt[St+2]}`;
          !rt.has(tt) && this.open.delete(tt) && Bt.push(this.filledCell(St))
        }
        this.burst(Bt)
      }
      refresh() {
        const {
          ghostCells: tt,
          palette: rt,
          occupiedCells: Bt
        } = this, kt = new lB.l, St = new Set, Nt = [], gt = [];
        let Lt = 0;
        for (let Yt = 0; Yt < tt.length; Yt += 4) {
          const [Bt, Dt, dt, xt] = [tt[Yt], tt[Yt + 1], tt[Yt + 2], tt[Yt + 3]], nt = this.api.getBlockId(Bt, Dt, dt), Ut = `${Bt},${Dt},${dt}`, Mt = VB(this.blockIds[xt], nt);
          !Mt && TB(nt) ? kt.add(Bt, Dt, dt, JB(rt[xt]), lB.j, (0, AB.e)(rt[xt])) : Mt ? this.open.has(Ut) && Nt.push(this.filledCell(Yt)) : kt.add(Bt, Dt, dt, lB.f, lB.d), Mt || Lt++, !Mt && this.api.isBlockInLoadedChunk(Bt, Dt, dt) && (St.add(Ut), gt.push(Bt, Dt, dt, TB(nt) ? 0 : 1))
        }
        this.open = St, this.nextCell.setCells(gt), this.tracker.update(this.layerY, this.topLayerY, Lt);
        for (let Yt = 0; Yt < Bt.length; Yt += 3) {
          const [tt, rt, St] = [Bt[Yt], Bt[Yt + 1], Bt[Yt + 2]];
          TB(this.api.getBlockId(tt, rt, St)) || kt.add(tt, rt, St, lB.f, lB.d)
        }
        this.meshes.show(kt.toArray()), this.burst(Nt), this.showNext(), this.turn.retry(performance.now())
      }
      burst(tt) {
        const rt = performance.now(),
          Bt = [];
        for (const [St, Nt, gt] of tt) {
          const tt = [St, Nt, gt];
          this.lastSeenFilled = tt, this.foreseen.delete(tt.join()) || Bt.push(tt)
        }
        const kt = this.isHolding(rt);
        for (const St of Bt) {
          if (this.lastFilled = St, kt && this.pressFilled) {
            this.turn.filled(St, rt);
            continue
          }
          const tt = this.turn.arrived(St, rt);
          if (null !== tt) {
            this.pressFilled = kt;
            for (const [rt, Bt] of this.foreseen) Bt <= tt && this.foreseen.delete(rt)
          }
        }
        this.juice.filled(tt)
      }
      showNext() {
        var tt;
        this.outline.show(null !== (tt = this.aimed) && void 0 !== tt ? tt : this.nextCell.iM(this.lastFilled))
      }
      afterRender(tt) {
        var rt;
        this.turn.look(tt);
        const Bt = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Bt ? null : Bt.position), this.outline.show(null !== (rt = this.aimed) && void 0 !== rt ? rt : this.nextCell.get())
      }
      isHolding(tt) {
        return null !== this.altMs && tt - this.altMs <= 500
      }
      attemptAltAction(tt) {
        const rt = performance.now();
        if (this.isHolding(rt) || (this.pressFilled = !1), this.altMs = rt, this.pressFilled) return "preventPlacement";
        const Bt = this.findAimed(tt);
        if (null !== Bt) return this.foreseen.set(Bt.join(), rt), this.lastFilled = Bt, this.aimed = null, this.showNext(), this.turn.filled(Bt, rt), this.pressFilled = !0, "preventPlacement";
        {
          const Bt = this.nextCell.get();
          null !== Bt && this.turn.tapped(tt, Bt, rt)
        }
      }
      holdPressOnEntity() {
        const tt = performance.now();
        this.pressFilled && this.isHolding(tt) && (this.altMs = tt)
      }
      findAimed(tt) {
        return function(tt, rt, Bt, kt, St, Nt, gt) {
          const Lt = tt.gJ(rt),
            Yt = null === Lt || null === tt.blockNameToBlockId(Lt.name, !0) ? null : Lt.name,
            Dt = tt.getPositionView(rt),
            {
              origin: dt,
              direction: xt
            } = tt.getActionRay(),
            nt = Vk(kt, {
              from: dt,
              dir: xt,
              reach: ek(tt, rt),
              solid: Bt
            }, (rt => {
              const Bt = [kt[rt], kt[rt + 1], kt[rt + 2]];
              return !VB(St[kt[rt + 3]], tt.getBlockId(...Bt)) && !gt.has(Bt.join()) && tt.isBlockInLoadedChunk(...Bt) && !lk(Bt, Dt)
            }), (tt => null === Yt || Yt === uB(St[kt[tt + 3]])), (tt => null !== Nt && kt[tt] === Nt[0] && kt[tt + 1] === Nt[1] && kt[tt + 2] === Nt[2]));
          return -1 === nt ? null : [kt[nt], kt[nt + 1], kt[nt + 2]]
        }(this.api, this.localPlayerId, tt, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(tt) {
        const {
          ghostCells: rt
        } = this, [Bt, kt, St] = JB(this.palette[rt[tt + 3]]);
        return [rt[tt], rt[tt + 1], rt[tt + 2], Bt, kt, St]
      }
    }

    function Rk(tt, rt) {
      return rt % 4 !== 3
    }
    class Ek {
      constructor(tt) {
        this.api = tt, this.sent = !1
      }
      kn() {
        this.sent || Lt.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var tS = Bt(3846),
      rS = Bt(65131);

    function BS(tt, rt, Bt) {
      const kt = [255 * tt, 255 * rt, 255 * Bt],
        [St, Nt, gt] = kt.map((tt => tt + .4 * (255 - tt)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / rS.e,
        maxLifeTime: .55 / rS.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * rS.e * rS.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...kt, 1],
          maxColor: [St, Nt, gt, 1]
        }, {
          timeFraction: 1,
          minColor: [...kt, 0],
          maxColor: [St, Nt, gt, 0]
        }],
        blendMode: tS.b.Standard
      }
    }
    const kS = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / rS.e,
      maxLifeTime: .9 / rS.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * rS.e * rS.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: tS.b.OneOne
    };
    class SS {
      constructor(tt, rt) {
        this.api = tt, this.localPlayerId = rt, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(tt) {
        if (this.api.particlesEnabled())
          for (const [rt, Bt, kt, St, Nt, gt] of tt.slice(0, 3)) {
            const tt = `${St},${Nt},${gt}`;
            let Lt = this.chips.get(tt);
            void 0 === Lt && (Lt = this.api.createParticles(BS(St, Nt, gt), {
              pos: [rt + .5, Bt + .5, kt + .5]
            }), this.chips.set(tt, Lt));
            for (let rt = 0; rt < 8; rt++) this.setPoint(rt, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Lt.emitPoints([rt + .5, Bt + .5, kt + .5], this.points, 8)
          }
      }
      layerDone(tt) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const rt = tt.length / 3;
        if (0 === rt || !this.api.particlesEnabled()) return;
        const Bt = Math.min(rt, 48),
          [kt, St, Nt] = [tt[0] + .5, tt[1] + 1, tt[2] + .5];
        let gt = 0;
        for (let Lt = 0; Lt < Bt; Lt++) {
          const Yt = 3 * Math.floor(Lt * rt / Bt);
          for (let rt = 0; rt < 2; rt++) this.setPoint(gt++, tt[Yt] + Math.random() - kt, tt[Yt + 1] + 1 - St, tt[Yt + 2] + Math.random() - Nt, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(kS, {
          pos: [kt, St, Nt]
        }), this.sparkles.emitPoints([kt, St, Nt], this.points, gt)
      }
      dispose() {
        var tt;
        for (const rt of this.chips.values()) rt.stop();
        this.chips.clear(), null === (tt = this.sparkles) || void 0 === tt || tt.stop(), this.sparkles = null
      }
      setPoint(tt, rt, Bt, kt, St) {
        const Nt = 4 * tt;
        this.points[Nt] = rt, this.points[Nt + 1] = Bt, this.points[Nt + 2] = kt, this.points[Nt + 3] = St
      }
    }
    const NS = "SpecialAction1",
      gS = "KeyY",
      LS = "KeyX";

    function YS(tt) {
      let {
        placement: rt
      } = tt;
      const Bt = (0, Yt.g)(IB, rt.getView()),
        {
          t: kt
        } = (0, dt.B)(),
        {
          isTouchScreen: St
        } = (0, Lt.j)(["isTouchScreen"]),
        gt = (0, Nt.useContext)(wt),
        xt = null !== Bt,
        Mt = xt && !Bt.blocked && !Bt.waiting;
      if ((0, Zt.b)((tt => xt && !tt.repeat && !(0, Xt.isTypingInInput)() && !(0, Ut.s)() && !St), (tt => {
          const Bt = function(tt, rt, Bt) {
            if (tt === LS) return rt.stop;
            if (tt === gS) return Bt ? rt.build : dS;
            return Dt.t[NS].includes(tt) ? rt.rotate : null
          }(tt.code, rt, Mt);
          null !== Bt && (tt.stopPropagation(), Bt())
        })), !xt) return null;
      let Wt = St ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Bt.blocked ? Wt = "plotsGame:placementOffPlot" : Bt.toClear > 0 ? Wt = "plotsGame:placementClear" : "placeSpot" !== gt.hint && "placeBuild" !== gt.hint || (Wt = null), (0, Ct.jsx)(it.i, {
        placement: "bottom",
        children: (0, Ct.jsxs)("div", {
          ref: gt.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ct.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: kt(ct(Bt.id).displayName.translationKey)
          }), null !== Wt && (0, Ct.jsx)("div", {
            className: nt()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Bt.refusals > 0
            }),
            children: kt(Wt)
          }, Bt.refusals), (0, Ct.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ct.jsxs)(Uk.g, {
              onClick: rt.rotate,
              children: [(0, Ct.jsx)(DS, {
                noaAction: NS
              }), kt("plotsGame:placementRotate")]
            }), (0, Ct.jsxs)(Uk.R, {
              onClick: rt.stop,
              children: [(0, Ct.jsx)(DS, {
                keyCode: LS
              }), kt("general:cancel")]
            }), (0, Ct.jsx)("span", {
              ref: gt.buildRef,
              className: nt()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === gt.hint && Mt && St
              }),
              children: (0, Ct.jsxs)(Uk.l, {
                disabled: !Mt,
                onClick: rt.build,
                children: [(0, Ct.jsx)(DS, {
                  keyCode: gS
                }), kt("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function DS(tt) {
      return (0, Ct.jsx)(Kt.c, {
        className: "PlotsPlacementKey",
        ...tt
      })
    }

    function dS() {}
    var xS = Bt(4343),
      nS = Bt(6755),
      US = Bt(2625),
      MS = Bt(1518);
    const iS = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function WS(tt) {
      let {
        hud: rt
      } = tt;
      const Bt = (0, Yt.g)(Ur, rt.getPlot()),
        [kt, St] = (0, Nt.useState)(null),
        gt = (0, nS.K)(kt);
      if ("none" === Bt[0]) return null;
      const [, Lt, Dt, dt, xt, Ut] = Bt;
      return (0, Ct.jsx)("div", {
        className: nt()("PlotsPlotBannerContainer", {
          Below: gt
        }),
        children: (0, Ct.jsx)(fS, {
          plotX: Lt,
          plotZ: Dt,
          ownerName: dt,
          ownerId: xt,
          relation: Ut,
          plaqueRef: St
        }, `${Lt},${Dt}`)
      })
    }

    function fS(tt) {
      var rt, Bt;
      let {
        plotX: kt,
        plotZ: St,
        ownerName: Nt,
        ownerId: gt,
        relation: Lt,
        plaqueRef: Yt
      } = tt;
      const {
        t: Dt
      } = (0, dt.B)(), xt = (0, US.h)("hiddenPlayerNames"), Ut = (0, US.h)("players"), Mt = null === gt ? null : null !== (rt = null === (Bt = Ut.byId[gt]) || void 0 === Bt ? void 0 : Bt.cosmetics) && void 0 !== rt ? rt : null, it = Dt("plotsGame:plotBannerCoords", {
        x: kt,
        z: St
      }), ft = "own" === Lt || null !== Nt;
      return (0, Ct.jsxs)("div", {
        ref: Yt,
        className: nt()("PlotsPlotBanner", {
          Own: "own" === Lt,
          Shared: "shared" === Lt
        }),
        role: "status",
        children: [(0, Ct.jsxs)("span", {
          className: nt()("PlotsPlotBannerSeal", {
            Face: null !== Mt
          }),
          children: [null !== Mt && (0, Ct.jsx)(xS.c, {
            cosmetics: Mt
          }), null === Mt && (0, Ct.jsx)(Wt.b, {
            name: iS[Lt]
          })]
        }), (0, Ct.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ct.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Lt && Dt("plotsGame:plotBannerYours"), "own" !== Lt && null !== Nt && Dt("plotsGame:plotBannerOwner", {
              name: (0, MS.e)(Nt, xt)
            }), !ft && it]
          }), ft && (0, Ct.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [it, "shared" === Lt && (0, Ct.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Dt("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const KS = function(tt, rt, Bt, kt) {
      let {
        localPlayerId: St
      } = kt;
      const Lt = new Wr;
      let Yt = null,
        Dt = null,
        dt = null,
        xt = null,
        nt = null,
        Ut = null;
      const Mt = [];
      return {
        onCreate: tt => {
          Yt = new SS(tt, St);
          const rt = new nr;
          Dt = new Gk(tt, St, Yt, rt), dt = new RB(tt, St), xt = new st(tt, dt), nt = new nk(tt, St, Dt.nextCell), Ut = new Ek(tt), Mt.push((0, gt.R)((0, Nt.createElement)(Dk, {
            hud: Lt,
            guide: nt,
            tracker: rt,
            placement: dt
          }, (0, Nt.createElement)(WS, {
            hud: Lt
          }), (0, Nt.createElement)(Tt, {
            journal: xt
          }), (0, Nt.createElement)(Sk, {
            placement: dt
          }), (0, Nt.createElement)(YS, {
            placement: dt
          })), {
            content: (0, Nt.createElement)(Ck, {
              journal: xt,
              hud: Lt,
              guide: nt
            })
          }))
        },
        kn: () => {
          Ut.kn(), Dt.kn(), dt.kn(), xt.kn()
        },
        onPlayerAttemptAltAction: (tt, rt, Bt, kt, St, Nt) => {
          if (null !== Nt) return void Dt.holdPressOnEntity();
          const gt = void 0 === rt ? null : [rt, Bt, kt];
          return Dt.attemptAltAction(gt)
        },
        onPlayerClickUp: () => {
          Dt.endPress()
        },
        onAfterRender: (tt, rt) => {
          dt.afterRender(rt), Dt.afterRender(rt), nt.afterRender(rt)
        },
        onClose: () => {
          for (const tt of Mt) tt();
          Yt.dispose(), Dt.dispose(), dt.dispose(), Yt = null, Dt = null, dt = null, xt = null, nt = null, Ut = null
        },
        onReceivedMessageFromServer: (tt, rt) => {
          if ("plotsPlot" === tt) Lt.receivePlot(rt);
          else if ("plotsBlueprint" === tt) {
            const tt = rt;
            Dt.rn(tt), dt.rn(tt)
          } else "plotsJournal" === tt ? xt.rn(rt) : "plotsJournalOpen" === tt ? xt.openFromServer(rt) : "plotsPreviewEnd" === tt ? dt.endFromServer() : "plotsGuide" === tt ? Lt.receiveGuide(rt) : "plotsGuideDone" === tt && Lt.receiveGuideDone()
        }
      }
    }
  },
  65131: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      i: () => Lt,
      j: () => St
    });
    const kt = 1 / .6;

    function St(tt, rt, Bt) {
      return {
        at: tt,
        colours: [rt, Bt],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Nt = {
      kind: "smokePuff"
    };

    function gt(tt) {
      const [
        [rt, Bt, kt],
        [St, Nt, gt]
      ] = tt.colours, [Lt, Yt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha, Dt = {
        minColor: [rt, Bt, kt, Lt],
        maxColor: [St, Nt, gt, Yt]
      }, dt = [{
        timeFraction: 0,
        ...Dt
      }];
      return tt.hold && dt.push({
        timeFraction: tt.hold,
        ...Dt
      }), dt.push({
        timeFraction: 1,
        minColor: [rt, Bt, kt, 0],
        maxColor: [St, Nt, gt, 0]
      }), dt
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.style = tt, this.capacity = rt, this.half = Bt, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, rt, Bt) {
        var kt;
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bt === this.lastFrame) return !1;
        if (this.lastFrame = Bt, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Nt = null !== (kt = this.particles) && void 0 !== kt ? kt : this.make(tt, rt, Bt);
        return Nt && (Nt.moveTo(rt, this.half), Nt.emit(St)), !0
      }
      make(tt, rt, Bt) {
        if (Bt - this.failedFrame < this.retryFrames && Bt >= this.failedFrame) return null;
        const St = tt.createParticles(function(tt, rt) {
          var Bt, St;
          return {
            texture: null !== (Bt = tt.texture) && void 0 !== Bt ? Bt : tt.soft ? Nt : "square_particle",
            capacity: rt,
            minLifeTime: tt.life[0] / kt,
            maxLifeTime: tt.life[1] / kt,
            minEmitPower: tt.power[0] * kt,
            maxEmitPower: tt.power[1] * kt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * kt * kt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: tt.ramp ? (St = tt.ramp, St.map((tt => {
              let {
                at: rt,
                colours: [
                  [Bt, kt, St],
                  [Nt, gt, Lt]
                ],
                alpha: Yt
              } = tt;
              return {
                timeFraction: rt,
                minColor: [Bt, kt, St, Yt],
                maxColor: [Nt, gt, Lt, Yt]
              }
            }))) : gt(tt),
            blendMode: tt.blendMode,
            shrinkFrom: tt.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: rt,
          half: this.half
        });
        return St.isLive() ? (this.retryFrames = 0, this.particles = St, St) : (St.dispose(), this.failedFrame = Bt, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42902: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      f: () => Lt,
      h: () => Yt
    });
    const kt = new Map,
      St = [];

    function Nt() {
      for (const tt of St) tt()
    }

    function gt(tt) {
      var rt;
      return kt.set(tt, (null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : 0) + 1), Nt(), () => {
        const rt = kt.get(tt) - 1;
        0 === rt ? kt.delete(tt) : kt.set(tt, rt), Nt()
      }
    }

    function Lt() {
      return [...kt.keys()]
    }

    function Yt(tt) {
      St.push(tt)
    }
  },
  39123: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => st,
      F: () => ut,
      d: () => Yt,
      e: () => bt,
      f: () => Lt,
      g: () => pt,
      j: () => Pt,
      k: () => wt,
      m: () => Ft,
      q: () => yt,
      s: () => jt,
      t: () => Ct,
      u: () => Vt,
      y: () => Tt
    });
    var kt = Bt(31);
    const St = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Nt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Lt = Nt.filter((tt => "docsButton" !== tt)),
      Yt = gt.filter((tt => "aiHelperButton" !== tt)),
      Dt = "codeEditorTutorials",
      dt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nt = null,
      Ut = null;
    const Mt = new Set,
      it = new Set;
    let Wt = null;
    const ft = new Set,
      Kt = new Set;

    function Zt() {
      Kt.forEach((tt => {
        tt()
      }))
    }

    function Xt() {
      if (!nt) {
        const tt = kt.i.getItem(Dt);
        nt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return nt
    }

    function Qt(tt) {
      const rt = Xt();
      rt[tt] || (nt = {
        ...rt,
        [tt]: !0
      }, kt.i.setItem(Dt, nt))
    }

    function wt(tt) {
      return "docsOverview" === tt ? Nt : "aiHelperOverview" === tt ? gt : Ut ? St[Ut] : []
    }

    function ht(tt) {
      return ("worldCodeButton" !== tt || !Xt().worldCodeIntroShown) && !ft.has(tt)
    }

    function Ot(tt) {
      var rt;
      return (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt ? Wt.stepsDone : Mt
    }

    function jt(tt, rt) {
      if (! function(tt) {
          return Wt ? Wt.name === tt : "welcome" === tt
        }(tt) || !ht(rt) || Ot(tt).has(rt)) return !1;
      if (Wt) return !0;
      const Bt = dt[rt];
      return Bt ? !Xt()[Bt] || it.has(rt) : !Xt()[xt[tt]]
    }

    function Pt(tt) {
      var rt;
      return null !== (rt = wt(tt).find((rt => jt(tt, rt)))) && void 0 !== rt ? rt : null
    }

    function ct(tt) {
      var rt;
      Qt(xt[tt]), (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt && (Wt = null)
    }

    function bt(tt) {
      const rt = (Wt ? [Wt.name] : ["welcome", "docsOverview"]).find((rt => Pt(rt) === tt));
      if (!rt) return;
      Ot(rt).add(tt);
      const Bt = dt[tt];
      Bt && (Qt(Bt), Wt || it.add(tt)), null === Pt(rt) && ct(rt), Zt()
    }

    function mt(tt, rt) {
      const Bt = wt(tt),
        kt = Ot(tt);
      for (let St = Bt.indexOf(rt) - 1; St >= 0; St--)
        if (kt.has(Bt[St]) && ht(Bt[St])) return Bt[St];
      return null
    }

    function yt(tt, rt) {
      return null !== mt(tt, rt)
    }

    function Ft(tt, rt) {
      const Bt = mt(tt, rt);
      Bt && (Ot(tt).delete(Bt), Zt())
    }

    function pt(tt) {
      ct(tt), "welcome" === tt && wt("welcome").forEach((tt => {
        const rt = dt[tt];
        rt && Qt(rt)
      })), Zt()
    }

    function st(tt) {
      Wt = {
        name: tt,
        stepsDone: new Set
      }, Zt()
    }

    function Ct() {
      (Wt || 0 !== Mt.size || 0 !== it.size) && (Wt = null, Mt.clear(), it.clear(), Zt())
    }

    function Vt(tt, rt) {
      const Bt = rt ? tt : Ut === tt ? null : Ut;
      Bt !== Ut && (Ut = Bt, Zt())
    }

    function Tt(tt, rt) {
      ft.has(tt) === rt && (rt ? ft.delete(tt) : ft.add(tt), Zt())
    }

    function ut(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  65720: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      e: () => xt
    });
    var kt = Bt(9997),
      St = Bt(10019),
      Nt = Bt(10033);
    const gt = [0, 0, 0, 1, 1, 1],
      Lt = (0, St.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Yt = (0, St.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Dt = (0, St.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      dt = [0, 1, 2, 3].map((tt => (0, St.b)((0, St.m)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function xt(tt) {
      const {
        AJ: rt,
        model: Bt,
        blockModel: St,
        meta: xt
      } = kt.k[tt];
      return void 0 !== rt ? rt : "CentreCross" === Bt ? Lt : null !== St && void 0 !== St && St.startsWith("torch") ? xt.halfblockPlacement === Nt.c.side ? dt[xt.rot - 1] : xt.halfblockPlacement === Nt.c.top ? Dt : Yt : gt
    }
  },
  65147: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      i: () => Lt
    });
    var kt = Bt(9997),
      St = Bt(10039),
      Nt = Bt(10047);
    const gt = St.q.map((tt => {
      let {
        dx: rt,
        dz: Bt
      } = tt;
      return [rt, 0, Bt]
    }));

    function Lt(tt) {
      const rt = kt.k[tt];
      return !!rt && tt !== kt.b && !rt.model && !rt.Mn && !1 !== rt.solid && !rt.AJ
    }
    class Yt {
      constructor(tt) {
        this.model = tt, this.reshapeOffsets = [...gt, [0, -1, 0]]
      }
      handles(tt) {
        const rt = kt.k[tt];
        return (null === rt || void 0 === rt ? void 0 : rt.model) === this.model && void 0 !== rt.attachedTop
      }
      affects(tt) {
        return this.handles(tt) || Lt(tt) || (0, Nt.q)(kt.k[tt])
      }
      shape(tt, rt, Bt, gt, Yt) {
        let Dt = this.handles(tt(rt, Bt + 1, gt)) ? St.j : 0;
        return St.q.forEach(((Yt, dt) => {
          let {
            dx: xt,
            dz: nt
          } = Yt;
          const Ut = tt(rt + xt, Bt, gt + nt);
          (this.handles(Ut) || Lt(Ut) || function(tt, rt) {
            const Bt = kt.k[tt];
            return (0, Nt.q)(Bt) && (0, Nt.l)(Bt.meta.rot) === (0 !== St.q[rt].dx)
          }(Ut, dt)) && (Dt |= 1 << dt)
        })), (0, kt.o)((0, St.n)(kt.k[Yt].meta.rootName, Dt))
      }
    }
  },
  42665: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return null === tt || null === rt ? tt === rt : tt[0] === rt[0] && tt[1] === rt[1] && tt[2] === rt[2]
    }

    function St(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    Bt.d(rt, {
      b: () => St,
      c: () => kt
    })
  },
  42714: (tt, rt, Bt) => {
    function kt(tt) {
      return tt.includes("Leaf Bed")
    }

    function St(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !kt(tt)
    }

    function Nt(tt) {
      return tt.includes(" Strongbed")
    }

    function gt(tt) {
      return kt(tt) || St(tt) || Nt(tt)
    }
    Bt.d(rt, {
      c: () => gt,
      e: () => kt,
      i: () => Nt,
      m: () => St
    })
  },
  42705: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(42714),
      St = Bt(9997);
    let Nt = null;

    function gt() {
      if (null !== Nt) return Nt;
      const tt = [],
        rt = [],
        Bt = [],
        gt = [];
      for (const Nt of Object.keys(St.q))(0, kt.e)(Nt) ? tt.push(Nt) : (0, kt.m)(Nt) && rt.push(Nt), (0, kt.i)(Nt) && Bt.push(Nt), (Nt.includes(" Bed Head") || Nt.includes(" Strongbed Head")) && gt.push(Nt);
      return Nt = {
        leafBeds: tt,
        woolBeds: rt,
        strongBeds: Bt,
        beds: [...tt, ...rt, ...Bt],
        bedHeads: gt
      }, Nt
    }
    const Lt = {
      get leafBeds() {
        return gt().leafBeds
      },
      get woolBeds() {
        return gt().woolBeds
      },
      get strongBeds() {
        return gt().strongBeds
      },
      get beds() {
        return gt().beds
      },
      get bedHeads() {
        return gt().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65135: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Xt,
      b: () => Ut,
      e: () => xt,
      h: () => nt,
      i: () => Mt,
      j: () => Wt,
      k: () => it,
      n: () => ft,
      r: () => Kt,
      v: () => dt,
      w: () => Zt
    });
    var kt = Bt(9997),
      St = Bt(10088),
      Nt = Bt(10094),
      gt = Bt(10097);
    let Lt;

    function Yt(tt, rt, Bt) {
      return 64 * (tt - 1 + Number(tt === Nt.k && void 0 !== Bt && (0, Nt.V)(rt, Bt))) + rt
    }

    function Dt() {
      if (Lt) return Lt;
      let tt = 0;
      for (const St of Object.keys(kt.k)) tt = Math.max(tt, kt.k[St].id);
      const rt = {
          rootOf: new Uint16Array(tt + 1),
          maskOf: new Int8Array(tt + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(tt + 1),
          fixedOf: new Uint8Array(tt + 1),
          paneAxisOf: new Uint8Array(tt + 1),
          paneRootOf: new Uint16Array(tt + 1),
          paneArmsOf: new Uint8Array(tt + 1),
          paneSheetOf: new Uint8Array(tt + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(tt + 1)
        },
        Bt = (tt, Bt, St, gt, Lt, Dt, dt) => {
          const xt = (0, kt.o)(Lt);
          rt.paneAxisOf[xt] = St, rt.paneRootOf[xt] = tt, St === Nt.k && (rt.paneArmsOf[xt] = gt & Nt.c), rt.paneSheetOf[xt] = null !== dt && void 0 !== dt ? dt : 0, rt.lookOf[xt] = Bt, Dt && (rt.rootOf[xt] = tt, rt.maskOf[xt] = gt, rt.joinableOf[xt] = St === Nt.k ? 0 : (0, Nt.I)(St));
          let nt = rt.paneVariants.get(tt);
          nt || (nt = [], rt.paneVariants.set(tt, nt)), nt[Yt(St, gt, dt)] = xt
        },
        Dt = (tt, rt, kt, St, gt) => {
          const Lt = (0, Nt.J)(kt);
          for (const Yt of (0, Nt.W)(kt) ? [Lt, (0, Nt.$)(Lt)] : [(0, Nt.G)(kt)]) Bt(tt, rt, Nt.k, kt, (0, Nt.T)(St, Nt.k, kt, Yt), gt, Yt)
        };
      for (const gt of Object.keys(kt.k)) {
        const tt = kt.k[gt];
        if (Number.isNaN(Number(gt)) && "" === tt.meta.metaStr)
          if ((0, St.v)(gt, kt.k)) {
            const Lt = [];
            for (let Bt = 0; Bt <= St.d; Bt++) {
              const Nt = (0, kt.o)((0, St.u)(gt, Bt));
              Lt.push(Nt), rt.rootOf[Nt] = tt.id, rt.maskOf[Nt] = Bt, rt.joinableOf[Nt] = St.d, Nt !== tt.id && 0 !== Bt && (rt.lookOf[Nt] = tt.id)
            }
            rt.variants.set(tt.id, Lt);
            const Yt = (0, kt.o)((0, Nt.O)(gt), !0);
            if (null !== Yt) {
              for (const rt of [Nt.h, Nt.d])
                for (const kt of (0, Nt.L)(rt)) Bt(Yt, tt.id, rt, kt, (0, Nt.T)((0, Nt.O)(gt), rt, kt), !0, rt);
              for (const rt of Nt.i)
                for (const Bt of Nt.o) Dt(Yt, tt.id, rt | Bt, (0, Nt.O)(gt), !0)
            }
          } else if ((0, Nt.Y)(gt)) {
          const rt = (0, Nt.O)(gt),
            St = (0, kt.o)(rt, !0);
          if (null !== St) {
            for (const kt of [Nt.h, Nt.d]) Bt(St, tt.id, kt, 0, (0, Nt.cb)(rt, kt), !1, kt);
            for (const Bt of Nt.i) Dt(St, tt.id, Bt, rt, !1)
          }
        }
      }
      for (const Nt of Object.keys(kt.k)) {
        var dt;
        const tt = kt.k[Nt];
        if (!Number.isNaN(Number(Nt)) || !0 !== tt.connectedTexture || !((0, gt.s)(Nt) in kt.k)) continue;
        const Bt = (0, gt.q)(null !== (dt = tt.texturePerSide) && void 0 !== dt ? dt : []),
          Lt = [];
        for (let Yt = 0; Yt < 16; Yt++) {
          const Dt = (0, gt.r)(Bt, Yt),
            dt = (0, kt.o)((0, gt.w)(Nt, Dt, Bt));
          Lt[Dt] = dt, rt.rootOf[dt] = tt.id, rt.maskOf[dt] = Dt, rt.joinableOf[dt] = St.d & ~Bt, rt.fixedOf[dt] = Bt
        }
        rt.variants.set(tt.id, Lt)
      }
      return Lt = rt, rt
    }

    function dt(tt) {
      return Dt().rootOf[tt] || void 0
    }

    function xt(tt) {
      var rt;
      return null !== (rt = Dt().maskOf[tt]) && void 0 !== rt ? rt : -1
    }

    function nt(tt) {
      var rt;
      return null !== (rt = Dt().joinableOf[tt]) && void 0 !== rt ? rt : 0
    }

    function Ut(tt) {
      var rt;
      return null !== (rt = Dt().fixedOf[tt]) && void 0 !== rt ? rt : 0
    }

    function Mt(tt) {
      var rt;
      return null !== (rt = Dt().paneAxisOf[tt]) && void 0 !== rt ? rt : 0
    }

    function it(tt) {
      return Dt().paneRootOf[tt] || void 0
    }

    function Wt(tt) {
      var rt;
      return null !== (rt = Dt().paneArmsOf[tt]) && void 0 !== rt ? rt : 0
    }

    function ft(tt) {
      return Dt().paneSheetOf[tt] || void 0
    }

    function Kt(tt, rt, Bt, kt) {
      var St;
      if (rt === Nt.k && (0, Nt.W)(Bt) && void 0 === kt) throw new Error(`The L of ${tt} with joins ${Bt} needs its sheet`);
      const gt = 0 === (Bt & ~(rt === Nt.k ? 63 : (0, Nt.I)(rt))) ? null === (St = Dt().paneVariants.get(tt)) || void 0 === St ? void 0 : St[Yt(rt, Bt, kt)] : void 0;
      if (void 0 === gt) throw new Error(`No glass pane variant of ${tt} across ${rt} with joins ${Bt}`);
      return gt
    }

    function Zt(tt, rt) {
      const Bt = dt(tt),
        kt = Mt(tt);
      if (void 0 === Bt) throw new Error(`${tt} is no connected glass`);
      return 0 === kt ? function(tt, rt) {
        var Bt;
        const kt = null === (Bt = Dt().variants.get(tt)) || void 0 === Bt ? void 0 : Bt[rt];
        if (void 0 === kt) throw new Error(`No connected glass variant of ${tt} with joins ${rt}`);
        return kt
      }(Bt, rt) : Kt(Bt, kt, rt, ft(tt))
    }

    function Xt(tt, rt) {
      const Bt = dt(tt),
        kt = Mt(tt);
      return void 0 !== Bt && kt !== Nt.k && dt(rt) === Bt && Mt(rt) === kt
    }
  },
  65653: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);