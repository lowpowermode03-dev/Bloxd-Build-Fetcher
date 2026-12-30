export const id = 164;
export const ids = [164, 298];
export const modules = {
  39846: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54);
    const Xm = 2e3,
      Om = 10;

    function nm(mm) {
      let {
        waiting: xm,
        store: Qm,
        data: nm,
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      } = mm;
      const Km = (0, am.useRef)({
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      });
      Km.current = {
        arrived: gm,
        onArrived: Ym,
        onGaveUp: cm
      }, (0, am.useEffect)((() => {
        xm && Km.current.arrived(nm) && Km.current.onArrived()
      }), [xm, nm]), (0, am.useEffect)((() => {
        if (!xm) return;
        let mm, am = !1,
          nm = 0;
        const gm = () => {
            mm = setTimeout((() => {
              Ym()
            }), Xm)
          },
          Ym = async () => {
            nm++, await Qm.refresh(), am || Km.current.arrived(Qm.getState().data) || (nm >= Om ? Km.current.onGaveUp() : gm())
          };
        return gm(), () => {
          am = !0, clearTimeout(mm)
        }
      }), [xm, Qm])
    }
  },
  39521: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      EverythingMenu: () => DV
    });
    var am = Qm(54),
      Xm = Qm(63),
      Om = Qm(1394),
      nm = Qm(1161),
      gm = Qm(5067),
      Ym = Qm(89),
      cm = Qm(1469),
      Km = Qm(2695),
      ym = Qm(7594),
      em = Qm(1864),
      Fm = Qm(16),
      bm = Qm(1351),
      Vm = Qm(1361),
      Dm = Qm(1920),
      um = Qm(454),
      Pm = Qm(447),
      tm = Qm(822),
      Jm = Qm(39530),
      Am = Qm(2651),
      Zm = Qm(6006),
      km = Qm(1851),
      om = Qm(32),
      Sm = Qm(7477);
    const Tm = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function rm(mm) {
      return Tm.has(mm) ? Km.gameBridge.lookup("ZJ", null) : null
    }

    function dm(mm) {
      if (!(0, Pm.F)(Fm.e.get("clientEscMenuOptions")[mm])) return Fm.e.get("clientEscMenuOptions")[mm];
      const xm = rm(mm);
      return null !== xm ? xm[Tm.get(mm)] : om.f.getItem(mm)
    }

    function sm(mm, xm, Qm) {
      return null !== Qm && mm >= xm && Qm > mm
    }

    function Gm(mm) {
      let xm, Qm = null;
      const am = {
        own(am) {
          const Xm = function(mm, xm) {
            if ((0, Pm.F)(om.f.getItem(mm))) return null;
            const Qm = "vertical" === Tm.get(mm) ? 1 : 0;
            return (0, Am.b)((0, ym.h)()[Qm], xm[Qm], (0, Jm.b)(xm)[Qm])
          }(mm, am);
          return void 0 !== xm && Xm === xm || (Qm = Xm), Qm
        },
        toSave(mm, Qm, Xm) {
          const Om = am.own(Xm);
          return xm = sm(mm, Qm, Om) ? Om : mm, xm
        }
      };
      return am
    }

    function fm(mm, xm, Qm) {
      return am => {
        const Xm = xm.own(Qm);
        return sm(am, mm, Xm) ? `\u2066${`${Xm}\xa0\u2192\xa0${am}`}\u2069` : String(am)
      }
    }

    function hm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
      if ("useTouchControls" === mm) return void(0, Sm.b)(xm);
      mm in Fm.e.get("clientEscMenuOptions") && Fm.e.setClientEscMenuOptions({
        [mm]: xm
      });
      const am = rm(mm);
      null !== am && Km.gameBridge.send("setChunkAddDistance", {
        ...am,
        [Tm.get(mm)]: xm
      }), om.f.setItem(mm, Qm)
    }
    var Um = Qm(896),
      Nm = Qm(1969);
    const wm = /party\s*voice/i;
    let Im = !1;

    function Em(mm) {
      return Object.keys(mm).some((mm => mm.startsWith("__reactFiber$")))
    }
    const Bm = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function pm(mm) {
      var xm;
      return (null !== (xm = mm.textContent) && void 0 !== xm ? xm : "").replace(/\s+/g, " ").trim()
    }

    function lm(mm) {
      for (const xm of function(mm) {
          const xm = new Set;
          for (const Qm of mm.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) xm.add(Qm);
          for (const Qm of [mm, ...mm.querySelectorAll(Bm)])
            for (const mm of Qm.children) xm.add(mm);
          return [...xm]
        }(mm))
        if (!Em(xm) || !xm.matches(Bm) && wm.test(pm(xm))) return xm;
      return null
    }

    function Mm(mm) {
      return mm.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const im = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Wm(mm) {
      const xm = document.createTreeWalker(mm, NodeFilter.SHOW_TEXT, {
        acceptNode: mm => {
          var xm, Qm;
          return im.has(null !== (xm = null === (Qm = mm.parentElement) || void 0 === Qm ? void 0 : Qm.tagName.toUpperCase()) && void 0 !== xm ? xm : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Om = xm.nextNode(); null !== Om; Om = xm.nextNode()) {
        var Qm;
        const mm = (null !== (Qm = Om.textContent) && void 0 !== Qm ? Qm : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== mm) {
          var am, Xm;
          return (null !== (am = null === (Xm = mm.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Xm ? void 0 : Xm[0]) && void 0 !== am ? am : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function jm(mm, xm) {
      const Qm = Mm(xm).slice(0, 40) || "blank";
      return `${(Mm(mm.toLowerCase())||"none").slice(0,Math.max(23,Um.Fb-1-Qm.length))}:${Qm}`.slice(0, Um.Fb)
    }
    var qm = Qm(7282),
      zm = Qm(39539),
      Lm = Qm(39542),
      Cm = Qm(1934),
      Rm = Qm(1835),
      Hm = Qm(7907),
      mx = Qm(2307),
      xx = Qm(1949),
      Qx = Qm(11133),
      ax = Qm(39573),
      Xx = Qm(5300),
      Ox = Qm(1375);

    function nx(mm) {
      let {
        setApplySettingsCallback: xm
      } = mm;
      const {
        clientEscMenuOptions: Qm
      } = (0, Fm.s)(["clientEscMenuOptions"]), [Xm, Om] = (0, am.useState)(!1), [nm, gm] = (0, am.useState)(!1), [Ym, cm] = (0, am.useState)(6400), [Km, ym] = (0, am.useState)(3600), [em, bm] = (0, am.useState)(!1), [Vm, Dm] = (0, am.useState)(!1);

      function um(mm) {
        const xm = "screenshot" === mm ? gm : Om;
        xm(!0);
        const Qm = em ? "normals" : Vm ? "depth" : null;
        ax.devTools.downloadScene(mm, {
          width: Ym,
          height: Km,
          colouring: Qm
        }).catch((mm => {
          console.error("Couldn't download the scene", mm)
        })).finally((() => {
          xm(!1)
        }))
      }
      return (0, Ox.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Ox.jsx)(Cm.f, {
            onClick: Xx.e,
            children: "Open Console"
          })]
        }), (0, Ox.jsx)(Qx.e, {
          label: "Disable Ambient Occlusion",
          checked: Qm.disableAmbientOcclusion,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              disableAmbientOcclusion: mm
            }), xm(Qx.l)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), ax.devTools.supports("ambientLight") && (0, Ox.jsx)(Qx.h, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Qm.ambientLightIntensity,
          onChange: mm => {
            ax.devTools.setAmbientLightIntensity(mm).then((() => {
              Fm.e.setClientEscMenuOptions({
                ambientLightIntensity: mm
              })
            })).catch((mm => {
              console.error("Couldn't set the ambient light", mm)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), ax.devTools.supports("weaponRaycasts") && (0, Ox.jsx)(Qx.e, {
          label: "Show Weapon Raycasts",
          checked: Qm.showWeaponRaycasts,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              showWeaponRaycasts: mm
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Ox.jsx)(Qx.e, {
          label: "Hide Nametags",
          checked: Qm.hideNametags,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              hideNametags: mm
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), ax.devTools.supports("sceneDownload") && (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.e, {
            label: "Apply normal-based coloring",
            checked: em,
            onClick: mm => {
              bm(mm), mm && Dm(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, Ox.jsx)(Qx.e, {
            label: "Apply depth-based coloring",
            checked: Vm,
            onClick: mm => {
              Dm(mm), mm && bm(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, Ox.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, Ox.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, Ox.jsx)(mx.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (mm, xm) => {
                const Qm = parseInt(mm) || 6400;
                cm(Qm)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Ym.toString()
            }), (0, Ox.jsx)("span", {
              children: "X"
            }), (0, Ox.jsx)(mx.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (mm, xm) => {
                const Qm = parseInt(mm) || 3600;
                ym(Qm)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Km.toString()
            }), (0, Ox.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Ox.jsxs)(Cm.f, {
                onClick: () => {
                  um("screenshot")
                },
                disabled: nm,
                children: [nm && (0, Ox.jsx)(xx.c, {}), "Download Screenshot"]
              }), (0, Ox.jsxs)(Cm.f, {
                onClick: () => {
                  um("glb")
                },
                disabled: Xm,
                children: [Xm && (0, Ox.jsx)(xx.c, {}), "Download GLB"]
              })]
            })]
          }), (0, Ox.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var gx = Qm(4813),
      Yx = Qm(6399),
      vx = Qm(1397),
      cx = Qm(39449),
      Kx = Qm(5797),
      yx = Qm(5811),
      ex = Qm(1518),
      Fx = Qm(727),
      bx = Qm(2007),
      Vx = Qm(5326);

    function Dx() {
      const {
        t: mm
      } = (0, cm.A)(), {
        userContext: xm
      } = (0, Om.d)(), Qm = (0, bx.useNavigatePreserveSearch)();
      return (0, Ox.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, Ox.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, ex.b)(xm.getPlayerName(), !Ym.featureFlags.canSeeRealPlayerNames)
        }), (0, Ox.jsxs)(Cm._, {
          className: "AccountSettingsEditName",
          title: mm("playerProfile:changeName"),
          onClick: () => {
            (0, Vx.k)(), Qm((0, Fx.h)({
              name: xm.getPlayerName()
            }), {
              state: Vx.e
            })
          },
          children: [(0, Ox.jsx)(Rm.d, {
            name: "pen"
          }), " ", mm("general:edit")]
        })]
      })
    }
    var ux = Qm(5308),
      Px = Qm(433),
      tx = Qm(2920),
      Jx = Qm(3041),
      Ax = Qm(39430),
      Zx = Qm(7202),
      kx = Qm(1994),
      ox = Qm(135),
      Sx = Qm(414),
      Tx = Qm(4944),
      rx = Qm(2846),
      dx = Qm(7426),
      sx = Qm(742),
      Gx = Qm(5588),
      fx = Qm(1805),
      hx = Qm(5522),
      Ux = Qm(6086),
      Nx = Qm(5995);

    function wx(mm) {
      let {
        preview: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), am = (0, Ux.d)().retiredRankRefundTextKey, Xm = (0, Nx.j)(xm, am), Om = xm.premiumCurrency.toLocaleString();
      return (0, Ox.jsx)(Ox.Fragment, {
        children: Qm(am, {
          time: Xm,
          amount: Om,
          superFriendLimit: (0, sx.b)([Sx.u.rank]),
          friendLimit: (0, sx.b)([])
        })
      })
    }

    function Ix(mm, xm) {
      fx.NotificationProvider.showAlertPopup({
        title: mm,
        textOpts: xm,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Ex(mm, xm, Qm) {
      const am = xm instanceof Px.d ? xm.errorMessageForUser : null;
      null === am && console.error(`Retired rank refund: ${mm} failed:`, xm), Ix(null !== am && void 0 !== am ? am : Qm)
    }

    function Bx(mm) {
      let {
        className: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), [Xm, Om] = (0, am.useState)(!1);
      return (0, Ox.jsx)(Cm.g, {
        className: xm,
        loading: Xm,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Om(!0), async function() {
            let mm;
            try {
              mm = await (0, Gx.h)()
            } catch (xm) {
              return void Ex("loading the preview", xm, "store:rankCheckFailed")
            }
            if (!0 === await fx.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Ox.jsx)(wx, {
                  preview: mm
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const mm = await (0, Gx.o)();
              (await vx.userContextManager.getCurrentUserContext()).setRanks(mm.ranks), hx.premiumCurrencyWalletStore.refresh(), Ix("store:retiredRankRefunded", {
                title: {
                  amount: mm.premiumCurrency.toLocaleString()
                }
              })
            } catch (xm) {
              Ex("refunding", xm, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Om(!1)
          }))
        },
        children: Qm("store:retiredRankRefund")
      })
    }
    var px = Qm(1567),
      lx = Qm(5611),
      Mx = Qm(7415),
      ix = Qm(7422);
    var Wx = Qm(7300),
      jx = Qm(5799),
      qx = Qm(5707),
      zx = Qm(2833),
      Lx = Qm(10725);
    var Cx = Qm(5985);

    function Rx(mm) {
      var xm;
      let {
        className: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = function() {
        const {
          userContext: mm
        } = (0, Om.d)(), {
          superRankInfo: xm
        } = mm, Qm = (0, ox.$b)(xm) ? xm.tier : null, am = null === Qm ? null : (0, Sx.o)(Qm), Xm = null === am ? null : {
          entitlementId: am,
          placementId: (0, Tx.p)(Sx.g.id).placementId,
          renewalPlacementIdOf: mm => (0, qx.d)({
            productId: mm
          }) ? zx.r : null
        }, nm = (0, Lx.f)(Xm, null !== Qm || mm.ranksMayChange);
        return {
          ...nm,
          tierId: null === nm.subscription ? null : Qm
        }
      }(), nm = null === Xm.tierId ? "" : am((0, Tx.p)(Xm.tierId).nameKey), gm = null === (xm = Xm.subscription) || void 0 === xm ? void 0 : xm.info, Ym = void 0 !== gm && (0, qx.d)({
        productId: (0, Lx.c)(gm)
      });
      return (0, Ox.jsx)(Cx.f, {
        management: Xm,
        name: nm,
        weeklyName: Ym ? am("store:weeklyPlan", {
          rank: nm
        }) : null,
        className: Qm
      })
    }
    var Hx = Qm(5969),
      mQ = Qm(4068),
      xQ = Qm(5557),
      QQ = Qm(2798),
      aQ = Qm(5638),
      XQ = Qm(3370),
      OQ = Qm(2177),
      nQ = Qm(5726),
      gQ = Qm(5977),
      YQ = Qm(5957);

    function vQ(mm) {
      const {
        t: xm,
        selectedLanguage: Qm
      } = (0, cm.A)(), {
        userContext: Xm
      } = (0, Om.d)(), {
        superRankInfo: nm
      } = Xm, gm = (0, QQ.usePurchasesAllowed)(), Ym = mm && ((0, ox.$b)(nm) || Xm.ranksMayChange) && gm, {
        accountId: Km,
        data: ym
      } = (0, XQ.f)(nQ.b, Ym);
      if ((0, am.useEffect)((() => {
          if (Ym) return nQ.b.watchAccount(), nQ.b.refreshOnPush(OQ.d, "billing")
        }), [Ym]), !Ym || !(0, ox.$b)(nm) || null === ym || Km !== Xm.whamm) return null;
      const em = (0, Sx.o)(nm.tier),
        Fm = null === em ? null : (0, YQ.d)(ym, em, Date.now());
      if (null === Fm) return null;
      const bm = Fm.renews ? "store:renewsOn" : "store:endsOn",
        Vm = (0, cm.f)(Qm.code, bm, Fm.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Dm = (0, QQ.getBillingStore)(),
        um = null !== Dm && (0, aQ.m)(Dm) ? (0, gQ.r)(ym, Dm) : null;
      return {
        text: xm(bm, {
          date: Vm
        }),
        manageUrl: um
      }
    }
    var cQ = Qm(6077),
      KQ = Qm(6151),
      yQ = Qm(1349),
      eQ = Qm.n(yQ);

    function FQ(mm) {
      let {
        subscribable: xm,
        days: Qm,
        price: Xm,
        buying: Om,
        onBuyDays: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), [Ym, Km] = (0, am.useState)(QQ.subscriptionsSold), ym = (0, cQ.f)(xm && Ym), em = xm && Ym && !ym;
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [xm && (0, Ox.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, Ox.jsx)(KQ.b, {
            onOfferedChange: Km,
            source: "accountSettings"
          })
        }), em && (0, Ox.jsx)(cQ.b, {
          days: Qm,
          price: Xm,
          disabled: Om,
          onClick: nm
        }), !em && (0, Ox.jsxs)(Cm.l, {
          className: eQ()("AccountSettingsHyperRankProlong", {
            GemSalientB: ym
          }),
          loading: Om,
          onClick: nm,
          children: [(0, Ox.jsx)(Tx.j, {}), gm("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Qm,
            price: Xm
          })]
        })]
      })
    }
    var bQ = Qm(1523),
      VQ = Qm(39457),
      DQ = Qm(6337),
      uQ = Qm(4993);

    function PQ() {
      const {
        t: mm
      } = (0, cm.A)(), {
        data: xm,
        failed: Qm
      } = (0, XQ.f)(DQ.e, !0);
      return 0 === (null === xm || void 0 === xm ? void 0 : xm.length) || null === xm && !Qm ? null : (0, Ox.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Ox.jsx)("div", {
          className: "AccountSettingsLabel",
          children: mm("paymentHistory:title")
        }), null === xm && Qm && (0, Ox.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: mm("paymentHistory:loadFailed")
        }), null !== xm && (0, Ox.jsx)("ul", {
          className: "PaymentHistoryList",
          children: xm.map((xm => (0, Ox.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Ox.jsx)(uQ.c, {
              entry: xm
            }), (0, Ox.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Ox.jsx)("div", {
                children: (0, uQ.f)(mm, xm)
              }), (0, Ox.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(xm.at).toLocaleDateString(), "number" === typeof xm.orderId && ` \xb7 ${mm("paymentHistory:order",{orderId:xm.orderId})}`]
              })]
            })]
          }, (0, DQ.b)(xm))))
        })]
      })
    }
    var tQ = Qm(2826),
      JQ = Qm(5942),
      AQ = Qm(10707),
      ZQ = Qm(10712),
      kQ = Qm(10719),
      oQ = Qm(10753),
      SQ = Qm(3315),
      TQ = Qm(10729),
      rQ = Qm(4998),
      dQ = Qm(10749);

    function sQ() {
      return tQ.h ? (0, Ox.jsx)(GQ, {}) : null
    }

    function GQ() {
      var mm, xm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        data: am,
        failed: Xm
      } = (0, AQ.g)(), Om = (0, Lx.f)(ZQ.n, !0), nm = null !== (mm = null === am || void 0 === am ? void 0 : am.active) && void 0 !== mm ? mm : [], gm = (0, kQ.f)(Om), Ym = (0, ZQ.j)(Om.subscription, null !== (xm = null === gm || void 0 === gm ? void 0 : gm.movingTo) && void 0 !== xm ? xm : null, nm), Km = null !== am && (am.ownedCores > 0 || nm.length > 0) || null !== Om.subscription && (null !== am || Xm), ym = null !== am && Om.loaded && !Km, em = (0, dQ.k)(ym);
      return Km || null !== em ? (0, Ox.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, Ox.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, Ox.jsx)(rQ.g, {}), Qm("memberCores:planName"), null !== am && am.ownedCores > 0 && (0, Ox.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Qm("memberCores:freeCount", {
              free: String(am.freeCores),
              owned: String(am.ownedCores)
            }), ")"]
          })]
        }), null !== em && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)("div", {
            className: "SettingNote",
            children: Qm("memberCores:getNote")
          }), (0, Ox.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Ox.jsxs)(Cm.l, {
              className: "AccountSettingsMemberCoresAction",
              to: SQ.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: bm.b,
              children: [(0, Ox.jsx)(rQ.g, {}), Qm("memberCores:fromPrice", {
                price: (0, JQ.f)(Qm, em.smallestPlan, "long")
              })]
            })
          })]
        }), Km && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(TQ.c, {
            management: Om,
            backsMemberships: null === am || nm.length > 0
          }), null === am && (0, Ox.jsx)("div", {
            className: "SettingNote",
            children: Qm("memberCores:loadFailed")
          }), nm.length > 0 && (0, Ox.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, AQ.c)(am, Om) && (0, Ox.jsx)("div", {
              className: "SettingNote",
              children: Qm("memberCores:coresEnded")
            }), nm.map((mm => {
              var xm;
              return (0, Ox.jsx)(oQ.c, {
                delegation: mm,
                endsAt: null !== (xm = Ym.get(mm.delegationId)) && void 0 !== xm ? xm : null,
                compact: !0
              }, mm.delegationId)
            }))]
          }), (0, Ox.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Ox.jsx)(Cm.g, {
              className: "AccountSettingsMemberCoresAction",
              to: SQ.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: bm.b,
              children: Qm("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var fQ = Qm(3062),
      hQ = Qm(39586),
      UQ = Qm(39589);

    function NQ() {
      fx.NotificationProvider.showCustomPopup({
        body: mm => (0, Ox.jsx)(UQ.b, {
          initialCode: null,
          onSpend: () => {
            mm(), (0, mQ.t)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function wQ() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, hQ.e)() ? (0, Ox.jsxs)("div", {
        className: "SettingBox",
        children: [(0, Ox.jsx)("div", {
          className: "AccountSettingsLabel",
          children: mm("giftCardRedeem:settingsLabel")
        }), (0, Ox.jsx)(fQ.e, {
          onClick: NQ,
          children: mm("giftCardRedeem:link")
        })]
      }) : null
    }
    var IQ = Qm(6162),
      EQ = Qm(1497),
      BQ = Qm(7863),
      pQ = Qm(1123),
      lQ = Qm(1485),
      MQ = Qm(1733),
      iQ = Qm(3112),
      WQ = Qm(5239);
    const jQ = {
      appStore: {
        name: gQ.u.appStore,
        ...um.yc.appStore
      },
      googlePlay: {
        name: gQ.u.googlePlay,
        ...um.yc.googlePlay
      },
      discord: {
        name: gQ.u.discord,
        ...um.yc.discord
      }
    };

    function qQ(mm) {
      let {
        warnings: xm,
        subscriptions: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [xm.map((mm => (0, Ox.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: am(mm)
        }, mm))), null === Qm && (0, Ox.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: am("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Qm && Qm.length > 0 && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: am("auth:deleteAccountStoreSubscriptions")
          }), (0, Ox.jsx)(WQ.d, {
            className: "DeleteAccountSubtitleLinks",
            links: Qm.map((mm => {
              let {
                store: xm,
                managementUrl: Qm
              } = mm;
              return {
                ...jQ[xm],
                url: Qm
              }
            }))
          })]
        })]
      })
    }

    function zQ(mm) {
      let {
        deletion: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, cm.A)(), Xm = mm => null === mm ? "" : (0, cm.f)(am.code, xm.message, mm, {
        dateStyle: "medium"
      });
      return (0, Ox.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Qm(xm.message, {
          date: Xm(xm.erasesAt),
          until: Xm(xm.keptUntil),
          reviewDate: Xm(xm.reviewAt)
        }), (0, Ox.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Qm("auth:accountDeletionFooter")
        })]
      })
    }
    var LQ = Qm(7914);

    function CQ() {
      const {
        userContext: mm,
        isUserContextUpdating: xm
      } = (0, Om.d)(), {
        t: Qm
      } = (0, cm.A)(), [Xm, nm] = (0, am.useState)(!1), [gm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), bm = (0, iQ.d)(), Vm = xm || Xm, Dm = Xm || xm && (null === ym || void 0 === ym ? void 0 : ym.account) === mm.whamm;
      return (0, Ox.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, Ox.jsxs)(fQ.e, {
          onClick: async function() {
            if (!Xm) {
              nm(!0);
              try {
                const xm = await async function() {
                  const [xm, am] = await Promise.all([(0, gQ.e)(), HQ(mm)]);
                  if (!bm.current) return EQ.b.ok();
                  const Xm = (0, ex.b)(mm.getPlayerName(), !Ym.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await fx.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Xm
                        }
                      },
                      subtitle: (0, Ox.jsx)(qQ, {
                        warnings: RQ(mm.hasLogin(), am),
                        subscriptions: xm
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: am ? Qm("auth:deleteAccountTypedConfirm", {
                        playerName: Xm
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return EQ.b.ok();
                  const Om = await (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${lQ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Fm.e.get("gameState")
                  }, {
                    retries: 3
                  }, mm.getMetricsCookies());
                  if (Om.error) return EQ.b.error(Om.error);
                  const {
                    deletion: nm
                  } = Om;
                  return await fx.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Ox.jsx)(zQ, {
                      deletion: nm
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, tm.isDiscordClient)() && (0, MQ.u)("User deleted their account"), LQ.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), em({
                    account: mm.whamm
                  }), (0, BQ.f)(mm.whamm, {
                    keepStoredGuest: !0
                  }), EQ.b.ok()
                }(), am = xm.isError() ? xm.asError().message : null;
                Km(am)
              } catch (xm) {
                console.error("Failed to delete account:", xm), Km(Qm("auth:genericDeleteAccountError"))
              }
              nm(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Vm,
          children: [Qm("auth:deleteAccount"), Dm ? (0, Ox.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, Ox.jsx)(xx.c, {})
          }) : (0, Ox.jsx)(Rm.d, {
            name: "arrow-up-right-from-square"
          })]
        }), gm && (0, Ox.jsx)("div", {
          className: "DeleteAccountError",
          children: gm
        })]
      })
    }

    function RQ(mm, xm) {
      const Qm = mm ? ["auth:deleteAccountPromptWarning"] : [xm ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, tm.isDiscordClient)() ? [...Qm, "auth:discordActivityKickWarning"] : Qm
    }
    async function HQ(mm) {
      try {
        const {
          accountCreatedAt: xm
        } = await (0, pQ.m)(kx.b.getPlayerProfile(mm, {
          lowerCaseName: mm.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== xm && Date.now() - xm >= 7 * ox.e
      } catch (xm) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", xm), !0
      }
    }
    var ma = Qm(3364),
      xa = Qm(3858),
      Qa = Qm(3856);

    function aa() {
      const {
        t: mm
      } = (0, cm.A)(), {
        blockNonFriends: xm
      } = (0, Fm.s)(["blockNonFriends"]), {
        userContext: Qm
      } = (0, Om.d)(), [Xm, nm] = (0, am.useState)(!1), [gm, Ym] = (0, am.useState)(!1);
      return (0, Ox.jsx)(Qx.e, {
        label: mm("settingsMenu:blockNonFriends"),
        circleInfoText: mm("settingsMenu:blockNonFriendsInfo"),
        note: gm ? mm("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: xm,
        disabled: Xm,
        onClick: mm => {
          (0, Nm.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: mm ? "on" : "off"
          }), nm(!0), Ym(!1), kx.b.setBlockNonFriends(Qm, mm).then((() => {
            Fm.e.set({
              blockNonFriends: mm
            })
          })).catch((mm => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", mm), Ym(!0)
          })).finally((() => {
            nm(!1)
          }))
        }
      })
    }

    function Xa() {
      const {
        t: mm
      } = (0, cm.A)(), {
        data: xm,
        failed: Qm
      } = (0, XQ.f)(ma.c, !0), am = null === xm ? null : (0, ma.g)(xm);
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(aa, {}), (0, Ox.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, Ox.jsx)("div", {
            className: "AccountSettingsLabel",
            children: mm("settingsMenu:blockedAndIgnoredPlayers")
          }), null === am && !Qm && (0, Ox.jsx)(xx.c, {}), null === am && Qm && (0, Ox.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [mm("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Ox.jsx)(Cm.f, {
              className: "SmallTextLight",
              onClick: () => {
                ma.c.refresh()
              },
              children: mm("general:tryAgain")
            })]
          }), 0 === (null === am || void 0 === am ? void 0 : am.length) && (0, Ox.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: mm("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== am && am.length > 0 && (0, Ox.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: am.map((xm => {
              let {
                name: Qm,
                exclusion: am
              } = xm;
              const Xm = Qa.g[am];
              return (0, Ox.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, Ox.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Qm
                }), (0, Ox.jsx)(Cm.g, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, xa.g)(Xm, Qm, {
                      chatMessage: null
                    })
                  },
                  children: mm(Qa.j[Xm].text)
                })]
              }, Qm)
            }))
          })]
        })]
      })
    }
    const Oa = (0, am.memo)((function(mm) {
      var xm;
      let {
        inGame: Qm
      } = mm;
      const {
        t: Xm,
        selectedLanguage: nm
      } = (0, cm.A)(), {
        hideSocialLocationFrom: gm,
        directMessagesOff: Km,
        accountTooNewToDirectMessage: ym
      } = (0, Fm.s)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), em = (0, Zx.d)(), bm = (0, QQ.usePurchasesAllowed)(), Vm = (0, IQ.j)();
      (0, jx.h)();
      const Dm = (0, gx.d)(),
        {
          userContext: um,
          isUserContextUpdating: Pm
        } = (0, Om.d)();
      (0, ux.p)();
      const tm = (0, ox.Ob)((0, cm.n)(nm.code, "general:timeLeft"), um.superRankInfo),
        Jm = null === (xm = vQ(!0)) || void 0 === xm ? void 0 : xm.text,
        Am = Date.now(),
        Zm = (0, rx.k)(Am),
        km = (0, Tx.y)(Am),
        om = (0, rx.g)(Am),
        Sm = (0, Tx.p)(Zm.id),
        {
          purchasing: Tm,
          error: rm,
          purchase: dm
        } = (0, Kx.d)(yx.c),
        sm = om && (0, Ox.jsxs)(Cm.l, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, xQ.e)({
              productId: km.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Ox.jsx)(Tx.j, {}), Xm(Sm.giftKey)]
        }),
        Gm = (0, Tx.n)(um.getPlayerRanks(), Am),
        fm = (0, Tx.s)(um.superRankInfo, Am),
        hm = function() {
          var mm;
          return (0, lx.b)(px.Db, (null !== (mm = (0, ix.f)()) && void 0 !== mm ? mm : Mx.p).settingsLine)
        }(),
        Um = (0, Wx.e)(null !== fm && void 0 !== fm ? fm : Am, "superRankEnds:settingsLine"),
        wm = Zm.id !== Sx.u.id || (0, ox.$b)(um.superRankInfo),
        Im = wm && !Gm && (0, ox.$b)(um.superRankInfo) ? um.superRankInfo : null,
        Em = tm ? Xm("general:timeLeft", {
          time: tm
        }) : !(wm && bm) && Jm,
        [Bm, pm] = (0, am.useState)(!1),
        [lm, Mm] = (0, am.useState)(!1),
        im = (0, am.useRef)(null);
      (0, Yx.c)(im, Qm);
      const Wm = (0, tx.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        jm = um !== vx.NULL_USER_CONTEXT && !um.isLoggedIn() && 0 !== (null === Wm || void 0 === Wm ? void 0 : Wm.length),
        [qm, zm] = (0, am.useState)([]),
        [Lm, Hm] = (0, am.useState)(!1),
        mx = um.playerHasRank("youtuber"),
        ax = (0, am.useCallback)((() => kx.b.getPlayerProfile(um, {
          lowerCaseName: um.getPlayerName().toLowerCase()
        }).then((mm => {
          zm(mm.socialLinks)
        })).catch((mm => {
          console.error("Failed to refresh social links", mm)
        }))), [um]);
      (0, am.useEffect)((() => {
        const mm = setInterval(Dm, 1e3);
        return () => {
          clearInterval(mm)
        }
      }), [Dm]), (0, am.useEffect)((() => {
        if (!mx || Pm) return;
        let mm = !1;
        return Hm(!0), zm([]), kx.b.getPlayerProfile(um, {
          lowerCaseName: um.getPlayerName().toLowerCase()
        }).then((xm => {
          mm || zm(xm.socialLinks)
        })).catch((mm => {
          console.error("Failed to load social links", mm)
        })).finally((() => {
          mm || Hm(!1)
        })), () => {
          mm = !0
        }
      }), [mx, Pm, um]);
      const Xx = (0, Ox.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Xm("homePage:discordNamePopupTitle"), (0, Ox.jsxs)(bx.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Fx.h)({
            name: um.getPlayerName()
          }),
          showPress: !0,
          ...(0, ux.h)(um, {
            closeMenus: !Qm,
            plainClicksOnly: !0
          }),
          children: [(0, Ox.jsx)(Rm.d, {
            name: "arrow-up-right-from-square"
          }), " ", Xm(Qm ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Qm && (0, Ox.jsx)(bQ.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Xm("settingsMenu:accountSettingsInGameWarning")
        }), Qm && (0, Ox.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [Xx, (0, Ox.jsx)(Dx, {})]
        }), (0, Ox.jsxs)("div", {
          ref: im,
          className: eQ()("AccountSettingsLockable", {
            AccountSettingsLocked: Qm
          }),
          "data-pad-ignore": Qm || void 0,
          children: [!Qm && (0, Ox.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [Xx, (0, Ox.jsx)(Ax.d, {})]
          }), (0, Ox.jsx)(Qx.e, {
            label: (() => {
              if ((0, sx.o)(gm)) {
                const mm = (0, cm.n)(nm.code, "general:timeLeft"),
                  xm = (0, ox.K)(mm, Date.now(), gm + sx.l);
                return `${Xm("settingsMenu:hideSocialLocation")} (${Xm("general:timeLeft",{time:xm})})`
              }
              return Xm("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const mm = !(0, sx.o)(gm);
              (0, Nm.reportAnalyticsClick)({
                id: "social.hide_location",
                value: mm ? "on" : "off"
              }), pm(!0), kx.b.setHideSocialLocation(um, mm).then((() => {
                Fm.e.set({
                  hideSocialLocationFrom: mm ? Date.now() : null
                })
              })).finally((() => {
                pm(!1)
              }))
            },
            checked: (0, sx.o)(gm),
            disabled: Bm
          }), Px.t && null === em && !ym && (0, Ox.jsx)(Qx.e, {
            label: Xm("directMessage:allowSetting"),
            onClick: mm => {
              (0, Nm.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: mm ? "on" : "off"
              }), Mm(!0), kx.b.setDirectMessagesOff(um, !mm).then((() => {
                Fm.e.set({
                  directMessagesOff: !mm
                })
              })).catch((mm => {
                console.error("Failed to change whether friends can message the player", mm)
              })).finally((() => {
                Mm(!1)
              }))
            },
            checked: !Km,
            disabled: lm
          }), mx && (0, Ox.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Ox.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Xm("settingsMenu:socialLinks")
            }), Lm && (0, Ox.jsx)(xx.c, {}), !Lm && (0, Ox.jsx)(VQ.d, {
              socialLinks: qm,
              editable: !0,
              userContext: um,
              onLinksUpdated: ax
            })]
          }), !Qm && (0, Ox.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ox.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Xm(jm ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Ox.jsx)(Jx.b, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, cx.f)(um) && (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Ox.jsx)(cx.e, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, Ox.jsx)(CQ, {})]
          }), Qm && (0, Ox.jsx)(CQ, {}), null !== Im && (0, Ox.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Ox.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Ox.jsx)(Tx.f, {
                tierId: Im.tier
              })
            }), (0, Ox.jsx)(Rx, {})]
          }), !Gm && bm && (0, Ox.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Ox.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Ox.jsx)(Tx.f, {
                tierId: Zm.id
              })
            }), null !== fm && (0, Ox.jsx)(dx.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: fm,
              timeLeft: hm ? Um : void 0
            }), (0, Ox.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Ox.jsxs)(Cm.l, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, mQ.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Ox.jsx)(Tx.j, {}), Xm(null !== fm ? "store:upgradeToHyperRank" : Sm.getKey)]
              }), null !== fm && (0, Ox.jsx)(Bx, {
                className: "AccountSettingsHyperRankProlong"
              }), sm]
            }), (0, Ox.jsx)(IQ.b, {
              ...Vm
            })]
          }), Gm && (0, Ox.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Ox.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Ox.jsx)(Tx.f, {
                tierId: Zm.id
              }), Em && (0, Ox.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", Em, ")"]
              })]
            }), wm && (0, Ox.jsx)(Rx, {}), bm && om && (0, Ox.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, ox.$b)(um.superRankInfo) && (0, Ox.jsx)(FQ, {
                subscribable: Zm.id === Sx.g.id,
                days: km.product.days,
                price: km.price,
                buying: Tm,
                onBuyDays: () => {
                  dm(km.id, "accountSettings")
                }
              }), sm]
            }), rm && (0, Ox.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Xm(rm)
            }), (0, Ox.jsx)(IQ.b, {
              ...Vm
            })]
          }), (0, Ox.jsx)(Hx.e, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, Ox.jsx)(sQ, {}), (0, Ox.jsx)(wQ, {}), (0, Ox.jsx)(PQ, {}), Ym.featureFlags.useSocialFeatures && (0, Ox.jsx)(Xa, {})]
        })]
      })
    }));
    var na = Qm(5111),
      ga = Qm(39607),
      Ya = Qm(6111),
      va = Qm(1501),
      ca = Qm(1910),
      Ka = Qm(2762),
      ya = Qm(13702),
      ea = Qm(39617);

    function Fa() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Ka.k)("localPlayerAlive") ? (0, Ox.jsx)(ya.b, {
        icon: "camera-alt",
        title: mm("screenshotMode:title"),
        sub: mm("screenshotMode:entrySub"),
        onClick: ea.d
      }) : null
    }
    var ba = Qm(39627),
      Va = Qm(39634);
    const Da = [.8, .9, 1, 1.1, 1.25];

    function ua(mm, xm) {
      if (null !== mm && "site" !== mm) return xm("disableChat" === mm ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const Pa = (0, am.memo)((function(mm) {
      let {
        inGame: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, cm.A)(), {
        clientEscMenuOptions: Xm,
        showDebugOverlay: Om,
        isTouchScreen: nm
      } = (0, Fm.s)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Km = (0, gm.j)("hideCoordinates"), ym = (0, Zx.d)(), em = (0, Va.f)(Xm, nm);
      let bm = "settingsMenu:showCoordinates",
        Vm = "settingsMenu:showChunkCoordinates";

      function Dm(mm) {
        const xm = new Intl.DisplayNames([mm], {
          type: "language"
        }).of(mm);
        return xm.charAt(0).toUpperCase() + xm.slice(1)
      }
      return Km && (bm = "settingsMenu:showCoordinatesHidden", Vm = "settingsMenu:showChunkCoordinatesHidden"), (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [xm && (0, na.e)() && (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Qm("settingsMenu:inviteLink")
          }), (0, Ox.jsx)(ga.c, {})]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Qm("settingsMenu:language")
          }), (0, Ox.jsx)(Ya.c, {
            options: Object.entries(cm.j).map((mm => {
              let [xm, Qm] = mm;
              return {
                label: (0, Ox.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, Ox.jsx)("img", {
                    src: Qm.flagImg,
                    alt: "flag"
                  }), (0, Ox.jsxs)("span", {
                    children: [Dm(xm), " ", (0, Ox.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", xm, ")"]
                    })]
                  })]
                }),
                value: xm
              }
            })),
            value: am.code,
            onChange: mm => {
              va.g.get().setCurrentLanguage(mm.value)
            }
          })]
        }), (0, Ox.jsx)(Qx.g, {
          label: Qm("settingsMenu:uiSize"),
          options: Da.map((mm => ({
            value: String(mm),
            label: `${Math.round(100*mm)}%`
          }))),
          value: String(Xm.uiSize),
          onChange: mm => {
            Fm.e.setClientEscMenuOptions({
              uiSize: Number(mm)
            })
          },
          circleInfoText: Qm("settingsMenu:uiSizeInfo")
        }), xm && nm && (0, ba.c)() && (0, Ox.jsx)(Fa, {}), !(0, Ym.isMobileApp)() && (0, ca.j)() && Ym.featureFlags.useForceRotateForceFullscreenOverlay && (0, Ox.jsx)(Qx.e, {
          label: Qm("settingsMenu:disableFullscreenMode"),
          checked: Xm.disableFullscreen,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              disableFullscreen: mm
            })
          }
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.e, {
            label: Qm(bm),
            checked: Xm.showCoordinates,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showCoordinates: mm
              })
            },
            disabled: Km
          }), (0, Ox.jsx)(Qx.e, {
            label: Qm(Vm),
            checked: Xm.showChunkCoordinates,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showChunkCoordinates: mm
              })
            },
            disabled: Km
          }), (0, Ox.jsx)(Qx.e, {
            label: Qm("settingsMenu:showFps"),
            checked: Xm.showFPS,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showFPS: mm
              })
            }
          }), Xm.experimentalNewHud && (0, Ox.jsx)(Qx.g, {
            label: Qm("hudInfo:position"),
            options: um.Pb.filter((mm => (0, Va.b)(mm, nm))).map((mm => ({
              value: mm,
              label: Qm(`hudInfo:${mm}`)
            }))),
            value: em,
            onChange: mm => {
              !async function(mm) {
                if ("topRight" === mm) {
                  const mm = fx.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await mm.getResult()) return
                }
                Fm.e.setClientEscMenuOptions({
                  hudInfoPosition: mm
                })
              }(mm)
            },
            circleInfoText: Qm("hudInfo:positionInfo"),
            note: "topRight" === em ? Qm("hudInfo:topRightNote") : void 0
          }), "site" !== ym && (0, Ox.jsx)(Qx.e, {
            label: Qm("settingsMenu:showChat"),
            checked: null === ym && Xm.showChat,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showChat: mm
              })
            },
            disabled: null !== ym,
            note: ua(ym, Qm)
          }), (0, Ox.jsx)(Qx.e, {
            label: Qm("settingsMenu:showDebugOverlay"),
            checked: Om,
            onClick: mm => {
              Fm.e.set({
                showDebugOverlay: mm
              })
            }
          }), (0, Ox.jsx)(Qx.e, {
            label: Qm("settingsMenu:showNewItemIndicator"),
            checked: Xm.showNewItemIndicator,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showNewItemIndicator: mm
              })
            }
          }), (0, Ox.jsx)(Qx.e, {
            label: Qm("settingsMenu:showTeamSymbols"),
            checked: Xm.showTeamSymbols,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showTeamSymbols: mm
              })
            },
            circleInfoText: Qm("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, Ox.jsx)(Qx.e, {
          label: Qm("settingsMenu:legacyNavigationBar"),
          checked: Xm.legacyNavigationBar,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              legacyNavigationBar: mm
            })
          },
          circleInfoText: Qm("settingsMenu:legacyNavigationBarInfo")
        }), (0, Ox.jsx)(Qx.e, {
          label: Qm("newHud:setting"),
          checked: Xm.experimentalNewHud,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              experimentalNewHud: mm
            }), (0, Nm.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: mm ? "on" : "off"
            })
          },
          circleInfoText: Qm("newHud:settingInfo")
        })]
      })
    }));

    function ta(mm) {
      return `${Math.round(100*mm)}%`
    }
    const Ja = (0, am.memo)((function() {
      const {
        t: mm
      } = (0, cm.A)(), {
        soundVolume: xm,
        musicVolume: Qm,
        clientEscMenuOptions: am
      } = (0, Fm.s)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.h, {
            name: mm("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Qm,
            onChange: mm => {
              Fm.e.set({
                musicVolume: Math.round(100 * mm) / 100
              })
            },
            format: ta
          }), (0, Ox.jsx)(Qx.h, {
            name: mm("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: xm,
            onChange: mm => {
              Fm.e.set({
                soundVolume: Math.round(100 * mm) / 100
              })
            },
            format: ta
          })]
        }), (0, Ox.jsx)(Qx.e, {
          label: mm("settingsMenu:showSoundDirections"),
          checked: am.showSoundDirections,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              showSoundDirections: mm
            })
          },
          circleInfoText: mm("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Aa = Qm(1086),
      Za = Qm(3333),
      ka = Qm(3322);
    const oa = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Sa() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, iQ.d)(), {
        mobilePushNotificationsCanAsk: Qm
      } = (0, Fm.s)(["mobilePushNotificationsCanAsk"]), [Xm, Om] = (0, am.useState)(null), [nm, gm] = (0, am.useState)(!1), [Ym, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(!1), bm = (0, am.useCallback)((() => {
        (0, Za.d)().then((mm => {
          xm.current && (Om(mm), gm(!1))
        })).catch((mm => {
          console.error("Failed to load push notification targets:", mm), xm.current && gm(!0)
        }))
      }), [xm]), Vm = (0, am.useCallback)((() => {
        (0, ka.e)().then((mm => {
          xm.current && Km((() => mm))
        }))
      }), [xm]);
      (0, am.useEffect)((() => {
        bm()
      }), [bm]), (0, am.useEffect)((() => {
        Vm()
      }), [Vm, Qm]), (0, Dm.d)(Za.g, bm);
      const um = null === Xm ? [] : Object.keys(oa).filter((mm => Xm[mm] > 0));
      return (0, Ox.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Ox.jsx)("div", {
          className: "SliderText",
          children: mm("notificationSettings:pushNotifications")
        }), null === Xm && nm && (0, Ox.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: mm("notificationSettings:pushTargetsLoadFailed")
        }), null !== Xm && 0 === um.length && (0, Ox.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: mm("notificationSettings:pushTargetsNone")
        }), um.length > 0 && (0, Ox.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: um.map((xm => {
            var Qm;
            return (0, Ox.jsx)("li", {
              children: mm(oa[xm], {
                count: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm[xm]) && void 0 !== Qm ? Qm : 0
              })
            }, xm)
          }))
        }), null !== Ym && (0, Ox.jsx)(Cm.f, {
          className: "PushNotificationSettingsButton",
          loading: ym,
          onClick: () => {
            em(!0), Ym().catch((mm => {
              console.error("Failed to turn on push notifications:", mm)
            })).finally((() => {
              xm.current && (em(!1), Vm())
            }))
          },
          children: mm("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Ta = Qm(5351),
      ra = Qm(3293),
      da = Qm(2196);
    async function sa() {
      return "dailyDropReminderAsked_" + (await vx.userContextManager.getCurrentUserContext()).whamm
    }

    function Ga(mm) {
      return async function(mm) {
        if (mm.remindersOn || (0, Fm.i)(Fm.e.get("gameState"))) return null;
        const xm = await sa();
        if (null !== om.f.getItem(xm)) return null;
        const [Qm, am] = await Promise.all([(0, ka.e)().catch((mm => (console.error("Couldn't tell whether this device can take push notifications:", mm), null))), fa()]);
        if (null === Qm && !am) return null;
        if (null !== Qm && ((0, ra.c)() || (0, ka.h)())) return null;
        return {
          askedKey: xm,
          requester: Qm
        }
      }(mm).catch((mm => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", mm), null)))
    }

    function fa() {
      return (0, Za.d)().then((mm => mm.app + mm.browser + mm.msnPlay > 0), (mm => (console.error("Couldn't tell where push notifications reach this account:", mm), !0)))
    }
    async function ha(mm) {
      const xm = (0, Ta.w)({
          remindersOn: !0
        }),
        Qm = null === mm ? Promise.resolve() : mm(),
        [am, Xm] = await Promise.allSettled([xm, Qm]);
      "rejected" === am.status && console.error("Failed to turn on Lucky Skin Block reminders:", am.reason), "rejected" === Xm.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Xm.reason), "rejected" !== am.status && "rejected" !== Xm.status || da.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Ua = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      Na = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function wa(mm) {
      let {
        setting: xm,
        value: Qm
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), Om = (0, iQ.d)(), [nm, gm] = (0, am.useState)(null), [Ym, Km] = (0, am.useState)(!1), [ym, em] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        "remindersOn" === xm && (0, ka.e)().then((mm => {
          Om.current && em((() => mm))
        }), (mm => {
          console.error("Couldn't tell whether this device can take push notifications:", mm)
        }))
      }), [xm, Om]), (0, Ox.jsx)(Qx.e, {
        className: eQ()({
          DailyDropSettingFailed: Ym
        }),
        label: Xm(Na[xm].label),
        checked: null !== nm && void 0 !== nm ? nm : Qm,
        note: Ym ? Xm("dailyDrop:settingFailed") : void 0,
        onClick: mm => {
          null === nm && (gm(mm), Km(!1), mm && null !== ym && ym().catch((mm => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", mm)
          })), (0, Ta.s)("daily_drop.setting", `${Na[xm].reportAs}_${mm?"on":"off"}`), "remindersOn" === xm && sa().then((mm => {
            om.f.setItem(mm, !0)
          }), (mm => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", mm)
          })), (0, Ta.w)("hidden" === xm ? {
            hidden: mm
          } : {
            remindersOn: mm
          }).catch((mm => {
            console.error(`Failed to save the Lucky Skin Block's ${xm} setting:`, mm), Om.current && Km(!0)
          })).finally((() => {
            Om.current && gm(null)
          })))
        }
      })
    }
    const Ia = (0, am.memo)((function() {
      const {
        t: mm
      } = (0, cm.A)(), {
        clientEscMenuOptions: xm
      } = (0, Fm.s)(["clientEscMenuOptions"]), {
        userContext: Qm
      } = (0, Om.d)(), am = Qm.dailyDrop;
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ym.featureFlags.useSocialFeatures && (0, Ox.jsx)(Qx.g, {
          label: mm("notificationSettings:friendRequests"),
          options: Aa.c.map((xm => ({
            value: xm,
            label: mm(Ua[xm].label)
          }))),
          value: xm.friendRequestNotifications,
          onChange: mm => {
            Fm.e.setClientEscMenuOptions({
              friendRequestNotifications: mm
            })
          },
          circleInfoText: (0, Ox.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Aa.c.map((xm => (0, Ox.jsxs)("div", {
              children: [(0, Ox.jsx)("b", {
                children: mm(Ua[xm].label)
              }), ": ", mm(Ua[xm].info)]
            }, xm)))
          })
        }), Ym.featureFlags.useSocialFeatures && (0, Ox.jsx)(Qx.e, {
          label: mm("settingsMenu:showFriendOnlineToasts"),
          checked: xm.showFriendOnlineToasts,
          onClick: mm => {
            Fm.e.setClientEscMenuOptions({
              showFriendOnlineToasts: mm
            })
          }
        }), null !== am && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(wa, {
            setting: "remindersOn",
            value: am.remindersOn
          }), (0, Ox.jsx)(wa, {
            setting: "hidden",
            value: am.hidden
          })]
        }), (0, Ox.jsx)(Sa, {})]
      })
    }));
    var Ea = Qm(898),
      Ba = Qm(989),
      pa = Qm(1051),
      la = Qm(11097),
      Ma = Qm(6476),
      ia = Qm(23),
      Wa = Qm(1131),
      ja = Qm(1147),
      qa = Qm(1136);

    function za() {
      const {
        t: mm
      } = (0, cm.A)(), {
        clientEscMenuOptions: xm
      } = (0, Fm.s)(["clientEscMenuOptions"]), Qm = (0, qa.k)(Wa.r), Xm = (0, am.useRef)({
        landscape: !1,
        portrait: !1
      });
      Xm.current.landscape ||= (0, ja.e)(), Xm.current.portrait ||= (0, ja.f)();
      const Om = function(mm, xm, Qm) {
        return mm ? xm ? ["portrait", "landscape"] : ["portrait"] : Qm ? ["landscape", "portrait"] : ["landscape"]
      }(Qm, Xm.current.landscape, Xm.current.portrait);
      return (0, Ox.jsx)(Ox.Fragment, {
        children: Om.map((Qm => {
          const am = function(mm) {
              return "portrait" === mm ? "cameraFOVPortrait" : "cameraFOV"
            }(Qm),
            Xm = "portrait" === Qm || Om.length > 1,
            nm = mm("portrait" === Qm ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Ox.jsx)(Qx.h, {
            name: Xm ? `${mm("settingsMenu:fieldOfView")} (${nm})` : mm("settingsMenu:fieldOfView"),
            min: Wa.n,
            max: Wa.m,
            step: 1,
            initValue: xm[am],
            onChange: mm => {
              Fm.e.setClientEscMenuOptions("cameraFOVPortrait" === am ? {
                cameraFOVPortrait: mm
              } : {
                cameraFOV: mm
              })
            }
          }, Qm)
        }))
      })
    }
    var La = Qm(6945),
      Ca = Qm(39637);

    function Ra() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), {
        clientEscMenuOptions: Qm
      } = (0, Fm.s)(["clientEscMenuOptions"]), [Xm, Om] = (0, am.useState)(!1), [nm, gm] = (0, am.useState)(!1), Ym = () => {
        Om((0, Ca.J)()), gm((0, La.d)("pixelScale"))
      };
      (0, am.useEffect)((() => (Ym(), (0, Ca.O)(Ym))), []), (0, Dm.d)("appManagerUpdated|clientEscMenuOptions", Ym);
      const Km = Qm.pixelSmoothing && (nm || Xm) ? (0, Ox.jsx)(Ha, {
        on: !nm
      }) : null;
      return (0, Ox.jsx)(Qx.h, {
        name: xm("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (mm = Qm.pixelScale) && void 0 !== mm ? mm : 1,
        onChange: mm => {
          const xm = mm !== Fm.e.get("clientEscMenuOptions").pixelScale || (0, Ca.F)();
          xm && (0, La.h)("pixelScale"), Fm.e.setClientEscMenuOptions({
            pixelScale: mm
          }), xm && (0, Ca.h)()
        },
        circleInfoText: xm("settingsMenu:pixelScaleInfo"),
        note: Xm ? xm("settingsMenu:pixelScaleLowered") : void 0,
        format: mm => `${mm}x`,
        labelAction: Km
      })
    }

    function Ha(mm) {
      let {
        on: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)();
      return (0, Ox.jsx)(Cm._, {
        ariaLabel: Qm("settingsMenu:pixelScaleAutoLabel"),
        active: xm,
        pressed: xm,
        onClick: () => {
          xm ? (0, La.h)("pixelScale") : ((0, La.c)("pixelScale"), Fm.e.setClientEscMenuOptions({
            pixelScale: (0, Ym.getDeviceDefaultPixelScale)()
          })), (0, Ca.h)()
        },
        children: Qm("settingsMenu:pixelScaleAuto")
      })
    }
    var mX = Qm(39644),
      xX = Qm(39648),
      QX = Qm(39655);

    function aX(mm) {
      var xm, Xm, Om;
      let {
        minChunkAddDist: nm,
        getValue: Km,
        onChange: ym,
        setApplySettingsCallback: em
      } = mm;
      const {
        t: bm
      } = (0, cm.A)(), {
        clientEscMenuOptions: Vm
      } = (0, Fm.s)(["clientEscMenuOptions", "showDistantNametags"]), [, tm] = (0, am.useReducer)((mm => mm + 1), 0);
      (0, Dm.d)("updatedChunkLoadDist", tm);
      const Am = (0, am.useRef)(Vm.antiAliasing),
        Zm = (0, am.useRef)(Vm.useWebGpu),
        [km, Sm] = (0, am.useState)(null),
        [Tm, rm] = (0, am.useState)(!1),
        [dm, sm] = (0, am.useState)((() => (0, Ma.d)(Ym.featureFlags.settings.canUseShaderPacks))),
        [hm] = (0, am.useState)((() => Fm.e.isWebGpuDefaultOff())),
        [Um] = (0, am.useState)(Ba.k),
        [Nm] = (0, am.useState)(pa.h),
        [wm] = (0, am.useState)((() => !0 === om.f.getItem(um.Uc)));
      (0, am.useEffect)((() => {
        let mm = !1;
        return (0, Ym.hasUsableWebGpuAdapter)().then((async xm => {
          const Qm = !xm && await (0, QX.d)();
          mm || (Sm(xm || Qm), rm(Qm))
        })), (0, Ma.h)(Ym.featureFlags.settings.canUseShaderPacks) && (0, la.d)().then((async xm => {
          const am = null !== xm && await async function(mm) {
            const [{
              isShaderPackActive: xm
            }, {
              loadPageShaderPackCompiler: am
            }] = await Promise.all([Qm.e(208).then((() => Qm(11093))), Promise.all([Qm.e(107), Qm.e(204), Qm.e(207)]).then((() => Qm(11064)))]);
            return xm(mm, await am())
          }(xm);
          mm || sm(am)
        })), () => {
          mm = !0
        }
      }), []);
      const Im = (!(dm && !wm) || !Tm) && km,
        Em = function(mm, xm, Qm, am, Xm, Om) {
          return Om ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(mm, xm) {
            return mm && !xm
          }(Qm, am) && !0 === xm ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== xm ? "settingsMenu:newWebGpu" : Xm ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: mm && !1 !== xm,
            disabled: !0 !== xm
          }
        }(Vm.useWebGpu, Im, dm, hm, Um, Nm),
        Bm = (0, gm.j)("lightingOverride"),
        pm = !(0, Pm.F)(Bm);
      let lm = "settingsMenu:enableLighting";
      pm && (lm = Bm ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Mm = mm => {
          var xm, Qm;
          const am = null !== (xm = mm.antiAliasing) && void 0 !== xm ? xm : Vm.antiAliasing,
            Xm = null !== (Qm = mm.useWebGpu) && void 0 !== Qm ? Qm : Vm.useWebGpu,
            Om = am !== Am.current || Xm !== Zm.current;
          em(Om ? Qx.l : null)
        },
        im = (0, gm.j)("fogChunkDistanceOverride"),
        Wm = (0, gm.j)("fogBlockDistanceOverride"),
        jm = !(0, Pm.F)(im) || !(0, Pm.F)(Wm),
        qm = jm ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [zm, Lm] = (0, Jm.b)(nm),
        [Cm, Rm] = (0, xX.d)(nm),
        Hm = bm("settingsMenu:chunkLoadDistanceDeviceLimit"),
        mx = Math.min(null !== (xm = Km("chunkHorizAddDist")) && void 0 !== xm ? xm : nm[0], Cm),
        [xx] = (0, am.useState)((() => Gm("chunkHorizAddDist"))),
        [Xx] = (0, am.useState)((() => Gm("chunkVertAddDist"))),
        nx = !jm && function(mm, xm) {
          return !0 === mm.showFog && mm.fogChunkDistance > xm
        }(Vm, mx);
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.h, {
            name: bm("settingsMenu:horizontalChunkLoadDistance"),
            min: nm[0],
            max: zm,
            selectableMax: Cm,
            cappedNote: Hm,
            cappedNoteOnPush: !0,
            formatLabel: fm(Cm, xx, nm),
            step: 1,
            initValue: mx,
            onChange: mm => {
              !0 === Km("showFog") && mm < Km("fogChunkDistance") && ym("fogChunkDistance", mm), ym("chunkHorizAddDist", mm, xx.toSave(mm, Cm, nm)), ia.k.LK("updatedChunkLoadDist")
            },
            circleInfoText: bm("settingsMenu:chunkLoadDistanceInfo")
          }), (0, Ox.jsx)(Qx.h, {
            name: bm("settingsMenu:verticalChunkLoadDistance"),
            min: nm[1],
            max: Lm,
            selectableMax: Rm,
            cappedNote: Hm,
            cappedNoteOnPush: !0,
            formatLabel: fm(Rm, Xx, nm),
            step: 1,
            initValue: Math.min(null !== (Xm = Km("chunkVertAddDist")) && void 0 !== Xm ? Xm : nm[1], Rm),
            onChange: mm => {
              ym("chunkVertAddDist", mm, Xx.toSave(mm, Rm, nm)), ia.k.LK("updatedChunkLoadDist")
            },
            circleInfoText: bm("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.e, {
            label: bm(qm),
            checked: Vm.showFog,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showFog: mm
              })
            },
            disabled: jm,
            className: eQ()({
              SettingBoxWarning: nx
            })
          }), (0, Ox.jsx)(Qx.h, {
            name: bm("settingsMenu:fogChunkDistance"),
            min: nm[0],
            max: Ea.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Om = Vm.fogChunkDistance) && void 0 !== Om ? Om : nm[0],
            onChange: mm => {
              Fm.e.setClientEscMenuOptions({
                fogChunkDistance: mm
              }), ia.k.LK("fogChunkDistanceChanged", mm)
            },
            circleInfoText: bm("settingsMenu:fogChunkDistanceInfo"),
            disabled: jm || !1 === Km("showFog"),
            className: eQ()({
              SettingBoxWarning: nx
            })
          }), nx && (0, Ox.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: bm("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(za, {}), (0, Ox.jsx)(Ra, {})]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:chunkFadeIn"),
            checked: Vm.chunkFadeIn,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                chunkFadeIn: mm
              })
            },
            circleInfoText: bm("settingsMenu:chunkFadeInInfo")
          }), ax.devTools.supports("chunkBorders") && (0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:showChunkBorders"),
            checked: Vm.showChunkBorders,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                showChunkBorders: mm
              })
            },
            circleInfoText: bm("settingsMenu:showChunkBordersInfo")
          }), (0, Ox.jsx)(Qx.e, {
            label: bm(lm),
            checked: Vm.enableLighting,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                enableLighting: mm
              })
            },
            disabled: pm
          }), (0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:disableViewBobbing"),
            checked: Vm.disableBobbing,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                disableBobbing: mm
              })
            },
            circleInfoText: bm("settingsMenu:disableViewBobbingInfo")
          }), (0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:antiAliasing"),
            checked: Vm.antiAliasing,
            onClick: mm => {
              Mm({
                antiAliasing: mm
              }), (0, La.h)("antiAliasing"), Fm.e.setClientEscMenuOptions({
                antiAliasing: mm
              })
            },
            circleInfoText: bm("settingsMenu:antiAliasingInfo")
          }), (0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:pixelSmoothing"),
            checked: Vm.pixelSmoothing,
            onClick: mm => {
              Fm.e.setClientEscMenuOptions({
                pixelSmoothing: mm
              })
            },
            circleInfoText: bm("settingsMenu:pixelSmoothingInfo")
          }), (0, Ox.jsx)(Qx.e, {
            label: bm("settingsMenu:distantNametags"),
            checked: (0, mX.c)(),
            onClick: mm => {
              Fm.e.set({
                showDistantNametags: mm
              })
            },
            circleInfoText: bm("settingsMenu:distantNametagsInfo")
          }), (0, Ox.jsx)(Qx.e, {
            label: bm(Em.translationKey),
            checked: Em.checked,
            onClick: mm => {
              Mm({
                useWebGpu: mm
              }), Fm.e.setWebGpuSettingByToggle(mm)
            },
            circleInfoText: bm("settingsMenu:newWebGpuInfo"),
            disabled: Em.disabled
          })]
        })]
      })
    }
    var XX = Qm(13670),
      OX = Qm(39661),
      nX = Qm(13685),
      gX = Qm(13706),
      YX = Qm(39670);
    const vX = {
        color: 16777215,
        name: "white"
      },
      cX = {
        color: 0,
        name: "black"
      },
      KX = [vX, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, cX],
      yX = [cX, vX];

    function eX(mm) {
      return `${mm} px`
    }

    function FX(mm) {
      return `${mm}%`
    }

    function bX(mm) {
      let {
        settings: xm,
        onChange: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = (mm, am) => {
        Qm((0, YX.s)(xm, mm, am))
      }, Om = function(mm, Qm) {
        let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eX;
        const {
          min: Om,
          max: nm,
          step: gm
        } = YX.c[mm];
        return (0, Ox.jsx)(Qx.h, {
          name: Qm,
          min: Om,
          max: nm,
          step: gm,
          initValue: xm[mm],
          format: am,
          onChange: xm => {
            Xm(mm, xm)
          }
        }, mm)
      }, nm = (mm, Qm, Om) => (0, Ox.jsx)(gX.b, {
        label: mm,
        value: (0, YX.k)(xm[Qm]),
        swatches: Om.map((mm => {
          let {
            color: xm,
            name: Qm
          } = mm;
          return {
            colour: (0, YX.k)(xm),
            label: am(`crosshairSettings:color_${Qm}`)
          }
        })),
        customLabel: am("crosshairSettings:customColor"),
        onChange: mm => {
          const xm = (0, YX.p)(mm);
          null !== xm && Xm(Qm, xm)
        }
      }), gm = ["lines", "dot", "circle"].filter((mm => xm[mm])), Ym = (mm, Qm, am) => (0, Ox.jsx)(Qx.e, {
        label: Qm,
        checked: xm[mm],
        disabled: 1 === gm.length && gm[0] === mm,
        circleInfoText: am,
        onClick: xm => {
          Xm(mm, xm)
        }
      }, mm), Km = "shapes" === xm.style;
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(Qx.g, {
          label: am("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: am("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: am("crosshairSettings:styleShapes")
          }],
          value: xm.style,
          onChange: mm => {
            Xm("style", mm)
          }
        }), nm(am("crosshairSettings:color"), "color", KX), Om("opacity", am("crosshairSettings:opacity"), FX), !Km && Om("size", am("crosshairSettings:size"), FX), Km && (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ym("lines", am("crosshairSettings:lines")), xm.lines && Om("lineLength", am("crosshairSettings:lineLength")), xm.lines && Om("lineThickness", am("crosshairSettings:lineThickness")), xm.lines && Om("gap", am("crosshairSettings:gap")), xm.lines && Ym("tStyle", am("crosshairSettings:tStyle"))]
        }), Km && (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ym("dot", am("crosshairSettings:dot")), xm.dot && Om("dotSize", am("crosshairSettings:dotSize"))]
        }), Km && (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ym("circle", am("crosshairSettings:circle")), xm.circle && Om("circleRadius", am("crosshairSettings:circleRadius")), xm.circle && Om("circleThickness", am("crosshairSettings:circleThickness"))]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Om("outline", am("crosshairSettings:outline"), (mm => mm > 0 ? eX(mm) : am("crosshairSettings:off"))), xm.outline > 0 && nm(am("crosshairSettings:outlineColor"), "outlineColor", yX)]
        }), Ym("growOnClick", am("crosshairSettings:growOnClick")), Km && Ym("forGuns", am("crosshairSettings:forGuns"), am("crosshairSettings:forGunsInfo"))]
      })
    }
    var VX = Qm(1541),
      DX = Qm(8027),
      uX = Qm(8145),
      PX = Qm(8183),
      tX = Qm(8197);
    const JX = ["sky", "grass", "stone", "sand", "snow", "night"],
      AX = "4rem";

    function ZX(mm) {
      return {
        backgroundImage: `url(${mm})`,
        backgroundSize: `${AX} ${AX}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function kX(mm) {
      return {
        ...(() => {
          switch (mm) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return ZX(DX);
            case "stone":
              return ZX(uX);
            case "sand":
              return ZX(PX);
            case "snow":
              return ZX(tX);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function oX(mm) {
      return Object.freeze({
        ...YX.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...mm
      })
    }
    const SX = [{
        id: "default",
        settings: YX.g
      }, {
        id: "cross",
        settings: oX({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: oX({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: oX({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: oX({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: oX({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: oX({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: oX({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      TX = ["growOnClick", "forGuns"];
    var rX = Qm(39677);

    function dX(mm) {
      let {
        label: xm,
        selected: Qm,
        onClick: am,
        className: Xm,
        style: Om,
        children: nm
      } = mm;
      return (0, Ox.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Qm,
        title: xm,
        "aria-label": xm,
        "data-pad-focusable": !0,
        className: eQ()("CrosshairBackdropSwatch", Xm, {
          Selected: Qm
        }),
        style: Om,
        onClick: am,
        children: nm
      })
    }

    function sX(mm) {
      let {
        backdrop: xm,
        onChange: Qm,
        game: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Xm("crosshairSettings:background"),
        children: [am && (0, Ox.jsx)(dX, {
          label: Xm("crosshairSettings:bg_game"),
          selected: am.selected,
          onClick: am.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Ox.jsx)(Rm.d, {
            name: "cube"
          })
        }), JX.map((mm => (0, Ox.jsx)(dX, {
          label: Xm(`crosshairSettings:bg_${mm}`),
          selected: !(null !== am && void 0 !== am && am.selected) && mm === xm,
          style: kX(mm),
          onClick: () => {
            Qm(mm)
          }
        }, mm)))]
      })
    }

    function GX(mm) {
      let {
        settings: xm,
        touch: Qm,
        backdrop: am,
        onChange: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), nm = function(mm) {
        var xm;
        return null !== (xm = SX.find((xm => (0, YX.r)(xm.settings, mm, TX)))) && void 0 !== xm ? xm : null
      }(xm);
      return (0, Ox.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Om("crosshairSettings:presets"),
        children: SX.map((mm => {
          const gm = (null === nm || void 0 === nm ? void 0 : nm.id) === mm.id;
          return (0, Ox.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": gm,
            "data-pad-focusable": !0,
            className: eQ()("CrosshairPreset", {
              Selected: gm
            }),
            onClick: () => {
              Xm(function(mm, xm) {
                return {
                  ...xm.settings,
                  growOnClick: mm.growOnClick,
                  forGuns: mm.forGuns
                }
              }(xm, mm))
            },
            children: [(0, Ox.jsx)("div", {
              className: "CrosshairPresetStage",
              style: kX(am),
              children: (0, Ox.jsx)(rX.e, {
                settings: mm.settings,
                touch: Qm,
                inPreview: !0
              })
            }), (0, Ox.jsx)("div", {
              className: "CrosshairPresetName",
              children: Om(`crosshairSettings:preset_${mm.id}`)
            })]
          }, mm.id)
        }))
      })
    }
    var fX = Qm(2286);

    function hX(mm, xm) {
      const [Qm, Xm] = (0, am.useState)(!1), Om = () => {
        Xm(!1)
      }, [nm, gm] = (0, am.useState)(!1), Ym = (0, am.useRef)({
        growOnClick: mm.growOnClick,
        forGuns: mm.forGuns
      });
      (0, am.useEffect)((() => {
        const xm = Ym.current;
        Ym.current = {
          growOnClick: mm.growOnClick,
          forGuns: mm.forGuns
        }, (mm.growOnClick && !xm.growOnClick || mm.forGuns && !xm.forGuns) && gm(!0)
      }), [mm.growOnClick, mm.forGuns]), (0, am.useEffect)((() => {
        if (!nm) return;
        const mm = setTimeout((() => {
          gm(!1)
        }), 600);
        return () => {
          clearTimeout(mm)
        }
      }), [nm]);
      const cm = Qm || nm;
      return {
        view: {
          pressed: cm,
          spread: cm && mm.forGuns && !mm.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: mm => {
            !mm.target.closest(xm) && (0, fX.e)(mm.currentTarget, mm.pointerId) && Xm(!0)
          },
          onPointerUp: Om,
          onPointerCancel: Om,
          onLostPointerCapture: Om
        }
      }
    }

    function UX(mm) {
      let {
        settings: xm,
        touch: Qm,
        backdrop: am,
        className: Xm,
        children: Om,
        label: nm
      } = mm;
      const gm = hX(xm, ".CrosshairStageControls");
      return (0, Ox.jsxs)(bQ.e, {
        level: 2,
        className: eQ()("CrosshairStage", Xm),
        style: kX(am),
        ...gm.handlers,
        children: [(0, Ox.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": nm,
          children: (0, Ox.jsx)(rX.e, {
            settings: xm,
            touch: Qm,
            inPreview: !0,
            ...gm.view
          })
        }), Om]
      })
    }
    var NX = Qm(1929);
    const wX = "crosshairFullScreen";

    function IX(mm) {
      let {
        settings: xm,
        touch: Qm,
        backdrop: Om,
        onBackdrop: nm,
        inGame: gm,
        onChange: Ym,
        onClose: Km
      } = mm;
      const {
        t: ym
      } = (0, cm.A)(), em = (0, am.useRef)(null);
      (0, VX.w)("popup", em, Km),
      function(mm) {
        const xm = (0, am.useRef)(mm);
        xm.current = mm, (0, am.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [wX]: !0
          }, "");
          let mm = !1;
          const Qm = () => {
            mm = !0, xm.current()
          };
          return window.addEventListener("popstate", Qm), () => {
            var xm;
            window.removeEventListener("popstate", Qm), !mm && null !== (xm = window.history.state) && void 0 !== xm && xm[wX] && window.history.back()
          }
        }), [])
      }(Km);
      const bm = (0, am.useRef)(Km);
      bm.current = Km, (0, am.useEffect)((() => {
        function mm(mm) {
          "Escape" === mm.key && (mm.stopPropagation(), bm.current())
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), []);
      const Vm = hX(xm, ".CrosshairFullScreenPanel"),
        [Dm, um] = (0, am.useState)(!0),
        Pm = Dm && gm;
      (0, am.useEffect)((() => {
        if (Pm) return Fm.e.set({
          crosshairGameView: !0
        }), () => {
          Fm.e.set({
            crosshairGameView: !1
          })
        }
      }), [Pm]);
      const [tm, Jm] = (0, am.useState)(!0);
      return (0, Xm.createPortal)((0, Ox.jsxs)("div", {
        ref: em,
        className: "CrosshairFullScreen",
        style: Pm ? void 0 : kX(Om),
        ...Vm.handlers,
        children: [(0, Ox.jsx)(rX.e, {
          settings: xm,
          touch: Qm,
          inEditor: !0,
          ...Vm.view
        }), (0, Ox.jsxs)(bQ.e, {
          level: 2,
          className: eQ()("CrosshairFullScreenPanel", {
            Collapsed: !tm
          }),
          children: [(0, Ox.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Ox.jsx)(sX, {
              backdrop: Om,
              onChange: mm => {
                um(!1), nm(mm)
              },
              game: gm ? {
                selected: Pm,
                onSelect: () => {
                  um(!0)
                }
              } : void 0
            }), (0, Ox.jsx)(Cm._, {
              className: "CrosshairPanelToggle",
              ariaLabel: ym(tm ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Jm(!tm)
              },
              children: (0, Ox.jsx)(Rm.d, {
                name: tm ? "caret-up" : "pen"
              })
            }), (0, Ox.jsx)(Cm.f, {
              className: "CrosshairFullScreenDone",
              onClick: Km,
              padDefaultFocus: !0,
              children: ym("crosshairSettings:done")
            })]
          }), tm && (0, Ox.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Ox.jsx)(GX, {
              settings: xm,
              touch: Qm,
              backdrop: Om,
              onChange: Ym
            }), (0, Ox.jsx)(bX, {
              settings: xm,
              onChange: Ym
            })]
          })]
        })]
      }), (0, NX.g)())
    }
    var EX = Qm(5124),
      BX = Qm(39687);

    function pX(mm) {
      let {
        settings: xm,
        onChange: Qm
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), Om = (0, BX.h)(xm), [nm, gm] = (0, EX.m)(), [Ym, Km] = (0, am.useState)(!1), ym = (0, am.useRef)(null), [em, Fm] = (0, EX.m)(), [bm, Vm] = (0, am.useState)(!1);
      return (0, Ox.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Ox.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Ox.jsxs)(Cm._, {
            className: eQ()("CrosshairCopy", {
              ActiveSecondaryButton: nm
            }),
            onClick: () => {
              (0, EX.l)(Om, {
                useShareSheet: !1,
                onOutcome: mm => {
                  Km("failed" === mm), "copied" === mm && gm()
                }
              })
            },
            children: [(0, Ox.jsx)(Rm.d, {
              name: nm ? "check" : "copy"
            }), " ", Xm(nm ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Ox.jsx)(mx.b, {
            className: "CrosshairPaste",
            domRef: ym,
            ariaLabel: Xm("crosshairSettings:paste"),
            placeholderText: Xm("crosshairSettings:paste"),
            onValueChange: mm => {
              const xm = (0, BX.g)(mm);
              Vm(!xm && mm.trim().length >= BX.c), xm && (Qm(xm), ym.current.value = "", Fm())
            }
          })]
        }), Ym && (0, Ox.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Om,
          "aria-label": Xm("crosshairSettings:copy"),
          onFocus: mm => {
            mm.currentTarget.select()
          }
        }), (0, Ox.jsxs)("div", {
          "aria-live": "polite",
          children: [bm && (0, Ox.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Xm("crosshairSettings:pasteInvalid")
          }), em && !bm && (0, Ox.jsx)("div", {
            className: "CrosshairShareNote",
            children: Xm("crosshairSettings:applied")
          })]
        })]
      })
    }
    var lX = Qm(39696);
    let MX = "sky";

    function iX() {
      const {
        t: mm
      } = (0, cm.A)(), {
        isTouchScreen: xm,
        gameState: Qm,
        clientEscMenuOptions: Xm
      } = (0, Fm.s)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Om = (0, lX.l)(), [nm, gm] = (0, am.useState)(MX), Ym = mm => {
        MX = mm, gm(mm)
      }, [Km, ym] = (0, am.useState)(!1);
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Ox.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Ox.jsx)(UX, {
            className: "CrosshairPreviewStage",
            settings: Om,
            touch: xm,
            backdrop: nm,
            label: mm("crosshairSettings:preview"),
            children: (0, Ox.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Ox.jsx)(sX, {
                backdrop: nm,
                onChange: Ym
              }), (0, Ox.jsxs)(Cm._, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  ym(!0)
                },
                children: [(0, Ox.jsx)(Rm.d, {
                  name: "expand"
                }), " ", mm("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Ox.jsx)("div", {
          className: "SettingBox",
          children: (0, Ox.jsx)(GX, {
            settings: Om,
            touch: xm,
            backdrop: nm,
            onChange: lX.f
          })
        }), (0, Ox.jsx)(pX, {
          settings: Om,
          onChange: lX.f
        }), xm && (0, Ox.jsx)(nX.d, {
          note: (0, OX.f)(xm, Xm.touchActionButtons) ? mm("crosshairSettings:touchNote") : void 0
        }), (0, Ox.jsx)(bX, {
          settings: Om,
          onChange: lX.f
        }), Km && (0, Ox.jsx)(IX, {
          settings: Om,
          touch: xm,
          backdrop: nm,
          onBackdrop: Ym,
          inGame: "inGame" === Qm,
          onChange: lX.f,
          onClose: () => {
            ym(!1)
          }
        })]
      })
    }
    var WX = Qm(13678),
      jX = Qm(8736),
      qX = Qm(39699),
      zX = Qm(7234),
      LX = Qm(2659),
      CX = Qm(39705),
      RX = Qm(10867),
      HX = Qm(1095);
    const mO = (0, am.memo)((function() {
      const {
        clientEscMenuOptions: mm
      } = (0, Fm.s)(["clientEscMenuOptions"]), {
        recording: xm,
        clipping: Qm,
        hasClipBuffer: Xm
      } = (0, Ka.k)("replayRecorder"), Om = (0, Ka.h)("connectedGame", (mm => mm.replay)), nm = (0, zX.j)(), Ym = !1 === (0, gm.j)("canRecordReplays"), cm = !(0, CX.j)();
      (0, am.useEffect)((() => {
        Km.gameBridge.send("setRecorderPrefs", {
          clipping: mm.enableClipping,
          clipSeconds: mm.clipDurationSeconds
        })
      }), [mm.enableClipping, mm.clipDurationSeconds]);
      const ym = nm || Om,
        em = !ym && !Ym && !cm,
        Vm = xm || em,
        Dm = em,
        um = Dm && Qm && !xm;

      function Pm() {
        Vm && Km.gameBridge.send("toggleRecording", null)
      }
      return (0, Ox.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: xm ? (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsxs)(Cm.T, {
                className: "ReplayViewerCategoryButton",
                onClick: Pm,
                disabled: !Vm,
                children: [(0, Ox.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Ox.jsx)(LX.d, {
                  noaAction: "recordGame"
                })]
              }), (0, Ox.jsx)(qX.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Ox.jsxs)(Cm.f, {
              className: "ReplayViewerCategoryButton",
              onClick: Pm,
              disabled: !Vm,
              children: [(0, Ox.jsx)("span", {
                children: "Start Recording"
              }), (0, Ox.jsx)(LX.d, {
                noaAction: "recordGame"
              })]
            })
          }), cm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: RX.d.appCantSave.text
          }), Ym && !cm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), ym && !xm && !cm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ox.jsx)(Qx.e, {
            label: "Enable clipping",
            checked: mm.enableClipping,
            disabled: !Dm,
            onClick: function(mm) {
              Dm && Fm.e.setClientEscMenuOptions({
                enableClipping: mm
              })
            },
            className: eQ()({
              SettingBoxDisabled: !Dm
            })
          }), (0, Ox.jsx)(Qx.h, {
            name: "Clip duration (seconds)",
            min: HX.i,
            max: HX.e,
            step: HX.b,
            initValue: mm.clipDurationSeconds,
            onChange: function(mm) {
              Fm.e.setClientEscMenuOptions({
                clipDurationSeconds: mm
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Dm || !mm.enableClipping
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsxs)(Cm.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              um && Km.gameBridge.send("saveClip", null)
            },
            disabled: !um,
            children: [(0, Ox.jsx)("span", {
              children: "Record clip"
            }), (0, Ox.jsx)(LX.d, {
              noaAction: "recordClip"
            })]
          }), mm.enableClipping && !Xm && Dm && !xm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), xm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsxs)(Cm.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, zX.h)(!0), bm.d.close()
            },
            disabled: nm,
            children: [(0, Ox.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Ox.jsx)(LX.d, {
              noaAction: "replayViewerOpen"
            })]
          }), nm && (0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Ox.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));

    function xO(mm, xm) {
      const Qm = 10 ** xm;
      return Math.round(mm * Qm) / Qm
    }

    function QO(mm, xm) {
      return `${xO(mm,1)}x${xO(xm,1)}`
    }

    function aO(mm, xm, Qm, am) {
      return `${QO(mm,xm)}+${xO(Qm,1)}+${xO(am,1)}`
    }

    function XO() {
      var mm, xm;
      const Qm = [`inner ${QO(window.innerWidth,window.innerHeight)}`, `screen ${QO(window.screen.width,window.screen.height)}`],
        am = window.visualViewport;
      am && Qm.push(`visual ${aO(am.width,am.height,am.offsetLeft,am.offsetTop)}@${xO(am.scale,2)}`), Qm.push(`dpr ${xO(window.devicePixelRatio,2)}`, "fullscreen " + ((0, ca.s)() ? "yes" : "no"));
      const Xm = null === (mm = window.screen.orientation) || void 0 === mm ? void 0 : mm.type;
      Xm && Qm.push(`orientation ${Xm}`);
      const Om = null !== (xm = document.getElementById("wasm-game-canvas")) && void 0 !== xm ? xm : document.getElementById("noa-canvas");
      if (Om) {
        const mm = Om.getBoundingClientRect(),
          xm = "hidden" === getComputedStyle(Om).visibility ? " hidden" : "";
        Qm.push(`canvas ${aO(mm.width,mm.height,mm.left,mm.top)}${xm}`)
      } else Qm.push("canvas none");
      return Qm.join(" ")
    }
    let OO = null;
    const nO = ["bug", "feedback"],
      gO = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      YO = ["idea", "balance", "like", "dislike", "other"],
      vO = {
        bug: gO,
        feedback: YO
      },
      cO = ["minor", "moderate", "urgent"];
    const KO = ["image/png", "image/jpeg", "image/webp"],
      yO = [...KO, "video/mp4", "video/webm"];
    const eO = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      FO = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var bO = Qm(39713),
      VO = Qm(1493);
    const DO = 1024 * Number.parseInt("32KB", 10),
      uO = ["recentErrors", "deviceLines"];

    function PO(mm) {
      var xm;
      return (new TextEncoder).encode(null !== (xm = JSON.stringify(mm)) && void 0 !== xm ? xm : "").length
    }

    function tO(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var mm, xm;
          const Qm = null !== (mm = null === (xm = vx.userContextManager.peekCurrentUserContext()) || void 0 === xm ? void 0 : xm.getMetricsCookies()) && void 0 !== mm ? mm : null;
          return DO - (null === Qm ? 4096 : PO(Qm) + 512)
        }(),
        Qm = mm;
      for (const am of uO) {
        if (PO(Qm) <= xm) break;
        const mm = {
          ...Qm.context
        };
        delete mm[am], Qm = {
          ...Qm,
          context: mm
        }
      }
      return Qm
    }
    var JO = Qm(451),
      AO = Qm(715),
      ZO = Qm(1977),
      kO = Qm(2345),
      oO = Qm(7954),
      SO = Qm(2552),
      TO = Qm(1747),
      rO = Qm(1210);
    async function dO(mm, xm) {
      let Qm;
      const am = new Promise((mm => {
        Qm = setTimeout((() => {
          mm(!1)
        }), xm)
      }));
      try {
        return await Promise.race([mm.then((() => !0)), am])
      } finally {
        clearTimeout(Qm)
      }
    }
    var sO = Qm(1189),
      GO = Qm(10442),
      fO = Qm(1582),
      hO = Qm(8532),
      UO = Qm(5031),
      NO = Qm(1753);
    const wO = [
      [UO.t.Keyboard, "typing"],
      [UO.t.KeysDisabled, "keys off"],
      [UO.t.LookFrozen, "look frozen"],
      [UO.t.ClicksSuppressed, "clicks swallowed"],
      [UO.t.Qte, "qte"],
      [UO.t.TouchControls, "touch controls"],
      [UO.t.Menu, "menu"],
      [UO.t.InventoryOpen, "inventory"],
      [UO.t.ScreenshotMode, "screenshot mode"]
    ];

    function IO(mm) {
      return `${Math.max(0,Math.round(mm/1e3))}s`
    }

    function EO(mm) {
      try {
        return (0, GO.j)(mm).slice(0, 60)
      } catch {
        return `block ${mm}`
      }
    }

    function BO(mm, xm) {
      switch (mm[xm + hO.o.Rule]) {
        case hO.R.Default:
          return "game default";
        case hO.R.Cell:
          return "block rule";
        case hO.R.Type:
          return "block type rule";
        case hO.R.Area: {
          const Qm = xm + hO.o.Area,
            [am, Xm, Om] = [mm[Qm], mm[Qm + 1], mm[Qm + 2]];
          return Xm >= 1e4 ? `area rule ${am}x${Om} full height` : `area rule ${am}x${Xm}x${Om}`
        }
        default:
          return `rule ${mm[xm+hO.o.Rule]}`
      }
    }

    function pO(mm) {
      const xm = mm[hO.o.Block];
      return 0 === xm ? "target none" : `target ${EO(xm)}, ${1===mm[hO.o.CanChange]?"can":"can't"} change it (${BO(mm,0)})`
    }

    function lO() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: xm,
        tF: Qm,
        refusedAtMs: am
      } = (0, NO.u)();
      if (null === xm || xm.length < hO.o.Words) return;
      const Xm = [pO(xm)];
      if (null === Qm) Xm.push("pointer never locked");
      else {
        const xm = IO(mm - Qm.atMs),
          am = null === Qm.xJ ? "" : ` after ${IO(Qm.xJ)} on`;
        Xm.push(Qm.locked ? `pointer lock on ${xm}` : `pointer lock off ${xm}${am}`)
      }
      Xm.push(null === am ? "no refusal" : `last refusal ${IO(mm-am)} ago${function(mm){const xm=mm[hO.o.Refused+hO.o.Block],Qm=1===mm[hO.o.Refused+hO.o.CanChange]?", can change it now":"";return 0===xm?"":` on ${EO(xm)} (${BO(mm,hO.o.Refused)}${Qm})`}(xm)}`);
      const Om = xm[hO.o.Undos];
      Xm.push(0 === Om ? "no server undo" : `server undos ${Om} in a minute, last ${IO(xm[hO.o.UndoAgeMs])} ago`), 1 === xm[hO.o.AltHeld] && Xm.push("alt held"), 1 === xm[hO.o.BreakHeld] && Xm.push("break held");
      const nm = xm[hO.o.Capture],
        gm = wO.filter((mm => {
          let [xm] = mm;
          return 0 !== (nm & xm)
        })).map((mm => {
          let [, xm] = mm;
          return xm
        }));
      Xm.push(`capture ${0===gm.length?"none":gm.join("+")}`);
      const Ym = (0, fO.x)();
      return Xm.push(`open menus ${0===Ym.length?"none":Ym.join("+")}`), Xm.join("; ").slice(0, eO.breakStateLength)
    }
    var MO = Qm(2501);
    async function iO(mm) {
      const xm = eO,
        am = (0, rO.e)(),
        Xm = {
          build: "" === am ? String(JO.c) : `${JO.c}+${am}`,
          client: SO.o.client,
          site: tm.siteUsed,
          userAgent: navigator.userAgent.slice(0, xm.userAgentLength),
          language: va.g.get().getCurrentLanguageCode()
        },
        Om = (0, sO.s)();
      null !== Om && (Xm.visitSessionId = Om);
      const nm = (0, ZO.b)().route.slice(0, xm.routeLength);
      "" !== nm && (Xm.route = nm), Xm.viewport = function() {
        var mm;
        return null !== (mm = OO) && void 0 !== mm ? mm : XO()
      }().slice(0, xm.stringLength);
      const gm = (0, oO.h)();
      null !== gm && (Xm.replayRecordingId = gm);
      const Ym = kO.appBridge.appHello;
      if (Ym) {
        Xm.app = {
          platform: Ym.platform
        };
        const mm = [Ym.appVersion, "" === Ym.build ? "" : `(${Ym.build})`].filter(Boolean).join(" ");
        "" !== mm && (Xm.app.version = mm.slice(0, xm.stringLength))
      }
      const cm = (0, NO.x)();
      null !== cm.renderBackend && (Xm.renderBackend = cm.renderBackend.slice(0, xm.stringLength));
      const Km = (0, TO.e)();
      if (null !== Km.gameNameWithVariation) {
        Xm.game = Km.gameNameWithVariation, null !== Km.lobbyName && (Xm.lobby = (0, AO.w)(Km.lobbyName) ? String(Km.lobbyName) : "private");
        const mm = function(mm) {
          if (null !== mm) try {
            return new URL(mm).host || void 0
          } catch {
            return
          }
        }(Km.websocketUrl);
        void 0 !== mm && (Xm.serverId = mm.slice(0, xm.stringLength)), null !== cm.fps && (Xm.fps = Math.round(10 * cm.fps) / 10), null !== cm.pingMs && (Xm.pingMs = Math.round(cm.pingMs));
        const Qm = lO();
        void 0 !== Qm && (Xm.breakState = Qm)
      } else void 0 !== mm && "" !== mm && (Xm.game = mm.slice(0, xm.stringLength));
      const ym = function() {
        const mm = eO.recentErrorFieldLength;
        return (0, MO.p)().slice(-eO.recentErrors).map((xm => {
          let {
            atMs: Qm,
            kind: am,
            code: Xm,
            message: Om,
            fingerprint: nm
          } = xm;
          const gm = {
            atMs: Math.round(Qm),
            kind: am.slice(0, mm),
            code: Xm.slice(0, mm),
            message: Om
          };
          return null !== nm && (gm.fingerprint = nm), gm
        }))
      }();
      ym.length > 0 && (Xm.recentErrors = ym);
      const em = await async function() {
        let mm;
        return await dO((async () => {
          const xm = await Qm.e(38).then((() => Qm(14139)));
          await dO(xm.clientHintsRead, 300), mm = xm.debugDeviceLines().slice(0, eO.deviceLines).map((mm => mm.slice(0, eO.deviceLineLength)))
        })().catch((mm => {
          console.warn("The player report's device lines didn't load", mm)
        })), 1500), mm
      }();
      return void 0 !== em && (Xm.deviceLines = em), Xm
    }
    var WO = Qm(7287);

    function jO(mm) {
      const {
        maxAttachments: xm,
        contentTypes: Qm
      } = function(mm) {
        return mm ? {
          maxAttachments: 2,
          contentTypes: KO
        } : {
          maxAttachments: 5,
          contentTypes: yO
        }
      }(mm);
      return {
        maxFiles: xm,
        contentTypes: Qm,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function qO() {
      return jO(function() {
        var mm;
        const xm = null === (mm = vx.userContextManager.peekCurrentUserContext()) || void 0 === mm ? void 0 : mm.signedInAccountId();
        return void 0 === xm || null === xm
      }())
    }

    function zO(mm, xm) {
      let {
        kind: Qm,
        category: am,
        severity: Xm,
        text: Om,
        files: nm
      } = mm;
      if (!(Qm in vO)) return "invalid";
      if (!vO[Qm].includes(am)) return "badCategory";
      if (! function(mm, xm) {
          return void 0 === xm || null === xm ? "bug" !== mm : cO.includes(xm)
        }(Qm, Xm)) return "badSeverity";
      if (Om.length < xm.minTextLength) return "textTooShort";
      if (Om.length > xm.maxTextLength) return "textTooLong";
      if (nm.length > xm.maxFiles) return "tooManyAttachments";
      for (const gm of nm) {
        if (!xm.contentTypes.includes(gm.type)) return "attachmentTypeNotAllowed";
        if (gm.size < 1) return "invalid";
        if (gm.size > xm.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function LO(mm, xm) {
      const Qm = new Set,
        am = new Set;
      return await Promise.all(mm.map((async mm => {
        const Xm = xm[mm.index];
        void 0 === Xm || am.has(mm.index) || (am.add(mm.index), await async function(mm, xm) {
          try {
            const Qm = await fetch(mm.uploadUrl, {
                method: "PUT",
                headers: mm.headers,
                body: xm,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, VO.y)(bO.v + (0, bO.w)(xm.size))
              }),
              am = Qm.ok || 412 === Qm.status;
            return am || console.warn(`A player report attachment's upload was answered ${Qm.status}`), am
          } catch (Qm) {
            return console.warn("A player report attachment didn't upload", Qm instanceof Error ? Qm.name : ""), !1
          }
        }(mm, Xm) && Qm.add(mm.index))
      }))), xm.flatMap(((mm, xm) => Qm.has(xm) ? [] : [xm]))
    }

    function CO(mm) {
      if (!(mm instanceof Px.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === mm.httpCode) {
        const xm = mm.responseBody,
          Qm = function(mm) {
            return "string" === typeof mm && FO.includes(mm)
          }(null === xm || void 0 === xm ? void 0 : xm.reason) ? xm.reason : "invalid";
        return "disabled" === Qm ? ((0, WO.b)(), {
          ok: !1,
          reason: Qm
        }) : "rateLimited" === Qm ? {
          ok: !1,
          reason: Qm
        } : {
          ok: !1,
          reason: "refused",
          refusal: Qm
        }
      }
      return 429 === mm.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === mm.httpCode || 400 === mm.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function RO(mm) {
      return (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${lQ.clientSideServerUrls.indexUrl}/index/player-report/submit`, mm, {
        retries: 0
      })
    }
    async function HO(mm) {
      try {
        if ((0, WO.k)()) return {
          ok: !1,
          reason: "disabled"
        };
        const Qm = {
            ...mm,
            text: mm.text.trim(),
            files: [...mm.files]
          },
          am = zO(Qm, qO());
        if (null !== am) return {
          ok: !1,
          reason: "refused",
          refusal: am
        };
        const Xm = Qm.files.map((mm => ({
            contentType: mm.type,
            byteLength: mm.size
          }))),
          Om = await iO(Qm.game).catch((mm => (console.warn("A player report's context couldn't be read", mm), {}))),
          nm = {
            kind: Qm.kind,
            category: Qm.category,
            text: Qm.text,
            attachments: Xm,
            context: Om
          };
        let gm;
        void 0 !== Qm.severity && (nm.severity = Qm.severity);
        try {
          gm = await async function(mm) {
            const xm = tO(mm);
            try {
              return await RO(xm)
            } catch (Qm) {
              const am = tO(mm, 0);
              if (!(Qm instanceof Px.d) || 413 !== Qm.httpCode || JSON.stringify(am) === JSON.stringify(xm)) throw Qm;
              return await RO(am)
            }
          }(nm)
        } catch (xm) {
          return CO(xm)
        }
        const Ym = !0 === gm.attachmentsRefused,
          cm = Ym ? [] : await LO(Array.isArray(gm.uploads) ? gm.uploads : [], Qm.files);
        return {
          ok: !0,
          reportId: String(gm.reportId),
          attachmentsFailed: cm.length,
          attachmentsRefused: Ym
        }
      } catch (Qm) {
        return console.warn("A player report couldn't be sent", Qm instanceof Error ? Qm.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var mn = Qm(5911),
      xn = Qm(7291);
    const Qn = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      an = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      Xn = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      On = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      nn = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      gn = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Yn = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      vn = 1048576;

    function cn(mm) {
      return mm.contentTypes.some((mm => mm.startsWith("video/")))
    }

    function Kn(mm) {
      return {
        min: String(mm.minTextLength),
        max: String(mm.maxFiles),
        size: String(Math.floor(mm.maxFileBytes / vn))
      }
    }
    const yn = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function en(mm, xm) {
      return "attachmentTypeNotAllowed" !== mm || cn(xm) ? yn[mm] : "feedback:fileTypeImages"
    }
    var Fn = Qm(6744);
    const bn = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Vn(mm) {
      var xm;
      const Qm = null === (xm = /\.([a-z0-9]+)$/i.exec(mm.name)) || void 0 === xm ? void 0 : xm[1].toLowerCase(),
        am = "" === mm.type && void 0 !== Qm ? bn[Qm] : void 0;
      return void 0 === am ? mm : new File([mm], mm.name, {
        type: am,
        lastModified: mm.lastModified
      })
    }

    function Dn(mm, xm) {
      return mm.contentTypes.some((mm => mm === xm))
    }

    function un(mm) {
      let {
        files: xm,
        onChange: Qm,
        limits: Xm,
        disabled: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), gm = (0, am.useRef)(null), [Ym, Km] = (0, am.useState)(null), ym = Kn(Xm);
      return (0, Ox.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Ox.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Ox.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [cn(Xm) && nm("feedback:attachHintClips", ym), !cn(Xm) && nm("feedback:attachHintImages", ym)]
          }), (0, Ox.jsx)("input", {
            ref: gm,
            type: "file",
            accept: Xm.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: mm => {
              var am;
              const Om = Array.from(null !== (am = mm.target.files) && void 0 !== am ? am : []);
              mm.target.value = "";
              const nm = function(mm, xm, Qm) {
                const am = [...mm];
                let Xm = null;
                for (const Om of xm.map(Vn)) {
                  let mm = null;
                  Dn(Qm, Om.type) ? 0 === Om.size ? mm = "invalid" : Om.size > Qm.maxFileBytes ? mm = "attachmentTooLarge" : am.length >= Qm.maxFiles && (mm = "tooManyAttachments") : mm = "attachmentTypeNotAllowed", null === mm ? am.push(Om) : Xm ??= mm
                }
                return {
                  files: am,
                  refusal: Xm
                }
              }(xm, Om, Xm);
              Km(nm.refusal), Qm(nm.files)
            }
          }), (0, Ox.jsx)(Cm.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: Om || xm.length >= Xm.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Fn.i)(gm.current)
            },
            children: nm("feedback:attach")
          })]
        }), xm.length > 0 && (0, Ox.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: xm.map(((mm, am) => {
            return (0, Ox.jsxs)(bQ.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, Ox.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: mm.name
              }), (0, Ox.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Xm = mm.size, Xm >= vn ? `${(Xm/vn).toFixed(1)} MB` : `${Math.max(1,Math.round(Xm/1024))} KB`)
              }), (0, Ox.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": nm("feedback:removeFile", {
                  name: mm.name
                }),
                onClick: () => {
                  Km(null), Qm(xm.filter(((mm, xm) => xm !== am)))
                },
                children: (0, Ox.jsx)(Rm.d, {
                  name: "xmark"
                })
              })]
            }, `${am}:${mm.name}`);
            var Xm
          }))
        }), null !== Ym && (0, Ox.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: nm(en(Ym, Xm), ym)
        })]
      })
    }

    function Pn(mm, xm, Qm) {
      return mm.attachmentsRefused && xm > 0 ? "feedback:sentWithoutAttachments" : mm.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Yn[Qm]
    }

    function tn(mm) {
      let {
        onSent: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        gameState: Xm
      } = (0, Fm.s)(["gameState"]), Om = qO(), [nm] = (0, am.useState)(xn.f), {
        opened: gm
      } = nm, [Km, ym] = (0, am.useState)(gm.kind), [em, Vm] = (0, am.useState)(gm.categories), [Dm, Pm] = (0, am.useState)(gm.severities), [tm, Jm] = (0, am.useState)(gm.text), [Am, Zm] = (0, am.useState)(gm.game), [km, om] = (0, am.useState)([]), [Sm, Tm] = (0, am.useState)(!1), [rm, dm] = (0, am.useState)(null), [sm, Gm] = (0, am.useState)(0), fm = (0, am.useRef)(!0), hm = (0, am.useRef)(!1), Um = (0, am.useRef)(gm);
      Um.current = {
        kind: Km,
        categories: em,
        severities: Dm,
        text: tm,
        game: Am
      }, (0, am.useEffect)((() => () => {
        fm.current = !1, hm.current || (0, xn.h)(Um.current, nm)
      }), [nm]);
      const Nm = "bug" === Km,
        wm = em[Km],
        Im = Dm[Km],
        Em = tm.trim(),
        Bm = Em.length >= Om.minTextLength,
        pm = null !== wm && Bm && !Sm,
        lm = "inGame" !== Xm,
        Mm = !(0, Ym.isMobileApp)(),
        im = Kn(Om),
        Wm = async () => {
          if (null === wm || !pm) return;
          Tm(!0), dm(null);
          const mm = Am.trim(),
            Qm = {
              kind: Km,
              category: wm,
              ...null === Im ? {} : {
                severity: Im
              },
              text: Em,
              files: km,
              ...lm && "" !== mm ? {
                game: mm
              } : {}
            },
            am = Um.current;
          let Xm;
          hm.current = !0, (0, xn.i)(am, nm.owner);
          try {
            Xm = await HO(Qm)
          } catch (Ym) {
            console.warn("The feedback form's report threw", Ym), Xm = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Xm.ok) return (0, xn.c)(am), da.i.showMessage({
            translationKey: Pn(Xm, km.length, Km)
          }), void xm();
          if (!fm.current) {
            const mm = "disabled" === Xm.reason ? "feedback:disabled" : (0, xn.e)(am) ? "feedback:failedKept" : "feedback:failed";
            return void da.i.showMessage({
              translationKey: mm
            })
          }
          const gm = function(mm, xm) {
            switch (mm.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return en(mm.refusal, xm);
              default:
                return "feedback:failed"
            }
          }(Xm, Om);
          hm.current = !1, Tm(!1), dm(gm)
        }, jm = Nm ? gO.map((mm => ({
          value: mm,
          label: Qm(an[mm])
        }))) : YO.map((mm => ({
          value: mm,
          label: Qm(Xn[mm])
        })));
      return (0, Ox.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Ox.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Sm,
          children: (0, Ox.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Ox.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Ox.jsx)(mn.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Qm("feedback:title"),
                options: nO.map((mm => ({
                  value: mm,
                  label: Qm(Qn[mm])
                }))),
                value: Km,
                onChange: ym
              })
            }), (0, Ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Qm("feedback:type")
              }), (0, Ox.jsx)(Ya.c, {
                options: jm,
                value: null !== wm && void 0 !== wm ? wm : "",
                placeholder: Qm("feedback:chooseType"),
                disabled: Sm,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: mm => {
                  if (Nm && "social" === mm.value) return Gm(sm + 1), void
                  function(mm) {
                    "inGame" === mm ? (bm.d.openPage(um.r.LOBBY_LEADERBOARD), da.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Ym.featureFlags.useSocialFeatures ? (bm.d.openPage(um.r.SOCIAL), da.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : da.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Xm);
                  Vm(Nm ? {
                    ...em,
                    bug: mm.value
                  } : {
                    ...em,
                    feedback: mm.value
                  })
                }
              }, `${Km}-${sm}`)]
            }), (0, Ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Qm(On[Km])
              }), (0, Ox.jsx)(mn.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Qm(On[Km]),
                options: cO.map((mm => ({
                  value: mm,
                  label: Qm(nn[Km][mm])
                }))),
                value: Im,
                onChange: mm => {
                  Pm({
                    ...Dm,
                    [Km]: mm
                  })
                }
              })]
            }), lm && (0, Ox.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ox.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Qm("general:game")
              }), (0, Ox.jsx)(mx.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: gm.game,
                placeholderText: Qm("feedback:gamePlaceholder"),
                ariaLabel: Qm("feedback:gamePlaceholder"),
                onValueChange: Zm
              })]
            }), (0, Ox.jsx)(mx.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Om.maxTextLength,
              defaultValue: gm.text,
              placeholderText: Qm(gn[Km]),
              ariaLabel: Qm(gn[Km]),
              onValueChange: Jm
            }), (0, Ox.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Ox.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Bm && Qm("feedback:tooShort", im), Bm && null === wm && Qm("feedback:chooseTypeToSend")]
              }), (0, Ox.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${tm.length} / ${Om.maxTextLength}`
              })]
            }), Mm && (0, Ox.jsx)(un, {
              files: km,
              onChange: om,
              limits: Om,
              disabled: Sm
            }), Nm && (0, Ox.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Qm("feedback:playerReportNote")
            })]
          })
        }), null !== rm && (0, Ox.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Qm(rm, im)
        }), (0, Ox.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Ox.jsx)(Cm.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Wm()
            },
            disabled: !pm,
            loading: Sm,
            children: Qm("feedback:send")
          })
        })]
      })
    }

    function Jn() {
      const [mm, xm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        ! function() {
          try {
            OO = XO()
          } catch (mm) {
            OO = null, console.warn("The player report's viewport wasn't read", mm)
          }
        }()
      }), []), (0, Ox.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Ox.jsx)(tn, {
          onSent: () => {
            xm((mm => mm + 1))
          }
        }, mm)
      })
    }
    var An = Qm(4935),
      Zn = Qm(4926);

    function kn() {
      bm.d.close()
    }

    function Sn() {
      const [mm, xm] = (0, am.useState)([]);
      return (0, am.useEffect)((() => {
        let mm = !1;
        return (0, An.e)().then((Qm => {
          mm || xm(Qm)
        })).catch((mm => {
          console.warn("Failed to load the update logs", mm)
        })), () => {
          mm = !0
        }
      }), []), (0, Ox.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Ox.jsx)("div", {
          className: "UpdateLogsContainer",
          children: mm.map(((mm, xm) => (0, Ox.jsx)(Zn.d, {
            updateLog: mm,
            index: xm,
            close: kn
          }, xm)))
        })
      })
    }

    function Tn() {
      return Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(200)]).then((() => Qm(44990))).then((mm => ({
        default: mm.ShaderPackCategory
      })), (mm => (console.error("Failed to load the shader pack settings", mm), {
        default: rn
      })))
    }

    function rn() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Ox.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: mm("shaderPack:tabLoadFailed")
      })
    }
    const dn = (0, am.lazy)((() => Qm.e(356).then((() => Qm(44981))).then((mm => ({
        default: mm.BloxdInformation
      }))))),
      sn = (0, am.lazy)(Tn);

    function Gn() {
      const mm = new Date,
        xm = 6 * (mm.getMonth() + mm.getDate()) % um.I.length;
      return [...um.I, ...um.I].slice(xm, xm + 6)
    }

    function fn() {
      const {
        t: mm
      } = (0, cm.A)(), [xm] = (0, am.useState)(Gn);
      return (0, Ox.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Ox.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ox.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: mm("settingsMenu:unblockedDomainsDescription")
          }), (0, Ox.jsx)("div", {
            className: "AlternativeDomainsList",
            children: xm.map((mm => (0, Ox.jsxs)(Cm.f, {
              onClick: () => {
                window.open(`https://${mm}`)
              },
              children: [(0, Ox.jsx)(Rm.d, {
                name: "arrow-up-right-from-square"
              }), " ", mm]
            }, mm)))
          })]
        })
      })
    }
    const hn = (0, am.memo)((function(mm) {
      let {
        tab: xm,
        inGame: Qm,
        minChunkAddDist: Xm,
        setApplySettingsCallback: Om
      } = mm;
      switch (xm) {
        case "account":
          return (0, Ox.jsx)(Oa, {
            inGame: Qm
          });
        case "general":
          return (0, Ox.jsx)(Pa, {
            inGame: Qm
          });
        case "audio":
          return (0, Ox.jsx)(Ja, {});
        case "notifications":
          return (0, Ox.jsx)(Ia, {});
        case "graphics":
          return (0, Ox.jsx)(aX, {
            minChunkAddDist: Xm,
            getValue: dm,
            onChange: hm,
            setApplySettingsCallback: Om
          });
        case "texturePack":
          return (0, Ox.jsx)(jX.e, {});
        case "mF":
          return (0, Ox.jsx)(am.Suspense, {
            fallback: (0, Ox.jsx)(Hm.d, {}),
            children: (0, Ox.jsx)(sn, {
              setApplySettingsCallback: Om
            })
          });
        case "controls":
          return (0, Ox.jsx)(XX.e, {});
        case "crosshair":
          return (0, Ox.jsx)(iX, {});
        case "controller":
          return (0, Ox.jsx)(WX.c, {});
        case "updateLog":
          return (0, Ox.jsx)(Sn, {});
        case "information":
          return (0, Ox.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Ox.jsx)("div", {
              className: "SettingBox",
              children: (0, Ox.jsx)(am.Suspense, {
                fallback: (0, Ox.jsx)(Hm.d, {}),
                children: (0, Ox.jsx)(dn, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, Ox.jsx)(fn, {});
        case "replayViewer":
          return (0, Ox.jsx)(mO, {});
        case "developerTools":
          return (0, Ox.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Ox.jsx)(nx, {
              setApplySettingsCallback: Om
            })
          });
        case "feedback":
          return (0, Ox.jsx)(Jn, {})
      }
    }));

    function Un(mm) {
      return mm ? "general" : "account"
    }
    const Nn = new Map,
      wn = [2, 2],
      In = (0, am.memo)((function(mm) {
        let {
          show: xm
        } = mm;
        const {
          gameState: Qm,
          openSettingsCategory: Xm
        } = (0, Fm.s)(["gameState", "openSettingsCategory"]), {
          userContext: om
        } = (0, Om.d)(), {
          t: Sm
        } = (0, cm.A)(), Tm = (0, qm.d)(), rm = (0, am.useContext)(zm.l).tabs, [sm, Gm] = (0, am.useState)(null), fm = (0, am.useRef)(null), Um = (0, gm.j)("minChunkAddDist"), wm = "inGame" === Qm, [Em, Bm] = (0, am.useState)({
          tab: Un(wm),
          seq: 0
        }), pm = (0, am.useRef)(0), [Mm, im] = (0, am.useState)(null), Rm = (0, am.useRef)(Mm);
        Rm.current = Mm;
        const [Hm, mx] = (0, am.useState)(!1), xx = (0, am.useRef)(null), Qx = (0, Dm.h)(em.i, (0, em.e)()), ax = (mm, xm, Qm) => {
          switch (mm) {
            case "replayViewer":
              return wm;
            case "developerTools":
              return (0, nm.g)(om);
            case "texturePack":
              return Ym.featureFlags.settings.canChangeTexturePack;
            case "mF":
              return Ym.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Ym.featureFlags.useSocialFeatures || null !== om.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== tm.siteUsed;
            case "controller":
              return Ym.featureFlags.useControllerSupport && (Qx || "controller" === xm);
            case "feedback":
              return Qm;
            default:
              return !0
          }
        }, Xx = Em.tab, nx = Object.keys(Zm.d).filter((mm => ax(mm, Xx, Tm || Hm))), gx = nx.includes(Xx) ? Xx : Un(wm), [Yx, vx] = (0, am.useState)(!1), cx = (0, am.useRef)(null);
        if (Yx !== xm)
          if (vx(xm), pm.current++, xm) {
            var Kx;
            const mm = Fm.e.get("openSettingsCategory");
            xx.current = mm, mx(Tm);
            const xm = (0, km.k)() ? Nn.get(wm) : void 0,
              Qm = cx.current,
              am = Qm && bm.d.stack().includes(Qm.screen) ? Qm.tab : null,
              Xm = null !== (Kx = null !== mm && void 0 !== mm ? mm : am) && void 0 !== Kx ? Kx : xm;
            cx.current = null, Bm({
              tab: void 0 !== Xm && ax(Xm, Xm, Tm) ? Xm : Un(wm),
              seq: Em.seq + 1
            }), im(null)
          } else {
            const mm = bm.d.stack().find((mm => "page" === mm.kind && mm.page === um.r.SETTINGS));
            cx.current = mm ? {
              tab: gx,
              screen: mm
            } : null
          }(0, Dm.d)("toggleFullCoordinateOverlay", (() => {
            const mm = dm("showCoordinates") && dm("showChunkCoordinates") && dm("showFPS");
            hm("showCoordinates", !mm), hm("showChunkCoordinates", !mm), hm("showFPS", !mm)
          }));
        const yx = null !== sm && void 0 !== sm ? sm : rm;
        (0, am.useEffect)((() => {
          if (xm && null !== yx) return function(mm) {
            if (Im) return () => {};
            let xm = null,
              Qm = null;
            const am = () => {
                var mm;
                null !== Qm && (clearTimeout(Qm), Qm = null), null === (mm = xm) || void 0 === mm || mm.disconnect(), xm = null
              },
              Xm = () => {
                const xm = lm(mm);
                null !== xm && (Im = !0, am(), (0, Nm.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: jm(window.location.hostname, Wm(xm))
                }))
              };
            return Qm = setTimeout((() => {
              Qm = null, Xm(), Im || (xm = new MutationObserver(Xm), xm.observe(mm, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), am
          }(yx)
        }), [xm, yx]), (0, am.useLayoutEffect)((() => {
          null !== fm.current && (fm.current.scrollTop = 0)
        }), [Em.seq]), (0, am.useEffect)((() => {
          if ((0, Pm.F)(Um)) return;
          const [mm, xm] = (0, ym.h)(), [Qm, am] = (0, Jm.b)(Um), Xm = (0, Am.b)(Um[0], mm, Qm), Om = (0, Am.b)(Um[1], xm, am);
          Km.gameBridge.send("setChunkAddDistance", {
            horizontal: Xm,
            vertical: Om
          })
        }), [Um]);
        const ex = (0, am.useCallback)((mm => {
            im((() => mm))
          }), []),
          Fx = (0, am.useRef)(!1),
          bx = (0, am.useRef)(null),
          Vx = (0, am.useCallback)((async () => {
            const mm = Rm.current;
            if (null !== mm) {
              Rm.current = null, im(null), Fx.current = !0;
              try {
                await mm()
              } finally {
                Fx.current = !1;
                const mm = bx.current;
                bx.current = null, mm && (0, Vm.C)(bm.d.stack()) === um.r.SETTINGS && mm()
              }
            }
          }), []),
          Dx = (0, am.useCallback)((async mm => {
            Nn.set(wm, mm);
            const xm = ++pm.current;
            mm !== gx && await Vx(), xm === pm.current && Bm((xm => ({
              tab: mm,
              seq: xm.seq + 1
            })))
          }), [wm, gx, Vx]);
        return (0, am.useEffect)((() => {
          if (null !== Xm) {
            if (Fm.e.set({
                openSettingsCategory: null
              }), xx.current === Xm) return xx.current = null, void Nn.set(wm, Xm);
            Dx(Xm)
          }
        }), [Xm, wm, Dx]), (0, am.useEffect)((() => {
          if (!xm) return;
          const mm = bm.d.registerHold((mm => Fx.current ? (bx.current = mm, !0) : null !== Rm.current && (bx.current = mm, Vx(), !0)));
          return () => {
            mm(), bx.current = null, Vx()
          }
        }), [xm, Vx]), xm ? (0, Ox.jsx)(Lm.h, {
          tabs: nx.map((mm => ({
            value: mm,
            icon: Zm.d[mm].icon,
            label: Sm(Zm.d[mm].displayName)
          }))),
          value: gx,
          ariaLabel: Sm("general:settings"),
          swipeable: !0,
          tabsRef: Gm,
          tallTabs: !0,
          onChange: mm => {
            Dx(mm)
          },
          children: (0, Ox.jsx)("div", {
            ref: fm,
            className: "SettingsMenu",
            children: (0, Ox.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, Ox.jsx)(hn, {
                tab: gx,
                inGame: wm,
                minChunkAddDist: null !== Um && void 0 !== Um ? Um : wn,
                setApplySettingsCallback: ex
              }, gx), null !== Mm && (0, Ox.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, Ox.jsx)(Cm.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    Vx()
                  },
                  children: Sm("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var En = Qm(3796),
      Bn = Qm(3807),
      pn = Qm(39722);

    function Mn() {
      var mm;
      const {
        userContext: xm
      } = (0, Om.d)();
      return (0, Ox.jsx)("div", {
        className: "CharacterCustomisationLoading",
        children: (0, Ox.jsx)(En.c, {
          xx: !0,
          outfit: (0, Bn.w)(xm.getPlayerCosmetics(), null === (mm = (0, pn.c)(xm)) || void 0 === mm ? void 0 : mm.triedOn)
        })
      })
    }
    var Wn = Qm(3827),
      jn = Qm(4121),
      qn = Qm(39725),
      zn = Qm(7848),
      Ln = Qm(5364);
    const Cn = (0, am.lazy)((() => (0, Wn.d)((mm => mm.loadCharacterCustomisationUI()), (mm => mm.CharacterCustomisationUI))));

    function Rn(mm) {
      let {
        mountKey: xm,
        ...Qm
      } = mm;
      const {
        userContext: Xm
      } = (0, Om.d)(), nm = (0, zn.e)(), {
        sections: gm,
        jump: Ym,
        onSectionShown: cm
      } = Qm;
      return (0, am.useLayoutEffect)((() => {
        nm || null !== (0, pn.f)(Fm.e.get("menuStack"), Xm.whamm) || cm((0, qn.d)(gm, Ym))
      }), [Ym]), nm ? (0, Ox.jsx)(am.Suspense, {
        fallback: (0, Ox.jsx)(Mn, {}),
        children: (0, Ox.jsx)(Cn, {
          ...Qm
        }, xm)
      }) : (0, Ox.jsx)(Mn, {})
    }
    const Hn = "openCustomisationTab";

    function mg(mm) {
      var xm, Qm, Xm;
      let {
        show: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), {
        userContext: Ym
      } = (0, Om.d)(), Km = (0, QQ.usePurchasesAllowed)(), ym = (0, am.useRef)(null);
      var em, Fm;
      Ym !== vx.NULL_USER_CONTEXT && (null === (xm = ym.current) || void 0 === xm ? void 0 : xm.whamm) !== Ym.whamm && (ym.current = {
        whamm: Ym.whamm,
        mountKey: (null !== (em = null === (Fm = ym.current) || void 0 === Fm ? void 0 : Fm.mountKey) && void 0 !== em ? em : -1) + 1
      });
      const [bm, Vm] = (0, am.useState)("characters"), [Pm, tm] = (0, am.useState)({
        tab: "characters",
        seq: 0
      }), Jm = mm => {
        tm((xm => ({
          tab: mm,
          seq: xm.seq + 1
        })))
      };
      (0, Dm.d)(Hn, Jm);
      const Am = null !== (0, Ln.l)(),
        Zm = Ym.getOwnedCosmeticPacks(),
        km = um.sc.filter((mm => "pet" === mm || "aura" === mm || "hands" === mm || "walk" === mm ? Am || (0, jn.l)(mm).some((xm => xm !== `${mm}_none` && (0, jn.x)(mm, xm, Zm))) : "cape" !== mm && "nameColour" !== mm || ((0, Sx.d)(Ym.getPlayerRanks()) || Km || "cape" === mm && (0, jn.l)(mm).some((xm => !(0, jn.q)(mm, xm) && (0, jn.x)(mm, xm, Zm)))))).join(),
        om = (0, am.useMemo)((() => km.split(",")), [km]);
      return nm ? (0, Ox.jsx)(Lm.h, {
        tabs: om.map((mm => ({
          value: mm,
          icon: um.U[mm],
          label: gm(um.X[mm])
        }))),
        value: bm,
        ariaLabel: gm("general:customize"),
        reselectable: !0,
        onChange: Jm,
        children: (0, Ox.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, Ox.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, Ox.jsx)(Rn, {
              mountKey: null !== (Qm = null === (Xm = ym.current) || void 0 === Xm ? void 0 : Xm.mountKey) && void 0 !== Qm ? Qm : 0,
              sections: om,
              jump: Pm,
              onSectionShown: Vm
            })
          })
        })
      }) : null
    }
    var xg = Qm(39728),
      Qg = Qm(7663),
      ag = Qm(7074),
      Xg = Qm(13551),
      Og = Qm(39735),
      ng = Qm(39743),
      gg = Qm(10417),
      Yg = Qm(2873),
      vg = Qm(8632);

    function cg(mm) {
      let {
        item: xm,
        size: Qm
      } = mm;
      const {
        image: am,
        schematicId: Xm,
        imageColour: Om
      } = xm;
      if (Xm) return (0, Ox.jsx)("div", {
        className: "ShopSchematic",
        style: Qm && {
          width: `${Qm.width}rem`,
          height: `${Qm.height}rem`
        },
        children: (0, Ox.jsx)(vg.c, {
          game: {
            schematicId: Xm
          }
        })
      });
      if ((0, gg.g)(am)) {
        const mm = Qm && `${Qm.height}rem`;
        return (0, Ox.jsx)("img", {
          src: rQ.n[am],
          style: Qm && {
            width: mm,
            height: mm
          },
          alt: am,
          draggable: !1
        })
      }
      var nm, gm, Ym;
      if ((0, Yg.g)(am)) return Qm ? (0, Ox.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Qm.width}rem`,
          height: "0",
          minHeight: `${Qm.height}rem`
        },
        children: (0, Ox.jsx)(Yg.d, {
          itemName: am,
          amount: null !== (nm = xm.amount) && void 0 !== nm ? nm : 0,
          amountFontSize: Qm.height / 4 + "rem",
          enchantmentTier: null === (gm = xm.enchant) || void 0 === gm ? void 0 : gm.tier
        })
      }) : (0, Ox.jsx)(Yg.d, {
        itemName: am,
        amount: 0,
        enchantmentTier: null === (Ym = xm.enchant) || void 0 === Ym ? void 0 : Ym.tier
      });
      const cm = am.slice(-4);
      return ".jpg" === cm || ".png" === cm ? (0, Ox.jsx)(Kg, {
        image: am,
        width: null === Qm || void 0 === Qm ? void 0 : Qm.width
      }) : (0, Ox.jsx)(Rm.d, {
        name: am,
        className: "SelectedItemImage",
        style: {
          color: Om
        }
      })
    }

    function Kg(mm) {
      let {
        image: xm,
        width: Qm
      } = mm;
      const {
        gameNameWithVariation: am
      } = (0, Ka.k)("connectedGame"), Xm = xm.endsWith(".jpg");
      return (0, Ox.jsx)("img", {
        className: eQ()({
          ShopPixelImage: !Xm
        }),
        style: void 0 === Qm ? void 0 : {
          width: `${Xm?1.6*Qm:Qm}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,ox.qb)(am)}/${xm}`,
        alt: xm,
        draggable: !1
      })
    }
    var yg = Qm(2969),
      eg = Qm(39570),
      Fg = Qm(2653),
      bg = Qm(39758),
      Vg = Qm(1513),
      Dg = Qm(2282),
      ug = Qm(13660),
      Pg = Qm(5085),
      tg = Qm(5088),
      Jg = Qm(39763);
    const Ag = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Zg(mm) {
      for (const {
          threshold: xm,
          suffix: Qm
        }
        of Ag)
        if (mm >= xm) {
          const am = mm / xm;
          return am >= 100 ? `${Math.floor(am)}${Qm}` : am >= 10 ? `${am.toFixed(1).replace(/\.0$/,"")}${Qm}` : `${am.toFixed(2).replace(/\.?0+$/,"")}${Qm}`
        } return String(mm)
    }
    var kg = Qm(2294);
    const og = {
        normal: "0.8em",
        big: "1em"
      },
      Sg = (0, am.memo)((function(mm) {
        let {
          item: xm,
          amount: Qm = 0,
          size: am = "normal",
          tier: Xm = null
        } = mm;
        return (0, Ox.jsx)("div", {
          className: eQ()("SmpSlot", `SmpSlot-${am}`),
          children: xm && (0, Ox.jsx)(Yg.d, {
            itemName: xm,
            amount: Qm > 1 ? Qm : 0,
            amountFontSize: og[am],
            enchantmentTier: Xm
          })
        })
      }));

    function Tg(mm) {
      let {
        enchant: xm
      } = mm;
      const Qm = xm ? (0, Og.o)(xm.enchantments) : [];
      return 0 === Qm.length ? null : (0, Ox.jsx)("small", {
        className: "SmpEnchantments",
        children: Qm.map((mm => {
          let [Qm, am] = mm;
          return (0, Ox.jsxs)("span", {
            children: [(0, Ox.jsx)(Fg.b, {
              text: [{
                icon: (0, Og.h)(Qm, null === xm || void 0 === xm ? void 0 : xm.enchantmentData)
              }]
            }), (0, Og.l)(Qm, am)]
          }, Qm)
        }))
      })
    }

    function rg(mm) {
      let {
        amount: xm,
        exact: Qm = !1,
        className: am
      } = mm;
      return (0, Ox.jsxs)("span", {
        className: eQ()("SmpGold", am),
        children: [(0, Ox.jsx)("span", {
          className: "SmpCoin",
          children: (0, Ox.jsx)(Yg.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Qm ? xm.toLocaleString("en-US") : Zg(xm)]
      })
    }

    function dg(mm) {
      let {
        className: xm,
        children: Qm
      } = mm;
      return (0, Ox.jsx)(bQ.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: xm,
        children: Qm
      })
    }

    function sg(mm) {
      let {
        className: xm,
        children: Qm,
        ...am
      } = mm;
      return (0, Ox.jsx)(bQ.e, {
        ...am,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: xm,
        children: Qm
      })
    }

    function Gg(mm) {
      let {
        count: xm = 5,
        grid: Qm = !1
      } = mm;
      return (0, Ox.jsx)("div", {
        className: Qm ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: xm
        }, ((mm, xm) => (0, Ox.jsxs)(dg, {
          className: eQ()(Qm ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Ox.jsx)("div", {
            className: eQ()("SmpSlot", Qm ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Ox.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Ox.jsx)("b", {}), (0, Ox.jsx)("small", {})]
          }), (0, Ox.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, xm)))
      })
    }

    function fg(mm) {
      let {
        title: xm,
        children: Qm
      } = mm;
      return (0, Ox.jsxs)(bQ.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, Ox.jsx)("b", {
          children: xm
        }), Qm && (0, Ox.jsx)("small", {
          children: Qm
        })]
      })
    }

    function hg(mm) {
      let {
        entry: xm
      } = mm;
      return (0, Ox.jsx)(fg, {
        title: (0, Ox.jsx)(Fg.b, {
          text: xm.item.customTitle
        }),
        children: (0, Ox.jsx)(Fg.b, {
          text: xm.item.description
        })
      })
    }

    function Ug(mm) {
      return 0 === mm.options.length ? null : (0, Ox.jsx)(mn.d, {
        ...mm,
        className: eQ()("SmpChoice", mm.className),
        reselectable: !0
      })
    }

    function Ng() {
      return (0, Ox.jsx)("span", {
        className: "SmpLoader",
        children: (0, Ox.jsx)(xx.c, {})
      })
    }

    function wg(mm) {
      let {
        value: xm,
        onChange: Qm,
        min: Xm = 1,
        max: Om,
        step: nm = 1,
        label: gm
      } = mm;
      const Ym = (0, am.useRef)(null),
        cm = (0, am.useRef)(xm);
      cm.current = xm;
      const [Km, ym] = (0, am.useState)(null), em = mm => Math.max(Xm, Math.min(Om, Math.floor(mm))), Fm = mm => {
        const xm = cm.current,
          am = "function" === typeof nm ? nm(xm, mm) : nm,
          Xm = em(xm + am * mm);
        cm.current = Xm, Qm(Xm)
      };
      (0, am.useEffect)((() => {
        if (null === Km) return;
        let mm;
        const xm = () => {
            ym(null)
          },
          Qm = setTimeout((() => {
            mm = setInterval((() => {
              Fm(Km);
              const mm = cm.current;
              (Km > 0 ? mm >= Om : mm <= Xm) && xm()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", xm), window.addEventListener("pointercancel", xm), window.addEventListener("blur", xm), () => {
          clearTimeout(Qm), clearInterval(mm), window.removeEventListener("pointerup", xm), window.removeEventListener("pointercancel", xm), window.removeEventListener("blur", xm)
        }
      }), [Km]), (0, am.useEffect)((() => {
        const mm = Ym.current;
        mm && document.activeElement !== mm && mm.value !== String(xm) && (mm.value = String(xm))
      }), [xm]), (0, am.useEffect)((() => {
        const mm = Ym.current;
        if (!mm) return;
        const xm = () => {
          mm.value = String(cm.current)
        };
        return mm.addEventListener("blur", xm), () => {
          mm.removeEventListener("blur", xm)
        }
      }), []);
      const bm = mm => (0, Ox.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${mm>0?"More":"Less"} ${gm}`,
        disabled: mm > 0 ? xm >= Om : xm <= Xm,
        onPointerDown: xm => {
          0 === xm.button && ((0, kg.q)(), Fm(mm), ym(mm))
        },
        onKeyDown: xm => {
          "Enter" !== xm.key && " " !== xm.key || Fm(mm)
        },
        onContextMenu: mm => {
          mm.preventDefault()
        },
        children: mm > 0 ? "+" : "\u2212"
      });
      return (0, Ox.jsxs)("div", {
        className: "SmpStepper",
        children: [bm(-1), (0, Ox.jsx)(mx.b, {
          className: "SmpStepperInput",
          domRef: Ym,
          defaultValue: String(xm),
          ariaLabel: gm,
          type: "text",
          blurOnEnter: !0,
          onValueChange: mm => {
            const xm = mm.replace(/[^\d]/g, "");
            Ym.current && xm !== mm && (Ym.current.value = xm), "" !== xm && Qm(em(Number(xm)))
          }
        }), bm(1)]
      })
    }

    function Ig(mm) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, mm))) - 1))
    }
    var Eg = Qm(39771),
      Bg = Qm(729);
    const pg = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Bg.r, ox.lc.length;
    new Map;
    var lg = Qm(6955);

    function Mg(mm, xm) {
      var Qm;
      return xm && (null === (Qm = mm[xm]) || void 0 === Qm ? void 0 : Qm.smp) || null
    }

    function ig(mm, xm) {
      const Qm = [];
      for (const Xm of (0, Jg.q)(mm)) {
        var am;
        const Om = mm[Xm];
        (null === (am = Om.smp) || void 0 === am ? void 0 : am.kind) === xm && Qm.push({
          key: Xm,
          item: Om,
          meta: Om.smp
        })
      }
      return Qm
    }

    function Wg(mm, xm) {
      var Qm;
      return null !== (Qm = ig(mm, xm)[0]) && void 0 !== Qm ? Qm : null
    }
    const jg = "50% 0% 50% 0%",
      qg = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function zg(mm) {
      const xm = mm - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Qm,
          suffix: am
        }
        of qg)
        if (xm >= Qm) return `${Math.floor(xm/Qm)}${am}`;
      return "<1s"
    }

    function Lg(mm) {
      const xm = mm.map(Xg.h),
        Qm = [];
      return xm.forEach(((mm, am) => {
        const Xm = function(mm) {
            const xm = mm.match(/\d+/);
            return xm ? Number(xm[0]) : 0
          }(mm),
          Om = am === xm.length - 1;
        (Om || 1 === Xm || 10 === Xm || 100 === Xm) && Qm.push({
          label: mm,
          quantity: Xm,
          isAll: Om
        })
      })), Qm
    }
    let Cg = null;

    function Rg(mm, xm) {
      const Qm = xm.trim().toLowerCase();
      if (!Qm) return [];
      const am = mm => {
          if (mm === Qm) return 0;
          if (mm.startsWith(Qm)) return 1;
          const xm = mm.indexOf(Qm);
          return -1 === xm ? -1 : 2 + xm
        },
        Xm = [];
      for (const gm of mm) {
        const mm = [am(gm.lowerLabel), am(gm.lowerName)].filter((mm => -1 !== mm));
        mm.length && Xm.push({
          item: gm,
          rank: Math.min(...mm)
        })
      }
      if (Xm.length > 0) return Xm.sort(((mm, xm) => mm.rank - xm.rank)).map((mm => mm.item));
      const Om = [...Qm],
        nm = mm => {
          let xm = 0;
          for (const Qm of Om) {
            if (xm = mm.indexOf(Qm, xm), -1 === xm) return !1;
            xm++
          }
          return !0
        };
      return mm.filter((mm => nm(mm.lowerLabel) || nm(mm.lowerName)))
    }

    function Hg(mm, xm) {
      var Qm;
      return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm[xm]) && void 0 !== Qm ? Qm : xm
    }

    function mY(mm, xm) {
      const Qm = mm.userInput;
      return void 0 !== xm && "dropdown" === (null === Qm || void 0 === Qm ? void 0 : Qm.type) && Qm.dropdownOptions.map(Xg.h).includes(xm) ? xm : function(mm) {
        const xm = mm.userInput;
        if ("dropdown" !== (null === xm || void 0 === xm ? void 0 : xm.type) || 0 === xm.dropdownOptions.length) return null;
        const Qm = xm.dropdownOptions.map(Xg.h);
        return xm.initialValue && Qm.includes(xm.initialValue) ? xm.initialValue : Qm[Qm.length - 1]
      }(mm)
    }

    function xY(mm) {
      return void 0 === mm ? "" : JSON.stringify(mm)
    }
    const QY = (0, am.createContext)(null);

    function aY() {
      return (0, am.useContext)(QY)
    }
    var XY = Qm(3992);
    const OY = (0, am.memo)((function(mm) {
        let {
          name: xm,
          label: Qm,
          onPick: am
        } = mm;
        return (0, Ox.jsxs)(sg, {
          className: "SmpCatalogueTile",
          title: Qm,
          onClick: () => {
            am(xm)
          },
          children: [(0, Ox.jsx)(Sg, {
            item: xm,
            size: "big"
          }), (0, Ox.jsx)("span", {
            children: Qm
          })]
        })
      })),
      nY = (0, am.memo)((function(mm) {
        let {
          items: xm,
          query: Qm,
          onPick: Xm
        } = mm;
        const {
          t: Om
        } = (0, cm.A)(), [nm, gm] = (0, am.useState)(new Set), Ym = (0, am.useMemo)((() => function(mm) {
          const xm = new Map;
          for (const Qm of mm) {
            let mm = xm.get(Qm.category);
            mm || (mm = [], xm.set(Qm.category, mm)), mm.push(Qm)
          }
          return [...pg, "other"].filter((mm => xm.has(mm))).map((mm => ({
            category: mm,
            items: xm.get(mm)
          })))
        }(xm)), [xm]), Km = (0, am.useMemo)((() => Rg(xm, Qm).slice(0, 60)), [xm, Qm]);
        return Qm.trim() ? 0 === Km.length ? (0, Ox.jsx)(fg, {
          title: Om("smpShop:noItemsFound", {
            query: Qm.trim()
          }),
          children: Om("smpShop:tryShorterName")
        }) : (0, Ox.jsx)(XY.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: jg,
          observerUpdateDeps: [Qm],
          children: Km.map((mm => (0, Ox.jsx)(OY, {
            name: mm.name,
            label: mm.label,
            onPick: Xm
          }, mm.name)))
        }) : (0, Ox.jsx)(Ox.Fragment, {
          children: Ym.map((mm => {
            let {
              category: xm,
              items: Qm
            } = mm;
            const am = nm.has(xm) || Qm.length <= 48,
              Ym = am ? Qm : Qm.slice(0, 48);
            return (0, Ox.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Ox.jsxs)("h4", {
                children: [Om("other" === xm ? "smpShop:otherItems" : `creativeInventory:${xm}`), !am && (0, Ox.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    gm(new Set([...nm, xm]))
                  },
                  children: Om("smpShop:showAll", {
                    count: Qm.length
                  })
                })]
              }), (0, Ox.jsx)(XY.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: jg,
                observerUpdateDeps: [am],
                children: Ym.map((mm => (0, Ox.jsx)(OY, {
                  name: mm.name,
                  label: mm.label,
                  onPick: Xm
                }, mm.name)))
              })]
            }, xm)
          }))
        })
      }));

    function gY(mm, xm) {
      const {
        searched: Qm,
        shown: Xm,
        searchFor: Om,
        loading: nm
      } = function(mm, xm) {
        var Qm;
        const Xm = aY(),
          [Om, nm] = (0, am.useState)(void 0),
          gm = (0, am.useRef)(void 0),
          Ym = (0, am.useRef)(0),
          cm = (0, am.useRef)(void 0),
          Km = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.meta.item) && void 0 !== Qm ? Qm : null,
          ym = !!mm && Xm.isPending(mm.key);
        (0, am.useEffect)((() => {
          if (!mm || ym || !xm || void 0 === Om || Om === Km) return;
          const Qm = Om === gm.current && Xm.gaveUpAt(mm.key) > Ym.current && cm.current !== Om;
          (Om !== gm.current || Qm) && Xm.act(mm.key, null !== Om && void 0 !== Om ? Om : "*", Qm) && (Qm && (cm.current = Om), gm.current = Om, Ym.current = Date.now())
        }), [mm, ym, xm, Om, Km, Xm]);
        const em = (0, am.useCallback)((mm => {
            gm.current = void 0, cm.current = void 0, nm(mm)
          }), []),
          Fm = void 0 !== Om && Om !== Km && (ym || gm.current !== Om);
        return {
          searched: Km,
          shown: Fm ? Om : Km,
          searchFor: em,
          loading: Fm || ym || null !== Km && !xm
        }
      }(mm, xm), gm = (0, am.useMemo)((() => function() {
        var mm;
        let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Xm = `${(0,lg.j)()}\x1f${xm.join("\x1e")}\x1f${Qm.join("\x1e")}\x1f${JSON.stringify(am)}`;
        if ((null === (mm = Cg) || void 0 === mm ? void 0 : mm.key) === Xm) return Cg.items;
        const Om = new Set(Qm),
          nm = new Set,
          gm = [],
          Ym = (mm, xm) => {
            var Qm;
            if (!mm || nm.has(mm) || Om.has(mm)) return;
            nm.add(mm);
            const Xm = null !== (Qm = am[mm]) && void 0 !== Qm ? Qm : mm;
            gm.push({
              name: mm,
              label: Xm,
              lowerLabel: Xm.toLowerCase(),
              lowerName: mm.toLowerCase(),
              category: xm
            })
          };
        for (const Km of (0, Eg.creativeItemIds)()) {
          var cm;
          (0, Eg.itemIsDisabled)(Km, !0, !0, !1) || (0, Eg.showOnlyInCreativeSearch)(Km) || Ym((0, lg.f)(Km), null !== (cm = (0, Eg.creativeCategoryOf)(Km)) && void 0 !== cm ? cm : "other")
        }
        for (const Km of xm) Ym(Km, "other");
        return Cg = {
          key: Xm,
          items: gm
        }, gm
      }(null === mm || void 0 === mm ? void 0 : mm.meta.extra, null === mm || void 0 === mm ? void 0 : mm.meta.excluded, null === mm || void 0 === mm ? void 0 : mm.meta.names)), [null === mm || void 0 === mm ? void 0 : mm.meta.extra, null === mm || void 0 === mm ? void 0 : mm.meta.excluded, null === mm || void 0 === mm ? void 0 : mm.meta.names]), [Ym, cm] = (0, am.useState)(""), [Km, ym] = (0, am.useState)(0), [em, Fm] = (0, am.useState)("recent"), bm = (0, am.useCallback)((mm => {
        cm(""), ym((mm => mm + 1)), Om(mm)
      }), [Om]), Vm = "browse" === em || "" !== Ym.trim();
      return {
        searched: Qm,
        shown: Xm,
        searchFor: Om,
        loading: nm,
        catalogue: gm,
        names: null === mm || void 0 === mm ? void 0 : mm.meta.names,
        query: Ym,
        setQuery: cm,
        searchBoxKey: Km,
        pickItem: bm,
        setView: Fm,
        browsing: Vm
      }
    }

    function YY(mm) {
      let {
        browser: xm,
        children: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = aY();
      return (0, Ox.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Ox.jsx)("div", {
          className: "SmpSearch",
          children: (0, Ox.jsx)(mx.b, {
            className: "SmpSearchInput",
            placeholderText: am("smpShop:searchPlaceholder"),
            defaultValue: xm.query,
            onValueChange: mm => {
              xm.setQuery(mm), xm.searched && mm.trim() && xm.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const mm = Rg(xm.catalogue, xm.query)[0];
              mm ? xm.pickItem(mm.name) : xm.query.trim() && Xm.notify(am("smpShop:noItemsFound", {
                query: xm.query.trim()
              }))
            }
          }, xm.searchBoxKey)
        }), Qm]
      })
    }

    function vY(mm) {
      let {
        browser: xm,
        recentLabel: Qm,
        children: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Ox.jsx)(Ug, {
          options: [{
            value: "recent",
            label: Qm
          }, {
            value: "browse",
            label: Xm("smpShop:browseItems")
          }],
          value: xm.browsing ? "browse" : "recent",
          onChange: xm.setView,
          ariaLabel: Xm("smpShop:show")
        }), !xm.browsing && am]
      })
    }

    function cY(mm) {
      let {
        item: xm,
        names: Qm,
        summary: am,
        onBack: Xm,
        children: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Ox.jsx)(Cm.e, {
          className: "SmpBackButton",
          onClick: Xm,
          children: nm("general:back")
        }), (0, Ox.jsx)(Sg, {
          item: xm,
          size: "big"
        }), (0, Ox.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Ox.jsx)("b", {
            children: Hg(Qm, xm)
          }), am && (0, Ox.jsx)("small", {
            children: am
          })]
        }), Om]
      })
    }

    function KY(mm) {
      let {
        browser: xm,
        className: Qm,
        action: am,
        above: Xm,
        list: Om,
        summary: nm,
        recentLabel: gm,
        listControls: Ym,
        onBack: cm
      } = mm;
      return (0, Ox.jsxs)("div", {
        className: eQ()("SmpScreen", Qm),
        children: [(0, Ox.jsx)(YY, {
          browser: xm,
          children: am
        }), xm.shown && (0, Ox.jsx)(cY, {
          item: xm.shown,
          names: xm.names,
          summary: !xm.loading && nm,
          onBack: () => {
            null === cm || void 0 === cm || cm(), xm.searchFor(null)
          },
          children: Ym
        }), Xm, xm.shown ? Om : (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(vY, {
            browser: xm,
            recentLabel: gm,
            children: Ym
          }), xm.browsing ? (0, Ox.jsx)(nY, {
            items: xm.catalogue,
            query: xm.query,
            onPick: xm.pickItem
          }) : Om]
        })]
      })
    }

    function yY(mm, xm) {
      const Qm = mm.map((mm => {
        let {
          meta: xm
        } = mm;
        return xm.pricePerItem
      }));
      return "min" === xm ? Math.min(...Qm) : Math.max(...Qm)
    }
    var eY = Qm(11022);
    const FY = (0, am.memo)((function(mm) {
      var xm, Qm, am;
      const {
        t: Xm
      } = (0, cm.A)(), Om = null === mm.seller, nm = mm.quantity * mm.pricePerItem;
      return (0, Ox.jsxs)(dg, {
        className: mm.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Ox.jsx)(Sg, {
          item: mm.item,
          amount: mm.quantity,
          size: mm.grid ? "big" : "normal",
          tier: null !== (xm = null === (Qm = mm.enchant) || void 0 === Qm ? void 0 : Qm.tier) && void 0 !== xm ? xm : null
        }), (0, Ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ox.jsx)("b", {
            children: (0, Ox.jsx)(Fg.b, {
              text: null !== (am = mm.title) && void 0 !== am ? am : `${mm.quantity}x ${mm.item}`
            })
          }), (0, Ox.jsx)(Tg, {
            enchant: mm.enchant
          }), (0, Ox.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Ox.jsx)("span", {
              children: Om ? Xm("smpShop:you") : (0, Ox.jsx)(Fg.b, {
                text: [{
                  entityName: mm.seller
                }]
              })
            }), (0, Ox.jsx)("span", {
              children: Xm("smpShop:timeLeft", {
                time: zg(mm.expiresAt)
              })
            })]
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Ox.jsx)(rg, {
            amount: mm.pricePerItem
          }), (0, Ox.jsx)("small", {
            children: Xm("smpShop:each")
          })]
        }), (0, Ox.jsx)(Cm.f, {
          className: "SmpBuyButton",
          disabled: Om || !mm.canAfford && !mm.busy,
          loading: mm.busy,
          onClick: () => {
            mm.onBuy(mm.itemKey)
          },
          children: Om ? Xm("smpShop:yours") : (0, Ox.jsx)(rg, {
            amount: nm
          })
        })]
      })
    }));

    function bY(mm) {
      let {
        view: xm,
        onChange: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Ox.jsx)(mn.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: am("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Ox.jsx)(Rm.d, {
            name: "list"
          }),
          ariaLabel: am("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Ox.jsx)(Rm.d, {
            name: "grid-2"
          }),
          ariaLabel: am("smpShop:gridView")
        }],
        value: xm,
        onChange: Qm
      })
    }

    function VY(mm) {
      let {
        entries: xm,
        view: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = aY(), Om = "grid" === Qm;
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [!Om && (0, Ox.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Ox.jsx)("span", {}), (0, Ox.jsx)("span", {
            children: am("smpShop:columnItem")
          }), (0, Ox.jsx)("span", {
            children: am("smpShop:columnPriceEach")
          }), (0, Ox.jsx)("span", {
            children: am("smpShop:columnTotal")
          })]
        }), (0, Ox.jsx)(XY.b, {
          lazyLoadedClassName: Om ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: jg,
          observerUpdateDeps: [xm.length],
          children: xm.map((mm => {
            let {
              key: xm,
              item: Qm,
              meta: am
            } = mm;
            const nm = am.quantity * am.pricePerItem;
            return (0, Ox.jsx)(FY, {
              itemKey: xm,
              item: am.item,
              title: Qm.customTitle,
              quantity: am.quantity,
              pricePerItem: am.pricePerItem,
              seller: am.seller,
              expiresAt: am.expiresAt,
              enchant: Qm.enchant,
              busy: Xm.isPending(xm) || null !== am.seller && !1 === Qm.canBuy,
              canAfford: Xm.canAfford(Qm, nm),
              grid: Om,
              onBuy: Xm.act
            }, xm)
          }))
        }, Qm)]
      })
    }
    const DY = [1, 10, 100],
      uY = [1, 10, 100, 999];

    function PY(mm) {
      var xm, Qm, Xm, Om, nm, gm, Ym, Km, ym, em;
      const {
        t: Fm
      } = (0, cm.A)(), bm = aY(), {
        creator: Vm,
        mode: Dm
      } = mm, [um, Pm] = (0, am.useState)(null !== (xm = null === Vm || void 0 === Vm ? void 0 : Vm.meta.item) && void 0 !== xm ? xm : null), [tm, Jm] = (0, am.useState)(1), [Am, Zm] = (0, am.useState)(0), [km, om] = (0, am.useState)(""), [Sm, Tm] = (0, am.useState)(0), rm = (0, am.useRef)(um), dm = (0, am.useRef)(!1), [sm, Gm] = (0, am.useState)(!1), fm = null !== (Qm = null === Vm || void 0 === Vm ? void 0 : Vm.meta.item) && void 0 !== Qm ? Qm : null, hm = null !== (Xm = null === Vm || void 0 === Vm ? void 0 : Vm.meta.owned) && void 0 !== Xm ? Xm : 0;
      (0, am.useEffect)((() => {
        mm.searching || null === fm || fm === rm.current || (rm.current = fm, dm.current = !1, Pm(fm), Zm(0), Jm("list" === Dm ? Math.max(1, hm) : 1))
      }), [fm, mm.searching]);
      const Um = !!Vm && !!um && Vm.meta.item === um,
        Nm = Um ? Vm.meta.owned : null !== (Om = null === (nm = mm.inventory) || void 0 === nm || null === (gm = nm.find((mm => mm.item === um))) || void 0 === gm ? void 0 : gm.quantity) && void 0 !== Om ? Om : 0,
        wm = "list" === Dm ? Math.max(1, Nm) : 45954,
        Im = null !== (Ym = mm.prices[0]) && void 0 !== Ym ? Ym : null,
        Em = mm.prices.length ? Math.round(mm.prices.reduce(((mm, xm) => mm + xm), 0) / mm.prices.length) : null,
        Bm = null === (Km = mm.inventory) || void 0 === Km || null === (ym = Km.find((mm => mm.item === um))) || void 0 === ym ? void 0 : ym.sellPrice;
      (0, am.useEffect)((() => {
        var mm;
        Um && (Jm((mm => "list" === Dm ? Math.min(Math.max(1, mm), Math.max(1, Nm)) : mm)), dm.current || Zm(null !== (mm = null !== Im && void 0 !== Im ? Im : Em) && void 0 !== mm ? mm : Math.max(1, null !== Bm && void 0 !== Bm ? Bm : 1)))
      }), [Um, Nm, um, Im, Em]);
      const pm = mm => {
          dm.current = !0, Zm(mm)
        },
        lm = xm => {
          var Qm, am, Xm;
          rm.current = xm, dm.current = !1, Gm(!1), om(""), Tm((mm => mm + 1)), Pm(xm), Zm(0), Jm("list" === Dm && null !== (Qm = null === (am = mm.inventory) || void 0 === am || null === (Xm = am.find((mm => mm.item === xm))) || void 0 === Xm ? void 0 : Xm.quantity) && void 0 !== Qm ? Qm : 1), (null === Vm || void 0 === Vm ? void 0 : Vm.meta.item) !== xm && mm.onPickItem(xm)
        },
        Mm = tm * Am,
        im = "list" === Dm && null !== Vm && void 0 !== Vm && Vm.meta.fee ? function(mm, xm) {
          const Qm = Math.max(0, xm - mm.taxFreeAllowance);
          return Math.ceil(Math.round(Qm * mm.rate * 1e6) / 1e6)
        }(Vm.meta.fee, Mm) : 0,
        Wm = !!Vm && bm.isPending(Vm.key),
        jm = Um && !mm.searching && tm >= 1 && Am >= 1 && ("order" === Dm || Nm >= tm) && !Wm,
        qm = !!um && !Um && !mm.searching && tm >= 1 && Am >= 1,
        zm = () => {
          jm ? bm.act(Vm.key, `${tm}|${Am}`) : qm && (mm.onPickItem(um), Gm(!0))
        };
      (0, am.useEffect)((() => {
        sm && Um && !mm.searching && (Gm(!1), zm())
      }), [sm, Um, mm.searching]);
      const Lm = !!um && !Um && (mm.searching || sm),
        Hm = um ? Hg(mm.names, um) : "",
        xx = (0, am.useMemo)((() => Rg(mm.catalogue, km).slice(0, 8)), [mm.catalogue, km]),
        Qx = ("list" === Dm ? DY.filter((mm => mm < Nm)) : uY).map((mm => ({
          value: mm,
          label: String(mm)
        })));
      "list" === Dm && Nm > 0 && Qx.push({
        value: Nm,
        label: Fm("smpShop:all", {
          count: Nm
        })
      });
      const ax = [];
      return null !== Im && (Im > 1 && ax.push({
        value: Im - 1,
        label: Fm("smpShop:undercut", {
          price: Zg(Im - 1)
        })
      }), ax.push({
        value: Im,
        label: Fm("smpShop:lowest", {
          price: Zg(Im)
        })
      })), null !== Em && Em !== Im && ax.push({
        value: Em,
        label: Fm("smpShop:average", {
          price: Zg(Em)
        })
      }), (0, Ox.jsxs)(bQ.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, Ox.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Ox.jsx)("b", {
            children: Fm("list" === Dm ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Ox.jsx)(sg, {
            className: "SmpIconButton",
            "aria-label": Fm("smpShop:close"),
            onClick: mm.onClose,
            children: (0, Ox.jsx)(Rm.d, {
              name: "xmark"
            })
          })]
        }), "list" === Dm && (0, Ox.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (em = mm.inventory) && void 0 !== em && em.length ? mm.inventory.map((mm => {
            let {
              item: xm,
              quantity: Qm
            } = mm;
            return (0, Ox.jsx)(sg, {
              title: xm,
              className: eQ()("SmpPickerSlot", {
                SmpPickerSlotOn: xm === um
              }),
              onClick: () => {
                lm(xm)
              },
              children: (0, Ox.jsx)(Sg, {
                item: xm,
                amount: Qm
              })
            }, xm)
          })) : (0, Ox.jsx)("span", {
            className: "SmpMuted",
            children: Fm("smpShop:nothingToList")
          })
        }), ("list" === Dm || !um) && (0, Ox.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Ox.jsx)(mx.b, {
            className: "SmpSearchInput",
            placeholderText: Fm("list" === Dm ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: km,
            onValueChange: om,
            blurOnEnter: !0,
            onEnter: () => {
              xx[0] && lm(xx[0].name)
            }
          }, Sm), xx.length > 0 && (0, Ox.jsx)("div", {
            className: "SmpPicker",
            children: xx.map((mm => {
              let {
                name: xm
              } = mm;
              return (0, Ox.jsx)(sg, {
                title: xm,
                className: eQ()("SmpPickerSlot", {
                  SmpPickerSlotOn: xm === um
                }),
                onClick: () => {
                  lm(xm)
                },
                children: (0, Ox.jsx)(Sg, {
                  item: xm
                })
              }, xm)
            }))
          })]
        }), um && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsxs)("div", {
            className: "SmpPickedName",
            children: [Hm, Lm && (0, Ox.jsx)(Ng, {})]
          }), (0, Ox.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Ox.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ox.jsxs)("span", {
                children: [Fm("smpShop:quantity"), "list" === Dm && Um && (0, Ox.jsx)("small", {
                  children: Fm("smpShop:youHave", {
                    count: Nm
                  })
                })]
              }), (0, Ox.jsx)(wg, {
                value: tm,
                onChange: Jm,
                max: wm,
                label: Fm("smpShop:quantity")
              }), (0, Ox.jsx)(Ug, {
                options: Qx,
                value: tm,
                onChange: Jm,
                ariaLabel: Fm("smpShop:quantity")
              })]
            }), (0, Ox.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ox.jsx)("span", {
                children: Fm("smpShop:pricePerItem")
              }), (0, Ox.jsx)(wg, {
                value: Math.max(1, Am),
                onChange: pm,
                max: 9999999,
                step: Ig,
                label: Fm("smpShop:pricePerItem")
              }), (0, Ox.jsx)(Ug, {
                options: ax,
                value: Am,
                onChange: pm,
                ariaLabel: Fm("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Dm && (0, Ox.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Ox.jsxs)("span", {
              children: [Fm("smpShop:youGet"), " ", (0, Ox.jsx)(rg, {
                amount: Math.max(0, Mm - im),
                exact: !0
              })]
            }), (0, Ox.jsx)("small", {
              children: im > 0 ? Fm("smpShop:listingFee", {
                fee: im.toLocaleString("en-US")
              }) : Fm("smpShop:listingRules")
            })]
          }), (0, Ox.jsx)(Cm.t, {
            className: "SmpSubmit",
            disabled: !jm && !qm && !Wm,
            loading: Wm || Lm || Um && mm.searching,
            onClick: zm,
            children: "list" === Dm ? Fm("smpShop:listButton", {
              count: tm,
              item: Hm
            }) : (0, Ox.jsxs)(Ox.Fragment, {
              children: [Fm("smpShop:orderButton", {
                count: tm,
                item: Hm
              }), " ", Am >= 1 && (0, Ox.jsx)(rg, {
                amount: Mm
              })]
            })
          })]
        })]
      })
    }

    function tY() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = aY(), Xm = null === (mm = Qm.shopInfo[Qm.categoryKey]) || void 0 === mm ? void 0 : mm.items, Om = Wg(Xm, "search"), nm = Wg(Xm, "creator"), gm = ig(Xm, "enchantedCreator"), Ym = ig(Xm, "listing"), Km = Wg(Xm, "empty"), ym = gY(Om, Ym.length > 0 || null !== Km), {
        searched: em,
        shown: Fm,
        loading: bm
      } = ym, [Vm, Dm] = (0, am.useState)(!1), [um, Pm] = function() {
        const [mm, xm] = (0, eY.b)("smpMarketView", "list");
        return ["grid" === mm ? "grid" : "list", xm]
      }(), tm = "grid" === um, Jm = (0, am.useMemo)((() => Ym.filter((mm => {
        let {
          meta: xm
        } = mm;
        return null !== xm.seller && xm.item === em
      })).map((mm => {
        let {
          meta: xm
        } = mm;
        return xm.pricePerItem
      })).sort(((mm, xm) => mm - xm))), [Ym, em]), Am = (0, am.useMemo)((() => {
        const mm = new Set(ym.catalogue.map((mm => {
          let {
            name: xm
          } = mm;
          return xm
        })));
        return function(mm) {
          for (const xm in mm)
            if ("sell" === mm[xm].smp) return ig(mm[xm].items, "sell").filter((mm => {
              let {
                item: xm
              } = mm;
              return !xm.enchant
            })).map((mm => {
              let {
                meta: xm
              } = mm;
              return {
                item: xm.item,
                quantity: xm.quantity,
                sellPrice: xm.pricePerItem
              }
            }));
          return []
        }(Qm.shopInfo).filter((xm => {
          let {
            item: Qm
          } = xm;
          return mm.has(Qm)
        }))
      }), [Qm.shopInfo, ym.catalogue]);
      return (0, Ox.jsx)(KY, {
        browser: ym,
        className: "SmpMarketTab",
        recentLabel: xm("smpShop:recentlyListed"),
        action: (0, Ox.jsx)(Cm.t, {
          className: "SmpSellButton",
          onClick: () => {
            Dm((mm => !mm))
          },
          children: xm("smpShop:sell")
        }),
        above: Vm && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(PY, {
            mode: "list",
            creator: nm,
            inventory: Am,
            catalogue: ym.catalogue,
            names: ym.names,
            searching: bm,
            prices: Jm,
            onPickItem: ym.searchFor,
            onClose: () => {
              Dm(!1)
            }
          }), gm.length > 0 && (0, Ox.jsx)(JY, {
            entries: gm
          })]
        }),
        listControls: (0, Ox.jsx)(bY, {
          view: um,
          onChange: Pm
        }),
        summary: Fm && (Ym.length > 0 ? xm(1 === Ym.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Ym.length,
          price: Zg(yY(Ym, "min"))
        }) : xm("smpShop:noOneSelling", {
          item: Hg(ym.names, Fm)
        })),
        list: bm ? (0, Ox.jsx)(Gg, {
          grid: tm
        }) : Ym.length > 0 ? (0, Ox.jsx)(VY, {
          entries: Ym,
          view: um
        }) : Km ? (0, Ox.jsx)(hg, {
          entry: Km
        }) : (0, Ox.jsx)(Gg, {
          count: 3,
          grid: tm
        })
      })
    }

    function JY(mm) {
      let {
        entries: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), Xm = aY(), [Om, nm] = (0, am.useState)({});
      return (0, Ox.jsx)("div", {
        className: "SmpList",
        children: xm.map((mm => {
          var xm, am, gm;
          let {
            key: Ym,
            item: cm,
            meta: Km
          } = mm;
          const ym = null !== (xm = Om[Ym]) && void 0 !== xm ? xm : 1;
          return (0, Ox.jsxs)(dg, {
            className: "SmpRow",
            children: [(0, Ox.jsx)(Sg, {
              item: Km.item,
              amount: Km.quantity,
              tier: null !== (am = null === (gm = cm.enchant) || void 0 === gm ? void 0 : gm.tier) && void 0 !== am ? am : null
            }), (0, Ox.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Ox.jsx)("b", {
                children: (0, Ox.jsx)(Fg.b, {
                  text: cm.customTitle
                })
              }), (0, Ox.jsx)(Tg, {
                enchant: cm.enchant
              })]
            }), (0, Ox.jsx)(wg, {
              value: ym,
              onChange: mm => {
                nm({
                  ...Om,
                  [Ym]: mm
                })
              },
              max: 9999999,
              step: Ig,
              label: Qm("smpShop:pricePerItem")
            }), (0, Ox.jsxs)(Cm.t, {
              loading: Xm.isPending(Ym),
              onClick: () => {
                Xm.act(Ym, String(ym))
              },
              children: [Qm("smpShop:list"), " ", (0, Ox.jsx)(rg, {
                amount: ym
              })]
            })]
          }, Ym)
        }))
      })
    }
    const AY = (0, am.memo)((function(mm) {
      let {
        itemKey: xm,
        item: Qm,
        quantity: am,
        pricePerItem: Xm,
        tier: Om,
        selected: nm,
        onSelect: gm
      } = mm;
      return (0, Ox.jsxs)(sg, {
        className: eQ()("SmpInventorySlot", {
          SmpInventorySlotOn: nm
        }),
        title: Qm,
        onClick: () => {
          gm(xm)
        },
        children: [(0, Ox.jsx)(Sg, {
          item: Qm,
          amount: am,
          tier: Om
        }), (0, Ox.jsx)(rg, {
          amount: Xm
        })]
      })
    }));

    function ZY() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = aY(), Xm = null === (mm = Qm.shopInfo[Qm.categoryKey]) || void 0 === mm ? void 0 : mm.items, Om = ig(Xm, "sell"), nm = Wg(Xm, "empty"), [gm, Ym] = (0, am.useState)(null), [Km, ym] = (0, am.useState)({}), em = Om.find((mm => {
        let {
          key: xm
        } = mm;
        return xm === gm
      }));
      return 0 === Om.length ? (0, Ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ox.jsx)(fg, {
          title: nm ? (0, Ox.jsx)(Fg.b, {
            text: nm.item.customTitle
          }) : xm("smpShop:nothingToSell"),
          children: nm && (0, Ox.jsx)(Fg.b, {
            text: nm.item.description
          })
        })
      }) : (0, Ox.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Ox.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Om.map((mm => {
            var xm, Qm;
            let {
              key: am,
              item: Xm,
              meta: Om
            } = mm;
            return (0, Ox.jsx)(AY, {
              itemKey: am,
              item: Om.item,
              quantity: Om.quantity,
              pricePerItem: Om.pricePerItem,
              tier: null !== (xm = null === (Qm = Xm.enchant) || void 0 === Qm ? void 0 : Qm.tier) && void 0 !== xm ? xm : null,
              selected: am === gm,
              onSelect: Ym
            }, am)
          }))
        }), (0, Ox.jsx)(bQ.e, {
          level: 3,
          surface: "panel",
          className: eQ()("SmpSellBar", {
            SmpSellBarIdle: !em
          }),
          children: em ? (0, Ox.jsx)(kY, {
            entry: em,
            choice: mY(em.item, Km[em.key]),
            onChoose: mm => {
              ym({
                ...Km,
                [em.key]: mm
              })
            }
          }) : (0, Ox.jsx)("span", {
            className: "SmpMuted",
            children: xm("smpShop:tapToSell")
          })
        })]
      })
    }

    function kY(mm) {
      var xm, Qm, am, Xm;
      let {
        entry: Om,
        choice: nm,
        onChoose: gm
      } = mm;
      const {
        t: Ym
      } = (0, cm.A)(), Km = aY(), {
        key: ym,
        item: em,
        meta: Fm
      } = Om, bm = Lg("dropdown" === (null === (xm = em.userInput) || void 0 === xm ? void 0 : xm.type) ? em.userInput.dropdownOptions : []), Vm = null === nm ? 0 : -(0, Xg.e)(em, nm);
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(Sg, {
          item: Fm.item,
          amount: Fm.quantity,
          tier: null !== (Qm = null === (am = em.enchant) || void 0 === am ? void 0 : am.tier) && void 0 !== Qm ? Qm : null
        }), (0, Ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ox.jsx)("b", {
            children: (0, Ox.jsx)(Fg.b, {
              text: null !== (Xm = em.customTitle) && void 0 !== Xm ? Xm : Fm.item
            })
          }), (0, Ox.jsx)(Tg, {
            enchant: em.enchant
          }), (0, Ox.jsx)("small", {
            children: Ym("smpShop:sellEach", {
              count: Fm.quantity
            })
          })]
        }), (0, Ox.jsx)(Ug, {
          options: bm.map((mm => {
            let {
              label: xm,
              quantity: Qm,
              isAll: am
            } = mm;
            return {
              value: xm,
              label: am ? Ym("smpShop:all", {
                count: Qm
              }) : String(Qm)
            }
          })),
          value: nm,
          onChange: gm,
          ariaLabel: Ym("smpShop:quantity")
        }), (0, Ox.jsxs)(Cm.t, {
          loading: Km.isPending(ym),
          disabled: null === nm,
          onClick: () => {
            Km.act(ym, nm)
          },
          children: [Ym("smpShop:sellButton"), " ", (0, Ox.jsx)(rg, {
            amount: Vm
          })]
        })]
      })
    }
    var oY = Qm(4847),
      SY = Qm(2895),
      TY = Qm(2791),
      rY = Qm(4841);

    function dY(mm) {
      let {
        count: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), am = (0, Om.d)().userContext.getPlayerRanks().includes(Sx.g.rank), Xm = (0, TY.f)(), nm = am ? oY.l : oY.e;
      return (0, Ox.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Qm(xm > nm ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: xm,
          limit: nm
        }), !am && Xm && (0, Ox.jsxs)(sg, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, rY.v)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, Ox.jsx)(SY.c, {}), " ", Qm("smpShop:hyperRankUpTo", {
            count: oY.l
          })]
        })]
      })
    }

    function sY() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = aY(), am = null === (mm = Qm.shopInfo[Qm.categoryKey]) || void 0 === mm ? void 0 : mm.items, Xm = ig(am, "collect"), Om = ig(am, "myListing"), nm = (mm, xm) => Qm.isPending(mm) || !1 === xm.canBuy;
      return (0, Ox.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Ox.jsx)("h3", {
          className: "SmpSectionTitle",
          children: xm("smpShop:readyToCollect")
        }), Xm.length > 0 ? (0, Ox.jsx)("div", {
          className: "SmpList",
          children: Xm.map((mm => {
            var am, Xm;
            let {
              key: Om,
              item: gm,
              meta: Ym
            } = mm;
            return (0, Ox.jsxs)(dg, {
              className: "SmpRow",
              children: [(0, Ox.jsx)(Sg, {
                item: "sold" === Ym.type ? "Gold Coin" : Ym.item,
                amount: "sold" === Ym.type ? 0 : Ym.quantity,
                tier: null !== (am = null === (Xm = gm.enchant) || void 0 === Xm ? void 0 : Xm.tier) && void 0 !== am ? am : null
              }), (0, Ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ox.jsx)("b", {
                  children: (0, Ox.jsx)(Fg.b, {
                    text: gm.customTitle
                  })
                }), (0, Ox.jsx)(Tg, {
                  enchant: gm.enchant
                }), (0, Ox.jsx)("small", {
                  children: (0, Ox.jsx)(Fg.b, {
                    text: gm.description
                  })
                })]
              }), (0, Ox.jsx)(Cm.l, {
                loading: nm(Om, gm),
                onClick: () => {
                  Qm.act(Om)
                },
                children: xm("smpShop:collect")
              })]
            }, Om)
          }))
        }) : (0, Ox.jsx)(fg, {
          title: xm("smpShop:nothingToCollect"),
          children: xm("smpShop:nothingToCollectHint")
        }), (0, Ox.jsx)(dY, {
          count: Om.length
        }), Om.length > 0 ? (0, Ox.jsx)("div", {
          className: "SmpList",
          children: Om.map((mm => {
            var am, Xm;
            let {
              key: Om,
              item: gm,
              meta: Ym
            } = mm;
            return (0, Ox.jsxs)(dg, {
              className: "SmpRow",
              children: [(0, Ox.jsx)(Sg, {
                item: Ym.item,
                amount: Ym.quantity,
                tier: null !== (am = null === (Xm = gm.enchant) || void 0 === Xm ? void 0 : Xm.tier) && void 0 !== am ? am : null
              }), (0, Ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ox.jsx)("b", {
                  children: (0, Ox.jsx)(Fg.b, {
                    text: gm.customTitle
                  })
                }), (0, Ox.jsx)(Tg, {
                  enchant: gm.enchant
                }), (0, Ox.jsx)("small", {
                  children: xm("smpShop:timeLeft", {
                    time: zg(Ym.expiresAt)
                  })
                })]
              }), (0, Ox.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Ox.jsx)(rg, {
                  amount: Ym.pricePerItem
                }), (0, Ox.jsx)("small", {
                  children: xm("smpShop:each")
                })]
              }), (0, Ox.jsx)(Cm.T, {
                loading: nm(Om, gm),
                onClick: () => {
                  Qm.act(Om)
                },
                children: xm("smpShop:cancel")
              })]
            }, Om)
          }))
        }) : (0, Ox.jsx)(fg, {
          title: xm("smpShop:noActiveListings"),
          children: xm("smpShop:noActiveListingsHint")
        })]
      })
    }

    function GY(mm) {
      let {
        done: xm,
        of: Qm
      } = mm;
      return (0, Ox.jsx)("span", {
        className: "SmpProgress",
        children: (0, Ox.jsx)("i", {
          style: {
            width: `${Math.min(100,xm/Math.max(1,Qm)*100)}%`
          }
        })
      })
    }

    function fY(mm) {
      var xm, Qm, am;
      let {
        entry: Xm,
        choice: Om,
        onChoose: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = aY(), {
        key: Km,
        item: ym,
        meta: em
      } = Xm, Fm = "dropdown" === (null === (xm = ym.userInput) || void 0 === xm ? void 0 : xm.type) ? ym.userInput.dropdownOptions : [], bm = !0 === em.processing, Vm = null !== em.creator && (em.owned > 0 || bm), Dm = Vm && em.owned > 0 ? Lg(Fm) : [], um = null === Om ? 0 : null !== (Qm = null === (am = Dm.find((mm => mm.label === Om))) || void 0 === am ? void 0 : am.quantity) && void 0 !== Qm ? Qm : 0;
      return (0, Ox.jsxs)(dg, {
        className: "SmpRow SmpOrderRow",
        children: [(0, Ox.jsx)(Sg, {
          item: em.item
        }), (0, Ox.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ox.jsx)("b", {
            children: (0, Ox.jsx)(Fg.b, {
              text: ym.customTitle
            })
          }), (0, Ox.jsxs)("small", {
            children: [(0, Ox.jsx)(rg, {
              amount: em.pricePerItem
            }), " ", gm("smpShop:each"), " \xb7", " ", null === em.creator ? gm("smpShop:you") : (0, Ox.jsx)(Fg.b, {
              text: [{
                entityName: em.creator
              }]
            })]
          }), (0, Ox.jsx)(GY, {
            done: em.delivered,
            of: em.wanted
          })]
        }), Vm ? (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(Ug, {
            options: Dm.map((mm => {
              let {
                label: xm,
                quantity: Qm,
                isAll: am
              } = mm;
              return {
                value: xm,
                label: am ? gm("smpShop:max", {
                  count: Qm
                }) : String(Qm)
              }
            })),
            value: Om,
            onChange: nm,
            ariaLabel: gm("smpShop:quantity")
          }), (0, Ox.jsxs)(Cm.t, {
            loading: Ym.isPending(Km) || bm,
            disabled: null === Om,
            onClick: () => {
              Ym.act(Km, Om)
            },
            children: [gm("smpShop:deliver"), " ", (0, Ox.jsx)(rg, {
              amount: um * em.pricePerItem
            })]
          })]
        }) : (0, Ox.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === em.creator ? gm("smpShop:yourOrder") : gm("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function hY() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = aY(), Xm = null === (mm = Qm.shopInfo[Qm.categoryKey]) || void 0 === mm ? void 0 : mm.items, Om = Wg(Xm, "search"), nm = Wg(Xm, "creator"), gm = ig(Xm, "order"), Ym = Wg(Xm, "empty"), Km = gY(Om, gm.length > 0 || null !== Ym), [ym, em] = (0, am.useState)(!1), [Fm, bm] = (0, am.useState)({});
      return (0, Ox.jsx)(KY, {
        browser: Km,
        recentLabel: xm("smpShop:recentOrders"),
        action: (0, Ox.jsx)(Cm.t, {
          onClick: () => {
            em((mm => !mm))
          },
          children: xm("smpShop:createOrder")
        }),
        above: ym && (0, Ox.jsx)(PY, {
          mode: "order",
          creator: nm,
          catalogue: Km.catalogue,
          names: Km.names,
          searching: Km.loading,
          prices: [],
          onPickItem: Km.searchFor,
          onClose: () => {
            em(!1)
          }
        }),
        onBack: () => {
          em(!1)
        },
        summary: gm.length > 0 && xm(1 === gm.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: gm.length,
          price: Zg(yY(gm, "max"))
        }),
        list: Km.loading ? (0, Ox.jsx)(Gg, {}) : gm.length > 0 ? (0, Ox.jsx)(XY.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: jg,
          observerUpdateDeps: [gm.length],
          children: gm.map((mm => (0, Ox.jsx)(fY, {
            entry: mm,
            choice: mY(mm.item, Fm[mm.key]),
            onChoose: xm => {
              bm({
                ...Fm,
                [mm.key]: xm
              })
            }
          }, mm.key)))
        }) : Ym ? (0, Ox.jsx)(hg, {
          entry: Ym
        }) : (0, Ox.jsx)(Gg, {
          count: 3
        })
      })
    }

    function UY() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = aY(), am = ig(null === (mm = Qm.shopInfo[Qm.categoryKey]) || void 0 === mm ? void 0 : mm.items, "myOrder");
      return 0 === am.length ? (0, Ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ox.jsx)(fg, {
          title: xm("smpShop:noOrders"),
          children: xm("smpShop:noOrdersHint")
        })
      }) : (0, Ox.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ox.jsx)("div", {
          className: "SmpList",
          children: am.map((mm => {
            let {
              key: am,
              item: Xm,
              meta: Om
            } = mm;
            const nm = Qm.isPending(am) || !1 === Xm.canBuy;
            return (0, Ox.jsxs)(dg, {
              className: "SmpRow",
              children: [(0, Ox.jsx)(Sg, {
                item: Om.item,
                amount: Om.collectable
              }), (0, Ox.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ox.jsx)("b", {
                  children: (0, Ox.jsx)(Fg.b, {
                    text: Xm.customTitle
                  })
                }), (0, Ox.jsxs)("small", {
                  children: [(0, Ox.jsx)(rg, {
                    amount: Om.pricePerItem
                  }), " ", xm("smpShop:each"), Om.collectable > 0 && ` \xb7 ${xm("smpShop:readyCount",{count:Om.collectable})}`]
                }), (0, Ox.jsx)(GY, {
                  done: Om.delivered,
                  of: Om.wanted
                })]
              }), Om.collectable > 0 ? (0, Ox.jsx)(Cm.l, {
                loading: nm,
                onClick: () => {
                  Qm.act(am)
                },
                children: xm("smpShop:collectCount", {
                  count: Om.collectable
                })
              }) : (0, Ox.jsx)(Cm.T, {
                loading: nm,
                onClick: () => {
                  Qm.act(am)
                },
                children: xm("smpShop:cancel")
              })]
            }, am)
          }))
        })
      })
    }
    const NY = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      wY = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function IY(mm, xm) {
      let Qm = !1;
      const am = {};
      for (const Xm in mm) xm(Xm, mm[Xm]) ? am[Xm] = mm[Xm] : Qm = !0;
      return Qm ? am : mm
    }

    function EY(mm) {
      var xm, Qm, Xm, Om;
      const {
        show: nm,
        shopInfo: gm,
        selectedCategoryKey: Ym
      } = mm, {
        t: Km
      } = (0, cm.A)(), ym = null !== Ym && void 0 !== Ym ? Ym : "", em = Mg(gm, ym), Fm = null === (xm = gm[ym]) || void 0 === xm ? void 0 : xm.items, bm = null !== em, [Vm, Dm] = (0, am.useState)({}), [um, Pm] = (0, am.useState)([]), [tm, Jm] = (0, am.useState)(!1), [Am, Zm] = (0, am.useState)(null), [, km] = (0, am.useState)(0), om = (0, am.useRef)(0), Sm = (0, am.useRef)({}), Tm = (0, am.useRef)({
        items: Fm,
        pending: Vm,
        shopInfo: gm,
        active: bm,
        show: nm,
        canAfford: mm.canAfford,
        buy: mm.buy
      });
      Tm.current = {
        items: Fm,
        pending: Vm,
        shopInfo: gm,
        active: bm,
        show: nm,
        canAfford: mm.canAfford,
        buy: mm.buy
      };
      const rm = (0, am.useCallback)((mm => {
        om.current++;
        const xm = om.current;
        Pm((Qm => [{
          id: xm,
          text: mm
        }, ...Qm].slice(0, 8))), Zm(xm)
      }), []);
      (0, am.useEffect)((() => {
        if (null === Am) return;
        const mm = setTimeout((() => {
          Zm(null)
        }), Jg.e);
        return () => {
          clearTimeout(mm)
        }
      }), [Am]), (0, am.useEffect)((() => {
        const xm = mm.message;
        if (!xm) return;
        const {
          shopInfo: Qm,
          active: am,
          items: Xm
        } = Tm.current, Om = null !== xm.categoryKey ? null !== Mg(Qm, xm.categoryKey) : am;
        (Om || am) && rm(xm.text), Om && Dm((mm => IY(mm, (mm => {
          var xm, Qm;
          return !NY.has(null === Xm || void 0 === Xm || null === (xm = Xm[mm]) || void 0 === xm || null === (Qm = xm.smp) || void 0 === Qm ? void 0 : Qm.kind)
        }))))
      }), [mm.message, rm]), (0, am.useEffect)((() => {
        Dm((mm => IY(mm, ((mm, xm) => xY(null === Fm || void 0 === Fm ? void 0 : Fm[mm]) === xm.snapshot))))
      }), [gm, Fm]);
      const dm = Object.keys(Vm).length > 0;
      (0, am.useEffect)((() => {
        if (!dm) return;
        const mm = setInterval((() => {
          const {
            pending: mm,
            items: xm,
            show: Qm
          } = Tm.current;
          if (!Qm) return;
          km((mm => mm + 1));
          const am = Date.now(),
            Xm = Object.keys(mm).filter((Qm => am - mm[Qm].at >= 12e3 && xY(null === xm || void 0 === xm ? void 0 : xm[Qm]) === mm[Qm].snapshot));
          if (0 === Xm.length) return;
          const Om = Xm.some((Qm => {
            var am, Xm;
            return "search" !== (null === xm || void 0 === xm || null === (am = xm[Qm]) || void 0 === am || null === (Xm = am.smp) || void 0 === Xm ? void 0 : Xm.kind) || mm[Qm].resend
          }));
          for (const nm of Xm) Sm.current[nm] = am;
          Dm((mm => IY(mm, (mm => !Xm.includes(mm))))), Om && rm(Km("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(mm)
        }
      }), [dm]), (0, am.useEffect)((() => {
        Dm({})
      }), [ym]), (0, am.useEffect)((() => {
        nm || Jm(!1)
      }), [nm]);
      const sm = (0, am.useCallback)((function(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: am,
            pending: Xm,
            canAfford: Om,
            buy: nm
          } = Tm.current, gm = null === am || void 0 === am ? void 0 : am[mm];
          if (!gm || mm in Xm || !1 === gm.canBuy) return !1;
          if (!Om(gm, (0, Xg.e)(gm, xm))) return !1;
          nm(mm, gm, xm);
          const Ym = {
            snapshot: xY(gm),
            at: Date.now(),
            resend: Qm
          };
          return Tm.current.pending = {
            ...Tm.current.pending,
            [mm]: Ym
          }, Dm((xm => ({
            ...xm,
            [mm]: Ym
          }))), !0
        }), []),
        Gm = (0, am.useMemo)((() => ({
          shopInfo: gm,
          categoryKey: ym,
          canAfford: mm.canAfford,
          isPending: mm => mm in Vm,
          gaveUpAt: mm => {
            var xm;
            return null !== (xm = Sm.current[mm]) && void 0 !== xm ? xm : 0
          },
          act: sm,
          notify: rm
        })), [gm, ym, mm.canAfford, Vm, sm, rm]),
        fm = Math.min(...Object.values(Vm).map((mm => mm.at))),
        hm = dm && Date.now() - fm > 1500,
        Um = um.length > 1,
        Nm = null !== (Qm = null === (Xm = gm[ym]) || void 0 === Xm ? void 0 : Xm.customTitle) && void 0 !== Qm ? Qm : ym,
        wm = null === (Om = gm[ym]) || void 0 === Om ? void 0 : Om.description;
      let Im = null;
      return "market" === em ? Im = (0, Ox.jsx)(tY, {}) : "sell" === em ? Im = (0, Ox.jsx)(ZY, {}) : "collect" === em ? Im = (0, Ox.jsx)(sY, {}) : "orders" === em ? Im = (0, Ox.jsx)(hY, {}) : "myOrders" === em && (Im = (0, Ox.jsx)(UY, {})), (0, Ox.jsx)(QY.Provider, {
        value: Gm,
        children: (0, Ox.jsx)("div", {
          className: "SmpShopHost",
          hidden: !bm,
          children: (0, Ox.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Ox.jsx)("header", {
              className: "SmpHeader",
              children: (0, Ox.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Ox.jsxs)("h2", {
                  children: [em && (0, Ox.jsx)(Rm.d, {
                    name: wY[em]
                  }), Km(Nm)]
                }), wm && (0, Ox.jsx)("p", {
                  children: (0, Ox.jsx)(Fg.b, {
                    text: wm
                  })
                })]
              })
            }), (0, Ox.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: nm && Im
            }), (0, Ox.jsxs)("button", {
              type: "button",
              className: eQ()("SmpStatus", {
                SmpStatusWaiting: dm,
                SmpStatusFresh: !dm && null !== Am,
                SmpStatusHasHistory: Um
              }),
              "aria-live": "polite",
              "aria-expanded": Um ? tm : void 0,
              onClick: () => {
                Um && Jm((mm => !mm))
              },
              children: [dm ? (0, Ox.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Ox.jsx)(Ng, {}), Km(hm ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : um[0] ? (0, Ox.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Ox.jsx)(Fg.b, {
                  text: um[0].text
                })
              }, um[0].id) : (0, Ox.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Km("smpShop:ready")
              }), Um && (0, Ox.jsx)("small", {
                children: Km("smpShop:recentMessages", {
                  count: um.length
                })
              })]
            }), tm && Um && (0, Ox.jsx)(bQ.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: um.map((mm => (0, Ox.jsx)("div", {
                children: (0, Ox.jsx)(Fg.b, {
                  text: mm.text
                })
              }, mm.id)))
            })]
          })
        })
      })
    }
    var BY = Qm(2724),
      pY = Qm(10580);
    const lY = "\x1floadout";

    function MY(mm) {
      const xm = [];
      for (const Qm in mm) {
        const am = mm[Qm].loadout;
        am && xm.push({
          categoryKey: Qm,
          config: am
        })
      }
      return xm.sort(((mm, xm) => iY(mm.config) - iY(xm.config)))
    }

    function iY(mm) {
      return "gun" === mm.slot ? 0 : mm.tier
    }

    function WY(mm) {
      const xm = [];
      for (const Qm of (0, Jg.q)(mm)) mm[Qm].loadout ? xm.includes(lY) || xm.push(lY) : xm.push(Qm);
      return xm
    }

    function jY(mm, xm) {
      const Qm = [];
      for (const am in mm) {
        const Xm = mm[am].loadout;
        (null === Xm || void 0 === Xm ? void 0 : Xm.kind) === xm && Qm.push({
          key: am,
          item: mm[am],
          meta: Xm
        })
      }
      return Qm.sort(((mm, xm) => {
        const Qm = zY(mm.meta) - zY(xm.meta);
        return 0 !== Qm ? Qm : mm.meta.free !== xm.meta.free ? mm.meta.free ? -1 : 1 : mm.key.localeCompare(xm.key)
      }))
    }
    const qY = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function zY(mm) {
      return "gun" === mm.kind ? qY.indexOf(mm.gunClass) : 0
    }
    const LY = ["damage", "fireRate", "accuracy"];

    function CY(mm, xm) {
      var Qm, am, Xm;
      const Om = pY.e[mm];
      if (!Om) return null;
      const nm = {
        ...Om,
        ...xm
      };
      return {
        damage: nm.damage * (null !== (Qm = nm.shotPelletCount) && void 0 !== Qm ? Qm : 1),
        fireRate: RY(nm.fireRate, null !== (am = nm.burstCount) && void 0 !== am ? am : 1, null !== (Xm = nm.burstDelay) && void 0 !== Xm ? Xm : 0),
        accuracy: -(nm.altInaccuracyStanding + nm.altInaccuracyFromShot),
        clipSize: nm.clipSize
      }
    }

    function RY(mm, xm, Qm) {
      return 6e4 * xm / (6e4 / mm + (xm - 1) * Qm)
    }

    function HY(mm, xm, Qm, am) {
      if ("accuracy" !== mm) return Qm <= 0 ? 1 : xm / Qm;
      const Xm = Math.sqrt(-am) - Math.sqrt(-Qm);
      return Xm <= 0 ? 1 : 1 - (Math.sqrt(-xm) - Math.sqrt(-Qm)) / Xm * .94
    }

    function mv(mm) {
      let {
        iconName: xm
      } = mm;
      return Km.gameBridge.lookup("isItemName", xm) ? (0, Ox.jsx)(Yg.d, {
        itemName: xm,
        amount: 1
      }) : (0, Ox.jsx)(Rm.d, {
        name: xm,
        className: "2x"
      })
    }

    function xv(mm) {
      let {
        currency: xm,
        className: Qm,
        iconRef: am
      } = mm;
      return (0, Ox.jsx)("span", {
        ref: am,
        className: Qm,
        style: {
          color: xm.iconColour
        },
        children: (0, Ox.jsx)(mv, {
          iconName: xm.icon
        })
      })
    }
    const Qv = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function av(mm) {
      let {
        entry: xm,
        stats: Qm,
        bars: am,
        compared: Xm,
        buy: Om,
        canAfford: nm,
        currency: gm
      } = mm;
      const {
        t: Ym
      } = (0, cm.A)(), {
        meta: Km
      } = xm;
      return (0, Ox.jsxs)("div", {
        className: eQ()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Km.equipped,
          LoadoutCardLocked: !Km.unlocked
        }),
        children: [!Km.unlocked && (0, Ox.jsx)(Rm.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ox.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Ox.jsx)(Yg.d, {
            itemName: Km.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Ox.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ox.jsx)("b", {
            children: xm.key
          }), (0, Ox.jsxs)("small", {
            children: [Ym(Qv[Km.gunClass]), Qm && (0, Ox.jsxs)(Ox.Fragment, {
              children: [" \xb7 ", Ym("loadoutShop:rounds", {
                count: Qm.clipSize
              })]
            })]
          })]
        }), Qm && am && (0, Ox.jsx)("div", {
          className: "LoadoutStats",
          children: LY.map((mm => {
            const xm = Xm ? function(mm, xm) {
              const Qm = Math.max(Math.abs(mm), Math.abs(xm), 1);
              return Math.abs(mm - xm) / Qm < .05 ? null : mm > xm ? "better" : "worse"
            }(Qm[mm], Xm[mm]) : null;
            return (0, Ox.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Ox.jsx)("span", {
                children: Ym(`loadoutShop:${mm}`)
              }), (0, Ox.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Ox.jsx)("i", {
                  className: eQ()({
                    LoadoutBarBetter: "better" === xm,
                    LoadoutBarWorse: "worse" === xm
                  }),
                  style: {
                    width: 100 * am[mm] + "%"
                  }
                })
              })]
            }, mm)
          }))
        }), (0, Ox.jsx)(Ov, {
          entry: xm,
          buy: Om,
          canAfford: nm,
          currency: gm
        })]
      })
    }

    function Xv(mm) {
      let {
        entry: xm,
        buy: Qm,
        canAfford: am,
        currency: Xm
      } = mm;
      const {
        meta: Om
      } = xm;
      return (0, Ox.jsxs)("div", {
        className: eQ()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Om.equipped,
          LoadoutCardLocked: !Om.unlocked
        }),
        children: [!Om.unlocked && (0, Ox.jsx)(Rm.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ox.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Ox.jsx)(Rm.d, {
            name: Om.icon
          })
        }), (0, Ox.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ox.jsx)("b", {
            children: xm.key
          }), (0, Ox.jsx)("small", {
            children: Om.description
          })]
        }), (0, Ox.jsx)(Ov, {
          entry: xm,
          buy: Qm,
          canAfford: am,
          currency: Xm
        })]
      })
    }

    function Ov(mm) {
      let {
        entry: xm,
        buy: Qm,
        canAfford: am,
        currency: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), {
        meta: nm,
        item: gm
      } = xm, Ym = () => {
        Qm(xm.key, gm)
      };
      return (0, Ox.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [nm.equipped && (0, Ox.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), Om("loadoutShop:equipped")]
        }), nm.unlocked && !nm.equipped && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)("span", {
            className: "LoadoutCardState",
            children: nm.free ? Om("loadoutShop:free") : Om("loadoutShop:owned")
          }), (0, Ox.jsx)(Cm.f, {
            className: "LoadoutCardButton",
            disabled: !am,
            onClick: Ym,
            children: Om("loadoutShop:equip")
          })]
        }), !nm.unlocked && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsxs)("span", {
            className: eQ()("LoadoutPrice", {
              LoadoutPriceShort: !am
            }),
            children: [Xm && (0, Ox.jsx)(xv, {
              currency: Xm,
              className: "LoadoutPriceIcon"
            }), gm.cost]
          }), (0, Ox.jsx)(Cm.l, {
            className: "LoadoutCardButton",
            disabled: !am,
            onClick: Ym,
            children: Om("loadoutShop:unlock")
          })]
        })]
      })
    }

    function nv(mm) {
      let {
        shopInfo: xm,
        selectedCategoryKey: Qm,
        selectCategory: Xm,
        buy: Om,
        canAfford: nm,
        currencyAmounts: gm
      } = mm;
      const {
        t: Ym
      } = (0, cm.A)(), Km = MY(xm), {
        loadout: ym,
        items: em
      } = xm[Qm], Fm = mm => nm(mm, (0, Xg.e)(mm, null)), bm = {
        buy: (mm, xm) => {
          Fm(xm) && Om(mm, xm)
        },
        affordable: Fm,
        currencyAmounts: gm
      };
      return (0, Ox.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Ox.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Ox.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Ox.jsx)("h2", {
              children: Ym("loadoutShop:title")
            }), (0, Ox.jsx)("p", {
              children: Ym("loadoutShop:subtitle")
            })]
          }), (0, Ox.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Km.map((mm => {
              var Om, nm;
              const {
                config: Ym
              } = mm;
              return (0, Ox.jsxs)(am.Fragment, {
                children: ["perk" === Ym.slot && (0, Ox.jsx)(Yv, {
                  points: Ym.points,
                  reached: (null !== (Om = null === gm || void 0 === gm || null === (nm = gm[Ym.pointsCurrency]) || void 0 === nm ? void 0 : nm.amount) && void 0 !== Om ? Om : 0) >= Ym.points
                }), (0, Ox.jsx)(vv, {
                  slot: mm,
                  items: xm[mm.categoryKey].items,
                  selected: mm.categoryKey === Qm,
                  onClick: () => {
                    Xm(mm.categoryKey)
                  }
                })]
              }, mm.categoryKey)
            }))
          }), (0, Ox.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === ym || void 0 === ym ? void 0 : ym.slot) && (0, Ox.jsx)(Kv, {
              items: em,
              ...bm
            }), "perk" === (null === ym || void 0 === ym ? void 0 : ym.slot) && (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Ym("loadoutShop:tierPicker", {
                  tier: ym.tier,
                  points: ym.points
                })
              }), (0, Ox.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: jY(em, "perk").map((mm => (0, Ox.jsx)(Xv, {
                  entry: mm,
                  buy: bm.buy,
                  canAfford: Fm(mm.item),
                  currency: gv(gm, mm.item)
                }, mm.key)))
              })]
            })]
          })]
        })
      })
    }

    function gv(mm, xm) {
      return xm.currency ? null === mm || void 0 === mm ? void 0 : mm[xm.currency] : void 0
    }

    function Yv(mm) {
      let {
        points: xm,
        reached: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: eQ()("LoadoutStep", {
          LoadoutStepReached: Qm
        }),
        title: am("loadoutShop:pointsTooltip", {
          points: xm
        }),
        children: [(0, Ox.jsx)(Rm.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Ox.jsxs)("span", {
          children: [Qm && (0, Ox.jsx)(Rm.d, {
            name: "check"
          }), am("loadoutShop:points", {
            points: xm
          })]
        })]
      })
    }

    function vv(mm) {
      let {
        slot: xm,
        items: Qm,
        selected: am,
        onClick: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), {
        config: nm
      } = xm, gm = "gun" === nm.slot ? cv(jY(Qm, "gun")) : cv(jY(Qm, "perk")), Ym = "gun" === nm.slot ? Om("loadoutShop:gun") : Om("loadoutShop:tier", {
        tier: nm.tier
      });
      return (0, Ox.jsxs)("button", {
        type: "button",
        className: eQ()("LoadoutSlot", {
          LoadoutSlotSelected: am,
          LoadoutSlotEmpty: !gm
        }),
        "data-pad-tab": !0,
        "data-pad-selected": am ? "true" : void 0,
        "aria-pressed": am,
        onClick: Xm,
        children: [(0, Ox.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === gm || void 0 === gm ? void 0 : gm.meta.kind) && (0, Ox.jsx)(Yg.d, {
            itemName: gm.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === gm || void 0 === gm ? void 0 : gm.meta.kind) && (0, Ox.jsx)(Rm.d, {
            name: gm.meta.icon
          }), !gm && (0, Ox.jsx)(Rm.d, {
            name: "plus"
          })]
        }), (0, Ox.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Ox.jsx)("small", {
            children: Ym
          }), (0, Ox.jsx)("b", {
            children: gm ? gm.key : Om("gun" === nm.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function cv(mm) {
      var xm;
      return null !== (xm = mm.find((mm => mm.meta.equipped))) && void 0 !== xm ? xm : null
    }

    function Kv(mm) {
      let {
        items: xm,
        buy: Qm,
        affordable: am,
        currencyAmounts: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), nm = jY(xm, "gun"), gm = cv(nm), Ym = {};
      for (const {
          meta: cm
        }
        of nm) {
        const mm = BY.d.get(`${cm.gun}GunStats`),
          xm = CY(cm.gun, mm);
        xm && (Ym[cm.gun] = xm)
      }
      const Km = function(mm) {
          const xm = {},
            Qm = {};
          for (const Xm of LY) {
            xm[Xm] = -1 / 0, Qm[Xm] = 1 / 0;
            for (const am in mm) xm[Xm] = Math.max(xm[Xm], mm[am][Xm]), Qm[Xm] = Math.min(Qm[Xm], mm[am][Xm])
          }
          const am = {};
          for (const Xm in mm) {
            am[Xm] = {};
            for (const Om of LY) am[Xm][Om] = Math.max(.06, HY(Om, mm[Xm][Om], xm[Om], Qm[Om]))
          }
          return am
        }(Ym),
        ym = gm ? Ym[gm.meta.gun] : void 0,
        [em, Fm] = Om("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [gm && (0, Ox.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [em, (0, Ox.jsx)("b", {
            className: "LoadoutGold",
            children: gm.key
          }), Fm]
        }), (0, Ox.jsx)("div", {
          className: "LoadoutGunGrid",
          children: nm.map((mm => (0, Ox.jsx)(av, {
            entry: mm,
            stats: Ym[mm.meta.gun],
            bars: Km[mm.meta.gun],
            compared: mm.meta.equipped ? void 0 : ym,
            buy: Qm,
            canAfford: am(mm.item),
            currency: gv(Xm, mm.item)
          }, mm.key)))
        })]
      })
    }
    var yv = Qm(2403),
      ev = Qm(2299);
    const Fv = (0, am.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var bv = Qm(6771),
      Vv = Qm(39779);

    function Dv(mm, xm, Qm) {
      const am = mm.filter((mm => mm !== xm));
      return am.splice(Qm, 0, xm), am
    }

    function uv(mm, xm) {
      return mm.length === xm.length && mm.every(((mm, Qm) => mm === xm[Qm]))
    }
    var Pv = Qm(39790);

    function tv(mm) {
      let {
        count: xm,
        max: Qm,
        canReset: Xm,
        onReset: Om,
        onDone: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), [Ym, Km] = (0, am.useState)(!1);
      return (0, am.useEffect)((() => {
        if (!Ym) return;
        const mm = window.setTimeout((() => {
          Km(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(mm)
        }
      }), [Ym]), (0, Ox.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Ox.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: gm("bedwarsShop:editing")
        }), (0, Ox.jsxs)(bQ.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: eQ()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: xm >= Qm
          }),
          title: gm("bedwarsShop:pinnedCount", {
            pinned: xm,
            max: Qm
          }),
          children: [(0, Ox.jsx)(Rm.d, {
            name: "thumbs-up"
          }), xm, "/", Qm]
        }), (0, Ox.jsxs)(bQ.e, {
          level: 3,
          surface: "raised",
          interactive: Xm,
          as: "button",
          type: "button",
          className: eQ()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Ym
          }),
          disabled: !Xm,
          "aria-label": gm("bedwarsShop:resetQuickBuy"),
          title: gm("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Ym ? (Km(!1), Om()) : Km(!0)
          },
          children: [(0, Ox.jsx)(Rm.d, {
            name: "rotate-left"
          }), Ym && gm("bedwarsShop:resetConfirm")]
        }), (0, Ox.jsxs)(bQ.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: nm,
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), gm("bedwarsShop:done")]
        })]
      })
    }
    var Jv = Qm(39792),
      Av = Qm(1963);

    function Zv(mm) {
      let {
        item: xm,
        state: Qm,
        currency: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)();
      if ((0, Vv.w)(Qm)) {
        var Om;
        const mm = null === (Om = xm.bedwars) || void 0 === Om ? void 0 : Om.tiers,
          am = void 0 !== mm && mm.owned >= mm.total;
        return (0, Ox.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Ox.jsx)(Rm.d, {
            name: "done" === Qm ? "check" : "xmark"
          }), am && Xm("bedwarsShop:max"), !am && xm.buyButtonText && (0, Ox.jsx)(Fg.b, {
            text: xm.buyButtonText
          })]
        })
      }
      return (0, Ox.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [am && (0, Ox.jsx)(xv, {
          currency: am,
          className: "BedwarsTilePriceIcon"
        }), (0, Ox.jsx)("b", {
          children: (0, Xg.e)(xm, null)
        }), "short" === Qm && (0, Ox.jsx)(Rm.d, {
          name: "lock"
        })]
      })
    }

    function kv(mm) {
      let {
        paid: xm,
        price: Qm
      } = mm;
      return (0, Ox.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, Ox.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * xm / Qm + "%"
          }
        }), (0, Ox.jsxs)("b", {
          children: [xm, "/", Qm]
        })]
      })
    }

    function ov(mm) {
      var xm;
      let {
        item: Qm
      } = mm;
      return (0, Ox.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Ox.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Qm.image && (0, Ox.jsx)(cg, {
            item: Qm
          }), (null !== (xm = Qm.amount) && void 0 !== xm ? xm : 0) > 1 && (0, Ox.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Qm.amount
          })]
        })
      })
    }

    function Sv(mm) {
      var xm, Qm, Xm, Om, nm, gm;
      let {
        itemKey: Ym,
        keyCode: Km,
        touch: ym,
        item: em,
        state: Fm,
        currency: bm,
        waiting: Vm,
        actions: Dm
      } = mm;
      const {
        t: um
      } = (0, cm.A)(), Pm = (0, am.useRef)(null), tm = (0, am.useRef)({
        itemKey: Ym,
        state: Fm,
        actions: Dm
      });
      tm.current = {
        itemKey: Ym,
        state: Fm,
        actions: Dm
      };
      const Jm = (0, am.useRef)(null),
        Am = (0, am.useRef)(0),
        Zm = (0, am.useRef)(0),
        km = (0, am.useRef)(null),
        om = (0, am.useRef)(!1),
        Sm = !0 === (null === (xm = em.bedwars) || void 0 === xm ? void 0 : xm.stackable),
        Tm = null === (Qm = em.bedwars) || void 0 === Qm ? void 0 : Qm.board,
        rm = () => {
          var mm, xm;
          window.clearTimeout(Am.current), window.clearInterval(Zm.current), null === (mm = km.current) || void 0 === mm || mm.abort(), km.current = null, Jm.current = null, null === (xm = Pm.current) || void 0 === xm || xm.classList.remove("BedwarsTileHolding")
        };
      (0, am.useEffect)((() => rm), []);
      const dm = (0, Vv.w)(Fm);
      return (0, Ox.jsxs)(bQ.e, {
        as: "button",
        level: 3,
        interactive: !dm,
        ref: Pm,
        type: "button",
        className: eQ()("BedwarsTile", `BedwarsTile-${Fm}`),
        "data-key-code": null !== Km && void 0 !== Km ? Km : void 0,
        "aria-disabled": dm || void 0,
        "data-pad-repeat": null !== (Xm = (0, ug.b)(em)) && void 0 !== Xm ? Xm : void 0,
        "data-pad-repeat-wait": Vm || void 0,
        onPointerDown: mm => {
          if (mm.button > 0 || (0, Dg.u)(mm.nativeEvent)) return;
          rm(), om.current = !1, Jm.current = {
            x: mm.clientX,
            y: mm.clientY
          };
          const xm = "mouse" !== mm.pointerType;
          Am.current = window.setTimeout((() => {
            (mm => {
              const xm = Pm.current;
              if (!Jm.current || !xm) return;
              const Qm = Sm && "buy" === tm.current.state;
              if ((Qm || mm) && (om.current = !0, (0, kg.v)(), mm && tm.current.actions.showTip(tm.current.itemKey, xm), Qm && tm.current.actions.attempt(tm.current.itemKey, xm, !1))) {
                xm.classList.add("BedwarsTileHolding");
                const mm = new AbortController;
                window.addEventListener("pointerdown", rm, {
                  capture: !0,
                  signal: mm.signal
                }), window.addEventListener("blur", rm, {
                  signal: mm.signal
                }), document.addEventListener("visibilitychange", rm, {
                  signal: mm.signal
                }), km.current = mm;
                let Qm = 0;
                Zm.current = window.setInterval((() => {
                  (++Qm > 16 || !tm.current.actions.attempt(tm.current.itemKey, xm, !0)) && rm()
                }), 250)
              }
            })(xm)
          }), 380)
        },
        onPointerMove: mm => {
          const xm = Jm.current;
          !xm || om.current || (0, Av.c)(xm, mm) || window.clearTimeout(Am.current)
        },
        onPointerUp: rm,
        onPointerCancel: rm,
        onPointerLeave: mm => {
          rm(), "mouse" === mm.pointerType && Dm.showTip(null, null)
        },
        onPointerEnter: mm => {
          "mouse" === mm.pointerType && Pm.current && Dm.showTip(Ym, Pm.current)
        },
        onContextMenu: mm => {
          mm.preventDefault()
        },
        onClick: mm => {
          const xm = om.current && mm.detail > 0;
          mm.detail > 0 && (om.current = !1), xm || Pm.current && Dm.attempt(Ym, Pm.current, !1)
        },
        children: [(Km || ym || em.badge) && (0, Ox.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Km && (0, Ox.jsx)(LX.d, {
            keyCode: Km,
            padHidesKey: !0
          }), ym && (0, Ox.jsx)(bQ.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: mm => {
              mm.stopPropagation()
            },
            onClick: mm => {
              mm.stopPropagation(), Dm.showTip(Ym, Pm.current)
            },
            children: (0, Ox.jsx)(Rm.d, {
              name: "circle-info"
            })
          }), em.badge && (0, Ox.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Ox.jsx)(Fg.b, {
              text: em.badge.text
            })
          })]
        }), (null === (Om = em.bedwars) || void 0 === Om ? void 0 : Om.tiers) && (0, Ox.jsx)(Jv.e, {
          owned: em.bedwars.tiers.owned,
          total: em.bedwars.tiers.total
        }), (0, Ox.jsx)(ov, {
          item: em
        }), (0, Ox.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Tm && um(`bedwarsShop:${Tm}`), !Tm && (0, Ox.jsx)(Fg.b, {
            text: null !== (nm = em.customTitle) && void 0 !== nm ? nm : Ym
          })]
        }), Tm && (0, Ox.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Ox.jsx)(Fg.b, {
            text: em.description
          })
        }), (null === (gm = em.bedwars) || void 0 === gm ? void 0 : gm.chipIn) && (0, Ox.jsx)(kv, {
          paid: em.bedwars.chipIn.paid,
          price: em.bedwars.chipIn.price
        }), (0, Ox.jsx)(Zv, {
          item: em,
          state: Fm,
          currency: bm
        })]
      })
    }

    function Tv(mm) {
      mm.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function rv(mm) {
      var xm, Qm;
      let {
        itemKey: am,
        item: Xm,
        className: Om,
        corner: nm,
        extra: gm,
        bar: Ym,
        ...cm
      } = mm;
      return (0, Ox.jsxs)(bQ.e, {
        as: "button",
        level: 3,
        type: "button",
        className: eQ()("BedwarsTile", "BedwarsEditTile", Om),
        onContextMenu: mm => {
          mm.preventDefault()
        },
        ...cm,
        children: [(0, Ox.jsx)("span", {
          className: "BedwarsTileCorner",
          children: nm
        }), gm, (null === (xm = Xm.bedwars) || void 0 === xm ? void 0 : xm.tiers) && (0, Ox.jsx)(Jv.e, {
          owned: Xm.bedwars.tiers.owned,
          total: Xm.bedwars.tiers.total
        }), (0, Ox.jsx)(ov, {
          item: Xm
        }), (0, Ox.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Ox.jsx)(Fg.b, {
            text: null !== (Qm = Xm.customTitle) && void 0 !== Qm ? Qm : am
          })
        }), Ym]
      })
    }

    function dv(mm) {
      let {
        shopInfo: xm,
        categoryKey: Qm,
        editable: Xm,
        draft: Om,
        setDraft: nm,
        touch: gm,
        tileStateOf: Ym,
        currencyOf: Km,
        keyCodes: ym
      } = mm;
      const {
        t: em
      } = (0, cm.A)(), Fm = Xm.maxPins, [bm, Vm] = (0, am.useState)(null), Dm = null !== bm && Om.includes(bm) ? bm : null, um = function(mm) {
        const [xm, Qm] = (0, am.useState)(null), Xm = (0, am.useRef)(null), Om = (0, am.useRef)(null), nm = (0, am.useRef)(!1), gm = (0, am.useRef)(mm);
        return gm.current = mm, (0, am.useEffect)((() => () => {
          var mm;
          null === (mm = Om.current) || void 0 === mm || mm.abort()
        }), []), {
          dragging: xm,
          ghostRef: Xm,
          onPointerDown: (mm, xm) => {
            var am;
            if (nm.current = !1, xm.button > 0 || (0, Dg.u)(xm.nativeEvent)) return;
            null === (am = Om.current) || void 0 === am || am.abort();
            const Ym = new AbortController;
            Om.current = Ym;
            const cm = {
                x: xm.clientX,
                y: xm.clientY
              },
              Km = xm.pointerId;
            let ym = !1;
            window.addEventListener("pointermove", (xm => {
              if (xm.pointerId !== Km || !ym && (0, Av.c)(cm, xm)) return;
              ym || (ym = !0, (0, kg.v)(), Qm({
                pin: mm,
                x: xm.clientX,
                y: xm.clientY
              }));
              const am = Xm.current;
              am && (am.style.left = `${xm.clientX}px`, am.style.top = `${xm.clientY}px`), gm.current(mm, xm.clientX, xm.clientY)
            }), {
              signal: Ym.signal
            });
            const em = mm => {
              mm.pointerId === Km && (Ym.abort(), ym && (nm.current = !0, Qm(null)))
            };
            window.addEventListener("pointerup", em, {
              signal: Ym.signal
            }), window.addEventListener("pointercancel", em, {
              signal: Ym.signal
            })
          },
          endsDrag: () => {
            const mm = nm.current;
            return nm.current = !1, mm
          }
        }
      }(((mm, xm, Qm) => {
        var am;
        const Xm = null === (am = document.elementFromPoint(xm, Qm)) || void 0 === am ? void 0 : am.closest("[data-qb-slot]"),
          gm = Xm ? Math.min(Number(Xm.dataset.qbSlot), Om.length - 1) : -1; - 1 !== gm && Om[gm] !== mm && nm(Dv(Om, mm, gm))
      })), Pm = xm[Qm].items;
      if (Qm !== Xm.categoryKey) return (0, Ox.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Vv.J)(Pm).map((mm => {
          var xm;
          const Qm = Pm[mm],
            am = null === (xm = Qm.bedwars) || void 0 === xm ? void 0 : xm.pin,
            Xm = void 0 !== am && Om.includes(am);
          return (0, Ox.jsx)(rv, {
            itemKey: mm,
            item: Qm,
            className: eQ()({
              BedwarsEditTilePinned: Xm,
              BedwarsEditTileOff: void 0 === am || !Xm && Om.length >= Fm
            }),
            "aria-disabled": void 0 === am || void 0,
            "aria-pressed": Xm,
            corner: null,
            bar: (0, Ox.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Ox.jsx)(Rm.d, {
                name: Xm ? "check" : "plus"
              }), em(Xm ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: mm => {
              const xm = void 0 === am ? null : function(mm, xm, Qm) {
                return mm.includes(xm) ? mm.filter((mm => mm !== xm)) : mm.length < Qm ? [...mm, xm] : null
              }(Om, am, Fm);
              xm ? nm(xm) : Tv(mm.currentTarget)
            }
          }, mm)
        }))
      });
      const tm = function(mm) {
          const xm = new Map;
          for (const {
              categoryKey: am,
              tab: Xm
            }
            of(0, Vv.h)(mm)) {
            if (null === Xm || "quickBuy" === Xm) continue;
            const Om = mm[am].items;
            for (const mm in Om) {
              var Qm;
              const Xm = null === (Qm = Om[mm].bedwars) || void 0 === Qm ? void 0 : Qm.pin;
              void 0 === Xm || xm.has(Xm) || xm.set(Xm, {
                categoryKey: am,
                itemKey: mm
              })
            }
          }
          return xm
        }(xm),
        Jm = Om.flatMap((mm => {
          const Qm = tm.get(mm);
          return Qm ? [{
            pin: mm,
            ...Qm,
            item: xm[Qm.categoryKey].items[Qm.itemKey]
          }] : []
        })),
        Am = function(mm) {
          return (0, Vv.J)(mm).filter((xm => {
            var Qm;
            return void 0 === (null === (Qm = mm[xm].bedwars) || void 0 === Qm ? void 0 : Qm.pin)
          }))
        }(Pm),
        Zm = Math.max(0, Fm - Jm.length),
        km = um.dragging && tm.get(um.dragging.pin),
        om = mm => {
          null !== Dm && nm(Dv(Om, Dm, Math.min(mm, Om.length - 1))), Vm(null)
        };
      return (0, Ox.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Jm.map(((mm, xm) => {
          var Qm, am;
          let {
            pin: Xm,
            itemKey: cm,
            item: Fm
          } = mm;
          const bm = gm ? null : null !== (Qm = ym[xm]) && void 0 !== Qm ? Qm : null;
          return (0, Ox.jsx)(rv, {
            itemKey: cm,
            item: Fm,
            className: eQ()("BedwarsEditTileMovable", `BedwarsTile-${Ym(Fm)}`, {
              BedwarsEditTileSelected: Dm === Xm,
              BedwarsEditTileDragging: (null === (am = um.dragging) || void 0 === am ? void 0 : am.pin) === Xm
            }),
            "data-qb-slot": xm,
            "data-pad-key": `quickBuy-${Xm}`,
            "aria-pressed": Dm === Xm,
            corner: (0, Ox.jsxs)(Ox.Fragment, {
              children: [bm && (0, Ox.jsx)(LX.d, {
                keyCode: bm,
                padHidesKey: !0
              }), gm && (0, Ox.jsx)(Rm.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Ox.jsx)(bQ.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": em("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: mm => {
                mm.stopPropagation()
              },
              onClick: mm => {
                mm.stopPropagation(), Vm(null), nm(Om.filter((mm => mm !== Xm)))
              },
              children: (0, Ox.jsx)(Rm.d, {
                name: "xmark"
              })
            }),
            bar: (0, Ox.jsx)(Zv, {
              item: Fm,
              state: Ym(Fm),
              currency: Km(Fm)
            }),
            onPointerDown: mm => {
              um.onPointerDown(Xm, mm)
            },
            onClick: () => {
              um.endsDrag() || (null === Dm || Dm === Xm ? Vm(Dm === Xm ? null : Xm) : om(xm))
            }
          }, Xm)
        })), Am.map(((mm, xm) => {
          var Qm;
          const am = Pm[mm],
            Xm = gm ? null : null !== (Qm = ym[Jm.length + xm]) && void 0 !== Qm ? Qm : null;
          return (0, Ox.jsx)(rv, {
            itemKey: mm,
            item: am,
            className: eQ()("BedwarsEditTileLocked", `BedwarsTile-${Ym(am)}`),
            "data-qb-slot": Jm.length + xm,
            title: em("bedwarsShop:luckyLocked"),
            corner: (0, Ox.jsxs)(Ox.Fragment, {
              children: [Xm && (0, Ox.jsx)(LX.d, {
                keyCode: Xm,
                padHidesKey: !0
              }), am.badge && (0, Ox.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Ox.jsx)(Fg.b, {
                  text: am.badge.text
                })
              })]
            }),
            extra: (0, Ox.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Ox.jsx)(Rm.d, {
                name: "lock"
              })
            }),
            bar: (0, Ox.jsx)(Zv, {
              item: am,
              state: Ym(am),
              currency: Km(am)
            }),
            onClick: mm => {
              null === Dm ? Tv(mm.currentTarget) : om(Om.length - 1)
            }
          }, mm)
        })), Array.from({
          length: Zm
        }, ((mm, xm) => (0, Ox.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Jm.length + Am.length + xm,
          children: (0, Ox.jsx)(Rm.d, {
            name: "plus"
          })
        }, xm))), um.dragging && km && (0, Ox.jsx)("span", {
          ref: um.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: um.dragging.x,
            top: um.dragging.y
          },
          children: (0, Ox.jsx)(cg, {
            item: xm[km.categoryKey].items[km.itemKey]
          })
        })]
      })
    }
    var sv = Qm(2733);
    const Gv = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      fv = new Map([
        [sv.k, "shield-halved"],
        [sv.l, "gavel"],
        [sv.n, "hammer"]
      ]);

    function hv(mm) {
      let {
        tabs: xm,
        labels: Qm,
        named: am,
        selectedCategoryKey: Xm,
        selectCategory: Om,
        traderDot: nm,
        disabled: gm,
        editKey: Ym,
        manageLobby: Km
      } = mm;
      const {
        t: ym
      } = (0, cm.A)();
      return (0, Ox.jsxs)("nav", {
        className: eQ()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: am
        }),
        "data-pad-tabs": "2",
        children: [xm.map(((mm, xm) => {
          var Ym;
          const {
            categoryKey: cm,
            tab: Km
          } = mm, ym = cm === Xm, em = Qm[xm], Fm = gm(mm);
          return (0, Ox.jsxs)(bQ.e, {
            level: 3,
            surface: "raised",
            interactive: !Fm,
            as: "button",
            type: "button",
            className: eQ()("BedwarsShopTab", {
              BedwarsShopTabSelected: ym
            }),
            "aria-label": am ? void 0 : em,
            title: am ? void 0 : em,
            "aria-pressed": ym,
            disabled: Fm,
            "data-pad-tab": !0,
            "data-pad-selected": ym ? "true" : void 0,
            "data-pad-default-focus": ym && (0, ug.c)(cm) || void 0,
            onClick: () => {
              Om(cm)
            },
            children: [(0, Ox.jsx)(Rm.d, {
              name: null === Km ? null !== (Ym = fv.get(cm)) && void 0 !== Ym ? Ym : "list" : Gv[Km]
            }), am && (0, Ox.jsx)("span", {
              className: "BedwarsShopTabName",
              children: em
            }), (0, Vv.z)(Km) && !ym && nm && (0, Ox.jsx)(yg.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, cm)
        })), Ym && (0, Ox.jsx)(bQ.e, {
          level: 3,
          surface: "raised",
          interactive: !Ym.disabled,
          as: "button",
          type: "button",
          className: eQ()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": Ym.editing
          }),
          "aria-label": ym(Ym.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: ym(Ym.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Ym.editing,
          disabled: Ym.disabled,
          onClick: Ym.toggle,
          children: (0, Ox.jsx)(Rm.d, {
            name: Ym.editing ? "check" : "pen"
          })
        }), Km && (0, Ox.jsx)(bQ.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": ym("lobbyManageEntry:manageLobby"),
          title: ym("lobbyManageEntry:manageLobby"),
          onClick: Km,
          "data-pad-destructive": !0,
          children: (0, Ox.jsx)(Rm.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function Uv(mm) {
      var xm;
      const Qm = function(mm) {
          var xm;
          const Qm = (0, Vv.h)(mm).find((mm => {
              let {
                tab: xm
              } = mm;
              return "quickBuy" === xm
            })),
            am = Qm && (null === (xm = mm[Qm.categoryKey].bedwars) || void 0 === xm ? void 0 : xm.quickBuy);
          return Qm && am ? {
            categoryKey: Qm.categoryKey,
            ...am
          } : null
        }(mm),
        [Xm, Om] = (0, am.useState)(null),
        nm = (0, am.useRef)(Xm);
      nm.current = Xm;
      const gm = null === Qm || void 0 === Qm ? void 0 : Qm.pins,
        Ym = (0, am.useRef)(gm);
      Ym.current = gm;
      const [cm, ym] = (0, am.useState)(null), em = () => {
        var mm;
        const xm = nm.current;
        if (!xm) return null;
        const Qm = null !== (mm = Ym.current) && void 0 !== mm ? mm : xm.from;
        return uv(xm.pins, xm.from) || uv(xm.pins, Qm) ? null : (Km.gameBridge.send("saveBedwarsQuickBuy", {
          pins: xm.pins
        }), Qm)
      }, Fm = () => {
        const mm = em();
        mm && ym(mm), Om(null)
      }, bm = null !== Qm;
      (0, am.useEffect)((() => {
        !bm && nm.current && Fm()
      }), [bm]), (0, am.useEffect)((() => () => {
        em()
      }), []);
      const Vm = null !== cm && void 0 !== gm && uv(gm, cm);
      return cm && !Vm && ym(null), {
        editable: Qm,
        saving: Vm,
        draft: null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.pins) && void 0 !== xm ? xm : null,
        setDraft: mm => {
          Om((xm => xm && {
            from: xm.from,
            pins: mm
          }))
        },
        start: () => {
          Qm && Om({
            from: Qm.pins,
            pins: [...Qm.pins]
          })
        },
        finish: Fm
      }
    }

    function Nv(mm) {
      let {
        scrollerRef: xm
      } = mm;
      const Qm = (0, am.useRef)(null),
        Xm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        const mm = xm.current,
          am = Qm.current,
          Om = Xm.current;
        if (!mm || !am || !Om) return;
        const nm = () => {
          const xm = mm.clientHeight / Math.max(1, mm.scrollHeight);
          am.classList.toggle("BedwarsShopScrollbarIdle", mm.scrollHeight - mm.clientHeight <= 1);
          const Qm = Math.max(28, Math.round(am.clientHeight * Math.min(1, xm))),
            Xm = Math.max(1, mm.scrollHeight - mm.clientHeight);
          Om.style.height = `${Qm}px`, Om.style.transform = `translateY(${Math.round((am.clientHeight-Qm)*mm.scrollTop/Xm)}px)`
        };
        nm(), mm.addEventListener("scroll", nm, {
          passive: !0
        });
        const gm = new ResizeObserver(nm);
        return gm.observe(mm), mm.firstElementChild && gm.observe(mm.firstElementChild), () => {
          mm.removeEventListener("scroll", nm), gm.disconnect()
        }
      }), [xm]);
      return (0, Ox.jsx)("div", {
        ref: Qm,
        className: "BedwarsShopScrollbar",
        onPointerDown: mm => {
          const Qm = xm.current,
            am = Xm.current;
          if (!Qm || !am || mm.target !== mm.currentTarget) return;
          const Om = mm.clientY < am.getBoundingClientRect().top;
          Qm.scrollBy({
            top: (Om ? -1 : 1) * Qm.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Ox.jsx)(bQ.e, {
          level: 2,
          surface: "control",
          ref: Xm,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: mm => {
            const am = xm.current,
              Om = Qm.current,
              nm = Xm.current;
            if (!am || !Om || !nm) return;
            mm.preventDefault(), mm.stopPropagation(), nm.setPointerCapture(mm.pointerId);
            const gm = mm.clientY,
              Ym = am.scrollTop,
              cm = (am.scrollHeight - am.clientHeight) / Math.max(1, Om.clientHeight - nm.offsetHeight),
              Km = mm => {
                am.scrollTop = Ym + (mm.clientY - gm) * cm
              },
              ym = () => {
                nm.removeEventListener("pointermove", Km), nm.removeEventListener("pointerup", ym), nm.removeEventListener("pointercancel", ym)
              };
            nm.addEventListener("pointermove", Km), nm.addEventListener("pointerup", ym), nm.addEventListener("pointercancel", ym)
          }
        })
      })
    }
    var wv = Qm(10667),
      Iv = Qm(5530),
      Ev = Qm(39799);

    function Bv(mm) {
      let {
        currencyAmounts: xm,
        fx: Qm,
        onFxEnd: am
      } = mm;
      return (0, Ox.jsx)("div", {
        className: "BedwarsShopWallet",
        children: xm && pv(Object.keys(xm)).map((mm => {
          const Xm = xm[mm];
          return Xm.hidden ? null : (0, Ox.jsx)(lv, {
            currency: mm,
            info: Xm,
            fx: Qm.filter((xm => xm.currency === mm)),
            onFxEnd: am
          }, mm)
        }))
      })
    }

    function pv(mm) {
      const xm = mm => {
        const xm = Ev.b.indexOf(mm);
        return -1 === xm ? Ev.b.length : xm
      };
      return [...mm].sort(((mm, Qm) => xm(mm) - xm(Qm)))
    }

    function lv(mm) {
      var xm;
      let {
        currency: Qm,
        info: Xm,
        fx: Om,
        onFxEnd: nm
      } = mm;
      const gm = (0, am.useRef)(null),
        Ym = (0, am.useRef)(null);
      (0, Iv.i)(Qm, Ym);
      const cm = (0, Iv.l)(Qm, Xm.amount),
        Km = null === (xm = Om.findLast((mm => null === mm.amount))) || void 0 === xm ? void 0 : xm.id;
      return (0, am.useEffect)((() => {
        var mm;
        void 0 !== Km && (null === (mm = gm.current) || void 0 === mm || mm.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [Km]), (0, Ox.jsxs)(bQ.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: gm,
        className: eQ()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === cm
        }),
        title: Qm,
        children: [(0, Ox.jsx)(xv, {
          currency: Xm,
          className: "BedwarsShopChipIcon",
          iconRef: Ym
        }), (0, Ox.jsx)("b", {
          children: (0, wv.d)(cm, 4)
        }), Om.map((mm => (0, Ox.jsx)("i", {
          className: null === mm.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            nm(mm.id)
          },
          children: null !== mm.amount && `-${mm.amount}`
        }, mm.id)))]
      })
    }
    const Mv = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const iv = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Wv = !1;

    function jv() {
      return !Wv
    }
    const qv = ["upgrades", "luckyUpgrades"],
      zv = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Lv(mm) {
      var xm, Qm, Xm;
      const {
        shopInfo: Om,
        selectedCategoryKey: nm,
        selectCategory: gm,
        canAfford: Ym,
        currencyAmounts: Km,
        awaitingPurchase: ym,
        message: em,
        renderCategoryRows: bm,
        manageLobby: Vm
      } = mm, {
        t: Dm
      } = (0, cm.A)(), {
        isTouchScreen: um
      } = (0, Fm.s)(["isTouchScreen"]), Pm = !0 === (null === (xm = (0, Pv.f)()) || void 0 === xm ? void 0 : xm.goldDot), tm = (0, am.useContext)(Fv), Jm = (0, qa.k)(Vv.d), Am = (0, Vv.b)(Om, Jm), Zm = (0, Vv.C)(Om, Am), km = (0, Vv.Q)(Om, Am, Jm), om = (0, am.useRef)(null), Sm = (0, am.useRef)(null), Tm = (0, am.useRef)(null), rm = (0, am.useRef)(0), [dm, sm] = (0, am.useState)(null), [Gm, fm] = (0, am.useState)([]), [hm, Um] = (0, am.useState)([]), Nm = Uv(Om), wm = Nm.draft, Im = (0, Vv.h)(Om), Em = (0, am.useRef)(null), Bm = Im.map((mm => {
        var xm;
        let {
          categoryKey: Qm,
          tab: am
        } = mm;
        return Dm(null === am ? null !== (xm = Om[Qm].customTitle) && void 0 !== xm ? xm : Qm : `bedwarsShop:${am}`)
      })), pm = [...Bm, Vm && "manageLobby", Nm.editable && "editQuickBuy", wm && "editing"].join(), lm = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)(""), [Om, nm] = (0, am.useState)("measureIcons"), gm = (0, am.useRef)(0), [Ym, cm] = (0, am.useState)(""), Km = `${Qm}|${xm}`, ym = (0, am.useRef)(null);
        return (0, am.useLayoutEffect)((() => {
          const xm = mm.current;
          if (!xm) return;
          const Qm = new ResizeObserver((() => {
            var mm, Qm;
            const am = xm.querySelector(Mv);
            Xm(`${xm.offsetWidth}:${null!==(mm=null===am||void 0===am?void 0:am.offsetWidth)&&void 0!==mm?mm:0}x${null!==(Qm=null===am||void 0===am?void 0:am.offsetHeight)&&void 0!==Qm?Qm:0}`)
          }));
          return Qm.observe(xm), ym.current = Qm, () => {
            Qm.disconnect(), ym.current = null
          }
        }), [mm]), (0, am.useLayoutEffect)((() => {
          var xm;
          const Qm = ym.current,
            am = null === (xm = mm.current) || void 0 === xm ? void 0 : xm.querySelector(Mv);
          if (Qm && am) return Qm.observe(am), () => {
            Qm.unobserve(am)
          }
        }), [mm, xm]), (0, am.useLayoutEffect)((() => {
          nm("measureIcons")
        }), [Qm, xm]), (0, am.useLayoutEffect)((() => {
          const xm = mm.current;
          if (xm && 0 !== xm.offsetWidth)
            if ("measureIcons" === Om) gm.current = xm.offsetHeight, nm("measureNames");
            else if ("measureNames" === Om) {
            cm(Km);
            const mm = xm.querySelector(".BedwarsShopTabs"),
              Qm = xm.getBoundingClientRect().right - parseFloat(getComputedStyle(xm).paddingRight),
              am = xm.scrollWidth > xm.clientWidth + 1 || null !== mm && mm.getBoundingClientRect().right > Qm + 1;
            nm(xm.offsetHeight > gm.current || am ? "icons" : "names")
          }
        }), [Om, Qm, mm, Km]), {
          named: "names" === Om || "measureNames" === Om,
          settled: ("names" === Om || "icons" === Om) && Ym === Km
        }
      }(Em, pm), Mm = function(mm, xm, Qm, Xm, Om) {
        const [nm, gm] = (0, am.useState)(""), [Ym, cm] = (0, am.useState)(!1);
        return (0, am.useLayoutEffect)((() => {
          const xm = mm.current;
          if (!xm) return;
          const Qm = new ResizeObserver((() => {
            gm(`${xm.offsetWidth}x${xm.offsetHeight}`)
          }));
          return Qm.observe(xm), () => {
            Qm.disconnect()
          }
        }), [mm]), (0, am.useLayoutEffect)((() => {
          cm(!1)
        }), [nm, Xm]), (0, am.useLayoutEffect)((() => {
          const mm = xm.current,
            am = Qm.current;
          !Ym && Om && mm && am && mm.offsetHeight > 0 && am.offsetHeight > mm.offsetHeight + 1 && cm(!0)
        }), [xm, Qm, Ym, Om, nm, Xm]), Ym
      }(om, Sm, Tm, `${km}|${pm}`, lm.settled), im = null === (Qm = Im.find((mm => mm.categoryKey === nm))) || void 0 === Qm ? void 0 : Qm.tab, Wm = (0, Vv.v)(null !== im && void 0 !== im ? im : null), jm = Om[nm].items, qm = (0, Vv.k)(jm), zm = (0, Vv.J)(jm), Lm = (0, Vv.P)(Om, nm, Jm), Cm = mm => Ym(mm, (0, Xg.e)(mm, null)), Rm = mm => mm.currency ? null === Km || void 0 === Km ? void 0 : Km[mm.currency] : void 0, Hm = (0, am.useRef)({
        props: mm,
        items: jm,
        selectedTab: im
      });
      Hm.current = {
        props: mm,
        items: jm,
        selectedTab: im
      }, (0, am.useEffect)((() => {
        var mm;
        null === (mm = Sm.current) || void 0 === mm || mm.scrollTo({
          top: 0
        }), sm(null)
      }), [nm]), (0, bv.c)((mm => !um && zv.includes(mm.code) && !mm.ctrlKey && !mm.altKey && !mm.metaKey && !(0, yv.isTypingInInput)()), (mm => {
        if (mm.stopPropagation(), !mm.repeat) {
          var xm;
          const Qm = null === (xm = Sm.current) || void 0 === xm ? void 0 : xm.querySelector(`.BedwarsTile[data-key-code="${mm.code}"]`);
          (0, ev.g)((() => {
            null === Qm || void 0 === Qm || Qm.click()
          }))
        }
      }));
      const mx = mm => {
          fm((xm => [...xm, mm]))
        },
        xx = {
          attempt: (mm, xm, Qm) => {
            const {
              props: am,
              items: Xm,
              selectedTab: Om
            } = Hm.current, nm = Xm[mm];
            if (!nm) return !1;
            if (Qm && am.awaitingPurchase) return !0;
            const gm = (0, Xg.e)(nm, null),
              Ym = (0, Vv.M)(nm, am.canAfford(nm, gm));
            if ("buy" !== Ym) return xm.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === Ym && nm.currency && mx({
              id: rm.current++,
              currency: nm.currency,
              amount: null
            }), !1;
            am.buy(mm, nm), xm.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), nm.currency && gm > 0 && mx({
              id: rm.current++,
              currency: nm.currency,
              amount: gm
            });
            const cm = xm.querySelector(".BedwarsTileArtBox");
            if (cm && Om && !qv.includes(Om)) {
              const mm = cm.getBoundingClientRect(),
                xm = {
                  id: rm.current++,
                  item: nm,
                  left: mm.left,
                  top: mm.top,
                  size: mm.width,
                  drop: window.innerHeight - mm.top
                };
              Um((mm => [...mm, xm]))
            }
            return !0
          },
          showTip: (mm, xm) => {
            if (null === mm || null === xm) return void sm(null);
            const Qm = xm.getBoundingClientRect();
            sm({
              itemKey: mm,
              left: Qm.left + Qm.width / 2,
              top: Qm.top,
              bottom: Qm.bottom
            })
          }
        },
        Qx = (mm, xm, Qm) => {
          var am;
          const Xm = jm[xm];
          return (0, Ox.jsx)(Sv, {
            itemKey: xm,
            keyCode: null !== (am = zv[Qm]) && void 0 !== am ? am : null,
            touch: um,
            item: Xm,
            state: (0, Vv.M)(Xm, Cm(Xm)),
            currency: Rm(Xm),
            waiting: ym,
            actions: xx
          }, mm)
        },
        ax = Nm.editable,
        Xx = ax && {
          editing: null !== wm,
          disabled: Nm.saving,
          toggle: () => {
            null === wm ? Nm.start() : Nm.finish(), gm(ax.categoryKey)
          }
        },
        nx = dm ? jm[dm.itemKey] : void 0;
      ! function(mm, xm) {
        const Qm = (0, am.useRef)(mm);
        Qm.current = mm, (0, am.useEffect)((() => {
          const mm = () => {
            Wv = Qm.current, xm(null)
          };
          return window.addEventListener("pointerdown", mm, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", mm, {
              capture: !0
            }), Wv = !1
          }
        }), [xm])
      }(void 0 !== nx, sm);
      const gx = {
        "--bwRows": Zm,
        "--bwCols": Am.columns,
        "--bwTileMinW": `${Am.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, Ox.jsxs)("div", {
        ref: om,
        className: eQ()("BedwarsShopHost", {
          BedwarsShopTouch: um,
          BedwarsShopScrolls: Mm,
          BedwarsShopFullTiles: Am.fullTiles
        }),
        style: gx,
        children: [(0, Ox.jsxs)(bQ.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: eQ()("BedwarsShop", {
            BedwarsShopEditing: wm
          }),
          children: [(0, Ox.jsxs)("header", {
            ref: Em,
            className: "BedwarsShopHead",
            children: [(0, Ox.jsx)(hv, {
              tabs: Im,
              labels: Bm,
              named: lm.named,
              selectedCategoryKey: nm,
              selectCategory: gm,
              traderDot: Pm,
              disabled: mm => {
                let {
                  categoryKey: xm,
                  tab: Qm
                } = mm;
                return null !== wm && ! function(mm, xm) {
                  return "quickBuy" === mm || Object.values(xm).some((mm => {
                    var xm;
                    return void 0 !== (null === (xm = mm.bedwars) || void 0 === xm ? void 0 : xm.pin)
                  }))
                }(Qm, Om[xm].items)
              },
              editKey: Xx,
              manageLobby: Vm
            }), wm && ax && Xx && (0, Ox.jsx)(tv, {
              count: wm.length,
              max: ax.maxPins,
              canReset: !uv(wm, ax.defaults),
              onReset: () => {
                Nm.setDraft([...ax.defaults])
              },
              onDone: Xx.toggle
            }), !wm && (0, Ox.jsx)(Bv, {
              currencyAmounts: Km,
              fx: Gm,
              onFxEnd: mm => {
                fm((xm => xm.filter((xm => xm.id !== mm))))
              }
            }), (0, Ox.jsx)("div", {
              ref: tm,
              className: "BedwarsShopClose"
            })]
          }), (0, Ox.jsxs)(bQ.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": km
            },
            children: [(0, Ox.jsx)("div", {
              ref: Tm,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, Ox.jsx)("div", {
              ref: Sm,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                sm(null)
              },
              children: (0, Ox.jsxs)("div", {
                className: eQ()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Vv.p)(jm)
                }),
                children: [Wm && (0, Ox.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: bm()
                }), qm.length > 0 && (0, Ox.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": qm.length
                  },
                  children: qm.map(((mm, xm) => {
                    let {
                      stat: Qm,
                      itemKey: am
                    } = mm;
                    return Qx(Qm, am, xm)
                  }))
                }), wm && ax && !Wm && (0, Ox.jsx)(dv, {
                  shopInfo: Om,
                  categoryKey: nm,
                  editable: ax,
                  draft: wm,
                  setDraft: Nm.setDraft,
                  touch: um,
                  tileStateOf: mm => (0, Vv.M)(mm, Cm(mm)),
                  currencyOf: Rm,
                  keyCodes: zv
                }, nm), !wm && !Wm && (0, Ox.jsx)("div", {
                  className: eQ()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Lm
                  }),
                  style: null === Lm ? void 0 : {
                    "--bwGridRows": Lm
                  },
                  children: zm.map(((mm, xm) => Qx(mm, mm, qm.length + xm)))
                })]
              })
            }), (0, Ox.jsx)(Nv, {
              scrollerRef: Sm
            })]
          }), em]
        }), dm && nx && (0, Ox.jsxs)(bQ.e, {
          level: 3,
          surface: "page",
          className: eQ()("BedwarsShopTip", {
            BedwarsShopTipBelow: dm.top < 120
          }),
          style: {
            "--bwTipX": `${dm.left}px`,
            top: dm.top < 120 ? dm.bottom : dm.top
          },
          children: [(0, Ox.jsx)("b", {
            children: (0, Ox.jsx)(Fg.b, {
              text: null !== (Xm = nx.customTitle) && void 0 !== Xm ? Xm : dm.itemKey
            })
          }), (0, Ox.jsx)(Fg.b, {
            text: nx.description
          })]
        }), hm.map((mm => (0, Ox.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: mm.left,
            top: mm.top,
            width: mm.size,
            height: mm.size,
            "--bwDrop": `${mm.drop}px`
          },
          onAnimationEnd: () => {
            Um((xm => xm.filter((xm => xm.id !== mm.id))))
          },
          children: mm.item.image && (0, Ox.jsx)(cg, {
            item: mm.item
          })
        }, mm.id)))]
      })
    }

    function Cv(mm) {
      let {
        currency: xm,
        info: Qm,
        smaller: Xm,
        show: Om
      } = mm;
      const nm = (0, am.useRef)(null);
      (0, Iv.i)(xm, nm, Om);
      const gm = (0, Iv.l)(xm, Qm.amount);
      return (0, Ox.jsxs)("div", {
        className: eQ()("ShopCurrencyDiv", {
          SmallText: Xm
        }),
        children: [(0, Ox.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Ox.jsx)("div", {
            ref: nm,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Qm.iconColour
            },
            children: (0, Ox.jsx)(mv, {
              iconName: Qm.icon
            })
          }), "\xa0", (0, wv.d)(gm, 6)]
        }), void 0 !== Qm.subtext && Qm.subtext.length > 0 && (0, Ox.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Ox.jsx)(Fg.b, {
            text: Qm.subtext
          })
        })]
      })
    }
    class Rv {
      constructor(mm) {
        this.info = mm
      }
      static fromShopInfo(mm) {
        const xm = {};
        for (const Qm in mm) {
          const am = !0 === mm[Qm].redDot && !0 !== mm[Qm].forceRemoveRedDot;
          xm[Qm] = {
            redDot: am,
            items: {}
          };
          for (const Xm in mm[Qm].items) {
            const am = mm[Qm].items[Xm],
              Om = !0 === am.redDot && !0 !== am.forceRemoveRedDot;
            xm[Qm].items[Xm] = {
              redDot: Om
            }
          }
        }
        return new Rv(xm)
      }
      anyCategoryHasRedDots() {
        for (const mm in this.info)
          if (this.categoryHasRedDot(mm)) return !0;
        return !1
      }
      doesCategoryExist(mm) {
        return !(0, Pm.F)(this.info[mm])
      }
      categoryHasRedDot(mm) {
        return !0 === this.info[mm].redDot
      }
      updateCategoryRedDot(mm, xm) {
        this.info[mm].redDot = xm
      }
      doesItemExist(mm, xm) {
        return this.doesCategoryExist(mm) && !(0, Pm.F)(this.info[mm].items[xm])
      }
      itemHasRedDot(mm, xm) {
        return !0 === this.info[mm].items[xm].redDot
      }
      updateItemRedDot(mm, xm, Qm) {
        this.info[mm].items[xm].redDot = Qm
      }
      shallowCopy() {
        return new Rv(this.info)
      }
    }

    function Hv(mm, xm) {
      return `${mm}\x1f${xm}`
    }

    function mc(mm, xm, Qm) {
      const am = Rv.fromShopInfo(mm);
      for (const gm in mm) {
        var Xm;
        if (Qm.doesCategoryExist(gm)) {
          (null === (Xm = xm[gm]) || void 0 === Xm ? void 0 : Xm.redDot) === mm[gm].redDot && am.updateCategoryRedDot(gm, Qm.categoryHasRedDot(gm));
          for (const Xm in mm[gm].items) {
            var Om, nm;
            Qm.doesItemExist(gm, Xm) && ((null === (Om = xm[gm]) || void 0 === Om || null === (nm = Om.items[Xm]) || void 0 === nm ? void 0 : nm.redDot) === mm[gm].items[Xm].redDot && am.updateItemRedDot(gm, Xm, Qm.itemHasRedDot(gm, Xm)))
          }
        }
      }
      return am
    }

    function xc(mm, xm, Qm, am, Xm) {
      if (null !== xm && !am) return xm;
      if (null === Qm || !mm[Qm] || Xm && !am) {
        const xm = (0, Vv.n)(mm);
        return xm.length > 0 ? xm[0] : null
      }
      return Qm
    }

    function Qc(mm, xm, Qm) {
      if ((0, Pm.F)(mm) || 0 === Object.keys(mm).length) return {
        shopInfo: {},
        redDotInfo: Rv.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: am,
        autoSelectCategory: Xm
      } = function(mm) {
        const xm = tm.siteUsedData[tm.siteUsed].adConfig.showRewardedAds,
          Qm = {};
        let am = null;
        for (const Xm in mm) {
          const Om = mm[Xm],
            nm = {};
          let gm = !1;
          for (const mm in Om.items) {
            const Qm = Om.items[mm];
            (0, Xg.n)(Qm, xm) && (nm[mm] = Qm, gm = !0)
          }
          gm && (Qm[Xm] = {
            ...Om,
            items: nm
          }, !0 === Om.autoSelectCategory && (am = Xm))
        }
        return {
          shopInfo: Qm,
          autoSelectCategory: am
        }
      }(mm);
      return {
        shopInfo: am,
        redDotInfo: mc(am, xm.shopInfo, xm.redDotInfo),
        selectedCategoryKey: xc(am, Xm, xm.selectedCategoryKey, Qm, (0, Vv.s)(am) && !(0, Vv.s)(xm.shopInfo))
      }
    }

    function ac(mm, xm, Qm, am, Xm) {
      const Om = {},
        nm = (mm, xm, nm, gm) => {
          var Ym, cm;
          const Km = Hv(mm, xm),
            ym = null !== (Ym = Qm[Km]) && void 0 !== Ym ? Ym : Qm[xm];
          if (null !== (cm = gm.userInput) && void 0 !== cm && cm.type) switch (gm.userInput.type) {
            case "dropdown": {
              var em;
              const mm = !ym || !gm.userInput.dropdownOptions.some((mm => (0, Xg.h)(mm) === ym)),
                xm = gm.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === nm || void 0 === nm || null === (em = nm.userInput) || void 0 === em ? void 0 : em.type) || JSON.stringify(nm.userInput.dropdownOptions) !== JSON.stringify(gm.userInput.dropdownOptions)),
                Qm = gm.userInput,
                am = !(0, Pm.F)(Qm.initialValue) && Qm.dropdownOptions.some((mm => (0, Xg.h)(mm) === Qm.initialValue));
              var Fm;
              if (mm || xm)
                if (am) Om[Km] = null !== (Fm = gm.userInput.initialValue) && void 0 !== Fm ? Fm : null;
                else gm.userInput.dropdownOptions.length > 0 ? Om[Km] = (0, Xg.h)(gm.userInput.dropdownOptions[0]) : Om[Km] = null;
              else Om[Km] = ym;
              return
            }
            case "text":
            case "number":
              var bm, Vm, Dm;
              if ((null === nm || void 0 === nm ? void 0 : nm.userInput) !== gm.userInput) Om[Km] = null !== (bm = null !== (Vm = gm.userInput.initialValue) && void 0 !== Vm ? Vm : ym) && void 0 !== bm ? bm : "";
              else Om[Km] = null !== (Dm = null !== ym && void 0 !== ym ? ym : gm.userInput.initialValue) && void 0 !== Dm ? Dm : "";
              return;
            case "color":
              var um, tm, Jm;
              if ((null === nm || void 0 === nm ? void 0 : nm.userInput) !== gm.userInput) Om[Km] = null !== (um = null !== (tm = gm.userInput.initialValue) && void 0 !== tm ? tm : ym) && void 0 !== um ? um : "#000000";
              else Om[Km] = null !== (Jm = null !== ym && void 0 !== ym ? ym : gm.userInput.initialValue) && void 0 !== Jm ? Jm : "#000000";
              return;
            case "player": {
              const mm = (0, Xg.k)(am, Xm, gm.userInput);
              return void(ym && mm.includes(ym) ? Om[Km] = ym : Om[Km] = mm.length > 0 ? mm[0] : null)
            }
          }
        };
      for (const Ym in mm)
        for (const Qm in mm[Ym].items) {
          var gm;
          const am = mm[Ym].items[Qm];
          nm(Ym, Qm, null === (gm = xm[Ym]) || void 0 === gm ? void 0 : gm.items[Qm], am)
        }
      return Om
    }
    var Xc = Qm(922);
    const Oc = (0, am.memo)((function(mm) {
      let {
        show: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), Xm = (0, Ka.h)("players", vc), Om = (0, Ka.h)("players", cc), nm = (0, Pg.c)(), [Ym, ym] = (0, am.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Rv.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), em = (0, am.useRef)(""), Fm = (0, am.useRef)(null), Vm = (0, am.useRef)(0), Pm = (0, am.useRef)(void 0), tm = (0, am.useRef)(null), Jm = (0, am.useRef)(Ym), Am = (0, am.useRef)(null), Zm = (0, am.useRef)(!1), km = Ym.redDotInfo.anyCategoryHasRedDots(), [om, Sm] = (0, am.useState)(null), Tm = (0, am.useRef)(!1);
      let rm = !1,
        dm = 0,
        sm = 0;
      if (Ym.currencyAmounts) {
        for (const mm in Ym.currencyAmounts) {
          var Gm;
          const xm = Ym.currencyAmounts[mm];
          xm.hidden || (dm++, (null === (Gm = xm.subtext) || void 0 === Gm ? void 0 : Gm.length) > 0 && sm++)
        }
        rm = dm + sm > 4
      }(0, am.useEffect)((() => {
        ia.k.LK("showShopIconRedDot", km, !0)
      }), [km]), (0, am.useEffect)((() => {
        Km.gameBridge.send("setShopOpen", xm), xm || (clearTimeout(Pm.current), ym((mm => mm.awaitingPurchase ? {
          ...mm,
          awaitingPurchase: !1
        } : mm)))
      }), [xm]), (0, am.useEffect)((() => () => {
        Km.gameBridge.send("setShopOpen", !1), clearTimeout(Pm.current)
      }), []), (0, am.useEffect)((() => {
        var mm;
        Jm.current = Ym, (0, Pv.c)((null !== (mm = Am.current) && void 0 !== mm ? mm : Ym).shopInfo, Ym.currencyAmounts)
      }), [Ym]), (0, am.useEffect)((() => {
        if (null === om) return;
        return (0, Dg.d)("pointerdown", (mm => {
          const xm = mm.target;
          null !== xm && void 0 !== xm && xm.closest(".ShopItem") || Sm(null)
        }))
      }), [om]);
      const fm = mm => {
          ym((xm => ({
            ...xm,
            ...mm
          })))
        },
        hm = mm => {
          var xm;
          clearTimeout(null === (xm = Ym.onBoughtInfo) || void 0 === xm ? void 0 : xm.timeout);
          const Qm = setTimeout((() => {
            fm({
              onBoughtInfo: null
            })
          }), Jg.e);
          em.current = mm, fm({
            onBoughtInfo: {
              text: mm,
              timeout: Qm,
              categoryKey: Fm.current
            }
          })
        },
        Um = mm => {
          const xm = Qc(mm, Ym, !0);
          return (0 === Object.keys(xm.shopInfo).length || Zm.current && !(0, Vv.s)(xm.shopInfo)) && bm.d.closePage(um.r.SHOP), {
            ...xm,
            userInputsPerItem: ac(xm.shopInfo, Ym.shopInfo, Ym.userInputsPerItem, Xm, Om)
          }
        },
        Nm = () => {
          var mm;
          return null !== (mm = Am.current) && void 0 !== mm ? mm : Ym
        },
        wm = mm => {
          const xm = Nm(),
            Qm = Qc(mm, xm, !1);
          Am.current = Qm, Em(), (0, Pv.c)(Qm.shopInfo, Jm.current.currencyAmounts);
          const am = Qm.redDotInfo.anyCategoryHasRedDots();
          am !== xm.redDotInfo.anyCategoryHasRedDots() && ia.k.LK("showShopIconRedDot", am, !0)
        },
        Im = () => {
          const mm = Am.current;
          null !== mm && (Am.current = null, ym((xm => {
            const Qm = ac(mm.shopInfo, xm.shopInfo, xm.userInputsPerItem, Xm, Om);
            return {
              ...xm,
              ...mm,
              userInputsPerItem: Qm
            }
          })))
        },
        {
          schedulePremount: Em,
          itemsToDraw: Bm
        } = function(mm, xm) {
          const Qm = (0, am.useRef)(null),
            Xm = (0, am.useRef)(null),
            Om = (0, Ka.h)("connectedGame", (mm => mm.gameNameWithVariation)),
            nm = (0, am.useRef)(Om),
            gm = (0, am.useRef)(0),
            [Ym, cm] = (0, am.useState)(null),
            Km = (0, am.useRef)(null);
          var ym;
          nm.current !== Om && (nm.current = Om, gm.current++, Qm.current = null, null === (ym = Km.current) || void 0 === ym || ym.call(Km), Km.current = null);
          const em = Ym === gm.current;
          return (0, am.useEffect)((() => () => {
            var mm;
            null === (mm = Km.current) || void 0 === mm || mm.call(Km)
          }), []), (0, am.useEffect)((() => {
            const xm = Xm.current;
            if (mm || null === xm) return;
            (0, Ya.f)(xm), document.activeElement instanceof HTMLElement && xm.contains(document.activeElement) && document.activeElement.blur();
            const Qm = xm.closest(".ShopItemsWrapper");
            null !== Qm && (Qm.scrollTop = 0)
          }), [mm]), (0, am.useLayoutEffect)((() => {
            em && xm()
          }), [em]), {
            schedulePremount: () => {
              if (em || null !== Km.current || !(0, Xc.c)()) return;
              const mm = gm.current;
              Km.current = (0, Xc.d)((() => {
                cm(mm)
              }))
            },
            itemsToDraw: (xm, Om) => {
              if (null !== Qm.current && (!xm || !mm)) return Qm.current;
              if (!mm && (!xm || !em)) return null;
              const nm = (0, am.cloneElement)(Om(), {
                ref: Xm
              });
              return Qm.current = nm, nm
            }
          }
        }(xm, Im),
        pm = (mm, xm, Qm) => {
          const am = Ym.selectedCategoryKey,
            Xm = Hv(am, mm),
            Om = null !== Qm && void 0 !== Qm ? Qm : Ym.userInputsPerItem[Xm],
            nm = {
              categoryKey: am,
              itemKey: mm,
              userInput: Om
            };
          if (Fm.current = am, xm.isRewardedAd) {
            if (Date.now() - Vm.current < 5e3) return;
            (0, MQ.ib)((() => {
              var Qm, am, Om;
              console.log("bought rewarded ad");
              const gm = Am.current,
                Ym = (null !== gm && void 0 !== gm ? gm : Jm.current).shopInfo,
                cm = nm.categoryKey ? null === (Qm = Ym[nm.categoryKey]) || void 0 === Qm ? void 0 : Qm.items[mm] : null;
              if (!cm || !cm.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (am = xm.userInput) || void 0 === am ? void 0 : am.type) === (null === cm || void 0 === cm || null === (Om = cm.userInput) || void 0 === Om ? void 0 : Om.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: ym,
                userInputsPerItem: em
              } = Jm.current, Fm = im.current;
              nm.userInput = (null === gm ? em : ac(gm.shopInfo, ym, em, Fm.playerIds, Fm.localPlayerId))[Xm], Km.gameBridge.send("buyShopItem", nm), xm.onBoughtMessage && hm(xm.onBoughtMessage)
            })), Vm.current = Date.now()
          } else {
            Km.gameBridge.send("buyShopItem", nm), fm({
              awaitingPurchase: !0
            }), clearTimeout(Pm.current), Pm.current = setTimeout((() => {
              tm.current = null, fm({
                awaitingPurchase: !1
              })
            }), 1e3);
            const mm = (0, Xg.e)(xm, Om);
            if (tm.current = null, !isNaN(mm) && (0, Jg.i)(Ym.currencyAmounts, xm.currency)) {
              0 !== mm && (tm.current = {
                currency: xm.currency,
                amountBefore: Ym.currencyAmounts[xm.currency].amount
              });
              const Qm = {
                ...Ym.currencyAmounts
              };
              Qm[xm.currency].amount -= mm, fm({
                currencyAmounts: Qm
              })
            }
            xm.onBoughtMessage && hm(xm.onBoughtMessage)
          }
        },
        lm = (mm, xm) => {
          if (null === xm || !mm.shopInfo[xm]) return mm;
          let Qm = mm.redDotInfo;
          return Qm.categoryHasRedDot(xm) && (Qm.updateCategoryRedDot(xm, !1), Qm = Qm.shallowCopy()), {
            ...mm,
            selectedCategoryKey: xm,
            redDotInfo: Qm
          }
        },
        Mm = mm => {
          Im(), ym((xm => lm(xm, mm)))
        };
      (0, Dm.d)(ug.g, (() => {
        Im(), ym((mm => {
          const xm = (0, ug.h)((0, Vv.n)(mm.shopInfo), mm.selectedCategoryKey, (xm => (0, ug.d)(mm.shopInfo[xm].items)));
          return xm === mm.selectedCategoryKey ? mm : lm(mm, xm)
        }))
      })), (0, Dm.d)("showShopFromServer", (mm => {
        let {
          toggle: Qm,
          mX: am
        } = mm;
        const Xm = 0 !== Object.keys(Nm().shopInfo).length;
        am && Mm(am), !Xm || Qm && xm ? bm.d.closePage(um.r.SHOP) : bm.d.openPage(um.r.SHOP)
      })), (0, Dm.d)(Jg.m, (mm => {
        Mm(mm), bm.d.openPage(um.r.SHOP)
      })), (0, Dm.d)("closeShopOnDamaged", (() => {
        xm && bm.d.close()
      })), (0, Dm.d)("overShopInfo", (mm => {
        hm(mm)
      })), (0, gm.h)("currencyAmounts", (mm => {
        var xm;
        const Qm = tm.current;
        Qm && (null === mm || void 0 === mm || null === (xm = mm[Qm.currency]) || void 0 === xm ? void 0 : xm.amount) === Qm.amountBefore ? fm({
          currencyAmounts: mm
        }) : (tm.current = null, fm({
          currencyAmounts: mm,
          awaitingPurchase: !1
        }))
      })), (0, gm.h)("shopInfo", (mm => {
        xm ? fm({
          ...Um(mm),
          awaitingPurchase: !1
        }) : wm(mm)
      })), (0, am.useLayoutEffect)((() => {
        xm && (Zm.current = (0, Vv.s)(Nm().shopInfo), Im())
      }), [xm]);
      const im = (0, am.useRef)({
        playerIds: Xm,
        localPlayerId: Om
      });
      (0, am.useEffect)((() => {
        im.current.playerIds === Xm && im.current.localPlayerId === Om || (im.current = {
          playerIds: Xm,
          localPlayerId: Om
        }, xm ? ym((mm => {
          const xm = Um(mm.shopInfo);
          return {
            ...mm,
            ...xm
          }
        })) : wm(Nm().shopInfo))
      }), [Xm, Om]);
      const Wm = Ym.selectedCategoryKey,
        jm = (0, TY.f)(),
        qm = (mm, xm) => (0, Jg.g)(Ym.currencyAmounts, mm, xm),
        zm = (mm, xm) => {
          var Qm, am, Xm;
          const Om = Hv(Wm, mm),
            nm = Ym.shopInfo[Wm].items[mm],
            gm = jm ? nm : function(mm) {
              var xm, Qm, am, Xm, Om;
              const nm = mm.ifHyperRankUnsold;
              if (!nm) return mm;
              return {
                ...mm,
                canBuy: null !== (xm = nm.canBuy) && void 0 !== xm ? xm : mm.canBuy,
                buyButtonText: null !== (Qm = nm.buyButtonText) && void 0 !== Qm ? Qm : mm.buyButtonText,
                customTitle: null !== (am = nm.customTitle) && void 0 !== am ? am : mm.customTitle,
                description: null !== (Xm = nm.description) && void 0 !== Xm ? Xm : mm.description,
                hidden: null !== (Om = nm.hidden) && void 0 !== Om ? Om : mm.hidden
              }
            }(nm);
          if (gm.hidden) return null;
          const cm = Ym.userInputsPerItem[Om],
            Km = (0, Xg.e)(gm, cm),
            ym = qm(gm, Km),
            em = gm.enchant,
            Fm = em ? (0, ox.db)(null !== (Qm = gm.customTitle) && void 0 !== Qm ? Qm : mm, {
              colour: ox.Y[em.tier]
            }) : null !== (am = gm.customTitle) && void 0 !== am ? am : mm,
            bm = xm => {
              const Qm = null !== xm && void 0 !== xm ? xm : cm,
                am = void 0 !== xm ? (0, Xg.e)(gm, xm) : Km;
              qm(gm, am) && null !== Qm && pm(mm, gm, xm);
              let Xm = Ym.redDotInfo;
              Xm.itemHasRedDot(Wm, mm) && (Xm.updateItemRedDot(Wm, mm, !1), Xm = Xm.shallowCopy()), fm({
                redDotInfo: Xm
              })
            };
          return gm.hyperRankOffer && !gm.userInput ? (0, Ox.jsx)(bg.b, {
            title: Fm,
            buttonText: gm.buyButtonText,
            onClick: () => {
              bm()
            }
          }, Om) : (0, Ox.jsxs)(bQ.e, {
            level: 3,
            size: "medium",
            interactive: !gm.userInput && ym,
            className: eQ()("ShopItem", {
              ShopItemNoInput: !gm.userInput,
              ShopItemNoInputCanBuy: !gm.userInput && ym,
              ShopItemNoInputSelected: gm.isSelected,
              ShopItemEnchant: !!em
            }),
            "data-pad-focusable": !gm.userInput || void 0,
            "data-pad-unavailable": !gm.userInput && !ym || void 0,
            "data-pad-repeat": null !== (Xm = (0, ug.b)(gm)) && void 0 !== Xm ? Xm : void 0,
            "data-pad-repeat-wait": Ym.awaitingPurchase || void 0,
            onClick: () => {
              if (em && Tm.current) {
                if (om !== Om) return void Sm(Om);
                Sm(null)
              }
              gm.userInput || bm()
            },
            onPointerDown: mm => {
              em && (Tm.current = (0, ng.o)(mm))
            },
            onPointerEnter: mm => {
              em && !(0, ng.o)(mm) && Sm(Om)
            },
            onPointerLeave: mm => {
              em && !(0, ng.o)(mm) && Sm((mm => mm === Om ? null : mm))
            },
            style: {
              zIndex: Object.keys(Ym.shopInfo[Wm].items).length - xm
            },
            children: [Ym.redDotInfo.itemHasRedDot(Wm, mm) && (0, Ox.jsx)(yg.c, {
              top: "-6px",
              right: "-6px"
            }), gm.badge && (0, Ox.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Ox.jsx)("div", {
                className: eQ()("ShopBadgeMain", gm.badge.type),
                children: (0, Ox.jsx)(Fg.b, {
                  text: gm.badge.text
                })
              })
            }), (0, Ox.jsx)("div", {
              className: "ShopItemLeft",
              children: gm.image && (0, Ox.jsx)(cg, {
                item: gm,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Ox.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Ox.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Ox.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Ox.jsx)(Fg.b, {
                    text: Fm
                  })
                }), (0, Ox.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Ox.jsx)(Fg.b, {
                    text: gm.description
                  })
                })]
              }), gm.userInput && (0, Ox.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: mm => {
                  mm.stopPropagation()
                },
                children: [(0, Ox.jsx)(gc, {
                  item: gm,
                  currInput: cm,
                  updateInput: xm => {
                    ((mm, xm, Qm) => {
                      const am = Hv(mm, xm),
                        Xm = {
                          ...Ym.userInputsPerItem
                        };
                      Xm[am] = Qm, fm({
                        userInputsPerItem: Xm
                      })
                    })(Wm, mm, xm)
                  },
                  onSubmit: mm => {
                    bm(mm)
                  }
                }), ("dropdown" !== gm.userInput.type || !gm.userInput.autoSubmit) && (0, Ox.jsx)(Cm.f, {
                  className: "ItemCostButton",
                  disabled: !ym && null !== cm,
                  onClick: () => {
                    bm()
                  },
                  children: (0, Ox.jsx)(nc, {
                    item: gm,
                    cost: Km,
                    currencyAmounts: Ym.currencyAmounts
                  })
                })]
              })]
            }), !gm.userInput && (0, Ox.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Ox.jsx)(nc, {
                item: gm,
                cost: Km,
                currencyAmounts: Ym.currencyAmounts
              })
            }), em && om === Om && (0, Ox.jsxs)(bQ.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Ox.jsx)(Fg.b, {
                text: Fm
              }), (0, Ox.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Ox.jsx)(Fg.b, {
                  text: (0, Og.d)("", em.enchantments, em.enchantmentData)
                })
              })]
            })]
          }, Om)
        },
        Lm = function(mm) {
          for (const xm in mm)
            if (mm[xm].smp) return !0;
          return !1
        }(Ym.shopInfo),
        Rm = Mg(Ym.shopInfo, Wm),
        Hm = function(mm, xm) {
          var Qm;
          return !!xm && !(null === (Qm = mm[xm]) || void 0 === Qm || !Qm.loadout)
        }(Ym.shopInfo, Wm),
        mx = () => {
          (0, tg.e)({
            page: (0, tg.b)(),
            source: "shop"
          })
        },
        xx = (0, Vv.s)(Ym.shopInfo),
        Qx = xx && xm,
        ax = () => {
          var mm;
          return (0, Ox.jsxs)(Ox.Fragment, {
            children: [(null === (mm = Ym.shopInfo[Wm]) || void 0 === mm ? void 0 : mm.description) && (0, Ox.jsx)(bQ.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, Ox.jsx)(Fg.b, {
                text: Ym.shopInfo[Wm].description
              })
            }), Bm(null === Am.current, (() => {
              var mm;
              return (0, Ox.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, Jg.q)(null === (mm = Ym.shopInfo[Wm]) || void 0 === mm ? void 0 : mm.items).map(((mm, xm) => zm(mm, xm)))
              })
            }))]
          })
        },
        Xx = (0, Ox.jsx)("div", {
          className: eQ()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ym.onBoughtInfo
          }),
          children: (0, Ox.jsx)(Fg.b, {
            text: em.current
          })
        });
      return (0, Ox.jsxs)(ag.c, {
        className: eQ()("Menu ShopBody", {
          ShopBodyBedwars: Qx
        }),
        show: xm,
        children: [Qx && Ym.shopInfo[Wm] && (0, Ox.jsx)(Lv, {
          shopInfo: Ym.shopInfo,
          selectedCategoryKey: Wm,
          selectCategory: Mm,
          buy: pm,
          canAfford: qm,
          currencyAmounts: Ym.currencyAmounts,
          awaitingPurchase: Ym.awaitingPurchase,
          message: Xx,
          renderCategoryRows: ax,
          manageLobby: nm ? mx : null
        }), 0 !== Object.keys(Ym.shopInfo).length && !xx && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Ox.jsx)(eg.c, {
              items: WY(Ym.shopInfo).map((mm => {
                var xm;
                return mm === lY ? {
                  id: mm,
                  title: Qm("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: mm,
                  title: Qm(null !== (xm = Ym.shopInfo[mm].customTitle) && void 0 !== xm ? xm : mm),
                  redDot: Ym.redDotInfo.categoryHasRedDot(mm)
                }
              })),
              link: nm ? {
                faIcon: "users-gear",
                title: Qm("lobbyManageEntry:manageLobby"),
                onClick: mx
              } : void 0,
              selectedItemId: Hm ? lY : Wm,
              onClick: mm => {
                mm !== lY ? Mm(mm) : Hm || Mm(MY(Ym.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, ug.c)(Wm)
            }), (0, Ox.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ym.currencyAmounts && Object.keys(Ym.currencyAmounts).map((mm => {
                const Qm = Ym.currencyAmounts[mm];
                return Qm.hidden ? null : (0, Ox.jsx)(Cv, {
                  currency: mm,
                  info: Qm,
                  smaller: rm,
                  show: xm
                }, mm)
              }))
            })]
          }), (0, Ox.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Lm && (0, Ox.jsx)(EY, {
              show: xm,
              shopInfo: Ym.shopInfo,
              selectedCategoryKey: Wm,
              buy: (mm, xm, Qm) => {
                pm(mm, xm, Qm)
              },
              canAfford: qm,
              message: Ym.onBoughtInfo
            }), Hm && xm && (0, Ox.jsxs)(Ox.Fragment, {
              children: [Xx, (0, Ox.jsx)(nv, {
                shopInfo: Ym.shopInfo,
                selectedCategoryKey: Wm,
                selectCategory: Mm,
                buy: pm,
                canAfford: qm,
                currencyAmounts: Ym.currencyAmounts
              })]
            }), null === Rm && !Hm && (0, Ox.jsxs)(Ox.Fragment, {
              children: [Xx, (0, Ox.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Ox.jsx)("div", {
                  className: "ShopItemsInner",
                  children: ax()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function nc(mm) {
      let {
        item: xm,
        cost: Qm,
        currencyAmounts: am
      } = mm;
      const Xm = !isNaN(Qm) && 0 !== Qm && (0, Jg.i)(am, xm.currency);
      let Om = null;
      return xm.buyButtonText ? Om = xm.buyButtonText : Xm ? (Om = Qm, xm.sell && (Om = -1 * Qm), Om = Om.toString()) : 0 === Qm ? Om = "Free" : xm.isRewardedAd && (Om = "Watch ad"), (0, Pm.F)(Om) || " " === Om ? null : (0, Ox.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Xm && (0, Ox.jsx)("div", {
          style: {
            color: am[xm.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Ox.jsx)(mv, {
            iconName: am[xm.currency].icon
          })
        }), (0, Ox.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Ox.jsx)(Fg.b, {
            text: Om
          })
        })]
      })
    }

    function gc(mm) {
      let {
        item: xm,
        currInput: Qm,
        updateInput: Xm,
        onSubmit: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), gm = (0, am.useRef)(null);
      if ((0, am.useEffect)((() => {
          const mm = gm.current;
          mm && mm.value !== Qm && document.activeElement !== mm && (mm.value = null !== Qm && void 0 !== Qm ? Qm : "")
        }), [Qm]), !xm.userInput) return null;
      let Km = xm.userInput;
      if (Ym.featureFlags.sanitizeShopInput && "text" === xm.userInput.type && (Km = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Km.type || "number" === Km.type) {
        var ym, em;
        console.assert(void 0 !== Qm, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(xm)}`);
        const mm = "text" === Km.type && Km.wordCharsOnly;
        return (0, Ox.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Ox.jsx)(mx.b, {
            className: "ShopItemUserInputText",
            placeholderText: nm(Km.placeholderText),
            defaultValue: Qm,
            domRef: gm,
            onValueChange: (xm, Qm) => {
              !0 === mm && (xm = (0, AO.W)(xm)), gm.current.value = xm, Xm(xm)
            },
            onEnter: Om,
            type: Km.type
          }, (null !== (ym = Km.initialValue) && void 0 !== ym ? ym : "") + (null !== (em = Km.placeholderText) && void 0 !== em ? em : ""))
        })
      }
      if ("dropdown" === Km.type) {
        console.assert(void 0 !== Qm, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(xm)}`);
        const mm = Km.autoSubmit;
        return (0, Ox.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Ox.jsx)(Ya.c, {
            revealOnOpen: !0,
            options: Km.dropdownOptions.map((mm => (0, Xg.h)(mm))),
            value: Qm,
            onChange: xm => {
              let {
                value: Qm
              } = xm;
              Xm(Qm), mm && Om(Qm)
            }
          })
        })
      }
      return "player" === Km.type ? (0, Ox.jsx)(Yc, {
        userInput: Km,
        currInput: Qm,
        updateInput: Xm
      }) : "color" === Km.type ? (0, Ox.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Ox.jsx)("input", {
          type: "color",
          value: Qm,
          onChange: mm => {
            Xm(mm.target.value)
          }
        })
      }) : null
    }

    function Yc(mm) {
      let {
        userInput: xm,
        currInput: Qm,
        updateInput: am
      } = mm;
      const Xm = (0, Ka.k)("players"),
        Om = (0, Ka.k)("hiddenPlayerNames"),
        nm = (0, Xg.k)(Xm.ids, Xm.localId, xm);
      return (0, Ox.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Ox.jsx)(Ya.c, {
          revealOnOpen: !0,
          options: nm.map((mm => {
            const {
              name: xm
            } = Xm.byId[mm];
            return {
              value: mm,
              label: null === xm ? "" : (0, Vg.h)(xm, Om)
            }
          })),
          value: Qm,
          onChange: mm => {
            let {
              value: xm
            } = mm;
            am(xm)
          }
        })
      })
    }

    function vc(mm) {
      let {
        ids: xm
      } = mm;
      return xm
    }

    function cc(mm) {
      let {
        localId: xm
      } = mm;
      return xm
    }
    var Kc = Qm(39801),
      yc = Qm(39549);
    const ec = (0, am.lazy)((() => Promise.resolve().then((() => Qm(7869))).then((mm => mm.inGameUiLoaded().then((() => ({
        default: mm.Lobbyleaderboard
      }))))))),
      Fc = (0, am.lazy)((() => Qm.e(154).then((() => Qm(44998))).then((mm => ({
        default: mm.LobbyManageView
      })))));

    function bc(mm) {
      let {
        show: xm
      } = mm;
      return xm ? (0, Ox.jsx)(Vc, {}) : null
    }

    function Vc() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Pg.c)(), Qm = (0, gm.j)("lobbyTeamColumns"), [Xm, Om] = (0, am.useState)(Qm ? "teams" : "lobby"), nm = [{
        value: "lobby",
        icon: "trophy",
        label: mm(Qm ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Qm && nm.unshift({
        value: "teams",
        icon: "user-group",
        label: mm("lobbyManage:teams")
      }), (0, Ox.jsxs)(am.Suspense, {
        fallback: (0, Ox.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, Ox.jsx)(xx.c, {})
        }),
        children: [xm && (0, Ox.jsx)(Fc, {
          leaderboard: (0, Ox.jsx)(ec, {})
        }), !xm && (0, Ox.jsxs)(Lm.d, {
          bleed: !0,
          children: [(0, Ox.jsx)(yc.d, {
            tabs: nm,
            value: Xm,
            ariaLabel: mm("general:lobby"),
            onChange: Om
          }), (0, Ox.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, Ox.jsx)(Kc.c, {}), (0, Ox.jsx)(ec, {
              fillsPage: !0,
              teamColumns: "teams" === Xm ? Qm : null
            })]
          })]
        })]
      })
    }
    var Dc = Qm(5275);
    const uc = (0, Dc.d)() ? {
      Count: (0, am.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(354), Qm.e(355)]).then((() => Qm(44972))).then((mm => ({
        default: mm.AchievementsTabCount
      }))))),
      Shown: (0, am.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(354), Qm.e(355)]).then((() => Qm(44972))).then((mm => ({
        default: mm.AchievementsTabShown
      })))))
    } : null;
    const Pc = uc && {
      Label: function(mm) {
        let {
          nameClassName: xm,
          short: Qm = !1
        } = mm;
        const {
          t: Xm
        } = (0, cm.A)(), {
          Count: Om
        } = uc;
        return (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)("span", {
            className: xm,
            children: (0, Ox.jsx)("span", {
              children: Xm(Qm ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, Ox.jsx)(am.Suspense, {
            fallback: null,
            children: (0, Ox.jsx)(Om, {})
          })]
        })
      },
      Shown: function(mm) {
        let {
          children: xm
        } = mm;
        const {
          Shown: Qm
        } = uc;
        return (0, Ox.jsx)(am.Suspense, {
          fallback: xm,
          children: (0, Ox.jsx)(Qm, {
            children: xm
          })
        })
      }
    };
    var tc = Qm(6762),
      Jc = Qm(39568),
      Ac = Qm(428),
      Zc = Qm(3791),
      kc = Qm(3758),
      oc = Qm(1142),
      Sc = Qm(39809);
    const Tc = {
      radius: 50,
      min: 36,
      max: 70
    };

    function rc() {
      const {
        userContext: mm
      } = (0, Om.d)(), xm = (0, am.useRef)(null), Qm = (0, oc.d)("(max-aspect-ratio: 2/3)"), [Xm, nm] = (0, am.useState)(!1), gm = (0, zn.e)(), Ym = (0, am.useMemo)((() => {
        var xm;
        return {
          name: mm === vx.NULL_USER_CONTEXT ? "" : mm.getPlayerName(),
          ranks: mm.getPlayerRanks(),
          nameColour: null !== (xm = mm.getPlayerCosmetics().nameColour) && void 0 !== xm ? xm : Ac.b
        }
      }), [mm]), cm = mm.getPlayerCosmetics(), Km = JSON.stringify(cm);
      (0, am.useEffect)((() => {
        var mm;
        null !== (mm = xm.current) && void 0 !== mm && mm.isReady() && xm.current.setAllCosmetics(cm)
      }), [Km]);
      const ym = (0, Ox.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, Ox.jsx)(kc.d, {
          cosmetics: cm
        })
      });
      if (Xm) return (0, Ox.jsx)("div", {
        className: "PauseMenuCharacter",
        children: ym
      });
      const em = Qm ? void 0 : Tc;
      return gm ? (0, Ox.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Ox.jsx)(Zc.b, {
          ref: xm,
          owner: "pauseMenu",
          nametag: Ym,
          zoom: em,
          loadingOutfit: cm,
          still: !(0, Sc.r)(cm),
          onReady: () => {
            xm.current.setAllCosmetics(cm)
          },
          onSetupFailed: () => {
            nm(!0)
          }
        })
      }) : (0, Ox.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Ox.jsx)(En.c, {
          zoom: em,
          outfit: (0, Bn.w)(cm, void 0)
        })
      })
    }
    var dc = Qm(1371),
      sc = Qm(3400),
      Gc = Qm(1389),
      fc = Qm(8229);

    function hc(mm, xm, Qm) {
      var Xm, Om;
      let nm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const gm = (0, am.useRef)(null);
      return gm.current = null !== (Xm = null !== (Om = null !== xm && void 0 !== xm ? xm : gm.current) && void 0 !== Om ? Om : Uc(mm)) && void 0 !== Xm ? Xm : Qm, (0, am.useEffect)((() => {
        null === xm || nm || Uc(mm) === xm || om.f.setItem(mm, xm)
      }), [mm, xm, nm]), gm.current
    }

    function Uc(mm) {
      const xm = om.f.getItem(mm);
      return "boolean" === typeof xm ? xm : null
    }

    function Nc(mm, xm) {
      const Qm = (0, am.useRef)(xm);
      return mm || (Qm.current = xm), Qm.current
    }

    function wc() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, tm.isDiscordClient)() ? (0, Ox.jsx)(Cm.T, {
        onClick: () => {
          (0, MQ.u)()
        },
        children: (0, Ox.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Ox.jsx)(Rm.d, {
            name: "right-from-bracket"
          }), mm("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Ic(mm) {
      let {
        shown: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), am = function() {
        const {
          userContext: mm
        } = (0, Om.d)(), xm = mm !== vx.NULL_USER_CONTEXT, Qm = xm && !mm.isLoggedIn(), am = (0, tx.i)({
          enabled: Qm
        });
        return !(xm && !Qm) && am && am.length > 0
      }();
      return Nc(xm, hc("hubOffersLogin", am, (0, tx.f)())) ? (0, Ox.jsx)(Cm.f, {
        disabled: !1 === am,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          bm.d.openAccountSettings()
        },
        children: (0, Ox.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Ox.jsx)(Rm.d, {
            name: "triangle-exclamation"
          }), Qm("auth:login")]
        })
      }) : null
    }

    function Ec(mm) {
      var xm;
      let {
        onPressEarly: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), {
        userContext: Xm,
        isUserContextUpdating: nm
      } = (0, Om.d)();
      (0, ux.p)();
      const gm = nm ? null : (0, ux.h)(Xm, {
        holdsPress: !1
      });
      return (0, Ox.jsx)(Cm.f, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === gm || void 0 === gm ? void 0 : gm.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (xm = null === gm || void 0 === gm ? void 0 : gm.onClick) && void 0 !== xm ? xm : Qm,
        children: (0, Ox.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Ox.jsx)(Rm.d, {
            name: "user"
          }), (0, Ox.jsx)("span", {
            className: "PauseMenuIconName",
            children: am("general:profile")
          })]
        })
      })
    }

    function Bc(mm) {
      let {
        onBack: xm
      } = mm;
      const {
        userContext: Qm,
        isUserContextUpdating: Xm
      } = (0, Om.d)();
      return (0, am.useEffect)((() => {
        Xm || (0, ux.d)(Qm)
      }), [Qm, Xm]), (0, Ox.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, Ox.jsx)(fc.f, {
          onBack: xm
        })
      })
    }

    function pc() {
      const {
        userContext: mm
      } = (0, Om.d)(), xm = mm.getPlayerCosmetics().profileEffect, Qm = xm ? sc.c[xm] : void 0;
      return (0, Ox.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Qm && (0, Ox.jsx)(Qm, {
          simple: !0
        }), (0, Gc.b)().motion && (0, Ox.jsx)(dc.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var lc = Qm(39822);

    function Mc(mm) {
      let {
        canInvite: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        shownLobbyName: am
      } = (0, Ka.k)("connectedGame"), Xm = (0, lc.b)();
      return (0, Ox.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, Ox.jsx)(ic, {
          gameTitle: Xm,
          lobbyName: am
        }), xm && (0, Ox.jsxs)(Cm._, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: na.i,
          children: [(0, Ox.jsx)(Rm.d, {
            name: "user-plus"
          }), Qm("general:invite")]
        })]
      })
    }

    function ic(mm) {
      let {
        gameTitle: xm,
        lobbyName: Qm
      } = mm;
      const Xm = (0, am.useRef)(null),
        [Om, nm] = (0, am.useState)("closed"),
        [gm, Ym] = (0, am.useState)(!1);
      (0, am.useLayoutEffect)((() => {
        const mm = Xm.current,
          xm = new ResizeObserver((() => {
            const xm = Array.from(mm.children).some((mm => mm.scrollWidth > mm.clientWidth));
            Ym(xm), xm || nm("closed")
          }));
        return xm.observe(mm), () => {
          xm.disconnect()
        }
      }), [xm, Qm]);
      const cm = "closed" !== Om && gm;
      return (0, Ox.jsxs)("div", {
        className: eQ()("PauseMenuGameNames", {
          Expandable: gm
        }),
        ...gm ? (0, Cm.ib)() : {},
        "aria-expanded": gm ? "open" === Om : void 0,
        onClick: gm ? () => {
          nm("open" === Om ? "closing" : "open")
        } : void 0,
        children: [(0, Ox.jsxs)("div", {
          ref: Xm,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Om || void 0,
          children: [(0, Ox.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === xm && (0, Ox.jsx)(xx.c, {}), xm]
          }), Qm && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, Ox.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Qm
            })]
          })]
        }), cm && (0, Ox.jsxs)("div", {
          className: eQ()("PauseMenuGameNamesFull", {
            Closing: "closing" === Om
          }),
          onAnimationEnd: () => {
            "closing" === Om && nm("closed")
          },
          children: [(0, Ox.jsxs)("div", {
            children: [null === xm && (0, Ox.jsx)(xx.c, {}), xm]
          }), Qm && (0, Ox.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Qm
          })]
        })]
      })
    }

    function Wc(mm) {
      const xm = (0, QQ.usePurchasesAnswer)(),
        {
          userContext: Qm
        } = (0, Om.d)(),
        {
          storeAnswerOverdue: Xm
        } = (0, Fm.s)(["storeAnswerOverdue"]),
        nm = !0 === xm || null !== mm,
        gm = !nm && !Xm && (null === xm || Qm === vx.NULL_USER_CONTEXT);
      return (0, am.useEffect)((() => {
        if (!gm) return;
        const mm = setTimeout((() => {
          Fm.e.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(mm)
        }
      }), [gm]), gm ? null : nm
    }

    function jc() {
      return (0, Ox.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function qc() {
      const mm = (0, mQ.Q)(),
        {
          view: xm
        } = (0, Ta.x)(),
        {
          storeAnswerOverdue: Qm
        } = (0, Fm.s)(["storeAnswerOverdue"]),
        am = Wc(xm);
      return {
        shown: hc("menuStoreShown", am, !(0, QQ.isBillingStoreKnown)() || null !== (0, QQ.getBillingStore)(), Qm && !1 === am),
        badge: null !== mm && void 0 !== mm ? mm : "ready" === (null === xm || void 0 === xm ? void 0 : xm.kind) ? "dot" : null
      }
    }

    function zc(mm) {
      let {
        badge: xm
      } = mm;
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: ["new" === xm && (0, Ox.jsx)(jc, {}), "dot" === xm && (0, Ox.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var Lc = Qm(5048),
      Cc = Qm(5138),
      Rc = Qm(3821),
      Hc = Qm(8308);

    function mK(mm) {
      let {
        icon: xm,
        name: Qm,
        shortName: am = Qm,
        padKey: Xm,
        className: Om,
        analyticsClick: nm,
        onClick: gm,
        badges: Ym,
        children: cm
      } = mm;
      return (0, Ox.jsx)(Cm._, {
        className: eQ()("PauseMenuIconButton", Om),
        title: Qm,
        analyticsClick: nm,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Xm,
        onClick: gm,
        children: (0, Ox.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, Ox.jsx)(Rm.d, {
            name: xm
          }), am && (0, Ox.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, Ox.jsx)("span", {
              children: am
            })
          }), cm, Ym && (0, Ox.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Ym
          })]
        })
      })
    }

    function xK(mm) {
      let {
        labelled: xm,
        open: Qm,
        children: Xm
      } = mm;
      const Om = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => {
        if (xm || !Qm) return;
        const mm = Om.current;
        let am = 1;
        const Xm = new ResizeObserver((() => {
            const xm = mm.querySelectorAll(".PauseMenuIconButton");
            if (0 === xm.length || 0 === mm.clientWidth) return;
            const Qm = getComputedStyle(xm[0]),
              Xm = parseFloat(Qm.fontSize),
              Om = parseFloat(Qm.paddingLeft) + parseFloat(Qm.paddingRight),
              nm = parseFloat(getComputedStyle(xm[0].querySelector(".PauseMenuIconFace")).columnGap),
              gm = [];
            for (const mm of xm) {
              const xm = mm.querySelector(".PauseMenuIconName"),
                Qm = mm.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              gm.push({
                box: xm,
                width: xm.firstElementChild.getBoundingClientRect().width / am,
                room: mm.clientWidth - Om - Qm - nm - 1
              })
            }
            let Ym = Math.max(Math.min(1, Hc.b.minText / Xm), Math.min(1, ...gm.map((mm => mm.room / mm.width))));
            const cm = (0, Rc.d)() ? 1 : 4 / 3,
              Km = gm.every((mm => mm.room / mm.width * cm >= Ym));
            mm.dataset.iconWords = Km ? "shown" : "none", Km || (Ym = 1), Math.abs(Ym - am) > .001 && (am = Ym, mm.style.setProperty("--pauseMenuIconWordScale", String(am)));
            for (const mm of gm) {
              const xm = mm.width * am - mm.room,
                Qm = Km && xm > .5;
              mm.box.toggleAttribute("data-scrolls", Qm), Qm && mm.box.style.setProperty("--pauseMenuIconWordShift", `${xm}px`)
            }
          })),
          nm = () => {
            Xm.disconnect(), Xm.observe(mm);
            for (const xm of mm.querySelectorAll(".PauseMenuIconFace > :first-child")) Xm.observe(xm)
          };
        nm();
        const gm = new MutationObserver(nm);
        return gm.observe(mm, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", nm), () => {
          Xm.disconnect(), gm.disconnect(), document.fonts.removeEventListener("loadingdone", nm), delete mm.dataset.iconWords, mm.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [xm, Qm]), (0, Ox.jsx)("div", {
        ref: Om,
        className: eQ()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: xm
        }),
        children: Xm
      })
    }

    function QK(mm) {
      let {
        action: xm
      } = mm;
      const {
        isTouchScreen: Qm
      } = (0, Fm.s)(["isTouchScreen"]), am = (0, km.x)();
      return Qm && !am ? null : (0, Ox.jsx)(LX.d, {
        className: "PauseMenuKey",
        noaAction: xm,
        padHidesKey: !0
      })
    }

    function aK(mm) {
      let {
        page: xm,
        icon: Qm,
        Button: am = Cm.f,
        className: Xm,
        title: Om,
        analyticsClick: nm,
        padDefaultFocus: gm,
        disabled: Ym,
        children: cm
      } = mm;
      return (0, Ox.jsx)(am, {
        className: Xm,
        title: Om,
        analyticsClick: nm,
        padDefaultFocus: gm,
        disabled: Ym,
        padKey: `pauseMenu-${xm}`,
        touchPressOn: "pointerup",
        onClick: () => {
          bm.d.openPage(xm)
        },
        children: (0, Ox.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Ox.jsx)(Rm.d, {
            name: Qm
          }), cm]
        })
      })
    }

    function XK(mm) {
      let {
        page: xm,
        labelled: Qm = !1,
        ...am
      } = mm;
      return Qm ? (0, Ox.jsxs)(aK, {
        page: xm,
        icon: am.icon,
        className: am.className,
        title: am.name,
        analyticsClick: am.analyticsClick,
        children: [am.name && (0, Ox.jsx)("span", {
          className: "PauseMenuIconName",
          children: am.name
        }), am.children, am.badges]
      }) : (0, Ox.jsx)(mK, {
        ...am,
        padKey: `pauseMenu-${xm}`,
        onClick: () => {
          bm.d.openPage(xm)
        }
      })
    }

    function OK(mm) {
      let {
        shown: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), am = qc();
      return Nc(xm, am.shown) ? (0, Ox.jsxs)(aK, {
        page: um.r.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: Cm.N,
        disabled: !am.shown,
        children: [Qm("store:title"), (0, Ox.jsx)(zc, {
          badge: am.badge
        })]
      }) : null
    }

    function nK(mm) {
      let {
        inGame: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)();
      return (0, Ln.l)() ? (0, Ox.jsx)(XK, {
        page: um.r.SEASON_PASS,
        icon: "ticket-perforated",
        name: Qm("seasonPass:title"),
        shortName: Qm("seasonPass:titleShort"),
        className: eQ()({
          PauseMenuChristmasButton: !xm && (0, Gc.b)().theme
        }),
        labelled: !xm
      }) : null
    }

    function gK() {
      const mm = (0, Lc.r)().length > 0;
      return (0, Ox.jsx)(Mc, {
        canInvite: mm
      })
    }

    function YK(mm) {
      let {
        inGame: xm,
        keyBadge: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = !!(0, gm.j)("canCustomiseChar");
      return xm && !Xm ? null : (0, Ox.jsxs)(aK, {
        page: um.r.CUSTOMISATION,
        icon: "shirt",
        children: [am("general:customize"), Qm && (0, Ox.jsx)(QK, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function vK() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Cc.c)() ? (0, Ox.jsx)(mK, {
        icon: Lc.i.icon,
        name: mm("general:lobby"),
        padKey: `pauseMenu-${um.r.LOBBY_LEADERBOARD}`,
        onClick: Lc.i.open
      }) : null
    }

    function cK() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Lc.t)();
      return null === xm ? null : (0, Ox.jsx)(mK, {
        icon: Lc.l.icon,
        name: mm("general:tasksAndLeaderboards"),
        shortName: mm("tasks" === xm ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: Lc.l.open
      })
    }

    function KK() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Lc.n)();
      return xm ? (0, Ox.jsx)(mK, {
        icon: xm.icon,
        name: mm("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: xm.open
      }) : null
    }
    var yK = Qm(5331),
      eK = Qm(39827);

    function FK(mm) {
      let {
        show: xm,
        open: Qm
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), {
        gameState: Om
      } = (0, Fm.s)(["gameState"]), nm = "inGame" === Om, [gm, Km] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        xm || Km(!1)
      }), [xm]);
      const ym = xm && !nm && gm,
        em = xm && !ym,
        Vm = Pc && (0, Ox.jsx)(XK, {
          page: um.H,
          icon: "trophy",
          className: eQ()({
            PauseMenuBadgedButton: !nm
          }),
          labelled: !nm,
          children: (0, Ox.jsx)(Pc.Label, {
            nameClassName: "PauseMenuIconName",
            short: nm
          })
        }),
        Dm = Qm && Vm && Pc && (0, Ox.jsx)(Pc.Shown, {
          children: Vm
        }),
        Pm = (0, Ox.jsxs)("div", {
          className: eQ()("PauseMenuScroll", {
            PauseMenuHub: !nm
          }),
          style: em ? void 0 : {
            display: "none"
          },
          children: [!nm && (0, Ox.jsx)(pc, {}), (0, Ox.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, Ox.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, Ox.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, Ox.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, Ox.jsx)(xx.c, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), nm && Qm && (0, Ox.jsx)(gK, {})]
              }), nm && (0, Ox.jsx)(Cm.l, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  bm.d.close(), (0, fO.B)(fO.b), ia.k.LK(tc.f)
                },
                children: (0, Ox.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, Ox.jsx)(Rm.d, {
                    name: "play"
                  }), Xm("general:resume")]
                })
              }), Qm && (0, Ox.jsx)(OK, {
                shown: xm
              }), (0, Ox.jsxs)(aK, {
                page: um.r.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !nm,
                children: [Xm("general:settings"), Qm && (0, Ox.jsx)(QK, {
                  action: "OpenSettingsPage"
                })]
              }), nm && (0, Ox.jsx)(Jc.e, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !nm && (0, Ox.jsx)(Ic, {
                shown: xm
              }), !nm && (0, Ox.jsx)(wc, {}), (0, Ox.jsxs)(xK, {
                labelled: !nm,
                open: Qm,
                children: [!nm && Dm, nm && Ym.featureFlags.useSocialFeatures && (0, Ox.jsx)(XK, {
                  page: um.r.SOCIAL,
                  icon: "user-group",
                  name: Xm("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: Qm && (0, Ox.jsx)(yK.e, {})
                }), Qm && (0, Ox.jsx)(nK, {
                  inGame: nm
                }), nm && Dm, !nm && (0, Ox.jsx)(Ec, {
                  onPressEarly: () => {
                    Km(!0)
                  }
                }), (0, Ox.jsx)(vK, {}), nm && (0, Ox.jsx)(cK, {}), nm && (0, Ox.jsx)(KK, {})]
              })]
            }), (0, Ox.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [em && (0, Ox.jsx)(rc, {}), (0, Ox.jsx)(YK, {
                inGame: nm,
                keyBadge: Qm
              })]
            })]
          })]
        });
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [Pm, ym && (0, Ox.jsx)(Bc, {
          onBack: () => {
            Km(!1)
          }
        })]
      })
    }
    const bK = (0, am.memo)((function(mm) {
      let {
        open: xm,
        show: Qm
      } = mm;
      return (0, eK.e)(xm, {
        idleOnly: !0
      }) ? (0, Ox.jsx)(FK, {
        show: Qm,
        open: xm
      }) : null
    }));
    Qm(5559);
    var VK = Qm(5871),
      DK = Qm(2052),
      uK = Qm(4953),
      PK = Qm(5591),
      tK = Qm(5583),
      JK = Qm(1940),
      AK = Qm(5794),
      ZK = Qm(5597),
      kK = Qm(5915),
      oK = Qm(4131),
      SK = Qm(6129),
      TK = Qm(4129),
      rK = Qm(3256),
      dK = Qm(7881),
      sK = Qm(5624);
    const GK = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function fK(mm, xm) {
      const [Xm] = (0, am.useState)(rK.p), [Om, nm] = (0, am.useState)(!1);
      Xm && xm && !Om && nm(!0),
        function(mm) {
          const xm = (0, km.x)(),
            Xm = mm && !xm;
          (0, am.useEffect)((() => {
            if (!Xm) return;
            let mm = null,
              xm = null,
              am = null;
            const Om = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, sK.getBillingClient)().purchaseUnderWay,
              nm = () => {
                var Qm;
                null === (Qm = am) || void 0 === Qm || Qm(), am = null, null !== mm && (clearTimeout(mm), mm = null), null !== xm && (clearTimeout(xm), xm = null)
              },
              gm = () => {
                (0, dK.m)(!1), (0, dK.k)(!1), nm(), mm = setTimeout((() => {
                  mm = null, am = (0, Xc.d)((() => {
                    am = null, Om() ? gm() : ((0, dK.m)(!0), xm = setTimeout((() => {
                      xm = null, am = (0, Xc.d)((() => {
                        am = null, Om() ? gm() : (0, dK.k)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Qm(7869))).then((mm => {
                      mm.startBackgroundGameSetup()
                    }), (mm => {
                      console.warn("Background game setup: its chunk failed to load", mm)
                    })))
                  }))
                }), 2e3)
              };
            for (const Qm of GK) window.addEventListener(Qm, gm, {
              capture: !0,
              passive: !0
            });
            return gm(), () => {
              for (const mm of GK) window.removeEventListener(mm, gm, {
                capture: !0
              });
              nm(), (0, dK.m)(!1), (0, dK.k)(!1)
            }
          }), [Xm])
        }(Xm && Om && mm)
    }
    var hK = Qm(4073),
      UK = Qm(6093),
      NK = Qm(6109),
      wK = Qm(6122),
      IK = Qm(6124);

    function EK(mm) {
      let {
        giftRecipient: xm,
        selfName: Qm,
        inputRef: am,
        pickerRef: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), nm = (0, IK.j)(), {
        suggestions: gm,
        loaded: Ym
      } = (0, IK.l)({
        selfName: Qm,
        max: nm ? void 0 : 0
      }), {
        query: Km,
        via: ym,
        recipient: em,
        recipientCosmetics: Fm
      } = xm, bm = Km.trim().toLowerCase(), Vm = "search" !== ym && bm ? gm.find((mm => mm.name.toLowerCase() === bm)) : void 0, Dm = "" !== bm && !Vm, {
        showPicker: um,
        showChooseFriendLink: Pm,
        typeNameInstead: tm,
        chooseFriendInstead: Jm
      } = (0, IK.f)({
        pickerOn: nm,
        suggestions: gm,
        loaded: Ym,
        typedName: Dm,
        friendChosen: void 0 !== Vm,
        inputRef: am
      }), Am = (0, Ox.jsx)(NK.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: Om("socialBar:enterPlayerName"),
        giftRecipient: xm,
        inputRef: am,
        text: Km
      });
      return nm ? um ? (0, Ox.jsx)(wK.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: Xm,
        suggestions: gm,
        loaded: Ym,
        chosenName: null !== (Zm = null === Vm || void 0 === Vm ? void 0 : Vm.name) && void 0 !== Zm ? Zm : null,
        chosenCosmetics: Vm ? Fm : null,
        pending: void 0 !== Vm && "pending" === em.status,
        onChoose: mm => {
          "gift" !== (0, oK.n)(Km) && (0, Nm.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), xm.choose(mm.name, mm.kind)
        },
        onTypeNameInstead: tm
      }) : (0, Ox.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Am, Pm && (0, Ox.jsx)(wK.d, {
          onClick: () => {
            Jm(), Dm && xm.clear()
          }
        })]
      }) : Am;
      var Zm
    }
    var BK = Qm(6064),
      pK = Qm(5875),
      lK = Qm(2062),
      MK = Qm(7198),
      iK = Qm(6725),
      WK = Qm(6344);

    function jK(mm) {
      let {
        wearer: xm
      } = mm;
      return (0, Ox.jsx)(WK.b, {
        className: "HyperRankShowcase",
        wearer: xm,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var qK = Qm(6039),
      zK = Qm(3720);
    const LK = Qm.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function CK() {
      (0, zK.g)(LK, {
        lowPriority: !1
      })
    }

    function RK() {
      const {
        t: mm
      } = (0, cm.A)(), [xm, Qm] = (0, am.useState)("starting"), Xm = (0, am.useRef)(null), Om = (0, iQ.d)(), nm = (0, am.useRef)(null), gm = (0, am.useCallback)((() => {
        const mm = Xm.current;
        null !== mm.error && mm.load();
        const xm = mm.play();
        nm.current = xm, xm.catch((mm => {
          (0, MK.d)("Failed to play Super Rank video", mm), Om.current && nm.current === xm && Qm("failed")
        }))
      }), [Om]);
      return (0, am.useEffect)((() => {
        const mm = Xm.current;
        let xm;

        function Qm() {
          clearTimeout(xm), xm = setTimeout(gm, 3e3)
        }
        return gm(), mm.addEventListener("ended", Qm), () => {
          clearTimeout(xm), mm.removeEventListener("ended", Qm)
        }
      }), [gm]), (0, Ox.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Ox.jsx)("video", {
          ref: Xm,
          src: `${lQ.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: LK,
          muted: !0,
          playsInline: !0,
          controls: "playing" === xm,
          onPlaying: () => {
            Qm("playing")
          },
          onError: () => {
            Qm("failed")
          }
        }), ("failed" === xm || "loading" === xm) && (0, Ox.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Ox.jsx)(Cm.f, {
            ariaLabel: mm("general:play"),
            loading: "loading" === xm,
            onClick: () => {
              Qm("loading"), gm()
            },
            touchPressOn: "pointerup",
            children: (0, Ox.jsx)(Rm.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function HK(mm) {
      let {
        tierId: xm,
        wearer: Qm,
        onBack: am,
        cta: Xm,
        recipient: Om,
        afterCta: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = "hyper" === (0, Tx.p)(xm).look;
      return (0, Ox.jsxs)("div", {
        className: eQ()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Ym
        }),
        children: [(0, Ox.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Ox.jsx)(Cm.e, {
            className: "StoreDetailBackButton",
            onClick: am,
            padBack: !0,
            showPress: !0,
            children: gm("general:back")
          }), (0, Ox.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ox.jsx)(Tx.f, {
              tierId: xm
            })
          }), Om]
        }), (0, Ox.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Ym && (0, Ox.jsx)(jK, {
            wearer: Qm
          }), !Ym && (0, Ox.jsx)(RK, {}), (0, Ox.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Ym && (0, Ox.jsx)(qK.e, {}), !Ym && (0, Ox.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Ox.jsx)(iK.d, {
                tierId: xm
              })
            }), (0, Ox.jsxs)("div", {
              className: "StoreTileActions",
              children: [Xm, nm]
            })]
          })]
        })]
      })
    }
    var my = Qm(6170),
      xy = Qm(5882);

    function Qy() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Ox.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Ox.jsxs)("li", {
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), (0, Ox.jsx)(BK.e, {
            text: mm("store:colourfulNames")
          })]
        }), (0, Ox.jsxs)("li", {
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), mm("store:perkCapes")]
        }), (0, Ox.jsxs)("li", {
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), mm((0, Ux.d)().key)]
        }), (0, Ox.jsxs)("li", {
          children: [(0, Ox.jsx)(Rm.d, {
            name: "check"
          }), mm("store:perkFriends", {
            count: (0, sx.b)(["super"])
          })]
        })]
      })
    }

    function ay(mm, xm) {
      return 1 === xm ? mm("store:oneDayLeft") : mm("store:daysLeft", {
        days: xm
      })
    }

    function Xy(mm) {
      let {
        daysLeft: xm,
        totalDays: Qm,
        urgent: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), Om = Qm > 0 ? Math.min(1, Math.max(.03, xm / Qm)) : 1;
      return (0, Ox.jsxs)("div", {
        className: eQ()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: am
        }),
        children: [(0, Ox.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: ay(Xm, xm)
        }), (0, Ox.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Ox.jsx)("i", {
            style: {
              width: 100 * Om + "%"
            }
          })
        })]
      })
    }

    function Oy(mm) {
      var xm;
      let {
        state: Qm,
        urgent: Xm,
        daysLeft: Om,
        totalDays: nm,
        recipientHasSuperRank: gm,
        busy: Ym,
        highlight: Km,
        onOpen: ym,
        onAct: em,
        onNeedRecipient: Fm,
        wearer: bm,
        live: Vm,
        portrait: Dm,
        half: um = !1
      } = mm;
      const {
        t: Pm
      } = (0, cm.A)(), tm = Date.now(), Jm = (0, Tx.v)(tm), Am = "hyper" === Jm.look, Zm = (0, Ln.c)(), km = Am ? void 0 : CK, om = (0, BK.n)(Qm), Sm = (0, Tx.y)(tm), {
        days: Tm
      } = Sm.product, rm = Pm("store:recipientHasSuperRank", {
        giftDays: Tm
      }), dm = null === (xm = vQ("subscribed" === Qm)) || void 0 === xm ? void 0 : xm.text, sm = Am && !om && "subscribed" !== Qm && "pending" !== Qm && (0, QQ.subscriptionsSold)(), [Gm, fm] = (0, am.useState)(!0), [hm, Um] = (0, am.useState)(!1), Nm = (0, am.useContext)(my.b), wm = (0, am.useRef)(null);
      return (0, xy.e)(wm), (0, Ox.jsx)(bQ.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: eQ()("StoreTile StoreSuperRankTile", {
          StoreTileGift: om,
          BoxLiftByOffset: om,
          StoreSuperRankTileUrgent: Xm,
          StoreSuperRankTileWithChip: gm,
          StoreSuperRankTileGiftReady: "gift" === Qm,
          StoreHyperRankTile: Am,
          StoreHyperRankTileHalf: um,
          StoreHyperRankTileButtonsAside: um || null === Zm,
          StoreHyperRankTileInGameAds: um && (0, Ux.h)(),
          StoreHyperRankTileWeekly: sm && hm
        }),
        ...(0, BK.k)(Pm(Jm.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: km,
        onFocus: km,
        onClick: ym,
        children: (0, Ox.jsxs)("div", {
          className: "StoreTileClip",
          children: [Am && (0, Ox.jsx)(WK.b, {
            className: "StoreHyperRankTileStage",
            wearer: bm,
            active: Vm && !Nm,
            turnable: !0
          }), !Am && (0, Ox.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${Jm.artUrl})`
            }
          }), om && (0, Ox.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, Ox.jsxs)("div", {
            className: "StoreTileContent",
            children: [gm && (0, Ox.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: rm,
              children: rm
            }), (0, Ox.jsx)("div", {
              ref: wm,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, Ox.jsx)(Tx.f, {
                tierId: (0, rx.k)(tm).id
              })
            }), om && (0, Ox.jsx)("div", {
              className: "StoreTilePitch",
              children: Pm("store:giftPitch", {
                days: Tm
              })
            }), "recharge" === Qm && (0, Ox.jsx)(Xy, {
              daysLeft: Om,
              totalDays: nm,
              urgent: Xm
            }), dm && (0, Ox.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, Ox.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: dm
              })
            }), Am && (0, Ox.jsx)(qK.f, {
              portrait: Dm,
              summary: um
            }), !Am && (0, Ox.jsx)(Qy, {}), (0, Ox.jsxs)("div", {
              className: "StoreTileActions",
              children: [sm && (0, Ox.jsx)(KQ.b, {
                onOfferedChange: fm,
                onWeeklyShownChange: Um,
                advertisesPass: !0
              }), (0, lK.d)(Sm.product.tierId, tm) && (0, Ox.jsx)(BK.h, {
                state: Qm,
                item: "superRank",
                price: Sm.price,
                busy: Ym,
                highlight: Km,
                quiet: sm && Gm,
                onAct: em,
                onNeedRecipient: Fm
              }), "needsRecipient" === Qm && (0, Ox.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Pm("store:pickRecipientFirst")
              }), Xm && (0, Ox.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Om ? Pm((0, Ux.d)().endsInOneDayKey) : Pm((0, Ux.d)().endsInDaysKey, {
                  days: Om
                })
              })]
            })]
          })]
        })
      })
    }
    var ny = Qm(2045),
      gy = Qm(1358),
      Yy = Qm(6015),
      vy = Qm(1955),
      cy = Qm(2059),
      Ky = Qm(39832);

    function yy(mm) {
      let {
        character: xm,
        drawn: Qm,
        onDrawn: Xm
      } = mm;
      const Om = (0, am.useRef)(null);
      if ((0, am.useContext)(my.b)) return null;
      const nm = (0, Ky.b)(xm);
      return (0, Ox.jsx)("div", {
        className: eQ()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Qm
        }),
        children: (0, Ox.jsx)(Zc.b, {
          ref: Om,
          framing: "store",
          turntableFromYaw: Qm ? nm.yaw : null,
          loadingCover: Qm,
          onReady: () => {
            var mm, Qm;
            null === (mm = Om.current) || void 0 === mm || mm.setOrbit(nm), null === (Qm = Om.current) || void 0 === Qm || Qm.setAllCosmetics(cy.d[xm].cosmetics)
          },
          onDrawn: Xm
        })
      })
    }
    var ey = Qm(5842),
      Fy = Qm(5851);
    const by = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Vy = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Dy(mm) {
      var xm;
      let {
        tile: Qm,
        seasonPass: Xm,
        canGoLive: Om,
        live: nm,
        busy: gm,
        highlight: Ym,
        onLiveStart: Km,
        onLiveEnd: ym,
        onOpen: em,
        onAct: Fm,
        onNeedRecipient: bm
      } = mm;
      const {
        t: Vm
      } = (0, cm.A)(), {
        pack: Dm,
        state: um
      } = Qm, Pm = DK.e[Dm], tm = (0, DK.f)(Dm), Jm = (0, hK.k)(Dm), Am = AK.l[Jm], Zm = Vy.has(Jm), {
        tier: km
      } = Pm, om = (0, Fy.i)(Dm), Sm = "legendary" === km || "mythic" === km || "ultra" === km, Tm = (0, am.useRef)(null);
      (0, vy.c)(Tm, "epic" === km || Sm || Zm);
      const [rm, dm] = (0, am.useState)(!1);
      return !nm && rm && dm(!1), (0, Ox.jsx)(bQ.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Tm,
        className: eQ()("StoreCharacterCard", by[km], {
          StoreCharacterCardOwned: "owned" === um || "recipientOwns" === um,
          StoreCharacterCardGift: (0, BK.n)(um),
          BoxLiftByOffset: (0, BK.n)(um),
          StoreCharacterCardItem: void 0 === tm
        }),
        onPointerMove: mm => {
          "mouse" !== mm.pointerType || 0 === mm.movementX && 0 === mm.movementY || !Om || nm || void 0 === tm || Km()
        },
        onPointerLeave: ym,
        children: (0, Ox.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, Ox.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Am && (0, Ox.jsx)(Am, {
              simple: !0
            })
          }), Sm && (0, Ox.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, Ox.jsxs)(bx.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, ny.g)({
              kind: "pack",
              pack: Dm
            }, Date.now()),
            "data-store-item": Dm,
            onClick: mm => {
              (0, gy.e)(mm) && (mm.preventDefault(), em())
            },
            children: [(0, Ox.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, Ox.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, Ox.jsx)("div", {
                className: eQ()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: rm
                }),
                style: {
                  backgroundImage: `url(${(0,hK.r)(Dm)})`
                }
              }), nm && void 0 !== tm && (0, Ox.jsx)(yy, {
                character: tm,
                drawn: rm,
                onDrawn: () => {
                  dm(!0)
                }
              })]
            }), (0, Ox.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (xm = Pm.displayName) && void 0 !== xm ? xm : Dm
            }), (0, Ox.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, Ox.jsx)(ey.c, {
                tier: km
              }), om.length > 0 && (0, Ox.jsx)("span", {
                className: eQ()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: om.length > 1
                }),
                children: om.map((mm => {
                  let {
                    icon: xm,
                    label: Qm
                  } = mm;
                  return (0, Ox.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, Ox.jsx)(Rm.d, {
                      name: xm,
                      className: "StoreCharacterAnimatedIcon"
                    }), Qm]
                  }, xm)
                }))
              }), null !== Xm && (0, Yy.I)(Xm, Dm) && (0, Ox.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Vm("store:inBlockPass", {
                  emoji: Xm.emoji
                })
              })]
            })]
          }), (0, Ox.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Zm && (0, Ox.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, Ox.jsx)(jc, {})
          }), (0, Ox.jsx)(Fy.e, {
            labels: om,
            iconOnly: !0,
            className: eQ()({
              PackAnimationBadgesBelowOwned: "owned" === um
            })
          }), "owned" === um && (0, Ox.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Vm("general:owned"),
            "aria-label": Vm("general:owned"),
            children: (0, Ox.jsx)(Rm.d, {
              name: "check"
            })
          }), (0, Ox.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, Ox.jsx)(BK.h, {
              state: um,
              item: Dm,
              price: (0, uK.f)(Dm),
              busy: gm,
              highlight: Ym,
              onAct: Fm,
              onNeedRecipient: bm
            })
          })]
        })
      })
    }

    function uy(mm) {
      let {
        tiles: xm,
        busy: Qm,
        highlightItem: Xm,
        onOpen: Om,
        onAct: nm,
        onNeedRecipient: gm,
        livePack: Ym,
        setLivePack: cm
      } = mm;
      const [Km] = (0, am.useState)(rK.p), ym = (0, Ln.c)();
      return (0, Ox.jsx)("div", {
        className: "StoreCharacterGrid",
        children: xm.map((mm => (0, Ox.jsx)(Dy, {
          tile: mm,
          seasonPass: ym,
          canGoLive: !Km,
          live: Ym === mm.pack,
          busy: Qm,
          highlight: Xm === mm.pack,
          onLiveStart: () => {
            cm(mm.pack)
          },
          onLiveEnd: () => {
            cm((xm => xm === mm.pack ? null : xm))
          },
          onOpen: () => {
            Om(mm.pack)
          },
          onAct: () => {
            nm(mm.pack)
          },
          onNeedRecipient: gm
        }, mm.pack)))
      })
    }
    const Py = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      ty = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Jy = Qm(798);
    const Ay = new URLSearchParams(window.location.search).has("storeFeatured"),
      Zy = Ay || "featured" === Jy.e.store_featured_v1;
    var ky = Qm(39846),
      oy = Qm(10768),
      Sy = Qm(10778),
      Ty = Qm(10766),
      ry = Qm(5005);
    const dy = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function sy(mm) {
      let {
        count: xm,
        lit: Qm = xm
      } = mm;
      const am = dy[Math.min(xm, 10) - 1];
      let Xm = 0;
      return (0, Ox.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": am.length,
          "--clusterWidest": Math.max(...am)
        },
        "aria-hidden": !0,
        children: am.map(((mm, xm) => (0, Ox.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: mm
          }, (() => {
            const mm = Xm++;
            return (0, Ox.jsx)("img", {
              className: eQ()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: mm >= Qm
              }),
              style: {
                "--coreIndex": mm
              },
              src: ry.b,
              alt: "",
              draggable: !1
            }, mm)
          }))
        }, xm)))
      })
    }

    function Gy() {
      return (0, Ox.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((mm, xm) => (0, Ox.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * xm + 22.5 + "deg"
          }
        }, xm)))
      })
    }
    var fy = Qm(10734);

    function hy(mm) {
      let {
        cluster: xm,
        burstFrom: Qm = null,
        children: am
      } = mm;
      return (0, Ox.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, Ox.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, Ox.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Qm && performance.now() - Qm < 1200 && (0, Ox.jsx)(Gy, {}, Qm), (0, Ox.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((mm, xm) => (0, Ox.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, xm)))
          }), xm]
        }), (0, Ox.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: am
        })]
      })
    }

    function Uy(mm, xm) {
      return Qm => {
        let {
          game: am,
          fewestCores: Xm
        } = Qm;
        return Xm <= mm && !xm.some((mm => {
          let {
            schematicId: xm
          } = mm;
          return xm === am.schematicId
        }))
      }
    }

    function Ny(mm) {
      let {
        games: xm,
        joinable: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return 0 === xm.length ? null : (0, Ox.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, Ox.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: am("memberCores:storeGames")
        }), (0, Ox.jsx)(fy.c, {
          games: xm,
          layout: "card",
          joinable: Qm,
          analyticsValue: "game",
          onClick: bm.b
        })]
      })
    }

    function wy(mm) {
      var xm, Qm;
      let {
        offer: {
          games: Xm,
          levels: Om
        },
        active: nm,
        waiting: gm,
        onSubscribed: Ym,
        onNoneSold: Km
      } = mm;
      const {
        t: ym
      } = (0, cm.A)(), {
        plans: em,
        loadFailed: Fm,
        retry: bm,
        purchaseUnderWay: Vm,
        subscribeHeld: Dm,
        notice: um,
        subscribePlan: Pm
      } = (0, kQ.b)(yx.c), [tm, Jm] = (0, am.useState)(null), Am = 0 === (null === em || void 0 === em ? void 0 : em.length) && null === um;
      (0, am.useEffect)((() => {
        Am && Km()
      }), [Am, Km]);
      const Zm = null !== (xm = null === (Qm = (0, oy.j)(em, tm)) || void 0 === Qm ? void 0 : Qm.cores) && void 0 !== xm ? xm : Om[0];
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(hy, {
          cluster: (0, Ox.jsx)(sy, {
            count: Zm
          }, Zm),
          children: (0, zx.L)(Zm)
        }), (0, Ox.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [Fm && (0, Ox.jsx)(oy.f, {
            retry: bm
          }), !Fm && (0, Ox.jsx)(oy.d, {
            plans: gm ? null : em,
            loadingLevels: Om,
            wF: {
              cores: tm,
              set: Jm
            },
            actionLabel: mm => ym("payments:subscribe", {
              price: mm
            }),
            busy: Vm,
            paymentPending: Dm,
            notice: um,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: mm => {
              Pm(mm, "memberCores").then((mm => {
                "completed" === (null === mm || void 0 === mm ? void 0 : mm.kind) && Ym()
              }))
            }
          })]
        }), (0, Ox.jsx)(Ny, {
          games: Xm,
          joinable: Uy(Zm, nm)
        })]
      })
    }

    function Iy(mm) {
      var xm, Qm, Xm;
      let {
        games: Om,
        mine: nm,
        subscription: gm,
        awaitingCores: Ym,
        arrivedAt: Km,
        canJoin: ym
      } = mm;
      const {
        t: em
      } = (0, cm.A)(), Fm = (0, kQ.h)(gm), [Vm, Dm] = (0, am.useState)(null), um = null !== (xm = null === nm || void 0 === nm ? void 0 : nm.ownedCores) && void 0 !== xm ? xm : 0, Pm = null !== (Qm = null === nm || void 0 === nm ? void 0 : nm.freeCores) && void 0 !== Qm ? Qm : 0, tm = um > 0 && null !== Vm && Vm > um && null !== Fm && void 0 !== Fm && Fm.levels.includes(Vm) ? Vm : null, Jm = null === tm ? 0 : tm - um, Am = null !== (Xm = null === nm || void 0 === nm ? void 0 : nm.active) && void 0 !== Xm ? Xm : [], Zm = (0, Ox.jsx)(Ny, {
        games: Om,
        joinable: Uy(Pm + Jm, Am)
      }, "games");
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsxs)(hy, {
          burstFrom: Km,
          cluster: (0, Ox.jsx)(sy, {
            count: null !== tm && void 0 !== tm ? tm : Math.max(um, 1),
            lit: Pm + Jm
          }, `${um}/${Pm}/${tm}`),
          children: [null !== tm && (0, zx.L)(tm), null === tm && null !== nm && um > 0 && (0, Ox.jsx)(Ty.c, {
            mine: nm,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === um && Ym && em("creatorPurchase:awaitingCores")]
        }), ym && Zm, (0, Ox.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== Fm && (0, Ox.jsx)(Sy.d, {
            upgrading: Fm,
            quiet: ym,
            wF: {
              cores: Vm,
              set: Dm
            }
          }), (0, Ox.jsx)(Cm.g, {
            className: "StoreMemberCoresMine",
            to: SQ.f,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: bm.b,
            children: em("memberCores:title")
          })]
        }), !ym && Zm]
      })
    }
    const Ey = (0, am.memo)((function(mm) {
      var xm, Qm, Xm, nm;
      let {
        offer: gm,
        onNoneSold: Ym
      } = mm;
      const {
        t: Km
      } = (0, cm.A)(), ym = (0, am.useRef)(null);
      (0, vy.c)(ym);
      const {
        data: em,
        failed: Fm
      } = (0, AQ.g)(), bm = function(mm) {
        const [xm, Qm] = (0, am.useState)(null), Xm = (0, am.useRef)(null);
        return (0, am.useEffect)((() => {
          null === mm ? Qm(null) : null !== Xm.current && mm > Xm.current && Qm(performance.now()), Xm.current = mm
        }), [mm]), xm
      }(null === em ? null : em.ownedCores), Vm = (0, Lx.f)(ZQ.n, !0), {
        userContext: Dm
      } = (0, Om.d)(), um = (0, am.useRef)(Dm.whamm);
      um.current = Dm.whamm;
      const [Pm, tm] = (0, am.useState)(void 0), Jm = Pm === Dm.whamm;
      (0, ky.c)({
        waiting: Jm,
        store: AQ.b,
        data: em,
        arrived: mm => {
          var xm;
          return (null !== (xm = null === mm || void 0 === mm ? void 0 : mm.ownedCores) && void 0 !== xm ? xm : 0) > 0
        },
        onArrived: () => {
          tm(void 0)
        },
        onGaveUp: () => {
          tm(void 0)
        }
      });
      const Am = (null !== (xm = null === em || void 0 === em ? void 0 : em.ownedCores) && void 0 !== xm ? xm : 0) > 0 || null !== Vm.subscription || Jm,
        Zm = gm.games.some(Uy(null !== (Qm = null === em || void 0 === em ? void 0 : em.freeCores) && void 0 !== Qm ? Qm : 0, null !== (Xm = null === em || void 0 === em ? void 0 : em.active) && void 0 !== Xm ? Xm : []));
      return (0, Ox.jsxs)(bQ.e, {
        ref: ym,
        level: 3,
        size: "medium",
        surface: "content",
        className: eQ()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Zm
        }),
        "data-store-item": "memberCores",
        children: [(0, Ox.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, Ox.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Ox.jsx)(Rm.d, {
              name: "gamepad"
            }), Km("memberCores:stepJoin")]
          }), (0, Ox.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Ox.jsx)(Rm.d, {
              name: "star"
            }), Km("memberCores:stepPerks")]
          })]
        }), !Am && (0, Ox.jsx)(wy, {
          offer: gm,
          active: null !== (nm = null === em || void 0 === em ? void 0 : em.active) && void 0 !== nm ? nm : [],
          waiting: !Vm.loaded && !Vm.loadFailed || null === em && !Fm,
          onSubscribed: () => {
            tm(um.current), Vm.reload()
          },
          onNoneSold: Ym
        }), Am && (0, Ox.jsx)(Iy, {
          games: gm.games,
          mine: em,
          subscription: Vm,
          awaitingCores: Jm,
          arrivedAt: bm,
          canJoin: Zm
        })]
      })
    }));
    var By = Qm(39849),
      py = Qm(4985),
      ly = Qm(39858),
      My = Qm(4962),
      iy = Qm(4974);

    function Wy() {
      (0, iy.i)(), NQ()
    }

    function jy() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Ox.jsxs)(bQ.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, Ox.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, Ox.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: ly.e,
            alt: "",
            draggable: !1
          }), (0, Ox.jsx)(Rm.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, Ox.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: mm("giftCard:subline")
        }), (0, Ox.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, Ox.jsxs)(Cm.l, {
            className: "GiftCardStoreTileBuy",
            onClick: My.c,
            ariaLabel: mm("giftCard:storeTileBuyLabel"),
            children: [mm("general:buy"), " ", (0, Ox.jsx)(Rm.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Ox.jsx)(Cm._, {
            className: "GiftCardStoreTileRedeem",
            onClick: Wy,
            children: mm("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var qy = Qm(4080);

    function zy() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, dQ.k)(), [Qm, Xm] = (0, am.useState)(!1), Om = (0, am.useCallback)((() => {
        Xm(!0)
      }), []);
      return null === xm || Qm ? null : (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(By.c, {
          title: mm("memberCores:planName")
        }), (0, Ox.jsx)(Ey, {
          offer: xm,
          onNoneSold: Om
        })]
      })
    }

    function Ly(mm) {
      let {
        mountAtOnce: xm,
        children: Qm
      } = mm;
      const Xm = (0, am.useRef)(null),
        [Om, nm] = (0, am.useState)(xm),
        gm = (0, zn.e)();
      return (0, am.useLayoutEffect)((() => {
        const mm = Xm.current;
        mm && mm.getBoundingClientRect().top < mm.parentElement.getBoundingClientRect().bottom && nm(!0)
      }), []), Om || gm ? (0, Ox.jsx)(Ox.Fragment, {
        children: Qm
      }) : (0, Ox.jsx)("div", {
        ref: Xm
      })
    }

    function Cy(mm) {
      const [xm, Qm] = (0, am.useState)(null), [Xm, Om] = (0, am.useState)(mm.hidden);
      Xm !== mm.hidden && (Om(mm.hidden), mm.hidden || Qm(null));
      const nm = (0, zn.e)(),
        gm = (0, am.useRef)(!1);
      return (nm || mm.mountAtOnce || mm.hidden) && (gm.current = !0), gm.current ? (0, Ox.jsx)(my.b.Provider, {
        value: mm.hidden,
        children: (0, Ox.jsx)(xe, {
          ...mm,
          livePack: xm,
          setLivePack: Qm
        })
      }) : (0, Ox.jsx)(Hy, {
        layout: mm.layout,
        portrait: mm.portrait,
        bundlesShown: null === mm.bundleGift || !(0, Ym.isMobileApp)(),
        dailyDrop: !!mm.dailyDropTile,
        dealBanner: mm.dealBanner ? mm.dealPackCount : 0
      })
    }

    function Ry(mm) {
      let {
        count: xm,
        className: Qm
      } = mm;
      return (0, Ox.jsx)(Ox.Fragment, {
        children: Array.from({
          length: xm
        }, ((mm, xm) => (0, Ox.jsx)("div", {
          className: eQ()("StoreSkeletonBlock", Qm)
        }, xm)))
      })
    }

    function Hy(mm) {
      let {
        layout: xm,
        portrait: Qm,
        bundlesShown: am,
        dailyDrop: Xm,
        dealBanner: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), {
        packTiles: gm,
        featuredTiles: Ym,
        otherCharacterTiles: Km,
        featuredBand: ym,
        rankHalf: em
      } = me(xm, Qm), Fm = am ? (0, qy.e)().length : 0, bm = null !== xm.superRank && (0, Ox.jsx)("div", {
        className: eQ()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, Tx.v)(Date.now()).look,
          StoreSkeletonRankHalf: em,
          StoreSkeletonRankEnding: !em && xm.superRank.urgent && (0, QQ.subscriptionsSold)()
        })
      }), Vm = (0, Ox.jsx)(Ry, {
        count: Om > 0 ? 1 : 0,
        className: eQ()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: Om > 1
        })
      }), Dm = (0, Ox.jsx)(Ry, {
        count: Fm,
        className: "StoreSkeletonBundle"
      });
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(Fm > 0 || Xm || Om > 0) && (0, Ox.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!Xm && Vm, (Fm > 0 || Xm) && (0, Ox.jsxs)("div", {
            className: eQ()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === Fm
            }),
            children: [Xm && (0, Ox.jsx)(Ry, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), Xm && Om > 0 && (0, Ox.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Vm
            }), Fm > 0 && (0, Ox.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: Dm
            })]
          })]
        }), bm && !em && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(By.c, {
            title: nm("store:rank")
          }), bm]
        }), ym && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(By.c, {
            title: nm("store:featured")
          }), (0, Ox.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Ox.jsxs)("div", {
              className: eQ()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: em
              }),
              style: {
                "--featuredCount": Ym.length
              },
              children: [em && bm, (0, Ox.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, Ox.jsx)(Ry, {
                  count: Ym.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), gm.length > 0 && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(By.c, {
            title: nm("store:bundles")
          }), (0, Ox.jsx)("div", {
            className: "StorePackGrid",
            children: (0, Ox.jsx)(Ry, {
              count: gm.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, Ox.jsx)(By.c, {
          title: nm("store:characters")
        }), (0, Ox.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, Ox.jsx)(Ry, {
            count: Km.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function me(mm, xm) {
      const Qm = mm.packs.filter((mm => void 0 === (0, DK.f)(mm.pack) && !(0, DK.j)(mm.pack))),
        am = mm.packs.filter((mm => void 0 !== (0, DK.f)(mm.pack))),
        Xm = mm.packs.filter((mm => (0, DK.j)(mm.pack))),
        {
          featured: Om,
          rest: nm
        } = Zy ? function(mm, xm) {
          const Qm = new Map(mm.map((mm => [mm.pack, mm]))),
            am = mm => mm.flatMap((mm => {
              const xm = Qm.get(mm);
              return xm ? [xm] : []
            })),
            Xm = am(Py),
            Om = xm ? Xm.slice(0, Xm.length - Xm.length % 2) : Xm,
            nm = new Set([...Py, ...ty]),
            gm = mm.filter((mm => !nm.has(mm.pack)));
          return {
            featured: Om,
            rest: [...Xm.slice(Om.length), ...am(ty), ...gm]
          }
        }(am, xm) : {
          featured: [],
          rest: am
        },
        gm = Om.length > 0;
      return {
        packTiles: Qm,
        itemTiles: Xm,
        featuredTiles: Om,
        otherCharacterTiles: nm,
        featuredBand: gm,
        rankHalf: gm && null !== mm.superRank && "hyper" === (0, Tx.v)(Date.now()).look
      }
    }
    const xe = (0, am.memo)(Qe, ((mm, xm) => xm.hidden));

    function Qe(mm) {
      let {
        layout: xm,
        livePack: Qm,
        setLivePack: Xm,
        mountAtOnce: Om,
        bundleGift: nm,
        superRankTotalDays: gm,
        busy: Ym,
        highlightItem: Km,
        onOpen: ym,
        onAct: em,
        onNeedRecipient: Fm,
        dailyDropTile: bm,
        dealBanner: Vm,
        rankWearer: Dm,
        portrait: um,
        memberCoresShown: Pm
      } = mm;
      const {
        t: tm
      } = (0, cm.A)(), Jm = (0, py.j)(), {
        packTiles: Am,
        itemTiles: Zm,
        featuredTiles: km,
        otherCharacterTiles: om,
        featuredBand: Sm,
        rankHalf: Tm
      } = me(xm, um);
      (0, am.useEffect)((() => {
        !Ay && (0, Jy.k)("store_featured_v1") && (0, Jy.n)("store_featured_v1")
      }), []);
      const rm = null === Qm,
        dm = null !== xm.superRank && (0, Ox.jsx)(Oy, {
          state: xm.superRank.state,
          urgent: xm.superRank.urgent,
          daysLeft: xm.superRankDaysLeft,
          totalDays: gm,
          recipientHasSuperRank: xm.recipientHasSuperRank,
          wearer: Dm,
          live: rm,
          portrait: um,
          half: Tm,
          busy: Ym,
          highlight: "superRank" === Km,
          onOpen: () => {
            ym("superRank")
          },
          onAct: () => {
            em("superRank")
          },
          onNeedRecipient: Fm
        });
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)(pK.d, {
          className: "StoreSuperGems",
          gift: nm,
          highlightSku: Km,
          leadingTile: bm,
          afterLeadingTile: Vm
        }), dm && !Tm && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(By.c, {
            title: tm("store:rank")
          }), dm]
        }), Sm && (0, Ox.jsxs)(Ox.Fragment, {
          children: [(0, Ox.jsx)(By.c, {
            title: tm("store:featured")
          }), (0, Ox.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Ox.jsxs)("div", {
              className: eQ()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Tm
              }),
              style: {
                "--featuredCount": km.length
              },
              children: [Tm && dm, (0, Ox.jsx)(uy, {
                tiles: km,
                busy: Ym,
                highlightItem: Km,
                onOpen: ym,
                onAct: em,
                onNeedRecipient: Fm,
                livePack: Qm,
                setLivePack: Xm
              })]
            })
          })]
        }), (0, Ox.jsxs)(Ly, {
          mountAtOnce: Om,
          children: [Am.length > 0 && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(By.c, {
              title: tm("store:bundles")
            }), (0, Ox.jsx)("div", {
              className: "StorePackGrid",
              children: Am.map((mm => (0, Ox.jsx)(BK.d, {
                pack: mm.pack,
                state: mm.state,
                busy: Ym,
                onOpen: () => {
                  ym(mm.pack)
                },
                onAct: () => {
                  em(mm.pack)
                },
                onNeedRecipient: Fm
              }, mm.pack)))
            })]
          }), (0, Ox.jsxs)(Ly, {
            mountAtOnce: Om,
            children: [(0, Ox.jsx)(By.c, {
              title: tm("store:characters")
            }), (0, Ox.jsx)(uy, {
              tiles: om,
              busy: Ym,
              highlightItem: Km,
              onOpen: ym,
              onAct: em,
              onNeedRecipient: Fm,
              livePack: Qm,
              setLivePack: Xm
            }), Zm.length > 0 && (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)(By.c, {
                title: tm("store:premiumItems")
              }), (0, Ox.jsx)(uy, {
                tiles: Zm,
                busy: Ym,
                highlightItem: Km,
                onOpen: ym,
                onAct: em,
                onNeedRecipient: Fm,
                livePack: Qm,
                setLivePack: Xm
              })]
            }), Jm && (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)(By.c, {
                title: tm("giftCard:storeTileTitle")
              }), (0, Ox.jsx)(jy, {})]
            }), Pm && (0, Ox.jsx)(zy, {})]
          })]
        })]
      })
    }
    var ae = Qm(39402),
      Xe = Qm(4965);

    function Oe(mm) {
      let {
        giftName: xm,
        onChooseRecipient: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return xm ? (0, Ox.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: am("store:giftFor", {
          name: xm
        }),
        children: [oK.d, " ", am("store:giftFor", {
          name: xm
        })]
      }) : (0, Ox.jsxs)("div", {
        ...(0, Cm.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Qm,
        children: [oK.d, " ", am("store:chooseRecipient")]
      })
    }

    function ne(mm) {
      return (0, rx.d)(Date.now()) ? (0, Ox.jsx)(Ye, {
        ...mm
      }) : (0, Ox.jsx)(ge, {
        ...mm
      })
    }

    function ge(mm) {
      let {
        state: xm,
        wearer: Qm,
        mode: am,
        giftName: Xm,
        busy: Om,
        highlight: nm,
        purchaseError: gm,
        onBack: Ym,
        onChooseRecipient: Km,
        onAct: ym
      } = mm;
      const {
        t: em
      } = (0, cm.A)(), Fm = vQ("gift" !== am);
      return (0, Ox.jsx)(HK, {
        tierId: Sx.u.id,
        wearer: Qm,
        onBack: Ym,
        recipient: "gift" === am && (0, Ox.jsx)(Oe, {
          giftName: Xm,
          onChooseRecipient: Km
        }),
        cta: (0, Ox.jsx)(BK.h, {
          state: xm,
          item: "superRank",
          price: (0, Tx.y)(Date.now()).price,
          busy: Om,
          highlight: nm,
          onAct: ym,
          onNeedRecipient: Km
        }),
        afterCta: (0, Ox.jsxs)(Ox.Fragment, {
          children: [Fm && (0, Ox.jsx)("span", {
            className: "StoreTileNote",
            children: Fm.text
          }), (null === Fm || void 0 === Fm ? void 0 : Fm.manageUrl) && (0, Ox.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Fm.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: mm => {
              (0, Xe.d)(mm, Fm.manageUrl)
            },
            children: em("payments:manageSubscription")
          }), gm && (0, Ox.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: em(gm)
          })]
        })
      })
    }

    function Ye(mm) {
      let {
        state: xm,
        daysLeft: Qm,
        wearer: Xm,
        mode: Om,
        giftName: nm,
        busy: gm,
        highlight: Ym,
        purchaseError: Km,
        onBack: ym,
        onChooseRecipient: em,
        onAct: Fm
      } = mm;
      const {
        t: bm
      } = (0, cm.A)(), Vm = Date.now(), Dm = "gift" !== Om, um = Dm && "subscribed" === xm, Pm = Dm && !um && "pending" !== xm && (0, QQ.subscriptionsSold)(), [tm, Jm] = (0, am.useState)(!0);
      return (0, Ox.jsx)(HK, {
        tierId: Sx.g.id,
        wearer: Xm,
        onBack: ym,
        recipient: !Dm && (0, Ox.jsx)(Oe, {
          giftName: nm,
          onChooseRecipient: em
        }),
        cta: (0, Ox.jsxs)(Ox.Fragment, {
          children: ["recharge" === xm && Qm > 0 && (0, Ox.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: ay(bm, Qm)
          }), Pm && (0, Ox.jsx)(KQ.b, {
            onOfferedChange: Jm,
            prefetch: !0,
            advertisesPass: !0
          }), Dm && (0, Ox.jsx)(Rx, {}), !um && (0, lK.d)(Sx.g.id, Vm) && (0, Ox.jsx)(BK.h, {
            state: xm,
            item: "superRank",
            price: (0, Tx.y)(Vm).price,
            busy: gm,
            highlight: Ym,
            quiet: Pm && tm,
            onAct: Fm,
            onNeedRecipient: em
          })]
        }),
        afterCta: Km && (0, Ox.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: bm(Km)
        })
      })
    }
    var ve = Qm(5803);
    var ce = Qm(5479);

    function Ke(mm) {
      let {
        state: xm,
        view: Qm,
        claiming: Xm,
        onOpen: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), gm = (0, am.useRef)(null), Ym = "ready" === Qm.kind;
      return (0, vy.c)(gm, Ym), (0, Ox.jsxs)(bQ.e, {
        level: 3,
        ref: gm,
        className: eQ()("DailyDropTile", {
          DailyDropTileReady: Ym
        }),
        children: [Ym && (0, Ox.jsx)(yg.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Ox.jsx)("div", {
          className: "DailyDropTileTitle",
          children: nm("dailyDrop:name")
        }), (0, Ox.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Ox.jsx)(ce.d, {
            className: "DailyDropTileBlock"
          }), (0, Ox.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Ox.jsx)("span", {
              children: nm("dailyDrop:basicItems")
            }), " ", (0, Ox.jsx)("span", {
              children: nm("dailyDrop:collected", {
                count: xm.collected.length,
                total: xm.total
              })
            })]
          })]
        }), "ready" === Qm.kind && (0, Ox.jsx)(Cm.l, {
          className: "DailyDropTileOpen",
          onClick: Om,
          loading: Xm,
          children: nm("dailyDrop:open")
        }), "waiting" === Qm.kind && (0, Ox.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: nm("dailyDrop:nextIn", {
            count: Qm.hours
          })
        })]
      })
    }
    var ye = Qm(3765);
    const ee = Math.PI / 180;

    function Fe(mm) {
      return mm / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function be(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const am = (mm / (2 * Math.PI / Qm) % Qm + Qm) % Qm;
      let Xm = null,
        Om = 1 / 0;
      for (let nm = 0; nm < Qm; nm++) {
        if (!xm[nm]) continue;
        const mm = Math.abs(nm - am),
          gm = Math.min(mm, Qm - mm);
        gm < Om && (Xm = nm, Om = gm)
      }
      return Xm
    }

    function Ve(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const am = be(mm, xm, Qm);
      if (null === am) return mm;
      const Xm = Fe(am, Qm) - mm;
      return mm + Xm - 2 * Math.PI * Math.round(Xm / (2 * Math.PI))
    }
    const De = 32;

    function ue(mm) {
      if (0 === mm.width || 0 === mm.height) return !0;
      const xm = document.createElement("canvas");
      xm.width = De, xm.height = De;
      const Qm = xm.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Qm) return !0;
      Qm.drawImage(mm, 0, 0, De, De);
      const {
        data: am
      } = Qm.getImageData(0, 0, De, De);
      for (let Xm = 3; Xm < am.length; Xm += 4)
        if (am[Xm] > 0) return !1;
      return !0
    }

    function Pe(mm) {
      mm.width = 0, mm.height = 0
    }

    function te() {
      return "hidden" === document.visibilityState
    }
    async function Je(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (te() ? new Promise((mm => {
          const xm = () => {
            te() || (document.removeEventListener("visibilitychange", xm), mm())
          };
          document.addEventListener("visibilitychange", xm)
        })) : Promise.resolve());
        const Qm = Math.min(xm(), 1e3);
        if (Qm <= 0) return null;
        const am = await mm.captureFrame(Qm);
        if (null !== am || !te()) return null !== am && ue(am) ? (Pe(am), null) : am
      }
    }
    async function Ae(mm, xm) {
      const Qm = performance.now();
      let am = 0,
        Xm = te() ? Qm : null;
      const Om = () => {
          te() ? Xm ??= performance.now() : null !== Xm && (am += performance.now() - Xm, Xm = null)
        },
        nm = () => {
          const mm = performance.now();
          return 3e3 - (mm - Qm - am - (null === Xm ? 0 : mm - Xm))
        };
      document.addEventListener("visibilitychange", Om);
      try {
        let Qm = await Je(mm);
        for (; null === Qm && xm() && nm() > 0;) Qm = await Je(mm, nm);
        return Qm
      } finally {
        document.removeEventListener("visibilitychange", Om)
      }
    }

    function Ze(mm) {
      let {
        cosmetics: xm
      } = mm;
      return (0, Ox.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Ox.jsx)(kc.d, {
          cosmetics: xm
        })
      })
    }

    function ke(mm) {
      let {
        worn: xm,
        CQ: Qm,
        RQ: Xm,
        prompting: Om,
        className: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = (0, am.useRef)(null), [Km, ym] = (0, am.useState)(null), [em, Fm] = (0, am.useState)(!1), bm = (0, am.useMemo)((() => ({
        ...xm,
        [Qm]: Xm
      })), [xm, Qm, Xm]), Vm = (0, am.useRef)([]), Dm = (0, am.useRef)(null), um = (0, am.useRef)(0), Pm = (0, am.useRef)(null), tm = (0, am.useRef)(!0), Jm = (0, am.useCallback)((() => {
        const mm = Dm.current,
          xm = Vm.current,
          Qm = be(um.current, xm),
          am = null === Qm ? null : xm[Qm],
          Xm = null === mm || void 0 === mm ? void 0 : mm.getContext("2d");
        mm && am && Xm && (mm.width === am.width && mm.height === am.height || (mm.width = am.width, mm.height = am.height), Xm.clearRect(0, 0, mm.width, mm.height), Xm.drawImage(am, 0, 0))
      }), []);
      async function Am(mm, xm) {
        const Qm = performance.now(),
          am = () => Ym.current === mm;
        let Xm = 0;
        for (const Om of function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const xm = [],
              Qm = new Set;
            for (let am = mm / 2; am >= 1 && Number.isInteger(am); am /= 2)
              for (let Xm = 0; Xm < mm; Xm += am) Qm.has(Xm) || (Qm.add(Xm), xm.push(Xm));
            for (let am = 0; am < mm; am++) Qm.has(am) || xm.push(am);
            return xm
          }()) {
          if (!am()) break;
          mm.turnCamera(Fe(Om));
          const Qm = 0 === Om ? await Ae(xm, am) : await Je(xm);
          if (!am()) {
            null !== Qm && Pe(Qm);
            break
          }
          if (null !== Qm) Vm.current[Om] = Qm, Xm++, 0 === Om && ym("stills");
          else if (0 === Om) break
        }
        Xm > 0 && console.info(`Lucky Skin Block's Before: ${Xm} stills in ${Math.round(performance.now()-Qm)} ms`)
      }

      function Zm(mm) {
        var xm, Qm;
        (null === (xm = Pm.current) || void 0 === xm ? void 0 : xm.pointerId) === mm.pointerId && (Pm.current = null, tm.current || (um.current = Ve(um.current, Vm.current), Jm(), null === (Qm = Ym.current) || void 0 === Qm || Qm.turnCamera(um.current)))
      }(0, am.useEffect)((() => {
        "stills" === Km && Jm()
      }), [Km, Jm]), (0, am.useEffect)((() => () => {
        for (const mm of Vm.current) mm && Pe(mm);
        Vm.current = []
      }), []);
      const km = Om,
        om = km ? {
          onPointerDown: mm => {
            null === Pm.current && (mm.currentTarget.setPointerCapture(mm.pointerId), Pm.current = {
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startTurn: um.current
            })
          },
          onPointerMove: mm => {
            const xm = Pm.current;
            var Qm;
            null !== xm && xm.pointerId === mm.pointerId && (um.current = xm.startTurn - (mm.clientX - xm.startX) * ee, Jm(), tm.current || null === (Qm = Ym.current) || void 0 === Qm || Qm.turnCamera(um.current))
          },
          onPointerUp: Zm,
          onPointerCancel: Zm
        } : {};
      return (0, Ox.jsxs)("div", {
        className: eQ()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: km
        }, nm),
        children: [(0, Ox.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Ox.jsxs)(bQ.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...om,
            children: ["stills" === Km && (0, Ox.jsx)("canvas", {
              ref: Dm,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Km && (0, Ox.jsx)(Ze, {
              cosmetics: xm
            }), null === Km && (0, Ox.jsx)(En.f, {
              outfit: xm
            })]
          }), (0, Ox.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: gm("dailyDrop:before")
          })]
        }), (0, Ox.jsx)(Rm.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Ox.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Ox.jsxs)(bQ.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, Ox.jsx)("div", {
              className: eQ()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: em
              }),
              children: (0, Ox.jsx)(Zc.b, {
                ref: Ym,
                loadingCover: !1,
                onReady: () => {
                  var mm, Qm;
                  null === (mm = Ym.current) || void 0 === mm || mm.resetCamera(), null === (Qm = Ym.current) || void 0 === Qm || Qm.setAllCosmetics(xm)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const mm = Ym.current;
                      if (!mm) return;
                      const xm = mm.getDevTools();
                      try {
                        xm && await Am(mm, xm)
                      } catch (Om) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Om)
                      } finally {
                        tm.current = !1
                      }
                      if (Ym.current !== mm) return;
                      Vm.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Ta.s)("daily_drop.before_head", "no_front_still"), ym("head")), null === Pm.current && (um.current = Ve(um.current, Vm.current)), mm.turnCamera(um.current), Jm(), mm.updateCosmetic(Qm, Xm);
                      const am = new Promise((mm => {
                        setTimeout(mm, 1e4)
                      }));
                      await Promise.race([mm.ensureReadyForCapture(Qm), am]).catch((mm => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", mm)
                      })), Ym.current === mm && Fm(!0)
                    }()
                  }))
                }
              })
            }), !em && (0, Ox.jsx)(En.f, {
              outfit: bm
            }), (0, Ox.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...om
            })]
          }), (0, Ox.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: gm("dailyDrop:after")
          })]
        })]
      })
    }
    const oe = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Se = {
        opening: 900,
        shrinking: 700
      };

    function Te(mm) {
      let {
        drop: xm,
        onClose: Qm
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), {
        userContext: nm
      } = (0, Om.d)(), {
        state: gm,
        view: Ym
      } = (0, Ta.x)(), [Km, ym] = (0, am.useState)("closed"), [em] = (0, am.useState)((() => ({
        ...nm.getPlayerCosmetics()
      }))), [Vm] = (0, am.useState)((() => (0, Ta.j)(xm, em))), [Dm, Pm] = (0, am.useState)(!1), [tm, Jm] = (0, am.useState)(!1), [Am] = (0, am.useState)((() => null === gm ? Promise.resolve(null) : Ga(gm))), [Zm, km] = (0, am.useState)(null), Sm = (0, iQ.d)(), {
        gameState: Tm
      } = (0, Fm.s)(["gameState"]);
      async function rm() {
        const mm = await Am;
        Sm.current && (null === mm ? (Qm(), async function(mm) {
          let xm = null;
          try {
            const Qm = await sa();
            null === mm || mm.remindersOn || null !== om.f.getItem(Qm) || (xm = Qm)
          } catch (am) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", am)
          }
          if (null === xm) return void await (0, ra.j)("dailyDrop");
          const Qm = xm;
          await (0, ra.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              om.f.setItem(Qm, !0), ha(null)
            }
          })
        }(gm)) : ((0, ra.d)(), km(mm), ym("remind")))
      }

      function dm(mm) {
        null !== Zm && function(mm, xm) {
          om.f.setItem(mm.askedKey, !0), (0, ka.j)(), (0, Ta.s)("daily_drop.remind", xm ? "yes" : "no"), xm && ha(mm.requester)
        }(Zm, mm), Qm()
      }(0, am.useEffect)((() => {
        (0, Ta.s)("daily_drop.reveal_step", Km)
      }), [Km]), (0, am.useEffect)((() => {
        const mm = Se[Km];
        if (void 0 === mm) return;
        const xm = setTimeout((() => {
          ym(oe[Km])
        }), mm);
        return () => {
          clearTimeout(xm)
        }
      }), [Km]);
      const sm = Xm(`dailyDrop:kind_${Vm.CQ}`),
        Gm = gm && Xm("dailyDrop:collected", {
          count: gm.collected.length,
          total: gm.total
        }),
        fm = "revealed" === Km || "shrinking" === Km,
        hm = "equip" !== Km && "remind" !== Km;
      return (0, Ox.jsx)(Qg.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === Km ? () => {
          dm(!1)
        } : Qm,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Ox.jsxs)(bQ.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: eQ()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Km,
            DailyDropRevealShrinking: "shrinking" === Km,
            DailyDropRevealFiguresShown: "shrinking" === Km || "equip" === Km || "remind" === Km
          }),
          children: [(0, Ox.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Ox.jsx)(ke, {
              className: "DailyDropRevealStageFigures",
              worn: em,
              CQ: Vm.CQ,
              RQ: Vm.RQ,
              prompting: !hm
            }), ("closed" === Km || "opening" === Km) && (0, Ox.jsx)(ce.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === Km
            }), fm && (0, Ox.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Ox.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,ye.f)(Vm.CQ,Vm.RQ).previewTex}.png`,
                alt: sm,
                draggable: !1
              })
            })]
          }), hm && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Ox.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: fm ? sm : Xm("dailyDrop:name")
              }), "closed" === Km && (0, Ox.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Xm("dailyDrop:tapToOpen")
              }), "revealed" === Km && (0, Ox.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Xm("dailyDrop:tapToContinue")
              })]
            }), (0, Ox.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": Xm("closed" === Km ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                ym(oe[Km])
              }
            })]
          }), "equip" === Km && (0, Ox.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ox.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sm
            }), (0, Ox.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Xm("dailyDrop:equipQuestion")
            }), (0, Ox.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ox.jsx)(Cm.f, {
                className: "DailyDropRevealButton",
                disabled: Dm,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Ta.s)("daily_drop.not_now", xm), rm()
                },
                children: Xm("dailyDrop:notNow")
              }), (0, Ox.jsx)(Cm.f, {
                className: "DailyDropRevealButton",
                loading: Dm,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Ta.s)("daily_drop.equip", xm), Pm(!0), Jm(!1);
                    try {
                      await (0, Ta.h)(nm, Vm.CQ, Vm.RQ)
                    } catch (mm) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", mm), Pm(!1), void Jm(!0)
                    }
                    await rm()
                  }()
                },
                children: Xm("dailyDrop:equip")
              })]
            }), tm && (0, Ox.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Xm("dailyDrop:equipFailed")
            }), !(0, Fm.i)(Tm) && (0, Ox.jsxs)(fQ.e, {
              disabled: Dm,
              onClick: () => {
                var mm;
                (0, Ta.s)("daily_drop.customise", xm), mm = Vm.CQ, (0, pn.d)(), ia.k.LK(Hn, mm), bm.d.openPage(um.r.CUSTOMISATION), Qm()
              },
              children: [Xm("dailyDrop:customise"), " ", (0, Ox.jsx)(Rm.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Gm && (0, Ox.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Gm, "waiting" === (null === Ym || void 0 === Ym ? void 0 : Ym.kind) && ` \xb7 ${Xm("dailyDrop:nextInInline",{count:Ym.hours})}`]
            })]
          }), "remind" === Km && (0, Ox.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ox.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Xm("dailyDrop:remindTitle")
            }), (0, Ox.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Xm("dailyDrop:remindSubtitle")
            }), (0, Ox.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ox.jsx)(Cm.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  dm(!1)
                },
                children: Xm("dailyDrop:remindNo")
              }), (0, Ox.jsx)(Cm.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  dm(!0)
                },
                children: Xm("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var re = Qm(6189);

    function de(mm, xm) {
      const {
        t: Qm
      } = (0, cm.A)(), Xm = Wc((0, Ta.x)().view), Om = function(mm, xm, Qm) {
        const {
          state: Xm,
          view: Om
        } = (0, Ta.x)(), [nm, gm] = (0, am.useState)(!1), [Ym, cm] = (0, am.useState)(!1), [Km, ym] = (0, am.useState)(null), em = (0, am.useRef)(null), Fm = (0, am.useRef)(!1), Vm = xm && "ready" === (null === Om || void 0 === Om ? void 0 : Om.kind);
        (0, am.useEffect)((() => {
          mm ? Vm && !Fm.current && (Fm.current = !0, (0, Ta.s)("daily_drop.shown", "tile")) : Fm.current = !1
        }), [mm, Vm]), (0, am.useEffect)((() => {
          mm || (Am(), cm(!1))
        }), [mm]);
        const Dm = (0, am.useRef)(!1),
          Pm = null !== Km;
        (0, am.useEffect)((() => {
          mm && !1 === Qm ? Dm.current ? bm.d.closePage(um.r.COSMETIC_SHOP) : Pm || bm.d.openPage(um.r.CUSTOMISATION) : Dm.current = mm && null === Qm
        }), [mm, Qm, Pm]);
        const tm = (0, am.useRef)(!1),
          Jm = (0, am.useRef)(mm);

        function Am() {
          null !== em.current && (em.current = null, ym(null))
        }
        return Jm.current = mm, {
          state: Xm,
          view: Om,
          claiming: nm,
          claimFailed: Ym,
          reveal: Km,
          open: async function() {
            if (!tm.current) {
              tm.current = !0, gm(!0), cm(!1);
              try {
                const {
                  state: mm,
                  drop: xm
                } = await (0, Ta.e)();
                if (null === mm || null === xm) return;
                if (!Jm.current) return;
                (0, Ta.s)("daily_drop.open", xm), em.current = {
                  state: mm,
                  drop: xm
                }, ym(em.current)
              } catch (mm) {
                console.error("Failed to claim the Lucky Skin Block", mm), Jm.current && cm(!0)
              } finally {
                tm.current = !1, gm(!1)
              }
            }
          },
          closeReveal: Am
        }
      }(mm, xm, Xm), nm = null !== Om.view || null !== Om.reveal;
      return {
        shown: nm || null !== Xm ? nm : null,
        tile: Om.state && Om.view && (0, Ox.jsx)(Ke, {
          state: Om.state,
          view: Om.view,
          claiming: Om.claiming,
          onOpen: Om.open
        }),
        claimFailed: Om.claimFailed && (0, Ox.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Qm("dailyDrop:claimFailed")
        }),
        reveal: Om.reveal && (0, Ox.jsx)(Te, {
          drop: Om.reveal.drop,
          onClose: Om.closeReveal
        })
      }
    }

    function se(mm) {
      let {
        show: xm
      } = mm;
      const Qm = de(xm, xm);
      return (0, mQ.I)(xm && !0 === Qm.shown, (0, mQ.M)(), (mm => {
        (0, Ta.s)("daily_drop.store_only_open", mm)
      })), xm && !1 !== Qm.shown ? null === Qm.shown ? (0, Ox.jsx)(Hm.d, {}) : (0, Ox.jsx)(Lm.d, {
        className: "Store",
        children: (0, Ox.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Qm.claimFailed, Qm.tile && (0, Ox.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Qm.tile, (0, Ox.jsx)(re.c, {})]
          }), Qm.reveal]
        })
      }) : null
    }
    var Ge = Qm(2109),
      fe = Qm(6234),
      he = Qm(7469),
      Ue = Qm(1577);

    function Ne(mm) {
      let {
        close: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), [Xm, Om] = (0, am.useState)(!1), nm = (gm = window.location.origin, Ym = Qm("giftCard:heading"), {
        link: `${gm}${Ge.f}`,
        text: Ym
      });
      var gm, Ym;
      return (0, Ox.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, Ox.jsx)(Ue.c, {
          children: Qm("giftCardExitPrompt:title")
        }), (0, Ox.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Qm("giftCardExitPrompt:text")
        }), (0, Ox.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, Ox.jsxs)(Cm.l, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, My.c)(), xm()
            },
            children: [Qm("giftCardExitPrompt:view"), " ", (0, Ox.jsx)(Rm.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Ox.jsx)(fe.d, {
            getLink: () => nm.link,
            shareText: nm.text,
            label: mm => mm ? (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)(Rm.d, {
                name: "up-from-bracket"
              }), " ", Qm("giftCardExitPrompt:share")]
            }) : (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)(Rm.d, {
                name: "copy"
              }), " ", Qm("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, Ox.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, Ox.jsx)(he.c, {
            checked: Xm,
            onChange: mm => {
              var xm;
              xm = mm.target.checked, Om(xm), (0, iy.n)(xm)
            }
          }), Qm("giftCardExitPrompt:neverAgain")]
        }), (0, Ox.jsx)(Cm.T, {
          className: "GiftCardExitPromptCancel",
          onClick: xm,
          children: Qm("general:cancel")
        })]
      })
    }

    function we(mm) {
      const xm = (0, py.j)(),
        Qm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        if (mm) return void(Qm.current = (0, iy.h)());
        const am = Qm.current;
        if (null === am) return;
        Qm.current = null;
        const Xm = () => {
            var mm, xm;
            return "pause" === (null !== (mm = null === (xm = (0, Vm.M)(Fm.e.get("menuStack"))) || void 0 === xm ? void 0 : xm.kind) && void 0 !== mm ? mm : "pause")
          },
          Om = () => (0, Fm.i)(Fm.e.get("gameState")),
          nm = (0, iy.t)(Date.now());
        (0, iy.e)({
          giftCardsInStore: xm,
          menuClosed: Xm(),
          inGame: Om(),
          idleVisit: (0, iy.x)(am) && "giftCardRedeem" !== (0, mQ.i)(),
          ...(0, iy.k)(),
          today: nm
        }) && function(mm) {
          if (!(0, ny.i)(window.location.pathname)) return void mm();
          let xm = 0;
          const Qm = () => {
            xm++, (0, ny.i)(window.location.pathname) && xm < 60 ? requestAnimationFrame(Qm) : ((0, ny.i)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(mm))
          };
          requestAnimationFrame(Qm)
        }((() => {
          Xm() && !Om() && (0, iy.k)().lastShownDay !== nm && ((0, iy.q)(nm), fx.NotificationProvider.showCustomPopup({
            body: mm => (0, Ox.jsx)(Ne, {
              close: mm
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [mm])
    }
    var Ie = Qm(5487),
      Ee = Qm(5899),
      Be = Qm(39890),
      pe = Qm(39903);

    function le(mm) {
      let {
        view: xm,
        highlight: Qm,
        scrollSignal: Xm,
        onScrolledIntoView: Om
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), {
        purchaseUnderWay: gm,
        notice: Ym,
        needsLogin: Km,
        buyPack: ym
      } = (0, pe.f)("banner");
      (0, Ie.R)(xm.arm, "banner");
      const em = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        var mm;
        Xm > 0 && (null === (mm = em.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }), Om())
      }), [Xm]), (0, Ox.jsxs)(bQ.e, {
        level: 3,
        size: "medium",
        ref: em,
        className: "NewPlayerDealBanner",
        children: [(0, Ox.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Ox.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: nm("newPlayerDeal:title")
          }), (0, Ox.jsx)(Be.d, {
            endsAt: xm.endsAt
          })]
        }), (0, Ox.jsx)(Be.h, {
          view: xm,
          needsLogin: Km,
          busy: gm,
          highlight: Qm,
          onBuy: mm => {
            ym(xm, mm)
          }
        }), (0, Ox.jsx)(Ee.c, {
          notice: Ym,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Qm(39894);
    var Me = Qm(5490);

    function ie(mm) {
      let {
        wallet: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Ox.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Ox.jsx)("span", {
            children: am("newPlayerDeal:giftable")
          }), (0, Ox.jsx)(rQ.j, {
            amount: (0, hx.getGiftableBalance)(xm)
          }), (0, Ox.jsx)("span", {
            children: am("newPlayerDeal:ungiftable")
          }), (0, Ox.jsx)(rQ.j, {
            amount: xm.ungiftable
          })]
        }), (0, Ox.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: am("newPlayerDeal:ungiftableWhy")
        }), (0, Ox.jsx)(Cm.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Qm,
          children: am("general:ok")
        })]
      })
    }

    function We(mm) {
      fx.NotificationProvider.showCustomPopup({
        body: xm => (0, Ox.jsx)(ie, {
          wallet: mm,
          close: xm
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const je = {
        kind: "board"
      },
      qe = {
        display: "none"
      };
    let ze = !1;

    function Le(mm) {
      let {
        show: xm,
        onHomepage: Qm,
        onPackPage: Xm
      } = mm;
      const {
        userContext: nm
      } = (0, Om.d)(), gm = (0, bm.g)();
      fK(xm && gm && Qm, Xm), (0, am.useEffect)((() => {
        gm && (0, ae.prefetchStoreOffers)(Qm)
      }), [gm, Qm]), (0, am.useEffect)((() => {
        gm && !xm && Qm && (0, hK.v)()
      }), [gm, xm, Qm]);
      const Ym = Date.now(),
        cm = (0, oK.o)({
          superRankDaysLeft: (0, oK.q)(nm.superRankInfo, (0, Tx.y)(Ym).product.tierId, Ym),
          openedThisSession: ze || xm,
          seenNewItems: (0, mQ.k)()
        });
      return (0, am.useEffect)((() => {
        (0, mQ.E)(cm)
      }), [cm]), null
    }(0, mQ.C)(ae.prefetchStoreOffers);
    const Ce = (0, am.memo)((function(mm) {
      var xm, Qm;
      let {
        show: Xm
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), {
        userContext: gm
      } = (0, Om.d)(), Ym = (0, QQ.usePurchasesAllowed)(), Km = gm !== vx.NULL_USER_CONTEXT, ym = (0, SK.l)(gm, Xm), [em, bm] = (0, VK.d)(), {
        pageTabs: Vm
      } = (0, am.useContext)(zm.l), {
        page: Dm,
        urlMode: um,
        goTo: Pm
      } = (0, TK.f)(), tm = function(mm) {
        return "superRank" === mm.kind ? "superRank" : "pack" === mm.kind ? mm.pack : null
      }(Dm), {
        gameState: Jm
      } = (0, Fm.s)(["gameState"]), Am = "landingPage" === Jm;
      (0, jx.h)(Xm), we(Xm);
      const Zm = (0, py.j)(),
        [km, om] = (0, am.useState)(0),
        Sm = (0, am.useRef)(0),
        [Tm, rm] = (0, am.useState)(null),
        [dm, sm] = (0, am.useState)(null),
        [Gm, fm] = (0, am.useState)(null),
        [hm, Um] = (0, am.useState)(null),
        [wm, Im] = (0, am.useState)(0),
        Em = (0, am.useRef)(null),
        Bm = (0, am.useRef)(null),
        [pm, lm] = (0, am.useState)(!1),
        Mm = (0, am.useRef)(null),
        im = (0, am.useRef)(null),
        Wm = (0, am.useRef)(null),
        jm = (0, am.useRef)(null),
        qm = (0, am.useRef)(!1),
        Cm = (0, am.useRef)(0);
      (0, am.useEffect)((() => () => {
        Cm.current++
      }), [Xm, Dm.kind]);
      const Rm = (0, mQ.M)(),
        Hm = (0, am.useRef)(0);

      function mx() {
        om((mm => mm + 1))
      }(0, am.useEffect)((() => {
        if (Xm) {
          if (ze = !0, (0, mQ.q)(), Rm && Rm.seq !== Hm.current) {
            var mm;
            Hm.current = Rm.seq, "loginResume" !== Rm.source && (0, mQ.F)();
            const xm = (0, mQ.e)(Rm);
            um || Pm(xm), Um(null !== (mm = Rm.highlight) && void 0 !== mm ? mm : null);
            const Qm = "newPlayerDeal" === Rm.source || "loginResume" === Rm.source && void 0 !== Rm.highlight && (0, Ie.f)(gm).includes(Rm.highlight);
            Im((mm => Qm ? mm + 1 : 0)), sm(null), "gift" === Rm.mode && Rm.giftRecipientName ? ym.choose(Rm.giftRecipientName, "prefilled") : ym.clear(), "gift" !== Rm.mode || Rm.giftRecipientName || mx()
          }
        } else Im(0)
      }), [Xm, Rm]), (0, mQ.I)(Xm, Rm, (mm => {
        (0, Nm.reportAnalyticsClick)({
          id: "store.open",
          value: mm
        })
      }));
      const xx = (0, Ie.Q)(),
        Qx = null !== hm && null === xx && null === (0, Ie.g)((0, Ie.b)(gm)) && (0, Ie.f)(gm).includes(hm);
      (0, am.useEffect)((() => {
        if (!hm) return;
        const mm = setTimeout((() => {
          Um(null)
        }), Qx ? 15e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [hm, Qx]), (0, am.useLayoutEffect)((() => {
        if (!Xm) return Wm.current = null, void(jm.current = null);
        var mm, xm;
        if (tm) return Wm.current = tm, void(null === (mm = Bm.current) || void 0 === mm || null === (xm = mm.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === xm || xm.focus());
        const Qm = Em.current;
        if (Qm && Wm.current) {
          const mm = jm.current;
          null !== mm && (Qm.scrollTop = mm);
          const xm = Qm.querySelector(`[data-store-item="${Wm.current}"]`);
          if (xm) {
            const am = xm.getBoundingClientRect(),
              Xm = Qm.getBoundingClientRect();
            xm.focus({
              preventScroll: null !== mm && am.bottom > Xm.top && am.top < Xm.bottom
            })
          }
          Wm.current = null
        }
      }), [tm, Xm]), (0, am.useEffect)((() => {
        sm(null)
      }), [ym.query, tm]), (0, am.useEffect)((() => {
        if (!Gm) return;
        const mm = setTimeout((() => {
          fm(null)
        }), 8e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Gm]);
      const ax = gm.superRankInfo,
        Xx = gm.getOwnedCosmeticPacks(),
        nx = (0, oK.n)(ym.query),
        gx = (0, oK.g)({
          mode: nx,
          playerKnown: Km,
          superRankInfo: ax,
          soldTierId: (0, Tx.y)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Xx,
          packs: DK.r,
          recipient: ym.recipient
        }),
        Yx = gm.isLoggedIn();
      (0, am.useEffect)((() => {
        if (!Yx || !Xm) return;
        const mm = (0, Ie.f)(gm),
          xm = (0, mQ.F)((xm => !0 !== xm.newPlayerDeal && !mm.includes(xm.item))),
          Qm = xm && (0, oK.l)(xm, DK.r);
        xm && Qm && ((0, Nm.reportAnalyticsClick)({
          id: "store.login_resume",
          value: xm.item
        }), (0, mQ.t)(Qm))
      }), [Yx, Xm]);
      const cx = Xm && "gift" === nx,
        Kx = (0, am.useRef)(cx);
      Kx.current = cx;
      const ex = "none" !== ym.recipient.status,
        Fx = (0, am.useRef)(!1);
      (0, am.useEffect)((() => {
        cx ? ex && !Fx.current && (Fx.current = !0, async function(mm) {
          var xm;
          if ("gift" === (null === (xm = (0, Me.h)()) || void 0 === xm ? void 0 : xm.show)) return void We(Me.b);
          const Qm = await (0, hx.getPremiumCurrencyWallet)();
          null !== Qm && Qm.ungiftable > 0 && mm() && We(Qm)
        }((() => Kx.current))) : Fx.current = !1
      }), [cx, ex]);
      const bx = "self" === nx,
        Vx = de(Xm, Xm && bx && "board" === Dm.kind),
        Dx = (0, Ox.jsx)(Le, {
          show: Xm,
          onHomepage: Am,
          onPackPage: "pack" === Dm.kind
        });
      if (!Xm || !Ym) return pm && lm(!1), (0, Ox.jsx)(Ox.Fragment, {
        children: Dx
      });
      const ux = bm > em,
        Px = ux && em <= 700,
        tx = !Px && bm <= 420,
        Jx = "gift" === nx ? (0, oK.j)(ym.recipient) : null,
        Ax = null !== Tm,
        Zx = "gift" === nx ? {
          name: Jx,
          cosmetics: ym.recipientCosmetics,
          gift: !0
        } : {
          name: Km && gm.getPlayerName() || null,
          cosmetics: gm.getPlayerCosmetics(),
          gift: !1
        };

      function kx(mm, xm) {
        (0, Nm.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${xm?"gift":"self"}:${mm}`
        }), xm && (ym.recordGift(xm.name, mm), ox(xm))
      }

      function ox(mm) {
        (0, SK.k)({
          name: mm.name,
          cosmetics: mm.cosmetics
        }), Pm(je), fm((xm => {
          var Qm;
          return {
            name: mm.name,
            seq: (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.seq) && void 0 !== Qm ? Qm : 0) + 1
          }
        }))
      }
      async function Sx(mm) {
        var xm, Qm;
        if (qm.current) return;
        sm(null), Um(null);
        const am = "gift" === nx ? {
          name: (0, oK.j)(ym.recipient),
          cosmetics: ym.recipientCosmetics
        } : null;
        if (am && !am.name) return void mx();
        const Xm = "superRank" === mm ? (0, Tx.y)(Date.now()).id : (0, uK.d)(mm),
          Om = (0, mQ.i)();
        qm.current = !0;
        const nm = "superRank" !== mm || (0, tK.e)();
        if (!0 !== nm) {
          rm(mm);
          const xm = Cm.current,
            Qm = await nm;
          if (rm(null), !Qm || Cm.current !== xm) return void(qm.current = !1)
        }
        const gm = await (0, ZK.l)(Xm, null !== (xm = null === am || void 0 === am ? void 0 : am.name) && void 0 !== xm ? xm : null, yx.e, Om);
        if (qm.current = !1, !gm) return;
        rm(mm);
        const Ym = await hx.premiumCurrencyWalletStore.purchase(Xm, null !== (Qm = null === am || void 0 === am ? void 0 : am.name) && void 0 !== Qm ? Qm : null, gm, Om);
        if (rm(null), Ym) return Ym === PK.h.rankTierNotSold && (0, jx.e)(Xm), void sm(Ym);
        kx(mm, am), am ? (0, kK.f)(gm) : (0, ve.c)(Xm)
      }
      const rx = eQ()("Store", {
        StoreGift: "gift" === nx,
        StorePortrait: Px,
        StoreCompact: tx
      });
      let dx = null;
      if ("pack" === Dm.kind) {
        const mm = Dm.pack,
          xm = gx.packs.find((xm => xm.pack === mm)),
          Qm = "error" === ym.recipient.status ? ym.recipient.error : null,
          am = null !== dm && void 0 !== dm ? dm : Qm;
        dx = (0, Ox.jsx)(Lm.d, {
          ref: Bm,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, Ox.jsx)(AK.e, {
            pack: mm,
            onBack: () => {
              Pm(je)
            },
            onPurchased: () => {
              kx(mm, null)
            },
            giftCta: xm && (0, Ox.jsx)(BK.h, {
              state: "gift" === nx ? xm.state : "needsRecipient",
              item: mm,
              price: (sx = mm, "superRank" === sx ? (0, Tx.y)(Date.now()).price : (0, uK.f)(sx)),
              busy: Ax,
              onAct: () => {
                Sx(mm)
              },
              onNeedRecipient: () => {
                Mm.current ? Mm.current.focus() : im.current ? im.current.open() : (Pm(je), mx())
              },
              highlight: hm === mm
            }),
            giftNote: am && nm(am),
            recipientInput: (0, Ox.jsx)(EK, {
              giftRecipient: ym,
              selfName: Km ? gm.getPlayerName() : "",
              inputRef: Mm,
              pickerRef: im
            }),
            onBuyForYourself: ym.clear,
            ownedPacks: Xx,
            startAsGift: "gift" === nx,
            highlightCta: hm === mm
          }, mm)
        })
      }
      var sx;
      "superRank" === Dm.kind && null !== gx.superRank && (dx = (0, Ox.jsx)(Lm.d, {
        ref: Bm,
        className: eQ()(rx, "StoreDetailView"),
        clearFoot: !0,
        children: (0, Ox.jsx)(ne, {
          state: gx.superRank.state,
          daysLeft: gx.superRankDaysLeft,
          wearer: Zx,
          mode: nx,
          giftName: Jx,
          busy: Ax,
          highlight: "superRank" === hm,
          purchaseError: dm,
          onBack: () => {
            Pm(je)
          },
          onChooseRecipient: () => {
            Pm(je), mx()
          },
          onAct: () => {
            Sx("superRank")
          }
        })
      }));
      const Gx = null === dx;
      if (Gx && !pm && lm(!0), !Gx && !pm) return (0, Ox.jsxs)(Ox.Fragment, {
        children: [Dx, dx]
      });
      const fx = (0, Ox.jsx)(UK.c, {
        selfName: Km ? gm.getPlayerName() : "",
        giftRecipient: ym,
        suggestionsVersion: null !== (xm = null === Gm || void 0 === Gm ? void 0 : Gm.seq) && void 0 !== xm ? xm : 0,
        pulseSignal: Gx ? km : 0,
        focusedSignalRef: Sm,
        disabled: Ax || !Km,
        self: Zm ? "menu" : "radio",
        onAskForName: mx
      });
      return (0, Ox.jsxs)(Ox.Fragment, {
        children: [Dx, dx, (0, Ox.jsx)(Lm.d, {
          className: rx,
          style: Gx ? void 0 : qe,
          children: (0, Ox.jsxs)("div", {
            ref: Em,
            className: "StoreScroller",
            onScroll: mm => {
              Gx && (jm.current = mm.currentTarget.scrollTop)
            },
            children: [(ux || Vm) && fx, !ux && !Vm && Gx && (0, Ox.jsx)(zm.h, {
              children: (0, Ox.jsx)("div", {
                className: eQ()("StoreBarControls", {
                  StoreCompact: tx
                }),
                children: fx
              })
            }), Gm && (0, Ox.jsxs)(bQ.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                fm(null)
              },
              children: [(0, Ox.jsx)(JK.d, {
                showSignal: Gm.seq
              }), oK.d, " ", nm("store:giftSent", {
                name: Gm.name
              })]
            }, Gm.seq), !Gm && dm && (0, Ox.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: nm(dm)
            }), bx && Vx.claimFailed, (0, Ox.jsx)(Cy, {
              layout: gx,
              hidden: !Gx,
              mountAtOnce: null !== Wm.current,
              bundleGift: "gift" === nx ? {
                recipientName: Jx,
                lookingUp: "pending" === ym.recipient.status,
                busy: Ax,
                onNeedRecipient: mx,
                onSent: mm => {
                  (0, Nm.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), ox({
                    name: mm,
                    cosmetics: ym.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, oK.u)(ax),
              busy: Ax,
              highlightItem: hm,
              onOpen: function(mm) {
                (0, Nm.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: mm
                }), Pm((0, mQ.h)(mm))
              },
              onAct: Sx,
              onNeedRecipient: mx,
              dailyDropTile: bx && Vx.tile,
              rankWearer: Zx,
              portrait: Px,
              memberCoresShown: "self" === nx && Am,
              dealPackCount: null !== (Qm = null === xx || void 0 === xx ? void 0 : xx.packs.length) && void 0 !== Qm ? Qm : 0,
              dealBanner: "self" === nx && null !== xx && (0, Ox.jsx)(le, {
                view: xx,
                highlight: hm,
                scrollSignal: wm,
                onScrolledIntoView: () => {
                  Im(0)
                }
              })
            }), Vx.reveal]
          })
        })]
      })
    }));
    var Re = Qm(13422),
      He = Qm(6393),
      mF = Qm(7129),
      xF = Qm(6599);
    var QF = Qm(3241),
      aF = Qm(3848),
      XF = Qm(1809),
      OF = Qm(6211),
      nF = Qm(4025),
      gF = Qm(4014);

    function YF(mm) {
      let {
        children: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)();
      return (0, Ox.jsxs)(nF.d, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, Ox.jsx)(gF.f, {
          label: (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(Rm.d, {
              name: "user-group"
            }), " ", Qm("socialBar:party")]
          })
        }), (0, Ox.jsx)(OF.b, {}), xm]
      })
    }
    var vF = Qm(6295),
      cF = Qm(3999),
      KF = Qm(6308),
      yF = Qm(4021),
      eF = Qm(3980),
      FF = Qm(3374),
      bF = Qm(4990),
      VF = Qm(3182),
      DF = Qm(3284),
      uF = Qm(2769),
      PF = Qm(6283),
      tF = Qm(6281),
      JF = Qm(4046),
      AF = Qm(1255),
      ZF = Qm(3974),
      kF = Qm(4035),
      oF = Qm(3966);

    function SF() {
      var mm;
      const {
        t: xm
      } = (0, cm.A)(), Qm = (0, Zx.d)(), {
        conversations: am = [],
        canStart: Xm = !1
      } = null !== (mm = (0, ZF.f)()) && void 0 !== mm ? mm : {};
      if (0 === am.length && !Xm || null !== Qm) return null;
      const Om = am.filter((mm => {
        let {
          isUnread: xm
        } = mm;
        return xm
      })).length;
      return (0, Ox.jsxs)(nF.d, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, Ox.jsx)(gF.f, {
          label: (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(Rm.d, {
              name: "comment-dots"
            }), " ", xm("conversation:messages")]
          }),
          meta: Om > 0 ? (0, Ox.jsx)(gF.b, {
            count: Om
          }) : void 0
        }), am.slice(0, 3).map((mm => (0, Ox.jsx)(kF.d, {
          conversation: mm,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, oF.e)({
              kind: "conversation",
              id: mm.id
            })
          }
        }, mm.id))), (0, Ox.jsx)(Cm._, {
          className: "SmallTextLight",
          onClick: () => {
            (0, oF.e)({
              kind: "list"
            })
          },
          children: xm("conversation:openMessages")
        })]
      })
    }

    function TF(mm) {
      OQ.d.removeFriendFromState(mm)
    }

    function rF(mm) {
      let {
        friends: xm,
        loading: Qm,
        followsLeader: am,
        showHiddenLocationWarning: Xm
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), {
        userContext: gm
      } = (0, Om.d)();
      return (0, Ox.jsxs)(nF.d, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, Ox.jsx)(gF.f, {
          label: (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(Rm.d, {
              name: uF.d
            }), " ", nm("socialBar:friends")]
          }),
          meta: (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(gF.b, {
              count: xm.length
            }), xm.length >= (0, sx.b)(gm.getPlayerRanks()) && (0, Ox.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: nm("socialBar:limitReached")
            })]
          })
        }), Xm && (0, Ox.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Ox.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Ox.jsx)(Rm.d, {
              name: "info-circle"
            })
          }), (0, Ox.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: nm("socialBar:locationIsHidden")
          })]
        }), Qm && (0, Ox.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Ox.jsx)(xx.c, {})
        }), !Qm && 0 === xm.length && (0, Ox.jsx)(yF.d, {
          icon: "user-plus",
          children: nm("socialBar:noFriends")
        }), !Qm && xm.length > 0 && (0, Ox.jsx)("div", {
          className: "PlayerRows",
          children: (0, Ox.jsx)(XY.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [xm],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: xm.map(((mm, Qm) => (0, Ox.jsx)(cF.f, {
              playerSocialPreview: mm,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: TF,
              zIndex: xm.length - Qm,
              children: (0, Ox.jsx)(cF.b, {
                friend: mm,
                followsLeader: am,
                analyticsSurface: "social_menu"
              })
            }, `${mm.name}_${mm.isError}`)))
          })
        })]
      })
    }
    var dF = Qm(6266);

    function sF(mm) {
      let {
        show: xm
      } = mm;
      return xm ? (0, Ox.jsx)(GF, {}) : null
    }

    function GF() {
      const {
        t: mm
      } = (0, cm.A)(), {
        followsLeader: xm,
        partyInformation: Qm
      } = (0, QF.k)(), {
        loading: Xm,
        friends: Om,
        requests: nm,
        invites: gm,
        sameNetwork: Ym
      } = (0, OQ.i)(), {
        hideSocialLocationFrom: Km
      } = (0, Fm.s)(["hideSocialLocationFrom"]), ym = AF.n && (0, sx.o)(Km), [em, bm] = (0, am.useState)(JF.k);
      (0, am.useEffect)((() => {
        (0, JF.e)()
      }), []);
      const Vm = (0, aF.i)(),
        Dm = nm.map((mm => mm.name)),
        {
          state: um,
          recentRequesters: Pm
        } = (0, FF.n)(),
        tm = new Map([...("loaded" === um.status ? um.recentPlayers : []).map((mm => [mm.preview.name, mm])), ...Pm.map((mm => [mm.name, mm]))]);
      return (0, Ox.jsx)(Lm.d, {
        children: (0, Ox.jsx)("div", {
          className: "SocialMenu",
          ref: Vm,
          children: (0, Ox.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, Ox.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, Ox.jsx)(YF, {
                children: !(0, dF.b)() && (0, Ox.jsx)(vF.e, {
                  title: mm("socialBar:inviteFriendsToParty"),
                  players: (0, vF.m)(Om, Qm),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, Ox.jsxs)(nF.d, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, Ox.jsx)(gF.f, {
                  label: (0, Ox.jsxs)(Ox.Fragment, {
                    children: [(0, Ox.jsx)(Rm.d, {
                      name: "user-plus"
                    }), " ", mm("socialBar:addFriend")]
                  })
                }), (0, Ox.jsx)(tF.d, {
                  analyticsValue: "social_menu"
                }), (0, Ox.jsx)(PF.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, Ox.jsx)(SF, {}), gm.length > 0 && (0, Ox.jsxs)(nF.d, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, Ox.jsx)(gF.f, {
                  label: (0, Ox.jsxs)(Ox.Fragment, {
                    children: [(0, Ox.jsx)(Rm.d, {
                      name: "bell"
                    }), " ", mm("socialBar:invites")]
                  }),
                  meta: (0, Ox.jsx)(gF.b, {
                    count: gm.length
                  })
                }), gm.map((xm => (0, Ox.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, Ox.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, Ox.jsx)(bF.c, {
                      invite: xm
                    })
                  }), (0, Ox.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, Ox.jsx)(bF.f, {
                      invite: xm
                    })
                  }), (0, Ox.jsx)(Cm.l, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, VF.c)(xm)
                    },
                    analyticsClick: (0, VF.f)(xm, !0, "social_menu"),
                    children: "playRequest" === xm.destination.kind ? mm("general:accept") : mm("general:join")
                  }), (0, Ox.jsx)(XF.g, {
                    tooltipInner: (0, Ox.jsx)(Ox.Fragment, {
                      children: mm("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, Ox.jsx)(Cm.g, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === em || void 0 === em ? void 0 : em.kind) && em.inviteId === xm.id,
                      onClick: () => {
                        OQ.d.declineInvite(xm.id)
                      },
                      analyticsClick: (0, VF.f)(xm, !1, "social_menu"),
                      children: (0, Ox.jsx)(Rm.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, xm.id)))]
              }), (0, Ox.jsxs)(nF.d, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, Ox.jsx)(gF.f, {
                  label: (0, Ox.jsxs)(Ox.Fragment, {
                    children: [(0, Ox.jsx)(Rm.d, {
                      name: uF.e
                    }), " ", mm("socialBar:requests")]
                  }),
                  meta: (0, Ox.jsxs)(Ox.Fragment, {
                    children: [(0, Ox.jsx)(gF.b, {
                      count: nm.length
                    }), nm.length === sx.s && (0, Ox.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: mm("socialBar:limitReached")
                    })]
                  })
                }), Xm && (0, Ox.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, Ox.jsx)(xx.c, {})
                }), !Xm && 0 === nm.length && (0, Ox.jsx)(yF.d, {
                  icon: "user-check",
                  children: mm("socialBar:noFriendRequests")
                }), !Xm && nm.length > 0 && (0, Ox.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, Ox.jsx)(XY.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [nm],
                    children: nm.map(((xm, Qm) => {
                      const am = tm.get(xm.name);
                      return (0, Ox.jsxs)(cF.f, {
                        playerSocialPreview: xm,
                        zIndex: nm.length - Qm,
                        padDefaultFocus: (0, JF.i)(em, xm.name, Qm),
                        status: am && (0, Ox.jsx)(eF.e, {
                          gameNameWithVariation: am.gameNameWithVariation,
                          isPrivateLobby: am.isPrivateLobby
                        }),
                        children: [(0, Ox.jsx)(XF.g, {
                          tooltipInner: (0, Ox.jsx)(Ox.Fragment, {
                            children: mm("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, Ox.jsx)(Cm.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              bm((0, JF.g)(Dm, Qm)), (0, DF.f)(xm.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Ox.jsx)(Rm.d, {
                              name: "check"
                            })
                          })
                        }), (0, Ox.jsx)(XF.g, {
                          tooltipInner: (0, Ox.jsx)(Ox.Fragment, {
                            children: mm("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, Ox.jsx)(Cm.g, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              bm((0, JF.g)(Dm, Qm)), (0, DF.f)(xm.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Ox.jsx)(Rm.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${xm.name}_${xm.isError}`)
                    }))
                  })
                })]
              }), (0, Ox.jsx)(eF.g, {}), AF.n && !Xm && Ym.length > 0 && (0, Ox.jsxs)(nF.d, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, Ox.jsx)(gF.f, {
                  label: (0, Ox.jsxs)(Ox.Fragment, {
                    children: [(0, Ox.jsx)(Rm.d, {
                      name: "wifi"
                    }), " ", mm("socialBar:sameNetwork")]
                  }),
                  meta: (0, Ox.jsx)(gF.b, {
                    count: Ym.length
                  })
                }), (0, Ox.jsx)(KF.e, {
                  players: Ym,
                  friends: Om,
                  followsLeader: xm
                })]
              })]
            }), (0, Ox.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, Ox.jsx)(rF, {
                friends: Om,
                loading: Xm,
                followsLeader: xm,
                showHiddenLocationWarning: ym
              })
            })]
          })
        })
      })
    }
    var fF = Qm(5416),
      hF = Qm(4054),
      UF = Qm(5370),
      NF = Qm(2067),
      wF = Qm(5355);
    let IF = null,
      EF = 0;
    var BF = Qm(39912),
      pF = Qm(1165),
      lF = Qm(6017);

    function MF(mm) {
      let {
        count: xm,
        claiming: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return 0 === xm ? null : (0, Ox.jsx)(Cm.l, {
        className: "SeasonPassClaimAllButton",
        loading: Qm,
        onClick: () => {
          Ln.b.claimAll().catch((mm => {
            console.error("Failed to claim all season pass rewards", mm)
          }))
        },
        children: am("seasonPass:claimAll", {
          count: xm
        })
      })
    }

    function iF(mm) {
      let {
        view: xm,
        claiming: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), {
        userContext: Xm
      } = (0, Om.d)(), {
        config: nm,
        state: gm,
        tier: Ym,
        xpIntoTier: Km,
        xpForNextTier: ym,
        placeholder: em
      } = xm, Fm = Date.now(), bm = (0, UF.o)(xm, Fm), Vm = Ym >= nm.tierCount, Dm = !em && bm && !Vm && ym > 0, um = ym > 0 && !Vm ? Math.min(100, Km / ym * 100) : 100, Pm = (0, UF.i)(xm, Fm);
      return (0, Ox.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Ox.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Ox.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Ox.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: am("seasonPass:titleSeason", {
                season: (0, Yy.G)(am, gm.seasonId)
              })
            }), (0, Ox.jsx)(XF.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Ox.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ox.jsx)("li", {
                  children: am("seasonPass:infoEarnXp", {
                    xp: BF.c
                  })
                }), (0, Ox.jsx)("li", {
                  children: am("seasonPass:infoTiers", {
                    xp: nm.xpPerTier,
                    tiers: nm.tierCount
                  })
                }), (0, Ox.jsx)("li", {
                  children: am("seasonPass:infoTracks")
                }), (0, Ox.jsx)("li", {
                  children: am("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Ox.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Ox.jsx)(Rm.d, {
              name: "hourglass"
            }), " ", bm ? am("seasonPass:endsIn", {
              time: (0, lF.c)((xm.endsAtMs - Fm) / 6e4)
            }) : (0, Yy.b)(xm.claimEndsAtMs, am, Fm)]
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Ox.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Ox.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: am("seasonPass:tier"),
              "aria-label": em ? void 0 : `${am("seasonPass:tier")} ${Ym}`,
              children: !em && Ym
            }), (0, Ox.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": em ? void 0 : Math.round(um),
              "aria-busy": em,
              children: [(0, Ox.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${um}%`
                }
              }), (0, Ox.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!em && Vm && am("seasonPass:passComplete"), Dm && am("seasonPass:xpProgress", {
                  xp: Km,
                  xpForNextTier: ym
                })]
              })]
            }), Dm && (0, Ox.jsxs)(Ox.Fragment, {
              children: [(0, Ox.jsx)(Rm.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Ox.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Ym + 1
              })]
            })]
          }), (0, Ox.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [bm && !Vm && Pm && (0, Ox.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Ox.jsx)(Rm.d, {
                name: "angles-up"
              }), " ", am("seasonPass:xpBoostActive", {
                multiplier: Pm.multiplier,
                time: (0, lF.c)(Math.ceil((Pm.endsAtMs - Fm) / 6e4))
              })]
            }), bm && !Vm && !Pm && (0, Ox.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: am("seasonPass:playToEarn")
            }), Xm.type === pF.b.ANONYMOUS && (0, Ox.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: am("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Ox.jsx)(MF, {
          count: xm.claimable.length,
          claiming: Qm
        })]
      })
    }
    var WF = Qm(6041),
      jF = Qm(5896),
      qF = Qm(39920),
      zF = Qm(39926),
      LF = Qm(39924);

    function CF(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: Xm
      } = (0, cm.A)(), {
        config: Om,
        state: nm
      } = xm, gm = Om.tierCount, Ym = (0, UF.o)(xm) ? (0, fF.i)(Om, nm.xp, gm) : null, [Km, ym] = (0, am.useState)(null), em = (0, am.useRef)(!0);
      if ((0, am.useEffect)((() => (em.current = !0, () => {
          em.current = !1
        })), []), null === Ym && null === Km) return null;
      return (0, Ox.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Ox.jsx)(XF.g, {
          tooltipInner: (0, Ox.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Qm(nm.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Ox.jsx)(Cm.l, {
            loading: null !== Km,
            onClick: () => {
              null !== Ym && null === Km && (async mm => {
                const xm = (0, fF.f)(Om, {
                  tier: gm,
                  track: nm.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, LF.d)(Qm, Xm.code, xm, gm, mm)) return;
                ym(mm);
                const am = await (0, LF.e)(gm, mm);
                em.current && ym(null), null !== am && da.i.showMessage({
                  translationKey: am
                })
              })(Ym)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${gm}:${Ym}`
            },
            children: (0, Ox.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Qm("seasonPass:unlockAll"), (0, Ox.jsx)("span", {
                children: "\xb7"
              }), (0, Ox.jsx)(rQ.j, {
                amount: null !== Ym && void 0 !== Ym ? Ym : Km
              })]
            })
          })
        })
      })
    }
    var RF = Qm(39931),
      HF = Qm(6098),
      mb = Qm(39562),
      xb = Qm(7817);
    const Qb = {
      display: "none"
    };

    function ab(mm) {
      const [xm, Qm] = (0, am.useState)({
        show: mm,
        key: 0,
        hiddenKeys: []
      });
      xm.show !== mm && Qm(mm ? {
        ...xm,
        show: mm
      } : {
        show: mm,
        key: xm.key + 1,
        hiddenKeys: [...xm.hiddenKeys, xm.key]
      });
      const Xm = xm.hiddenKeys.length > 0;
      return (0, am.useEffect)((() => {
        if (Xm) return (0, Xc.d)((() => {
          Qm((mm => ({
            ...mm,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Xm]), mm ? {
        keys: [...xm.hiddenKeys, xm.key],
        shownKey: xm.key
      } : {
        keys: xm.hiddenKeys,
        shownKey: null
      }
    }
    const Xb = {
        left: 1,
        right: 1
      },
      Ob = {
        left: 0,
        right: 0
      };

    function nb(mm) {
      var xm, Qm;
      let {
        view: Xm,
        claimingKeys: nm,
        hyperWaitingCount: gm,
        onClaim: Ym,
        hidden: Km = !1
      } = mm;
      const {
        t: ym
      } = (0, cm.A)(), em = (0, am.useRef)(null), Fm = (0, am.useRef)(null);
      (0, vy.c)(Fm);
      const {
        config: bm,
        tier: Vm,
        xpIntoTier: Dm,
        xpForNextTier: um,
        state: Pm
      } = Xm, tm = (0, Om.d)().userContext.getOwnedCosmeticPacks(), Jm = (0, UF.o)(Xm), Am = (0, zF.j)(Pm.hasHyperRank, Jm), Zm = (0, am.useRef)(!1);
      (0, am.useLayoutEffect)((() => {
        Xm.placeholder || (Zm.current = !1)
      }), [Xm.placeholder]);
      const km = null !== (xm = null === (Qm = Xm.claimable[0]) || void 0 === Qm ? void 0 : Qm.tier) && void 0 !== xm ? xm : Math.min(Vm + 1, bm.tierCount),
        {
          drawn: om,
          allDrawn: Sm,
          show: Tm,
          showAll: rm
        } = (0, xb.k)(bm.tierCount, gb, Km),
        dm = (0, am.useRef)(null);
      (0, am.useLayoutEffect)((() => {
        const mm = em.current;
        if (!Zm.current) {
          const xm = mm.querySelector(`[data-tier="${km}"]`).getBoundingClientRect(),
            Qm = mm.getBoundingClientRect();
          mm.scrollLeft += xm.left - Qm.left - .3 * mm.clientWidth, mm.scrollTop += xm.top - Qm.top - .3 * mm.clientHeight, dm.current = {
            left: mm.scrollLeft,
            top: mm.scrollTop
          }
        }
        Sm || Tm((0, xb.c)(mm, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [km, Xm.placeholder]), (0, am.useLayoutEffect)((() => {
        if (Sm) return;
        const mm = em.current;
        return (0, xb.g)(mm, (() => {
          Tm((0, xb.c)(mm, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Sm, Tm]), (0, mb.c)(em, {
        onWheel: () => {
          Zm.current = !0
        }
      });
      const sm = (0, HF.d)(),
        Gm = um > 0 ? Dm / um : 1;
      return (0, Ox.jsxs)("div", {
        className: eQ()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Pm.hasHyperRank
        }),
        style: Km ? Qb : void 0,
        children: [(0, Ox.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Ox.jsxs)("div", {
            className: eQ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Pm.hasHyperRank || Am
            }),
            ref: Fm,
            children: [(0, Ox.jsx)(jF.c, {
              track: "hyper",
              name: ym("seasonPass:hyperTrack"),
              locked: !Pm.hasHyperRank
            }), (0, Ox.jsx)(zF.c, {
              waitingCount: gm,
              hasHyperRank: Pm.hasHyperRank,
              accruing: Jm
            })]
          }), (0, Ox.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Ox.jsx)(jF.c, {
              track: "free",
              name: ym("seasonPass:freeTrack")
            })
          })]
        }), (0, Ox.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: em,
          ...sm,
          onPointerDown: mm => {
            Zm.current = !0, sm.onPointerDown(mm)
          },
          onScroll: mm => {
            const xm = dm.current,
              {
                scrollLeft: Qm,
                scrollTop: am
              } = mm.currentTarget;
            Sm || (null === xm || void 0 === xm ? void 0 : xm.left) === Qm && xm.top === am || rm()
          },
          children: (0, Ox.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [bm.tiers.map((mm => {
              const xm = mm.tier,
                Qm = function(mm, xm, Qm) {
                  if (mm <= xm) return "reached";
                  return Qm && mm === xm + 1 ? "earning" : "locked"
                }(xm, Vm, Jm),
                am = "earning" === Qm,
                Om = xm === bm.tierCount,
                gm = function(mm, xm, Qm, am, Xm) {
                  const Om = Math.max(0, Math.min(1, Xm));
                  if (mm < xm) return Xb;
                  const nm = am && xm < Qm;
                  return mm === xm ? nm ? {
                    left: 1,
                    right: Math.min(1, 2 * Om)
                  } : Xb : nm && mm === xm + 1 ? {
                    left: 0 === xm ? Om : Math.max(0, 2 * Om - 1),
                    right: 0
                  } : Ob
                }(xm, Vm, bm.tierCount, Jm, Gm);
              return (0, Ox.jsx)(Yb, {
                tierRewards: mm,
                final: Om,
                drawTiles: Om || xm >= om.from && xm <= om.to,
                nodeState: Qm,
                roadFillLeft: gm.left,
                roadFillRight: gm.right,
                progress: am ? Gm : 0,
                freeState: Xm.tileState({
                  tier: xm,
                  track: "free"
                }),
                hyperState: Xm.tileState({
                  tier: xm,
                  track: "hyper"
                }),
                freeClaiming: nm.has((0, UF.t)({
                  tier: xm,
                  track: "free"
                })),
                hyperClaiming: nm.has((0, UF.t)({
                  tier: xm,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Yy.h)(bm, {
                  tier: xm,
                  track: "free"
                }, tm),
                hyperOwnedSuperGems: (0, Yy.h)(bm, {
                  tier: xm,
                  track: "hyper"
                }, tm),
                hasHyperRank: Pm.hasHyperRank,
                onClaim: Ym
              }, xm)
            })), !Xm.placeholder && (0, Ox.jsx)(CF, {
              view: Xm
            })]
          })
        })]
      })
    }
    const gb = 2;
    const Yb = (0, am.memo)((function(mm) {
      let {
        tierRewards: xm,
        final: Qm,
        drawTiles: am,
        nodeState: Xm,
        roadFillLeft: Om,
        roadFillRight: nm,
        progress: gm,
        freeState: Ym,
        hyperState: cm,
        freeClaiming: Km,
        hyperClaiming: ym,
        freeOwnedSuperGems: em,
        hyperOwnedSuperGems: Fm,
        hasHyperRank: bm,
        onClaim: Vm
      } = mm;
      const {
        tier: Dm
      } = xm;
      return (0, Ox.jsxs)("div", {
        className: eQ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Qm
        }),
        "data-tier": Dm,
        children: [(0, Ox.jsx)(Kb, {
          tier: Dm,
          track: "hyper",
          reward: am ? xm.hyper : null,
          tileState: cm,
          claiming: ym,
          ownedSuperGems: Fm,
          hyperMark: cb(bm, cm),
          final: Qm,
          onClaim: Vm
        }), (0, Ox.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Ox.jsx)(vb, {
            side: "left",
            fill: Om
          }), (0, Ox.jsx)(vb, {
            side: "right",
            fill: nm
          }), (0, Ox.jsx)(RF.c, {
            tier: Dm,
            state: Xm,
            progress: gm
          })]
        }), (0, Ox.jsx)(Kb, {
          tier: Dm,
          track: "free",
          reward: am ? xm.free : null,
          tileState: Ym,
          claiming: Km,
          ownedSuperGems: em,
          hyperMark: null,
          final: Qm,
          onClaim: Vm
        })]
      })
    }));

    function vb(mm) {
      let {
        side: xm,
        fill: Qm
      } = mm;
      return (0, Ox.jsx)("span", {
        className: eQ()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === xm,
          SeasonPassTrackRoadRight: "right" === xm,
          SeasonPassTrackRoadFilled: Qm >= 1
        }),
        children: Qm > 0 && Qm < 1 && (0, Ox.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Qm
          }
        })
      })
    }

    function cb(mm, xm) {
      return mm ? null : "claimed" === xm ? "bolt" : "padlock"
    }

    function Kb(mm) {
      let {
        tier: xm,
        track: Qm,
        reward: am,
        tileState: Xm,
        claiming: Om,
        ownedSuperGems: nm,
        hyperMark: gm,
        final: Ym,
        onClaim: Km
      } = mm;
      const {
        t: ym
      } = (0, cm.A)();
      return am ? (0, Ox.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Qm}`,
        children: (0, Ox.jsx)(WF.h, {
          reward: am,
          tileState: Xm,
          track: Qm,
          size: "large",
          onClaim: () => {
            Km({
              tier: xm,
              track: Qm
            })
          },
          claiming: Om,
          hyperMark: gm,
          ownedSuperGems: nm,
          onPreview: () => {
            (0, qF.o)(am, {
              tier: xm,
              track: Qm
            })
          },
          children: Ym && (0, Ox.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: ym("seasonPass:finalReward")
          })
        })
      }) : (0, Ox.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Qm}`
      })
    }
    var yb = Qm(5425),
      eb = (Qm(39939), Qm(7789)),
      Fb = Qm(5862);

    function bb(mm, xm) {
      return null === mm ? {
        name: xm("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Vb(mm)
    }

    function Vb(mm) {
      var xm;
      return {
        name: null !== (xm = DK.e[mm].displayName) && void 0 !== xm ? xm : mm,
        previewUrl: (0, Fb.b)(mm)
      }
    }

    function Db(mm) {
      let {
        className: xm,
        onBeforeOpen: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, QQ.usePurchasesAllowed)() ? (0, Ox.jsxs)(Cm.l, {
        className: xm,
        onClick: () => {
          null === Qm || void 0 === Qm || Qm(), (0, mQ.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Ox.jsx)(Rm.d, {
          name: "gift"
        }), " ", am("store:sendGift")]
      }) : null
    }

    function ub(mm, xm, Qm) {
      let am = null;
      return null !== Qm && (am = Qm.unlocked[xm] ? 0 : mm.superGems - Qm.superGems), {
        pack: mm.pack,
        earnedBy: (0, Ox.jsx)(rQ.j, {
          amount: mm.superGems
        }),
        toGo: am
      }
    }

    function Pb(mm, xm) {
      (0, qF.l)((0, Ox.jsx)(tb, {
        prize: mm,
        accruing: xm
      }))
    }

    function tb(mm) {
      let {
        prize: {
          pack: xm,
          earnedBy: Qm,
          toGo: Xm,
          topPlaces: Om
        },
        accruing: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = null !== (0, Ln.c)() && nm, Km = bb(xm, gm), ym = (0, am.useMemo)((() => null === xm ? null : (0, Yy.j)(xm)), [xm]), em = function(mm, xm, Qm) {
        if (null === xm) return null;
        if (0 === xm) return mm("seasonPass:giftingUnlocked");
        return Qm ? mm("seasonPass:giftingPreviewLocked", {
          superGems: xm.toLocaleString()
        }) : mm("seasonPass:seasonOver")
      }(gm, Xm, Ym);
      return (0, Ox.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Ox.jsx)(Ue.c, {
          children: Km.name
        }), (0, Ox.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ox.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Qm
          }), (0, Ox.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Ox.jsx)(Rm.d, {
              name: "gift"
            }), gm("seasonPass:giftingTab")]
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== ym && (0, Ox.jsx)(qF.e, {
            outfit: ym
          }), null === ym && (0, Ox.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ox.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Km.previewUrl && (0, Ox.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Km.previewUrl,
                alt: "",
                draggable: !1
              }), null === Km.previewUrl && (0, Ox.jsx)(Rm.d, {
                name: "crown"
              })]
            })
          })]
        }), null === xm && (0, Ox.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: gm(Ym ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== xm && void 0 !== Om && (0, Ox.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Ox.jsx)(ey.c, {
            tier: DK.e[xm].tier
          }), gm(Ym ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: Om
          })]
        }), null !== em && (0, Ox.jsxs)("div", {
          className: eQ()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Xm
          }),
          children: [(0, Ox.jsx)(Rm.d, {
            name: 0 === Xm ? "check" : "lock"
          }), em]
        }), 0 !== Xm && Ym && (0, Ox.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Ox.jsx)(Db, {
            onBeforeOpen: qF.i
          })
        })]
      })
    }
    var Jb = Qm(6176);

    function Ab(mm) {
      let {
        config: xm,
        own: Qm,
        accruing: am,
        endsAtMs: Xm
      } = mm;
      const {
        t: Om,
        selectedLanguage: nm
      } = (0, cm.A)(), gm = (0, QQ.usePurchasesAllowed)(), Ym = (0, Jb.f)(am && gm), Km = Xm + 1743e5;
      let ym = Om("seasonPass:giftingExplainerText");
      if (!am && (0, wF.v)() < Km + 21e5) {
        const mm = (0, cm.f)(nm.code, "seasonPass:giftingOverResultsText", Km, {
          day: "numeric",
          month: "short"
        });
        ym = Om("seasonPass:giftingOverResultsText", {
          date: mm
        })
      } else am || (ym = Om("seasonPass:giftingOverText"));
      return (0, Ox.jsxs)(bQ.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Ox.jsxs)("div", {
          children: [(0, Ox.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Ox.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Om("seasonPass:giftingExplainerTitle")
            }), (0, Ox.jsx)(XF.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Ox.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ox.jsx)("li", {
                  children: Om(am ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, Ox.jsx)("li", {
                  children: Om("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Ox.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: ym
          })]
        }), (0, Ox.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [xm.tiers.map(((mm, xm) => (0, Ox.jsx)(Zb, {
            prize: ub(mm, xm, Qm),
            accruing: am
          }, mm.pack))), (0, Ox.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), xm.topPacks.map(((mm, xm) => {
            let {
              pack: Xm,
              places: nm
            } = mm;
            return (0, Ox.jsx)(Zb, {
              prize: {
                pack: Xm,
                earnedBy: Om("seasonPass:giftingTopPlaces", {
                  places: nm
                }),
                toGo: null !== Qm && void 0 !== Qm && Qm.topPacksOwned[xm] ? 0 : null,
                topPlaces: nm
              },
              accruing: am
            }, Xm)
          })), (0, Ox.jsx)(Zb, {
            prize: {
              pack: null,
              earnedBy: Om("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: am
          })]
        }), am && (0, Ox.jsx)(Db, {
          className: "SeasonGiftingExplainerCta"
        }), Ym && (0, Ox.jsx)(Jb.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function Zb(mm) {
      let {
        prize: xm,
        accruing: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = bb(xm.pack, am);
      return (0, Ox.jsxs)("button", {
        type: "button",
        className: eQ()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === xm.pack
        }),
        onClick: () => {
          Pb(xm, Qm)
        },
        children: [(0, Ox.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Xm.previewUrl && (0, Ox.jsx)("img", {
            src: Xm.previewUrl,
            alt: "",
            draggable: !1
          }), null === Xm.previewUrl && (0, Ox.jsx)(Rm.d, {
            name: "crown"
          })]
        }), (0, Ox.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Xm.name
        }), (0, Ox.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: xm.earnedBy
        })]
      })
    }
    Qm(39941);
    var kb = Qm(5016),
      ob = Qm(5412),
      Sb = Qm(3392);

    function Tb(mm) {
      var xm, Qm;
      let {
        leaderboard: am,
        config: Xm,
        accruing: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = (0, eb.d)(am), Km = (0, Fb.b)((0, kb.e)(Xm).pack), {
        userContext: ym
      } = (0, Om.d)(), em = (0, kb.n)(Xm.tiers, am.own.superGems, ym.playerHasRank("developer"), !0 === am.totalsForAll) ? am.own.superGems : null, Fm = Xm.tiers.length, bm = void 0 !== am.around && am.around.length > 0 ? am.around : null, Vm = null !== bm && bm[0].rank > (null !== (xm = null === (Qm = am.entries.at(-1)) || void 0 === Qm ? void 0 : Qm.rank) && void 0 !== xm ? xm : 0) + 1;
      return (0, Ox.jsxs)(bQ.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Ox.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: gm("seasonPass:giftingLeaderboard")
        }), 0 === am.entries.length && (0, Ox.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: gm(nm ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), am.entries.length > 0 && (0, Ox.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: am.entries.map((mm => (0, Ox.jsx)(rb, {
            entry: mm,
            totalsForAll: !0 === am.totalsForAll,
            config: Xm,
            accruing: nm,
            topPackUrl: Km,
            lastTier: Fm
          }, mm.player.name)))
        }), null !== bm && (0, Ox.jsxs)("div", {
          className: eQ()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === am.totalsForAll
          }),
          children: [Vm && (0, Ox.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, Ox.jsx)(Rm.d, {
              name: "ellipsis"
            })
          }), (0, Ox.jsx)("ol", {
            className: eQ()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Vm
            }),
            role: "list",
            children: bm.map((mm => (0, Ox.jsx)(rb, {
              entry: mm,
              totalsForAll: !0 === am.totalsForAll,
              config: Xm,
              accruing: nm,
              topPackUrl: Km,
              lastTier: Fm
            }, mm.player.name)))
          })]
        }), null === bm && null !== Ym && (0, Ox.jsxs)("div", {
          className: eQ()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === am.totalsForAll
          }),
          children: ["number" === typeof Ym && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Ym.toLocaleString()
            }), (0, Ox.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: gm("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Ym && (0, Ox.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: gm("seasonPass:giftingYou")
          }), "unranked" === Ym && (0, Ox.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: gm("seasonPass:giftingNotRanked", {
              places: ob.g.toLocaleString()
            })
          }), (0, Ox.jsx)(Gb, {
            superGems: em,
            lastTier: Fm
          })]
        })]
      })
    }

    function rb(mm) {
      let {
        entry: xm,
        totalsForAll: Qm,
        config: am,
        accruing: Xm,
        topPackUrl: Om,
        lastTier: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)();
      return (0, Ox.jsxs)("li", {
        className: eQ()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: xm.isOwn,
          SeasonGiftingRowTop: null !== xm.topPlace
        }),
        children: [(0, Ox.jsx)("span", {
          className: "SeasonGiftingRank",
          children: xm.rank.toLocaleString()
        }), (0, Ox.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Ox.jsx)(Sb.f, {
            playerSocialPreview: {
              ...xm.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Qm && (0, Ox.jsx)(sb, {
          topPlace: xm.topPlace,
          config: am,
          accruing: Xm
        }), !Qm && (0, Ox.jsxs)(Ox.Fragment, {
          children: [1 === xm.topPlace && (0, Ox.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: gm("seasonPass:giftingWinsCharacter"),
            "aria-label": gm("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, Ox.jsx)(Rm.d, {
              name: "crown"
            })
          }), null !== xm.topPlace && null !== Om && (0, Ox.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Om,
            alt: gm("seasonPass:giftingWinsCape"),
            title: gm("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, Ox.jsx)(Gb, {
          superGems: xm.superGems,
          lastTier: nm
        })]
      })
    }
    const db = {
      seasonGifting1GiftBot: "robot"
    };

    function sb(mm) {
      let {
        topPlace: xm,
        config: Qm,
        accruing: am
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), nm = (0, Om.d)().userContext.getOwnedCosmeticPacks();
      if (null === xm) return null;
      const gm = [];
      1 === xm && gm.push({
        key: "ultra",
        name: Xm("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Xm("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Ym = [...Qm.topPacks].sort(((mm, xm) => mm.places - xm.places));
      for (const {
          pack: Om,
          places: cm
        }
        of Ym)
        if (xm <= cm) {
          var Km;
          const mm = Vb(Om);
          gm.push({
            key: Om,
            name: mm.name,
            previewUrl: mm.previewUrl,
            icon: null !== (Km = db[Om]) && void 0 !== Km ? Km : null,
            prize: {
              pack: Om,
              earnedBy: Xm("seasonPass:giftingTopPlaces", {
                places: cm
              }),
              toGo: nm.includes(Om) ? 0 : null,
              topPlaces: cm
            }
          })
        } return (0, Ox.jsx)(Ox.Fragment, {
        children: gm.map((mm => {
          let {
            key: xm,
            name: Qm,
            previewUrl: Xm,
            icon: Om,
            prize: nm
          } = mm;
          return (0, Ox.jsxs)("button", {
            type: "button",
            className: eQ()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Om
            }),
            title: Qm,
            "aria-label": Qm,
            onClick: () => {
              Pb(nm, am)
            },
            children: [null !== Om && (0, Ox.jsx)(Rm.d, {
              name: Om
            }), null === Om && null !== Xm && (0, Ox.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Xm,
              alt: "",
              draggable: !1
            })]
          }, xm)
        }))
      })
    }

    function Gb(mm) {
      let {
        superGems: xm,
        lastTier: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return null === xm ? (0, Ox.jsx)(XF.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: am("seasonPass:giftingTotalsHidden", {
          tier: Qm
        })
      }) : (0, Ox.jsx)(rQ.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: xm
      })
    }

    function fb(mm) {
      var xm, Qm;
      let {
        config: Xm,
        own: Om,
        accruing: nm
      } = mm;
      const {
        t: gm
      } = (0, cm.A)(), Ym = null !== (xm = null === Om || void 0 === Om ? void 0 : Om.superGems) && void 0 !== xm ? xm : 0, Km = null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.unlocked) && void 0 !== Qm ? Qm : [], ym = Xm.tiers[Xm.tiers.length - 1], em = null !== Om && Km.every(Boolean), Fm = Math.min((0, kb.c)(Xm.tiers, Ym), Xm.tiers.length - 1);
      return (0, Ox.jsxs)(bQ.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Ox.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Ox.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: gm("seasonPass:giftingYourGifts")
          }), em && nm && (0, Ox.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: gm("seasonPass:giftingAllUnlocked")
          }), !nm && (0, Ox.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: gm("seasonPass:seasonOver")
          })]
        }), null !== Om && (0, Ox.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": gm("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": ym.superGems,
          "aria-valuenow": Math.min(Ym, ym.superGems),
          "aria-valuetext": gm("seasonPass:giftingTotalA11y", {
            superGems: Ym.toLocaleString()
          })
        }), (0, Ox.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Xm.tiers.map(((mm, xm) => {
            const Qm = Vb(mm.pack),
              cm = (0, eb.b)(Xm.tiers, xm, Ym);
            return (0, Ox.jsxs)(am.Fragment, {
              children: [(0, Ox.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Ox.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * cm + "%"
                  }
                }), null !== Om && xm === Fm && (0, Ox.jsx)(bQ.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": cm
                  },
                  children: (0, Ox.jsx)(rQ.j, {
                    amount: Ym
                  })
                })]
              }), (0, Ox.jsxs)("button", {
                type: "button",
                className: eQ()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Km[xm]
                }),
                onClick: () => {
                  Pb(ub(mm, xm, Om), nm)
                },
                children: [(0, Ox.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Ox.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: gm("seasonPass:previewTier", {
                      tier: xm + 1
                    })
                  }), null !== Qm.previewUrl && (0, Ox.jsx)("img", {
                    src: Qm.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Km[xm] && (0, Ox.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: gm("seasonPass:giftingUnlocked"),
                    children: (0, Ox.jsx)(Rm.d, {
                      name: "check"
                    })
                  })]
                }), (0, Ox.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Qm.name
                }), (0, Ox.jsx)(rQ.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: mm.superGems
                })]
              })]
            }, mm.pack)
          }))
        })]
      })
    }

    function hb(mm) {
      let {
        message: xm,
        onRetry: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Ox.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Ox.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: xm
        }), (0, Ox.jsx)(Cm.f, {
          className: "SeasonPassScreenRetry",
          onClick: Qm,
          children: am("seasonPass:retry")
        })]
      })
    }
    var Ub = Qm(7791);

    function Nb(mm) {
      let {
        seasonId: xm,
        config: Qm,
        accruing: am,
        endsAtMs: Xm
      } = mm;
      const {
        t: nm
      } = (0, cm.A)(), {
        state: gm,
        retry: Ym
      } = (0, Ub.c)(xm, !0), Km = (0, Om.d)().userContext.getOwnedCosmeticPacks(), ym = "loaded" === gm.status ? {
        superGems: gm.leaderboard.own.superGems,
        unlocked: (0, eb.f)(Qm.tiers, gm.leaderboard.own.superGems, Km),
        topPacksOwned: Qm.topPacks.map((mm => {
          let {
            pack: xm
          } = mm;
          return Km.includes(xm)
        }))
      } : null;
      return (0, Ox.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Ox.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === gm.status && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(fb, {
              config: Qm,
              own: null,
              accruing: am
            }), (0, Ox.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Ox.jsx)(xx.c, {})
            })]
          }), "error" === gm.status && (0, Ox.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ox.jsx)(hb, {
              message: nm("seasonPass:errorLoadGifting"),
              onRetry: Ym
            })
          }), "loaded" === gm.status && null !== ym && (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(fb, {
              config: Qm,
              own: ym,
              accruing: am
            }), (0, Ox.jsx)(Tb, {
              leaderboard: gm.leaderboard,
              config: Qm,
              accruing: am
            })]
          })]
        }), (0, Ox.jsx)(Ab, {
          config: Qm,
          own: ym,
          accruing: am,
          endsAtMs: Xm
        })]
      })
    }
    var wb = Qm(11161);

    function Ib(mm) {
      let {
        show: xm
      } = mm;
      const {
        keys: Qm,
        shownKey: am
      } = ab(xm);
      return (0, Ox.jsx)(Ox.Fragment, {
        children: Qm.map((mm => (0, Ox.jsx)(Eb, {
          show: mm === am
        }, mm)))
      })
    }

    function Eb(mm) {
      let {
        show: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), Xm = (0, Ln.i)();
      (0, am.useEffect)((() => xm ? qF.i : void 0), [xm]);
      const [nm, gm] = (0, hF.d)(xm, (mm => {
        (0, Nm.reportAnalyticsClick)({
          id: "season_pass.open",
          value: mm
        })
      })), {
        userContext: Ym
      } = (0, Om.d)(), Km = "loaded" === Xm.status ? Xm.view : "noSeason" === Xm.status ? null : function(mm) {
        var xm;
        let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const am = (0, wF.v)(Qm),
          Xm = (0, NF.h)(am);
        if (null === Xm) return null;
        if ((null === (xm = IF) || void 0 === xm ? void 0 : xm.config) !== Xm || IF.state.hasHyperRank !== mm || EF !== (0, wF.f)()) {
          EF = (0, wF.f)();
          const xm = {
            seasonId: Xm.seasonId,
            seasonNumber: Xm.seasonNumber,
            xp: 0,
            endsInMs: Xm.endsAtMs - am,
            claimEndsInMs: Xm.endsAtMs + Xm.claimGraceMs - am,
            hasHyperRank: mm,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          IF = {
            ...(0, UF.e)(Xm, xm, Qm),
            claimable: [],
            placeholder: !0
          }
        }
        return IF
      }(Ym.getPlayerRanks().includes("hyper"));
      return (0, Ox.jsxs)(Lm.d, {
        className: "SeasonPassScreen",
        style: xm ? void 0 : Qb,
        bleed: !0,
        children: [null === Km && "loading" === Xm.status && (0, Ox.jsx)(xx.c, {}), null === Km && "error" === Xm.status && (0, Ox.jsx)(Bb, {}), "noSeason" === Xm.status && (0, Ox.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Ox.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Yy.e)(Qm)
          })
        }), null !== Km && (0, Ox.jsx)(lb, {
          show: xm,
          view: Km,
          claimingKeys: "loaded" === Xm.status ? Xm.claimingKeys : pb,
          loadFailed: "error" === Xm.status,
          tab: nm,
          onTabChange: gm
        })]
      })
    }

    function Bb() {
      const {
        t: mm
      } = (0, cm.A)();
      return (0, Ox.jsx)(hb, {
        message: mm("seasonPass:errorLoad"),
        onRetry: () => {
          Ln.b.retry()
        }
      })
    }
    const pb = new Set;

    function lb(mm) {
      let {
        show: xm,
        view: Qm,
        claimingKeys: Xm,
        loadFailed: Om,
        tab: nm,
        onTabChange: gm
      } = mm;
      const {
        t: Ym
      } = (0, cm.A)(), Km = Qm.config.gifting, ym = null !== Km && "gifting" === nm, em = (0, UF.f)(Qm), Fm = Xm.size > 0, bm = (0, yb.v)(), Vm = (0, am.useRef)({
        view: Qm,
        itemsEnabled: bm
      });
      Vm.current = {
        view: Qm,
        itemsEnabled: bm
      };
      const Dm = (0, am.useCallback)((mm => {
          const {
            view: xm,
            itemsEnabled: Qm
          } = Vm.current, am = (0, fF.f)(xm.config, mm);
          null !== am && (0, UF.s)(am, xm, Qm) ? (0, qF.o)(am, mm) : function(mm) {
            Ln.b.claim(mm).catch((mm => {
              console.error("Failed to claim season pass reward", mm)
            }))
          }(mm)
        }), []),
        {
          body: um,
          pageTabs: Pm
        } = (0, am.useContext)(zm.l);
      (0, wb.e)(um, xm && null !== Km && Pm, (mm => {
        gm(1 === mm ? "gifting" : "pass")
      }));
      const {
        keys: tm,
        shownKey: Jm
      } = ab(!ym && !Om);
      return (0, Ox.jsxs)("div", {
        className: eQ()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: ym,
          SeasonPassScreenPlaceholder: Qm.placeholder
        }),
        children: [(0, Ox.jsx)(iF, {
          view: Qm,
          claiming: Fm
        }), xm && null !== Km && !Pm && (0, Ox.jsx)(yc.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Ym("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Ym("seasonPass:giftingTab")
          }],
          value: nm,
          ariaLabel: Ym("seasonPass:title"),
          onChange: gm,
          swipeable: !0
        }), ym && (0, Ox.jsx)(Nb, {
          seasonId: Qm.state.seasonId,
          config: Km,
          accruing: (0, UF.o)(Qm),
          endsAtMs: Qm.config.endsAtMs
        }, Qm.state.seasonId), !ym && Om && (0, Ox.jsx)(Bb, {}), tm.map((mm => {
          const Om = !xm || mm !== Jm;
          return (0, Ox.jsxs)(am.Fragment, {
            children: [(0, Ox.jsx)(nb, {
              view: Qm,
              claimingKeys: Xm,
              hyperWaitingCount: em,
              onClaim: Dm,
              hidden: Om
            }), (0, Ox.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Om ? Qb : void 0,
              children: [(0, Ox.jsx)(MF, {
                count: Qm.claimable.length,
                claiming: Fm
              }), (0, Ox.jsx)(zF.c, {
                waitingCount: em,
                hasHyperRank: Qm.state.hasHyperRank,
                accruing: (0, UF.o)(Qm)
              })]
            })]
          }, mm)
        }))]
      })
    }
    var Mb = Qm(5517);

    function ib() {
      return (0, Ox.jsx)(Mb.i, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Wb = Qm(1534);

    function jb(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Qm => (0, Ox.jsxs)(Ox.Fragment, {
        children: [(0, Ox.jsx)("span", {
          className: Qm,
          children: mm
        }), xm]
      })
    }

    function qb(mm) {
      return (0, Vm.x)((0, Vm.D)(mm))
    }

    function zb() {
      const {
        t: mm
      } = (0, cm.A)(), {
        gameState: xm
      } = (0, Fm.s)(["gameState"]), Qm = (0, Ln.l)(), am = qc(), Xm = !!(0, gm.j)("canCustomiseChar"), Om = (0, Cc.c)(), nm = "inGame" === xm, Km = mm => () => {
        bm.d.openPage(mm)
      }, ym = [{
        key: qb(um.r.SETTINGS),
        page: um.r.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: mm("general:settings"),
        name: jb(mm("general:settings")),
        open: Km(um.r.SETTINGS),
        Shown: null
      }];
      if (nm && !Xm || ym.push({
          key: qb(um.r.CUSTOMISATION),
          page: um.r.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: mm("general:customize"),
          name: jb(mm("general:customize")),
          open: Km(um.r.CUSTOMISATION),
          Shown: null
        }), Ym.featureFlags.useSocialFeatures && ym.push({
          key: qb(um.r.SOCIAL),
          page: um.r.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: mm("socialBar:social"),
          name: jb(mm("socialBar:social"), (0, Ox.jsx)(yK.e, {})),
          open: () => {
            (0, Nm.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), bm.d.openPage(um.r.SOCIAL)
          },
          Shown: null
        }), Qm) {
        const xm = null !== Qm.gifting;
        ym.push({
          key: qb(um.r.SEASON_PASS),
          page: um.r.SEASON_PASS,
          seasonPassTab: xm ? "pass" : null,
          icon: "ticket-perforated",
          title: mm("seasonPass:title"),
          name: jb(mm("seasonPass:title")),
          open: () => {
            (0, hF.c)("menuTab")
          },
          Shown: null
        }), xm && ym.push({
          key: `${qb(um.r.SEASON_PASS)}_gifting`,
          page: um.r.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: mm("seasonPass:giftingTab"),
          name: jb(mm("seasonPass:giftingTab")),
          open: () => {
            (0, hF.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Pc) {
        const {
          Label: mm,
          Shown: xm
        } = Pc;
        ym.push({
          key: qb(um.H),
          page: um.H,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: xm => (0, Ox.jsx)(mm, {
            nameClassName: xm
          }),
          open: Km(um.H),
          Shown: xm
        })
      }
      return am.shown && ym.push({
        key: qb(um.r.COSMETIC_SHOP),
        page: um.r.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: mm("store:title"),
        name: jb(mm("store:title"), (0, Ox.jsx)(zc, {
          badge: am.badge
        })),
        open: Km(um.r.COSMETIC_SHOP),
        Shown: null
      }), Om && ym.push({
        key: qb(um.r.LOBBY_LEADERBOARD),
        page: um.r.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: Lc.i.icon,
        title: mm("general:lobby"),
        name: jb(mm("general:lobby")),
        open: Lc.i.open,
        Shown: null
      }), ym
    }

    function Lb(mm) {
      let {
        entry: xm,
        children: Qm
      } = mm;
      const {
        Shown: am
      } = xm;
      return null === am ? (0, Ox.jsx)(Ox.Fragment, {
        children: Qm
      }) : (0, Ox.jsx)(am, {
        children: Qm
      })
    }

    function Cb(mm, xm, Qm) {
      return mm.page === xm && (null === mm.seasonPassTab || mm.seasonPassTab === Qm)
    }
    var Rb = Qm(1391);
    const Hb = ["full", "named", "compact", "icons"];

    function mV(mm) {
      var xm;
      let {
        entry: Qm,
        open: am,
        joined: Xm,
        inGame: Om
      } = mm;
      const nm = {
          ...Om ? {
            role: "button"
          } : (0, Cm.ib)({
            focusOnClick: !1
          }),
          ...Wb.f
        },
        gm = (0, Av.e)((mm => {
          (0, Cm.db)(mm.currentTarget), am || Qm.open()
        }), "pointerup");
      return (0, Ox.jsxs)("div", {
        ...nm,
        ...(0, Nm.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Qm.key
        }, am),
        onPointerDown: mm => {
          nm.onPointerDown(mm), gm.onPointerDown(mm)
        },
        onPointerUp: mm => {
          nm.onPointerUp(mm), gm.onPointerUp(mm)
        },
        onClick: gm.onClick,
        title: null !== (xm = Qm.title) && void 0 !== xm ? xm : void 0,
        "aria-current": am ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": am ? "true" : void 0,
        className: eQ()("MenuPageTab", {
          MenuPageTabOpen: am,
          MenuPageTabJoined: Xm
        }),
        children: [(0, Ox.jsx)(Rm.d, {
          name: Qm.icon,
          fixedWidth: !0
        }), Qm.name("MenuPageTabName")]
      })
    }

    function xV(mm) {
      let {
        page: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        gameState: Xm
      } = (0, Fm.s)(["gameState"]), Om = zb(), nm = (0, hF.g)(), [gm, Ym] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(null);
      ! function(mm, xm) {
        (0, am.useLayoutEffect)((() => {
          if (!mm || !xm) return;
          const Qm = mm.parentElement,
            am = () => xm.offsetWidth <= mm.clientWidth + 1,
            Xm = new ResizeObserver((() => {
              var mm;
              if ((0, Rb.v)(window.innerWidth, window.innerHeight)) return void(Qm.dataset.pageTabs = "dropdown");
              let xm = Hb.indexOf(null !== (mm = Qm.dataset.pageTabs) && void 0 !== mm ? mm : "");
              if (-1 === xm && (xm = void 0 === Qm.dataset.pageTabs ? 0 : Hb.length - 1, Qm.dataset.pageTabs = Hb[xm]), am()) {
                for (; xm > 0; xm--)
                  if (Qm.dataset.pageTabs = Hb[xm - 1], !am()) return void(Qm.dataset.pageTabs = Hb[xm])
              } else {
                for (xm++; xm < Hb.length; xm++)
                  if (Qm.dataset.pageTabs = Hb[xm], am()) return;
                Qm.dataset.pageTabs = "dropdown"
              }
            }));
          Xm.observe(Qm), Xm.observe(mm), Xm.observe(xm);
          for (const xm of Qm.children)
            if (xm !== mm) {
              Xm.observe(xm);
              for (const mm of xm.children) Xm.observe(mm)
            } return () => {
            Xm.disconnect(), delete Qm.dataset.pageTabs
          }
        }), [mm, xm])
      }(gm, Km);
      const em = "inGame" === Xm;
      return (0, Ox.jsx)("div", {
        ref: Ym,
        className: "MenuPageTabs",
        children: (0, Ox.jsx)("div", {
          ref: ym,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Qm("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Om.map(((mm, Qm) => (0, Ox.jsx)(Lb, {
            entry: mm,
            children: (0, Ox.jsx)(mV, {
              entry: mm,
              open: Cb(mm, xm, nm),
              joined: Qm > 0 && Om[Qm - 1].page === mm.page,
              inGame: em
            })
          }, mm.key)))
        })
      })
    }
    var QV = Qm(2162);

    function aV(mm) {
      let {
        entryKey: xm,
        onCount: Qm
      } = mm;
      return (0, am.useEffect)((() => (Qm(xm, 1), () => {
        Qm(xm, -1)
      })), [xm, Qm]), null
    }

    function XV(mm) {
      let {
        entry: xm,
        onTouchPick: Qm
      } = mm;
      const am = (0, Av.e)((() => {
        Qm(xm)
      }), "pointerup");
      return (0, Ox.jsxs)("div", {
        ...Wb.f,
        onPointerDown: mm => {
          Wb.f.onPointerDown(mm), am.onPointerDown(mm)
        },
        onPointerUp: mm => {
          Wb.f.onPointerUp(mm), am.onPointerUp(mm)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, Ox.jsx)(Rm.d, {
          name: xm.icon,
          fixedWidth: !0
        }), xm.name("MenuPageTabsDropdownRowName")]
      })
    }

    function OV(mm) {
      var xm, Qm;
      let {
        page: Xm
      } = mm;
      const {
        t: Om
      } = (0, cm.A)(), {
        gameState: nm
      } = (0, Fm.s)(["gameState"]), gm = zb(), Ym = (0, hF.g)(), Km = (0, am.useRef)(null), [ym, em] = (0, am.useState)((() => new Map)), bm = (0, am.useCallback)(((mm, xm) => {
        em((Qm => {
          var am;
          return new Map(Qm).set(mm, (null !== (am = Qm.get(mm)) && void 0 !== am ? am : 0) + xm)
        }))
      }), []);
      (0, am.useEffect)((() => {
        const mm = Km.current;
        return (0, QV.d)((() => (0, QV.v)() && (0, Ya.f)(mm)))
      }), []), (0, am.useEffect)((() => {
        const mm = Km.current,
          xm = new ResizeObserver((xm => {
            let [Qm] = xm;
            0 === Qm.contentRect.height && (0, Ya.f)(mm)
          }));
        return xm.observe(mm), () => {
          xm.disconnect()
        }
      }), []);
      const Vm = gm.filter((mm => null !== mm.Shown)),
        Dm = gm.filter((mm => {
          var xm;
          return null === mm.Shown || (null !== (xm = ym.get(mm.key)) && void 0 !== xm ? xm : 0) > 0
        })),
        um = gm.find((mm => Cb(mm, Xm, Ym))),
        Pm = mm => {
          mm !== um && ((0, Nm.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: mm.key
          }), mm.open())
        },
        tm = mm => {
          (0, Ya.f)(Km.current), Pm(mm)
        };
      return (0, Ox.jsxs)("div", {
        ref: Km,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: mm => {
          (0, Cm.db)(mm.currentTarget)
        },
        children: [Vm.map((mm => (0, Ox.jsx)(Lb, {
          entry: mm,
          children: (0, Ox.jsx)(aV, {
            entryKey: mm.key,
            onCount: bm
          })
        }, mm.key))), (0, Ox.jsx)(Ya.c, {
          options: Dm.map((mm => ({
            value: mm.key,
            label: (0, Ox.jsx)(XV, {
              entry: mm,
              onTouchPick: tm
            })
          }))),
          value: null !== (xm = null === um || void 0 === um ? void 0 : um.key) && void 0 !== xm ? xm : "",
          label: (0, Ox.jsxs)(Ox.Fragment, {
            children: [(0, Ox.jsx)(Rm.d, {
              name: null !== (Qm = null === um || void 0 === um ? void 0 : um.icon) && void 0 !== Qm ? Qm : "layer-group",
              fixedWidth: !0
            }), (0, Ox.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === um || void 0 === um ? void 0 : um.name("MenuPageTabsDropdownName"), void 0 === um && (0, Ox.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Om("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== nm,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: mm => {
            const xm = Dm.find((xm => xm.key === mm.value));
            Pm(xm)
          }
        })]
      })
    }
    var nV = Qm(39947),
      gV = Qm(4907),
      YV = Qm(39953),
      vV = Qm(39955),
      cV = Qm(39960),
      KV = Qm(1363);
    const yV = (0, am.lazy)((() => Promise.all([Qm.e(149), Qm.e(271), Qm.e(272), Qm.e(151)]).then((() => Qm(42896))).then((mm => ({
      default: mm.CodeEditor
    })))));

    function eV() {
      bm.d.openPage(um.r.WORLD_CODE)
    }

    function FV() {
      null === bm.d.topDialog() ? bm.d.close() : bm.d.closePage(um.r.WORLD_CODE)
    }
    const bV = (0, am.memo)((function(mm) {
        let {
          show: xm
        } = mm;
        const {
          gameState: Qm
        } = (0, Fm.s)(["gameState"]);
        return "inGame" === Qm && (0, Ox.jsx)(am.Suspense, {
          fallback: null,
          children: (0, Ox.jsx)(yV, {
            show: xm,
            onOpen: eV,
            onClose: FV,
            isLobbyCode: !0
          })
        })
      })),
      VV = (0, Dc.d)() ? (0, am.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(354), Qm.e(355)]).then((() => Qm(44972))))) : null,
      DV = (0, am.memo)((function() {
        const {
          t: mm
        } = (0, cm.A)(), {
          gameState: xm,
          crosshairGameView: Qm,
          everythingMenuOverLoadingScreen: nm,
          worldPanelHud: gm
        } = (0, Fm.s)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Km = (0, nV.c)("legacyNavigationBar"), ym = (0, bm.m)(), em = (0, KV.d)(ym), Dm = (0, Vm.C)(em), Pm = (0, Vm.u)(em), Jm = (0, Vm.q)(ym), Am = (0, Vm.j)(ym), Zm = "inGame" === xm, km = (0, QQ.usePurchasesAllowed)(), [om, Sm] = (0, am.useState)(null), Tm = (0, am.useRef)(null), rm = (0, Vm.o)(ym, um.r.CUSTOMISATION);
        (0, am.useEffect)((() => {
          rm && (0, Nm.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, gV.f)()
          })
        }), [rm]), (0, am.useEffect)((() => {
          !Am && Fm.e.get("everythingMenuOverLoadingScreen") && Fm.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Am]);
        const dm = Dm === um.r.SHOP,
          sm = (0, am.useRef)(null),
          Gm = (0, am.useCallback)((() => null !== sm.current && (0, Re.f)(sm.current)), []);
        (0, am.useEffect)((() => bm.d.registerStepBack(Gm)), [Gm]);
        const fm = Am && !Qm && null === (0, Vm.J)(ym),
          hm = function(mm) {
            const {
              userContext: xm
            } = (0, Om.d)(), Qm = hc("menuAdForRanks", xm !== vx.NULL_USER_CONTEXT ? (0, mF.h)(xm.getPlayerRanks()) : null, !0), am = !(0, Ym.isMobileApp)() && (0, xF.m)() && Qm;
            return {
              shown: Nc(mm, am) && mm,
              mountsAd: am
            }
          }(fm && Dm !== um.r.COSMETIC_SHOP && Dm !== um.r.WORLD_CODE),
          Um = !Zm,
          wm = fm && Um;
        let Im = Um || Dm === um.H ? "1" : "0.85";
        null !== gm && (Im = "0"), (0, am.useLayoutEffect)((() => {
          if (wm) return Fm.e.set({
            menuCoversPage: !0
          }), () => {
            Fm.e.set({
              menuCoversPage: !1
            })
          }
        }), [wm]), (0, vV.b)("EverythingMenuShown", fm), (0, vV.b)("EverythingMenuCoversPage", wm);
        const Em = (0, am.useRef)(null),
          Bm = fm && Zm;
        (0, YV.f)(Em, Bm && Pm, ".PauseMenuLeave", "leave"), (0, YV.f)(Em, Bm, ".EverythingMenuBody", "menu");
        const pm = null !== Dm && !dm,
          lm = pm && Dm !== um.r.WORLD_CODE && Km,
          [Mm, im] = (0, am.useState)(null),
          [Wm, jm] = (0, am.useState)(null),
          qm = (0, am.useMemo)((() => ({
            page: Mm,
            tabs: Wm,
            body: sm,
            pageTabs: lm
          })), [Mm, Wm, lm]),
          [Lm, Rm] = (0, am.useState)(0),
          mx = Lm > 0;
        (0, YV.f)(Em, Bm && pm, mx ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const xx = (0, Ox.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: jm
          }),
          Qx = (0, Ox.jsx)("div", {
            className: eQ()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== om,
              EverythingMenuCloseButtonInBar: pm
            }),
            "data-click-sound": "on",
            onClick: () => {
              bm.d.closeTop()
            },
            children: (0, Ox.jsx)(Cm.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === om
            })
          });
        return (0, Ox.jsx)(xg.d, {
          showing: Am,
          globallyUniqueKey: fO.b,
          alwaysMountChildren: !0,
          keepsMovement: dm,
          doGameplayStartStopOnShow: Zm && Dm !== um.r.WORLD_CODE,
          children: (0, Ox.jsx)(ag.c, {
            className: eQ()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: nm,
              EverythingMenuWorldTouchControl: "touchControls" === gm
            }),
            show: fm,
            children: (0, Ox.jsx)(Qg.e, {
              close: () => {
                bm.d.back()
              },
              escDoesExit: Dm !== um.r.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== om ? iv : void 0,
              closeOnPressBackground: jv,
              children: (0, Ox.jsxs)("div", {
                className: eQ()("EverythingMenu", {
                  EverythingMenuWithBar: pm && !mx,
                  EverythingMenuWithAd: hm.shown
                }),
                ref: Em,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Im
                },
                children: [(null !== Dm && !pm || Pm && !Zm) && null === om && Qx, null !== Dm && null !== om && (0, Xm.createPortal)(Qx, om), (0, Ox.jsx)("div", {
                  ref: sm,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, Ox.jsx)(zm.l.Provider, {
                    value: qm,
                    children: (0, Ox.jsxs)(zm.d.Provider, {
                      value: Rm,
                      children: [(Jm || Zm) && (0, Ox.jsx)(bK, {
                        open: Jm,
                        show: Pm
                      }), (0, Ox.jsx)(In, {
                        show: Dm === um.r.SETTINGS
                      }), (0, Ox.jsx)(mg, {
                        show: Dm === um.r.CUSTOMISATION
                      }), (0, Ox.jsx)(Fv.Provider, {
                        value: Sm,
                        children: (0, Ox.jsx)(am.Suspense, {
                          fallback: null,
                          children: (0, Ox.jsx)(Oc, {
                            show: dm
                          })
                        })
                      }), (0, Ox.jsx)(bc, {
                        show: Dm === um.r.LOBBY_LEADERBOARD
                      }), km && (0, Ox.jsx)(Ce, {
                        show: Dm === um.r.COSMETIC_SHOP
                      }), !km && (0, Ox.jsx)(se, {
                        show: Dm === um.r.COSMETIC_SHOP
                      }), (0, Ox.jsx)(sF, {
                        show: Dm === um.r.SOCIAL
                      }), (0, Ox.jsx)(Ib, {
                        show: Dm === um.r.SEASON_PASS
                      }), (0, Ox.jsx)(bV, {
                        show: Dm === um.r.WORLD_CODE
                      }), VV && Dm === um.H && (0, Ox.jsx)(am.Suspense, {
                        fallback: (0, Ox.jsx)(Hm.d, {}),
                        children: (0, Ox.jsx)(VV, {})
                      })]
                    })
                  })
                }), pm && (0, Ox.jsxs)("div", {
                  className: eQ()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: mx,
                    EverythingMenuBarWithPageTabs: lm
                  }),
                  "data-taps-while-playing": "touchControls" === gm ? "" : void 0,
                  children: [(0, Ox.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!mx && (0, Ox.jsx)(Jc.i, {
                      place: "bar"
                    }), lm && (0, Ox.jsx)(OV, {
                      page: Dm
                    }), lm && xx, (0, Ox.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: im
                    })]
                  }), !lm && xx, lm && (0, Ox.jsx)(xV, {
                    page: Dm
                  }), (0, Ox.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Zm && (0, tm.isDiscordClient)() && (0, Ox.jsx)(Cm.T, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, MQ.u)()
                      },
                      children: mm("settingsMenu:exitGame")
                    }), km && (0, Ox.jsx)(ib, {}), null === om && Qx]
                  })]
                }), (0, Ox.jsx)(am.Suspense, {
                  fallback: null,
                  children: (0, Ox.jsx)(cV.e, {})
                }), (hm.mountsAd || hm.shown) && (0, Ox.jsx)(ag.c, {
                  ref: Tm,
                  className: eQ()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: dm
                  }),
                  show: hm.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: hm.mountsAd && (0, Ox.jsx)(He.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Tm
                    },
                    showing: hm.shown,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39858: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      e: () => Km
    });
    const am = Qm.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Xm = Qm.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Om = Qm.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      nm = Qm.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      gm = Qm.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Ym = new Map([
        [2100, am],
        [5250, Om],
        [11e3, nm],
        [22e3, gm]
      ]);

    function cm(mm) {
      return Ym.get(mm)
    }
    const Km = Xm
  },
  39890: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => um
    });
    Qm(39894);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(1934),
      cm = Qm(5508),
      Km = Qm(1835),
      ym = Qm(4998),
      em = Qm(5875),
      Fm = Qm(4073),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        endsAt: xm,
        className: Qm,
        children: am
      } = mm;
      return (0, bm.jsxs)(gm.e, {
        level: 2,
        as: "span",
        className: Om()("NewPlayerDealClock", Qm),
        children: [(0, bm.jsx)(Km.d, {
          name: "hourglass"
        }), (0, bm.jsx)(cm.h, {
          toTime: xm
        }), am]
      })
    }

    function Dm(mm) {
      let {
        offered: xm,
        needsLogin: Qm,
        busy: am,
        highlight: Xm,
        lit: cm,
        onBuy: Km
      } = mm;
      const {
        t: Vm
      } = (0, nm.A)(), {
        pack: Dm
      } = xm, um = (0, em.e)(xm.package), Pm = Vm("newPlayerDeal:split", {
        usual: Dm.usualGems.toLocaleString(),
        bonus: (Dm.gems - Dm.usualGems).toLocaleString()
      });
      return (0, bm.jsxs)(gm.e, {
        level: 2,
        className: Om()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Xm
        }),
        children: [(0, bm.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [cm && (0, bm.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, bm.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, bm.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, bm.jsx)("img", {
            src: Fm.b[xm.tier],
            alt: "",
            draggable: !1
          }), (0, bm.jsx)(gm.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Vm("newPlayerDeal:tag")
          })]
        }), (0, bm.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, bm.jsx)(ym.j, {
            className: "NewPlayerDealPackAmount",
            amount: Dm.gems
          }), cm && (0, bm.jsx)(gm.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Pm
          }), !cm && (0, bm.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Pm
          })]
        }), (0, bm.jsx)(Ym.l, {
          className: "NewPlayerDealBuy",
          loading: am,
          onClick: Km,
          ariaLabel: Vm("newPlayerDeal:buyLabel", {
            amount: Dm.gems.toLocaleString(),
            price: um
          }),
          children: Vm(Qm ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: um
          })
        })]
      })
    }

    function um(mm) {
      let {
        view: xm,
        needsLogin: Qm,
        busy: Xm,
        highlight: Ym,
        lit: cm = !1,
        limitBelow: Km = !0,
        onBuy: ym
      } = mm;
      const {
        t: em
      } = (0, nm.A)();
      return (0, bm.jsxs)("div", {
        className: Om()("NewPlayerDealPacks", xm.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [xm.packs.map(((mm, xm) => (0, bm.jsxs)(am.Fragment, {
          children: [xm > 0 && (0, bm.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, bm.jsx)("i", {})
          }), (0, bm.jsx)(Dm, {
            offered: mm,
            needsLogin: Qm,
            busy: Xm,
            highlight: Ym === mm.pack.packageId,
            lit: cm,
            onBuy: () => {
              ym(mm)
            }
          })]
        }, mm.pack.packageId))), Km && (0, bm.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, bm.jsx)(gm.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: em("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39903: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => rm,
      f: () => sm,
      j: () => Tm
    });
    Qm(39894);
    var am = Qm(5591),
      Xm = Qm(1969),
      Om = Qm(5586),
      nm = Qm(5674),
      gm = Qm(5755),
      Ym = Qm(5739),
      cm = Qm(5624),
      Km = Qm(1469),
      ym = Qm(1805),
      em = Qm(1394),
      Fm = Qm(1934),
      bm = Qm(1835),
      Vm = Qm(4998),
      Dm = Qm(5522),
      um = Qm(5689),
      Pm = Qm(5487),
      tm = Qm(5490),
      Jm = Qm(5497),
      Am = Qm(1375);
    const Zm = new gm.c(cm.getBillingClient, cm.addPurchaseRecordListener);

    function km(mm, xm) {
      return (null === mm || !(0, Pm.n)(mm)) && ((0, Xm.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${xm.pack.packageId}`
      }), null !== mm && (0, Pm.t)(mm), (0, um.s)() || rm(xm.pack.gems), !0)
    }
    const om = "newPlayerDeal";

    function Sm(mm, xm) {
      const Qm = mm.packs[xm];
      return void 0 === Qm ? null : {
        pkg: Qm.package,
        hostInput: (0, Ym.e)(om, null)
      }
    }

    function Tm(mm, xm) {
      const Qm = null === (0, tm.h)() && !xm;
      (0, Ym.m)(Qm ? Sm(mm, 0) : null), (0, Ym.m)(Qm ? Sm(mm, 1) : null)
    }

    function rm(mm) {
      ym.NotificationProvider.showCustomPopup({
        body: xm => (0, Am.jsx)(dm, {
          gems: mm,
          close: xm
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dm(mm) {
      let {
        gems: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, Km.A)();
      return (0, Am.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Am.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Am.jsx)(bm.d, {
            name: "circle-check"
          }), (0, Am.jsx)(Vm.j, {
            amount: xm
          }), (0, Am.jsx)("span", {
            children: am("newPlayerDeal:added")
          })]
        }), (0, Am.jsx)(Fm.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Qm,
          children: am("general:ok")
        })]
      })
    }

    function sm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Qm
      } = (0, em.d)(), Xm = (mm, Qm) => {
        xm(), (0, Om.e)(mm, Qm, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gm,
        notice: Ym,
        buy: Km
      } = (0, nm.e)(Xm), ym = (0, cm.usePageBillingEligible)(Qm), Fm = (0, tm.h)(), bm = null === Fm ? !ym : Fm.guest && !Qm.isLoggedIn();
      return {
        purchaseUnderWay: gm,
        notice: Ym,
        needsLogin: bm,
        buyPack: function(xm, Om) {
          (0, Pm.z)("new_player_deal.buy", (0, Jm.d)(xm.arm, mm, Om.pack.packageId)), null === Fm ? Km(function(mm) {
            return {
              sku: mm.pack.packageId,
              tier: mm.tier,
              amount: mm.pack.gems,
              bonusPercent: 0,
              package: mm.package
            }
          }(Om), null, om, {
            followPending: !1
          }).then((mm => {
            ! function(mm, xm, Qm) {
              const Xm = (0, Pm.b)(xm);
              switch (mm.kind) {
                case "completed":
                  km(Xm, Qm);
                  break;
                case "pending":
                case "blocked":
                  Zm.followForPage(mm.intentId, (() => {
                    Dm.premiumCurrencyWalletStore.refresh(), km(Xm, Qm)
                  }));
                  break;
                case "unknownPackage":
                  (0, Pm.J)(xm, null);
                  break;
                case "failed":
                  mm.errorKey === am.h.newPlayerDealUnavailable && (0, Pm.J)(xm, null)
              }
            }(mm, Qm, Om)
          })) : bm ? Xm(Om.pack.packageId, null) : km((0, Pm.b)(Qm), Om) && (0, um.s)() && (0, um.F)({
            amount: Om.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Om.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39960: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Zm,
      g: () => om,
      h: () => km
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(5067),
      nm = Qm(1523),
      gm = Qm(1934),
      Ym = Qm(1835),
      cm = Qm(1469),
      Km = Qm(16),
      ym = Qm(1361),
      em = Qm(39962),
      Fm = Qm(10855),
      bm = Qm(39965);
    const Vm = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Dm(mm, xm) {
      const Qm = 0 === mm.kills ? null : xm(1 === mm.kills && mm.finalKill ? "postMatch:potgFinalKill" : Vm[Math.min(mm.kills, Vm.length - 1)]);
      if (0 === mm.beds) return null !== Qm && void 0 !== Qm ? Qm : "";
      if (null === Qm) return 1 === mm.beds ? xm("postMatch:potgBedBreak") : xm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      const am = 1 === mm.beds ? xm("postMatch:potgBedBreakJoined") : xm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      return xm("postMatch:potgKillsAndBeds", {
        kills: Qm,
        beds: am
      })
    }
    var um = Qm(39970),
      Pm = Qm(1375);
    let tm = null;
    const Jm = new Set;

    function Am() {
      const mm = km(),
        xm = function() {
          const [mm, xm] = (0, am.useState)(tm);
          return (0, am.useEffect)((() => {
            const mm = () => {
              xm(tm)
            };
            return Jm.add(mm), mm(), () => {
              Jm.delete(mm)
            }
          }), []), mm
        }(),
        Qm = (0, um.g)(),
        Xm = (0, em.f)(),
        {
          isUiHidden: Om
        } = (0, Km.s)(["isUiHidden"]);
      return null === mm || xm === mm.key || Qm || Xm || Om ? null : mm
    }

    function Zm() {
      const mm = Am(),
        xm = function() {
          const {
            isTouchScreen: mm,
            menuStack: xm
          } = (0, Km.s)(["isTouchScreen", "menuStack"]);
          return !mm && (0, ym.j)(xm) && !(0, ym.o)(xm, Xm.r.SHOP) && !(0, ym.o)(xm, Xm.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: Qm
        } = (0, Km.s)(["crosshairGameView"]);
      return null === mm || !xm || Qm ? null : (0, Pm.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Pm.jsx)(om, {
          offer: mm,
          close: () => {
            ! function(mm) {
              tm = mm;
              for (const xm of Jm) xm()
            }(mm.key)
          }
        })
      })
    }

    function km() {
      const mm = (0, Om.j)("matchReplay");
      return null !== mm && (0, Fm.g)(mm.key) ? null : mm
    }

    function om(mm) {
      let {
        offer: xm,
        close: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, Pm.jsxs)(nm.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== xm.play && (0, Pm.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Pm.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: am("postMatch:playOfTheGame", {
              name: xm.play.name
            })
          }), (0, Pm.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Dm(xm.play, am)
          })]
        }), (0, Pm.jsxs)(gm.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var mm, Qm;
            (0, Fm.j)(xm.key, null !== (mm = null === (Qm = xm.play) || void 0 === Qm ? void 0 : Qm.playerEntityId) && void 0 !== mm ? mm : null).catch(bm.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Pm.jsx)(Ym.d, {
            name: "play"
          }), " ", null !== xm.play ? am("postMatch:watch") : am("postMatch:watchMatch")]
        }), void 0 !== Qm && (0, Pm.jsx)(gm.h, {
          className: "MatchReplayCardClose",
          onClick: Qm,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39430: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(1518),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(39436),
      Ym = Qm(1394),
      cm = Qm(1934),
      Km = Qm(2307),
      ym = Qm(1835),
      em = Qm(1375);

    function Fm(mm) {
      var xm;
      let {
        onRenamed: Qm,
        passEscape: Fm = !1,
        autoFocus: bm = !1
      } = mm;
      const {
        t: Vm
      } = (0, Om.A)(), {
        userContext: Dm
      } = (0, Ym.d)(), [um, Pm] = (0, am.useState)(null !== (xm = Dm.getPlayerName()) && void 0 !== xm ? xm : ""), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), km = (0, am.useRef)(null), om = (0, am.useRef)(Qm);
      om.current = Qm;
      const Sm = (0, am.useRef)(!0);

      function Tm(mm) {
        mm !== um && ((0, Xm.n)(mm) ? (mm = (0, Xm.o)(mm), Jm(Vm("homePage:nameCharacters"))) : Jm(null), km.current && km.current.value.slice(0, Xm.g) !== mm && (km.current.value = mm), Pm(mm))
      }
      return (0, am.useEffect)((() => (Sm.current = !0, () => {
        Sm.current = !1
      })), []), (0, am.useEffect)((() => {
        var mm;
        Pm(null !== (mm = Dm.getPlayerName()) && void 0 !== mm ? mm : "")
      }), [Dm]), (0, am.useEffect)((() => {
        const mm = km.current;
        bm && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
      }), []), (0, em.jsxs)(em.Fragment, {
        children: [(0, em.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, em.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [nm.featureFlags.canChangeName && (0, em.jsx)(Km.b, {
              className: "EnterName",
              placeholderText: Vm("homePage:enterName"),
              maxLength: Xm.g,
              defaultValue: um,
              onValueChange: mm => {
                Tm(mm)
              },
              forcedText: Am || !nm.featureFlags.canChangeName ? um : null,
              blurOnEnter: !0,
              passEscape: Fm,
              domRef: km
            }), (0, em.jsx)(cm.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Tm((0, Xm.f)())
              },
              children: (0, em.jsx)(ym.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !nm.featureFlags.canChangeName && (0, em.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Xm.b)(um, !nm.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, em.jsx)(cm.f, {
            className: "ChooseNameButton",
            disabled: Am || um === Dm.getPlayerName(),
            onClick: () => {
              um.length < Xm.j ? Jm(Vm("homePage:changeNameMinLengthError", {
                length: Xm.j
              })) : um.length > Xm.g ? Jm(Vm("homePage:changeNameMaxLengthError", {
                length: Xm.g
              })) : (Zm(!0), Jm(null), (0, gm.h)(Dm, um).then((mm => {
                var xm;
                "changed" === mm.outcome && (null === (xm = om.current) || void 0 === xm || xm.call(om, mm.name));
                Sm.current && (Zm(!1), "taken" === mm.outcome ? Jm(Vm("homePage:nameTaken")) : "refused" === mm.outcome ? Jm(mm.message) : "failed" === mm.outcome && Jm(Vm((0, gm.e)(mm.failure))))
              })))
            },
            children: Vm("general:choose")
          })]
        }), tm && (0, em.jsx)("div", {
          className: "ChooseAccNameError",
          children: tm
        })]
      })
    }
  },
  39758: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em
    });
    var am = Qm(1523),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1969),
      gm = Qm(1963),
      Ym = Qm(2895),
      cm = Qm(2653),
      Km = Qm(1375);

    function ym(mm) {
      return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
        ...mm,
        style: {
          ...mm.style,
          colour: void 0,
          color: void 0
        }
      } : mm)) : mm
    }

    function em(mm) {
      var xm, Qm;
      let {
        title: Xm,
        buttonText: em,
        onClick: Fm,
        analyticsClick: bm,
        touchPressOn: Vm,
        compact: Dm = !1
      } = mm;
      return (0, Km.jsxs)(am.e, {
        level: 2,
        className: Om()("ShopHyperOffer", {
          Compact: Dm
        }),
        "data-pad-focusable": !0,
        ...(0, nm.getAnalyticsClickAttributes)(bm),
        ...Vm ? (0, gm.e)(Fm, Vm) : {
          onClick: Fm
        },
        children: [(0, Km.jsx)(Ym.c, {
          className: "ShopHyperOfferLogo"
        }), (0, Km.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Km.jsx)(cm.b, {
            text: null !== (xm = ym(Xm)) && void 0 !== xm ? xm : ""
          })
        }), !Dm && void 0 !== em && (0, Km.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Km.jsx)(cm.b, {
            text: null !== (Qm = ym(em)) && void 0 !== Qm ? Qm : ""
          })
        })]
      })
    }
  },
  39449: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym,
      f: () => Km
    });
    var am = Qm(1469),
      Xm = Qm(89),
      Om = Qm(7863),
      nm = Qm(1394),
      gm = Qm(1934),
      Ym = Qm(1835),
      cm = Qm(1375);

    function Km(mm) {
      return Xm.featureFlags.useLogin && (null !== mm.loggedInInfo || mm.isLoggedIn())
    }

    function ym(mm) {
      let {
        className: xm
      } = mm;
      const {
        t: Qm
      } = (0, am.A)(), {
        userContext: Xm
      } = (0, nm.d)();
      return Km(Xm) ? (0, cm.jsxs)(gm.T, {
        onClick: () => {
          (0, Om.f)(Xm.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Xm.type
        },
        className: xm,
        children: [(0, cm.jsx)(Ym.d, {
          name: "right-from-bracket"
        }), Qm("auth:signOut")]
      }) : null
    }
  },
  39457: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7764),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(1934),
      cm = Qm(1994),
      Km = Qm(1805),
      ym = Qm(5247),
      em = Qm(1523),
      Fm = Qm(1375);
    const bm = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Vm(mm) {
      let {
        platform: xm
      } = mm;
      const Qm = "youtube" === xm;
      return (0, Fm.jsxs)("span", {
        className: Xm()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Qm
        }),
        children: [Qm && (0, Fm.jsx)(ym.d, {
          variant: "white"
        }), !Qm && (0, Fm.jsx)(gm.d, {
          name: bm[xm].icon,
          kit: "brands"
        })]
      })
    }

    function Dm(mm) {
      let {
        platform: xm,
        link: Qm,
        editable: am,
        userContext: Xm,
        onLinksUpdated: ym
      } = mm;
      const {
        t: Dm
      } = (0, nm.A)(), um = bm[xm];
      if (!Qm && !am) return null;

      function Pm() {
        var mm;
        if (!Xm || !ym) return;
        Km.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: um.name
            }
          },
          prefixText: Om.s[xm],
          placeholderText: "playBloxd",
          initialValue: null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.handle) && void 0 !== mm ? mm : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Qm ? "general:remove" : void 0
        }).getResult().then((async mm => {
          if ("notificationTornDown" !== mm && null !== mm) try {
            "submit" === mm.type ? await cm.b.setSocialLink(Xm, xm, mm.value) : await cm.b.clearSocialLink(Xm, xm), ym()
          } catch (Qm) {
            console.error("Failed to update social link", Qm), Km.NotificationProvider.showAlertPopup({
              title: Qm.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Qm) {
        const mm = `@${Qm.handle}`;
        return (0, Fm.jsxs)(em.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": um.color
          },
          href: Qm.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Fm.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Fm.jsx)(Vm, {
              platform: xm
            }), (0, Fm.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Fm.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: mm
              })
            })]
          }), am && (0, Fm.jsx)(em.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ym.ib)({
              stopPropagation: !0
            }),
            onClick: mm => {
              mm.stopPropagation(), mm.preventDefault(), Pm()
            },
            children: (0, Fm.jsx)(gm.d, {
              name: "pen-to-square"
            })
          }), !am && (0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Fm.jsx)(gm.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Fm.jsxs)(em.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": um.color
        },
        ...(0, Ym.ib)(),
        onClick: () => {
          Pm()
        },
        children: [(0, Fm.jsx)(Vm, {
          platform: xm
        }), (0, Fm.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: um.name
          }), (0, Fm.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Dm("homePage:profileSocialLinkAdd")
          })]
        }), (0, Fm.jsx)(em.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Fm.jsx)(gm.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function um(mm) {
      let {
        socialLinks: xm,
        editable: Qm = !1,
        userContext: am,
        onLinksUpdated: Xm
      } = mm;
      if (!Qm && 0 === xm.length) return null;
      const nm = new Map(xm.map((mm => [mm.platform, mm]))),
        gm = Qm ? Om.r : xm.map((mm => mm.platform));
      return (0, Fm.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Fm.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gm.map((mm => (0, Fm.jsx)(Dm, {
            platform: mm,
            link: nm.get(mm),
            editable: Qm,
            userContext: am,
            onLinksUpdated: Xm
          }, mm)))
        })
      })
    }
  },
  39849: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(1375);

    function Xm(mm) {
      let {
        title: xm
      } = mm;
      return (0, am.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, am.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: xm
        })
      })
    }
  },
  39402: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      prefetchStoreOffers: () => gm
    });
    var am = Qm(16),
      Xm = Qm(5615),
      Om = Qm(2415),
      nm = Qm(10749);

    function gm(mm) {
      let xm = !1;
      (0, Om.g)((() => {
        (0, Xm.k)();
        (xm || void 0 === mm ? "landingPage" === am.e.get("gameState") : mm) && (0, nm.c)()
      })), xm = !0
    }
  },
  39792: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1375);

    function nm(mm) {
      let {
        owned: xm,
        total: Qm
      } = mm;
      return Qm <= 1 ? null : (0, Om.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Qm
        }, ((mm, Qm) => (0, Om.jsx)("span", {
          className: Xm()("TierPip", {
            Filled: Qm < xm
          })
        }, Qm)))
      })
    }
  },
  39722: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      d: () => ym,
      f: () => bm,
      h: () => Dm,
      k: () => um
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(16),
      nm = Qm(1361),
      gm = Qm(5440),
      Ym = Qm(5449),
      cm = Qm(23);
    let Km = null;

    function ym() {
      Km = null
    }

    function em(mm) {
      const xm = mm.getOwnedCosmeticPacks(),
        Qm = (0, Ym.e)(mm.dailyDrop, xm);
      return (mm, am) => (0, gm.y)(mm, am, xm) || (0, Ym.i)(Qm, mm, am)
    }

    function Fm(mm, xm) {
      const Qm = {};
      for (const am of Object.keys(mm)) {
        const Xm = mm[am];
        void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
      }
      return Qm
    }

    function bm(mm, xm) {
      return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
    }

    function Vm(mm) {
      const xm = bm(Om.e.get("menuStack"), mm.whamm);
      if (null === xm) return null;
      const Qm = function(mm, xm, Qm, am, Xm) {
        const Om = {},
          nm = {};
        let gm = !1,
          Ym = !1;
        for (const Km of Object.keys(mm)) {
          const cm = mm[Km];
          if (void 0 === cm || Qm[Km] !== am[Km]) continue;
          const ym = Xm(Km, cm);
          xm[Km] !== cm || ym ? (Om[Km] = cm, nm[Km] = ym, gm ||= ym) : Ym = !0
        }
        if (!gm) return {};
        if (!Ym) return Om;
        const cm = {};
        for (const Km of Object.keys(Om)) nm[Km] && (cm[Km] = Om[Km]);
        return cm
      }(xm.triedOn, xm.lockedThen, xm.worn, mm.getPlayerCosmetics(), em(mm));
      return {
        ...xm,
        triedOn: Qm
      }
    }

    function Dm(mm) {
      (0, am.useEffect)((() => {
        ym()
      }), []);
      const [xm] = (0, am.useState)((() => Vm(mm)));
      return xm
    }

    function um(mm, xm, Qm) {
      const gm = (0, am.useRef)({
        userContext: mm,
        state: xm,
        scrollTop: Qm
      });
      gm.current = {
        userContext: mm,
        state: xm,
        scrollTop: Qm
      }, (0, am.useEffect)((() => () => {
        const mm = gm.current;
        ! function(mm, xm) {
          const Qm = (0, nm.o)(mm, Xm.r.CUSTOMISATION) && (0, nm.C)(mm) !== Xm.r.CUSTOMISATION;
          Km = Qm ? xm : null
        }(Om.e.get("menuStack"), function(mm, xm, Qm, am) {
          return {
            ...xm,
            account: mm.whamm,
            scrollTop: Qm,
            worn: {
              ...mm.getPlayerCosmetics()
            },
            lockedThen: Fm(xm.triedOn, am)
          }
        }(mm.userContext, mm.state, mm.scrollTop(), em(mm.userContext)))
      }), [])
    }
    cm.k.subscribe("appManagerUpdated|menuStack", (mm => {
      ! function(mm) {
        null === Km || (0, nm.o)(mm, Xm.r.CUSTOMISATION) || (Km = null)
      }(mm)
    }))
  },
  39725: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      g: () => cm
    });
    var am = Qm(54);
    const Xm = 48,
      Om = 2,
      nm = 30,
      gm = CSS.supports("content-visibility", "auto");

    function Ym(mm, xm) {
      return 0 !== xm.seq && mm.includes(xm.tab) ? xm.tab : mm[0]
    }

    function cm(mm, xm, Qm) {
      let cm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Km = (0, am.useRef)(null),
        ym = (0, am.useRef)(null !== cm && void 0 !== cm ? cm : 0),
        em = (0, am.useRef)(cm),
        Fm = (0, am.useRef)(new Map),
        bm = (0, am.useRef)(null),
        Vm = (0, am.useRef)(null),
        [Dm, um] = (0, am.useState)(new Set);

      function Pm() {
        null !== Vm.current && (cancelAnimationFrame(Vm.current), Vm.current = null)
      }

      function tm(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nm;
        const gm = Km.current,
          Ym = gm.scrollTop,
          cm = mm();
        gm.scrollTop = cm, ym.current = xm ? cm : gm.scrollTop;
        const em = gm.scrollTop === Ym ? am + 1 : 0;
        if (Xm <= 1 || em > Om && (!xm || Math.abs(gm.scrollTop - cm) < 1)) return Vm.current = null, void Qm();
        Vm.current = requestAnimationFrame((() => {
          tm(mm, xm, Qm, em, Xm - 1)
        }))
      }

      function Jm() {
        if (null !== Vm.current) return;
        const xm = Km.current;
        ym.current = xm.scrollTop;
        const am = xm.getBoundingClientRect().top,
          Om = xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2;
        let nm = mm[0];
        for (const Qm of mm) {
          const mm = Fm.current.get(Qm);
          mm && (Om || mm.getBoundingClientRect().top <= am + Xm) && (nm = Qm)
        }
        nm !== bm.current && (bm.current = nm, Qm(nm))
      }
      return (0, am.useEffect)((() => {
        if (gm) return;
        const mm = new Map;
        for (const [Qm, am] of Fm.current) mm.set(am, Qm);
        const xm = new IntersectionObserver((xm => {
          const Qm = xm.filter((mm => mm.isIntersecting));
          Qm.length > 0 && um((xm => {
            const am = new Set(xm);
            for (const Xm of Qm) am.add(mm.get(Xm.target));
            return am
          }))
        }), {
          root: Km.current,
          rootMargin: "100% 0px"
        });
        for (const Qm of mm.keys()) xm.observe(Qm);
        return () => {
          xm.disconnect()
        }
      }), [mm]), (0, am.useLayoutEffect)((() => {
        const am = em.current;
        if (em.current = null, null !== am) return tm((() => am), !0, Jm), Pm;
        const Xm = 0 === xm.seq || mm.includes(xm.tab) || null === bm.current ? Ym(mm, xm) : bm.current;
        bm.current = Xm, Qm(Xm);
        const Om = Fm.current.get(xm.tab);
        if (0 !== xm.seq && Om) {
          const mm = Km.current;
          tm((() => mm.scrollTop + Om.getBoundingClientRect().top - mm.getBoundingClientRect().top), !1, (() => {}))
        }
        return Pm
      }), [xm]), {
        listRef: Km,
        scrollTop: () => ym.current,
        listProps: {
          onScroll: Jm,
          onWheel: Pm,
          onTouchStart: Pm,
          onPointerDown: Pm,
          onKeyDown: Pm
        },
        isSectionDrawn: mm => gm || Dm.has(mm),
        sectionRef: mm => xm => {
          xm ? Fm.current.set(mm, xm) : Fm.current.delete(mm)
        }
      }
    }
  },
  39816: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      i: () => Ym,
      l: () => gm
    });
    var am = Qm(123);
    const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nm = Xm;
    new Map, new Map, new Map;

    function gm(mm) {
      var xm;
      return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
    }

    function Ym(mm) {
      var xm;
      return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
    }

    function cm(mm, xm) {
      const Qm = mm[xm];
      return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
    }
  },
  39705: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      f: () => nm,
      j: () => Ym,
      n: () => cm,
      p: () => gm
    });
    var am = Qm(89),
      Xm = Qm(2411);
    const Om = ".bloxdreplay",
      nm = "application/octet-stream";

    function gm() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Om}`
    }

    function Ym() {
      return !(0, am.isMobileApp)()
    }

    function cm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
      return (0, Xm.e)(new Blob([mm], {
        type: nm
      }), xm), xm
    }
  },
  10882: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => Om
    });
    var am = Qm(10867);
    let Xm = {
      open: async () => {
        throw new Error(am.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Om(mm) {
      Xm = mm
    }

    function nm() {
      return Xm
    }
  },
  10867: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => cm,
      l: () => Km,
      o: () => Ym
    });
    var am = Qm(23);
    const Xm = 1500,
      Om = 1e3,
      nm = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Ym(mm) {
      return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
    }

    function cm(mm) {
      am.k.LK("hideBottomMessage", mm.text)
    }

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
      am.k.LK("showBottomMessage", {
        message: mm.text,
        timeoutLength: Qm,
        type: mm.type
      })
    }
  },
  39661: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      f: () => Xm
    });
    var am = Qm(16);

    function Xm(mm, xm) {
      return mm && !xm
    }

    function Om() {
      return Xm(am.e.get("isTouchScreen"), am.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39801: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = (0, Qm(1872).e)((mm => mm.PadLobbyShortcuts))
  },
  39799: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Km,
      C: () => Pm,
      b: () => Om,
      c: () => Xm,
      d: () => gm,
      f: () => ym,
      g: () => cm,
      i: () => nm,
      k: () => Vm,
      m: () => Dm,
      o: () => tm,
      q: () => Fm,
      t: () => em,
      x: () => Ym
    });
    var am = Qm(135);
    const Xm = "bedwarsHud:",
      Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function nm(mm) {
      if ("" !== mm) return {
        "--team": (0, am.C)(mm),
        "--teamText": (0, am.D)(mm)
      }
    }

    function gm(mm) {
      return `${(0,am.y)(mm)} Bed`
    }

    function Ym(mm) {
      const xm = /^_?(\w+) Bed$/.exec(mm);
      return xm ? (0, am.v)(xm[1]) : null
    }

    function cm(mm, xm) {
      return mm(`${Xm}team_${xm}`)
    }

    function Km(mm, xm) {
      return [...mm.filter((mm => {
        let [Qm] = mm;
        return Qm === xm
      })), ...mm.filter((mm => {
        let [Qm] = mm;
        return Qm !== xm
      }))]
    }

    function ym(mm, xm) {
      return mm(`${Xm}phase_${xm}`)
    }

    function em(mm) {
      switch (mm) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function Fm(mm) {
      return "slowerRespawns" === mm ? "hourglass" : "shield-halved"
    }
    const bm = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Vm(mm, xm, Qm) {
      return bm.has(xm) ? mm(`${Xm}upgrade_${xm}`, {
        level: (0, am.w)(Qm)
      }) : mm("alarm" === xm && Qm >= 2 ? `${Xm}upgrade_recallAlarm` : `${Xm}upgrade_${xm}`)
    }

    function Dm(mm) {
      return mm.chest ? null : Om.map((xm => {
        let Qm = 0;
        for (const Xm of mm.player) {
          var am;
          if ((null === Xm || void 0 === Xm ? void 0 : Xm.name) === xm) Qm += null !== (am = Xm.amount) && void 0 !== am ? am : 1
        }
        return Qm
      })).join(",")
    }

    function um(mm) {
      return mm.split(",").map(Number)
    }

    function Pm(mm, xm) {
      const Qm = null === xm ? void 0 : um(xm);
      return Object.fromEntries(Om.map(((xm, am) => {
        var Xm;
        const Om = mm[xm],
          nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.amount) && void 0 !== Xm ? Xm : 0,
          gm = null === Om || void 0 === Om ? void 0 : Om.inventoryAmount;
        return [xm, Qm && void 0 !== gm ? Math.max(0, nm + Qm[am] - gm) : nm]
      })))
    }

    function tm(mm, xm) {
      const Qm = um(xm);
      return Om.every(((xm, am) => {
        var Xm;
        return (null === (Xm = mm[xm]) || void 0 === Xm ? void 0 : Xm.inventoryAmount) === Qm[am]
      }))
    }
  },
  8753: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am.j,
      f: () => Xm,
      j: () => am.o
    });
    var am = Qm(8762);
    const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
      strict: mm,
      program: xm
    })))))
  },
  11097: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    var am = Qm(32);
    const Xm = "shaderPack";
    async function Om() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
    }
  },
  39436: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Pm,
      e: () => cm,
      h: () => Vm,
      j: () => bm
    });
    var am = Qm(433),
      Xm = Qm(1518),
      Om = Qm(1485),
      nm = Qm(1397),
      gm = Qm(2397);
    const Ym = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function cm(mm) {
      return Ym[mm]
    }

    function Km(mm) {
      return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function ym(mm, xm, Qm) {
      return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
        outcome: "failed",
        failure: Km(mm)
      })))
    }

    function em(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function Fm(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function bm(mm) {
      const xm = await ym(mm, "/index/name/random", {});
      return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
        outcome: "changed",
        name: xm.name
      })
    }
    async function Vm(mm, xm) {
      const Qm = await ym(mm, "/index/name/update", {
        name: xm
      });
      return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(xm), {
        outcome: "changed",
        name: xm
      })
    }

    function Dm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const am = 1 === xm ? 1 : 10 ** (xm - 1),
        Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
      return `${mm.slice(0,Xm.g-xm)}${Om}`
    }
    const um = [1, 2, 3, 4];
    async function Pm(mm, xm) {
      const Qm = await Vm(mm, xm);
      if ("taken" !== Qm.outcome) return Qm;
      for (const am of um) {
        const Qm = Dm(xm, am),
          Xm = await Vm(mm, Qm);
        if ("taken" !== Xm.outcome) return Xm
      }
      return {
        outcome: "taken"
      }
    }
  },
  39648: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      g: () => Om,
      i: () => nm
    });
    var am = Qm(39530);
    let Xm = null;

    function Om(mm) {
      Xm = null === mm ? null : {
        ...mm
      }
    }

    function nm(mm) {
      return null === Xm ? mm : {
        horizontal: Math.min(mm.horizontal, Xm.horizontal),
        vertical: Math.min(mm.vertical, Xm.vertical)
      }
    }

    function gm(mm) {
      const [xm, Qm] = (0, am.b)(mm);
      return null === Xm ? [xm, Qm] : [Math.max(mm[0], Math.min(xm, Xm.horizontal)), Math.max(mm[1], Math.min(Qm, Xm.vertical))]
    }
  },
  39644: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      d: () => Ym
    });
    var am = Qm(16);
    const Xm = 24,
      Om = "farNametags",
      nm = 1e5;

    function gm() {
      var mm;
      return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
    }

    function Ym() {
      var mm;
      return null !== (mm = function() {
        const mm = new URLSearchParams(window.location.search).get(Om),
          xm = null === mm || "" === mm ? NaN : Number(mm);
        return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
      }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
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
  10667: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      f: () => nm
    });
    const am = [{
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

    function Xm(mm) {
      let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const xm = mm < 0 ? "-" : "",
            Qm = Math.abs(mm);
          return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
        }
        xm = BigInt(Math.floor(mm))
      } else xm = mm;
      const Xm = xm < 0n ? -xm : xm,
        Om = xm < 0n ? "-" : "",
        nm = Xm.toString();
      if (nm.length <= Qm) return `${Om}${nm}`;
      const gm = 3 * Math.floor((nm.length - 1) / 3);
      if (gm < 3) return `${Om}${nm}`;
      if (gm > 3 * am.length) {
        const mm = nm[0],
          xm = nm.slice(1, 3).replace(/0+$/, "");
        return `${Om}${xm?`${mm}.${xm}`:mm}e${nm.length-1}`
      }
      const {
        threshold: Ym,
        suffix: cm
      } = am[am.length - gm / 3], Km = Xm / Ym, ym = Number(1000n * (Xm % Ym) / Ym), em = Number(Km) + ym / 1e3;
      let Fm;
      return Fm = em >= 100 ? Math.floor(em).toString() : em >= 10 ? em.toFixed(1).replace(/\.0$/, "") : em.toFixed(2).replace(/\.?0+$/, ""), `${Om}${Fm}${cm}`
    }
    const Om = am.map((mm => {
      let {
        threshold: xm,
        suffix: Qm
      } = mm;
      return {
        threshold: Number(xm),
        suffix: Qm
      }
    })).filter((mm => {
      let {
        threshold: xm
      } = mm;
      return Number.isFinite(xm)
    }));

    function nm(mm) {
      const xm = Math.abs(mm),
        Qm = mm < 0 ? "-" : "";
      for (const {
          threshold: am,
          suffix: Xm
        }
        of Om)
        if (xm >= am) {
          const mm = xm / am;
          if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
          let Om;
          return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
        } return `${Qm}${xm}`
    }
  },
  39530: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(898);

    function Xm(mm) {
      return [Math.max(am.g.maxChunkHorizAddDistance, mm[0]), Math.max(am.g.maxChunkVertAddDistance, mm[1])]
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
  },
  39912: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = 10
  },
  39719: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      d: () => Xm,
      f: () => gm,
      h: () => Om,
      i: () => nm
    });
    const am = 4194304,
      Xm = 16777216,
      Om = 25,
      nm = 4096,
      gm = 8192
  },
  39713: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Ym,
      m: () => Xm,
      o: () => gm,
      q: () => nm,
      s: () => Km,
      v: () => cm,
      w: () => ym
    });
    var am = Qm(39719);
    const Xm = "/v1/part",
      Om = "/v1/finish",
      nm = "/v1/release",
      gm = "/v1/relay",
      Ym = am.b,
      cm = 6e4,
      Km = 15e3;

    function ym(mm) {
      return Math.ceil(mm / 16384 * 1e3)
    }
  },
  39894: () => {},
  8762: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => am,
      l: () => Vm,
      n: () => ym,
      o: () => Xm,
      q: () => Om,
      r: () => cm,
      v: () => Km,
      x: () => em
    });
    const am = 5;

    function Xm(mm) {
      return mm === am
    }

    function Om(mm) {
      return [...mm.features]
    }
    const nm = 262144,
      gm = 256,
      Ym = 256;

    function cm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const xm = [];
      for (const [Qm, am] of Object.entries(mm)) {
        if ("string" !== typeof am) return `${Qm} isn't text.`;
        xm.push({
          path: Qm,
          source: am
        })
      }
      return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
          const xm = new Set;
          for (const {
              path: Qm
            }
            of mm) {
            const mm = Fm(Qm);
            if (null !== mm) return mm;
            if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
            xm.add(Qm)
          }
          return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
        }(xm) ?? xm
    }

    function Km(mm) {
      const xm = {};
      for (const Qm of mm) xm[Qm.path] = Qm.source;
      return xm
    }

    function ym(mm, xm) {
      return mm < xm ? -1 : mm > xm ? 1 : 0
    }

    function em(mm) {
      const xm = new TextEncoder;
      let Qm = 0;
      for (const {
          source: am
        }
        of mm) Qm += xm.encode(am).byteLength;
      return Qm
    }

    function Fm(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const bm = /^(.*)\[rot\[([1-4])$/;

    function Vm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const am = new Map;
      xm.forEach(((mm, xm) => {
        let {
          numAnimStates: Qm,
          animStartIdx: Xm
        } = mm;
        for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
      }));
      const Xm = Object.entries(mm),
        Om = new Map;
      for (const [Vm, Dm] of Xm) {
        const mm = bm.exec(Vm);
        "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
      }
      const nm = mm => {
          const xm = bm.exec(mm);
          return xm && Om.has(xm[1]) ? {
            root: xm[1],
            rotation: Number(xm[2]) - 1
          } : null
        },
        gm = new Set(Xm.map((mm => {
          let [xm] = mm;
          return nm(xm)?.root ?? xm
        }))),
        Ym = (mm, Qm) => {
          const am = mm.replace(/_?0$/, "");
          return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
        },
        cm = new Map;
      for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
      const Km = Xm.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return Math.max(mm, Qm + 1)
        }), 0),
        ym = Array.from({
          length: Km
        }, ((mm, xm) => ({
          id: xm + 1,
          rotation: 0
        }))),
        em = new Map,
        Fm = new Map;
      for (const [bm, Vm] of Xm) {
        const mm = nm(bm),
          xm = am.get(Vm);
        if (void 0 !== xm) {
          const Qm = cm.get(xm);
          Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "frame"
          }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
            name: mm.root,
            texture: Qm,
            kind: "frame"
          });
          continue
        }
        const Qm = cm.get(Vm),
          Xm = mm?.root ?? bm;
        if (Qm !== Xm && Fm.set(Xm, {
            name: Xm,
            texture: Qm,
            kind: "frame"
          }), mm) {
          const xm = Om.get(mm.root);
          ym[Vm] = {
            id: xm,
            rotation: mm.rotation
          }, em.set(Qm, xm), Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "rotation"
          })
        } else em.set(Qm, Vm + 1)
      }
      for (const bm of em.keys()) Fm.delete(bm);
      for (const [bm, Vm] of Qm) {
        const mm = em.get(Vm);
        void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
      }
      return {
        named: [...em].sort(((mm, xm) => {
          let [Qm] = mm, [am] = xm;
          return Qm < am ? -1 : Qm > am ? 1 : 0
        })).map((mm => {
          let [xm, Qm] = mm;
          return {
            name: xm,
            id: Qm
          }
        })),
        aliases: [...Fm.values()],
        layers: ym
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);