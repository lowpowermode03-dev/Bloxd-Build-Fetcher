export const id = 150;
export const ids = [150];
export const modules = {
  9681: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => am
    });
    Gk(7901);
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(7888),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1922),
      dk = Gk(1913),
      Zk = Gk(1347),
      jk = Gk(1355),
      Mk = Gk(1111),
      nk = Gk(9685),
      ek = Gk(9692),
      Xk = Gk(7884),
      Uk = Gk(9708),
      gk = (Gk(9701), Gk(9720)),
      lk = Gk(1976),
      pk = Gk(1500),
      qk = Gk(2005),
      Ck = Gk(9729),
      Rk = Gk(9715),
      Pk = Gk(9913),
      Lk = Gk(9920),
      ik = Gk(1322);
    const Ik = gk.g - 5;

    function Tk(kk) {
      let {
        canEdit: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)();
      return (0, ik.jsxs)(pk.c, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, ik.jsx)(Hk.c, {
          name: "gamepad"
        }), (0, ik.jsx)("p", {
          children: Gk(mk ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), mk && (0, ik.jsxs)(lk.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: qk.u.myGames,
          children: [Gk("creatorMonetise:noGamesLink"), (0, ik.jsx)(Hk.c, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function vk(kk) {
      let {
        game: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), Qk = mk.products.filter((kk => "membership" === kk.kind)).length, hk = mk.products.filter(gk.e).length, ck = mk.products.filter(Pk.z).length;
      return (0, ik.jsx)("li", {
        children: (0, ik.jsxs)(lk.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Lk.d)(mk.schematicId),
          children: [(0, ik.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, ik.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: mk.published ? mk.name : Gk("creatorMonetise:gameDraft", {
                name: mk.name
              })
            }), (0, ik.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Gk("creatorMonetise:gameCounts", {
                products: mk.products.length - Qk,
                memberships: Qk
              }), ck > 0 && (0, ik.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Gk("creatorMonetise:gameRejected", {
                  count: ck
                })
              }), hk > 0 && (0, ik.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Gk("creatorMonetise:gameInReview", {
                  count: hk
                })
              })]
            })]
          }), (0, ik.jsx)(Hk.c, {
            name: "arrow-right"
          })]
        })
      })
    }

    function Sk(kk) {
      let {
        owner: mk,
        justAccepted: Gk,
        state: Qk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), ck = null === mk, dk = "loaded" === Qk.status ? Qk.data : null, Zk = null === dk ? 0 : (0, Rk.d)(dk);
      return (0, ik.jsxs)(ik.Fragment, {
        children: [Gk && (0, ik.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, ik.jsx)(Hk.c, {
            name: "circle-check"
          }), hk("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === mk || void 0 === mk ? void 0 : mk.tab) && (0, ik.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ik.jsx)(Hk.c, {
            name: "ban"
          }), hk("creatorMonetise:offForCreator")]
        }), "loading" === Qk.status && (0, ik.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ik.jsx)(Jk.b, {})
        }), "error" === Qk.status && (0, ik.jsx)("div", {
          className: "StudioPageMessage",
          children: hk("creatorMonetise:productsFailed")
        }), null !== dk && 0 === dk.length && (0, ik.jsx)(Tk, {
          canEdit: ck
        }), null !== dk && dk.length > 0 && (0, ik.jsxs)(pk.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, ik.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, ik.jsx)(Hk.c, {
              name: "gamepad"
            }), hk(ck ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), ck && Zk >= Ik && (0, ik.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, ik.jsx)(Hk.c, {
              name: "hourglass"
            }), hk("creatorMonetise:reviewCap", {
              ...Ck.g,
              count: Zk
            })]
          }), (0, ik.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: dk.map((kk => (0, ik.jsx)(vk, {
              game: kk
            }, kk.schematicId)))
          })]
        })]
      })
    }
    var uk = Gk(1291),
      Dk = Gk.n(uk),
      ak = Gk(1298),
      wk = Gk(2934),
      Ek = Gk(4204),
      Yk = Gk(3240);
    const Ok = [{
      id: "Products",
      icon: (0, ik.jsx)("img", {
        src: Yk.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, ik.jsx)(Ek.e, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function Kk() {
      const {
        t: kk
      } = (0, xk.F)(), {
        userContext: mk
      } = (0, jk.b)(), Gk = mk.isLoggedIn();
      return (0, ik.jsx)(dk.ab, {
        className: "StudioMonetiseFix",
        onClick: () => {
          Gk ? ak.f.openAccountSettings() : (0, wk.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: kk(Gk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function bk(kk) {
      let {
        status: mk,
        isOwn: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)();
      return (0, ik.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Xk.h.map((kk => {
          const hk = mk.requirements[kk];
          return (0, ik.jsxs)(pk.c, {
            level: 2,
            surface: "card",
            as: "li",
            className: Dk()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: hk
            }),
            children: [(0, ik.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, ik.jsx)(Hk.c, {
                name: hk ? "check" : "xmark"
              })
            }), (0, ik.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, ik.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: Qk(`creatorMonetise:${kk}`)
              }), !hk && (0, ik.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: Qk(`creatorMonetise:${kk}How`)
              })]
            }), !hk && Gk && "accountLogin" === kk && (0, ik.jsx)(Kk, {})]
          }, kk)
        }))
      })
    }

    function tk(kk) {
      let {
        status: mk,
        isOwn: Gk,
        onAccepted: hk
      } = kk;
      const {
        t: Jk
      } = (0, xk.F)(), [Zk, Mk] = (0, Qk.useState)(!1), [ek, Uk] = (0, Qk.useState)(!1), [gk, lk] = (0, Qk.useState)(!1), qk = null !== mk.agreement, {
        unmetCount: Ck,
        canAccept: Rk
      } = (0, Xk.o)(mk, Gk), Pk = function(kk) {
        return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Ck), {
        userContext: Lk
      } = (0, jk.b)();
      return (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsxs)(pk.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, ik.jsx)(dk.M, {}), (0, ik.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, ik.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, ik.jsx)(Hk.c, {
                name: "sparkle"
              })
            }), (0, ik.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Gk ? Jk("creatorMonetise:onboardingTitle") : (0, Xk.k)(Jk, mk)
            })]
          }), (0, ik.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Ok.map((kk => {
              let {
                id: mk,
                icon: Gk,
                titleKey: Qk,
                bodyKey: hk
              } = kk;
              return (0, ik.jsxs)(pk.c, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, ik.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Gk
                }), (0, ik.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: Jk(Qk)
                }), (0, ik.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: Jk(hk)
                })]
              }, mk)
            }))
          }), Gk && qk && (0, ik.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: Jk("creatorMonetise:reacceptLine")
          }), !qk && (Ck > 0 || !Gk) && (0, ik.jsx)(bk, {
            status: mk,
            isOwn: Gk
          }), Gk && (0, ik.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, ik.jsxs)(dk.k, {
              className: "StudioMonetiseAccept",
              disabled: !Rk,
              loading: ek,
              onClick: () => {
                ck.e ? Mk(!0) : (Uk(!0), lk(!1), (0, Xk.b)(Lk, void 0).then((kk => {
                  "accepted" === kk.outcome && hk(), lk("accepted" !== kk.outcome), Uk(!1), "failed" !== kk.outcome && Xk.j.answered(Lk, kk.status)
                })).catch((kk => {
                  console.error("Failed to enable creator monetisation", kk), lk(!0), Uk(!1)
                })))
              },
              children: [(0, ik.jsx)(Hk.c, {
                name: Rk ? Xk.n.icon : "lock"
              }), Jk(null !== Pk && void 0 !== Pk ? Pk : Xk.n.labelKey)]
            }), gk && (0, ik.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: Jk("creatorMonetise:enableFailed")
            })]
          })]
        }), Zk && (0, ik.jsx)(nk.b, {
          close: () => {
            Mk(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: hk
          }
        })]
      })
    }
    var Bk = Gk(1762),
      Nk = Gk(7970);
    const Wk = [{
      icon: "store",
      key: "creatorPayout:helpStores"
    }, {
      icon: "globe",
      key: "creatorPayout:helpServers"
    }, {
      icon: "rocket-launch",
      key: "creatorPayout:helpMarketing"
    }, {
      icon: "house",
      key: "creatorPayout:helpTeam"
    }];

    function Vk() {
      const {
        t: kk
      } = (0, xk.F)(), [mk, Gk] = (0, Qk.useState)(!1), hk = () => {
        Gk(!1)
      };
      return (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": kk("creatorPayout:help"),
          onClick: () => {
            Gk(!0)
          },
          children: (0, ik.jsx)(Hk.c, {
            name: "circle-question"
          })
        }), mk && (0, ik.jsx)(Bk.i, {
          close: hk,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: hk
          },
          children: (0, ik.jsxs)(Nk.c, {
            className: "CreatorPayoutHelpBody",
            children: [(0, ik.jsx)("p", {
              children: kk("creatorPayout:helpIntro")
            }), (0, ik.jsx)("ul", {
              children: Wk.map((mk => {
                let {
                  icon: Gk,
                  key: Qk
                } = mk;
                return (0, ik.jsxs)("li", {
                  children: [(0, ik.jsx)(Hk.c, {
                    name: Gk
                  }), kk(Qk)]
                }, Qk)
              }))
            }), (0, ik.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: kk("creatorPayout:helpYours")
            }), (0, ik.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: kk("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var zk = Gk(7187);
    const Ak = 110.01100110011001,
      yk = Ak / .23,
      Fk = 5.99;
    const fk = [50, 100, 150, 250, 500, 750, 1e3],
      rk = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function sk(kk) {
      const mk = fk.find((mk => mk > kk));
      if (void 0 !== mk) return mk;
      const {
        fromUsd: Gk,
        stepUsd: Qk
      } = rk.reduce(((mk, Gk) => Gk.fromUsd <= kk ? Gk : mk));
      return Gk + (Math.floor((kk - Gk) / Qk) + 1) * Qk
    }

    function km(kk) {
      return Math.round(kk * yk)
    }

    function mm(kk) {
      const mk = [];
      for (let Gk = sk(0);; Gk = sk(Gk)) {
        const Qk = km(Gk),
          hk = kk >= Qk;
        if (mk.push({
            payoutUsd: Gk,
            barSuperGems: Qk,
            reached: hk
          }), !hk) return mk
      }
    }
    var Gm = Gk(2542),
      Qm = Gk(9928);
    const hm = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: mm(0),
      transactions: []
    };

    function cm(kk, mk) {
      let {
        visible: Gk,
        fading: Qk
      } = mk;
      const {
        milestones: hk,
        rolledOver: ck,
        barPosition: xk
      } = kk, Hk = hk.length - 1, Jk = Math.max(0, Hk - (Gk - 1)), dk = 0 === Jk ? 0 : hk[Jk - 1].payoutUsd, Zk = 0 === Jk ? 0 : hk[Jk - 1].barSuperGems, jk = Gk + Qk, Mk = [];
      for (let Pk = Jk, Lk = dk; Mk.length < jk; Pk++) {
        var nk, ek;
        const kk = Pk < hk.length ? hk[Pk] : null;
        Lk = null !== (nk = null === kk || void 0 === kk ? void 0 : kk.payoutUsd) && void 0 !== nk ? nk : sk(Lk);
        const mk = Pk < Hk ? "reached" : Pk === Hk ? "next" : "ahead",
          Qk = Math.max(0, Mk.length + 1 - Gk);
        Mk.push({
          usd: Lk,
          barSuperGems: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.barSuperGems) && void 0 !== ek ? ek : km(Lk),
          state: mk,
          distance: Qk
        })
      }
      const Xk = kk => {
          let mk = Zk;
          for (const [Gk, Qk] of Mk.entries()) {
            if (kk < Qk.barSuperGems) return (0, Gm.d)((Gk + (kk - mk) / (Qk.barSuperGems - mk)) / jk, 0, 1);
            mk = Qk.barSuperGems
          }
          return 1
        },
        Uk = Xk(xk),
        gk = Math.min(Uk, Xk(ck)),
        lk = Math.max(0, kk.superGems),
        pk = (qk = kk.memberCoreDays, Math.round(qk * Fk * Ak / 7));
      var qk;
      const Ck = lk + pk === 0 ? 0 : pk / (lk + pk),
        Rk = Uk - gk;
      return {
        startUsd: dk,
        milestones: Mk,
        fadeFrom: Gk / jk,
        filled: Uk,
        fill: {
          rolledOver: gk,
          superGems: Rk * (1 - Ck),
          memberCores: Rk * Ck
        },
        unlockedUsd: 0 === Hk ? 0 : hk[Hk - 1].payoutUsd,
        nextUsd: hk[Hk].payoutUsd
      }
    }

    function xm(kk) {
      return kk < 1e4 ? kk.toLocaleString() : (0, Qm.d)(kk)
    }

    function Hm(kk) {
      let {
        line: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), Qk = function(kk) {
        return null !== kk.priceSuperGems && kk.barSuperGems < kk.priceSuperGems ? kk.priceSuperGems : null
      }(mk);
      return (0, ik.jsxs)("span", {
        className: Dk()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== Qk && mk.barSuperGems <= 0
        }),
        children: [(0, ik.jsx)(Ek.g, {}), null !== Qk && (0, ik.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: Qk.toLocaleString()
        }), mk.barSuperGems.toLocaleString(), null !== mk.reason && (0, ik.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Gk(`creatorPayout:reason_${mk.reason}`)
        })]
      })
    }

    function Jm(kk, mk) {
      var Gk;
      switch (mk.kind) {
        case "adjustment":
          return kk("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (Gk = mk.productName) && void 0 !== Gk ? Gk : mk.sku
      }
    }
    const dm = (0, Qk.memo)((function(kk) {
        let {
          line: mk
        } = kk;
        const {
          t: Gk,
          selectedLanguage: Qk
        } = (0, xk.F)(), hk = new Date(mk.at).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric", ck = (0, xk.e)(Qk.code, "creatorPayout:salesTitle", mk.at, {
          day: "numeric",
          month: "short",
          year: hk
        });
        return (0, ik.jsxs)(pk.c, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, ik.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, ik.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Jm(Gk, mk)
            }), (0, ik.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [null !== mk.gameName && (0, ik.jsx)("span", {
                className: "CreatorPayoutLineGame",
                children: mk.gameName
              }), (0, ik.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: ck
              })]
            })]
          }), (0, ik.jsx)(Hm, {
            line: mk
          })]
        })
      })),
      Zm = 5,
      jm = 10;

    function Mm(kk) {
      let {
        children: mk
      } = kk;
      return (0, ik.jsx)(ik.Fragment, {
        children: (0, zk.b)() && mk
      })
    }

    function nm(kk, mk) {
      return (0, ik.jsx)(dm, {
        line: kk
      }, mk)
    }

    function em(kk) {
      let {
        progress: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), [hk, ck] = (0, Qk.useState)(!1), {
        transactions: Jk
      } = mk, dk = Jk.slice(0, hk ? jm : Zm);
      return (0, ik.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, ik.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Gk(null === mk.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Jk.length && (0, ik.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Gk("creatorPayout:salesNone")
        }), Jk.length > 0 && (0, ik.jsxs)(ik.Fragment, {
          children: [(0, ik.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [dk.map(nm), hk && (0, ik.jsx)(Mm, {
              children: Jk.slice(jm).map(((kk, mk) => nm(kk, jm + mk)))
            })]
          }), !hk && dk.length < Jk.length && (0, ik.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, ik.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                ck(!0)
              },
              children: [Gk("creatorPayout:showMore", {
                count: Jk.length - dk.length
              }), (0, ik.jsx)(Hk.c, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const Xm = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function Um(kk) {
      let {
        part: mk
      } = kk;
      return (0, ik.jsx)("span", {
        className: Xm[mk]
      })
    }
    var gm = Gk(1925);
    const lm = 4,
      pm = {
        visible: 7,
        fading: 2
      },
      qm = {
        visible: 3,
        fading: 1
      };
    const Cm = (0, Qk.memo)((function(kk) {
      let {
        usd: mk,
        barSuperGems: Gk,
        state: hk,
        leftPercent: ck,
        distance: Jk
      } = kk;
      const {
        t: dk
      } = (0, xk.F)(), Zk = (0, Qk.useRef)(null), jk = "next" === hk;
      return (0, gm.c)(Zk, jk), (0, ik.jsxs)("li", {
        ref: Zk,
        className: Dk()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${hk}`, Jk > 0 && `CreatorPayoutTrackMilestone_far${Jk}`),
        style: {
          left: `${ck}%`
        },
        children: [jk && (0, ik.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, ik.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: dk("creatorPayout:usd", {
            amount: xm(mk)
          })
        }), (0, ik.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === hk && (0, ik.jsx)(Hk.c, {
            name: "check"
          })
        }), (0, ik.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, ik.jsx)(Ek.g, {}), (0, Qm.d)(Gk)]
        })]
      })
    }));

    function om(kk) {
      let {
        track: mk
      } = kk;
      const {
        t: Gk
      } = (0, xk.F)(), {
        milestones: Qk,
        fill: hk,
        filled: ck,
        startUsd: Jk,
        fadeFrom: dk,
        nextUsd: Zk
      } = mk, jk = Qk.length, Mk = {
        transform: `translateX(${0===ck?"-100%":`max(${100*(ck-1)}%, -100% + ${lm}px)`})`
      };
      return (0, ik.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, ik.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [ck > 0 && (0, ik.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*ck}%, ${lm}px)`
            }
          }), (0, ik.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Gk("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * ck),
            "aria-valuetext": Gk("creatorPayout:progressNext", {
              amount: Zk.toLocaleString()
            }),
            children: (0, ik.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: Mk,
              children: [hk.rolledOver > 0 && (0, ik.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * hk.rolledOver + "%"
                }
              }), hk.memberCores > 0 && (0, ik.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * hk.memberCores + "%"
                }
              }), hk.superGems > 0 && (0, ik.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * hk.superGems + "%"
                }
              })]
            })
          }), (0, ik.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: Mk,
            children: (0, ik.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, ik.jsx)(Hk.c, {
                name: "person-running"
              })
            })
          }), (0, ik.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, ik.jsx)("li", {
              className: Dk()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Jk > 0
              }),
              children: (0, ik.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Gk("creatorPayout:usd", {
                  amount: xm(Jk)
                })
              })
            }), Qk.map(((kk, mk) => {
              let {
                usd: Gk,
                barSuperGems: Qk,
                state: hk,
                distance: ck
              } = kk;
              return (0, ik.jsx)(Cm, {
                usd: Gk,
                barSuperGems: Qk,
                state: hk,
                distance: ck,
                leftPercent: (mk + 1) / jk * 100
              }, Gk)
            }))]
          }), (0, ik.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * dk + "%"
            }
          })]
        })
      })
    }

    function Rm(kk) {
      let {
        progress: mk,
        joined: Gk
      } = kk;
      const {
        t: Qk
      } = (0, xk.F)(), hk = cm(mk, (0, Mk.i)(Zk.q) ? qm : pm), {
        fill: ck,
        unlockedUsd: Jk
      } = hk;
      return (0, ik.jsxs)(ik.Fragment, {
        children: [(0, ik.jsx)(om, {
          track: hk
        }), Gk && (0, ik.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, ik.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [ck.rolledOver > 0 && (0, ik.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ik.jsx)(Um, {
                part: "rolledOver"
              }), Qk("creatorPayout:legendRolledOver")]
            }), (0, ik.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ik.jsx)(Um, {
                part: "gems"
              }), Qk(1 === mk.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: mk.superGems.toLocaleString()
              })]
            }), (0, ik.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ik.jsx)(Um, {
                part: "cores"
              }), Qk(1 === mk.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: mk.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, ik.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, ik.jsxs)(dk.k, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, ik.jsx)(Hk.c, {
                name: "lock"
              }), Jk > 0 ? Qk("creatorPayout:withdrawAmount", {
                amount: Jk.toLocaleString()
              }) : Qk("creatorPayout:withdraw")]
            }), (0, ik.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, ik.jsx)(Hk.c, {
                name: "calendar"
              }), Qk("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function Pm(kk) {
      let {
        isOwn: mk,
        joined: Gk,
        state: Qk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)();
      let ck = hm;
      return Gk && (ck = "loaded" === Qk.status ? Qk.data : null), (0, ik.jsxs)(pk.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, ik.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, ik.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, ik.jsx)(Hk.c, {
              name: "coins"
            }), hk(mk ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, ik.jsx)(Vk, {})]
        }), (0, ik.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: hk(Gk ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Gk && "loading" === Qk.status && (0, ik.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ik.jsx)(Jk.b, {})
        }), Gk && "error" === Qk.status && (0, ik.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: hk("creatorPayout:failedToLoad")
        }), null !== ck && (0, ik.jsxs)(ik.Fragment, {
          children: [(0, ik.jsx)(Rm, {
            progress: ck,
            joined: Gk
          }), Gk && (0, ik.jsx)(em, {
            progress: ck
          })]
        })]
      })
    }
    var Lm = Gk(1757),
      im = Gk(7810),
      Im = Gk(9507),
      Tm = Gk(9930);

    function Sm(kk, mk) {
      const Gk = new Set(kk);
      for (const Qk of mk) Gk.add(Qk.product.schematicId);
      return [...Gk]
    }

    function um(kk) {
      let {
        game: {
          schematicId: mk,
          items: Gk
        },
        assets: Qk,
        onProduct: hk,
        onDeleted: ck
      } = kk;
      const {
        t: Jk
      } = (0, xk.F)(), [{
        product: dk,
        gameName: Zk,
        ownerName: jk
      }] = Gk;
      return (0, ik.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, ik.jsxs)(lk.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, Lk.d)(mk),
          children: [Jk("creatorMonetise:queueOpen", {
            game: null !== Zk && void 0 !== Zk ? Zk : mk,
            creator: null !== jk && void 0 !== jk ? jk : dk.ownerDbId
          }), (0, ik.jsx)(Hk.c, {
            name: "arrow-right"
          })]
        }), (0, ik.jsx)("ul", {
          className: "CreatorProductRows",
          children: Gk.map((kk => (0, ik.jsx)(Tm.b, {
            product: kk.product,
            count: null,
            assets: Qk,
            isDeveloper: !0,
            onProduct: hk,
            onDeleted: ck,
            inReviewQueue: !0
          }, kk.product.sku)))
        })]
      })
    }

    function Dm(kk) {
      let {
        load: {
          state: mk,
          loadingMore: Gk,
          loadMore: hk,
          onProduct: ck,
          onDeleted: Zk
        }
      } = kk;
      const {
        t: jk
      } = (0, xk.F)(), Mk = (0, im.e)(), nk = "loaded" === mk.status ? mk.data : null, ek = (0, Qk.useMemo)((() => null === nk ? [] : function(kk) {
        let {
          items: mk,
          games: Gk
        } = kk;
        return Gk.flatMap((kk => {
          const Gk = mk.filter((mk => mk.product.schematicId === kk));
          return 0 === Gk.length ? [] : [{
            schematicId: kk,
            items: Gk
          }]
        }))
      }(nk)), [nk]);
      return (0, ik.jsxs)(pk.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, ik.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ik.jsx)(Hk.c, {
            name: "shield-halved"
          }), jk("creatorMonetise:queueTitle")]
        }), "loading" === mk.status && (0, ik.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ik.jsx)(Jk.b, {})
        }), "error" === mk.status && (0, ik.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: jk("creatorMonetise:queueFailed")
        }), null !== nk && 0 === ek.length && (0, ik.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: jk("creatorMonetise:queueEmpty")
        }), ek.length > 0 && (0, ik.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: ek.map((kk => (0, ik.jsx)(um, {
            game: kk,
            assets: Mk,
            onProduct: ck,
            onDeleted: Zk
          }, kk.schematicId)))
        }), null !== nk && null !== nk.cursor && (0, ik.jsx)(dk.d, {
          loading: Gk,
          onClick: () => {
            null !== nk.cursor && hk(nk.cursor)
          },
          children: jk("creatorMonetise:queueMore")
        })]
      })
    }

    function am() {
      const {
        t: kk
      } = (0, xk.F)(), {
        dbId: mk
      } = (0, hk.v)(), {
        userContext: Gk
      } = (0, jk.b)(), lk = (0, Xk.r)(mk, {
        refresh: !0
      }), [pk, qk] = (0, Qk.useState)(!1), [Ck, Rk] = (0, Qk.useState)(!1), Pk = (0, Qk.useRef)(null), Lk = () => {
        Pk.current ??= Xk.e.prefetch(Gk)
      };
      (0, Qk.useEffect)((() => () => {
        var kk;
        null === (kk = Pk.current) || void 0 === kk || kk.call(Pk)
      }), []);
      const Ik = void 0 === mk,
        Tk = "loaded" === lk.kind ? lk.status.tab : null,
        vk = "loaded" === lk.kind && "monetiseOnboarding" === Tk && null !== lk.status.agreement,
        uk = "monetiseManage" === Tk || "monetiseRevoked" === Tk || vk,
        Dk = "monetiseManage" === Tk || "monetiseRevoked" === Tk && !Ik,
        ak = (0, Uk.n)(mk, Dk),
        wk = (0, Uk.o)(mk, uk),
        [Ek, Yk] = (0, Qk.useState)(null);
      null === Ek && "loading" !== wk.status && Yk("loaded" === wk.status && wk.data.transactions.length > 0);
      const Ok = (0, Mk.i)(Zk.q),
        Kk = Ok && !1 === Ek,
        bk = Ok && Dk && null === Ek,
        Bk = Ik && Gk.playerHasRank("developer"),
        Nk = function(kk, mk) {
          const {
            userContext: Gk,
            isUserContextUpdating: hk
          } = (0, jk.b)(), [ck, xk] = (0, Im.k)((async () => {
            const kk = await (0, Uk.e)(Gk, null);
            return {
              ...kk,
              games: Sm([], kk.items)
            }
          }), [Gk], kk && !hk, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [Hk, Jk] = (0, Qk.useState)(!1);
          return {
            state: ck,
            loadingMore: Hk,
            loadMore: kk => {
              Jk(!0), (0, Uk.e)(Gk, kk).then((kk => {
                xk((mk => ({
                  items: [...mk.items, ...kk.items],
                  cursor: kk.cursor,
                  games: Sm(mk.games, kk.items)
                })))
              })).catch((kk => {
                console.error("Failed to load more of the creator product review queue", kk), Lm.NotificationProvider.showAlertPopup({
                  title: "creatorMonetise:queueFailed"
                })
              })).finally((() => {
                Jk(!1)
              }))
            },
            onProduct: (0, Qk.useCallback)((kk => {
              xk((mk => {
                const Gk = mk.items.flatMap((mk => mk.product.schematicId !== kk.schematicId || mk.product.sku !== kk.sku ? [mk] : (0, gk.e)(kk) ? [{
                  ...mk,
                  product: kk
                }] : []));
                return {
                  ...mk,
                  items: Gk
                }
              })), mk(kk)
            }), [xk, mk]),
            onDeleted: (0, Qk.useCallback)((kk => {
              xk((mk => {
                const Gk = mk.items.filter((mk => mk.product.schematicId !== kk.schematicId || mk.product.sku !== kk.sku));
                return {
                  ...mk,
                  items: Gk
                }
              }))
            }), [xk])
          }
        }(Bk, ak.onProduct),
        [Wk, Vk] = (0, Qk.useState)(!1);
      if (!Wk && "loaded" === Nk.state.status && Nk.state.data.games.length > 0 && Vk(!0), "loading" === lk.kind || Bk && "loading" === Nk.state.status || bk) return (0, ik.jsx)("div", {
        className: "StudioPage",
        children: (0, ik.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ik.jsx)(Jk.b, {})
        })
      });
      if ("error" === lk.kind) return (0, ik.jsx)("div", {
        className: "StudioPage",
        children: (0, ik.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: zk
      } = lk, Ak = Ik && ck.e && "monetiseManage" === zk.tab ? zk.agreement : null, yk = (0, ik.jsx)(Dm, {
        load: Nk
      }), Fk = Dk && (0, ik.jsx)(Sk, {
        owner: Ik ? null : zk,
        justAccepted: Ik && pk,
        state: ak.state
      });
      return (0, ik.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Dk && (0, ik.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, ik.jsx)("h1", {
            className: "StudioPageTitle",
            children: Ik ? kk("creatorMonetise:tab") : (0, Xk.k)(kk, zk)
          }), Ak && (0, ik.jsxs)(dk.f, {
            onPointerEnter: Lk,
            onPointerDown: Lk,
            onClick: () => {
              Lk(), Pk.current = null, Rk(!0)
            },
            children: [(0, ik.jsx)(Hk.c, {
              name: "file-lines"
            }), kk("creatorMonetise:agreementTitle")]
          })]
        }), Bk && Wk && yk, "monetiseOnboarding" === zk.tab && (0, ik.jsx)(tk, {
          status: zk,
          isOwn: Ik,
          onAccepted: () => {
            qk(!0)
          }
        }), "monetiseRevoked" === zk.tab && Ik && (0, ik.jsx)(ek.c, {
          status: zk
        }), Kk && Fk, (uk || "monetiseOnboarding" === zk.tab && Ik) && (0, ik.jsx)(Pm, {
          isOwn: Ik,
          joined: uk,
          state: wk
        }), !Kk && Fk, null === zk.tab && !Bk && (0, ik.jsx)("div", {
          className: "StudioPageMessage",
          children: kk("creatorMonetise:notOpenYet")
        }), Bk && !Wk && yk, Ck && Ak && (0, ik.jsx)(nk.b, {
          close: () => {
            Rk(!1)
          },
          mode: {
            kind: "read",
            accepted: Ak
          }
        })]
      })
    }
  },
  7970: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7014),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        children: mk,
        className: Gk,
        padDefaultFocus: hk = !1,
        onScrolledToEnd: Jk
      } = kk;
      const dk = (0, Qk.useRef)(null),
        {
          after: Zk
        } = (0, xk.d)(dk, "y");
      return (0, Qk.useEffect)((() => {
        Zk || null === Jk || void 0 === Jk || Jk()
      }), [Zk, Jk]), (0, Hk.jsx)("div", {
        ref: dk,
        className: ck()("ScrollToEndText", Gk, {
          ScrollToEndTextMoreBelow: Zk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": hk || void 0,
        children: mk
      })
    }
  },
  9928: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => xk
    });
    const Qk = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function hk(kk) {
      let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof kk) {
        if (!Number.isFinite(kk)) return "0";
        if (Math.abs(kk) < 100) {
          const mk = kk < 0 ? "-" : "",
            Gk = Math.abs(kk);
          return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
        }
        mk = BigInt(Math.floor(kk))
      } else mk = kk;
      const hk = mk < 0n ? -mk : mk,
        ck = mk < 0n ? "-" : "",
        xk = hk.toString();
      if (xk.length <= Gk) return `${ck}${xk}`;
      const Hk = 3 * Math.floor((xk.length - 1) / 3);
      if (Hk < 3) return `${ck}${xk}`;
      if (Hk > 3 * Qk.length) {
        const kk = xk[0],
          mk = xk.slice(1, 3).replace(/0+$/, "");
        return `${ck}${mk?`${kk}.${mk}`:kk}e${xk.length-1}`
      }
      const {
        threshold: Jk,
        suffix: dk
      } = Qk[Qk.length - Hk / 3], Zk = hk / Jk, jk = Number(1000n * (hk % Jk) / Jk), Mk = Number(Zk) + jk / 1e3;
      let nk;
      return nk = Mk >= 100 ? Math.floor(Mk).toString() : Mk >= 10 ? Mk.toFixed(1).replace(/\.0$/, "") : Mk.toFixed(2).replace(/\.?0+$/, ""), `${ck}${nk}${dk}`
    }
    const ck = Qk.map((kk => {
      let {
        threshold: mk,
        suffix: Gk
      } = kk;
      return {
        threshold: Number(mk),
        suffix: Gk
      }
    })).filter((kk => {
      let {
        threshold: mk
      } = kk;
      return Number.isFinite(mk)
    }));

    function xk(kk) {
      const mk = Math.abs(kk),
        Gk = kk < 0 ? "-" : "";
      for (const {
          threshold: Qk,
          suffix: hk
        }
        of ck)
        if (mk >= Qk) {
          const kk = mk / Qk;
          if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
          let ck;
          return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
        } return `${Gk}${mk}`
    }
  },
  9522: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => pk,
      F: () => Ck,
      H: () => lk,
      K: () => jk,
      M: () => dk,
      Q: () => nk,
      e: () => ek,
      g: () => Hk,
      h: () => xk,
      k: () => Xk,
      l: () => Mk,
      p: () => Zk,
      r: () => ck,
      s: () => hk,
      v: () => qk,
      w: () => Rk,
      y: () => Uk
    });
    var Qk = Gk(7858);
    const hk = 2e3,
      ck = 2e4;

    function xk(kk) {
      return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Hk(kk) {
      return kk.replace(/\$/g, "\\$")
    }
    const Jk = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function dk(kk, mk) {
      Jk.lastIndex = mk;
      const Gk = Jk.exec(kk);
      return Gk.index + Gk[0].length
    }

    function Zk(kk) {
      return (0, Qk.t)(kk, /\s+/g, (0, Qk.r)(".!?")).flatMap((kk => kk.split("\n")))
    }

    function jk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
      const Qk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
        hk = Qk.filter((kk => kk < mk)),
        ck = Qk.find((kk => kk >= Gk));
      return [0 === hk.length ? 0 : hk.at(-1) + 1, void 0 === ck ? kk.length : ck + 1]
    }

    function Mk(kk, mk) {
      const Gk = kk.charCodeAt(mk - 1);
      return kk.slice(0, mk > 0 && mk < kk.length && Gk >= 55296 && Gk <= 56319 ? mk - 1 : mk)
    }

    function nk(kk, mk) {
      return `${mk}${kk.replace(/\\/g,"\\\\").split(mk).join(`\\${mk}`)}${mk}`
    }

    function ek(kk) {
      return kk.charAt(0).toUpperCase() + kk.slice(1)
    }

    function Xk(kk) {
      return Math.round(kk).toLocaleString("en-US")
    }

    function Uk(kk) {
      return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
    }
    const gk = 3;

    function lk(kk, mk) {
      return Uk(kk).filter((kk => kk.length >= gk && !/\d/.test(kk))).map((kk => `${kk} ${mk}`))
    }

    function pk(kk) {
      return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(xk).join("[`:_\\s]+")
    }

    function qk(kk) {
      return Uk(kk.split(".").pop())
    }

    function Ck(kk) {
      return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Rk(kk) {
      let mk = null;
      return () => {
        const Gk = mk ??= kk();
        return Gk.catch((() => {
          mk === Gk && (mk = null)
        })), Gk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);