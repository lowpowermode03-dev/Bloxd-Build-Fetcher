export const id = 28;
export const ids = [28];
export const modules = {
  39538: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Yh,
      e: () => Ch,
      h: () => ih,
      k: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(1824),
      Zh = Bh(1924),
      Rh = Bh(1815),
      nh = Bh(1559),
      oh = Bh(1467),
      Wh = Bh(39541),
      Th = Bh(1364);

    function Hh(hh) {
      const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
      return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
        Bh((0, Wh.p)(hh))
      })))), [hh]), bh
    }

    function th(hh, bh) {
      "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
    }

    function fh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        enabled: xh = !0
      } = hh;
      const Vh = Hh(bh);
      return xh && Vh === Bh
    }

    function Xh(hh, bh) {
      const Bh = (0, Wh.r)(hh),
        xh = Bh.indexOf(bh);
      return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
    }

    function Kh(hh, bh, Bh, xh) {
      let {
        tutorial: Vh,
        step: kh,
        waitForClick: Oh = !1,
        onPrevious: vh
      } = hh;
      const Zh = bh && (0, Wh.y)(Vh, kh),
        Rh = bh && !Xh(Vh, kh),
        oh = Oh ? xh : Bh;
      let Th = null;
      Zh ? Th = () => {
        null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
      } : Rh && (Th = () => {
        (0, Wh.m)(Vh)
      }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
    }

    function mh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        text: xh,
        waitForClick: Vh = !1,
        onPrevious: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), vh = Xh(bh, Bh);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialStepText",
          children: xh
        }), (0, Th.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
            },
            children: Oh("tutorial:back")
          }), !Vh && (0, Th.jsx)(Zh.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.h)(Bh)
            },
            padDefaultFocus: !0,
            children: Oh(vh ? "tutorial:done" : "tutorial:next")
          }), !vh && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.m)(bh)
            },
            children: Oh("tutorial:skip")
          })]
        })]
      })
    }
    const wh = 6;

    function lh(hh) {
      let {
        rect: bh,
        margin: Bh
      } = hh;
      const xh = Math.max(0, bh.top - Bh),
        Vh = bh.bottom + Bh,
        kh = Math.max(0, bh.left - Bh),
        Oh = bh.right + Bh;
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vh,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: 0,
            width: kh,
            height: Vh - xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: Oh,
            right: 0,
            height: Vh - xh
          }
        })]
      })
    }

    function Ch(hh) {
      let {
        target: bh,
        placement: Bh,
        boxRef: xh,
        className: Zh,
        spotlight: nh = !0,
        spotlightMargin: oh = wh,
        children: Wh
      } = hh;
      const {
        getArrowProps: Hh,
        getTooltipProps: th,
        setTooltipRef: fh,
        setTriggerRef: Xh,
        update: Kh
      } = (0, vh.d)({
        placement: Bh,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, oh]
      });
      (0, kh.useLayoutEffect)((() => {
        Xh(bh)
      }), [bh, Xh]);
      const mh = function(hh, bh) {
        const [Bh, xh] = (0, kh.useState)(null);
        return (0, kh.useEffect)((() => {
          if (!bh || !hh) return void xh(null);
          let Bh = 0,
            Vh = null;
          const kh = () => {
            const bh = hh.getBoundingClientRect();
            Vh && bh.left === Vh.left && bh.top === Vh.top && bh.width === Vh.width && bh.height === Vh.height || (Vh = bh, xh(bh)), Bh = requestAnimationFrame(kh)
          };
          return kh(), () => {
            cancelAnimationFrame(Bh)
          }
        }), [hh, bh]), Bh
      }(bh, nh);
      (0, kh.useEffect)((() => {
        null === Kh || void 0 === Kh || Kh()
      }), [mh, Kh]), (0, kh.useEffect)((() => {
        if (nh || !bh || !Kh) return;
        const hh = new ResizeObserver((() => {
          Kh()
        }));
        return hh.observe(bh), bh.parentElement && hh.observe(bh.parentElement), () => {
          hh.disconnect()
        }
      }), [bh, nh, Kh]), (0, kh.useEffect)((() => {
        nh && (null === bh || void 0 === bh || bh.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [bh, nh]);
      const Ch = (0, kh.useCallback)((hh => {
        fh(hh), xh && (xh.current = hh)
      }), [fh, xh]);
      return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
        children: [mh && (0, Th.jsx)(lh, {
          rect: mh,
          margin: oh
        }), (0, Th.jsxs)("div", {
          ref: Ch,
          ...th({
            className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
          }),
          children: [Wh, (0, Th.jsx)("div", {
            ...Hh({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Rh.j)())
    }
    const ih = (0, kh.forwardRef)((function(hh, bh) {
      let {
        placement: Bh = "right",
        children: xh,
        ...Vh
      } = hh;
      const Oh = fh(Vh),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null);
      Kh(Vh, Oh, vh, Zh);
      const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
        Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
      }), [bh, oh]);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, kh.cloneElement)(xh, {
          ref: Wh
        }), Oh && (0, Th.jsx)(Ch, {
          target: Rh,
          placement: Bh,
          boxRef: vh,
          children: (0, Th.jsx)(mh, {
            ...Vh
          })
        })]
      })
    }));

    function Yh(hh) {
      const bh = fh(hh),
        Bh = (0, kh.useRef)(null);
      return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Th.jsx)("div", {
          ref: Bh,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Th.jsx)(mh, {
            ...hh
          })
        })
      }), (0, Rh.j)()) : null
    }
  },
  65999: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      f: () => xh,
      j: () => vh,
      l: () => Vh,
      p: () => Oh
    });
    const xh = 1.001,
      Vh = .501,
      kh = .025,
      Oh = .75;
    const vh = .08,
      Zh = 4;

    function Rh() {
      const hh = Vh,
        bh = kh,
        Bh = hh - bh / 2,
        xh = (2 * hh - 2 * bh) / (2 * Zh - 1),
        Oh = [];
      for (const Vh of [-Bh, Bh])
        for (const kh of [-Bh, Bh])
          for (let Bh = 0; Bh < Zh; Bh++) {
            const vh = -hh + bh + xh * (2 * Bh + .5);
            Oh.push([xh, bh, bh, vh, Vh, kh]), Oh.push([bh, xh, bh, Vh, vh, kh]), Oh.push([bh, bh, xh, Vh, kh, vh])
          }
      for (const Vh of [-Bh, Bh])
        for (const hh of [-Bh, Bh])
          for (const xh of [-Bh, Bh]) Oh.push([bh, bh, bh, Vh, hh, xh]);
      return Oh
    }
  },
  66548: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Zh,
      l: () => Oh,
      n: () => Rh,
      o: () => nh
    });
    var xh = Bh(66557),
      Vh = Bh(66008);
    const kh = .35,
      Oh = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      vh = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Zh = [.95, .2, .15];
    class Rh {
      constructor() {
        this.groups = []
      }
      add(hh, bh, Bh, Vh, kh) {
        let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xh.e;
        for (const xh of this.groups)
          if (Wh(xh, Vh, kh)) return xh.cells.push(hh, bh, Bh), void xh.boxes.push(Oh);
        this.groups.push({
          rgb: Vh,
          look: kh,
          cells: [hh, bh, Bh],
          boxes: [Oh]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class nh {
      constructor(hh) {
        this.api = hh, this.shown = []
      }
      show(hh) {
        const bh = [];
        for (const Bh of hh) {
          const hh = this.shown.findIndex((hh => {
            let {
              group: bh
            } = hh;
            return Wh(bh, Bh.rgb, Bh.look) && Th(bh, Bh)
          })); - 1 === hh ? bh.push(this.build(Bh)) : (bh.push(this.shown[hh]), this.shown.splice(hh, 1))
        }
        this.dispose(), this.shown = bh
      }
      dispose() {
        for (const {
            meshes: hh
          }
          of this.shown)
          for (const bh of hh) this.api.disposeGameMesh(bh);
        this.shown = []
      }
      build(hh) {
        const {
          rgb: bh,
          look: Bh,
          boxes: xh
        } = hh, Oh = [bh[0] + (1 - bh[0]) * kh, bh[1] + (1 - bh[1]) * kh, bh[2] + (1 - bh[2]) * kh], vh = [this.buildMesh(hh.cells, bh, Bh.alpha, ((hh, bh, Vh, kh) => {
          oh(hh, bh, Vh, xh[kh], Bh.size, !1)
        })), this.buildMesh(hh.cells, Oh, Bh.alpha, ((hh, bh, Vh, kh) => {
          oh(hh, bh, Vh, xh[kh], Bh.size, !0)
        }))];
        return Bh.crossed && vh.push(this.buildMesh(hh.cells, bh, .9, ((hh, bh, xh) => {
          (0, Vh.i)(hh, bh, xh, Bh.size + .01, .12)
        }))), {
          group: hh,
          meshes: vh
        }
      }
      buildMesh(hh, bh, Bh, xh) {
        const Vh = [hh[0], hh[1], hh[2]],
          kh = [],
          Oh = [];
        for (let vh = 0; vh < hh.length; vh += 3) xh(kh, Oh, [hh[vh] - Vh[0] + .5, hh[vh + 1] - Vh[1] + .5, hh[vh + 2] - Vh[2] + .5], vh / 3);
        return this.api.createGameMesh({
          positions: kh,
          indices: Oh
        }, {
          rgb: [bh[0], bh[1], bh[2]],
          alpha: Bh
        }, Vh)
      }
    }

    function oh(hh, bh, Bh, xh, kh, Oh) {
      for (let vh = 0; vh < xh.length; vh += 6) {
        const Zh = [0, 0, 0],
          Rh = [0, 0, 0];
        for (let hh = 0; hh < 3; hh++) Zh[hh] = Bh[hh] + ((xh[vh + hh] + xh[vh + hh + 3]) / 2 - .5) * kh, Rh[hh] = (xh[vh + hh + 3] - xh[vh + hh]) * kh;
        (0, Vh.d)(hh, bh, Zh, Rh, Oh)
      }
    }

    function Wh(hh, bh, Bh) {
      return hh.rgb[0] === bh[0] && hh.rgb[1] === bh[1] && hh.rgb[2] === bh[2] && hh.look === Bh
    }

    function Th(hh, bh) {
      if (hh.cells.length !== bh.cells.length) return !1;
      for (let Bh = 0; Bh < hh.cells.length; Bh++)
        if (hh.cells[Bh] !== bh.cells[Bh]) return !1;
      return hh.boxes.every(((hh, Bh) => hh === bh.boxes[Bh]))
    }
  },
  66564: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => fV
    });
    const xh = [0, 90, 180, 270],
      Vh = "plotsBlueprintRequest";
    var kh = Bh(52),
      Oh = Bh(4905),
      vh = Bh(19),
      Zh = Bh(1910),
      Rh = Bh(2610),
      nh = Bh(1467),
      oh = Bh(1326),
      Wh = Bh.n(oh),
      Th = Bh(2129),
      Hh = Bh(43268),
      th = Bh(42840),
      fh = Bh(1835),
      Xh = Bh(2802),
      Kh = Bh(2607),
      mh = Bh(6630),
      wh = Bh(2374);

    function lh() {}
    const Ch = (0, kh.createContext)({
      hint: null,
      journalRef: lh,
      placementCardRef: lh,
      buildRef: lh
    });
    var ih = Bh(23);
    const Yh = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Qh = {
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
      Lh = ["small", "medium", "large"].flatMap((hh => Yh.flat().filter((bh => Qh[bh].tier === hh))));

    function ph(hh) {
      return Qh[hh]
    }
    const dh = new Map(Yh.flatMap((hh => hh.slice(1).map(((bh, Bh) => [bh, hh[Bh]])))));

    function Ih(hh) {
      var bh;
      return null !== (bh = dh.get(hh)) && void 0 !== bh ? bh : null
    }
    const Jh = {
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

    function Sh(hh, bh) {
      const Bh = new Set(hh),
        xh = function(hh) {
          const bh = new Set(hh);
          return new Set(Lh.filter((hh => {
            const Bh = Ih(hh);
            return null === Bh || bh.has(Bh)
          })))
        }(Bh);
      return Lh.map((hh => {
        const Vh = hh === bh;
        if (Bh.has(hh)) return {
          id: hh,
          active: Vh,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const kh = Jh[hh],
          Oh = void 0 === kh || kh.firstBuild && Bh.size > 0 ? null : kh.key;
        return xh.has(hh) ? {
          id: hh,
          active: Vh,
          note: Oh,
          state: "open",
          unlockedBy: null
        } : {
          id: hh,
          active: Vh,
          note: Oh,
          state: "locked",
          unlockedBy: Ih(hh)
        }
      }))
    }
    const ah = "plotsJournalChanged";
    class Nh {
      constructor(hh, bh) {
        this.api = hh, this.placement = bh, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = hh => {
          this.placement.start(hh), (0, Oh.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Vh, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      QW(hh) {
        let [, bh, Bh] = hh;
        this.pages = Sh(bh, Bh), ih.i.OW(ah, this.pages, !0)
      }
      openFromServer(hh) {
        let [, bh] = hh;
        this.openRequested = bh, this.pW()
      }
      pW() {
        const hh = this.openRequested;
        null === hh || vh.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Th.t)() || (0, wh.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = hh, (0, Oh.H)()))
      }
      report(hh) {
        this.reported.has(hh) || (this.reported.add(hh), this.api.sendMessageToServer(Vh, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: hh
        }))
      }
    }
    var gh = Bh(1364);
    const Fh = "KeyJ";

    function sh(hh) {
      let {
        journal: bh
      } = hh;
      const Bh = (0, Zh.i)(ah, bh.getPages()),
        {
          isTouchScreen: xh
        } = (0, vh.m)(["isTouchScreen"]),
        {
          t: Vh
        } = (0, nh.D)(),
        Rh = (0, kh.useContext)(Ch),
        oh = null !== Bh;
      return (0, kh.useEffect)((() => oh ? (0, Hh.d)(Fh) : void 0), [oh]), (0, mh.e)((hh => oh && hh.code === Fh && !hh.repeat && !(0, wh.isTypingInInput)()), (hh => {
        (0, Th.T)(hh, !0, Oh.H)
      })), null === Bh ? null : (0, gh.jsx)(th.g, {
        placement: "topRight",
        children: (0, gh.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, gh.jsxs)("button", {
            ref: Rh.journalRef,
            type: "button",
            className: Wh()("PlotsJournalButton SmallTextBold", {
              Touch: xh
            }),
            onClick: Oh.H,
            children: [(0, gh.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, gh.jsx)(Xh.e, {
                itemName: "Book",
                amount: 0
              })
            }), Vh("plotsGame:journalButton"), !xh && (0, gh.jsx)(Kh.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Fh
            }), "openJournal" === Rh.hint && (0, gh.jsx)(fh.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var qh = Bh(10287);
    const zh = [0, 90, 180, 270],
      ch = /^(meta\|rot\d)\|([lrud]+)$/,
      Dh = "nesw",
      jh = /^meta\|([nesw]*)\|?(Stacked)?$/,
      eh = ["nx", "px", "ny", "py", "nz", "pz"],
      Gh = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      yh = /^meta\|conn\|([a-z_]+)$/;

    function Ph(hh, bh, Bh) {
      const xh = new Set(hh.split("_").map((hh => {
        const [xh, Vh, kh] = Gh[eh.indexOf(hh)];
        let [Oh, vh] = [xh, kh];
        Bh && ([Oh, vh] = [vh, Oh]);
        for (let Bh = 0; Bh < bh; Bh++)[Oh, vh] = [-vh, Oh];
        return Gh.findIndex((hh => hh[0] === Oh && hh[1] === Vh && hh[2] === vh))
      })));
      return eh.filter(((hh, bh) => xh.has(bh))).join("_")
    }
    const rh = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      Uh = /(?:^| )Glass Pane$/,
      Ah = /^Patterned .+ Glass Pane$/,
      Mh = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      Eh = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      uh = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function hb(hh) {
      const bh = hh.split("_").filter((hh => !hh.endsWith("y")));
      return 2 !== bh.length ? void 0 : bh[0][0] === bh[1][0] ? "z" : "x"
    }
    const bb = function(hh) {
      const bh = new WeakMap;
      return (Bh, xh) => {
        let Vh = bh.get(Bh);
        return void 0 === Vh && (Vh = hh(Bh, xh), bh.set(Bh, Vh)), Vh
      }
    }((hh => new Bb(hh)));
    class Bb {
      constructor(hh) {
        this.blockMetadata = hh, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const bh = new Set(Object.keys(hh).map((bh => hh[bh].id)));
        bh.add(0), this.maxBlockId = Math.max(...bh)
      }
      static
      for (hh) {
        return bb(hh)
      }
      getBlockIdMapping(hh, bh) {
        const Bh = this.getBlockIdMappingKey(hh, bh);
        let xh = this.blockIdMappings.get(Bh);
        return void 0 === xh && zh.includes(hh) && (xh = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, hh, bh), this.blockIdMappings.set(Bh, xh)), xh
      }
      turnBlockId(hh, bh, Bh) {
        return this.mapBlockId(this.blockMetadata[hh], bh, this.getRotationMapping(bh, Bh), Bh)
      }
      getBlockIdMappingKey(hh, bh) {
        return `r${hh}|m${Number(bh)}`
      }
      createBlockIdMapping(hh, bh, Bh, xh) {
        const Vh = new Uint16Array(bh + 1),
          kh = this.getRotationMapping(Bh, xh);
        for (const Oh in hh) {
          const bh = hh[Oh];
          Vh[bh.id] = this.mapBlockId(bh, Bh, kh, xh)
        }
        return Vh
      }
      getRotationMapping(hh, bh) {
        const Bh = Math.round(hh / 90),
          xh = new Uint8Array(4);
        for (let Vh = 0; Vh < 4; Vh++) xh[Vh] = (4 + Vh - Bh) % 4;
        if (bh) {
          let hh = xh[0];
          xh[0] = xh[1], xh[1] = hh, hh = xh[2], xh[2] = xh[3], xh[3] = hh
        }
        return xh
      }
      mapBlockId(hh, bh, Bh, xh) {
        var Vh, kh, Oh, vh;
        const {
          blockMetadata: Zh
        } = this, Rh = Math.round(bh / 90), {
          id: nh,
          meta: oh
        } = hh, {
          rot: Wh,
          rootName: Th,
          metaStr: Hh
        } = oh;
        let th;
        const [, fh, Xh] = null !== (Vh = jh.exec(Hh)) && void 0 !== Vh ? Vh : [], Kh = !0 === (null === (kh = Zh[Th]) || void 0 === kh ? void 0 : kh.connectedTexture) ? null === (Oh = yh.exec(Hh)) || void 0 === Oh ? void 0 : Oh[1] : void 0, mh = !0 === (null === (vh = Zh[Th]) || void 0 === vh ? void 0 : vh.connectedTexture) ? rh.exec(Hh) : null;
        if (null !== mh) {
          var wh, lh, Ch;
          const [, hh, Vh] = mh, kh = `${Th}|${hh}`, Oh = Zh[Th], vh = null !== (wh = Zh[kh]) && void 0 !== wh ? wh : Oh.rootMetaDesc === kh ? Oh : void 0, oh = void 0 === vh ? void 0 : Zh[this.mapBlockId(vh, bh, Bh, xh)], Wh = null === oh || void 0 === oh ? void 0 : oh.name;
          th = null !== (lh = null === (Ch = Zh[`${void 0===Wh||Wh.includes("|meta|")?Wh:`${Wh}|meta|rot1`}|conn|${Ph(Vh,Rh,xh)}`]) || void 0 === Ch ? void 0 : Ch.id) && void 0 !== lh ? lh : nh
        } else if (Uh.test(Th)) {
          var ih, Yh;
          th = null !== (ih = null === (Yh = Zh[function(hh, bh, Bh, xh) {
            var Vh, kh;
            const Oh = hh => (Number(xh) + Bh) % 2 === 0 ? hh : "x" === hh ? "z" : "x",
              [, vh, Zh] = null !== (Vh = Eh.exec(bh)) && void 0 !== Vh ? Vh : [];
            if (void 0 !== vh) {
              const bh = Ph(vh, Bh, xh),
                Vh = null !== Zh && void 0 !== Zh ? Zh : hb(vh),
                kh = Vh && Oh(Vh);
              return `${hh}|meta|arms|${bh}${kh===hb(bh)?"":`|${kh}`}`
            }
            const [, Rh = "z", nh] = null !== (kh = Mh.exec(bh)) && void 0 !== kh ? kh : [], oh = Oh(Rh);
            if (Ah.test(hh)) return "z" === oh ? hh : `${hh}|meta|x`;
            const Wh = null !== nh && void 0 !== nh ? nh : uh[Rh],
              Th = "none" === Wh ? "" : Ph(Wh, Bh, xh);
            return "z" === oh && Th === uh.z ? hh : `${hh}|meta|${oh}|${""===Th?"none":Th}`
          }(Th, Hh, Rh, xh)]) || void 0 === Yh ? void 0 : Yh.id) && void 0 !== ih ? ih : nh
        } else if (void 0 !== Kh) {
          var Qh, Lh;
          th = null !== (Qh = null === (Lh = Zh[`${Th}|meta|conn|${Ph(Kh,Rh,xh)}`]) || void 0 === Lh ? void 0 : Lh.id) && void 0 !== Qh ? Qh : nh
        } else if (void 0 !== fh) {
          var ph, dh;
          th = null !== (ph = null === (dh = Zh[`${Th}|meta|${[Dh.split("").filter(((hh,bh)=>fh.split("").some((hh=>{const Bh=Dh.indexOf(hh);return((xh?3-Bh:Bh)+Rh)%4===bh})))).join(""),Xh].filter(Boolean).join("|")}`]) || void 0 === dh ? void 0 : dh.id) && void 0 !== ph ? ph : nh
        } else if (null === Wh) th = nh;
        else {
          var Ih, Jh, Sh;
          const hh = Bh[Wh - 1] + 1;
          let bh = Hh.replace(`rot${Wh}`, `rot${hh}`);
          xh && oh.stairsCorner && (bh = bh.replace(/(Left|Right)$/, (hh => "Left" === hh ? "Right" : "Left"))), xh && "Chest" === Th && (bh = bh.replace(/\|(left|right)$/, ((hh, bh) => "left" === bh ? "|right" : "|left"))), xh && "door" === (null === (Ih = Zh[Th]) || void 0 === Ih ? void 0 : Ih.model) && (bh = bh.endsWith("|right") ? bh.slice(0, -6) : `${bh}|right`);
          const Vh = ch.exec(bh);
          if (xh && null !== Vh) {
            const hh = "lrud".split("").filter((hh => Vh[2].includes("l" === hh ? "r" : "r" === hh ? "l" : hh)));
            bh = `${Vh[1]}|${hh.join("")}`
          }
          const kh = `${Th}|${bh}`;
          if (th = null !== (Jh = null === (Sh = Zh[kh]) || void 0 === Sh ? void 0 : Sh.id) && void 0 !== Jh ? Jh : null, null === th) {
            const hh = Zh[Th];
            th = hh.rootMetaDesc === kh ? hh.id : nh
          }
        }
        return th
      }
    }

    function xb(hh, bh, Bh) {
      let {
        xRotationMappedOrigin: xh,
        shouldSwapXZ: Vh
      } = Bh;
      const kh = Vh ? bh : hh;
      return null === xh ? kh : xh - kh
    }

    function Vb(hh, bh, Bh) {
      let {
        zRotationMappedOrigin: xh,
        shouldSwapXZ: Vh
      } = Bh;
      const kh = Vh ? hh : bh;
      return null === xh ? kh : xh - kh
    }
    const kb = {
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
      Ob = new Map;

    function vb(hh, bh) {
      const Bh = `${hh}|${bh}`;
      let xh = Ob.get(Bh);
      if (void 0 === xh) {
        const {
          size: Vh,
          palette: kh,
          layers: Oh
        } = kb[hh], vh = 90 === bh || 270 === bh, [Zh, Rh] = vh ? [Vh[2], Vh[0]] : [Vh[0], Vh[2]], nh = function(hh, bh, Bh) {
          let xh = null,
            Vh = null,
            kh = !1;
          switch (hh) {
            case 0:
              break;
            case 90:
              xh = bh - 1, kh = !0;
              break;
            case 180:
              xh = bh - 1, Vh = Bh - 1;
              break;
            case 270:
              Vh = Bh - 1, kh = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${hh}`)
          }
          return {
            xRotationMappedOrigin: xh,
            zRotationMappedOrigin: Vh,
            shouldSwapXZ: kh
          }
        }(bh, Zh, Rh), oh = Bb.for(qh.l), Wh = kh.map((hh => (0, qh.i)(oh.turnBlockId((0, qh.o)(hh), bh, !1)))), Th = [];
        Oh.forEach(((hh, bh) => {
          hh.split(" ").forEach(((hh, Bh) => {
            for (let xh = 0; xh < hh.length; xh++)
              if ("." !== hh[xh]) {
                const Vh = [xb(xh, Bh, nh), bh, Vb(xh, Bh, nh)];
                Th.push({
                  offset: Vh,
                  block: Wh[hh.charCodeAt(xh) - "a".charCodeAt(0)]
                })
              }
          }))
        })), xh = {
          size: [Zh, Vh[1], Rh],
          cells: Th
        }, Ob.set(Bh, xh)
      }
      return xh
    }
    const Zb = "plotsBuildProgressChanged",
      Rb = new Map;

    function nb(hh, bh, Bh) {
      let xh = 0,
        Vh = 0;
      return function(hh) {
        let bh = Rb.get(hh);
        if (void 0 === bh) {
          const xh = [];
          for (const {
              offset: bh
            }
            of vb(hh, 0).cells) {
            var Bh;
            xh[bh[1]] = (null !== (Bh = xh[bh[1]]) && void 0 !== Bh ? Bh : 0) + 1
          }
          bh = xh, Rb.set(hh, bh)
        }
        return bh
      }(hh).forEach(((hh, Bh) => {
        xh += hh, Bh > bh && (Vh += hh)
      })), {
        id: hh,
        filled: xh - Vh - Bh,
        total: xh
      }
    }
    class ob {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(hh) {
        this.shown = hh, this.topOpen = 0, null === hh && this.OW(null)
      }
      update(hh, bh, Bh) {
        const xh = this.shown;
        null !== xh && (hh >= bh && (this.topOpen = Bh), this.OW(nb(xh.id, bh - xh.y, hh >= bh ? Bh : this.topOpen + Bh)))
      }
      OW(hh) {
        const bh = this.progress;
        (null === hh || void 0 === hh ? void 0 : hh.id) === (null === bh || void 0 === bh ? void 0 : bh.id) && (null === hh || void 0 === hh ? void 0 : hh.filled) === (null === bh || void 0 === bh ? void 0 : bh.filled) && (null === hh || void 0 === hh ? void 0 : hh.total) === (null === bh || void 0 === bh ? void 0 : bh.total) || (this.progress = hh, ih.i.OW(Zb, hh, !0))
      }
    }
    const Wb = "plotsPlotChanged",
      Tb = "plotsGuideChanged",
      Hb = "plotsGuideDone";
    class tb {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(hh) {
        this.plot = hh, ih.i.OW(Wb, hh, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(hh) {
        this.guide = hh, ih.i.OW(Tb, hh, !0)
      }
      receiveGuideDone() {
        ih.i.OW(Hb, void 0, !0)
      }
    }
    var fb = Bh(1559),
      Xb = Bh(66485),
      Kb = Bh(39538),
      mb = Bh(1943);

    function wb(hh) {
      let {
        onSkip: bh,
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)();
      return (0, gh.jsx)("button", {
        type: "button",
        className: Wh()("PlotsGuideSkipButton", Bh),
        ...(0, mb.f)(bh, "pointerup"),
        children: xh("tutorial:skip")
      })
    }

    function lb(hh) {
      let {
        target: bh,
        placement: Bh,
        spotlight: xh = null,
        children: Vh
      } = hh;
      const {
        t: Oh
      } = (0, nh.D)(), vh = (0, kh.useRef)(bh);
      return vh.current = bh, (0, fb.t)("popup", vh, null === xh ? null : xh.onSkip, null !== xh, null, "controller:menusSkipTutorial"), (0, gh.jsxs)(Kb.e, {
        target: bh,
        placement: Bh,
        className: Wh()("PlotsGuideBubble", {
          Passive: null === xh
        }),
        spotlight: null !== xh,
        spotlightMargin: 30,
        children: [(0, gh.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, gh.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Xb,
            alt: "",
            draggable: !1
          }), (0, gh.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Oh("plotsGame:maverickName")
          }), null !== xh && (0, gh.jsx)(wb, {
            onSkip: xh.onSkip
          })]
        }), (0, gh.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Vh
        })]
      })
    }

    function Cb(hh) {
      let {
        className: bh,
        icon: Bh,
        title: xh,
        children: Vh
      } = hh;
      return (0, gh.jsxs)("div", {
        className: Wh()("PlotsCard", bh),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, gh.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, gh.jsx)(fh.b, {
            name: Bh
          })
        }), (0, gh.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, gh.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: xh
          }), Vh]
        })]
      })
    }

    function ib(hh) {
      let {
        progress: bh,
        goal: Bh
      } = hh;
      const xh = Math.min(bh, Bh);
      return (0, gh.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, gh.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Bh,
          "aria-valuenow": xh,
          children: (0, gh.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${xh/Bh})`
            }
          })
        }), (0, gh.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [xh, "/", Bh]
        })]
      })
    }

    function Yb(hh) {
      let {
        progress: bh,
        guide: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)(), {
        isTouchScreen: Vh
      } = (0, vh.m)(["isTouchScreen"]), kh = bh.filled < 5;
      return (0, gh.jsxs)(gh.Fragment, {
        children: [(kh || bh.total - bh.filled <= 5) && (0, gh.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, gh.jsx)("div", {
            ref: Bh.bindHand,
            className: "PlotsGuideHand",
            children: (0, gh.jsx)(fh.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, gh.jsx)(th.g, {
          placement: "bottom",
          children: (0, gh.jsxs)(Cb, {
            icon: "hammer",
            title: xh(ph(bh.id).displayName.translationKey),
            children: [kh && (0, gh.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Vh ? xh("plotsGame:guideBuildTouch") : Qb(xh)
            }), (0, gh.jsx)(ib, {
              progress: bh.filled,
              goal: bh.total
            })]
          })
        })]
      })
    }

    function Qb(hh) {
      const bh = Rh.A["alt-fire"][0];
      return "Mouse3" === bh ? hh("plotsGame:guideBuildRightClick") : hh("plotsGame:guideBuildKeys", {
        key: (0, Rh.n)(bh)
      })
    }

    function Lb() {
      return (0, gh.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, gh.jsx)(fh.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var pb = Bh(1334),
      db = Bh(1342),
      Ib = Bh(1578),
      Jb = Bh(5972),
      Sb = Bh(45790),
      ab = Bh(10314);
    const Nb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var gb = Bh(10330),
      Fb = Bh(65994),
      sb = Bh(10324);
    const qb = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function zb(hh) {
      let [bh, Bh] = hh;
      return [-Bh, bh]
    }

    function cb(hh, bh) {
      return hh[0] === bh[0] && hh[1] === bh[1]
    }

    function Db(hh, bh) {
      return hh[0] * bh[0] + hh[1] * bh[1] === 0
    }
    const jb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var eb = Bh(10360);

    function Gb(hh, bh, Bh, xh, Vh) {
      return bh < eb.j || bh >= eb.j + eb.n || Math.floor(hh / eb.q) === Math.floor(xh / eb.q) && Math.floor(Bh / eb.q) === Math.floor(Vh / eb.q)
    }
    const yb = "Splitter",
      Pb = "Sorting Gate",
      rb = new Set(eb.D),
      Ub = new Set([...eb.D, "Belt Loader", "Fast Loader", Pb]),
      Ab = new Set(eb.p),
      Mb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Eb(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = qh.l[hh]) || void 0 === Bh ? void 0 : Bh.meta.rootName) && void 0 !== bh ? bh : ""
    }

    function ub(hh) {
      return Eb(hh) === eb.e && (0, eb.M)(qh.l[hh].name)
    }
    var hB = Bh(10316),
      bB = Bh(10338);
    const BB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function xB(hh) {
      var bh, Bh;
      const xh = null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta;
      return (null === xh || void 0 === xh ? void 0 : xh.rootName) !== bB.k ? null : {
        rot: null !== (Bh = xh.rot) && void 0 !== Bh ? Bh : 1,
        half: (0, bB.e)(xh.rootName, xh.metaStr)
      }
    }

    function VB(hh, bh, Bh, xh) {
      return xB(hh(bh, Bh, xh))
    }

    function kB(hh, bh) {
      return null !== bh ? (0, bB.b)(bB.k, hh, bh) : 1 === hh ? bB.k : `${bB.k}|meta|rot${hh}`
    }

    function OB(hh, bh, Bh, xh, Vh) {
      let {
        rot: kh,
        half: Oh
      } = Vh;
      const [vh, Zh] = (0, bB.g)(kh, Oh), Rh = VB(hh, bh + vh, Bh, xh + Zh);
      return null !== Rh && Rh.rot === kh && Rh.half === bB.n[Oh]
    }

    function vB(hh, bh, Bh, xh, Vh) {
      return null === Vh.half || !OB(hh, bh, Bh, xh, Vh)
    }
    var ZB = Bh(10384),
      RB = Bh(65987),
      nB = Bh(10393);
    const oB = [0, 1, 4, 5];

    function WB(hh, bh, Bh, xh) {
      return 0 !== bh && (Bh ? function(hh, bh) {
        return bh === nB.j || void 0 === (0, RB.u)(hh) || (0, RB.g)(hh) === (0, nB.N)(bh)
      }(hh, bh) : !xh || void 0 === (0, RB.u)(hh) || bh === nB.j)
    }

    function TB(hh, bh, Bh, xh, Vh, kh) {
      let Oh = 0;
      for (const vh of oB) {
        const [Zh, Rh, nh] = ZB.g[vh], oh = hh(bh + Zh, Bh + Rh, xh + nh), Wh = (0, RB.l)(oh);
        if (0 === Wh || (0, RB.n)(oh) !== Vh) continue;
        const Th = 1 << (1 ^ vh),
          Hh = Wh === nB.j ? (0, RB.m)(oh) : (0, nB.G)(Wh, 0),
          th = Wh === nB.j || void 0 === (0, RB.u)(oh) || 0 !== ((0, RB.g)(oh) & Th),
          fh = Wh !== nB.j || 0 !== (kh & 1 << vh);
        Hh & Th && th && fh && (Oh |= 1 << vh)
      }
      return Oh
    }

    function HB(hh, bh, Bh, xh) {
      return hh.find((hh => {
        let {
          pos: Vh
        } = hh;
        return Vh[0] === bh && Vh[1] === Bh && Vh[2] === xh
      }))
    }

    function tB(hh, bh, Bh, xh, Vh) {
      const kh = (0, RB.g)(Vh),
        Oh = (0, RB.k)(Vh);
      if ((kh & Oh) === Oh) return Vh;
      let vh = kh;
      return ZB.g.forEach(((kh, Zh) => {
        let [Rh, nh, oh] = kh;
        if (0 === (vh & Oh & 1 << Zh)) return;
        const Wh = hh(bh + Rh, Bh + nh, xh + oh);
        (0, RB.y)(Wh, Vh) || function(hh, bh, Bh) {
          const xh = (0, RB.n)(hh);
          return 0 === (nB.n & 1 << Bh) && void 0 !== xh && (0, RB.n)(bh) === xh && 0 !== ((0, RB.m)(bh) & 1 << (0, ZB.o)(Bh))
        }(Vh, Wh, Zh) || (vh &= ~(1 << Zh))
      })), vh === kh ? Vh : (0, RB.v)(Vh, vh)
    }
    var fB = Bh(66213),
      XB = Bh(6719);

    function KB(hh) {
      const bh = qh.l[hh];
      if (void 0 === bh || 0 === hh) return null;
      const {
        rootName: Bh,
        rot: xh,
        open: Vh,
        metaStr: kh
      } = bh.meta;
      return "door" !== qh.l[Bh].model || Bh.startsWith("_") || null === xh || null === Vh ? null : {
        root: Bh,
        rot: xh,
        open: Vh,
        hingeRight: (0, XB.h)(kh)
      }
    }

    function mB(hh) {
      let {
        root: bh,
        rot: Bh,
        open: xh,
        hingeRight: Vh
      } = hh;
      return Vh ? (0, qh.o)((0, XB.m)(bh, Bh, xh)) : 1 !== Bh || xh ? (0, qh.o)(`${bh}|meta|rot${Bh}|${xh?"open":"closed"}`) : (0, qh.o)(bh)
    }
    const wB = [new class {
      constructor() {
        this.reshapeOffsets = jb
      }
      handles(hh) {
        var bh;
        return "Stairs" === (null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.model)
      }
      affects(hh) {
        return this.handles(hh)
      }
      shape(hh, bh, Bh, xh, Vh) {
        const kh = this.stairsOf(Vh),
          Oh = this.cornerAt(hh, bh, Bh, xh, kh),
          vh = kh.half === sb.b.top ? "top" : "bot";
        return (0, qh.o)(`${qh.l[Vh].meta.rootName}|meta|rot${kh.rot}|${vh}${null===Oh?"":`|${Oh}`}`)
      }
      stairsOf(hh) {
        const {
          rot: bh,
          halfblockPlacement: Bh
        } = qh.l[hh].meta;
        return {
          rot: bh,
          half: Bh
        }
      }
      stairsAt(hh, bh, Bh, xh) {
        const Vh = hh(bh, Bh, xh);
        return this.handles(Vh) ? this.stairsOf(Vh) : null
      }
      cornerAt(hh, bh, Bh, xh, Vh) {
        let {
          rot: kh,
          half: Oh
        } = Vh;
        const vh = qb[kh],
          Zh = Vh => {
            let [vh, Zh] = Vh;
            const Rh = this.stairsAt(hh, bh + vh, Bh, xh + Zh);
            return null !== Rh && Rh.rot === kh && Rh.half === Oh
          },
          Rh = this.stairsAt(hh, bh + vh[0], Bh, xh + vh[1]);
        if (null !== Rh && Rh.half === Oh) {
          const hh = qb[Rh.rot];
          if (Db(vh, hh) && !Zh([-hh[0], -hh[1]])) return cb(hh, zb(vh)) ? "outerLeft" : "outerRight"
        }
        const nh = this.stairsAt(hh, bh - vh[0], Bh, xh - vh[1]);
        if (null !== nh && nh.half === Oh) {
          const hh = qb[nh.rot];
          if (Db(vh, hh) && !Zh(hh)) return cb(hh, zb(vh)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Nb, this.rootIds = new Set(ab.j.map((hh => (0, qh.o)(hh))))
      }
      handles(hh) {
        var bh;
        const Bh = null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta;
        return void 0 !== Bh && this.rootIds.has(Bh.rootId)
      }
      affects(hh) {
        return this.handles(hh)
      }
      placedBy(hh) {
        return qh.l[hh].meta.rootName === ab.o ? null : ab.o
      }
      shape(hh, bh, Bh, xh, Vh) {
        const {
          rootId: kh,
          rootName: Oh,
          rot: vh
        } = qh.l[Vh].meta;
        let Zh = 0;
        return ab.y[vh].forEach(((Vh, Oh) => {
          var Rh;
          let [nh, oh, Wh] = Vh;
          const Th = null === (Rh = qh.l[hh(bh + nh, Bh + oh, xh + Wh)]) || void 0 === Rh ? void 0 : Rh.meta;
          (null === Th || void 0 === Th ? void 0 : Th.rootId) === kh && Th.rot === vh && (Zh |= 1 << Oh)
        })), (0, qh.o)((0, ab.f)(Oh, vh, Zh))
      }
    }, ...gb.d.map((hh => new Fb.e(hh))), new class {
      constructor() {
        this.reshapeOffsets = Mb
      }
      handles(hh) {
        const bh = Eb(hh);
        return rb.has(bh) || bh === eb.e
      }
      affects(hh) {
        const bh = Eb(hh);
        return Ub.has(bh) || Ab.has(bh) || bh === yb || bh === eb.e || void 0 !== eb.b[bh]
      }
      shape(hh, bh, Bh, xh, Vh, kh) {
        const {
          rootName: Oh,
          rot: vh
        } = qh.l[Vh].meta;
        return Oh === eb.e ? kh ? Vh : function(hh, bh, Bh, xh, Vh) {
          const [kh, Oh] = eb.d[Vh - 1];
          for (let vh = 1; vh <= eb.A; vh++) {
            const [Zh, Rh] = [bh - kh * vh, xh - Oh * vh], nh = hh(Zh, Bh, Rh);
            if (Eb(nh) === eb.e && qh.l[nh].meta.rot === Vh && Gb(bh, Bh, xh, Zh, Rh)) return (0, qh.o)((0, eb.V)(Vh, !ub(nh)))
          }
          return (0, qh.o)((0, eb.V)(Vh, !1))
        }(hh, bh, Bh, xh, vh) : (0, qh.o)((0, eb.E)(Oh, vh, function(hh, bh, Bh, xh, Vh) {
          const [kh, Oh] = eb.d[Vh - 1], vh = (Vh, kh) => function(hh, bh, Bh) {
            var xh;
            const Vh = null === (xh = qh.l[hh]) || void 0 === xh ? void 0 : xh.meta;
            if (!Vh) return !1;
            const kh = Vh.rootName,
              Oh = Ub.has(kh) || ub(hh);
            if (!Oh && !Ab.has(kh) && kh !== yb) return !1;
            const [vh, Zh] = eb.d[Vh.rot - 1];
            if (Oh && vh === -bh && Zh === -Bh) return !0;
            if (Ab.has(kh)) return vh === bh && Zh === Bh;
            const Rh = qh.l[hh].name;
            return (kh === yb ? (0, eb.R)(Rh, vh, Zh) : kh === Pb ? [(0, eb.G)(Rh, vh, Zh)] : []).some((hh => {
              let [xh, Vh] = hh;
              return xh === -bh && Vh === -Bh
            }))
          }(hh(bh + Vh, Bh, xh + kh), Vh, kh), Zh = hh(bh - kh, Bh, xh - Oh), Rh = Eb(Zh) === yb && qh.l[Zh].meta.rot === Vh, nh = 1 === eb.b[Eb(hh(bh, Bh - 1, xh))] || -1 === eb.b[Eb(hh(bh, Bh + 1, xh))];
          if (nh || Rh || vh(-kh, -Oh)) return null;
          const oh = vh(-Oh, kh),
            Wh = vh(Oh, -kh);
          if (oh === Wh) return null;
          return oh ? "turnLeft" : "turnRight"
        }(hh, bh, Bh, xh, vh)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = BB, this.rootId = (0, qh.o)(bB.k)
      }
      handles(hh) {
        var bh;
        return (null === (bh = qh.l[hh]) || void 0 === bh ? void 0 : bh.meta.rootId) === this.rootId
      }
      affects(hh) {
        return this.handles(hh)
      }
      shape(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = xB(Vh);
        return kh ? (0, qh.o)(kB(vh.rot, this.reshapedHalf(hh, bh, Bh, xh, vh))) : (0, qh.o)(kB(vh.rot, Oh ? null : this.placedHalf(hh, bh, Bh, xh, vh.rot)))
      }
      placedHalf(hh, bh, Bh, xh, Vh) {
        const [kh, Oh] = hB.b[Vh];
        for (const [vh, Zh] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Rh = bh + Zh * kh,
            nh = xh + Zh * Oh,
            oh = VB(hh, Rh, Bh, nh);
          if (null !== oh && oh.rot === Vh && vB(hh, Rh, Bh, nh, oh)) return vh
        }
        return null
      }
      reshapedHalf(hh, bh, Bh, xh, Vh) {
        if (null !== Vh.half && OB(hh, bh, Bh, xh, Vh)) return Vh.half;
        for (const kh of ["right", "left"]) {
          const [Oh, vh] = (0, bB.g)(Vh.rot, kh), Zh = VB(hh, bh + Oh, Bh, xh + vh);
          if (null !== Zh && Zh.rot === Vh.rot && Zh.half === bB.n[kh]) return kh
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ZB.g
      }
      handles(hh) {
        return void 0 !== (0, RB.u)(hh) || 0 !== (0, RB.l)(hh)
      }
      affects(hh) {
        return this.handles(hh)
      }
      shape(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        if (WB(Vh, (0, RB.l)(Vh), kh, Oh)) return kh && void 0 !== vh && ! function(hh, bh, Bh, xh) {
          return hh.some((hh => {
            let {
              pos: [Vh, kh, Oh]
            } = hh;
            return kh === Bh && Math.abs(Vh - bh) + Math.abs(Oh - xh) <= 1
          }))
        }(vh, bh, Bh, xh) ? Vh : this.standingPane(hh, bh, Bh, xh, Vh, kh, vh);
        if (kh) return tB(hh, bh, Bh, xh, Vh);
        const Zh = (0, RB.c)(Vh);
        return (0, RB.v)(Vh, Oh ? Zh : Zh | (0, RB.k)(Vh))
      }
      standingPane(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = (0, RB.n)(Vh);
        if (void 0 === vh) return Vh;
        const Zh = void 0 === (0, RB.u)(Vh),
          Rh = (0, RB.l)(Vh),
          nh = 0 === Rh ? 0 : Rh === nB.j ? (0, RB.m)(Vh) : (0, nB.G)(Rh, 0),
          oh = kh && void 0 !== Oh && !Zh ? function(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
            const Zh = (0, RB.q)(Vh),
              Rh = void 0 === Zh ? 0 : (0, nB.G)(Zh, 0);
            if (0 === Rh || (Oh & Rh) !== Rh || void 0 !== HB(vh, bh, Bh, xh)) return 0;
            const nh = TB(((bh, Bh, xh) => {
              var Vh, kh;
              return null !== (Vh = null === (kh = HB(vh, bh, Bh, xh)) || void 0 === kh ? void 0 : kh.fromBlock) && void 0 !== Vh ? Vh : hh(bh, Bh, xh)
            }), bh, Bh, xh, kh, Oh);
            return (nh & Rh) === Rh ? nh & ~Oh : 0
          }(hh, bh, Bh, xh, Vh, vh, nh, Oh) : 0,
          Wh = TB(hh, bh, Bh, xh, vh, nh) & ~oh,
          {
            kind: Th,
            arms: Hh,
            sheet: th
          } = (0, nB.X)((0, RB.q)(Vh), Wh, function(hh) {
            return (0, RB.l)(hh) === nB.j ? (0, RB.m)(hh) : 0
          }(Vh), function(hh, bh, Bh, xh, Vh) {
            let kh = 0;
            for (const Oh of oB) {
              if (0 === (Vh & 1 << Oh)) continue;
              const [vh, Zh, Rh] = ZB.g[Oh], nh = hh(bh + vh, Bh + Zh, xh + Rh), oh = (0, RB.l)(nh);
              0 !== oh && (0 === ((oh === nB.j ? (0, RB.m)(nh) : (0, nB.G)(oh, 0)) & 1 << (1 ^ Oh)) && (kh |= 1 << Oh))
            }
            return kh
          }(hh, bh, Bh, xh, nh)),
          fh = Zh ? 0 : kh ? (0, RB.g)(Vh) & nB.n : nB.n;
        if (Th === nB.j) return (0, RB.s)(vh, Th, Hh | fh, th);
        const Xh = 0 !== oh && Th === (0, RB.q)(Vh) ? Hh & Wh : Hh;
        return (0, RB.s)(vh, Th, Zh ? 0 : Xh | fh)
      }
    }, new fB.c, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(hh) {
        return null !== KB(hh)
      }
      affects() {
        return !1
      }
      shape(hh, bh, Bh, xh, Vh, kh, Oh) {
        const vh = KB(Vh);
        if (kh || null === vh) return Vh;
        const [Zh, Rh] = hB.b[vh.rot], nh = KB(hh(bh + Zh, Bh, xh + Rh)), oh = !Oh && null !== nh && nh.root === vh.root && nh.rot === vh.rot && !nh.hingeRight;
        return mB({
          ...vh,
          hingeRight: oh
        })
      }
    }];

    function lB(hh) {
      for (const xh of wB) {
        var bh, Bh;
        if (xh.handles(hh)) return null !== (bh = null === (Bh = xh.placedBy) || void 0 === Bh ? void 0 : Bh.call(xh, hh)) && void 0 !== bh ? bh : null
      }
      return null
    }
    const CB = ["Chest", "Loot Chest", "Moonstone Chest"],
      iB = [{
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

    function YB(hh) {
      return iB.find((bh => bh.exactMatch ? hh === bh.name : hh.includes(bh.name)))
    }
    var QB = Bh(43091),
      LB = Bh(133),
      pB = Bh(54787);
    const dB = new Map([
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
      IB = [...QB.d.blockRemoveActionRoots, ...CB, ...ab.j, "Board", "Code Block", "Custom Lobby Block"],
      JB = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let SB = null;

    function aB() {
      return SB ??= function() {
        const hh = NB(),
          bh = Math.max(...hh.map((hh => qh.l[hh].id))) + 1,
          Bh = new Int32Array(bh),
          xh = new Int32Array(bh),
          Vh = new Uint8Array(bh).fill(1),
          kh = new Uint8Array(bh),
          Oh = new Uint8Array(bh),
          vh = new Array(bh).fill("Air"),
          Zh = new Map,
          Rh = hh => {
            let bh = Zh.get(hh);
            return void 0 === bh && (bh = Zh.size + 1, Zh.set(hh, bh)), bh
          },
          nh = new Set(IB);
        for (const Wh of hh) {
          var oh;
          const {
            id: hh,
            meta: bh,
            altActionable: Zh,
            canBePlacedOver: Th
          } = qh.l[Wh];
          Bh[hh] = Rh(gB(Wh));
          const Hh = bh.stairsCorner;
          if (null === Hh) xh[hh] = Bh[hh];
          else {
            const Bh = Hh.endsWith("Right");
            xh[hh] = Rh(`${bh.rootName}|rot${Bh?bh.rot%4+1:bh.rot}|${bh.halfblockPlacement}|${Hh.replace("Right","Left")}`)
          }
          Vh[hh] = Th ? 1 : 0, kh[hh] = Zh || null !== bh.open || Wh in pB.d || nh.has(bh.rootName) || void 0 !== YB(bh.rootName) ? 1 : 0;
          const {
            rootName: th
          } = bh;
          Oh[hh] = null !== bh.open || CB.includes(th) || th.includes("Bookshelf") || th.includes("Mailbox") ? 1 : 0, vh[hh] = null !== (oh = lB(hh)) && void 0 !== oh ? oh : th
        }
        return {
          kinds: Bh,
          shapes: xh,
          empty: Vh,
          inUse: kh,
          ownAltActionMessage: Oh,
          placingItems: vh
        }
      }(), SB
    }

    function NB() {
      return Object.keys(qh.l).filter((hh => qh.l[hh].name === hh))
    }

    function gB(hh) {
      var bh;
      const Bh = qh.l[hh],
        {
          rootName: xh,
          rot: Vh
        } = Bh.meta,
        kh = (0, RB.u)(Bh.id);
      if (0 !== (0, RB.c)(Bh.id)) {
        if (void 0 !== kh && kh !== Bh.id) return gB(qh.l[kh].name)
      } else if (void 0 !== kh || 0 !== (0, RB.l)(Bh.id)) return xh;
      const [, ...Oh] = (null !== (bh = Bh.rootMetaDesc) && void 0 !== bh ? bh : hh).split("|"), vh = Oh.filter((hh => !("meta" === hh || JB.test(hh) || (0, gb.u)(Bh) && /^[nesw]+$/.test(hh) || ab.j.includes(xh) && /^[lrud]+$/.test(hh) || LB.p.includes(xh) && /^(left|right)$/.test(hh))));
      return [xh, ...vh].map((hh => "fenceGate" === Bh.model && hh === `rot${Vh}` ? "rot" + ((Vh - 1) % 2 + 1) : hh)).join("|")
    }

    function FB(hh, bh) {
      const {
        kinds: Bh,
        shapes: xh
      } = aB();
      return Bh[hh] === Bh[bh] || xh[hh] === xh[bh]
    }

    function sB(hh) {
      return 1 === aB().empty[hh]
    }

    function qB(hh) {
      return aB().placingItems[hh]
    }

    function zB(hh) {
      return dB.get(qh.l[hh].meta.rootName)
    }
    var cB = Bh(66557),
      DB = Bh(889);
    class jB {
      constructor(hh) {
        this.api = hh, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(hh) {
        const bh = DB.l.KW;
        this.chunks = [];
        for (let Bh = 0; Bh < hh.length; Bh += 3) {
          const xh = Math.floor(hh[Bh] / bh),
            Vh = Math.floor(hh[Bh + 1] / bh),
            kh = Math.floor(hh[Bh + 2] / bh);
          this.watches(xh, Vh, kh) || this.chunks.push(xh, Vh, kh)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const hh = performance.now();
        if (hh - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = hh;
        let bh = !1;
        for (let Bh = 0; Bh < this.chunks.length; Bh += 3) {
          const hh = this.api.getChunkVersion(this.chunks[Bh], this.chunks[Bh + 1], this.chunks[Bh + 2]);
          this.versions[Bh / 3] !== hh && (this.versions[Bh / 3] = hh, bh = !0)
        }
        return bh
      }
      watches(hh, bh, Bh) {
        for (let xh = 0; xh < this.chunks.length; xh += 3)
          if (this.chunks[xh] === hh && this.chunks[xh + 1] === bh && this.chunks[xh + 2] === Bh) return !0;
        return !1
      }
    }
    var eB = Bh(66548);

    function GB(hh, bh, Bh, xh, Vh) {
      if (!hh.isBlockInLoadedChunk(bh, xh - 6, Bh) || !hh.isBlockInLoadedChunk(bh, xh + 6 + Vh, Bh) || !hh.canModifyBlockAt(bh, xh, Bh)) return NaN;
      let kh = xh - 1;
      if (0 !== hh.getBlockId(bh, kh, Bh)) {
        for (; kh < xh + 6 && 0 !== hh.getBlockId(bh, kh + 1, Bh);) kh++;
        return kh
      }
      for (; kh > xh - 6;)
        if (kh--, 0 !== hh.getBlockId(bh, kh, Bh)) return kh;
      return NaN
    }

    function yB(hh, bh, Bh, xh, Vh) {
      let kh = 0;
      for (let Oh = xh + 1; Oh <= xh + Vh; Oh++) 0 !== hh.getBlockId(bh, Oh, Bh) && kh++;
      return kh
    }

    function PB(hh) {
      const bh = new Map;
      for (const Oh of hh) {
        var Bh;
        if (Number.isNaN(Oh)) return null;
        bh.set(Oh, (null !== (Bh = bh.get(Oh)) && void 0 !== Bh ? Bh : 0) + 1)
      }
      let xh = NaN,
        Vh = 0;
      for (const [Oh, vh] of bh)(vh > Vh || vh === Vh && Oh < xh) && (xh = Oh, Vh = vh);
      let kh = 0;
      for (const Oh of hh) kh += Math.abs(Oh - xh);
      return kh
    }

    function rB(hh, bh, Bh, xh) {
      const {
        eye: Vh,
        forward: kh,
        tanHalfFovX: Oh,
        tanHalfFovY: vh
      } = hh, [Zh, Rh] = function(hh) {
        let [bh, Bh, xh] = hh;
        const Vh = Math.hypot(bh, xh),
          [kh, Oh] = [xh / Vh, -bh / Vh];
        return [
          [kh, 0, Oh],
          [Bh * Oh, xh * kh - bh * Oh, -Bh * kh]
        ]
      }(kh), [nh, oh] = [bh * Oh, Bh * vh], Wh = kh[0] + nh * Zh[0] + oh * Rh[0], Th = kh[1] + oh * Rh[1], Hh = kh[2] + nh * Zh[2] + oh * Rh[2], th = (xh - Vh[1]) / Th;
      return th > 0 && th < 1 / 0 ? [Vh[0] + th * Wh, Vh[2] + th * Hh] : null
    }
    const UB = "plotsBlueprintPlacementChanged",
      AB = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class MB {
      constructor(hh, bh) {
        this.api = hh, this.localPlayerId = bh, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = hh => {
          var bh, Bh, xh, kh;
          const Oh = null !== (bh = null === (Bh = this.placing) || void 0 === Bh ? void 0 : Bh.rotation) && void 0 !== bh ? bh : 0,
            {
              size: vh
            } = vb(hh, Oh),
            Zh = this.api.mC(this.localPlayerId),
            [Rh, nh] = null !== (xh = null !== (kh = function(hh, bh, Bh, xh) {
              const [Vh, kh, Oh] = bh, [vh, Zh, Rh] = [Math.floor(Bh[0]), Math.floor(Bh[1]), Math.floor(Bh[2])], nh = 6 + Math.max(Vh, Oh) / 2, [oh, Wh] = [Math.ceil(nh + Vh / 2), Math.ceil(nh + Oh / 2)], [Th, Hh] = [vh - oh, Rh - Wh], [th, fh] = [2 * oh + 1, 2 * Wh + 1], Xh = new Float64Array(th * fh), Kh = new Uint16Array(th * fh);
              for (let ih = 0; ih < th; ih++)
                for (let bh = 0; bh < fh; bh++) {
                  const Bh = GB(hh, Th + ih, Hh + bh, Zh, kh);
                  Xh[ih * fh + bh] = Bh, Number.isNaN(Bh) || (Kh[ih * fh + bh] = yB(hh, Th + ih, Hh + bh, Bh, kh))
                }
              const mh = Math.hypot(xh[0], xh[2]),
                wh = [];
              let lh = null,
                Ch = 1 / 0;
              for (let ih = 0; ih + Vh <= th; ih++)
                for (let hh = 0; hh + Oh <= fh; hh++) {
                  const [bh, kh] = [Th + ih, Hh + hh], [Zh, oh] = [bh + Vh / 2 - Bh[0], kh + Oh / 2 - Bh[2]], Wh = Math.hypot(Zh, oh);
                  if (Wh > nh || vh >= bh - 2 && vh < bh + Vh + 2 && Rh >= kh - 2 && Rh < kh + Oh + 2) continue;
                  wh.length = 0;
                  let th = 0;
                  for (let Bh = 0; Bh < Vh; Bh++)
                    for (let bh = 0; bh < Oh; bh++) wh.push(Xh[(ih + Bh) * fh + hh + bh]), th += Kh[(ih + Bh) * fh + hh + bh];
                  const Yh = PB(wh);
                  if (null === Yh) continue;
                  const Qh = Wh + 3 * (Yh + th) + (1 - (0 === mh ? 1 : (Zh * xh[0] + oh * xh[2]) / (Wh * mh))) / 2 * 6;
                  Qh < Ch && (Ch = Qh, lh = [bh, kh])
                }
              return lh
            }(this.api, vh, Zh, this.camera.forward)) && void 0 !== kh ? kh : this.cornerOnTarget(vh)) && void 0 !== xh ? xh : [Math.floor(Zh[0]) + 2, Math.floor(Zh[2])];
          this.placing = {
            id: hh,
            rotation: Oh,
            corner: [Rh, this.playerLevel(), nh],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Vh, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: hh,
            rotation: bh,
            corner: Bh
          } = this.placing, Vh = xh[(xh.indexOf(bh) + 1) % xh.length], [kh, , Oh] = vb(hh, bh).size, [vh, , Zh] = vb(hh, Vh).size;
          this.moveTo(Bh[0] + Math.floor(kh / 2) - Math.floor(vh / 2), Bh[2] + Math.floor(Oh / 2) - Math.floor(Zh / 2), Vh)
        }, this.hoverAt = (hh, bh) => {
          this.placing.hover = [hh, bh], this.moveCentreTo(this.camera, hh, bh)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (hh, bh) => {
          const Bh = this.placing,
            {
              eye: xh,
              forward: Vh,
              tanHalfFovX: kh,
              tanHalfFovY: Oh
            } = this.camera,
            vh = {
              eye: [xh[0], xh[1], xh[2]],
              forward: [Vh[0], Vh[1], Vh[2]],
              tanHalfFovX: kh,
              tanHalfFovY: Oh
            },
            Zh = Bh.corner[1],
            Rh = rB(vh, hh, bh, Zh);
          Bh.hover = null, Bh.drag = Rh && {
            view: vh,
            ground: Rh,
            corner: [Bh.corner[0], Bh.corner[2]],
            level: Zh
          }
        }, this.dragTo = (hh, bh) => {
          const Bh = this.placing.drag,
            xh = Bh && rB(Bh.view, hh, bh, Bh.level);
          null !== Bh && null !== xh && this.moveTo(Bh.corner[0] + Math.round(xh[0] - Bh.ground[0]), Bh.corner[1] + Math.round(xh[1] - Bh.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const hh = this.view;
          hh.waiting || (hh.blocked ? this.OW({
            ...hh,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const hh = this.placing,
            {
              id: bh,
              rotation: Bh,
              corner: xh
            } = hh;
          this.api.sendMessageToServer(Vh, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: bh,
            plotsCornerX: xh[0],
            plotsCornerY: xh[1],
            plotsCornerZ: xh[2],
            plotsRotation: Bh
          }), hh.sent = {
            atMs: performance.now(),
            corner: [...xh],
            rotation: Bh,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Vh, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new jB(hh), this.meshes = new eB.o(hh)
      }
      getView() {
        return this.view
      }
      pW() {
        const hh = this.placing;
        null !== hh && (null !== hh.sent && !hh.sent.timedOut && performance.now() - hh.sent.atMs > Sb.d ? (hh.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(hh) || this.chunkWatch.changed() || this.view.settled !== EB(hh, this.view.blocked)) && this.update())
      }
      afterRender(hh) {
        ! function(hh, bh) {
          for (let Bh = 0; Bh < 3; Bh++) bh.eye[Bh] = hh.cameraPosition[Bh], bh.forward[Bh] = hh.cameraDirection[Bh];
          bh.tanHalfFovX = hh.tanHalfFovX, bh.tanHalfFovY = hh.tanHalfFovY
        }(hh, this.camera);
        const bh = this.placing;
        null !== bh && null !== bh.hover && this.moveCentreTo(this.camera, bh.hover[0], bh.hover[1])
      }
      QW(hh) {
        const bh = this.placing;
        if (null === bh || null === bh.sent || "active" !== hh[0]) return;
        const {
          sent: Bh
        } = bh, [, xh, Vh, kh, Oh, vh, Zh] = hh;
        Vh && xh === bh.id && Zh === Bh.rotation && kh === Bh.corner[0] && Oh === Bh.corner[1] && vh === Bh.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(hh) {
        let [bh, , Bh] = hh;
        const xh = this.api.getTargetedBlock();
        if (null === xh) return null;
        const [Vh, , kh] = xh.position;
        return [Vh - Math.floor(bh / 2), kh - Math.floor(Bh / 2)]
      }
      playerLevel() {
        var hh;
        const [bh, Bh, xh] = this.api.mC(this.localPlayerId);
        if (null !== (hh = this.api.getLocalPlayerMovement()) && void 0 !== hh && hh.onGround) return Math.ceil(Bh - .01);
        const [Vh, kh, Oh] = [Math.floor(bh), Math.floor(Bh), Math.floor(xh)];
        for (let vh = kh; vh >= kh - 2; vh--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vh, vh, Oh))) return vh + 1;
        return kh
      }
      followPlayerLevel(hh) {
        if (uB(hh)) return !1;
        const bh = this.playerLevel();
        return bh !== hh.corner[1] && (hh.corner[1] = bh, !0)
      }
      moveCentreTo(hh, bh, Bh) {
        const xh = this.placing,
          Vh = rB(hh, bh, Bh, xh.corner[1]);
        if (null !== Vh) {
          const [hh, , bh] = vb(xh.id, xh.rotation).size;
          this.moveTo(Math.round(Vh[0] - hh / 2), Math.round(Vh[1] - bh / 2))
        }
      }
      moveTo(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const xh = this.placing;
        if (uB(xh)) return;
        const [Vh, kh, Oh] = xh.corner;
        if (this.centreOnPlot(Vh, Oh) && !this.centreOnPlot(hh, bh, Bh))
          if (this.centreOnPlot(hh, Oh, Bh)) bh = Oh;
          else {
            if (!this.centreOnPlot(Vh, bh, Bh)) return;
            hh = Vh
          } hh === Vh && bh === Oh && Bh === xh.rotation || (xh.rotation = Bh, xh.corner = [hh, kh, bh], xh.moved = !0, xh.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: xh,
          corner: Vh
        } = this.placing, [kh, , Oh] = vb(xh, Bh).size;
        return this.api.canModifyBlockAt(hh + Math.floor(kh / 2), Vh[1], bh + Math.floor(Oh / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.OW(null)
      }
      update() {
        const {
          id: hh,
          rotation: bh,
          corner: Bh,
          refusals: xh
        } = this.placing, Vh = new eB.n, kh = [];
        let Oh = !1,
          vh = 0;
        for (const {
            offset: oh,
            block: Wh
          }
          of vb(hh, bh).cells) {
          const [hh, bh, xh] = [Bh[0] + oh[0], Bh[1] + oh[1], Bh[2] + oh[2]];
          kh.push(hh, bh, xh);
          const Zh = !this.api.canModifyBlockAt(hh, bh, xh),
            Rh = this.api.getBlockId(hh, bh, xh),
            nh = !sB(Rh) && !FB(this.api.blockNameToBlockId(Wh), Rh);
          Oh ||= Zh, vh += nh ? 1 : 0, Zh || nh ? Vh.add(hh, bh, xh, eB.h, eB.d) : Vh.add(hh, bh, xh, zB(Wh), AB, (0, cB.g)(Wh))
        }
        this.chunkWatch.watch(kh), this.meshes.show(Vh.toArray());
        const Zh = this.view,
          Rh = uB(this.placing),
          nh = EB(this.placing, Oh);
        (null === Zh || void 0 === Zh ? void 0 : Zh.id) === hh && Zh.blocked === Oh && Zh.toClear === vh && Zh.waiting === Rh && Zh.refusals === xh && Zh.settled === nh || this.OW({
          id: hh,
          blocked: Oh,
          toClear: vh,
          waiting: Rh,
          refusals: xh,
          settled: nh
        })
      }
      OW(hh) {
        this.view = hh, ih.i.OW(UB, hh, !0)
      }
    }

    function EB(hh, bh) {
      let {
        moved: Bh,
        stillSinceMs: xh
      } = hh;
      return !bh && performance.now() - xh >= (Bh ? 1500 : 6e3)
    }

    function uB(hh) {
      let {
        sent: bh
      } = hh;
      return null !== bh && !bh.timedOut
    }
    var hx = Bh(7492);
    class bx {
      constructor(hh) {
        this.placement = hh, this.press = null
      }
      down(hh) {
        if (null !== this.press) return !1;
        const {
          id: bh,
          mouse: Bh,
          x: xh,
          y: Vh,
          atMs: kh
        } = hh;
        return this.press = {
          id: bh,
          mouse: Bh,
          x: xh,
          y: Vh,
          atMs: kh,
          moved: !1
        }, Bh || this.placement.beginDrag(hh.ndcX, hh.ndcY), !0
      }
      move(hh) {
        const bh = this.press;
        null !== bh && bh.id === hh.id && (bh.moved ||= Math.hypot(hh.x - bh.x, hh.y - bh.y) > 8), hh.mouse ? this.placement.hoverAt(hh.ndcX, hh.ndcY) : (null === bh || void 0 === bh ? void 0 : bh.id) === hh.id && this.placement.dragTo(hh.ndcX, hh.ndcY)
      }
      up(hh) {
        const bh = this.press;
        (null === bh || void 0 === bh ? void 0 : bh.id) === hh.id && (this.move(hh), this.end(), !bh.moved && (bh.mouse || hh.atMs - bh.atMs <= 250) && this.placement.tap())
      }
      cancel(hh) {
        var bh;
        (null === (bh = this.press) || void 0 === bh ? void 0 : bh.id) === hh && this.end()
      }
      leave(hh) {
        let {
          id: bh,
          mouse: Bh
        } = hh;
        Bh && this.placement.endHover(), this.cancel(bh)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Bx = "PlotsPlacementLayer";

    function xx(hh) {
      let {
        placement: bh
      } = hh;
      return null === (0, Zh.i)(UB, bh.getView()) ? null : (0, gh.jsx)(Vx, {
        placement: bh
      })
    }

    function Vx(hh) {
      let {
        placement: bh
      } = hh;
      (0, hx.b)(!0, !0, Bx);
      const Bh = (0, kh.useMemo)((() => new bx(bh)), [bh]);
      return (0, gh.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: hh => {
          "mouse" === hh.pointerType && 0 !== hh.button || !Bh.down(kx(hh)) || hh.currentTarget.setPointerCapture(hh.pointerId)
        },
        onPointerMove: hh => {
          Bh.move(kx(hh))
        },
        onPointerUp: hh => {
          Bh.up(kx(hh))
        },
        onPointerCancel: hh => {
          Bh.cancel(hh.pointerId)
        },
        onLostPointerCapture: hh => {
          Bh.cancel(hh.pointerId)
        },
        onPointerLeave: hh => {
          Bh.leave(kx(hh))
        },
        "aria-hidden": !0
      })
    }

    function kx(hh) {
      const {
        left: bh,
        top: Bh,
        width: xh,
        height: Vh
      } = hh.currentTarget.getBoundingClientRect();
      return {
        id: hh.pointerId,
        mouse: "mouse" === hh.pointerType,
        x: hh.clientX,
        y: hh.clientY,
        ndcX: (hh.clientX - bh) / xh * 2 - 1,
        ndcY: 1 - (hh.clientY - Bh) / Vh * 2,
        atMs: hh.timeStamp
      }
    }

    function Ox() {
      return (0, Ib.u)().some((hh => hh !== Ib.f && hh !== Bx))
    }
    const vx = 2500;

    function Zx(hh) {
      let {
        hud: bh,
        guide: Bh,
        tracker: xh,
        placement: Vh,
        children: Oh
      } = hh;
      const {
        t: oh
      } = (0, nh.D)(), {
        isTouchScreen: Wh
      } = (0, vh.m)(["isTouchScreen"]), Th = (0, Zh.i)(Tb, bh.getGuide()), Hh = (0, Zh.i)(Wb, bh.getPlot()), th = (0, Zh.i)(Zb, xh.get()), fh = function(hh) {
        const {
          loadingOverlayVisible: bh
        } = (0, vh.m)(["loadingOverlayVisible"]), Bh = (0, pb.n)(), xh = (0, Jb.c)(), [Vh, Oh] = (0, kh.useState)(Ox);
        (0, kh.useEffect)((() => {
          const hh = () => {
            Oh(Ox())
          };
          hh();
          const bh = (0, Ib.r)(hh),
            Bh = (0, Ib.n)(hh);
          return () => {
            bh(), Bh()
          }
        }), []);
        const Rh = (0, Zh.i)(UB, hh.getView()),
          nh = "clientGame" === (0, db.w)(Bh);
        return {
          hudHidden: xh || bh,
          journalOpen: nh,
          covered: Vh || Bh.length > 0 && !nh,
          placing: null === Rh ? null : Rh.settled ? "placeBuild" : "placeSpot"
        }
      }(Vh), Xh = function(hh, bh, Bh) {
        return "none" === hh[0] || Bh.hudHidden || Bh.journalOpen || Bh.covered ? null : null !== Bh.placing ? Bh.placing : null !== bh ? "build" : "choose" === hh[1] ? "openJournal" : null
      }(Th, null === th ? null : th.id, fh), Kh = function() {
        const [hh, bh] = (0, kh.useState)(null), [Bh, xh] = (0, kh.useState)(!1);
        return (0, Zh.h)(Hb, (() => {
          bh(performance.now())
        })), (0, kh.useEffect)((() => {
          if (null === hh) return;
          const bh = window.setTimeout((() => {
              xh(!0)
            }), vx),
            Bh = window.setTimeout((() => {
              xh(!1)
            }), 7500);
          return () => {
            window.clearTimeout(bh), window.clearTimeout(Bh)
          }
        }), [hh]), Bh
      }() && !fh.hudHidden && !fh.covered && !fh.journalOpen && null === fh.placing, [mh, wh] = (0, kh.useState)(!1);
      (0, kh.useEffect)((() => {
        fh.journalOpen && wh(!0)
      }), [fh.journalOpen]);
      const [lh, ih] = (0, kh.useState)(null), [Yh, Qh] = (0, kh.useState)(null), [Lh, ph] = (0, kh.useState)(null), dh = (0, kh.useMemo)((() => ({
        hint: Xh,
        journalRef: ih,
        placementCardRef: Qh,
        buildRef: ph
      })), [Xh]), Ih = "plot" === Hh[0] && "own" === Hh[5], Jh = Wh && !mh && Ih ? {
        onSkip: Bh.skip
      } : null;
      return (0, gh.jsxs)(Ch.Provider, {
        value: dh,
        children: [Oh, "openJournal" === Xh && null !== lh && (0, gh.jsx)(lb, {
          target: lh,
          placement: "left",
          spotlight: Jh,
          children: Wh ? oh("plotsGame:guideOpenJournal") : oh("plotsGame:guideOpenJournalKeys", {
            key: (0, Rh.n)(Fh)
          })
        }), "placeSpot" === Xh && null !== Yh && (0, gh.jsxs)(gh.Fragment, {
          children: [Wh && (0, gh.jsx)(Lb, {}), (0, gh.jsx)(lb, {
            target: Yh,
            placement: "top",
            children: oh(Wh ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Xh && null !== Lh && null !== Yh && (0, gh.jsx)(lb, {
          target: Wh ? Lh : Yh,
          placement: "top",
          children: oh(Wh ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Xh && null !== th && (0, gh.jsx)(Yb, {
          progress: th,
          guide: Bh
        }), Kh && null !== lh && (0, gh.jsx)(lb, {
          target: lh,
          placement: "left",
          children: oh("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Rx = Bh(66183),
      nx = Bh(66190);
    class ox {
      constructor(hh, bh, Bh) {
        this.api = hh, this.localPlayerId = bh, this.nextCell = Bh, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = hh => {
          this.hand = hh
        }
      }
      afterRender(hh) {
        const bh = this.hand;
        if (null === bh) return;
        const Bh = this.nextCell.get();
        if (null === Bh) return void(0, Rx.e)(bh, !0);
        const xh = (0, nx.c)(bh, hh, this.api.getPositionView(this.localPlayerId), Bh, 1, 40);
        null !== xh && (0, Rx.d)(bh, Math.round(100 * xh.x) / 100, Math.round(100 * xh.y) / 100)
      }
    }
    var Wx = Bh(1924),
      Tx = Bh(7498),
      Hx = Bh(1114);
    const tx = {
        farm_hut: Bh.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Bh.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Bh.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Bh.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Bh.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Bh.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Bh.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Bh.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Bh.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Bh.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Bh.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Bh.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      fx = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Xx = ["market_stand", "rusticHome_tent", "farm_hut"].map((hh => ({
        id: hh,
        blocks: vb(hh, 0).cells.length
      }))).sort(((hh, bh) => hh.blocks - bh.blocks)).map(((hh, bh) => ({
        ...hh,
        effortKey: fx[bh]
      })));

    function Kx(hh) {
      let {
        onBuild: bh
      } = hh;
      const {
        t: Bh
      } = (0, nh.D)();
      return (0, gh.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, gh.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, gh.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Bh("plotsGame:guidePickTitle")
          }), (0, gh.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, gh.jsx)("img", {
              src: Xb,
              alt: "",
              draggable: !1
            }), Bh("plotsGame:guidePickNote")]
          }), (0, gh.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Xx.map((hh => {
              let {
                id: xh,
                blocks: Vh,
                effortKey: kh
              } = hh;
              return (0, gh.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, gh.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    bh(xh)
                  },
                  children: (0, gh.jsx)("img", {
                    src: tx[xh],
                    alt: "",
                    draggable: !1
                  })
                }), (0, gh.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, gh.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, gh.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Bh(ph(xh).displayName.translationKey)
                    }), (0, gh.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Bh(kh)
                    }), (0, gh.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Bh("plotsGame:journalBlocks", {
                        blocks: String(Vh)
                      })
                    })]
                  }), (0, gh.jsx)(Wx.l, {
                    onClick: () => {
                      bh(xh)
                    },
                    children: Bh("plotsGame:placementBuild")
                  })]
                })]
              }, xh)
            }))
          })]
        })
      })
    }

    function mx(hh) {
      let {
        direction: bh,
        disabled: Bh,
        onTurn: xh
      } = hh;
      const {
        t: Vh
      } = (0, nh.D)();
      return (0, gh.jsx)("div", {
        className: Wh()("PlotsJournalArrow", bh),
        children: (0, gh.jsx)(Wx.c, {
          disabled: Bh,
          ariaLabel: Vh("Forward" === bh ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            xh(bh)
          },
          children: (0, gh.jsx)(fh.b, {
            name: "angle-up"
          })
        })
      })
    }
    var wx = Bh(6202);
    const lx = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Cx(hh) {
      let {
        page: bh,
        building: Bh,
        onBuild: xh,
        onPutAway: Vh
      } = hh;
      const {
        t: kh
      } = (0, nh.D)(), {
        displayName: Oh,
        tier: vh
      } = ph(bh.id), Zh = vb(bh.id, 0).cells.length, Rh = "locked" === bh.state, oh = Bh ? Wx.c : Wx.l;
      return (0, gh.jsxs)("article", {
        className: Wh()("PlotsJournalPage", {
          Locked: Rh
        }),
        children: [(0, gh.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: kh(Oh.translationKey)
        }), (0, gh.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [kh(lx[vh]), " \xb7 ", kh("plotsGame:journalBlocks", {
            blocks: String(Zh)
          })]
        }), (0, gh.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Lh.map((hh => (0, gh.jsx)("img", {
            className: Wh()({
              Shown: hh === bh.id
            }),
            src: tx[hh],
            alt: "",
            draggable: !1
          }, hh))), "completed" === bh.state && (0, gh.jsx)("span", {
            className: "PlotsJournalStamp",
            children: kh("plotsGame:journalBuilt")
          }), Rh && (0, gh.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, gh.jsx)(fh.b, {
              name: "lock"
            })
          })]
        }), null !== bh.note && (0, gh.jsx)("p", {
          className: "PlotsJournalNote",
          children: kh(bh.note)
        }), (0, gh.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === bh.state && (0, gh.jsx)("p", {
            className: "PlotsJournalHint",
            children: kh("plotsGame:journalLocked", {
              name: kh(ph(bh.unlockedBy).displayName.translationKey)
            })
          }), bh.active && (0, gh.jsxs)(gh.Fragment, {
            children: [(0, gh.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: kh("plotsGame:journalBuilding")
            }), (0, gh.jsx)(Wx.f, {
              onClick: Vh,
              children: kh("plotsGame:journalPutAway")
            })]
          }), !Rh && !bh.active && (0, gh.jsx)(oh, {
            onClick: () => {
              xh(bh.id)
            },
            children: kh("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ix(hh) {
      let {
        className: bh,
        page: Bh,
        hidden: xh,
        building: Vh,
        journal: Oh
      } = hh;
      const vh = (0, kh.useRef)(null);
      return (0, wx.b)(vh, xh), (0, gh.jsxs)("div", {
        ref: vh,
        className: Wh()("PlotsJournalSide", bh),
        children: [void 0 !== Bh && (0, gh.jsx)(Cx, {
          page: Bh,
          building: Vh,
          onBuild: Oh.build,
          onPutAway: Oh.putAway
        }), void 0 === Bh && (0, gh.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Yx = Bh(2598);

    function Qx(hh) {
      return Math.cos((0, Yx.e)(hh))
    }

    function Lx(hh) {
      return (0, Yx.r)(Math.acos(LB.e.clamp(hh, -1, 1)))
    }

    function px(hh, bh, Bh, xh, Vh) {
      const kh = Math.abs(bh - hh),
        Oh = (0, Yx.r)(Vh / (Bh * Math.abs(Math.sin((0, Yx.e)(hh))))),
        vh = 450 * Math.min(1, kh / xh),
        Zh = Oh > 0 ? 3 * kh / Oh : 1 / 0;
      return Math.round(Math.max(120, Math.min(vh, Zh)))
    }
    class dx {
      constructor() {
        this.samples = []
      }
      add(hh, bh) {
        for (this.samples.push({
            x: hh,
            at: bh
          }); bh - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const hh = this.samples[0],
          bh = this.samples[this.samples.length - 1];
        return bh.at > hh.at ? (bh.x - hh.x) / (bh.at - hh.at) : 0
      }
    }
    var Ix = Bh(3689);

    function Jx(hh) {
      return Lx(new DOMMatrixReadOnly(getComputedStyle(hh).transform).m11)
    }

    function Sx(hh, bh) {
      hh.style.transform = `rotateY(${-bh}deg)`, hh.classList.add("Turning")
    }

    function ax(hh, bh, Bh) {
      const [xh, Vh] = (0, kh.useState)(Bh), Oh = (0, kh.useRef)(null), vh = (0, kh.useRef)(null), Zh = (0, kh.useRef)({
        Forward: null,
        Back: null
      }), Rh = bh ? 2 : 1, nh = bh ? 180 : 90, oh = xh - xh % Rh, Wh = oh > 0, Th = oh + Rh < hh, Hh = (0, kh.useCallback)((() => {
        const hh = vh.current;
        return null === hh ? oh : (vh.current = null, hh.animation.cancel(), (bh = Zh.current[hh.direction]).style.transform = "", bh.classList.remove("Turning"), null === hh.next ? oh : (Vh(hh.next), hh.next));
        var bh
      }), [oh]), th = (0, kh.useCallback)(((hh, bh, Bh, xh) => {
        const Vh = Zh.current[hh],
          kh = Jx(Vh),
          Oh = bh === ("Forward" === hh) ? nh : 0;
        Sx(Vh, Oh);
        const oh = Vh.animate([{
          transform: `rotateY(${-kh}deg)`
        }, {
          transform: `rotateY(${-Oh}deg)`
        }], {
          duration: (0, Ix.d)() ? 0 : px(kh, Oh, Vh.offsetWidth, nh, Oh > kh ? -Bh : Bh),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        vh.current = {
          direction: hh,
          animation: oh,
          next: bh ? xh + ("Forward" === hh ? Rh : -Rh) : null
        }, oh.onfinish = () => {
          var hh;
          (null === (hh = vh.current) || void 0 === hh ? void 0 : hh.animation) === oh && Hh()
        }
      }), [Rh, nh, Hh]), fh = (0, kh.useCallback)((bh => {
        if (null !== Oh.current) return;
        const Bh = Hh();
        ("Forward" === bh ? Bh + Rh < hh : Bh > 0) && th(bh, !0, 0, Bh)
      }), [Hh, th, Rh, hh]);
      (0, kh.useEffect)((() => () => {
        var hh;
        null === (hh = vh.current) || void 0 === hh || hh.animation.cancel()
      }), []), (0, kh.useEffect)((() => {
        const hh = hh => {
          var bh;
          hh.pointerId !== (null === (bh = Oh.current) || void 0 === bh ? void 0 : bh.pointerId) || Oh.current.following || (Oh.current = null)
        };
        return window.addEventListener("pointerup", hh), () => {
          window.removeEventListener("pointerup", hh)
        }
      }), []);
      const Xh = (hh, bh, Bh) => {
          const xh = function(hh, bh, Bh, xh) {
            return (hh < 0 ? Bh : xh) ? LB.e.clampAbs(hh, bh) : Math.sign(hh) * bh * (1 - 1 / (.55 * Math.abs(hh) / bh + 1))
          }(hh.base + Bh, Rh * hh.width, Th, Wh);
          return "Forward" === bh ? Math.min(xh, 0) : Math.max(xh, 0)
        },
        Kh = (hh, bh) => {
          const Bh = Oh.current;
          if (Oh.current = null, null === Bh.direction) return;
          Bh.speed.add(hh, bh);
          const xh = Bh.speed.get(),
            Vh = Xh(Bh, Bh.direction, hh - Bh.x);
          th(Bh.direction, null !== function(hh, bh, Bh, xh, Vh) {
            if (Math.abs(bh) >= .3 ? Math.sign(bh) !== Math.sign(hh) : Math.abs(hh) < .5 * Bh) return null;
            const kh = hh < 0 ? "Forward" : "Back";
            return ("Forward" === kh ? xh : Vh) ? kh : null
          }(Vh, xh, Rh * Bh.width, Th, Wh), xh, oh)
        },
        mh = {
          onPointerDown: hh => {
            var bh;
            if (!hh.isPrimary || 0 !== hh.button || null !== vh.current && null !== hh.target.closest("button")) return;
            const Bh = new dx;
            Bh.add(hh.clientX, hh.timeStamp);
            const xh = Zh.current.Forward.offsetWidth,
              Vh = vh.current;
            vh.current = null;
            let kh = 0;
            if (null !== Vh) {
              const bh = Zh.current[Vh.direction],
                Bh = Jx(bh);
              Vh.animation.cancel(), Sx(bh, Bh), kh = function(hh, bh, Bh, xh) {
                return (hh < 0 ? Bh : xh) ? hh : Math.sign(hh) * bh * (1 / (1 - Math.min(Math.abs(hh) / bh, .99)) - 1) / .55
              }(function(hh, bh, Bh, xh) {
                return Bh * (Qx(bh) - Qx("Forward" === hh ? 0 : xh))
              }(Vh.direction, Bh, xh, nh), Rh * xh, Th, Wh), hh.currentTarget.setPointerCapture(hh.pointerId)
            }
            Oh.current = {
              pointerId: hh.pointerId,
              x: hh.clientX,
              y: hh.clientY,
              base: kh,
              width: xh,
              following: null !== Vh,
              direction: null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.direction) && void 0 !== bh ? bh : null,
              speed: Bh
            }
          },
          onPointerMove: hh => {
            const bh = Oh.current;
            if (null === bh || hh.pointerId !== bh.pointerId) return;
            if (0 === hh.buttons) return void Kh(hh.clientX, hh.timeStamp);
            const Bh = hh.clientX - bh.x;
            !bh.following && function(hh, bh) {
              return Math.abs(hh) > 8 && Math.abs(hh) > Math.abs(bh)
            }(Bh, hh.clientY - bh.y) && (bh.following = !0, bh.direction = Bh < 0 ? "Forward" : "Back", hh.currentTarget.setPointerCapture(hh.pointerId)), null !== bh.direction && (bh.speed.add(hh.clientX, hh.timeStamp), Sx(Zh.current[bh.direction], function(hh, bh, Bh, xh) {
              const Vh = Bh * Qx("Forward" === hh ? 0 : xh) + bh;
              return LB.e.clamp(Lx(Vh / Bh), 0, xh)
            }(bh.direction, Xh(bh, bh.direction, Bh), bh.width, nh)))
          },
          onPointerUp: hh => {
            var bh;
            hh.pointerId === (null === (bh = Oh.current) || void 0 === bh ? void 0 : bh.pointerId) && Kh(hh.clientX, hh.timeStamp)
          },
          onPointerCancel: hh => {
            const bh = Oh.current;
            hh.pointerId === (null === bh || void 0 === bh ? void 0 : bh.pointerId) && (Oh.current = null, null !== bh.direction && th(bh.direction, !1, 0, oh))
          }
        };
      return {
        first: oh,
        step: Rh,
        canGoBack: Wh,
        canGoForward: Th,
        turnPage: fh,
        leaves: Zh,
        pagesHandlers: mh
      }
    }

    function Nx(hh, bh) {
      return hh > bh && hh >= 600
    }

    function gx(hh) {
      let {
        journal: bh,
        hud: Bh,
        guide: xh
      } = hh;
      const {
        t: Vh
      } = (0, nh.D)(), vh = (0, Zh.i)(ah, bh.getPages()), Rh = (0, Zh.i)(Tb, Bh.getGuide()), oh = vh.find((hh => hh.active)), Th = (Hh = Rh, th = void 0 === oh ? null : oh.id, "active" === Hh[0] && null === th);
      var Hh, th;
      const fh = (0, Hx.k)(Nx),
        {
          first: Xh,
          step: Kh,
          canGoBack: lh,
          canGoForward: Ch,
          turnPage: ih,
          leaves: Yh,
          pagesHandlers: Qh
        } = ax(vh.length, fh, (() => function(hh) {
          const bh = hh.findIndex((hh => hh.active));
          return -1 !== bh ? bh : Math.max(0, hh.findIndex((hh => "open" === hh.state)))
        }(vh)));
      (0, kh.useEffect)((() => {
        bh.onOpened()
      }), [bh]), (0, mh.e)((hh => !Th && ("ArrowLeft" === hh.code || "ArrowRight" === hh.code) && !(0, wh.isTypingInInput)()), (hh => {
        hh.stopPropagation(), ih("ArrowLeft" === hh.code ? "Back" : "Forward")
      }));
      const Lh = void 0 !== oh,
        ph = (hh, Bh, xh) => (0, gh.jsx)(ix, {
          className: hh,
          page: Bh >= 0 && Bh < vh.length ? vh[Bh] : void 0,
          hidden: xh,
          building: Lh,
          journal: bh
        });
      return (0, gh.jsx)(Tx.c, {
        close: Oh.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, gh.jsxs)("section", {
          className: Wh()("PlotsJournal", {
            Spread: fh
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Vh("plotsGame:journalTitle"),
          children: [(0, gh.jsx)(Wx.j, {
            className: "PlotsJournalClose",
            onClick: Oh.p
          }), "active" === Rh[0] && (0, gh.jsx)(wb, {
            className: "PlotsJournalGuideSkip",
            onSkip: xh.skip
          }), Th && (0, gh.jsx)(Kx, {
            onBuild: bh.build
          }), !Th && (0, gh.jsx)(mx, {
            direction: "Back",
            disabled: !lh,
            onTurn: ih
          }), (0, gh.jsx)("div", {
            hidden: Th,
            className: "PlotsJournalBookPages",
            ...Qh,
            children: (0, gh.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [fh && ph("Left", Xh - 2, !0), ph("Right", Xh + 2 * Kh - 1, !0), (0, gh.jsxs)("div", {
                ref: hh => {
                  Yh.current.Back = hh
                },
                className: "PlotsJournalLeaf Back",
                children: [ph("Recto", Xh - 1, !0), fh && ph("Verso", Xh, !1)]
              }), (0, gh.jsxs)("div", {
                ref: hh => {
                  Yh.current.Forward = hh
                },
                className: "PlotsJournalLeaf Forward",
                children: [ph("Recto", Xh + Kh - 1, !1), fh && ph("Verso", Xh + Kh, !0)]
              })]
            })
          }), !Th && (0, gh.jsx)(mx, {
            direction: "Forward",
            disabled: !Ch,
            onTurn: ih
          })]
        })
      })
    }

    function Fx(hh, bh, Bh, xh, Vh) {
      const kh = Math.hypot(...bh.dir);
      if (!Number.isFinite(kh) || 0 === kh) return -1;
      const {
        from: Oh,
        reach: vh,
        solid: Zh
      } = bh, Rh = [bh.dir[0] / kh, bh.dir[1] / kh, bh.dir[2] / kh], nh = null === Zh ? vh : Math.min(vh, function(hh, bh, Bh) {
        const xh = sx(hh, bh, Bh);
        if (xh !== 1 / 0) return xh;
        return (Bh[0] + .5 - hh[0]) * bh[0] + (Bh[1] + .5 - hh[1]) * bh[1] + (Bh[2] + .5 - hh[2]) * bh[2]
      }(Oh, Rh, Zh) + .75);
      let oh = -1,
        Wh = 1 / 0,
        Th = 1 / 0;
      for (let Hh = 0; Hh < hh.length; Hh += 4) {
        const bh = [hh[Hh], hh[Hh + 1], hh[Hh + 2]],
          kh = Vh(Hh) ? vh : nh;
        let Zh = -1,
          th = sx(Oh, Rh, bh);
        if (th > kh) {
          const hh = [bh[0] + .5 - Oh[0], bh[1] + .5 - Oh[1], bh[2] + .5 - Oh[2]];
          if (th = hh[0] * Rh[0] + hh[1] * Rh[1] + hh[2] * Rh[2], th <= 0 || th > kh) continue;
          if (Zh = Math.hypot(hh[0] - th * Rh[0], hh[1] - th * Rh[1], hh[2] - th * Rh[2]), Zh > .7 || !xh(Hh)) continue
        }(Zh < Wh || Zh === Wh && th < Th) && Bh(Hh) && (oh = Hh, Wh = Zh, Th = th)
      }
      return oh
    }

    function sx(hh, bh, Bh) {
      let xh = 0,
        Vh = 1 / 0;
      for (let kh = 0; kh < 3; kh++) {
        const Oh = Bh[kh] - hh[kh];
        if (0 === bh[kh]) {
          if (Oh > 0 || Oh + 1 < 0) return 1 / 0;
          continue
        }
        const vh = Oh / bh[kh],
          Zh = (Oh + 1) / bh[kh];
        xh = Math.max(xh, Math.min(vh, Zh)), Vh = Math.min(Vh, Math.max(vh, Zh))
      }
      return xh <= Vh ? xh : 1 / 0
    }
    var qx = Bh(43039),
      zx = Bh(65999),
      cx = Bh(66008);
    const Dx = [1, 1, 1];
    class jx {
      constructor(hh) {
        this.api = hh, this.meshes = null, this.shown = null
      }
      show(hh) {
        if (!(0, qx.i)(hh, this.shown))
          if (this.shown = null === hh ? null : [hh[0], hh[1], hh[2]], null !== this.meshes)
            for (const bh of this.meshes) this.api.setGameMesh(bh, null === hh ? {
              visible: !1
            } : {
              anchor: hh,
              visible: !0
            });
          else if (null !== hh) {
          const bh = [zx.f, zx.f, zx.f, 0, 0, 0];
          this.meshes = [this.build([bh], zx.j, hh), this.build((0, zx.e)(), zx.p, hh)]
        }
      }
      dispose() {
        for (const bh of null !== (hh = this.meshes) && void 0 !== hh ? hh : []) {
          var hh;
          this.api.disposeGameMesh(bh)
        }
        this.meshes = null, this.shown = null
      }
      build(hh, bh, Bh) {
        return (0, cx.p)(this.api, hh, {
          rgb: Dx,
          alpha: bh,
          onTop: !0
        }, Bh)
      }
    }

    function ex(hh, bh) {
      const Bh = DB.l.cH / 2;
      return hh[0] < bh[0] + Bh && hh[0] + 1 > bh[0] - Bh && hh[1] < bh[1] + DB.l.DH && hh[1] + 1 > bh[1] && hh[2] < bh[2] + Bh && hh[2] + 1 > bh[2] - Bh
    }

    function Gx(hh, bh) {
      return hh.getClientOption(bh, "blockReach") + 1
    }
    class yx {
      constructor(hh, bh, Bh) {
        this.api = hh, this.localPlayerId = bh, this.foreseen = Bh, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(hh) {
        this.cells = hh
      }
      playerMoved() {
        return Px(this.api.getPositionView(this.localPlayerId)).some(((hh, bh) => hh !== this.playerCells[bh]))
      }
      AH(hh) {
        const bh = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Px(bh)), this.next = this.pickFrom(null === hh ? [bh[0], bh[1] + 1, bh[2]] : (0, qx.e)(hh), (() => !1)), this.next
      }
      pickFrom(hh, bh) {
        const Bh = this.api.getPositionView(this.localPlayerId),
          xh = [Bh[0], Bh[1] + DB.l.DH * DB.l.playerEyeToHeightRatio, Bh[2]],
          Vh = Gx(this.api, this.localPlayerId),
          {
            cells: kh
          } = this,
          Oh = hh => [kh[hh], kh[hh + 1], kh[hh + 2]],
          vh = function(hh, bh, Bh, xh, Vh, kh) {
            let Oh = -1,
              vh = -1,
              Zh = 1 / 0;
            for (let Rh = 0; Rh < hh.length; Rh += bh) {
              const bh = (kh(Rh) ? 2 : 0) + (xh(Rh) ? 1 : 0);
              if (bh < vh || Vh(Rh)) continue;
              const nh = (hh[Rh] + .5 - Bh[0]) ** 2 + (hh[Rh + 1] + .5 - Bh[1]) ** 2 + (hh[Rh + 2] + .5 - Bh[2]) ** 2;
              (bh > vh || nh < Zh) && (Oh = Rh, vh = bh, Zh = nh)
            }
            return Oh
          }(kh, 4, hh, (hh => 1 === kh[hh + 3]), (hh => {
            const xh = Oh(hh);
            return ex(xh, Bh) || this.foreseen.has(xh.join()) || bh(xh)
          }), (hh => function(hh, bh, Bh) {
            return (bh[0] + .5 - hh[0]) ** 2 + (bh[1] + .5 - hh[1]) ** 2 + (bh[2] + .5 - hh[2]) ** 2 <= Bh ** 2
          }(xh, Oh(hh), Vh)));
        return -1 === vh ? null : Oh(vh)
      }
    }

    function Px(hh) {
      let [bh, Bh, xh] = hh;
      const Vh = DB.l.cH / 2;
      return [Math.floor(bh), Math.floor(Bh), Math.floor(xh), Math.floor(bh - Vh), Math.floor(bh + Vh), Math.floor(Bh + DB.l.DH), Math.floor(xh - Vh), Math.floor(xh + Vh)]
    }
    class rx {
      constructor(hh, bh, Bh) {
        this.api = hh, this.localPlayerId = bh, this.pickNext = Bh, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(hh) {
        const [bh, , Bh] = hh.cameraDirection, xh = Math.hypot(bh, Bh);
        xh > .001 && (this.heading = [bh / xh, Bh / xh])
      }
      tapped(hh, bh, Bh) {
        const xh = Gx(this.api, this.localPlayerId),
          {
            origin: Vh,
            direction: kh
          } = this.api.getActionRay(),
          Oh = [...Vh],
          vh = [
            [Oh, [Oh[0] + kh[0] * xh, Oh[1] + kh[1] * xh, Oh[2] + kh[2] * xh]]
          ];
        null !== hh && vh.push([Oh, (0, qx.e)(hh)]), this.tap = {
          lines: vh,
          next: bh,
          ms: Bh
        }
      }
      filled(hh, bh) {
        this.tap = null, this.turnFrom(hh, bh), this.retry(bh)
      }
      arrived(hh, bh) {
        const {
          tap: Bh
        } = this;
        if (null === Bh || bh - Bh.ms > 1500) return null;
        const xh = (0, qx.e)(hh);
        return (0, qx.i)(Bh.next, hh) || Bh.lines.some((hh => {
          let [bh, Bh] = hh;
          return function(hh, bh, Bh) {
            const xh = [Bh[0] - bh[0], Bh[1] - bh[1], Bh[2] - bh[2]],
              Vh = [hh[0] - bh[0], hh[1] - bh[1], hh[2] - bh[2]],
              kh = xh[0] ** 2 + xh[1] ** 2 + xh[2] ** 2,
              Oh = 0 === kh ? 0 : Math.min(1, Math.max(0, (Vh[0] * xh[0] + Vh[1] * xh[1] + Vh[2] * xh[2]) / kh));
            return Math.hypot(Vh[0] - xh[0] * Oh, Vh[1] - xh[1] * Oh, Vh[2] - xh[2] * Oh)
          }(xh, bh, Bh) <= .9
        })) ? (this.tap = null, this.turnFrom(hh, bh), Bh.ms) : null
      }
      turnFrom(hh, bh) {
        this.pending = {
          from: hh,
          ms: bh,
          turnMs: Math.max(50, Math.min(250, bh - this.lastFillMs))
        }, this.lastFillMs = bh
      }
      retry(hh) {
        const {
          pending: bh
        } = this;
        if (null === bh) return;
        if (hh - bh.ms > 1500) return void(this.pending = null);
        const Bh = this.pickNext((0, qx.e)(bh.from), (hh => (0, qx.i)(hh, bh.from)));
        if (null === Bh) return;
        this.pending = null;
        const {
          turning: xh
        } = this;
        if (null !== xh && hh < xh.endMs && (0, qx.i)(xh.to, Bh)) return;
        const Vh = this.api.getActionRay().origin,
          kh = [Bh[0] + .5 - Vh[0], Bh[1] + .5 - Vh[1], Bh[2] + .5 - Vh[2]],
          Oh = Math.hypot(kh[0], kh[2]);
        if (Oh < .3) {
          const hh = Math.max(Oh, .001);
          kh[0] = this.heading[0] * hh, kh[2] = this.heading[1] * hh
        }
        this.api.turnCamera(kh, bh.turnMs), this.turning = {
          to: Bh,
          endMs: hh + bh.turnMs
        }
      }
    }
    class Ux {
      constructor(hh, bh, Bh, xh) {
        this.api = hh, this.localPlayerId = bh, this.juice = Bh, this.tracker = xh, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new jB(hh), this.meshes = new eB.o(hh), this.outline = new jx(hh), this.nextCell = new yx(hh, bh, this.foreseen), this.turn = new rx(hh, bh, ((hh, bh) => this.nextCell.pickFrom(hh, bh)))
      }
      QW(hh) {
        const bh = "active" === hh[0] ? `${hh[1]}|${hh[3]}|${hh[4]}|${hh[5]}|${hh[6]}` : "";
        if ("active" !== hh[0]) "built" === hh[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Bh, xh, Vh, kh] = hh;
          bh !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Bh) : Bh === this.layerY ? this.burstUnlisted(xh) : Bh > this.layerY && this.finishLayer(Bh), this.layerY = Bh, this.layerCells.has(Bh) || this.layerCells.set(Bh, xh.filter(Ax)), this.ghostCells = xh, this.palette = Vh, this.occupiedCells = kh
        }
        bh !== this.blueprint && (this.tracker.show("active" === hh[0] && hh[2] ? {
          id: hh[1],
          y: hh[4]
        } : null), this.blueprint = bh, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((hh => this.api.blockNameToBlockId(hh))), this.chunkWatch.watch([...this.ghostCells.filter(Ax), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(hh) {
        this.burstUnlisted([]), hh > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = hh)
      }
      pW() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const hh = performance.now();
        let bh = !1;
        for (const [xh, Vh] of this.foreseen) {
          var Bh;
          if (hh - Vh > 1e3) this.foreseen.delete(xh), bh = !0, (null === (Bh = this.lastFilled) || void 0 === Bh ? void 0 : Bh.join()) === xh && (this.lastFilled = this.lastSeenFilled)
        }(bh || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(hh) {
        const bh = new Set;
        for (let Vh = 0; Vh < hh.length; Vh += 4) bh.add(`${hh[Vh]},${hh[Vh+1]},${hh[Vh+2]}`);
        const Bh = [],
          {
            ghostCells: xh
          } = this;
        for (let Vh = 0; Vh < xh.length; Vh += 4) {
          const hh = `${xh[Vh]},${xh[Vh+1]},${xh[Vh+2]}`;
          !bh.has(hh) && this.open.delete(hh) && Bh.push(this.filledCell(Vh))
        }
        this.burst(Bh)
      }
      refresh() {
        const {
          ghostCells: hh,
          palette: bh,
          occupiedCells: Bh
        } = this, xh = new eB.n, Vh = new Set, kh = [], Oh = [];
        let vh = 0;
        for (let Zh = 0; Zh < hh.length; Zh += 4) {
          const [Bh, Rh, nh, oh] = [hh[Zh], hh[Zh + 1], hh[Zh + 2], hh[Zh + 3]], Wh = this.api.getBlockId(Bh, Rh, nh), Th = `${Bh},${Rh},${nh}`, Hh = FB(this.blockIds[oh], Wh);
          !Hh && sB(Wh) ? xh.add(Bh, Rh, nh, zB(bh[oh]), eB.l, (0, cB.g)(bh[oh])) : Hh ? this.open.has(Th) && kh.push(this.filledCell(Zh)) : xh.add(Bh, Rh, nh, eB.h, eB.d), Hh || vh++, !Hh && this.api.isBlockInLoadedChunk(Bh, Rh, nh) && (Vh.add(Th), Oh.push(Bh, Rh, nh, sB(Wh) ? 0 : 1))
        }
        this.open = Vh, this.nextCell.setCells(Oh), this.tracker.update(this.layerY, this.topLayerY, vh);
        for (let Zh = 0; Zh < Bh.length; Zh += 3) {
          const [hh, bh, Vh] = [Bh[Zh], Bh[Zh + 1], Bh[Zh + 2]];
          sB(this.api.getBlockId(hh, bh, Vh)) || xh.add(hh, bh, Vh, eB.h, eB.d)
        }
        this.meshes.show(xh.toArray()), this.burst(kh), this.showNext(), this.turn.retry(performance.now())
      }
      burst(hh) {
        const bh = performance.now(),
          Bh = [];
        for (const [Vh, kh, Oh] of hh) {
          const hh = [Vh, kh, Oh];
          this.lastSeenFilled = hh, this.foreseen.delete(hh.join()) || Bh.push(hh)
        }
        const xh = this.isHolding(bh);
        for (const Vh of Bh) {
          if (this.lastFilled = Vh, xh && this.pressFilled) {
            this.turn.filled(Vh, bh);
            continue
          }
          const hh = this.turn.arrived(Vh, bh);
          if (null !== hh) {
            this.pressFilled = xh;
            for (const [bh, Bh] of this.foreseen) Bh <= hh && this.foreseen.delete(bh)
          }
        }
        this.juice.filled(hh)
      }
      showNext() {
        var hh;
        this.outline.show(null !== (hh = this.aimed) && void 0 !== hh ? hh : this.nextCell.AH(this.lastFilled))
      }
      afterRender(hh) {
        var bh;
        this.turn.look(hh);
        const Bh = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Bh ? null : Bh.position), this.outline.show(null !== (bh = this.aimed) && void 0 !== bh ? bh : this.nextCell.get())
      }
      isHolding(hh) {
        return null !== this.altMs && hh - this.altMs <= 500
      }
      attemptAltAction(hh) {
        const bh = performance.now();
        if (this.isHolding(bh) || (this.pressFilled = !1), this.altMs = bh, this.pressFilled) return "preventPlacement";
        const Bh = this.findAimed(hh);
        if (null !== Bh) return this.foreseen.set(Bh.join(), bh), this.lastFilled = Bh, this.aimed = null, this.showNext(), this.turn.filled(Bh, bh), this.pressFilled = !0, "preventPlacement";
        {
          const Bh = this.nextCell.get();
          null !== Bh && this.turn.tapped(hh, Bh, bh)
        }
      }
      holdPressOnEntity() {
        const hh = performance.now();
        this.pressFilled && this.isHolding(hh) && (this.altMs = hh)
      }
      findAimed(hh) {
        return function(hh, bh, Bh, xh, Vh, kh, Oh) {
          const vh = hh.eD(bh),
            Zh = null === vh || null === hh.blockNameToBlockId(vh.name, !0) ? null : vh.name,
            Rh = hh.getPositionView(bh),
            {
              origin: nh,
              direction: oh
            } = hh.getActionRay(),
            Wh = Fx(xh, {
              from: nh,
              dir: oh,
              reach: Gx(hh, bh),
              solid: Bh
            }, (bh => {
              const Bh = [xh[bh], xh[bh + 1], xh[bh + 2]];
              return !FB(Vh[xh[bh + 3]], hh.getBlockId(...Bh)) && !Oh.has(Bh.join()) && hh.isBlockInLoadedChunk(...Bh) && !ex(Bh, Rh)
            }), (hh => null === Zh || Zh === qB(Vh[xh[hh + 3]])), (hh => null !== kh && xh[hh] === kh[0] && xh[hh + 1] === kh[1] && xh[hh + 2] === kh[2]));
          return -1 === Wh ? null : [xh[Wh], xh[Wh + 1], xh[Wh + 2]]
        }(this.api, this.localPlayerId, hh, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(hh) {
        const {
          ghostCells: bh
        } = this, [Bh, xh, Vh] = zB(this.palette[bh[hh + 3]]);
        return [bh[hh], bh[hh + 1], bh[hh + 2], Bh, xh, Vh]
      }
    }

    function Ax(hh, bh) {
      return bh % 4 !== 3
    }
    class Mx {
      constructor(hh) {
        this.api = hh, this.sent = !1
      }
      pW() {
        this.sent || vh.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Ex = Bh(4609),
      ux = Bh(65985);

    function hV(hh, bh, Bh) {
      const xh = [255 * hh, 255 * bh, 255 * Bh],
        [Vh, kh, Oh] = xh.map((hh => hh + .4 * (255 - hh)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / ux.e,
        maxLifeTime: .55 / ux.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * ux.e * ux.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...xh, 1],
          maxColor: [Vh, kh, Oh, 1]
        }, {
          timeFraction: 1,
          minColor: [...xh, 0],
          maxColor: [Vh, kh, Oh, 0]
        }],
        blendMode: Ex.b.Standard
      }
    }
    const bV = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / ux.e,
      maxLifeTime: .9 / ux.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * ux.e * ux.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Ex.b.OneOne
    };
    class BV {
      constructor(hh, bh) {
        this.api = hh, this.localPlayerId = bh, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(hh) {
        if (this.api.particlesEnabled())
          for (const [bh, Bh, xh, Vh, kh, Oh] of hh.slice(0, 3)) {
            const hh = `${Vh},${kh},${Oh}`;
            let vh = this.chips.get(hh);
            void 0 === vh && (vh = this.api.createParticles(hV(Vh, kh, Oh), {
              pos: [bh + .5, Bh + .5, xh + .5]
            }), this.chips.set(hh, vh));
            for (let bh = 0; bh < 8; bh++) this.setPoint(bh, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            vh.emitPoints([bh + .5, Bh + .5, xh + .5], this.points, 8)
          }
      }
      layerDone(hh) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const bh = hh.length / 3;
        if (0 === bh || !this.api.particlesEnabled()) return;
        const Bh = Math.min(bh, 48),
          [xh, Vh, kh] = [hh[0] + .5, hh[1] + 1, hh[2] + .5];
        let Oh = 0;
        for (let vh = 0; vh < Bh; vh++) {
          const Zh = 3 * Math.floor(vh * bh / Bh);
          for (let bh = 0; bh < 2; bh++) this.setPoint(Oh++, hh[Zh] + Math.random() - xh, hh[Zh + 1] + 1 - Vh, hh[Zh + 2] + Math.random() - kh, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(bV, {
          pos: [xh, Vh, kh]
        }), this.sparkles.emitPoints([xh, Vh, kh], this.points, Oh)
      }
      dispose() {
        var hh;
        for (const bh of this.chips.values()) bh.stop();
        this.chips.clear(), null === (hh = this.sparkles) || void 0 === hh || hh.stop(), this.sparkles = null
      }
      setPoint(hh, bh, Bh, xh, Vh) {
        const kh = 4 * hh;
        this.points[kh] = bh, this.points[kh + 1] = Bh, this.points[kh + 2] = xh, this.points[kh + 3] = Vh
      }
    }
    const xV = "SpecialAction1",
      VV = "KeyY",
      kV = "KeyX";

    function OV(hh) {
      let {
        placement: bh
      } = hh;
      const Bh = (0, Zh.i)(UB, bh.getView()),
        {
          t: xh
        } = (0, nh.D)(),
        {
          isTouchScreen: Vh
        } = (0, vh.m)(["isTouchScreen"]),
        Oh = (0, kh.useContext)(Ch),
        oh = null !== Bh,
        Hh = oh && !Bh.blocked && !Bh.waiting;
      if ((0, mh.e)((hh => oh && !hh.repeat && !(0, wh.isTypingInInput)() && !(0, Th.t)() && !Vh), (hh => {
          const Bh = function(hh, bh, Bh) {
            if (hh === kV) return bh.stop;
            if (hh === VV) return Bh ? bh.build : ZV;
            return Rh.A[xV].includes(hh) ? bh.rotate : null
          }(hh.code, bh, Hh);
          null !== Bh && (hh.stopPropagation(), Bh())
        })), !oh) return null;
      let fh = Vh ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Bh.blocked ? fh = "plotsGame:placementOffPlot" : Bh.toClear > 0 ? fh = "plotsGame:placementClear" : "placeSpot" !== Oh.hint && "placeBuild" !== Oh.hint || (fh = null), (0, gh.jsx)(th.g, {
        placement: "bottom",
        children: (0, gh.jsxs)("div", {
          ref: Oh.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, gh.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: xh(ph(Bh.id).displayName.translationKey)
          }), null !== fh && (0, gh.jsx)("div", {
            className: Wh()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Bh.refusals > 0
            }),
            children: xh(fh)
          }, Bh.refusals), (0, gh.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, gh.jsxs)(Wx.c, {
              onClick: bh.rotate,
              children: [(0, gh.jsx)(vV, {
                noaAction: xV
              }), xh("plotsGame:placementRotate")]
            }), (0, gh.jsxs)(Wx.R, {
              onClick: bh.stop,
              children: [(0, gh.jsx)(vV, {
                keyCode: kV
              }), xh("general:cancel")]
            }), (0, gh.jsx)("span", {
              ref: Oh.buildRef,
              className: Wh()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Oh.hint && Hh && Vh
              }),
              children: (0, gh.jsxs)(Wx.l, {
                disabled: !Hh,
                onClick: bh.build,
                children: [(0, gh.jsx)(vV, {
                  keyCode: VV
                }), xh("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function vV(hh) {
      return (0, gh.jsx)(Kh.e, {
        className: "PlotsPlacementKey",
        ...hh
      })
    }

    function ZV() {}
    var RV = Bh(3636),
      nV = Bh(7145),
      oV = Bh(2706),
      WV = Bh(1526);
    const TV = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function HV(hh) {
      let {
        hud: bh
      } = hh;
      const Bh = (0, Zh.i)(Wb, bh.getPlot()),
        [xh, Vh] = (0, kh.useState)(null),
        Oh = (0, nV.V)(xh);
      if ("none" === Bh[0]) return null;
      const [, vh, Rh, nh, oh, Th] = Bh;
      return (0, gh.jsx)("div", {
        className: Wh()("PlotsPlotBannerContainer", {
          Below: Oh
        }),
        children: (0, gh.jsx)(tV, {
          plotX: vh,
          plotZ: Rh,
          ownerName: nh,
          ownerId: oh,
          relation: Th,
          plaqueRef: Vh
        }, `${vh},${Rh}`)
      })
    }

    function tV(hh) {
      var bh, Bh;
      let {
        plotX: xh,
        plotZ: Vh,
        ownerName: kh,
        ownerId: Oh,
        relation: vh,
        plaqueRef: Zh
      } = hh;
      const {
        t: Rh
      } = (0, nh.D)(), oh = (0, oV.m)("hiddenPlayerNames"), Th = (0, oV.m)("players"), Hh = null === Oh ? null : null !== (bh = null === (Bh = Th.byId[Oh]) || void 0 === Bh ? void 0 : Bh.cosmetics) && void 0 !== bh ? bh : null, th = Rh("plotsGame:plotBannerCoords", {
        x: xh,
        z: Vh
      }), Xh = "own" === vh || null !== kh;
      return (0, gh.jsxs)("div", {
        ref: Zh,
        className: Wh()("PlotsPlotBanner", {
          Own: "own" === vh,
          Shared: "shared" === vh
        }),
        role: "status",
        children: [(0, gh.jsxs)("span", {
          className: Wh()("PlotsPlotBannerSeal", {
            Face: null !== Hh
          }),
          children: [null !== Hh && (0, gh.jsx)(RV.e, {
            cosmetics: Hh
          }), null === Hh && (0, gh.jsx)(fh.b, {
            name: TV[vh]
          })]
        }), (0, gh.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, gh.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === vh && Rh("plotsGame:plotBannerYours"), "own" !== vh && null !== kh && Rh("plotsGame:plotBannerOwner", {
              name: (0, WV.f)(kh, oh)
            }), !Xh && th]
          }), Xh && (0, gh.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [th, "shared" === vh && (0, gh.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Rh("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const fV = function(hh, bh, Bh, xh) {
      let {
        localPlayerId: Vh
      } = xh;
      const vh = new tb;
      let Zh = null,
        Rh = null,
        nh = null,
        oh = null,
        Wh = null,
        Th = null;
      const Hh = [];
      return {
        onCreate: hh => {
          Zh = new BV(hh, Vh);
          const bh = new ob;
          Rh = new Ux(hh, Vh, Zh, bh), nh = new MB(hh, Vh), oh = new Nh(hh, nh), Wh = new ox(hh, Vh, Rh.nextCell), Th = new Mx(hh), Hh.push((0, Oh.U)((0, kh.createElement)(Zx, {
            hud: vh,
            guide: Wh,
            tracker: bh,
            placement: nh
          }, (0, kh.createElement)(HV, {
            hud: vh
          }), (0, kh.createElement)(sh, {
            journal: oh
          }), (0, kh.createElement)(xx, {
            placement: nh
          }), (0, kh.createElement)(OV, {
            placement: nh
          })), {
            content: (0, kh.createElement)(gx, {
              journal: oh,
              hud: vh,
              guide: Wh
            })
          }))
        },
        pW: () => {
          Th.pW(), Rh.pW(), nh.pW(), oh.pW()
        },
        onPlayerAttemptAltAction: (hh, bh, Bh, xh, Vh, kh) => {
          if (null !== kh) return void Rh.holdPressOnEntity();
          const Oh = void 0 === bh ? null : [bh, Bh, xh];
          return Rh.attemptAltAction(Oh)
        },
        onPlayerClickUp: () => {
          Rh.endPress()
        },
        onAfterRender: (hh, bh) => {
          nh.afterRender(bh), Rh.afterRender(bh), Wh.afterRender(bh)
        },
        onClose: () => {
          for (const hh of Hh) hh();
          Zh.dispose(), Rh.dispose(), nh.dispose(), Zh = null, Rh = null, nh = null, oh = null, Wh = null, Th = null
        },
        onReceivedMessageFromServer: (hh, bh) => {
          if ("plotsPlot" === hh) vh.receivePlot(bh);
          else if ("plotsBlueprint" === hh) {
            const hh = bh;
            Rh.QW(hh), nh.QW(hh)
          } else "plotsJournal" === hh ? oh.QW(bh) : "plotsJournalOpen" === hh ? oh.openFromServer(bh) : "plotsPreviewEnd" === hh ? nh.endFromServer() : "plotsGuide" === hh ? vh.receiveGuide(bh) : "plotsGuideDone" === hh && vh.receiveGuideDone()
        }
      }
    }
  },
  65985: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => vh,
      k: () => Vh
    });
    const xh = 1 / .6;

    function Vh(hh, bh, Bh) {
      return {
        at: hh,
        colours: [bh, Bh],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kh = {
      kind: "smokePuff"
    };

    function Oh(hh) {
      const [
        [bh, Bh, xh],
        [Vh, kh, Oh]
      ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
        minColor: [bh, Bh, xh, vh],
        maxColor: [Vh, kh, Oh, Zh]
      }, nh = [{
        timeFraction: 0,
        ...Rh
      }];
      return hh.hold && nh.push({
        timeFraction: hh.hold,
        ...Rh
      }), nh.push({
        timeFraction: 1,
        minColor: [bh, Bh, xh, 0],
        maxColor: [Vh, kh, Oh, 0]
      }), nh
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.style = hh, this.capacity = bh, this.half = Bh, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(hh, bh, Bh) {
        var xh;
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bh === this.lastFrame) return !1;
        if (this.lastFrame = Bh, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kh = null !== (xh = this.particles) && void 0 !== xh ? xh : this.make(hh, bh, Bh);
        return kh && (kh.moveTo(bh, this.half), kh.emit(Vh)), !0
      }
      make(hh, bh, Bh) {
        if (Bh - this.failedFrame < this.retryFrames && Bh >= this.failedFrame) return null;
        const Vh = hh.createParticles(function(hh, bh) {
          var Bh, Vh;
          return {
            texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
            capacity: bh,
            minLifeTime: hh.life[0] / xh,
            maxLifeTime: hh.life[1] / xh,
            minEmitPower: hh.power[0] * xh,
            maxEmitPower: hh.power[1] * xh,
            minSize: hh.size[0],
            maxSize: hh.size[1],
            emitRate: 0,
            gravity: [0, hh.lift * xh * xh, 0],
            dir1: [-hh.spread, 1, -hh.spread],
            dir2: [hh.spread, 1, hh.spread],
            colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
              let {
                at: bh,
                colours: [
                  [Bh, xh, Vh],
                  [kh, Oh, vh]
                ],
                alpha: Zh
              } = hh;
              return {
                timeFraction: bh,
                minColor: [Bh, xh, Vh, Zh],
                maxColor: [kh, Oh, vh, Zh]
              }
            }))) : Oh(hh),
            blendMode: hh.blendMode,
            shrinkFrom: hh.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: bh,
          half: this.half
        });
        return Vh.isLive() ? (this.retryFrames = 0, this.particles = Vh, Vh) : (Vh.dispose(), this.failedFrame = Bh, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43268: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh,
      k: () => Zh
    });
    const xh = new Map,
      Vh = [];

    function kh() {
      for (const hh of Vh) hh()
    }

    function Oh(hh) {
      var bh;
      return xh.set(hh, (null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : 0) + 1), kh(), () => {
        const bh = xh.get(hh) - 1;
        0 === bh ? xh.delete(hh) : xh.set(hh, bh), kh()
      }
    }

    function vh() {
      return [...xh.keys()]
    }

    function Zh(hh) {
      Vh.push(hh)
    }
  },
  39541: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      D: () => gh,
      H: () => Fh,
      L: () => sh,
      N: () => Nh,
      R: () => qh,
      e: () => Zh,
      h: () => dh,
      l: () => vh,
      m: () => ah,
      p: () => Lh,
      r: () => Ch,
      v: () => Sh,
      y: () => Jh
    });
    var xh = Bh(34);
    const Vh = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vh = kh.filter((hh => "docsButton" !== hh)),
      Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
      Rh = "codeEditorTutorials",
      nh = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      oh = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Wh = null,
      Th = null;
    const Hh = new Set,
      th = new Set;
    let fh = null;
    const Xh = new Set,
      Kh = new Set;

    function mh() {
      Kh.forEach((hh => {
        hh()
      }))
    }

    function wh() {
      if (!Wh) {
        const hh = xh.e.getItem(Rh);
        Wh = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof hh && null !== hh ? hh : {}
        }
      }
      return Wh
    }

    function lh(hh) {
      const bh = wh();
      bh[hh] || (Wh = {
        ...bh,
        [hh]: !0
      }, xh.e.setItem(Rh, Wh))
    }

    function Ch(hh) {
      return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
    }

    function ih(hh) {
      return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
    }

    function Yh(hh) {
      var bh;
      return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
    }

    function Qh(hh, bh) {
      if (! function(hh) {
          return fh ? fh.name === hh : "welcome" === hh
        }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
      if (fh) return !0;
      const Bh = nh[bh];
      return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
    }

    function Lh(hh) {
      var bh;
      return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
    }

    function ph(hh) {
      var bh;
      lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
    }

    function dh(hh) {
      const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
      if (!bh) return;
      Yh(bh).add(hh);
      const Bh = nh[hh];
      Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
    }

    function Ih(hh, bh) {
      const Bh = Ch(hh),
        xh = Yh(hh);
      for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
        if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
      return null
    }

    function Jh(hh, bh) {
      return null !== Ih(hh, bh)
    }

    function Sh(hh, bh) {
      const Bh = Ih(hh, bh);
      Bh && (Yh(hh).delete(Bh), mh())
    }

    function ah(hh) {
      ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
        const bh = nh[hh];
        bh && lh(bh)
      })), mh()
    }

    function Nh(hh) {
      fh = {
        name: hh,
        stepsDone: new Set
      }, mh()
    }

    function gh() {
      (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
    }

    function Fh(hh, bh) {
      const Bh = bh ? hh : Th === hh ? null : Th;
      Bh !== Th && (Th = Bh, mh())
    }

    function sh(hh, bh) {
      Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
    }

    function qh(hh) {
      return Kh.add(hh), () => {
        Kh.delete(hh)
      }
    }
  },
  66557: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      g: () => oh
    });
    var xh = Bh(10287),
      Vh = Bh(10310),
      kh = Bh(10324);
    const Oh = [0, 0, 0, 1, 1, 1],
      vh = (0, Vh.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Zh = (0, Vh.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Rh = (0, Vh.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      nh = [0, 1, 2, 3].map((hh => (0, Vh.b)((0, Vh.n)([
        [3, 2, 0, 5, 7, 3]
      ], hh))));

    function oh(hh) {
      const {
        QG: bh,
        model: Bh,
        blockModel: Vh,
        meta: oh
      } = xh.l[hh];
      return void 0 !== bh ? bh : "CentreCross" === Bh ? vh : null !== Vh && void 0 !== Vh && Vh.startsWith("torch") ? oh.halfblockPlacement === kh.b.side ? nh[oh.rot - 1] : oh.halfblockPlacement === kh.b.top ? Rh : Zh : Oh
    }
  },
  65994: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      h: () => vh
    });
    var xh = Bh(10287),
      Vh = Bh(10330),
      kh = Bh(10336);
    const Oh = Vh.k.map((hh => {
      let {
        dx: bh,
        dz: Bh
      } = hh;
      return [bh, 0, Bh]
    }));

    function vh(hh) {
      const bh = xh.l[hh];
      return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
    }
    class Zh {
      constructor(hh) {
        this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
      }
      handles(hh) {
        const bh = xh.l[hh];
        return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
      }
      affects(hh) {
        return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
      }
      shape(hh, bh, Bh, Oh, Zh) {
        let Rh = this.handles(hh(bh, Bh + 1, Oh)) ? Vh.h : 0;
        return Vh.k.forEach(((Zh, nh) => {
          let {
            dx: oh,
            dz: Wh
          } = Zh;
          const Th = hh(bh + oh, Bh, Oh + Wh);
          (this.handles(Th) || vh(Th) || function(hh, bh) {
            const Bh = xh.l[hh];
            return (0, kh.s)(Bh) && (0, kh.l)(Bh.meta.rot) === (0 !== Vh.k[bh].dx)
          }(Th, nh)) && (Rh |= 1 << nh)
        })), (0, xh.o)((0, Vh.i)(xh.l[Zh].meta.rootName, Rh))
      }
    }
  },
  43039: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return null === hh || null === bh ? hh === bh : hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
    }

    function Vh(hh) {
      return [hh[0] + .5, hh[1] + .5, hh[2] + .5]
    }
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    })
  },
  43093: (hh, bh, Bh) => {
    function xh(hh) {
      return hh.includes("Leaf Bed")
    }

    function Vh(hh) {
      return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
    }

    function kh(hh) {
      return hh.includes(" Strongbed")
    }

    function Oh(hh) {
      return xh(hh) || Vh(hh) || kh(hh)
    }
    Bh.d(bh, {
      c: () => Oh,
      g: () => xh,
      k: () => kh,
      n: () => Vh
    })
  },
  43091: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(43093),
      Vh = Bh(10287);
    let kh = null;

    function Oh() {
      if (null !== kh) return kh;
      const hh = [],
        bh = [],
        Bh = [],
        Oh = [];
      for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
      return kh = {
        leafBeds: hh,
        woolBeds: bh,
        strongBeds: Bh,
        beds: [...hh, ...bh, ...Bh],
        bedHeads: Oh
      }, kh
    }
    const vh = {
      get leafBeds() {
        return Oh().leafBeds
      },
      get woolBeds() {
        return Oh().woolBeds
      },
      get strongBeds() {
        return Oh().strongBeds
      },
      get beds() {
        return Oh().beds
      },
      get bedHeads() {
        return Oh().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65987: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Th,
      g: () => oh,
      k: () => Wh,
      l: () => Hh,
      m: () => fh,
      n: () => th,
      q: () => Xh,
      s: () => Kh,
      u: () => nh,
      v: () => mh,
      y: () => wh
    });
    var xh = Bh(10287),
      Vh = Bh(10384),
      kh = Bh(10393),
      Oh = Bh(10399);
    let vh;

    function Zh(hh, bh, Bh) {
      return 64 * (hh - 1 + Number(hh === kh.j && void 0 !== Bh && (0, kh.bb)(bh, Bh))) + bh
    }

    function Rh() {
      if (vh) return vh;
      let hh = 0;
      for (const Vh of Object.keys(xh.l)) hh = Math.max(hh, xh.l[Vh].id);
      const bh = {
          rootOf: new Uint16Array(hh + 1),
          maskOf: new Int8Array(hh + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(hh + 1),
          fixedOf: new Uint8Array(hh + 1),
          paneAxisOf: new Uint8Array(hh + 1),
          paneRootOf: new Uint16Array(hh + 1),
          paneArmsOf: new Uint8Array(hh + 1),
          paneSheetOf: new Uint8Array(hh + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(hh + 1)
        },
        Bh = (hh, Bh, Vh, Oh, vh, Rh, nh) => {
          const oh = (0, xh.o)(vh);
          bh.paneAxisOf[oh] = Vh, bh.paneRootOf[oh] = hh, Vh === kh.j && (bh.paneArmsOf[oh] = Oh & kh.d), bh.paneSheetOf[oh] = null !== nh && void 0 !== nh ? nh : 0, bh.lookOf[oh] = Bh, Rh && (bh.rootOf[oh] = hh, bh.maskOf[oh] = Oh, bh.joinableOf[oh] = Vh === kh.j ? 0 : (0, kh.N)(Vh));
          let Wh = bh.paneVariants.get(hh);
          Wh || (Wh = [], bh.paneVariants.set(hh, Wh)), Wh[Zh(Vh, Oh, nh)] = oh
        },
        Rh = (hh, bh, xh, Vh, Oh) => {
          const vh = (0, kh.O)(xh);
          for (const Zh of (0, kh.cb)(xh) ? [vh, (0, kh.kb)(vh)] : [(0, kh.K)(xh)]) Bh(hh, bh, kh.j, xh, (0, kh.$)(Vh, kh.j, xh, Zh), Oh, Zh)
        };
      for (const Oh of Object.keys(xh.l)) {
        const hh = xh.l[Oh];
        if (Number.isNaN(Number(Oh)) && "" === hh.meta.metaStr)
          if ((0, Vh.t)(Oh, xh.l)) {
            const vh = [];
            for (let Bh = 0; Bh <= Vh.c; Bh++) {
              const kh = (0, xh.o)((0, Vh.s)(Oh, Bh));
              vh.push(kh), bh.rootOf[kh] = hh.id, bh.maskOf[kh] = Bh, bh.joinableOf[kh] = Vh.c, kh !== hh.id && 0 !== Bh && (bh.lookOf[kh] = hh.id)
            }
            bh.variants.set(hh.id, vh);
            const Zh = (0, xh.o)((0, kh.W)(Oh), !0);
            if (null !== Zh) {
              for (const bh of [kh.g, kh.e])
                for (const xh of (0, kh.S)(bh)) Bh(Zh, hh.id, bh, xh, (0, kh.$)((0, kh.W)(Oh), bh, xh), !0, bh);
              for (const bh of kh.i)
                for (const Bh of kh.r) Rh(Zh, hh.id, bh | Bh, (0, kh.W)(Oh), !0)
            }
          } else if ((0, kh.gb)(Oh)) {
          const bh = (0, kh.W)(Oh),
            Vh = (0, xh.o)(bh, !0);
          if (null !== Vh) {
            for (const xh of [kh.g, kh.e]) Bh(Vh, hh.id, xh, 0, (0, kh.lb)(bh, xh), !1, xh);
            for (const Bh of kh.i) Rh(Vh, hh.id, Bh, bh, !1)
          }
        }
      }
      for (const kh of Object.keys(xh.l)) {
        var nh;
        const hh = xh.l[kh];
        if (!Number.isNaN(Number(kh)) || !0 !== hh.connectedTexture || !((0, Oh.q)(kh) in xh.l)) continue;
        const Bh = (0, Oh.j)(null !== (nh = hh.texturePerSide) && void 0 !== nh ? nh : []),
          vh = [];
        for (let Zh = 0; Zh < 16; Zh++) {
          const Rh = (0, Oh.m)(Bh, Zh),
            nh = (0, xh.o)((0, Oh.u)(kh, Rh, Bh));
          vh[Rh] = nh, bh.rootOf[nh] = hh.id, bh.maskOf[nh] = Rh, bh.joinableOf[nh] = Vh.c & ~Bh, bh.fixedOf[nh] = Bh
        }
        bh.variants.set(hh.id, vh)
      }
      return vh = bh, bh
    }

    function nh(hh) {
      return Rh().rootOf[hh] || void 0
    }

    function oh(hh) {
      var bh;
      return null !== (bh = Rh().maskOf[hh]) && void 0 !== bh ? bh : -1
    }

    function Wh(hh) {
      var bh;
      return null !== (bh = Rh().joinableOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Th(hh) {
      var bh;
      return null !== (bh = Rh().fixedOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Hh(hh) {
      var bh;
      return null !== (bh = Rh().paneAxisOf[hh]) && void 0 !== bh ? bh : 0
    }

    function th(hh) {
      return Rh().paneRootOf[hh] || void 0
    }

    function fh(hh) {
      var bh;
      return null !== (bh = Rh().paneArmsOf[hh]) && void 0 !== bh ? bh : 0
    }

    function Xh(hh) {
      return Rh().paneSheetOf[hh] || void 0
    }

    function Kh(hh, bh, Bh, xh) {
      var Vh;
      if (bh === kh.j && (0, kh.cb)(Bh) && void 0 === xh) throw new Error(`The L of ${hh} with joins ${Bh} needs its sheet`);
      const Oh = 0 === (Bh & ~(bh === kh.j ? 63 : (0, kh.N)(bh))) ? null === (Vh = Rh().paneVariants.get(hh)) || void 0 === Vh ? void 0 : Vh[Zh(bh, Bh, xh)] : void 0;
      if (void 0 === Oh) throw new Error(`No glass pane variant of ${hh} across ${bh} with joins ${Bh}`);
      return Oh
    }

    function mh(hh, bh) {
      const Bh = nh(hh),
        xh = Hh(hh);
      if (void 0 === Bh) throw new Error(`${hh} is no connected glass`);
      return 0 === xh ? function(hh, bh) {
        var Bh;
        const xh = null === (Bh = Rh().variants.get(hh)) || void 0 === Bh ? void 0 : Bh[bh];
        if (void 0 === xh) throw new Error(`No connected glass variant of ${hh} with joins ${bh}`);
        return xh
      }(Bh, bh) : Kh(Bh, xh, bh, Xh(hh))
    }

    function wh(hh, bh) {
      const Bh = nh(hh),
        xh = Hh(hh);
      return void 0 !== Bh && xh !== kh.j && nh(bh) === Bh && Hh(bh) === xh
    }
  },
  66485: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);