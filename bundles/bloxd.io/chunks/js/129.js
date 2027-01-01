export const id = 129;
export const ids = [129];
export const modules = {
  10611: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC
    });
    var IC = zC(81),
      wC = zC(1598),
      cC = zC(2009),
      gC = zC(1880),
      yC = zC(1992),
      kC = zC(8875),
      GC = zC(1473),
      vC = zC(8151),
      pC = zC(1449);

    function nC(CC) {
      let {
        close: FC,
        mode: zC
      } = CC;
      const {
        t: nC,
        selectedLanguage: MC
      } = (0, wC.D)(), {
        userContext: NC
      } = (0, GC.d)(), [iC, tC] = (0, IC.useState)(null), [JC, fC] = (0, IC.useState)(0), [UC, SC] = (0, IC.useState)(null), [PC, WC] = (0, IC.useState)(!1), [VC, aC] = (0, IC.useState)(null), HC = "ok" === (null === iC || void 0 === iC ? void 0 : iC.outcome) ? iC.agreement.version : null, RC = null !== HC && HC === UC, OC = "read" !== zC.kind || null !== HC && HC !== zC.accepted.version ? null : zC.accepted, bC = (0, IC.useCallback)((() => {
        SC(HC)
      }), [HC]), xC = () => {
        fC((CC => CC + 1))
      }, ZC = "refused" === (null === VC || void 0 === VC ? void 0 : VC.kind) ? "ok" === (null === iC || void 0 === iC ? void 0 : iC.outcome) && (iC.agreement.version === VC.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : VC && "creatorMonetise:acceptFailed";
      (0, IC.useEffect)((() => {
        let CC = !0;
        return tC(null), vC.e.load(NC).then((FC => {
          CC && tC(FC)
        })).catch((() => {
          CC && tC({
            outcome: "failed"
          })
        })), () => {
          CC = !1
        }
      }), [NC, JC]);
      return (0, pC.jsxs)(gC.f, {
        close: FC,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: OC ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: OC ? {
          subtitle: {
            date: (0, wC.i)(MC.code, "creatorMonetise:agreementAcceptedOn", OC.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== OC,
        confirm: OC ? void 0 : {
          text: RC ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !RC || PC,
          loading: PC,
          onClick: () => {
            "ok" === (null === iC || void 0 === iC ? void 0 : iC.outcome) && (WC(!0), aC(null), (0, vC.c)(NC, iC.agreement.version).then((CC => {
              if ("accepted" === CC.outcome) {
                var IC;
                if ("accept" === zC.kind) null === (IC = zC.onAccepted) || void 0 === IC || IC.call(zC);
                FC()
              } else "refused" === CC.outcome ? (aC({
                kind: "refused",
                version: iC.agreement.version
              }), WC(!1), xC()) : (aC({
                kind: "failed"
              }), WC(!1));
              "failed" !== CC.outcome && vC.j.answered(NC, CC.status)
            })).catch((CC => {
              console.error("Failed to accept the creator agreement", CC), aC({
                kind: "failed"
              }), WC(!1)
            })))
          }
        },
        cancel: OC ? void 0 : {
          text: "general:cancel",
          onClick: FC
        },
        footer: ZC && (0, pC.jsx)("div", {
          className: "CreatorAgreementError",
          children: nC(ZC)
        }),
        children: ["ok" === (null === iC || void 0 === iC ? void 0 : iC.outcome) && (0, pC.jsx)(kC.c, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: bC,
          children: iC.agreement.sections.map((CC => {
            let {
              title: FC,
              paragraphs: zC
            } = CC;
            return (0, pC.jsxs)("section", {
              children: [(0, pC.jsx)("h3", {
                children: FC
              }), zC.map(((CC, FC) => (0, pC.jsx)("p", {
                children: CC
              }, FC)))]
            }, FC)
          }))
        }), "ok" !== (null === iC || void 0 === iC ? void 0 : iC.outcome) && (0, pC.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === iC && (0, pC.jsx)(cC.b, {}), "refused" === (null === iC || void 0 === iC ? void 0 : iC.outcome) && nC("creatorMonetise:acceptRefused"), "failed" === (null === iC || void 0 === iC ? void 0 : iC.outcome) && (0, pC.jsxs)(pC.Fragment, {
            children: [nC("creatorMonetise:agreementFailed"), (0, pC.jsx)(yC.h, {
              padDefaultFocus: !0,
              onClick: xC,
              children: nC("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10616: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    zC(10566);
    var IC = zC(1598),
      wC = zC(10618),
      cC = zC(1449);

    function gC(CC, FC, zC) {
      return "deletionPending" === zC.reason ? CC("creatorMonetise:heldDeletionPending") : null === zC.until ? CC("creatorMonetise:heldBanned") : CC("creatorMonetise:heldBannedUntil", {
        date: (0, IC.i)(FC, "creatorMonetise:heldBannedUntil", zC.until, {
          dateStyle: "medium"
        })
      })
    }

    function yC(CC) {
      let {
        status: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: yC
      } = (0, IC.D)();
      return null === FC.revokedAt && null !== FC.hold ? (0, cC.jsx)("div", {
        className: "StudioPageMessage",
        children: gC(zC, yC.code, FC.hold)
      }) : (null === FC.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", FC.dbId), (0, cC.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, cC.jsx)(wC.d, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10899: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(81),
      wC = zC(10655),
      cC = zC(1918),
      gC = zC(2948),
      yC = zC(1449);
    const kC = (0, IC.memo)((function(CC) {
      var FC;
      let {
        name: zC,
        assets: kC
      } = CC;
      const GC = (0, wC.j)(zC),
        vC = GC ? null : null !== (FC = null === kC || void 0 === kC ? void 0 : kC.getItemIconUrl(zC)) && void 0 !== FC ? FC : null,
        pC = (0, wC.e)(zC),
        [nC, MC] = (0, IC.useState)(null),
        NC = null !== vC && vC !== nC ? vC : null,
        iC = () => {
          console.warn(`Creator product icon: could not load ${zC}'s texture`), MC(NC)
        };
      return (0, yC.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [GC && (0, yC.jsx)(cC.d, {
          name: zC
        }), null !== NC && null !== pC && (0, yC.jsx)(gC.c, {
          url: NC,
          colour: `rgb(${pC.join(", ")})`,
          alt: "",
          onError: iC
        }), null !== NC && null === pC && (0, yC.jsx)("img", {
          src: NC,
          alt: "",
          loading: "lazy",
          onError: iC
        })]
      })
    }))
  },
  10875: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => gC
    });
    var IC = zC(5043),
      wC = zC(1449);

    function cC(CC) {
      let {
        kind: FC
      } = CC;
      return "product" === FC ? (0, wC.jsx)(IC.h, {}) : (0, wC.jsx)(IC.e, {})
    }

    function gC(CC) {
      let {
        kind: FC,
        price: zC
      } = CC;
      return (0, wC.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, wC.jsx)(cC, {
          kind: FC
        }), zC.toLocaleString()]
      })
    }
  },
  10873: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => sC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(10637),
      yC = zC(1598),
      kC = zC(1918),
      GC = zC(1644),
      vC = zC(1992),
      pC = zC(1473),
      nC = zC(169),
      MC = zC(2028),
      NC = zC(2009),
      iC = zC(1880),
      tC = zC(4041),
      JC = zC(8875),
      fC = zC(10368),
      UC = zC(10875),
      SC = zC(10627),
      PC = zC(10884),
      WC = zC(1449);

    function VC(CC, FC) {
      const zC = Math.floor((Date.now() - FC) / nC.h);
      return zC < 1 ? CC("creatorMonetise:memberJoinedToday") : CC(1 === zC ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: zC
      })
    }
    const aC = (0, cC.memo)((function(CC) {
      let {
        member: FC,
        isOwn: zC
      } = CC;
      const {
        t: IC
      } = (0, yC.D)(), {
        memberSince: wC,
        cores: cC,
        renews: gC
      } = FC;
      return (0, WC.jsxs)(GC.d, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, WC.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, WC.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, PC.e)(IC, FC.name, FC.isCreator, zC)
          }), (0, WC.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, WC.jsx)("span", {
              children: VC(IC, wC)
            }), (0, WC.jsx)(UC.f, {
              kind: "membership",
              price: cC
            })]
          })]
        }), null !== gC && (0, WC.jsx)("span", {
          className: gC ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: IC(gC ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function HC(CC) {
      let {
        close: FC,
        membershipName: zC,
        isOwn: IC,
        firstLoad: wC,
        load: gC
      } = CC;
      const {
        t: kC
      } = (0, yC.D)(), [GC, pC] = (0, cC.useState)(0), nC = (0, fC.d)((() => 0 === GC ? wC : gC()), [GC], !0, "Failed to load a membership's members"), MC = "loaded" === nC.status && nC.data.length > 0 ? nC.data : null;
      return (0, WC.jsxs)(iC.f, {
        close: FC,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: zC
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== MC && (0, WC.jsx)(JC.c, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, WC.jsx)(tC.b, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [MC],
            children: MC.map(((CC, FC) => (0, WC.jsx)(aC, {
              member: CC,
              isOwn: IC
            }, FC)))
          })
        }), null === MC && (0, WC.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === nC.status && (0, WC.jsx)(NC.b, {}), "loaded" === nC.status && kC("creatorMonetise:membersNone"), "error" === nC.status && (0, WC.jsxs)(WC.Fragment, {
            children: [kC("creatorMonetise:membersFailed"), (0, WC.jsx)(vC.h, {
              padDefaultFocus: !0,
              onClick: () => {
                pC((CC => CC + 1))
              },
              children: kC("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function RC(CC) {
      var FC, zC;
      let {
        product: IC,
        label: wC,
        isOwn: gC
      } = CC;
      const {
        userContext: yC
      } = (0, pC.d)(), [kC, GC] = (0, cC.useState)(null), {
        schematicId: vC,
        sku: nC
      } = IC, NC = (0, cC.useCallback)((() => (0, SC.l)(yC, vC, nC)), [yC, vC, nC]), iC = (0, cC.useCallback)((() => {
        GC(null)
      }), []);
      return (0, WC.jsxs)(WC.Fragment, {
        children: [(0, WC.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, MC.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: nC
          }),
          onClick: () => {
            const CC = NC();
            CC.catch((() => {})), GC(CC)
          },
          children: wC
        }), null !== kC && (0, WC.jsx)(HC, {
          close: iC,
          membershipName: null !== (FC = null === (zC = IC.live) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : nC,
          isOwn: gC,
          firstLoad: kC,
          load: NC
        })]
      })
    }
    var OC = zC(10892),
      bC = zC(10899),
      xC = zC(10908),
      ZC = zC(10919),
      EC = zC(10896),
      QC = zC(10559);

    function DC(CC) {
      let {
        product: FC,
        write: zC
      } = CC;
      const {
        t: IC
      } = (0, yC.D)(), {
        userContext: wC
      } = (0, pC.d)(), {
        busy: cC,
        asking: gC,
        act: GC,
        ask: nC
      } = zC;
      return (0, WC.jsxs)(vC.W, {
        disabled: cC || gC,
        padDestructive: !0,
        onClick: () => {
          nC((0, EC.g)(FC), (CC => {
            CC && GC((0, EC.n)(wC, FC))
          }))
        },
        children: [(0, WC.jsx)(kC.d, {
          name: "trash-can"
        }), IC("general:delete")]
      })
    }

    function uC(CC) {
      let {
        product: FC,
        draft: zC,
        write: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)(), {
        userContext: cC
      } = (0, pC.d)(), {
        busy: gC,
        asking: GC,
        act: nC
      } = IC;
      return (0, WC.jsxs)(vC.bb, {
        disabled: gC || GC,
        onClick: () => {
          nC((0, EC.u)(cC, FC, zC))
        },
        children: [(0, WC.jsx)(kC.d, {
          name: "rotate-right"
        }), wC("creatorMonetise:resubmit")]
      })
    }

    function qC(CC) {
      let {
        product: FC,
        write: zC,
        onEdit: IC
      } = CC;
      const {
        t: cC
      } = (0, yC.D)(), GC = (0, QC.m)(), pC = "rejected" === FC.status ? FC.draft : null;
      return (0, WC.jsxs)("div", {
        className: wC()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== pC
        }),
        children: [(0, gC.c)(FC) && (0, WC.jsx)(DC, {
          product: FC,
          write: zC
        }), null !== pC && (0, WC.jsx)(uC, {
          product: FC,
          draft: pC,
          write: zC
        }), (0, WC.jsxs)(vC.bb, {
          disabled: GC,
          onClick: () => {
            IC(FC.sku)
          },
          children: [(0, WC.jsx)(kC.d, {
            name: "pen"
          }), cC("general:edit")]
        })]
      })
    }
    var dC = zC(10862);

    function hC(CC, FC) {
      const [zC, IC] = (0, cC.useState)(!1), [wC, gC] = (0, cC.useState)(!1);
      return {
        busy: zC,
        asking: wC,
        act: zC => {
          IC(!0), zC.then((zC => {
            if (IC(!1), "deleted" in zC) return void FC(zC.deleted);
            const {
              product: wC,
              problemKey: cC
            } = zC;
            null !== wC && CC(wC), null !== cC && (0, EC.d)(cC)
          }))
        },
        ask: (CC, FC) => {
          gC(!0), CC.then((CC => {
            gC(!1), FC(CC)
          }))
        }
      }
    }

    function TC(CC) {
      var FC;
      let {
        listing: zC,
        sku: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)();
      return (0, WC.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, WC.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (FC = null === zC || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : IC
        }), null !== zC && "" !== zC.description && (0, WC.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: zC.description
        }), (0, WC.jsx)("div", {
          className: "CreatorProductRowSku",
          children: wC("creatorMonetise:skuShort", {
            sku: IC
          })
        })]
      })
    }

    function BC(CC) {
      let {
        field: FC,
        kind: zC,
        draft: IC,
        assets: wC
      } = CC;
      const {
        t: cC
      } = (0, yC.D)();
      switch (FC) {
        case "name":
          return (0, WC.jsx)(WC.Fragment, {
            children: IC.name
          });
        case "description":
          return (0, WC.jsx)(WC.Fragment, {
            children: "" === IC.description ? cC("creatorMonetise:devNoDescription") : IC.description
          });
        case "icon":
          return (0, WC.jsx)(bC.d, {
            name: IC.icon,
            assets: wC
          });
        case "price":
          return (0, WC.jsx)(UC.f, {
            kind: zC,
            price: IC.price
          })
      }
    }

    function XC(CC) {
      let {
        kind: FC,
        live: zC,
        draft: IC,
        assets: wC
      } = CC;
      const {
        t: gC
      } = (0, yC.D)();
      return (0, WC.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, dC.e)(zC, IC).map((CC => (0, WC.jsxs)(cC.Fragment, {
          children: [(0, WC.jsx)("dt", {
            children: gC(`creatorMonetise:devNew_${CC}`)
          }), (0, WC.jsx)("dd", {
            children: (0, WC.jsx)(BC, {
              field: CC,
              kind: FC,
              draft: IC,
              assets: wC
            })
          })]
        }, CC)))
      })
    }

    function mC(CC) {
      let {
        product: FC,
        assets: zC,
        write: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)(), {
        userContext: cC
      } = (0, pC.d)(), {
        busy: GC,
        asking: nC,
        act: MC,
        ask: NC
      } = IC;
      return (0, gC.k)(FC) ? (0, WC.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== FC.draft && null !== FC.live && (0, WC.jsx)(XC, {
          kind: FC.kind,
          live: FC.live,
          draft: FC.draft,
          assets: zC
        }), (0, WC.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, WC.jsxs)(vC.q, {
            loading: GC,
            disabled: nC,
            onClick: () => {
              MC((0, EC.x)(cC, FC, "approve"))
            },
            children: [(0, WC.jsx)(kC.d, {
              name: "check"
            }), wC("creatorMonetise:approve")]
          }), (0, WC.jsxs)(vC.V, {
            disabled: GC || nC,
            onClick: () => {
              NC((0, EC.e)(FC), (CC => {
                null !== CC && MC((0, EC.x)(cC, FC, "reject", CC))
              }))
            },
            children: [(0, WC.jsx)(kC.d, {
              name: "xmark"
            }), wC("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function LC(CC, FC, zC, IC) {
      return !FC || IC || zC && !CC.disabledByDeveloper ? zC && (0, dC.c)(CC, !1) ? "owner" : null : "developer"
    }

    function lC(CC) {
      let {
        product: FC,
        seller: zC,
        write: IC
      } = CC;
      const {
        userContext: wC
      } = (0, pC.d)(), {
        busy: cC,
        asking: gC,
        act: yC,
        ask: kC
      } = IC;
      return null === zC ? null : (0, WC.jsx)(OC.d, {
        product: FC,
        disabled: cC || gC,
        asDeveloper: "developer" === zC,
        askStop: () => {
          kC((0, EC.j)(FC), (CC => {
            CC && yC((0, EC.B)(wC, FC, !1))
          }))
        },
        act: yC
      })
    }

    function eC(CC) {
      let {
        product: FC,
        count: zC,
        isOwn: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)();
      if (null === FC.live) return null;
      if ("product" === FC.kind) return (0, WC.jsx)(xC.h, {
        schematicId: FC.schematicId,
        sku: FC.sku,
        name: FC.live.name,
        count: zC,
        isOwn: IC
      });
      if (null === zC) return null;
      const cC = wC(1 === zC ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: zC
      });
      return 0 === zC ? (0, WC.jsx)("span", {
        className: "CreatorProductRowCount",
        children: cC
      }) : (0, WC.jsx)(RC, {
        product: FC,
        label: cC,
        isOwn: IC
      })
    }
    const sC = (0, cC.memo)((function(CC) {
      var FC;
      let {
        product: zC,
        count: IC,
        assets: cC,
        isDeveloper: yC,
        onEdit: kC,
        onProduct: vC,
        onDeleted: pC,
        inReviewQueue: nC = !1
      } = CC;
      const MC = (0, QC.m)(),
        NC = hC(vC, pC),
        iC = void 0 !== kC,
        tC = null !== (FC = zC.live) && void 0 !== FC ? FC : zC.draft;
      return (0, WC.jsxs)(GC.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: wC()("CreatorProductRow", {
          CreatorProductRowReviewing: yC && (0, gC.k)(zC)
        }),
        children: [(0, WC.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== tC && (0, WC.jsx)(bC.d, {
            name: tC.icon,
            assets: cC
          }), (0, WC.jsx)(TC, {
            listing: tC,
            sku: zC.sku
          }), (0, WC.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, WC.jsx)(eC, {
              product: zC,
              count: IC,
              isOwn: iC
            }), null !== tC && (0, WC.jsx)(UC.f, {
              kind: zC.kind,
              price: tC.price
            }), (0, WC.jsx)(ZC.b, {
              product: zC,
              inReviewQueue: nC
            }), (0, WC.jsx)(lC, {
              product: zC,
              seller: LC(zC, yC, iC, nC),
              write: NC
            })]
          }), void 0 !== kC && (0, WC.jsx)(qC, {
            product: zC,
            write: MC ? {
              ...NC,
              busy: !0
            } : NC,
            onEdit: MC ? () => {} : kC
          })]
        }), (0, WC.jsx)(ZC.e, {
          product: zC
        }), yC && (0, WC.jsx)(mC, {
          product: zC,
          assets: cC,
          write: NC
        })]
      })
    }))
  },
  10892: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      f: () => MC
    });
    var IC = zC(1598),
      wC = zC(1880),
      cC = zC(1992),
      gC = zC(1473),
      yC = zC(10896),
      kC = zC(10862),
      GC = zC(10559),
      vC = zC(1449);

    function pC(CC) {
      let {
        product: FC,
        disabled: zC,
        act: wC
      } = CC;
      const {
        t: kC
      } = (0, IC.D)(), {
        userContext: pC
      } = (0, gC.d)(), nC = (0, GC.m)();
      return (0, vC.jsx)(cC.h, {
        disabled: zC || nC,
        onClick: nC ? void 0 : () => {
          wC((0, yC.B)(pC, FC, !0))
        },
        children: kC("creatorMonetise:sellAgain")
      })
    }

    function nC(CC) {
      let {
        product: FC,
        disabled: zC,
        asDeveloper: wC,
        askStop: GC,
        act: nC
      } = CC;
      const {
        t: MC
      } = (0, IC.D)(), {
        userContext: NC
      } = (0, gC.d)();
      return (0, kC.o)(FC, wC) ? (0, vC.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === FC.status && (0, vC.jsx)(cC.W, {
          disabled: zC,
          padDestructive: !0,
          onClick: GC,
          children: MC("creatorMonetise:stop")
        }), (0, kC.c)(FC, wC) && (0, vC.jsx)(pC, {
          product: FC,
          disabled: zC,
          act: nC
        }), wC && (0, kC.q)(FC) && (0, vC.jsx)(cC.W, {
          disabled: zC,
          padDestructive: !0,
          onClick: () => {
            nC((0, yC.B)(NC, FC, !1))
          },
          children: MC("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function MC(CC) {
      let {
        product: FC,
        saving: zC,
        answer: IC,
        act: cC,
        onKeep: kC
      } = CC;
      const {
        userContext: GC
      } = (0, gC.d)(), {
        confirmText: pC,
        cancelText: nC,
        ...MC
      } = (0, yC.q)(FC, !1);
      return (0, vC.jsx)(wC.f, {
        close: kC,
        disablePressBackgroundToClose: zC,
        className: "CreatorProductEditorStop",
        ...MC,
        confirm: {
          text: pC,
          loading: zC,
          onClick: () => {
            cC((0, yC.B)(GC, FC, !1))
          }
        },
        cancel: {
          text: nC,
          disabled: zC,
          onClick: kC
        },
        footer: IC
      })
    }
  },
  10908: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => bC,
      h: () => OC
    });
    zC(10566);
    var IC = zC(81),
      wC = zC(2028),
      cC = zC(1598),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(10637),
      GC = zC(1918),
      vC = zC(2009),
      pC = zC(1880),
      nC = zC(5043),
      MC = zC(1644),
      NC = zC(1992),
      iC = zC(1473),
      tC = zC(10368),
      JC = zC(10865),
      fC = zC(10627),
      UC = zC(10911),
      SC = zC(10884),
      PC = zC(1449);
    const WC = (0, IC.memo)((function(CC) {
      let {
        sale: {
          title: FC,
          purchase: zC,
          priceSuperGems: IC,
          undone: wC
        },
        isOwn: gC
      } = CC;
      const {
        t: kC,
        selectedLanguage: GC
      } = (0, cC.D)(), vC = (0, SC.e)(kC, zC.buyerName, zC.byCreator, gC);
      return (0, PC.jsxs)(MC.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, PC.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, PC.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== FC && void 0 !== FC ? FC : vC
          }), (0, PC.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== FC && (0, PC.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, PC.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: vC
              })
            }), (0, PC.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, UC.e)(GC.code, zC.at)
            })]
          })]
        }), (0, PC.jsxs)("span", {
          className: yC()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== wC
          }),
          children: [(0, PC.jsx)(nC.h, {}), IC.toLocaleString(), null !== wC && (0, PC.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: kC(`creatorPayout:reason_${wC}`)
          })]
        })]
      })
    }));

    function VC(CC) {
      var FC;
      let {
        name: zC,
        isOwn: wC,
        getPage: gC,
        close: yC
      } = CC;
      const {
        t: nC
      } = (0, cC.D)(), {
        isUserContextUpdating: MC
      } = (0, iC.d)(), [JC, fC] = (0, IC.useState)(0), [UC, SC] = (0, tC.h)((async () => await gC(null)), [gC, JC], !MC, "Failed to load a creator's sales"), [VC, aC] = (0, IC.useState)(!1), [HC, RC] = (0, IC.useState)(!1), OC = "loaded" === UC.status ? UC.data : null, bC = null !== (FC = null === OC || void 0 === OC ? void 0 : OC.before) && void 0 !== FC ? FC : null;
      return (0, PC.jsx)(pC.f, {
        close: yC,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: zC
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, PC.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === UC.status && (0, PC.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, PC.jsx)(vC.b, {})
          }), "error" === UC.status && (0, PC.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [nC("creatorMonetise:salesOfFailed"), (0, PC.jsx)(NC.h, {
              onClick: () => {
                fC((CC => CC + 1))
              },
              children: nC("general:tryAgain")
            })]
          }), null !== OC && 0 === OC.sales.length && (0, PC.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: nC("creatorMonetise:salesOfNone")
          }), void 0 !== (null === OC || void 0 === OC ? void 0 : OC.totals) && OC.sales.length > 0 && (0, PC.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: nC(OC.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: OC.totals.sold,
              undone: OC.totals.undone
            })
          }), null !== OC && OC.sales.length > 0 && (0, PC.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: OC.sales.map((CC => (0, PC.jsx)(WC, {
              sale: CC,
              isOwn: wC
            }, CC.index)))
          }), null !== bC && (0, PC.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [HC && (0, PC.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: nC("creatorMonetise:salesOfFailed")
            }), (0, PC.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: VC,
              onClick: () => {
                var CC;
                CC = bC, aC(!0), RC(!1), gC(CC).then((FC => {
                  SC((zC => zC.before === CC ? {
                    ...zC,
                    sales: [...zC.sales, ...FC.sales],
                    before: FC.before
                  } : zC))
                })).catch((CC => {
                  console.error("Failed to load more of a creator's sales", CC), RC(!0)
                })).finally((() => {
                  aC(!1)
                }))
              },
              children: [nC("creatorPayout:showMore", {
                count: Math.min(bC, kC.E)
              }), (0, PC.jsx)(GC.d, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function aC(CC) {
      let {
        schematicId: FC,
        sku: zC,
        name: wC,
        isOwn: cC,
        close: gC
      } = CC;
      const {
        userContext: yC
      } = (0, iC.d)(), kC = (0, IC.useCallback)((CC => (0, fC.r)(yC, FC, zC, CC)), [yC, FC, zC]);
      return (0, PC.jsx)(VC, {
        name: wC,
        isOwn: cC,
        getPage: kC,
        close: gC
      })
    }

    function HC(CC) {
      let {
        schematicId: FC,
        name: zC,
        onSold: wC,
        close: cC
      } = CC;
      const {
        userContext: gC
      } = (0, iC.d)(), yC = (0, IC.useCallback)((async CC => {
        const zC = await (0, fC.e)(gC, FC, CC);
        return null === CC && (wC(zC.sold), (0, JC.e)(gC, FC, zC.sold)), {
          sales: zC.sales.map((CC => {
            var FC;
            return {
              ...CC,
              title: null !== (FC = CC.productName) && void 0 !== FC ? FC : CC.sku
            }
          })),
          before: zC.before,
          totals: {
            sold: zC.sold,
            undone: zC.undone
          }
        }
      }), [gC, FC, wC]);
      return (0, PC.jsx)(VC, {
        name: zC,
        isOwn: !1,
        getPage: yC,
        close: cC
      })
    }

    function RC(CC) {
      let {
        count: FC,
        analyticsId: zC,
        renderPopup: gC
      } = CC;
      const {
        t: yC
      } = (0, cC.D)(), [kC, GC] = (0, IC.useState)(!1);
      return (0, PC.jsxs)(PC.Fragment, {
        children: [null !== FC && (0, PC.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, wC.getAnalyticsClickAttributes)({
            id: zC
          }),
          onClick: () => {
            GC(!0)
          },
          children: yC("creatorMonetise:rowSales", {
            count: FC
          })
        }), kC && gC((() => {
          GC(!1)
        }))]
      })
    }

    function OC(CC) {
      let {
        schematicId: FC,
        sku: zC,
        name: IC,
        count: wC,
        isOwn: cC
      } = CC;
      return (0, PC.jsx)(RC, {
        count: wC,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: CC => (0, PC.jsx)(aC, {
          schematicId: FC,
          sku: zC,
          name: IC,
          isOwn: cC,
          close: CC
        })
      })
    }

    function bC(CC) {
      let {
        schematicId: FC,
        name: zC,
        count: wC
      } = CC;
      const [cC, gC] = (0, IC.useState)(wC);
      return (0, IC.useEffect)((() => {
        gC(wC)
      }), [wC]), (0, PC.jsx)(RC, {
        count: cC,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: CC => (0, PC.jsx)(HC, {
          schematicId: FC,
          name: zC,
          onSold: gC,
          close: CC
        })
      })
    }
  },
  10919: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      e: () => nC,
      h: () => MC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(10862),
      yC = zC(10875),
      kC = zC(10618),
      GC = zC(1449);

    function vC(CC) {
      let {
        product: FC,
        inReviewQueue: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)();
      return (0, GC.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, gC.f)(FC, zC).map((CC => (0, GC.jsx)("span", {
          className: wC()("CreatorProductBadge", `CreatorProductBadge_${CC}`),
          children: IC(`creatorMonetise:badge_${CC}`)
        }, CC)))
      })
    }

    function pC(CC) {
      return "approved" === CC.status ? null !== CC.draft ? null : (0, gC.m)(CC) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, gC.v)(CC) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === CC.status ? "creatorMonetise:statusLine_rejected" : "disabled" === CC.status ? "product" === CC.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === CC.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
    }

    function nC(CC) {
      let {
        product: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return null === FC.rejectionReason ? null : (0, GC.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === FC.rejectionReason ? zC("creatorMonetise:rejectedNoReason") : zC("creatorMonetise:rejectedBecause", {
          reason: FC.rejectionReason
        })
      })
    }

    function MC(CC) {
      let {
        product: FC,
        action: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)(), wC = pC(FC), MC = (0, gC.v)(FC);
      return (0, GC.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, GC.jsx)(vC, {
          product: FC,
          inReviewQueue: !1
        }), null !== wC && (0, GC.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [MC && (0, GC.jsx)(kC.d, {
            translationKey: wC
          }), !MC && IC(wC)]
        }), null !== FC.draft && null !== FC.live && (0, GC.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [IC("creatorMonetise:sellingNow", {
            name: FC.live.name
          }), (0, GC.jsx)(yC.f, {
            kind: FC.kind,
            price: FC.live.price
          })]
        }), (0, GC.jsx)(nC, {
          product: FC
        }), zC]
      })
    }
  },
  10618: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    zC(10566);
    var IC = zC(1598),
      wC = zC(2362),
      cC = zC(10559),
      gC = zC(1449);
    const yC = "help@bloxd.io";

    function kC(CC) {
      let {
        translationKey: FC
      } = CC;
      const {
        t: zC
      } = (0, IC.D)(), kC = (0, cC.m)(), [GC, vC] = (0, wC.d)(zC, FC, "email");
      return (0, gC.jsxs)(gC.Fragment, {
        children: [GC, kC && (0, gC.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: yC
        }), !kC && (0, gC.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${yC}`,
          children: yC
        }), vC]
      })
    }
  },
  10865: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => nC,
      h: () => NC
    });
    var IC = zC(81),
      wC = zC(10637),
      cC = zC(1473),
      gC = zC(10627);
    const yC = 3e4,
      kC = 3e5;

    function GC(CC) {
      const FC = [];
      for (let zC = 0; zC < CC.length; zC += wC.g) FC.push(CC.slice(zC, zC + wC.g));
      return FC
    }
    const vC = new WeakMap;

    function pC(CC, FC) {
      var zC;
      const IC = Date.now(),
        wC = null !== (zC = vC.get(CC)) && void 0 !== zC ? zC : new Map;
      vC.set(CC, wC);
      const cC = async FC => {
        const zC = new Map;
        try {
          for (const IC of await (0, gC.k)(CC, FC)) zC.set(IC.schematicId, IC)
        } catch (IC) {
          console.error("Failed to load games' sales counts", IC)
        }
        for (const CC of FC) zC.has(CC) || wC.delete(CC);
        return zC
      }, yC = FC.filter((CC => {
        var FC, zC;
        return IC - (null !== (FC = null === (zC = wC.get(CC)) || void 0 === zC ? void 0 : zC.readAt) && void 0 !== FC ? FC : -1 / 0) >= kC
      }));
      for (const gC of GC(yC)) {
        const CC = cC(gC);
        for (const FC of gC) wC.set(FC, {
          readAt: IC,
          answer: CC
        })
      }
      return [...new Set(FC.map((CC => wC.get(CC).answer)))]
    }
    async function nC(CC, FC, zC) {
      var IC, wC;
      const cC = vC.get(CC),
        gC = await (null === cC || void 0 === cC || null === (IC = cC.get(FC)) || void 0 === IC ? void 0 : IC.answer);
      (null === gC || void 0 === gC || null === (wC = gC.get(FC)) || void 0 === wC ? void 0 : wC.sold) !== zC && (null === cC || void 0 === cC || cC.delete(FC))
    }
    async function MC(CC, FC) {
      const zC = await Promise.all(GC(FC).map((FC => (0, gC.i)(CC, FC))));
      return new Map(zC.flat().map((CC => {
        let {
          schematicId: FC,
          players: zC
        } = CC;
        return [FC, zC]
      })))
    }

    function NC(CC) {
      const {
        userContext: FC
      } = (0, cC.d)(), [zC, wC] = (0, IC.useState)(new Map), [gC, kC] = (0, IC.useState)(new Map), GC = CC.map((CC => {
        let {
          schematicId: FC
        } = CC;
        return FC
      })).join(",");
      return (0, IC.useEffect)((() => {
        if ("" === GC) return;
        const CC = GC.split(",");
        let zC = !1;
        for (const gC of pC(FC, CC)) gC.then((CC => {
          zC || wC((FC => new Map([...FC, ...CC])))
        }));
        const IC = () => {
          MC(FC, CC).then((CC => {
            zC || kC(CC)
          })).catch((CC => {
            console.error("Failed to load games' live players", CC)
          }))
        };
        IC();
        const cC = setInterval(IC, yC);
        return () => {
          zC = !0, clearInterval(cC)
        }
      }), [FC, GC]), CC => {
        var FC, IC;
        return {
          counts: null !== (FC = zC.get(CC)) && void 0 !== FC ? FC : null,
          players: null !== (IC = gC.get(CC)) && void 0 !== IC ? IC : null
        }
      }
    }
  },
  10896: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => yC,
      d: () => iC,
      e: () => nC,
      g: () => vC,
      j: () => NC,
      n: () => kC,
      q: () => MC,
      u: () => GC,
      x: () => pC
    });
    var IC = zC(1874),
      wC = zC(10642),
      cC = zC(10627);
    async function gC(CC, FC, zC) {
      try {
        const CC = await zC();
        return "saved" === CC.outcome ? {
          product: CC.product,
          problemKey: null
        } : "deleted" === CC.outcome || "conflict" === CC.outcome && null === CC.product ? {
          deleted: FC
        } : {
          product: "conflict" === CC.outcome ? CC.product : null,
          problemKey: (0, wC.p)(CC, !1).key
        }
      } catch (IC) {
        return console.error(`Failed to ${CC} a creator product`, IC), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function yC(CC, FC, zC) {
      return await gC("turn on or off", FC, (() => (0, cC.w)(CC, {
        schematicId: FC.schematicId,
        sku: FC.sku,
        enabled: zC,
        expectedVersion: FC.version
      })))
    }
    async function kC(CC, FC) {
      return await gC("delete", FC, (() => (0, cC.b)(CC, {
        schematicId: FC.schematicId,
        sku: FC.sku,
        expectedVersion: FC.version,
        submittedAt: FC.submittedAt,
        reviewedAt: FC.reviewedAt
      })))
    }
    async function GC(CC, FC, zC) {
      return await gC("resubmit", FC, (() => (0, cC.x)(CC, {
        schematicId: FC.schematicId,
        sku: FC.sku,
        kind: FC.kind,
        listing: zC,
        expectedVersion: FC.version
      })))
    }
    async function vC(CC) {
      var FC, zC;
      return !0 === await IC.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (FC = null === (zC = CC.draft) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : CC.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function pC(CC, FC, zC, IC) {
      return await gC(zC, FC, (() => (0, cC.u)(CC, {
        schematicId: FC.schematicId,
        sku: FC.sku,
        decision: zC,
        reason: IC,
        expectedVersion: FC.version,
        submittedAt: FC.submittedAt
      })))
    }
    async function nC(CC) {
      var FC, zC;
      const wC = await IC.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (FC = null === (zC = CC.draft) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : CC.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof wC && "submit" === (null === wC || void 0 === wC ? void 0 : wC.type) ? wC.value.trim() : null
    }

    function MC(CC, FC) {
      var zC, IC;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${FC?"stopLineDev":"stopLine"}_${CC.kind}`,
        textOpts: {
          title: {
            name: null !== (zC = null === (IC = CC.live) || void 0 === IC ? void 0 : IC.name) && void 0 !== zC ? zC : CC.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function NC(CC) {
      return !0 === await IC.NotificationProvider.showPromptPopup(MC(CC, !0)).getResult()
    }

    function iC(CC) {
      IC.NotificationProvider.showAlertPopup({
        title: CC
      })
    }
  },
  10642: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC,
      c: () => yC,
      e: () => tC,
      g: () => iC,
      k: () => GC,
      o: () => MC,
      p: () => SC,
      r: () => fC,
      s: () => JC,
      w: () => vC
    });
    var IC = zC(10637),
      wC = zC(10655),
      cC = zC(10648),
      gC = zC(10862);
    const yC = {
        nameMax: IC.w,
        descriptionMax: IC.o,
        productMin: IC.x.product.min.toLocaleString(),
        productMax: IC.x.product.max.toLocaleString(),
        membershipMin: IC.x.membership.min,
        membershipMax: IC.x.membership.max,
        skusMax: IC.u,
        pendingMax: IC.p
      },
      kC = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function GC(CC, FC) {
      var zC;
      return null !== (zC = (0, cC.n)(FC)) && void 0 !== zC ? zC : kC[CC]
    }

    function vC(CC) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: kC[CC],
        price: String(IC.x[CC].min)
      }
    }

    function pC(CC) {
      var FC;
      return null !== (FC = CC.draft) && void 0 !== FC ? FC : CC.live
    }

    function nC(CC) {
      const FC = pC(CC);
      return null === FC ? {
        ...vC(CC.kind),
        sku: CC.sku
      } : {
        sku: CC.sku,
        name: FC.name,
        description: FC.description,
        icon: FC.icon,
        price: String(FC.price)
      }
    }

    function MC(CC) {
      return CC.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, IC.A).replace(/_+$/, "")
    }

    function NC(CC) {
      const FC = CC.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(FC) ? Number(FC.replace(/[,.']/g, "")) : NaN
    }

    function iC(CC) {
      return {
        name: CC.name.trim(),
        description: CC.description.trim(),
        icon: CC.icon,
        price: NC(CC.price)
      }
    }

    function tC(CC, FC, zC) {
      const cC = {};
      null !== zC && ((0, IC.I)(FC.sku) ? zC.some((CC => CC.sku === FC.sku)) && (cC.sku = "creatorMonetise:skuTaken") : cC.sku = "" === FC.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const gC = FC.name.trim();
      "" === gC ? cC.name = "creatorMonetise:nameMissing" : gC.length > IC.w && (cC.name = "creatorMonetise:nameTooLong"), FC.description.trim().length > IC.o && (cC.description = "creatorMonetise:descriptionTooLong");
      const {
        min: yC,
        max: kC
      } = IC.x[CC], GC = NC(FC.price);
      return GC >= yC && GC <= kC || (cC.price = `creatorMonetise:priceRange_${CC}`), (0, wC.k)(FC.icon) || (cC.icon = "creatorMonetise:iconMissing"), cC
    }

    function JC(CC, FC) {
      const zC = pC(CC);
      return null !== zC && 0 === (0, gC.e)(zC, FC).length
    }

    function fC(CC, FC) {
      return null !== CC && JC(CC, iC(FC))
    }

    function UC(CC) {
      switch (CC.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${CC.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", CC), "creatorMonetise:saveFailed"
    }

    function SC(CC, FC) {
      if ("invalid" === CC.outcome) switch (CC.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: CC.problem, key: `creatorMonetise:invalid_${CC.problem}`
          };
        case "membershipPrice":
          return {
            field: "price", key: "creatorMonetise:membershipPriceLocked"
          };
        case "kindChange":
          return {
            field: null, key: "creatorMonetise:saveConflict"
          }
      }
      return "conflict" === CC.outcome && FC ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: UC(CC)
      }
    }
  },
  10631: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => wC
    });
    var IC = zC(10637);

    function wC(CC, FC) {
      return CC.some((CC => CC.sku === FC.sku)) ? CC.map((CC => CC.sku === FC.sku ? FC : CC)) : [...CC, FC]
    }

    function cC(CC) {
      return CC.reduce(((CC, FC) => CC + FC.products.filter(IC.k).length), 0)
    }
  },
  10648: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      g: () => iC,
      j: () => yC,
      l: () => kC,
      n: () => JC
    });
    var IC = zC(10655),
      wC = zC(10663),
      cC = zC(10452);
    const gC = 120;

    function yC(CC) {
      return CC.replace(/-/g, " ")
    }

    function kC(CC) {
      return yC(CC.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function GC(CC, FC) {
      const zC = [
        [],
        [],
        []
      ];
      for (const IC of CC) {
        const CC = yC(IC.toLowerCase()),
          wC = CC.indexOf(FC); - 1 !== wC && zC[CC === FC ? 0 : 0 === wC || " " === CC[wC - 1] ? 1 : 2].push(IC)
      }
      return zC
    }

    function vC(CC, FC) {
      if ("" === FC) {
        const FC = "items" === CC ? (0, IC.b)() : wC.e;
        return {
          shown: "items" === CC ? FC.slice(0, gC) : FC,
          total: FC.length
        }
      }
      const zC = GC((0, IC.b)(), FC),
        cC = GC(wC.e, FC),
        yC = [];
      let kC = gC;
      for (let IC = 0; IC < zC.length; IC++) {
        const CC = zC[IC].slice(0, kC);
        kC -= CC.length, yC.push(...cC[IC], ...CC)
      }
      return {
        shown: yC,
        total: zC.flat().length + cC.flat().length
      }
    }

    function pC(CC) {
      return kC(CC).split(" ").map((CC => CC.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const nC = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function MC(CC) {
      const FC = new Map;
      for (const zC of CC) {
        const CC = pC(zC).join(" ");
        FC.has(CC) || FC.set(CC, zC)
      }
      return FC
    }
    let NC = null;

    function iC() {
      return NC ??= {
        items: MC((0, IC.b)()),
        symbols: MC(wC.e.filter((CC => nC.has(CC))))
      }, NC
    }

    function tC(CC, FC) {
      for (let zC = CC.length; zC > 0; zC--)
        for (let IC = CC.length - zC; IC >= 0; IC--) {
          const wC = CC.slice(IC, IC + zC),
            gC = wC[zC - 1];
          for (const CC of new Set([(0, cC.l)(gC), gC])) {
            const zC = FC.get([...wC.slice(0, -1), CC].join(" "));
            if (void 0 !== zC) return zC
          }
        }
    }

    function JC(CC) {
      var FC, zC;
      const {
        items: IC,
        symbols: wC
      } = iC(), cC = pC(CC);
      return null !== (FC = null !== (zC = tC(cC, IC)) && void 0 !== zC ? zC : tC(cC, wC)) && void 0 !== FC ? FC : null
    }
  },
  10862: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      e: () => iC,
      f: () => wC,
      j: () => pC,
      m: () => cC,
      o: () => vC,
      q: () => yC,
      u: () => gC,
      v: () => kC,
      z: () => MC
    });
    var IC = zC(10637);

    function wC(CC, FC) {
      const zC = [];
      return "disabled" === CC.status ? zC.push(CC.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === CC.status || "pendingReview" === CC.status && !FC) && zC.push(CC.status), null === CC.draft || null === CC.live || FC ? cC(CC) && zC.push("changeRejected") : zC.push("changePending"), zC
    }

    function cC(CC) {
      return ("approved" === CC.status || "disabled" === CC.status) && null !== CC.rejectionReason
    }

    function gC(CC) {
      return null !== CC.rejectionReason
    }

    function yC(CC) {
      return "disabled" === CC.status && !CC.disabledByDeveloper
    }

    function kC(CC) {
      return "disabled" === CC.status && CC.disabledByDeveloper
    }

    function GC(CC, FC) {
      return FC ? kC(CC) : yC(CC)
    }

    function vC(CC, FC) {
      return "approved" === CC.status || GC(CC, FC) || FC && yC(CC)
    }

    function pC(CC) {
      return (0, IC.k)(CC) || vC(CC, !0)
    }
    const nC = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function MC(CC) {
      return [...CC].sort(((CC, FC) => {
        const zC = gC(CC) ? 0 : 1,
          wC = gC(FC) ? 0 : 1,
          cC = (0, IC.k)(CC) ? 0 : 1,
          yC = (0, IC.k)(FC) ? 0 : 1;
        return zC - wC || nC[CC.status] - nC[FC.status] || cC - yC || (CC.sku < FC.sku ? -1 : CC.sku > FC.sku ? 1 : 0)
      }))
    }
    const NC = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function iC(CC, FC) {
      return NC.filter((zC => CC[zC] !== FC[zC]))
    }
  },
  10627: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => HC,
      G: () => WC,
      J: () => NC,
      b: () => vC,
      d: () => VC,
      e: () => fC,
      i: () => SC,
      k: () => UC,
      l: () => iC,
      p: () => nC,
      q: () => MC,
      r: () => tC,
      u: () => pC,
      w: () => GC,
      x: () => kC,
      z: () => aC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(1473),
      gC = zC(10368),
      yC = zC(10631);
    async function kC(CC, FC) {
      return await wC.d.makeSocialApiRequest("/social/creator-products/upsert", CC, FC)
    }
    async function GC(CC, FC) {
      return await wC.d.makeSocialApiRequest("/social/creator-products/set-enabled", CC, FC)
    }
    async function vC(CC, FC) {
      return await wC.d.makeSocialApiRequest("/social/creator-products/delete", CC, FC)
    }
    async function pC(CC, FC) {
      return await wC.d.makeSocialApiRequest("/social/creator-products/review", CC, FC)
    }
    async function nC(CC, FC) {
      const zC = await wC.d.makeSocialApiRequest("/social/creator-products/review-queue", CC, {
        cursor: FC
      }, {
        retries: 2
      });
      if ("ok" !== zC.outcome) throw new Error(`Creator product review queue answered ${zC.outcome}`);
      return {
        items: zC.items,
        cursor: zC.cursor
      }
    }
    async function MC(CC, FC, zC) {
      const IC = await wC.d.makeSocialApiRequest("/social/creator-products/on-sale", CC, void 0 === zC ? {
        cursor: FC
      } : {
        cursor: FC,
        schematicId: zC
      }, {
        retries: 2
      });
      if ("ok" !== IC.outcome) throw new Error(`Creator products on sale answered ${IC.outcome}`);
      return {
        items: IC.items,
        gamesWithMore: IC.gamesWithMore,
        cursor: IC.cursor
      }
    }

    function NC(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, cC.d)();
      return (0, gC.d)((async () => {
        const zC = await wC.d.makeSocialApiRequest("/social/creator-sales/summary", FC, {
          schematicId: CC
        }, {
          retries: 2
        });
        if ("ok" !== zC.outcome) throw new Error(`Creator sales summary answered ${zC.outcome}`);
        return zC.summary
      }), [FC, CC], !zC, "Failed to load creator sales")
    }
    async function iC(CC, FC, zC) {
      const IC = await wC.d.makeSocialApiRequest("/social/creator-sales/members", CC, {
        schematicId: FC,
        sku: zC
      }, {
        retries: 2
      });
      if ("ok" !== IC.outcome) throw new Error(`Creator membership members answered ${IC.outcome}`);
      return IC.members
    }
    async function tC(CC, FC, zC, IC) {
      const cC = await wC.d.makeSocialApiRequest("/social/creator-sales/of-sku", CC, {
        schematicId: FC,
        sku: zC,
        before: IC
      }, {
        retries: 2
      });
      if ("ok" !== cC.outcome) throw new Error(`Creator sku sales answered ${cC.outcome}`);
      return cC.page
    }
    async function JC(CC, FC, zC, IC) {
      const cC = await wC.d.makeSocialApiRequest(FC, CC, zC, {
        retries: IC
      });
      if ("ok" !== cC.outcome) throw new Error(`${FC} answered ${cC.outcome}`);
      return cC
    }
    async function fC(CC, FC, zC) {
      return (await JC(CC, "/social/creator-sales/of-game", {
        schematicId: FC,
        before: zC
      }, 2)).page
    }
    async function UC(CC, FC) {
      return (await JC(CC, "/social/creator-sales/counts", {
        schematicIds: FC
      }, 2)).games
    }
    async function SC(CC, FC) {
      return (await JC(CC, "/social/creator-products/live-players", {
        schematicIds: FC
      }, 0)).games
    }
    async function PC(CC, FC) {
      const zC = await wC.d.makeSocialApiRequest("/social/creator-products/games", CC, void 0 === FC ? {} : {
        ownerDbId: FC
      }, {
        retries: 2
      });
      if ("ok" !== zC.outcome) throw new Error(`Creator product games answered ${zC.outcome}`);
      return zC.games
    }

    function WC(CC, FC) {
      const {
        userContext: zC,
        isUserContextUpdating: IC
      } = (0, cC.d)();
      return (0, gC.d)((async () => {
        const FC = await wC.d.makeSocialApiRequest("/social/creator-payout/progress", zC, void 0 === CC ? {} : {
          ownerDbId: CC
        }, {
          retries: 2
        });
        if ("ok" !== FC.outcome) throw new Error(`Creator payout progress answered ${FC.outcome}`);
        return FC.progress
      }), [zC, CC], FC && !IC, "Failed to load creator payout progress")
    }
    async function VC(CC, FC) {
      const zC = await wC.d.makeSocialApiRequest("/social/creator-products/list", CC, {
        schematicId: FC
      }, {
        retries: 2
      });
      if ("ok" !== zC.outcome) throw new Error(`Creator products answered ${zC.outcome}`);
      return {
        schematicId: FC,
        ownerDbId: zC.ownerDbId,
        products: zC.products
      }
    }

    function aC(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, cC.d)(), [wC, kC] = (0, gC.h)((async () => await VC(FC, CC)), [FC, CC], !zC, "Failed to load creator products", {
        keepOnReload: FC => FC.schematicId === CC
      });
      return {
        state: wC,
        onProduct: (0, IC.useCallback)((CC => {
          kC((FC => ({
            ...FC,
            products: (0, yC.d)(FC.products, CC)
          })))
        }), [kC]),
        onDeleted: (0, IC.useCallback)((CC => {
          kC((FC => {
            const zC = FC.products.filter((FC => FC.sku !== CC.sku));
            return {
              ...FC,
              products: zC
            }
          }))
        }), [kC])
      }
    }

    function HC(CC, FC) {
      const {
        userContext: zC,
        isUserContextUpdating: wC
      } = (0, cC.d)(), [kC, GC] = (0, gC.h)((async () => await PC(zC, CC)), [zC, CC], FC && !wC, "Failed to load creator products");
      return {
        state: kC,
        onProduct: (0, IC.useCallback)((CC => {
          GC((FC => FC.map((FC => FC.schematicId !== CC.schematicId ? FC : {
            ...FC,
            products: (0, yC.d)(FC.products, CC)
          }))))
        }), [GC])
      }
    }
  },
  10911: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    var IC = zC(1598);

    function wC(CC, FC) {
      const zC = new Date(FC).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, IC.i)(CC, "creatorPayout:salesTitle", FC, {
        day: "numeric",
        month: "short",
        year: zC,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10884: (CC, FC, zC) => {
    function IC(CC, FC, zC, IC) {
      return zC && IC ? CC("creatorPayout:buyerYou") : null !== FC && void 0 !== FC ? FC : CC("creatorPayout:buyerDeleted")
    }
    zC.d(FC, {
      e: () => IC
    })
  },
  8731: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(81);
    let wC = null;

    function cC() {
      const [CC, FC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return wC ??= Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(39), zC.e(180)]).then((() => zC(43774))), wC.then((zC => {
          CC || FC(zC)
        }), (CC => {
          console.error("Could not load the default textures", CC), wC = null
        })), () => {
          CC = !0
        }
      }), []), CC
    }
  },
  10672: (CC, FC, zC) => {
    function IC(CC) {
      let FC = cC[CC];
      const zC = CC.split(" ");
      if (zC.splice(zC.length - 2, 2), zC.length > 0) {
        const CC = zC.join(" "),
          IC = wC[CC];
        IC && (FC = IC)
      }
      return FC
    }
    zC.d(FC, {
      b: () => cC,
      e: () => IC
    });
    const wC = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      cC = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10655: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      e: () => JC,
      h: () => NC,
      j: () => pC,
      k: () => nC
    });
    var IC = zC(10663),
      wC = zC(10675),
      cC = zC(10672),
      gC = zC(156);
    const yC = new Set(["Air", "Unloaded", "temp"]),
      kC = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      GC = new Set(IC.e);

    function vC(CC) {
      var FC;
      return !yC.has(CC) && !kC.test(CC) && (null === (FC = (0, gC.b)(wC.g, CC)) || void 0 === FC ? void 0 : FC.name) === CC
    }

    function pC(CC) {
      return GC.has(CC)
    }

    function nC(CC) {
      return vC(CC) || pC(CC)
    }
    const MC = ["SuperGem", "MemberCore"];

    function NC(CC) {
      return MC.includes(CC)
    }
    let iC = null;

    function tC() {
      return null === iC && (wC.f.finish(), iC = Object.keys(wC.g).filter(vC).sort(((CC, FC) => Number(void 0 === wC.g[CC].type) - Number(void 0 === wC.g[FC].type)))), iC
    }

    function JC(CC) {
      var FC, zC;
      return ("GrayscaleArmour" === (null === (FC = (0, gC.b)(wC.g, CC)) || void 0 === FC ? void 0 : FC.type) || Object.hasOwn(cC.b, CC)) && null !== (zC = (0, cC.e)(CC)) && void 0 !== zC ? zC : null
    }
  },
  10637: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => IC,
      E: () => NC,
      I: () => cC,
      c: () => MC,
      g: () => iC,
      k: () => nC,
      o: () => yC,
      p: () => pC,
      q: () => GC,
      u: () => vC,
      w: () => gC,
      x: () => kC
    });
    const IC = 32,
      wC = new RegExp(`^[a-z0-9_]{1,${IC}}$`);

    function cC(CC) {
      return "string" === typeof CC && wC.test(CC)
    }
    const gC = 40,
      yC = 200,
      kC = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      GC = {
        product: 30,
        membership: 5
      },
      vC = 100,
      pC = 20;

    function nC(CC) {
      return void 0 !== CC.draft && null !== CC.draft && "rejected" !== CC.status
    }

    function MC(CC) {
      return void 0 === CC.live || null === CC.live
    }
    const NC = 50,
      iC = 50
  },
  10663: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC,
      e: () => wC
    });
    const IC = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      wC = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10830: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    var IC = zC(10723);
    const wC = "Air",
      cC = new IC.f(wC, 0, "", (0, IC.s)(""))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);