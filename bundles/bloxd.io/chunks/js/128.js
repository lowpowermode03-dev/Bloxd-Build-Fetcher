export const id = 128;
export const ids = [128];
export const modules = {
  10395: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm
    });
    var dm = Um(50),
      xm = Um(1471),
      Am = Um(1957),
      Dm = Um(1820),
      Bm = Um(1946),
      Pm = Um(8749),
      Lm = Um(1376),
      Fm = Um(7965),
      hm = Um(1361);

    function bm(mm) {
      let {
        close: Hm,
        mode: Um
      } = mm;
      const {
        t: bm,
        selectedLanguage: am
      } = (0, xm.I)(), {
        userContext: km
      } = (0, Lm.e)(), [Rm, lm] = (0, dm.useState)(null), [Im, Nm] = (0, dm.useState)(0), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), [Qm, qm] = (0, dm.useState)(null), cm = "ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) ? Rm.agreement.version : null, Xm = null !== cm && cm === sm, tm = "read" !== Um.kind || null !== cm && cm !== Um.accepted.version ? null : Um.accepted, jm = (0, dm.useCallback)((() => {
        pm(cm)
      }), [cm]), Zm = () => {
        Nm((mm => mm + 1))
      }, Cm = "refused" === (null === Qm || void 0 === Qm ? void 0 : Qm.kind) ? "ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (Rm.agreement.version === Qm.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Qm && "creatorMonetise:acceptFailed";
      (0, dm.useEffect)((() => {
        let mm = !0;
        return lm(null), Fm.f.load(km).then((Hm => {
          mm && lm(Hm)
        })).catch((() => {
          mm && lm({
            outcome: "failed"
          })
        })), () => {
          mm = !1
        }
      }), [km, Im]);
      return (0, hm.jsxs)(Dm.k, {
        close: Hm,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: tm ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: tm ? {
          subtitle: {
            date: (0, xm.h)(am.code, "creatorMonetise:agreementAcceptedOn", tm.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== tm,
        confirm: tm ? void 0 : {
          text: Xm ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Xm || Mm,
          loading: Mm,
          onClick: () => {
            "ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (Km(!0), qm(null), (0, Fm.e)(km, Rm.agreement.version).then((mm => {
              if ("accepted" === mm.outcome) {
                var dm;
                if ("accept" === Um.kind) null === (dm = Um.onAccepted) || void 0 === dm || dm.call(Um);
                Hm()
              } else "refused" === mm.outcome ? (qm({
                kind: "refused",
                version: Rm.agreement.version
              }), Km(!1), Zm()) : (qm({
                kind: "failed"
              }), Km(!1));
              "failed" !== mm.outcome && Fm.j.answered(km, mm.status)
            })).catch((mm => {
              console.error("Failed to accept the creator agreement", mm), qm({
                kind: "failed"
              }), Km(!1)
            })))
          }
        },
        cancel: tm ? void 0 : {
          text: "general:cancel",
          onClick: Hm
        },
        footer: Cm && (0, hm.jsx)("div", {
          className: "CreatorAgreementError",
          children: bm(Cm)
        }),
        children: ["ok" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (0, hm.jsx)(Pm.b, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: jm,
          children: Rm.agreement.sections.map((mm => {
            let {
              title: Hm,
              paragraphs: Um
            } = mm;
            return (0, hm.jsxs)("section", {
              children: [(0, hm.jsx)("h3", {
                children: Hm
              }), Um.map(((mm, Hm) => (0, hm.jsx)("p", {
                children: mm
              }, Hm)))]
            }, Hm)
          }))
        }), "ok" !== (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (0, hm.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Rm && (0, hm.jsx)(Am.e, {}), "refused" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && bm("creatorMonetise:acceptRefused"), "failed" === (null === Rm || void 0 === Rm ? void 0 : Rm.outcome) && (0, hm.jsxs)(hm.Fragment, {
            children: [bm("creatorMonetise:agreementFailed"), (0, hm.jsx)(Bm.d, {
              padDefaultFocus: !0,
              onClick: Zm,
              children: bm("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10400: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm
    });
    Um(10367);
    var dm = Um(1471),
      xm = Um(10404),
      Am = Um(1361);

    function Dm(mm, Hm, Um) {
      return "deletionPending" === Um.reason ? mm("creatorMonetise:heldDeletionPending") : null === Um.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
        date: (0, dm.h)(Hm, "creatorMonetise:heldBannedUntil", Um.until, {
          dateStyle: "medium"
        })
      })
    }

    function Bm(mm) {
      let {
        status: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: Bm
      } = (0, dm.I)();
      return null === Hm.revokedAt && null !== Hm.hold ? (0, Am.jsx)("div", {
        className: "StudioPageMessage",
        children: Dm(Um, Bm.code, Hm.hold)
      }) : (null === Hm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", Hm.dbId), (0, Am.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, Am.jsx)(xm.e, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10664: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(50),
      xm = Um(10445),
      Am = Um(1844),
      Dm = Um(2919),
      Bm = Um(1361);
    const Pm = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        name: Um,
        assets: Pm
      } = mm;
      const Lm = (0, xm.m)(Um),
        Fm = Lm ? null : null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.getItemIconUrl(Um)) && void 0 !== Hm ? Hm : null,
        hm = (0, xm.h)(Um),
        [bm, am] = (0, dm.useState)(null),
        km = null !== Fm && Fm !== bm ? Fm : null,
        Rm = () => {
          console.warn(`Creator product icon: could not load ${Um}'s texture`), am(km)
        };
      return (0, Bm.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Lm && (0, Bm.jsx)(Am.d, {
          name: Um
        }), null !== km && null !== hm && (0, Bm.jsx)(Dm.e, {
          url: km,
          colour: `rgb(${hm.join(", ")})`,
          alt: "",
          onError: Rm
        }), null !== km && null === hm && (0, Bm.jsx)("img", {
          src: km,
          alt: "",
          loading: "lazy",
          onError: Rm
        })]
      })
    }))
  },
  10639: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      d: () => Dm
    });
    var dm = Um(4911),
      xm = Um(1361);

    function Am(mm) {
      let {
        kind: Hm
      } = mm;
      return "product" === Hm ? (0, xm.jsx)(dm.g, {}) : (0, xm.jsx)(dm.c, {})
    }

    function Dm(mm) {
      let {
        kind: Hm,
        price: Um
      } = mm;
      return (0, xm.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, xm.jsx)(Am, {
          kind: Hm
        }), Um.toLocaleString()]
      })
    }
  },
  10630: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Wm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(10429),
      Bm = Um(1471),
      Pm = Um(1844),
      Lm = Um(1544),
      Fm = Um(1946),
      hm = Um(1376),
      bm = Um(151),
      am = Um(1972),
      km = Um(1957),
      Rm = Um(1820),
      lm = Um(3971),
      Im = Um(8749),
      Nm = Um(10218),
      sm = Um(10639),
      pm = Um(10412),
      Mm = Um(10646),
      Km = Um(1361);

    function Qm(mm, Hm) {
      const Um = Math.floor((Date.now() - Hm) / bm.g);
      return Um < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Um ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Um
      })
    }
    const qm = (0, Am.memo)((function(mm) {
      let {
        member: Hm,
        isOwn: Um
      } = mm;
      const {
        t: dm
      } = (0, Bm.I)(), {
        memberSince: xm,
        cores: Am,
        renews: Dm
      } = Hm;
      return (0, Km.jsxs)(Lm.d, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, Km.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, Km.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Mm.d)(dm, Hm.name, Hm.isCreator, Um)
          }), (0, Km.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, Km.jsx)("span", {
              children: Qm(dm, xm)
            }), (0, Km.jsx)(sm.d, {
              kind: "membership",
              price: Am
            })]
          })]
        }), null !== Dm && (0, Km.jsx)("span", {
          className: Dm ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: dm(Dm ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function cm(mm) {
      let {
        close: Hm,
        membershipName: Um,
        isOwn: dm,
        firstLoad: xm,
        load: Dm
      } = mm;
      const {
        t: Pm
      } = (0, Bm.I)(), [Lm, hm] = (0, Am.useState)(0), bm = (0, Nm.g)((() => 0 === Lm ? xm : Dm()), [Lm], !0, "Failed to load a membership's members"), am = "loaded" === bm.status && bm.data.length > 0 ? bm.data : null;
      return (0, Km.jsxs)(Rm.k, {
        close: Hm,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Um
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== am && (0, Km.jsx)(Im.b, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, Km.jsx)(lm.e, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [am],
            children: am.map(((mm, Hm) => (0, Km.jsx)(qm, {
              member: mm,
              isOwn: dm
            }, Hm)))
          })
        }), null === am && (0, Km.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === bm.status && (0, Km.jsx)(km.e, {}), "loaded" === bm.status && Pm("creatorMonetise:membersNone"), "error" === bm.status && (0, Km.jsxs)(Km.Fragment, {
            children: [Pm("creatorMonetise:membersFailed"), (0, Km.jsx)(Fm.d, {
              padDefaultFocus: !0,
              onClick: () => {
                hm((mm => mm + 1))
              },
              children: Pm("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function Xm(mm) {
      var Hm, Um;
      let {
        product: dm,
        label: xm,
        isOwn: Dm
      } = mm;
      const {
        userContext: Bm
      } = (0, hm.e)(), [Pm, Lm] = (0, Am.useState)(null), {
        schematicId: Fm,
        sku: bm
      } = dm, km = (0, Am.useCallback)((() => (0, pm.r)(Bm, Fm, bm)), [Bm, Fm, bm]), Rm = (0, Am.useCallback)((() => {
        Lm(null)
      }), []);
      return (0, Km.jsxs)(Km.Fragment, {
        children: [(0, Km.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, am.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: bm
          }),
          onClick: () => {
            const mm = km();
            mm.catch((() => {})), Lm(mm)
          },
          children: xm
        }), null !== Pm && (0, Km.jsx)(cm, {
          close: Rm,
          membershipName: null !== (Hm = null === (Um = dm.live) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : bm,
          isOwn: Dm,
          firstLoad: Pm,
          load: km
        })]
      })
    }
    var tm = Um(10654),
      jm = Um(10664),
      Zm = Um(10672),
      Cm = Um(10682),
      nm = Um(10658),
      om = Um(10360);

    function zm(mm) {
      let {
        product: Hm,
        write: Um
      } = mm;
      const {
        t: dm
      } = (0, Bm.I)(), {
        userContext: xm
      } = (0, hm.e)(), {
        busy: Am,
        asking: Dm,
        act: Lm,
        ask: bm
      } = Um;
      return (0, Km.jsxs)(Fm.Q, {
        disabled: Am || Dm,
        padDestructive: !0,
        onClick: () => {
          bm((0, nm.k)(Hm), (mm => {
            mm && Lm((0, nm.p)(xm, Hm))
          }))
        },
        children: [(0, Km.jsx)(Pm.d, {
          name: "trash-can"
        }), dm("general:delete")]
      })
    }

    function Jm(mm) {
      let {
        product: Hm,
        draft: Um,
        write: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)(), {
        userContext: Am
      } = (0, hm.e)(), {
        busy: Dm,
        asking: Lm,
        act: bm
      } = dm;
      return (0, Km.jsxs)(Fm.X, {
        disabled: Dm || Lm,
        onClick: () => {
          bm((0, nm.s)(Am, Hm, Um))
        },
        children: [(0, Km.jsx)(Pm.d, {
          name: "rotate-right"
        }), xm("creatorMonetise:resubmit")]
      })
    }

    function um(mm) {
      let {
        product: Hm,
        write: Um,
        onEdit: dm
      } = mm;
      const {
        t: Am
      } = (0, Bm.I)(), Lm = (0, om.k)(), hm = "rejected" === Hm.status ? Hm.draft : null;
      return (0, Km.jsxs)("div", {
        className: xm()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== hm
        }),
        children: [(0, Dm.c)(Hm) && (0, Km.jsx)(zm, {
          product: Hm,
          write: Um
        }), null !== hm && (0, Km.jsx)(Jm, {
          product: Hm,
          draft: hm,
          write: Um
        }), (0, Km.jsxs)(Fm.X, {
          disabled: Lm,
          onClick: () => {
            dm(Hm.sku)
          },
          children: [(0, Km.jsx)(Pm.d, {
            name: "pen"
          }), Am("general:edit")]
        })]
      })
    }
    var Tm = Um(10622);

    function em(mm) {
      var Hm;
      let {
        listing: Um,
        sku: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)();
      return (0, Km.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Km.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : dm
        }), null !== Um && "" !== Um.description && (0, Km.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Um.description
        }), (0, Km.jsx)("div", {
          className: "CreatorProductRowSku",
          children: xm("creatorMonetise:skuShort", {
            sku: dm
          })
        })]
      })
    }

    function Sm(mm) {
      let {
        field: Hm,
        kind: Um,
        draft: dm,
        assets: xm
      } = mm;
      const {
        t: Am
      } = (0, Bm.I)();
      switch (Hm) {
        case "name":
          return (0, Km.jsx)(Km.Fragment, {
            children: dm.name
          });
        case "description":
          return (0, Km.jsx)(Km.Fragment, {
            children: "" === dm.description ? Am("creatorMonetise:devNoDescription") : dm.description
          });
        case "icon":
          return (0, Km.jsx)(jm.e, {
            name: dm.icon,
            assets: xm
          });
        case "price":
          return (0, Km.jsx)(sm.d, {
            kind: Um,
            price: dm.price
          })
      }
    }

    function rm(mm) {
      let {
        kind: Hm,
        live: Um,
        draft: dm,
        assets: xm
      } = mm;
      const {
        t: Dm
      } = (0, Bm.I)();
      return (0, Km.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, Tm.f)(Um, dm).map((mm => (0, Km.jsxs)(Am.Fragment, {
          children: [(0, Km.jsx)("dt", {
            children: Dm(`creatorMonetise:devNew_${mm}`)
          }), (0, Km.jsx)("dd", {
            children: (0, Km.jsx)(Sm, {
              field: mm,
              kind: Hm,
              draft: dm,
              assets: xm
            })
          })]
        }, mm)))
      })
    }

    function gm(mm) {
      let {
        product: Hm,
        assets: Um,
        write: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)(), {
        userContext: Am
      } = (0, hm.e)(), {
        busy: Lm,
        asking: bm,
        act: am,
        ask: km
      } = dm;
      return (0, Dm.g)(Hm) ? (0, Km.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== Hm.draft && null !== Hm.live && (0, Km.jsx)(rm, {
          kind: Hm.kind,
          live: Hm.live,
          draft: Hm.draft,
          assets: Um
        }), (0, Km.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Km.jsxs)(Fm.h, {
            loading: Lm,
            disabled: bm,
            onClick: () => {
              am((0, nm.v)(Am, Hm, "approve"))
            },
            children: [(0, Km.jsx)(Pm.d, {
              name: "check"
            }), xm("creatorMonetise:approve")]
          }), (0, Km.jsxs)(Fm.N, {
            disabled: Lm || bm,
            onClick: () => {
              km((0, nm.h)(Hm), (mm => {
                null !== mm && am((0, nm.v)(Am, Hm, "reject", mm))
              }))
            },
            children: [(0, Km.jsx)(Pm.d, {
              name: "xmark"
            }), xm("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function ym(mm, Hm, Um, dm) {
      return !Hm || dm || Um && !mm.disabledByDeveloper ? Um && (0, Tm.b)(mm, !1) ? "owner" : null : "developer"
    }

    function Em(mm) {
      let {
        product: Hm,
        seller: Um,
        write: dm
      } = mm;
      const {
        userContext: xm
      } = (0, hm.e)(), {
        busy: Am,
        asking: Dm,
        act: Bm,
        ask: Pm
      } = dm;
      return null === Um ? null : (0, Km.jsx)(tm.b, {
        product: Hm,
        disabled: Am || Dm,
        asDeveloper: "developer" === Um,
        askStop: () => {
          Pm((0, nm.m)(Hm), (mm => {
            mm && Bm((0, nm.w)(xm, Hm, !1))
          }))
        },
        act: Bm
      })
    }

    function Vm(mm) {
      let {
        product: Hm,
        count: Um,
        isOwn: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)();
      if (null === Hm.live) return null;
      if ("product" === Hm.kind) return (0, Km.jsx)(Zm.i, {
        schematicId: Hm.schematicId,
        sku: Hm.sku,
        name: Hm.live.name,
        count: Um,
        isOwn: dm
      });
      if (null === Um) return null;
      const Am = xm(1 === Um ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Um
      });
      return 0 === Um ? (0, Km.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Am
      }) : (0, Km.jsx)(Xm, {
        product: Hm,
        label: Am,
        isOwn: dm
      })
    }
    const Wm = (0, Am.memo)((function(mm) {
      var Hm;
      let {
        product: Um,
        count: dm,
        assets: Bm,
        isDeveloper: Pm,
        onEdit: Fm,
        onProduct: hm,
        onDeleted: bm,
        inReviewQueue: am = !1
      } = mm;
      const km = (0, om.k)(),
        Rm = function(mm, Hm) {
          const [Um, dm] = (0, Am.useState)(!1), [xm, Dm] = (0, Am.useState)(!1);
          return {
            busy: Um,
            asking: xm,
            act: Um => {
              dm(!0), Um.then((Um => {
                if (dm(!1), "deleted" in Um) return void Hm(Um.deleted);
                const {
                  product: xm,
                  problemKey: Am
                } = Um;
                null !== xm && mm(xm), null !== Am && (0, nm.d)(Am)
              }))
            },
            ask: (mm, Hm) => {
              Dm(!0), mm.then((mm => {
                Dm(!1), Hm(mm)
              }))
            }
          }
        }(hm, bm),
        lm = void 0 !== Fm,
        Im = null !== (Hm = Um.live) && void 0 !== Hm ? Hm : Um.draft;
      return (0, Km.jsxs)(Lm.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: xm()("CreatorProductRow", {
          CreatorProductRowReviewing: Pm && (0, Dm.g)(Um)
        }),
        children: [(0, Km.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Im && (0, Km.jsx)(jm.e, {
            name: Im.icon,
            assets: Bm
          }), (0, Km.jsx)(em, {
            listing: Im,
            sku: Um.sku
          }), (0, Km.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, Km.jsx)(Vm, {
              product: Um,
              count: dm,
              isOwn: lm
            }), null !== Im && (0, Km.jsx)(sm.d, {
              kind: Um.kind,
              price: Im.price
            }), (0, Km.jsx)(Cm.b, {
              product: Um,
              inReviewQueue: am
            }), (0, Km.jsx)(Em, {
              product: Um,
              seller: ym(Um, Pm, lm, am),
              write: Rm
            })]
          }), void 0 !== Fm && (0, Km.jsx)(um, {
            product: Um,
            write: km ? {
              ...Rm,
              busy: !0
            } : Rm,
            onEdit: km ? () => {} : Fm
          })]
        }), (0, Km.jsx)(Cm.f, {
          product: Um
        }), Pm && (0, Km.jsx)(gm, {
          product: Um,
          assets: Bm,
          write: Rm
        })]
      })
    }))
  },
  10654: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm,
      e: () => am
    });
    var dm = Um(1471),
      xm = Um(1820),
      Am = Um(1946),
      Dm = Um(1376),
      Bm = Um(10658),
      Pm = Um(10622),
      Lm = Um(10360),
      Fm = Um(1361);

    function hm(mm) {
      let {
        product: Hm,
        disabled: Um,
        act: xm
      } = mm;
      const {
        t: Pm
      } = (0, dm.I)(), {
        userContext: hm
      } = (0, Dm.e)(), bm = (0, Lm.k)();
      return (0, Fm.jsx)(Am.d, {
        disabled: Um || bm,
        onClick: bm ? void 0 : () => {
          xm((0, Bm.w)(hm, Hm, !0))
        },
        children: Pm("creatorMonetise:sellAgain")
      })
    }

    function bm(mm) {
      let {
        product: Hm,
        disabled: Um,
        asDeveloper: xm,
        askStop: Lm,
        act: bm
      } = mm;
      const {
        t: am
      } = (0, dm.I)(), {
        userContext: km
      } = (0, Dm.e)();
      return (0, Pm.p)(Hm, xm) ? (0, Fm.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === Hm.status && (0, Fm.jsx)(Am.Q, {
          disabled: Um,
          padDestructive: !0,
          onClick: Lm,
          children: am("creatorMonetise:stop")
        }), (0, Pm.b)(Hm, xm) && (0, Fm.jsx)(hm, {
          product: Hm,
          disabled: Um,
          act: bm
        }), xm && (0, Pm.q)(Hm) && (0, Fm.jsx)(Am.Q, {
          disabled: Um,
          padDestructive: !0,
          onClick: () => {
            bm((0, Bm.w)(km, Hm, !1))
          },
          children: am("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function am(mm) {
      let {
        product: Hm,
        saving: Um,
        answer: dm,
        act: Am,
        onKeep: Pm
      } = mm;
      const {
        userContext: Lm
      } = (0, Dm.e)(), {
        confirmText: hm,
        cancelText: bm,
        ...am
      } = (0, Bm.r)(Hm, !1);
      return (0, Fm.jsx)(xm.k, {
        close: Pm,
        disablePressBackgroundToClose: Um,
        className: "CreatorProductEditorStop",
        ...am,
        confirm: {
          text: hm,
          loading: Um,
          onClick: () => {
            Am((0, Bm.w)(Lm, Hm, !1))
          }
        },
        cancel: {
          text: bm,
          disabled: Um,
          onClick: Pm
        },
        footer: dm
      })
    }
  },
  10672: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => jm,
      i: () => tm
    });
    Um(10367);
    var dm = Um(50),
      xm = Um(1972),
      Am = Um(1471),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(10429),
      Lm = Um(1844),
      Fm = Um(1957),
      hm = Um(1820),
      bm = Um(4911),
      am = Um(1544),
      km = Um(1946),
      Rm = Um(1376),
      lm = Um(10218),
      Im = Um(10626),
      Nm = Um(10412),
      sm = Um(10678),
      pm = Um(10646),
      Mm = Um(1361);
    const Km = (0, dm.memo)((function(mm) {
      let {
        sale: {
          title: Hm,
          purchase: Um,
          priceSuperGems: dm,
          undone: xm
        },
        isOwn: Dm
      } = mm;
      const {
        t: Pm,
        selectedLanguage: Lm
      } = (0, Am.I)(), Fm = (0, pm.d)(Pm, Um.buyerName, Um.byCreator, Dm);
      return (0, Mm.jsxs)(am.d, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, Mm.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, Mm.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== Hm && void 0 !== Hm ? Hm : Fm
          }), (0, Mm.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== Hm && (0, Mm.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, Mm.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: Fm
              })
            }), (0, Mm.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, sm.c)(Lm.code, Um.at)
            })]
          })]
        }), (0, Mm.jsxs)("span", {
          className: Bm()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== xm
          }),
          children: [(0, Mm.jsx)(bm.g, {}), dm.toLocaleString(), null !== xm && (0, Mm.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: Pm(`creatorPayout:reason_${xm}`)
          })]
        })]
      })
    }));

    function Qm(mm) {
      var Hm;
      let {
        name: Um,
        isOwn: xm,
        getPage: Dm,
        close: Bm
      } = mm;
      const {
        t: bm
      } = (0, Am.I)(), {
        isUserContextUpdating: am
      } = (0, Rm.e)(), [Im, Nm] = (0, dm.useState)(0), [sm, pm] = (0, lm.j)((async () => await Dm(null)), [Dm, Im], !am, "Failed to load a creator's sales"), [Qm, qm] = (0, dm.useState)(!1), [cm, Xm] = (0, dm.useState)(!1), tm = "loaded" === sm.status ? sm.data : null, jm = null !== (Hm = null === tm || void 0 === tm ? void 0 : tm.before) && void 0 !== Hm ? Hm : null;
      return (0, Mm.jsx)(hm.k, {
        close: Bm,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: Um
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, Mm.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === sm.status && (0, Mm.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, Mm.jsx)(Fm.e, {})
          }), "error" === sm.status && (0, Mm.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [bm("creatorMonetise:salesOfFailed"), (0, Mm.jsx)(km.d, {
              onClick: () => {
                Nm((mm => mm + 1))
              },
              children: bm("general:tryAgain")
            })]
          }), null !== tm && 0 === tm.sales.length && (0, Mm.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: bm("creatorMonetise:salesOfNone")
          }), void 0 !== (null === tm || void 0 === tm ? void 0 : tm.totals) && tm.sales.length > 0 && (0, Mm.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: bm(tm.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: tm.totals.sold,
              undone: tm.totals.undone
            })
          }), null !== tm && tm.sales.length > 0 && (0, Mm.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: tm.sales.map((mm => (0, Mm.jsx)(Km, {
              sale: mm,
              isOwn: xm
            }, mm.index)))
          }), null !== jm && (0, Mm.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [cm && (0, Mm.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: bm("creatorMonetise:salesOfFailed")
            }), (0, Mm.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: Qm,
              onClick: () => {
                var mm;
                mm = jm, qm(!0), Xm(!1), Dm(mm).then((Hm => {
                  pm((Um => Um.before === mm ? {
                    ...Um,
                    sales: [...Um.sales, ...Hm.sales],
                    before: Hm.before
                  } : Um))
                })).catch((mm => {
                  console.error("Failed to load more of a creator's sales", mm), Xm(!0)
                })).finally((() => {
                  qm(!1)
                }))
              },
              children: [bm("creatorPayout:showMore", {
                count: Math.min(jm, Pm.A)
              }), (0, Mm.jsx)(Lm.d, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function qm(mm) {
      let {
        schematicId: Hm,
        sku: Um,
        name: xm,
        isOwn: Am,
        close: Dm
      } = mm;
      const {
        userContext: Bm
      } = (0, Rm.e)(), Pm = (0, dm.useCallback)((mm => (0, Nm.y)(Bm, Hm, Um, mm)), [Bm, Hm, Um]);
      return (0, Mm.jsx)(Qm, {
        name: xm,
        isOwn: Am,
        getPage: Pm,
        close: Dm
      })
    }

    function cm(mm) {
      let {
        schematicId: Hm,
        name: Um,
        onSold: xm,
        close: Am
      } = mm;
      const {
        userContext: Dm
      } = (0, Rm.e)(), Bm = (0, dm.useCallback)((async mm => {
        const Um = await (0, Nm.j)(Dm, Hm, mm);
        return null === mm && (xm(Um.sold), (0, Im.d)(Dm, Hm, Um.sold)), {
          sales: Um.sales.map((mm => {
            var Hm;
            return {
              ...mm,
              title: null !== (Hm = mm.productName) && void 0 !== Hm ? Hm : mm.sku
            }
          })),
          before: Um.before,
          totals: {
            sold: Um.sold,
            undone: Um.undone
          }
        }
      }), [Dm, Hm, xm]);
      return (0, Mm.jsx)(Qm, {
        name: Um,
        isOwn: !1,
        getPage: Bm,
        close: Am
      })
    }

    function Xm(mm) {
      let {
        count: Hm,
        analyticsId: Um,
        renderPopup: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Am.I)(), [Pm, Lm] = (0, dm.useState)(!1);
      return (0, Mm.jsxs)(Mm.Fragment, {
        children: [null !== Hm && (0, Mm.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, xm.getAnalyticsClickAttributes)({
            id: Um
          }),
          onClick: () => {
            Lm(!0)
          },
          children: Bm("creatorMonetise:rowSales", {
            count: Hm
          })
        }), Pm && Dm((() => {
          Lm(!1)
        }))]
      })
    }

    function tm(mm) {
      let {
        schematicId: Hm,
        sku: Um,
        name: dm,
        count: xm,
        isOwn: Am
      } = mm;
      return (0, Mm.jsx)(Xm, {
        count: xm,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: mm => (0, Mm.jsx)(qm, {
          schematicId: Hm,
          sku: Um,
          name: dm,
          isOwn: Am,
          close: mm
        })
      })
    }

    function jm(mm) {
      let {
        schematicId: Hm,
        name: Um,
        count: xm
      } = mm;
      const [Am, Dm] = (0, dm.useState)(xm);
      return (0, dm.useEffect)((() => {
        Dm(xm)
      }), [xm]), (0, Mm.jsx)(Xm, {
        count: Am,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: mm => (0, Mm.jsx)(cm, {
          schematicId: Hm,
          name: Um,
          onSold: Dm,
          close: mm
        })
      })
    }
  },
  10682: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => hm,
      h: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(10622),
      Bm = Um(10639),
      Pm = Um(10404),
      Lm = Um(1361);

    function Fm(mm) {
      let {
        product: Hm,
        inReviewQueue: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)();
      return (0, Lm.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, Dm.i)(Hm, Um).map((mm => (0, Lm.jsx)("span", {
          className: xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
          children: dm(`creatorMonetise:badge_${mm}`)
        }, mm)))
      })
    }

    function hm(mm) {
      let {
        product: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return null === Hm.rejectionReason ? null : (0, Lm.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === Hm.rejectionReason ? Um("creatorMonetise:rejectedNoReason") : Um("creatorMonetise:rejectedBecause", {
          reason: Hm.rejectionReason
        })
      })
    }

    function bm(mm) {
      let {
        product: Hm,
        action: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)(), xm = function(mm) {
        return "approved" === mm.status ? null !== mm.draft ? null : (0, Dm.n)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Dm.v)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetise:statusLine_rejected" : "disabled" === mm.status ? "product" === mm.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === mm.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(Hm), bm = (0, Dm.v)(Hm);
      return (0, Lm.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Lm.jsx)(Fm, {
          product: Hm,
          inReviewQueue: !1
        }), null !== xm && (0, Lm.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [bm && (0, Lm.jsx)(Pm.e, {
            translationKey: xm
          }), !bm && dm(xm)]
        }), null !== Hm.draft && null !== Hm.live && (0, Lm.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [dm("creatorMonetise:sellingNow", {
            name: Hm.live.name
          }), (0, Lm.jsx)(Bm.d, {
            kind: Hm.kind,
            price: Hm.live.price
          })]
        }), (0, Lm.jsx)(hm, {
          product: Hm
        }), Um]
      })
    }
  },
  10404: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    Um(10367);
    var dm = Um(1471),
      xm = Um(2325),
      Am = Um(10360),
      Dm = Um(1361);
    const Bm = "help@bloxd.io";

    function Pm(mm) {
      let {
        translationKey: Hm
      } = mm;
      const {
        t: Um
      } = (0, dm.I)(), Pm = (0, Am.k)(), [Lm, Fm] = (0, xm.d)(Um, Hm, "email");
      return (0, Dm.jsxs)(Dm.Fragment, {
        children: [Lm, Pm && (0, Dm.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: Bm
        }), !Pm && (0, Dm.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${Bm}`,
          children: Bm
        }), Fm]
      })
    }
  },
  10626: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      g: () => bm
    });
    var dm = Um(50),
      xm = Um(10429),
      Am = Um(1376),
      Dm = Um(10412);
    const Bm = 3e4,
      Pm = 3e5;

    function Lm(mm) {
      const Hm = [];
      for (let Um = 0; Um < mm.length; Um += xm.d) Hm.push(mm.slice(Um, Um + xm.d));
      return Hm
    }
    const Fm = new WeakMap;
    async function hm(mm, Hm, Um) {
      var dm, xm;
      const Am = Fm.get(mm),
        Dm = await (null === Am || void 0 === Am || null === (dm = Am.get(Hm)) || void 0 === dm ? void 0 : dm.answer);
      (null === Dm || void 0 === Dm || null === (xm = Dm.get(Hm)) || void 0 === xm ? void 0 : xm.sold) !== Um && (null === Am || void 0 === Am || Am.delete(Hm))
    }

    function bm(mm) {
      const {
        userContext: Hm
      } = (0, Am.e)(), [Um, xm] = (0, dm.useState)(new Map), [hm, bm] = (0, dm.useState)(new Map), am = mm.map((mm => {
        let {
          schematicId: Hm
        } = mm;
        return Hm
      })).join(",");
      return (0, dm.useEffect)((() => {
        if ("" === am) return;
        const mm = am.split(",");
        let Um = !1;
        for (const Bm of function(mm, Hm) {
            var Um;
            const dm = Date.now(),
              xm = null !== (Um = Fm.get(mm)) && void 0 !== Um ? Um : new Map;
            Fm.set(mm, xm);
            const Am = async Hm => {
              const Um = new Map;
              try {
                for (const dm of await (0, Dm.o)(mm, Hm)) Um.set(dm.schematicId, dm)
              } catch (dm) {
                console.error("Failed to load games' sales counts", dm)
              }
              for (const mm of Hm) Um.has(mm) || xm.delete(mm);
              return Um
            }, Bm = Hm.filter((mm => {
              var Hm, Um;
              return dm - (null !== (Hm = null === (Um = xm.get(mm)) || void 0 === Um ? void 0 : Um.readAt) && void 0 !== Hm ? Hm : -1 / 0) >= Pm
            }));
            for (const Dm of Lm(Bm)) {
              const mm = Am(Dm);
              for (const Hm of Dm) xm.set(Hm, {
                readAt: dm,
                answer: mm
              })
            }
            return [...new Set(Hm.map((mm => xm.get(mm).answer)))]
          }(Hm, mm)) Bm.then((mm => {
          Um || xm((Hm => new Map([...Hm, ...mm])))
        }));
        const dm = () => {
          (async function(mm, Hm) {
            const Um = await Promise.all(Lm(Hm).map((Hm => (0, Dm.l)(mm, Hm))));
            return new Map(Um.flat().map((mm => {
              let {
                schematicId: Hm,
                players: Um
              } = mm;
              return [Hm, Um]
            })))
          })(Hm, mm).then((mm => {
            Um || bm(mm)
          })).catch((mm => {
            console.error("Failed to load games' live players", mm)
          }))
        };
        dm();
        const Am = setInterval(dm, Bm);
        return () => {
          Um = !0, clearInterval(Am)
        }
      }), [Hm, am]), mm => {
        var Hm, dm;
        return {
          counts: null !== (Hm = Um.get(mm)) && void 0 !== Hm ? Hm : null,
          players: null !== (dm = hm.get(mm)) && void 0 !== dm ? dm : null
        }
      }
    }
  },
  10658: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Rm,
      h: () => bm,
      k: () => Fm,
      m: () => km,
      p: () => Pm,
      r: () => am,
      s: () => Lm,
      v: () => hm,
      w: () => Bm
    });
    var dm = Um(1814),
      xm = Um(10436),
      Am = Um(10412);
    async function Dm(mm, Hm, Um) {
      try {
        const mm = await Um();
        return "saved" === mm.outcome ? {
          product: mm.product,
          problemKey: null
        } : "deleted" === mm.outcome || "conflict" === mm.outcome && null === mm.product ? {
          deleted: Hm
        } : {
          product: "conflict" === mm.outcome ? mm.product : null,
          problemKey: (0, xm.s)(mm, !1).key
        }
      } catch (dm) {
        return console.error(`Failed to ${mm} a creator product`, dm), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function Bm(mm, Hm, Um) {
      return await Dm("turn on or off", Hm, (() => (0, Am.B)(mm, {
        schematicId: Hm.schematicId,
        sku: Hm.sku,
        enabled: Um,
        expectedVersion: Hm.version
      })))
    }
    async function Pm(mm, Hm) {
      return await Dm("delete", Hm, (() => (0, Am.e)(mm, {
        schematicId: Hm.schematicId,
        sku: Hm.sku,
        expectedVersion: Hm.version,
        submittedAt: Hm.submittedAt,
        reviewedAt: Hm.reviewedAt
      })))
    }
    async function Lm(mm, Hm, Um) {
      return await Dm("resubmit", Hm, (() => (0, Am.D)(mm, {
        schematicId: Hm.schematicId,
        sku: Hm.sku,
        kind: Hm.kind,
        listing: Um,
        expectedVersion: Hm.version
      })))
    }
    async function Fm(mm) {
      var Hm, Um;
      return !0 === await dm.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (Hm = null === (Um = mm.draft) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : mm.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function hm(mm, Hm, Um, dm) {
      return await Dm(Um, Hm, (() => (0, Am.A)(mm, {
        schematicId: Hm.schematicId,
        sku: Hm.sku,
        decision: Um,
        reason: dm,
        expectedVersion: Hm.version,
        submittedAt: Hm.submittedAt
      })))
    }
    async function bm(mm) {
      var Hm, Um;
      const xm = await dm.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (Hm = null === (Um = mm.draft) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : mm.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof xm && "submit" === (null === xm || void 0 === xm ? void 0 : xm.type) ? xm.value.trim() : null
    }

    function am(mm, Hm) {
      var Um, dm;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${Hm?"stopLineDev":"stopLine"}_${mm.kind}`,
        textOpts: {
          title: {
            name: null !== (Um = null === (dm = mm.live) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : mm.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function km(mm) {
      return !0 === await dm.NotificationProvider.showPromptPopup(am(mm, !0)).getResult()
    }

    function Rm(mm) {
      dm.NotificationProvider.showAlertPopup({
        title: mm
      })
    }
  },
  10436: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      h: () => Bm,
      i: () => lm,
      m: () => Rm,
      n: () => Lm,
      r: () => am,
      s: () => pm,
      u: () => Nm,
      v: () => Im,
      x: () => Fm
    });
    var dm = Um(10429),
      xm = Um(10445),
      Am = Um(10441),
      Dm = Um(10622);
    const Bm = {
        nameMax: dm.t,
        descriptionMax: dm.h,
        productMin: dm.v.product.min.toLocaleString(),
        productMax: dm.v.product.max.toLocaleString(),
        membershipMin: dm.v.membership.min,
        membershipMax: dm.v.membership.max,
        skusMax: dm.p,
        pendingMax: dm.i
      },
      Pm = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Lm(mm, Hm) {
      var Um;
      return null !== (Um = (0, Am.m)(Hm)) && void 0 !== Um ? Um : Pm[mm]
    }

    function Fm(mm) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Pm[mm],
        price: String(dm.v[mm].min)
      }
    }

    function hm(mm) {
      var Hm;
      return null !== (Hm = mm.draft) && void 0 !== Hm ? Hm : mm.live
    }

    function bm(mm) {
      const Hm = hm(mm);
      return null === Hm ? {
        ...Fm(mm.kind),
        sku: mm.sku
      } : {
        sku: mm.sku,
        name: Hm.name,
        description: Hm.description,
        icon: Hm.icon,
        price: String(Hm.price)
      }
    }

    function am(mm) {
      return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, dm.z).replace(/_+$/, "")
    }

    function km(mm) {
      const Hm = mm.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(Hm) ? Number(Hm.replace(/[,.']/g, "")) : NaN
    }

    function Rm(mm) {
      return {
        name: mm.name.trim(),
        description: mm.description.trim(),
        icon: mm.icon,
        price: km(mm.price)
      }
    }

    function lm(mm, Hm, Um) {
      const Am = {};
      null !== Um && ((0, dm.E)(Hm.sku) ? Um.some((mm => mm.sku === Hm.sku)) && (Am.sku = "creatorMonetise:skuTaken") : Am.sku = "" === Hm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const Dm = Hm.name.trim();
      "" === Dm ? Am.name = "creatorMonetise:nameMissing" : Dm.length > dm.t && (Am.name = "creatorMonetise:nameTooLong"), Hm.description.trim().length > dm.h && (Am.description = "creatorMonetise:descriptionTooLong");
      const {
        min: Bm,
        max: Pm
      } = dm.v[mm], Lm = km(Hm.price);
      return Lm >= Bm && Lm <= Pm || (Am.price = `creatorMonetise:priceRange_${mm}`), (0, xm.o)(Hm.icon) || (Am.icon = "creatorMonetise:iconMissing"), Am
    }

    function Im(mm, Hm) {
      const Um = hm(mm);
      return null !== Um && 0 === (0, Dm.f)(Um, Hm).length
    }

    function Nm(mm, Hm) {
      return null !== mm && Im(mm, Rm(Hm))
    }

    function sm(mm) {
      switch (mm.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${mm.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", mm), "creatorMonetise:saveFailed"
    }

    function pm(mm, Hm) {
      if ("invalid" === mm.outcome) switch (mm.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: mm.problem, key: `creatorMonetise:invalid_${mm.problem}`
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
      return "conflict" === mm.outcome && Hm ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: sm(mm)
      }
    }
  },
  10420: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      d: () => xm
    });
    var dm = Um(10429);

    function xm(mm, Hm) {
      return mm.some((mm => mm.sku === Hm.sku)) ? mm.map((mm => mm.sku === Hm.sku ? Hm : mm)) : [...mm, Hm]
    }

    function Am(mm) {
      return mm.reduce(((mm, Hm) => mm + Hm.products.filter(dm.g).length), 0)
    }
  },
  10441: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Rm,
      j: () => Bm,
      l: () => Pm,
      m: () => Im
    });
    var dm = Um(10445),
      xm = Um(10451),
      Am = Um(10294);
    const Dm = 120;

    function Bm(mm) {
      return mm.replace(/-/g, " ")
    }

    function Pm(mm) {
      return Bm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Lm(mm, Hm) {
      const Um = [
        [],
        [],
        []
      ];
      for (const dm of mm) {
        const mm = Bm(dm.toLowerCase()),
          xm = mm.indexOf(Hm); - 1 !== xm && Um[mm === Hm ? 0 : 0 === xm || " " === mm[xm - 1] ? 1 : 2].push(dm)
      }
      return Um
    }

    function Fm(mm, Hm) {
      if ("" === Hm) {
        const Hm = "items" === mm ? (0, dm.e)() : xm.g;
        return {
          shown: "items" === mm ? Hm.slice(0, Dm) : Hm,
          total: Hm.length
        }
      }
      const Um = Lm((0, dm.e)(), Hm),
        Am = Lm(xm.g, Hm),
        Bm = [];
      let Pm = Dm;
      for (let dm = 0; dm < Um.length; dm++) {
        const mm = Um[dm].slice(0, Pm);
        Pm -= mm.length, Bm.push(...Am[dm], ...mm)
      }
      return {
        shown: Bm,
        total: Um.flat().length + Am.flat().length
      }
    }

    function hm(mm) {
      return Pm(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const bm = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function am(mm) {
      const Hm = new Map;
      for (const Um of mm) {
        const mm = hm(Um).join(" ");
        Hm.has(mm) || Hm.set(mm, Um)
      }
      return Hm
    }
    let km = null;

    function Rm() {
      return km ??= {
        items: am((0, dm.e)()),
        symbols: am(xm.g.filter((mm => bm.has(mm))))
      }, km
    }

    function lm(mm, Hm) {
      for (let Um = mm.length; Um > 0; Um--)
        for (let dm = mm.length - Um; dm >= 0; dm--) {
          const xm = mm.slice(dm, dm + Um),
            Dm = xm[Um - 1];
          for (const mm of new Set([(0, Am.i)(Dm), Dm])) {
            const Um = Hm.get([...xm.slice(0, -1), mm].join(" "));
            if (void 0 !== Um) return Um
          }
        }
    }

    function Im(mm) {
      var Hm, Um;
      const {
        items: dm,
        symbols: xm
      } = Rm(), Am = hm(mm);
      return null !== (Hm = null !== (Um = lm(Am, dm)) && void 0 !== Um ? Um : lm(Am, xm)) && void 0 !== Hm ? Hm : null
    }
  },
  10622: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      f: () => Rm,
      i: () => xm,
      j: () => hm,
      n: () => Am,
      p: () => Fm,
      q: () => Bm,
      r: () => Dm,
      v: () => Pm,
      y: () => am
    });
    var dm = Um(10429);

    function xm(mm, Hm) {
      const Um = [];
      return "disabled" === mm.status ? Um.push(mm.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === mm.status || "pendingReview" === mm.status && !Hm) && Um.push(mm.status), null === mm.draft || null === mm.live || Hm ? Am(mm) && Um.push("changeRejected") : Um.push("changePending"), Um
    }

    function Am(mm) {
      return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
    }

    function Dm(mm) {
      return null !== mm.rejectionReason
    }

    function Bm(mm) {
      return "disabled" === mm.status && !mm.disabledByDeveloper
    }

    function Pm(mm) {
      return "disabled" === mm.status && mm.disabledByDeveloper
    }

    function Lm(mm, Hm) {
      return Hm ? Pm(mm) : Bm(mm)
    }

    function Fm(mm, Hm) {
      return "approved" === mm.status || Lm(mm, Hm) || Hm && Bm(mm)
    }

    function hm(mm) {
      return (0, dm.g)(mm) || Fm(mm, !0)
    }
    const bm = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function am(mm) {
      return [...mm].sort(((mm, Hm) => {
        const Um = Dm(mm) ? 0 : 1,
          xm = Dm(Hm) ? 0 : 1,
          Am = (0, dm.g)(mm) ? 0 : 1,
          Bm = (0, dm.g)(Hm) ? 0 : 1;
        return Um - xm || bm[mm.status] - bm[Hm.status] || Am - Bm || (mm.sku < Hm.sku ? -1 : mm.sku > Hm.sku ? 1 : 0)
      }))
    }
    const km = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Rm(mm, Hm) {
      return km.filter((Um => mm[Um] !== Hm[Um]))
    }
  },
  10412: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => hm,
      B: () => Lm,
      D: () => Pm,
      F: () => Qm,
      I: () => qm,
      M: () => Mm,
      N: () => km,
      e: () => Fm,
      i: () => Km,
      j: () => Nm,
      l: () => pm,
      o: () => sm,
      r: () => Rm,
      s: () => bm,
      u: () => am,
      y: () => lm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(1376),
      Dm = Um(10218),
      Bm = Um(10420);
    async function Pm(mm, Hm) {
      return await xm.d.makeSocialApiRequest("/social/creator-products/upsert", mm, Hm)
    }
    async function Lm(mm, Hm) {
      return await xm.d.makeSocialApiRequest("/social/creator-products/set-enabled", mm, Hm)
    }
    async function Fm(mm, Hm) {
      return await xm.d.makeSocialApiRequest("/social/creator-products/delete", mm, Hm)
    }
    async function hm(mm, Hm) {
      return await xm.d.makeSocialApiRequest("/social/creator-products/review", mm, Hm)
    }
    async function bm(mm, Hm) {
      const Um = await xm.d.makeSocialApiRequest("/social/creator-products/review-queue", mm, {
        cursor: Hm
      }, {
        retries: 2
      });
      if ("ok" !== Um.outcome) throw new Error(`Creator product review queue answered ${Um.outcome}`);
      return {
        items: Um.items,
        cursor: Um.cursor
      }
    }
    async function am(mm, Hm, Um) {
      const dm = await xm.d.makeSocialApiRequest("/social/creator-products/on-sale", mm, void 0 === Um ? {
        cursor: Hm
      } : {
        cursor: Hm,
        schematicId: Um
      }, {
        retries: 2
      });
      if ("ok" !== dm.outcome) throw new Error(`Creator products on sale answered ${dm.outcome}`);
      return {
        items: dm.items,
        gamesWithMore: dm.gamesWithMore,
        cursor: dm.cursor
      }
    }

    function km(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, Am.e)();
      return (0, Dm.g)((async () => {
        const Um = await xm.d.makeSocialApiRequest("/social/creator-sales/summary", Hm, {
          schematicId: mm
        }, {
          retries: 2
        });
        if ("ok" !== Um.outcome) throw new Error(`Creator sales summary answered ${Um.outcome}`);
        return Um.summary
      }), [Hm, mm], !Um, "Failed to load creator sales")
    }
    async function Rm(mm, Hm, Um) {
      const dm = await xm.d.makeSocialApiRequest("/social/creator-sales/members", mm, {
        schematicId: Hm,
        sku: Um
      }, {
        retries: 2
      });
      if ("ok" !== dm.outcome) throw new Error(`Creator membership members answered ${dm.outcome}`);
      return dm.members
    }
    async function lm(mm, Hm, Um, dm) {
      const Am = await xm.d.makeSocialApiRequest("/social/creator-sales/of-sku", mm, {
        schematicId: Hm,
        sku: Um,
        before: dm
      }, {
        retries: 2
      });
      if ("ok" !== Am.outcome) throw new Error(`Creator sku sales answered ${Am.outcome}`);
      return Am.page
    }
    async function Im(mm, Hm, Um, dm) {
      const Am = await xm.d.makeSocialApiRequest(Hm, mm, Um, {
        retries: dm
      });
      if ("ok" !== Am.outcome) throw new Error(`${Hm} answered ${Am.outcome}`);
      return Am
    }
    async function Nm(mm, Hm, Um) {
      return (await Im(mm, "/social/creator-sales/of-game", {
        schematicId: Hm,
        before: Um
      }, 2)).page
    }
    async function sm(mm, Hm) {
      return (await Im(mm, "/social/creator-sales/counts", {
        schematicIds: Hm
      }, 2)).games
    }
    async function pm(mm, Hm) {
      return (await Im(mm, "/social/creator-products/live-players", {
        schematicIds: Hm
      }, 0)).games
    }

    function Mm(mm, Hm) {
      const {
        userContext: Um,
        isUserContextUpdating: dm
      } = (0, Am.e)();
      return (0, Dm.g)((async () => {
        const Hm = await xm.d.makeSocialApiRequest("/social/creator-payout/progress", Um, void 0 === mm ? {} : {
          ownerDbId: mm
        }, {
          retries: 2
        });
        if ("ok" !== Hm.outcome) throw new Error(`Creator payout progress answered ${Hm.outcome}`);
        return Hm.progress
      }), [Um, mm], Hm && !dm, "Failed to load creator payout progress")
    }
    async function Km(mm, Hm) {
      const Um = await xm.d.makeSocialApiRequest("/social/creator-products/list", mm, {
        schematicId: Hm
      }, {
        retries: 2
      });
      if ("ok" !== Um.outcome) throw new Error(`Creator products answered ${Um.outcome}`);
      return {
        schematicId: Hm,
        ownerDbId: Um.ownerDbId,
        products: Um.products
      }
    }

    function Qm(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, Am.e)(), [xm, Pm] = (0, Dm.j)((async () => await Km(Hm, mm)), [Hm, mm], !Um, "Failed to load creator products", {
        keepOnReload: Hm => Hm.schematicId === mm
      });
      return {
        state: xm,
        onProduct: (0, dm.useCallback)((mm => {
          Pm((Hm => ({
            ...Hm,
            products: (0, Bm.d)(Hm.products, mm)
          })))
        }), [Pm]),
        onDeleted: (0, dm.useCallback)((mm => {
          Pm((Hm => {
            const Um = Hm.products.filter((Hm => Hm.sku !== mm.sku));
            return {
              ...Hm,
              products: Um
            }
          }))
        }), [Pm])
      }
    }

    function qm(mm, Hm) {
      const {
        userContext: Um,
        isUserContextUpdating: Pm
      } = (0, Am.e)(), [Lm, Fm] = (0, Dm.j)((async () => await async function(mm, Hm) {
        const Um = await xm.d.makeSocialApiRequest("/social/creator-products/games", mm, void 0 === Hm ? {} : {
          ownerDbId: Hm
        }, {
          retries: 2
        });
        if ("ok" !== Um.outcome) throw new Error(`Creator product games answered ${Um.outcome}`);
        return Um.games
      }(Um, mm)), [Um, mm], Hm && !Pm, "Failed to load creator products");
      return {
        state: Lm,
        onProduct: (0, dm.useCallback)((mm => {
          Fm((Hm => Hm.map((Hm => Hm.schematicId !== mm.schematicId ? Hm : {
            ...Hm,
            products: (0, Bm.d)(Hm.products, mm)
          }))))
        }), [Fm])
      }
    }
  },
  10678: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(1471);

    function xm(mm, Hm) {
      const Um = new Date(Hm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, dm.h)(mm, "creatorPayout:salesTitle", Hm, {
        day: "numeric",
        month: "short",
        year: Um,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10646: (mm, Hm, Um) => {
    function dm(mm, Hm, Um, dm) {
      return Um && dm ? mm("creatorPayout:buyerYou") : null !== Hm && void 0 !== Hm ? Hm : mm("creatorPayout:buyerDeleted")
    }
    Um.d(Hm, {
      d: () => dm
    })
  },
  8595: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am
    });
    var dm = Um(50);
    let xm = null;

    function Am() {
      const [mm, Hm] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return xm ??= Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(39), Um.e(179)]).then((() => Um(43769))), xm.then((Um => {
          mm || Hm(Um)
        }), (mm => {
          console.error("Could not load the default textures", mm), xm = null
        })), () => {
          mm = !0
        }
      }), []), mm
    }
  },
  10457: (mm, Hm, Um) => {
    function dm(mm) {
      let Hm = Am[mm];
      const Um = mm.split(" ");
      if (Um.splice(Um.length - 2, 2), Um.length > 0) {
        const mm = Um.join(" "),
          dm = xm[mm];
        dm && (Hm = dm)
      }
      return Hm
    }
    Um.d(Hm, {
      d: () => Am,
      g: () => dm
    });
    const xm = {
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
      Am = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  10445: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      h: () => Im,
      k: () => km,
      m: () => hm,
      o: () => bm
    });
    var dm = Um(10451),
      xm = Um(10461),
      Am = Um(10457),
      Dm = Um(135);
    const Bm = new Set(["Air", "Unloaded", "temp"]),
      Pm = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Lm = new Set(dm.g);

    function Fm(mm) {
      var Hm;
      return !Bm.has(mm) && !Pm.test(mm) && (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.name) === mm
    }

    function hm(mm) {
      return Lm.has(mm)
    }

    function bm(mm) {
      return Fm(mm) || hm(mm)
    }
    const am = ["SuperGem", "MemberCore"];

    function km(mm) {
      return am.includes(mm)
    }
    let Rm = null;

    function lm() {
      return null === Rm && (xm.d.finish(), Rm = Object.keys(xm.e).filter(Fm).sort(((mm, Hm) => Number(void 0 === xm.e[mm].type) - Number(void 0 === xm.e[Hm].type)))), Rm
    }

    function Im(mm) {
      var Hm, Um;
      return ("GrayscaleArmour" === (null === (Hm = (0, Dm.c)(xm.e, mm)) || void 0 === Hm ? void 0 : Hm.type) || Object.hasOwn(Am.d, mm)) && null !== (Um = (0, Am.g)(mm)) && void 0 !== Um ? Um : null
    }
  },
  10429: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => km,
      E: () => Am,
      c: () => am,
      d: () => Rm,
      g: () => bm,
      h: () => Bm,
      i: () => hm,
      l: () => Lm,
      p: () => Fm,
      t: () => Dm,
      v: () => Pm,
      z: () => dm
    });
    const dm = 32,
      xm = new RegExp(`^[a-z0-9_]{1,${dm}}$`);

    function Am(mm) {
      return "string" === typeof mm && xm.test(mm)
    }
    const Dm = 40,
      Bm = 200,
      Pm = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Lm = {
        product: 30,
        membership: 5
      },
      Fm = 100,
      hm = 20;

    function bm(mm) {
      return void 0 !== mm.draft && null !== mm.draft && "rejected" !== mm.status
    }

    function am(mm) {
      return void 0 === mm.live || null === mm.live
    }
    const km = 50,
      Rm = 50
  },
  10451: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      g: () => xm
    });
    const dm = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10594: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => Am
    });
    var dm = Um(10508);
    const xm = "Air",
      Am = new dm.h(xm, 0, "", (0, dm.t)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);