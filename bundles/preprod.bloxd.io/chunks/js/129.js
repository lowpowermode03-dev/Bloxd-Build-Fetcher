export const id = 129;
export const ids = [129];
export const modules = {
  10361: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em
    });
    var am = Qm(54),
      Xm = Qm(1469),
      Om = Qm(1949),
      nm = Qm(1807),
      gm = Qm(1934),
      Ym = Qm(8695),
      cm = Qm(1394),
      Km = Qm(7984),
      ym = Qm(1375);

    function em(mm) {
      let {
        close: xm,
        mode: Qm
      } = mm;
      const {
        t: em,
        selectedLanguage: Fm
      } = (0, Xm.A)(), {
        userContext: bm
      } = (0, cm.d)(), [Vm, Dm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), [km, om] = (0, am.useState)(null), Sm = "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) ? Vm.agreement.version : null, Tm = null !== Sm && Sm === tm, rm = "read" !== Qm.kind || null !== Sm && Sm !== Qm.accepted.version ? null : Qm.accepted, dm = (0, am.useCallback)((() => {
        Jm(Sm)
      }), [Sm]), sm = () => {
        Pm((mm => mm + 1))
      }, Gm = "refused" === (null === km || void 0 === km ? void 0 : km.kind) ? "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (Vm.agreement.version === km.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : km && "creatorMonetise:acceptFailed";
      (0, am.useEffect)((() => {
        let mm = !0;
        return Dm(null), Km.e.load(bm).then((xm => {
          mm && Dm(xm)
        })).catch((() => {
          mm && Dm({
            outcome: "failed"
          })
        })), () => {
          mm = !1
        }
      }), [bm, um]);
      return (0, ym.jsxs)(nm.i, {
        close: xm,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: rm ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: rm ? {
          subtitle: {
            date: (0, Xm.f)(Fm.code, "creatorMonetise:agreementAcceptedOn", rm.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== rm,
        confirm: rm ? void 0 : {
          text: Tm ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Tm || Am,
          loading: Am,
          onClick: () => {
            "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (Zm(!0), om(null), (0, Km.c)(bm, Vm.agreement.version).then((mm => {
              if ("accepted" === mm.outcome) {
                var am;
                if ("accept" === Qm.kind) null === (am = Qm.onAccepted) || void 0 === am || am.call(Qm);
                xm()
              } else "refused" === mm.outcome ? (om({
                kind: "refused",
                version: Vm.agreement.version
              }), Zm(!1), sm()) : (om({
                kind: "failed"
              }), Zm(!1));
              "failed" !== mm.outcome && Km.i.answered(bm, mm.status)
            })).catch((mm => {
              console.error("Failed to accept the creator agreement", mm), om({
                kind: "failed"
              }), Zm(!1)
            })))
          }
        },
        cancel: rm ? void 0 : {
          text: "general:cancel",
          onClick: xm
        },
        footer: Gm && (0, ym.jsx)("div", {
          className: "CreatorAgreementError",
          children: em(Gm)
        }),
        children: ["ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (0, ym.jsx)(Ym.e, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: dm,
          children: Vm.agreement.sections.map((mm => {
            let {
              title: xm,
              paragraphs: Qm
            } = mm;
            return (0, ym.jsxs)("section", {
              children: [(0, ym.jsx)("h3", {
                children: xm
              }), Qm.map(((mm, xm) => (0, ym.jsx)("p", {
                children: mm
              }, xm)))]
            }, xm)
          }))
        }), "ok" !== (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (0, ym.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Vm && (0, ym.jsx)(Om.c, {}), "refused" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && em("creatorMonetise:acceptRefused"), "failed" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (0, ym.jsxs)(ym.Fragment, {
            children: [em("creatorMonetise:agreementFailed"), (0, ym.jsx)(gm.f, {
              padDefaultFocus: !0,
              onClick: sm,
              children: em("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10365: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    Qm(10323);
    var am = Qm(1469),
      Xm = Qm(10370),
      Om = Qm(1375);

    function nm(mm, xm, Qm) {
      return "deletionPending" === Qm.reason ? mm("creatorMonetise:heldDeletionPending") : null === Qm.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
        date: (0, am.f)(xm, "creatorMonetise:heldBannedUntil", Qm.until, {
          dateStyle: "medium"
        })
      })
    }

    function gm(mm) {
      let {
        status: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: gm
      } = (0, am.A)();
      return null === xm.revokedAt && null !== xm.hold ? (0, Om.jsx)("div", {
        className: "StudioPageMessage",
        children: nm(Qm, gm.code, xm.hold)
      }) : (null === xm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", xm.dbId), (0, Om.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, Om.jsx)(Xm.e, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10645: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(10417),
      Om = Qm(1835),
      nm = Qm(2891),
      gm = Qm(1375);
    const Ym = (0, am.memo)((function(mm) {
      var xm;
      let {
        name: Qm,
        assets: Ym
      } = mm;
      const cm = (0, Xm.h)(Qm),
        Km = cm ? null : null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.getItemIconUrl(Qm)) && void 0 !== xm ? xm : null,
        ym = (0, Xm.c)(Qm),
        [em, Fm] = (0, am.useState)(null),
        bm = null !== Km && Km !== em ? Km : null,
        Vm = () => {
          console.warn(`Creator product icon: could not load ${Qm}'s texture`), Fm(bm)
        };
      return (0, gm.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [cm && (0, gm.jsx)(Om.d, {
          name: Qm
        }), null !== bm && null !== ym && (0, gm.jsx)(nm.e, {
          url: bm,
          colour: `rgb(${ym.join(", ")})`,
          alt: "",
          onError: Vm
        }), null !== bm && null === ym && (0, gm.jsx)("img", {
          src: bm,
          alt: "",
          loading: "lazy",
          onError: Vm
        })]
      })
    }))
  },
  10618: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      e: () => nm
    });
    var am = Qm(4998),
      Xm = Qm(1375);

    function Om(mm) {
      let {
        kind: xm
      } = mm;
      return "product" === xm ? (0, Xm.jsx)(am.l, {}) : (0, Xm.jsx)(am.g, {})
    }

    function nm(mm) {
      let {
        kind: xm,
        price: Qm
      } = mm;
      return (0, Xm.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Xm.jsx)(Om, {
          kind: xm
        }), Qm.toLocaleString()]
      })
    }
  },
  10616: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => jm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(10392),
      gm = Qm(1469),
      Ym = Qm(1835),
      cm = Qm(1523),
      Km = Qm(1934),
      ym = Qm(1394),
      em = Qm(135),
      Fm = Qm(1969),
      bm = Qm(1949),
      Vm = Qm(1807),
      Dm = Qm(3992),
      um = Qm(8695),
      Pm = Qm(10141),
      tm = Qm(10618),
      Jm = Qm(10378),
      Am = Qm(10626),
      Zm = Qm(1375);

    function km(mm, xm) {
      const Qm = Math.floor((Date.now() - xm) / em.e);
      return Qm < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Qm ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Qm
      })
    }
    const om = (0, Om.memo)((function(mm) {
      let {
        member: xm,
        isOwn: Qm
      } = mm;
      const {
        t: am
      } = (0, gm.A)(), {
        memberSince: Xm,
        cores: Om,
        renews: nm
      } = xm;
      return (0, Zm.jsxs)(cm.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, Zm.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, Zm.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Am.b)(am, xm.name, xm.isCreator, Qm)
          }), (0, Zm.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, Zm.jsx)("span", {
              children: km(am, Xm)
            }), (0, Zm.jsx)(tm.e, {
              kind: "membership",
              price: Om
            })]
          })]
        }), null !== nm && (0, Zm.jsx)("span", {
          className: nm ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: am(nm ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function Sm(mm) {
      let {
        close: xm,
        membershipName: Qm,
        isOwn: am,
        firstLoad: Xm,
        load: nm
      } = mm;
      const {
        t: Ym
      } = (0, gm.A)(), [cm, ym] = (0, Om.useState)(0), em = (0, Pm.f)((() => 0 === cm ? Xm : nm()), [cm], !0, "Failed to load a membership's members"), Fm = "loaded" === em.status && em.data.length > 0 ? em.data : null;
      return (0, Zm.jsxs)(Vm.i, {
        close: xm,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Qm
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== Fm && (0, Zm.jsx)(um.e, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, Zm.jsx)(Dm.b, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [Fm],
            children: Fm.map(((mm, xm) => (0, Zm.jsx)(om, {
              member: mm,
              isOwn: am
            }, xm)))
          })
        }), null === Fm && (0, Zm.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === em.status && (0, Zm.jsx)(bm.c, {}), "loaded" === em.status && Ym("creatorMonetise:membersNone"), "error" === em.status && (0, Zm.jsxs)(Zm.Fragment, {
            children: [Ym("creatorMonetise:membersFailed"), (0, Zm.jsx)(Km.f, {
              padDefaultFocus: !0,
              onClick: () => {
                ym((mm => mm + 1))
              },
              children: Ym("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function Tm(mm) {
      var xm, Qm;
      let {
        product: am,
        label: Xm,
        isOwn: nm
      } = mm;
      const {
        userContext: gm
      } = (0, ym.d)(), [Ym, cm] = (0, Om.useState)(null), {
        schematicId: Km,
        sku: em
      } = am, bm = (0, Om.useCallback)((() => (0, Jm.p)(gm, Km, em)), [gm, Km, em]), Vm = (0, Om.useCallback)((() => {
        cm(null)
      }), []);
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Fm.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: em
          }),
          onClick: () => {
            const mm = bm();
            mm.catch((() => {})), cm(mm)
          },
          children: Xm
        }), null !== Ym && (0, Zm.jsx)(Sm, {
          close: Vm,
          membershipName: null !== (xm = null === (Qm = am.live) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : em,
          isOwn: nm,
          firstLoad: Ym,
          load: bm
        })]
      })
    }
    var rm = Qm(10628),
      dm = Qm(10645),
      sm = Qm(10648),
      Gm = Qm(10662),
      fm = Qm(10637),
      hm = Qm(10316);

    function Um(mm) {
      let {
        product: xm,
        write: Qm
      } = mm;
      const {
        t: am
      } = (0, gm.A)(), {
        userContext: Xm
      } = (0, ym.d)(), {
        busy: Om,
        asking: nm,
        act: cm,
        ask: em
      } = Qm;
      return (0, Zm.jsxs)(Km.V, {
        disabled: Om || nm,
        padDestructive: !0,
        onClick: () => {
          em((0, fm.g)(xm), (mm => {
            mm && cm((0, fm.m)(Xm, xm))
          }))
        },
        children: [(0, Zm.jsx)(Ym.d, {
          name: "trash-can"
        }), am("general:delete")]
      })
    }

    function Nm(mm) {
      let {
        product: xm,
        draft: Qm,
        write: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)(), {
        userContext: Om
      } = (0, ym.d)(), {
        busy: nm,
        asking: cm,
        act: em
      } = am;
      return (0, Zm.jsxs)(Km._, {
        disabled: nm || cm,
        onClick: () => {
          em((0, fm.q)(Om, xm, Qm))
        },
        children: [(0, Zm.jsx)(Ym.d, {
          name: "rotate-right"
        }), Xm("creatorMonetise:resubmit")]
      })
    }

    function wm(mm) {
      let {
        product: xm,
        write: Qm,
        onEdit: am
      } = mm;
      const {
        t: Om
      } = (0, gm.A)(), cm = (0, hm.p)(), ym = "rejected" === xm.status ? xm.draft : null;
      return (0, Zm.jsxs)("div", {
        className: Xm()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== ym
        }),
        children: [(0, nm.c)(xm) && (0, Zm.jsx)(Um, {
          product: xm,
          write: Qm
        }), null !== ym && (0, Zm.jsx)(Nm, {
          product: xm,
          draft: ym,
          write: Qm
        }), (0, Zm.jsxs)(Km._, {
          disabled: cm,
          onClick: () => {
            am(xm.sku)
          },
          children: [(0, Zm.jsx)(Ym.d, {
            name: "pen"
          }), Om("general:edit")]
        })]
      })
    }
    var Im = Qm(10607);

    function Em(mm) {
      var xm;
      let {
        listing: Qm,
        sku: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)();
      return (0, Zm.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Zm.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : am
        }), null !== Qm && "" !== Qm.description && (0, Zm.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Qm.description
        }), (0, Zm.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Xm("creatorMonetise:skuShort", {
            sku: am
          })
        })]
      })
    }

    function Bm(mm) {
      let {
        field: xm,
        kind: Qm,
        draft: am,
        assets: Xm
      } = mm;
      const {
        t: Om
      } = (0, gm.A)();
      switch (xm) {
        case "name":
          return (0, Zm.jsx)(Zm.Fragment, {
            children: am.name
          });
        case "description":
          return (0, Zm.jsx)(Zm.Fragment, {
            children: "" === am.description ? Om("creatorMonetise:devNoDescription") : am.description
          });
        case "icon":
          return (0, Zm.jsx)(dm.e, {
            name: am.icon,
            assets: Xm
          });
        case "price":
          return (0, Zm.jsx)(tm.e, {
            kind: Qm,
            price: am.price
          })
      }
    }

    function pm(mm) {
      let {
        kind: xm,
        live: Qm,
        draft: am,
        assets: Xm
      } = mm;
      const {
        t: nm
      } = (0, gm.A)();
      return (0, Zm.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, Im.g)(Qm, am).map((mm => (0, Zm.jsxs)(Om.Fragment, {
          children: [(0, Zm.jsx)("dt", {
            children: nm(`creatorMonetise:devNew_${mm}`)
          }), (0, Zm.jsx)("dd", {
            children: (0, Zm.jsx)(Bm, {
              field: mm,
              kind: xm,
              draft: am,
              assets: Xm
            })
          })]
        }, mm)))
      })
    }

    function lm(mm) {
      let {
        product: xm,
        assets: Qm,
        write: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)(), {
        userContext: Om
      } = (0, ym.d)(), {
        busy: cm,
        asking: em,
        act: Fm,
        ask: bm
      } = am;
      return (0, nm.h)(xm) ? (0, Zm.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== xm.draft && null !== xm.live && (0, Zm.jsx)(pm, {
          kind: xm.kind,
          live: xm.live,
          draft: xm.draft,
          assets: Qm
        }), (0, Zm.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Zm.jsxs)(Km.l, {
            loading: cm,
            disabled: em,
            onClick: () => {
              Fm((0, fm.u)(Om, xm, "approve"))
            },
            children: [(0, Zm.jsx)(Ym.d, {
              name: "check"
            }), Xm("creatorMonetise:approve")]
          }), (0, Zm.jsxs)(Km.T, {
            disabled: cm || em,
            onClick: () => {
              bm((0, fm.f)(xm), (mm => {
                null !== mm && Fm((0, fm.u)(Om, xm, "reject", mm))
              }))
            },
            children: [(0, Zm.jsx)(Ym.d, {
              name: "xmark"
            }), Xm("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function Mm(mm, xm, Qm, am) {
      return !xm || am || Qm && !mm.disabledByDeveloper ? Qm && (0, Im.e)(mm, !1) ? "owner" : null : "developer"
    }

    function im(mm) {
      let {
        product: xm,
        seller: Qm,
        write: am
      } = mm;
      const {
        userContext: Xm
      } = (0, ym.d)(), {
        busy: Om,
        asking: nm,
        act: gm,
        ask: Ym
      } = am;
      return null === Qm ? null : (0, Zm.jsx)(rm.b, {
        product: xm,
        disabled: Om || nm,
        asDeveloper: "developer" === Qm,
        askStop: () => {
          Ym((0, fm.i)(xm), (mm => {
            mm && gm((0, fm.w)(Xm, xm, !1))
          }))
        },
        act: gm
      })
    }

    function Wm(mm) {
      let {
        product: xm,
        count: Qm,
        isOwn: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)();
      if (null === xm.live) return null;
      if ("product" === xm.kind) return (0, Zm.jsx)(sm.g, {
        schematicId: xm.schematicId,
        sku: xm.sku,
        name: xm.live.name,
        count: Qm,
        isOwn: am
      });
      if (null === Qm) return null;
      const Om = Xm(1 === Qm ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Qm
      });
      return 0 === Qm ? (0, Zm.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Om
      }) : (0, Zm.jsx)(Tm, {
        product: xm,
        label: Om,
        isOwn: am
      })
    }
    const jm = (0, Om.memo)((function(mm) {
      var xm;
      let {
        product: Qm,
        count: am,
        assets: gm,
        isDeveloper: Ym,
        onEdit: Km,
        onProduct: ym,
        onDeleted: em,
        inReviewQueue: Fm = !1
      } = mm;
      const bm = (0, hm.p)(),
        Vm = function(mm, xm) {
          const [Qm, am] = (0, Om.useState)(!1), [Xm, nm] = (0, Om.useState)(!1);
          return {
            busy: Qm,
            asking: Xm,
            act: Qm => {
              am(!0), Qm.then((Qm => {
                if (am(!1), "deleted" in Qm) return void xm(Qm.deleted);
                const {
                  product: Xm,
                  problemKey: Om
                } = Qm;
                null !== Xm && mm(Xm), null !== Om && (0, fm.d)(Om)
              }))
            },
            ask: (mm, xm) => {
              nm(!0), mm.then((mm => {
                nm(!1), xm(mm)
              }))
            }
          }
        }(ym, em),
        Dm = void 0 !== Km,
        um = null !== (xm = Qm.live) && void 0 !== xm ? xm : Qm.draft;
      return (0, Zm.jsxs)(cm.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Xm()("CreatorProductRow", {
          CreatorProductRowReviewing: Ym && (0, nm.h)(Qm)
        }),
        children: [(0, Zm.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== um && (0, Zm.jsx)(dm.e, {
            name: um.icon,
            assets: gm
          }), (0, Zm.jsx)(Em, {
            listing: um,
            sku: Qm.sku
          }), (0, Zm.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, Zm.jsx)(Wm, {
              product: Qm,
              count: am,
              isOwn: Dm
            }), null !== um && (0, Zm.jsx)(tm.e, {
              kind: Qm.kind,
              price: um.price
            }), (0, Zm.jsx)(Gm.b, {
              product: Qm,
              inReviewQueue: Fm
            }), (0, Zm.jsx)(im, {
              product: Qm,
              seller: Mm(Qm, Ym, Dm, Fm),
              write: Vm
            })]
          }), void 0 !== Km && (0, Zm.jsx)(wm, {
            product: Qm,
            write: bm ? {
              ...Vm,
              busy: !0
            } : Vm,
            onEdit: bm ? () => {} : Km
          })]
        }), (0, Zm.jsx)(Gm.f, {
          product: Qm
        }), Ym && (0, Zm.jsx)(lm, {
          product: Qm,
          assets: gm,
          write: Vm
        })]
      })
    }))
  },
  10628: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      e: () => Fm
    });
    var am = Qm(1469),
      Xm = Qm(1807),
      Om = Qm(1934),
      nm = Qm(1394),
      gm = Qm(10637),
      Ym = Qm(10607),
      cm = Qm(10316),
      Km = Qm(1375);

    function ym(mm) {
      let {
        product: xm,
        disabled: Qm,
        act: Xm
      } = mm;
      const {
        t: Ym
      } = (0, am.A)(), {
        userContext: ym
      } = (0, nm.d)(), em = (0, cm.p)();
      return (0, Km.jsx)(Om.f, {
        disabled: Qm || em,
        onClick: em ? void 0 : () => {
          Xm((0, gm.w)(ym, xm, !0))
        },
        children: Ym("creatorMonetise:sellAgain")
      })
    }

    function em(mm) {
      let {
        product: xm,
        disabled: Qm,
        asDeveloper: Xm,
        askStop: cm,
        act: em
      } = mm;
      const {
        t: Fm
      } = (0, am.A)(), {
        userContext: bm
      } = (0, nm.d)();
      return (0, Ym.t)(xm, Xm) ? (0, Km.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === xm.status && (0, Km.jsx)(Om.V, {
          disabled: Qm,
          padDestructive: !0,
          onClick: cm,
          children: Fm("creatorMonetise:stop")
        }), (0, Ym.e)(xm, Xm) && (0, Km.jsx)(ym, {
          product: xm,
          disabled: Qm,
          act: em
        }), Xm && (0, Ym.w)(xm) && (0, Km.jsx)(Om.V, {
          disabled: Qm,
          padDestructive: !0,
          onClick: () => {
            em((0, gm.w)(bm, xm, !1))
          },
          children: Fm("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function Fm(mm) {
      let {
        product: xm,
        saving: Qm,
        answer: am,
        act: Om,
        onKeep: Ym
      } = mm;
      const {
        userContext: cm
      } = (0, nm.d)(), {
        confirmText: ym,
        cancelText: em,
        ...Fm
      } = (0, gm.p)(xm, !1);
      return (0, Km.jsx)(Xm.i, {
        close: Ym,
        disablePressBackgroundToClose: Qm,
        className: "CreatorProductEditorStop",
        ...Fm,
        confirm: {
          text: ym,
          loading: Qm,
          onClick: () => {
            Om((0, gm.w)(cm, xm, !1))
          }
        },
        cancel: {
          text: em,
          disabled: Qm,
          onClick: Ym
        },
        footer: am
      })
    }
  },
  10648: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => dm,
      g: () => rm
    });
    Qm(10323);
    var am = Qm(54),
      Xm = Qm(1969),
      Om = Qm(1469),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(10392),
      cm = Qm(1835),
      Km = Qm(1949),
      ym = Qm(1807),
      em = Qm(4998),
      Fm = Qm(1523),
      bm = Qm(1934),
      Vm = Qm(1394),
      Dm = Qm(10141),
      um = Qm(10612),
      Pm = Qm(10378),
      tm = Qm(10653),
      Jm = Qm(10626),
      Am = Qm(1375);
    const Zm = (0, am.memo)((function(mm) {
      let {
        sale: {
          title: xm,
          purchase: Qm,
          priceSuperGems: am,
          undone: Xm
        },
        isOwn: nm
      } = mm;
      const {
        t: Ym,
        selectedLanguage: cm
      } = (0, Om.A)(), Km = (0, Jm.b)(Ym, Qm.buyerName, Qm.byCreator, nm);
      return (0, Am.jsxs)(Fm.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, Am.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, Am.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== xm && void 0 !== xm ? xm : Km
          }), (0, Am.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== xm && (0, Am.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, Am.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: Km
              })
            }), (0, Am.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, tm.b)(cm.code, Qm.at)
            })]
          })]
        }), (0, Am.jsxs)("span", {
          className: gm()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== Xm
          }),
          children: [(0, Am.jsx)(em.l, {}), am.toLocaleString(), null !== Xm && (0, Am.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: Ym(`creatorPayout:reason_${Xm}`)
          })]
        })]
      })
    }));

    function km(mm) {
      var xm;
      let {
        name: Qm,
        isOwn: Xm,
        getPage: nm,
        close: gm
      } = mm;
      const {
        t: em
      } = (0, Om.A)(), {
        isUserContextUpdating: Fm
      } = (0, Vm.d)(), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, Dm.g)((async () => await nm(null)), [nm, um], !Fm, "Failed to load a creator's sales"), [km, om] = (0, am.useState)(!1), [Sm, Tm] = (0, am.useState)(!1), rm = "loaded" === tm.status ? tm.data : null, dm = null !== (xm = null === rm || void 0 === rm ? void 0 : rm.before) && void 0 !== xm ? xm : null;
      return (0, Am.jsx)(ym.i, {
        close: gm,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: Qm
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, Am.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === tm.status && (0, Am.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, Am.jsx)(Km.c, {})
          }), "error" === tm.status && (0, Am.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [em("creatorMonetise:salesOfFailed"), (0, Am.jsx)(bm.f, {
              onClick: () => {
                Pm((mm => mm + 1))
              },
              children: em("general:tryAgain")
            })]
          }), null !== rm && 0 === rm.sales.length && (0, Am.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: em("creatorMonetise:salesOfNone")
          }), void 0 !== (null === rm || void 0 === rm ? void 0 : rm.totals) && rm.sales.length > 0 && (0, Am.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: em(rm.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: rm.totals.sold,
              undone: rm.totals.undone
            })
          }), null !== rm && rm.sales.length > 0 && (0, Am.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: rm.sales.map((mm => (0, Am.jsx)(Zm, {
              sale: mm,
              isOwn: Xm
            }, mm.index)))
          }), null !== dm && (0, Am.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [Sm && (0, Am.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: em("creatorMonetise:salesOfFailed")
            }), (0, Am.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: km,
              onClick: () => {
                var mm;
                mm = dm, om(!0), Tm(!1), nm(mm).then((xm => {
                  Jm((Qm => Qm.before === mm ? {
                    ...Qm,
                    sales: [...Qm.sales, ...xm.sales],
                    before: xm.before
                  } : Qm))
                })).catch((mm => {
                  console.error("Failed to load more of a creator's sales", mm), Tm(!0)
                })).finally((() => {
                  om(!1)
                }))
              },
              children: [em("creatorPayout:showMore", {
                count: Math.min(dm, Ym.A)
              }), (0, Am.jsx)(cm.d, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function om(mm) {
      let {
        schematicId: xm,
        sku: Qm,
        name: Xm,
        isOwn: Om,
        close: nm
      } = mm;
      const {
        userContext: gm
      } = (0, Vm.d)(), Ym = (0, am.useCallback)((mm => (0, Pm.A)(gm, xm, Qm, mm)), [gm, xm, Qm]);
      return (0, Am.jsx)(km, {
        name: Xm,
        isOwn: Om,
        getPage: Ym,
        close: nm
      })
    }

    function Sm(mm) {
      let {
        schematicId: xm,
        name: Qm,
        onSold: Xm,
        close: Om
      } = mm;
      const {
        userContext: nm
      } = (0, Vm.d)(), gm = (0, am.useCallback)((async mm => {
        const Qm = await (0, Pm.j)(nm, xm, mm);
        return null === mm && (Xm(Qm.sold), (0, um.e)(nm, xm, Qm.sold)), {
          sales: Qm.sales.map((mm => {
            var xm;
            return {
              ...mm,
              title: null !== (xm = mm.productName) && void 0 !== xm ? xm : mm.sku
            }
          })),
          before: Qm.before,
          totals: {
            sold: Qm.sold,
            undone: Qm.undone
          }
        }
      }), [nm, xm, Xm]);
      return (0, Am.jsx)(km, {
        name: Qm,
        isOwn: !1,
        getPage: gm,
        close: Om
      })
    }

    function Tm(mm) {
      let {
        count: xm,
        analyticsId: Qm,
        renderPopup: nm
      } = mm;
      const {
        t: gm
      } = (0, Om.A)(), [Ym, cm] = (0, am.useState)(!1);
      return (0, Am.jsxs)(Am.Fragment, {
        children: [null !== xm && (0, Am.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Xm.getAnalyticsClickAttributes)({
            id: Qm
          }),
          onClick: () => {
            cm(!0)
          },
          children: gm("creatorMonetise:rowSales", {
            count: xm
          })
        }), Ym && nm((() => {
          cm(!1)
        }))]
      })
    }

    function rm(mm) {
      let {
        schematicId: xm,
        sku: Qm,
        name: am,
        count: Xm,
        isOwn: Om
      } = mm;
      return (0, Am.jsx)(Tm, {
        count: Xm,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: mm => (0, Am.jsx)(om, {
          schematicId: xm,
          sku: Qm,
          name: am,
          isOwn: Om,
          close: mm
        })
      })
    }

    function dm(mm) {
      let {
        schematicId: xm,
        name: Qm,
        count: Xm
      } = mm;
      const [Om, nm] = (0, am.useState)(Xm);
      return (0, am.useEffect)((() => {
        nm(Xm)
      }), [Xm]), (0, Am.jsx)(Tm, {
        count: Om,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: mm => (0, Am.jsx)(Sm, {
          schematicId: xm,
          name: Qm,
          onSold: nm,
          close: mm
        })
      })
    }
  },
  10662: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      f: () => ym,
      i: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(10607),
      gm = Qm(10618),
      Ym = Qm(10370),
      cm = Qm(1375);

    function Km(mm) {
      let {
        product: xm,
        inReviewQueue: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)();
      return (0, cm.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, nm.j)(xm, Qm).map((mm => (0, cm.jsx)("span", {
          className: Xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
          children: am(`creatorMonetise:badge_${mm}`)
        }, mm)))
      })
    }

    function ym(mm) {
      let {
        product: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return null === xm.rejectionReason ? null : (0, cm.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === xm.rejectionReason ? Qm("creatorMonetise:rejectedNoReason") : Qm("creatorMonetise:rejectedBecause", {
          reason: xm.rejectionReason
        })
      })
    }

    function em(mm) {
      let {
        product: xm,
        action: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)(), Xm = function(mm) {
        return "approved" === mm.status ? null !== mm.draft ? null : (0, nm.p)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, nm.B)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetise:statusLine_rejected" : "disabled" === mm.status ? "product" === mm.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === mm.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(xm), em = (0, nm.B)(xm);
      return (0, cm.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, cm.jsx)(Km, {
          product: xm,
          inReviewQueue: !1
        }), null !== Xm && (0, cm.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [em && (0, cm.jsx)(Ym.e, {
            translationKey: Xm
          }), !em && am(Xm)]
        }), null !== xm.draft && null !== xm.live && (0, cm.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [am("creatorMonetise:sellingNow", {
            name: xm.live.name
          }), (0, cm.jsx)(gm.e, {
            kind: xm.kind,
            price: xm.live.price
          })]
        }), (0, cm.jsx)(ym, {
          product: xm
        }), Qm]
      })
    }
  },
  10370: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    Qm(10323);
    var am = Qm(1469),
      Xm = Qm(2317),
      Om = Qm(10316),
      nm = Qm(1375);
    const gm = "help@bloxd.io";

    function Ym(mm) {
      let {
        translationKey: xm
      } = mm;
      const {
        t: Qm
      } = (0, am.A)(), Ym = (0, Om.p)(), [cm, Km] = (0, Xm.d)(Qm, xm, "email");
      return (0, nm.jsxs)(nm.Fragment, {
        children: [cm, Ym && (0, nm.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: gm
        }), !Ym && (0, nm.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${gm}`,
          children: gm
        }), Km]
      })
    }
  },
  10612: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      g: () => em
    });
    var am = Qm(54),
      Xm = Qm(10392),
      Om = Qm(1394),
      nm = Qm(10378);
    const gm = 3e4,
      Ym = 3e5;

    function cm(mm) {
      const xm = [];
      for (let Qm = 0; Qm < mm.length; Qm += Xm.d) xm.push(mm.slice(Qm, Qm + Xm.d));
      return xm
    }
    const Km = new WeakMap;
    async function ym(mm, xm, Qm) {
      var am, Xm;
      const Om = Km.get(mm),
        nm = await (null === Om || void 0 === Om || null === (am = Om.get(xm)) || void 0 === am ? void 0 : am.answer);
      (null === nm || void 0 === nm || null === (Xm = nm.get(xm)) || void 0 === Xm ? void 0 : Xm.sold) !== Qm && (null === Om || void 0 === Om || Om.delete(xm))
    }

    function em(mm) {
      const {
        userContext: xm
      } = (0, Om.d)(), [Qm, Xm] = (0, am.useState)(new Map), [ym, em] = (0, am.useState)(new Map), Fm = mm.map((mm => {
        let {
          schematicId: xm
        } = mm;
        return xm
      })).join(",");
      return (0, am.useEffect)((() => {
        if ("" === Fm) return;
        const mm = Fm.split(",");
        let Qm = !1;
        for (const gm of function(mm, xm) {
            var Qm;
            const am = Date.now(),
              Xm = null !== (Qm = Km.get(mm)) && void 0 !== Qm ? Qm : new Map;
            Km.set(mm, Xm);
            const Om = async xm => {
              const Qm = new Map;
              try {
                for (const am of await (0, nm.n)(mm, xm)) Qm.set(am.schematicId, am)
              } catch (am) {
                console.error("Failed to load games' sales counts", am)
              }
              for (const mm of xm) Qm.has(mm) || Xm.delete(mm);
              return Qm
            }, gm = xm.filter((mm => {
              var xm, Qm;
              return am - (null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.readAt) && void 0 !== xm ? xm : -1 / 0) >= Ym
            }));
            for (const nm of cm(gm)) {
              const mm = Om(nm);
              for (const xm of nm) Xm.set(xm, {
                readAt: am,
                answer: mm
              })
            }
            return [...new Set(xm.map((mm => Xm.get(mm).answer)))]
          }(xm, mm)) gm.then((mm => {
          Qm || Xm((xm => new Map([...xm, ...mm])))
        }));
        const am = () => {
          (async function(mm, xm) {
            const Qm = await Promise.all(cm(xm).map((xm => (0, nm.k)(mm, xm))));
            return new Map(Qm.flat().map((mm => {
              let {
                schematicId: xm,
                players: Qm
              } = mm;
              return [xm, Qm]
            })))
          })(xm, mm).then((mm => {
            Qm || em(mm)
          })).catch((mm => {
            console.error("Failed to load games' live players", mm)
          }))
        };
        am();
        const Om = setInterval(am, gm);
        return () => {
          Qm = !0, clearInterval(Om)
        }
      }), [xm, Fm]), mm => {
        var xm, am;
        return {
          counts: null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : null,
          players: null !== (am = ym.get(mm)) && void 0 !== am ? am : null
        }
      }
    }
  },
  10637: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      f: () => em,
      g: () => Km,
      i: () => bm,
      m: () => Ym,
      p: () => Fm,
      q: () => cm,
      u: () => ym,
      w: () => gm
    });
    var am = Qm(1805),
      Xm = Qm(10401),
      Om = Qm(10378);
    async function nm(mm, xm, Qm) {
      try {
        const mm = await Qm();
        return "saved" === mm.outcome ? {
          product: mm.product,
          problemKey: null
        } : "deleted" === mm.outcome || "conflict" === mm.outcome && null === mm.product ? {
          deleted: xm
        } : {
          product: "conflict" === mm.outcome ? mm.product : null,
          problemKey: (0, Xm.o)(mm, !1).key
        }
      } catch (am) {
        return console.error(`Failed to ${mm} a creator product`, am), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function gm(mm, xm, Qm) {
      return await nm("turn on or off", xm, (() => (0, Om.E)(mm, {
        schematicId: xm.schematicId,
        sku: xm.sku,
        enabled: Qm,
        expectedVersion: xm.version
      })))
    }
    async function Ym(mm, xm) {
      return await nm("delete", xm, (() => (0, Om.d)(mm, {
        schematicId: xm.schematicId,
        sku: xm.sku,
        expectedVersion: xm.version,
        submittedAt: xm.submittedAt,
        reviewedAt: xm.reviewedAt
      })))
    }
    async function cm(mm, xm, Qm) {
      return await nm("resubmit", xm, (() => (0, Om.G)(mm, {
        schematicId: xm.schematicId,
        sku: xm.sku,
        kind: xm.kind,
        listing: Qm,
        expectedVersion: xm.version
      })))
    }
    async function Km(mm) {
      var xm, Qm;
      return !0 === await am.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (xm = null === (Qm = mm.draft) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : mm.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function ym(mm, xm, Qm, am) {
      return await nm(Qm, xm, (() => (0, Om.D)(mm, {
        schematicId: xm.schematicId,
        sku: xm.sku,
        decision: Qm,
        reason: am,
        expectedVersion: xm.version,
        submittedAt: xm.submittedAt
      })))
    }
    async function em(mm) {
      var xm, Qm;
      const Xm = await am.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (xm = null === (Qm = mm.draft) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : mm.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Xm && "submit" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) ? Xm.value.trim() : null
    }

    function Fm(mm, xm) {
      var Qm, am;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${xm?"stopLineDev":"stopLine"}_${mm.kind}`,
        textOpts: {
          title: {
            name: null !== (Qm = null === (am = mm.live) || void 0 === am ? void 0 : am.name) && void 0 !== Qm ? Qm : mm.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function bm(mm) {
      return !0 === await am.NotificationProvider.showPromptPopup(Fm(mm, !0)).getResult()
    }

    function Vm(mm) {
      am.NotificationProvider.showAlertPopup({
        title: mm
      })
    }
  },
  10401: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em,
      d: () => gm,
      g: () => Dm,
      h: () => Vm,
      l: () => cm,
      n: () => Fm,
      o: () => Jm,
      q: () => Pm,
      t: () => um,
      v: () => Km
    });
    var am = Qm(10392),
      Xm = Qm(10417),
      Om = Qm(10408),
      nm = Qm(10607);
    const gm = {
        nameMax: am.u,
        descriptionMax: am.l,
        productMin: am.y.product.min.toLocaleString(),
        productMax: am.y.product.max.toLocaleString(),
        membershipMin: am.y.membership.min,
        membershipMax: am.y.membership.max,
        skusMax: am.s,
        pendingMax: am.m
      },
      Ym = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function cm(mm, xm) {
      var Qm;
      return null !== (Qm = (0, Om.m)(xm)) && void 0 !== Qm ? Qm : Ym[mm]
    }

    function Km(mm) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Ym[mm],
        price: String(am.y[mm].min)
      }
    }

    function ym(mm) {
      var xm;
      return null !== (xm = mm.draft) && void 0 !== xm ? xm : mm.live
    }

    function em(mm) {
      const xm = ym(mm);
      return null === xm ? {
        ...Km(mm.kind),
        sku: mm.sku
      } : {
        sku: mm.sku,
        name: xm.name,
        description: xm.description,
        icon: xm.icon,
        price: String(xm.price)
      }
    }

    function Fm(mm) {
      return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, am.z).replace(/_+$/, "")
    }

    function bm(mm) {
      const xm = mm.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(xm) ? Number(xm.replace(/[,.']/g, "")) : NaN
    }

    function Vm(mm) {
      return {
        name: mm.name.trim(),
        description: mm.description.trim(),
        icon: mm.icon,
        price: bm(mm.price)
      }
    }

    function Dm(mm, xm, Qm) {
      const Om = {};
      null !== Qm && ((0, am.C)(xm.sku) ? Qm.some((mm => mm.sku === xm.sku)) && (Om.sku = "creatorMonetise:skuTaken") : Om.sku = "" === xm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const nm = xm.name.trim();
      "" === nm ? Om.name = "creatorMonetise:nameMissing" : nm.length > am.u && (Om.name = "creatorMonetise:nameTooLong"), xm.description.trim().length > am.l && (Om.description = "creatorMonetise:descriptionTooLong");
      const {
        min: gm,
        max: Ym
      } = am.y[mm], cm = bm(xm.price);
      return cm >= gm && cm <= Ym || (Om.price = `creatorMonetise:priceRange_${mm}`), (0, Xm.k)(xm.icon) || (Om.icon = "creatorMonetise:iconMissing"), Om
    }

    function um(mm, xm) {
      const Qm = ym(mm);
      return null !== Qm && 0 === (0, nm.g)(Qm, xm).length
    }

    function Pm(mm, xm) {
      return null !== mm && um(mm, Vm(xm))
    }

    function tm(mm) {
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

    function Jm(mm, xm) {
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
      return "conflict" === mm.outcome && xm ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: tm(mm)
      }
    }
  },
  10383: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      f: () => Xm
    });
    var am = Qm(10392);

    function Xm(mm, xm) {
      return mm.some((mm => mm.sku === xm.sku)) ? mm.map((mm => mm.sku === xm.sku ? xm : mm)) : [...mm, xm]
    }

    function Om(mm) {
      return mm.reduce(((mm, xm) => mm + xm.products.filter(am.h).length), 0)
    }
  },
  10408: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => Vm,
      h: () => gm,
      j: () => Ym,
      m: () => um
    });
    var am = Qm(10417),
      Xm = Qm(10422),
      Om = Qm(10237);
    const nm = 120;

    function gm(mm) {
      return mm.replace(/-/g, " ")
    }

    function Ym(mm) {
      return gm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function cm(mm, xm) {
      const Qm = [
        [],
        [],
        []
      ];
      for (const am of mm) {
        const mm = gm(am.toLowerCase()),
          Xm = mm.indexOf(xm); - 1 !== Xm && Qm[mm === xm ? 0 : 0 === Xm || " " === mm[Xm - 1] ? 1 : 2].push(am)
      }
      return Qm
    }

    function Km(mm, xm) {
      if ("" === xm) {
        const xm = "items" === mm ? (0, am.b)() : Xm.f;
        return {
          shown: "items" === mm ? xm.slice(0, nm) : xm,
          total: xm.length
        }
      }
      const Qm = cm((0, am.b)(), xm),
        Om = cm(Xm.f, xm),
        gm = [];
      let Ym = nm;
      for (let am = 0; am < Qm.length; am++) {
        const mm = Qm[am].slice(0, Ym);
        Ym -= mm.length, gm.push(...Om[am], ...mm)
      }
      return {
        shown: gm,
        total: Qm.flat().length + Om.flat().length
      }
    }

    function ym(mm) {
      return Ym(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const em = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function Fm(mm) {
      const xm = new Map;
      for (const Qm of mm) {
        const mm = ym(Qm).join(" ");
        xm.has(mm) || xm.set(mm, Qm)
      }
      return xm
    }
    let bm = null;

    function Vm() {
      return bm ??= {
        items: Fm((0, am.b)()),
        symbols: Fm(Xm.f.filter((mm => em.has(mm))))
      }, bm
    }

    function Dm(mm, xm) {
      for (let Qm = mm.length; Qm > 0; Qm--)
        for (let am = mm.length - Qm; am >= 0; am--) {
          const Xm = mm.slice(am, am + Qm),
            nm = Xm[Qm - 1];
          for (const mm of new Set([(0, Om.l)(nm), nm])) {
            const Qm = xm.get([...Xm.slice(0, -1), mm].join(" "));
            if (void 0 !== Qm) return Qm
          }
        }
    }

    function um(mm) {
      var xm, Qm;
      const {
        items: am,
        symbols: Xm
      } = Vm(), Om = ym(mm);
      return null !== (xm = null !== (Qm = Dm(Om, am)) && void 0 !== Qm ? Qm : Dm(Om, Xm)) && void 0 !== xm ? xm : null
    }
  },
  10607: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Ym,
      D: () => Fm,
      e: () => cm,
      g: () => Vm,
      j: () => Xm,
      n: () => ym,
      p: () => Om,
      t: () => Km,
      w: () => gm,
      x: () => nm
    });
    var am = Qm(10392);

    function Xm(mm, xm) {
      const Qm = [];
      return "disabled" === mm.status ? Qm.push(mm.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === mm.status || "pendingReview" === mm.status && !xm) && Qm.push(mm.status), null === mm.draft || null === mm.live || xm ? Om(mm) && Qm.push("changeRejected") : Qm.push("changePending"), Qm
    }

    function Om(mm) {
      return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
    }

    function nm(mm) {
      return null !== mm.rejectionReason
    }

    function gm(mm) {
      return "disabled" === mm.status && !mm.disabledByDeveloper
    }

    function Ym(mm) {
      return "disabled" === mm.status && mm.disabledByDeveloper
    }

    function cm(mm, xm) {
      return xm ? Ym(mm) : gm(mm)
    }

    function Km(mm, xm) {
      return "approved" === mm.status || cm(mm, xm) || xm && gm(mm)
    }

    function ym(mm) {
      return (0, am.h)(mm) || Km(mm, !0)
    }
    const em = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function Fm(mm) {
      return [...mm].sort(((mm, xm) => {
        const Qm = nm(mm) ? 0 : 1,
          Xm = nm(xm) ? 0 : 1,
          Om = (0, am.h)(mm) ? 0 : 1,
          gm = (0, am.h)(xm) ? 0 : 1;
        return Qm - Xm || em[mm.status] - em[xm.status] || Om - gm || (mm.sku < xm.sku ? -1 : mm.sku > xm.sku ? 1 : 0)
      }))
    }
    const bm = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Vm(mm, xm) {
      return bm.filter((Qm => mm[Qm] !== xm[Qm]))
    }
  },
  10378: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Dm,
      D: () => ym,
      E: () => cm,
      G: () => Ym,
      H: () => km,
      J: () => om,
      K: () => Am,
      L: () => bm,
      d: () => Km,
      g: () => Zm,
      j: () => Pm,
      k: () => Jm,
      n: () => tm,
      p: () => Vm,
      t: () => em,
      w: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(1394),
      nm = Qm(10141),
      gm = Qm(10383);
    async function Ym(mm, xm) {
      return await Xm.b.makeSocialApiRequest("/social/creator-products/upsert", mm, xm)
    }
    async function cm(mm, xm) {
      return await Xm.b.makeSocialApiRequest("/social/creator-products/set-enabled", mm, xm)
    }
    async function Km(mm, xm) {
      return await Xm.b.makeSocialApiRequest("/social/creator-products/delete", mm, xm)
    }
    async function ym(mm, xm) {
      return await Xm.b.makeSocialApiRequest("/social/creator-products/review", mm, xm)
    }
    async function em(mm, xm) {
      const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/review-queue", mm, {
        cursor: xm
      }, {
        retries: 2
      });
      if ("ok" !== Qm.outcome) throw new Error(`Creator product review queue answered ${Qm.outcome}`);
      return {
        items: Qm.items,
        cursor: Qm.cursor
      }
    }
    async function Fm(mm, xm, Qm) {
      const am = await Xm.b.makeSocialApiRequest("/social/creator-products/on-sale", mm, void 0 === Qm ? {
        cursor: xm
      } : {
        cursor: xm,
        schematicId: Qm
      }, {
        retries: 2
      });
      if ("ok" !== am.outcome) throw new Error(`Creator products on sale answered ${am.outcome}`);
      return {
        items: am.items,
        gamesWithMore: am.gamesWithMore,
        cursor: am.cursor
      }
    }

    function bm(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, Om.d)();
      return (0, nm.f)((async () => {
        const Qm = await Xm.b.makeSocialApiRequest("/social/creator-sales/summary", xm, {
          schematicId: mm
        }, {
          retries: 2
        });
        if ("ok" !== Qm.outcome) throw new Error(`Creator sales summary answered ${Qm.outcome}`);
        return Qm.summary
      }), [xm, mm], !Qm, "Failed to load creator sales")
    }
    async function Vm(mm, xm, Qm) {
      const am = await Xm.b.makeSocialApiRequest("/social/creator-sales/members", mm, {
        schematicId: xm,
        sku: Qm
      }, {
        retries: 2
      });
      if ("ok" !== am.outcome) throw new Error(`Creator membership members answered ${am.outcome}`);
      return am.members
    }
    async function Dm(mm, xm, Qm, am) {
      const Om = await Xm.b.makeSocialApiRequest("/social/creator-sales/of-sku", mm, {
        schematicId: xm,
        sku: Qm,
        before: am
      }, {
        retries: 2
      });
      if ("ok" !== Om.outcome) throw new Error(`Creator sku sales answered ${Om.outcome}`);
      return Om.page
    }
    async function um(mm, xm, Qm, am) {
      const Om = await Xm.b.makeSocialApiRequest(xm, mm, Qm, {
        retries: am
      });
      if ("ok" !== Om.outcome) throw new Error(`${xm} answered ${Om.outcome}`);
      return Om
    }
    async function Pm(mm, xm, Qm) {
      return (await um(mm, "/social/creator-sales/of-game", {
        schematicId: xm,
        before: Qm
      }, 2)).page
    }
    async function tm(mm, xm) {
      return (await um(mm, "/social/creator-sales/counts", {
        schematicIds: xm
      }, 2)).games
    }
    async function Jm(mm, xm) {
      return (await um(mm, "/social/creator-products/live-players", {
        schematicIds: xm
      }, 0)).games
    }

    function Am(mm, xm) {
      const {
        userContext: Qm,
        isUserContextUpdating: am
      } = (0, Om.d)();
      return (0, nm.f)((async () => {
        const xm = await Xm.b.makeSocialApiRequest("/social/creator-payout/progress", Qm, void 0 === mm ? {} : {
          ownerDbId: mm
        }, {
          retries: 2
        });
        if ("ok" !== xm.outcome) throw new Error(`Creator payout progress answered ${xm.outcome}`);
        return xm.progress
      }), [Qm, mm], xm && !am, "Failed to load creator payout progress")
    }
    async function Zm(mm, xm) {
      const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/list", mm, {
        schematicId: xm
      }, {
        retries: 2
      });
      if ("ok" !== Qm.outcome) throw new Error(`Creator products answered ${Qm.outcome}`);
      return {
        schematicId: xm,
        ownerDbId: Qm.ownerDbId,
        products: Qm.products
      }
    }

    function km(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, Om.d)(), [Xm, Ym] = (0, nm.g)((async () => await Zm(xm, mm)), [xm, mm], !Qm, "Failed to load creator products", {
        keepOnReload: xm => xm.schematicId === mm
      });
      return {
        state: Xm,
        onProduct: (0, am.useCallback)((mm => {
          Ym((xm => ({
            ...xm,
            products: (0, gm.f)(xm.products, mm)
          })))
        }), [Ym]),
        onDeleted: (0, am.useCallback)((mm => {
          Ym((xm => {
            const Qm = xm.products.filter((xm => xm.sku !== mm.sku));
            return {
              ...xm,
              products: Qm
            }
          }))
        }), [Ym])
      }
    }

    function om(mm, xm) {
      const {
        userContext: Qm,
        isUserContextUpdating: Ym
      } = (0, Om.d)(), [cm, Km] = (0, nm.g)((async () => await async function(mm, xm) {
        const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/games", mm, void 0 === xm ? {} : {
          ownerDbId: xm
        }, {
          retries: 2
        });
        if ("ok" !== Qm.outcome) throw new Error(`Creator product games answered ${Qm.outcome}`);
        return Qm.games
      }(Qm, mm)), [Qm, mm], xm && !Ym, "Failed to load creator products");
      return {
        state: cm,
        onProduct: (0, am.useCallback)((mm => {
          Km((xm => xm.map((xm => xm.schematicId !== mm.schematicId ? xm : {
            ...xm,
            products: (0, gm.f)(xm.products, mm)
          }))))
        }), [Km])
      }
    }
  },
  10653: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(1469);

    function Xm(mm, xm) {
      const Qm = new Date(xm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, am.f)(mm, "creatorPayout:salesTitle", xm, {
        day: "numeric",
        month: "short",
        year: Qm,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10626: (mm, xm, Qm) => {
    function am(mm, xm, Qm, am) {
      return Qm && am ? mm("creatorPayout:buyerYou") : null !== xm && void 0 !== xm ? xm : mm("creatorPayout:buyerDeleted")
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  8555: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(54);
    let Xm = null;

    function Om() {
      const [mm, xm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        let mm = !1;
        return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(39), Qm.e(180)]).then((() => Qm(43434))), Xm.then((Qm => {
          mm || xm(Qm)
        }), (mm => {
          console.error("Could not load the default textures", mm), Xm = null
        })), () => {
          mm = !0
        }
      }), []), mm
    }
  },
  10431: (mm, xm, Qm) => {
    function am(mm) {
      let xm = Om[mm];
      const Qm = mm.split(" ");
      if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
        const mm = Qm.join(" "),
          am = Xm[mm];
        am && (xm = am)
      }
      return xm
    }
    Qm.d(xm, {
      e: () => Om,
      f: () => am
    });
    const Xm = {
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
      Om = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
  10417: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Dm,
      c: () => um,
      g: () => bm,
      h: () => ym,
      k: () => em
    });
    var am = Qm(10422),
      Xm = Qm(10439),
      Om = Qm(10431),
      nm = Qm(123);
    const gm = new Set(["Air", "Unloaded", "temp"]),
      Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      cm = new Set(am.f);

    function Km(mm) {
      var xm;
      return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
    }

    function ym(mm) {
      return cm.has(mm)
    }

    function em(mm) {
      return Km(mm) || ym(mm)
    }
    const Fm = ["SuperGem", "MemberCore"];

    function bm(mm) {
      return Fm.includes(mm)
    }
    let Vm = null;

    function Dm() {
      return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
    }

    function um(mm) {
      var xm, Qm;
      return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
    }
  },
  10392: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => bm,
      C: () => Om,
      c: () => Fm,
      d: () => Vm,
      h: () => em,
      l: () => gm,
      m: () => ym,
      q: () => cm,
      s: () => Km,
      u: () => nm,
      y: () => Ym,
      z: () => am
    });
    const am = 32,
      Xm = new RegExp(`^[a-z0-9_]{1,${am}}$`);

    function Om(mm) {
      return "string" === typeof mm && Xm.test(mm)
    }
    const nm = 40,
      gm = 200,
      Ym = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      cm = {
        product: 30,
        membership: 5
      },
      Km = 100,
      ym = 20;

    function em(mm) {
      return void 0 !== mm.draft && null !== mm.draft && "rejected" !== mm.status
    }

    function Fm(mm) {
      return void 0 === mm.live || null === mm.live
    }
    const bm = 50,
      Vm = 50
  },
  10422: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      f: () => Xm
    });
    const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10575: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => Om
    });
    var am = Qm(10480);
    const Xm = "Air",
      Om = new am.g(Xm, 0, "", (0, am.n)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);