export const id = 28;
export const ids = [28];
export const modules = {
  38892: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Lk,
      c: () => Rk,
      e: () => Pk,
      i: () => ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(1778),
      Jk = Gk(1913),
      dk = Gk(1770),
      Zk = Gk(1513),
      jk = Gk(1424),
      Mk = Gk(38899),
      nk = Gk(1322);

    function ek(kk) {
      const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
      return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
        Gk((0, Mk.o)(kk))
      })))), [kk]), mk
    }

    function Xk(kk, mk) {
      "function" === typeof kk ? kk(mk) : kk && (kk.current = mk)
    }

    function Uk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        enabled: Qk = !0
      } = kk;
      const hk = ek(mk);
      return Qk && hk === Gk
    }

    function gk(kk, mk) {
      const Gk = (0, Mk.p)(kk),
        Qk = Gk.indexOf(mk);
      return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
    }

    function lk(kk, mk, Gk, Qk) {
      let {
        tutorial: hk,
        step: ck,
        waitForClick: xk = !1,
        onPrevious: Hk
      } = kk;
      const Jk = mk && (0, Mk.u)(hk, ck),
        dk = mk && !gk(hk, ck),
        jk = xk ? Qk : Gk;
      let nk = null;
      Jk ? nk = () => {
        null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
      } : dk && (nk = () => {
        (0, Mk.m)(hk)
      }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
    }

    function pk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        text: Qk,
        waitForClick: hk = !1,
        onPrevious: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Hk = gk(mk, Gk);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialStepText",
          children: Qk
        }), (0, nk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
            },
            children: xk("tutorial:back")
          }), !hk && (0, nk.jsx)(Jk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.e)(Gk)
            },
            padDefaultFocus: !0,
            children: xk(Hk ? "tutorial:done" : "tutorial:next")
          }), !Hk && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.m)(mk)
            },
            children: xk("tutorial:skip")
          })]
        })]
      })
    }
    const qk = 6;

    function Ck(kk) {
      let {
        rect: mk,
        margin: Gk
      } = kk;
      const Qk = Math.max(0, mk.top - Gk),
        hk = mk.bottom + Gk,
        ck = Math.max(0, mk.left - Gk),
        xk = mk.right + Gk;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: hk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: 0,
            width: ck,
            height: hk - Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: xk,
            right: 0,
            height: hk - Qk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: mk,
        placement: Gk,
        boxRef: Qk,
        className: Jk,
        spotlight: Zk = !0,
        spotlightMargin: jk = qk,
        children: Mk
      } = kk;
      const {
        getArrowProps: ek,
        getTooltipProps: Xk,
        setTooltipRef: Uk,
        setTriggerRef: gk,
        update: lk
      } = (0, Hk.e)({
        placement: Gk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jk]
      });
      (0, ck.useLayoutEffect)((() => {
        gk(mk)
      }), [mk, gk]);
      const pk = function(kk, mk) {
        const [Gk, Qk] = (0, ck.useState)(null);
        return (0, ck.useEffect)((() => {
          if (!mk || !kk) return void Qk(null);
          let Gk = 0,
            hk = null;
          const ck = () => {
            const mk = kk.getBoundingClientRect();
            hk && mk.left === hk.left && mk.top === hk.top && mk.width === hk.width && mk.height === hk.height || (hk = mk, Qk(mk)), Gk = requestAnimationFrame(ck)
          };
          return ck(), () => {
            cancelAnimationFrame(Gk)
          }
        }), [kk, mk]), Gk
      }(mk, Zk);
      (0, ck.useEffect)((() => {
        null === lk || void 0 === lk || lk()
      }), [pk, lk]), (0, ck.useEffect)((() => {
        if (Zk || !mk || !lk) return;
        const kk = new ResizeObserver((() => {
          lk()
        }));
        return kk.observe(mk), mk.parentElement && kk.observe(mk.parentElement), () => {
          kk.disconnect()
        }
      }), [mk, Zk, lk]), (0, ck.useEffect)((() => {
        Zk && (null === mk || void 0 === mk || mk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mk, Zk]);
      const Rk = (0, ck.useCallback)((kk => {
        Uk(kk), Qk && (Qk.current = kk)
      }), [Uk, Qk]);
      return (0, xk.createPortal)((0, nk.jsxs)(nk.Fragment, {
        children: [pk && (0, nk.jsx)(Ck, {
          rect: pk,
          margin: jk
        }), (0, nk.jsxs)("div", {
          ref: Rk,
          ...Xk({
            className: hk()("tooltip-container SmallTextLight TutorialStep", Jk)
          }),
          children: [Mk, (0, nk.jsx)("div", {
            ...ek({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, dk.o)())
    }
    const Pk = (0, ck.forwardRef)((function(kk, mk) {
      let {
        placement: Gk = "right",
        children: Qk,
        ...hk
      } = kk;
      const xk = Uk(hk),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null);
      lk(hk, xk, Hk, Jk);
      const [dk, Zk] = (0, ck.useState)(null), jk = Qk.ref, Mk = (0, ck.useCallback)((kk => {
        Jk.current = kk, Zk(kk), Xk(mk, kk), Xk(jk, kk)
      }), [mk, jk]);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, ck.cloneElement)(Qk, {
          ref: Mk
        }), xk && (0, nk.jsx)(Rk, {
          target: dk,
          placement: Gk,
          boxRef: Hk,
          children: (0, nk.jsx)(pk, {
            ...hk
          })
        })]
      })
    }));

    function Lk(kk) {
      const mk = Uk(kk),
        Gk = (0, ck.useRef)(null);
      return lk(kk, mk, Gk, null), mk ? (0, xk.createPortal)((0, nk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nk.jsx)("div", {
          ref: Gk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nk.jsx)(pk, {
            ...kk
          })
        })
      }), (0, dk.o)()) : null
    }
  },
  65314: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      f: () => Qk,
      g: () => Hk,
      k: () => hk,
      n: () => xk
    });
    const Qk = 1.001,
      hk = .501,
      ck = .025,
      xk = .75;
    const Hk = .08,
      Jk = 4;

    function dk() {
      const kk = hk,
        mk = ck,
        Gk = kk - mk / 2,
        Qk = (2 * kk - 2 * mk) / (2 * Jk - 1),
        xk = [];
      for (const hk of [-Gk, Gk])
        for (const ck of [-Gk, Gk])
          for (let Gk = 0; Gk < Jk; Gk++) {
            const Hk = -kk + mk + Qk * (2 * Gk + .5);
            xk.push([Qk, mk, mk, Hk, hk, ck]), xk.push([mk, Qk, mk, hk, Hk, ck]), xk.push([mk, mk, Qk, hk, ck, Hk])
          }
      for (const hk of [-Gk, Gk])
        for (const kk of [-Gk, Gk])
          for (const Qk of [-Gk, Gk]) xk.push([mk, mk, mk, hk, kk, Qk]);
      return xk
    }
  },
  65888: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      c: () => Jk,
      g: () => xk,
      h: () => dk,
      j: () => Zk
    });
    var Qk = Gk(65897),
      hk = Gk(65323);
    const ck = .35,
      xk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Hk = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Jk = [.95, .2, .15];
    class dk {
      constructor() {
        this.groups = []
      }
      add(kk, mk, Gk, hk, ck) {
        let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Qk.d;
        for (const Qk of this.groups)
          if (Mk(Qk, hk, ck)) return Qk.cells.push(kk, mk, Gk), void Qk.boxes.push(xk);
        this.groups.push({
          rgb: hk,
          look: ck,
          cells: [kk, mk, Gk],
          boxes: [xk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Zk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const mk = [];
        for (const Gk of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: mk
            } = kk;
            return Mk(mk, Gk.rgb, Gk.look) && nk(mk, Gk)
          })); - 1 === kk ? mk.push(this.build(Gk)) : (mk.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = mk
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const mk of kk) this.api.disposeGameMesh(mk);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: mk,
          look: Gk,
          boxes: Qk
        } = kk, xk = [mk[0] + (1 - mk[0]) * ck, mk[1] + (1 - mk[1]) * ck, mk[2] + (1 - mk[2]) * ck], Hk = [this.buildMesh(kk.cells, mk, Gk.alpha, ((kk, mk, hk, ck) => {
          jk(kk, mk, hk, Qk[ck], Gk.size, !1)
        })), this.buildMesh(kk.cells, xk, Gk.alpha, ((kk, mk, hk, ck) => {
          jk(kk, mk, hk, Qk[ck], Gk.size, !0)
        }))];
        return Gk.crossed && Hk.push(this.buildMesh(kk.cells, mk, .9, ((kk, mk, Qk) => {
          (0, hk.m)(kk, mk, Qk, Gk.size + .01, .12)
        }))), {
          group: kk,
          meshes: Hk
        }
      }
      buildMesh(kk, mk, Gk, Qk) {
        const hk = [kk[0], kk[1], kk[2]],
          ck = [],
          xk = [];
        for (let Hk = 0; Hk < kk.length; Hk += 3) Qk(ck, xk, [kk[Hk] - hk[0] + .5, kk[Hk + 1] - hk[1] + .5, kk[Hk + 2] - hk[2] + .5], Hk / 3);
        return this.api.createGameMesh({
          positions: ck,
          indices: xk
        }, {
          rgb: [mk[0], mk[1], mk[2]],
          alpha: Gk
        }, hk)
      }
    }

    function jk(kk, mk, Gk, Qk, ck, xk) {
      for (let Hk = 0; Hk < Qk.length; Hk += 6) {
        const Jk = [0, 0, 0],
          dk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) Jk[kk] = Gk[kk] + ((Qk[Hk + kk] + Qk[Hk + kk + 3]) / 2 - .5) * ck, dk[kk] = (Qk[Hk + kk + 3] - Qk[Hk + kk]) * ck;
        (0, hk.h)(kk, mk, Jk, dk, xk)
      }
    }

    function Mk(kk, mk, Gk) {
      return kk.rgb[0] === mk[0] && kk.rgb[1] === mk[1] && kk.rgb[2] === mk[2] && kk.look === Gk
    }

    function nk(kk, mk) {
      if (kk.cells.length !== mk.cells.length) return !1;
      for (let Gk = 0; Gk < kk.cells.length; Gk++)
        if (kk.cells[Gk] !== mk.cells[Gk]) return !1;
      return kk.boxes.every(((kk, Gk) => kk === mk.boxes[Gk]))
    }
  },
  65901: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => eh
    });
    const Qk = [0, 90, 180, 270],
      hk = "plotsBlueprintRequest";
    var ck = Gk(68),
      xk = Gk(4287),
      Hk = Gk(19),
      Jk = Gk(1905),
      dk = Gk(2560),
      Zk = Gk(1424),
      jk = Gk(1291),
      Mk = Gk.n(jk),
      nk = Gk(2113),
      ek = Gk(42852),
      Xk = Gk(42350),
      Uk = Gk(1807),
      gk = Gk(2748),
      lk = Gk(2556),
      pk = Gk(6113),
      qk = Gk(2300);

    function Ck() {}
    const Rk = (0, ck.createContext)({
      hint: null,
      journalRef: Ck,
      placementCardRef: Ck,
      buildRef: Ck
    });
    var Pk = Gk(27);
    const Lk = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ik = {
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
      Ik = ["small", "medium", "large"].flatMap((kk => Lk.flat().filter((mk => ik[mk].tier === kk))));

    function Tk(kk) {
      return ik[kk]
    }
    const vk = new Map(Lk.flatMap((kk => kk.slice(1).map(((mk, Gk) => [mk, kk[Gk]])))));

    function Sk(kk) {
      var mk;
      return null !== (mk = vk.get(kk)) && void 0 !== mk ? mk : null
    }
    const uk = {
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

    function Dk(kk, mk) {
      const Gk = new Set(kk),
        Qk = function(kk) {
          const mk = new Set(kk);
          return new Set(Ik.filter((kk => {
            const Gk = Sk(kk);
            return null === Gk || mk.has(Gk)
          })))
        }(Gk);
      return Ik.map((kk => {
        const hk = kk === mk;
        if (Gk.has(kk)) return {
          id: kk,
          active: hk,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const ck = uk[kk],
          xk = void 0 === ck || ck.firstBuild && Gk.size > 0 ? null : ck.key;
        return Qk.has(kk) ? {
          id: kk,
          active: hk,
          note: xk,
          state: "open",
          unlockedBy: null
        } : {
          id: kk,
          active: hk,
          note: xk,
          state: "locked",
          unlockedBy: Sk(kk)
        }
      }))
    }
    const ak = "plotsJournalChanged";
    class wk {
      constructor(kk, mk) {
        this.api = kk, this.placement = mk, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Ej(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = kk => {
          this.placement.start(kk), (0, xk.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(hk, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      fj(kk) {
        let [, mk, Gk] = kk;
        this.pages = Dk(mk, Gk), Pk.l.Ij(ak, this.pages, !0)
      }
      openFromServer(kk) {
        let [, mk] = kk;
        this.openRequested = mk, this.kM()
      }
      kM() {
        const kk = this.openRequested;
        null === kk || Hk.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, nk.p)() || (0, qk.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = kk, (0, xk.E)()))
      }
      Ej(kk) {
        this.reported.has(kk) || (this.reported.add(kk), this.api.sendMessageToServer(hk, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: kk
        }))
      }
    }
    var Ek = Gk(1322);
    const Yk = "KeyJ";

    function Ok(kk) {
      let {
        journal: mk
      } = kk;
      const Gk = (0, Jk.k)(ak, mk.getPages()),
        {
          isTouchScreen: Qk
        } = (0, Hk.o)(["isTouchScreen"]),
        {
          t: hk
        } = (0, Zk.F)(),
        dk = (0, ck.useContext)(Rk),
        jk = null !== Gk;
      return (0, ck.useEffect)((() => jk ? (0, ek.d)(Yk) : void 0), [jk]), (0, pk.e)((kk => jk && kk.code === Yk && !kk.repeat && !(0, qk.isTypingInInput)()), (kk => {
        (0, nk.T)(kk, !0, xk.E)
      })), null === Gk ? null : (0, Ek.jsx)(Xk.g, {
        placement: "topRight",
        children: (0, Ek.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ek.jsxs)("button", {
            ref: dk.journalRef,
            type: "button",
            className: Mk()("PlotsJournalButton SmallTextBold", {
              Touch: Qk
            }),
            onClick: xk.E,
            children: [(0, Ek.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ek.jsx)(gk.b, {
                itemName: "Book",
                amount: 0
              })
            }), hk("plotsGame:journalButton"), !Qk && (0, Ek.jsx)(lk.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Yk
            }), "openJournal" === dk.hint && (0, Ek.jsx)(Uk.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Kk = Gk(9761);
    const bk = [0, 90, 180, 270],
      tk = /^(meta\|rot\d)\|([lrud]+)$/,
      Bk = "nesw",
      Nk = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Wk = ["nx", "px", "ny", "py", "nz", "pz"],
      Vk = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      zk = /^meta\|conn\|([a-z_]+)$/;

    function Ak(kk, mk, Gk) {
      const Qk = new Set(kk.split("_").map((kk => {
        const [Qk, hk, ck] = Vk[Wk.indexOf(kk)];
        let [xk, Hk] = [Qk, ck];
        Gk && ([xk, Hk] = [Hk, xk]);
        for (let Gk = 0; Gk < mk; Gk++)[xk, Hk] = [-Hk, xk];
        return Vk.findIndex((kk => kk[0] === xk && kk[1] === hk && kk[2] === Hk))
      })));
      return Wk.filter(((kk, mk) => Qk.has(mk))).join("_")
    }
    const yk = /(?:^| )Glass Pane$/,
      Fk = /^Patterned .+ Glass Pane$/,
      fk = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      rk = /^meta\|arms\|([a-z_]+)$/,
      sk = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };
    const km = function(kk) {
      const mk = new WeakMap;
      return (Gk, Qk) => {
        let hk = mk.get(Gk);
        return void 0 === hk && (hk = kk(Gk, Qk), mk.set(Gk, hk)), hk
      }
    }((kk => new mm(kk)));
    class mm {
      constructor(kk) {
        this.blockMetadata = kk, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const mk = new Set(Object.keys(kk).map((mk => kk[mk].id)));
        mk.add(0), this.maxBlockId = Math.max(...mk)
      }
      static
      for (kk) {
        return km(kk)
      }
      getBlockIdMapping(kk, mk) {
        const Gk = this.getBlockIdMappingKey(kk, mk);
        let Qk = this.blockIdMappings.get(Gk);
        return void 0 === Qk && bk.includes(kk) && (Qk = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, kk, mk), this.blockIdMappings.set(Gk, Qk)), Qk
      }
      turnBlockId(kk, mk, Gk) {
        return this.mapBlockId(this.blockMetadata[kk], mk, this.getRotationMapping(mk, Gk), Gk)
      }
      getBlockIdMappingKey(kk, mk) {
        return `r${kk}|m${Number(mk)}`
      }
      createBlockIdMapping(kk, mk, Gk, Qk) {
        const hk = new Uint16Array(mk + 1),
          ck = this.getRotationMapping(Gk, Qk);
        for (const xk in kk) {
          const mk = kk[xk];
          hk[mk.id] = this.mapBlockId(mk, Gk, ck, Qk)
        }
        return hk
      }
      getRotationMapping(kk, mk) {
        const Gk = Math.round(kk / 90),
          Qk = new Uint8Array(4);
        for (let hk = 0; hk < 4; hk++) Qk[hk] = (4 + hk - Gk) % 4;
        if (mk) {
          let kk = Qk[0];
          Qk[0] = Qk[1], Qk[1] = kk, kk = Qk[2], Qk[2] = Qk[3], Qk[3] = kk
        }
        return Qk
      }
      mapBlockId(kk, mk, Gk, Qk) {
        var hk, ck, xk;
        const {
          blockMetadata: Hk
        } = this, Jk = Math.round(mk / 90), {
          id: dk,
          meta: Zk
        } = kk, {
          rot: jk,
          rootName: Mk,
          metaStr: nk
        } = Zk;
        let ek;
        const [, Xk, Uk] = null !== (hk = Nk.exec(nk)) && void 0 !== hk ? hk : [], gk = !0 === (null === (ck = Hk[Mk]) || void 0 === ck ? void 0 : ck.connectedTexture) ? null === (xk = zk.exec(nk)) || void 0 === xk ? void 0 : xk[1] : void 0;
        var lk, pk;
        if (yk.test(Mk)) ek = null !== (lk = null === (pk = Hk[function(kk, mk, Gk, Qk) {
          var hk, ck;
          const xk = null === (hk = rk.exec(mk)) || void 0 === hk ? void 0 : hk[1];
          if (void 0 !== xk) return `${kk}|meta|arms|${Ak(xk,Gk,Qk)}`;
          const [, Hk = "z", Jk] = null !== (ck = fk.exec(mk)) && void 0 !== ck ? ck : [], dk = (Number(Qk) + Gk) % 2 === 0 ? Hk : "x" === Hk ? "z" : "x";
          if (Fk.test(kk)) return "z" === dk ? kk : `${kk}|meta|x`;
          const Zk = null !== Jk && void 0 !== Jk ? Jk : sk[Hk],
            jk = "none" === Zk ? "" : Ak(Zk, Gk, Qk);
          return "z" === dk && jk === sk.z ? kk : `${kk}|meta|${dk}|${""===jk?"none":jk}`
        }(Mk, nk, Jk, Qk)]) || void 0 === pk ? void 0 : pk.id) && void 0 !== lk ? lk : dk;
        else if (void 0 !== gk) {
          var qk, Ck;
          ek = null !== (qk = null === (Ck = Hk[`${Mk}|meta|conn|${Ak(gk,Jk,Qk)}`]) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== qk ? qk : dk
        } else if (void 0 !== Xk) {
          var Rk, Pk;
          ek = null !== (Rk = null === (Pk = Hk[`${Mk}|meta|${[Bk.split("").filter(((kk,mk)=>Xk.split("").some((kk=>{const Gk=Bk.indexOf(kk);return((Qk?3-Gk:Gk)+Jk)%4===mk})))).join(""),Uk].filter(Boolean).join("|")}`]) || void 0 === Pk ? void 0 : Pk.id) && void 0 !== Rk ? Rk : dk
        } else if (null === jk) ek = dk;
        else {
          var Lk, ik, Ik;
          const kk = Gk[jk - 1] + 1;
          let mk = nk.replace(`rot${jk}`, `rot${kk}`);
          Qk && Zk.stairsCorner && (mk = mk.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), Qk && "Chest" === Mk && (mk = mk.replace(/\|(left|right)$/, ((kk, mk) => "left" === mk ? "|right" : "|left"))), Qk && "door" === (null === (Lk = Hk[Mk]) || void 0 === Lk ? void 0 : Lk.model) && (mk = mk.endsWith("|right") ? mk.slice(0, -6) : `${mk}|right`);
          const hk = tk.exec(mk);
          if (Qk && null !== hk) {
            const kk = "lrud".split("").filter((kk => hk[2].includes("l" === kk ? "r" : "r" === kk ? "l" : kk)));
            mk = `${hk[1]}|${kk.join("")}`
          }
          const ck = `${Mk}|${mk}`;
          if (ek = null !== (ik = null === (Ik = Hk[ck]) || void 0 === Ik ? void 0 : Ik.id) && void 0 !== ik ? ik : null, null === ek) {
            const kk = Hk[Mk];
            ek = kk.rootMetaDesc === ck ? kk.id : dk
          }
        }
        return ek
      }
    }

    function Gm(kk, mk, Gk) {
      let {
        xRotationMappedOrigin: Qk,
        shouldSwapXZ: hk
      } = Gk;
      const ck = hk ? mk : kk;
      return null === Qk ? ck : Qk - ck
    }

    function Qm(kk, mk, Gk) {
      let {
        zRotationMappedOrigin: Qk,
        shouldSwapXZ: hk
      } = Gk;
      const ck = hk ? kk : mk;
      return null === Qk ? ck : Qk - ck
    }
    const hm = {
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
      cm = new Map;

    function xm(kk, mk) {
      const Gk = `${kk}|${mk}`;
      let Qk = cm.get(Gk);
      if (void 0 === Qk) {
        const {
          size: hk,
          palette: ck,
          layers: xk
        } = hm[kk], Hk = 90 === mk || 270 === mk, [Jk, dk] = Hk ? [hk[2], hk[0]] : [hk[0], hk[2]], Zk = function(kk, mk, Gk) {
          let Qk = null,
            hk = null,
            ck = !1;
          switch (kk) {
            case 0:
              break;
            case 90:
              Qk = mk - 1, ck = !0;
              break;
            case 180:
              Qk = mk - 1, hk = Gk - 1;
              break;
            case 270:
              hk = Gk - 1, ck = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${kk}`)
          }
          return {
            xRotationMappedOrigin: Qk,
            zRotationMappedOrigin: hk,
            shouldSwapXZ: ck
          }
        }(mk, Jk, dk), jk = mm.for(Kk.g), Mk = ck.map((kk => (0, Kk.f)(jk.turnBlockId((0, Kk.h)(kk), mk, !1)))), nk = [];
        xk.forEach(((kk, mk) => {
          kk.split(" ").forEach(((kk, Gk) => {
            for (let Qk = 0; Qk < kk.length; Qk++)
              if ("." !== kk[Qk]) {
                const hk = [Gm(Qk, Gk, Zk), mk, Qm(Qk, Gk, Zk)];
                nk.push({
                  offset: hk,
                  block: Mk[kk.charCodeAt(Qk) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Qk = {
          size: [Jk, hk[1], dk],
          cells: nk
        }, cm.set(Gk, Qk)
      }
      return Qk
    }
    const Hm = "plotsBuildProgressChanged",
      Jm = new Map;

    function dm(kk, mk, Gk) {
      let Qk = 0,
        hk = 0;
      return function(kk) {
        let mk = Jm.get(kk);
        if (void 0 === mk) {
          const Qk = [];
          for (const {
              offset: mk
            }
            of xm(kk, 0).cells) {
            var Gk;
            Qk[mk[1]] = (null !== (Gk = Qk[mk[1]]) && void 0 !== Gk ? Gk : 0) + 1
          }
          mk = Qk, Jm.set(kk, mk)
        }
        return mk
      }(kk).forEach(((kk, Gk) => {
        Qk += kk, Gk > mk && (hk += kk)
      })), {
        id: kk,
        filled: Qk - hk - Gk,
        total: Qk
      }
    }
    class Zm {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(kk) {
        this.shown = kk, this.topOpen = 0, null === kk && this.Ij(null)
      }
      update(kk, mk, Gk) {
        const Qk = this.shown;
        null !== Qk && (kk >= mk && (this.topOpen = Gk), this.Ij(dm(Qk.id, mk - Qk.y, kk >= mk ? Gk : this.topOpen + Gk)))
      }
      Ij(kk) {
        const mk = this.progress;
        (null === kk || void 0 === kk ? void 0 : kk.id) === (null === mk || void 0 === mk ? void 0 : mk.id) && (null === kk || void 0 === kk ? void 0 : kk.filled) === (null === mk || void 0 === mk ? void 0 : mk.filled) && (null === kk || void 0 === kk ? void 0 : kk.total) === (null === mk || void 0 === mk ? void 0 : mk.total) || (this.progress = kk, Pk.l.Ij(Hm, kk, !0))
      }
    }
    const jm = "plotsPlotChanged",
      Mm = "plotsGuideChanged",
      nm = "plotsGuideDone";
    class em {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(kk) {
        this.plot = kk, Pk.l.Ij(jm, kk, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(kk) {
        this.guide = kk, Pk.l.Ij(Mm, kk, !0)
      }
      receiveGuideDone() {
        Pk.l.Ij(nm, void 0, !0)
      }
    }
    var Xm = Gk(1513),
      Um = Gk(65824),
      gm = Gk(38892),
      lm = Gk(1931);

    function pm(kk) {
      let {
        onSkip: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)();
      return (0, Ek.jsx)("button", {
        type: "button",
        className: Mk()("PlotsGuideSkipButton", Gk),
        ...(0, lm.f)(mk, "pointerup"),
        children: Qk("tutorial:skip")
      })
    }

    function qm(kk) {
      let {
        target: mk,
        placement: Gk,
        spotlight: Qk = null,
        children: hk
      } = kk;
      const {
        t: xk
      } = (0, Zk.F)(), Hk = (0, ck.useRef)(mk);
      return Hk.current = mk, (0, Xm.w)("popup", Hk, null === Qk ? null : Qk.onSkip, null !== Qk, null, "controller:menusSkipTutorial"), (0, Ek.jsxs)(gm.c, {
        target: mk,
        placement: Gk,
        className: Mk()("PlotsGuideBubble", {
          Passive: null === Qk
        }),
        spotlight: null !== Qk,
        spotlightMargin: 30,
        children: [(0, Ek.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ek.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Um,
            alt: "",
            draggable: !1
          }), (0, Ek.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: xk("plotsGame:maverickName")
          }), null !== Qk && (0, Ek.jsx)(pm, {
            onSkip: Qk.onSkip
          })]
        }), (0, Ek.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: hk
        })]
      })
    }

    function Cm(kk) {
      let {
        className: mk,
        icon: Gk,
        title: Qk,
        children: hk
      } = kk;
      return (0, Ek.jsxs)("div", {
        className: Mk()("PlotsCard", mk),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ek.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ek.jsx)(Uk.c, {
            name: Gk
          })
        }), (0, Ek.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ek.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Qk
          }), hk]
        })]
      })
    }

    function om(kk) {
      let {
        progress: mk,
        goal: Gk
      } = kk;
      const Qk = Math.min(mk, Gk);
      return (0, Ek.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ek.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gk,
          "aria-valuenow": Qk,
          children: (0, Ek.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Qk/Gk})`
            }
          })
        }), (0, Ek.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Qk, "/", Gk]
        })]
      })
    }

    function Rm(kk) {
      let {
        progress: mk,
        guide: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)(), {
        isTouchScreen: hk
      } = (0, Hk.o)(["isTouchScreen"]), ck = mk.filled < 5;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(ck || mk.total - mk.filled <= 5) && (0, Ek.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ek.jsx)("div", {
            ref: Gk.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ek.jsx)(Uk.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ek.jsx)(Xk.g, {
          placement: "bottom",
          children: (0, Ek.jsxs)(Cm, {
            icon: "hammer",
            title: Qk(Tk(mk.id).displayName.translationKey),
            children: [ck && (0, Ek.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: hk ? Qk("plotsGame:guideBuildTouch") : Pm(Qk)
            }), (0, Ek.jsx)(om, {
              progress: mk.filled,
              goal: mk.total
            })]
          })
        })]
      })
    }

    function Pm(kk) {
      const mk = dk.A["alt-fire"][0];
      return "Mouse3" === mk ? kk("plotsGame:guideBuildRightClick") : kk("plotsGame:guideBuildKeys", {
        key: (0, dk.o)(mk)
      })
    }

    function Lm() {
      return (0, Ek.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ek.jsx)(Uk.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var im = Gk(1298),
      Im = Gk(1307),
      Tm = Gk(1542),
      Sm = Gk(5408),
      um = Gk(45253),
      Dm = Gk(9792);
    const am = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var wm = Gk(9807),
      Em = Gk(65305),
      Ym = Gk(9799);
    const Om = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Km(kk) {
      let [mk, Gk] = kk;
      return [-Gk, mk]
    }

    function bm(kk, mk) {
      return kk[0] === mk[0] && kk[1] === mk[1]
    }

    function tm(kk, mk) {
      return kk[0] * mk[0] + kk[1] * mk[1] === 0
    }
    const Bm = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Nm = Gk(9843);

    function Wm(kk, mk, Gk, Qk, hk) {
      return mk < Nm.q || mk >= Nm.q + Nm.t || Math.floor(kk / Nm.A) === Math.floor(Qk / Nm.A) && Math.floor(Gk / Nm.A) === Math.floor(hk / Nm.A)
    }
    const Vm = "Splitter",
      zm = "Sorting Gate",
      Am = new Set(Nm.O),
      ym = new Set([...Nm.O, "Belt Loader", "Fast Loader", zm]),
      Fm = new Set(Nm.x),
      fm = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function rm(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = Kk.g[kk]) || void 0 === Gk ? void 0 : Gk.meta.rootName) && void 0 !== mk ? mk : ""
    }

    function sm(kk) {
      return rm(kk) === Nm.f && (0, Nm.ab)(Kk.g[kk].name)
    }
    var kG = Gk(9796),
      mG = Gk(9824);
    const GG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function QG(kk) {
      var mk, Gk;
      const Qk = null === (mk = Kk.g[kk]) || void 0 === mk ? void 0 : mk.meta;
      return (null === Qk || void 0 === Qk ? void 0 : Qk.rootName) !== mG.p ? null : {
        rot: null !== (Gk = Qk.rot) && void 0 !== Gk ? Gk : 1,
        half: (0, mG.h)(Qk.rootName, Qk.metaStr)
      }
    }

    function hG(kk, mk, Gk, Qk) {
      return QG(kk(mk, Gk, Qk))
    }

    function cG(kk, mk) {
      return null !== mk ? (0, mG.d)(mG.p, kk, mk) : 1 === kk ? mG.p : `${mG.p}|meta|rot${kk}`
    }

    function xG(kk, mk, Gk, Qk, hk) {
      let {
        rot: ck,
        half: xk
      } = hk;
      const [Hk, Jk] = (0, mG.n)(ck, xk), dk = hG(kk, mk + Hk, Gk, Qk + Jk);
      return null !== dk && dk.rot === ck && dk.half === mG.t[xk]
    }

    function HG(kk, mk, Gk, Qk, hk) {
      return null === hk.half || !xG(kk, mk, Gk, Qk, hk)
    }
    var JG = Gk(9876),
      dG = Gk(65295),
      ZG = Gk(9880);
    const jG = [0, 1, 4, 5];

    function MG(kk, mk, Gk, Qk) {
      return 0 !== mk && (Gk ? function(kk, mk) {
        return mk === ZG.n || void 0 === (0, dG.s)(kk) || (0, dG.e)(kk) === (0, ZG.F)(mk)
      }(kk, mk) : !Qk || void 0 === (0, dG.s)(kk) || mk === ZG.n)
    }

    function nG(kk, mk, Gk, Qk, hk, ck) {
      const xk = (0, dG.e)(hk);
      if (xk === ck) return hk;
      let Hk = xk;
      return JG.e.forEach(((ck, xk) => {
        let [Jk, dk, Zk] = ck;
        if (0 === (Hk & 1 << xk)) return;
        const jk = kk(mk + Jk, Gk + dk, Qk + Zk);
        (0, dG.v)(jk, hk) || function(kk, mk, Gk) {
          const Qk = (0, dG.m)(kk);
          return 0 === (ZG.o & 1 << Gk) && void 0 !== Qk && (0, dG.m)(mk) === Qk && 0 !== ((0, dG.k)(mk) & 1 << (0, JG.n)(Gk))
        }(hk, jk, xk) || (Hk &= ~(1 << xk))
      })), Hk === xk ? hk : (0, dG.u)(hk, Hk)
    }
    var eG = Gk(65548),
      XG = Gk(6221);

    function UG(kk) {
      const mk = Kk.g[kk];
      if (void 0 === mk || 0 === kk) return null;
      const {
        rootName: Gk,
        rot: Qk,
        open: hk,
        metaStr: ck
      } = mk.meta;
      return "door" !== Kk.g[Gk].model || Gk.startsWith("_") || null === Qk || null === hk ? null : {
        root: Gk,
        rot: Qk,
        open: hk,
        hingeRight: (0, XG.f)(ck)
      }
    }

    function gG(kk) {
      let {
        root: mk,
        rot: Gk,
        open: Qk,
        hingeRight: hk
      } = kk;
      return hk ? (0, Kk.h)((0, XG.k)(mk, Gk, Qk)) : 1 !== Gk || Qk ? (0, Kk.h)(`${mk}|meta|rot${Gk}|${Qk?"open":"closed"}`) : (0, Kk.h)(mk)
    }
    const lG = [new class {
      constructor() {
        this.reshapeOffsets = Bm
      }
      handles(kk) {
        var mk;
        return "Stairs" === (null === (mk = Kk.g[kk]) || void 0 === mk ? void 0 : mk.model)
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, mk, Gk, Qk, hk) {
        const ck = this.stairsOf(hk),
          xk = this.cornerAt(kk, mk, Gk, Qk, ck),
          Hk = ck.half === Ym.b.top ? "top" : "bot";
        return (0, Kk.h)(`${Kk.g[hk].meta.rootName}|meta|rot${ck.rot}|${Hk}${null===xk?"":`|${xk}`}`)
      }
      stairsOf(kk) {
        const {
          rot: mk,
          halfblockPlacement: Gk
        } = Kk.g[kk].meta;
        return {
          rot: mk,
          half: Gk
        }
      }
      stairsAt(kk, mk, Gk, Qk) {
        const hk = kk(mk, Gk, Qk);
        return this.handles(hk) ? this.stairsOf(hk) : null
      }
      cornerAt(kk, mk, Gk, Qk, hk) {
        let {
          rot: ck,
          half: xk
        } = hk;
        const Hk = Om[ck],
          Jk = hk => {
            let [Hk, Jk] = hk;
            const dk = this.stairsAt(kk, mk + Hk, Gk, Qk + Jk);
            return null !== dk && dk.rot === ck && dk.half === xk
          },
          dk = this.stairsAt(kk, mk + Hk[0], Gk, Qk + Hk[1]);
        if (null !== dk && dk.half === xk) {
          const kk = Om[dk.rot];
          if (tm(Hk, kk) && !Jk([-kk[0], -kk[1]])) return bm(kk, Km(Hk)) ? "outerLeft" : "outerRight"
        }
        const Zk = this.stairsAt(kk, mk - Hk[0], Gk, Qk - Hk[1]);
        if (null !== Zk && Zk.half === xk) {
          const kk = Om[Zk.rot];
          if (tm(Hk, kk) && !Jk(kk)) return bm(kk, Km(Hk)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = am, this.rootIds = new Set(Dm.g.map((kk => (0, Kk.h)(kk))))
      }
      handles(kk) {
        var mk;
        const Gk = null === (mk = Kk.g[kk]) || void 0 === mk ? void 0 : mk.meta;
        return void 0 !== Gk && this.rootIds.has(Gk.rootId)
      }
      affects(kk) {
        return this.handles(kk)
      }
      placedBy(kk) {
        return Kk.g[kk].meta.rootName === Dm.l ? null : Dm.l
      }
      shape(kk, mk, Gk, Qk, hk) {
        const {
          rootId: ck,
          rootName: xk,
          rot: Hk
        } = Kk.g[hk].meta;
        let Jk = 0;
        return Dm.t[Hk].forEach(((hk, xk) => {
          var dk;
          let [Zk, jk, Mk] = hk;
          const nk = null === (dk = Kk.g[kk(mk + Zk, Gk + jk, Qk + Mk)]) || void 0 === dk ? void 0 : dk.meta;
          (null === nk || void 0 === nk ? void 0 : nk.rootId) === ck && nk.rot === Hk && (Jk |= 1 << xk)
        })), (0, Kk.h)((0, Dm.f)(xk, Hk, Jk))
      }
    }, ...wm.b.map((kk => new Em.c(kk))), new class {
      constructor() {
        this.reshapeOffsets = fm
      }
      handles(kk) {
        const mk = rm(kk);
        return Am.has(mk) || mk === Nm.f
      }
      affects(kk) {
        const mk = rm(kk);
        return ym.has(mk) || Fm.has(mk) || mk === Vm || mk === Nm.f || void 0 !== Nm.b[mk]
      }
      shape(kk, mk, Gk, Qk, hk, ck) {
        const {
          rootName: xk,
          rot: Hk
        } = Kk.g[hk].meta;
        return xk === Nm.f ? ck ? hk : function(kk, mk, Gk, Qk, hk) {
          const [ck, xk] = Nm.e[hk - 1];
          for (let Hk = 1; Hk <= Nm.K; Hk++) {
            const [Jk, dk] = [mk - ck * Hk, Qk - xk * Hk], Zk = kk(Jk, Gk, dk);
            if (rm(Zk) === Nm.f && Kk.g[Zk].meta.rot === hk && Wm(mk, Gk, Qk, Jk, dk)) return (0, Kk.h)((0, Nm.ib)(hk, !sm(Zk)))
          }
          return (0, Kk.h)((0, Nm.ib)(hk, !1))
        }(kk, mk, Gk, Qk, Hk) : (0, Kk.h)((0, Nm.R)(xk, Hk, function(kk, mk, Gk, Qk, hk) {
          const [ck, xk] = Nm.e[hk - 1], Hk = (hk, ck) => function(kk, mk, Gk) {
            var Qk;
            const hk = null === (Qk = Kk.g[kk]) || void 0 === Qk ? void 0 : Qk.meta;
            if (!hk) return !1;
            const ck = hk.rootName,
              xk = ym.has(ck) || sm(kk);
            if (!xk && !Fm.has(ck) && ck !== Vm) return !1;
            const [Hk, Jk] = Nm.e[hk.rot - 1];
            if (xk && Hk === -mk && Jk === -Gk) return !0;
            if (Fm.has(ck)) return Hk === mk && Jk === Gk;
            const dk = Kk.g[kk].name;
            return (ck === Vm ? (0, Nm.fb)(dk, Hk, Jk) : ck === zm ? [(0, Nm.U)(dk, Hk, Jk)] : []).some((kk => {
              let [Qk, hk] = kk;
              return Qk === -mk && hk === -Gk
            }))
          }(kk(mk + hk, Gk, Qk + ck), hk, ck), Jk = kk(mk - ck, Gk, Qk - xk), dk = rm(Jk) === Vm && Kk.g[Jk].meta.rot === hk, Zk = 1 === Nm.b[rm(kk(mk, Gk - 1, Qk))] || -1 === Nm.b[rm(kk(mk, Gk + 1, Qk))];
          if (Zk || dk || Hk(-ck, -xk)) return null;
          const jk = Hk(-xk, ck),
            Mk = Hk(xk, -ck);
          if (jk === Mk) return null;
          return jk ? "turnLeft" : "turnRight"
        }(kk, mk, Gk, Qk, Hk)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = GG, this.rootId = (0, Kk.h)(mG.p)
      }
      handles(kk) {
        var mk;
        return (null === (mk = Kk.g[kk]) || void 0 === mk ? void 0 : mk.meta.rootId) === this.rootId
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = QG(hk);
        return ck ? (0, Kk.h)(cG(Hk.rot, this.reshapedHalf(kk, mk, Gk, Qk, Hk))) : (0, Kk.h)(cG(Hk.rot, xk ? null : this.placedHalf(kk, mk, Gk, Qk, Hk.rot)))
      }
      placedHalf(kk, mk, Gk, Qk, hk) {
        const [ck, xk] = kG.e[hk];
        for (const [Hk, Jk] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const dk = mk + Jk * ck,
            Zk = Qk + Jk * xk,
            jk = hG(kk, dk, Gk, Zk);
          if (null !== jk && jk.rot === hk && HG(kk, dk, Gk, Zk, jk)) return Hk
        }
        return null
      }
      reshapedHalf(kk, mk, Gk, Qk, hk) {
        if (null !== hk.half && xG(kk, mk, Gk, Qk, hk)) return hk.half;
        for (const ck of ["right", "left"]) {
          const [xk, Hk] = (0, mG.n)(hk.rot, ck), Jk = hG(kk, mk + xk, Gk, Qk + Hk);
          if (null !== Jk && Jk.rot === hk.rot && Jk.half === mG.t[ck]) return ck
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = JG.e
      }
      handles(kk) {
        return void 0 !== (0, dG.s)(kk) || 0 !== (0, dG.i)(kk)
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = (0, dG.i)(hk);
        if (MG(hk, Hk, ck, xk)) return this.standingPane(kk, mk, Gk, Qk, hk, ck);
        const Jk = 0 === Hk ? JG.c : (0, ZG.F)(Hk);
        return ck ? nG(kk, mk, Gk, Qk, hk, Jk) : (0, dG.u)(hk, xk ? 0 : Jk)
      }
      standingPane(kk, mk, Gk, Qk, hk, ck) {
        const xk = (0, dG.m)(hk);
        if (void 0 === xk) return hk;
        const Hk = void 0 === (0, dG.s)(hk),
          Jk = (0, dG.i)(hk),
          dk = 0 === Jk ? 0 : Jk === ZG.n ? (0, dG.k)(hk) : (0, ZG.z)(Jk, 0),
          Zk = function(kk, mk, Gk, Qk, hk, ck) {
            let xk = 0;
            for (const Hk of jG) {
              const [Jk, dk, Zk] = JG.e[Hk], jk = kk(mk + Jk, Gk + dk, Qk + Zk), Mk = (0, dG.i)(jk);
              if (0 === Mk || (0, dG.m)(jk) !== hk) continue;
              const nk = 1 << (1 ^ Hk),
                ek = Mk === ZG.n ? (0, dG.k)(jk) : (0, ZG.z)(Mk, 0),
                Xk = Mk === ZG.n || void 0 === (0, dG.s)(jk) || 0 !== ((0, dG.e)(jk) & nk),
                Uk = Mk !== ZG.n || 0 !== (ck & 1 << Hk);
              ek & nk && Xk && Uk && (xk |= 1 << Hk)
            }
            return xk
          }(kk, mk, Gk, Qk, xk, dk),
          {
            kind: jk,
            arms: Mk
          } = (0, ZG.K)(function(kk) {
            const mk = (0, dG.i)(kk);
            if (0 !== mk) return mk === ZG.n ? (0, ZG.D)((0, dG.k)(kk)) : mk
          }(hk), Zk, function(kk) {
            return (0, dG.i)(kk) === ZG.n ? (0, dG.k)(kk) : 0
          }(hk), function(kk, mk, Gk, Qk, hk) {
            let ck = 0;
            for (const xk of jG) {
              if (0 === (hk & 1 << xk)) continue;
              const [Hk, Jk, dk] = JG.e[xk], Zk = kk(mk + Hk, Gk + Jk, Qk + dk), jk = (0, dG.i)(Zk);
              0 !== jk && (0 === ((jk === ZG.n ? (0, dG.k)(Zk) : (0, ZG.z)(jk, 0)) & 1 << (1 ^ xk)) && (ck |= 1 << xk))
            }
            return ck
          }(kk, mk, Gk, Qk, dk)),
          nk = Hk ? 0 : ck ? (0, dG.e)(hk) & ZG.o : ZG.o;
        return jk === ZG.n ? (0, dG.q)(xk, jk, Mk | nk) : (0, dG.q)(xk, jk, Hk ? 0 : Mk | nk)
      }
    }, new eG.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(kk) {
        return null !== UG(kk)
      }
      affects() {
        return !1
      }
      shape(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = UG(hk);
        if (ck || null === Hk) return hk;
        const [Jk, dk] = kG.e[Hk.rot], Zk = UG(kk(mk + Jk, Gk, Qk + dk)), jk = !xk && null !== Zk && Zk.root === Hk.root && Zk.rot === Hk.rot && !Zk.hingeRight;
        return gG({
          ...Hk,
          hingeRight: jk
        })
      }
    }];

    function pG(kk) {
      for (const Qk of lG) {
        var mk, Gk;
        if (Qk.handles(kk)) return null !== (mk = null === (Gk = Qk.placedBy) || void 0 === Gk ? void 0 : Gk.call(Qk, kk)) && void 0 !== mk ? mk : null
      }
      return null
    }
    const qG = ["Chest", "Loot Chest", "Moonstone Chest"],
      CG = [{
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

    function oG(kk) {
      return CG.find((mk => mk.exactMatch ? kk === mk.name : kk.includes(mk.name)))
    }
    var RG = Gk(42658),
      PG = Gk(450),
      LG = Gk(54200);
    const iG = new Map([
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
      IG = [...RG.d.blockRemoveActionRoots, ...qG, ...Dm.g, "Board", "Code Block", "Custom Lobby Block"],
      TG = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let vG = null;

    function SG() {
      return vG ??= function() {
        const kk = uG(),
          mk = Math.max(...kk.map((kk => Kk.g[kk].id))) + 1,
          Gk = new Int32Array(mk),
          Qk = new Int32Array(mk),
          hk = new Uint8Array(mk).fill(1),
          ck = new Uint8Array(mk),
          xk = new Uint8Array(mk),
          Hk = new Array(mk).fill("Air"),
          Jk = new Map,
          dk = kk => {
            let mk = Jk.get(kk);
            return void 0 === mk && (mk = Jk.size + 1, Jk.set(kk, mk)), mk
          },
          Zk = new Set(IG);
        for (const Mk of kk) {
          var jk;
          const {
            id: kk,
            meta: mk,
            altActionable: Jk,
            canBePlacedOver: nk
          } = Kk.g[Mk];
          Gk[kk] = dk(DG(Mk));
          const ek = mk.stairsCorner;
          if (null === ek) Qk[kk] = Gk[kk];
          else {
            const Gk = ek.endsWith("Right");
            Qk[kk] = dk(`${mk.rootName}|rot${Gk?mk.rot%4+1:mk.rot}|${mk.halfblockPlacement}|${ek.replace("Right","Left")}`)
          }
          hk[kk] = nk ? 1 : 0, ck[kk] = Jk || null !== mk.open || Mk in LG.d || Zk.has(mk.rootName) || void 0 !== oG(mk.rootName) ? 1 : 0;
          const {
            rootName: Xk
          } = mk;
          xk[kk] = null !== mk.open || qG.includes(Xk) || Xk.includes("Bookshelf") || Xk.includes("Mailbox") ? 1 : 0, Hk[kk] = null !== (jk = pG(kk)) && void 0 !== jk ? jk : Xk
        }
        return {
          kinds: Gk,
          shapes: Qk,
          empty: hk,
          inUse: ck,
          ownAltActionMessage: xk,
          placingItems: Hk
        }
      }(), vG
    }

    function uG() {
      return Object.keys(Kk.g).filter((kk => Kk.g[kk].name === kk))
    }

    function DG(kk) {
      var mk;
      const Gk = Kk.g[kk],
        {
          rootName: Qk,
          rot: hk
        } = Gk.meta;
      if (void 0 !== (0, dG.s)(Gk.id) || 0 !== (0, dG.i)(Gk.id)) return Qk;
      const [, ...ck] = (null !== (mk = Gk.rootMetaDesc) && void 0 !== mk ? mk : kk).split("|"), xk = ck.filter((kk => !("meta" === kk || TG.test(kk) || (0, wm.s)(Gk) && /^[nesw]+$/.test(kk) || Dm.g.includes(Qk) && /^[lrud]+$/.test(kk) || PG.s.includes(Qk) && /^(left|right)$/.test(kk))));
      return [Qk, ...xk].map((kk => "fenceGate" === Gk.model && kk === `rot${hk}` ? "rot" + ((hk - 1) % 2 + 1) : kk)).join("|")
    }

    function aG(kk, mk) {
      const {
        kinds: Gk,
        shapes: Qk
      } = SG();
      return Gk[kk] === Gk[mk] || Qk[kk] === Qk[mk]
    }

    function wG(kk) {
      return 1 === SG().empty[kk]
    }

    function EG(kk) {
      return SG().placingItems[kk]
    }

    function YG(kk) {
      return iG.get(Kk.g[kk].meta.rootName)
    }
    var OG = Gk(65897),
      KG = Gk(906);
    class bG {
      constructor(kk) {
        this.api = kk, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(kk) {
        const mk = KG.f.Nj;
        this.chunks = [];
        for (let Gk = 0; Gk < kk.length; Gk += 3) {
          const Qk = Math.floor(kk[Gk] / mk),
            hk = Math.floor(kk[Gk + 1] / mk),
            ck = Math.floor(kk[Gk + 2] / mk);
          this.watches(Qk, hk, ck) || this.chunks.push(Qk, hk, ck)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const kk = performance.now();
        if (kk - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = kk;
        let mk = !1;
        for (let Gk = 0; Gk < this.chunks.length; Gk += 3) {
          const kk = this.api.getChunkVersion(this.chunks[Gk], this.chunks[Gk + 1], this.chunks[Gk + 2]);
          this.versions[Gk / 3] !== kk && (this.versions[Gk / 3] = kk, mk = !0)
        }
        return mk
      }
      watches(kk, mk, Gk) {
        for (let Qk = 0; Qk < this.chunks.length; Qk += 3)
          if (this.chunks[Qk] === kk && this.chunks[Qk + 1] === mk && this.chunks[Qk + 2] === Gk) return !0;
        return !1
      }
    }
    var tG = Gk(65888);

    function BG(kk, mk, Gk, Qk, hk) {
      if (!kk.isBlockInLoadedChunk(mk, Qk - 6, Gk) || !kk.isBlockInLoadedChunk(mk, Qk + 6 + hk, Gk) || !kk.canModifyBlockAt(mk, Qk, Gk)) return NaN;
      let ck = Qk - 1;
      if (0 !== kk.getBlockId(mk, ck, Gk)) {
        for (; ck < Qk + 6 && 0 !== kk.getBlockId(mk, ck + 1, Gk);) ck++;
        return ck
      }
      for (; ck > Qk - 6;)
        if (ck--, 0 !== kk.getBlockId(mk, ck, Gk)) return ck;
      return NaN
    }

    function NG(kk, mk, Gk, Qk, hk) {
      let ck = 0;
      for (let xk = Qk + 1; xk <= Qk + hk; xk++) 0 !== kk.getBlockId(mk, xk, Gk) && ck++;
      return ck
    }

    function WG(kk) {
      const mk = new Map;
      for (const xk of kk) {
        var Gk;
        if (Number.isNaN(xk)) return null;
        mk.set(xk, (null !== (Gk = mk.get(xk)) && void 0 !== Gk ? Gk : 0) + 1)
      }
      let Qk = NaN,
        hk = 0;
      for (const [xk, Hk] of mk)(Hk > hk || Hk === hk && xk < Qk) && (Qk = xk, hk = Hk);
      let ck = 0;
      for (const xk of kk) ck += Math.abs(xk - Qk);
      return ck
    }

    function VG(kk, mk, Gk, Qk) {
      const {
        eye: hk,
        forward: ck,
        tanHalfFovX: xk,
        tanHalfFovY: Hk
      } = kk, [Jk, dk] = function(kk) {
        let [mk, Gk, Qk] = kk;
        const hk = Math.hypot(mk, Qk),
          [ck, xk] = [Qk / hk, -mk / hk];
        return [
          [ck, 0, xk],
          [Gk * xk, Qk * ck - mk * xk, -Gk * ck]
        ]
      }(ck), [Zk, jk] = [mk * xk, Gk * Hk], Mk = ck[0] + Zk * Jk[0] + jk * dk[0], nk = ck[1] + jk * dk[1], ek = ck[2] + Zk * Jk[2] + jk * dk[2], Xk = (Qk - hk[1]) / nk;
      return Xk > 0 && Xk < 1 / 0 ? [hk[0] + Xk * Mk, hk[2] + Xk * ek] : null
    }
    const zG = "plotsBlueprintPlacementChanged",
      AG = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class yG {
      constructor(kk, mk) {
        this.api = kk, this.localPlayerId = mk, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = kk => {
          var mk, Gk, Qk, ck;
          const xk = null !== (mk = null === (Gk = this.placing) || void 0 === Gk ? void 0 : Gk.rotation) && void 0 !== mk ? mk : 0,
            {
              size: Hk
            } = xm(kk, xk),
            Jk = this.api.zC(this.localPlayerId),
            [dk, Zk] = null !== (Qk = null !== (ck = function(kk, mk, Gk, Qk) {
              const [hk, ck, xk] = mk, [Hk, Jk, dk] = [Math.floor(Gk[0]), Math.floor(Gk[1]), Math.floor(Gk[2])], Zk = 6 + Math.max(hk, xk) / 2, [jk, Mk] = [Math.ceil(Zk + hk / 2), Math.ceil(Zk + xk / 2)], [nk, ek] = [Hk - jk, dk - Mk], [Xk, Uk] = [2 * jk + 1, 2 * Mk + 1], gk = new Float64Array(Xk * Uk), lk = new Uint16Array(Xk * Uk);
              for (let Pk = 0; Pk < Xk; Pk++)
                for (let mk = 0; mk < Uk; mk++) {
                  const Gk = BG(kk, nk + Pk, ek + mk, Jk, ck);
                  gk[Pk * Uk + mk] = Gk, Number.isNaN(Gk) || (lk[Pk * Uk + mk] = NG(kk, nk + Pk, ek + mk, Gk, ck))
                }
              const pk = Math.hypot(Qk[0], Qk[2]),
                qk = [];
              let Ck = null,
                Rk = 1 / 0;
              for (let Pk = 0; Pk + hk <= Xk; Pk++)
                for (let kk = 0; kk + xk <= Uk; kk++) {
                  const [mk, ck] = [nk + Pk, ek + kk], [Jk, jk] = [mk + hk / 2 - Gk[0], ck + xk / 2 - Gk[2]], Mk = Math.hypot(Jk, jk);
                  if (Mk > Zk || Hk >= mk - 2 && Hk < mk + hk + 2 && dk >= ck - 2 && dk < ck + xk + 2) continue;
                  qk.length = 0;
                  let Xk = 0;
                  for (let Gk = 0; Gk < hk; Gk++)
                    for (let mk = 0; mk < xk; mk++) qk.push(gk[(Pk + Gk) * Uk + kk + mk]), Xk += lk[(Pk + Gk) * Uk + kk + mk];
                  const Lk = WG(qk);
                  if (null === Lk) continue;
                  const ik = Mk + 3 * (Lk + Xk) + (1 - (0 === pk ? 1 : (Jk * Qk[0] + jk * Qk[2]) / (Mk * pk))) / 2 * 6;
                  ik < Rk && (Rk = ik, Ck = [mk, ck])
                }
              return Ck
            }(this.api, Hk, Jk, this.camera.forward)) && void 0 !== ck ? ck : this.cornerOnTarget(Hk)) && void 0 !== Qk ? Qk : [Math.floor(Jk[0]) + 2, Math.floor(Jk[2])];
          this.placing = {
            id: kk,
            rotation: xk,
            corner: [dk, this.playerLevel(), Zk],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(hk, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: kk,
            rotation: mk,
            corner: Gk
          } = this.placing, hk = Qk[(Qk.indexOf(mk) + 1) % Qk.length], [ck, , xk] = xm(kk, mk).size, [Hk, , Jk] = xm(kk, hk).size;
          this.moveTo(Gk[0] + Math.floor(ck / 2) - Math.floor(Hk / 2), Gk[2] + Math.floor(xk / 2) - Math.floor(Jk / 2), hk)
        }, this.hoverAt = (kk, mk) => {
          this.placing.hover = [kk, mk], this.moveCentreTo(this.camera, kk, mk)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (kk, mk) => {
          const Gk = this.placing,
            {
              eye: Qk,
              forward: hk,
              tanHalfFovX: ck,
              tanHalfFovY: xk
            } = this.camera,
            Hk = {
              eye: [Qk[0], Qk[1], Qk[2]],
              forward: [hk[0], hk[1], hk[2]],
              tanHalfFovX: ck,
              tanHalfFovY: xk
            },
            Jk = Gk.corner[1],
            dk = VG(Hk, kk, mk, Jk);
          Gk.hover = null, Gk.drag = dk && {
            view: Hk,
            ground: dk,
            corner: [Gk.corner[0], Gk.corner[2]],
            level: Jk
          }
        }, this.dragTo = (kk, mk) => {
          const Gk = this.placing.drag,
            Qk = Gk && VG(Gk.view, kk, mk, Gk.level);
          null !== Gk && null !== Qk && this.moveTo(Gk.corner[0] + Math.round(Qk[0] - Gk.ground[0]), Gk.corner[1] + Math.round(Qk[1] - Gk.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const kk = this.view;
          kk.waiting || (kk.blocked ? this.Ij({
            ...kk,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const kk = this.placing,
            {
              id: mk,
              rotation: Gk,
              corner: Qk
            } = kk;
          this.api.sendMessageToServer(hk, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: mk,
            plotsCornerX: Qk[0],
            plotsCornerY: Qk[1],
            plotsCornerZ: Qk[2],
            plotsRotation: Gk
          }), kk.sent = {
            atMs: performance.now(),
            corner: [...Qk],
            rotation: Gk,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(hk, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new bG(kk), this.meshes = new tG.j(kk)
      }
      getView() {
        return this.view
      }
      kM() {
        const kk = this.placing;
        null !== kk && (null !== kk.sent && !kk.sent.timedOut && performance.now() - kk.sent.atMs > um.c ? (kk.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(kk) || this.chunkWatch.changed() || this.view.settled !== FG(kk, this.view.blocked)) && this.update())
      }
      afterRender(kk) {
        ! function(kk, mk) {
          for (let Gk = 0; Gk < 3; Gk++) mk.eye[Gk] = kk.cameraPosition[Gk], mk.forward[Gk] = kk.cameraDirection[Gk];
          mk.tanHalfFovX = kk.tanHalfFovX, mk.tanHalfFovY = kk.tanHalfFovY
        }(kk, this.camera);
        const mk = this.placing;
        null !== mk && null !== mk.hover && this.moveCentreTo(this.camera, mk.hover[0], mk.hover[1])
      }
      fj(kk) {
        const mk = this.placing;
        if (null === mk || null === mk.sent || "active" !== kk[0]) return;
        const {
          sent: Gk
        } = mk, [, Qk, hk, ck, xk, Hk, Jk] = kk;
        hk && Qk === mk.id && Jk === Gk.rotation && ck === Gk.corner[0] && xk === Gk.corner[1] && Hk === Gk.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(kk) {
        let [mk, , Gk] = kk;
        const Qk = this.api.getTargetedBlock();
        if (null === Qk) return null;
        const [hk, , ck] = Qk.position;
        return [hk - Math.floor(mk / 2), ck - Math.floor(Gk / 2)]
      }
      playerLevel() {
        var kk;
        const [mk, Gk, Qk] = this.api.zC(this.localPlayerId);
        if (null !== (kk = this.api.getLocalPlayerMovement()) && void 0 !== kk && kk.onGround) return Math.ceil(Gk - .01);
        const [hk, ck, xk] = [Math.floor(mk), Math.floor(Gk), Math.floor(Qk)];
        for (let Hk = ck; Hk >= ck - 2; Hk--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(hk, Hk, xk))) return Hk + 1;
        return ck
      }
      followPlayerLevel(kk) {
        if (fG(kk)) return !1;
        const mk = this.playerLevel();
        return mk !== kk.corner[1] && (kk.corner[1] = mk, !0)
      }
      moveCentreTo(kk, mk, Gk) {
        const Qk = this.placing,
          hk = VG(kk, mk, Gk, Qk.corner[1]);
        if (null !== hk) {
          const [kk, , mk] = xm(Qk.id, Qk.rotation).size;
          this.moveTo(Math.round(hk[0] - kk / 2), Math.round(hk[1] - mk / 2))
        }
      }
      moveTo(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Qk = this.placing;
        if (fG(Qk)) return;
        const [hk, ck, xk] = Qk.corner;
        if (this.centreOnPlot(hk, xk) && !this.centreOnPlot(kk, mk, Gk))
          if (this.centreOnPlot(kk, xk, Gk)) mk = xk;
          else {
            if (!this.centreOnPlot(hk, mk, Gk)) return;
            kk = hk
          } kk === hk && mk === xk && Gk === Qk.rotation || (Qk.rotation = Gk, Qk.corner = [kk, ck, mk], Qk.moved = !0, Qk.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Qk,
          corner: hk
        } = this.placing, [ck, , xk] = xm(Qk, Gk).size;
        return this.api.canModifyBlockAt(kk + Math.floor(ck / 2), hk[1], mk + Math.floor(xk / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Ij(null)
      }
      update() {
        const {
          id: kk,
          rotation: mk,
          corner: Gk,
          refusals: Qk
        } = this.placing, hk = new tG.h, ck = [];
        let xk = !1,
          Hk = 0;
        for (const {
            offset: jk,
            block: Mk
          }
          of xm(kk, mk).cells) {
          const [kk, mk, Qk] = [Gk[0] + jk[0], Gk[1] + jk[1], Gk[2] + jk[2]];
          ck.push(kk, mk, Qk);
          const Jk = !this.api.canModifyBlockAt(kk, mk, Qk),
            dk = this.api.getBlockId(kk, mk, Qk),
            Zk = !wG(dk) && !aG(this.api.blockNameToBlockId(Mk), dk);
          xk ||= Jk, Hk += Zk ? 1 : 0, Jk || Zk ? hk.add(kk, mk, Qk, tG.c, tG.b) : hk.add(kk, mk, Qk, YG(Mk), AG, (0, OG.g)(Mk))
        }
        this.chunkWatch.watch(ck), this.meshes.show(hk.toArray());
        const Jk = this.view,
          dk = fG(this.placing),
          Zk = FG(this.placing, xk);
        (null === Jk || void 0 === Jk ? void 0 : Jk.id) === kk && Jk.blocked === xk && Jk.toClear === Hk && Jk.waiting === dk && Jk.refusals === Qk && Jk.settled === Zk || this.Ij({
          id: kk,
          blocked: xk,
          toClear: Hk,
          waiting: dk,
          refusals: Qk,
          settled: Zk
        })
      }
      Ij(kk) {
        this.view = kk, Pk.l.Ij(zG, kk, !0)
      }
    }

    function FG(kk, mk) {
      let {
        moved: Gk,
        stillSinceMs: Qk
      } = kk;
      return !mk && performance.now() - Qk >= (Gk ? 1500 : 6e3)
    }

    function fG(kk) {
      let {
        sent: mk
      } = kk;
      return null !== mk && !mk.timedOut
    }
    var rG = Gk(6946);
    class sG {
      constructor(kk) {
        this.placement = kk, this.press = null
      }
      down(kk) {
        if (null !== this.press) return !1;
        const {
          id: mk,
          mouse: Gk,
          x: Qk,
          y: hk,
          atMs: ck
        } = kk;
        return this.press = {
          id: mk,
          mouse: Gk,
          x: Qk,
          y: hk,
          atMs: ck,
          moved: !1
        }, Gk || this.placement.beginDrag(kk.ndcX, kk.ndcY), !0
      }
      move(kk) {
        const mk = this.press;
        null !== mk && mk.id === kk.id && (mk.moved ||= Math.hypot(kk.x - mk.x, kk.y - mk.y) > 8), kk.mouse ? this.placement.hoverAt(kk.ndcX, kk.ndcY) : (null === mk || void 0 === mk ? void 0 : mk.id) === kk.id && this.placement.dragTo(kk.ndcX, kk.ndcY)
      }
      up(kk) {
        const mk = this.press;
        (null === mk || void 0 === mk ? void 0 : mk.id) === kk.id && (this.move(kk), this.end(), !mk.moved && (mk.mouse || kk.atMs - mk.atMs <= 250) && this.placement.tap())
      }
      cancel(kk) {
        var mk;
        (null === (mk = this.press) || void 0 === mk ? void 0 : mk.id) === kk && this.end()
      }
      leave(kk) {
        let {
          id: mk,
          mouse: Gk
        } = kk;
        Gk && this.placement.endHover(), this.cancel(mk)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const kQ = "PlotsPlacementLayer";

    function mQ(kk) {
      let {
        placement: mk
      } = kk;
      return null === (0, Jk.k)(zG, mk.getView()) ? null : (0, Ek.jsx)(GQ, {
        placement: mk
      })
    }

    function GQ(kk) {
      let {
        placement: mk
      } = kk;
      (0, rG.e)(!0, !0, kQ);
      const Gk = (0, ck.useMemo)((() => new sG(mk)), [mk]);
      return (0, Ek.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: kk => {
          "mouse" === kk.pointerType && 0 !== kk.button || !Gk.down(QQ(kk)) || kk.currentTarget.setPointerCapture(kk.pointerId)
        },
        onPointerMove: kk => {
          Gk.move(QQ(kk))
        },
        onPointerUp: kk => {
          Gk.up(QQ(kk))
        },
        onPointerCancel: kk => {
          Gk.cancel(kk.pointerId)
        },
        onLostPointerCapture: kk => {
          Gk.cancel(kk.pointerId)
        },
        onPointerLeave: kk => {
          Gk.leave(QQ(kk))
        },
        "aria-hidden": !0
      })
    }

    function QQ(kk) {
      const {
        left: mk,
        top: Gk,
        width: Qk,
        height: hk
      } = kk.currentTarget.getBoundingClientRect();
      return {
        id: kk.pointerId,
        mouse: "mouse" === kk.pointerType,
        x: kk.clientX,
        y: kk.clientY,
        ndcX: (kk.clientX - mk) / Qk * 2 - 1,
        ndcY: 1 - (kk.clientY - Gk) / hk * 2,
        atMs: kk.timeStamp
      }
    }

    function hQ() {
      return (0, Tm.v)().some((kk => kk !== Tm.h && kk !== kQ))
    }
    const cQ = 2500;

    function xQ(kk) {
      let {
        hud: mk,
        guide: Gk,
        tracker: Qk,
        placement: hk,
        children: xk
      } = kk;
      const {
        t: jk
      } = (0, Zk.F)(), {
        isTouchScreen: Mk
      } = (0, Hk.o)(["isTouchScreen"]), nk = (0, Jk.k)(Mm, mk.getGuide()), ek = (0, Jk.k)(jm, mk.getPlot()), Xk = (0, Jk.k)(Hm, Qk.get()), Uk = function(kk) {
        const {
          loadingOverlayVisible: mk
        } = (0, Hk.o)(["loadingOverlayVisible"]), Gk = (0, im.j)(), Qk = (0, Sm.e)(), [hk, xk] = (0, ck.useState)(hQ);
        (0, ck.useEffect)((() => {
          const kk = () => {
            xk(hQ())
          };
          kk();
          const mk = (0, Tm.u)(kk),
            Gk = (0, Tm.s)(kk);
          return () => {
            mk(), Gk()
          }
        }), []);
        const dk = (0, Jk.k)(zG, kk.getView()),
          Zk = "clientGame" === (0, Im.p)(Gk);
        return {
          hudHidden: Qk || mk,
          journalOpen: Zk,
          covered: hk || Gk.length > 0 && !Zk,
          placing: null === dk ? null : dk.settled ? "placeBuild" : "placeSpot"
        }
      }(hk), gk = function(kk, mk, Gk) {
        return "none" === kk[0] || Gk.hudHidden || Gk.journalOpen || Gk.covered ? null : null !== Gk.placing ? Gk.placing : null !== mk ? "build" : "choose" === kk[1] ? "openJournal" : null
      }(nk, null === Xk ? null : Xk.id, Uk), lk = function() {
        const [kk, mk] = (0, ck.useState)(null), [Gk, Qk] = (0, ck.useState)(!1);
        return (0, Jk.h)(nm, (() => {
          mk(performance.now())
        })), (0, ck.useEffect)((() => {
          if (null === kk) return;
          const mk = window.setTimeout((() => {
              Qk(!0)
            }), cQ),
            Gk = window.setTimeout((() => {
              Qk(!1)
            }), 7500);
          return () => {
            window.clearTimeout(mk), window.clearTimeout(Gk)
          }
        }), [kk]), Gk
      }() && !Uk.hudHidden && !Uk.covered && !Uk.journalOpen && null === Uk.placing, [pk, qk] = (0, ck.useState)(!1);
      (0, ck.useEffect)((() => {
        Uk.journalOpen && qk(!0)
      }), [Uk.journalOpen]);
      const [Ck, Pk] = (0, ck.useState)(null), [Lk, ik] = (0, ck.useState)(null), [Ik, Tk] = (0, ck.useState)(null), vk = (0, ck.useMemo)((() => ({
        hint: gk,
        journalRef: Pk,
        placementCardRef: ik,
        buildRef: Tk
      })), [gk]), Sk = "plot" === ek[0] && "own" === ek[5], uk = Mk && !pk && Sk ? {
        onSkip: Gk.skip
      } : null;
      return (0, Ek.jsxs)(Rk.Provider, {
        value: vk,
        children: [xk, "openJournal" === gk && null !== Ck && (0, Ek.jsx)(qm, {
          target: Ck,
          placement: "left",
          spotlight: uk,
          children: Mk ? jk("plotsGame:guideOpenJournal") : jk("plotsGame:guideOpenJournalKeys", {
            key: (0, dk.o)(Yk)
          })
        }), "placeSpot" === gk && null !== Lk && (0, Ek.jsxs)(Ek.Fragment, {
          children: [Mk && (0, Ek.jsx)(Lm, {}), (0, Ek.jsx)(qm, {
            target: Lk,
            placement: "top",
            children: jk(Mk ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === gk && null !== Ik && null !== Lk && (0, Ek.jsx)(qm, {
          target: Mk ? Ik : Lk,
          placement: "top",
          children: jk(Mk ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === gk && null !== Xk && (0, Ek.jsx)(Rm, {
          progress: Xk,
          guide: Gk
        }), lk && null !== Ck && (0, Ek.jsx)(qm, {
          target: Ck,
          placement: "left",
          children: jk("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var HQ = Gk(65519),
      JQ = Gk(65526);
    class dQ {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.nextCell = Gk, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = kk => {
          this.hand = kk
        }
      }
      afterRender(kk) {
        const mk = this.hand;
        if (null === mk) return;
        const Gk = this.nextCell.get();
        if (null === Gk) return void(0, HQ.g)(mk, !0);
        const Qk = (0, JQ.b)(mk, kk, this.api.getPositionView(this.localPlayerId), Gk, 1, 40);
        null !== Qk && (0, HQ.d)(mk, Math.round(100 * Qk.x) / 100, Math.round(100 * Qk.y) / 100)
      }
    }
    var ZQ = Gk(1913),
      jQ = Gk(6948),
      MQ = Gk(1111);
    const nQ = {
        farm_hut: Gk.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Gk.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Gk.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Gk.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Gk.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Gk.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Gk.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Gk.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Gk.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Gk.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Gk.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Gk.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      eQ = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      XQ = ["market_stand", "rusticHome_tent", "farm_hut"].map((kk => ({
        id: kk,
        blocks: xm(kk, 0).cells.length
      }))).sort(((kk, mk) => kk.blocks - mk.blocks)).map(((kk, mk) => ({
        ...kk,
        effortKey: eQ[mk]
      })));

    function UQ(kk) {
      let {
        onBuild: mk
      } = kk;
      const {
        t: Gk
      } = (0, Zk.F)();
      return (0, Ek.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ek.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ek.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Gk("plotsGame:guidePickTitle")
          }), (0, Ek.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ek.jsx)("img", {
              src: Um,
              alt: "",
              draggable: !1
            }), Gk("plotsGame:guidePickNote")]
          }), (0, Ek.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: XQ.map((kk => {
              let {
                id: Qk,
                blocks: hk,
                effortKey: ck
              } = kk;
              return (0, Ek.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ek.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    mk(Qk)
                  },
                  children: (0, Ek.jsx)("img", {
                    src: nQ[Qk],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ek.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ek.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ek.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Gk(Tk(Qk).displayName.translationKey)
                    }), (0, Ek.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Gk(ck)
                    }), (0, Ek.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Gk("plotsGame:journalBlocks", {
                        blocks: String(hk)
                      })
                    })]
                  }), (0, Ek.jsx)(ZQ.k, {
                    onClick: () => {
                      mk(Qk)
                    },
                    children: Gk("plotsGame:placementBuild")
                  })]
                })]
              }, Qk)
            }))
          })]
        })
      })
    }

    function gQ(kk) {
      let {
        direction: mk,
        disabled: Gk,
        onTurn: Qk
      } = kk;
      const {
        t: hk
      } = (0, Zk.F)();
      return (0, Ek.jsx)("div", {
        className: Mk()("PlotsJournalArrow", mk),
        children: (0, Ek.jsx)(ZQ.d, {
          disabled: Gk,
          ariaLabel: hk("Forward" === mk ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Qk(mk)
          },
          children: (0, Ek.jsx)(Uk.c, {
            name: "angle-up"
          })
        })
      })
    }
    var lQ = Gk(5766);
    const pQ = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qQ(kk) {
      let {
        page: mk,
        building: Gk,
        onBuild: Qk,
        onPutAway: hk
      } = kk;
      const {
        t: ck
      } = (0, Zk.F)(), {
        displayName: xk,
        tier: Hk
      } = Tk(mk.id), Jk = xm(mk.id, 0).cells.length, dk = "locked" === mk.state, jk = Gk ? ZQ.d : ZQ.k;
      return (0, Ek.jsxs)("article", {
        className: Mk()("PlotsJournalPage", {
          Locked: dk
        }),
        children: [(0, Ek.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: ck(xk.translationKey)
        }), (0, Ek.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [ck(pQ[Hk]), " \xb7 ", ck("plotsGame:journalBlocks", {
            blocks: String(Jk)
          })]
        }), (0, Ek.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Ik.map((kk => (0, Ek.jsx)("img", {
            className: Mk()({
              Shown: kk === mk.id
            }),
            src: nQ[kk],
            alt: "",
            draggable: !1
          }, kk))), "completed" === mk.state && (0, Ek.jsx)("span", {
            className: "PlotsJournalStamp",
            children: ck("plotsGame:journalBuilt")
          }), dk && (0, Ek.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ek.jsx)(Uk.c, {
              name: "lock"
            })
          })]
        }), null !== mk.note && (0, Ek.jsx)("p", {
          className: "PlotsJournalNote",
          children: ck(mk.note)
        }), (0, Ek.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === mk.state && (0, Ek.jsx)("p", {
            className: "PlotsJournalHint",
            children: ck("plotsGame:journalLocked", {
              name: ck(Tk(mk.unlockedBy).displayName.translationKey)
            })
          }), mk.active && (0, Ek.jsxs)(Ek.Fragment, {
            children: [(0, Ek.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: ck("plotsGame:journalBuilding")
            }), (0, Ek.jsx)(ZQ.f, {
              onClick: hk,
              children: ck("plotsGame:journalPutAway")
            })]
          }), !dk && !mk.active && (0, Ek.jsx)(jk, {
            onClick: () => {
              Qk(mk.id)
            },
            children: ck("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function CQ(kk) {
      let {
        className: mk,
        page: Gk,
        hidden: Qk,
        building: hk,
        journal: xk
      } = kk;
      const Hk = (0, ck.useRef)(null);
      return (0, lQ.e)(Hk, Qk), (0, Ek.jsxs)("div", {
        ref: Hk,
        className: Mk()("PlotsJournalSide", mk),
        children: [void 0 !== Gk && (0, Ek.jsx)(qQ, {
          page: Gk,
          building: hk,
          onBuild: xk.build,
          onPutAway: xk.putAway
        }), void 0 === Gk && (0, Ek.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var oQ = Gk(2542);

    function RQ(kk) {
      return Math.cos((0, oQ.j)(kk))
    }

    function PQ(kk) {
      return (0, oQ.s)(Math.acos(PG.d.clamp(kk, -1, 1)))
    }

    function LQ(kk, mk, Gk, Qk, hk) {
      const ck = Math.abs(mk - kk),
        xk = (0, oQ.s)(hk / (Gk * Math.abs(Math.sin((0, oQ.j)(kk))))),
        Hk = 450 * Math.min(1, ck / Qk),
        Jk = xk > 0 ? 3 * ck / xk : 1 / 0;
      return Math.round(Math.max(120, Math.min(Hk, Jk)))
    }
    class iQ {
      constructor() {
        this.samples = []
      }
      add(kk, mk) {
        for (this.samples.push({
            x: kk,
            at: mk
          }); mk - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const kk = this.samples[0],
          mk = this.samples[this.samples.length - 1];
        return mk.at > kk.at ? (mk.x - kk.x) / (mk.at - kk.at) : 0
      }
    }
    var IQ = Gk(4513);

    function TQ(kk) {
      return PQ(new DOMMatrixReadOnly(getComputedStyle(kk).transform).m11)
    }

    function vQ(kk, mk) {
      kk.style.transform = `rotateY(${-mk}deg)`, kk.classList.add("Turning")
    }

    function SQ(kk, mk, Gk) {
      const [Qk, hk] = (0, ck.useState)(Gk), xk = (0, ck.useRef)(null), Hk = (0, ck.useRef)(null), Jk = (0, ck.useRef)({
        Forward: null,
        Back: null
      }), dk = mk ? 2 : 1, Zk = mk ? 180 : 90, jk = Qk - Qk % dk, Mk = jk > 0, nk = jk + dk < kk, ek = (0, ck.useCallback)((() => {
        const kk = Hk.current;
        return null === kk ? jk : (Hk.current = null, kk.animation.cancel(), (mk = Jk.current[kk.direction]).style.transform = "", mk.classList.remove("Turning"), null === kk.next ? jk : (hk(kk.next), kk.next));
        var mk
      }), [jk]), Xk = (0, ck.useCallback)(((kk, mk, Gk, Qk) => {
        const hk = Jk.current[kk],
          ck = TQ(hk),
          xk = mk === ("Forward" === kk) ? Zk : 0;
        vQ(hk, xk);
        const jk = hk.animate([{
          transform: `rotateY(${-ck}deg)`
        }, {
          transform: `rotateY(${-xk}deg)`
        }], {
          duration: (0, IQ.c)() ? 0 : LQ(ck, xk, hk.offsetWidth, Zk, xk > ck ? -Gk : Gk),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Hk.current = {
          direction: kk,
          animation: jk,
          next: mk ? Qk + ("Forward" === kk ? dk : -dk) : null
        }, jk.onfinish = () => {
          var kk;
          (null === (kk = Hk.current) || void 0 === kk ? void 0 : kk.animation) === jk && ek()
        }
      }), [dk, Zk, ek]), Uk = (0, ck.useCallback)((mk => {
        if (null !== xk.current) return;
        const Gk = ek();
        ("Forward" === mk ? Gk + dk < kk : Gk > 0) && Xk(mk, !0, 0, Gk)
      }), [ek, Xk, dk, kk]);
      (0, ck.useEffect)((() => () => {
        var kk;
        null === (kk = Hk.current) || void 0 === kk || kk.animation.cancel()
      }), []), (0, ck.useEffect)((() => {
        const kk = kk => {
          var mk;
          kk.pointerId !== (null === (mk = xk.current) || void 0 === mk ? void 0 : mk.pointerId) || xk.current.following || (xk.current = null)
        };
        return window.addEventListener("pointerup", kk), () => {
          window.removeEventListener("pointerup", kk)
        }
      }), []);
      const gk = (kk, mk, Gk) => {
          const Qk = function(kk, mk, Gk, Qk) {
            return (kk < 0 ? Gk : Qk) ? PG.d.clampAbs(kk, mk) : Math.sign(kk) * mk * (1 - 1 / (.55 * Math.abs(kk) / mk + 1))
          }(kk.base + Gk, dk * kk.width, nk, Mk);
          return "Forward" === mk ? Math.min(Qk, 0) : Math.max(Qk, 0)
        },
        lk = (kk, mk) => {
          const Gk = xk.current;
          if (xk.current = null, null === Gk.direction) return;
          Gk.speed.add(kk, mk);
          const Qk = Gk.speed.get(),
            hk = gk(Gk, Gk.direction, kk - Gk.x);
          Xk(Gk.direction, null !== function(kk, mk, Gk, Qk, hk) {
            if (Math.abs(mk) >= .3 ? Math.sign(mk) !== Math.sign(kk) : Math.abs(kk) < .5 * Gk) return null;
            const ck = kk < 0 ? "Forward" : "Back";
            return ("Forward" === ck ? Qk : hk) ? ck : null
          }(hk, Qk, dk * Gk.width, nk, Mk), Qk, jk)
        },
        pk = {
          onPointerDown: kk => {
            var mk;
            if (!kk.isPrimary || 0 !== kk.button || null !== Hk.current && null !== kk.target.closest("button")) return;
            const Gk = new iQ;
            Gk.add(kk.clientX, kk.timeStamp);
            const Qk = Jk.current.Forward.offsetWidth,
              hk = Hk.current;
            Hk.current = null;
            let ck = 0;
            if (null !== hk) {
              const mk = Jk.current[hk.direction],
                Gk = TQ(mk);
              hk.animation.cancel(), vQ(mk, Gk), ck = function(kk, mk, Gk, Qk) {
                return (kk < 0 ? Gk : Qk) ? kk : Math.sign(kk) * mk * (1 / (1 - Math.min(Math.abs(kk) / mk, .99)) - 1) / .55
              }(function(kk, mk, Gk, Qk) {
                return Gk * (RQ(mk) - RQ("Forward" === kk ? 0 : Qk))
              }(hk.direction, Gk, Qk, Zk), dk * Qk, nk, Mk), kk.currentTarget.setPointerCapture(kk.pointerId)
            }
            xk.current = {
              pointerId: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              base: ck,
              width: Qk,
              following: null !== hk,
              direction: null !== (mk = null === hk || void 0 === hk ? void 0 : hk.direction) && void 0 !== mk ? mk : null,
              speed: Gk
            }
          },
          onPointerMove: kk => {
            const mk = xk.current;
            if (null === mk || kk.pointerId !== mk.pointerId) return;
            if (0 === kk.buttons) return void lk(kk.clientX, kk.timeStamp);
            const Gk = kk.clientX - mk.x;
            !mk.following && function(kk, mk) {
              return Math.abs(kk) > 8 && Math.abs(kk) > Math.abs(mk)
            }(Gk, kk.clientY - mk.y) && (mk.following = !0, mk.direction = Gk < 0 ? "Forward" : "Back", kk.currentTarget.setPointerCapture(kk.pointerId)), null !== mk.direction && (mk.speed.add(kk.clientX, kk.timeStamp), vQ(Jk.current[mk.direction], function(kk, mk, Gk, Qk) {
              const hk = Gk * RQ("Forward" === kk ? 0 : Qk) + mk;
              return PG.d.clamp(PQ(hk / Gk), 0, Qk)
            }(mk.direction, gk(mk, mk.direction, Gk), mk.width, Zk)))
          },
          onPointerUp: kk => {
            var mk;
            kk.pointerId === (null === (mk = xk.current) || void 0 === mk ? void 0 : mk.pointerId) && lk(kk.clientX, kk.timeStamp)
          },
          onPointerCancel: kk => {
            const mk = xk.current;
            kk.pointerId === (null === mk || void 0 === mk ? void 0 : mk.pointerId) && (xk.current = null, null !== mk.direction && Xk(mk.direction, !1, 0, jk))
          }
        };
      return {
        first: jk,
        step: dk,
        canGoBack: Mk,
        canGoForward: nk,
        turnPage: Uk,
        leaves: Jk,
        pagesHandlers: pk
      }
    }

    function uQ(kk, mk) {
      return kk > mk && kk >= 600
    }

    function DQ(kk) {
      let {
        journal: mk,
        hud: Gk,
        guide: Qk
      } = kk;
      const {
        t: hk
      } = (0, Zk.F)(), Hk = (0, Jk.k)(ak, mk.getPages()), dk = (0, Jk.k)(Mm, Gk.getGuide()), jk = Hk.find((kk => kk.active)), nk = (ek = dk, Xk = void 0 === jk ? null : jk.id, "active" === ek[0] && null === Xk);
      var ek, Xk;
      const Uk = (0, MQ.i)(uQ),
        {
          first: gk,
          step: lk,
          canGoBack: Ck,
          canGoForward: Rk,
          turnPage: Pk,
          leaves: Lk,
          pagesHandlers: ik
        } = SQ(Hk.length, Uk, (() => function(kk) {
          const mk = kk.findIndex((kk => kk.active));
          return -1 !== mk ? mk : Math.max(0, kk.findIndex((kk => "open" === kk.state)))
        }(Hk)));
      (0, ck.useEffect)((() => {
        mk.onOpened()
      }), [mk]), (0, pk.e)((kk => !nk && ("ArrowLeft" === kk.code || "ArrowRight" === kk.code) && !(0, qk.isTypingInInput)()), (kk => {
        kk.stopPropagation(), Pk("ArrowLeft" === kk.code ? "Back" : "Forward")
      }));
      const Ik = void 0 !== jk,
        Tk = (kk, Gk, Qk) => (0, Ek.jsx)(CQ, {
          className: kk,
          page: Gk >= 0 && Gk < Hk.length ? Hk[Gk] : void 0,
          hidden: Qk,
          building: Ik,
          journal: mk
        });
      return (0, Ek.jsx)(jQ.b, {
        close: xk.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Ek.jsxs)("section", {
          className: Mk()("PlotsJournal", {
            Spread: Uk
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": hk("plotsGame:journalTitle"),
          children: [(0, Ek.jsx)(ZQ.g, {
            className: "PlotsJournalClose",
            onClick: xk.r
          }), "active" === dk[0] && (0, Ek.jsx)(pm, {
            className: "PlotsJournalGuideSkip",
            onSkip: Qk.skip
          }), nk && (0, Ek.jsx)(UQ, {
            onBuild: mk.build
          }), !nk && (0, Ek.jsx)(gQ, {
            direction: "Back",
            disabled: !Ck,
            onTurn: Pk
          }), (0, Ek.jsx)("div", {
            hidden: nk,
            className: "PlotsJournalBookPages",
            ...ik,
            children: (0, Ek.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Uk && Tk("Left", gk - 2, !0), Tk("Right", gk + 2 * lk - 1, !0), (0, Ek.jsxs)("div", {
                ref: kk => {
                  Lk.current.Back = kk
                },
                className: "PlotsJournalLeaf Back",
                children: [Tk("Recto", gk - 1, !0), Uk && Tk("Verso", gk, !1)]
              }), (0, Ek.jsxs)("div", {
                ref: kk => {
                  Lk.current.Forward = kk
                },
                className: "PlotsJournalLeaf Forward",
                children: [Tk("Recto", gk + lk - 1, !1), Uk && Tk("Verso", gk + lk, !0)]
              })]
            })
          }), !nk && (0, Ek.jsx)(gQ, {
            direction: "Forward",
            disabled: !Rk,
            onTurn: Pk
          })]
        })
      })
    }

    function aQ(kk, mk, Gk, Qk, hk) {
      const ck = Math.hypot(...mk.dir);
      if (!Number.isFinite(ck) || 0 === ck) return -1;
      const {
        from: xk,
        reach: Hk,
        solid: Jk
      } = mk, dk = [mk.dir[0] / ck, mk.dir[1] / ck, mk.dir[2] / ck], Zk = null === Jk ? Hk : Math.min(Hk, function(kk, mk, Gk) {
        const Qk = wQ(kk, mk, Gk);
        if (Qk !== 1 / 0) return Qk;
        return (Gk[0] + .5 - kk[0]) * mk[0] + (Gk[1] + .5 - kk[1]) * mk[1] + (Gk[2] + .5 - kk[2]) * mk[2]
      }(xk, dk, Jk) + .75);
      let jk = -1,
        Mk = 1 / 0,
        nk = 1 / 0;
      for (let ek = 0; ek < kk.length; ek += 4) {
        const mk = [kk[ek], kk[ek + 1], kk[ek + 2]],
          ck = hk(ek) ? Hk : Zk;
        let Jk = -1,
          Xk = wQ(xk, dk, mk);
        if (Xk > ck) {
          const kk = [mk[0] + .5 - xk[0], mk[1] + .5 - xk[1], mk[2] + .5 - xk[2]];
          if (Xk = kk[0] * dk[0] + kk[1] * dk[1] + kk[2] * dk[2], Xk <= 0 || Xk > ck) continue;
          if (Jk = Math.hypot(kk[0] - Xk * dk[0], kk[1] - Xk * dk[1], kk[2] - Xk * dk[2]), Jk > .7 || !Qk(ek)) continue
        }(Jk < Mk || Jk === Mk && Xk < nk) && Gk(ek) && (jk = ek, Mk = Jk, nk = Xk)
      }
      return jk
    }

    function wQ(kk, mk, Gk) {
      let Qk = 0,
        hk = 1 / 0;
      for (let ck = 0; ck < 3; ck++) {
        const xk = Gk[ck] - kk[ck];
        if (0 === mk[ck]) {
          if (xk > 0 || xk + 1 < 0) return 1 / 0;
          continue
        }
        const Hk = xk / mk[ck],
          Jk = (xk + 1) / mk[ck];
        Qk = Math.max(Qk, Math.min(Hk, Jk)), hk = Math.min(hk, Math.max(Hk, Jk))
      }
      return Qk <= hk ? Qk : 1 / 0
    }
    var EQ = Gk(42598),
      YQ = Gk(65314),
      OQ = Gk(65323);
    const KQ = [1, 1, 1];
    class bQ {
      constructor(kk) {
        this.api = kk, this.meshes = null, this.shown = null
      }
      show(kk) {
        if (!(0, EQ.h)(kk, this.shown))
          if (this.shown = null === kk ? null : [kk[0], kk[1], kk[2]], null !== this.meshes)
            for (const mk of this.meshes) this.api.setGameMesh(mk, null === kk ? {
              visible: !1
            } : {
              anchor: kk,
              visible: !0
            });
          else if (null !== kk) {
          const mk = [YQ.f, YQ.f, YQ.f, 0, 0, 0];
          this.meshes = [this.build([mk], YQ.g, kk), this.build((0, YQ.b)(), YQ.n, kk)]
        }
      }
      dispose() {
        for (const mk of null !== (kk = this.meshes) && void 0 !== kk ? kk : []) {
          var kk;
          this.api.disposeGameMesh(mk)
        }
        this.meshes = null, this.shown = null
      }
      build(kk, mk, Gk) {
        return (0, OQ.p)(this.api, kk, {
          rgb: KQ,
          alpha: mk,
          onTop: !0
        }, Gk)
      }
    }

    function tQ(kk, mk) {
      const Gk = KG.f.de / 2;
      return kk[0] < mk[0] + Gk && kk[0] + 1 > mk[0] - Gk && kk[1] < mk[1] + KG.f.Ze && kk[1] + 1 > mk[1] && kk[2] < mk[2] + Gk && kk[2] + 1 > mk[2] - Gk
    }

    function BQ(kk, mk) {
      return kk.getClientOption(mk, "blockReach") + 1
    }
    class NQ {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.foreseen = Gk, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(kk) {
        this.cells = kk
      }
      playerMoved() {
        return WQ(this.api.getPositionView(this.localPlayerId)).some(((kk, mk) => kk !== this.playerCells[mk]))
      }
      Ue(kk) {
        const mk = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...WQ(mk)), this.next = this.pickFrom(null === kk ? [mk[0], mk[1] + 1, mk[2]] : (0, EQ.d)(kk), (() => !1)), this.next
      }
      pickFrom(kk, mk) {
        const Gk = this.api.getPositionView(this.localPlayerId),
          Qk = [Gk[0], Gk[1] + KG.f.Ze * KG.f.playerEyeToHeightRatio, Gk[2]],
          hk = BQ(this.api, this.localPlayerId),
          {
            cells: ck
          } = this,
          xk = kk => [ck[kk], ck[kk + 1], ck[kk + 2]],
          Hk = function(kk, mk, Gk, Qk, hk, ck) {
            let xk = -1,
              Hk = -1,
              Jk = 1 / 0;
            for (let dk = 0; dk < kk.length; dk += mk) {
              const mk = (ck(dk) ? 2 : 0) + (Qk(dk) ? 1 : 0);
              if (mk < Hk || hk(dk)) continue;
              const Zk = (kk[dk] + .5 - Gk[0]) ** 2 + (kk[dk + 1] + .5 - Gk[1]) ** 2 + (kk[dk + 2] + .5 - Gk[2]) ** 2;
              (mk > Hk || Zk < Jk) && (xk = dk, Hk = mk, Jk = Zk)
            }
            return xk
          }(ck, 4, kk, (kk => 1 === ck[kk + 3]), (kk => {
            const Qk = xk(kk);
            return tQ(Qk, Gk) || this.foreseen.has(Qk.join()) || mk(Qk)
          }), (kk => function(kk, mk, Gk) {
            return (mk[0] + .5 - kk[0]) ** 2 + (mk[1] + .5 - kk[1]) ** 2 + (mk[2] + .5 - kk[2]) ** 2 <= Gk ** 2
          }(Qk, xk(kk), hk)));
        return -1 === Hk ? null : xk(Hk)
      }
    }

    function WQ(kk) {
      let [mk, Gk, Qk] = kk;
      const hk = KG.f.de / 2;
      return [Math.floor(mk), Math.floor(Gk), Math.floor(Qk), Math.floor(mk - hk), Math.floor(mk + hk), Math.floor(Gk + KG.f.Ze), Math.floor(Qk - hk), Math.floor(Qk + hk)]
    }
    class VQ {
      constructor(kk, mk, Gk) {
        this.api = kk, this.localPlayerId = mk, this.pickNext = Gk, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(kk) {
        const [mk, , Gk] = kk.cameraDirection, Qk = Math.hypot(mk, Gk);
        Qk > .001 && (this.heading = [mk / Qk, Gk / Qk])
      }
      tapped(kk, mk, Gk) {
        const Qk = BQ(this.api, this.localPlayerId),
          {
            origin: hk,
            direction: ck
          } = this.api.getActionRay(),
          xk = [...hk],
          Hk = [
            [xk, [xk[0] + ck[0] * Qk, xk[1] + ck[1] * Qk, xk[2] + ck[2] * Qk]]
          ];
        null !== kk && Hk.push([xk, (0, EQ.d)(kk)]), this.tap = {
          lines: Hk,
          next: mk,
          ms: Gk
        }
      }
      filled(kk, mk) {
        this.tap = null, this.turnFrom(kk, mk), this.retry(mk)
      }
      arrived(kk, mk) {
        const {
          tap: Gk
        } = this;
        if (null === Gk || mk - Gk.ms > 1500) return null;
        const Qk = (0, EQ.d)(kk);
        return (0, EQ.h)(Gk.next, kk) || Gk.lines.some((kk => {
          let [mk, Gk] = kk;
          return function(kk, mk, Gk) {
            const Qk = [Gk[0] - mk[0], Gk[1] - mk[1], Gk[2] - mk[2]],
              hk = [kk[0] - mk[0], kk[1] - mk[1], kk[2] - mk[2]],
              ck = Qk[0] ** 2 + Qk[1] ** 2 + Qk[2] ** 2,
              xk = 0 === ck ? 0 : Math.min(1, Math.max(0, (hk[0] * Qk[0] + hk[1] * Qk[1] + hk[2] * Qk[2]) / ck));
            return Math.hypot(hk[0] - Qk[0] * xk, hk[1] - Qk[1] * xk, hk[2] - Qk[2] * xk)
          }(Qk, mk, Gk) <= .9
        })) ? (this.tap = null, this.turnFrom(kk, mk), Gk.ms) : null
      }
      turnFrom(kk, mk) {
        this.pending = {
          from: kk,
          ms: mk,
          turnMs: Math.max(50, Math.min(250, mk - this.lastFillMs))
        }, this.lastFillMs = mk
      }
      retry(kk) {
        const {
          pending: mk
        } = this;
        if (null === mk) return;
        if (kk - mk.ms > 1500) return void(this.pending = null);
        const Gk = this.pickNext((0, EQ.d)(mk.from), (kk => (0, EQ.h)(kk, mk.from)));
        if (null === Gk) return;
        this.pending = null;
        const {
          turning: Qk
        } = this;
        if (null !== Qk && kk < Qk.endMs && (0, EQ.h)(Qk.to, Gk)) return;
        const hk = this.api.getActionRay().origin,
          ck = [Gk[0] + .5 - hk[0], Gk[1] + .5 - hk[1], Gk[2] + .5 - hk[2]],
          xk = Math.hypot(ck[0], ck[2]);
        if (xk < .3) {
          const kk = Math.max(xk, .001);
          ck[0] = this.heading[0] * kk, ck[2] = this.heading[1] * kk
        }
        this.api.turnCamera(ck, mk.turnMs), this.turning = {
          to: Gk,
          endMs: kk + mk.turnMs
        }
      }
    }
    class zQ {
      constructor(kk, mk, Gk, Qk) {
        this.api = kk, this.localPlayerId = mk, this.juice = Gk, this.tracker = Qk, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new bG(kk), this.meshes = new tG.j(kk), this.outline = new bQ(kk), this.nextCell = new NQ(kk, mk, this.foreseen), this.turn = new VQ(kk, mk, ((kk, mk) => this.nextCell.pickFrom(kk, mk)))
      }
      fj(kk) {
        const mk = "active" === kk[0] ? `${kk[1]}|${kk[3]}|${kk[4]}|${kk[5]}|${kk[6]}` : "";
        if ("active" !== kk[0]) "built" === kk[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Gk, Qk, hk, ck] = kk;
          mk !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Gk) : Gk === this.layerY ? this.burstUnlisted(Qk) : Gk > this.layerY && this.finishLayer(Gk), this.layerY = Gk, this.layerCells.has(Gk) || this.layerCells.set(Gk, Qk.filter(AQ)), this.ghostCells = Qk, this.palette = hk, this.occupiedCells = ck
        }
        mk !== this.blueprint && (this.tracker.show("active" === kk[0] && kk[2] ? {
          id: kk[1],
          y: kk[4]
        } : null), this.blueprint = mk, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((kk => this.api.blockNameToBlockId(kk))), this.chunkWatch.watch([...this.ghostCells.filter(AQ), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(kk) {
        this.burstUnlisted([]), kk > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = kk)
      }
      kM() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const kk = performance.now();
        let mk = !1;
        for (const [Qk, hk] of this.foreseen) {
          var Gk;
          if (kk - hk > 1e3) this.foreseen.delete(Qk), mk = !0, (null === (Gk = this.lastFilled) || void 0 === Gk ? void 0 : Gk.join()) === Qk && (this.lastFilled = this.lastSeenFilled)
        }(mk || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(kk) {
        const mk = new Set;
        for (let hk = 0; hk < kk.length; hk += 4) mk.add(`${kk[hk]},${kk[hk+1]},${kk[hk+2]}`);
        const Gk = [],
          {
            ghostCells: Qk
          } = this;
        for (let hk = 0; hk < Qk.length; hk += 4) {
          const kk = `${Qk[hk]},${Qk[hk+1]},${Qk[hk+2]}`;
          !mk.has(kk) && this.open.delete(kk) && Gk.push(this.filledCell(hk))
        }
        this.burst(Gk)
      }
      refresh() {
        const {
          ghostCells: kk,
          palette: mk,
          occupiedCells: Gk
        } = this, Qk = new tG.h, hk = new Set, ck = [], xk = [];
        let Hk = 0;
        for (let Jk = 0; Jk < kk.length; Jk += 4) {
          const [Gk, dk, Zk, jk] = [kk[Jk], kk[Jk + 1], kk[Jk + 2], kk[Jk + 3]], Mk = this.api.getBlockId(Gk, dk, Zk), nk = `${Gk},${dk},${Zk}`, ek = aG(this.blockIds[jk], Mk);
          !ek && wG(Mk) ? Qk.add(Gk, dk, Zk, YG(mk[jk]), tG.g, (0, OG.g)(mk[jk])) : ek ? this.open.has(nk) && ck.push(this.filledCell(Jk)) : Qk.add(Gk, dk, Zk, tG.c, tG.b), ek || Hk++, !ek && this.api.isBlockInLoadedChunk(Gk, dk, Zk) && (hk.add(nk), xk.push(Gk, dk, Zk, wG(Mk) ? 0 : 1))
        }
        this.open = hk, this.nextCell.setCells(xk), this.tracker.update(this.layerY, this.topLayerY, Hk);
        for (let Jk = 0; Jk < Gk.length; Jk += 3) {
          const [kk, mk, hk] = [Gk[Jk], Gk[Jk + 1], Gk[Jk + 2]];
          wG(this.api.getBlockId(kk, mk, hk)) || Qk.add(kk, mk, hk, tG.c, tG.b)
        }
        this.meshes.show(Qk.toArray()), this.burst(ck), this.showNext(), this.turn.retry(performance.now())
      }
      burst(kk) {
        const mk = performance.now(),
          Gk = [];
        for (const [hk, ck, xk] of kk) {
          const kk = [hk, ck, xk];
          this.lastSeenFilled = kk, this.foreseen.delete(kk.join()) || Gk.push(kk)
        }
        const Qk = this.isHolding(mk);
        for (const hk of Gk) {
          if (this.lastFilled = hk, Qk && this.pressFilled) {
            this.turn.filled(hk, mk);
            continue
          }
          const kk = this.turn.arrived(hk, mk);
          if (null !== kk) {
            this.pressFilled = Qk;
            for (const [mk, Gk] of this.foreseen) Gk <= kk && this.foreseen.delete(mk)
          }
        }
        this.juice.filled(kk)
      }
      showNext() {
        var kk;
        this.outline.show(null !== (kk = this.aimed) && void 0 !== kk ? kk : this.nextCell.Ue(this.lastFilled))
      }
      afterRender(kk) {
        var mk;
        this.turn.look(kk);
        const Gk = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Gk ? null : Gk.position), this.outline.show(null !== (mk = this.aimed) && void 0 !== mk ? mk : this.nextCell.get())
      }
      isHolding(kk) {
        return null !== this.altMs && kk - this.altMs <= 500
      }
      attemptAltAction(kk) {
        const mk = performance.now();
        if (this.isHolding(mk) || (this.pressFilled = !1), this.altMs = mk, this.pressFilled) return "preventPlacement";
        const Gk = this.findAimed(kk);
        if (null !== Gk) return this.foreseen.set(Gk.join(), mk), this.lastFilled = Gk, this.aimed = null, this.showNext(), this.turn.filled(Gk, mk), this.pressFilled = !0, "preventPlacement";
        {
          const Gk = this.nextCell.get();
          null !== Gk && this.turn.tapped(kk, Gk, mk)
        }
      }
      holdPressOnEntity() {
        const kk = performance.now();
        this.pressFilled && this.isHolding(kk) && (this.altMs = kk)
      }
      findAimed(kk) {
        return function(kk, mk, Gk, Qk, hk, ck, xk) {
          const Hk = kk.zK(mk),
            Jk = null === Hk || null === kk.blockNameToBlockId(Hk.name, !0) ? null : Hk.name,
            dk = kk.getPositionView(mk),
            {
              origin: Zk,
              direction: jk
            } = kk.getActionRay(),
            Mk = aQ(Qk, {
              from: Zk,
              dir: jk,
              reach: BQ(kk, mk),
              solid: Gk
            }, (mk => {
              const Gk = [Qk[mk], Qk[mk + 1], Qk[mk + 2]];
              return !aG(hk[Qk[mk + 3]], kk.getBlockId(...Gk)) && !xk.has(Gk.join()) && kk.isBlockInLoadedChunk(...Gk) && !tQ(Gk, dk)
            }), (kk => null === Jk || Jk === EG(hk[Qk[kk + 3]])), (kk => null !== ck && Qk[kk] === ck[0] && Qk[kk + 1] === ck[1] && Qk[kk + 2] === ck[2]));
          return -1 === Mk ? null : [Qk[Mk], Qk[Mk + 1], Qk[Mk + 2]]
        }(this.api, this.localPlayerId, kk, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(kk) {
        const {
          ghostCells: mk
        } = this, [Gk, Qk, hk] = YG(this.palette[mk[kk + 3]]);
        return [mk[kk], mk[kk + 1], mk[kk + 2], Gk, Qk, hk]
      }
    }

    function AQ(kk, mk) {
      return mk % 4 !== 3
    }
    class yQ {
      constructor(kk) {
        this.api = kk, this.sent = !1
      }
      kM() {
        this.sent || Hk.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var FQ = Gk(3922),
      fQ = Gk(65289);

    function rQ(kk, mk, Gk) {
      const Qk = [255 * kk, 255 * mk, 255 * Gk],
        [hk, ck, xk] = Qk.map((kk => kk + .4 * (255 - kk)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / fQ.e,
        maxLifeTime: .55 / fQ.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * fQ.e * fQ.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Qk, 1],
          maxColor: [hk, ck, xk, 1]
        }, {
          timeFraction: 1,
          minColor: [...Qk, 0],
          maxColor: [hk, ck, xk, 0]
        }],
        blendMode: FQ.e.Standard
      }
    }
    const sQ = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / fQ.e,
      maxLifeTime: .9 / fQ.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * fQ.e * fQ.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: FQ.e.OneOne
    };
    class kh {
      constructor(kk, mk) {
        this.api = kk, this.localPlayerId = mk, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(kk) {
        if (this.api.particlesEnabled())
          for (const [mk, Gk, Qk, hk, ck, xk] of kk.slice(0, 3)) {
            const kk = `${hk},${ck},${xk}`;
            let Hk = this.chips.get(kk);
            void 0 === Hk && (Hk = this.api.createParticles(rQ(hk, ck, xk), {
              pos: [mk + .5, Gk + .5, Qk + .5]
            }), this.chips.set(kk, Hk));
            for (let mk = 0; mk < 8; mk++) this.setPoint(mk, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Hk.emitPoints([mk + .5, Gk + .5, Qk + .5], this.points, 8)
          }
      }
      layerDone(kk) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const mk = kk.length / 3;
        if (0 === mk || !this.api.particlesEnabled()) return;
        const Gk = Math.min(mk, 48),
          [Qk, hk, ck] = [kk[0] + .5, kk[1] + 1, kk[2] + .5];
        let xk = 0;
        for (let Hk = 0; Hk < Gk; Hk++) {
          const Jk = 3 * Math.floor(Hk * mk / Gk);
          for (let mk = 0; mk < 2; mk++) this.setPoint(xk++, kk[Jk] + Math.random() - Qk, kk[Jk + 1] + 1 - hk, kk[Jk + 2] + Math.random() - ck, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(sQ, {
          pos: [Qk, hk, ck]
        }), this.sparkles.emitPoints([Qk, hk, ck], this.points, xk)
      }
      dispose() {
        var kk;
        for (const mk of this.chips.values()) mk.stop();
        this.chips.clear(), null === (kk = this.sparkles) || void 0 === kk || kk.stop(), this.sparkles = null
      }
      setPoint(kk, mk, Gk, Qk, hk) {
        const ck = 4 * kk;
        this.points[ck] = mk, this.points[ck + 1] = Gk, this.points[ck + 2] = Qk, this.points[ck + 3] = hk
      }
    }
    const mh = "SpecialAction1",
      Gh = "KeyY",
      Qh = "KeyX";

    function hh(kk) {
      let {
        placement: mk
      } = kk;
      const Gk = (0, Jk.k)(zG, mk.getView()),
        {
          t: Qk
        } = (0, Zk.F)(),
        {
          isTouchScreen: hk
        } = (0, Hk.o)(["isTouchScreen"]),
        xk = (0, ck.useContext)(Rk),
        jk = null !== Gk,
        ek = jk && !Gk.blocked && !Gk.waiting;
      if ((0, pk.e)((kk => jk && !kk.repeat && !(0, qk.isTypingInInput)() && !(0, nk.p)() && !hk), (kk => {
          const Gk = function(kk, mk, Gk) {
            if (kk === Qh) return mk.stop;
            if (kk === Gh) return Gk ? mk.build : xh;
            return dk.A[mh].includes(kk) ? mk.rotate : null
          }(kk.code, mk, ek);
          null !== Gk && (kk.stopPropagation(), Gk())
        })), !jk) return null;
      let Uk = hk ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Gk.blocked ? Uk = "plotsGame:placementOffPlot" : Gk.toClear > 0 ? Uk = "plotsGame:placementClear" : "placeSpot" !== xk.hint && "placeBuild" !== xk.hint || (Uk = null), (0, Ek.jsx)(Xk.g, {
        placement: "bottom",
        children: (0, Ek.jsxs)("div", {
          ref: xk.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ek.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Qk(Tk(Gk.id).displayName.translationKey)
          }), null !== Uk && (0, Ek.jsx)("div", {
            className: Mk()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Gk.refusals > 0
            }),
            children: Qk(Uk)
          }, Gk.refusals), (0, Ek.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ek.jsxs)(ZQ.d, {
              onClick: mk.rotate,
              children: [(0, Ek.jsx)(ch, {
                noaAction: mh
              }), Qk("plotsGame:placementRotate")]
            }), (0, Ek.jsxs)(ZQ.S, {
              onClick: mk.stop,
              children: [(0, Ek.jsx)(ch, {
                keyCode: Qh
              }), Qk("general:cancel")]
            }), (0, Ek.jsx)("span", {
              ref: xk.buildRef,
              className: Mk()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === xk.hint && ek && hk
              }),
              children: (0, Ek.jsxs)(ZQ.k, {
                disabled: !ek,
                onClick: mk.build,
                children: [(0, Ek.jsx)(ch, {
                  keyCode: Gh
                }), Qk("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function ch(kk) {
      return (0, Ek.jsx)(lk.c, {
        className: "PlotsPlacementKey",
        ...kk
      })
    }

    function xh() {}
    var Hh = Gk(4191),
      Jh = Gk(13034),
      dh = Gk(2629),
      Zh = Gk(1486);
    const jh = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Mh(kk) {
      let {
        hud: mk
      } = kk;
      const Gk = (0, Jk.k)(jm, mk.getPlot()),
        [Qk, hk] = (0, ck.useState)(null),
        xk = (0, Jh.N)(Qk);
      if ("none" === Gk[0]) return null;
      const [, Hk, dk, Zk, jk, nk] = Gk;
      return (0, Ek.jsx)("div", {
        className: Mk()("PlotsPlotBannerContainer", {
          Below: xk
        }),
        children: (0, Ek.jsx)(nh, {
          plotX: Hk,
          plotZ: dk,
          ownerName: Zk,
          ownerId: jk,
          relation: nk,
          plaqueRef: hk
        }, `${Hk},${dk}`)
      })
    }

    function nh(kk) {
      var mk, Gk;
      let {
        plotX: Qk,
        plotZ: hk,
        ownerName: ck,
        ownerId: xk,
        relation: Hk,
        plaqueRef: Jk
      } = kk;
      const {
        t: dk
      } = (0, Zk.F)(), jk = (0, dh.l)("hiddenPlayerNames"), nk = (0, dh.l)("players"), ek = null === xk ? null : null !== (mk = null === (Gk = nk.byId[xk]) || void 0 === Gk ? void 0 : Gk.cosmetics) && void 0 !== mk ? mk : null, Xk = dk("plotsGame:plotBannerCoords", {
        x: Qk,
        z: hk
      }), gk = "own" === Hk || null !== ck;
      return (0, Ek.jsxs)("div", {
        ref: Jk,
        className: Mk()("PlotsPlotBanner", {
          Own: "own" === Hk,
          Shared: "shared" === Hk
        }),
        role: "status",
        children: [(0, Ek.jsxs)("span", {
          className: Mk()("PlotsPlotBannerSeal", {
            Face: null !== ek
          }),
          children: [null !== ek && (0, Ek.jsx)(Hh.c, {
            cosmetics: ek
          }), null === ek && (0, Ek.jsx)(Uk.c, {
            name: jh[Hk]
          })]
        }), (0, Ek.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ek.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Hk && dk("plotsGame:plotBannerYours"), "own" !== Hk && null !== ck && dk("plotsGame:plotBannerOwner", {
              name: (0, Zh.f)(ck, jk)
            }), !gk && Xk]
          }), gk && (0, Ek.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Xk, "shared" === Hk && (0, Ek.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: dk("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const eh = function(kk, mk, Gk, Qk) {
      let {
        localPlayerId: hk
      } = Qk;
      const Hk = new em;
      let Jk = null,
        dk = null,
        Zk = null,
        jk = null,
        Mk = null,
        nk = null;
      const ek = [];
      return {
        onCreate: kk => {
          Jk = new kh(kk, hk);
          const mk = new Zm;
          dk = new zQ(kk, hk, Jk, mk), Zk = new yG(kk, hk), jk = new wk(kk, Zk), Mk = new dQ(kk, hk, dk.nextCell), nk = new yQ(kk), ek.push((0, xk.S)((0, ck.createElement)(xQ, {
            hud: Hk,
            guide: Mk,
            tracker: mk,
            placement: Zk
          }, (0, ck.createElement)(Mh, {
            hud: Hk
          }), (0, ck.createElement)(Ok, {
            journal: jk
          }), (0, ck.createElement)(mQ, {
            placement: Zk
          }), (0, ck.createElement)(hh, {
            placement: Zk
          })), {
            content: (0, ck.createElement)(DQ, {
              journal: jk,
              hud: Hk,
              guide: Mk
            })
          }))
        },
        kM: () => {
          nk.kM(), dk.kM(), Zk.kM(), jk.kM()
        },
        onPlayerAttemptAltAction: (kk, mk, Gk, Qk, hk, ck) => {
          if (null !== ck) return void dk.holdPressOnEntity();
          const xk = void 0 === mk ? null : [mk, Gk, Qk];
          return dk.attemptAltAction(xk)
        },
        onPlayerClickUp: () => {
          dk.endPress()
        },
        onAfterRender: (kk, mk) => {
          Zk.afterRender(mk), dk.afterRender(mk), Mk.afterRender(mk)
        },
        onClose: () => {
          for (const kk of ek) kk();
          Jk.dispose(), dk.dispose(), Zk.dispose(), Jk = null, dk = null, Zk = null, jk = null, Mk = null, nk = null
        },
        onReceivedMessageFromServer: (kk, mk) => {
          if ("plotsPlot" === kk) Hk.receivePlot(mk);
          else if ("plotsBlueprint" === kk) {
            const kk = mk;
            dk.fj(kk), Zk.fj(kk)
          } else "plotsJournal" === kk ? jk.fj(mk) : "plotsJournalOpen" === kk ? jk.openFromServer(mk) : "plotsPreviewEnd" === kk ? Zk.endFromServer() : "plotsGuide" === kk ? Hk.receiveGuide(mk) : "plotsGuideDone" === kk && Hk.receiveGuideDone()
        }
      }
    }
  },
  65289: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      h: () => Hk,
      j: () => hk
    });
    const Qk = 1 / .6;

    function hk(kk, mk, Gk) {
      return {
        at: kk,
        colours: [mk, Gk],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ck = {
      kind: "smokePuff"
    };

    function xk(kk) {
      const [
        [mk, Gk, Qk],
        [hk, ck, xk]
      ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
        minColor: [mk, Gk, Qk, Hk],
        maxColor: [hk, ck, xk, Jk]
      }, Zk = [{
        timeFraction: 0,
        ...dk
      }];
      return kk.hold && Zk.push({
        timeFraction: kk.hold,
        ...dk
      }), Zk.push({
        timeFraction: 1,
        minColor: [mk, Gk, Qk, 0],
        maxColor: [hk, ck, xk, 0]
      }), Zk
    }
    class Hk {
      constructor(kk, mk, Gk) {
        this.style = kk, this.capacity = mk, this.half = Gk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, mk, Gk) {
        var Qk;
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gk === this.lastFrame) return !1;
        if (this.lastFrame = Gk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ck = null !== (Qk = this.particles) && void 0 !== Qk ? Qk : this.make(kk, mk, Gk);
        return ck && (ck.moveTo(mk, this.half), ck.emit(hk)), !0
      }
      make(kk, mk, Gk) {
        if (Gk - this.failedFrame < this.retryFrames && Gk >= this.failedFrame) return null;
        const hk = kk.createParticles(function(kk, mk) {
          var Gk, hk;
          return {
            texture: null !== (Gk = kk.texture) && void 0 !== Gk ? Gk : kk.soft ? ck : "square_particle",
            capacity: mk,
            minLifeTime: kk.life[0] / Qk,
            maxLifeTime: kk.life[1] / Qk,
            minEmitPower: kk.power[0] * Qk,
            maxEmitPower: kk.power[1] * Qk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Qk * Qk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (hk = kk.ramp, hk.map((kk => {
              let {
                at: mk,
                colours: [
                  [Gk, Qk, hk],
                  [ck, xk, Hk]
                ],
                alpha: Jk
              } = kk;
              return {
                timeFraction: mk,
                minColor: [Gk, Qk, hk, Jk],
                maxColor: [ck, xk, Hk, Jk]
              }
            }))) : xk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mk,
          half: this.half
        });
        return hk.isLive() ? (this.retryFrames = 0, this.particles = hk, hk) : (hk.dispose(), this.failedFrame = Gk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42852: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => Hk,
      j: () => Jk
    });
    const Qk = new Map,
      hk = [];

    function ck() {
      for (const kk of hk) kk()
    }

    function xk(kk) {
      var mk;
      return Qk.set(kk, (null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : 0) + 1), ck(), () => {
        const mk = Qk.get(kk) - 1;
        0 === mk ? Qk.delete(kk) : Qk.set(kk, mk), ck()
      }
    }

    function Hk() {
      return [...Qk.keys()]
    }

    function Jk(kk) {
      hk.push(kk)
    }
  },
  38899: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Yk,
      E: () => Ok,
      G: () => wk,
      K: () => Kk,
      c: () => Jk,
      e: () => vk,
      i: () => Hk,
      m: () => ak,
      o: () => Ik,
      p: () => Rk,
      s: () => Dk,
      u: () => uk,
      w: () => ik,
      z: () => Ek
    });
    var Qk = Gk(39);
    const hk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Hk = ck.filter((kk => "docsButton" !== kk)),
      Jk = xk.filter((kk => "aiHelperButton" !== kk)),
      dk = "codeEditorTutorials",
      Zk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Mk = null,
      nk = null;
    const ek = new Set,
      Xk = new Set;
    let Uk = null;
    const gk = new Set,
      lk = new Set;

    function pk() {
      lk.forEach((kk => {
        kk()
      }))
    }

    function qk() {
      if (!Mk) {
        const kk = Qk.j.getItem(dk);
        Mk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Mk
    }

    function Ck(kk) {
      const mk = qk();
      mk[kk] || (Mk = {
        ...mk,
        [kk]: !0
      }, Qk.j.setItem(dk, Mk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
    }

    function Pk(kk) {
      return ("worldCodeButton" !== kk || !qk().worldCodeIntroShown) && !gk.has(kk)
    }

    function Lk(kk) {
      var mk;
      return (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk ? Uk.stepsDone : ek
    }

    function ik(kk, mk) {
      if (! function(kk) {
          return Uk ? Uk.name === kk : "welcome" === kk
        }(kk) || !Pk(mk) || Lk(kk).has(mk)) return !1;
      if (Uk) return !0;
      const Gk = Zk[mk];
      return Gk ? !qk()[Gk] || Xk.has(mk) : !qk()[jk[kk]]
    }

    function Ik(kk) {
      var mk;
      return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
    }

    function Tk(kk) {
      var mk;
      Ck(jk[kk]), (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk && (Uk = null)
    }

    function vk(kk) {
      const mk = (Uk ? [Uk.name] : ["welcome", "docsOverview"]).find((mk => Ik(mk) === kk));
      if (!mk) return;
      Lk(mk).add(kk);
      const Gk = Zk[kk];
      Gk && (Ck(Gk), Uk || Xk.add(kk)), null === Ik(mk) && Tk(mk), pk()
    }

    function Sk(kk, mk) {
      const Gk = Rk(kk),
        Qk = Lk(kk);
      for (let hk = Gk.indexOf(mk) - 1; hk >= 0; hk--)
        if (Qk.has(Gk[hk]) && Pk(Gk[hk])) return Gk[hk];
      return null
    }

    function uk(kk, mk) {
      return null !== Sk(kk, mk)
    }

    function Dk(kk, mk) {
      const Gk = Sk(kk, mk);
      Gk && (Lk(kk).delete(Gk), pk())
    }

    function ak(kk) {
      Tk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const mk = Zk[kk];
        mk && Ck(mk)
      })), pk()
    }

    function wk(kk) {
      Uk = {
        name: kk,
        stepsDone: new Set
      }, pk()
    }

    function Ek() {
      (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
    }

    function Yk(kk, mk) {
      const Gk = mk ? kk : nk === kk ? null : nk;
      Gk !== nk && (nk = Gk, pk())
    }

    function Ok(kk, mk) {
      gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
    }

    function Kk(kk) {
      return lk.add(kk), () => {
        lk.delete(kk)
      }
    }
  },
  65897: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => jk
    });
    var Qk = Gk(9761),
      hk = Gk(9786),
      ck = Gk(9799);
    const xk = [0, 0, 0, 1, 1, 1],
      Hk = (0, hk.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Jk = (0, hk.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      dk = (0, hk.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Zk = [0, 1, 2, 3].map((kk => (0, hk.c)((0, hk.k)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function jk(kk) {
      const {
        kN: mk,
        model: Gk,
        blockModel: hk,
        meta: jk
      } = Qk.g[kk];
      return void 0 !== mk ? mk : "CentreCross" === Gk ? Hk : null !== hk && void 0 !== hk && hk.startsWith("torch") ? jk.halfblockPlacement === ck.b.side ? Zk[jk.rot - 1] : jk.halfblockPlacement === ck.b.top ? dk : Jk : xk
    }
  },
  65305: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      e: () => Hk
    });
    var Qk = Gk(9761),
      hk = Gk(9807),
      ck = Gk(9816);
    const xk = hk.l.map((kk => {
      let {
        dx: mk,
        dz: Gk
      } = kk;
      return [mk, 0, Gk]
    }));

    function Hk(kk) {
      const mk = Qk.g[kk];
      return !!mk && kk !== Qk.e && !mk.model && !mk.CM && !1 !== mk.solid && !mk.kN
    }
    class Jk {
      constructor(kk) {
        this.model = kk, this.reshapeOffsets = [...xk, [0, -1, 0]]
      }
      handles(kk) {
        const mk = Qk.g[kk];
        return (null === mk || void 0 === mk ? void 0 : mk.model) === this.model && void 0 !== mk.attachedTop
      }
      affects(kk) {
        return this.handles(kk) || Hk(kk) || (0, ck.n)(Qk.g[kk])
      }
      shape(kk, mk, Gk, xk, Jk) {
        let dk = this.handles(kk(mk, Gk + 1, xk)) ? hk.f : 0;
        return hk.l.forEach(((Jk, Zk) => {
          let {
            dx: jk,
            dz: Mk
          } = Jk;
          const nk = kk(mk + jk, Gk, xk + Mk);
          (this.handles(nk) || Hk(nk) || function(kk, mk) {
            const Gk = Qk.g[kk];
            return (0, ck.n)(Gk) && (0, ck.i)(Gk.meta.rot) === (0 !== hk.l[mk].dx)
          }(nk, Zk)) && (dk |= 1 << Zk)
        })), (0, Qk.h)((0, hk.h)(Qk.g[Jk].meta.rootName, dk))
      }
    }
  },
  42598: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return null === kk || null === mk ? kk === mk : kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
    }

    function hk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    })
  },
  42663: (kk, mk, Gk) => {
    function Qk(kk) {
      return kk.includes("Leaf Bed")
    }

    function hk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Qk(kk)
    }

    function ck(kk) {
      return kk.includes(" Strongbed")
    }

    function xk(kk) {
      return Qk(kk) || hk(kk) || ck(kk)
    }
    Gk.d(mk, {
      d: () => xk,
      e: () => Qk,
      h: () => ck,
      j: () => hk
    })
  },
  42658: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(42663),
      hk = Gk(9761);
    let ck = null;

    function xk() {
      if (null !== ck) return ck;
      const kk = [],
        mk = [],
        Gk = [],
        xk = [];
      for (const ck of Object.keys(hk.j))(0, Qk.e)(ck) ? kk.push(ck) : (0, Qk.j)(ck) && mk.push(ck), (0, Qk.h)(ck) && Gk.push(ck), (ck.includes(" Bed Head") || ck.includes(" Strongbed Head")) && xk.push(ck);
      return ck = {
        leafBeds: kk,
        woolBeds: mk,
        strongBeds: Gk,
        beds: [...kk, ...mk, ...Gk],
        bedHeads: xk
      }, ck
    }
    const Hk = {
      get leafBeds() {
        return xk().leafBeds
      },
      get woolBeds() {
        return xk().woolBeds
      },
      get strongBeds() {
        return xk().strongBeds
      },
      get beds() {
        return xk().beds
      },
      get bedHeads() {
        return xk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65295: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      i: () => Zk,
      k: () => Mk,
      m: () => jk,
      q: () => nk,
      s: () => Jk,
      u: () => ek,
      v: () => Xk
    });
    var Qk = Gk(9761),
      hk = Gk(9876),
      ck = Gk(9880);
    let xk;

    function Hk() {
      if (xk) return xk;
      let kk = 0;
      for (const hk of Object.keys(Qk.g)) kk = Math.max(kk, Qk.g[hk].id);
      const mk = {
          rootOf: new Uint16Array(kk + 1),
          maskOf: new Int8Array(kk + 1).fill(-1),
          variants: new Map,
          paneAxisOf: new Uint8Array(kk + 1),
          paneRootOf: new Uint16Array(kk + 1),
          paneArmsOf: new Uint8Array(kk + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(kk + 1)
        },
        Gk = (kk, Gk, hk, xk, Hk, Jk) => {
          const dk = (0, Qk.h)(Hk);
          mk.paneAxisOf[dk] = hk, mk.paneRootOf[dk] = kk, hk === ck.n && (mk.paneArmsOf[dk] = xk & ck.e), mk.lookOf[dk] = Gk, Jk && (mk.rootOf[dk] = kk, mk.maskOf[dk] = xk);
          let Zk = mk.paneVariants.get(kk);
          Zk || (Zk = [], mk.paneVariants.set(kk, Zk)), Zk[64 * (hk - 1) + xk] = dk
        };
      for (const xk of Object.keys(Qk.g)) {
        const kk = Qk.g[xk];
        if (Number.isNaN(Number(xk)) && "" === kk.meta.metaStr)
          if ((0, hk.q)(xk, Qk.g)) {
            const Hk = [];
            for (let Gk = 0; Gk <= hk.c; Gk++) {
              const ck = (0, Qk.h)((0, hk.o)(xk, Gk));
              Hk.push(ck), mk.rootOf[ck] = kk.id, mk.maskOf[ck] = Gk, ck !== kk.id && 0 !== Gk && (mk.lookOf[ck] = kk.id)
            }
            mk.variants.set(kk.id, Hk);
            const Jk = (0, Qk.h)((0, ck.H)(xk), !0);
            if (null !== Jk) {
              for (const mk of [ck.k, ck.h])
                for (const Qk of (0, ck.G)(mk)) Gk(Jk, kk.id, mk, Qk, (0, ck.O)((0, ck.H)(xk), mk, Qk), !0);
              for (const mk of ck.l)
                for (const Qk of ck.s) {
                  const hk = mk | Qk;
                  Gk(Jk, kk.id, ck.n, hk, (0, ck.O)((0, ck.H)(xk), ck.n, hk), !0)
                }
            }
          } else if ((0, ck.R)(xk)) {
          const mk = (0, ck.H)(xk),
            hk = (0, Qk.h)(mk, !0);
          if (null !== hk) {
            for (const Qk of [ck.k, ck.h]) Gk(hk, kk.id, Qk, 0, (0, ck.S)(mk, Qk), !1);
            for (const Qk of ck.l) {
              const xk = (0, ck.S)(mk, ck.n, Qk);
              Gk(hk, kk.id, ck.n, Qk, xk, !1)
            }
          }
        }
      }
      return xk = mk, mk
    }

    function Jk(kk) {
      return Hk().rootOf[kk] || void 0
    }

    function dk(kk) {
      var mk;
      return null !== (mk = Hk().maskOf[kk]) && void 0 !== mk ? mk : -1
    }

    function Zk(kk) {
      var mk;
      return null !== (mk = Hk().paneAxisOf[kk]) && void 0 !== mk ? mk : 0
    }

    function jk(kk) {
      return Hk().paneRootOf[kk] || void 0
    }

    function Mk(kk) {
      var mk;
      return null !== (mk = Hk().paneArmsOf[kk]) && void 0 !== mk ? mk : 0
    }

    function nk(kk, mk, Gk) {
      var Qk;
      const hk = 0 === (Gk & ~(mk === ck.n ? 63 : (0, ck.F)(mk))) ? null === (Qk = Hk().paneVariants.get(kk)) || void 0 === Qk ? void 0 : Qk[64 * (mk - 1) + Gk] : void 0;
      if (void 0 === hk) throw new Error(`No glass pane variant of ${kk} across ${mk} with joins ${Gk}`);
      return hk
    }

    function ek(kk, mk) {
      const Gk = Jk(kk),
        Qk = Zk(kk);
      if (void 0 === Gk) throw new Error(`${kk} is no connected glass`);
      return 0 === Qk ? function(kk, mk) {
        var Gk;
        const Qk = null === (Gk = Hk().variants.get(kk)) || void 0 === Gk ? void 0 : Gk[mk];
        if (void 0 === Qk) throw new Error(`No connected glass variant of ${kk} with joins ${mk}`);
        return Qk
      }(Gk, mk) : nk(Gk, Qk, mk)
    }

    function Xk(kk, mk) {
      const Gk = Jk(kk),
        Qk = Zk(kk);
      return void 0 !== Gk && Qk !== ck.n && Jk(mk) === Gk && Zk(mk) === Qk
    }
  },
  65824: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);