export const id = 138;
export const ids = [138];
export const modules = {
  9649: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => rE
    });
    XE(7955);
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(1530),
      lE = XE(2001),
      UE = XE(1441),
      DE = XE(9657),
      qE = XE(7944),
      CE = XE(9664),
      IE = (XE(9659), XE(9674)),
      cE = XE(1897),
      LE = XE(2050),
      ME = XE(1607),
      eE = XE(2071),
      AE = XE(9678),
      PE = XE(9668),
      oE = XE(9847),
      JE = XE(1412);
    const TE = IE.g - 5;

    function yE(EE) {
      let {
        canEdit: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)();
      return (0, JE.jsxs)(ME.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, JE.jsx)(cE.d, {
          name: "gamepad"
        }), (0, JE.jsx)("p", {
          children: XE(mE ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), mE && (0, JE.jsxs)(LE.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: eE.y.myGames,
          children: [XE("creatorMonetise:noGamesLink"), (0, JE.jsx)(cE.d, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function bE(EE) {
      let {
        game: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)(), uE = mE.products.filter((EE => "membership" === EE.kind)).length, OE = mE.products.filter(IE.c).length;
      return (0, JE.jsx)("li", {
        children: (0, JE.jsxs)(LE.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, oE.c)(mE.schematicId),
          children: [(0, JE.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, JE.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: mE.published ? mE.name : XE("creatorMonetise:gameDraft", {
                name: mE.name
              })
            }), (0, JE.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [XE("creatorMonetise:gameCounts", {
                products: mE.products.length - uE,
                memberships: uE
              }), OE > 0 && (0, JE.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: XE("creatorMonetise:gameInReview", {
                  count: OE
                })
              })]
            })]
          }), (0, JE.jsx)(cE.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function HE(EE) {
      let {
        owner: mE,
        justAccepted: XE,
        state: uE
      } = EE;
      const {
        t: OE
      } = (0, pE.F)(), UE = null === mE, DE = "loaded" === uE.status ? uE.data : null, CE = null === DE ? 0 : (0, PE.d)(DE);
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, JE.jsx)("h1", {
            className: "StudioPageTitle",
            children: null === mE ? OE("creatorMonetise:tab") : (0, qE.l)(OE, mE)
          })
        }), XE && (0, JE.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, JE.jsx)(cE.d, {
            name: "circle-check"
          }), OE("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === mE || void 0 === mE ? void 0 : mE.tab) && (0, JE.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, JE.jsx)(cE.d, {
            name: "ban"
          }), OE("creatorMonetise:offForCreator")]
        }), "loading" === uE.status && (0, JE.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, JE.jsx)(lE.b, {})
        }), "error" === uE.status && (0, JE.jsx)("div", {
          className: "StudioPageMessage",
          children: OE("creatorMonetise:productsFailed")
        }), null !== DE && 0 === DE.length && (0, JE.jsx)(yE, {
          canEdit: UE
        }), null !== DE && DE.length > 0 && (0, JE.jsxs)(ME.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, JE.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, JE.jsx)(cE.d, {
              name: "gamepad"
            }), OE(UE ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), UE && CE >= TE && (0, JE.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, JE.jsx)(cE.d, {
              name: "hourglass"
            }), OE("creatorMonetise:reviewCap", {
              ...AE.h,
              count: CE
            })]
          }), (0, JE.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: DE.map((EE => (0, JE.jsx)(bE, {
              game: EE
            }, EE.schematicId)))
          })]
        })]
      })
    }
    var hE = XE(1392),
      jE = XE.n(hE);
    const zE = !1;
    var QE = XE(1394),
      SE = XE(2920),
      iE = XE(4216),
      sE = XE(3229),
      RE = XE(1991),
      BE = XE(1859),
      fE = XE(8017);

    function KE(EE) {
      let {
        close: mE,
        onAccepted: XE
      } = EE;
      const {
        t: OE
      } = (0, pE.F)(), {
        userContext: DE
      } = (0, UE.d)(), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(0), [ME, eE] = (0, uE.useState)(null), [AE, PE] = (0, uE.useState)(!1), [oE, TE] = (0, uE.useState)(null), yE = "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) ? CE.agreement.version : null, bE = null !== yE && yE === ME, HE = (0, uE.useCallback)((() => {
        eE(yE)
      }), [yE]), hE = () => {
        LE((EE => EE + 1))
      }, jE = "refused" === (null === oE || void 0 === oE ? void 0 : oE.kind) ? "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (CE.agreement.version === oE.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : oE && "creatorMonetise:acceptFailed";
      (0, uE.useEffect)((() => {
        let EE = !0;
        return IE(null), qE.d.load(DE).then((mE => {
          EE && IE(mE)
        })).catch((() => {
          EE && IE({
            outcome: "failed"
          })
        })), () => {
          EE = !1
        }
      }), [DE, cE]);
      return (0, JE.jsxs)(BE.i, {
        close: mE,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        confirm: {
          text: bE ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !bE || AE,
          loading: AE,
          onClick: () => {
            "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (PE(!0), TE(null), (0, qE.c)(DE, CE.agreement.version).then((EE => {
              "accepted" === EE.outcome ? (XE(), mE()) : "refused" === EE.outcome ? (TE({
                kind: "refused",
                version: CE.agreement.version
              }), PE(!1), hE()) : (TE({
                kind: "failed"
              }), PE(!1)), "failed" !== EE.outcome && qE.h.answered(DE, EE.status)
            })).catch((EE => {
              console.error("Failed to accept the creator agreement", EE), TE({
                kind: "failed"
              }), PE(!1)
            })))
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: mE
        },
        footer: jE && (0, JE.jsx)("div", {
          className: "CreatorAgreementError",
          children: OE(jE)
        }),
        children: ["ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (0, JE.jsx)(fE.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: HE,
          children: CE.agreement.sections.map((EE => {
            let {
              title: mE,
              paragraphs: XE
            } = EE;
            return (0, JE.jsxs)("section", {
              children: [(0, JE.jsx)("h3", {
                children: mE
              }), XE.map(((EE, mE) => (0, JE.jsx)("p", {
                children: EE
              }, mE)))]
            }, mE)
          }))
        }), "ok" !== (null === CE || void 0 === CE ? void 0 : CE.outcome) && (0, JE.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === CE && (0, JE.jsx)(lE.b, {}), "refused" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && OE("creatorMonetise:acceptRefused"), "failed" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (0, JE.jsxs)(JE.Fragment, {
            children: [OE("creatorMonetise:agreementFailed"), (0, JE.jsx)(RE.f, {
              padDefaultFocus: !0,
              onClick: hE,
              children: OE("general:tryAgain")
            })]
          })]
        })]
      })
    }
    const gE = [{
        id: "Products",
        icon: (0, JE.jsx)("img", {
          src: sE.b[0],
          alt: "",
          draggable: !1
        }),
        titleKey: "creatorMonetise:productsTitle",
        bodyKey: "creatorMonetise:productsBody"
      }, {
        id: "Memberships",
        icon: (0, JE.jsx)(iE.d, {}),
        titleKey: "creatorMonetise:membershipsTitle",
        bodyKey: "creatorMonetise:membershipsBody"
      }],
      WE = ["accountLogin", "creatorRank"];

    function xE() {
      const {
        t: EE
      } = (0, pE.F)(), {
        userContext: mE
      } = (0, UE.d)(), XE = mE.isLoggedIn();
      return (0, JE.jsx)(RE.V, {
        className: "StudioMonetiseFix",
        onClick: () => {
          XE ? QE.f.openAccountSettings() : (0, SE.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: EE(XE ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function NE(EE) {
      let {
        status: mE,
        isOwn: XE
      } = EE;
      const {
        t: uE
      } = (0, pE.F)();
      return (0, JE.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: WE.map((EE => {
          const OE = mE.requirements[EE];
          return (0, JE.jsxs)(ME.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: jE()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: OE
            }),
            children: [(0, JE.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, JE.jsx)(cE.d, {
                name: OE ? "check" : "xmark"
              })
            }), (0, JE.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, JE.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: uE(`creatorMonetise:${EE}`)
              }), !OE && (0, JE.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: uE(`creatorMonetise:${EE}How`)
              })]
            }), !OE && XE && "accountLogin" === EE && (0, JE.jsx)(xE, {})]
          }, EE)
        }))
      })
    }

    function FE(EE) {
      let {
        status: mE,
        isOwn: XE,
        onAccepted: OE
      } = EE;
      const {
        t: lE
      } = (0, pE.F)(), [DE, CE] = (0, uE.useState)(!1), [IE, LE] = (0, uE.useState)(!1), [eE, AE] = (0, uE.useState)(!1), PE = null !== mE.agreement, oE = function(EE) {
        return 0 === EE ? null : 1 === EE ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(PE ? 0 : WE.filter((EE => !mE.requirements[EE])).length), {
        userContext: TE
      } = (0, UE.d)(), yE = XE && null === oE;
      (0, uE.useEffect)((() => {
        if (yE && zE) return qE.d.prefetch(TE)
      }), [yE, TE]);
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsxs)(ME.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, JE.jsx)(RE.J, {}), (0, JE.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, JE.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, JE.jsx)(cE.d, {
                name: "sparkle"
              })
            }), (0, JE.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: XE ? lE("creatorMonetise:onboardingTitle") : (0, qE.l)(lE, mE)
            })]
          }), (0, JE.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: gE.map((EE => {
              let {
                id: mE,
                icon: XE,
                titleKey: uE,
                bodyKey: OE
              } = EE;
              return (0, JE.jsxs)(ME.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, JE.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: XE
                }), (0, JE.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: lE(uE)
                }), (0, JE.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: lE(OE)
                })]
              }, mE)
            }))
          }), !PE && (0, JE.jsx)(NE, {
            status: mE,
            isOwn: XE
          }), XE && (0, JE.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, JE.jsxs)(RE.o, {
              className: "StudioMonetiseAccept",
              disabled: !yE,
              loading: IE,
              onClick: () => {
                zE ? CE(!0) : (LE(!0), AE(!1), (0, qE.c)(TE, void 0).then((EE => {
                  "accepted" === EE.outcome && OE(), AE("accepted" !== EE.outcome), LE(!1), "failed" !== EE.outcome && qE.h.answered(TE, EE.status)
                })).catch((EE => {
                  console.error("Failed to enable creator monetisation", EE), AE(!0), LE(!1)
                })))
              },
              children: [(0, JE.jsx)(cE.d, {
                name: yE ? zE ? "file-lines" : "sparkle" : "lock"
              }), lE(null !== oE && void 0 !== oE ? oE : zE ? "creatorMonetise:accept" : "creatorMonetise:enableButton")]
            }), eE && (0, JE.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: lE("creatorMonetise:enableFailed")
            })]
          })]
        }), DE && (0, JE.jsx)(KE, {
          close: () => {
            CE(!1)
          },
          onAccepted: OE
        })]
      })
    }
    var wE = XE(1850),
      GE = XE(7869),
      vE = XE(9510),
      nE = XE(9855);

    function VE(EE, mE) {
      const XE = new Set(EE);
      for (const uE of mE) XE.add(uE.product.schematicId);
      return [...XE]
    }

    function YE(EE) {
      let {
        game: {
          schematicId: mE,
          items: XE
        },
        assets: uE,
        onProduct: OE
      } = EE;
      const {
        t: lE
      } = (0, pE.F)(), [{
        product: UE,
        gameName: DE,
        ownerName: qE
      }] = XE;
      return (0, JE.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, JE.jsxs)(LE.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, oE.c)(mE),
          children: [lE("creatorMonetise:queueOpen", {
            game: null !== DE && void 0 !== DE ? DE : mE,
            creator: null !== qE && void 0 !== qE ? qE : UE.ownerDbId
          }), (0, JE.jsx)(cE.d, {
            name: "arrow-right"
          })]
        }), (0, JE.jsx)("ul", {
          className: "CreatorProductRows",
          children: XE.map((EE => (0, JE.jsx)(nE.d, {
            product: EE.product,
            assets: uE,
            isDeveloper: !0,
            onProduct: OE,
            inReviewQueue: !0
          }, EE.product.sku)))
        })]
      })
    }

    function kE(EE) {
      let {
        load: {
          state: mE,
          loadingMore: XE,
          loadMore: OE,
          onProduct: UE
        }
      } = EE;
      const {
        t: DE
      } = (0, pE.F)(), qE = (0, GE.d)(), CE = "loaded" === mE.status ? mE.data : null, IE = (0, uE.useMemo)((() => null === CE ? [] : function(EE) {
        let {
          items: mE,
          games: XE
        } = EE;
        return XE.flatMap((EE => {
          const XE = mE.filter((mE => mE.product.schematicId === EE));
          return 0 === XE.length ? [] : [{
            schematicId: EE,
            items: XE
          }]
        }))
      }(CE)), [CE]);
      return (0, JE.jsxs)(ME.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, JE.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, JE.jsx)(cE.d, {
            name: "shield-halved"
          }), DE("creatorMonetise:queueTitle")]
        }), (0, JE.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: DE("creatorMonetise:devOnly")
        }), "loading" === mE.status && (0, JE.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, JE.jsx)(lE.b, {})
        }), "error" === mE.status && (0, JE.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: DE("creatorMonetise:queueFailed")
        }), null !== CE && 0 === IE.length && (0, JE.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: DE("creatorMonetise:queueEmpty")
        }), IE.length > 0 && (0, JE.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: IE.map((EE => (0, JE.jsx)(YE, {
            game: EE,
            assets: qE,
            onProduct: UE
          }, EE.schematicId)))
        }), null !== CE && null !== CE.cursor && (0, JE.jsx)(RE.f, {
          loading: XE,
          onClick: () => {
            null !== CE.cursor && OE(CE.cursor)
          },
          children: DE("creatorMonetise:queueMore")
        })]
      })
    }

    function rE() {
      const {
        t: EE
      } = (0, pE.F)(), {
        dbId: mE
      } = (0, OE.E)(), {
        userContext: XE
      } = (0, UE.d)(), cE = (0, qE.o)(mE, {
        refresh: !0
      }), [LE, ME] = (0, uE.useState)(!1), eE = void 0 === mE, AE = "loaded" === cE.kind && ("monetiseManage" === cE.status.tab || "monetiseRevoked" === cE.status.tab && !eE), PE = (0, CE.r)(mE, AE), oE = eE && XE.playerHasRank("developer"), TE = function(EE, mE) {
        const {
          userContext: XE,
          isUserContextUpdating: OE
        } = (0, UE.d)(), [pE, lE] = (0, vE.h)((async () => {
          const EE = await (0, CE.c)(XE, null);
          return {
            ...EE,
            games: VE([], EE.items)
          }
        }), [XE], EE && !OE, "Failed to load the creator product review queue", {
          keepOnReload: () => !0
        }), [DE, qE] = (0, uE.useState)(!1);
        return {
          state: pE,
          loadingMore: DE,
          loadMore: EE => {
            qE(!0), (0, CE.c)(XE, EE).then((EE => {
              lE((mE => ({
                items: [...mE.items, ...EE.items],
                cursor: EE.cursor,
                games: VE(mE.games, EE.items)
              })))
            })).catch((EE => {
              console.error("Failed to load more of the creator product review queue", EE), wE.NotificationProvider.showAlertPopup({
                title: "creatorMonetise:queueFailed"
              })
            })).finally((() => {
              qE(!1)
            }))
          },
          onProduct: (0, uE.useCallback)((EE => {
            lE((mE => {
              const XE = mE.items.flatMap((mE => mE.product.schematicId !== EE.schematicId || mE.product.sku !== EE.sku ? [mE] : (0, IE.c)(EE) ? [{
                ...mE,
                product: EE
              }] : []));
              return {
                ...mE,
                items: XE
              }
            })), mE(EE)
          }), [lE, mE])
        }
      }(oE, PE.onProduct), [yE, bE] = (0, uE.useState)(!1);
      if (!yE && "loaded" === TE.state.status && TE.state.data.games.length > 0 && bE(!0), "loading" === cE.kind || oE && "loading" === TE.state.status) return (0, JE.jsx)("div", {
        className: "StudioPage",
        children: (0, JE.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, JE.jsx)(lE.b, {})
        })
      });
      if ("error" === cE.kind) return (0, JE.jsx)("div", {
        className: "StudioPage",
        children: (0, JE.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: EE("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: hE
      } = cE, jE = (0, JE.jsx)(kE, {
        load: TE
      });
      return (0, JE.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [oE && yE && jE, "monetiseOnboarding" === hE.tab && (0, JE.jsx)(FE, {
          status: hE,
          isOwn: eE,
          onAccepted: () => {
            ME(!0)
          }
        }), "monetiseRevoked" === hE.tab && eE && (0, JE.jsx)(DE.b, {
          status: hE
        }), AE && (0, JE.jsx)(HE, {
          owner: eE ? null : hE,
          justAccepted: eE && LE,
          state: PE.state
        }), null === hE.tab && !oE && (0, JE.jsx)("div", {
          className: "StudioPageMessage",
          children: EE("creatorMonetise:notOpenYet")
        }), oE && !yE && jE]
      })
    }
  },
  7944: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      d: () => cE,
      h: () => qE,
      l: () => LE,
      o: () => CE,
      s: () => IE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(4778),
      lE = XE(1441);
    const UE = {
        kind: "loading"
      },
      DE = "own";
    const qE = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      load(EE, mE, XE) {
        EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const uE = this.states.get(mE);
        if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
        this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
        const pE = mE === DE ? {} : {
            dbId: mE
          },
          lE = this.generations.get(mE),
          qE = XE => {
            var uE;
            EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
          };
        OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
          retries: 2
        }).then((EE => {
          qE("ok" === EE.outcome ? {
            kind: "loaded",
            status: EE.status
          } : {
            kind: "error"
          })
        })).catch((EE => {
          console.error("Failed to load creator monetisation status", EE), qE({
            kind: "error"
          })
        }))
      }
      answered(EE, mE) {
        EE === this.userContext && (this.setAnswer(mE.dbId, mE), this.setAnswer(DE, mE))
      }
      setAnswer(EE, mE) {
        var XE;
        this.generations.set(EE, (null !== (XE = this.generations.get(EE)) && void 0 !== XE ? XE : 0) + 1), this.set(EE, {
          kind: "loaded",
          status: mE
        })
      }
      set(EE, mE) {
        this.states = new Map(this.states).set(EE, mE);
        for (const XE of this.listeners) XE()
      }
    };

    function CE(EE) {
      var mE;
      let {
        refresh: XE = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: OE,
        isUserContextUpdating: CE
      } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
      return (0, uE.useEffect)((() => {
        CE || qE.load(OE, IE, XE)
      }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
    }

    function IE(EE, mE) {
      const XE = CE();
      return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
    }
    const cE = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(EE) {
        const mE = {
          userContext: EE,
          response: this.fetch(EE)
        };
        this.prefetched = mE;
        const XE = () => {
          this.prefetched === mE && (this.prefetched = null)
        };
        return mE.response.then((EE => {
          "ok" !== EE.outcome && XE()
        }), XE), XE
      }
      load(EE) {
        const mE = this.prefetched;
        return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
      }
      fetch(EE) {
        const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
          retries: 2
        });
        return mE.catch((EE => {
          console.error("Failed to load the creator agreement", EE)
        })), mE
      }
    };

    function LE(EE, mE) {
      var XE;
      return EE("creatorMonetise:creatorTitle", {
        name: null !== (XE = mE.name) && void 0 !== XE ? XE : mE.dbId
      })
    }
    async function ME(EE, mE) {
      return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
        agreementVersion: mE
      }, {
        retries: 1
      })
    }
  },
  9510: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      d: () => pE,
      h: () => OE
    });
    var uE = XE(86);

    function OE(EE, mE, XE, OE) {
      let {
        keepOnReload: pE
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [lE, UE] = (0, uE.useState)({
        status: "loading"
      });
      (0, uE.useEffect)((() => {
        if (!XE) return;
        let mE = !1;
        return UE((EE => "loaded" === EE.status && !0 === (null === pE || void 0 === pE ? void 0 : pE(EE.data)) ? EE : {
          status: "loading"
        })), EE().then((EE => {
          mE || UE({
            status: "loaded",
            data: EE
          })
        })).catch((EE => {
          console.error(OE, EE), mE || UE({
            status: "error"
          })
        })), () => {
          mE = !0
        }
      }), [XE, ...mE]);
      return [lE, (0, uE.useCallback)((EE => {
        UE((mE => "loaded" === mE.status ? {
          status: "loaded",
          data: EE(mE.data)
        } : mE))
      }), [])]
    }

    function pE(EE, mE, XE, uE) {
      return OE(EE, mE, XE, uE)[0]
    }

    function lE() {
      for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
      return mE.some((EE => "error" === EE.status)) ? "error" : mE.some((EE => "loading" === EE.status)) ? "loading" : "ready"
    }
  },
  8017: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(7071),
      UE = XE(1412);

    function DE(EE) {
      let {
        children: mE,
        className: XE,
        padDefaultFocus: OE = !1,
        onScrolledToEnd: DE
      } = EE;
      const qE = (0, uE.useRef)(null),
        {
          after: CE
        } = (0, lE.g)(qE, "y");
      return (0, uE.useEffect)((() => {
        CE || null === DE || void 0 === DE || DE()
      }), [CE, DE]), (0, UE.jsx)("div", {
        ref: qE,
        className: pE()("ScrollToEndText", XE, {
          ScrollToEndTextMoreBelow: CE
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": OE || void 0,
        children: mE
      })
    }
  },
  7955: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);