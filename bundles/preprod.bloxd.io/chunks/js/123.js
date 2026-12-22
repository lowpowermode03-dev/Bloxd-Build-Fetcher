export const id = 123;
export const ids = [123];
export const modules = {
  9685: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(1424),
      ck = Gk(1922),
      xk = Gk(1762),
      Hk = Gk(1913),
      Jk = Gk(7970),
      dk = Gk(1355),
      Zk = Gk(7884),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        close: mk,
        mode: Gk
      } = kk;
      const {
        t: Mk,
        selectedLanguage: nk
      } = (0, hk.F)(), {
        userContext: ek
      } = (0, dk.b)(), [Xk, Uk] = (0, Qk.useState)(null), [gk, lk] = (0, Qk.useState)(0), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(!1), [Pk, Lk] = (0, Qk.useState)(null), ik = "ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) ? Xk.agreement.version : null, Ik = null !== ik && ik === pk, Tk = "read" !== Gk.kind || null !== ik && ik !== Gk.accepted.version ? null : Gk.accepted, vk = (0, Qk.useCallback)((() => {
        qk(ik)
      }), [ik]), Sk = () => {
        lk((kk => kk + 1))
      }, uk = "refused" === (null === Pk || void 0 === Pk ? void 0 : Pk.kind) ? "ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (Xk.agreement.version === Pk.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Pk && "creatorMonetise:acceptFailed";
      (0, Qk.useEffect)((() => {
        let kk = !0;
        return Uk(null), Zk.e.load(ek).then((mk => {
          kk && Uk(mk)
        })).catch((() => {
          kk && Uk({
            outcome: "failed"
          })
        })), () => {
          kk = !1
        }
      }), [ek, gk]);
      return (0, jk.jsxs)(xk.i, {
        close: mk,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: Tk ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: Tk ? {
          subtitle: {
            date: (0, hk.e)(nk.code, "creatorMonetise:agreementAcceptedOn", Tk.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== Tk,
        confirm: Tk ? void 0 : {
          text: Ik ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Ik || Ck,
          loading: Ck,
          onClick: () => {
            "ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (Rk(!0), Lk(null), (0, Zk.b)(ek, Xk.agreement.version).then((kk => {
              if ("accepted" === kk.outcome) {
                var Qk;
                if ("accept" === Gk.kind) null === (Qk = Gk.onAccepted) || void 0 === Qk || Qk.call(Gk);
                mk()
              } else "refused" === kk.outcome ? (Lk({
                kind: "refused",
                version: Xk.agreement.version
              }), Rk(!1), Sk()) : (Lk({
                kind: "failed"
              }), Rk(!1));
              "failed" !== kk.outcome && Zk.j.answered(ek, kk.status)
            })).catch((kk => {
              console.error("Failed to accept the creator agreement", kk), Lk({
                kind: "failed"
              }), Rk(!1)
            })))
          }
        },
        cancel: Tk ? void 0 : {
          text: "general:cancel",
          onClick: mk
        },
        footer: uk && (0, jk.jsx)("div", {
          className: "CreatorAgreementError",
          children: Mk(uk)
        }),
        children: ["ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (0, jk.jsx)(Jk.c, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: vk,
          children: Xk.agreement.sections.map((kk => {
            let {
              title: mk,
              paragraphs: Gk
            } = kk;
            return (0, jk.jsxs)("section", {
              children: [(0, jk.jsx)("h3", {
                children: mk
              }), Gk.map(((kk, mk) => (0, jk.jsx)("p", {
                children: kk
              }, mk)))]
            }, mk)
          }))
        }), "ok" !== (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (0, jk.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Xk && (0, jk.jsx)(ck.b, {}), "refused" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && Mk("creatorMonetise:acceptRefused"), "failed" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (0, jk.jsxs)(jk.Fragment, {
            children: [Mk("creatorMonetise:agreementFailed"), (0, jk.jsx)(Hk.d, {
              padDefaultFocus: !0,
              onClick: Sk,
              children: Mk("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  9692: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    Gk(9701);
    var Qk = Gk(1424),
      hk = Gk(9703),
      ck = Gk(1322);

    function xk(kk, mk, Gk) {
      return "deletionPending" === Gk.reason ? kk("creatorMonetise:heldDeletionPending") : null === Gk.until ? kk("creatorMonetise:heldBanned") : kk("creatorMonetise:heldBannedUntil", {
        date: (0, Qk.e)(mk, "creatorMonetise:heldBannedUntil", Gk.until, {
          dateStyle: "medium"
        })
      })
    }

    function Hk(kk) {
      let {
        status: mk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Hk
      } = (0, Qk.F)();
      return null === mk.revokedAt && null !== mk.hold ? (0, ck.jsx)("div", {
        className: "StudioPageMessage",
        children: xk(Gk, Hk.code, mk.hold)
      }) : (null === mk.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", mk.dbId), (0, ck.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, ck.jsx)(hk.b, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  9947: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(9736),
      ck = Gk(1807),
      xk = Gk(2777),
      Hk = Gk(1322);
    const Jk = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        name: Gk,
        assets: Jk
      } = kk;
      const dk = (0, hk.j)(Gk),
        Zk = dk ? null : null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.getItemIconUrl(Gk)) && void 0 !== mk ? mk : null,
        jk = (0, hk.f)(Gk),
        [Mk, nk] = (0, Qk.useState)(null),
        ek = null !== Zk && Zk !== Mk ? Zk : null,
        Xk = () => {
          console.warn(`Creator product icon: could not load ${Gk}'s texture`), nk(ek)
        };
      return (0, Hk.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [dk && (0, Hk.jsx)(ck.c, {
          name: Gk
        }), null !== ek && null !== jk && (0, Hk.jsx)(xk.b, {
          url: ek,
          colour: `rgb(${jk.join(", ")})`,
          alt: "",
          onError: Xk
        }), null !== ek && null === jk && (0, Hk.jsx)("img", {
          src: ek,
          alt: "",
          loading: "lazy",
          onError: Xk
        })]
      })
    }))
  },
  9954: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => xk
    });
    var Qk = Gk(4204),
      hk = Gk(1322);

    function ck(kk) {
      let {
        kind: mk
      } = kk;
      return "product" === mk ? (0, hk.jsx)(Qk.g, {}) : (0, hk.jsx)(Qk.e, {})
    }

    function xk(kk) {
      let {
        kind: mk,
        price: Gk
      } = kk;
      return (0, hk.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, hk.jsx)(ck, {
          kind: mk
        }), Gk.toLocaleString()]
      })
    }
  },
  9930: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Tk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(9720),
      Hk = Gk(1424),
      Jk = Gk(1807),
      dk = Gk(1500),
      Zk = Gk(1913),
      jk = Gk(1355),
      Mk = Gk(9933),
      nk = Gk(9947),
      ek = Gk(9954),
      Xk = Gk(9957),
      Uk = Gk(9939),
      gk = Gk(9913);
    var lk = Gk(1322);

    function pk(kk) {
      var mk;
      let {
        listing: Gk,
        sku: Qk
      } = kk;
      const {
        t: hk
      } = (0, Hk.F)();
      return (0, lk.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, lk.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : Qk
        }), null !== Gk && "" !== Gk.description && (0, lk.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Gk.description
        }), (0, lk.jsx)("div", {
          className: "CreatorProductRowSku",
          children: hk("creatorMonetise:skuShort", {
            sku: Qk
          })
        })]
      })
    }

    function qk(kk) {
      let {
        field: mk,
        kind: Gk,
        draft: Qk,
        assets: hk
      } = kk;
      const {
        t: ck
      } = (0, Hk.F)();
      switch (mk) {
        case "name":
          return (0, lk.jsx)(lk.Fragment, {
            children: Qk.name
          });
        case "description":
          return (0, lk.jsx)(lk.Fragment, {
            children: "" === Qk.description ? ck("creatorMonetise:devNoDescription") : Qk.description
          });
        case "icon":
          return (0, lk.jsx)(nk.d, {
            name: Qk.icon,
            assets: hk
          });
        case "price":
          return (0, lk.jsx)(ek.f, {
            kind: Gk,
            price: Qk.price
          })
      }
    }

    function Ck(kk) {
      let {
        kind: mk,
        live: Gk,
        draft: Qk,
        assets: hk
      } = kk;
      const {
        t: xk
      } = (0, Hk.F)();
      return (0, lk.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, gk.i)(Gk, Qk).map((kk => (0, lk.jsxs)(ck.Fragment, {
          children: [(0, lk.jsx)("dt", {
            children: xk(`creatorMonetise:devNew_${kk}`)
          }), (0, lk.jsx)("dd", {
            children: (0, lk.jsx)(qk, {
              field: kk,
              kind: mk,
              draft: Qk,
              assets: hk
            })
          })]
        }, kk)))
      })
    }

    function Rk(kk) {
      let {
        product: mk,
        assets: Gk,
        write: Qk
      } = kk;
      const {
        t: hk
      } = (0, Hk.F)(), {
        userContext: ck
      } = (0, jk.b)(), {
        busy: dk,
        asking: Mk,
        act: nk,
        ask: ek
      } = Qk;
      return (0, xk.e)(mk) ? (0, lk.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== mk.draft && null !== mk.live && (0, lk.jsx)(Ck, {
          kind: mk.kind,
          live: mk.live,
          draft: mk.draft,
          assets: Gk
        }), (0, lk.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, lk.jsxs)(Zk.k, {
            loading: dk,
            disabled: Mk,
            onClick: () => {
              nk((0, Uk.v)(ck, mk, "approve"))
            },
            children: [(0, lk.jsx)(Jk.c, {
              name: "check"
            }), hk("creatorMonetise:approve")]
          }), (0, lk.jsxs)(Zk.S, {
            disabled: dk || Mk,
            onClick: () => {
              ek((0, Uk.h)(mk), (kk => {
                null !== kk && nk((0, Uk.v)(ck, mk, "reject", kk))
              }))
            },
            children: [(0, lk.jsx)(Jk.c, {
              name: "xmark"
            }), hk("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function Pk(kk, mk, Gk, Qk) {
      return !mk || Qk || Gk && !kk.disabledByDeveloper ? Gk && (0, gk.e)(kk, !1) ? "owner" : null : "developer"
    }

    function Lk(kk) {
      let {
        product: mk,
        seller: Gk,
        write: Qk
      } = kk;
      const {
        userContext: hk
      } = (0, jk.b)(), {
        busy: ck,
        asking: xk,
        act: Hk,
        ask: Jk
      } = Qk;
      return null === Gk ? null : (0, lk.jsx)(Mk.b, {
        product: mk,
        disabled: ck || xk,
        asDeveloper: "developer" === Gk,
        askStop: () => {
          Jk((0, Uk.m)(mk), (kk => {
            kk && Hk((0, Uk.w)(hk, mk, !1))
          }))
        },
        act: Hk
      })
    }

    function ik(kk) {
      let {
        product: mk,
        write: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Hk.F)(), {
        userContext: hk
      } = (0, jk.b)(), {
        busy: ck,
        asking: xk,
        act: dk,
        ask: Mk
      } = Gk;
      return (0, lk.jsxs)(Zk.V, {
        disabled: ck || xk,
        padDestructive: !0,
        onClick: () => {
          Mk((0, Uk.i)(mk), (kk => {
            kk && dk((0, Uk.p)(hk, mk))
          }))
        },
        children: [(0, lk.jsx)(Jk.c, {
          name: "trash-can"
        }), Qk("general:delete")]
      })
    }

    function Ik(kk) {
      let {
        product: mk,
        count: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Hk.F)();
      if (null === Gk || null === mk.live) return null;
      const hk = 1 === Gk ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other",
        ck = "membership" === mk.kind ? hk : "creatorMonetise:rowSales";
      return (0, lk.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Qk(ck, {
          count: Gk
        })
      })
    }
    const Tk = (0, ck.memo)((function(kk) {
      var mk;
      let {
        product: Gk,
        count: Qk,
        assets: jk,
        isDeveloper: Mk,
        onEdit: gk,
        onProduct: qk,
        onDeleted: Ck,
        inReviewQueue: Tk = !1
      } = kk;
      const {
        t: vk
      } = (0, Hk.F)(), Sk = function(kk, mk) {
        const [Gk, Qk] = (0, ck.useState)(!1), [hk, xk] = (0, ck.useState)(!1);
        return {
          busy: Gk,
          asking: hk,
          act: Gk => {
            Qk(!0), Gk.then((Gk => {
              if (Qk(!1), "deleted" in Gk) return void mk(Gk.deleted);
              const {
                product: hk,
                problemKey: ck
              } = Gk;
              null !== hk && kk(hk), null !== ck && (0, Uk.e)(ck)
            }))
          },
          ask: (kk, mk) => {
            xk(!0), kk.then((kk => {
              xk(!1), mk(kk)
            }))
          }
        }
      }(qk, Ck), uk = null !== (mk = Gk.live) && void 0 !== mk ? mk : Gk.draft;
      return (0, lk.jsxs)(dk.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: hk()("CreatorProductRow", {
          CreatorProductRowReviewing: Mk && (0, xk.e)(Gk)
        }),
        children: [(0, lk.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== uk && (0, lk.jsx)(nk.d, {
            name: uk.icon,
            assets: jk
          }), (0, lk.jsx)(pk, {
            listing: uk,
            sku: Gk.sku
          }), (0, lk.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, lk.jsx)(Ik, {
              product: Gk,
              count: Qk
            }), null !== uk && (0, lk.jsx)(ek.f, {
              kind: Gk.kind,
              price: uk.price
            }), (0, lk.jsx)(Xk.d, {
              product: Gk,
              inReviewQueue: Tk
            }), (0, lk.jsx)(Lk, {
              product: Gk,
              seller: Pk(Gk, Mk, void 0 !== gk, Tk),
              write: Sk
            })]
          }), void 0 !== gk && (0, lk.jsxs)("div", {
            className: "CreatorProductRowOwner",
            children: [(0, xk.d)(Gk) && (0, lk.jsx)(ik, {
              product: Gk,
              write: Sk
            }), (0, lk.jsxs)(Zk.ab, {
              onClick: () => {
                gk(Gk.sku)
              },
              children: [(0, lk.jsx)(Jk.c, {
                name: "pen"
              }), vk("general:edit")]
            })]
          })]
        }), (0, lk.jsx)(Xk.h, {
          product: Gk
        }), Mk && (0, lk.jsx)(Rk, {
          product: Gk,
          assets: jk,
          write: Sk
        })]
      })
    }))
  },
  9933: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      e: () => Mk
    });
    var Qk = Gk(1424),
      hk = Gk(1762),
      ck = Gk(1913),
      xk = Gk(1355),
      Hk = Gk(9939),
      Jk = Gk(9913),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        product: mk,
        disabled: Gk,
        act: hk
      } = kk;
      const {
        t: Jk
      } = (0, Qk.F)(), {
        userContext: Zk
      } = (0, xk.b)();
      return (0, dk.jsx)(ck.d, {
        disabled: Gk,
        onClick: () => {
          hk((0, Hk.w)(Zk, mk, !0))
        },
        children: Jk("creatorMonetise:sellAgain")
      })
    }

    function jk(kk) {
      let {
        product: mk,
        disabled: Gk,
        asDeveloper: hk,
        askStop: jk,
        act: Mk
      } = kk;
      const {
        t: nk
      } = (0, Qk.F)(), {
        userContext: ek
      } = (0, xk.b)();
      return (0, Jk.w)(mk, hk) ? (0, dk.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === mk.status && (0, dk.jsx)(ck.V, {
          disabled: Gk,
          padDestructive: !0,
          onClick: jk,
          children: nk("creatorMonetise:stop")
        }), (0, Jk.e)(mk, hk) && (0, dk.jsx)(Zk, {
          product: mk,
          disabled: Gk,
          act: Mk
        }), hk && (0, Jk.y)(mk) && (0, dk.jsx)(ck.V, {
          disabled: Gk,
          padDestructive: !0,
          onClick: () => {
            Mk((0, Hk.w)(ek, mk, !1))
          },
          children: nk("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function Mk(kk) {
      let {
        product: mk,
        saving: Gk,
        answer: Qk,
        act: ck,
        onKeep: Jk
      } = kk;
      const {
        userContext: Zk
      } = (0, xk.b)(), {
        confirmText: jk,
        cancelText: Mk,
        ...nk
      } = (0, Hk.r)(mk, !1);
      return (0, dk.jsx)(hk.i, {
        close: Jk,
        disablePressBackgroundToClose: Gk,
        className: "CreatorProductEditorStop",
        ...nk,
        confirm: {
          text: jk,
          loading: Gk,
          onClick: () => {
            ck((0, Hk.w)(Zk, mk, !1))
          }
        },
        cancel: {
          text: Mk,
          disabled: Gk,
          onClick: Jk
        },
        footer: Qk
      })
    }
  },
  9957: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      h: () => jk,
      k: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(9913),
      Hk = Gk(9954),
      Jk = Gk(9703),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        product: mk,
        inReviewQueue: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)();
      return (0, dk.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, xk.l)(mk, Gk).map((kk => (0, dk.jsx)("span", {
          className: hk()("CreatorProductBadge", `CreatorProductBadge_${kk}`),
          children: Qk(`creatorMonetise:badge_${kk}`)
        }, kk)))
      })
    }

    function jk(kk) {
      let {
        product: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return null === mk.rejectionReason ? null : (0, dk.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === mk.rejectionReason ? Gk("creatorMonetise:rejectedNoReason") : Gk("creatorMonetise:rejectedBecause", {
          reason: mk.rejectionReason
        })
      })
    }

    function Mk(kk) {
      let {
        product: mk,
        action: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)(), hk = function(kk) {
        return "approved" === kk.status ? null !== kk.draft ? null : (0, xk.s)(kk) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, xk.C)(kk) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === kk.status ? "creatorMonetise:statusLine_rejected" : "disabled" === kk.status ? "product" === kk.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === kk.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(mk), Mk = (0, xk.C)(mk);
      return (0, dk.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, dk.jsx)(Zk, {
          product: mk,
          inReviewQueue: !1
        }), null !== hk && (0, dk.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [Mk && (0, dk.jsx)(Jk.b, {
            translationKey: hk
          }), !Mk && Qk(hk)]
        }), null !== mk.draft && null !== mk.live && (0, dk.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [Qk("creatorMonetise:sellingNow", {
            name: mk.live.name
          }), (0, dk.jsx)(Hk.f, {
            kind: mk.kind,
            price: mk.live.price
          })]
        }), (0, dk.jsx)(jk, {
          product: mk
        }), Gk]
      })
    }
  },
  9703: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    Gk(9701);
    var Qk = Gk(1424),
      hk = Gk(2222),
      ck = Gk(1322);
    const xk = "help@bloxd.io";

    function Hk(kk) {
      let {
        translationKey: mk
      } = kk;
      const {
        t: Gk
      } = (0, Qk.F)(), [Hk, Jk] = (0, hk.b)(Gk, mk, "email");
      return (0, ck.jsxs)(ck.Fragment, {
        children: [Hk, (0, ck.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${xk}`,
          children: xk
        }), Jk]
      })
    }
  },
  9939: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ek,
      h: () => jk,
      i: () => dk,
      m: () => nk,
      p: () => Jk,
      r: () => Mk,
      v: () => Zk,
      w: () => Hk
    });
    var Qk = Gk(1757),
      hk = Gk(9729),
      ck = Gk(9708);
    async function xk(kk, mk, Gk) {
      try {
        const kk = await Gk();
        return "saved" === kk.outcome ? {
          product: kk.product,
          problemKey: null
        } : "deleted" === kk.outcome || "conflict" === kk.outcome && null === kk.product ? {
          deleted: mk
        } : {
          product: "conflict" === kk.outcome ? kk.product : null,
          problemKey: (0, hk.o)(kk)
        }
      } catch (Qk) {
        return console.error(`Failed to ${kk} a creator product`, Qk), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function Hk(kk, mk, Gk) {
      return await xk("turn on or off", mk, (() => (0, ck.h)(kk, {
        schematicId: mk.schematicId,
        sku: mk.sku,
        enabled: Gk,
        expectedVersion: mk.version
      })))
    }
    async function Jk(kk, mk) {
      return await xk("delete", mk, (() => (0, ck.b)(kk, {
        schematicId: mk.schematicId,
        sku: mk.sku,
        expectedVersion: mk.version,
        submittedAt: mk.submittedAt
      })))
    }
    async function dk(kk) {
      var mk, Gk;
      return !0 === await Qk.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (mk = null === (Gk = kk.draft) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : kk.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function Zk(kk, mk, Gk, Qk) {
      return await xk(Gk, mk, (() => (0, ck.g)(kk, {
        schematicId: mk.schematicId,
        sku: mk.sku,
        decision: Gk,
        reason: Qk,
        expectedVersion: mk.version,
        submittedAt: mk.submittedAt
      })))
    }
    async function jk(kk) {
      var mk, Gk;
      const hk = await Qk.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (mk = null === (Gk = kk.draft) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : kk.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof hk && "submit" === (null === hk || void 0 === hk ? void 0 : hk.type) ? hk.value.trim() : null
    }

    function Mk(kk, mk) {
      var Gk, Qk;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${mk?"stopLineDev":"stopLine"}_${kk.kind}`,
        textOpts: {
          title: {
            name: null !== (Gk = null === (Qk = kk.live) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : kk.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function nk(kk) {
      return !0 === await Qk.NotificationProvider.showPromptPopup(Mk(kk, !0)).getResult()
    }

    function ek(kk) {
      Qk.NotificationProvider.showAlertPopup({
        title: kk
      })
    }
  },
  9729: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      g: () => Hk,
      i: () => Uk,
      l: () => Xk,
      o: () => pk,
      r: () => dk,
      t: () => nk,
      u: () => qk,
      v: () => lk,
      w: () => gk,
      x: () => Zk
    });
    var Qk = Gk(9720),
      hk = Gk(9736),
      ck = Gk(9732),
      xk = Gk(9913);
    const Hk = {
        nameMax: Qk.p,
        descriptionMax: Qk.f,
        productMin: Qk.t.product.min.toLocaleString(),
        productMax: Qk.t.product.max.toLocaleString(),
        membershipMin: Qk.t.membership.min,
        membershipMax: Qk.t.membership.max,
        skusMax: Qk.l,
        pendingMax: Qk.g
      },
      Jk = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function dk(kk, mk) {
      var Gk;
      return null !== (Gk = (0, ck.q)(mk)) && void 0 !== Gk ? Gk : Jk[kk]
    }

    function Zk(kk) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Jk[kk],
        price: String(Qk.t[kk].min)
      }
    }

    function jk(kk) {
      var mk;
      return null !== (mk = kk.draft) && void 0 !== mk ? mk : kk.live
    }

    function Mk(kk) {
      const mk = jk(kk);
      return null === mk ? {
        ...Zk(kk.kind),
        sku: kk.sku
      } : {
        sku: kk.sku,
        name: mk.name,
        description: mk.description,
        icon: mk.icon,
        price: String(mk.price)
      }
    }

    function nk(kk) {
      return kk.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, Qk.v).replace(/_+$/, "")
    }

    function ek(kk) {
      const mk = kk.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(mk) ? Number(mk.replace(/[,.']/g, "")) : NaN
    }

    function Xk(kk) {
      return {
        name: kk.name.trim(),
        description: kk.description.trim(),
        icon: kk.icon,
        price: ek(kk.price)
      }
    }

    function Uk(kk, mk, Gk) {
      const ck = {};
      null !== Gk && ((0, Qk.y)(mk.sku) ? Gk.some((kk => kk.sku === mk.sku)) && (ck.sku = "creatorMonetise:skuTaken") : ck.sku = "" === mk.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const xk = mk.name.trim();
      "" === xk ? ck.name = "creatorMonetise:nameMissing" : xk.length > Qk.p && (ck.name = "creatorMonetise:nameTooLong"), mk.description.trim().length > Qk.f && (ck.description = "creatorMonetise:descriptionTooLong");
      const {
        min: Hk,
        max: Jk
      } = Qk.t[kk], dk = ek(mk.price);
      return dk >= Hk && dk <= Jk || (ck.price = `creatorMonetise:priceRange_${kk}`), (0, hk.k)(mk.icon) || (ck.icon = "creatorMonetise:iconMissing"), ck
    }

    function gk(kk, mk) {
      const Gk = jk(kk);
      return null !== Gk && 0 === (0, xk.i)(Gk, mk).length
    }

    function lk(kk, mk) {
      return null !== kk && gk(kk, Xk(mk))
    }

    function pk(kk) {
      switch (kk.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${kk.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", kk), "creatorMonetise:saveFailed"
    }

    function qk(kk, mk) {
      if ("invalid" === kk.outcome) switch (kk.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: kk.problem, key: `creatorMonetise:invalid_${kk.problem}`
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
      return "conflict" === kk.outcome && mk ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: pk(kk)
      }
    }
  },
  9715: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => hk
    });
    var Qk = Gk(9720);

    function hk(kk, mk) {
      return kk.some((kk => kk.sku === mk.sku)) ? kk.map((kk => kk.sku === mk.sku ? mk : kk)) : [...kk, mk]
    }

    function ck(kk) {
      return kk.reduce(((kk, mk) => kk + mk.products.filter(Qk.e).length), 0)
    }
  },
  9732: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => Xk,
      k: () => Hk,
      m: () => Jk,
      q: () => gk
    });
    var Qk = Gk(9736),
      hk = Gk(9740),
      ck = Gk(9586);
    const xk = 120;

    function Hk(kk) {
      return kk.replace(/-/g, " ")
    }

    function Jk(kk) {
      return Hk(kk.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function dk(kk, mk) {
      const Gk = [
        [],
        [],
        []
      ];
      for (const Qk of kk) {
        const kk = Hk(Qk.toLowerCase()),
          hk = kk.indexOf(mk); - 1 !== hk && Gk[kk === mk ? 0 : 0 === hk || " " === kk[hk - 1] ? 1 : 2].push(Qk)
      }
      return Gk
    }

    function Zk(kk, mk) {
      if ("" === mk) {
        const mk = "items" === kk ? (0, Qk.c)() : hk.e;
        return {
          shown: "items" === kk ? mk.slice(0, xk) : mk,
          total: mk.length
        }
      }
      const Gk = dk((0, Qk.c)(), mk),
        ck = dk(hk.e, mk),
        Hk = [];
      let Jk = xk;
      for (let Qk = 0; Qk < Gk.length; Qk++) {
        const kk = Gk[Qk].slice(0, Jk);
        Jk -= kk.length, Hk.push(...ck[Qk], ...kk)
      }
      return {
        shown: Hk,
        total: Gk.flat().length + ck.flat().length
      }
    }

    function jk(kk) {
      return Jk(kk).split(" ").map((kk => kk.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const Mk = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function nk(kk) {
      const mk = new Map;
      for (const Gk of kk) {
        const kk = jk(Gk).join(" ");
        mk.has(kk) || mk.set(kk, Gk)
      }
      return mk
    }
    let ek = null;

    function Xk() {
      return ek ??= {
        items: nk((0, Qk.c)()),
        symbols: nk(hk.e.filter((kk => Mk.has(kk))))
      }, ek
    }

    function Uk(kk, mk) {
      for (let Gk = kk.length; Gk > 0; Gk--)
        for (let Qk = kk.length - Gk; Qk >= 0; Qk--) {
          const hk = kk.slice(Qk, Qk + Gk),
            xk = hk[Gk - 1];
          for (const kk of new Set([(0, ck.n)(xk), xk])) {
            const Gk = mk.get([...hk.slice(0, -1), kk].join(" "));
            if (void 0 !== Gk) return Gk
          }
        }
    }

    function gk(kk) {
      var mk, Gk;
      const {
        items: Qk,
        symbols: hk
      } = Xk(), ck = jk(kk);
      return null !== (mk = null !== (Gk = Uk(ck, Qk)) && void 0 !== Gk ? Gk : Uk(ck, hk)) && void 0 !== mk ? mk : null
    }
  },
  9913: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Jk,
      D: () => nk,
      e: () => dk,
      i: () => Xk,
      l: () => hk,
      p: () => jk,
      s: () => ck,
      w: () => Zk,
      y: () => Hk,
      z: () => xk
    });
    var Qk = Gk(9720);

    function hk(kk, mk) {
      const Gk = [];
      return "disabled" === kk.status ? Gk.push(kk.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === kk.status || "pendingReview" === kk.status && !mk) && Gk.push(kk.status), null === kk.draft || null === kk.live || mk ? ck(kk) && Gk.push("changeRejected") : Gk.push("changePending"), Gk
    }

    function ck(kk) {
      return ("approved" === kk.status || "disabled" === kk.status) && null !== kk.rejectionReason
    }

    function xk(kk) {
      return null !== kk.rejectionReason
    }

    function Hk(kk) {
      return "disabled" === kk.status && !kk.disabledByDeveloper
    }

    function Jk(kk) {
      return "disabled" === kk.status && kk.disabledByDeveloper
    }

    function dk(kk, mk) {
      return mk ? Jk(kk) : Hk(kk)
    }

    function Zk(kk, mk) {
      return "approved" === kk.status || dk(kk, mk) || mk && Hk(kk)
    }

    function jk(kk) {
      return (0, Qk.e)(kk) || Zk(kk, !0)
    }
    const Mk = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function nk(kk) {
      return [...kk].sort(((kk, mk) => {
        const Gk = xk(kk) ? 0 : 1,
          hk = xk(mk) ? 0 : 1,
          ck = (0, Qk.e)(kk) ? 0 : 1,
          Hk = (0, Qk.e)(mk) ? 0 : 1;
        return Gk - hk || Mk[kk.status] - Mk[mk.status] || ck - Hk || (kk.sku < mk.sku ? -1 : kk.sku > mk.sku ? 1 : 0)
      }))
    }
    const ek = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Xk(kk, mk) {
      return ek.filter((Gk => kk[Gk] !== mk[Gk]))
    }
  },
  9708: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => Mk,
      g: () => jk,
      h: () => dk,
      l: () => Jk,
      m: () => Xk,
      n: () => Uk,
      o: () => ek,
      s: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(1355),
      xk = Gk(9507),
      Hk = Gk(9715);
    async function Jk(kk, mk) {
      return await hk.b.makeSocialApiRequest("/social/creator-products/upsert", kk, mk)
    }
    async function dk(kk, mk) {
      return await hk.b.makeSocialApiRequest("/social/creator-products/set-enabled", kk, mk)
    }
    async function Zk(kk, mk) {
      return await hk.b.makeSocialApiRequest("/social/creator-products/delete", kk, mk)
    }
    async function jk(kk, mk) {
      return await hk.b.makeSocialApiRequest("/social/creator-products/review", kk, mk)
    }
    async function Mk(kk, mk) {
      const Gk = await hk.b.makeSocialApiRequest("/social/creator-products/review-queue", kk, {
        cursor: mk
      }, {
        retries: 2
      });
      if ("ok" !== Gk.outcome) throw new Error(`Creator product review queue answered ${Gk.outcome}`);
      return {
        items: Gk.items,
        cursor: Gk.cursor
      }
    }

    function nk(kk) {
      const {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, ck.b)();
      return (0, xk.g)((async () => {
        const Gk = await hk.b.makeSocialApiRequest("/social/creator-sales/summary", mk, {
          schematicId: kk
        }, {
          retries: 2
        });
        if ("ok" !== Gk.outcome) throw new Error(`Creator sales summary answered ${Gk.outcome}`);
        return Gk.summary
      }), [mk, kk], !Gk, "Failed to load creator sales")
    }

    function ek(kk, mk) {
      const {
        userContext: Gk,
        isUserContextUpdating: Qk
      } = (0, ck.b)();
      return (0, xk.g)((async () => {
        const mk = await hk.b.makeSocialApiRequest("/social/creator-payout/progress", Gk, void 0 === kk ? {} : {
          ownerDbId: kk
        }, {
          retries: 2
        });
        if ("ok" !== mk.outcome) throw new Error(`Creator payout progress answered ${mk.outcome}`);
        return mk.progress
      }), [Gk, kk], mk && !Qk, "Failed to load creator payout progress")
    }

    function Xk(kk) {
      const {
        userContext: mk,
        isUserContextUpdating: Gk
      } = (0, ck.b)(), [Jk, dk] = (0, xk.k)((async () => await async function(kk, mk) {
        const Gk = await hk.b.makeSocialApiRequest("/social/creator-products/list", kk, {
          schematicId: mk
        }, {
          retries: 2
        });
        if ("ok" !== Gk.outcome) throw new Error(`Creator products answered ${Gk.outcome}`);
        return {
          schematicId: mk,
          ownerDbId: Gk.ownerDbId,
          products: Gk.products
        }
      }(mk, kk)), [mk, kk], !Gk, "Failed to load creator products", {
        keepOnReload: mk => mk.schematicId === kk
      });
      return {
        state: Jk,
        onProduct: (0, Qk.useCallback)((kk => {
          dk((mk => ({
            ...mk,
            products: (0, Hk.f)(mk.products, kk)
          })))
        }), [dk]),
        onDeleted: (0, Qk.useCallback)((kk => {
          dk((mk => {
            const Gk = mk.products.filter((mk => mk.sku !== kk.sku));
            return {
              ...mk,
              products: Gk
            }
          }))
        }), [dk])
      }
    }

    function Uk(kk, mk) {
      const {
        userContext: Gk,
        isUserContextUpdating: Jk
      } = (0, ck.b)(), [dk, Zk] = (0, xk.k)((async () => await async function(kk, mk) {
        const Gk = await hk.b.makeSocialApiRequest("/social/creator-products/games", kk, void 0 === mk ? {} : {
          ownerDbId: mk
        }, {
          retries: 2
        });
        if ("ok" !== Gk.outcome) throw new Error(`Creator product games answered ${Gk.outcome}`);
        return Gk.games
      }(Gk, kk)), [Gk, kk], mk && !Jk, "Failed to load creator products");
      return {
        state: dk,
        onProduct: (0, Qk.useCallback)((kk => {
          Zk((mk => mk.map((mk => mk.schematicId !== kk.schematicId ? mk : {
            ...mk,
            products: (0, Hk.f)(mk.products, kk)
          }))))
        }), [Zk])
      }
    }
  },
  9920: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => ck,
      h: () => Hk
    });
    var Qk = Gk(1266),
      hk = Gk(2005);

    function ck(kk) {
      return (0, hk.p)((0, Qk.e)(kk), "monetise")
    }

    function xk(kk) {
      return `${hk.u.monetise}/${encodeURIComponent(kk)}`
    }
    const Hk = "/docs/how-to-monetise-your-game"
  },
  7810: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    var Qk = Gk(68);
    let hk = null;

    function ck() {
      const [kk, mk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return hk ??= Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(39), Gk.e(176)]).then((() => Gk(43021))), hk.then((Gk => {
          kk || mk(Gk)
        }), (kk => {
          console.error("Could not load the default textures", kk), hk = null
        })), () => {
          kk = !0
        }
      }), []), kk
    }
  },
  9745: (kk, mk, Gk) => {
    function Qk(kk) {
      let mk = ck[kk];
      const Gk = kk.split(" ");
      if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
        const kk = Gk.join(" "),
          Qk = hk[kk];
        Qk && (mk = Qk)
      }
      return mk
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => Qk
    });
    const hk = {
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
      ck = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
  9736: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      f: () => gk,
      h: () => ek,
      j: () => jk,
      k: () => Mk
    });
    var Qk = Gk(9740),
      hk = Gk(9752),
      ck = Gk(9745),
      xk = Gk(151);
    const Hk = new Set(["Air", "Unloaded", "temp"]),
      Jk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      dk = new Set(Qk.e);

    function Zk(kk) {
      var mk;
      return !Hk.has(kk) && !Jk.test(kk) && (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.name) === kk
    }

    function jk(kk) {
      return dk.has(kk)
    }

    function Mk(kk) {
      return Zk(kk) || jk(kk)
    }
    const nk = ["SuperGem", "MemberCore"];

    function ek(kk) {
      return nk.includes(kk)
    }
    let Xk = null;

    function Uk() {
      return Xk ??= Object.keys(hk.f).filter(Zk).sort(((kk, mk) => Number(void 0 === hk.f[kk].type) - Number(void 0 === hk.f[mk].type))), Xk
    }

    function gk(kk) {
      var mk, Gk;
      return ("GrayscaleArmour" === (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.type) || Object.hasOwn(ck.b, kk)) && null !== (Gk = (0, ck.f)(kk)) && void 0 !== Gk ? Gk : null
    }
  },
  9720: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => nk,
      e: () => Mk,
      f: () => Hk,
      g: () => jk,
      h: () => dk,
      l: () => Zk,
      p: () => xk,
      t: () => Jk,
      v: () => Qk,
      y: () => ck
    });
    const Qk = 32,
      hk = new RegExp(`^[a-z0-9_]{1,${Qk}}$`);

    function ck(kk) {
      return "string" === typeof kk && hk.test(kk)
    }
    const xk = 40,
      Hk = 200,
      Jk = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      dk = {
        product: 30,
        membership: 5
      },
      Zk = 100,
      jk = 20;

    function Mk(kk) {
      return void 0 !== kk.draft && null !== kk.draft && "rejected" !== kk.status
    }

    function nk(kk) {
      return "pendingReview" === kk.status && (void 0 === kk.reviewedAt || null === kk.reviewedAt)
    }
  },
  9740: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      hk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  9886: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    var Qk = Gk(9799);
    const hk = "Air",
      ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9701: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);